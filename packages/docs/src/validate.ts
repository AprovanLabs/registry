import {
  deriveGlobalAlias,
  deriveToolsPath,
  type JsonSchema,
  type ProviderManifest,
  type ToolArgs,
  type ToolDescriptor,
} from "@utdk/protocol";
import { CONTENT_SCHEMAS } from "./contract.js";
import {
  clone,
  compatible,
  hasPath,
  parsePath,
  resolvePath,
  resultFields,
  setPath,
  validateBoundArgs,
  VARIABLE_PATTERN,
  type PathSegment,
} from "./paths.js";
import { isRecord, validateSchema } from "./schema.js";
import { kindOf, operationOf } from "./types.js";
import type {
  ExampleCall,
  Guide,
  GuidesContent,
  GroupsContent,
  OperationContent,
  QuickstartContent,
} from "./types.js";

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
  /^(?:YOUR_[A-Z_]+|\$\{.*\})$/u,
  /someOperation/u,
];

export type ValidationContext = {
  alias: string;
  /** Earlier flat spelling, still accepted in prose. */
  flatAlias?: string;
  tools: Map<string, ToolDescriptor>;
};

export function validationContext(manifest: ProviderManifest): ValidationContext {
  return {
    alias: deriveToolsPath(manifest.namespace),
    flatAlias: deriveGlobalAlias(manifest.namespace),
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
    `\\btools\\.${alias.replaceAll(".", "\\\\.")}\\.([A-Za-z_$][\\w$]*(?:\\.[A-Za-z_$][\\w$]*)*)`,
    "gu"
  );
  return [...text.matchAll(pattern)].map((match) => match[1]!);
}

export function validateArgs(
  tool: ToolDescriptor,
  args: unknown,
  at: string,
  bound: PathSegment[][] = []
): string[] {
  const schema = tool.inputSchema;
  const errors = validateBoundArgs(schema, args as ToolArgs, bound, at);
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

const NON_PROSE = new Set([
  "args",
  "operation",
  "operations",
  "docsUrl",
  "read",
  "bind",
  "as",
  "inputs",
  "show",
]);

const RESERVED = new Set([
  "tools",
  "result",
  "await",
  "const",
  "let",
  "var",
  "function",
  "return",
  "console",
  "class",
  "new",
  "default",
  "this",
]);

function readable(tool: ToolDescriptor): boolean {
  const schema = tool.outputSchema;
  return (
    !!schema &&
    !tool.streaming &&
    (resultFields(schema).length > 0 || schema.type === "array" || !!schema.items)
  );
}

function checkResultPath(
  tool: ToolDescriptor,
  segments: PathSegment[],
  at: string,
  errors: string[]
): JsonSchema | undefined {
  if (tool.streaming) {
    errors.push(`${at}: ${tool.operation} returns a stream, which has no fields to read`);
    return undefined;
  }
  if (!tool.outputSchema && segments[0] === "data") {
    errors.push(
      `${at}: tool calls resolve to the operation result itself, so read its fields directly`
    );
    return undefined;
  }
  const resolved = resolvePath(tool.outputSchema, segments);
  if (resolved.error) errors.push(`${at}: ${tool.operation} result: ${resolved.error}`);
  return resolved.schema;
}

/** Checks a standalone example and the result fields it reads. */
function checkExample(
  tool: ToolDescriptor,
  example: Omit<ExampleCall, "operation">,
  at: string,
  errors: string[]
): void {
  errors.push(...validateArgs(tool, example.args, `${at}.args`));
  if (!example.read) {
    if (readable(tool)) {
      errors.push(
        `${at}.read: show how to read a result field, such as ${resultFields(tool.outputSchema)[0] ?? "[0]"}`
      );
    }
    return;
  }
  for (const [index, path] of example.read.entries()) {
    const segments = parsePath(path);
    if (!segments) errors.push(`${at}.read[${index}]: invalid field path "${path}"`);
    else checkResultPath(tool, segments, `${at}.read[${index}]`, errors);
  }
}

const comparable = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/gu, "");

function schemaOfLiteral(value: string | number | boolean): JsonSchema {
  return { type: typeof value };
}

const IDENTIFIER_KEY = /(^|[a-z_])(id|ids|key|token|email)$/iu;

/** Finds literal identifiers and coordinate pairs passed to a call. */
function identifiers(value: unknown, key = "", out: unknown[] = []): unknown[] {
  if (Array.isArray(value)) {
    if (value.length === 2 && value.every((item) => typeof item === "number"))
      out.push(JSON.stringify(value));
    else value.forEach((item) => identifiers(item, key, out));
  } else if (isRecord(value)) {
    for (const [child, inner] of Object.entries(value)) identifiers(inner, child, out);
  } else if (
    (typeof value === "string" || typeof value === "number") &&
    (IDENTIFIER_KEY.test(key) || /^(lon|lat|point\.lon|point\.lat)$/u.test(key))
  ) {
    out.push(value);
  }
  return out;
}

function checkGuide(context: ValidationContext, guide: Guide, at: string, errors: string[]): void {
  const inputs = new Map(Object.entries(guide.inputs ?? {}));
  const used = new Set<string>();
  for (const [name, value] of inputs) {
    if (!new RegExp(VARIABLE_PATTERN, "u").test(name) || RESERVED.has(name))
      errors.push(`${at}.inputs.${name}: use a camelCase variable name`);
    if (
      typeof value === "string" &&
      EXAMPLE_PLACEHOLDER.some((pattern) => pattern.test(value.trim()))
    ) {
      errors.push(`${at}.inputs.${name}: placeholder value ${JSON.stringify(value)}`);
    }
  }
  const results = new Map<string, { tool: ToolDescriptor; step: number }>();
  const consumed = new Set<string>();
  const seenLiterals = new Set<unknown>();

  const source = (expression: string, where: string, step: number): JsonSchema | undefined => {
    const segments = parsePath(expression);
    const [root, ...rest] = segments ?? [];
    if (typeof root !== "string" || expression.startsWith("[")) {
      errors.push(`${where}: invalid expression "${expression}"`);
      return undefined;
    }
    if (inputs.has(root)) {
      used.add(root);
      if (rest.length) errors.push(`${where}: input ${root} has no fields`);
      return schemaOfLiteral(inputs.get(root)!);
    }
    const earlier = results.get(root);
    if (!earlier) {
      errors.push(`${where}: ${root} is not an input or an earlier result`);
      return undefined;
    }
    if (earlier.step < step) consumed.add(root);
    return rest.length
      ? checkResultPath(earlier.tool, rest, where, errors)
      : earlier.tool.outputSchema;
  };

  guide.steps.forEach((step, index) => {
    const here = `${at}.steps[${index}]`;
    const call = step.call;
    if (call) {
      const tool = context.tools.get(call.operation);
      if (RESERVED.has(call.as) || results.has(call.as) || inputs.has(call.as))
        errors.push(`${here}.call.as: choose an unused variable name`);
      if (!tool) errors.push(`${here}.call.operation: unknown operation "${call.operation}"`);
      else {
        const literalArgs = clone(call.args);
        const bound: PathSegment[][] = [];
        for (const [target, expression] of Object.entries(call.bind ?? {})) {
          const where = `${here}.call.bind[${JSON.stringify(target)}]`;
          const segments = parsePath(target);
          if (!segments || typeof segments[0] !== "string") {
            errors.push(`${where}: invalid argument path`);
            continue;
          }
          if (hasPath(call.args, segments)) errors.push(`${where}: also given in args`);
          const targetSchema = resolvePath(tool.inputSchema, segments);
          if (targetSchema.error) {
            errors.push(`${where}: ${targetSchema.error.replace("the result", "args")}`);
            continue;
          }
          const valueSchema = source(expression, where, index);
          if (!compatible(valueSchema, targetSchema.schema))
            errors.push(`${where}: ${expression} has an incompatible type`);
          const root = parsePath(expression)?.[0];
          if (typeof root === "string" && inputs.has(root))
            setPath(literalArgs, segments, inputs.get(root), true);
          else bound.push(segments);
        }
        // Reused literals should come from an input.
        for (const value of new Set(identifiers(call.args))) {
          if (seenLiterals.has(value))
            errors.push(
              `${here}.call.args: ${JSON.stringify(value)} is repeated; bind it to a guide input or an earlier result`
            );
          seenLiterals.add(value);
        }
        // A literal argument named like a field of the previous result should read that field.
        const previous = [...results.values()].at(-1);
        if (previous) {
          for (const [name, value] of Object.entries(call.args)) {
            const field = resultFields(previous.tool.outputSchema).find(
              (candidate) =>
                comparable(candidate) === comparable(name) && /id|key|token/iu.test(candidate)
            );
            if (field && (typeof value === "string" || typeof value === "number")) {
              errors.push(
                `${here}.call.args.${name}: use ${[...results.keys()].at(-1)}.${field} from the previous result`
              );
            }
          }
        }
        errors.push(...validateArgs(tool, literalArgs, `${here}.call.args`, bound));
        results.set(call.as, { tool, step: index });
      }
    }
    for (const [n, expression] of (step.show ?? []).entries())
      source(expression, `${here}.show[${n}]`, index);
  });

  for (const name of inputs.keys())
    if (!used.has(name)) errors.push(`${at}.inputs.${name}: never used`);
  if (results.size < 2) {
    errors.push(`${at}: needs at least two calls`);
    return;
  }
  if (!consumed.size) errors.push(`${at}: a later step must use a result from an earlier step`);
  const last = [...results.keys()].at(-1)!;
  // Every call must be tied into the chain, either reading an earlier result or feeding a later step.
  const isolated = guide.steps.filter(
    (step) =>
      step.call &&
      !consumed.has(step.call.as) &&
      !Object.values(step.call.bind ?? {}).some((value) =>
        results.has(String(parsePath(value)?.[0]))
      )
  );
  for (const step of isolated) {
    errors.push(
      `${at}: ${step.call!.as} is disconnected from the other steps; bind an earlier result or use it later`
    );
  }
  const final = results.get(last)!;
  const shown = guide.steps.some(
    (step, index) =>
      index >= final.step && step.show?.some((expression) => parsePath(expression)?.[0] === last)
  );
  if (!shown && readable(final.tool))
    errors.push(`${at}: show a field of the final result ${last}`);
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
    for (const operation of [...new Set([context.alias, context.flatAlias ?? context.alias])].flatMap((alias) => toolReferences(value, alias))) {
      if (operation === "client" || operation.startsWith("client.")) continue;
      if (!context.tools.has(operation)) errors.push(`${at}: unknown operation "${operation}"`);
    }
  } else if (Array.isArray(value)) {
    value.forEach((item, index) => checkProse(context, item, `${at}[${index}]`, errors));
  } else if (isRecord(value)) {
    for (const [key, child] of Object.entries(value)) {
      if (NON_PROSE.has(key)) continue;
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

  if (tool) checkExample(tool, (content as OperationContent).example, `${id}.example`, errors);
  if (kind === "quickstart") {
    const { call } = content as QuickstartContent;
    const target = context.tools.get(call.operation);
    if (!target) errors.push(`${id}.call.operation: unknown operation "${call.operation}"`);
    else checkExample(target, call, `${id}.call`, errors);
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
    for (const guide of guides) checkGuide(context, guide, `${id}.${guide.id}`, errors);
  }
  return errors;
}
