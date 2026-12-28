import { isRecord, propertiesOf, validateSchema } from "./schema.js";
import type { JsonSchema, ToolArgs } from "@utdk/protocol";

export type PathSegment = string | number;

export const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

export const VARIABLE_PATTERN = "^[a-z][A-Za-z0-9]{1,30}$";

/** Parses `items[0].id` or `images["12:48"]`. Returns undefined for anything else. */
export function parsePath(path: string): PathSegment[] | undefined {
  const segments: PathSegment[] = [];
  const token =
    /^(?:([A-Za-z_$][\w$]*)|\.([A-Za-z_$][\w$]*)|\[(\d{1,3})\]|\[("(?:[^"\\]|\\.)*")\])/u;
  let rest = path;
  while (rest) {
    const match = token.exec(rest);
    if (!match) return undefined;
    const [, bare, dotted, index, quoted] = match;
    if (bare !== undefined) {
      if (segments.length) return undefined;
      segments.push(bare);
    } else if (dotted !== undefined) {
      if (!segments.length) return undefined;
      segments.push(dotted);
    } else if (index !== undefined) segments.push(Number(index));
    else segments.push(JSON.parse(quoted!) as string);
    rest = rest.slice(match[0].length);
  }
  return segments.length ? segments : undefined;
}

export function pathCode(root: string, segments: PathSegment[]): string {
  return segments.reduce<string>(
    (code, segment) =>
      typeof segment === "number"
        ? `${code}[${segment}]`
        : /^[A-Za-z_$][\w$]*$/u.test(segment)
          ? `${code}.${segment}`
          : `${code}[${JSON.stringify(segment)}]`,
    root
  );
}

function members(schema: JsonSchema, depth = 0): JsonSchema[] {
  if (depth > 4) return [schema];
  const parts: JsonSchema[] = [];
  for (const key of ["allOf", "anyOf", "oneOf"] as const) {
    const options = schema[key];
    if (Array.isArray(options)) {
      for (const option of options) if (isRecord(option)) parts.push(...members(option, depth + 1));
    }
  }
  if (!parts.length) return [schema];
  return Object.keys(propertiesOf(schema)).length || schema.items ? [schema, ...parts] : parts;
}

const typesOf = (schema: JsonSchema): string[] =>
  (Array.isArray(schema.type) ? schema.type : schema.type ? [schema.type] : []).map(String);

/** Top-level fields of a result, including those from combined schemas. */
export function resultFields(schema: JsonSchema | undefined): string[] {
  if (!schema) return [];
  return [...new Set(members(schema).flatMap((member) => Object.keys(propertiesOf(member))))];
}

export function resultProperties(schema: JsonSchema): Record<string, JsonSchema> {
  if (!Array.isArray(schema.allOf)) return propertiesOf(schema);
  return Object.assign({}, ...members(schema).map(propertiesOf));
}

export type PathResolution = { schema?: JsonSchema; error?: string };

/**
 * Follows a path through a schema. Where the compacted manifest schema stops
 * describing the shape, the rest of the path is accepted.
 */
export function resolvePath(
  schema: JsonSchema | undefined,
  segments: PathSegment[]
): PathResolution {
  let current: JsonSchema | undefined = schema;
  const walked: PathSegment[] = [];
  for (const segment of segments) {
    if (!current) return {};
    const described = members(current).filter((member) => {
      const types = typesOf(member);
      return !(types.length === 1 && types[0] === "null");
    });
    const detailed = described.filter(
      (member) =>
        Object.keys(propertiesOf(member)).length ||
        member.items ||
        isRecord(member.additionalProperties)
    );
    const options = Array.isArray(current.allOf) && detailed.length ? detailed : described;
    let next: JsonSchema | undefined;
    let open = false;
    let found = false;
    for (const option of options) {
      const types = typesOf(option);
      const props = propertiesOf(option);
      const opaque =
        !types.length &&
        !Object.keys(props).length &&
        !option.items &&
        !option.additionalProperties;
      if (opaque) {
        open = true;
        continue;
      }
      if (typeof segment === "number") {
        if (types.includes("array") || option.items) {
          found = true;
          next = isRecord(option.items) ? option.items : {};
          break;
        }
      } else if (props[segment]) {
        found = true;
        next = props[segment];
        break;
      } else if (isRecord(option.additionalProperties)) {
        found = true;
        next = option.additionalProperties;
        break;
      } else if (
        (types.includes("object") || !types.length) &&
        (!Object.keys(props).length || option.additionalProperties === true)
      ) {
        open = true;
      } else if (types.includes("string") && segment === "length") {
        found = true;
        next = { type: "integer" };
        break;
      }
      if (segment === "length" && (types.includes("array") || option.items)) {
        found = true;
        next = { type: "integer" };
        break;
      }
    }
    const here = walked.length ? pathCode("", walked).replace(/^\./u, "") : "the result";
    if (!found) {
      if (open) return {};
      const known = resultFields(current);
      const hint =
        !walked.length &&
        (segment === "data" || segment === "meta" || segment === "body" || segment === "result")
          ? " Tool calls resolve to the operation result itself, so read its fields directly."
          : "";
      return {
        error: `${JSON.stringify(segment)} is not on ${here}${known.length ? ` (fields: ${known.slice(0, 12).join(", ")})` : ""}.${hint}`,
      };
    }
    walked.push(segment);
    current = next;
  }
  return current ? { schema: current } : {};
}

function scalarTypes(schema: JsonSchema): Set<string> {
  const out = new Set<string>();
  for (const member of members(schema)) {
    const types = typesOf(member);
    if (!types.length) out.add("unknown");
    for (const type of types) out.add(type === "integer" ? "number" : type);
  }
  return out;
}

export function compatible(
  source: JsonSchema | undefined,
  target: JsonSchema | undefined
): boolean {
  if (!source || !target) return true;
  const a = scalarTypes(source);
  const b = scalarTypes(target);
  if (a.has("unknown") || b.has("unknown")) return true;
  return [...a].some((type) => b.has(type));
}

/** Validates args whose bound paths will be supplied by expressions. */
export function validateBoundArgs(
  schema: JsonSchema,
  args: ToolArgs,
  bound: PathSegment[][],
  at: string
): string[] {
  const filled = clone(args) as ToolArgs;
  const skip = new Set<string>();
  for (const segments of bound) {
    setPath(filled, segments, undefined, true);
    skip.add(joinPath(at, segments));
  }
  const open =
    Array.isArray(schema.allOf) || Array.isArray(schema.anyOf) || Array.isArray(schema.oneOf);
  return validateSchema(schema, filled, at, { strictRoot: !open }).filter((error) => {
    const location = error.slice(0, error.indexOf(":"));
    if (error.endsWith("unknown property")) return true;
    return !skip.has(location);
  });
}

function joinPath(at: string, segments: PathSegment[]): string {
  return at + segments.map((s) => (typeof s === "number" ? `[${s}]` : `.${s}`)).join("");
}

export function hasPath(value: unknown, segments: PathSegment[]): boolean {
  let current: any = value;
  for (const segment of segments) {
    if (current === null || typeof current !== "object" || !(segment in current)) return false;
    current = current[segment];
  }
  return true;
}

export function setPath(
  target: Record<string, any>,
  segments: PathSegment[],
  value: unknown,
  create = false
): boolean {
  let current: any = target;
  for (let i = 0; i < segments.length - 1; i += 1) {
    const segment = segments[i]!;
    if (current[segment] === undefined && create)
      current[segment] = typeof segments[i + 1] === "number" ? [] : {};
    current = current[segment];
    if (current === null || typeof current !== "object") return false;
  }
  current[segments.at(-1)!] = value;
  return true;
}
