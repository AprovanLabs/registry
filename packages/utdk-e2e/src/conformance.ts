/**
 * Offline conformance for every operation in the catalog. Each operation is
 * called through the gateway and MCP against a recording transport, and the
 * request that comes out is compared with the provider's specification.
 */

import { existsSync } from "node:fs";
import { join } from "node:path";
import {
  assertToolDescriptor,
  assertUniqueGlobalAliases,
  effectFromHttpMethod,
  isValidProviderName,
  toolName,
  type AdapterDeclaration,
  type ProviderAuth,
  type ToolArgs,
  type ToolDescriptor,
} from "@utdk/protocol";
import {
  argName,
  readJson,
  REPO_ROOT,
  type AdapterProvider,
  type CatalogProvider,
  type GeneratedProvider,
  type OperationMetadata,
} from "./catalog.js";
import { Gateway } from "./gateway.js";
import { isRecord, propertiesOf, requiredOf, schemaType, synthesize } from "./schema.js";
import type { CredentialPayload } from "@aprovan/registry-server";

export interface ConformanceResult {
  operations: string[];
  failures: Record<string, string[]>;
  /** Provider-level problems that do not belong to one operation. */
  problems: string[];
}

export interface Recorder {
  sent: Sent[];
  /** JSON body of every recorded response. */
  reply?: unknown;
  restore(): void;
}

export interface Sent {
  url: URL;
  method: string;
  headers: Headers;
  body: unknown;
}

/** Replaces the network with a recorder that validates each request the way `fetch` would. */
export function recordTransport(): Recorder {
  const original = globalThis.fetch;
  const sent: Sent[] = [];
  const recorder: Recorder = { sent, restore: () => void (globalThis.fetch = original) };
  globalThis.fetch = (async (input: string | URL | Request, init: RequestInit = {}) => {
    const request = new Request(input, init);
    const raw = input instanceof Request ? input.url : String(input);
    sent.push({
      url: new URL(raw),
      method: request.method,
      headers: request.headers,
      body: init.body,
    });
    return Response.json(recorder.reply ?? {});
  }) as typeof fetch;
  return recorder;
}

const PLACEHOLDER_HOST = /(^|\.)(example\.(com|org|net)|localhost|invalid|test|local)$/u;

export function hostProblem(url: URL): string | undefined {
  if (url.protocol !== "https:") return `host uses ${url.protocol}`;
  const host = url.hostname.toLowerCase();
  if (/[{}]|%7b|%7d/u.test(host)) return `host has an unfilled placeholder: ${host}`;
  if (!host.includes(".") || PLACEHOLDER_HOST.test(host) || /^[\d.]+$/u.test(host))
    return `host is not a real upstream: ${host}`;
  return undefined;
}

export function fixtureCredential(auth: ProviderAuth | undefined): CredentialPayload {
  const hostParams = auth?.requiredHostParams?.length
    ? {
        hostParams: Object.fromEntries(
          auth.requiredHostParams.map((name) => [name, "verification"])
        ),
      }
    : {};
  if (!auth || auth.kind === "none" || auth.fields.length === 0)
    return { type: "bearer_token", token: "fixture", ...hostParams };
  return {
    type: "fields",
    fields: Object.fromEntries(
      auth.fields.filter((f) => !f.optional).map((f) => [f.id, "fixture"])
    ),
    ...hostParams,
  };
}

// ---------------------------------------------------------------------------
// Specification view
// ---------------------------------------------------------------------------

const METHODS = ["get", "post", "put", "patch", "delete", "head", "options", "trace"];

function deref(doc: any, value: any): any {
  for (let i = 0; isRecord(value) && typeof value["$ref"] === "string" && i < 32; i++) {
    const ref: string = value["$ref"];
    if (!ref.startsWith("#/")) return undefined;
    value = ref
      .slice(2)
      .split("/")
      .reduce<any>((node, part) => {
        let key = part.replace(/~1/gu, "/").replace(/~0/gu, "~");
        try {
          key = decodeURIComponent(key);
        } catch {
          // Keep the raw segment.
        }
        return node?.[key];
      }, doc);
  }
  return value;
}

interface SpecOp {
  operationId?: string;
  /** Fixed GraphQL document, for an `x-graphql` operation. */
  graphql?: string;
  /** Reviewed as an action whatever its method. */
  action?: boolean;
  method: string;
  path: string;
  params: Map<string, any>;
  mediaTypes: string[];
}

function specOperations(doc: any, exclude: Set<string>): SpecOp[] {
  const ops: SpecOp[] = [];
  for (const [path, rawItem] of Object.entries<any>(doc.paths ?? {})) {
    if (path.startsWith("x-")) continue;
    const item = deref(doc, rawItem);
    if (!isRecord(item)) continue;
    for (const method of METHODS) {
      const op = deref(doc, item[method]);
      if (!isRecord(op)) continue;
      const upper = method.toUpperCase();
      const graphql = isRecord(op["x-graphql"]) ? String(op["x-graphql"].query) : undefined;
      const route = graphql === undefined ? path : path.split("#")[0]!;
      if (exclude.has(`${upper} ${route}`) || exclude.has(op["operationId"])) continue;
      const params = new Map<string, any>();
      for (const raw of [...(item["parameters"] ?? []), ...(op["parameters"] ?? [])]) {
        const param = deref(doc, raw);
        if (param?.name && param.in) params.set(`${param.in}:${param.name}`, param);
      }
      const body = deref(doc, op["requestBody"]);
      const mediaTypes = isRecord(body?.content)
        ? Object.keys(body.content).filter((t) => t.includes("/"))
        : [];
      ops.push({
        operationId: op["operationId"],
        ...(graphql === undefined ? {} : { graphql }),
        method: upper,
        path: route,
        params,
        mediaTypes,
      });
    }
  }
  return ops;
}

// ---------------------------------------------------------------------------
// Generated operations
// ---------------------------------------------------------------------------

interface Synthesized {
  args: ToolArgs;
  /** `location:name` → value placed in the arguments. */
  params: Map<string, unknown>;
  body: Map<string, unknown>;
}

const HEADER_TOKEN = /^[!#$%&'*+.^_`|~0-9A-Za-z-]+$/u;

function parameterSlots(meta: OperationMetadata): Array<[string, string]> {
  return [
    ...meta.pathParameterKeys.map((k): [string, string] => ["path", k]),
    ...meta.queryParameterKeys.map((k): [string, string] => ["query", k]),
    ...meta.headerParameterKeys.map((k): [string, string] => ["header", k]),
    ...(meta.cookieParameterKeys ?? []).map((k): [string, string] => ["cookie", k]),
  ];
}

function media(type: string | undefined): string {
  return (type ?? "").split(";")[0]!.trim().toLowerCase();
}

export function synthesizeArgs(meta: OperationMetadata, tool: ToolDescriptor): Synthesized {
  const props = propertiesOf(tool.inputSchema);
  const args: ToolArgs = {};
  const params = new Map<string, unknown>();
  const body = new Map<string, unknown>();
  let n = 0;
  for (const [location, key] of parameterSlots(meta)) {
    const name = argName(meta, location, key);
    const marker = `v${n++}x`;
    const schema = props[name];
    const type = schemaType(schema);
    // Distinct strings for scalars make each parameter traceable on the wire.
    let value = type === "array" || type === "object" ? synthesize(schema, marker) : marker;
    if (location === "header" && key.toLowerCase() === "content-type" && meta.contentType)
      value = meta.contentType;
    args[name] = value;
    params.set(`${location}:${key}`, value);
  }
  if (meta.bodyKind === "properties") {
    for (const key of meta.bodyPropertyKeys) {
      const value = synthesize(props[key], `b${n++}x`);
      args[key] = value;
      body.set(key, value);
    }
  } else if (meta.bodyKind === "raw") {
    const type = media(meta.contentType);
    let value = synthesize(props["body"], "bodyx");
    if (
      (type === "application/x-www-form-urlencoded" || type === "multipart/form-data") &&
      !isRecord(value)
    ) {
      value = { key: "bodyx" };
    } else if (type.includes("json") && typeof value === "string") {
      value = JSON.stringify(value);
    } else if (!type.includes("json") && !isRecord(value) && !Array.isArray(value)) {
      value = "bodyx";
    } else if (/^(text|image|audio|video)\//u.test(type) || type === "application/octet-stream") {
      value = "bodyx";
    }
    args["body"] = value;
    body.set("body", value);
  }
  return { args, params, body };
}

function scalarOf(value: unknown): string {
  return typeof value === "object" ? JSON.stringify(value) : String(value);
}

function checkRequest(
  provider: GeneratedProvider,
  meta: OperationMetadata,
  spec: SpecOp,
  tool: ToolDescriptor,
  input: Synthesized,
  sent: Sent
): string[] {
  const out: string[] = [];
  const auth = provider.manifest.auth;
  const props = propertiesOf(tool.inputSchema);

  if (sent.method !== spec.method.toUpperCase())
    out.push(`method ${sent.method}, spec says ${spec.method}`);
  const effect = spec.action
    ? "action"
    : spec.graphql === undefined
      ? effectFromHttpMethod(spec.method)
      : /^\s*(query\b|\{)/u.test(spec.graphql)
        ? "observation"
        : "action";
  if (tool.effect !== effect)
    out.push(`effect ${tool.effect} does not match ${spec.graphql === undefined ? spec.method : effect}`);

  // Declared parameters survive compilation and reach the input schema.
  const slots = new Set(parameterSlots(meta).map(([l, k]) => `${l}:${k}`));
  for (const [id, param] of spec.params) {
    if (!["path", "query", "header", "cookie"].includes(param.in)) continue;
    if (param.in === "header" && !HEADER_TOKEN.test(param.name)) continue;
    if (!slots.has(id)) out.push(`declared ${id} parameter was dropped`);
    if (param.in === "query" && slots.has(id)) {
      const encoding = meta.encodings?.[id];
      if (param.style && param.style !== "form" && encoding?.style !== param.style)
        out.push(`${id} lost its ${param.style} style`);
      if (
        param.explode !== undefined &&
        (encoding?.explode ?? (param.style ?? "form") === "form") !== param.explode
      ) {
        out.push(`${id} lost explode=${param.explode}`);
      }
    }
  }
  for (const [location, key] of parameterSlots(meta)) {
    if (!Object.hasOwn(props, argName(meta, location, key)))
      out.push(`${location}:${key} is missing from inputSchema`);
  }

  // Host.
  const bad = hostProblem(sent.url);
  if (bad) out.push(bad);
  const expectedBase = meta.baseUrl ?? provider.manifest.baseUrl;
  if (!expectedBase) out.push("no base URL");
  else if (!expectedBase.includes("{")) {
    if (new URL(expectedBase).host !== sent.url.host)
      out.push(`host ${sent.url.host} is not ${new URL(expectedBase).host}`);
  } else if (meta.baseUrl) {
    const pattern = meta.baseUrl
      .replace(/^[a-z]+:\/\//iu, "")
      .split("/")[0]!
      .split(/\{[^}]+\}/u)
      .map((part) => part.replace(/[.*+?^$()|[\]\\]/gu, "\\$&"))
      .join(".+");
    if (!new RegExp(`^${pattern}$`, "iu").test(sent.url.host))
      out.push(`host ${sent.url.host} does not match ${meta.baseUrl}`);
  }

  // Path.
  const basePath = (provider.manifest.baseUrl ?? "")
    .replace(/^[a-z]+:\/\/[^/]*/iu, "")
    .replace(/\/+$/u, "");
  let specPath = spec.path.startsWith("/") ? spec.path : `/${spec.path}`;
  for (const key of meta.pathParameterKeys) specPath = specPath.replace(`/:${key}`, `/{${key}}`);
  if (meta.routeTemplate !== `${basePath}${specPath}`)
    out.push(`route ${meta.routeTemplate} does not match spec ${spec.path}`);
  let pathname = sent.url.pathname;
  try {
    pathname = decodeURI(pathname);
  } catch {
    // Compare the raw path.
  }
  if (/[{}]/u.test(pathname)) out.push(`path has an unfilled placeholder: ${pathname}`);
  for (const key of meta.pathParameterKeys) {
    if (!specPath.includes(`{${key}}`)) continue;
    if (typeof input.params.get(`path:${key}`) !== "string") continue;
    if (!pathname.includes(String(input.params.get(`path:${key}`))))
      out.push(`path:${key} is missing from ${pathname}`);
  }
  const literalEnd = specPath.split("}").at(-1)!;
  if (literalEnd && !/[^\x21-\x7e]|[%?#]/u.test(literalEnd) && !pathname.endsWith(literalEnd)) {
    out.push(`path ${pathname} does not end with ${literalEnd}`);
  }

  // Query, headers, cookies.
  const credentialQuery = new Set(
    (auth?.fields ?? []).filter((f) => f.in === "query" && !f.optional).map((f) => f.name)
  );
  const credentialHeaders = new Set(
    (auth?.fields ?? [])
      .filter((f) => f.in === "header" && !f.optional)
      .map((f) => f.name.toLowerCase())
  );
  if (auth?.kind === "basic") credentialHeaders.add("authorization");
  const queryKeys = [...sent.url.searchParams.keys()];
  for (const key of meta.queryParameterKeys) {
    if (credentialQuery.has(key)) continue;
    const value = input.params.get(`query:${key}`);
    if (isRecord(value)) {
      const present =
        Object.keys(value).some((k) => queryKeys.includes(k)) ||
        queryKeys.some((k) => k === key || k.startsWith(`${key}[`));
      if (!present) out.push(`query:${key} is missing from the URL`);
      continue;
    }
    if (Array.isArray(value) && value.some(isRecord)) continue;
    if (!sent.url.searchParams.has(key) && !queryKeys.some((k) => k.startsWith(`${key}[`)))
      out.push(`query:${key} is missing from the URL`);
  }
  const declared = new Set(meta.queryParameterKeys);
  for (const [key, value] of sent.url.searchParams) {
    if (input.body.has(key) && !declared.has(key) && value === scalarOf(input.body.get(key)))
      out.push(`body field ${key} leaked into the query`);
  }
  for (const key of meta.headerParameterKeys) {
    const lower = key.toLowerCase();
    if (credentialHeaders.has(lower)) continue;
    if (lower === "cookie" && meta.cookieParameterKeys?.length) continue;
    if (lower === "content-type" && sent.body instanceof FormData) continue;
    const value = input.params.get(`header:${key}`);
    const actual = sent.headers.get(key);
    if (actual === null) out.push(`header:${key} is missing from the request`);
    else if (typeof value === "string" && !actual.includes(value))
      out.push(`header:${key} was overwritten`);
  }
  for (const key of meta.cookieParameterKeys ?? []) {
    if (!credentialHeaders.has("cookie") && !(sent.headers.get("cookie") ?? "").includes(`${key}=`))
      out.push(`cookie:${key} is missing`);
  }

  // Body encoding.
  const bodyless = spec.method === "GET" || spec.method === "HEAD";
  if (bodyless || spec.mediaTypes.length === 0) {
    if (sent.body !== undefined) out.push("sent a body the spec does not declare");
  } else {
    const declaredType = meta.contentType ?? "";
    if (!spec.mediaTypes.includes(declaredType) && !spec.mediaTypes.includes("*/*")) {
      out.push(`body type ${declaredType || "(none)"} is not one of ${spec.mediaTypes.join(", ")}`);
    }
    const type = media(declaredType);
    const body = sent.body;
    const sentType = media(sent.headers.get("content-type") ?? undefined);
    if (body === undefined) out.push("declared body was not sent");
    else if (type === "application/x-www-form-urlencoded") {
      if (!(body instanceof URLSearchParams)) out.push("form body was not form-encoded");
      if (sentType !== type) out.push(`content-type ${sentType}, expected ${type}`);
    } else if (type === "multipart/form-data") {
      if (!(body instanceof FormData)) out.push("multipart body was not encoded as form data");
    } else {
      if (sentType !== type) out.push(`content-type ${sentType || "(none)"}, expected ${type}`);
      if (type.includes("json")) {
        try {
          let parsed = JSON.parse(String(body));
          if (spec.graphql !== undefined) {
            if (parsed.query !== spec.graphql) out.push("GraphQL document was not sent");
            parsed = isRecord(parsed.variables) ? parsed.variables : {};
          }
          if (meta.bodyKind === "properties") {
            for (const key of input.body.keys())
              if (!Object.hasOwn(parsed, key)) out.push(`body field ${key} was not sent`);
          }
        } catch {
          out.push("JSON body is not valid JSON");
        }
      }
    }
  }
  return out;
}

/** An RPC operation must send one signed POST that names it and carries every argument. */
function checkRpcRequest(
  provider: GeneratedProvider,
  tool: ToolDescriptor,
  args: ToolArgs,
  sent: Sent
): string[] {
  const out: string[] = [];
  const bad = hostProblem(sent.url);
  if (bad) out.push(bad);
  const host = (provider.manifest.baseUrl ?? "").replace(/^https:\/\//u, "").split("{")[0]!;
  if (!host || !sent.url.host.startsWith(host)) out.push(`host ${sent.url.host} is not ${host}…`);
  if (sent.method !== "POST") out.push(`method ${sent.method}, expected POST`);
  const target = (sent.headers.get("x-amz-target") ?? "").split(".").at(-1) ?? "";
  if (target.charAt(0).toLowerCase() + target.slice(1) !== tool.operation)
    out.push(`x-amz-target ${target || "(none)"} does not name the operation`);
  if (!media(sent.headers.get("content-type") ?? undefined).includes("json"))
    out.push("content-type is not JSON");
  if (!/^AWS4-HMAC-SHA256 .*Signature=[0-9a-f]{64}$/u.test(sent.headers.get("authorization") ?? ""))
    out.push("request is not signed");
  if (sent.body !== JSON.stringify(args)) out.push("body differs from the arguments");
  return out;
}

function errorText(result: { content: Array<{ text: string }> }): string {
  return (result.content[0]?.text ?? "unknown MCP error").slice(0, 300);
}

async function checkGenerated(
  gateway: Gateway,
  provider: GeneratedProvider,
  transport: Recorder,
  listed: Set<string>,
  mcpNames: Set<string>
): Promise<ConformanceResult> {
  const result: ConformanceResult = {
    operations: provider.tools.map((t) => t.operation),
    failures: {},
    problems: [],
  };
  if (provider.manifest.namespace !== provider.id)
    result.problems.push(`manifest namespace is ${provider.manifest.namespace}`);
  const configFile = join(REPO_ROOT, "data", "providers", `${provider.id}.json`);
  const config = existsSync(configFile)
    ? readJson<{
        exclude?: string[];
        actions?: string[];
        pathPrefixes?: Record<string, string>;
        requestContentTypes?: Record<string, string>;
      }>(configFile)
    : {};
  const spec = provider.rpc
    ? []
    : specOperations(readJson(provider.specPath), new Set(config.exclude ?? []));
  for (const op of spec) {
    op.action = config.actions?.some(
      (entry) => entry === op.operationId || entry === `${op.method} ${op.path}`
    );    const corrected =
      config.requestContentTypes?.[op.operationId ?? ""] ??
      config.requestContentTypes?.[`${op.method} ${op.path}`];
    if (corrected && op.mediaTypes.length) op.mediaTypes = [corrected];
    for (const [from, to] of Object.entries(config.pathPrefixes ?? {})) {
      if (op.path === from || op.path.startsWith(`${from}/`)) {
        op.path = to + op.path.slice(from.length);
        break;
      }
    }
  }
  if (!provider.rpc && spec.length !== provider.tools.length)
    result.problems.push(
      `${provider.tools.length} operations compiled from ${spec.length} in the spec`
    );
  if (!provider.rpc && provider.operations.size !== provider.tools.length)
    result.problems.push("manifest and runtime metadata disagree on operations");

  let httpChecked = false;
  for (const [index, tool] of provider.tools.entries()) {
    const problems: string[] = [];
    const fail = () => {
      if (problems.length) result.failures[tool.operation] = problems;
    };
    try {
      assertToolDescriptor(tool);
    } catch (err) {
      problems.push(`descriptor: ${(err as Error).message}`);
    }
    const meta = provider.operations.get(tool.operation);
    const name = toolName(provider.id, tool.operation);
    if (!listed.has(name)) problems.push("not listed by GET /tools");
    if (!mcpNames.has(name)) problems.push("not listed by MCP list_tools");
    if (!meta && !provider.rpc) {
      problems.push("no runtime metadata");
      fail();
      continue;
    }
    if (schemaType(tool.inputSchema) !== "object") problems.push("inputSchema is not an object");
    const props = propertiesOf(tool.inputSchema);
    if (!tool.inputSchema["additionalProperties"]) {
      for (const key of requiredOf(tool.inputSchema))
        if (!Object.hasOwn(props, key)) problems.push(`required ${key} is not an input`);
    }

    const input: Synthesized = meta
      ? synthesizeArgs(meta, tool)
      : {
          args: Object.fromEntries(
            requiredOf(tool.inputSchema).map((key) => [key, synthesize(props[key], "bx")])
          ),
          params: new Map(),
          body: new Map(),
        };
    transport.sent.length = 0;
    transport.reply = meta?.graphql ? { data: { [meta.graphql.field]: {} } } : undefined;
    const outcome = await gateway.call(provider.id, tool.operation, input.args);
    const sent = transport.sent.shift();
    if (!outcome.ok)
      problems.push(`gateway: ${outcome.error.code}: ${outcome.error.message.slice(0, 300)}`);
    else if (!sent) problems.push("gateway call sent no request");
    if (sent && meta && spec[index])
      problems.push(...checkRequest(provider, meta, spec[index], tool, input, sent));
    else if (sent && provider.rpc)
      problems.push(...checkRpcRequest(provider, tool, input.args, sent));

    transport.sent.length = 0;
    const viaMcp = httpChecked
      ? await gateway.mcpCall(provider.id, tool.operation, input.args)
      : await gateway.mcpHttp(provider.id, tool.operation, input.args);
    httpChecked = true;
    const again = transport.sent.shift();
    if (viaMcp.isError) problems.push(`MCP: ${errorText(viaMcp)}`);
    else if (!again) problems.push("MCP call sent no request");
    else if (sent && again.url.href !== sent.url.href)
      problems.push("MCP and gateway built different requests");
    fail();
  }
  return result;
}

// ---------------------------------------------------------------------------
// Adapters
// ---------------------------------------------------------------------------

const ADAPTER_BINDING = {
  bucket: "verification",
  tableName: "verification",
  queue_url: "https://sqs.us-east-1.amazonaws.com/000000000000/verification",
  host: "https://adb-0000.0.azuredatabricks.net",
  warehouse_id: "verification",
  account: "verification",
};

function member(client: unknown, operation: string): unknown {
  return operation.split(".").reduce<any>((node, key) => node?.[key], client);
}

function adapterSecret(provider: AdapterProvider): string {
  const adapter = provider.module["adapter"] as AdapterDeclaration | undefined;
  return (
    adapter?.secretFromFields?.({ accessKeyId: "AKIDFIXTURE", secretAccessKey: "fixture" }) ??
    "fixture"
  );
}

/** Builds the real adapter client with placeholder settings. */
async function adapterClient(provider: AdapterProvider): Promise<any> {
  const factory = provider.module[provider.factoryName] as (options: unknown) => Promise<unknown>;
  const options = {
    ...ADAPTER_BINDING,
    headers: { Authorization: `Bearer ${adapterSecret(provider)}` },
  };
  try {
    return await factory(options);
  } catch (err) {
    if (!/baseUrl/u.test((err as Error).message)) throw err;
    return factory({ ...options, baseUrl: "https://adapter.verification-fixture.com" });
  }
}

async function checkAdapter(
  gateway: Gateway,
  provider: AdapterProvider,
  listed: Set<string>,
  mcpNames: Set<string>
): Promise<ConformanceResult> {
  const result: ConformanceResult = {
    operations: provider.tools.map((t) => t.operation),
    failures: {},
    problems: [],
  };
  if (provider.tools.length === 0) {
    result.problems.push("adapter declares no operations");
    return result;
  }
  const session = provider.tools.some((t) => t.streaming === "session");
  let client: any;
  try {
    client = await adapterClient(provider);
  } catch (err) {
    result.problems.push(`client construction failed: ${(err as Error).message.slice(0, 200)}`);
    return result;
  }

  // Adapters may open sockets of their own, so dispatch lands on a stand-in
  // that records which operation it reached.
  const reached: string[] = [];
  const stand: Record<string, any> = {};
  for (const { operation } of provider.tools) {
    const parts = operation.split(".");
    let node = stand;
    for (const part of parts.slice(0, -1)) node = node[part] ??= {};
    node[parts.at(-1)!] = async () => {
      reached.push(operation);
      return {};
    };
  }
  if (session) {
    stand["capabilities"] = client.capabilities;
    stand["openSession"] = async () => {
      reached.push("open");
      return { providerSessionId: "fixture" };
    };
    stand["subscribe"] = () => () => undefined;
  }
  const specifier = `@utdk/clients/${provider.id}`;
  gateway.server.executor.setModuleForTesting(specifier, {
    ...provider.module,
    default: undefined,
    [provider.factoryName]: async () => stand,
  });
  try {
    let httpChecked = false;
    for (const tool of provider.tools) {
      const problems: string[] = [];
      try {
        assertToolDescriptor(tool);
      } catch (err) {
        problems.push(`descriptor: ${(err as Error).message}`);
      }
      const name = toolName(provider.id, tool.operation);
      if (!listed.has(name)) problems.push("not listed by GET /tools");
      if (!mcpNames.has(name)) problems.push("not listed by MCP list_tools");
      const implemented =
        typeof member(client, tool.operation) === "function" ||
        (session && tool.operation === "open" && typeof client.openSession === "function");
      if (!implemented) problems.push("the client does not implement this operation");
      if (!tool.streaming && !tool.outputSchema) problems.push("operation has no outputSchema");

      const args = async (): Promise<ToolArgs> => {
        if (!session || tool.operation === "open") return {};
        const opened = await gateway.call(provider.id, "open", {});
        return opened.ok ? { sessionId: (opened.data as { sessionId: string }).sessionId } : {};
      };
      let input = await args();
      reached.length = 0;
      const outcome = await gateway.call(provider.id, tool.operation, input);
      if (!outcome.ok) problems.push(`gateway: ${outcome.error.message.slice(0, 300)}`);
      else if (reached[0] !== tool.operation)
        problems.push("gateway call did not reach the operation");
      input = await args();
      reached.length = 0;
      const viaMcp = httpChecked
        ? await gateway.mcpCall(provider.id, tool.operation, input)
        : await gateway.mcpHttp(provider.id, tool.operation, input);
      httpChecked = true;
      if (viaMcp.isError) problems.push(`MCP: ${errorText(viaMcp)}`);
      else if (reached[0] !== tool.operation) problems.push("MCP call did not reach the operation");
      if (problems.length) result.failures[tool.operation] = problems;
    }
  } finally {
    await gateway.server.executor.closeSessions();
    gateway.server.executor.setModuleForTesting(specifier, provider.module);
  }
  return result;
}

/** Runs offline conformance for every provider in `catalog`. */
export async function runConformance(
  catalog: CatalogProvider[]
): Promise<Map<string, ConformanceResult>> {
  const results = new Map<string, ConformanceResult>();
  const transport = recordTransport();
  const gateway = await Gateway.start();
  try {
    assertUniqueGlobalAliases(catalog.map((p) => p.id));
    for (const provider of catalog) {
      if (provider.kind === "suite") continue;
      await gateway.connect(
        provider.id,
        provider.kind === "generated"
          ? fixtureCredential(provider.manifest.auth)
          : { type: "bearer_token", token: adapterSecret(provider) }
      );
    }
    const listed = new Set(
      (await gateway.list()).map((tool) => toolName(tool.namespace, tool.operation))
    );
    const mcpNames = new Set<string>(
      JSON.parse((await gateway.mcp("list_tools", {})).content[0]!.text)
    );
    for (const provider of catalog) {
      let result: ConformanceResult;
      if (provider.kind === "generated")
        result = await checkGenerated(gateway, provider, transport, listed, mcpNames);
      else if (provider.kind === "adapter")
        result = await checkAdapter(gateway, provider, listed, mcpNames);
      else {
        result = {
          operations: [],
          failures: {},
          problems: provider.children.length
            ? []
            : ["module has neither operations nor child providers"],
        };
      }
      if (!isValidProviderName(provider.id)) result.problems.push("invalid provider name");
      if (provider.kind === "generated" && provider.tools.length === 0)
        result.problems.push("provider has no operations");
      results.set(provider.id, result);
    }
    return results;
  } finally {
    transport.restore();
    await gateway.close();
  }
}
