import type { ListModelsResponse, Model } from "./schemas.js";

export type ModelsOperations = {
  /**
   * List all models available to the authenticating API key, including model names (ID), creation times, and pricing.
   */
  list: () => Promise<ListModelsResponse>;

  /**
   * Get information about a model with its model_id, including pricing.
   */
  get: (input: {
    /** ID of the model to get. */
    model_id: string;
  }) => Promise<Model>;
};
