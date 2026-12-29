/** Response containing supported models and pagination metadata. */
export type DeListSupportedModelsResponse = {
  /** Supported models in the catalog. */
  data: (DeSupportedModel)[];
  /** Cursor for the next page. Null if there are no more results. */
  next_cursor?: string;
  /** Object type. Always `list`. */
  object: unknown;
};

/** Certified deployment profile for a supported model. */
export type DeSupportedModelDeploymentProfile = {
  /** Stable profile identifier, usually the certified config id. */
  profileId: string;
  /** Certified configuration revision identifier. */
  certifiedConfigRevisionId: string;
  /** Certified model weight revision identifier, if available. */
  certifiedModelRevisionId: string;
  /** GPU instance type for the profile. */
  gpuType: string;
  /** Number of GPUs required by the profile. */
  gpuCount: number;
  /** Quantization method for the profile, if available. */
  quantization: string;
  /** Performance benchmarks for the profile, if available. */
  performanceBenchmarks: DeSupportedModelPerformanceBenchmarks;
  /** Certified config revision in the form `projects/{projectId}/configs/{configRevisionId}`. Omitted when the profile does not pin a config. */
  config: string;
  /** Deployable model resource in the form `projects/{projectId}/models/{modelId}[/revisions/{revisionId}]`. Omitted when the profile does not pin model weights. */
  model: string;
  /** Free-form parallelism spec for the profile, such as TP8, TP4, EP, or PD; supersedes tensor_parallel_size. */
  parallelism: string;
  /** Fully-qualified deploy model name in the form `{projectSlug}/{modelName}`, such as `Qwen/Qwen3.5-9B-FP8`; empty when no public model is linked. */
  modelName: string;
  /** Adapter serving mode for deployments created from this profile; omitted when no certified config is pinned. */
  adapterMode?: "ADAPTER_MODE_FIXED" | "ADAPTER_MODE_DYNAMIC" | "ADAPTER_MODE_DISABLED";
};

/** Performance benchmark metrics for a supported model profile. */
export type DeSupportedModelPerformanceBenchmarks = {
  /** Decoding throughput in tokens per second. */
  decodingSpeedTps?: number;
  /** Time to first token in milliseconds. */
  timeToFirstTokenMs?: number;
  /** Maximum context length supported by the profile. */
  maxContextLength?: string;
};

/** Serverless token pricing for a supported model. */
export type DeSupportedModelPricing = {
  /** Price in USD per one million input tokens. */
  input?: number;
  /** Price in USD per one million output tokens. */
  output?: number;
  /** Price in USD per one million cached input tokens. */
  cachedInput?: number;
};

/** Serverless display price in USD per one non-token unit on one request tier. */
export type DeSupportedModelUnitPrice = {
  /** Billing unit, either one minute of input audio (speech-to-text) or one million input characters (text-to-speech). */
  unit: "PRICING_UNIT_AUDIO_MINUTE" | "PRICING_UNIT_MILLION_CHARACTERS";
  /** Request tier the price applies to, such as synchronous HTTP, batch, or streaming realtime sessions. */
  tier: "PRICING_TIER_STANDARD" | "PRICING_TIER_BATCH" | "PRICING_TIER_REALTIME";
  /** Price in USD per one unit. */
  priceUsd: number;
};

/** Curated catalog entry for a platform-supported model. */
export type DeSupportedModel = {
  /** Unique ID of the deployable Together-hosted base model. */
  id: string;
  /** Catalog-controlled HF model ID used for inference. */
  name: string;
  /** Catalog-controlled human-readable model name. */
  displayName: string;
  /** Human-readable model description. */
  description?: string;
  /** Input modalities supported by the model. */
  inputModalities: ("MODALITY_TEXT" | "MODALITY_IMAGE" | "MODALITY_AUDIO" | "MODALITY_VIDEO")[];
  /** Output modalities produced by the model. */
  outputModalities: ("MODALITY_TEXT" | "MODALITY_IMAGE" | "MODALITY_AUDIO" | "MODALITY_VIDEO")[];
  /** Product surfaces where the model is offered. */
  products: ("PRODUCT_SERVERLESS" | "PRODUCT_DEDICATED" | "PRODUCT_FINE_TUNING" | "PRODUCT_RESERVED")[];
  /** Advanced features exposed by the model. */
  features?: ("FEATURE_TOOL_CALLING" | "FEATURE_STRUCTURED_OUTPUT" | "FEATURE_REASONING")[];
  /** High-level tasks the model supports. */
  capabilities: ("CAPABILITY_CHAT" | "CAPABILITY_EMBEDDING" | "CAPABILITY_RERANKING" | "CAPABILITY_IMAGE_GENERATION" | "CAPABILITY_VIDEO_GENERATION")[];
  /** Model architecture from the underlying weights metadata. */
  architecture?: string;
  /** Maximum context length from the underlying weights metadata. */
  contextLength?: string;
  /** Organization or publisher associated with the model. */
  publisher: string;
  /** Catalog recommendation status for the model. */
  status: "SUPPORTED_MODEL_STATUS_RECOMMENDED" | "SUPPORTED_MODEL_STATUS_SUPPORTED" | "SUPPORTED_MODEL_STATUS_DEPRECATED" | "SUPPORTED_MODEL_STATUS_HIDDEN";
  /** Searchable catalog tags for the model. */
  tags?: (string)[];
  /** Preferred input format for the model. */
  inputFormat?: string;
  /** Preferred output format for the model. */
  outputFormat?: string;
  /** Serverless endpoint name for inference, if available. */
  serverlessEndpoint?: string;
  /** Serverless pricing in USD per one million tokens, if available. */
  pricing?: DeSupportedModelPricing;
  /** Serverless prices for usage not measured in tokens, such as minutes of transcribed audio or characters of synthesized speech, ordered by unit then tier. Empty when none are curated; a model priced the same on every tier lists only `PRICING_TIER_STANDARD`. */
  unitPrices?: (DeSupportedModelUnitPrice)[];
  /** Model family identifier for related catalog entries. */
  familyId?: string;
  /** UI-facing model type badge, such as chat, language, code, image, embedding, rerank, moderation, audio, video, or transcribe. */
  displayType: string;
  /** Bare model ID for the architecture's base model; empty when no base model is linked. */
  baseModelId: string;
  /** Resource name for the base model as `projects/{projectId}/models/{modelId}`; empty when unresolved. */
  baseModel: string;
  /** Certified deployment profiles available for the model. */
  deploymentProfiles: (DeSupportedModelDeploymentProfile)[];
  /** Timestamp when the catalog entry was created. */
  createdAt: string;
  /** Timestamp when the catalog entry was last updated. */
  updatedAt: string;
};

export type RerankRequest = {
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
};

export type RerankResponse = {
  /** The object type, which is always `rerank`. */
  object: unknown;
  /** Request ID */
  id?: string;
  /** The model to be used for the rerank request. */
  model: string;
  results: ({ index: number; relevance_score: number; document: { text?: string | null } })[];
  usage?: UsageData;
};

export type FinishReason = "stop" | "eos" | "length" | "tool_calls" | "function_call";

/** Top log probabilities for the tokens. */
export type TopLogprobs = { [key: string]: number | undefined };

export type LogprobsPart = {
  /** List of token IDs corresponding to the logprobs */
  token_ids?: (number)[];
  /** List of token strings */
  tokens?: (string)[];
  /** List of token log probabilities */
  token_logprobs?: (number)[];
  top_logprobs?: TopLogprobs;
};

export type PromptPart = ({ text?: string; logprobs?: LogprobsPart })[];

export type InferenceWarning = {
  message: string;
};

export type UsageData = {
  prompt_tokens: number;
  completion_tokens: number;
  total_tokens: number;
};

export type CompletionChoicesData = ({ text?: string; seed?: number; finish_reason?: FinishReason; logprobs?: LogprobsPart })[];

export type CompletionRequest = {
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
};

export type CompletionResponse = {
  id: string;
  choices: CompletionChoicesData;
  /** When `echo` is true, the prompt is included in the response. Additionally, when `logprobs` is also provided, log probability information is provided on the prompt. */
  prompt: PromptPart;
  usage: UsageData;
  created: number;
  model: string;
  /** The object type, which is always `text.completion`. */
  object: unknown;
};

export type CompletionStream = CompletionEvent | StreamSentinel;

export type CompletionEvent = {
  data: CompletionChunk;
};

export type CompletionChunk = {
  id: string;
  token: CompletionToken;
  created?: number;
  /** The object type, which is always `completion.chunk`. */
  object?: unknown;
  choices: (CompletionChoice)[];
  usage: UsageData & unknown;
  seed?: number;
  finish_reason: FinishReason & unknown;
};

export type CompletionChoice = {
  text?: string;
  index: number;
  delta?: { token_id?: number; role: "system" | "user" | "assistant" | "function" | "tool"; content?: string | null; reasoning?: string | null; reasoning_content?: string | null; tool_calls?: (ToolChoice)[] };
};

export type CompletionToken = {
  id: number;
  text: string;
  logprob: number;
  special: boolean;
};

export type ChatCompletionChoicesData = ({ text?: string; index?: number; seed?: number; finish_reason?: FinishReason; message?: ChatCompletionMessage; logprobs?: unknown & LogprobsPart; top_logprobs?: TopLogprobs })[];

export type ChatCompletionMessage = {
  content: string | null;
  role: "assistant";
  tool_calls?: (ToolChoice)[];
  reasoning?: string | null;
  reasoning_content?: string | null;
};

export type ChatCompletionRequest = {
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
};

/** Default response format. Used to generate text responses. */
export type ResponseFormatText = {
  /** The type of response format being defined. Always `text`. */
  type: "text";
};

/** JSON object response format. An older method of generating JSON responses. Using `json_schema` is recommended for models that support it. Note that the model will not generate JSON without a system or user message instructing it to do so. */
export type ResponseFormatJsonObject = {
  /** The type of response format being defined. Always `json_object`. */
  type: "json_object";
};

/** JSON Schema response format. Used to generate structured JSON responses. Learn more about [Structured Outputs](https://docs.together.ai/docs/json-mode). */
export type ResponseFormatJsonSchema = {
  /** The type of response format being defined. Always `json_schema`. */
  type: "json_schema";
  /** Structured Outputs configuration options, including a JSON Schema.  */
  json_schema: { description?: string; name: string; schema?: ResponseFormatJsonSchemaSchema; strict?: boolean | null };
};

/** The schema for the response format, described as a JSON Schema object. Learn how to build JSON schemas [here](https://json-schema.org/). */
export type ResponseFormatJsonSchemaSchema = { [key: string]: unknown };

export type ChatCompletionMessageParam = ChatCompletionSystemMessageParam | ChatCompletionUserMessageParam | ChatCompletionAssistantMessageParam | ChatCompletionToolMessageParam;

export type ChatCompletionSystemMessageParam = {
  content: string;
  role: "system";
  name?: string;
};

export type ChatCompletionUserMessageParam = {
  content: ChatCompletionUserMessageContent;
  role: "user";
  name?: string;
};

/** A plain text message. */
export type ChatCompletionUserMessageContentString = string;

/** A structured message with mixed content types. */
export type ChatCompletionUserMessageContentMultimodal = ({ type: "text"; text: string } | { type?: "image_url"; image_url?: { url: string } } | { type: "video_url"; video_url: { url: string } } | { type: "audio_url"; audio_url: { url: string } } | { type: "input_audio"; input_audio: { data: string; format: "wav" } })[];

/** The content of the message, which can either be a simple string or a structured format. */
export type ChatCompletionUserMessageContent = ChatCompletionUserMessageContentString | ChatCompletionUserMessageContentMultimodal;

export type ChatCompletionAssistantMessageParam = {
  content?: string | null;
  role: "assistant";
  name?: string;
  tool_calls?: (ToolChoice)[];
  reasoning?: string | null;
  reasoning_content?: string | null;
};

export type ChatCompletionToolMessageParam = {
  name?: string;
  role: "tool";
  content: string;
  tool_call_id: string;
};

export type ChatCompletionResponse = {
  id: string;
  choices: ChatCompletionChoicesData;
  usage?: UsageData;
  created: number;
  model: string;
  /** When `echo` is true, the prompt is included in the response. Additionally, when `logprobs` is also provided, log probability information is provided on the prompt. */
  prompt: PromptPart;
  /** The object type, which is always `chat.completion`. */
  object: unknown;
  warnings?: (InferenceWarning)[];
};

export type ChatCompletionStream = ChatCompletionEvent | StreamSentinel;

export type ChatCompletionEvent = {
  data: ChatCompletionChunk;
};

export type ChatCompletionChunk = {
  id: string;
  /** The object type, which is always `chat.completion.chunk`. */
  object: unknown;
  created: number;
  system_fingerprint?: string;
  model: string;
  choices: ({ index: number; finish_reason: FinishReason; logprobs?: number | null; top_logprobs?: TopLogprobs; seed?: number | null; delta: { token_id?: number; role: "system" | "user" | "assistant" | "function" | "tool"; content?: string | null; reasoning?: string | null; reasoning_content?: string | null; tool_calls?: (ToolChoice)[] } })[];
  usage?: UsageData & unknown;
  warnings?: (InferenceWarning)[];
};

export type AudioSpeechRequest = {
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
};

export type AudioTranscriptionRequest = {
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
};

export type AudioTranscriptionResponse = AudioTranscriptionJsonResponse | AudioTranscriptionVerboseJsonResponse;

export type AudioTranscriptionJsonResponse = {
  /** The transcribed text */
  text: string;
};

export type AudioTranscriptionVerboseJsonResponse = {
  /** The language of the audio */
  language: string;
  /** The duration of the audio in seconds */
  duration: number;
  /** The transcribed text */
  text: string;
  /** Array of transcription segments */
  segments: (AudioTranscriptionSegment)[];
  /** Array of transcription words (only when timestamp_granularities includes 'word') */
  words?: (AudioTranscriptionWord)[];
  /** Array of transcription speaker segments (only when diarize is enabled) */
  speaker_segments?: (AudioTranscriptionSpeakerSegment)[];
};

export type AudioTranscriptionSegment = {
  /** Unique identifier for the segment */
  id: number;
  /** Start time of the segment in seconds */
  start: number;
  /** End time of the segment in seconds */
  end: number;
  /** The text content of the segment */
  text: string;
};

export type AudioTranscriptionWord = {
  /** The word */
  word: string;
  /** Start time of the word in seconds */
  start: number;
  /** End time of the word in seconds */
  end: number;
  /** The speaker id for the word (only when diarize is enabled) */
  speaker_id?: string;
};

export type AudioTranscriptionSpeakerSegment = {
  /** The speaker identifier */
  speaker_id: string;
  /** Start time of the speaker segment in seconds */
  start: number;
  /** End time of the speaker segment in seconds */
  end: number;
  /** Array of words spoken by this speaker in this segment */
  words: (AudioTranscriptionWord)[];
  /** The full text spoken by this speaker in this segment */
  text: string;
  /** Unique identifier for the speaker segment */
  id: number;
};

export type AudioTranslationRequest = {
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
};

export type AudioTranslationResponse = AudioTranslationJsonResponse | AudioTranslationVerboseJsonResponse;

export type AudioTranslationJsonResponse = {
  /** The translated text */
  text: string;
};

export type AudioTranslationVerboseJsonResponse = {
  /** The target language of the translation */
  language: string;
  /** The duration of the audio in seconds */
  duration: number;
  /** The translated text */
  text: string;
  /** Array of translation segments */
  segments: (AudioTranscriptionSegment)[];
  /** Array of translation words (only when timestamp_granularities includes 'word') */
  words?: (AudioTranscriptionWord)[];
};

export type AudioSpeechStreamResponse = AudioSpeechStreamEvent | StreamSentinel;

export type AudioSpeechStreamEvent = {
  data: AudioSpeechStreamChunk;
};

export type AudioSpeechStreamChunk = {
  /** The object type, which is always `audio.tts.chunk`. */
  object: unknown;
  model: string;
  /** base64 encoded audio stream */
  b64: string;
};

export type StreamSentinel = {
  data: "[DONE]";
};

export type EmbeddingsRequest = {
  /** The name of the embedding model to use.<br> <br> [See all of Together AI's embedding models](https://docs.together.ai/docs/serverless-models#embedding-models)  */
  model: "WhereIsAI/UAE-Large-V1" | "BAAI/bge-large-en-v1.5" | "BAAI/bge-base-en-v1.5" | "togethercomputer/m2-bert-80M-8k-retrieval" | string;
  input: string | (string)[];
};

export type EmbeddingsResponse = {
  /** The object type, which is always `list`. */
  object: unknown;
  model: string;
  data: ({ object: unknown; embedding: (number)[]; index: number })[];
};

export type ImageResponse = {
  id: string;
  model: string;
  /** The object type, which is always `list`. */
  object: unknown;
  data: (ImageResponseDataB64 | ImageResponseDataUrl)[];
};

export type ImageResponseDataB64 = {
  index: number;
  b64_json: string;
  type: "b64_json";
};

export type ImageResponseDataUrl = {
  index: number;
  url: string;
  type: "url";
};

export type ToolsPart = {
  type?: string;
  function?: { description?: string; name?: string; parameters?: { [key: string]: unknown } };
};

export type ToolChoice = {
  index: number;
  id: string;
  type: "function";
  function: { name: string; arguments: string };
};

/** Structured information describing a file uploaded to Together. */
export type FileResponse = {
  /** ID of the file. */
  id: string;
  /** The object type, which is always `file`. */
  object: unknown;
  /** The timestamp when the file was created. */
  created_at: number;
  /** The name of the file as it was uploaded. */
  filename: string;
  /** The number of bytes in the file. */
  bytes: number;
  /** The purpose of the file as it was uploaded. */
  purpose: FilePurpose;
  /** The type of the file such as `jsonl`, `csv`, or `parquet`. */
  FileType: FileType;
  /** Lifecycle state of the file validation pipeline. Files for purposes that do not require validation skip validation.  */
  processing_status?: FileProcessingStatus;
  /** Report produced by the file validation pipeline. Present once validation has run; absent on files that bypassed validation or have not yet been validated.  */
  validation_report?: FileValidationReport;
};

/** Lifecycle state of a file in the validation pipeline. The typical progression is `PENDING` → `QUEUED` → `RUNNING` → `COMPLETED` / `FAILED`. `INVALID_FORMAT` is a terminal state for files whose contents failed validation in a user-correctable way. */
export type FileProcessingStatus = "PENDING" | "QUEUED" | "RUNNING" | "COMPLETED" | "FAILED" | "INVALID_FORMAT";

/** Validation outcome for a fine-tune or calibration file, produced by the file validation pipeline. */
export type FileValidationReport = {
  /** Whether the file passed validation. */
  valid: boolean;
  /** Detected dataset format (e.g. `CONVERSATION`, `INSTRUCTION`). */
  dataset_format?: string;
  /** Whether the dataset carries per-sample weights. */
  dataset_has_sample_weights?: boolean;
  /** Whether the dataset carries per-message weights (only possible for `CONVERSATION` format). */
  dataset_has_message_weights?: boolean;
  /** Whether the dataset contains multimodal content. */
  dataset_is_multimodal?: boolean;
  /** Whether the dataset contains tool-use messages. */
  dataset_has_tools?: boolean;
  /** Whether the dataset contains parallel tool-use messages. */
  dataset_has_parallel_tool_calls?: boolean;
  /** Whether the dataset contains reasoning content. */
  dataset_has_reasoning?: boolean;
  /** Number of lines (records) in the dataset. */
  nlines?: number;
  /** ID of the file this report describes. */
  file_id?: string;
  /** Category of validation failure.  */
  error_type?: "INVALID_FORMAT";
  /** Human-readable validation error message. Only present when `error_type` is set (i.e. user-correctable failures).  */
  error?: string;
};

export type FileList = {
  data: (FileResponse)[];
};

/** The purpose of the file */
export type FilePurpose = "fine-tune" | "calibration" | "eval" | "batch-api";

/** The type of the file */
export type FileType = "csv" | "jsonl" | "parquet";

export type FileDeleteResponse = {
  id?: string;
  deleted?: boolean;
};

export type FinetuneResponse = {
  id: string;
  training_file?: string;
  validation_file?: string;
  model?: string;
  model_output_name?: string;
  model_output_path?: string;
  /** Storage path for the tokenized dataset archive generated for this fine-tune job. */
  tokenized_dataset_path?: string;
  /** Timestamp when the tokenized dataset archive was uploaded. */
  tokenized_dataset_uploaded_at?: string;
  /** Together model registry object ID for the final model weights (e.g. `ml_...`). */
  model_object_id?: string;
  /** Together model registry name for the final model weights, formatted as `<project_slug>/<model_name>`. */
  model_object_name?: string;
  /** Together model registry revision ID for the final model weights (e.g. `rv_...`). */
  model_object_revision_id?: string;
  /** Together model registry object ID for the final adapter weights on LoRA jobs. */
  adapter_object_id?: string;
  /** Together model registry name for the final adapter weights on LoRA jobs, formatted as `<project_slug>/<model_name>-adapter`. */
  adapter_object_name?: string;
  /** Together model registry revision ID for the final adapter weights on LoRA jobs. */
  adapter_object_revision_id?: string;
  /** ID of the user who created the fine-tune job. */
  user_id: string;
  trainingfile_numlines?: number;
  trainingfile_size?: number;
  created_at?: string;
  updated_at?: string;
  started_at?: string;
  n_epochs?: number;
  n_checkpoints?: number;
  n_evals?: number;
  batch_size?: number | "max";
  learning_rate?: number;
  lr_scheduler?: LrScheduler;
  warmup_ratio?: number;
  max_grad_norm?: number;
  weight_decay?: number;
  eval_steps?: number;
  train_on_inputs?: boolean | "auto";
  training_method?: TrainingMethodSft | TrainingMethodDpo;
  training_type?: FullTrainingType | LoRaTrainingType;
  multimodal_params?: MultimodalParams;
  status: FinetuneJobStatus;
  job_id?: string;
  events?: (FineTuneEvent)[];
  token_count?: number;
  param_count?: number;
  total_price?: number;
  epochs_completed?: number;
  queue_depth?: number;
  wandb_project_name?: string;
  wandb_url?: string;
  from_checkpoint?: string;
  from_hf_model?: string;
  hf_model_revision?: string;
  progress?: FineTuneProgress;
  /** Whether the early-stopping criterion triggered. */
  early_stopped?: boolean;
  /** Step associated with the selected early-stopping artifact. When early_stopping_best_metric is null, no finite best metric was recorded; this is the halt step, not a best-checkpoint step.  */
  early_stopping_best_step?: number;
  /** Best validation loss observed, corresponding to early_stopping_best_step. Null if no improving evaluation was recorded (for example, a non-finite first evaluation). */
  early_stopping_best_metric?: number | null;
};

/** A truncated version of the fine-tune response, used for POST /fine-tunes, GET /fine-tunes and POST /fine-tunes/{id}/cancel endpoints */
export type FinetuneResponseTruncated = {
  /** Unique identifier for the fine-tune job */
  id: string;
  status: FinetuneJobStatus;
  /** Creation timestamp of the fine-tune job */
  created_at: string;
  /** Last update timestamp of the fine-tune job */
  updated_at: string;
  /** Start timestamp of the current stage of the fine-tune job */
  started_at?: string;
  /** ID of the user who created the fine-tune job. */
  user_id: string;
  /** Owner address information */
  owner_address?: string;
  /** Total price for the fine-tuning job */
  total_price?: number;
  /** Count of tokens processed */
  token_count?: number;
  /** Events related to this fine-tune job */
  events?: (FineTuneEvent)[];
  /** File-ID of the training file */
  training_file?: string;
  /** File-ID of the validation file */
  validation_file?: string;
  /** Whether sequence packing is being used for training. */
  packing?: boolean;
  /** Maximum sequence length to use for training. If not specified, uses the maximum allowed for the model and training method. */
  max_seq_length?: number;
  /** Base model used for fine-tuning */
  model?: string;
  model_output_name?: string;
  /** Suffix added to the fine-tuned model name */
  suffix?: string;
  /** Number of training epochs */
  n_epochs?: number;
  /** Number of evaluations during training */
  n_evals?: number;
  /** Number of checkpoints saved during training */
  n_checkpoints?: number;
  /** Batch size used for training */
  batch_size?: number;
  /** Type of training used (full or LoRA) */
  training_type?: FullTrainingType | LoRaTrainingType;
  /** Method of training used */
  training_method?: TrainingMethodSft | TrainingMethodDpo;
  /** Learning rate used for training */
  learning_rate?: number;
  /** Learning rate scheduler configuration */
  lr_scheduler?: LrScheduler;
  /** Ratio of warmup steps */
  warmup_ratio?: number;
  /** Maximum gradient norm for clipping */
  max_grad_norm?: number;
  /** Weight decay value used */
  weight_decay?: number;
  /** Random seed used for training. Integer when set; null if not stored (e.g. legacy jobs) or no explicit seed was recorded.  */
  random_seed?: number | null;
  /** Weights & Biases project name */
  wandb_project_name?: string;
  /** Weights & Biases run name */
  wandb_name?: string;
  /** Checkpoint used to continue training */
  from_checkpoint?: string;
  /** Hugging Face Hub repo to start training from */
  from_hf_model?: string;
  /** The revision of the Hugging Face Hub model to continue training from */
  hf_model_revision?: string;
  /** Progress information for the fine-tuning job */
  progress?: FineTuneProgress;
  /** Whether the early-stopping criterion triggered. */
  early_stopped?: boolean;
  /** Step associated with the selected early-stopping artifact. When early_stopping_best_metric is null, no finite best metric was recorded; this is the halt step, not a best-checkpoint step.  */
  early_stopping_best_step?: number;
  /** Best validation loss observed, corresponding to early_stopping_best_step. Null if no improving evaluation was recorded. */
  early_stopping_best_metric?: number | null;
};

export type FinetuneDeleteResponse = {
  /** Message indicating the result of the deletion */
  message?: string;
};

/** Request body for previewing tokenized fine-tuning data. */
export type FineTunePreviewRequest = {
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
};

/** Tokenized preview for sampled rows from a fine-tuning training file. */
export type FineTunePreviewResponse = {
  /** Name of the base model used to tokenize the sampled rows. */
  model: string;
  /** Detected SFT dataset format for the sampled rows. */
  dataset_format: "general" | "conversation" | "instruction";
  /** Maximum sequence length configured for the requested model. */
  max_seq_length: number;
  /** Whether prompt or user-message tokens contribute to training loss. */
  train_on_inputs: boolean;
  /** Tokenized preview rows, in the same order as the sampled training file rows. */
  rows: (FineTunePreviewRow)[];
};

/** Tokenized representation of one sampled fine-tuning row. */
export type FineTunePreviewRow = {
  /** Token IDs produced for the sampled row. */
  input_ids: (number)[];
  /** Raw token strings produced for the sampled row. */
  tokens: (string)[];
  /** Training labels for each token; masked tokens use -100. */
  labels: (number)[];
  /** Half-open token index ranges that contribute to training loss. */
  trained_spans: ((number)[])[];
  /** Total number of tokens in the preview row after truncation. */
  num_tokens: number;
  /** Number of tokens in the row that contribute to training loss. */
  num_trained_tokens: number;
  /** Whether the row was truncated to the model maximum sequence length. */
  truncated: boolean;
};

/** Model limits for fine-tuning. */
export type FineTuneModelLimits = {
  /** The name of the model. */
  model_name: string;
  /** Limits for full training. */
  full_training?: { max_batch_size: number; max_batch_size_dpo: number; min_batch_size: number };
  /** Limits for LoRA training. */
  lora_training: { max_batch_size: number; max_batch_size_dpo: number; min_batch_size: number; max_rank: number; default_rank: number; target_modules: (string)[] };
  /** Maximum number of training epochs. */
  max_num_epochs: number;
  /** Maximum number of evaluations. */
  max_num_evals: number;
  /** Maximum learning rate. */
  max_learning_rate: number;
  /** Minimum learning rate. */
  min_learning_rate: number;
  /** Whether the model supports full (non-LoRA) fine-tuning. When false, only LoRA fine-tuning is available and the full_training limits are reported as zero. */
  supports_full_training: boolean;
  /** Whether the model supports vision/multimodal inputs. */
  supports_vision: boolean;
  /** Whether the model supports tool/function calling. */
  supports_tools: boolean;
  /** Whether the model supports reasoning. */
  supports_reasoning: boolean;
  /** Whether a merged checkpoint (the base model with the trained LoRA adapter fused in) is produced for LoRA fine-tunes of this model, in addition to the standalone adapter. */
  merge_output_lora: boolean;
  /** Default gradient accumulation steps used when a fine-tune request omits the value or sets it to 0. */
  default_gradient_accumulation_steps: number;
  /** Maximum number of checkpoints that can be saved during a fine-tuning job. */
  max_num_checkpoints: number;
  /** Minimum value allowed for the max_seq_length hyperparameter. */
  min_max_seq_length: number;
  /** Maximum sequence length supported for SFT training. */
  max_seq_length_sft: number;
  /** Maximum sequence length supported for DPO training. */
  max_seq_length_dpo: number;
};

export type FinetuneJobStatus = "pending" | "queued" | "running" | "compressing" | "uploading" | "cancel_requested" | "cancelled" | "error" | "completed";

export type FinetuneEventLevels = null | "info" | "warning" | "error" | "legacy_info" | "legacy_iwarning" | "legacy_ierror";

export type FinetuneEventType = "job_pending" | "job_start" | "job_stopped" | "model_downloading" | "model_download_complete" | "training_data_downloading" | "training_data_download_complete" | "validation_data_downloading" | "validation_data_download_complete" | "wandb_init" | "training_start" | "checkpoint_save" | "billing_limit" | "epoch_complete" | "training_complete" | "model_compressing" | "model_compression_complete" | "model_uploading" | "model_upload_complete" | "job_complete" | "job_error" | "cancel_requested" | "job_restarted" | "refund" | "warning" | "early_stopped" | "tokenized_dataset_upload_complete";

export type FinetuneTruncatedList = {
  data: (FinetuneResponseTruncated)[];
};

export type FinetuneListEvents = {
  data: (FineTuneEvent)[];
};

export type FineTuneEvent = {
  /** The object type, which is always `fine-tune-event`. */
  object: unknown;
  created_at: string;
  level?: FinetuneEventLevels;
  message: string;
  type: FinetuneEventType;
  param_count?: number;
  token_count?: number;
  total_steps?: number;
  wandb_url?: string;
  step?: number;
  checkpoint_path?: string;
  model_path?: string;
  /** Storage path for the tokenized dataset archive associated with this event. */
  tokenized_dataset_path?: string;
  /** For early_stopped events, the selected best-checkpoint step when a finite best metric exists. If early_stopping_best_metric_value is null, this is the halt step.  */
  early_stopping_best_step?: number | null;
  /** For early_stopped events, the best validation loss observed. Null if no improving evaluation was recorded. */
  early_stopping_best_metric_value?: number | null;
};

/** Presigned download metadata for a fine-tune tokenized dataset archive. */
export type FineTuneTokenizedDatasetRetrieveResponse = {
  /** Presigned URL for downloading the tokenized dataset archive. */
  url: string;
  /** Archive filename to use when saving the downloaded tokenized dataset. */
  filename: string;
  /** Archive size in bytes. */
  size: number;
  /** MIME type for the tokenized dataset archive. */
  content_type: string;
  /** Time when the presigned download URL expires. */
  expires_at: string;
};

/** Progress information for a fine-tuning job */
export type FineTuneProgress = {
  /** Whether time estimate is available */
  estimate_available: boolean;
  /** Estimated time remaining in seconds for the fine-tuning job to next state */
  seconds_remaining: number;
};

export type FinetuneListCheckpoints = {
  data: (FineTuneCheckpoint)[];
};

/** A checkpoint available for a fine-tuning job. */
export type FineTuneCheckpoint = {
  /** Step represented by the checkpoint; final checkpoints use the shipped model step. */
  step: number;
  /** Timestamp when the checkpoint was created. */
  created_at: string;
  /** Storage path for the checkpoint artifact. */
  path: string;
  /** Display label for the checkpoint, including the final or intermediate checkpoint step. */
  checkpoint_type: string;
  /** Canonical artifact selector for checkpoint download requests. */
  checkpoint?: "model" | "adapter";
  /** Together model registry object ID for the checkpoint artifact (e.g. `ml_...`). */
  object_id?: string;
  /** Together model registry name for the checkpoint artifact, formatted as `<project_slug>/<checkpoint_name>`. */
  object_name?: string;
  /** Together model registry revision ID for the checkpoint artifact (e.g. `rv_...`). */
  object_revision_id?: string;
};

export type FullTrainingType = {
  type: "Full";
};

/** LoRA training configuration for a fine-tuning job. */
export type LoRaTrainingType = {
  /** Identifies this request as a LoRA fine-tune. */
  type: "Lora";
  /** Rank of the LoRA adapter matrices. */
  lora_r: number;
  /** Scaling factor applied to the LoRA adapter weights. */
  lora_alpha: number;
  /** Dropout probability applied to LoRA adapter inputs. */
  lora_dropout?: number;
  /** Comma-separated LoRA target modules. Use `all-linear` for model defaults; MoE expert modules (`w_up`, `w_gate`, `w_down`) can be combined with attention modules on compatible models. */
  lora_trainable_modules?: string;
};

export type TrainingMethodSft = {
  method: "sft";
  /** Whether to mask user messages in conversational data or prompts in instruction data. */
  train_on_inputs: boolean | "auto";
};

export type TrainingMethodDpo = {
  method: "dpo";
  dpo_beta?: number;
  rpo_alpha?: number;
  dpo_normalize_logratios_by_length?: boolean;
  dpo_reference_free?: boolean;
  simpo_gamma?: number;
};

export type MultimodalParams = {
  /** Whether to train the vision encoder of the model. Only available for multimodal models. */
  train_vision?: boolean;
};

export type LrScheduler = {
  lr_scheduler_type: "linear" | "cosine";
  lr_scheduler_args?: LinearLrSchedulerArgs | CosineLrSchedulerArgs;
};

export type CosineLrSchedulerArgs = {
  /** The ratio of the final learning rate to the peak learning rate */
  min_lr_ratio: number;
  /** Number or fraction of cycles for the cosine learning rate scheduler */
  num_cycles: number;
};

export type LinearLrSchedulerArgs = {
  /** The ratio of the final learning rate to the peak learning rate */
  min_lr_ratio?: number;
};

export type CreateBatchRequest = {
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
};

export type BatchJobWithWarning = {
  job?: BatchJob;
  warning?: string;
};

export type BatchJob = {
  id?: string;
  user_id?: string;
  input_file_id?: string;
  /** Size of input file in bytes */
  file_size_bytes?: number;
  status?: BatchJobStatus;
  job_deadline?: string;
  created_at?: string;
  endpoint?: string;
  /** Completion progress (0.0 to 100) */
  progress?: number;
  /** Model used for processing requests */
  model_id?: string;
  output_file_id?: string;
  error_file_id?: string;
  error?: string;
  completed_at?: string;
};

/** Current status of the batch job */
export type BatchJobStatus = "VALIDATING" | "IN_PROGRESS" | "COMPLETED" | "FAILED" | "EXPIRED" | "CANCELLED";

/** Audio file uploaded as binary. Maximum upload size 80 MB (requests above this are rejected with HTTP 413). For larger payloads, host the file and submit a URL instead. */
export type AudioFileBinary = string;

/** Public HTTPS URL the server fetches the audio from. Server-side fetch limit is 1 GB; downloads exceeding the cap fail with `file_too_large`. */
export type AudioFileUrl = string;

/** Parameters for creating a new video generation job. */
export type CreateVideoBody = {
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
};

/** Current lifecycle status of the video job. */
export type VideoStatus = "in_progress" | "completed" | "failed";

export type VideoFrameImageInput = {
  /** URL path to hosted image that is used for a frame */
  input_image: string;
  /** Optional param to specify where to insert the frame. If this is omitted, the following heuristics are applied: - frame_images size is one, frame is first. - If size is two, frames are first and last. - If size is larger, frames are first, last and evenly spaced between.  */
  frame?: number | "first" | "last";
};

/** Contains all media inputs for video generation. Accepted fields depend on the model type. */
export type VideoMedia = {
  /** Array of images to guide video generation at specific timeline positions. */
  frame_images?: (VideoFrameImageInput)[];
  /** Array of video clips to use as starting clips. */
  frame_videos?: (VideoRef)[];
  /** Array of image URLs that guide the general appearance across the video. */
  reference_images?: (string)[];
  /** Array of reference videos. */
  reference_videos?: (VideoRef)[];
  /** Source video to edit. Accepts a URL string or an object with a "video" key. */
  source_video?: string | VideoRef;
  /** Array of audio inputs. Each element accepts a URL string or an object with an "audio" key. */
  audio_inputs?: (string | AudioRef)[];
};

export type VideoRef = {
  /** URL of the video. */
  video: string;
};

export type AudioRef = {
  /** URL of the audio. */
  audio: string;
};

export type VideoOutputFormat = "MP4" | "WEBM";

/** Structured information describing a generated video job. */
export type VideoJob = {
  /** Unique identifier for the video job. */
  id: string;
  /** The object type, which is always video. */
  object?: unknown;
  /** The video generation model that produced the job. */
  model: string;
  /** Current lifecycle status of the video job. */
  status: VideoStatus;
  /** Unix timestamp (seconds) for when the job was created. */
  created_at: number;
  /** Unix timestamp (seconds) for when the job completed, if finished. */
  completed_at?: number;
  /** Estimated Unix timestamp (seconds) for when the job is expected to finish. This is an estimate, not a guarantee. It is only returned when creating a video and an estimate is available. */
  estimated_done_at?: number;
  /** The resolution of the generated video. */
  size: string;
  /** Duration of the generated clip in seconds. */
  seconds: string;
  /** Error payload that explains why generation failed, if applicable. */
  error?: { code?: string; message: string };
  /** Available upon completion, the outputs provides the cost charged and the hosted url to access the video */
  outputs?: { cost: number; video_url: string };
};

export type WhoamiApiKey = {
  /** The authenticated API key identifier. */
  id: string;
};

export type WhoamiOrganization = {
  /** Organization identifier. */
  id: string;
  /** Organization display name. */
  name: string;
};

export type WhoamiProject = {
  /** Project identifier. */
  id: string;
  /** Project display name. */
  name: string;
  /** DNS-friendly project identifier. Used with an endpoint slug as `<project_slug>/<endpoint_slug>` to form the `model` value in dedicated endpoint inference calls.  */
  slug: string;
};

export type WhoamiUser = {
  /** Authenticated user identifier. */
  id: string;
};

export type WhoamiProjectApiKey = {
  /** Always `project_api_key`. */
  type: "project_api_key";
  api_key: WhoamiApiKey;
  organization: WhoamiOrganization;
  project: WhoamiProject;
};

export type WhoamiOrgApiKey = {
  /** Always `org_api_key`. */
  type: "org_api_key";
  api_key: WhoamiApiKey;
  organization: WhoamiOrganization;
};

export type WhoamiUserJwt = {
  /** Always `user_jwt`. */
  type: "user_jwt";
  user: WhoamiUser;
};

export type WhoamiUserOrgJwt = {
  /** Always `user_org_jwt`. */
  type: "user_org_jwt";
  user: WhoamiUser;
  organization: WhoamiOrganization;
};

export type WhoamiUserOrgProjectJwt = {
  /** Always `user_org_project_jwt`. */
  type: "user_org_project_jwt";
  user: WhoamiUser;
  organization: WhoamiOrganization;
  project: WhoamiProject;
};

/** The caller. `type` names the variant and which fields are present. */
export type WhoamiResponse = WhoamiProjectApiKey | WhoamiOrgApiKey | WhoamiUserJwt | WhoamiUserOrgJwt | WhoamiUserOrgProjectJwt;

/** Paginated billing usage for one organization and month. */
export type BillingUsageReport = {
  /** Object type. Always `list`. */
  object: string;
  /** ID of the organization the report belongs to. */
  organization_id: string;
  /** Billing month (YYYY-MM). */
  billing_period: string;
  /** Start of the earliest time window with usage in the month (UTC, ISO 8601); null when the month has no usage. */
  earliest_window_start: string | null;
  /** Exclusive end of the latest time window with usage in the month (UTC, ISO 8601); null when the month has no usage. Describes the whole month, not the current page. */
  latest_window_end: string | null;
  /** Currency of the reported costs. Always `USD`. */
  currency: string;
  /** Time windows containing usage line items. */
  data: (BillingUsageWindow)[];
  /** Opaque cursor for the next page; null when this is the last page. */
  next_cursor: string | null;
};

/** Usage line items for one time window. */
export type BillingUsageWindow = {
  /** Day this window covers (UTC, YYYY-MM-DD). Present for both granularities. */
  date: string;
  /** Window start (UTC, ISO 8601). Start of the day (daily) or hour (hourly). */
  start_time: string;
  /** Window end (UTC, ISO 8601), exclusive. Start of the next day (daily) or hour (hourly). */
  end_time: string;
  /** Usage line items in this time window. */
  line_items: (BillingUsageLineItem)[];
};

/** A billing usage line item. The `type` field indicates which fields are present. */
export type BillingUsageLineItem = UsageBillingLineItem | FixedBillingLineItem;

/** Metered spend in a billing window. */
export type UsageBillingLineItem = {
  /** Metered spend. */
  type: "usage";
  /** Metronome product name (e.g. 'Serverless Inference - Input Tokens'). */
  product_name: string;
  /** Total usage for the window in the product's native unit (GPU-hours, tokens, ...) as a decimal string. */
  quantity: string;
  /** Per-unit price in USD as a decimal string. */
  unit_price: string;
  /** Total cost for this line item in USD as a decimal string. */
  cost: string;
  /** Rate-determining dimensions (varies by product). Passthrough from Metronome pricing group values. */
  pricing_dimensions: { [key: string]: string | undefined };
  /** Resource identifiers for attribution, varying by product. */
  attributes: { [key: string]: string | undefined };
  /** Credit covering this usage. Omitted for uncovered usage. */
  applied_credit?: { type: "PREPAID" | "POSTPAID" | "CREDIT" };
};

/** A fixed commitment charge in a billing window, such as a reservation. */
export type FixedBillingLineItem = {
  /** A fixed commitment charge, such as a reservation. */
  type: "fixed";
  /** Metronome product name (e.g. 'Serverless Inference - Input Tokens'). */
  product_name: string;
  /** Total cost for this line item in USD as a decimal string. */
  cost: string;
  /** Rate-determining dimensions (varies by product). Passthrough from Metronome pricing group values. */
  pricing_dimensions: { [key: string]: string | undefined };
  /** Resource identifiers for attribution, varying by product. */
  attributes: { [key: string]: string | undefined };
  /** Credit covering this usage. Omitted for uncovered usage. */
  applied_credit?: { type: "PREPAID" | "POSTPAID" | "CREDIT" };
  /** True when the line item is one window's share of a fixed commitment spread across its billing period. */
  prorated?: boolean;
};

export type ResponsesCreateRequest = {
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
};

/** An item in the conversation history passed to `input`. */
export type ResponsesInputItem = ResponsesInputMessage | ResponsesReasoningItem | ResponsesFunctionCall | ResponsesFunctionCallOutput | ResponsesCustomToolCall | ResponsesCustomToolCallOutput | ResponsesToolSearchCall | ResponsesToolSearchOutput;

export type ResponsesInputMessage = {
  /** Optional item type discriminator (`message`). */
  type?: "message";
  /** Message role. */
  role: "user" | "assistant" | "system" | "developer";
  /** Message text or an array of structured content parts. */
  content: string | (ResponsesInputContentPart)[];
};

/** A text or image part inside a message or tool output. */
export type ResponsesInputContentPart = { type: "input_text" | "output_text"; text: string } | { type: "input_image"; image_url: string; detail?: "auto" | "low" | "high" };

/** A tool definition available to the model. */
export type ResponsesTool = ResponsesFunctionTool | ResponsesCustomTool | ResponsesToolSearchTool | ResponsesNamespaceTool;

export type ResponsesFunctionTool = {
  type: "function";
  /** Function name the model will call. */
  name: string;
  /** Description of what the function does and when to call it. */
  description?: string;
  /** JSON Schema object describing the function arguments. */
  parameters?: { [key: string]: unknown };
  /** Whether to enforce strict JSON Schema adherence on generated arguments. */
  strict?: boolean | null;
};

export type ResponsesCustomTool = {
  type: "custom";
  /** Custom freeform tool name (for example `apply_patch`). */
  name: string;
  /** Description of the custom tool. */
  description?: string;
  /** Optional output format constraint for the freeform tool input (`text` or a `grammar` definition). */
  format?: { type: "text" } | { type: "grammar"; syntax: "lark" | "regex"; definition: string };
};

/** Declares a client-executed deferred tool discovery tool. When the model emits a `tool_search_call`, the client resolves matching schemas locally and returns them in a `tool_search_output` item on the next turn. */
export type ResponsesToolSearchTool = {
  type: "tool_search";
  /** Must be `client`; server-hosted tool search is not supported. */
  execution?: "client";
  /** Optional description of the client search tool. */
  description?: string;
  /** Optional JSON Schema for the search query arguments. */
  parameters?: { [key: string]: unknown };
};

/** Groups related function tools under a shared namespace (such as an MCP server name). Function calls preserve the `namespace` field on the emitted `function_call` item. */
export type ResponsesNamespaceTool = {
  type: "namespace";
  /** Namespace identifier. */
  name: string;
  /** Optional description of the tool namespace. */
  description?: string;
  tools: (ResponsesFunctionTool)[];
};

/** Controls whether and which tool the model calls (`auto`, `required`, `none`, or a specific named function). */
export type ResponsesToolChoice = "auto" | "required" | "none" | { type: "function"; name: string };

/** Controls the format and verbosity of generated text output. */
export type ResponsesTextConfig = {
  format?: { type: "text" } | { type: "json_object" } | { type: "json_schema"; name: string; description?: string; schema: { [key: string]: unknown }; strict?: boolean };
  /** Optional output verbosity hint. */
  verbosity?: "low" | "medium" | "high";
};

/** Reasoning configuration for reasoning-capable models. Exact effort behavior depends on the selected model's chat template. */
export type ResponsesReasoningConfig = {
  /** Controls how much reasoning effort the model applies. */
  effort?: "none" | "minimal" | "low" | "medium" | "high" | "xhigh" | "max" | null;
  /** Accepted for OpenAI SDK compatibility. Together returns full reasoning text in `reasoning.content` and leaves `reasoning.summary` empty. */
  summary?: "auto" | "concise" | "detailed" | null;
};

export type ResponsesObject = {
  /** Unique identifier for the response. */
  id: string;
  /** Object type, always `response`. */
  object: string;
  /** Unix timestamp (in seconds) when the response was created. */
  created_at: number;
  /** Unix timestamp (in seconds) when the response completed. */
  completed_at?: number | null;
  /** Terminal or in-progress status of the response. */
  status: "completed" | "incomplete" | "failed" | "in_progress" | "queued" | "cancelled";
  /** Error object populated when `status` is `failed`. */
  error?: { code?: string; message?: string } | null;
  /** Details explaining why a response ended with `status` set to `incomplete` (for example `max_output_tokens`). */
  incomplete_details?: { reason?: string } | null;
  /** Model ID that generated the response. */
  model: string;
  /** Ordered list of output items generated by the model (reasoning, messages, and tool calls). */
  output: (ResponsesOutputItem)[];
  /** System instructions echoed from the request, if provided. */
  instructions?: string | null;
  /** Maximum output token limit echoed from the request. */
  max_output_tokens?: number | null;
  /** Whether parallel tool calls were enabled. */
  parallel_tool_calls?: boolean;
  reasoning?: ResponsesReasoningConfig;
  temperature?: number | null;
  top_p?: number | null;
  text?: ResponsesTextConfig;
  tool_choice?: ResponsesToolChoice;
  tools?: (ResponsesTool)[];
  truncation?: string | null;
  /** Always stateless on Together; responses are not stored server-side. */
  store?: boolean;
  /** Always `false` on Together; background execution is not supported. */
  background?: boolean;
  usage?: ResponsesUsage;
  metadata?: { [key: string]: string | undefined } | null;
  prompt_cache_key?: string | null;
  service_tier?: string | null;
  frequency_penalty?: number | null;
  presence_penalty?: number | null;
  top_logprobs?: number | null;
};

/** An output item generated by the model. */
export type ResponsesOutputItem = ResponsesOutputMessage | ResponsesReasoningItem | ResponsesFunctionCall | ResponsesCustomToolCall | ResponsesToolSearchCall;

export type ResponsesOutputMessage = {
  type: "message";
  id: string;
  role: "assistant";
  status?: "in_progress" | "completed" | "incomplete";
  content: (ResponsesOutputText)[];
};

export type ResponsesOutputText = {
  type: "output_text";
  /** Generated text content. */
  text: string;
  annotations?: ({ [key: string]: unknown })[];
};

export type ResponsesReasoningItem = {
  type: "reasoning";
  id: string;
  status?: "in_progress" | "completed" | "incomplete";
  /** Reasoning summary parts (always empty on Together). */
  summary?: ({ [key: string]: unknown })[];
  /** Full reasoning text parts emitted by reasoning-capable models. */
  content?: ({ type: "reasoning_text"; text: string })[];
  /** Base64-encoded copy of the reasoning text returned when `include` contains `reasoning.encrypted_content`. Can be replayed on subsequent turns in stateless conversations. */
  encrypted_content?: string | null;
};

export type ResponsesFunctionCall = {
  type: "function_call";
  id?: string;
  /** Call identifier to match with the corresponding `function_call_output` item. */
  call_id: string;
  /** Name of the function to invoke. */
  name: string;
  /** Namespace of the tool when declared inside a `namespace` tool group. */
  namespace?: string | null;
  /** JSON-encoded string of function arguments. */
  arguments: string;
  status?: "in_progress" | "completed" | "incomplete";
};

export type ResponsesFunctionCallOutput = {
  type: "function_call_output";
  /** Identifier matching the prior `function_call.call_id`. */
  call_id: string;
  /** Result of executing the function, as a string or array of text/image content parts. */
  output: string | (ResponsesInputContentPart)[];
};

export type ResponsesCustomToolCall = {
  type: "custom_tool_call";
  id?: string;
  /** Call identifier to match with the corresponding `custom_tool_call_output` item. */
  call_id: string;
  /** Name of the custom tool to invoke. */
  name: string;
  /** Raw freeform input string generated for the custom tool. */
  input: string;
  status?: "in_progress" | "completed" | "incomplete";
};

export type ResponsesCustomToolCallOutput = {
  type: "custom_tool_call_output";
  /** Identifier matching the prior `custom_tool_call.call_id`. */
  call_id: string;
  /** Result of executing the custom tool. */
  output: string;
};

export type ResponsesToolSearchCall = {
  type: "tool_search_call";
  id?: string;
  /** Call identifier to match with the corresponding `tool_search_output` item. */
  call_id: string;
  execution?: "client";
  /** Search query arguments generated by the model. */
  arguments?: { [key: string]: unknown };
  status?: "in_progress" | "completed" | "incomplete";
};

export type ResponsesToolSearchOutput = {
  type: "tool_search_output";
  /** Identifier matching the prior `tool_search_call.call_id`. */
  call_id: string;
  execution?: "client";
  status?: "completed" | "incomplete";
  /** Matching tool definitions discovered by the client to load for the next turn. */
  tools: (ResponsesFunctionTool | ResponsesNamespaceTool)[];
};

export type ResponsesUsage = {
  /** Total input tokens processed, including cached tokens. */
  input_tokens: number;
  input_tokens_details?: { cached_tokens?: number; cache_write_tokens?: number };
  /** Total generated tokens, including reasoning tokens. */
  output_tokens: number;
  output_tokens_details?: { reasoning_tokens?: number };
  /** Sum of `input_tokens` and `output_tokens`. */
  total_tokens: number;
};

/** Server-Sent Event emitted when `stream` is `true`. Streams start with `response.created` and `response.in_progress`, emit item and delta events (`response.output_item.added`, `response.content_part.added`, `response.output_text.delta`, `response.reasoning_text.delta`, `response.function_call_arguments.delta`, `response.output_text.done`, `response.reasoning_text.done`, `response.function_call_arguments.done`, `response.content_part.done`, `response.output_item.done`), and end with a terminal event (`response.completed`, `response.incomplete`, `response.failed`, or `error`). */
export type ResponsesStreamEvent = {
  /** Streaming event type. */
  type: "response.created" | "response.in_progress" | "response.completed" | "response.incomplete" | "response.failed" | "response.output_item.added" | "response.output_item.done" | "response.content_part.added" | "response.content_part.done" | "response.output_text.delta" | "response.output_text.done" | "response.reasoning_text.delta" | "response.reasoning_text.done" | "response.function_call_arguments.delta" | "response.function_call_arguments.done" | "error";
  /** Monotonically increasing sequence number for events in the stream. */
  sequence_number?: number;
  response?: ResponsesObject;
  /** Index of the output item in `response.output`. */
  output_index?: number;
  /** Index of the content part within the output item. */
  content_index?: number;
  /** Identifier of the output item this event applies to. */
  item_id?: string;
  item?: ResponsesOutputItem;
  /** Content part object for `content_part.added` and `content_part.done` events. */
  part?: { [key: string]: unknown };
  /** Incremental text, reasoning text, or function-call argument chunk. */
  delta?: string;
  /** Final text for `output_text.done` or `reasoning_text.done` events. */
  text?: string;
  /** Final JSON-encoded arguments string for `function_call_arguments.done` events. */
  arguments?: string;
};
