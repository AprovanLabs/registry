import type { BackupList, BackupModel, BackupScheduleHistoryList, BackupScheduleList, BackupScheduleRequestSchedule, BackupScheduleResponse, BackupScheduleRetentionInput, CollectionList, CollectionModel, ConversionErrorMode, ConversionJobList, ConversionJobModel, ConvertIndexResult, CreateIndexFromBackupResponse, CreateIndexSchema, DeletionProtection, IndexDeploymentRequest, IndexList, IndexModel, IndexTags, MetadataSchema, PatchIndexDeploymentRequest, PatchIndexSchema, ReadCapacity, ReadCapacityPatch, RestoreDeploymentRequest, RestoreJobList, RestoreJobModel } from "./schemas.js";

export type PineconeClient = {
  /**
   * List all indexes in a project.
   */
  listIndexes: (input?: {
    /** Required date-based version header */
    "X-Pinecone-Api-Version"?: string;
  } | { headers: { "X-Pinecone-Api-Version": string } }, options?: { headers: { "X-Pinecone-Api-Version": string } }) => Promise<IndexList>;

  /**
   * Create a Pinecone index. Define the schema for your index — dense vector, sparse vector, and full-text search fields, string fields with integrated embedding, and media fields — and, optionally, the deployment infrastructure (managed serverless or BYOC).  The index is a document index, read and written through the Documents API. To enable integrated embedding on a field, declare a `string` field with `embed` (dense) and/or `sparse_embed` (sparse): Pinecone embeds the field's text when documents are written and the query text when a search scores the field. To search images and PDFs as well as text, declare a `media` field with a multimodal embedding model. BYOC indexes cannot declare `embed`, `sparse_embed` or a `media` field. Media fields aren't yet available in every region or project; elsewhere, create returns `400`.  **The index schema cannot be modified after creation.** Field types, dimensions, metrics, embedding models, and text-analysis settings are permanent. Choose your schema carefully before creating an index.  To create an index from a backup, use [Create index from backup](https://docs.pinecone.io/reference/api/2026-10/control-plane/create_index_from_backup).  For guidance and examples, see [Create an index](https://docs.pinecone.io/guides/index-data/create-an-index).  [Create a legacy integrated index](https://docs.pinecone.io/reference/api/2026-10/control-plane/create_index_for_model) creates legacy integrated indexes, which require the legacy Records API.
   */
  createIndex: (input: {
    /** The name of the index. Must be unique within the project, start and end with an alphanumeric character, and contain only lower case alphanumeric characters or '-'. Generated automatically if not provided. */
    name?: string;
    deployment?: IndexDeploymentRequest;
    schema: CreateIndexSchema;
    /** The ID of a customer-managed encryption key (CMEK) to use for this index. Requires CMEK to be enabled for your organization. Encrypted indexes cannot have `full_text_search` fields: a request that sets `cmek_id` and declares one is rejected, and a project that enforces CMEK rejects any schema with a `full_text_search` field with `412`. */
    cmek_id?: string;
    read_capacity?: ReadCapacity;
    tags?: IndexTags;
    deletion_protection?: DeletionProtection;
    /** Required date-based version header */
    "X-Pinecone-Api-Version"?: string;
  }, options?: { headers: { "X-Pinecone-Api-Version": string } }) => Promise<IndexModel>;

  /**
   * Get a description of an index.
   */
  describeIndex: (input: {
    /** The name of the index to be described. */
    index_name: string;
    /** Required date-based version header */
    "X-Pinecone-Api-Version"?: string;
  }, options?: { headers: { "X-Pinecone-Api-Version": string } }) => Promise<IndexModel>;

  /**
   * Configure an existing index. For guidance and examples, see [Manage indexes](https://docs.pinecone.io/guides/manage-data/manage-indexes).  A requested `read_capacity` change that is not permitted or not supported for the index returns `400`. Which changes are supported can vary by index and over time, so handle any `400` from this endpoint as a refusal of the requested change.
   */
  configureIndex: (input: {
    deployment?: PatchIndexDeploymentRequest;
    schema?: PatchIndexSchema;
    read_capacity?: ReadCapacityPatch;
    tags?: IndexTags;
    deletion_protection?: DeletionProtection;
    /** The name of the index to configure. */
    index_name: string;
    /** Required date-based version header */
    "X-Pinecone-Api-Version"?: string;
  }, options?: { headers: { "X-Pinecone-Api-Version": string } }) => Promise<IndexModel>;

  /**
   * Delete an existing index.
   */
  deleteIndex: (input: {
    /** The name of the index to delete. */
    index_name: string;
    /** Required date-based version header */
    "X-Pinecone-Api-Version"?: string;
  }, options?: { headers: { "X-Pinecone-Api-Version": string } }) => Promise<undefined>;

  /**
   * When `include_deleted` is false (or omitted), `index_name` must resolve to an active index in the project. If no active index by that name exists—including the case where only deleted indexes have used the name—the API returns **404**, not an empty list.  When `include_deleted` is true, the API returns backups from every index in the project that has ever used this name (active and deleted). The `source_index_deleted_at` field is present only when the backup is from a deleted index. **404** is returned only when no index by that name has ever existed in the project (active or deleted).
   */
  listIndexBackups: (input: {
    /** Name of the index whose backups are listed. When `include_deleted` is false or omitted, this must resolve to an active index in the project. */
    index_name: string;
    /** When true, includes backups for every index incarnation with this name (active and deleted). When false or omitted, only the active index's backups are included; **404** when no active index has that name. */
    include_deleted?: boolean;
    /** The number of results to return per page. */
    limit?: number;
    /** The token to use to retrieve the next page of results. `pagination_token` is accepted as another name for this parameter. A malformed token is rejected with `400`. */
    paginationToken?: string;
    /** Required date-based version header */
    "X-Pinecone-Api-Version"?: string;
  }, options?: { headers: { "X-Pinecone-Api-Version": string } }) => Promise<BackupList>;

  /**
   * Create a backup of an index.  The backup records the schema of the index it is taken from and reports it as `schema`. An index created from the backup with [Create index from backup](https://docs.pinecone.io/reference/api/2026-10/control-plane/create_index_from_backup) inherits that schema.
   */
  createBackup: (input: {
    /** The name of the backup. Must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or `-`; any other value is rejected with `400`. */
    name?: string;
    /** A description of the backup. */
    description?: string;
    /** Name of the index to backup */
    index_name: string;
    /** Required date-based version header */
    "X-Pinecone-Api-Version"?: string;
  }, options?: { headers: { "X-Pinecone-Api-Version": string } }) => Promise<BackupModel>;

  /**
   * Return backup schedules associated with the given index.
   */
  listBackupSchedules: (input: {
    /** Name of the index whose backup schedules are listed. */
    index_name: string;
    /** The number of results to return per page. */
    limit?: number;
    /** The token to use to retrieve the next page of results. `pagination_token` is accepted as another name for this parameter. A malformed token is rejected with `400`. */
    paginationToken?: string;
    /** Required date-based version header */
    "X-Pinecone-Api-Version"?: string;
  }, options?: { headers: { "X-Pinecone-Api-Version": string } }) => Promise<BackupScheduleList>;

  /**
   * Create a time-based backup schedule for the specified index.  Backup schedules are supported for serverless and BYOC indexes; the request is rejected with `400` for a pod-based index.
   */
  createBackupSchedule: (input: {
    /** User-defined name for the backup schedule. */
    name: string;
    schedule: BackupScheduleRequestSchedule;
    retention: BackupScheduleRetentionInput;
    /** Name of the index to attach the backup schedule to. */
    index_name: string;
    /** Required date-based version header */
    "X-Pinecone-Api-Version"?: string;
  }, options?: { headers: { "X-Pinecone-Api-Version": string } }) => Promise<BackupScheduleResponse>;

  /**
   * Convert a serverless vector index or legacy integrated index into a new document index. The source index isn't changed, and the new index holds a snapshot of the source taken when the job starts.  The request returns once the new index is created in the `Initializing` state. Track the job with [Describe a conversion job](https://docs.pinecone.io/reference/api/2026-10/control-plane/describe_conversion_job). If the job fails or is canceled, the index is left in the `InitializationFailed` state with no usable data. Delete it to free its name. A job that fails because of your data is charged for the data it read, and a canceled job isn't charged.  For how source records map to the schema, see [Convert an index](https://docs.pinecone.io/guides/index-data/convert-an-index).
   */
  convertIndex: (input: {
    /** The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'. */
    name: string;
    schema: CreateIndexSchema;
    error_mode?: ConversionErrorMode;
    tags?: IndexTags;
    deletion_protection?: DeletionProtection;
    read_capacity?: ReadCapacity;
    /** The name of the vector index to convert. */
    index_name: string;
    /** Required date-based version header */
    "X-Pinecone-Api-Version"?: string;
  }, options?: { headers: { "X-Pinecone-Api-Version": string } }) => Promise<ConvertIndexResult>;

  /**
   * This creates a legacy integrated index, which uses the legacy Records API. New projects should use the Documents API: [Create an index](https://docs.pinecone.io/reference/api/2026-10/control-plane/create_index), [Upsert documents](https://docs.pinecone.io/reference/api/2026-10/data-plane/upsert_documents) and [Search documents](https://docs.pinecone.io/reference/api/2026-10/data-plane/search_documents). To move an existing index, see [Move to the Documents API](https://docs.pinecone.io/guides/indexes/move-to-the-documents-api).  With this type of index, you provide source text, and Pinecone uses a [hosted embedding model](https://docs.pinecone.io/guides/index-data/create-an-index#embedding-models) to convert the text automatically during [upsert (legacy)](https://docs.pinecone.io/reference/api/2026-10/data-plane/upsert_records) and [search (legacy)](https://docs.pinecone.io/reference/api/2026-10/data-plane/search_records).  The response is this version's index model, with the embedding configuration surfaced as a `semantic_text` field in the index `schema`, named after the `field_map` text entry. Read and write the index through the legacy Records API.  For guidance and examples, see [Create an index](https://docs.pinecone.io/guides/index-data/create-an-index#integrated-embedding).
   */
  createIndexForModel: (input: {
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
    /** Required date-based version header */
    "X-Pinecone-Api-Version"?: string;
  }, options?: { headers: { "X-Pinecone-Api-Version": string } }) => Promise<IndexModel>;

  /**
   * List all backups for a project.
   */
  listProjectBackups: (input: {
    /** The number of results to return per page. */
    limit?: number;
    /** The token to use to retrieve the next page of results. `pagination_token` is accepted as another name for this parameter. A malformed token is rejected with `400`. */
    paginationToken?: string;
    /** Required date-based version header */
    "X-Pinecone-Api-Version"?: string;
  }, options?: { headers: { "X-Pinecone-Api-Version": string } }) => Promise<BackupList>;

  /**
   * Get a description of a backup.
   */
  describeBackup: (input: {
    /** The ID of the backup to describe. */
    backup_id: string;
    /** Required date-based version header */
    "X-Pinecone-Api-Version"?: string;
  }, options?: { headers: { "X-Pinecone-Api-Version": string } }) => Promise<BackupModel>;

  /**
   * Delete a backup.
   */
  deleteBackup: (input: {
    /** The ID of the backup to delete. */
    backup_id: string;
    /** Required date-based version header */
    "X-Pinecone-Api-Version"?: string;
  }, options?: { headers: { "X-Pinecone-Api-Version": string } }) => Promise<undefined>;

  /**
   * Create an index from a backup.  The restored index inherits the schema of the index the backup was taken from, including its full-text search fields and its embedding configuration (`embed` / `sparse_embed` fields, or the `semantic_text` field of a legacy integrated index created via create-for-model), and the request cannot override it. A backup that carries no `schema` restores an index whose fields are derived from the source index's dimension, metric, and vector type, and reported under the reserved `_values` / `_sparse_values` names.  By default, the index is created where the backup was taken: the same cloud and region for a serverless backup, or the same environment for a BYOC backup. To restore a serverless backup into another region of the same cloud, set `deployment` to a `managed` deployment in that region. Cross-cloud restore is not supported, a serverless backup cannot be restored into a BYOC environment, and a BYOC backup can only be restored into the environment it was taken in.  You can optionally set `read_capacity` so the restored index is created with dedicated read nodes (DRN) instead of defaulting to on-demand capacity.
   */
  createIndexFromBackupOperation: (input: {
    /** The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'. */
    name: string;
    tags?: IndexTags;
    deletion_protection?: DeletionProtection;
    read_capacity?: ReadCapacity;
    deployment?: RestoreDeploymentRequest;
    /** The ID of the backup to create an index from. */
    backup_id: string;
    /** Required date-based version header */
    "X-Pinecone-Api-Version"?: string;
  }, options?: { headers: { "X-Pinecone-Api-Version": string } }) => Promise<CreateIndexFromBackupResponse>;

  /**
   * Get a single backup schedule by ID.
   */
  describeBackupSchedule: (input: {
    /** The ID of the backup schedule. */
    schedule_id: string;
    /** Required date-based version header */
    "X-Pinecone-Api-Version"?: string;
  }, options?: { headers: { "X-Pinecone-Api-Version": string } }) => Promise<BackupScheduleResponse>;

  /**
   * Update frequency, retention, or enabled state for a backup schedule.  Re-enabling a disabled schedule (`enabled: true`) enqueues a new backup operation, and is rejected with `409` when the index already has another enabled schedule.
   */
  updateBackupSchedule: (input: {
    /** How often the scheduled backup runs. */
    frequency?: string;
    retention?: BackupScheduleRetentionInput;
    /** Whether the schedule is active. Setting to `true` after a disable re-enqueues backup processing. */
    enabled?: boolean;
    /** The ID of the backup schedule to update. */
    schedule_id: string;
    /** Required date-based version header */
    "X-Pinecone-Api-Version"?: string;
  }, options?: { headers: { "X-Pinecone-Api-Version": string } }) => Promise<BackupScheduleResponse>;

  /**
   * Permanently remove a backup schedule.
   */
  deleteBackupSchedule: (input: {
    /** The ID of the backup schedule to delete. */
    schedule_id: string;
    /** Required date-based version header */
    "X-Pinecone-Api-Version"?: string;
  }, options?: { headers: { "X-Pinecone-Api-Version": string } }) => Promise<undefined>;

  /**
   * Return backups that were created by the specified backup schedule.
   */
  listBackupScheduleHistory: (input: {
    /** The ID of the backup schedule. */
    schedule_id: string;
    /** The number of results to return per page. */
    limit?: number;
    /** The token to use to retrieve the next page of results. `pagination_token` is accepted as another name for this parameter. A malformed token is rejected with `400`. */
    paginationToken?: string;
    /** Required date-based version header */
    "X-Pinecone-Api-Version"?: string;
  }, options?: { headers: { "X-Pinecone-Api-Version": string } }) => Promise<BackupScheduleHistoryList>;

  /**
   * List all restore jobs for a project.
   */
  listRestoreJobs: (input: {
    /** The number of results to return per page. */
    limit?: number;
    /** The token to use to retrieve the next page of results. `pagination_token` is accepted as another name for this parameter. A malformed token is rejected with `400`. */
    paginationToken?: string;
    /** Required date-based version header */
    "X-Pinecone-Api-Version"?: string;
  }, options?: { headers: { "X-Pinecone-Api-Version": string } }) => Promise<RestoreJobList>;

  /**
   * Get a description of a restore job.
   */
  describeRestoreJob: (input: {
    /** The ID of the restore job to describe. */
    job_id: string;
    /** Required date-based version header */
    "X-Pinecone-Api-Version"?: string;
  }, options?: { headers: { "X-Pinecone-Api-Version": string } }) => Promise<RestoreJobModel>;

  /**
   * List the project's conversion jobs, newest first.
   */
  listConversionJobs: (input: {
    /** The number of results to return per page. */
    limit?: number;
    /** The token to use to retrieve the next page of results. `pagination_token` is accepted as another name for this parameter. A malformed token is rejected with `400`. */
    paginationToken?: string;
    /** Required date-based version header */
    "X-Pinecone-Api-Version"?: string;
  }, options?: { headers: { "X-Pinecone-Api-Version": string } }) => Promise<ConversionJobList>;

  /**
   * Get the status and progress of a conversion job.
   */
  describeConversionJob: (input: {
    /** The ID of the conversion job to describe. */
    job_id: string;
    /** Required date-based version header */
    "X-Pinecone-Api-Version"?: string;
  }, options?: { headers: { "X-Pinecone-Api-Version": string } }) => Promise<ConversionJobModel>;

  /**
   * Cancel a conversion job that is `Pending` or `InProgress`. The job stops, and the index it was filling is left in the `InitializationFailed` state; delete it to free its name.  Cancelling a job that has already ended has no effect. The response is the job as it stands after the request, so a repeated cancel returns the same result.
   */
  cancelConversionJob: (input: {
    /** The ID of the conversion job to cancel. */
    job_id: string;
    /** Required date-based version header */
    "X-Pinecone-Api-Version"?: string;
  }, options?: { headers: { "X-Pinecone-Api-Version": string } }) => Promise<ConversionJobModel>;

  /**
   * List all collections in a project.  Collections are supported only for pod-based indexes. Pod-based indexes cannot be created with this API version, so this operation applies to pod-based indexes created with an earlier API version.
   */
  listCollections: (input?: {
    /** Required date-based version header */
    "X-Pinecone-Api-Version"?: string;
  } | { headers: { "X-Pinecone-Api-Version": string } }, options?: { headers: { "X-Pinecone-Api-Version": string } }) => Promise<CollectionList>;

  /**
   * Create a Pinecone collection.  Collections are supported only for pod-based indexes. Pod-based indexes cannot be created with this API version, so this operation applies to pod-based indexes created with an earlier API version.
   */
  createCollection: (input: {
    /** The name of the collection to be created. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'. */
    name: string;
    /** The name of the index to be used as the source for the collection. */
    source: string;
    /** Required date-based version header */
    "X-Pinecone-Api-Version"?: string;
  }, options?: { headers: { "X-Pinecone-Api-Version": string } }) => Promise<CollectionModel>;

  /**
   * Get a description of a collection.  Collections are supported only for pod-based indexes. Pod-based indexes cannot be created with this API version, so this operation applies to pod-based indexes created with an earlier API version.
   */
  describeCollection: (input: {
    /** The name of the collection to be described. */
    collection_name: string;
    /** Required date-based version header */
    "X-Pinecone-Api-Version"?: string;
  }, options?: { headers: { "X-Pinecone-Api-Version": string } }) => Promise<CollectionModel>;

  /**
   * Delete an existing collection.  Collections are supported only for pod-based indexes. Pod-based indexes cannot be created with this API version, so this operation applies to pod-based indexes created with an earlier API version.
   */
  deleteCollection: (input: {
    /** The name of the collection. */
    collection_name: string;
    /** Required date-based version header */
    "X-Pinecone-Api-Version"?: string;
  }, options?: { headers: { "X-Pinecone-Api-Version": string } }) => Promise<undefined>;
};

export * from "./schemas.js";
