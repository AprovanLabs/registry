import type { AudioFileBinary, AudioFileUrl, AudioTranscriptionResponse, AudioTranslationResponse, BatchJob, BatchJobWithWarning, BillingUsageReport, ChatCompletionMessageParam, DeListSupportedModelsResponse, DeSupportedModel, EmbeddingsResponse, FileDeleteResponse, FileList, FilePurpose, FileResponse, FileType, FineTuneModelLimits, FineTunePreviewResponse, FineTuneTokenizedDatasetRetrieveResponse, FinetuneDeleteResponse, FinetuneListCheckpoints, FinetuneListEvents, FinetuneResponse, FinetuneResponseTruncated, FinetuneTruncatedList, FullTrainingType, ImageResponse, LoRaTrainingType, LrScheduler, MultimodalParams, RerankResponse, ResponseFormatJsonObject, ResponseFormatJsonSchema, ResponseFormatText, ResponsesInputItem, ResponsesReasoningConfig, ResponsesTextConfig, ResponsesTool, ResponsesToolChoice, ToolChoice, ToolsPart, TrainingMethodDpo, TrainingMethodSft, VideoJob, VideoMedia, VideoOutputFormat, WhoamiResponse } from "./schemas.js";

export type TogetherClient = {
  /**
   * Lists Together-hosted base models that can be deployed for dedicated inference, together with their capabilities and certified deployment profiles.
   */
  listSupportedModels: (input: {
    /** Filter models by input modality. */
    modality?: "MODALITY_TEXT" | "MODALITY_IMAGE" | "MODALITY_AUDIO" | "MODALITY_VIDEO";
    /** Filter models by product surface. */
    product?: "PRODUCT_SERVERLESS" | "PRODUCT_DEDICATED" | "PRODUCT_FINE_TUNING";
    /** Case-insensitive search across model IDs, names, and descriptions. */
    search?: string;
    /** Filter models to those with a deployment profile in the selected adapter serving mode. */
    adapterMode?: "ADAPTER_MODE_FIXED" | "ADAPTER_MODE_DYNAMIC" | "ADAPTER_MODE_DISABLED";
    /** Maximum number of models to return. */
    limit?: number;
    /** Cursor from a previous supported-model list response. */
    after?: string;
  }) => Promise<DeListSupportedModelsResponse>;

  /**
   * Retrieves a Together-hosted base model and the certified model, configuration, hardware, and performance profiles available for deployment.
   */
  getSupportedModel: (input: {
    /** Supported model identifier. */
    id: string;
  }) => Promise<DeSupportedModel>;

  /**
   * Fetch video metadata
   */
  retrieveVideo: (input: {
    /** Identifier of video from create response. */
    id: string;
  }) => Promise<VideoJob>;

  /**
   * Create a video
   */
  createVideo: (input: {
    /** The model to be used for the video creation request. */
    model: string;
    /** Text prompt that describes the video to generate. */
    prompt?: string;
    height?: number;
    width?: number;
    /** Video resolution. */
    resolution?: string;
    /** Aspect ratio of the video. */
    ratio?: string;
    /** Clip duration in seconds. */
    seconds?: string;
    /** Frames per second. Defaults to 24. */
    fps?: number;
    /** The number of denoising steps the model performs during video generation. More steps typically result in higher quality output but require longer processing time. */
    steps?: number;
    /** Seed to use in initializing the video generation.  Using the same seed allows deterministic video generation.  If not provided a random seed is generated for each request. */
    seed?: number;
    /** Controls how closely the video generation follows your prompt. Higher values make the model adhere more strictly to your text description, while lower values allow more creative freedom. guidence_scale affects both visual content and temporal consistency.Recommended range is 6.0-10.0 for most video models. Values above 12 may cause over-guidance artifacts or unnatural motion patterns. */
    guidance_scale?: number;
    /** Specifies the format of the output video. Defaults to MP4. */
    output_format?: VideoOutputFormat;
    /** Compression quality. Defaults to 20. */
    output_quality?: number;
    /** Similar to prompt, but specifies what to avoid instead of what to include */
    negative_prompt?: string;
    /** Whether to generate audio for the video. */
    generate_audio?: boolean;
    /** Media inputs for video generation. The accepted fields depend on the model type (e.g. i2v, r2v, t2v, videoedit). */
    media?: VideoMedia;
  }) => Promise<VideoJob>;

  /**
   * Generate a model response for a given chat conversation. Supports single queries and multi-turn conversations with system, user, and assistant messages.
   */
  chatCompletions: (input: {
    /** A list of messages comprising the conversation so far. */
    messages: (ChatCompletionMessageParam)[];
    /** The name of the model to query.<br> <br> [See all of Together AI's chat models](https://docs.together.ai/docs/serverless-models#chat-models)  */
    model: string;
    /** The maximum number of tokens to generate. */
    max_tokens?: number;
    /** A list of string sequences that truncate (stop) inference text output. For example, "</s>" stops generation as soon as the model generates the given token. */
    stop?: (string)[];
    /** A decimal number from 0-1 that determines the degree of randomness in the response. A temperature less than 1 favors more correctness and is appropriate for question answering or summarization. A value closer to 1 introduces more randomness in the output. */
    temperature?: number;
    /** A percentage (also called the nucleus parameter) that's used to dynamically adjust the number of choices for each predicted token based on the cumulative probabilities. It specifies a probability threshold below which all less likely tokens are filtered out. This technique helps maintain diversity and generate more fluent and natural-sounding text. */
    top_p?: number;
    /** An integer that's used to limit the number of choices for the next predicted word or token. It specifies the maximum number of tokens to consider at each step, based on their probability of occurrence. This technique helps to speed up the generation process and can improve the quality of the generated text by focusing on the most likely options. */
    top_k?: number;
    /** Defines the behavior of the API when max_tokens exceed the maximum context length of the model. When set to 'error', the API returns 400 with an appropriate error message. When set to 'truncate', overrides max_tokens with the maximum context length of the model. */
    context_length_exceeded_behavior?: "truncate" | "error";
    /** A number that controls the diversity of generated text by reducing the likelihood of repeated sequences. Higher values decrease repetition. */
    repetition_penalty?: number;
    /** If true, stream tokens as Server-Sent Events as the model generates them instead of waiting for the full model response. The stream terminates with `data: [DONE]`. If false, return a single JSON object containing the results. */
    stream?: boolean;
    /** An integer between 0 and 20 of the top k tokens to return log probabilities for at each generation step, instead of only the sampled token. Log probabilities help assess model confidence in token predictions. */
    logprobs?: number;
    /** If true, the response contains the prompt. Can be used with `logprobs` to return prompt logprobs. */
    echo?: boolean;
    /** The number of completions to generate for each prompt. */
    n?: number;
    /** A number between 0 and 1 that can be used as an alternative to top_p and top-k. */
    min_p?: number;
    /** A number between -2.0 and 2.0 where a positive value increases the likelihood of a model talking about new topics. */
    presence_penalty?: number;
    /** A number between -2.0 and 2.0 where a positive value decreases the likelihood of repeating tokens that have already been mentioned. */
    frequency_penalty?: number;
    /** Adjusts the likelihood of specific tokens appearing in the generated output. */
    logit_bias?: { [key: string]: number | undefined };
    /** Seed value for reproducibility. */
    seed?: number;
    function_call?: "none" | "auto" | { name: string };
    /** An object specifying the format that the model must output.  Setting to `{ "type": "json_schema", "json_schema": {...} }` enables Structured Outputs which ensures the model will match your supplied JSON schema. Learn more in the [Structured Outputs guide](https://docs.together.ai/docs/json-mode).  Setting to `{ "type": "json_object" }` enables the older JSON mode, which ensures the message the model generates is valid JSON. Using `json_schema` is preferred for models that support it.  */
    response_format?: ResponseFormatText | ResponseFormatJsonSchema | ResponseFormatJsonObject;
    /** A list of tools the model may call. Currently, only functions are supported as a tool. Use this to provide a list of functions the model may generate JSON inputs for. */
    tools?: (ToolsPart)[];
    /** Controls which (if any) function is called by the model. By default uses `auto`, which lets the model pick between generating a message or calling a function. */
    tool_choice?: string | ToolChoice;
    compliance?: unknown;
    /** Additional configuration to pass to model engine. */
    chat_template_kwargs?: { [key: string]: unknown };
    /** The name of the moderation model used to validate tokens. Choose from the available moderation models found [here](https://docs.together.ai/docs/inference-models#moderation-models). */
    safety_model?: string;
    /** Controls the level of reasoning effort the model should apply when generating responses. Higher values may result in more thoughtful and detailed responses but may take longer to generate. */
    reasoning_effort?: "low" | "medium" | "high";
    /** For models that support toggling reasoning functionality, this object can be used to control that functionality. */
    reasoning?: { enabled?: boolean };
  }) => Promise<ReadableStream<Uint8Array>>;

  /**
   * Create a model response using the OpenAI Responses API format, supporting streaming, function calling, custom tools, client-side `tool_search`, structured outputs, and reasoning.  Requests are **stateless**: Together does not persist responses or conversation state, so pass the full conversation history in `input` on every turn.  For dedicated model inference, send requests to `https://api-inference.together.ai/v1/responses` with your endpoint string as `model`. 
   */
  responses: (input: {
    /** Model ID to run inference against (for example `zai-org/GLM-5.3`, `zai-org/GLM-5.3-Flash`, `zai-org/GLM-5.2`, or `deepseek-ai/DeepSeek-V4.1-Flash-1017`), or a dedicated endpoint name when calling `https://api-inference.together.ai/v1/responses`. */
    model: string;
    /** A prompt string or an array of input items representing the full conversation history. Because requests are stateless, include prior user messages, model `output` items, and any tool outputs on each follow-up request. */
    input: string | (ResponsesInputItem)[];
    /** System-level instructions inserted before the conversation `input`. */
    instructions?: string | null;
    /** Upper bound on the number of generated tokens, including reasoning tokens. */
    max_output_tokens?: number | null;
    /** Sampling temperature between 0 and 2. Higher values increase randomness. */
    temperature?: number | null;
    /** Nucleus sampling threshold between 0 and 1. */
    top_p?: number | null;
    /** When `true`, streams Server-Sent Events (`text/event-stream`) as output items are generated instead of returning a single JSON response. */
    stream?: boolean;
    /** Client-executed tools the model may call. Hosted server-side tools (such as `file_search`, `code_interpreter`, `image_generation`, `computer_use_preview`, and remote `mcp` URLs) are not supported. */
    tools?: (ResponsesTool)[];
    tool_choice?: ResponsesToolChoice;
    /** Whether the model may emit multiple tool calls in a single response turn. */
    parallel_tool_calls?: boolean;
    text?: ResponsesTextConfig;
    reasoning?: ResponsesReasoningConfig;
    /** Additional fields to include in the response output. Passing `reasoning.encrypted_content` returns a base64-encoded copy of the reasoning text on `reasoning` items for stateless multi-turn replay (not encrypted). */
    include?: ("reasoning.encrypted_content")[];
    /** Stable routing key (such as a conversation or session ID) used to route related requests together and improve automatic prefix cache hit rates. */
    prompt_cache_key?: string | null;
    /** Penalty applied to tokens based on their existing frequency in the generated text. */
    frequency_penalty?: number | null;
    /** Penalty applied to tokens that have already appeared in the generated text. */
    presence_penalty?: number | null;
    /** Number of most likely tokens to return log probabilities for at each position. */
    top_logprobs?: number | null;
    /** Context truncation strategy when input approaches the model context window. */
    truncation?: "disabled" | "auto";
    /** Up to 16 string key-value pairs echoed back on the response object. */
    metadata?: { [key: string]: string | undefined } | null;
    /** Accepted for OpenAI SDK compatibility. Together serves Responses statelessly and does not persist responses even when `store` is `true`. */
    store?: boolean;
  }) => Promise<ReadableStream<Uint8Array>>;

  /**
   * Generate text completions for a given prompt using a language, code, or image model.
   */
  completions: (input: {
    /** A string providing context for the model to complete. */
    prompt: string;
    /** The name of the model to query.<br> <br> [See all of Together AI's chat models](https://docs.together.ai/docs/serverless-models#chat-models)  */
    model: "meta-llama/Llama-2-70b-hf" | "mistralai/Mistral-7B-v0.1" | "mistralai/Mixtral-8x7B-v0.1" | "Meta-Llama/Llama-Guard-7b" | string;
    /** The maximum number of tokens to generate. */
    max_tokens?: number;
    /** A list of string sequences that truncate (stop) inference text output. For example, "</s>" stops generation as soon as the model generates the given token. */
    stop?: (string)[];
    /** A decimal number from 0-1 that determines the degree of randomness in the response. A temperature less than 1 favors more correctness and is appropriate for question answering or summarization. A value closer to 1 introduces more randomness in the output. */
    temperature?: number;
    /** A percentage (also called the nucleus parameter) that's used to dynamically adjust the number of choices for each predicted token based on the cumulative probabilities. It specifies a probability threshold below which all less likely tokens are filtered out. This technique helps maintain diversity and generate more fluent and natural-sounding text. */
    top_p?: number;
    /** An integer that's used to limit the number of choices for the next predicted word or token. It specifies the maximum number of tokens to consider at each step, based on their probability of occurrence. This technique helps to speed up the generation process and can improve the quality of the generated text by focusing on the most likely options. */
    top_k?: number;
    /** A number that controls the diversity of generated text by reducing the likelihood of repeated sequences. Higher values decrease repetition. */
    repetition_penalty?: number;
    /** If true, stream tokens as Server-Sent Events as the model generates them instead of waiting for the full model response. The stream terminates with `data: [DONE]`. If false, return a single JSON object containing the results. */
    stream?: boolean;
    /** An integer between 0 and 20 of the top k tokens to return log probabilities for at each generation step, instead of only the sampled token. Log probabilities help assess model confidence in token predictions. */
    logprobs?: number;
    /** If true, the response contains the prompt. Can be used with `logprobs` to return prompt logprobs. */
    echo?: boolean;
    /** The number of completions to generate for each prompt. */
    n?: number;
    /** The name of the moderation model used to validate tokens. Choose from the available moderation models found [here](https://docs.together.ai/docs/inference-models#moderation-models). */
    safety_model?: "Meta-Llama/Llama-Guard-7b" | string;
    /** A number between 0 and 1 that can be used as an alternative to top-p and top-k. */
    min_p?: number;
    /** A number between -2.0 and 2.0 where a positive value increases the likelihood of a model talking about new topics. */
    presence_penalty?: number;
    /** A number between -2.0 and 2.0 where a positive value decreases the likelihood of repeating tokens that have already been mentioned. */
    frequency_penalty?: number;
    /** Adjusts the likelihood of specific tokens appearing in the generated output. */
    logit_bias?: { [key: string]: number | undefined };
    /** Seed value for reproducibility. */
    seed?: number;
  }) => Promise<ReadableStream<Uint8Array>>;

  /**
   * Generate vector embeddings for one or more text inputs. Returns numerical arrays representing semantic meaning, useful for search, classification, and retrieval.
   */
  embeddings: (input: {
    /** The name of the embedding model to use.<br> <br> [See all of Together AI's embedding models](https://docs.together.ai/docs/serverless-models#embedding-models)  */
    model: "WhereIsAI/UAE-Large-V1" | "BAAI/bge-large-en-v1.5" | "BAAI/bge-base-en-v1.5" | "togethercomputer/m2-bert-80M-8k-retrieval" | string;
    input: string | (string)[];
  }) => Promise<EmbeddingsResponse>;

  /**
   * Use an image model to generate an image for a given prompt.
   */
  postV1ImagesGenerations: (input: {
    /** A description of the desired images. Maximum length varies by model. */
    prompt: string;
    /** The model to use for image generation.<br> <br> [See all of Together AI's image models](https://docs.together.ai/docs/serverless-models#image-models)  */
    model: "black-forest-labs/FLUX.1-schnell-Free" | "black-forest-labs/FLUX.1-schnell" | "black-forest-labs/FLUX.1.1-pro" | string;
    /** Number of generation steps. */
    steps?: number;
    /** URL of an image to use for image models that support it. */
    image_url?: string;
    /** Seed used for generation. Can be used to reproduce image generations. */
    seed?: number;
    /** Number of image results to generate. */
    n?: number;
    /** Height of the image to generate in number of pixels. */
    height?: number;
    /** Width of the image to generate in number of pixels. */
    width?: number;
    /** The prompt or prompts not to guide the image generation. */
    negative_prompt?: string;
    /** Format of the image response. Can be either a base64 string or a URL. */
    response_format?: "base64" | "url";
    /** Adjusts the alignment of the generated image with the input prompt. Higher values (e.g., 8-10) make the output more faithful to the prompt, while lower values (e.g., 1-5) encourage more creative freedom. */
    guidance_scale?: number;
    /** The format of the image response. Can be either be `jpeg` or `png`. Defaults to `jpeg`. */
    output_format?: "jpeg" | "png";
    /** An array of objects that define LoRAs (Low-Rank Adaptations) to influence the generated image. */
    image_loras?: ({ path: string; scale: number })[];
    /** An array of image URLs that guide the overall appearance and style of the generated image. These reference images influence the visual characteristics consistently across the generation. */
    reference_images?: (string)[];
    /** If true, disables the safety checker for image generation. */
    disable_safety_checker?: boolean;
  }) => Promise<ImageResponse>;

  /**
   * List the metadata for all uploaded data files.
   */
  getV1Files: () => Promise<FileList>;

  /**
   * Retrieve the metadata for a single uploaded data file.
   */
  getV1FilesId: (input: {
    /** The ID of the file to retrieve */
    id: string;
  }) => Promise<FileResponse>;

  /**
   * Delete a previously uploaded data file.
   */
  deleteV1FilesId: (input: {
    /** The ID of the file to delete */
    id: string;
  }) => Promise<FileDeleteResponse>;

  /**
   * Get the contents of a single uploaded data file.
   */
  getV1FilesIdContent: (input: {
    /** The ID of the file to get the content of */
    id: string;
  }) => Promise<string>;

  /**
   * Upload a file with specified purpose, file name, and file type.
   */
  postV1FilesUpload: (input: {
    purpose: FilePurpose;
    /** The name of the file being uploaded. Must be valid UTF-8, must not contain null characters, and must not exceed 128 bytes. */
    file_name: string;
    file_type?: FileType;
    /** The content of the file being uploaded */
    file: string;
  }) => Promise<FileResponse>;

  /**
   * List the metadata for all fine-tuning jobs. Returns a list of FinetuneResponseTruncated objects.
   */
  getV1FineTunes: () => Promise<FinetuneTruncatedList>;

  /**
   * Create a fine-tuning job with the provided model and training data.
   */
  postV1FineTunes: (input: {
    /** File-ID of a training file uploaded to the Together API */
    training_file: string;
    /** File-ID of a validation file uploaded to the Together API */
    validation_file?: string;
    /** Whether to use sequence packing for training. This flag has no effect if the training data is in Parquet format. */
    packing?: boolean;
    /** Maximum sequence length to use for training. If not specified, the maximum allowed for the model and training method will be used. */
    max_seq_length?: number;
    /** Name of the base model to run fine-tune job on */
    model: string;
    /** Number of complete passes through the training dataset (higher values may improve results but increase cost and risk of overfitting) */
    n_epochs?: number;
    /** Number of intermediate model versions saved during training for evaluation */
    n_checkpoints?: number;
    /** Number of evaluations to be run on a given validation set during training */
    n_evals?: number;
    /** Number of training examples processed together (larger batches use more memory but may train faster). Defaults to "max". We use training optimizations like packing, so the effective batch size may be different than the value you set. */
    batch_size?: number | "max";
    /** Number of steps to accumulate gradients before performing a weight update. If omitted or set to 0, the model default is used. */
    gradient_accumulation_steps?: number;
    /** Controls how quickly the model adapts to new information (too high may cause instability, too low may slow convergence) */
    learning_rate?: number;
    /** The learning rate scheduler to use. It specifies how the learning rate is adjusted during training. */
    lr_scheduler?: LrScheduler;
    /** The percent of steps at the start of training to linearly increase the learning rate. */
    warmup_ratio?: number;
    /** Max gradient norm to be used for gradient clipping. Set to 0 to disable. */
    max_grad_norm?: number;
    /** Weight decay. Regularization parameter for the optimizer. */
    weight_decay?: number;
    /** Random seed for reproducible training. When set, the same seed produces the same run (e.g. data shuffle, init). If omitted or null, the server applies its default seed (e.g. 42).  */
    random_seed?: number | null;
    /** Whether to stop training early when validation loss stops improving. Requires a validation_file, and n_evals must be at least early_stopping_patience + early_stopping_warmup_evals + 1 so a plateau can be detected.  */
    early_stopping_enabled?: boolean;
    /** Number of consecutive evaluations with no improvement in validation loss to allow before stopping. Only applies when early_stopping_enabled is true.  */
    early_stopping_patience?: number;
    /** Minimum decrease in validation loss for an evaluation to count as an improvement. Larger values treat small gains as non-improvements, causing training to stop sooner. Only applies when early_stopping_enabled is true.  */
    early_stopping_min_delta?: number;
    /** Number of initial evaluations excluded from the early-stopping decision. These still establish the baseline validation loss but do not count toward patience. Set to 0 to disable warmup; if omitted, defaults to 1. Only applies when early_stopping_enabled is true.  */
    early_stopping_warmup_evals?: number | null;
    /** Suffix to add to your fine-tuned model name. Must be at most 64 characters long. */
    suffix?: string;
    /** Integration key for tracking experiments and model metrics on W&B platform */
    wandb_api_key?: string;
    /** The base URL of a dedicated Weights & Biases instance. */
    wandb_base_url?: string;
    /** The Weights & Biases project for your run. If not specified, uses `together` as the project name. */
    wandb_project_name?: string;
    /** The Weights & Biases name for your run. */
    wandb_name?: string;
    /** The Weights & Biases entity for your run. */
    wandb_entity?: string;
    /** The training method to use. 'sft' for Supervised Fine-Tuning or 'dpo' for Direct Preference Optimization. */
    training_method?: TrainingMethodSft | TrainingMethodDpo;
    /** The training type to use. Defaults to LoRA if not provided. */
    training_type?: FullTrainingType | LoRaTrainingType | null;
    multimodal_params?: MultimodalParams;
    /** The checkpoint identifier to continue training from a previous fine-tuning job. Format is `{$JOB_ID}` or `{$OUTPUT_MODEL_NAME}` or `{$JOB_ID}:{$STEP}` or `{$OUTPUT_MODEL_NAME}:{$STEP}`. The step value is optional; without it, uses the final checkpoint. */
    from_checkpoint?: string;
    /** The Hugging Face Hub repo to start training from. Should be as close as possible to the base model (specified by the `model` argument) in terms of architecture and size. */
    from_hf_model?: string;
    /** The revision of the Hugging Face Hub model to continue training from. E.g., hf_model_revision=main (default, used if the argument is not provided) or hf_model_revision='607a30d783dfa663caf39e06633721c8d4cfcd7e' (specific commit). */
    hf_model_revision?: string;
    /** The API token for the Hugging Face Hub. */
    hf_api_token?: string;
    /** The name of the Hugging Face repository to upload the fine-tuned model to. */
    hf_output_repo_name?: string;
  }) => Promise<FinetuneResponseTruncated>;

  /**
   * Estimate the price of a fine-tuning job.
   */
  postV1FineTunesEstimatePrice: (input: {
    /** File-ID of a training file uploaded to the Together API */
    training_file: string;
    /** File-ID of a validation file uploaded to the Together API */
    validation_file?: string;
    /** Name of the base model to run fine-tune job on */
    model?: string;
    /** Number of complete passes through the training dataset (higher values may improve results but increase cost and risk of overfitting) */
    n_epochs?: number;
    /** Number of evaluations to be run on a given validation set during training */
    n_evals?: number;
    /** The training method to use. 'sft' for Supervised Fine-Tuning or 'dpo' for Direct Preference Optimization. */
    training_method?: TrainingMethodSft | TrainingMethodDpo;
    /** The training type to use. Defaults to LoRA if not provided. */
    training_type?: FullTrainingType | LoRaTrainingType | null;
    /** The checkpoint identifier to continue training from a previous fine-tuning job. Format is `{$JOB_ID}` or `{$OUTPUT_MODEL_NAME}` or `{$JOB_ID}:{$STEP}` or `{$OUTPUT_MODEL_NAME}:{$STEP}`. The step value is optional; without it, uses the final checkpoint. */
    from_checkpoint?: string;
  }) => Promise<{ estimation_available: true; estimated_total_price?: number; allowed_to_proceed?: boolean; user_limit?: number; estimated_train_token_count?: number; estimated_eval_token_count?: number } | { estimation_available: false; unavailable_reason: "multimodal_dataset" | "train_file_not_validated" | "eval_file_not_validated" | "train_file_invalid" | "eval_file_invalid" }>;

  /**
   * Preview how sampled rows from a fine-tuning training file will be tokenized before packing.
   */
  postV1FineTunesPreview: (input: {
    /** Name of the base model whose tokenizer and chat template will be used. */
    model: string;
    /** File-ID of the uploaded JSONL training file to sample for preview. */
    training_file: string;
    /** Fine-tuning method to preview. Only supervised fine-tuning is currently supported. */
    training_method?: "sft";
    /** Whether prompt or user-message tokens should contribute to training loss in the preview. */
    train_on_inputs?: boolean;
    /** Maximum number of rows from the start of the training file to tokenize. */
    top_k?: number;
  }) => Promise<FineTunePreviewResponse>;

  /**
   * List the metadata for a single fine-tuning job.
   */
  getV1FineTunesId: (input: {
    /** The ID of the job to retrieve */
    id: string;
  }) => Promise<FinetuneResponse>;

  /**
   * Delete a fine-tuning job.
   */
  deleteV1FineTunesId: (input: {
    /** The ID of the fine-tune job to delete */
    id: string;
  }) => Promise<FinetuneDeleteResponse>;

  /**
   * List the events for a single fine-tuning job.
   */
  getV1FineTunesIdEvents: (input: {
    /** The ID of the fine-tune job to list events for */
    id: string;
  }) => Promise<FinetuneListEvents>;

  /**
   * List the checkpoints for a single fine-tuning job.
   */
  getV1FineTunesIdCheckpoints: (input: {
    /** The ID of the fine-tune job to list checkpoints for */
    id: string;
  }) => Promise<FinetuneListCheckpoints>;

  /**
   * Get a presigned URL for the tokenized dataset archive generated for a fine-tune job.
   */
  getV1FineTunesIdDownloadTokenizedDataset: (input: {
    /** The ID of the fine-tune job whose tokenized dataset should be downloaded. */
    id: string;
  }) => Promise<FineTuneTokenizedDatasetRetrieveResponse>;

  /**
   * Cancel a currently running fine-tuning job. Returns a FinetuneResponseTruncated object.
   */
  postV1FineTunesIdCancel: (input: {
    /** Fine-tune ID to cancel. A string that starts with `ft-`. */
    id: string;
  }) => Promise<FinetuneResponseTruncated>;

  /**
   * Retrieves recorded training metrics for a fine-tuning job in chronological order. All query parameters are optional: omit them to retrieve all metrics. 
   */
  getV1FineTunesIdMetrics: (input: {
    /** Fine-tune job ID. A string that starts with `ft-`. */
    id: string;
    /** Return only metrics with global_step >= this value. */
    global_step_from?: number;
    /** Return only metrics with global_step <= this value. */
    global_step_to?: number;
    /** Return only metrics logged at or after this ISO-8601 timestamp. */
    logged_at_from?: string;
    /** Return only metrics logged at or before this ISO-8601 timestamp. */
    logged_at_to?: string;
    /** Number of (uniformly sampled) train metrics to return. */
    resolution?: number;
  }) => Promise<{ metrics?: ({ [key: string]: number | undefined })[] }>;

  /**
   * List models supported for fine-tuning.
   */
  getV1FineTunesModelsSupported: () => Promise<{ models: (string)[]; detailed_models: ({ name: string; parent_model: string })[] }>;

  /**
   * Get model limits for a specific fine-tuning model.
   */
  getV1FineTunesModelsLimits: (input: {
    /** The model name to get limits for. */
    model_name: string;
  }) => Promise<FineTuneModelLimits>;

  /**
   * Rerank a list of documents by relevance to a query. Returns a relevance score and ordering index for each document.
   */
  rerank: (input: {
    /** The model to be used for the rerank request.<br> <br> [See all of Together AI's rerank models](https://docs.together.ai/docs/serverless-models#rerank-models)  */
    model: "Salesforce/Llama-Rank-v1" | string;
    /** The search query to be used for ranking. */
    query: string;
    /** List of documents, which can be either strings or objects. */
    documents: ({ [key: string]: unknown })[] | (string)[];
    /** The number of top results to return. */
    top_n?: number;
    /** Whether to return supplied documents with the response. */
    return_documents?: boolean;
    /** List of keys in the JSON Object document to rank by. Defaults to use all supplied keys for ranking. */
    rank_fields?: (string)[];
  }) => Promise<RerankResponse>;

  /**
   * Generate audio from input text
   */
  audioSpeech: (input: {
    /** The name of the model to query.<br> <br> [See all of Together AI's chat models](https://docs.together.ai/docs/serverless-models#audio-models) The current supported tts models are: - cartesia/sonic - hexgrad/Kokoro-82M  */
    model: "cartesia/sonic" | "hexgrad/Kokoro-82M" | string;
    /** Input text to generate the audio for */
    input: string;
    /** The voice to use for generating the audio. The voices supported are different for each model. For eg - for hexgrad/Kokoro-82M, one of the voices supported is af_alloy and for cartesia/sonic, one of the voices supported is "friendly sidekick". <br> <br> You can view the voices supported for each model using the /v1/voices endpoint sending the model name as the query parameter. [View all supported voices here](https://docs.together.ai/docs/text-to-speech#supported-voices). <br> <br> `hexgrad/Kokoro-82M` additionally supports voice mixing, where two or more voices are combined into a single blended voice by joining their names with `+` (e.g. `af_bella+af_heart`). Optional per-voice weights can be provided in parentheses (e.g. `af_bella(2)+af_heart(1)`). Other models require a single voice name.  */
    voice: string;
    /** The format of audio output. Supported formats are mp3, wav, raw if streaming is false. If streaming is true, the only supported format is raw. */
    response_format?: "mp3" | "wav" | "raw";
    /** Language or locale of input text. Accepts ISO 639-1 language codes (e.g., `en`, `fr`, `es`, `zh`) as well as locale codes for region-specific variants. Locale codes must be lowercase (e.g., `zh-hk` for Cantonese).  */
    language?: string;
    /** Audio encoding of response. Only applicable when response_format is raw or pcm. Cartesia models respect this parameter and support all values. Kokoro and Minimax models always return pcm_s16le regardless of this setting. */
    response_encoding?: "pcm_f32le" | "pcm_s16le" | "pcm_mulaw" | "pcm_alaw";
    /** Sampling rate in Hz for the output audio. Cartesia and Minimax models respect this parameter. Kokoro models always output at 24000 Hz regardless of this setting. */
    sample_rate?: number;
    /** Bitrate of the MP3 audio output in bits per second. Only applicable when response_format is mp3. Higher values produce better audio quality at larger file sizes. Default is 128000. Currently supported on Cartesia models. */
    bit_rate?: 32000 | 64000 | 96000 | 128000 | 192000;
    /** If true, output is streamed for several characters at a time instead of waiting for the full response. The stream terminates with `data: [DONE]`. If false, return the encoded audio as octet stream */
    stream?: boolean;
    /** Additional model-specific parameters that fine-tune speech generation behavior. */
    extra_params?: { pronunciation_dict?: (string)[] };
  }) => Promise<ReadableStream<Uint8Array>>;

  /**
   * Establishes a WebSocket connection for real-time text-to-speech generation. This endpoint uses WebSocket protocol (wss://api.together.ai/v1/audio/speech/websocket) for bidirectional streaming communication.  **Connection Setup:** - Protocol: WebSocket (wss://) - Authentication: Pass API key as Bearer token in Authorization header - Parameters: Sent as query parameters (model, voice, max_partial_length, language)  **Client Events:** - `tts_session.updated`: Update session parameters like voice. The `session` object also accepts an `extra_params` field for additional model-specific parameters that fine-tune speech generation behavior, such as `pronunciation_dict` (a list of pronunciation rules for specific characters or symbols, where each entry uses the format `"<source>/<replacement>"` (e.g., `["omg/oh my god"]`) to override how the model pronounces matching tokens).   ```json   {     "type": "tts_session.updated",     "session": {       "voice": "tara",       "extra_params": {         "pronunciation_dict": ["omg/oh my god"]       }     }   }   ``` - `input_text_buffer.append`: Send text chunks for TTS generation   ```json   {     "type": "input_text_buffer.append",     "text": "Hello, this is a test."   }   ``` - `input_text_buffer.clear`: Clear the buffered text   ```json   {     "type": "input_text_buffer.clear"   }   ``` - `input_text_buffer.commit`: Signal end of text input and process remaining text   ```json   {     "type": "input_text_buffer.commit"   }   ```  **Server Events:** - `session.created`: Initial session confirmation (sent first)   ```json   {     "event_id": "evt_123456",     "type": "session.created",     "session": {       "id": "session-id",       "object": "realtime.tts.session",       "modalities": ["text", "audio"],       "model": "hexgrad/Kokoro-82M",       "voice": "tara"     }   }   ``` - `conversation.item.input_text.received`: Acknowledgment that text was received   ```json   {     "type": "conversation.item.input_text.received",     "text": "Hello, this is a test."   }   ``` - `conversation.item.audio_output.delta`: Audio chunks as base64-encoded data   ```json   {     "type": "conversation.item.audio_output.delta",     "item_id": "tts_1",     "delta": "<base64_encoded_audio_chunk>"   }   ``` - `conversation.item.audio_output.done`: Audio generation complete for an item   ```json   {     "type": "conversation.item.audio_output.done",     "item_id": "tts_1"   }   ``` - `conversation.item.tts.failed`: Error occurred   ```json   {     "type": "conversation.item.tts.failed",     "error": {       "message": "Error description",       "type": "invalid_request_error",       "param": null,       "code": "invalid_api_key"     }   }   ```  **Text Processing:** - Partial text (no sentence ending) is held in buffer until:   - We believe that the text is complete enough to be processed for TTS generation   - The partial text exceeds `max_partial_length` characters (default: 250)   - The `input_text_buffer.commit` event is received  **Audio Format:** - Format: Raw PCM (s16le, mono) - Sample Rate: 24000 Hz - Encoding: Base64 (per delta event) - Delivered via `conversation.item.audio_output.delta` events  **Error Codes:** - `invalid_api_key`: Invalid API key provided (401) - `missing_api_key`: Authorization header missing (401) - `model_not_available`: Invalid or unavailable model (400) - Invalid text format errors (400) 
   */
  realtimeTts: (input: {
    /** The TTS model to use for speech generation. Can also be set via `tts_session.updated` event. */
    model?: "hexgrad/Kokoro-82M" | "cartesia/sonic-english";
    /** The voice to use for speech generation. Default is 'tara'. Available voices vary by model. Can also be updated via `tts_session.updated` event.  */
    voice?: string;
    /** Maximum number of characters in partial text before forcing TTS generation even without a sentence ending. Helps reduce latency for long text without punctuation.  */
    max_partial_length?: number;
    /** Language or locale of input text. Accepts ISO 639-1 language codes (e.g., `en`, `fr`, `es`, `zh`) as well as locale codes for region-specific variants. Locale codes must be lowercase (e.g., `zh-hk` for Cantonese). Can also be set via `tts_session.updated` event.  */
    language?: string;
  }) => Promise<unknown>;

  /**
   * Transcribes audio into text
   */
  audioTranscriptions: (input: {
    /** Audio file upload or public HTTP/HTTPS URL. Supported formats: .wav, .mp3, .m4a, .webm, .flac, .ogg, .opus, .aac. Maximum duration 4 hours; longer audio is rejected with `audio_too_long`. Binary uploads are additionally capped at 80 MB (HTTP 413); URL-fetched audio is capped at 1 GB. */
    file: AudioFileBinary | AudioFileUrl;
    /** Model to use for transcription */
    model?: "openai/whisper-large-v3";
    /** Optional ISO 639-1 language code. If `auto` is provided, language is auto-detected. */
    language?: string;
    /** Optional text to bias decoding. Supported only on Whisper-family models (e.g. `openai/whisper-large-v3`). Other STT models (e.g. `nvidia/parakeet-tdt-0.6b-v3`) accept the field for API compatibility but ignore it. */
    prompt?: string;
    /** The format of the response */
    response_format?: "json" | "verbose_json";
    /** Sampling temperature between 0.0 and 1.0 */
    temperature?: number;
    /** Controls level of timestamp detail in verbose_json. Only used when response_format is verbose_json. Can be a single granularity or an array to get multiple levels. */
    timestamp_granularities?: "segment" | "word" | ("segment" | "word")[];
    /** Whether to enable speaker diarization. When enabled, you will get the speaker id for each word in the transcription. In the response, in the words array, you will get the speaker id for each word. In addition, we also return the speaker_segments array which contains the speaker id for each speaker segment along with the start and end time of the segment along with all the words in the segment. <br> <br> For eg - ... "speaker_segments": [   "speaker_id": "SPEAKER_00",   "start": 0,   "end": 30.02,   "words": [     {       "id": 0,       "word": "Tijana",       "start": 0,       "end": 11.475,       "speaker_id": "SPEAKER_00"     },     ...  */
    diarize?: boolean;
    /** Minimum number of speakers expected in the audio. Used to improve diarization accuracy when the approximate number of speakers is known. */
    min_speakers?: number;
    /** Maximum number of speakers expected in the audio. Used to improve diarization accuracy when the approximate number of speakers is known. */
    max_speakers?: number;
  }) => Promise<AudioTranscriptionResponse>;

  /**
   * Translates audio into English
   */
  audioTranslations: (input: {
    /** Audio file upload or public HTTP/HTTPS URL. Supported formats: .wav, .mp3, .m4a, .webm, .flac, .ogg, .opus, .aac. Maximum duration 4 hours; longer audio is rejected with `audio_too_long`. Binary uploads are additionally capped at 80 MB (HTTP 413); URL-fetched audio is capped at 1 GB. */
    file: string | string;
    /** Model to use for translation */
    model?: "openai/whisper-large-v3";
    /** Target output language. Optional ISO 639-1 language code. If omitted, language is set to English. */
    language?: string;
    /** Optional text to bias decoding. Supported only on Whisper-family models (e.g. `openai/whisper-large-v3`). Other STT models (e.g. `nvidia/parakeet-tdt-0.6b-v3`) accept the field for API compatibility but ignore it. */
    prompt?: string;
    /** The format of the response */
    response_format?: "json" | "verbose_json";
    /** Sampling temperature between 0.0 and 1.0 */
    temperature?: number;
    /** Controls level of timestamp detail in verbose_json. Only used when response_format is verbose_json. Can be a single granularity or an array to get multiple levels. */
    timestamp_granularities?: "segment" | "word" | ("segment" | "word")[];
  }) => Promise<AudioTranslationResponse>;

  /**
   * List all batch jobs for the authenticated user
   */
  getV1Batches: () => Promise<(BatchJob)[]>;

  /**
   * Create a new batch job with the given input file and endpoint
   */
  postV1Batches: (input: {
    /** The endpoint to use for batch processing. Each line of the uploaded input file is dispatched against this endpoint. - `/v1/chat/completions` — chat completion batches - `/v1/audio/transcriptions` — audio transcription batches (e.g. `openai/whisper-large-v3`) - `/v1/audio/translations` — audio translation batches  */
    endpoint: "/v1/chat/completions" | "/v1/audio/transcriptions" | "/v1/audio/translations";
    /** ID of the uploaded input file containing batch requests */
    input_file_id: string;
    /** Time window for batch completion (optional) */
    completion_window?: string;
    /** Priority for batch processing (optional) */
    priority?: number;
    /** Model to use for processing batch requests */
    model_id?: string;
  }) => Promise<BatchJobWithWarning>;

  /**
   * Get details of a batch job by ID
   */
  getV1BatchesId: (input: {
    /** The ID of the batch job to retrieve */
    id: string;
  }) => Promise<BatchJob>;

  /**
   * Cancel a batch job by ID
   */
  postV1BatchesIdCancel: (input: {
    /** The ID of the batch job to cancel */
    id: string;
  }) => Promise<BatchJob>;

  /**
   * Returns identity information for the authenticated caller. Accepts project API keys, organization API keys, and user session JWTs. The response `type` indicates which fields are present. For project-scoped credentials, `project.slug` can be used with an endpoint slug as `<project_slug>/<endpoint_slug>` to form the `model` value in dedicated endpoint inference calls. 
   */
  whoami: () => Promise<WhoamiResponse>;

  /**
   * Returns billing usage for the project associated with the authentication token. Finalized usage is grouped into line items through the end of yesterday at daily granularity or the last completed hour at hourly granularity (UTC). For organization-wide usage across all projects, use `GET /v1/org/billing/usage`. 
   */
  getBillingUsage: (input: {
    /** Billing month in YYYY-MM format. Defaults to the current month, which returns data through yesterday (daily) or the last completed hour (hourly). */
    month?: string;
    organization_id?: string;
    /** Time window size for rows. 'hour' returns ~24x more rows than 'day'. */
    granularity?: "day" | "hour";
    /** Maximum number of time windows per page (max 1000). */
    limit?: number;
    /** Opaque cursor from a previous response's `next_cursor`. Only valid for the month and granularity it was issued for. Current-month data is a moving snapshot: each page reflects data as of its request, so newly completed windows may appear at the end of the sequence. */
    after?: string;
  }) => Promise<BillingUsageReport>;
};

export * from "./schemas.js";
