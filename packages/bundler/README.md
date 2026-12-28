# Bundler

Generate a provider client package from a provider OpenAPI schema listed in `data/registry.json`.

## Run

From the repo root:

```sh
pnpm --filter @aprovan/utdk-bundler generate github
```

From `packages/bundler/`:

```sh
pnpm generate github
```

This reads the matching provider entry from `data/registry.json`, compiles it directly, and writes the generated package files to:

```text
packages/utdk/
packages/utdk/<provider>/
```

Current example provider:

- `github`

## Compiler

The compiler reads every operation of an OpenAPI 3.x or Swagger 2.0 document
and writes, beside each provider:

- `metadata.ts`: request routing and encoding for the client runtime.
- `manifest.json`: the `@utdk/protocol` descriptor manifest.
- `types/`: the typed client.

Providers can carry reviewed corrections in `data/providers/<provider>.json`.
See [`src/provider-config.ts`](src/provider-config.ts) for the fields: base URL,
host parameter defaults, default headers, auth, grouping, renames, exclusions,
and pagination. Operation names follow the spec's operation IDs unless
`grouping` is set to `resource`.

To recompile existing clients from the specs they already ship, without
touching their docs:

```sh
pnpm --filter "./packages/bundler" generate regenerate all
```

## Docs Pipeline

Generate docs caches and provider docs in two explicit phases:

```sh
# Discover, validate, and cache docs sources under .registry/<provider>/
pnpm --filter @aprovan/utdk-bundler generate load-docs openai

# Render README/docs plus utdk.docs metadata from cached artifacts
pnpm --filter @aprovan/utdk-bundler generate augment-docs openai
```

The CLI emits structured JSON for each phase. If existing docs outputs are already up-to-date, `augment-docs` exits with `DOCS_OVERWRITE_BLOCKED`; pass `--overwrite-docs` to force regeneration.
