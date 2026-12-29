import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "executeGraphQL": {
    "accessPath": [
      "executeGraphQl"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "query",
      "variables",
      "operationName"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/graphql",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Execute a GraphQL query or mutation"
  },
  "exchangeOAuthToken": {
    "accessPath": [
      "exchangeOAuthToken"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "code",
      "redirect_uri",
      "client_id",
      "client_secret",
      "grant_type"
    ],
    "contentType": "application/x-www-form-urlencoded",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/oauth/token",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Exchange authorization code for access token"
  },
  "revokeOAuthToken": {
    "accessPath": [
      "revokeOAuthToken"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "token",
      "token_type_hint"
    ],
    "contentType": "application/x-www-form-urlencoded",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/oauth/revoke",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Revoke an OAuth access token"
  },
  "listWebhooks": {
    "accessPath": [
      "listWebhooks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "after",
      "first"
    ],
    "contentType": "application/json",
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/graphql",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List webhooks",
    "graphql": {
      "query": "query ListWebhooks($after: String, $first: Int) { webhooks(after: $after, first: $first) { nodes { id url label enabled secret resourceTypes allPublicTeams team { id name } createdAt updatedAt } pageInfo { hasNextPage endCursor } } }",
      "field": "webhooks"
    }
  },
  "createWebhook": {
    "accessPath": [
      "createWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "url",
      "resourceTypes",
      "teamId",
      "allPublicTeams",
      "label",
      "secret",
      "enabled"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/graphql",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a webhook",
    "graphql": {
      "query": "mutation CreateWebhook($url: String!, $resourceTypes: [String!]!, $teamId: String, $allPublicTeams: Boolean, $label: String, $secret: String, $enabled: Boolean) { webhookCreate(input: { url: $url, resourceTypes: $resourceTypes, teamId: $teamId, allPublicTeams: $allPublicTeams, label: $label, secret: $secret, enabled: $enabled }) { success lastSyncId webhook { id url label enabled secret resourceTypes allPublicTeams team { id name } createdAt updatedAt } } }",
      "field": "webhookCreate"
    }
  },
  "getWebhook": {
    "accessPath": [
      "getWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "id"
    ],
    "contentType": "application/json",
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/graphql",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a webhook",
    "graphql": {
      "query": "query GetWebhook($id: String!) { webhook(id: $id) { id url label enabled secret resourceTypes allPublicTeams team { id name } createdAt updatedAt } }",
      "field": "webhook"
    }
  },
  "updateWebhook": {
    "accessPath": [
      "updateWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "id",
      "url",
      "resourceTypes",
      "label",
      "secret",
      "enabled"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/graphql",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a webhook",
    "graphql": {
      "query": "mutation UpdateWebhook($id: String!, $url: String, $resourceTypes: [String!], $label: String, $secret: String, $enabled: Boolean) { webhookUpdate(id: $id, input: { url: $url, resourceTypes: $resourceTypes, label: $label, secret: $secret, enabled: $enabled }) { success lastSyncId webhook { id url label enabled secret resourceTypes allPublicTeams team { id name } createdAt updatedAt } } }",
      "field": "webhookUpdate"
    }
  },
  "deleteWebhook": {
    "accessPath": [
      "deleteWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/graphql",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a webhook",
    "graphql": {
      "query": "mutation DeleteWebhook($id: String!) { webhookDelete(id: $id) { success lastSyncId entityId } }",
      "field": "webhookDelete"
    }
  },
  "createAttachment": {
    "accessPath": [
      "createAttachment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "issueId",
      "url",
      "title",
      "subtitle",
      "iconUrl",
      "metadata",
      "groupBySource",
      "commentBody"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/graphql",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an attachment on an issue",
    "graphql": {
      "query": "mutation CreateAttachment($issueId: String!, $url: String!, $title: String!, $subtitle: String, $iconUrl: String, $metadata: JSONObject, $groupBySource: Boolean, $commentBody: String) { attachmentCreate(input: { issueId: $issueId, url: $url, title: $title, subtitle: $subtitle, iconUrl: $iconUrl, metadata: $metadata, groupBySource: $groupBySource, commentBody: $commentBody }) { success lastSyncId attachment { id url title subtitle groupBySource metadata issue { id identifier } createdAt updatedAt } } }",
      "field": "attachmentCreate"
    }
  }
} satisfies ToolRuntimeMetadataMap;
