#!/usr/bin/env node
/**
 * Locks inline scripts down to the exact ones each page was built with.
 *
 * The site-wide Content-Security-Policy header (vercel.json, deploy/apache/
 * .htaccess) has to allow `'unsafe-inline'` scripts, because Next inlines its
 * page data as <script>self.__next_f.push(...)</script> blocks whose content
 * changes with every build and every page. A header cannot list per-page hashes.
 *
 * So after `next build` this script reads every exported HTML file, hashes each
 * inline script it contains, and adds a second policy to that page:
 *
 *   <meta http-equiv="Content-Security-Policy" content="script-src 'self' 'sha256-...' ...">
 *
 * Browsers enforce every policy they are given, so a script must pass the header
 * AND this one. The net effect is that only same-origin files and the inline
 * scripts Next actually emitted can run: an injected inline script or event
 * handler is blocked even though the header still says 'unsafe-inline'.
 *
 * JSON-LD blocks are data, not executed, and are not hashed. The meta tag goes
 * straight after <meta charset> so the charset stays inside the first 1024 bytes
 * and the policy is in force before any script element is parsed.
 *
 * Runs automatically as `postbuild`; it only does anything for the static
 * export (the Node target serves no ./out).
 */
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const OUT = "out";

if (!existsSync(OUT)) {
  console.log("CSP hashes: no ./out (not a static export), skipped.");
  process.exit(0);
}

// GA4 loads gtag.js from Google when a measurement ID is configured. The header
// CSP must list the same host (see docs/LAUNCH-CHECKLIST.md).
const extraScriptHosts = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
  ? ["https://www.googletagmanager.com"]
  : [];

const INLINE_SCRIPT = /<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g;
const EXISTING_META = /<meta http-equiv="Content-Security-Policy"[^>]*>/g;
const CHARSET = /<meta charSet="utf-8"\/>/i;

async function htmlFiles(dir) {
  const found = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) found.push(...(await htmlFiles(path)));
    else if (entry.name.endsWith(".html")) found.push(path);
  }
  return found;
}

/** Hashes of the executable inline scripts in a page, in document order. */
function inlineScriptHashes(html) {
  const hashes = new Set();
  for (const [, attrs, body] of html.matchAll(INLINE_SCRIPT)) {
    if (/type="application\/(ld\+)?json"/.test(attrs)) continue;
    hashes.add(`'sha256-${createHash("sha256").update(body, "utf8").digest("base64")}'`);
  }
  return [...hashes];
}

const files = await htmlFiles(OUT);
let total = 0;
let pinned = 0;
for (const file of files) {
  const html = (await readFile(file, "utf8")).replace(EXISTING_META, "");
  const hashes = inlineScriptHashes(html);
  // Hand-written files in public/ (the Search Console token) run no script.
  if (hashes.length === 0) continue;
  if (!CHARSET.test(html)) throw new Error(`${file}: no <meta charSet="utf-8"/> to anchor the CSP meta to`);
  total += hashes.length;
  pinned += 1;
  const policy = ["script-src", "'self'", ...extraScriptHosts, ...hashes].join(" ");
  const meta = `<meta http-equiv="Content-Security-Policy" content="${policy}"/>`;
  await writeFile(file, html.replace(CHARSET, (charset) => charset + meta));
}

console.log(`CSP hashes: ${pinned} pages, ${total} inline scripts pinned.`);
