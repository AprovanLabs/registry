# Aprovan Registry

Registry turns third-party APIs into typed TypeScript SDKs (UTDK providers) and runs calls to those APIs on a user's behalf while keeping
credentials on the server.

It generates provider clients from OpenAPI specs, defines shared contracts for
swappable capabilities such as SQL and LLMs, executes tool calls with
credentials, grants, rate limits, and auditing, and publishes the catalog as a
website. Other projects consume these packages from npm or call a registry
server over HTTP or MCP.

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
| [`packages/utdk-e2e`](packages/utdk-e2e) | Offline conformance, reachability, and live API checks, and claim checks |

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

`/oauth` runs OAuth sign-in for providers that support it, and `/mcp-sources`
connects remote MCP servers as `mcp/<name>` providers.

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

## Development

```sh
pnpm check               # build, typecheck, test, verify, claims, package
pnpm check build test    # selected phases only
pnpm test                # all package tests
pnpm typecheck           # type-check every package
```

`pnpm check` ([`scripts/ci-check.sh`](scripts/ci-check.sh)) never spends money
or touches production. It ends with the commit it checked and any skipped
phases, which every pull request should report. CI runs the same script on
pull requests and pushes to `main`.

The claims phase needs Java and Lean. It is skipped without them; set
`INSTALL_LEAN=1` to install Lean.

`pnpm --filter @utdk/clients build:types` also emits declarations for every
provider client. See [`AGENTS.md`](AGENTS.md) for ownership and working rules.

## Shipping

`pnpm publish:npm` and `pnpm publish:web` are dry runs of a package release or
a website deploy. Add `--yes` from a clean `main` to release. GitHub Actions
also releases automatically on pushes to `main`. See
[Releases and deployment](docs/deployment.md).

## Running the server in production

Build and run the standalone server image:

```sh
docker build -f docker/registry.Dockerfile -t registry:dev .
docker run -p 4000:4000 -v registry-data:/data registry:dev
```

| Variable | Default | Purpose |
| --- | --- | --- |
| `REGISTRY_PORT` | `4000` | Listening port |
| `REGISTRY_AUTH` | `none` | `none`, `api-key`, or `oidc` (with `OIDC_ISSUER` and `OIDC_AUDIENCE`) |
| `REGISTRY_STORAGE_DRIVER` | `sqlite` | `sqlite`, `libsql`, or `dsql`; `REGISTRY_STORAGE_URL` sets the connection URL |
| `REGISTRY_DATA_DIR` | a hidden folder in your home directory | SQLite data directory (`/data` in the image) |
| `CREDENTIALS_CIPHER_SECRET` | off | Encrypts stored credentials (`CREDENTIALS_KMS_KEY_ID` uses KMS) |
| `REGISTRY_CORS_ORIGINS` | off | Browser origins allowed to call the server |
| `REGISTRY_OTLP_ENDPOINT` | off | OTLP endpoint for traces |

[`.env.example`](.env.example) lists more settings. Turn on authentication and
credential encryption before exposing a server to other people.

## Documentation

- [UTDK protocol](docs/protocol.md)
- [Interfaces and profiles](docs/interfaces.md)
- [Operation claims](docs/claims.md)
- [Releases and deployment](docs/deployment.md)
- [Tool response envelope decision](docs/adr/0001-tool-response-envelope.md)
- [Repository conventions decision](docs/decisions/0002-repository-conventions.md)
- [GraphQL-backed operations decision](docs/decisions/0003-graphql-backed-operations.md)
- [Grant access levels decision](docs/decisions/0004-grant-access-levels.md)
- [OAuth connect and remote MCP servers decision](docs/decisions/0005-oauth-connect-and-mcp-sources.md)
- [Catalog mode decision](docs/decisions/0006-catalog-mode.md)
- [Test credentials](docs/test-credentials.md)
- [Platform OAuth runbook](packages/registry-server/docs/platform-oauth-runbook.md)

Archived design notes for the earlier workspace platform: [platform](docs/platform.md),
[VCS and sessions](docs/vcs-and-sessions.md), [sandboxes](docs/sandboxes.md),
[telemetry and agents](docs/telemetry-and-agents.md),
[the agent interface](docs/agent-interface.md), and
[local mode](docs/local-mode.md).

## License

[MIT](LICENSE) © Aprovan Labs.

Generated provider clients under `packages/utdk/<provider>` are derived from each
vendor's own OpenAPI specification and carry that spec's license, declared in the
package's `package.json`. They are not covered by the MIT license above.
