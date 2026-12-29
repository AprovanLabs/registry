import type { ListVideoGenerationModelsResponse, VideoGenerationModel } from "./schemas.js";

export type VideoGenerationModelsOperations = {
  /**
   * List all video generation models available to the authenticating API key with full information.
   */
  list: () => Promise<ListVideoGenerationModelsResponse>;

  /**
   * Get full information about a video generation model with its model_id.
   */
  get: (input: {
    /** ID of the model to get. */
    model_id: string;
  }) => Promise<VideoGenerationModel>;
};
