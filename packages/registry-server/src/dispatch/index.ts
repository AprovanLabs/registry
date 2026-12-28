/**
 * The ONE dispatch pipeline (tech-plan D5, provider-execution spec) — shared
 * by HTTP, the embedding API, MCP, and the QuickJS guest:
 *
 *   classify (native | interface | provider | llm-alias)
 *     → resolveProfile (grants, compat, credential — the normative algorithm)
 *     → OAuth pre-resolution (executor only ever sees injectables)
 *     → limits (token bucket keyed tenant:profileOrProvider:principal)
 *     → execute (ProviderExecutor)
 *     → audit + telemetry span on EVERY exit path.
 *
 * Failures leave as `ServiceError`s (status-carrying); the HTTP layer maps
 * them to responses, the embed/MCP/sandbox surfaces re-throw or envelope.
 */

import { assertCallOptions, mergeCallOptions, statusForErrorCode, toolError, type CallOptions } from "@utdk/protocol";
import { findLlmAlias, type InterfaceCatalog } from "../catalog/types.js";
import { resolveToInjectable, OAuthExchangeError, type OAuthTokenCache } from "../credentials/oauth.js";
import { assertResourceAccess, resourceFromArgs } from "./call-context.js";
import { toServiceError } from "./errors.js";
import { platformPoolId, type RateLimiter } from "./limits.js";
import { asStreamBody } from "./stream.js";
import { DiscoveryService } from "../http/discovery.js";
import { resolveProfile, type ResolveDeps, type ResolvedProfile } from "../profiles/resolve.js";
import { ServiceError, type NativeServiceRegistry, type ServiceContext } from "../kernel/index.js";
import type { CallContext, DispatchResult } from "../config/types.js";
import type { CredentialService } from "../credentials/service.js";
import type { InjectableCredential } from "../credentials/types.js";
import type { ProviderExecutor } from "../executor/index.js";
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

/**
 * Host hook for compat entries that execute IN the host process (module
 * "native" — e.g. the agent contract's native runner). Keyed by interface id.
 */
export type CompatDispatch = Record<
  string,
  (ctx: ServiceContext, operation: string, args: Record<string, unknown>) => Promise<unknown>
>;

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
  compatDispatch?: CompatDispatch;
  /**
   * When present, every dispatch passes through `assertResourceAccess`
   * (iw9-c) — the same predicate family as grant-enforcement §4, not a
   * second gate.
   */
  resourceGrants?: ResourceGrantStore;
}

const isOAuth = (payload: { type: string }): boolean =>
  payload.type === "oauth2_client" || payload.type === "oauth2_authcode";

export class Dispatcher {
  private discoveryService: DiscoveryService | undefined;

  constructor(private readonly deps: DispatcherDeps) {}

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

      // Argument shaping: top-level stream flag folds into provider args.
      // Call-site options override profile options; together they fill
      // missing args on defaultsFor ops. Elsewhere call-site options alone
      // fill missing args. Explicit args always win.
      const effectiveOptions = mergeCallOptions(resolved.options, opts.options);
      const defaults = resolved.defaultsFor.includes(operation) ? effectiveOptions : opts.options;
      let callArgs: Record<string, unknown> = { ...defaults, ...args, ...(opts.stream === true ? { stream: true } : {}) };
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

      // In-host compat short-circuit (module "native"): the implementation IS
      // the host process; no module, no credential, no executor.
      if (resolved.module === "native") {
        const hook = this.deps.compatDispatch?.[resolved.target.id];
        if (!hook) {
          throw new ServiceError(
            `${resolved.target.id} resolves to ${resolved.provider}, which executes in the host ` +
              `process — no host implementation is registered on this server.`,
            501,
          );
        }
        const data = await hook(serviceCtx(), operation, callArgs);
        finish(200);
        return { kind: "json", data, requestId, durationMs: Date.now() - start };
      }

      // OAuth pre-resolution: the executor only ever receives injectables.
      let credentials: InjectableCredential | undefined;
      if (opts.credential) {
        credentials = opts.credential;
      } else if (resolved.credential) {
        if (isOAuth(resolved.credential.payload)) {
          try {
            credentials = await resolveToInjectable(resolved.credential.payload, {
              provider: resolved.provider,
              cacheKey: `${ctx.tenantId}:${resolved.provider}:${resolved.credential.id}`,
              cache: this.deps.oauthCache,
              persist: (payload) =>
                this.deps.credentials.updatePayload(
                  ctx.tenantId,
                  resolved.credential!.id,
                  payload,
                ),
            });
          } catch (err) {
            throw new ServiceError(
              err instanceof OAuthExchangeError
                ? `OAuth token resolution failed for ${resolved.provider}: ${err.message}`
                : `OAuth token resolution failed for ${resolved.provider}`,
              502,
            );
          }
        } else {
          credentials = resolved.credential.payload as InjectableCredential;
        }
      }

      // Execute.
      const timeout = resolved.timeoutMs ?? (alias ? 120_000 : 30_000);
      const result = await this.deps.executor.execute({
        provider: resolved.module,
        ...(resolved.moduleSpecifier ? { module: resolved.moduleSpecifier } : {}),
        operation,
        args: callArgs,
        ...(credentials ? { credentials } : {}),
        ...(resolved.hostParams ? { hostParams: resolved.hostParams } : {}),
        ...(resolved.baseUrl ? { baseUrl: resolved.baseUrl } : {}),
        timeout,
        ...(opts.signal ? { signal: opts.signal } : {}),
      });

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
