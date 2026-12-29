import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "ListSupportedModels": {
    "accessPath": [
      "listSupportedModels"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/supported-models",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "modality",
      "product",
      "search",
      "adapterMode",
      "limit",
      "after"
    ],
    "description": "List supported models"
  },
  "GetSupportedModel": {
    "accessPath": [
      "getSupportedModel"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/supported-models/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a supported model"
  },
  "retrieveVideo": {
    "accessPath": [
      "retrieveVideo"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/videos/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Fetch video metadata"
  },
  "createVideo": {
    "accessPath": [
      "createVideo"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "model",
      "prompt",
      "height",
      "width",
      "resolution",
      "ratio",
      "seconds",
      "fps",
      "steps",
      "seed",
      "guidance_scale",
      "output_format",
      "output_quality",
      "negative_prompt",
      "generate_audio",
      "media"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/videos",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create video"
  },
  "chat-completions": {
    "accessPath": [
      "chatCompletions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "messages",
      "model",
      "max_tokens",
      "stop",
      "temperature",
      "top_p",
      "top_k",
      "context_length_exceeded_behavior",
      "repetition_penalty",
      "stream",
      "logprobs",
      "echo",
      "n",
      "min_p",
      "presence_penalty",
      "frequency_penalty",
      "logit_bias",
      "seed",
      "function_call",
      "response_format",
      "tools",
      "tool_choice",
      "compliance",
      "chat_template_kwargs",
      "safety_model",
      "reasoning_effort",
      "reasoning"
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
    "description": "Create chat completion",
    "baseUrl": "https://api-inference.together.ai"
  },
  "responses": {
    "accessPath": [
      "responses"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "model",
      "input",
      "instructions",
      "max_output_tokens",
      "temperature",
      "top_p",
      "stream",
      "tools",
      "tool_choice",
      "parallel_tool_calls",
      "text",
      "reasoning",
      "include",
      "prompt_cache_key",
      "frequency_penalty",
      "presence_penalty",
      "top_logprobs",
      "truncation",
      "metadata",
      "store"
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
    "description": "Create response"
  },
  "completions": {
    "accessPath": [
      "completions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "prompt",
      "model",
      "max_tokens",
      "stop",
      "temperature",
      "top_p",
      "top_k",
      "repetition_penalty",
      "stream",
      "logprobs",
      "echo",
      "n",
      "safety_model",
      "min_p",
      "presence_penalty",
      "frequency_penalty",
      "logit_bias",
      "seed"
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
    "description": "Create completion"
  },
  "embeddings": {
    "accessPath": [
      "embeddings"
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
    "routeTemplate": "/v1/embeddings",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create embedding"
  },
  "post_v1_images_generations": {
    "accessPath": [
      "postV1ImagesGenerations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "prompt",
      "model",
      "steps",
      "image_url",
      "seed",
      "n",
      "height",
      "width",
      "negative_prompt",
      "response_format",
      "guidance_scale",
      "output_format",
      "image_loras",
      "reference_images",
      "disable_safety_checker"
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
    "description": "Create image"
  },
  "get_v1_files": {
    "accessPath": [
      "getV1Files"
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
    "queryParameterKeys": [],
    "description": "List all files"
  },
  "get_v1_files_id": {
    "accessPath": [
      "getV1FilesId"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/files/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve file metadata"
  },
  "delete_v1_files_id": {
    "accessPath": [
      "deleteV1FilesId"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/files/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a file"
  },
  "get_v1_files_id_content": {
    "accessPath": [
      "getV1FilesIdContent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/files/{id}/content",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get file contents"
  },
  "post_v1_files_upload": {
    "accessPath": [
      "postV1FilesUpload"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "purpose",
      "file_name",
      "file_type",
      "file"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/files/upload",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Upload a file"
  },
  "get_v1_fine_tunes": {
    "accessPath": [
      "getV1FineTunes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/fine-tunes",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List all jobs"
  },
  "post_v1_fine_tunes": {
    "accessPath": [
      "postV1FineTunes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "training_file",
      "validation_file",
      "packing",
      "max_seq_length",
      "model",
      "n_epochs",
      "n_checkpoints",
      "n_evals",
      "batch_size",
      "gradient_accumulation_steps",
      "learning_rate",
      "lr_scheduler",
      "warmup_ratio",
      "max_grad_norm",
      "weight_decay",
      "random_seed",
      "early_stopping_enabled",
      "early_stopping_patience",
      "early_stopping_min_delta",
      "early_stopping_warmup_evals",
      "suffix",
      "wandb_api_key",
      "wandb_base_url",
      "wandb_project_name",
      "wandb_name",
      "wandb_entity",
      "training_method",
      "training_type",
      "multimodal_params",
      "from_checkpoint",
      "from_hf_model",
      "hf_model_revision",
      "hf_api_token",
      "hf_output_repo_name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/fine-tunes",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create job"
  },
  "post_v1_fine_tunes_estimate_price": {
    "accessPath": [
      "postV1FineTunesEstimatePrice"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "training_file",
      "validation_file",
      "model",
      "n_epochs",
      "n_evals",
      "training_method",
      "training_type",
      "from_checkpoint"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/fine-tunes/estimate-price",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Estimate price"
  },
  "post_v1_fine_tunes_preview": {
    "accessPath": [
      "postV1FineTunesPreview"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "model",
      "training_file",
      "training_method",
      "train_on_inputs",
      "top_k"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/fine-tunes/preview",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Preview tokenized data"
  },
  "get_v1_fine_tunes_id": {
    "accessPath": [
      "getV1FineTunesId"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/fine-tunes/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List job"
  },
  "delete_v1_fine_tunes_id": {
    "accessPath": [
      "deleteV1FineTunesId"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1/fine-tunes/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a fine-tune job"
  },
  "get_v1_fine_tunes_id_events": {
    "accessPath": [
      "getV1FineTunesIdEvents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/fine-tunes/{id}/events",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List job events"
  },
  "get_v1_fine_tunes_id_checkpoints": {
    "accessPath": [
      "getV1FineTunesIdCheckpoints"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/fine-tunes/{id}/checkpoints",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List checkpoints"
  },
  "get_v1_fine_tunes_id_download_tokenized_dataset": {
    "accessPath": [
      "getV1FineTunesIdDownloadTokenizedDataset"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/fine-tunes/{id}/download-tokenized-dataset",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Download tokenized dataset"
  },
  "post_v1_fine_tunes_id_cancel": {
    "accessPath": [
      "postV1FineTunesIdCancel"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/fine-tunes/{id}/cancel",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Cancel job"
  },
  "get_v1_fine_tunes_id_metrics": {
    "accessPath": [
      "getV1FineTunesIdMetrics"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/fine-tunes/{id}/metrics",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "global_step_from",
      "global_step_to",
      "logged_at_from",
      "logged_at_to",
      "resolution"
    ],
    "description": "Get metrics",
    "parameterDescriptions": {
      "global_step_from": "Return only metrics with global_step >= this value.",
      "global_step_to": "Return only metrics with global_step <= this value.",
      "logged_at_from": "Return only metrics logged at or after this ISO-8601 timestamp.",
      "logged_at_to": "Return only metrics logged at or before this ISO-8601 timestamp.",
      "resolution": "Number of (uniformly sampled) train metrics to return."
    }
  },
  "get_v1_fine_tunes_models_supported": {
    "accessPath": [
      "getV1FineTunesModelsSupported"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/fine-tunes/models/supported",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List supported models"
  },
  "get_v1_fine_tunes_models_limits": {
    "accessPath": [
      "getV1FineTunesModelsLimits"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/fine-tunes/models/limits",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "model_name"
    ],
    "description": "Get model limits"
  },
  "rerank": {
    "accessPath": [
      "rerank"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "model",
      "query",
      "documents",
      "top_n",
      "return_documents",
      "rank_fields"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/rerank",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a rerank request"
  },
  "audio-speech": {
    "accessPath": [
      "audioSpeech"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "model",
      "input",
      "voice",
      "response_format",
      "language",
      "response_encoding",
      "sample_rate",
      "bit_rate",
      "stream",
      "extra_params"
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
    "description": "Create audio generation request"
  },
  "realtime-tts": {
    "accessPath": [
      "realtimeTts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/audio/speech/websocket",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "model",
      "voice",
      "max_partial_length",
      "language"
    ],
    "description": "Real-time text-to-speech via WebSocket"
  },
  "audio-transcriptions": {
    "accessPath": [
      "audioTranscriptions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "file",
      "model",
      "language",
      "prompt",
      "response_format",
      "temperature",
      "timestamp_granularities",
      "diarize",
      "min_speakers",
      "max_speakers"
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
    "description": "Create audio transcription request"
  },
  "audio-translations": {
    "accessPath": [
      "audioTranslations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "file",
      "model",
      "language",
      "prompt",
      "response_format",
      "temperature",
      "timestamp_granularities"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/audio/translations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create audio translation request"
  },
  "get_v1_batches": {
    "accessPath": [
      "getV1Batches"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/batches",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List batch jobs"
  },
  "post_v1_batches": {
    "accessPath": [
      "postV1Batches"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "endpoint",
      "input_file_id",
      "completion_window",
      "priority",
      "model_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/batches",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a batch job"
  },
  "get_v1_batches_id": {
    "accessPath": [
      "getV1BatchesId"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/batches/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a batch job"
  },
  "post_v1_batches_id_cancel": {
    "accessPath": [
      "postV1BatchesIdCancel"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/batches/{id}/cancel",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Cancel a batch job"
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
    "routeTemplate": "/v3/whoami",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Identify the caller"
  },
  "getBillingUsage": {
    "accessPath": [
      "getBillingUsage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/billing/usage",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "month",
      "organization_id",
      "granularity",
      "limit",
      "after"
    ],
    "description": "Get project billing usage"
  }
} satisfies ToolRuntimeMetadataMap;
