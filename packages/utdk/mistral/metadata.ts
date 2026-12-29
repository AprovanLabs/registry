import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "audio/createSpeech": {
    "accessPath": [
      "audio",
      "createSpeech"
    ],
    "bodyAllowsAdditionalProperties": true,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "model",
      "metadata",
      "stream",
      "prompt_cache_key",
      "voice_id",
      "ref_audio",
      "input",
      "expressiveness",
      "phoneme_hints",
      "conversation_history",
      "response_format",
      "watermarking",
      "voice_locale",
      "language"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/audio/speech",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Speech"
  },
  "models/list": {
    "accessPath": [
      "models",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/models",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "provider",
      "model"
    ],
    "description": "List Models"
  },
  "models/get": {
    "accessPath": [
      "models",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/models/{model_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "model_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve Model",
    "parameterDescriptions": {
      "model_id": "The ID of the model to retrieve."
    }
  },
  "models/delete": {
    "accessPath": [
      "models",
      "delete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/models/{model_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "model_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Model",
    "parameterDescriptions": {
      "model_id": "The ID of the model to delete."
    }
  },
  "responses/create": {
    "accessPath": [
      "responses",
      "create"
    ],
    "bodyAllowsAdditionalProperties": true,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "model",
      "input",
      "instructions",
      "parallel_tool_calls",
      "previous_response_id",
      "truncation",
      "tools",
      "tool_choice",
      "reasoning",
      "conversation",
      "prompt",
      "text",
      "background",
      "stream",
      "store",
      "max_output_tokens",
      "temperature",
      "top_p",
      "metadata",
      "prompt_cache_key",
      "max_tool_calls",
      "moderation",
      "top_logprobs"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/responses",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Response"
  },
  "responses/createInputTokens": {
    "accessPath": [
      "responses",
      "createInputTokens"
    ],
    "bodyAllowsAdditionalProperties": true,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "model",
      "input",
      "instructions",
      "parallel_tool_calls",
      "previous_response_id",
      "truncation",
      "tools",
      "tool_choice",
      "reasoning",
      "conversation",
      "prompt",
      "text"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/responses/input_tokens",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Count Input Tokens"
  },
  "conversations/list": {
    "accessPath": [
      "conversations",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/conversations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page",
      "page_size",
      "metadata"
    ],
    "encodings": {
      "query:metadata": {
        "contentType": "application/json"
      }
    },
    "description": "List all created conversations."
  },
  "conversations/create": {
    "accessPath": [
      "conversations",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "inputs",
      "stream",
      "store",
      "handoff_execution",
      "instructions",
      "tools",
      "completion_args",
      "guardrails",
      "name",
      "description",
      "metadata",
      "agent_id",
      "agent_version",
      "model"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/conversations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a conversation and append entries to it."
  },
  "conversations/get": {
    "accessPath": [
      "conversations",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/conversations/{conversation_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "conversation_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a conversation information.",
    "parameterDescriptions": {
      "conversation_id": "ID of the conversation from which we are fetching metadata."
    }
  },
  "conversations/update": {
    "accessPath": [
      "conversations",
      "update"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "inputs",
      "stream",
      "store",
      "handoff_execution",
      "completion_args",
      "tool_confirmations"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/conversations/{conversation_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "conversation_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Append new entries to an existing conversation.",
    "parameterDescriptions": {
      "conversation_id": "ID of the conversation to which we append entries."
    }
  },
  "conversations/delete": {
    "accessPath": [
      "conversations",
      "delete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/conversations/{conversation_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "conversation_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a conversation.",
    "parameterDescriptions": {
      "conversation_id": "ID of the conversation from which we are fetching metadata."
    }
  },
  "conversations/listHistory": {
    "accessPath": [
      "conversations",
      "listHistory"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/conversations/{conversation_id}/history",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "conversation_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve all entries in a conversation.",
    "parameterDescriptions": {
      "conversation_id": "ID of the conversation from which we are fetching entries."
    }
  },
  "conversations/listMessages": {
    "accessPath": [
      "conversations",
      "listMessages"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/conversations/{conversation_id}/messages",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "conversation_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve all messages in a conversation.",
    "parameterDescriptions": {
      "conversation_id": "ID of the conversation from which we are fetching messages."
    }
  },
  "conversations/restart": {
    "accessPath": [
      "conversations",
      "restart"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "inputs",
      "stream",
      "store",
      "handoff_execution",
      "completion_args",
      "guardrails",
      "metadata",
      "from_entry_id",
      "agent_version"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/conversations/{conversation_id}/restart",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "conversation_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Restart a conversation starting from a given entry.",
    "parameterDescriptions": {
      "conversation_id": "ID of the original conversation which is being restarted."
    }
  },
  "agents/create": {
    "accessPath": [
      "agents",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "instructions",
      "tools",
      "completion_args",
      "guardrails",
      "model",
      "name",
      "description",
      "handoffs",
      "metadata",
      "version_message"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/agents",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a agent that can be used within a conversation."
  },
  "agents/listPages": {
    "accessPath": [
      "agents",
      "listPages"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/agents/pages",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page_size",
      "deployment_chat",
      "sources",
      "name",
      "search",
      "id",
      "metadata",
      "page_token"
    ],
    "encodings": {
      "query:metadata": {
        "contentType": "application/json"
      }
    },
    "description": "List agent entities, cursor-paginated.",
    "parameterDescriptions": {
      "page_size": "Number of agents per page",
      "name": "Filter by agent name",
      "search": "Search agents by name or ID",
      "page_token": "Opaque cursor from a previous response's next_page_token. When set, results page forward from the cursor."
    }
  },
  "agents/get": {
    "accessPath": [
      "agents",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/agents/{agent_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "agent_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "agent_version"
    ],
    "description": "Retrieve an agent entity."
  },
  "agents/update": {
    "accessPath": [
      "agents",
      "update"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "instructions",
      "tools",
      "completion_args",
      "guardrails",
      "model",
      "name",
      "description",
      "handoffs",
      "deployment_chat",
      "metadata",
      "version_message"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/agents/{agent_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "agent_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an agent entity."
  },
  "agents/delete": {
    "accessPath": [
      "agents",
      "delete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/agents/{agent_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "agent_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an agent entity."
  },
  "agents/updateVersion": {
    "accessPath": [
      "agents",
      "updateVersion"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/agents/{agent_id}/version",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "agent_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "version"
    ],
    "description": "Update an agent version."
  },
  "agents/listVersions": {
    "accessPath": [
      "agents",
      "listVersions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/agents/{agent_id}/versions",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "agent_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page",
      "page_size"
    ],
    "description": "List all versions of an agent.",
    "parameterDescriptions": {
      "page": "Page number (0-indexed)",
      "page_size": "Number of versions per page"
    }
  },
  "agents/getVersions": {
    "accessPath": [
      "agents",
      "getVersions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/agents/{agent_id}/versions/{version}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "agent_id",
      "version"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a specific version of an agent."
  },
  "agents/listAliases": {
    "accessPath": [
      "agents",
      "listAliases"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/agents/{agent_id}/aliases",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "agent_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List all aliases for an agent."
  },
  "agents/setAliases": {
    "accessPath": [
      "agents",
      "setAliases"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v1/agents/{agent_id}/aliases",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "agent_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "alias",
      "version"
    ],
    "description": "Create or update an agent version alias."
  },
  "agents/clearAliases": {
    "accessPath": [
      "agents",
      "clearAliases"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/agents/{agent_id}/aliases",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "agent_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "alias"
    ],
    "description": "Delete an agent version alias."
  },
  "files/list": {
    "accessPath": [
      "files",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/files",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page",
      "page_size",
      "include_total",
      "sample_type",
      "source",
      "search",
      "purpose",
      "mimetypes"
    ],
    "description": "List Files"
  },
  "files/create": {
    "accessPath": [
      "files",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "expiry",
      "visibility",
      "purpose",
      "file"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/files",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Upload File"
  },
  "files/get": {
    "accessPath": [
      "files",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/files/{file_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "file_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve File"
  },
  "files/delete": {
    "accessPath": [
      "files",
      "delete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/files/{file_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "file_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete File"
  },
  "files/listContent": {
    "accessPath": [
      "files",
      "listContent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/files/{file_id}/content",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "file_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Download File"
  },
  "files/listUrl": {
    "accessPath": [
      "files",
      "listUrl"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/files/{file_id}/url",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "file_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "expiry"
    ],
    "description": "Get Signed Url",
    "parameterDescriptions": {
      "expiry": "Number of hours before the URL becomes invalid. Defaults to 24h. Must be between 1h and 168h."
    }
  },
  "batch/listJobs": {
    "accessPath": [
      "batch",
      "listJobs"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/batch/jobs",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page",
      "page_size",
      "model",
      "agent_id",
      "metadata",
      "created_after",
      "created_by_me",
      "status",
      "order_by"
    ],
    "description": "Get Batch Jobs"
  },
  "batch/createJobs": {
    "accessPath": [
      "batch",
      "createJobs"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "input_files",
      "requests",
      "endpoint",
      "model",
      "agent_id",
      "metadata",
      "timeout_hours"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/batch/jobs",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Batch Job"
  },
  "batch/getJobs": {
    "accessPath": [
      "batch",
      "getJobs"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/batch/jobs/{job_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "job_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "inline"
    ],
    "description": "Get Batch Job"
  },
  "batch/deleteJobs": {
    "accessPath": [
      "batch",
      "deleteJobs"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/batch/jobs/{job_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "job_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Batch Job"
  },
  "batch/cancelJobs": {
    "accessPath": [
      "batch",
      "cancelJobs"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/batch/jobs/{job_id}/cancel",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "job_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Cancel Batch Job"
  },
  "chat/createCompletions": {
    "accessPath": [
      "chat",
      "createCompletions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "model",
      "temperature",
      "top_p",
      "max_tokens",
      "stream",
      "stop",
      "random_seed",
      "metadata",
      "messages",
      "response_format",
      "tools",
      "tool_choice",
      "presence_penalty",
      "frequency_penalty",
      "min_tokens",
      "repetition_penalty",
      "top_k",
      "logprobs",
      "top_logprobs",
      "prompt_logprobs",
      "top_prompt_logprobs",
      "n",
      "prediction",
      "parallel_tool_calls",
      "reasoning_effort",
      "prompt_mode",
      "guardrails",
      "prompt_cache_key",
      "service_tier",
      "watermarking",
      "safe_prompt"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/chat/completions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Chat Completion"
  },
  "fim/createCompletions": {
    "accessPath": [
      "fim",
      "createCompletions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "model",
      "temperature",
      "top_p",
      "max_tokens",
      "stream",
      "stop",
      "random_seed",
      "metadata",
      "prompt",
      "suffix",
      "min_tokens",
      "prompt_cache_key"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/fim/completions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Fim Completion"
  },
  "agents/createCompletions": {
    "accessPath": [
      "agents",
      "createCompletions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "max_tokens",
      "stream",
      "stop",
      "random_seed",
      "metadata",
      "messages",
      "response_format",
      "tools",
      "tool_choice",
      "presence_penalty",
      "frequency_penalty",
      "min_tokens",
      "repetition_penalty",
      "top_k",
      "logprobs",
      "top_logprobs",
      "prompt_logprobs",
      "top_prompt_logprobs",
      "n",
      "prediction",
      "parallel_tool_calls",
      "reasoning_effort",
      "prompt_mode",
      "guardrails",
      "prompt_cache_key",
      "service_tier",
      "agent_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/agents/completions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Agents Completion"
  },
  "embeddings/create": {
    "accessPath": [
      "embeddings",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "model",
      "metadata",
      "output_dimension",
      "output_dtype",
      "encoding_format",
      "input"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/embeddings",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Embeddings"
  },
  "moderations/create": {
    "accessPath": [
      "moderations",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "model",
      "metadata",
      "queries",
      "input"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/moderations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Moderations"
  },
  "chat/createModerations": {
    "accessPath": [
      "chat",
      "createModerations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "input",
      "model"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/chat/moderations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Chat Moderations"
  },
  "ocr/create": {
    "accessPath": [
      "ocr",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "model",
      "document",
      "pages",
      "include_image_base64",
      "image_limit",
      "image_min_size",
      "bbox_annotation_format",
      "document_annotation_format",
      "document_annotation_prompt",
      "table_format",
      "extract_header",
      "extract_footer",
      "include_blocks",
      "confidence_scores_granularity"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/ocr",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "OCR"
  },
  "chat/createClassifications": {
    "accessPath": [
      "chat",
      "createClassifications"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "model",
      "input"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/chat/classifications",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Chat Classifications"
  },
  "audio/createTranscriptions": {
    "accessPath": [
      "audio",
      "createTranscriptions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "model",
      "file",
      "file_url",
      "file_id",
      "language",
      "languages",
      "return_language",
      "temperature",
      "stream",
      "diarize",
      "context_bias",
      "speaker_references",
      "timestamp_granularities"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/audio/transcriptions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create transcription"
  },
  "libraries/list": {
    "accessPath": [
      "libraries",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/libraries",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page_size",
      "page_token",
      "page",
      "search",
      "filter_owned_by_me"
    ],
    "description": "List all libraries you have access to.",
    "parameterDescriptions": {
      "page_token": "Continuation token from a previous response's next_page_token. Preferred over `page`.",
      "page": "Deprecated: use page_token. Offset paging re-scans earlier pages and is being phased out.",
      "search": "Case-insensitive search on the library name.",
      "filter_owned_by_me": "Deprecated: this parameter will be removed in a future version."
    }
  },
  "libraries/create": {
    "accessPath": [
      "libraries",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description",
      "chunk_size",
      "owner_type"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/libraries",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new Library."
  },
  "libraries/get": {
    "accessPath": [
      "libraries",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/libraries/{library_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "library_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Detailed information about a specific Library."
  },
  "libraries/update": {
    "accessPath": [
      "libraries",
      "update"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/libraries/{library_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "library_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a library."
  },
  "libraries/delete": {
    "accessPath": [
      "libraries",
      "delete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/libraries/{library_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "library_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a library and all of it's document."
  },
  "libraries/listDocuments": {
    "accessPath": [
      "libraries",
      "listDocuments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/libraries/{library_id}/documents",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "library_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "search",
      "page_size",
      "page",
      "filters_attributes",
      "sort_by",
      "sort_order"
    ],
    "description": "List documents in a given library.",
    "parameterDescriptions": {
      "filters_attributes": "Deprecated: this parameter will be removed in a future version."
    }
  },
  "libraries/createDocuments": {
    "accessPath": [
      "libraries",
      "createDocuments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "file"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/libraries/{library_id}/documents",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "library_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Upload a new document."
  },
  "libraries/getDocuments": {
    "accessPath": [
      "libraries",
      "getDocuments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/libraries/{library_id}/documents/{document_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "library_id",
      "document_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve the metadata of a specific document."
  },
  "libraries/updateDocuments": {
    "accessPath": [
      "libraries",
      "updateDocuments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "attributes",
      "expires_at"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1/libraries/{library_id}/documents/{document_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "library_id",
      "document_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update the metadata of a specific document."
  },
  "libraries/deleteDocuments": {
    "accessPath": [
      "libraries",
      "deleteDocuments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/libraries/{library_id}/documents/{document_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "library_id",
      "document_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a document."
  },
  "libraries/listDocumentsTextContent": {
    "accessPath": [
      "libraries",
      "listDocumentsTextContent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/libraries/{library_id}/documents/{document_id}/text_content",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "library_id",
      "document_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page_start",
      "page_end"
    ],
    "description": "Retrieve the text content of a specific document."
  },
  "libraries/listDocumentsStatus": {
    "accessPath": [
      "libraries",
      "listDocumentsStatus"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/libraries/{library_id}/documents/{document_id}/status",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "library_id",
      "document_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve the processing status of a specific document."
  },
  "libraries/listDocumentsSignedUrl": {
    "accessPath": [
      "libraries",
      "listDocumentsSignedUrl"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/libraries/{library_id}/documents/{document_id}/signed-url",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "library_id",
      "document_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve the signed URL of a specific document."
  },
  "libraries/listDocumentsExtractedTextSignedUrl": {
    "accessPath": [
      "libraries",
      "listDocumentsExtractedTextSignedUrl"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/libraries/{library_id}/documents/{document_id}/extracted-text-signed-url",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "library_id",
      "document_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve the signed URL of text extracted from a given document."
  },
  "libraries/reprocessDocuments": {
    "accessPath": [
      "libraries",
      "reprocessDocuments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/libraries/{library_id}/documents/{document_id}/reprocess",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "library_id",
      "document_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Reprocess a document."
  },
  "whoami/list": {
    "accessPath": [
      "whoami",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/whoami",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Whoami"
  }
} satisfies ToolRuntimeMetadataMap;
