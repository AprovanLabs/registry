/**
 * @utdk/remote — vendor-neutral UTDK remote client.
 *
 * Namespace proxies, gateway transport, execution policy, pagination, and
 * specifier parsing. No DOM, no sandbox host, no `@aprovan/*` dependencies.
 *
 * Entry point: `createRegistryClient`.
 * Composition: `manifest → createRuntimeGlobals(deps, instrument(withPolicy(transport)))`.
 */

export {
  AliasResolutionError,
  DynamicToolsAccessError,
  RuntimeTimeoutError,
  TransportError,
  type ManifestPolicy,
  type RateLimitPolicy,
  type RetryPolicy,
  type RuntimeDependency,
  type RuntimeEvent,
  type RuntimeEventListener,
  type RuntimeManifest,
  type RuntimePolicy,
  type Transport,
  type TransportCallOptions,
} from "./types.js";

export {
  createNamespaceProxy,
  createRuntimeGlobals,
  createToolsGlobal,
  extractConfigurePin,
  ROOT_OPERATION,
  type NamespaceProxy,
  type ToolsGlobal,
} from "./proxy.js";

export {
  parseScriptDependencies,
  rewriteDefaultExport,
  scanToolsAccess,
  type ParsedScript,
  type ToolsAccessScan,
} from "./imports.js";

export { resolvePolicy, withPolicy, type PolicyHooks } from "./policy.js";

export {
  createRegistryClient,
  type RegistryClient,
  type RegistryClientOptions,
  type RegistryRequestInit,
  type RemotePaginateOptions,
} from "./client.js";

export {
  createRegistryTransport,
  instrument,
  type RegistryTransportOptions,
} from "./transport.js";

export { allPages, paginate, type PaginateOptions } from "./paginate.js";
