# @aprovan/registry-server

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
