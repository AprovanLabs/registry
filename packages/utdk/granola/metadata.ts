import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "get_v1_analytics": {
    "accessPath": [
      "getV1Analytics"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/analytics",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "days",
      "include_users",
      "page_size",
      "cursor"
    ],
    "description": "Get workspace analytics"
  },
  "list_notes": {
    "accessPath": [
      "listNotes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/notes",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "created_before",
      "created_after",
      "updated_after",
      "folder_id",
      "cursor",
      "page_size",
      "space_id"
    ],
    "description": "List notes"
  },
  "get_note": {
    "accessPath": [
      "getNote"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/notes/{note_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "note_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include"
    ],
    "description": "Get note"
  },
  "delete_note": {
    "accessPath": [
      "deleteNote"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/notes/{note_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "note_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "permanent"
    ],
    "description": "Delete note"
  },
  "get_transcript": {
    "accessPath": [
      "getTranscript"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/notes/{note_id}/transcript",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "note_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "from_time",
      "page_size"
    ],
    "description": "Get transcript"
  },
  "delete_transcript": {
    "accessPath": [
      "deleteTranscript"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/notes/{note_id}/transcript",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "note_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete transcript"
  },
  "create_transcript_import": {
    "accessPath": [
      "createTranscriptImport"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "title",
      "meeting_started_at",
      "meeting_ended_at",
      "transcript",
      "attendees",
      "calendar_event",
      "meeting_platform",
      "transcript_type",
      "source",
      "on_duplicate"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/transcript-imports",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Import transcript"
  },
  "get_transcript_import": {
    "accessPath": [
      "getTranscriptImport"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/transcript-imports/{note_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "note_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get transcript import"
  },
  "list_folders": {
    "accessPath": [
      "listFolders"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/folders",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "page_size"
    ],
    "description": "List folders"
  },
  "list_spaces": {
    "accessPath": [
      "listSpaces"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/spaces",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "page_size"
    ],
    "description": "List spaces"
  },
  "list_audit_events": {
    "accessPath": [
      "listAuditEvents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/audit",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "action",
      "occurred_before",
      "occurred_after",
      "cursor",
      "page_size"
    ],
    "description": "List audit events"
  },
  "list_webhook_endpoints": {
    "accessPath": [
      "listWebhookEndpoints"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/webhook-endpoints",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List webhook endpoints"
  },
  "create_webhook_endpoint": {
    "accessPath": [
      "createWebhookEndpoint"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "url",
      "scopes",
      "events",
      "folder_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/webhook-endpoints",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create webhook endpoint"
  },
  "update_webhook_endpoint": {
    "accessPath": [
      "updateWebhookEndpoint"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "url",
      "scopes",
      "events",
      "folder_ids",
      "enabled"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/webhook-endpoints/{webhook_endpoint_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webhook_endpoint_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update webhook endpoint"
  },
  "delete_webhook_endpoint": {
    "accessPath": [
      "deleteWebhookEndpoint"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/webhook-endpoints/{webhook_endpoint_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webhook_endpoint_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete webhook endpoint"
  },
  "list_legal_holds": {
    "accessPath": [
      "listLegalHolds"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/legal-holds",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "page_size"
    ],
    "description": "List legal holds"
  },
  "create_legal_hold": {
    "accessPath": [
      "createLegalHold"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description",
      "covers_entire_workspace",
      "custodians"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/legal-holds",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create legal hold"
  },
  "get_legal_hold": {
    "accessPath": [
      "getLegalHold"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/legal-holds/{hold_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "hold_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get legal hold"
  },
  "update_legal_hold": {
    "accessPath": [
      "updateLegalHold"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description",
      "covers_entire_workspace"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/legal-holds/{hold_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "hold_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update legal hold"
  },
  "release_legal_hold": {
    "accessPath": [
      "releaseLegalHold"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/legal-holds/{hold_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "hold_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Release legal hold"
  },
  "list_legal_hold_custodians": {
    "accessPath": [
      "listLegalHoldCustodians"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/legal-holds/{hold_id}/custodians",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "hold_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "page_size"
    ],
    "description": "List legal hold custodians"
  },
  "add_legal_hold_custodians": {
    "accessPath": [
      "addLegalHoldCustodians"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "custodians"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/legal-holds/{hold_id}/custodians",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "hold_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add legal hold custodians"
  },
  "remove_legal_hold_custodian": {
    "accessPath": [
      "removeLegalHoldCustodian"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/legal-holds/{hold_id}/custodians/{custodian_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "hold_id",
      "custodian_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove legal hold custodian"
  },
  "search_notes": {
    "accessPath": [
      "searchNotes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "keywords",
      "participant",
      "folder_id",
      "space_id",
      "from_date",
      "to_date",
      "updated_after",
      "page_size",
      "cursor"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/notes/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Search notes"
  },
  "search_transcripts": {
    "accessPath": [
      "searchTranscripts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "keywords",
      "note_ids",
      "participant",
      "from_date",
      "to_date",
      "page_size",
      "cursor"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/notes/transcripts/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Search transcripts"
  }
} satisfies ToolRuntimeMetadataMap;
