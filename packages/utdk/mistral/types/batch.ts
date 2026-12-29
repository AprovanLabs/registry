import type { ApiEndpoint, BatchJob, BatchJobStatus, BatchRequest, DeleteBatchJobResponse, ListBatchJobsResponse } from "./schemas.js";

export type BatchOperations = {
  /**
   * Get a list of batch jobs for your organization and user.
   */
  listJobs: (input: {
    page?: number;
    page_size?: number;
    model?: string | null;
    agent_id?: string | null;
    metadata?: { [key: string]: unknown } | null;
    created_after?: string | null;
    created_by_me?: boolean;
    status?: (BatchJobStatus)[] | null;
    order_by?: "created" | "-created";
  }) => Promise<ListBatchJobsResponse>;

  /**
   * Create a new batch job, it will be queued for processing.
   */
  createJobs: (input: {
    /** A list of `.jsonl` files for batch inference. Each line must be a JSON object with a `body` field containing the request payload: ```json {"custom_id": "0", "body": {"max_tokens": 100, "messages": [{"role": "user", "content": "What is the best French cheese?"}]}} {"custom_id": "1", "body": {"max_tokens": 100, "messages": [{"role": "user", "content": "What is the best French wine?"}]}} ``` */
    input_files?: (string)[] | null;
    requests?: (BatchRequest)[] | null;
    /** The endpoint to be used for batch inference. */
    endpoint: ApiEndpoint;
    /** The model to be used for batch inference. */
    model?: string | null;
    /** In case you want to use a specific agent from the **deprecated** agents api for batch inference, you can specify the agent ID here. */
    agent_id?: string | null;
    /** The metadata of your choice to be associated with the batch inference job. */
    metadata?: { [key: string]: string | undefined } | null;
    /** The timeout in hours for the batch inference job. */
    timeout_hours?: number;
  }) => Promise<BatchJob>;

  /**
   * Get a batch job details by its UUID.  Args:     inline: If True, return results inline in the response.
   */
  getJobs: (input: {
    job_id: string;
    inline?: boolean | null;
  }) => Promise<BatchJob>;

  /**
   * Request the deletion of a batch job.
   */
  deleteJobs: (input: {
    job_id: string;
  }) => Promise<DeleteBatchJobResponse>;

  /**
   * Request the cancellation of a batch job.
   */
  cancelJobs: (input: {
    job_id: string;
  }) => Promise<BatchJob>;
};
