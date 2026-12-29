import type { CountResponseInputTokensResponse, ResponsesEasyInputMessage, ResponsesFunctionCallOutput, ResponsesFunctionTool, ResponsesFunctionToolCall, ResponsesMessage, ResponsesNamespaceTool, ResponsesOutputMessage, ResponsesReasoningItem, ResponsesSupportedReasoning, ResponsesTextConfig, ResponsesToolChoiceFunction } from "./schemas.js";

export type ResponsesOperations = {
  /**
   * Create a response.  Generate a model response from text, image, or file inputs. The response can include text, reasoning, and function calls. Set stream to true to receive Server-Sent Events.  For multi-turn conversations, send the full history in input, including prior output items and function results. Responses are not stored. Only client-executed function tools are supported.
   */
  create: (input: {
    model: string;
    input: string | (ResponsesEasyInputMessage | ResponsesMessage | ResponsesOutputMessage | ResponsesFunctionToolCall | ResponsesFunctionCallOutput | ResponsesReasoningItem)[];
    instructions?: string | null;
    parallel_tool_calls?: boolean;
    previous_response_id?: null;
    truncation?: string;
    tools?: (ResponsesFunctionTool | ResponsesNamespaceTool)[];
    tool_choice?: "none" | "auto" | "required" | ResponsesToolChoiceFunction;
    reasoning?: ResponsesSupportedReasoning | null;
    conversation?: null;
    prompt?: null;
    text?: ResponsesTextConfig | null;
    background?: boolean;
    stream?: boolean;
    store?: boolean | null;
    max_output_tokens?: number | null;
    temperature?: number | null;
    top_p?: number | null;
    metadata?: { [key: string]: string | undefined } | null;
    prompt_cache_key?: string | null;
    max_tool_calls?: number | null;
    moderation?: null;
    top_logprobs?: number | null;
    [key: string]: unknown;
  }) => Promise<ReadableStream<Uint8Array>>;

  /**
   * Count response input tokens.  Count the input tokens for a Responses request without generating a response. The count includes the supplied conversation, instructions, and tool definitions.  Use the same input, instructions, and tools that you plan to send when creating a response. For multi-turn conversations, include prior output items and function results in input.
   */
  createInputTokens: (input: {
    model: string;
    input: string | (ResponsesEasyInputMessage | ResponsesMessage | ResponsesOutputMessage | ResponsesFunctionToolCall | ResponsesFunctionCallOutput | ResponsesReasoningItem)[];
    instructions?: string | null;
    parallel_tool_calls?: boolean;
    previous_response_id?: null;
    truncation?: string;
    tools?: (ResponsesFunctionTool | ResponsesNamespaceTool)[];
    tool_choice?: "none" | "auto" | "required" | ResponsesToolChoiceFunction;
    reasoning?: ResponsesSupportedReasoning | null;
    conversation?: null;
    prompt?: null;
    text?: ResponsesTextConfig | null;
    [key: string]: unknown;
  }) => Promise<CountResponseInputTokensResponse>;
};
