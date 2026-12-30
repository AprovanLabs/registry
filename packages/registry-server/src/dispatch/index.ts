/**
 * The ONE dispatch pipeline (tech-plan D5, provider-execution spec) — shared
 * by HTTP, the embedding API, MCP, and the QuickJS guest:
 *
 *   classify (native | interface | provider | llm-alias)
 *     → resolveProfile (grants, compat, credential — the normative algorithm)
 *     → grant access (read-only grants admit observations only)
 *     → OAuth pre-resolution (executor only ever sees injectables)
 *     → limits (token bucket keyed tenant:profileOrProvider:principal)
 *     → execute (ProviderExecutor)
 *     → audit + telemetry span on EVERY exit path.
 *
 * Failures leave as `ServiceError`s (status-carrying); the HTTP layer maps
 * them to responses, the embed/MCP/sandbox surfaces re-throw or envelope.
 */

import { assertCallOptions, defineProvider, isProviderDefinition, mergeCallOptions, statusForErrorCode, toolError, type CallOptions } from "@utdk/protocol";
import { findLlmAlias, type InterfaceCatalog } from "../catalog/types.js";
import { resolveToInjectable, OAuthExchangeError, type OAuthTokenCache, type OAuthTransport } from "../credentials/oauth.js";
import { assertResourceAccess, resourceFromArgs } from "./call-context.js";
import { toServiceError } from "./errors.js";
import { platformPoolId, RateLimitExceededError, type RateLimiter } from "./limits.js";
import { asStreamBody } from "./stream.js";
import { DiscoveryService } from "../http/discovery.js";
import { assertAccess, resolveProfile, type ResolveDeps, type ResolvedProfile } from "../profiles/resolve.js";
import { ServiceError, type NativeServiceRegistry, type ServiceContext } from "../kernel/index.js";
import type { CallContext, DispatchResult } from "../config/types.js";
import type { CredentialService } from "../credentials/service.js";
import type { CredentialPayload, InjectableCredential } from "../credentials/types.js";
import { isSessionAdapter, type ExecuteOptions, type ProviderExecutor } from "../executor/index.js";
import { builtinContractDescriptors } from "../catalog/contracts.js";
import type { AuditStore, ResourceGrantStore } from "../storage/types.js";
import type { RegistryTelemetry } from "../telemetry/index.js";

export interface DispatchOptions {
  profile?: string;
  stream?: boolean;
  /** Call-site options applied over the profile's options. */
  options?: CallOptions;
  /** Aborting it cancels the call with a `cancelled` error. */
  signal?: AbortSignal;
  /** Ephemeral request-supplied credential (HTTP surface only). */
  credential?: InjectableCredential;
  /**
   * Canonical resource URL (or mailto:/opaque id) this call touches.
   * When omitted, `resourceFromArgs` reads it from the effective arguments. Resource-grant
   * enforcement (iw9-c) reads this via the same predicate as profile grants.
   */
  resource?: string;
}

export interface DispatcherDeps {
  catalog: InterfaceCatalog;
  natives: NativeServiceRegistry;
  credentials: CredentialService;
  resolveDeps: ResolveDeps;
  executor: ProviderExecutor;
  limiter: RateLimiter;
  telemetry: RegistryTelemetry;
  audit: AuditStore;
  oauthCache: OAuthTokenCache;
  oauthTransport?: OAuthTransport;
  /**
   * When present, every dispatch passes through `assertResourceAccess`
   * (iw9-c) — the same predicate family as grant-enforcement §4, not a
   * second gate.
   */
  resourceGrants?: ResourceGrantStore;
  /** The host's quota, charged once per call after grants and limits pass. */
  charge?: ChargeHook;
}

export interface ChargedCall {
  tenant: string;
  caller: string;
  provider: string;
  namespace: string;
  operation: string;
}

/**
 * Counts one call. Throw to refuse it. A refusal without a status of its own
 * becomes `rate_limited`.
 */
export type ChargeHook = (call: ChargedCall) => void | Promise<void>;

const isOAuth = (payload: { type: string }): boolean =>
  payload.type === "oauth2_client" || payload.type === "oauth2_authcode";

/** Whether a refused token can be replaced. */
const renewable = (payload: CredentialPayload | undefined): boolean =>
  payload?.type === "oauth2_client" || (payload?.type === "oauth2_authcode" && Boolean(payload.refreshToken));

/** Audit name for listing a remote MCP server's tools. No operation can have it. */
const LIST_OPERATION = "tools/list";

export class Dispatcher {
  private discoveryService: DiscoveryService | undefined;

  constructor(private readonly deps: DispatcherDeps) {}

  /**
   * LLM credentials are often stored as bearer tokens. On the alias's own
   * provider, place that key in the provider's single API-key field.
   */
  private async ownProviderCredential(
    provider: string,
    credential: InjectableCredential | undefined,
  ): Promise<InjectableCredential | undefined> {
    if (credential?.type !== "bearer_token") return credential;
    const definition = (await this.deps.executor.getModule(provider))["default"];
    const auth = isProviderDefinition(definition) ? definition.auth : undefined;
    const field = auth?.kind === "api_key" && auth.fields.length === 1 ? auth.fields[0] : undefined;
    if (!field || field.in !== "header" || field.name.toLowerCase() === "authorization") return credential;
    return {
      type: "fields",
      fields: { [field.id]: credential.token },
      ...(credential.hostParams ? { hostParams: credential.hostParams } : {}),
    };
  }

  /** Descriptors for the namespaces this dispatcher can run. */
  get discovery(): DiscoveryService {
    const { catalog, natives, credentials, executor, resolveDeps } = this.deps;
    this.discoveryService ??= new DiscoveryService({
      catalog,
      natives,
      credentials,
      profiles: resolveDeps.profiles,
      executor,
      resolveDeps,
    });
    return this.discoveryService;
  }

  /**
   * Dispatch one operation. Success returns a DispatchResult; every failure
   * throws a ServiceError — and BOTH paths append an audit row and record
   * exactly one attributed dispatch span first.
   */
  async dispatch(
    ctx: CallContext,
    namespace: string,
    operation: string,
    args: Record<string, unknown>,
    opts: DispatchOptions = {},
  ): Promise<DispatchResult> {
    return this.run(ctx, namespace, operation, args, opts, false);
  }

  /** Lists a remote MCP server's current tools through the same checks as a call. */
  async listMcpTools(ctx: CallContext, namespace: string): Promise<Record<string, unknown>[]> {
    const result = await this.run(ctx, namespace, LIST_OPERATION, {}, {}, true);
    return result.kind === "json" ? (result.data as Record<string, unknown>[]) : [];
  }

  private async run(
    ctx: CallContext,
    namespace: string,
    operation: string,
    args: Record<string, unknown>,
    opts: DispatchOptions,
    listing: boolean,
  ): Promise<DispatchResult> {
    const requestId = crypto.randomUUID();
    const start = Date.now();
    let profileId: string | undefined;
    let profileName: string | undefined;
    let finished = false;

    const finish = (status: number, error?: string): void => {
      if (finished) return; // exactly one audit row + span per dispatch
      finished = true;
      const durationMs = Date.now() - start;
      void this.deps.audit.append({
        requestId,
        tenantId: ctx.tenantId,
        principal: ctx.principal,
        namespace,
        operation,
        ...(profileId !== undefined ? { profileId } : {}),
        status,
        durationMs,
      });
      // Observing the observer is noise: telemetry-namespace dispatches are
      // audited but not span-recorded (registry-telemetry spec).
      if (namespace !== "telemetry") {
        this.deps.telemetry.dispatchSpan(ctx, {
          requestId,
          namespace,
          operation,
          ...(profileName !== undefined ? { profile: profileName } : {}),
          status,
          durationMs,
          ...(error !== undefined ? { error } : {}),
          ...(ctx.narrowedTo !== undefined ? { narrowedTo: ctx.narrowedTo } : {}),
          ...(ctx.grantedProviders !== undefined ? { grantedProviders: ctx.grantedProviders } : {}),
        });
      }
    };

    const fail = (err: unknown): never => {
      const error = toServiceError(err, requestId);
      finish(error.status, error.message);
      throw error;
    };

    const checkCancelled = (): void => {
      if (opts.signal?.aborted) {
        throw new ServiceError(
          `${namespace}.${operation} was cancelled`,
          statusForErrorCode("cancelled"),
        );
      }
    };

    // ---- Resource-grant check (iw9-c) — same predicate family as §4. ----
    const checkResource = async (effective: Record<string, unknown>): Promise<void> => {
      checkCancelled();
      if (!this.deps.resourceGrants) return;
      await assertResourceAccess(
        {
          authMode: this.deps.resolveDeps.authMode,
          resourceGrants: this.deps.resourceGrants,
        },
        ctx,
        `${namespace}.${operation}`,
        opts.resource ?? resourceFromArgs(effective),
      );
    };

    const serviceCtx = (): ServiceContext => ({
      workspaceId: ctx.tenantId,
      userId: ctx.principal,
      ...(ctx.traceId !== undefined ? { traceId: ctx.traceId } : {}),
      ...(opts.signal ? { signal: opts.signal } : {}),
    });

    try {
      checkCancelled();
      if (opts.options !== undefined) assertCallOptions(opts.options);

      // ---- Native services: no profile machinery; host-registered. --------
      const native = this.deps.natives.get(namespace);
      if (native) {
        if (opts.profile !== undefined) {
          throw new ServiceError(
            `${namespace} is a native service — it has no credential profiles to pin`,
            400,
          );
        }
        const nativeArgs = opts.options === undefined ? args : { ...opts.options, ...args };
        await checkResource(nativeArgs);
        const data = await native.call(serviceCtx(), operation, nativeArgs);
        finish(200);
        return { kind: "json", data, requestId, durationMs: Date.now() - start };
      }

      // ---- Everything else: the normative profile resolution. -------------
      const resolved: ResolvedProfile = await resolveProfile(
        this.deps.resolveDeps,
        ctx,
        namespace,
        opts.profile,
      );
      profileId = resolved.profileId;
      profileName = resolved.profileName;
      if (listing && !resolved.mcpSource) throw new ServiceError(`${namespace} is not an MCP server`, 400);
      if (resolved.access !== "all") {
        assertAccess(resolved, namespace, operation, await this.discovery.effectOf(resolved, operation));
        checkCancelled();
      }

      // Argument shaping: top-level stream flag folds into provider args.
      // Call-site options override profile options; together they fill
      // missing args on defaultsFor ops. Elsewhere call-site options alone
      // fill missing args. Explicit args always win.
      const effectiveOptions = mergeCallOptions(resolved.options, opts.options);
      const defaults = resolved.defaultsFor.includes(operation) ? effectiveOptions : opts.options;
      let callArgs: Record<string, unknown> = {
        ...defaults,
        ...args,
        ...(opts.stream === true && !resolved.mcpSource ? { stream: true } : {}),
      };
      const alias =
        resolved.target.kind === "provider"
          ? findLlmAlias(this.deps.catalog, resolved.target.id)
          : undefined;
      if (alias && operation === "createChatCompletion" && !("model" in callArgs)) {
        const model = effectiveOptions["model"] ?? alias.defaultModel;
        callArgs = { ...callArgs, model };
      }

      await checkResource(callArgs);

      // Server-side limits: profile limits over tenant defaults, keyed
      // (tenant, profile-or-provider, principal). Enforced before execution
      // on every surface that reaches this pipeline. A credential resolved
      // from the platform app (origin: "platform", §1) contends for a
      // shared pool with its deliberate defaults (§4, decisions.md); BYO
      // (origin: "tenant") never carries a pool and keeps today's per-tenant
      // behavior — read fresh off the resolved credential every call, so a
      // tenant switching apps picks up the right limit with no admin action.
      const limitSubject = resolved.profileId ?? `${resolved.target.kind}:${resolved.target.id}`;
      const credentialPayload = resolved.credential?.payload;
      const isPlatformOrigin =
        (credentialPayload?.type === "oauth2_client" || credentialPayload?.type === "oauth2_authcode") &&
        credentialPayload.clientOrigin === "platform";
      this.deps.limiter.enforce(
        {
          tenant: ctx.tenantId,
          provider: limitSubject,
          principal: ctx.principal,
          ...(isPlatformOrigin ? { pool: platformPoolId(resolved.provider) } : {}),
        },
        resolved.limits,
      );

      if (this.deps.charge) {
        try {
          await this.deps.charge({
            tenant: ctx.tenantId,
            caller: ctx.principal,
            provider: resolved.provider,
            namespace,
            operation,
          });
        } catch (err) {
          if (err instanceof ServiceError || err instanceof RateLimitExceededError) throw err;
          throw new ServiceError(err instanceof Error && err.message ? err.message : "Call quota reached", 429, { code: "rate_limited" });
        }
      }

      // OAuth pre-resolution: the executor only ever receives injectables.
      let credentials: InjectableCredential | undefined;
      const stored = resolved.credential;
      const resolveOAuth = async (payload: CredentialPayload, force = false): Promise<InjectableCredential> => {
        try {
          return await resolveToInjectable(payload, {
            provider: resolved.provider,
            cacheKey: `${ctx.tenantId}:${resolved.provider}:${stored!.id}`,
            cache: this.deps.oauthCache,
            persist: (next) => this.deps.credentials.updatePayload(ctx.tenantId, stored!.id, next),
            reload: () => this.deps.credentials.getPayload(ctx.tenantId, stored!.id),
            ...(force ? { force } : {}),
            ...(this.deps.oauthTransport ? { transport: { ...this.deps.oauthTransport, tenantId: ctx.tenantId } } : {}),
          });
        } catch (err) {
          const known = err instanceof OAuthExchangeError;
          throw new ServiceError(
            known
              ? `OAuth token resolution failed for ${resolved.provider}: ${err.message}`
              : `OAuth token resolution failed for ${resolved.provider}`,
            known && err.reauthorize ? 412 : 502,
            known && err.reauthorize ? { code: "not_connected" } : {},
          );
        }
      };
      if (opts.credential) {
        credentials = opts.credential;
      } else if (stored) {
        credentials = isOAuth(stored.payload) ? await resolveOAuth(stored.payload) : (stored.payload as InjectableCredential);
      }

      // Execute.
      const host = resolved.compat?.host
        ? this.deps.resolveDeps.hostImplementations?.get(resolved.target.id, resolved.compat.provider)
        : undefined;
      if (host?.call) {
        const data = await host.call(serviceCtx(), operation, callArgs, {
          interface: resolved.target.id,
          provider: host.provider,
          ...(resolved.profileName !== undefined ? { profile: resolved.profileName } : {}),
          options: effectiveOptions,
          ...(resolved.baseUrl ? { baseUrl: resolved.baseUrl } : {}),
          ...(credentials ? { credential: credentials } : {}),
        });
        finish(200);
        const streamBody = asStreamBody(data);
        if (streamBody) return { kind: "stream", stream: streamBody.stream, headers: streamBody.headers };
        return { kind: "json", data, requestId, durationMs: Date.now() - start };
      }

      let target: Pick<ExecuteOptions, "provider" | "module" | "loadedModule" | "baseUrl"> = {
        provider: resolved.module,
        ...(resolved.moduleSpecifier ? { module: resolved.moduleSpecifier } : {}),
        ...(host?.module ? { loadedModule: host.module } : {}),
        ...(resolved.baseUrl ? { baseUrl: resolved.baseUrl } : {}),
      };
      if (alias && (await this.discovery.runsOnOwnProvider(alias, operation))) {
        // The alias's own provider: its module and its own base URL.
        const configured = resolved.baseUrl !== alias.baseUrl ? resolved.baseUrl : undefined;
        target = { provider: alias.id, ...(configured ? { baseUrl: configured } : {}) };
        if (opts.credential || !resolved.credential || !isOAuth(resolved.credential.payload)) {
          credentials = await this.ownProviderCredential(alias.id, credentials);
        }
      }

      const source = resolved.mcpSource;
      if (source) {
        target = {
          provider: resolved.provider,
          loadedModule: listing
            ? {
                default: defineProvider({
                  namespace,
                  auth: { kind: "bearer", fields: [] },
                  manifest: async () => ({ protocolVersion: 1, namespace, title: namespace, tools: [] }),
                  createClient: async (options = {}) => ({
                    call: (_op, _args, context) => source.list(options.headers ?? {}, context!.signal as AbortSignal),
                  }),
                }),
              }
            : source.module,
        };
      }

      const timeout = resolved.timeoutMs ?? (alias ? 120_000 : 30_000);
      const execute = (credential: InjectableCredential | undefined) => this.deps.executor.execute({
        ...target,
        operation,
        args: callArgs,
        binding: resolved.options,
        ...(host?.module ? { session: isSessionAdapter(host.tools ?? (host.module["tools"] || builtinContractDescriptors(host.interface))) } : {}),
        sessionOwner: JSON.stringify([ctx.tenantId, ctx.principal, namespace, resolved.profileId ?? "", resolved.provider]),
        ...(credential ? { credentials: credential } : {}),
        ...(resolved.hostParams ? { hostParams: resolved.hostParams } : {}),
        timeout,
        ...(opts.signal ? { signal: opts.signal } : {}),
      });
      let result = await execute(credentials);
      // A 401 means the provider did nothing, so one retry with a new token is safe.
      if (!result.success && result.detail?.upstream?.status === 401 && !opts.credential && stored && renewable(stored.payload)) {
        const renewed = await resolveOAuth(
          stored.payload.type === "oauth2_authcode" && credentials?.type === "bearer_token"
            ? { ...stored.payload, accessToken: credentials.token }
            : stored.payload,
          true,
        ).catch((err: ServiceError) => {
          if (err.error.code === "not_connected") throw err;
          return undefined;
        });
        if (renewed) {
          checkCancelled();
          result = await execute(renewed);
        }
      }

      if (!result.success) {
        throw ServiceError.fromToolError(
          result.detail ??
            toolError("upstream_error", result.error ?? `${namespace}.${operation} failed`),
        );
      }

      // For streaming results this measures time to first byte — the body is
      // still being produced when the audit row lands.
      finish(200);
      const streamBody = asStreamBody(result.data);
      if (streamBody) {
        return { kind: "stream", stream: streamBody.stream, headers: streamBody.headers };
      }
      return {
        kind: "json",
        data: result.data,
        requestId,
        durationMs: Date.now() - start,
        ...(result.pagination ? { pagination: result.pagination } : {}),
      };
    } catch (err) {
      return fail(err);
    }
  }
}
