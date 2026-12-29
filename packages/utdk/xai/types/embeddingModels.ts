import type { EmbeddingModel, ListEmbeddingModelsResponse } from "./schemas.js";

export type EmbeddingModelsOperations = {
  /**
   * List all embedding models available to the authenticating API key with full information. Additional information compared to /v1/models includes modalities, fingerprint and alias(es).
   */
  list: () => Promise<ListEmbeddingModelsResponse>;

  /**
   * Get full information about an embedding model with its model_id.
   */
  get: (input: {
    /** ID of the model to get. */
    model_id: string;
  }) => Promise<EmbeddingModel>;
};
