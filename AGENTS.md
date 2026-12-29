# AGENTS.md

## Check and publish

- `pnpm check` verifies a commit: build, typecheck, test, verify, claims, package. Run
  it on the commit you push. It strips cloud and publish credentials and never
  spends money. `.github/workflows/ci.yml` runs the same script.
- `pnpm check build test` runs only the named phases.
- Each PR description names the owner, the commit `pnpm check` ran on, and any
  skipped phases. `.check/summary.txt` has that summary.
- `pnpm publish:web` and `pnpm publish:npm` are dry runs. Add `--yes`, from a
  clean `main`, only when a maintainer asks.
- Live provider checks (`pnpm --filter @utdk/e2e test:reachability`,
  `test:live`) need a maintainer's approval.

## Layout

| Path | Contents |
| --- | --- |
| `apps/registry` | Static catalog website |
| `packages/protocol`, `packages/remote` | Protocol types and the reference client |
| `packages/utdk`, `packages/contracts` | Provider clients and shared contracts |
| `packages/registry-server`, `packages/mcp-core` | Execution server and MCP tools |
| `packages/bundler`, `packages/docs`, `packages/utdk-e2e` | Generation, documentation, verification |
| `data/` | Provider sources and recorded verification |
| `docs/` | Specs, runbooks, and `decisions/` |

`.env.example` lists the
server configuration. `README.md` explains how to run everything.

## Ownership and boundaries

The core maintainers own this repository, the UTDK call shape
`(namespace, operation, args)`, and its package names. Other teams propose
changes through a PR.

Registry owns third-party tools: their operations, documentation, evidence,
and credentialed calls. Hosts that embed or call it own identity, machines,
scheduling, agent loops, and product features. Host-specific behavior belongs
behind `hostImplementations` or another injection point of
`createRegistryServer`. The server must keep working standalone.

## Working rules

- Keep the core small and the primitives clear. Extend an existing path before
  adding a second one.
- Every tool call goes through the one `Dispatcher`, which applies profile
  grants, resource grants (`assertResourceAccess`), limits, and credentials.
  Never add a bypass or a second gate.
- Describe operation behavior only as far as its tests and documentation go.
  See `docs/claims.md`.
- Delete replaced code in the same change.
- `docs/protocol.md` defines the wire protocol. Change it with the code.
- Record lasting decisions in `docs/decisions/`. Design notes marked archived in `docs/` are history.
- Show product changes with a screenshot or other evidence.

## Setup notes

- Use pnpm through `corepack enable`; `package.json` pins the version. Node
  22.12 or later.
- Run `pnpm build` before running the server or website directly.
- The server runs with SQLite and no auth on port 4000 (`/healthz`, `/mcp`).
- `pnpm --filter <package> test` runs one package's tests.
- `pnpm lint` has pre-existing errors in generated clients and is not part of
  `pnpm check`. Docker is optional.
