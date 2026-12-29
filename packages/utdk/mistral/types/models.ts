import type { BaseModelCard, DeleteModelResponse, FtModelCard, ModelList } from "./schemas.js";

export type ModelsOperations = {
  /**
   * List all models available to the user.
   */
  list: (input: {
    provider?: string | null;
    model?: string | null;
  }) => Promise<ModelList>;

  /**
   * Retrieve information about a model.
   */
  get: (input: {
    /** The ID of the model to retrieve. */
    model_id: string;
  }) => Promise<BaseModelCard | FtModelCard>;

  /**
   * Delete a fine-tuned model.
   */
  delete: (input: {
    /** The ID of the model to delete. */
    model_id: string;
  }) => Promise<DeleteModelResponse>;
};
