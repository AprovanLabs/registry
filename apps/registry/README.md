# Registry web

The Registry catalog site, built with Astro and React. At build time it
reads `packages/utdk` and `packages/contracts` and emits static pages and the
catalog JSON under `/catalog/`.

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

Build static output with `pnpm build`, or deploy
the hosted site with `pnpm deploy:web` from the repo root.

_Based on [utcp.io/registry](https://www.utcp.io/registry)_
