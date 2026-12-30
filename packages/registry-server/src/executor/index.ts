/**
 * ProviderExecutor — the in-process provider executor (tech-plan D5;
 * decision 1 final):
 *
 * - Provider modules load on first use via dynamic import and live in an LRU
 *   cache keyed by IMPORT SPECIFIER (`@utdk/clients/<p>` or the explicit
 *   `moduleSpecifier`) — first-party modules and catalogue providers must
 *   not collide. Cap configurable (default 20).
 * - Client objects are constructed per call with the call's injected
 *   credential and baseUrl, and are NEVER cached — a shared client cache is a
 *   cross-tenant credential hazard.
 * - The catalogue guard refuses unknown namespaces before the module loader.
 * - Knows nothing about tenants or profiles.
 */

import { withResponseCap } from "./response-cap.js";
import { createRequire } from "node:module";
import {
  carriedToolError,
  isProviderDefinition,
  ToolCallError,
  toolError,
  upstreamToolError,
  type AdapterDeclaration,
  type HostParams,
  type ProviderAuth,
  type ProviderDefinition,
  type ResponsePagination,
  type ToolDescriptor,
  type ToolError,
} from "@utdk/protocol";
import type { StreamingSessionDriver } from "@utdk/common/streaming";
import { placeCredential } from "../credentials/inject.js";
import { AdapterSessions } from "./sessions.js";
import type { InjectableCredential } from "../credentials/types.js";

// ---------------------------------------------------------------------------
// Contract (normative — tech-plan "Executor contract")
// ---------------------------------------------------------------------------

export interface ExecuteOptions {
  /** Decides the client factory name (createGithubClient). */
  provider: string;
  /** Import specifier when not @utdk/clients/<provider> (first-party). */
  module?: string;
  /** An already-loaded module, such as one a host supplies. */
  loadedModule?: ProviderModule;
  /** Profile options. Adapters read the ones they declare in `adapter.bindingOptions`. */
  binding?: Record<string, unknown>;
  /** Dot path. */
  operation: string;
  args: Record<string, unknown>;
  /** bearer_token | api_key | fields ONLY (OAuth pre-resolved). */
  credentials?: InjectableCredential;
  /** Host parameters from the profile. The credential's own take precedence. */
  hostParams?: HostParams;
  baseUrl?: string;
  /** default 30_000 */
  timeout?: number;
  /** Aborting it cancels the upstream request. */
  signal?: AbortSignal;
  /**
   * Serves an adapter client that streams sessions (`open`, `push`, `close`).
   * Without it, sessions are scoped to this executor alone.
   */
  sessionOwner?: string;
  /** Treat this call as a session operation even if the module declares no descriptors. */
  session?: boolean;
}

/** Whether a descriptor list opens streaming sessions. */
export function isSessionAdapter(tools: unknown): boolean {
  return Array.isArray(tools) && tools.some((tool: ToolDescriptor) => tool?.streaming === "session" && tool.operation === "open");
}

export interface ExecuteResult {
  success: boolean;
  data?: unknown;
  error?: string;
  /** The failure in the protocol's shape. */
  detail?: ToolError;
  pagination?: ResponsePagination;
  durationMs: number;
}

const refusal = (code: ToolError["code"], message: string): ToolCallError =>
  new ToolCallError(toolError(code, message));

/** Classify whatever a provider module threw. */
export function classifyExecutionError(err: unknown): ToolError {
  const carried = carriedToolError(err);
  if (carried) return carried;
  const message = err instanceof Error ? err.message : String(err);
  const status = (err as { status?: unknown } | null)?.status;
  if (typeof status === "number" && status >= 400 && status < 600) {
    return upstreamToolError(status, message);
  }
  if (err instanceof TypeError && err.message === "fetch failed") {
    const cause = err.cause instanceof Error ? `: ${err.cause.message}` : "";
    return toolError("unavailable", `Provider request failed${cause}`);
  }
  return toolError("upstream_error", message);
}

export interface ProviderModule {
  [key: string]: unknown;
}

// ---------------------------------------------------------------------------
// Catalogue guard
// ---------------------------------------------------------------------------

const _require = createRequire(import.meta.url);

interface RegistryJson {
  providers?: Record<string, unknown>;
}

let catalogueProviders: Set<string> | undefined;

/**
 * Provider ids in the utdk catalogue. Empty when the registry manifest is
 * unresolvable (utdk not built, as in unit tests) — the guard then stands
 * down rather than rejecting everything.
 */
export function getRegistryProviders(): string[] {
  try {
    const reg = _require("@utdk/clients/registry.json") as RegistryJson;
    return Object.keys(reg.providers ?? {});
  } catch {
    return [];
  }
}

export function isCatalogueProvider(provider: string): boolean {
  catalogueProviders ??= new Set(getRegistryProviders());
  return catalogueProviders.size === 0 || catalogueProviders.has(provider);
}

/** Tests: force the guard to re-read the manifest. */
export function resetCatalogueGuard(): void {
  catalogueProviders = undefined;
}

function assertCatalogueProvider(provider: string): void {
  if (isCatalogueProvider(provider)) return;
  throw refusal(
    "not_found",
    `Unknown tool namespace "${provider}": not a provider in the UTDK catalogue, ` +
      `and not a native service or interface this server recognizes.`,
  );
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const manifestAuth = new WeakMap<ProviderDefinition, Promise<ProviderAuth | undefined>>();

function authOf(definition: ProviderDefinition): Promise<ProviderAuth | undefined> {
  if (Object.hasOwn(definition, "auth")) return Promise.resolve(definition.auth);
  let pending = manifestAuth.get(definition);
  if (!pending) {
    pending = definition.manifest().then((manifest) => manifest.auth);
    manifestAuth.set(definition, pending);
    pending.catch(() => manifestAuth.delete(definition));
  }
  return pending;
}

/** "google/books" → "createGoogleBooksClient" (split on -, _, /, .). */
export function toClientFactoryName(provider: string): string {
  const pascalCase = provider
    .split(/[-_/.]/)
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1).toLowerCase())
    .join("");
  return `create${pascalCase}Client`;
}

// ---------------------------------------------------------------------------
// Executor
// ---------------------------------------------------------------------------

const DEFAULT_CACHE_SIZE = 20;
const DEFAULT_TIMEOUT_MS = 30_000;

export class ProviderExecutor {
  /** LRU keyed by import specifier; Map insertion order tracks recency. */
  private readonly cache = new Map<string, ProviderModule>();
  private readonly maxSize: number;
  private readonly sessions = new AdapterSessions();

  /** Ends every open adapter session. */
  closeSessions(): Promise<void> {
    return this.sessions.closeAll();
  }

  private readonly maxResponseBytes: number | undefined;

  constructor(options: { cacheSize?: number; maxResponseBytes?: number } = {}) {
    this.maxResponseBytes = options.maxResponseBytes;
    this.maxSize =
      options.cacheSize && options.cacheSize > 0 ? options.cacheSize : DEFAULT_CACHE_SIZE;
  }

  /** The cache key for a load: the exact import specifier. */
  static specifierFor(provider: string, moduleSpecifier?: string): string {
    return moduleSpecifier ?? `@utdk/clients/${provider}`;
  }

  async getModule(provider: string, moduleSpecifier?: string): Promise<ProviderModule> {
    const specifier = ProviderExecutor.specifierFor(provider, moduleSpecifier);
    const cached = this.cache.get(specifier);
    if (cached) {
      // Move to most-recently-used position.
      this.cache.delete(specifier);
      this.cache.set(specifier, cached);
      return cached;
    }
    // Two import forms, one cache. The template-literal form keeps the
    // 49-provider catalogue out of every consumer's type graph.
    if (!moduleSpecifier) assertCatalogueProvider(provider);
    const mod = moduleSpecifier
      ? ((await import(/* @vite-ignore */ moduleSpecifier)) as ProviderModule)
      : ((await import(`@utdk/clients/${provider}`)) as ProviderModule);
    this.put(specifier, mod);
    return mod;
  }

  private put(specifier: string, mod: ProviderModule): void {
    this.cache.delete(specifier);
    this.cache.set(specifier, mod);
    while (this.cache.size > this.maxSize) {
      const oldest = this.cache.keys().next().value;
      if (oldest === undefined) break;
      this.cache.delete(oldest);
    }
  }

  /** Test seam: inject a module without the real dynamic import. */
  setModuleForTesting(specifier: string, mod: ProviderModule): void {
    this.put(specifier, mod);
  }

  isCached(specifier: string): boolean {
    return this.cache.has(specifier);
  }

  reset(): void {
    this.cache.clear();
  }

  async execute(options: ExecuteOptions): Promise<ExecuteResult> {
    const start = Date.now();
    const timeoutMs = options.timeout ?? DEFAULT_TIMEOUT_MS;
    const label = `${options.provider}.${options.operation}`;
    const controller = new AbortController();
    let pagination: ResponsePagination | undefined;

    const run = async (): Promise<unknown> => {
      let mod: ProviderModule;
      try {
        mod = options.loadedModule ?? (await this.getModule(options.provider, options.module));
      } catch (err) {
        if (carriedToolError(err)) throw err;
        throw refusal("unavailable", err instanceof Error ? err.message : String(err));
      }
      controller.signal.throwIfAborted();

      // The client is per-call, never cached, so credentials stay isolated.
      const transport = {
        ...(options.hostParams ? { profileHostParams: options.hostParams } : {}),
        ...(options.baseUrl ? { baseUrl: options.baseUrl } : {}),
      };
      const base = options.baseUrl ? { baseUrl: options.baseUrl } : {};

      const definition = mod["default"];
      if (isProviderDefinition(definition)) {
        const auth =
          options.credentials || options.hostParams ? await authOf(definition) : undefined;
        const placement = placeCredential(options.provider, auth, options.credentials, transport);
        const client = await definition.createClient({ ...placement, ...base });
        controller.signal.throwIfAborted();
        return client.call(options.operation, options.args, {
          signal: controller.signal,
          onPagination: (value) => {
            pagination = value;
          },
        });
      }

      // Hand-written adapters expose a named client factory.
      const factoryName = toClientFactoryName(options.provider);
      const factory = mod[factoryName] as
        | ((opts?: { headers?: Record<string, string>; baseUrl?: string; signal?: AbortSignal }) => Promise<unknown>)
        | undefined;
      if (typeof factory !== "function") {
        throw refusal("unavailable", `Provider "${options.provider}" does not export "${factoryName}"`);
      }

      const adapter = (mod["adapter"] ?? {}) as AdapterDeclaration;
      let credential = options.credentials;
      if (credential?.type === "fields" && adapter.secretFromFields) {
        const secret = adapter.secretFromFields(credential.fields);
        if (secret !== undefined) {
          credential = {
            type: "bearer_token",
            token: secret,
            ...(credential.hostParams ? { hostParams: credential.hostParams } : {}),
          };
        }
      }
      const placement = placeCredential(options.provider, undefined, credential, {
        ...transport,
        adapter: true,
      });
      const binding: Record<string, unknown> = {};
      for (const key of adapter.bindingOptions ?? []) {
        const value = options.binding && Object.hasOwn(options.binding, key) ? options.binding[key] : undefined;
        if (value !== undefined) binding[key] = value;
      }
      const derived =
        !options.baseUrl && placement.hostParams ? adapter.baseUrlFromHostParams?.(placement.hostParams) : undefined;
      const sessionOwner = options.sessionOwner ?? "executor";
      const session = options.session ?? isSessionAdapter(mod["tools"]);
      if (session && (options.operation === "push" || options.operation === "close")) {
        return this.sessions.call(sessionOwner, options.operation, options.args);
      }
      const client = (await factory({
        ...binding,
        ...placement,
        ...(derived ? { baseUrl: derived } : base),
        signal: controller.signal,
      })) as Record<string, unknown>;

      if (session && options.operation === "open" && typeof client["openSession"] === "function") {
        return this.sessions.open(sessionOwner, client as unknown as StreamingSessionDriver, options.args);
      }

      const clientKeys = Object.keys(client);
      const parts = options.operation.split(".");
      let current: unknown = client;
      let owner: unknown = client;
      for (let i = 0; i < parts.length; i++) {
        const part = parts[i]!;
        owner = current;
        if (current == null || typeof current !== "object") {
          const resolvedPath = parts.slice(0, i).join(".");
          throw refusal(
            "not_found",
            `Operation path "${options.operation}" not found on provider "${options.provider}": ` +
              `"${part}" is not accessible after "${resolvedPath || "(root)"}". ` +
              `Available keys at root: [${clientKeys.slice(0, 10).join(", ")}${clientKeys.length > 10 ? "..." : ""}]`,
          );
        }
        // Only the client's own members are operations.
        current =
          part in Object.prototype && !Object.prototype.hasOwnProperty.call(current, part)
            ? undefined
            : (current as Record<string, unknown>)[part];
      }
      if (typeof current !== "function") {
        throw refusal(
          "not_found",
          `Operation "${options.operation}" is not a function on provider "${options.provider}"`,
        );
      }

      controller.signal.throwIfAborted();
      return (current as (...args: unknown[]) => Promise<unknown>).call(owner, options.args);
    };

    const cancel = (): void => controller.abort(refusal("cancelled", `${label} was cancelled`));
    // Modules that ignore the signal still release the caller promptly.
    const stopped = new Promise<never>((_, reject) => {
      controller.signal.addEventListener("abort", () => reject(controller.signal.reason), { once: true });
    });
    const timer = setTimeout(
      () => controller.abort(refusal("timeout", `${label} timed out after ${timeoutMs}ms`)),
      timeoutMs,
    );
    if (options.signal?.aborted) cancel();
    else options.signal?.addEventListener("abort", cancel, { once: true });

    try {
      if (controller.signal.aborted) await stopped;
      const limit = this.maxResponseBytes;
      const data = await Promise.race([
        stopped,
        withResponseCap(
          limit,
          () => {
            const error = new ToolCallError(
              toolError("invalid_argument", `${label} returned more than ${Math.floor(limit! / 1000)} KB. Ask for less, such as a smaller page.`, { status: 413 }),
            );
            controller.abort(error);
            return error;
          },
          run,
        ),
      ]);
      // A stream stays linked to the caller's signal, so it can still be cancelled.
      const streaming =
        data instanceof Response ||
        data instanceof ReadableStream ||
        (typeof data === "object" && data !== null && Symbol.asyncIterator in data);
      if (!streaming) options.signal?.removeEventListener("abort", cancel);
      return {
        success: true,
        data,
        ...(pagination ? { pagination } : {}),
        durationMs: Date.now() - start,
      };
    } catch (err) {
      options.signal?.removeEventListener("abort", cancel);
      const detail = classifyExecutionError(controller.signal.aborted ? controller.signal.reason : err);
      return { success: false, error: detail.message, detail, durationMs: Date.now() - start };
    } finally {
      clearTimeout(timer);
    }
  }
}
