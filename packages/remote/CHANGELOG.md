# @utdk/remote

## 0.3.0

- `createToolsGlobal` and `parseScriptDependencies` accept nested paths such as `tools.aws.dynamodb`.
- Added `createRegistryClient`, the reference client for registry-server, with
  calls, streams, discovery, and descriptor-driven pagination.
- `registry.request(path, { method, body })` calls management routes, such as
  `/credentials`, with the same authentication and structured errors.
- `createGatewayTransport` is replaced by `createRegistryTransport`.
  `getToken` is now `token` and `getWorkspaceId` is now `tenant`, sent as
  `X-Registry-Tenant`. Hosts that use other header names set `authHeader` and
  `tenantHeader`.
- `TransportError` exposes `error`, `code`, and `status`. `detail` is removed.
- `withPolicy` retries only observations with a retryable error code. It learns
  the effect from `TransportCallOptions.effect` or `PolicyHooks.effectOf`, and
  aborts the request on timeout or cancellation.
- `paginate` accepts a descriptor or `PaginationHint` as `pagination`.

## 0.2.0

- Use `@utdk/protocol` for the call body, call route, and result unwrapping.
- Import `deriveGlobalAlias`, `buildProviderAliasMap`, and `ProviderAliasMap`
  from `@utdk/protocol`; they are no longer exported here.
- `createGatewayTransport` rejects transport keys in call-site options and
  unwraps only the two-key `{ data, meta }` envelope.
- `TransportError.detail` classifies failures with a protocol error code.
