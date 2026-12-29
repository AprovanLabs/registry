import type { EmbeddingInput, EmbeddingResponse } from "./schemas.js";

export type EmbeddingsOperations = {
  /**
   * Create an embedding vector representation corresponding to the input text. This is the endpoint for making requests to embedding models.
   */
  create: (input: {
    /** The number of dimensions the resulting output embeddings should have. */
    dimensions?: number | null;
    /** The format to return the embeddings in. Can be either `float` or `base64`. */
    encoding_format?: string | null;
    /** Input text to embed, encoded as a string or list of tokens. To embed multiple inputs in a single request, pass a list of strings or list of token lists. The total tokens in the input must not exceed the context window for the model and cannot be an empty string. If the input is a list, the maximum length of the list is 128. */
    input?: EmbeddingInput;
    /** ID of the model to use. */
    model?: string;
    /** Flag to use the new format of the API. */
    preview?: boolean | null;
    /** A unique identifier representing your end-user, which can help xAI to monitor and detect abuse. */
    user?: string | null;
  }) => Promise<EmbeddingResponse>;
};
