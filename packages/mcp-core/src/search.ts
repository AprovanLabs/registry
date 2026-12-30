import { toolName, type ToolDescriptor } from "@utdk/protocol";

/** The `{namespace}.{operation}` name MCP callers pass as `tool_name`. */
export function descriptorName(tool: ToolDescriptor): string {
  return toolName(tool.namespace, tool.operation);
}

/**
 * Tokenize text into lowercase words, splitting on non-alphanumeric characters
 * and camelCase boundaries.
 */
export function tokenize(text: string): string[] {
  return text
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}

type TokenBag = Map<string, number>;

/**
 * Build a TF-IDF scoring function over a corpus of tools.
 * Field weights: name × 3, summary × 2, description × 1.
 */
export function buildTfIdf(
  tools: readonly ToolDescriptor[]
): (tool: ToolDescriptor, words: string[]) => number {
  const N = tools.length;
  if (N === 0) return () => 0;

  const bags = new Map<ToolDescriptor, { bag: TokenBag; total: number }>();
  const df = new Map<string, number>();
  for (const tool of tools) {
    const bag: TokenBag = new Map();
    let total = 0;
    const add = (text: string | undefined, weight: number) => {
      if (!text) return;
      for (const token of tokenize(text)) {
        bag.set(token, (bag.get(token) ?? 0) + weight);
        total += weight;
      }
    };
    add(descriptorName(tool), 3);
    add(tool.summary, 2);
    add(tool.description, 1);
    for (const token of bag.keys()) df.set(token, (df.get(token) ?? 0) + 1);
    bags.set(tool, { bag, total: total || 1 });
  }

  return (tool, words) => {
    const entry = bags.get(tool);
    if (!entry) return 0;
    let score = 0;
    for (const word of words) {
      const docFreq = df.get(word) ?? 0;
      if (docFreq === 0) continue;
      score += ((entry.bag.get(word) ?? 0) / entry.total) * Math.log((N + 1) / docFreq);
    }
    return score;
  };
}

const STOP = new Set(["a", "an", "the", "of", "to", "in", "on", "for", "by", "with", "and", "or", "from", "my", "all", "me", "i", "is", "that", "this", "some", "any"]);

/** Folds simple English plurals so `issues` meets `issue`. */
function stem(word: string): string {
  if (word.length <= 3 || /\d$/u.test(word)) return word;
  if (word.endsWith("ies") && word.length > 4) return `${word.slice(0, -3)}y`;
  if (/(ss|sh|ch|x|z|us)es$/u.test(word)) return word.slice(0, -2);
  if (word.endsWith("s") && !/(ss|us|is)$/u.test(word)) return word.slice(0, -1);
  return word;
}

/** Words people and APIs use for the same thing. */
const SYNONYMS: string[][] = [
  ["list", "browse", "enumerate"],
  ["get", "retrieve", "fetch", "read", "show", "describe", "view"],
  ["create", "add", "new", "insert", "make"],
  ["update", "edit", "modify", "patch", "change"],
  ["delete", "remove", "destroy"],
  ["send", "post", "publish"],
  ["search", "find", "query", "lookup"],
  ["repo", "repository"],
  ["org", "organization", "organisation"],
  ["pull", "pr"],
  ["email", "mail", "message"],
  ["channel", "conversation", "room"],
  ["current", "authenticated", "whoami"],
  ["doc", "document"],
  ["config", "configuration", "setting"],
];
const ALIKE = new Map<string, string[]>();
for (const group of SYNONYMS) for (const word of group) ALIKE.set(word, group.filter((w) => w !== word));

/** Verbs of everyday operations, strongest first. */
const COMMON = new Map<string, number>([
  ["list", 1.6], ["get", 1.3], ["search", 1.1], ["create", 1.0], ["send", 1.0], ["post", 0.8],
  ["retrieve", 1.0], ["insert", 0.8], ["update", 0.6], ["query", 0.6], ["find", 0.6], ["fetch", 0.6],
]);
/** Words that mark administrative or rarely used operations. */
const OBSCURE = new Set([
  "admin", "enterprise", "helper", "test", "setting", "rule", "ruleset", "policy", "protection", "bypass",
  "oauth", "webhook", "migration", "audit", "scim", "billing", "compliance", "legacy", "beta", "preview",
  "reaction", "ekm", "attestation", "installation", "permission", "quota", "custom", "schema",
]);

const VERBS = new Set(["delete", "remove", "patch", "put", "add", "set", "merge", "cancel", "archive"]);

const isVerb = (word: string): boolean => COMMON.has(word) || VERBS.has(word);

interface Indexed {
  name: Set<string>;
  /** The operation's words without its namespace. */
  words: string[];
  summary: Set<string>;
  text: string;
  verb?: string;
  obscure: string[];
}

const indexes = new WeakMap<ToolDescriptor, Indexed>();

function indexOf(tool: ToolDescriptor): Indexed {
  let entry = indexes.get(tool);
  if (!entry) {
    const words = tokenize(tool.operation).map(stem);
    const summary = tokenize(tool.summary ?? "").map(stem);
    const verb = words.find(isVerb) ?? summary[0];
    entry = {
      name: new Set([...tokenize(tool.namespace).map(stem), ...words]),
      words,
      summary: new Set(summary),
      text: `${descriptorName(tool)} ${tool.summary} ${tool.description ?? ""}`.toLowerCase(),
      ...(verb ? { verb } : {}),
      obscure: [...new Set(words)].filter((w) => OBSCURE.has(w)),
    };
    indexes.set(tool, entry);
  }
  return entry;
}

interface Term {
  raw: string;
  word: string;
  alike: string[];
}

function termsOf(query: string): Term[] {
  const joined = query.replace(/\bpull[\s_-]*requests?\b/giu, "pull").replace(/\bprs\b/giu, "pr");
  const raw = [...new Set(tokenize(joined))];
  const kept = raw.filter((w) => !STOP.has(w));
  return (kept.length ? kept : raw).map((w) => {
    const word = stem(w);
    return { raw: w, word, alike: ALIKE.get(word) ?? [] };
  });
}

/** How well one query word matches, 0 for no match. */
function match(entry: Indexed, term: Term): number {
  let score = 0;
  if (entry.name.has(term.word)) score += 3;
  else if (term.alike.some((w) => entry.name.has(w))) score += 2.7;
  if (entry.summary.has(term.word)) score += 2;
  else if (term.alike.some((w) => entry.summary.has(w))) score += 1.8;
  if (score > 0) return score;
  // Prefixes and partial words, then mentions in the description.
  if (term.raw.length >= 3) {
    for (const w of entry.name) if (w.startsWith(term.word)) return 1.5;
    for (const w of entry.summary) if (w.startsWith(term.word)) return 1;
  }
  return entry.text.includes(term.raw) ? 0.5 : 0;
}

/** Below this many full matches, tools matching most of the words follow. */
const FEW = 3;


/**
 * Tools matching the query, most relevant first. Plurals and common synonyms
 * match, and short, everyday operations rank above specialized ones. When few
 * tools match every word, tools matching most words follow them.
 */
export function searchTools(
  tools: readonly ToolDescriptor[],
  query: string,
  namespace?: string,
  limit = Number.POSITIVE_INFINITY
): ToolDescriptor[] {
  const terms = termsOf(query);
  if (terms.length === 0) return [];
  const source = namespace ? tools.filter((tool) => tool.namespace === namespace) : tools;
  const exact = query.trim().toLowerCase().replace(/^tools\./u, "");
  const asked = new Set(terms.flatMap((t) => [t.word, ...t.alike]));
  const asksVerb = terms.some((t) => isVerb(t.word));

  const scored: { tool: ToolDescriptor; hits: number; score: number }[] = [];
  let full = 0;
  for (const tool of source) {
    const entry = indexOf(tool);
    let hits = 0;
    let named = false;
    let score = 0;
    for (const term of terms) {
      const s = match(entry, term);
      if (s > 0) hits++;
      // A shared verb alone is too weak for a partial match.
      if (s >= 1.8 && !isVerb(term.word)) named = true;
      score += s;
    }
    if (hits === 0) continue;
    if (hits === terms.length) full++;
    else if (!named || hits * 2 < terms.length) continue;

    // Each word of the name the query did not ask for narrows the operation.
    const extra = entry.words.filter((w) => !asked.has(w) && !STOP.has(w) && w !== entry.verb).length;
    score -= Math.min(extra, 6) * 0.6;
    const common = entry.verb ? (COMMON.get(entry.verb) ?? 0) : 0;
    score += asksVerb ? common * 0.3 : common;
    for (const w of entry.obscure) if (!asked.has(w)) score -= 2.5;
    if (tool.deprecated) score -= 3;
    if (descriptorName(tool).toLowerCase() === exact || tool.operation.toLowerCase() === exact) score += 100;
    scored.push({ tool, hits, score });
  }
  return scored
    .filter((s) => s.hits === terms.length || full < FEW)
    .sort((a, b) => b.hits - a.hits || b.score - a.score)
    .slice(0, limit)
    .map(({ tool }) => tool);
}

export type ToolGrouping = "provider" | "resource";

/**
 * Group tool names by namespace, or by the resource segment that opens a
 * dotted operation path (`github.repos`). Flat operations group by namespace.
 */
export function groupTools(
  tools: readonly ToolDescriptor[],
  by: ToolGrouping
): Record<string, string[]> {
  const grouped: Record<string, string[]> = {};
  for (const tool of tools) {
    const dot = tool.operation.indexOf(".");
    const key =
      by === "resource" && dot > 0
        ? toolName(tool.namespace, tool.operation.slice(0, dot))
        : tool.namespace;
    (grouped[key] ??= []).push(descriptorName(tool));
  }
  return grouped;
}
