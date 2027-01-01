/** The shapes of the connections API. */
import type { ResponsePagination, ToolDescriptor } from "@utdk/protocol";
import type { HostCallBinding, HostImplementation } from "../catalog/host.js";
import type { McpExtensions, TelemetrySource } from "../config/types.js";
import type { OAuthAppConfig } from "../credentials/connect.js";
import type { ChargedCall, ChargeHook } from "../dispatch/index.js";
import type { OutboundOptions } from "../net/outbound.js";
import type { GrantAccess, ProfileLimits } from "../storage/types.js";

export type Access = GrantAccess;
export type { ChargedCall, ChargeHook, HostCallBinding, HostImplementation, OAuthAppConfig, ProfileLimits };
type Args = Record<string, unknown>;

export interface Connection {
  id: string;
  /** `api` is a service in the catalog, `mcp` an MCP server. */
  kind: "api" | "mcp";
  /** The namespace calls use. */
  namespace: string;
  provider: string;
  /** `default`, or the name of a further account. */
  name: string;
  label?: string;
  server?: { title: string; host: string };
  /** Present when the connection was made by signing in. */
  oauth?: {
    /** Only signing in again makes it work. */
    expired?: boolean;
    /** The sign-in granted reading only, and the connection now allows writes. */
    narrow?: boolean;
  };
  access: Access;
  limits: ProfileLimits;
  createdAt: string;
}

export interface ServerTool {
  operation: string;
  name: string;
  summary: string;
  /** Set by a person. Other tools count as changes. */
  readOnly: boolean;
  /** What the server claims. */
  suggested: boolean;
}

export interface ConnectField {
  id: string;
  label: string;
  optional?: boolean;
  /** Shown as typed. Other credential fields are masked. */
  plain?: boolean;
  placeholder?: string;
}

export interface OAuthOffer {
  /** The OAuth app it uses. `google` serves every Google service. */
  app: string;
  /** Whether the host has an app for it now. */
  configured: boolean;
  settings: ConnectField[];
  scopes: Record<Access, string[]>;
}

/** A service that can be connected. */
export interface Connectable {
  id: string;
  name: string;
  summary: string;
  namespace: string;
  /** Ways to connect, preferred first. */
  methods: ("key" | "oauth")[];
  /** Empty when the service needs no credential. */
  fields: ConnectField[];
  /** Settings that are not secret, such as a site name. */
  settings: ConnectField[];
  note?: string;
  /** False when every operation counts as a change. */
  readable: boolean;
  oauth?: OAuthOffer;
}

export interface ConnectionCall {
  operation: string;
  status: number;
  ms?: number;
  at: number;
}

/** What `HostAdapter.offers` sees of a provider. */
export interface ProviderInfo {
  id: string;
  /**
   * `api`: a generated client. `model`: a chat provider on the shared
   * OpenAI-compatible client. `adapter`: a hand-written client, which may
   * reach any address its settings name.
   */
  kind: "api" | "model" | "adapter";
  /** True when the provider needs no credential. */
  open: boolean;
}

export interface ConnectionPolicy {
  /** Limits given to each new connection. */
  limits: ProfileLimits;
  /** Most connections one tenant may hold. */
  maxConnections: number;
  /** Largest result returned, in bytes. */
  maxResultBytes: number;
  /** Whether people may change a connection's limits. */
  editableLimits: boolean;
  /** Whether outside MCP servers may be connected. */
  servers: boolean;
  /**
   * Whether `add` accepts raw input: free-form `options` such as `baseUrl`,
   * `interface`, and providers without a form. Only for trusted operators.
   */
  advanced: boolean;
}

export const STRICT_POLICY: ConnectionPolicy = {
  limits: { rps: 2, burst: 10, budget: 1000 },
  maxConnections: 10,
  maxResultBytes: 1_000_000,
  editableLimits: false,
  servers: false,
  advanced: false,
};

/** What a host decides. Registry enforces it. */
export interface HostAdapter {
  /** Name shown to people and to MCP servers. */
  name: string;
  /** The group that holds each connection's access. Default `connections`. */
  group?: string;
  /** Which providers this host offers. Default: generated APIs and model providers. */
  offers?(provider: ProviderInfo): boolean;
  /** Limits for one tenant. Missing fields come from `STRICT_POLICY`. */
  policy?(tenant: string): Partial<ConnectionPolicy>;
  /** Counts one call inside dispatch. Throwing refuses it with `rate_limited`. */
  charge?: ChargeHook;
  /** The OAuth app for a provider in one tenant. */
  oauthApp?(tenant: string, provider: string): OAuthAppConfig | undefined | Promise<OAuthAppConfig | undefined>;
  /** Other OAuth apps whose secrets must be removed from results. */
  oauthApps?(tenant: string): OAuthAppConfig[] | Promise<OAuthAppConfig[]>;
  /** Replaces wording. `reason` names the case. */
  message?(reason: MessageReason, detail: { namespace: string; caller?: Caller }): string | undefined;
}

export type MessageReason = "not_connected" | "expired";

export interface OpenOptions {
  /** Directory for the SQLite database. */
  dir: string;
  host: HostAdapter;
  /** Where OAuth providers return. Sign-in to services is off without it. */
  callbackUrl?: string;
  /** Public https URL where the host serves `clientMetadata()`. */
  clientMetadataUrl?: string;
  /** Replaces the transport for OAuth and MCP servers, in tests. */
  outbound?: OutboundOptions;
  /** Stops reading provider responses past this size. Off when omitted. */
  maxResponseBytes?: number;
  /** Sends calls for a provider elsewhere. For tests. */
  baseUrls?: Record<string, string>;
  /**
   * Implementations this host runs itself. Each keeps its `host` catalog
   * entry available, and `bind` connects it. One implementation serves every
   * tenant, so it scopes its state by `ctx.workspaceId`.
   */
  hostImplementations?: readonly HostImplementation[];
  /** More catalog entries for `hostImplementations` to fill. */
  interfaces?: readonly HostInterface[];
}

/** Catalog entries a host adds. An existing `id` gains entries and keeps its other settings. */
export interface HostInterface {
  id: string;
  label?: string;
  description?: string;
  /** Default 60000. */
  timeoutMs?: number;
  defaultsFor?: string[];
  compat: readonly { provider: string; label?: string; defaults?: Args; /** Default true. */ credentialless?: boolean }[];
}

export interface BindInput {
  interface: string;
  provider: string;
  /** Default `default`. */
  name?: string;
  /** Default `all`. */
  access?: Access;
  options?: Args;
  limits?: ProfileLimits;
  /** Needed when the entry takes a credential. */
  token?: string;
}

/** Who makes a call. Callers are always members and reach only what they were granted. */
export interface Caller {
  id: string;
  /** Whether the caller holds each connection's own access. */
  member?: boolean;
  source?: TelemetrySource;
  /** Providers or interfaces this call is limited to. */
  uses?: string[];
}

export interface AddInput {
  provider: string;
  access?: Access;
  label?: string;
  form?: { fields?: Record<string, string>; settings?: Record<string, string> };
  // Raw input, with `policy.advanced`.
  token?: string;
  fields?: Record<string, string>;
  hostParams?: Record<string, string>;
  name?: string;
  limits?: ProfileLimits;
  options?: Args;
  interface?: string;
}

export interface StartInput {
  provider?: string;
  /** Signs in again to this connection. */
  id?: string;
  access?: Access;
  label?: string;
  settings?: Record<string, string>;
  /** Ties the end of the sign-in to the browser that began it. */
  binding: string;
  back?: string;
}

export interface FinishInput {
  binding: string;
  state: string;
  code?: string;
  error?: string;
  errorDescription?: string;
  iss?: string;
}

export interface ServerInput {
  name: string;
  url: string;
  label?: string;
  access?: Access;
  token?: string;
  header?: string;
  clientId?: string;
  clientSecret?: string;
  binding?: string;
  back?: string;
}

export interface CallResult {
  data: unknown;
  requestId: string;
  durationMs: number;
  pagination?: ResponsePagination;
  /** True when a write succeeded and its result was too large to return. */
  truncated?: boolean;
}

export interface TenantConnections {
  readonly tenant: string;
  catalog(): Promise<Connectable[]>;
  list(): Promise<Connection[]>;
  add(input: AddInput): Promise<Connection>;
  /**
   * Connects a host implementation, or updates that connection in place.
   * For the host's own use: the policy's `advanced`, `maxConnections`, and
   * `editableLimits` don't apply.
   */
  bind(input: BindInput): Promise<Connection>;
  update(id: string, change: { access?: Access; limits?: ProfileLimits }): Promise<Connection | undefined>;
  remove(id: string): Promise<void>;
  calls(id: string): Promise<ConnectionCall[]>;
  startOAuth(input: StartInput): Promise<{ url: string }>;
  finishOAuth(input: FinishInput): Promise<{ connection: Connection; back?: string }>;
  /** Forgets cached secrets after the host changed its OAuth apps. */
  changed(): Promise<void>;

  servers: {
    add(input: ServerInput): Promise<Connection | { url: string }>;
    tools(id: string): Promise<ServerTool[]>;
    change(id: string, change: { refresh?: boolean; readOnly?: string[] }): Promise<ServerTool[]>;
    list(): Promise<{ namespace: string; title: string }[]>;
  };

  /** Grants to one caller outside the group. */
  grants(caller: string): Promise<Record<string, Access>>;
  /** Replaces everything one caller may use. */
  setGrants(caller: string, grants: Record<string, Access>): Promise<void>;
  grant(id: string, caller: string, access: Access): Promise<void>;
  /** Without `id`, takes back everything. */
  revoke(caller: string, id?: string): Promise<void>;
  allGrants(): Promise<{ caller: string; id: string; access: Access }[]>;

  /** Connections a caller reaches, and the providers it was narrowed to. */
  reachable(caller: Caller): Promise<{ connections: Connection[]; narrowedTo?: string[] }>;
  /** Every tool of a namespace, or those the caller may use. */
  tools(namespace: string, caller?: Caller): Promise<ToolDescriptor[]>;
  permitted(caller: Caller, tools: ToolDescriptor[]): Promise<ToolDescriptor[]>;
  /** Whether a call only reads. */
  reads(caller: Caller, namespace: string, operation: string, profile?: string): Promise<boolean>;
  call(
    caller: Caller,
    namespace: string,
    operation: string,
    args: Args,
    options?: { profile?: string; signal?: AbortSignal; idempotencyKey?: string },
  ): Promise<CallResult>;
  /** Removes this tenant's secrets from a value. */
  redact<T>(value: T): Promise<T>;
  /** Answers one MCP JSON-RPC request. */
  mcp(
    caller: Caller,
    body: Args,
    options?: { version?: string; signal?: AbortSignal; extensions?: McpExtensions },
  ): Promise<{ status: number; body: string }>;
  /** Deletes everything this tenant holds. */
  forget(): Promise<void>;
}

export interface Connections {
  tenant(id: string): TenantConnections;
  /** Provider ids and interface ids that calls may name. */
  readonly namespaces: readonly string[];
  interfaceLabel(id: string): string | undefined;
  clientMetadata(): Record<string, unknown> | null;
  /** Deletes call history older than this many days. */
  prune(days: number): Promise<number>;
  close(): Promise<void>;
}
