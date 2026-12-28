# @utdk/remote

## 0.2.0

- Use `@utdk/protocol` for the call body, call route, and result unwrapping.
- Import `deriveGlobalAlias`, `buildProviderAliasMap`, and `ProviderAliasMap`
  from `@utdk/protocol`; they are no longer exported here.
- `createGatewayTransport` rejects transport keys in call-site options and
  unwraps only the two-key `{ data, meta }` envelope.
- `TransportError.detail` classifies failures with a protocol error code.
