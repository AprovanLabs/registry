# @utdk/e2e — provider verification

Checks that every catalog operation works and records the result in
[`data/verification.json`](../../data/verification.json). Every call goes
through an in-memory registry-server and its `Dispatcher`.

| Stage | What it proves | Runs |
| --- | --- | --- |
| Conformance | Each descriptor is valid, a synthesized request builds, the path is complete, the host is real, parameters and body encoding match the spec, and the operation dispatches through the gateway and MCP | `pnpm check` |
| Contracts | Each available contract implementation passes its conformance suite | `pnpm check` (through registry-server tests) and nightly |
| Claims | Re-checks [operation claims](../../docs/claims.md) with their Lean laws on a local PostgreSQL and DynamoDB Local | `pnpm check` |
| Reachability | An unauthenticated read reaches each provider's real host and gets 2xx, 400, 401, 403, or 429 | Nightly |
| Live | Read-only operations succeed and their responses match the output schema | Nightly |

## Running

Build the workspace first, then:

```bash
pnpm --filter @utdk/e2e verify [provider...]
pnpm --filter @utdk/e2e claims [--write]
pnpm --filter @utdk/e2e test:reachability [provider...]
pnpm --filter @utdk/e2e run doctor
pnpm --filter @utdk/e2e test:live [provider...]
pnpm --filter @utdk/e2e verify:all --write
```

`--out <file>` writes the merged report. `--write` updates
`data/verification.json`. Stages that are not run keep their recorded results.
After adding or renaming operations, refresh the committed report; unit tests
fail when it no longer matches the catalog.

## Credentials

```bash
pnpm --filter @utdk/e2e env:scaffold --env
pnpm --filter @utdk/e2e env:scaffold --from-ssm
```

`.env.example` lists the variables. When a credential file exists
(`UTDK_E2E_ENV_FILE`, `.env` here, or `.env.e2e` at the repo root), only that
file is read. Otherwise the declared variables come from the process
environment. `--from-ssm` reads SecureStrings from
`/aprovan/tst/registry/utdk/<VARIABLE>`.

Providers without credentials are skipped. GitHub still runs public reads
without one, and keyless public APIs such as `crossref` always run. Secret values and response contents are never logged or recorded.

## Live checks

`src/matrix.ts` is an allowlist of read-only, free operations. Chained checks
take their arguments from an earlier result, such as listing a resource and
then fetching the first one. A chained check is skipped when that fixture is
absent. POST operations need an explicit `readsWithPost` reason.

Calls to the gateway store the credential in memory and use the same
credential placement and host parameters as production calls.

## Report

`data/verification.json` has one entry per provider with `status`,
`conformance`, `reachability`, `live`, and an `operations` map of each
operation to `conformant`, `live-verified`, `live-failed`, or `failed`.
`contracts` records each implementation.

## Adding a provider

Add a plan to `src/matrix.ts`, and a reachability override in
`src/reachability.ts` when the default probe is unsuitable. Then regenerate
`.env.example` and refresh the report.
