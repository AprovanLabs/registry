import type { JsonSchema } from "@utdk/protocol";

export const isRecord = (value: unknown): value is Record<string, any> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

function typeOf(value: unknown): string {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  return typeof value;
}

const KNOWN_TYPES = new Set(["string", "number", "integer", "boolean", "object", "array", "null"]);

function matches(value: unknown, type: string): boolean {
  if (!KNOWN_TYPES.has(type)) return true;
  if (type === "integer") return Number.isInteger(value);
  return typeOf(value) === type;
}

/**
 * Problems with a response under its output schema. Messages name the path and
 * the expected shape only, so account data never reaches logs or reports.
 */
export function responseProblems(schema: unknown, value: unknown, path = "$"): string[] {
  if (!isRecord(schema)) return [];
  if (value === null && schema["nullable"] === true) return [];
  const problems: string[] = [];
  for (const key of ["anyOf", "oneOf"] as const) {
    const options = schema[key];
    if (Array.isArray(options) && options.length > 0) {
      if (!options.some((option) => responseProblems(option, value, path).length === 0)) {
        return [`${path} matches none of the allowed shapes`];
      }
    }
  }
  if (Array.isArray(schema["allOf"])) {
    for (const part of schema["allOf"]) problems.push(...responseProblems(part, value, path));
  }
  const type = schema["type"];
  if (type !== undefined) {
    const types = (Array.isArray(type) ? type : [type]).map(String);
    if (!types.some((one) => matches(value, one)))
      return [...problems, `${path} should be ${types.join(" or ")}, got ${typeOf(value)}`];
  }
  if (value === undefined || value === null) return problems;
  const allowed = schema["enum"];
  if (
    Array.isArray(allowed) &&
    allowed.length > 0 &&
    !allowed.some((one) => JSON.stringify(one) === JSON.stringify(value))
  ) {
    problems.push(`${path} is outside its declared enum`);
  }
  if (schema["const"] !== undefined && JSON.stringify(schema["const"]) !== JSON.stringify(value)) {
    problems.push(`${path} differs from its declared const`);
  }
  if (Array.isArray(value)) {
    if (isRecord(schema["items"])) {
      for (const [index, item] of value.slice(0, 20).entries()) {
        problems.push(...responseProblems(schema["items"], item, `${path}[${index}]`));
        if (problems.length >= 5) break;
      }
    }
    if (Array.isArray(schema["prefixItems"])) {
      schema["prefixItems"].forEach((item: unknown, index: number) => {
        if (index < value.length)
          problems.push(...responseProblems(item, value[index], `${path}[${index}]`));
      });
    }
  }
  if (isRecord(value)) {
    if (Array.isArray(schema["required"])) {
      for (const key of schema["required"]) {
        if (value[String(key)] === undefined) problems.push(`${path}.${String(key)} is missing`);
      }
    }
    const properties = isRecord(schema["properties"]) ? schema["properties"] : {};
    for (const [key, child] of Object.entries(properties)) {
      if (value[key] !== undefined)
        problems.push(...responseProblems(child, value[key], `${path}.${key}`));
    }
    if (isRecord(schema["additionalProperties"])) {
      for (const [key, inner] of Object.entries(value).slice(0, 20)) {
        if (!Object.hasOwn(properties, key))
          problems.push(...responseProblems(schema["additionalProperties"], inner, `${path}.*`));
      }
    }
  }
  return problems;
}

export function propertiesOf(schema: unknown): Record<string, JsonSchema> {
  return isRecord(schema) && isRecord(schema["properties"]) ? schema["properties"] : {};
}

export function requiredOf(schema: unknown): string[] {
  return isRecord(schema) && Array.isArray(schema["required"])
    ? schema["required"].map(String)
    : [];
}

/** The scalar or container type a schema names. */
export function schemaType(schema: unknown): string | undefined {
  if (!isRecord(schema)) return undefined;
  const type = schema["type"];
  if (Array.isArray(type)) return type.map(String).find((one) => one !== "null");
  if (typeof type === "string") return type;
  for (const key of ["anyOf", "oneOf", "allOf"]) {
    const options = schema[key];
    if (Array.isArray(options)) {
      for (const option of options) {
        const found = schemaType(option);
        if (found) return found;
      }
    }
  }
  if (isRecord(schema["properties"])) return "object";
  if (schema["items"]) return "array";
  return undefined;
}

/**
 * A value for offline synthesis. The string `marker` is kept wherever the
 * type allows, so the caller can find it again in the outgoing request.
 */
export function synthesize(schema: unknown, marker: string, depth = 0): unknown {
  if (!isRecord(schema) || depth > 3) return marker;
  for (const key of ["anyOf", "oneOf"]) {
    const options = schema[key];
    if (Array.isArray(options) && !schema["type"]) {
      const option = options.find((one: unknown) => schemaType(one) !== "null") ?? options[0];
      return synthesize(option, marker, depth + 1);
    }
  }
  const values = schema["enum"];
  if (Array.isArray(values) && values.length > 0 && depth > 0)
    return values.find((v: unknown) => v !== null) ?? marker;
  switch (schemaType(schema)) {
    case "integer":
    case "number":
      return 7;
    case "boolean":
      return true;
    case "array":
      return [synthesize(schema["items"], marker, depth + 1)];
    case "object": {
      const props = Object.entries(propertiesOf(schema)).slice(0, 3);
      return Object.fromEntries(
        props.length
          ? props.map(([k, v]) => [k, synthesize(v, marker, depth + 1)])
          : [["key", marker]]
      );
    }
    default:
      return marker;
  }
}
