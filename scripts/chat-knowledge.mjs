/**
 * Builds out/chat-knowledge.txt: the plain-text content of every page, which the
 * website chat assistant (api/chat.mts) reads as its only source of facts.
 *
 * Runs after `next build` (postbuild), from the static export, so the assistant
 * always knows exactly what the deployed site says - no second copy to keep in sync.
 * Only each page's <main> is used; header, footer, scripts and JSON-LD are dropped.
 */
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = "out";
// Listing and archive pages repeat what the detail pages say, and a few pages hold no facts.
const SKIP = [/^\/404\//, /^\/_not-found\//, /^\/go\//, /^\/blog\/category\//, /^\/blog\/page\//];

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return name.startsWith("_next") ? [] : htmlFiles(p);
    return name === "index.html" ? [p] : [];
  });
}

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”", mdash: "—", ndash: "–", hellip: "…", middot: "·", times: "×" };
const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m);

function pageText(html) {
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? "";
  let t = main
    // Breadcrumbs, section menus and gallery buttons ("View image: ...") are navigation, not facts.
    .replace(/<(script|style|noscript|svg|template|nav|button)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<(img|video|picture|source)\b[^>]*>/gi, " ");
  t = t
    .replace(/<h([1-4])\b[^>]*>/gi, (_, n) => "\n\n" + "#".repeat(Number(n)) + " ")
    .replace(/<\/h[1-4]>/gi, "\n")
    .replace(/<li\b[^>]*>/gi, "\n- ")
    .replace(/<(summary|dt)\b[^>]*>/gi, "\n\n")
    .replace(/<\/(summary|dt)>/gi, "\n")
    .replace(/<(tr)\b[^>]*>/gi, "\n")
    .replace(/<\/(td|th)>/gi, " | ")
    .replace(/<(br)\b[^>]*>/gi, "\n")
    .replace(/<\/(p|div|section|article|ul|ol|dd|blockquote|table|details|header|figure|figcaption)>/gi, "\n")
    .replace(/<[^>]+>/g, " ");
  return decode(t)
    .split("\n")
    .map((l) => l.replace(/[ \t ]+/g, " ").trim())
    .filter((l, i, a) => l && !(l === a[i - 1]))
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

const pages = [];
for (const file of htmlFiles(OUT)) {
  const url = "/" + relative(OUT, file).split(sep).slice(0, -1).join("/") + "/";
  const path = url.replace(/^\/\/$/, "/");
  if (SKIP.some((r) => r.test(path))) continue;
  const html = readFileSync(file, "utf8");
  if (/<meta name="robots" content="noindex/i.test(html) && path !== "/") continue;
  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? path).trim();
  const text = pageText(html);
  if (text.length > 80) pages.push({ path, title, text });
}

// Stable order (home first, then alphabetical) so the prompt prefix stays byte-identical
// between deploys that change nothing, which keeps the assistant's prompt cache warm.
pages.sort((a, b) => (a.path === "/" ? -1 : b.path === "/" ? 1 : a.path.localeCompare(b.path)));
const body = pages.map((p) => `<page url="https://www.viorahosting.com${p.path}" title="${p.title.replace(/"/g, "'")}">\n${p.text}\n</page>`).join("\n\n");
writeFileSync(join(OUT, "chat-knowledge.txt"), body + "\n");
console.log(`Chat knowledge: ${pages.length} pages, ${Math.round(body.length / 1024)} KB (~${Math.round(body.length / 4 / 1000)}K tokens).`);
