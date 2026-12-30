/**
 * `resolveProfile()` — the normative resolution algorithm (tech-plan
 * "Profile resolution algorithm", steps 1–6). This is the ONLY place a
 * namespace turns into (provider, credential, options, limits):
 *
 * 1. classify the namespace (native handled by dispatch before this runs)
 * 2. name = profileName ?? "default"
 * 3. look up the stored profile row
 * 4. row present → authorize (grants and access; admin passes; auth-none passes),
 *    validate compat, resolve the pinned credential LOUDLY
 * 5. row absent + default name + authMode "none" → ungoverned-mode fallback
 *    (first available credentialless compat entry, else first available one
 *    with a tenant credential; provider targets: first tenant credential) — only
 *    reachable when grants are not enforced
 * 6. row absent + named → 404 listing the names that DO exist. No fallback,
 *    ever.
 */

import { parseStringMap, type HostParams, type ToolEffect } from "@utdk/protocol";
import { ServiceError } from "../kernel/index.js";
import { compatUnavailability, type HostImplementations } from "../catalog/host.js";
import {
  findInterface,
  findLlmAlias,
  type InterfaceCatalog,
  type InterfaceCompat,
} from "../catalog/types.js";
import {
  assertProbeAvailable,
  type AvailabilityProbeRunner,
} from "../catalog/availability-probe.js";
import {
  CredentialNotConnectedError,
  CredentialResolutionError,
  type CredentialInvoker,
  type CredentialService,
  type ResolvedCredential,
} from "../credentials/service.js";
import type { LoadedMcpSource, McpSourceService } from "../mcp-sources/service.js";
import { isMcpNamespace } from "../mcp-sources/tools.js";
import { ProfileService } from "./service.js";
import { resolveProviderVersion, type GetProviderVersioning } from "./versioning.js";
import type { CallContext } from "../config/types.js";
import type { GrantAccess, ProfileLimits, ProfileRow, ProfileStore } from "../storage/types.js";

export interface ResolveDeps {
  catalog: InterfaceCatalog;
  profiles: ProfileStore;
  profileService: ProfileService;
  credentials: CredentialService;
  /** Catalogue guard — is this a known utdk provider id? */
  isKnownProvider: (id: string) => boolean;
  /** Provider API-version metadata (graphql-schema-surface D4); undefined = unversioned. */
  getProviderVersioning: GetProviderVersioning;
  /** Whether grants are enforced ("none" skips enforcement). */
  authMode: "oidc" | "api-key" | "none";
  /** Implementations this server's host registered for `host` entries. */
  hostImplementations?: HostImplementations;
  /** Host-registered runners for `availabilityProbe` compat entries. */
  runAvailabilityProbe?: AvailabilityProbeRunner;
  /** Remote MCP servers, served as `mcp/<name>`. */
  mcpSources?: McpSourceService;
}

export interface ResolvedTarget {
  kind: "interface" | "provider";
  id: string;
}

export interface ResolvedProfile {
  target: ResolvedTarget;
  /** Interface targets: the compat entry that executes. */
  compat?: InterfaceCompat;
  /** Concrete executing provider id (also the credential-store key). */
  provider: string;
  /** Module name for the executor (names the client factory). */
  module: string;
  /** Import specifier when the module is not in the utdk catalogue. */
  moduleSpecifier?: string;
  /** API root override (transport, split out of options). */
  baseUrl?: string;
  /** Values for the provider's host parameters (transport, split out of options). */
  hostParams?: HostParams;
  /** Resolved API version (graphql-schema-surface D4); same field `baseUrl` was derived from. */
  version?: string;
  credential?: ResolvedCredential;
  options: Record<string, unknown>;
  limits?: ProfileLimits;
  profileId?: string;
  /** The resolved profile name ("default" for bare dispatch; undefined for pure fallback). */
  profileName?: string;
  /** Interface dispatch timeout. */
  timeoutMs?: number;
  /** Operations that receive option defaults as missing args. */
  defaultsFor: string[];
  /** True when the compat entry needs no credential (dispatch short-circuits). */
  credentialless?: boolean;
  /** What the caller's grants allow on this profile. */
  access: GrantAccess;
  /** The remote MCP server that executes, as it stood when resolved. */
  mcpSource?: LoadedMcpSource;
}

const targetLabel = (target: ResolvedTarget): string => target.id;

/** The invoker for credential selection — ctx.principal plus any via-path actor (D4a). */
function invokerFromContext(ctx: CallContext): CredentialInvoker {
  return { sub: ctx.principal, ...(ctx.actor ? { actor: ctx.actor } : {}) };
}

/** Executing provider for a stored profile row (canonical credential key). */
function executingProviderForRow(target: ResolvedTarget, row: { provider?: string }): string {
  return target.kind === "interface" ? (row.provider ?? "") : target.id;
}

/** Whether this caller's access comes from profile grants. */
function grantsApply(authMode: ResolveDeps["authMode"], ctx: CallContext): boolean {
  return authMode !== "none" && ctx.role !== "admin";
}

/** Whether `access` covers an operation. Only a declared `observation` counts as a read. */
export function accessAllows(access: GrantAccess, effect: ToolEffect | undefined): boolean {
  return access === "all" || effect === "observation";
}

/** Refuses an operation the caller's grant does not cover. */
export function assertAccess(
  resolved: ResolvedProfile,
  namespace: string,
  operation: string,
  effect: ToolEffect | undefined,
): void {
  if (accessAllows(resolved.access, effect)) return;
  throw new ServiceError(
    `${namespace}.${operation} needs full access, and this caller has read-only access to ` +
      `profile "${resolved.profileName}" (${targetLabel(resolved.target)}).`,
    403,
  );
}

/**
 * Grant + run-scoped narrowing — one gate (grant-enforcement §4).
 * Narrowing applies even when grants are skipped (admin / auth-none).
 * `held` is the caller's grants when the caller already loaded them.
 */
async function authorizeCaller(
  deps: ResolveDeps,
  ctx: CallContext,
  row: { id: string; provider?: string },
  target: ResolvedTarget,
  profileName: string,
  held?: Map<string, GrantAccess>,
): Promise<GrantAccess> {
  const executingProvider = executingProviderForRow(target, row);
  let access: GrantAccess = "all";

  if (grantsApply(deps.authMode, ctx)) {
    const granted = (held ?? (await deps.profileService.resolveGrantedAccess(ctx))).get(row.id);
    if (granted === undefined) {
      throw new ServiceError(
        `Profile "${profileName}" (${targetLabel(target)}) is not granted to this caller. ` +
          `Ask a workspace admin to grant it.`,
        403,
      );
    }
    access = granted;
  }

  assertWithinNarrowedTo(ctx, executingProvider);
  return access;
}

function assertWithinNarrowedTo(ctx: CallContext, executingProvider: string): void {
  if (ctx.narrowedTo && !ctx.narrowedTo.includes(executingProvider)) {
    throw new ServiceError(
      `Provider "${executingProvider}" is outside this run's narrowed scope ` +
        `[${ctx.narrowedTo.join(", ")}].`,
      403,
    );
  }
}

/**
 * Split the merged option bag into transport configuration and the option
 * defaults that get folded into call arguments — `baseUrl` and `hostParams`
 * are transport, not arguments.
 */
function splitOptions(
  merged: Record<string, unknown>,
  compatBaseUrl?: string,
): { options: Record<string, unknown>; baseUrl?: string; hostParams?: HostParams } {
  const { baseUrl, hostParams, ...options } = merged;
  const resolved = typeof baseUrl === "string" && baseUrl ? baseUrl : compatBaseUrl;
  return {
    options,
    ...(resolved ? { baseUrl: resolved } : {}),
    ...(hostParams !== undefined ? { hostParams: parseStringMap(hostParams, "options.hostParams") } : {}),
  };
}

/** Step 1 — classify. (Native services never reach here; dispatch stops first.) */
function classify(deps: ResolveDeps, namespace: string): ResolvedTarget {
  if (namespace.includes(":")) {
    throw new ServiceError(
      `Unknown tool namespace "${namespace}": instance-namespace colon syntax is gone — ` +
        `dispatch with the base namespace and a profile (the "profile" field on the wire, ` +
        `or client("${namespace.slice(namespace.indexOf(":") + 1)}") in scripts).`,
      404,
    );
  }
  const interfaceDef = findInterface(deps.catalog, namespace);
  const llmAlias = interfaceDef ? undefined : findLlmAlias(deps.catalog, namespace);
  if (interfaceDef) return { kind: "interface", id: namespace };
  if (deps.mcpSources && isMcpNamespace(namespace)) return { kind: "provider", id: namespace };
  if (llmAlias || deps.isKnownProvider(namespace)) return { kind: "provider", id: namespace };
  throw new ServiceError(
    `Unknown tool namespace "${namespace}": not a registered native service, a cataloged ` +
      `interface, an LLM alias, or a provider in the UTDK catalogue.`,
    404,
  );
}

/** What one caller may reach in a namespace. */
export interface NamespaceAccess {
  /** The widest access among the profiles below. */
  access: GrantAccess;
  /** Names of the stored profiles the caller may use. */
  profiles: string[];
}

/**
 * Projects the grant check onto discovery. Returns undefined when nothing
 * limits the caller. Otherwise the returned lookup gives the caller's access
 * in a namespace, or undefined when dispatch would refuse every profile.
 * Namespaces dispatch cannot classify stay visible, as dispatch reports them.
 */
export async function callerAccess(
  deps: ResolveDeps,
  ctx: CallContext,
): Promise<((namespace: string) => Promise<NamespaceAccess | undefined>) | undefined> {
  const governed = grantsApply(deps.authMode, ctx);
  if (!governed && !ctx.narrowedTo) return undefined;
  const held = governed ? await deps.profileService.resolveGrantedAccess(ctx) : undefined;
  const byTarget = new Map<string, ProfileRow[]>();
  for (const row of await deps.profiles.list(ctx.tenantId)) {
    const key = `${row.targetKind}:${row.targetId}`;
    byTarget.set(key, [...(byTarget.get(key) ?? []), row]);
  }
  return async (namespace) => {
    let target: ResolvedTarget;
    try {
      target = classify(deps, namespace);
    } catch {
      return { access: "all", profiles: [] };
    }
    const rows = byTarget.get(`${target.kind}:${target.id}`) ?? [];
    const profiles: string[] = [];
    let access: GrantAccess | undefined;
    for (const row of rows) {
      try {
        const granted = await authorizeCaller(deps, ctx, row, target, row.name, held);
        profiles.push(row.name);
        if (access !== "all") access = granted;
      } catch (err) {
        if (!(err instanceof ServiceError && err.status === 403)) throw err;
      }
    }
    if (!held && !rows.some((row) => row.name === "default")) {
      // Without grants, a missing default profile falls back. Ask resolution.
      try {
        await resolveProfile(deps, ctx, namespace);
        access = "all";
      } catch (err) {
        if (!(err instanceof ServiceError && err.status === 403)) access = "all";
      }
    }
    return access && { access, profiles: profiles.sort() };
  };
}

/** Attaches a remote MCP server. Called after authorization, so a refusal reveals nothing. */
async function withMcpSource(deps: ResolveDeps, ctx: CallContext, resolved: ResolvedProfile): Promise<ResolvedProfile> {
  const namespace = resolved.target.id;
  if (!deps.mcpSources || resolved.target.kind !== "provider" || !isMcpNamespace(namespace)) return resolved;
  const mcpSource = await deps.mcpSources.load(ctx.tenantId, namespace);
  if (!mcpSource) throw new ServiceError(`No MCP server is connected as "${namespace}".`, 404);
  // The source's own address is the only one its credential goes to.
  const { baseUrl: _baseUrl, hostParams: _hostParams, ...rest } = resolved;
  return { ...rest, mcpSource, timeoutMs: 60_000 };
}

export async function resolveProfile(
  deps: ResolveDeps,
  ctx: CallContext,
  namespace: string,
  profileName?: string,
): Promise<ResolvedProfile> {
  const target = classify(deps, namespace);
  const interfaceDef = findInterface(deps.catalog, namespace);
  const llmAlias = interfaceDef ? undefined : findLlmAlias(deps.catalog, namespace);

  // Step 2 — the default name is the only implicit one.
  const name = profileName ?? "default";

  // Step 3
  const row = await deps.profiles.getByName(ctx.tenantId, target.kind, target.id, name);

  const aliasBase = llmAlias
    ? {
        module: llmAlias.module,
        ...(llmAlias.moduleSpecifier ? { moduleSpecifier: llmAlias.moduleSpecifier } : {}),
        ...(llmAlias.baseUrl ? { baseUrl: llmAlias.baseUrl } : {}),
      }
    : { module: target.id };

  // Step 4 — stored profile.
  if (row) {
    // 4a. AUTHORIZE + run narrowing — one gate.
    const access = await authorizeCaller(deps, ctx, row, target, name);

    // 4b. Interface target: find the executing compat entry.
    let compat: InterfaceCompat | undefined;
    if (target.kind === "interface") {
      compat = interfaceDef!.compat.find((entry) => entry.provider === row.provider);
      if (!compat) {
        throw new ServiceError(
          `${name} is bound to ${row.provider ?? "(no provider)"}, which does not implement ${target.id}`,
          400,
        );
      }
      const unavailable = await compatUnavailability(deps, target.id, compat);
      if (unavailable) throw unavailable;
    } else if (llmAlias?.availabilityProbe) {
      await assertProbeAvailable(
        llmAlias.availabilityProbe,
        deps.runAvailabilityProbe,
        llmAlias.id,
      );
    }

    const executingProvider = target.kind === "interface" ? compat!.provider : target.id;

    // 4b2. API version — the endpoint and the schema for this call derive
    // from ONE field (graphql-schema-surface D4); a profile setting both
    // `version` and `baseUrl` is a loud 400, not silent drift.
    const explicitBaseUrl =
      typeof row.options["baseUrl"] === "string" ? (row.options["baseUrl"] as string) : undefined;
    const versionResolution = resolveProviderVersion(
      executingProvider,
      deps.getProviderVersioning(executingProvider),
      row.version,
      explicitBaseUrl,
    );

    // 4c. Credential — pinned id resolves loudly; never falls back.
    let credential: ResolvedCredential | undefined;
    if (row.credentialId) {
      let resolved: ResolvedCredential;
      try {
        resolved = await deps.credentials.resolveById(
          ctx.tenantId,
          row.credentialId,
          executingProvider,
        );
      } catch (err) {
        const detail =
          err instanceof CredentialResolutionError ? err.message : String(err);
        throw new ServiceError(
          `Profile "${name}" (${targetLabel(target)}) pins credential ${row.credentialId}, which cannot be used: ` +
            `${detail}. Re-link a credential on the profile.`,
          400,
          { code: "not_connected" },
        );
      }
      // A pinned user-oauth row resolves ONLY for its owner — never another
      // user's payload, never a silent workspace downgrade (D4/D5).
      if (resolved.level === "user-oauth" && resolved.owner !== ctx.principal) {
        throw new CredentialNotConnectedError(executingProvider);
      }
      credential = {
        id: resolved.id,
        level: resolved.level,
        ...(resolved.owner !== undefined ? { owner: resolved.owner } : {}),
        payload: resolved.payload,
      };
    } else if (compat?.credentialless) {
      credential = undefined;
    } else {
      credential = await deps.credentials.resolveForInvoker(
        ctx.tenantId,
        executingProvider,
        invokerFromContext(ctx),
      );
    }

    // 4d. options = compat.defaults ⊕ row.options (row wins); baseUrl split out.
    const merged = { ...(compat?.defaults ?? {}), ...row.options };
    const { options, baseUrl: fallbackBaseUrl, hostParams } = splitOptions(
      merged,
      compat?.baseUrl ?? aliasBase.baseUrl,
    );
    const baseUrl = versionResolution.baseUrl ?? fallbackBaseUrl;

    return withMcpSource(deps, ctx, {
      target,
      ...(compat ? { compat } : {}),
      provider: executingProvider,
      module: target.kind === "interface" ? compat!.module : aliasBase.module,
      ...(target.kind === "interface" && compat!.moduleSpecifier
        ? { moduleSpecifier: compat!.moduleSpecifier }
        : target.kind === "provider" && aliasBase.moduleSpecifier
          ? { moduleSpecifier: aliasBase.moduleSpecifier }
          : {}),
      ...(baseUrl ? { baseUrl } : {}),
      ...(hostParams ? { hostParams } : {}),
      ...(versionResolution.version ? { version: versionResolution.version } : {}),
      ...(credential ? { credential } : {}),
      options,
      ...(row.limits ? { limits: row.limits } : {}),
      profileId: row.id,
      profileName: name,
      ...(target.kind === "interface" ? { timeoutMs: interfaceDef!.timeoutMs } : {}),
      defaultsFor: target.kind === "interface" ? interfaceDef!.defaultsFor : [],
      ...(compat?.credentialless ? { credentialless: true } : {}),
      access,
    });
  }

  // Step 6 — a named miss is loud and lists what exists. No fallback, ever.
  if (name !== "default") {
    const names = await deps.profiles.namesForTarget(ctx.tenantId, target.kind, target.id);
    const listing =
      names.length > 0
        ? `Profiles for ${targetLabel(target)}: ${names.map((n) => `"${n}"`).join(", ")}.`
        : `No profiles exist for ${targetLabel(target)} — create one with profiles.create.`;
    throw new ServiceError(
      `No ${targetLabel(target)} profile named "${name}". ${listing}`,
      404,
    );
  }

  // Governed tenants must have a granted default profile — no silent fallback.
  if (deps.authMode !== "none") {
    throw new ServiceError(
      `No default profile for ${targetLabel(target)}. Ask a workspace admin to grant a profile.`,
      403,
    );
  }

  // Step 5 — ungoverned-mode fallback for the default name only.
  if (target.kind === "interface") {
    const def = interfaceDef!;
    const connected = new Set((await deps.credentials.list(ctx.tenantId)).map((row) => row.provider));
    const candidates = [
      ...def.compat.filter((entry) => entry.credentialless),
      ...def.compat.filter((entry) => !entry.credentialless && connected.has(entry.provider)),
    ];
    let compat: InterfaceCompat | undefined;
    let credential: ResolvedCredential | undefined;
    for (const entry of candidates) {
      if (!(await compatUnavailability(deps, target.id, entry))) {
        compat = entry;
        break;
      }
    }
    if (!compat) {
      const usable: string[] = [];
      const skipped: string[] = [];
      for (const entry of def.compat) {
        const reason = await compatUnavailability(deps, target.id, entry);
        if (reason) skipped.push(`${entry.provider} (${entry.host && !entry.unavailable ? "needs a host implementation" : reason.message})`);
        else usable.push(entry.provider);
      }
      const message =
        `Interface ${target.id} has no available default implementation. ` +
        (usable.length > 0
          ? `Connect a credential for one of: ${usable.join(", ")} — or create a profile with profiles.create { name: "default", target: { kind: "interface", interface: "${target.id}" }, provider: … }. `
          : "None of its implementations can run on this server. ") +
        (skipped.length > 0 ? `Unavailable here: ${skipped.join(", ")}.` : "");
      throw usable.length > 0
        ? new ServiceError(message.trim(), 400, { code: "not_connected" })
        : new ServiceError(message.trim(), 501);
    }
    assertWithinNarrowedTo(ctx, compat.provider);
    if (!compat.credentialless) {
      credential = await deps.credentials.resolveForInvoker(
        ctx.tenantId,
        compat.provider,
        invokerFromContext(ctx),
      );
    }
    const { options, baseUrl, hostParams } = splitOptions({ ...(compat.defaults ?? {}) }, compat.baseUrl);
    return {
      target,
      compat,
      provider: compat.provider,
      module: compat.module,
      ...(compat.moduleSpecifier ? { moduleSpecifier: compat.moduleSpecifier } : {}),
      ...(baseUrl ? { baseUrl } : {}),
      ...(hostParams ? { hostParams } : {}),
      ...(credential ? { credential } : {}),
      options,
      timeoutMs: def.timeoutMs,
      defaultsFor: def.defaultsFor,
      ...(compat.credentialless ? { credentialless: true } : {}),
      access: "all",
    };
  }

  // Provider target: first tenant credential (may be none — ephemeral
  // request-supplied credentials remain legal on the HTTP surface).
  if (llmAlias?.availabilityProbe) {
    await assertProbeAvailable(
      llmAlias.availabilityProbe,
      deps.runAvailabilityProbe,
      llmAlias.id,
    );
  }
  assertWithinNarrowedTo(ctx, target.id);
  const credential = await deps.credentials.resolveForInvoker(
    ctx.tenantId,
    target.id,
    invokerFromContext(ctx),
  );
  const versionResolution = resolveProviderVersion(
    target.id,
    deps.getProviderVersioning(target.id),
    undefined,
    aliasBase.baseUrl,
  );
  const { options, baseUrl: fallbackBaseUrl } = splitOptions({}, aliasBase.baseUrl);
  const baseUrl = versionResolution.baseUrl ?? fallbackBaseUrl;
  return withMcpSource(deps, ctx, {
    target,
    provider: target.id,
    module: aliasBase.module,
    ...(aliasBase.moduleSpecifier ? { moduleSpecifier: aliasBase.moduleSpecifier } : {}),
    ...(baseUrl ? { baseUrl } : {}),
    ...(versionResolution.version ? { version: versionResolution.version } : {}),
    ...(credential ? { credential } : {}),
    options,
    defaultsFor: [],
    access: "all",
  });
}
