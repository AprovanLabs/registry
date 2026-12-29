import { marked, type Token } from "marked";

export type Heading = { id: string; text: string };
export type RenderedMarkdown = { html: string; headings: Heading[] };

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

const decode = (text: string) =>
  text
    .replace(/<[^>]+>/g, "")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

/** Renders documentation markdown with heading anchors, an outline, and scrollable tables. */
export function renderDoc(
  markdown: string,
  anchorFor: (text: string) => string = slugify,
  internalPrefix?: string
): RenderedMarkdown {
  const headings: Heading[] = [];
  const used = new Set<string>();
  const html = (marked.parse(markdown, { async: false }) as string)
    .replace(/<h([23])>(.*?)<\/h\1>/g, (_, level: string, inner: string) => {
      const text = decode(inner);
      const base = anchorFor(text) || "section";
      let id = base;
      for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
      used.add(id);
      if (level === "2") headings.push({ id, text });
      return `<h${level} id="${id}">${inner}</h${level}>`;
    })
    .replace(/<table>/g, '<div class="table-wrap" tabindex="0"><table>')
    .replace(/<\/table>/g, "</table></div>")
    .replace(/<pre>/g, '<pre tabindex="0">');
  if (!internalPrefix) return { html, headings };
  // Spec text sometimes links relative to the vendor's own site.
  const linked = html.replace(
    /<a href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g,
    (link, href: string, text: string) =>
      /^(https?:\/\/|mailto:|#)/u.test(href) || href.startsWith(internalPrefix) ? link : text
  );
  return { html: linked, headings };
}

/** Inline markdown for summaries that may carry `code` or links. */
export function renderInline(markdown: string): string {
  return marked.parseInline(markdown, { async: false }) as string;
}

export function plainText(markdown: string): string {
  const walk = (tokens: Token[]): string =>
    tokens
      .map((token) => {
        if ("tokens" in token && token.tokens) return walk(token.tokens);
        if ("items" in token && Array.isArray(token.items)) return walk(token.items as Token[]);
        if (token.type === "codespan") return token.text as string;
        if ("text" in token && typeof token.text === "string") return decode(token.text);
        return "";
      })
      .join("");
  return marked
    .lexer(markdown)
    .map((token) => walk([token]))
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

export type DocNavSection = {
  title: string;
  links: Array<{ label: string; href: string; current?: boolean }>;
};

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Light build-time highlighting for short example calls. */
export function highlight(code: string): string {
  return escapeHtml(code).replace(
    /("(?:\\.|[^"\\])*")|\b(const|await|import|from|return)\b|(tools(?:\.\w+)+)/g,
    (_, string?: string, keyword?: string, call?: string) =>
      string
        ? `<span class="s">${string}</span>`
        : keyword
          ? `<span class="k">${keyword}</span>`
          : `<span class="f">${call}</span>`
  );
}
