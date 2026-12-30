import type { JsonSchema } from "@utdk/protocol";

export interface CompactSchemaOptions {
  /** Approximate size budget in characters of JSON. Default 4000. */
  maxChars?: number;
}

type Node = Record<string, unknown>;
const isNode = (v: unknown): v is Node => typeof v === "object" && v !== null && !Array.isArray(v);

interface Level {
  depth: number;
  props: number;
  text: number;
  values: number;
}

const LEVELS: Level[] = [
  { depth: 4, props: 40, text: 160, values: 20 },
  { depth: 3, props: 25, text: 100, values: 12 },
  { depth: 2, props: 15, text: 60, values: 8 },
  { depth: 1, props: 10, text: 0, values: 5 },
];

const clip = (text: string, max: number): string => {
  const line = text.replace(/\s+/gu, " ").trim();
  return line.length <= max ? line : `${line.slice(0, max - 1).trimEnd()}…`;
};

function trim(schema: unknown, level: Level, depth: number): unknown {
  if (!isNode(schema)) return schema;
  const out: Node = {};
  for (const key of ["type", "format", "nullable", "const", "default"]) {
    const v = schema[key];
    if (v !== undefined && (typeof v !== "object" || key === "type")) out[key] = v;
  }
  if (level.text && typeof schema["description"] === "string") out["description"] = clip(schema["description"], level.text);
  if (Array.isArray(schema["enum"])) out["enum"] = schema["enum"].slice(0, level.values);

  const inner = depth < level.depth;
  for (const key of ["oneOf", "anyOf", "allOf"]) {
    const options = schema[key];
    if (!Array.isArray(options)) continue;
    if (inner) out[key] = options.slice(0, 4).map((o) => trim(o, level, depth + 1));
    else if (out["type"] === undefined) {
      const types = [...new Set(options.map((o) => (isNode(o) ? o["type"] : undefined)).filter((t) => typeof t === "string"))];
      if (types.length) out["type"] = types.length === 1 ? types[0] : types;
    }
  }
  if (schema["items"] !== undefined && inner) out["items"] = trim(schema["items"], level, depth + 1);
  if (isNode(schema["additionalProperties"]) && inner) {
    out["additionalProperties"] = trim(schema["additionalProperties"], level, depth + 1);
  }

  const required = Array.isArray(schema["required"]) ? (schema["required"] as string[]) : [];
  if (required.length) out["required"] = required;
  const props = schema["properties"];
  if (isNode(props) && inner) {
    const names = Object.keys(props).sort((a, b) => Number(required.includes(b)) - Number(required.includes(a)));
    const kept = names.slice(0, Math.max(level.props, required.length));
    out["properties"] = Object.fromEntries(kept.map((n) => [n, trim(props[n], level, depth + 1)]));
    if (kept.length < names.length) out["x-omitted"] = names.slice(kept.length, kept.length + 30);
  }
  return out;
}

/**
 * A smaller copy of a JSON Schema for a model's context. Required properties
 * always stay. Optional properties left out are named in `x-omitted`.
 */
export function compactSchema(schema: JsonSchema, options: CompactSchemaOptions = {}): JsonSchema {
  const max = options.maxChars ?? 4000;
  let out = schema;
  for (const level of LEVELS) {
    out = trim(schema, level, 0) as JsonSchema;
    if (JSON.stringify(out).length <= max) break;
  }
  return out;
}
