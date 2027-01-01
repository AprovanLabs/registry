# @utdk/agent

## 0.4.0

- `avian` is a host entry in `compat.json`.
- Every operation declares an `outputSchema`, or a stream.
- `@utdk/agent/conformance` exports `agentConformance`, the cases every implementation must pass.
- Implementations that run in an embedding host declare `"host": true` in `compat.json`.
- `@utdk/agent/openai` implements the contract over the OpenAI Responses API.
- The planned-only `harness` entry is removed.
- `run` takes `background`, `idempotencyKey`, and `mcp` on runtimes that declare the `background`, `idempotent`, and `mcp` capabilities. Conformance covers each.
- `@utdk/agent/remote` adds `createRemoteAgentClient` and `createAgentHandler`.

## 0.3.0

- `agentToolEntries` is now `agentToolDescriptors` and returns `ToolDescriptor[]` from
  `@utdk/protocol`. Use `namespace` and `operation` in place of `name`.
