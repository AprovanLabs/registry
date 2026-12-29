import type { File, IpaPhoneme, MetadataDict, SpeechAssistantTurn, SpeechOutputFormat, SpeechUserTurn, TimestampGranularity, TranscriptionResponse } from "./schemas.js";

export type AudioOperations = {
  /**
   * Speech
   */
  createSpeech: (input: {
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
  }) => Promise<ReadableStream<Uint8Array>>;

  /**
   * Transcribe an audio file into text. Send the audio as an upload (`file`), a URL (`file_url`) or the ID of an uploaded file (`file_id`). The response can also include the detected language, timestamped segments and speaker labels. Set `stream` to `true` to get the transcription as server-sent events while it is produced; in the SDKs, call `transcriptions.stream`. To transcribe live audio, use the [realtime WebSocket endpoint](https://docs.mistral.ai/studio/audio/speech-to-text/transcribe-in-realtime).
   */
  createTranscriptions: (input: {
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
  }) => Promise<TranscriptionResponse>;
};
