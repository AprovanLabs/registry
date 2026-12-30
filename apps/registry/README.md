# Registry web

The Registry catalog site, built with Astro and React. At build time it
reads `packages/utdk` and `packages/contracts` and emits static pages and the
catalog JSON under `/catalog/`.

## Layout

| Route | Content |
| --- | --- |
| `/docs/` | Site guides from `src/content/docs/` |
| `/apis/` | Categorized, searchable API list |
| `/apis/<provider>/` | API overview |
| `/apis/<provider>/docs/<page>/` | Provider docs rendered by `@utdk/docs` from `manifest.json` and `docs/content.json` |
| `/apis/<provider>/try/` | Try-it console with a form built from each descriptor in `/catalog/tools/<provider>.json` |
| `/account/` | Credentials, profiles, and admin settings (standalone mode) |
| `/interfaces/`, `/protocol/`, `/playground/` | Contracts, the protocol specification, and the script playground |

Provider names, categories, and card summaries live in `src/lib/categories.ts`.
`/providers/` and `/packages/<provider>` redirect older links to `/apis/`.
`/account/credentials/` and `/admin/permissions/` redirect to `/account/`.
In catalog mode every `/account`, `/admin`, and `/auth` page redirects to `/apis/`.

Each API's verification status comes from `data/verification.json`. Providers
missing from that report show as not checked yet.

## Session modes

`PUBLIC_SESSION_MODE` chooses the mode at build time.

- **Standalone** talks to registry-server. Try-it, the playground, and the
  account area all use the `@utdk/remote` client from
  `src/lib/session/client.ts`. Credentials use the `fields` type and
  `hostParams` described by each provider manifest.
- **Catalog** has no server and no sign-in. Try-it and the playground run
  allowlisted public reads straight from the browser
  (`src/lib/direct-dispatch.ts`) and say that other calls need a self-hosted
  server. The public site uses this mode.

Each mode is one implementation of the `CatalogSession` contract in
`src/lib/session/types.ts`, chosen in `src/lib/session/use-session.ts`.
Components follow the session state. Static pages ask `offersSignIn()` in
`src/lib/session/index.ts` whether to include sign-in and account links.
In `src/content/docs/`, text between `<!-- account -->` or `<!-- catalog -->`
and `<!-- end -->` lines appears only with or without sign-in.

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
| `PUBLIC_SESSION_MODE` | `standalone` (default) talks to a registry server; `catalog` has no server or sign-in. Other values fail the build |
| `PUBLIC_GATEWAY_URL` | Base URL for tool and credential calls in standalone mode |
| `PUBLIC_SITE_URL`, `PUBLIC_BASE_PATH` | Site origin and base path |

`.github/workflows/registry-deploy.yml` redeploys the public site when the app,
its packages, the provider or contract catalog, or `data/verification.json` change.

Run `pnpm test` for the catalog and browsing checks. Build static output with `pnpm build`, or deploy
the public site with `pnpm publish:web --yes` from the repo root.

_Based on [utcp.io/registry](https://www.utcp.io/registry)_
