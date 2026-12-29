import type { AgentFilter, AgentListFilter, AgentListItemResponse, AgentOverrideRequest, AgentResponse, AgentRootResponse, AgentRootTagUpdate, AgentVersionReference, AgentVersionSummary, AgentWeight, AppCrmConfig, AppProvider, AppResponse, AppTemplate, AppType, AppUsageResponse, AsNeededKbConfig, AsrModel, AsrProvider, Asset, AuthConfigRequest, BatchCallResponse, BatchCallTask, CallFilter, CallScreeningOption, CallTimeWindow, CampaignContactDetail, CampaignContactFilter, CampaignContactListResponse, CampaignContactSource, CampaignContactValidationConfig, CampaignFilter, CampaignNumberConfig, CampaignResponse, CampaignSequenceInput, CampaignWithSequenceResponse, ChatAgentOverrideRequest, ChatAgentRequest, ChatAgentResponse, ChatFilter, ChatHandbookConfig, ChatMessageInput, ChatResponse, Contact, ContactConversationListResponse, ContactFilter, ContactListResponse, ContactMemoryConfig, ContactTag, ConversationFlowComponentResponse, ConversationFlowNode, ConversationFlowResponse, CreateConversationFlowComponentRequest, CreateConversationFlowRequest, CrmAnalysisDataMapping, CrmConfig, CrmCustomFieldSchema, CrmSyncMapping, GuardrailConfig, HandbookPrompts, IvrAction, JobStatus, KbConfig, KnowledgeBaseResponse, Language, ListenLiveCallResponse, LlmModel, Mcp, McpToolDefinition, MessageOrToolCall, ModelConfig, NodeTool, Note, NullableLlmModel, NumberFilter, PaginatedResponseBase, PhoneNumberListFilter, PhoneNumberResponse, PiiConfig, PostCallAnalysisData, PostChatAnalysisData, PostSessionTool, PreSessionTool, PrivacyScope, RangeFilter, ResponseEngine, RetellLlmResponse, RetellResponseEngine, SipCodecList, TestCaseBatchJob, TestCaseDefinition, TestCaseDefinitionInput, TestCaseJob, Tool, ToolMock, ToolParameter, V2CallResponse, V2PhoneCallResponse, V3CallResponse, V3ChatResponse, V3CreateWebCallResponse, VoiceHandbookConfig, VoiceResponse, VoicemailAction } from "./schemas.js";

export type RetellClient = {
  /**
   * Add sources to a knowledge base
   */
  addKnowledgeBaseSources: (input: {
    /** Texts to add to the knowledge base. */
    knowledge_base_texts?: ({ title: string; text: string })[];
    /** Files to add to the knowledge base. Limit to 25 files, where each file is limited to 50MB. */
    knowledge_base_files?: (string)[];
    /** URLs to be scraped and added to the knowledge base. Must be valid urls. */
    knowledge_base_urls?: (string)[];
    /** The knowledge base id to add sources to. */
    knowledge_base_id: string;
  }) => Promise<KnowledgeBaseResponse>;

  /**
   * Create a voice agent, for phone and web calls; for chat or SMS use create-chat-agent. Create its response engine first, usually a Retell LLM (create-retell-llm) or conversation flow (create-conversation-flow), and pass its id in `response_engine`. The prompt and the tools used during the conversation live on the response engine; the voice (`voice_id`) and call settings live on the agent.
   */
  createAgent: (input: {
    /** The Response Engine to attach to the agent. It is used to generate responses for the agent. You need to create a Response Engine first before attaching it to an agent. */
    response_engine: ResponseEngine;
    /** The name of the agent. Only used for your own reference. */
    agent_name?: string | null;
    /** Optional description of the agent version. Used for your own reference and documentation. */
    version_description?: string | null;
    /** Optional title of the agent version. Used for your own reference. */
    version_title?: string | null;
    /** Unique voice id used for the agent. Use a `voice_id` from list-voices, or one returned by clone-voice or add-community-voice. */
    voice_id: string;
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
    /** Whether to create the agent as a transfer agent for agentic warm transfer. You can only set this field when creating the agent. The response engine must also be configured for transfer use with is_transfer_llm or is_transfer_cf. Custom LLM agents cannot be transfer agents. */
    is_transfer_agent?: boolean;
  }) => Promise<AgentResponse>;

  /**
   * Create a batch call, placing one outbound call per task from one number, now or at `trigger_timestamp`. For a single call use create-phone-call; for retries, SMS steps or follow-ups by outcome use create-campaign. `from_number` must have an outbound agent bound; a task's `override_agent_id` replaces it for that call.
   */
  createBatchCall: (input: {
    /** The name of the batch call. Only used for your own reference. */
    name?: string;
    /** The scheduled time for sending the batch call, represented as a Unix timestamp in milliseconds. If omitted, the call will be sent immediately. */
    trigger_timestamp?: number;
    /** The number you own in E.164 format. Must be a number purchased from Retell or imported to Retell. */
    from_number: string;
    /** Number of concurrency reserved for all other calls that are not triggered by batch calls, such as inbound calls. */
    reserved_concurrency?: number;
    /** A list of individual call tasks to be executed as part of the batch call. Each task represents a single outbound call and includes details such as the recipient's phone number and optional dynamic variables to personalize the call content. */
    tasks: (BatchCallTask)[];
    call_time_window?: CallTimeWindow;
  }) => Promise<BatchCallResponse>;

  /**
   * Create a batch test that runs test case definitions from create-test-case-definition against a Retell LLM or conversation flow version that an agent uses, as in that agent's `response_engine`. Poll get-batch-test for its status and read each run with list-test-runs.
   */
  createBatchTest: (input: {
    /** Array of test case definition IDs to run */
    test_case_definition_ids: (string)[];
    /** Response engine to use for the test cases. Custom LLM is not supported. */
    response_engine: RetellResponseEngine;
  }) => Promise<TestCaseBatchJob>;

  /**
   * Create an outbound campaign that calls or texts contacts through a sequence of steps. Without schedule_type it is only a draft and places no calls until launch-campaign launches it. For a one-off list of calls use create-batch-call. The campaign uses the sequence the request carries, or the default sequence when it carries none. With schedule_type it is created launching, as launch-campaign would leave it, and becomes running or scheduled once its contacts have enrolled asynchronously; the request then needs everything a launch needs, such as contact_source, a sequence whose every node has an outbound_agent (the default sequence has none), and number_config's number_pool and number_rotation_mode, and fails with 422 when the campaign is not ready to launch.
   */
  createCampaign: (input: {
    body: unknown | { schedule_type: "now" } | { schedule_type: "scheduled" };
  }) => Promise<CampaignWithSequenceResponse>;

  /**
   * Copy a campaign's settings into a new draft named "Duplicated from <source name>". Everything runtime - status, schedule, stats and enrolled contacts - starts over, which is what makes duplicating the way to re-run a stopped or completed campaign. The copy of a campaign launched from a CSV enrolls the same contacts without the CSV's per-row variables and metadata, which are not stored on the contact.
   */
  duplicateCampaign: (input: {
    /** What the copy takes besides settings. `settings_only` starts the contacts step empty. `settings_and_contacts` also keeps the contact selection. `settings_and_uncontacted_contacts` excludes numbers has been called or texted in the previous campaign. */
    mode?: "settings_only" | "settings_and_contacts" | "settings_and_uncontacted_contacts";
    /** Unique id of the campaign to duplicate. */
    campaign_id: string;
  }) => Promise<CampaignResponse>;

  /**
   * Retrieve details of a campaign
   */
  getCampaign: (input: {
    /** Unique id of the campaign to retrieve. */
    campaign_id: string;
  }) => Promise<CampaignWithSequenceResponse>;

  /**
   * Retrieve one contact's state within a campaign.
   */
  getCampaignContact: (input: {
    campaign_id: string;
    /** Unique id of the contact's enrollment in the campaign, the `campaign_contact_id` returned by list-campaign-contacts. */
    campaign_contact_id: string;
  }) => Promise<CampaignContactDetail>;

  /**
   * List a campaign's enrolled contacts and where each is in its sequence, with filters and pagination. Use get-campaign-contact for one contact.
   */
  listCampaignContacts: (input: {
    limit?: number;
    sort_order?: "asc" | "desc";
    /** Cursor returned by a previous list response. */
    pagination_key?: string;
    filter_criteria?: CampaignContactFilter;
    campaign_id: string;
  }) => Promise<CampaignContactListResponse>;

  /**
   * Stop one contact's run through a campaign. Terminal for the contact - no further attempt is scheduled, and a call or chat already in flight finishes without advancing it. Applies to a contact pending validation, enrolled, or in progress; a contact on any other terminal stage returns 409.
   */
  stopCampaignContact: (input: {
    campaign_id: string;
    /** Unique id of the contact's enrollment in the campaign, the `campaign_contact_id` returned by list-campaign-contacts. */
    campaign_contact_id: string;
  }) => Promise<{ campaign_contact_id: string; stage: "stopped" }>;

  /**
   * Launch a campaign, either immediately or at a future time. This is the only way out of draft. Returns 422 if the draft is not ready. The campaign becomes launching while enrollment runs asynchronously, then running or scheduled. While launching it can be stopped, which ends enrollment, but not edited, paused or deleted. Poll get-campaign until the status moves on.
   */
  launchCampaign: (input: {
    body: { schedule_type?: "now" } | { schedule_type?: "scheduled" };
    /** Unique id of the campaign to launch. */
    campaign_id: string;
  }) => Promise<{ campaign_id?: string }>;

  /**
   * Check whether a draft campaign is ready to launch, without launching it. Runs the same checks as launch-campaign and returns every problem it would reject with. The campaign is not changed.
   */
  validateCampaign: (input: {
    /** Unique id of the campaign to validate. */
    campaign_id: string;
  }) => Promise<{ problems: (string)[] }>;

  /**
   * Buys the numbers in number_auto_fill_config from number_provider and adds them to number_pool. Best effort, with no fallback to another provider. An entry the provider does not sell is skipped; Telnyx sells only US numbers and no toll-free numbers.
   */
  purchaseCampaignNumbers: (input: {
    /** The provider to buy every number from. */
    number_provider: "twilio" | "telnyx";
    /** Unique id of the campaign. */
    campaign_id: string;
  }) => Promise<CampaignResponse & { purchased: { [key: string]: { [key: string]: (string)[] | undefined } | undefined } }>;

  /**
   * Create a one_time campaign from a CSV and launch it in one request, the way a batch call takes a CSV. Returns the campaign launching. The launch job then imports the CSV, creating or updating contacts, enrolls them, and moves the campaign to running or scheduled. A row whose phone number is not a valid number fails; set default_country for numbers without a country code. Use get-campaign to check the campaign's status. Mapped columns update the contact. A `metadata` column holds a JSON object set as metadata on the contact's calls and chats. Every other unmapped column becomes a dynamic variable on them, taking precedence over contact fields. Rows with the same phone number become one campaign contact, the last row winning. Files over 50,000 rows or 50 MB are rejected, as are the batch call columns custom_sip_headers, override_agent_id, override_agent_version and ignore_e164_validation. 
   */
  uploadAndLaunchCampaign: (input: {
    /** The CSV, with a header row. */
    file: string;
    /** The campaign, as JSON. The create-campaign body without campaign_type and contact_source, plus the column mapping and the launch schedule. number_config needs number_pool and number_rotation_mode. */
    campaign: { schedule_type?: "now" } | { schedule_type?: "scheduled" };
  }) => Promise<CampaignWithSequenceResponse>;

  /**
   * Pause a campaign. No new dials are placed and in-flight calls finish naturally. Pausing a scheduled campaign freezes its armed launch until it is resumed. A launching campaign cannot be paused; stop it, or wait for its launch to end.
   */
  pauseCampaign: (input: {
    /** Unique id of the campaign. */
    campaign_id: string;
  }) => Promise<{ campaign_id?: string; status?: "paused" }>;

  /**
   * Resume a paused campaign. The target is derived from the schedule it already carries - still in the future means it goes back to waiting, already past means the overdue launch fires now.
   */
  resumeCampaign: (input: {
    /** Unique id of the campaign. */
    campaign_id: string;
  }) => Promise<{ campaign_id?: string; status?: "running" | "scheduled" }>;

  /**
   * Stop a campaign, including one still launching, whose enrollment then ends. Terminal - no new dials, in-flight calls finish naturally, and re-running means duplicating the campaign.
   */
  stopCampaign: (input: {
    /** Unique id of the campaign. */
    campaign_id: string;
  }) => Promise<{ campaign_id?: string; status?: "stopped" }>;

  /**
   * List campaigns in the organization, most recently modified first.
   */
  listCampaigns: (input: {
    limit?: number;
    sort_order?: "ascending" | "descending";
    /** Cursor from a previous page's pagination_key. Omit for the first page. */
    pagination_key?: string;
    filter_criteria?: CampaignFilter;
    /** Matches a substring of the campaign ID or name. Case-sensitive. */
    search_query?: string;
  }) => Promise<PaginatedResponseBase & { items: (CampaignResponse)[] }>;

  /**
   * Edit a campaign's configuration. Never changes status - use launch-campaign, pause-campaign, resume-campaign or stop-campaign for that. A draft is fully editable; a launching campaign returns 409 until its launch finishes; once launched only name and number_config's number_pool, number_auto_fill_config, max_concurrency and max_cps_by_provider remain editable; a stopped or completed campaign accepts only name.
   */
  updateCampaign: (input: {
    name?: string;
    /** Creation-wizard page the draft is parked on. A bookmark only - the server does not enforce step ordering. */
    draft_step?: "contacts" | "validation" | "setup" | "sequence" | "review";
    number_config?: CampaignNumberConfig;
    campaign_contact_validation_config?: CampaignContactValidationConfig;
    contact_source?: CampaignContactSource;
    /** Patch for the campaign's sequence. Only a draft's sequence can change. */
    sequence?: CampaignSequenceInput;
    /** Unique id of the campaign to update. */
    campaign_id: string;
  }) => Promise<CampaignWithSequenceResponse>;

  /**
   * Delete a campaign. A campaign that is currently launching, scheduled, running or paused must be stopped first; deleting it directly returns 409.
   */
  deleteCampaign: (input: {
    /** Unique id of the campaign to delete. */
    campaign_id: string;
  }) => Promise<undefined>;

  /**
   * Create a test case definition, a simulated conversation (a user prompt to play and metrics to evaluate) for a Retell LLM or conversation flow that an agent uses. Run definitions with create-batch-test.
   */
  createTestCaseDefinition: (input: {
    body: TestCaseDefinitionInput & { [key: string]: unknown };
  }) => Promise<TestCaseDefinition>;

  /**
   * Delete a test case definition
   */
  deleteTestCaseDefinition: (input: {
    /** ID of the test case definition to delete */
    test_case_definition_id: string;
  }) => Promise<undefined>;

  /**
   * Get a test case definition by ID
   */
  getTestCaseDefinition: (input: {
    /** ID of the test case definition to retrieve */
    test_case_definition_id: string;
  }) => Promise<TestCaseDefinition>;

  /**
   * List test case definitions with pagination
   */
  listTestCaseDefinitions: (input: {
    /** Type of response engine */
    type: "retell-llm" | "conversation-flow";
    /** LLM ID (required when type is retell-llm) */
    llm_id?: string;
    /** Conversation flow ID (required when type is conversation-flow) */
    conversation_flow_id?: string;
    /** Maximum number of items to return. */
    limit?: number;
    /** Pagination key for fetching the next page. */
    pagination_key?: string;
  }) => Promise<PaginatedResponseBase & { items: (TestCaseDefinition)[] }>;

  /**
   * Update a test case definition
   */
  updateTestCaseDefinition: (input: {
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
    /** ID of the test case definition to update */
    test_case_definition_id: string;
  }) => Promise<TestCaseDefinition>;

  /**
   * Get a batch test job by ID
   */
  getBatchTest: (input: {
    /** ID of the batch test job to retrieve */
    test_case_batch_job_id: string;
  }) => Promise<TestCaseBatchJob>;

  /**
   * List batch test jobs with pagination
   */
  listBatchTests: (input: {
    /** Type of response engine */
    type: "retell-llm" | "conversation-flow";
    /** LLM ID (required when type is retell-llm) */
    llm_id?: string;
    /** Conversation flow ID (required when type is conversation-flow) */
    conversation_flow_id?: string;
    /** Version of the response engine (defaults to latest) */
    version?: number;
    /** Maximum number of items to return. */
    limit?: number;
    /** Pagination key for fetching the next page. */
    pagination_key?: string;
  }) => Promise<PaginatedResponseBase & { items: (TestCaseBatchJob)[] }>;

  /**
   * Get a test case job (test run) by ID
   */
  getTestRun: (input: {
    /** ID of the test case job to retrieve, the `test_case_job_id` returned by list-test-runs. */
    test_case_job_id: string;
  }) => Promise<TestCaseJob>;

  /**
   * List test case jobs (test runs) for a batch test job with pagination
   */
  listTestRuns: (input: {
    /** ID of the batch test job */
    test_case_batch_job_id: string;
    /** Maximum number of items to return. */
    limit?: number;
    /** Pagination key for fetching the next page. */
    pagination_key?: string;
  }) => Promise<PaginatedResponseBase & { items: (TestCaseJob)[] }>;

  /**
   * Create a chat agent, for create-chat and create-sms-chat; for phone or web calls use create-agent. Create its response engine first, usually a Retell LLM (create-retell-llm) or conversation flow (create-conversation-flow), and pass its id in `response_engine`. The prompt and the tools used during the conversation live on the response engine.
   */
  createChatAgent: (input: {
    body: ChatAgentRequest & unknown;
  }) => Promise<ChatAgentResponse>;

  /**
   * Test an agent's next reply to a conversation you supply, without starting a chat or call. Send the full conversation history (same shape as chat completion messages) and receive only the newly generated messages. Nothing is persisted server-side — the caller manages conversation state. For a real chat session use create-chat. Payment agents only support audio testing and cannot use this endpoint.
   */
  agentPlaygroundCompletion: (input: {
    /** Full conversation history, same shape as chat completion messages. message_id and created_timestamp are optional — server generates them if omitted. */
    messages: (ChatMessageInput)[];
    /** Key-value pairs for dynamic variable substitution. */
    dynamic_variables?: { [key: string]: string | undefined };
    /** Optional mock responses for tools. When provided, the agent uses these instead of executing real tool calls. */
    tool_mocks?: (ToolMock)[];
    /** Current state name for retell-llm agents. Used to resume from a specific state. */
    current_state?: string;
    /** Current node id for conversation-flow agents. Used to resume from a specific node. Must be provided together with component_id when testing components. */
    current_node_id?: string;
    /** Conversation flow component id. Required when current_node_id refers to a node within a component. */
    component_id?: string;
    /** Unique id of the agent. */
    agent_id: string;
    version?: AgentVersionReference;
  }) => Promise<{ messages: (MessageOrToolCall)[]; current_state?: string; current_node_id?: string; dynamic_variables?: { [key: string]: string | undefined }; call_ended?: boolean; knowledge_base_retrieved_contents?: (string)[] }>;

  /**
   * Send a user message to an ongoing chat started by create-chat and get the agent's reply. Fails once the chat has ended. To test an agent without a chat, use agent-playground-completion.
   */
  createChatCompletion: (input: {
    /** Unique id of the chat to create completion. */
    chat_id: string;
    /** User message to generate agent chat completion. The message is stored before the agent replies. An empty string stores no message and only has the agent take its turn. */
    content: string;
    /** Identifies this user message for 24 hours, so that a request retried with the same key does not store the message a second time. Without it, every request stores a new message. */
    idempotency_key?: string;
  }) => Promise<{ messages: (MessageOrToolCall)[] }>;

  /**
   * Create a chat session with a chat agent, for a text chat in your own app. Send each user message with create-chat-completion, which returns the agent's reply, and end the chat with end-chat. For SMS use create-sms-chat.
   */
  createChat: (input: {
    /** The chat agent to use for the chat. */
    agent_id: string;
    /** The version of the chat agent to use for the chat. If not provided, will default to latest version. */
    agent_version?: AgentVersionReference;
    agent_override?: ChatAgentOverrideRequest;
    /** An arbitrary object for storage purpose only. You can put anything here like your internal customer id associated with the chat. Not used for processing. You can later get this field from the chat object. */
    metadata?: { [key: string]: unknown };
    /** Add optional dynamic variables in key value pairs of string that injects into your Response Engine prompt and tool description. Only applicable for Response Engine. */
    retell_llm_dynamic_variables?: { [key: string]: string | undefined };
  }) => Promise<ChatResponse>;

  /**
   * Create a new shared conversation flow component
   */
  createConversationFlowComponent: (input: {
    body: CreateConversationFlowComponentRequest;
  }) => Promise<ConversationFlowComponentResponse>;

  /**
   * Create a conversation flow, the node-based response engine that holds an agent's nodes, prompts and tools. Create it before the agent, then pass the returned `conversation_flow_id` in the `response_engine` of create-agent or create-chat-agent. For a single prompt use create-retell-llm instead.
   */
  createConversationFlow: (input: {
    body: CreateConversationFlowRequest;
  }) => Promise<ConversationFlowResponse>;

  /**
   * Upload an image or audio asset. Audio is normalized to headerless mono PCM16 at 24 kHz and can be referenced by `custom_ambient_sound_asset_id` on agents or `custom_on_hold_music_asset_id` on transfer options. Accepted audio formats are MP3, WAV, WebM, OGG, M4A, AAC, and FLAC. The maximum upload size is 10 MB and audio duration is limited to 210 seconds.
   */
  createAsset: (input: {
    /** Image or audio file to upload. Images support PNG, JPEG, GIF, WebP, and SVG. Audio supports MP3, WAV, WebM, OGG, M4A, AAC, and FLAC. Maximum size is 10 MB; audio is limited to 210 seconds. */
    file: string;
    /** Reuse this key when retrying an upload within one hour. The same caller in the same organization receives the first successful asset, even if the file changes. Use a new key for each new upload. Omitting the key creates a new asset. */
    idempotency_key?: string;
  }) => Promise<Asset>;

  /**
   * Create a new knowledge base from files, URLs or text. Indexing runs in the background; poll get-knowledge-base until its `status` is `complete` (or `error`). To let an agent use it, add the returned `knowledge_base_id` to `knowledge_base_ids` on its Retell LLM (update-retell-llm) or conversation flow (update-conversation-flow).
   */
  createKnowledgeBase: (input: {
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
  }) => Promise<KnowledgeBaseResponse>;

  /**
   * Buy a new phone number from Retell and bind agents to it. To use a number from your own carrier or SIP trunk, use import-phone-number instead.
   */
  createPhoneNumber: (input: {
    /** Inbound agents to bind to the number with weights. If set and non-empty, one agent will be picked randomly for each inbound call, with probability proportional to the weight. Total weights must add up to 1. */
    inbound_agents?: (AgentWeight)[] | null;
    /** Outbound agents to bind to the number with weights. If set and non-empty, one agent will be picked randomly for each outbound call, with probability proportional to the weight. Total weights must add up to 1. */
    outbound_agents?: (AgentWeight)[] | null;
    /** Area code of the number to obtain. Format is a 3 digit integer. Currently only supports US area code. */
    area_code?: number;
    /** Nickname of the number. This is for your reference only. */
    nickname?: string;
    /** If set, Retell will send a webhook for inbound calls, where you can override the agent ID, set dynamic variables, reject the call, and configure other fields specific to that call. Includes call_inbound.call_id for deduplication across HTTP retries. Early setup failures may not create a call history record. */
    inbound_webhook_url?: string | null;
    /** List of ISO 3166-1 alpha-2 country codes from which inbound calls are allowed. If not set or empty, calls from all countries are allowed. */
    allowed_inbound_country_list?: (string)[] | null;
    /** List of ISO 3166-1 alpha-2 country codes to which outbound calls are allowed. If not set or empty, calls to all countries are allowed. */
    allowed_outbound_country_list?: (string)[] | null;
    /** The provider to purchase the phone number from. Default to twilio. Bandwidth numbers only support UDP transport. */
    number_provider?: "twilio" | "telnyx" | "bandwidth";
    /** The ISO 3166-1 alpha-2 country code of the number you are trying to purchase. If left empty, will default to "US". */
    country_code?: "US" | "CA";
    /** Whether to purchase a toll-free number. Toll-free numbers incur higher costs. */
    toll_free?: boolean;
    /** The number you are trying to purchase in E.164 format of the number (+country code then number with no space and no special characters). */
    phone_number?: string;
    /** Outbound transport protocol to use for the phone number. Valid values are "TLS", "TCP" and "UDP". Default is "TCP". For managed Twilio numbers, "TLS" enables TLS signaling and SRTP media in both directions. Telnyx numbers support "TCP" and "UDP". Bandwidth numbers only support "UDP". */
    transport?: string | null;
    /** When inbound call concurrency is reached and a slot does not free up after extended ringing, the call will fall back to this number. Can be either a Retell phone number or an external number. Cannot be the same as this phone number, and cannot be a number that already has its own fallback configured (prevents nested forwarding). */
    fallback_number?: string | null;
  }) => Promise<PhoneNumberResponse>;

  /**
   * Create a Retell LLM, the single-prompt response engine that holds an agent's prompt, first message and tools. Create it before the agent, then pass the returned `llm_id` in the `response_engine` of create-agent or create-chat-agent. For a node-based flow use create-conversation-flow instead.
   */
  createRetellLlm: (input: {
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
    /** General prompt appended to system prompt no matter what state the agent is in.  - System prompt (with state) = general prompt + state prompt. - System prompt (no state) = general prompt.  */
    general_prompt?: string | null;
    /** Prompt for the voice model when model_config.type is duplex: the agent's persona, speaking style, and when to hand a request to the backend. general_prompt is the backend's prompt, so put procedures, tool rules, and business facts there. At most 15,000 tokens. Required for duplex. Kept when you switch models.  */
    voice_prompt?: string | null;
    /** Name of the starting state. Required if states is not empty. */
    starting_state?: string | null;
    /** Default dynamic variables represented as key-value pairs of strings. These are injected into your Retell LLM prompt and tool description when specific values are not provided in a request. Only applicable for Retell LLM. */
    default_dynamic_variables?: { [key: string]: string | undefined } | null;
    /** A list of MCPs to use for this LLM. */
    mcps?: (Mcp)[] | null;
    /** Whether this Retell LLM is used for warm transfer. Can only be set at creation, and is ignored on update. */
    is_transfer_llm?: boolean | null;
  }) => Promise<RetellLlmResponse>;

  /**
   * Start an outbound SMS chat conversation with a phone number. The agent is `override_agent_id`, or else the `from_number`'s outbound SMS agent, and must be a chat agent (create-chat-agent); with neither, the request fails. The initial SMS message will be automatically generated and sent based on the agent's configuration.
   */
  createSmsChat: (input: {
    /** The phone number to send SMS from in E.164 format. Must be a number purchased from Retell or imported to Retell with SMS capability. */
    from_number: string;
    /** The phone number to send SMS to in E.164 format */
    to_number: string;
    /** For this particular chat, override the agent used with this agent id. This does not bind the agent to this number, this is for one time override. */
    override_agent_id?: string;
    /** For this particular chat, override the agent version used with this version. This does not bind the agent version to this number, this is for one time override. */
    override_agent_version?: AgentVersionReference;
    /** An arbitrary object for storage purpose only. You can put anything here like your internal customer id associated with the chat. Not used for processing. You can later get this field from the chat object. */
    metadata?: { [key: string]: unknown };
    /** Add optional dynamic variables in key value pairs of string that injects into your Response Engine prompt and tool description. Only applicable for Response Engine. */
    retell_llm_dynamic_variables?: { [key: string]: string | undefined };
    /** If true, the chat is rejected with a 400 error when the contact for to_number is marked do_not_call. The check is skipped when the organization has opted out of contacts. If omitted, the default value is false. */
    honor_internal_dnc?: boolean;
  }) => Promise<ChatResponse>;

  /**
   * Delete an existing agent
   */
  deleteAgent: (input: {
    /** Unique id of the agent to be deleted. Deletes all versions of the agent. */
    agent_id: string;
  }) => Promise<undefined>;

  /**
   * Delete an existing chat and its messages. An ongoing chat cannot be deleted; end it first with end-chat.
   */
  deleteChat: (input: {
    /** Unique id of the chat to be deleted. */
    chat_id: string;
  }) => Promise<undefined>;

  /**
   * Delete an existing chat agent
   */
  deleteChatAgent: (input: {
    /** Unique id of the chat agent to be deleted. Deletes all versions of the chat agent. */
    agent_id: string;
  }) => Promise<undefined>;

  /**
   * Delete a shared conversation flow component. When deleting a shared component, creates local copies for all linked conversation flows.
   */
  deleteConversationFlowComponent: (input: {
    /** ID of the component to delete */
    conversation_flow_component_id: string;
  }) => Promise<undefined>;

  /**
   * Delete a conversation flow and all its versions
   */
  deleteConversationFlow: (input: {
    /** Unique id of the conversation flow to be deleted. */
    conversation_flow_id: string;
    /** By default the deletion is rejected with a 400 if any agent still uses this conversation flow as its response engine. Set to true to delete it anyway, which leaves those agents pointing at a conversation flow that no longer exists. */
    force_delete?: boolean;
  }) => Promise<undefined>;

  /**
   * Delete an existing source from knowledge base
   */
  deleteKnowledgeBaseSource: (input: {
    /** The knowledge base id to delete source from. */
    knowledge_base_id: string;
    /** The source id to delete, from the knowledge base's `knowledge_base_sources` in get-knowledge-base. */
    source_id: string;
  }) => Promise<KnowledgeBaseResponse>;

  /**
   * Delete an existing knowledge base
   */
  deleteKnowledgeBase: (input: {
    /** The knowledge base id to delete. */
    knowledge_base_id: string;
  }) => Promise<undefined>;

  /**
   * Delete an existing phone number. A number bought from Retell is released back to its carrier, and you may not be able to buy it again.
   */
  deletePhoneNumber: (input: {
    /** E.164 format of the number (+country code, then number with no space, no special characters), used as the unique identifier for phone number APIs. */
    phone_number: string;
  }) => Promise<undefined>;

  /**
   * Delete an existing Retell LLM Response Engine
   */
  deleteRetellLlm: (input: {
    /** Unique id of the Retell LLM Response Engine to be deleted. Deletes all versions of the Retell LLM Response Engine. */
    llm_id: string;
    /** By default the deletion is rejected with a 400 if any agent still uses this Retell LLM as its response engine. Set to true to delete it anyway, which leaves those agents pointing at a Retell LLM that no longer exists. */
    force_delete?: boolean;
  }) => Promise<undefined>;

  /**
   * End an ongoing chat
   */
  endChat: (input: {
    /** Unique id of the chat to be ended */
    chat_id: string;
  }) => Promise<undefined>;

  /**
   * List stored versions of a voice or chat agent with pagination.
   */
  listAgentVersions: (input: {
    /** Unique ID of the agent whose versions are being listed. */
    agent_id: string;
    /** Maximum number of items to return. */
    limit?: number;
    /** Sort order for results. */
    sort_order?: "ascending" | "descending";
    /** Pagination key for fetching the next page. */
    pagination_key?: string;
  }) => Promise<PaginatedResponseBase & { items: (AgentVersionSummary)[] }>;

  /**
   * Retrieve details of a voice agent; for chat agents use get-chat-agent. Its prompt and the tools used during the conversation are on the Retell LLM or conversation flow named in `response_engine`; read them with get-retell-llm or get-conversation-flow, passing `response_engine.version`.
   */
  getAgent: (input: {
    /** Unique id of the agent to be retrieved. */
    agent_id: string;
    version?: AgentVersionReference;
  }) => Promise<AgentResponse>;

  /**
   * Retrieve all Retell-provided handbook prompts.
   */
  getHandbookPresets: () => Promise<HandbookPrompts>;

  /**
   * Retrieve details of a chat agent; for voice agents use get-agent. Its prompt and the tools used during the conversation are on the Retell LLM or conversation flow named in `response_engine`; read them with get-retell-llm or get-conversation-flow, passing `response_engine.version`.
   */
  getChatAgent: (input: {
    /** Unique id of the chat agent to be retrieved. */
    agent_id: string;
    version?: AgentVersionReference;
  }) => Promise<ChatAgentResponse>;

  /**
   * Record a user or human transfer-target message in an ongoing escalated chat. SMS chats accept only transfer_target and send SMS before recording. API chats only record; delivery is the customer's responsibility. Idempotency keys are scoped to the chat. A key is remembered for 24 hours after its message is recorded. Concurrent requests for the same chat wait for one another. Reusing a key after success returns 200 with the original message_id and created_timestamp, without sending again. No duplicate-key error is raised. A request that fails before its message is recorded can be retried with the same key. Each execution makes one SMS send attempt. If delivery is uncertain or processing fails after sending, a retried request can send the SMS again and cause duplicates.
   */
  recordChatMessage: (input: {
    body: { role: "user"; message: string; idempotency_key: string } | { role: "transfer_target"; message: string; idempotency_key: string; metadata?: { transfer_target_name?: string } };
    chat_id: string;
  }) => Promise<{ message_id: string; created_timestamp: number }>;

  /**
   * Retrieve details of a specific chat
   */
  getChat: (input: {
    /** Unique id of the chat to be retrieved */
    chat_id: string;
  }) => Promise<ChatResponse>;

  /**
   * Get the current concurrency and concurrency limit of the org
   */
  getConcurrency: () => Promise<{ current_concurrency?: number; concurrency_limit?: number; base_concurrency?: number; purchased_concurrency?: number; concurrency_purchase_limit?: number; remaining_purchase_limit?: number; reserved_inbound_concurrency?: number; concurrency_burst_enabled?: boolean; concurrency_burst_limit?: number }>;

  /**
   * Get info about the API key used to authenticate, and the org that owns it.
   */
  getApiKeyInfo: () => Promise<{ org_id: string; org_name: string; api_key_name: string | null }>;

  /**
   * Get a shared conversation flow component
   */
  getConversationFlowComponent: (input: {
    /** ID of the component to retrieve */
    conversation_flow_component_id: string;
  }) => Promise<ConversationFlowComponentResponse>;

  /**
   * Retrieve details of a specific Conversation Flow
   */
  getConversationFlow: (input: {
    /** Unique id of the conversation flow to be retrieved. */
    conversation_flow_id: string;
    /** Optional version of the conversation flow to retrieve. Defaults to the latest version. */
    version?: number;
  }) => Promise<ConversationFlowResponse>;

  /**
   * Retrieve details of a specific knowledge base
   */
  getKnowledgeBase: (input: {
    /** The knowledge base id to retrieve. */
    knowledge_base_id: string;
  }) => Promise<KnowledgeBaseResponse>;

  /**
   * List the tools exposed by an MCP server in the `mcps` of the agent's Retell LLM or conversation flow. Use it to find tool names when adding MCP tools.
   */
  getMcpTools: (input: {
    /** Unique id of the agent to get MCP tools for. */
    agent_id: string;
    version?: AgentVersionReference;
    /** The ID of the MCP server to get tools from. */
    mcp_id: string;
    /** The ID of the component if the MCP server is configured under a component. */
    component_id?: string;
  }) => Promise<(McpToolDefinition)[]>;

  /**
   * Retrieve details of a specific phone number
   */
  getPhoneNumber: (input: {
    /** E.164 format of the number (+country code, then number with no space, no special characters), used as the unique identifier for phone number APIs. */
    phone_number: string;
  }) => Promise<PhoneNumberResponse>;

  /**
   * Retrieve details of a specific Retell LLM Response Engine
   */
  getRetellLlm: (input: {
    /** Unique id of the Retell LLM Response Engine to be retrieved. */
    llm_id: string;
    /** Retell LLM version to retrieve, such as the `version` in an agent's `response_engine`. Defaults to the latest version. */
    version?: number;
  }) => Promise<RetellLlmResponse>;

  /**
   * Retrieve details of a specific voice
   */
  getVoice: (input: {
    /** Unique id for the voice. */
    voice_id: string;
  }) => Promise<VoiceResponse>;

  /**
   * Clone a voice from audio files
   */
  cloneVoice: (input: {
    /** Audio files to use for voice cloning. Up to 25 files allowed. For Cartesia, MiniMax, OpenAI and xAI, only 1 file is supported. For Inworld, up to 3 files are supported. */
    files: (string)[];
    /** Required for OpenAI. A recording of the same speaker reading, word for word, "I am the owner of this voice and I consent to OpenAI using this voice to create a synthetic voice model." */
    consent_recording?: string;
    /** Name for the cloned voice */
    voice_name: string;
    /** Voice provider to use for cloning. `openai` and `xai` are available to Enterprise customers; other customers can contact support to enable them. An `openai` clone works only with GPT Live models, and an `xai` clone only with Grok speech-to-speech models. */
    voice_provider: "elevenlabs" | "cartesia" | "minimax" | "fish_audio" | "platform" | "inworld" | "openai" | "xai";
    /** Gender of voice. */
    gender?: "male" | "female" | "neutral";
    /** Accent of voice. */
    accent?: "American" | "British" | "Mexican" | "Indian" | "German" | "Spanish" | "Australian" | "Chinese" | "French" | "Brazilian" | "Japanese" | "Filipino" | "Irish" | "Argentine" | "Italian" | "Portuguese" | "Dutch" | "Indonesian" | "Singaporean";
    /** Age of voice. */
    age?: "Young" | "Middle Aged" | "Old";
  }) => Promise<VoiceResponse>;

  /**
   * Add a voice found with search-community-voice to your voice library, passing the same `voice_provider` and the result's `provider_voice_id` (plus `public_user_id` for ElevenLabs). Returns the `voice_id` to set on an agent.
   */
  addCommunityVoice: (input: {
    /** Voice provider to add the voice from. */
    voice_provider?: "elevenlabs" | "cartesia" | "minimax" | "fish_audio" | "inworld";
    /** Voice id assigned by the provider. */
    provider_voice_id: string;
    /** A custom name for the voice. */
    voice_name: string;
    /** Required for ElevenLabs only. User id of the voice owner. */
    public_user_id?: string;
  }) => Promise<VoiceResponse>;

  /**
   * Search for community voices from voice providers
   */
  searchCommunityVoice: (input: {
    /** Voice provider to search. */
    voice_provider?: "elevenlabs" | "cartesia" | "minimax" | "fish_audio" | "inworld";
    /** Search query to find voices by name, description, or ID. */
    search_query: string;
  }) => Promise<{ voices: ({ provider_voice_id?: string; name?: string; description?: string; public_user_id?: string })[] }>;

  /**
   * Import a phone number you own from custom telephony (SIP trunk) and bind agents to it. To buy a number from Retell, use create-phone-number instead.
   */
  importPhoneNumber: (input: {
    /** The number you are trying to import in E.164 format of the number (+country code, then number with no space, no special characters), used as the unique identifier for phone number APIs. */
    phone_number: string;
    /** If true, E.164 validation for phone_number is skipped. This is useful for internal pseudo numbers when using custom telephony. If omitted, default is true. Must be a boolean literal; string values like "true" or "false" are invalid. */
    ignore_e164_validation?: boolean;
    codecs?: SipCodecList;
    /** The termination uri to uniquely identify your elastic SIP trunk. This is used for outbound calls. For Twilio elastic SIP trunks it always end with ".pstn.twilio.com". */
    termination_uri: string;
    /** The username used for authentication for the SIP trunk. */
    sip_trunk_auth_username?: string;
    /** The password used for authentication for the SIP trunk. */
    sip_trunk_auth_password?: string;
    /** Inbound agents to bind to the number with weights. If set and non-empty, one agent will be picked randomly for each inbound call, with probability proportional to the weight. Total weights must add up to 1. */
    inbound_agents?: (AgentWeight)[] | null;
    /** Outbound agents to bind to the number with weights. If set and non-empty, one agent will be picked randomly for each outbound call, with probability proportional to the weight. Total weights must add up to 1. */
    outbound_agents?: (AgentWeight)[] | null;
    /** Nickname of the number. This is for your reference only. */
    nickname?: string;
    /** If set, Retell will send a webhook for inbound calls, where you can override the agent ID, set dynamic variables, reject the call, and configure other fields specific to that call. Includes call_inbound.call_id for deduplication across HTTP retries. Early setup failures may not create a call history record. */
    inbound_webhook_url?: string | null;
    /** List of ISO 3166-1 alpha-2 country codes from which inbound calls are allowed. If not set or empty, calls from all countries are allowed. */
    allowed_inbound_country_list?: (string)[] | null;
    /** List of ISO 3166-1 alpha-2 country codes to which outbound calls are allowed. If not set or empty, calls to all countries are allowed. */
    allowed_outbound_country_list?: (string)[] | null;
    /** Outbound transport protocol to update for the phone number. Valid values are "TLS", "TCP" and "UDP". Default is "TCP". */
    transport?: string | null;
  }) => Promise<PhoneNumberResponse>;

  /**
   * List unique agents with pagination.
   */
  listAgents: (input: {
    filter_criteria?: AgentListFilter;
    /** Maximum number of items to return. */
    limit?: number;
    /** Sort order for results. */
    sort_order?: "ascending" | "descending";
    /** Pagination key for fetching the next page. */
    pagination_key?: string;
  }) => Promise<PaginatedResponseBase & { items: (AgentListItemResponse)[] }>;

  /**
   * List chats with unified cursor pagination response.
   */
  listChats: (input: {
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
  }) => Promise<PaginatedResponseBase & { items: (V3ChatResponse)[]; total?: number }>;

  /**
   * List shared conversation flow components with pagination
   */
  listConversationFlowComponents: (input: {
    /** Maximum number of items to return. */
    limit?: number;
    /** Sort order for results. */
    sort_order?: "ascending" | "descending";
    /** Pagination key for fetching the next page. */
    pagination_key?: string;
  }) => Promise<PaginatedResponseBase & { items: (ConversationFlowComponentResponse)[] }>;

  /**
   * List conversation flows with pagination
   */
  listConversationFlows: (input: {
    /** Maximum number of items to return. */
    limit?: number;
    /** Sort order for results. */
    sort_order?: "ascending" | "descending";
    /** Pagination key for fetching the next page. */
    pagination_key?: string;
  }) => Promise<PaginatedResponseBase & { items: (ConversationFlowResponse)[] }>;

  /**
   * List all knowledge bases
   */
  listKnowledgeBases: () => Promise<(KnowledgeBaseResponse)[]>;

  /**
   * List phone numbers with pagination
   */
  listPhoneNumbers: (input: {
    /** Maximum number of items to return. */
    limit?: number;
    /** Sort order for results. */
    sort_order?: "ascending" | "descending";
    /** Pagination key for fetching the next page. */
    pagination_key?: string;
  }) => Promise<PaginatedResponseBase & { items: (PhoneNumberResponse)[] }>;

  /**
   * List phone numbers with filters and pagination.
   */
  searchPhoneNumbers: (input: {
    filter_criteria?: PhoneNumberListFilter;
    /** Maximum number of items to return. */
    limit?: number;
    /** Sort order for results. */
    sort_order?: "ascending" | "descending";
    /** Pagination key for fetching the next page. */
    pagination_key?: string;
  }) => Promise<PaginatedResponseBase & { items: (PhoneNumberResponse)[] }>;

  /**
   * List Retell LLM Response Engines with pagination
   */
  listRetellLlm: (input: {
    /** Maximum number of items to return. */
    limit?: number;
    /** Sort order for results. */
    sort_order?: "ascending" | "descending";
    /** Pagination key for fetching the next page. */
    pagination_key?: string;
  }) => Promise<PaginatedResponseBase & { items: (RetellLlmResponse)[] }>;

  /**
   * List all voices available to the user
   */
  listVoices: () => Promise<(VoiceResponse)[]>;

  /**
   * Create a new draft agent version from a base version, to change an agent whose latest version is published. It also creates a draft of the agent's Retell LLM or conversation flow with the same version number. Edit the drafts with update-agent or update-chat-agent and update-retell-llm or update-conversation-flow, then publish them with publish-agent-version.
   */
  createAgentVersion: (input: {
    /** Existing version used as the base when creating a new draft. */
    base_version: number;
    /** Unique id of the agent. */
    agent_id: string;
  }) => Promise<AgentResponse | ChatAgentResponse>;

  /**
   * Publish an existing draft version in place, together with its Retell LLM or conversation flow version. Published versions cannot be edited. Calls and numbers bound to `latest_published` switch to it; those bound to a version number do not.
   */
  publishAgentVersion: (input: {
    version: number;
    version_description?: string;
    /** Optional title of the agent version. Used for your own reference. */
    version_title?: string;
    /** Unique id of the agent. */
    agent_id: string;
  }) => Promise<undefined>;

  /**
   * Delete a specific agent version.
   */
  deleteAgentVersion: (input: {
    /** Unique id of the agent. */
    agent_id: string;
    /** Version to delete. */
    version: number;
  }) => Promise<undefined>;

  /**
   * Get the settings and status that apply to all versions of an agent, such as its environment tags.
   */
  getAgentRoot: (input: {
    /** Unique id of the agent. */
    agent_id: string;
  }) => Promise<AgentRootResponse>;

  /**
   * Change settings that apply to all versions of an agent, such as its environment tags.
   */
  updateAgentRoot: (input: {
    /** Environment tags to add, change, or delete, keyed by tag name. Set a tag to an object to add or change it, or to null to delete it. Tags you leave out stay as they are. The prod and staging tags cannot be deleted. An agent can have up to 10 tags. Tag names must be 1-20 characters, start with a lowercase letter, use only lowercase letters, digits, underscores, or hyphens, and cannot be "latest", "latest_published", or "v" followed only by digits, such as "v2". */
    tags?: { prod?: AgentRootTagUpdate; staging?: AgentRootTagUpdate; [key: string]: AgentRootTagUpdate | null | null | AgentRootTagUpdate | undefined };
    /** Unique id of the agent. */
    agent_id: string;
    /** ETag from an earlier get-agent-root or update-agent-root response. If the agent changed since then, the update returns 412 and changes nothing. */
    "If-Match"?: string;
  }, options?: { headers?: { "If-Match"?: string } }) => Promise<AgentRootResponse>;

  /**
   * Manually refresh a knowledge base. Refreshes do not consume ingestion quota, including URLs discovered through auto-crawling paths. Refreshes the refreshable sources present when background processing begins.
   */
  refreshKnowledgeBase: (input: {
    /** The knowledge base ID to refresh. */
    knowledge_base_id: string;
  }) => Promise<undefined>;

  /**
   * Rerun post-call analysis for a specific call. This operation incurs charges.
   */
  rerunCallAnalysis: (input: {
    /** The call id to rerun analysis for. */
    call_id: string;
  }) => Promise<V2CallResponse>;

  /**
   * Rerun post-chat analysis for a specific chat. This operation incurs charges.
   */
  rerunChatAnalysis: (input: {
    /** Unique id of the chat to rerun analysis for. */
    chat_id: string;
  }) => Promise<ChatResponse>;

  /**
   * Update a voice agent's own settings, such as voice, language and webhook; for chat agents use update-chat-agent. The prompt and the tools used during the conversation live on its response engine; change them with update-retell-llm or update-conversation-flow. Without `version` it edits the latest version. A published version cannot be edited, so create a new draft with create-agent-version first. New calls run the latest version unless the call or its number names an agent version, so they pick up the change; calls in progress keep the old settings.
   */
  updateAgent: (input: {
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
    /** Unique id of the agent to be updated. */
    agent_id: string;
    version?: AgentVersionReference;
  }) => Promise<AgentResponse>;

  /**
   * Remove references to resources that no longer exist in your workspace from an agent draft version and its response engine — tools whose app connection has been deleted, unknown knowledge bases, and deleted shared components — and remap voices that are no longer accessible to a default voice. If the agent's response engine version has been published, the engine is left untouched and only agent-level references are repaired. Repairing an agent with nothing to fix is a no-op.
   */
  repairAgent: (input: {
    /** Unique id of the agent to be repaired. */
    agent_id: string;
    version?: AgentVersionReference;
  }) => Promise<AgentResponse | ChatAgentResponse>;

  /**
   * Update a chat agent's own settings; for voice agents use update-agent. The prompt and the tools used during the conversation live on its response engine; change them with update-retell-llm or update-conversation-flow. Without `version` it edits the latest version. A published version cannot be edited, so create a new draft with create-agent-version first. New chats run the latest version unless the chat or its number names an agent version, so they pick up the change; chats in progress keep the old settings.
   */
  updateChatAgent: (input: {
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
    /** Unique id of the chat agent to be updated. */
    agent_id: string;
    version?: AgentVersionReference;
  }) => Promise<ChatAgentResponse>;

  /**
   * Update metadata and sensitive data storage settings for an existing chat.
   */
  updateChatMetadata: (input: {
    /** An arbitrary object for storage purpose only. You can put anything here like your internal customer id associated with the chat. Not used for processing. You can later get this field from the chat object. Size limited to 50kB max. */
    metadata?: { [key: string]: unknown };
    /** Data storage setting for this chat. Overrides the agent's default setting. "everything" stores all data, "basic_attributes_only" stores only metadata. Cannot be downgraded from more restrictive to less restrictive settings. */
    data_storage_setting?: "everything" | "basic_attributes_only";
    /** Override dynamic variables represented as key-value pairs of strings. Setting this will override or add the dynamic variables set in the agent during the call. Only need to set the delta where you want to override, no need to set the entire dynamic variables object. Setting this to null will remove any existing override. */
    override_dynamic_variables?: { [key: string]: string | undefined } | null;
    /** Custom attributes for the chat, as key-value pairs. Each attribute must first be defined for your organization in the Retell dashboard (Chat History → Actions → Custom attributes) before it can be set here. The object key must match the id of an existing organization-level custom attribute; keys that do not match a defined attribute are ignored and will not be saved. Values must be a string, number, or boolean. */
    custom_attributes?: { [key: string]: string | number | boolean | undefined };
    /** The chat id of the chat to be updated. */
    chat_id: string;
  }) => Promise<ChatResponse>;

  /**
   * Update an existing shared conversation flow component. Shared components have no versions, so the change applies at once to every flow that uses it, published versions included.
   */
  updateConversationFlowComponent: (input: {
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
    /** ID of the component to update */
    conversation_flow_component_id: string;
  }) => Promise<ConversationFlowComponentResponse>;

  /**
   * Update a conversation flow's nodes, prompts, tools or knowledge bases; this is how to change what a flow agent says. Without `version` it edits the latest version. A published version cannot be edited, so create a new draft with create-agent-version first. A list you send, such as `nodes` or `tools`, replaces the stored list, so to change one node or tool send the full list from get-conversation-flow. Build App tools with get-app-tool-schema first.
   */
  updateConversationFlow: (input: {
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
    /** Global prompt used in every node of the conversation flow. */
    global_prompt?: string | null;
    /** If enabled, the whole conversation flow will be converted as a Single Prompt agent. */
    flex_mode?: boolean | null;
    /** Tools available in the conversation flow. */
    tools?: (NodeTool)[] | null;
    /** Local components embedded within the conversation flow. */
    components?: (CreateConversationFlowComponentRequest)[] | null;
    /** ID of the start node in the conversation flow. */
    start_node_id?: string | null;
    /** Default dynamic variables that can be referenced throughout the conversation flow. */
    default_dynamic_variables?: { [key: string]: string | undefined } | null;
    /** Display position for the begin tag in the frontend. */
    begin_tag_display_position?: { x?: number; y?: number } | null;
    /** Visual annotations displayed on the flow canvas. */
    notes?: (Note)[] | null;
    /** A list of MCP server configurations to use for this conversation flow. */
    mcps?: (Mcp)[] | null;
    /** Whether this conversation flow is used for warm transfer. Can only be set at creation, and is ignored on update. */
    is_transfer_cf?: boolean | null;
    /** Array of nodes in the conversation flow. */
    nodes?: (ConversationFlowNode)[];
    /** Unique id of the conversation flow to be updated. */
    conversation_flow_id: string;
    /** Optional version of the conversation flow to update. Default to latest version. */
    version?: number;
  }) => Promise<ConversationFlowResponse>;

  /**
   * Update settings for a phone number, such as the agents bound to it for inbound and outbound calls and SMS. SIP codec preferences apply only to custom phone numbers.
   */
  updatePhoneNumber: (input: {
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
    /** List of ISO 3166-1 alpha-2 country codes from which inbound calls are allowed. If not set or empty, calls from all countries are allowed. */
    allowed_inbound_country_list?: (string)[] | null;
    /** List of ISO 3166-1 alpha-2 country codes to which outbound calls are allowed. If not set or empty, calls to all countries are allowed. */
    allowed_outbound_country_list?: (string)[] | null;
    codecs?: SipCodecList;
    /** The termination uri to update for the phone number. This is used for outbound calls. */
    termination_uri?: string;
    /** The username used for authentication for the SIP trunk to update for the phone number. */
    auth_username?: string;
    /** The password used for authentication for the SIP trunk to update for the phone number. */
    auth_password?: string;
    /** Outbound transport protocol to update for the phone number. Valid values are "TLS", "TCP" and "UDP". Default is "TCP". For managed Twilio numbers, selecting "TLS" moves this number to a secure trunk for inbound and outbound calls. Selecting "TCP" or "UDP" moves it back to the default trunk. */
    transport?: string | null;
    /** When inbound call concurrency is reached and a slot does not free up after extended ringing, the call will fall back to this number. Can be either a Retell phone number or an external number. Set to null to remove. Cannot be the same as this phone number, and cannot be a number that already has its own fallback configured (prevents nested forwarding). */
    fallback_number?: string | null;
    /** Whether to enable inbound fallback for this phone number. When enabled, inbound calls are transferred to the fallback number. Requires fallback_number to be set. */
    inbound_fallback_enabled?: boolean;
    /** E.164 format of the number (+country code, then number with no space, no special characters), used as the unique identifier for phone number APIs. */
    phone_number: string;
  }) => Promise<PhoneNumberResponse>;

  /**
   * Update a Retell LLM's prompt, tools, knowledge bases or model; this is how to change what an agent says. Without `version` it edits the latest version. A published version cannot be edited, so create a new draft with create-agent-version first. A list you send, such as `general_tools`, replaces the stored list, so to add or change one tool send the full list from get-retell-llm. Build App tools with get-app-tool-schema first.
   */
  updateRetellLlm: (input: {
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
    /** General prompt appended to system prompt no matter what state the agent is in.  - System prompt (with state) = general prompt + state prompt. - System prompt (no state) = general prompt.  */
    general_prompt?: string | null;
    /** Prompt for the voice model when model_config.type is duplex: the agent's persona, speaking style, and when to hand a request to the backend. general_prompt is the backend's prompt, so put procedures, tool rules, and business facts there. At most 15,000 tokens. Required for duplex. Kept when you switch models.  */
    voice_prompt?: string | null;
    /** Name of the starting state. Required if states is not empty. */
    starting_state?: string | null;
    /** Default dynamic variables represented as key-value pairs of strings. These are injected into your Retell LLM prompt and tool description when specific values are not provided in a request. Only applicable for Retell LLM. */
    default_dynamic_variables?: { [key: string]: string | undefined } | null;
    /** A list of MCPs to use for this LLM. */
    mcps?: (Mcp)[] | null;
    /** Whether this Retell LLM is used for warm transfer. Can only be set at creation, and is ignored on update. */
    is_transfer_llm?: boolean | null;
    /** Unique id of the Retell LLM Response Engine to be updated. */
    llm_id: string;
    /** Retell LLM version to update, such as the `version` in an agent's `response_engine`. Defaults to the latest version. */
    version?: number;
  }) => Promise<RetellLlmResponse>;

  /**
   * Create a new outbound phone call. For many calls at once use create-batch-call, for multi-step outreach create-campaign, and for a browser call create-web-call. The call uses the outbound agent bound to `from_number` (see list-phone-numbers), or the voice agent in `override_agent_id`; with neither, the request fails.
   */
  createPhoneCall: (input: {
    /** Optional key to retry the same request for up to one hour without creating another call. Use a new key for each new call. */
    idempotency_key?: string;
    /** The number you own in E.164 format. Must be a number purchased from Retell or imported to Retell. */
    from_number: string;
    /** The number you want to call, in E.164 format. If using a number purchased from Retell, only US numbers are supported as destination. */
    to_number: string;
    /** For this particular call, override the agent used with this agent id. This does not bind the agent to this number, this is for one time override. */
    override_agent_id?: string;
    /** For this particular call, override the agent version used with this version. This does not bind the agent version to this number, this is for one time override. */
    override_agent_version?: AgentVersionReference;
    /** For this particular call, override agent configuration with these settings. This allows you to customize agent behavior for individual calls without modifying the base agent. */
    agent_override?: AgentOverrideRequest;
    /** An arbitrary object for storage purpose only. You can put anything here like your internal customer id associated with the call. Not used for processing. You can later get this field from the call object. */
    metadata?: { [key: string]: unknown };
    /** Add optional dynamic variables in key value pairs of string that injects into your Response Engine prompt and tool description. Only applicable for Response Engine. */
    retell_llm_dynamic_variables?: { [key: string]: string | undefined };
    /** Add optional custom SIP headers to the call. */
    custom_sip_headers?: { [key: string]: string | undefined };
    /** If true, the e.164 validation will be ignored for the from_number. This can be useful when you want to dial to internal pseudo numbers. This only applies when you are using custom telephony and does not apply when you are using Retell Telephony. If omitted, the default value is false. */
    ignore_e164_validation?: boolean;
    /** If true, the call is rejected with a 400 error when the contact for to_number is marked do_not_call. The check is skipped when the organization has opted out of contacts. If omitted, the default value is false. */
    honor_internal_dnc?: boolean;
  }) => Promise<V2PhoneCallResponse>;

  /**
   * Create a new web call and return browser connection details.
   */
  createWebCall: (input: {
    /** Unique id of the voice agent used for the call. A payment agent starts an isolated PCI test call that ends when payment completes. */
    agent_id: string;
    /** The version of the agent to use for the call. */
    agent_version?: AgentVersionReference;
    /** For this particular call, override agent configuration with these settings. This allows you to customize agent behavior for individual calls without modifying the base agent. */
    agent_override?: AgentOverrideRequest;
    /** An arbitrary object for storage purpose only. You can put anything here like your internal customer id associated with the call. Not used for processing. You can later get this field from the call object. */
    metadata?: { [key: string]: unknown };
    /** Add optional dynamic variables in key value pairs of string that injects into your Response Engine prompt and tool description. Only applicable for Response Engine. */
    retell_llm_dynamic_variables?: { [key: string]: string | undefined };
    /** Start the call at this conversation flow node (stage). Must be a valid node id in the agent's conversation flow. Only applicable when the agent uses conversation flow as the response engine. For a payment agent, the node belongs to its own conversation flow. Ignored for retell-llm agents. */
    current_node_id?: string | null;
    /** Start the conversation in this state (stage). Must be a valid state name in the agent's Retell LLM. Only applicable when the agent uses Retell LLM with states. Ignored for conversation-flow agents. */
    current_state?: string | null;
  }) => Promise<V3CreateWebCallResponse>;

  /**
   * Delete a specific call and its associated data, such as transcript and recording. This cannot be undone. A call that has not ended cannot be deleted; end an ongoing call first with stop-call.
   */
  deleteCall: (input: {
    /** The call id to delete. */
    call_id: string;
  }) => Promise<undefined>;

  /**
   * Retrieve details of a specific call
   */
  getCall: (input: {
    /** The call id to retrieve call history for. */
    call_id: string;
  }) => Promise<V2CallResponse>;

  /**
   * Mint a subscribe-only access token for an in-progress call so a client can listen to live audio. The returned token grants join + subscribe on the call's existing audio room; it cannot publish. The call must be in ONGOING status.
   */
  listenLiveCall: (input: {
    /** The call id to listen to. */
    call_id: string;
  }) => Promise<ListenLiveCallResponse>;

  /**
   * Take over an in-progress call from the AI agent. The agent stops responding and the specified live-listen participant is allowed to speak directly to the caller. The call must be in ONGOING status. Calls cannot be taken over while a PCI session is active.
   */
  takeOverLiveCall: (input: {
    /** The id of the live-listen participant to upgrade, obtained when joining via /v2/listen-live-call. */
    participant_id: string;
    /** The call id to take over. */
    call_id: string;
  }) => Promise<{ success: boolean }>;

  /**
   * List calls with unified cursor pagination response.
   */
  listCalls: (input: {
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
  }) => Promise<PaginatedResponseBase & { items: (V3CallResponse)[]; total?: number }>;

  /**
   * List export requests with pagination
   */
  listExportRequests: (input: {
    /** Maximum number of items to return. */
    limit?: number;
    /** Sort order for results. */
    sort_order?: "ascending" | "descending";
    /** Pagination key for fetching the next page. */
    pagination_key?: string;
  }) => Promise<PaginatedResponseBase & { items: ({ export_request_id?: string; channel?: "call" | "chat"; status?: "created" | "processing" | "completed" | "error"; url?: string; created_timestamp?: number; timezone?: string })[] }>;

  /**
   * Register a phone call for custom telephony, where your own telephony system connects the call to Retell; it returns the `call_id` for that connection. To place a call from a number bought or imported in Retell, use create-phone-call instead.
   */
  registerPhoneCall: (input: {
    /** The agent to use for the call. */
    agent_id: string;
    /** The version of the agent to use for the call. */
    agent_version?: AgentVersionReference;
    /** For this particular call, override agent configuration with these settings. This allows you to customize agent behavior for individual calls without modifying the base agent. */
    agent_override?: AgentOverrideRequest;
    /** The number you own in E.164 format. Stored for tracking purpose. */
    from_number?: string;
    /** The number you want to call, in E.164 format. Stored for tracking purpose. */
    to_number?: string;
    /** Direction of the phone call. Stored for tracking purpose. */
    direction?: "inbound" | "outbound";
    /** An arbitrary object for storage purpose only. You can put anything here like your internal customer id associated with the call. Not used for processing. You can later get this field from the call object. */
    metadata?: { [key: string]: unknown };
    /** Add optional dynamic variables in key value pairs of string that injects into your Response Engine prompt and tool description. Only applicable for Response Engine. */
    retell_llm_dynamic_variables?: { [key: string]: string | undefined };
  }) => Promise<V2PhoneCallResponse>;

  /**
   * Update metadata and sensitive data storage settings for an existing call.
   */
  updateCallMetadata: (input: {
    /** An arbitrary object for storage purpose only. You can put anything here like your internal customer id associated with the call. Not used for processing. You can later get this field from the call object. Size limited to 50kB max. */
    metadata?: { [key: string]: unknown };
    /** Data storage setting for this call. Overrides the agent's default setting. "everything" stores all data, "everything_except_pii" excludes PII when possible, "basic_attributes_only" stores only metadata. Cannot be downgraded from more restrictive to less restrictive settings. */
    data_storage_setting?: "everything" | "everything_except_pii" | "basic_attributes_only";
    /** Custom attributes for the call, as key-value pairs. Each attribute must first be defined for your organization in the Retell dashboard (Call History → Actions → Custom attributes) before it can be set here. The object key must match the id of an existing organization-level custom attribute; keys that do not match a defined attribute are ignored and will not be saved. Values must be a string, number, or boolean. */
    custom_attributes?: { [key: string]: string | number | boolean | undefined };
    /** The call id of the call to be updated. */
    call_id: string;
  }) => Promise<V2CallResponse>;

  /**
   * Update an ongoing call at runtime. Supports overriding dynamic variables, metadata, and the data storage setting on the running call, and controlling the live agent (inject context, trigger a response). These overrides take effect immediately on the live call; metadata and data storage setting changes are also persisted to the call record. To update a call that is no longer ongoing, use /v2/update-call/{call_id}.
   */
  updateLiveCall: (input: {
    /** Call fields to override on the running call. Each field is applied to the live call immediately; omitted fields are left unchanged.  */
    fields_to_override?: { override_dynamic_variables?: { [key: string]: string | undefined } | null; metadata?: { [key: string]: unknown }; data_storage_setting?: "everything" | "everything_except_pii" | "basic_attributes_only" };
    /** Live agent control. At least one of `additional_context` or `trigger_response` should be supplied; an empty object is a no-op.  */
    call_control?: { trigger_response?: boolean; additional_context?: string };
    /** The call id of the ongoing call to be updated. */
    call_id: string;
  }) => Promise<{ success: boolean }>;

  /**
   * Stop an ongoing call.
   */
  stopCall: (input: {
    /** The call id of the ongoing call to be stopped. */
    call_id: string;
  }) => Promise<undefined>;

  /**
   * Create a new contact.
   */
  createContact: (input: {
    /** Phone number of the contact. */
    phone_number: string;
    /** First name of the contact. */
    first_name?: string;
    /** Last name of the contact. */
    last_name?: string;
    do_not_call?: boolean;
    /** Contact memory text. */
    contact_memory?: string | null;
    /** Full set of tag IDs for the contact. */
    contact_tag_ids?: (string)[];
    /** Values must match the types defined in CRM config custom fields. Set a value to null to clear it.  */
    custom_fields?: { [key: string]: unknown };
  }) => Promise<Contact>;

  /**
   * Upload a CSV file for a contact import. The file is stored privately and referenced by the returned upload_id in create-contact-import. 
   */
  uploadContactImportFile: (input: {
    file: string;
  }) => Promise<{ upload_id?: string; file_name?: string }>;

  /**
   * Start an incremental contact import from an uploaded CSV: creates new contacts and updates existing ones matched by phone number. Mapped columns overwrite the matched contact's fields; unmapped columns are ignored. Runs asynchronously. 
   */
  createContactImport: (input: {
    /** Id returned by upload-contact-import-file. */
    upload_id: string;
    /** CSV headers mapped to contact fields. field_name is the contact field and external_field_name is the CSV header. Exactly one mapping must target phone_number. Unmapped columns are ignored.  */
    column_mapping: (CrmSyncMapping)[];
    /** Country for parsing phone numbers without a country code. Defaults to US.  */
    default_country?: string;
    /** Tag labels added to every contact in this import. Labels are trimmed and deduplicated. New labels are added to the org's CRM config with generated tag IDs.  */
    contact_tags?: (string)[];
  }) => Promise<JobStatus>;

  /**
   * Retrieve a contact by ID.
   */
  getContact: (input: {
    contact_id: string;
  }) => Promise<Contact>;

  /**
   * Retrieve a contact by phone number. At most one contact exists per phone number in an organization.
   */
  getContactByPhone: (input: {
    /** Phone number of the contact, E.164 preferred. An exact stored match is returned first, including contacts with custom SIP caller IDs. If no exact match exists, other formats are normalized for a fallback lookup. */
    phone_number: string;
  }) => Promise<Contact>;

  /**
   * Update an existing contact.
   */
  updateContact: (input: {
    /** First name of the contact. */
    first_name?: string;
    /** Last name of the contact. */
    last_name?: string;
    do_not_call?: boolean;
    /** Contact memory text. Pass null to clear. */
    contact_memory?: string | null;
    /** Full replacement set of tag IDs for the contact. */
    contact_tag_ids?: (string)[];
    /** Values must match the types defined in CRM config custom fields. Set a value to null to clear it.  */
    custom_fields?: { [key: string]: unknown };
    contact_id: string;
  }) => Promise<Contact>;

  /**
   * Delete a contact. A contact linked to a record in a connected CRM cannot be deleted while two-way sync is active — unlink the CRM app first, otherwise the next sync would recreate it.
   */
  deleteContact: (input: {
    contact_id: string;
  }) => Promise<undefined>;

  /**
   * List contacts, newest created first by default, with the total count of matches alongside the page. Page through results with `pagination_key`; `skip` is available for offset-style paging but is slower on large contact sets and can repeat or miss rows as contacts are added or deleted.
   */
  listContacts: (input: {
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
  }) => Promise<ContactListResponse>;

  /**
   * List a contact's conversations (inbound calls, outbound calls, and chats) merged into a single timeline, most recent first. Results are matched by the contact's phone number. Use the returned `pagination_key` to fetch the next page. 
   */
  listContactConversations: (input: {
    contact_id: string;
    /** Maximum number of items to return. */
    limit?: number;
    /** Pagination key for fetching the next page. */
    pagination_key?: string;
  }) => Promise<ContactConversationListResponse>;

  /**
   * Create an App: the connection to one external system (a CRM, calendar, support desk, and so on), holding its credentials and settings. Providers with caller-managed credentials accept auth_config. Providers using redirect-based OAuth must omit auth_config and be authorized through connect-app. Providers supporting both methods, such as Cal.com, also accept caller-managed API keys. Credentials are stored encrypted and never returned. Up to 20 apps per provider by default, unless a custom limit is configured for the organization.
   */
  createApp: (input: {
    type: AppType;
    provider: AppProvider;
    /** Display name. */
    name?: string;
    /** Per-tenant API base URL. */
    tenant_url?: string;
    /** Sub-account id, for providers that scope requests by a sub-account id on a shared host. */
    tenant_id?: string;
    auth_config?: AuthConfigRequest;
    crm_config?: AppCrmConfig;
  }) => Promise<AppResponse>;

  /**
   * Get an App by id.
   */
  getApp: (input: {
    app_id: string;
  }) => Promise<AppResponse>;

  /**
   * Partially update an App. Omitted fields remain unchanged. Updating auth_config or tenant metadata invalidates the cached provider token immediately. OAuth-only providers reject auth_config and must be reauthorized through connect-app. Providers supporting caller-managed credentials as well, such as Cal.com, continue to accept those credentials.
   */
  updateApp: (input: {
    name?: string;
    /** Per-tenant API base URL. */
    tenant_url?: string;
    /** Sub-account id, for providers that scope requests by a sub-account id on a shared host. */
    tenant_id?: string;
    auth_config?: AuthConfigRequest;
    crm_config?: AppCrmConfig;
    app_id: string;
  }) => Promise<AppResponse>;

  /**
   * Delete an App. Fails when agents, knowledge bases, or alert rules still reference it, unless force_delete is set. If a CRM config is linked to this App, the link is cleared.
   */
  deleteApp: (input: {
    app_id: string;
    /** Delete even when the App is still referenced. */
    force_delete?: boolean;
  }) => Promise<undefined>;

  /**
   * List Apps in the organization (paginated).
   */
  listApps: (input: {
    privacy_scope?: PrivacyScope;
    /** Maximum number of items to return. */
    limit?: number;
    /** Sort order for results. */
    sort_order?: "ascending" | "descending";
    /** Pagination key for fetching the next page. */
    pagination_key?: string;
  }) => Promise<PaginatedResponseBase & { items: (AppResponse)[] }>;

  /**
   * List the agents, knowledge bases, and alert rules referencing an App, most recently configured first by default.
   */
  listAppUsages: (input: {
    app_id: string;
    /** Maximum number of items to return. */
    limit?: number;
    /** Sort order for results. */
    sort_order?: "ascending" | "descending";
    /** Pagination key for fetching the next page. */
    pagination_key?: string;
  }) => Promise<PaginatedResponseBase & { items: (AppUsageResponse)[] }>;

  /**
   * Probe the App's stored credentials by making a minimal authenticated call to the provider. Returns success=true on a successful round-trip, and records the outcome on the App's connection_status either way.
   */
  testAppAuth: (input: {
    app_id: string;
  }) => Promise<{ success: boolean }>;

  /**
   * Start here to give an agent an integration tool (a CRM, calendar, support desk and so on). Lists the static catalog of providers and the tools each offers; a tool's `name` is the `app_tool_template_name` for get-app-tool-schema. Not the organization's connected Apps (list-apps).
   */
  listAppTemplates: (input: {
    privacy_scope?: PrivacyScope;
    /** Maximum number of items to return. */
    limit?: number;
    /** Pagination key for fetching the next page. */
    pagination_key?: string;
  }) => Promise<PaginatedResponseBase & { items: (AppTemplate)[] }>;

  /**
   * Build the `parameters` of an App tool, one round per call, after picking a tool from list-app-templates and an App of its provider from list-apps or create-app. Start with `parameters` empty. Fill each `input_schema` a response returns by giving every required property, and any optional one you want, either `const` (a fixed value or a {{variable}}) or a `description` the agent's LLM uses to infer the value; keep its `required` list and append it to `parameters`. Call again until a response has `complete` true; that response may also include a `response_schema` of the tool's output. Then save the tool with `type` integration_app, a `name`, `app_id`, `provider`, `app_tool_template_name` and these `parameters`, in `general_tools` (update-retell-llm), in a conversation flow's `tools` with a `tool_id` (update-conversation-flow), or in `pre_session_tools` / `post_session_tools` (update-agent or update-chat-agent). Saving replays these rounds and rejects parameters that do not match. Input-schema property descriptions provide the default text for LLM inference, and each property's default_input_mode ("const" or "description") is the input mode to preselect for it. A property may also carry extra_info ({ text?, link? }), guidance on how to fill it, e.g. a docs link on how to find an id. enum_labels maps enum values to display labels; forbid_literal_const allows only description or a {{variable}}.
   */
  getAppToolSchema: (input: {
    /** The app tool template name (the provider's catalog tool name). */
    app_tool_template_name: string;
    /** The filled-in input schemas from earlier rounds, in order; empty on the first call. */
    parameters?: (ToolParameter)[];
    app_id: string;
  }) => Promise<{ complete: boolean; input_schema?: ToolParameter; response_schema?: ToolParameter }>;

  /**
   * Get the organization's CRM configuration: which CRM app is linked, the custom contact fields defined for it, and how post-call analysis data is written back to contacts. Returns an empty configuration when nothing has been set up yet.
   */
  getCrmConfig: () => Promise<CrmConfig>;

  /**
   * Update the organization's CRM configuration. Omitted fields stay as they are; a field that is sent replaces its stored value in full.
   */
  updateCrmConfig: (input: {
    /** ID of the CRM app to link. Pass null to unlink, which stops syncing. Changing it resets the sync cursor, so the next sync re-reads every contact from the new CRM. */
    app_id?: string | null;
    /** Workspace-shared memory rewrite prompt. Pass null to restore the built-in preset. Supports conversation dynamic variables using {{variable_name}}. */
    contact_memory_update_prompt?: string | null;
    /** Replaces the stored list. Names must be snake_case and cannot collide with a built-in contact field or start with `contact`/`external`. Removing a field that an analysis data mapping still targets is rejected — send crm_analysis_data_mappings in the same request to retarget or drop those mappings. */
    custom_fields?: (CrmCustomFieldSchema)[];
    /** Replaces the stored list. */
    crm_analysis_data_mappings?: (CrmAnalysisDataMapping)[];
    /** Replaces the organization's available contact tags. Tag IDs must be unique 32-character hexadecimal strings and labels are trimmed. Omit to leave unchanged, or send null or an empty array to clear the list. Does not change tags already assigned to contacts. */
    contact_tags?: (ContactTag & { id: string })[] | null;
    /** Preferred display order of contact fields, for clients that render contacts as a table. Not used by the API itself. */
    contact_columns_order?: (string)[];
  }) => Promise<CrmConfig>;

  /**
   * Start a contact sync with the linked CRM app immediately, instead of waiting for the scheduled sync. One sync runs per organization at a time: starting another while one is in flight is rejected. Poll get-sync-job-status for progress.
   */
  runSyncJob: () => Promise<JobStatus>;

  /**
   * Get the status of the organization's contact sync, whether it was started manually or by the schedule. Returns status `idle` when no sync is running.
   */
  getSyncJobStatus: () => Promise<JobStatus>;

  /**
   * Trigger a backfill job that re-applies analysis data mappings to contacts using historical call and SMS chat data. Only one backfill job can run per organization at a time. Select contact_memory to rewrite memory from matching ended phone calls and SMS chats in chronological order, one conversation at a time, with no conversation-count cap. Backfill starts with the contact's existing memory. Each rewrite builds on the previous result, and the final successful result is saved once per contact. When mapped analysis fields and contact_memory are selected together, they are saved together in one contact update. Memory rewrites use the currently stored contact fields.
   */
  backfillContactAnalysisData: (input: {
    /** Optional filter to scope which conversations are processed. Supports agent and start_timestamp from the standard call filter. The same filter applies to phone calls and SMS chats for both analysis data mappings and contact_memory. */
    backfill_call_filter?: { agent?: (AgentFilter)[]; start_timestamp?: NumberFilter | RangeFilter };
    /** Contact fields to recompute. Each one must still exist as a contact field and have an analysis data mapping configured, except for the built-in contact_memory attribute, which requires no mapping and supports requests on its own or alongside mapped fields. Memory backfill skips conversations without retained transcripts. */
    backfill_attributes: (string)[];
  }) => Promise<JobStatus>;

  /**
   * Get the status of the contact analysis data backfill job.
   */
  getBackfillContactJobStatus: () => Promise<JobStatus>;

  /**
   * Get the contact schema of the connected CRM: the fields available on its contact object, which are the values that sync mappings can reference.
   */
  getCrmSchema: (input: {
    /** ID of the CRM app to read the schema from. Defaults to the app linked in the organization's CRM configuration. Naming a different app additionally requires the App.Read scope. */
    app_id?: string;
  }) => Promise<{ provider: string; fields: (CrmCustomFieldSchema)[] }>;
};

export * from "./schemas.js";
