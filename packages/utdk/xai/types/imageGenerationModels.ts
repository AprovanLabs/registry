import type { ImageGenerationModel, ListImageGenerationModelsResponse } from "./schemas.js";

export type ImageGenerationModelsOperations = {
  /**
   * List all image generation models available to the authenticating API key with full information. Additional information compared to /v1/models includes modalities, fingerprint and alias(es).
   */
  list: () => Promise<ListImageGenerationModelsResponse>;

  /**
   * Get full information about an image generation model with its model_id.
   */
  get: (input: {
    /** ID of the model to get. */
    model_id: string;
  }) => Promise<ImageGenerationModel>;
};
