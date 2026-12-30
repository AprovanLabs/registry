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

## Catalog

[`data/registry.json`](../../data/registry.json) is the curated allowlist. An
API can be generated only after its entry, with a reviewed source URL, lands in
a pull request. Prefer the vendor's current published spec.

```sh
pnpm catalog:generate [provider...] [--category <id>]
pnpm catalog:refresh [provider...] [--category <id>] [--force]
pnpm catalog:status
```

Without names, `generate` builds every entry not shipped yet and `refresh`
refetches every shipped provider. A refresh leaves unchanged providers alone.
Failures are reported per provider and exit nonzero.

An entry needs `url`, `metadata.title`, `metadata.description`,
`metadata.category`, `metadata.documentation_url`, `provenance`, and
`branding.site`. Categories are `developer-tools`, `communication`,
`productivity`, `payments`, `crm`, `ai`, `infrastructure`, and `public-data`.
Set `"keyless": true` for APIs that need no credential.

Specs may be JSON, YAML, or gzipped JSON. An optional `ingest` object drops
deprecated operations, examples, vendor extensions, and unused components, and
can narrow or reshape a large spec:

```json
{
  "ingest": {
    "merge": ["https://vendor.dev/specs/other.json"],
    "title": "Vendor API",
    "include": [" /v1/(orders|customers)(/|$)"],
    "exclude": ["/internal/"],
    "operationIds": "grouped"
  }
}
```

`include` and `exclude` are regular expressions tested against `METHOD /path`.
`operationIds` (`grouped` or `summary`) and `trimOperationIds` replace unclear
operation IDs. See `RegistryProviderIngest` in
[`src/provider.ts`](src/provider.ts) for the remaining fields.

### Quality gate

A provider is rejected, and its previous files are kept, when:

- the source is not an OpenAPI or Swagger document, or has no operations;
- the base URL is missing, not HTTPS, unfilled, or a placeholder host;
- no auth is found and the entry is not marked keyless, or the reverse;
- compilation or type-checking fails;
- any operation fails the `@utdk/e2e` conformance suite.

Build the workspace before generating, because the gate runs conformance
through `packages/utdk-e2e`. After adding a provider, add a live plan to
`packages/utdk-e2e/src/matrix.ts`, refresh `data/verification.json`, and add
its display entry and icon in `apps/registry`.

## Compiler

The compiler reads every operation of an OpenAPI 3.x or Swagger 2.0 document
and writes, beside each provider:

- `metadata.ts`: request routing and encoding for the client runtime.
- `manifest.json`: the `@utdk/protocol` descriptor manifest.
- `types/`: the typed client.

Providers can carry reviewed corrections in `data/providers/<provider>.json`.
See [`src/provider-config.ts`](src/provider-config.ts) for the fields: base URL,
host parameter defaults, default headers, auth, `oauth`, grouping, renames, exclusions,
and pagination, plus `actions` for GET operations that change state or hand
out access to do so, `requestContentTypes` for mislabeled request bodies and
`operationHostParams`. Operation names follow the spec's operation IDs unless
`grouping` is set to `resource`.

An operation's own server is compared with the provider's after both are
filled in. A host parameter that keeps the provider's default stays
configurable on it. When an operation server gives that parameter values of
its own, `operationHostParams` maps each provider value to one of them.

### GraphQL-backed operations

A spec from a provider with a `graphqlSchemaUrl` can expose a fixed GraphQL
document as an ordinary operation. Declare it as a `post` under
`<endpoint>#<name>` with `"x-graphql": { "query": "…" }`. The request body
properties are the document's variables and the `200` response is the value
of its one root field, which the client returns unwrapped. Queries are
observations, mutations are actions, and GraphQL errors fail the call.
Generation checks every document against the provider's schema. See
[`data/openapi/linear.json`](../../data/openapi/linear.json).

To recompile existing clients from the specs they already ship:

```sh
pnpm -C packages/bundler generate regenerate all
```

Generating or regenerating a provider updates its docs when that provider
already has generated content. Start other providers with `pnpm docs:update`.

### `--overwrite-docs`

Pass `--overwrite-docs` with `--phase auth` or `--phase webhooks` to regenerate
`auth.json` or `webhooks.json` even when the source has not changed.

## Docs Pipeline

Documentation content is written by a CLI agent that follows the system prompt
in [`prompts/docs-system.md`](prompts/docs-system.md). The model defaults to
`grok-4.8-eap`. Build the workspace once first so `@utdk/protocol` is available.

```sh
# Update one provider with a CLI agent
pnpm docs:update figma --agent 'my-agent --model {model} --prompt {promptFile}'

# Update every provider that already has generated docs
pnpm docs:update

# Let an interactive agent fill the work list
pnpm docs:update notion --interactive
pnpm docs:update notion --apply

# Validate all provider docs, or write rendered pages to inspect
pnpm docs:check
pnpm docs:render figma --out ./tmp/docs
```

### Flow

1. The pipeline splits a provider into units: overview, quickstart,
   authentication, guides, concepts, groups, and one unit per operation.
2. Each unit is keyed by a hash of its inputs from `manifest.json`, the system
   prompt version, and the model. Only new or changed units are queued. A
   change inside one operation requeues that operation and any quickstart or
   guide that cites it.
3. Queued units are batched and listed in `.docs-work/<provider>/worklist.json`.
4. The agent returns `{ "units": { "<id>": <content> } }` for each batch.
   Answers are validated against the content schema and `manifest.json`, and
   valid answers are saved to `packages/utdk/<provider>/docs/content.json`.
5. Examples read fields from each operation's result. Guides are one script, and
   later steps bind values from earlier results.
6. The renderer builds pages on demand from `manifest.json` and that content.
   Signatures, parameters, and responses always come from the manifest.
   Providers without content render a manifest-only reference. Overviews list the contracts a provider implements, and the website renders hand-written adapters from their exported `tools` descriptors.

### Configuring the agent

Set defaults in [`docs.config.json`](docs.config.json), or override them with
`UTDK_DOCS_AGENT`, `UTDK_DOCS_MODEL`, `--agent`, and `--model`. The command runs
through the shell and accepts `{model}`, `{promptFile}`, `{systemPromptFile}`,
`{inputFile}`, and `{outputFile}`. The same paths are in `UTDK_DOCS_*`
environment variables. With no placeholders, the prompt arrives on stdin. The
agent writes its JSON to the output file or prints it to stdout.

`--api` or `--api-model <id>` uses a direct LLM API instead, through
`UTDK_LLM_BASE_URL` and `UTDK_LLM_API_KEY`, `ANTHROPIC_API_KEY`,
`OPENROUTER_API_KEY`, or `OPENAI_API_KEY`.

### Interactive agents

Read `.docs-work/<provider>/system-prompt.md` and `worklist.json`. For each
batch, read its input file and write the answer to its output file. Then run
`pnpm docs:update <provider> --apply`. Invalid answers stay in the next
output file with their errors so they can be corrected.

### Corrections

Put human corrections in `packages/utdk/<provider>/docs/overrides.json`.
The pipeline never rewrites this file.

```json
{
  "units": {
    "operations/getMe": { "summary": "Returns the signed-in Figma user." }
  }
}
```

Objects merge. Arrays and `args` are replaced, and `null` removes a field.
