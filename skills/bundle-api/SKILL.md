---
name: bundle-api
description: Bundle OpenAPI schemas into a deployed library.
disable-model-invocation: true
---

```sh
# Generate a new UTDK library version
pnpm --filter @aprovan/utdk-bundler generate github

# Phase 1: cache docs references and normalized source material
pnpm --filter @aprovan/utdk-bundler generate load-docs github

# Phase 2: render README/docs/package metadata from cached artifacts
pnpm --filter @aprovan/utdk-bundler generate augment-docs github

# Recompile clients and manifests from the specs already shipped
pnpm -C packages/bundler generate regenerate github
pnpm -C packages/bundler generate regenerate all
```

Put per-provider corrections, such as the base URL, auth, or default headers,
in `data/providers/<provider>.json` before generating.
