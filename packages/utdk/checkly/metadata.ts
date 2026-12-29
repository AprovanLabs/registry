import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "accounts/list": {
    "accessPath": [
      "accounts",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "GET",
    "routeTemplate": "/v1/accounts",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Fetch user accounts",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general"
    }
  },
  "accounts/listMe": {
    "accessPath": [
      "accounts",
      "listMe"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "GET",
    "routeTemplate": "/v1/accounts/me",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Fetch current account details",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general"
    }
  },
  "accounts/listMeEntitlements": {
    "accessPath": [
      "accounts",
      "listMeEntitlements"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "GET",
    "routeTemplate": "/v1/accounts/me/entitlements",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Fetch current account entitlements",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general"
    }
  },
  "accounts/listMeMembers": {
    "accessPath": [
      "accounts",
      "listMeMembers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/accounts/me/members",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List current account members and pending invites"
  },
  "accounts/get": {
    "accessPath": [
      "accounts",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "GET",
    "routeTemplate": "/v1/accounts/{accountId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "accountId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Fetch a given account details",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general"
    }
  },
  "accounts/listEntitlements": {
    "accessPath": [
      "accounts",
      "listEntitlements"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "GET",
    "routeTemplate": "/v1/accounts/{accountId}/entitlements",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "accountId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Fetch account entitlements",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general"
    }
  },
  "accounts/listMembers": {
    "accessPath": [
      "accounts",
      "listMembers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/accounts/{accountId}/members",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "accountId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List account members and pending invites"
  },
  "alertChannels/list": {
    "accessPath": [
      "alertChannels",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "GET",
    "routeTemplate": "/v1/alert-channels",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "page"
    ],
    "description": "List all alert channels",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general",
      "limit": "Limit the number of results",
      "page": "Page number"
    }
  },
  "alertChannels/create": {
    "accessPath": [
      "alertChannels",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "subscriptions",
      "type",
      "config",
      "sendRecovery",
      "sendFailure",
      "sendDegraded",
      "sslExpiry",
      "sslExpiryThreshold",
      "autoSubscribe"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "POST",
    "routeTemplate": "/v1/alert-channels",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an alert channel",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general"
    }
  },
  "alertChannels/get": {
    "accessPath": [
      "alertChannels",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "GET",
    "routeTemplate": "/v1/alert-channels/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve an alert channel",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general"
    }
  },
  "alertChannels/replace": {
    "accessPath": [
      "alertChannels",
      "replace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "subscriptions",
      "type",
      "config",
      "sendRecovery",
      "sendFailure",
      "sendDegraded",
      "sslExpiry",
      "sslExpiryThreshold",
      "autoSubscribe"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "PUT",
    "routeTemplate": "/v1/alert-channels/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an alert channel",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general"
    }
  },
  "alertChannels/delete": {
    "accessPath": [
      "alertChannels",
      "delete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "DELETE",
    "routeTemplate": "/v1/alert-channels/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an alert channel",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general"
    }
  },
  "alertChannels/setSubscriptions": {
    "accessPath": [
      "alertChannels",
      "setSubscriptions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "checkId",
      "groupId",
      "activated"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "PUT",
    "routeTemplate": "/v1/alert-channels/{id}/subscriptions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update the subscriptions of an alert channel",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general"
    }
  },
  "checkGroups/list": {
    "accessPath": [
      "checkGroups",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "GET",
    "routeTemplate": "/v1/check-groups",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "page",
      "tag",
      "name"
    ],
    "description": "List all check groups",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general",
      "limit": "Limit the number of results",
      "page": "Page number",
      "tag": "Filters check groups by tags. Returns check groups that have at least one of the specified tags.",
      "name": "Filters check groups by exact name match. Accepts one or more names and returns groups that match any of the specified names."
    }
  },
  "checkGroups/getChecks": {
    "accessPath": [
      "checkGroups",
      "getChecks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "GET",
    "routeTemplate": "/v1/check-groups/{groupId}/checks/{checkId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "groupId",
      "checkId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve one check in a specific group with group settings applied",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general"
    }
  },
  "checkGroups/get": {
    "accessPath": [
      "checkGroups",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "GET",
    "routeTemplate": "/v1/check-groups/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a check group",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general"
    }
  },
  "checkGroups/delete": {
    "accessPath": [
      "checkGroups",
      "delete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "DELETE",
    "routeTemplate": "/v1/check-groups/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a check group.",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general"
    }
  },
  "checkGroups/listChecks": {
    "accessPath": [
      "checkGroups",
      "listChecks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "GET",
    "routeTemplate": "/v1/check-groups/{id}/checks",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "page"
    ],
    "description": "Retrieve all checks in a specific group with group settings applied",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general",
      "limit": "Limit the number of results",
      "page": "Page number"
    }
  },
  "checkResults/get": {
    "accessPath": [
      "checkResults",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "GET",
    "routeTemplate": "/v1/check-results/{checkId}/{checkResultId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "checkId",
      "checkResultId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a check result",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general"
    }
  },
  "checkStatuses/list": {
    "accessPath": [
      "checkStatuses",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "GET",
    "routeTemplate": "/v1/check-statuses",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List all check statuses",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general"
    }
  },
  "checkStatuses/get": {
    "accessPath": [
      "checkStatuses",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "GET",
    "routeTemplate": "/v1/check-statuses/{checkId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "checkId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve check status details",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general"
    }
  },
  "checks/list": {
    "accessPath": [
      "checks",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "GET",
    "routeTemplate": "/v1/checks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "page",
      "apiCheckUrlFilterPattern",
      "tag",
      "checkType",
      "search",
      "status",
      "applyGroupSettings"
    ],
    "description": "List all checks",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general",
      "limit": "Limit the number of results",
      "page": "Page number",
      "apiCheckUrlFilterPattern": "Filters the results by a string contained in the URL of an API check, for instance a domain like \"www.myapp.com\". Only returns API checks.",
      "tag": "Filters checks by tags. Returns checks that have at least one of the specified tags.",
      "checkType": "Filters checks by type. Returns checks that match the specified type.",
      "search": "Filters checks by name using a case-insensitive partial match.",
      "status": "Filters checks by current status.",
      "applyGroupSettings": "Checks that belong to a group are returned with group settings applied."
    }
  },
  "checks/create": {
    "accessPath": [
      "checks",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "activated",
      "muted",
      "doubleCheck",
      "shouldFail",
      "locations",
      "tags",
      "alertSettings",
      "useGlobalAlertSettings",
      "groupId",
      "groupOrder",
      "runtimeId",
      "alertChannelSubscriptions",
      "retryStrategy",
      "triggerIncident",
      "runParallel",
      "description",
      "request",
      "frequency",
      "frequencyOffset",
      "degradedResponseTime",
      "maxResponseTime",
      "privateLocations",
      "tearDownSnippetId",
      "setupSnippetId",
      "localSetupScript",
      "localTearDownScript"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "POST",
    "routeTemplate": "/v1/checks/api",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "autoAssignAlerts"
    ],
    "description": "Create an API check",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general",
      "autoAssignAlerts": "Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created."
    }
  },
  "checks/replace": {
    "accessPath": [
      "checks",
      "replace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "activated",
      "muted",
      "doubleCheck",
      "shouldFail",
      "locations",
      "tags",
      "alertSettings",
      "useGlobalAlertSettings",
      "groupId",
      "groupOrder",
      "runtimeId",
      "alertChannelSubscriptions",
      "retryStrategy",
      "triggerIncident",
      "runParallel",
      "description",
      "request",
      "frequency",
      "frequencyOffset",
      "degradedResponseTime",
      "maxResponseTime",
      "privateLocations",
      "tearDownSnippetId",
      "setupSnippetId",
      "localSetupScript",
      "localTearDownScript"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "PUT",
    "routeTemplate": "/v1/checks/api/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "autoAssignAlerts"
    ],
    "description": "Update an API check",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general",
      "autoAssignAlerts": "Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created."
    }
  },
  "checks/createBrowser": {
    "accessPath": [
      "checks",
      "createBrowser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "activated",
      "muted",
      "doubleCheck",
      "shouldFail",
      "locations",
      "tags",
      "alertSettings",
      "useGlobalAlertSettings",
      "groupId",
      "groupOrder",
      "runtimeId",
      "alertChannelSubscriptions",
      "retryStrategy",
      "triggerIncident",
      "runParallel",
      "description",
      "environmentVariables",
      "frequency",
      "script",
      "scriptPath",
      "privateLocations",
      "dependencies",
      "sslCheckDomain"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "POST",
    "routeTemplate": "/v1/checks/browser",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "autoAssignAlerts"
    ],
    "description": "Create a browser check",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general",
      "autoAssignAlerts": "Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created."
    }
  },
  "checks/replaceBrowser": {
    "accessPath": [
      "checks",
      "replaceBrowser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "activated",
      "muted",
      "doubleCheck",
      "shouldFail",
      "locations",
      "tags",
      "alertSettings",
      "useGlobalAlertSettings",
      "groupId",
      "groupOrder",
      "runtimeId",
      "alertChannelSubscriptions",
      "retryStrategy",
      "triggerIncident",
      "runParallel",
      "description",
      "environmentVariables",
      "frequency",
      "script",
      "scriptPath",
      "privateLocations",
      "dependencies",
      "sslCheckDomain"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "PUT",
    "routeTemplate": "/v1/checks/browser/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "autoAssignAlerts"
    ],
    "description": "Update a browser check",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general",
      "autoAssignAlerts": "Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created."
    }
  },
  "checks/createDns": {
    "accessPath": [
      "checks",
      "createDns"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "activated",
      "muted",
      "doubleCheck",
      "shouldFail",
      "locations",
      "tags",
      "alertSettings",
      "useGlobalAlertSettings",
      "groupId",
      "groupOrder",
      "runtimeId",
      "alertChannelSubscriptions",
      "retryStrategy",
      "triggerIncident",
      "runParallel",
      "description",
      "frequency",
      "frequencyOffset",
      "request",
      "heartbeat",
      "script",
      "scriptPath",
      "sslCheckDomain",
      "environmentVariables",
      "setupSnippetId",
      "tearDownSnippetId",
      "localSetupScript",
      "localTearDownScript",
      "degradedResponseTime",
      "maxResponseTime",
      "privateLocations"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "POST",
    "routeTemplate": "/v1/checks/dns",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "autoAssignAlerts"
    ],
    "description": "Create an DNS monitor",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general",
      "autoAssignAlerts": "Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created."
    }
  },
  "checks/replaceDns": {
    "accessPath": [
      "checks",
      "replaceDns"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "id",
      "name",
      "activated",
      "muted",
      "doubleCheck",
      "shouldFail",
      "locations",
      "tags",
      "alertSettings",
      "useGlobalAlertSettings",
      "groupId",
      "groupOrder",
      "runtimeId",
      "alertChannelSubscriptions",
      "retryStrategy",
      "triggerIncident",
      "runParallel",
      "description",
      "frequency",
      "frequencyOffset",
      "degradedResponseTime",
      "maxResponseTime",
      "created_at",
      "updated_at",
      "alertChannels",
      "privateLocations",
      "request",
      "checkType"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "PUT",
    "routeTemplate": "/v1/checks/dns/{id}",
    "pathConflictKeys": [
      "id"
    ],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "autoAssignAlerts"
    ],
    "argumentNames": {
      "path:id": "pathId"
    },
    "description": "Update an DNS Monitor",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general",
      "autoAssignAlerts": "Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created."
    }
  },
  "checks/createHeartbeat": {
    "accessPath": [
      "checks",
      "createHeartbeat"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "activated",
      "muted",
      "doubleCheck",
      "shouldFail",
      "locations",
      "tags",
      "alertSettings",
      "useGlobalAlertSettings",
      "groupId",
      "groupOrder",
      "runtimeId",
      "alertChannelSubscriptions",
      "triggerIncident",
      "runParallel",
      "description",
      "frequency",
      "frequencyOffset",
      "request",
      "heartbeat",
      "script",
      "scriptPath",
      "sslCheckDomain",
      "environmentVariables",
      "setupSnippetId",
      "tearDownSnippetId",
      "localSetupScript",
      "localTearDownScript",
      "degradedResponseTime",
      "maxResponseTime"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "POST",
    "routeTemplate": "/v1/checks/heartbeat",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "autoAssignAlerts"
    ],
    "description": "Create a heartbeat check",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general",
      "autoAssignAlerts": "Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created."
    }
  },
  "checks/replaceHeartbeat": {
    "accessPath": [
      "checks",
      "replaceHeartbeat"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "activated",
      "muted",
      "doubleCheck",
      "shouldFail",
      "locations",
      "tags",
      "alertSettings",
      "useGlobalAlertSettings",
      "groupId",
      "groupOrder",
      "runtimeId",
      "alertChannelSubscriptions",
      "triggerIncident",
      "runParallel",
      "description",
      "frequency",
      "frequencyOffset",
      "request",
      "heartbeat",
      "script",
      "scriptPath",
      "sslCheckDomain",
      "environmentVariables",
      "setupSnippetId",
      "tearDownSnippetId",
      "localSetupScript",
      "localTearDownScript",
      "degradedResponseTime",
      "maxResponseTime"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "PUT",
    "routeTemplate": "/v1/checks/heartbeat/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "autoAssignAlerts"
    ],
    "description": "Update a heartbeat check",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general",
      "autoAssignAlerts": "Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created."
    }
  },
  "checks/listHeartbeatsAvailability": {
    "accessPath": [
      "checks",
      "listHeartbeatsAvailability"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "GET",
    "routeTemplate": "/v1/checks/heartbeats/{checkId}/availability",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "checkId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "startTime",
      "endTime"
    ],
    "description": "Get heartbeat availability",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general"
    }
  },
  "checks/listHeartbeatsEvents": {
    "accessPath": [
      "checks",
      "listHeartbeatsEvents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "GET",
    "routeTemplate": "/v1/checks/heartbeats/{checkId}/events",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "checkId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "startTime",
      "endTime",
      "limit"
    ],
    "description": "Get a list of events for a heartbeat",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general"
    }
  },
  "checks/getHeartbeatsEvents": {
    "accessPath": [
      "checks",
      "getHeartbeatsEvents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "GET",
    "routeTemplate": "/v1/checks/heartbeats/{checkId}/events/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "checkId",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a specific Heartbeat event",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general"
    }
  },
  "checks/createIcmp": {
    "accessPath": [
      "checks",
      "createIcmp"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "activated",
      "muted",
      "doubleCheck",
      "shouldFail",
      "locations",
      "tags",
      "alertSettings",
      "useGlobalAlertSettings",
      "groupId",
      "groupOrder",
      "runtimeId",
      "alertChannelSubscriptions",
      "retryStrategy",
      "triggerIncident",
      "runParallel",
      "description",
      "frequency",
      "frequencyOffset",
      "request",
      "heartbeat",
      "script",
      "scriptPath",
      "sslCheckDomain",
      "environmentVariables",
      "setupSnippetId",
      "tearDownSnippetId",
      "localSetupScript",
      "localTearDownScript",
      "degradedResponseTime",
      "maxResponseTime",
      "degradedPacketLossThreshold",
      "maxPacketLossThreshold",
      "privateLocations"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "POST",
    "routeTemplate": "/v1/checks/icmp",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "autoAssignAlerts"
    ],
    "description": "Create an ICMP monitor",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general",
      "autoAssignAlerts": "Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created."
    }
  },
  "checks/replaceIcmp": {
    "accessPath": [
      "checks",
      "replaceIcmp"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "activated",
      "muted",
      "doubleCheck",
      "shouldFail",
      "locations",
      "tags",
      "alertSettings",
      "useGlobalAlertSettings",
      "groupId",
      "groupOrder",
      "runtimeId",
      "alertChannelSubscriptions",
      "retryStrategy",
      "triggerIncident",
      "runParallel",
      "description",
      "frequency",
      "frequencyOffset",
      "request",
      "heartbeat",
      "script",
      "scriptPath",
      "sslCheckDomain",
      "environmentVariables",
      "setupSnippetId",
      "tearDownSnippetId",
      "localSetupScript",
      "localTearDownScript",
      "degradedResponseTime",
      "maxResponseTime",
      "degradedPacketLossThreshold",
      "maxPacketLossThreshold",
      "privateLocations"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "PUT",
    "routeTemplate": "/v1/checks/icmp/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "autoAssignAlerts"
    ],
    "description": "Update an ICMP Monitor",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general",
      "autoAssignAlerts": "Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created."
    }
  },
  "checks/createMultistep": {
    "accessPath": [
      "checks",
      "createMultistep"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "activated",
      "muted",
      "doubleCheck",
      "shouldFail",
      "locations",
      "tags",
      "alertSettings",
      "useGlobalAlertSettings",
      "groupId",
      "groupOrder",
      "runtimeId",
      "alertChannelSubscriptions",
      "retryStrategy",
      "triggerIncident",
      "runParallel",
      "description",
      "checkType",
      "environmentVariables",
      "frequency",
      "script",
      "scriptPath",
      "privateLocations",
      "dependencies"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "POST",
    "routeTemplate": "/v1/checks/multistep",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "autoAssignAlerts"
    ],
    "description": "Create a multi-step check",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general",
      "autoAssignAlerts": "Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created."
    }
  },
  "checks/replaceMultistep": {
    "accessPath": [
      "checks",
      "replaceMultistep"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "activated",
      "muted",
      "doubleCheck",
      "shouldFail",
      "locations",
      "tags",
      "alertSettings",
      "useGlobalAlertSettings",
      "groupId",
      "groupOrder",
      "runtimeId",
      "alertChannelSubscriptions",
      "retryStrategy",
      "triggerIncident",
      "runParallel",
      "description",
      "checkType",
      "environmentVariables",
      "frequency",
      "script",
      "scriptPath",
      "privateLocations",
      "dependencies"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "PUT",
    "routeTemplate": "/v1/checks/multistep/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "autoAssignAlerts"
    ],
    "description": "Update a multi-step check",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general",
      "autoAssignAlerts": "Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created."
    }
  },
  "checks/createTcp": {
    "accessPath": [
      "checks",
      "createTcp"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "activated",
      "muted",
      "doubleCheck",
      "shouldFail",
      "locations",
      "tags",
      "alertSettings",
      "useGlobalAlertSettings",
      "groupId",
      "groupOrder",
      "runtimeId",
      "alertChannelSubscriptions",
      "retryStrategy",
      "triggerIncident",
      "runParallel",
      "description",
      "request",
      "frequency",
      "frequencyOffset",
      "degradedResponseTime",
      "maxResponseTime",
      "privateLocations"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "POST",
    "routeTemplate": "/v1/checks/tcp",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "autoAssignAlerts"
    ],
    "description": "Create a TCP check",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general",
      "autoAssignAlerts": "Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created."
    }
  },
  "checks/replaceTcp": {
    "accessPath": [
      "checks",
      "replaceTcp"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "activated",
      "muted",
      "doubleCheck",
      "shouldFail",
      "locations",
      "tags",
      "alertSettings",
      "useGlobalAlertSettings",
      "groupId",
      "groupOrder",
      "runtimeId",
      "alertChannelSubscriptions",
      "retryStrategy",
      "triggerIncident",
      "runParallel",
      "description",
      "request",
      "frequency",
      "frequencyOffset",
      "degradedResponseTime",
      "maxResponseTime",
      "privateLocations"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "PUT",
    "routeTemplate": "/v1/checks/tcp/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "autoAssignAlerts"
    ],
    "description": "Update an TCP check",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general",
      "autoAssignAlerts": "Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created."
    }
  },
  "checks/createUrl": {
    "accessPath": [
      "checks",
      "createUrl"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "activated",
      "muted",
      "doubleCheck",
      "shouldFail",
      "locations",
      "tags",
      "alertSettings",
      "useGlobalAlertSettings",
      "groupId",
      "groupOrder",
      "runtimeId",
      "alertChannelSubscriptions",
      "retryStrategy",
      "triggerIncident",
      "runParallel",
      "description",
      "request",
      "frequency",
      "frequencyOffset",
      "degradedResponseTime",
      "maxResponseTime",
      "privateLocations"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "POST",
    "routeTemplate": "/v1/checks/url",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "autoAssignAlerts"
    ],
    "description": "Create a URL monitor",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general",
      "autoAssignAlerts": "Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created."
    }
  },
  "checks/replaceUrl": {
    "accessPath": [
      "checks",
      "replaceUrl"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "activated",
      "muted",
      "doubleCheck",
      "shouldFail",
      "locations",
      "tags",
      "alertSettings",
      "useGlobalAlertSettings",
      "groupId",
      "groupOrder",
      "runtimeId",
      "alertChannelSubscriptions",
      "retryStrategy",
      "triggerIncident",
      "runParallel",
      "description",
      "request",
      "frequency",
      "frequencyOffset",
      "degradedResponseTime",
      "maxResponseTime",
      "privateLocations"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "PUT",
    "routeTemplate": "/v1/checks/url/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "autoAssignAlerts"
    ],
    "description": "Update an URL Monitor",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general",
      "autoAssignAlerts": "Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created."
    }
  },
  "checks/get": {
    "accessPath": [
      "checks",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "GET",
    "routeTemplate": "/v1/checks/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "includeDependencies",
      "applyGroupSettings"
    ],
    "description": "Retrieve a check",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general",
      "includeDependencies": "Include check dependencies in the response",
      "applyGroupSettings": "Checks that belong to a group are returned with group settings applied."
    }
  },
  "checks/delete": {
    "accessPath": [
      "checks",
      "delete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "DELETE",
    "routeTemplate": "/v1/checks/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a check",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general"
    }
  },
  "dashboards/list": {
    "accessPath": [
      "dashboards",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "GET",
    "routeTemplate": "/v1/dashboards",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "page"
    ],
    "description": "List all dashboards",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general",
      "limit": "Limit the number of results",
      "page": "Page number"
    }
  },
  "dashboards/create": {
    "accessPath": [
      "dashboards",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "customUrl",
      "customDomain",
      "logo",
      "favicon",
      "link",
      "header",
      "description",
      "width",
      "refreshRate",
      "paginate",
      "paginationRate",
      "sortByStatus",
      "checksPerPage",
      "useTagsAndOperator",
      "hideTags",
      "enableIncidents",
      "expandChecks",
      "tags",
      "showHeader",
      "showCheckRunLinks",
      "showGroupNames",
      "customCSS",
      "isPrivate",
      "showP95",
      "showP99",
      "keys"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "POST",
    "routeTemplate": "/v1/dashboards",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a dashboard",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general"
    }
  },
  "dashboards/get": {
    "accessPath": [
      "dashboards",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/dashboards/{dashboardId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "dashboardId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "type"
    ],
    "description": "Retrieve a dashboard"
  },
  "dashboards/replace": {
    "accessPath": [
      "dashboards",
      "replace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "customDomain",
      "customUrl",
      "logo",
      "favicon",
      "link",
      "description",
      "width",
      "refreshRate",
      "paginate",
      "paginationRate",
      "sortByStatus",
      "checksPerPage",
      "useTagsAndOperator",
      "hideTags",
      "enableIncidents",
      "expandChecks",
      "tags",
      "showHeader",
      "showCheckRunLinks",
      "showGroupNames",
      "customCSS",
      "isPrivate",
      "showP95",
      "showP99",
      "keys",
      "header"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "PUT",
    "routeTemplate": "/v1/dashboards/{dashboardId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "dashboardId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a dashboard",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general"
    }
  },
  "dashboards/delete": {
    "accessPath": [
      "dashboards",
      "delete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "DELETE",
    "routeTemplate": "/v1/dashboards/{dashboardId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "dashboardId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a dashboard",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general"
    }
  },
  "checkGroups/create": {
    "accessPath": [
      "checkGroups",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "activated",
      "muted",
      "tags",
      "locations",
      "concurrency",
      "apiCheckDefaults",
      "browserCheckDefaults",
      "runtimeId",
      "environmentVariables",
      "alertChannelSubscriptions",
      "setupSnippetId",
      "tearDownSnippetId",
      "localSetupScript",
      "localTearDownScript",
      "privateLocations",
      "runParallel",
      "alertSettings",
      "retryStrategy",
      "useGlobalAlertSettings",
      "doubleCheck"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "POST",
    "routeTemplate": "/v2/check-groups",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "autoAssignAlerts"
    ],
    "description": "Create a check group (V2)",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general",
      "autoAssignAlerts": "Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created."
    }
  },
  "checkGroups/replace": {
    "accessPath": [
      "checkGroups",
      "replace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "activated",
      "muted",
      "tags",
      "locations",
      "concurrency",
      "apiCheckDefaults",
      "browserCheckDefaults",
      "runtimeId",
      "environmentVariables",
      "alertChannelSubscriptions",
      "setupSnippetId",
      "tearDownSnippetId",
      "localSetupScript",
      "localTearDownScript",
      "privateLocations",
      "runParallel",
      "alertSettings",
      "retryStrategy",
      "useGlobalAlertSettings",
      "doubleCheck"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "PUT",
    "routeTemplate": "/v2/check-groups/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "autoAssignAlerts"
    ],
    "description": "Update a check group (V2)",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general",
      "autoAssignAlerts": "Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created."
    }
  },
  "checkResults/get2": {
    "accessPath": [
      "checkResults",
      "get2"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "x-checkly-account"
    ],
    "method": "GET",
    "routeTemplate": "/v2/check-results/{checkId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "checkId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "nextId",
      "from",
      "to",
      "location",
      "checkType",
      "hasFailures",
      "resultType"
    ],
    "description": "Lists all check results",
    "parameterDescriptions": {
      "x-checkly-account": "Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general",
      "limit": "Limit the number of results to fetch (default 10)",
      "nextId": "Cursor parameter to fetch the next page of results. The \"nextId\" parameter is returned in the response of the previous request. If a response includes a \"nextId\" parameter set to \"null\", there are no more results to fetch.",
      "from": "Select records up from this UNIX timestamp (>= date).",
      "to": "Optional. Select records up to this UNIX timestamp (< date).",
      "location": "Provide a data center location, e.g. \"eu-west-1\" to filter by location",
      "checkType": "The type of the check",
      "hasFailures": "Check result has one or more failures",
      "resultType": "The check result type (FINAL,ATTEMPT,ALL)"
    }
  }
} satisfies ToolRuntimeMetadataMap;
