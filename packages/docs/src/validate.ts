import { deriveGlobalAlias, type ProviderManifest, type ToolDescriptor } from "@utdk/protocol";
import { CONTENT_SCHEMAS } from "./contract.js";
import { isRecord, validateSchema } from "./schema.js";
import { kindOf, operationOf, type GuidesContent, type GroupsContent } from "./types.js";

const PLACEHOLDER = [
  /lorem ipsum/iu,
  /\bsomeOperation\b/u,
  /\b(?:TODO|TBD|FIXME|XXX)\b/u,
  /\bplaceholder (?:text|content|description|operation|value)\b/iu,
  /^placeholder$/iu,
  /\b(?:coming soon|fill (?:this|in) (?:in|here)|insert (?:text|description) here)\b/iu,
  /\[(?:insert|your)\b[^\]]*\]/iu,
  /<(?:insert|your|enter|operation|provider|api[-_ ]?key|token|value)[^>]*>/iu,
  /\{(?:insert|your)[^}]*\}/iu,
];

const EXAMPLE_PLACEHOLDER = [
  /^(?:<[^<>]+>|\{\{.*\}\})$/u,
  /^(?:string|value|foo|bar|baz|test|todo|tbd|xxx+|placeholder|your[-_ ].*|replace[-_ ]?me|changeme)$/iu,
  /someOperation/u,
];

export type ValidationContext = {
  alias: string;
  tools: Map<string, ToolDescriptor>;
};

export function validationContext(manifest: ProviderManifest): ValidationContext {
  return {
    alias: deriveGlobalAlias(manifest.namespace),
    tools: new Map(manifest.tools.map((tool) => [tool.operation, tool])),
  };
}

export function findPlaceholder(text: string): string | undefined {
  for (const pattern of PLACEHOLDER) {
    const match = pattern.exec(text);
    if (match) return match[0];
  }
  return undefined;
}

/** Finds `tools.<alias>.<operation>` references. */
export function toolReferences(text: string, alias: string): string[] {
  const pattern = new RegExp(
    `\\btools\\.${alias}\\.([A-Za-z_$][\\w$]*(?:\\.[A-Za-z_$][\\w$]*)*)`,
    "gu"
  );
  return [...text.matchAll(pattern)].map((match) => match[1]!);
}

export function validateArgs(tool: ToolDescriptor, args: unknown, at: string): string[] {
  const schema = tool.inputSchema;
  const open =
    Array.isArray(schema.allOf) || Array.isArray(schema.anyOf) || Array.isArray(schema.oneOf);
  const errors = validateSchema(schema, args, at, { strictRoot: !open });
  const allowed = new Set<unknown>();
  const collect = (node: unknown) => {
    if (Array.isArray(node)) node.forEach(collect);
    else if (isRecord(node)) {
      if (Array.isArray(node.enum)) node.enum.forEach((option) => allowed.add(option));
      if ("const" in node) allowed.add(node.const);
      if (typeof node.default === "string") allowed.add(node.default);
      for (const [key, child] of Object.entries(node)) if (key !== "enum") collect(child);
    }
  };
  collect(schema);
  const walk = (value: unknown, path: string) => {
    if (typeof value === "string") {
      if (
        !allowed.has(value) &&
        EXAMPLE_PLACEHOLDER.some((pattern) => pattern.test(value.trim()))
      ) {
        errors.push(`${path}: placeholder value ${JSON.stringify(value)}`);
      }
    } else if (Array.isArray(value))
      value.forEach((item, index) => walk(item, `${path}[${index}]`));
    else if (isRecord(value))
      for (const [key, child] of Object.entries(value)) walk(child, `${path}.${key}`);
  };
  walk(args, at);
  return errors;
}

function checkProse(
  context: ValidationContext,
  value: unknown,
  at: string,
  errors: string[]
): void {
  if (typeof value === "string") {
    const placeholder = findPlaceholder(value);
    if (placeholder) errors.push(`${at}: placeholder text "${placeholder}"`);
    if (value.includes("```"))
      errors.push(`${at}: code blocks are rendered from call and example fields`);
    if (/(^|\n)\s*#{1,6}\s/u.test(value)) errors.push(`${at}: headings are added by the renderer`);
    if (/<\/?[A-Za-z][\w-]*(\s[^>]*)?>/u.test(value.replace(/`[^`]*`/gu, "")))
      errors.push(`${at}: HTML is not allowed`);
    if (/\]\((?!https?:\/\/)[^)]*\)/u.test(value))
      errors.push(`${at}: links must be absolute http(s) URLs`);
    for (const operation of toolReferences(value, context.alias)) {
      if (operation === "client" || operation.startsWith("client.")) continue;
      if (!context.tools.has(operation)) errors.push(`${at}: unknown operation "${operation}"`);
    }
  } else if (Array.isArray(value)) {
    value.forEach((item, index) => checkProse(context, item, `${at}[${index}]`, errors));
  } else if (isRecord(value)) {
    const callee = typeof value.operation === "string" ? value.operation : undefined;
    if (callee !== undefined && "args" in value) {
      const tool = context.tools.get(callee);
      if (!tool) errors.push(`${at}.operation: unknown operation "${callee}"`);
      else errors.push(...validateArgs(tool, value.args, `${at}.args`));
    }
    for (const [key, child] of Object.entries(value)) {
      if (key === "args" || key === "operation" || key === "operations" || key === "docsUrl")
        continue;
      checkProse(context, child, `${at}.${key}`, errors);
    }
  }
}

function duplicates(values: string[]): string[] {
  const seen = new Set<string>();
  return values.filter((value) => (seen.has(value) ? true : (seen.add(value), false)));
}

export function validateUnit(context: ValidationContext, id: string, content: unknown): string[] {
  const kind = kindOf(id);
  if (!kind) return [`${id}: unknown unit`];
  const tool = kind === "operation" ? context.tools.get(operationOf(id)) : undefined;
  if (kind === "operation" && !tool) return [`${id}: unknown operation "${operationOf(id)}"`];
  const errors = validateSchema(CONTENT_SCHEMAS[kind], content, id);
  if (errors.length) return errors;
  checkProse(context, content, id, errors);

  if (tool) {
    const example = (content as { example: { args: unknown } }).example;
    errors.push(...validateArgs(tool, example.args, `${id}.example.args`));
  }
  if (kind === "groups") {
    const { groups } = content as GroupsContent;
    for (const dup of duplicates(groups.map((group) => group.id)))
      errors.push(`${id}: duplicate group "${dup}"`);
    const assigned = groups.flatMap((group) => group.operations);
    for (const dup of duplicates(assigned)) errors.push(`${id}: "${dup}" is assigned twice`);
    for (const operation of assigned) {
      if (!context.tools.has(operation)) errors.push(`${id}: unknown operation "${operation}"`);
    }
    const present = new Set(assigned);
    const missing = [...context.tools.keys()].filter((operation) => !present.has(operation));
    if (missing.length)
      errors.push(`${id}: unassigned operations ${missing.slice(0, 10).join(", ")}`);
  }
  if (kind === "guides") {
    const { guides } = content as GuidesContent;
    for (const dup of duplicates(guides.map((guide) => guide.id)))
      errors.push(`${id}: duplicate guide "${dup}"`);
    for (const guide of guides) {
      if (!guide.steps.some((step) => step.call))
        errors.push(`${id}.${guide.id}: needs at least one call`);
    }
  }
  return errors;
}
