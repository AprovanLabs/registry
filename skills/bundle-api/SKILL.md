---
name: bundle-api
description: Bundle OpenAPI schemas into a deployed library.
disable-model-invocation: true
---

```sh
# Add the API to data/registry.json, then generate or refresh it
pnpm catalog:generate github
pnpm catalog:refresh github

# Generate or update provider documentation
pnpm docs:update github

# Recompile clients and manifests from the specs already shipped
pnpm -C packages/bundler generate regenerate github
pnpm -C packages/bundler generate regenerate all
```

Put per-provider corrections, such as the base URL, auth, or default headers,
in `data/providers/<provider>.json` before generating.
