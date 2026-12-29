export type AudioSpeechCapabilities = {
  /** Supported modes: `offline` and/or `realtime`. */
  modes?: (string)[];
  instruction?: boolean;
  /** Accepts `expressiveness` in the speech request. */
  expressiveness?: boolean;
  /** Accepts `phoneme_hints` in the speech request. */
  phoneme_hints?: boolean;
  /** Accepted `response_format` values. */
  response_formats?: (string)[];
};

export type AudioTranscriptionCapabilities = {
  /** Supported modes: `offline` and/or `realtime`. */
  modes?: (string)[];
  diarization?: boolean;
  context_bias?: boolean;
  /** Realtime only. */
  turn_detection?: boolean;
  /** Offline only: `segment` and/or `word`. */
  timestamp_granularities?: (string)[];
  /** ISO 639-1 codes accepted by `language`. Empty if it cannot be set. */
  languages?: (string)[];
  /** Accepts several candidate languages in the request's `languages` parameter. */
  multi_language?: boolean;
  /** Realtime only: inclusive ranges of accepted target streaming delays. */
  streaming_delays_ms?: (StreamingDelayRange)[];
};

export type BaseModelCard = {
  id: string;
  object?: string;
  created?: number;
  owned_by?: string;
  capabilities: ModelCapabilities;
  name?: string | null;
  description?: string | null;
  max_context_length?: number;
  /** The most images one request may hold; null when the model takes no images or its limit is unknown. */
  max_images?: number | null;
  /** API-level reasoning_effort values accepted by this model, ordered from lowest to highest; null when not applicable or unknown, empty when the model reasons without accepting reasoning_effort. */
  reasoning_efforts?: (string)[] | null;
  aliases?: (string)[];
  deprecation?: string | null;
  deprecation_replacement_model?: string | null;
  default_model_temperature?: number | null;
  internal?: boolean;
  billing_model_name?: string | null;
  type?: string;
  audio_transcription_capabilities?: AudioTranscriptionCapabilities | null;
  audio_speech_capabilities?: AudioSpeechCapabilities | null;
  released_at?: string | null;
};

/** Extra fields for fine-tuned models. */
export type FtModelCard = {
  id: string;
  object?: string;
  created?: number;
  owned_by?: string;
  capabilities: ModelCapabilities;
  name?: string | null;
  description?: string | null;
  max_context_length?: number;
  /** The most images one request may hold; null when the model takes no images or its limit is unknown. */
  max_images?: number | null;
  /** API-level reasoning_effort values accepted by this model, ordered from lowest to highest; null when not applicable or unknown, empty when the model reasons without accepting reasoning_effort. */
  reasoning_efforts?: (string)[] | null;
  aliases?: (string)[];
  deprecation?: string | null;
  deprecation_replacement_model?: string | null;
  default_model_temperature?: number | null;
  internal?: boolean;
  billing_model_name?: string | null;
  type?: string;
  job: string;
  root: string;
  archived?: boolean;
};

/** The IPA phone inventory usable in pronunciation hints.  ``StrEnum`` members' values are their (lowercase) names via ``auto()``, so each member IS the IPA string it represents. Using an enum makes ``phoneme_hints`` values self-validating at the API boundary (pydantic rejects any phone outside this set). **Append-only**: never reorder or remove entries, only add new phones (e.g. for future languages) at the end. */
export type IpaPhoneme = "a" | "aɪ" | "aʊ" | "b" | "d" | "dʒ" | "e" | "eɪ" | "f" | "g" | "h" | "i" | "j" | "k" | "l" | "m" | "n" | "o" | "oʊ" | "p" | "s" | "t" | "tʃ" | "u" | "v" | "w" | "z" | "æ" | "ð" | "ŋ" | "ɑ" | "ɔ" | "ɔɪ" | "ɖ" | "ə" | "ɚ" | "ɛ" | "ɜ" | "ɪ" | "ɱ" | "ɹ" | "ɾ" | "ʃ" | "ʈ" | "ʊ" | "ʋ" | "ʌ" | "ʒ" | "ʔ" | "θ" | "ʁ" | "r" | "ɑ̃" | "ʀ" | "x" | "y" | "ɔ̃" | "ɐ" | "œ" | "ɛ̃" | "ʝ" | "ɲ" | "ts" | "ɥ" | "ʏ" | "ø" | "β" | "ɦ" | "pf" | "ʎ" | "ɣ" | "ɳ" | "ɔʏ" | "œ̃" | "ɟʝ" | "ɬ" | "q";

/** Custom type for metadata with embedded validation. */
export type MetadataDict = { [key: string]: unknown };

/** This is populated by Harmattan, but some fields have a name that we don't want to expose in the API. */
export type ModelCapabilities = {
  completion_chat?: boolean;
  function_calling?: boolean;
  reasoning?: boolean;
  completion_fim?: boolean;
  fine_tuning?: boolean;
  vision?: boolean;
  ocr?: boolean;
  classification?: boolean;
  moderation?: boolean;
  embedding?: boolean;
  audio?: boolean;
  audio_transcription?: boolean;
  audio_transcription_realtime?: boolean;
  audio_speech?: boolean;
  unified_resources?: boolean;
};

export type ModelList = {
  object?: string;
  data?: (BaseModelCard | FtModelCard)[];
};

export type RawAudio = {
  data: string | string;
};

export type SpeechAssistantTurn = {
  role: string;
  /** Text the assistant spoke on this turn. */
  text: string;
  /** Audio the assistant produced for this turn, as a base64-encoded string or raw bytes. */
  audio: RawAudio;
};

export type SpeechOutputFormat = "pcm" | "wav" | "mp3" | "flac" | "opus";

export type SpeechRequest = {
  model?: string | null;
  metadata?: MetadataDict | null;
  stream?: boolean;
  prompt_cache_key?: string | null;
  /** The preset or custom voice to use for generating the speech. Cannot be combined with ref_audio. */
  voice_id?: string | null;
  /** The audio reference for generating the speech. Cannot be combined with voice_id. */
  ref_audio?: string | string | null;
  /** Text to generate a speech from */
  input: string;
  /** Speaker flow-matching classifier-free guidance scale. Must be finite and at least 1.0. */
  expressiveness?: number | null;
  /** Optional pronunciation hints mapping a (case-sensitive) word to its ordered list of IPA phones. */
  phoneme_hints?: { [key: string]: (IpaPhoneme)[] | undefined } | null;
  /** Deprecated: contextual TTS is no longer supported. */
  conversation_history?: (SpeechUserTurn | SpeechAssistantTurn)[] | null;
  /** Output audio format. Defaults to mp3. */
  response_format?: SpeechOutputFormat;
  /** Set to true to mark this output: an audio watermark, plus C2PA content credentials on non-streamed WAV, MP3 and FLAC. */
  watermarking?: boolean | null;
  /** Speak a custom professional voice localized to this language or accent, e.g. 'fr', 'en_gb'. Falls back to the voice's own profile when it has not been localized to it. */
  voice_locale?: string | null;
  /** Base language code to force the spoken language (for example 'en', 'hi', 'fr', 'zh', 'yue'). Must be supported by the target model. */
  language?: string | null;
  [key: string]: unknown;
};

export type SpeechUserTurn = {
  role: string;
  /** User audio for this turn, as a base64-encoded string or raw bytes. */
  audio: RawAudio;
};

export type StreamingDelayRange = {
  min: number;
  max: number;
};

export type ResponsesAnnotationContainerFileCitation = {
  container_id: string;
  end_index: number;
  file_id: string;
  filename: string;
  start_index: number;
  type: string;
  [key: string]: unknown;
};

export type ResponsesAnnotationFileCitation = {
  file_id: string;
  filename: string;
  index: number;
  type: string;
  [key: string]: unknown;
};

export type ResponsesAnnotationFilePath = {
  file_id: string;
  index: number;
  type: string;
  [key: string]: unknown;
};

export type ResponsesAnnotationUrlCitation = {
  end_index: number;
  start_index: number;
  title: string;
  type: string;
  url: string;
  [key: string]: unknown;
};

export type ResponsesCallerDirect = {
  type: string;
  [key: string]: unknown;
};

export type ResponsesCallerProgram = {
  caller_id: string;
  type: string;
  [key: string]: unknown;
};

export type ResponsesContent = {
  text: string;
  type: string;
  [key: string]: unknown;
};

export type ResponsesCustomTool = {
  name: string;
  type: string;
  allowed_callers?: ("direct" | "programmatic")[] | null;
  async?: boolean | null;
  defer_loading?: boolean | null;
  description?: string | null;
  format?: ResponsesText | ResponsesGrammar | null;
  [key: string]: unknown;
};

export type ResponsesEasyInputMessage = {
  content: string | (ResponsesInputText | ResponsesInputImage | ResponsesInputFile)[];
  role: "user" | "assistant" | "system" | "developer";
  phase?: "commentary" | "final_answer" | null;
  type?: string | null;
  [key: string]: unknown;
};

export type ResponsesFunctionCallOutputCallerDirect = {
  type: string;
  [key: string]: unknown;
};

export type ResponsesFunctionCallOutputCallerProgram = {
  caller_id: string;
  type: string;
  [key: string]: unknown;
};

export type ResponsesFunctionTool = {
  name: string;
  parameters?: { [key: string]: unknown } | null;
  strict?: boolean | null;
  type: string;
  allowed_callers?: ("direct" | "programmatic")[] | null;
  async?: boolean | null;
  defer_loading?: boolean | null;
  description?: string | null;
  output_schema?: { [key: string]: unknown } | null;
  [key: string]: unknown;
};

export type ResponsesGrammar = {
  definition: string;
  syntax: "lark" | "regex";
  type: string;
  [key: string]: unknown;
};

export type ResponsesIncompleteDetails = {
  reason?: "max_output_tokens" | "max_messages" | "content_filter" | "steered" | null;
  [key: string]: unknown;
};

export type CountResponseInputTokensResponse = {
  input_tokens: number;
  object: string;
  [key: string]: unknown;
};

export type ResponsesInputTokensDetails = {
  cache_write_tokens: number;
  cached_tokens: number;
  [key: string]: unknown;
};

export type ResponsesMessage = {
  content: (ResponsesInputText | ResponsesInputImage | ResponsesInputFile)[];
  role: "user" | "system" | "developer";
  status?: "in_progress" | "completed" | "incomplete" | null;
  type?: string | null;
  [key: string]: unknown;
};

export type ResponsesMisalignment = {
  detailed_explanation?: string | null;
  error_type?: string | null;
  review_target?: string | null;
  steer?: ResponsesMisalignmentSteer | null;
  [key: string]: unknown;
};

export type ResponsesMisalignmentSteer = {
  message: string;
  [key: string]: unknown;
};

export type CreateResponseResponse = {
  id: string;
  created_at: number;
  error?: ResponsesError | null;
  incomplete_details?: ResponsesIncompleteDetails | null;
  instructions?: string | null;
  metadata?: { [key: string]: string | undefined } | null;
  model: string;
  object: string;
  output: (ResponsesOutputMessage | ResponsesFunctionToolCall | ResponsesReasoningItem)[];
  parallel_tool_calls: boolean;
  temperature?: number | null;
  tool_choice: "none" | "auto" | "required" | ResponsesToolChoiceFunction;
  tools: (ResponsesFunctionTool | ResponsesNamespaceTool)[];
  top_p?: number | null;
  background?: boolean | null;
  completed_at?: number | null;
  max_output_tokens?: number | null;
  max_tool_calls?: number | null;
  previous_response_id?: string | null;
  prompt_cache_key?: string | null;
  prompt_cache_retention?: "in_memory" | "24h" | null;
  reasoning?: ResponsesSupportedReasoning | null;
  safety_identifier?: string | null;
  service_tier?: "auto" | "default" | "flex" | "scale" | "priority" | "fast" | "ultrafast" | null;
  status?: "completed" | "failed" | "in_progress" | "cancelled" | "queued" | "incomplete" | null;
  text?: ResponsesTextConfig | null;
  top_logprobs?: number | null;
  truncation?: "auto" | "disabled" | null;
  usage?: ResponsesUsage | null;
  user?: string | null;
  [key: string]: unknown;
};

export type ResponsesNamespaceTool = {
  description: string;
  name: string;
  tools: (ResponsesToolFunction | ResponsesCustomTool)[];
  type: string;
  [key: string]: unknown;
};

export type ResponsesOutputTokensDetails = {
  reasoning_tokens: number;
  [key: string]: unknown;
};

export type ResponsesPartReasoningText = {
  text: string;
  type: string;
  [key: string]: unknown;
};

export type ResponsesPromptCacheBreakpoint = {
  mode: string;
  ttl?: "30m" | "12h" | null;
  [key: string]: unknown;
};

export type ResponsesContentPartAddedEvent = {
  content_index: number;
  item_id: string;
  output_index: number;
  part: ResponsesOutputText | ResponsesOutputRefusal | ResponsesPartReasoningText;
  sequence_number: number;
  type: string;
  [key: string]: unknown;
};

export type ResponsesContentPartDoneEvent = {
  content_index: number;
  item_id: string;
  output_index: number;
  part: ResponsesOutputText | ResponsesOutputRefusal | ResponsesPartReasoningText;
  sequence_number: number;
  type: string;
  [key: string]: unknown;
};

export type ResponsesErrorEvent = {
  code?: string | null;
  message: string;
  param?: string | null;
  sequence_number: number;
  type: string;
  [key: string]: unknown;
};

export type ResponsesFormatJsonObject = {
  type: string;
  [key: string]: unknown;
};

export type ResponsesFormatText = {
  type: string;
  [key: string]: unknown;
};

export type ResponsesFormatTextJsonSchemaConfig = {
  name: string;
  schema: { [key: string]: unknown };
  type: string;
  description?: string | null;
  strict?: boolean | null;
  [key: string]: unknown;
};

export type ResponsesFunctionCallArgumentsDeltaEvent = {
  delta: string;
  item_id: string;
  output_index: number;
  sequence_number: number;
  type: string;
  [key: string]: unknown;
};

export type ResponsesFunctionCallArgumentsDoneEvent = {
  arguments: string;
  item_id: string;
  output_index: number;
  sequence_number: number;
  type: string;
  [key: string]: unknown;
};

export type ResponsesFunctionToolCall = {
  arguments: string;
  call_id: string;
  name: string;
  type: string;
  id?: string | null;
  async?: boolean | null;
  caller?: ResponsesCallerDirect | ResponsesCallerProgram | null;
  namespace?: string | null;
  status?: "in_progress" | "completed" | "incomplete" | null;
  [key: string]: unknown;
};

export type ResponsesInputFile = {
  type: string;
  detail?: "auto" | "low" | "high" | null;
  file_data?: string | null;
  file_id?: string | null;
  file_url?: string | null;
  filename?: string | null;
  prompt_cache_breakpoint?: ResponsesPromptCacheBreakpoint | null;
  [key: string]: unknown;
};

export type ResponsesInputFileContent = {
  type: string;
  detail?: "auto" | "low" | "high" | null;
  file_data?: string | null;
  file_id?: string | null;
  file_url?: string | null;
  filename?: string | null;
  prompt_cache_breakpoint?: ResponsesPromptCacheBreakpoint | null;
  [key: string]: unknown;
};

export type ResponsesInputImage = {
  detail: "low" | "high" | "auto" | "original";
  type: string;
  file_id?: string | null;
  image_url?: string | null;
  prompt_cache_breakpoint?: ResponsesPromptCacheBreakpoint | null;
  [key: string]: unknown;
};

export type ResponsesInputImageContent = {
  type: string;
  detail?: "low" | "high" | "auto" | "original" | null;
  file_id?: string | null;
  image_url?: string | null;
  prompt_cache_breakpoint?: ResponsesPromptCacheBreakpoint | null;
  [key: string]: unknown;
};

export type ResponsesInputText = {
  text: string;
  type: string;
  prompt_cache_breakpoint?: ResponsesPromptCacheBreakpoint | null;
  [key: string]: unknown;
};

export type ResponsesInputTextContent = {
  text: string;
  type: string;
  prompt_cache_breakpoint?: ResponsesPromptCacheBreakpoint | null;
  [key: string]: unknown;
};

export type ResponsesOutputMessage = {
  id: string;
  content: (ResponsesOutputText | ResponsesOutputRefusal)[];
  role: string;
  status: "in_progress" | "completed" | "incomplete";
  type: string;
  phase?: "commentary" | "final_answer" | null;
  [key: string]: unknown;
};

export type ResponsesOutputRefusal = {
  refusal: string;
  type: string;
  [key: string]: unknown;
};

export type ResponsesOutputText = {
  annotations: (ResponsesAnnotationFileCitation | ResponsesAnnotationUrlCitation | ResponsesAnnotationContainerFileCitation | ResponsesAnnotationFilePath)[];
  text: string;
  type: string;
  logprobs?: (ResponsesOutputTextLogprob)[] | null;
  [key: string]: unknown;
};

export type ResponsesReasoningItem = {
  id: string;
  summary: (ResponsesSummary)[];
  type: string;
  content?: (ResponsesContent)[] | null;
  encrypted_content?: string | null;
  status?: "in_progress" | "completed" | "incomplete" | null;
  [key: string]: unknown;
};

export type ResponsesReasoningTextDeltaEvent = {
  content_index: number;
  delta: string;
  item_id: string;
  output_index: number;
  sequence_number: number;
  type: string;
  [key: string]: unknown;
};

export type ResponsesReasoningTextDoneEvent = {
  content_index: number;
  item_id: string;
  output_index: number;
  sequence_number: number;
  text: string;
  type: string;
  [key: string]: unknown;
};

export type ResponsesTextConfig = {
  format?: ResponsesFormatText | ResponsesFormatTextJsonSchemaConfig | ResponsesFormatJsonObject | null;
  verbosity?: "low" | "medium" | "high" | null;
  [key: string]: unknown;
};

export type ResponsesTextDeltaEvent = {
  content_index: number;
  delta: string;
  item_id: string;
  logprobs: (ResponsesTextDeltaEventLogprob)[];
  output_index: number;
  sequence_number: number;
  type: string;
  [key: string]: unknown;
};

export type ResponsesTextDoneEvent = {
  content_index: number;
  item_id: string;
  logprobs: (ResponsesTextDoneEventLogprob)[];
  output_index: number;
  sequence_number: number;
  text: string;
  type: string;
  [key: string]: unknown;
};

export type ResponsesUsage = {
  input_tokens: number;
  input_tokens_details: ResponsesInputTokensDetails;
  output_tokens: number;
  output_tokens_details: ResponsesOutputTokensDetails;
  total_tokens: number;
  [key: string]: unknown;
};

export type ResponsesCompletedEvent = {
  response: CreateResponseResponse;
  sequence_number: number;
  type: string;
  [key: string]: unknown;
};

export type ResponsesCreatedEvent = {
  response: CreateResponseResponse;
  sequence_number: number;
  type: string;
  [key: string]: unknown;
};

export type ResponsesError = {
  code: "server_error" | "rate_limit_exceeded" | "invalid_prompt" | "data_residency_mismatch" | "bio_policy" | "misalignment_policy_violation" | "vector_store_timeout" | "invalid_image" | "invalid_image_format" | "invalid_base64_image" | "invalid_image_url" | "image_too_large" | "image_too_small" | "image_parse_error" | "image_content_policy_violation" | "invalid_image_mode" | "image_file_too_large" | "unsupported_image_media_type" | "empty_image_file" | "failed_to_download_image" | "image_file_not_found";
  message: string;
  misalignment?: ResponsesMisalignment | null;
  param?: string | null;
  type?: string | null;
  reason: "invalid_output_format" | "generation_failed" | "missing_finish_reason";
  [key: string]: unknown;
};

export type ResponsesFailedEvent = {
  response: CreateResponseResponse;
  sequence_number: number;
  type: string;
  [key: string]: unknown;
};

export type ResponsesInProgressEvent = {
  response: CreateResponseResponse;
  sequence_number: number;
  type: string;
  [key: string]: unknown;
};

export type ResponsesIncompleteEvent = {
  response: CreateResponseResponse;
  sequence_number: number;
  type: string;
  [key: string]: unknown;
};

export type CountResponseInputTokensRequest = {
  model: string;
  input: string | (ResponsesEasyInputMessage | ResponsesMessage | ResponsesOutputMessage | ResponsesFunctionToolCall | ResponsesFunctionCallOutput | ResponsesReasoningItem)[];
  instructions?: string | null;
  parallel_tool_calls?: boolean;
  previous_response_id?: null;
  truncation?: string;
  tools?: (ResponsesFunctionTool | ResponsesNamespaceTool)[];
  tool_choice?: "none" | "auto" | "required" | ResponsesToolChoiceFunction;
  reasoning?: ResponsesSupportedReasoning | null;
  conversation?: null;
  prompt?: null;
  text?: ResponsesTextConfig | null;
  [key: string]: unknown;
};

export type ResponsesOutputItemAddedEvent = {
  item: ResponsesOutputMessage | ResponsesFunctionToolCall | ResponsesReasoningItem;
  output_index: number;
  sequence_number: number;
  type: string;
  [key: string]: unknown;
};

export type ResponsesOutputItemDoneEvent = {
  item: ResponsesOutputMessage | ResponsesFunctionToolCall | ResponsesReasoningItem;
  output_index: number;
  sequence_number: number;
  type: string;
  [key: string]: unknown;
};

export type CreateResponseRequest = {
  model: string;
  input: string | (ResponsesEasyInputMessage | ResponsesMessage | ResponsesOutputMessage | ResponsesFunctionToolCall | ResponsesFunctionCallOutput | ResponsesReasoningItem)[];
  instructions?: string | null;
  parallel_tool_calls?: boolean;
  previous_response_id?: null;
  truncation?: string;
  tools?: (ResponsesFunctionTool | ResponsesNamespaceTool)[];
  tool_choice?: "none" | "auto" | "required" | ResponsesToolChoiceFunction;
  reasoning?: ResponsesSupportedReasoning | null;
  conversation?: null;
  prompt?: null;
  text?: ResponsesTextConfig | null;
  background?: boolean;
  stream?: boolean;
  store?: boolean | null;
  max_output_tokens?: number | null;
  temperature?: number | null;
  top_p?: number | null;
  metadata?: { [key: string]: string | undefined } | null;
  prompt_cache_key?: string | null;
  max_tool_calls?: number | null;
  moderation?: null;
  top_logprobs?: number | null;
  [key: string]: unknown;
};

export type ResponsesStreamFrame = {
  event: string;
  data: ResponsesCreatedEvent | ResponsesInProgressEvent | ResponsesCompletedEvent | ResponsesIncompleteEvent | ResponsesFailedEvent | ResponsesErrorEvent | ResponsesOutputItemAddedEvent | ResponsesOutputItemDoneEvent | ResponsesContentPartAddedEvent | ResponsesContentPartDoneEvent | ResponsesTextDeltaEvent | ResponsesTextDoneEvent | ResponsesReasoningTextDeltaEvent | ResponsesReasoningTextDoneEvent | ResponsesFunctionCallArgumentsDeltaEvent | ResponsesFunctionCallArgumentsDoneEvent;
};

export type ResponsesSummary = {
  text: string;
  type: string;
  [key: string]: unknown;
};

export type ResponsesSupportedReasoning = {
  effort?: "none" | "minimal" | "low" | "medium" | "high" | "xhigh" | "max" | null;
};

export type ResponsesText = {
  type: string;
  [key: string]: unknown;
};

export type ResponsesToolChoiceFunction = {
  name: string;
  type: string;
  [key: string]: unknown;
};

export type ResponsesToolFunction = {
  name: string;
  type: string;
  allowed_callers?: ("direct" | "programmatic")[] | null;
  async?: boolean | null;
  defer_loading?: boolean | null;
  description?: string | null;
  output_schema?: { [key: string]: unknown } | null;
  parameters?: unknown | null;
  strict?: boolean | null;
  [key: string]: unknown;
};

export type ResponsesOutputTextLogprob = {
  token: string;
  bytes: (number)[];
  logprob: number;
  top_logprobs: (ResponsesOutputTextLogprobTopLogprob)[];
  [key: string]: unknown;
};

export type ResponsesOutputTextLogprobTopLogprob = {
  token: string;
  bytes: (number)[];
  logprob: number;
  [key: string]: unknown;
};

export type ResponsesTextDeltaEventLogprob = {
  token: string;
  logprob: number;
  top_logprobs?: (ResponsesTextDeltaEventLogprobTopLogprob)[] | null;
  [key: string]: unknown;
};

export type ResponsesTextDeltaEventLogprobTopLogprob = {
  token?: string | null;
  logprob?: number | null;
  [key: string]: unknown;
};

export type ResponsesTextDoneEventLogprob = {
  token: string;
  logprob: number;
  top_logprobs?: (ResponsesTextDoneEventLogprobTopLogprob)[] | null;
  [key: string]: unknown;
};

export type ResponsesTextDoneEventLogprobTopLogprob = {
  token?: string | null;
  logprob?: number | null;
  [key: string]: unknown;
};

export type ResponsesFunctionCallOutput = {
  output: string | (ResponsesInputTextContent | ResponsesInputImageContent | ResponsesInputFileContent)[];
  type: string;
  id?: string | null;
  call_id: string;
  caller?: ResponsesFunctionCallOutputCallerDirect | ResponsesFunctionCallOutputCallerProgram | null;
  name?: string | null;
  namespace?: string | null;
  status?: "in_progress" | "completed" | "incomplete" | null;
  [key: string]: unknown;
};

export type ApiKeyAuth = {
  type?: "api-key";
  value: string;
};

export type Agent = {
  /** Instruction prompt the model will follow during the conversation. */
  instructions?: string | null;
  /** List of tools which are available to the model during the conversation. */
  tools?: (FunctionTool | WebSearchTool | WebSearchPremiumTool | CodeInterpreterTool | ImageGenerationTool | DocumentLibraryTool | CustomConnector)[];
  /** Completion arguments that will be used to generate assistant responses. Can be overridden at each message request. */
  completion_args?: CompletionArgs;
  guardrails?: (GuardrailConfig)[] | null;
  model: string;
  name: string;
  description?: string | null;
  handoffs?: (string)[] | null;
  metadata?: MetadataDict | null;
  object?: string;
  id: string;
  version: number;
  versions: (number)[];
  owner_id?: string | null;
  created_at: string;
  updated_at: string;
  deployment_chat: boolean;
  source: string;
  version_message?: string | null;
};

export type AgentAliasResponse = {
  alias: string;
  version: number;
  created_at: string;
  updated_at: string;
};

export type AgentConversation = {
  /** Name given to the conversation. */
  name?: string | null;
  /** Description of the what the conversation is about. */
  description?: string | null;
  /** Custom metadata for the conversation. */
  metadata?: MetadataDict | null;
  object?: string;
  id: string;
  created_at: string;
  updated_at: string;
  agent_id: string;
  agent_version?: string | number | null;
};

export type AgentHandoffEntry = {
  object?: string;
  type?: string;
  created_at?: string;
  completed_at?: string | null;
  id?: string;
  previous_agent_id: string;
  previous_agent_name: string;
  next_agent_id: string;
  next_agent_name: string;
};

export type AgentListPage = {
  object?: string;
  data: (Agent)[];
  next_page_token?: string | null;
};

export type BuiltInConnectors = "web_search" | "web_search_premium" | "code_interpreter" | "image_generation" | "document_library" | "mistral_mcp";

export type CodeInterpreterTool = {
  tool_configuration?: ToolConfiguration | null;
  type?: "code_interpreter";
};

/** White-listed arguments from the completion API */
export type CompletionArgs = {
  stop?: CompletionArgsStop;
  presence_penalty?: number | null;
  frequency_penalty?: number | null;
  temperature?: number | null;
  top_p?: number | null;
  max_tokens?: number | null;
  random_seed?: number | null;
  prediction?: Prediction | null;
  response_format?: ResponseFormat | null;
  tool_choice?: ToolChoiceEnum;
  reasoning_effort?: ReasoningEffort | null;
};

export type ConversationAppendRequest = AppendConversationRequest & { stream?: false };

/** Retrieve all entries in a conversation. */
export type ConversationHistory = {
  object?: string;
  conversation_id: string;
  entries: (MessageInputEntry | MessageOutputEntry | FunctionResultEntry | FunctionCallEntry | ToolExecutionEntry | AgentHandoffEntry)[];
};

/** Similar to the conversation history but only keep the messages */
export type ConversationMessages = {
  object?: string;
  conversation_id: string;
  messages: MessageEntries;
};

export type ConversationRestartRequest = RestartConversationRequest & { stream?: false };

export type CustomConnector = {
  type?: "connector";
  connector_id: string;
  /** Deprecated: per-request connector credentials will be removed. Authenticate the connector through the Connectors API instead. */
  authorization?: OAuth2TokenAuth | ApiKeyAuth | null;
  tool_configuration?: ToolConfiguration | null;
};

export type DocumentLibraryTool = {
  tool_configuration?: ToolConfiguration | null;
  type?: "document_library";
  /** Ids of the library in which to search. */
  library_ids: (string)[];
};

export type DocumentUrlChunk = {
  type?: string;
  document_url: string;
  /** The filename of the document */
  document_name?: string | null;
};

export type Function = {
  name: string;
  description?: string;
  strict?: boolean;
  parameters: { [key: string]: unknown };
};

export type FunctionCallEntry = {
  object?: string;
  type?: string;
  created_at?: string;
  completed_at?: string | null;
  agent_id?: string | null;
  model?: string | null;
  id?: string;
  tool_call_id: string;
  name: string;
  arguments: FunctionCallEntryArguments;
  confirmation_status?: "pending" | "allowed" | "denied" | null;
};

export type FunctionResultEntry = {
  object?: string;
  type?: string;
  created_at?: string;
  completed_at?: string | null;
  id?: string;
  tool_call_id: string;
  result: string;
};

export type FunctionTool = {
  type?: "function";
  function: Function;
};

export type GuardrailConfig = {
  /** If true, return HTTP 403 and block request in the event of a server-side error */
  block_on_error?: boolean;
  moderation_llm_v1?: ModerationLlmv1Config | null;
  moderation_llm_v2?: ModerationLlmv2Config | null;
};

export type ImageDetail = "low" | "auto" | "high";

export type ImageGenerationTool = {
  tool_configuration?: ToolConfiguration | null;
  type?: "image_generation";
};

export type ImageUrl = {
  url: string;
  detail?: ImageDetail | null;
};

/** {"type":"image_url","image_url":"data:image/png;base64,iVBORw0"} */
export type ImageUrlChunk = {
  type?: string;
  image_url: ImageUrl | string;
};

export type JsonSchema = {
  name: string;
  description?: string | null;
  schema: { [key: string]: unknown };
  strict?: boolean;
};

/** Representation of an input message inside the conversation. */
export type MessageInputEntry = {
  object?: string;
  type?: string;
  created_at?: string;
  completed_at?: string | null;
  id?: string;
  role: "assistant" | "user";
  content: string | MessageInputContentChunks;
  prefix?: boolean;
};

export type MessageOutputEntry = {
  object?: string;
  type?: string;
  created_at?: string;
  completed_at?: string | null;
  agent_id?: string | null;
  model?: string | null;
  id?: string;
  role?: string;
  content: string | MessageOutputContentChunks;
};

export type ModelConversation = {
  /** Instruction prompt the model will follow during the conversation. */
  instructions?: string | null;
  /** List of tools which are available to the model during the conversation. */
  tools?: (FunctionTool | WebSearchTool | WebSearchPremiumTool | CodeInterpreterTool | ImageGenerationTool | DocumentLibraryTool | CustomConnector)[];
  /** Completion arguments that will be used to generate assistant responses. Can be overridden at each message request. */
  completion_args?: CompletionArgs;
  guardrails?: (GuardrailConfig)[] | null;
  /** Name given to the conversation. */
  name?: string | null;
  /** Description of the what the conversation is about. */
  description?: string | null;
  /** Custom metadata for the conversation. */
  metadata?: MetadataDict | null;
  object?: string;
  id: string;
  created_at: string;
  updated_at: string;
  model: string;
};

export type ModerationLlmAction = "none" | "block";

export type ModerationLlmv1CategoryThresholds = {
  sexual?: number | null;
  hate_and_discrimination?: number | null;
  violence_and_threats?: number | null;
  dangerous_and_criminal_content?: number | null;
  selfharm?: number | null;
  health?: number | null;
  financial?: number | null;
  law?: number | null;
  pii?: number | null;
};

export type ModerationLlmv1Config = {
  /** Override model name. Should be omitted in general. */
  model_name?: string;
  custom_category_thresholds?: ModerationLlmv1CategoryThresholds | null;
  /** If true, only evaluate categories in custom_category_thresholds; others are ignored. */
  ignore_other_categories?: boolean;
  /** Action to take if any score is above the threshold for any category. */
  action?: ModerationLlmAction;
};

export type ModerationLlmv2CategoryThresholds = {
  sexual?: number | null;
  hate_and_discrimination?: number | null;
  violence_and_threats?: number | null;
  dangerous?: number | null;
  criminal?: number | null;
  selfharm?: number | null;
  health?: number | null;
  financial?: number | null;
  law?: number | null;
  pii?: number | null;
  jailbreaking?: number | null;
};

export type ModerationLlmv2Config = {
  /** Override model name. Should be omitted in general. */
  model_name?: string;
  custom_category_thresholds?: ModerationLlmv2CategoryThresholds | null;
  /** If true, only evaluate categories in custom_category_thresholds; others are ignored. */
  ignore_other_categories?: boolean;
  /** Action to take if any score is above the threshold for any category. */
  action?: ModerationLlmAction;
};

export type OAuth2TokenAuth = {
  type?: "oauth2-token";
  value: string;
};

/** Enable users to specify an expected completion, optimizing response times by leveraging known or predictable content. */
export type Prediction = {
  type?: string;
  content?: string;
};

export type ReasoningEffort = "none" | "minimal" | "low" | "medium" | "high" | "xhigh" | "max";

export type RequestSource = "api" | "playground" | "agent_builder_v1";

/** Specify the format that the model must output. By default it will use `{ "type": "text" }`. Setting to `{ "type": "json_object" }` enables JSON mode, which guarantees the message the model generates is in JSON. When using JSON mode you MUST also instruct the model to produce JSON yourself with a system or a user message. Setting to `{ "type": "json_schema" }` enables JSON schema mode, which guarantees the message the model generates is in JSON and follows the schema you provide. Note: on third-party models (for example GLM), the schema is still enforced, but field descriptions may not influence the output; put field-level requirements in the prompt. */
export type ResponseFormat = {
  type?: ResponseFormats;
  json_schema?: JsonSchema | null;
};

export type ResponseFormats = "text" | "json_object" | "json_schema";

export type TextChunk = {
  type?: string;
  text: string;
};

export type ThinkChunk = {
  type?: string;
  thinking: (TextChunk | ToolReferenceChunk | ReferenceChunk)[];
  /** Signature to replay some reasoning blocks across turns. */
  signature?: string | null;
  closed?: boolean;
};

export type ToolCallConfirmation = {
  tool_call_id: string;
  confirmation: "allow" | "deny";
};

export type ToolChoiceEnum = "auto" | "none" | "any" | "required";

export type ToolConfiguration = {
  exclude?: (string)[] | null;
  include?: (string)[] | null;
  requires_confirmation?: (string)[] | null;
};

export type ToolExecutionEntry = {
  object?: string;
  type?: string;
  created_at?: string;
  completed_at?: string | null;
  agent_id?: string | null;
  model?: string | null;
  id?: string;
  name: BuiltInConnectors | string;
  arguments: string;
  info?: ToolExecutionInfo;
};

export type ToolFileChunk = {
  type?: string;
  tool: BuiltInConnectors | string;
  file_id: string;
  file_name?: string | null;
  file_type?: string | null;
};

export type ToolReferenceChunk = {
  type?: string;
  tool: BuiltInConnectors | string;
  title: string;
  url?: string | null;
  favicon?: string | null;
  description?: string | null;
};

export type WebSearchPremiumTool = {
  tool_configuration?: ToolConfiguration | null;
  type?: "web_search_premium";
};

export type WebSearchTool = {
  tool_configuration?: ToolConfiguration | null;
  type?: "web_search";
};

export type ConversationUsageInfo = {
  prompt_tokens?: number;
  completion_tokens?: number;
  total_tokens?: number;
  connector_tokens?: number | null;
  connectors?: { [key: string]: number | undefined } | null;
};

/** The response after appending new entries to the conversation. */
export type ConversationResponse = {
  object?: string;
  conversation_id: string;
  outputs: (MessageOutputEntry | ToolExecutionEntry | FunctionCallEntry | AgentHandoffEntry)[];
  usage: ConversationUsageInfo;
  guardrails?: ({ [key: string]: unknown })[] | null;
};

export type ConversationRequest = ConversationRequestBase & { stream?: false };

export type MessageInputContentChunks = (TextChunk | ImageUrlChunk | ToolFileChunk | DocumentUrlChunk | ThinkChunk)[];

export type MessageOutputContentChunks = (TextChunk | ImageUrlChunk | ToolFileChunk | DocumentUrlChunk | ThinkChunk | ToolReferenceChunk)[];

export type MessageEntries = (MessageInputEntry | MessageOutputEntry)[];

export type InputEntries = (MessageInputEntry | MessageOutputEntry | FunctionResultEntry | FunctionCallEntry | ToolExecutionEntry | AgentHandoffEntry)[];

export type CompletionArgsStop = string | (string)[] | null;

export type FunctionCallEntryArguments = { [key: string]: unknown } | string;

export type ConversationInputs = string | InputEntries;

export type ToolExecutionInfo = { [key: string]: unknown };

export type ConversationRequestBase = {
  inputs: ConversationInputs;
  stream?: boolean | null;
  store?: boolean | null;
  handoff_execution?: "client" | "server" | null;
  instructions?: string | null;
  tools?: (FunctionTool | WebSearchTool | WebSearchPremiumTool | CodeInterpreterTool | ImageGenerationTool | DocumentLibraryTool | CustomConnector)[] | null;
  completion_args?: CompletionArgs | null;
  guardrails?: (GuardrailConfig)[] | null;
  name?: string | null;
  description?: string | null;
  metadata?: MetadataDict | null;
  agent_id?: string | null;
  agent_version?: string | number | null;
  model?: string | null;
};

export type ReferenceChunk = {
  type?: string;
  reference_ids: (number | string)[];
};

export type FilePurpose = "fine-tune" | "batch" | "ocr" | "agentic_safety";

export type FileVisibility = "workspace" | "user";

export type SampleType = "pretrain" | "instruct" | "batch_request" | "batch_result" | "batch_error";

export type Source = "upload" | "repository" | "mistral";

export type FileSchema = {
  /** The unique identifier of the file. */
  id: string;
  /** The object type, which is always "file". */
  object: string;
  /** The size of the file, in bytes. */
  bytes: number;
  /** The UNIX timestamp (in seconds) of the event. */
  created_at: number;
  /** The name of the uploaded file. */
  filename: string;
  /** The intended purpose of the uploaded file, currently supports fine-tuning (`fine-tune`), OCR (`ocr`), Audio/Transcription (`audio`) and batch inference (`batch`). */
  purpose: FilePurpose;
  sample_type: SampleType;
  num_lines?: number | null;
  mimetype?: string | null;
  source: Source;
  signature?: string | null;
  expires_at?: number | null;
  visibility?: FileVisibility | null;
};

export type BatchJobStatus = "QUEUED" | "RUNNING" | "SUCCESS" | "FAILED" | "TIMEOUT_EXCEEDED" | "CANCELLATION_REQUESTED" | "CANCELLED";

export type BatchError = {
  message: string;
  count?: number;
};

export type ApiEndpoint = "/v1/chat/completions" | "/v1/embeddings" | "/v1/fim/completions" | "/v1/moderations" | "/v1/chat/moderations" | "/v1/ocr" | "/v1/classifications" | "/v1/chat/classifications" | "/v1/conversations" | "/v1/audio/transcriptions";

export type BatchRequest = {
  custom_id?: string | null;
  body: { [key: string]: unknown };
};

export type AssistantMessage = {
  role?: string;
  content?: string | null | (ContentChunk)[];
  tool_calls?: (ToolCall)[] | null;
  /** Set this to `true` when adding an assistant message as prefix to condition the model response. The role of the prefix message is to force the model to start its answer by the content of the message. */
  prefix?: boolean;
};

export type AudioChunk = {
  type?: string;
  input_audio: string | string;
};

export type ChatCompletionRequest = {
  /** ID of the model to use. You can use the [List Available Models](/api/#tag/models/operation/list_models_v1_models_get) API to see all of your available models, or see our [Model overview](/models) for model descriptions. */
  model: string;
  /** What sampling temperature to use, we recommend between 0.0 and 0.7. Higher values like 0.7 will make the output more random, while lower values like 0.2 will make it more focused and deterministic. We generally recommend altering this or `top_p` but not both. The default value varies depending on the model you are targeting. Call the `/models` endpoint to retrieve the appropriate value. */
  temperature?: number | null;
  /** Nucleus sampling, where the model considers the results of the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered. We generally recommend altering this or `temperature` but not both. */
  top_p?: number | null;
  /** The maximum number of tokens to generate in the completion. The token count of your prompt plus `max_tokens` cannot exceed the model's context length. */
  max_tokens?: number | null;
  /** Whether to stream back partial progress. If set, tokens will be sent as data-only server-side events as they become available, with the stream terminated by a data: [DONE] message. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON. */
  stream?: boolean;
  /** Stop generation if this token is detected. Or if one of these tokens is detected when providing an array */
  stop?: string | (string)[] | null;
  /** The seed to use for random sampling. If set, different calls will generate deterministic results. */
  random_seed?: number | null;
  metadata?: { [key: string]: unknown } | null;
  /** The prompt(s) to generate completions for, encoded as a list of dict with role and content. */
  messages: (SystemMessage | UserMessage | AssistantMessage | ToolMessage)[];
  response_format?: ResponseFormat;
  /** A list of tools the model may call. Use this to provide a list of functions the model may generate JSON inputs for. */
  tools?: (Tool | ImageGenerationTool | DocumentLibraryTool | CustomConnector)[] | null;
  /** Controls which (if any) tool is called by the model. `none` means the model will not call any tool and instead generates a message. `auto` means the model can pick between generating a message or calling one or more tools. `any` or `required` means the model must call one or more tools. Specifying a particular tool via `{"type": "function", "function": {"name": "my_function"}}` forces the model to call that tool. */
  tool_choice?: ToolChoiceEnum | NamedToolChoice;
  /** The `presence_penalty` determines how much the model penalizes the repetition of words or phrases. A higher presence penalty encourages the model to use a wider variety of words and phrases, making the output more diverse and creative. */
  presence_penalty?: number | null;
  /** The `frequency_penalty` penalizes the repetition of words based on their frequency in the generated text. A higher frequency penalty discourages the model from repeating words that have already appeared frequently in the output, promoting diversity and reducing repetition. */
  frequency_penalty?: number | null;
  min_tokens?: number | null;
  repetition_penalty?: number | null;
  top_k?: number | null;
  logprobs?: boolean | null;
  top_logprobs?: number | null;
  prompt_logprobs?: boolean | null;
  top_prompt_logprobs?: number | null;
  /** Number of completions to return for each request, input tokens are only billed once. */
  n?: number | null;
  /** Deprecated: the API accepts this field but ignores it, and it will be removed in a future major version. */
  prediction?: Prediction;
  /** Whether to enable parallel function calling during tool use, when enabled the model can call multiple tools in parallel. */
  parallel_tool_calls?: boolean;
  reasoning_effort?: ReasoningEffort | null;
  /** Allows toggling between the reasoning mode and no system prompt. When set to `reasoning` the system prompt for reasoning models will be used. */
  prompt_mode?: MistralPromptMode | null;
  guardrails?: (GuardrailConfig)[] | null;
  prompt_cache_key?: string | null;
  /** Use auto to request priority capacity with standard fallback. Use priority or fast to require priority capacity. No entitlement returns 403, exhausted priority limits return 429, and unavailable priority service returns 503. Priority requires an enabled model and an available allocation. Use standard_only to request standard capacity. An omitted field selects standard capacity, unless the customer is configured to default to auto. */
  service_tier?: RequestedServiceTier | null;
  /** Set to true to watermark the generated text. */
  watermarking?: boolean | null;
  /** Whether to inject a safety prompt before all conversations. */
  safe_prompt?: boolean;
};

export type ChatModerationRequest = {
  /** Chat to classify. */
  input: (SystemMessage | UserMessage | AssistantMessage | ToolMessage)[] | ((SystemMessage | UserMessage | AssistantMessage | ToolMessage)[])[];
  model: string;
};

export type EmbeddingDtype = "float" | "int8" | "uint8" | "binary" | "ubinary";

export type EmbeddingRequest = {
  /** ID of the model to use. */
  model: string;
  metadata?: { [key: string]: unknown } | null;
  /** The dimension of the output embeddings when feature available. If not provided, a default output dimension will be used. */
  output_dimension?: number | null;
  /** The data type of the output embeddings when feature available. If not provided, a default output data type will be used. */
  output_dtype?: EmbeddingDtype;
  /** The format of embeddings in the response. */
  encoding_format?: EncodingFormat;
  /** Text to embed. */
  input: string | ImageUrlChunk | AudioChunk | (string)[] | (EmbeddingInput)[];
};

export type EncodingFormat = "float" | "base64";

export type FimCompletionRequest = {
  /** ID of the model with FIM to use. */
  model: string;
  /** What sampling temperature to use, we recommend between 0.0 and 0.7. Higher values like 0.7 will make the output more random, while lower values like 0.2 will make it more focused and deterministic. We generally recommend altering this or `top_p` but not both. The default value varies depending on the model you are targeting. Call the `/models` endpoint to retrieve the appropriate value. */
  temperature?: number | null;
  /** Nucleus sampling, where the model considers the results of the tokens with `top_p` probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered. We generally recommend altering this or `temperature` but not both. */
  top_p?: number | null;
  /** The maximum number of tokens to generate in the completion. The token count of your prompt plus `max_tokens` cannot exceed the model's context length. */
  max_tokens?: number | null;
  /** Whether to stream back partial progress. If set, tokens will be sent as data-only server-side events as they become available, with the stream terminated by a data: [DONE] message. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON. */
  stream?: boolean;
  /** Stop generation if this token is detected. Or if one of these tokens is detected when providing an array */
  stop?: string | (string)[] | null;
  /** The seed to use for random sampling. If set, different calls will generate deterministic results. */
  random_seed?: number | null;
  metadata?: { [key: string]: unknown } | null;
  /** The text/code to complete. */
  prompt: string;
  /** Optional text/code that adds more context for the model. When given a `prompt` and a `suffix` the model will fill what is between them. When `suffix` is not provided, the model will simply execute completion starting with `prompt`. */
  suffix?: string | null;
  /** The minimum number of tokens to generate in the completion. */
  min_tokens?: number | null;
  prompt_cache_key?: string | null;
};

export type FileChunk = {
  type?: string;
  file_id: string;
};

export type FunctionCall = {
  name: string;
  arguments: { [key: string]: unknown } | string;
};

/** this restriction of `Function` is used to select a specific function to call */
export type FunctionName = {
  name: string;
};

/** Available options to the prompt_mode argument on the chat completion endpoint. Values represent high-level intent. Assignment to actual SPs is handled internally. System prompt may include knowledge cutoff date, model capabilities, tone to use, safety guidelines, etc. */
export type MistralPromptMode = "reasoning";

export type ModerationContentChunk = TextChunk | ImageUrlChunk;

export type ModerationContentChunks = (ModerationContentChunk)[];

export type ModerationRequest = {
  /** ID of the model to use. */
  model: string;
  metadata?: { [key: string]: unknown } | null;
  /** Named moderation queries to evaluate. */
  queries?: { [key: string]: string | undefined } | null;
  /** Text or content chunks to moderate: one input, or a batch of inputs. */
  input: string | (string)[] | ModerationContentChunks | (ModerationContentChunks)[];
};

export type NamedToolChoice = {
  type?: ToolTypes;
  function: FunctionName;
};

export type OcrAsideTextBlock = {
  top_left_x: number;
  top_left_y: number;
  bottom_right_x: number;
  bottom_right_y: number;
  /** Text/markdown/html content of this block */
  content: string;
  /** Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'. */
  confidence_scores?: OcrBlockConfidenceScores | null;
  type?: string;
};

/** Per-block confidence scores, computed per-word from model logprobs.  All fields ``None`` when the block couldn't be scored. Individual fields ``None`` when that signal is absent — e.g. an image-only block has no caption, so content scores are ``None``. */
export type OcrBlockConfidenceScores = {
  /** Average confidence over the block's content (caption) tokens. None when the block has no textual content (e.g. image-only entry). */
  average_content_confidence_score?: number | null;
  /** Minimum per-word content confidence in the block. None when the block has no textual content. */
  minimum_content_confidence_score?: number | null;
  /** Confidence in the block type (e.g. 'text', 'title', 'table'). None when the entry had no block type or the block type span could not be located. */
  block_type_confidence_score?: number | null;
};

export type OcrCaptionBlock = {
  top_left_x: number;
  top_left_y: number;
  bottom_right_x: number;
  bottom_right_y: number;
  /** Text/markdown/html content of this block */
  content: string;
  /** Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'. */
  confidence_scores?: OcrBlockConfidenceScores | null;
  type?: string;
};

export type OcrCodeBlock = {
  top_left_x: number;
  top_left_y: number;
  bottom_right_x: number;
  bottom_right_y: number;
  /** Text/markdown/html content of this block */
  content: string;
  /** Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'. */
  confidence_scores?: OcrBlockConfidenceScores | null;
  type?: string;
};

/** Confidence score for a token or word in OCR output. */
export type OcrConfidenceScore = {
  /** The word or text segment */
  text: string;
  /** Confidence score (0-1) */
  confidence: number;
  /** Start index of the text in the page markdown string */
  start_index: number;
};

export type OcrEquationBlock = {
  top_left_x: number;
  top_left_y: number;
  bottom_right_x: number;
  bottom_right_y: number;
  /** Text/markdown/html content of this block */
  content: string;
  /** Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'. */
  confidence_scores?: OcrBlockConfidenceScores | null;
  type?: string;
};

export type OcrFooterBlock = {
  top_left_x: number;
  top_left_y: number;
  bottom_right_x: number;
  bottom_right_y: number;
  /** Text/markdown/html content of this block */
  content: string;
  /** Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'. */
  confidence_scores?: OcrBlockConfidenceScores | null;
  type?: string;
};

export type OcrHeaderBlock = {
  top_left_x: number;
  top_left_y: number;
  bottom_right_x: number;
  bottom_right_y: number;
  /** Text/markdown/html content of this block */
  content: string;
  /** Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'. */
  confidence_scores?: OcrBlockConfidenceScores | null;
  type?: string;
};

export type OcrImageBlock = {
  top_left_x: number;
  top_left_y: number;
  bottom_right_x: number;
  bottom_right_y: number;
  /** Text/markdown/html content of this block */
  content: string;
  /** Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'. */
  confidence_scores?: OcrBlockConfidenceScores | null;
  type?: string;
  /** References the corresponding entry in OCRPageObject.images */
  image_id: string;
};

export type OcrImageObject = {
  /** Image ID for extracted image in a page */
  id: string;
  /** X coordinate of top-left corner of the extracted image */
  top_left_x: number | null;
  /** Y coordinate of top-left corner of the extracted image */
  top_left_y: number | null;
  /** X coordinate of bottom-right corner of the extracted image */
  bottom_right_x: number | null;
  /** Y coordinate of bottom-right corner of the extracted image */
  bottom_right_y: number | null;
  /** Base64 string of the extracted image */
  image_base64?: string | null;
  /** Annotation of the extracted image in json str */
  image_annotation?: string | null;
};

export type OcrListBlock = {
  top_left_x: number;
  top_left_y: number;
  bottom_right_x: number;
  bottom_right_y: number;
  /** Text/markdown/html content of this block */
  content: string;
  /** Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'. */
  confidence_scores?: OcrBlockConfidenceScores | null;
  type?: string;
};

/** Confidence scores for an OCR page at various granularities.  Note on page-level stats: - For 'page' and 'block' granularity: average/minimum are computed from per-token   exp(logprob). Neither ``word_confidence_scores`` nor ``token_scores`` is populated.   Per-block scores are attached to response blocks separately for 'block' granularity. - For 'word' granularity: average/minimum are computed from per-word confidence, where   each word's confidence is exp(mean(token_logprobs)) — a geometric mean over the   word's subword tokens. ``word_confidence_scores`` is populated. - For 'token' granularity (internal): average/minimum are computed from   ``token_scores``; ``token_scores`` is populated. */
export type OcrPageConfidenceScores = {
  /** Word-level confidence scores (populated only for 'word' granularity) */
  word_confidence_scores?: (OcrConfidenceScore)[];
  /** Average confidence score for the page */
  average_page_confidence_score: number;
  /** Minimum confidence score for the page */
  minimum_page_confidence_score: number;
};

export type OcrPageDimensions = {
  /** Dots per inch of the page-image */
  dpi: number;
  /** Height of the image in pixels */
  height: number;
  /** Width of the image in pixels */
  width: number;
};

export type OcrPageObject = {
  /** The page index in a pdf document starting from 0 */
  index: number;
  /** The markdown string response of the page */
  markdown: string;
  /** List of all extracted images in the page */
  images: (OcrImageObject)[];
  /** List of all extracted tables in the page */
  tables?: (OcrTableObject)[];
  /** List of all hyperlinks in the page */
  hyperlinks?: (string)[];
  /** Header of the page */
  header?: string | null;
  /** Footer of the page */
  footer?: string | null;
  /** The dimensions of the PDF Page's screenshot image */
  dimensions: OcrPageDimensions | null;
  /** Confidence scores for the OCR page (populated when confidence_scores_granularity is set) */
  confidence_scores?: OcrPageConfidenceScores | null;
  /** Paragraph-level bounding boxes for all content blocks in reading order (populated when include_blocks is True) */
  blocks?: (OcrTextBlock | OcrListBlock | OcrImageBlock | OcrTableBlock | OcrTitleBlock | OcrEquationBlock | OcrCaptionBlock | OcrCodeBlock | OcrReferencesBlock | OcrAsideTextBlock | OcrHeaderBlock | OcrFooterBlock | OcrSignatureBlock)[] | null;
};

export type OcrReferencesBlock = {
  top_left_x: number;
  top_left_y: number;
  bottom_right_x: number;
  bottom_right_y: number;
  /** Text/markdown/html content of this block */
  content: string;
  /** Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'. */
  confidence_scores?: OcrBlockConfidenceScores | null;
  type?: string;
};

export type OcrRequest = {
  model: string | null;
  /** Document to run OCR on */
  document: FileChunk | DocumentUrlChunk | ImageUrlChunk;
  /** Specific pages to process. Accepts a list of integers or a string of comma-separated numbers and ranges (e.g. '0,1,2' or '0-5' or '0,2-4'). Page numbers start from 0. */
  pages?: string | (number)[] | null;
  /** Include image URLs in response */
  include_image_base64?: boolean | null;
  /** Max images to extract */
  image_limit?: number | null;
  /** Minimum height and width of image to extract */
  image_min_size?: number | null;
  /** Structured output class for extracting useful information from each extracted bounding box / image from document. Only json_schema is valid for this field */
  bbox_annotation_format?: ResponseFormat | null;
  /** Structured output class for extracting useful information from the entire document. Only json_schema is valid for this field */
  document_annotation_format?: ResponseFormat | null;
  /** Optional prompt to guide the model in extracting structured output from the entire document. A document_annotation_format must be provided. */
  document_annotation_prompt?: string | null;
  table_format?: "markdown" | "html" | null;
  /** Extract the page header into the response's `header` field and remove it from the markdown content */
  extract_header?: boolean;
  /** Extract the page footer into the response's `footer` field and remove it from the markdown content */
  extract_footer?: boolean;
  /** Return paragraph-level bounding boxes for all content blocks in the response */
  include_blocks?: boolean;
  /** Granularity for confidence scores: 'page' (aggregate only), 'word' (per-word scores), or 'block' (per-block scores). Defaults to None (no confidence scores) to keep response payload small. */
  confidence_scores_granularity?: "word" | "page" | "block" | null;
};

export type OcrResponse = {
  /** List of OCR info for pages. */
  pages: (OcrPageObject)[];
  /** The model used to generate the OCR. */
  model: string;
  /** Formatted response in the request_format if provided in json str */
  document_annotation?: string | null;
  /** Usage info for the OCR request. */
  usage_info: OcrUsageInfo;
};

/** Signature region. ``content`` is the transcribed name when legible, else ``""``. */
export type OcrSignatureBlock = {
  top_left_x: number;
  top_left_y: number;
  bottom_right_x: number;
  bottom_right_y: number;
  /** Text/markdown/html content of this block */
  content: string;
  /** Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'. */
  confidence_scores?: OcrBlockConfidenceScores | null;
  type?: string;
};

export type OcrTableBlock = {
  top_left_x: number;
  top_left_y: number;
  bottom_right_x: number;
  bottom_right_y: number;
  /** Text/markdown/html content of this block */
  content: string;
  /** Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'. */
  confidence_scores?: OcrBlockConfidenceScores | null;
  type?: string;
  /** References the corresponding entry in OCRPageObject.tables, when tables are extracted */
  table_id?: string | null;
};

export type OcrTableObject = {
  /** Table ID for extracted table in a page */
  id: string;
  /** Content of the table in the given format */
  content: string;
  /** Format of the table */
  format: "markdown" | "html";
  /** Per-word confidence scores for the table content. Returned when confidence_scores_granularity is set to 'word'. */
  word_confidence_scores?: (OcrConfidenceScore)[] | null;
};

export type OcrTextBlock = {
  top_left_x: number;
  top_left_y: number;
  bottom_right_x: number;
  bottom_right_y: number;
  /** Text/markdown/html content of this block */
  content: string;
  /** Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'. */
  confidence_scores?: OcrBlockConfidenceScores | null;
  type?: string;
};

export type OcrTitleBlock = {
  top_left_x: number;
  top_left_y: number;
  bottom_right_x: number;
  bottom_right_y: number;
  /** Text/markdown/html content of this block */
  content: string;
  /** Confidence scores for this block. Populated when confidence_scores_granularity is set to 'block'. */
  confidence_scores?: OcrBlockConfidenceScores | null;
  type?: string;
};

export type OcrUsageInfo = {
  /** Number of pages processed */
  pages_processed: number;
  /** Document size in bytes */
  doc_size_bytes?: number | null;
};

/** Details of the input tokens: how many came from the cache, and how many audio tokens the input had. */
export type PromptTokensDetails = {
  /** Number of `prompt_tokens` read from the cache. Cached audio tokens are not counted. */
  cached_tokens?: number;
  /** Number of tokens for the audio in the input. They are not counted in `prompt_tokens`. */
  audio_tokens?: number;
};

export type ResourceChunk = {
  type?: string;
  uri: string;
  content: TextChunk | ImageUrlChunk;
};

export type ResourceLinkChunk = {
  type?: string;
  uri: string;
  metadata?: { [key: string]: string | number | number | boolean | undefined } | null;
};

export type SystemMessage = {
  role?: string;
  content: string | (SystemMessageContentChunks)[];
};

export type Tool = {
  type?: ToolTypes;
  function: Function;
};

export type ToolCall = {
  type?: ToolTypes;
  function: FunctionCall;
  index?: number;
  id?: string;
};

export type ToolMessage = {
  role?: string;
  content: string | null | (ContentChunk)[];
  tool_call_id?: string | null;
  name?: string | null;
};

export type ToolTypes = "function";

/** Transcription of the input audio. */
export type TranscriptionResponse = {
  /** Model that transcribed the audio. */
  model: string;
  /** Full transcript of the audio. */
  text: string;
  /** Language detected in the audio, as a BCP 47 language tag. Null if the language was not detected: set `return_language` to detect it. */
  language: string | null;
  /** Segments of the transcript. Empty unless timestamps or diarization are requested. */
  segments?: (TranscriptionSegmentChunk)[];
  /** Usage of the request. */
  usage: UsageInfo;
};

export type TranscriptionSegmentChunk = {
  /** Type of the chunk, always `transcription_segment`. */
  type?: string;
  /** Text of the segment, with its leading space if it has one: concatenate the segments in order to get the full transcript. */
  text: string;
  /** Start time of the segment, in seconds from the beginning of the audio. Null if the model gave none. */
  start: number | null;
  /** End time of the segment, in seconds from the beginning of the audio. Null if the model gave none. */
  end: number | null;
  /** Confidence score of the segment. Transcription responses do not set it. */
  score?: number | null;
  /** Speaker of the segment when the audio is diarized: `speaker_1`, `speaker_2` and so on, the name given in `speaker_references` for a matching speaker, or `unknown`. Null without diarization. */
  speaker_id?: string | null;
};

export type UsageInfo = {
  /** Number of tokens in the input, not counting audio tokens, which `prompt_tokens_details.audio_tokens` counts. */
  prompt_tokens: number;
  /** Number of tokens the model generated. */
  completion_tokens: number;
  /** Total number of tokens the request used. */
  total_tokens: number;
  /** Duration of the input audio, in whole seconds rounded down. */
  prompt_audio_seconds?: number | null;
  prompt_tokens_details?: PromptTokensDetails | null;
  /** The service tier at which the request was processed: standard or priority. */
  service_tier?: string | null;
};

export type UserMessage = {
  role?: string;
  content: string | null | (ContentChunk)[];
};

/** The File object (not file name) to be uploaded.  To upload a file and specify a custom file name you should format your request as such:  ```bash  file=@path/to/your/file.jsonl;filename=custom_name.jsonl  ```  Otherwise, you can just keep the original file name:  ```bash  file=@path/to/your/file.jsonl  ``` */
export type File = string;

export type TimestampGranularity = "segment" | "word";

export type AudioTranscriptionRequest = {
  /** ID of the model to use. Realtime transcription models are not accepted: use the [realtime endpoint](https://docs.mistral.ai/studio/audio/speech-to-text/transcribe-in-realtime) for them. */
  model: string;
  /** Audio file to transcribe. Provide exactly one of `file`, `file_url` or `file_id`. */
  file?: File | null;
  /** URL of the audio file to transcribe, which the server downloads. Provide exactly one of `file`, `file_url` or `file_id`. */
  file_url?: string | null;
  /** ID of an audio file uploaded with the [Files API](https://docs.mistral.ai/api/endpoint/files#operation-files_api_routes_upload_file). Provide exactly one of `file`, `file_url` or `file_id`. */
  file_id?: string | null;
  /** Language of the audio, as a BCP 47 language tag such as `en`. Providing it can improve accuracy. Each model supports its own [languages](https://docs.mistral.ai/studio/audio/specs-and-limits/languages), and some accept only two-letter codes. Cannot be combined with `languages` or `return_language`. */
  language?: string | null;
  /** Distinct candidate languages of the audio, as BCP 47 language tags, when the audio is known to be in one of them. With `return_language`, the model returns the one it detects; otherwise the candidates guide the transcription. Cannot be combined with `language`. Not all models support it. */
  languages?: (string)[] | null;
  /** Whether to detect the language of the audio and return it in `language`, and in a `transcription.language` event when streaming. Cannot be combined with `language`. */
  return_language?: boolean;
  /** Sampling temperature, from 0 to 1.5. Lower values make the output more deterministic. Leave it unset to use the model's default. */
  temperature?: number | null;
  /** Whether to stream the transcription as server-sent events while the audio is transcribed. In the SDKs, call `transcriptions.stream` to stream. */
  stream?: boolean;
  /** Whether to identify the speakers and label each segment with its `speaker_id`. Requires `timestamp_granularities` set to `["segment"]`. Not all models support it. */
  diarize?: boolean;
  /** Words or phrases likely to appear in the audio, such as names or technical terms, to help the model transcribe them. In a multipart request, repeat the field for each item: a single field is split on commas. Some models accept only single words, without spaces or commas. Not all models support it. See [Bias context and vocabulary](https://docs.mistral.ai/studio/audio/speech-to-text/bias-context-and-vocabulary). */
  context_bias?: (string)[];
  /** Base64-encoded audio clips of speakers known to appear in the audio, keyed by speaker name. Segments of a matching speaker get that name as `speaker_id`. In a multipart request, send one field per speaker, such as `speaker_references[alice]`, or one field holding a JSON object. Requires `diarize`. Not all models support it. */
  speaker_references?: { [key: string]: string | undefined };
  /** Timestamps to add to the response, as a list: `["segment"]` for timestamped segments of the transcript, or `["word"]` for one segment per word. Not all models support `word`. Realtime transcription has no timestamps. */
  timestamp_granularities?: (TimestampGranularity)[];
};

/** A chunk of the generated audio. */
export type SpeechStreamAudioDelta = {
  /** Type of the event, always `speech.audio.delta`. */
  type?: string;
  /** Next chunk of the generated audio in the requested `response_format`, base64-encoded. Decode the chunks and concatenate them in order to get the full audio. With `pcm`, each chunk holds 32-bit float little-endian samples. */
  audio_data: string;
};

/** Last event of the stream, sent after the last audio chunk, with the usage of the request.  For speech, `usage` counts audio samples, not tokens: - `completion_tokens` is the number of audio samples generated. - `total_tokens` is `prompt_tokens` plus `completion_tokens`.  Speech is billed by the number of characters in `input`, not by these counts. */
export type SpeechStreamDone = {
  /** Type of the event, always `speech.audio.done`. */
  type?: string;
  /** Usage of the request. */
  usage: UsageInfo;
};

export type InstructRequest = {
  messages: (SystemMessage | UserMessage | AssistantMessage | ToolMessage)[];
};

export type RequestedServiceTier = "auto" | "priority" | "fast" | "standard_only";

export type EmbeddingInput = string | ImageUrlChunk | AudioChunk;

export type AgentsCompletionRequest = {
  /** The maximum number of tokens to generate in the completion. The token count of your prompt plus `max_tokens` cannot exceed the model's context length. */
  max_tokens?: number | null;
  /** Whether to stream back partial progress. If set, tokens will be sent as data-only server-side events as they become available, with the stream terminated by a data: [DONE] message. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON. */
  stream?: boolean;
  /** Stop generation if this token is detected. Or if one of these tokens is detected when providing an array */
  stop?: string | (string)[] | null;
  /** The seed to use for random sampling. If set, different calls will generate deterministic results. */
  random_seed?: number | null;
  metadata?: { [key: string]: unknown } | null;
  /** The prompt(s) to generate completions for, encoded as a list of dict with role and content. */
  messages: (SystemMessage | UserMessage | AssistantMessage | ToolMessage)[];
  response_format?: ResponseFormat;
  tools?: (Tool | ImageGenerationTool | DocumentLibraryTool | CustomConnector)[] | null;
  tool_choice?: ToolChoiceEnum | NamedToolChoice;
  /** The `presence_penalty` determines how much the model penalizes the repetition of words or phrases. A higher presence penalty encourages the model to use a wider variety of words and phrases, making the output more diverse and creative. */
  presence_penalty?: number | null;
  /** The `frequency_penalty` penalizes the repetition of words based on their frequency in the generated text. A higher frequency penalty discourages the model from repeating words that have already appeared frequently in the output, promoting diversity and reducing repetition. */
  frequency_penalty?: number | null;
  min_tokens?: number | null;
  repetition_penalty?: number | null;
  top_k?: number | null;
  logprobs?: boolean | null;
  top_logprobs?: number | null;
  prompt_logprobs?: boolean | null;
  top_prompt_logprobs?: number | null;
  /** Number of completions to return for each request, input tokens are only billed once. */
  n?: number | null;
  /** Deprecated: the API accepts this field but ignores it, and it will be removed in a future major version. */
  prediction?: Prediction;
  parallel_tool_calls?: boolean;
  reasoning_effort?: ReasoningEffort | null;
  /** Allows toggling between the reasoning mode and no system prompt. When set to `reasoning` the system prompt for reasoning models will be used. */
  prompt_mode?: MistralPromptMode | null;
  guardrails?: (GuardrailConfig)[] | null;
  prompt_cache_key?: string | null;
  /** Use auto to request priority capacity with standard fallback. Use priority or fast to require priority capacity. No entitlement returns 403, exhausted priority limits return 429, and unavailable priority service returns 503. Priority requires an enabled model and an available allocation. Use standard_only to request standard capacity. An omitted field selects standard capacity, unless the customer is configured to default to auto. */
  service_tier?: RequestedServiceTier | null;
  /** The ID of the agent to use for this completion. */
  agent_id: string;
};

export type ChatClassificationRequest = {
  model: string;
  input: ChatClassificationRequestInputs;
};

/** Chat to classify */
export type ChatClassificationRequestInputs = InstructRequest | (InstructRequest)[];

export type ClassificationResponse = {
  id: string;
  model: string;
  results: ({ [key: string]: ClassificationTargetResult | undefined })[];
};

export type ClassificationTargetResult = {
  scores: { [key: string]: number | undefined };
};

export type ContentChunk = TextChunk | ImageUrlChunk | DocumentUrlChunk | ReferenceChunk | FileChunk | ThinkChunk | AudioChunk | ResourceChunk | ResourceLinkChunk;

export type ModerationResponse = {
  id: string;
  model: string;
  results: (ModerationObject)[];
};

export type ModerationObject = {
  /** Moderation result thresholds */
  categories?: { [key: string]: boolean | undefined };
  /** Moderation result */
  category_scores?: { [key: string]: number | undefined };
};

export type SystemMessageContentChunks = TextChunk | ThinkChunk;

/** Why a document's processing failed, when the cause is outside the document itself.  Values:     BILLING_REFUSED: the organization's billing refused the model calls processing needs (failed payment,         pending API tier or exhausted budget). */
export type DocumentProcessErrorCode = "billing_refused";

export type DocumentTextContent = {
  text: string;
};

export type PaginationInfo = {
  total_items: number;
  total_pages: number;
  current_page: number;
  page_size: number;
  has_more: boolean;
};

export type ProcessStatus = "self_managed" | "missing_content" | "noop" | "done" | "todo" | "in_progress" | "error" | "waiting_for_capacity";

export type UserIdentityWorkspace = {
  id: string;
  name: string;
};

/** Organization identity and context for the authenticated caller. */
export type WhoamiOrganization = {
  /** The organization's unique identifier. */
  id: string;
  /** The organization's display name. */
  name: string;
  /** The organization's billing tier (e.g. 'E' for Enterprise). Null when not set. */
  org_tier?: string | null;
  /** Whether this is a Mistral-internal organization. */
  internal?: boolean;
  /** The organization kind (e.g. 'S' standard, 'C' company internal, 'D' dogfooding). */
  kind?: string;
};

/** Principal-agnostic identity of the authenticated caller.  Supersedes the user-centric ``/v1/users/me`` and ``/api/users/v2/me`` by resolving any principal (user or service account) through a single call. The ``principal`` field is a discriminated union; the remaining fields are the shared session context and apply to either principal kind. */
export type WhoamiResponse = {
  /** The authenticated principal: either a user or a service account. */
  principal: WhoamiUserPrincipal | WhoamiServiceAccountPrincipal;
  /** The billing customer identifier from the authenticated session. Identifies the billing account, not the organization (organization.id); the IDs are not interchangeable. Null when no customer is selected. */
  customer_id?: string | null;
  /** The organization the caller's session is scoped to, when set. */
  organization?: WhoamiOrganization | null;
  /** The workspace the caller's session is scoped to, when set. */
  workspace?: UserIdentityWorkspace | null;
};

/** Identity of a service-account principal.  Carries service-account-only fields. Service accounts have no user profile (no email or name of a person); ``name`` is the service account's own display name. Resolved independently of the authentication mechanism. */
export type WhoamiServiceAccountPrincipal = {
  /** Discriminator identifying a service-account principal. */
  principal_type?: string;
  /** The service account's unique identifier. */
  service_account_id: string;
  /** The service account's display name, when known. */
  name?: string | null;
};

/** Identity of a human user principal.  Carries user-only fields. The ``principal_type`` discriminator makes this variant mutually exclusive with the service-account variant, so a payload can never carry both a user id and a service-account id. */
export type WhoamiUserPrincipal = {
  /** Discriminator identifying a human user principal. */
  principal_type?: string;
  /** The user's unique identifier. */
  id: string;
  /** The user's email address, when known. */
  email?: string | null;
  /** The user's first name, when known. */
  first_name?: string | null;
  /** The user's last name, when known. */
  last_name?: string | null;
};

export type ResponseBase = {
  id?: string;
  object?: string;
  model?: string;
  usage?: UsageInfo;
};

export type ChatCompletionChoice = {
  index: number;
  message?: AssistantMessage;
  messages?: (DeltaMessage)[];
  finish_reason: "stop" | "length" | "model_length" | "error" | "tool_calls";
  logprobs?: ChatCompletionResponseChoiceLogprobs | null;
  prompt_logprobs?: ChatCompletionResponseChoiceLogprobs | null;
};

export type ChatCompletionResponseTokenLogprobs = {
  token: string;
  logprob: number;
  bytes: (number)[];
  token_id: number;
};

export type ChatCompletionResponseTokenLogprobsTopK = {
  token: string;
  logprob: number;
  bytes: (number)[];
  token_id: number;
  top_logprobs?: (ChatCompletionResponseTokenLogprobs)[] | null;
};

export type ChatCompletionResponseChoiceLogprobs = {
  content: (ChatCompletionResponseTokenLogprobsTopK)[];
};

export type DeltaMessage = {
  role?: string | null;
  content?: string | null | (ContentChunk)[];
  tool_calls?: null | (ToolCall)[];
  tool_call_id?: string | null;
  /** If the completion returns multiple messages, this is to specify which message this delta is for. */
  index?: number | null;
  metadata?: { [key: string]: unknown } | null;
};

export type ChatCompletionResponseBase = ResponseBase & { created?: number };

export type ChatCompletionResponse = ChatCompletionResponseBase & { choices: (ChatCompletionChoice)[] };

export type FimCompletionResponse = ChatCompletionResponse & { model?: string };

export type EmbeddingResponseData = {
  object?: string;
  embedding?: (number)[];
  index?: number;
};

export type EmbeddingResponse = ResponseBase & { data: (EmbeddingResponseData)[] };

export type CompletionEvent = {
  data: CompletionChunk;
};

export type CompletionChunk = {
  id: string;
  object?: string;
  created?: number;
  model: string;
  usage?: UsageInfo;
  choices: (CompletionResponseStreamChoice)[];
};

export type CompletionResponseStreamChoice = {
  index: number;
  delta: DeltaMessage;
  finish_reason: "stop" | "length" | "error" | "tool_calls" | null;
  logprobs?: ChatCompletionResponseChoiceLogprobs | null;
  prompt_logprobs?: ChatCompletionResponseChoiceLogprobs | null;
};

export type SpeechStreamEventTypes = "speech.audio.delta" | "speech.audio.done";

export type DeleteModelResponse = {
  /** The ID of the deleted model. */
  id: string;
  /** The object type that was deleted. */
  object?: string;
  /** The deletion status. */
  deleted?: boolean;
};

export type CreateAgentRequest = {
  /** Instruction prompt the model will follow during the conversation. */
  instructions?: string | null;
  /** List of tools which are available to the model during the conversation. */
  tools?: (FunctionTool | WebSearchTool | WebSearchPremiumTool | CodeInterpreterTool | ImageGenerationTool | DocumentLibraryTool | CustomConnector)[];
  /** Completion arguments that will be used to generate assistant responses. Can be overridden at each message request. */
  completion_args?: CompletionArgs;
  guardrails?: (GuardrailConfig)[] | null;
  model: string;
  name: string;
  description?: string | null;
  handoffs?: (string)[] | null;
  metadata?: MetadataDict | null;
  version_message?: string | null;
};

export type UpdateAgentRequest = {
  /** Instruction prompt the model will follow during the conversation. */
  instructions?: string | null;
  /** List of tools which are available to the model during the conversation. */
  tools?: (FunctionTool | WebSearchTool | WebSearchPremiumTool | CodeInterpreterTool | ImageGenerationTool | DocumentLibraryTool | CustomConnector)[];
  /** Completion arguments that will be used to generate assistant responses. Can be overridden at each message request. */
  completion_args?: CompletionArgs;
  guardrails?: (GuardrailConfig)[] | null;
  model?: string | null;
  name?: string | null;
  description?: string | null;
  handoffs?: (string)[] | null;
  deployment_chat?: boolean | null;
  metadata?: MetadataDict | null;
  version_message?: string | null;
};

export type AppendConversationRequest = {
  inputs?: ConversationInputs;
  /** Whether to stream back partial progress. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON. */
  stream?: boolean;
  /** Whether to store the results into our servers or not. */
  store?: boolean;
  handoff_execution?: "client" | "server";
  /** Completion arguments that will be used to generate assistant responses. Can be overridden at each message request. */
  completion_args?: CompletionArgs;
  tool_confirmations?: (ToolCallConfirmation)[] | null;
};

/** Request to restart a new conversation from a given entry in the conversation. */
export type RestartConversationRequest = {
  inputs?: ConversationInputs;
  /** Whether to stream back partial progress. Otherwise, the server will hold the request open until the timeout or until completion, with the response containing the full result as JSON. */
  stream?: boolean;
  /** Whether to store the results into our servers or not. */
  store?: boolean;
  handoff_execution?: "client" | "server";
  /** Completion arguments that will be used to generate assistant responses. Can be overridden at each message request. */
  completion_args?: CompletionArgs;
  guardrails?: (GuardrailConfig)[] | null;
  /** Custom metadata for the conversation. */
  metadata?: MetadataDict | null;
  from_entry_id: string;
  /** Specific version of the agent to use when restarting. If not provided, uses the current version. */
  agent_version?: string | number | null;
};

export type CreateFileResponse = {
  /** The unique identifier of the file. */
  id: string;
  /** The object type, which is always "file". */
  object: string;
  /** The size of the file, in bytes. */
  bytes: number;
  /** The UNIX timestamp (in seconds) of the event. */
  created_at: number;
  /** The name of the uploaded file. */
  filename: string;
  /** The intended purpose of the uploaded file, currently supports fine-tuning (`fine-tune`), OCR (`ocr`), Audio/Transcription (`audio`) and batch inference (`batch`). */
  purpose: FilePurpose;
  sample_type: SampleType;
  num_lines?: number | null;
  mimetype?: string | null;
  source: Source;
  signature?: string | null;
  expires_at?: number | null;
  visibility?: FileVisibility | null;
};

export type ListFilesResponse = {
  data: (FileSchema)[];
  object: string;
  total?: number | null;
};

export type GetFileResponse = {
  /** The unique identifier of the file. */
  id: string;
  /** The object type, which is always "file". */
  object: string;
  /** The size of the file, in bytes. */
  bytes: number;
  /** The UNIX timestamp (in seconds) of the event. */
  created_at: number;
  /** The name of the uploaded file. */
  filename: string;
  /** The intended purpose of the uploaded file, currently supports fine-tuning (`fine-tune`), OCR (`ocr`), Audio/Transcription (`audio`) and batch inference (`batch`). */
  purpose: FilePurpose;
  sample_type: SampleType;
  num_lines?: number | null;
  mimetype?: string | null;
  source: Source;
  signature?: string | null;
  expires_at?: number | null;
  visibility?: FileVisibility | null;
  deleted: boolean;
};

export type DeleteFileResponse = {
  /** The ID of the deleted file. */
  id: string;
  /** The object type that was deleted */
  object: string;
  /** The deletion status. */
  deleted: boolean;
};

export type GetSignedUrlResponse = {
  url: string;
};

export type BatchJob = {
  id: string;
  object?: string;
  input_files: (string)[];
  metadata?: { [key: string]: unknown } | null;
  endpoint: string;
  model?: string | null;
  agent_id?: string | null;
  output_file?: string | null;
  error_file?: string | null;
  errors: (BatchError)[];
  outputs?: ({ [key: string]: unknown })[] | null;
  status: BatchJobStatus;
  created_at: number;
  total_requests: number;
  completed_requests: number;
  succeeded_requests: number;
  failed_requests: number;
  started_at?: number | null;
  completed_at?: number | null;
};

export type ListBatchJobsResponse = {
  data?: (BatchJob)[];
  object?: string;
  total: number;
};

export type CreateBatchJobRequest = {
  /** A list of `.jsonl` files for batch inference. Each line must be a JSON object with a `body` field containing the request payload: ```json {"custom_id": "0", "body": {"max_tokens": 100, "messages": [{"role": "user", "content": "What is the best French cheese?"}]}} {"custom_id": "1", "body": {"max_tokens": 100, "messages": [{"role": "user", "content": "What is the best French wine?"}]}} ``` */
  input_files?: (string)[] | null;
  requests?: (BatchRequest)[] | null;
  /** The endpoint to be used for batch inference. */
  endpoint: ApiEndpoint;
  /** The model to be used for batch inference. */
  model?: string | null;
  /** In case you want to use a specific agent from the **deprecated** agents api for batch inference, you can specify the agent ID here. */
  agent_id?: string | null;
  /** The metadata of your choice to be associated with the batch inference job. */
  metadata?: { [key: string]: string | undefined } | null;
  /** The timeout in hours for the batch inference job. */
  timeout_hours?: number;
};

export type DeleteBatchJobResponse = {
  id: string;
  object?: string;
  deleted?: boolean;
};

export type Document = {
  id: string;
  library_id: string;
  hash: string | null;
  mime_type: string | null;
  extension: string | null;
  size: number | null;
  name: string;
  summary?: string | null;
  created_at: string;
  last_processed_at?: string | null;
  number_of_pages?: number | null;
  /** Processing status of the document.  */
  process_status: ProcessStatus;
  /** Why processing failed, when the cause is outside the document. Set only when `process_status` is `error`. */
  process_error_code?: DocumentProcessErrorCode | null;
  uploaded_by_id: string | null;
  uploaded_by_type: string;
  tokens_processing_main_content?: number | null;
  tokens_processing_summary?: number | null;
  url?: string | null;
  attributes?: { [key: string]: unknown } | null;
  /** If set, the document will be automatically deleted after this date. */
  expires_at?: string | null;
  processing_status: string;
  tokens_processing_total: number;
};

export type UpdateDocumentRequest = {
  name?: string;
  attributes?: { [key: string]: boolean | string | number | number | string | (string)[] | (number)[] | (number)[] | (boolean)[] | undefined } | null;
  /** If set, the document will be automatically deleted after this date. */
  expires_at?: string | null;
};

export type CreateLibraryRequest = {
  name: string;
  description?: string | null;
  /** The size of the chunks (in characters) to split document text into. Must be between 256 and 32768. */
  chunk_size?: number | null;
  /** Determines who owns the created library. 'User' creates a private library accessible only to its owner. 'Workspace' creates a library shared with the workspace. Defaults to 'Workspace' for API key sessions. Only API keys with the 'Private and shared connectors' connector access scope can create private, user-owned libraries. */
  owner_type?: "User" | "Workspace" | null;
};

export type UpdateLibraryRequest = {
  name?: string;
  description?: string | null;
};

export type Library = {
  id: string;
  name: string;
  created_at: string;
  updated_at: string;
  owner_id: string | null;
  owner_type: string;
  total_size: number;
  nb_documents: number;
  chunk_size: number | null;
  emoji?: string | null;
  description?: string | null;
  generated_description?: string | null;
  explicit_user_members_count?: number | null;
  explicit_workspace_members_count?: number | null;
  org_sharing_role?: string | null;
  /** Generated Name */
  generated_name?: string | null;
};

export type ListDocumentsResponse = {
  pagination: PaginationInfo;
  data: (Document)[];
};

export type ListLibrariesResponse = {
  /** Deprecated: offset pagination metadata. Only returned for requests using the deprecated `page` parameter; omitted when `page_token` is used. Use `next_page_token` instead — this field will be removed once offset paging is retired. */
  pagination?: PaginationInfo | null;
  data: (Library)[];
  /** Opaque continuation token for the next page. Pass it back as `page_token` to fetch the next page. Null when there are no more results. Prefer this over the deprecated offset `page` parameter. */
  next_page_token?: string | null;
};

export type ProcessingStatus = {
  document_id: string;
  /** Processing status of the document. */
  process_status: ProcessStatus;
  /** Why processing failed, when the cause is outside the document. Set only when `process_status` is `error`. */
  process_error_code?: DocumentProcessErrorCode | null;
  processing_status: string;
};
