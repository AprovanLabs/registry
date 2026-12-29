import type { CollectionResponsePipelineNoPaging, CollectionResponsePipelineStageNoPaging, Pipeline, PipelineStage } from "./schemas.js";

export type PipelinesOperations = {
  /**
   * Return all pipelines for the object type specified by `{objectType}`.
   */
  list: (input: {
    objectType: string;
  }) => Promise<CollectionResponsePipelineNoPaging>;

  /**
   * Return a single pipeline object identified by its unique `{pipelineId}`.
   */
  get: (input: {
    objectType: string;
    pipelineId: string;
  }) => Promise<Pipeline>;

  /**
   * Return all the stages associated with the pipeline identified by `{pipelineId}`.
   */
  listStages: (input: {
    objectType: string;
    pipelineId: string;
  }) => Promise<CollectionResponsePipelineStageNoPaging>;

  /**
   * Retrieve a specific stage from a pipeline using its ID.
   */
  getStages: (input: {
    objectType: string;
    pipelineId: string;
    stageId: string;
  }) => Promise<PipelineStage>;
};
