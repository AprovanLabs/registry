import {
  buildMcpServer,
  createRegistryServer,
  defaultCatalog,
  DEFAULT_TENANT_ID,
  ProviderExecutor,
  resetPlatformOAuthSecretStore,
  wirePlatformOAuthAtStartup,
  type CallContext,
  type CredentialPayload,
  type RegistryServer,
} from "@aprovan/registry-server";
import {
  isToolErrorResponse,
  toolCallPath,
  toolListPath,
  toolName,
  TOOLS_PATH,
  type ToolArgs,
  type ToolDescriptor,
  type ToolError,
  type ToolListResponse,
} from "@utdk/protocol";

export type CallOutcome = { ok: true; data: unknown } | { ok: false; error: ToolError };

export interface McpResult {
  content: Array<{ text: string }>;
  isError?: boolean;
}

/** An isolated, in-memory registry server. Every verification call runs through its Dispatcher. */
export class Gateway {
  private constructor(
    readonly server: RegistryServer,
    readonly ctx: CallContext
  ) {}

  static async start(): Promise<Gateway> {
    resetPlatformOAuthSecretStore();
    // Mark platform OAuth as unwired for this process without startup noise.
    await wirePlatformOAuthAtStartup({ env: {}, log: () => undefined });
    const server = await createRegistryServer({
      storage: { driver: "sqlite", url: "file::memory:" },
      auth: { mode: "none" },
      tenancy: { mode: "single" },
      catalog: defaultCatalog(),
      executorInstance: new ProviderExecutor({ cacheSize: 256 }),
      limits: { defaultRps: 1_000_000, defaultBurst: 1_000_000 },
    });
    return new Gateway(server, {
      tenantId: DEFAULT_TENANT_ID,
      principal: "local",
      source: { type: "system" },
      role: "admin",
      groupIds: [],
    });
  }

  private async post(path: string, body: unknown, signal?: AbortSignal): Promise<Response> {
    return this.server.router.request(path, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
      ...(signal ? { signal } : {}),
    });
  }

  private async expectCreated(path: string, body: unknown): Promise<Record<string, any>> {
    const res = await this.post(path, body);
    const json = (await res.json()) as Record<string, any>;
    if (res.status !== 201) {
      throw new Error(
        `POST ${path} returned ${res.status}: ${json["error"]?.message ?? "unknown error"}`
      );
    }
    return json;
  }

  async connect(
    provider: string,
    payload: CredentialPayload,
    options?: Record<string, unknown>
  ): Promise<void> {
    const { credential } = await this.expectCreated("/credentials", {
      provider,
      label: "verification",
      payload,
    });
    if (options) {
      await this.expectCreated("/profiles", {
        name: BINDING,
        target: { kind: "provider", provider },
        credentialId: credential.id,
        options,
      });
      this.bound.add(provider);
    }
  }

  /** A credential-free binding, for unauthenticated calls that need a host parameter. */
  async bind(provider: string, options: Record<string, unknown>): Promise<void> {
    await this.expectCreated("/profiles", {
      name: BINDING,
      target: { kind: "provider", provider },
      options,
    });
    this.bound.add(provider);
  }

  private readonly bound = new Set<string>();

  async list(namespace?: string): Promise<ToolDescriptor[]> {
    const tools: ToolDescriptor[] = [];
    let cursor: string | undefined;
    do {
      const query = {
        limit: 1000,
        ...(namespace ? { namespace } : {}),
        ...(cursor ? { cursor } : {}),
      };
      const res = await this.server.router.request(toolListPath(TOOLS_PATH, query));
      if (!res.ok) throw new Error(`GET /tools returned ${res.status}`);
      const body = (await res.json()) as ToolListResponse;
      tools.push(...body.tools);
      cursor = body.nextCursor;
    } while (cursor);
    return tools;
  }

  async call(
    namespace: string,
    operation: string,
    args: ToolArgs,
    timeoutMs?: number
  ): Promise<CallOutcome> {
    const res = await this.post(
      toolCallPath(namespace, operation),
      { args, ...(this.bound.has(namespace) ? { profile: BINDING } : {}) },
      timeoutMs ? AbortSignal.timeout(timeoutMs) : undefined
    );
    const type = res.headers.get("content-type") ?? "";
    if (!type.includes("json")) {
      await res.body?.cancel();
      if (res.ok)
        return {
          ok: false,
          error: { code: "upstream_error", message: `Unexpected ${type} response`, status: 502 },
        };
    }
    const body = (await res.json()) as { data?: unknown };
    if (res.ok) return { ok: true, data: body.data };
    if (isToolErrorResponse(body)) return { ok: false, error: body.error };
    return {
      ok: false,
      error: { code: "internal", message: `HTTP ${res.status}`, status: res.status },
    };
  }

  private mcpHandler?: (req: unknown, extra: unknown) => Promise<McpResult>;

  /** Invokes one meta-tool on registry-server's MCP server. */
  async mcp(name: string, args: Record<string, unknown>): Promise<McpResult> {
    if (!this.mcpHandler) {
      const mcp = await buildMcpServer(
        {
          dispatcher: this.server.dispatcher,
          resolveDeps: this.server.resolveDeps,
          discovery: this.server.discovery,
        },
        { ...this.ctx, source: { type: "mcp" } }
      );
      this.mcpHandler = (
        mcp as unknown as {
          _requestHandlers: Map<string, (req: unknown, extra: unknown) => Promise<McpResult>>;
        }
      )._requestHandlers.get("tools/call");
      if (!this.mcpHandler) throw new Error("MCP server has no tools/call handler");
    }
    return this.mcpHandler(
      { method: "tools/call", params: { name, arguments: args } },
      { signal: new AbortController().signal }
    );
  }

  mcpCall(namespace: string, operation: string, args: ToolArgs): Promise<McpResult> {
    return this.mcp("call_tool", { tool_name: toolName(namespace, operation), arguments: args });
  }

  /** The same call over the streamable-HTTP `/mcp` endpoint. */
  async mcpHttp(namespace: string, operation: string, args: ToolArgs): Promise<McpResult> {
    const res = await this.server.router.request("/mcp", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        accept: "application/json, text/event-stream",
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "tools/call",
        params: {
          name: "call_tool",
          arguments: { tool_name: toolName(namespace, operation), arguments: args },
        },
      }),
    });
    const body = (await res.json().catch(() => ({}))) as { result?: McpResult };
    return body.result ?? { isError: true, content: [{ text: `/mcp returned ${res.status}` }] };
  }

  close(): Promise<void> {
    return this.server.close();
  }
}

const BINDING = "verification";
