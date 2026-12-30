/**
 * `createRegistryServer(options)` — the composition root and the ONLY
 * constructor (registry-server spec "Library-first construction"). The
 * standalone entrypoint and Docker image are thin wrappers over this; the
 * embedded host calls it directly and mounts `router` / calls `dispatch`.
 */

import { createAuthAdapter } from "./auth/adapters.js";
import { wirePlatformOAuthAtStartup } from "./config/platform-oauth.js";
import { loadProviderVersioning } from "./config/provider-versioning.js";
import { createOAuthTokenCache } from "./credentials/oauth.js";
import { hostClientResolver, OAuthConnectService } from "./credentials/connect.js";
import { CredentialService } from "./credentials/service.js";
import { McpSourceService } from "./mcp-sources/service.js";
import { createOutbound } from "./net/outbound.js";
import { finalizeCallContext } from "./dispatch/call-context.js";
import { Dispatcher, type DispatchOptions } from "./dispatch/index.js";
import { PLATFORM_POOL_RPS, RateLimiter, platformPoolId } from "./dispatch/limits.js";
import { ProviderExecutor, isCatalogueProvider } from "./executor/index.js";
import { buildRouter, type AuthConfigResponse } from "./http/router.js";
import { NativeServiceRegistry, ServiceError } from "./kernel/index.js";
import { createMcpHandler } from "./mcp/server.js";
import { withSandboxTool } from "./mcp/sandbox-tool.js";
import { withSchemaLookupTool } from "./mcp/schema-lookup-tool.js";
import { ProfileService } from "./profiles/service.js";
import { HostImplementations } from "./catalog/host.js";
import { sandboxDispatcher } from "./sandbox/dispatch.js";
import { configureSandbox, runScriptInSandbox } from "./sandbox/quickjs.js";
import { createStorage } from "./storage/index.js";
import { TenantService } from "./tenancy/index.js";
import { RegistryTelemetry } from "./telemetry/index.js";
import type {
  CallContext,
  DispatchResult,
  RegistryServer,
  RegistryServerOptions,
  RunScriptOptions,
} from "./config/types.js";
import type { ResolveDeps } from "./profiles/resolve.js";
import type { AuthAdapter } from "./auth/types.js";

/** Build the public /auth/config payload from construction options (no secrets). */
function authConfigFromOptions(
  auth: RegistryServerOptions["auth"],
  adapter: AuthAdapter,
): AuthConfigResponse {
  if (
    adapter.mode === "oidc" &&
    typeof auth === "object" &&
    auth !== null &&
    "mode" in auth &&
    (auth as { mode: string }).mode === "oidc" &&
    "issuer" in auth &&
    "audience" in auth
  ) {
    const oidc = auth as {
      mode: "oidc";
      issuer: string;
      audience: string;
      browserClientId?: string;
    };
    return {
      mode: "oidc",
      oidc: {
        issuer: oidc.issuer,
        audience: oidc.audience,
        ...(oidc.browserClientId !== undefined
          ? { browserClientId: oidc.browserClientId }
          : {}),
      },
    };
  }
  return { mode: adapter.mode };
}

export async function createRegistryServer(
  options: RegistryServerOptions,
): Promise<RegistryServer> {
  // The insecure-boot guard, generalized from the aws-mode check: a
  // multi-tenant (external-tenancy) server that authenticates nobody exposes
  // every tenant's credentials to anyone who can reach it.
  const authMode =
    "mode" in options.auth ? options.auth.mode : (options.auth as { mode?: string }).mode ?? "custom";
  if (options.tenancy.mode === "external" && authMode === "none" && !options.allowInsecure) {
    throw new Error(
      "Refusing to start: external (multi-tenant) tenancy with auth mode \"none\" would expose " +
        "every tenant to every caller. Configure auth (oidc, api-key, or an AuthAdapter), or set " +
        "allowInsecure: true if you genuinely intend an unauthenticated multi-tenant server.",
    );
  }

  const storage = await createStorage(options.storage);
  // Providers that actually resolved a platform secret — the ones that will
  // see origin: "platform" calls and therefore need a rate-limit pool (§4).
  const platformProviders = await wirePlatformOAuthAtStartup({
    accessAudit: (provider, storeKey) => {
      void storage.audit.append({
        requestId: "platform-oauth",
        tenantId: "__platform",
        principal: "platform-oauth",
        namespace: storeKey,
        operation: provider,
        status: 200,
      });
    },
  });
  const tenancy = new TenantService(
    storage.tenants,
    options.tenancy.mode === "external"
      ? { mode: "external", resolve: options.tenancy.resolve }
      : { mode: "single" },
  );
  await tenancy.init();

  const adapter = createAuthAdapter(options.auth, storage.apiKeys);
  await adapter.init();

  const telemetry = new RegistryTelemetry(options.telemetry ?? {});
  const outbound = createOutbound(options.outbound);
  const oauthTransport = { fetch: outbound.fetch, hostClient: hostClientResolver(options.oauth?.clients ?? {}, undefined, options.oauth?.appFor) };
  const credentials = new CredentialService(storage.credentials, storage.provisionCredential, oauthTransport);
  const hostImplementations = new HostImplementations(options.catalog, options.hostImplementations);
  const profileService = new ProfileService(
    storage.profiles,
    storage.grants,
    credentials,
    options.catalog,
    options.runAvailabilityProbe,
    hostImplementations,
  );
  const changed = (tenantId: string): void => dispatcher.discovery.invalidate(tenantId);
  const mcpSources = new McpSourceService({
    store: storage.mcpSources,
    outbound,
    credentials,
    profiles: storage.profiles,
    profileService,
    authMode: adapter.mode,
    ...(options.executor?.cacheSize ? { cacheSize: options.executor.cacheSize } : {}),
    changed,
  });
  const oauth = new OAuthConnectService({
    options: options.oauth ?? {},
    outbound,
    credentials,
    mcpSources,
    authMode: adapter.mode,
    changed,
  });
  const resolveDeps: ResolveDeps = {
    mcpSources,
    catalog: options.catalog,
    profiles: storage.profiles,
    profileService,
    credentials,
    hostImplementations,
    isKnownProvider: isCatalogueProvider,
    getProviderVersioning: await loadProviderVersioning(),
    authMode: adapter.mode,
    ...(options.runAvailabilityProbe
      ? { runAvailabilityProbe: options.runAvailabilityProbe }
      : {}),
  };
  const executor = options.executorInstance ?? new ProviderExecutor(options.executor ?? {});
  configureSandbox(options.sandbox ?? {});
  const limiter = new RateLimiter(options.limits ?? {});
  // One pool per platform-capable provider, named by the documented scheme
  // (`platformPoolId`) so dispatch's enforce() call always finds it. The
  // published ceiling is a deployment-wide default/env override, not a
  // per-provider real published limit (decisions.md §"Pool published 50 rps").
  const platformPoolRps = options.limits?.platform?.poolRps ?? PLATFORM_POOL_RPS;
  for (const provider of platformProviders) {
    limiter.configurePool(platformPoolId(provider), { rps: platformPoolRps });
  }
  const natives = new NativeServiceRegistry(options.nativeServices);
  const dispatcher = new Dispatcher({
    catalog: options.catalog,
    natives,
    credentials,
    resolveDeps,
    executor,
    limiter,
    telemetry,
    audit: storage.audit,
    oauthCache: createOAuthTokenCache(),
    oauthTransport,
    resourceGrants: storage.resourceGrants,
    ...(options.limits?.charge ? { charge: options.limits.charge } : {}),
  });
  const discovery = dispatcher.discovery;
  mcpSources.useLister((ctx, namespace) => dispatcher.listMcpTools(ctx, namespace));
  const mcpHandler = createMcpHandler({
    dispatcher,
    discovery,
    // The sandbox tool (grant-enforcement §5) and the schema-lookup tool
    // (graphql-schema-surface §3) are both registered through the same
    // extension hook a host uses for its own product-plane tools, not as
    // special cases in buildMcpServer — composed together (neither replaces
    // the other) — see mcp/sandbox-tool.ts and mcp/schema-lookup-tool.ts.
    extensions: withSandboxTool(
      { dispatcher, resolveDeps },
      withSchemaLookupTool({}, options.mcp?.extensions),
    ),
  });

  const router = buildRouter({
    adapter,
    authConfig: authConfigFromOptions(options.auth, adapter),
    tenancy,
    dispatcher,
    discovery,
    credentials,
    profiles: profileService,
    apiKeys: storage.apiKeys,
    audit: storage.audit,
    mcpHandler,
    oauth,
    mcpSources,
    ...(options.cors ? { cors: options.cors } : {}),
  });

  const dispatch = async (
    ctx: CallContext,
    namespace: string,
    operation: string,
    args: Record<string, unknown>,
    opts?: Omit<DispatchOptions, "credential">,
  ): Promise<DispatchResult> => {
    // Embedded hosts assert tenants; rows auto-provision on first use.
    await tenancy.ensureTenant(ctx.tenantId);
    const finalized = await finalizeCallContext(
      { authMode: adapter.mode, profileService },
      ctx,
    );
    return dispatcher.dispatch(finalized, namespace, operation, args, opts ?? {});
  };

  const runScript = async (ctx: CallContext, opts: RunScriptOptions): Promise<unknown> => {
    await tenancy.ensureTenant(ctx.tenantId);
    const finalized = await finalizeCallContext(
      { authMode: adapter.mode, profileService },
      ctx,
    );
    return runScriptInSandbox({
      source: opts.source,
      ...(opts.filename !== undefined ? { filename: opts.filename } : {}),
      input: opts.input ?? null,
      namespaces: opts.namespaces,
      timeoutMs: opts.timeoutMs ?? 30_000,
      ...(opts.agent !== undefined ? { agent: opts.agent } : {}),
      log: opts.log ?? (() => undefined),
      dispatch: sandboxDispatcher(dispatcher, finalized),
      ...(opts.signal ? { signal: opts.signal } : {}),
    });
  };

  return {
    router,
    dispatch,
    runScript,
    stores: storage,
    telemetry,
    executor,
    dispatcher,
    resolveDeps,
    discovery,
    oauth,
    mcpSources: {
      list: (ctx) => mcpSources.list(ctx),
      get: (ctx, name) => mcpSources.get(ctx, name),
      descriptors: (tenantId, namespace) => mcpSources.descriptors(tenantId, namespace),
      add: (ctx, input) => mcpSources.add(ctx, input),
      refresh: (ctx, name) => mcpSources.refresh(ctx, name),
      setReadOnly: (ctx, name, operations) => mcpSources.setReadOnly(ctx, name, operations),
      remove: (ctx, name) => mcpSources.remove(ctx, name),
    },
    async close() {
      await executor.closeSessions();
      await telemetry.shutdown();
      await storage.close();
    },
  };
}

export { ServiceError };
