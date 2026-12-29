import type { MessageBody, MessageMetadata, MessageResponse, MessageToolChoice, SystemMessageContent } from "./schemas.js";

export type MessagesOperations = {
  /**
   * Create a messages response. This endpoint is compatible with the Anthropic API.
   */
  create: (input: {
    /** The maximum number of tokens to generate before stopping. The model may stop before the max_tokens when it reaches the stop sequence. */
    max_tokens?: number;
    /** Input messages. */
    messages?: (MessageBody)[];
    metadata?: null | MessageMetadata;
    /** Model name for the model to use. */
    model?: string;
    /** (Not supported by reasoning models) Up to 4 sequences where the API will stop generating further tokens. */
    stop_sequences?: unknown[] | null;
    /** If set, partial message deltas will be sent. Tokens will be sent as data-only server-sent events as they become available, with the stream terminated by a `data: [DONE]` message. */
    stream?: boolean | null;
    system?: null | SystemMessageContent;
    /** What sampling temperature to use, between 0 and 2. Values above 1 are sampled at 1. Higher values like 0.8 will make the output more random, while lower values like 0.2 will make it more focused and deterministic. It may not work well with reasoning models. */
    temperature?: number | null;
    tool_choice?: null | MessageToolChoice;
    /** A list of tools the model may call in JSON-schema. Currently, only functions are supported as a tool. Use this to provide a list of functions the model may generate JSON inputs for. A max of 1000 functions are supported. */
    tools?: unknown[] | null;
    /** (Unsupported) When generating next tokens, randomly selecting the next token from the k most likely options. */
    top_k?: number | null;
    /** An alternative to sampling with `temperature`, called nucleus sampling, where the model considers the results of the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered. It is generally recommended to alter this or `temperature` but not both. Values above the model's default top_p, 0.95 for Grok models, are sampled at that default. */
    top_p?: number | null;
  }) => Promise<MessageResponse>;
};
