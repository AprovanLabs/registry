import type { ChunkingConfig, Content, CustomMetadata, EmbedContentBatch, EmbedContentConfig, EmbedContentRequest, GenerateContentBatch, GenerateContentRequest, GenerationConfig, InputConfig, InputEmbedContentConfig, RequestCacheControl, SafetySetting, ServiceTier, TaskType, Tool, ToolConfig } from "./schemas.js";

export type GeminiClient = {
  /**
   * Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.
   */
  listBatches: (input: {
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
    /** The standard list filter. */
    filter?: string;
    /** The standard list page size. */
    pageSize?: number;
    /** The standard list page token. */
    pageToken?: string;
    /** When set to `true`, operations that are reachable are returned as normal, and those that are unreachable are returned in the ListOperationsResponse.unreachable field.  This can only be `true` when reading across collections. For example, when `parent` is set to `"projects/example/locations/-"`.  This field is not supported by default and will result in an `UNIMPLEMENTED` error if set unless explicitly documented otherwise in service or product specific documentation. */
    returnPartialSuccess?: boolean;
  }) => Promise<unknown>;

  /**
   * Reads CachedContent resource.
   */
  getCachedContent: (input: {
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    id: string;
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
  }) => Promise<unknown>;

  /**
   * Updates CachedContent resource (only expiration is updatable).
   */
  updateCachedContent: (input: {
    /** Required. Immutable. The name of the `Model` to use for cached content Format: `models/{model}` */
    model: string;
    /** Optional. Input only. Immutable. The content to cache. */
    contents?: (Content)[];
    /** Optional. Input only. Immutable. Developer set system instruction. Currently text only. */
    systemInstruction?: Content;
    /** Optional. Input only. Immutable. A list of `Tools` the model may use to generate the next response */
    tools?: (Tool)[];
    /** Timestamp in UTC of when this resource is considered expired. This is *always* provided on output, regardless of what was sent on input. */
    expireTime?: string;
    /** Optional. Input only. Immutable. Tool config. This config is shared for all tools. */
    toolConfig?: ToolConfig;
    /** Optional. Immutable. The user-generated meaningful display name of the cached content. Maximum 128 Unicode characters. */
    displayName?: string;
    /** Input only. New TTL for this resource, input only. */
    ttl?: string;
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    id: string;
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
    /** The list of fields to update. */
    updateMask?: string;
  }) => Promise<unknown>;

  /**
   * Deletes CachedContent resource.
   */
  deleteCachedContent: (input: {
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    id: string;
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
  }) => Promise<unknown>;

  /**
   * Generates a text embedding vector from the input `Content` using the specified [Gemini Embedding model](https://aistudio.google.com/docs/models#specialized-task-models).
   */
  embedContent: (input: {
    /** Optional. Configuration for the EmbedContent request. */
    embedContentConfig?: EmbedContentConfig;
    /** Required. The content to embed. Only the `parts.text` fields will be counted. */
    content: Content;
    /** Optional. Deprecated: Please use EmbedContentConfig.title instead. An optional title for the text. Only applicable when TaskType is `RETRIEVAL_DOCUMENT`.  Note: Specifying a `title` for `RETRIEVAL_DOCUMENT` provides better quality embeddings for retrieval. */
    title?: string;
    /** Optional. Deprecated: Please use EmbedContentConfig.task_type instead. Optional task type for which the embeddings will be used. Not supported on earlier models (`models/embedding-001`). */
    taskType?: TaskType;
    /** Optional. Deprecated: Please use EmbedContentConfig.output_dimensionality instead. Optional reduced dimension for the output embedding. If set, excessive values in the output embedding are truncated from the end. Supported by newer models since 2024 only. You cannot set this value if using the earlier model (`models/embedding-001`). */
    outputDimensionality?: number;
    /** Required. The model's resource name. This serves as an ID for the Model to use.  This name should match a model name returned by the `ListModels` method.  Format: `models/{model}` */
    model: string;
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    pathModel: string;
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
  }, options?: { params: { model: string } }) => Promise<unknown>;

  /**
   * Lists all `Document`s in a `Corpus`.
   */
  listDocuments: (input: {
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    fileSearchStore: string;
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
    /** Optional. The maximum number of `Document`s to return (per page). The service may return fewer `Document`s.  If unspecified, at most 10 `Document`s will be returned. The maximum size limit is 20 `Document`s per page. */
    pageSize?: number;
    /** Optional. A page token, received from a previous `ListDocuments` call.  Provide the `next_page_token` returned in the response as an argument to the next request to retrieve the next page.  When paginating, all other parameters provided to `ListDocuments` must match the call that provided the page token. */
    pageToken?: string;
  }) => Promise<unknown>;

  /**
   * Runs a model's tokenizer on input `Content` and returns the token count. Refer to the [tokens guide](https://aistudio.google.com/docs/tokens) to learn more about tokens.
   */
  countTokens: (input: {
    /** Optional. The input given to the model as a prompt. This field is ignored when `generate_content_request` is set. */
    contents?: (Content)[];
    /** Optional. The overall input given to the `Model`. This includes the prompt as well as other model steering information like [system instructions](https://aistudio.google.com/docs/text-generation#system-instructions), and/or function declarations for [function calling](https://aistudio.google.com/docs/function-calling). `Model`s/`Content`s and `generate_content_request`s are mutually exclusive. You can either send `Model` + `Content`s or a `generate_content_request`, but never both. */
    generateContentRequest?: GenerateContentRequest;
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    model: string;
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
  }) => Promise<unknown>;

  /**
   * Lists the metadata for `File`s owned by the requesting project.
   */
  listFiles: (input: {
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
    /** Optional. Maximum number of `File`s to return per page. If unspecified, defaults to 10. Maximum `page_size` is 100. */
    pageSize?: number;
    /** Optional. A page token from a previous `ListFiles` call. */
    pageToken?: string;
  }) => Promise<unknown>;

  /**
   * Generates multiple embedding vectors from the input `Content` which consists of a batch of strings represented as `EmbedContentRequest` objects.
   */
  batchEmbedContents: (input: {
    /** Required. Embed requests for the batch. The model in each of these requests must match the model specified `BatchEmbedContentsRequest.model`. */
    requests: (EmbedContentRequest)[];
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    model: string;
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
  }) => Promise<unknown>;

  /**
   * Enqueues a batch of `EmbedContent` requests for batch processing. We have a `BatchEmbedContents` handler in `GenerativeService`, but it was synchronized. So we name this one to be `Async` to avoid confusion.
   */
  asyncBatchEmbedContent: (input: {
    /** Required. The batch to create. */
    batch: EmbedContentBatch;
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    model: string;
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
  }) => Promise<unknown>;

  /**
   * Deprecated: Same as Predict but returns an LRO. Use the Interactions API instead.
   */
  predictLongRunning: (input: {
    /** Required. The instances that are the input to the prediction call. */
    instances: (unknown)[];
    /** Optional. The parameters that govern the prediction call. */
    parameters?: unknown;
    /** Optional. Labels with user-defined metadata for the request.  Optional. Labels must follow standard unified Cloud label requirements: - Label keys must start with a letter. - Label keys and values can be no longer than 63 characters (Unicode   codepoints) and can only contain lowercase letters, numeric characters,   underscores, and dashes. - International characters are allowed.  Usage: -  Safety identifiers from aggregators: Use the key `safety_identifier`    (e.g. `{"safety_identifier": "user_session_123"}`) */
    labels?: { [key: string]: string | undefined };
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    model: string;
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
  }) => Promise<unknown>;

  /**
   * Lists the [`Model`s](https://aistudio.google.com/docs/models) available through the Gemini API.
   */
  listModels: (input: {
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
    /** The maximum number of `Models` to return (per page).  If unspecified, 50 models will be returned per page. This method returns at most 1000 models per page, even if you pass a larger page_size. */
    pageSize?: number;
    /** A page token, received from a previous `ListModels` call.  Provide the `page_token` returned by one request as an argument to the next request to retrieve the next page.  When paginating, all other parameters provided to `ListModels` must match the call that provided the page token. */
    pageToken?: string;
  }) => Promise<unknown>;

  /**
   * Enqueues a batch of `GenerateContent` requests for batch processing.
   */
  batchGenerateContent: (input: {
    /** Required. The batch to create. */
    batch: GenerateContentBatch;
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    model: string;
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
  }) => Promise<unknown>;

  /**
   * Gets information about a specific `Document`.
   */
  getDocument: (input: {
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    fileSearchStore: string;
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    document: string;
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
  }) => Promise<unknown>;

  /**
   * Deletes a `Document`.
   */
  deleteDocument: (input: {
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    fileSearchStore: string;
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    document: string;
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
    /** Optional. If set to true, any `Chunk`s and objects related to this `Document` will also be deleted.  If false (the default), a `FAILED_PRECONDITION` error will be returned if `Document` contains any `Chunk`s. */
    force?: boolean;
  }) => Promise<unknown>;

  /**
   * Generates a model response given an input `GenerateContentRequest`. Refer to the [text generation guide](https://aistudio.google.com/docs/text-generation) for detailed usage information. Input capabilities differ between models, including tuned models. Refer to the [model guide](https://aistudio.google.com/docs/models) and [tuning guide](https://aistudio.google.com/docs/model-tuning) for details.
   */
  generateContent: (input: {
    /** Optional. Tool configuration for any `Tool` specified in the request. Refer to the [Function calling guide](https://aistudio.google.com/docs/function-calling#function_calling_modes) for a usage example. */
    toolConfig?: ToolConfig;
    /** Optional. A list of unique `SafetySetting` instances for blocking unsafe content.  This will be enforced on the `GenerateContentRequest.contents` and `GenerateContentResponse.candidates`. There should not be more than one setting for each `SafetyCategory` type. The API will block any contents and responses that fail to meet the thresholds set by these settings. This list overrides the default settings for each `SafetyCategory` specified in the safety_settings. If there is no `SafetySetting` for a given `SafetyCategory` provided in the list, the API will use the default safety setting for that category. Harm categories HARM_CATEGORY_HATE_SPEECH, HARM_CATEGORY_SEXUALLY_EXPLICIT, HARM_CATEGORY_DANGEROUS_CONTENT, HARM_CATEGORY_HARASSMENT, HARM_CATEGORY_CIVIC_INTEGRITY, HARM_CATEGORY_JAILBREAK are supported. Refer to the [guide](https://aistudio.google.com/docs/safety-settings) for detailed information on available safety settings. Also refer to the [Safety guidance](https://aistudio.google.com/docs/safety-guidance) to learn how to incorporate safety considerations in your AI applications. */
    safetySettings?: (SafetySetting)[];
    /** Optional. The name of the content [cached](https://aistudio.google.com/docs/caching) to use as context to serve the prediction. Format: `cachedContents/{cachedContent}` */
    cachedContent?: string;
    /** Optional. Configuration options for model generation and outputs. */
    generationConfig?: GenerationConfig;
    /** Optional. Labels with user-defined metadata for the request.  Optional. Labels must follow standard unified Cloud label requirements: - Label keys must start with a letter. - Label keys and values can be no longer than 63 characters (Unicode   codepoints) and can only contain lowercase letters, numeric characters,   underscores, and dashes. - International characters are allowed.  Usage: -  Safety identifiers from aggregators: Use the key `safety_identifier`    (e.g. `{"safety_identifier": "user_session_123"}`) */
    labels?: { [key: string]: string | undefined };
    /** Optional. Configures the logging behavior for a given request. If set, it takes precedence over the project-level logging config. */
    store?: boolean;
    /** Required. The name of the `Model` to use for generating the completion.  Format: `models/{model}`. */
    model: string;
    /** Optional. Developer set [system instruction(s)](https://aistudio.google.com/docs/text-generation#system-instructions). Currently, text only. */
    systemInstruction?: Content;
    /** Optional. A list of `Tools` the `Model` may use to generate the next response.  A `Tool` is a piece of code that enables the system to interact with external systems to perform an action, or set of actions, outside of knowledge and scope of the `Model`. Supported `Tool`s are `Function` and `code_execution`. Refer to the [Function calling](https://aistudio.google.com/docs/function-calling) and the [Code execution](https://aistudio.google.com/docs/code-execution) guides to learn more. */
    tools?: (Tool)[];
    /** Optional. The service tier of the request. */
    serviceTier?: ServiceTier;
    /** Optional. Request-level prefix caching controls. When omitted, the project or platform default applies. Cannot be combined with `cached_content` unless `mode` is `OFF` (returns `INVALID_ARGUMENT`). */
    cacheControl?: RequestCacheControl;
    /** Optional. An opaque continuation token used to resume generation from a previous `GenerateContent` or `StreamGenerateContent` response that stopped with `finish_reason` set to `CONTINUATION`. Note that `contents` is mandatory and must identically replicate the prompt and conversation history from the initial request when continuation token is provided in a request. */
    continuationToken?: string;
    /** Required. The content of the current conversation with the model.  For single-turn queries, this is a single instance. For multi-turn queries like [chat](https://aistudio.google.com/docs/text-generation#multi-turn-conversations), this is a repeated field that contains the conversation history and the latest request. */
    contents: (Content)[];
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    pathModel: string;
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
  }, options?: { params: { model: string } }) => Promise<unknown>;

  /**
   * Updates a batch of GenerateContent requests for batch processing.
   */
  updateGenerateContentBatch: (input: {
    /** Required. The name of the `Model` to use for generating the completion.  Format: `models/{model}`. */
    model: string;
    /** Required. The user-defined name of this batch. */
    displayName: string;
    /** Optional. The priority of the batch. Batches with a higher priority value will be processed before batches with a lower priority value. Negative values are allowed. Default is 0. */
    priority?: string;
    /** Required. Input configuration of the instances on which batch processing are performed. */
    inputConfig: InputConfig;
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    generateContentBatch: string;
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
    /** Optional. The list of fields to update. */
    updateMask?: string;
  }) => Promise<unknown>;

  /**
   * Deprecated: Performs a prediction request. Use `GenerativeService.GenerateContent` instead.
   */
  predict: (input: {
    /** Optional. Labels with user-defined metadata for the request.  Optional. Labels must follow standard unified Cloud label requirements: - Label keys must start with a letter. - Label keys and values can be no longer than 63 characters (Unicode   codepoints) and can only contain lowercase letters, numeric characters,   underscores, and dashes. - International characters are allowed.  Usage: -  Safety identifiers from aggregators: Use the key `safety_identifier`    (e.g. `{"safety_identifier": "user_session_123"}`) */
    labels?: { [key: string]: string | undefined };
    /** Optional. The parameters that govern the prediction call. */
    parameters?: unknown;
    /** Required. The instances that are the input to the prediction call. */
    instances: (unknown)[];
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    model: string;
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
  }) => Promise<unknown>;

  /**
   * Gets the latest state of a long-running operation.  Clients can use this method to poll the operation result at intervals as recommended by the API service.
   */
  getFileSearchStoreOperation: (input: {
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    fileSearchStore: string;
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    operation: string;
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
  }) => Promise<unknown>;

  /**
   * Starts asynchronous cancellation on a long-running operation.  The server makes a best effort to cancel the operation, but success is not guaranteed.  If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.  Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of `1`, corresponding to `Code.CANCELLED`.
   */
  cancelBatch: (input: {
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    generateContentBatch: string;
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
  }) => Promise<unknown>;

  /**
   * Gets the metadata for the given `File`.
   */
  getFile: (input: {
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    file: string;
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
  }) => Promise<unknown>;

  /**
   * Deletes the `File`.
   */
  deleteFile: (input: {
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    file: string;
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
  }) => Promise<unknown>;

  /**
   * Imports a `File` from File Service to a `FileSearchStore`.
   */
  importFile: (input: {
    /** Custom metadata to be associated with the file. */
    customMetadata?: (CustomMetadata)[];
    /** Optional. Config for telling the service how to chunk the file. If not provided, the service will use default parameters. */
    chunkingConfig?: ChunkingConfig;
    /** Required. The name of the `File` to import. Example: `files/abc-123` */
    fileName: string;
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    fileSearchStore: string;
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
  }) => Promise<unknown>;

  /**
   * Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.
   */
  listModelOperations: (input: {
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    model: string;
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
    /** The standard list filter. */
    filter?: string;
    /** The standard list page size. */
    pageSize?: number;
    /** The standard list page token. */
    pageToken?: string;
    /** When set to `true`, operations that are reachable are returned as normal, and those that are unreachable are returned in the ListOperationsResponse.unreachable field.  This can only be `true` when reading across collections. For example, when `parent` is set to `"projects/example/locations/-"`.  This field is not supported by default and will result in an `UNIMPLEMENTED` error if set unless explicitly documented otherwise in service or product specific documentation. */
    returnPartialSuccess?: boolean;
  }) => Promise<unknown>;

  /**
   * Gets the latest state of a long-running operation.  Clients can use this method to poll the operation result at intervals as recommended by the API service.
   */
  getModelOperation: (input: {
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    model: string;
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    operation: string;
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
  }) => Promise<unknown>;

  /**
   * Gets information about a specific `Model` such as its version number, token limits, [parameters](https://aistudio.google.com/docs/prompting-strategies#model-parameters) and other metadata. Refer to the [Gemini models guide](https://aistudio.google.com/docs/models) for detailed model information.
   */
  getModel: (input: {
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    model: string;
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
  }) => Promise<unknown>;

  /**
   * Gets the latest state of a long-running operation.  Clients can use this method to poll the operation result at intervals as recommended by the API service.
   */
  getBatch: (input: {
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    generateContentBatch: string;
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
  }) => Promise<unknown>;

  /**
   * Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.
   */
  deleteBatch: (input: {
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    generateContentBatch: string;
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
  }) => Promise<unknown>;

  /**
   * Download the `File`.
   */
  downloadFile: (input: {
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    file: string;
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
  }) => Promise<unknown>;

  /**
   * Lists all `FileSearchStores` owned by the user.
   */
  listFileSearchStores: (input: {
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
    /** Optional. The maximum number of `FileSearchStores` to return (per page). The service may return fewer `FileSearchStores`.  If unspecified, at most 10 `FileSearchStores` will be returned. The maximum size limit is 20 `FileSearchStores` per page. */
    pageSize?: number;
    /** Optional. A page token, received from a previous `ListFileSearchStores` call.  Provide the `next_page_token` returned in the response as an argument to the next request to retrieve the next page.  When paginating, all other parameters provided to `ListFileSearchStores` must match the call that provided the page token. */
    pageToken?: string;
  }) => Promise<unknown>;

  /**
   * Creates an empty `FileSearchStore`.
   */
  createFileSearchStore: (input: {
    /** Optional. The embedding model to use for the `FileSearchStore`. The model's resource name. This serves as an ID for the Model to use. Format: `models/{model}`. If not specified, the default embedding model will be used. */
    embeddingModel?: string;
    /** Optional. The human-readable display name for the `FileSearchStore`. The display name must be no more than 512 characters in length, including spaces. Example: "Docs on Semantic Retriever" */
    displayName?: string;
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
  }) => Promise<unknown>;

  /**
   * Gets information about a specific `FileSearchStore`.
   */
  getFileSearchStore: (input: {
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    fileSearchStore: string;
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
  }) => Promise<unknown>;

  /**
   * Deletes a `FileSearchStore`.
   */
  deleteFileSearchStore: (input: {
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    fileSearchStore: string;
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
    /** Optional. If set to true, any `Document`s and objects related to this `FileSearchStore` will also be deleted.  If false (the default), a `FAILED_PRECONDITION` error will be returned if `FileSearchStore` contains any `Document`s. */
    force?: boolean;
  }) => Promise<unknown>;

  /**
   * Generates a [streamed response](https://aistudio.google.com/docs/text-generation#streaming-responses) from the model given an input `GenerateContentRequest`.
   */
  streamGenerateContent: (input: {
    /** Optional. Tool configuration for any `Tool` specified in the request. Refer to the [Function calling guide](https://aistudio.google.com/docs/function-calling#function_calling_modes) for a usage example. */
    toolConfig?: ToolConfig;
    /** Optional. A list of unique `SafetySetting` instances for blocking unsafe content.  This will be enforced on the `GenerateContentRequest.contents` and `GenerateContentResponse.candidates`. There should not be more than one setting for each `SafetyCategory` type. The API will block any contents and responses that fail to meet the thresholds set by these settings. This list overrides the default settings for each `SafetyCategory` specified in the safety_settings. If there is no `SafetySetting` for a given `SafetyCategory` provided in the list, the API will use the default safety setting for that category. Harm categories HARM_CATEGORY_HATE_SPEECH, HARM_CATEGORY_SEXUALLY_EXPLICIT, HARM_CATEGORY_DANGEROUS_CONTENT, HARM_CATEGORY_HARASSMENT, HARM_CATEGORY_CIVIC_INTEGRITY, HARM_CATEGORY_JAILBREAK are supported. Refer to the [guide](https://aistudio.google.com/docs/safety-settings) for detailed information on available safety settings. Also refer to the [Safety guidance](https://aistudio.google.com/docs/safety-guidance) to learn how to incorporate safety considerations in your AI applications. */
    safetySettings?: (SafetySetting)[];
    /** Optional. The name of the content [cached](https://aistudio.google.com/docs/caching) to use as context to serve the prediction. Format: `cachedContents/{cachedContent}` */
    cachedContent?: string;
    /** Optional. Configuration options for model generation and outputs. */
    generationConfig?: GenerationConfig;
    /** Optional. Labels with user-defined metadata for the request.  Optional. Labels must follow standard unified Cloud label requirements: - Label keys must start with a letter. - Label keys and values can be no longer than 63 characters (Unicode   codepoints) and can only contain lowercase letters, numeric characters,   underscores, and dashes. - International characters are allowed.  Usage: -  Safety identifiers from aggregators: Use the key `safety_identifier`    (e.g. `{"safety_identifier": "user_session_123"}`) */
    labels?: { [key: string]: string | undefined };
    /** Optional. Configures the logging behavior for a given request. If set, it takes precedence over the project-level logging config. */
    store?: boolean;
    /** Required. The name of the `Model` to use for generating the completion.  Format: `models/{model}`. */
    model: string;
    /** Optional. Developer set [system instruction(s)](https://aistudio.google.com/docs/text-generation#system-instructions). Currently, text only. */
    systemInstruction?: Content;
    /** Optional. A list of `Tools` the `Model` may use to generate the next response.  A `Tool` is a piece of code that enables the system to interact with external systems to perform an action, or set of actions, outside of knowledge and scope of the `Model`. Supported `Tool`s are `Function` and `code_execution`. Refer to the [Function calling](https://aistudio.google.com/docs/function-calling) and the [Code execution](https://aistudio.google.com/docs/code-execution) guides to learn more. */
    tools?: (Tool)[];
    /** Optional. The service tier of the request. */
    serviceTier?: ServiceTier;
    /** Optional. Request-level prefix caching controls. When omitted, the project or platform default applies. Cannot be combined with `cached_content` unless `mode` is `OFF` (returns `INVALID_ARGUMENT`). */
    cacheControl?: RequestCacheControl;
    /** Optional. An opaque continuation token used to resume generation from a previous `GenerateContent` or `StreamGenerateContent` response that stopped with `finish_reason` set to `CONTINUATION`. Note that `contents` is mandatory and must identically replicate the prompt and conversation history from the initial request when continuation token is provided in a request. */
    continuationToken?: string;
    /** Required. The content of the current conversation with the model.  For single-turn queries, this is a single instance. For multi-turn queries like [chat](https://aistudio.google.com/docs/text-generation#multi-turn-conversations), this is a repeated field that contains the conversation history and the latest request. */
    contents: (Content)[];
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    pathModel: string;
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
  }, options?: { params: { model: string } }) => Promise<unknown>;

  /**
   * Lists CachedContents.
   */
  listCachedContents: (input: {
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
    /** Optional. The maximum number of cached contents to return. The service may return fewer than this value. If unspecified, some default (under maximum) number of items will be returned. The maximum value is 1000; values above 1000 will be coerced to 1000. */
    pageSize?: number;
    /** Optional. A page token, received from a previous `ListCachedContents` call. Provide this to retrieve the subsequent page.  When paginating, all other parameters provided to `ListCachedContents` must match the call that provided the page token. */
    pageToken?: string;
  }) => Promise<unknown>;

  /**
   * Creates CachedContent resource.
   */
  createCachedContent: (input: {
    /** Required. Immutable. The name of the `Model` to use for cached content Format: `models/{model}` */
    model: string;
    /** Optional. Input only. Immutable. The content to cache. */
    contents?: (Content)[];
    /** Optional. Input only. Immutable. Developer set system instruction. Currently text only. */
    systemInstruction?: Content;
    /** Optional. Input only. Immutable. A list of `Tools` the model may use to generate the next response */
    tools?: (Tool)[];
    /** Timestamp in UTC of when this resource is considered expired. This is *always* provided on output, regardless of what was sent on input. */
    expireTime?: string;
    /** Optional. Input only. Immutable. Tool config. This config is shared for all tools. */
    toolConfig?: ToolConfig;
    /** Optional. Immutable. The user-generated meaningful display name of the cached content. Maximum 128 Unicode characters. */
    displayName?: string;
    /** Input only. New TTL for this resource, input only. */
    ttl?: string;
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
  }) => Promise<unknown>;

  /**
   * Updates a batch of EmbedContent requests for batch processing.
   */
  updateEmbedContentBatch: (input: {
    /** Required. The user-defined name of this batch. */
    displayName: string;
    /** Required. Input configuration of the instances on which batch processing are performed. */
    inputConfig: InputEmbedContentConfig;
    /** Optional. The priority of the batch. Batches with a higher priority value will be processed before batches with a lower priority value. Negative values are allowed. Default is 0. */
    priority?: string;
    /** Required. The name of the `Model` to use for generating the completion.  Format: `models/{model}`. */
    model: string;
    /** Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122. */
    generateContentBatch: string;
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
    /** Optional. The list of fields to update. */
    updateMask?: string;
  }) => Promise<unknown>;

  /**
   * Downloads media from a `FileSearchStore`.
   */
  downloadMedia: (input: {
    /** Part of `name`. Required. The resource name of the media to download. Example: `fileSearchStores/abc-123/media/blob123` */
    fileSearchStoresId: string;
    /** Part of `name`. See documentation of `fileSearchStoresId`. */
    mediaId: string;
    /** Data format for response. */
    $alt?: "json" | "media" | "proto";
    /** JSONP */
    $callback?: string;
    /** Returns response with indentations and line breaks. */
    $prettyPrint?: boolean;
    /** V1 error format. */
    "$.xgafv"?: "1" | "2";
  }) => Promise<unknown>;
};

export * from "./schemas.js";
