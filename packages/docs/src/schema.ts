import type { JsonSchema, ToolDescriptor } from "@utdk/protocol";

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function typeMatches(type: string, value: unknown): boolean {
  switch (type) {
    case "string":
      return typeof value === "string";
    case "number":
      return typeof value === "number" && Number.isFinite(value);
    case "integer":
      return Number.isInteger(value);
    case "boolean":
      return typeof value === "boolean";
    case "null":
      return value === null;
    case "array":
      return Array.isArray(value);
    case "object":
      return isRecord(value);
    default:
      return true;
  }
}

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

export function requiredKeys(schema: JsonSchema): string[] {
  return Array.isArray(schema.required)
    ? schema.required.filter((key): key is string => typeof key === "string")
    : [];
}

export function propertiesOf(schema: JsonSchema): Record<string, JsonSchema> {
  if (!isRecord(schema.properties)) return {};
  const out: Record<string, JsonSchema> = {};
  for (const [key, value] of Object.entries(schema.properties)) {
    out[key] = isRecord(value) ? value : {};
  }
  return out;
}

/**
 * Validates `value` against the JSON Schema subset descriptor manifests use.
 * `strictRoot` rejects undeclared top-level keys.
 */
export function validateSchema(
  schema: JsonSchema,
  value: unknown,
  at = "$",
  options: { strictRoot?: boolean } = {}
): string[] {
  const errors: string[] = [];
  const types = Array.isArray(schema.type)
    ? schema.type.map(String)
    : typeof schema.type === "string"
      ? [schema.type]
      : [];
  if (types.length && !types.some((type) => typeMatches(type, value))) {
    return [`${at}: expected ${types.join(" | ")}`];
  }
  if (Array.isArray(schema.enum) && !schema.enum.some((option) => same(option, value))) {
    errors.push(
      `${at}: ${JSON.stringify(value)} is not one of ${schema.enum.slice(0, 12).join(", ")}`
    );
  }
  if ("const" in schema && !same(schema.const, value)) {
    errors.push(`${at}: expected ${JSON.stringify(schema.const)}`);
  }
  if (typeof value === "string") {
    if (typeof schema.minLength === "number" && value.trim().length < schema.minLength) {
      errors.push(`${at}: must be at least ${schema.minLength} characters`);
    }
    if (typeof schema.maxLength === "number" && value.length > schema.maxLength) {
      errors.push(`${at}: must be at most ${schema.maxLength} characters`);
    }
    if (typeof schema.pattern === "string" && !new RegExp(schema.pattern).test(value)) {
      errors.push(`${at}: must match ${schema.pattern}`);
    }
  }
  if (Array.isArray(value)) {
    if (typeof schema.minItems === "number" && value.length < schema.minItems) {
      errors.push(`${at}: needs at least ${schema.minItems} items`);
    }
    if (typeof schema.maxItems === "number" && value.length > schema.maxItems) {
      errors.push(`${at}: allows at most ${schema.maxItems} items`);
    }
    const items = schema.items;
    const prefix = Array.isArray(schema.prefixItems) ? schema.prefixItems : [];
    value.forEach((item, index) => {
      const itemSchema = prefix[index] ?? items;
      if (isRecord(itemSchema)) errors.push(...validateSchema(itemSchema, item, `${at}[${index}]`));
    });
  }
  if (isRecord(value)) {
    const properties = propertiesOf(schema);
    for (const key of requiredKeys(schema)) {
      if (!(key in value)) errors.push(`${at}.${key}: required`);
    }
    const declared = new Set([...Object.keys(properties), ...requiredKeys(schema)]);
    const extra = schema.additionalProperties;
    for (const [key, child] of Object.entries(value)) {
      const childSchema = properties[key];
      if (childSchema) {
        errors.push(...validateSchema(childSchema, child, `${at}.${key}`));
      } else if (declared.has(key)) {
        continue;
      } else if (isRecord(extra)) {
        errors.push(...validateSchema(extra, child, `${at}.${key}`));
      } else if (extra === false || (options.strictRoot && extra !== true)) {
        errors.push(`${at}.${key}: unknown property`);
      }
    }
  }
  if (Array.isArray(schema.allOf)) {
    for (const part of schema.allOf) {
      if (isRecord(part)) errors.push(...validateSchema(part, value, at));
    }
  }
  // oneOf is checked like anyOf: compacted specs often overlap.
  for (const key of ["anyOf", "oneOf"] as const) {
    const options = schema[key];
    if (!Array.isArray(options) || options.length === 0) continue;
    const results = options.map((option) =>
      isRecord(option) ? validateSchema(option, value, at) : []
    );
    if (!results.some((result) => result.length === 0)) {
      const closest = [...results].sort((a, b) => a.length - b.length)[0] ?? [];
      errors.push(`${at}: matches no ${key} option (${closest.slice(0, 3).join("; ")})`);
    }
  }
  return errors;
}

/** Lower is a simpler, safer example call. */
export function callRank(tool: ToolDescriptor): number {
  return (
    (tool.deprecated ? 100 : 0) +
    (tool.effect === "action" ? 5 : 0) +
    (tool.streaming ? 5 : 0) +
    (/delete|remove|destroy|revoke/iu.test(tool.operation) ? 20 : 0) +
    requiredKeys(tool.inputSchema).length * 2
  );
}
