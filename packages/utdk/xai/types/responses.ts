import type { CompactResponse, DeleteStoredCompletionResponse, ListInputItemsResponse, ModelInput, ModelResponse, ModelResponseConfiguration, ModelToolChoice, ReasoningConfiguration, SearchParameters, ServiceTier, SortOrder } from "./schemas.js";

export type ResponsesOperations = {
  /**
   * Generates a response based on text or image prompts. The response ID can be used to retrieve the response later or to continue the conversation without repeating prior context. New responses will be stored for 30 days and then permanently deleted.
   */
  create: (input: {
    /** (Unsupported) Whether to process the response asynchronously in the background. */
    background?: boolean | null;
    /** Optional context-management directives (e.g. compaction). Parsed but not yet executed. */
    context_management?: unknown[] | null;
    /** Per-category instructions for model output. See [`Guideline`]. Omitted requests leave this unset. A request whose guidelines cannot be applied, for example on a multi-agent model or with `stop`, fails with 400. */
    guidelines?: unknown[] | null;
    /** What additional output data to include in the response. Supported values include `reasoning.encrypted_content` (encrypted reasoning tokens) and tool-output options. OpenAI's `message.output_text.logprobs` is accepted for compatibility but silently ignored. */
    include?: unknown[] | null;
    /** The input passed to the model. Can be text, image or file. */
    input: ModelInput;
    /** An alternate way to specify the system prompt. Note that this cannot be used alongside `previous_response_id`, where the system prompt of the previous message will be used. */
    instructions?: string | null;
    /** Whether to return log probabilities of the output tokens or not. If true, returns the log probabilities of each output token returned in the content of message. Not supported by models `grok-4.20` and newer; the field will be silently ignored if set. */
    logprobs?: boolean | null;
    /** Max number of tokens that can be generated in a response. Only applies to visible output tokens (i.e. does not apply to tokens used for reasoning or function calls). Defaults to 128,000 when unset; set a larger value to allow longer generations. */
    max_output_tokens?: number | null;
    /** Maximum number of agentic tool calling turns allowed for this request. If not set, defaults to the server's global cap. This parameter will be ignored for any non-agentic requests, and for agentic SLOP requests that have neither a server-side tool nor a file attachment. */
    max_turns?: number | null;
    /** Not supported. Only maintained for compatibility reasons. */
    metadata?: unknown;
    /** Min-p sampling: tokens whose probability is below `min_p` times the probability of the most likely token are excluded from sampling. Disabled when unset. */
    min_p?: number | null;
    /** Model name for the model to use. Obtainable from <https://console.x.ai/team/default/models> or <https://docs.x.ai/docs/models>. */
    model?: string;
    /** Whether to allow the model to run parallel tool calls. */
    parallel_tool_calls?: boolean | null;
    /** The ID of the previous response from the model. */
    previous_response_id?: string | null;
    /** Plumbed to x-grok-conv-id for Open Responses compatibility, used for routing. */
    prompt_cache_key?: string | null;
    reasoning?: null | ReasoningConfiguration;
    /** Non-standard alternative to `reasoning.effort` that accepts the same values. We only look at this if the reasoning field is unset. */
    reasoning_effort?: string | null;
    /** Supplied by the API client to identify the end user behind this request. A stable string that uniquely identifies each of your users; hash your internal user id or username rather than sending an email or name. Stored with the request metadata so a usage-policy violation can be attributed to that user rather than to the API key. */
    safety_identifier?: string | null;
    search_parameters?: null | SearchParameters;
    service_tier?: null | ServiceTier;
    /** Whether to store the input message(s) and model response for later retrieval. */
    store?: boolean | null;
    /** If set, partial message deltas will be sent. Tokens will be sent as data-only server-sent events as they become available, with the stream terminated by a `data: [DONE]` message. */
    stream?: boolean | null;
    /** What sampling temperature to use, between 0 and 2. Values above 1 are sampled at 1. Higher values like 0.8 will make the output more random, while lower values like 0.2 will make it more focused and deterministic. */
    temperature?: number | null;
    text?: null | ModelResponseConfiguration;
    tool_choice?: null | ModelToolChoice;
    /** A list of tools the model may call in JSON-schema. Currently, only functions and web search are supported as tools. A max of 1000 tools are supported. */
    tools?: unknown[] | null;
    /** Top-k sampling: only the `top_k` most probable tokens are considered at each sampling step. Disabled when unset. */
    top_k?: number | null;
    /** An integer between 0 and 8 specifying the number of most likely tokens to return at each token position, each with an associated log probability. logprobs must be set to true if this parameter is used. Not supported by models `grok-4.20` and newer; the field will be silently ignored if set. */
    top_logprobs?: number | null;
    /** An alternative to sampling with `temperature`, called nucleus sampling, where the model considers the results of the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered. It is generally recommended to alter this or `temperature` but not both. Values above the model's default top_p, 0.95 for Grok models, are sampled at that default. */
    top_p?: number | null;
    /** Not supported. Only maintained for compatibility reasons. */
    truncation?: string | null;
    /** A unique identifier representing your end-user, which can help xAI to monitor and detect abuse. */
    user?: string | null;
  }) => Promise<ModelResponse>;

  /**
   * The client sends its current input (the same items that would be passed to `POST /v1/responses`) and receives a compacted output window. The output should be used **verbatim** as the `input` of the next `/v1/responses` call (appending only the new user turn).  This generalizes the compaction approach used by the coding-agent harness (`generate_session_compact` in xai-grok-shell):  1. Strip tool-result noise from the history. 2. Ask the model to produce a structured `<summary>` of the conversation. 3. Rebuild a compact window:  system message → summary → last user query. 4. Return that window to the client.
   */
  createCompact: (input: {
    /** The full input window to compact. */
    input: ModelInput;
    /** Model to use for compaction summarization (required). */
    model: string;
  }) => Promise<CompactResponse>;

  /**
   * Retrieve a previously generated response.
   */
  get: (input: {
    /** The response id returned by a previous create response request. */
    response_id: string;
  }) => Promise<ModelResponse>;

  /**
   * Delete a previously generated response.
   */
  delete: (input: {
    /** The response id returned by a previous create response request. */
    response_id: string;
  }) => Promise<DeleteStoredCompletionResponse>;

  /**
   * Returns a paginated list of the input items that were part of the conversation context for the given response.
   */
  listInputItems: (input: {
    /** The response id returned by a previous create response request. */
    response_id: string;
    /** Maximum number of items to return (1-100, default 20). */
    limit?: number;
    order?: SortOrder;
    /** Cursor for pagination. Returns items after this item ID. */
    after?: string;
  }) => Promise<ListInputItemsResponse>;
};
