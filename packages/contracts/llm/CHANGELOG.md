# @utdk/llm

## 0.4.0

- `xai` is a chat provider.
- Every operation declares an `outputSchema`, or a stream.
- `@utdk/llm/conformance` exports `llmConformance`, the cases every implementation must pass.
- `@utdk/llm/adapter` and `createOpenAiCompatClient` run any OpenAI-compatible API.
- `@utdk/llm/providers` is the chat-provider table behind `compat.json`'s `chat-provider-registry`.
- Messages accept content parts and tool calls, requests honor `signal`, and responses are normalized to the contract shape.

## 0.3.0

- `llmToolEntries` is now `llmToolDescriptors` and returns `ToolDescriptor[]` from
  `@utdk/protocol`. Use `namespace` and `operation` in place of `name`.
