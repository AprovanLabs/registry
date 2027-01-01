# Interfaces and profiles

An interface is a capability with several implementations, such as `sql` or
`keyvalue`. Callers write against the interface. A profile chooses which
implementation runs and with which credential and options. The wire rules are
in the [protocol](protocol.md#contracts), and the code is in
[`resolve.ts`](../packages/registry-server/src/profiles/resolve.ts).

## Interfaces

Each interface is a contract package in [`packages/contracts`](../packages/contracts):
`agent`, `events`, `keyvalue`, `llm`, `rules`, `sandbox`, `sql`, `stt`, `telemetry`,
`vcs`, and `vfs`. A contract package holds:

- the argument and result types and the tool descriptors;
- `compat.json`, which lists the implementations, the per-call timeout, and
  the operations that receive option defaults;
- the adapters for its implementations;
- `@utdk/<contract>/conformance`, the cases every implementation passes.

A `compat` entry names a `provider` (also the key for its credential) and the
`module` that runs it. It may add `defaults` and a `baseUrl`. An entry marked
`"host": true` runs only when an embedding host supplies it through
`hostImplementations`. An embedding host can also supply its own catalog
through `options.catalog`. The connections API takes `hostImplementations`
too; see [connections](../packages/registry-server/docs/connections.md).

## Profiles

A profile is a named binding in one tenant. Create one with `POST /profiles`:

```json
{
  "name": "analytics",
  "target": { "kind": "interface", "interface": "sql" },
  "provider": "snowflake",
  "credentialId": "<credential id>",
  "options": { "account": "<account>", "database": "ANALYTICS" },
  "limits": { "rps": 5, "burst": 10 }
}
```

| Field | Meaning |
| --- | --- |
| `name` | Unique for this target. A call with no `profile` uses `default`. |
| `target` | An interface, or one provider: `{ "kind": "provider", "provider": "github" }`. |
| `provider` | The implementation, for interface targets. |
| `credentialId` | Optional pinned credential. A pinned credential that cannot be used fails the call. Without a pin the server selects the caller's credential for the provider. |
| `options` | Settings merged over the implementation's defaults. |
| `limits` | Optional `rps`, `burst`, and `budget` per rolling 24 hours. |

`GET /profiles`, `GET`, `PATCH`, and `DELETE /profiles/:id` manage profiles.
Callers select one with `"profile": "analytics"` in the call body or
`tools.sql.client("analytics")` in code.

Admins grant profiles to members with `POST /profiles/:id/grants` and
`{ "subject": { "kind": "user", "id": "<id>" } }`. The kind is `user`, `group`,
`app`, `workflow`, or `agent`.

An optional `"access"` in the same body is `read` or `all`. `read` admits only
operations whose effect is `observation`. A new grant without `access` gets
`all`, and posting again with `access` changes an existing grant. A caller
with several grants on one profile gets the widest. Creating a credential
grants its creator `all` on the `default` profile it creates. Only admins can
create or delete credentials.

## Resolution

1. Classify the namespace as an interface or a provider. Unknown namespaces
   fail with 404.
2. Look up the profile, using `default` when the call names none.
3. If it exists, check the caller's grant, validate the implementation, and
   resolve the credential. Then refuse an operation the grant's access does
   not cover. Admins, and every caller when auth is `none`, skip the grant
   check.
4. If a named profile is missing, fail with 404 and list the names that exist.
5. If `default` is missing and auth is on, fail with 403.
6. If `default` is missing and auth is `none`, fall back. An interface takes
   the first available credentialless implementation, then the first available
   one with a credential. A provider uses the caller's credential for it.

## Adding a contract

Add a package under `packages/contracts` with a `compat.json` and a
conformance suite, register it in
[`contracts.ts`](../packages/registry-server/src/catalog/contracts.ts), and add
fixtures to
[`contract-conformance.test.ts`](../packages/registry-server/tests/contract-conformance.test.ts).
That test fails when a contract or implementation has no coverage.

The original design note is in Git history:
`git show c5fcf56c1afe:docs/interfaces.md`.
