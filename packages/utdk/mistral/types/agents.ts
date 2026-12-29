import type { Agent, AgentAliasResponse, AgentListPage, AssistantMessage, ChatCompletionResponse, CodeInterpreterTool, CompletionArgs, CustomConnector, DocumentLibraryTool, FunctionTool, GuardrailConfig, ImageGenerationTool, MetadataDict, MistralPromptMode, NamedToolChoice, Prediction, ReasoningEffort, RequestSource, RequestedServiceTier, ResponseFormat, SystemMessage, Tool, ToolChoiceEnum, ToolMessage, UserMessage, WebSearchPremiumTool, WebSearchTool } from "./schemas.js";

export type AgentsOperations = {
  /**
   * Create a new agent giving it instructions, tools, description. The agent is then available to be used as a regular assistant in a conversation or as part of an agent pool from which it can be used.
   */
  create: (input: {
    /** Instruction prompt the model will follow during the conversation. */
    instructions?: string | null;
    /** List of tools which are available to the model during the conversation. */
    tools?: (FunctionTool | WebSearchTool | WebSearchPremiumTool | CodeInterpreterTool | ImageGenerationTool | DocumentLibraryTool | CustomConnector)[];
    /** Completion arguments that will be used to generate assistant responses. Can be overridden at each message request. */
    completion_args?: CompletionArgs;
    guardrails?: (GuardrailConfig)[] | null;
    model: string;
    name: string;
    description?: string | null;
    handoffs?: (string)[] | null;
    metadata?: MetadataDict | null;
    version_message?: string | null;
  }) => Promise<Agent>;

  /**
   * Retrieve a page of agent entities. Unlike the deprecated `GET /v1/agents`, this endpoint paginates by opaque cursor and honors per-agent sharing, returning only agents the caller is authorized to see.
   */
  listPages: (input: {
    /** Number of agents per page */
    page_size?: number;
    deployment_chat?: boolean | null;
    sources?: (RequestSource)[] | null;
    /** Filter by agent name */
    name?: string | null;
    /** Search agents by name or ID */
    search?: string | null;
    id?: string | null;
    metadata?: { [key: string]: unknown } | null;
    /** Opaque cursor from a previous response's next_page_token. When set, results page forward from the cursor. */
    page_token?: string | null;
  }) => Promise<AgentListPage>;

  /**
   * Given an agent, retrieve an agent entity with its attributes. The agent_version parameter can be an integer version number or a string alias.
   */
  get: (input: {
    agent_id: string;
    agent_version?: number | string | null;
  }) => Promise<Agent>;

  /**
   * Update an agent attributes and create a new version.
   */
  update: (input: {
    /** Instruction prompt the model will follow during the conversation. */
    instructions?: string | null;
    /** List of tools which are available to the model during the conversation. */
    tools?: (FunctionTool | WebSearchTool | WebSearchPremiumTool | CodeInterpreterTool | ImageGenerationTool | DocumentLibraryTool | CustomConnector)[];
    /** Completion arguments that will be used to generate assistant responses. Can be overridden at each message request. */
    completion_args?: CompletionArgs;
    guardrails?: (GuardrailConfig)[] | null;
    model?: string | null;
    name?: string | null;
    description?: string | null;
    handoffs?: (string)[] | null;
    deployment_chat?: boolean | null;
    metadata?: MetadataDict | null;
    version_message?: string | null;
    agent_id: string;
  }) => Promise<Agent>;

  /**
   * Delete an agent entity.
   */
  delete: (input: {
    agent_id: string;
  }) => Promise<undefined>;

  /**
   * Switch the version of an agent.
   */
  updateVersion: (input: {
    agent_id: string;
    version: number;
  }) => Promise<Agent>;

  /**
   * Retrieve all versions for a specific agent with full agent context. Supports pagination.
   */
  listVersions: (input: {
    agent_id: string;
    /** Page number (0-indexed) */
    page?: number;
    /** Number of versions per page */
    page_size?: number;
  }) => Promise<(Agent)[]>;

  /**
   * Get a specific agent version by version number.
   */
  getVersions: (input: {
    agent_id: string;
    version: string;
  }) => Promise<Agent>;

  /**
   * Retrieve all version aliases for a specific agent.
   */
  listAliases: (input: {
    agent_id: string;
  }) => Promise<(AgentAliasResponse)[]>;

  /**
   * Create a new alias or update an existing alias to point to a specific version. Aliases are unique per agent and can be reassigned to different versions.
   */
  setAliases: (input: {
    agent_id: string;
    alias: string;
    version: number;
  }) => Promise<AgentAliasResponse>;

  /**
   * Delete an existing alias for an agent.
   */
  clearAliases: (input: {
    agent_id: string;
    alias: string;
  }) => Promise<undefined>;

  /**
   * Agents Completion
   */
  createCompletions: (input: {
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
    tools?: (Tool | ImageGenerationTool | DocumentLibraryTool | CustomConnector)[] | null;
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
    parallel_tool_calls?: boolean;
    reasoning_effort?: ReasoningEffort | null;
    /** Allows toggling between the reasoning mode and no system prompt. When set to `reasoning` the system prompt for reasoning models will be used. */
    prompt_mode?: MistralPromptMode | null;
    guardrails?: (GuardrailConfig)[] | null;
    prompt_cache_key?: string | null;
    /** Use auto to request priority capacity with standard fallback. Use priority or fast to require priority capacity. No entitlement returns 403, exhausted priority limits return 429, and unavailable priority service returns 503. Priority requires an enabled model and an available allocation. Use standard_only to request standard capacity. An omitted field selects standard capacity, unless the customer is configured to default to auto. */
    service_tier?: RequestedServiceTier | null;
    /** The ID of the agent to use for this completion. */
    agent_id: string;
  }) => Promise<ChatCompletionResponse>;
};
