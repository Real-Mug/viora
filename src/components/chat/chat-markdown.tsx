import type { ReactNode } from "react";

/**
 * Renders the assistant's replies: paragraphs, "- " lists, **bold** and links.
 *
 * Builds React elements (never raw HTML), and only links to this site, WhatsApp or
 * email - any other URL the model writes is shown as plain text.
 */
const SITE = /^https?:\/\/(www\.)?viorahosting\.com/i;

function safeHref(url: string): { href: string; external: boolean } | null {
  if (url.startsWith("/")) return { href: url, external: false };
  if (SITE.test(url)) return { href: url.replace(SITE, "") || "/", external: false };
  if (/^https:\/\/wa\.me\/\d+/.test(url)) return { href: url, external: true };
  if (/^mailto:[^\s@]+@[^\s@]+$/.test(url)) return { href: url, external: true };
  if (trustedExternal(url)) return { href: url, external: true };
  return null;
}

// Official sources the site's guides cite, plus Airbnb for property booking links.
const TRUSTED_HOSTS = [
  "canada.ca", "ontario.ca", "waterloo.ca", "kitchener.ca", "london.ca", "regionofwaterloo.ca",
  "engagewr.ca", "toronto.ca", "ottawa.ca", "hamilton.ca", "mississauga.ca",
  "condoauthorityontario.ca", "muskokalakes.ca", "lakeofbays.on.ca", "huntsville.ca",
  "gravenhurst.ca", "bracebridge.ca", "airbnb.com", "airbnb.ca",
];

function trustedExternal(url: string): boolean {
  try {
    const u = new URL(url);
    if (u.protocol !== "https:" || u.username || u.password || u.port) return false;
    return TRUSTED_HOSTS.some((h) => u.hostname === h || u.hostname.endsWith(`.${h}`));
  } catch {
    return false;
  }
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
