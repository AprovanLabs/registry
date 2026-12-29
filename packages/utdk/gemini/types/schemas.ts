/** A predicted server-side `ToolCall` returned from the model. This message contains information about a tool that the model wants to invoke. The client is NOT expected to execute this `ToolCall`. Instead, the client should pass this `ToolCall` back to the API in a subsequent turn within a `Content` message, along with the corresponding `ToolResponse`. */
export type ToolCall = {
  /** Required. The type of tool that was called. */
  toolType: V1MainToolType;
  /** Optional. The tool call arguments. Example: {"arg1" : "value1", "arg2" : "value2" , ...} */
  args?: { [key: string]: unknown };
  /** Optional. Unique identifier of the tool call. The server returns the tool response with the matching `id`. */
  id?: string;
  /** Optional. The name of the tool that was called. */
  toolName?: string;
};

/** Batch request to get embeddings from the model for a list of prompts. */
export type BatchEmbedContentsRequest = {
  /** Required. Embed requests for the batch. The model in each of these requests must match the model specified `BatchEmbedContentsRequest.model`. */
  requests: (EmbedContentRequest)[];
};

/** A resource representing a batch of `GenerateContent` requests. */
export type GenerateContentBatch = {
  /** Output only. Identifier. Resource name of the batch.  Format: `batches/{batch_id}`. */
  name?: string;
  /** Required. The name of the `Model` to use for generating the completion.  Format: `models/{model}`. */
  model: string;
  /** Output only. The time at which the batch was last updated. */
  updateTime?: string;
  /** Required. The user-defined name of this batch. */
  displayName: string;
  /** Output only. The time at which the batch was created. */
  createTime?: string;
  /** Output only. The time at which the batch processing completed. */
  endTime?: string;
  /** Optional. The priority of the batch. Batches with a higher priority value will be processed before batches with a lower priority value. Negative values are allowed. Default is 0. */
  priority?: string;
  /** Output only. The state of the batch. */
  state?: BatchState;
  /** Required. Input configuration of the instances on which batch processing are performed. */
  inputConfig: InputConfig;
  /** Output only. The output of the batch request. */
  output?: GenerateContentBatchOutput;
  /** Output only. Stats about the batch. */
  batchStats?: BatchStats;
};

/** Provides hints to the model about possible languages present in the audio. */
export type LanguageHints = {
  /** Required. BCP-47 language codes. */
  languageCodes: (string)[];
};

/** Identifier for the source contributing to this attribution. */
export type AttributionSourceId = {
  /** Identifier for a `Chunk` fetched via Semantic Retriever. */
  semanticRetrieverChunk?: SemanticRetrieverChunk;
  /** Identifier for an inline passage. */
  groundingPassage?: GroundingPassageId;
};

/** The request to be processed in the batch. */
export type InlinedRequest = {
  /** Optional. The metadata to be associated with the request. */
  metadata?: { [key: string]: unknown };
  /** Required. The request to be processed in the batch. */
  request: GenerateContentRequest;
};

/** The response to an `EmbedContentRequest`. */
export type EmbedContentResponse = {
  /** Output only. The embedding generated from the input content. */
  embedding?: ContentEmbedding;
  /** Output only. The usage metadata for the request. */
  usageMetadata?: EmbeddingUsageMetadata;
};

/** A citation to a source for a portion of a specific response. */
export type CitationSource = {
  /** Optional. Start of segment of the response that is attributed to this source.  Index indicates the start of the segment, measured in bytes. */
  startIndex?: number;
  /** Optional. URI that is attributed as a source for a portion of the text. */
  uri?: string;
  /** Optional. License for the GitHub project that is attributed as a source for segment.  License info is required for code citations. */
  license?: string;
  /** Optional. End of the attributed segment, exclusive. */
  endIndex?: number;
};

/** Raw media bytes for function response.  Text should not be sent as raw bytes, use the 'FunctionResponse.response' field. */
export type FunctionResponseBlob = {
  /** The IANA standard MIME type of the source data. Examples:   - image/png   - image/jpeg If an unsupported MIME type is provided, an error will be returned. For a complete list of supported types, see [Supported file formats](https://aistudio.google.com/docs/file-input-methods#supported-content-types). */
  mimeType?: string;
  /** Raw bytes for media formats. */
  data?: string;
  /** Optional. Display name of the blob. Used to provide a label or filename to distinguish blobs, and to reference the blob from `FunctionResponse.response` (for example, via `{"$ref": "DISPLAY_NAME"}`). */
  displayName?: string;
};

/** Configuration for specifying function calling behavior. */
export type FunctionCallingConfig = {
  /** Optional. Specifies the mode in which function calling should execute. If unspecified, the default value will be set to AUTO. */
  mode?: "MODE_UNSPECIFIED" | "AUTO" | "ANY" | "NONE" | "VALIDATED";
  /** Optional. A set of function names that, when provided, limits the functions the model will call.  This should only be set when the Mode is ANY or VALIDATED. Function names should match [FunctionDeclaration.name]. When set, model will predict a function call from only allowed function names. */
  allowedFunctionNames?: (string)[];
};

/** The Tool configuration containing parameters for specifying `Tool` use in the request. */
export type ToolConfig = {
  /** Optional. Retrieval config. */
  retrievalConfig?: RetrievalConfig;
  /** Optional. Function calling config. */
  functionCallingConfig?: FunctionCallingConfig;
  /** Optional. If true, the API response will include the server-side tool calls and responses within the `Content` message. This allows clients to observe the server's tool interactions. */
  includeServerSideToolInvocations?: boolean;
};

/** Config for thinking features. */
export type ThinkingConfig = {
  /** Indicates whether to include thoughts in the response. If true, thoughts are returned only when available. */
  includeThoughts?: boolean;
  /** Optional. Controls the maximum depth of the model's internal reasoning process before it produces a response. The default value is model-dependent. Refer to the [Thinking levels guide](https://aistudio.google.com/docs/thinking#thinking-levels) for more details. Recommended for Gemini 3 or later models. Use with earlier models results in an error. */
  thinkingLevel?: "THINKING_LEVEL_UNSPECIFIED" | "MINIMAL" | "LOW" | "MEDIUM" | "HIGH" | "XHIGH";
  /** The number of thoughts tokens that the model should generate. */
  thinkingBudget?: number;
};

/** Metadata on the usage of the cached content. */
export type CachedContentUsageMetadata = {
  /** Total number of tokens that the cached content consumes. */
  totalTokenCount?: number;
};

/** A resource representing a batch of `EmbedContent` requests. */
export type EmbedContentBatch = {
  /** Output only. The state of the batch. */
  state?: BatchState;
  /** Output only. The time at which the batch processing completed. */
  endTime?: string;
  /** Output only. Identifier. Resource name of the batch.  Format: `batches/{batch_id}`. */
  name?: string;
  /** Required. The user-defined name of this batch. */
  displayName: string;
  /** Output only. Stats about the batch. */
  batchStats?: EmbedContentBatchStats;
  /** Output only. The output of the batch request. */
  output?: EmbedContentBatchOutput;
  /** Required. Input configuration of the instances on which batch processing are performed. */
  inputConfig: InputEmbedContentConfig;
  /** Output only. The time at which the batch was created. */
  createTime?: string;
  /** Optional. The priority of the batch. Batches with a higher priority value will be processed before batches with a lower priority value. Negative values are allowed. Default is 0. */
  priority?: string;
  /** Required. The name of the `Model` to use for generating the completion.  Format: `models/{model}`. */
  model: string;
  /** Output only. The time at which the batch was last updated. */
  updateTime?: string;
};

/** Request for an `AsyncBatchEmbedContent` operation. */
export type AsyncBatchEmbedContentRequest = {
  /** Required. The batch to create. */
  batch: EmbedContentBatch;
};

/** Result of executing the `ExecutableCode`.  Generated only when the `CodeExecution` tool is used. */
export type CodeExecutionResult = {
  /** Required. Outcome of the code execution. */
  outcome: "OUTCOME_UNSPECIFIED" | "OUTCOME_OK" | "OUTCOME_FAILED" | "OUTCOME_DEADLINE_EXCEEDED";
  /** Optional. Contains stdout when code execution is successful, stderr or other description otherwise. */
  output?: string;
  /** Optional. The identifier of the `ExecutableCode` part this result is for. Only populated if the corresponding `ExecutableCode` has an id. */
  id?: string;
};

/** The output from a server-side `ToolCall` execution. This message contains the results of a tool invocation that was initiated by a `ToolCall` from the model. The client should pass this `ToolResponse` back to the API in a subsequent turn within a `Content` message, along with the corresponding `ToolCall`. */
export type ToolResponse = {
  /** Required. The type of tool that was called, matching the `tool_type` in the corresponding `ToolCall`. */
  toolType: V1MainToolType;
  /** Optional. The identifier of the tool call this response is for. */
  id?: string;
  /** Optional. The tool response. */
  response?: { [key: string]: unknown };
};

/** The responses to the requests in the batch. */
export type InlinedEmbedContentResponses = {
  /** Output only. The responses to the requests in the batch. */
  inlinedResponses?: (InlinedEmbedContentResponse)[];
};

/** The configuration for a single speaker in a multi speaker setup. */
export type SpeakerVoiceConfig = {
  /** Required. The name of the speaker to use. Should be the same as in the prompt. */
  speaker: string;
  /** Required. The configuration for the voice to use. */
  voiceConfig: VoiceConfig;
};

/** Configures the input to the batch request. */
export type InputEmbedContentConfig = {
  /** The name of the `File` containing the input requests. */
  fileName?: string;
  /** The requests to be processed in the batch. */
  requests?: InlinedEmbedContentRequests;
};

/** Represents token counting info for a single modality. */
export type ModalityTokenCount = {
  /** The modality associated with this token count. */
  modality?: GenerativeLanguageModality;
  /** Number of tokens. */
  tokenCount?: number;
};

/** A `GroundingChunk` represents a segment of supporting evidence that grounds the model's response. It can be a chunk from the web, a retrieved context from a file, or information from Google Maps. */
export type GroundingChunk = {
  /** Optional. Grounding chunk from image search. */
  image?: Image;
  /** Grounding chunk from the web. */
  web?: Web;
  /** Optional. Grounding chunk from Google Maps. */
  maps?: Maps;
  /** Optional. Grounding chunk from context retrieved by the file search tool. */
  retrievedContext?: RetrievedContext;
};

/** Identifier for a part within a `GroundingPassage`. */
export type GroundingPassageId = {
  /** Output only. Index of the part within the `GenerateAnswerRequest`'s `GroundingPassage.content`. */
  partIndex?: number;
  /** Output only. ID of the passage matching the `GenerateAnswerRequest`'s `GroundingPassage.id`. */
  passageId?: string;
};

/** A `FileSearchStore` is a collection of `Document`s. */
export type FileSearchStore = {
  /** Output only. The size of raw bytes ingested into the `FileSearchStore`. This is the total size of all the documents in the `FileSearchStore`. */
  sizeBytes?: string;
  /** Output only. The number of documents in the `FileSearchStore` that are active and ready for retrieval. */
  activeDocumentsCount?: string;
  /** Output only. Immutable. Identifier. The `FileSearchStore` resource name. It is an ID (name excluding the "fileSearchStores/" prefix) that can contain up to 40 characters that are lowercase alphanumeric or dashes (-). It is output only. The unique name will be derived from `display_name` along with a 12 character random suffix. Example: `fileSearchStores/my-awesome-file-search-store-123a456b789c` If `display_name` is not provided, the name will be randomly generated. */
  name?: string;
  /** Optional. The embedding model to use for the `FileSearchStore`. The model's resource name. This serves as an ID for the Model to use. Format: `models/{model}`. If not specified, the default embedding model will be used. */
  embeddingModel?: string;
  /** Output only. The number of documents in the `FileSearchStore` that are being processed. */
  pendingDocumentsCount?: string;
  /** Optional. The human-readable display name for the `FileSearchStore`. The display name must be no more than 512 characters in length, including spaces. Example: "Docs on Semantic Retriever" */
  displayName?: string;
  /** Output only. The Timestamp of when the `FileSearchStore` was created. */
  createTime?: string;
  /** Output only. The number of documents in the `FileSearchStore` that have failed processing. */
  failedDocumentsCount?: string;
  /** Output only. The Timestamp of when the `FileSearchStore` was last updated. */
  updateTime?: string;
};

export type ServiceTier = "unspecified" | "standard" | "flex" | "priority";

/** Represents a time interval, encoded as a Timestamp start (inclusive) and a Timestamp end (exclusive).  The start must be less than or equal to the end. When the start equals the end, the interval is empty (matches no time). When both start and end are unspecified, the interval matches any time. */
export type Interval = {
  /** Optional. Exclusive end of the interval.  If specified, a Timestamp matching this interval will have to be before the end. */
  endTime?: string;
  /** Optional. Inclusive start of the interval.  If specified, a Timestamp matching this interval will have to be the same or after the start. */
  startTime?: string;
};

/** Metadata on the usage of the embedding request. */
export type EmbeddingUsageMetadata = {
  /** Output only. Number of tokens in the prompt. */
  promptTokenCount?: number;
  /** Output only. List of modalities that were processed in the request input. */
  promptTokenDetails?: (ModalityTokenCount)[];
};

/** URI based data. */
export type FileData = {
  /** Optional. Specifies the name used to refer to this file to the model (e.g. "my_file.pdf"). Used as the file reference identifier when `verbalization_mode` is set to `REFERENCE_ONLY`. */
  displayName?: string;
  /** Required. URI. */
  fileUri: string;
  /** Optional. The IANA standard MIME type of the source data. */
  mimeType?: string;
};

/** Logprobs Result */
export type LogprobsResult = {
  /** Length = total number of decoding steps. */
  topCandidates?: (TopCandidates)[];
  /** Sum of log probabilities for all tokens. */
  logProbabilitySum?: number;
  /** Length = total number of decoding steps. The chosen candidates may or may not be in top_candidates. */
  chosenCandidates?: (LogprobsResultCandidate)[];
};

/** Segment of the content. */
export type GoogleAiGenerativelanguageV1BetaSegment = {
  /** End index in the given Part, measured in bytes. Offset from the start of the Part, exclusive, starting at zero. */
  endIndex?: number;
  /** The text corresponding to the segment from the response. */
  text?: string;
  /** The index of a Part object within its parent Content object. */
  partIndex?: number;
  /** Start index in the given Part, measured in bytes. Offset from the start of the Part, inclusive, starting at zero. */
  startIndex?: number;
};

/** Grounding support. */
export type GoogleAiGenerativelanguageV1BetaGroundingSupport = {
  /** Optional. A list of indices (into 'grounding_chunk' in `response.candidate.grounding_metadata`) specifying the citations associated with the claim. For instance [1,3,4] means that grounding_chunk[1], grounding_chunk[3], grounding_chunk[4] are the retrieved content attributed to the claim. If the response is streaming, the grounding_chunk_indices refer to the indices across all responses. It is the client's responsibility to accumulate the grounding chunks from all responses (while maintaining the same order). */
  groundingChunkIndices?: (number)[];
  /** Optional. Confidence score of the support references. Ranges from 0 to 1. 1 is the most confident. This list must have the same size as the grounding_chunk_indices. */
  confidenceScores?: (number)[];
  /** Segment of the content this support belongs to. */
  segment?: GoogleAiGenerativelanguageV1BetaSegment;
  /** Output only. Indices into the `parts` field of the candidate's content. These indices specify which rendered parts are associated with this support source. */
  renderedParts?: (number)[];
};

/** The status of the underlying model. This is used to indicate the stage of the underlying model and the retirement time if applicable. */
export type ModelStatus = {
  /** A message explaining the model status. */
  message?: string;
  /** The time at which the model will be retired. */
  retirementTime?: string;
  /** The stage of the underlying model. */
  modelStage?: ModelStage;
};

/** Chunk from context retrieved by the file search tool. */
export type RetrievedContext = {
  /** Optional. Text of the chunk. */
  text?: string;
  /** Optional. User-provided metadata about the retrieved context. */
  customMetadata?: (GroundingChunkCustomMetadata)[];
  /** Optional. Title of the document. */
  title?: string;
  /** Optional. Name of the `FileSearchStore` containing the document. Example: `fileSearchStores/123` */
  fileSearchStore?: string;
  /** Optional. URI reference of the semantic retrieval document. */
  uri?: string;
  /** Optional. Page number of the retrieved context, if applicable. */
  pageNumber?: number;
  /** Optional. The media blob resource name for multimodal file search results. Format: fileSearchStores/{file_search_store_id}/media/{blob_id} */
  mediaId?: string;
};

/** Request message for [PredictionService.PredictLongRunning]. */
export type PredictLongRunningRequest = {
  /** Required. The instances that are the input to the prediction call. */
  instances: (unknown)[];
  /** Optional. The parameters that govern the prediction call. */
  parameters?: unknown;
  /** Optional. Labels with user-defined metadata for the request.  Optional. Labels must follow standard unified Cloud label requirements: - Label keys must start with a letter. - Label keys and values can be no longer than 63 characters (Unicode   codepoints) and can only contain lowercase letters, numeric characters,   underscores, and dashes. - International characters are allowed.  Usage: -  Safety identifiers from aggregators: Use the key `safety_identifier`    (e.g. `{"safety_identifier": "user_session_123"}`) */
  labels?: { [key: string]: string | undefined };
};

/** Counts the number of tokens in the `prompt` sent to a model.  Models may tokenize text differently, so each model may return a different `token_count`. */
export type CountTokensRequest = {
  /** Optional. The input given to the model as a prompt. This field is ignored when `generate_content_request` is set. */
  contents?: (Content)[];
  /** Optional. The overall input given to the `Model`. This includes the prompt as well as other model steering information like [system instructions](https://aistudio.google.com/docs/text-generation#system-instructions), and/or function declarations for [function calling](https://aistudio.google.com/docs/function-calling). `Model`s/`Content`s and `generate_content_request`s are mutually exclusive. You can either send `Model` + `Content`s or a `generate_content_request`, but never both. */
  generateContentRequest?: GenerateContentRequest;
};

/** Configuration options for model generation and outputs. Not all parameters are configurable for every model. */
export type GenerationConfig = {
  /** Optional. Config for thinking features. An error will be returned if this field is set for models that don't support thinking. */
  thinkingConfig?: ThinkingConfig;
  /** Optional. Config for audio transcription (speech recognition). */
  audioTranscriptionConfig?: AudioTranscriptionConfig;
  /** Optional. Output schema of the generated candidate text. Schemas must be a subset of the [OpenAPI schema](https://spec.openapis.org/oas/v3.0.3#schema) and can be objects, primitives or arrays.  If set, a compatible `response_mime_type` must also be set. Compatible MIME types: `application/json`: Schema for JSON response. Refer to the [JSON text generation guide](https://aistudio.google.com/docs/structured-output) for more details.  Deprecated. Use `response_format` instead. */
  responseSchema?: Schema;
  /** Optional. Config for real-time speech-to-speech translation.  Supported only by the Live API (`BidiGenerateContent` / `BidiGenerateContentConstrained` over WebSockets) with Live Translate models such as `gemini-4-live-translate`. Not supported by unary `generateContent`, `streamGenerateContent`, or the Batch API. */
  translationConfig?: TranslationConfig;
  /** Optional. An internal detail. Use `responseJsonSchema` rather than this field. */
  responseJsonSchema?: unknown;
  /** Optional. If enabled, the model will detect emotions and adapt its responses accordingly. */
  enableAffectiveDialog?: boolean;
  /** Optional. The speech generation config. */
  speechConfig?: SpeechConfig;
  /** Optional. The maximum number of tokens to include in a response candidate.  Note: The default value varies by model, see the `Model.output_token_limit` attribute of the `Model` returned from the `getModel` function. */
  maxOutputTokens?: number;
  /** Optional. Presence penalty applied to the next token's logprobs if the token has already been seen in the response.  This penalty is binary on/off and not dependant on the number of times the token is used (after the first). Use frequency_penalty for a penalty that increases with each use.  A positive penalty will discourage the use of tokens that have already been used in the response, increasing the vocabulary.  A negative penalty will encourage the use of tokens that have already been used in the response, decreasing the vocabulary. */
  presencePenalty?: number;
  /** Optional. Only valid if response_logprobs=True. This sets the number of top logprobs, including the chosen candidate, to return at each decoding step in the Candidate.logprobs_result. The number must be in the range of [0, 20]. */
  logprobs?: number;
  /** Optional. Controls the randomness of the output.  Note: The default value varies by model, see the `Model.temperature` attribute of the `Model` returned from the `getModel` function.  Values can range from [0.0, 2.0].  This field is no longer supported and is silently ignored on Gemini 3.6 Flash and newer models. */
  temperature?: number;
  /** Optional. The requested modalities of the response. Represents the set of modalities that the model can return, and should be expected in the response. This is an exact match to the modalities of the response.  A model may have multiple combinations of supported modalities. If the requested modalities do not match any of the supported combinations, an error will be returned.  An empty list is equivalent to requesting only text. */
  responseModalities?: ("MODALITY_UNSPECIFIED" | "TEXT" | "IMAGE" | "AUDIO")[];
  /** Optional. If true, export the logprobs results in response. */
  responseLogprobs?: boolean;
  /** Optional. The set of character sequences (up to 5) that will stop output generation. If specified, the API will stop at the first appearance of a `stop_sequence`. The stop sequence will not be included as part of the response. */
  stopSequences?: (string)[];
  /** Optional. Number of generated responses to return. If unset, this will default to 1. Please note that this doesn't work for previous generation models (Gemini 1.0 family) */
  candidateCount?: number;
  /** Optional. The maximum number of tokens to consider when sampling.  Gemini models use Top-p (nucleus) sampling or a combination of Top-k and nucleus sampling. Top-k sampling considers the set of `top_k` most probable tokens. Models running with nucleus sampling don't allow top_k setting.  Note: The default value varies by `Model` and is specified by the`Model.top_p` attribute returned from the `getModel` function. An empty `top_k` attribute indicates that the model doesn't apply top-k sampling and doesn't allow setting `top_k` on requests.  This field is no longer supported and is silently ignored on Gemini 3.6 Flash and newer models. */
  topK?: number;
  /** Optional. Output schema of the generated response. This is an alternative to `response_schema` that accepts [JSON Schema](https://json-schema.org/).  If set, `response_schema` must be omitted, but `response_mime_type` is required.  While the full JSON Schema may be sent, not all features are supported. Specifically, only the following properties are supported:  - `$id` - `$defs` - `$ref` - `$anchor` - `type` - `format` - `title` - `description` - `enum` (for strings and numbers) - `items` - `prefixItems` - `minItems` - `maxItems` - `minimum` - `maximum` - `anyOf` - `oneOf` (interpreted the same as `anyOf`) - `properties` - `additionalProperties` - `required`  The non-standard `propertyOrdering` property may also be set.  Cyclic references are unrolled to a limited degree and, as such, may only be used within non-required properties. (Nullable properties are not sufficient.) If `$ref` is set on a sub-schema, no other properties, except for than those starting as a `$`, may be set.  Deprecated. Use `response_format` instead. */
  _responseJsonSchema?: unknown;
  /** Optional. Frequency penalty applied to the next token's logprobs, multiplied by the number of times each token has been seen in the respponse so far.  A positive penalty will discourage the use of tokens that have already been used, proportional to the number of times the token has been used: The more a token is used, the more difficult it is for the model to use that token again increasing the vocabulary of responses.  Caution: A _negative_ penalty will encourage the model to reuse tokens proportional to the number of times the token has been used. Small negative values will reduce the vocabulary of a response. Larger negative values will cause the model to start repeating a common token  until it hits the max_output_tokens limit. */
  frequencyPenalty?: number;
  /** Optional. If specified, the media resolution specified will be used. */
  mediaResolution?: "MEDIA_RESOLUTION_UNSPECIFIED" | "MEDIA_RESOLUTION_LOW" | "MEDIA_RESOLUTION_MEDIUM" | "MEDIA_RESOLUTION_HIGH";
  /** Optional. Seed used in decoding. If not set, the request uses a randomly generated seed. */
  seed?: number;
  /** Optional. Enables enhanced civic answers. It may not be available for all models. */
  enableEnhancedCivicAnswers?: boolean;
  /** Optional. The maximum cumulative probability of tokens to consider when sampling.  The model uses combined Top-k and Top-p (nucleus) sampling.  Tokens are sorted based on their assigned probabilities so that only the most likely tokens are considered. Top-k sampling directly limits the maximum number of tokens to consider, while Nucleus sampling limits the number of tokens based on the cumulative probability.  Note: The default value varies by `Model` and is specified by the`Model.top_p` attribute returned from the `getModel` function. An empty `top_k` attribute indicates that the model doesn't apply top-k sampling and doesn't allow setting `top_k` on requests.  This field is no longer supported and is silently ignored on Gemini 3.6 Flash and newer models. */
  topP?: number;
  /** Optional. Configuration for the response output format. Allows specifying output configuration per modality (text, audio, image) in a flat structure. */
  responseFormat?: ResponseFormatConfig;
  /** Optional. MIME type of the generated candidate text. Supported MIME types are: `text/plain`: (default) Text output. `application/json`: JSON response in the response candidates. `text/x.enum`: ENUM as a string response in the response candidates. Refer to the [docs](https://aistudio.google.com/docs/file-input-methods#text-file-types) for a list of all supported text MIME types. */
  responseMimeType?: string;
  /** Optional. Config for image generation. An error will be returned if this field is set for models that don't support these config options. */
  imageConfig?: ImageConfig;
};

/** Metadata related to url context retrieval tool. */
export type UrlContextMetadata = {
  /** List of url context. */
  urlMetadata?: (UrlMetadata)[];
};

/** Content that has been preprocessed and can be used in subsequent request to GenerativeService.  Cached content can be only used with model it was created for. */
export type CachedContent = {
  /** Output only. Metadata on the usage of the cached content. */
  usageMetadata?: CachedContentUsageMetadata;
  /** Output only. Identifier. The resource name referring to the cached content. Format: `cachedContents/{id}` */
  name?: string;
  /** Required. Immutable. The name of the `Model` to use for cached content Format: `models/{model}` */
  model: string;
  /** Optional. Input only. Immutable. The content to cache. */
  contents?: (Content)[];
  /** Optional. Input only. Immutable. Developer set system instruction. Currently text only. */
  systemInstruction?: Content;
  /** Optional. Input only. Immutable. A list of `Tools` the model may use to generate the next response */
  tools?: (Tool)[];
  /** Timestamp in UTC of when this resource is considered expired. This is *always* provided on output, regardless of what was sent on input. */
  expireTime?: string;
  /** Optional. Input only. Immutable. Tool config. This config is shared for all tools. */
  toolConfig?: ToolConfig;
  /** Optional. Immutable. The user-generated meaningful display name of the cached content. Maximum 128 Unicode characters. */
  displayName?: string;
  /** Input only. New TTL for this resource, input only. */
  ttl?: string;
  /** Output only. Creation time of the cache entry. */
  createTime?: string;
  /** Output only. When the cache entry was last updated in UTC time. */
  updateTime?: string;
};

/** A set of the feedback metadata the prompt specified in `GenerateContentRequest.content`. */
export type PromptFeedback = {
  /** Optional. If set, the prompt was blocked and no candidates are returned. Rephrase the prompt. */
  blockReason?: "BLOCK_REASON_UNSPECIFIED" | "SAFETY" | "OTHER" | "BLOCKLIST" | "PROHIBITED_CONTENT" | "IMAGE_SAFETY";
  /** Ratings for safety of the prompt. There is at most one rating per category. */
  safetyRatings?: (SafetyRating)[];
};

/** The requests to be processed in the batch if provided as part of the batch creation request. */
export type InlinedRequests = {
  /** Required. The requests to be processed in the batch. */
  requests: (InlinedRequest)[];
};

export type TaskType = "TASK_TYPE_UNSPECIFIED" | "RETRIEVAL_QUERY" | "RETRIEVAL_DOCUMENT" | "SEMANTIC_SIMILARITY" | "CLASSIFICATION" | "CLUSTERING" | "QUESTION_ANSWERING" | "FACT_VERIFICATION" | "CODE_RETRIEVAL_QUERY";

/** Request for `ImportFile` to import a File API file with a `FileSearchStore`. */
export type ImportFileRequest = {
  /** Custom metadata to be associated with the file. */
  customMetadata?: (CustomMetadata)[];
  /** Optional. Config for telling the service how to chunk the file. If not provided, the service will use default parameters. */
  chunkingConfig?: ChunkingConfig;
  /** Required. The name of the `File` to import. Example: `files/abc-123` */
  fileName: string;
};

/** Chunk from the web. */
export type Web = {
  /** Output only. Title of the chunk. */
  title?: string;
  /** Output only. URI reference of the chunk. */
  uri?: string;
};

/** Information about a single recognized word. */
export type WordInfo = {
  /** Optional. Start offset in time of the word relative to the start of the audio. */
  startOffset?: string;
  /** Required. Transcript of the word. */
  word: string;
  /** Optional. End offset in time of the word relative to the start of the audio. */
  endOffset?: string;
};

/** Computer Use tool type. */
export type ComputerUse = {
  /** Optional. Whether enable the prompt injection detection check on computer-use request. */
  enablePromptInjectionDetection?: boolean;
  /** Optional. By default, predefined functions are included in the final model call. Some of them can be explicitly excluded from being automatically included. This can serve two purposes: 1. Using a more restricted / different action space. 2. Improving the definitions / instructions of predefined functions. */
  excludedPredefinedFunctions?: (string)[];
  /** Required. The environment being operated. */
  environment: "ENVIRONMENT_UNSPECIFIED" | "ENVIRONMENT_BROWSER" | "ENVIRONMENT_MOBILE" | "ENVIRONMENT_DESKTOP";
  /** Optional. Disabled safety policies for computer use. */
  disabledSafetyPolicies?: ("SAFETY_POLICY_UNSPECIFIED" | "FINANCIAL_TRANSACTIONS" | "SENSITIVE_DATA_MODIFICATION" | "COMMUNICATION_TOOL" | "ACCOUNT_CREATION" | "DATA_MODIFICATION" | "USER_CONSENT_MANAGEMENT" | "LEGAL_TERMS_AND_AGREEMENTS")[];
};

/** A response candidate generated from the model. */
export type Candidate = {
  /** List of ratings for the safety of a response candidate.  There is at most one rating per category. */
  safetyRatings?: (SafetyRating)[];
  /** Output only. Metadata related to url context retrieval tool. */
  urlContextMetadata?: UrlContextMetadata;
  /** Output only. Token count for this candidate. */
  tokenCount?: number;
  /** Output only. Generated content returned from the model. */
  content?: Content;
  /** Output only. Index of the candidate in the list of response candidates. */
  index?: number;
  /** Output only. Average log probability score of the candidate. */
  avgLogprobs?: number;
  /** Optional. Output only. The reason why the model stopped generating tokens.  If empty, the model has not stopped generating tokens. */
  finishReason?: "FINISH_REASON_UNSPECIFIED" | "STOP" | "MAX_TOKENS" | "SAFETY" | "RECITATION" | "LANGUAGE" | "OTHER" | "BLOCKLIST" | "PROHIBITED_CONTENT" | "SPII" | "MALFORMED_FUNCTION_CALL" | "IMAGE_SAFETY" | "IMAGE_PROHIBITED_CONTENT" | "IMAGE_OTHER" | "NO_IMAGE" | "IMAGE_RECITATION" | "UNEXPECTED_TOOL_CALL" | "TOO_MANY_TOOL_CALLS" | "MISSING_THOUGHT_SIGNATURE" | "MALFORMED_RESPONSE" | "ESCALATION" | "PUP_LIMITED_DISABLED" | "CONTINUATION";
  /** Optional. Output only. Details the reason why the model stopped generating tokens. This is populated only when `finish_reason` is set. */
  finishMessage?: string;
  /** An optional opaque continuation token returned when `finish_reason` is `CONTINUATION`. Clients can pass this token in a subsequent `GenerateContentRequest` to continue generation. */
  continuationToken?: string;
  /** Output only. Citation information for model-generated candidate.  This field may be populated with recitation information for any text included in the `content`. These are passages that are "recited" from copyrighted material in the foundational LLM's training data. */
  citationMetadata?: CitationMetadata;
  /** Output only. Attribution information for sources that contributed to a grounded answer.  This field is populated for `GenerateAnswer` calls. */
  groundingAttributions?: (GroundingAttribution)[];
  /** Output only. Log-likelihood scores for the response tokens and top tokens */
  logprobsResult?: LogprobsResult;
  /** Output only. Grounding metadata for the candidate.  This field is populated for `GenerateContent` calls. */
  groundingMetadata?: GroundingMetadata;
};

/** The response to a single request in the batch. */
export type InlinedEmbedContentResponse = {
  /** Output only. The error encountered while processing the request. */
  error?: Status;
  /** Output only. The response to the request. */
  response?: EmbedContentResponse;
  /** Output only. The metadata associated with the request. */
  metadata?: { [key: string]: unknown };
};

export type ModelStage = "MODEL_STAGE_UNSPECIFIED" | "UNSTABLE_EXPERIMENTAL" | "EXPERIMENTAL" | "PREVIEW" | "STABLE" | "LEGACY" | "DEPRECATED" | "RETIRED";

/** Config for speech generation and transcription. */
export type SpeechConfig = {
  /** Optional. The IETF [BCP-47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language code that the user configured the app to use. Used for speech recognition and synthesis.  Valid values are: `de-DE`, `en-AU`, `en-GB`, `en-IN`, `en-US`, `es-US`, `fr-FR`, `hi-IN`, `pt-BR`, `ar-XA`, `es-ES`, `fr-CA`, `id-ID`, `it-IT`, `ja-JP`, `tr-TR`, `vi-VN`, `bn-IN`, `gu-IN`, `kn-IN`, `ml-IN`, `mr-IN`, `ta-IN`, `te-IN`, `nl-NL`, `ko-KR`, `cmn-CN`, `pl-PL`, `ru-RU`, and `th-TH`. */
  languageCode?: string;
  /** Optional. Controls text normalization before speech synthesis. */
  textNormalization?: "TEXT_NORMALIZATION_UNSPECIFIED" | "AUTO" | "ENABLED" | "DISABLED";
  /** The configuration in case of single-voice output. */
  voiceConfig?: VoiceConfig;
  /** Optional. The configuration for the multi-speaker setup. It is mutually exclusive with the voice_config field. */
  multiSpeakerVoiceConfig?: MultiSpeakerVoiceConfig;
};

/** The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details.  You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors). */
export type Status = {
  /** A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client. */
  message?: string;
  /** A list of messages that carry the error details.  There is a common set of message types for APIs to use. */
  details?: ({ [key: string]: unknown })[];
  /** The status code, which should be an enum value of google.rpc.Code. */
  code?: number;
};

/** Metadata describes the input audio content. Set this in `Part.audio_metadata` or `FunctionResponsePart.audio_metadata` when `inline_data` or `file_data` contains audio to configure static audio preprocessing. */
export type AudioMetadata = {
  /** Optional. The end offset of the audio, relative to the start of the audio stream. */
  endOffset?: string;
  /** Optional. The start offset of the audio, relative to the start of the audio stream. */
  startOffset?: string;
};

/** Encapsulates a snippet of a user review that answers a question about the features of a specific place in Google Maps. */
export type ReviewSnippet = {
  /** Title of the review. */
  title?: string;
  /** The ID of the review snippet. */
  reviewId?: string;
  /** A link that corresponds to the user review on Google Maps. */
  googleMapsUri?: string;
};

/** A datatype containing media that is part of a `FunctionResponse` message.  A `FunctionResponsePart` consists of data which has an associated datatype. A `FunctionResponsePart` can only contain one of the accepted types in `FunctionResponsePart.data`.  Media can be passed as raw bytes (`inline_data`) or by URI (`file_data`) with an IANA MIME type identifying the type and subtype of the media. */
export type FunctionResponsePart = {
  /** Optional. Document metadata. The metadata should only be specified while the document data is presented in inline_data or file_data. */
  documentMetadata?: DocumentMetadata;
  /** URI based data. */
  fileData?: FunctionResponseFileData;
  /** Optional. Spreadsheet metadata. The metadata should only be specified while the spreadsheet data is presented in inline_data or file_data. */
  spreadsheetMetadata?: SpreadsheetMetadata;
  /** Optional. Video metadata. The metadata should only be specified while the video data is presented in inline_data or file_data. */
  videoMetadata?: VideoMetadata;
  /** Optional. Media resolution for the input media. */
  mediaResolution?: V1MainMediaResolution;
  /** Optional. How the model processes this part's media for understanding. Only meaningful for video parts (`inline_data` or `file_data` with video mime). Non-video parts ignore this field. */
  mediaProcessing?: "MEDIA_PROCESSING_UNSPECIFIED" | "STATIC" | "AGENTIC" | "AUTO";
  /** Optional. Audio metadata. The metadata should only be specified while the audio data is presented in inline_data or file_data. */
  audioMetadata?: AudioMetadata;
  /** Inline media bytes. */
  inlineData?: FunctionResponseBlob;
};

/** The output of a batch request. This is returned in the `AsyncBatchEmbedContentResponse` or the `EmbedContentBatch.output` field. */
export type EmbedContentBatchOutput = {
  /** Output only. The file ID of the file containing the responses. The file will be a JSONL file with a single response per line. The responses will be `EmbedContentResponse` messages formatted as JSON. The responses will be written in the same order as the input requests. */
  responsesFile?: string;
  /** Output only. The responses to the requests in the batch. Returned when the batch was built using inlined requests. The responses will be in the same order as the input requests. */
  inlinedResponses?: InlinedEmbedContentResponses;
};

/** Tool to support URL context retrieval. */
export type UrlContext = { [key: string]: unknown };

/** A MCPServer is a server that can be called by the model to perform actions. It is a server that implements the MCP protocol. */
export type McpServer = {
  /** The name of the MCPServer. */
  name?: string;
  /** A transport that can stream HTTP requests and responses. */
  streamableHttpTransport?: StreamableHttpTransport;
};

/** Retrieval config. */
export type RetrievalConfig = {
  /** Optional. The language code of the user. Language code for content. Use language tags defined by [BCP47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt). */
  languageCode?: string;
  /** Optional. The location of the user. */
  latLng?: LatLng;
};

/** An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges. */
export type LatLng = {
  /** The longitude in degrees. It must be in the range [-180.0, +180.0]. */
  longitude?: number;
  /** The latitude in degrees. It must be in the range [-90.0, +90.0]. */
  latitude?: number;
};

/** The responses to the requests in the batch. */
export type InlinedResponses = {
  /** Output only. The responses to the requests in the batch. */
  inlinedResponses?: (InlinedResponse)[];
};

/** Configurations for the EmbedContent request. */
export type EmbedContentConfig = {
  /** Optional. The title for the text. */
  title?: string;
  /** Optional. Reduced dimension for the output embedding. If set, excessive values in the output embedding are truncated from the end. */
  outputDimensionality?: number;
  /** Optional. Whether to enable OCR for document content. */
  documentOcr?: boolean;
  /** Optional. The task type of the embedding. */
  taskType?: TaskType;
  /** Optional. Whether to extract audio from video content. */
  audioTrackExtraction?: boolean;
  /** Optional. Whether to silently truncate the input content if it's longer than the maximum sequence length. */
  autoTruncate?: boolean;
};

/** Stats about the batch. */
export type BatchStats = {
  /** Output only. The number of requests that are still pending processing. */
  pendingRequestCount?: string;
  /** Output only. The number of requests that were successfully processed. */
  successfulRequestCount?: string;
  /** Output only. The number of requests that failed to be processed. */
  failedRequestCount?: string;
  /** Output only. The number of requests in the batch. */
  requestCount?: string;
};

export type BatchState = "BATCH_STATE_UNSPECIFIED" | "BATCH_STATE_PENDING" | "BATCH_STATE_RUNNING" | "BATCH_STATE_SUCCEEDED" | "BATCH_STATE_FAILED" | "BATCH_STATE_CANCELLED" | "BATCH_STATE_EXPIRED";

export type Type = "TYPE_UNSPECIFIED" | "STRING" | "NUMBER" | "INTEGER" | "BOOLEAN" | "ARRAY" | "OBJECT" | "NULL";

/** The configuration for the prebuilt speaker to use. */
export type PrebuiltVoiceConfig = {
  /** Optional. The name of the preset voice to use. */
  voiceName?: string;
};

/** URI based data for function response. */
export type FunctionResponseFileData = {
  /** Optional. Display name of the file. Used to provide a label or filename to distinguish file data, and to reference the file from `FunctionResponse.response` (for example, via `{"$ref": "DISPLAY_NAME"}`). */
  displayName?: string;
  /** The IANA standard MIME type of the source data. If an unsupported MIME type is provided, an error will be returned. For a complete list of supported types, see [Multimodal function responses](https://aistudio.google.com/docs/function-calling#multimodal) and [Supported file formats](https://aistudio.google.com/docs/file-input-methods#supported-content-types). */
  mimeType?: string;
  /** Required. URI. */
  fileUri: string;
};

/** Config for real-time speech-to-speech translation.  Supported only by the Live API (`BidiGenerateContent` / `BidiGenerateContentConstrained` over WebSockets) with Live Translate models such as `gemini-4-live-translate`. Not supported by unary `generateContent`, `streamGenerateContent`, or the Batch API. */
export type TranslationConfig = {
  /** Required. The target language for translation. Supported values are BCP-47 language codes (e.g. "en", "es", "fr"). */
  targetLanguageCode: string;
  /** Optional. If true, the model will generate audio when the target language is spoken, essentially it will parrot the input. If false, we will not produce audio for the target language. */
  echoTargetLanguage?: boolean;
};

/** Response from the model supporting multiple candidate responses.  Safety ratings and content filtering are reported for both prompt in `GenerateContentResponse.prompt_feedback` and for each candidate in `finish_reason` and in `safety_ratings`. The API:  - Returns either all requested candidates or none of them  - Returns no candidates at all only if there was something wrong with the    prompt (check `prompt_feedback`)  - Reports feedback on each candidate in `finish_reason` and    `safety_ratings`. */
export type GenerateContentResponse = {
  /** Output only. response_id is used to identify each response. */
  responseId?: string;
  /** Returns the prompt's feedback related to the content filters. */
  promptFeedback?: PromptFeedback;
  /** Output only. Metadata on the generation requests' token usage. */
  usageMetadata?: UsageMetadata;
  /** Output only. The current model status of this model. */
  modelStatus?: ModelStatus;
  /** Candidate responses from the model. */
  candidates?: (Candidate)[];
  /** Output only. The model version used to generate the response. */
  modelVersion?: string;
};

/** Metadata related to retrieval in the grounding flow. */
export type RetrievalMetadata = {
  /** Optional. Score indicating how likely information from google search could help answer the prompt. The score is in the range [0, 1], where 0 is the least likely and 1 is the most likely. This score is only populated when google search grounding and dynamic retrieval is enabled. It will be compared to the threshold to determine whether to trigger google search. */
  googleSearchDynamicRetrievalScore?: number;
};

/** The output of a batch request. This is returned in the `BatchGenerateContentResponse` or the `GenerateContentBatch.output` field. */
export type GenerateContentBatchOutput = {
  /** Output only. The responses to the requests in the batch. Returned when the batch was built using inlined requests. The responses will be in the same order as the input requests. */
  inlinedResponses?: InlinedResponses;
  /** Output only. The file ID of the file containing the responses. The file will be a JSONL file with a single response per line. The responses will be `GenerateContentResponse` messages formatted as JSON. The responses will be written in the same order as the input requests. */
  responsesFile?: string;
};

/** Request to generate a completion from the model. */
export type GenerateContentRequest = {
  /** Optional. Tool configuration for any `Tool` specified in the request. Refer to the [Function calling guide](https://aistudio.google.com/docs/function-calling#function_calling_modes) for a usage example. */
  toolConfig?: ToolConfig;
  /** Optional. A list of unique `SafetySetting` instances for blocking unsafe content.  This will be enforced on the `GenerateContentRequest.contents` and `GenerateContentResponse.candidates`. There should not be more than one setting for each `SafetyCategory` type. The API will block any contents and responses that fail to meet the thresholds set by these settings. This list overrides the default settings for each `SafetyCategory` specified in the safety_settings. If there is no `SafetySetting` for a given `SafetyCategory` provided in the list, the API will use the default safety setting for that category. Harm categories HARM_CATEGORY_HATE_SPEECH, HARM_CATEGORY_SEXUALLY_EXPLICIT, HARM_CATEGORY_DANGEROUS_CONTENT, HARM_CATEGORY_HARASSMENT, HARM_CATEGORY_CIVIC_INTEGRITY, HARM_CATEGORY_JAILBREAK are supported. Refer to the [guide](https://aistudio.google.com/docs/safety-settings) for detailed information on available safety settings. Also refer to the [Safety guidance](https://aistudio.google.com/docs/safety-guidance) to learn how to incorporate safety considerations in your AI applications. */
  safetySettings?: (SafetySetting)[];
  /** Optional. The name of the content [cached](https://aistudio.google.com/docs/caching) to use as context to serve the prediction. Format: `cachedContents/{cachedContent}` */
  cachedContent?: string;
  /** Optional. Configuration options for model generation and outputs. */
  generationConfig?: GenerationConfig;
  /** Optional. Labels with user-defined metadata for the request.  Optional. Labels must follow standard unified Cloud label requirements: - Label keys must start with a letter. - Label keys and values can be no longer than 63 characters (Unicode   codepoints) and can only contain lowercase letters, numeric characters,   underscores, and dashes. - International characters are allowed.  Usage: -  Safety identifiers from aggregators: Use the key `safety_identifier`    (e.g. `{"safety_identifier": "user_session_123"}`) */
  labels?: { [key: string]: string | undefined };
  /** Optional. Configures the logging behavior for a given request. If set, it takes precedence over the project-level logging config. */
  store?: boolean;
  /** Required. The name of the `Model` to use for generating the completion.  Format: `models/{model}`. */
  model: string;
  /** Optional. Developer set [system instruction(s)](https://aistudio.google.com/docs/text-generation#system-instructions). Currently, text only. */
  systemInstruction?: Content;
  /** Optional. A list of `Tools` the `Model` may use to generate the next response.  A `Tool` is a piece of code that enables the system to interact with external systems to perform an action, or set of actions, outside of knowledge and scope of the `Model`. Supported `Tool`s are `Function` and `code_execution`. Refer to the [Function calling](https://aistudio.google.com/docs/function-calling) and the [Code execution](https://aistudio.google.com/docs/code-execution) guides to learn more. */
  tools?: (Tool)[];
  /** Optional. The service tier of the request. */
  serviceTier?: ServiceTier;
  /** Optional. Request-level prefix caching controls. When omitted, the project or platform default applies. Cannot be combined with `cached_content` unless `mode` is `OFF` (returns `INVALID_ARGUMENT`). */
  cacheControl?: RequestCacheControl;
  /** Optional. An opaque continuation token used to resume generation from a previous `GenerateContent` or `StreamGenerateContent` response that stopped with `finish_reason` set to `CONTINUATION`. Note that `contents` is mandatory and must identically replicate the prompt and conversation history from the initial request when continuation token is provided in a request. */
  continuationToken?: string;
  /** Required. The content of the current conversation with the model.  For single-turn queries, this is a single instance. For multi-turn queries like [chat](https://aistudio.google.com/docs/text-generation#multi-turn-conversations), this is a repeated field that contains the conversation history and the latest request. */
  contents: (Content)[];
};

/** Identifier for a `Chunk` retrieved via Semantic Retriever specified in the `GenerateAnswerRequest` using `SemanticRetrieverConfig`. */
export type SemanticRetrieverChunk = {
  /** Output only. Name of the source matching the request's `SemanticRetrieverConfig.source`. Example: `corpora/123` or `corpora/123/documents/abc` */
  source?: string;
  /** Output only. Name of the `Chunk` containing the attributed text. Example: `corpora/123/documents/abc/chunks/xyz` */
  chunk?: string;
};

/** Candidate for the logprobs token and score. */
export type LogprobsResultCandidate = {
  /** The candidate’s token id value. */
  tokenId?: number;
  /** The candidate's log probability. */
  logProbability?: number;
  /** The candidate’s token string value. */
  token?: string;
};

/** Config for image generation features. */
export type ImageConfig = {
  /** Optional. Background transparency mode for generated images. */
  background?: "BACKGROUND_UNSPECIFIED" | "AUTO" | "TRANSPARENT" | "OPAQUE";
  /** Optional. Optional image task. If not set, the model decides what to do from the prompt and input images. */
  task?: "TASK_UNSPECIFIED" | "UPSCALE" | "SVG_LAYERING";
  /** Optional. The aspect ratio of the image to generate. Supported aspect ratios: `1:1`, `1:4`, `4:1`, `1:8`, `8:1`, `2:3`, `3:2`, `3:4`, `4:3`, `4:5`, `5:4`, `9:16`, `16:9`, or `21:9`.  If not specified, the model will choose a default aspect ratio based on any reference images provided. */
  aspectRatio?: string;
  /** Optional. Specifies the size of generated images. Supported values are `512`, `1K`, `2K`, `4K`. If not specified, the model will use default value `1K`. */
  imageSize?: string;
};

/** GoogleSearch tool type. Tool to support Google Search in Model. Powered by Google. */
export type GoogleSearch = {
  /** Optional. The set of search types to enable. If not set, web search is enabled by default. */
  searchTypes?: SearchTypes;
  /** Optional. Filter search results to a specific time range. If customers set a start time, they must set an end time (and vice versa). */
  timeRangeFilter?: Interval;
};

/** Metadata describing how the model uses an input image. */
export type ImageMetadata = {
  /** Optional. How the model uses this image. */
  referenceType?: "REFERENCE_TYPE_UNSPECIFIED" | "BASE_IMAGE" | "MASK";
};

/** A grounding chunk from Google Maps. A Maps chunk corresponds to a single place. */
export type Maps = {
  /** Sources that provide answers about the features of a given place in Google Maps. */
  placeAnswerSources?: PlaceAnswerSources;
  /** The ID of the place, in `places/{place_id}` format. A user can use this ID to look up that place. */
  placeId?: string;
  /** URI reference of the place. */
  uri?: string;
  /** Title of the place. */
  title?: string;
  /** Text description of the place answer. */
  text?: string;
};

/** Stats about the batch. */
export type EmbedContentBatchStats = {
  /** Output only. The number of requests that were successfully processed. */
  successfulRequestCount?: string;
  /** Output only. The number of requests that failed to be processed. */
  failedRequestCount?: string;
  /** Output only. The number of requests that are still pending processing. */
  pendingRequestCount?: string;
  /** Output only. The number of requests in the batch. */
  requestCount?: string;
};

/** User provided metadata about the GroundingFact. */
export type GroundingChunkCustomMetadata = {
  /** Optional. The string value of the metadata. */
  stringValue?: string;
  /** The key of the metadata. */
  key?: string;
  /** Optional. The numeric value of the metadata. The expected range for this value depends on the specific `key` used. */
  numericValue?: number;
  /** Optional. A list of string values for the metadata. */
  stringListValue?: GroundingChunkStringList;
};

/** The configuration for the multi-speaker setup. */
export type MultiSpeakerVoiceConfig = {
  /** Required. All the enabled speaker voices. */
  speakerVoiceConfigs: (SpeakerVoiceConfig)[];
};

/** The request to be processed in the batch. */
export type InlinedEmbedContentRequest = {
  /** Optional. The metadata to be associated with the request. */
  metadata?: { [key: string]: unknown };
  /** Required. The request to be processed in the batch. */
  request: EmbedContentRequest;
};

/** Google search entry point. */
export type SearchEntryPoint = {
  /** Optional. Web content snippet that can be embedded in a web page or an app webview. */
  renderedContent?: string;
  /** Optional. Base64 encoded JSON representing array of  tuple. */
  sdkBlob?: string;
};

/** Media resolution for tokenization. */
export type V1MainMediaResolution = {
  /** The tokenization quality used for given media. */
  level?: "MEDIA_RESOLUTION_UNSPECIFIED" | "MEDIA_RESOLUTION_LOW" | "MEDIA_RESOLUTION_MEDIUM" | "MEDIA_RESOLUTION_HIGH" | "MEDIA_RESOLUTION_ULTRA_HIGH";
};

/** A predicted `FunctionCall` returned from the model that contains a string representing the `FunctionDeclaration.name` with the arguments and their values. */
export type FunctionCall = {
  /** Required. The name of the function to call. Must be a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 128. */
  name: string;
  /** Optional. Unique identifier of the function call. If populated, the client to execute the `function_call` and return the response with the matching `id`. */
  id?: string;
  /** Optional. The function parameters and values in JSON object format. */
  args?: { [key: string]: unknown };
};

/** Metadata on the generation request's token usage. */
export type UsageMetadata = {
  /** Output only. List of modalities that were processed for tool-use request inputs. */
  toolUsePromptTokensDetails?: (ModalityTokenCount)[];
  /** Total token count for the generation request (prompt + tool-use prompt + thoughts + response candidates). */
  totalTokenCount?: number;
  /** Number of tokens in the prompt. When `cached_content` is set, this is still the total effective prompt size meaning this includes the number of tokens in the cached content. */
  promptTokenCount?: number;
  /** Number of tokens in the cached part of the prompt (the cached content) */
  cachedContentTokenCount?: number;
  /** Output only. List of modalities of the cached content in the request input. */
  cacheTokensDetails?: (ModalityTokenCount)[];
  /** Output only. List of modalities that were processed in the request input. */
  promptTokensDetails?: (ModalityTokenCount)[];
  /** Output only. List of modalities that were returned in the response. */
  candidatesTokensDetails?: (ModalityTokenCount)[];
  /** Output only. Number of tokens present in tool-use prompt(s). */
  toolUsePromptTokenCount?: number;
  /** Output only. Number of tokens of thoughts for thinking models. */
  thoughtsTokenCount?: number;
  /** Total number of tokens across all the generated response candidates. */
  candidatesTokenCount?: number;
  /** Output only. Service tier of the request. */
  serviceTier?: ServiceTier;
};

/** Structured representation of a function declaration as defined by the [OpenAPI 3.03 specification](https://spec.openapis.org/oas/v3.0.3). Included in this declaration are the function name and parameters. This FunctionDeclaration is a representation of a block of code that can be used as a `Tool` by the model and executed by the client. */
export type FunctionDeclaration = {
  /** Optional. Describes the output from this function in JSON Schema format. Reflects the Open API 3.03 Response Object. The Schema defines the type used for the response value of the function. */
  response?: Schema;
  /** Optional. Describes the parameters to the function in JSON Schema format. The schema must describe an object where the properties are the parameters to the function. For example:  ``` {   "type": "object",   "properties": {     "name": { "type": "string" },     "age": { "type": "integer" }   },   "additionalProperties": false,   "required": ["name", "age"],   "propertyOrdering": ["name", "age"] } ```  This field is mutually exclusive with `parameters`. */
  parametersJsonSchema?: unknown;
  /** Required. The name of the function. Must be a-z, A-Z, 0-9, or contain underscores, colons, dots, and dashes, with a maximum length of 128. */
  name: string;
  /** Optional. Specifies the function Behavior. Currently only supported by the BidiGenerateContent method. */
  behavior?: "UNSPECIFIED" | "BLOCKING" | "NON_BLOCKING";
  /** Required. A brief description of the function. */
  description: string;
  /** Optional. Describes the parameters to this function. Reflects the Open API 3.03 Parameter Object string Key: the name of the parameter. Parameter names are case sensitive. Schema Value: the Schema defining the type used for the parameter. */
  parameters?: Schema;
  /** Optional. Describes the output from this function in JSON Schema format. The value specified by the schema is the response value of the function.  This field is mutually exclusive with `response`. */
  responseJsonSchema?: unknown;
};

/** Speech metadata for `text` parts. */
export type SpeechMetadata = {
  /** Optional. Optional style instruction for the speech synthesis. */
  style?: string;
  /** Optional. Optional speaker name for multi-speaker synthesis. */
  speaker?: string;
};

/** Tool that executes code generated by the model, and automatically returns the result to the model.  See also `ExecutableCode` and `CodeExecutionResult` which are only generated when using this tool. */
export type CodeExecution = { [key: string]: unknown };

/** A list of string values. */
export type GroundingChunkStringList = {
  /** The string values of the list. */
  values?: (string)[];
};

/** Safety setting, affecting the safety-blocking behavior.  Passing a safety setting for a category changes the allowed probability that content is blocked. */
export type SafetySetting = {
  /** Required. The category for this setting. */
  category: HarmCategory;
  /** Required. Controls the probability threshold at which harm is blocked. */
  threshold: "HARM_BLOCK_THRESHOLD_UNSPECIFIED" | "BLOCK_LOW_AND_ABOVE" | "BLOCK_MEDIUM_AND_ABOVE" | "BLOCK_ONLY_HIGH" | "BLOCK_NONE" | "OFF";
};

/** Configuration for audio output format. */
export type AudioResponseFormat = {
  /** Optional. The MIME type of the audio output. */
  mimeType?: "MIME_TYPE_UNSPECIFIED" | "AUDIO_MP3" | "AUDIO_OGG_OPUS" | "AUDIO_L16" | "AUDIO_WAV" | "AUDIO_ALAW" | "AUDIO_MULAW";
  /** Optional. The delivery mode for the audio output. */
  delivery?: "DELIVERY_UNSPECIFIED" | "INLINE" | "URI";
  /** Optional. Bit rate in bits per second (bps). Only applicable for compressed formats (MP3, Opus). */
  bitRate?: number;
  /** Optional. Sample rate in Hz. */
  sampleRate?: number;
};

/** Candidates with top log probabilities at each decoding step. */
export type TopCandidates = {
  /** Sorted by log probability in descending order. */
  candidates?: (LogprobsResultCandidate)[];
};

/** Standard web search for grounding and related configurations. */
export type WebSearch = { [key: string]: unknown };

/** A list of floats representing an embedding. */
export type ContentEmbedding = {
  /** This field stores the soft tokens tensor frame shape (e.g. [1, 1, 256, 2048]). */
  shape?: (number)[];
  /** The embedding values. This is for 3P users only and will not be populated for 1P calls. */
  values?: (number)[];
};

/** Indicates the language of the audio should be automatically detected. */
export type LanguageAuto = { [key: string]: unknown };

/** Collection of sources that provide answers about the features of a given place in Google Maps. Each PlaceAnswerSources message corresponds to a specific place in Google Maps. The Google Maps tool used these sources in order to answer questions about features of the place (e.g: "does Bar Foo have Wifi" or "is Foo Bar wheelchair accessible?"). Currently we only support review snippets as sources. */
export type PlaceAnswerSources = {
  /** Snippets of reviews that are used to generate answers about the features of a given place in Google Maps. */
  reviewSnippets?: (ReviewSnippet)[];
};

/** A datatype containing media that is part of a multi-part `Content` message.  A `Part` consists of data which has an associated datatype. A `Part` can only contain one of the accepted types in `Part.data`.  A `Part` must have a fixed IANA MIME type identifying the type and subtype of the media if the `inline_data` field is filled with raw bytes. */
export type Part = {
  /** Optional. Media resolution for the input media. */
  mediaResolution?: V1MainMediaResolution;
  /** Optional. Video metadata. The metadata should only be specified while the video data is presented in inline_data or file_data. */
  videoMetadata?: VideoMetadata;
  /** Result of executing the `ExecutableCode`. */
  codeExecutionResult?: CodeExecutionResult;
  /** Custom metadata associated with the Part. Agents using genai.Part as content representation may need to keep track of the additional information. For example it can be name of a file/source from which the Part originates or a way to multiplex multiple Part streams. */
  partMetadata?: { [key: string]: unknown };
  /** Optional. Spreadsheet metadata. The metadata should only be specified while the spreadsheet data is presented in inline_data or file_data. */
  spreadsheetMetadata?: SpreadsheetMetadata;
  /** Optional. Audio (input or output) transcription. This is only set when this Part contains audio data. */
  audioTranscription?: AudioTranscription;
  /** Inline media bytes. */
  inlineData?: Blob;
  /** Optional. Document metadata. The metadata should only be specified while the document data is presented in inline_data or file_data. */
  documentMetadata?: DocumentMetadata;
  /** Optional. Metadata applied to text parts to customize how they should be spoken or synthesized, such as specifying speaker identity or speaking style. */
  speechMetadata?: SpeechMetadata;
  /** The output from a server-side `ToolCall` execution. This field is populated by the client with the results of executing the corresponding `ToolCall`. */
  toolResponse?: ToolResponse;
  /** Optional. Metadata describing how the model uses an input image. Only valid on parts that contain an image. */
  imageMetadata?: ImageMetadata;
  /** Optional. An opaque signature for the thought so it can be reused in subsequent requests. */
  thoughtSignature?: string;
  /** Server-side tool call. This field is populated when the model predicts a tool invocation that should be executed on the server. The client is expected to echo this message back to the API. */
  toolCall?: ToolCall;
  /** URI based data. */
  fileData?: FileData;
  /** Inline text. */
  text?: string;
  /** Code generated by the model that is meant to be executed. */
  executableCode?: ExecutableCode;
  /** Optional. Indicates if the part is thought from the model. */
  thought?: boolean;
  /** The result output of a `FunctionCall` that contains a string representing the `FunctionDeclaration.name` and a structured JSON object containing any output from the function is used as context to the model. */
  functionResponse?: FunctionResponse;
  /** Optional. How the model processes this part's media for understanding. Only meaningful for video parts (`inline_data` or `file_data` with video mime). Non-video parts ignore this field. */
  mediaProcessing?: "MEDIA_PROCESSING_UNSPECIFIED" | "STATIC" | "AGENTIC" | "AUTO";
  /** A predicted `FunctionCall` returned from the model that contains a string representing the `FunctionDeclaration.name` with the arguments and their values. */
  functionCall?: FunctionCall;
  /** Optional. Audio metadata. The metadata should only be specified while the audio data is presented in inline_data or file_data. */
  audioMetadata?: AudioMetadata;
};

export type GenerativeLanguageModality = "MODALITY_UNSPECIFIED" | "TEXT" | "IMAGE" | "VIDEO" | "AUDIO" | "DOCUMENT";

export type HarmCategory = "HARM_CATEGORY_UNSPECIFIED" | "HARM_CATEGORY_DEROGATORY" | "HARM_CATEGORY_TOXICITY" | "HARM_CATEGORY_VIOLENCE" | "HARM_CATEGORY_SEXUAL" | "HARM_CATEGORY_MEDICAL" | "HARM_CATEGORY_DANGEROUS" | "HARM_CATEGORY_HARASSMENT" | "HARM_CATEGORY_HATE_SPEECH" | "HARM_CATEGORY_SEXUALLY_EXPLICIT" | "HARM_CATEGORY_DANGEROUS_CONTENT" | "HARM_CATEGORY_CIVIC_INTEGRITY" | "HARM_CATEGORY_JAILBREAK";

/** A transport that can stream HTTP requests and responses. */
export type StreamableHttpTransport = {
  /** Whether to close the client session when the transport closes. */
  terminateOnClose?: boolean;
  /** Timeout for SSE read operations. */
  sseReadTimeout?: string;
  /** HTTP timeout for regular operations. */
  timeout?: string;
  /** The full URL for the MCPServer endpoint. Example: "https://api.example.com/mcp" */
  url?: string;
  /** Optional: Fields for authentication headers, timeouts, etc., if needed. */
  headers?: { [key: string]: string | undefined };
};

/** Request-level prefix caching controls. */
export type RequestCacheControl = {
  /** Required. Request-level prefix caching mode. Omitting `cache_control` applies the project or platform default. */
  mode: "MODE_UNSPECIFIED" | "OFF";
};

/** The `Schema` object allows the definition of input and output data types. These types can be objects, but also primitives and arrays. Represents a select subset of an [OpenAPI 3.0 schema object](https://spec.openapis.org/oas/v3.0.3#schema). */
export type Schema = {
  /** Optional. The format of the data. Any value is allowed, but most do not trigger any special functionality. */
  format?: string;
  /** Optional. The order of the properties. Not a standard field in open api spec. Used to determine the order of the properties in the response. */
  propertyOrdering?: (string)[];
  /** Optional. SCHEMA FIELDS FOR TYPE INTEGER and NUMBER Minimum value of the Type.INTEGER and Type.NUMBER */
  minimum?: number;
  /** Optional. A brief description of the parameter. This could contain examples of use. Parameter description may be formatted as Markdown. */
  description?: string;
  /** Required. Data type. */
  type: Type;
  /** Optional. SCHEMA FIELDS FOR TYPE STRING Minimum length of the Type.STRING */
  minLength?: string;
  /** Optional. Maximum length of the Type.STRING */
  maxLength?: string;
  /** Optional. Schema of the elements of Type.ARRAY. */
  items?: Schema;
  /** Optional. Default value of the field. Per JSON Schema, this field is intended for documentation generators and doesn't affect validation. Thus it's included here and ignored so that developers who send schemas with a `default` field don't get unknown-field errors. */
  default?: unknown;
  /** Optional. Indicates if the value may be null. */
  nullable?: boolean;
  /** Optional. Minimum number of the properties for Type.OBJECT. */
  minProperties?: string;
  /** Optional. Minimum number of the elements for Type.ARRAY. */
  minItems?: string;
  /** Optional. Example of the object. Will only populated when the object is the root. */
  example?: unknown;
  /** Optional. The title of the schema. */
  title?: string;
  /** Optional. Maximum number of the elements for Type.ARRAY. */
  maxItems?: string;
  /** Optional. Properties of Type.OBJECT. */
  properties?: { [key: string]: Schema | undefined };
  /** Optional. The value should be validated against any (one or more) of the subschemas in the list. */
  anyOf?: (Schema)[];
  /** Optional. Required properties of Type.OBJECT. */
  required?: (string)[];
  /** Optional. Maximum value of the Type.INTEGER and Type.NUMBER */
  maximum?: number;
  /** Optional. Pattern of the Type.STRING to restrict a string to a regular expression. */
  pattern?: string;
  /** Optional. Possible values of the element of Type.STRING with enum format. For example we can define an Enum Direction as : {type:STRING, format:enum, enum:["EAST", NORTH", "SOUTH", "WEST"]} */
  enum?: (string)[];
  /** Optional. Maximum number of the properties for Type.OBJECT. */
  maxProperties?: string;
};

/** Configuration for a white space chunking algorithm [white space delimited]. */
export type WhiteSpaceConfig = {
  /** Maximum number of overlapping tokens between two adjacent chunks. */
  maxOverlapTokens?: number;
  /** Maximum number of tokens per chunk. Tokens are defined as words for this chunking algorithm. Note: we are defining tokens as words split by whitespace as opposed to the output of a tokenizer. The context window of the latest gemini embedding model as of 2025-04-17 is currently 8192 tokens. We assume that the average word is 5 characters. Therefore, we set the upper limit to 2**9, which is 512 words, or 2560 tokens, assuming worst case a character per token. This is a conservative estimate meant to prevent context window overflow. */
  maxTokensPerChunk?: number;
};

/** Chunk from image search. */
export type Image = {
  /** The web page URI for attribution. */
  sourceUri?: string;
  /** The image asset URL. */
  imageUri?: string;
  /** The title of the web page that the image is from. */
  title?: string;
  /** The root domain of the web page that the image is from, e.g. "example.com". */
  domain?: string;
};

/** Configures the input to the batch request. */
export type InputConfig = {
  /** The name of the `File` containing the input requests. */
  fileName?: string;
  /** The requests to be processed in the batch. */
  requests?: InlinedRequests;
};

/** The response to a single request in the batch. */
export type InlinedResponse = {
  /** Output only. The metadata associated with the request. */
  metadata?: { [key: string]: unknown };
  /** Output only. The error encountered while processing the request. */
  error?: Status;
  /** Output only. The response to the request. */
  response?: GenerateContentResponse;
};

/** The GoogleMaps Tool that provides geospatial context for the user's query. */
export type GoogleMaps = {
  /** Optional. Whether to return a widget context token in the GroundingMetadata of the response. Developers can use the widget context token to render a Google Maps widget with geospatial context related to the places that the model references in the response. */
  enableWidget?: boolean;
};

/** Configuration for image output format. */
export type ImageResponseFormat = {
  /** Optional. The aspect ratio for the image output. */
  aspectRatio?: "ASPECT_RATIO_UNSPECIFIED" | "ASPECT_RATIO_ONE_BY_ONE" | "ASPECT_RATIO_TWO_BY_THREE" | "ASPECT_RATIO_THREE_BY_TWO" | "ASPECT_RATIO_THREE_BY_FOUR" | "ASPECT_RATIO_FOUR_BY_THREE" | "ASPECT_RATIO_FOUR_BY_FIVE" | "ASPECT_RATIO_FIVE_BY_FOUR" | "ASPECT_RATIO_NINE_BY_SIXTEEN" | "ASPECT_RATIO_SIXTEEN_BY_NINE" | "ASPECT_RATIO_TWENTY_ONE_BY_NINE" | "ASPECT_RATIO_ONE_BY_EIGHT" | "ASPECT_RATIO_EIGHT_BY_ONE" | "ASPECT_RATIO_ONE_BY_FOUR" | "ASPECT_RATIO_FOUR_BY_ONE";
  /** Optional. The size of the image output. */
  imageSize?: "IMAGE_SIZE_UNSPECIFIED" | "IMAGE_SIZE_FIVE_TWELVE" | "IMAGE_SIZE_ONE_K" | "IMAGE_SIZE_TWO_K" | "IMAGE_SIZE_FOUR_K";
  /** Optional. The MIME type of the image output. */
  mimeType?: "MIME_TYPE_UNSPECIFIED" | "IMAGE_JPEG" | "IMAGE_PNG";
  /** Optional. The delivery mode for the image output. */
  delivery?: "DELIVERY_UNSPECIFIED" | "INLINE" | "URI";
};

/** Metadata describes the input video content. Set this in `Part.video_metadata` or `FunctionResponsePart.video_metadata` when `inline_data` or `file_data` contains video to configure static video preprocessing (such as time clipping, frame rate, maximum frame count, or extracted content layers). */
export type VideoMetadata = {
  /** Optional. Content layers to return. If empty, defaults to [FRAMES, AUDIO]. */
  contentLayers?: ("CONTENT_LAYER_UNSPECIFIED" | "FRAMES" | "AUDIO" | "TRANSCRIPT")[];
  /** Optional. The start offset of the video, relative to the start of the video. */
  startOffset?: string;
  /** Optional. The frame rate of the video sent to the model. If not specified, the default value will be 1.0. The fps range is (0.0, 24.0]. */
  fps?: number;
  /** Optional. The end offset of the video, relative to the start of the video. */
  endOffset?: string;
};

/** Context of the a single url retrieval. */
export type UrlMetadata = {
  /** Status of the url retrieval. */
  urlRetrievalStatus?: "URL_RETRIEVAL_STATUS_UNSPECIFIED" | "URL_RETRIEVAL_STATUS_SUCCESS" | "URL_RETRIEVAL_STATUS_ERROR" | "URL_RETRIEVAL_STATUS_PAYWALL" | "URL_RETRIEVAL_STATUS_UNSAFE";
  /** Retrieved url by the tool. */
  retrievedUrl?: string;
};

/** Request for a `BatchGenerateContent` operation. */
export type BatchGenerateContentRequest = {
  /** Required. The batch to create. */
  batch: GenerateContentBatch;
};

/** The base structured datatype containing multi-part content of a message.  A `Content` includes a `role` field designating the producer of the `Content` and a `parts` field containing multi-part data that contains the content of the message turn. */
export type Content = {
  /** Ordered `Parts` that constitute a single message. Parts may have different MIME types. */
  parts?: (Part)[];
  /** Optional. The producer of the content. Must be either 'user' or 'model'.  Useful to set for multi-turn conversations, otherwise can be left blank or unset. */
  role?: string;
};

/** User provided string values assigned to a single metadata key. */
export type StringList = {
  /** The string values of the metadata to store. */
  values?: (string)[];
};

/** Parameters for telling the service how to chunk the file. inspired by google3/cloud/ai/platform/extension/lib/retrieval/config/chunker_config.proto */
export type ChunkingConfig = {
  /** White space chunking configuration. */
  whiteSpaceConfig?: WhiteSpaceConfig;
};

/** Code generated by the model that is meant to be executed, and the result returned to the model.  Only generated when using the `CodeExecution` tool, in which the code will be automatically executed, and a corresponding `CodeExecutionResult` will also be generated. */
export type ExecutableCode = {
  /** Required. Programming language of the `code`. */
  language: "LANGUAGE_UNSPECIFIED" | "PYTHON";
  /** Optional. Unique identifier of the `ExecutableCode` part. The server returns the `CodeExecutionResult` with the matching `id`. */
  id?: string;
  /** Required. The code to be executed. */
  code: string;
};

/** Configuration for text output format. */
export type TextResponseFormat = {
  /** Optional. The MIME type of the text output. */
  mimeType?: "MIME_TYPE_UNSPECIFIED" | "APPLICATION_JSON" | "TEXT_PLAIN";
  /** Optional. The JSON schema that the output should conform to. Only applicable when mime_type is APPLICATION_JSON. */
  schema?: unknown;
};

/** Configuration for the response output format. This is a flat object where each optional sub-field configures a specific output modality. */
export type ResponseFormatConfig = {
  /** Optional. Image output format configuration. */
  image?: ImageResponseFormat;
  /** Optional. Audio output format configuration. */
  audio?: AudioResponseFormat;
  /** Optional. Text output format configuration. */
  text?: TextResponseFormat;
};

/** Request message for PredictionService.Predict. */
export type PredictRequest = {
  /** Optional. Labels with user-defined metadata for the request.  Optional. Labels must follow standard unified Cloud label requirements: - Label keys must start with a letter. - Label keys and values can be no longer than 63 characters (Unicode   codepoints) and can only contain lowercase letters, numeric characters,   underscores, and dashes. - International characters are allowed.  Usage: -  Safety identifiers from aggregators: Use the key `safety_identifier`    (e.g. `{"safety_identifier": "user_session_123"}`) */
  labels?: { [key: string]: string | undefined };
  /** Optional. The parameters that govern the prediction call. */
  parameters?: unknown;
  /** Required. The instances that are the input to the prediction call. */
  instances: (unknown)[];
};

/** Metadata describes the input document content. Set this in `Part.document_metadata` or `FunctionResponsePart.document_metadata` when `inline_data` or `file_data` contains a document to configure static document preprocessing. */
export type DocumentMetadata = {
  /** Optional. Content layers to return. If empty, defaults to [PAGE_IMAGE] when DocumentMetadata is set. When DocumentMetadata is not set, default document processing is used (for example, page images for PDFs). */
  contentLayers?: ("CONTENT_LAYER_UNSPECIFIED" | "PAGE_IMAGE" | "PAGE_TEXT")[];
  /** Optional. 1-indexed inclusive end page. */
  endPage?: number;
  /** Optional. 1-indexed inclusive start page. */
  startPage?: number;
};

/** Describes the options to customize dynamic retrieval. */
export type DynamicRetrievalConfig = {
  /** The threshold to be used in dynamic retrieval. If not set, a system default value is used. */
  dynamicThreshold?: number;
  /** The mode of the predictor to be used in dynamic retrieval. */
  mode?: "MODE_UNSPECIFIED" | "MODE_DYNAMIC";
};

/** Safety rating for a piece of content.  The safety rating contains the category of harm and the harm probability level in that category for a piece of content. Content is classified for safety across a number of harm categories and the probability of the harm classification is included here. */
export type SafetyRating = {
  /** Required. The probability of harm for this content. */
  probability: "HARM_PROBABILITY_UNSPECIFIED" | "NEGLIGIBLE" | "LOW" | "MEDIUM" | "HIGH";
  /** Required. The category for this rating. */
  category: HarmCategory;
  /** Was this content blocked because of this rating? */
  blocked?: boolean;
};

/** The result output from a `FunctionCall` that contains a string representing the `FunctionDeclaration.name` and a structured JSON object containing any output from the function is used as context to the model. This should contain the result of a`FunctionCall` made based on model prediction. */
export type FunctionResponse = {
  /** Required. The name of the function to call. Must be a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 128. */
  name: string;
  /** Required. The function response in JSON object format. Callers can use any keys of their choice that fit the function's syntax to return the function output, e.g. "output", "result", etc. In particular, if the function call failed to execute, the response can have an "error" key to return error details to the model.  Multimedia can be included by using a subobject containing a single "$ref" key whose value is the `inline_data.display_name` or `file_data.display_name` of a `FunctionResponsePart` holding the multimedia. See [Multimodal function responses](https://aistudio.google.com/docs/function-calling#multimodal). */
  response: { [key: string]: unknown };
  /** Optional. Signals that function call continues, and more responses will be returned, turning the function call into a generator. Is only applicable to NON_BLOCKING function calls, is ignored otherwise. If set to false, future responses will not be considered. It is allowed to return empty `response` with `will_continue=False` to signal that the function call is finished. This may still trigger the model generation. To avoid triggering the generation and finish the function call, additionally set `scheduling` to `SILENT`. */
  willContinue?: boolean;
  /** Optional. Specifies how the response should be scheduled in the conversation. Only applicable to NON_BLOCKING function calls, is ignored otherwise. Defaults to WHEN_IDLE. */
  scheduling?: "SCHEDULING_UNSPECIFIED" | "SILENT" | "WHEN_IDLE" | "INTERRUPT";
  /** Optional. The identifier of the function call this response is for. Populated by the client to match the corresponding function call `id`. */
  id?: string;
  /** Optional. Ordered `Parts` that constitute a function response. Parts may have different IANA MIME types. */
  parts?: (FunctionResponsePart)[];
};

/** The audio transcription configuration. */
export type AudioTranscriptionConfig = {
  /** Optional. Configures transcription mode. Supported values: `VERBATIM`, `SMART`. If unspecified, defaults to `VERBATIM` transcription. In `SMART` mode, the model performs disfluency removal (eliminating filler words, repetitions, and false starts), light grammatical cleanup, automatic formatting (paragraphs, bullet points, numbered lists), and minor user edits (inline self-corrections). Timestamps and diarization are incompatible with mode `SMART`. */
  mode?: "MODE_UNSPECIFIED" | "VERBATIM" | "SMART";
  /** Optional. A list of phrases used for speech adaptation, which biases the ASR model to improve recognition of these specific terms. */
  adaptationPhrases?: (string)[];
  /** Optional. Configures speaker diarization. */
  diarization?: boolean;
  /** Optional. The source text to be edited or rewritten via voice instructions. When provided in `SMART` mode, the model evaluates the audio input against this text and emits the complete replacement text in the candidate response rather than appending to it. */
  sourceText?: string;
  /** Optional. Configures word-level timestamp generation. */
  wordTimestamp?: boolean;
  /** Optional. The model will detect the language automatically. */
  languageAuto?: LanguageAuto;
  /** Optional. A list of custom vocabulary phrases to bias the speech recognition model toward recognizing specific terms (product names, proper nouns, jargon). */
  customVocabulary?: (string)[];
  /** Optional. Specifies one or more languages in the audio. */
  languageHints?: LanguageHints;
  /** Optional. BCP-47 language codes providing hints about the languages present in the audio. If omitted or empty, defaults to automatic language detection. */
  languageCodes?: (string)[];
};

/** The requests to be processed in the batch if provided as part of the batch creation request. */
export type InlinedEmbedContentRequests = {
  /** Required. The requests to be processed in the batch. */
  requests: (InlinedEmbedContentRequest)[];
};

/** The FileSearch tool that retrieves knowledge from Semantic Retrieval corpora. Files are imported to Semantic Retrieval corpora using the ImportFile API. */
export type FileSearch = {
  /** Required. The names of the file_search_stores to retrieve from. Example: `fileSearchStores/my-file-search-store-123` */
  fileSearchStoreNames: (string)[];
  /** Optional. Metadata filter to apply to the semantic retrieval documents and chunks. */
  metadataFilter?: string;
  /** Optional. The number of semantic retrieval chunks to retrieve. */
  topK?: number;
};

/** User provided metadata stored as key-value pairs. */
export type CustomMetadata = {
  /** The string value of the metadata to store. */
  stringValue?: string;
  /** Required. The key of the metadata to store. */
  key: string;
  /** The StringList value of the metadata to store. */
  stringListValue?: StringList;
  /** The numeric value of the metadata to store. */
  numericValue?: number;
};

/** Metadata returned to client when grounding is enabled. */
export type GroundingMetadata = {
  /** List of supporting references retrieved from specified grounding source. When streaming, this only contains the grounding chunks that have not been included in the grounding metadata of previous responses. */
  groundingChunks?: (GroundingChunk)[];
  /** Optional. Google search entry for the following-up web searches. */
  searchEntryPoint?: SearchEntryPoint;
  /** Metadata related to retrieval in the grounding flow. */
  retrievalMetadata?: RetrievalMetadata;
  /** Image search queries used for grounding. */
  imageSearchQueries?: (string)[];
  /** List of grounding support. */
  groundingSupports?: (GoogleAiGenerativelanguageV1BetaGroundingSupport)[];
  /** Web search queries for the following-up web search. */
  webSearchQueries?: (string)[];
  /** Optional. Resource name of the Google Maps widget context token that can be used with the PlacesContextElement widget in order to render contextual data. Only populated in the case that grounding with Google Maps is enabled. */
  googleMapsWidgetContextToken?: string;
};

/** The configuration for the voice to use. */
export type VoiceConfig = {
  /** The configuration for the prebuilt voice to use. */
  prebuiltVoiceConfig?: PrebuiltVoiceConfig;
  /** Optional. The speaker identifier for synthesis. Supported formats:  *   Speaker name for prebuilt voices (for example, `Orus` or `Kore`). *   Voice ID for stored voices (for example, `voice_xxx`). *   Voice replication key (for example, `voicekey_xxx`). */
  voice?: string;
};

/** A collection of source attributions for a piece of content. */
export type CitationMetadata = {
  /** Citations to sources for a specific response. */
  citationSources?: (CitationSource)[];
};

/** Attribution for a source that contributed to an answer. */
export type GroundingAttribution = {
  /** Output only. Identifier for the source contributing to this attribution. */
  sourceId?: AttributionSourceId;
  /** Grounding source content that makes up this attribution. */
  content?: Content;
};

/** Raw media bytes.  Text should not be sent as raw bytes, use the 'text' field. */
export type Blob = {
  /** Raw bytes for media formats. */
  data?: string;
  /** The IANA standard MIME type of the source data. Examples of supported types: - Images: image/png, image/jpeg, image/jpg, image/webp, image/heic, image/heif, image/gif, image/avif - Audio: audio/*, video/audio/s16le, video/audio/wav - Video: video/* - Text: text/plain, text/html, text/css, text/javascript, text/x-typescript, text/csv, text/markdown, text/x-python, text/xml, text/rtf, video/text/timestamp - Applications: application/x-javascript, application/x-typescript, application/x-python-code, application/json, application/x-ipynb+json, application/rtf, application/pdf For additional context, see [Supported file formats](https://aistudio.google.com/docs/file-input-methods#supported-content-types). */
  mimeType?: string;
  /** Optional. Specifies the name used to refer to this blob to the model (e.g. "my_blob.png"). Used as the blob reference identifier when `verbalization_mode` is set to `REFERENCE_ONLY`. */
  displayName?: string;
};

/** The transcription of an audio part. For multi-speaker audio, each speaker segment is a separate Part with its own AudioTranscription carrying the speaker_label. */
export type AudioTranscription = {
  /** Optional. A label identifying the speaker of this audio segment (e.g. "spk_1", "spk_2"). Present when diarization is set. */
  speakerLabel?: string;
  /** Optional. Detailed word-level transcriptions and timing details. Present when word_timestamp is set. */
  words?: (WordInfo)[];
  /** Required. The transcription text of this audio segment. */
  text: string;
  /** Optional. Represents the [IETF BCP-47](https://en.wikipedia.org/wiki/IETF_language_tag) language code of the detected language for this audio segment (e.g. "en", "es"). Populated automatically in `VERBATIM` transcription mode. */
  languageCode?: string;
};

/** Request containing the `Content` for the model to embed. */
export type EmbedContentRequest = {
  /** Optional. Configuration for the EmbedContent request. */
  embedContentConfig?: EmbedContentConfig;
  /** Required. The content to embed. Only the `parts.text` fields will be counted. */
  content: Content;
  /** Optional. Deprecated: Please use EmbedContentConfig.title instead. An optional title for the text. Only applicable when TaskType is `RETRIEVAL_DOCUMENT`.  Note: Specifying a `title` for `RETRIEVAL_DOCUMENT` provides better quality embeddings for retrieval. */
  title?: string;
  /** Optional. Deprecated: Please use EmbedContentConfig.task_type instead. Optional task type for which the embeddings will be used. Not supported on earlier models (`models/embedding-001`). */
  taskType?: TaskType;
  /** Optional. Deprecated: Please use EmbedContentConfig.output_dimensionality instead. Optional reduced dimension for the output embedding. If set, excessive values in the output embedding are truncated from the end. Supported by newer models since 2024 only. You cannot set this value if using the earlier model (`models/embedding-001`). */
  outputDimensionality?: number;
  /** Required. The model's resource name. This serves as an ID for the Model to use.  This name should match a model name returned by the `ListModels` method.  Format: `models/{model}` */
  model: string;
};

/** Different types of search that can be enabled on the GoogleSearch tool. */
export type SearchTypes = {
  /** Optional. Enables image search. Image bytes are returned. */
  imageSearch?: ImageSearch;
  /** Optional. Enables web search. Only text results are returned. */
  webSearch?: WebSearch;
};

/** Tool to retrieve public web data for grounding, powered by Google. */
export type GoogleSearchRetrieval = {
  /** Specifies the dynamic retrieval configuration for the given source. */
  dynamicRetrievalConfig?: DynamicRetrievalConfig;
};

/** Image search for grounding and related configurations. */
export type ImageSearch = { [key: string]: unknown };

/** Metadata describes the input spreadsheet content. Set this in `Part.spreadsheet_metadata` or `FunctionResponsePart.spreadsheet_metadata` when `inline_data` or `file_data` contains a spreadsheet to configure static spreadsheet preprocessing. */
export type SpreadsheetMetadata = {
  /** Optional. The 1-indexed index of the sheet to extract, in workbook order. If not set, all sheets are extracted. */
  sheetIndex?: number;
  /** Optional. The range of cells to extract, in A1 notation (e.g. "A1:D10"). If not set, the full occupied area of the sheet is used. */
  visibleCells?: string;
  /** Optional. Content layers to return. If empty, defaults to [DATA, FORMULAS] when SpreadsheetMetadata is set. */
  contentLayers?: ("CONTENT_LAYER_UNSPECIFIED" | "DATA" | "FORMULAS" | "VISUAL")[];
};

/** Tool details that the model may use to generate response.  A `Tool` is a piece of code that enables the system to interact with external systems to perform an action, or set of actions, outside of knowledge and scope of the model. */
export type Tool = {
  /** Optional. FileSearch tool type. Tool to retrieve knowledge from Semantic Retrieval corpora. */
  fileSearch?: FileSearch;
  /** Optional. MCP Servers to connect to. */
  mcpServers?: (McpServer)[];
  /** Optional. Tool to support URL context retrieval. */
  urlContext?: UrlContext;
  /** Optional. Retrieval tool that is powered by Google search. */
  googleSearchRetrieval?: GoogleSearchRetrieval;
  /** Optional. Tool that allows grounding the model's response with geospatial context related to the user's query. */
  googleMaps?: GoogleMaps;
  /** Optional. A list of `FunctionDeclarations` available to the model that can be used for function calling.  The model or system does not execute the function. Instead the defined function may be returned as a FunctionCall with arguments to the client side for execution. The model may decide to call a subset of these functions by populating FunctionCall in the response. The next conversation turn may contain a FunctionResponse with the Content.role "function" generation context for the next model turn. */
  functionDeclarations?: (FunctionDeclaration)[];
  /** Optional. Tool to support the model interacting directly with the computer. If enabled, it automatically populates computer-use specific Function Declarations. */
  computerUse?: ComputerUse;
  /** Optional. Enables the model to execute code as part of generation. */
  codeExecution?: CodeExecution;
  /** Optional. GoogleSearch tool type. Tool to support Google Search in Model. Powered by Google. */
  googleSearch?: GoogleSearch;
};

export type V1MainToolType = "TOOL_TYPE_UNSPECIFIED" | "GOOGLE_SEARCH_WEB" | "GOOGLE_SEARCH_IMAGE" | "URL_CONTEXT" | "GOOGLE_MAPS" | "FILE_SEARCH" | "MEDIA_PROCESSING";
