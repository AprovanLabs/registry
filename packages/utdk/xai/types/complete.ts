import type { CompleteResponse, MessageMetadata } from "./schemas.js";

export type CompleteOperations = {
  /**
   * (Legacy - Not supported by reasoning models) Create a text completion response. This endpoint is compatible with the Anthropic API.
   */
  create: (input: {
    /** The maximum number of tokens to generate before stopping. */
    max_tokens_to_sample?: number;
    metadata?: null | MessageMetadata;
    /** Model to use for completion. */
    model?: string;
    /** Prompt for the model to perform completion on. */
    prompt?: string;
    /** (Not supported by reasoning models) Up to 4 sequences where the API will stop generating further tokens. */
    stop_sequences?: unknown[] | null;
    /** (Unsupported) If set, partial message deltas will be sent. Tokens will be sent as data-only server-sent events as they become available, with the stream terminated by a `data: [DONE]` message. */
    stream?: boolean | null;
    /** What sampling temperature to use, between 0 and 2. Higher values like 0.8 will make the output more random, while lower values like 0.2 will make it more focused and deterministic. */
    temperature?: number | null;
    /** (Unsupported) When generating next tokens, randomly selecting the next token from the k most likely options. */
    top_k?: number | null;
    /** An alternative to sampling with `temperature`, called nucleus sampling, where the model considers the results of the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered. It is generally recommended to alter this or `temperature` but not both. */
    top_p?: number | null;
  }) => Promise<CompleteResponse>;
};
