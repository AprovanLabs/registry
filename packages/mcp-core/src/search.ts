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

/**
 * Tools containing every query word in their name, summary, or description,
 * ordered by TF-IDF relevance.
 */
export function searchTools(
  tools: readonly ToolDescriptor[],
  query: string,
  namespace?: string,
  limit = Number.POSITIVE_INFINITY
): ToolDescriptor[] {
  const words = tokenize(query);
  if (words.length === 0) return [];

  const source = namespace ? tools.filter((tool) => tool.namespace === namespace) : tools;
  const matches = source.filter((tool) => {
    const text = `${descriptorName(tool)} ${tool.summary} ${tool.description ?? ""}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });
  if (matches.length === 0) return [];

  const score = buildTfIdf(source);
  return matches
    .map((tool) => ({ tool, score: score(tool, words) }))
    .sort((a, b) => b.score - a.score)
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
