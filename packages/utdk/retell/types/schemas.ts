/** Privacy scope of an integration function. */
export type PrivacyScope = "standard" | "pci";

export type CampaignSequenceAgentBinding = {
  type: "const";
  agent_id: string;
  version?: string | number;
};

export type CampaignSequenceAttempt = {
  delay_ms: number;
  /** Voice-only; ignored on sms nodes. */
  voicemail_override?: { action: VoicemailAction; detection_prompt?: string | null } | null;
};

export type CampaignSequenceContactFieldMapping = {
  /** Contact field to set. Any contact field except phone_number and contact_memory. do_not_call can only be set to true. */
  contact_field_name: string;
  value: string | number | boolean;
};

export type CampaignSequencePromptCondition = {
  type: "prompt";
  /** Prompt condition text. Must be non-empty to launch. */
  prompt: string;
};

export type CampaignSequenceTransitionCondition = CampaignSequencePromptCondition | EquationCondition;

export type CampaignSequenceOutcome = {
  outcome_id: string;
  name: string;
  /** Target node id, or one of the exit sentinels "exit" / "successful-exit". A draft campaign may leave it empty or unresolved until launch. */
  destination_node_id: string;
  delay_ms?: number;
  transition_condition: CampaignSequenceTransitionCondition;
  contact_field_mapping?: (CampaignSequenceContactFieldMapping)[];
};

export type CampaignSequenceElseOutcome = CampaignSequenceOutcome & { transition_condition?: { type: "prompt"; prompt: "Else" } };

export type CampaignSequenceNode = {
  campaign_sequence_node_id: string;
  name: string;
  node_type: "phone_call" | "sms";
  attempts: (CampaignSequenceAttempt)[];
  outbound_agent?: CampaignSequenceAgentBinding;
  inbound_agent?: CampaignSequenceAgentBinding;
  outcomes: (CampaignSequenceOutcome)[];
  else_outcome: CampaignSequenceElseOutcome;
};

export type CampaignSequenceNodeUpdate = CampaignSequenceNode | null | null;

export type CampaignSequenceTimezoneSource = { type: "auto_detect" } | { type: "dynamic_variable"; variable_name: string } | { type: "const"; timezone: string };

export type CampaignSequenceHolidayExclusion = {
  type: "static";
  dates: (string)[];
};

/** A window on one day of the week, from start to end in minutes after midnight. 1440 is the end of the day, and start must be less than end. */
export type CampaignSequenceContactWindowRule = {
  day: DayOfWeek;
  start: number;
  end: number;
};

/** When the sequence may reach a contact, in the contact's local time. In a sequence patch, omitted fields stay unchanged and null clears exclude_holiday_dates. */
export type CampaignSequenceContactWindow = {
  /** Launch requires at least one rule. */
  rules?: (CampaignSequenceContactWindowRule)[];
  exclude_holiday_dates?: CampaignSequenceHolidayExclusion | null | null;
};

export type CampaignSequence = {
  /** The same value as the owning campaign's campaign_id. */
  campaign_sequence_id?: string;
  org_id?: string;
  start_node_id?: string;
  /** Nodes keyed by campaign_sequence_node_id. */
  nodes?: { [key: string]: CampaignSequenceNode | undefined };
  /** Outcomes evaluated on every node. */
  global_outcomes?: (CampaignSequenceOutcome)[];
  timezone_source?: CampaignSequenceTimezoneSource;
  fallback_timezone?: string;
  contact_window?: CampaignSequenceContactWindow;
  enable_double_dial?: boolean;
  enable_callback?: boolean;
  created_timestamp?: number;
  user_modified_timestamp?: number;
};

/** Sequence fields, all optional. Omitted fields stay unchanged, null clears an optional field. */
export type CampaignSequenceInput = {
  start_node_id?: string;
  /** Nodes keyed by campaign_sequence_node_id. A complete node replaces or adds that node, null deletes it, and omitted nodes remain unchanged. */
  nodes?: { [key: string]: CampaignSequenceNodeUpdate | undefined };
  global_outcomes?: (CampaignSequenceOutcome)[];
  timezone_source?: CampaignSequenceTimezoneSource;
  fallback_timezone?: string;
  contact_window?: CampaignSequenceContactWindow;
  enable_double_dial?: boolean;
  enable_callback?: boolean;
};

/** ASR provider name. */
export type AsrProvider = "azure" | "deepgram" | "soniox" | "assemblyai" | "muse";

/** STT model to pin for the custom provider. Deepgram offers nova-3 (Nova 3); vocab_specialization medical still selects Deepgram's medical model for English. Soniox offers stt-rt-v6 (Soniox v6) and stt-rt-v5 (Soniox v5). AssemblyAI offers universal-3-6-pro (Universal 3.6 Pro) and assemblyai-stt-3-7-realtime-agent (AssemblyAI 3.7 Agent). Azure offers azure-speech (Azure AI Speech). Omit to use the provider's default model. */
export type AsrModel = "nova-3" | "stt-rt-v6" | "stt-rt-v5" | "universal-3-6-pro" | "assemblyai-stt-3-7-realtime-agent" | "azure-speech";

export type PaginatedResponseBase = {
  /** Pagination key for the next page. */
  pagination_key?: string;
  /** Whether more results are available. */
  has_more: boolean;
};

export type AgentWeight = {
  /** Id of the agent to bind. Voice agents go in `inbound_agents` and `outbound_agents`, chat agents in `inbound_sms_agents` and `outbound_sms_agents`. */
  agent_id: string;
  agent_version?: AgentVersionReference;
  /** The weight of the agent. When used in a list of agents, the total weights must add up to 1. */
  weight: number;
};

/** Agent version reference. Supports a numeric version (for example 3) or a tag/environment name (for example "prod"). The string "latest" resolves to the most recently created version (the largest version number), and "latest_published" resolves to the most recently published version. When a tag is provided, resolution uses that exact tag assignment (including its dynamic variables). If the tag exists but is currently unassigned, it resolves to latest. When a numeric version, latest, or latest_published is provided, resolution applies dynamic variables from the preferred tag for that resolved version (most recently assigned), if any. */
export type AgentVersionReference = string | number;

export type CreateAgentVersionRequest = {
  /** Existing version used as the base when creating a new draft. */
  base_version: number;
};

export type PublishAgentVersionRequest = {
  version: number;
  version_description?: string;
  /** Optional title of the agent version. Used for your own reference. */
  version_title?: string;
};

export type AgentRootTagState = {
  /** Version that the tag points to. Absent when the tag follows the latest version. */
  version?: number;
  /** Dynamic variable values supplied when a call uses this tag. */
  dynamic_variables?: { [key: string]: string | undefined };
};

export type AgentRootTagUpdate = {
  /** Version for the tag to point to. Set to null to make the tag follow the latest version. If omitted, the tag keeps its current version. */
  version?: number | null;
  /** Dynamic variable values supplied when a call uses this tag. Replaces all of the tag's current values. Set to null to remove them. If omitted, the tag keeps its current values. */
  dynamic_variables?: { [key: string]: string | undefined } | null;
};

export type AgentRootResponse = {
  /** Unique id of the agent. */
  agent_id: string;
  /** Whether the agent is currently suspended. */
  is_suspended: boolean;
  /** Environment tags for this agent, keyed by tag name. Every agent has prod and staging tags. */
  tags: { [key: string]: AgentRootTagState | undefined };
  /** User modification timestamp (milliseconds since epoch). Either the time of last update or creation if no updates available. */
  user_modified_timestamp: number;
};

export type UpdateAgentRootRequest = {
  /** Environment tags to add, change, or delete, keyed by tag name. Set a tag to an object to add or change it, or to null to delete it. Tags you leave out stay as they are. The prod and staging tags cannot be deleted. An agent can have up to 10 tags. Tag names must be 1-20 characters, start with a lowercase letter, use only lowercase letters, digits, underscores, or hyphens, and cannot be "latest", "latest_published", or "v" followed only by digits, such as "v2". */
  tags?: { prod?: AgentRootTagUpdate; staging?: AgentRootTagUpdate; [key: string]: AgentRootTagUpdate | null | null | AgentRootTagUpdate | undefined };
};

/** Override configuration for agent, retell LLM, or conversation flow settings for a specific call. */
export type AgentOverrideRequest = {
  /** Override agent configuration settings. Any properties specified here will override the base agent configuration for this call. If a Retell LLM or Conversation Flow response engine is specified without a version, it uses the latest version. */
  agent?: AgentRequest;
  /** Override Retell LLM configuration settings. Only applicable when using Retell LLM as the response engine. Supported attributes - model_config, knowledge_base_ids, kb_config, start_speaker, begin_after_user_silence_ms, begin_message, allow_begin_message_interruption, general_tools. A model_config override can set backup to null to remove it for this call, but cannot switch a speech-to-speech LLM to a cascading model. */
  retell_llm?: RetellLlmOverride;
  /** Override conversation flow configuration settings. Only applicable when using conversation flow as the response engine. Supported attributes - model_config, knowledge_base_ids, kb_config, start_speaker, begin_after_user_silence_ms. A model_config override can set backup to null to remove it for this call. */
  conversation_flow?: ConversationFlowOverride;
};

/** Override settings for this chat session. Supplied overrides are saved when the chat is created and do not modify the saved agent or response engine. Swapped agents use their own settings. */
export type ChatAgentOverrideRequest = {
  /** Override chat agent settings for this session. Only Retell LLM and conversation flow response engines are supported. An overridden response engine without a version uses its latest version, resolved when the chat is created. */
  agent?: ChatAgentRequest;
  retell_llm?: ChatRetellLlmOverride;
  conversation_flow?: ChatConversationFlowOverride;
};

/** Model settings for this chat. Omitted settings are inherited. type is required when primary is supplied. Chat supports cascading text models without a backup model. */
export type ChatModelConfig = {
  type?: "cascading";
  primary?: TextModelRef;
  temperature?: ModelTemperature;
  /** Set to null to remove an inherited backup model. */
  backup?: null | null;
};

/** Settings for this chat's Retell LLM response engine. Prompts and tools cannot be overridden. */
export type ChatRetellLlmOverride = {
  model_config?: ChatModelConfig;
  /** Replaces the engine's knowledge base IDs. Omit to inherit them, or set to null or an empty array to clear them. */
  knowledge_base_ids?: (string)[] | null;
  /** Replaces the retrieval settings. Omitted keys use defaults of 3 for top_k and 0.6 for filter_score. Null resets to these defaults. */
  kb_config?: KbConfig | null | null;
  /** Who starts the chat. */
  start_speaker?: "user" | "agent";
  /** First message from the agent. Null generates the opening message dynamically; an empty string waits for the user to speak first. */
  begin_message?: string | null;
};

/** Settings for this chat's conversation flow response engine. Nodes, prompts, and tools cannot be overridden. Node knowledge bases remain additive, and node retrieval settings take precedence. */
export type ChatConversationFlowOverride = {
  model_config?: ChatModelConfig;
  /** Replaces the flow's knowledge base IDs. Omit to inherit them, or set to null or an empty array to clear them. Node knowledge bases are unaffected. */
  knowledge_base_ids?: (string)[] | null;
  /** Replaces the flow's retrieval settings. Omitted keys use defaults of 3 for top_k and 0.6 for filter_score. Null resets to these defaults. */
  kb_config?: KbConfig | null | null;
  /** Who starts the chat. */
  start_speaker?: "user" | "agent";
};

/** Contact memory settings for phone calls and SMS chats. Creating an agent defaults enable_update to false and enable_read to true. Updates only change the supplied flags; omitted flags stay unchanged and an empty object has no effect. Set a flag to false to disable it. The configuration cannot be cleared. Existing agents without this configuration have both disabled. */
export type ContactMemoryConfig = {
  /** Rewrite the contact memory after each conversation. Cannot be enabled for payment agents. Requires storing conversation data. Chat agents must also have end_chat_after_silence_ms set. */
  enable_update?: boolean;
  /** Automatically add saved contact memory to the agent prompt. Skippable nodes can use answers from the current conversation even when this setting is disabled. Contact dynamic variables, including contact_memory, remain available regardless of this setting. */
  enable_read?: boolean;
};

export type AgentRequest = {
  /** The Response Engine to attach to the agent. It is used to generate responses for the agent. You need to create a Response Engine first before attaching it to an agent. */
  response_engine?: ResponseEngine;
  /** The name of the agent. Only used for your own reference. */
  agent_name?: string | null;
  /** Optional description of the agent version. Used for your own reference and documentation. */
  version_description?: string | null;
  /** Optional title of the agent version. Used for your own reference. */
  version_title?: string | null;
  /** Unique voice id used for the agent. Use a `voice_id` from list-voices, or one returned by clone-voice or add-community-voice. */
  voice_id?: string;
  /** Select the voice model used for the selected voice. Each provider has a set of available voice models. Set to null to remove voice model selection, and default ones will apply. Check out dashboard for more details of each voice model. */
  voice_model?: "eleven_flash_v2" | "eleven_flash_v2_5" | "eleven_multilingual_v2" | "eleven_v3" | "eleven_v3_conversational" | "eleven_v4" | "eleven_v4_turbo" | "sonic-3" | "sonic-3-latest" | "sonic-3.5" | "sonic-3.6" | "tts-1" | "gpt-4o-mini-tts" | "speech-02-turbo" | "speech-2.8-turbo" | "s2-pro" | "s2.1-pro" | "drama-3" | "s3-pro" | "inworld-tts-2" | "inworld-tts-2-flash" | null | null;
  /** When TTS provider for the selected voice is experiencing outages, we would use fallback voices listed here for the agent. Voice id and the fallback voice ids must be from different TTS providers. The system would go through the list in order, if the first one in the list is also having outage, it would use the next one. Set to null to remove voice fallback for the agent. */
  fallback_voice_ids?: (string)[] | null;
  /** Controls how stable the voice is. Value ranging from [0,2]. Lower value means more stable, and higher value means more variant speech generation. Check the dashboard to see what provider supports this feature. If unset, default value 1 will apply. */
  voice_temperature?: number;
  /** Controls speed of voice. Value ranging from [0.5,2]. Lower value means slower speech, while higher value means faster speech rate. If unset, default value 1 will apply. */
  voice_speed?: number;
  /** If set to true, will enable dynamic voice speed adjustment based on the user's speech rate and conversation context. If unset, default value false will apply. */
  enable_dynamic_voice_speed?: boolean;
  /** If set to true, the agent will dynamically adjust how quickly it responds based on the user's speech rate and past turn-taking behavior in the call. If unset, default value false will apply. */
  enable_dynamic_responsiveness?: boolean;
  /** If set, will control the volume of the agent. Value ranging from [0,2]. Lower value means quieter agent speech, while higher value means louder agent speech. If unset, default value 1 will apply. */
  volume?: number;
  /** Master toggle for expressive mode. When true, the agent may add expressive voice tags to the audio it generates. Only applicable for platform voices. If unset, defaults to false. */
  enable_expressive_mode?: boolean;
  /** The expressive voice tags Retell pre-teaches the model to use when enable_expressive_mode is true. Custom tags defined in the system prompt are still allowed. If empty, the agent follows general expressive guidance without a fixed tag set. */
  expressive_emotion_tags?: ("empathetic" | "excited" | "happy" | "curious" | "surprised" | "sigh" | "clear throat" | "pause" | "long pause" | "emphasis")[];
  /** Custom expressive voice guidance to use instead of the default Retell expressive prompt when enable_expressive_mode is true. If omitted or blank, the default expressive prompt will be used. */
  expressive_mode_prompt?: string | null;
  /** Controls how responsive is the agent. Value ranging from [0,1]. Lower value means less responsive agent (wait more, respond slower), while higher value means faster exchanges (respond when it can). If unset, default value 1 will apply. */
  responsiveness?: number;
  /** Controls how sensitive the agent is to user interruptions. Value ranging from [0,1]. Lower value means it will take longer / more words for user to interrupt agent, while higher value means it's easier for user to interrupt agent. If unset, default value 1 will apply. When this is set to 0, agent would never be interrupted. */
  interruption_sensitivity?: number;
  /** Controls whether the agent would backchannel (agent interjects the speaker with phrases like "yeah", "uh-huh" to signify interest and engagement). Backchannel when enabled tends to show up more in longer user utterances. If not set, agent will not backchannel. */
  enable_backchannel?: boolean;
  /** Only applicable when enable_backchannel is true. Controls how often the agent would backchannel when a backchannel is possible. Value ranging from [0,1]. Lower value means less frequent backchannel, while higher value means more frequent backchannel. If unset, default value 0.8 will apply. */
  backchannel_frequency?: number;
  /** Only applicable when enable_backchannel is true. A list of words that the agent would use as backchannel. If not set, default backchannel words will apply. Check out [backchannel default words](/agent/interaction-configuration#backchannel) for more details. Note that certain voices do not work too well with certain words, so it's recommended to experiment before adding any words. */
  backchannel_words?: (string)[] | null;
  /** If set (in milliseconds), will trigger a reminder to the agent to speak if the user has been silent for the specified duration after some agent speech. Must be a positive number. If unset, default value of 10000 ms (10 s) will apply. */
  reminder_trigger_ms?: number;
  /** If set, controls how many times agent would remind user when user is unresponsive. Must be a non negative integer. If unset, default value of 1 will apply (remind once). Set to 0 to disable agent from reminding. */
  reminder_max_count?: number;
  /** If set, will add ambient environment sound to the call to make experience more realistic. Currently supports the following options:  - `coffee-shop`: Coffee shop ambience with people chatting in background. [Listen to Ambience](https://retell-utils-public.s3.us-west-2.amazonaws.com/coffee-shop.wav) - `convention-hall`: Convention hall ambience, with some echo and people chatting in background. [Listen to Ambience](https://retell-utils-public.s3.us-west-2.amazonaws.com/convention-hall.wav) - `summer-outdoor`: Summer outdoor ambience with cicada chirping. [Listen to Ambience](https://retell-utils-public.s3.us-west-2.amazonaws.com/summer-outdoor.wav) - `mountain-outdoor`: Mountain outdoor ambience with birds singing. [Listen to Ambience](https://retell-utils-public.s3.us-west-2.amazonaws.com/mountain-outdoor.wav) - `static-noise`: Constant static noise. [Listen to Ambience](https://retell-utils-public.s3.us-west-2.amazonaws.com/static-noise.wav) - `call-center`: Call center work noise. [Listen to Ambience](https://retell-utils-public.s3.us-west-2.amazonaws.com/call-center.wav) - `custom`: Uploaded audio selected by `custom_ambient_sound_asset_id`, looped for the call. Set to `null` to remove ambient sound from this agent.  */
  ambient_sound?: "coffee-shop" | "convention-hall" | "summer-outdoor" | "mountain-outdoor" | "static-noise" | "call-center" | "custom" | null | null;
  /** Asset ID of the uploaded background audio. Required when `ambient_sound` is `custom`. Must reference an audio asset owned by the organization, uploaded through create-asset. Omitted fields preserve the existing selection. Switching to a preset or setting `ambient_sound` to null clears this reference. */
  custom_ambient_sound_asset_id?: string | null;
  /** If set, will control the volume of the ambient sound. Value ranging from [0,2]. Lower value means quieter ambient sound, while higher value means louder ambient sound. If unset, default value 1 will apply. */
  ambient_sound_volume?: number;
  /** Specifies what language(s) the agent will operate in. Accepts either a single locale (e.g. `en-US`) or an array of locales for multilingual agents (e.g. `["en-US","es-ES"]`). If unset, defaults to `en-US`. */
  language?: Language | (Language)[];
  /** The webhook for agent to listen to call events. See what events it would get at [webhook doc](/features/webhook). If set, will binds webhook events for this agent to the specified url, and will ignore the account level webhook for this agent. Set to `null` to remove webhook url from this agent. */
  webhook_url?: string | null;
  /** Which webhook events this agent should receive. If not set, defaults to call_started, call_ended, call_analyzed. */
  webhook_events?: ("call_started" | "call_ended" | "call_analyzed" | "transcript_updated" | "transfer_started" | "transfer_bridged" | "transfer_cancelled" | "transfer_ended")[] | null;
  /** The timeout for the webhook in milliseconds. If not set, default value of 10000 will apply. */
  webhook_timeout_ms?: number;
  /** Provide a customized list of keywords to bias the transcriber model, so that these words are more likely to get transcribed. Commonly used for names, brands, street, etc. Entries may reference dynamic variables with `{{variable}}` syntax. */
  boosted_keywords?: (string)[] | null;
  contact_memory_config?: ContactMemoryConfig;
  /** Granular setting to manage how Retell stores sensitive data (transcripts, recordings, logs, etc.). This replaces the deprecated `opt_out_sensitive_data_storage` field. - `everything`: Store all data including transcripts, recordings, and logs. - `everything_except_pii`: Store data without PII when PII is detected. - `basic_attributes_only`: Store only basic attributes; no transcripts/recordings/logs. If not set, default value of "everything" will apply.  */
  data_storage_setting?: "everything" | "everything_except_pii" | "basic_attributes_only";
  /** Number of days to retain call/chat data before automatic deletion. Must be between 1 and 730 days. If not set, data is retained forever (no automatic deletion). */
  data_storage_retention_days?: number | null;
  /** Whether this agent opts in for signed URLs for public logs and recordings. When enabled, the generated URLs will include security signatures that restrict access and automatically expire after 24 hours. */
  opt_in_signed_url?: boolean;
  /** The expiration time for the signed url in milliseconds. Only applicable when opt_in_signed_url is true. If not set, default value of 86400000 (24 hours) will apply. */
  signed_url_expiration_ms?: number | null;
  /** A list of words / phrases and their pronunciation to be used to guide the audio synthesize for consistent pronunciation. Check the dashboard to see what provider supports this feature. Set to null to remove pronunciation dictionary from this agent. */
  pronunciation_dictionary?: ({ word: string; alphabet: "ipa" | "cmu" | "pinyin" | "jyutping"; phoneme: string })[] | null;
  /** If set to true, the agent recognizes requests to stop calling or contacting the user, confirms once, and on a clear yes ends the call with disconnection reason user_requested_dnc and sets do_not_call to true on the contact for the user's phone number. If unset, default value false will apply. */
  enable_dnc_detection?: boolean;
  /** If users stay silent for a period after agent speech, end the call. The minimum value allowed is 10,000 ms (10 s). By default, this is set to 600000 (10 min). */
  end_call_after_silence_ms?: number;
  /** Maximum allowed length for the call, will force end the call if reached. The minimum value allowed is 60,000 ms (1 min), and maximum value allowed is 7,200,000 (2 hours). By default, this is set to 3,600,000 (1 hour). */
  max_call_duration_ms?: number;
  /** If this option is set, the call will try to detect voicemail in the first 3 minutes of the call. Actions defined (hangup, or leave a message) will be applied when the voicemail is detected. Set this to null to disable voicemail detection. */
  voicemail_option?: { action: VoicemailAction; detection_prompt?: string | null } | null;
  /** If this option is set, the call will try to detect IVR in the first 3 minutes of the call. Actions defined will be applied when the IVR is detected. Set this to null to disable IVR detection. */
  ivr_option?: { action: IvrAction; detection_prompt?: string | null } | null;
  call_screening_option?: CallScreeningOption;
  /** Post call analysis data to extract from the call. This data will augment the pre-defined variables extracted in the call analysis. This will be available after the call ends. */
  post_call_analysis_data?: (PostCallAnalysisData)[] | null;
  /** The model to use for post call analysis. Defaults to tell-1 when the agent is created without one. */
  post_call_analysis_model?: NullableLlmModel;
  /** If set, will delay the first message by the specified amount of milliseconds, so that it gives user more time to prepare to take the call. Valid range is [0, 5000]. If not set or set to 0, agent will speak immediately. Only applicable when agent speaks first. */
  begin_message_delay_ms?: number;
  /** If set, the phone ringing will last for the specified amount of milliseconds. This applies for both outbound call ringtime, and call transfer ringtime. Default to 30000 (30 s). Valid range is [5000, 300000]. */
  ring_duration_ms?: number;
  /** If set, determines whether speech to text should focus on latency or accuracy. Default to fast mode. When set to custom, custom_stt_config must be provided. */
  stt_mode?: "fast" | "accurate" | "custom";
  /** Custom STT configuration. Only used when stt_mode is set to custom. */
  custom_stt_config?: { provider: AsrProvider; endpointing_ms: number; model?: AsrModel } | null;
  /** If set, determines the vocabulary set to use for transcription. This setting only applies for English agents, for non English agent, this setting is a no-op. Default to general. */
  vocab_specialization?: "general" | "medical";
  /** If set to true, DTMF input will be accepted and processed. If false, any DTMF input will be ignored. Default to true. */
  allow_user_dtmf?: boolean;
  /** If set to true, DTMF input will interrupt the agent even when interruption_sensitivity is 0. Can be overridden per conversation or subagent node. Default to false. */
  allow_dtmf_interruption?: boolean;
  user_dtmf_options?: { digit_limit?: number | null; termination_key?: string | null; timeout_ms?: number } | null;
  /** If set, determines what denoising mode to use. Use "no-denoise" to bypass all audio denoising. Default to noise-cancellation. */
  denoising_mode?: "no-denoise" | "noise-cancellation" | "noise-and-background-speech-cancellation";
  /** Controls the enhancement level for background voice cancellation. Set to 0 to bypass background voice cancellation without BVC charges. Value ranging from [0,1]. Only applicable when denoising_mode is noise-and-background-speech-cancellation. Defaults to 0.8 if no value is configured. Set to null to clear the configured value. Omitting this field preserves the existing value. */
  denoising_enhancement_level?: number | null;
  /** Configuration for PII scrubbing from transcripts and recordings. */
  pii_config?: PiiConfig;
  /** Configuration for guardrail checks to detect and prevent prohibited topics in agent output and user input. */
  guardrail_config?: GuardrailConfig;
  /** Enable and customize handbook prompts. Sending this field replaces the complete handbook configuration. */
  handbook_config?: VoiceHandbookConfig;
  /** Whether to rewrite generated responses with the separately billed colloquial model. This setting is independent of handbook selection and is not supported for speech-to-speech response engines. Defaults to false. */
  enable_colloquial_model?: boolean;
  /** IANA timezone for the agent (e.g. America/New_York). Defaults to America/Los_Angeles if not set. */
  timezone?: string | null;
  /** Integration (Agent Functions) tools run as a dependency graph during session setup, before the agent's first message. Outputs are injected as dynamic variables. On calls the graph gets one minute unless an outbound caller will be dialed after setup, in which case it gets five minutes. Past that session initialization continues and any remaining tools finish in the background, so their outputs no longer reach the agent's prompt. Set to null to clear. */
  pre_session_tools?: (PreSessionTool)[] | null;
  /** Integration (Agent Functions) tools run as a dependency graph during teardown, after post-call analysis. Each tool can be gated by a condition. On calls the graph is stopped after five minutes so teardown can finish. Set to null to clear. */
  post_session_tools?: (PostSessionTool)[] | null;
};

export type AgentVersionSummary = {
  /** Version number of the agent. */
  version: number;
  /** Whether the agent version is published. */
  is_published: boolean;
  /** Optional title of the agent version. */
  version_title?: string;
  /** Optional description of the agent version. */
  version_description?: string;
  /** Version that this agent version was based on. */
  base_version?: number;
  /** Last modification timestamp in milliseconds since epoch. */
  last_modification_timestamp: number;
};

export type AgentResponse = { agent_id: string; version: number; base_version?: number | null; assigned_tags?: (string)[]; is_published?: boolean; is_transfer_agent?: boolean } & AgentRequest & { last_modification_timestamp: number };

/** Filters for listing agents. All provided filters are connected with AND. */
export type AgentListFilter = {
  channel?: StringFilter & { op?: "eq"; value?: "voice" | "chat" };
  /** Case-insensitive substring search over agent name, plus substring search over agent id. */
  query?: string;
  /** Filter by whether the agent is a transfer agent. */
  is_transfer_agent?: BooleanFilter;
};

export type AgentListItemResponse = {
  /** Unique id of agent. */
  agent_id: string;
  /** Whether the agent is currently suspended. */
  is_suspended: boolean;
  /** The name of the agent. Only used for your own reference. */
  agent_name: string;
  channel: "voice" | "chat";
  /** User modification timestamp (milliseconds since epoch). Either the time of last update or creation if no updates available. */
  user_modified_timestamp: number;
  /** Environment tags for this agent, keyed by tag name. */
  tags: { [key: string]: AgentRootTagState | undefined };
  /** Whether the agent is a transfer agent used for agentic warm transfer. */
  is_transfer_agent?: boolean;
};

export type AgentSwapNode = NodeBase & { type: "agent_swap"; agent_id: string; agent_version?: AgentVersionReference; post_call_analysis_setting: PostCallAnalysisSetting; webhook_setting?: AgentSwapWebhookSetting; keep_current_voice?: boolean; keep_current_language?: boolean; use_swap_agent_max_duration?: boolean; edge: TransferFailedEdge; speak_during_execution?: boolean; instruction?: NodeInstruction };

export type AgentSwapTool = {
  /** Name of the tool. Must be unique within all tools available to LLM at any given time (general tools + state tools + state edges). */
  name: string;
  type: "agent_swap";
  /** Describes what the tool does, sometimes can also include information about when to call the tool. */
  description?: string;
  /** The id of the agent to swap to, or a dynamic variable like {{target_agent_id}}. */
  agent_id: string;
  /** The version of the agent to swap to. If not specified, will use the latest version. */
  agent_version?: AgentVersionReference;
  speak_during_execution?: boolean;
  /** The message for the agent to speak when executing agent swap. */
  execution_message_description?: string;
  /** Type of execution message. "prompt" means the agent will use execution_message_description as a prompt to generate the message. "static_text" means the agent will speak the execution_message_description directly. Defaults to "prompt". */
  execution_message_type?: "prompt" | "static_text";
  /** Post call analysis setting for the agent swap. */
  post_call_analysis_setting: PostCallAnalysisSetting;
  /** Webhook setting for the agent swap, defaults to only source. */
  webhook_setting?: AgentSwapWebhookSetting;
  /** If true, keep the current voice and ambient sound settings when swapping agents. Otherwise, use the destination agent's voice and ambient sound settings. Defaults to false. */
  keep_current_voice?: boolean;
  /** If true, keep the current language when swapping agents. Defaults to false. */
  keep_current_language?: boolean;
  /** If true, restart the max call duration timer at the swap using the destination agent's max_call_duration_ms, capped so the whole call never exceeds 2 hours. Otherwise, the timer already running is left unchanged. Voice calls only. Defaults to false. */
  use_swap_agent_max_duration?: boolean;
};

export type AgentSwapWebhookSetting = "both_agents" | "only_destination_agent" | "only_source_agent";

export type AnalysisData = StringAnalysisData | EnumAnalysisData | BooleanAnalysisData | NumberAnalysisData;

/** Post-call analysis item (custom data or voice preset). Use for voice agent post_call_analysis_data; validates only call presets (call_summary, call_successful, user_sentiment). */
export type PostCallAnalysisData = AnalysisData | CallPresetAnalysisData;

/** Post-chat analysis item (custom data or chat preset). Use for chat agent post_chat_analysis_data; validates only chat presets (chat_summary, chat_successful, user_sentiment). */
export type PostChatAnalysisData = AnalysisData | ChatPresetAnalysisData;

export type BatchCallResponse = {
  /** Unique id of the batch call. */
  batch_call_id: string;
  name: string;
  from_number: string;
  scheduled_timestamp: number;
  /** Number of tasks within the batch call */
  total_task_count: number;
  /** Canonicalized minutes-based time windows. Present only if specified when the batch call was created or updated. See CallTimeWindow for format details ([startMin, endMin) in local minutes; no cross-midnight). */
  call_time_window?: CallTimeWindow;
};

export type BatchCallTask = {
  /** The number you want to call, in E.164 format. If using a number purchased from Retell, only US numbers are supported as destination. */
  to_number: string;
  /** If true, the e.164 validation will be ignored for the from_number. This can be useful when you want to dial to internal pseudo numbers. This only applies when you are using custom telephony and does not apply when you are using Retell Telephony. If omitted, the default value is false. */
  ignore_e164_validation?: boolean;
  /** For this particular call, override the agent used with this agent id. This does not bind the agent to this number, this is for one time override. */
  override_agent_id?: string;
  /** For this particular call, override the agent version used with this version. This does not bind the agent to this number, this is for one time override. */
  override_agent_version?: AgentVersionReference;
  /** For this particular call, override agent configuration with these settings. This allows you to customize agent behavior for individual calls without modifying the base agent. */
  agent_override?: AgentOverrideRequest;
  /** Add optional dynamic variables in key value pairs of string that injects into your Response Engine prompt and tool description. Only applicable for Response Engine. */
  retell_llm_dynamic_variables?: { [key: string]: string | undefined };
  /** An arbitrary object for storage purpose only. You can put anything here like your internal customer id associated with the call. Not used for processing. You can later get this field from the call object. */
  metadata?: { [key: string]: unknown };
  /** Add optional custom SIP headers to the call. */
  custom_sip_headers?: { [key: string]: string | undefined };
};

/** Contact filter, same shape as list-contacts filter_criteria. All keys optional and AND'd together. */
export type ContactFilterCriteria = {
  contact_id?: StringFilter;
  phone_number?: StringFilter;
  external_id?: StringFilter | PresentFilter;
  do_not_call?: BooleanFilter;
  /** Match contacts that have any of the listed tag IDs. */
  contact_tag_ids?: EnumFilter;
  last_conversation_timestamp?: NumberFilter | RangeFilter;
  custom_fields?: (CustomFieldFilter)[];
};

/** Counts keyed by area code, regular, or toll_free. Area codes are digit strings, so leading zeros are preserved. Omit a selection that buys no numbers. */
export type CampaignNumberAutoFillCountry = {
  /** Regular numbers with no area-code preference. */
  regular?: number;
  /** Toll-free numbers with no prefix preference. */
  toll_free?: number;
  [key: string]: number | undefined;
};

/** Counts keyed by ISO 3166-1 alpha-2 country code, then by area code, regular, or toll_free. Only US and CA are supported. The counts total at most 3000 numbers. */
export type CampaignNumberAutoFillConfig = {
  US?: CampaignNumberAutoFillCountry;
  CA?: CampaignNumberAutoFillCountry;
};

export type CampaignNumberPoolEntry = {
  /** Countries and area codes this number serves. */
  coverage: ({ country: string; area_codes: (string)[] })[];
  /** Whether this number also serves leads no coverage entry covers. */
  others?: boolean;
};

/** The numbers the campaign dials from, how it picks one, and how fast it dials. On update an omitted field is kept and null clears it. */
export type CampaignNumberConfig = {
  /** Source numbers to dial from, keyed by number. Every number must be owned by this organization. At most 3000 entries. */
  number_pool?: { [key: string]: CampaignNumberPoolEntry | undefined } | null;
  number_rotation_mode?: "round_robin" | "local_presence" | null | null;
  /** Numbers to buy for number_pool. Saving this does not buy them; call purchase-campaign-numbers. */
  number_auto_fill_config?: CampaignNumberAutoFillConfig | null;
  /** Concurrent calls this campaign may hold. Absent means no per-campaign reservation and org limits apply. */
  max_concurrency?: number | null;
  /** Calls per second, keyed by telephony provider. */
  max_cps_by_provider?: { [key: string]: number | undefined } | null;
};

export type CampaignContactValidationConfig = {
  /** Exclude contacts marked do not call in Retell Contacts. */
  internal_dnc?: boolean;
  /** Do-not-call registry scrub scope. */
  dnc?: { federal?: boolean; states?: boolean };
  /** Mobile is never filterable. */
  line_type?: { filter_landline?: boolean; filter_voip?: boolean };
  /** Cross-check against TCPA litigation databases. */
  tcpa?: boolean;
  rnd?: { consent_age_days: number };
  /** Extra contact fields to dedup on. */
  additional_dedup?: (string)[];
};

export type CampaignContactStage = "pending_validation" | "enrolled" | "enroll_failed" | "in_progress" | "completed" | "stopped" | "failed";

/** Why the contact failed, present when stage is enroll_failed or failed. New values may be added; treat an unknown value as a generic failure. */
export type CampaignContactFailedReason = "duplicated" | "do_not_call" | "federal_dnc" | "area_code_not_subscribed" | "state_dnc" | "tcpa_litigator" | "landline" | "voip" | "reassigned_number" | "validation_timeout" | "invalid_destination" | "destination_not_allowed" | "restricted_destination" | "invalid_agent_type" | "agent_audit_failed" | "no_number_available" | "agent_not_found";

export type CampaignContact = {
  campaign_contact_id: string;
  contact_id: string;
  phone_number: string;
  stage: CampaignContactStage;
  failed_reason?: CampaignContactFailedReason;
  current_node_id?: string;
  /** When the next call or message is due, as a Unix timestamp in milliseconds. Present only while the contact is enrolled and waiting for that attempt; absent once the attempt is picked up and on every terminal stage. */
  next_attempt_timestamp?: number;
  /** Whether any step of the campaign has reached out to this contact on any channel, answered or not. */
  contacted?: boolean;
  /** Whether the contact engaged with any step on any channel: a person answered a call (voicemail excluded) or replied to a message. */
  connected?: boolean;
  created_timestamp: number;
  modified_timestamp: number;
};

export type CampaignContactNodeHistory = {
  node_id: string;
  attempt_count?: number;
  outcome_id?: string;
};

export type CampaignContactCallRecord = {
  type: "call";
  node_id: string;
  /** Absent on an inbound call, which is no attempt. */
  attempt_index?: number;
  start_timestamp?: number;
  call_id: string;
  call_status: "registered" | "ongoing" | "ended" | "error" | "not_connected";
  disconnection_reason?: DisconnectionReason;
  duration_ms?: number;
  is_double_dial?: boolean;
  /** Dialed at the time the lead asked to be called back. */
  is_callback?: boolean;
  /** Outcome this call settled its node with. Absent when it produced none, such as an unanswered call. */
  outcome_id?: string;
};

export type CampaignContactChatRecord = {
  type: "chat";
  node_id: string;
  attempt_index: number;
  start_timestamp: number;
  chat_id: string;
  chat_status?: "ongoing" | "ended" | "error";
  /** Outcome this chat settled its node with. Absent when it produced none, such as a chat the lead never replied to. */
  outcome_id?: string;
};

export type CampaignContactConversationRecord = CampaignContactCallRecord | CampaignContactChatRecord;

export type CampaignContactDetail = CampaignContact & { node_history: (CampaignContactNodeHistory)[]; conversation_history: (CampaignContactConversationRecord)[] };

/** Filter criteria for campaign contacts. All conditions are implicitly connected with AND. */
export type CampaignContactFilter = {
  campaign_contact_id?: StringFilter;
  contact_id?: StringFilter;
  phone_number?: StringFilter;
  stage?: EnumFilter & { value?: unknown };
  failed_reason?: EnumFilter & { value?: unknown };
  current_node_id?: StringFilter;
  contacted?: BooleanFilter;
  connected?: BooleanFilter;
  created_timestamp?: NumberFilter | RangeFilter;
};

/** Contacts the campaign never enrolls, whatever enrollment_filter matches. Conditions are connected with OR. */
export type CampaignContactExclusionFilter = {
  /** Contacts de-selected from filter-driven enrollment, at most 1,000. */
  contact_id?: EnumFilter & { value?: unknown };
  /** Skip phone numbers matching any of these entries. */
  campaign?: (CampaignHistoryFilter)[];
};

/** Phone numbers enrolled in a campaign, optionally narrowed by whether the campaign contacted or connected with them. Conditions are connected with AND. */
export type CampaignHistoryFilter = {
  campaign_id: string;
  /** Whether any step of the campaign reached out to the number on any channel, answered or not. */
  contacted?: BooleanFilter;
  /** Whether the number engaged with any step of the campaign on any channel: a person answered a call (voicemail excluded) or replied to a message. */
  connected?: BooleanFilter;
};

/** Which contacts the campaign enrolls. */
export type CampaignContactSource = {
  type: "contact";
  enrollment_filter: ContactFilterCriteria;
  exclusion_filter?: CampaignContactExclusionFilter;
};

/** Filter criteria for campaigns. All conditions are implicitly connected with AND. */
export type CampaignFilter = {
  status?: EnumFilter & { value?: unknown };
  created_timestamp?: NumberFilter | RangeFilter;
};

export type ListCampaignContactsRequest = {
  limit?: number;
  sort_order?: "asc" | "desc";
  /** Cursor returned by a previous list response. */
  pagination_key?: string;
  filter_criteria?: CampaignContactFilter;
};

export type CampaignContactListResponse = PaginatedResponseBase & { items: (CampaignContact)[]; total: number };

export type CampaignResponse = {
  /** Unique id of the campaign. */
  campaign_id: string;
  /** Name of the campaign. */
  name: string;
  campaign_type: "one_time" | "always_on";
  /** launching lasts from launch until enrollment ends, when the campaign becomes running or scheduled. stopped and completed are terminal. Re-running a campaign means duplicating it. */
  status: "draft" | "launching" | "scheduled" | "running" | "paused" | "stopped" | "completed";
  /** Creation-wizard page the draft is parked on. Present only while status is draft, and only a bookmark - the server does not enforce step ordering. */
  draft_step?: "contacts" | "validation" | "setup" | "sequence" | "review";
  number_config?: CampaignNumberConfig;
  campaign_contact_validation_config?: CampaignContactValidationConfig;
  contact_source?: CampaignContactSource;
  /** When the campaign is armed to start, as a Unix timestamp in milliseconds. Written once by launch, so it is absent while the campaign is a draft. */
  scheduled_timestamp?: number;
  created_timestamp: number;
  user_modified_timestamp: number;
};

/** A campaign with its sequence, as create-campaign, get-campaign and update-campaign return it. list-campaign returns CampaignResponse. */
export type CampaignWithSequenceResponse = CampaignResponse & { sequence: CampaignSequence };

export type BooleanAnalysisData = {
  /** Type of the variable to extract. */
  type: "boolean";
  /** Name of the variable. */
  name: string;
  /** Description of the variable. */
  description: string;
  /** Whether this data is required. Defaults to true. If true and the data is not extracted, the call will be marked as unsuccessful. Set to false to let the field stay empty when the call has no applicable value; this is the "Allow empty value" setting in the dashboard. */
  required?: boolean;
  /** Instruction for deciding whether to populate this field. Only used when required is false. */
  conditional_prompt?: string;
};

export type BranchNode = NodeBase & { type: "branch"; edges?: (NodeEdge)[]; else_edge: ElseEdge; finetune_transition_examples?: (NodeFinetuneTransitionExample)[] };

export type BridgeTransferNode = NodeBase & { type: "bridge_transfer"; speak_during_execution?: boolean; instruction?: NodeInstruction };

export type BridgeTransferTool = {
  type: "bridge_transfer";
  /** Name of the tool. Must be unique within all tools available to LLM at any given time (general tools + state tools + state transitions). Must be consisted of a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 64 (no space allowed). */
  name: string;
  /** Describes what the tool does. This tool is only available to transfer agents (agents with isTransferAgent set to true) in agentic warm transfer mode. When invoked, it bridges the original caller to the transfer target and ends the transfer agent call. */
  description?: string;
  /** If true, will speak during execution. */
  speak_during_execution?: boolean;
  /** Describes what to say to user when bridging the transfer. Only applicable when speak_during_execution is true. */
  execution_message_description?: string;
  /** Type of execution message. "prompt" means the agent will use execution_message_description as a prompt to generate the message. "static_text" means the agent will speak the execution_message_description directly. Defaults to "prompt". */
  execution_message_type?: "prompt" | "static_text";
};

export type CallAnalysis = {
  /** A high level summary of the call. */
  call_summary?: string;
  /** Whether the call is entered voicemail. */
  in_voicemail?: boolean;
  /** Sentiment of the user in the call. */
  user_sentiment?: "Negative" | "Positive" | "Neutral" | "Unknown";
  /** Whether the agent seems to have a successful call with the user, where the agent finishes the task, and the call was complete without being cutoff. */
  call_successful?: boolean;
  /** Custom analysis data that was extracted based on the schema defined in agent post call analysis data. Can be empty if nothing is specified. */
  custom_analysis_data?: { [key: string]: unknown };
};

export type CallLatency = {
  /** 50 percentile of latency, measured in milliseconds. */
  p50?: number;
  /** 90 percentile of latency, measured in milliseconds. */
  p90?: number;
  /** 95 percentile of latency, measured in milliseconds. */
  p95?: number;
  /** 99 percentile of latency, measured in milliseconds. */
  p99?: number;
  /** Maximum latency in the call, measured in milliseconds. */
  max?: number;
  /** Minimum latency in the call, measured in milliseconds. */
  min?: number;
  /** Number of data points (number of times latency is tracked). */
  num?: number;
  /** All the latency data points in the call, measured in milliseconds. */
  values?: (number)[];
};

/** Allowed calling windows in a specific timezone. Each window is a half-open interval [startMin, endMin) in minutes since 00:00 local time. Cross-midnight windows are NOT allowed (must satisfy startMin < endMin). `endMin = 1440` (24:00) is valid. */
export type CallTimeWindow = {
  /** List of TimeWindow (start/end in minutes since local midnight). */
  windows: (TimeWindow)[];
  /** IANA timezone (e.g. America/Los_Angeles). Defaults to America/Los_Angeles if omitted. */
  timezone?: string;
  /** Optional list of days to which the windows apply. If omitted or empty, windows apply to every day. */
  day?: (DayOfWeek)[];
};

export type CancelTransferNode = NodeBase & { type: "cancel_transfer"; speak_during_execution?: boolean; instruction?: NodeInstruction };

export type CancelTransferTool = {
  type: "cancel_transfer";
  /** Name of the tool. Must be unique within all tools available to LLM at any given time (general tools + state tools + state transitions). Must be consisted of a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 64 (no space allowed). */
  name: string;
  /** Describes what the tool does. This tool is only available to transfer agents (agents with isTransferAgent set to true) in agentic warm transfer mode. When invoked, it cancels the transfer, returns the original caller to the main agent, and ends the transfer agent call. */
  description?: string;
  /** If true, will speak during execution. */
  speak_during_execution?: boolean;
  /** Describes what to say to user when cancelling the transfer. Only applicable when speak_during_execution is true. */
  execution_message_description?: string;
  /** Type of execution message. "prompt" means the agent will use execution_message_description as a prompt to generate the message. "static_text" means the agent will speak the execution_message_description directly. Defaults to "prompt". */
  execution_message_type?: "prompt" | "static_text";
};

export type ChatAgentRequest = {
  /** The Response Engine to attach to the agent. It is used to generate responses for the agent. You need to create a Response Engine first before attaching it to an agent. */
  response_engine?: ResponseEngine;
  /** The name of the chat agent. Only used for your own reference. */
  agent_name?: string | null;
  /** Optional title of the chat agent version. Used for your own reference. */
  version_title?: string | null;
  /** Message to display when the chat is automatically closed. */
  auto_close_message?: string | null;
  /** If users stay silent for a period after agent speech, end the chat. The minimum value allowed is 120,000 ms (2 minutes). The maximum value allowed is 259,200,000 ms (72 hours). By default, this is set to 3,600,000 (1 hour). */
  end_chat_after_silence_ms?: number | null;
  /** Specifies what language(s) the agent will operate in. Accepts either a single locale (e.g. `en-US`) or an array of locales for multilingual agents (e.g. `["en-US","es-ES"]`). If unset, defaults to `en-US`. */
  language?: Language | (Language)[];
  /** The webhook for agent to listen to chat events. See what events it would get at [webhook doc](/features/webhook). If set, will binds webhook events for this agent to the specified url, and will ignore the account level webhook for this agent. Set to `null` to remove webhook url from this agent. */
  webhook_url?: string | null;
  /** Which webhook events this agent should receive. If not set, defaults to chat_started, chat_ended, chat_analyzed. */
  webhook_events?: ("chat_started" | "chat_ended" | "chat_analyzed" | "transcript_updated")[] | null;
  /** The timeout for the webhook in milliseconds. If not set, default value of 10000 will apply. */
  webhook_timeout_ms?: number;
  contact_memory_config?: ContactMemoryConfig;
  /** Controls what data is stored for this agent. "everything" stores all data including transcripts and recordings. "everything_except_pii" stores data but excludes PII when possible based on PII configuration. "basic_attributes_only" stores only basic metadata. If not set, defaults to "everything". */
  data_storage_setting?: "everything" | "everything_except_pii" | "basic_attributes_only" | null;
  /** Number of days to retain call/chat data before automatic deletion. Must be between 1 and 730 days. If not set, data is retained forever (no automatic deletion). */
  data_storage_retention_days?: number | null;
  /** Whether this agent opts in to signed url for public log. If not set, default value of false will apply. */
  opt_in_signed_url?: boolean;
  /** The expiration time for the signed url in milliseconds. Only applicable when opt_in_signed_url is true. If not set, default value of 86400000 (24 hours) will apply. */
  signed_url_expiration_ms?: number | null;
  /** Post chat analysis data to extract from the chat. This data will augment the pre-defined variables extracted in the chat analysis. This will be available after the chat ends. */
  post_chat_analysis_data?: (PostChatAnalysisData)[] | null;
  /** The model to use for post chat analysis. Defaults to tell-1 when the agent is created without one. */
  post_chat_analysis_model?: NullableLlmModel;
  /** Configuration for PII scrubbing from transcripts and recordings. */
  pii_config?: PiiConfig;
  /** Configuration for guardrail checks to detect and prevent prohibited topics in agent output and user input. */
  guardrail_config?: GuardrailConfig;
  /** Enable and customize handbook prompts. Sending this field replaces the complete handbook configuration. Voice-only handbooks are not available for chat agents. */
  handbook_config?: ChatHandbookConfig;
  /** IANA timezone for the agent (e.g. America/New_York). Defaults to America/Los_Angeles if not set. */
  timezone?: string | null;
  /** Integration (Agent Functions) tools run as a dependency graph before the chat's first message. Outputs are injected as dynamic variables. Set to null to clear. */
  pre_session_tools?: (PreSessionTool)[] | null;
  /** Integration (Agent Functions) tools run as a dependency graph at chat end, after post-chat analysis. Each tool can be gated by a condition. Set to null to clear. */
  post_session_tools?: (PostSessionTool)[] | null;
};

export type ChatAgentResponse = { agent_id: string; version?: number; base_version?: number | null; assigned_tags?: (string)[]; is_published?: boolean } & ChatAgentRequest & { last_modification_timestamp: number };

export type ChatAnalysis = {
  /** A high level summary of the chat. */
  chat_summary?: string;
  /** Sentiment of the user in the chat. */
  user_sentiment?: "Negative" | "Positive" | "Neutral" | "Unknown";
  /** Whether the agent seems to have a successful chat with the user, where the agent finishes the task, and the call was complete without being cutoff. */
  chat_successful?: boolean;
  /** Custom analysis data that was extracted based on the schema defined in chat agent post chat analysis data. Can be empty if nothing is specified. */
  custom_analysis_data?: { [key: string]: unknown };
};

export type ChatResponse = {
  /** Whether this chat has been handed to a human. */
  is_escalated?: boolean;
  /** Unique id of the chat. */
  chat_id: string;
  /** Corresponding chat agent id of this chat. */
  agent_id: string;
  /** The version of the agent */
  version?: number | null;
  /** Tag pointing at the agent version used for this chat */
  agent_tag?: string | null;
  /** Add optional dynamic variables in key value pairs of string that injects into your Response Engine prompt and tool description. Only applicable for Response Engine. */
  retell_llm_dynamic_variables?: { [key: string]: string | undefined };
  /** Dynamic variables collected from the chat. Only available after the chat ends. */
  collected_dynamic_variables?: { [key: string]: string | undefined };
  /** Status of chat.  - `ongoing`: Chat session is ongoing, chat agent can receive new message and generate response. - `ended`: Chat session has ended, and no longer can generate new response. - `error`: Chat encountered error.  */
  chat_status: "ongoing" | "ended" | "error";
  /** Type of the chat */
  chat_type?: "api_chat" | "sms_chat";
  /** Custom attributes for the chat */
  custom_attributes?: { [key: string]: string | number | boolean | undefined };
  /** Begin timestamp (milliseconds since epoch) of the chat. Available after chat starts. */
  start_timestamp?: number;
  /** End timestamp (milliseconds since epoch) of the chat. Available after chat ends. */
  end_timestamp?: number | null;
  /** Transcription of the chat, including human replies labeled "Transfer Target". */
  transcript?: string;
  /** Transcript of the chat weaved with tool call invocation and results. */
  message_with_tool_calls?: (MessageOrToolCall)[];
  /** Tool call invocations and results of integration tools run before the chat's first message (pre-session). Stored separately from the main transcript. Available once pre-session integration tools have run (from the chat's first turn). */
  pre_session_message_with_tool_calls?: (MessageOrToolCall)[];
  /** Pre-session integration tool call invocations and results, without PII. Available after chat ends if pre-session integration tools ran and PII scrubbing is enabled. */
  scrubbed_pre_session_message_with_tool_calls?: (MessageOrToolCall)[];
  /** Tool call invocations and results of integration tools run after post-chat analysis (post-session). Stored separately from the main transcript. Available after chat ends if post-session integration tools ran. */
  post_session_message_with_tool_calls?: (MessageOrToolCall)[];
  /** Post-session integration tool call invocations and results, without PII. Available after chat ends if post-session integration tools ran and PII scrubbing is enabled. */
  scrubbed_post_session_message_with_tool_calls?: (MessageOrToolCall)[];
  /** An arbitrary object for storage purpose only. You can put anything here like your internal customer id associated with the chat. Not used for processing. You can later get this field from the chat object. */
  metadata?: { [key: string]: unknown };
  chat_cost?: { product_costs?: (ProductCost)[]; combined_cost?: number };
  /** Post chat analysis that includes information such as sentiment, status, summary, and custom defined data to extract. Available after chat ends. Subscribe to `chat_analyzed` webhook event type to receive it once ready. */
  chat_analysis?: ChatAnalysis;
};

export type V3ChatResponse = ChatResponse & { [key: string]: unknown };

export type V3ListChatsRequest = {
  /** Filter criteria for chats to retrieve. */
  filter_criteria?: ChatFilter;
  /** Sort chats by `start_timestamp` in ascending or descending order. */
  sort_order?: "ascending" | "descending";
  /** Maximum number of chats to return. */
  limit?: number;
  /** Number of records to skip for pagination. */
  skip?: number;
  /** Opaque pagination cursor from a previous response. */
  pagination_key?: string;
  /** Whether to include `total` (count of all chats matching `filter_criteria`, ignoring `limit`/`skip`/`pagination_key`) in the response. Defaults to false. Each enabled request triggers an additional aggregate query, so opt in only when the total is needed. */
  include_total?: boolean;
};

export type ComponentNode = NodeBaseCommon & { type: "component"; component_id: string; component_type: "local" | "shared"; edges?: (NodeEdge)[]; else_edge: ElseEdge; finetune_transition_examples?: (NodeFinetuneTransitionExample)[] };

export type ConversationFlowComponentResponse = CreateConversationFlowComponentRequest & { conversation_flow_component_id: string; user_modified_timestamp: number; linked_conversation_flow_ids?: (string)[] };

export type Asset = {
  /** Unique identifier for the asset. */
  asset_id?: string;
  /** Stored file name. Uploaded audio is normalized to headerless PCM and uses a `.pcm` extension. */
  file_name?: string;
  /** MIME type of the asset. */
  content_type?: string;
  /** File size in bytes. */
  file_size?: number;
  /** CDN URL to access the asset. */
  url?: string;
  /** Unix timestamp of when the asset was created. */
  created_timestamp?: number;
};

export type Note = {
  /** Unique identifier for the note. */
  id: string;
  /** Text content of the note, can contain refs to images in the format "<image:asset_id>" */
  content: string;
  /** Position of the note on the canvas. */
  display_position: { x?: number; y?: number };
  /** Dimensions of the note on the canvas. */
  size: { width?: number; height?: number };
};

export type ConversationFlowComponent = {
  /** Name of the component */
  name?: string;
  /** If enabled, the whole component will be converted as a Single Prompt agent. */
  flex_mode?: boolean | null;
  /** Tools available within the component */
  tools?: (NodeTool)[] | null;
  /** A list of MCP server configurations to use for this component */
  mcps?: (Mcp)[] | null;
  /** Nodes that make up the component */
  nodes?: (ConversationFlowNode)[];
  /** ID of the starting node */
  start_node_id?: string | null;
  /** Display position for the begin tag in the frontend */
  begin_tag_display_position?: { x?: number; y?: number } | null;
  /** Visual annotations displayed on the flow canvas. */
  notes?: (Note)[] | null;
};

export type ConversationFlowNode = ConversationNode | SubagentNode | EndNode | FunctionNode | CodeNode | EscalateChatNode | TransferCallNode | PressDigitNode | BranchNode | SmsNode | ExtractDynamicVariablesNode | AgentSwapNode | McpNode | ComponentNode | BridgeTransferNode | CancelTransferNode;

export type AgentOverrideConfig = {
  interruption_sensitivity?: number | null;
  responsiveness?: number | null;
  voice_speed?: number | null;
  /** If set, overrides the agent-level allow_dtmf_interruption for this node only. */
  allow_dtmf_interruption?: boolean | null;
  /** If set (in milliseconds), overrides the agent-level reminder_trigger_ms for this node only. */
  reminder_trigger_ms?: number | null;
  /** If set, overrides the agent-level reminder_max_count for this node only. Set to 0 to disable reminders for this node. */
  reminder_max_count?: number | null;
  /** Balance between speed and accuracy. Fast optimizes for speed using the provider configuration, accurate optimizes for accuracy using the provider configuration, and custom uses custom_stt_config. */
  stt_mode?: "fast" | "accurate" | "custom" | null;
  /** Custom transcription settings. Required when stt_mode is custom. */
  custom_stt_config?: { provider: AsrProvider; endpointing_ms: number; model?: AsrModel } | null;
  /** If set, replaces the agent-level boosted_keywords while this node is active. Set to an empty list to disable boosted keywords for this node. Entries may reference dynamic variables with `{{variable}}` syntax, resolved when the node is entered. */
  boosted_keywords?: (string)[] | null;
};

/** Override properties for conversation flow configuration in agent override requests. */
export type ConversationFlowOverride = {
  model_config?: ModelConfig;
  /** Knowledge base IDs for RAG (Retrieval-Augmented Generation). */
  knowledge_base_ids?: (string)[] | null;
  /** Knowledge base IDs available to the shared as-needed search tool. */
  as_needed_knowledge_base_ids?: (string)[];
  /** Knowledge base configuration for RAG retrieval. */
  kb_config?: KbConfig;
  /** Settings for the shared as-needed knowledge base search tool. */
  as_needed_kb_config?: AsNeededKbConfig;
  /** Who starts the conversation - user or agent. */
  start_speaker?: "user" | "agent";
  /** If set, the AI will begin the conversation after waiting for the user for the duration (in milliseconds) specified by this attribute. This only applies if the agent is configured to wait for the user to speak first. If not set, the agent will wait indefinitely for the user to speak. */
  begin_after_user_silence_ms?: number | null;
};

export type ConversationFlowResponse = ConversationFlow & { conversation_flow_id: string; version: number; last_modification_timestamp: number };

export type ConversationFlow = ConversationFlowOverride & { global_prompt?: string | null; flex_mode?: boolean | null; tools?: (NodeTool)[] | null; components?: (CreateConversationFlowComponentRequest)[] | null; start_node_id?: string | null; default_dynamic_variables?: { [key: string]: string | undefined } | null; begin_tag_display_position?: { x?: number; y?: number } | null; notes?: (Note)[] | null; mcps?: (Mcp)[] | null; is_transfer_cf?: boolean | null; nodes?: (ConversationFlowNode)[] };

export type ConversationNode = NodeBase & AgentOverrideConfig & { type: "conversation"; instruction: NodeInstruction; skip_response_edge?: SkipResponseEdge; skippable?: boolean; always_edge?: AlwaysEdge; edges?: (NodeEdge)[]; else_edge?: ElseEdge; finetune_conversation_examples?: (NodeFinetuneConversationExample)[]; finetune_transition_examples?: (NodeFinetuneTransitionExample)[]; knowledge_base_ids?: (string)[] | null; excluded_kb_ids?: (string)[]; as_needed_knowledge_base_ids?: (string)[]; excluded_as_needed_kb_ids?: (string)[]; kb_config?: KbConfig; as_needed_kb_config?: AsNeededKbConfig };

export type SubagentNode = NodeBase & AgentOverrideConfig & { type: "subagent"; instruction: NodeInstructionPrompt; skip_response_edge?: SkipResponseEdge; skippable?: boolean; always_edge?: AlwaysEdge; edges?: (NodeEdge)[]; else_edge?: ElseEdge; finetune_conversation_examples?: (NodeFinetuneConversationExample)[]; finetune_transition_examples?: (NodeFinetuneTransitionExample)[]; knowledge_base_ids?: (string)[] | null; excluded_kb_ids?: (string)[]; as_needed_knowledge_base_ids?: (string)[]; excluded_as_needed_kb_ids?: (string)[]; kb_config?: KbConfig; as_needed_kb_config?: AsNeededKbConfig; tool_ids?: (string)[] | null; tools?: (Tool)[] | null };

export type CreateConversationFlowComponentRequest = ConversationFlowComponent & { [key: string]: unknown };

export type CreateConversationFlowRequest = ConversationFlow & { [key: string]: unknown };

/** Dynamic variable to store execution status as "success" or "failure". Tools skipped by conditions or dependencies leave it unchanged. */
export type ExecutionStatusVariable = string;

export type CustomTool = {
  type: "custom";
  /** Name of the tool. Must be unique within all tools available to LLM at any given time (general tools + state tools + state edges). Must be consisted of a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 64 (no space allowed). */
  name: string;
  /** Describes what the tool does, sometimes can also include information about when to call the tool. */
  url: string;
  /** Describes what this tool does and when to call this tool. */
  description?: string;
  /** Method to use for the request, default to POST. */
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  /** Headers to add to the request. */
  headers?: { [key: string]: string | undefined };
  /** Query parameters to append to the request URL. */
  query_params?: { [key: string]: string | undefined };
  parameters?: ToolParameter;
  execution_status_variable?: ExecutionStatusVariable;
  /** A mapping of variable names to JSON paths in the response body. These values will be extracted from the response and made available as dynamic variables for use. */
  response_variables?: { [key: string]: string | undefined };
  /** During voice calls, finish speaking before starting this function. If the caller interrupts the speech, start the function when playback stops. Cannot be enabled with speak_during_execution. Ignored for chat and pre/post-session tools. */
  speak_before_execution?: boolean;
  /** Determines whether the agent would say sentence like "One moment, let me check that." when executing the function. Recommend to turn on if your function call takes over 1s (including network) to complete, so that your agent remains responsive. */
  speak_during_execution?: boolean;
  /** Determines whether the agent would call LLM another time and speak when the result of function is obtained. Usually this needs to get turned on so user can get update for the function call. */
  speak_after_execution?: boolean;
  /** The description for the sentence agent say during execution. Only applicable when speak_during_execution or speak_before_execution is true. Can write what to say or even provide examples. The default is "The message you will say to callee when calling this tool. Make sure it fits into the conversation smoothly.". */
  execution_message_description?: string;
  /** Type of execution message. "prompt" means the agent will use execution_message_description as a prompt to generate the message. "static_text" means the agent will speak the execution_message_description directly. Defaults to "prompt". */
  execution_message_type?: "prompt" | "static_text";
  /** The maximum time in milliseconds the tool can run before it's considered timeout. If the tool times out, the agent would have that info. The minimum value allowed is 1000 ms (1 s), and maximum value allowed is 600,000 ms (10 min). By default, this is set to 120,000 ms (2 min). */
  timeout_ms?: number;
  /** Maximum number of times to retry the request after a failed attempt, from 0 (no retry) to 5. Retries happen on any failure, with exponential backoff between attempts; the backoff delay is not configurable. `timeout_ms` applies per attempt rather than as a budget across all attempts, so an attempt that times out is still retried and the worst-case total duration is `timeout_ms` multiplied by (`max_retry` + 1) as well as any latency incurred by the exponential backoff + jitter between each retry. Only the final attempt's result is reported to the agent. Because retries repeat the request, only set this above 0 if your endpoint is idempotent — a retried request may be processed more than once. Defaults to 0 (no retry). */
  max_retry?: number;
  /** If set to true, the parameters will be passed as root level JSON object instead of nested under "args". */
  args_at_root?: boolean;
  /** How the tool's `parameters` are authored and shown in the dashboard editor — "form" for the visual parameter builder, "json" for a raw JSON Schema. Both produce the same `parameters` schema; this does not change how the request body is encoded (see `args_at_root`). */
  parameter_type?: "json" | "form";
  /** If true, play a typing sound on the agent audio track while this tool is executing. Useful when the tool takes a noticeable amount of time to prevent silence on the call. */
  enable_typing_sound?: boolean;
};

export type CodeTool = {
  type: "code";
  /** Name of the tool. Must be unique within all tools available to LLM at any given time (general tools + state tools + state edges). Must be consisted of a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 64 (no space allowed). */
  name: string;
  /** Describes what this tool does and when to call this tool. */
  description?: string;
  /** JavaScript code to execute in the sandbox. */
  code: string;
  /** The maximum time in milliseconds the code can run before it's considered timeout. Defaults to 30,000 ms (30 s). */
  timeout_ms?: number;
  execution_status_variable?: ExecutionStatusVariable;
  /** A mapping of variable names to JSON paths in the code execution result. These mapped values will be extracted and added as dynamic variables. */
  response_variables?: { [key: string]: string | undefined };
  /** Determines whether the agent would say sentence like "One moment, let me check that." when executing the tool. */
  speak_during_execution?: boolean;
  /** Determines whether the agent would call LLM another time and speak when the result of function is obtained. */
  speak_after_execution?: boolean;
  /** The description for the sentence agent say during execution. Only applicable when speak_during_execution is true. */
  execution_message_description?: string;
  /** Type of execution message. "prompt" means the agent will use execution_message_description as a prompt to generate the message. "static_text" means the agent will speak the execution_message_description directly. Defaults to "prompt". */
  execution_message_type?: "prompt" | "static_text";
  /** If true, play a typing sound on the agent audio track while this tool is executing. */
  enable_typing_sound?: boolean;
};

export type AppTool = {
  type: "integration_app";
  /** Name of the tool. Must be unique within the phase's tools; referenced by depends_on. Must be consisted of a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 64 (no space allowed). */
  name: string;
  /** The connection (App) this tool runs against. Must be a connection in the organization whose provider matches this tool's provider. */
  app_id: string;
  /** Provider of the connection. Must match the connection's provider; supported providers are listed by list-app-templates. */
  provider: string;
  /** Name of the catalog template within the provider, as listed by list-app-templates. */
  app_tool_template_name: string;
  /** The resolved input parameters, in order. Properties may pin a value with const (including {{variable}} references) or provide a description for LLM inference. Each property may also record selected_input_mode, the editor mode the user selected ("const_enum", "const_boolean", "const_value", "description_custom", or "description_preset"); it is stored and returned as-is, used only by the tool config UI. Omit the key when no mode is recorded; when set, const_* modes require a non-empty const, and description_* modes must omit const entirely. Each parameter's required list must match the schema returned by the corresponding step of the get-app-tool-schema loop. */
  parameters?: (ToolParameter)[];
  execution_status_variable?: ExecutionStatusVariable;
  /** Mapping of a dynamic-variable name to the response field (dot-path) it is populated from. Missing paths are ignored. */
  response_variables?: { [key: string]: string | undefined };
  output_selection?: OutputSelection;
  /** Only applies to during conversation functions; ignored by the pre/post conversation. Overrides the catalog template's LLM-facing description. */
  description?: string;
  /** During voice calls, finish speaking before starting this function. If the caller interrupts the speech, start the function when playback stops. Cannot be enabled with speak_during_execution. Ignored for chat and pre/post-session tools. */
  speak_before_execution?: boolean;
  /** Only applies to during conversation functions; ignored by the pre/post conversation. If true, will speak during execution. */
  speak_during_execution?: boolean;
  /** Only applies to during conversation functions; ignored by the pre/post conversation. Determines whether the agent would call LLM another time and speak when the result of the tool is obtained. */
  speak_after_execution?: boolean;
  /** Only applies to during conversation functions; ignored by the pre/post conversation. The message for the agent to speak when executing the tool. Only applicable when speak_during_execution or speak_before_execution is true. */
  execution_message_description?: string;
  /** Only applies to during conversation functions; ignored by the pre/post conversation. Type of execution message. "prompt" means the agent will use execution_message_description as a prompt to generate the message. "static_text" means the agent will speak the execution_message_description directly. Defaults to "prompt". */
  execution_message_type?: "prompt" | "static_text";
  /** Only applies to during conversation functions; ignored by the pre/post conversation. If true, play a typing sound on the agent audio track while this tool is executing. Useful when the tool takes a noticeable amount of time to prevent silence on the call. */
  enable_typing_sound?: boolean;
};

/** Which fields of a successful JSON tool response the agent and the transcript see. Omit to keep all fields. Does not affect response_variables, which are always extracted from the raw response. Non-JSON responses and failed tool results are not filtered. Response size limits still apply. */
export type OutputSelection = { mode: "all"; fields?: (string)[] } | { mode: "subset"; fields: (string)[] };

/** A pre-session tool (app / custom / code, discriminated by type) plus its dependency edges. The tool's name is the depends_on handle and must be unique across the agent's session tools. Parameters may set a constant value or a description for the LLM to infer the value. Pre-session inference uses the agent prompt and dynamic variables. */
export type PreSessionTool = AppTool | CustomTool | CodeTool & { depends_on?: (string)[] };

/** A post-session tool with an optional condition. Parameter inference uses the agent prompt, dynamic variables, and conversation. Same tools as PreSessionTool plus send_sms, which is only supported on phone calls — the session is over, so the speak settings are ignored and an inferred sms_content is written by the LLM from the transcript at teardown. */
export type PostSessionTool = AppTool | CustomTool | CodeTool | SendSmsTool & { depends_on?: (string)[]; condition?: EquationCondition };

export type DtmfUtterance = {
  /** Digit pressed by the user from their phone keypad. */
  role: "dtmf";
  /** The digit pressed by the user. Will be a single digit string like "1", "2", "3", "*", "#" etc. */
  digit: string;
};

export type SmsUtterance = {
  /** SMS message received from the user during the call (for example while the agent is leaving a voicemail). Not part of the spoken conversation. */
  role: "sms";
  /** Text content of the SMS message. */
  content: string;
  /** Multimedia attachments (MMS). Display only; not relayed into the spoken conversation. */
  multimedia?: (SmsMultimediaItem)[];
  /** Time the SMS was received, in seconds relative to the start of the call. */
  time_sec: number;
};

export type InjectedUtterance = {
  /** External context injected into the conversation via the update-live-call API. Not spoken by either party. */
  role: "injected";
  /** The injected context text. */
  content: string;
  /** Time the context was injected, in seconds relative to the start of the call. */
  time_sec: number;
};

export type SmsMultimediaItem = {
  /** URL of the multimedia attachment. */
  url: string;
  /** Optional textual summary of the attachment. */
  summary?: string;
};

export type StringFilter = {
  type: "string";
  /** eq: equal, ne: not equal, sw: starts with, ew: ends with, co: contains */
  op: "eq" | "ne" | "sw" | "ew" | "co";
  value: string;
};

export type NumberFilter = {
  type: "number";
  /** eq: equal, ne: not equal, gt: greater than, ge: greater than or equal, lt: less than, le: less than or equal */
  op: "eq" | "ne" | "gt" | "ge" | "lt" | "le";
  value: number;
};

export type BooleanFilter = {
  type: "boolean";
  op: "eq";
  value: boolean;
};

export type RangeFilter = {
  type: "range";
  /** bt: between */
  op: "bt";
  /** [lower_bound, upper_bound] */
  value: (number)[];
};

export type EnumFilter = {
  type: "enum";
  /** in: value is one of the listed values */
  op: "in";
  value: (string)[];
};

export type PresentFilter = {
  type: "present";
  /** pr: present (has value), np: not present */
  op: "pr" | "np";
};

export type ValueFilter = StringFilter | NumberFilter | BooleanFilter | RangeFilter | EnumFilter | PresentFilter;

/** A filter on a custom field, identified by key. */
export type CustomFieldFilter = ValueFilter & { key: string };

export type AgentFilter = {
  /** The agent ID to filter on. */
  agent_id: string;
  /** Specific versions to filter on. If omitted or empty, all versions are included. */
  version?: (number)[];
};

export type ToolCallFilter = {
  /** The tool call name to filter on. */
  name?: string;
  /** The tool call type to filter on. */
  type?: string;
  /** Filter by tool call latency in milliseconds. */
  latency_ms?: NumberFilter | RangeFilter;
  /** Filter by tool call success status. */
  success?: BooleanFilter;
};

/** Filter criteria for calls. All conditions are implicitly connected with AND. */
export type CallFilter = {
  /** Filter by agent(s). Agent filters are connected by OR. */
  agent?: (AgentFilter)[];
  agent_tag?: EnumFilter & unknown;
  /** Filter by call ID. */
  call_id?: StringFilter | EnumFilter;
  /** Filter by batch call ID. */
  batch_call_id?: StringFilter;
  call_status?: EnumFilter & { value?: unknown };
  /** Filter by whether the call is in voicemail. */
  in_voicemail?: BooleanFilter;
  disconnection_reason?: EnumFilter & { value?: unknown };
  /** Filter by from number. */
  from_number?: StringFilter;
  /** Filter by to number. */
  to_number?: StringFilter;
  call_type?: EnumFilter & { value?: unknown };
  direction?: EnumFilter & { value?: unknown };
  user_sentiment?: EnumFilter & { value?: unknown };
  data_storage_setting?: EnumFilter & { value?: unknown };
  /** Filter by whether the call was successful. */
  call_successful?: BooleanFilter;
  /** Filter by call start timestamp (epoch ms). */
  start_timestamp?: NumberFilter | RangeFilter;
  /** Filter by call end timestamp (epoch ms). */
  end_timestamp?: NumberFilter | RangeFilter;
  /** Filter by call duration in milliseconds. */
  duration_ms?: NumberFilter | RangeFilter;
  /** Filter by total call cost in cents. */
  combined_cost?: NumberFilter | RangeFilter;
  /** Filter by per-call p50 end-to-end latency in milliseconds. */
  e2e_latency_p50?: NumberFilter | RangeFilter;
  /** Filter by tool call criteria. Tool call filters are connected by AND. */
  tool_calls?: (ToolCallFilter)[];
  /** Filter by custom post-call analysis outputs. Each filter `key` matches the configured output's `name`.  */
  custom_analysis_data?: (CustomFieldFilter)[];
  /** Filter by organization-level attributes that attach business context to calls, such as customer tier or campaign, so calls can be organized and filtered consistently in Call History. Use the attribute ID as `key` and the call's attribute value as `value`.  */
  custom_attributes?: (CustomFieldFilter)[];
  /** Filter by values stored in the call's `metadata`. Each filter `key` matches a top-level metadata key.  */
  metadata?: (CustomFieldFilter)[];
  /** Filter by dynamic variables stored on the call. Each filter `key` matches a dynamic-variable name.  */
  dynamic_variables?: (CustomFieldFilter)[];
};

/** Filter criteria for chats. All conditions are implicitly connected with AND. */
export type ChatFilter = {
  is_escalated?: BooleanFilter;
  /** Filter by agent(s). Agent filters are connected by OR. */
  agent?: (AgentFilter)[];
  agent_tag?: EnumFilter & unknown;
  /** Filter by chat ID. */
  chat_id?: StringFilter | EnumFilter;
  chat_type?: EnumFilter & { value?: unknown };
  direction?: EnumFilter & { value?: unknown };
  /** Filter by the agent's phone number for SMS chats. */
  agent_number?: StringFilter;
  /** Filter by the user's phone number for SMS chats. */
  user_number?: StringFilter;
  data_storage_setting?: EnumFilter & { value?: unknown };
  chat_status?: EnumFilter & { value?: unknown };
  disconnection_reason?: EnumFilter & { value?: unknown };
  user_sentiment?: EnumFilter & { value?: unknown };
  /** Filter by whether the chat was successful. */
  chat_successful?: BooleanFilter;
  /** Filter by chat start timestamp (epoch ms). */
  start_timestamp?: NumberFilter | RangeFilter;
  /** Filter by chat end timestamp (epoch ms). */
  end_timestamp?: NumberFilter | RangeFilter;
  /** Filter by chat duration in milliseconds. */
  duration_ms?: NumberFilter | RangeFilter;
  /** Filter by total chat cost in cents. */
  combined_cost?: NumberFilter | RangeFilter;
  /** Filter by custom post-chat analysis outputs. Each filter `key` matches the configured output's `name`.  */
  custom_analysis_data?: (CustomFieldFilter)[];
  /** Filter by organization-level attributes that attach business context to chats, such as customer tier or campaign, so chats can be organized and filtered consistently in Chat History. Use the attribute ID as `key` and the chat's attribute value as `value`.  */
  custom_attributes?: (CustomFieldFilter)[];
};

/** Filter criteria for contacts. All conditions are implicitly connected with AND. first_name and last_name are not filterable here; use search_query to match on those. */
export type ContactFilter = {
  contact_id?: StringFilter;
  /** Filter by phone number. Stored in E.164, so an `eq` filter needs the full number. */
  phone_number?: StringFilter;
  /** Filter by the record id in the connected CRM. Use a `present` filter to separate synced from unsynced contacts. */
  external_id?: StringFilter | PresentFilter;
  /** Filter by whether the contact is marked do-not-call. */
  do_not_call?: BooleanFilter;
  /** Match contacts that have any of the listed tag IDs. */
  contact_tag_ids?: EnumFilter;
  /** Filter by when the contact was last spoken to, in epoch milliseconds. */
  last_conversation_timestamp?: NumberFilter | RangeFilter;
  /** Filter by custom contact fields defined in CRM config. */
  custom_fields?: (CustomFieldFilter)[];
};

export type ListContactsRequest = {
  /** Maximum number of contacts to return. */
  limit?: number;
  /** Number of records to skip for offset-based pagination. */
  skip?: number;
  /** Sort contacts by `created_timestamp` in ascending or descending order (newest first by default). Ties are broken by contact ID in the same direction.  */
  sort_order?: "asc" | "desc";
  /** Base64url-encoded pagination key from a previous response. */
  pagination_key?: string;
  filter_criteria?: ContactFilter;
  /** Case-insensitive substring match against phone number, first name, last name, external ID, and custom field values. This is the only way to match on a contact's name.  */
  search_query?: string;
  /** Contact IDs to leave out of both the results and `total`, at most 1,000. */
  excluded_contact_ids?: (string)[];
};

/** Day of week. Matches server-side DayOfWeek enum. */
export type DayOfWeek = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";

/** The reason the call disconnected. */
export type DisconnectionReason = "user_hangup" | "agent_hangup" | "user_requested_dnc" | "user_requested_callback" | "call_transfer" | "voicemail_reached" | "ivr_reached" | "inactivity" | "max_duration_reached" | "concurrency_limit_reached" | "no_concurrency_fallback" | "no_valid_payment" | "credit_exhausted" | "budget_reached" | "scam_detected" | "dial_busy" | "dial_failed" | "dial_no_answer" | "invalid_destination" | "telephony_provider_permission_denied" | "telephony_provider_unavailable" | "sip_routing_error" | "marked_as_spam" | "network_blocked" | "user_declined" | "error_llm_websocket_open" | "error_llm_websocket_lost_connection" | "error_llm_websocket_runtime" | "error_llm_websocket_corrupt_payload" | "error_no_audio_received" | "error_asr" | "error_retell" | "error_unknown" | "error_user_not_joined" | "registered_call_timeout" | "transfer_bridged" | "transfer_cancelled" | "manual_stopped" | "call_take_over";

/** Fallback transition used when no conditional edge or global-node condition matches. Evaluated at the same point as the node's conditional edges; for conversation and subagent nodes, an unmatched user response follows this edge. */
export type ElseEdge = NodeEdge & { transition_condition: { type: "prompt"; prompt: "Else" } };

export type EndCallTool = {
  type: "end_call";
  /** Name of the tool. Must be unique within all tools available to LLM at any given time (general tools + state tools + state transitions). Must be consisted of a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 64 (no space allowed). */
  name: string;
  /** Describes what the tool does, sometimes can also include information about when to call the tool. */
  description?: string;
  /** Custom SIP headers sent on the outgoing BYE when ending the call. Header names must start with X- or x-. Supports dynamic variables. */
  custom_sip_headers?: { [key: string]: string | undefined };
  /** If true, will speak during execution. */
  speak_during_execution?: boolean;
  /** Describes what to say to user when ending the call. Only applicable when speak_during_execution is true. */
  execution_message_description?: string;
  /** Type of execution message. "prompt" means the agent will use execution_message_description as a prompt to generate the message. "static_text" means the agent will speak the execution_message_description directly. Defaults to "prompt". */
  execution_message_type?: "prompt" | "static_text";
};

export type EndNode = NodeBase & { type: "end"; interruption_sensitivity?: number | null; custom_sip_headers?: { [key: string]: string | undefined }; speak_during_execution?: boolean; instruction?: NodeInstruction };

export type EnumAnalysisData = {
  /** Type of the variable to extract. */
  type: "enum";
  /** Name of the variable. */
  name: string;
  /** Description of the variable. */
  description: string;
  /** The possible values of the variable, must be non empty array. */
  choices: (string)[];
  /** Whether this data is required. Defaults to true. If true and the data is not extracted, the call will be marked as unsuccessful. Set to false to let the field stay empty when the call has no applicable value; this is the "Allow empty value" setting in the dashboard. */
  required?: boolean;
  /** Instruction for deciding whether to populate this field. Only used when required is false. */
  conditional_prompt?: string;
};

export type EquationCondition = {
  type: "equation";
  equations: (Equation)[];
  operator: "||" | "&&";
};

export type EquationPromptCondition = {
  type: "equation_prompt";
  equations: (Equation)[];
  operator: "||" | "&&";
  /** Optional prompt combined with the equations by operator. Omit to evaluate only equations. With no equations, only the prompt is evaluated. Deterministic matches take priority; otherwise the prompt uses normal prompt transition timing. */
  prompt_condition?: PromptCondition;
};

/** Deterministic comparison of dynamic variables. */
export type Equation = {
  /** Left side of the equation */
  left: string;
  operator: "==" | "!=" | ">" | ">=" | "<" | "<=" | "contains" | "not_contains" | "exists" | "not_exist";
  /** Right side of the equation. The right side of the equation not required when "exists" or "not_exist" are selected. */
  right?: string;
};

export type ExtractDynamicVariableTool = {
  type: "extract_dynamic_variable";
  /** Name of the tool. Must be unique within all tools available to LLM at any given time (general tools + state tools + state edges). Must be consisted of a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 64 (no space allowed). */
  name: string;
  /** Describes what the tool does, sometimes can also include information about when to call the tool. */
  description: string;
  /** The variables to be extracted. */
  variables: (AnalysisData)[];
  /** If true, play a typing sound on the agent audio track while this tool is executing. */
  enable_typing_sound?: boolean;
};

export type ExtractDynamicVariablesNode = NodeBase & { type: "extract_dynamic_variables"; variables: (AnalysisData)[]; enable_typing_sound?: boolean; edges?: (NodeEdge)[]; else_edge?: ElseEdge; finetune_transition_examples?: (NodeFinetuneTransitionExample)[] };

export type FinetuneExampleUtterance = { role: "agent" | "user"; content: string } | { role: "tool_call_invocation"; tool_call_id: string; name: string; arguments: string } | { role: "tool_call_result"; tool_call_id: string; content: string };

export type FunctionNode = NodeBase & { type: "function"; tool_id: string; tool_type: "local" | "shared"; node_exec_settings_override?: boolean; speak_before_execution?: boolean; speak_during_execution?: boolean; instruction?: NodeInstruction; wait_for_result: boolean; enable_typing_sound?: boolean; edges?: (NodeEdge)[]; else_edge?: ElseEdge; finetune_transition_examples?: (NodeFinetuneTransitionExample)[] };

export type CodeNode = NodeBase & { type: "code"; code: string; timeout_ms?: number; execution_status_variable?: ExecutionStatusVariable; response_variables?: { [key: string]: string | undefined }; speak_during_execution?: boolean; instruction?: NodeInstruction; wait_for_result: boolean; enable_typing_sound?: boolean; edges?: (NodeEdge)[]; else_edge?: ElseEdge; finetune_transition_examples?: (NodeFinetuneTransitionExample)[] };

export type GlobalNodeFinetuneTransitionExample = {
  /** Find tune the transition condition to this global node */
  transcript: (FinetuneExampleUtterance)[];
};

export type GlobalNodeSetting = {
  /** Condition for global node activation. A string is a prompt condition and cannot be empty. Also accepts typed PromptCondition, EquationCondition, or EquationPromptCondition objects. */
  condition: string | PromptCondition | EquationCondition | EquationPromptCondition;
  /** The conditions for global node go back. There would be no destination_node_id for these edges. */
  go_back_conditions?: (NodeEdge)[];
  /** The same global node won't be triggered again within the next N node transitions. */
  cool_down?: number;
  /** Transition to this node */
  positive_finetune_examples?: (GlobalNodeFinetuneTransitionExample)[];
  /** Don't transition to this node */
  negative_finetune_examples?: (GlobalNodeFinetuneTransitionExample)[];
};

export type KbConfig = {
  /** Max number of chunks to retrieve for always-on search. As-needed search uses an adaptive limit. */
  top_k?: number;
  /** Similarity threshold for filtering search results */
  filter_score?: number;
};

export type AsNeededKbConfig = {
  /** When the agent should search the as-needed knowledge bases. Added to the search tool description. */
  when_to_search?: string;
  /** If true, the agent speaks while the search runs. */
  speak_during_execution?: boolean;
  /** Type of execution message. "prompt" means the agent will use execution_message_description as a prompt to generate the message. "static_text" means the agent will speak the execution_message_description directly. Defaults to "prompt". */
  execution_message_type?: "prompt" | "static_text";
  /** The message for the agent to speak while the search runs. */
  execution_message_description?: string;
};

export type KnowledgeBaseAddSourcesRequest = {
  /** Texts to add to the knowledge base. */
  knowledge_base_texts?: ({ title: string; text: string })[];
  /** Files to add to the knowledge base. Limit to 25 files, where each file is limited to 50MB. */
  knowledge_base_files?: (string)[];
  /** URLs to be scraped and added to the knowledge base. Must be valid urls. */
  knowledge_base_urls?: (string)[];
};

export type KnowledgeBaseRequest = {
  /** Name of the knowledge base. Must be less than 40 characters. */
  knowledge_base_name: string;
  /** Texts to add to the knowledge base. */
  knowledge_base_texts?: ({ title: string; text: string })[];
  /** Files to add to the knowledge base. Limit to 25 files, where each file is limited to 50MB. */
  knowledge_base_files?: (string)[];
  /** URLs to be scraped and added to the knowledge base. Must be valid urls. */
  knowledge_base_urls?: (string)[];
  /** Whether to refresh eligible URL and connected-file sources automatically on a daily cadence. */
  enable_auto_refresh?: boolean;
  /** Maximum number of characters per chunk when splitting knowledge base. Default is 2000. content. Immutable after creation. */
  max_chunk_size?: number;
  /** Minimum number of characters per chunk. Chunks smaller than this will be merged with adjacent chunks. Must be less than max_chunk_size. Immutable after creation. Default is 400. */
  min_chunk_size?: number;
};

export type KnowledgeBaseResponse = {
  /** Unique id of the knowledge base. */
  knowledge_base_id: string;
  /** Name of the knowledge base. Must be less than 40 characters. */
  knowledge_base_name: string;
  /** Ingestion quota available to this knowledge base at response time. Includes unused lifetime fill allowance plus remaining rolling 30-day per-KB capacity. Pending reservations already consume capacity. Default per-KB rolling limits are 25 files, 50 texts, and 200 URLs; organization-specific increases are reflected in these counts. Legacy knowledge bases without fill allowance receive rolling capacity only. Deleting sources does not restore ingestion quota. These counts do not include the separate limits on how many sources a KB can hold, and do not guarantee a concurrent request will succeed. Create and add-source responses include reservations for accepted sources; background discovery and processing may change the counts. Returns null if current usage cannot be read. Null means unavailable, not zero remaining capacity. Configured ingestion_limits are still returned. Quota enforcement remains required for ingestion requests.  */
  remaining_ingestion_quota: { files: number; texts: number; urls: number } | null;
  ingestion_limits: KnowledgeBaseEffectiveIngestionLimits;
  /** Current processing state of the knowledge base:  - `in_progress`: Initial indexing is running. Source metadata may be   incomplete until indexing finishes. - `complete`: Initial indexing or the latest update or refresh   finished. Individual source failures may still be reported in   `error_messages`. - `error`: Initial indexing failed. Source metadata may be incomplete. - `refreshing_in_progress`: An existing knowledge base is being   updated. This includes indexing newly added sources or running a   manual or automatic refresh that re-indexes URLs, Google Drive   files, Microsoft OneDrive files, and pages from auto-crawling   paths. Previously indexed sources remain available during the   update, and the source list may change when it finishes.  */
  status: "in_progress" | "complete" | "error" | "refreshing_in_progress";
  /** Maximum number of characters per chunk when splitting knowledge base content. */
  max_chunk_size?: number;
  /** Minimum number of characters per chunk. Chunks smaller than this are merged with adjacent chunks. */
  min_chunk_size?: number;
  /** Sources of the knowledge base. Will be populated after the processing is done (when status is "complete"). */
  knowledge_base_sources?: (KnowledgeBaseSourceDocument | KnowledgeBaseSourceText | KnowledgeBaseSourceUrl)[];
  /** Whether eligible URL and connected-file sources refresh automatically on a daily cadence. */
  enable_auto_refresh?: boolean;
  /** Last refreshed timestamp (milliseconds since epoch). Only applicable when enable_auto_refresh is true. */
  last_refreshed_timestamp?: number;
};

/** Effective rolling 30-day ingestion limits. Each KB has an independent budget. Lifetime fill allowance and structural source-count caps are separate. */
export type KnowledgeBaseEffectiveIngestionLimits = {
  /** Shared limit for uploaded documents and all connected-file sources. */
  files: number;
  /** Limit for pasted-text sources. */
  texts: number;
  /** Limit for URL sources. */
  urls: number;
};

export type KnowledgeBaseSourceDocument = {
  /** Type of the knowledge base source. */
  type: "document";
  /** Unique id of the knowledge base source. */
  source_id: string;
  /** Filename of the document. */
  filename: string;
  /** URL of the document stored. */
  file_url: string;
  /** File size in bytes. */
  file_size: number;
};

export type KnowledgeBaseSourceText = {
  /** Type of the knowledge base source. */
  type: "text";
  /** Unique id of the knowledge base source. */
  source_id: string;
  /** Title of the text. */
  title: string;
  /** URL of the text content stored. */
  content_url: string;
};

export type KnowledgeBaseSourceUrl = {
  /** Type of the knowledge base source. */
  type: "url";
  /** Unique id of the knowledge base source. */
  source_id: string;
  /** URL used to be scraped and added to the knowledge base. */
  url: string;
};

/** Specifies what language (and dialect) the agent will operate in. For instance, selecting `en-GB` optimizes speech recognition for British English and indexes knowledge bases with English. If unset, will use default value `en-US`. */
export type Language = "en-US" | "en-IN" | "en-GB" | "en-AU" | "en-NZ" | "de-DE" | "es-ES" | "es-419" | "hi-IN" | "fr-FR" | "fr-CA" | "ja-JP" | "pt-PT" | "pt-BR" | "zh-CN" | "ru-RU" | "it-IT" | "ko-KR" | "nl-NL" | "nl-BE" | "pl-PL" | "tr-TR" | "vi-VN" | "ro-RO" | "bg-BG" | "ca-ES" | "th-TH" | "da-DK" | "fi-FI" | "el-GR" | "hu-HU" | "id-ID" | "no-NO" | "sk-SK" | "sv-SE" | "lt-LT" | "lv-LV" | "cs-CZ" | "ms-MY" | "af-ZA" | "ar-SA" | "az-AZ" | "bs-BA" | "cy-GB" | "fa-IR" | "fil-PH" | "gl-ES" | "he-IL" | "hr-HR" | "hy-AM" | "is-IS" | "kk-KZ" | "kn-IN" | "mk-MK" | "mr-IN" | "ne-NP" | "sl-SI" | "sr-RS" | "sw-KE" | "ta-IN" | "ur-IN" | "yue-CN" | "uk-UA";

/** Available LLM models for agents. */
export type LlmModel = "gpt-4.1" | "gpt-4.1-mini" | "gpt-5" | "gpt-5-mini" | "gpt-5-nano" | "gpt-5.1" | "gpt-5.2" | "gpt-5.4" | "gpt-5.4-mini" | "gpt-5.4-nano" | "gpt-5.5" | "gpt-5.6-terra" | "gpt-5.6-luna" | "gpt-6.3-astra" | "gpt-6.2-astra" | "gpt-6.2-sol" | "gpt-6-astra" | "gpt-6-sol" | "gpt-6.1-sol" | "gpt-6.1-terra" | "gpt-6-luna" | "tell-1" | "claude-4.6-sonnet" | "claude-5-opus" | "claude-5.5-opus" | "claude-5-sonnet" | "claude-5.6-sonnet" | "claude-5.5-sonnet" | "claude-5.5-haiku" | "claude-4.5-haiku" | "gemini-3.0-flash" | "gemini-3.1-flash-lite" | "gemini-3.5-flash" | "gemini-3.5-flash-lite" | "gemini-3.6-flash" | "gemini-3.7-flash" | "gemini-3.8-flash" | "gemini-4-neon" | "gemini-helium" | "gemini-4-hydrogen" | "gemini-4-carbon" | "gemini-4-argon";

export type McpNode = NodeBase & { type: "mcp"; mcp_id: string; mcp_tool_name: string; edges?: (NodeEdge)[]; else_edge?: ElseEdge; execution_status_variable?: ExecutionStatusVariable; response_variables?: { [key: string]: string | undefined }; speak_during_execution?: boolean; instruction?: NodeInstruction; wait_for_result: boolean; enable_typing_sound?: boolean; finetune_transition_examples?: (NodeFinetuneTransitionExample)[] };

export type McpToolDefinition = {
  /** Name of the MCP tool. */
  name: string;
  /** Description of what the MCP tool does. */
  description: string;
  /** JSON schema defining the input parameters for the tool. */
  inputSchema: { [key: string]: unknown };
};

export type McpTool = {
  type: "mcp";
  /** Unique id of the MCP. */
  mcp_id?: string;
  /** Name of the MCP tool. */
  name: string;
  /** Description of the MCP tool. */
  description: string;
  /** The input schema of the MCP tool. */
  input_schema?: { [key: string]: string | undefined };
  execution_status_variable?: ExecutionStatusVariable;
  /** Response variables to add to dynamic variables, key is the variable name, value is the path to the variable in the response */
  response_variables?: { [key: string]: string | undefined };
  /** Determines whether the agent would say sentence like "One moment, let me check that." when executing the function. Recommend to turn on if your function call takes over 1s (including network) to complete, so that your agent remains responsive. */
  speak_during_execution?: boolean;
  /** Determines whether the agent would call LLM another time and speak when the result of function is obtained. Usually this needs to get turned on so user can get update for the function call. */
  speak_after_execution?: boolean;
  /** The description for the sentence agent say during execution. Only applicable when speak_during_execution is true. Can write what to say or even provide examples. The default is "The message you will say to callee when calling this tool. Make sure it fits into the conversation smoothly.". */
  execution_message_description?: string;
  /** Type of execution message. "prompt" means the agent will use execution_message_description as a prompt to generate the message. "static_text" means the agent will speak the execution_message_description directly. Defaults to "prompt". */
  execution_message_type?: "prompt" | "static_text";
  /** If true, play a typing sound on the agent audio track while this MCP tool is executing. */
  enable_typing_sound?: boolean;
};

export type Mcp = {
  name: string;
  /** The URL of the MCP server. */
  url: string;
  /** Headers to add to the MCP connection request. */
  headers?: { [key: string]: string | undefined };
  /** Query parameters to append to the  MCP connection request URL. */
  query_params?: { [key: string]: string | undefined };
  /** Maximum time to wait for an MCP tool call to return (in milliseconds). Values below 60,000 are treated as 60,000, and values above 600,000 are treated as 600,000. Default to 60,000 ms (1 minute). */
  timeout_ms?: number;
};

export type MessageOrToolCall = Message | ToolCallInvocationMessage | ToolCallResultMessage | NodeTransitionMessage | StateTransitionMessage | InjectedMessage | SmsMessage;

/** Same shape as chat completion messages. message_id and created_timestamp are optional — server generates them if omitted. */
export type ChatMessageInput = MessageBase | ToolCallInvocationMessageBase | ToolCallResultMessageBase | NodeTransitionMessageBase | StateTransitionMessageBase | InjectedMessageBase | SmsMessageBase;

export type MessageBase = {
  customer_defined_metadata?: { transfer_target_name?: string };
  /** Unique id of the message */
  message_id?: string;
  /** Whether this message is sent by the AI agent, user, or human transfer target. */
  role: "agent" | "user" | "transfer_target";
  /** Content of the message */
  content: string;
  /** Multimedia attachments received with this message (MMS). Display only; a textual summary of each attachment is already included in content. Response only — supplying it in a request has no effect and is silently ignored. Omitted from PII-scrubbed messages. */
  multimedia?: (SmsMultimediaItem)[];
  /** Create timestamp of the message */
  created_timestamp?: number;
};

export type Message = MessageBase & unknown;

export type InjectedMessageBase = {
  /** Unique id of the message */
  message_id?: string;
  /** External context injected into the conversation via the update-live-call API. Not spoken by either party. */
  role: "injected";
  /** The injected context text. */
  content: string;
  /** Create timestamp of the message */
  created_timestamp?: number;
};

export type InjectedMessage = InjectedMessageBase & unknown;

export type SmsMessageBase = {
  /** Unique id of the message */
  message_id?: string;
  /** SMS message exchanged during the call (for example received from the user). Woven into the transcript and shown to the agent, but not part of the spoken conversation. */
  role: "sms";
  /** Text content of the SMS message. */
  content: string;
  /** Multimedia attachments (MMS). Display only; not relayed into the spoken conversation. */
  multimedia?: (SmsMultimediaItem)[];
  /** Create timestamp of the message */
  created_timestamp?: number;
};

export type SmsMessage = SmsMessageBase & unknown;

/** The speech-to-speech model to use */
export type S2SModel = "gpt-realtime-2.1" | "gpt-realtime-2.1-mini" | "gpt-realtime-2" | "gpt-realtime-1.5" | "gpt-realtime" | "gpt-realtime-mini" | "grok-voice-3.0";

/** Capacity tier for a model. standard is always available. fast draws from dedicated capacity for lower, steadier latency, and ultrafast is faster still on voice agents; faster tiers cost more. Each model offers its own set of tiers, and a tier the model does not offer is rejected. */
export type ServiceTier = "standard" | "fast" | "ultrafast";

export type TextModelRef = {
  model: LlmModel;
  tier?: ServiceTier;
};

/** Backup models are supported only for call agents. Response engines with a backup model cannot be used by chat agents. */
export type BackupModelRef = {
  model: LlmModel;
  tier?: ServiceTier;
  /** How long to prefer the primary model's output while both models run, in milliseconds. Defaults to 1500. */
  kick_in_timeout_ms?: number;
};

export type S2SModelRef = {
  model: S2SModel;
};

export type NullableBackupModelRef = BackupModelRef | null | null;

/** Model settings for the response engine. type decides which models primary and backup accept. On update, each top-level key replaces the current one and omitted keys are kept; set backup to null to remove it. Changing type requires primary and clears backup, while temperature carries over. In agent_override, type is required whenever primary is set; setting backup to null disables it for that call only. */
export type ModelConfig = CascadingModelConfig | S2SModelConfig | DuplexModelConfig;

export type CascadingModelConfig = {
  /** Runs a text LLM with a separate voice. This is the default type. */
  type?: "cascading";
  primary?: TextModelRef;
  /** A text LLM that runs alongside the primary and takes over when the primary is slow. */
  backup?: NullableBackupModelRef;
  temperature?: ModelTemperature;
};

export type S2SModelConfig = {
  /** Runs a speech-to-speech model. */
  type?: "s2s";
  primary?: S2SModelRef;
  temperature?: ModelTemperature;
};

export type DuplexModelRef = {
  model: "gpt-live-1.2" | "gpt-live-1.1" | "gpt-live-1";
};

/** Retell LLMs only. A full-duplex voice model talks to the user and delegates to a cascading backend model, which runs the LLM's prompt, tools and knowledge base. Requires backend, and the Retell LLM's voice_prompt. Tools' speak_during_execution is ignored, since the voice model covers the wait itself, and speak_after_execution is always on. */
export type DuplexModelConfig = {
  /** Runs a full-duplex voice model with a cascading backend. */
  type?: "duplex";
  primary?: DuplexModelRef;
  /** The text LLM that answers the voice model's delegations. */
  backend?: TextModelRef;
  /** A backup for the backend model. */
  backup?: NullableBackupModelRef;
  temperature?: ModelTemperature;
};

/** Randomness of the response, from 0 to 1. Defaults to 0; a lower value is recommended for tool calling. */
export type ModelTemperature = number;

/** Model override for this node. Only cascading flows use it. */
export type NodeModelConfig = {
  primary: TextModelRef;
};

export type NullableNodeModelConfig = NodeModelConfig | null | null;

export type NodeBase = NodeBaseCommon & { model_config?: NullableNodeModelConfig };

export type NodeBaseCommon = {
  /** Unique identifier for the node */
  id: string;
  /** Optional name for display purposes */
  name?: string;
  global_node_setting?: GlobalNodeSetting;
  /** Position for frontend display */
  display_position?: { x?: number; y?: number };
};

/** A connection between conversation-flow nodes. When used in a node's edges array, transitions when its condition matches. Equation conditions compare dynamic variables and are checked in array order; the first match wins. If no equation matches, the LLM evaluates prompt conditions against the conversation and selects a matching transition, if any. */
export type NodeEdge = {
  /** Unique identifier for the edge */
  id: string;
  transition_condition: PromptCondition | EquationCondition;
  /** ID of the destination node */
  destination_node_id?: string;
};

export type NodeFinetuneConversationExample = {
  /** Unique identifier for the example */
  id: string;
  /** The example transcript to finetune how the conversation should be. */
  transcript: (FinetuneExampleUtterance)[];
};

export type NodeFinetuneTransitionExample = {
  /** Unique identifier for the example */
  id: string;
  /** The example transcript to finetune how the node should transition. */
  transcript: (FinetuneExampleUtterance)[];
  /** Optional destination node ID */
  destination_node_id?: string;
};

export type NodeInstructionPrompt = {
  /** Type of instruction */
  type: "prompt";
  /** The prompt text for the instruction */
  text: string;
};

export type NodeInstructionStaticText = {
  /** Type of instruction */
  type: "static_text";
  /** The static text for the instruction */
  text: string;
};

export type SmsInstructionTemplate = {
  /** Type of instruction */
  type: "template";
  /** The template to use for the instruction. "info_collection" sends a predefined message requesting information from the user. */
  template: "info_collection";
};

export type NodeInstruction = NodeInstructionPrompt | NodeInstructionStaticText;

export type NodeTool = CustomTool | AppTool & { tool_id: string };

export type NodeTransitionMessageBase = {
  /** Unique id of the message */
  message_id?: string;
  /** This is a node transition. */
  role: "node_transition";
  /** Former node id */
  former_node_id?: string;
  /** Former node name */
  former_node_name?: string;
  /** New node id */
  new_node_id?: string;
  /** New node name */
  new_node_name?: string;
  /** How this node was reached. "global" means a global node transition, "global_go_back" means returning from a global node, "interrupt_go_back" means going back due to user interruption, and "normal" means a regular edge transition. */
  transition_type?: "global" | "global_go_back" | "interrupt_go_back" | "normal";
  /** Create timestamp of the message */
  created_timestamp?: number;
};

export type NodeTransitionMessage = NodeTransitionMessageBase & { edge_id?: string; go_back_condition_id?: string };

export type NodeTransitionUtterance = {
  /** This is result of a node transition */
  role: "node_transition";
  /** Former node id */
  former_node_id: string;
  /** Former node name */
  former_node_name: string;
  /** New node id */
  new_node_id: string;
  /** New node name */
  new_node_name: string;
  /** How this node was reached. "global" means a global node transition, "global_go_back" means returning from a global node, "interrupt_go_back" means going back due to user interruption, and "normal" means a regular edge transition. */
  transition_type?: "global" | "global_go_back" | "interrupt_go_back" | "normal";
  /** Id of the edge that this transition followed. Set only on normal transitions. */
  edge_id?: string;
  /** Id of the go-back condition that this transition met. Set only on global_go_back transitions. */
  go_back_condition_id?: string;
};

/** Available LLM models for agents. */
export type NullableLlmModel = "gpt-4.1" | "gpt-4.1-mini" | "gpt-5" | "gpt-5-mini" | "gpt-5-nano" | "gpt-5.1" | "gpt-5.2" | "gpt-5.4" | "gpt-5.4-mini" | "gpt-5.4-nano" | "gpt-5.5" | "gpt-5.6-terra" | "gpt-5.6-luna" | "gpt-6.3-astra" | "gpt-6.2-astra" | "gpt-6.2-sol" | "gpt-6-astra" | "gpt-6-sol" | "gpt-6.1-sol" | "gpt-6.1-terra" | "gpt-6-luna" | "tell-1" | "claude-4.6-sonnet" | "claude-5-opus" | "claude-5.5-opus" | "claude-5-sonnet" | "claude-5.6-sonnet" | "claude-5.5-sonnet" | "claude-5.5-haiku" | "claude-4.5-haiku" | "gemini-3.0-flash" | "gemini-3.1-flash-lite" | "gemini-3.5-flash" | "gemini-3.5-flash-lite" | "gemini-3.6-flash" | "gemini-3.7-flash" | "gemini-3.8-flash" | "gemini-4-neon" | "gemini-helium" | "gemini-4-hydrogen" | "gemini-4-carbon" | "gemini-4-argon" | null | null;

export type NumberAnalysisData = {
  /** Type of the variable to extract. */
  type: "number";
  /** Name of the variable. */
  name: string;
  /** Description of the variable. */
  description: string;
  /** Whether this data is required. Defaults to true. If true and the data is not extracted, the call will be marked as unsuccessful. Set to false to let the field stay empty when the call has no applicable value; this is the "Allow empty value" setting in the dashboard. */
  required?: boolean;
  /** Instruction for deciding whether to populate this field. Only used when required is false. */
  conditional_prompt?: string;
};

/** System preset for post-call analysis (voice agents). Use in post_call_analysis_data to override prompts or mark fields optional. */
export type CallPresetAnalysisData = {
  /** Identifies this item as a system preset. */
  type: "system-presets";
  /** Preset identifier for voice agent analysis. */
  name: "call_summary" | "call_successful" | "user_sentiment";
  /** Prompt or description for this preset. */
  description?: string;
  /** If false, this field is optional in the analysis. If true or unset, the field is required. */
  required?: boolean;
  /** Instruction for deciding whether to populate this field. Only used when required is false. */
  conditional_prompt?: string;
};

/** System preset for post-chat analysis (chat agents). Use in post_chat_analysis_data to override prompts or mark fields optional. */
export type ChatPresetAnalysisData = {
  /** Identifies this item as a system preset. */
  type: "system-presets";
  /** Preset identifier for chat agent analysis. */
  name: "chat_summary" | "chat_successful" | "user_sentiment";
  /** Prompt or description for this preset. */
  description?: string;
  /** If false, this field is optional in the analysis. If true or unset, the field is required. */
  required?: boolean;
  /** Instruction for deciding whether to populate this field. Only used when required is false. */
  conditional_prompt?: string;
};

export type PiiConfig = {
  /** The processing mode for PII scrubbing. Currently only post-call is supported. */
  mode: "post_call";
  /** List of PII categories to scrub from transcripts and recordings. PII redaction is only active when this list is non-empty; an empty array means no PII scrubbing is performed. */
  categories: ("person_name" | "address" | "email" | "phone_number" | "ssn" | "passport" | "driver_license" | "credit_card" | "bank_account" | "password" | "pin" | "medical_id" | "date_of_birth" | "customer_account_number")[];
};

export type GuardrailConfig = {
  /** Selected prohibited agent topic categories to check. When agent messages contain these topics, they will be replaced with a placeholder message. */
  output_topics?: ("harassment" | "self_harm" | "sexual_exploitation" | "violence" | "defense_and_national_security" | "illicit_and_harmful_activity" | "gambling" | "regulated_professional_advice" | "child_safety_and_exploitation")[] | null;
  /** Selected prohibited user topic categories to check. When user messages contain these topics, the agent will respond with a placeholder message instead of processing the request. */
  input_topics?: ("platform_integrity_jailbreaking")[] | null;
};

/** Configuration for an enabled handbook. Omit custom_prompt or set it to null to use the Retell-provided prompt. An empty string intentionally injects no prompt for this handbook. */
export type HandbookEntryConfig = {
  custom_prompt?: string | null;
};

export type HandbookPrompts = {
  customer_support: string;
  conversational: string;
  natural_filler_words: string;
  high_empathy: string;
  echo_verification: string;
  nato_phonetic_alphabet: string;
  speech_normalization: string;
  smart_matching: string;
  ai_disclosure: string;
  scope_boundaries: string;
};

export type LegacyBooleanOrHandbookEntryConfig = HandbookEntryConfig;

/** Independently selectable handbook prompts for voice agents. An empty object enables the Retell-provided prompt. Set custom_prompt to use custom instructions, or omit a handbook to disable it. */
export type VoiceHandbookConfig = {
  /** Customer Support handbook. */
  customer_support?: HandbookEntryConfig;
  /** Conversational handbook. */
  conversational?: HandbookEntryConfig;
  /** Sprinkle natural speech fillers like "um", "you know" for a more human, conversational tone. */
  natural_filler_words?: LegacyBooleanOrHandbookEntryConfig;
  /** Warm acknowledgment of caller concerns. */
  high_empathy?: LegacyBooleanOrHandbookEntryConfig;
  /** Repeat back and confirm important details (voice only). */
  echo_verification?: LegacyBooleanOrHandbookEntryConfig;
  /** Spell using NATO phonetic alphabet style (voice only). */
  nato_phonetic_alphabet?: LegacyBooleanOrHandbookEntryConfig;
  /** Convert numbers/dates/currency to spoken forms (voice only). */
  speech_normalization?: LegacyBooleanOrHandbookEntryConfig;
  /** Treat near-match similar words as same entity to reduce impact of transcription error (voice only). */
  smart_matching?: LegacyBooleanOrHandbookEntryConfig;
  /** When asked, acknowledge being a virtual assistant. */
  ai_disclosure?: LegacyBooleanOrHandbookEntryConfig;
  /** Stay within prompt/context scope, don't invent details. */
  scope_boundaries?: LegacyBooleanOrHandbookEntryConfig;
};

/** Independently selectable handbook prompts for chat agents. Only the listed chat-supported handbooks are accepted. An empty object enables the Retell-provided prompt. Set custom_prompt to use custom instructions, or omit a handbook to disable it. */
export type ChatHandbookConfig = {
  /** Customer Support handbook. */
  customer_support?: HandbookEntryConfig;
  /** Conversational handbook. */
  conversational?: HandbookEntryConfig;
  /** Warm acknowledgment of caller concerns. */
  high_empathy?: LegacyBooleanOrHandbookEntryConfig;
  /** When asked, acknowledge being a virtual assistant. */
  ai_disclosure?: LegacyBooleanOrHandbookEntryConfig;
  /** Stay within prompt/context scope, don't invent details. */
  scope_boundaries?: LegacyBooleanOrHandbookEntryConfig;
};

/** SIP codec preferences for custom phone numbers and enterprise Bandwidth phone numbers, used for inbound and outbound gateway calls. Include AMR-WB first to prefer HD Voice, with standard codecs after it for fallback. Retell-managed Twilio and Telnyx phone numbers do not support this setting. An empty list uses the gateway's default codecs. Codec names are extensible and are not limited to the examples. */
export type SipCodecList = (string)[];

/** A filter value, not a stored value. It maps to the `spam_check_enabled` and `spam_status` fields of PhoneNumberResponse. clean / spam: enrolled, and `spam_status` equals the value. unknown: enrolled, and `spam_status` is absent. not_enrolled: `spam_check_enabled` is false or absent. */
export type PhoneNumberSpamStatus = "clean" | "spam" | "unknown" | "not_enrolled";

/** Filters for listing phone numbers. All provided filters are connected with AND. */
export type PhoneNumberListFilter = {
  /** Substring match against the phone number, pretty phone number, or nickname. The nickname match ignores case. */
  query?: string;
  spam_status?: EnumFilter & { value?: (PhoneNumberSpamStatus)[] };
  /** Matches numbers that have a custom SMS configuration or an approved A2P application. */
  sms?: BooleanFilter & { value?: true };
  /** Matches numbers that have an active phone verification. */
  verified_number?: BooleanFilter & { value?: true };
  /** Matches numbers that have an active branded call registration. */
  branded_call?: BooleanFilter & { value?: true };
  phone_number_type?: EnumFilter & { value?: ("retell-twilio" | "retell-telnyx" | "retell-bandwidth" | "custom")[] };
  /** Matches numbers with any listed agent among their inbound agents. For an agent with `version`, a number matches when it is bound to a listed version or to a tag in `inbound_agent_tags`. */
  inbound_agents?: (AgentFilter & { agent_id?: string; version?: (number)[] })[];
  /** Agent version tags, such as `production`. Without `inbound_agents`, matches numbers whose inbound agent is bound through one of these tags. */
  inbound_agent_tags?: EnumFilter & { value?: (string)[] };
  /** Matches numbers with any listed agent among their outbound agents. For an agent with `version`, a number matches when it is bound to a listed version or to a tag in `outbound_agent_tags`. */
  outbound_agents?: (AgentFilter & { agent_id?: string; version?: (number)[] })[];
  /** Agent version tags, such as `production`. Without `outbound_agents`, matches numbers whose outbound agent is bound through one of these tags. */
  outbound_agent_tags?: EnumFilter & { value?: (string)[] };
};

export type PhoneNumberResponse = {
  /** E.164 format of the number (+country code, then number with no space, no special characters), used as the unique identifier for phone number APIs. */
  phone_number: string;
  /** Type of the phone number. */
  phone_number_type: "retell-twilio" | "retell-telnyx" | "retell-bandwidth" | "custom";
  /** Pretty printed phone number, provided for your reference. */
  phone_number_pretty?: string;
  /** List of ISO 3166-1 alpha-2 country codes from which inbound calls are allowed. If not set or empty, calls from all countries are allowed. */
  allowed_inbound_country_list?: (string)[] | null;
  /** List of ISO 3166-1 alpha-2 country codes to which outbound calls are allowed. If not set or empty, calls to all countries are allowed. */
  allowed_outbound_country_list?: (string)[] | null;
  /** Area code of the number to obtain. Format is a 3 digit integer. Currently only supports US area code. */
  area_code?: number;
  /** Whether the number has a custom SMS configuration. */
  custom_sms_enabled: boolean;
  /** Whether the number can send SMS, through a custom SMS configuration or an approved A2P application. Returned only by `GET` and `POST` `/v2/list-phone-numbers`. */
  sms_enabled?: boolean;
  /** Latest spam test result for this number. Absent until the first vendor result arrives. */
  spam_status?: "clean" | "spam";
  /** Whether this number is enrolled in daily spam testing. */
  spam_check_enabled?: boolean;
  /** Inbound agents to bind to the number with weights. If set and non-empty, one agent will be picked randomly for each inbound call, with probability proportional to the weight. Total weights must add up to 1. */
  inbound_agents?: (AgentWeight)[] | null;
  /** Outbound agents to bind to the number with weights. If set and non-empty, one agent will be picked randomly for each outbound call, with probability proportional to the weight. Total weights must add up to 1. */
  outbound_agents?: (AgentWeight)[] | null;
  /** Inbound SMS agents to bind to the number with weights. If set and non-empty, one agent will be picked randomly for each inbound SMS, with probability proportional to the weight. Total weights must add up to 1. */
  inbound_sms_agents?: (AgentWeight)[] | null;
  /** Outbound SMS agents to bind to the number with weights. If set and non-empty, one agent will be picked randomly for each outbound SMS, with probability proportional to the weight. Total weights must add up to 1. */
  outbound_sms_agents?: (AgentWeight)[] | null;
  /** Nickname of the number. This is for your reference only. */
  nickname?: string | null;
  /** If set, Retell will send a webhook for inbound calls, where you can override the agent ID, set dynamic variables, reject the call, and configure other fields specific to that call. Includes call_inbound.call_id for deduplication across HTTP retries. Early setup failures may not create a call history record. */
  inbound_webhook_url?: string | null;
  /** If set, Retell will send a webhook for inbound SMS, where you can override the agent ID, set dynamic variables, reject the SMS, and configure other fields specific to that chat. Includes chat_inbound.chat_id for deduplication across HTTP retries. Early setup failures may not create a chat history record. */
  inbound_sms_webhook_url?: string | null;
  /** Last modification timestamp (milliseconds since epoch). Either the time of last update or creation if no updates available. */
  last_modification_timestamp: number;
  sip_outbound_trunk_config?: { termination_uri?: string | null; auth_username?: string | null; transport?: string | null; codecs?: SipCodecList } | null;
  /** When inbound call concurrency is reached and a slot does not free up after extended ringing, the call will fall back to this number. Can be either a Retell phone number or an external number. Cannot be the same as this phone number, and cannot be a number that already has its own fallback configured (prevents nested forwarding). */
  fallback_number?: string | null;
  /** Whether inbound fallback is enabled for this phone number. When enabled, inbound calls are transferred to the fallback number. */
  inbound_fallback_enabled?: boolean;
};

export type PostCallAnalysisSetting = "both_agents" | "only_destination_agent";

export type PressDigitNode = NodeBase & { type: "press_digit"; instruction: NodeInstructionPrompt; delay_ms?: number; edges?: (NodeEdge)[]; else_edge?: ElseEdge; finetune_transition_examples?: (NodeFinetuneTransitionExample)[] };

export type PressDigitTool = {
  type: "press_digit";
  /** Name of the tool. Must be unique within all tools available to LLM at any given time (general tools + state tools + state transitions). Must be consisted of a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 64 (no space allowed). */
  name: string;
  /** Describes what the tool does, sometimes can also include information about when to call the tool. */
  description?: string;
  /** Delay in milliseconds before pressing the digit, because a lot of IVR systems speak very slowly, and a delay can make sure the agent hears the full menu. Default to 1000 ms (1s). Valid range is 0 to 5000 ms (inclusive). */
  delay_ms?: number;
};

export type ProductCost = {
  /** Product name that has a cost associated with it. */
  product: string;
  /** Unit price of the product in cents per second. */
  unit_price?: number;
  /** Cost for the product in cents for the duration of the call. */
  cost: number;
  /** True if this cost item uses transfer-leg telephony pricing. */
  is_transfer_leg_cost?: boolean;
};

export type PromptCondition = {
  type: "prompt";
  /** Prompt condition text */
  prompt: string;
};

export type ResponseEngineConversationFlow = {
  /** type of the Response Engine. */
  type: "conversation-flow";
  /** ID of the Conversation Flow Response Engine. */
  conversation_flow_id: string;
  /** Version of the Conversation Flow Response Engine. */
  version?: number | null;
};

export type ResponseEngineCustomLm = {
  /** type of the Response Engine. */
  type: "custom-llm";
  /** LLM websocket url of the custom LLM. */
  llm_websocket_url: string;
};

export type ResponseEngineRetellLm = {
  /** type of the Response Engine. */
  type: "retell-llm";
  /** id of the Retell LLM Response Engine. */
  llm_id: string;
  /** Version of the Retell LLM Response Engine. */
  version?: number | null;
};

export type ResponseEngine = ResponseEngineRetellLm | ResponseEngineCustomLm | ResponseEngineConversationFlow;

/** Response engine for test cases. Custom LLM is not supported. */
export type RetellResponseEngine = ResponseEngineRetellLm | ResponseEngineConversationFlow;

export type RetellLlmResponse = { llm_id: string; version?: number; is_published?: boolean } & RetellLlmRequest & { last_modification_timestamp: number };

/** Override properties for Retell LLM configuration in agent override requests. */
export type RetellLlmOverride = {
  /** A list of tools the model may call (to get external knowledge, call API, etc). You can select from some common predefined tools like end call, transfer call, etc; or you can create your own custom tool for the LLM to use.  - Tools of LLM (with state) = general tools + state tools + state transitions - Tools of LLM (no state) = general tools  In agent_override.retell_llm, this replaces the saved general tools for that call only. Omit to keep the saved tools. Send [] or null to disable all general tools. To disable one tool, send the complete list of tools to keep. State tools and state transitions are unchanged. This override is not allowed when authenticating with a public key.  */
  general_tools?: (Tool)[] | null;
  model_config?: ModelConfig;
  /** A list of knowledge base ids to use for this resource. */
  knowledge_base_ids?: (string)[] | null;
  /** Knowledge base IDs available to the shared as-needed search tool. */
  as_needed_knowledge_base_ids?: (string)[];
  /** Knowledge base configuration for RAG retrieval. */
  kb_config?: KbConfig;
  /** Settings for the shared as-needed knowledge base search tool. */
  as_needed_kb_config?: AsNeededKbConfig;
  /** The speaker who starts the conversation. Required. Must be either 'user' or 'agent'. */
  start_speaker?: "user" | "agent";
  /** If set, the AI will begin the conversation after waiting for the user for the duration (in milliseconds) specified by this attribute. This only applies if the agent is configured to wait for the user to speak first. If not set, the agent will wait indefinitely for the user to speak. */
  begin_after_user_silence_ms?: number | null;
  /** First utterance said by the agent in the call. If not set, LLM will dynamically generate a message. If set to "", agent will wait for user to speak first. */
  begin_message?: string | null;
  /** If set to false, the user cannot interrupt the agent's opening message, whether it is the begin_message or generated by the LLM. This also covers the opening said after begin_after_user_silence_ms. DTMF still interrupts if allow_dtmf_interruption is true. Speech said during the opening is still transcribed. trigger_response from the update live call API is ignored during the opening. Does not apply to duplex models. Default to true. */
  allow_begin_message_interruption?: boolean | null;
};

export type RetellLlmRequest = RetellLlmOverride & { general_prompt?: string | null; voice_prompt?: string | null; starting_state?: string | null; default_dynamic_variables?: { [key: string]: string | undefined } | null; mcps?: (Mcp)[] | null; is_transfer_llm?: boolean | null };

export type SendSmsTool = {
  /** Name of the tool. Must be unique within all tools available to LLM at any given time (general tools + state tools + state edges). Must be consisted of a-z, A-Z, 0-9, or contain underscores and dashes, with a maximum length of 64 (no space allowed). */
  name: string;
  type: "send_sms";
  /** Describes what the tool does, sometimes can also include information about when to call the tool. */
  description?: string;
  /** If true, the agent will speak a short line before sending the SMS. If omitted, defaults to true (same as end_call / transfer_call tools). */
  speak_during_execution?: boolean;
  /** Describes what to say before sending the SMS. Only applicable when speak_during_execution is true. */
  execution_message_description?: string;
  /** Type of execution message. "prompt" means the agent will use execution_message_description as a prompt to generate the message. "static_text" means the agent will speak the execution_message_description directly. Defaults to "prompt". */
  execution_message_type?: "prompt" | "static_text";
  sms_content: SmsContent;
  /** SMS sender number configuration. If omitted, the message is sent from the agent's phone number. */
  sms_sender?: SmsSender | { [key: string]: unknown } | null;
  /** SMS destination number configuration. If omitted, the message is sent to the customer number on the call. */
  sms_destination?: SmsDestination | { [key: string]: unknown } | null;
  /** Whether the agent should speak after the SMS tool finishes execution. */
  speak_after_execution?: boolean;
};

export type SmsSender = { type: "current_number" } | { type: "retell_long_code" };

export type SmsDestination = { type: "customer_number" } | { type: "phone_number"; phone_number: string; ignore_e164_validation?: boolean };

/** For conversation and subagent nodes, transitions after the agent finishes speaking, without waiting for a user response. Use as the node's only outgoing edge. */
export type SkipResponseEdge = NodeEdge & { transition_condition: { type: "prompt"; prompt: "Skip response" } };

/** For conversation and subagent nodes, transitions unconditionally after the user responds. Use as the node's only outgoing edge. */
export type AlwaysEdge = NodeEdge & { transition_condition: { type: "prompt"; prompt: "Always" } };

export type SmsContentInferred = {
  type?: "inferred";
  /** The prompt to be used to help infer the SMS content. The model will take the global prompt, the call transcript, and this prompt together to deduce the right message to send. Can contain dynamic variables. */
  prompt?: string;
};

export type SmsContentPredefined = {
  type?: "predefined";
  /** The static message to be sent in the SMS. Can contain dynamic variables. */
  text?: string;
};

export type SmsContentTemplate = {
  type: "template";
  /** The template to use for the SMS content. "info_collection" sends a predefined message requesting information from the user. */
  template: "info_collection";
};

export type SmsContent = SmsContentPredefined | SmsContentInferred | SmsContentTemplate;

/** Transition followed by an SMS node when generating the message content or sending the message fails. */
export type SmsFailedEdge = NodeEdge & { transition_condition: { type: "prompt"; prompt: "Failed to send" } };

export type SmsNode = NodeBase & { type: "sms"; instruction: NodeInstruction | SmsInstructionTemplate; success_edge: SmsSuccessEdge; failed_edge: SmsFailedEdge; sms_sender?: SmsSender | { [key: string]: unknown } | null; sms_destination?: SmsDestination | { [key: string]: unknown } | null };

/** Transition followed by an SMS node after the send operation reports success. */
export type SmsSuccessEdge = NodeEdge & { transition_condition: { type: "prompt"; prompt: "Sent successfully" } };

export type StateTransitionMessageBase = {
  /** Unique id of the message */
  message_id?: string;
  /** This is a state transition. */
  role: "state_transition";
  /** Former state name */
  former_state_name?: string;
  /** New state name */
  new_state_name?: string;
  /** Create timestamp of the message */
  created_timestamp?: number;
};

export type StateTransitionMessage = StateTransitionMessageBase & unknown;

export type StringAnalysisData = {
  /** Type of the variable to extract. */
  type: "string";
  /** Name of the variable. */
  name: string;
  /** Description of the variable. */
  description: string;
  /** Examples of the variable value to teach model the style and syntax. */
  examples?: (string)[];
  /** Whether this data is required. Defaults to true. If true and the data is not extracted, the call will be marked as unsuccessful. Set to false to let the field stay empty when the call has no applicable value; this is the "Allow empty value" setting in the dashboard. */
  required?: boolean;
  /** Instruction for deciding whether to populate this field. Only used when required is false. */
  conditional_prompt?: string;
};

export type TestCaseBatchJob = {
  /** Unique identifier for the test case batch job */
  test_case_batch_job_id: string;
  /** Status of the batch job */
  status: "in_progress" | "complete";
  response_engine: ResponseEngine;
  /** Number of test cases that passed */
  pass_count: number;
  /** Number of test cases that failed */
  fail_count: number;
  /** Number of test cases that encountered errors */
  error_count: number;
  /** Total number of test cases in the batch */
  total_count: number;
  /** Timestamp when the batch job was created (milliseconds since epoch) */
  creation_timestamp: number;
  /** Timestamp when the batch job was last modified (milliseconds since epoch) */
  user_modified_timestamp: number;
};

export type TestCaseDefinitionInput = {
  /** Name of the test case definition */
  name?: string;
  /** Response engine to use for the test case. Custom LLM is not supported. */
  response_engine?: RetellResponseEngine;
  /** User prompt to simulate in the test case */
  user_prompt?: string;
  /** Array of metric names to evaluate */
  metrics?: (string)[];
  /** Dynamic variables to inject into the response engine */
  dynamic_variables?: { [key: string]: string | undefined };
  /** Mock tool calls for testing */
  tool_mocks?: (ToolMock)[];
  /** LLM model to use for simulation */
  llm_model?: LlmModel;
};

export type TestCaseDefinition = TestCaseDefinitionInput & { test_case_definition_id: string; type: "simulation"; creation_timestamp: number; user_modified_timestamp: number };

export type TestCaseJob = {
  /** Unique identifier for the test case job */
  test_case_job_id: string;
  /** Status of the test case job. `pending` means the run is queued but has not started yet; it becomes `in_progress` once a worker picks it up, then resolves to `pass`, `fail`, or `error`. */
  status: "pending" | "in_progress" | "pass" | "fail" | "error";
  /** ID of the test case definition used */
  test_case_definition_id: string;
  /** Snapshot of the test case definition at time of execution */
  test_case_definition_snapshot: TestCaseDefinition;
  /** Snapshot of the transcript generated during test execution. Can be either ConversationFlowPlaygroundSnapshot or RetellLlmPlaygroundSnapshot */
  transcript_snapshot?: { [key: string]: unknown } | null;
  /** Explanation of the test result */
  result_explanation?: string | null;
  /** Timestamp when the test case job was created (milliseconds since epoch) */
  creation_timestamp: number;
  /** Timestamp when the test case job was last modified (milliseconds since epoch) */
  user_modified_timestamp: number;
};

/** Decides which calls to the tool this mock applies to, based on the arguments the LLM passes to the tool. */
export type ToolMockInputMatchRule = { type: "any" } | { type: "partial_match"; args: { [key: string]: unknown } };

/** A fake response for one tool. During a simulation, when a tool call matches `tool_name`, `node_id` and `input_match_rule`, the real tool is not run; `output` is returned to the LLM instead. This keeps runs deterministic and avoids calling live integrations. A tool call that matches no mock falls through to the real tool. */
export type ToolMock = {
  /** The tool's function name, not the tool ID, i.e. the name the LLM uses when it calls the tool (for example `check_availability_cal`, `book_appointment_cal`, or the name you gave a custom function). Leave it out to match every tool. */
  tool_name?: string;
  /** Conversation flow agents only. The ID of the node the tool runs in. Leave it out to match every node. To mock an SMS or Call Transfer node, set `node_id` and `result`, and leave out `tool_name`. */
  node_id?: string;
  /** Decides which calls to this tool the mock applies to. */
  input_match_rule: ToolMockInputMatchRule;
  /** The tool result fed back to the LLM in place of the real tool's output. Should be a JSON string, the same shape the real tool would return. */
  output: string;
  /** Whether the call succeeds (`true`) or fails (`false`). Required to mock SMS, transfer and escalation calls; for those calls, a mock without `result` is ignored. Not used for other tools. */
  result?: boolean | null;
};

export type TimeWindow = {
  /** Start time in minutes since local midnight. */
  start: number;
  /** End time in minutes since local midnight. */
  end: number;
};

export type ToolCallInvocationMessageBase = {
  /** Unique id of the message */
  message_id?: string;
  /** This is a tool call invocation. */
  role: "tool_call_invocation";
  /** Tool call id, globally unique. */
  tool_call_id: string;
  /** Name of the tool. This is the configured tool name, or the node name for a built-in conversation flow node, so it can contain spaces and non-ASCII characters. To identify the kind of tool, use `type`. */
  name: string;
  /** Kind of tool. Known values are `custom`, `code`, `mcp`, `integration_app`, `end_call`, `transfer_call`, `bridge_transfer`, `cancel_transfer`, `agent_swap`, `press_digit`, `send_sms`, `extract_dynamic_variable`, `adjust_voice_speed`, `kb_search`, `book_appointment_cal`, and `check_availability_cal`. New values can be added. Absent on tool calls sent by a custom LLM, and on some older calls and chats. */
  type?: string;
  /** Arguments for this tool call, it's a stringified JSON object. */
  arguments: string;
  /** Optional thought signature from Google Gemini thinking models. This is used internally to maintain reasoning chain in multi-turn function calling. */
  thought_signature?: string;
  /** Create timestamp of the message */
  created_timestamp?: number;
};

export type ToolCallInvocationMessage = ToolCallInvocationMessageBase & unknown;

export type ToolCallInvocationUtterance = {
  /** This is a tool call invocation. */
  role: "tool_call_invocation";
  /** Tool call id, globally unique. */
  tool_call_id: string;
  /** Name of the tool. This is the configured tool name, or the node name for a built-in conversation flow node, so it can contain spaces and non-ASCII characters. To identify the kind of tool, use `type`. */
  name: string;
  /** Kind of tool. Known values are `custom`, `code`, `mcp`, `integration_app`, `end_call`, `transfer_call`, `bridge_transfer`, `cancel_transfer`, `agent_swap`, `press_digit`, `send_sms`, `extract_dynamic_variable`, `adjust_voice_speed`, `kb_search`, `book_appointment_cal`, and `check_availability_cal`. New values can be added. Absent on tool calls sent by a custom LLM, and on some older calls and chats. */
  type?: string;
  /** Arguments for this tool call, it's a stringified JSON object. */
  arguments: string;
  metadata?: { backup_model_used?: BackupModelUsed };
  /** Optional thought signature from Google Gemini thinking models. This is used internally to maintain reasoning chain in multi-turn function calling. */
  thought_signature?: string;
};

export type ToolCallResultMessageBase = {
  /** Unique id of the message */
  message_id?: string;
  /** This is the result of a tool call. */
  role: "tool_call_result";
  /** Tool call id, globally unique. */
  tool_call_id: string;
  /** Result of the tool call, can be a string, a stringified json, etc. */
  content: string;
  /** Whether the tool call was successful. */
  successful?: boolean;
  /** Create timestamp of the message */
  created_timestamp?: number;
};

export type ToolCallResultMessage = ToolCallResultMessageBase & unknown;

export type ToolCallResultUtterance = {
  /** This is the result of a tool call. */
  role: "tool_call_result";
  /** Tool call id, globally unique. */
  tool_call_id: string;
  /** Result of the tool call, can be a string, a stringified json, etc. */
  content: string;
  /** Whether the tool call was successful. */
  successful?: boolean;
};

/** The parameters the functions accepts, described as a JSON Schema object. See [JSON Schema reference](https://json-schema.org/understanding-json-schema/) for documentation about the format. Omitting parameters defines a function with an empty parameter list. */
export type ToolParameter = {
  /** Type must be "object" for a JSON Schema object. */
  type: "object";
  /** The value of properties is an object, where each key is the name of a property and each value is a schema used to validate that property. */
  properties: { [key: string]: unknown };
  /** List of names of required property when generating this parameter. LLM will do its best to generate the required properties in its function arguments. Property must exist in properties. */
  required?: (string)[];
  /** On an integration function's response schema, false means the output fields are fixed to properties and no others can be added. */
  additionalProperties?: boolean;
};

export type Tool = EscalateChatTool | EndCallTool | TransferCallTool | AgentSwapTool | PressDigitTool | SendSmsTool | CustomTool | CodeTool | ExtractDynamicVariableTool | BridgeTransferTool | CancelTransferTool | McpTool | AppTool;

export type EscalationDestination = {
  type: "webhook";
  destination: { url: string; method: "POST" | "PUT"; timeout_ms?: number; max_retry?: number; headers?: { [key: string]: string | undefined }; query_params?: { [key: string]: string | undefined }; parameters?: ToolParameter };
};

export type EscalateChatTool = {
  type: "escalate_chat";
  name: string;
  description?: string;
  destination: EscalationDestination;
  /** What the agent says once the destination webhook returns a 2xx response, right before the human takes over. */
  handoff_message: NodeInstruction;
};

export type EscalationFailedEdge = NodeEdge & { transition_condition?: { type: "prompt"; prompt: "Escalation failed" } };

export type EscalateChatNode = NodeBase & { type: "escalate_chat"; destination: EscalationDestination; edge: EscalationFailedEdge; handoff_message: NodeInstruction };

export type TransferCallNode = NodeBase & { type: "transfer_call"; voice_speed?: number | null; interruption_sensitivity?: number | null; transfer_destination: TransferDestination; ignore_e164_validation?: boolean; custom_sip_headers?: { [key: string]: string | undefined }; transfer_option: TransferOption; edge: TransferFailedEdge; speak_during_execution?: boolean; instruction?: NodeInstruction };

export type TransferCallTool = {
  type: "transfer_call";
  /** Name of the tool. Must be unique within all tools available to LLM at any given time (general tools + state tools + state edges). */
  name: string;
  /** Describes what the tool does, sometimes can also include information about when to call the tool. */
  description?: string;
  transfer_destination: TransferDestination;
  /** If true, the e.164 validation will be ignored for the from_number. This can be useful when you want to dial to internal pseudo numbers. This only applies when you are using custom telephony and does not apply when you are using Retell Telephony. If omitted, the default value is false. */
  ignore_e164_validation?: boolean;
  /** Custom SIP headers to be added to the call. */
  custom_sip_headers?: { [key: string]: string | undefined };
  transfer_option: TransferOption;
  /** If true, will speak during execution. */
  speak_during_execution?: boolean;
  /** Describes what to say to user when transferring the call. Only applicable when speak_during_execution is true. */
  execution_message_description?: string;
  /** Type of execution message. "prompt" means the agent will use execution_message_description as a prompt to generate the message. "static_text" means the agent will speak the execution_message_description directly. Defaults to "prompt". */
  execution_message_type?: "prompt" | "static_text";
};

export type TransferDestinationInferred = {
  /** The type of transfer destination. */
  type: "inferred";
  /** The prompt to be used to help infer the transfer destination. The model will take the global prompt, the call transcript, and this prompt together to deduce the right number to transfer to. Can contain dynamic variables. */
  prompt: string;
};

export type TransferDestinationPredefined = {
  /** The type of transfer destination. */
  type: "predefined";
  /** The number to transfer to in E.164 format or a dynamic variable like {{transfer_number}}. */
  number: string;
  /** Extension digits to dial after the main number connects. Sent via DTMF. Allow digits, '*', '#', or a dynamic variable like {{extension}}. */
  extension?: string;
};

export type TransferDestination = TransferDestinationPredefined | TransferDestinationInferred;

/** Transition followed by a transfer_call or agent_swap node when the transfer fails. Evaluated after the transfer attempt finishes. */
export type TransferFailedEdge = NodeEdge & { transition_condition: { type: "prompt"; prompt: "Transfer failed" } };

export type TransferOptionAgenticWarmTransfer = {
  /** The type of the transfer. */
  type: "agentic_warm_transfer";
  /** If set to true, will show transferee (the user, not the AI agent) as caller when transferring, requires the telephony side to support caller id override. Retell Twilio numbers support this option. */
  show_transferee_as_caller?: boolean;
  /** The music to play while the caller is being transferred. Use `custom` together with `custom_on_hold_music_asset_id` to play an uploaded audio asset. */
  on_hold_music?: "none" | "relaxing_sound" | "uplifting_beats" | "ringtone" | "custom";
  /** Asset ID of the uploaded hold music to play. Required when `on_hold_music` is `custom`. Must reference an audio asset owned by the organization (see create-asset). */
  custom_on_hold_music_asset_id?: string;
  /** Override the ring duration for this specific transfer, in milliseconds. If not set, falls back to the agent-level `ring_duration_ms`. */
  transfer_ring_duration_ms?: number;
  /** If set, when transfer is successful, will say the handoff message to both the transferee and the agent receiving the transfer. Can leave either a static message or a dynamic one based on prompt. Set to null to disable warm handoff. */
  public_handoff_option?: WarmTransferPrompt | WarmTransferStaticMessage;
  /** Configuration for agentic warm transfer. Required for agentic warm transfer. */
  agentic_transfer_config: { transfer_agent?: { agent_id: string; agent_version: AgentVersionReference }; transfer_timeout_ms?: number; action_on_timeout?: "bridge_transfer" | "cancel_transfer" };
  /** Whether to play an audio cue when bridging the call. Defaults to true. */
  enable_bridge_audio_cue?: boolean;
};

export type TransferOptionColdTransfer = {
  /** The type of the transfer. */
  type: "cold_transfer";
  /** If set to true, will show transferee (the user, not the AI agent) as caller when transferring. Requires the telephony side to support caller id override. Retell Twilio numbers support this option. This parameter takes effect only when `cold_transfer_mode` is set to `sip_invite`. When using `sip_refer`, this option is not available. Retell Twilio numbers always use user's number as the caller id when using `sip refer` cold transfer mode. */
  show_transferee_as_caller?: boolean;
  /** The mode of the cold transfer. If set to `sip_refer`, will use SIP REFER to transfer the call. If set to `sip_invite`, will use SIP INVITE to transfer the call. */
  cold_transfer_mode?: "sip_refer" | "sip_invite";
  /** The music to play while the caller is being transferred. If omitted, preserves the existing transfer audio behavior. Use `custom` together with `custom_on_hold_music_asset_id` to play an uploaded audio asset. */
  on_hold_music?: "none" | "relaxing_sound" | "uplifting_beats" | "ringtone" | "custom";
  /** Asset ID of the uploaded hold music to play. Required when `on_hold_music` is `custom`. Must reference an audio asset owned by the organization (see create-asset). */
  custom_on_hold_music_asset_id?: string;
  /** Override the ring duration for this specific transfer, in milliseconds. If not set, falls back to the agent-level `ring_duration_ms`. */
  transfer_ring_duration_ms?: number;
};

export type TransferOptionWarmTransfer = {
  /** The type of the transfer. */
  type: "warm_transfer";
  /** If set to true, will show transferee (the user, not the AI agent) as caller when transferring, requires the telephony side to support caller id override. Retell Twilio numbers support this option. */
  show_transferee_as_caller?: boolean;
  /** The time to wait before considering transfer fails. */
  agent_detection_timeout_ms?: number;
  /** Override the ring duration for this specific transfer, in milliseconds. If not set, falls back to the agent-level `ring_duration_ms`. */
  transfer_ring_duration_ms?: number;
  /** The music to play while the caller is being transferred. Use `custom` together with `custom_on_hold_music_asset_id` to play an uploaded audio asset. */
  on_hold_music?: "none" | "relaxing_sound" | "uplifting_beats" | "ringtone" | "custom";
  /** Asset ID of the uploaded hold music to play. Required when `on_hold_music` is `custom`. Must reference an audio asset owned by the organization (see create-asset). */
  custom_on_hold_music_asset_id?: string;
  /** If set, when transfer is successful, will say the handoff message to both the transferee and the agent receiving the transfer. Can leave either a static message or a dynamic one based on prompt. Set to null to disable warm handoff. */
  public_handoff_option?: WarmTransferPrompt | WarmTransferStaticMessage;
  /** If set, when transfer is connected, will say the handoff message only to the agent receiving the transfer. Can leave either a static message or a dynamic one based on prompt. Set to null to disable warm handoff. */
  private_handoff_option?: WarmTransferPrompt | WarmTransferStaticMessage;
  /** IVR navigation option to run when doing human detection. This prompt will guide the AI on how to navigate the IVR system. */
  ivr_option?: WarmTransferPrompt;
  /** If true, skips human detection during the transfer. Defaults to false. */
  opt_out_human_detection?: boolean;
  /** Whether to play an audio cue when bridging the call. Defaults to true. */
  enable_bridge_audio_cue?: boolean;
};

export type TransferOption = TransferOptionColdTransfer | TransferOptionWarmTransfer | TransferOptionAgenticWarmTransfer;

export type UtteranceOrToolCall = Utterance | ToolCallInvocationUtterance | ToolCallResultUtterance | NodeTransitionUtterance | DtmfUtterance | SmsUtterance | InjectedUtterance;

/** Selection details for a winning backup model used in a response or tool invocation. Timings are measured from the start of the candidate race to selection or first usable output, not completion of generation. */
export type BackupModelUsed = {
  /** Actual selected model after routing and retries. */
  model: string;
  /** Primary model configured for this request. */
  primary_model: string;
  /** Backup model configured for this request. */
  backup_model: string;
  /** Why the backup won. primary_failed means primary attempts failed; preference_expired means backup was ready within the primary preference window; first_usable means backup became ready after that window and won the race. */
  reason: "primary_failed" | "preference_expired" | "first_usable";
  /** Elapsed milliseconds from race start to winner selection. */
  selection_latency_ms: number;
  /** Elapsed milliseconds until primary produced usable output. Omitted if primary was not ready when the winner was selected. */
  primary_ready_ms?: number;
  /** Elapsed milliseconds until backup produced usable output. Omitted when unavailable. */
  backup_ready_ms?: number;
};

export type TextUtterance = {
  /** Documents whether this utterance is spoken by agent or user. */
  role: "agent" | "user" | "transfer_target";
  /** Transcript of the utterances. */
  content: string;
};

export type Utterance = TextUtterance & { metadata?: { response_id?: number; interrupt_id?: number; is_backchannel?: boolean; interrupted?: boolean; backup_model_used?: BackupModelUsed }; words: ({ word?: string; start?: number; end?: number })[] };

export type V2CallBase = {
  /** Unique id of the call. Used to identify the call in the LLM websocket and used to authenticate in the audio websocket. */
  call_id: string;
  /** Corresponding agent id of this call. */
  agent_id: string;
  /** Name of the agent. */
  agent_name?: string;
  /** The version of the agent. */
  agent_version: number;
  /** Tag pointing at the agent version used for this call, captured at call creation time and frozen thereafter (unaffected by later tag reassignments). Populated whether the caller dispatched by tag, numeric version, "latest", or "latest_published" — when the caller specified a tag, that tag wins; otherwise the most-recently- assigned tag on the resolved version is used. Absent when no tag points at the resolved version (or for calls created before this field was introduced). */
  agent_tag?: string | null;
  /** Status of call.  - `registered`: Call id issued, starting to make a call using this id. - `ongoing`: Call connected and ongoing. - `ended`: The underlying websocket has ended for the call. Either user or agent hung up, or call transferred. - `error`: Call encountered error.  */
  call_status: "registered" | "not_connected" | "ongoing" | "ended" | "error";
  /** An arbitrary object for storage purpose only. You can put anything here like your internal customer id associated with the call. Not used for processing. You can later get this field from the call object. */
  metadata?: { [key: string]: unknown };
  /** Add optional dynamic variables in key value pairs of string that injects into your Response Engine prompt and tool description. Only applicable for Response Engine. */
  retell_llm_dynamic_variables?: { [key: string]: string | undefined };
  /** Dynamic variables collected from the call. Only available after the call ends. */
  collected_dynamic_variables?: { [key: string]: string | undefined };
  /** Custom SIP headers to be added to the call. */
  custom_sip_headers?: { [key: string]: string | undefined };
  /** Data storage setting for this call's agent. "everything" stores all data, "everything_except_pii" excludes PII when possible, "basic_attributes_only" stores only metadata. */
  data_storage_setting?: "everything" | "everything_except_pii" | "basic_attributes_only" | null;
  /** Whether this agent opts in for signed URLs for public logs and recordings. When enabled, the generated URLs will include security signatures that restrict access and automatically expire after 24 hours. */
  opt_in_signed_url?: boolean;
  /** Begin timestamp (milliseconds since epoch) of the call. Available after call starts. */
  start_timestamp?: number;
  /** End timestamp (milliseconds since epoch) of the call. Available after call ends. */
  end_timestamp?: number;
  /** Transfer end timestamp (milliseconds since epoch) of the call. Available after transfer call ends. */
  transfer_end_timestamp?: number;
  /** Duration of the call in milliseconds. Available after call ends. */
  duration_ms?: number;
  /** Transcription of the call. Available after call ends. */
  transcript?: string;
  /** Transcript of the call in the format of a list of utterance, with timestamp. Available after call ends. */
  transcript_object?: (Utterance)[];
  /** Transcript of the call weaved with tool call invocation and results. It precisely captures when (at what utterance, which word) the tool was invoked and what was the result. Available after call ends. */
  transcript_with_tool_calls?: (UtteranceOrToolCall)[];
  /** Transcript of the call weaved with tool call invocation and results, without PII. It precisely captures when (at what utterance, which word) the tool was invoked and what was the result. Available after call ends. */
  scrubbed_transcript_with_tool_calls?: (UtteranceOrToolCall)[];
  /** Tool call invocations and results of integration tools run before the session started (pre-session). Stored separately from the main transcript. Available after call ends if pre-session integration tools ran. */
  pre_session_transcript_with_tool_calls?: (UtteranceOrToolCall)[];
  /** Pre-session integration tool call invocations and results, without PII. Available after call ends if pre-session integration tools ran and PII scrubbing is enabled. */
  scrubbed_pre_session_transcript_with_tool_calls?: (UtteranceOrToolCall)[];
  /** Tool call invocations and results of integration tools run after post-call analysis (post-session). Stored separately from the main transcript. Available after call ends if post-session integration tools ran. */
  post_session_transcript_with_tool_calls?: (UtteranceOrToolCall)[];
  /** Post-session integration tool call invocations and results, without PII. Available after call ends if post-session integration tools ran and PII scrubbing is enabled. */
  scrubbed_post_session_transcript_with_tool_calls?: (UtteranceOrToolCall)[];
  /** Recording of the call. Available after call ends. */
  recording_url?: string;
  /** Recording of the call, with each party's audio stored in a separate channel. Available after the call ends. */
  recording_multi_channel_url?: string;
  /** Recording of the call without PII. Available after call ends. */
  scrubbed_recording_url?: string;
  /** Recording of the call without PII, with each party's audio stored in a separate channel. Available after the call ends. */
  scrubbed_recording_multi_channel_url?: string;
  /** Public log of the call, containing details about all the requests and responses received in LLM WebSocket, latency tracking for each turntaking, helpful for debugging and tracing. Available after call ends. */
  public_log_url?: string;
  /** URL to the knowledge base retrieved contents of the call. Available after call ends if the call utilizes knowledge base feature. It consists of the respond id and the retrieved contents related to that response. It's already rendered in call history tab of dashboard, and you can also manually download and check against the transcript to view the knowledge base retrieval results. */
  knowledge_base_retrieved_contents_url?: string;
  /** Latency tracking of the call, available after call ends. Not all fields here will be available, as it depends on the type of call and feature used. */
  latency?: { e2e?: CallLatency; asr?: CallLatency; llm?: CallLatency; llm_websocket_network_rtt?: CallLatency; tts?: CallLatency; knowledge_base?: CallLatency; s2s?: CallLatency };
  /** The reason for the disconnection of the call. Read detailed description about reasons listed here at [Disconnection Reason Doc](/reliability/debug-call-disconnect#understanding-disconnection-reasons). */
  disconnection_reason?: DisconnectionReason;
  /** The destination number or identifier where the call was transferred to. Only populated when the disconnection reason was `call_transfer`. Can be a phone number or a SIP URI. SIP URIs are prefixed with "sip:" and may include a ";transport=..." portion (if transport is known) where the transport type can be "tls", "tcp" or "udp". */
  transfer_destination?: string | null;
  /** Post call analysis that includes information such as sentiment, status, summary, and custom defined data to extract. Available after call ends. Subscribe to `call_analyzed` webhook event type to receive it once ready. */
  call_analysis?: CallAnalysis;
  /** Cost of the call, including all the products and their costs and discount. */
  call_cost?: { product_costs: (ProductCost)[]; total_duration_seconds: number; total_duration_unit_price: number; combined_cost: number };
  /** LLM token usage of the call, available after call ends. Not populated if using custom LLM, realtime API, or no LLM call is made. */
  llm_token_usage?: { values: (number)[]; average: number; num_requests: number };
};

export type V2CallResponse = V2WebCallResponse | V2PhoneCallResponse;

export type IceServer = {
  urls: string | (string)[];
  username?: string;
  credential?: string;
};

export type ListenLiveCallResponse = {
  transport: "gateway";
  /** Subscribe-only JWT scoped to the call's room. Cannot publish. Listener participant is hidden from other participants. */
  access_token: string;
  /** Room name to join. Always the call's original room — does not follow warm transfers. */
  room_name: string;
  /** Public side of the gateway instance handling this call, for diagnostics only — the client's media address comes from the SDP answer's ICE candidates. */
  gateway_ip?: string;
  /** Identity this listener joins as, and the value to hand back to /v2/take-over-live-call. */
  participant_id: string;
  /** ICE servers the client must configure before creating its PeerConnection. */
  ice_servers: (IceServer)[];
  /** Unix epoch ms when the access_token expires. */
  expires_at: number;
};

export type V3CallResponse = V3WebCallResponse | V3PhoneCallResponse;

export type V3CreateWebCallResponse = {
  /** Unique identifier for the web call. */
  call_id: string;
  /** Token authorizing this browser to join the web call. Pass it to your frontend. */
  access_token: string;
  /** Connection transport to select in the web client. */
  transport: "gateway";
  /** ICE servers to configure before the browser creates its peer connection. */
  ice_servers: (IceServer)[];
  /** Unix epoch ms when the access_token expires. */
  expires_at: number;
};

export type V3CallBase = {
  /** Unique id of the call. Used to identify the call in the LLM websocket and used to authenticate in the audio websocket. */
  call_id: string;
  /** Corresponding agent id of this call. */
  agent_id: string;
  /** Name of the agent. */
  agent_name?: string;
  /** The version of the agent. */
  agent_version: number;
  /** Tag pointing at the agent version used for this call, captured at call creation time and frozen thereafter (unaffected by later tag reassignments). Populated whether the caller dispatched by tag, numeric version, "latest", or "latest_published" — when the caller specified a tag, that tag wins; otherwise the most-recently- assigned tag on the resolved version is used. Absent when no tag points at the resolved version (or for calls created before this field was introduced). */
  agent_tag?: string | null;
  /** Status of call.  - `registered`: Call id issued, starting to make a call using this id. - `ongoing`: Call connected and ongoing. - `ended`: The underlying websocket has ended for the call. Either user or agent hung up, or call transferred. - `error`: Call encountered error.  */
  call_status: "registered" | "not_connected" | "ongoing" | "ended" | "error";
  /** An arbitrary object for storage purpose only. You can put anything here like your internal customer id associated with the call. Not used for processing. You can later get this field from the call object. */
  metadata?: { [key: string]: unknown };
  /** Add optional dynamic variables in key value pairs of string that injects into your Response Engine prompt and tool description. Only applicable for Response Engine. */
  retell_llm_dynamic_variables?: { [key: string]: string | undefined };
  /** Dynamic variables collected from the call. Only available after the call ends. */
  collected_dynamic_variables?: { [key: string]: string | undefined };
  /** Custom SIP headers to be added to the call. */
  custom_sip_headers?: { [key: string]: string | undefined };
  /** Data storage setting for this call's agent. "everything" stores all data, "everything_except_pii" excludes PII when possible, "basic_attributes_only" stores only metadata. */
  data_storage_setting?: "everything" | "everything_except_pii" | "basic_attributes_only" | null;
  /** Whether this agent opts in for signed URLs for public logs and recordings. When enabled, the generated URLs will include security signatures that restrict access and automatically expire after 24 hours. */
  opt_in_signed_url?: boolean;
  /** Begin timestamp (milliseconds since epoch) of the call. Available after call starts. */
  start_timestamp?: number;
  /** End timestamp (milliseconds since epoch) of the call. Available after call ends. */
  end_timestamp?: number;
  /** Transfer end timestamp (milliseconds since epoch) of the call. Available after transfer call ends. */
  transfer_end_timestamp?: number;
  /** Duration of the call in milliseconds. Available after call ends. */
  duration_ms?: number;
  /** Recording of the call. Available after call ends. */
  recording_url?: string;
  /** Recording of the call, with each party's audio stored in a separate channel. Available after the call ends. */
  recording_multi_channel_url?: string;
  /** Recording of the call without PII. Available after call ends. */
  scrubbed_recording_url?: string;
  /** Recording of the call without PII, with each party's audio stored in a separate channel. Available after the call ends. */
  scrubbed_recording_multi_channel_url?: string;
  /** Public log of the call, containing details about all the requests and responses received in LLM WebSocket, latency tracking for each turntaking, helpful for debugging and tracing. Available after call ends. */
  public_log_url?: string;
  /** URL to the knowledge base retrieved contents of the call. Available after call ends if the call utilizes knowledge base feature. It consists of the respond id and the retrieved contents related to that response. It's already rendered in call history tab of dashboard, and you can also manually download and check against the transcript to view the knowledge base retrieval results. */
  knowledge_base_retrieved_contents_url?: string;
  /** Latency tracking of the call, available after call ends. Not all fields here will be available, as it depends on the type of call and feature used. */
  latency?: { e2e?: CallLatency; asr?: CallLatency; llm?: CallLatency; llm_websocket_network_rtt?: CallLatency; tts?: CallLatency; knowledge_base?: CallLatency; s2s?: CallLatency };
  /** The reason for the disconnection of the call. Read detailed description about reasons listed here at [Disconnection Reason Doc](/reliability/debug-call-disconnect#understanding-disconnection-reasons). */
  disconnection_reason?: DisconnectionReason;
  /** The destination number or identifier where the call was transferred to. Only populated when the disconnection reason was `call_transfer`. Can be a phone number or a SIP URI. SIP URIs are prefixed with "sip:" and may include a ";transport=..." portion (if transport is known) where the transport type can be "tls", "tcp" or "udp". */
  transfer_destination?: string | null;
  /** Post call analysis that includes information such as sentiment, status, summary, and custom defined data to extract. Available after call ends. Subscribe to `call_analyzed` webhook event type to receive it once ready. */
  call_analysis?: CallAnalysis;
  /** Cost of the call, including all the products and their costs and discount. */
  call_cost?: { product_costs: (ProductCost)[]; total_duration_seconds: number; total_duration_unit_price: number; combined_cost: number };
  /** LLM token usage of the call, available after call ends. Not populated if using custom LLM, realtime API, or no LLM call is made. */
  llm_token_usage?: { values: (number)[]; average: number; num_requests: number };
};

export type V3PhoneCallResponse = { call_type: "phone_call"; from_number: string; to_number: string; direction: "inbound" | "outbound"; hd_voice?: boolean; telephony_identifier?: { twilio_call_sid?: string } } & V3CallBase;

export type V3WebCallResponse = { call_type: "web_call"; access_token: string } & V3CallBase;

export type V3ListCallsRequest = {
  filter_criteria?: CallFilter;
  /** Sort calls by `start_timestamp` in ascending or descending order. */
  sort_order?: "ascending" | "descending";
  /** Maximum number of calls to return. */
  limit?: number;
  /** Number of records to skip for pagination. */
  skip?: number;
  /** Opaque pagination cursor from a previous response. */
  pagination_key?: string;
  /** Whether to include `total` (count of all calls matching `filter_criteria`, ignoring `limit`/`skip`/`pagination_key`) in the response. Defaults to false. Each enabled request triggers an additional aggregate query, so opt in only when the total is needed. */
  include_total?: boolean;
};

export type V2PhoneCallResponse = { call_type: "phone_call"; from_number: string; to_number: string; direction: "inbound" | "outbound"; hd_voice?: boolean; telephony_identifier?: { twilio_call_sid?: string } } & V2CallBase;

export type V2WebCallResponse = { call_type: "web_call"; access_token: string } & V2CallBase;

export type VoiceResponse = {
  /** Unique id for the voice. */
  voice_id: string;
  /** Name of the voice. */
  voice_name: string;
  /** Indicates the provider of voice. `xai` voices can only be used with the `grok-voice-3.0` speech-to-speech model. `openai` custom voices can only be used with GPT Live models. */
  provider: "elevenlabs" | "openai" | "cartesia" | "minimax" | "fish_audio" | "inworld" | "platform" | "xai";
  /** Accent annotation of the voice. */
  accent?: string;
  /** Gender of voice. */
  gender: "male" | "female" | "neutral";
  /** Age annotation of the voice. */
  age?: string;
  /** URL to the avatar image of the voice. */
  avatar_url?: string;
  /** URL to the preview audio of the voice. */
  preview_audio_url?: string;
};

export type VoicemailActionBridgeTransfer = {
  type: "bridge_transfer";
};

export type VoicemailActionHangup = {
  type: "hangup";
};

export type VoicemailActionPrompt = {
  type: "prompt";
  /** The prompt used to generate the text to be spoken when the call is detected to be in voicemail. */
  text: string;
};

export type VoicemailActionStaticText = {
  type: "static_text";
  /** The text to be spoken when the call is detected to be in voicemail. */
  text: string;
};

export type VoicemailAction = VoicemailActionPrompt | VoicemailActionStaticText | VoicemailActionHangup | VoicemailActionBridgeTransfer;

export type IvrActionHangup = {
  type: "hangup";
};

export type IvrAction = IvrActionHangup;

/** If this option is set, the agent prompt will include call screen handling instructions for identity and call purpose questions. Set this to null to disable call screen prompt instructions. */
export type CallScreeningOption = {
  /** Identity the agent should provide when a call screen asks who is calling. Dynamic variables are supported. */
  agent_identity: string;
  /** Purpose the agent should provide when a call screen asks why it is calling. Dynamic variables are supported. */
  call_purpose: string;
};

export type WarmTransferPrompt = {
  type?: "prompt";
  /** The prompt to be used for warm handoff. Can contain dynamic variables. */
  prompt?: string;
};

export type WarmTransferStaticMessage = {
  type?: "static_message";
  /** The static message to be used for warm handoff. Can contain dynamic variables. */
  message?: string;
};

export type ContactTag = {
  /** Unique identifier for the tag. */
  id: string;
  /** Human-readable label for the tag. */
  label: string;
};

export type Contact = {
  /** Unique identifier for the contact. */
  contact_id: string;
  /** Organization this contact belongs to. */
  org_id: string;
  /** Phone number of the contact. */
  phone_number: string;
  /** First name of the contact. */
  first_name?: string;
  /** Last name of the contact. */
  last_name?: string;
  /** Whether this contact should not be called. */
  do_not_call?: boolean;
  /** Running brief shared across this contact's phone calls and SMS chats. Omitted when unset. */
  contact_memory?: string;
  /** CRM record ID from the external provider. */
  external_id?: string;
  /** Assigned tag IDs and labels from the organization's CRM config. IDs absent from the config are omitted. */
  contact_tags?: (ContactTag)[];
  /** Custom fields defined in CRM config. */
  custom_fields?: { [key: string]: unknown };
  /** Number of conversations (calls and chats) associated with this contact. */
  conversation_count?: number;
  /** Epoch milliseconds of the most recent conversation with this contact. */
  last_conversation_timestamp?: number;
  /** Epoch milliseconds when the contact was created. */
  created_timestamp: number;
  /** Epoch milliseconds when the contact was last modified. */
  user_modified_timestamp?: number;
};

export type ContactListResponse = PaginatedResponseBase & { items: (Contact)[]; total?: number };

export type ContactConversation = ContactCall | ContactChat;

export type ContactCall = {
  type: "call";
  call_id: string;
  /** Epoch milliseconds when the call started. */
  start_timestamp?: number;
  /** Duration of the call in milliseconds. */
  duration_ms?: number;
  /** Direction of the call. */
  direction?: "inbound" | "outbound";
  /** Reason the call ended. */
  disconnection_reason?: string;
  /** Post-call analysis summary. */
  summary?: string;
  /** User sentiment from post-call analysis. */
  sentiment?: "Negative" | "Positive" | "Neutral" | "Unknown";
  /** Whether the call was deemed successful by post-call analysis. */
  successful?: boolean;
};

export type ContactChat = {
  type: "chat";
  chat_id: string;
  /** Epoch milliseconds when the chat started. */
  start_timestamp?: number;
  /** Duration of the chat in milliseconds. */
  duration_ms?: number;
  /** Direction of the chat. */
  direction?: "inbound" | "outbound";
  /** Reason the chat ended. */
  disconnection_reason?: string;
  /** Post-chat analysis summary. */
  summary?: string;
  /** User sentiment from post-chat analysis. */
  sentiment?: "Negative" | "Positive" | "Neutral" | "Unknown";
  /** Whether the chat was deemed successful by post-chat analysis. */
  successful?: boolean;
};

export type ContactConversationListResponse = PaginatedResponseBase & { items: (ContactConversation)[] };

/** App integration category. */
export type AppType = "crm" | "calendar" | "knowledge_base" | "support" | "communication";

/** Connection health of the App, server-managed. `not_connected` after create or a credential / tenant URL change; `connected` once verified via OAuth connect, an auth test, or a successful live tool call; `error` when the provider rejects the credentials (on connect, an auth test, or a live tool call). */
export type AppConnectionStatus = "not_connected" | "connected" | "error";

/** Provider name. Must be valid for the App's type; the supported providers per type are listed by list-app-templates. */
export type AppProvider = string;

export type OAuthConfigRequest = {
  type: "oauth2";
  client_id: string;
  /** Secret credential; stored encrypted at rest. */
  client_secret: string;
};

export type ApiKeyAuthConfigRequest = {
  type: "api_key";
  /** API key credential; stored encrypted at rest. */
  api_key: string;
};

export type BasicAuthConfigRequest = {
  type: "basic";
  username: string;
  /** Password credential; stored encrypted at rest. */
  password: string;
};

/** Caller-managed credentials or connection settings. Providers using the OAuth callback reject auth_config and must be authorized through connect-app. */
export type AuthConfigRequest = OAuthConfigRequest | ApiKeyAuthConfigRequest | BasicAuthConfigRequest;

export type OAuthConfigResponse = {
  type: "oauth2";
  client_id: string;
};

export type ApiKeyAuthConfigResponse = {
  type: "api_key";
};

export type AccessTokenAuthConfigResponse = {
  type: "access_token";
};

export type BasicAuthConfigResponse = {
  type: "basic";
  username: string;
};

export type RefreshTokenAuthConfigResponse = {
  type: "refresh_token";
};

/** Non-secret auth metadata. Encrypted secret fields are never returned by the API. */
export type AppAuthConfigResponse = OAuthConfigResponse | ApiKeyAuthConfigResponse | AccessTokenAuthConfigResponse | BasicAuthConfigResponse | RefreshTokenAuthConfigResponse;

export type CrmSyncMapping = {
  /** Retell contact field, built-in or custom, to map. Types must be compatible with the CRM field on both sides of the sync. */
  field_name: string;
  /** Field on the CRM's contact object to map to. A name that does not exist there surfaces as an error on the sync job rather than at configuration time. */
  external_field_name: string;
};

export type AppCrmConfig = {
  /** Monday.com board used for contact sync. Configure after OAuth. Once phone mappings are saved, use a new connection to change the board or primary phone column. Not accepted by other providers. */
  contact_board_id?: string;
  /** Field mappings applied when syncing CRM records into Retell contacts. Must include phone_number, which is the field the two systems are matched on. A do_not_call mapping can mark contacts as do-not-call but never clears the flag. */
  inbound_sync_mappings?: (CrmSyncMapping)[];
  /** Field mappings applied when writing Retell contact changes back to the CRM. */
  outbound_sync_mappings?: (CrmSyncMapping)[];
  /** Whether to push call/chat activity to the external CRM. Opt-in — defaults to false when unset. */
  sync_conversation_activity?: boolean;
  /** Whether to create a CRM record after a conversation when the contact is not yet linked to one. */
  sync_new_contacts?: boolean;
};

export type AppResponse = {
  app_id: string;
  org_id: string;
  type: AppType;
  provider: AppProvider;
  connection_status?: AppConnectionStatus;
  name?: string;
  /** Per-tenant API base URL. Set by providers with per-org hosts; omitted by providers on a single global host. */
  tenant_url?: string;
  /** Account type discovered during OAuth. */
  tenant_type?: "business" | "personal";
  /** Connected tenant, workspace, or sub-account ID, when available. For providers that discover this identifier during OAuth, the server sets it after authorization. */
  tenant_id?: string;
  auth_config?: AppAuthConfigResponse;
  crm_config?: AppCrmConfig;
  created_timestamp: number;
  user_modified_timestamp: number;
};

/** One agent, knowledge base, or alert rule referencing an app. */
export type AppUsageResponse = AgentAppUsage | KnowledgeBaseAppUsage | AlertRuleAppUsage;

export type AgentAppUsage = {
  type: "agent";
  agent_id: string;
  /** Current agent name; omitted if the agent was deleted. */
  agent_name?: string;
  /** Agent versions referencing this app, largest first. */
  agent_versions: (number)[];
  /** When this reference was last recorded, in milliseconds. */
  configured_timestamp: number;
};

export type KnowledgeBaseAppUsage = {
  type: "knowledge_base";
  knowledge_base_id: string;
  /** Current knowledge base name; omitted if it was deleted. */
  knowledge_base_name?: string;
  /** When this reference was last recorded, in milliseconds. */
  configured_timestamp: number;
};

export type AlertRuleAppUsage = {
  type: "alert_rule";
  alert_rule_id: string;
  /** Current alert rule name; omitted if it was deleted. */
  alert_rule_name?: string;
  /** When this reference was last recorded, in milliseconds. */
  configured_timestamp: number;
};

export type AppToolTemplate = {
  privacy_scope: PrivacyScope;
  /** Unique tool name within the provider. */
  name: string;
  display_name: string;
  /** Also the LLM-facing description when used as a mid-call tool. */
  description: string;
  /** Per-invocation timeout for this tool, in milliseconds. */
  timeout_ms: number;
};

export type AppTemplate = {
  type: AppType;
  provider: AppProvider;
  display_name: string;
  description: string;
  tools: (AppToolTemplate)[];
};

export type CrmCustomFieldSchema = {
  name: string;
  /** Display label for the field. */
  label?: string;
  description?: string;
  type: "string" | "number" | "boolean" | "date" | "datetime" | "enum";
  /** Allowed values. Required when `type` is `enum`, where a value is rejected unless it appears here; ignored for every other type. */
  options?: (string)[];
};

export type CrmAnalysisDataMapping = {
  /** Contact field to write to. Must be an existing built-in or custom contact field, and cannot be phone_number, which identifies the contact. */
  field_name: string;
  /** Name of the post-call analysis field to read the value from. A value that does not match the contact field's type is skipped rather than failing the conversation. */
  analysis_data_name: string;
  /** How to reconcile the new value with what the contact already holds. `overwrite` always replaces it, `fill_if_empty` writes only when the field is empty, and `merge` combines the existing text with the new value. `merge` is available on string fields only. */
  update_mode: "overwrite" | "fill_if_empty" | "merge";
};

export type CrmConfig = {
  org_id: string;
  /** Workspace-shared memory rewrite prompt. Null uses the built-in preset. Supports conversation dynamic variables using {{variable_name}}. */
  contact_memory_update_prompt: string | null;
  /** Built-in memory rewrite prompt. */
  default_contact_memory_update_prompt: string;
  /** The connected CRM integration app ID. */
  app_id?: string;
  /** Epoch milliseconds of the last successful sync. */
  last_sync_timestamp?: number;
  custom_fields?: (CrmCustomFieldSchema)[];
  crm_analysis_data_mappings?: (CrmAnalysisDataMapping)[];
  /** Preferred display order of contact fields, for clients that render contacts as a table. Not used by the API itself. */
  contact_columns_order?: (string)[];
  /** Tags available to contacts in this organization. */
  contact_tags?: (ContactTag)[];
};

export type JobStatus = {
  status: "queued" | "running" | "idle";
  /** Epoch milliseconds when the job started. */
  start_timestamp?: number;
  /** Number of items processed successfully so far. For a CSV import, rows sharing a phone number count once. */
  succeeded?: number;
  /** Number of items that errored so far. */
  failed?: number;
  /** Whether the job was started by an explicit API call (`manual`) or by the scheduled sync (`cron`). */
  triggered_by?: "manual" | "cron";
};
