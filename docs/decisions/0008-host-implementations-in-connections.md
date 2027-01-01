# 0008. Host implementations in the connections API

- **Status**: accepted
- **Date**: 2027-01-01

## Context

The connections API dropped every `host` catalog entry. A host that runs its
own storage or code engine, such as an agent runtime, had to fall back to
`createRegistryServer` or call those services outside the Dispatcher.

## Decision

1. `openConnections` accepts `hostImplementations` and extra host entries in
   `interfaces`. Without them the catalog is unchanged.
2. `bind` connects a host implementation. It is idempotent and exempt from
   the policy meant for people's input. `add` cannot reach host entries.
3. Bound connections are ordinary profiles, so the Dispatcher enforces them.
4. `@utdk/rules` describes running pure, deterministic functions. Only hosts
   implement it.

## Consequences

- A host implementation serves every tenant and must scope state itself.
- Narrowing by `uses` works per provider, which several host entries share.
