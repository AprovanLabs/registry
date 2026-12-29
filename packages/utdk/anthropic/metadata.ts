import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "createMessage": {
    "accessPath": [
      "createMessage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "model",
      "messages",
      "cache_control",
      "container",
      "diagnostics",
      "inference_geo",
      "max_tokens",
      "metadata",
      "output_config",
      "service_tier",
      "speed",
      "stop_sequences",
      "stream",
      "system",
      "thinking",
      "tool_choice",
      "tools"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "anthropic-version",
      "anthropic-user-profile-id",
      "anthropic-workspace-id"
    ],
    "method": "POST",
    "routeTemplate": "/v1/messages",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a Message",
    "parameterDescriptions": {
      "anthropic-version": "The version of the Claude API you want to use.\n\nRead more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning).",
      "anthropic-user-profile-id": "The user profile ID to attribute this request to. Use when acting on behalf of a party other than your organization.",
      "anthropic-workspace-id": "Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).\n\nOnly needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace."
    }
  },
  "listModels": {
    "accessPath": [
      "listModels"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "anthropic-version",
      "anthropic-workspace-id"
    ],
    "method": "GET",
    "routeTemplate": "/v1/models",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "before_id",
      "after_id",
      "limit",
      "lifecycle[]"
    ],
    "description": "List Models",
    "parameterDescriptions": {
      "before_id": "ID of the object to use as a cursor for pagination. When provided, returns the page of results immediately before this object.",
      "after_id": "ID of the object to use as a cursor for pagination. When provided, returns the page of results immediately after this object.",
      "limit": "Number of items to return per page.\n\nDefaults to `20`. Ranges from `1` to `1000`.",
      "lifecycle[]": "Filter the list to models in any of the given lifecycle stages (`active`, `deprecated`, or `retired`). Up to 3 values. When omitted, the list contains the `active` and `deprecated` models; `retired` models appear only when `retired` is requested explicitly.",
      "anthropic-version": "The version of the Claude API you want to use.\n\nRead more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning).",
      "anthropic-workspace-id": "Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).\n\nOnly needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace."
    }
  },
  "getModel": {
    "accessPath": [
      "getModel"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "anthropic-version",
      "anthropic-workspace-id"
    ],
    "method": "GET",
    "routeTemplate": "/v1/models/{model_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "model_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a Model",
    "parameterDescriptions": {
      "model_id": "Model identifier or alias.",
      "anthropic-version": "The version of the Claude API you want to use.\n\nRead more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning).",
      "anthropic-workspace-id": "Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).\n\nOnly needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace."
    }
  },
  "listMessageBatches": {
    "accessPath": [
      "listMessageBatches"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "anthropic-version",
      "anthropic-workspace-id"
    ],
    "method": "GET",
    "routeTemplate": "/v1/messages/batches",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "before_id",
      "after_id",
      "limit"
    ],
    "description": "List Message Batches",
    "parameterDescriptions": {
      "before_id": "ID of the object to use as a cursor for pagination. When provided, returns the page of results immediately before this object.",
      "after_id": "ID of the object to use as a cursor for pagination. When provided, returns the page of results immediately after this object.",
      "limit": "Number of items to return per page.\n\nDefaults to `20`. Ranges from `1` to `1000`.",
      "anthropic-version": "The version of the Claude API you want to use.\n\nRead more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning).",
      "anthropic-workspace-id": "Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).\n\nOnly needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace."
    }
  },
  "createMessageBatch": {
    "accessPath": [
      "createMessageBatch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "requests"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "anthropic-version",
      "anthropic-user-profile-id",
      "anthropic-workspace-id"
    ],
    "method": "POST",
    "routeTemplate": "/v1/messages/batches",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a Message Batch",
    "parameterDescriptions": {
      "anthropic-version": "The version of the Claude API you want to use.\n\nRead more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning).",
      "anthropic-user-profile-id": "The user profile ID to attribute the requests in this batch to. Use when acting on behalf of a party other than your organization. Applies to every request in the batch; an individual request whose `user_profile_id` body field conflicts with this header is errored.",
      "anthropic-workspace-id": "Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).\n\nOnly needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace."
    }
  },
  "getMessageBatch": {
    "accessPath": [
      "getMessageBatch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "anthropic-version",
      "anthropic-workspace-id"
    ],
    "method": "GET",
    "routeTemplate": "/v1/messages/batches/{message_batch_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "message_batch_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a Message Batch",
    "parameterDescriptions": {
      "message_batch_id": "ID of the Message Batch.",
      "anthropic-version": "The version of the Claude API you want to use.\n\nRead more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning).",
      "anthropic-workspace-id": "Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).\n\nOnly needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace."
    }
  },
  "deleteMessageBatch": {
    "accessPath": [
      "deleteMessageBatch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "anthropic-version",
      "anthropic-workspace-id"
    ],
    "method": "DELETE",
    "routeTemplate": "/v1/messages/batches/{message_batch_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "message_batch_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a Message Batch",
    "parameterDescriptions": {
      "message_batch_id": "ID of the Message Batch.",
      "anthropic-version": "The version of the Claude API you want to use.\n\nRead more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning).",
      "anthropic-workspace-id": "Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).\n\nOnly needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace."
    }
  },
  "cancelMessageBatch": {
    "accessPath": [
      "cancelMessageBatch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "anthropic-version",
      "anthropic-workspace-id"
    ],
    "method": "POST",
    "routeTemplate": "/v1/messages/batches/{message_batch_id}/cancel",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "message_batch_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Cancel a Message Batch",
    "parameterDescriptions": {
      "message_batch_id": "ID of the Message Batch.",
      "anthropic-version": "The version of the Claude API you want to use.\n\nRead more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning).",
      "anthropic-workspace-id": "Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).\n\nOnly needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace."
    }
  },
  "getMessageBatchResults": {
    "accessPath": [
      "getMessageBatchResults"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "anthropic-version",
      "anthropic-workspace-id"
    ],
    "method": "GET",
    "routeTemplate": "/v1/messages/batches/{message_batch_id}/results",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "message_batch_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve Message Batch results",
    "parameterDescriptions": {
      "message_batch_id": "ID of the Message Batch.",
      "anthropic-version": "The version of the Claude API you want to use.\n\nRead more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning).",
      "anthropic-workspace-id": "Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).\n\nOnly needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace."
    }
  },
  "countTokens": {
    "accessPath": [
      "countTokens"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "cache_control",
      "messages",
      "model",
      "output_config",
      "speed",
      "system",
      "thinking",
      "tool_choice",
      "tools"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "anthropic-version",
      "anthropic-user-profile-id",
      "anthropic-workspace-id"
    ],
    "method": "POST",
    "routeTemplate": "/v1/messages/count_tokens",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Count tokens in a Message",
    "parameterDescriptions": {
      "anthropic-version": "The version of the Claude API you want to use.\n\nRead more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning).",
      "anthropic-user-profile-id": "The user profile ID to attribute this request to. Use when acting on behalf of a party other than your organization.",
      "anthropic-workspace-id": "Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).\n\nOnly needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace."
    }
  },
  "listFiles": {
    "accessPath": [
      "listFiles"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "anthropic-version",
      "anthropic-workspace-id"
    ],
    "method": "GET",
    "routeTemplate": "/v1/files",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page",
      "ids[]",
      "limit"
    ],
    "description": "List Files",
    "parameterDescriptions": {
      "page": "Opaque page cursor returned in a prior list response's `next_page`. Prefixed `page_`.",
      "ids[]": "Restrict the result set to Files whose `id` is in this list. At most 100 entries (after de-duplication). Mutually exclusive with `page` and `limit`. When supplied, the response is always a single page (`next_page` is null). IDs that do not resolve to a visible File — including deleted Files — are silently omitted.",
      "limit": "Number of items to return per page.\n\nDefaults to `20`. Ranges from `1` to `1000`.",
      "anthropic-version": "The version of the Claude API you want to use.\n\nRead more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning).",
      "anthropic-workspace-id": "Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).\n\nOnly needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace."
    }
  },
  "uploadFile": {
    "accessPath": [
      "uploadFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "file",
      "expires_in_seconds"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [
      "anthropic-version",
      "anthropic-workspace-id"
    ],
    "method": "POST",
    "routeTemplate": "/v1/files",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Upload File",
    "parameterDescriptions": {
      "anthropic-version": "The version of the Claude API you want to use.\n\nRead more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning).",
      "anthropic-workspace-id": "Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).\n\nOnly needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace."
    }
  },
  "getFile": {
    "accessPath": [
      "getFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "anthropic-version",
      "anthropic-workspace-id"
    ],
    "method": "GET",
    "routeTemplate": "/v1/files/{file_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "file_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get File Metadata",
    "parameterDescriptions": {
      "file_id": "ID of the File.",
      "anthropic-version": "The version of the Claude API you want to use.\n\nRead more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning).",
      "anthropic-workspace-id": "Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).\n\nOnly needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace."
    }
  },
  "deleteFile": {
    "accessPath": [
      "deleteFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "anthropic-version",
      "anthropic-workspace-id"
    ],
    "method": "DELETE",
    "routeTemplate": "/v1/files/{file_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "file_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete File",
    "parameterDescriptions": {
      "file_id": "ID of the File.",
      "anthropic-version": "The version of the Claude API you want to use.\n\nRead more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning).",
      "anthropic-workspace-id": "Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).\n\nOnly needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace."
    }
  },
  "downloadFile": {
    "accessPath": [
      "downloadFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "anthropic-version",
      "anthropic-workspace-id"
    ],
    "method": "GET",
    "routeTemplate": "/v1/files/{file_id}/content",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "file_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Download File",
    "parameterDescriptions": {
      "file_id": "ID of the File.",
      "anthropic-version": "The version of the Claude API you want to use.\n\nRead more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning).",
      "anthropic-workspace-id": "Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).\n\nOnly needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace."
    }
  },
  "listSkills": {
    "accessPath": [
      "listSkills"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "anthropic-version",
      "anthropic-workspace-id"
    ],
    "method": "GET",
    "routeTemplate": "/v1/skills",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page",
      "limit",
      "source"
    ],
    "description": "List Skills",
    "parameterDescriptions": {
      "page": "Pagination token for fetching a specific page of results.\n\nPass the value from a previous response's `next_page` field to get the next page of results.",
      "limit": "Number of results to return per page.\n\nRanges from `1` to `1000`. Defaults to `20`.",
      "source": "Filter skills by source.\n\nIf provided, only skills from the specified source will be returned:\n* `\"custom\"`: only return user-created skills\n* `\"anthropic\"`: only return Anthropic-created skills",
      "anthropic-version": "The version of the Claude API you want to use.\n\nRead more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning).",
      "anthropic-workspace-id": "Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).\n\nOnly needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace."
    }
  },
  "createSkill": {
    "accessPath": [
      "createSkill"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "files",
      "display_name"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [
      "anthropic-version",
      "anthropic-workspace-id"
    ],
    "method": "POST",
    "routeTemplate": "/v1/skills",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Skill",
    "parameterDescriptions": {
      "anthropic-version": "The version of the Claude API you want to use.\n\nRead more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning).",
      "anthropic-workspace-id": "Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).\n\nOnly needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace."
    }
  },
  "getSkill": {
    "accessPath": [
      "getSkill"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "anthropic-version",
      "anthropic-workspace-id"
    ],
    "method": "GET",
    "routeTemplate": "/v1/skills/{skill_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "skill_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Skill",
    "parameterDescriptions": {
      "skill_id": "Unique identifier for the skill.\n\nThe format and length of IDs may change over time.",
      "anthropic-version": "The version of the Claude API you want to use.\n\nRead more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning).",
      "anthropic-workspace-id": "Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).\n\nOnly needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace."
    }
  },
  "deleteSkill": {
    "accessPath": [
      "deleteSkill"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "anthropic-version",
      "anthropic-workspace-id"
    ],
    "method": "DELETE",
    "routeTemplate": "/v1/skills/{skill_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "skill_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Skill",
    "parameterDescriptions": {
      "skill_id": "Unique identifier for the skill.\n\nThe format and length of IDs may change over time.",
      "anthropic-version": "The version of the Claude API you want to use.\n\nRead more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning).",
      "anthropic-workspace-id": "Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).\n\nOnly needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace."
    }
  },
  "listSkillVersions": {
    "accessPath": [
      "listSkillVersions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "anthropic-version",
      "anthropic-workspace-id"
    ],
    "method": "GET",
    "routeTemplate": "/v1/skills/{skill_id}/versions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "skill_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page",
      "limit"
    ],
    "description": "List Skill Versions",
    "parameterDescriptions": {
      "skill_id": "Unique identifier for the skill.\n\nThe format and length of IDs may change over time.",
      "page": "Optionally set to the `next_page` token from the previous response.",
      "limit": "Number of results to return per page.\n\nRanges from `1` to `1000`. Defaults to `20`.",
      "anthropic-version": "The version of the Claude API you want to use.\n\nRead more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning).",
      "anthropic-workspace-id": "Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).\n\nOnly needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace."
    }
  },
  "createSkillVersion": {
    "accessPath": [
      "createSkillVersion"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "files"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [
      "anthropic-version",
      "anthropic-workspace-id"
    ],
    "method": "POST",
    "routeTemplate": "/v1/skills/{skill_id}/versions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "skill_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Skill Version",
    "parameterDescriptions": {
      "skill_id": "Unique identifier for the skill.\n\nThe format and length of IDs may change over time.",
      "anthropic-version": "The version of the Claude API you want to use.\n\nRead more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning).",
      "anthropic-workspace-id": "Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).\n\nOnly needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace."
    }
  },
  "getSkillVersion": {
    "accessPath": [
      "getSkillVersion"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "anthropic-version",
      "anthropic-workspace-id"
    ],
    "method": "GET",
    "routeTemplate": "/v1/skills/{skill_id}/versions/{version}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "skill_id",
      "version"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Skill Version",
    "parameterDescriptions": {
      "skill_id": "Unique identifier for the skill.\n\nThe format and length of IDs may change over time.",
      "version": "Identifies the skill version: a version ID, or the literal `latest` for the skill's most recent version.\n\nRequests carrying the `skills-2025-10-02` beta header address versions by their Unix epoch timestamp instead (e.g., \"1759178010641129\").",
      "anthropic-version": "The version of the Claude API you want to use.\n\nRead more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning).",
      "anthropic-workspace-id": "Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).\n\nOnly needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace."
    }
  },
  "deleteSkillVersion": {
    "accessPath": [
      "deleteSkillVersion"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "anthropic-version",
      "anthropic-workspace-id"
    ],
    "method": "DELETE",
    "routeTemplate": "/v1/skills/{skill_id}/versions/{version}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "skill_id",
      "version"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Skill Version",
    "parameterDescriptions": {
      "skill_id": "Unique identifier for the skill.\n\nThe format and length of IDs may change over time.",
      "version": "Identifies the skill version by its version ID.\n\nRequests carrying the `skills-2025-10-02` beta header address versions by their Unix epoch timestamp instead (e.g., \"1759178010641129\").",
      "anthropic-version": "The version of the Claude API you want to use.\n\nRead more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning).",
      "anthropic-workspace-id": "Optional header to select the Workspace for this request. The value is a Workspace ID (for example, `wrkspc_011CZkZaBF1tNoB5wlCeusgy`).\n\nOnly needed for credentials that can act on more than one Workspace. A credential that belongs to a specific Workspace may omit it; if sent, it must match that Workspace."
    }
  }
} satisfies ToolRuntimeMetadataMap;
