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
| `/apis/<provider>/try/` | Try-it console, which loads operations from `/catalog/p/<provider>.json` |
| `/interfaces/`, `/protocol/`, `/playground/` | Contracts, the protocol specification, and the script playground |

Provider names, categories, and card summaries live in `src/lib/categories.ts`.
`/providers/` and `/packages/<provider>` redirect older links to `/apis/`.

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
in `src/lib/catalog.ts`. The workspace app and gateway read these feeds, so
keep existing fields and bump the version for any breaking change.

## Develop

```sh
pnpm dev
```

The site runs on `http://localhost:4321`. In dev it calls a registry server at
`http://localhost:4000` unless `PUBLIC_GATEWAY_URL` is set.

## Configuration

| Variable | Purpose |
| --- | --- |
| `PUBLIC_GATEWAY_URL` | Base URL for tool and credential calls |
| `PUBLIC_SESSION_MODE` | `standalone` (default) talks to a registry server; `hosted` uses Cognito and the product gateway |
| `PUBLIC_SITE_URL`, `PUBLIC_BASE_PATH` | Site origin and base path |
| `PUBLIC_COGNITO_AUTHORITY`, `PUBLIC_COGNITO_CLIENT_ID` | Cognito settings for hosted mode |

Run `pnpm test` for the catalog and browsing checks. Build static output with `pnpm build`, or deploy
the hosted site with `pnpm publish:web --yes` from the repo root.

_Based on [utcp.io/registry](https://www.utcp.io/registry)_
