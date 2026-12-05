import Link from "next/link";

/**
 * Turns `[label](/internal/path)` in content text into a site link. Only paths
 * starting with "/" match, so external URLs and anything else stay plain text
 * and content can never inject markup. Used by blog posts and location pages.
 */
export function InlineLinks({ text, linkClassName }: { text: string; linkClassName?: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\]\(\/[^)\s]*\))/g).map((part, index) => {
        const match = part.match(/^\[([^\]]+)\]\((\/[^)\s]*)\)$/);
        return match ? (
          <Link key={index} href={match[2]!} className={linkClassName}>
            {match[1]}
          </Link>
        ) : (
          part
        );
      })}
    </>
  );
}
