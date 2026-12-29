import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "list_indexes": {
    "accessPath": [
      "listIndexes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "X-Pinecone-Api-Version"
    ],
    "method": "GET",
    "routeTemplate": "/indexes",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "headerDefaults": {
      "X-Pinecone-Api-Version": "2026-10"
    },
    "description": "List indexes",
    "parameterDescriptions": {
      "X-Pinecone-Api-Version": "Required date-based version header"
    }
  },
  "create_index": {
    "accessPath": [
      "createIndex"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "deployment",
      "schema",
      "cmek_id",
      "read_capacity",
      "tags",
      "deletion_protection"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "X-Pinecone-Api-Version"
    ],
    "method": "POST",
    "routeTemplate": "/indexes",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "headerDefaults": {
      "X-Pinecone-Api-Version": "2026-10"
    },
    "description": "Create an index",
    "parameterDescriptions": {
      "X-Pinecone-Api-Version": "Required date-based version header"
    }
  },
  "describe_index": {
    "accessPath": [
      "describeIndex"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "X-Pinecone-Api-Version"
    ],
    "method": "GET",
    "routeTemplate": "/indexes/{index_name}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "index_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "headerDefaults": {
      "X-Pinecone-Api-Version": "2026-10"
    },
    "description": "Describe an index",
    "parameterDescriptions": {
      "X-Pinecone-Api-Version": "Required date-based version header",
      "index_name": "The name of the index to be described."
    }
  },
  "configure_index": {
    "accessPath": [
      "configureIndex"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "deployment",
      "schema",
      "read_capacity",
      "tags",
      "deletion_protection"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "X-Pinecone-Api-Version"
    ],
    "method": "PATCH",
    "routeTemplate": "/indexes/{index_name}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "index_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "headerDefaults": {
      "X-Pinecone-Api-Version": "2026-10"
    },
    "description": "Configure an index",
    "parameterDescriptions": {
      "X-Pinecone-Api-Version": "Required date-based version header",
      "index_name": "The name of the index to configure."
    }
  },
  "delete_index": {
    "accessPath": [
      "deleteIndex"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "X-Pinecone-Api-Version"
    ],
    "method": "DELETE",
    "routeTemplate": "/indexes/{index_name}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "index_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "headerDefaults": {
      "X-Pinecone-Api-Version": "2026-10"
    },
    "description": "Delete an index",
    "parameterDescriptions": {
      "X-Pinecone-Api-Version": "Required date-based version header",
      "index_name": "The name of the index to delete."
    }
  },
  "list_index_backups": {
    "accessPath": [
      "listIndexBackups"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "X-Pinecone-Api-Version"
    ],
    "method": "GET",
    "routeTemplate": "/indexes/{index_name}/backups",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "index_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include_deleted",
      "limit",
      "paginationToken"
    ],
    "headerDefaults": {
      "X-Pinecone-Api-Version": "2026-10"
    },
    "description": "List backups for an index",
    "parameterDescriptions": {
      "X-Pinecone-Api-Version": "Required date-based version header",
      "index_name": "Name of the index whose backups are listed. When `include_deleted` is false or omitted, this must resolve to an active index in the project.",
      "include_deleted": "When true, includes backups for every index incarnation with this name (active and deleted). When false or omitted, only the active index's backups are included; **404** when no active index has that name.",
      "limit": "The number of results to return per page.",
      "paginationToken": "The token to use to retrieve the next page of results. `pagination_token` is accepted as another name for this parameter. A malformed token is rejected with `400`."
    }
  },
  "create_backup": {
    "accessPath": [
      "createBackup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "X-Pinecone-Api-Version"
    ],
    "method": "POST",
    "routeTemplate": "/indexes/{index_name}/backups",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "index_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "headerDefaults": {
      "X-Pinecone-Api-Version": "2026-10"
    },
    "description": "Create a backup of an index",
    "parameterDescriptions": {
      "X-Pinecone-Api-Version": "Required date-based version header",
      "index_name": "Name of the index to backup"
    }
  },
  "list_backup_schedules": {
    "accessPath": [
      "listBackupSchedules"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "X-Pinecone-Api-Version"
    ],
    "method": "GET",
    "routeTemplate": "/indexes/{index_name}/backup-schedules",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "index_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "paginationToken"
    ],
    "headerDefaults": {
      "X-Pinecone-Api-Version": "2026-10"
    },
    "description": "List backup schedules for an index",
    "parameterDescriptions": {
      "X-Pinecone-Api-Version": "Required date-based version header",
      "index_name": "Name of the index whose backup schedules are listed.",
      "limit": "The number of results to return per page.",
      "paginationToken": "The token to use to retrieve the next page of results. `pagination_token` is accepted as another name for this parameter. A malformed token is rejected with `400`."
    }
  },
  "create_backup_schedule": {
    "accessPath": [
      "createBackupSchedule"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "schedule",
      "retention"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "X-Pinecone-Api-Version"
    ],
    "method": "POST",
    "routeTemplate": "/indexes/{index_name}/backup-schedules",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "index_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "headerDefaults": {
      "X-Pinecone-Api-Version": "2026-10"
    },
    "description": "Create a backup schedule for an index",
    "parameterDescriptions": {
      "X-Pinecone-Api-Version": "Required date-based version header",
      "index_name": "Name of the index to attach the backup schedule to."
    }
  },
  "convert_index": {
    "accessPath": [
      "convertIndex"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "schema",
      "error_mode",
      "tags",
      "deletion_protection",
      "read_capacity"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "X-Pinecone-Api-Version"
    ],
    "method": "POST",
    "routeTemplate": "/indexes/{index_name}/convert",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "index_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "headerDefaults": {
      "X-Pinecone-Api-Version": "2026-10"
    },
    "description": "Convert an index into a document index",
    "parameterDescriptions": {
      "X-Pinecone-Api-Version": "Required date-based version header",
      "index_name": "The name of the vector index to convert."
    }
  },
  "create_index_for_model": {
    "accessPath": [
      "createIndexForModel"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "cloud",
      "region",
      "deletion_protection",
      "tags",
      "schema",
      "read_capacity",
      "embed"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "X-Pinecone-Api-Version"
    ],
    "method": "POST",
    "routeTemplate": "/indexes/create-for-model",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "headerDefaults": {
      "X-Pinecone-Api-Version": "2026-10"
    },
    "description": "Create a legacy integrated index",
    "parameterDescriptions": {
      "X-Pinecone-Api-Version": "Required date-based version header"
    }
  },
  "list_project_backups": {
    "accessPath": [
      "listProjectBackups"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "X-Pinecone-Api-Version"
    ],
    "method": "GET",
    "routeTemplate": "/backups",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "paginationToken"
    ],
    "headerDefaults": {
      "X-Pinecone-Api-Version": "2026-10"
    },
    "description": "List backups for all indexes in a project",
    "parameterDescriptions": {
      "X-Pinecone-Api-Version": "Required date-based version header",
      "limit": "The number of results to return per page.",
      "paginationToken": "The token to use to retrieve the next page of results. `pagination_token` is accepted as another name for this parameter. A malformed token is rejected with `400`."
    }
  },
  "describe_backup": {
    "accessPath": [
      "describeBackup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "X-Pinecone-Api-Version"
    ],
    "method": "GET",
    "routeTemplate": "/backups/{backup_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "backup_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "headerDefaults": {
      "X-Pinecone-Api-Version": "2026-10"
    },
    "description": "Describe a backup",
    "parameterDescriptions": {
      "X-Pinecone-Api-Version": "Required date-based version header",
      "backup_id": "The ID of the backup to describe."
    }
  },
  "delete_backup": {
    "accessPath": [
      "deleteBackup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "X-Pinecone-Api-Version"
    ],
    "method": "DELETE",
    "routeTemplate": "/backups/{backup_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "backup_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "headerDefaults": {
      "X-Pinecone-Api-Version": "2026-10"
    },
    "description": "Delete a backup",
    "parameterDescriptions": {
      "X-Pinecone-Api-Version": "Required date-based version header",
      "backup_id": "The ID of the backup to delete."
    }
  },
  "create_index_from_backup_operation": {
    "accessPath": [
      "createIndexFromBackupOperation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "tags",
      "deletion_protection",
      "read_capacity",
      "deployment"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "X-Pinecone-Api-Version"
    ],
    "method": "POST",
    "routeTemplate": "/backups/{backup_id}/create-index",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "backup_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "headerDefaults": {
      "X-Pinecone-Api-Version": "2026-10"
    },
    "description": "Create an index from a backup",
    "parameterDescriptions": {
      "X-Pinecone-Api-Version": "Required date-based version header",
      "backup_id": "The ID of the backup to create an index from."
    }
  },
  "describe_backup_schedule": {
    "accessPath": [
      "describeBackupSchedule"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "X-Pinecone-Api-Version"
    ],
    "method": "GET",
    "routeTemplate": "/backup-schedules/{schedule_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "schedule_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "headerDefaults": {
      "X-Pinecone-Api-Version": "2026-10"
    },
    "description": "Describe a backup schedule",
    "parameterDescriptions": {
      "X-Pinecone-Api-Version": "Required date-based version header",
      "schedule_id": "The ID of the backup schedule."
    }
  },
  "update_backup_schedule": {
    "accessPath": [
      "updateBackupSchedule"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "frequency",
      "retention",
      "enabled"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "X-Pinecone-Api-Version"
    ],
    "method": "PATCH",
    "routeTemplate": "/backup-schedules/{schedule_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "schedule_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "headerDefaults": {
      "X-Pinecone-Api-Version": "2026-10"
    },
    "description": "Update a backup schedule",
    "parameterDescriptions": {
      "X-Pinecone-Api-Version": "Required date-based version header",
      "schedule_id": "The ID of the backup schedule to update."
    }
  },
  "delete_backup_schedule": {
    "accessPath": [
      "deleteBackupSchedule"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "X-Pinecone-Api-Version"
    ],
    "method": "DELETE",
    "routeTemplate": "/backup-schedules/{schedule_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "schedule_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "headerDefaults": {
      "X-Pinecone-Api-Version": "2026-10"
    },
    "description": "Delete a backup schedule",
    "parameterDescriptions": {
      "X-Pinecone-Api-Version": "Required date-based version header",
      "schedule_id": "The ID of the backup schedule to delete."
    }
  },
  "list_backup_schedule_history": {
    "accessPath": [
      "listBackupScheduleHistory"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "X-Pinecone-Api-Version"
    ],
    "method": "GET",
    "routeTemplate": "/backup-schedules/{schedule_id}/history",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "schedule_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "paginationToken"
    ],
    "headerDefaults": {
      "X-Pinecone-Api-Version": "2026-10"
    },
    "description": "List backup history for a schedule",
    "parameterDescriptions": {
      "X-Pinecone-Api-Version": "Required date-based version header",
      "schedule_id": "The ID of the backup schedule.",
      "limit": "The number of results to return per page.",
      "paginationToken": "The token to use to retrieve the next page of results. `pagination_token` is accepted as another name for this parameter. A malformed token is rejected with `400`."
    }
  },
  "list_restore_jobs": {
    "accessPath": [
      "listRestoreJobs"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "X-Pinecone-Api-Version"
    ],
    "method": "GET",
    "routeTemplate": "/restore-jobs",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "paginationToken"
    ],
    "headerDefaults": {
      "X-Pinecone-Api-Version": "2026-10"
    },
    "description": "List restore jobs",
    "parameterDescriptions": {
      "X-Pinecone-Api-Version": "Required date-based version header",
      "limit": "The number of results to return per page.",
      "paginationToken": "The token to use to retrieve the next page of results. `pagination_token` is accepted as another name for this parameter. A malformed token is rejected with `400`."
    }
  },
  "describe_restore_job": {
    "accessPath": [
      "describeRestoreJob"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "X-Pinecone-Api-Version"
    ],
    "method": "GET",
    "routeTemplate": "/restore-jobs/{job_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "job_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "headerDefaults": {
      "X-Pinecone-Api-Version": "2026-10"
    },
    "description": "Describe a restore job",
    "parameterDescriptions": {
      "X-Pinecone-Api-Version": "Required date-based version header",
      "job_id": "The ID of the restore job to describe."
    }
  },
  "list_conversion_jobs": {
    "accessPath": [
      "listConversionJobs"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "X-Pinecone-Api-Version"
    ],
    "method": "GET",
    "routeTemplate": "/conversion-jobs",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "paginationToken"
    ],
    "headerDefaults": {
      "X-Pinecone-Api-Version": "2026-10"
    },
    "description": "List conversion jobs",
    "parameterDescriptions": {
      "X-Pinecone-Api-Version": "Required date-based version header",
      "limit": "The number of results to return per page.",
      "paginationToken": "The token to use to retrieve the next page of results. `pagination_token` is accepted as another name for this parameter. A malformed token is rejected with `400`."
    }
  },
  "describe_conversion_job": {
    "accessPath": [
      "describeConversionJob"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "X-Pinecone-Api-Version"
    ],
    "method": "GET",
    "routeTemplate": "/conversion-jobs/{job_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "job_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "headerDefaults": {
      "X-Pinecone-Api-Version": "2026-10"
    },
    "description": "Describe a conversion job",
    "parameterDescriptions": {
      "X-Pinecone-Api-Version": "Required date-based version header",
      "job_id": "The ID of the conversion job to describe."
    }
  },
  "cancel_conversion_job": {
    "accessPath": [
      "cancelConversionJob"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "X-Pinecone-Api-Version"
    ],
    "method": "POST",
    "routeTemplate": "/conversion-jobs/{job_id}/cancel",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "job_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "headerDefaults": {
      "X-Pinecone-Api-Version": "2026-10"
    },
    "description": "Cancel a conversion job",
    "parameterDescriptions": {
      "X-Pinecone-Api-Version": "Required date-based version header",
      "job_id": "The ID of the conversion job to cancel."
    }
  },
  "list_collections": {
    "accessPath": [
      "listCollections"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "X-Pinecone-Api-Version"
    ],
    "method": "GET",
    "routeTemplate": "/collections",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "headerDefaults": {
      "X-Pinecone-Api-Version": "2026-10"
    },
    "description": "List collections",
    "parameterDescriptions": {
      "X-Pinecone-Api-Version": "Required date-based version header"
    }
  },
  "create_collection": {
    "accessPath": [
      "createCollection"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "source"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "X-Pinecone-Api-Version"
    ],
    "method": "POST",
    "routeTemplate": "/collections",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "headerDefaults": {
      "X-Pinecone-Api-Version": "2026-10"
    },
    "description": "Create a collection",
    "parameterDescriptions": {
      "X-Pinecone-Api-Version": "Required date-based version header"
    }
  },
  "describe_collection": {
    "accessPath": [
      "describeCollection"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "X-Pinecone-Api-Version"
    ],
    "method": "GET",
    "routeTemplate": "/collections/{collection_name}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "collection_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "headerDefaults": {
      "X-Pinecone-Api-Version": "2026-10"
    },
    "description": "Describe a collection",
    "parameterDescriptions": {
      "X-Pinecone-Api-Version": "Required date-based version header",
      "collection_name": "The name of the collection to be described."
    }
  },
  "delete_collection": {
    "accessPath": [
      "deleteCollection"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "X-Pinecone-Api-Version"
    ],
    "method": "DELETE",
    "routeTemplate": "/collections/{collection_name}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "collection_name"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "headerDefaults": {
      "X-Pinecone-Api-Version": "2026-10"
    },
    "description": "Delete a collection",
    "parameterDescriptions": {
      "X-Pinecone-Api-Version": "Required date-based version header",
      "collection_name": "The name of the collection."
    }
  }
} satisfies ToolRuntimeMetadataMap;
