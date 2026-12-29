export type GenericId = {
  id?: number;
};

export type CannedResponse = {
  /** ID of the canned response */
  id: number;
  /** Account Id */
  account_id: number;
  /** Short Code for quick access of the canned response */
  short_code: string;
  /** Message content for canned response */
  content: string;
  /** Whether the canned response is shared with the account or personal to the user */
  visibility: "shared" | "personal";
  /** The date and time when the canned response was created */
  created_at: string;
  /** The date and time when the canned response was updated */
  updated_at: string;
  /** Files attached to the canned response */
  files: ({ signed_id: string; filename: string; content_type: string; byte_size: number; file_url: string })[];
};

export type CustomAttribute = {
  /** Identifier */
  id?: number;
  /** Attribute display name */
  attribute_display_name?: string;
  /** Attribute display type (text, number, currency, percent, link, date, list, checkbox) */
  attribute_display_type?: string;
  /** Attribute description */
  attribute_description?: string;
  /** Attribute unique key value */
  attribute_key?: string;
  /** Regex pattern */
  regex_pattern?: string;
  /** Regex cue */
  regex_cue?: string;
  /** Attribute values */
  attribute_values?: string;
  /** Attribute type(conversation_attribute/contact_attribute) */
  attribute_model?: string;
  /** Attribute default value */
  default_value?: string;
  /** The date and time when the custom attribute was created */
  created_at?: string;
  /** The date and time when the custom attribute was updated */
  updated_at?: string;
};

export type AutomationRule = {
  /** Response payload that contains automation rule(s) */
  payload?: (AutomationRuleItem)[] | AutomationRuleItem;
};

export type AutomationRuleItem = {
  /** The ID of the automation rule */
  id?: number;
  /** Account Id */
  account_id?: number;
  /** The name of the rule */
  name?: string;
  /** Description to give more context about the rule */
  description?: string;
  /** Automation Rule event, on which we call the actions(conversation_created, conversation_updated, message_created) */
  event_name?: "conversation_created" | "conversation_updated" | "message_created";
  /** Array of conditions on which conversation/message filter would work */
  conditions?: ({ values?: (string)[]; attribute_key?: string; query_operator?: string; filter_operator?: string })[];
  /** Array of actions which we perform when condition matches */
  actions?: ({ action_name?: string; action_params?: (string)[] })[];
  /** The timestamp when the rule was created */
  created_on?: number;
  /** Enable/disable automation rule */
  active?: boolean;
};

export type Portal = {
  payload?: (PortalItem)[];
};

export type PortalSingle = {
  payload?: PortalItem;
};

/** Configuration settings for the portal */
export type PortalConfig = {
  /** List of allowed locales for the portal */
  allowed_locales?: ({ code?: string; articles_count?: number; categories_count?: number })[];
};

export type PortalLogo = {
  /** ID of the logo file */
  id?: number;
  /** ID of the portal this logo belongs to */
  portal_id?: number;
  /** MIME type of the file */
  file_type?: string;
  /** ID of the account */
  account_id?: number;
  /** URL to access the logo file */
  file_url?: string;
  /** ID of the blob */
  blob_id?: number;
  /** Name of the file */
  filename?: string;
};

export type PortalMeta = {
  /** Total number of articles */
  all_articles_count?: number;
  /** Number of archived articles */
  archived_articles_count?: number | null;
  /** Number of published articles */
  published_count?: number | null;
  /** Number of draft articles */
  draft_articles_count?: number | null;
  /** Number of categories */
  categories_count?: number;
  /** Default locale for the portal */
  default_locale?: string;
};

export type PortalItem = {
  /** The ID of the portal */
  id?: number;
  /** Whether the portal is archived */
  archived?: boolean;
  /** The color code for the portal */
  color?: string;
  config?: PortalConfig;
  /** Custom domain for the portal */
  custom_domain?: string;
  /** The header text for the portal */
  header_text?: string;
  /** Homepage link for the portal */
  homepage_link?: string;
  /** Name of the portal */
  name?: string;
  /** URL slug for the portal */
  slug?: string;
  /** Page title for the portal */
  page_title?: string;
  /** ID of the account the portal belongs to */
  account_id?: number;
  inbox?: Inbox;
  logo?: PortalLogo;
  meta?: PortalMeta;
};

export type Category = {
  id?: number;
  /** The text content. */
  description?: string;
  locale?: string;
  name?: string;
  slug?: string;
  position?: number;
  portal_id?: number;
  account_id?: number;
  /** To associate similar categories to each other, e.g same category of product documentation in different languages */
  associated_category_id?: number;
  /** To define parent category, e.g product documentation has multiple level features in sales category or in engineering category. */
  parent_category_id?: number;
};

export type Article = {
  id?: number;
  /** The text content. */
  content?: string;
  meta?: { [key: string]: unknown };
  position?: number;
  status?: "draft" | "published" | "archived";
  title?: string;
  slug?: string;
  views?: number;
  portal_id?: number;
  account_id?: number;
  author_id?: number;
  category_id?: number;
  folder_id?: number;
  /** To associate similar articles to each other, e.g to provide the link for the reference. */
  associated_article_id?: number;
};

export type Contact = {
  payload?: ({ additional_attributes?: { [key: string]: unknown }; availability_status?: string; email?: string; id?: number; name?: string; phone_number?: string; blocked?: boolean; identifier?: string; thumbnail?: string; custom_attributes?: { [key: string]: unknown }; last_activity_at?: number; created_at?: number; contact_inboxes?: (ContactInboxes)[] })[];
};

export type Conversation = {
  /** ID of the conversation */
  id?: number;
  messages?: (Message)[];
  /** Account Id */
  account_id?: number;
  /** UUID of the conversation */
  uuid?: string;
  /** The object containing additional attributes related to the conversation */
  additional_attributes?: { [key: string]: unknown };
  /** The last activity at of the agent */
  agent_last_seen_at?: number;
  /** The last activity at of the assignee */
  assignee_last_seen_at?: number;
  /** Whether the conversation can be replied to */
  can_reply?: boolean;
  /** The last activity at of the contact */
  contact_last_seen_at?: number;
  /** The object to save custom attributes for conversation, accepts custom attributes key and value */
  custom_attributes?: { [key: string]: unknown };
  /** ID of the inbox */
  inbox_id?: number;
  /** The labels of the conversation */
  labels?: (string)[];
  /** Whether the conversation is muted */
  muted?: boolean;
  /** The time at which the conversation will be unmuted */
  snoozed_until?: number | null;
  /** The status of the conversation */
  status?: "open" | "resolved" | "pending";
  /** The time at which conversation was created */
  created_at?: number;
  /** The time at which conversation was updated */
  updated_at?: number;
  /** The time at which conversation was created */
  timestamp?: number;
  /** The time at which the first reply was created */
  first_reply_created_at?: number | null;
  /** The number of unread messages */
  unread_count?: number;
  /** The last non activity message */
  last_non_activity_message?: Message | null;
  /** Unix timestamp of the most recent public, non-activity message. */
  last_message_at?: number | null;
  /** The last activity at of the conversation */
  last_activity_at?: number;
  /** The priority of the conversation */
  priority?: string | null;
  /** The time at which the conversation was waiting */
  waiting_since?: number | null;
  /** The ID of the SLA policy */
  sla_policy_id?: number | null;
  /** The applied SLA */
  applied_sla?: { [key: string]: unknown };
  sla_events?: ({ [key: string]: unknown })[];
};

export type Message = {
  /** The ID of the message */
  id?: number;
  /** The text content of the message */
  content?: string;
  /** The ID of the account */
  account_id?: number;
  /** The ID of the inbox */
  inbox_id?: number;
  /** The ID of the conversation */
  conversation_id?: number;
  /** The type of the message */
  message_type?: 0 | 1 | 2 | 3;
  /** The time at which message was created */
  created_at?: number;
  /** The time at which message was updated */
  updated_at?: number | string;
  /** The flags which shows whether the message is private or not */
  private?: boolean;
  /** The status of the message */
  status?: "sent" | "delivered" | "read" | "failed" | null;
  /** The source ID of the message */
  source_id?: string | null;
  /** The type of the template message */
  content_type?: "text" | "input_text" | "input_textarea" | "input_email" | "input_select" | "cards" | "form" | "article" | "incoming_email" | "input_csat" | "integrations" | "sticker" | "voice_call" | null;
  /** The content attributes for each content_type */
  content_attributes?: { [key: string]: unknown };
  /** The type of the sender */
  sender_type?: "Contact" | "User" | "AgentBot" | "Captain::Assistant" | null;
  /** The ID of the sender */
  sender_id?: number | null;
  /** The external source IDs of the message */
  external_source_ids?: { [key: string]: unknown };
  /** The additional attributes of the message */
  additional_attributes?: { [key: string]: unknown };
  /** The processed message content */
  processed_message_content?: string | null;
  /** The sentiment of the message */
  sentiment?: { [key: string]: unknown } | null;
  /** The conversation object */
  conversation?: { [key: string]: unknown } | null;
  /** The file object attached to the image */
  attachment?: { [key: string]: unknown } | null;
  /** User/Agent/AgentBot object */
  sender?: { [key: string]: unknown };
};

export type User = {
  id?: number;
  access_token?: string;
  account_id?: number;
  available_name?: string;
  avatar_url?: string;
  confirmed?: boolean;
  display_name?: string | null;
  message_signature?: string | null;
  email?: string;
  hmac_identifier?: string;
  inviter_id?: number | null;
  name?: string;
  provider?: string;
  pubsub_token?: string;
  role?: "agent" | "administrator";
  ui_settings?: { [key: string]: unknown };
  uid?: string;
  type?: string | null;
  /** Available for users who are created through platform APIs and has custom attributes associated. */
  custom_attributes?: { [key: string]: unknown };
  accounts?: ({ id?: number; name?: string; status?: string; active_at?: string | null; role?: "administrator" | "agent"; permissions?: (string)[]; availability?: string; availability_status?: string; auto_offline?: boolean; custom_role_id?: number | null; custom_role?: { [key: string]: unknown } | null })[];
};

export type Agent = {
  id?: number;
  account_id?: number;
  /** The effective availability status of the agent, derived from the configured availability, auto-offline setting, and current presence. To update an agent's configured availability, use the availability field in create or update requests. */
  availability_status?: "online" | "busy" | "offline";
  /** Whether the agent is automatically marked offline when they are away. */
  auto_offline?: boolean;
  /** Whether the agent has confirmed their email address. */
  confirmed?: boolean;
  /** The email of the agent */
  email?: string;
  /** The available name of the agent */
  available_name?: string;
  /** The name of the agent */
  name?: string;
  /** The role of the agent */
  role?: "agent" | "administrator";
  /** The thumbnail of the agent */
  thumbnail?: string;
  /** The custom role id of the agent */
  custom_role_id?: number | null;
};

export type Inbox = {
  /** ID of the inbox */
  id?: number;
  /** The name of the inbox */
  name?: string;
  /** Website URL */
  website_url?: string | null;
  /** Facebook Page ID associated with the inbox */
  page_id?: string | null;
  /** Instagram account ID associated with the inbox */
  instagram_id?: string | null;
  /** TikTok business ID associated with the inbox */
  business_id?: string | null;
  /** Provider username or page name associated with the social inbox */
  provider_name?: string | null;
  /** X profile ID associated with the inbox */
  profile_id?: string | null;
  /** LINE channel ID associated with the inbox */
  line_channel_id?: string | null;
  /** Email address associated with the inbox */
  email?: string | null;
  /** Telegram bot name associated with the inbox */
  bot_name?: string | null;
  /** Public identifier associated with an API inbox */
  inbox_identifier?: string | null;
  /** The type of the inbox */
  channel_type?: string;
  /** The avatar image of the inbox */
  avatar_url?: string;
  /** Widget Color used for customization of the widget */
  widget_color?: string | null;
  /** Website Token */
  website_token?: string | null;
  /** The flag which shows whether Auto Assignment is enabled or not */
  enable_auto_assignment?: boolean;
  /** Script used to load the website widget */
  web_widget_script?: string | null;
  /** Welcome title to be displayed on the widget */
  welcome_title?: string | null;
  /** Welcome tagline to be displayed on the widget */
  welcome_tagline?: string | null;
  /** The flag which shows whether greeting is enabled */
  greeting_enabled?: boolean;
  /** A greeting message when the user starts the conversation */
  greeting_message?: string | null;
  /** ID of the channel this inbox belongs to */
  channel_id?: number;
  /** The flag which shows whether working hours feature is enabled */
  working_hours_enabled?: boolean;
  /** The flag to enable collecting email from contacts */
  enable_email_collect?: boolean;
  /** The flag to enable CSAT survey */
  csat_survey_enabled?: boolean;
  /** Configuration settings for auto assignment */
  auto_assignment_config?: { [key: string]: unknown };
  /** Message to show when agents are out of office */
  out_of_office_message?: string | null;
  /** Configuration for working hours of the inbox */
  working_hours?: ({ day_of_week?: number; closed_all_day?: boolean; open_hour?: number | null; open_minutes?: number | null; close_hour?: number | null; close_minutes?: number | null; open_all_day?: boolean })[];
  /** Timezone configuration for the inbox */
  timezone?: string;
  /** Webhook URL for callbacks */
  callback_webhook_url?: string | null;
  /** Whether to allow messages after a conversation is resolved */
  allow_messages_after_resolved?: boolean;
  /** Whether to lock a contact to a single conversation */
  lock_to_single_conversation?: boolean;
  /** Type of sender name to display (e.g., friendly) */
  sender_name_type?: string;
  /** Business name associated with the inbox */
  business_name?: string | null;
  /** Liquid HTML layout for branded email replies. Available to administrators for Email inbox show/update responses. */
  branded_email_layout?: string | null;
  /** Whether HMAC verification is mandatory */
  hmac_mandatory?: boolean | null;
  /** Selected feature flags for the inbox */
  selected_feature_flags?: unknown[] | null;
  /** Expected reply time */
  reply_time?: string | null;
  /** Messaging service SID for SMS providers */
  messaging_service_sid?: string | null;
  /** Phone number associated with the inbox */
  phone_number?: string | null;
  /** Medium of communication (e.g., sms, email) */
  medium?: string;
  /** Provider of the channel */
  provider?: string | null;
};

export type BrandedEmailLayout = {
  /** Account-scoped Liquid HTML layout for branded email replies. */
  branded_email_layout?: string | null;
};

export type InboxContact = {
  /** ID of the inbox */
  id?: number;
  /** The avatar image of the inbox */
  avatar_url?: string;
  /** The ID of the channel */
  channel_id?: number;
  /** The name of the inbox */
  name?: string;
  /** The type of the inbox */
  channel_type?: string;
  /** The provider of the inbox */
  provider?: string;
};

export type AgentBot = {
  /** ID of the agent bot */
  id?: number;
  /** The name of the agent bot */
  name?: string;
  /** The description about the agent bot */
  description?: string;
  /** The thumbnail of the agent bot */
  thumbnail?: string;
  /** The webhook URL for the bot */
  outgoing_url?: string;
  /** The type of the bot */
  bot_type?: string;
  /** The configuration of the bot */
  bot_config?: { [key: string]: unknown };
  /** Account ID if it's an account specific bot */
  account_id?: number;
  /** The access token for the bot */
  access_token?: string;
  /** Whether the bot is a system bot */
  system_bot?: boolean;
};

export type ContactInboxes = {
  /** Contact Inbox Source Id */
  source_id?: string;
  inbox?: InboxContact;
};

export type CustomFilter = {
  /** The ID of the custom filter */
  id?: number;
  /** The name of the custom filter */
  name?: string;
  /** The description about the custom filter */
  type?: "conversation" | "contact" | "report";
  /** A query that needs to be saved as a custom filter */
  query?: { [key: string]: unknown };
  /** The time at which the custom filter was created */
  created_at?: string;
  /** The time at which the custom filter was updated */
  updated_at?: string;
};

export type Webhook = {
  /** The ID of the webhook */
  id?: number;
  /** The url to which the events will be send */
  url?: string;
  /** The name of the webhook */
  name?: string;
  /** The list of subscribed events */
  subscriptions?: ("conversation_created" | "conversation_status_changed" | "conversation_updated" | "contact_created" | "contact_updated" | "message_created" | "message_updated" | "webwidget_triggered" | "conversation_typing_on" | "conversation_typing_off" | "article_created" | "article_updated" | "article_deleted")[];
  /** Secret used to sign webhook requests. Signed webhook deliveries include `X-Chatwoot-Timestamp` and `X-Chatwoot-Signature`; the signature is `sha256=` followed by the HMAC-SHA256 of `{timestamp}.{raw_request_body}` using this secret. Deliveries also include `X-Chatwoot-Delivery` when a delivery id is available. */
  secret?: string | null;
  /** The id of the account which the webhook object belongs to */
  account_id?: number;
};

export type AccountDetail = {
  /** Account ID */
  id?: number;
  /** Name of the account */
  name?: string;
  /** The locale of the account */
  locale?: string;
  /** The domain of the account */
  domain?: string;
  /** The support email of the account */
  support_email?: string;
  /** The status of the account */
  status?: string;
  /** The creation date of the account */
  created_at?: string;
  /** Cache keys for the account */
  cache_keys?: { [key: string]: unknown };
  /** Enabled features for the account */
  features?: { [key: string]: unknown };
  /** Account settings */
  settings?: { auto_resolve_after?: number; auto_resolve_message?: string; auto_resolve_ignore_waiting?: boolean };
  /** Custom attributes of the account */
  custom_attributes?: { plan_name?: string | null; subscribed_quantity?: number | null; subscription_status?: string | null; subscription_ends_on?: string | null; industry?: string; company_size?: string; timezone?: string; logo?: string; onboarding_step?: string; marked_for_deletion_at?: string; marked_for_deletion_reason?: string };
};

export type AccountShowResponse = AccountDetail & { latest_chatwoot_version?: string | null; subscribed_features?: (string)[] };

export type Team = {
  /** The ID of the team */
  id?: number;
  /** The name of the team */
  name?: string;
  /** The description about the team */
  description?: string | null;
  /** If this setting is turned on, the system would automatically assign the conversation to an agent in the team while assigning the conversation to a team */
  allow_auto_assign?: boolean;
  /** An emoji or icon shown next to the team */
  icon?: string;
  /** The color used for the team icon */
  icon_color?: string;
  /** The ID of the account with the team is a part of */
  account_id?: number;
  /** This field shows whether the current user is a part of the team */
  is_member?: boolean;
};

export type Label = {
  /** The ID of the label */
  id?: number;
  /** The title of the label */
  title?: string;
  /** The description of the label */
  description?: string;
  /** Hex color code for the label */
  color?: string;
  /** Whether the label should appear in the sidebar */
  show_on_sidebar?: boolean;
};

export type IntegrationsApp = {
  /** The ID of the integration */
  id?: string;
  /** The name of the integration */
  name?: string;
  /** The description about the team */
  description?: string;
  /** Whether the integration is an account or inbox integration */
  hook_type?: string;
  /** Whether the integration is enabled for the account */
  enabled?: boolean;
  /** Whether multiple hooks can be created for the integration */
  allow_multiple_hooks?: boolean;
  /** If there are any hooks created for this integration */
  hooks?: ({ [key: string]: unknown })[];
};

export type IntegrationsHook = {
  /** The ID of the integration hook */
  id?: string;
  /** The ID of the integration app */
  app_id?: string;
  /** Inbox ID if its an Inbox integration */
  inbox_id?: string;
  /** Account ID of the integration */
  account_id?: string;
  /** Whether the integration hook is enabled for the account */
  status?: boolean;
  /** Whether its an account or inbox integration hook */
  hook_type?: boolean;
  /** The associated settings for the integration */
  settings?: { [key: string]: unknown };
};

export type AuditLog = {
  /** Unique identifier for the audit log entry */
  id?: number;
  /** The ID of the audited object */
  auditable_id?: number;
  /** The type of the audited object (e.g., Conversation, Contact, User) */
  auditable_type?: string;
  /** The audited object data. Null for message deletion entries, which are served without the message payload. */
  auditable?: { [key: string]: unknown } | null;
  /** The ID of the associated object (typically the account ID) */
  associated_id?: number;
  /** The type of the associated object */
  associated_type?: string;
  /** The ID of the user who performed the action */
  user_id?: number;
  /** The type of user who performed the action */
  user_type?: string;
  /** The email/username of the user who performed the action */
  username?: string;
  /** The action performed on the object */
  action?: "create" | "update" | "destroy";
  /** JSON object containing the changes made to the audited object */
  audited_changes?: { [key: string]: unknown };
  /** Version number of the audit log entry */
  version?: number;
  /** Optional comment associated with the audit log entry */
  comment?: string | null;
  /** UUID to identify the request that generated this audit log */
  request_uuid?: string;
  /** Unix timestamp when the audit log entry was created */
  created_at?: number;
  /** IP address from which the action was performed. Masked to the network portion (for example 203.0.113.x) unless the account has the audit_log_ip_address feature enabled, in which case the full address is returned. */
  remote_address?: string | null;
  /** City and country resolved from remote_address, present only when the account has the ip_lookup feature enabled and the address has been resolved. Omitted when the account returns full IP addresses. */
  location?: string | null;
};

export type AccountUpdatePayload = {
  /** Name of the account */
  name?: string;
  /** The locale of the account */
  locale?: string;
  /** The domain of the account */
  domain?: string;
  /** The support email of the account */
  support_email?: string;
  /** Auto resolve conversations after specified minutes */
  auto_resolve_after?: number | null;
  /** Message to send when auto resolving */
  auto_resolve_message?: string | null;
  /** Whether to ignore waiting conversations for auto resolve */
  auto_resolve_ignore_waiting?: boolean | null;
  /** Industry type */
  industry?: string;
  /** Company size */
  company_size?: string;
  /** Account timezone */
  timezone?: string;
};

export type AgentBotCreateUpdatePayload = {
  /** The name of the agent bot */
  name?: string;
  /** The description of the agent bot */
  description?: string;
  /** The webhook URL for the bot */
  outgoing_url?: string;
  /** Send the form data with the avatar image binary or use the avatar_url */
  avatar?: string;
  /** The url to a jpeg, png file for the agent bot avatar */
  avatar_url?: string;
  /** The type of the bot (0 for webhook) */
  bot_type?: number;
  /** The configuration for the bot */
  bot_config?: { [key: string]: unknown };
};

export type CannedResponseCreateUpdatePayload = {
  /** Message content for canned response */
  content?: string;
  /** Short Code for quick access of the canned response */
  short_code?: string;
  /** Who can use the canned response. A shared response is available to everyone in the account, a personal one only to the user who made it personal. New responses are shared unless this is set. */
  visibility?: "shared" | "personal";
  /** Signed ids of the uploaded files to attach, up to 15. The list replaces the files already attached; send an empty list to remove them all, or leave it out to keep them. */
  files?: (string)[];
};

export type CustomAttributeCreateUpdatePayload = {
  /** Attribute display name */
  attribute_display_name?: string;
  /** Attribute display type (text- 0, number- 1, currency- 2, percent- 3, link- 4, date- 5, list- 6, checkbox- 7) */
  attribute_display_type?: number;
  /** Attribute description */
  attribute_description?: string;
  /** Attribute unique key value */
  attribute_key?: string;
  /** Attribute values */
  attribute_values?: (string)[];
  /** Attribute type(conversation_attribute- 0, contact_attribute- 1) */
  attribute_model?: number;
  /** Regex pattern (Only applicable for type- text). The regex pattern is used to validate the attribute value(s). */
  regex_pattern?: string;
  /** Regex cue message (Only applicable for type- text). The cue message is shown when the regex pattern is not matched. */
  regex_cue?: string;
};

export type AgentCreatePayload = {
  /** Full Name of the agent */
  name: string;
  /** Email of the Agent */
  email: string;
  /** Whether its administrator or agent */
  role: "agent" | "administrator";
  /** The configured availability of the agent. */
  availability?: "online" | "busy" | "offline";
  /** Whether the agent is automatically marked offline when they are away. */
  auto_offline?: boolean;
};

export type AgentUpdatePayload = {
  /** Whether its administrator or agent */
  role: "agent" | "administrator";
  /** The configured availability of the agent. */
  availability?: "online" | "busy" | "offline";
  /** Whether the agent is automatically marked offline when they are away. */
  auto_offline?: boolean;
};

export type ContactCreatePayload = {
  /** ID of the inbox to which the contact belongs */
  inbox_id: number;
  /** name of the contact */
  name?: string;
  /** email of the contact */
  email?: string;
  /** whether the contact is blocked or not */
  blocked?: boolean;
  /** phone number of the contact */
  phone_number?: string;
  /** Send the form data with the avatar image binary or use the avatar_url */
  avatar?: string;
  /** The url to a jpeg, png file for the contact avatar */
  avatar_url?: string;
  /** A unique identifier for the contact in external system */
  identifier?: string;
  /** An object where you can store additional attributes for contact. example {"type":"customer", "age":30} */
  additional_attributes?: { [key: string]: unknown };
  /** An object where you can store custom attributes for contact. example {"type":"customer", "age":30}, this should have a valid custom attribute definition. */
  custom_attributes?: { [key: string]: unknown };
};

export type ContactUpdatePayload = {
  /** name of the contact */
  name?: string;
  /** email of the contact */
  email?: string;
  /** whether the contact is blocked or not */
  blocked?: boolean;
  /** phone number of the contact */
  phone_number?: string;
  /** Send the form data with the avatar image binary or use the avatar_url */
  avatar?: string;
  /** The url to a jpeg, png file for the contact avatar */
  avatar_url?: string;
  /** A unique identifier for the contact in external system */
  identifier?: string;
  /** An object where you can store additional attributes for contact. example {"type":"customer", "age":30} */
  additional_attributes?: { [key: string]: unknown };
  /** An object where you can store custom attributes for contact. example {"type":"customer", "age":30}, this should have a valid custom attribute definition. */
  custom_attributes?: { [key: string]: unknown };
};

export type ConversationCreatePayload = {
  /** Conversation source id */
  source_id: string;
  /** Id of inbox in which the conversation is created <br/> Allowed Inbox Types: Website, Phone, Api, Email */
  inbox_id?: number;
  /** Contact Id for which conversation is created */
  contact_id?: number;
  /** Lets you specify attributes like browser information */
  additional_attributes?: { [key: string]: unknown };
  /** The object to save custom attributes for conversation, accepts custom attributes key and value */
  custom_attributes?: { [key: string]: unknown };
  /** Specify the conversation whether it's pending, open, closed */
  status?: "open" | "resolved" | "pending";
  /** Agent Id for assigning a conversation to an agent */
  assignee_id?: number;
  /** Team Id for assigning a conversation to a team\ */
  team_id?: number;
  /** Snoozed until date time */
  snoozed_until?: string;
  /** The initial message to be sent to the conversation */
  message?: { content: string; template_params?: { name?: string; category?: string; language?: string; processed_params?: { [key: string]: unknown } } };
};

export type ConversationMessageCreatePayload = {
  /** The content of the message */
  content: string;
  /** The type of the message */
  message_type?: "outgoing" | "incoming";
  /** Flag to identify if it is a private note */
  private?: boolean;
  /** Content type of the message */
  content_type?: "text" | "input_email" | "cards" | "input_select" | "form" | "article";
  /** Attributes based on the content type. For `input_select`, provide an `items` array with `title`, `value`, and optional `description`. WhatsApp list messages use `description` as the row subtitle when present.  For replies, set `in_reply_to` to a Chatwoot message ID in this conversation, or `in_reply_to_external_id` to its `source_id`.  */
  content_attributes?: { [key: string]: unknown };
  /** External message ID, returned as `source_id`. Use it with `content_attributes.in_reply_to_external_id` to reference this message in a reply.  */
  source_id?: string;
  /** Use `AgentBot` with `sender_id` to send an outgoing message as that bot.  */
  sender_type?: "AgentBot";
  /** Agent bot ID when `sender_type` is `AgentBot`. */
  sender_id?: number;
  /** Client-generated ID returned in the response and real-time event to match an optimistic message.  */
  echo_id?: string;
  /** The campaign id to which the message belongs */
  campaign_id?: number;
  /** WhatsApp template parameters for sending structured messages */
  template_params?: { name: string; category: "UTILITY" | "MARKETING" | "SHIPPING_UPDATE" | "TICKET_UPDATE" | "ISSUE_RESOLUTION"; language: string; content_mode?: "raw_template" | "rendered"; processed_params: { body?: { [key: string]: string | undefined }; header?: { media_url?: string; media_type?: "image" | "video" | "document" }; buttons?: ({ type?: "url" | "copy_code"; parameter?: string })[] } };
};

export type InboxCreatePayload = {
  /** The name of the inbox. */
  name?: string;
  /** Image file for avatar. */
  avatar?: string;
  /** Enable greeting message. */
  greeting_enabled?: boolean;
  /** Greeting message to send when greeting messages are enabled. */
  greeting_message?: string;
  /** Enable email collection.  Available for: `Website`  */
  enable_email_collect?: boolean;
  /** Enable CSAT survey. */
  csat_survey_enabled?: boolean;
  /** CSAT survey configuration. */
  csat_config?: { response_window_days?: number; display_type?: "emoji" | "star"; message?: string; button_text?: string; language?: string; survey_rules?: { operator?: string; values?: (string)[] } };
  /** Enable Auto Assignment. */
  enable_auto_assignment?: boolean;
  /** Enable working hours. */
  working_hours_enabled?: boolean;
  /** Out of office message to send outside working hours. */
  out_of_office_message?: string;
  /** Timezone of the inbox. */
  timezone?: string;
  /** Allow messages after conversation is resolved.  Available for: `Website`  */
  allow_messages_after_resolved?: boolean;
  /** Lock contact messages to a single active conversation.  Available for: `API` `LINE` `Telegram` `WhatsApp` `SMS`  */
  lock_to_single_conversation?: boolean;
  /** Id of the help center portal to attach to the inbox. */
  portal_id?: number;
  /** Sender name type for outbound email replies.  Available for: `Website` `Email`  */
  sender_name_type?: "friendly" | "professional";
  /** Business name for outbound email replies.  Available for: `Website` `Email`  */
  business_name?: string;
  channel?: InboxCreateWebWidgetChannelPayload | InboxCreateApiChannelPayload | InboxCreateEmailChannelPayload | InboxCreateLineChannelPayload | InboxCreateTelegramChannelPayload | InboxCreateWhatsappChannelPayload | InboxCreateSmsChannelPayload;
};

export type InboxUpdatePayload = {
  /** The name of the inbox. */
  name?: string;
  /** Image file for avatar. */
  avatar?: string;
  /** Enable greeting message. */
  greeting_enabled?: boolean;
  /** Greeting message to send when greeting messages are enabled. */
  greeting_message?: string;
  /** Enable email collection.  Available for: `Website`  */
  enable_email_collect?: boolean;
  /** Enable CSAT survey. */
  csat_survey_enabled?: boolean;
  /** CSAT survey configuration. */
  csat_config?: { response_window_days?: number; display_type?: "emoji" | "star"; message?: string; button_text?: string; language?: string; survey_rules?: { operator?: string; values?: (string)[] } };
  /** Enable Auto Assignment. */
  enable_auto_assignment?: boolean;
  /** Enable working hours. */
  working_hours_enabled?: boolean;
  /** Out of office message to send outside working hours. */
  out_of_office_message?: string;
  /** Timezone of the inbox. */
  timezone?: string;
  /** Allow messages after conversation is resolved.  Available for: `Website`  */
  allow_messages_after_resolved?: boolean;
  /** Lock contact messages to a single active conversation.  Available for: `API` `LINE` `Telegram` `WhatsApp` `SMS`  */
  lock_to_single_conversation?: boolean;
  /** Id of the help center portal to attach to the inbox. */
  portal_id?: number;
  /** Sender name type for outbound email replies.  Available for: `Website` `Email`  */
  sender_name_type?: "friendly" | "professional";
  /** Business name for outbound email replies.  Available for: `Website` `Email`  */
  business_name?: string;
  /** Liquid HTML layout for outbound email replies. Must include `{{ content_for_layout }}` and be 262,144 characters or shorter.  Available for: `Email`  */
  branded_email_layout?: string | null;
  channel?: InboxUpdateWebWidgetChannelPayload | InboxUpdateApiChannelPayload | InboxUpdateEmailChannelPayload | InboxUpdateLineChannelPayload | InboxUpdateTelegramChannelPayload | InboxUpdateWhatsappChannelPayload | InboxUpdateSmsChannelPayload;
};

export type AccountBrandedEmailLayoutPayload = {
  /** Account-scoped Liquid HTML layout for branded email replies. Maximum length is 262,144 characters. Blank or null removes the account override. */
  branded_email_layout?: string | null;
};

export type InboxCreateWebWidgetChannelPayload = {
  type: "web_widget";
  /** URL at which the widget will be loaded */
  website_url: string;
  /** Welcome title to be displayed on the widget */
  welcome_title?: string;
  /** Welcome tagline to be displayed on the widget */
  welcome_tagline?: string;
  /** A Hex-color string used to customize the widget */
  widget_color?: string;
  /** Expected reply time shown on the widget */
  reply_time?: "in_a_few_minutes" | "in_a_few_hours" | "in_a_day";
  /** Enable the pre-chat form before starting a conversation */
  pre_chat_form_enabled?: boolean;
  /** Pre-chat form configuration */
  pre_chat_form_options?: { [key: string]: unknown };
  /** Continue conversations over email when the contact leaves the website */
  continuity_via_email?: boolean;
  /** Require HMAC verification for contacts using the widget */
  hmac_mandatory?: boolean;
  /** Comma-separated list of domains where the widget is allowed to load */
  allowed_domains?: string;
  /** Enabled widget feature flags */
  selected_feature_flags?: ("attachments" | "emoji_picker" | "end_conversation" | "use_inbox_avatar_for_bot" | "allow_mobile_webview")[];
};

export type InboxCreateApiChannelPayload = {
  type: "api";
  /** Webhook URL for API channel inbox callbacks */
  webhook_url?: string;
  /** Require HMAC verification for incoming API channel messages */
  hmac_mandatory?: boolean;
  /** Additional attributes stored on contacts created through the API channel */
  additional_attributes?: { [key: string]: unknown };
};

export type InboxCreateEmailChannelPayload = {
  type: "email";
  /** Email address for the inbox */
  email: string;
  /** Enable IMAP for inbound emails */
  imap_enabled?: boolean;
  /** IMAP login username */
  imap_login?: string;
  /** IMAP login password */
  imap_password?: string;
  /** IMAP server address */
  imap_address?: string;
  /** IMAP server port */
  imap_port?: number;
  /** Enable SSL for IMAP */
  imap_enable_ssl?: boolean;
  /** IMAP authentication method */
  imap_authentication?: string;
  /** Enable SMTP for outbound emails */
  smtp_enabled?: boolean;
  /** SMTP login username */
  smtp_login?: string;
  /** SMTP login password */
  smtp_password?: string;
  /** SMTP server address */
  smtp_address?: string;
  /** SMTP server port */
  smtp_port?: number;
  /** SMTP HELO domain */
  smtp_domain?: string;
  /** Automatically enable STARTTLS for SMTP */
  smtp_enable_starttls_auto?: boolean;
  /** Enable SSL/TLS for SMTP */
  smtp_enable_ssl_tls?: boolean;
  /** OpenSSL certificate verification mode for SMTP */
  smtp_openssl_verify_mode?: string;
  /** SMTP authentication method */
  smtp_authentication?: string;
  /** Email provider */
  provider?: string;
  /** Whether the inbox is verified for sending emails */
  verified_for_sending?: boolean;
};

export type InboxCreateLineChannelPayload = {
  type: "line";
  /** LINE channel ID */
  line_channel_id: string;
  /** LINE channel secret */
  line_channel_secret: string;
  /** LINE channel access token */
  line_channel_token: string;
};

export type InboxCreateTelegramChannelPayload = {
  type: "telegram";
  /** Telegram bot token */
  bot_token: string;
};

export type InboxCreateWhatsappChannelPayload = { type: "whatsapp"; phone_number: string; provider: "whatsapp_cloud"; provider_config: { api_key: string; phone_number_id: string; business_account_id: string; app_secret: string } } | { type: "whatsapp"; phone_number: string; provider?: "default"; provider_config: { api_key: string } };

export type InboxCreateSmsChannelPayload = {
  type: "sms";
  /** SMS phone number */
  phone_number: string;
  /** Bandwidth OAuth configuration. New SMS inboxes require client credentials. */
  provider_config: { account_id: string; application_id: string; client_id: string; client_secret: string };
};

export type InboxUpdateWebWidgetChannelPayload = {
  /** URL at which the widget will be loaded */
  website_url?: string;
  /** Welcome title to be displayed on the widget */
  welcome_title?: string;
  /** Welcome tagline to be displayed on the widget */
  welcome_tagline?: string;
  /** A Hex-color string used to customize the widget */
  widget_color?: string;
  /** Expected reply time shown on the widget */
  reply_time?: "in_a_few_minutes" | "in_a_few_hours" | "in_a_day";
  /** Enable the pre-chat form before starting a conversation */
  pre_chat_form_enabled?: boolean;
  /** Pre-chat form configuration */
  pre_chat_form_options?: { [key: string]: unknown };
  /** Continue conversations over email when the contact leaves the website */
  continuity_via_email?: boolean;
  /** Require HMAC verification for contacts using the widget */
  hmac_mandatory?: boolean;
  /** Comma-separated list of domains where the widget is allowed to load */
  allowed_domains?: string;
  /** Enabled widget feature flags */
  selected_feature_flags?: ("attachments" | "emoji_picker" | "end_conversation" | "use_inbox_avatar_for_bot" | "allow_mobile_webview")[];
};

export type InboxUpdateApiChannelPayload = {
  /** Webhook URL for API channel inbox callbacks */
  webhook_url?: string;
  /** Require HMAC verification for incoming API channel messages */
  hmac_mandatory?: boolean;
  /** Additional attributes stored on contacts created through the API channel */
  additional_attributes?: { [key: string]: unknown };
};

export type InboxUpdateEmailChannelPayload = {
  /** Email address for the inbox */
  email?: string;
  /** Enable IMAP for inbound emails */
  imap_enabled?: boolean;
  /** IMAP login username */
  imap_login?: string;
  /** IMAP login password */
  imap_password?: string;
  /** IMAP server address */
  imap_address?: string;
  /** IMAP server port */
  imap_port?: number;
  /** Enable SSL for IMAP */
  imap_enable_ssl?: boolean;
  /** IMAP authentication method */
  imap_authentication?: string;
  /** Enable SMTP for outbound emails */
  smtp_enabled?: boolean;
  /** SMTP login username */
  smtp_login?: string;
  /** SMTP login password */
  smtp_password?: string;
  /** SMTP server address */
  smtp_address?: string;
  /** SMTP server port */
  smtp_port?: number;
  /** SMTP HELO domain */
  smtp_domain?: string;
  /** Automatically enable STARTTLS for SMTP */
  smtp_enable_starttls_auto?: boolean;
  /** Enable SSL/TLS for SMTP */
  smtp_enable_ssl_tls?: boolean;
  /** OpenSSL certificate verification mode for SMTP */
  smtp_openssl_verify_mode?: string;
  /** SMTP authentication method */
  smtp_authentication?: string;
  /** Email provider */
  provider?: string;
  /** Whether the inbox is verified for sending emails */
  verified_for_sending?: boolean;
};

export type InboxUpdateLineChannelPayload = {
  /** LINE channel ID */
  line_channel_id?: string;
  /** LINE channel secret */
  line_channel_secret?: string;
  /** LINE channel access token */
  line_channel_token?: string;
};

export type InboxUpdateTelegramChannelPayload = {
  /** Telegram bot token */
  bot_token?: string;
};

export type InboxUpdateWhatsappChannelPayload = {
  /** WhatsApp phone number */
  phone_number?: string;
  /** WhatsApp provider. `default` is supported only for existing deprecated 360dialog setups. */
  provider?: "whatsapp_cloud" | "default";
  /** WhatsApp provider configuration. Cloud channels use `api_key`, `phone_number_id`, `business_account_id`, and `app_secret`; legacy 360dialog channels use `api_key`. */
  provider_config?: { api_key?: string; phone_number_id?: string; business_account_id?: string; app_secret?: string };
};

export type InboxUpdateSmsChannelPayload = {
  /** SMS phone number */
  phone_number?: string;
  /** Provider-specific SMS configuration */
  provider_config?: { [key: string]: unknown };
};

export type TeamCreateUpdatePayload = {
  /** The name of the team */
  name?: string;
  /** The description of the team */
  description?: string;
  /** If this setting is turned on, the system would automatically assign the conversation to an agent in the team while assigning the conversation to a team */
  allow_auto_assign?: boolean;
  /** An emoji or icon shown next to the team */
  icon?: string;
  /** The color used for the team icon */
  icon_color?: string;
};

export type LabelCreateUpdatePayload = {
  /** The label title */
  title?: string;
  /** A short description for the label */
  description?: string;
  /** Hex color code for the label */
  color?: string;
  /** Whether the label should appear in the sidebar */
  show_on_sidebar?: boolean;
};

export type CustomFilterCreateUpdatePayload = {
  /** The name of the custom filter */
  name?: string;
  /** The description about the custom filter */
  type?: "conversation" | "contact" | "report";
  /** A query that needs to be saved as a custom filter */
  query?: { [key: string]: unknown };
};

export type WebhookCreateUpdatePayload = {
  /** The url where the events should be sent */
  url?: string;
  /** The name of the webhook */
  name?: string;
  /** The events you want to subscribe to. */
  subscriptions?: ("conversation_created" | "conversation_status_changed" | "conversation_updated" | "message_created" | "message_updated" | "contact_created" | "contact_updated" | "webwidget_triggered" | "conversation_typing_on" | "conversation_typing_off" | "article_created" | "article_updated" | "article_deleted")[];
};

export type IntegrationsHookCreatePayload = {
  /** The ID of app for which integration hook is being created */
  app_id?: number;
  /** The inbox ID, if the hook is an inbox hook */
  inbox_id?: number;
  /** The status of the integration (0 for inactive, 1 for active) */
  status?: number;
  /** The settings required by the integration */
  settings?: { [key: string]: unknown };
};

export type IntegrationsHookUpdatePayload = {
  /** The status of the integration (0 for inactive, 1 for active) */
  status?: number;
  /** The settings required by the integration */
  settings?: { [key: string]: unknown };
};

export type AutomationRuleCreateUpdatePayload = {
  /** Rule name */
  name?: string;
  /** The description about the automation and actions */
  description?: string;
  /** The event when you want to execute the automation actions */
  event_name?: "conversation_created" | "conversation_updated" | "conversation_resolved" | "message_created";
  /** Enable/disable automation rule */
  active?: boolean;
  /** Array of actions which you want to perform when condition matches, e.g add label support if message contains content help. */
  actions?: ({ [key: string]: unknown })[];
  /** Array of conditions on which conversation filter would work, e.g message content contains text help. */
  conditions?: ({ [key: string]: unknown })[];
};

export type PortalCreateUpdatePayload = {
  /** Header color for help-center in hex format */
  color?: string;
  /** Custom domain to display help center. */
  custom_domain?: string;
  /** Help center header */
  header_text?: string;
  /** link to main dashboard */
  homepage_link?: string;
  /** Name for the portal */
  name?: string;
  /** Page title for the portal */
  page_title?: string;
  /** Slug for the portal to display in link */
  slug?: string;
  /** Status to check if portal is live */
  archived?: boolean;
  /** Configuration about supporting locales */
  config?: { [key: string]: unknown };
};

export type CategoryCreateUpdatePayload = {
  /** The name of the category */
  name?: string;
  /** A description for the category */
  description?: string;
  /** Category position in the portal list to sort */
  position?: number;
  /** The category slug used in the URL */
  slug?: string;
  /** The locale of the category */
  locale?: string;
  /** The icon of the category as a string (emoji) */
  icon?: string;
  /** To define parent category, e.g product documentation has multiple level features in sales category or in engineering category. */
  parent_category_id?: number;
  /** To associate similar categories to each other, e.g same category of product documentation in different languages */
  associated_category_id?: number;
};

export type ArticleCreateUpdatePayload = {
  /** The title of the article */
  title?: string;
  /** The slug of the article */
  slug?: string;
  /** article position in category */
  position?: number;
  /** The text content. */
  content?: string;
  /** The description of the article */
  description?: string;
  /** The category id of the article */
  category_id?: number;
  /** The author agent id of the article */
  author_id?: number;
  /** To associate similar articles to each other, e.g to provide the link for the reference. */
  associated_article_id?: number;
  /** The status of the article. 0 for draft, 1 for published, 2 for archived */
  status?: number;
  /** The locale of the article */
  locale?: string;
  /** Use for search */
  meta?: { [key: string]: unknown };
};

export type ExtendedContact = Contact & { id?: number; availability_status?: "online" | "offline" };

export type ContactBase = GenericId & Contact;

export type ContactLabels = {
  /** Array of labels */
  payload?: (string)[];
};

export type ConversationList = {
  data?: { meta?: { mine_count?: number; unassigned_count?: number; assigned_count?: number; all_count?: number }; payload?: (GenericId & Conversation & { meta?: { sender?: { additional_attributes?: { [key: string]: unknown }; availability_status?: string; email?: string | null; id?: number; name?: string; phone_number?: string | null; blocked?: boolean; identifier?: string | null; thumbnail?: string | null; custom_attributes?: { [key: string]: unknown }; last_activity_at?: number; created_at?: number }; channel?: string; assignee?: User; hmac_verified?: boolean; participant_ids?: (number)[] } })[] };
};

export type ConversationShow = Conversation & { meta?: { sender?: { additional_attributes?: { [key: string]: unknown }; availability_status?: string; email?: string | null; id?: number; name?: string; phone_number?: string | null; blocked?: boolean; identifier?: string | null; thumbnail?: string | null; custom_attributes?: { [key: string]: unknown }; last_activity_at?: number; created_at?: number }; channel?: string; assignee?: User; hmac_verified?: boolean; participant_ids?: (number)[] } };

export type ConversationLabels = {
  /** Array of labels */
  payload?: (string)[];
};

export type AccountSummary = {
  avg_first_response_time?: string;
  avg_resolution_time?: string;
  conversations_count?: number;
  incoming_messages_count?: number;
  outgoing_messages_count?: number;
  resolutions_count?: number;
  previous?: { avg_first_response_time?: string; avg_resolution_time?: string; conversations_count?: number; incoming_messages_count?: number; outgoing_messages_count?: number; resolutions_count?: number };
};

export type AgentConversationMetrics = {
  id?: number;
  name?: string;
  email?: string;
  thumbnail?: string;
  availability?: string;
  metric?: { open?: number; unattended?: number };
};

/** Channel summary report containing conversation counts grouped by channel type and status. Available in version 4.10.0+. */
export type ChannelSummary = { [key: string]: { open?: number; resolved?: number; pending?: number; snoozed?: number; total?: number } | undefined };

/** First response time distribution report grouped by channel type. Shows the count of conversations with first response times in different time buckets. */
export type FirstResponseTimeDistribution = { [key: string]: { "0-1h"?: number; "1-4h"?: number; "4-8h"?: number; "8-24h"?: number; "24h+"?: number } | undefined };

/** Inbox-label matrix report showing the count of conversations for each inbox-label combination. */
export type InboxLabelMatrix = {
  /** List of inboxes included in the report */
  inboxes?: ({ id?: number; name?: string })[];
  /** List of labels included in the report */
  labels?: ({ id?: number; title?: string })[];
  /** 2D array where matrix[i][j] represents the count of conversations in inboxes[i] with labels[j] */
  matrix?: ((number)[])[];
};

/** Outgoing messages count report grouped by entity (agent, team, inbox, or label). */
export type OutgoingMessagesCount = ({ id?: number; name?: string; outgoing_messages_count?: number })[];

/** Inbox summary report containing conversation statistics grouped by inbox. */
export type InboxSummary = ({ id?: number; conversations_count?: number; resolved_conversations_count?: number; avg_resolution_time?: number | null; avg_first_response_time?: number | null; avg_reply_time?: number | null })[];

/** Agent summary report containing conversation statistics grouped by agent. */
export type AgentSummary = ({ id?: number; conversations_count?: number; resolved_conversations_count?: number; avg_resolution_time?: number | null; avg_first_response_time?: number | null; avg_reply_time?: number | null })[];

/** Team summary report containing conversation statistics grouped by team. */
export type TeamSummary = ({ id?: number; conversations_count?: number; resolved_conversations_count?: number; avg_resolution_time?: number | null; avg_first_response_time?: number | null; avg_reply_time?: number | null })[];

export type ContactMeta = {
  /** Total number of contacts */
  count?: number;
  /** Current page number */
  current_page?: string | number;
};

export type ContactInbox = {
  /** Source identifier for the contact inbox */
  source_id?: string;
  inbox?: { id?: number; avatar_url?: string; channel_id?: number; name?: string; channel_type?: string; provider?: string | null };
};

export type ContactListItem = {
  /** The object containing additional attributes related to the contact */
  additional_attributes?: { city?: string; country?: string; country_code?: string | null; created_at_ip?: string };
  /** Availability status of the contact */
  availability_status?: "online" | "offline";
  /** The email address of the contact */
  email?: string | null;
  /** The ID of the contact */
  id?: number;
  /** The name of the contact */
  name?: string;
  /** The phone number of the contact */
  phone_number?: string | null;
  /** Whether the contact is blocked */
  blocked?: boolean;
  /** The identifier of the contact */
  identifier?: string | null;
  /** The thumbnail of the contact */
  thumbnail?: string;
  /** The custom attributes of the contact */
  custom_attributes?: { [key: string]: unknown };
  /** Timestamp of last activity */
  last_activity_at?: number | null;
  /** Timestamp when contact was created */
  created_at?: number;
  /** List of inboxes associated with this contact */
  contact_inboxes?: (ContactInbox)[];
};

export type ContactsListResponse = {
  meta?: ContactMeta;
  /** List of contacts */
  payload?: (ContactListItem)[];
};

export type ContactShowResponse = {
  payload?: ContactListItem;
};

export type ContactConversationsResponse = {
  /** List of conversations for the contact */
  payload?: (Conversation & { meta?: { sender?: { additional_attributes?: { [key: string]: unknown }; availability_status?: string; email?: string | null; id?: number; name?: string; phone_number?: string | null; blocked?: boolean; identifier?: string | null; thumbnail?: string | null; custom_attributes?: { [key: string]: unknown }; last_activity_at?: number; created_at?: number }; channel?: string; assignee?: User; hmac_verified?: boolean; participant_ids?: (number)[] } })[];
};

export type ContactableInboxesResponse = {
  /** List of contactable inboxes for the contact */
  payload?: (ContactInbox)[];
};

export type ReportingEvent = {
  /** ID of the reporting event */
  id?: number;
  /** Name of the event (e.g., first_response, resolution, reply_time) */
  name?: string;
  /** Value of the metric in seconds */
  value?: number;
  /** Value of the metric in seconds, calculated only for business hours */
  value_in_business_hours?: number;
  /** The timestamp when the event started */
  event_start_time?: string;
  /** The timestamp when the event ended */
  event_end_time?: string;
  /** ID of the account */
  account_id?: number;
  /** ID of the conversation */
  conversation_id?: number | null;
  /** ID of the inbox */
  inbox_id?: number | null;
  /** ID of the user/agent */
  user_id?: number | null;
  /** The timestamp when the reporting event was created */
  created_at?: string;
  /** The timestamp when the reporting event was last updated */
  updated_at?: string;
};

export type ReportingEventMeta = {
  /** Total number of reporting events */
  count?: number;
  /** Current page number */
  current_page?: number;
  /** Total number of pages */
  total_pages?: number;
};

export type ReportingEventsListResponse = {
  meta?: ReportingEventMeta;
  /** List of reporting events */
  payload?: (ReportingEvent)[];
};

export type Campaign = {
  /** Account-scoped campaign ID. Use this value in campaign API paths. */
  id?: number;
  title?: string;
  description?: string | null;
  account_id?: number;
  inbox?: Inbox;
  /** Sender details, or an empty object when no sender is assigned. */
  sender?: { [key: string]: unknown };
  message?: string;
  template_params?: { [key: string]: unknown } | null;
  campaign_status?: "active" | "processing" | "completed";
  /** Derived from the inbox type; website campaigns are ongoing and supported messaging campaigns are one-off. */
  campaign_type?: "ongoing" | "one_off";
  enabled?: boolean;
  /** Scheduled time in Unix seconds. Only present for one-off campaigns. */
  scheduled_at?: number;
  /** Start time in Unix seconds. Only present for one-off campaigns. */
  started_at?: number | null;
  /** Completion time in Unix seconds. Only present for one-off campaigns. */
  completed_at?: number | null;
  /** Audience for a one-off campaign. Only present for one-off campaigns. */
  audience?: unknown[] | null;
  trigger_rules?: { [key: string]: unknown };
  trigger_only_during_business_hours?: boolean;
  created_at?: string;
  updated_at?: string;
};

export type CampaignFields = {
  /** Campaign title. */
  title?: string;
  /** Internal description of the campaign. */
  description?: string | null;
  /** ID of an inbox in this account. Supported inbox types are Website, Twilio SMS, SMS, and WhatsApp. */
  inbox_id?: number;
  /** ID of a user in this account to use as the campaign sender. */
  sender_id?: number | null;
  /** Campaign message content. */
  message?: string;
  /** Whether an ongoing website campaign is enabled. This does not cancel a scheduled one-off campaign. */
  enabled?: boolean;
  /** Scheduled time for a one-off campaign, as an ISO 8601 timestamp with timezone. Defaults to the current time when omitted; website campaigns ignore this field. Responses return Unix seconds instead. */
  scheduled_at?: string;
  /** Required when creating a one-off SMS or WhatsApp campaign. Provide at least one label from this account. Contacts matching any selected label are included. When updating, omit this field to retain the existing audience. */
  audience?: ({ type: "Label"; id: number })[];
  /** Website campaign trigger rules. Defaults to an empty object and can be omitted for a one-off campaign. */
  trigger_rules?: { [key: string]: unknown };
  /** Restrict an ongoing website campaign to inbox business hours. */
  trigger_only_during_business_hours?: boolean;
  template_params?: CampaignWhatsappTemplateParams;
};

export type CampaignCreatePayload = {
  /** Choose the variant matching the inbox referenced by inbox_id. The channel type is stored on the inbox and cannot be inferred from this request by a schema validator. These variants describe the inputs needed for delivery; creation can accept incomplete inputs without guaranteeing that the campaign will send. */
  campaign: CampaignFields & { [key: string]: unknown } & { trigger_rules: { url: string } } | { [key: string]: unknown } | { [key: string]: unknown };
};

export type CampaignUpdatePayload = {
  campaign: CampaignFields;
};

export type CampaignWhatsappTemplateParams = {
  /** Name of the approved template in the selected inbox's message_templates. */
  name: string;
  /** Language code matching that template in the selected inbox. */
  language: string;
  /** Template namespace, when present in the selected template. */
  namespace?: string;
  /** Category of the selected template. */
  category?: string;
  /** Values for the selected template's variables, grouped by component. Supply all parameters needed by that template. May be omitted for a template without variables. Body keys use positional numbers or the template's named parameters. Liquid expressions such as {{ contact.name }} are rendered separately for each recipient. */
  processed_params?: { body?: { [key: string]: string | undefined }; header?: { [key: string]: unknown }; footer?: { [key: string]: string | undefined }; buttons?: ({ [key: string]: unknown })[] };
};

export type DataExport = {
  id: number;
  name: string;
  data_type: "contacts" | "conversations";
  status: "pending" | "processing" | "completed" | "failed";
  /** Validated body options with default columns filled in and duplicate columns removed. */
  export_options: { [key: string]: unknown };
  processed_records: number;
  total_records?: number | null;
  error_message?: string | null;
  initiated_by?: { [key: string]: unknown } | null;
  created_at?: string;
  updated_at?: string;
  started_at?: string | null;
  completed_at?: string | null;
  artifacts_expired_at?: string | null;
  stalled?: boolean;
  downloadable: boolean;
  /** Whether the legacy contact rerun endpoint can start a new export from this entry. */
  can_rerun?: boolean;
  file_format?: "csv" | "zip";
  can_retry?: boolean;
  expires_at?: string | null;
};

export type ContactExportOptions = {
  data_type?: "contacts";
  /** Contact column names to export. Omitted or empty uses the default columns. */
  column_names?: (string)[];
  /** Contact filters, using the same format as POST /contacts/filter. A non-empty payload takes precedence over label. */
  payload?: ({ attribute_key: string; attribute_model?: string | null; filter_operator: string; query_operator?: string | null; custom_attribute_type?: string | null; values: (string | number | boolean)[]; timezone?: string })[];
  /** An existing account label to select contacts when payload is absent or empty. Empty selects all resolved contacts. */
  label?: string;
  /** Display name for the selection. Does not filter contacts. */
  scope_name?: string;
};

export type ConversationExportOptions = {
  data_type: "conversations";
  /** Ordered columns. The first must be conversation_display_id. Captain and SLA fields require the corresponding account feature. */
  columns?: ("conversation_display_id" | "created_at" | "last_activity_at" | "last_resolved_at" | "inbox_name" | "team_name" | "assignee_name" | "contact_name" | "status" | "priority" | "labels" | "contact_id" | "channel" | "contact_phone_number" | "contact_email" | "contact_country" | "first_reply_at" | "first_response_time_seconds" | "resolution_time_seconds" | "avg_next_response_time_seconds" | "last_captain_handoff_at" | "sla_policy_name" | "sla_status")[];
  include_message_history?: boolean;
  /** Combine fields with AND, choices inside a field with OR. Use none for an unset optional choice. Creation date bounds are UTC. */
  filters?: { created_at?: { gte?: string; lt?: string }; inbox_ids?: (number)[]; assignee_ids?: (number | "none")[]; team_ids?: (number | "none")[]; label_ids?: (number | "none")[]; statuses?: ("open" | "resolved" | "pending" | "snoozed")[]; priorities?: ("urgent" | "high" | "medium" | "low" | "none")[] };
};

export type DataExportPage = {
  payload: (DataExport)[];
  has_more: boolean;
  capacity?: { limit: number; in_use: number };
};
