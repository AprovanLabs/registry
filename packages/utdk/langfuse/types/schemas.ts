export type CreateCommentRequest = {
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
};

export type CreateCommentResponse = {
  /** The id of the created object in Langfuse */
  id: string;
};

export type GetCommentsResponse = {
  data: (Comment)[];
  meta: UtilsMetaResponse;
};

/** An observation from the v2 API with field-group-based selection. Core fields are always present. Other fields are included only when their field group is requested. */
export type ObservationV2 = {
  /** The unique identifier of the observation */
  id: string;
  /** The trace ID associated with the observation */
  traceId: string | null;
  /** The start time of the observation */
  startTime: string;
  /** The end time of the observation */
  endTime: string | null;
  /** The project ID this observation belongs to */
  projectId: string;
  /** The physical parent observation ID, if present. Observations marked as app roots by the SDK may retain a non-null parent ID. */
  parentObservationId: string | null;
  /** The type of the observation (e.g. GENERATION, SPAN, EVENT) */
  type: string;
  /** Whether this observation is a logical root. This is true for observations without a physical parent and observations marked as app roots by the SDK. */
  isRootObservation?: boolean | null;
  /** The name of the observation */
  name?: string | null;
  /** The level of the observation */
  level?: ObservationLevel;
  /** The status message of the observation */
  statusMessage?: string | null;
  /** The version of the observation */
  version?: string | null;
  /** The environment from which this observation originated */
  environment?: string | null;
  /** Whether the observation is bookmarked */
  bookmarked?: boolean | null;
  /** Whether the observation is public */
  public?: boolean | null;
  /** The user ID associated with the observation */
  userId?: string | null;
  /** The session ID associated with the observation */
  sessionId?: string | null;
  /** The completion start time of the observation */
  completionStartTime?: string | null;
  /** The creation timestamp of the observation */
  createdAt?: string | null;
  /** The last update timestamp of the observation */
  updatedAt?: string | null;
  /** The input data of the observation */
  input?: unknown;
  /** The output data of the observation */
  output?: unknown;
  /** Additional metadata of the observation */
  metadata?: { [key: string]: unknown } | null;
  /** The model name as provided by the user */
  model?: string | null;
  /** The internal model ID matched by Langfuse */
  internalModelId?: string | null;
  /** The parameters of the model used for the observation */
  modelParameters?: unknown;
  /** The usage details of the observation. Key is the usage metric name, value is the number of units consumed. */
  usageDetails?: { [key: string]: number | undefined } | null;
  /** The cost details of the observation. Key is the cost metric name, value is the cost in USD. */
  costDetails?: { [key: string]: number | undefined } | null;
  /** The total cost of the observation in USD */
  totalCost?: number | null;
  /** The name of the pricing tier applied to this observation's usage costs */
  usagePricingTierName?: string | null;
  /** The prompt ID associated with the observation */
  promptId?: string | null;
  /** The prompt name associated with the observation */
  promptName?: string | null;
  /** The prompt version associated with the observation */
  promptVersion?: number | null;
  /** The latency in seconds */
  latency?: number | null;
  /** The time to first token in seconds */
  timeToFirstToken?: number | null;
  /** The matched model ID. Null when the `model` field group is not requested. */
  modelId: string | null;
  /** The input token price (USD per unit) from the matched model, serialized as a decimal string (e.g. "0.0001"). Null when the `model` field group is not requested. */
  inputPrice: string | null;
  /** The output token price (USD per unit) from the matched model, serialized as a decimal string (e.g. "0.0001"). Null when the `model` field group is not requested. */
  outputPrice: string | null;
  /** The total token price (USD per unit) from the matched model, serialized as a decimal string (e.g. "0.0001"). Null when the `model` field group is not requested. */
  totalPrice: string | null;
  /** The name of the parent trace */
  traceName?: string | null;
  /** Tags from the parent trace (denormalized onto the observation) */
  tags?: (string)[] | null;
  /** The release version of the parent trace */
  release?: string | null;
};

/** Configuration for a score */
export type ScoreConfig = {
  id: string;
  /** Score config name. Maximum 80 characters. */
  name: string;
  createdAt: string;
  updatedAt: string;
  projectId: string;
  dataType: ScoreConfigDataType;
  /** Whether the score config is archived. Defaults to false */
  isArchived: boolean;
  /** Sets minimum value for numerical scores. If not set, the minimum value defaults to -∞ */
  minValue?: number | null;
  /** Sets maximum value for numerical scores. If not set, the maximum value defaults to +∞ */
  maxValue?: number | null;
  /** Configures custom categories for categorical scores */
  categories?: (ConfigCategory)[] | null;
  /** Description of the score config */
  description?: string | null;
};

export type ConfigCategory = {
  value: number;
  label: string;
};

/** The value of the score. Must be passed as string for categorical and text scores, and numeric for boolean and numeric scores */
export type CreateScoreValue = number | string;

export type Comment = {
  id: string;
  projectId: string;
  createdAt: string;
  updatedAt: string;
  objectType: CommentObjectType;
  objectId: string;
  content: string;
  /** The user ID of the comment author */
  authorUserId?: string | null;
};

export type Dataset = {
  id: string;
  name: string;
  /** Description of the dataset */
  description: string | null;
  /** Metadata associated with the dataset */
  metadata: unknown;
  /** JSON Schema for validating dataset item inputs */
  inputSchema: { [key: string]: unknown } | null;
  /** JSON Schema for validating dataset item expected outputs */
  expectedOutputSchema: { [key: string]: unknown } | null;
  projectId: string;
  createdAt: string;
  updatedAt: string;
};

export type DatasetItem = {
  id: string;
  status: DatasetStatus;
  /** Input data for the dataset item */
  input: unknown;
  /** Expected output for the dataset item */
  expectedOutput: unknown;
  /** Metadata associated with the dataset item */
  metadata: unknown;
  /** The trace ID that sourced this dataset item */
  sourceTraceId: string | null;
  /** The observation ID that sourced this dataset item */
  sourceObservationId: string | null;
  datasetId: string;
  datasetName: string;
  createdAt: string;
  updatedAt: string;
  /** When this version of the dataset item became current. Listing dataset items with a `version` at or after this timestamp returns this item version, until the item is changed again. Self-hosted deployments that set `LANGFUSE_DATASET_SERVICE_WRITE_TO_VERSIONED_IMPLEMENTATION=false` update items in place, so there it stays at the item's first write. */
  version?: string | null;
  /** Resolved Langfuse media references found in input, expectedOutput, and metadata. */
  mediaReferences: (DatasetItemMediaReference)[];
};

export type DatasetItemMediaReference = {
  /** The dataset item field containing the reference */
  field: DatasetItemMediaReferenceField;
  /** The Langfuse media reference string, e.g. `@@@langfuseMedia:type=image/png|id=...|source=bytes@@@` */
  referenceString: string;
  /** JSONPath of the string holding the reference within the field, e.g. `$['image']` */
  jsonPath: string;
  /** The resolved media record. */
  media: DatasetItemMediaReferenceMedia;
};

export type DatasetItemMediaReferenceField = "input" | "expectedOutput" | "metadata";

export type DatasetItemMediaReferenceMedia = {
  /** The unique langfuse identifier of the media record */
  mediaId: string;
  /** The MIME type of the media record */
  contentType: string;
  /** The size of the media record in bytes */
  contentLength: number;
  /** The signed download URL of the media record */
  url: string;
  /** The expiry date and time of the download URL */
  urlExpiry: string;
};

/** Model definition used for calculating USD cost from usage submitted with observations.  Models can have either simple flat pricing or tiered pricing: - Flat pricing: Single price per usage type (legacy, but still supported) - Tiered pricing: Multiple pricing tiers with conditional matching based on usage patterns or observation attributes  The pricing tiers approach is recommended for models with usage-based pricing variations. When using tiered pricing, the flat price fields (inputPrice, outputPrice, prices) are populated from the default tier for backward compatibility. */
export type Model = {
  id: string;
  /** Name of the model definition. If multiple with the same name exist, they are applied in the following order: (1) custom over built-in, (2) newest according to startTime where model.startTime<observation.startTime */
  modelName: string;
  /** Regex pattern which matches this model definition to generation.model. Useful in case of fine-tuned models. If you want to exact match, use `(?i)^modelname$` */
  matchPattern: string;
  /** Apply only to generations which are newer than this ISO date. */
  startDate: string | null;
  /** Unit used by this model. */
  unit?: ModelUsageUnit;
  /** Deprecated. See 'prices' instead. Price (USD) per input unit */
  inputPrice: number | null;
  /** Deprecated. See 'prices' instead. Price (USD) per output unit */
  outputPrice: number | null;
  /** Deprecated. See 'prices' instead. Price (USD) per total unit. Cannot be set if input or output price is set. */
  totalPrice: number | null;
  /** Legacy tokenizer identifier retained for API compatibility. Ingestion no longer uses it to infer observation usage. */
  tokenizerId: string | null;
  /** Legacy tokenizer configuration retained for API compatibility. Ingestion no longer uses it to infer observation usage. */
  tokenizerConfig: unknown;
  /** Owner of the model definition. Only `PROJECT` models can be changed through the project models API. */
  scope: ModelScope;
  /** Deprecated. Use 'scope' instead. True when the model cannot be changed through the project models API, i.e. `scope` is `ORGANIZATION` or `LANGFUSE`. */
  isLangfuseManaged: boolean;
  /** Timestamp when the model was created */
  createdAt: string;
  /** Deprecated. Use 'pricingTiers' instead for models with usage-based pricing variations.  This field shows prices by usage type from the default pricing tier. Maintained for backward compatibility. If the model uses tiered pricing, this field will be populated from the default tier's prices. */
  prices: { [key: string]: ModelPrice | undefined };
  /** Array of pricing tiers with conditional pricing based on usage thresholds or observation attributes.  Pricing tiers enable accurate cost tracking for models that charge different rates based on usage patterns or request attributes (e.g., high-volume usage, large context windows, cached tokens, or service tiers).  Each model must have exactly one default tier (isDefault=true, priority=0) that serves as a fallback. Additional conditional tiers can be defined with specific matching criteria.  If this array is empty, the model uses legacy flat pricing from the inputPrice/outputPrice/totalPrice fields. */
  pricingTiers: (PricingTier)[];
};

export type ModelPrice = {
  price: number;
};

/** Condition for matching a pricing tier against usage details or observation attributes.  Usage-detail conditions treat usageDetailPattern as a regex, sum all matching usage values, and compare the sum to the numeric value. Model-parameter and metadata conditions match an exact top-level key against one or more string values. */
export type PricingTierCondition = PricingTierUsageCondition | PricingTierAttributeCondition;

/** Condition that sums usage details whose keys match a regex. */
export type PricingTierUsageCondition = {
  /** Regex pattern matched against usage detail keys. */
  usageDetailPattern: string;
  operator: PricingTierOperator;
  /** Numeric threshold for the summed matching usage values. */
  value: number;
  /** Whether the usage-detail regex is case-sensitive. */
  caseSensitive: boolean;
};

/** Condition that matches any configured value for a top-level observation attribute. */
export type PricingTierAttributeCondition = {
  /** Observation attribute object evaluated by this condition. */
  source: PricingTierAttributeSource;
  /** Exact top-level attribute key. */
  key: string;
  /** Membership operator. */
  operator: string;
  /** Accepted string attribute values. At least one value is required. */
  values: (string)[];
};

export type PricingTierAttributeSource = "model_parameters" | "metadata";

/** Condition input for matching a pricing tier. */
export type PricingTierConditionInput = PricingTierUsageConditionInput | PricingTierAttributeCondition;

/** Input condition that sums usage details whose keys match a regex. */
export type PricingTierUsageConditionInput = {
  /** Regex pattern matched against usage detail keys. */
  usageDetailPattern: string;
  operator: PricingTierOperator;
  /** Numeric threshold for the summed matching usage values. */
  value: number;
  /** Whether the usage-detail regex is case-sensitive. Defaults to false. */
  caseSensitive?: boolean | null;
};

/** Pricing tier definition with conditional pricing based on usage thresholds or observation attributes.  Pricing tiers enable accurate cost tracking for LLM providers that charge different rates based on usage patterns or request attributes. For example, some providers charge higher rates when context size exceeds certain thresholds or when an accelerated service tier is selected.  How tier matching works: 1. Tiers are evaluated in ascending priority order (priority 1 before priority 2, etc.) 2. The first tier where ALL conditions match is selected 3. If no conditional tiers match, the default tier is used as a fallback 4. The default tier has priority 0 and no conditions  Why priorities matter: - Lower priority numbers are evaluated first, allowing you to define specific cases before general ones - Example: Priority 1 for "high usage" (>200K tokens), Priority 2 for "medium usage" (>100K tokens), Priority 0 for default - Without proper ordering, a less specific condition might match before a more specific one  Every model must have exactly one default tier to ensure cost calculation always succeeds. */
export type PricingTier = {
  /** Unique identifier for the pricing tier */
  id: string;
  /** Name of the pricing tier for display and identification purposes.  Examples: "Standard", "High Volume Tier", "Large Context", "Extended Context Tier" */
  name: string;
  /** Whether this is the default tier. Every model must have exactly one default tier with priority 0 and no conditions.  The default tier serves as a fallback when no conditional tiers match, ensuring cost calculation always succeeds. It typically represents the base pricing for standard usage patterns. */
  isDefault: boolean;
  /** Priority for tier matching evaluation. Lower numbers = higher priority (evaluated first).  The default tier must always have priority 0. Conditional tiers should have priority 1, 2, 3, etc.  Example ordering: - Priority 0: Default tier (no conditions, always matches as fallback) - Priority 1: High usage tier (e.g., >200K tokens) - Priority 2: Medium usage tier (e.g., >100K tokens)  This ensures more specific conditions are checked before general ones. */
  priority: number;
  /** Array of conditions that must ALL be met for this tier to match (AND logic).  The default tier must have an empty conditions array. Conditional tiers should have one or more conditions that define when this tier's pricing applies.  Multiple conditions enable complex matching scenarios (e.g., "high input tokens AND low output tokens"). */
  conditions: (PricingTierCondition)[];
  /** Prices (USD) by usage type for this tier.  Common usage types: "input", "output", "total", "request", "image" Prices are specified in USD per unit (e.g., per token, per request, per second).  Example: {"input": 0.000003, "output": 0.000015} means $3 per million input tokens and $15 per million output tokens. */
  prices: { [key: string]: number | undefined };
};

/** Input schema for creating a pricing tier. The tier ID will be automatically generated server-side.  When creating a model with pricing tiers: - Exactly one tier must have isDefault=true (the fallback tier) - The default tier must have priority=0 and conditions=[] - All tier names and priorities must be unique within the model - Each tier must define at least one price  See PricingTier for detailed information about how tiers work and why they're useful. */
export type PricingTierInput = {
  /** Name of the pricing tier for display and identification purposes.  Must be unique within the model. Common patterns: "Standard", "High Volume Tier", "Extended Context" */
  name: string;
  /** Whether this is the default tier. Exactly one tier per model must be marked as default.  Requirements for default tier: - Must have isDefault=true - Must have priority=0 - Must have empty conditions array (conditions=[])  The default tier acts as a fallback when no conditional tiers match. Defaults to false when omitted. */
  isDefault?: boolean | null;
  /** Priority for tier matching evaluation. Lower numbers = higher priority (evaluated first).  Must be unique within the model. The default tier must have priority=0. Conditional tiers should use priority 1, 2, 3, etc. based on their specificity. */
  priority: number;
  /** Array of conditions that must ALL be met for this tier to match (AND logic).  The default tier must have an empty array (conditions=[]). Conditional tiers should define one or more conditions that specify when this tier's pricing applies.  Conditions can compare summed matching usage details to a numeric threshold, or exactly match a top-level model parameter or metadata value. */
  conditions: (PricingTierConditionInput)[];
  /** Prices (USD) by usage type for this tier. At least one price must be defined.  Common usage types: "input", "output", "total", "request", "image" Prices are in USD per unit (e.g., per token).  Example: {"input": 0.000003, "output": 0.000015} represents $3 per million input tokens and $15 per million output tokens. */
  prices: { [key: string]: number | undefined };
};

/** Comparison operators for pricing tier conditions */
export type PricingTierOperator = "gt" | "gte" | "lt" | "lte" | "eq" | "neq";

/** Unit of usage in Langfuse */
export type ModelUsageUnit = "CHARACTERS" | "TOKENS" | "MILLISECONDS" | "SECONDS" | "IMAGES" | "REQUESTS";

/** Owner of a model definition. Project definitions take precedence over organization definitions, which take precedence over Langfuse definitions. */
export type ModelScope = "PROJECT" | "ORGANIZATION" | "LANGFUSE";

export type ObservationLevel = "DEBUG" | "DEFAULT" | "WARNING" | "ERROR";

export type CommentObjectType = "TRACE" | "OBSERVATION" | "SESSION" | "PROMPT";

export type DatasetStatus = "ACTIVE" | "ARCHIVED";

export type ScoreSource = "ANNOTATION" | "API" | "EVAL";

export type ScoreConfigDataType = "NUMERIC" | "BOOLEAN" | "CATEGORICAL" | "TEXT";

export type ScoreDataType = "NUMERIC" | "BOOLEAN" | "CATEGORICAL" | "CORRECTION" | "TEXT";

export type DeleteDatasetItemResponse = {
  /** Success message after deletion */
  message: string;
};

export type CreateDatasetItemRequest = {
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
};

export type PaginatedDatasetItems = {
  data: (DatasetItem)[];
  meta: UtilsMetaResponse;
};

export type PaginatedDatasets = {
  data: (Dataset)[];
  meta: UtilsMetaResponse;
};

export type CreateDatasetRequest = {
  name: string;
  description?: string | null;
  metadata?: unknown;
  /** JSON Schema for validating dataset item inputs. When set, all new and existing dataset items will be validated against this schema. */
  inputSchema?: unknown;
  /** JSON Schema for validating dataset item expected outputs. When set, all new and existing dataset items will be validated against this schema. */
  expectedOutputSchema?: unknown;
};

export type GetMediaResponse = {
  /** The unique langfuse identifier of a media record */
  mediaId: string;
  /** The MIME type of the media record */
  contentType: string;
  /** The size of the media record in bytes */
  contentLength: number;
  /** The date and time when the media record was uploaded */
  uploadedAt: string;
  /** The download URL of the media record */
  url: string;
  /** The expiry date and time of the media record download URL */
  urlExpiry: string;
};

export type PatchMediaBody = {
  /** The date and time when the media record was uploaded */
  uploadedAt: string;
  /** The HTTP status code of the upload */
  uploadHttpStatus: number;
  /** The HTTP error message of the upload */
  uploadHttpError?: string | null;
  /** The time in milliseconds it took to upload the media record */
  uploadTimeMs?: number | null;
};

/** Request a presigned media upload URL. Provide exactly one context: a trace (traceId, optionally observationId) or a dataset item (datasetId + datasetItemId). field is required and must match the chosen context. */
export type GetMediaUploadUrlRequest = {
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
};

export type GetMediaUploadUrlResponse = {
  /** The presigned upload URL. If the asset is already uploaded, this will be null */
  uploadUrl?: string | null;
  /** The unique langfuse identifier of a media record */
  mediaId: string;
};

/** The MIME type of the media record */
export type MediaContentType = "image/png" | "image/jpeg" | "image/jpg" | "image/webp" | "image/gif" | "image/svg+xml" | "image/tiff" | "image/bmp" | "image/avif" | "image/heic" | "audio/mpeg" | "audio/mp3" | "audio/wav" | "audio/ogg" | "audio/oga" | "audio/aac" | "audio/mp4" | "audio/flac" | "audio/opus" | "audio/webm" | "video/mp4" | "video/webm" | "video/ogg" | "video/mpeg" | "video/quicktime" | "video/x-msvideo" | "video/x-matroska" | "text/plain" | "text/html" | "text/css" | "text/csv" | "text/markdown" | "text/x-python" | "application/javascript" | "text/x-typescript" | "application/x-yaml" | "application/pdf" | "application/msword" | "application/vnd.ms-excel" | "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" | "application/zip" | "application/json" | "application/xml" | "application/octet-stream" | "application/vnd.openxmlformats-officedocument.wordprocessingml.document" | "application/vnd.openxmlformats-officedocument.presentationml.presentation" | "application/rtf" | "application/x-ndjson" | "application/vnd.apache.parquet" | "application/gzip" | "application/x-tar" | "application/x-7z-compressed";

export type MetricsV2Response = {
  /** The metrics data. Each item in the list contains the metric values and dimensions requested in the query. Format varies based on the query parameters. Histograms will return an array with [lower, upper, height] tuples. */
  data: ({ [key: string]: unknown })[];
};

/** Legacy tokenizer identifier retained for API compatibility. Ingestion no longer uses it to infer observation usage. */
export type ModelTokenizerId = "openai" | "claude";

export type PaginatedModels = {
  data: (Model)[];
  meta: UtilsMetaResponse;
};

export type CreateModelRequest = {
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
};

/** Response containing observations with field-group-based filtering and cursor-based pagination.  The `data` array contains observation objects with only the requested field groups included. Use the `cursor` in `meta` to retrieve the next page of results. The array may contain fewer than the requested `limit` items, or be empty, while a cursor is present. Continue until the cursor is absent. */
export type ObservationsV2Response = {
  /** Array of observation objects. Fields included depend on the `fields` parameter in the request. */
  data: (ObservationV2)[];
  meta: ObservationsV2Meta;
};

/** Metadata for cursor-based pagination. */
export type ObservationsV2Meta = {
  /** Present when an empty page has a cursor; continue requesting pages until the cursor is absent. */
  comment?: string | null;
};

export type MembershipRole = "OWNER" | "ADMIN" | "MEMBER" | "VIEWER";

export type MembershipRequest = {
  userId: string;
  role: MembershipRole;
};

export type DeleteMembershipRequest = {
  userId: string;
};

export type MembershipResponse = {
  userId: string;
  role: MembershipRole;
  email: string;
  name: string;
};

export type MembershipDeletionResponse = {
  message: string;
  userId: string;
};

export type MembershipsResponse = {
  memberships: (MembershipResponse)[];
};

export type Projects = {
  data: (Project)[];
};

export type Organization = {
  /** The unique identifier of the organization */
  id: string;
  /** The name of the organization */
  name: string;
};

export type Project = {
  id: string;
  name: string;
  /** The organization this project belongs to */
  organization: Organization;
  /** Metadata for the project */
  metadata: { [key: string]: unknown };
  /** Number of days to retain data. Null or 0 means no retention. Omitted if no retention is configured. */
  retentionDays?: number | null;
};

export type ProjectDeletionResponse = {
  success: boolean;
  message: string;
};

/** List of API keys for a project */
export type ApiKeyList = {
  apiKeys: (ApiKeySummary)[];
};

/** Summary of an API key */
export type ApiKeySummary = {
  id: string;
  createdAt: string;
  /** Expiration timestamp. Null if the key does not expire. */
  expiresAt?: string | null;
  lastUsedAt?: string | null;
  /** Name of the API key. Contains the same value as note; null if no name was provided. */
  name?: string | null;
  /** Deprecated alias for name. Contains the same value as name. */
  note?: string | null;
  publicKey: string;
  displaySecretKey: string;
  /** Permission set assigned to the API key, such as APPLICATION or LEGACY_PROJECT_API_KEY. Null if the key does not have exactly one permission set. */
  role?: string | null;
};

/** Response for API key creation */
export type ApiKeyResponse = {
  id: string;
  createdAt: string;
  /** Expiration timestamp. Null if the key does not expire. */
  expiresAt?: string | null;
  publicKey: string;
  secretKey: string;
  displaySecretKey: string;
  /** Name of the API key. Contains the same value as note; null if no name was provided. */
  name?: string | null;
  /** Deprecated alias for name. Contains the same value as name. */
  note?: string | null;
  /** Permission set assigned to the API key. LEGACY_PROJECT_API_KEY if no role was requested. */
  role?: string | null;
};

/** Response for API key deletion */
export type ApiKeyDeletionResponse = {
  success: boolean;
};

export type PromptMetaListV3Meta = {
  limit: number;
};

export type PromptMetaListV3Response = {
  data: (PromptMetaV3)[];
  meta: PromptMetaListV3Meta;
};

/** A prompt with its latest and production version. Filters select prompts with at least one matching version; the returned fields always describe the latest and the production version. Fetch a version with `GET /api/public/v2/prompts/{promptName}` for its content and config. */
export type PromptMetaV3 = {
  name: string;
  /** Indicates whether the latest version is a text or chat prompt. */
  type: PromptType;
  /** Tags of the prompt. Tags are shared across all versions. */
  tags: (string)[];
  latestVersion: number;
  latestVersionCreatedAt: string;
  /** Version assigned the production label, or null when no version is assigned. */
  productionVersion: number | null;
  /** Creation time of the production version, or null when no version is assigned. */
  productionVersionCreatedAt: string | null;
};

export type CreatePromptRequest = CreateChatPromptRequest | CreateTextPromptRequest;

export type CreateChatPromptRequest = {
  /** The full prompt name, including any folder path, with at most 255 characters. */
  name: string;
  prompt: (ChatMessageWithPlaceholders)[];
  config?: unknown;
  type: CreateChatPromptType;
  /** List of deployment labels of this prompt version. At most 4000 labels, counting the "latest" label Langfuse adds. */
  labels?: (string)[] | null;
  /** List of tags to apply to all versions of this prompt. At most 200 tags. */
  tags?: (string)[] | null;
  /** Commit message for this prompt version. */
  commitMessage?: string | null;
};

export type CreateTextPromptRequest = {
  /** The full prompt name, including any folder path, with at most 255 characters. */
  name: string;
  prompt: string;
  config?: unknown;
  type?: CreateTextPromptType;
  /** List of deployment labels of this prompt version. At most 4000 labels, counting the "latest" label Langfuse adds. */
  labels?: (string)[] | null;
  /** List of tags to apply to all versions of this prompt. At most 200 tags. */
  tags?: (string)[] | null;
  /** Commit message for this prompt version. */
  commitMessage?: string | null;
};

export type Prompt = { type?: "chat" } & ChatPrompt | { type?: "text" } & TextPrompt;

export type PromptType = "chat" | "text";

export type BasePrompt = {
  name: string;
  version: number;
  config: unknown;
  /** List of deployment labels of this prompt version. */
  labels: (string)[];
  /** List of tags. Used to filter via UI and API. The same across versions of a prompt. */
  tags: (string)[];
  /** Commit message for this prompt version. */
  commitMessage?: string | null;
  /** The dependency resolution graph for the current prompt. Null if the prompt has no dependencies or if `resolve=false` was used. */
  resolutionGraph?: { [key: string]: unknown } | null;
};

export type ChatMessageWithPlaceholders = ChatMessage | PlaceholderMessage;

export type ChatMessage = {
  role: string;
  content: string;
  type?: ChatMessageType;
};

export type ChatMessageType = "chatmessage";

export type PlaceholderMessage = {
  name: string;
  type?: PlaceholderMessageType;
};

export type PlaceholderMessageType = "placeholder";

export type TextPrompt = {
  prompt: string;
};

export type ChatPrompt = {
  prompt: (ChatMessageWithPlaceholders)[];
};

export type CreateChatPromptType = "chat";

export type CreateTextPromptType = "text";

export type ScoreConfigs = {
  data: (ScoreConfig)[];
  meta: UtilsMetaResponse;
};

export type CreateScoreConfigRequest = {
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
};

export type UpdateScoreConfigRequest = {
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
};

export type CreateScoresRequest = (CreateScoreRequest)[];

export type CreateScoreRequest = {
  id?: string | null;
  traceId?: string | null;
  sessionId?: string | null;
  observationId?: string | null;
  datasetRunId?: string | null;
  name: string;
  /** The value of the score. Must be passed as string for categorical and text scores, and numeric for boolean and numeric scores. Boolean score values must equal either 1 or 0 (true or false). Text score values must be between 1 and 500 characters. */
  value: CreateScoreValue;
  comment?: string | null;
  metadata?: { [key: string]: unknown } | null;
  /** The environment of the score. Can be any lowercase alphanumeric string with hyphens and underscores that does not start with 'langfuse'. */
  environment?: string | null;
  /** The annotation queue referenced by the score. Indicates if score was initially created while processing annotation queue. */
  queueId?: string | null;
  /** The data type of the score. When passing a configId this field is inferred. Otherwise, this field must be passed or will default to numeric. */
  dataType?: ScoreDataType;
  /** Reference a score config on a score. The unique langfuse identifier of a score config. When passing this field, the dataType and stringValue fields are automatically populated. */
  configId?: string | null;
  /** The source of the score. Defaults to API. Set to ANNOTATION to prefill scores (e.g. from an LLM) for a human reviewer to verify in an annotation queue. When source is ANNOTATION, a configId is required unless dataType is CORRECTION. EVAL is reserved for internal evaluator outputs and is not accepted on this endpoint. */
  source?: CreateScoreSource;
  /** The timestamp of the score, as an ISO 8601 datetime with a timezone offset. Defaults to the time the request is received. To update an existing score, send it again with the same id and timestamp. */
  timestamp?: string | null;
};

/** Source values accepted when creating a score via the public REST API. EVAL is reserved for internal evaluator outputs and is intentionally not exposed here — use commons.ScoreSource when reading scores. */
export type CreateScoreSource = "API" | "ANNOTATION";

export type CreateScoresResponse = CreateScoreBatchResults | CreateScoreBatchResponse;

/** Batch accepted (HTTP 202). */
export type CreateScoreBatchResponse = {
  message: string;
};

/** Acceptance counts and errors (HTTP 207). */
export type CreateScoreBatchResults = {
  accepted: number;
  rejected: number;
  errors: (CreateScoreBatchError)[];
};

export type CreateScoreBatchError = {
  message: string;
};

export type ScoreSubjectTraceV3 = {
  /** The trace ID. */
  id: string;
};

export type ScoreSubjectObservationV3 = {
  /** The observation ID. */
  id: string;
  /** The parent trace ID, if available. */
  traceId?: string | null;
};

export type ScoreSubjectSessionV3 = {
  /** The session ID. */
  id: string;
};

export type ScoreSubjectExperimentV3 = {
  /** The dataset run ID (experiment ID). */
  id: string;
};

/** A reference to the entity this score is attached to. Discriminated by "kind" — one of trace, observation, session, or experiment. */
export type ScoreSubjectV3 = { kind?: "trace" } & ScoreSubjectTraceV3 | { kind?: "observation" } & ScoreSubjectObservationV3 | { kind?: "session" } & ScoreSubjectSessionV3 | { kind?: "experiment" } & ScoreSubjectExperimentV3;

export type BaseScoreV3 = {
  id: string;
  projectId: string;
  name: string;
  source: ScoreSource;
  timestamp: string;
  /** The environment from which this score originated. */
  environment: string;
  createdAt: string;
  updatedAt: string;
  /** Optional comment attached to the score. Present when "details" is included in the fields parameter. */
  comment?: string | null;
  /** The score config ID, if this score was created from a config. Present when "details" is included in the fields parameter. */
  configId?: string | null;
  /** Arbitrary metadata attached to the score. Present when "details" is included in the fields parameter. */
  metadata?: { [key: string]: unknown } | null;
  /** The user who created this score, if available. Present when "annotation" is included in the fields parameter. */
  authorUserId?: string | null;
  /** The annotation queue this score belongs to, if any. Present when "annotation" is included in the fields parameter. */
  queueId?: string | null;
  /** The entity this score is attached to (trace, observation, session, or experiment). Present when "subject" is included in the fields parameter. */
  subject?: ScoreSubjectV3;
};

export type NumericScoreV3 = {
  /** The numeric value of the score. */
  value: number;
};

export type BooleanScoreV3 = {
  /** The boolean value of the score. */
  value: boolean;
};

export type CategoricalScoreV3 = {
  /** The string category value of the score. */
  value: string;
};

export type TextScoreV3 = {
  /** The text content of the score. */
  value: string;
};

export type CorrectionScoreV3 = {
  /** The correction content of the score. Empty string if not set. */
  value: string;
};

export type ScoreV3 = { dataType?: "NUMERIC" } & NumericScoreV3 | { dataType?: "BOOLEAN" } & BooleanScoreV3 | { dataType?: "CATEGORICAL" } & CategoricalScoreV3 | { dataType?: "TEXT" } & TextScoreV3 | { dataType?: "CORRECTION" } & CorrectionScoreV3;

export type GetScoresV3Meta = {
  limit: number;
};

export type GetScoresV3Response = {
  data: (ScoreV3)[];
  meta: GetScoresV3Meta;
};

export type DeleteTraceResponse = {
  message: string;
};

export type UtilsMetaResponse = {
  /** current page number */
  page: number;
  /** number of items per page */
  limit: number;
  /** number of total items given the current filters/selection (if any) */
  totalItems: number;
  /** number of total pages given the current limit */
  totalPages: number;
};

/** Metadata for cursor-based pagination. */
export type UtilsCursorMetaResponse = {
  /** Opaque cursor for the next page. Omitted when there is no next page. */
  cursor?: string | null;
};
