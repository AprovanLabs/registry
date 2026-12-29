/** A [User](/concepts/users) represents an individual in your system who can receive notifications through Knock. Users are the most common recipients of notifications and are always referenced by your internal identifier. */
export type User = {
  /** The typename of the schema. */
  __typename: string;
  /** A URL for the avatar of the user. */
  avatar?: string | null;
  /** The creation date of the user from your system. */
  created_at?: string | null;
  /** The primary email address for the user. */
  email?: string | null;
  /** The unique identifier of the user. */
  id: string;
  /** Display name of the user. */
  name?: string | null;
  /** The [E.164](https://www.twilio.com/docs/glossary/what-e164) phone number of the user (required for SMS channels). */
  phone_number?: string | null;
  /** The timezone of the user. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients). */
  timezone?: string | null;
  /** The timestamp when the resource was last updated. */
  updated_at: string;
  [key: string]: unknown;
};

/** A paginated list of feed items. */
export type UserInAppFeedResponse = {
  /** The list of feed items in the user's feed. */
  entries: (InAppFeedItem)[];
  /** The metadata for the user's feed. */
  meta: { __typename: string; total_count: number; unread_count: number; unseen_count: number };
  page_info: PageInfo;
  /** Additional variables for the feed item. */
  vars: { [key: string]: unknown };
};

/** A request to set a preference set for a recipient. */
export type PreferenceSetRequest = {
  /** Controls how the preference set is persisted. 'replace' will completely replace the preference set, 'merge' will merge with existing preferences. */
  __persistence_strategy__?: "merge" | "replace";
  /** An object where the key is the category and the values are the preference settings for that category. */
  categories?: { [key: string]: PreferenceSetWorkflowCategorySetting | undefined } | unknown;
  /** An object where the key is the channel type and the values are the preference settings for that channel type. */
  channel_types?: PreferenceSetChannelTypes | unknown;
  /** An object where the key is the channel ID and the values are the preference settings for that channel ID. */
  channels?: PreferenceSetChannels | unknown;
  /** Whether the recipient is subscribed to commercial communications. When false, the recipient will not receive commercial workflow notifications. Can also be set to a settings object with conditions that are evaluated at notification send time. */
  commercial_subscribed?: boolean | PreferenceSetCommercialSubscribedSetting | unknown;
  /** An object where the key is the workflow key and the values are the preference settings for that workflow. */
  workflows?: { [key: string]: PreferenceSetWorkflowCategorySetting | undefined } | unknown;
};

/** The response from a Slack provider request, containing a list of channels. */
export type ChannelsForSlackProviderResponse = {
  /** Paginate through collections of data by setting the cursor parameter to a next_cursor attribute returned by a previous request's response_metadata. Default value fetches the first "page" of the collection. */
  next_cursor: string | null;
  /** List of Slack channels. */
  slack_channels: ({ context_team_id: string; id: string; is_im: boolean; is_private: boolean; name: string })[];
};

/** An audience member. */
export type AudienceMember = {
  /** The typename of the schema. */
  __typename: string;
  /** Timestamp when the resource was created. */
  added_at: string;
  /** The unique identifier for the tenant. */
  tenant?: string | null;
  user: User;
  /** The unique identifier of the user. */
  user_id: string;
};

/** A subscription object. */
export type Subscription = {
  /** The typename of the schema. */
  __typename: string;
  /** Timestamp when the resource was created. */
  inserted_at: string;
  object: Object;
  /** The custom properties associated with the subscription relationship. */
  properties?: { [key: string]: unknown } | null;
  recipient: Recipient;
  /** The timestamp when the resource was last updated. */
  updated_at: string;
};

/** A reference to a recipient, either a user identifier (string) or an object reference (ID, collection). */
export type RecipientReference = string | { collection?: string; id?: string };

/** An request to set a tenant inline. */
export type InlineTenantRequest = string | TenantRequest;

/** A list of schedules. */
export type SchedulesResponse = (Schedule)[];

/** A tenant entity. */
export type Tenant = {
  /** The typename of the schema. */
  __typename: string;
  /** The unique identifier for the tenant. */
  id: string;
  /** An optional name for the tenant. */
  name?: string | null;
  /** The settings for the tenant. Includes branding and preference set. */
  settings?: { branding?: { dark_icon_url?: string | null; dark_logo_url?: string | null; dark_primary_color?: string | null; dark_primary_color_contrast?: string | null; icon_url?: string | null; logo_url?: string | null; primary_color?: string | null; primary_color_contrast?: string | null } | null; preference_set?: PreferenceSet | unknown } | null;
  [key: string]: unknown;
};

/** A signed preference center URL and token for a user. */
export type PreferenceCenterSignedUrlResponse = {
  /** The signed JWT token for the preference center, usable as the `/p/{token}` path segment. */
  token: string;
  /** The full URL to the preference center for the user. */
  url: string;
};

/** When invoked using a specific workflow key and cancellation key, will cancel any queued workflow runs associated with that key/cancellation key pair. Can optionally provide one or more recipients to scope the request to. */
export type CancelWorkflowRequest = {
  /** A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations. */
  cancellation_key: string;
  /** A list of recipients to cancel the notification for. If omitted, cancels for all recipients associated with the cancellation key. */
  recipients?: (RecipientReference)[] | null;
};

/** A response for a list of guides. */
export type GuidesResponse = {
  /** A list of guides. */
  entries: ({ __typename?: string; activation_url_patterns?: ({ directive?: string; pathname?: string; search?: string })[]; activation_url_rules?: ({ argument?: string; directive?: string; operator?: string; variable?: string })[]; active?: boolean; bypass_global_group_limit?: boolean; channel_id?: string; dashboard_url?: string; id?: string; inserted_at?: string; key?: string; semver?: string; steps?: ({ content?: { [key: string]: unknown }; message?: { archived_at?: string | null; id?: string | null; interacted_at?: string | null; link_clicked_at?: string | null; read_at?: string | null; seen_at?: string | null }; ref?: string; schema_key?: string; schema_semver?: string; schema_variant_key?: string })[]; type?: string; updated_at?: string })[];
  /** A map of guide group keys to their last display timestamps. */
  guide_group_display_logs: { [key: string]: string | undefined };
  /** A list of guide groups with their display sequences and intervals. */
  guide_groups: ({ __typename?: string; display_interval?: number; display_sequence?: (string)[]; inserted_at?: string; key?: string; updated_at?: string })[];
  /** Markers for guides the user is not eligible to see. */
  ineligible_guides: ({ key: string; message: string; reason: "guide_not_active" | "marked_as_archived" | "target_conditions_not_met" | "not_in_target_audience" })[];
};

/** A set of parameters to inline-identify a user with. Inline identifying the user will ensure that the user is available before the request is executed in Knock. It will perform an upsert for the user you're supplying, replacing any properties specified. */
export type InlineIdentifyUserRequest = {
  /** A URL for the avatar of the user. */
  avatar?: string | null;
  /** Channel-specific information that's needed to deliver a notification to an end provider. */
  channel_data?: InlineChannelDataRequest | null;
  /** The creation date of the user from your system. */
  created_at?: string | null;
  /** The primary email address for the user. */
  email?: string | null;
  /** The unique identifier of the user. */
  id: string;
  /** The locale of the user. Used for [message localization](/concepts/translations). */
  locale?: string | null;
  /** Display name of the user. */
  name?: string | null;
  /** The [E.164](https://www.twilio.com/docs/glossary/what-e164) phone number of the user (required for SMS channels). */
  phone_number?: string | null;
  /** A set of preferences for the user. */
  preferences?: InlinePreferenceSetRequest | null;
  /** The timezone of the user. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients). */
  timezone?: string | null;
  [key: string]: unknown;
};

/** The content of an SMS message. */
export type MessageSmsContent = {
  /** The typename of the schema. */
  __typename: string;
  /** The content body of the SMS message. */
  body: string;
  /** The phone number the SMS was sent to. */
  to: string;
};

/** Channel preferences. */
export type PreferenceSetChannels = { [key: string]: boolean | PreferenceSetChannelSetting | undefined };

/** A set of settings for the commercial subscribed preference. Currently, this can only be a list of conditions to apply. */
export type PreferenceSetCommercialSubscribedSetting = {
  /** A list of conditions to apply to the commercial subscribed preference. */
  conditions: (Condition)[];
};

/** Microsoft Teams token connection. */
export type MsTeamsTokenConnection = {
  /** An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections. */
  knock_tenant_id?: string | null;
  /** Microsoft Teams channel ID. */
  ms_teams_channel_id?: string | null;
  /** Microsoft Teams team ID. */
  ms_teams_team_id?: string | null;
  /** Microsoft Teams tenant ID. */
  ms_teams_tenant_id?: string | null;
  /** Microsoft Teams user ID. */
  ms_teams_user_id?: string | null;
};

/** A custom [Object](/concepts/objects) entity which belongs to a collection. */
export type InlineIdentifyObjectRequest = {
  /** An optional set of [channel data](/managing-recipients/setting-channel-data) for the object. This is a list of `ChannelData` objects. */
  channel_data?: InlineChannelDataRequest | unknown;
  /** The collection this object belongs to. */
  collection: string;
  /** Timestamp when the resource was created. */
  created_at?: string | null;
  /** Unique identifier for the object. */
  id: string;
  /** An optional name for the object. */
  name?: string | null;
  /** An optional set of [preferences](/concepts/preferences) for the object. */
  preferences?: InlinePreferenceSetRequest | unknown;
  [key: string]: unknown;
};

/** A tenant to be set in the system. You can supply any additional properties on the tenant object. */
export type TenantRequest = {
  /** The channel data for the tenant. */
  channel_data?: unknown | InlineChannelDataRequest;
  /** The unique identifier for the tenant. */
  id: string;
  /** An optional name for the tenant. */
  name?: string | null;
  /** The preferences for the tenant. */
  preferences?: unknown | InlinePreferenceSetRequest;
  /** The settings for the tenant. Includes branding and preference set. */
  settings?: { branding?: { dark_icon_url?: string | null; dark_logo_url?: string | null; dark_primary_color?: string | null; dark_primary_color_contrast?: string | null; icon_url?: string | null; logo_url?: string | null; primary_color?: string | null; primary_color_contrast?: string | null }; preference_set?: unknown | PreferenceSetRequest };
  [key: string]: unknown;
};

/** Microsoft Teams incoming webhook connection. */
export type MsTeamsIncomingWebhookConnection = {
  /** Microsoft Teams incoming webhook. */
  incoming_webhook: { url: string };
  /** An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections. */
  knock_tenant_id?: string | null;
};

/** The response from a Microsoft Teams provider request, containing a list of teams. */
export type TeamsForMsTeamsProviderResponse = {
  /** List of Microsoft Teams teams. */
  ms_teams_teams: ({ description?: string | null; displayName: string; id: string })[];
  /** [OData param](https://learn.microsoft.com/en-us/graph/query-parameters) passed to the Microsoft Graph API to retrieve the next page of results. */
  skip_token: string | null;
};

/** Inline set preferences for a recipient, where the key is the preference set id. Preferences that are set inline will be merged into any existing preferences rather than replacing them. */
export type InlinePreferenceSetRequest = { [key: string]: PreferenceSetRequest | undefined };

/** An activity associated with a workflow trigger request. Messages produced after a [batch step](/designing-workflows/batch-function) can be associated with one or more activities. Non-batched messages will always be associated with a single activity. */
export type Activity = {
  /** The typename of the schema. */
  __typename?: string;
  /** The actor who performed the activity. */
  actor?: Recipient | unknown;
  /** The workflow trigger `data` payload associated with the activity. */
  data?: { [key: string]: unknown } | null;
  /** Unique identifier for the activity. */
  id?: string;
  /** Timestamp when the activity was created. */
  inserted_at?: string;
  recipient?: Recipient;
  /** Timestamp when the activity was last updated. */
  updated_at?: string;
};

/** The preference center configuration data containing the rows to display. */
export type PreferenceCenterConfigData = {
  /** The body text displayed below the title. */
  body: string;
  /** An ordered list of rows to display in the preference center. */
  rows: (PreferenceCenterConfigRow)[];
  /** Whether the account name should be displayed in the preference center. */
  show_account_name?: boolean;
  /** The title displayed at the top of the preference center. */
  title: string;
};

/** A request to identify a list of users. */
export type BulkIdentifyUsersRequest = {
  /** A list of users. */
  users: (InlineIdentifyUserRequest)[];
};

/** A set of parameters to merge one user into another. */
export type MergeUserRequest = {
  /** The user ID to merge from. */
  from_user_id: string;
};

/** AWS SNS push channel data. */
export type AwssnsPushChannelDataTargetArNsOnly = {
  /** A list of platform endpoint ARNs. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html). */
  target_arns: (string)[];
};

/** A request to create a schedule. */
export type CreateSchedulesRequest = {
  /** A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action. */
  actor?: RecipientRequest | unknown;
  /** An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs. */
  data?: { [key: string]: unknown } | null;
  /** The ending date and time for the schedule. */
  ending_at?: string | null;
  /** The recipients to set the schedule for. Limited to 100 recipients per request. */
  recipients: (RecipientRequest)[];
  /** The repeat rule for the schedule. */
  repeats?: (ScheduleRepeatRule)[];
  /** The starting date and time for the schedule. */
  scheduled_at?: string | null;
  /** The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant. */
  tenant?: InlineTenantRequest | unknown;
  /** The key of the workflow. */
  workflow: string;
};

/** A message event. Occurs when a message [delivery or engagement status](/send-notifications/message-statuses) changes. */
export type MessageEvent = {
  /** The typename of the schema. */
  __typename: string;
  /** The data associated with the message event. Only present for some event types. */
  data?: { [key: string]: unknown } | null;
  /** The unique identifier for the message event. */
  id: string;
  /** Timestamp when the event was created. */
  inserted_at: string;
  recipient: RecipientReference;
  /** The type of event that occurred. */
  type: "message.created" | "message.queued" | "message.sent" | "message.not_sent" | "message.delivered" | "message.delivery_attempted" | "message.undelivered" | "message.bounced" | "message.complaint" | "message.read" | "message.unread" | "message.seen" | "message.unseen" | "message.archived" | "message.unarchived" | "message.interacted" | "message.link_clicked";
};

/** A request to upsert subscriptions for many groups of 1 subscribed-to object, N subscriber recipients. */
export type BulkUpsertSubscriptionsRequest = {
  /** A nested list of subscriptions. */
  subscriptions: ({ id: string; properties?: { [key: string]: unknown } | null; recipients: (RecipientRequest)[] })[];
};

/** A request to mark a message as interacted with. */
export type MessageInteractedRequest = {
  /** Metadata about the interaction. */
  metadata?: { [key: string]: unknown };
};

/** Pagination information for a list of resources. */
export type PageInfo = {
  /** The typename of the schema. */
  __typename: string;
  /** The cursor to fetch entries after. */
  after?: string | null;
  /** The cursor to fetch entries before. */
  before?: string | null;
  /** The number of items per page (defaults to 50). */
  page_size: number;
};

/** Workflow or category preferences within a preference set */
export type PreferenceSetWorkflowCategorySetting = boolean | { channel_types?: PreferenceSetChannelTypes | unknown; channels?: PreferenceSetChannels | unknown; conditions?: (Condition)[] | null };

/** A paginated list of users. */
export type ListUsersResponse = {
  /** A list of users. */
  entries?: (User)[];
  page_info?: PageInfo;
};

/** A paginated list of messages. */
export type ListMessagesResponse = {
  /** A list of messages. */
  items: (Message)[];
  page_info: PageInfo;
};

/** Describes how the workflow was triggered. */
export type WorkflowRecipientRunTriggerSource = {
  /** The key of the audience that triggered the workflow. */
  audience_key?: string | null;
  /** The cancellation key provided when the workflow was triggered via the API. */
  cancellation_key?: string | null;
  /** The ID of the schedule that triggered the workflow. */
  schedule_id?: string | null;
  /** The type of trigger source. One of `api`, `audience`, `schedule`, `broadcast`, `workflow_step`, `integration`, or `rehearsal`. */
  type: "api" | "audience" | "schedule" | "broadcast" | "workflow_step" | "integration" | "rehearsal";
};

/** A request to mark a guide as archived. */
export type GuideArchivedRequest = {
  /** The unique identifier for the channel. */
  channel_id: string;
  /** The unique identifier for the guide. */
  guide_id: string;
  /** The key of the guide. */
  guide_key: string;
  /** The step reference of the guide. */
  guide_step_ref: string;
  /** Whether the guide is final. */
  is_final?: boolean;
  /** The tenant ID of the guide. */
  tenant?: string;
  /** Whether the guide bypasses its guide group's throttle settings. When true, archiving the guide does not open a new throttle window. */
  unthrottled?: boolean;
};

/** A response containing a list of schedules. */
export type ListSchedulesResponse = {
  /** A list of schedules. */
  entries: (Schedule)[];
  page_info: PageInfo;
};

/** A set of settings for a channel type. Currently, this can only be a list of conditions to apply. */
export type PreferenceSetChannelTypeSetting = {
  /** A list of conditions to apply to a channel type. */
  conditions: (Condition)[];
};

/** The preference center configuration for an environment. Controls whether the preference center is enabled and defines the rows displayed in the UI. */
export type PreferenceCenterConfigWithMetadata = {
  /** The name of the account that the preference center is associated with. */
  account_name: string | null;
  /** The branding for the preference center, sourced from public environment variables. */
  branding: PreferenceCenterBrandingConfig & { dark?: PreferenceCenterBrandingConfig };
  config: PreferenceCenterConfigData;
  /** Whether the preference center is enabled for this environment. */
  enabled: boolean;
  /** Whether Knock branding is required in the preference center. */
  knock_branding_required?: boolean;
  /** A display label for the user that the preference center is associated with, resolved as email, then user id. */
  user_email: string | null;
};

/** An event that occurred during a workflow recipient run. */
export type WorkflowRecipientRunEvent = {
  /** The typename of the schema. */
  __typename: string;
  /** The attempt number of the workflow recipient run event. Increments for each retry. */
  attempt?: number;
  /** Event-specific data associated with the event. */
  data?: { [key: string]: unknown } | null;
  /** The type of event that occurred. */
  event: string;
  /** The unique identifier for the event. */
  id: string;
  /** Timestamp when the resource was created. */
  inserted_at: string;
  /** Whether the event represents a successful or error state. */
  status: "ok" | "error";
  /** The reference of the workflow step associated with this event. */
  step_ref?: string | null;
  /** The type of workflow step associated with this event. */
  step_type?: string | null;
};

/** Channel type preferences. */
export type PreferenceSetChannelTypes = {
  /** Whether the channel type is enabled for the preference set. */
  chat?: boolean | PreferenceSetChannelTypeSetting;
  /** Whether the channel type is enabled for the preference set. */
  email?: boolean | PreferenceSetChannelTypeSetting;
  /** Whether the channel type is enabled for the preference set. */
  http?: boolean | PreferenceSetChannelTypeSetting;
  /** Whether the channel type is enabled for the preference set. */
  in_app_feed?: boolean | PreferenceSetChannelTypeSetting;
  /** Whether the channel type is enabled for the preference set. */
  push?: boolean | PreferenceSetChannelTypeSetting;
  /** Whether the channel type is enabled for the preference set. */
  sms?: boolean | PreferenceSetChannelTypeSetting;
};

/** A request to delete a schedule. */
export type DeleteSchedulesRequest = {
  /** A list of schedule IDs. */
  schedule_ids: (string)[];
};

/** A set of parameters to set an object with. Does not include the object id or collection. */
export type SetObjectRequest = {
  channel_data?: InlineChannelDataRequest;
  /** The locale of the object. Used for [message localization](/concepts/translations). */
  locale?: string | null;
  /** An optional name for the object. */
  name?: string | null;
  preferences?: InlinePreferenceSetRequest;
  /** The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients). */
  timezone?: string | null;
  [key: string]: unknown;
};

/** The branding for the preference center, sourced from public environment variables. */
export type PreferenceCenterBrandingConfig = {
  /** The icon URL for the preference center. Must point to a valid image with an image MIME type. */
  icon_url?: string | null;
  /** The logo URL for the preference center. Must point to a valid image with an image MIME type. */
  logo_url?: string | null;
  /** The primary color for the preference center, provided as a hex value. */
  primary_color?: string | null;
  /** The primary color contrast for the preference center, provided as a hex value. */
  primary_color_contrast?: string | null;
};

/** Updates message statuses in a specified channel. Use the `channel_id` parameter to target the channel and the `status` parameter to define what the status should be changed to (e.g. `archive`, `unarchive`). Apply to all messages or use filters to target a subset. For in-app channels, messages can be updated indefinitely via this operation. For all other channel types, messages outside the account's retention window will not be updated as part of this operation. */
export type BulkUpdateMessagesForChannelRequest = {
  /** Limits the results to messages with the given archived status. */
  archived?: "exclude" | "include" | "only";
  /** Limits the results to messages with the given delivery status. */
  delivery_status?: "queued" | "sent" | "delivered" | "delivery_attempted" | "undelivered" | "not_sent" | "bounced";
  /** Limits the results to messages with the given engagement status. */
  engagement_status?: "seen" | "unseen" | "read" | "unread" | "archived" | "unarchived" | "link_clicked" | "interacted";
  /** Limits the results to messages that have a tenant or not. */
  has_tenant?: boolean;
  /** Limits the results to messages inserted after the given date. */
  newer_than?: string;
  /** Limits the results to messages inserted before the given date. */
  older_than?: string;
  /** Limits the results to messages with the given recipient IDs. */
  recipient_ids?: (string)[];
  /** Limits the results to messages with the given tenant IDs. */
  tenants?: (string)[];
  /** Limits the results to only messages that were generated with the given data. See [trigger data filtering](/api-reference/overview/trigger-data-filtering) for more information. */
  trigger_data?: string;
  /** Limits the results to messages with the given workflow keys. */
  workflows?: (string)[];
};

/** A response for a guide action. */
export type GuideActionResponse = {
  /** The status of a guide's action. */
  status: string;
};

/** A request to delete users in bulk. */
export type BulkDeleteUsersRequest = {
  /** A list of user IDs. */
  user_ids: (string)[];
};

/** A custom [Object](/concepts/objects) entity which belongs to a collection. */
export type Object = {
  /** The typename of the schema. */
  __typename: string;
  /** The collection this object belongs to. */
  collection: string;
  /** Timestamp when the resource was created. */
  created_at?: string | null;
  /** Unique identifier for the object. */
  id: string;
  /** The custom properties associated with the object. */
  properties?: { [key: string]: unknown };
  /** The timestamp when the resource was last updated. */
  updated_at: string;
};

/** A request to trigger a notification workflow. */
export type TriggerWorkflowRequest = {
  /** A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action. */
  actor?: RecipientRequest | unknown;
  /** A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations. */
  cancellation_key?: string | null;
  /** An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs. */
  data?: { [key: string]: unknown } | null;
  /** The recipients to trigger the workflow for. Can inline identify users, objects, or use a list of user IDs. Limited to 1,000 recipients. */
  recipients: (RecipientRequest)[];
  /** Optional settings that control how this workflow trigger is executed. */
  settings?: { sandbox_mode?: boolean | null; skip_delay?: boolean | null } | null;
  /** The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant. */
  tenant?: InlineTenantRequest | unknown;
};

/** Push channel data. */
export type PushChannelDataTokensOnly = {
  /** A list of push channel tokens. */
  tokens: (string)[];
};

/** The repeat rule for the schedule. */
export type ScheduleRepeatRule = {
  /** The typename of the schema. */
  __typename?: string;
  /** The day of the month to repeat the schedule. */
  day_of_month?: number | null;
  /** The days of the week to repeat the schedule. */
  days?: ("mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun")[] | null;
  /** The frequency of the schedule. */
  frequency: "daily" | "weekly" | "monthly" | "hourly";
  /** The hour of the day to repeat the schedule. */
  hours?: number | null;
  /** The interval of the schedule. */
  interval?: number;
  /** The minute of the hour to repeat the schedule. */
  minutes?: number | null;
};

/** Discord incoming webhook connection. */
export type DiscordIncomingWebhookConnection = {
  /** Discord incoming webhook object. */
  incoming_webhook: { url: string };
  /** An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections. */
  knock_tenant_id?: string | null;
};

/** A request to remove a list of audience members. */
export type RemoveAudienceMembersRequest = {
  /** A list of audience members to remove. You can remove up to 1,000 members per request. */
  members: (AudienceMemberRequest)[];
};

/** The response for the user's feed settings. */
export type UserInAppFeedSettingsResponse = {
  /** Features configuration for the user's feed. */
  features: { branding_required: boolean };
};

/** A tenant to be set in the system. You can supply any additional properties on the tenant object. */
export type SetTenantRequest = {
  /** The channel data for the tenant. */
  channel_data?: unknown | InlineChannelDataRequest;
  /** An optional name for the tenant. */
  name?: string | null;
  /** The settings for the tenant. Includes branding and preference set. */
  settings?: { branding?: { icon_url?: string | null; logo_url?: string | null; primary_color?: string | null; primary_color_contrast?: string | null }; preference_set?: unknown | PreferenceSetRequest };
  [key: string]: unknown;
};

/** A reference to a recipient object. */
export type ObjectReference = {
  /** The collection the recipient object belongs to. */
  collection?: string;
  /** An identifier for the recipient object. */
  id?: string;
};

/** A request to mark a guide as interacted with. */
export type GuideInteractedRequest = {
  /** The unique identifier for the channel. */
  channel_id: string;
  /** The unique identifier for the guide. */
  guide_id: string;
  /** The key of the guide. */
  guide_key: string;
  /** The step reference of the guide. */
  guide_step_ref: string;
  /** Metadata about the interaction. */
  metadata?: { [key: string]: unknown };
  /** The tenant ID of the guide. */
  tenant?: string;
};

/** The response from triggering a workflow. */
export type NotifyResponse = {
  /** This value allows you to track individual messages associated with this trigger request. */
  result_id: string;
};

/** A request to bulk create schedules. Accepts a list of schedules to create. Each schedule must have a single recipient. The recipients do not have to be unique. */
export type BulkCreateSchedulesRequest = {
  /** A list of schedules. */
  schedules: ({ actor?: RecipientRequest | unknown; data?: { [key: string]: unknown } | null; ending_at?: string | null; recipient?: RecipientRequest; repeats?: (ScheduleRepeatRule)[]; scheduled_at?: string | null; tenant?: InlineTenantRequest | unknown; workflow: string })[];
};

/** The content of an email message. */
export type MessageEmailContent = {
  /** The typename of the schema. */
  __typename: string;
  /** The BCC email addresses. */
  bcc?: string | null;
  /** The CC email addresses. */
  cc?: string | null;
  /** The sender's email address. */
  from: string;
  /** The HTML body of the email message. */
  html_body: string;
  /** The reply-to email address. */
  reply_to?: string | null;
  /** The subject line of the email message. */
  subject_line: string;
  /** The text body of the email message. */
  text_body: string;
  /** The recipient's email address. */
  to: string;
};

/** Slack channel data. */
export type SlackChannelData = {
  /** List of Slack channel connections. */
  connections: (SlackTokenConnection | SlackIncomingWebhookConnection)[];
  /** A Slack connection token. */
  token?: { access_token: string | null } | null;
};

/** Push channel data. */
export type PushChannelDataDevicesOnly = {
  /** A list of devices. Each device contains a token, and optionally a locale and timezone. */
  devices: ({ locale?: string | null; timezone?: string | null; token: string })[];
};

/** A preference set represents a specific set of notification preferences for a recipient. A recipient can have multiple preference sets. */
export type PreferenceSet = {
  /** An object where the key is the category and the values are the preference settings for that category. */
  categories?: { [key: string]: PreferenceSetWorkflowCategorySetting | undefined } | unknown;
  /** An object where the key is the channel type and the values are the preference settings for that channel type. */
  channel_types?: PreferenceSetChannelTypes | unknown;
  /** An object where the key is the channel ID and the values are the preference settings for that channel ID. */
  channels?: PreferenceSetChannels | unknown;
  /** Whether the recipient is subscribed to commercial communications. When false, the recipient will not receive commercial workflow notifications. Can also be set to a settings object with conditions that are evaluated at notification send time. */
  commercial_subscribed?: boolean | PreferenceSetCommercialSubscribedSetting | unknown;
  /** Unique identifier for the preference set. */
  id: string;
  /** An object where the key is the workflow key and the values are the preference settings for that workflow. */
  workflows?: { [key: string]: PreferenceSetWorkflowCategorySetting | undefined } | unknown;
};

/** A Slack connection token. */
export type SlackTokenConnection = {
  /** A Slack access token. */
  access_token?: string | null;
  /** A Slack channel ID from the Slack provider. */
  channel_id?: string | null;
  /** Slack channel name. */
  channel_name?: string | null;
  /** An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections. */
  knock_tenant_id?: string | null;
  /** A Slack user ID from the Slack provider. */
  user_id?: string | null;
};

/** Specifies a recipient in a request. This can either be a user identifier (string), an inline user request (object), or an inline object request, which is determined by the presence of a `collection` property. */
export type RecipientRequest = string | InlineIdentifyUserRequest | InlineIdentifyObjectRequest;

/** A block in a message in a chat. */
export type Block = {
  /** The actual content of the block. */
  content: string;
  /** The name of the block for identification. */
  name: string;
  /** The type of block in a message in a chat (text or markdown). */
  type: "text" | "markdown";
};

/** A response containing a list of subscriptions. */
export type SubscriptionsResponse = (Subscription)[];

/** A message delivery log response. */
export type MessageDeliveryLogResponse = {
  /** The body content that was received with the response. */
  body?: string | { [key: string]: unknown };
  /** The headers that were received with the response. */
  headers?: { [key: string]: unknown } | null;
  /** The HTTP status code of the response. */
  status?: number;
};

/** The content of an in-app feed message. */
export type MessageInAppFeedContent = {
  /** The typename of the schema. */
  __typename: string;
  /** The blocks of the message in an app feed. */
  blocks: (MessageInAppFeedContentBlock | MessageInAppFeedButtonSetBlock)[];
};

/** The response from a Microsoft Teams provider request, containing a list of channels. */
export type ChannelsForMsTeamsProviderResponse = {
  /** List of Microsoft Teams channels. */
  ms_teams_channels: ({ createdDateTime?: string; description?: string | null; displayName: string; id: string; isArchived?: boolean; membershipType?: string })[];
};

/** A message delivery log response. */
export type ListMessageDeliveryLogsResponse = {
  /** Returns a paginated list of delivery logs from the downstream provider for the specified message. For Knock in-app channels, the delivery logs will always be an empty list. */
  items: (MessageDeliveryLog)[];
  page_info: PageInfo;
};

/** A Slack connection incoming webhook. */
export type SlackIncomingWebhookConnection = {
  /** A Slack connection incoming webhook. */
  incoming_webhook: { url: string };
  /** An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections. */
  knock_tenant_id?: string | null;
};

/** Push channel data. */
export type PushChannelDataFull = {
  /** A list of devices. Each device contains a token, and optionally a locale and timezone. */
  devices: ({ locale?: string | null; timezone?: string | null; token: string })[];
  /** A list of push channel tokens. */
  tokens: (string)[];
};

/** A request to trigger a notification workflow. */
export type NotifyRequest = {
  actor: RecipientReference;
  /** A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations. */
  cancellation_key?: string | null;
  /** An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs. */
  data?: { [key: string]: unknown } | null;
  /** The key of the workflow to trigger. */
  name: string;
  /** A list of recipients. */
  recipients: (RecipientReference)[];
};

/** The response from a Microsoft Teams auth check request. */
export type MsTeamsAuthCheckResponse = {
  /** A Microsoft Teams connection object. */
  connection: { ms_teams_tenant_id?: string | null; ok: boolean; reason?: string | null };
};

/** An audience member. */
export type AudienceMemberRequest = {
  /** The unique identifier for the tenant. */
  tenant?: string | null;
  /** A user object. At minimum must contain an `id` property. */
  user: InlineIdentifyUserRequest;
};

/** The response from a Slack auth check request. */
export type SlackAuthCheckResponse = {
  /** A Slack connection object. */
  connection: { ok: boolean; reason?: string | null };
};

/** An in-app feed message in a user's feed. */
export type InAppFeedItem = {
  /** The typename of the schema. */
  __typename: string;
  /** List of activities associated with this feed item. */
  activities: (Activity)[];
  /** List of actors associated with this feed item. */
  actors: (Recipient)[];
  /** Timestamp when the feed item was archived. */
  archived_at?: string | null;
  /** Content blocks that make up the feed item. */
  blocks: (MessageInAppFeedContentBlock | MessageInAppFeedButtonSetBlock)[];
  /** Timestamp when the feed item was clicked. */
  clicked_at?: string | null;
  /** Additional data associated with the feed item. */
  data: { [key: string]: unknown } | null;
  /** Unique identifier for the feed. */
  id: string;
  /** Timestamp when the resource was created. */
  inserted_at: string;
  /** Timestamp when the feed item was interacted with. */
  interacted_at?: string | null;
  /** Timestamp when a link within the feed item was clicked. */
  link_clicked_at?: string | null;
  /** Timestamp when the feed item was marked as read. */
  read_at?: string | null;
  /** Timestamp when the feed item was marked as seen. */
  seen_at?: string | null;
  /** Source information for the feed item. */
  source: { __typename: string; categories: (string)[]; key: string; version_id: string };
  /** Tenant ID that the feed item belongs to. */
  tenant: string | null;
  /** Total number of activities related to this feed item. */
  total_activities: number;
  /** Total number of actors related to this feed item. */
  total_actors: number;
  /** The timestamp when the resource was last updated. */
  updated_at: string;
};

/** A schedule represents a recurring workflow execution. */
export type Schedule = {
  /** The typename of the schema. */
  __typename?: string;
  /** A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action. */
  actor?: Recipient | unknown;
  /** An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs. */
  data?: { [key: string]: unknown } | null;
  /** Unique identifier for the schedule. */
  id: string;
  /** Timestamp when the resource was created. */
  inserted_at: string;
  /** The last occurrence of the schedule. */
  last_occurrence_at?: string | null;
  /** The next occurrence of the schedule. */
  next_occurrence_at?: string | null;
  recipient: Recipient;
  /** The repeat rule for the schedule. */
  repeats: (ScheduleRepeatRule)[];
  /** The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant. */
  tenant?: string | null;
  /** The timestamp when the resource was last updated. */
  updated_at: string;
  /** The workflow the schedule is applied to. */
  workflow: string;
};

/** A set of parameters to identify a user with. Does not include the user ID, as that's specified elsewhere in the request. You can supply any additional properties you'd like to upsert for the user. */
export type IdentifyUserRequest = {
  /** A URL for the avatar of the user. */
  avatar?: string | null;
  /** Channel-specific information that's needed to deliver a notification to an end provider. */
  channel_data?: InlineChannelDataRequest | null;
  /** The creation date of the user from your system. */
  created_at?: string | null;
  /** The primary email address for the user. */
  email?: string | null;
  /** The locale of the user. Used for [message localization](/concepts/translations). */
  locale?: string | null;
  /** Display name of the user. */
  name?: string | null;
  /** The [E.164](https://www.twilio.com/docs/glossary/what-e164) phone number of the user (required for SMS channels). */
  phone_number?: string | null;
  /** A set of preferences for the user. */
  preferences?: InlinePreferenceSetRequest | null;
  /** The timezone of the user. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients). */
  timezone?: string | null;
  [key: string]: unknown;
};

/** The response from setting a tenant. */
export type SetTenantResponse = Tenant;

/** A paginated list of workflow recipient runs. */
export type ListWorkflowRecipientRunsResponse = {
  /** A list of workflow recipient runs. */
  items: (WorkflowRecipientRun)[];
  page_info: PageInfo;
};

/** A response containing a list of subscriptions. */
export type ListSubscriptionsResponse = {
  /** A list of subscriptions. */
  entries: (Subscription)[];
  page_info: PageInfo;
};

/** The content of a message. */
export type MessageContents = {
  /** The typename of the schema. */
  __typename: string;
  /** Content data specific to the channel type. */
  data: MessageEmailContent | MessageSmsContent | MessagePushContent | MessageChatContent | MessageInAppFeedContent;
  /** Timestamp when the message content was created. */
  inserted_at: string;
  /** The unique identifier for the message content. */
  message_id: string;
};

/** Returns a paginated list of `activities` associated with a given message. For messages produced after a [batch step](/designing-workflows/batch-function), this will contain one or more activities. Non-batched messages will always return a single activity. */
export type ListActivitiesResponse = {
  /** A list of activities. */
  items: (Activity)[];
  page_info: PageInfo;
};

/** A request to update a schedule. */
export type UpdateSchedulesRequest = {
  /** A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action. */
  actor?: RecipientReference | unknown;
  /** An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs. */
  data?: { [key: string]: unknown } | null;
  /** The ending date and time for the schedule. */
  ending_at?: string | null;
  /** The repeat rule for the schedule. */
  repeats?: (ScheduleRepeatRule)[];
  /** A list of schedule IDs. */
  schedule_ids: (string)[];
  /** The starting date and time for the schedule. */
  scheduled_at?: string | null;
  /** The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant. */
  tenant?: InlineTenantRequest | unknown;
};

/** A button set block in a message in an app feed. */
export type MessageInAppFeedButtonSetBlock = {
  /** A list of buttons in an in app feed message. */
  buttons: ({ action: string; label: string; name: string })[];
  /** The name of the button set in a message in an app feed. */
  name: string;
  /** The type of block in a message in an app feed. */
  type: "button_set";
};

/** The content of a chat message. */
export type MessageChatContent = {
  /** The typename of the schema. */
  __typename: string;
  /** The channel data connection from the recipient to the underlying provider. */
  connection: { [key: string]: unknown };
  /** Additional metadata associated with the chat message. */
  metadata?: { [key: string]: unknown } | null;
  /** The template structure for the chat message. */
  template: { blocks?: (Block)[] | null; json_content?: { [key: string]: unknown } | null; summary?: string | null };
};

/** Returns a paginated list of [delivery and engagement](/send-notifications/message-statuses) events for the specified message. */
export type ListMessageEventsResponse = {
  /** A list of message events. */
  items: (MessageEvent)[];
  page_info: PageInfo;
};

/** A request to delete subscriptions for many groups of 1 subscribed-to object, N subscriber recipients. */
export type BulkDeleteSubscriptionsRequest = {
  /** A nested list of subscriptions. */
  subscriptions: ({ id: string; recipients: (RecipientReference)[] })[];
};

/** A request to add a list of audience members. */
export type AddAudienceMembersRequest = {
  /** A list of audience members to add. You can add up to 1,000 members per request. */
  members: (AudienceMemberRequest)[];
};

/** Push channel data. */
export type MessagePushContent = {
  /** The typename of the schema. */
  __typename: string;
  /** The content body of the push notification. */
  body: string;
  /** Additional data payload for the push notification. */
  data?: { [key: string]: unknown } | null;
  /** The title of the push notification. */
  title: string;
  /** The device token to send the push notification to. */
  token: string;
};

/** The response from triggering a workflow. */
export type TriggerWorkflowResponse = {
  /** This value allows you to track individual messages associated with this trigger request. */
  workflow_run_id: string;
};

/** A request to upsert subscriptions for a set of recipients. */
export type UpsertSubscriptionsRequest = {
  /** The custom properties associated with the subscription relationship. */
  properties?: { [key: string]: unknown } | null;
  /** The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time. */
  recipients: (RecipientRequest)[];
};

/** A request to reset a guide's engagement state. */
export type GuideResetRequest = {
  /** The key of the guide. */
  guide_key: string;
  /** The tenant ID of the guide. */
  tenant?: string;
};

/** Request to update the status of multiple messages in batch. */
export type BatchMessagesStatusRequest = {
  /** The message IDs to update the status of. */
  message_ids: (string)[];
};

/** A response containing a list of tenants. */
export type ListTenantsResponse = {
  /** A list of tenants. */
  entries: (Tenant)[];
  page_info: PageInfo;
};

/** Discord channel data. */
export type DiscordChannelData = {
  /** List of Discord channel connections. */
  connections: (DiscordChannelConnection | DiscordIncomingWebhookConnection)[];
};

/** A recipient of a notification, which is either a user or an object. */
export type Recipient = User | Object;

/** When invoked using a specific workflow key and cancellation key, will cancel any queued workflow runs associated with that key/cancellation key pair. Can optionally provide one or more recipients to scope the request to. */
export type CancelRequest = {
  /** A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations. */
  cancellation_key: string;
  /** The key of the workflow to cancel. */
  name: string;
  /** A list of recipients to cancel the notification for. If omitted, cancels for all recipients associated with the cancellation key. */
  recipients?: (RecipientReference)[];
};

/** Represents a single message that was generated by a workflow for a given channel. */
export type Message = {
  /** The typename of the schema. */
  __typename: string;
  /** One or more actors that are associated with this message. Note: this is a list that can contain up to 10 actors if the message is produced from a [batch](/designing-workflows/batch-function). */
  actors?: (RecipientReference)[];
  /** Timestamp when the message was archived. */
  archived_at?: string | null;
  /** A configured channel, which is a way to route messages to a provider. */
  channel?: { created_at: string; id: string; key?: string | null; name?: string | null; provider: string; type: "email" | "in_app" | "in_app_feed" | "in_app_guide" | "sms" | "push" | "chat" | "http"; updated_at: string };
  /** Deprecated, use channel.id instead. */
  channel_id: string;
  /** Timestamp when the message was clicked. */
  clicked_at?: string | null;
  /** Data associated with the message’s workflow run. Includes the workflow trigger request’s `data` payload merged with any additional data returned by a [fetch function](/designing-workflows/fetch-function). For messages produced after a [batch step](/designing-workflows/batch-function), includes the payload `data` from the most-recent trigger request (the final `activity` in the batch). */
  data?: { [key: string]: unknown } | null;
  /** A list of engagement statuses. */
  engagement_statuses: ("seen" | "read" | "interacted" | "link_clicked" | "archived")[];
  /** The unique identifier for the message. */
  id: string;
  /** Timestamp when the resource was created. */
  inserted_at: string;
  /** Timestamp when the message was interacted with. */
  interacted_at?: string | null;
  /** Timestamp when a link in the message was clicked. */
  link_clicked_at?: string | null;
  /** The metadata associated with the message. */
  metadata?: { [key: string]: unknown } | null;
  /** Timestamp when the message was read. */
  read_at?: string | null;
  recipient: RecipientReference;
  /** The destination the message was delivered to, captured at send time. Email channels carry `email`/`name`; chat channels carry the destination `channel_id` or `user_id`, or `via_incoming_webhook`. Null when no snapshot was captured. */
  recipient_snapshot?: { channel_id?: string | null; email?: string | null; name?: string | null; user_id?: string | null; via_incoming_webhook?: boolean | null } | null;
  /** Timestamp when the message was scheduled to be sent. */
  scheduled_at?: string | null;
  /** Timestamp when the message was seen. */
  seen_at?: string | null;
  /** The workflow or guide that triggered the message. */
  source: { __typename: string; branch_path?: ({ branch_id: string; step_ref: string; step_type: string })[] | null; categories: (string)[]; key: string; step_ref?: string | null; type?: "broadcast" | "workflow" | "guide"; version_id: string; workflow_recipient_run_id?: string | null; workflow_run_id?: string | null };
  /** The message delivery status. */
  status: "queued" | "sent" | "delivered" | "delivery_attempted" | "undelivered" | "not_sent" | "bounced";
  /** The ID of the `tenant` associated with the message. Only present when a `tenant` is provided on a workflow trigger request. */
  tenant?: string | null;
  /** The timestamp when the resource was last updated. */
  updated_at: string;
  /** The key of the workflow that generated the message. */
  workflow?: string | null;
};

/** A set of settings for a specific channel. Currently, this can only be a list of conditions to apply. */
export type PreferenceSetChannelSetting = {
  /** A list of conditions to apply to a specific channel. */
  conditions: (Condition)[];
};

/** A single workflow recipient run with its events. */
export type WorkflowRecipientRunDetail = WorkflowRecipientRun & { events: (WorkflowRecipientRunEvent)[] };

/** A request to mark a guide as seen. */
export type GuideSeenRequest = {
  /** The unique identifier for the channel. */
  channel_id: string;
  /** The content of the guide. */
  content: { [key: string]: unknown };
  /** The data of the guide. */
  data?: { [key: string]: unknown };
  /** The unique identifier for the guide. */
  guide_id: string;
  /** The key of the guide. */
  guide_key: string;
  /** The step reference of the guide. */
  guide_step_ref: string;
  /** The tenant ID of the guide. */
  tenant?: string;
};

/** A paginated list of audience members. */
export type ListAudienceMembersResponse = {
  /** A list of audience members. */
  entries: (AudienceMember)[];
  /** Pagination information for a list of resources. */
  page_info: PageInfo & { limit: number; total_count: number | null };
};

/** A custom [Object](/concepts/objects) entity which belongs to a collection. */
export type BulkSetObjectRequest = {
  /** An optional set of [channel data](/managing-recipients/setting-channel-data) for the object. This is a list of `ChannelData` objects. */
  channel_data?: InlineChannelDataRequest | unknown;
  /** Timestamp when the resource was created. */
  created_at?: string | null;
  /** Unique identifier for the object. */
  id: string;
  /** An optional name for the object. */
  name?: string | null;
  /** An optional set of [preferences](/concepts/preferences) for the object. */
  preferences?: InlinePreferenceSetRequest | unknown;
  [key: string]: unknown;
};

/** A preference row in the preference center configuration. */
export type PreferenceCenterConfigRow = {
  /** The list of channel types this preference is scoped to. An empty list (or `null`) means the preference applies to all channel types. Present for `workflow`, `category`, and `channel_types` types. */
  channel_types?: ("email" | "in_app" | "in_app_feed" | "in_app_guide" | "sms" | "push" | "chat" | "http")[] | null;
  /** A description shown below the preference row name. */
  description?: string;
  /** The category name, workflow key, or channel ID this row controls (e.g. `marketing`, `new-project-mentions`, or a channel UUID). Present for `workflow`, `channel`, and `category` types. */
  identifier?: string | null;
  /** The display name of the preference row. */
  name: string;
  /** The type of this preference row. `workflow` targets a workflow, `channel` targets a specific channel, `category` targets a workflow category, `channel_types` controls per-channel-type opt-in/out, and `commercial_subscribed` is the commercial notification toggle. */
  type: "workflow" | "channel" | "category" | "channel_types" | "commercial_subscribed";
};

/** A message delivery log contains a `request` from Knock to a downstream provider and the `response` that was returned. */
export type MessageDeliveryLog = {
  /** The typename of the schema. */
  __typename: string;
  /** The ID of the environment in which the message delivery occurred. */
  environment_id: string;
  /** The unique identifier for the message delivery log. */
  id: string;
  /** Timestamp when the message delivery log was created. */
  inserted_at: string;
  request: MessageDeliveryLogRequest;
  response: MessageDeliveryLogResponse;
  /** The name of the service that processed the delivery. */
  service_name: string;
};

/** A request to set preferences for a set of users in bulk. */
export type BulkSetUserPreferencesRequest = {
  preferences: BulkPreferenceSetRequest;
  /** A list of user IDs. */
  user_ids: (string)[];
};

/** A preference set to apply in a bulk operation. Replaces the specified set by default. Set `__persistence_strategy__` to `merge` to preserve unspecified preferences. */
export type BulkPreferenceSetRequest = {
  /** Controls how the preference set is persisted. 'replace' will completely replace the preference set, 'merge' will merge with existing preferences. */
  __persistence_strategy__?: "merge" | "replace";
  /** An object where the key is the category and the values are the preference settings for that category. */
  categories?: { [key: string]: PreferenceSetWorkflowCategorySetting | undefined } | unknown;
  /** An object where the key is the channel type and the values are the preference settings for that channel type. */
  channel_types?: PreferenceSetChannelTypes | unknown;
  /** An object where the key is the channel ID and the values are the preference settings for that channel ID. */
  channels?: PreferenceSetChannels | unknown;
  /** Whether the recipient is subscribed to commercial communications. When false, the recipient will not receive commercial workflow notifications. Can also be set to a settings object with conditions that are evaluated at notification send time. */
  commercial_subscribed?: boolean | PreferenceSetCommercialSubscribedSetting | unknown;
  /** Identifier for the preference set to update. Can be `default` or a tenant ID. */
  id?: string;
  /** An object where the key is the workflow key and the values are the preference settings for that workflow. */
  workflows?: { [key: string]: PreferenceSetWorkflowCategorySetting | undefined } | unknown;
};

/** A request to set tenants in bulk. */
export type BulkSetTenantsRequest = {
  /** The tenants to be upserted. */
  tenants: (InlineTenantRequest)[];
};

/** OneSignal channel data. */
export type OneSignalChannelDataPlayerIdsOnly = {
  /** A list of OneSignal player IDs. */
  player_ids: (string)[];
};

/** A request to set channel data for a type of channel inline. */
export type InlineChannelDataRequest = { [key: string]: PushChannelDataTokensOnly | PushChannelDataDevicesOnly | AwssnsPushChannelDataTargetArNsOnly | AwssnsPushChannelDataDevicesOnly | OneSignalChannelDataPlayerIdsOnly | SlackChannelData | MsTeamsChannelData | DiscordChannelData | undefined };

/** A request to set channel data for a type of channel. */
export type ChannelDataRequest = {
  /** Channel data for a given channel type. */
  data: PushChannelDataTokensOnly | PushChannelDataDevicesOnly | AwssnsPushChannelDataTargetArNsOnly | AwssnsPushChannelDataDevicesOnly | OneSignalChannelDataPlayerIdsOnly | SlackChannelData | MsTeamsChannelData | DiscordChannelData;
};

/** A request to mark a guide as unarchived. */
export type GuideUnarchivedRequest = {
  /** The key of the guide. */
  guide_key: string;
  /** The tenant ID of the guide. */
  tenant?: string;
};

/** A paginated list of objects in a collection. */
export type ListObjectsResponse = {
  /** A list of objects. */
  entries: (Object)[];
  page_info: PageInfo;
};

/** A condition to be evaluated. */
export type Condition = {
  /** The argument value to compare against in the condition. */
  argument: string | null;
  /** The operator to use in the condition evaluation. */
  operator: "equal_to" | "not_equal_to" | "greater_than" | "less_than" | "greater_than_or_equal_to" | "less_than_or_equal_to" | "contains" | "not_contains" | "empty" | "not_empty" | "exists" | "not_exists" | "contains_all" | "not_contains_all" | "is_timestamp" | "is_not_timestamp" | "is_timestamp_on_or_after" | "is_timestamp_before" | "is_timestamp_on_or_after_date" | "is_timestamp_before_date" | "is_timestamp_between" | "is_between" | "is_audience_member" | "is_not_audience_member";
  /** The variable to be evaluated in the condition. */
  variable: string;
};

/** A bulk operation entity. */
export type BulkOperation = {
  /** The typename of the schema. */
  __typename: string;
  /** Timestamp when the bulk operation was completed. */
  completed_at?: string | null;
  /** The number of failed operations. */
  error_count?: number;
  /** A list of items that failed to be processed. */
  error_items?: ({ collection?: string | null; id: string })[];
  /** The estimated total number of rows to process. */
  estimated_total_rows: number;
  /** Timestamp when the bulk operation failed. */
  failed_at?: string | null;
  /** Unique identifier for the bulk operation. */
  id: string;
  /** Timestamp when the resource was created. */
  inserted_at: string;
  /** The name of the bulk operation. */
  name: string;
  /** The number of rows processed so far. */
  processed_rows: number;
  /** The URI to the bulk operation's progress. */
  progress_path?: string;
  /** Timestamp when the bulk operation was started. */
  started_at?: string | null;
  /** The status of the bulk operation. */
  status: "queued" | "processing" | "completed" | "failed";
  /** The number of successful operations. */
  success_count: number;
  /** The timestamp when the resource was last updated. */
  updated_at: string;
};

/** Microsoft Teams channel data. */
export type MsTeamsChannelData = {
  /** List of Microsoft Teams connections. */
  connections: (MsTeamsTokenConnection | MsTeamsIncomingWebhookConnection)[];
  /** Microsoft Teams tenant ID. */
  ms_teams_tenant_id?: string | null;
};

/** A request to delete subscriptions for a set of recipients. */
export type DeleteSubscriptionsRequest = {
  /** The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time. */
  recipients: (RecipientReference)[];
};

/** AWS SNS push channel data. */
export type AwssnsPushChannelDataFull = {
  /** A list of devices. Each device contains a target_arn, and optionally a locale and timezone. */
  devices: ({ locale?: string | null; target_arn: string; timezone?: string | null })[];
  /** A list of platform endpoint ARNs. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html). */
  target_arns: (string)[];
};

/** A message delivery log request. */
export type MessageDeliveryLogRequest = {
  /** The body content that was sent with the request. */
  body?: string | { [key: string]: unknown };
  /** The headers that were sent with the request. */
  headers?: { [key: string]: unknown } | null;
  /** The host to which the request was sent. */
  host?: string;
  /** The HTTP method used for the request. */
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  /** The path of the URL that was requested. */
  path?: string;
  /** The query string of the URL that was requested. */
  query?: string | null;
};

/** Channel data for a given channel type. */
export type ChannelData = {
  /** The typename of the schema. */
  __typename: string;
  /** The unique identifier for the channel. */
  channel_id: string;
  /** Channel data for a given channel type. */
  data: PushChannelDataFull | AwssnsPushChannelDataFull | OneSignalChannelDataPlayerIdsOnly | SlackChannelData | MsTeamsChannelData | DiscordChannelData;
  /** The type of provider. */
  provider?: "push_fcm" | "push_apns" | "push_aws_sns" | "push_expo" | "push_one_signal" | "chat_slack" | "chat_ms_teams" | "chat_discord" | "http_knock_webhook";
};

/** Request body for bulk deleting objects. */
export type BulkDeleteObjectsRequest = {
  /** List of object IDs to delete. */
  object_ids: (string)[];
};

/** A workflow recipient run represents an individual execution of a workflow for a specific recipient. */
export type WorkflowRecipientRun = {
  /** The typename of the schema. */
  __typename: string;
  /** The actor who triggered the workflow recipient run. */
  actor?: RecipientReference | unknown;
  /** The number of errors encountered during the workflow recipient run. */
  error_count?: number;
  /** The unique identifier for the workflow recipient run (per-recipient). */
  id: string;
  /** Timestamp when the resource was created. */
  inserted_at: string;
  recipient: RecipientReference;
  /** The current status of the workflow recipient run. One of `queued`, `processing`, `paused`, `completed`, or `cancelled`. */
  status: "queued" | "processing" | "paused" | "completed" | "cancelled" | "exited";
  /** The tenant associated with the workflow recipient run. */
  tenant?: string | null;
  trigger_source: WorkflowRecipientRunTriggerSource;
  /** The timestamp when the resource was last updated. */
  updated_at: string;
  /** The key of the workflow that was executed. */
  workflow: string;
  /** The identifier for the top-level workflow run shared across all recipients in a single trigger. */
  workflow_run_id: string;
};

/** Discord channel connection. */
export type DiscordChannelConnection = {
  /** Discord channel ID. */
  channel_id: string;
  /** An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections. */
  knock_tenant_id?: string | null;
};

/** A request to batch mark messages as interacted with. */
export type BatchMessagesInteractedRequest = {
  /** The message IDs to batch mark as interacted with. */
  message_ids: (string)[];
  /** Metadata about the interaction. */
  metadata?: { [key: string]: unknown } | null;
};

/** AWS SNS push channel data. */
export type AwssnsPushChannelDataDevicesOnly = {
  /** A list of devices. Each device contains a target_arn, and optionally a locale and timezone. */
  devices: ({ locale?: string | null; target_arn: string; timezone?: string | null })[];
};

/** A request to set objects in bulk. */
export type BulkSetObjectsRequest = {
  /** A list of objects. */
  objects: (BulkSetObjectRequest)[];
};

/** A block in a message in an app feed. */
export type MessageInAppFeedContentBlock = {
  /** The content of the block in a message in an app feed. */
  content: string;
  /** The name of the block in a message in an app feed. */
  name: string;
  /** The rendered HTML version of the content. */
  rendered: string;
  /** The type of block in a message in an app feed. */
  type: "markdown" | "text";
};
