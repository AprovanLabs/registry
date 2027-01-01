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

const longestToken = (html: string) =>
  Math.max(0, ...decode(html).split(/\s+|(?<=[-/])/).map((token) => token.length));

/** Marks the field tables of reference docs so narrow layouts, and tables too wide to fit, stack. */
function markTable(table: string): string {
  const head = /^<table>\s*<thead>\s*<tr>\s*((?:<th>[^<]*<\/th>\s*)+)/.exec(table)?.[1];
  const names = head?.replace(/<\/th>\s*/g, ",").replaceAll("<th>", "");
  const params = names === "Name,Type,Required,Description,";
  if (!params && names !== "Field,Type,") return table;
  const widths: number[] = [];
  for (const [row] of table.matchAll(/<tr>[\s\S]*?<\/tr>/g)) {
    [...row.matchAll(/<td>([\s\S]*?)<\/td>/g)].forEach(([, cell], i) => {
      widths[i] = Math.max(widths[i] ?? 0, longestToken(cell!));
    });
  }
  const wide = widths.reduce((sum, w, i) => sum + (params && i === 2 ? 0 : w), 0) > (params ? 52 : 30);
  const kind = params ? "params" : "pairs";
  return (params ? table.replace(/(<tr>\s*<td>.*?<\/td>\s*<td>.*?<\/td>\s*)<td>Yes<\/td>/g, '$1<td class="req">Yes</td>') : table)
    .replace("<table>", `<table class="${kind}${wide ? " stacked" : ""}">`);
}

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
    .replace(/<table>[\s\S]*?<\/table>/g, (table) => `<div class="table-wrap" tabindex="0">${markTable(table)}`)
    .replace(/<\/table>/g, "</table></div>")
    .replace(/<pre>/g, '<pre tabindex="0">');
  // One page uses one layout, so neighboring operations don't differ.
  const uniform = ["params", "pairs"].reduce(
    (out, kind) => (out.includes(`<table class="${kind} stacked">`) ? out.replaceAll(`<table class="${kind}">`, `<table class="${kind} stacked">`) : out),
    html
  );
  if (!internalPrefix) return { html: uniform, headings };
  // Spec text sometimes links relative to the vendor's own site.
  const linked = uniform.replace(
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

const TOKENS =
  /("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|((?<![:\w])\/\/[^\n]*)|\b(const|let|await|async|import|from|export|default|function|return|for|try|catch|if)\b|\b(tools(?:\.\w+)+)|\b(true|false|null|\d+(?:\.\d+)?)\b/g;

/** Light build-time highlighting for short examples in TypeScript or JSON. */
export function highlight(code: string): string {
  let out = "";
  let last = 0;
  for (const match of code.matchAll(TOKENS)) {
    const [token, string, comment, keyword, call] = match;
    const kind = string ? "s" : comment ? "c" : keyword ? "k" : call ? "f" : "n";
    out += `${escapeHtml(code.slice(last, match.index))}<span class="${kind}">${escapeHtml(token)}</span>`;
    last = match.index + token.length;
  }
  return out + escapeHtml(code.slice(last));
}

const unescapeHtml = (html: string) =>
  html.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

const HIGHLIGHTED = /<pre tabindex="0"><code class="language-(ts|typescript|js|javascript|json)">([\s\S]*?)<\/code><\/pre>/g;

/** Highlights the TypeScript and JSON blocks of a rendered page. */
export function highlightDoc(doc: RenderedMarkdown): RenderedMarkdown {
  const html = doc.html.replace(HIGHLIGHTED, (block, language: string, body: string) =>
    body.includes("<")
      ? block
      : `<pre tabindex="0"><code class="language-${language}">${highlight(unescapeHtml(body))}</code></pre>`
  );
  return { ...doc, html };
}
