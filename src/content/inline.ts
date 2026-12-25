// Inline syntax for newsroom body text.
//
// Two forms, and no others: `**bold**` and `[label](destination)`. The article
// page, the RSS feed, and the content check all read text through this file, so
// a link cannot render on the page and reach a feed reader as raw brackets.

export type InlineToken =
  | { kind: "text"; text: string }
  | { kind: "strong"; text: string }
  | { kind: "link"; text: string; href: string };

const INLINE = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^()\s]+)\)/g;

export function parseInline(text: string): InlineToken[] {
  const tokens: InlineToken[] = [];
  let end = 0;
  for (const match of text.matchAll(INLINE)) {
    if (match.index > end) tokens.push({ kind: "text", text: text.slice(end, match.index) });
    if (match[1] !== undefined) tokens.push({ kind: "strong", text: match[1] });
    else tokens.push({ kind: "link", text: match[2], href: match[3] });
    end = match.index + match[0].length;
  }
  if (end < text.length) tokens.push({ kind: "text", text: text.slice(end) });
  return tokens;
}

/** An HTTPS address, or a route on this site. Nothing else may be linked. */
export function isInlineHref(href: string): boolean {
  if (href.startsWith("/")) return !/^\/[/\\]/.test(href);
  try {
    return new URL(href).protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Plain text for feeds and word counts. An external address is kept beside its
 * label, because in an evidence-led report the link is part of the claim.
 */
export function inlineToPlainText(text: string): string {
  return parseInline(text)
    .map((token) =>
      token.kind === "link" && !token.href.startsWith("/")
        ? `${token.text} (${token.href})`
        : token.text,
    )
    .join("");
}

/** What is wrong with a string's inline syntax, or an empty list. */
export function inlineProblems(text: string): string[] {
  return parseInline(text).flatMap((token) => {
    if (token.kind === "link")
      return isInlineHref(token.href) ? [] : [`link "${token.href}" is not HTTPS or a site route`];
    return token.text.includes("](") ? [`malformed link near "${token.text.slice(0, 60)}"`] : [];
  });
}
