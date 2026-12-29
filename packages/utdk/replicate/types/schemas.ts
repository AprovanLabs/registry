export type SchemasCollectionListItem = {
  /** A description of the collection */
  description: string;
  /** The name of the collection */
  name: string;
  /** The slug of the collection (lowercase with dashes) */
  slug: string;
};

export type SchemasCollectionResponse = {
  /** A description of the collection */
  description: string;
  /** The full description of the collection in markdown format */
  full_description?: string | null;
  /** The models in this collection */
  models: (SchemasModelResponse)[];
  /** The name of the collection */
  name: string;
  /** The slug of the collection (lowercase with dashes) */
  slug: string;
};

export type SchemasDeploymentResponse = {
  current_release?: { configuration?: { hardware?: string; max_instances?: number; min_instances?: number }; created_at?: string; created_by?: { avatar_url?: string; github_url?: string; name?: string; type: "organization" | "user"; username: string }; model?: string; number?: number; version?: string };
  /** The name of the deployment. */
  name?: string;
  /** The owner of the deployment. */
  owner?: string;
};

/** A file resource */
export type SchemasFileResponse = {
  /** A dictionary of checksums for the file keyed by the algorithm name */
  checksums: { sha256?: string };
  /** The content / MIME type of the file */
  content_type: string;
  /** When the file was created */
  created_at: string;
  /** When the file expires */
  expires_at: string;
  /** A unique, randomly-generated identifier for the file resource */
  id: string;
  /** Metadata provided by user when the file was created */
  metadata: { [key: string]: unknown };
  /** The length of the file in bytes */
  size: number;
  /** A dictionary of URLs associated with the file resource */
  urls: { get?: string };
};

export type SchemasModelResponse = {
  /** A URL for the model's cover image */
  cover_image_url?: string | null;
  /** The model's default example prediction */
  default_example?: { [key: string]: unknown } | null;
  /** A description of the model */
  description?: string | null;
  /** A URL for the model's source code on GitHub */
  github_url?: string | null;
  /** Boolean indicating whether the model is officially maintained by Replicate. Official models are always on, have stable API interfaces, and predictable pricing. */
  is_official?: boolean;
  /** The model's latest version */
  latest_version?: { [key: string]: unknown } | null;
  /** A URL for the model's license */
  license_url?: string | null;
  /** The name of the model */
  name?: string;
  /** The name of the user or organization that owns the model */
  owner?: string;
  /** A URL for the model's paper */
  paper_url?: string | null;
  /** The number of times the model has been run */
  run_count?: number;
  /** The URL of the model on Replicate */
  url?: string;
  /** Whether the model is public or private */
  visibility?: "public" | "private";
};

export type SchemasPageResponse = {
  /** URL path to the page */
  href: string;
  /** Title of the page */
  name: string;
};

export type SchemasPaginatedCollectionResponse = {
  /** A URL pointing to the next page of collection objects, if any */
  next?: string | null;
  /** A URL pointing to the previous page of collection objects, if any */
  previous?: string | null;
  /** An array of collection objects */
  results?: (SchemasCollectionListItem)[];
};

export type SchemasPaginatedModelResponse = {
  /** A URL pointing to the next page of model objects, if any */
  next?: string | null;
  /** A URL pointing to the previous page of model objects, if any */
  previous?: string | null;
  /** An array of model objects */
  results?: (SchemasModelResponse)[];
};

export type SchemasPaginatedPredictionResponse = {
  /** A URL pointing to the next page of prediction objects, if any */
  next?: string | null;
  /** A URL pointing to the previous page of prediction objects, if any */
  previous?: string | null;
  /** An array of prediction objects */
  results?: (SchemasPredictionResponse)[];
};

export type SchemasPaginatedVersionResponse = {
  /** A URL pointing to the next page of version objects, if any */
  next?: string | null;
  /** A URL pointing to the previous page of version objects, if any */
  previous?: string | null;
  /** An array of version objects */
  results?: (SchemasVersionResponse)[];
};

export type SchemasPredictionRequest = {
  /** The model's input as a JSON object. The input schema depends on what model you are running. To see the available inputs, click the "API" tab on the model you are running or [get the model version](#models.versions.get) and look at its `openapi_schema` property. For example, [stability-ai/sdxl](https://replicate.com/stability-ai/sdxl) takes `prompt` as an input.  Files should be passed as HTTP URLs or data URLs.  Use an HTTP URL when:  - you have a large file > 256kb - you want to be able to use the file multiple times - you want your prediction metadata to be associable with your input files  Use a data URL when:  - you have a small file <= 256kb - you don't want to upload and host the file somewhere - you don't need to use the file again (Replicate will not store it)  */
  input: { [key: string]: unknown };
  /** **This field is deprecated.**  Request a URL to receive streaming output using [server-sent events (SSE)](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events).  This field is no longer needed as the returned prediction will always have a `stream` entry in its `urls` property if the model supports streaming.  */
  stream?: boolean;
  /** An HTTPS URL for receiving a webhook when the prediction has new output. The webhook will be a POST request where the request body is the same as the response body of the [get prediction](#predictions.get) operation. If there are network problems, we will retry the webhook a few times, so make sure it can be safely called more than once. Replicate will not follow redirects when sending webhook requests to your service, so be sure to specify a URL that will resolve without redirecting.  */
  webhook?: string;
  /** By default, we will send requests to your webhook URL whenever there are new outputs or the prediction has finished. You can change which events trigger webhook requests by specifying `webhook_events_filter` in the prediction request:  - `start`: immediately on prediction start - `output`: each time a prediction generates an output (note that predictions can generate multiple outputs) - `logs`: each time log output is generated by a prediction - `completed`: when the prediction reaches a terminal state (succeeded/canceled/failed)  For example, if you only wanted requests to be sent at the start and end of the prediction, you would provide:  ```json {   "input": {     "text": "Alice"   },   "webhook": "https://example.com/my-webhook",   "webhook_events_filter": ["start", "completed"] } ```  Requests for event types `output` and `logs` will be sent at most once every 500ms. If you request `start` and `completed` webhooks, then they'll always be sent regardless of throttling.  */
  webhook_events_filter?: ("start" | "output" | "logs" | "completed")[];
};

export type SchemasPredictionResponse = {
  /** The time that the model completed the prediction and all outputs were uploaded */
  completed_at?: string;
  /** The time that the prediction was created */
  created_at: string;
  /** Whether the prediction output has been deleted */
  data_removed: boolean;
  /** The absolute time at which the prediction will be automatically canceled if it has not completed */
  deadline?: string;
  /** The name of the deployment that created the prediction */
  deployment?: string;
  /** An error string if the model status is `"failed"` */
  error: string | null;
  id: string;
  /** The prediction input */
  input: { [key: string]: unknown };
  /** The log output from the model */
  logs?: string;
  /** Additional metrics associated with the prediction */
  metrics?: { total_time?: number; [key: string]: unknown };
  /** The name of the model that created the prediction */
  model: string;
  /** The prediction output, which can be any JSON-serializable value, depending on the model */
  output: unknown;
  /** Indicates how the prediction was created */
  source?: "web" | "api";
  /** The time that the model began the prediction */
  started_at?: string;
  /** The prediction status. `canceled` means the prediction was canceled (either by the user or because it reached its deadline while running). `aborted` means the prediction was terminated before it started running (for example, when a deadline is reached before the prediction starts).  */
  status: "starting" | "processing" | "succeeded" | "failed" | "canceled" | "aborted";
  /** URLs for working with the prediction */
  urls: { cancel: string; get: string; stream?: string; web: string };
  version: string | "hidden";
};

export type SchemasSearchCollectionResponse = {
  /** A description of the collection */
  description: string;
  /** Array of model names in the collection */
  models?: (string)[] | null;
  /** The name of the collection */
  name: string;
  /** The slug of the collection (lowercase with dashes) */
  slug: string;
};

export type SchemasSearchModelMetadataResponse = {
  /** AI-generated detailed description of the model */
  generated_description?: string | null;
  /** Search relevance score */
  score?: number | null;
  /** Array of descriptive tags for the model */
  tags?: (string)[];
};

export type SchemasSearchResponse = {
  /** Array of collections that match the search query */
  collections: (SchemasSearchCollectionResponse)[];
  /** Array of models that match the search query, each containing model data and extra metadata */
  models: ({ metadata: SchemasSearchModelMetadataResponse; model: SchemasModelResponse })[];
  /** Array of Replicate documentation pages that match the search query */
  pages: (SchemasPageResponse)[];
  /** The search term that was evaluated */
  query: string;
};

export type SchemasTrainingRequest = {
  /** A string representing the desired model to push to in the format `{destination_model_owner}/{destination_model_name}`. This should be an existing model owned by the user or organization making the API request. If the destination is invalid, the server will return an appropriate 4XX response.  */
  destination: string;
  /** An object containing inputs to the Cog model's `train()` function.  */
  input: { [key: string]: unknown };
  /** An HTTPS URL for receiving a webhook when the training completes. The webhook will be a POST request where the request body is the same as the response body of the [get training](#trainings.get) operation. If there are network problems, we will retry the webhook a few times, so make sure it can be safely called more than once. Replicate will not follow redirects when sending webhook requests to your service, so be sure to specify a URL that will resolve without redirecting. */
  webhook?: string;
  /** By default, we will send requests to your webhook URL whenever there are new outputs or the training has finished. You can change which events trigger webhook requests by specifying `webhook_events_filter` in the training request:  - `start`: immediately on training start - `output`: each time a training generates an output (note that trainings can generate multiple outputs) - `logs`: each time log output is generated by a training - `completed`: when the training reaches a terminal state (succeeded/canceled/failed)  For example, if you only wanted requests to be sent at the start and end of the training, you would provide:  ```json {   "destination": "my-organization/my-model",   "input": {     "text": "Alice"   },   "webhook": "https://example.com/my-webhook",   "webhook_events_filter": ["start", "completed"] } ```  Requests for event types `output` and `logs` will be sent at most once every 500ms. If you request `start` and `completed` webhooks, then they'll always be sent regardless of throttling.  */
  webhook_events_filter?: ("start" | "output" | "logs" | "completed")[];
};

export type SchemasTrainingResponse = {
  /** The time when the training completed */
  completed_at?: string;
  /** The time when the training was created */
  created_at?: string;
  /** Error message if the training failed */
  error?: string | null;
  /** The unique ID of the training */
  id?: string;
  /** The input parameters used for the training */
  input?: { [key: string]: unknown };
  /** The logs from the training process */
  logs?: string;
  /** Metrics about the training process */
  metrics?: { predict_time?: number; total_time?: number };
  /** The name of the model in the format owner/name */
  model?: string;
  /** The output of the training process */
  output?: { version?: string; weights?: string };
  /** How the training was created */
  source?: "web" | "api";
  /** The time when the training started */
  started_at?: string;
  /** The current status of the training. `canceled` means the training was canceled (either by the user or because it reached its deadline while running). `aborted` means the training was terminated before it started running (for example, when a deadline is reached before the training starts).  */
  status?: "starting" | "processing" | "succeeded" | "failed" | "canceled" | "aborted";
  /** URLs for interacting with the training */
  urls?: { cancel?: string; get?: string };
  /** The ID of the model version used for training */
  version?: string;
};

export type SchemasVersionPredictionRequest = {
  /** The model's input as a JSON object. The input schema depends on what model you are running. To see the available inputs, click the "API" tab on the model you are running or [get the model version](#models.versions.get) and look at its `openapi_schema` property. For example, [stability-ai/sdxl](https://replicate.com/stability-ai/sdxl) takes `prompt` as an input.  Files should be passed as HTTP URLs or data URLs.  Use an HTTP URL when:  - you have a large file > 256kb - you want to be able to use the file multiple times - you want your prediction metadata to be associable with your input files  Use a data URL when:  - you have a small file <= 256kb - you don't want to upload and host the file somewhere - you don't need to use the file again (Replicate will not store it)  */
  input: { [key: string]: unknown };
  /** **This field is deprecated.**  Request a URL to receive streaming output using [server-sent events (SSE)](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events).  This field is no longer needed as the returned prediction will always have a `stream` entry in its `urls` property if the model supports streaming.  */
  stream?: boolean;
  /** The identifier for the model or model version that you want to run. This can be specified in a few different formats:  - `{owner_name}/{model_name}` - Use this format for [official models](https://replicate.com/docs/topics/models/official-models). For example, `black-forest-labs/flux-schnell`. For all other models, the specific version is required. - `{owner_name}/{model_name}:{version_id}` - The owner and model name, plus the full 64-character version ID. For example, `replicate/hello-world:9dcd6d78e7c6560c340d916fe32e9f24aabfa331e5cce95fe31f77fb03121426`. - `{version_id}` - Just the 64-character version ID. For example, `9dcd6d78e7c6560c340d916fe32e9f24aabfa331e5cce95fe31f77fb03121426`  */
  version: string;
  /** An HTTPS URL for receiving a webhook when the prediction has new output. The webhook will be a POST request where the request body is the same as the response body of the [get prediction](#predictions.get) operation. If there are network problems, we will retry the webhook a few times, so make sure it can be safely called more than once. Replicate will not follow redirects when sending webhook requests to your service, so be sure to specify a URL that will resolve without redirecting.  */
  webhook?: string;
  /** By default, we will send requests to your webhook URL whenever there are new outputs or the prediction has finished. You can change which events trigger webhook requests by specifying `webhook_events_filter` in the prediction request:  - `start`: immediately on prediction start - `output`: each time a prediction generates an output (note that predictions can generate multiple outputs) - `logs`: each time log output is generated by a prediction - `completed`: when the prediction reaches a terminal state (succeeded/canceled/failed)  For example, if you only wanted requests to be sent at the start and end of the prediction, you would provide:  ```json {   "version": "5c7d5dc6dd8bf75c1acaa8565735e7986bc5b66206b55cca93cb72c9bf15ccaa",   "input": {     "text": "Alice"   },   "webhook": "https://example.com/my-webhook",   "webhook_events_filter": ["start", "completed"] } ```  Requests for event types `output` and `logs` will be sent at most once every 500ms. If you request `start` and `completed` webhooks, then they'll always be sent regardless of throttling.  */
  webhook_events_filter?: ("start" | "output" | "logs" | "completed")[];
};

export type SchemasVersionResponse = {
  /** The version of Cog used to create this version */
  cog_version?: string | null;
  /** The date and time the version was created */
  created_at?: string;
  /** The ID of the version */
  id?: string;
  /** The OpenAPI schema for the model's inputs and outputs */
  openapi_schema?: { [key: string]: unknown } | null;
};
