import type { AudienceMemberRequest, AwssnsPushChannelDataDevicesOnly, AwssnsPushChannelDataTargetArNsOnly, BulkOperation, BulkPreferenceSetRequest, BulkSetObjectRequest, ChannelData, ChannelsForMsTeamsProviderResponse, ChannelsForSlackProviderResponse, DiscordChannelData, GuideActionResponse, GuidesResponse, InlineChannelDataRequest, InlineIdentifyUserRequest, InlinePreferenceSetRequest, InlineTenantRequest, ListActivitiesResponse, ListAudienceMembersResponse, ListMessageDeliveryLogsResponse, ListMessageEventsResponse, ListMessagesResponse, ListObjectsResponse, ListSchedulesResponse, ListSubscriptionsResponse, ListTenantsResponse, ListUsersResponse, ListWorkflowRecipientRunsResponse, Message, MessageContents, MsTeamsAuthCheckResponse, MsTeamsChannelData, NotifyResponse, Object, ObjectReference, OneSignalChannelDataPlayerIdsOnly, PreferenceCenterConfigWithMetadata, PreferenceCenterSignedUrlResponse, PreferenceSet, PreferenceSetChannelTypes, PreferenceSetChannels, PreferenceSetCommercialSubscribedSetting, PreferenceSetRequest, PreferenceSetWorkflowCategorySetting, PushChannelDataDevicesOnly, PushChannelDataTokensOnly, RecipientReference, RecipientRequest, ScheduleRepeatRule, SchedulesResponse, SetTenantResponse, SlackAuthCheckResponse, SlackChannelData, SubscriptionsResponse, TeamsForMsTeamsProviderResponse, Tenant, TriggerWorkflowResponse, User, UserInAppFeedResponse, UserInAppFeedSettingsResponse, WorkflowRecipientRunDetail } from "./schemas.js";

export type KnockClient = {
  /**
   * Retrieves a specific object by its ID from the specified collection. Returns the object with all its properties.
   */
  getObject: (input: {
    /** The collection this object belongs to. */
    collection: string;
    /** Unique identifier for the object. */
    id: string;
  }) => Promise<Object>;

  /**
   * Creates a new object or updates an existing one in the specified collection. This operation is used to identify objects with their properties, as well as optional preferences and channel data.
   */
  setObject: (input: {
    channel_data?: InlineChannelDataRequest;
    /** The locale of the object. Used for [message localization](/concepts/translations). */
    locale?: string | null;
    /** An optional name for the object. */
    name?: string | null;
    preferences?: InlinePreferenceSetRequest;
    /** The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients). */
    timezone?: string | null;
    /** The collection this object belongs to. */
    collection: string;
    /** Unique identifier for the object. */
    id: string;
    [key: string]: unknown;
  }) => Promise<Object>;

  /**
   * Permanently removes an object from the specified collection. This operation cannot be undone.
   */
  deleteObject: (input: {
    /** The collection this object belongs to. */
    collection: string;
    /** Unique identifier for the object. */
    id: string;
  }) => Promise<undefined>;

  /**
   * Records that a user has interacted with a guide, triggering any associated interacted events.
   */
  markUserGuideAsInteracted2: (input: {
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
    /** The unique identifier of the user. */
    user_id: string;
  }) => Promise<GuideActionResponse>;

  /**
   * Processes a Census custom destination RPC request.
   */
  processCensusRpcRequest: (input: {
    /** The unique identifier for the RPC request. */
    id: string;
    /** The JSON-RPC version. */
    jsonrpc: string;
    /** The method name to execute. */
    method: string;
    /** The parameters for the method. */
    params?: { [key: string]: unknown };
  }) => Promise<{ id?: string; result?: { [key: string]: unknown } }>;

  /**
   * Retrieves a paginated list of subscriptions for a specific user, in descending order.
   */
  listSubscriptionsForUser: (input: {
    /** The user ID to list subscriptions for. */
    user_id: string;
    /** Associated resources to include in the response. */
    include?: ("preferences")[];
    /** Only returns subscriptions for the specified object references. */
    "objects[]"?: (RecipientReference)[];
    /** The cursor to fetch entries after. */
    after?: string;
    /** The cursor to fetch entries before. */
    before?: string;
    /** The number of items per page (defaults to 50). */
    page_size?: number;
  }) => Promise<ListSubscriptionsResponse>;

  /**
   * When invoked for a workflow using a specific workflow key and cancellation key, will cancel any queued workflow runs associated with that key/cancellation key pair. Can optionally be provided one or more recipients to scope the request to.
   */
  cancelWorkflow2: (input: {
    /** A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations. */
    cancellation_key: string;
    /** A list of recipients to cancel the notification for. If omitted, cancels for all recipients associated with the cancellation key. */
    recipients?: (RecipientReference)[] | null;
    /** The key of the workflow to cancel. */
    key: string;
  }) => Promise<undefined>;

  /**
   * Records that a guide has been archived by a user, triggering any associated archived events.
   */
  markUserGuideAsArchived2: (input: {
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
    /** The unique identifier of the user. */
    user_id: string;
  }) => Promise<GuideActionResponse>;

  /**
   * Records that a guide has been unarchived, triggering any associated unarchived events.
   */
  markUserGuideAsUnarchived: (input: {
    /** The key of the guide. */
    guide_key: string;
    /** The tenant ID of the guide. */
    tenant?: string;
    /** The unique identifier of the user. */
    user_id: string;
  }) => Promise<GuideActionResponse>;

  /**
   * Returns a paginated list of messages for the current environment.
   */
  listMessages: (input: {
    /** The cursor to fetch entries after. */
    after?: string;
    /** The cursor to fetch entries before. */
    before?: string;
    /** The number of items per page (defaults to 50). */
    page_size?: number;
    /** Limits the results to items with the corresponding tenant. */
    tenant?: string;
    /** Limits the results to items with the corresponding channel ID. */
    channel_id?: string;
    /** Limits the results to messages with the given delivery status. */
    status?: ("queued" | "sent" | "delivered" | "delivery_attempted" | "undelivered" | "not_sent" | "bounced")[];
    /** Limits the results to messages with the given engagement status. */
    engagement_status?: ("seen" | "unseen" | "read" | "unread" | "archived" | "unarchived" | "link_clicked" | "interacted")[];
    /** Limits the results to only the message IDs given (max 50). Note: when using this option, the results will be subject to any other filters applied to the query. */
    message_ids?: (string)[];
    /** Limits the results to messages related to any of the provided categories. */
    workflow_categories?: (string)[];
    /** Limits the results to messages triggered by the given workflow key. */
    source?: string;
    /** Limits the results to messages associated with the top-level workflow run ID returned by the workflow trigger request. */
    workflow_run_id?: string;
    /** Limits the results to messages for a specific recipient's workflow run. */
    workflow_recipient_run_id?: string;
    /** Limits the results to only messages that were generated with the given data. See [trigger data filtering](/api-reference/overview/trigger-data-filtering) for more information. */
    trigger_data?: string;
    /** Limits the results to items inserted after the given date. */
    "inserted_at.gt"?: string;
    /** Limits the results to items inserted after or on the given date. */
    "inserted_at.gte"?: string;
    /** Limits the results to items inserted before the given date. */
    "inserted_at.lt"?: string;
    /** Limits the results to items inserted before or on the given date. */
    "inserted_at.lte"?: string;
  }) => Promise<ListMessagesResponse>;

  /**
   * List the Microsoft Teams channels within a team. By default, archived and private channels are excluded from the results.
   */
  listChannelsForMsTeamsProvider: (input: {
    /** The ID of the Knock Microsoft Teams channel to get channels for. */
    channel_id: string;
    /** A JSON encoded string containing the Microsoft Teams tenant object reference. */
    ms_teams_tenant_object: string;
    /** Microsoft Teams team ID. */
    team_id: string;
    /** [OData param](https://learn.microsoft.com/en-us/graph/query-parameters) passed to the Microsoft Graph API to filter channels. */
    "query_options.$filter"?: string;
    /** [OData param](https://learn.microsoft.com/en-us/graph/query-parameters) passed to the Microsoft Graph API to select specific properties. */
    "query_options.$select"?: string;
  }) => Promise<ChannelsForMsTeamsProviderResponse>;

  /**
   * Marks a message as `interacted` with by the user. This can include any user action on the message, with optional metadata about the specific interaction. Cannot include more than 5 key-value pairs, must not contain nested data. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).
   */
  markMessageInteracted: (input: {
    /** Metadata about the interaction. */
    metadata?: { [key: string]: unknown };
    /** The unique identifier for the message. */
    message_id: string;
  }) => Promise<Message>;

  /**
   * Returns a paginated list of events for the specified message.
   */
  listMessageEvents: (input: {
    /** The ID of the message to fetch events for. */
    message_id: string;
    /** The cursor to fetch entries after. */
    after?: string;
    /** The cursor to fetch entries before. */
    before?: string;
    /** The number of items per page (defaults to 50). */
    page_size?: number;
  }) => Promise<ListMessageEventsResponse>;

  /**
   * Returns a paginated list of messages for a specific user. Messages are sorted with the most recent ones appearing first. Messages outside the account's retention window will not be included in the results.
   */
  listMessagesForUser: (input: {
    /** The user ID to list messages for. */
    user_id: string;
    /** The cursor to fetch entries after. */
    after?: string;
    /** The cursor to fetch entries before. */
    before?: string;
    /** The number of items per page (defaults to 50). */
    page_size?: number;
    /** Limits the results to items with the corresponding tenant. */
    tenant?: string;
    /** Limits the results to items with the corresponding channel ID. */
    channel_id?: string;
    /** Limits the results to messages with the given delivery status. */
    status?: ("queued" | "sent" | "delivered" | "delivery_attempted" | "undelivered" | "not_sent" | "bounced")[];
    /** Limits the results to messages with the given engagement status. */
    engagement_status?: ("seen" | "unseen" | "read" | "unread" | "archived" | "unarchived" | "link_clicked" | "interacted")[];
    /** Limits the results to only the message IDs given (max 50). Note: when using this option, the results will be subject to any other filters applied to the query. */
    message_ids?: (string)[];
    /** Limits the results to messages related to any of the provided categories. */
    workflow_categories?: (string)[];
    /** Limits the results to messages triggered by the given workflow key. */
    source?: string;
    /** Limits the results to messages associated with the top-level workflow run ID returned by the workflow trigger request. */
    workflow_run_id?: string;
    /** Limits the results to messages for a specific recipient's workflow run. */
    workflow_recipient_run_id?: string;
    /** Limits the results to only messages that were generated with the given data. See [trigger data filtering](/api-reference/overview/trigger-data-filtering) for more information. */
    trigger_data?: string;
    /** Limits the results to items inserted after the given date. */
    "inserted_at.gt"?: string;
    /** Limits the results to items inserted after or on the given date. */
    "inserted_at.gte"?: string;
    /** Limits the results to items inserted before the given date. */
    "inserted_at.lt"?: string;
    /** Limits the results to items inserted before or on the given date. */
    "inserted_at.lte"?: string;
  }) => Promise<ListMessagesResponse>;

  /**
   * Revoke access for a Slack channel.
   */
  slackProviderRevokeAccess: (input: {
    /** The ID of the Knock Slack channel to revoke access for. */
    channel_id: string;
    /** A JSON encoded string containing the access token object reference. */
    access_token_object: string;
  }) => Promise<{ ok?: string }>;

  /**
   * Bulk deletes objects from the specified collection.
   */
  bulkDeleteObjects: (input: {
    /** List of object IDs to delete. */
    object_ids: (string)[];
    /** The collection this object belongs to. */
    collection: string;
  }) => Promise<BulkOperation>;

  /**
   * Returns a list of eligible in-app guides for a specific user and channel.
   */
  listUserGuides: (input: {
    /** The unique identifier of the user. */
    user_id: string;
    /** The unique identifier for the channel. */
    channel_id: string;
    /** The tenant ID to use for targeting and rendering guides. */
    tenant?: string;
    /** The data (JSON encoded object) to use for targeting and rendering guides. */
    data?: string;
    /** The type of guides to filter by. */
    type?: string;
  }) => Promise<GuidesResponse>;

  /**
   * Returns a paginated list of schedules for a specific user, in descending order.
   */
  listUserSchedules: (input: {
    /** The user ID to list schedules for. */
    user_id: string;
    /** The workflow key to filter schedules for. */
    workflow?: string;
    /** The tenant ID to filter schedules for. */
    tenant?: string;
    /** The cursor to fetch entries after. */
    after?: string;
    /** The cursor to fetch entries before. */
    before?: string;
    /** The number of items per page (defaults to 50). */
    page_size?: number;
  }) => Promise<ListSchedulesResponse>;

  /**
   * Returns the fully rendered contents of a message, where the response depends on which channel the message was sent through.
   */
  getMessageContents: (input: {
    /** The ID of the message to fetch contents of. */
    message_id: string;
  }) => Promise<MessageContents>;

  /**
   * Check if a connection to Microsoft Teams has been authorized for a given Microsoft Teams tenant object.
   */
  msTeamsProviderAuthCheck: (input: {
    /** The ID of the Knock Microsoft Teams channel to check. */
    channel_id: string;
    /** A JSON encoded string containing the Microsoft Teams tenant object reference. */
    ms_teams_tenant_object: string;
  }) => Promise<MsTeamsAuthCheckResponse>;

  /**
   * Remove a Microsoft Entra tenant ID from a Microsoft Teams tenant object.
   */
  msTeamsProviderRevokeAccess: (input: {
    /** The ID of the Knock Microsoft Teams channel to revoke access for. */
    channel_id: string;
    /** A JSON encoded string containing the Microsoft Teams tenant object reference. */
    ms_teams_tenant_object: string;
  }) => Promise<{ ok?: string }>;

  /**
   * Returns the feed settings for a user.
   */
  getUserInAppFeedSettings: (input: {
    /** The unique identifier of the user. */
    user_id: string;
    /** The unique identifier for the channel. */
    id: string;
  }) => Promise<UserInAppFeedSettingsResponse>;

  /**
   * Resets the engagement state of a guide for a user, removing the guide's engagement log entry so the next interaction creates a fresh engagement.
   */
  resetUserGuideEngagement: (input: {
    /** The key of the guide. */
    guide_key: string;
    /** The tenant ID of the guide. */
    tenant?: string;
    /** The unique identifier of the user. */
    user_id: string;
  }) => Promise<GuideActionResponse>;

  /**
   * Returns a paginated list of preference sets for the specified object.
   */
  listObjectPreferenceSets: (input: {
    /** Unique identifier for the object. */
    object_id: string;
    /** The collection this object belongs to. */
    collection: string;
  }) => Promise<(PreferenceSet)[]>;

  /**
   * Returns a paginated list of activities for the specified message.
   */
  listMessageActivities: (input: {
    /** The ID of the message to fetch activities for. */
    message_id: string;
    /** The trigger data to filter activities by. */
    trigger_data?: string;
    /** The cursor to fetch entries after. */
    after?: string;
    /** The cursor to fetch entries before. */
    before?: string;
    /** The number of items per page (defaults to 50). */
    page_size?: number;
  }) => Promise<ListActivitiesResponse>;

  /**
   * List tenants for the current environment.
   */
  listTenants: (input: {
    /** Filter tenants by ID. */
    tenant_id?: string;
    /** Filter tenants by name. */
    name?: string;
    /** The cursor to fetch entries after. */
    after?: string;
    /** The cursor to fetch entries before. */
    before?: string;
    /** The number of items per page (defaults to 50). */
    page_size?: number;
  }) => Promise<ListTenantsResponse>;

  /**
   * Returns a paginated list of messages for a specific object in the given collection. Allows filtering by message status and provides various sorting options.
   */
  listMessagesForObject: (input: {
    /** The collection this object belongs to. */
    collection: string;
    /** Unique identifier for the object. */
    id: string;
    /** The cursor to fetch entries after. */
    after?: string;
    /** The cursor to fetch entries before. */
    before?: string;
    /** The number of items per page (defaults to 50). */
    page_size?: number;
    /** Limits the results to items with the corresponding tenant. */
    tenant?: string;
    /** Limits the results to items with the corresponding channel ID. */
    channel_id?: string;
    /** Limits the results to messages with the given delivery status. */
    status?: ("queued" | "sent" | "delivered" | "delivery_attempted" | "undelivered" | "not_sent" | "bounced")[];
    /** Limits the results to messages with the given engagement status. */
    engagement_status?: ("seen" | "unseen" | "read" | "unread" | "archived" | "unarchived" | "link_clicked" | "interacted")[];
    /** Limits the results to only the message IDs given (max 50). Note: when using this option, the results will be subject to any other filters applied to the query. */
    message_ids?: (string)[];
    /** Limits the results to messages related to any of the provided categories. */
    workflow_categories?: (string)[];
    /** Limits the results to messages triggered by the given workflow key. */
    source?: string;
    /** Limits the results to messages associated with the top-level workflow run ID returned by the workflow trigger request. */
    workflow_run_id?: string;
    /** Limits the results to messages for a specific recipient's workflow run. */
    workflow_recipient_run_id?: string;
    /** Limits the results to only messages that were generated with the given data. See [trigger data filtering](/api-reference/overview/trigger-data-filtering) for more information. */
    trigger_data?: string;
    /** Limits the results to items inserted after the given date. */
    "inserted_at.gt"?: string;
    /** Limits the results to items inserted after or on the given date. */
    "inserted_at.gte"?: string;
    /** Limits the results to items inserted before the given date. */
    "inserted_at.lt"?: string;
    /** Limits the results to items inserted before or on the given date. */
    "inserted_at.lte"?: string;
  }) => Promise<ListMessagesResponse>;

  /**
   * Triggers a workflow with the given key, actor, recipients, and optional data.
   */
  triggerWorkflow2: (input: {
    actor: RecipientReference;
    /** A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations. */
    cancellation_key?: string | null;
    /** An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs. */
    data?: { [key: string]: unknown } | null;
    /** The key of the workflow to trigger. */
    name: string;
    /** A list of recipients. */
    recipients: (RecipientReference)[];
    /** A unique key, up to 255 characters, that you generate for this request. If you retry the request with the same key within the idempotency window (24 hours by default), Knock returns the original response instead of processing the request again. See [idempotent requests](/api-reference/overview/idempotent-requests). */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<NotifyResponse>;

  /**
   * Marks the given messages as archived. Archived messages are hidden from the default message list in the feed but can still be accessed and unarchived later.
   */
  batchMarkMessagesAsArchived: (input: {
    /** The message IDs to update the status of. */
    message_ids: (string)[];
  }) => Promise<(Message)[]>;

  /**
   * Returns a paginated list of feed items for a user in reverse chronological order, including metadata about the feed. If the user has not yet been identified within Knock, an empty feed will be returned.  You can customize the response using [response filters](/integrations/in-app/knock#customizing-api-response-content) to exclude or only include specific properties on your resources.  **Notes:** * When making this call from a client-side environment, use your publishable key along with a user token. * This endpoint’s rate limit is always scoped per-user and per-environment. This is true even for requests made without a signed user token. * Any [attachments](/integrations/email/attachments) present in trigger data are automatically excluded from both the `data` and `activities` fields of `UserInAppFeedResponse`. 
   */
  listUserInAppFeedItems: (input: {
    /** The unique identifier of the user. */
    user_id: string;
    /** The unique identifier for the channel. */
    id: string;
    /** The status of the feed items. */
    status?: "unread" | "read" | "unseen" | "seen" | "all";
    /** The workflow key associated with the message in the feed. */
    source?: string;
    /** The tenant associated with the feed items. */
    tenant?: string;
    /** Whether the feed items have a tenant. */
    has_tenant?: boolean;
    /** The workflow categories of the feed items. */
    workflow_categories?: (string)[];
    /** The archived status of the feed items. */
    archived?: "exclude" | "include" | "only";
    /** The trigger data of the feed items (as a JSON string). */
    trigger_data?: string;
    /** The locale to render the feed items in. Must be in the IETF 5646 format (e.g. `en-US`). When not provided, will default to the locale that the feed items were rendered in. Only available for enterprise plan customers using custom translations. */
    locale?: string;
    /** Comma-separated list of field paths to exclude from the response. Use dot notation for nested fields (e.g., `entries.archived_at`). Limited to 3 levels deep. */
    exclude?: string;
    /** The mode to render the feed items in. Can be `compact` or `rich`. Defaults to `rich`. When `mode` is `compact`, feed items will not have `activities` and `total_activities` fields; the `data` field will not include nested arrays and objects; and the `actors` field will only have up to one actor. */
    mode?: "compact" | "rich";
    /** The cursor to fetch entries after. */
    after?: string;
    /** The cursor to fetch entries before. */
    before?: string;
    /** The number of items per page (defaults to 50). */
    page_size?: number;
    /** Limits the results to items inserted after the given date. */
    "inserted_at.gt"?: string;
    /** Limits the results to items inserted after or on the given date. */
    "inserted_at.gte"?: string;
    /** Limits the results to items inserted before the given date. */
    "inserted_at.lt"?: string;
    /** Limits the results to items inserted before or on the given date. */
    "inserted_at.lte"?: string;
  }) => Promise<UserInAppFeedResponse>;

  /**
   * Marks the given messages as unarchived. This reverses the `archived` state. Archived messages are hidden from the default message list in the feed but can still be accessed and unarchived later.
   */
  batchMarkMessagesAsUnarchived: (input: {
    /** The message IDs to update the status of. */
    message_ids: (string)[];
  }) => Promise<(Message)[]>;

  /**
   * Get a list of teams belonging to the Microsoft Entra tenant. By default, archived and private channels are excluded from the results.
   */
  listTeamsForMsTeamsProvider: (input: {
    /** The ID of the Knock Microsoft Teams channel to get teams for. */
    channel_id: string;
    /** A JSON encoded string containing the Microsoft Teams tenant object reference. */
    ms_teams_tenant_object: string;
    /** [OData param](https://learn.microsoft.com/en-us/graph/query-parameters) passed to the Microsoft Graph API to filter teams. */
    "query_options.$filter"?: string;
    /** [OData param](https://learn.microsoft.com/en-us/graph/query-parameters) passed to the Microsoft Graph API to select fields on a team. */
    "query_options.$select"?: string;
    /** [OData param](https://learn.microsoft.com/en-us/graph/query-parameters) passed to the Microsoft Graph API to limit the number of teams returned. */
    "query_options.$top"?: number;
    /** [OData param](https://learn.microsoft.com/en-us/graph/query-parameters) passed to the Microsoft Graph API to retrieve the next page of results. */
    "query_options.$skiptoken"?: string;
  }) => Promise<TeamsForMsTeamsProviderResponse>;

  /**
   * Merge two users together, where the user specified with the `from_user_id` param will be merged into the user specified by `user_id`.
   */
  mergeUser: (input: {
    /** The user ID to merge from. */
    from_user_id: string;
    /** The id of the user to merge into. */
    user_id: string;
  }) => Promise<User>;

  /**
   * Delete subscriptions for many objects in a single collection type. If a subscription for an object in the collection doesn't exist, it will be skipped.
   */
  bulkDeleteSubscriptions: (input: {
    /** A nested list of subscriptions. */
    subscriptions: ({ id: string; recipients: (RecipientReference)[] })[];
    /** The collection this object belongs to. */
    collection: string;
  }) => Promise<BulkOperation>;

  /**
   * Returns a paginated list of objects from the specified collection. Optionally includes preference data for the objects.
   */
  listObjects: (input: {
    /** The collection this object belongs to. */
    collection: string;
    /** The cursor to fetch entries after. */
    after?: string;
    /** The cursor to fetch entries before. */
    before?: string;
    /** The number of items per page (defaults to 50). */
    page_size?: number;
    /** Includes preferences of the objects in the response. */
    include?: ("preferences")[];
  }) => Promise<ListObjectsResponse>;

  /**
   * Retrieve a paginated list of users in the environment. Defaults to 50 users per page.
   */
  listUsers: (input: {
    /** Associated resources to include in the response. */
    include?: ("preferences")[];
    /** Sort by insertion order. Pass `asc` for oldest first, or `desc` for newest first. Defaults to oldest first when omitted. */
    order?: "asc" | "desc";
    /** The cursor to fetch entries after. */
    after?: string;
    /** The cursor to fetch entries before. */
    before?: string;
    /** The number of items per page (defaults to 50). */
    page_size?: number;
  }) => Promise<ListUsersResponse>;

  /**
   * Returns a single workflow recipient run with its associated events.
   */
  getWorkflowRecipientRun: (input: {
    /** The unique identifier for the workflow recipient run (per-recipient). */
    id: string;
  }) => Promise<WorkflowRecipientRunDetail>;

  /**
   * Marks a message as `seen`. This indicates that the user has viewed the message in their feed or inbox. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).
   */
  markMessageSeen: (input: {
    /** The unique identifier for the message. */
    message_id: string;
  }) => Promise<Message>;

  /**
   * Marks a message as `unseen`. This reverses the `seen` state. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).
   */
  markMessageUnseen2: (input: {
    /** The unique identifier for the message. */
    message_id: string;
  }) => Promise<Message>;

  /**
   * Check if a Slack channel is authenticated.
   */
  slackProviderAuthCheck: (input: {
    /** The ID of the Knock Slack channel to check. */
    channel_id: string;
    /** A JSON encoded string containing the access token object reference. */
    access_token_object: string;
  }) => Promise<SlackAuthCheckResponse>;

  /**
   * Permanently deletes up to 1,000 users at a time.
   */
  bulkDeleteUsers: (input: {
    /** A list of user IDs. */
    user_ids: (string)[];
  }) => Promise<BulkOperation>;

  /**
   * Cancels a previously triggered workflow using the provided cancellation key.
   */
  cancelWorkflow: (input: {
    /** A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations. */
    cancellation_key: string;
    /** The key of the workflow to cancel. */
    name: string;
    /** A list of recipients to cancel the notification for. If omitted, cancels for all recipients associated with the cancellation key. */
    recipients?: (RecipientReference)[];
  }) => Promise<undefined>;

  /**
   * Identifies multiple users in a single operation. Allows creating or updating up to 1,000 users in a single batch with various properties, preferences, and channel data.
   */
  bulkIdentifyUsers: (input: {
    /** A list of users. */
    users: (InlineIdentifyUserRequest)[];
  }) => Promise<BulkOperation>;

  /**
   * Set or update up to 1,000 tenants in a single operation.
   */
  bulkSetTenants: (input: {
    /** The tenants to be upserted. */
    tenants: (InlineTenantRequest)[];
  }) => Promise<BulkOperation>;

  /**
   * Returns a paginated list of members for the specified audience.  Static audiences list members by the time they were added, newest first.  Dynamic audiences list their current members ordered by user ID. They support only forward pagination with `after` and return a `null` `total_count`.  The rate limit depends on the audience type. Static audiences use tier 4, and dynamic audiences use tier 2. Requests for static audiences and requests for dynamic audiences count against separate limits. We plan to change this endpoint to tier 2 for all audience types in a future release. Design your integration for tier 2 now. 
   */
  listAudienceMembers: (input: {
    /** The key of the audience. */
    key: string;
    /** The cursor to fetch entries after. */
    after?: string;
    /** The cursor to fetch entries before. Static audiences only. */
    before?: string;
    /** The number of members per page (defaults to 25). Static audiences return at most 25 members per page, and dynamic audiences return at most 1,000. A larger value returns the maximum. For dynamic audiences, set `page_size` up to 1,000 to list many members. */
    page_size?: number;
  }) => Promise<ListAudienceMembersResponse>;

  /**
   * Adds one or more members to the specified audience.
   */
  addAudienceMembers: (input: {
    /** A list of audience members to add. You can add up to 1,000 members per request. */
    members: (AudienceMemberRequest)[];
    /** The key of the audience. */
    key: string;
    /** Create the audience if it does not exist. */
    create_audience?: boolean;
  }) => Promise<undefined>;

  /**
   * Removes one or more members from the specified audience.
   */
  removeAudienceMembers: (input: {
    /** A list of audience members to remove. You can remove up to 1,000 members per request. */
    members: (AudienceMemberRequest)[];
    /** The key of the audience. */
    key: string;
  }) => Promise<undefined>;

  /**
   * Archives a message for the user. Archived messages are hidden from the default message list in the feed but can still be accessed and unarchived later.
   */
  archiveMessage: (input: {
    /** The unique identifier for the message. */
    message_id: string;
  }) => Promise<Message>;

  /**
   * Removes a message from the archived state, making it visible in the default message list in the feed again.
   */
  unarchiveMessage2: (input: {
    /** The unique identifier for the message. */
    message_id: string;
  }) => Promise<Message>;

  /**
   * Trigger a workflow (specified by the key) to run for the given recipients, using the parameters provided. Returns an identifier for the workflow run request. All workflow runs are executed asynchronously. This endpoint also handles [inline identifications](/managing-recipients/identifying-recipients#inline-identifying-recipients) for the `actor`, `recipient`, and `tenant` fields.
   */
  triggerWorkflow: (input: {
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
    /** Key of the workflow to trigger. */
    key: string;
    /** A unique key, up to 255 characters, that you generate for this request. If you retry the request with the same key within the idempotency window (24 hours by default), Knock returns the original response instead of processing the request again. See [idempotent requests](/api-reference/overview/idempotent-requests). */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<TriggerWorkflowResponse>;

  /**
   * Records that a guide has been archived by a user, triggering any associated archived events.
   */
  markUserGuideAsArchived: (input: {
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
    /** The unique identifier of the user. */
    user_id: string;
    message_id: string;
  }) => Promise<GuideActionResponse>;

  /**
   * Delete up to 1,000 tenants at a time in a single operation. This operation cannot be undone.
   */
  bulkDeleteTenants: (input: {
    /** The IDs of the tenants to delete. */
    tenant_ids: (string)[];
  }) => Promise<BulkOperation>;

  /**
   * Marks a message as `unread`. This reverses the `read` state. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).
   */
  markMessageUnread2: (input: {
    /** The unique identifier for the message. */
    message_id: string;
  }) => Promise<Message>;

  /**
   * Retrieve a specific user by their ID.
   */
  getUser: (input: {
    /** The ID of the user to retrieve. */
    user_id: string;
  }) => Promise<User>;

  /**
   * Create or update a user with the provided identification data. When you identify an existing user, the system merges the properties you specify with what is currently set on the user, updating only the fields included in your requests.
   */
  identifyUser: (input: {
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
    /** The unique identifier of the user. */
    user_id: string;
    [key: string]: unknown;
  }) => Promise<User>;

  /**
   * Permanently delete a user and all associated data.
   */
  deleteUser: (input: {
    /** The ID of the user to delete. */
    user_id: string;
  }) => Promise<undefined>;

  /**
   * Marks the given messages as interacted with by the user. This can include any user action on the message, with optional metadata about the specific interaction. Cannot include more than 5 key-value pairs, must not contain nested data. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).
   */
  batchMarkMessagesAsInteracted: (input: {
    /** The message IDs to batch mark as interacted with. */
    message_ids: (string)[];
    /** Metadata about the interaction. */
    metadata?: { [key: string]: unknown } | null;
  }) => Promise<(Message)[]>;

  /**
   * Get a tenant by ID.
   */
  getTenant: (input: {
    /** The unique identifier for the tenant. */
    id: string;
    /** When true, merges environment-level default preferences into the tenant's `settings.preference_set` field before returning the response. Defaults to false. */
    resolve_full_preference_settings?: boolean;
  }) => Promise<Tenant>;

  /**
   * Sets a tenant within an environment, performing an upsert operation. Any existing properties will be merged with the incoming properties.
   */
  setTenant: (input: {
    /** The channel data for the tenant. */
    channel_data?: unknown | InlineChannelDataRequest;
    /** An optional name for the tenant. */
    name?: string | null;
    /** The settings for the tenant. Includes branding and preference set. */
    settings?: { branding?: { icon_url?: string | null; logo_url?: string | null; primary_color?: string | null; primary_color_contrast?: string | null }; preference_set?: unknown | PreferenceSetRequest };
    /** The unique identifier for the tenant. */
    id: string;
    /** When true, merges environment-level default preferences into the tenant's `settings.preference_set` field before returning the response. Defaults to false. */
    resolve_full_preference_settings?: boolean;
    [key: string]: unknown;
  }) => Promise<SetTenantResponse>;

  /**
   * Delete a tenant and all associated data. This operation cannot be undone.
   */
  deleteTenant: (input: {
    /** The unique identifier for the tenant. */
    id: string;
  }) => Promise<undefined>;

  /**
   * Records that a guide has been seen by a user, triggering any associated seen events.
   */
  markUserGuideAsSeen2: (input: {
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
    /** The unique identifier of the user. */
    user_id: string;
  }) => Promise<GuideActionResponse>;

  /**
   * Marks a message as `unseen`. This reverses the `seen` state. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).
   */
  markMessageUnseen: (input: {
    /** The unique identifier for the message. */
    message_id: string;
  }) => Promise<Message>;

  /**
   * List subscriptions for an object. Either list the recipients that subscribe to the provided object, or list the objects that the provided object is subscribed to. Determined by the `mode` query parameter.
   */
  listSubscriptionsForObject: (input: {
    /** Unique identifier for the object. */
    object_id: string;
    /** The collection this object belongs to. */
    collection: string;
    /** Mode of the request. `recipient` to list the objects that the provided object is subscribed to, `object` to list the recipients that subscribe to the provided object. */
    mode?: "recipient" | "object";
    /** Additional fields to include in the response. */
    include?: ("preferences")[];
    /** Recipients to filter by (only used if mode is `object`). */
    "recipients[]"?: (RecipientReference)[];
    /** Objects to filter by (only used if mode is `recipient`). */
    "objects[]"?: (ObjectReference)[];
    /** The cursor to fetch entries after. */
    after?: string;
    /** The cursor to fetch entries before. */
    before?: string;
    /** The number of items per page (defaults to 50). */
    page_size?: number;
  }) => Promise<ListSubscriptionsResponse>;

  /**
   * Add subscriptions for an object. If a subscription already exists, it will be updated. This endpoint also handles [inline identifications](/managing-recipients/identifying-recipients#inline-identifying-recipients) for the `recipient`.
   */
  addSubscriptionsForObject: (input: {
    /** The custom properties associated with the subscription relationship. */
    properties?: { [key: string]: unknown } | null;
    /** The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time. */
    recipients: (RecipientRequest)[];
    /** Unique identifier for the object. */
    object_id: string;
    /** The collection this object belongs to. */
    collection: string;
  }) => Promise<SubscriptionsResponse>;

  /**
   * Delete subscriptions for the specified recipients from an object. Returns the list of deleted subscriptions.
   */
  deleteSubscriptionsForObject: (input: {
    /** The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time. */
    recipients: (RecipientReference)[];
    /** Unique identifier for the object. */
    object_id: string;
    /** The collection this object belongs to. */
    collection: string;
  }) => Promise<SubscriptionsResponse>;

  /**
   * Marks a message as `read`. This indicates that the user has read the message content. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).
   */
  markMessageRead: (input: {
    /** The unique identifier for the message. */
    message_id: string;
  }) => Promise<Message>;

  /**
   * Marks a message as `unread`. This reverses the `read` state. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).
   */
  markMessageUnread: (input: {
    /** The unique identifier for the message. */
    message_id: string;
  }) => Promise<Message>;

  /**
   * Returns the preference center config with environment metadata for the given user.
   */
  getPreferenceCenterConfig: (input: {
    /** The unique identifier of the user. */
    user_id: string;
  }) => Promise<PreferenceCenterConfigWithMetadata>;

  /**
   * Retrieves the channel data for a specific user and channel ID.
   */
  getUserChannelData: (input: {
    /** The unique identifier of the user. */
    user_id: string;
    /** The unique identifier for the channel. */
    channel_id: string;
  }) => Promise<ChannelData>;

  /**
   * Updates or creates channel data for a specific user and channel ID. If no user exists in the current environment for the given `user_id`, Knock will create the user entry as part of this request.
   */
  setUserChannelData: (input: {
    /** Channel data for a given channel type. */
    data: PushChannelDataTokensOnly | PushChannelDataDevicesOnly | AwssnsPushChannelDataTargetArNsOnly | AwssnsPushChannelDataDevicesOnly | OneSignalChannelDataPlayerIdsOnly | SlackChannelData | MsTeamsChannelData | DiscordChannelData;
    /** The unique identifier of the user. */
    user_id: string;
    /** The unique identifier for the channel. */
    channel_id: string;
  }) => Promise<ChannelData>;

  /**
   * Deletes channel data for a specific user and channel ID.
   */
  unsetUserChannelData: (input: {
    /** The unique identifier of the user. */
    user_id: string;
    /** The unique identifier for the channel. */
    channel_id: string;
  }) => Promise<undefined>;

  /**
   * Returns a paginated list of schedules for the current environment, filtered by workflow and optionally by recipients and tenant.
   */
  listSchedules: (input: {
    /** Filter by workflow key. */
    workflow: string;
    /** Filter by recipient references. */
    "recipients[]"?: (RecipientReference)[];
    /** Filter by tenant ID. */
    tenant?: string;
    /** The cursor to fetch entries after. */
    after?: string;
    /** The cursor to fetch entries before. */
    before?: string;
    /** The number of items per page (defaults to 50). */
    page_size?: number;
  }) => Promise<ListSchedulesResponse>;

  /**
   * Creates one or more schedules for a workflow with the specified recipients, timing, and data. Schedules can be one-time or recurring. This endpoint also handles [inline identifications](/managing-recipients/identifying-recipients#inline-identifying-recipients) for the `actor`, `recipient`, and `tenant` fields.
   */
  createSchedules: (input: {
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
  }) => Promise<SchedulesResponse>;

  /**
   * Updates one or more existing schedules with new timing, data, or other properties. All specified schedule IDs will be updated with the same values. This endpoint also handles [inline identifications](/managing-recipients/identifying-recipients#inline-identifying-recipients) for the `actor`, `recipient`, and `tenant` fields.
   */
  updateSchedules: (input: {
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
  }) => Promise<SchedulesResponse>;

  /**
   * Permanently deletes one or more schedules identified by the provided schedule IDs. This operation cannot be undone.
   */
  deleteSchedules: (input: {
    /** A list of schedule IDs. */
    schedule_ids: (string)[];
  }) => Promise<SchedulesResponse>;

  /**
   * Returns the preference set for the specified object and preference set `id`.
   */
  getObjectPreferenceSet: (input: {
    /** Unique identifier for the object. */
    object_id: string;
    /** The collection this object belongs to. */
    collection: string;
    /** Unique identifier for the preference set. */
    id: string;
  }) => Promise<PreferenceSet>;

  /**
   * Sets preferences within the given preference set. By default, this is a destructive operation and will replace any existing preferences with the preferences given. Use '__persistence_strategy': 'merge' to merge with existing preferences instead. If no object exists in the current environment for the given `:collection` and `:object_id`, Knock will create the object as part of this request. The preference set `:id` can be either `default` or a `tenant.id`. Learn more about [per-tenant preferences](/preferences/tenant-preferences).
   */
  updateObjectPreferenceSet: (input: {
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
    /** Unique identifier for the object. */
    object_id: string;
    /** The collection this object belongs to. */
    collection: string;
    /** Unique identifier for the preference set. */
    id: string;
  }) => Promise<PreferenceSet>;

  /**
   * Unsets the preference set for the object, removing it entirely.
   */
  deleteObjectPreferenceSet: (input: {
    /** Unique identifier for the object. */
    object_id: string;
    /** The collection this object belongs to. */
    collection: string;
    /** Unique identifier for the preference set. */
    id: string;
  }) => Promise<undefined>;

  /**
   * Records that a guide has been seen by a user, triggering any associated seen events.
   */
  markUserGuideAsSeen: (input: {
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
    /** The unique identifier of the user. */
    user_id: string;
    message_id: string;
  }) => Promise<GuideActionResponse>;

  /**
   * Bulk sets up to 1,000 objects at a time in the specified collection.
   */
  bulkSetObjects: (input: {
    /** A list of objects. */
    objects: (BulkSetObjectRequest)[];
    /** The collection this object belongs to. */
    collection: string;
  }) => Promise<BulkOperation>;

  /**
   * Processes a Hightouch embedded destination RPC request.
   */
  processHightouchRpcRequest: (input: {
    /** The unique identifier for the RPC request. */
    id: string;
    /** The JSON-RPC version. */
    jsonrpc: string;
    /** The method name to execute. */
    method: string;
    /** The parameters for the method. */
    params?: { [key: string]: unknown };
  }) => Promise<{ id?: string; result?: { [key: string]: unknown } }>;

  /**
   * Marks the given messages as `unseen`. This reverses the `seen` state. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).
   */
  batchMarkMessagesAsUnseen: (input: {
    /** The message IDs to update the status of. */
    message_ids: (string)[];
  }) => Promise<(Message)[]>;

  /**
   * Returns a paginated list of schedules for an object.
   */
  listObjectSchedules: (input: {
    /** The ID of the object to list schedules for. */
    id: string;
    /** The collection of the object to list schedules for. */
    collection: string;
    /** Filter schedules by tenant id. */
    tenant?: string;
    /** Filter schedules by workflow id. */
    workflow?: string;
    /** The cursor to fetch entries after. */
    after?: string;
    /** The cursor to fetch entries before. */
    before?: string;
    /** The number of items per page (defaults to 50). */
    page_size?: number;
  }) => Promise<ListSchedulesResponse>;

  /**
   * Bulk creates up to 1,000 schedules at a time. This endpoint also handles [inline identifications](/managing-recipients/identifying-recipients#inline-identifying-recipients) for the `actor`, `recipient`, and `tenant` fields.
   */
  bulkCreateSchedules: (input: {
    /** A list of schedules. */
    schedules: ({ actor?: RecipientRequest | unknown; data?: { [key: string]: unknown } | null; ending_at?: string | null; recipient?: RecipientRequest; repeats?: (ScheduleRepeatRule)[]; scheduled_at?: string | null; tenant?: InlineTenantRequest | unknown; workflow: string })[];
  }) => Promise<BulkOperation>;

  /**
   * Returns the channel data for the specified object and channel.
   */
  getObjectChannelData: (input: {
    /** Unique identifier for the object. */
    object_id: string;
    /** The collection this object belongs to. */
    collection: string;
    /** The unique identifier for the channel. */
    channel_id: string;
  }) => Promise<ChannelData>;

  /**
   * Sets the channel data for the specified object and channel. If no object exists in the current environment for the given `collection` and `object_id`, Knock will create the object as part of this request.
   */
  setObjectChannelData: (input: {
    /** Channel data for a given channel type. */
    data: PushChannelDataTokensOnly | PushChannelDataDevicesOnly | AwssnsPushChannelDataTargetArNsOnly | AwssnsPushChannelDataDevicesOnly | OneSignalChannelDataPlayerIdsOnly | SlackChannelData | MsTeamsChannelData | DiscordChannelData;
    /** Unique identifier for the object. */
    object_id: string;
    /** The collection this object belongs to. */
    collection: string;
    /** The unique identifier for the channel. */
    channel_id: string;
  }) => Promise<ChannelData>;

  /**
   * Unsets the channel data for the specified object and channel.
   */
  unsetObjectChannelData: (input: {
    /** Unique identifier for the object. */
    object_id: string;
    /** The collection this object belongs to. */
    collection: string;
    /** The unique identifier for the channel. */
    channel_id: string;
  }) => Promise<undefined>;

  /**
   * Marks the given messages as `unread`. This reverses the `read` state. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).
   */
  batchMarkMessagesAsUnread: (input: {
    /** The message IDs to update the status of. */
    message_ids: (string)[];
  }) => Promise<(Message)[]>;

  /**
   * List Slack channels for a Slack workspace.
   */
  listChannelsForSlackProvider: (input: {
    /** The ID of the Knock Slack channel to get channels for. */
    channel_id: string;
    /** A JSON encoded string containing the access token object reference. */
    access_token_object: string;
    /** Paginate through collections of data by setting the cursor parameter to a next_cursor attribute returned by a previous request's response_metadata. Default value fetches the first "page" of the collection. */
    "query_options.cursor"?: string;
    /** The maximum number of channels to return. Defaults to 200. */
    "query_options.limit"?: number;
    /** Set to true to exclude archived channels from the list. Defaults to `true` when not explicitly provided. */
    "query_options.exclude_archived"?: boolean;
    /** Mix and match channel types by providing a comma-separated list of any combination of public_channel, private_channel, mpim, im. Defaults to `"public_channel,private_channel"`. If the user's Slack ID is unavailable, this option is ignored and only public channels are returned. */
    "query_options.types"?: string;
    /** Encoded team ID (T1234) to list channels in, required if org token is used. */
    "query_options.team_id"?: string;
  }) => Promise<ChannelsForSlackProviderResponse>;

  /**
   * Returns a paginated list of workflow recipient runs for the current environment.
   */
  listWorkflowRecipientRuns: (input: {
    /** The cursor to fetch entries after. */
    after?: string;
    /** The cursor to fetch entries before. */
    before?: string;
    /** The number of items per page (defaults to 50). */
    page_size?: number;
    /** Limits the results to workflow recipient runs for the given workflow key. */
    workflow?: string;
    /** Limits the results to workflow recipient runs with the given status. */
    status?: ("queued" | "processing" | "paused" | "completed" | "cancelled" | "exited")[];
    /** Limits the results to workflow recipient runs for the given tenant. */
    tenant?: string;
    /** Limits the results to workflow recipient runs that have errors. */
    has_errors?: boolean;
    recipient?: RecipientReference;
    /** Limits the results to workflow recipient runs started after the given date. */
    starting_at?: string;
    /** Limits the results to workflow recipient runs started before the given date. */
    ending_at?: string;
  }) => Promise<ListWorkflowRecipientRunsResponse>;

  /**
   * Marks the given messages as `seen`. This indicates that the user has viewed the message in their feed or inbox. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).
   */
  batchMarkMessagesAsSeen: (input: {
    /** The message IDs to update the status of. */
    message_ids: (string)[];
  }) => Promise<(Message)[]>;

  /**
   * Bulk sets the preferences for up to 1,000 users at a time. The preference set `:id` can be either `default` or a `tenant.id`. Learn more about [per-tenant preferences](/preferences/tenant-preferences). By default, this replaces each user's specified preference set. Set `__persistence_strategy__` to `merge` inside `preferences` to update only the supplied preferences.
   */
  bulkSetUserPreferences: (input: {
    preferences: BulkPreferenceSetRequest;
    /** A list of user IDs. */
    user_ids: (string)[];
  }) => Promise<BulkOperation>;

  /**
   * Marks the given messages as `read`. Read more about message engagement statuses [here](/send-notifications/message-statuses#engagement-status).
   */
  batchMarkMessagesAsRead: (input: {
    /** The message IDs to update the status of. */
    message_ids: (string)[];
  }) => Promise<(Message)[]>;

  /**
   * Get the contents of multiple messages in a single request.
   */
  batchGetMessageContents: (input: {
    /** The IDs of the messages to fetch contents of. */
    message_ids: (string)[];
  }) => Promise<(MessageContents)[]>;

  /**
   * Returns a paginated list of delivery logs for the specified message.
   */
  listMessageDeliveryLogs: (input: {
    /** The ID of the message to fetch delivery logs for. */
    message_id: string;
    /** The cursor to fetch entries after. */
    after?: string;
    /** The cursor to fetch entries before. */
    before?: string;
    /** The number of items per page (defaults to 50). */
    page_size?: number;
  }) => Promise<ListMessageDeliveryLogsResponse>;

  /**
   * Records that a user has interacted with a guide, triggering any associated interacted events.
   */
  markUserGuideAsInteracted: (input: {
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
    /** The unique identifier of the user. */
    user_id: string;
    message_id: string;
  }) => Promise<GuideActionResponse>;

  /**
   * Retrieves a specific message by its ID.
   */
  getMessage: (input: {
    /** The unique identifier for the message. */
    message_id: string;
  }) => Promise<Message>;

  /**
   * Bulk update the status of messages for a specific channel. The channel is specified by the `channel_id` parameter. The action to perform is specified by the `action` parameter, where the action is a status change action (e.g. `archive`, `unarchive`).
   */
  bulkUpdateMessagesForChannel: (input: {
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
    /** The ID of the channel to update messages for. */
    channel_id: string;
    /** The target status to be applied to the messages. */
    action: "seen" | "unseen" | "read" | "unread" | "archived" | "unarchived" | "interacted" | "archive" | "unarchive" | "delete";
  }) => Promise<BulkOperation>;

  /**
   * Removes a message from the archived state, making it visible in the default message list in the feed again.
   */
  unarchiveMessage: (input: {
    /** The unique identifier for the message. */
    message_id: string;
  }) => Promise<Message>;

  /**
   * Retrieves a bulk operation (if it exists) and displays the current state of it.
   */
  getBulkOperation: (input: {
    /** The ID of the bulk operation to retrieve. */
    id: string;
  }) => Promise<BulkOperation>;

  /**
   * Retrieves a list of all preference sets for a specific user.
   */
  listUserPreferenceSets: (input: {
    /** The unique identifier of the user. */
    user_id: string;
  }) => Promise<(PreferenceSet)[]>;

  /**
   * Retrieves a specific preference set for a user identified by the preference set ID.
   */
  getUserPreferenceSet: (input: {
    /** The unique identifier of the user. */
    user_id: string;
    /** Unique identifier for the preference set. */
    id: string;
    /** The unique identifier for the tenant. */
    tenant?: string;
  }) => Promise<PreferenceSet>;

  /**
   * Updates a complete preference set for a user. By default, this is a destructive operation and will replace any existing preferences with the preferences given. Use '__persistence_strategy__': 'merge' to merge with existing preferences instead.
   */
  updateUserPreferenceSet: (input: {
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
    /** The unique identifier of the user. */
    user_id: string;
    /** Unique identifier for the preference set. */
    id: string;
  }) => Promise<PreferenceSet>;

  /**
   * Unsets the preference set for the user, removing it entirely.
   */
  deleteUserPreferenceSet: (input: {
    /** The unique identifier of the user. */
    user_id: string;
    /** Unique identifier for the preference set. */
    id: string;
  }) => Promise<undefined>;

  /**
   * Add subscriptions for all objects in a single collection. If a subscription for an object in the collection already exists, it will be updated. This endpoint also handles [inline identifications](/managing-recipients/identifying-recipients#inline-identifying-recipients) for the `recipient` field.
   */
  bulkAddSubscriptions: (input: {
    /** A nested list of subscriptions. */
    subscriptions: ({ id: string; properties?: { [key: string]: unknown } | null; recipients: (RecipientRequest)[] })[];
    /** The collection this object belongs to. */
    collection: string;
  }) => Promise<BulkOperation>;

  /**
   * Generates a signed preference center URL and token for the given user in the current environment.
   */
  generatePreferenceCenterSignedUrl: (input: {
    /** The unique identifier of the user. */
    user_id: string;
  }) => Promise<PreferenceCenterSignedUrlResponse>;
};

export * from "./schemas.js";
