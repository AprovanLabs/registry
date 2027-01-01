import { claimAnchor, type DocsContext } from "@utdk/docs";
import type { OperationClaim, ToolDescriptor } from "@utdk/protocol";

export type PageClaim = OperationClaim & { anchor: string; operation: string };

const BULB =
  '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>';

const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export function claimsByAnchor(tools: readonly ToolDescriptor[], context: DocsContext): Map<string, PageClaim> {
  const groups: Array<[string, readonly OperationClaim[]]> = [
    ...tools.map((tool): [string, OperationClaim[]] => [tool.operation, tool.claims ?? []]),
    ...(context.adapterClaims ?? []).flatMap(({ contract, operations }) =>
      Object.entries(operations).map(([operation, claims]): [string, OperationClaim[]] => [`${contract}.${operation}`, claims])
    ),
  ];
  return new Map(
    groups.flatMap(([operation, claims]) =>
      claims.map((claim): [string, PageClaim] => {
        const key = claimAnchor(operation, claim.id);
        return [key, { ...claim, operation, anchor: `claim-${key.toLowerCase().replace(/[^\w-]/g, "-")}` }];
      })
    )
  );
}

/** Only claims with something beyond their text get a details control. */
const hasDetails = (claim: OperationClaim) => Boolean(claim.law || claim.tests?.length);

export function attachClaims(html: string, claims: Map<string, PageClaim>): { html: string; claims?: PageClaim[] } {
  if (!claims.size) return { html };
  const found: PageClaim[] = [];
  const out = html.replace(/<!-- claim: ([^\s]+) -->\s*<p>([\s\S]*?)<\/p>/g, (_, key: string, body: string) => {
    const claim = claims.get(key);
    if (!claim || !hasDetails(claim)) return `<p>${body}</p>`;
    found.push(claim);
    const label = `Details: ${escape(claim.summary)}`;
    return (
      `<p class="claim" data-claim="${claim.anchor}">${body}\u00a0` +
      `<button type="button" class="claim-toggle" aria-label="${label}" title="Details" aria-expanded="false" aria-controls="${claim.anchor}">${BULB}</button></p>`
    );
  });
  return found.length ? { html: out, claims: found } : { html: out };
}

/** The citation in a claim's text, named by its link text. */
export function citation(claim: OperationClaim): { vendor: string; title: string; href: string } | undefined {
  if (!claim.source) return undefined;
  const match = [...claim.text.matchAll(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g)].find((m) => m[2] === claim.source);
  const title = match?.[1] ?? new URL(claim.source).hostname;
  return { vendor: title.split(" ")[0]!, title, href: claim.source };
}

export function conditions(claim: OperationClaim): string[] {
  return [
    ...Object.entries(claim.when ?? {}).map(([arg, value]) => `${arg} = ${JSON.stringify(value)}`),
    ...(claim.requires ?? []).map((arg) => `${arg} is set`),
  ];
}

/** Breaks long Lean lines where a reader would: between parameters and before `||` or `&&`. */
export function layoutLean(source: string, width = 40): string {
  const wrap = (text: string) => {
    const lines: string[] = [];
    for (const word of text.split(/\s+/)) {
      const last = lines.at(-1);
      if (last !== undefined && last.length + word.length < width) lines[lines.length - 1] = `${last} ${word}`;
      else lines.push(word);
    }
    return lines.join("\n");
  };
  return source.replace(/\/--[\s\S]*?-\//g, (comment) => wrap(comment)).split("\n").flatMap((line) => {
    if (line.length <= width) return [line];
    const def = /^(def \S+)((?: \([^)]*\))+)( : .* :=)( .*)?$/.exec(line);
    if (def) {
      const [, name, params, result, body = ""] = def;
      const head = `${name}${params}${result}`;
      const out = head.length <= width ? [head] : [name!, ...params!.trim().split(/ (?=\()/).map((p) => `    ${p}`)];
      if (head.length > width) {
        if (out.at(-1)!.length + result!.length <= width) out[out.length - 1] += result;
        else out.push(`   ${result}`);
      }
      return body ? [...out, ...split(` ${body}`)] : out;
    }
    return line.startsWith("  ") ? split(line) : [line];
  }).join("\n");
}

function split(line: string): string[] {
  const indent = /^\s*/.exec(line)![0];
  return line.trim().split(/ (?=(?:\|\||&&) )/).map((part) => indent + part);
}

/** Light highlighting for a short Lean excerpt. */
export function highlightLean(source: string): string {
  return source
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(
      /("[^"\n]*")|(\/-[\s\S]*?-\/)|\b(?:def|structure|where|theorem|if|then|else|some|none|true|false|match|with)\b/g,
      (token, text, comment) =>
        text ? token : `<span class="${comment ? "text-syntax-comment" : "text-violet-700"}">${token}</span>`
  );
}
