export type RedactedAudioResponse = {
  /** The status of the redacted audio */
  status: RedactedAudioStatus;
  /** The URL of the redacted audio file */
  redacted_audio_url: string;
};

/** The status of the redacted audio */
export type RedactedAudioStatus = "redacted_audio_ready";

/** Format of the subtitles */
export type SubtitleFormat = "srt" | "vtt";

export type WordSearchResponse = {
  /** The ID of the transcript */
  id: string;
  /** The total count of all matched instances. For e.g., word 1 matched 2 times, and word 2 matched 3 times, `total_count` will equal 5. */
  total_count: number;
  /** The matches of the search */
  matches: (WordSearchMatch)[];
};

export type WordSearchMatch = {
  /** The matched word */
  text: string;
  /** The total amount of times the word is in the transcript */
  count: number;
  /** An array of timestamps */
  timestamps: (WordSearchTimestamp)[];
  /** An array of all index locations for that word within the `words` array of the completed transcript */
  indexes: (number)[];
};

/** An array of timestamps structured as [`start_time`, `end_time`] in milliseconds */
export type WordSearchTimestamp = (number)[];

/** Timestamp containing a start and end property in milliseconds */
export type Timestamp = {
  /** The start time in milliseconds */
  start: number;
  /** The end time in milliseconds */
  end: number;
};

/** The parameters for creating a transcript */
export type TranscriptOptionalParams = {
  /** The point in time, in milliseconds, to stop transcribing in your media file. See [Set the start and end of the transcript](https://www.assemblyai.com/docs/pre-recorded-audio/set-the-start-and-end-of-the-transcript) for more details. */
  audio_end_at?: number;
  /** The point in time, in milliseconds, to begin transcribing in your media file. See [Set the start and end of the transcript](https://www.assemblyai.com/docs/pre-recorded-audio/set-the-start-and-end-of-the-transcript) for more details. */
  audio_start_from?: number;
  /** Enable [Auto Chapters](https://www.assemblyai.com/docs/speech-understanding/auto-chapters), can be true or false. Requires `punctuate` to be `true`, and cannot be enabled together with `summarization`. Deprecated - use [LLM Gateway](https://www.assemblyai.com/docs/llm-gateway/quickstart) instead for more flexible chapter summaries. See the [updated Auto Chapters page](https://www.assemblyai.com/docs/speech-understanding/auto-chapters) for details.  Note: This parameter is only supported for the Universal-2 model.  */
  auto_chapters?: boolean;
  /** Enable [Key Phrases](https://www.assemblyai.com/docs/speech-understanding/key-phrases), either true or false */
  auto_highlights?: boolean;
  /** Enable [Content Moderation](https://www.assemblyai.com/docs/content-moderation), can be true or false */
  content_safety?: boolean;
  /** The confidence threshold for the [Content Moderation](https://www.assemblyai.com/docs/content-moderation) model. Values must be between 25 and 100. Requires `content_safety` to be enabled; otherwise it's ignored. */
  content_safety_confidence?: number;
  /** Customize how words are spelled and formatted using to and from values. Each `to` value must be a single word, and each `from` phrase can contain at most 5 words. See [Custom Spelling](https://www.assemblyai.com/docs/pre-recorded-audio/correct-spelling-of-terms) for more details. */
  custom_spelling?: (TranscriptCustomSpelling)[];
  /** Transcribe [Filler Words](https://www.assemblyai.com/docs/pre-recorded-audio/include-filler-words), like "umm", in your media file; can be true or false. Supported on AssemblyAI-STT-3.7 and Universal-2. Defaults to true when `speech_models` includes `assemblyai-stt-3-7` in any position, or is omitted and the request uses `assemblyai-stt-3-7` by default, and to false otherwise. */
  disfluencies?: boolean;
  /** Enable domain-specific transcription models to improve accuracy for specialized terminology. Set to `"medical-v1"` to enable [Medical Mode](https://www.assemblyai.com/docs/pre-recorded-audio/medical-mode) for improved accuracy of medication names, both generic and brand-name. Set to `"veterinary-v1"` to enable [Veterinary Mode](https://www.assemblyai.com/docs/pre-recorded-audio/veterinary-mode) (beta) for improved accuracy of veterinary terminology.  Medical Mode supported languages: English (`en`), Spanish (`es`), German (`de`), French (`fr`). If `medical-v1` is used with an unsupported language, the parameter is ignored and a warning is returned.  */
  domain?: "medical-v1" | "veterinary-v1" | null;
  /** Enable [Entity Detection](https://www.assemblyai.com/docs/speech-understanding/entity-detection), can be true or false */
  entity_detection?: boolean;
  /** Filter profanity from the transcribed text, can be true or false. See [Profanity Filtering](https://www.assemblyai.com/docs/profanity-filtering) for more details. */
  filter_profanity?: boolean;
  /** Enable [Text Formatting](https://www.assemblyai.com/docs/pre-recorded-audio/formatting), can be true or false */
  format_text?: boolean;
  /** Enable [Topic Detection](https://www.assemblyai.com/docs/speech-understanding/topic-detection), can be true or false */
  iab_categories?: boolean;
  /** Improve accuracy with up to 200 (for Universal-2) or 1000 (for AssemblyAI-STT-3.7) domain-specific words or phrases (maximum 6 words per phrase). See [Keyterms Prompting](https://www.assemblyai.com/docs/pre-recorded-audio/prompting#keyterms-prompting) for more details.  */
  keyterms_prompt?: (string)[];
  /** The language of your audio file. Possible values are found in [Supported Languages](https://www.assemblyai.com/docs/pre-recorded-audio/supported-languages). If you don't specify a language, it's detected automatically. Can be used with `language_detection` set to `false`, but not with `language_detection` set to `true`.  */
  language_code?: TranscriptLanguageCode | string | null;
  /** The language codes of your audio file. Used for [Code switching](https://www.assemblyai.com/docs/pre-recorded-audio/code-switching). On AssemblyAI-STT-3.7, accepts any number of supported languages, and English isn't required. On Universal-2, accepts at most two languages, and one of them must be `en`. Can't be used together with `language_code` or `language_detection`.  */
  language_codes?: unknown[] | null;
  /** The confidence threshold for the automatically detected language. An error will be returned if the language confidence is below this threshold. Defaults to 0. Can only be set when `language_detection` is enabled. See [Automatic Language Detection](https://www.assemblyai.com/docs/pre-recorded-audio/language-detection) for more details.  */
  language_confidence_threshold?: number;
  /** [Automatic language detection](https://www.assemblyai.com/docs/pre-recorded-audio/language-detection) identifies the spoken language. See [Model selection](https://www.assemblyai.com/docs/pre-recorded-audio/select-the-speech-model#transcribe-all-99-languages-by-combining-speech-models) for how requests are routed to a speech model. It's applied automatically when you don't specify a `language_code`. Set to `false` only together with a `language_code`; disabling it without specifying a language returns an error.  */
  language_detection?: boolean;
  /** Specify options for [Automatic Language Detection](https://www.assemblyai.com/docs/pre-recorded-audio/language-detection). */
  language_detection_options?: { expected_languages?: (string)[]; fallback_language?: string; code_switching?: boolean; code_switching_confidence_threshold?: number; localization?: (string)[]; on_no_speech_detected?: "error" | "fallback" };
  /** Enable [Multichannel](https://www.assemblyai.com/docs/pre-recorded-audio/transcribe-multiple-audio-channels) transcription, can be true or false. */
  multichannel?: boolean;
  /** Provide natural language prompting of up to 1,500 words of contextual information to the model. See the [Prompting Guide](https://www.assemblyai.com/docs/pre-recorded-audio/prompting) for best practices.  Note: This parameter is only supported for the AssemblyAI-STT-3.7 model.  */
  prompt?: string;
  /** Enable [Automatic Punctuation](https://www.assemblyai.com/docs/pre-recorded-audio/formatting), can be true or false */
  punctuate?: boolean;
  /** Redact PII from the transcribed text using the Redact PII model, can be true or false. Requires `format_text` to be `true`. See [PII Redaction](https://www.assemblyai.com/docs/pii-redaction) for more details. */
  redact_pii?: boolean;
  /** Generate a copy of the original media file with spoken PII "beeped" out, can be true or false. Requires `redact_pii` to be `true`. See [PII redaction](https://www.assemblyai.com/docs/pii-redaction#request-for-redacted-audio) for more details. */
  redact_pii_audio?: boolean;
  /** Specify options for [PII redacted audio](https://www.assemblyai.com/docs/pii-redaction#request-for-redacted-audio) files. */
  redact_pii_audio_options?: { return_redacted_no_speech_audio?: boolean; override_audio_redaction_method?: "silence" };
  /** Controls the filetype of the audio created by redact_pii_audio. Currently supports mp3 (default) and wav. See [PII redaction](https://www.assemblyai.com/docs/pii-redaction#request-for-redacted-audio) for more details. */
  redact_pii_audio_quality?: RedactPiiAudioQuality;
  /** The list of PII Redaction policies to enable. See [PII redaction](https://www.assemblyai.com/docs/pii-redaction) for more details. */
  redact_pii_policies?: (PiiPolicy)[];
  /** The replacement logic for detected PII, can be `entity_name` or `hash`. See [PII redaction](https://www.assemblyai.com/docs/pii-redaction) for more details. */
  redact_pii_sub?: SubstitutionPolicy | null;
  /** When set to `true`, returns the original unredacted transcript alongside the redacted one in the same response. Requires `redact_pii` to be `true`, otherwise a 400 error is returned.  When enabled, the response includes the additional fields `unredacted_text`, `unredacted_words`, and `unredacted_utterances`. The existing `text`, `words`, and `utterances` fields remain fully redacted. When disabled (default), the response is unchanged and contains only the redacted transcript. See [PII redaction](https://www.assemblyai.com/docs/pii-redaction) for more details.  */
  redact_pii_return_unredacted?: boolean;
  /** A map of user-defined terms to redact, where each key is a redaction label and each value is a list of exact terms to match (e.g. `{ "INTERNAL_TOOL": ["Acmebot", "Acmedesk"] }`). Each matching term in the transcript is redacted using the `redact_pii_sub` substitution, on top of standard PII Redaction. Useful for redacting specific, predefined terms (proprietary names, internal codenames) that aren't general PII categories.  This is a literal find-and-replace (tolerant of casing, surrounding punctuation, and minor spacing/hyphenation), not a model — it does not generalize beyond the terms you provide. Requires `redact_pii` to be `true`, otherwise a 400 error is returned. When `redact_pii_audio` is enabled, matched terms are also redacted in the audio output. You can provide up to 100 labels, each with up to 200 terms of at most 200 characters; a label may contain only letters, numbers, spaces, underscores, and hyphens (max 80 characters). See [Static Entity Redaction](https://www.assemblyai.com/docs/guardrails/redact-pii-from-transcripts#static-entity-redaction) for more details.  */
  redact_static_entities?: { [key: string]: (string)[] | undefined };
  /** Enable [Sentiment Analysis](https://www.assemblyai.com/docs/speech-understanding/sentiment-analysis), can be true or false. Requires `punctuate` to be `true`. */
  sentiment_analysis?: boolean;
  /** Enable [Speaker diarization](https://www.assemblyai.com/docs/pre-recorded-audio/label-speakers), can be true or false. Requires `punctuate` to be `true`. */
  speaker_labels?: boolean;
  /** Specify options for [Speaker diarization](https://www.assemblyai.com/docs/pre-recorded-audio/label-speakers#set-a-range-of-possible-speakers). Use this to set a range of possible speakers. Requires `speaker_labels` to be `true`, and cannot be used together with `speakers_expected`. When both bounds are set, `min_speakers_expected` must be less than or equal to `max_speakers_expected`. */
  speaker_options?: { min_speakers_expected?: number; max_speakers_expected?: number; include_speaker_confidence?: boolean };
  /** Tells the speaker label model how many speakers it should attempt to identify. Requires `speaker_labels` to be `true` and must be a positive integer; cannot be used together with `speaker_options`. See [Set number of speakers expected](https://www.assemblyai.com/docs/pre-recorded-audio/label-speakers#set-number-of-speakers-expected) for more details. */
  speakers_expected?: number | null;
  /** Optional. List one or more speech models. For new accounts created on or after November 17, 2026, if omitted, defaults to `["assemblyai-stt-3-7"]`. See [Model Selection](https://www.assemblyai.com/docs/pre-recorded-audio/select-the-speech-model) for available models and routing behavior.  */
  speech_models?: (SpeechModel)[];
  /** Reject audio files that contain less than this fraction of speech. Valid values are in the range [0, 1] inclusive. See [Speech Threshold](https://www.assemblyai.com/docs/speech-threshold) for more details.  */
  speech_threshold?: number | null;
  /** Enable speech understanding tasks like [Translation](https://www.assemblyai.com/docs/speech-understanding/translation), [Speaker Identification](https://www.assemblyai.com/docs/speech-understanding/speaker-identification), and [Custom Formatting](https://www.assemblyai.com/docs/speech-understanding/custom-formatting). See the task-specific docs for available options and configuration.  */
  speech_understanding?: { request: TranslationRequestBody | SpeakerIdentificationRequestBody | CustomFormattingRequestBody | SummarizationRequestBody | ActionItemsRequestBody };
  /** Enable [Summarization](https://www.assemblyai.com/docs/speech-understanding/summarization), can be true or false. Requires both `punctuate` and `format_text` to be `true`, and cannot be enabled together with `auto_chapters`. Deprecated - use [LLM Gateway](https://www.assemblyai.com/docs/llm-gateway/quickstart) instead for more flexible summaries. See the [updated Summarization page](https://www.assemblyai.com/docs/speech-understanding/summarization) for details.  Note: This parameter is only supported for the Universal-2 model.  */
  summarization?: boolean;
  /** The model to summarize the transcript. Must be set together with `summary_type`. Compatibility - `catchy` supports `gist` and `headline`; `informative` and `conversational` support `headline`, `paragraph`, `bullets`, and `bullets_verbose`. Deprecated - use [LLM Gateway](https://www.assemblyai.com/docs/llm-gateway/quickstart) instead for more flexible summaries. See the [updated Summarization page](https://www.assemblyai.com/docs/speech-understanding/summarization) for details. */
  summary_model?: SummaryModel;
  /** The type of summary. Must be set together with `summary_model`; see `summary_model` for the supported model and type combinations. Deprecated - use [LLM Gateway](https://www.assemblyai.com/docs/llm-gateway/quickstart) instead for more flexible summaries. See the [updated Summarization page](https://www.assemblyai.com/docs/speech-understanding/summarization) for details. */
  summary_type?: SummaryType;
  /** AssemblyAI-STT-3.7 generates rich transcripts that can include inline annotations such as audio event markers and speaker cues. Set to `"all"` to remove all inline annotations, or `"speaker"` to remove only speaker cues while keeping other annotations. By default, all inline annotations are removed.  Note: This parameter is only supported for the AssemblyAI-STT-3.7 model.  */
  remove_audio_tags?: "all" | "speaker" | null;
  /** Control the amount of randomness injected into the model's response. See the [Prompting Guide](https://www.assemblyai.com/docs/pre-recorded-audio/prompting) for more details.  Note: This parameter only takes effect on the AssemblyAI-STT-3.7 model.  */
  temperature?: number;
  /** The header name to be sent with the transcript completed or failed [webhook](https://www.assemblyai.com/docs/deployment/webhooks-for-pre-recorded-audio) requests. Must be 1-1000 characters and contain only ASCII letters, numbers, hyphens, and underscores. Requires `webhook_auth_header_value` and `webhook_url` to also be set. */
  webhook_auth_header_name?: string | null;
  /** The header value to send back with the transcript completed or failed [webhook](https://www.assemblyai.com/docs/deployment/webhooks-for-pre-recorded-audio) requests for added security. Must be 1-1000 characters and must not contain carriage returns or newlines. Requires `webhook_auth_header_name` and `webhook_url` to also be set. */
  webhook_auth_header_value?: string | null;
  /** The URL to which we send [webhook](https://www.assemblyai.com/docs/deployment/webhooks-for-pre-recorded-audio) requests.  */
  webhook_url?: string;
  /** This parameter does not currently have any functionality attached to it. */
  custom_topics?: boolean;
  /** This parameter has been replaced with the `speech_models` parameter, learn more about the `speech_models` parameter [here](https://www.assemblyai.com/docs/pre-recorded-audio/select-the-speech-model).  */
  speech_model?: string | null;
  /** This parameter does not currently have any functionality attached to it. */
  topics?: (string)[];
};

/** The parameters for creating a transcript */
export type TranscriptParams = { audio_url: string } & TranscriptOptionalParams;

/** The model to summarize the transcript */
export type SummaryModel = "informative" | "conversational" | "catchy";

/** The type of summary */
export type SummaryType = "bullets" | "bullets_verbose" | "gist" | "headline" | "paragraph";

/** Object containing words or phrases to replace, and the word or phrase to replace with */
export type TranscriptCustomSpelling = {
  /** Words or phrases to replace */
  from: (string)[];
  /** Word to replace with */
  to: string;
};

export type TranscriptUtterance = {
  /** The confidence score for the transcript of this utterance */
  confidence: number;
  /** The starting time, in milliseconds, of the utterance in the audio file */
  start: number;
  /** The ending time, in milliseconds, of the utterance in the audio file */
  end: number;
  /** The text for this utterance */
  text: string;
  /** The words in the utterance. */
  words: (TranscriptWord)[];
  /** The channel of this utterance. The left and right channels are channels 1 and 2. Additional channels increment the channel number sequentially. */
  channel?: string | null;
  /** The speaker of this utterance, where each speaker is assigned a sequential capital letter - e.g. "A" for Speaker A, "B" for Speaker B, etc. */
  speaker: string;
  /** The confidence score for the speaker label of this utterance, between 0 and 1. Only present when `speaker_options.include_speaker_confidence` is `true`. */
  speaker_confidence?: number | null;
  /** Translations keyed by language code (e.g., `{"es": "Texto traducido", "de": "Übersetzter Text"}`). Only present when `match_original_utterance` is enabled with translation. */
  translated_texts?: { [key: string]: string | undefined };
};

/** The replacement logic for detected PII, can be `entity_name` or `hash`. See [PII redaction](https://www.assemblyai.com/docs/pii-redaction) for more details. */
export type SubstitutionPolicy = "entity_name" | "hash";

/** Controls the filetype of the audio created by redact_pii_audio. Currently supports mp3 (default) and wav. See [PII redaction](https://www.assemblyai.com/docs/pii-redaction#request-for-redacted-audio) for more details. */
export type RedactPiiAudioQuality = "mp3" | "wav";

/** The type of PII to redact */
export type PiiPolicy = "account_number" | "banking_information" | "blood_type" | "credit_card_cvv" | "credit_card_expiration" | "credit_card_number" | "date" | "date_interval" | "date_of_birth" | "drivers_license" | "drug" | "duration" | "email_address" | "event" | "filename" | "gender" | "gender_sexuality" | "healthcare_number" | "injury" | "ip_address" | "language" | "location" | "location_address" | "location_address_street" | "location_city" | "location_coordinate" | "location_country" | "location_state" | "location_zip" | "marital_status" | "medical_condition" | "medical_process" | "money_amount" | "nationality" | "number_sequence" | "occupation" | "organization" | "organization_medical_facility" | "passport_number" | "password" | "person_age" | "person_name" | "phone_number" | "physical_attribute" | "political_affiliation" | "religion" | "sexuality" | "statistics" | "time" | "url" | "us_social_security_number" | "username" | "vehicle_id" | "zodiac_sign";

export type SpeechModel = "assemblyai-stt-3-7" | "universal-2";

/** The language of your audio file. Possible values are found in [Supported Languages](https://www.assemblyai.com/docs/pre-recorded-audio/supported-languages). */
export type TranscriptLanguageCode = "en" | "en_au" | "en_uk" | "en_us" | "es" | "fr" | "de" | "it" | "pt" | "nl" | "af" | "sq" | "am" | "ar" | "hy" | "as" | "az" | "ba" | "eu" | "be" | "bn" | "bs" | "br" | "bg" | "my" | "ca" | "zh" | "yue" | "hr" | "cs" | "da" | "et" | "fo" | "fi" | "gl" | "ka" | "el" | "gu" | "ht" | "ha" | "haw" | "he" | "hi" | "hu" | "is" | "id" | "ja" | "jw" | "kn" | "kk" | "km" | "ko" | "lo" | "la" | "lv" | "ln" | "lt" | "lb" | "mk" | "mg" | "ms" | "ml" | "mt" | "mi" | "mr" | "mn" | "ne" | "no" | "nn" | "oc" | "pa" | "ps" | "fa" | "pl" | "ro" | "ru" | "sa" | "sr" | "sn" | "sd" | "si" | "sk" | "sl" | "so" | "su" | "sw" | "sv" | "tl" | "tg" | "ta" | "tt" | "te" | "th" | "bo" | "tr" | "tk" | "uk" | "ur" | "uz" | "vi" | "cy" | "yi" | "yo" | "xh" | "zu";

/** The status of your transcript. Possible values are queued, processing, completed, or error. */
export type TranscriptStatus = "queued" | "processing" | "completed" | "error";

/** A transcript object */
export type Transcript = {
  /** The number of audio channels in the audio file. This is only present when [multichannel](https://www.assemblyai.com/docs/pre-recorded-audio/transcribe-multiple-audio-channels) is enabled. */
  audio_channels?: number;
  /** The duration of this transcript object's media file, in seconds */
  audio_duration?: number | null;
  /** The point in time, in milliseconds, in the file at which the transcription was terminated. See [Set the start and end of the transcript](https://www.assemblyai.com/docs/pre-recorded-audio/set-the-start-and-end-of-the-transcript) for more details. */
  audio_end_at?: number | null;
  /** The point in time, in milliseconds, in the file at which the transcription was started. See [Set the start and end of the transcript](https://www.assemblyai.com/docs/pre-recorded-audio/set-the-start-and-end-of-the-transcript) for more details. */
  audio_start_from?: number | null;
  /** The URL of the media that was transcribed */
  audio_url: string;
  /** Whether [Auto Chapters](https://www.assemblyai.com/docs/speech-understanding/auto-chapters) is enabled, can be true or false. Deprecated - use [LLM Gateway](https://www.assemblyai.com/docs/llm-gateway/quickstart) instead for more flexible chapter summaries. See the [updated Auto Chapters page](https://www.assemblyai.com/docs/speech-understanding/auto-chapters) for details.  Note: This parameter is only supported for the Universal-2 model.  */
  auto_chapters?: boolean | null;
  /** Whether [Key Phrases](https://www.assemblyai.com/docs/speech-understanding/key-phrases) is enabled, either true or false */
  auto_highlights: boolean;
  /** An array of results for the Key Phrases model, if it is enabled. See [Key Phrases](https://www.assemblyai.com/docs/speech-understanding/key-phrases) for more information.  */
  auto_highlights_result?: AutoHighlightsResult | null;
  /** An array of temporally sequential chapters for the audio file. See [Auto Chapters](https://www.assemblyai.com/docs/speech-understanding/auto-chapters) for more information. */
  chapters?: unknown[] | null;
  /** The confidence score for the transcript, between 0.0 (low confidence) and 1.0 (high confidence) */
  confidence?: number | null;
  /** Whether [Content Moderation](https://www.assemblyai.com/docs/content-moderation) is enabled, can be true or false */
  content_safety?: boolean | null;
  /** An array of results for the Content Moderation model, if it is enabled. See [Content moderation](https://www.assemblyai.com/docs/content-moderation) for more information.  */
  content_safety_labels?: ContentSafetyLabelsResult | null;
  /** Customize how words are spelled and formatted using to and from values. Each `to` value must be a single word, and each `from` phrase can contain at most 5 words. See [Custom Spelling](https://www.assemblyai.com/docs/pre-recorded-audio/correct-spelling-of-terms) for more details. */
  custom_spelling?: unknown[] | null;
  /** Whether [Filler Words](https://www.assemblyai.com/docs/pre-recorded-audio/include-filler-words), like "umm", are transcribed; either true or false. This is the value that was applied to the transcript, which is the value from the request or, when the request did not set it, the request's default (true when `speech_models` includes `assemblyai-stt-3-7`, false otherwise). */
  disfluencies?: boolean | null;
  /** The domain-specific model applied to the transcript. When set to `"medical-v1"`, [Medical Mode](https://www.assemblyai.com/docs/pre-recorded-audio/medical-mode) was used to improve accuracy for medication names. When set to `"veterinary-v1"`, [Veterinary Mode](https://www.assemblyai.com/docs/pre-recorded-audio/veterinary-mode) was used to improve accuracy for veterinary terminology.  */
  domain?: string | null;
  /** An array of results for the Entity Detection model, if it is enabled. See [Entity detection](https://www.assemblyai.com/docs/speech-understanding/entity-detection) for more information.  */
  entities?: unknown[] | null;
  /** Whether [Entity Detection](https://www.assemblyai.com/docs/speech-understanding/entity-detection) is enabled, can be true or false */
  entity_detection?: boolean | null;
  /** Error message of why the transcript failed */
  error?: string;
  /** Whether [Profanity Filtering](https://www.assemblyai.com/docs/profanity-filtering) is enabled, either true or false */
  filter_profanity?: boolean | null;
  /** Whether [Text Formatting](https://www.assemblyai.com/docs/pre-recorded-audio) is enabled, either true or false */
  format_text?: boolean | null;
  /** Whether [Topic Detection](https://www.assemblyai.com/docs/speech-understanding/topic-detection) is enabled, can be true or false */
  iab_categories?: boolean | null;
  /** The result of the Topic Detection model, if it is enabled. See [Topic Detection](https://www.assemblyai.com/docs/speech-understanding/topic-detection) for more information.  */
  iab_categories_result?: TopicDetectionModelResult | null;
  /** The unique identifier of your transcript */
  id: string;
  /** Improve accuracy with up to 200 (for Universal-2) or 1000 (for AssemblyAI-STT-3.7) domain-specific words or phrases (maximum 6 words per phrase). See [Keyterms Prompting](https://www.assemblyai.com/docs/pre-recorded-audio/prompting#keyterms-prompting) for more details.  */
  keyterms_prompt?: (string)[];
  /** The language of your audio file. Possible values are found in [Supported Languages](https://www.assemblyai.com/docs/pre-recorded-audio/supported-languages).  */
  language_code?: TranscriptLanguageCode | string;
  /** The language codes of your audio file. Used for [Code switching](https://www.assemblyai.com/docs/pre-recorded-audio/code-switching). On AssemblyAI-STT-3.7, accepts any number of supported languages, and English isn't required. On Universal-2, accepts at most two languages, and one of them must be `en`. Can't be used together with `language_code` or `language_detection`.  */
  language_codes?: unknown[] | null;
  /** The confidence score for the detected language, between 0.0 (low confidence) and 1.0 (high confidence). See [Automatic Language Detection](https://www.assemblyai.com/docs/pre-recorded-audio/language-detection) for more details. */
  language_confidence: number | null;
  /** The confidence threshold for the automatically detected language. An error will be returned if the language confidence is below this threshold. See [Automatic Language Detection](https://www.assemblyai.com/docs/pre-recorded-audio/language-detection) for more details.  */
  language_confidence_threshold: number | null;
  /** Whether [Automatic language detection](https://www.assemblyai.com/docs/pre-recorded-audio/language-detection) is enabled, either true or false */
  language_detection?: boolean | null;
  /** Specify options for [Automatic Language Detection](https://www.assemblyai.com/docs/pre-recorded-audio/language-detection). */
  language_detection_options?: { expected_languages?: (string)[]; fallback_language?: string; code_switching?: boolean; code_switching_confidence_threshold?: number; localization?: (string)[]; on_no_speech_detected?: "error" | "fallback" };
  /** Additional information about the transcript, including any warnings raised while processing the request. */
  metadata?: { [key: string]: unknown } | null;
  /** Whether [Multichannel transcription](https://www.assemblyai.com/docs/pre-recorded-audio/transcribe-multiple-audio-channels) was enabled in the transcription request, either true or false */
  multichannel?: boolean | null;
  /** Provide natural language prompting of up to 1,500 words of contextual information to the model. See the [Prompting Guide](https://www.assemblyai.com/docs/pre-recorded-audio/prompting) for best practices.  Note: This parameter is only supported for the AssemblyAI-STT-3.7 model.  */
  prompt?: string;
  /** Whether [Automatic Punctuation](https://www.assemblyai.com/docs/pre-recorded-audio) is enabled, either true or false */
  punctuate?: boolean | null;
  /** Whether [PII Redaction](https://www.assemblyai.com/docs/pii-redaction) is enabled, either true or false */
  redact_pii: boolean;
  /** Whether a redacted version of the audio file was generated, either true or false. See [PII redaction](https://www.assemblyai.com/docs/pii-redaction#request-for-redacted-audio) for more information.  */
  redact_pii_audio?: boolean | null;
  /** The options for PII-redacted audio, if redact_pii_audio is enabled. See [PII redaction](https://www.assemblyai.com/docs/pii-redaction#request-for-redacted-audio) for more information.  */
  redact_pii_audio_options?: { return_redacted_no_speech_audio?: boolean; override_audio_redaction_method?: "silence" };
  /** The audio quality of the PII-redacted audio file, if redact_pii_audio is enabled. See [PII redaction](https://www.assemblyai.com/docs/pii-redaction#request-for-redacted-audio) for more information.  */
  redact_pii_audio_quality?: RedactPiiAudioQuality | null;
  /** The list of PII Redaction policies that were enabled, if PII Redaction is enabled. See [PII redaction](https://www.assemblyai.com/docs/pii-redaction) for more information.  */
  redact_pii_policies?: unknown[] | null;
  /** The replacement logic for detected PII, can be `entity_name` or `hash`. See [PII redaction](https://www.assemblyai.com/docs/pii-redaction) for more details. */
  redact_pii_sub?: SubstitutionPolicy;
  /** Whether the original unredacted transcript was also returned alongside the redacted one. When `true`, the response includes `unredacted_text`, `unredacted_words`, and `unredacted_utterances`. See [PII redaction](https://www.assemblyai.com/docs/pii-redaction) for more information.  */
  redact_pii_return_unredacted?: boolean | null;
  /** Whether [Sentiment Analysis](https://www.assemblyai.com/docs/speech-understanding/sentiment-analysis) is enabled, can be true or false */
  sentiment_analysis?: boolean | null;
  /** An array of results for the Sentiment Analysis model, if it is enabled. See [Sentiment Analysis](https://www.assemblyai.com/docs/speech-understanding/sentiment-analysis) for more information.  */
  sentiment_analysis_results?: unknown[] | null;
  /** Whether [Speaker diarization](https://www.assemblyai.com/docs/pre-recorded-audio/label-speakers) is enabled, can be true or false */
  speaker_labels?: boolean | null;
  /** Tell the speaker label model how many speakers it should attempt to identify. See [Set number of speakers expected](https://www.assemblyai.com/docs/pre-recorded-audio/label-speakers#set-number-of-speakers-expected) for more details. */
  speakers_expected?: number | null;
  /** The speech model that was actually used for the transcription. See [Model Selection](https://www.assemblyai.com/docs/pre-recorded-audio/select-the-speech-model) for available models. */
  speech_model_used?: SpeechModel;
  /** List of speech models from the request that were considered to transcribe the audio. For new accounts created on or after November 17, 2026, if not specified in the request, this defaults to `["assemblyai-stt-3-7"]`. See [Model Selection](https://www.assemblyai.com/docs/pre-recorded-audio/select-the-speech-model) for available models and routing behavior.  */
  speech_models?: unknown[] | null;
  /** Defaults to null. Reject audio files that contain less than this fraction of speech. Valid values are in the range [0, 1] inclusive. See [Speech Threshold](https://www.assemblyai.com/docs/speech-threshold) for more details.  */
  speech_threshold?: number | null;
  /** Speech understanding tasks like [Translation](https://www.assemblyai.com/docs/speech-understanding/translation), [Speaker Identification](https://www.assemblyai.com/docs/speech-understanding/speaker-identification), and [Custom Formatting](https://www.assemblyai.com/docs/speech-understanding/custom-formatting). See the task-specific docs for available options and configuration.  */
  speech_understanding?: { request?: TranslationRequestBody | SpeakerIdentificationRequestBody | CustomFormattingRequestBody | SummarizationRequestBody | ActionItemsRequestBody; response?: TranslationResponse | SpeakerIdentificationResponse | CustomFormattingResponse | SummarizationResponse | ActionItemsResponse };
  /** The status of your transcript. Possible values are queued, processing, completed, or error. */
  status: TranscriptStatus;
  /** Whether [Summarization](https://www.assemblyai.com/docs/speech-understanding/summarization) is enabled, either true or false. Deprecated - use [LLM Gateway](https://www.assemblyai.com/docs/llm-gateway/quickstart) instead for more flexible summaries. See the [updated Summarization page](https://www.assemblyai.com/docs/speech-understanding/summarization) for details.  Note: This parameter is only supported for the Universal-2 model.  */
  summarization: boolean;
  /** The generated summary of the media file, if [Summarization](https://www.assemblyai.com/docs/speech-understanding/summarization) is enabled. Deprecated - use [LLM Gateway](https://www.assemblyai.com/docs/llm-gateway/quickstart) instead for more flexible summaries. See the [updated Summarization page](https://www.assemblyai.com/docs/speech-understanding/summarization) for details. */
  summary?: string | null;
  /** The Summarization model used to generate the summary, if [Summarization](https://www.assemblyai.com/docs/speech-understanding/summarization) is enabled. Deprecated - use [LLM Gateway](https://www.assemblyai.com/docs/llm-gateway/quickstart) instead for more flexible summaries. See the [updated Summarization page](https://www.assemblyai.com/docs/speech-understanding/summarization) for details.  */
  summary_model?: string | null;
  /** The type of summary generated, if [Summarization](https://www.assemblyai.com/docs/speech-understanding/summarization) is enabled. Deprecated - use [LLM Gateway](https://www.assemblyai.com/docs/llm-gateway/quickstart) instead for more flexible summaries. See the [updated Summarization page](https://www.assemblyai.com/docs/speech-understanding/summarization) for details. */
  summary_type?: string | null;
  /** AssemblyAI-STT-3.7 generates rich transcripts that can include inline annotations such as audio event markers and speaker cues. Set to `"all"` to remove all inline annotations, or `"speaker"` to remove only speaker cues while keeping other annotations. By default, all inline annotations are removed.  Note: This parameter is only supported for the AssemblyAI-STT-3.7 model.  */
  remove_audio_tags?: "all" | "speaker" | null;
  /** The temperature that was used for the model's response. See the [Prompting Guide](https://www.assemblyai.com/docs/pre-recorded-audio/prompting) for more details.  Note: This parameter only takes effect on the AssemblyAI-STT-3.7 model.  */
  temperature?: number | null;
  /** The textual transcript of your media file */
  text?: string | null;
  /** The original textual transcript of your media file before PII redaction was applied. Only returned when `redact_pii_return_unredacted` was set to `true` on the transcription request, otherwise this field is omitted and the `text` field remains fully redacted. See [PII redaction](https://www.assemblyai.com/docs/pii-redaction) for more information.  */
  unredacted_text?: string | null;
  /** True while a request is throttled and false when a request is no longer throttled */
  throttled?: boolean | null;
  /** When multichannel or speaker_labels is enabled, a list of turn-by-turn utterance objects. See [Speaker diarization](https://www.assemblyai.com/docs/pre-recorded-audio/label-speakers) and [Multichannel transcription](https://www.assemblyai.com/docs/pre-recorded-audio/transcribe-multiple-audio-channels) for more information.  */
  utterances?: unknown[] | null;
  /** The original turn-by-turn utterance objects before PII redaction was applied. Same shape as `utterances`. Only returned when `redact_pii_return_unredacted` was set to `true` on the transcription request, otherwise this field is omitted and the `utterances` field remains fully redacted. See [PII redaction](https://www.assemblyai.com/docs/pii-redaction) for more information.  */
  unredacted_utterances?: unknown[] | null;
  /** Whether [webhook](https://www.assemblyai.com/docs/deployment/webhooks-for-pre-recorded-audio) authentication details were provided */
  webhook_auth: boolean;
  /** The header name to be sent with the transcript completed or failed [webhook](https://www.assemblyai.com/docs/deployment/webhooks-for-pre-recorded-audio) requests. Must be 1-1000 characters and contain only ASCII letters, numbers, hyphens, and underscores. Requires `webhook_auth_header_value` and `webhook_url` to also be set. */
  webhook_auth_header_name?: string | null;
  /** The status code we received from your server when delivering the transcript completed or failed [webhook](https://www.assemblyai.com/docs/deployment/webhooks-for-pre-recorded-audio) request, if a webhook URL was provided */
  webhook_status_code?: number | null;
  /** The URL to which we send [webhook](https://www.assemblyai.com/docs/deployment/webhooks-for-pre-recorded-audio) requests.  */
  webhook_url?: string | null;
  /** An array of temporally-sequential word objects, one for each word in the transcript.  */
  words?: unknown[] | null;
  /** The original temporally-sequential word objects before PII redaction was applied. Same shape as `words`. Only returned when `redact_pii_return_unredacted` was set to `true` on the transcription request, otherwise this field is omitted and the `words` field remains fully redacted. See [PII redaction](https://www.assemblyai.com/docs/pii-redaction) for more information.  */
  unredacted_words?: unknown[] | null;
  /** This parameter does not currently have any functionality attached to it. */
  acoustic_model: string;
  /** This parameter does not currently have any functionality attached to it. */
  custom_topics?: boolean | null;
  /** This parameter does not currently have any functionality attached to it. */
  language_model: string;
  /** This parameter has been replaced with the `speech_models` parameter, learn more about the `speech_models` parameter [here](https://www.assemblyai.com/docs/pre-recorded-audio/select-the-speech-model).  */
  speech_model: string | null;
  /** This parameter does not currently have any functionality attached to it. */
  speed_boost?: boolean | null;
  /** This parameter does not currently have any functionality attached to it. */
  topics?: (string)[];
  /** Translated text keyed by language code. See [Translation](https://www.assemblyai.com/docs/speech-understanding/translation) for more details. */
  translated_texts?: { language_code?: string };
};

/** The result of the Topic Detection model, if it is enabled. See [Topic Detection](https://www.assemblyai.com/docs/speech-understanding/topic-detection) for more information. */
export type TopicDetectionModelResult = {
  /** The status of the Topic Detection model. Either success, or unavailable in the rare case that the model failed. */
  status: AudioIntelligenceModelStatus;
  /** An array of results for the Topic Detection model */
  results: (TopicDetectionResult)[];
  /** The overall relevance of topic to the entire audio file */
  summary: { [key: string]: number | undefined };
};

/** An array of results for the Content Moderation model, if it is enabled. See [Content moderation](https://www.assemblyai.com/docs/content-moderation) for more information. */
export type ContentSafetyLabelsResult = {
  /** The status of the Content Moderation model. Either success, or unavailable in the rare case that the model failed. */
  status: AudioIntelligenceModelStatus;
  /** An array of results for the Content Moderation model */
  results: (ContentSafetyLabelResult)[];
  /** A summary of the Content Moderation confidence results for the entire audio file */
  summary: { [key: string]: number | undefined };
  /** A summary of the Content Moderation severity results for the entire audio file */
  severity_score_summary: { [key: string]: SeverityScoreSummary | undefined };
};

/** Chapter of the audio file */
export type Chapter = {
  /** An ultra-short summary (just a few words) of the content spoken in the chapter */
  gist: string;
  /** A single sentence summary of the content spoken during the chapter */
  headline: string;
  /** A one paragraph summary of the content spoken during the chapter */
  summary: string;
  /** The starting time, in milliseconds, for the chapter */
  start: number;
  /** The starting time, in milliseconds, for the chapter */
  end: number;
};

/** A detected entity */
export type Entity = {
  /** The type of entity for the detected entity */
  entity_type: EntityType;
  /** The text for the detected entity */
  text: string;
  /** The starting time, in milliseconds, at which the detected entity appears in the audio file */
  start: number;
  /** The ending time, in milliseconds, for the detected entity in the audio file */
  end: number;
};

/** The type of entity for the detected entity. Entity Detection returns every location reference under the single `location` value; granular location subtypes (`location_address`, `location_city`, etc.) are supported only by PII redaction. */
export type EntityType = "account_number" | "banking_information" | "blood_type" | "credit_card_cvv" | "credit_card_expiration" | "credit_card_number" | "date" | "date_interval" | "date_of_birth" | "drivers_license" | "drug" | "duration" | "email_address" | "event" | "filename" | "gender" | "gender_sexuality" | "healthcare_number" | "injury" | "ip_address" | "language" | "location" | "marital_status" | "medical_condition" | "medical_process" | "money_amount" | "nationality" | "number_sequence" | "occupation" | "organization" | "organization_medical_facility" | "passport_number" | "password" | "person_age" | "person_name" | "phone_number" | "physical_attribute" | "political_affiliation" | "religion" | "sexuality" | "statistics" | "time" | "url" | "us_social_security_number" | "username" | "vehicle_id" | "zodiac_sign";

/** The result of the Sentiment Analysis model */
export type SentimentAnalysisResult = {
  /** The transcript of the sentence */
  text: string;
  /** The starting time, in milliseconds, of the sentence */
  start: number;
  /** The ending time, in milliseconds, of the sentence */
  end: number;
  /** The detected sentiment for the sentence, one of POSITIVE, NEUTRAL, NEGATIVE */
  sentiment: Sentiment;
  /** The confidence score for the detected sentiment of the sentence, from 0 to 1 */
  confidence: number;
  /** The channel of this utterance. The left and right channels are channels 1 and 2. Additional channels increment the channel number sequentially. */
  channel?: string | null;
  /** The speaker of the sentence if [Speaker Diarization](https://www.assemblyai.com/docs/pre-recorded-audio/label-speakers) is enabled, else null */
  speaker: string | null;
};

export type Sentiment = "POSITIVE" | "NEUTRAL" | "NEGATIVE";

/** The result of the topic detection model */
export type TopicDetectionResult = {
  /** The text in the transcript in which a detected topic occurs */
  text: string;
  /** An array of detected topics in the text */
  labels?: ({ relevance: number; label: string })[];
  timestamp?: Timestamp;
};

export type ContentSafetyLabel = {
  /** The label of the sensitive topic */
  label: string;
  /** The confidence score for the topic being discussed, from 0 to 1 */
  confidence: number;
  /** How severely the topic is discussed in the section, from 0 to 1 */
  severity: number;
};

export type ContentSafetyLabelResult = {
  /** The transcript of the section flagged by the Content Moderation model */
  text: string;
  /** An array of safety labels, one per sensitive topic that was detected in the section */
  labels: (ContentSafetyLabel)[];
  /** The sentence index at which the section begins */
  sentences_idx_start: number;
  /** The sentence index at which the section ends */
  sentences_idx_end: number;
  /** Timestamp information for the section */
  timestamp: Timestamp;
};

export type SeverityScoreSummary = {
  low: number;
  medium: number;
  high: number;
};

/** An array of results for the Key Phrases model, if it is enabled. See [Key phrases](https://www.assemblyai.com/docs/speech-understanding/key-phrases) for more information. */
export type AutoHighlightsResult = {
  /** The status of the Key Phrases model. Either success, or unavailable in the rare case that the model failed. */
  status: AudioIntelligenceModelStatus;
  /** A temporally-sequential array of Key Phrases */
  results: (AutoHighlightResult)[];
};

export type AutoHighlightResult = {
  /** The total number of times the key phrase appears in the audio file */
  count: number;
  /** The total relevancy to the overall audio file of this key phrase - a greater number means more relevant */
  rank: number;
  /** The text itself of the key phrase */
  text: string;
  /** The timestamp of the of the key phrase */
  timestamps: (Timestamp)[];
};

export type TranscriptWord = {
  /** The confidence score for the transcript of this word */
  confidence: number;
  /** The starting time, in milliseconds, for the word */
  start: number;
  /** The ending time, in milliseconds, for the word */
  end: number;
  /** The text of the word */
  text: string;
  /** The channel of the word. The left and right channels are channels 1 and 2. Additional channels increment the channel number sequentially. */
  channel?: string | null;
  /** The speaker of the word if [Speaker Diarization](https://www.assemblyai.com/docs/pre-recorded-audio/label-speakers) is enabled, else null */
  speaker: string | null;
  /** The confidence score for the speaker label of this word, between 0 and 1. Only present when `speaker_options.include_speaker_confidence` is `true`. */
  speaker_confidence?: number | null;
};

export type TranscriptSentence = {
  /** The transcript of the sentence */
  text: string;
  /** The starting time, in milliseconds, for the sentence */
  start: number;
  /** The ending time, in milliseconds, for the sentence */
  end: number;
  /** The confidence score for the transcript of this sentence */
  confidence: number;
  /** An array of words in the sentence */
  words: (TranscriptWord)[];
  /** The channel of the sentence. The left and right channels are channels 1 and 2. Additional channels increment the channel number sequentially. */
  channel?: string | null;
  /** The speaker of the sentence if [Speaker Diarization](https://www.assemblyai.com/docs/pre-recorded-audio/label-speakers) is enabled, else null */
  speaker: string | null;
};

export type SentencesResponse = {
  /** The unique identifier for the transcript */
  id: string;
  /** The confidence score for the transcript */
  confidence: number;
  /** The duration of the audio file in seconds */
  audio_duration: number;
  /** An array of sentences in the transcript */
  sentences: (TranscriptSentence)[];
};

export type TranscriptParagraph = {
  /** The transcript of the paragraph */
  text: string;
  /** The starting time, in milliseconds, of the paragraph */
  start: number;
  /** The ending time, in milliseconds, of the paragraph */
  end: number;
  /** The confidence score for the transcript of this paragraph */
  confidence: number;
  /** An array of words in the paragraph */
  words: (TranscriptWord)[];
};

export type ParagraphsResponse = {
  /** The unique identifier of your transcript */
  id: string;
  /** The confidence score for the transcript */
  confidence: number;
  /** The duration of the audio file in seconds */
  audio_duration: number;
  /** An array of paragraphs in the transcript */
  paragraphs: (TranscriptParagraph)[];
};

/** Details of the transcript page. Transcripts are sorted from newest to oldest. The previous URL always points to a page with older transcripts. */
export type PageDetails = {
  /** The number of results this page is limited to */
  limit: number;
  /** The actual number of results in the page */
  result_count: number;
  /** The URL used to retrieve the current page of transcripts */
  current_url: string;
  /** The URL to the next page of transcripts. The previous URL always points to a page with older transcripts. */
  prev_url: string | null;
  /** The URL to the next page of transcripts. The next URL always points to a page with newer transcripts. */
  next_url: string | null;
};

export type TranscriptListItem = {
  /** The unique identifier for the transcript */
  id: string;
  /** The URL to retrieve the transcript */
  resource_url: string;
  /** The status of the transcript */
  status: TranscriptStatus;
  /** The date and time the transcript was created */
  created: string;
  /** The date and time the transcript was completed */
  completed: string | null;
  /** The URL to the audio file */
  audio_url: string;
  /** Error message of why the transcript failed */
  error: string | null;
};

/** A list of transcripts. Transcripts are sorted from newest to oldest. The previous URL always points to a page with older transcripts. */
export type TranscriptList = {
  /** Details of the transcript page */
  page_details: PageDetails;
  /** An array of transcripts */
  transcripts: (TranscriptListItem)[];
};

export type UploadedFile = {
  /** A URL that points to your audio file, accessible only by AssemblyAI's servers  */
  upload_url: string;
};

/** Either success, or unavailable in the rare case that the model failed */
export type AudioIntelligenceModelStatus = "success" | "unavailable";

/** Request body for [Translation](https://www.assemblyai.com/docs/speech-understanding/translation). */
export type TranslationRequestBody = {
  translation: { target_languages: (string)[]; formal?: boolean; match_original_utterance?: boolean };
};

/** Request body for [Speaker Identification](https://www.assemblyai.com/docs/speech-understanding/speaker-identification). */
export type SpeakerIdentificationRequestBody = {
  speaker_identification: { speaker_type: "role" | "name"; known_values?: (string)[]; speakers?: ({ role?: string; name?: string; description?: string; [key: string]: unknown })[] };
};

/** Request body for [Custom Formatting](https://www.assemblyai.com/docs/speech-understanding/custom-formatting). */
export type CustomFormattingRequestBody = {
  custom_formatting: { date?: string; phone_number?: string; email?: string };
};

/** Request body for [Summarization](https://www.assemblyai.com/docs/speech-understanding/summarization). */
export type SummarizationRequestBody = {
  summarization: { summary_type: "paragraph" | "bullets"; effort?: "low" | "medium" };
};

/** Request body for [Action Items](https://www.assemblyai.com/docs/speech-understanding/action-items). */
export type ActionItemsRequestBody = {
  action_items: { include_decisions?: unknown; effort?: "low" | "medium" };
};

export type TranslationResponse = {
  translation?: { status?: string };
};

export type SpeakerIdentificationResponse = {
  speaker_identification?: { mapping?: { [key: string]: string | undefined }; status?: string };
};

export type CustomFormattingResponse = {
  custom_formatting?: { mapping?: { [key: string]: string | undefined }; formatted_text?: string };
};

export type SummarizationResponse = {
  summarization?: { summary: ({ [key: string]: unknown })[]; status: string };
};

export type ActionItemsResponse = {
  action_items?: { items?: ({ [key: string]: unknown })[]; status: string };
};
