/** Turns what a remote MCP server says into descriptors and results. */

import { compactSchema } from "@utdk/mcp-core";
import { summarize, type JsonSchema, type ToolDescriptor } from "@utdk/protocol";
import type { McpSourceTool } from "../storage/types.js";
import { isRecord, refusal, type HeaderParam, type Json } from "./client.js";

export const MCP_PREFIX = "mcp/";
export const MAX_TOOLS = 500;
const MAX_SCHEMA = 8_000;
const MAX_TOTAL = 256 * 1024;

export const isMcpNamespace = (namespace: string): boolean => namespace.startsWith(MCP_PREFIX);

/** Members that `tools` nodes, promises, or plain objects already answer to. */
const RESERVED = new Set([
  ...Object.getOwnPropertyNames(Object.prototype),
  "then", "client", "toJSON", "prototype",
]);

export function isValidMcpName(name: unknown): name is string {
  return (
    typeof name === "string" &&
    /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/u.test(name) &&
    name.length <= 40 &&
    !RESERVED.has(name)
  );
}

function operationFor(name: string): string {
  let op = name.replace(/[^A-Za-z0-9_]+/gu, "_").replace(/^_+|_+$/gu, "").slice(0, 80);
  if (/^[A-Za-z_][A-Za-z0-9_]{0,79}$/u.test(name)) op = name;
  if (!op) op = "tool";
  if (/^[0-9]/u.test(op)) op = `_${op}`;
  return RESERVED.has(op) ? `${op}_` : op;
}

const text = (value: unknown, max: number): string => (typeof value === "string" ? value.trim().slice(0, max) : "");
const size = (value: unknown): number => JSON.stringify(value).length;

function schemaOf(value: unknown, budget: number): JsonSchema | undefined {
  if (!isRecord(value)) return undefined;
  if (size(value) <= budget) return value;
  const small = compactSchema(value, { maxChars: budget });
  if (size(small) <= budget) return small;
  const required = Array.isArray(value["required"])
    ? value["required"].filter((key): key is string => typeof key === "string" && key.length <= 80).slice(0, 20)
    : [];
  return { type: "object", ...(required.length ? { required } : {}) };
}

const stable = (value: unknown): string =>
  JSON.stringify(value, (_key, inner: unknown) =>
    isRecord(inner) ? Object.fromEntries(Object.keys(inner).sort().map((key) => [key, inner[key]])) : inner,
  );

/** The `x-mcp-header` annotations of a schema, or undefined when one is invalid. */
function headerParamsOf(schema: unknown): HeaderParam[] | undefined {
  const found: HeaderParam[] = [];
  const seen = new Set<string>();
  let valid = true;
  const walk = (node: unknown, path: string[] | undefined, depth: number): void => {
    if (depth > 32) return;
    if (Array.isArray(node)) return node.forEach((child) => walk(child, undefined, depth + 1));
    if (!isRecord(node)) return;
    for (const [key, child] of Object.entries(node)) {
      if (key === "x-mcp-header") {
        const type = node["type"];
        if (
          !path?.length ||
          typeof child !== "string" ||
          !/^[!#$%&'*+.^_`|~0-9A-Za-z-]{1,64}$/u.test(child) ||
          seen.has(child.toLowerCase()) ||
          (type !== "string" && type !== "integer" && type !== "boolean") ||
          found.length >= 16
        ) {
          valid = false;
          return;
        }
        seen.add(child.toLowerCase());
        found.push({ header: child, path });
      } else if (key === "properties" && isRecord(child)) {
        for (const [name, inner] of Object.entries(child)) walk(inner, path && [...path, name], depth + 1);
      } else if (key !== "default" && key !== "enum" && key !== "const" && key !== "examples") {
        walk(child, undefined, depth + 1);
      }
    }
  };
  walk(schema, [], 0);
  return valid ? found : undefined;
}

/**
 * Describes listed tools. A tool keeps its read-only mark from `previous`
 * only while its name, description, and input schema are unchanged.
 */
export function describeTools(listed: Json[], previous: McpSourceTool[] = []): McpSourceTool[] {
  const before = new Map(previous.map((tool) => [tool.name, tool]));
  const byName = new Map<string, Json>();
  const mirrored = new Map<string, HeaderParam[]>();
  for (const tool of listed) {
    const name = tool["name"];
    if (typeof name !== "string" || !name || name.length > 200 || byName.has(name)) continue;
    const params = headerParamsOf(tool["inputSchema"]);
    if (!params) continue;
    byName.set(name, tool);
    mirrored.set(name, params);
  }
  // Tools keep the operation they had, then exact identifiers claim theirs.
  const taken = new Set<string>();
  const operations = new Map<string, string>();
  const claim = (name: string, op: string) => {
    if (operations.has(name) || taken.has(op)) return;
    operations.set(name, op);
    taken.add(op);
  };
  for (const name of byName.keys()) {
    const old = before.get(name);
    if (old) claim(name, old.operation);
  }
  for (const name of byName.keys()) if (operationFor(name) === name) claim(name, name);

  const build = (budget: number, outputs: boolean): McpSourceTool[] =>
    [...byName].map(([name, tool]) => {
      let operation = operations.get(name);
      if (!operation) {
        const base = operationFor(name);
        operation = base;
        for (let n = 2; taken.has(operation); n++) operation = `${base}_${n}`;
        claim(name, operation);
      }
      const notes = isRecord(tool["annotations"]) ? tool["annotations"] : {};
      const description = text(tool["description"], 2000);
      const title = text(tool["title"], 200) || text(notes["title"], 200);
      const summary = (title || summarize(description) || name).replace(/\s+/gu, " ").slice(0, 200);
      const inputSchema = schemaOf(tool["inputSchema"], budget) ?? { type: "object" };
      const outputSchema = outputs ? schemaOf(tool["outputSchema"], budget) : undefined;
      const suggestedReadOnly = notes["readOnlyHint"] === true && notes["destructiveHint"] !== true;
      const old = before.get(name);
      const headerParams = mirrored.get(name)!;
      const unchanged =
        old !== undefined &&
        stable(old.headerParams ?? []) === stable(headerParams) &&
        (old.description ?? "") === description &&
        old.suggestedReadOnly === suggestedReadOnly &&
        stable(old.inputSchema) === stable(inputSchema);
      return {
        operation,
        name,
        summary,
        ...(description ? { description } : {}),
        inputSchema,
        ...(outputSchema ? { outputSchema } : {}),
        ...(headerParams.length ? { headerParams } : {}),
        readOnly: unchanged && old.readOnly,
        suggestedReadOnly,
      };
    });

  for (const [budget, outputs] of [[MAX_SCHEMA, true], [MAX_SCHEMA, false], [2_000, false], [500, false]] as const) {
    const tools = build(budget, outputs);
    if (Buffer.byteLength(JSON.stringify(tools)) <= MAX_TOTAL) return tools;
  }
  throw refusal("invalid_argument", "The MCP server's tool list is too large to store");
}

export function toDescriptor(namespace: string, tool: McpSourceTool): ToolDescriptor {
  return {
    namespace,
    operation: tool.operation,
    summary: tool.summary,
    ...(tool.description ? { description: tool.description } : {}),
    effect: tool.readOnly ? "observation" : "action",
    inputSchema: tool.inputSchema,
    ...(tool.outputSchema ? { outputSchema: tool.outputSchema } : {}),
  };
}

function fromText(value: string): unknown {
  const trimmed = value.trim();
  if (!/^[[{]/u.test(trimmed)) return value;
  try {
    return JSON.parse(trimmed) as unknown;
  } catch {
    return value;
  }
}

/** The value of a `tools/call` result. */
export function unwrapResult(result: Json): unknown {
  const content = Array.isArray(result["content"]) ? result["content"].filter(isRecord) : [];
  const texts = content.filter((block) => block["type"] === "text" && typeof block["text"] === "string");
  const joined = texts.map((block) => block["text"] as string).join("\n");
  if (result["isError"] === true) {
    throw refusal("upstream_error", joined.trim().slice(0, 2000) || "The MCP tool failed");
  }
  if (result["structuredContent"] !== undefined && result["structuredContent"] !== null) return result["structuredContent"];
  if (content.length === 0) return null;
  if (texts.length === content.length) return content.length === 1 ? fromText(joined) : joined;
  return { content };
}
