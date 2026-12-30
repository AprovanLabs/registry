/**
 * @aprovan/registry-server — the multi-tenant execution plane.
 *
 * Library-first: `createRegistryServer(options)` returns `{ router, dispatch,
 * runScript, stores, telemetry, close }`. The standalone entrypoint
 * (`./standalone`) and the `aprovan/registry` Docker image are thin wrappers
 * over this same constructor.
 */

// The constructor
export { createRegistryServer } from "./server.js";

// MCP surface
export {
  buildMcpServer,
  createMcpHandler,
  type McpDeps,
  type McpToolSource,
} from "./mcp/server.js";
export {
  createSandboxMcpExtensions,
  withSandboxTool,
  SANDBOX_TOOL_NAME,
  type SandboxToolDeps,
} from "./mcp/sandbox-tool.js";
export {
  createSchemaLookupMcpExtensions,
  withSchemaLookupTool,
  SCHEMA_LOOKUP_TOOL_NAME,
  type SchemaLookupToolDeps,
} from "./mcp/schema-lookup-tool.js";

// Core contexts + construction contract
export type {
  CallContext,
  TelemetrySource,
  RegistryServerOptions,
  RegistryServer,
  DispatchResult,
  RunScriptOptions,
  McpExtensions,
  McpExtensionTool,
} from "./config/types.js";
export { optionsFromEnv, type StandaloneConfig } from "./config/env.js";
export { wirePlatformOAuthAtStartup } from "./config/platform-oauth.js";

// Service kernel (the contract product services import from the package)
export {
  ServiceError,
  type ServiceErrorDetails,
  NativeServiceRegistry,
  type ServiceContext,
  type CoreService,
  type CoreServiceMeta,
  type CoreServiceTool,
} from "./kernel/index.js";

// Storage
export * from "./storage/index.js";

// Catalog
export {
  findInterface,
  findLlmAlias,
  type InterfaceCatalog,
  type InterfaceDef,
  type InterfaceCompat,
  type LlmAlias,
} from "./catalog/types.js";
export { defaultCatalog, defaultLlmAliases, LLM_ADAPTER_MODULE, LLM_ADAPTER_SPECIFIER } from "./catalog/default.js";
export {
  compatUnavailability,
  HostImplementations,
  type HostCallBinding,
  type HostImplementation,
} from "./catalog/host.js";
export { BUILTIN_CONTRACTS, builtinContractDescriptors } from "./catalog/contracts.js";
export {
  assertProbeAvailable,
  formatProbeRefusal,
  type AvailabilityProbeResult,
  type AvailabilityProbeRunner,
} from "./catalog/availability-probe.js";
export type { AvailabilityProbeId } from "@utdk/common/compat";
export { AVAILABILITY_PROBE_IDS, isAvailabilityProbeId } from "@utdk/common/compat";

// Tenancy
export { TenantService, DEFAULT_TENANT_ID } from "./tenancy/index.js";

// Auth
export { AuthError, type AuthAdapter, type Authn, type TenantResolver } from "./auth/types.js";
export {
  NoneAuthAdapter,
  OidcAuthAdapter,
  ApiKeyAuthAdapter,
  createAuthAdapter,
  mintApiKey,
  digestApiKey,
  API_KEY_PREFIX,
  type OidcConfig,
} from "./auth/adapters.js";

// Telemetry
export {
  RegistryTelemetry,
  type RegistryTelemetryOptions,
  type DispatchSpanRecord,
} from "./telemetry/index.js";

// Credentials
export {
  getCredentialCipher,
  resetCredentialCipher,
  KeystoreCipher,
  InMemoryKeyProvider,
  type CredentialCipher,
  type KeyProvider,
  type GetCredentialCipherOptions,
} from "./credentials/cipher.js";
export {
  OAuthExchangeError,
  createOAuthTokenCache,
  resetOAuthTokenCache,
  resolveToInjectable,
  exchangeAuthorizationCode,
  refreshAccessToken,
  clientCredentialsGrant,
  resolveOAuthClient,
  redactTenantCredentialPayload,
  prepareOAuthPayloadForStorage,
  setPlatformOAuthLookup,
  resetPlatformOAuthLookup,
  OAuthClientResolutionError,
  type OAuthClientResolution,
  type OAuthTokenCache,
  type OAuthTokenSet,
  type ResolveOAuthOptions,
  type PlatformOAuthLookup,
} from "./credentials/oauth.js";
export {
  PLATFORM_OAUTH_STORE_PREFIX,
  platformOAuthEnvKeys,
  unwrapPlatformOAuthSecret,
  wirePlatformOAuthSecrets,
  resetPlatformOAuthSecretStore,
  resetPlatformOAuthStartupLogs,
  getPlatformOAuthSecretStore,
  type PlatformSecretAccessAudit,
} from "./credentials/platform-secrets.js";
export {
  CredentialService,
  CredentialResolutionError,
  CredentialNotConnectedError,
  type CredentialInput,
  type CredentialInvoker,
  type CredentialResolutionRequest,
  type ResolvedCredential,
} from "./credentials/service.js";
export {
  effectiveLevel,
  defaultLevelForType,
  isCredentialLevel,
  credentialLevelValues,
} from "./credentials/types.js";
export type {
  CredentialLevel,
  CredentialPayload,
  InjectableCredential,
  BearerTokenPayload,
  ApiKeyPayload,
  FieldsPayload,
  OAuth2ClientPayload,
  OAuth2AuthCodePayload,
  OAuthClientOrigin,
} from "./credentials/types.js";

export {
  type OAuthConnectService,
  type OAuthAppConfig,
  type OAuthOptions,
  type OAuthProviderInfo,
  type OAuthStartInput,
  type OAuthStarted,
  type OAuthFinishInput,
  type OAuthFinished,
} from "./credentials/connect.js";

// Remote MCP servers
export {
  type McpSources,
  type AddedMcpSource,
  type McpSource,
  type McpSourceInfo,
  type McpSourceInput,
} from "./mcp-sources/service.js";
export { isMcpNamespace } from "./mcp-sources/tools.js";
export type { OutboundFetch, OutboundOptions, OutboundRequest } from "./net/outbound.js";

// Executor
export {
  ProviderExecutor,
  getRegistryProviders,
  isCatalogueProvider,
  resetCatalogueGuard,
  toClientFactoryName,
  classifyExecutionError,
  type ExecuteOptions,
  type ExecuteResult,
  type ProviderModule,
} from "./executor/index.js";

// Dispatch
export {
  Dispatcher,
  type DispatcherDeps,
  type DispatchOptions,
} from "./dispatch/index.js";
export {
  finalizeCallContext,
  assertResourceAccess,
  resourceGrantSubjects,
  resourceFromArgs,
  type NarrowingDeps,
  type ResourceAccessDeps,
} from "./dispatch/call-context.js";
export { matchesResourcePattern } from "./dispatch/resource-pattern.js";
export { toToolError, toServiceError } from "./dispatch/errors.js";
export {
  RateLimiter,
  RateLimitExceededError,
  platformPoolId,
  POOL_RATE_LIMIT_HIT_METRIC,
  TENANT_RATE_LIMIT_HIT_METRIC,
  PLATFORM_DEFAULT_RPS,
  PLATFORM_DEFAULT_BURST,
  PLATFORM_DEFAULT_BUDGET,
  PLATFORM_POOL_RPS,
  type RateLimitKey,
  type PoolPublishedLimits,
  type PlatformQuotaDefaults,
} from "./dispatch/limits.js";
export { asStreamBody, sseFromAsyncIterable, SSE_HEADERS, type StreamBody } from "./dispatch/stream.js";

// HTTP
export { buildRouter, type HttpDeps, type AuthConfigResponse } from "./http/router.js";
export { registryCors, type CorsOptions } from "./http/cors.js";
export { DiscoveryService, type DiscoveryDeps } from "./http/discovery.js";

// Sandbox
export {
  runScriptInSandbox,
  transformWorkflowModule,
  configureSandbox,
  type SandboxRunOptions,
  type SandboxCallContext,
  type SandboxConfig,
} from "./sandbox/quickjs.js";

// Profiles
export {
  ProfileService,
  type ProfileCreateInput,
  type ProfileUpdateInput,
} from "./profiles/service.js";
export {
  resolveProfile,
  type ResolvedProfile,
  type ResolveDeps,
  type ResolvedTarget,
} from "./profiles/resolve.js";
export type { ChargeHook, ChargedCall } from "./dispatch/index.js";
