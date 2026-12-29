import type { AudioChunk, EmbeddingDtype, EmbeddingInput, EmbeddingResponse, EncodingFormat, ImageUrlChunk } from "./schemas.js";

export type EmbeddingsOperations = {
  /**
   * Embeddings
   */
  create: (input: {
    /** ID of the model to use. */
    model: string;
    metadata?: { [key: string]: unknown } | null;
    /** The dimension of the output embeddings when feature available. If not provided, a default output dimension will be used. */
    output_dimension?: number | null;
    /** The data type of the output embeddings when feature available. If not provided, a default output data type will be used. */
    output_dtype?: EmbeddingDtype;
    /** The format of embeddings in the response. */
    encoding_format?: EncodingFormat;
    /** Text to embed. */
    input: string | ImageUrlChunk | AudioChunk | (string)[] | (EmbeddingInput)[];
  }) => Promise<EmbeddingResponse>;
};
