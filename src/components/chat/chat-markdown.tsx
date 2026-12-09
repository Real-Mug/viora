import type { ReactNode } from "react";

/**
 * Renders the assistant's replies: paragraphs, "- " lists, **bold** and links.
 *
 * Builds React elements (never raw HTML). Every URL is parsed with the URL API and
 * checked against an allowlist: this site, Viora's own WhatsApp number and email, and
 * the official sources the guides cite. Any other URL the model writes is plain text.
 */
const SITE_HOSTS = new Set(["viorahosting.com", "www.viorahosting.com"]);
const WHATSAPP = "/15483501194";
const EMAIL = "viorahosting@gmail.com";

function safeHref(raw: string): { href: string; external: boolean } | null {
  let u: URL;
  try {
    u = new URL(raw, "https://www.viorahosting.com/");
  } catch {
    return null;
  }
  if (u.username || u.password || u.port) return null;
  if ((u.protocol === "https:" || u.protocol === "http:") && SITE_HOSTS.has(u.hostname)) {
    // Rebuilt from the parsed path, so "//evil.example" or "/\evil.example" can't escape the site.
    return { href: "/" + u.pathname.replace(/^\/+/, "") + u.search + u.hash, external: false };
  }
  if (u.protocol === "mailto:") return u.pathname.toLowerCase() === EMAIL ? { href: `mailto:${EMAIL}`, external: true } : null;
  if (u.protocol !== "https:") return null;
  if (u.hostname === "wa.me") return u.pathname === WHATSAPP ? { href: `https://wa.me${WHATSAPP}`, external: true } : null;
  return trustedExternal(u) ? { href: u.href, external: true } : null;
}

// Official sources the site's guides cite, plus Airbnb for property booking links.
const TRUSTED_HOSTS = [
  "canada.ca", "ontario.ca", "waterloo.ca", "kitchener.ca", "london.ca", "regionofwaterloo.ca",
  "engagewr.ca", "toronto.ca", "ottawa.ca", "hamilton.ca", "mississauga.ca",
  "condoauthorityontario.ca", "muskokalakes.ca", "lakeofbays.on.ca", "huntsville.ca",
  "gravenhurst.ca", "bracebridge.ca", "wrhn.ca", "airbnb.com", "airbnb.ca",
];

function trustedExternal(u: URL): boolean {
  return TRUSTED_HOSTS.some((h) => u.hostname === h || u.hostname.endsWith(`.${h}`));
}

function inline(text: string, key: string): ReactNode[] {
  // [label](url) | **bold** | bare site URL
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|(https?:\/\/(?:www\.)?viorahosting\.com[^\s)]*)/g;
  const out: ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const k = `${key}-${i++}`;
    if (m[3] !== undefined) {
      out.push(<strong key={k}>{m[3]}</strong>);
    } else {
      const label = m[1] ?? m[4] ?? "";
      const link = safeHref(m[2] ?? m[4] ?? "");
      if (!link) out.push(label);
      else
        out.push(
          <a
            key={k}
            href={link.href}
            {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="font-medium text-evergreen-700 underline decoration-evergreen-300 underline-offset-2 hover:decoration-evergreen-700"
          >
            {m[1] ?? link.href}
          </a>,
        );
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function ChatMarkdown({ text }: { text: string }) {
  const blocks = text.trim().split(/\n{2,}/);
  return (
    <>
      {blocks.map((block, b) => {
        const lines = block.split("\n").filter((l) => l.trim());
        const isList = lines.length > 0 && lines.every((l) => /^\s*([-*•]|\d+\.)\s+/.test(l));
        if (isList)
          return (
            <ul key={b} className="my-1.5 list-disc space-y-1 pl-5 first:mt-0 last:mb-0">
              {lines.map((l, i) => (
                <li key={i}>{inline(l.replace(/^\s*([-*•]|\d+\.)\s+/, ""), `${b}-${i}`)}</li>
              ))}
            </ul>
          );
        return (
          <p key={b} className="my-1.5 first:mt-0 last:mb-0">
            {lines.map((l, i) => (
              <span key={i}>
                {i > 0 && <br />}
                {inline(l.replace(/^#{1,6}\s+/, ""), `${b}-${i}`)}
              </span>
            ))}
          </p>
        );
      })}
    </>
  );
}
