# Registry web

The Registry catalog site, built with Astro and React. At build time it
reads `packages/utdk` and `packages/contracts` and emits static pages and the
catalog JSON under `/catalog/`.

## Layout

| Route | Content |
| --- | --- |
| `/` | Home page. `src/lib/home.ts` picks its examples from the catalog |
| `/docs/` | Site guides from `src/content/docs/` |
| `/apis/` | Categorized, searchable API list |
| `/apis/<provider>/` | API overview |
| `/apis/<provider>/docs/<page>/` | Provider docs rendered by `@utdk/docs` from `manifest.json` and `docs/content.json` |
| `/apis/<provider>/try/` | Try-it console with a form built from each descriptor in `/catalog/tools/<provider>.json` |
| `/account/` | Credentials, profiles, and admin settings (standalone mode), or a forward to the host (host mode) |
| `/interfaces/`, `/protocol/`, `/playground/` | Contracts, the protocol specification, and the script playground |

Provider names, categories, and card summaries live in `src/lib/categories.ts`.
`/providers/` and `/packages/<provider>` redirect older links to `/apis/`.
`/account/credentials/` and `/admin/permissions/` redirect to `/account/`.
In catalog mode every `/account`, `/admin`, and `/auth` page redirects to `/apis/`.
In host mode they lead to `/account/`, which forwards to the host and keeps `provider` and `return`.

Each API's verification status comes from `data/verification.json`. Providers
missing from that report show as not checked yet.

## Session modes

`PUBLIC_SESSION_MODE` chooses the mode at build time.

- **Standalone** talks to registry-server. Try-it, the playground, and the
  account area all use the `@utdk/remote` client from
  `src/lib/session/client.ts`. Credentials use the `fields` type and
  `hostParams` described by each provider manifest.
- **Host** hands sign-in, accounts, and calls to the service at
  `PUBLIC_HOST_URL`, which implements the
  [website host contract](../../docs/protocol.md#website-host). The engine in
  `src/lib/session/host.ts` asks `GET /session` once per page and reads
  connections from `GET /connections`. Calls carry only arguments and a
  profile, so try-it offers no one-time credentials or streaming. Public reads
  of providers without a connection run from the browser. When the host is
  unreachable or its answer is invalid, the engine reports `unavailable` and
  the site behaves as in catalog mode. The public site uses this mode.
- **Catalog** has no server and no sign-in. Try-it and the playground run
  allowlisted public reads straight from the browser
  (`src/lib/direct-dispatch.ts`) and say that other calls need a self-hosted
  server.

Each mode is one implementation of the `CatalogSession` contract in
`src/lib/session/types.ts`, chosen in `src/lib/session/use-session.ts`.
Components follow the session state. Static pages ask `offersSignIn()` in
`src/lib/session/index.ts` whether to include sign-in and account links, and
`buildsAccountPages()` whether the site has account pages of its own. Wrap
static content that depends on sign-in in `SessionOnly.astro`.
In `src/content/docs/`, text between `<!-- account -->`, `<!-- host -->`, or
`<!-- catalog -->` and an `<!-- end -->` line appears only in standalone,
host, or catalog mode. An `<!-- invite -->` block appears only in host builds
with `PUBLIC_HOST_INVITE_ONLY=1`.

## Brand icons

Provider icons are stored in `public/brand/<provider>.<svg|png|webp|ico>`, for
example `public/brand/google/drive.svg`. A provider without a file shows its
initials.

After adding a provider, run `pnpm icons:sync` and commit the new icon. The
script checks SVG Logos, then Simple Icons, then the provider's website. To
choose a specific icon, add the provider to `scripts/icon-sources.json` and run
`pnpm icons:sync <provider> --force`, or add a file to `public/brand/`.

## Catalog JSON

Every `/catalog/*.json` feed carries `schemaVersion`, set by `CATALOG_VERSION`
in `src/lib/catalog.ts`. Other apps read these feeds, so
keep existing fields and bump the version for any breaking change.

## Develop

```sh
pnpm dev
```

The site runs on `http://localhost:4321`. In dev it proxies calls to a registry
server at `http://localhost:4000` unless `PUBLIC_GATEWAY_URL` is set.

## Configuration

| Variable | Purpose |
| --- | --- |
| `PUBLIC_SESSION_MODE` | `standalone` (default) talks to a registry server; `host` uses a website host; `catalog` has no server or sign-in. Other values fail the build |
| `PUBLIC_HOST_URL` | Required in host mode. An https origin, or http on `localhost` or `127.0.0.1` |
| `PUBLIC_HOST_INVITE_ONLY` | `1` in host mode tells visitors that the host admits only invited accounts |
| `PUBLIC_GATEWAY_URL` | Base URL for tool and credential calls in standalone mode |
| `PUBLIC_SITE_URL`, `PUBLIC_BASE_PATH` | Site origin and base path |

`.github/workflows/registry-deploy.yml` redeploys the public site when the app,
its packages, the provider or contract catalog, or `data/verification.json` change.

Run `pnpm test` for the catalog and browsing checks. Build static output with `pnpm build`, or deploy
the public site with `pnpm publish:web --yes` from the repo root.

_Based on [utcp.io/registry](https://www.utcp.io/registry)_
