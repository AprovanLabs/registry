import type { ApiKeyDeletionResponse, ApiKeyList, ApiKeyResponse, Comment, ConfigCategory, CreateCommentResponse, CreatePromptRequest, CreateScoresRequest, CreateScoresResponse, Dataset, DatasetItem, DatasetStatus, DeleteDatasetItemResponse, DeleteTraceResponse, GetCommentsResponse, GetMediaResponse, GetMediaUploadUrlResponse, GetScoresV3Response, MediaContentType, MembershipDeletionResponse, MembershipResponse, MembershipRole, MembershipsResponse, MetricsV2Response, Model, ModelScope, ModelTokenizerId, ModelUsageUnit, ObservationLevel, ObservationsV2Response, PaginatedDatasetItems, PaginatedDatasets, PaginatedModels, PricingTierInput, Project, ProjectDeletionResponse, Projects, Prompt, PromptMetaListV3Response, ScoreConfig, ScoreConfigDataType, ScoreConfigs } from "./schemas.js";

export type LangfuseClient = {
  /**
   * Get all comments
   */
  commentsGet: (input: {
    /** Page number, starts at 1. */
    page?: number | null;
    /** Limit of items per page. If you encounter api issues due to too large page sizes, try to reduce the limit */
    limit?: number | null;
    /** Filter comments by object type (trace, observation, session, prompt). */
    objectType?: string | null;
    /** Filter comments by object id. If objectType is not provided, an error will be thrown. */
    objectId?: string | null;
    /** Filter comments by author user id. */
    authorUserId?: string | null;
  }) => Promise<GetCommentsResponse>;

  /**
   * Create a comment. Comments may be attached to different object types (trace, observation, session, prompt).
   */
  commentsCreate: (input: {
    /** The id of the project to attach the comment to. */
    projectId: string;
    /** The type of the object to attach the comment to (trace, observation, session, prompt). */
    objectType: string;
    /** The id of the object to attach the comment to. If this does not reference a valid existing object, an error will be thrown. */
    objectId: string;
    /** The content of the comment. May include markdown. Currently limited to 5000 characters. */
    content: string;
    /** The id of the user who created the comment. Must be a member of the organization that owns the project, otherwise an error will be thrown. */
    authorUserId?: string | null;
  }) => Promise<CreateCommentResponse>;

  /**
   * Get a comment by id
   */
  commentsGetById: (input: {
    /** The unique langfuse identifier of a comment */
    commentId: string;
  }) => Promise<Comment>;

  /**
   * Get dataset items. Optionally specify a version to get the items as they existed at that point in time. Note: If version parameter is provided, datasetName must also be provided.
   */
  datasetItemsList: (input: {
    datasetName?: string | null;
    sourceTraceId?: string | null;
    sourceObservationId?: string | null;
    /** ISO 8601 timestamp (RFC 3339, Section 5.6) in UTC (e.g., "2026-01-21T14:35:42Z"). If provided, returns state of dataset at this timestamp. If not provided, returns the latest version. Requires datasetName to be specified. */
    version?: string | null;
    /** page number, starts at 1 */
    page?: number | null;
    /** limit of items per page */
    limit?: number | null;
  }) => Promise<PaginatedDatasetItems>;

  /**
   * Create a dataset item
   */
  datasetItemsCreate: (input: {
    datasetName: string;
    input?: unknown;
    expectedOutput?: unknown;
    metadata?: unknown;
    sourceTraceId?: string | null;
    sourceObservationId?: string | null;
    /** Dataset items are upserted on their id. Id needs to be unique (project-level), cannot be reused across datasets, and must be at most 255 characters. */
    id?: string | null;
    /** Defaults to ACTIVE for newly created items */
    status?: DatasetStatus;
  }) => Promise<DatasetItem>;

  /**
   * Get a dataset item
   */
  datasetItemsGet: (input: {
    id: string;
  }) => Promise<DatasetItem>;

  /**
   * Delete a dataset item and all its run items. This action is irreversible.
   */
  datasetItemsDelete: (input: {
    id: string;
  }) => Promise<DeleteDatasetItemResponse>;

  /**
   * Get all datasets
   */
  datasetsList: (input: {
    /** page number, starts at 1 */
    page?: number | null;
    /** limit of items per page */
    limit?: number | null;
  }) => Promise<PaginatedDatasets>;

  /**
   * Create a dataset
   */
  datasetsCreate: (input: {
    name: string;
    description?: string | null;
    metadata?: unknown;
    /** JSON Schema for validating dataset item inputs. When set, all new and existing dataset items will be validated against this schema. */
    inputSchema?: unknown;
    /** JSON Schema for validating dataset item expected outputs. When set, all new and existing dataset items will be validated against this schema. */
    expectedOutputSchema?: unknown;
  }) => Promise<Dataset>;

  /**
   * Get a dataset
   */
  datasetsGet: (input: {
    datasetName: string;
  }) => Promise<Dataset>;

  /**
   * Get a media record
   */
  mediaGet: (input: {
    /** The unique langfuse identifier of a media record */
    mediaId: string;
  }) => Promise<GetMediaResponse>;

  /**
   * Patch a media record
   */
  mediaPatch: (input: {
    /** The date and time when the media record was uploaded */
    uploadedAt: string;
    /** The HTTP status code of the upload */
    uploadHttpStatus: number;
    /** The HTTP error message of the upload */
    uploadHttpError?: string | null;
    /** The time in milliseconds it took to upload the media record */
    uploadTimeMs?: number | null;
    /** The unique langfuse identifier of a media record */
    mediaId: string;
  }) => Promise<undefined>;

  /**
   * Get a presigned upload URL for a media record
   */
  mediaGetUploadUrl: (input: {
    /** The trace the media is associated with. Null for dataset item media uploads. */
    traceId?: string | null;
    /** The observation ID associated with the media record. If the media record is associated directly with a trace, this will be null. */
    observationId?: string | null;
    /** The dataset the media belongs to. Null for trace/observation media uploads. */
    datasetId?: string | null;
    /** The dataset item the media is associated with (need not exist yet). Null for trace/observation media uploads. */
    datasetItemId?: string | null;
    contentType: MediaContentType;
    /** The size of the media record in bytes */
    contentLength: number;
    /** The SHA-256 hash of the media record */
    sha256Hash: string;
    /** The item field the media is in: `input`/`output`/`metadata` (trace) or `input`/`expectedOutput`/`metadata` (dataset item). */
    field: string;
  }) => Promise<GetMediaUploadUrlResponse>;

  /**
   * Get metrics from the Langfuse project using a query object. V2 endpoint with optimized performance.  Together with OpenTelemetry ingestion and Observations API v2, this is the only real-time read path. Other public API endpoints can delay data by about 10 minutes.  ## V2 Differences - Supports `observations`, `scores-numeric`, `scores-boolean`, `scores-categorical`, and `billable-units` views only (traces view not supported) - Direct access to tags and release fields on observations - Semantic-root filtering and grouping through the v2-only `isRootObservation` dimension - Backwards-compatible: traceName, traceRelease, traceVersion dimensions are still available on observations view - High cardinality dimensions are not supported and will return a 400 error (see below)  For more details, see the [Metrics API documentation](https://langfuse.com/docs/metrics/features/metrics-api).  ## Available Views  ### observations Query observation-level data (spans, generations, events).  **Dimensions:** - `environment` - Deployment environment (e.g., production, staging) - `type` - Type of observation (SPAN, GENERATION, EVENT) - `name` - Name of the observation - `level` - Logging level of the observation - `version` - Version of the observation - `tags` - User-defined tags - `release` - Release version - `traceName` - Name of the parent trace (backwards-compatible) - `traceRelease` - Release version of the parent trace (backwards-compatible, maps to release) - `traceVersion` - Version of the parent trace (backwards-compatible, maps to version) - `providedModelName` - Name of the model used - `promptName` - Name of the prompt used - `promptVersion` - Version of the prompt used - `isRootObservation` - Boolean semantic-root status. `true` includes physical roots and app roots whose SDK parent is external (so `parentObservationId` may be non-null). - `startTimeMonth` - Month of start_time in YYYY-MM format  **Measures:** - `count` - Total number of observations - `latency` - Observation latency (milliseconds) - `streamingLatency` - Generation latency from completion start to end (milliseconds) - `inputTokens` - Sum of input tokens consumed - `outputTokens` - Sum of output tokens produced - `totalTokens` - Sum of all tokens consumed - `inputTokensPerSecond` - Input tokens per second (start to end) - `outputTokensPerSecond` - Output tokens per second (first token to end) - `tokensPerSecond` - Total tokens (input + output) per second (start to end) - `inputCost` - Input cost (USD) - `outputCost` - Output cost (USD) - `totalCost` - Total cost (USD) - `timeToFirstToken` - Time to first token (milliseconds) - `countScores` - Number of scores attached to the observation  ### scores-numeric Query numeric and boolean score data.  **Dimensions:** - `environment` - Deployment environment - `name` - Name of the score (e.g., accuracy, toxicity) - `source` - Origin of the score (API, ANNOTATION, EVAL) - `dataType` - Data type (NUMERIC, BOOLEAN) - `configId` - Identifier of the score config - `timestampMonth` - Month in YYYY-MM format - `timestampDay` - Day in YYYY-MM-DD format - `value` - Numeric value of the score - `traceName` - Name of the parent trace - `tags` - Tags - `traceRelease` - Release version - `traceVersion` - Version - `observationName` - Name of the associated observation - `observationModelName` - Model name of the associated observation - `observationPromptName` - Prompt name of the associated observation - `observationPromptVersion` - Prompt version of the associated observation  **Trace dimensions** (`traceName`, `tags`, `userId`, `traceRelease`, `traceVersion`) describe the score's whole trace, across all of its observations in the query time range: - `tags` is the union of the tags on every observation of the trace. `traceName`, `userId`, `traceRelease` and `traceVersion` take the most recent non-empty value. - A `tags` filter matches if any observation of the trace carries the tag; `none of` matches only when no observation does. - Filters on the other trace dimensions compare the trace-level value; `is null` matches when no observation has a value. - Filters and groupings read the same trace-level values, so they agree within one query.  **Measures:** - `count` - Total number of scores - `value` - Score value (for aggregations)  ### scores-boolean Query boolean score data. It has the same score and parent trace/observation dimensions as scores-numeric, plus:  **Dimensions:** - `booleanValue` - Boolean value for true/false grouping and filtering  **Measures:** - `count` - Total number of boolean scores - `value` - Numeric 0/1 score value; `avg` returns the true-rate  ### scores-categorical Query categorical score data. Same dimensions as scores-numeric except uses `stringValue` instead of `value`.  **Measures:** - `count` - Total number of scores  ### billable-units Query billable units (traces, observations, scores and topic facet summaries) from the billing ledger. Units are counted by ingestion time (`ingested_at`), and deleting data or data retention does not lower them. Each unit counts once per time bucket it appears in, so long-running traces that receive data in several buckets count in each. Invoices instead count a unit once unless it was already ingested in the previous 24 hours, so totals can differ slightly from invoiced usage. The ledger is not backfilled: there is no usage before it started recording.  **Dimensions:** - `unitType` - Kind of unit: `trace`, `observation`, `score` or `topic_facet_summary` - `environment` - Environment the unit was ingested into  **Measures:** - `count` - Distinct billable units. `count` and `uniq` aggregations return the same value.  Filters are limited to `unitType`, `environment` and `ingested_at`.  ## High Cardinality Dimensions The following dimensions cannot be used as grouping dimensions in v2 metrics API as they can cause performance issues. Use them in filters instead.  **observations view:** - `id` - Use traceId filter to narrow down results - `traceId` - Use traceId filter instead - `userId` - Use userId filter instead - `sessionId` - Use sessionId filter instead - `parentObservationId` - Use parentObservationId filter instead  **scores-numeric / scores-boolean / scores-categorical views:** - `id` - Use specific filters to narrow down results - `traceId` - Use traceId filter instead - `userId` - Use userId filter instead - `sessionId` - Use sessionId filter instead - `observationId` - Use observationId filter instead  ## Aggregations Available aggregation functions: `sum`, `avg`, `count`, `max`, `min`, `p50`, `p75`, `p90`, `p95`, `p99`, `histogram`  ## Time Granularities Available granularities for timeDimension: `auto`, `minute`, `hour`, `day`, `week`, `month` - `auto` bins the data into approximately 50 buckets based on the time range
   */
  metricsMetrics: (input: {
    /** JSON string containing the query parameters with the following structure: ```json {   "view": string,           // Required. One of "observations", "scores-numeric", "scores-boolean", "scores-categorical", "billable-units"   "dimensions": [           // Optional. Default: []     {       "field": string       // Field to group by (see available dimensions above)     }   ],   "metrics": [              // Required. At least one metric must be provided     {       "measure": string,    // What to measure (see available measures above)       "aggregation": string // How to aggregate: "sum", "avg", "count", "max", "min", "p50", "p75", "p90", "p95", "p99", "histogram"     }   ],   "filters": [              // Optional. Default: []     {       "column": string,     // Column to filter on (any dimension field, or "metadata" for keyed metadata filters, which take stringObject or numberObject filters; the billable-units view has no metadata)       "operator": string,   // Operator based on type:                             // - datetime: ">", "<", ">=", "<="                             // - string: "=", "contains", "does not contain", "starts with", "ends with"                             // - stringOptions: "any of", "none of"                             // - arrayOptions: "any of", "none of", "all of"                             // - number: "=", ">", "<", ">=", "<="                             // - stringObject/numberObject: same as string/number with required "key"                             // - boolean: "=", "<>"                             // - null: "is null", "is not null"       "value": any,         // Value to compare against       "type": string,       // Data type: "datetime", "string", "number", "stringOptions", "categoryOptions", "arrayOptions", "stringObject", "numberObject", "boolean", "null"       "key": string         // Required only for stringObject/numberObject types (e.g., metadata filtering)     }   ],   "timeDimension": {        // Optional. Default: null. If provided, results will be grouped by time     "granularity": string   // One of "auto", "minute", "hour", "day", "week", "month"   },   "fromTimestamp": string,  // Required. ISO datetime string for start of time range   "toTimestamp": string,    // Required. ISO datetime string for end of time range (must be after fromTimestamp)   "orderBy": [              // Optional. Default: null     {       "field": string,      // Field to order by (dimension or metric alias)       "direction": string   // "asc" or "desc"     }   ],   "config": {               // Optional. Query-specific configuration     "bins": number,         // Optional. Number of bins for histogram aggregation (1-100), default: 10     "row_limit": number     // Optional. Maximum number of rows to return (1-1000), default: 100   } } ```  For example, to count semantic roots (including app roots with a non-null external parent), use a boolean filter: ```json {   "view": "observations",   "metrics": [{"measure": "count", "aggregation": "count"}],   "filters": [{"column": "isRootObservation", "operator": "=", "value": true, "type": "boolean"}],   "fromTimestamp": "2025-01-01T00:00:00.000Z",   "toTimestamp": "2025-02-01T00:00:00.000Z" } ``` */
    query: string;
  }) => Promise<MetricsV2Response>;

  /**
   * Get all models
   */
  modelsList: (input: {
    /** page number, starts at 1 */
    page?: number | null;
    /** limit of items per page */
    limit?: number | null;
    scope?: ModelScope;
  }) => Promise<PaginatedModels>;

  /**
   * Create a model
   */
  modelsCreate: (input: {
    /** Name of the model definition. If multiple with the same name exist, they are applied in the following order: (1) custom over built-in, (2) newest according to startTime where model.startTime<observation.startTime */
    modelName: string;
    /** Regex pattern which matches this model definition to generation.model. Useful in case of fine-tuned models. If you want to exact match, use `(?i)^modelname$` */
    matchPattern: string;
    /** Apply only to generations which are newer than this ISO date. */
    startDate?: string | null;
    /** Unit used by this model. */
    unit: ModelUsageUnit;
    /** Deprecated. Use 'pricingTiers' instead. Price (USD) per input unit. Creates a default tier if pricingTiers not provided. */
    inputPrice?: number | null;
    /** Deprecated. Use 'pricingTiers' instead. Price (USD) per output unit. Creates a default tier if pricingTiers not provided. */
    outputPrice?: number | null;
    /** Deprecated. Use 'pricingTiers' instead. Price (USD) per total units. Cannot be set if input or output price is set. Creates a default tier if pricingTiers not provided. */
    totalPrice?: number | null;
    /** Optional. Array of pricing tiers for this model.  Use pricing tiers for all models - both those with threshold-based pricing variations and those with simple flat pricing:  - For models with standard flat pricing: Create a single default tier with your prices   (e.g., one tier with isDefault=true, priority=0, conditions=[], and your standard prices)  - For models with threshold-based pricing: Create a default tier plus additional conditional tiers   (e.g., default tier for standard usage + high-volume tier for usage above certain thresholds)  Requirements: - Cannot be provided with flat prices (inputPrice/outputPrice/totalPrice) - use one approach or the other - Must include exactly one default tier with isDefault=true, priority=0, and conditions=[] - All tier names and priorities must be unique within the model - Each tier must define at least one price  If omitted, you must provide flat prices instead (inputPrice/outputPrice/totalPrice), which will automatically create a single default tier named "Standard". */
    pricingTiers?: (PricingTierInput)[] | null;
    /** Legacy tokenizer identifier retained for API compatibility. Ingestion no longer uses it to infer observation usage. */
    tokenizerId?: ModelTokenizerId;
    /** Legacy tokenizer configuration retained for API compatibility. Ingestion no longer uses it to infer observation usage. */
    tokenizerConfig?: unknown;
  }) => Promise<Model>;

  /**
   * Get a model
   */
  modelsGet: (input: {
    id: string;
  }) => Promise<Model>;

  /**
   * Create or replace a project-owned model using its id. Organization and built-in models cannot be modified; targeting an organization model returns 403.
   */
  modelsUpsert: (input: {
    /** Name of the model definition. If multiple with the same name exist, they are applied in the following order: (1) custom over built-in, (2) newest according to startTime where model.startTime<observation.startTime */
    modelName: string;
    /** Regex pattern which matches this model definition to generation.model. Useful in case of fine-tuned models. If you want to exact match, use `(?i)^modelname$` */
    matchPattern: string;
    /** Apply only to generations which are newer than this ISO date. */
    startDate?: string | null;
    /** Unit used by this model. */
    unit: ModelUsageUnit;
    /** Deprecated. Use 'pricingTiers' instead. Price (USD) per input unit. Creates a default tier if pricingTiers not provided. */
    inputPrice?: number | null;
    /** Deprecated. Use 'pricingTiers' instead. Price (USD) per output unit. Creates a default tier if pricingTiers not provided. */
    outputPrice?: number | null;
    /** Deprecated. Use 'pricingTiers' instead. Price (USD) per total units. Cannot be set if input or output price is set. Creates a default tier if pricingTiers not provided. */
    totalPrice?: number | null;
    /** Optional. Array of pricing tiers for this model.  Use pricing tiers for all models - both those with threshold-based pricing variations and those with simple flat pricing:  - For models with standard flat pricing: Create a single default tier with your prices   (e.g., one tier with isDefault=true, priority=0, conditions=[], and your standard prices)  - For models with threshold-based pricing: Create a default tier plus additional conditional tiers   (e.g., default tier for standard usage + high-volume tier for usage above certain thresholds)  Requirements: - Cannot be provided with flat prices (inputPrice/outputPrice/totalPrice) - use one approach or the other - Must include exactly one default tier with isDefault=true, priority=0, and conditions=[] - All tier names and priorities must be unique within the model - Each tier must define at least one price  If omitted, you must provide flat prices instead (inputPrice/outputPrice/totalPrice), which will automatically create a single default tier named "Standard". */
    pricingTiers?: (PricingTierInput)[] | null;
    /** Legacy tokenizer identifier retained for API compatibility. Ingestion no longer uses it to infer observation usage. */
    tokenizerId?: ModelTokenizerId;
    /** Legacy tokenizer configuration retained for API compatibility. Ingestion no longer uses it to infer observation usage. */
    tokenizerConfig?: unknown;
    id: string;
  }) => Promise<Model>;

  /**
   * Delete a project-owned model. Cannot delete organization models (returns 403) or models managed by Langfuse. You can create your own definition with the same modelName to override the definition though.
   */
  modelsDelete: (input: {
    id: string;
  }) => Promise<undefined>;

  /**
   * Get a list of observations with cursor-based pagination and flexible field selection.  Together with OpenTelemetry ingestion and Metrics API v2, this is the only real-time read path. Other public API endpoints can delay data by about 10 minutes.  ## Cursor-based Pagination This endpoint uses cursor-based pagination for efficient traversal of large datasets. The cursor is returned in the response metadata and should be passed in subsequent requests to retrieve the next page of results. The `limit` parameter is a maximum: a page may contain fewer items than the requested limit, including zero items, while `meta.cursor` is present. Continue requesting pages until `meta.cursor` is absent. Requests without a lower start-time bound may search only from January 1, 2020.  ## Field Selection Use the `fields` parameter to control which observation fields are returned: - `core` - Always included: id, traceId, startTime, endTime, projectId, parentObservationId, type - `basic` - name, level, statusMessage, version, environment, bookmarked, public, userId, sessionId, isRootObservation - `time` - completionStartTime, createdAt, updatedAt - `io` - input, output - `metadata` - metadata (truncated to 200 chars by default, use `expandMetadata` to get full values) - `model` - model, internalModelId, modelParameters - `usage` - usageDetails, costDetails, totalCost, usagePricingTierName - `prompt` - promptId, promptName, promptVersion - `metrics` - latency, timeToFirstToken - `trace_context` - tags, release, traceName  If not specified, `core` and `basic` field groups are returned.  ## Filters Multiple filtering options are available via query parameters or the structured `filter` parameter. A condition in the `filter` parameter replaces the query parameter for the same field. Query parameters for other fields still apply. A `startTime` condition replaces both `fromStartTime` and `toStartTime`.
   */
  observationsGetMany: (input: {
    /** Comma-separated list of field groups to include in the response. Available groups: core, basic, time, io, metadata, model, usage, prompt, metrics, trace_context. If not specified, `core` and `basic` field groups are returned. Example: "basic,usage,model" */
    fields?: string | null;
    /** Comma-separated list of metadata keys to return non-truncated. By default, metadata values over 200 characters are truncated. Use this parameter to retrieve full values for specific keys. Example: "key1,key2" */
    expandMetadata?: string | null;
    /** Maximum number of items to return per page. A page may contain fewer items, including zero items, while meta.cursor is present. Maximum 1000, default 50. */
    limit?: number | null;
    /** Base64-encoded cursor for pagination. Use the cursor from the previous response to get the next page. */
    cursor?: string | null;
    /** **Deprecated.** Setting this to `true` will return a 400 error. Input/output fields are always returned as raw strings. Remove this parameter or set it to `false`. */
    parseIoAsJson?: boolean | null;
    name?: string | null;
    userId?: string | null;
    /** Filter by session ID. */
    sessionId?: string | null;
    /** Filter by observation type (e.g., "GENERATION", "SPAN", "EVENT", "AGENT", "TOOL", "CHAIN", "RETRIEVER", "EVALUATOR", "EMBEDDING", "GUARDRAIL") */
    type?: string | null;
    traceId?: string | null;
    level?: ObservationLevel;
    /** Filter by the physical parent observation ID. An empty value matches only observations without a physical parent. Use `isRootObservation` to include observations marked as app roots by the SDK, which may retain a non-null `parentObservationId`. */
    parentObservationId?: string | null;
    /** Filter by whether an observation is a logical root. Root observations include observations without a physical parent and observations marked as app roots by the SDK. An app-root observation may have `isRootObservation=true` and a non-null `parentObservationId`. */
    isRootObservation?: boolean | null;
    /** Optional filter for observations where the environment is one of the provided values. */
    environment?: (string | null)[];
    /** Retrieve only observations with a start_time on or after this datetime (ISO 8601). */
    fromStartTime?: string | null;
    /** Retrieve only observations with a start_time before this datetime (ISO 8601). */
    toStartTime?: string | null;
    /** Optional filter to only include observations with a certain version. */
    version?: string | null;
    /** JSON string containing an array of filter conditions. A condition on the same field as a query parameter filter (userId, name, type, level, environment, fromStartTime, ...) replaces that parameter. Query parameters for other fields still apply. A `startTime` condition replaces both `fromStartTime` and `toStartTime`.  ## Filter Structure Each filter condition has the following structure: ```json [   {     "type": string,           // Required. One of: "datetime", "string", "number", "stringOptions", "arrayOptions", "stringObject", "numberObject", "boolean", "null"     "column": string,         // Required. Column to filter on (see available columns below)     "operator": string,       // Required. Operator based on type:                               // - datetime: ">", "<", ">=", "<="                               // - string: "=", "contains", "does not contain", "starts with", "ends with", "is not empty", "matches" (input/output only)                               // - stringOptions: "any of", "none of" (works on any string column except input/output)                               // - arrayOptions: "any of", "none of", "all of"                               // - number: "=", ">", "<", ">=", "<="                               // - stringObject: "=", "contains", "does not contain", "starts with", "ends with", "matches", "is set", "is not set"                               // - numberObject: "=", ">", "<", ">=", "<=" (metadata only)                               // - boolean: "=", "<>"                               // - null: "is null", "is not null"     "value": any,             // Required. Type depends on filter type: ISO 8601 string for datetime, JSON number for number and numberObject (not a numeric string), array of strings for stringOptions/arrayOptions, boolean for boolean, and "" (empty string) for null     "key": string             // Required only for stringObject and numberObject (the metadata key to filter on)   } ] ```  ## Available Columns  ### Core Observation Fields - `id` (string) - Observation ID - `type` (string) - Observation type (SPAN, GENERATION, EVENT) - `name` (string) - Observation name - `traceId` (string) - Associated trace ID - `startTime` (datetime) - Observation start time - `endTime` (datetime) - Observation end time - `environment` (string) - Environment tag - `level` (string) - Log level (DEBUG, DEFAULT, WARNING, ERROR) - `statusMessage` (string) - Status message - `version` (string) - Version tag - `userId` (string) - User ID - `sessionId` (string) - Session ID - `isRootObservation` (boolean) - Whether the observation is a logical root. Observations marked as app roots by the SDK may retain a non-null parentObservationId.  ### Trace-Related Fields - `traceName` (string) - Name of the parent trace - `traceTags` (arrayOptions) - Tags from the parent trace - `tags` (arrayOptions) - Alias for traceTags  ### Performance Metrics - `latency` (number) - Latency in seconds (calculated: end_time - start_time) - `timeToFirstToken` (number) - Time to first token in seconds - `tokensPerSecond` (number) - Output tokens per second  ### Token Usage - `inputTokens` (number) - Number of input tokens - `outputTokens` (number) - Number of output tokens - `totalTokens` (number) - Total tokens (alias: `tokens`)  ### Cost Metrics - `inputCost` (number) - Input cost in USD - `outputCost` (number) - Output cost in USD - `totalCost` (number) - Total cost in USD  ### Model Information - `model` (string) - Provided model name (alias: `providedModelName`) - `promptName` (string) - Associated prompt name - `promptVersion` (number) - Associated prompt version  ### Structured Data - `input` (string) - Observation input. Supports accelerated indexed literal search with the `matches` operator. - `output` (string) - Observation output. Supports accelerated indexed literal search with the `matches` operator. - `metadata` (stringObject or numberObject) - Value at the metadata `key`, stored as a string. stringObject compares it as text, so numbers and booleans match by their string form (`"value": "42"`, `"value": "true"`). numberObject compares it as a number (`"operator": ">", "value": 20` matches `"20.5"` and `"21"`); non-numeric values never match.  The `matches` operator is only supported for `input`, `output`, and stringObject `metadata` filters. It performs indexed literal search with token-boundary pruning using the events table text indexes. Case sensitivity differs by target: `input` and `output` matches are case-insensitive, while metadata value matches are case-sensitive. Unlike SQL `LIKE`, `%` and `_` are treated as literal characters. Use `contains` for legacy substring semantics where the API allows it. Any v2 `input` or `output` filter must be accompanied by at least one `=` or `matches` filter on `input` or `output`; standalone `contains`, `starts with`, `ends with`, and `does not contain` filters on these columns are rejected.  ## Filter Examples ```json [   {     "type": "string",     "column": "type",     "operator": "=",     "value": "GENERATION"   },   {     "type": "number",     "column": "latency",     "operator": ">=",     "value": 2.5   },   {     "type": "stringObject",     "column": "metadata",     "key": "environment",     "operator": "=",     "value": "production"   },   {     "type": "string",     "column": "output",     "operator": "matches",     "value": "needle"   },   {     "type": "boolean",     "column": "isRootObservation",     "operator": "=",     "value": true   } ] ``` */
    filter?: string | null;
  }) => Promise<ObservationsV2Response>;

  /**
   * Get all memberships for a specific project (requires organization-scoped API key)
   */
  organizationsGetProjectMemberships: (input: {
    projectId: string;
  }) => Promise<MembershipsResponse>;

  /**
   * Create or update a membership for a specific project (requires organization-scoped API key). The user must already be a member of the organization.
   */
  organizationsUpdateProjectMembership: (input: {
    userId: string;
    role: MembershipRole;
    projectId: string;
  }) => Promise<MembershipResponse>;

  /**
   * Delete a membership from a specific project (requires organization-scoped API key). The user must be a member of the organization.
   */
  organizationsDeleteProjectMembership: (input: {
    userId: string;
    projectId: string;
  }) => Promise<MembershipDeletionResponse>;

  /**
   * Get Project associated with API key (requires project-scoped API key). You can use GET /api/public/organizations/projects to get all projects with an organization-scoped key.
   */
  projectsGet: () => Promise<Projects>;

  /**
   * Create a new project (requires organization-scoped API key)
   */
  projectsCreate: (input: {
    name: string;
    /** Optional metadata for the project */
    metadata?: { [key: string]: unknown } | null;
    /** Number of days to retain data. Must be 0 or at least 3 days. Requires data-retention entitlement for non-zero values. Optional. */
    retention: number;
  }) => Promise<Project>;

  /**
   * Update a project by ID (requires organization-scoped API key).
   */
  projectsUpdate: (input: {
    name: string;
    /** Optional metadata for the project */
    metadata?: { [key: string]: unknown } | null;
    /** Number of days to retain data. Must be 0 or at least 3 days. Requires data-retention entitlement for non-zero values. Optional. Will retain existing retention setting if omitted. */
    retention?: number | null;
    projectId: string;
  }) => Promise<Project>;

  /**
   * Delete a project by ID (requires organization-scoped API key). Project deletion is processed asynchronously. Deleting the AI Gateway ingestion project turns off the AI Gateway for the organization until another ingestion project is selected.
   */
  projectsDelete: (input: {
    projectId: string;
  }) => Promise<ProjectDeletionResponse>;

  /**
   * Get all API keys for a project (requires organization-scoped API key)
   */
  projectsGetApiKeys: (input: {
    projectId: string;
  }) => Promise<ApiKeyList>;

  /**
   * Create a new API key for a project (requires organization-scoped API key)
   */
  projectsCreateApiKey: (input: {
    /** Optional name for the API key. Cannot be provided together with note, even if either value is an empty string. */
    name?: string | null;
    /** Deprecated alias for name. Cannot be provided together with name, even if either value is an empty string. */
    note?: string | null;
    /** Optional expiration timestamp in ISO 8601 format. Must be in the future. Omit or set to null for a key that does not expire. */
    expiresAt?: string | null;
    /** Optional permission set for the API key, one of ADMIN, MEMBER, VIEWER, APPLICATION, or SCORES_INGEST. Rejected unless role selection is enabled on the deployment. Omit or set to null for the default project API key permissions (LEGACY_PROJECT_API_KEY). */
    role?: string | null;
    /** Optional predefined public key. Must start with 'pk-lf-'. If provided, secretKey must also be provided. */
    publicKey?: string | null;
    /** Optional predefined secret key. Must start with 'sk-lf-'. If provided, publicKey must also be provided. */
    secretKey?: string | null;
    projectId: string;
  }) => Promise<ApiKeyResponse>;

  /**
   * Delete an API key for a project (requires organization-scoped API key)
   */
  projectsDeleteApiKey: (input: {
    projectId: string;
    apiKeyId: string;
  }) => Promise<ApiKeyDeletionResponse>;

  /**
   * Update labels for a specific prompt version
   */
  promptVersionUpdate: (input: {
    /** New labels for the prompt version. Labels are unique across versions. The "latest" label is reserved and managed by Langfuse. A version can have at most 4000 labels. */
    newLabels?: (string)[] | null;
    /** Labels to remove from the prompt version. The "latest" label is reserved and managed by Langfuse. */
    removeLabels?: (string)[] | null;
    /** The name of the prompt. If the prompt is in a folder (e.g., "folder/subfolder/prompt-name"),  the folder path must be URL encoded. */
    name: string;
    /** Version of the prompt to update */
    version: number;
  }) => Promise<Prompt>;

  /**
   * Get a prompt
   */
  promptsGet: (input: {
    /** The name of the prompt. If the prompt is in a folder (e.g., "folder/subfolder/prompt-name"),  the folder path must be URL encoded. */
    promptName: string;
    /** Version of the prompt to be retrieved. */
    version?: number | null;
    /** Label of the prompt to be retrieved. Defaults to "production" if no label or version is set. */
    label?: string | null;
    /** Resolve prompt dependencies before returning the prompt. Defaults to `true`. Set to `false` to return the raw stored prompt with dependency tags intact. This bypasses prompt caching and is intended for debugging or one-off jobs, not production runtime fetches. */
    resolve?: boolean | null;
  }) => Promise<Prompt>;

  /**
   * Delete prompt versions. If neither version nor label is specified, all versions of the prompt are deleted.
   */
  promptsDelete: (input: {
    /** The name of the prompt */
    promptName: string;
    /** Optional label to filter deletion. If specified, deletes all prompt versions that have this label. */
    label?: string | null;
    /** Optional version to filter deletion. If specified, deletes only this specific version of the prompt. */
    version?: number | null;
  }) => Promise<undefined>;

  /**
   * Get a list of prompts with their latest version, production version and shared tags.
   */
  promptsListV3: (input: {
    name?: string | null;
    label?: string | null;
    tag?: string | null;
    /** Only include prompts that have this version number. */
    version?: number | null;
    /** cursor from the previous response's meta.cursor, omit for the first page */
    cursor?: string | null;
    /** limit of items per page, between 1 and 100. Defaults to 10. */
    limit?: number | null;
    /** Optional filter to only include prompt versions created/updated on or after a certain datetime (ISO 8601) */
    fromUpdatedAt?: string | null;
    /** Optional filter to only include prompt versions created/updated before a certain datetime (ISO 8601) */
    toUpdatedAt?: string | null;
    /** JSON string containing an array of filter conditions, combined with AND. When provided, this takes precedence over name, version, label, tag, fromUpdatedAt, and toUpdatedAt. An empty array applies no filters. Project scoping and pagination always apply.  Each condition requires `type`, `column`, `operator`, and `value`. Supported types and columns: - `string`: `id`, `name`, `type`. Operators: `=`, `contains`, `does not contain`, `starts with`, `ends with`, `is not empty`. - `stringOptions`: `id`, `name`, `type`. Operators: `any of`, `none of`. Value: non-empty string array. - `number`: `version`. Operators: `=`, `>`, `<`, `>=`, `<=`. Value: number. - `datetime`: `createdAt`, `updatedAt`. Operators: `>`, `<`, `>=`, `<=`. Value: ISO 8601 timestamp. - `arrayOptions`: `labels`, `tags`. Operators: `any of`, `all of`, `none of`. Value: non-empty string array. - `stringObject`: `config`. Requires an additional `key` field. Operators: `=`, `contains`, `does not contain`, `starts with`, `ends with`, `is set`, `is not set`. Value: string (use an empty string for key-presence operators).  String equality is case-sensitive. String search operators use case-insensitive SQL pattern matching: `%` matches any sequence and `_` matches a single character. A backslash escapes these characters; JSON-escape the backslash in the filter value. Asterisks are literal. For config, an empty search value is treated as `is set`.  Filters select prompts with at least one matching version. The returned fields always describe each prompt's latest and production version, whether or not those versions match.  Example: [{"type":"string","column":"name","operator":"starts with","value":"tools/"},{"type":"string","column":"name","operator":"ends with","value":"/description"}] */
    filter?: string | null;
  }) => Promise<PromptMetaListV3Response>;

  /**
   * Create a new version for the prompt with the given `name`
   */
  promptsCreate: (input: {
    body: CreatePromptRequest;
  }) => Promise<Prompt>;

  /**
   * Get all score configs
   */
  scoreConfigsGet: (input: {
    /** Page number, starts at 1. */
    page?: number | null;
    /** Limit of items per page. If you encounter api issues due to too large page sizes, try to reduce the limit */
    limit?: number | null;
  }) => Promise<ScoreConfigs>;

  /**
   * Create a score configuration (config). Score configs are used to define the structure of scores
   */
  scoreConfigsCreate: (input: {
    /** Name of the score config. Max 80 characters. Only letters, numbers, underscores, spaces, periods, parentheses, and hyphens are allowed. */
    name: string;
    dataType: ScoreConfigDataType;
    /** Configure custom categories for categorical scores. Pass a list of objects with `label` and `value` properties. Categories are autogenerated for boolean configs and cannot be passed */
    categories?: (ConfigCategory)[] | null;
    /** Configure a minimum value for numerical scores. If not set, the minimum value defaults to -∞ */
    minValue?: number | null;
    /** Configure a maximum value for numerical scores. If not set, the maximum value defaults to +∞ */
    maxValue?: number | null;
    /** Description is shown across the Langfuse UI and can be used to e.g. explain the config categories in detail, why a numeric range was set, or provide additional context on config name or usage */
    description?: string | null;
  }) => Promise<ScoreConfig>;

  /**
   * Get a score config
   */
  scoreConfigsGetById: (input: {
    /** The unique langfuse identifier of a score config */
    configId: string;
  }) => Promise<ScoreConfig>;

  /**
   * Update a score config
   */
  scoreConfigsUpdate: (input: {
    /** The status of the score config showing if it is archived or not */
    isArchived?: boolean | null;
    /** Name of the score config. Max 80 characters. Only letters, numbers, underscores, spaces, periods, parentheses, and hyphens are allowed. */
    name?: string | null;
    /** Configure custom categories for categorical scores. Pass a list of objects with `label` and `value` properties. Categories are autogenerated for boolean configs and cannot be passed */
    categories?: (ConfigCategory)[] | null;
    /** Configure a minimum value for numerical scores. If not set, the minimum value defaults to -∞ */
    minValue?: number | null;
    /** Configure a maximum value for numerical scores. If not set, the maximum value defaults to +∞ */
    maxValue?: number | null;
    /** Description is shown across the Langfuse UI and can be used to e.g. explain the config categories in detail, why a numeric range was set, or provide additional context on config name or usage */
    description?: string | null;
    /** The unique langfuse identifier of a score config */
    configId: string;
  }) => Promise<ScoreConfig>;

  /**
   * Create scores asynchronously from a list of scores. Returns 202 if all scores are accepted, or 207 with accepted/rejected counts and error messages. Do not automatically retry a 207 batch. The generated reference shows only 200; the endpoint returns 202 or 207.
   */
  scoresCreate: (input: {
    body: CreateScoresRequest;
  }) => Promise<CreateScoresResponse>;

  /**
   * Delete a score (supports both trace and session scores)
   */
  scoresDelete: (input: {
    /** The unique langfuse identifier of a score */
    scoreId: string;
  }) => Promise<undefined>;

  /**
   * Get a list of scores with a polymorphic `value` field (v3).  The `value` field type depends on `dataType`: - `NUMERIC` → number - `BOOLEAN` → boolean - `CATEGORICAL`, `TEXT`, `CORRECTION` → string  The response always includes the core fields: id, projectId, name, value, dataType, source, timestamp, environment, createdAt, updatedAt.  Additional field groups can be requested via the `fields` parameter: - `details` — adds comment, configId, metadata - `subject` — adds the subject object describing the entity the score   is attached to: kind (trace, observation, session, or experiment),   id, and traceId for observation-level scores - `annotation` — adds authorUserId, queueId  Unknown group names return HTTP 400.
   */
  scoresGetMany: (input: {
    /** Number of items per page. Maximum 100, default 50. Requests with a limit greater than 100 return HTTP 400. */
    limit?: number | null;
    /** URL-safe base64 (base64url) cursor for pagination. Use the cursor from the previous response to get the next page. Absent on the final page. */
    cursor?: string | null;
    /** Comma-separated field groups to include in addition to the always-returned core fields. Allowed: details, subject, annotation — see the endpoint description for the fields each group adds. Unknown names return HTTP 400. */
    fields?: string | null;
    /** Comma-separated list of score IDs to filter by (OR within, AND across filters). */
    id?: string | null;
    /** Comma-separated list of score names to filter by. */
    name?: string | null;
    /** Comma-separated list of score sources to filter by (e.g. API, ANNOTATION, EVAL). Case-insensitive — `api` and `API` are equivalent. */
    source?: string | null;
    /** Comma-separated list of data types to filter by (NUMERIC, BOOLEAN, CATEGORICAL, TEXT, CORRECTION). Case-insensitive — `numeric` and `NUMERIC` are equivalent. Must be a single value when used with value, valueMin, or valueMax; otherwise the request returns HTTP 400. Must be NUMERIC when used with valueMin or valueMax. */
    dataType?: string | null;
    /** Comma-separated list of environments to filter by. */
    environment?: string | null;
    /** Comma-separated list of score config IDs to filter by. */
    configId?: string | null;
    /** Comma-separated list of annotation queue IDs to filter by. */
    queueId?: string | null;
    /** Comma-separated list of author user IDs to filter by. */
    authorUserId?: string | null;
    /** Comma-separated list of exact values to filter by. Requires a single dataType from NUMERIC, BOOLEAN, or CATEGORICAL; any other dataType, multiple dataTypes, or omitting dataType returns HTTP 400. For BOOLEAN, each value must be "true" or "false"; for NUMERIC, each value must be a finite number. Otherwise the request returns HTTP 400. */
    value?: string | null;
    /** Inclusive lower bound on the numeric value. Requires dataType=NUMERIC as a single value; otherwise the request returns HTTP 400. */
    valueMin?: number | null;
    /** Inclusive upper bound on the numeric value. Requires dataType=NUMERIC as a single value; otherwise the request returns HTTP 400. */
    valueMax?: number | null;
    /** Comma-separated list of trace IDs to filter by. Mutually exclusive with sessionId, experimentId. May be combined with observationId to scope the observation lookup to a specific trace. */
    traceId?: string | null;
    /** Comma-separated list of session IDs to filter by. Mutually exclusive with traceId, observationId, experimentId. */
    sessionId?: string | null;
    /** Comma-separated list of observation IDs to filter by. Requires traceId to be specified, because observation IDs are scoped to a trace. Mutually exclusive with sessionId, experimentId. Returns HTTP 400 when used without traceId. */
    observationId?: string | null;
    /** Comma-separated list of dataset run IDs (experiment IDs) to filter by. Mutually exclusive with traceId, sessionId, observationId. */
    experimentId?: string | null;
    /** Inclusive lower bound on the score timestamp. */
    fromTimestamp?: string | null;
    /** Exclusive upper bound on the score timestamp. */
    toTimestamp?: string | null;
  }) => Promise<GetScoresV3Response>;

  /**
   * Delete a specific trace
   */
  traceDelete: (input: {
    /** The unique langfuse identifier of the trace to delete */
    traceId: string;
  }) => Promise<DeleteTraceResponse>;

  /**
   * Delete multiple traces
   */
  traceDeleteMultiple: (input: {
    /** List of trace IDs to delete */
    traceIds: (string)[];
  }) => Promise<DeleteTraceResponse>;
};

export * from "./schemas.js";
