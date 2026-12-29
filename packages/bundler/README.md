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

To recompile existing clients from the specs they already ship:

```sh
pnpm -C packages/bundler generate regenerate all
```

Generating a provider starts its docs update, and regenerating a provider
updates its docs when that provider already has generated content.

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
