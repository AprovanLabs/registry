import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "getAccessRequests": {
    "accessPath": [
      "getAccessRequests"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/access_requests",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "target",
      "user",
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get access requests",
    "parameterDescriptions": {
      "target": "Globally unique identifier for the target object.",
      "user": "A string identifying a user. This can either be the string \"me\", an email, or the gid of a user.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "createAccessRequest": {
    "accessPath": [
      "createAccessRequest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/access_requests",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an access request"
  },
  "approveAccessRequest": {
    "accessPath": [
      "approveAccessRequest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/access_requests/{access_request_gid}/approve",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "access_request_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Approve an access request",
    "parameterDescriptions": {
      "access_request_gid": "Globally unique identifier for the access request."
    }
  },
  "rejectAccessRequest": {
    "accessPath": [
      "rejectAccessRequest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/access_requests/{access_request_gid}/reject",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "access_request_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Reject an access request",
    "parameterDescriptions": {
      "access_request_gid": "Globally unique identifier for the access request."
    }
  },
  "getAgentsForWorkspace": {
    "accessPath": [
      "getAgentsForWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/workspaces/{workspace_gid}/agents",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a list of agents in a workspace",
    "parameterDescriptions": {
      "workspace_gid": "Globally unique identifier for the workspace or organization.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getAgent": {
    "accessPath": [
      "getAgent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/agents/{agent_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "agent_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get an agent",
    "parameterDescriptions": {
      "agent_gid": "Globally unique identifier for the agent.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getAllocation": {
    "accessPath": [
      "getAllocation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/allocations/{allocation_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "allocation_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get an allocation",
    "parameterDescriptions": {
      "allocation_gid": "Globally unique identifier for the allocation.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "updateAllocation": {
    "accessPath": [
      "updateAllocation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/1.0/allocations/{allocation_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "allocation_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Update an allocation",
    "parameterDescriptions": {
      "allocation_gid": "Globally unique identifier for the allocation.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "deleteAllocation": {
    "accessPath": [
      "deleteAllocation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/1.0/allocations/{allocation_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "allocation_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Delete an allocation",
    "parameterDescriptions": {
      "allocation_gid": "Globally unique identifier for the allocation.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "getAllocations": {
    "accessPath": [
      "getAllocations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/allocations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "parent",
      "assignee",
      "workspace",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get multiple allocations",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "parent": "Globally unique identifier for the project to filter allocations by.",
      "assignee": "Globally unique identifier for the user or placeholder the allocation is assigned to.",
      "workspace": "Globally unique identifier for the workspace.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "createAllocation": {
    "accessPath": [
      "createAllocation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/allocations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Create an allocation",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getAttachment": {
    "accessPath": [
      "getAttachment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/attachments/{attachment_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "attachment_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get an attachment",
    "parameterDescriptions": {
      "attachment_gid": "Globally unique identifier for the attachment.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "deleteAttachment": {
    "accessPath": [
      "deleteAttachment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/1.0/attachments/{attachment_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "attachment_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Delete an attachment",
    "parameterDescriptions": {
      "attachment_gid": "Globally unique identifier for the attachment.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "getAttachmentsForObject": {
    "accessPath": [
      "getAttachmentsForObject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/attachments",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "parent",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get attachments from an object",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "parent": "Globally unique identifier for object to fetch statuses from. Must be a GID for a `project`, `project_brief`, or `task`.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "createAttachmentForObject": {
    "accessPath": [
      "createAttachmentForObject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "resource_subtype",
      "file",
      "parent",
      "url",
      "name",
      "connect_to_app"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/attachments",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Upload an attachment",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getAuditLogEvents": {
    "accessPath": [
      "getAuditLogEvents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/workspaces/{workspace_gid}/audit_log_events",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "start_at",
      "end_at",
      "event_type",
      "actor_type",
      "actor_gid",
      "resource_gid",
      "limit",
      "offset"
    ],
    "description": "Get audit log events",
    "parameterDescriptions": {
      "workspace_gid": "Globally unique identifier for the workspace or organization.",
      "start_at": "Filter to events created after this time (inclusive).",
      "end_at": "Filter to events created before this time (exclusive).",
      "event_type": "Filter to events of this type.\nRefer to the [supported audit log events](/docs/audit-log-events#supported-audit-log-events) for a full list of values.",
      "actor_type": "Filter to events with an actor of this type.\nThis only needs to be included if querying for actor types without an ID. If `actor_gid` is included, this should be excluded.",
      "actor_gid": "Filter to events triggered by the actor with this ID.",
      "resource_gid": "Filter to events with this resource ID.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*"
    }
  },
  "createBatchRequest": {
    "accessPath": [
      "createBatchRequest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/batch",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Submit parallel requests",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getBudgets": {
    "accessPath": [
      "getBudgets"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/budgets",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "parent"
    ],
    "description": "Get all budgets",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "parent": "Globally unique identifier for the budget's parent object. This currently can only be a `project`."
    }
  },
  "createBudget": {
    "accessPath": [
      "createBudget"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/budgets",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Create a budget",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "getBudget": {
    "accessPath": [
      "getBudget"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/budgets/{budget_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "budget_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a budget",
    "parameterDescriptions": {
      "budget_gid": "Globally unique identifier for the budget.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "updateBudget": {
    "accessPath": [
      "updateBudget"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/1.0/budgets/{budget_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "budget_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Update a budget",
    "parameterDescriptions": {
      "budget_gid": "Globally unique identifier for the budget.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "deleteBudget": {
    "accessPath": [
      "deleteBudget"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/1.0/budgets/{budget_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "budget_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Delete a budget",
    "parameterDescriptions": {
      "budget_gid": "Globally unique identifier for the budget.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "getCustomFieldSettingsForProject": {
    "accessPath": [
      "getCustomFieldSettingsForProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/projects/{project_gid}/custom_field_settings",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a project's custom fields",
    "parameterDescriptions": {
      "project_gid": "Globally unique identifier for the project.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getCustomFieldSettingsForPortfolio": {
    "accessPath": [
      "getCustomFieldSettingsForPortfolio"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/portfolios/{portfolio_gid}/custom_field_settings",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "portfolio_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a portfolio's custom fields",
    "parameterDescriptions": {
      "portfolio_gid": "Globally unique identifier for the portfolio.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getCustomFieldSettingsForGoal": {
    "accessPath": [
      "getCustomFieldSettingsForGoal"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/goals/{goal_gid}/custom_field_settings",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "goal_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a goal's custom fields",
    "parameterDescriptions": {
      "goal_gid": "Globally unique identifier for the goal.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getCustomFieldSettingsForTeam": {
    "accessPath": [
      "getCustomFieldSettingsForTeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/teams/{team_gid}/custom_field_settings",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a team's custom fields",
    "parameterDescriptions": {
      "team_gid": "Globally unique identifier for the team.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "createCustomField": {
    "accessPath": [
      "createCustomField"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/custom_fields",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Create a custom field",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getCustomField": {
    "accessPath": [
      "getCustomField"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/custom_fields/{custom_field_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "custom_field_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a custom field",
    "parameterDescriptions": {
      "custom_field_gid": "Globally unique identifier for the custom field.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "updateCustomField": {
    "accessPath": [
      "updateCustomField"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/1.0/custom_fields/{custom_field_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "custom_field_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Update a custom field",
    "parameterDescriptions": {
      "custom_field_gid": "Globally unique identifier for the custom field.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "deleteCustomField": {
    "accessPath": [
      "deleteCustomField"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/1.0/custom_fields/{custom_field_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "custom_field_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Delete a custom field",
    "parameterDescriptions": {
      "custom_field_gid": "Globally unique identifier for the custom field.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "getCustomFieldsForWorkspace": {
    "accessPath": [
      "getCustomFieldsForWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/workspaces/{workspace_gid}/custom_fields",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a workspace's custom fields",
    "parameterDescriptions": {
      "workspace_gid": "Globally unique identifier for the workspace or organization.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "createEnumOptionForCustomField": {
    "accessPath": [
      "createEnumOptionForCustomField"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/custom_fields/{custom_field_gid}/enum_options",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "custom_field_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Create an enum option",
    "parameterDescriptions": {
      "custom_field_gid": "Globally unique identifier for the custom field.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "insertEnumOptionForCustomField": {
    "accessPath": [
      "insertEnumOptionForCustomField"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/custom_fields/{custom_field_gid}/enum_options/insert",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "custom_field_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Reorder a custom field's enum",
    "parameterDescriptions": {
      "custom_field_gid": "Globally unique identifier for the custom field.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "updateEnumOption": {
    "accessPath": [
      "updateEnumOption"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/1.0/enum_options/{enum_option_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "enum_option_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Update an enum option",
    "parameterDescriptions": {
      "enum_option_gid": "Globally unique identifier for the enum option.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getCustomTypes": {
    "accessPath": [
      "getCustomTypes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/custom_types",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "project",
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get all custom types associated with an object",
    "parameterDescriptions": {
      "project": "Globally unique identifier for the project, which is used as a filter when retrieving all custom types.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getCustomType": {
    "accessPath": [
      "getCustomType"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/custom_types/{custom_type_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "custom_type_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a custom type",
    "parameterDescriptions": {
      "custom_type_gid": "Globally unique identifier for the custom type.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getEvents": {
    "accessPath": [
      "getEvents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/events",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "resource",
      "sync",
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get events on a resource",
    "parameterDescriptions": {
      "resource": "A resource ID to subscribe to. The resource can be a task, project, or goal.",
      "sync": "A sync token received from the last request, or none on first sync. Events will be returned from the point in time that the sync token was generated.\n*Note: On your first request, omit the sync token. The response will be the same as for an expired sync token, and will include a new valid sync token.If the sync token is too old (which may happen from time to time) the API will return a `412 Precondition Failed` error, and include a fresh sync token in the response.*",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "createGraphExport": {
    "accessPath": [
      "createGraphExport"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/exports/graph",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Initiate a graph export"
  },
  "createResourceExport": {
    "accessPath": [
      "createResourceExport"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/exports/resource",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Initiate a resource export"
  },
  "getGoalRelationship": {
    "accessPath": [
      "getGoalRelationship"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/goal_relationships/{goal_relationship_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "goal_relationship_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a goal relationship",
    "parameterDescriptions": {
      "goal_relationship_gid": "Globally unique identifier for the goal relationship.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "updateGoalRelationship": {
    "accessPath": [
      "updateGoalRelationship"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/1.0/goal_relationships/{goal_relationship_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "goal_relationship_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Update a goal relationship",
    "parameterDescriptions": {
      "goal_relationship_gid": "Globally unique identifier for the goal relationship.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getGoalRelationships": {
    "accessPath": [
      "getGoalRelationships"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/goal_relationships",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "supported_goal",
      "resource_subtype",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get goal relationships",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "supported_goal": "Globally unique identifier for the supported goal in the goal relationship.",
      "resource_subtype": "If provided, filter to goal relationships with a given resource_subtype.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "addSupportingRelationship": {
    "accessPath": [
      "addSupportingRelationship"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/goals/{goal_gid}/addSupportingRelationship",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "goal_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Add a supporting goal relationship",
    "parameterDescriptions": {
      "goal_gid": "Globally unique identifier for the goal.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "removeSupportingRelationship": {
    "accessPath": [
      "removeSupportingRelationship"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/goals/{goal_gid}/removeSupportingRelationship",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "goal_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Removes a supporting goal relationship",
    "parameterDescriptions": {
      "goal_gid": "Globally unique identifier for the goal.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "getGoal": {
    "accessPath": [
      "getGoal"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/goals/{goal_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "goal_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a goal",
    "parameterDescriptions": {
      "goal_gid": "Globally unique identifier for the goal.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "updateGoal": {
    "accessPath": [
      "updateGoal"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/1.0/goals/{goal_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "goal_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Update a goal",
    "parameterDescriptions": {
      "goal_gid": "Globally unique identifier for the goal.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "deleteGoal": {
    "accessPath": [
      "deleteGoal"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/1.0/goals/{goal_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "goal_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Delete a goal",
    "parameterDescriptions": {
      "goal_gid": "Globally unique identifier for the goal.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "getGoals": {
    "accessPath": [
      "getGoals"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/goals",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "portfolio",
      "project",
      "task",
      "is_workspace_level",
      "team",
      "workspace",
      "time_periods",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get goals",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "portfolio": "Globally unique identifier for supporting portfolio.",
      "project": "Globally unique identifier for supporting project.",
      "task": "Globally unique identifier for supporting task.",
      "is_workspace_level": "Filter to goals with is_workspace_level set to query value. Must be used with the workspace parameter.",
      "team": "Globally unique identifier for the team.",
      "workspace": "Globally unique identifier for the workspace.",
      "time_periods": "Globally unique identifiers for the time periods.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "createGoal": {
    "accessPath": [
      "createGoal"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/goals",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Create a goal",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "createGoalMetric": {
    "accessPath": [
      "createGoalMetric"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/goals/{goal_gid}/setMetric",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "goal_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Create a goal metric",
    "parameterDescriptions": {
      "goal_gid": "Globally unique identifier for the goal.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "updateGoalMetric": {
    "accessPath": [
      "updateGoalMetric"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/goals/{goal_gid}/setMetricCurrentValue",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "goal_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Update a goal metric",
    "parameterDescriptions": {
      "goal_gid": "Globally unique identifier for the goal.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "addFollowers": {
    "accessPath": [
      "addFollowers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/goals/{goal_gid}/addFollowers",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "goal_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Add a collaborator to a goal",
    "parameterDescriptions": {
      "goal_gid": "Globally unique identifier for the goal.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "removeFollowers": {
    "accessPath": [
      "removeFollowers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/goals/{goal_gid}/removeFollowers",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "goal_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Remove a collaborator from a goal",
    "parameterDescriptions": {
      "goal_gid": "Globally unique identifier for the goal.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getParentGoalsForGoal": {
    "accessPath": [
      "getParentGoalsForGoal"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/goals/{goal_gid}/parentGoals",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "goal_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get parent goals from a goal",
    "parameterDescriptions": {
      "goal_gid": "Globally unique identifier for the goal.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "addCustomFieldSettingForGoal": {
    "accessPath": [
      "addCustomFieldSettingForGoal"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/goals/{goal_gid}/addCustomFieldSetting",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "goal_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Add a custom field to a goal",
    "parameterDescriptions": {
      "goal_gid": "Globally unique identifier for the goal.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "removeCustomFieldSettingForGoal": {
    "accessPath": [
      "removeCustomFieldSettingForGoal"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/goals/{goal_gid}/removeCustomFieldSetting",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "goal_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Remove a custom field from a goal",
    "parameterDescriptions": {
      "goal_gid": "Globally unique identifier for the goal.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "getJob": {
    "accessPath": [
      "getJob"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/jobs/{job_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "job_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a job by id",
    "parameterDescriptions": {
      "job_gid": "Globally unique identifier for the job.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getMemberships": {
    "accessPath": [
      "getMemberships"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/memberships",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "parent",
      "member",
      "resource_subtype",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get multiple memberships",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "parent": "Globally unique identifier for `goal`, `project`, `portfolio`, `custom_type`, or `custom_field`. This parameter is optional when `resource_subtype` is provided along with `member` of type `team`.",
      "member": "Globally unique identifier for `team` or `user`. When used with `resource_subtype` and without `parent`, `member` must be of type `team`. For user-type memberships `parent` parameter is required to disambiguate the workspace from which memberships should be retrieved.",
      "resource_subtype": "The type of membership to return. Required when `parent` is absent. Currently supported value is `project_membership` (when `member` is a team GID, returns all project memberships for that team).",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "createMembership": {
    "accessPath": [
      "createMembership"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/memberships",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Create a membership",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "getMembership": {
    "accessPath": [
      "getMembership"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/memberships/{membership_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "membership_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Get a membership",
    "parameterDescriptions": {
      "membership_gid": "Globally unique identifier for the membership.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "updateMembership": {
    "accessPath": [
      "updateMembership"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/1.0/memberships/{membership_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "membership_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Update a membership",
    "parameterDescriptions": {
      "membership_gid": "Globally unique identifier for the membership.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "deleteMembership": {
    "accessPath": [
      "deleteMembership"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/1.0/memberships/{membership_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "membership_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Delete a membership",
    "parameterDescriptions": {
      "membership_gid": "Globally unique identifier for the membership.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "getOooEntry": {
    "accessPath": [
      "getOooEntry"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/ooo_entries/{ooo_entry_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ooo_entry_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get an OOO entry",
    "parameterDescriptions": {
      "ooo_entry_gid": "Globally unique identifier for the OOO entry.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "updateOooEntry": {
    "accessPath": [
      "updateOooEntry"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/1.0/ooo_entries/{ooo_entry_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ooo_entry_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Update an OOO entry",
    "parameterDescriptions": {
      "ooo_entry_gid": "Globally unique identifier for the OOO entry.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "deleteOooEntry": {
    "accessPath": [
      "deleteOooEntry"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/1.0/ooo_entries/{ooo_entry_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ooo_entry_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Delete an OOO entry",
    "parameterDescriptions": {
      "ooo_entry_gid": "Globally unique identifier for the OOO entry.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "getOooEntries": {
    "accessPath": [
      "getOooEntries"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/ooo_entries",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "user",
      "workspace",
      "limit",
      "offset",
      "start_date",
      "end_date",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get OOO entries for a user",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "user": "Globally unique identifier for the user to filter OOO entries by.",
      "workspace": "Globally unique identifier for the workspace.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "start_date": "An ISO 8601 date string. Filters to OOO entries that overlap with or end after this date.",
      "end_date": "An ISO 8601 date string. Filters to OOO entries that overlap with or start before this date.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "createOooEntry": {
    "accessPath": [
      "createOooEntry"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/ooo_entries",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Create an OOO entry",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "createOrganizationExport": {
    "accessPath": [
      "createOrganizationExport"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/organization_exports",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Create an organization export request",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getOrganizationExport": {
    "accessPath": [
      "getOrganizationExport"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/organization_exports/{organization_export_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "organization_export_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get details on an org export request",
    "parameterDescriptions": {
      "organization_export_gid": "Globally unique identifier for the organization export.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getPortfolioMemberships": {
    "accessPath": [
      "getPortfolioMemberships"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/portfolio_memberships",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "portfolio",
      "workspace",
      "user",
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get multiple portfolio memberships",
    "parameterDescriptions": {
      "portfolio": "The portfolio to filter results on.",
      "workspace": "The workspace to filter results on.",
      "user": "A string identifying a user. This can either be the string \"me\", an email, or the gid of a user.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getPortfolioMembership": {
    "accessPath": [
      "getPortfolioMembership"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/portfolio_memberships/{portfolio_membership_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "portfolio_membership_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a portfolio membership",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getPortfolioMembershipsForPortfolio": {
    "accessPath": [
      "getPortfolioMembershipsForPortfolio"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/portfolios/{portfolio_gid}/portfolio_memberships",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "portfolio_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "user",
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get memberships from a portfolio",
    "parameterDescriptions": {
      "portfolio_gid": "Globally unique identifier for the portfolio.",
      "user": "A string identifying a user. This can either be the string \"me\", an email, or the gid of a user.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getPortfolios": {
    "accessPath": [
      "getPortfolios"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/portfolios",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "workspace",
      "owner",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get multiple portfolios",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "workspace": "The workspace or organization to filter portfolios on.",
      "owner": "The user who owns the portfolio. Currently, API users can only get a list of portfolios that they themselves own, unless the request is made from a Service Account. In the case of a Service Account, if this parameter is specified, then all portfolios owned by this parameter are returned. Otherwise, all portfolios across the workspace are returned.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "createPortfolio": {
    "accessPath": [
      "createPortfolio"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/portfolios",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Create a portfolio",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getPortfolio": {
    "accessPath": [
      "getPortfolio"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/portfolios/{portfolio_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "portfolio_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a portfolio",
    "parameterDescriptions": {
      "portfolio_gid": "Globally unique identifier for the portfolio.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "updatePortfolio": {
    "accessPath": [
      "updatePortfolio"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/1.0/portfolios/{portfolio_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "portfolio_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Update a portfolio",
    "parameterDescriptions": {
      "portfolio_gid": "Globally unique identifier for the portfolio.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "deletePortfolio": {
    "accessPath": [
      "deletePortfolio"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/1.0/portfolios/{portfolio_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "portfolio_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Delete a portfolio",
    "parameterDescriptions": {
      "portfolio_gid": "Globally unique identifier for the portfolio.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "getItemsForPortfolio": {
    "accessPath": [
      "getItemsForPortfolio"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/portfolios/{portfolio_gid}/items",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "portfolio_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get portfolio items",
    "parameterDescriptions": {
      "portfolio_gid": "Globally unique identifier for the portfolio.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "addItemForPortfolio": {
    "accessPath": [
      "addItemForPortfolio"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/portfolios/{portfolio_gid}/addItem",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "portfolio_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Add a portfolio item",
    "parameterDescriptions": {
      "portfolio_gid": "Globally unique identifier for the portfolio.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "removeItemForPortfolio": {
    "accessPath": [
      "removeItemForPortfolio"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/portfolios/{portfolio_gid}/removeItem",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "portfolio_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Remove a portfolio item",
    "parameterDescriptions": {
      "portfolio_gid": "Globally unique identifier for the portfolio.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "addCustomFieldSettingForPortfolio": {
    "accessPath": [
      "addCustomFieldSettingForPortfolio"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/portfolios/{portfolio_gid}/addCustomFieldSetting",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "portfolio_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Add a custom field to a portfolio",
    "parameterDescriptions": {
      "portfolio_gid": "Globally unique identifier for the portfolio.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "removeCustomFieldSettingForPortfolio": {
    "accessPath": [
      "removeCustomFieldSettingForPortfolio"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/portfolios/{portfolio_gid}/removeCustomFieldSetting",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "portfolio_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Remove a custom field from a portfolio",
    "parameterDescriptions": {
      "portfolio_gid": "Globally unique identifier for the portfolio.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "addMembersForPortfolio": {
    "accessPath": [
      "addMembersForPortfolio"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/portfolios/{portfolio_gid}/addMembers",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "portfolio_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Add users to a portfolio",
    "parameterDescriptions": {
      "portfolio_gid": "Globally unique identifier for the portfolio.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "removeMembersForPortfolio": {
    "accessPath": [
      "removeMembersForPortfolio"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/portfolios/{portfolio_gid}/removeMembers",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "portfolio_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Remove users from a portfolio",
    "parameterDescriptions": {
      "portfolio_gid": "Globally unique identifier for the portfolio.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "duplicatePortfolio": {
    "accessPath": [
      "duplicatePortfolio"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/portfolios/{portfolio_gid}/duplicate",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "portfolio_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Duplicate a portfolio",
    "parameterDescriptions": {
      "portfolio_gid": "Globally unique identifier for the portfolio.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getProjectBrief": {
    "accessPath": [
      "getProjectBrief"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/project_briefs/{project_brief_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_brief_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a project brief",
    "parameterDescriptions": {
      "project_brief_gid": "Globally unique identifier for the project brief.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "updateProjectBrief": {
    "accessPath": [
      "updateProjectBrief"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/1.0/project_briefs/{project_brief_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_brief_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Update a project brief",
    "parameterDescriptions": {
      "project_brief_gid": "Globally unique identifier for the project brief.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "deleteProjectBrief": {
    "accessPath": [
      "deleteProjectBrief"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/1.0/project_briefs/{project_brief_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_brief_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Delete a project brief",
    "parameterDescriptions": {
      "project_brief_gid": "Globally unique identifier for the project brief.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "createProjectBrief": {
    "accessPath": [
      "createProjectBrief"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/projects/{project_gid}/project_briefs",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Create a project brief",
    "parameterDescriptions": {
      "project_gid": "Globally unique identifier for the project.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getProjectMembership": {
    "accessPath": [
      "getProjectMembership"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/project_memberships/{project_membership_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_membership_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a project membership",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getProjectMembershipsForProject": {
    "accessPath": [
      "getProjectMembershipsForProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/projects/{project_gid}/project_memberships",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "user",
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get memberships from a project",
    "parameterDescriptions": {
      "project_gid": "Globally unique identifier for the project.",
      "user": "A string identifying a user. This can either be the string \"me\", an email, or the gid of a user.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getProjectPortfolioSetting": {
    "accessPath": [
      "getProjectPortfolioSetting"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/project_portfolio_settings/{project_portfolio_setting_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_portfolio_setting_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a project portfolio setting",
    "parameterDescriptions": {
      "project_portfolio_setting_gid": "Globally unique identifier for the project portfolio setting.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "updateProjectPortfolioSetting": {
    "accessPath": [
      "updateProjectPortfolioSetting"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/1.0/project_portfolio_settings/{project_portfolio_setting_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_portfolio_setting_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Update a project portfolio setting",
    "parameterDescriptions": {
      "project_portfolio_setting_gid": "Globally unique identifier for the project portfolio setting.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getProjectPortfolioSettingsForProject": {
    "accessPath": [
      "getProjectPortfolioSettingsForProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/projects/{project_gid}/project_portfolio_settings",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get project portfolio settings for a project",
    "parameterDescriptions": {
      "project_gid": "Globally unique identifier for the project.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getProjectPortfolioSettingsForPortfolio": {
    "accessPath": [
      "getProjectPortfolioSettingsForPortfolio"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/portfolios/{portfolio_gid}/project_portfolio_settings",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "portfolio_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get project portfolio settings for a portfolio",
    "parameterDescriptions": {
      "portfolio_gid": "Globally unique identifier for the portfolio.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getProjectStatus": {
    "accessPath": [
      "getProjectStatus"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/project_statuses/{project_status_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_status_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a project status",
    "parameterDescriptions": {
      "project_status_gid": "The project status update to get.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "deleteProjectStatus": {
    "accessPath": [
      "deleteProjectStatus"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/1.0/project_statuses/{project_status_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_status_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Delete a project status",
    "parameterDescriptions": {
      "project_status_gid": "The project status update to get.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "getProjectStatusesForProject": {
    "accessPath": [
      "getProjectStatusesForProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/projects/{project_gid}/project_statuses",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get statuses from a project",
    "parameterDescriptions": {
      "project_gid": "Globally unique identifier for the project.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "createProjectStatusForProject": {
    "accessPath": [
      "createProjectStatusForProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/projects/{project_gid}/project_statuses",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Create a project status",
    "parameterDescriptions": {
      "project_gid": "Globally unique identifier for the project.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getProjectTemplate": {
    "accessPath": [
      "getProjectTemplate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/project_templates/{project_template_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_template_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a project template",
    "parameterDescriptions": {
      "project_template_gid": "Globally unique identifier for the project template.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "deleteProjectTemplate": {
    "accessPath": [
      "deleteProjectTemplate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/1.0/project_templates/{project_template_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_template_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Delete a project template",
    "parameterDescriptions": {
      "project_template_gid": "Globally unique identifier for the project template.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "getProjectTemplates": {
    "accessPath": [
      "getProjectTemplates"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/project_templates",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "workspace",
      "team",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get multiple project templates",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "workspace": "The workspace to filter results on.",
      "team": "The team to filter projects on.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getProjectTemplatesForTeam": {
    "accessPath": [
      "getProjectTemplatesForTeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/teams/{team_gid}/project_templates",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a team's project templates",
    "parameterDescriptions": {
      "team_gid": "Globally unique identifier for the team.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "instantiateProject": {
    "accessPath": [
      "instantiateProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/project_templates/{project_template_gid}/instantiateProject",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_template_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Instantiate a project from a project template",
    "parameterDescriptions": {
      "project_template_gid": "Globally unique identifier for the project template.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getProjects": {
    "accessPath": [
      "getProjects"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/projects",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "workspace",
      "team",
      "archived",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get multiple projects",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "workspace": "The workspace or organization to filter projects on.",
      "team": "**Deprecated.** The team to filter projects on. Please use `GET /memberships` with `{ member: team, resource_subtype: project_membership }` instead.",
      "archived": "Only return projects whose `archived` field takes on the value of this parameter.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "createProject": {
    "accessPath": [
      "createProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/projects",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Create a project",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getProject": {
    "accessPath": [
      "getProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/projects/{project_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a project",
    "parameterDescriptions": {
      "project_gid": "Globally unique identifier for the project.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "updateProject": {
    "accessPath": [
      "updateProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/1.0/projects/{project_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Update a project",
    "parameterDescriptions": {
      "project_gid": "Globally unique identifier for the project.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "deleteProject": {
    "accessPath": [
      "deleteProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/1.0/projects/{project_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Delete a project",
    "parameterDescriptions": {
      "project_gid": "Globally unique identifier for the project.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "duplicateProject": {
    "accessPath": [
      "duplicateProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/projects/{project_gid}/duplicate",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Duplicate a project",
    "parameterDescriptions": {
      "project_gid": "Globally unique identifier for the project.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getProjectsForTask": {
    "accessPath": [
      "getProjectsForTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/tasks/{task_gid}/projects",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get projects a task is in",
    "parameterDescriptions": {
      "task_gid": "The task to operate on.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getProjectsForTeam": {
    "accessPath": [
      "getProjectsForTeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/teams/{team_gid}/projects",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "archived",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a team's projects",
    "parameterDescriptions": {
      "team_gid": "Globally unique identifier for the team.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "archived": "Only return projects whose `archived` field takes on the value of this parameter.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "createProjectForTeam": {
    "accessPath": [
      "createProjectForTeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/teams/{team_gid}/projects",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Create a project in a team",
    "parameterDescriptions": {
      "team_gid": "Globally unique identifier for the team.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getProjectsForWorkspace": {
    "accessPath": [
      "getProjectsForWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/workspaces/{workspace_gid}/projects",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "archived",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get all projects in a workspace",
    "parameterDescriptions": {
      "workspace_gid": "Globally unique identifier for the workspace or organization.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "archived": "Only return projects whose `archived` field takes on the value of this parameter.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "createProjectForWorkspace": {
    "accessPath": [
      "createProjectForWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/workspaces/{workspace_gid}/projects",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Create a project in a workspace",
    "parameterDescriptions": {
      "workspace_gid": "Globally unique identifier for the workspace or organization.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "searchProjectsForWorkspace": {
    "accessPath": [
      "searchProjectsForWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/workspaces/{workspace_gid}/projects/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "text",
      "sort_by",
      "sort_ascending",
      "completed",
      "teams.any",
      "owner.any",
      "members.any",
      "members.not",
      "portfolios.any",
      "completed_on",
      "completed_on.before",
      "completed_on.after",
      "completed_at.before",
      "completed_at.after",
      "created_on",
      "created_on.before",
      "created_on.after",
      "created_at.before",
      "created_at.after",
      "due_on",
      "due_on.before",
      "due_on.after",
      "due_at.before",
      "due_at.after",
      "start_on",
      "start_on.before",
      "start_on.after",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Search projects in a workspace",
    "parameterDescriptions": {
      "workspace_gid": "Globally unique identifier for the workspace or organization.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "text": "Performs full-text search on the project name.",
      "sort_by": "One of `due_date`, `created_at`, `completed_at`, or `modified_at`, defaults to `modified_at`.",
      "sort_ascending": "Default `false`.",
      "completed": "Filter on project completion status.",
      "teams.any": "Comma-separated list of team IDs.",
      "owner.any": "Comma-separated list of user identifiers to filter on as project owners. This can either be the string \"me\", an email, or the gid of a user.",
      "members.any": "Comma-separated list of user identifiers to filter on as members. This can either be the string \"me\", an email, or the gid of a user.",
      "members.not": "Comma-separated list of user identifiers to exclude as members. This can either be the string \"me\", an email, or the gid of a user.",
      "portfolios.any": "Comma-separated list of portfolio IDs to filter on.",
      "completed_on": "ISO 8601 date string or `null`.",
      "completed_on.before": "ISO 8601 date string.",
      "completed_on.after": "ISO 8601 date string.",
      "completed_at.before": "ISO 8601 datetime string.",
      "completed_at.after": "ISO 8601 datetime string.",
      "created_on": "ISO 8601 date string or `null`.",
      "created_on.before": "ISO 8601 date string.",
      "created_on.after": "ISO 8601 date string.",
      "created_at.before": "ISO 8601 datetime string.",
      "created_at.after": "ISO 8601 datetime string.",
      "due_on": "ISO 8601 date string or `null`.",
      "due_on.before": "ISO 8601 date string.",
      "due_on.after": "ISO 8601 date string.",
      "due_at.before": "ISO 8601 datetime string.",
      "due_at.after": "ISO 8601 datetime string.",
      "start_on": "ISO 8601 date string or `null`.",
      "start_on.before": "ISO 8601 date string.",
      "start_on.after": "ISO 8601 date string.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "addCustomFieldSettingForProject": {
    "accessPath": [
      "addCustomFieldSettingForProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/projects/{project_gid}/addCustomFieldSetting",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Add a custom field to a project",
    "parameterDescriptions": {
      "project_gid": "Globally unique identifier for the project.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "removeCustomFieldSettingForProject": {
    "accessPath": [
      "removeCustomFieldSettingForProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/projects/{project_gid}/removeCustomFieldSetting",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Remove a custom field from a project",
    "parameterDescriptions": {
      "project_gid": "Globally unique identifier for the project.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "getTaskCountsForProject": {
    "accessPath": [
      "getTaskCountsForProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/projects/{project_gid}/task_counts",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get task count of a project",
    "parameterDescriptions": {
      "project_gid": "Globally unique identifier for the project.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "addMembersForProject": {
    "accessPath": [
      "addMembersForProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/projects/{project_gid}/addMembers",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Add users to a project",
    "parameterDescriptions": {
      "project_gid": "Globally unique identifier for the project.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "removeMembersForProject": {
    "accessPath": [
      "removeMembersForProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/projects/{project_gid}/removeMembers",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Remove users from a project",
    "parameterDescriptions": {
      "project_gid": "Globally unique identifier for the project.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "addFollowersForProject": {
    "accessPath": [
      "addFollowersForProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/projects/{project_gid}/addFollowers",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Add followers to a project",
    "parameterDescriptions": {
      "project_gid": "Globally unique identifier for the project.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "removeFollowersForProject": {
    "accessPath": [
      "removeFollowersForProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/projects/{project_gid}/removeFollowers",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Remove followers from a project",
    "parameterDescriptions": {
      "project_gid": "Globally unique identifier for the project.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "projectSaveAsTemplate": {
    "accessPath": [
      "projectSaveAsTemplate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/projects/{project_gid}/saveAsTemplate",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Create a project template from a project",
    "parameterDescriptions": {
      "project_gid": "Globally unique identifier for the project.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getRates": {
    "accessPath": [
      "getRates"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/rates",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "parent",
      "resource",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get multiple rates",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "parent": "Globally unique identifier for `project`.",
      "resource": "Globally unique identifier for `user` or `placeholder`.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "createRate": {
    "accessPath": [
      "createRate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/rates",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Create a rate",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getRate": {
    "accessPath": [
      "getRate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/rates/{rate_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "rate_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a rate",
    "parameterDescriptions": {
      "rate_gid": "Globally unique identifier for the rate.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "updateRate": {
    "accessPath": [
      "updateRate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/1.0/rates/{rate_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "rate_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Update a rate",
    "parameterDescriptions": {
      "rate_gid": "Globally unique identifier for the rate.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "deleteRate": {
    "accessPath": [
      "deleteRate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/1.0/rates/{rate_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "rate_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Delete a rate",
    "parameterDescriptions": {
      "rate_gid": "Globally unique identifier for the rate.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "getReactionsOnObject": {
    "accessPath": [
      "getReactionsOnObject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/reactions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "target",
      "emoji_base"
    ],
    "description": "Get reactions with an emoji base on an object.",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "target": "Globally unique identifier for object to fetch reactions from. Must be a GID for a status update or story.",
      "emoji_base": "Only return reactions with this emoji base character."
    }
  },
  "getRoles": {
    "accessPath": [
      "getRoles"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/roles",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "workspace",
      "archived",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get multiple roles",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "workspace": "The workspace or organization to filter roles on.",
      "archived": "Only return projects whose `archived` field takes on the value of this parameter.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "createRole": {
    "accessPath": [
      "createRole"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/roles",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Create a role",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getRole": {
    "accessPath": [
      "getRole"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/roles/{role_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "role_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a role",
    "parameterDescriptions": {
      "role_gid": "Globally unique identifier for the role.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "updateRole": {
    "accessPath": [
      "updateRole"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/1.0/roles/{role_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "role_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Update a role",
    "parameterDescriptions": {
      "role_gid": "Globally unique identifier for the role.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "deleteRole": {
    "accessPath": [
      "deleteRole"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/1.0/roles/{role_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "role_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Delete a role",
    "parameterDescriptions": {
      "role_gid": "Globally unique identifier for the role.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "triggerRule": {
    "accessPath": [
      "triggerRule"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/rule_triggers/{rule_trigger_gid}/run",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "rule_trigger_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Trigger a rule",
    "parameterDescriptions": {
      "rule_trigger_gid": "The ID of the incoming web request trigger. This value is a path parameter that is automatically generated for the API endpoint."
    }
  },
  "getSection": {
    "accessPath": [
      "getSection"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/sections/{section_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "section_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a section",
    "parameterDescriptions": {
      "section_gid": "The globally unique identifier for the section.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "updateSection": {
    "accessPath": [
      "updateSection"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/1.0/sections/{section_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "section_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Update a section",
    "parameterDescriptions": {
      "section_gid": "The globally unique identifier for the section.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "deleteSection": {
    "accessPath": [
      "deleteSection"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/1.0/sections/{section_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "section_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Delete a section",
    "parameterDescriptions": {
      "section_gid": "The globally unique identifier for the section.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "getSectionsForProject": {
    "accessPath": [
      "getSectionsForProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/projects/{project_gid}/sections",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get sections in a project",
    "parameterDescriptions": {
      "project_gid": "Globally unique identifier for the project.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "createSectionForProject": {
    "accessPath": [
      "createSectionForProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/projects/{project_gid}/sections",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Create a section in a project",
    "parameterDescriptions": {
      "project_gid": "Globally unique identifier for the project.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "addTaskForSection": {
    "accessPath": [
      "addTaskForSection"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/sections/{section_gid}/addTask",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "section_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Add task to section",
    "parameterDescriptions": {
      "section_gid": "The globally unique identifier for the section.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "insertSectionForProject": {
    "accessPath": [
      "insertSectionForProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/projects/{project_gid}/sections/insert",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Move or Insert sections",
    "parameterDescriptions": {
      "project_gid": "Globally unique identifier for the project.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "getStatus": {
    "accessPath": [
      "getStatus"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/status_updates/{status_update_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "status_update_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a status update",
    "parameterDescriptions": {
      "status_update_gid": "The status update to get.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "deleteStatus": {
    "accessPath": [
      "deleteStatus"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/1.0/status_updates/{status_update_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "status_update_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Delete a status update",
    "parameterDescriptions": {
      "status_update_gid": "The status update to get.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "getStatusesForObject": {
    "accessPath": [
      "getStatusesForObject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/status_updates",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "parent",
      "created_since",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get status updates from an object",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "parent": "Globally unique identifier for object to fetch statuses from. Must be a GID for a project, portfolio, or goal.",
      "created_since": "Only return statuses that have been created since the given time.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "createStatusForObject": {
    "accessPath": [
      "createStatusForObject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/status_updates",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Create a status update",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getStory": {
    "accessPath": [
      "getStory"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/stories/{story_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "story_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a story",
    "parameterDescriptions": {
      "story_gid": "Globally unique identifier for the story.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "updateStory": {
    "accessPath": [
      "updateStory"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/1.0/stories/{story_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "story_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Update a story",
    "parameterDescriptions": {
      "story_gid": "Globally unique identifier for the story.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "deleteStory": {
    "accessPath": [
      "deleteStory"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/1.0/stories/{story_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "story_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Delete a story",
    "parameterDescriptions": {
      "story_gid": "Globally unique identifier for the story.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "getStoriesForTask": {
    "accessPath": [
      "getStoriesForTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/tasks/{task_gid}/stories",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get stories from a task",
    "parameterDescriptions": {
      "task_gid": "The task to operate on.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "createStoryForTask": {
    "accessPath": [
      "createStoryForTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/tasks/{task_gid}/stories",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Create a story on a task",
    "parameterDescriptions": {
      "task_gid": "The task to operate on.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getStoriesForGoal": {
    "accessPath": [
      "getStoriesForGoal"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/goals/{goal_gid}/stories",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "goal_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get stories from a goal",
    "parameterDescriptions": {
      "goal_gid": "Globally unique identifier for the goal.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "createStoryForGoal": {
    "accessPath": [
      "createStoryForGoal"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/goals/{goal_gid}/stories",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "goal_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Create a story on a goal",
    "parameterDescriptions": {
      "goal_gid": "Globally unique identifier for the goal.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getTags": {
    "accessPath": [
      "getTags"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/tags",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "workspace",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get multiple tags",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "workspace": "The workspace to filter tags on.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "createTag": {
    "accessPath": [
      "createTag"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/tags",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Create a tag",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getTag": {
    "accessPath": [
      "getTag"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/tags/{tag_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tag_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a tag",
    "parameterDescriptions": {
      "tag_gid": "Globally unique identifier for the tag.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "updateTag": {
    "accessPath": [
      "updateTag"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/1.0/tags/{tag_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tag_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Update a tag",
    "parameterDescriptions": {
      "tag_gid": "Globally unique identifier for the tag.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "deleteTag": {
    "accessPath": [
      "deleteTag"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/1.0/tags/{tag_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tag_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Delete a tag",
    "parameterDescriptions": {
      "tag_gid": "Globally unique identifier for the tag.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "getTagsForTask": {
    "accessPath": [
      "getTagsForTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/tasks/{task_gid}/tags",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a task's tags",
    "parameterDescriptions": {
      "task_gid": "The task to operate on.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getTagsForWorkspace": {
    "accessPath": [
      "getTagsForWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/workspaces/{workspace_gid}/tags",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get tags in a workspace",
    "parameterDescriptions": {
      "workspace_gid": "Globally unique identifier for the workspace or organization.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "createTagForWorkspace": {
    "accessPath": [
      "createTagForWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/workspaces/{workspace_gid}/tags",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Create a tag in a workspace",
    "parameterDescriptions": {
      "workspace_gid": "Globally unique identifier for the workspace or organization.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getTaskTemplates": {
    "accessPath": [
      "getTaskTemplates"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/task_templates",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "project",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get multiple task templates",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "project": "The project to filter task templates on.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getTaskTemplate": {
    "accessPath": [
      "getTaskTemplate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/task_templates/{task_template_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_template_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a task template",
    "parameterDescriptions": {
      "task_template_gid": "Globally unique identifier for the task template.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "deleteTaskTemplate": {
    "accessPath": [
      "deleteTaskTemplate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/1.0/task_templates/{task_template_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_template_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Delete a task template",
    "parameterDescriptions": {
      "task_template_gid": "Globally unique identifier for the task template.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "instantiateTask": {
    "accessPath": [
      "instantiateTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/task_templates/{task_template_gid}/instantiateTask",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_template_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Instantiate a task from a task template",
    "parameterDescriptions": {
      "task_template_gid": "Globally unique identifier for the task template.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getTasks": {
    "accessPath": [
      "getTasks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/tasks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "assignee",
      "project",
      "section",
      "workspace",
      "completed_since",
      "modified_since",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get multiple tasks",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "assignee": "The assignee to filter tasks on. If searching for unassigned tasks, assignee.any = null can be specified.\n*Note: If you specify `assignee`, you must also specify the `workspace` to filter on.*",
      "project": "The project to filter tasks on.",
      "section": "The section to filter tasks on.",
      "workspace": "The workspace to filter tasks on.\n*Note: If you specify `workspace`, you must also specify the `assignee` to filter on.*",
      "completed_since": "Only return tasks that are either incomplete or that have been completed since this time.",
      "modified_since": "Only return tasks that have been modified since the given time.\n\n*Note: A task is considered “modified” if any of its properties\nchange, or associations between it and other objects are modified\n(e.g.  a task being added to a project). A task is not considered\nmodified just because another object it is associated with (e.g. a\nsubtask) is modified. Actions that count as modifying the task\ninclude assigning, renaming, completing, and adding stories.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "createTask": {
    "accessPath": [
      "createTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/tasks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Create a task",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getTask": {
    "accessPath": [
      "getTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/tasks/{task_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a task",
    "parameterDescriptions": {
      "task_gid": "The task to operate on.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "updateTask": {
    "accessPath": [
      "updateTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/1.0/tasks/{task_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Update a task",
    "parameterDescriptions": {
      "task_gid": "The task to operate on.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "deleteTask": {
    "accessPath": [
      "deleteTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/1.0/tasks/{task_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Delete a task",
    "parameterDescriptions": {
      "task_gid": "The task to operate on.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "duplicateTask": {
    "accessPath": [
      "duplicateTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/tasks/{task_gid}/duplicate",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Duplicate a task",
    "parameterDescriptions": {
      "task_gid": "The task to operate on.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getTasksForProject": {
    "accessPath": [
      "getTasksForProject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/projects/{project_gid}/tasks",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "project_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "completed_since",
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get tasks from a project",
    "parameterDescriptions": {
      "completed_since": "Only return tasks that are either incomplete or that have been completed since this time. Accepts a date-time string or the keyword *now*.\n",
      "project_gid": "Globally unique identifier for the project.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getTasksForSection": {
    "accessPath": [
      "getTasksForSection"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/sections/{section_gid}/tasks",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "section_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "completed_since",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get tasks from a section",
    "parameterDescriptions": {
      "section_gid": "The globally unique identifier for the section.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "completed_since": "Only return tasks that are either incomplete or that have been completed since this time. Accepts a date-time string or the keyword *now*.\n",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getTasksForTag": {
    "accessPath": [
      "getTasksForTag"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/tags/{tag_gid}/tasks",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tag_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get tasks from a tag",
    "parameterDescriptions": {
      "tag_gid": "Globally unique identifier for the tag.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getTasksForUserTaskList": {
    "accessPath": [
      "getTasksForUserTaskList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/user_task_lists/{user_task_list_gid}/tasks",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_task_list_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "completed_since",
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get tasks from a user task list",
    "parameterDescriptions": {
      "completed_since": "Only return tasks that are either incomplete or that have been completed since this time. Accepts a date-time string or the keyword *now*.\n",
      "user_task_list_gid": "Globally unique identifier for the user task list.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getSubtasksForTask": {
    "accessPath": [
      "getSubtasksForTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/tasks/{task_gid}/subtasks",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get subtasks from a task",
    "parameterDescriptions": {
      "task_gid": "The task to operate on.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "createSubtaskForTask": {
    "accessPath": [
      "createSubtaskForTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/tasks/{task_gid}/subtasks",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Create a subtask",
    "parameterDescriptions": {
      "task_gid": "The task to operate on.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "setParentForTask": {
    "accessPath": [
      "setParentForTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/tasks/{task_gid}/setParent",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Set the parent of a task",
    "parameterDescriptions": {
      "task_gid": "The task to operate on.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getDependenciesForTask": {
    "accessPath": [
      "getDependenciesForTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/tasks/{task_gid}/dependencies",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get dependencies from a task",
    "parameterDescriptions": {
      "task_gid": "The task to operate on.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "addDependenciesForTask": {
    "accessPath": [
      "addDependenciesForTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/tasks/{task_gid}/addDependencies",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Set dependencies for a task",
    "parameterDescriptions": {
      "task_gid": "The task to operate on.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "removeDependenciesForTask": {
    "accessPath": [
      "removeDependenciesForTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/tasks/{task_gid}/removeDependencies",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Unlink dependencies from a task",
    "parameterDescriptions": {
      "task_gid": "The task to operate on.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "getDependentsForTask": {
    "accessPath": [
      "getDependentsForTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/tasks/{task_gid}/dependents",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get dependents from a task",
    "parameterDescriptions": {
      "task_gid": "The task to operate on.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "addDependentsForTask": {
    "accessPath": [
      "addDependentsForTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/tasks/{task_gid}/addDependents",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Set dependents for a task",
    "parameterDescriptions": {
      "task_gid": "The task to operate on.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "removeDependentsForTask": {
    "accessPath": [
      "removeDependentsForTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/tasks/{task_gid}/removeDependents",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Unlink dependents from a task",
    "parameterDescriptions": {
      "task_gid": "The task to operate on.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "addProjectForTask": {
    "accessPath": [
      "addProjectForTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/tasks/{task_gid}/addProject",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Add a project to a task",
    "parameterDescriptions": {
      "task_gid": "The task to operate on.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "removeProjectForTask": {
    "accessPath": [
      "removeProjectForTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/tasks/{task_gid}/removeProject",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Remove a project from a task",
    "parameterDescriptions": {
      "task_gid": "The task to operate on.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "addTagForTask": {
    "accessPath": [
      "addTagForTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/tasks/{task_gid}/addTag",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Add a tag to a task",
    "parameterDescriptions": {
      "task_gid": "The task to operate on.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "removeTagForTask": {
    "accessPath": [
      "removeTagForTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/tasks/{task_gid}/removeTag",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Remove a tag from a task",
    "parameterDescriptions": {
      "task_gid": "The task to operate on.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "addFollowersForTask": {
    "accessPath": [
      "addFollowersForTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/tasks/{task_gid}/addFollowers",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Add followers to a task",
    "parameterDescriptions": {
      "task_gid": "The task to operate on.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "removeFollowerForTask": {
    "accessPath": [
      "removeFollowerForTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/tasks/{task_gid}/removeFollowers",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Remove followers from a task",
    "parameterDescriptions": {
      "task_gid": "The task to operate on.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getTaskForCustomID": {
    "accessPath": [
      "getTaskForCustomId"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/workspaces/{workspace_gid}/tasks/custom_id/{custom_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace_gid",
      "custom_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a task for a given custom ID",
    "parameterDescriptions": {
      "workspace_gid": "Globally unique identifier for the workspace or organization.",
      "custom_id": "Generated custom ID for a task."
    }
  },
  "searchTasksForWorkspace": {
    "accessPath": [
      "searchTasksForWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/workspaces/{workspace_gid}/tasks/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "text",
      "resource_subtype",
      "assignee.any",
      "assignee.not",
      "portfolios.any",
      "projects.any",
      "projects.not",
      "projects.all",
      "sections.any",
      "sections.not",
      "sections.all",
      "tags.any",
      "tags.not",
      "tags.all",
      "teams.any",
      "followers.any",
      "followers.not",
      "created_by.any",
      "created_by.not",
      "assigned_by.any",
      "assigned_by.not",
      "liked_by.not",
      "commented_on_by.not",
      "due_on.before",
      "due_on.after",
      "due_on",
      "due_at.before",
      "due_at.after",
      "start_on.before",
      "start_on.after",
      "start_on",
      "created_on.before",
      "created_on.after",
      "created_on",
      "created_at.before",
      "created_at.after",
      "completed_on.before",
      "completed_on.after",
      "completed_on",
      "completed_at.before",
      "completed_at.after",
      "modified_on.before",
      "modified_on.after",
      "modified_on",
      "modified_at.before",
      "modified_at.after",
      "is_blocking",
      "is_blocked",
      "has_attachment",
      "completed",
      "is_subtask",
      "sort_by",
      "sort_ascending",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Search tasks in a workspace",
    "parameterDescriptions": {
      "workspace_gid": "Globally unique identifier for the workspace or organization.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "text": "Performs full-text search on both task name and description",
      "resource_subtype": "Filters results by the task's resource_subtype",
      "assignee.any": "Comma-separated list of user identifiers. This can either be the string \"me\", an email, or the gid of a user.",
      "assignee.not": "Comma-separated list of user identifiers. This can either be the string \"me\", an email, or the gid of a user.",
      "portfolios.any": "Comma-separated list of portfolio IDs",
      "projects.any": "Comma-separated list of project IDs",
      "projects.not": "Comma-separated list of project IDs",
      "projects.all": "Comma-separated list of project IDs",
      "sections.any": "Comma-separated list of section or column IDs",
      "sections.not": "Comma-separated list of section or column IDs",
      "sections.all": "Comma-separated list of section or column IDs",
      "tags.any": "Comma-separated list of tag IDs",
      "tags.not": "Comma-separated list of tag IDs",
      "tags.all": "Comma-separated list of tag IDs",
      "teams.any": "Comma-separated list of team IDs",
      "followers.any": "Comma-separated list of user identifiers. This can either be the string \"me\", an email, or the gid of a user.",
      "followers.not": "Comma-separated list of user identifiers. This can either be the string \"me\", an email, or the gid of a user.",
      "created_by.any": "Comma-separated list of user identifiers. This can either be the string \"me\", an email, or the gid of a user.",
      "created_by.not": "Comma-separated list of user identifiers. This can either be the string \"me\", an email, or the gid of a user.",
      "assigned_by.any": "Comma-separated list of user identifiers. This can either be the string \"me\", an email, or the gid of a user.",
      "assigned_by.not": "Comma-separated list of user identifiers. This can either be the string \"me\", an email, or the gid of a user.",
      "liked_by.not": "Comma-separated list of user identifiers. This can either be the string \"me\", an email, or the gid of a user.",
      "commented_on_by.not": "Comma-separated list of user identifiers. This can either be the string \"me\", an email, or the gid of a user.",
      "due_on.before": "ISO 8601 date string",
      "due_on.after": "ISO 8601 date string",
      "due_on": "ISO 8601 date string or `null`",
      "due_at.before": "ISO 8601 datetime string",
      "due_at.after": "ISO 8601 datetime string",
      "start_on.before": "ISO 8601 date string",
      "start_on.after": "ISO 8601 date string",
      "start_on": "ISO 8601 date string or `null`",
      "created_on.before": "ISO 8601 date string",
      "created_on.after": "ISO 8601 date string",
      "created_on": "ISO 8601 date string or `null`",
      "created_at.before": "ISO 8601 datetime string",
      "created_at.after": "ISO 8601 datetime string",
      "completed_on.before": "ISO 8601 date string",
      "completed_on.after": "ISO 8601 date string",
      "completed_on": "ISO 8601 date string or `null`",
      "completed_at.before": "ISO 8601 datetime string",
      "completed_at.after": "ISO 8601 datetime string",
      "modified_on.before": "ISO 8601 date string",
      "modified_on.after": "ISO 8601 date string",
      "modified_on": "ISO 8601 date string or `null`",
      "modified_at.before": "ISO 8601 datetime string",
      "modified_at.after": "ISO 8601 datetime string",
      "is_blocking": "Filter to incomplete tasks with dependents",
      "is_blocked": "Filter to tasks with incomplete dependencies",
      "has_attachment": "Filter to tasks with attachments",
      "completed": "Filter to completed tasks",
      "is_subtask": "Filter to subtasks",
      "sort_by": "One of `due_date`, `created_at`, `completed_at`, `likes`, or `modified_at`, defaults to `modified_at`",
      "sort_ascending": "Default `false`",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getTeamMembership": {
    "accessPath": [
      "getTeamMembership"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/team_memberships/{team_membership_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_membership_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a team membership",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getTeamMemberships": {
    "accessPath": [
      "getTeamMemberships"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/team_memberships",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "team",
      "user",
      "workspace",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get team memberships",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "team": "Globally unique identifier for the team.",
      "user": "A string identifying a user. This can either be the string \"me\", an email, or the gid of a user. This parameter must be used with the workspace parameter.",
      "workspace": "Globally unique identifier for the workspace. This parameter must be used with the user parameter.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getTeamMembershipsForTeam": {
    "accessPath": [
      "getTeamMembershipsForTeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/teams/{team_gid}/team_memberships",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get memberships from a team",
    "parameterDescriptions": {
      "team_gid": "Globally unique identifier for the team.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getTeamMembershipsForUser": {
    "accessPath": [
      "getTeamMembershipsForUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/users/{user_gid}/team_memberships",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "workspace",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get memberships from a user",
    "parameterDescriptions": {
      "user_gid": "A string identifying a user. This can either be the string \"me\", an email, or the gid of a user.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "workspace": "Globally unique identifier for the workspace.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "createTeam": {
    "accessPath": [
      "createTeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/teams",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Create a team",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getTeam": {
    "accessPath": [
      "getTeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/teams/{team_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a team",
    "parameterDescriptions": {
      "team_gid": "Globally unique identifier for the team.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "updateTeam": {
    "accessPath": [
      "updateTeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/1.0/teams/{team_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Update a team",
    "parameterDescriptions": {
      "team_gid": "Globally unique identifier for the team.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getTeamsForWorkspace": {
    "accessPath": [
      "getTeamsForWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/workspaces/{workspace_gid}/teams",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get teams in a workspace",
    "parameterDescriptions": {
      "workspace_gid": "Globally unique identifier for the workspace or organization.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getTeamsForUser": {
    "accessPath": [
      "getTeamsForUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/users/{user_gid}/teams",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "organization",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get teams for a user",
    "parameterDescriptions": {
      "user_gid": "A string identifying a user. This can either be the string \"me\", an email, or the gid of a user.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "organization": "The workspace or organization to filter teams on.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "addUserForTeam": {
    "accessPath": [
      "addUserForTeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/teams/{team_gid}/addUser",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Add a user to a team",
    "parameterDescriptions": {
      "team_gid": "Globally unique identifier for the team.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "removeUserForTeam": {
    "accessPath": [
      "removeUserForTeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/teams/{team_gid}/removeUser",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Remove a user from a team",
    "parameterDescriptions": {
      "team_gid": "Globally unique identifier for the team.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "getTimePeriod": {
    "accessPath": [
      "getTimePeriod"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/time_periods/{time_period_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "time_period_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a time period",
    "parameterDescriptions": {
      "time_period_gid": "Globally unique identifier for the time period.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getTimePeriods": {
    "accessPath": [
      "getTimePeriods"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/time_periods",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "start_on",
      "end_on",
      "workspace",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get time periods",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "start_on": "ISO 8601 date string",
      "end_on": "ISO 8601 date string",
      "workspace": "Globally unique identifier for the workspace.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getTimeTrackingCategory": {
    "accessPath": [
      "getTimeTrackingCategory"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/time_tracking_categories/{time_tracking_category_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "time_tracking_category_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a time tracking category",
    "parameterDescriptions": {
      "time_tracking_category_gid": "Globally unique identifier for the time tracking category.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "updateTimeTrackingCategory": {
    "accessPath": [
      "updateTimeTrackingCategory"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/1.0/time_tracking_categories/{time_tracking_category_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "time_tracking_category_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Update a time tracking category",
    "parameterDescriptions": {
      "time_tracking_category_gid": "Globally unique identifier for the time tracking category.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "deleteTimeTrackingCategory": {
    "accessPath": [
      "deleteTimeTrackingCategory"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/1.0/time_tracking_categories/{time_tracking_category_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "time_tracking_category_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Delete a time tracking category",
    "parameterDescriptions": {
      "time_tracking_category_gid": "Globally unique identifier for the time tracking category.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "getTimeTrackingEntriesForTimeTrackingCategory": {
    "accessPath": [
      "getTimeTrackingEntriesForTimeTrackingCategory"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/time_tracking_categories/{time_tracking_category_gid}/time_tracking_entries",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "time_tracking_category_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "start_date",
      "end_date",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get time tracking entries for a time tracking category",
    "parameterDescriptions": {
      "time_tracking_category_gid": "Globally unique identifier for the time tracking category.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "start_date": "The start date for filtering time tracking entries by their entry date.",
      "end_date": "The end date for filtering time tracking entries by their entry date.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getTimeTrackingCategories": {
    "accessPath": [
      "getTimeTrackingCategories"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/time_tracking_categories",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "workspace",
      "is_archived",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get time tracking categories for a workspace",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "workspace": "Globally unique identifier for the workspace.",
      "is_archived": "Filter by archived status. If not provided, defaults to returning non-archived categories.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "createTimeTrackingCategory": {
    "accessPath": [
      "createTimeTrackingCategory"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/time_tracking_categories",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Create a time tracking category",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getTimeTrackingEntriesForTask": {
    "accessPath": [
      "getTimeTrackingEntriesForTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/tasks/{task_gid}/time_tracking_entries",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get time tracking entries for a task",
    "parameterDescriptions": {
      "task_gid": "The task to operate on.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "createTimeTrackingEntry": {
    "accessPath": [
      "createTimeTrackingEntry"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/tasks/{task_gid}/time_tracking_entries",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Create a time tracking entry",
    "parameterDescriptions": {
      "task_gid": "The task to operate on.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getTimeTrackingEntry": {
    "accessPath": [
      "getTimeTrackingEntry"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/time_tracking_entries/{time_tracking_entry_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "time_tracking_entry_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a time tracking entry",
    "parameterDescriptions": {
      "time_tracking_entry_gid": "Globally unique identifier for the time tracking entry.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "updateTimeTrackingEntry": {
    "accessPath": [
      "updateTimeTrackingEntry"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/1.0/time_tracking_entries/{time_tracking_entry_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "time_tracking_entry_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Update a time tracking entry",
    "parameterDescriptions": {
      "time_tracking_entry_gid": "Globally unique identifier for the time tracking entry.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "deleteTimeTrackingEntry": {
    "accessPath": [
      "deleteTimeTrackingEntry"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/1.0/time_tracking_entries/{time_tracking_entry_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "time_tracking_entry_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Delete a time tracking entry",
    "parameterDescriptions": {
      "time_tracking_entry_gid": "Globally unique identifier for the time tracking entry.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "getTimeTrackingEntries": {
    "accessPath": [
      "getTimeTrackingEntries"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/time_tracking_entries",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "task",
      "attributable_to",
      "portfolio",
      "user",
      "workspace",
      "entered_on_start_date",
      "entered_on_end_date",
      "timesheet_approval_status",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get multiple time tracking entries",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "task": "Globally unique identifier for the task to filter time tracking entries by.",
      "attributable_to": "Globally unique identifier for the project the time tracking entries are attributed to.",
      "portfolio": "Globally unique identifier for the portfolio to filter time tracking entries by.",
      "user": "Globally unique identifier for the user to filter time tracking entries by.",
      "workspace": "Globally unique identifier for the workspace. At least one of `entered_on_start_date` or `entered_on_end_date` must be provided when filtering by workspace.",
      "entered_on_start_date": "The start date for filtering time tracking entries by when they were entered.",
      "entered_on_end_date": "The end date for filtering time tracking entries by when they were entered.",
      "timesheet_approval_status": "Globally unique identifier for the timesheet approval status to filter time tracking entries by.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getTimesheetApprovalStatus": {
    "accessPath": [
      "getTimesheetApprovalStatus"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/timesheet_approval_statuses/{timesheet_approval_status_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "timesheet_approval_status_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a timesheet approval status",
    "parameterDescriptions": {
      "timesheet_approval_status_gid": "Globally unique identifier for the timesheet approval status.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "updateTimesheetApprovalStatus": {
    "accessPath": [
      "updateTimesheetApprovalStatus"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/1.0/timesheet_approval_statuses/{timesheet_approval_status_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "timesheet_approval_status_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Update a timesheet approval status",
    "parameterDescriptions": {
      "timesheet_approval_status_gid": "Globally unique identifier for the timesheet approval status.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getTimesheetApprovalStatuses": {
    "accessPath": [
      "getTimesheetApprovalStatuses"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/timesheet_approval_statuses",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "workspace",
      "user",
      "from_date",
      "to_date",
      "approval_statuses",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get multiple timesheet approval statuses",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "workspace": "Globally unique identifier for the workspace.",
      "user": "Globally unique identifier for the user to filter timesheet approval statuses by.",
      "from_date": "The start date for filtering timesheet approval statuses.",
      "to_date": "The end date for filtering timesheet approval statuses.",
      "approval_statuses": "Filter by approval status. Can be one or more of draft, submitted, approved, or rejected.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "createTimesheetApprovalStatus": {
    "accessPath": [
      "createTimesheetApprovalStatus"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/timesheet_approval_statuses",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Create a timesheet approval status",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "typeaheadForWorkspace": {
    "accessPath": [
      "typeaheadForWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/workspaces/{workspace_gid}/typeahead",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "resource_type",
      "type",
      "query",
      "count",
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get objects via typeahead",
    "parameterDescriptions": {
      "workspace_gid": "Globally unique identifier for the workspace or organization.",
      "resource_type": "The type of values the typeahead should return. You can choose from one of the following: `actor`, `agent`, `custom_field`, `goal`, `project`, `project_template`, `portfolio`, `tag`, `task`, `team`, and `user`. Note that unlike in the names of endpoints, the types listed here are in singular form (e.g. `task`). Using multiple types is not yet supported. The `agent` type returns only agents, currently limited to AI Teammates, which are Asana's first-party agents. The `actor` type returns a combined set of users and agents.",
      "type": "*Deprecated: new integrations should prefer the resource_type field.*",
      "query": "The string that will be used to search for relevant objects. If an empty string is passed in, the API will return results.",
      "count": "The number of results to return. The default is 20 if this parameter is omitted, with a minimum of 1 and a maximum of 100. If there are fewer results found than requested, all will be returned.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getUserTaskList": {
    "accessPath": [
      "getUserTaskList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/user_task_lists/{user_task_list_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_task_list_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a user task list",
    "parameterDescriptions": {
      "user_task_list_gid": "Globally unique identifier for the user task list.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getUserTaskListForUser": {
    "accessPath": [
      "getUserTaskListForUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/users/{user_gid}/user_task_list",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "workspace",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a user's task list",
    "parameterDescriptions": {
      "user_gid": "A string identifying a user. This can either be the string \"me\", an email, or the gid of a user.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "workspace": "The workspace in which to get the user task list.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getUsers": {
    "accessPath": [
      "getUsers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/users",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "workspace",
      "team",
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get multiple users",
    "parameterDescriptions": {
      "workspace": "The workspace or organization ID to filter users on.",
      "team": "The team ID to filter users on.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getUser": {
    "accessPath": [
      "getUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/users/{user_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "workspace",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a user",
    "parameterDescriptions": {
      "user_gid": "A string identifying a user. This can either be the string \"me\", an email, or the gid of a user.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "workspace": "The workspace to filter results on.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "updateUser": {
    "accessPath": [
      "updateUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/1.0/users/{user_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "workspace",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Update a user",
    "parameterDescriptions": {
      "user_gid": "A string identifying a user. This can either be the string \"me\", an email, or the gid of a user.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "workspace": "The workspace to filter results on.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getFavoritesForUser": {
    "accessPath": [
      "getFavoritesForUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/users/{user_gid}/favorites",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "resource_type",
      "workspace",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a user's favorites",
    "parameterDescriptions": {
      "user_gid": "A string identifying a user. This can either be the string \"me\", an email, or the gid of a user.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "resource_type": "The resource type of favorites to be returned.",
      "workspace": "The workspace in which to get favorites.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getUsersForTeam": {
    "accessPath": [
      "getUsersForTeam"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/teams/{team_gid}/users",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "team_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get users in a team",
    "parameterDescriptions": {
      "team_gid": "Globally unique identifier for the team.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getUsersForWorkspace": {
    "accessPath": [
      "getUsersForWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/workspaces/{workspace_gid}/users",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get users in a workspace or organization",
    "parameterDescriptions": {
      "workspace_gid": "Globally unique identifier for the workspace or organization.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getUserForWorkspace": {
    "accessPath": [
      "getUserForWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/workspaces/{workspace_gid}/users/{user_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace_gid",
      "user_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a user in a workspace or organization",
    "parameterDescriptions": {
      "workspace_gid": "Globally unique identifier for the workspace or organization.",
      "user_gid": "A string identifying a user. This can either be the string \"me\", an email, or the gid of a user.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "updateUserForWorkspace": {
    "accessPath": [
      "updateUserForWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/1.0/workspaces/{workspace_gid}/users/{user_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace_gid",
      "user_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Update a user in a workspace or organization",
    "parameterDescriptions": {
      "workspace_gid": "Globally unique identifier for the workspace or organization.",
      "user_gid": "A string identifying a user. This can either be the string \"me\", an email, or the gid of a user.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getWebhooks": {
    "accessPath": [
      "getWebhooks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/webhooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "workspace",
      "resource",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get multiple webhooks",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "workspace": "The workspace to query for webhooks in.",
      "resource": "Only return webhooks for the given resource.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "createWebhook": {
    "accessPath": [
      "createWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/webhooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Establish a webhook",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getWebhook": {
    "accessPath": [
      "getWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/webhooks/{webhook_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webhook_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a webhook",
    "parameterDescriptions": {
      "webhook_gid": "Globally unique identifier for the webhook.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "updateWebhook": {
    "accessPath": [
      "updateWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/1.0/webhooks/{webhook_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webhook_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Update a webhook",
    "parameterDescriptions": {
      "webhook_gid": "Globally unique identifier for the webhook.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "deleteWebhook": {
    "accessPath": [
      "deleteWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/1.0/webhooks/{webhook_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webhook_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Delete a webhook",
    "parameterDescriptions": {
      "webhook_gid": "Globally unique identifier for the webhook.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "getWorkspaceMembership": {
    "accessPath": [
      "getWorkspaceMembership"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/workspace_memberships/{workspace_membership_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace_membership_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a workspace membership",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getWorkspaceMembershipsForUser": {
    "accessPath": [
      "getWorkspaceMembershipsForUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/users/{user_gid}/workspace_memberships",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get workspace memberships for a user",
    "parameterDescriptions": {
      "user_gid": "A string identifying a user. This can either be the string \"me\", an email, or the gid of a user.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getWorkspaceMembershipsForWorkspace": {
    "accessPath": [
      "getWorkspaceMembershipsForWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/workspaces/{workspace_gid}/workspace_memberships",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "user",
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get the workspace memberships for a workspace",
    "parameterDescriptions": {
      "workspace_gid": "Globally unique identifier for the workspace or organization.",
      "user": "A string identifying a user. This can either be the string \"me\", an email, or the gid of a user.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getWorkspaces": {
    "accessPath": [
      "getWorkspaces"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/workspaces",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "limit",
      "offset",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get multiple workspaces",
    "parameterDescriptions": {
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "limit": "Results per page.\nThe number of objects to return per page. The value must be between 1 and 100.",
      "offset": "Offset token.\nAn offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results.\n*Note: You can only pass in an offset that was returned to you via a previously paginated request.*",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "getWorkspace": {
    "accessPath": [
      "getWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/workspaces/{workspace_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Get a workspace",
    "parameterDescriptions": {
      "workspace_gid": "Globally unique identifier for the workspace or organization.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "updateWorkspace": {
    "accessPath": [
      "updateWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/1.0/workspaces/{workspace_gid}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Update a workspace",
    "parameterDescriptions": {
      "workspace_gid": "Globally unique identifier for the workspace or organization.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "addUserForWorkspace": {
    "accessPath": [
      "addUserForWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/workspaces/{workspace_gid}/addUser",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "opt_fields"
    ],
    "encodings": {
      "query:opt_fields": {
        "explode": false
      }
    },
    "description": "Add a user to a workspace or organization",
    "parameterDescriptions": {
      "workspace_gid": "Globally unique identifier for the workspace or organization.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "opt_fields": "This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include."
    }
  },
  "removeUserForWorkspace": {
    "accessPath": [
      "removeUserForWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/1.0/workspaces/{workspace_gid}/removeUser",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty"
    ],
    "description": "Remove a user from a workspace or organization",
    "parameterDescriptions": {
      "workspace_gid": "Globally unique identifier for the workspace or organization.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging."
    }
  },
  "getWorkspaceEvents": {
    "accessPath": [
      "getWorkspaceEvents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/1.0/workspaces/{workspace_gid}/events",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace_gid"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "opt_pretty",
      "sync"
    ],
    "description": "Get workspace events",
    "parameterDescriptions": {
      "workspace_gid": "Globally unique identifier for the workspace or organization.",
      "opt_pretty": "Provides “pretty” output.\nProvides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging.",
      "sync": "A sync token received from the last request, or none on first sync. Events will be returned from the point in time that the sync token was generated.\n*Note: On your first request, omit the sync token. The response will be the same as for an expired sync token, and will include a new valid sync token. If the sync token is too old (which may happen from time to time) the API will return a `412 Precondition Failed` error, and include a fresh sync token in the response.*"
    }
  }
} satisfies ToolRuntimeMetadataMap;
