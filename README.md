# Aprovan Registry

Registry turns third-party APIs into typed TypeScript SDKs (UTDK providers) and runs calls to those APIs on a user's behalf while keeping
credentials on the server.

It generates provider clients from OpenAPI specs, defines shared contracts for
swappable capabilities such as SQL and LLMs, executes tool calls with
credentials, grants, rate limits, and auditing, and publishes the catalog as a
website. The product repo consumes these packages from npm.

## Modules

| Path | Role |
| --- | --- |
| [`apps/registry`](apps/registry) | Catalog website with provider docs, a try-it console, and a script playground |
| [`packages/registry-server`](packages/registry-server) | Multi-tenant execution server, embeddable or standalone |
| [`packages/utdk`](packages/utdk) | Provider clients, one subpath per provider (`@utdk/clients/github`) |
| [`packages/utdk/common`](packages/utdk/common) | Shared auth, retry, pagination, streaming, telemetry, and compat utilities |
| [`packages/contracts`](packages/contracts) | Vendor-neutral contracts for capabilities with several implementations |
| [`packages/protocol`](packages/protocol) | Dependency-free definitions of the UTDK tool-calling protocol |
| [`packages/remote`](packages/remote) | Client for calling tools through a gateway |
| [`packages/mcp-core`](packages/mcp-core) | Search and meta-tools behind the server's MCP endpoint |
| [`packages/bundler`](packages/bundler) | Generates provider clients and docs from API specs |
| [`packages/docs`](packages/docs) | Validates and renders provider documentation from descriptor manifests |
| [`packages/utdk-e2e`](packages/utdk-e2e) | Provider integrity checks and live API probes |

The published packages are `@utdk/protocol`, `@utdk/clients`, `@utdk/common`, the `@utdk/<contract>`
packages, `@utdk/remote`, `@utdk/mcp-core`, and registry-server.

## Getting started

Requires Node.js 22.12 or later and pnpm 9.

```sh
corepack enable
pnpm install
pnpm build
```

Start the registry server on `http://localhost:4000`. By default it stores data
in SQLite under your home directory and runs without authentication:

```sh
pnpm -C packages/registry-server start
```

Start the catalog website on `http://localhost:4321`:

```sh
pnpm -C apps/registry dev
```

## Using the registry

Store a credential and call an operation through the server:

```sh
curl -X POST http://localhost:4000/credentials \
  -H 'content-type: application/json' \
  -d '{"provider":"github","label":"GitHub","payload":{"type":"bearer_token","token":"<token>"}}'

curl -X POST http://localhost:4000/tools/github/repos.get \
  -H 'content-type: application/json' \
  -d '{"args":{"owner":"octocat","repo":"hello-world"}}'
```

Providers that need basic auth or several keys take a `fields` credential, such
as `{ "type": "fields", "fields": { "username": "…", "password": "…" } }`, and
any credential can carry `hostParams` for tenant-specific hosts.

The server also exposes `/tools/namespaces`, `/tools/search`, `/profiles`,
`/api-keys`, `/audit`, and a streamable-HTTP MCP endpoint at `/mcp`. `GET /tools`
lists the tools of connected providers, and MCP exposes that same list.

The call format, result envelope, errors, and `tools.<alias>` naming are
specified in the [UTDK protocol](docs/protocol.md).

The same calls are available from TypeScript through `@utdk/remote`:

```ts
import { createRegistryClient } from "@utdk/remote";

const registry = createRegistryClient({ baseUrl: "http://localhost:4000" });
const repo = await registry.call("github", "repos.get", {
  owner: "octocat",
  repo: "hello-world",
});
```

To call a provider directly with your own credentials, use its generated client:

```ts
import { createGithubClient } from "@utdk/clients/github";

const github = await createGithubClient({
  headers: { authorization: "Bearer <token>" },
});
const repo = await github.repos.get({ owner: "octocat", repo: "hello-world" });
```

## Generating a provider

Only APIs on the curated allowlist in [`data/registry.json`](data/registry.json)
can be generated. See the [bundler README](packages/bundler/README.md) for the
quality gate and the docs pipeline.

```sh
pnpm catalog:generate            # every allowlisted API not shipped yet
pnpm catalog:refresh github      # refetch and rebuild when the source changed
pnpm catalog:status              # counts by category
```

Update provider documentation with a CLI agent:

```sh
UTDK_DOCS_AGENT='<agent command using {promptFile}>' pnpm docs:update github
pnpm docs:check
```

## Running in production

Build the standalone server image. Pushes to `main` also publish it through
[`.github/workflows/registry-image.yml`](.github/workflows/registry-image.yml).

```sh
docker build -f docker/registry.Dockerfile -t registry:dev .
docker run -p 4000:4000 -v registry-data:/data registry:dev
```

| Variable | Default | Purpose |
| --- | --- | --- |
| `REGISTRY_PORT` | `4000` | Listening port |
| `REGISTRY_AUTH` | `none` | `none`, `api-key`, or `oidc` (with `OIDC_ISSUER` and `OIDC_AUDIENCE`) |
| `REGISTRY_STORAGE_DRIVER` | `sqlite` | `sqlite`, `libsql`, or `dsql`; `REGISTRY_STORAGE_URL` sets the connection URL |
| `REGISTRY_DATA_DIR` | see `packages/registry-server/src/config/env.ts` | SQLite data directory (`/data` in the image) |
| `REGISTRY_OTLP_ENDPOINT` | off | OTLP endpoint for traces |

## Development

```sh
pnpm test        # all package tests
pnpm typecheck   # type-check every package
```

`pnpm --filter @utdk/clients build:types` also emits declarations for every
provider client. CI runs the build, typecheck, tests, and a check of the
published package contents on each pull request. Pushing a new package version
to `main` publishes it to npm.

## Documentation

- [UTDK protocol](docs/protocol.md)
- [Interfaces and profiles](docs/interfaces.md)
- [Tool response envelope](docs/adr/0001-tool-response-envelope.md)
- [Test credentials](docs/test-credentials.md)
- [Platform OAuth runbook](packages/registry-server/docs/platform-oauth-runbook.md)

Design notes for the workspace platform that consumes these packages:

- [Platform overview](docs/platform.md)
- [VCS and chat sessions](docs/vcs-and-sessions.md)
- [Sandboxes](docs/sandboxes.md)
- [Telemetry and agents](docs/telemetry-and-agents.md)
- [The agent interface](docs/agent-interface.md)
- [Local mode](docs/local-mode.md)
- [Deployment](docs/deployment.md)

## License

[MIT](LICENSE) © Aprovan Labs.

Generated provider clients under `packages/utdk/<provider>` are derived from each
vendor's own OpenAPI specification and carry that spec's license, declared in the
package's `package.json`. They are not covered by the MIT license above.
