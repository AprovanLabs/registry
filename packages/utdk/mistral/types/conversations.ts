import type { AgentConversation, CodeInterpreterTool, CompletionArgs, ConversationHistory, ConversationInputs, ConversationMessages, ConversationResponse, CustomConnector, DocumentLibraryTool, FunctionTool, GuardrailConfig, ImageGenerationTool, MetadataDict, ModelConversation, ToolCallConfirmation, WebSearchPremiumTool, WebSearchTool } from "./schemas.js";

export type ConversationsOperations = {
  /**
   * Retrieve a list of conversation entities sorted by creation time.
   */
  list: (input: {
    page?: number;
    page_size?: number;
    metadata?: { [key: string]: unknown } | null;
  }) => Promise<(ModelConversation | AgentConversation)[]>;

  /**
   * Create a new conversation, using a base model or an agent and append entries. Completion and tool executions are run and the response is appended to the conversation.Use the returned conversation_id to continue the conversation.
   */
  create: (input: {
    inputs: ConversationInputs;
    stream?: false;
    store?: boolean | null;
    handoff_execution?: "client" | "server" | null;
    instructions?: string | null;
    tools?: (FunctionTool | WebSearchTool | WebSearchPremiumTool | CodeInterpreterTool | ImageGenerationTool | DocumentLibraryTool | CustomConnector)[] | null;
    completion_args?: CompletionArgs | null;
    guardrails?: (GuardrailConfig)[] | null;
    name?: string | null;
    description?: string | null;
    metadata?: MetadataDict | null;
    agent_id?: string | null;
    agent_version?: string | number | null;
    model?: string | null;
  }) => Promise<ConversationResponse>;

  /**
   * Given a conversation_id retrieve a conversation entity with its attributes.
   */
  get: (input: {
    /** ID of the conversation from which we are fetching metadata. */
    conversation_id: string;
  }) => Promise<ModelConversation | AgentConversation>;

  /**
   * Run completion on the history of the conversation and the user entries. Return the new created entries.
   */
  update: (input: {
    inputs?: ConversationInputs;
    stream?: false;
    /** Whether to store the results into our servers or not. */
    store?: boolean;
    handoff_execution?: "client" | "server";
    /** Completion arguments that will be used to generate assistant responses. Can be overridden at each message request. */
    completion_args?: CompletionArgs;
    tool_confirmations?: (ToolCallConfirmation)[] | null;
    /** ID of the conversation to which we append entries. */
    conversation_id: string;
  }) => Promise<ConversationResponse>;

  /**
   * Delete a conversation given a conversation_id.
   */
  delete: (input: {
    /** ID of the conversation from which we are fetching metadata. */
    conversation_id: string;
  }) => Promise<undefined>;

  /**
   * Given a conversation_id retrieve all the entries belonging to that conversation. The entries are sorted in the order they were appended, those can be messages, connectors or function_call.
   */
  listHistory: (input: {
    /** ID of the conversation from which we are fetching entries. */
    conversation_id: string;
  }) => Promise<ConversationHistory>;

  /**
   * Given a conversation_id retrieve all the messages belonging to that conversation. This is similar to retrieving all entries except we filter the messages only.
   */
  listMessages: (input: {
    /** ID of the conversation from which we are fetching messages. */
    conversation_id: string;
  }) => Promise<ConversationMessages>;

  /**
   * Given a conversation_id and an id, recreate a conversation from this point and run completion. A new conversation is returned with the new entries returned.
   */
  restart: (input: {
    inputs?: ConversationInputs;
    stream?: false;
    /** Whether to store the results into our servers or not. */
    store?: boolean;
    handoff_execution?: "client" | "server";
    /** Completion arguments that will be used to generate assistant responses. Can be overridden at each message request. */
    completion_args?: CompletionArgs;
    guardrails?: (GuardrailConfig)[] | null;
    /** Custom metadata for the conversation. */
    metadata?: MetadataDict | null;
    from_entry_id: string;
    /** Specific version of the agent to use when restarting. If not provided, uses the current version. */
    agent_version?: string | number | null;
    /** ID of the original conversation which is being restarted. */
    conversation_id: string;
  }) => Promise<ConversationResponse>;
};
