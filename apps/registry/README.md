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
| `/account/` | Credentials, profiles, and admin settings |
| `/interfaces/`, `/protocol/`, `/playground/` | Contracts, the protocol specification, and the script playground |

Provider names, categories, and card summaries live in `src/lib/categories.ts`.
`/providers/` and `/packages/<provider>` redirect older links to `/apis/`.
`/account/credentials/` and `/admin/permissions/` redirect to `/account/`.

Each API's verification status comes from `data/verification.json`. Providers
missing from that report show as not checked yet.

## Gateway modes

Try-it, the playground, and the account area all use the `@utdk/remote` client
from `src/lib/gateway-session.ts`.

- **Standalone** talks to registry-server. Credentials use the `fields` type
  and `hostParams` described by each provider manifest.
- **Hosted** talks to the product gateway, which predates the protocol. The
  client sends that gateway's header names. `legacyGatewayFetch`
  (`src/lib/errors.ts`) turns its `{ error: "<message>" }` failures into
  structured errors, including the provider status embedded in the message.
  `src/lib/account.ts` sends the flat profile body that gateway expects, and
  `src/lib/credential-form.ts` maps declared fields onto `bearer_token` or
  `api_key`. Basic auth becomes an `Authorization: Basic` header value.
  Providers that need several keys or a key outside a header fall back to a
  single token with a warning. The **Access** tab keeps members, groups, and
  permission grants.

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

The site runs on `http://localhost:4321`. In dev it proxies calls to a registry
server at `http://localhost:4000` unless `PUBLIC_GATEWAY_URL` is set.

## Configuration

| Variable | Purpose |
| --- | --- |
| `PUBLIC_GATEWAY_URL` | Base URL for tool and credential calls |
| `PUBLIC_SESSION_MODE` | `standalone` (default) talks to a registry server; `hosted` uses Cognito and the product gateway |
| `PUBLIC_SITE_URL`, `PUBLIC_BASE_PATH` | Site origin and base path |
| `PUBLIC_COGNITO_AUTHORITY`, `PUBLIC_COGNITO_CLIENT_ID` | Cognito settings for hosted mode |

`.github/workflows/registry-deploy.yml` redeploys the hosted site when the app,
its packages, the provider or contract catalog, or `data/verification.json` change.

Run `pnpm test` for the catalog and browsing checks. Build static output with `pnpm build`, or deploy
the hosted site with `pnpm publish:web --yes` from the repo root.

_Based on [utcp.io/registry](https://www.utcp.io/registry)_
