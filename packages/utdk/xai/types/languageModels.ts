import type { LanguageModel, ListLanguageModelsResponse } from "./schemas.js";

export type LanguageModelsOperations = {
  /**
   * List all chat and image understanding models available to the authenticating API key with full information. Additional information compared to /v1/models includes modalities, fingerprint and alias(es).
   */
  list: () => Promise<ListLanguageModelsResponse>;

  /**
   * Get full information about a chat or image understanding model with its model_id.
   */
  get: (input: {
    /** ID of the model to get. */
    model_id: string;
  }) => Promise<LanguageModel>;
};
