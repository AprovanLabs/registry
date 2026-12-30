# 0007. Connections for embedding hosts

- **Status**: accepted
- **Date**: 2026-12-30

## Context

Hosts that sign people in themselves each rebuilt the same layer over
`createRegistryServer`: forms from manifests, creating a credential, profile,
and grant together, removing secrets from results, and serving MCP within a
caller's grants.

## Decision

1. `@aprovan/registry-server/connections` provides that layer. The host
   authenticates people and names the tenant. Registry knows nothing about
   sessions or identity providers.
2. The host supplies one `HostAdapter` for policy: offered providers, limits,
   quotas, and OAuth apps. Defaults are strict.
3. Calls always run as members. The quota hook runs inside the Dispatcher, so
   HTTP, embedded, and MCP calls pass the same checks.
4. The API ships as a subpath of `registry-server`.

## Consequences

- The low-level embedding API and the standalone server are unchanged.
- Product concerns such as accounts, tokens, and billing stay in the host.
