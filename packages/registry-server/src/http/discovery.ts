/**
 * Tool discovery. Every source yields `@utdk/protocol` `ToolDescriptor`s,
 * and both `GET /tools` and MCP list the same set: the operations the
 * caller's grants allow.
 * Sources, in order: native services, interfaces (the llm/agent contracts'
 * own descriptors, or the resolved implementation's `tools` export), and
 * credentialed providers (their `ProviderManifest`, or `tools` export).
 *
 * The tenant's full list is cached with a TTL; mutations to credentials or
 * profiles invalidate the tenant's entry. Grants are applied on every read.
 */

import { builtinContractDescriptors } from "../catalog/contracts.js";
import { compatUnavailability } from "../catalog/host.js";
import { llmToolDescriptors } from "@utdk/llm";
import { searchTools } from "@utdk/mcp-core";
import {
  assertProviderManifest,
  assertToolDescriptor,
  claimsProperty,
  discoverableClaims,
  DEFAULT_TOOL_LIST_LIMIT,
  isProviderDefinition,
  namespaceAliasFields,
  ProtocolValidationError,
  type NamespaceInfo,
  type ToolDescriptor,
  type ToolEffect,
  type ToolListQuery,
  type ToolListResponse,
} from "@utdk/protocol";
import { findLlmAlias, type InterfaceCatalog, type InterfaceDef, type LlmAlias } from "../catalog/types.js";
import {
  accessAllows,
  callerAccess,
  resolveProfile,
  type NamespaceAccess,
  type ResolveDeps,
  type ResolvedProfile,
} from "../profiles/resolve.js";
import { isMcpNamespace } from "../mcp-sources/tools.js";
import type { CallContext } from "../config/types.js";
import type { CredentialService } from "../credentials/service.js";
import type { NativeServiceRegistry } from "../kernel/index.js";
import type { ProviderExecutor, ProviderModule } from "../executor/index.js";
import type { ProfileStore } from "../storage/types.js";

const DEFAULT_TOOL_LIST_TTL_MS = 5 * 60 * 1000;

function ttlMs(): number {
  const raw = Number(process.env["TOOL_LIST_CACHE_TTL_MS"]);
  return Number.isFinite(raw) && raw > 0 ? raw : DEFAULT_TOOL_LIST_TTL_MS;
}

// ---------------------------------------------------------------------------
// Descriptor loading
// ---------------------------------------------------------------------------

/** Valid descriptors in a hand-written module's `tools` export. */
function exportedDescriptors(mod: ProviderModule): ToolDescriptor[] {
  const tools = mod["tools"];
  if (!Array.isArray(tools)) return [];
  return tools.filter((tool): tool is ToolDescriptor => {
    try {
      assertToolDescriptor(tool);
      return true;
    } catch {
      return false;
    }
  });
}

/** Shared across tenants: a module's descriptors do not depend on the caller. */
const moduleDescriptors = new WeakMap<ProviderModule, Promise<ToolDescriptor[]>>();
const moduleEffects = new WeakMap<ProviderModule, Map<string, ToolEffect>>();

type Described = { operation: string; effect?: ToolEffect };

/** Effects by operation. An operation described twice keeps the stricter effect. */
function effectsOf(tools: readonly Described[]): Map<string, ToolEffect> {
  const effects = new Map<string, ToolEffect>();
  for (const tool of tools) {
    const effect = tool.effect === "observation" ? "observation" : "action";
    if (effects.get(tool.operation) !== "action") effects.set(tool.operation, effect);
  }
  return effects;
}

async function loadModuleEffects(mod: ProviderModule): Promise<Map<string, ToolEffect>> {
  let effects = moduleEffects.get(mod);
  if (!effects) {
    effects = effectsOf(await loadModuleDescriptors(mod));
    moduleEffects.set(mod, effects);
  }
  return effects;
}

/** Operations an LLM alias serves through its chat module. */
const LLM_OPERATIONS: ReadonlySet<string> = new Set(["createChatCompletion", "listModels"]);

function loadModuleDescriptors(mod: ProviderModule): Promise<ToolDescriptor[]> {
  let pending = moduleDescriptors.get(mod);
  if (!pending) {
    const definition = mod["default"];
    pending = isProviderDefinition(definition)
      ? definition.manifest().then((manifest) => {
          assertProviderManifest(manifest);
          return manifest.tools;
        })
      : Promise.resolve(exportedDescriptors(mod));
    moduleDescriptors.set(mod, pending);
    pending.catch(() => moduleDescriptors.delete(mod));
  }
  return pending;
}

/**
 * An LLM alias that is also its own catalogue provider, such as `anthropic`.
 * Its namespace serves that provider's operations.
 */
function hasOwnProvider(alias: LlmAlias, isKnownProvider: (id: string) => boolean): boolean {
  const elsewhere = alias.module !== alias.id || alias.moduleSpecifier !== undefined;
  return elsewhere && isKnownProvider(alias.id);
}

/** Re-address descriptors under `namespace`, keeping every other field. */
export function inNamespace(namespace: string, tools: readonly ToolDescriptor[]): ToolDescriptor[] {
  return tools.map((tool) => (tool.namespace === namespace ? tool : { ...tool, namespace }));
}

// ---------------------------------------------------------------------------
// Paging
// ---------------------------------------------------------------------------

function encodeCursor(offset: number): string {
  return Buffer.from(String(offset)).toString("base64url");
}

function decodeCursor(cursor: string): number {
  const text = Buffer.from(cursor, "base64url").toString("utf8");
  if (!/^[1-9]\d*$/u.test(text)) throw new ProtocolValidationError("cursor", "is not a valid cursor");
  return Number(text);
}

// ---------------------------------------------------------------------------
// Discovery service
// ---------------------------------------------------------------------------

export interface DiscoveryDeps {
  catalog: InterfaceCatalog;
  natives: NativeServiceRegistry;
  credentials: CredentialService;
  profiles: ProfileStore;
  executor: ProviderExecutor;
  resolveDeps: ResolveDeps;
}

interface CachedToolList {
  tools: Promise<ToolDescriptor[]>;
  expiresAt: number;
}

export class DiscoveryService {
  private readonly cache = new Map<string, CachedToolList>();

  constructor(private readonly deps: DiscoveryDeps) {}

  private async profileMetadata(
    tenantId: string,
    kind: "interface" | "provider",
    id: string,
    allowed?: NamespaceAccess,
  ): Promise<{ profiles: string[]; defaultProfile?: string }> {
    const profiles = allowed?.profiles ?? (await this.deps.profiles.namesForTarget(tenantId, kind, id));
    return {
      profiles,
      ...(profiles.includes("default") ? { defaultProfile: "default" } : {}),
    };
  }

  /** Drop a tenant's cached tool list (call on credential/profile change). */
  invalidate(tenantId: string): void {
    this.cache.delete(tenantId);
  }

  reset(): void {
    this.cache.clear();
  }

  /**
   * Resolve an interface for the tenant's shared list, ignoring grants, which
   * `permitted` applies per caller. Returns undefined
   * when nothing can execute the interface — an advertised tool is a called
   * tool, so unresolvable/unavailable interfaces contribute nothing.
   */
  private async resolveForDiscovery(
    ctx: CallContext,
    def: InterfaceDef,
  ): Promise<ResolvedProfile | undefined> {
    try {
      const { narrowedTo: _narrowed, ...whole } = ctx;
      return await resolveProfile(
        { ...this.deps.resolveDeps, authMode: "none" },
        { ...whole, role: "admin" },
        def.id,
      );
    } catch {
      return undefined;
    }
  }

  /** Whether an alias with its own provider runs `operation` on that provider. */
  async runsOnOwnProvider(alias: LlmAlias | undefined, operation: string): Promise<boolean> {
    if (!alias || !hasOwnProvider(alias, this.deps.resolveDeps.isKnownProvider)) return false;
    if (!LLM_OPERATIONS.has(operation)) return true;
    return (await loadModuleEffects(await this.deps.executor.getModule(alias.id))).has(operation);
  }

  /**
   * The declared effect of `operation` on whatever `resolved` would run.
   * Undefined when nothing describes it or the module cannot load.
   */
  async effectOf(resolved: ResolvedProfile, operation: string): Promise<ToolEffect | undefined> {
    try {
      if (resolved.mcpSource) return (await loadModuleEffects(resolved.mcpSource.module)).get(operation);
      const { id, kind } = resolved.target;
      const contract = kind === "interface" ? effectsOf(builtinContractDescriptors(id)) : undefined;
      const host = resolved.compat?.host
        ? this.deps.resolveDeps.hostImplementations?.get(id, resolved.compat.provider)
        : undefined;
      if (host?.tools) return effectsOf(host.tools).get(operation);
      if (host?.call) return contract?.get(operation);
      const alias = kind === "provider" ? findLlmAlias(this.deps.catalog, id) : undefined;
      const mod =
        host?.module ??
        (alias && (await this.runsOnOwnProvider(alias, operation))
          ? await this.deps.executor.getModule(alias.id)
          : await this.deps.executor.getModule(resolved.module, resolved.moduleSpecifier));
      const declared = await loadModuleEffects(mod);
      if (contract && declared.size === 0) return contract.get(operation);
      if (alias && declared.size === 0) return effectsOf(llmToolDescriptors(alias.id)).get(operation);
      return declared.get(operation);
    } catch {
      return undefined;
    }
  }

  /** The tools among `tools` that this caller's grants allow. */
  async permitted(ctx: CallContext, tools: ToolDescriptor[]): Promise<ToolDescriptor[]> {
    const lookup = await callerAccess(this.deps.resolveDeps, ctx);
    if (!lookup) return tools;
    const allowed = new Map<string, NamespaceAccess | undefined>();
    for (const { namespace } of tools) {
      if (allowed.has(namespace)) continue;
      allowed.set(
        namespace,
        this.deps.natives.get(namespace) ? { access: "all", profiles: [] } : await lookup(namespace),
      );
    }
    return tools.filter((tool) => {
      const granted = allowed.get(tool.namespace);
      return granted !== undefined && accessAllows(granted.access, tool.effect);
    });
  }

  private async interfaceDescriptors(ctx: CallContext, def: InterfaceDef): Promise<ToolDescriptor[]> {
    const resolved = await this.resolveForDiscovery(ctx, def);
    if (!resolved) return [];
    const contract = builtinContractDescriptors(def.id);
    if (def.id === "llm") return contract;
    const host = resolved.compat?.host
      ? this.deps.resolveDeps.hostImplementations?.get(def.id, resolved.compat.provider)
      : undefined;
    if (host?.tools) return host.tools.map((tool) => ({ ...tool, namespace: def.id }));
    if (host?.call) return contract;
    try {
      const mod = host?.module ?? (await this.deps.executor.getModule(resolved.module, resolved.moduleSpecifier));
      // Only contract descriptors describe an interface; a provider's full
      // manifest is not the interface's surface.
      const declared = inNamespace(def.id, exportedDescriptors(mod));
      return declared.length === 0 && (host || def.id === "agent") ? contract : declared;
    } catch {
      // Unresolvable module: the interface still dispatches (and reports its
      // own error there); it just contributes no schemas here.
      return [];
    }
  }

  private async providerDescriptors(provider: string): Promise<ToolDescriptor[]> {
    const alias = findLlmAlias(this.deps.catalog, provider);
    if (alias) return this.llmAliasDescriptors(alias);
    try {
      const mod = await this.deps.executor.getModule(provider);
      return inNamespace(provider, await loadModuleDescriptors(mod));
    } catch {
      // Still listed by `namespaces()`; there is no describable operation.
      return [];
    }
  }

  /**
   * An alias with a provider of its own lists that provider's manifest plus
   * any chat operation it lacks. Other aliases list the chat descriptors.
   */
  private async llmAliasDescriptors(alias: LlmAlias): Promise<ToolDescriptor[]> {
    const chat = llmToolDescriptors(alias.id, { label: alias.label, defaultModel: alias.defaultModel });
    const own = hasOwnProvider(alias, this.deps.resolveDeps.isKnownProvider);
    if (!own && alias.module !== alias.id) return chat;
    try {
      const tools = inNamespace(alias.id, await loadModuleDescriptors(await this.deps.executor.getModule(alias.id)));
      if (tools.length === 0) return chat;
      const present = new Set(tools.map((tool) => tool.operation));
      const overlays = new Map(chat.map((tool) => [tool.operation, tool]));
      // When a generated `createChatCompletion` sits beside the chat surface,
      // describe it with the chat shape and its default model.
      const openAiShaped = present.has("createChatCompletion");
      return [
        ...tools.map((tool) => (openAiShaped ? (overlays.get(tool.operation) ?? tool) : tool)),
        ...chat.filter((tool) => !present.has(tool.operation)),
      ];
    } catch {
      return chat;
    }
  }

  /** Every descriptor this caller may use. */
  async discover(ctx: CallContext): Promise<ToolDescriptor[]> {
    return this.permitted(ctx, await this.tenantTools(ctx));
  }

  /** Every descriptor available to the tenant. */
  private async tenantTools(ctx: CallContext): Promise<ToolDescriptor[]> {
    const cached = this.cache.get(ctx.tenantId);
    const now = Date.now();
    if (cached && cached.expiresAt > now) return cached.tools;
    const tools = this.load(ctx);
    const entry = { tools, expiresAt: now + ttlMs() };
    this.cache.set(ctx.tenantId, entry);
    tools.catch(() => {
      if (this.cache.get(ctx.tenantId) === entry) this.cache.delete(ctx.tenantId);
    });
    return tools;
  }

  /**
   * Credentialed providers that are namespaces. A key named only by a compat
   * entry that is not itself registered just backs its interface.
   */
  private providerNamespaces(credentials: ReadonlyArray<{ provider: string }>): string[] {
    const compatOnly = new Set(this.deps.catalog.interfaces.flatMap((def) => def.compat.map((entry) => entry.provider)));
    return Array.from(new Set(credentials.map((c) => c.provider))).filter(
      (provider) =>
        !compatOnly.has(provider) ||
        findLlmAlias(this.deps.catalog, provider) !== undefined ||
        this.deps.resolveDeps.isKnownProvider(provider),
    );
  }

  private isSource(namespace: string): boolean {
    return this.deps.resolveDeps.mcpSources !== undefined && isMcpNamespace(namespace);
  }

  private async load(ctx: CallContext): Promise<ToolDescriptor[]> {
    const credentials = await this.deps.credentials.list(ctx.tenantId);
    const providers = this.providerNamespaces(credentials);
    const tools = this.deps.natives.toolDescriptors();
    const add = (group: ToolDescriptor[]) => {
      for (const tool of group) tools.push(tool);
    };
    for (const def of this.deps.catalog.interfaces) add(await this.interfaceDescriptors(ctx, def));
    for (const provider of providers) {
      if (!this.isSource(provider)) add(await this.providerDescriptors(provider));
    }
    const sources = this.deps.resolveDeps.mcpSources;
    if (sources) {
      for (const source of await sources.sources(ctx.tenantId)) add(await sources.descriptors(ctx.tenantId, source.namespace));
    }
    return tools;
  }

  /** One page of `GET /tools`, or of `GET /tools/search` when `search` is set. */
  async page(ctx: CallContext, query: ToolListQuery, options: { search?: boolean } = {}): Promise<ToolListResponse> {
    const offset = query.cursor === undefined ? 0 : decodeCursor(query.cursor);
    let tools = await this.discover(ctx);
    if (query.namespace !== undefined) {
      tools = tools.filter((tool) => tool.namespace === query.namespace);
    }
    const { property } = query;
    if (property !== undefined) tools = tools.filter((tool) => claimsProperty(tool, property));
    if (options.search && query.q?.trim()) tools = searchTools(tools, query.q);
    const end = offset + (query.limit ?? DEFAULT_TOOL_LIST_LIMIT);
    return {
      tools: tools.slice(offset, end).map((tool) => discoverableClaims(tool, query.lean)),
      tenant_id: ctx.tenantId,
      ...(end < tools.length ? { nextCursor: encodeCursor(end) } : {}),
    };
  }

  async namespaces(ctx: CallContext): Promise<NamespaceInfo[]> {
    const credentials = await this.deps.credentials.list(ctx.tenantId);
    const connected = new Set(credentials.map((c) => c.provider));
    const providers = this.providerNamespaces(credentials);
    const lookup = await callerAccess(this.deps.resolveDeps, ctx);
    const infos: NamespaceInfo[] = this.deps.natives.meta().map((meta) => ({
      id: meta.id,
      ...namespaceAliasFields(meta.id),
      kind: "core",
      label: meta.label,
      description: meta.blurb,
      icon: meta.icon,
    }));

    for (const def of this.deps.catalog.interfaces) {
      const allowed = await lookup?.(def.id);
      if (lookup && !allowed) continue;
      const compat = await Promise.all(
        def.compat.map(async (entry) => {
          const unavailable = await compatUnavailability(this.deps.resolveDeps, def.id, entry);
          return {
            provider: entry.provider,
            label: entry.label,
            connected: !unavailable && (entry.credentialless === true || connected.has(entry.provider)),
            ...(unavailable ? { unavailable: unavailable.message } : {}),
          };
        }),
      );
      const executable =
        compat.some((entry) => entry.connected) ||
        (await this.deps.profiles.namesForTarget(ctx.tenantId, "interface", def.id)).length > 0;
      if (!executable) continue;
      infos.push({
        id: def.id,
        ...namespaceAliasFields(def.id),
        kind: "interface",
        label: def.label,
        description: def.description,
        icon: "plug",
        compat,
        ...(await this.profileMetadata(ctx.tenantId, "interface", def.id, allowed)),
      });
    }

    for (const source of (await this.deps.resolveDeps.mcpSources?.sources(ctx.tenantId)) ?? []) {
      const allowed = await lookup?.(source.namespace);
      if (lookup && !allowed) continue;
      infos.push({
        id: source.namespace,
        ...namespaceAliasFields(source.namespace),
        kind: "provider",
        label: source.label ?? source.name,
        description: `MCP server at ${new URL(source.url).host}`,
        icon: "plug",
        ...(await this.profileMetadata(ctx.tenantId, "provider", source.namespace, allowed)),
      });
    }

    for (const provider of providers) {
      if (this.isSource(provider)) continue;
      const allowed = await lookup?.(provider);
      if (lookup && !allowed) continue;
      const alias = findLlmAlias(this.deps.catalog, provider);
      const profileMeta = await this.profileMetadata(ctx.tenantId, "provider", provider, allowed);
      infos.push(
        alias
          ? {
              id: alias.id,
              ...namespaceAliasFields(alias.id),
              kind: "llm-alias",
              label: alias.label,
              description: `OpenAI-compatible chat completions via ${alias.label}`,
              defaultModel: alias.defaultModel,
              ...profileMeta,
            }
          : {
              id: provider,
              ...namespaceAliasFields(provider),
              kind: "provider",
              label: provider,
              description: "",
              ...profileMeta,
            },
      );
    }

    return infos;
  }
}
