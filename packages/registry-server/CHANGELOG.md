# @aprovan/registry-server

## 0.11.0

- `openConnections` accepts `hostImplementations` and extra `interfaces`, and
  `bind` connects them.
- The default catalog includes the `rules` contract.
- `@aprovan/registry-server/connections` manages connections for a host that
  signs people in itself. See `docs/connections.md`.
- `limits.charge` lets a host charge its own quota inside dispatch.
- `oauth.appFor` finds an OAuth app per tenant.
- `executor.maxResponseBytes` stops reading oversized provider responses.
- SQL storage can delete a tenant with `tenants.delete` and old audit rows
  with `audit.prune`.

## 0.10.0

- `server.oauth` and `/oauth/*` run OAuth sign-in with PKCE and single-use
  state. Configure apps with `oauth.clients` or `REGISTRY_OAUTH_*`.
- `server.mcpSources` and `/mcp-sources` connect remote MCP servers as
  `mcp/<name>` providers, with a token or with OAuth. Their tools are actions
  until an admin marks them read-only.
- Concurrent calls share one token refresh. A 401 from a provider triggers one
  renewal and retry. A rejected or missing refresh token now fails with
  `not_connected` (412).
- OAuth token requests reach public https addresses only.
- `CredentialService.revision` changes on every credential write.

## 0.9.1

- Tool search matches plurals and synonyms and ranks everyday operations first.

## 0.9.0

- Profile grants have an `access` level. `read` admits only `observation`
  operations. `POST /profiles/:id/grants` accepts `access`, and
  `ProfileService.grant` takes it as a fourth argument.
- `GET /tools`, `/tools/search`, `/tools/namespaces`, and
  `discovery.discover` return only what the caller may use. A namespace is
  listed when the caller holds a grant on any of its profiles.
- An empty `narrowedTo` allows no provider.
- Only admins can create or delete credentials over HTTP.
- SQL storage adds an `access` column to `profile_grants` on start. Existing
  grants keep full access.

### Migrating an embedded host

1. Replace `GrantStore.grantedProfileIds` with `grantedAccess` and
   `ProfileService.resolveGrantedProfileIds` with `resolveGrantedAccess`.
   Custom grant stores must store `access`.
2. Drop `resolveDeps` from `createMcpHandler` and `buildMcpServer`.
3. Creating a credential still grants its creator full access. To limit
   agents that act for that person, dispatch under another principal or
   change that grant.

## 0.8.0

- `GET /tools` and `/tools/search` filter by `property` and include Lean source with `lean=true`.
- The sandbox binds `aws/dynamodb` as `tools.aws.dynamodb` as well as `tools.awsDynamodb`.
- `compatDispatch` is replaced by `hostImplementations`, which supplies
  implementations for `compat.json` entries marked `"host": true`. Register
  each one with its `interface` and `provider` and either a `call` function or
  an adapter `module`.
- Without a default profile, resolution skips host entries this server lacks
  and entries whose availability probe fails. Remaining failures are
  `not_connected` or `unavailable`, and `GET /tools/namespaces` marks each
  unavailable implementation.
- `llm` runs every chat provider through `@utdk/llm/adapter`. An alias that is
  also a catalogue provider, such as `anthropic` or `gemini`, lists and
  dispatches its own operations. `createChatCompletion` still works on it.
- Streaming sessions are served on dispatch: `stt.open`, `stt.push`, and
  `stt.close` share a session owned by the caller.
- Adapters receive their declared binding options from the profile, and
  multi-field AWS and Datadog credentials work with their adapters.
- Every built-in contract is a dependency and loads from its own package, so
  installed copies register all ten.
- Interfaces are dispatched against every contract's conformance suite in CI.

### Migrating an embedded host

1. Replace `compatDispatch` in `server/workspace/src/registry-embed.ts` with a
   `hostImplementations` array naming each `interface` and `provider`. Move
   the native routes of `server/workspace/src/routes/tools.ts` onto the same
   mechanism. Give `vcs` its own `tools` if it serves the commit store.
2. Register `bashkit`, `machine`, and the `local` speech provider as
   `{ interface, provider, module }`, and the other host entries as `call`.
3. Forward `loadedModule`, `binding`, `session`, `sessionOwner`, `signal`,
   and `hostParams` through `WorkspaceBackedExecutor` and
   `server/workspace/src/isolate.ts`. Code that calls the executor directly
   should pass `binding` and `sessionOwner`.
4. Bump `@utdk/common` together with the contracts, because older versions
   reject `"host": true`. Copy `host` in `server/workspace/src/interfaces.ts`.
5. Run the host-supplied implementations in `packages/native` through each `@utdk/<contract>/conformance` suite. In
   `packages/native/src/stt/__tests__/local-stt.test.ts`, replace
   `runSttConformance` with `sttConformance` and `sttSessionCall`.
6. Remove uses of the dropped planned entries: `harness`, `openai/assistants`,
   `assemblyai`, `bitbucket/vcs`, and `sentry/telemetry`. `agent` now uses
   `@utdk/agent/openai`.
7. Keep the `stt` session routes in
   `server/workspace/src/routes/sessions-streaming.ts` or adopt `stt.push` and
   `stt.close`. `llm` aliases in the embedded catalog now load
   `@utdk/llm/adapter`.

## 0.7.0

- Added the `fields` credential: named secrets injected as headers, query
  parameters, basic auth, or a base-URL path segment as the provider's auth
  description declares.
- Every credential payload accepts `hostParams`, and profiles accept
  `options.hostParams`. Both fill placeholders in the provider's base URL.
- An `api_key` without `headerName` uses the provider's single declared auth
  field. One with `headerName` is injected as before.
- A credentialed call to a provider that requires a tenant host parameter
  fails with `invalid_argument` when none is supplied.
- Provider default headers, such as `Notion-Version`, are sent on every call.
- Platform-OAuth and API-version metadata ship inside the package. The server
  no longer reads `data/registry.json` or `REGISTRY_JSON_PATH`.

### Migrating an embedded host

1. Accept `{ type: "fields", fields: Record<string, string> }` and optional
   `hostParams` in credential request schemas (`server/workspace/src/routes/credentials.ts`)
   and one-off credential bodies (`routes/tools.ts`, `routes/llm.ts`, `contract.ts`,
   `packages/registry-main`). A schema that drops unknown keys discards `hostParams`.
2. Allow `fields` for `workspace-token` in `server/workspace/src/credentials.ts`.
3. Forward `fields` credentials in `server/workspace/src/isolate.ts`, and pass
   `hostParams` through that adapter and `registry-embed.ts`.
4. Add `fields` to `CredentialType` label maps and credential forms in
   `packages/registry-ui`. Read field names, `hostParams`, and
   `requiredHostParams` from the provider manifest's `auth`.
5. Stored `bearer_token`, `api_key`, and OAuth credentials need no migration.
   Existing `jira`, `zendesk`, and `salesforce` credentials need a host
   parameter on the credential or profile before their next call.
6. Remove any deployment setting for `REGISTRY_JSON_PATH`.

## 0.6.0

- Every HTTP failure uses `ToolErrorResponse`: `{ error: { code, message,
  status, requestId?, upstream?, retryAfterMs? } }`. Provider 4xx responses
  keep their status, unknown operations are 404, and server rate limits set
  `Retry-After`. `ServiceError.error` holds the same shape. Stream and MCP
  failures carry it too.
- `options` on `POST /tools/{namespace}/{operation}`, MCP `call_tool`, the
  sandbox, and `server.dispatch` apply over profile options.
- Disconnecting an HTTP caller, the execution timeout, the sandbox deadline,
  and `signal` on `DispatchOptions` or `RunScriptOptions` abort the upstream
  request. `ServiceContext.signal` passes cancellation to native services.
- Generated providers run through their `ProviderDefinition`.
- Added the `cors` option and `REGISTRY_CORS_ORIGINS`.
- `createRegistryServer` gives `Dispatcher` the resource-grant store.
  Resource checks run on the effective arguments, read `resource`, `to`, or
  `url`, and honor `namespace.*` and `*` grants. `SandboxToolDeps.resourceGrants`
  is removed.
- A request whose `X-Registry-Tenant` differs from the resolved tenant is 403.
- JSON `DispatchResult`s may include `pagination`, sent as `meta.pagination`.
- Added `toToolError`, `toServiceError`, `resourceFromArgs`,
  `classifyExecutionError`, and `registryCors`.

### Migrating an embedded host

1. `SandboxRunOptions.dispatch` receives a fifth `SandboxCallContext`
   argument. Read `call.options` and remove any `__options` handling. Forward
   `call.signal` to cancel calls when the run ends.
2. `server.dispatch` accepts `options`, `signal`, and `resource`. Pass call
   options there instead of merging them into `args`. Explicit args win over
   options.
3. An `executorInstance` that overrides `execute` should forward `signal` and
   return `detail` so cancellation and structured errors reach the caller.
4. The embedded dispatcher now enforces `storage.resourceGrants`. Pass the
   same `resource` the host's own check used. The registry applies resource
   grants to observations as well, so either limit stored grants to actions or
   remove the host's duplicate check.
5. Missing user connections now leave dispatch as
   `ServiceError` with `error.code === "not_connected"` and status 412.
   Hosts that need their own context in `ServiceContext` should carry
   `signal` across.
6. HTTP clients of `router` read `body.error.message`.
7. A `TenantResolver` must return the tenant named in `X-Registry-Tenant`
   when that header is present.

## 0.5.0

- Discovery and MCP share one list of `ToolDescriptor`s. Generated providers
  are read from `manifest.json`, so connected providers list every operation.
- `GET /tools` and `GET /tools/search` return `ToolListResponse` and accept
  `namespace`, `limit` (default 100, max 1000), and `cursor`. Search ranks
  results and returns full descriptors. Providers without descriptors are
  omitted from `GET /tools` and remain on `GET /tools/namespaces`.
- `openai` now lists its full manifest. Other LLM aliases keep the chat tools.
- MCP lists the tenant's discovered tools, including native services, and no
  longer reads `UTDK_PROVIDERS`. `tool_name` is `{namespace}.{operation}`,
  such as `github.repos.get` in place of `github__repos_get`.
- Removed `ToolEntry`, `resetMcpCatalog`, `setMcpCatalogForTesting`, and
  `NativeServiceRegistry.toolEntries`. Added `CoreServiceTool`,
  `NativeServiceRegistry.toolDescriptors`, `McpToolSource`, the optional
  `McpDeps.discovery`, `DiscoveryService.page`, and
  `RegistryServer.discovery` / `Dispatcher.discovery`.

### Migrating an embedded host

`createMcpHandler({ dispatcher, resolveDeps })` keeps working. Update:

1. `CoreService.tools` entries are `Omit<ToolDescriptor, "namespace">`:
   drop `name`, add `summary`, `effect` (use `action` when unknown), and
   `inputSchema` (use `{ type: "object" }` when absent). `streaming` takes
   `StreamingMode` directly, so a boolean conversion is no longer needed.
2. Rename `<contract>ToolEntries` imports to `<contract>ToolDescriptors` and
   read `namespace` and `operation` instead of splitting `name`. `summary` is
   always present; `description` is optional.
3. A provider module's `tools` export and discovery now use this shape.
   Generated providers expose theirs through
   `(module.default as ProviderDefinition).manifest()`; use
   `isProviderDefinition` from `@utdk/protocol` to check it, or read
   `server.discovery.discover(ctx)`.
4. Clients of `GET /tools` follow `nextCursor` until it is absent.
5. Tests that pinned an MCP catalog pass
   `discovery: { discover: async () => descriptors }` in `McpDeps`.

## 0.4.0

- Use `@utdk/protocol` for naming, namespace info, and the tool-call wire
  format. Import `deriveGlobalAlias`, `namespaceAliasFields`, and
  `NamespaceInfo` from `@utdk/protocol`; they are no longer exported here.
- The sandbox binds the shared `globalAlias`, so `tools.synthetic_new` is now
  `tools.syntheticNew`, and `synthetic.new` lists `syntheticNew` on
  `GET /tools/namespaces`.
- `POST /tools/{namespace}/{operation}` validates the body with
  `parseToolCallRequest` and returns `null` for an undefined result.

## 0.3.0

- Invoker-aware credential resolution (IW-9 F3 streams 1-2). Additive
  exports only: `CredentialLevel`, `effectiveLevel`, `defaultLevelForType`,
  `isCredentialLevel`, `credentialLevelValues`,
  `CredentialProvisionInput.level`, `CredentialInvoker`,
  `CredentialResolutionRequest`, `ResolvedCredential`,
  `CredentialNotConnectedError`, and
  `CredentialService.resolveForInvoker(tenantId, provider, invoker)`.
  `resolveById` widened to return `ResolvedCredential & { provider }`;
  `ResolvedProfile.credential` widened to `ResolvedCredential`.

## 0.2.11

- Add resource-grants storage (`ResourceGrantRow` / CRUD),
  `matchesResourcePattern`, and dispatch-time resource-pattern checks
  (IW-9 C stream 3). Additive exports only.

## 0.2.10

- Prior published line (availabilityProbe / Apple on-device chat catalog work).
