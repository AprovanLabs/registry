import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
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
    "routeTemplate": "/v0/bases/{baseId}/webhooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List webhooks"
  },
  "create-a-webhook": {
    "accessPath": [
      "createAWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "notificationUrl",
      "specification"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v0/bases/{baseId}/webhooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a webhook"
  },
  "delete-a-webhook": {
    "accessPath": [
      "deleteAWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v0/bases/{baseId}/webhooks/{webhookId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "webhookId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a webhook"
  },
  "enable-disable-webhook-notifications": {
    "accessPath": [
      "enableDisableWebhookNotifications"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "enable"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v0/bases/{baseId}/webhooks/{webhookId}/enableNotifications",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "webhookId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Enable/disable webhook notifications"
  },
  "list-webhook-payloads": {
    "accessPath": [
      "listWebhookPayloads"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/bases/{baseId}/webhooks/{webhookId}/payloads",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "webhookId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "limit"
    ],
    "description": "List webhook payloads"
  },
  "refresh-a-webhook": {
    "accessPath": [
      "refreshAWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v0/bases/{baseId}/webhooks/{webhookId}/refresh",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "webhookId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Refresh a webhook"
  },
  "list-bases": {
    "accessPath": [
      "listBases"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/meta/bases",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "offset"
    ],
    "description": "List bases"
  },
  "create-base": {
    "accessPath": [
      "createBase"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "tables",
      "workspaceId"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v0/meta/bases",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create base"
  },
  "get-base-collaborators": {
    "accessPath": [
      "getBaseCollaborators"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/meta/bases/{baseId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include"
    ],
    "description": "Get base collaborators"
  },
  "delete-base": {
    "accessPath": [
      "deleteBase"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v0/meta/bases/{baseId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete base"
  },
  "list-block-installations": {
    "accessPath": [
      "listBlockInstallations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/meta/bases/{baseId}/blockInstallations",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List block installations"
  },
  "manage-block-installation": {
    "accessPath": [
      "manageBlockInstallation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "state"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v0/meta/bases/{baseId}/blockInstallations/{blockInstallationId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "blockInstallationId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Manage block installation"
  },
  "delete-block-installation": {
    "accessPath": [
      "deleteBlockInstallation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v0/meta/bases/{baseId}/blockInstallations/{blockInstallationId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "blockInstallationId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete block installation"
  },
  "add-base-collaborator": {
    "accessPath": [
      "addBaseCollaborator"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "collaborators"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v0/meta/bases/{baseId}/collaborators",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add base collaborator"
  },
  "update-collaborator-base-permission": {
    "accessPath": [
      "updateCollaboratorBasePermission"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "permissionLevel"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v0/meta/bases/{baseId}/collaborators/{userOrGroupId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "userOrGroupId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update collaborator base permission"
  },
  "delete-base-collaborator": {
    "accessPath": [
      "deleteBaseCollaborator"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v0/meta/bases/{baseId}/collaborators/{userOrGroupId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "userOrGroupId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete base collaborator"
  },
  "get-interface": {
    "accessPath": [
      "getInterface"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/meta/bases/{baseId}/interfaces/{pageBundleId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "pageBundleId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include"
    ],
    "description": "Get interface"
  },
  "add-interface-collaborator": {
    "accessPath": [
      "addInterfaceCollaborator"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "collaborators"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v0/meta/bases/{baseId}/interfaces/{pageBundleId}/collaborators",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "pageBundleId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add interface collaborator"
  },
  "update-interface-collaborator": {
    "accessPath": [
      "updateInterfaceCollaborator"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "permissionLevel"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v0/meta/bases/{baseId}/interfaces/{pageBundleId}/collaborators/{userOrGroupId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "pageBundleId",
      "userOrGroupId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update interface collaborator"
  },
  "delete-interface-collaborator": {
    "accessPath": [
      "deleteInterfaceCollaborator"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v0/meta/bases/{baseId}/interfaces/{pageBundleId}/collaborators/{userOrGroupId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "pageBundleId",
      "userOrGroupId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete interface collaborator"
  },
  "delete-interface-invite": {
    "accessPath": [
      "deleteInterfaceInvite"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v0/meta/bases/{baseId}/interfaces/{pageBundleId}/invites/{inviteId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "pageBundleId",
      "inviteId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete interface invite"
  },
  "add-interface-portal-collaborators": {
    "accessPath": [
      "addInterfacePortalCollaborators"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "collaborators"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v0/meta/bases/{baseId}/interfaces/{pageBundleId}/portalCollaborators",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "pageBundleId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add interface portal collaborators"
  },
  "update-interface-portal-collaborator": {
    "accessPath": [
      "updateInterfacePortalCollaborator"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "permissionLevel"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v0/meta/bases/{baseId}/interfaces/{pageBundleId}/portalCollaborators/{collaboratorId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "pageBundleId",
      "collaboratorId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update interface portal collaborator"
  },
  "delete-interface-portal-collaborator": {
    "accessPath": [
      "deleteInterfacePortalCollaborator"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v0/meta/bases/{baseId}/interfaces/{pageBundleId}/portalCollaborators/{collaboratorId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "pageBundleId",
      "collaboratorId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete interface portal collaborator"
  },
  "delete-base-invite": {
    "accessPath": [
      "deleteBaseInvite"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v0/meta/bases/{baseId}/invites/{inviteId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "inviteId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete base invite"
  },
  "list-base-portal-collaborators": {
    "accessPath": [
      "listBasePortalCollaborators"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/meta/bases/{baseId}/portalCollaborators",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List base portal collaborators"
  },
  "delete-base-portal-collaborator": {
    "accessPath": [
      "deleteBasePortalCollaborator"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v0/meta/bases/{baseId}/portalCollaborators/{collaboratorId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "collaboratorId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete base portal collaborator"
  },
  "list-shares": {
    "accessPath": [
      "listShares"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/meta/bases/{baseId}/shares",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List shares"
  },
  "manage-share": {
    "accessPath": [
      "manageShare"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "state"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v0/meta/bases/{baseId}/shares/{shareId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "shareId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Manage share"
  },
  "delete-share": {
    "accessPath": [
      "deleteShare"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v0/meta/bases/{baseId}/shares/{shareId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "shareId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete share"
  },
  "listTables": {
    "accessPath": [
      "listTables"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/meta/bases/{baseId}/tables",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include"
    ],
    "description": "Get base schema"
  },
  "create-table": {
    "accessPath": [
      "createTable"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "description",
      "fields",
      "name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v0/meta/bases/{baseId}/tables",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create table"
  },
  "update-table": {
    "accessPath": [
      "updateTable"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "dateDependencySettings",
      "description",
      "name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v0/meta/bases/{baseId}/tables/{tableIdOrName}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "tableIdOrName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update table"
  },
  "create-field": {
    "accessPath": [
      "createField"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v0/meta/bases/{baseId}/tables/{tableId}/fields",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "tableId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create field"
  },
  "update-field": {
    "accessPath": [
      "updateField"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "description",
      "name",
      "options"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v0/meta/bases/{baseId}/tables/{tableId}/fields/{columnId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "tableId",
      "columnId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update field"
  },
  "list-views": {
    "accessPath": [
      "listViews"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/meta/bases/{baseId}/views",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include"
    ],
    "description": "List views"
  },
  "get-view-metadata": {
    "accessPath": [
      "getViewMetadata"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/meta/bases/{baseId}/views/{viewId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "viewId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include"
    ],
    "description": "Get view metadata"
  },
  "delete-view": {
    "accessPath": [
      "deleteView"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v0/meta/bases/{baseId}/views/{viewId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "viewId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete view"
  },
  "get-user-group": {
    "accessPath": [
      "getUserGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/meta/groups/{groupId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "groupId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include"
    ],
    "description": "Get user group"
  },
  "whoami": {
    "accessPath": [
      "whoami"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/meta/whoami",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get user info"
  },
  "create-workspace": {
    "accessPath": [
      "createWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "enterpriseAccountId",
      "name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v0/meta/workspaces",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create workspace"
  },
  "get-workspace-collaborators": {
    "accessPath": [
      "getWorkspaceCollaborators"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/meta/workspaces/{workspaceId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspaceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include"
    ],
    "description": "Get workspace collaborators"
  },
  "delete-workspace": {
    "accessPath": [
      "deleteWorkspace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v0/meta/workspaces/{workspaceId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspaceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete workspace"
  },
  "add-workspace-collaborator": {
    "accessPath": [
      "addWorkspaceCollaborator"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "collaborators"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v0/meta/workspaces/{workspaceId}/collaborators",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspaceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add workspace collaborator"
  },
  "update-workspace-collaborator": {
    "accessPath": [
      "updateWorkspaceCollaborator"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "permissionLevel"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v0/meta/workspaces/{workspaceId}/collaborators/{userOrGroupId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspaceId",
      "userOrGroupId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update workspace collaborator"
  },
  "delete-workspace-collaborator": {
    "accessPath": [
      "deleteWorkspaceCollaborator"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v0/meta/workspaces/{workspaceId}/collaborators/{userOrGroupId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspaceId",
      "userOrGroupId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete workspace collaborator"
  },
  "delete-workspace-invite": {
    "accessPath": [
      "deleteWorkspaceInvite"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v0/meta/workspaces/{workspaceId}/invites/{inviteId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspaceId",
      "inviteId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete workspace invite"
  },
  "move-base": {
    "accessPath": [
      "moveBase"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "baseId",
      "targetIndex",
      "targetWorkspaceId"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v0/meta/workspaces/{workspaceId}/moveBase",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspaceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Move base"
  },
  "update-workspace-restrictions": {
    "accessPath": [
      "updateWorkspaceRestrictions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "inviteCreationRestriction",
      "shareCreationRestriction"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v0/meta/workspaces/{workspaceId}/updateRestrictions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspaceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update workspace restrictions"
  },
  "list-records": {
    "accessPath": [
      "listRecords"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/{baseId}/{tableIdOrName}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "tableIdOrName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "timeZone",
      "userLocale",
      "pageSize",
      "maxRecords",
      "offset",
      "view",
      "sort",
      "filterByFormula",
      "cellFormat",
      "fields",
      "returnFieldsByFieldId",
      "includeDateDependencyMetadata",
      "recordMetadata"
    ],
    "description": "List records"
  },
  "createRecord": {
    "accessPath": [
      "createRecord"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "fields",
      "records",
      "returnFieldsByFieldId",
      "typecast"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v0/{baseId}/{tableIdOrName}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "tableIdOrName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create records"
  },
  "updateRecords": {
    "accessPath": [
      "updateRecords"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "performUpsert",
      "records",
      "returnFieldsByFieldId",
      "typecast"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v0/{baseId}/{tableIdOrName}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "tableIdOrName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update multiple records"
  },
  "deleteRecords": {
    "accessPath": [
      "deleteRecords"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v0/{baseId}/{tableIdOrName}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "tableIdOrName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "records"
    ],
    "description": "Delete multiple records"
  },
  "post-sync-api-endpoint": {
    "accessPath": [
      "postSyncApiEndpoint"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "text/csv",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v0/{baseId}/{tableIdOrName}/sync/{apiEndpointSyncId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "tableIdOrName",
      "apiEndpointSyncId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Sync CSV data"
  },
  "get-record": {
    "accessPath": [
      "getRecord"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/{baseId}/{tableIdOrName}/{recordId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "tableIdOrName",
      "recordId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cellFormat",
      "returnFieldsByFieldId",
      "includeDateDependencyMetadata"
    ],
    "description": "Get record"
  },
  "replaceRecord": {
    "accessPath": [
      "replaceRecord"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "fields",
      "returnFieldsByFieldId",
      "typecast"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v0/{baseId}/{tableIdOrName}/{recordId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "tableIdOrName",
      "recordId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update record (put)"
  },
  "update-record": {
    "accessPath": [
      "updateRecord"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "fields",
      "returnFieldsByFieldId",
      "typecast"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v0/{baseId}/{tableIdOrName}/{recordId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "tableIdOrName",
      "recordId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update record"
  },
  "delete-record": {
    "accessPath": [
      "deleteRecord"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v0/{baseId}/{tableIdOrName}/{recordId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "tableIdOrName",
      "recordId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete record"
  },
  "list-comments": {
    "accessPath": [
      "listComments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/{baseId}/{tableIdOrName}/{recordId}/comments",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "tableIdOrName",
      "recordId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "pageSize",
      "offset"
    ],
    "description": "List comments"
  },
  "create-comment": {
    "accessPath": [
      "createComment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "parentCommentId",
      "text"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v0/{baseId}/{tableIdOrName}/{recordId}/comments",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "tableIdOrName",
      "recordId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create comment"
  },
  "update-comment": {
    "accessPath": [
      "updateComment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "text"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v0/{baseId}/{tableIdOrName}/{recordId}/comments/{rowCommentId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "tableIdOrName",
      "recordId",
      "rowCommentId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update comment"
  },
  "delete-comment": {
    "accessPath": [
      "deleteComment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v0/{baseId}/{tableIdOrName}/{recordId}/comments/{rowCommentId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "tableIdOrName",
      "recordId",
      "rowCommentId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete comment"
  },
  "update-date-dependency-metadata": {
    "accessPath": [
      "updateDateDependencyMetadata"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "dateDependencyMetadata",
      "predecessorRecordId"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v0/{baseId}/{tableIdOrName}/{recordId}/dateDependencyMetadata",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "baseId",
      "tableIdOrName",
      "recordId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update date dependency metadata"
  }
} satisfies ToolRuntimeMetadataMap;
