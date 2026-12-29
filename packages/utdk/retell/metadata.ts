import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "addKnowledgeBaseSources": {
    "accessPath": [
      "addKnowledgeBaseSources"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "knowledge_base_texts",
      "knowledge_base_files",
      "knowledge_base_urls"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/add-knowledge-base-sources/{knowledge_base_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "knowledge_base_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add sources to a knowledge base",
    "parameterDescriptions": {
      "knowledge_base_id": "The knowledge base id to add sources to."
    }
  },
  "createAgent": {
    "accessPath": [
      "createAgent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "response_engine",
      "agent_name",
      "version_description",
      "version_title",
      "voice_id",
      "voice_model",
      "fallback_voice_ids",
      "voice_temperature",
      "voice_speed",
      "enable_dynamic_voice_speed",
      "enable_dynamic_responsiveness",
      "volume",
      "enable_expressive_mode",
      "expressive_emotion_tags",
      "expressive_mode_prompt",
      "responsiveness",
      "interruption_sensitivity",
      "enable_backchannel",
      "backchannel_frequency",
      "backchannel_words",
      "reminder_trigger_ms",
      "reminder_max_count",
      "ambient_sound",
      "custom_ambient_sound_asset_id",
      "ambient_sound_volume",
      "language",
      "webhook_url",
      "webhook_events",
      "webhook_timeout_ms",
      "boosted_keywords",
      "contact_memory_config",
      "data_storage_setting",
      "data_storage_retention_days",
      "opt_in_signed_url",
      "signed_url_expiration_ms",
      "pronunciation_dictionary",
      "enable_dnc_detection",
      "end_call_after_silence_ms",
      "max_call_duration_ms",
      "voicemail_option",
      "ivr_option",
      "call_screening_option",
      "post_call_analysis_data",
      "post_call_analysis_model",
      "begin_message_delay_ms",
      "ring_duration_ms",
      "stt_mode",
      "custom_stt_config",
      "vocab_specialization",
      "allow_user_dtmf",
      "allow_dtmf_interruption",
      "user_dtmf_options",
      "denoising_mode",
      "denoising_enhancement_level",
      "pii_config",
      "guardrail_config",
      "handbook_config",
      "enable_colloquial_model",
      "timezone",
      "pre_session_tools",
      "post_session_tools",
      "is_transfer_agent"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/create-agent",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a voice agent, for phone and web calls; for chat or SMS use create-chat-agent. Create its response engine first, usually a Retell LLM (create-retell-llm) or conversation flow (create-conversation-flow), and pass its id in `response_engine`. The prompt and the tools used during the conversation live on the response engine; the voice (`voice_id`) and call settings live on the agent."
  },
  "createBatchCall": {
    "accessPath": [
      "createBatchCall"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "trigger_timestamp",
      "from_number",
      "reserved_concurrency",
      "tasks",
      "call_time_window"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/create-batch-call",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a batch call, placing one outbound call per task from one number, now or at `trigger_timestamp`. For a single call use create-phone-call; for retries, SMS steps or follow-ups by outcome use create-campaign. `from_number` must have an outbound agent bound; a task's `override_agent_id` replaces it for that call."
  },
  "createBatchTest": {
    "accessPath": [
      "createBatchTest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "test_case_definition_ids",
      "response_engine"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/create-batch-test",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a batch test that runs test case definitions from create-test-case-definition against a Retell LLM or conversation flow version that an agent uses, as in that agent's `response_engine`. Poll get-batch-test for its status and read each run with list-test-runs."
  },
  "createCampaign": {
    "accessPath": [
      "createCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/create-campaign",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an outbound campaign that calls or texts contacts through a sequence of steps. Without schedule_type it is only a draft and places no calls until launch-campaign launches it. For a one-off list of calls use create-batch-call. The campaign uses the sequence the request carries, or the default sequence when it carries none. With schedule_type it is created launching, as launch-campaign would leave it, and becomes running or scheduled once its contacts have enrolled asynchronously; the request then needs everything a launch needs, such as contact_source, a sequence whose every node has an outbound_agent (the default sequence has none), and number_config's number_pool and number_rotation_mode, and fails with 422 when the campaign is not ready to launch."
  },
  "duplicateCampaign": {
    "accessPath": [
      "duplicateCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "mode"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/duplicate-campaign/{campaign_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaign_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Copy a campaign's settings into a new draft named \"Duplicated from <source name>\". Everything runtime - status, schedule, stats and enrolled contacts - starts over, which is what makes duplicating the way to re-run a stopped or completed campaign. The copy of a campaign launched from a CSV enrolls the same contacts without the CSV's per-row variables and metadata, which are not stored on the contact.",
    "parameterDescriptions": {
      "campaign_id": "Unique id of the campaign to duplicate."
    }
  },
  "getCampaign": {
    "accessPath": [
      "getCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/get-campaign/{campaign_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaign_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve details of a campaign",
    "parameterDescriptions": {
      "campaign_id": "Unique id of the campaign to retrieve."
    }
  },
  "getCampaignContact": {
    "accessPath": [
      "getCampaignContact"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/get-campaign-contact/{campaign_id}/{campaign_contact_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaign_id",
      "campaign_contact_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve one contact's state within a campaign.",
    "parameterDescriptions": {
      "campaign_contact_id": "Unique id of the contact's enrollment in the campaign, the `campaign_contact_id` returned by list-campaign-contacts."
    }
  },
  "listCampaignContacts": {
    "accessPath": [
      "listCampaignContacts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "limit",
      "sort_order",
      "pagination_key",
      "filter_criteria"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/list-campaign-contacts/{campaign_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaign_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List a campaign's enrolled contacts and where each is in its sequence, with filters and pagination. Use get-campaign-contact for one contact."
  },
  "stopCampaignContact": {
    "accessPath": [
      "stopCampaignContact"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/stop-campaign-contact/{campaign_id}/{campaign_contact_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaign_id",
      "campaign_contact_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Stop one contact's run through a campaign. Terminal for the contact - no further attempt is scheduled, and a call or chat already in flight finishes without advancing it. Applies to a contact pending validation, enrolled, or in progress; a contact on any other terminal stage returns 409.",
    "parameterDescriptions": {
      "campaign_contact_id": "Unique id of the contact's enrollment in the campaign, the `campaign_contact_id` returned by list-campaign-contacts."
    }
  },
  "launchCampaign": {
    "accessPath": [
      "launchCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/launch-campaign/{campaign_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaign_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Launch a campaign, either immediately or at a future time. This is the only way out of draft. Returns 422 if the draft is not ready. The campaign becomes launching while enrollment runs asynchronously, then running or scheduled. While launching it can be stopped, which ends enrollment, but not edited, paused or deleted. Poll get-campaign until the status moves on.",
    "parameterDescriptions": {
      "campaign_id": "Unique id of the campaign to launch."
    }
  },
  "validateCampaign": {
    "accessPath": [
      "validateCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/validate-campaign/{campaign_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaign_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Check whether a draft campaign is ready to launch, without launching it. Runs the same checks as launch-campaign and returns every problem it would reject with. The campaign is not changed.",
    "parameterDescriptions": {
      "campaign_id": "Unique id of the campaign to validate."
    }
  },
  "purchaseCampaignNumbers": {
    "accessPath": [
      "purchaseCampaignNumbers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "number_provider"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/purchase-campaign-numbers/{campaign_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaign_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Buys the numbers in number_auto_fill_config from number_provider and adds them to number_pool. Best effort, with no fallback to another provider. An entry the provider does not sell is skipped; Telnyx sells only US numbers and no toll-free numbers.",
    "parameterDescriptions": {
      "campaign_id": "Unique id of the campaign."
    }
  },
  "uploadAndLaunchCampaign": {
    "accessPath": [
      "uploadAndLaunchCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "file",
      "campaign"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/upload-and-launch-campaign",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "bodyEncodings": {
      "campaign": {
        "contentType": "application/json"
      }
    },
    "description": "Create a one_time campaign from a CSV and launch it in one request, the way a batch call takes a CSV. Returns the campaign launching. The launch job then imports the CSV, creating or updating contacts, enrolls them, and moves the campaign to running or scheduled. A row whose phone number is not a valid number fails; set default_country for numbers without a country code. Use get-campaign to check the campaign's status.\nMapped columns update the contact. A `metadata` column holds a JSON object set as metadata on the contact's calls and chats. Every other unmapped column becomes a dynamic variable on them, taking precedence over contact fields. Rows with the same phone number become one campaign contact, the last row winning. Files over 50,000 rows or 50 MB are rejected, as are the batch call columns custom_sip_headers, override_agent_id, override_agent_version and ignore_e164_validation.\n"
  },
  "pauseCampaign": {
    "accessPath": [
      "pauseCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/pause-campaign/{campaign_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaign_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Pause a campaign. No new dials are placed and in-flight calls finish naturally. Pausing a scheduled campaign freezes its armed launch until it is resumed. A launching campaign cannot be paused; stop it, or wait for its launch to end.",
    "parameterDescriptions": {
      "campaign_id": "Unique id of the campaign."
    }
  },
  "resumeCampaign": {
    "accessPath": [
      "resumeCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/resume-campaign/{campaign_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaign_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Resume a paused campaign. The target is derived from the schedule it already carries - still in the future means it goes back to waiting, already past means the overdue launch fires now.",
    "parameterDescriptions": {
      "campaign_id": "Unique id of the campaign."
    }
  },
  "stopCampaign": {
    "accessPath": [
      "stopCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/stop-campaign/{campaign_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaign_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Stop a campaign, including one still launching, whose enrollment then ends. Terminal - no new dials, in-flight calls finish naturally, and re-running means duplicating the campaign.",
    "parameterDescriptions": {
      "campaign_id": "Unique id of the campaign."
    }
  },
  "listCampaigns": {
    "accessPath": [
      "listCampaigns"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "limit",
      "sort_order",
      "pagination_key",
      "filter_criteria",
      "search_query"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/list-campaign",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List campaigns in the organization, most recently modified first."
  },
  "updateCampaign": {
    "accessPath": [
      "updateCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "draft_step",
      "number_config",
      "campaign_contact_validation_config",
      "contact_source",
      "sequence"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/update-campaign/{campaign_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaign_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Edit a campaign's configuration. Never changes status - use launch-campaign, pause-campaign, resume-campaign or stop-campaign for that. A draft is fully editable; a launching campaign returns 409 until its launch finishes; once launched only name and number_config's number_pool, number_auto_fill_config, max_concurrency and max_cps_by_provider remain editable; a stopped or completed campaign accepts only name.",
    "parameterDescriptions": {
      "campaign_id": "Unique id of the campaign to update."
    }
  },
  "deleteCampaign": {
    "accessPath": [
      "deleteCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/delete-campaign/{campaign_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaign_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a campaign. A campaign that is currently launching, scheduled, running or paused must be stopped first; deleting it directly returns 409.",
    "parameterDescriptions": {
      "campaign_id": "Unique id of the campaign to delete."
    }
  },
  "createTestCaseDefinition": {
    "accessPath": [
      "createTestCaseDefinition"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/create-test-case-definition",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a test case definition, a simulated conversation (a user prompt to play and metrics to evaluate) for a Retell LLM or conversation flow that an agent uses. Run definitions with create-batch-test."
  },
  "deleteTestCaseDefinition": {
    "accessPath": [
      "deleteTestCaseDefinition"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/delete-test-case-definition/{test_case_definition_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "test_case_definition_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a test case definition",
    "parameterDescriptions": {
      "test_case_definition_id": "ID of the test case definition to delete"
    }
  },
  "getTestCaseDefinition": {
    "accessPath": [
      "getTestCaseDefinition"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/get-test-case-definition/{test_case_definition_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "test_case_definition_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a test case definition by ID",
    "parameterDescriptions": {
      "test_case_definition_id": "ID of the test case definition to retrieve"
    }
  },
  "listTestCaseDefinitions": {
    "accessPath": [
      "listTestCaseDefinitions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/list-test-case-definitions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "type",
      "llm_id",
      "conversation_flow_id",
      "limit",
      "pagination_key"
    ],
    "description": "List test case definitions with pagination",
    "parameterDescriptions": {
      "type": "Type of response engine",
      "llm_id": "LLM ID (required when type is retell-llm)",
      "conversation_flow_id": "Conversation flow ID (required when type is conversation-flow)",
      "limit": "Maximum number of items to return.",
      "pagination_key": "Pagination key for fetching the next page."
    }
  },
  "updateTestCaseDefinition": {
    "accessPath": [
      "updateTestCaseDefinition"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "response_engine",
      "user_prompt",
      "metrics",
      "dynamic_variables",
      "tool_mocks",
      "llm_model"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/update-test-case-definition/{test_case_definition_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "test_case_definition_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a test case definition",
    "parameterDescriptions": {
      "test_case_definition_id": "ID of the test case definition to update"
    }
  },
  "getBatchTest": {
    "accessPath": [
      "getBatchTest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/get-batch-test/{test_case_batch_job_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "test_case_batch_job_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a batch test job by ID",
    "parameterDescriptions": {
      "test_case_batch_job_id": "ID of the batch test job to retrieve"
    }
  },
  "listBatchTests": {
    "accessPath": [
      "listBatchTests"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/list-batch-tests",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "type",
      "llm_id",
      "conversation_flow_id",
      "version",
      "limit",
      "pagination_key"
    ],
    "description": "List batch test jobs with pagination",
    "parameterDescriptions": {
      "type": "Type of response engine",
      "llm_id": "LLM ID (required when type is retell-llm)",
      "conversation_flow_id": "Conversation flow ID (required when type is conversation-flow)",
      "version": "Version of the response engine (defaults to latest)",
      "limit": "Maximum number of items to return.",
      "pagination_key": "Pagination key for fetching the next page."
    }
  },
  "getTestRun": {
    "accessPath": [
      "getTestRun"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/get-test-run/{test_case_job_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "test_case_job_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a test case job (test run) by ID",
    "parameterDescriptions": {
      "test_case_job_id": "ID of the test case job to retrieve, the `test_case_job_id` returned by list-test-runs."
    }
  },
  "listTestRuns": {
    "accessPath": [
      "listTestRuns"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/list-test-runs/{test_case_batch_job_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "test_case_batch_job_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "pagination_key"
    ],
    "description": "List test case jobs (test runs) for a batch test job with pagination",
    "parameterDescriptions": {
      "test_case_batch_job_id": "ID of the batch test job",
      "limit": "Maximum number of items to return.",
      "pagination_key": "Pagination key for fetching the next page."
    }
  },
  "createChatAgent": {
    "accessPath": [
      "createChatAgent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/create-chat-agent",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a chat agent, for create-chat and create-sms-chat; for phone or web calls use create-agent. Create its response engine first, usually a Retell LLM (create-retell-llm) or conversation flow (create-conversation-flow), and pass its id in `response_engine`. The prompt and the tools used during the conversation live on the response engine."
  },
  "agentPlaygroundCompletion": {
    "accessPath": [
      "agentPlaygroundCompletion"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "messages",
      "dynamic_variables",
      "tool_mocks",
      "current_state",
      "current_node_id",
      "component_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/agent-playground-completion/{agent_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "agent_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "version"
    ],
    "description": "Test an agent's next reply to a conversation you supply, without starting a chat or call. Send the full conversation history (same shape as chat completion messages) and receive only the newly generated messages. Nothing is persisted server-side — the caller manages conversation state. For a real chat session use create-chat. Payment agents only support audio testing and cannot use this endpoint.",
    "parameterDescriptions": {
      "agent_id": "Unique id of the agent.",
      "version": "Agent version to use. Defaults to latest."
    }
  },
  "createChatCompletion": {
    "accessPath": [
      "createChatCompletion"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "chat_id",
      "content",
      "idempotency_key"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/create-chat-completion",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Send a user message to an ongoing chat started by create-chat and get the agent's reply. Fails once the chat has ended. To test an agent without a chat, use agent-playground-completion."
  },
  "createChat": {
    "accessPath": [
      "createChat"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "agent_id",
      "agent_version",
      "agent_override",
      "metadata",
      "retell_llm_dynamic_variables"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/create-chat",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a chat session with a chat agent, for a text chat in your own app. Send each user message with create-chat-completion, which returns the agent's reply, and end the chat with end-chat. For SMS use create-sms-chat."
  },
  "createConversationFlowComponent": {
    "accessPath": [
      "createConversationFlowComponent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/create-conversation-flow-component",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new shared conversation flow component"
  },
  "createConversationFlow": {
    "accessPath": [
      "createConversationFlow"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/create-conversation-flow",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a conversation flow, the node-based response engine that holds an agent's nodes, prompts and tools. Create it before the agent, then pass the returned `conversation_flow_id` in the `response_engine` of create-agent or create-chat-agent. For a single prompt use create-retell-llm instead."
  },
  "createAsset": {
    "accessPath": [
      "createAsset"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "file",
      "idempotency_key"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/create-asset",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Upload an image or audio asset. Audio is normalized to headerless mono PCM16 at 24 kHz and can be referenced by `custom_ambient_sound_asset_id` on agents or `custom_on_hold_music_asset_id` on transfer options. Accepted audio formats are MP3, WAV, WebM, OGG, M4A, AAC, and FLAC. The maximum upload size is 10 MB and audio duration is limited to 210 seconds."
  },
  "createKnowledgeBase": {
    "accessPath": [
      "createKnowledgeBase"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "knowledge_base_name",
      "knowledge_base_texts",
      "knowledge_base_files",
      "knowledge_base_urls",
      "enable_auto_refresh",
      "max_chunk_size",
      "min_chunk_size"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/create-knowledge-base",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new knowledge base from files, URLs or text. Indexing runs in the background; poll get-knowledge-base until its `status` is `complete` (or `error`). To let an agent use it, add the returned `knowledge_base_id` to `knowledge_base_ids` on its Retell LLM (update-retell-llm) or conversation flow (update-conversation-flow)."
  },
  "createPhoneNumber": {
    "accessPath": [
      "createPhoneNumber"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "inbound_agents",
      "outbound_agents",
      "area_code",
      "nickname",
      "inbound_webhook_url",
      "allowed_inbound_country_list",
      "allowed_outbound_country_list",
      "number_provider",
      "country_code",
      "toll_free",
      "phone_number",
      "transport",
      "fallback_number"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/create-phone-number",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Buy a new phone number from Retell and bind agents to it. To use a number from your own carrier or SIP trunk, use import-phone-number instead."
  },
  "createRetellLLM": {
    "accessPath": [
      "createRetellLlm"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "general_tools",
      "model_config",
      "knowledge_base_ids",
      "as_needed_knowledge_base_ids",
      "kb_config",
      "as_needed_kb_config",
      "start_speaker",
      "begin_after_user_silence_ms",
      "begin_message",
      "allow_begin_message_interruption",
      "general_prompt",
      "voice_prompt",
      "starting_state",
      "default_dynamic_variables",
      "mcps",
      "is_transfer_llm"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/create-retell-llm",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a Retell LLM, the single-prompt response engine that holds an agent's prompt, first message and tools. Create it before the agent, then pass the returned `llm_id` in the `response_engine` of create-agent or create-chat-agent. For a node-based flow use create-conversation-flow instead."
  },
  "createSmsChat": {
    "accessPath": [
      "createSmsChat"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "from_number",
      "to_number",
      "override_agent_id",
      "override_agent_version",
      "metadata",
      "retell_llm_dynamic_variables",
      "honor_internal_dnc"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/create-sms-chat",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Start an outbound SMS chat conversation with a phone number. The agent is `override_agent_id`, or else the `from_number`'s outbound SMS agent, and must be a chat agent (create-chat-agent); with neither, the request fails. The initial SMS message will be automatically generated and sent based on the agent's configuration."
  },
  "deleteAgent": {
    "accessPath": [
      "deleteAgent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/delete-agent/{agent_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "agent_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an existing agent",
    "parameterDescriptions": {
      "agent_id": "Unique id of the agent to be deleted. Deletes all versions of the agent."
    }
  },
  "deleteChat": {
    "accessPath": [
      "deleteChat"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/delete-chat/{chat_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "chat_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an existing chat and its messages. An ongoing chat cannot be deleted; end it first with end-chat.",
    "parameterDescriptions": {
      "chat_id": "Unique id of the chat to be deleted."
    }
  },
  "deleteChatAgent": {
    "accessPath": [
      "deleteChatAgent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/delete-chat-agent/{agent_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "agent_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an existing chat agent",
    "parameterDescriptions": {
      "agent_id": "Unique id of the chat agent to be deleted. Deletes all versions of the chat agent."
    }
  },
  "deleteConversationFlowComponent": {
    "accessPath": [
      "deleteConversationFlowComponent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/delete-conversation-flow-component/{conversation_flow_component_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "conversation_flow_component_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a shared conversation flow component. When deleting a shared component, creates local copies for all linked conversation flows.",
    "parameterDescriptions": {
      "conversation_flow_component_id": "ID of the component to delete"
    }
  },
  "deleteConversationFlow": {
    "accessPath": [
      "deleteConversationFlow"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/delete-conversation-flow/{conversation_flow_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "conversation_flow_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "force_delete"
    ],
    "description": "Delete a conversation flow and all its versions",
    "parameterDescriptions": {
      "conversation_flow_id": "Unique id of the conversation flow to be deleted.",
      "force_delete": "By default the deletion is rejected with a 400 if any agent still uses this conversation flow as its response engine. Set to true to delete it anyway, which leaves those agents pointing at a conversation flow that no longer exists."
    }
  },
  "deleteKnowledgeBaseSource": {
    "accessPath": [
      "deleteKnowledgeBaseSource"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/delete-knowledge-base-source/{knowledge_base_id}/source/{source_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "knowledge_base_id",
      "source_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an existing source from knowledge base",
    "parameterDescriptions": {
      "knowledge_base_id": "The knowledge base id to delete source from.",
      "source_id": "The source id to delete, from the knowledge base's `knowledge_base_sources` in get-knowledge-base."
    }
  },
  "deleteKnowledgeBase": {
    "accessPath": [
      "deleteKnowledgeBase"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/delete-knowledge-base/{knowledge_base_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "knowledge_base_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an existing knowledge base",
    "parameterDescriptions": {
      "knowledge_base_id": "The knowledge base id to delete."
    }
  },
  "deletePhoneNumber": {
    "accessPath": [
      "deletePhoneNumber"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/delete-phone-number/{phone_number}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "phone_number"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an existing phone number. A number bought from Retell is released back to its carrier, and you may not be able to buy it again.",
    "parameterDescriptions": {
      "phone_number": "E.164 format of the number (+country code, then number with no space, no special characters), used as the unique identifier for phone number APIs."
    }
  },
  "deleteRetellLLM": {
    "accessPath": [
      "deleteRetellLlm"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/delete-retell-llm/{llm_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "llm_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "force_delete"
    ],
    "description": "Delete an existing Retell LLM Response Engine",
    "parameterDescriptions": {
      "llm_id": "Unique id of the Retell LLM Response Engine to be deleted. Deletes all versions of the Retell LLM Response Engine.",
      "force_delete": "By default the deletion is rejected with a 400 if any agent still uses this Retell LLM as its response engine. Set to true to delete it anyway, which leaves those agents pointing at a Retell LLM that no longer exists."
    }
  },
  "endChat": {
    "accessPath": [
      "endChat"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/end-chat/{chat_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "chat_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "End an ongoing chat",
    "parameterDescriptions": {
      "chat_id": "Unique id of the chat to be ended"
    }
  },
  "listAgentVersions": {
    "accessPath": [
      "listAgentVersions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/list-agent-versions/{agent_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "agent_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "sort_order",
      "pagination_key"
    ],
    "description": "List stored versions of a voice or chat agent with pagination.",
    "parameterDescriptions": {
      "agent_id": "Unique ID of the agent whose versions are being listed.",
      "limit": "Maximum number of items to return.",
      "sort_order": "Sort order for results.",
      "pagination_key": "Pagination key for fetching the next page."
    }
  },
  "getAgent": {
    "accessPath": [
      "getAgent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/get-agent/{agent_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "agent_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "version"
    ],
    "description": "Retrieve details of a voice agent; for chat agents use get-chat-agent. Its prompt and the tools used during the conversation are on the Retell LLM or conversation flow named in `response_engine`; read them with get-retell-llm or get-conversation-flow, passing `response_engine.version`.",
    "parameterDescriptions": {
      "agent_id": "Unique id of the agent to be retrieved.",
      "version": "Agent version to retrieve. Accepts a version number from list-agent-versions, `latest`, `latest_published` or a version tag. Defaults to the latest version."
    }
  },
  "getHandbookPresets": {
    "accessPath": [
      "getHandbookPresets"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/get-handbook-presets",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve all Retell-provided handbook prompts."
  },
  "getChatAgent": {
    "accessPath": [
      "getChatAgent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/get-chat-agent/{agent_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "agent_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "version"
    ],
    "description": "Retrieve details of a chat agent; for voice agents use get-agent. Its prompt and the tools used during the conversation are on the Retell LLM or conversation flow named in `response_engine`; read them with get-retell-llm or get-conversation-flow, passing `response_engine.version`.",
    "parameterDescriptions": {
      "agent_id": "Unique id of the chat agent to be retrieved.",
      "version": "Chat agent version to retrieve. Accepts a version number from list-agent-versions, `latest`, `latest_published` or a version tag. Defaults to the latest version."
    }
  },
  "recordChatMessage": {
    "accessPath": [
      "recordChatMessage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/record-chat-message/{chat_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "chat_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Record a user or human transfer-target message in an ongoing escalated chat. SMS chats accept only transfer_target and send SMS before recording. API chats only record; delivery is the customer's responsibility. Idempotency keys are scoped to the chat. A key is remembered for 24 hours after its message is recorded. Concurrent requests for the same chat wait for one another. Reusing a key after success returns 200 with the original message_id and created_timestamp, without sending again. No duplicate-key error is raised. A request that fails before its message is recorded can be retried with the same key. Each execution makes one SMS send attempt. If delivery is uncertain or processing fails after sending, a retried request can send the SMS again and cause duplicates."
  },
  "getChat": {
    "accessPath": [
      "getChat"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/get-chat/{chat_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "chat_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve details of a specific chat",
    "parameterDescriptions": {
      "chat_id": "Unique id of the chat to be retrieved"
    }
  },
  "getConcurrency": {
    "accessPath": [
      "getConcurrency"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/get-concurrency",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get the current concurrency and concurrency limit of the org"
  },
  "getApiKeyInfo": {
    "accessPath": [
      "getApiKeyInfo"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/get-api-key-info",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get info about the API key used to authenticate, and the org that owns it."
  },
  "getConversationFlowComponent": {
    "accessPath": [
      "getConversationFlowComponent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/get-conversation-flow-component/{conversation_flow_component_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "conversation_flow_component_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a shared conversation flow component",
    "parameterDescriptions": {
      "conversation_flow_component_id": "ID of the component to retrieve"
    }
  },
  "getConversationFlow": {
    "accessPath": [
      "getConversationFlow"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/get-conversation-flow/{conversation_flow_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "conversation_flow_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "version"
    ],
    "description": "Retrieve details of a specific Conversation Flow",
    "parameterDescriptions": {
      "conversation_flow_id": "Unique id of the conversation flow to be retrieved.",
      "version": "Optional version of the conversation flow to retrieve. Defaults to the latest version."
    }
  },
  "getKnowledgeBase": {
    "accessPath": [
      "getKnowledgeBase"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/get-knowledge-base/{knowledge_base_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "knowledge_base_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve details of a specific knowledge base",
    "parameterDescriptions": {
      "knowledge_base_id": "The knowledge base id to retrieve."
    }
  },
  "getMCPTools": {
    "accessPath": [
      "getMcpTools"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/get-mcp-tools/{agent_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "agent_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "version",
      "mcp_id",
      "component_id"
    ],
    "description": "List the tools exposed by an MCP server in the `mcps` of the agent's Retell LLM or conversation flow. Use it to find tool names when adding MCP tools.",
    "parameterDescriptions": {
      "agent_id": "Unique id of the agent to get MCP tools for.",
      "version": "Optional version of the agent to use for this request. Default to latest version.",
      "mcp_id": "The ID of the MCP server to get tools from.",
      "component_id": "The ID of the component if the MCP server is configured under a component."
    }
  },
  "getPhoneNumber": {
    "accessPath": [
      "getPhoneNumber"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/get-phone-number/{phone_number}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "phone_number"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve details of a specific phone number",
    "parameterDescriptions": {
      "phone_number": "E.164 format of the number (+country code, then number with no space, no special characters), used as the unique identifier for phone number APIs."
    }
  },
  "getRetellLLM": {
    "accessPath": [
      "getRetellLlm"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/get-retell-llm/{llm_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "llm_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "version"
    ],
    "description": "Retrieve details of a specific Retell LLM Response Engine",
    "parameterDescriptions": {
      "llm_id": "Unique id of the Retell LLM Response Engine to be retrieved.",
      "version": "Retell LLM version to retrieve, such as the `version` in an agent's `response_engine`. Defaults to the latest version."
    }
  },
  "getVoice": {
    "accessPath": [
      "getVoice"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/get-voice/{voice_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "voice_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve details of a specific voice",
    "parameterDescriptions": {
      "voice_id": "Unique id for the voice."
    }
  },
  "cloneVoice": {
    "accessPath": [
      "cloneVoice"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "files",
      "consent_recording",
      "voice_name",
      "voice_provider",
      "gender",
      "accent",
      "age"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/clone-voice",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Clone a voice from audio files"
  },
  "addCommunityVoice": {
    "accessPath": [
      "addCommunityVoice"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "voice_provider",
      "provider_voice_id",
      "voice_name",
      "public_user_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/add-community-voice",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add a voice found with search-community-voice to your voice library, passing the same `voice_provider` and the result's `provider_voice_id` (plus `public_user_id` for ElevenLabs). Returns the `voice_id` to set on an agent."
  },
  "searchCommunityVoice": {
    "accessPath": [
      "searchCommunityVoice"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "voice_provider",
      "search_query"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/search-community-voice",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Search for community voices from voice providers"
  },
  "importPhoneNumber": {
    "accessPath": [
      "importPhoneNumber"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "phone_number",
      "ignore_e164_validation",
      "codecs",
      "termination_uri",
      "sip_trunk_auth_username",
      "sip_trunk_auth_password",
      "inbound_agents",
      "outbound_agents",
      "nickname",
      "inbound_webhook_url",
      "allowed_inbound_country_list",
      "allowed_outbound_country_list",
      "transport"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/import-phone-number",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Import a phone number you own from custom telephony (SIP trunk) and bind agents to it. To buy a number from Retell, use create-phone-number instead."
  },
  "listAgents": {
    "accessPath": [
      "listAgents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "filter_criteria"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/list-agents",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "sort_order",
      "pagination_key"
    ],
    "description": "List unique agents with pagination.",
    "parameterDescriptions": {
      "limit": "Maximum number of items to return.",
      "sort_order": "Sort order for results.",
      "pagination_key": "Pagination key for fetching the next page."
    }
  },
  "listChats": {
    "accessPath": [
      "listChats"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "filter_criteria",
      "sort_order",
      "limit",
      "skip",
      "pagination_key",
      "include_total"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/list-chats",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List chats with unified cursor pagination response."
  },
  "listConversationFlowComponents": {
    "accessPath": [
      "listConversationFlowComponents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/list-conversation-flow-components",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "sort_order",
      "pagination_key"
    ],
    "description": "List shared conversation flow components with pagination",
    "parameterDescriptions": {
      "limit": "Maximum number of items to return.",
      "sort_order": "Sort order for results.",
      "pagination_key": "Pagination key for fetching the next page."
    }
  },
  "listConversationFlows": {
    "accessPath": [
      "listConversationFlows"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/list-conversation-flows",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "sort_order",
      "pagination_key"
    ],
    "description": "List conversation flows with pagination",
    "parameterDescriptions": {
      "limit": "Maximum number of items to return.",
      "sort_order": "Sort order for results.",
      "pagination_key": "Pagination key for fetching the next page."
    }
  },
  "listKnowledgeBases": {
    "accessPath": [
      "listKnowledgeBases"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/list-knowledge-bases",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List all knowledge bases"
  },
  "listPhoneNumbers": {
    "accessPath": [
      "listPhoneNumbers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/list-phone-numbers",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "sort_order",
      "pagination_key"
    ],
    "description": "List phone numbers with pagination",
    "parameterDescriptions": {
      "limit": "Maximum number of items to return.",
      "sort_order": "Sort order for results.",
      "pagination_key": "Pagination key for fetching the next page."
    }
  },
  "searchPhoneNumbers": {
    "accessPath": [
      "searchPhoneNumbers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "filter_criteria"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/list-phone-numbers",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "sort_order",
      "pagination_key"
    ],
    "description": "List phone numbers with filters and pagination.",
    "parameterDescriptions": {
      "limit": "Maximum number of items to return.",
      "sort_order": "Sort order for results.",
      "pagination_key": "Pagination key for fetching the next page."
    }
  },
  "listRetellLLM": {
    "accessPath": [
      "listRetellLlm"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/list-retell-llms",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "sort_order",
      "pagination_key"
    ],
    "description": "List Retell LLM Response Engines with pagination",
    "parameterDescriptions": {
      "limit": "Maximum number of items to return.",
      "sort_order": "Sort order for results.",
      "pagination_key": "Pagination key for fetching the next page."
    }
  },
  "listVoices": {
    "accessPath": [
      "listVoices"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/list-voices",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List all voices available to the user"
  },
  "createAgentVersion": {
    "accessPath": [
      "createAgentVersion"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "base_version"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/create-agent-version/{agent_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "agent_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new draft agent version from a base version, to change an agent whose latest version is published. It also creates a draft of the agent's Retell LLM or conversation flow with the same version number. Edit the drafts with update-agent or update-chat-agent and update-retell-llm or update-conversation-flow, then publish them with publish-agent-version.",
    "parameterDescriptions": {
      "agent_id": "Unique id of the agent."
    }
  },
  "publishAgentVersion": {
    "accessPath": [
      "publishAgentVersion"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "version",
      "version_description",
      "version_title"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/publish-agent-version/{agent_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "agent_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Publish an existing draft version in place, together with its Retell LLM or conversation flow version. Published versions cannot be edited. Calls and numbers bound to `latest_published` switch to it; those bound to a version number do not.",
    "parameterDescriptions": {
      "agent_id": "Unique id of the agent."
    }
  },
  "deleteAgentVersion": {
    "accessPath": [
      "deleteAgentVersion"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/delete-agent-version/{agent_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "agent_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "version"
    ],
    "description": "Delete a specific agent version.",
    "parameterDescriptions": {
      "agent_id": "Unique id of the agent.",
      "version": "Version to delete."
    }
  },
  "getAgentRoot": {
    "accessPath": [
      "getAgentRoot"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/get-agent-root/{agent_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "agent_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get the settings and status that apply to all versions of an agent, such as its environment tags.",
    "parameterDescriptions": {
      "agent_id": "Unique id of the agent."
    }
  },
  "updateAgentRoot": {
    "accessPath": [
      "updateAgentRoot"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "tags"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "If-Match"
    ],
    "method": "PATCH",
    "routeTemplate": "/update-agent-root/{agent_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "agent_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Change settings that apply to all versions of an agent, such as its environment tags.",
    "parameterDescriptions": {
      "agent_id": "Unique id of the agent.",
      "If-Match": "ETag from an earlier get-agent-root or update-agent-root response. If the agent changed since then, the update returns 412 and changes nothing."
    }
  },
  "refreshKnowledgeBase": {
    "accessPath": [
      "refreshKnowledgeBase"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/refresh-knowledge-base/{knowledge_base_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "knowledge_base_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Manually refresh a knowledge base. Refreshes do not consume ingestion quota, including URLs discovered through auto-crawling paths. Refreshes the refreshable sources present when background processing begins.",
    "parameterDescriptions": {
      "knowledge_base_id": "The knowledge base ID to refresh."
    }
  },
  "rerunCallAnalysis": {
    "accessPath": [
      "rerunCallAnalysis"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/rerun-call-analysis/{call_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "call_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Rerun post-call analysis for a specific call. This operation incurs charges.",
    "parameterDescriptions": {
      "call_id": "The call id to rerun analysis for."
    }
  },
  "rerunChatAnalysis": {
    "accessPath": [
      "rerunChatAnalysis"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/rerun-chat-analysis/{chat_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "chat_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Rerun post-chat analysis for a specific chat. This operation incurs charges.",
    "parameterDescriptions": {
      "chat_id": "Unique id of the chat to rerun analysis for."
    }
  },
  "updateAgent": {
    "accessPath": [
      "updateAgent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "response_engine",
      "agent_name",
      "version_description",
      "version_title",
      "voice_id",
      "voice_model",
      "fallback_voice_ids",
      "voice_temperature",
      "voice_speed",
      "enable_dynamic_voice_speed",
      "enable_dynamic_responsiveness",
      "volume",
      "enable_expressive_mode",
      "expressive_emotion_tags",
      "expressive_mode_prompt",
      "responsiveness",
      "interruption_sensitivity",
      "enable_backchannel",
      "backchannel_frequency",
      "backchannel_words",
      "reminder_trigger_ms",
      "reminder_max_count",
      "ambient_sound",
      "custom_ambient_sound_asset_id",
      "ambient_sound_volume",
      "language",
      "webhook_url",
      "webhook_events",
      "webhook_timeout_ms",
      "boosted_keywords",
      "contact_memory_config",
      "data_storage_setting",
      "data_storage_retention_days",
      "opt_in_signed_url",
      "signed_url_expiration_ms",
      "pronunciation_dictionary",
      "enable_dnc_detection",
      "end_call_after_silence_ms",
      "max_call_duration_ms",
      "voicemail_option",
      "ivr_option",
      "call_screening_option",
      "post_call_analysis_data",
      "post_call_analysis_model",
      "begin_message_delay_ms",
      "ring_duration_ms",
      "stt_mode",
      "custom_stt_config",
      "vocab_specialization",
      "allow_user_dtmf",
      "allow_dtmf_interruption",
      "user_dtmf_options",
      "denoising_mode",
      "denoising_enhancement_level",
      "pii_config",
      "guardrail_config",
      "handbook_config",
      "enable_colloquial_model",
      "timezone",
      "pre_session_tools",
      "post_session_tools"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/update-agent/{agent_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "agent_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "version"
    ],
    "description": "Update a voice agent's own settings, such as voice, language and webhook; for chat agents use update-chat-agent. The prompt and the tools used during the conversation live on its response engine; change them with update-retell-llm or update-conversation-flow. Without `version` it edits the latest version. A published version cannot be edited, so create a new draft with create-agent-version first. New calls run the latest version unless the call or its number names an agent version, so they pick up the change; calls in progress keep the old settings.",
    "parameterDescriptions": {
      "agent_id": "Unique id of the agent to be updated.",
      "version": "Agent version to update. Defaults to the latest version."
    }
  },
  "repairAgent": {
    "accessPath": [
      "repairAgent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/repair-agent/{agent_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "agent_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "version"
    ],
    "description": "Remove references to resources that no longer exist in your workspace from an agent draft version and its response engine — tools whose app connection has been deleted, unknown knowledge bases, and deleted shared components — and remap voices that are no longer accessible to a default voice. If the agent's response engine version has been published, the engine is left untouched and only agent-level references are repaired. Repairing an agent with nothing to fix is a no-op.",
    "parameterDescriptions": {
      "agent_id": "Unique id of the agent to be repaired.",
      "version": "Optional version of the agent to repair. Default to latest version. Published versions are immutable and cannot be repaired."
    }
  },
  "updateChatAgent": {
    "accessPath": [
      "updateChatAgent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "response_engine",
      "agent_name",
      "version_title",
      "auto_close_message",
      "end_chat_after_silence_ms",
      "language",
      "webhook_url",
      "webhook_events",
      "webhook_timeout_ms",
      "contact_memory_config",
      "data_storage_setting",
      "data_storage_retention_days",
      "opt_in_signed_url",
      "signed_url_expiration_ms",
      "post_chat_analysis_data",
      "post_chat_analysis_model",
      "pii_config",
      "guardrail_config",
      "handbook_config",
      "timezone",
      "pre_session_tools",
      "post_session_tools"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/update-chat-agent/{agent_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "agent_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "version"
    ],
    "description": "Update a chat agent's own settings; for voice agents use update-agent. The prompt and the tools used during the conversation live on its response engine; change them with update-retell-llm or update-conversation-flow. Without `version` it edits the latest version. A published version cannot be edited, so create a new draft with create-agent-version first. New chats run the latest version unless the chat or its number names an agent version, so they pick up the change; chats in progress keep the old settings.",
    "parameterDescriptions": {
      "agent_id": "Unique id of the chat agent to be updated.",
      "version": "Chat agent version to update. Defaults to the latest version."
    }
  },
  "updateChatMetadata": {
    "accessPath": [
      "updateChatMetadata"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "metadata",
      "data_storage_setting",
      "override_dynamic_variables",
      "custom_attributes"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/update-chat/{chat_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "chat_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update metadata and sensitive data storage settings for an existing chat.",
    "parameterDescriptions": {
      "chat_id": "The chat id of the chat to be updated."
    }
  },
  "updateConversationFlowComponent": {
    "accessPath": [
      "updateConversationFlowComponent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "flex_mode",
      "tools",
      "mcps",
      "nodes",
      "start_node_id",
      "begin_tag_display_position",
      "notes"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/update-conversation-flow-component/{conversation_flow_component_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "conversation_flow_component_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an existing shared conversation flow component. Shared components have no versions, so the change applies at once to every flow that uses it, published versions included.",
    "parameterDescriptions": {
      "conversation_flow_component_id": "ID of the component to update"
    }
  },
  "updateConversationFlow": {
    "accessPath": [
      "updateConversationFlow"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "model_config",
      "knowledge_base_ids",
      "as_needed_knowledge_base_ids",
      "kb_config",
      "as_needed_kb_config",
      "start_speaker",
      "begin_after_user_silence_ms",
      "global_prompt",
      "flex_mode",
      "tools",
      "components",
      "start_node_id",
      "default_dynamic_variables",
      "begin_tag_display_position",
      "notes",
      "mcps",
      "is_transfer_cf",
      "nodes"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/update-conversation-flow/{conversation_flow_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "conversation_flow_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "version"
    ],
    "description": "Update a conversation flow's nodes, prompts, tools or knowledge bases; this is how to change what a flow agent says. Without `version` it edits the latest version. A published version cannot be edited, so create a new draft with create-agent-version first. A list you send, such as `nodes` or `tools`, replaces the stored list, so to change one node or tool send the full list from get-conversation-flow. Build App tools with get-app-tool-schema first.",
    "parameterDescriptions": {
      "conversation_flow_id": "Unique id of the conversation flow to be updated.",
      "version": "Optional version of the conversation flow to update. Default to latest version."
    }
  },
  "updatePhoneNumber": {
    "accessPath": [
      "updatePhoneNumber"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "inbound_agents",
      "outbound_agents",
      "inbound_sms_agents",
      "outbound_sms_agents",
      "nickname",
      "inbound_webhook_url",
      "inbound_sms_webhook_url",
      "allowed_inbound_country_list",
      "allowed_outbound_country_list",
      "codecs",
      "termination_uri",
      "auth_username",
      "auth_password",
      "transport",
      "fallback_number",
      "inbound_fallback_enabled"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/update-phone-number/{phone_number}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "phone_number"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update settings for a phone number, such as the agents bound to it for inbound and outbound calls and SMS. SIP codec preferences apply only to custom phone numbers.",
    "parameterDescriptions": {
      "phone_number": "E.164 format of the number (+country code, then number with no space, no special characters), used as the unique identifier for phone number APIs."
    }
  },
  "updateRetellLLM": {
    "accessPath": [
      "updateRetellLlm"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "general_tools",
      "model_config",
      "knowledge_base_ids",
      "as_needed_knowledge_base_ids",
      "kb_config",
      "as_needed_kb_config",
      "start_speaker",
      "begin_after_user_silence_ms",
      "begin_message",
      "allow_begin_message_interruption",
      "general_prompt",
      "voice_prompt",
      "starting_state",
      "default_dynamic_variables",
      "mcps",
      "is_transfer_llm"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/update-retell-llm/{llm_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "llm_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "version"
    ],
    "description": "Update a Retell LLM's prompt, tools, knowledge bases or model; this is how to change what an agent says. Without `version` it edits the latest version. A published version cannot be edited, so create a new draft with create-agent-version first. A list you send, such as `general_tools`, replaces the stored list, so to add or change one tool send the full list from get-retell-llm. Build App tools with get-app-tool-schema first.",
    "parameterDescriptions": {
      "llm_id": "Unique id of the Retell LLM Response Engine to be updated.",
      "version": "Retell LLM version to update, such as the `version` in an agent's `response_engine`. Defaults to the latest version."
    }
  },
  "createPhoneCall": {
    "accessPath": [
      "createPhoneCall"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "idempotency_key",
      "from_number",
      "to_number",
      "override_agent_id",
      "override_agent_version",
      "agent_override",
      "metadata",
      "retell_llm_dynamic_variables",
      "custom_sip_headers",
      "ignore_e164_validation",
      "honor_internal_dnc"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/create-phone-call",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new outbound phone call. For many calls at once use create-batch-call, for multi-step outreach create-campaign, and for a browser call create-web-call. The call uses the outbound agent bound to `from_number` (see list-phone-numbers), or the voice agent in `override_agent_id`; with neither, the request fails."
  },
  "createWebCall": {
    "accessPath": [
      "createWebCall"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "agent_id",
      "agent_version",
      "agent_override",
      "metadata",
      "retell_llm_dynamic_variables",
      "current_node_id",
      "current_state"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/create-web-call",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new web call and return browser connection details."
  },
  "deleteCall": {
    "accessPath": [
      "deleteCall"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/delete-call/{call_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "call_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a specific call and its associated data, such as transcript and recording. This cannot be undone. A call that has not ended cannot be deleted; end an ongoing call first with stop-call.",
    "parameterDescriptions": {
      "call_id": "The call id to delete."
    }
  },
  "getCall": {
    "accessPath": [
      "getCall"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/get-call/{call_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "call_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve details of a specific call",
    "parameterDescriptions": {
      "call_id": "The call id to retrieve call history for."
    }
  },
  "listenLiveCall": {
    "accessPath": [
      "listenLiveCall"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/listen-live-call/{call_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "call_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Mint a subscribe-only access token for an in-progress call so a client can listen to live audio. The returned token grants join + subscribe on the call's existing audio room; it cannot publish. The call must be in ONGOING status.",
    "parameterDescriptions": {
      "call_id": "The call id to listen to."
    }
  },
  "takeOverLiveCall": {
    "accessPath": [
      "takeOverLiveCall"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "participant_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/take-over-live-call/{call_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "call_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Take over an in-progress call from the AI agent. The agent stops responding and the specified live-listen participant is allowed to speak directly to the caller. The call must be in ONGOING status. Calls cannot be taken over while a PCI session is active.",
    "parameterDescriptions": {
      "call_id": "The call id to take over."
    }
  },
  "listCalls": {
    "accessPath": [
      "listCalls"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "filter_criteria",
      "sort_order",
      "limit",
      "skip",
      "pagination_key",
      "include_total"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v3/list-calls",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List calls with unified cursor pagination response."
  },
  "listExportRequests": {
    "accessPath": [
      "listExportRequests"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/list-export-requests",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "sort_order",
      "pagination_key"
    ],
    "description": "List export requests with pagination",
    "parameterDescriptions": {
      "limit": "Maximum number of items to return.",
      "sort_order": "Sort order for results.",
      "pagination_key": "Pagination key for fetching the next page."
    }
  },
  "registerPhoneCall": {
    "accessPath": [
      "registerPhoneCall"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "agent_id",
      "agent_version",
      "agent_override",
      "from_number",
      "to_number",
      "direction",
      "metadata",
      "retell_llm_dynamic_variables"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/register-phone-call",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Register a phone call for custom telephony, where your own telephony system connects the call to Retell; it returns the `call_id` for that connection. To place a call from a number bought or imported in Retell, use create-phone-call instead."
  },
  "updateCallMetadata": {
    "accessPath": [
      "updateCallMetadata"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "metadata",
      "data_storage_setting",
      "custom_attributes"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v2/update-call/{call_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "call_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update metadata and sensitive data storage settings for an existing call.",
    "parameterDescriptions": {
      "call_id": "The call id of the call to be updated."
    }
  },
  "updateLiveCall": {
    "accessPath": [
      "updateLiveCall"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "fields_to_override",
      "call_control"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v2/update-live-call/{call_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "call_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an ongoing call at runtime. Supports overriding dynamic variables, metadata, and the data storage setting on the running call, and controlling the live agent (inject context, trigger a response). These overrides take effect immediately on the live call; metadata and data storage setting changes are also persisted to the call record. To update a call that is no longer ongoing, use /v2/update-call/{call_id}.",
    "parameterDescriptions": {
      "call_id": "The call id of the ongoing call to be updated."
    }
  },
  "stopCall": {
    "accessPath": [
      "stopCall"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/stop-call/{call_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "call_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Stop an ongoing call.",
    "parameterDescriptions": {
      "call_id": "The call id of the ongoing call to be stopped."
    }
  },
  "createContact": {
    "accessPath": [
      "createContact"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "phone_number",
      "first_name",
      "last_name",
      "do_not_call",
      "contact_memory",
      "contact_tag_ids",
      "custom_fields"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/create-contact",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new contact."
  },
  "uploadContactImportFile": {
    "accessPath": [
      "uploadContactImportFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "file"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/upload-contact-import-file",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Upload a CSV file for a contact import. The file is stored privately and referenced by the returned upload_id in create-contact-import.\n"
  },
  "createContactImport": {
    "accessPath": [
      "createContactImport"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "upload_id",
      "column_mapping",
      "default_country",
      "contact_tags"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/create-contact-import",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Start an incremental contact import from an uploaded CSV: creates new contacts and updates existing ones matched by phone number. Mapped columns overwrite the matched contact's fields; unmapped columns are ignored. Runs asynchronously.\n"
  },
  "getContact": {
    "accessPath": [
      "getContact"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/get-contact/{contact_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "contact_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a contact by ID."
  },
  "getContactByPhone": {
    "accessPath": [
      "getContactByPhone"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/get-contact-by-phone/{phone_number}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "phone_number"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a contact by phone number. At most one contact exists per phone number in an organization.",
    "parameterDescriptions": {
      "phone_number": "Phone number of the contact, E.164 preferred. An exact stored match is returned first, including contacts with custom SIP caller IDs. If no exact match exists, other formats are normalized for a fallback lookup."
    }
  },
  "updateContact": {
    "accessPath": [
      "updateContact"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "first_name",
      "last_name",
      "do_not_call",
      "contact_memory",
      "contact_tag_ids",
      "custom_fields"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/update-contact/{contact_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "contact_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an existing contact."
  },
  "deleteContact": {
    "accessPath": [
      "deleteContact"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/delete-contact/{contact_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "contact_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a contact. A contact linked to a record in a connected CRM cannot be deleted while two-way sync is active — unlink the CRM app first, otherwise the next sync would recreate it."
  },
  "listContacts": {
    "accessPath": [
      "listContacts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "limit",
      "skip",
      "sort_order",
      "pagination_key",
      "filter_criteria",
      "search_query",
      "excluded_contact_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/list-contacts",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List contacts, newest created first by default, with the total count of matches alongside the page. Page through results with `pagination_key`; `skip` is available for offset-style paging but is slower on large contact sets and can repeat or miss rows as contacts are added or deleted."
  },
  "listContactConversations": {
    "accessPath": [
      "listContactConversations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/list-contact-conversations/{contact_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "contact_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "pagination_key"
    ],
    "description": "List a contact's conversations (inbound calls, outbound calls, and chats) merged into a single timeline, most recent first. Results are matched by the contact's phone number. Use the returned `pagination_key` to fetch the next page.\n",
    "parameterDescriptions": {
      "limit": "Maximum number of items to return.",
      "pagination_key": "Pagination key for fetching the next page."
    }
  },
  "createApp": {
    "accessPath": [
      "createApp"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "type",
      "provider",
      "name",
      "tenant_url",
      "tenant_id",
      "auth_config",
      "crm_config"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/create-app",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an App: the connection to one external system (a CRM, calendar, support desk, and so on), holding its credentials and settings. Providers with caller-managed credentials accept auth_config. Providers using redirect-based OAuth must omit auth_config and be authorized through connect-app. Providers supporting both methods, such as Cal.com, also accept caller-managed API keys. Credentials are stored encrypted and never returned. Up to 20 apps per provider by default, unless a custom limit is configured for the organization."
  },
  "getApp": {
    "accessPath": [
      "getApp"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/get-app/{app_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "app_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get an App by id."
  },
  "updateApp": {
    "accessPath": [
      "updateApp"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "tenant_url",
      "tenant_id",
      "auth_config",
      "crm_config"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/update-app/{app_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "app_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Partially update an App. Omitted fields remain unchanged. Updating auth_config or tenant metadata invalidates the cached provider token immediately. OAuth-only providers reject auth_config and must be reauthorized through connect-app. Providers supporting caller-managed credentials as well, such as Cal.com, continue to accept those credentials."
  },
  "deleteApp": {
    "accessPath": [
      "deleteApp"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/delete-app/{app_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "app_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "force_delete"
    ],
    "description": "Delete an App. Fails when agents, knowledge bases, or alert rules still reference it, unless force_delete is set. If a CRM config is linked to this App, the link is cleared.",
    "parameterDescriptions": {
      "force_delete": "Delete even when the App is still referenced."
    }
  },
  "listApps": {
    "accessPath": [
      "listApps"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/list-apps",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "privacy_scope",
      "limit",
      "sort_order",
      "pagination_key"
    ],
    "description": "List Apps in the organization (paginated).",
    "parameterDescriptions": {
      "privacy_scope": "Only include functions with this scope and apps providing them. Omit to include all scopes.",
      "limit": "Maximum number of items to return.",
      "sort_order": "Sort order for results.",
      "pagination_key": "Pagination key for fetching the next page."
    }
  },
  "listAppUsages": {
    "accessPath": [
      "listAppUsages"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/list-app-usages/{app_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "app_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "sort_order",
      "pagination_key"
    ],
    "description": "List the agents, knowledge bases, and alert rules referencing an App, most recently configured first by default.",
    "parameterDescriptions": {
      "limit": "Maximum number of items to return.",
      "sort_order": "Sort order for results.",
      "pagination_key": "Pagination key for fetching the next page."
    }
  },
  "testAppAuth": {
    "accessPath": [
      "testAppAuth"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/test-app-auth/{app_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "app_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Probe the App's stored credentials by making a minimal authenticated call to the provider. Returns success=true on a successful round-trip, and records the outcome on the App's connection_status either way."
  },
  "listAppTemplates": {
    "accessPath": [
      "listAppTemplates"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/list-app-templates",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "privacy_scope",
      "limit",
      "pagination_key"
    ],
    "description": "Start here to give an agent an integration tool (a CRM, calendar, support desk and so on). Lists the static catalog of providers and the tools each offers; a tool's `name` is the `app_tool_template_name` for get-app-tool-schema. Not the organization's connected Apps (list-apps).",
    "parameterDescriptions": {
      "privacy_scope": "Only include functions with this scope and apps providing them. Omit to include all scopes.",
      "limit": "Maximum number of items to return.",
      "pagination_key": "Pagination key for fetching the next page."
    }
  },
  "getAppToolSchema": {
    "accessPath": [
      "getAppToolSchema"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "app_tool_template_name",
      "parameters"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/get-app-tool-schema/{app_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "app_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Build the `parameters` of an App tool, one round per call, after picking a tool from list-app-templates and an App of its provider from list-apps or create-app. Start with `parameters` empty. Fill each `input_schema` a response returns by giving every required property, and any optional one you want, either `const` (a fixed value or a {{variable}}) or a `description` the agent's LLM uses to infer the value; keep its `required` list and append it to `parameters`. Call again until a response has `complete` true; that response may also include a `response_schema` of the tool's output. Then save the tool with `type` integration_app, a `name`, `app_id`, `provider`, `app_tool_template_name` and these `parameters`, in `general_tools` (update-retell-llm), in a conversation flow's `tools` with a `tool_id` (update-conversation-flow), or in `pre_session_tools` / `post_session_tools` (update-agent or update-chat-agent). Saving replays these rounds and rejects parameters that do not match. Input-schema property descriptions provide the default text for LLM inference, and each property's default_input_mode (\"const\" or \"description\") is the input mode to preselect for it. A property may also carry extra_info ({ text?, link? }), guidance on how to fill it, e.g. a docs link on how to find an id. enum_labels maps enum values to display labels; forbid_literal_const allows only description or a {{variable}}."
  },
  "getCrmConfig": {
    "accessPath": [
      "getCrmConfig"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/get-crm-config",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get the organization's CRM configuration: which CRM app is linked, the custom contact fields defined for it, and how post-call analysis data is written back to contacts. Returns an empty configuration when nothing has been set up yet."
  },
  "updateCrmConfig": {
    "accessPath": [
      "updateCrmConfig"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "app_id",
      "contact_memory_update_prompt",
      "custom_fields",
      "crm_analysis_data_mappings",
      "contact_tags",
      "contact_columns_order"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/update-crm-config",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update the organization's CRM configuration. Omitted fields stay as they are; a field that is sent replaces its stored value in full."
  },
  "runSyncJob": {
    "accessPath": [
      "runSyncJob"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/run-sync-job",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Start a contact sync with the linked CRM app immediately, instead of waiting for the scheduled sync. One sync runs per organization at a time: starting another while one is in flight is rejected. Poll get-sync-job-status for progress."
  },
  "getSyncJobStatus": {
    "accessPath": [
      "getSyncJobStatus"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/get-sync-job-status",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get the status of the organization's contact sync, whether it was started manually or by the schedule. Returns status `idle` when no sync is running."
  },
  "backfillContactAnalysisData": {
    "accessPath": [
      "backfillContactAnalysisData"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "backfill_call_filter",
      "backfill_attributes"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/backfill-contact-analysis-data",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Trigger a backfill job that re-applies analysis data mappings to contacts using historical call and SMS chat data. Only one backfill job can run per organization at a time. Select contact_memory to rewrite memory from matching ended phone calls and SMS chats in chronological order, one conversation at a time, with no conversation-count cap. Backfill starts with the contact's existing memory. Each rewrite builds on the previous result, and the final successful result is saved once per contact. When mapped analysis fields and contact_memory are selected together, they are saved together in one contact update. Memory rewrites use the currently stored contact fields."
  },
  "getBackfillContactJobStatus": {
    "accessPath": [
      "getBackfillContactJobStatus"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/get-backfill-contact-job-status",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get the status of the contact analysis data backfill job."
  },
  "getCrmSchema": {
    "accessPath": [
      "getCrmSchema"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/get-crm-schema",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "app_id"
    ],
    "description": "Get the contact schema of the connected CRM: the fields available on its contact object, which are the values that sync mappings can reference.",
    "parameterDescriptions": {
      "app_id": "ID of the CRM app to read the schema from. Defaults to the app linked in the organization's CRM configuration. Naming a different app additionally requires the App.Read scope."
    }
  }
} satisfies ToolRuntimeMetadataMap;
