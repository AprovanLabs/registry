import type { AssistantMessage, ChatClassificationRequestInputs, ClassificationResponse, CustomConnector, DocumentLibraryTool, GuardrailConfig, ImageGenerationTool, MistralPromptMode, ModerationResponse, NamedToolChoice, Prediction, ReasoningEffort, RequestedServiceTier, ResponseFormat, SystemMessage, Tool, ToolChoiceEnum, ToolMessage, UserMessage } from "./schemas.js";

export type ChatOperations = {
  /**
   * Chat Completion
   */
  createCompletions: (input: {
    /** ID of the model to use. You can use the [List Available Models](/api/#tag/models/operation/list_models_v1_models_get) API to see all of your available models, or see our [Model overview](/models) for model descriptions. */
    model: string;
    /** What sampling temperature to use, we recommend between 0.0 and 0.7. Higher values like 0.7 will make the output more random, while lower values like 0.2 will make it more focused and deterministic. We generally recommend altering this or `top_p` but not both. The default value varies depending on the model you are targeting. Call the `/models` endpoint to retrieve the appropriate value. */
    temperature?: number | null;
    /** Nucleus sampling, where the model considers the results of the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered. We generally recommend altering this or `temperature` but not both. */
    top_p?: number | null;
    /** The maximum number of tokens to generate in the completion. The token count of your prompt plus `max_tokens` cannot exceed the model's context length. */
    max_tokens?: number | null;
    /** Whether to stream back partial progress. If set, tokens will be sent as data-only server-side events as they become available, with the stream terminated by a data: [DONE] message. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON. */
    stream?: boolean;
    /** Stop generation if this token is detected. Or if one of these tokens is detected when providing an array */
    stop?: string | (string)[] | null;
    /** The seed to use for random sampling. If set, different calls will generate deterministic results. */
    random_seed?: number | null;
    metadata?: { [key: string]: unknown } | null;
    /** The prompt(s) to generate completions for, encoded as a list of dict with role and content. */
    messages: (SystemMessage | UserMessage | AssistantMessage | ToolMessage)[];
    response_format?: ResponseFormat;
    /** A list of tools the model may call. Use this to provide a list of functions the model may generate JSON inputs for. */
    tools?: (Tool | ImageGenerationTool | DocumentLibraryTool | CustomConnector)[] | null;
    /** Controls which (if any) tool is called by the model. `none` means the model will not call any tool and instead generates a message. `auto` means the model can pick between generating a message or calling one or more tools. `any` or `required` means the model must call one or more tools. Specifying a particular tool via `{"type": "function", "function": {"name": "my_function"}}` forces the model to call that tool. */
    tool_choice?: ToolChoiceEnum | NamedToolChoice;
    /** The `presence_penalty` determines how much the model penalizes the repetition of words or phrases. A higher presence penalty encourages the model to use a wider variety of words and phrases, making the output more diverse and creative. */
    presence_penalty?: number | null;
    /** The `frequency_penalty` penalizes the repetition of words based on their frequency in the generated text. A higher frequency penalty discourages the model from repeating words that have already appeared frequently in the output, promoting diversity and reducing repetition. */
    frequency_penalty?: number | null;
    min_tokens?: number | null;
    repetition_penalty?: number | null;
    top_k?: number | null;
    logprobs?: boolean | null;
    top_logprobs?: number | null;
    prompt_logprobs?: boolean | null;
    top_prompt_logprobs?: number | null;
    /** Number of completions to return for each request, input tokens are only billed once. */
    n?: number | null;
    /** Deprecated: the API accepts this field but ignores it, and it will be removed in a future major version. */
    prediction?: Prediction;
    /** Whether to enable parallel function calling during tool use, when enabled the model can call multiple tools in parallel. */
    parallel_tool_calls?: boolean;
    reasoning_effort?: ReasoningEffort | null;
    /** Allows toggling between the reasoning mode and no system prompt. When set to `reasoning` the system prompt for reasoning models will be used. */
    prompt_mode?: MistralPromptMode | null;
    guardrails?: (GuardrailConfig)[] | null;
    prompt_cache_key?: string | null;
    /** Use auto to request priority capacity with standard fallback. Use priority or fast to require priority capacity. No entitlement returns 403, exhausted priority limits return 429, and unavailable priority service returns 503. Priority requires an enabled model and an available allocation. Use standard_only to request standard capacity. An omitted field selects standard capacity, unless the customer is configured to default to auto. */
    service_tier?: RequestedServiceTier | null;
    /** Set to true to watermark the generated text. */
    watermarking?: boolean | null;
    /** Whether to inject a safety prompt before all conversations. */
    safe_prompt?: boolean;
  }) => Promise<ReadableStream<Uint8Array>>;

  /**
   * Chat Moderations
   */
  createModerations: (input: {
    /** Chat to classify. */
    input: (SystemMessage | UserMessage | AssistantMessage | ToolMessage)[] | ((SystemMessage | UserMessage | AssistantMessage | ToolMessage)[])[];
    model: string;
  }) => Promise<ModerationResponse>;

  /**
   * Chat Classifications
   */
  createClassifications: (input: {
    model: string;
    input: ChatClassificationRequestInputs;
  }) => Promise<ClassificationResponse>;
};
