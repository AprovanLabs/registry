/**
 * Remote MCP servers connected as providers named `mcp/<name>`. Each is an
 * ordinary provider to the Dispatcher: its credential, profile, and grants
 * live where every other provider's do, and its tools run through the
 * executor as a `ProviderDefinition`.
 */

import { randomUUID } from "node:crypto";
import { defineProvider, type ProviderAuth, type ToolDescriptor } from "@utdk/protocol";
import type { CallContext } from "../config/types.js";
import { placeCredential } from "../credentials/inject.js";
import type { CredentialService } from "../credentials/service.js";
import type { ApiKeyPayload, BearerTokenPayload, CredentialPayload } from "../credentials/types.js";
import { toServiceError } from "../dispatch/errors.js";
import type { ProviderModule } from "../executor/index.js";
import { ServiceError } from "../kernel/index.js";
import { BlockedAddressError, deadline, ResponseTooLargeError, type Outbound } from "../net/outbound.js";
import type { ProfileService } from "../profiles/service.js";
import { UniqueConstraintError } from "../storage/sql-client.js";
import type { CredentialRow, McpSourceRow, McpSourceStore, McpSourceSummary, McpSourceTool, ProfileRow, ProfileStore } from "../storage/types.js";
import { isRecord, McpClient, McpUnauthorized, refusal, type Json } from "./client.js";
import { describeTools, isMcpNamespace, isValidMcpName, MAX_TOOLS, MCP_PREFIX, toDescriptor, unwrapResult } from "./tools.js";

const MAX_SOURCES = 50;
const LIST_TIMEOUT_MS = 30_000;

const AUTH: ProviderAuth = {
  kind: "bearer",
  fields: [{ id: "token", label: "Token", in: "header", name: "Authorization", prefix: "Bearer " }],
};

/** Headers a credential may not set, because the transport owns them. */
const OWNED_HEADERS = /^(host|content-.*|accept.*|connection|transfer-encoding|te|upgrade|expect|keep-alive|proxy-.*|mcp-.*|cookie)$/iu;

export interface McpSourceInput {
  /** Lowercase letters, digits, and dashes. The namespace becomes `mcp/<name>`. */
  name: string;
  /** The server's streamable HTTP endpoint. Fixed for the life of the source. */
  url: string;
  label?: string;
  /** Omit for a server that needs no credential. */
  credential?: BearerTokenPayload | ApiKeyPayload;
}

export interface McpSourceInfo extends McpSourceSummary {
  namespace: string;
}

export interface McpSource extends McpSourceInfo {
  tools: McpSourceTool[];
}

export interface AddedMcpSource {
  source: McpSource;
  credential?: CredentialRow;
  profile: ProfileRow;
}

export interface McpSourceDeps {
  store: McpSourceStore | undefined;
  outbound: Outbound;
  credentials: CredentialService;
  profiles: ProfileStore;
  profileService: ProfileService;
  authMode: "oidc" | "api-key" | "none";
  cacheSize?: number;
  /** Called after any change to a tenant's sources. */
  changed: (tenantId: string) => void;
}

/** A loaded snapshot. Dispatch checks access and calls against the same one. */
export interface LoadedMcpSource {
  module: ProviderModule;
  tools: ToolDescriptor[];
  /** Lists the server's current tools with the given headers. */
  list(headers: Record<string, string>, signal: AbortSignal): Promise<Json[]>;
}

/** What hosts use to manage remote MCP servers. */
export type McpSources = Pick<McpSourceService, "list" | "get" | "descriptors" | "add" | "refresh" | "setReadOnly" | "remove">;

export function assertAdmin(authMode: string, ctx: CallContext): void {
  if (authMode !== "none" && ctx.role !== "admin") throw new ServiceError("Admin role required", 403);
}

const namespaceOf = (name: string): string => `${MCP_PREFIX}${name}`;
const info = ({ tools: _tools, ...row }: McpSourceSummary & { tools?: unknown }): McpSourceInfo => ({
  ...row,
  namespace: namespaceOf(row.name),
});
const full = (row: McpSourceRow): McpSource => ({ ...row, namespace: namespaceOf(row.name) });

function checkCredential(value: unknown): BearerTokenPayload | ApiKeyPayload | undefined {
  if (value === undefined || value === null) return undefined;
  const secret = (v: unknown): v is string => typeof v === "string" && /^[\x20-\x7e]{1,8192}$/u.test(v);
  if (isRecord(value)) {
    if (value["type"] === "bearer_token" && secret(value["token"])) return { type: "bearer_token", token: value["token"] };
    if (value["type"] === "api_key" && secret(value["value"])) {
      const header = value["headerName"];
      if (header === undefined) return { type: "api_key", value: value["value"], headerName: "X-Api-Key" };
      if (typeof header === "string" && /^[A-Za-z0-9-]{1,64}$/u.test(header) && !OWNED_HEADERS.test(header)) {
        return { type: "api_key", value: value["value"], headerName: header };
      }
      throw new ServiceError("credential.headerName is not a header a credential can use", 400);
    }
  }
  throw new ServiceError('credential must be { type: "bearer_token", token } or { type: "api_key", value, headerName? }', 400);
}

function lower(headers: Record<string, string> = {}): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(headers)) {
    if (OWNED_HEADERS.test(key)) throw refusal("invalid_argument", `A credential cannot set the ${key} header`);
    out[key.toLowerCase()] = value;
  }
  return out;
}

/** A refusal by the MCP server must not read as the caller being signed out. */
export function managementError(err: unknown): ServiceError {
  if (err instanceof BlockedAddressError) return new ServiceError(err.message, 400);
  const error = toServiceError(err);
  const upstream = error.error.upstream;
  if (upstream?.status === 401) {
    return new ServiceError("The MCP server refused the credential or requires one. Supply a token or connect with OAuth.", 400, {
      code: "not_connected",
      upstream,
    });
  }
  if (upstream?.status === 403) return new ServiceError(error.message, 400, { code: "invalid_argument", upstream });
  return error;
}

export class McpSourceService {
  private readonly client: McpClient;
  private readonly cache = new Map<string, { revision: string; loaded: LoadedMcpSource }>();
  private lister: ((ctx: CallContext, namespace: string) => Promise<Json[]>) | undefined;

  constructor(private readonly deps: McpSourceDeps) {
    this.client = new McpClient(deps.outbound);
  }

  /** Wired once by the server: lists tools through the Dispatcher. */
  useLister(lister: (ctx: CallContext, namespace: string) => Promise<Json[]>): void {
    this.lister = lister;
  }

  private get store(): McpSourceStore {
    if (!this.deps.store) throw new ServiceError("This server's storage cannot hold MCP servers", 501);
    return this.deps.store;
  }

  private async row(tenantId: string, name: string): Promise<McpSourceRow> {
    const row = isValidMcpName(name) ? await this.store.get(tenantId, name) : undefined;
    if (!row) throw new ServiceError(`No MCP server named "${String(name).slice(0, 60)}"`, 404);
    return row;
  }

  // ---- Used by resolution and discovery ----

  /** The snapshot for a namespace, or undefined when the tenant has none. */
  async load(tenantId: string, namespace: string): Promise<LoadedMcpSource | undefined> {
    const store = this.deps.store;
    const name = namespace.slice(MCP_PREFIX.length);
    if (!store || !isMcpNamespace(namespace) || !isValidMcpName(name)) return undefined;
    const key = JSON.stringify([tenantId, name]);
    const revision = await store.revision(tenantId, name);
    const cached = this.cache.get(key);
    this.cache.delete(key);
    if (revision === undefined) return undefined;
    if (cached?.revision === revision) {
      this.cache.set(key, cached);
      return cached.loaded;
    }
    const row = await store.get(tenantId, name);
    if (!row) return undefined;
    const loaded = this.build(row);
    this.cache.set(key, { revision: row.revision, loaded });
    while (this.cache.size > (this.deps.cacheSize ?? 8)) this.cache.delete(this.cache.keys().next().value!);
    return loaded;
  }

  async sources(tenantId: string): Promise<McpSourceInfo[]> {
    return this.deps.store ? (await this.deps.store.list(tenantId)).map(info) : [];
  }

  private build(row: McpSourceRow): LoadedMcpSource {
    const namespace = namespaceOf(row.name);
    const tools = row.tools.map((tool) => toDescriptor(namespace, tool));
    const byOperation = new Map(row.tools.map((tool) => [tool.operation, tool]));
    const target = (headers?: Record<string, string>) => ({ owner: JSON.stringify([row.tenantId, row.name]), url: row.url, headers: lower(headers) });
    const definition = defineProvider({
      namespace,
      auth: AUTH,
      manifest: async () => ({ protocolVersion: 1, namespace, title: row.label ?? row.name, auth: AUTH, tools }),
      createClient: async (options = {}) => {
        const to = target(options.headers);
        return {
          call: async (operation, args, context) => {
            const tool = byOperation.get(operation);
            if (!tool) throw refusal("not_found", `Unknown operation "${operation}" on provider "${namespace}"`);
            const signal = (context?.signal as AbortSignal | undefined) ?? AbortSignal.timeout(LIST_TIMEOUT_MS);
            let result: Json;
            try {
              result = await this.client.callTool(to, tool.name, args, signal, tool.headerParams);
            } catch (err) {
              if (!(err instanceof ResponseTooLargeError)) throw err;
              if (tool.readOnly) throw refusal("invalid_argument", `${err.message}. Ask for less.`);
              // The action may have happened, so it must not invite a retry.
              return { truncated: true, note: `${namespace}.${operation} ran. ${err.message}, so it was dropped.` };
            }
            return unwrapResult(result);
          },
        };
      },
    });
    return {
      module: { default: definition },
      tools,
      list: (headers, signal) => this.client.listTools(target(headers), MAX_TOOLS, signal),
    };
  }

  // ---- Management ----

  async list(ctx: CallContext): Promise<McpSourceInfo[]> {
    assertAdmin(this.deps.authMode, ctx);
    return this.sources(ctx.tenantId);
  }

  async get(ctx: CallContext, name: string): Promise<McpSource> {
    assertAdmin(this.deps.authMode, ctx);
    return full(await this.row(ctx.tenantId, name));
  }

  /**
   * Every descriptor of one source, for hosts that load one namespace at a
   * time. Pass the result through `discovery.permitted` before showing it.
   */
  async descriptors(tenantId: string, namespace: string): Promise<ToolDescriptor[]> {
    return (await this.load(tenantId, namespace))?.tools ?? [];
  }

  /** Validates a new source's name and address. */
  async prepare(ctx: CallContext, input: Pick<McpSourceInput, "name" | "url" | "label">): Promise<{ name: string; url: string; label?: string }> {
    assertAdmin(this.deps.authMode, ctx);
    if (!(isRecord(input) as boolean) || !isValidMcpName(input.name)) {
      throw new ServiceError("name must be up to 40 lowercase letters, digits, and single dashes, starting with a letter", 400);
    }
    if (input.label !== undefined && (typeof input.label !== "string" || input.label.length > 100)) {
      throw new ServiceError("label must be text of up to 100 characters", 400);
    }
    const url = this.deps.outbound.check(input.url);
    url.hash = "";
    const existing = await this.store.list(ctx.tenantId);
    if (existing.some((row) => row.name === input.name)) throw new ServiceError(`An MCP server named "${input.name}" already exists`, 409);
    if (existing.length >= MAX_SOURCES) throw new ServiceError(`At most ${MAX_SOURCES} MCP servers can be connected`, 409);
    return { name: input.name, url: url.href, ...(input.label ? { label: input.label } : {}) };
  }

  /** Connects a server that takes a fixed credential or none. */
  async add(ctx: CallContext, input: McpSourceInput): Promise<AddedMcpSource> {
    const target = await this.prepare(ctx, input);
    const credential = checkCredential(input.credential);
    const headers = placeCredential(namespaceOf(target.name), AUTH, credential).headers ?? {};
    try {
      return await this.connect(ctx, target, headers, credential);
    } catch (err) {
      throw managementError(err);
    }
  }

  /** The challenge a server gives an anonymous caller, or "" when it gives none. */
  async probe(url: string, signal: AbortSignal): Promise<string> {
    try {
      await this.client.listTools({ owner: "probe", url, headers: {} }, MAX_TOOLS, signal);
      return "";
    } catch (err) {
      if (err instanceof McpUnauthorized) return err.challenge;
      if ((err as { status?: number }).status === 403) return "";
      throw managementError(err);
    }
  }

  /** Lists the tools, then stores the source, its credential, and its profile. */
  async connect(
    ctx: CallContext,
    target: { name: string; url: string; label?: string },
    headers: Record<string, string>,
    payload: CredentialPayload | undefined,
  ): Promise<AddedMcpSource> {
    const { tenantId } = ctx;
    const namespace = namespaceOf(target.name);
    const listed = await this.client.listTools({ owner: "connect", url: target.url, headers: lower(headers) }, MAX_TOOLS, deadline(LIST_TIMEOUT_MS));
    const now = new Date().toISOString();
    const row: McpSourceRow = {
      tenantId,
      ...target,
      tools: describeTools(listed),
      revision: randomUUID(),
      createdBy: ctx.principal,
      createdAt: now,
      updatedAt: now,
    };
    try {
      await this.store.create(row);
    } catch (err) {
      if (err instanceof UniqueConstraintError) throw new ServiceError(`An MCP server named "${target.name}" already exists`, 409);
      throw err;
    }
    try {
      // Leftovers under this name must not carry their grants to a new server.
      await this.clear(tenantId, namespace);
      const label = target.label ? { label: target.label } : {};
      let credential: CredentialRow | undefined;
      let profile: ProfileRow | undefined;
      if (payload) {
        ({ credential, defaultProfile: profile } = await this.deps.credentials.storeConnected(tenantId, ctx.principal, {
          provider: namespace,
          ...label,
          payload,
          ...(payload.type === "oauth2_authcode" ? { level: "workspace-oauth" } : {}),
        }));
      }
      if (!profile) {
        profile = await this.deps.profileService.create(ctx, {
          name: "default",
          target: { kind: "provider", provider: namespace },
          ...(credential ? { credentialId: credential.id } : {}),
        });
        await this.deps.profileService.grant(ctx, profile.id, { kind: "user", id: ctx.principal });
      }
      this.deps.changed(tenantId);
      return { source: full(row), ...(credential ? { credential } : {}), profile };
    } catch (err) {
      await this.clear(tenantId, namespace).catch(() => undefined);
      await this.store.delete(tenantId, target.name);
      throw err;
    }
  }

  private async clear(tenantId: string, namespace: string): Promise<void> {
    for (const profile of await this.deps.profiles.list(tenantId, { targetKind: "provider", targetId: namespace })) {
      await this.deps.profiles.delete(tenantId, profile.id);
    }
    for (const credential of await this.deps.credentials.list(tenantId)) {
      if (credential.provider === namespace) await this.deps.credentials.delete(tenantId, credential.id);
    }
  }

  private async save(row: McpSourceRow, tools: McpSourceTool[]): Promise<McpSource> {
    const next = { ...row, tools, revision: randomUUID(), updatedAt: new Date().toISOString() };
    if (!(await this.store.update(next, row.revision))) {
      throw new ServiceError("The MCP server's settings changed meanwhile. Try again.", 409);
    }
    this.deps.changed(row.tenantId);
    return full(next);
  }

  /** Reads the tool list again. Changed and new tools count as writes. */
  async refresh(ctx: CallContext, name: string): Promise<McpSource> {
    assertAdmin(this.deps.authMode, ctx);
    const row = await this.row(ctx.tenantId, name);
    if (!this.lister) throw new ServiceError("Refreshing is unavailable", 501);
    try {
      const listed = await this.lister(ctx, namespaceOf(name));
      return await this.save(row, describeTools(listed, row.tools));
    } catch (err) {
      throw toServiceError(err);
    }
  }

  /** Sets exactly which operations count as reads. */
  async setReadOnly(ctx: CallContext, name: string, operations: string[]): Promise<McpSource> {
    assertAdmin(this.deps.authMode, ctx);
    if (!Array.isArray(operations) || operations.some((op) => typeof op !== "string")) {
      throw new ServiceError("readOnly must be a list of operations", 400);
    }
    const row = await this.row(ctx.tenantId, name);
    const wanted = new Set(operations);
    const known = new Set(row.tools.map((tool) => tool.operation));
    const unknown = [...wanted].filter((op) => !known.has(op));
    if (unknown.length) throw new ServiceError(`Unknown operations: ${unknown.slice(0, 10).join(", ")}`, 400);
    return this.save(row, row.tools.map((tool) => ({ ...tool, readOnly: wanted.has(tool.operation) })));
  }

  /** Removes the source with its profiles, grants, and credentials. */
  async remove(ctx: CallContext, name: string): Promise<void> {
    assertAdmin(this.deps.authMode, ctx);
    await this.row(ctx.tenantId, name);
    await this.clear(ctx.tenantId, namespaceOf(name));
    await this.store.delete(ctx.tenantId, name);
    this.cache.delete(JSON.stringify([ctx.tenantId, name]));
    this.deps.changed(ctx.tenantId);
  }
}
