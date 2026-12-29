/** The list of backups that exist in the project. */
export type BackupList = {
  /** List of backup objects */
  data?: (BackupModel)[];
  /** Cursor envelope for the next page. `null` (or absent) on the final page of results. */
  pagination?: PaginationResponse | null;
  /** Backups that this API version can't describe, because they use features this API version can't represent. They still exist but are not included in `data`. Entries are paginated with the items, so a page's `data` may hold fewer than `limit` items, or none, while `pagination.next` is set. The array is empty when there are none. */
  incompatible_data: (IncompatibleBackup)[];
};

/** The BackupModel describes the configuration and status of a Pinecone backup. When `status` is `Scheduled`, `scheduled_execution_at` is set to the planned run time. */
export type BackupModel = {
  /** Unique identifier for the backup. */
  backup_id: string;
  /** Name of the index from which the backup was taken. */
  source_index_name: string;
  /** ID of the index from which the backup was taken. */
  source_index_id: string;
  /** The deletion timestamp when the source index has been deleted. Not present for backups associated with an active index. */
  source_index_deleted_at?: string;
  /** Optional user-defined name for the backup. */
  name?: string | null;
  /** Optional description providing context for the backup. */
  description?: string | null;
  /** Current status of the backup. `Scheduled` means a backup schedule has queued the backup and it has not started yet; it begins at `scheduled_execution_at`. */
  status: string;
  /** Present when `status` is `Scheduled`. RFC 3339 timestamp when the backup is planned to run. */
  scheduled_execution_at?: string;
  /** Cloud provider where the backup is stored. */
  cloud: string;
  /** Cloud region where the backup is stored. */
  region: string;
  schema?: IndexSchema;
  /** Total number of records in the backup. */
  record_count?: number | null;
  /** Number of namespaces in the backup. */
  namespace_count?: number | null;
  /** Size of the backup in bytes. */
  size_bytes?: number | null;
  tags?: IndexTags;
  /** Timestamp when the backup was created. */
  created_at: string;
};

/** A backup produced by a schedule, including lifecycle status. When `status` is `Scheduled`, `scheduled_execution_at` is set to the planned run time. */
export type BackupScheduleHistoryItem = {
  /** Unique identifier for the backup. */
  backup_id: string;
  /** ID of the index from which the backup was taken. */
  source_index_id: string;
  /** Name of the index from which the backup was taken. */
  source_index_name: string;
  /** Custom user tags on this backup snapshot. Keys must be 80 characters or less. Values must be 120 characters or less. Keys must be alphanumeric, '_', or '-'. Values must be alphanumeric, ';', '@', '_', '-', '.', '+', or ' '. To unset a key, set the value to be an empty string. `null` when no tags are set. */
  tags?: { [key: string]: string | undefined } | null;
  /** Name of the backup. */
  name: string;
  /** Optional description of the backup, or `null`. */
  description?: string | null;
  /** Current lifecycle status of the backup. */
  status: string;
  /** Cloud provider where the backup is stored. */
  cloud: string;
  /** Cloud region where the backup is stored. */
  region: string;
  /** Index schema associated with the backup, or `null` if not applicable. */
  schema?: IndexSchema | null;
  /** Total number of records in the backup. `null` until the backup reaches status `Ready`. */
  record_count?: number | null;
  /** Number of namespaces in the backup. `null` until the backup reaches status `Ready`. */
  namespace_count?: number | null;
  /** Approximate stored size of this scheduled-backup snapshot, in bytes. `null` until the backup reaches status `Ready`. */
  size_bytes?: number | null;
  /** RFC 3339 timestamp when the backup record was created. */
  created_at: string;
  /** Present when `status` is `Scheduled`. RFC 3339 timestamp when the backup is planned to run. */
  scheduled_execution_at?: string;
};

/** Paginated list of backups created by a specific backup schedule. */
export type BackupScheduleHistoryList = {
  /** Backups from this schedule for the current page. */
  data: (BackupScheduleHistoryItem)[];
  /** Cursor envelope for the next page. `null` (or absent) on the final page of results. */
  pagination?: PaginationResponse | null;
  /** Backups from this schedule that this API version can't describe, because they use features this API version can't represent. They still exist but are not included in `data`. Entries are paginated with the items, so a page's `data` may hold fewer than `limit` items, or none, while `pagination.next` is set. The array is empty when there are none. */
  incompatible_data: (IncompatibleBackup)[];
};

/** Paginated list of backup schedules for an index. */
export type BackupScheduleList = {
  /** Backup schedules returned for this page. */
  data: (BackupScheduleResponse)[];
  /** Cursor envelope for the next page. `null` (or absent) on the final page of results. */
  pagination?: PaginationResponse | null;
  /** Backup schedules that this API version can't describe, because they use features this API version can't represent. They still exist but are not included in `data`. Entries are paginated with the items, so a page's `data` may hold fewer than `limit` items, or none, while `pagination.next` is set. The array is empty when there are none. */
  incompatible_data: (IncompatibleBackupSchedule)[];
};

/** Time-based schedule configuration for automatic index backups. Only time-based schedules are supported. */
export type BackupScheduleRequestSchedule = {
  /** Schedule category. Only time-based schedules are supported. */
  type: string;
  /** How often the scheduled backup runs. */
  frequency: string;
};

/** Describes a backup schedule for an index. */
export type BackupScheduleResponse = {
  /** Unique identifier for the backup schedule. */
  schedule_id: string;
  /** User-defined name for the backup schedule. */
  name: string;
  /** ID of the index this schedule backs up. */
  index_id: string;
  /** Pinecone project that contains this schedule (same project as the source index). */
  project_id: string;
  /** Schedule category. Only time-based schedules are supported. */
  schedule_type: string;
  /** How often the scheduled backup runs. */
  frequency: string;
  /** Number of days backups created by this schedule are retained. */
  retention_expire_after_days: number;
  /** Whether the schedule is active. Disabled schedules do not run. */
  enabled: boolean;
  /** Always present. RFC 3339 timestamp of the next planned backup run when `enabled` is `true`. `null` when `enabled` is `false`; no backup is scheduled until the schedule is re-enabled. */
  next_scheduled_run: string | null;
  /** RFC 3339 timestamp when the schedule was created. */
  created_at: string;
};

/** Retention policy for backups created by this schedule. Backups older than the retention window may be removed. */
export type BackupScheduleRetentionInput = {
  /** Number of days to retain each backup created by this schedule. Must be at least 1 and no more than the service-configured maximum; a value outside that range is rejected with `400`. */
  expire_after_days: number;
};

/** Deployment configuration for a bring-your-own-compute (BYOC) index. */
export type ByocDeployment = {
  /** Identifies this as a BYOC deployment. Must be `byoc`. */
  deployment_type: "byoc";
  /** The BYOC environment where the index is hosted. */
  environment: string;
};

/** The list of collections that exist in the project. */
export type CollectionList = {
  /** List of collections in the project */
  collections?: (CollectionModel)[];
  /** Collections that this API version can't describe, because they use features this API version can't represent. They still exist but are not included in `collections`. The array is empty when there are none. */
  incompatible_collections: (IncompatibleCollection)[];
};

/** The CollectionModel describes the configuration and status of a Pinecone collection. */
export type CollectionModel = {
  /** The name of the collection. */
  name: string;
  /** The size of the collection in bytes. */
  size?: number;
  /** The status of the collection.  Possible values: `Initializing`, `Ready`, `Terminating`, or `Terminated`. */
  status: string;
  /** The dimension of the vectors stored in each record held in the collection. */
  dimension?: number;
  /** The number of records stored in the collection. */
  vector_count?: number;
  /** The environment where the collection is hosted. */
  environment: string;
};

/** Configuration updates to apply to an existing index. All fields are optional; only the fields you include are modified.  - `deployment`: Update pod-based scaling parameters (`replicas`, `pod_type`). Deployment type and cloud/region cannot be changed. - `schema`: Update `semantic_text` field embedding parameters, on a legacy integrated index created via create-for-model. Only `write_parameters` and `read_parameters` may be changed; the model cannot be changed after creation. - `read_capacity`: Update read capacity mode or dedicated node configuration for managed and BYOC indexes. Not applicable to pod-based indexes. - `tags`: Update or delete index tags. Setting a tag value to `""` removes the tag. - `deletion_protection`: Enable or disable deletion protection. */
export type ConfigureIndexRequest = {
  deployment?: PatchIndexDeploymentRequest;
  schema?: PatchIndexSchema;
  read_capacity?: ReadCapacityPatch;
  tags?: IndexTags;
  deletion_protection?: DeletionProtection;
};

/** How a conversion handles a source record the new index cannot take, such as a record whose metadata value for a `full_text_search` field is not a string. Records the schema can hold are never affected. If omitted, `on_error` is `abort`. */
export type ConversionErrorMode = {
  /** What a record the new index cannot take does to the conversion.  Possible values: - `abort`: the conversion fails, and the job's `error` names the record and the reason. - `continue`: the record is skipped and counted in the job's `records_skipped`. */
  on_error?: string;
};

/** The conversion jobs in the project. */
export type ConversionJobList = {
  /** The conversion jobs on this page, newest first. */
  data: (ConversionJobModel)[];
  /** Cursor envelope for the next page. `null` (or absent) on the final page of results. */
  pagination?: PaginationResponse | null;
  /** Conversion jobs that this API version can't describe, because they use features this API version can't represent. They still exist but are not included in `data`. Entries are paginated with the items, so a page's `data` may hold fewer than `limit` items, or none, while `pagination.next` is set. The array is empty when there are none. */
  incompatible_data: (IncompatibleConversionJob)[];
};

/** The status and progress of a job that converts a vector index into a document index. */
export type ConversionJobModel = {
  /** Identifies the job when describing or cancelling it. */
  conversion_job_id: string;
  /** Name of the index being converted. `null` once that index has been deleted. */
  source_index_name?: string | null;
  /** Identifies the vector index the job reads from. Stays set after that index is deleted. */
  source_index_id: string;
  /** Name of the document index the job fills. */
  target_index_name: string;
  /** ID of the document index the job fills. */
  target_index_id: string;
  /** Status of the conversion job.  Possible values: `Pending`, `InProgress`, `Completed`, `Failed`, or `Cancelled`. */
  status: string;
  error_mode?: ConversionErrorMode;
  /** Progress of the conversion job, from 0 to 100. Absent until the job has started. */
  percent_complete?: number;
  /** The number of source records written to the document index so far. */
  records_converted?: number;
  /** The number of source records skipped because the document index cannot take them. Always `0` when `error_mode.on_error` is `abort`. */
  records_skipped?: number;
  /** Why the job failed, when its status is `Failed`. `null` otherwise. */
  error?: string | null;
  /** Timestamp when the conversion job was created. */
  created_at: string;
  /** Timestamp when the conversion job ended as `Completed`, `Failed`, or `Cancelled`. `null` until then. */
  completed_at?: string | null;
};

/** The configuration of the document index a vector index is converted into. */
export type ConvertIndexRequest = {
  /** The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'. */
  name: string;
  schema: CreateIndexSchema;
  error_mode?: ConversionErrorMode;
  tags?: IndexTags;
  deletion_protection?: DeletionProtection;
  read_capacity?: ReadCapacity;
};

/** The response for converting an index. */
export type ConvertIndexResult = {
  /** Pass to Describe a conversion job to track the conversion's progress. */
  conversion_job_id: string;
  /** The ID of the document index that was created. */
  index_id: string;
};

/** The configuration needed to create a backup of an index. */
export type CreateBackupRequest = {
  /** The name of the backup. Must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or `-`; any other value is rejected with `400`. */
  name?: string;
  /** A description of the backup. */
  description?: string;
};

/** Name, cadence, and retention for an index's automatic backups. */
export type CreateBackupScheduleRequest = {
  /** User-defined name for the backup schedule. */
  name: string;
  schedule: BackupScheduleRequestSchedule;
  retention: BackupScheduleRetentionInput;
};

/** The configuration needed to create a Pinecone collection. */
export type CreateCollectionRequest = {
  /** The name of the collection to be created. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'. */
  name: string;
  /** The name of the index to be used as the source for the collection. */
  source: string;
};

/** Dense embedding configuration for a `string` field. Pinecone embeds the field's text when documents are upserted or updated, and the query text when a search scores the field with an `embed` scoring method.  Every key is optional; `{}` selects the default model at its default dimension and metric. Fixed at creation. */
export type CreateEmbedConfig = {
  /** The name of a hosted dense embedding model. Defaults to `llama-text-embed-v2`.  Refer to the [model guide](https://docs.pinecone.io/guides/index-data/create-an-index#embedding-models) for available models. */
  model?: string;
  /** The dimension of the embedding vectors. Defaults to the model's default dimension.  Refer to the [model guide](https://docs.pinecone.io/guides/index-data/create-an-index#embedding-models) for each model's supported dimensions. */
  dimension?: number;
  /** Where the model processes your data. Defaults to the model's default processing location.  Supported processing locations depend on the model and your plan. See [Processing locations](https://docs.pinecone.io/guides/index-data/processing-locations). */
  processing_location?: string;
  /** The distance metric used for similarity search. Defaults to the model's default metric.  Possible values: `cosine`, `dotproduct`, or `euclidean`. */
  metric?: string;
  /** Model-specific parameters applied when embedding document text, such as `truncate`. Omitted parameters take the model's defaults.  Set `raw_input: true` to embed the text exactly as written, with no task instruction added. `raw_input` is accepted only by models that take `task_type`, such as `gemini-embedding-2`, and can't be set together with `task_type`. When `write_parameters` sets it, queries are embedded as written too unless `read_parameters` sets `raw_input: false`, and `read_parameters` can't set `task_type`. */
  write_parameters?: { [key: string]: unknown };
  /** Model-specific parameters applied when embedding search query text, such as `truncate`. Omitted parameters take the model's defaults.  Set `raw_input: true` to embed the query text exactly as written. It can't be set together with `task_type`. */
  read_parameters?: { [key: string]: unknown };
};

/** The desired configuration for the index and associated embedding model. */
export type CreateIndexForModelRequest = {
  /** The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'. */
  name: string;
  /** The public cloud where you would like your index hosted.  Possible values: `gcp`, `aws`, or `azure`. */
  cloud: string;
  /** The region where you would like your index to be created. */
  region: string;
  deletion_protection?: DeletionProtection;
  tags?: IndexTags;
  schema?: MetadataSchema;
  read_capacity?: ReadCapacity;
  /** Specify the integrated embedding configuration for the legacy integrated index.  Once set, the model and field map can't be changed, but you can later update the read parameters and write parameters of a legacy integrated index.  Refer to the [model guide](https://docs.pinecone.io/guides/index-data/create-an-index#embedding-models) for available models and model details. */
  embed: { model: string; metric?: string; field_map: { [key: string]: unknown }; dimension?: number; read_parameters?: { [key: string]: unknown }; write_parameters?: { [key: string]: unknown } };
};

/** The configuration needed to create a Pinecone index from a backup. */
export type CreateIndexFromBackupRequest = {
  /** The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'. */
  name: string;
  tags?: IndexTags;
  deletion_protection?: DeletionProtection;
  read_capacity?: ReadCapacity;
  deployment?: RestoreDeploymentRequest;
};

/** The response for creating an index from a backup. */
export type CreateIndexFromBackupResponse = {
  /** The ID of the restore job that was created. */
  restore_job_id: string;
  /** The ID of the index that was created from the backup. */
  index_id: string;
};

/** Configuration for a new index.  The `schema` field is required and defines the typed fields for the index. The `deployment` field selects infrastructure and defaults to managed (serverless) on AWS `us-east-1` if omitted. The `name` is auto-generated if not provided. */
export type CreateIndexRequest = {
  /** The name of the index. Must be unique within the project, start and end with an alphanumeric character, and contain only lower case alphanumeric characters or '-'. Generated automatically if not provided. */
  name?: string;
  deployment?: IndexDeploymentRequest;
  schema: CreateIndexSchema;
  /** The ID of a customer-managed encryption key (CMEK) to use for this index. Requires CMEK to be enabled for your organization. Encrypted indexes cannot have `full_text_search` fields: a request that sets `cmek_id` and declares one is rejected, and a project that enforces CMEK rejects any schema with a `full_text_search` field with `412`. */
  cmek_id?: string;
  read_capacity?: ReadCapacity;
  tags?: IndexTags;
  deletion_protection?: DeletionProtection;
};

/** The fields the index searches over: dense vectors, sparse vectors, string fields searched by full-text search or by embeddings Pinecone derives from their text, and a media field whose text and files Pinecone embeds.  An index has one dense vector slot and one sparse vector slot: at most one field can be a `dense_vector` field, a `media` field, or a field that declares `embed`, and at most one can be a `sparse_vector` field or declare `sparse_embed`. Metadata isn't declared in the schema; it's indexed automatically from the documents you upsert. */
export type CreateIndexSchema = {
  /** A map of field names to field configurations. Names are at most 64 bytes and can't start with `$`. Names starting with `_` are reserved; to create a vector index with the reserved `_values` and `_sparse_values` fields, see [Adopt the Documents API](https://docs.pinecone.io/guides/index-data/adopt-the-documents-api#what-this-means-for-your-existing-code). */
  fields: { [key: string]: CreateIndexSchemaField | undefined };
};

/** The configuration of a single field. `type` determines how the field is stored and searched. */
export type CreateIndexSchemaField = DenseVectorField | SparseVectorField | StringField | MediaField;

/** Embedding configuration for a `media` field. Pinecone embeds each document's value when documents are upserted or updated, and the query when a search scores the field with an `embed` scoring method.  `model` is required, and must be a model whose `modalities` in `GET /models` include a file type, such as `image`. Other keys take the model's defaults. Fixed at creation. */
export type CreateMediaEmbedConfig = {
  /** The name of a hosted multimodal embedding model, such as `gemini-embedding-2`. List the models that read files with `GET /models?modality=image` or `GET /models?modality=pdf`. */
  model: string;
  /** The dimension of the embedding vectors. Defaults to the model's default dimension. `GET /models` lists each model's supported dimensions. */
  dimension?: number;
  /** Where the model processes your data. Defaults to the model's default processing location.  Supported processing locations depend on the model and your plan. See [Processing locations](https://docs.pinecone.io/guides/index-data/processing-locations). */
  processing_location?: string;
  /** The distance metric used for similarity search. Defaults to the model's default metric. `gemini-embedding-2` takes `cosine` only.  Possible values: `cosine`, `dotproduct`, or `euclidean`. */
  metric?: string;
  /** Model-specific parameters applied when embedding document values, such as `truncate`; `task_type` is not recommended. Omitted parameters take the model's defaults. Set `raw_input: true` to send adjacent text parts as written instead of separated by a newline; it follows the same rules as `raw_input` on a `string` field's `embed`. */
  write_parameters?: { [key: string]: unknown };
  /** Model-specific parameters applied when embedding the query, such as `truncate`; `task_type` is not recommended. Omitted parameters take the model's defaults. `raw_input` works as in `write_parameters`. */
  read_parameters?: { [key: string]: unknown };
};

/** Learned-sparse embedding configuration for a `string` field. Pinecone embeds the field's text when documents are upserted or updated, and the query text when a search scores the field with a `sparse_embed` scoring method.  Every key is optional; `{}` selects the default model. Fixed at creation. */
export type CreateSparseEmbedConfig = {
  /** The name of a hosted sparse embedding model. Defaults to `pinecone-sparse-english-v0`.  Refer to the [model guide](https://docs.pinecone.io/guides/index-data/create-an-index#embedding-models) for available models. */
  model?: string;
  /** Model-specific parameters applied when embedding document text, such as `truncate`. Omitted parameters take the model's defaults. */
  write_parameters?: { [key: string]: unknown };
  /** Model-specific parameters applied when embedding search query text, such as `truncate`. Omitted parameters take the model's defaults. */
  read_parameters?: { [key: string]: unknown };
};

/** Whether [deletion protection](http://docs.pinecone.io/guides/manage-data/manage-indexes#configure-deletion-protection) is enabled/disabled for the index.  Possible values: `disabled` or `enabled`. */
export type DeletionProtection = string;

/** A dense vector field configuration. Stores fixed-dimension floating-point vectors for approximate nearest-neighbor (ANN) search. */
export type DenseVectorField = {
  /** Identifies this as a dense vector field. Must be `dense_vector`. */
  type: "dense_vector";
  /** Optional description for this field, at most 256 bytes. */
  description?: string | null;
  /** The number of dimensions in the dense vectors stored in this field. */
  dimension: number;
  /** The distance metric used for similarity search.  Possible values: `cosine`, `dotproduct`, or `euclidean`. */
  metric: string;
};

/** A backup that exists in the project but uses features this API version can't represent. Only its identifier is shown, with the API versions that can describe it and a message explaining what to do. Using this API version to describe it or create an index from it returns `412 FAILED_PRECONDITION`. Later releases may add fields to this object, such as other API versions that can describe the resource; ignore fields you don't recognize. */
export type IncompatibleBackup = {
  /** Identifies the backup in other requests, such as describing it with the API version in `minimum_api_version` or `preview_api_version`. */
  backup_id: string;
  /** The earliest generally available API version that can describe this backup, in the form used by the `X-Pinecone-Api-Version` header. Every later generally available API version can also describe it. `null` when no generally available API version can describe it yet; `preview_api_version` may still be set. */
  minimum_api_version: string | null;
  /** The earliest early-access API version that can describe this backup, in the form used by the `X-Pinecone-Api-Version` header. `null` when no early-access API version can. It is set independently of `minimum_api_version`, and both may be set. When both are `null`, no public API version can describe the backup yet. */
  preview_api_version: string | null;
  /** A human-readable explanation of why this API version can't describe the backup and what to do about it. The wording may change; use `minimum_api_version` and `preview_api_version` to act on the entry programmatically. */
  message: string;
};

/** A backup schedule that exists in the project but uses features this API version can't represent. Only its identifier is shown, with the API versions that can describe it and a message explaining what to do. Using this API version to describe or update it returns `412 FAILED_PRECONDITION`. Later releases may add fields to this object, such as other API versions that can describe the resource; ignore fields you don't recognize. */
export type IncompatibleBackupSchedule = {
  /** Identifies the schedule in other requests, such as describing it with the API version in `minimum_api_version` or `preview_api_version`. */
  schedule_id: string;
  /** The earliest generally available API version that can describe this backup schedule, in the form used by the `X-Pinecone-Api-Version` header. Every later generally available API version can also describe it. `null` when no generally available API version can describe it yet; `preview_api_version` may still be set. */
  minimum_api_version: string | null;
  /** The earliest early-access API version that can describe this backup schedule, in the form used by the `X-Pinecone-Api-Version` header. `null` when no early-access API version can. It is set independently of `minimum_api_version`, and both may be set. When both are `null`, no public API version can describe the backup schedule yet. */
  preview_api_version: string | null;
  /** A human-readable explanation of why this API version can't describe the backup schedule and what to do about it. The wording may change; use `minimum_api_version` and `preview_api_version` to act on the entry programmatically. */
  message: string;
};

/** A collection that exists in the project but uses features this API version can't represent. Only its identifier is shown, with the API versions that can describe it and a message explaining what to do. Using this API version to describe it returns `412 FAILED_PRECONDITION`. Later releases may add fields to this object, such as other API versions that can describe the resource; ignore fields you don't recognize. */
export type IncompatibleCollection = {
  /** Identifies the collection in other requests, such as describing it with the API version in `minimum_api_version` or `preview_api_version`. */
  name: string;
  /** The earliest generally available API version that can describe this collection, in the form used by the `X-Pinecone-Api-Version` header. Every later generally available API version can also describe it. `null` when no generally available API version can describe it yet; `preview_api_version` may still be set. */
  minimum_api_version: string | null;
  /** The earliest early-access API version that can describe this collection, in the form used by the `X-Pinecone-Api-Version` header. `null` when no early-access API version can. It is set independently of `minimum_api_version`, and both may be set. When both are `null`, no public API version can describe the collection yet. */
  preview_api_version: string | null;
  /** A human-readable explanation of why this API version can't describe the collection and what to do about it. The wording may change; use `minimum_api_version` and `preview_api_version` to act on the entry programmatically. */
  message: string;
};

/** A conversion job that exists in the project but uses features this API version can't represent. Only its identifier is shown, with the API versions that can describe it and a message explaining what to do. Using this API version to describe or cancel it returns `412 FAILED_PRECONDITION`. Later releases may add fields to this object, such as other API versions that can describe the resource; ignore fields you don't recognize. */
export type IncompatibleConversionJob = {
  /** Identifies the job in other requests, such as describing it with the API version in `minimum_api_version` or `preview_api_version`. */
  conversion_job_id: string;
  /** The earliest generally available API version that can describe this conversion job, in the form used by the `X-Pinecone-Api-Version` header. Every later generally available API version can also describe it. `null` when no generally available API version can describe it yet; `preview_api_version` may still be set. */
  minimum_api_version: string | null;
  /** The earliest early-access API version that can describe this conversion job, in the form used by the `X-Pinecone-Api-Version` header. `null` when no early-access API version can. It is set independently of `minimum_api_version`, and both may be set. When both are `null`, no public API version can describe the conversion job yet. */
  preview_api_version: string | null;
  /** A human-readable explanation of why this API version can't describe the conversion job and what to do about it. The wording may change; use `minimum_api_version` and `preview_api_version` to act on the entry programmatically. */
  message: string;
};

/** An index that exists in the project but uses features this API version can't represent. Only its name is shown, with the API versions that can describe it and a message explaining what to do. Using this API version to describe, configure or convert the index, to back it up or schedule its backups, or to create a collection from it returns `412 FAILED_PRECONDITION`. Later releases may add fields to this object, such as other API versions that can describe the resource; ignore fields you don't recognize. */
export type IncompatibleIndex = {
  /** Identifies the index in other requests, such as describing it with the API version in `minimum_api_version` or `preview_api_version`. */
  name: string;
  /** The earliest generally available API version that can describe this index, in the form used by the `X-Pinecone-Api-Version` header. Every later generally available API version can also describe it. `null` when no generally available API version can describe it yet; `preview_api_version` may still be set. */
  minimum_api_version: string | null;
  /** The earliest early-access API version that can describe this index, in the form used by the `X-Pinecone-Api-Version` header. `null` when no early-access API version can. It is set independently of `minimum_api_version`, and both may be set. When both are `null`, no public API version can describe the index yet. */
  preview_api_version: string | null;
  /** A human-readable explanation of why this API version can't describe the index and what to do about it. The wording may change; use `minimum_api_version` and `preview_api_version` to act on the entry programmatically. */
  message: string;
};

/** A restore job that exists in the project but uses features this API version can't represent. Only its identifier is shown, with the API versions that can describe it and a message explaining what to do. Using this API version to describe it returns `412 FAILED_PRECONDITION`. Later releases may add fields to this object, such as other API versions that can describe the resource; ignore fields you don't recognize. */
export type IncompatibleRestoreJob = {
  /** Identifies the job in other requests, such as describing it with the API version in `minimum_api_version` or `preview_api_version`. */
  restore_job_id: string;
  /** The earliest generally available API version that can describe this restore job, in the form used by the `X-Pinecone-Api-Version` header. Every later generally available API version can also describe it. `null` when no generally available API version can describe it yet; `preview_api_version` may still be set. */
  minimum_api_version: string | null;
  /** The earliest early-access API version that can describe this restore job, in the form used by the `X-Pinecone-Api-Version` header. `null` when no early-access API version can. It is set independently of `minimum_api_version`, and both may be set. When both are `null`, no public API version can describe the restore job yet. */
  preview_api_version: string | null;
  /** A human-readable explanation of why this API version can't describe the restore job and what to do about it. The wording may change; use `minimum_api_version` and `preview_api_version` to act on the entry programmatically. */
  message: string;
};

/** The deployment configuration of a Pinecone index. `deployment_type` identifies the infrastructure model and decides which of the other properties are present:  - `pod`: Dedicated pod-based infrastructure. Suitable for workloads that require predictable performance. Carries `environment`, `pod_type`, `replicas`, and `shards`. - `managed`: Serverless infrastructure managed by Pinecone, including full-text search indexes. Scales automatically; billed per usage. Carries `cloud` and `region`, and may carry `environment`. - `byoc`: Bring-your-own-compute. Runs in customer-managed infrastructure. Carries `environment`.  New deployment types and new properties may be added. Clients should accept a `deployment_type` not listed here, and ignore properties they don't recognize. */
export type IndexDeployment = {
  /** The infrastructure model of the index: `pod`, `managed`, or `byoc`. Clients should accept values not listed here. */
  deployment_type: string;
  /** The public cloud where the index is hosted. Present on `managed` deployments.  Possible values: `gcp`, `aws`, or `azure`. */
  cloud?: string;
  /** The region where the index is hosted. Present on `managed` deployments. */
  region?: string;
  /** The Pinecone environment hosting the index. Present on `pod` and `byoc` deployments; may be present on `managed` deployments. */
  environment?: string;
  /** The number of replicas. Replicas duplicate your index to provide higher availability and throughput. Present on `pod` deployments. */
  replicas?: number;
  /** The number of shards. Shards split your data across multiple pods so you can fit more data into an index. Present on `pod` deployments. */
  shards?: number;
  /** The type of pod. One of `s1`, `p1`, or `p2` appended with `.` and one of `x1`, `x2`, `x4`, or `x8`. Present on `pod` deployments. */
  pod_type?: string;
};

/** The deployment configuration for index creation. The `deployment_type` field selects the infrastructure model. Defaults to `managed` (serverless) in `us-east-1` on `aws` if omitted.  - `managed`: Serverless infrastructure managed by Pinecone, including full-text search indexes. - `byoc`: Bring-your-own-compute. */
export type IndexDeploymentRequest = ManagedDeployment | ByocDeployment;

/** The list of indexes that exist in the project. */
export type IndexList = {
  /** List of indexes in the project */
  indexes?: (IndexModel)[];
  /** Indexes in the project that this API version can't describe, because they use features this API version can't represent. They still exist but are not included in `indexes`. The array is empty when there are none. */
  incompatible_indexes: (IncompatibleIndex)[];
};

/** The IndexModel describes the configuration and status of a Pinecone index. */
export type IndexModel = {
  /** The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'. */
  name: string;
  /** The URL address where the index is hosted. */
  host: string;
  /** The private endpoint URL of an index. */
  private_host?: string;
  /** The current status of the index. */
  status: { ready: boolean; state: string };
  deployment: IndexDeployment;
  read_capacity?: ReadCapacityResponse;
  /** The name of the collection this index was created from, if any. */
  source_collection?: string;
  /** The ID of the backup this index was restored from, if any. */
  source_backup_id?: string;
  /** The ID of the customer-managed encryption key (CMEK) used to encrypt this index, if any. */
  cmek_id?: string;
  schema: IndexSchema;
  tags: IndexTags;
  deletion_protection: DeletionProtection;
};

/** The schema of a Pinecone index. The schema defines the typed fields that documents in the index can contain, including vector fields, string fields searched by full-text search or by embeddings, and metadata fields. */
export type IndexSchema = {
  /** A map of field names to their configurations.  Indexes that are served by the vectors API — created with the reserved `_values` / `_sparse_values` schema, or created by an earlier API version from `dimension`, `metric`, and `vector_type` — report their vector fields under the reserved names `_values` (dense) and `_sparse_values` (sparse), and any metadata fields configured for filtering as legacy fields carrying only `filterable`. Dense vectors-API indexes always report both `_values` and `_sparse_values`, regardless of how they were created. */
  fields: { [key: string]: IndexSchemaField | undefined };
};

/** The configuration of a single field in the index schema. `type` identifies the field type and decides which of the other properties are present:  - `dense_vector`: Dense vectors. Carries `dimension` and `metric`. - `sparse_vector`: Sparse vectors. - `string`: Text. A search field carries one or more of `full_text_search`, `embed`, and `sparse_embed`, plus `store_text`; a string field used for metadata only carries `filterable` instead. - `media`: Text, files, or a list of both, embedded into one dense vector. Carries `embed`, and `mime_types` when the field limits the file types it accepts. - `string_list`, `float`, `boolean`: Metadata fields. Carry `filterable`. - `semantic_text`: The embedded text field of an integrated index created with `create_index_for_model` (the records API). Carries `model`, `dimension`, `metric`, `write_parameters`, and `read_parameters`. Document indexes declare embedding on a `string` field with `embed` or `sparse_embed` instead. - `integer`: A legacy metadata field type from indexes created before numeric values were normalized to `float`. Carries `filterable`.  A legacy metadata field from an index created before typed schema fields were introduced has no `type` and carries only `filterable`.  New field types and new properties may be added. Clients should accept a `type` not listed here, and ignore properties they don't recognize. */
export type IndexSchemaField = {
  /** The field type: `dense_vector`, `sparse_vector`, `string`, `media`, `string_list`, `float`, `boolean`, `semantic_text`, or `integer`. Absent on legacy metadata fields. Clients should accept values not listed here. */
  type?: string;
  /** The field's description, or `null` when none was set. */
  description?: string | null;
  /** The number of dimensions of the field's dense vectors. Present on `dense_vector` and `semantic_text` fields. On a `semantic_text` field whose model produces sparse vectors it is `0`, or `null` on some older indexes. */
  dimension?: number | null;
  /** The distance metric used for similarity search. Present on `dense_vector` and `semantic_text` fields.  Possible values: `cosine`, `dotproduct`, or `euclidean`. */
  metric?: string;
  /** Whether this field is indexed for metadata filtering. Present on metadata fields, including a `string` field with no search configuration. */
  filterable?: boolean;
  full_text_search?: ResponseFullTextSearchConfig;
  /** Whether the text of a `string` field is stored. `true` means the text is stored and indexed for full-text search; `false` means it is embedded without being stored. */
  store_text?: boolean;
  embed?: ResponseEmbedConfig;
  /** The file types a `media` field accepts. Present only when the field was created with `mime_types`; when absent, the field accepts every file type its model reads. */
  mime_types?: (string)[];
  sparse_embed?: ResponseSparseEmbedConfig;
  /** The hosted embedding model that embeds the text of a `semantic_text` field. */
  model?: string;
  /** Model-specific parameters a `semantic_text` field applies at write time, such as `input_type`. */
  write_parameters?: { [key: string]: unknown } | null;
  /** Model-specific parameters a `semantic_text` field applies at query time, such as `input_type`. */
  read_parameters?: { [key: string]: unknown } | null;
};

/** Custom user tags added to an index, at most 20 per index. Keys must be 80 characters or less and alphanumeric, '_', or '-'. Values must be 120 characters or less and consist of printable ASCII characters or spaces. To unset a key, set the value to be an empty string. In a request to create or configure an index, omitting `tags` or sending `null` or `{}` leaves the tags unchanged: a new index has no tags, and a configured index keeps its tags. An index created from a backup or converted from another index without `tags`, or with `null`, gets the source's tags. `null` in responses when the index has no tags. */
export type IndexTags = { [key: string]: string | undefined } | null;

/** Deployment configuration for a serverless (managed) index. Serverless indexes scale automatically and you are billed only for the resources you use. This deployment type also covers full-text search indexes, which are serverless under the hood. */
export type ManagedDeployment = {
  /** Identifies this as a managed (serverless) deployment. Must be `managed`. */
  deployment_type: "managed";
  /** The public cloud where the index is hosted.  Possible values: `gcp`, `aws`, or `azure`. */
  cloud: string;
  /** The region where the index is hosted. */
  region: string;
  /** The Pinecone environment hosting the index. Returned in responses; do not set it when creating an index. */
  environment?: string;
};

/** A media field. Each document's value is text, a file such as an image or a PDF, or an ordered list of text and files, and Pinecone embeds the whole value into one dense vector with a hosted multimodal embedding model. Search it with an `embed` scoring method, whose query takes the same forms.  A media field takes the index's one dense vector slot, so the index can't also have a `dense_vector` field or a `string` field that declares `embed`. An index has at most one media field. A media field isn't indexed for full-text search, so it can't declare `full_text_search`, `store_text` or `sparse_embed`: declare a separate `string` field for text you want to search by keyword. BYOC indexes can't have a media field.  Pinecone keeps each file's type and SHA-256 hash, not its bytes, so fetch and search return a file as its `mime_type` and `sha256`.  Fixed at creation. */
export type MediaField = {
  /** Identifies this as a media field. Must be `media`. */
  type: "media";
  /** Optional description for this field, at most 256 bytes. */
  description?: string;
  embed: CreateMediaEmbedConfig;
  /** The file types the field accepts, such as `["image/jpeg", "image/png"]`. Every type must be one the model reads. A write or a query with a file of another type is refused with `MEDIA_TYPE_NOT_ALLOWED`. When omitted, the field accepts every file type the model reads. Text is always accepted. */
  mime_types?: (string)[];
};

/** Schema for the behavior of Pinecone's internal metadata index. By default, all metadata is indexed; when `schema` is present, only fields which are present in the `fields` object with a `filterable: true` are indexed. Note that `filterable: false` is not currently supported. */
export type MetadataSchema = {
  /** A map of metadata field names to their configuration. The field name must be a valid metadata field name. The field name must be unique. At most 50 fields may be declared.  Field names may not begin with `$`, which introduces a filter operator. When declared at index creation, names beginning with `_` are also rejected (reserved for internal use). */
  fields?: { [key: string]: { filterable: true } | undefined };
};

/** The pagination object that is returned with paginated responses. */
export type PaginationResponse = {
  /** The token to use to retrieve the next page of results. */
  next: string;
};

/** Deployment update parameters for pod-based indexes. Specify `replicas`, `pod_type`, or both. Deployment type, cloud/region, and environment cannot be changed after creation. Do not include a `deployment_type` field; it is not accepted. */
export type PatchIndexDeploymentRequest = {
  /** The number of replicas. Replicas duplicate your index. They provide higher availability and throughput. Replicas can be scaled up or down as your needs change. */
  replicas?: number;
  /** The type of pod to use. One of `s1`, `p1`, or `p2` appended with `.` and one of `x1`, `x2`, `x4`, or `x8`. */
  pod_type?: string;
};

/** Schema updates to apply to an existing index. Only `semantic_text` field parameters, on a legacy integrated index created via create-for-model, can be updated after index creation. The model itself cannot be changed once set; only `write_parameters` and `read_parameters` may be updated if the model stays the same. The `embed` and `sparse_embed` configurations of a `string` field are fixed at creation and cannot be updated. */
export type PatchIndexSchema = {
  /** A map of semantic text field names to their updated parameters. Only fields of type `semantic_text` may be specified, and only one field per request. */
  fields: { [key: string]: PatchSemanticTextField | undefined };
};

/** Updated parameters for a semantic text field. */
export type PatchSemanticTextField = {
  /** The field type. Must be `semantic_text`. */
  type: "semantic_text";
  /** The name of the embedding model. Cannot be changed once set; only specify to confirm the current model when also updating parameters. */
  model?: string;
  /** Updated model-specific parameters applied at write time. */
  write_parameters?: { [key: string]: unknown };
  /** Updated model-specific parameters applied at query time. */
  read_parameters?: { [key: string]: unknown };
};

/** By default the index will be created with read capacity mode `OnDemand`, for managed and BYOC indexes alike. The exception is a BYOC environment that supports only `Dedicated` read capacity: there, `OnDemand`, sent or defaulted, returns `400`, so send `Dedicated`. If you prefer to allocate dedicated read nodes for your workload, you must specify mode `Dedicated` and additional configurations for `node_type`, `shards`, and `scaling`. A key other than `mode` and `dedicated` is rejected with an error that names it. */
export type ReadCapacity = ReadCapacityOnDemandSpec | ReadCapacityDedicatedSpec;

/** Configuration for dedicated read capacity. See [this guide](https://docs.pinecone.io/guides/index-data/dedicated-read-nodes) for more details on how to configure dedicated read capacity.  `shards` is a fixed count. Replica bounds for `Auto` scaling are per shard and sit in `auto`. A key not listed here, such as `replicas` beside `scaling`, is rejected with an error that names it. If shard autoscaling is added later, its bounds may go in a new block beside `shards`. */
export type ReadCapacityDedicatedConfig = {
  /** The type of machines to use. Available options: `b1` and `t1`. `t1` includes increased processing power and memory. */
  node_type: string;
  /** The number of shards to use. Shards determine the storage capacity of an index. */
  shards: number;
  /** The scaling strategy to use. Available options: - `Manual`: you set the number of replicas per shard in `manual`. - `Auto`: Pinecone moves the number of replicas per shard between the bounds in `auto`.  Send `manual` with `Manual`, or `auto` with `Auto`. A missing block, or a block that does not match `scaling`, is rejected. */
  scaling: string;
  manual?: ScalingConfigManual;
  auto?: ScalingConfigAuto;
};

/** The dedicated read capacity configuration of an index. `manual` is present when `scaling` is `Manual`, and `auto` when `scaling` is `Auto`. */
export type ReadCapacityDedicatedConfigResponse = {
  /** The type of machines in use: `b1` or `t1`. Clients should accept values not listed here. */
  node_type: string;
  /** The configured number of shards. `status.current_shards` reports the live count. Always present today; if shard autoscaling is added later, it may be omitted for an index whose shard count is not fixed, with the shard bounds in a new block beside it. Treat it as optional. */
  shards?: number;
  /** The scaling strategy in use: `Manual` or `Auto`. Clients should accept values not listed here, because new strategies may be added. */
  scaling: string;
  manual?: ScalingConfigManualResponse;
  auto?: ScalingConfigAutoResponse;
};

/** Changes to the dedicated read capacity of an index. Every field is optional; omitted fields keep their current value. Changing only `node_type` or `shards` keeps the current scaling strategy, including `Auto` bounds.  `scaling` must be sent with its matching block: `manual` with `Manual`, or `auto` with `Auto`. A block without `scaling`, `scaling` without its block, or a block that does not match `scaling` is rejected, as is a key not listed here, such as `replicas` beside `scaling`, with an error that names it. An index moving from `OnDemand` to `Dedicated` must supply `node_type`, `shards`, `scaling`, and the matching block.  If shard autoscaling is added later, its bounds may go in a new block beside `shards`. */
export type ReadCapacityDedicatedPatchConfig = {
  /** The type of machines to use. Available options: `b1` and `t1`. */
  node_type?: string;
  /** The number of shards to use. Changing it keeps the current scaling strategy. */
  shards?: number;
  /** The scaling strategy: `Manual` or `Auto`. */
  scaling?: string;
  manual?: ScalingConfigManualPatch;
  auto?: ScalingConfigAuto;
};

export type ReadCapacityDedicatedPatchSpec = {
  /** Must be `Dedicated`. */
  mode: string;
  dedicated: ReadCapacityDedicatedPatchConfig;
};

export type ReadCapacityDedicatedSpec = {
  /** The mode of the index. Possible values: `OnDemand` or `Dedicated`. Defaults to `OnDemand`. If set to `Dedicated`, `dedicated.node_type`, `dedicated.shards`, `dedicated.scaling`, and the block that matches `scaling` (`dedicated.manual` or `dedicated.auto`) must be specified. */
  mode: string;
  dedicated: ReadCapacityDedicatedConfig;
};

export type ReadCapacityOnDemandSpec = {
  /** The mode of the index. Possible values: `OnDemand` or `Dedicated`. Defaults to `OnDemand`. If set to `Dedicated`, `dedicated.node_type`, `dedicated.shards`, `dedicated.scaling`, and the block that matches `scaling` (`dedicated.manual` or `dedicated.auto`) must be specified. */
  mode: string;
};

/** Read capacity changes for an existing managed or BYOC index. Send `mode: OnDemand`, or `mode: Dedicated` with any subset of `node_type`, `shards`, and `scaling` with its matching block; fields you omit keep their current value. Not every change is supported for every index; an unsupported change returns `400`. A key other than `mode` and `dedicated` is rejected with an error that names it. */
export type ReadCapacityPatch = ReadCapacityOnDemandSpec | ReadCapacityDedicatedPatchSpec;

/** Response containing read capacity configuration. `dedicated` is present when `mode` is `Dedicated`. */
export type ReadCapacityResponse = {
  /** The read capacity mode of the index: `OnDemand` or `Dedicated`. Clients should accept values not listed here; a new mode may come with its own block beside `dedicated`. */
  mode: string;
  dedicated?: ReadCapacityDedicatedConfigResponse;
  status: ReadCapacityStatus;
};

/** The current status of factors affecting the read capacity of a serverless index */
export type ReadCapacityStatus = {
  /** The `state` describes the overall status of factors relating to the read capacity of an index.  Available values: - `Ready` is the state most of the time - `Scaling` while a change to existing dedicated read capacity, made by calling the [configure index endpoint](https://docs.pinecone.io/reference/api/2026-10/control-plane/configure_index), is applied. This covers any change to `node_type`, `shards`, `replicas`, the `Auto` bounds, or a switch between `Manual` and `Auto`. Replica autoscaling changes the replica count without leaving `Ready`. - `Migrating` while the index moves from `OnDemand` to `Dedicated`, including an index created with `Dedicated` read capacity. - `Error` if there is an error with the read capacity configuration. In that case, see `error_message` for more details.  While the state is `Scaling` or `Migrating`, a configure request that changes `read_capacity` returns `409`.  Clients should accept values not listed here. */
  state: string;
  /** The number of replicas per shard. Each replica has dedicated compute resources and data storage. Increasing this number will increase the total throughput of the index. With `Auto` scaling, this is the live count, which moves between `min_replicas` and `max_replicas`. If shards have different replica counts, this is the average across shards, rounded, and at least 1 while any replica is active. `null` for `OnDemand` indexes and for a `Dedicated` index that has not finished provisioning. */
  current_replicas: number | null;
  /** The number of shards. Each shard has dedicated storage. Increasing shards alleviates index fullness. `null` for `OnDemand` indexes and for a `Dedicated` index that has not finished provisioning. */
  current_shards: number | null;
  /** An optional error message indicating any issues with your read capacity configuration */
  error_message?: string;
};

/** The dense embedding configuration of a `string` or `media` field, as resolved when the index was created: the values set in the create request, with every omitted one filled from the model's defaults. Present on a `string` field created with `embed`, and on every `media` field. */
export type ResponseEmbedConfig = {
  /** The hosted dense embedding model that embeds the field's values and the query of `embed` scoring methods. */
  model: string;
  /** The dimension of the embedding vectors. */
  dimension: number;
  /** Where the model processes the data. */
  processing_location?: string;
  /** The distance metric used for similarity search.  Possible values: `cosine`, `dotproduct`, or `euclidean`. */
  metric: string;
  /** The model-specific parameters applied when embedding document values, as resolved at creation: the parameters set in the create request merged with the model's defaults. Includes `raw_input: true` when values are embedded exactly as written. */
  write_parameters: { [key: string]: unknown };
  /** The model-specific parameters applied when embedding the query of `embed` scoring methods, as resolved at creation: the parameters set in the create request merged with the model's defaults. Includes `raw_input: true` when queries are embedded exactly as written. */
  read_parameters: { [key: string]: unknown };
};

/** Full-text search configuration of a `string` field, with its resolved settings. Present when the field's text is stored, including when full-text search was enabled by default. */
export type ResponseFullTextSearchConfig = {
  /** The language used for text analysis, or `null` when none is set. */
  language: string | null;
  /** Whether stemming is applied during text analysis. */
  stemming: boolean;
  /** Whether stop words are filtered during text analysis. Only `true` if `stemming: true`. */
  stop_words: boolean;
  ngram?: ResponseNgramConfig;
};

/** Character n-gram tokenization configuration. Present only when the field is configured for n-gram substring matching. */
export type ResponseNgramConfig = {
  /** Minimum n-gram length. */
  min_gram: number;
  /** Maximum n-gram length. */
  max_gram: number;
  /** Whether only prefix n-grams anchored at the start of the token are generated. */
  prefix_only: boolean;
};

/** The learned-sparse embedding configuration of a `string` field, as resolved when the index was created: the values set in the create request, with every omitted one filled from the model's defaults. Present when the field was created with `sparse_embed`. Sparse embeddings have no dimension or metric. */
export type ResponseSparseEmbedConfig = {
  /** The hosted sparse embedding model that embeds the field's text and the query text of `sparse_embed` scoring methods. */
  model: string;
  /** The model-specific parameters applied when embedding document text, as resolved at creation: the parameters set in the create request merged with the model's defaults. */
  write_parameters: { [key: string]: unknown };
  /** The model-specific parameters applied when embedding the query text of `sparse_embed` scoring methods, as resolved at creation: the parameters set in the create request merged with the model's defaults. */
  read_parameters: { [key: string]: unknown };
};

/** Where to create the index. Defaults to the cloud and region, or the BYOC environment, the backup was taken in.  - `managed`: A serverless index in the given cloud and region. The cloud must match the backup's cloud. - `byoc`: A BYOC index. The environment must be the one the backup was taken in. */
export type RestoreDeploymentRequest = ManagedDeployment | ByocDeployment;

/** The list of restore jobs that exist in the project. */
export type RestoreJobList = {
  /** List of restore job objects */
  data: (RestoreJobModel)[];
  /** Cursor envelope for the next page. `null` (or absent) on the final page of results. */
  pagination?: PaginationResponse | null;
  /** Restore jobs that this API version can't describe, because they use features this API version can't represent. They still exist but are not included in `data`. Entries are paginated with the items, so a page's `data` may hold fewer than `limit` items, or none, while `pagination.next` is set. The array is empty when there are none. */
  incompatible_data: (IncompatibleRestoreJob)[];
};

/** The RestoreJobModel describes the status of a restore job. */
export type RestoreJobModel = {
  /** Unique identifier for the restore job */
  restore_job_id: string;
  /** Backup used for the restore */
  backup_id: string;
  /** Name of the index into which data is being restored */
  target_index_name: string;
  /** ID of the index */
  target_index_id: string;
  /** Status of the restore job.  Possible values: `Pending`, `Completed`, `Failed`, or `Cancelled`. */
  status: string;
  /** Timestamp when the restore job started */
  created_at: string | null;
  /** Timestamp when the restore job finished. `null` until the job has completed. */
  completed_at?: string | null;
  /** Progress of the restore job: `100` once the job is `Completed`, absent while it is pending or after it has failed. Intermediate progress is not reported. */
  percent_complete?: number;
};

/** The config to use for automatic replica scaling. Pinecone adds and removes replicas within `min_replicas` and `max_replicas` based on read load. A missing bound, or `shards` or any other unknown key inside `auto`, is rejected with an error that names the field. */
export type ScalingConfigAuto = {
  /** The minimum number of replicas per shard. Autoscaling never scales below this value. Must be at least 1. To pause an index, use `Manual` scaling with `replicas` set to 0. */
  min_replicas: number;
  /** The maximum number of replicas per shard. Autoscaling never scales above this value. Must be greater than `min_replicas`; for a fixed replica count, use `Manual` scaling. */
  max_replicas: number;
};

/** The replica autoscaling bounds of an index. `status.current_replicas` reports the live count. */
export type ScalingConfigAutoResponse = {
  /** The minimum number of replicas per shard. */
  min_replicas: number;
  /** The maximum number of replicas per shard. */
  max_replicas: number;
};

/** The config to use for manual read capacity scaling. The shard count goes in `dedicated.shards`, not here: sending `shards` or any other key besides `replicas` inside `manual`, or leaving out `replicas`, is rejected with an error that names the field. */
export type ScalingConfigManual = {
  /** The number of replicas per shard. Replicas duplicate the compute resources and data of an index, allowing higher query throughput and availability. Setting replicas to 0 disables the index but can be used to reduce costs while usage is paused. */
  replicas: number;
};

/** Manual scaling changes. Sending this block with `scaling: Manual` sets a fixed replica count and turns replica autoscaling off. The shard count goes in `dedicated.shards`, not here: sending `shards` or any other key besides `replicas` inside `manual`, or leaving out `replicas`, is rejected with an error that names the field. */
export type ScalingConfigManualPatch = {
  /** The number of replicas per shard. */
  replicas: number;
};

/** The fixed replica count of an index with `Manual` scaling. `status.current_replicas` reports the live count. */
export type ScalingConfigManualResponse = {
  /** The number of replicas per shard. */
  replicas: number;
};

/** A sparse vector field configuration. Stores sparse vectors for keyword or hybrid search. */
export type SparseVectorField = {
  /** Identifies this as a sparse vector field. Must be `sparse_vector`. */
  type: "sparse_vector";
  /** Optional description for this field, at most 256 bytes. */
  description?: string | null;
};

/** A string field. Declare at least one of:  - `full_text_search`: Index the text for full-text search. - `embed`: Embed the text with a hosted dense embedding model. - `sparse_embed`: Embed the text with a hosted sparse embedding model.  Combine them to search the same text in more than one way. Each value is at most 100 KB. */
export type StringField = {
  /** Identifies this as a string field. Must be `string`. */
  type: "string";
  /** Optional description for this field, at most 256 bytes. */
  description?: string;
  /** Full-text search configuration. When present, the field is indexed for full-text search.  `stop_words` requires `stemming: true`. `ngram` cannot be combined with `stemming` or `stop_words`. */
  full_text_search?: { language?: string; stemming?: boolean; stop_words?: boolean; ngram?: { min_gram: number; max_gram: number; prefix_only?: boolean } };
  /** Whether to store the field's text. A stored field is always indexed for full-text search, with default settings if `full_text_search` is omitted.  Set to `false` to embed the text without storing it. The field must then declare `embed` or `sparse_embed`, can't declare `full_text_search`, can't be named in `include_fields`, and can't be searched by text. Fixed at creation. */
  store_text?: boolean;
  embed?: CreateEmbedConfig;
  sparse_embed?: CreateSparseEmbedConfig;
};

/** Fields that can be updated on an existing backup schedule. Omitted fields are left unchanged. Re-enabling a disabled schedule (`enabled: true`) enqueues a new backup operation. */
export type UpdateBackupScheduleRequest = {
  /** How often the scheduled backup runs. */
  frequency?: string;
  retention?: BackupScheduleRetentionInput;
  /** Whether the schedule is active. Setting to `true` after a disable re-enqueues backup processing. */
  enabled?: boolean;
};
