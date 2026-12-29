import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "update-workspace-member": {
    "accessPath": [
      "updateWorkspaceMember"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "role"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/owners/{ownerId}/members/{userId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ownerId",
      "userId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update workspace member role",
    "parameterDescriptions": {
      "ownerId": "The ID of the workspace to return resources for",
      "userId": "The ID of the user (Render object ID with a `usr-` prefix)."
    }
  },
  "remove-workspace-member": {
    "accessPath": [
      "removeWorkspaceMember"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/owners/{ownerId}/members/{userId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ownerId",
      "userId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove workspace member",
    "parameterDescriptions": {
      "ownerId": "The ID of the workspace to return resources for",
      "userId": "The ID of the user (Render object ID with a `usr-` prefix)."
    }
  },
  "list-disks": {
    "accessPath": [
      "listDisks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/disks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "ownerId",
      "diskId",
      "name",
      "createdBefore",
      "createdAfter",
      "updatedBefore",
      "updatedAfter",
      "serviceId",
      "cursor",
      "limit"
    ],
    "encodings": {
      "query:ownerId": {
        "explode": false
      },
      "query:name": {
        "explode": false
      }
    },
    "description": "List disks",
    "parameterDescriptions": {
      "ownerId": "The ID of the workspaces to return resources for",
      "diskId": "Filter by disk IDs",
      "name": "Filter by name",
      "createdBefore": "Filter for resources created before a certain time (specified as an ISO 8601 timestamp)",
      "createdAfter": "Filter for resources created after a certain time (specified as an ISO 8601 timestamp)",
      "updatedBefore": "Filter for resources updated before a certain time (specified as an ISO 8601 timestamp)",
      "updatedAfter": "Filter for resources updated after a certain time (specified as an ISO 8601 timestamp)",
      "serviceId": "Filter for resources by service ID",
      "cursor": "The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination).",
      "limit": "The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination)."
    }
  },
  "add-disk": {
    "accessPath": [
      "addDisk"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "sizeGB",
      "mountPath",
      "serviceId"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/disks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add disk"
  },
  "retrieve-disk": {
    "accessPath": [
      "retrieveDisk"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/disks/{diskId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "diskId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve disk",
    "parameterDescriptions": {
      "diskId": "The ID of the disk"
    }
  },
  "update-disk": {
    "accessPath": [
      "updateDisk"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "sizeGB",
      "mountPath"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/disks/{diskId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "diskId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update disk",
    "parameterDescriptions": {
      "diskId": "The ID of the disk"
    }
  },
  "delete-disk": {
    "accessPath": [
      "deleteDisk"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/disks/{diskId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "diskId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete disk",
    "parameterDescriptions": {
      "diskId": "The ID of the disk"
    }
  },
  "list-snapshots": {
    "accessPath": [
      "listSnapshots"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/disks/{diskId}/snapshots",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "diskId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List snapshots",
    "parameterDescriptions": {
      "diskId": "The ID of the disk"
    }
  },
  "restore-snapshot": {
    "accessPath": [
      "restoreSnapshot"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "snapshotKey",
      "instanceId"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/disks/{diskId}/snapshots/restore",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "diskId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Restore snapshot",
    "parameterDescriptions": {
      "diskId": "The ID of the disk"
    }
  },
  "get-user": {
    "accessPath": [
      "getUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/users",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get the authenticated user"
  },
  "list-owners": {
    "accessPath": [
      "listOwners"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/owners",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "name",
      "email",
      "cursor",
      "limit"
    ],
    "description": "List workspaces",
    "parameterDescriptions": {
      "name": "Only return workspaces with one of the provided names. Only exact matches are returned.",
      "email": "Only return workspaces owned by one of the provided email addresses.",
      "cursor": "The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination).",
      "limit": "The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination)."
    }
  },
  "retrieve-owner": {
    "accessPath": [
      "retrieveOwner"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/owners/{ownerId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ownerId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve workspace",
    "parameterDescriptions": {
      "ownerId": "The ID of the user or team"
    }
  },
  "retrieve-owner-members": {
    "accessPath": [
      "retrieveOwnerMembers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/owners/{ownerId}/members",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ownerId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List workspace members",
    "parameterDescriptions": {
      "ownerId": "The ID of the team"
    }
  },
  "list-owner-audit-logs": {
    "accessPath": [
      "listOwnerAuditLogs"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/owners/{ownerId}/audit-logs",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ownerId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "startTime",
      "endTime",
      "direction",
      "cursor",
      "limit"
    ],
    "description": "List workspace audit logs",
    "parameterDescriptions": {
      "ownerId": "The ID of the workspace to return resources for",
      "startTime": "Start time for filtering audit logs (ISO 8601 format)",
      "endTime": "End time for filtering audit logs (ISO 8601 format)",
      "direction": "The direction to query logs for. Backward will return most recent logs first.\nForward will start with the oldest logs in the time range.\n",
      "cursor": "The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination).",
      "limit": "The maximum number of audit log items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination)."
    }
  },
  "list-services": {
    "accessPath": [
      "listServices"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/services",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "name",
      "type",
      "environmentId",
      "env",
      "region",
      "suspended",
      "createdBefore",
      "createdAfter",
      "updatedBefore",
      "updatedAfter",
      "ownerId",
      "includePreviews",
      "cursor",
      "limit"
    ],
    "encodings": {
      "query:name": {
        "explode": false
      },
      "query:type": {
        "explode": false
      },
      "query:environmentId": {
        "explode": false
      },
      "query:env": {
        "explode": false
      },
      "query:region": {
        "explode": false
      },
      "query:suspended": {
        "explode": false
      },
      "query:ownerId": {
        "explode": false
      }
    },
    "description": "List services",
    "parameterDescriptions": {
      "name": "Filter by name",
      "type": "Filter for types of services",
      "environmentId": "Filter for resources that belong to an environment",
      "env": "Filter for environments (runtimes) of services (deprecated; use `runtime` instead)",
      "region": "Filter by resource region",
      "suspended": "Filter resources based on whether they're suspended or not suspended",
      "createdBefore": "Filter for resources created before a certain time (specified as an ISO 8601 timestamp)",
      "createdAfter": "Filter for resources created after a certain time (specified as an ISO 8601 timestamp)",
      "updatedBefore": "Filter for resources updated before a certain time (specified as an ISO 8601 timestamp)",
      "updatedAfter": "Filter for resources updated after a certain time (specified as an ISO 8601 timestamp)",
      "ownerId": "The ID of the workspaces to return resources for",
      "includePreviews": "Include previews in the response",
      "cursor": "The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination).",
      "limit": "The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination)."
    }
  },
  "create-service": {
    "accessPath": [
      "createService"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "type",
      "name",
      "ownerId",
      "repo",
      "autoDeploy",
      "autoDeployTrigger",
      "branch",
      "image",
      "buildFilter",
      "rootDir",
      "envVars",
      "secretFiles",
      "environmentId",
      "serviceDetails"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/services",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create service"
  },
  "retrieve-service": {
    "accessPath": [
      "retrieveService"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/services/{serviceId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve service",
    "parameterDescriptions": {
      "serviceId": "The ID of the service"
    }
  },
  "update-service": {
    "accessPath": [
      "updateService"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "buildSourceId",
      "autoDeploy",
      "autoDeployTrigger",
      "repo",
      "branch",
      "image",
      "name",
      "buildFilter",
      "rootDir",
      "serviceDetails"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/services/{serviceId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update service",
    "parameterDescriptions": {
      "serviceId": "The ID of the service"
    }
  },
  "delete-service": {
    "accessPath": [
      "deleteService"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/services/{serviceId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete service",
    "parameterDescriptions": {
      "serviceId": "The ID of the service"
    }
  },
  "purge-cache": {
    "accessPath": [
      "purgeCache"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/services/{serviceId}/cache/purge",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Purge Web Service Cache",
    "parameterDescriptions": {
      "serviceId": "The ID of the service"
    }
  },
  "list-deploys": {
    "accessPath": [
      "listDeploys"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/services/{serviceId}/deploys",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "status",
      "createdBefore",
      "createdAfter",
      "updatedBefore",
      "updatedAfter",
      "finishedBefore",
      "finishedAfter",
      "cursor",
      "limit"
    ],
    "description": "List deploys",
    "parameterDescriptions": {
      "serviceId": "The ID of the service",
      "status": "Filter for deploys with the specified statuses",
      "createdBefore": "Filter for deploys created before a certain time (specified as an ISO 8601 timestamp)",
      "createdAfter": "Filter for deploys created after a certain time (specified as an ISO 8601 timestamp)",
      "updatedBefore": "Filter for deploys updated before a certain time (specified as an ISO 8601 timestamp)",
      "updatedAfter": "Filter for deploys updated after a certain time (specified as an ISO 8601 timestamp)",
      "finishedBefore": "Filter for deploys finished before a certain time (specified as an ISO 8601 timestamp)",
      "finishedAfter": "Filter for deploys finished after a certain time (specified as an ISO 8601 timestamp)",
      "cursor": "The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination).",
      "limit": "The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination)."
    }
  },
  "create-deploy": {
    "accessPath": [
      "createDeploy"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "buildId",
      "clearCache",
      "commitId",
      "imageUrl",
      "deployMode"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/services/{serviceId}/deploys",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Trigger deploy",
    "parameterDescriptions": {
      "serviceId": "The ID of the service"
    }
  },
  "retrieve-deploy": {
    "accessPath": [
      "retrieveDeploy"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/services/{serviceId}/deploys/{deployId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId",
      "deployId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve deploy",
    "parameterDescriptions": {
      "serviceId": "The ID of the service",
      "deployId": "The ID of the deploy"
    }
  },
  "cancel-deploy": {
    "accessPath": [
      "cancelDeploy"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/services/{serviceId}/deploys/{deployId}/cancel",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId",
      "deployId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Cancel deploy",
    "parameterDescriptions": {
      "serviceId": "The ID of the service",
      "deployId": "The ID of the deploy"
    }
  },
  "rollback-deploy": {
    "accessPath": [
      "rollbackDeploy"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "deployId"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/services/{serviceId}/rollback",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Roll back deploy",
    "parameterDescriptions": {
      "serviceId": "The ID of the service"
    }
  },
  "get-env-vars-for-service": {
    "accessPath": [
      "getEnvVarsForService"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/services/{serviceId}/env-vars",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "limit"
    ],
    "description": "List environment variables",
    "parameterDescriptions": {
      "serviceId": "The ID of the service",
      "cursor": "The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination).",
      "limit": "The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination)."
    }
  },
  "update-env-vars-for-service": {
    "accessPath": [
      "updateEnvVarsForService"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/services/{serviceId}/env-vars",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update environment variables",
    "parameterDescriptions": {
      "serviceId": "The ID of the service"
    }
  },
  "retrieve-env-var": {
    "accessPath": [
      "retrieveEnvVar"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/services/{serviceId}/env-vars/{envVarKey}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId",
      "envVarKey"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve environment variable",
    "parameterDescriptions": {
      "serviceId": "The ID of the service",
      "envVarKey": "The name of the environment variable"
    }
  },
  "update-env-var": {
    "accessPath": [
      "updateEnvVar"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/services/{serviceId}/env-vars/{envVarKey}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId",
      "envVarKey"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add or update environment variable",
    "parameterDescriptions": {
      "serviceId": "The ID of the service",
      "envVarKey": "The name of the environment variable"
    }
  },
  "delete-env-var": {
    "accessPath": [
      "deleteEnvVar"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/services/{serviceId}/env-vars/{envVarKey}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId",
      "envVarKey"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete environment variable",
    "parameterDescriptions": {
      "serviceId": "The ID of the service",
      "envVarKey": "The name of the environment variable"
    }
  },
  "list-secret-files-for-service": {
    "accessPath": [
      "listSecretFilesForService"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/services/{serviceId}/secret-files",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "limit"
    ],
    "description": "List secret files",
    "parameterDescriptions": {
      "serviceId": "The ID of the service",
      "cursor": "The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination).",
      "limit": "The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination)."
    }
  },
  "update-secret-files-for-service": {
    "accessPath": [
      "updateSecretFilesForService"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/services/{serviceId}/secret-files",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update secret files",
    "parameterDescriptions": {
      "serviceId": "The ID of the service"
    }
  },
  "retrieve-secret-file": {
    "accessPath": [
      "retrieveSecretFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/services/{serviceId}/secret-files/{envVarKey}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId",
      "envVarKey"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve secret file",
    "parameterDescriptions": {
      "serviceId": "The ID of the service",
      "envVarKey": "The file name of the secret file"
    }
  },
  "add-or-update-secret-file": {
    "accessPath": [
      "addOrUpdateSecretFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "content"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/services/{serviceId}/secret-files/{envVarKey}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId",
      "envVarKey"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add or update secret file",
    "parameterDescriptions": {
      "serviceId": "The ID of the service",
      "envVarKey": "The file name of the secret file"
    }
  },
  "delete-secret-file": {
    "accessPath": [
      "deleteSecretFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/services/{serviceId}/secret-files/{envVarKey}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId",
      "envVarKey"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete secret file",
    "parameterDescriptions": {
      "serviceId": "The ID of the service",
      "envVarKey": "The file name of the secret file"
    }
  },
  "list-events": {
    "accessPath": [
      "listEvents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/services/{serviceId}/events",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "type",
      "startTime",
      "endTime",
      "cursor",
      "limit"
    ],
    "description": "List events",
    "parameterDescriptions": {
      "serviceId": "The ID of the service",
      "type": "The type of event to filter to",
      "startTime": "Epoch/Unix timestamp of start of time range to return. Defaults to `now() - 1 hour`.",
      "endTime": "Epoch/Unix timestamp of end of time range to return. Defaults to `now()`.",
      "cursor": "The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination).",
      "limit": "The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination)."
    }
  },
  "list-headers": {
    "accessPath": [
      "listHeaders"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/services/{serviceId}/headers",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "path",
      "name",
      "value",
      "cursor",
      "limit"
    ],
    "encodings": {
      "query:path": {
        "explode": false
      },
      "query:name": {
        "explode": false
      },
      "query:value": {
        "explode": false
      }
    },
    "description": "List header rules",
    "parameterDescriptions": {
      "serviceId": "The ID of the service",
      "path": "Filter for specific paths that headers apply to",
      "name": "Filter for header names",
      "value": "Filter for header values",
      "cursor": "The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination).",
      "limit": "The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination)."
    }
  },
  "add-headers": {
    "accessPath": [
      "addHeaders"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "path",
      "name",
      "value"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/services/{serviceId}/headers",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add header rule",
    "parameterDescriptions": {
      "serviceId": "The ID of the service"
    }
  },
  "update-headers": {
    "accessPath": [
      "updateHeaders"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/services/{serviceId}/headers",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Replace header rules",
    "parameterDescriptions": {
      "serviceId": "The ID of the service"
    }
  },
  "delete-header": {
    "accessPath": [
      "deleteHeader"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/services/{serviceId}/headers/{headerId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId",
      "headerId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete header rule",
    "parameterDescriptions": {
      "serviceId": "The ID of the service",
      "headerId": "The id of the header"
    }
  },
  "list-routes": {
    "accessPath": [
      "listRoutes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/services/{serviceId}/routes",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "type",
      "source",
      "destination",
      "cursor",
      "limit"
    ],
    "encodings": {
      "query:type": {
        "explode": false
      },
      "query:source": {
        "explode": false
      },
      "query:destination": {
        "explode": false
      }
    },
    "description": "List redirect/rewrite rules",
    "parameterDescriptions": {
      "serviceId": "The ID of the service",
      "type": "Filter for the type of route rule",
      "source": "Filter for the source path of the route",
      "destination": "Filter for the destination path of the route",
      "cursor": "The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination).",
      "limit": "The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination)."
    }
  },
  "add-route": {
    "accessPath": [
      "addRoute"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "type",
      "source",
      "destination",
      "priority"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/services/{serviceId}/routes",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add redirect/rewrite rules",
    "parameterDescriptions": {
      "serviceId": "The ID of the service"
    }
  },
  "put-routes": {
    "accessPath": [
      "putRoutes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/services/{serviceId}/routes",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update redirect/rewrite rules",
    "parameterDescriptions": {
      "serviceId": "The ID of the service"
    }
  },
  "patch-route": {
    "accessPath": [
      "patchRoute"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "priority"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/services/{serviceId}/routes/{routeId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId",
      "routeId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update redirect/rewrite rule priority",
    "parameterDescriptions": {
      "serviceId": "The ID of the service",
      "routeId": "The id of the route"
    }
  },
  "delete-route": {
    "accessPath": [
      "deleteRoute"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/services/{serviceId}/routes/{routeId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId",
      "routeId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete redirect/rewrite rule",
    "parameterDescriptions": {
      "serviceId": "The ID of the service",
      "routeId": "The id of the route"
    }
  },
  "list-custom-domains": {
    "accessPath": [
      "listCustomDomains"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/services/{serviceId}/custom-domains",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "limit",
      "name",
      "domainType",
      "verificationStatus",
      "createdBefore",
      "createdAfter"
    ],
    "encodings": {
      "query:name": {
        "explode": false
      }
    },
    "description": "List custom domains",
    "parameterDescriptions": {
      "serviceId": "The ID of the service",
      "cursor": "The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination).",
      "limit": "The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination).",
      "name": "Filter for the names of custom domain",
      "domainType": "Filter for domain type",
      "verificationStatus": "Filter for domain verification status (`verified` or `unverified`)",
      "createdBefore": "Filter for custom domains created before a certain time (specified as an ISO 8601 timestamp)",
      "createdAfter": "Filter for custom domains created after a certain time (specified as an ISO 8601 timestamp)"
    }
  },
  "create-custom-domain": {
    "accessPath": [
      "createCustomDomain"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/services/{serviceId}/custom-domains",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add custom domain",
    "parameterDescriptions": {
      "serviceId": "The ID of the service"
    }
  },
  "retrieve-custom-domain": {
    "accessPath": [
      "retrieveCustomDomain"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/services/{serviceId}/custom-domains/{customDomainNameOrID}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId",
      "customDomainNameOrID"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve custom domain",
    "parameterDescriptions": {
      "serviceId": "The ID of the service",
      "customDomainNameOrID": "The ID or name of the custom domain"
    }
  },
  "delete-custom-domain": {
    "accessPath": [
      "deleteCustomDomain"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/services/{serviceId}/custom-domains/{customDomainNameOrID}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId",
      "customDomainNameOrID"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete custom domain",
    "parameterDescriptions": {
      "serviceId": "The ID of the service",
      "customDomainNameOrID": "The ID or name of the custom domain"
    }
  },
  "refresh-custom-domain": {
    "accessPath": [
      "refreshCustomDomain"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/services/{serviceId}/custom-domains/{customDomainNameOrID}/verify",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId",
      "customDomainNameOrID"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Verify DNS configuration",
    "parameterDescriptions": {
      "serviceId": "The ID of the service",
      "customDomainNameOrID": "The ID or name of the custom domain"
    }
  },
  "suspend-service": {
    "accessPath": [
      "suspendService"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/services/{serviceId}/suspend",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Suspend service",
    "parameterDescriptions": {
      "serviceId": "The ID of the service"
    }
  },
  "resume-service": {
    "accessPath": [
      "resumeService"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/services/{serviceId}/resume",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Resume service",
    "parameterDescriptions": {
      "serviceId": "The ID of the service"
    }
  },
  "restart-service": {
    "accessPath": [
      "restartService"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/services/{serviceId}/restart",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Restart service",
    "parameterDescriptions": {
      "serviceId": "The ID of the service"
    }
  },
  "scale-service": {
    "accessPath": [
      "scaleService"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "numInstances"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/services/{serviceId}/scale",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Scale instance count",
    "parameterDescriptions": {
      "serviceId": "The ID of the service"
    }
  },
  "autoscale-service": {
    "accessPath": [
      "autoscaleService"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "enabled",
      "min",
      "max",
      "criteria"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/services/{serviceId}/autoscaling",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update autoscaling config",
    "parameterDescriptions": {
      "serviceId": "The ID of the service"
    }
  },
  "delete-autoscaling-config": {
    "accessPath": [
      "deleteAutoscalingConfig"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/services/{serviceId}/autoscaling",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete autoscaling config",
    "parameterDescriptions": {
      "serviceId": "The ID of the service"
    }
  },
  "preview-service": {
    "accessPath": [
      "previewService"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "imagePath",
      "name",
      "plan"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/services/{serviceId}/preview",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create service preview (image-backed)",
    "parameterDescriptions": {
      "serviceId": "The ID of the service"
    }
  },
  "list-job": {
    "accessPath": [
      "listJob"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/services/{serviceId}/jobs",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "limit",
      "status",
      "createdBefore",
      "createdAfter",
      "startedBefore",
      "startedAfter",
      "finishedBefore",
      "finishedAfter"
    ],
    "encodings": {
      "query:status": {
        "explode": false
      }
    },
    "description": "List jobs",
    "parameterDescriptions": {
      "serviceId": "The ID of the service",
      "cursor": "The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination).",
      "limit": "The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination).",
      "status": "Filter for the status of the job (`pending`, `running`, `succeeded`, `failed`, or `canceled`)",
      "createdBefore": "Filter for jobs created before a certain time (specified as an ISO 8601 timestamp)",
      "createdAfter": "Filter for jobs created after a certain time (specified as an ISO 8601 timestamp)",
      "startedBefore": "Filter for jobs started before a certain time (specified as an ISO 8601 timestamp)",
      "startedAfter": "Filter for jobs started after a certain time (specified as an ISO 8601 timestamp)",
      "finishedBefore": "Filter for jobs finished before a certain time (specified as an ISO 8601 timestamp)",
      "finishedAfter": "Filter for jobs finished after a certain time (specified as an ISO 8601 timestamp)"
    }
  },
  "post-job": {
    "accessPath": [
      "postJob"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "startCommand",
      "planId"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/services/{serviceId}/jobs",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create job",
    "parameterDescriptions": {
      "serviceId": "The ID of the service"
    }
  },
  "retrieve-job": {
    "accessPath": [
      "retrieveJob"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/services/{serviceId}/jobs/{jobId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId",
      "jobId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve job",
    "parameterDescriptions": {
      "serviceId": "The ID of the service",
      "jobId": "The ID of the job"
    }
  },
  "cancel-job": {
    "accessPath": [
      "cancelJob"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/services/{serviceId}/jobs/{jobId}/cancel",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId",
      "jobId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Cancel running job",
    "parameterDescriptions": {
      "serviceId": "The ID of the service",
      "jobId": "The ID of the job"
    }
  },
  "list-instances": {
    "accessPath": [
      "listInstances"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/services/{serviceId}/instances",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List instances",
    "parameterDescriptions": {
      "serviceId": "The ID of the service"
    }
  },
  "retrieve-service-outbound-ips": {
    "accessPath": [
      "retrieveServiceOutboundIps"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/services/{serviceId}/outbound-ips",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "serviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve service outbound IPs",
    "parameterDescriptions": {
      "serviceId": "The ID of the service"
    }
  },
  "retrieve-event": {
    "accessPath": [
      "retrieveEvent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/events/{eventId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "eventId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve event",
    "parameterDescriptions": {
      "eventId": "The ID of the event"
    }
  },
  "list-logs": {
    "accessPath": [
      "listLogs"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/logs",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "ownerId",
      "startTime",
      "endTime",
      "direction",
      "resource",
      "project",
      "environment",
      "region",
      "instance",
      "host",
      "statusCode",
      "method",
      "task",
      "taskRun",
      "sandbox",
      "build",
      "level",
      "type",
      "text",
      "path",
      "limit"
    ],
    "description": "List logs",
    "parameterDescriptions": {
      "ownerId": "The ID of the workspace to return logs for",
      "startTime": "Epoch/Unix timestamp of start of time range to return. Defaults to `now() - 1 hour`.",
      "endTime": "Epoch/Unix timestamp of end of time range to return. Defaults to `now()`.",
      "direction": "The direction to query logs for. Backward will return most recent logs first.\nForward will start with the oldest logs in the time range.\n",
      "resource": "Filter logs by their resource. A resource is the id of a server, cronjob, job, postgres, redis, workflow, or sandbox group. Required unless `project` is provided.",
      "project": "The ID of a project to return logs for. The query covers the project's services, cron jobs, Postgres databases, and Key Value instances. Combine with `resource` to narrow the query to specific resources in the project.",
      "environment": "The ID of an environment in the project to return logs for. Requires `project`.",
      "region": "The region to return logs for, such as `oregon`. Requires `project`. Required when the project's or environment's resources are in more than one region.",
      "instance": "Filter logs by the instance they were emitted from. An instance is the id of a specific running server.",
      "host": "Filter request logs by their host. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported.",
      "statusCode": "Filter request logs by their status code. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported.",
      "method": "Filter request logs by their requests method. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported.",
      "task": "Filter logs by their task(s)",
      "taskRun": "Filter logs by their task run id(s)",
      "sandbox": "Filter logs by sandbox ID.",
      "build": "Filter logs by build ID, such as a service build or a sandbox image build.",
      "level": "Filter logs by their severity level. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported.",
      "type": "Filter logs by their type. Types include `app` for application logs, `request` for request logs, and `build` for build logs. You can find the full set of types available for a query by using the `GET /logs/values` endpoint.",
      "text": "Filter by the text of the logs. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported.",
      "path": "Filter request logs by their path. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported.",
      "limit": "The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination)."
    }
  },
  "subscribe-logs": {
    "accessPath": [
      "subscribeLogs"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/logs/subscribe",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "ownerId",
      "startTime",
      "endTime",
      "direction",
      "resource",
      "project",
      "environment",
      "region",
      "instance",
      "host",
      "statusCode",
      "method",
      "task",
      "taskRun",
      "sandbox",
      "build",
      "level",
      "type",
      "text",
      "path",
      "limit"
    ],
    "description": "Subscribe to new logs",
    "parameterDescriptions": {
      "ownerId": "The ID of the workspace to return logs for",
      "startTime": "Epoch/Unix timestamp of start of time range to return. Defaults to `now() - 1 hour`.",
      "endTime": "Epoch/Unix timestamp of end of time range to return. Defaults to `now()`.",
      "direction": "The direction to query logs for. Backward will return most recent logs first.\nForward will start with the oldest logs in the time range.\n",
      "resource": "Filter logs by their resource. A resource is the id of a server, cronjob, job, postgres, redis, workflow, or sandbox group. Required unless `project` is provided.",
      "project": "The ID of a project to return logs for. The query covers the project's services, cron jobs, Postgres databases, and Key Value instances. Combine with `resource` to narrow the query to specific resources in the project.",
      "environment": "The ID of an environment in the project to return logs for. Requires `project`.",
      "region": "The region to return logs for, such as `oregon`. Requires `project`. Required when the project's or environment's resources are in more than one region.",
      "instance": "Filter logs by the instance they were emitted from. An instance is the id of a specific running server.",
      "host": "Filter request logs by their host. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported.",
      "statusCode": "Filter request logs by their status code. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported.",
      "method": "Filter request logs by their requests method. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported.",
      "task": "Filter logs by their task(s)",
      "taskRun": "Filter logs by their task run id(s)",
      "sandbox": "Filter logs by sandbox ID.",
      "build": "Filter logs by build ID, such as a service build or a sandbox image build.",
      "level": "Filter logs by their severity level. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported.",
      "type": "Filter logs by their type. Types include `app` for application logs, `request` for request logs, and `build` for build logs. You can find the full set of types available for a query by using the `GET /logs/values` endpoint.",
      "text": "Filter by the text of the logs. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported.",
      "path": "Filter request logs by their path. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported.",
      "limit": "The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination)."
    }
  },
  "list-logs-values": {
    "accessPath": [
      "listLogsValues"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/logs/values",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "ownerId",
      "label",
      "startTime",
      "endTime",
      "direction",
      "resource",
      "project",
      "environment",
      "region",
      "instance",
      "host",
      "statusCode",
      "method",
      "task",
      "taskRun",
      "sandbox",
      "build",
      "level",
      "type",
      "text",
      "path",
      "limit"
    ],
    "description": "List log label values",
    "parameterDescriptions": {
      "ownerId": "The ID of the workspace to return log label values for",
      "label": "The label to query logs for",
      "startTime": "Epoch/Unix timestamp of start of time range to return. Defaults to `now() - 1 hour`.",
      "endTime": "Epoch/Unix timestamp of end of time range to return. Defaults to `now()`.",
      "direction": "The direction to query logs for. Backward will return most recent logs first.\nForward will start with the oldest logs in the time range.\n",
      "resource": "Filter logs by their resource. A resource is the id of a server, cronjob, job, postgres, redis, workflow, or sandbox group. Required unless `project` is provided.",
      "project": "The ID of a project to return logs for. The query covers the project's services, cron jobs, Postgres databases, and Key Value instances. Combine with `resource` to narrow the query to specific resources in the project.",
      "environment": "The ID of an environment in the project to return logs for. Requires `project`.",
      "region": "The region to return logs for, such as `oregon`. Requires `project`. Required when the project's or environment's resources are in more than one region.",
      "instance": "Filter logs by the instance they were emitted from. An instance is the id of a specific running server.",
      "host": "Filter request logs by their host. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported.",
      "statusCode": "Filter request logs by their status code. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported.",
      "method": "Filter request logs by their requests method. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported.",
      "task": "Filter logs by their task(s)",
      "taskRun": "Filter logs by their task run id(s)",
      "sandbox": "Filter logs by sandbox ID.",
      "build": "Filter logs by build ID, such as a service build or a sandbox image build.",
      "level": "Filter logs by their severity level. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported.",
      "type": "Filter logs by their type. Types include `app` for application logs, `request` for request logs, and `build` for build logs. You can find the full set of types available for a query by using the `GET /logs/values` endpoint.",
      "text": "Filter by the text of the logs. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported.",
      "path": "Filter request logs by their path. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported.",
      "limit": "The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination)."
    }
  },
  "get-owner-log-stream": {
    "accessPath": [
      "getOwnerLogStream"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/logs/streams/owner/{ownerId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ownerId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve log stream",
    "parameterDescriptions": {
      "ownerId": "The ID of the workspace to return log stream information for"
    }
  },
  "update-owner-log-stream": {
    "accessPath": [
      "updateOwnerLogStream"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "endpoint",
      "token",
      "preview"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/logs/streams/owner/{ownerId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ownerId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update log stream",
    "parameterDescriptions": {
      "ownerId": "The ID of the workspace to update log stream information for"
    }
  },
  "delete-owner-log-stream": {
    "accessPath": [
      "deleteOwnerLogStream"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/logs/streams/owner/{ownerId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ownerId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete log stream",
    "parameterDescriptions": {
      "ownerId": "The ID of the workspace to delete the log stream for"
    }
  },
  "list-resource-log-streams": {
    "accessPath": [
      "listResourceLogStreams"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/logs/streams/resource",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "ownerId",
      "logStreamId",
      "resourceId",
      "setting",
      "cursor",
      "limit"
    ],
    "encodings": {
      "query:ownerId": {
        "explode": false
      }
    },
    "description": "List log stream overrides",
    "parameterDescriptions": {
      "ownerId": "The ID of the workspaces to return resources for",
      "logStreamId": "Filter log streams by their id.",
      "resourceId": "IDs of resources (server, cron job, postgres, or redis) to filter by",
      "setting": "Filter log streams by their setting.",
      "cursor": "The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination).",
      "limit": "The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination)."
    }
  },
  "get-resource-log-stream": {
    "accessPath": [
      "getResourceLogStream"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/logs/streams/resource/{resourceId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "resourceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve log stream override",
    "parameterDescriptions": {
      "resourceId": "The ID of the resource (server, cron job, postgres, or redis) to return log stream override information for"
    }
  },
  "update-resource-log-stream": {
    "accessPath": [
      "updateResourceLogStream"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "endpoint",
      "token",
      "setting"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/logs/streams/resource/{resourceId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "resourceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update log stream override",
    "parameterDescriptions": {
      "resourceId": "The ID of the resource (server, cron job, postgres, or redis) to update log stream override information for"
    }
  },
  "delete-resource-log-stream": {
    "accessPath": [
      "deleteResourceLogStream"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/logs/streams/resource/{resourceId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "resourceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete log stream override",
    "parameterDescriptions": {
      "resourceId": "The ID of the resource (server, cron job, postgres, or redis) whose log streams should be returned"
    }
  },
  "list-key-value": {
    "accessPath": [
      "listKeyValue"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/key-value",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "name",
      "region",
      "createdBefore",
      "createdAfter",
      "updatedBefore",
      "updatedAfter",
      "ownerId",
      "environmentId",
      "cursor",
      "limit"
    ],
    "encodings": {
      "query:name": {
        "explode": false
      },
      "query:region": {
        "explode": false
      },
      "query:ownerId": {
        "explode": false
      },
      "query:environmentId": {
        "explode": false
      }
    },
    "description": "List Key Value instances",
    "parameterDescriptions": {
      "name": "Filter by name",
      "region": "Filter by resource region",
      "createdBefore": "Filter for resources created before a certain time (specified as an ISO 8601 timestamp)",
      "createdAfter": "Filter for resources created after a certain time (specified as an ISO 8601 timestamp)",
      "updatedBefore": "Filter for resources updated before a certain time (specified as an ISO 8601 timestamp)",
      "updatedAfter": "Filter for resources updated after a certain time (specified as an ISO 8601 timestamp)",
      "ownerId": "The ID of the workspaces to return resources for",
      "environmentId": "Filter for resources that belong to an environment",
      "cursor": "The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination).",
      "limit": "The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination)."
    }
  },
  "create-key-value": {
    "accessPath": [
      "createKeyValue"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "ownerId",
      "plan",
      "region",
      "environmentId",
      "maxmemoryPolicy",
      "persistenceMode",
      "ipAllowList"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/key-value",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Key Value instance"
  },
  "retrieve-key-value": {
    "accessPath": [
      "retrieveKeyValue"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/key-value/{redisId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "redisId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve Key Value instance"
  },
  "update-key-value": {
    "accessPath": [
      "updateKeyValue"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "plan",
      "maxmemoryPolicy",
      "persistenceMode",
      "ipAllowList"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/key-value/{redisId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "redisId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Key Value instance"
  },
  "delete-key-value": {
    "accessPath": [
      "deleteKeyValue"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/key-value/{redisId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "redisId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Key Value instance"
  },
  "retrieve-key-value-connection-info": {
    "accessPath": [
      "retrieveKeyValueConnectionInfo"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/key-value/{redisId}/connection-info",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "redisId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve Key Value connection info"
  },
  "suspend-key-value": {
    "accessPath": [
      "suspendKeyValue"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/key-value/{redisId}/suspend",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "redisId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Suspend Key Value instance"
  },
  "resume-key-value": {
    "accessPath": [
      "resumeKeyValue"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/key-value/{redisId}/resume",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "redisId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Resume Key Value instance"
  },
  "list-postgres": {
    "accessPath": [
      "listPostgres"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/postgres",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "name",
      "region",
      "suspended",
      "createdBefore",
      "createdAfter",
      "updatedBefore",
      "updatedAfter",
      "ownerId",
      "environmentId",
      "includeReplicas",
      "cursor",
      "limit"
    ],
    "encodings": {
      "query:name": {
        "explode": false
      },
      "query:region": {
        "explode": false
      },
      "query:suspended": {
        "explode": false
      },
      "query:ownerId": {
        "explode": false
      },
      "query:environmentId": {
        "explode": false
      }
    },
    "description": "List Postgres instances",
    "parameterDescriptions": {
      "name": "Filter by name",
      "region": "Filter by resource region",
      "suspended": "Filter resources based on whether they're suspended or not suspended",
      "createdBefore": "Filter for resources created before a certain time (specified as an ISO 8601 timestamp)",
      "createdAfter": "Filter for resources created after a certain time (specified as an ISO 8601 timestamp)",
      "updatedBefore": "Filter for resources updated before a certain time (specified as an ISO 8601 timestamp)",
      "updatedAfter": "Filter for resources updated after a certain time (specified as an ISO 8601 timestamp)",
      "ownerId": "The ID of the workspaces to return resources for",
      "environmentId": "Filter for resources that belong to an environment",
      "includeReplicas": "Include replicas in the response",
      "cursor": "The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination).",
      "limit": "The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination)."
    }
  },
  "create-postgres": {
    "accessPath": [
      "createPostgres"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "databaseName",
      "databaseUser",
      "datadogAPIKey",
      "datadogSite",
      "name",
      "enableHighAvailability",
      "environmentId",
      "ownerId",
      "plan",
      "diskSizeGB",
      "enableDiskAutoscaling",
      "connectionPool",
      "region",
      "ipAllowList",
      "readReplicas",
      "version"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/postgres",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Postgres instance"
  },
  "retrieve-postgres": {
    "accessPath": [
      "retrievePostgres"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/postgres/{postgresId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "postgresId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve Postgres instance"
  },
  "update-postgres": {
    "accessPath": [
      "updatePostgres"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "passwordEncryption",
      "name",
      "plan",
      "diskSizeGB",
      "enableDiskAutoscaling",
      "connectionPool",
      "enableHighAvailability",
      "datadogAPIKey",
      "datadogSite",
      "ipAllowList",
      "readReplicas"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/postgres/{postgresId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "postgresId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Postgres instance"
  },
  "delete-postgres": {
    "accessPath": [
      "deletePostgres"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/postgres/{postgresId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "postgresId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Postgres instance"
  },
  "retrieve-postgres-connection-info": {
    "accessPath": [
      "retrievePostgresConnectionInfo"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/postgres/{postgresId}/connection-info",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "postgresId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve Postgres connection info"
  },
  "retrieve-postgres-recovery-info": {
    "accessPath": [
      "retrievePostgresRecoveryInfo"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/postgres/{postgresId}/recovery",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "postgresId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve point-in-time recovery status"
  },
  "recover-postgres": {
    "accessPath": [
      "recoverPostgres"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "restoreName",
      "restoreTime",
      "datadogApiKey",
      "datadogSite",
      "plan",
      "environmentId"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/postgres/{postgresId}/recovery",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "postgresId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Trigger point-in-time recovery"
  },
  "suspend-postgres": {
    "accessPath": [
      "suspendPostgres"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/postgres/{postgresId}/suspend",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "postgresId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Suspend Postgres instance"
  },
  "resume-postgres": {
    "accessPath": [
      "resumePostgres"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/postgres/{postgresId}/resume",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "postgresId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Resume Postgres instance"
  },
  "restart-postgres": {
    "accessPath": [
      "restartPostgres"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/postgres/{postgresId}/restart",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "postgresId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Restart Postgres instance"
  },
  "failover-postgres": {
    "accessPath": [
      "failoverPostgres"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/postgres/{postgresId}/failover",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "postgresId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Failover Postgres instance"
  },
  "list-postgres-export": {
    "accessPath": [
      "listPostgresExport"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/postgres/{postgresId}/export",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "postgresId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Postgres exports"
  },
  "create-postgres-export": {
    "accessPath": [
      "createPostgresExport"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/postgres/{postgresId}/export",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "postgresId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Postgres export"
  },
  "list-postgres-users": {
    "accessPath": [
      "listPostgresUsers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/postgres/{postgresId}/credentials",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "postgresId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List PostgreSQL Users"
  },
  "create-postgres-user": {
    "accessPath": [
      "createPostgresUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "username"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/postgres/{postgresId}/credentials",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "postgresId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create PostgreSQL User"
  },
  "delete-postgres-user": {
    "accessPath": [
      "deletePostgresUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/postgres/{postgresId}/credentials/{username}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "postgresId",
      "username"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete PostgreSQL User"
  },
  "list-postgres-processes": {
    "accessPath": [
      "listPostgresProcesses"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/postgres/{postgresId}/query/processes",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "postgresId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List live queries"
  },
  "list-postgres-top-queries": {
    "accessPath": [
      "listPostgresTopQueries"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/postgres/{postgresId}/query/top-queries",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "postgresId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List top queries"
  },
  "list-postgres-sizes": {
    "accessPath": [
      "listPostgresSizes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/postgres/{postgresId}/query/sizes",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "postgresId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List database, table, and index sizes"
  },
  "list-postgres-table-scans": {
    "accessPath": [
      "listPostgresTableScans"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/postgres/{postgresId}/query/table-scans",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "postgresId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List table scans"
  },
  "list-projects": {
    "accessPath": [
      "listProjects"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/projects",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "name",
      "createdBefore",
      "createdAfter",
      "updatedBefore",
      "updatedAfter",
      "ownerId",
      "cursor",
      "limit"
    ],
    "encodings": {
      "query:name": {
        "explode": false
      },
      "query:ownerId": {
        "explode": false
      }
    },
    "description": "List projects",
    "parameterDescriptions": {
      "name": "Filter by name",
      "createdBefore": "Filter for resources created before a certain time (specified as an ISO 8601 timestamp)",
      "createdAfter": "Filter for resources created after a certain time (specified as an ISO 8601 timestamp)",
      "updatedBefore": "Filter for resources updated before a certain time (specified as an ISO 8601 timestamp)",
      "updatedAfter": "Filter for resources updated after a certain time (specified as an ISO 8601 timestamp)",
      "ownerId": "The ID of the workspaces to return resources for",
      "cursor": "The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination).",
      "limit": "The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination)."
    }
  },
  "create-project": {
    "accessPath": [
      "createProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "ownerId",
      "environments"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/projects",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create project"
  },
  "retrieve-project": {
    "accessPath": [
      "retrieveProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/projects/{projectId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "projectId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve Project"
  },
  "update-project": {
    "accessPath": [
      "updateProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/projects/{projectId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "projectId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update project"
  },
  "delete-project": {
    "accessPath": [
      "deleteProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/projects/{projectId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "projectId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete project"
  },
  "list-environments": {
    "accessPath": [
      "listEnvironments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/environments",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "name",
      "projectId",
      "createdBefore",
      "createdAfter",
      "updatedBefore",
      "updatedAfter",
      "ownerId",
      "environmentId",
      "cursor",
      "limit"
    ],
    "encodings": {
      "query:name": {
        "explode": false
      },
      "query:projectId": {
        "explode": false
      },
      "query:ownerId": {
        "explode": false
      },
      "query:environmentId": {
        "explode": false
      }
    },
    "description": "List environments",
    "parameterDescriptions": {
      "name": "Filter by name",
      "projectId": "Filter for resources that belong to a project",
      "createdBefore": "Filter for resources created before a certain time (specified as an ISO 8601 timestamp)",
      "createdAfter": "Filter for resources created after a certain time (specified as an ISO 8601 timestamp)",
      "updatedBefore": "Filter for resources updated before a certain time (specified as an ISO 8601 timestamp)",
      "updatedAfter": "Filter for resources updated after a certain time (specified as an ISO 8601 timestamp)",
      "ownerId": "The ID of the workspaces to return resources for",
      "environmentId": "Filter for resources that belong to an environment",
      "cursor": "The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination).",
      "limit": "The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination)."
    }
  },
  "create-environment": {
    "accessPath": [
      "createEnvironment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "projectId",
      "protectedStatus",
      "networkIsolationEnabled",
      "ipAllowList"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/environments",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create environment"
  },
  "retrieve-environment": {
    "accessPath": [
      "retrieveEnvironment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/environments/{environmentId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "environmentId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve environment"
  },
  "update-environment": {
    "accessPath": [
      "updateEnvironment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "networkIsolationEnabled",
      "protectedStatus",
      "ipAllowList"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/environments/{environmentId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "environmentId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update environment"
  },
  "delete-environment": {
    "accessPath": [
      "deleteEnvironment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/environments/{environmentId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "environmentId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete environment"
  },
  "add-resources-to-environment": {
    "accessPath": [
      "addResourcesToEnvironment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "resourceIds"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/environments/{environmentId}/resources",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "environmentId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add resources to environment"
  },
  "remove-resources-from-environment": {
    "accessPath": [
      "removeResourcesFromEnvironment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/environments/{environmentId}/resources",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "environmentId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "resourceIds"
    ],
    "description": "Remove resources from environment"
  },
  "list-env-groups": {
    "accessPath": [
      "listEnvGroups"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/env-groups",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "name",
      "createdBefore",
      "createdAfter",
      "updatedBefore",
      "updatedAfter",
      "ownerId",
      "environmentId",
      "cursor",
      "limit"
    ],
    "encodings": {
      "query:name": {
        "explode": false
      },
      "query:ownerId": {
        "explode": false
      },
      "query:environmentId": {
        "explode": false
      }
    },
    "description": "List environment groups",
    "parameterDescriptions": {
      "name": "Filter by name",
      "createdBefore": "Filter for resources created before a certain time (specified as an ISO 8601 timestamp)",
      "createdAfter": "Filter for resources created after a certain time (specified as an ISO 8601 timestamp)",
      "updatedBefore": "Filter for resources updated before a certain time (specified as an ISO 8601 timestamp)",
      "updatedAfter": "Filter for resources updated after a certain time (specified as an ISO 8601 timestamp)",
      "ownerId": "The ID of the workspaces to return resources for",
      "environmentId": "Filter for resources that belong to an environment",
      "cursor": "The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination).",
      "limit": "The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination)."
    }
  },
  "create-env-group": {
    "accessPath": [
      "createEnvGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "ownerId",
      "envVars",
      "secretFiles",
      "serviceIds",
      "environmentId"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/env-groups",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create environment group"
  },
  "retrieve-env-group": {
    "accessPath": [
      "retrieveEnvGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/env-groups/{envGroupId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "envGroupId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve environment group",
    "parameterDescriptions": {
      "envGroupId": "Filter for resources that belong to an environment group"
    }
  },
  "update-env-group": {
    "accessPath": [
      "updateEnvGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/env-groups/{envGroupId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "envGroupId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update environment group"
  },
  "delete-env-group": {
    "accessPath": [
      "deleteEnvGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/env-groups/{envGroupId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "envGroupId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete environment group"
  },
  "link-service-to-env-group": {
    "accessPath": [
      "linkServiceToEnvGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/env-groups/{envGroupId}/services/{serviceId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "envGroupId",
      "serviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Link service",
    "parameterDescriptions": {
      "envGroupId": "Filter for resources that belong to an environment group",
      "serviceId": "The ID of the service"
    }
  },
  "unlink-service-from-env-group": {
    "accessPath": [
      "unlinkServiceFromEnvGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/env-groups/{envGroupId}/services/{serviceId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "envGroupId",
      "serviceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Unlink service"
  },
  "retrieve-env-group-env-var": {
    "accessPath": [
      "retrieveEnvGroupEnvVar"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/env-groups/{envGroupId}/env-vars/{envVarKey}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "envGroupId",
      "envVarKey"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve environment variable",
    "parameterDescriptions": {
      "envGroupId": "Filter for resources that belong to an environment group",
      "envVarKey": "The name of the environment variable"
    }
  },
  "update-env-group-env-var": {
    "accessPath": [
      "updateEnvGroupEnvVar"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/env-groups/{envGroupId}/env-vars/{envVarKey}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "envGroupId",
      "envVarKey"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add or update environment variable",
    "parameterDescriptions": {
      "envGroupId": "Filter for resources that belong to an environment group",
      "envVarKey": "The name of the environment variable"
    }
  },
  "delete-env-group-env-var": {
    "accessPath": [
      "deleteEnvGroupEnvVar"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/env-groups/{envGroupId}/env-vars/{envVarKey}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "envGroupId",
      "envVarKey"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove environment variable",
    "parameterDescriptions": {
      "envVarKey": "The name of the environment variable"
    }
  },
  "retrieve-env-group-secret-file": {
    "accessPath": [
      "retrieveEnvGroupSecretFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/env-groups/{envGroupId}/secret-files/{envVarKey}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "envGroupId",
      "envVarKey"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve secret file",
    "parameterDescriptions": {
      "envGroupId": "Filter for resources that belong to an environment group",
      "envVarKey": "The name of the secret file"
    }
  },
  "update-env-group-secret-file": {
    "accessPath": [
      "updateEnvGroupSecretFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "content"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/env-groups/{envGroupId}/secret-files/{envVarKey}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "envGroupId",
      "envVarKey"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add or update secret file"
  },
  "delete-env-group-secret-file": {
    "accessPath": [
      "deleteEnvGroupSecretFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/env-groups/{envGroupId}/secret-files/{envVarKey}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "envGroupId",
      "envVarKey"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove secret file",
    "parameterDescriptions": {
      "envGroupId": "Filter for resources that belong to an environment group",
      "envVarKey": "The name of the secret file"
    }
  },
  "list-webhooks": {
    "accessPath": [
      "listWebhooks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/webhooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "limit",
      "ownerId"
    ],
    "encodings": {
      "query:ownerId": {
        "explode": false
      }
    },
    "description": "List webhooks",
    "parameterDescriptions": {
      "cursor": "The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination).",
      "limit": "The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination).",
      "ownerId": "The ID of the workspaces to return resources for"
    }
  },
  "create-webhook": {
    "accessPath": [
      "createWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "ownerId",
      "url",
      "name",
      "enabled",
      "eventFilter"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/webhooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a webhook"
  },
  "retrieve-webhook": {
    "accessPath": [
      "retrieveWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/webhooks/{webhookId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webhookId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a webhook",
    "parameterDescriptions": {
      "webhookId": "Unique identifier for the webhook"
    }
  },
  "update-webhook": {
    "accessPath": [
      "updateWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "url",
      "enabled",
      "eventFilter"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/webhooks/{webhookId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webhookId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a webhook",
    "parameterDescriptions": {
      "webhookId": "Unique identifier for the webhook"
    }
  },
  "delete-webhook": {
    "accessPath": [
      "deleteWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/webhooks/{webhookId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webhookId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a webhook",
    "parameterDescriptions": {
      "webhookId": "Unique identifier for the webhook"
    }
  },
  "list-webhook-events": {
    "accessPath": [
      "listWebhookEvents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/webhooks/{webhookId}/events",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webhookId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "sentBefore",
      "sentAfter",
      "limit",
      "cursor"
    ],
    "description": "List webhook events",
    "parameterDescriptions": {
      "webhookId": "Unique identifier for the webhook",
      "sentBefore": "Filter events sent before this time (specified as an ISO 8601 timestamp)",
      "sentAfter": "Filter for resources sent after a certain time (specified as an ISO 8601 timestamp)",
      "limit": "The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination).",
      "cursor": "The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination)."
    }
  }
} satisfies ToolRuntimeMetadataMap;
