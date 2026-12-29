import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "apiKey/list": {
    "accessPath": [
      "apiKey",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/api-key",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get information about an API key, including name, status, permissions and users who created or modified this key."
  },
  "chat/createCompletions": {
    "accessPath": [
      "chat",
      "createCompletions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "deferred",
      "frequency_penalty",
      "guidelines",
      "logit_bias",
      "logprobs",
      "max_completion_tokens",
      "max_tokens",
      "messages",
      "min_p",
      "model",
      "n",
      "parallel_tool_calls",
      "presence_penalty",
      "prompt_cache_key",
      "reasoning_effort",
      "response_format",
      "safety_identifier",
      "search_parameters",
      "seed",
      "service_tier",
      "stop",
      "stream",
      "stream_options",
      "temperature",
      "tool_choice",
      "tools",
      "top_logprobs",
      "top_p",
      "user",
      "web_search_options"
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
    "description": "Create a chat response from text/image chat prompts. This is the endpoint for making requests to chat and image understanding models."
  },
  "chat/getDeferredCompletion": {
    "accessPath": [
      "chat",
      "getDeferredCompletion"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/chat/deferred-completion/{request_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "request_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Tries to fetch a result for a previously-started deferred completion. Returns `200 Success` with the response body, if the request has been completed. Returns `202 Accepted` when the request is pending processing.",
    "parameterDescriptions": {
      "request_id": "The deferred request id returned by a previous deferred chat request."
    }
  },
  "complete/create": {
    "accessPath": [
      "complete",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "max_tokens_to_sample",
      "metadata",
      "model",
      "prompt",
      "stop_sequences",
      "stream",
      "temperature",
      "top_k",
      "top_p"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/complete",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "(Legacy - Not supported by reasoning models) Create a text completion response. This endpoint is compatible with the Anthropic API."
  },
  "completions/create": {
    "accessPath": [
      "completions",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "best_of",
      "echo",
      "frequency_penalty",
      "logit_bias",
      "logprobs",
      "max_tokens",
      "model",
      "n",
      "presence_penalty",
      "prompt",
      "seed",
      "stop",
      "stream",
      "stream_options",
      "suffix",
      "temperature",
      "top_p",
      "user"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/completions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "(Legacy - Not supported by reasoning models) Create a text completion response for a given prompt. Replaced by /v1/chat/completions."
  },
  "documents/search": {
    "accessPath": [
      "documents",
      "search"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "filter",
      "group_by",
      "instructions",
      "limit",
      "query",
      "ranking_metric",
      "retrieval_mode",
      "source"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/documents/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Search for content related to the query within the given collections."
  },
  "embeddingModels/list": {
    "accessPath": [
      "embeddingModels",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/embedding-models",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List all embedding models available to the authenticating API key with full information. Additional information compared to /v1/models includes modalities, fingerprint and alias(es)."
  },
  "embeddingModels/get": {
    "accessPath": [
      "embeddingModels",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/embedding-models/{model_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "model_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get full information about an embedding model with its model_id.",
    "parameterDescriptions": {
      "model_id": "ID of the model to get."
    }
  },
  "embeddings/create": {
    "accessPath": [
      "embeddings",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "dimensions",
      "encoding_format",
      "input",
      "model",
      "preview",
      "user"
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
    "description": "Create an embedding vector representation corresponding to the input text. This is the endpoint for making requests to embedding models."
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
      "limit",
      "order",
      "sort_by",
      "pagination_token",
      "after",
      "filter"
    ],
    "description": "List files owned by the authenticated team, paginated. The response\nalways returns a `pagination_token`; pass it back as a query parameter\nto fetch the next page. The end of the list is reached when the\nreturned `data` array is shorter than `limit`.",
    "parameterDescriptions": {
      "limit": "The maximum number of objects to be returned in a single response.",
      "order": "The ordering to sort the returned files. Use `asc` for ascending and `desc` for descending order.",
      "sort_by": "The field to sort by. Valid options: `created_at`, `filename`, `size`. Defaults to `created_at`.",
      "pagination_token": "The pagination token returned by the previous list files request.",
      "after": "Only included for compatibility. Use `pagination_token` instead.",
      "filter": "AIP-160 filter expression to narrow down results.\n\n**Filterable fields:**\n\n| Field | Type | Description |\n|-------|------|-------------|\n| `name` (or `file_name`) | string | Fuzzy match on filename |\n| `file_id` | string | Exact match on file ID |\n| `size_bytes` | integer | File size in bytes |\n| `content_type` | string | Partial match on MIME type (e.g. `\"pdf\"` matches `\"application/pdf\"`) |\n| `created_at` | timestamp | RFC 3339 timestamp (e.g. `\"2024-01-01T00:00:00Z\"`) |\n| `expires_at` | timestamp | RFC 3339 timestamp |\n| `upload_status` | string | Upload status (`\"Complete\"`) |\n| `user_defined_id` | string | Exact match on user-defined ID |\n\n**Operators:** `=`, `!=`, `>`, `>=`, `<`, `<=`\n\n**Logical:** `AND`, `OR`, `NOT`\n\n**Examples:**\n- `name:\"quarterly report\"` — fuzzy match on filename\n- `content_type = \"pdf\"` — files with PDF content type\n- `size_bytes > 1000000 AND created_at > \"2024-01-01T00:00:00Z\"` — files larger than 1 MB created after Jan 1, 2024\n- `file_id = \"file_abc123\"` — exact file ID match"
    }
  },
  "files/create": {
    "accessPath": [
      "files",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "expires_after",
      "file",
      "purpose"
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
    "description": "Upload a file to xAI's storage. Returns the file's metadata. Files can\nbe referenced by ID anywhere a `file_id` is accepted (e.g. chat\nattachments). Maximum file size: 50 MB. Files are kept until you\ndelete them, or until `expires_after` elapses if set at upload time."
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
    "description": "Retrieve metadata for a single file by ID. Errors with 404 if the file\ndoesn't exist, has been deleted, or has passed its `expires_at`.",
    "parameterDescriptions": {
      "file_id": "The file's `id` returned by upload or list."
    }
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
    "description": "Delete a file by ID. After this returns, the file no longer appears in\n`GET /v1/files`, content download returns 404, and the ID can no longer\nbe referenced in chat attachments.",
    "parameterDescriptions": {
      "file_id": "The file's `id` to delete."
    }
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
    "queryParameterKeys": [
      "format"
    ],
    "description": "Download the contents of a file as a stream of raw bytes. The response\n`Content-Type` is `application/octet-stream`. Use this for the binary\npayload; use `GET /v1/files/{file_id}` for metadata only.",
    "parameterDescriptions": {
      "file_id": "The file's `id` to download.",
      "format": "Format of the downloaded content."
    }
  },
  "files/publicUrl": {
    "accessPath": [
      "files",
      "publicUrl"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "expires_after"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/files/{file_id}/public-url",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "file_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a permanent, unauthenticated public URL for an existing file. The\nunderlying file is unaffected and can still be fetched through the\nauthenticated content endpoint. Use this when you want to share a stored\nasset (image, video, PDF) outside your API-keyed environment. Public URLs\ncan be revoked at any time via `POST /v1/files/{file_id}/public-url/revoke`.",
    "parameterDescriptions": {
      "file_id": "The file's `id`."
    }
  },
  "files/revokePublicUrl": {
    "accessPath": [
      "files",
      "revokePublicUrl"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/files/{file_id}/public-url/revoke",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "file_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Revoke the active public URL for a file. The underlying file remains\navailable through the authenticated content endpoint. Revoke is idempotent\n— calling it on a file without an active public URL returns\n`revoked: false` without an error.",
    "parameterDescriptions": {
      "file_id": "The file's `id`."
    }
  },
  "imageGenerationModels/list": {
    "accessPath": [
      "imageGenerationModels",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/image-generation-models",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List all image generation models available to the authenticating API key with full information. Additional information compared to /v1/models includes modalities, fingerprint and alias(es)."
  },
  "imageGenerationModels/get": {
    "accessPath": [
      "imageGenerationModels",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/image-generation-models/{model_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "model_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get full information about an image generation model with its model_id.",
    "parameterDescriptions": {
      "model_id": "ID of the model to get."
    }
  },
  "images/createEdits": {
    "accessPath": [
      "images",
      "createEdits"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "aspect_ratio",
      "deferred",
      "image",
      "images",
      "model",
      "n",
      "output",
      "prompt",
      "resolution",
      "response_format",
      "storage_options",
      "user"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/images/edits",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Edit an image based on a prompt. This is the endpoint for making edit requests to image generation models."
  },
  "images/createGenerations": {
    "accessPath": [
      "images",
      "createGenerations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "aspect_ratio",
      "deferred",
      "model",
      "n",
      "output",
      "prompt",
      "resolution",
      "response_format",
      "storage_options",
      "user"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/images/generations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Generate an image based on a prompt. This is the endpoint for making generation requests to image generation models."
  },
  "images/get": {
    "accessPath": [
      "images",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/images/{request_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "request_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "`GET /v1/images/{request_id}`: 202 while pending, 200 with `data` when\ndone or with `error` when failed (a failed generation is a body, not an\nHTTP error, so pollers do not retry-storm).",
    "parameterDescriptions": {
      "request_id": "The deferred request id returned by a previous image request."
    }
  },
  "languageModels/list": {
    "accessPath": [
      "languageModels",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/language-models",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List all chat and image understanding models available to the authenticating API key with full information. Additional information compared to /v1/models includes modalities, fingerprint and alias(es)."
  },
  "languageModels/get": {
    "accessPath": [
      "languageModels",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/language-models/{model_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "model_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get full information about a chat or image understanding model with its model_id.",
    "parameterDescriptions": {
      "model_id": "ID of the model to get."
    }
  },
  "me/list": {
    "accessPath": [
      "me",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/me",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get information about the currently authenticated caller.\nWorks with both API keys and OAuth tokens. Returns identity, team, and ZDR status."
  },
  "messages/create": {
    "accessPath": [
      "messages",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "max_tokens",
      "messages",
      "metadata",
      "model",
      "stop_sequences",
      "stream",
      "system",
      "temperature",
      "tool_choice",
      "tools",
      "top_k",
      "top_p"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/messages",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a messages response. This endpoint is compatible with the Anthropic API."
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
    "queryParameterKeys": [],
    "description": "List all models available to the authenticating API key, including model names (ID), creation times, and pricing."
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
    "description": "Get information about a model with its model_id, including pricing.",
    "parameterDescriptions": {
      "model_id": "ID of the model to get."
    }
  },
  "responses/create": {
    "accessPath": [
      "responses",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "background",
      "context_management",
      "guidelines",
      "include",
      "input",
      "instructions",
      "logprobs",
      "max_output_tokens",
      "max_turns",
      "metadata",
      "min_p",
      "model",
      "parallel_tool_calls",
      "previous_response_id",
      "prompt_cache_key",
      "reasoning",
      "reasoning_effort",
      "safety_identifier",
      "search_parameters",
      "service_tier",
      "store",
      "stream",
      "temperature",
      "text",
      "tool_choice",
      "tools",
      "top_k",
      "top_logprobs",
      "top_p",
      "truncation",
      "user"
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
    "description": "Generates a response based on text or image prompts. The response ID can be used to retrieve the response later or to continue the conversation without repeating prior context. New responses will be stored for 30 days and then permanently deleted."
  },
  "responses/createCompact": {
    "accessPath": [
      "responses",
      "createCompact"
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
    "routeTemplate": "/v1/responses/compact",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Compacts a full Responses API input window into a shorter canonical window."
  },
  "responses/get": {
    "accessPath": [
      "responses",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/responses/{response_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "response_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a previously generated response.",
    "parameterDescriptions": {
      "response_id": "The response id returned by a previous create response request."
    }
  },
  "responses/delete": {
    "accessPath": [
      "responses",
      "delete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/responses/{response_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "response_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a previously generated response.",
    "parameterDescriptions": {
      "response_id": "The response id returned by a previous create response request."
    }
  },
  "responses/listInputItems": {
    "accessPath": [
      "responses",
      "listInputItems"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/responses/{response_id}/input_items",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "response_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "order",
      "after"
    ],
    "description": "List input items for a previously generated response.",
    "parameterDescriptions": {
      "response_id": "The response id returned by a previous create response request.",
      "limit": "Maximum number of items to return (1-100, default 20).",
      "order": "Sort order: asc or desc. Default asc.",
      "after": "Cursor for pagination. Returns items after this item ID."
    }
  },
  "skills/list": {
    "accessPath": [
      "skills",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/skills",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "after",
      "order"
    ],
    "parameterDescriptions": {
      "limit": "The maximum number of objects to be returned in a single response.",
      "after": "Identifier for the last item from the previous pagination request.",
      "order": "Sort order. Use `asc` for ascending and `desc` for descending order."
    }
  },
  "skills/create": {
    "accessPath": [
      "skills",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "files"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/skills",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": []
  },
  "skills/get": {
    "accessPath": [
      "skills",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/skills/{skill_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "skill_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "parameterDescriptions": {
      "skill_id": "The skill ID."
    }
  },
  "skills/delete": {
    "accessPath": [
      "skills",
      "delete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/skills/{skill_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "skill_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "parameterDescriptions": {
      "skill_id": "The skill ID."
    }
  },
  "skills/listContent": {
    "accessPath": [
      "skills",
      "listContent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/skills/{skill_id}/content",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "skill_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "parameterDescriptions": {
      "skill_id": "The skill ID."
    }
  },
  "tokenizeText/create": {
    "accessPath": [
      "tokenizeText",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "model",
      "text",
      "user"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/tokenize-text",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Tokenize text with the specified model"
  },
  "videoGenerationModels/list": {
    "accessPath": [
      "videoGenerationModels",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/video-generation-models",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List all video generation models available to the authenticating API key with full information."
  },
  "videoGenerationModels/get": {
    "accessPath": [
      "videoGenerationModels",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/video-generation-models/{model_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "model_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get full information about a video generation model with its model_id.",
    "parameterDescriptions": {
      "model_id": "ID of the model to get."
    }
  },
  "videos/createEdits": {
    "accessPath": [
      "videos",
      "createEdits"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "model",
      "output",
      "prompt",
      "storage_options",
      "user",
      "video"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/videos/edits",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Edit a video based on a prompt.\nThis is an asynchronous operation that returns a request_id for polling."
  },
  "videos/createExtensions": {
    "accessPath": [
      "videos",
      "createExtensions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "duration",
      "model",
      "output",
      "prompt",
      "storage_options",
      "video"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/videos/extensions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Extend a video by generating continuation content.\nThis is an asynchronous operation that returns a request_id for polling."
  },
  "videos/createGenerations": {
    "accessPath": [
      "videos",
      "createGenerations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "aspect_ratio",
      "duration",
      "image",
      "keyframes",
      "model",
      "output",
      "prompt",
      "reference_audios",
      "reference_images",
      "resolution",
      "storage_options",
      "user"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/videos/generations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Generate a video from a text prompt and optionally an image.\nThis is an asynchronous operation that returns a request_id for polling."
  },
  "videos/get": {
    "accessPath": [
      "videos",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/videos/{request_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "request_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get the result of a deferred video generation request.",
    "parameterDescriptions": {
      "request_id": "The deferred request id returned by a previous video generation request."
    }
  }
} satisfies ToolRuntimeMetadataMap;
