/**
 * Core types of the registry server — the embedding contract.
 *
 * These shapes are normative (tech-plan "Interfaces & Data"): names may not
 * drift without updating the plan. Everything a host needs to construct,
 * embed, or stand the server up alone is declared here.
 */

import type { Hono } from "hono";
import type { ResponsePagination } from "@utdk/protocol";
import type { DispatchOptions } from "../dispatch/index.js";
import type { CorsOptions } from "../http/cors.js";
import type { AuthAdapter, TenantResolver } from "../auth/types.js";
import type { InterfaceCatalog } from "../catalog/types.js";
import type { CoreService } from "../kernel/index.js";
import type { ProviderExecutor } from "../executor/index.js";
import type { RegistryStorage } from "../storage/types.js";
import type { RegistryTelemetry } from "../telemetry/index.js";

// ---------------------------------------------------------------------------
// Call context — who is calling, from where, in which tenant
// ---------------------------------------------------------------------------

/** Who is calling, from where, in which tenant. Threaded through EVERYTHING. */
export interface CallContext {
  tenantId: string;
  /** Subject id ("local" in auth-none). */
  principal: string;
  /** Attribution origin. */
  source: TelemetrySource;
  role: "admin" | "member";
  groupIds: string[];
  /** Non-user caller identity, when dispatch originates from a granted subject. */
  actor?: { kind: "app" | "workflow" | "agent"; id: string };
  traceId?: string;
  /**
   * Subset of the principal's grant requested by this run (canonical provider
   * names). Validated at construction; a superset is 400, never a silent clamp.
   * An empty list allows no provider.
   */
  narrowedTo?: string[];
  /**
   * Snapshot of the principal's granted provider names at construction — stamped
   * when `narrowedTo` is set so audit spans distinguish narrowing from the full
   * grant.
   */
  grantedProviders?: string[];
}

export type TelemetrySource =
  | { type: "tool" }
  | { type: "mcp" }
  | { type: "workflow"; runId?: string }
  | { type: "widget"; path?: string }
  | { type: "app"; app?: string }
  | { type: "chat"; sessionId?: string }
  | { type: "system" };

// ---------------------------------------------------------------------------
// Server construction (the embedding contract)
// ---------------------------------------------------------------------------

export interface RegistryServerOptions {
  storage:
    | { driver: "sqlite" | "libsql"; url?: string; dir?: string }
    | { driver: "dsql"; url: string }
    | RegistryStorage; // bring your own
  auth:
    | { mode: "oidc"; issuer: string; audience: string; browserClientId?: string }
    | { mode: "api-key" }
    | { mode: "none" }
    | AuthAdapter;
  tenancy:
    | { mode: "single" } // standalone: auto-provision "default"
    | { mode: "external"; resolve: TenantResolver }; // embedded: host maps workspace→tenant
  /** WS-2 compat data (interfaces + compat entries + llm aliases). */
  catalog: InterfaceCatalog;
  /** Host-registered natives (vfs, workflows, …). */
  nativeServices?: Record<string, CoreService>;
  telemetry?: { otlpEndpoint?: string; serviceName?: string };
  executor?: {
    cacheSize?: number; // default 20
    /** Stops reading a provider response past this many bytes. Off when omitted. */
    maxResponseBytes?: number;
  };
  /** Share the host process executor (test seams, module cache). */
  executorInstance?: ProviderExecutor;
  sandbox?: { memoryLimitMb?: number; concurrency?: number }; // defaults 32 / 2
  limits?: {
    defaultRps?: number;
    defaultBurst?: number;
    /** The host's quota, charged inside dispatch after grants and limits pass. */
    charge?: import("../dispatch/index.js").ChargeHook;
    /**
     * Platform-origin (shared-pool) calls only — BYO never inherits these
     * (platform-oauth-apps tech-plan D5). Shipped defaults (5 rps / burst 10
     * / 10 000 24h budget / 50 rps published pool ceiling) apply even when
     * this is omitted; see `dispatch/limits.ts`. `optionsFromEnv` fills this
     * in from `REGISTRY_PLATFORM_DEFAULT_{RPS,BURST,BUDGET}` /
     * `REGISTRY_PLATFORM_POOL_RPS` for standalone deployments.
     */
    platform?: {
      defaultRps?: number;
      defaultBurst?: number;
      defaultBudget?: number;
      /** Published per-app ceiling divided arithmetically across active tenants. */
      poolRps?: number;
    };
  }; // tenant-level defaults
  /** Browser origins allowed to call the HTTP surface cross-origin. Off when omitted. */
  cors?: CorsOptions;
  /** Server-side OAuth connect. Off until `redirectUri` is set. */
  oauth?: import("../credentials/connect.js").OAuthOptions;
  /** Transport for OAuth and remote MCP requests. By default only public https addresses are reachable. */
  outbound?: import("../net/outbound.js").OutboundOptions;
  /** Gate: networked multi-tenant + auth none. */
  allowInsecure?: boolean;
  /** MCP extension hook — host-attached tools/prompts/resources (product plane). */
  mcp?: { extensions?: McpExtensions };
  /**
   * Implementations of the catalog's `host` compat entries. An entry with
   * none is skipped by fallback resolution and refused as unavailable.
   */
  hostImplementations?: readonly import("../catalog/host.js").HostImplementation[];
  /**
   * Host-registered runners for `availabilityProbe` catalog entries
   * (macos-native-providers D3). Without a runner, probed entries refuse bind.
   */
  runAvailabilityProbe?: import("../catalog/availability-probe.js").AvailabilityProbeRunner;
}

export interface RegistryServer {
  /** Hono app: /tools, /profiles, /credentials, /mcp, /healthz, /auth/config, /whoami. Host mounts or serves it. */
  router: Hono;
  /** In-process dispatch — the embed hot path. Host has already authenticated. */
  dispatch(
    ctx: CallContext,
    namespace: string,
    operation: string,
    args: Record<string, unknown>,
    opts?: Omit<DispatchOptions, "credential">,
  ): Promise<DispatchResult>;
  /** Run untrusted guest source in the QuickJS runtime with SDK globals installed. */
  runScript(ctx: CallContext, opts: RunScriptOptions): Promise<unknown>;
  stores: RegistryStorage;
  telemetry: RegistryTelemetry;
  /** The provider-module executor (exposed for host test seams and cache control). */
  executor: ProviderExecutor;
  /**
   * The dispatch pipeline and profile-resolution deps backing `dispatch()` —
   * exposed so a host with its own request/auth plane (session cookies,
   * membership roles, …) can build its own `McpDeps` and call
   * `createMcpHandler` directly instead of embedding the package's generic
   * HTTP `router` (registry-server-extraction §9.4).
   */
  dispatcher: import("../dispatch/index.js").Dispatcher;
  resolveDeps: import("../profiles/resolve.js").ResolveDeps;
  /** Tool descriptors the caller may use, shared by `GET /tools` and MCP. */
  discovery: import("../http/discovery.js").DiscoveryService;
  /** Starts and finishes OAuth sign-in. Admin only. */
  oauth: import("../credentials/connect.js").OAuthConnectService;
  /** Manages remote MCP servers. Admin only. Their tools run through `dispatch`. */
  mcpSources: import("../mcp-sources/service.js").McpSources;
  close(): Promise<void>;
}

export type DispatchResult =
  | {
      kind: "json";
      data: unknown;
      requestId: string;
      durationMs: number;
      pagination?: ResponsePagination;
    }
  | { kind: "stream"; stream: ReadableStream<Uint8Array>; headers: Record<string, string> };

// ---------------------------------------------------------------------------
// Script execution
// ---------------------------------------------------------------------------

export interface RunScriptOptions {
  /** ES-module-shaped script source (`import x from "ns"` / `export default`). */
  source: string;
  filename?: string;
  /** JSON-serializable trigger payload exposed as `input`. */
  input?: unknown;
  /** Namespace globals to expose (github, keyvalue, …). */
  namespaces: string[];
  /** Wall-clock + interpreter budget for the whole run (default 30_000). */
  timeoutMs?: number;
  /** Resolved agent profile exposed to the script as the `agent` global. */
  agent?: unknown;
  /** Captured console output. Parts arrive pre-stringified. */
  log?: (level: "log" | "info" | "warn" | "error" | "debug", parts: unknown[]) => void;
  /** Aborting it stops the run and cancels its in-flight tool call. */
  signal?: AbortSignal;
}

// ---------------------------------------------------------------------------
// MCP extension hook (product-plane features re-attached by the host)
// ---------------------------------------------------------------------------

export interface McpExtensionTool {
  name: string;
  description?: string;
  inputSchema: Record<string, unknown>;
}

export interface McpExtensions {
  tools?: McpExtensionTool[];
  handleTool?: (
    ctx: CallContext,
    name: string,
    args: Record<string, unknown>,
  ) => Promise<{ content: Array<{ type: "text"; text: string }>; isError?: boolean }>;
  listPrompts?: (ctx: CallContext) => Promise<Array<{ name: string }>>;
  getPrompt?: (
    ctx: CallContext,
    name: string,
  ) => Promise<{ messages: Array<{ role: "user"; content: { type: "text"; text: string } }> }>;
  listResources?: (
    ctx: CallContext,
  ) => Promise<Array<{ uri: string; name: string; mimeType?: string }>>;
  readResource?: (
    ctx: CallContext,
    uri: string,
  ) => Promise<{ contents: Array<{ uri: string; mimeType?: string; text: string }> }>;
}
