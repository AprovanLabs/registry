/** Turns a tool descriptor's input schema into form fields and back into call arguments. */
import type { JsonSchema, ToolArgs } from "@utdk/protocol";

type Kind =
  | "string"
  | "number"
  | "integer"
  | "boolean"
  | "enum"
  | "list"
  | "object"
  | "json"
  | "any"
  | "text-or-json";

export type FormField = {
  name: string;
  kind: Kind;
  typeLabel: string;
  required: boolean;
  nullable: boolean;
  description: string;
  placeholder: string;
  options: unknown[];
  itemKind?: "string" | "number" | "integer";
  children?: FormField[];
  /** Other scalar types a text union accepts, and the fixed text choices, if any. */
  scalars?: string[];
  choices?: unknown[];
};

/** Leaf drafts are strings; object drafts nest. `extra` keeps keys the form cannot show. */
export type Draft = {
  values: Record<string, string | Draft>;
  extra: Record<string, unknown>;
  /** Numbers and booleans a text union was filled with, so the same text keeps that type. */
  prefilled?: Record<string, number | boolean>;
};

export type FieldErrors = Record<string, string>;

const MAX_DEPTH = 2;
const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const list = (value: unknown): JsonSchema[] => (Array.isArray(value) ? value.filter(isRecord) : []);

const typesOf = (schema: JsonSchema): string[] =>
  Array.isArray(schema.type)
    ? schema.type.map(String)
    : typeof schema.type === "string"
      ? [schema.type]
      : isRecord(schema.properties)
        ? ["object"]
        : schema.items
          ? ["array"]
          : [];

/** Merges `allOf` and drops `null` alternatives. */
function normalize(
  schema: JsonSchema,
  depth = 0
): { schema: JsonSchema; nullable: boolean; variants: JsonSchema[] } {
  let current = { ...schema };
  let nullable = schema.nullable === true || typesOf(schema).includes("null");
  if (depth > 6) return { schema: current, nullable, variants: [] };
  if (Array.isArray(current.allOf)) {
    const { allOf, ...rest } = current;
    const merged: JsonSchema = { ...rest };
    const properties: Record<string, unknown> = isRecord(rest.properties)
      ? { ...rest.properties }
      : {};
    const required = new Set(Array.isArray(rest.required) ? rest.required : []);
    for (const part of list(allOf)) {
      const inner = normalize(part, depth + 1);
      nullable ||= inner.nullable;
      for (const [key, value] of Object.entries(inner.schema))
        if (merged[key] === undefined) merged[key] = value;
      if (isRecord(inner.schema.properties)) Object.assign(properties, inner.schema.properties);
      if (Array.isArray(inner.schema.required))
        inner.schema.required.forEach((r) => required.add(r));
    }
    if (Object.keys(properties).length) merged.properties = properties;
    if (required.size) merged.required = [...required];
    current = merged;
  }
  const alternatives = list(current.oneOf ?? current.anyOf);
  const variants = alternatives
    .filter((v) => {
      if (v.type === "null") nullable = true;
      return v.type !== "null";
    })
    .map((v) => {
      const inner = normalize(v, depth + 1);
      nullable ||= inner.nullable;
      return inner.schema;
    });
  if (alternatives.length) {
    const { oneOf: _one, anyOf: _any, ...rest } = current;
    if (variants.length === 1) current = { ...variants[0], ...rest };
    else if (
      variants.length > 1 &&
      variants.every((v) => v.const !== undefined || Array.isArray(v.enum))
    ) {
      current = {
        ...rest,
        type: typesOf(variants[0]!),
        enum: variants.flatMap((v) => enumOf(v) ?? []),
      };
    } else return { schema: rest, nullable, variants };
  }
  return { schema: current, nullable, variants: [] };
}

function enumOf(schema: JsonSchema): unknown[] | null {
  if (Array.isArray(schema.enum)) return schema.enum.filter((v) => v !== null);
  return schema.const !== undefined ? [schema.const] : null;
}

const label = (schema: JsonSchema): string => {
  const type = typesOf(schema).find((t) => t !== "null") ?? (enumOf(schema) ? "enum" : "any");
  if (type === "array") {
    const items = isRecord(schema.items)
      ? typesOf(schema.items).find((t) => t !== "null")
      : undefined;
    return `${items ?? "any"}[]`;
  }
  return typeof schema.format === "string" && type === "string"
    ? `${type} (${schema.format})`
    : type;
};

export function plainDescription(value: unknown): string {
  if (typeof value !== "string") return "";
  const text = value
    .replace(/<\/?[A-Za-z][^>]*>/gu, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/gu, "$1")
    .replace(/[`*]/gu, "")
    .replace(/\s+/gu, " ")
    .trim();
  return text.length > 220 ? `${text.slice(0, 219).trimEnd()}…` : text;
}

const FORMAT_HINTS: Record<string, string> = {
  "date-time": "2026-01-31T12:00:00Z",
  date: "2026-01-31",
  email: "name@example.com",
  uri: "https://example.com",
  url: "https://example.com",
  uuid: "00000000-0000-0000-0000-000000000000",
};

function textUnion(field: FormField, kinds: string[], choices: unknown[]): FormField {
  return {
    ...field,
    kind: "text-or-json",
    scalars: kinds.filter((k) => k === "number" || k === "integer" || k === "boolean"),
    choices,
  };
}

function toField(name: string, raw: JsonSchema, required: boolean, depth: number): FormField {
  const { schema, nullable, variants } = normalize(raw);
  const base: FormField = {
    name,
    kind: "any",
    typeLabel: label(schema),
    required,
    nullable,
    description: plainDescription(schema.description),
    placeholder:
      schema.default !== undefined && schema.default !== null
        ? `Default: ${JSON.stringify(schema.default)}`
        : "",
    options: [],
  };
  if (variants.length) {
    const kinds = [...new Set(variants.map((v) => typesOf(v).find((t) => t !== "null") ?? "any"))];
    const labels = [...new Set(variants.map(label))];
    base.typeLabel =
      labels.length > 3 ? `${labels.slice(0, 3).join(" | ")} | …` : labels.join(" | ");
    if (
      kinds.length === 1 &&
      (kinds[0] === "string" || kinds[0] === "integer" || kinds[0] === "number")
    ) {
      return { ...base, kind: kinds[0] };
    }
    if (!kinds.includes("string")) return { ...base, kind: "json" };
    return textUnion(
      base,
      kinds,
      variants.flatMap((v) => enumOf(v) ?? [])
    );
  }
  const options = enumOf(schema);
  if (options?.length) return { ...base, kind: "enum", options };
  const types = [...new Set(typesOf(schema).filter((t) => t !== "null"))];
  if (types.length > 1) {
    const field = { ...base, typeLabel: types.join(" | ") };
    return types.includes("string") ? textUnion(field, types, []) : { ...field, kind: "json" };
  }
  const type = types[0];
  if (type === "string") {
    return {
      ...base,
      kind: "string",
      placeholder: base.placeholder || FORMAT_HINTS[String(schema.format)] || "",
    };
  }
  if (type === "number" || type === "integer" || type === "boolean") return { ...base, kind: type };
  if (type === "array") {
    const item = isRecord(schema.items) ? normalize(schema.items).schema : {};
    const itemType = typesOf(item).find((t) => t !== "null");
    if (itemType === "string" || itemType === "number" || itemType === "integer") {
      const choices = enumOf(item);
      return {
        ...base,
        kind: "list",
        itemKind: itemType,
        options: choices ?? [],
        placeholder:
          base.placeholder ||
          (choices?.length ? choices.slice(0, 3).join(", ") : "Comma-separated values"),
      };
    }
    return { ...base, kind: "json", placeholder: base.placeholder || "[ … ]" };
  }
  if (type === "object") {
    const properties = isRecord(schema.properties) ? schema.properties : {};
    if (
      depth < MAX_DEPTH &&
      Object.keys(properties).length &&
      Object.keys(properties).length <= 30
    ) {
      return { ...base, kind: "object", children: fieldsOf(schema, depth + 1) };
    }
    return { ...base, kind: "json", typeLabel: "object", placeholder: base.placeholder || "{ … }" };
  }
  if (isRecord(schema.properties)) return { ...base, kind: "json" };
  return {
    ...base,
    kind: "any",
    typeLabel: "any",
    placeholder: base.placeholder || "Text or JSON",
  };
}

function fieldsOf(schema: JsonSchema, depth: number): FormField[] {
  const properties = isRecord(schema.properties) ? schema.properties : {};
  const required = new Set(Array.isArray(schema.required) ? schema.required.map(String) : []);
  return Object.entries(properties)
    .map(([name, value]) => toField(name, isRecord(value) ? value : {}, required.has(name), depth))
    .sort((a, b) => Number(b.required) - Number(a.required));
}

export function schemaFields(schema: JsonSchema): FormField[] {
  return fieldsOf(normalize(schema).schema, 0);
}

const emptyDraft = (): Draft => ({ values: {}, extra: {} });

/** Fills a form from call arguments. Values a control cannot represent stay in `extra`. */
export function toDraft(fields: FormField[], args: ToolArgs): Draft {
  const draft: Draft = { values: {}, extra: { ...args } };
  for (const field of fields) {
    if (!Object.hasOwn(args, field.name)) continue;
    const original = args[field.name];
    const value = toDraftValue(field, original);
    if (value === undefined) continue;
    draft.values[field.name] = value;
    if (
      field.kind === "text-or-json" &&
      (typeof original === "number" || typeof original === "boolean")
    ) {
      draft.prefilled = { ...draft.prefilled, [field.name]: original };
    }
    delete draft.extra[field.name];
  }
  return draft;
}

function toDraftValue(field: FormField, value: unknown): string | Draft | undefined {
  if (value === undefined || value === null) return undefined;
  switch (field.kind) {
    case "string":
      return typeof value === "string" && value !== "" ? value : undefined;
    case "number":
    case "integer":
      return typeof value === "number" ? String(value) : undefined;
    case "boolean":
      return typeof value === "boolean" ? String(value) : undefined;
    case "enum": {
      const encoded = JSON.stringify(value);
      return field.options.some((o) => JSON.stringify(o) === encoded) ? encoded : undefined;
    }
    case "list": {
      if (!Array.isArray(value) || !value.length) return undefined;
      const fits = value.every((v) =>
        field.itemKind === "string"
          ? typeof v === "string" &&
            v !== "" &&
            v.trim() === v &&
            !/[,\n]/u.test(v) &&
            !v.startsWith("[")
          : typeof v === "number"
      );
      return fits ? value.join(", ") : JSON.stringify(value);
    }
    case "object":
      return isRecord(value) && Object.keys(value).length
        ? toDraft(field.children!, value)
        : undefined;
    case "text-or-json":
    case "any":
      if (typeof value === "string") {
        const parsed = parseLoose(value, field);
        return parsed.ok && parsed.value === value && value !== "" ? value : JSON.stringify(value);
      }
      return JSON.stringify(value);
    case "json":
      return JSON.stringify(value, null, 2);
  }
}

type Parsed = { ok: true; value: unknown } | { ok: false; error: string };

function parseJson(text: string): Parsed {
  try {
    return { ok: true, value: JSON.parse(text) };
  } catch (error) {
    return {
      ok: false,
      error: `Invalid JSON: ${error instanceof Error ? error.message : String(error)}`,
    };
  }
}

function parseLoose(
  text: string,
  { kind, scalars, choices }: FormField,
  prefilled?: number | boolean
): Parsed {
  const trimmed = text.trim();
  if (/^[[{"]/u.test(trimmed)) {
    const parsed = parseJson(trimmed);
    // Prose that happens to start with a bracket is still text.
    return parsed.ok || kind === "any" || trimmed.startsWith("{")
      ? parsed
      : { ok: true, value: text };
  }
  if (prefilled !== undefined && trimmed === String(prefilled)) {
    return { ok: true, value: prefilled };
  }
  if (scalars?.length) {
    const parsed = parseJson(trimmed);
    // Text such as `false` can be both a boolean and a fixed text choice.
    if (parsed.ok && (!choices?.includes(text) || typeof prefilled === typeof parsed.value)) {
      const { value } = parsed;
      if (typeof value === "boolean" && scalars.includes("boolean")) return parsed;
      if (
        typeof value === "number" &&
        (scalars.includes("number") || (scalars.includes("integer") && Number.isInteger(value)))
      ) {
        return parsed;
      }
    }
  }
  if (kind === "any") {
    const parsed = parseJson(trimmed);
    if (parsed.ok && typeof parsed.value !== "string") return parsed;
  }
  return { ok: true, value: text };
}

function parseNumber(text: string, integer: boolean): Parsed {
  const value = Number(text);
  if (!text.trim() || !Number.isFinite(value)) return { ok: false, error: "Enter a number." };
  if (integer && !Number.isInteger(value)) return { ok: false, error: "Enter a whole number." };
  return { ok: true, value };
}

function parseLeaf(field: FormField, text: string, prefilled?: number | boolean): Parsed {
  switch (field.kind) {
    case "number":
      return parseNumber(text, false);
    case "integer":
      return parseNumber(text, true);
    case "boolean":
      return { ok: true, value: text === "true" };
    case "enum":
    case "json":
      return parseJson(text);
    case "any":
    case "text-or-json":
      return parseLoose(text, field, prefilled);
    case "list": {
      if (text.trim().startsWith("[")) {
        const parsed = parseJson(text);
        return parsed.ok && !Array.isArray(parsed.value)
          ? { ok: false, error: "Enter a list." }
          : parsed;
      }
      const items = text
        .split(/[,\n]/u)
        .map((s) => s.trim())
        .filter(Boolean);
      const values: unknown[] = [];
      for (const item of items) {
        const parsed: Parsed =
          field.itemKind === "string"
            ? { ok: true, value: item }
            : parseNumber(item, field.itemKind === "integer");
        if (!parsed.ok) return { ok: false, error: `“${item}”: ${parsed.error}` };
        if (field.options.length && !field.options.includes(parsed.value)) {
          return {
            ok: false,
            error: `“${item}” is not one of: ${field.options.slice(0, 8).join(", ")}`,
          };
        }
        values.push(parsed.value);
      }
      return { ok: true, value: values };
    }
    default:
      return { ok: true, value: text };
  }
}

/** Reads call arguments from a form. Errors are keyed by dotted field path. */
export function fromDraft(
  fields: FormField[],
  draft: Draft,
  prefix = ""
): { args: ToolArgs; errors: FieldErrors } {
  const args: ToolArgs = { ...draft.extra };
  const errors: FieldErrors = {};
  for (const field of fields) {
    const path = prefix + field.name;
    const value = draft.values[field.name];
    if (field.kind === "object") {
      const nested = value && typeof value !== "string" ? value : emptyDraft();
      if (isTouched(nested) || (field.required && !Object.hasOwn(draft.extra, field.name))) {
        const inner = fromDraft(field.children!, nested, `${path}.`);
        Object.assign(errors, inner.errors);
        args[field.name] = inner.args;
        continue;
      }
    } else if (typeof value === "string" && value !== "") {
      const parsed = parseLeaf(
        field,
        value,
        draft.prefilled && Object.hasOwn(draft.prefilled, field.name)
          ? draft.prefilled[field.name]
          : undefined
      );
      if (parsed.ok) args[field.name] = parsed.value;
      else errors[path] = parsed.error;
      continue;
    }
    if (field.required && !Object.hasOwn(args, field.name)) errors[path] = "Required.";
  }
  return { args, errors };
}

function isTouched(draft: Draft): boolean {
  return (
    Object.keys(draft.extra).length > 0 ||
    Object.values(draft.values).some((v) => (typeof v === "string" ? v !== "" : isTouched(v)))
  );
}

export function parseArgs(
  text: string
): { ok: true; value: ToolArgs } | { ok: false; error: string } {
  if (!text.trim()) return { ok: true, value: {} };
  const parsed = parseJson(text);
  if (!parsed.ok) return parsed;
  return isRecord(parsed.value)
    ? { ok: true, value: parsed.value }
    : { ok: false, error: "Arguments must be a JSON object." };
}

/** `tools.alias.group.op`, quoting segments that are not identifiers. */
export function toolPath(alias: string, operation: string, profile?: string): string {
  const root = `tools.${alias}${profile ? `.client(${JSON.stringify(profile)})` : ""}`;
  return (
    root +
    operation
      .split(".")
      .map((s) => (/^[A-Za-z_$][\w$]*$/u.test(s) ? `.${s}` : `[${JSON.stringify(s)}]`))
      .join("")
  );
}

export function callCode(
  alias: string,
  operation: string,
  args: ToolArgs,
  profile?: string
): string {
  const entries = Object.entries(args).map(
    ([key, value]) =>
      `${/^[A-Za-z_$][\w$]*$/u.test(key) ? key : JSON.stringify(key)}: ${JSON.stringify(value)}`
  );
  const compact = entries.length ? `{ ${entries.join(", ")} }` : "{}";
  const body = compact.length > 60 ? `{\n${entries.map((e) => `  ${e},`).join("\n")}\n}` : compact;
  return `await ${toolPath(alias, operation, profile)}(${body});`;
}
