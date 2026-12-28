import type { InputMessage, ModelInfo, Tool } from "./schemas.js";

export type AnthropicClient = {
  /**
   * Send a structured list of input messages and receive the model's response. Supports streaming via `stream: true` (SSE).
   */
  createMessage: (input: {
    /** Model id, e.g. claude-opus-4-8 */
    model: string;
    max_tokens: number;
    messages: (InputMessage)[];
    system?: string;
    thinking?: { type?: "adaptive" | "disabled"; display?: "summarized" | "omitted" };
    output_config?: { effort?: "low" | "medium" | "high" | "xhigh" | "max"; [key: string]: unknown };
    tools?: (Tool)[];
    tool_choice?: { [key: string]: unknown };
    stop_sequences?: (string)[];
    stream?: boolean;
    metadata?: { user_id?: string };
    /** API version date */
    "anthropic-version"?: string;
  }, options?: { headers: { "anthropic-version": string } }) => Promise<ReadableStream<Uint8Array>>;

  /**
   * Count the number of input tokens a Messages API request would consume, without creating it.
   */
  countTokens: (input: {
    model: string;
    messages: (InputMessage)[];
    system?: string;
    tools?: (Tool)[];
    /** API version date */
    "anthropic-version"?: string;
  }, options?: { headers: { "anthropic-version": string } }) => Promise<{ input_tokens: number }>;

  /**
   * List available models, most recent first.
   */
  listModels: (input: {
    limit?: number;
    before_id?: string;
    after_id?: string;
    /** API version date */
    "anthropic-version"?: string;
  }, options?: { headers: { "anthropic-version": string } }) => Promise<{ data: (ModelInfo)[]; has_more: boolean; first_id?: string | null; last_id?: string | null }>;

  /**
   * Get a model
   */
  getModel: (input: {
    /** Model identifier or alias, e.g. claude-opus-4-8 */
    model_id: string;
    /** API version date */
    "anthropic-version"?: string;
  }, options?: { headers: { "anthropic-version": string } }) => Promise<ModelInfo>;
};

export * from "./schemas.js";
