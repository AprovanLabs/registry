import {
  deriveToolsPath,
  statusForErrorCode,
  toolCallPath,
  TOOL_ERROR_CODES,
  type JsonSchema,
  type OperationClaim,
  type ProviderManifest,
  type ToolArgs,
  type ToolDescriptor,
} from "@utdk/protocol";
import { defaultGroups, splitGroup, titleize, type ReferenceGroup } from "./grouping.js";
import { clone, parsePath, pathCode, resultFields, resultProperties, setPath } from "./paths.js";
import { callRank, isRecord, propertiesOf, requiredKeys } from "./schema.js";
import {
  operationUnitId,
  type AuthenticationContent,
  type ConceptsContent,
  type ExampleCall,
  type GroupsContent,
  type Guide,
  type GuideCall,
  type GuidesContent,
  type OperationContent,
  type OverviewContent,
  type QuickstartContent,
  type UnitContent,
} from "./types.js";

/** A contract the provider implements, shown on its overview. */
export type ContractBinding = {
  id: string;
  label: string;
  operations?: string[];
};

/** Information about a provider that its manifest does not carry. */
export type DocsContext = {
  contracts?: ContractBinding[];
  /** Claims of contract adapters nested in this provider. */
  adapterClaims?: Array<{ contract: string; operations: Record<string, OperationClaim[]> }>;
  /** Set for hand-written adapters, which receive their secret as one bearer value. */
  adapter?: {
    provider: string;
    credential?: string;
    bindingOptions?: readonly string[];
  };
};

export type DocPage = { path: string; title: string; markdown: string };
export type NavSection = { title: string; pages: Array<{ path: string; title: string }> };
/** Structured facts behind the rendered pages, for sites that lay them out. */
export type DocsSummary = {
  overview: OverviewContent | null;
  guides: Array<Pick<Guide, "id" | "title" | "summary">>;
  groups: ReferenceGroup[];
  firstCall: ExampleCall | null;
  /** `await`-ready example code for {@link firstCall}. */
  firstCallCode: string | null;
};

export type RenderedDocs = {
  pages: DocPage[];
  summary: DocsSummary;
  navigation: { provider: string; generated: boolean; sections: NavSection[] };
};

const IDENT = /^[A-Za-z_$][\w$]*$/u;
const key = (name: string) => (IDENT.test(name) ? name : JSON.stringify(name));

/** Cleans spec text: drops HTML, unlinks relative URLs, and demotes headings. */
export function cleanText(raw: string | undefined): string {
  if (!raw) return "";
  return raw
    .replace(/<br\s*\/?>/giu, "\n")
    .replace(/<\/?[A-Za-z][^>]*>/gu, "")
    .replace(/</gu, "&lt;")
    .replace(/!\[([^\]]*)\]\([^)]*\)/gu, "$1")
    .replace(/\[([^\]]+)\]\((?!https?:\/\/)[^)]*\)/gu, "$1")
    .replace(/^#{1,6}\s+(.+)$/gmu, "**$1**")
    .replace(/```/gu, "")
    .replace(/\r\n?/gu, "\n")
    .replace(/\n{3,}/gu, "\n\n")
    .trim();
}

function cell(raw: unknown, max = 240): string {
  let text = cleanText(typeof raw === "string" ? raw : "").replace(/\s+/gu, " ");
  if (text.length > max) {
    text = text
      .slice(0, max - 1)
      .replace(/\[[^\]]*(\]\([^)]*)?$/u, "")
      .trimEnd();
    if ((text.match(/`/gu)?.length ?? 0) % 2) text = text.slice(0, text.lastIndexOf("`")).trimEnd();
    if ((text.match(/\*\*/gu)?.length ?? 0) % 2)
      text = text.slice(0, text.lastIndexOf("**")).trimEnd();
    text = `${text}…`;
  }
  return text.replace(/\|/gu, "\\|");
}

export function typeOf(schema: unknown, depth = 0): string {
  if (!isRecord(schema)) return "unknown";
  if ("const" in schema) return JSON.stringify(schema.const);
  if (Array.isArray(schema.enum) && schema.enum.length) {
    if (schema.enum.length > 12 && typeof schema.type === "string")
      return schema.type === "integer" ? "number" : schema.type;
    const shown = schema.enum.slice(0, 6).map((value) => JSON.stringify(value));
    return schema.enum.length > 6 ? `${shown.join(" | ")} | …` : shown.join(" | ");
  }
  for (const combinator of ["anyOf", "oneOf"] as const) {
    const options = schema[combinator];
    if (Array.isArray(options) && options.length) {
      return [...new Set(options.map((option) => typeOf(option, depth + 1)))].join(" | ");
    }
  }
  if (Array.isArray(schema.allOf) && schema.allOf.length === 1)
    return typeOf(schema.allOf[0], depth + 1);
  if (Array.isArray(schema.allOf) && schema.allOf.length > 1) return "object";
  if (Array.isArray(schema.type))
    return schema.type.map((type) => typeOf({ ...schema, type }, depth)).join(" | ");
  switch (schema.type) {
    case "array": {
      const item = depth > 3 ? "unknown" : typeOf(schema.items, depth + 1);
      return /[ |]/u.test(item) ? `(${item})[]` : `${item}[]`;
    }
    case "integer":
      return "number";
    case "string":
      return schema.format === "binary" ? "Blob | string" : "string";
    case "number":
    case "boolean":
    case "null":
      return schema.type;
    case "object":
    case undefined: {
      const props = Object.entries(propertiesOf(schema));
      if (!props.length)
        return schema.type === "object" || schema.additionalProperties ? "object" : "unknown";
      if (depth >= 2) return "object";
      return objectType(schema, depth + 1);
    }
    default:
      return schema.type === "file" ? "Blob | string" : String(schema.type);
  }
}

function fieldsOf(schema: JsonSchema): Array<[string, JsonSchema]> {
  const props = propertiesOf(schema);
  for (const name of requiredKeys(schema)) props[name] ??= {};
  return Object.entries(props);
}

function objectType(schema: JsonSchema, depth: number, limit = 12): string {
  const required = new Set(requiredKeys(schema));
  const props = fieldsOf(schema);
  const ordered = [
    ...props.filter(([name]) => required.has(name)),
    ...props.filter(([name]) => !required.has(name)),
  ];
  if (!ordered.length) return "{}";
  const shown = ordered
    .slice(0, limit)
    .map(([name, prop]) => `${key(name)}${required.has(name) ? "" : "?"}: ${typeOf(prop, depth)}`);
  if (ordered.length > limit) shown.push(`/* ${ordered.length - limit} more */`);
  return `{ ${shown.join("; ")} }`;
}

class Expression {
  constructor(readonly code: string) {}
}

const entry = (name: string, value: unknown, rendered: string) =>
  value instanceof Expression && value.code === name ? name : `${key(name)}: ${rendered}`;

function literal(value: unknown, indent = "", offset = indent.length): string {
  const inline = (v: unknown): string => {
    if (v instanceof Expression) return v.code;
    if (Array.isArray(v)) return `[${v.map(inline).join(", ")}]`;
    if (isRecord(v)) {
      const entries = Object.entries(v).map(([k, child]) => entry(k, child, inline(child)));
      return entries.length ? `{ ${entries.join(", ")} }` : "{}";
    }
    return JSON.stringify(v);
  };
  const flat = inline(value);
  if (
    flat.length + offset <= 90 ||
    value === null ||
    typeof value !== "object" ||
    value instanceof Expression
  )
    return flat;
  const next = `${indent}  `;
  if (Array.isArray(value)) {
    return `[\n${value.map((item) => `${next}${literal(item, next)}`).join(",\n")}\n${indent}]`;
  }
  return `{\n${Object.entries(value)
    .map(([k, child]) => `${next}${entry(k, child, literal(child, next))}`)
    .join(",\n")}\n${indent}}`;
}

const code = (body: string, lang = "ts") => `\`\`\`${lang}\n${body}\n\`\`\``;

function callPath(alias: string, operation: string): string {
  return `tools.${alias}${operation
    .split(".")
    .map((segment) => (IDENT.test(segment) ? `.${segment}` : `[${JSON.stringify(segment)}]`))
    .join("")}`;
}

function expression(path: string): string {
  const [root, ...rest] = parsePath(path)!;
  return pathCode(String(root), rest);
}

const show = (values: string[]) => `console.log(${values.join(", ")});`;

function callLine(alias: string, name: string, operation: string, args: unknown): string {
  const target = `const ${name} = await ${callPath(alias, operation)}(`;
  return `${target}${literal(args, "", target.length)});`;
}

function callCode(alias: string, operation: string, args: ToolArgs, read: string[] = []): string {
  const lines = [callLine(alias, "result", operation, args)];
  const fields = read.flatMap((path) => {
    const segments = parsePath(path);
    return segments ? [pathCode("result", segments)] : [];
  });
  if (fields.length) lines.push(show(fields));
  return code(lines.join("\n"));
}

function guideCallLine(alias: string, call: GuideCall, tool: ToolDescriptor): string {
  const args: Record<string, unknown> = {};
  const bindings = Object.entries(call.bind ?? {}).map(
    ([target, source]) => [parsePath(target)!, source] as const
  );
  const required = new Set(requiredKeys(tool.inputSchema));
  const order = [
    ...required,
    ...Object.keys(call.args),
    ...bindings.map(([segments]) => String(segments[0])),
  ];
  for (const name of new Set(order)) {
    if (name in call.args) args[name] = clone(call.args[name]);
    else if (bindings.some(([segments]) => segments[0] === name)) args[name] = undefined;
  }
  for (const [segments, source] of bindings)
    setPath(args, segments, new Expression(expression(source)), true);
  return callLine(alias, call.as, call.operation, args);
}

function guideBlocks(alias: string, guide: Guide, tools: Map<string, ToolDescriptor>): string[] {
  const inputs = Object.entries(guide.inputs ?? {}).map(
    ([name, value]) => `const ${name} = ${JSON.stringify(value)};`
  );
  return [
    guide.summary,
    "The steps below form one script: each step builds on the variables from the steps before it.",
    ...guide.steps.flatMap((step, index) => {
      const lines = index === 0 ? [...inputs] : [];
      if (step.call) {
        if (lines.length) lines.push("");
        lines.push(guideCallLine(alias, step.call, tools.get(step.call.operation)!));
      }
      if (step.show?.length) lines.push(show(step.show.map(expression)));
      return [
        `## ${index + 1}. ${step.title}`,
        step.body,
        step.call?.description ?? "",
        lines.length ? code(lines.join("\n")) : "",
      ];
    }),
  ];
}

function page(path: string, title: string, blocks: Array<string | false | undefined>): DocPage {
  const body = blocks.filter(
    (block): block is string => typeof block === "string" && block.trim() !== ""
  );
  return { path, title, markdown: `${[`# ${title}`, ...body].join("\n\n")}\n` };
}

function table(headers: string[], rows: string[][]): string {
  return [
    `| ${headers.join(" | ")} |`,
    `| ${headers.map(() => "---").join(" | ")} |`,
    ...rows.map((row) => `| ${row.join(" | ")} |`),
  ].join("\n");
}

const inlineType = (type: string) => `\`${type.replace(/\|/gu, "\\|").replace(/`/gu, "'")}\``;

function parameterTable(schema: JsonSchema): string {
  const required = new Set(requiredKeys(schema));
  const props = fieldsOf(schema);
  if (!props.length) return "";
  const ordered = [
    ...props.filter(([name]) => required.has(name)),
    ...props.filter(([name]) => !required.has(name)),
  ];
  return table(
    ["Name", "Type", "Required", "Description"],
    ordered.map(([name, prop]) => {
      const fallback =
        prop.default !== undefined && JSON.stringify(prop.default).length <= 40
          ? ` Default \`${JSON.stringify(prop.default).replace(/\|/gu, "\\|")}\`.`
          : "";
      return [
        `\`${name}\``,
        inlineType(typeOf(prop, 1)),
        required.has(name) ? "Yes" : "No",
        `${cell(prop.description)}${fallback}`.trim(),
      ];
    })
  );
}

function responseBlock(tool: ToolDescriptor): string[] {
  if (tool.streaming === "response") return ["**Response:** a byte stream."];
  if (tool.streaming === "session") return ["**Response:** an interactive session."];
  if (!tool.outputSchema) return [];
  const props = Object.entries(resultProperties(tool.outputSchema));
  if (!props.length) return [`**Response:** \`${typeOf(tool.outputSchema, 1)}\``];
  return [
    "**Response**",
    table(
      ["Field", "Type"],
      props.map(([name, prop]) => [`\`${name}\``, inlineType(typeOf(prop, 1))])
    ),
  ];
}

/** The id the renderer gives a claim, unique within a provider's pages. */
export const claimAnchor = (operation: string, id: string) => `${operation}#${id}`;

/** The stated behavior, without the citation that `source` carries. */
export function claimText(claim: OperationClaim): string {
  if (!claim.source) return claim.text;
  const link = `(${claim.source})`;
  const at = claim.text.indexOf(link);
  const open = claim.text.lastIndexOf("[", at);
  if (at < 0 || open < 0) return claim.text;
  const before = claim.text.slice(0, open);
  const after = claim.text.slice(at + link.length);
  if (/\s+See $/.test(before) && /^\.?$/.test(after)) return before.replace(/\s+See $/, "");
  return claim.text;
}

/** Claim paragraphs. A comment before each one lets a site attach its detail. */
function claimParagraphs(operation: string, claims: readonly OperationClaim[] = []): string[] {
  return claims.map((claim) => `<!-- claim: ${claimAnchor(operation, claim.id)} -->\n${claimText(claim)}`);
}

function operationSection(
  alias: string,
  tool: ToolDescriptor,
  content: OperationContent | undefined
): string[] {
  const summary = content?.summary ?? cleanText(tool.summary);
  const description = content ? content.notes : cleanText(tool.description);
  const output = tool.streaming
    ? tool.streaming === "response"
      ? "ReadableStream"
      : "unknown"
    : typeOf(tool.outputSchema, 2);
  const args = objectType(tool.inputSchema, 1, 8);
  const target = callPath(alias, tool.operation);
  let signature = `${target}(args: ${args}): Promise<${output}>`;
  if (signature.length > 90 && args !== "{}") {
    const required = new Set(requiredKeys(tool.inputSchema));
    const props = fieldsOf(tool.inputSchema).sort(
      ([a], [b]) => Number(required.has(b)) - Number(required.has(a))
    );
    const fields = props
      .slice(0, 8)
      .map(
        ([name, prop]) => `    ${key(name)}${required.has(name) ? "" : "?"}: ${typeOf(prop, 1)};`
      );
    if (props.length > 8) fields.push(`    // ${props.length - 8} more parameters`);
    signature = `${target}(\n  args: {\n${fields.join("\n")}\n  }\n): Promise<${output}>`;
  }
  const facts = [
    tool.effect === "observation" ? "Read" : "Write",
    tool.deprecated ? "Deprecated" : "",
    tool.pagination ? `Paginated (${tool.pagination.type})` : "",
  ]
    .filter(Boolean)
    .join(" · ");
  const params = parameterTable(tool.inputSchema);
  return [
    `## ${tool.operation}`,
    summary,
    facts,
    description && description !== summary ? description : "",
    code(signature),
    tool.claims?.length ? "**How it behaves**" : "",
    ...claimParagraphs(tool.operation, tool.claims),
    params ? "**Parameters**" : "No parameters.",
    params,
    ...responseBlock(tool),
    content ? "**Example**" : "",
    content?.example.description ?? "",
    content ? callCode(alias, tool.operation, content.example.args, content.example.read) : "",
  ];
}

function authFacts(manifest: ProviderManifest, context: DocsContext = {}): string[] {
  if (context.adapter) {
    const { credential, bindingOptions = [] } = context.adapter;
    return [
      "**Method:** A secret stored as a `bearer_token` credential.",
      credential ? cleanText(credential) : "",
      bindingOptions.length
        ? `**Profile options:** ${bindingOptions.map((option) => `\`${option}\``).join(", ")}. Set these on the profile, because calls cannot override them.`
        : "",
    ];
  }
  const auth = manifest.auth;
  if (!auth || auth.kind === "none") return ["This provider takes no credential."];
  const kinds: Record<string, string> = {
    bearer: "Bearer token",
    api_key: "API key",
    basic: "HTTP basic authentication",
    fields: "Named credential fields",
    oauth2: "OAuth 2.0",
  };
  const blocks = [`**Method:** ${kinds[auth.kind] ?? auth.kind}`];
  if (auth.fields.length) {
    blocks.push(
      table(
        ["Field", "Sent as"],
        auth.fields.map((field) => [
          `\`${field.id}\` (${field.label})${field.optional ? ", optional" : ""}`,
          field.in === "signature"
            ? `Used to sign requests; the signature goes in the \`${field.name}\` header`
            : field.in === "path"
            ? `\`{${field.name}}\` in the base URL`
            : auth.kind === "basic"
              ? `Basic auth ${field.id} in the \`${field.name}\` header`
              : `\`${field.name}\` ${field.in}${field.prefix ? ` with prefix \`${field.prefix.trim()}\`` : ""}${
                  field.prefix && field.omitPrefixFor?.length
                    ? `, except values starting with ${field.omitPrefixFor.map((start) => `\`${start}\``).join(" or ")}, which are sent as given`
                    : ""
                }`,
        ])
      )
    );
  }
  if (auth.hostParams?.length) {
    const required = new Set(auth.requiredHostParams ?? []);
    blocks.push(
      `**Host parameters** fill placeholders in \`${manifest.baseUrl ?? ""}\`. Set them in \`hostParams\` on the credential or the profile's options.`,
      auth.hostParams
        .map(
          (param) =>
            `- \`${param}\`: ${required.has(param) ? "required" : "optional, with a provider default"}`
        )
        .join("\n")
    );
  }
  if (auth.defaultHeaders && Object.keys(auth.defaultHeaders).length) {
    blocks.push(
      `**Default headers:** ${Object.entries(auth.defaultHeaders)
        .map(([name, value]) => `\`${name}: ${value}\``)
        .join(", ")}`
    );
  }
  return blocks;
}

function envName(namespace: string, field: string): string {
  return `${namespace}_${field}`
    .replace(/([a-z])([A-Z])/gu, "$1_$2")
    .replace(/[^A-Za-z0-9]+/gu, "_")
    .toUpperCase();
}

/** Stores this provider's credential on a registry server, shaped by its auth. */
function credentialCode(manifest: ProviderManifest, context: DocsContext): string | undefined {
  const provider = context.adapter?.provider ?? manifest.namespace;
  const secret = (id: string) => new Expression(`process.env.${envName(provider, id)}!`);
  const auth = manifest.auth;
  let payload: Record<string, unknown>;
  if (context.adapter) {
    payload = { type: "bearer_token", token: secret("token") };
  } else {
    const fields =
      !auth || auth.kind === "none" ? [] : auth.fields.filter((field) => !field.optional);
    if (!auth || !fields.length) return undefined;
    const single = auth.fields.length === 1 ? fields[0]! : undefined;
    if (single && (auth.kind === "bearer" || auth.kind === "oauth2")) {
      payload = { type: "bearer_token", token: secret(single.id) };
    } else if (single && auth.kind === "api_key") {
      payload = { type: "api_key", value: secret(single.id) };
    } else {
      payload = {
        type: "fields",
        fields: Object.fromEntries(fields.map((field) => [field.id, secret(field.id)])),
      };
    }
    const hosts = auth.requiredHostParams ?? [];
    if (hosts.length)
      payload.hostParams = Object.fromEntries(hosts.map((param) => [param, secret(param)]));
  }
  const body = literal({ provider, payload }, "  ", 23);
  return code(
    [
      'const stored = await fetch("http://localhost:4000/credentials", {',
      '  method: "POST",',
      '  headers: { "content-type": "application/json" },',
      `  body: JSON.stringify(${body}),`,
      "});",
      "if (!stored.ok) throw new Error((await stored.json()).error.message);",
    ].join("\n")
  );
}

function remoteCode(manifest: ProviderManifest, call: ExampleCall, tool: ToolDescriptor): string {
  const method = tool.streaming ? "stream" : "call";
  const target = `const result = ${method === "call" ? "await " : ""}registry.${method}(${JSON.stringify(manifest.namespace)}, ${JSON.stringify(call.operation)}, `;
  return [
    'import { createRegistryClient } from "@utdk/remote";',
    "",
    'const registry = createRegistryClient({ baseUrl: "http://localhost:4000" });',
    `${target}${literal(call.args, "", target.length)});`,
  ].join("\n");
}

function contractFacts(contracts: ContractBinding[] = []): string {
  return contracts
    .map((contract) => {
      const alias = deriveToolsPath(contract.id);
      const operations = contract.operations?.length
        ? `: ${contract.operations.map((operation) => `\`${callPath(alias, operation)}\``).join(", ")}`
        : "";
      return `- ${contract.label} (\`tools.${alias}\`)${operations}`;
    })
    .join("\n");
}

function exampleCall(alias: string, call: ExampleCall): string[] {
  return [call.description ?? "", callCode(alias, call.operation, call.args, call.read)];
}

function paginationFacts(manifest: ProviderManifest): string {
  const styles = new Map<string, { count: number; label: string }>();
  for (const tool of manifest.tools) {
    const hint = tool.pagination;
    if (!hint) continue;
    const parts = [
      hint.cursorParam && `cursor \`${hint.cursorParam}\``,
      hint.offsetParam && `offset \`${hint.offsetParam}\``,
      hint.pageParam && `page \`${hint.pageParam}\``,
      hint.limitParam && `size \`${hint.limitParam}\``,
      hint.resultsKey && `items in \`${hint.resultsKey}\``,
      hint.nextCursorKey && `next cursor in \`${hint.nextCursorKey}\``,
      hint.linkHeader && "next page from the `Link` header in `meta.pagination.next`",
    ].filter(Boolean);
    const label = `${hint.type}${parts.length ? `: ${parts.join(", ")}` : ""}`;
    const entry = styles.get(label) ?? { count: 0, label };
    entry.count += 1;
    styles.set(label, entry);
  }
  if (!styles.size) return "No operation in this manifest declares pagination.";
  return [...styles.values()]
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))
    .map(({ label, count }) => `- ${label} (${count} ${count === 1 ? "operation" : "operations"})`)
    .join("\n");
}

function referenceGroups(
  manifest: ProviderManifest,
  groups: GroupsContent | undefined
): ReferenceGroup[] {
  if (!groups) return defaultGroups(manifest.namespace, manifest.tools);
  const known = new Set(manifest.tools.map((tool) => tool.operation));
  const assigned = new Set<string>();
  const out: ReferenceGroup[] = [];
  for (const group of groups.groups) {
    const operations = group.operations.filter(
      (operation) => known.has(operation) && !assigned.has(operation)
    );
    operations.forEach((operation) => assigned.add(operation));
    if (operations.length) out.push({ ...group, operations });
  }
  const rest = manifest.tools
    .map((tool) => tool.operation)
    .filter((operation) => !assigned.has(operation));
  if (rest.length) {
    const id = out.some((group) => group.id === "ungrouped") ? "ungrouped-operations" : "ungrouped";
    out.push({ id, title: titleize(id), operations: rest });
  }
  return out.flatMap(splitGroup);
}

/** Deterministically renders a provider's documentation from its manifest and content. */
export function renderDocs(
  manifest: ProviderManifest,
  content: Map<string, UnitContent>,
  context: DocsContext = {}
): RenderedDocs {
  const alias = deriveToolsPath(manifest.namespace);
  const tools = new Map(manifest.tools.map((tool) => [tool.operation, tool]));
  const get = <T extends UnitContent>(id: string) => content.get(id) as T | undefined;
  const overview = get<OverviewContent>("overview");
  const quickstart = get<QuickstartContent>("quickstart");
  const authentication = get<AuthenticationContent>("authentication");
  const guides = get<GuidesContent>("guides");
  const concepts = get<ConceptsContent>("concepts");
  const groups = referenceGroups(manifest, get<GroupsContent>("groups"));
  const valid = (call: ExampleCall | undefined): call is ExampleCall =>
    !!call && tools.has(call.operation);

  const sections: Array<{ title: string; pages: DocPage[] }> = [];
  const referencePages = groups.map((group) =>
    page(`reference/${group.id}.md`, `${manifest.title}: ${group.title}`, [
      group.summary,
      group.operations
        .map(
          (operation) => `- [\`${operation}\`](#${operation.toLowerCase().replace(/[^\w-]/gu, "")})`
        )
        .join("\n"),
      ...group.operations.flatMap((operation) =>
        operationSection(
          alias,
          tools.get(operation)!,
          get<OperationContent>(operationUnitId(operation))
        )
      ),
    ])
  );

  for (const { contract, operations } of context.adapterClaims ?? []) {
    const label = context.contracts?.find((one) => one.id === contract)?.label ?? titleize(contract);
    referencePages.push(
      page(`reference/${contract}-adapter.md`, label, [
        `How the \`${contract}\` contract behaves when ${manifest.title} backs it. Call it through \`tools.${deriveToolsPath(contract)}\`.`,
        ...Object.entries(operations).flatMap(([operation, claims]) => [
          `## ${operation}`,
          ...claimParagraphs(`${contract}.${operation}`, claims),
        ]),
      ])
    );
  }

  const intro =
    overview?.summary ??
    (cleanText(manifest.description) ||
      `${manifest.title} exposes ${manifest.tools.length} operations through \`tools.${alias}\`.`);
  const facts = [
    `- **Tool alias:** \`tools.${alias}\``,
    `- **Operations:** ${manifest.tools.length}`,
    manifest.baseUrl ? `- **Base URL:** \`${manifest.baseUrl}\`` : "",
    manifest.version ? `- **API version:** ${manifest.version}` : "",
  ].filter(Boolean);

  const referenceIndex = groups
    .map((group) => `- [${group.title}](reference/${group.id}.md) (${group.operations.length})`)
    .join("\n");
  sections.push({
    title: "Overview",
    pages: [
      page("overview.md", manifest.title, [
        intro,
        overview && "## Who uses it",
        overview?.audience,
        overview && "## What you can do",
        overview && overview.capabilities.map((item) => `- ${item}`).join("\n"),
        "## At a glance",
        facts.join("\n"),
        context.contracts?.length ? "## Contracts" : "",
        context.contracts?.length
          ? "This provider can back the following shared contracts. Once it is bound to a contract's profile, call it through the contract namespace."
          : "",
        contractFacts(context.contracts),
        "## Documentation",
        [
          "- [Quickstart](quickstart.md)",
          "- [Authentication](authentication.md)",
          ...(guides?.guides ?? []).map((guide) => `- [${guide.title}](guides/${guide.id}.md)`),
          "- [Concepts](concepts.md)",
        ].join("\n"),
        "## Reference",
        referenceIndex,
      ]),
    ],
  });

  const fallbackTool = [...manifest.tools].sort((a, b) => callRank(a) - callRank(b))[0];
  const firstCall: ExampleCall | undefined =
    quickstart && valid(quickstart.call)
      ? quickstart.call
      : fallbackTool && requiredKeys(fallbackTool.inputSchema).length === 0
        ? {
            operation: fallbackTool.operation,
            args: {},
            description: cleanText(fallbackTool.summary),
            read: resultFields(fallbackTool.outputSchema)
              .slice(0, 1)
              .map((field) => (IDENT.test(field) ? field : `[${JSON.stringify(field)}]`)),
          }
        : undefined;
  const stored = credentialCode(manifest, context);
  sections.push({
    title: "Quickstart",
    pages: [
      page("quickstart.md", `Quickstart with ${manifest.title}`, [
        "## Connect a credential",
        quickstart?.connect,
        ...authFacts(manifest, context),
        stored
          ? context.adapter
            ? `Store the credential on your registry server, then create a \`${manifest.namespace}\` profile whose provider is \`${context.adapter.provider}\`.`
            : "Store the credential on your registry server. It becomes this provider's default profile."
          : "",
        stored,
        "## Make a first call",
        ...(firstCall
          ? [
              `In a script or the playground, call operations through \`tools.${alias}\`. Each call resolves to the operation's result, so read its fields directly.`,
              ...exampleCall(alias, firstCall),
              quickstart?.result,
              "## Call it from your own code",
              "The `@utdk/remote` client calls the registry server and returns the same result.",
              code(remoteCode(manifest, firstCall, tools.get(firstCall.operation)!)),
              "## Call it over HTTP",
              "The registry server answers with the result inside `data`, next to a `meta` field.",
              code(
                `curl -X POST http://localhost:4000${toolCallPath(manifest.namespace, firstCall.operation)} \\\n  -H 'content-type: application/json' \\\n  -d '${JSON.stringify({ args: firstCall.args }).replace(/'/gu, "'\\''")}'`,
                "sh"
              ),
            ]
          : [
              `Every operation takes required arguments. Calls use the form \`tools.${alias}.<operation>(args)\`. Pick one from the reference:`,
              referenceIndex,
            ]),
      ]),
    ],
  });

  sections.push({
    title: "Authentication",
    pages: [
      page("authentication.md", `Authentication for ${manifest.title}`, [
        authentication?.summary,
        authentication && "## Get credentials",
        authentication &&
          authentication.setup.map((step, index) => `${index + 1}. ${step}`).join("\n"),
        "## Credential fields",
        ...authFacts(manifest, context),
        authentication?.scopes.length ? "## Scopes" : "",
        authentication?.scopes.length
          ? table(
              ["Scope", "Grants"],
              authentication.scopes.map((scope) => [`\`${scope.name}\``, cell(scope.description)])
            )
          : "",
        authentication?.docsUrl
          ? `[${manifest.title} authentication docs](${authentication.docsUrl})`
          : "",
      ]),
    ],
  });

  if (guides) {
    sections.push({
      title: "Guides",
      pages: guides.guides.map((guide) =>
        page(`guides/${guide.id}.md`, guide.title, [...guideBlocks(alias, guide, tools)])
      ),
    });
  }

  const paged = manifest.tools.find(
    (tool) => tool.pagination && !tool.deprecated && requiredKeys(tool.inputSchema).length === 0
  );
  const errorCodes = TOOL_ERROR_CODES.map(
    (errorCode) => `\`${errorCode}\` (${statusForErrorCode(errorCode)})`
  ).join(", ");
  const hasWebhooks = manifest.tools.some((tool) => /webhook/iu.test(tool.operation));
  sections.push({
    title: "Concepts",
    pages: [
      page("concepts.md", `${manifest.title} concepts`, [
        "## Pagination",
        concepts?.pagination,
        paginationFacts(manifest),
        paged
          ? `\`@utdk/remote\` follows these pages for you: \`for await (const item of registry.paginate(${JSON.stringify(manifest.namespace)}, ${JSON.stringify(paged.operation)})) { … }\`.`
          : "",
        "## Errors",
        concepts?.errors,
        `Failed calls carry one of these codes: ${errorCodes}. In a script, catch the error and read \`err.code\` and \`err.status\`. A provider's own answer is in \`err.upstream\`.`,
        concepts && "## Rate limits",
        concepts?.rateLimits,
        (concepts || hasWebhooks) && "## Webhooks",
        concepts?.webhooks ??
          (hasWebhooks
            ? `Webhook operations: ${manifest.tools
                .filter((tool) => /webhook/iu.test(tool.operation))
                .slice(0, 12)
                .map((tool) => `\`${tool.operation}\``)
                .join(", ")}.`
            : ""),
      ]),
    ],
  });

  sections.push({ title: "Reference", pages: referencePages });

  return {
    pages: sections.flatMap((section) => section.pages),
    summary: {
      overview: overview ?? null,
      guides: (guides?.guides ?? []).map(({ id, title, summary }) => ({ id, title, summary })),
      groups,
      firstCall: firstCall ?? null,
      firstCallCode: firstCall
        ? callLine(alias, "result", firstCall.operation, firstCall.args)
        : null,
    },
    navigation: {
      provider: manifest.namespace,
      generated: content.size > 0,
      sections: sections.map((section) => ({
        title: section.title,
        pages: section.pages.map(({ path, title }) => ({ path, title })),
      })),
    },
  };
}
