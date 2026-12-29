import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "getObject": {
    "accessPath": [
      "getObject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/objects/{collection}/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "collection",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get an object",
    "parameterDescriptions": {
      "collection": "The collection this object belongs to.",
      "id": "Unique identifier for the object."
    }
  },
  "setObject": {
    "accessPath": [
      "setObject"
    ],
    "bodyAllowsAdditionalProperties": true,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "channel_data",
      "locale",
      "name",
      "preferences",
      "timezone"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/objects/{collection}/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "collection",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Set an object",
    "parameterDescriptions": {
      "collection": "The collection this object belongs to.",
      "id": "Unique identifier for the object."
    }
  },
  "deleteObject": {
    "accessPath": [
      "deleteObject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/objects/{collection}/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "collection",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an object",
    "parameterDescriptions": {
      "collection": "The collection this object belongs to.",
      "id": "Unique identifier for the object."
    }
  },
  "markUserGuideAsInteracted (2)": {
    "accessPath": [
      "markUserGuideAsInteracted2"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "channel_id",
      "guide_id",
      "guide_key",
      "guide_step_ref",
      "metadata",
      "tenant"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/users/{user_id}/guides/messages/interacted",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Mark guide as interacted",
    "parameterDescriptions": {
      "user_id": "The unique identifier of the user."
    }
  },
  "processCensusRpcRequest": {
    "accessPath": [
      "processCensusRpcRequest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "id",
      "jsonrpc",
      "method",
      "params"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/integrations/census/custom-destination",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Process a Census RPC request"
  },
  "listSubscriptionsForUser": {
    "accessPath": [
      "listSubscriptionsForUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/users/{user_id}/subscriptions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include",
      "objects[]",
      "after",
      "before",
      "page_size"
    ],
    "description": "List user subscriptions",
    "parameterDescriptions": {
      "user_id": "The user ID to list subscriptions for.",
      "include": "Associated resources to include in the response.",
      "objects[]": "Only returns subscriptions for the specified object references.",
      "after": "The cursor to fetch entries after.",
      "before": "The cursor to fetch entries before.",
      "page_size": "The number of items per page (defaults to 50)."
    }
  },
  "cancelWorkflow (2)": {
    "accessPath": [
      "cancelWorkflow2"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "cancellation_key",
      "recipients"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/workflows/{key}/cancel",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "key"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Cancel workflow",
    "parameterDescriptions": {
      "key": "The key of the workflow to cancel."
    }
  },
  "markUserGuideAsArchived (2)": {
    "accessPath": [
      "markUserGuideAsArchived2"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "channel_id",
      "guide_id",
      "guide_key",
      "guide_step_ref",
      "is_final",
      "tenant",
      "unthrottled"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/users/{user_id}/guides/messages/archived",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Mark guide as archived",
    "parameterDescriptions": {
      "user_id": "The unique identifier of the user."
    }
  },
  "markUserGuideAsUnarchived": {
    "accessPath": [
      "markUserGuideAsUnarchived"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "guide_key",
      "tenant"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/users/{user_id}/guides/messages/archived",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Mark guide as unarchived",
    "parameterDescriptions": {
      "user_id": "The unique identifier of the user."
    }
  },
  "listMessages": {
    "accessPath": [
      "listMessages"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/messages",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "after",
      "before",
      "page_size",
      "tenant",
      "channel_id",
      "status",
      "engagement_status",
      "message_ids",
      "workflow_categories",
      "source",
      "workflow_run_id",
      "workflow_recipient_run_id",
      "trigger_data",
      "inserted_at.gt",
      "inserted_at.gte",
      "inserted_at.lt",
      "inserted_at.lte"
    ],
    "description": "List messages",
    "parameterDescriptions": {
      "after": "The cursor to fetch entries after.",
      "before": "The cursor to fetch entries before.",
      "page_size": "The number of items per page (defaults to 50).",
      "tenant": "Limits the results to items with the corresponding tenant.",
      "channel_id": "Limits the results to items with the corresponding channel ID.",
      "status": "Limits the results to messages with the given delivery status.",
      "engagement_status": "Limits the results to messages with the given engagement status.",
      "message_ids": "Limits the results to only the message IDs given (max 50). Note: when using this option, the results will be subject to any other filters applied to the query.",
      "workflow_categories": "Limits the results to messages related to any of the provided categories.",
      "source": "Limits the results to messages triggered by the given workflow key.",
      "workflow_run_id": "Limits the results to messages associated with the top-level workflow run ID returned by the workflow trigger request.",
      "workflow_recipient_run_id": "Limits the results to messages for a specific recipient's workflow run.",
      "trigger_data": "Limits the results to only messages that were generated with the given data. See [trigger data filtering](/api-reference/overview/trigger-data-filtering) for more information.",
      "inserted_at.gt": "Limits the results to items inserted after the given date.",
      "inserted_at.gte": "Limits the results to items inserted after or on the given date.",
      "inserted_at.lt": "Limits the results to items inserted before the given date.",
      "inserted_at.lte": "Limits the results to items inserted before or on the given date."
    }
  },
  "listChannelsForMsTeamsProvider": {
    "accessPath": [
      "listChannelsForMsTeamsProvider"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/providers/ms-teams/{channel_id}/channels",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "channel_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "ms_teams_tenant_object",
      "team_id",
      "query_options.$filter",
      "query_options.$select"
    ],
    "description": "List channels",
    "parameterDescriptions": {
      "channel_id": "The ID of the Knock Microsoft Teams channel to get channels for.",
      "ms_teams_tenant_object": "A JSON encoded string containing the Microsoft Teams tenant object reference.",
      "team_id": "Microsoft Teams team ID.",
      "query_options.$filter": "[OData param](https://learn.microsoft.com/en-us/graph/query-parameters) passed to the Microsoft Graph API to filter channels.",
      "query_options.$select": "[OData param](https://learn.microsoft.com/en-us/graph/query-parameters) passed to the Microsoft Graph API to select specific properties."
    }
  },
  "markMessageInteracted": {
    "accessPath": [
      "markMessageInteracted"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "metadata"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/messages/{message_id}/interacted",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "message_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Mark message as interacted",
    "parameterDescriptions": {
      "message_id": "The unique identifier for the message."
    }
  },
  "listMessageEvents": {
    "accessPath": [
      "listMessageEvents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/messages/{message_id}/events",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "message_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "after",
      "before",
      "page_size"
    ],
    "description": "List events",
    "parameterDescriptions": {
      "message_id": "The ID of the message to fetch events for.",
      "after": "The cursor to fetch entries after.",
      "before": "The cursor to fetch entries before.",
      "page_size": "The number of items per page (defaults to 50)."
    }
  },
  "listMessagesForUser": {
    "accessPath": [
      "listMessagesForUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/users/{user_id}/messages",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "after",
      "before",
      "page_size",
      "tenant",
      "channel_id",
      "status",
      "engagement_status",
      "message_ids",
      "workflow_categories",
      "source",
      "workflow_run_id",
      "workflow_recipient_run_id",
      "trigger_data",
      "inserted_at.gt",
      "inserted_at.gte",
      "inserted_at.lt",
      "inserted_at.lte"
    ],
    "description": "List user messages",
    "parameterDescriptions": {
      "after": "The cursor to fetch entries after.",
      "before": "The cursor to fetch entries before.",
      "page_size": "The number of items per page (defaults to 50).",
      "tenant": "Limits the results to items with the corresponding tenant.",
      "channel_id": "Limits the results to items with the corresponding channel ID.",
      "status": "Limits the results to messages with the given delivery status.",
      "engagement_status": "Limits the results to messages with the given engagement status.",
      "message_ids": "Limits the results to only the message IDs given (max 50). Note: when using this option, the results will be subject to any other filters applied to the query.",
      "workflow_categories": "Limits the results to messages related to any of the provided categories.",
      "source": "Limits the results to messages triggered by the given workflow key.",
      "workflow_run_id": "Limits the results to messages associated with the top-level workflow run ID returned by the workflow trigger request.",
      "workflow_recipient_run_id": "Limits the results to messages for a specific recipient's workflow run.",
      "trigger_data": "Limits the results to only messages that were generated with the given data. See [trigger data filtering](/api-reference/overview/trigger-data-filtering) for more information.",
      "inserted_at.gt": "Limits the results to items inserted after the given date.",
      "inserted_at.gte": "Limits the results to items inserted after or on the given date.",
      "inserted_at.lt": "Limits the results to items inserted before the given date.",
      "inserted_at.lte": "Limits the results to items inserted before or on the given date.",
      "user_id": "The user ID to list messages for."
    }
  },
  "slackProviderRevokeAccess": {
    "accessPath": [
      "slackProviderRevokeAccess"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/providers/slack/{channel_id}/revoke_access",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "channel_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "access_token_object"
    ],
    "description": "Revoke access",
    "parameterDescriptions": {
      "channel_id": "The ID of the Knock Slack channel to revoke access for.",
      "access_token_object": "A JSON encoded string containing the access token object reference."
    }
  },
  "bulkDeleteObjects": {
    "accessPath": [
      "bulkDeleteObjects"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "object_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/objects/{collection}/bulk/delete",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "collection"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Bulk delete objects",
    "parameterDescriptions": {
      "collection": "The collection this object belongs to."
    }
  },
  "listUserGuides": {
    "accessPath": [
      "listUserGuides"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/users/{user_id}/guides/{channel_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id",
      "channel_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "tenant",
      "data",
      "type"
    ],
    "description": "List guides",
    "parameterDescriptions": {
      "user_id": "The unique identifier of the user.",
      "channel_id": "The unique identifier for the channel.",
      "tenant": "The tenant ID to use for targeting and rendering guides.",
      "data": "The data (JSON encoded object) to use for targeting and rendering guides.",
      "type": "The type of guides to filter by."
    }
  },
  "listUserSchedules": {
    "accessPath": [
      "listUserSchedules"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/users/{user_id}/schedules",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "workflow",
      "tenant",
      "after",
      "before",
      "page_size"
    ],
    "description": "List user schedules",
    "parameterDescriptions": {
      "user_id": "The user ID to list schedules for.",
      "workflow": "The workflow key to filter schedules for.",
      "tenant": "The tenant ID to filter schedules for.",
      "after": "The cursor to fetch entries after.",
      "before": "The cursor to fetch entries before.",
      "page_size": "The number of items per page (defaults to 50)."
    }
  },
  "getMessageContents": {
    "accessPath": [
      "getMessageContents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/messages/{message_id}/content",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "message_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get message content",
    "parameterDescriptions": {
      "message_id": "The ID of the message to fetch contents of."
    }
  },
  "msTeamsProviderAuthCheck": {
    "accessPath": [
      "msTeamsProviderAuthCheck"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/providers/ms-teams/{channel_id}/auth_check",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "channel_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "ms_teams_tenant_object"
    ],
    "description": "Check auth",
    "parameterDescriptions": {
      "channel_id": "The ID of the Knock Microsoft Teams channel to check.",
      "ms_teams_tenant_object": "A JSON encoded string containing the Microsoft Teams tenant object reference."
    }
  },
  "msTeamsProviderRevokeAccess": {
    "accessPath": [
      "msTeamsProviderRevokeAccess"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/providers/ms-teams/{channel_id}/revoke_access",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "channel_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "ms_teams_tenant_object"
    ],
    "description": "Revoke access",
    "parameterDescriptions": {
      "channel_id": "The ID of the Knock Microsoft Teams channel to revoke access for.",
      "ms_teams_tenant_object": "A JSON encoded string containing the Microsoft Teams tenant object reference."
    }
  },
  "getUserInAppFeedSettings": {
    "accessPath": [
      "getUserInAppFeedSettings"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/users/{user_id}/feeds/{id}/settings",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get feed settings",
    "parameterDescriptions": {
      "user_id": "The unique identifier of the user.",
      "id": "The unique identifier for the channel."
    }
  },
  "resetUserGuideEngagement": {
    "accessPath": [
      "resetUserGuideEngagement"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "guide_key",
      "tenant"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/users/{user_id}/guides/engagements/reset",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Reset guide engagement",
    "parameterDescriptions": {
      "user_id": "The unique identifier of the user."
    }
  },
  "listObjectPreferenceSets": {
    "accessPath": [
      "listObjectPreferenceSets"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/objects/{collection}/{object_id}/preferences",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "object_id",
      "collection"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List preference sets",
    "parameterDescriptions": {
      "object_id": "Unique identifier for the object.",
      "collection": "The collection this object belongs to."
    }
  },
  "listMessageActivities": {
    "accessPath": [
      "listMessageActivities"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/messages/{message_id}/activities",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "message_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "trigger_data",
      "after",
      "before",
      "page_size"
    ],
    "description": "List activities",
    "parameterDescriptions": {
      "message_id": "The ID of the message to fetch activities for.",
      "trigger_data": "The trigger data to filter activities by.",
      "after": "The cursor to fetch entries after.",
      "before": "The cursor to fetch entries before.",
      "page_size": "The number of items per page (defaults to 50)."
    }
  },
  "listTenants": {
    "accessPath": [
      "listTenants"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/tenants",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "tenant_id",
      "name",
      "after",
      "before",
      "page_size"
    ],
    "description": "List tenants",
    "parameterDescriptions": {
      "tenant_id": "Filter tenants by ID.",
      "name": "Filter tenants by name.",
      "after": "The cursor to fetch entries after.",
      "before": "The cursor to fetch entries before.",
      "page_size": "The number of items per page (defaults to 50)."
    }
  },
  "listMessagesForObject": {
    "accessPath": [
      "listMessagesForObject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/objects/{collection}/{id}/messages",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "collection",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "after",
      "before",
      "page_size",
      "tenant",
      "channel_id",
      "status",
      "engagement_status",
      "message_ids",
      "workflow_categories",
      "source",
      "workflow_run_id",
      "workflow_recipient_run_id",
      "trigger_data",
      "inserted_at.gt",
      "inserted_at.gte",
      "inserted_at.lt",
      "inserted_at.lte"
    ],
    "description": "List messages",
    "parameterDescriptions": {
      "after": "The cursor to fetch entries after.",
      "before": "The cursor to fetch entries before.",
      "page_size": "The number of items per page (defaults to 50).",
      "tenant": "Limits the results to items with the corresponding tenant.",
      "channel_id": "Limits the results to items with the corresponding channel ID.",
      "status": "Limits the results to messages with the given delivery status.",
      "engagement_status": "Limits the results to messages with the given engagement status.",
      "message_ids": "Limits the results to only the message IDs given (max 50). Note: when using this option, the results will be subject to any other filters applied to the query.",
      "workflow_categories": "Limits the results to messages related to any of the provided categories.",
      "source": "Limits the results to messages triggered by the given workflow key.",
      "workflow_run_id": "Limits the results to messages associated with the top-level workflow run ID returned by the workflow trigger request.",
      "workflow_recipient_run_id": "Limits the results to messages for a specific recipient's workflow run.",
      "trigger_data": "Limits the results to only messages that were generated with the given data. See [trigger data filtering](/api-reference/overview/trigger-data-filtering) for more information.",
      "inserted_at.gt": "Limits the results to items inserted after the given date.",
      "inserted_at.gte": "Limits the results to items inserted after or on the given date.",
      "inserted_at.lt": "Limits the results to items inserted before the given date.",
      "inserted_at.lte": "Limits the results to items inserted before or on the given date.",
      "collection": "The collection this object belongs to.",
      "id": "Unique identifier for the object."
    }
  },
  "triggerWorkflow (2)": {
    "accessPath": [
      "triggerWorkflow2"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "actor",
      "cancellation_key",
      "data",
      "name",
      "recipients"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/notify",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Trigger workflow",
    "parameterDescriptions": {
      "Idempotency-Key": "A unique key, up to 255 characters, that you generate for this request. If you retry the request with the same key within the idempotency window (24 hours by default), Knock returns the original response instead of processing the request again. See [idempotent requests](/api-reference/overview/idempotent-requests)."
    }
  },
  "batchMarkMessagesAsArchived": {
    "accessPath": [
      "batchMarkMessagesAsArchived"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "message_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/messages/batch/archived",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Mark messages as archived"
  },
  "listUserInAppFeedItems": {
    "accessPath": [
      "listUserInAppFeedItems"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/users/{user_id}/feeds/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "status",
      "source",
      "tenant",
      "has_tenant",
      "workflow_categories",
      "archived",
      "trigger_data",
      "locale",
      "exclude",
      "mode",
      "after",
      "before",
      "page_size",
      "inserted_at.gt",
      "inserted_at.gte",
      "inserted_at.lt",
      "inserted_at.lte"
    ],
    "description": "List feed items",
    "parameterDescriptions": {
      "user_id": "The unique identifier of the user.",
      "id": "The unique identifier for the channel.",
      "status": "The status of the feed items.",
      "source": "The workflow key associated with the message in the feed.",
      "tenant": "The tenant associated with the feed items.",
      "has_tenant": "Whether the feed items have a tenant.",
      "workflow_categories": "The workflow categories of the feed items.",
      "archived": "The archived status of the feed items.",
      "trigger_data": "The trigger data of the feed items (as a JSON string).",
      "locale": "The locale to render the feed items in. Must be in the IETF 5646 format (e.g. `en-US`). When not provided, will default to the locale that the feed items were rendered in. Only available for enterprise plan customers using custom translations.",
      "exclude": "Comma-separated list of field paths to exclude from the response. Use dot notation for nested fields (e.g., `entries.archived_at`). Limited to 3 levels deep.",
      "mode": "The mode to render the feed items in. Can be `compact` or `rich`. Defaults to `rich`. When `mode` is `compact`, feed items will not have `activities` and `total_activities` fields; the `data` field will not include nested arrays and objects; and the `actors` field will only have up to one actor.",
      "after": "The cursor to fetch entries after.",
      "before": "The cursor to fetch entries before.",
      "page_size": "The number of items per page (defaults to 50).",
      "inserted_at.gt": "Limits the results to items inserted after the given date.",
      "inserted_at.gte": "Limits the results to items inserted after or on the given date.",
      "inserted_at.lt": "Limits the results to items inserted before the given date.",
      "inserted_at.lte": "Limits the results to items inserted before or on the given date."
    }
  },
  "batchMarkMessagesAsUnarchived": {
    "accessPath": [
      "batchMarkMessagesAsUnarchived"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "message_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/messages/batch/unarchived",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Mark messages as unarchived"
  },
  "listTeamsForMsTeamsProvider": {
    "accessPath": [
      "listTeamsForMsTeamsProvider"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/providers/ms-teams/{channel_id}/teams",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "channel_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "ms_teams_tenant_object",
      "query_options.$filter",
      "query_options.$select",
      "query_options.$top",
      "query_options.$skiptoken"
    ],
    "description": "List teams",
    "parameterDescriptions": {
      "channel_id": "The ID of the Knock Microsoft Teams channel to get teams for.",
      "ms_teams_tenant_object": "A JSON encoded string containing the Microsoft Teams tenant object reference.",
      "query_options.$filter": "[OData param](https://learn.microsoft.com/en-us/graph/query-parameters) passed to the Microsoft Graph API to filter teams.",
      "query_options.$select": "[OData param](https://learn.microsoft.com/en-us/graph/query-parameters) passed to the Microsoft Graph API to select fields on a team.",
      "query_options.$top": "[OData param](https://learn.microsoft.com/en-us/graph/query-parameters) passed to the Microsoft Graph API to limit the number of teams returned.",
      "query_options.$skiptoken": "[OData param](https://learn.microsoft.com/en-us/graph/query-parameters) passed to the Microsoft Graph API to retrieve the next page of results."
    }
  },
  "mergeUser": {
    "accessPath": [
      "mergeUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "from_user_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/users/{user_id}/merge",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Merge users",
    "parameterDescriptions": {
      "user_id": "The id of the user to merge into."
    }
  },
  "bulkDeleteSubscriptions": {
    "accessPath": [
      "bulkDeleteSubscriptions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "subscriptions"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/objects/{collection}/bulk/subscriptions/delete",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "collection"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Bulk delete subscriptions",
    "parameterDescriptions": {
      "collection": "The collection this object belongs to."
    }
  },
  "listObjects": {
    "accessPath": [
      "listObjects"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/objects/{collection}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "collection"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "after",
      "before",
      "page_size",
      "include"
    ],
    "description": "List objects in a collection",
    "parameterDescriptions": {
      "after": "The cursor to fetch entries after.",
      "before": "The cursor to fetch entries before.",
      "page_size": "The number of items per page (defaults to 50).",
      "collection": "The collection this object belongs to.",
      "include": "Includes preferences of the objects in the response."
    }
  },
  "listUsers": {
    "accessPath": [
      "listUsers"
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
    "queryParameterKeys": [
      "include",
      "order",
      "after",
      "before",
      "page_size"
    ],
    "description": "List users",
    "parameterDescriptions": {
      "include": "Associated resources to include in the response.",
      "order": "Sort by insertion order. Pass `asc` for oldest first, or `desc` for newest first. Defaults to oldest first when omitted.",
      "after": "The cursor to fetch entries after.",
      "before": "The cursor to fetch entries before.",
      "page_size": "The number of items per page (defaults to 50)."
    }
  },
  "getWorkflowRecipientRun": {
    "accessPath": [
      "getWorkflowRecipientRun"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/workflow_recipient_runs/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a workflow recipient run",
    "parameterDescriptions": {
      "id": "The unique identifier for the workflow recipient run (per-recipient)."
    }
  },
  "markMessageSeen": {
    "accessPath": [
      "markMessageSeen"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/messages/{message_id}/seen",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "message_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Mark message as seen",
    "parameterDescriptions": {
      "message_id": "The unique identifier for the message."
    }
  },
  "markMessageUnseen (2)": {
    "accessPath": [
      "markMessageUnseen2"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/messages/{message_id}/seen",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "message_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Mark message as unseen",
    "parameterDescriptions": {
      "message_id": "The unique identifier for the message."
    }
  },
  "slackProviderAuthCheck": {
    "accessPath": [
      "slackProviderAuthCheck"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/providers/slack/{channel_id}/auth_check",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "channel_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "access_token_object"
    ],
    "description": "Check auth",
    "parameterDescriptions": {
      "channel_id": "The ID of the Knock Slack channel to check.",
      "access_token_object": "A JSON encoded string containing the access token object reference."
    }
  },
  "bulkDeleteUsers": {
    "accessPath": [
      "bulkDeleteUsers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "user_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/users/bulk/delete",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Bulk delete users"
  },
  "cancelWorkflow": {
    "accessPath": [
      "cancelWorkflow"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "cancellation_key",
      "name",
      "recipients"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/notify/cancel",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Cancel workflow"
  },
  "bulkIdentifyUsers": {
    "accessPath": [
      "bulkIdentifyUsers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "users"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/users/bulk/identify",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Bulk identify users"
  },
  "bulkSetTenants": {
    "accessPath": [
      "bulkSetTenants"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "tenants"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/tenants/bulk/set",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Bulk set tenants"
  },
  "listAudienceMembers": {
    "accessPath": [
      "listAudienceMembers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/audiences/{key}/members",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "key"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "after",
      "before",
      "page_size"
    ],
    "description": "List members",
    "parameterDescriptions": {
      "key": "The key of the audience.",
      "after": "The cursor to fetch entries after.",
      "before": "The cursor to fetch entries before. Static audiences only.",
      "page_size": "The number of members per page (defaults to 25). Static audiences return at most 25 members per page, and dynamic audiences return at most 1,000. A larger value returns the maximum. For dynamic audiences, set `page_size` up to 1,000 to list many members."
    }
  },
  "addAudienceMembers": {
    "accessPath": [
      "addAudienceMembers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "members"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/audiences/{key}/members",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "key"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "create_audience"
    ],
    "description": "Add members",
    "parameterDescriptions": {
      "key": "The key of the audience.",
      "create_audience": "Create the audience if it does not exist."
    }
  },
  "removeAudienceMembers": {
    "accessPath": [
      "removeAudienceMembers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "members"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/audiences/{key}/members",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "key"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove members",
    "parameterDescriptions": {
      "key": "The key of the audience."
    }
  },
  "archiveMessage": {
    "accessPath": [
      "archiveMessage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/messages/{message_id}/archived",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "message_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Archive message",
    "parameterDescriptions": {
      "message_id": "The unique identifier for the message."
    }
  },
  "unarchiveMessage (2)": {
    "accessPath": [
      "unarchiveMessage2"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/messages/{message_id}/archived",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "message_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Unarchive message",
    "parameterDescriptions": {
      "message_id": "The unique identifier for the message."
    }
  },
  "triggerWorkflow": {
    "accessPath": [
      "triggerWorkflow"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "actor",
      "cancellation_key",
      "data",
      "recipients",
      "settings",
      "tenant"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/workflows/{key}/trigger",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "key"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Trigger workflow",
    "parameterDescriptions": {
      "key": "Key of the workflow to trigger.",
      "Idempotency-Key": "A unique key, up to 255 characters, that you generate for this request. If you retry the request with the same key within the idempotency window (24 hours by default), Knock returns the original response instead of processing the request again. See [idempotent requests](/api-reference/overview/idempotent-requests)."
    }
  },
  "markUserGuideAsArchived": {
    "accessPath": [
      "markUserGuideAsArchived"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "channel_id",
      "guide_id",
      "guide_key",
      "guide_step_ref",
      "is_final",
      "tenant",
      "unthrottled"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/users/{user_id}/guides/messages/{message_id}/archived",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id",
      "message_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Mark guide as archived",
    "parameterDescriptions": {
      "user_id": "The unique identifier of the user."
    }
  },
  "bulkDeleteTenants": {
    "accessPath": [
      "bulkDeleteTenants"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/tenants/bulk/delete",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "tenant_ids"
    ],
    "description": "Bulk delete tenants",
    "parameterDescriptions": {
      "tenant_ids": "The IDs of the tenants to delete."
    }
  },
  "markMessageUnread (2)": {
    "accessPath": [
      "markMessageUnread2"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/messages/{message_id}/unread",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "message_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Mark message as unread",
    "parameterDescriptions": {
      "message_id": "The unique identifier for the message."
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
    "routeTemplate": "/v1/users/{user_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get user",
    "parameterDescriptions": {
      "user_id": "The ID of the user to retrieve."
    }
  },
  "identifyUser": {
    "accessPath": [
      "identifyUser"
    ],
    "bodyAllowsAdditionalProperties": true,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "avatar",
      "channel_data",
      "created_at",
      "email",
      "locale",
      "name",
      "phone_number",
      "preferences",
      "timezone"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/users/{user_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Identify user",
    "parameterDescriptions": {
      "user_id": "The unique identifier of the user."
    }
  },
  "deleteUser": {
    "accessPath": [
      "deleteUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/users/{user_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete user",
    "parameterDescriptions": {
      "user_id": "The ID of the user to delete."
    }
  },
  "batchMarkMessagesAsInteracted": {
    "accessPath": [
      "batchMarkMessagesAsInteracted"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "message_ids",
      "metadata"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/messages/batch/interacted",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Mark messages as interacted"
  },
  "getTenant": {
    "accessPath": [
      "getTenant"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/tenants/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "resolve_full_preference_settings"
    ],
    "description": "Get a tenant",
    "parameterDescriptions": {
      "id": "The unique identifier for the tenant.",
      "resolve_full_preference_settings": "When true, merges environment-level default preferences into the tenant's `settings.preference_set` field before returning the response. Defaults to false."
    }
  },
  "setTenant": {
    "accessPath": [
      "setTenant"
    ],
    "bodyAllowsAdditionalProperties": true,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "channel_data",
      "name",
      "settings"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/tenants/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "resolve_full_preference_settings"
    ],
    "description": "Set a tenant",
    "parameterDescriptions": {
      "id": "The unique identifier for the tenant.",
      "resolve_full_preference_settings": "When true, merges environment-level default preferences into the tenant's `settings.preference_set` field before returning the response. Defaults to false."
    }
  },
  "deleteTenant": {
    "accessPath": [
      "deleteTenant"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/tenants/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a tenant",
    "parameterDescriptions": {
      "id": "The unique identifier for the tenant."
    }
  },
  "markUserGuideAsSeen (2)": {
    "accessPath": [
      "markUserGuideAsSeen2"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "channel_id",
      "content",
      "data",
      "guide_id",
      "guide_key",
      "guide_step_ref",
      "tenant"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/users/{user_id}/guides/messages/seen",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Mark guide as seen",
    "parameterDescriptions": {
      "user_id": "The unique identifier of the user."
    }
  },
  "markMessageUnseen": {
    "accessPath": [
      "markMessageUnseen"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/messages/{message_id}/unseen",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "message_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Mark message as unseen",
    "parameterDescriptions": {
      "message_id": "The unique identifier for the message."
    }
  },
  "listSubscriptionsForObject": {
    "accessPath": [
      "listSubscriptionsForObject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/objects/{collection}/{object_id}/subscriptions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "object_id",
      "collection"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "mode",
      "include",
      "recipients[]",
      "objects[]",
      "after",
      "before",
      "page_size"
    ],
    "description": "List subscriptions",
    "parameterDescriptions": {
      "mode": "Mode of the request. `recipient` to list the objects that the provided object is subscribed to, `object` to list the recipients that subscribe to the provided object.",
      "include": "Additional fields to include in the response.",
      "recipients[]": "Recipients to filter by (only used if mode is `object`).",
      "objects[]": "Objects to filter by (only used if mode is `recipient`).",
      "object_id": "Unique identifier for the object.",
      "collection": "The collection this object belongs to.",
      "after": "The cursor to fetch entries after.",
      "before": "The cursor to fetch entries before.",
      "page_size": "The number of items per page (defaults to 50)."
    }
  },
  "addSubscriptionsForObject": {
    "accessPath": [
      "addSubscriptionsForObject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "properties",
      "recipients"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/objects/{collection}/{object_id}/subscriptions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "object_id",
      "collection"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add subscriptions",
    "parameterDescriptions": {
      "object_id": "Unique identifier for the object.",
      "collection": "The collection this object belongs to."
    }
  },
  "deleteSubscriptionsForObject": {
    "accessPath": [
      "deleteSubscriptionsForObject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "recipients"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/objects/{collection}/{object_id}/subscriptions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "object_id",
      "collection"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete subscriptions",
    "parameterDescriptions": {
      "object_id": "Unique identifier for the object.",
      "collection": "The collection this object belongs to."
    }
  },
  "markMessageRead": {
    "accessPath": [
      "markMessageRead"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/messages/{message_id}/read",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "message_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Mark message as read",
    "parameterDescriptions": {
      "message_id": "The unique identifier for the message."
    }
  },
  "markMessageUnread": {
    "accessPath": [
      "markMessageUnread"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/messages/{message_id}/read",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "message_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Mark message as unread",
    "parameterDescriptions": {
      "message_id": "The unique identifier for the message."
    }
  },
  "getPreferenceCenterConfig": {
    "accessPath": [
      "getPreferenceCenterConfig"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/users/{user_id}/preference_center/config",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get preference center config",
    "parameterDescriptions": {
      "user_id": "The unique identifier of the user."
    }
  },
  "getUserChannelData": {
    "accessPath": [
      "getUserChannelData"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/users/{user_id}/channel_data/{channel_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id",
      "channel_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get channel data",
    "parameterDescriptions": {
      "user_id": "The unique identifier of the user.",
      "channel_id": "The unique identifier for the channel."
    }
  },
  "setUserChannelData": {
    "accessPath": [
      "setUserChannelData"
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
    "routeTemplate": "/v1/users/{user_id}/channel_data/{channel_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id",
      "channel_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Set channel data",
    "parameterDescriptions": {
      "user_id": "The unique identifier of the user.",
      "channel_id": "The unique identifier for the channel."
    }
  },
  "unsetUserChannelData": {
    "accessPath": [
      "unsetUserChannelData"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/users/{user_id}/channel_data/{channel_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id",
      "channel_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Unset channel data",
    "parameterDescriptions": {
      "user_id": "The unique identifier of the user.",
      "channel_id": "The unique identifier for the channel."
    }
  },
  "listSchedules": {
    "accessPath": [
      "listSchedules"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/schedules",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "workflow",
      "recipients[]",
      "tenant",
      "after",
      "before",
      "page_size"
    ],
    "description": "List schedules",
    "parameterDescriptions": {
      "workflow": "Filter by workflow key.",
      "recipients[]": "Filter by recipient references.",
      "tenant": "Filter by tenant ID.",
      "after": "The cursor to fetch entries after.",
      "before": "The cursor to fetch entries before.",
      "page_size": "The number of items per page (defaults to 50)."
    }
  },
  "createSchedules": {
    "accessPath": [
      "createSchedules"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "actor",
      "data",
      "ending_at",
      "recipients",
      "repeats",
      "scheduled_at",
      "tenant",
      "workflow"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/schedules",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create schedules"
  },
  "updateSchedules": {
    "accessPath": [
      "updateSchedules"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "actor",
      "data",
      "ending_at",
      "repeats",
      "schedule_ids",
      "scheduled_at",
      "tenant"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/schedules",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update schedules"
  },
  "deleteSchedules": {
    "accessPath": [
      "deleteSchedules"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "schedule_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/schedules",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete schedules"
  },
  "getObjectPreferenceSet": {
    "accessPath": [
      "getObjectPreferenceSet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/objects/{collection}/{object_id}/preferences/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "object_id",
      "collection",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get object preference set",
    "parameterDescriptions": {
      "object_id": "Unique identifier for the object.",
      "collection": "The collection this object belongs to.",
      "id": "Unique identifier for the preference set."
    }
  },
  "updateObjectPreferenceSet": {
    "accessPath": [
      "updateObjectPreferenceSet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "__persistence_strategy__",
      "categories",
      "channel_types",
      "channels",
      "commercial_subscribed",
      "workflows"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/objects/{collection}/{object_id}/preferences/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "object_id",
      "collection",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a preference set",
    "parameterDescriptions": {
      "object_id": "Unique identifier for the object.",
      "collection": "The collection this object belongs to.",
      "id": "Unique identifier for the preference set."
    }
  },
  "deleteObjectPreferenceSet": {
    "accessPath": [
      "deleteObjectPreferenceSet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/objects/{collection}/{object_id}/preferences/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "object_id",
      "collection",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete object preference set",
    "parameterDescriptions": {
      "object_id": "Unique identifier for the object.",
      "collection": "The collection this object belongs to.",
      "id": "Unique identifier for the preference set."
    }
  },
  "markUserGuideAsSeen": {
    "accessPath": [
      "markUserGuideAsSeen"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "channel_id",
      "content",
      "data",
      "guide_id",
      "guide_key",
      "guide_step_ref",
      "tenant"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/users/{user_id}/guides/messages/{message_id}/seen",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id",
      "message_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Mark guide as seen",
    "parameterDescriptions": {
      "user_id": "The unique identifier of the user."
    }
  },
  "bulkSetObjects": {
    "accessPath": [
      "bulkSetObjects"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "objects"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/objects/{collection}/bulk/set",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "collection"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Bulk set objects",
    "parameterDescriptions": {
      "collection": "The collection this object belongs to."
    }
  },
  "processHightouchRpcRequest": {
    "accessPath": [
      "processHightouchRpcRequest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "id",
      "jsonrpc",
      "method",
      "params"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/integrations/hightouch/embedded-destination",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Process a Hightouch RPC request"
  },
  "batchMarkMessagesAsUnseen": {
    "accessPath": [
      "batchMarkMessagesAsUnseen"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "message_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/messages/batch/unseen",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Mark messages as unseen"
  },
  "listObjectSchedules": {
    "accessPath": [
      "listObjectSchedules"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/objects/{collection}/{id}/schedules",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id",
      "collection"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "tenant",
      "workflow",
      "after",
      "before",
      "page_size"
    ],
    "description": "List object schedules",
    "parameterDescriptions": {
      "id": "The ID of the object to list schedules for.",
      "collection": "The collection of the object to list schedules for.",
      "tenant": "Filter schedules by tenant id.",
      "workflow": "Filter schedules by workflow id.",
      "after": "The cursor to fetch entries after.",
      "before": "The cursor to fetch entries before.",
      "page_size": "The number of items per page (defaults to 50)."
    }
  },
  "bulkCreateSchedules": {
    "accessPath": [
      "bulkCreateSchedules"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "schedules"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/schedules/bulk/create",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create schedules in bulk"
  },
  "getObjectChannelData": {
    "accessPath": [
      "getObjectChannelData"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/objects/{collection}/{object_id}/channel_data/{channel_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "object_id",
      "collection",
      "channel_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get channel data",
    "parameterDescriptions": {
      "object_id": "Unique identifier for the object.",
      "collection": "The collection this object belongs to.",
      "channel_id": "The unique identifier for the channel."
    }
  },
  "setObjectChannelData": {
    "accessPath": [
      "setObjectChannelData"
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
    "routeTemplate": "/v1/objects/{collection}/{object_id}/channel_data/{channel_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "object_id",
      "collection",
      "channel_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Set channel data",
    "parameterDescriptions": {
      "object_id": "Unique identifier for the object.",
      "collection": "The collection this object belongs to.",
      "channel_id": "The unique identifier for the channel."
    }
  },
  "unsetObjectChannelData": {
    "accessPath": [
      "unsetObjectChannelData"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/objects/{collection}/{object_id}/channel_data/{channel_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "object_id",
      "collection",
      "channel_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Unset channel data",
    "parameterDescriptions": {
      "object_id": "Unique identifier for the object.",
      "collection": "The collection this object belongs to.",
      "channel_id": "The unique identifier for the channel."
    }
  },
  "batchMarkMessagesAsUnread": {
    "accessPath": [
      "batchMarkMessagesAsUnread"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "message_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/messages/batch/unread",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Mark messages as unread"
  },
  "listChannelsForSlackProvider": {
    "accessPath": [
      "listChannelsForSlackProvider"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/providers/slack/{channel_id}/channels",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "channel_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "access_token_object",
      "query_options.cursor",
      "query_options.limit",
      "query_options.exclude_archived",
      "query_options.types",
      "query_options.team_id"
    ],
    "description": "List channels",
    "parameterDescriptions": {
      "channel_id": "The ID of the Knock Slack channel to get channels for.",
      "access_token_object": "A JSON encoded string containing the access token object reference.",
      "query_options.cursor": "Paginate through collections of data by setting the cursor parameter to a next_cursor attribute returned by a previous request's response_metadata. Default value fetches the first \"page\" of the collection.",
      "query_options.limit": "The maximum number of channels to return. Defaults to 200.",
      "query_options.exclude_archived": "Set to true to exclude archived channels from the list. Defaults to `true` when not explicitly provided.",
      "query_options.types": "Mix and match channel types by providing a comma-separated list of any combination of public_channel, private_channel, mpim, im. Defaults to `\"public_channel,private_channel\"`. If the user's Slack ID is unavailable, this option is ignored and only public channels are returned.",
      "query_options.team_id": "Encoded team ID (T1234) to list channels in, required if org token is used."
    }
  },
  "listWorkflowRecipientRuns": {
    "accessPath": [
      "listWorkflowRecipientRuns"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/workflow_recipient_runs",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "after",
      "before",
      "page_size",
      "workflow",
      "status",
      "tenant",
      "has_errors",
      "recipient",
      "starting_at",
      "ending_at"
    ],
    "description": "List workflow recipient runs",
    "parameterDescriptions": {
      "after": "The cursor to fetch entries after.",
      "before": "The cursor to fetch entries before.",
      "page_size": "The number of items per page (defaults to 50).",
      "workflow": "Limits the results to workflow recipient runs for the given workflow key.",
      "status": "Limits the results to workflow recipient runs with the given status.",
      "tenant": "Limits the results to workflow recipient runs for the given tenant.",
      "has_errors": "Limits the results to workflow recipient runs that have errors.",
      "recipient": "Limits the results to workflow recipient runs for the given recipient. Accepts a user ID string or an object reference with `id` and `collection`.",
      "starting_at": "Limits the results to workflow recipient runs started after the given date.",
      "ending_at": "Limits the results to workflow recipient runs started before the given date."
    }
  },
  "batchMarkMessagesAsSeen": {
    "accessPath": [
      "batchMarkMessagesAsSeen"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "message_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/messages/batch/seen",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Mark messages as seen"
  },
  "bulkSetUserPreferences": {
    "accessPath": [
      "bulkSetUserPreferences"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "preferences",
      "user_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/users/bulk/preferences",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Bulk set preferences"
  },
  "batchMarkMessagesAsRead": {
    "accessPath": [
      "batchMarkMessagesAsRead"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "message_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/messages/batch/read",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Mark messages as read"
  },
  "batchGetMessageContents": {
    "accessPath": [
      "batchGetMessageContents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/messages/batch/content",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "message_ids"
    ],
    "description": "Batch get message contents",
    "parameterDescriptions": {
      "message_ids": "The IDs of the messages to fetch contents of."
    }
  },
  "listMessageDeliveryLogs": {
    "accessPath": [
      "listMessageDeliveryLogs"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/messages/{message_id}/delivery_logs",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "message_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "after",
      "before",
      "page_size"
    ],
    "description": "List delivery logs",
    "parameterDescriptions": {
      "message_id": "The ID of the message to fetch delivery logs for.",
      "after": "The cursor to fetch entries after.",
      "before": "The cursor to fetch entries before.",
      "page_size": "The number of items per page (defaults to 50)."
    }
  },
  "markUserGuideAsInteracted": {
    "accessPath": [
      "markUserGuideAsInteracted"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "channel_id",
      "guide_id",
      "guide_key",
      "guide_step_ref",
      "metadata",
      "tenant"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/users/{user_id}/guides/messages/{message_id}/interacted",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id",
      "message_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Mark guide as interacted",
    "parameterDescriptions": {
      "user_id": "The unique identifier of the user."
    }
  },
  "getMessage": {
    "accessPath": [
      "getMessage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/messages/{message_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "message_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get message",
    "parameterDescriptions": {
      "message_id": "The unique identifier for the message."
    }
  },
  "bulkUpdateMessagesForChannel": {
    "accessPath": [
      "bulkUpdateMessagesForChannel"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "archived",
      "delivery_status",
      "engagement_status",
      "has_tenant",
      "newer_than",
      "older_than",
      "recipient_ids",
      "tenants",
      "trigger_data",
      "workflows"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/channels/{channel_id}/messages/bulk/{action}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "channel_id",
      "action"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Bulk update message statuses for channel",
    "parameterDescriptions": {
      "channel_id": "The ID of the channel to update messages for.",
      "action": "The target status to be applied to the messages."
    }
  },
  "unarchiveMessage": {
    "accessPath": [
      "unarchiveMessage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/messages/{message_id}/unarchived",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "message_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Unarchive message",
    "parameterDescriptions": {
      "message_id": "The unique identifier for the message."
    }
  },
  "getBulkOperation": {
    "accessPath": [
      "getBulkOperation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/bulk_operations/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get bulk operation",
    "parameterDescriptions": {
      "id": "The ID of the bulk operation to retrieve."
    }
  },
  "listUserPreferenceSets": {
    "accessPath": [
      "listUserPreferenceSets"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/users/{user_id}/preferences",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List user preference sets",
    "parameterDescriptions": {
      "user_id": "The unique identifier of the user."
    }
  },
  "getUserPreferenceSet": {
    "accessPath": [
      "getUserPreferenceSet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/users/{user_id}/preferences/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "tenant"
    ],
    "description": "Get user preference set",
    "parameterDescriptions": {
      "user_id": "The unique identifier of the user.",
      "id": "Unique identifier for the preference set.",
      "tenant": "The unique identifier for the tenant."
    }
  },
  "updateUserPreferenceSet": {
    "accessPath": [
      "updateUserPreferenceSet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "__persistence_strategy__",
      "categories",
      "channel_types",
      "channels",
      "commercial_subscribed",
      "workflows"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/users/{user_id}/preferences/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update user preference set",
    "parameterDescriptions": {
      "user_id": "The unique identifier of the user.",
      "id": "Unique identifier for the preference set."
    }
  },
  "deleteUserPreferenceSet": {
    "accessPath": [
      "deleteUserPreferenceSet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/users/{user_id}/preferences/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete user preference set",
    "parameterDescriptions": {
      "user_id": "The unique identifier of the user.",
      "id": "Unique identifier for the preference set."
    }
  },
  "bulkAddSubscriptions": {
    "accessPath": [
      "bulkAddSubscriptions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "subscriptions"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/objects/{collection}/bulk/subscriptions/add",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "collection"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Bulk add subscriptions",
    "parameterDescriptions": {
      "collection": "The collection this object belongs to."
    }
  },
  "generatePreferenceCenterSignedUrl": {
    "accessPath": [
      "generatePreferenceCenterSignedUrl"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/users/{user_id}/preference_center/signed_url",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "user_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create preference center signed URL",
    "parameterDescriptions": {
      "user_id": "The unique identifier of the user."
    }
  }
} satisfies ToolRuntimeMetadataMap;
