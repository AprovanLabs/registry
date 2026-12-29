import type { BashTool20250124, BrowserToolset20260801, CacheControlEphemeral, CodeExecutionTool20250522, CodeExecutionTool20250825, CodeExecutionTool20260120, CodeExecutionTool20260521, ComputerToolset20260801, ContainerParams, CountMessageTokensResponse, DeleteMessageBatchResponse, DeletedSkill, DeletedSkillVersion, DiagnosticsParam, FileDeleteResponse, FileListResponse, FileMetadataSchema, InputMessageUnion, ListResponseMessageBatch, ListResponseModelInfo, ListSkillVersionsResponse, ListSkillsResponse, MemoryTool20250818, Message, MessageBatch, MessageBatchIndividualRequestParams, MessageBatchIndividualResponse, Metadata, Model, ModelInfo, OutputConfig, RequestTextBlock, Skill, SkillVersion, Speed, TextEditor20250124, TextEditor20250429, TextEditor20250728, ThinkingConfigParam, Tool, ToolChoice, ToolSearchToolBm2520251119, ToolSearchToolRegex20251119, WaitTool20261101, WebFetchTool20250910, WebFetchTool20260209, WebFetchTool20260309, WebFetchTool20260318, WebSearchTool20250305, WebSearchTool20260209, WebSearchTool20260318 } from "./schemas.js";

export type AnthropicClient = {
  /**
   * Send a structured list of input messages with text and/or image content, and the model will generate the next message in the conversation.  The Messages API can be used for either single queries or stateless multi-turn conversations.  Learn more about the Messages API in our [user guide](https://platform.claude.com/docs/en/get-started)
   */
  createMessage: (input: {
    model: Model;
    /** Input messages.  Our models are trained to operate on alternating `user` and `assistant` conversational turns. When creating a new `Message`, you specify the prior conversational turns with the `messages` parameter, and the model then generates the next `Message` in the conversation. Consecutive `user` or `assistant` turns in your request will be combined into a single turn.  Each input message must be an object with a `role` and `content`. You can specify a single `user`-role message, or you can include multiple `user` and `assistant` messages.  If the final message uses the `assistant` role, the response content will continue immediately from the content in that message. This can be used to constrain part of the model's response. This is called prefill. On models that don't support prefill, creating a message that ends with a partial `assistant` response returns a 400 error. See [Prefill not supported](https://platform.claude.com/docs/en/api/errors#prefill-not-supported).  Example with a single `user` message:  ```json [{"role": "user", "content": "Hello, Claude"}] ```  Example with multiple conversational turns:  ```json [   {"role": "user", "content": "Hello there."},   {"role": "assistant", "content": "Hi, I'm Claude. How can I help you?"},   {"role": "user", "content": "Can you explain LLMs in plain English?"}, ] ```  Example with a partially-filled response from Claude, for models that support prefill:  ```json [   {"role": "user", "content": "What's the Greek name for Sun? (A) Sol (B) Helios (C) Sun"},   {"role": "assistant", "content": "The best answer is ("}, ] ```  Each input message `content` may be either a single `string` or an array of content blocks, where each block has a specific `type`. Using a `string` for `content` is shorthand for an array of one content block of type `"text"`. The following input messages are equivalent:  ```json {"role": "user", "content": "Hello, Claude"} ```  ```json {"role": "user", "content": [{"type": "text", "text": "Hello, Claude"}]} ```  See [input examples](https://platform.claude.com/docs/en/build-with-claude/working-with-messages).  Note that if you want to include a [system prompt](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#give-claude-a-role), you can use the top-level `system` parameter.  There is a limit of 100,000 messages in a single request. */
    messages: (InputMessageUnion)[];
    /** Top-level cache control automatically applies a cache_control marker to the last cacheable block in the request. */
    cache_control?: CacheControlEphemeral | null;
    /** Container identifier for reuse across requests. */
    container?: ContainerParams | string | null;
    /** Request-level diagnostics. Supply `previous_message_id` to have the response include `diagnostics.cache_miss_reason` explaining any prompt-cache divergence from that prior request. */
    diagnostics?: DiagnosticsParam | null;
    /** Specifies the geographic region for inference processing. If not specified, the workspace's `default_inference_geo` is used. */
    inference_geo?: string | null;
    /** The maximum number of tokens to generate before stopping.  Note that our models may stop _before_ reaching this maximum. The limit applies to each call to the requested model. A request that uses server tools can call the model more than once, so `usage.output_tokens` can exceed `max_tokens`.  Set to `0` to populate the [prompt cache](https://platform.claude.com/docs/en/build-with-claude/prompt-caching#pre-warming-the-cache) without generating a response.  Different models have different maximum values for this parameter.  See [models](https://platform.claude.com/docs/en/about-claude/models/overview) for details. */
    max_tokens: number;
    /** An object describing metadata about the request. */
    metadata?: Metadata;
    /** Configuration options for the model's output, such as the output format. */
    output_config?: OutputConfig;
    /** Determines whether to use priority capacity (if available) or standard capacity for this request.  Anthropic offers different levels of service for your API requests. See [service-tiers](https://platform.claude.com/docs/en/api/service-tiers) for details. */
    service_tier?: "auto" | "standard_only";
    /** The inference speed mode for this request. `"fast"` enables high output-tokens-per-second inference.  Some models require the `fast-mode-2026-02-01` beta header when `speed` is `"fast"`. See [fast mode](https://platform.claude.com/docs/en/build-with-claude/fast-mode) for which models. */
    speed?: Speed | null;
    /** Custom text sequences that will cause the model to stop generating.  Our models will normally stop when they have naturally completed their turn, which will result in a response `stop_reason` of `"end_turn"`.  If you want the model to stop generating when it encounters custom strings of text, you can use the `stop_sequences` parameter. If the model encounters one of the custom sequences, the response `stop_reason` value will be `"stop_sequence"` and the response `stop_sequence` value will contain the matched stop sequence. */
    stop_sequences?: (string)[];
    /** Whether to incrementally stream the response using server-sent events. When `true`, SDKs return a raw event stream.  In the TypeScript, Python and Ruby SDKs, the recommended way to stream is `messages.stream()`. It sets `stream` for you and accumulates the events into the final message. See [Streaming with SDKs](https://platform.claude.com/docs/en/build-with-claude/streaming#streaming-with-sdks) for an example in each language. */
    stream?: boolean;
    /** System prompt.  A system prompt is a way of providing context and instructions to Claude, such as specifying a particular goal or role. See our [guide to system prompts](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#give-claude-a-role). */
    system?: string | (RequestTextBlock)[];
    thinking?: ThinkingConfigParam;
    tool_choice?: ToolChoice;
    /** Definitions of tools that the model may use.  If you include `tools` in your API request, the model may return `tool_use` content blocks that represent the model's use of those tools. You can then run those tools using the tool input generated by the model and then optionally return results back to the model using `tool_result` content blocks.  There are two types of tools: **client tools** and **server tools**. The behavior described below applies to client tools. For [server tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/server-tools), see their individual documentation as each has its own behavior (e.g., the [web search tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool)).  Each tool definition includes:  * `name`: Name of the tool. * `description`: Optional, but strongly-recommended description of the tool. * `input_schema`: [JSON schema](https://json-schema.org/draft/2020-12) for the tool `input` shape that the model will produce in `tool_use` output content blocks.  For example, if you defined `tools` as:  ```json [   {     "name": "get_stock_price",     "description": "Get the current stock price for a given ticker symbol.",     "input_schema": {       "type": "object",       "properties": {         "ticker": {           "type": "string",           "description": "The stock ticker symbol, e.g. AAPL for Apple Inc."         }       },       "required": ["ticker"]     }   } ] ```  And then asked the model "What's the S&P 500 at today?", the model might produce `tool_use` content blocks in the response like this:  ```json [   {     "type": "tool_use",     "id": "toolu_01D7FLrfh4GYq7yT1ULFeyMV",     "name": "get_stock_price",     "input": { "ticker": "^GSPC" }   } ] ```  You might then run your `get_stock_price` tool with `{"ticker": "^GSPC"}` as an input, and return the following back to the model in a subsequent `user` message:  ```json [   {     "type": "tool_result",     "tool_use_id": "toolu_01D7FLrfh4GYq7yT1ULFeyMV",     "content": "259.75 USD"   } ] ```  Tools can be used for workflows that include running client-side tools and functions, or more generally whenever you want the model to produce a particular JSON structure of output.  See our [guide](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview) for more details. */
    tools?: (Tool | BashTool20250124 | CodeExecutionTool20250522 | CodeExecutionTool20250825 | CodeExecutionTool20260120 | CodeExecutionTool20260521 | BrowserToolset20260801 | MemoryTool20250818 | ComputerToolset20260801 | TextEditor20250124 | TextEditor20250429 | TextEditor20250728 | WebSearchTool20250305 | WebFetchTool20250910 | WebSearchTool20260209 | WebFetchTool20260209 | WebFetchTool20260309 | WebSearchTool20260318 | WebFetchTool20260318 | ToolSearchToolBm2520251119 | ToolSearchToolRegex20251119 | WaitTool20261101)[];
    /** The version of the Claude API you want to use.  Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning). */
    "anthropic-version"?: string;
    /** The user profile ID to attribute this request to. Use when acting on behalf of a party other than your organization. */
    "anthropic-user-profile-id"?: string;
    /** Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. */
    "anthropic-workspace-id"?: string;
  }, options?: { headers?: { "anthropic-version"?: string; "anthropic-user-profile-id"?: string; "anthropic-workspace-id"?: string } }) => Promise<Message>;

  /**
   * List available models.  The Models API response can be used to determine which models are available for use in the API. More recently released models are listed first.
   */
  listModels: (input: {
    /** ID of the object to use as a cursor for pagination. When provided, returns the page of results immediately before this object. */
    before_id?: string;
    /** ID of the object to use as a cursor for pagination. When provided, returns the page of results immediately after this object. */
    after_id?: string;
    /** Number of items to return per page.  Defaults to `20`. Ranges from `1` to `1000`. */
    limit?: number;
    /** Filter the list to models in any of the given lifecycle stages (`active`, `deprecated`, or `retired`). Up to 3 values. When omitted, the list contains the `active` and `deprecated` models; `retired` models appear only when `retired` is requested explicitly. */
    "lifecycle[]"?: ("active" | "deprecated" | "retired")[];
    /** The version of the Claude API you want to use.  Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning). */
    "anthropic-version"?: string;
    /** Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. */
    "anthropic-workspace-id"?: string;
  }, options?: { headers?: { "anthropic-version"?: string; "anthropic-workspace-id"?: string } }) => Promise<ListResponseModelInfo>;

  /**
   * Get a specific model.  The Models API response can be used to determine information about a specific model or resolve a model alias to a model ID.
   */
  getModel: (input: {
    /** Model identifier or alias. */
    model_id: string;
    /** The version of the Claude API you want to use.  Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning). */
    "anthropic-version"?: string;
    /** Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. */
    "anthropic-workspace-id"?: string;
  }, options?: { headers?: { "anthropic-version"?: string; "anthropic-workspace-id"?: string } }) => Promise<ModelInfo>;

  /**
   * List all Message Batches within a Workspace. Most recently created batches are returned first.  Learn more about the Message Batches API in our [user guide](https://platform.claude.com/docs/en/build-with-claude/batch-processing)
   */
  listMessageBatches: (input: {
    /** ID of the object to use as a cursor for pagination. When provided, returns the page of results immediately before this object. */
    before_id?: string;
    /** ID of the object to use as a cursor for pagination. When provided, returns the page of results immediately after this object. */
    after_id?: string;
    /** Number of items to return per page.  Defaults to `20`. Ranges from `1` to `1000`. */
    limit?: number;
    /** The version of the Claude API you want to use.  Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning). */
    "anthropic-version"?: string;
    /** Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. */
    "anthropic-workspace-id"?: string;
  }, options?: { headers?: { "anthropic-version"?: string; "anthropic-workspace-id"?: string } }) => Promise<ListResponseMessageBatch>;

  /**
   * Send a batch of Message creation requests.  The Message Batches API can be used to process multiple Messages API requests at once. Once a Message Batch is created, it begins processing immediately. Batches can take up to 24 hours to complete.  Learn more about the Message Batches API in our [user guide](https://platform.claude.com/docs/en/build-with-claude/batch-processing)
   */
  createMessageBatch: (input: {
    /** List of requests for prompt completion. Each is an individual request to create a Message. */
    requests: (MessageBatchIndividualRequestParams)[];
    /** The version of the Claude API you want to use.  Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning). */
    "anthropic-version"?: string;
    /** The user profile ID to attribute the requests in this batch to. Use when acting on behalf of a party other than your organization. Applies to every request in the batch; an individual request whose `user_profile_id` body field conflicts with this header is errored. */
    "anthropic-user-profile-id"?: string;
    /** Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. */
    "anthropic-workspace-id"?: string;
  }, options?: { headers?: { "anthropic-version"?: string; "anthropic-user-profile-id"?: string; "anthropic-workspace-id"?: string } }) => Promise<MessageBatch>;

  /**
   * This endpoint is idempotent and can be used to poll for Message Batch completion. To access the results of a Message Batch, make a request to the `results_url` field in the response.  Learn more about the Message Batches API in our [user guide](https://platform.claude.com/docs/en/build-with-claude/batch-processing)
   */
  getMessageBatch: (input: {
    /** ID of the Message Batch. */
    message_batch_id: string;
    /** The version of the Claude API you want to use.  Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning). */
    "anthropic-version"?: string;
    /** Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. */
    "anthropic-workspace-id"?: string;
  }, options?: { headers?: { "anthropic-version"?: string; "anthropic-workspace-id"?: string } }) => Promise<MessageBatch>;

  /**
   * Delete a Message Batch.  Message Batches can only be deleted once they've finished processing. If you'd like to delete an in-progress batch, you must first cancel it.  Learn more about the Message Batches API in our [user guide](https://platform.claude.com/docs/en/build-with-claude/batch-processing)
   */
  deleteMessageBatch: (input: {
    /** ID of the Message Batch. */
    message_batch_id: string;
    /** The version of the Claude API you want to use.  Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning). */
    "anthropic-version"?: string;
    /** Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. */
    "anthropic-workspace-id"?: string;
  }, options?: { headers?: { "anthropic-version"?: string; "anthropic-workspace-id"?: string } }) => Promise<DeleteMessageBatchResponse>;

  /**
   * Batches may be canceled any time before processing ends. Once cancellation is initiated, the batch enters a `canceling` state, at which time the system may complete any in-progress, non-interruptible requests before finalizing cancellation.  The number of canceled requests is specified in `request_counts`. To determine which requests were canceled, check the individual results within the batch. Note that cancellation may not result in any canceled requests if they were non-interruptible.  Learn more about the Message Batches API in our [user guide](https://platform.claude.com/docs/en/build-with-claude/batch-processing)
   */
  cancelMessageBatch: (input: {
    /** ID of the Message Batch. */
    message_batch_id: string;
    /** The version of the Claude API you want to use.  Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning). */
    "anthropic-version"?: string;
    /** Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. */
    "anthropic-workspace-id"?: string;
  }, options?: { headers?: { "anthropic-version"?: string; "anthropic-workspace-id"?: string } }) => Promise<MessageBatch>;

  /**
   * Streams the results of a Message Batch as a `.jsonl` file.  Each line in the file is a JSON object containing the result of a single request in the Message Batch. Results are not guaranteed to be in the same order as requests. Use the `custom_id` field to match results to requests.  Learn more about the Message Batches API in our [user guide](https://platform.claude.com/docs/en/build-with-claude/batch-processing)
   */
  getMessageBatchResults: (input: {
    /** ID of the Message Batch. */
    message_batch_id: string;
    /** The version of the Claude API you want to use.  Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning). */
    "anthropic-version"?: string;
    /** Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. */
    "anthropic-workspace-id"?: string;
  }, options?: { headers?: { "anthropic-version"?: string; "anthropic-workspace-id"?: string } }) => Promise<MessageBatchIndividualResponse>;

  /**
   * Count the number of tokens in a Message.  The Token Count API can be used to count the number of tokens in a Message, including tools, images, and documents, without creating it.  Learn more about token counting in our [user guide](https://platform.claude.com/docs/en/build-with-claude/token-counting)
   */
  countTokens: (input: {
    /** Top-level cache control automatically applies a cache_control marker to the last cacheable block in the request. */
    cache_control?: CacheControlEphemeral | null;
    /** Input messages.  Our models are trained to operate on alternating `user` and `assistant` conversational turns. When creating a new `Message`, you specify the prior conversational turns with the `messages` parameter, and the model then generates the next `Message` in the conversation. Consecutive `user` or `assistant` turns in your request will be combined into a single turn.  Each input message must be an object with a `role` and `content`. You can specify a single `user`-role message, or you can include multiple `user` and `assistant` messages.  If the final message uses the `assistant` role, the response content will continue immediately from the content in that message. This can be used to constrain part of the model's response. This is called prefill. On models that don't support prefill, creating a message that ends with a partial `assistant` response returns a 400 error. See [Prefill not supported](https://platform.claude.com/docs/en/api/errors#prefill-not-supported).  Example with a single `user` message:  ```json [{"role": "user", "content": "Hello, Claude"}] ```  Example with multiple conversational turns:  ```json [   {"role": "user", "content": "Hello there."},   {"role": "assistant", "content": "Hi, I'm Claude. How can I help you?"},   {"role": "user", "content": "Can you explain LLMs in plain English?"}, ] ```  Example with a partially-filled response from Claude, for models that support prefill:  ```json [   {"role": "user", "content": "What's the Greek name for Sun? (A) Sol (B) Helios (C) Sun"},   {"role": "assistant", "content": "The best answer is ("}, ] ```  Each input message `content` may be either a single `string` or an array of content blocks, where each block has a specific `type`. Using a `string` for `content` is shorthand for an array of one content block of type `"text"`. The following input messages are equivalent:  ```json {"role": "user", "content": "Hello, Claude"} ```  ```json {"role": "user", "content": [{"type": "text", "text": "Hello, Claude"}]} ```  See [input examples](https://platform.claude.com/docs/en/build-with-claude/working-with-messages).  Note that if you want to include a [system prompt](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#give-claude-a-role), you can use the top-level `system` parameter.  There is a limit of 100,000 messages in a single request. */
    messages: (InputMessageUnion)[];
    model: Model;
    /** Configuration options for the model's output, such as the output format. */
    output_config?: OutputConfig;
    /** The inference speed mode for this request. `"fast"` enables high output-tokens-per-second inference.  Some models require the `fast-mode-2026-02-01` beta header when `speed` is `"fast"`. See [fast mode](https://platform.claude.com/docs/en/build-with-claude/fast-mode) for which models. */
    speed?: Speed | null;
    /** System prompt.  A system prompt is a way of providing context and instructions to Claude, such as specifying a particular goal or role. See our [guide to system prompts](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#give-claude-a-role). */
    system?: string | (RequestTextBlock)[];
    thinking?: ThinkingConfigParam;
    tool_choice?: ToolChoice;
    /** Definitions of tools that the model may use.  If you include `tools` in your API request, the model may return `tool_use` content blocks that represent the model's use of those tools. You can then run those tools using the tool input generated by the model and then optionally return results back to the model using `tool_result` content blocks.  There are two types of tools: **client tools** and **server tools**. The behavior described below applies to client tools. For [server tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/server-tools), see their individual documentation as each has its own behavior (e.g., the [web search tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool)).  Each tool definition includes:  * `name`: Name of the tool. * `description`: Optional, but strongly-recommended description of the tool. * `input_schema`: [JSON schema](https://json-schema.org/draft/2020-12) for the tool `input` shape that the model will produce in `tool_use` output content blocks.  For example, if you defined `tools` as:  ```json [   {     "name": "get_stock_price",     "description": "Get the current stock price for a given ticker symbol.",     "input_schema": {       "type": "object",       "properties": {         "ticker": {           "type": "string",           "description": "The stock ticker symbol, e.g. AAPL for Apple Inc."         }       },       "required": ["ticker"]     }   } ] ```  And then asked the model "What's the S&P 500 at today?", the model might produce `tool_use` content blocks in the response like this:  ```json [   {     "type": "tool_use",     "id": "toolu_01D7FLrfh4GYq7yT1ULFeyMV",     "name": "get_stock_price",     "input": { "ticker": "^GSPC" }   } ] ```  You might then run your `get_stock_price` tool with `{"ticker": "^GSPC"}` as an input, and return the following back to the model in a subsequent `user` message:  ```json [   {     "type": "tool_result",     "tool_use_id": "toolu_01D7FLrfh4GYq7yT1ULFeyMV",     "content": "259.75 USD"   } ] ```  Tools can be used for workflows that include running client-side tools and functions, or more generally whenever you want the model to produce a particular JSON structure of output.  See our [guide](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview) for more details. */
    tools?: (Tool | BashTool20250124 | CodeExecutionTool20250522 | CodeExecutionTool20250825 | CodeExecutionTool20260120 | CodeExecutionTool20260521 | BrowserToolset20260801 | MemoryTool20250818 | ComputerToolset20260801 | TextEditor20250124 | TextEditor20250429 | TextEditor20250728 | WebSearchTool20250305 | WebFetchTool20250910 | WebSearchTool20260209 | WebFetchTool20260209 | WebFetchTool20260309 | WebSearchTool20260318 | WebFetchTool20260318 | ToolSearchToolBm2520251119 | ToolSearchToolRegex20251119 | WaitTool20261101)[];
    /** The version of the Claude API you want to use.  Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning). */
    "anthropic-version"?: string;
    /** The user profile ID to attribute this request to. Use when acting on behalf of a party other than your organization. */
    "anthropic-user-profile-id"?: string;
    /** Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. */
    "anthropic-workspace-id"?: string;
  }, options?: { headers?: { "anthropic-version"?: string; "anthropic-user-profile-id"?: string; "anthropic-workspace-id"?: string } }) => Promise<CountMessageTokensResponse>;

  /**
   * List Files
   */
  listFiles: (input: {
    /** Opaque page cursor returned in a prior list response's `next_page`. Prefixed `page_`. */
    page?: string | null;
    /** Restrict the result set to Files whose `id` is in this list. At most 100 entries (after de-duplication). Mutually exclusive with `page` and `limit`. When supplied, the response is always a single page (`next_page` is null). IDs that do not resolve to a visible File — including deleted Files — are silently omitted. */
    "ids[]"?: (string)[] | null;
    /** Number of items to return per page.  Defaults to `20`. Ranges from `1` to `1000`. */
    limit?: number;
    /** The version of the Claude API you want to use.  Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning). */
    "anthropic-version"?: string;
    /** Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. */
    "anthropic-workspace-id"?: string;
  }, options?: { headers?: { "anthropic-version"?: string; "anthropic-workspace-id"?: string } }) => Promise<FileListResponse>;

  /**
   * Upload File
   */
  uploadFile: (input: {
    /** The file to upload. Only the final path component of the part's `filename` is kept; an absent or empty `filename` is replaced with `unnamed` plus the extension for the file's stored `mime_type`, when known. */
    file: string;
    /** Seconds from upload until the file expires and its bytes become permanently unavailable. Must be between 3600 (one hour) and 7776000 (ninety days). */
    expires_in_seconds?: number;
    /** The version of the Claude API you want to use.  Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning). */
    "anthropic-version"?: string;
    /** Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. */
    "anthropic-workspace-id"?: string;
  }, options?: { headers?: { "anthropic-version"?: string; "anthropic-workspace-id"?: string } }) => Promise<FileMetadataSchema>;

  /**
   * Get File Metadata
   */
  getFile: (input: {
    /** ID of the File. */
    file_id: string;
    /** The version of the Claude API you want to use.  Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning). */
    "anthropic-version"?: string;
    /** Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. */
    "anthropic-workspace-id"?: string;
  }, options?: { headers?: { "anthropic-version"?: string; "anthropic-workspace-id"?: string } }) => Promise<FileMetadataSchema>;

  /**
   * Delete File
   */
  deleteFile: (input: {
    /** ID of the File. */
    file_id: string;
    /** The version of the Claude API you want to use.  Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning). */
    "anthropic-version"?: string;
    /** Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. */
    "anthropic-workspace-id"?: string;
  }, options?: { headers?: { "anthropic-version"?: string; "anthropic-workspace-id"?: string } }) => Promise<FileDeleteResponse>;

  /**
   * Download File
   */
  downloadFile: (input: {
    /** ID of the File. */
    file_id: string;
    /** The version of the Claude API you want to use.  Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning). */
    "anthropic-version"?: string;
    /** Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. */
    "anthropic-workspace-id"?: string;
  }, options?: { headers?: { "anthropic-version"?: string; "anthropic-workspace-id"?: string } }) => Promise<string>;

  /**
   * List Skills
   */
  listSkills: (input: {
    /** Pagination token for fetching a specific page of results.  Pass the value from a previous response's `next_page` field to get the next page of results. */
    page?: string | null;
    /** Number of results to return per page.  Ranges from `1` to `1000`. Defaults to `20`. */
    limit?: number;
    /** Filter skills by source.  If provided, only skills from the specified source will be returned: * `"custom"`: only return user-created skills * `"anthropic"`: only return Anthropic-created skills */
    source?: string | null;
    /** The version of the Claude API you want to use.  Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning). */
    "anthropic-version"?: string;
    /** Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. */
    "anthropic-workspace-id"?: string;
  }, options?: { headers?: { "anthropic-version"?: string; "anthropic-workspace-id"?: string } }) => Promise<ListSkillsResponse>;

  /**
   * Create Skill
   */
  createSkill: (input: {
    /** Files to upload for the skill.  All files must be in the same top-level directory and must include a SKILL.md file at the root of that directory. */
    files: (string)[];
    /** Human-readable, single-line label for the Skill. Maximum 255 characters. Always set: derived from the SKILL.md frontmatter `name` when omitted at creation. Not unique. */
    display_name?: string | null;
    /** The version of the Claude API you want to use.  Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning). */
    "anthropic-version"?: string;
    /** Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. */
    "anthropic-workspace-id"?: string;
  }, options?: { headers?: { "anthropic-version"?: string; "anthropic-workspace-id"?: string } }) => Promise<Skill>;

  /**
   * Get Skill
   */
  getSkill: (input: {
    /** Unique identifier for the skill.  The format and length of IDs may change over time. */
    skill_id: string;
    /** The version of the Claude API you want to use.  Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning). */
    "anthropic-version"?: string;
    /** Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. */
    "anthropic-workspace-id"?: string;
  }, options?: { headers?: { "anthropic-version"?: string; "anthropic-workspace-id"?: string } }) => Promise<Skill>;

  /**
   * Delete Skill
   */
  deleteSkill: (input: {
    /** Unique identifier for the skill.  The format and length of IDs may change over time. */
    skill_id: string;
    /** The version of the Claude API you want to use.  Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning). */
    "anthropic-version"?: string;
    /** Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. */
    "anthropic-workspace-id"?: string;
  }, options?: { headers?: { "anthropic-version"?: string; "anthropic-workspace-id"?: string } }) => Promise<DeletedSkill>;

  /**
   * List Skill Versions
   */
  listSkillVersions: (input: {
    /** Unique identifier for the skill.  The format and length of IDs may change over time. */
    skill_id: string;
    /** Optionally set to the `next_page` token from the previous response. */
    page?: string | null;
    /** Number of results to return per page.  Ranges from `1` to `1000`. Defaults to `20`. */
    limit?: number | null;
    /** The version of the Claude API you want to use.  Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning). */
    "anthropic-version"?: string;
    /** Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. */
    "anthropic-workspace-id"?: string;
  }, options?: { headers?: { "anthropic-version"?: string; "anthropic-workspace-id"?: string } }) => Promise<ListSkillVersionsResponse>;

  /**
   * Create Skill Version
   */
  createSkillVersion: (input: {
    /** Files to upload for the skill.  All files must be in the same top-level directory and must include a SKILL.md file at the root of that directory. */
    files: (string)[];
    /** Unique identifier for the skill.  The format and length of IDs may change over time. */
    skill_id: string;
    /** The version of the Claude API you want to use.  Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning). */
    "anthropic-version"?: string;
    /** Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. */
    "anthropic-workspace-id"?: string;
  }, options?: { headers?: { "anthropic-version"?: string; "anthropic-workspace-id"?: string } }) => Promise<SkillVersion>;

  /**
   * Get Skill Version
   */
  getSkillVersion: (input: {
    /** Unique identifier for the skill.  The format and length of IDs may change over time. */
    skill_id: string;
    /** Identifies the skill version: a version ID, or the literal `latest` for the skill's most recent version.  Requests carrying the `skills-2025-10-02` beta header address versions by their Unix epoch timestamp instead (e.g., "1759178010641129"). */
    version: string;
    /** The version of the Claude API you want to use.  Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning). */
    "anthropic-version"?: string;
    /** Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. */
    "anthropic-workspace-id"?: string;
  }, options?: { headers?: { "anthropic-version"?: string; "anthropic-workspace-id"?: string } }) => Promise<SkillVersion>;

  /**
   * Delete Skill Version
   */
  deleteSkillVersion: (input: {
    /** Unique identifier for the skill.  The format and length of IDs may change over time. */
    skill_id: string;
    /** Identifies the skill version by its version ID.  Requests carrying the `skills-2025-10-02` beta header address versions by their Unix epoch timestamp instead (e.g., "1759178010641129"). */
    version: string;
    /** The version of the Claude API you want to use.  Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning). */
    "anthropic-version"?: string;
    /** Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).  Only needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace. */
    "anthropic-workspace-id"?: string;
  }, options?: { headers?: { "anthropic-version"?: string; "anthropic-workspace-id"?: string } }) => Promise<DeletedSkillVersion>;
};

export * from "./schemas.js";
