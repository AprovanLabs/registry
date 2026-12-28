import type { AccountResponse, AnalyticsExportRequest, AnalyticsExportResponse, AnalyticsFilters, AnalyticsMetricId, AnalyticsReportResponse, ChannelResponse, CommentResponse, ContactHandle, ContactListResponses, ContactNoteResponses, ContactResponse, ConversationResponse, CustomFieldParameter, CustomFieldResponse, EventResponse, IdentityResponse, InboxResponse, KnowledgeBaseArticleResponse, KnowledgeBaseArticleSlimResponse, KnowledgeBaseCategoryResponse, KnowledgeBaseCategorySlimResponse, KnowledgeBaseResponse, KnowledgeBaseSlimResponse, LinkResponse, MessageResponse, MessageTemplateFolderResponse, MessageTemplateResponse, ResourceId, RuleResponse, SeenReceiptResponse, SharedViewResponse, ShiftIntervals, ShiftResponse, SignatureResponse, StatusResponse, TagResponse, TeamPreviewResponse, TeamResponse, TeammateGroupResponse, TeammateResponse, TimeOffResponse } from "./schemas.js";

export type FrontClient = {
  /**
   * List the accounts of the company.  Required scope: `accounts:read`
   */
  listAccounts: (input: {
    /** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
    limit?: number;
    /** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
    page_token?: string;
    /** Field used to sort the accounts. Either `created_at` or `updated_at`. */
    sort_by?: string;
    /** Order by which results should be sorted */
    sort_order?: "asc" | "desc";
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (AccountResponse)[] }>;

  /**
   * Create a new account.  Required scope: `accounts:write`
   */
  createAccount: (input: {
    /** Name of the Account */
    name?: string;
    /** Account description */
    description?: string;
    /** List of domains associated with the Account */
    domains?: (string)[];
    /** ID of the Account in an external system */
    external_id?: string;
    /** Custom fields for this account */
    custom_fields?: CustomFieldParameter;
  }) => Promise<AccountResponse>;

  /**
   * Lists the custom fields that can be attached to an Account.  Required scope: `custom_fields:read`
   */
  listAccountCustomFields: () => Promise<{ _links?: { self?: string }; _results?: (CustomFieldResponse)[] }>;

  /**
   * Fetches an account  Required scope: `accounts:read`
   */
  fetchAnAccount: (input: {
    /** The Account ID. Alternatively, you can supply the account domain or external ID as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    account_id: string;
  }) => Promise<AccountResponse>;

  /**
   * Updates an account.  Required scope: `accounts:write`
   */
  updateAccount: (input: {
    /** Name of the Account */
    name?: string;
    /** Account description */
    description?: string;
    /** List of domains associated with the Account */
    domains?: (string)[];
    /** Custom fields for this account. If you want to keep all custom fields the same when updating this resource, do not include any custom fields in the update. If you want to update custom fields, make sure to include all custom fields, not just the fields you want to add or update. If you send only the custom fields you want to update, the other custom fields will be erased. You can retrieve the existing custom fields before making the update to note the current fields. */
    custom_fields?: CustomFieldParameter;
    /** The Account ID. Alternatively, you can supply the account domain or external ID as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    account_id: string;
  }) => Promise<AccountResponse>;

  /**
   * Deletes an account  Required scope: `accounts:delete`
   */
  deleteAnAccount: (input: {
    /** The Account ID. Alternatively, you can supply the account domain or external ID as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    account_id: string;
  }) => Promise<undefined>;

  /**
   * Lists the contacts associated with an Account  Required scope: `contacts:read`
   */
  listAccountContacts: (input: {
    /** The Account ID. Alternatively, you can supply the account domain or external ID as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    account_id: string;
    /** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
    page_token?: string;
    /** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
    limit?: number;
    /** Field used to sort the contacts. Either `created_at` or `updated_at`. */
    sort_by?: string;
    /** Order by which results should be sorted */
    sort_order?: "asc" | "desc";
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (ContactResponse)[] }>;

  /**
   * Adds a list of contacts to an Account  Required scope: `accounts:write`
   */
  addContactToAccount: (input: {
    /** The contact IDs to include. Alternatively, you can supply the contact source and handle as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    contact_ids: (ResourceId)[];
    /** The Account ID. Alternatively, you can supply the account domain or external ID as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    account_id: string;
  }) => Promise<undefined>;

  /**
   * Removes a list of contacts from an Account  Required scope: `accounts:write`
   */
  removeContactFromAccount: (input: {
    /** The contact IDs to include. Alternatively, you can supply the contact source and handle as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    contact_ids: (ResourceId)[];
    /** The Account ID. Alternatively, you can supply the account domain or external ID as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    account_id: string;
  }) => Promise<undefined>;

  /**
   * Create a new analytics export of messages or events (activities) over a specific time span. The export will be executed asynchronously. The response will include a link that can be used to retrieve the export status & result. Refer to the [Analytics](https://dev.frontapp.com/reference/analytics) topic for details about specific metrics.   Required scope: `analytics:read`
   */
  createAnalyticsExport: (input: {
    body?: AnalyticsExportRequest;
  }) => Promise<AnalyticsExportResponse>;

  /**
   * Fetch an analytics exports. Refer to the [Analytics](https://dev.frontapp.com/reference/analytics) topic for details about specific metrics.  Required scope: `analytics:read`
   */
  getAnalyticsExport: (input: {
    /** The export ID. */
    export_id: string;
  }) => Promise<AnalyticsExportResponse>;

  /**
   * Create a new analytics report for a set of metrics over a specific time span. Different filters (e.g. Inbox v Tag v Teammates) will be joined with AND logic, but the IDs within a filter will be joined with OR logic (e.g. Inbox A or Inbox B, Tag A or Tag B). The report will be executed asynchronously. The response will include a link that can be used to retrieve the report status & result. Refer to the [Analytics](https://dev.frontapp.com/reference/analytics) topic for details about specific metrics.   Required scope: `analytics:read`
   */
  createAnalyticsReport: (input: {
    /** Start time of the data to include in the export (seconds since 1970-01-01T00:00:00+00). Will be rounded down to the start of the day. */
    start: number;
    /** End time of the data to include in the export (seconds since 1970-01-01T00:00:00+00). Will be rounded up to the end of the day. */
    end: number;
    /** [IANA name](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones) of the timezone to format the dates with. If omitted, the export will use Etc/UTC. */
    timezone?: string;
    filters?: AnalyticsFilters;
    /** List of the metrics required. */
    metrics: (AnalyticsMetricId)[];
  }) => Promise<AnalyticsReportResponse>;

  /**
   * Fetch an analytics report. Refer to the [Analytics](https://dev.frontapp.com/reference/analytics) topic for details about specific metrics.  Required scope: `analytics:read`
   */
  getAnalyticsReport: (input: {
    /** The report UID. */
    report_uid: string;
  }) => Promise<AnalyticsReportResponse>;

  /**
   * Triggers an event on behalf of an application. These events can trigger Front workflows, like rules. For more information, see the [developer docs](https://dev.frontapp.com/docs/application-triggers#/).   Required scope: `feature:app_trigger`
   */
  triggerAppEvent: (input: {
    /** The type of event this application should handle */
    event_type: string;
    /** Identifier for the app object to which the event is related. Either an ID or an external link is required. If both are provided, the ID will be favored.  */
    app_object: { id?: string; ext_link?: string };
    /** The application UID */
    application_uid: string;
  }) => Promise<undefined>;

  /**
   * List the channels of the company.  Required scope: `channels:read`
   */
  listChannels: () => Promise<{ _links?: { self?: string }; _results?: (ChannelResponse)[] }>;

  /**
   * Fetch a channel.  Required scope: `channels:read`
   */
  getChannel: (input: {
    /** The Channel ID. Alternatively, you can supply the channel address as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    channel_id: string;
  }) => Promise<ChannelResponse>;

  /**
   * Update a channel.  Required scope: `channels:write`
   */
  updateChannel: (input: {
    /** Name of the channel */
    name?: string;
    /** ID of the inbox to move this channel to. Will also move corresponding conversations. */
    inbox_id?: string;
    /** Settings to replace. For custom channels, all settings may be replaced. For all other channels, only `undo_send_time` and `all_teammates_can_reply` may be replaced.  */
    settings?: { undo_send_time?: 0 | 5 | 10 | 15 | 30 | 60; all_teammates_can_reply?: boolean; webhook_url?: string };
    /** The Channel ID. Alternatively, you can supply the channel address as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    channel_id: string;
  }) => Promise<undefined>;

  /**
   * Create a draft message which is the first message of a new [conversation](https://dev.frontapp.com/reference/conversations).  Required scope: `drafts:write`
   */
  createDraft: (input: {
    /** ID of the teammate on behalf of whom the draft will be created. Alternatively, you can supply the author ID as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). If omitted, will post as the API Token or Application making the request. */
    author_id?: string;
    /** List of recipient handles who will receive the message once the draft is sent */
    to?: (string)[];
    /** List of recipient handles who will receive a copy of the message once the draft is sent */
    cc?: (string)[];
    /** List of the recipient handles who will receive a blind copy of the message once the draft is sent */
    bcc?: (string)[];
    /** Subject of the draft. */
    subject?: string;
    /** Body of the draft */
    body: string;
    /** Body for the quote that the message is referencing. Only available on email channels. */
    quote_body?: string;
    /** Binary data of attached files. Must use `Content-Type: multipart/form-data` if specified. See [example](https://gist.github.com/hdornier/e04d04921032e98271f46ff8a539a4cb) or read more about [Attachments](https://dev.frontapp.com/docs/attachments-1). Max 25 MB. */
    attachments?: (string)[];
    /** Mode of the draft to create. Can be 'private' (draft is visible to the author only) or 'shared' (draft is visible to all teammates with access to the conversation). */
    mode?: "private" | "shared";
    /** ID of the signature to attach to this draft. If null, no signature is attached. */
    signature_id?: string;
    /** Whether or not Front should try to resolve a signature for the message. Is ignored if signature_id is included. Default false; */
    should_add_default_signature?: boolean;
    /** The channel ID. Alternatively, you can supply the channel address as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    channel_id: string;
  }) => Promise<MessageResponse>;

  /**
   * Receive a custom message in Front. This endpoint is available for custom channels **ONLY**.  Required scope: `messages:write`
   */
  receiveCustomMessages: (input: {
    /** Data of the sender */
    sender: { contact_id?: string; name?: string; handle: string };
    /** Subject of the message */
    subject?: string;
    /** Body of the message */
    body: string;
    /** Format of the message body. Can be `markdown` (default) or `html`. */
    body_format?: "html" | "markdown";
    metadata?: { thread_ref?: string; headers?: { [key: string]: unknown } };
    /** Binary data of attached files. Must use `Content-Type: multipart/form-data` if specified. See [example](https://gist.github.com/hdornier/e04d04921032e98271f46ff8a539a4cb) or read more about [Attachments](https://dev.frontapp.com/docs/attachments-1).  Max 25 MB. */
    attachments?: (string)[];
    /** The channel ID. Alternatively, you can supply the channel address as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    channel_id: string;
  }) => Promise<{ status?: string; message_uid?: string }>;

  /**
   * Send a new message from a channel. This is one of the ways to create a new [conversation](https://dev.frontapp.com/reference/conversations#creating-a-new-conversation). The new conversation will support both messages and comments (discussions).  Required scope: `messages:send`
   */
  createMessage: (input: {
    /** List of the recipient handles who will receive this message. One of `to`, `cc`, or `bcc` is required. */
    to: (string)[];
    /** List of the recipient handles who will receive a copy of this message. One of `to`, `cc`, or `bcc` is required. */
    cc?: (string)[];
    /** List of the recipient handles who will receive a blind copy of this message. One of `to`, `cc`, or `bcc` is required. */
    bcc?: (string)[];
    /** Name used for the sender info of the message */
    sender_name?: string;
    /** Subject of the message for email message */
    subject?: string;
    /** ID of the teammate on behalf of whom the answer is sent */
    author_id?: string;
    /** Body of the message */
    body: string;
    /** Text version of the body for email messages */
    text?: string;
    options?: { tag_ids?: (string)[]; archive?: boolean };
    /** Binary data of attached files. Must use `Content-Type: multipart/form-data` if specified. See [example](https://gist.github.com/hdornier/e04d04921032e98271f46ff8a539a4cb) or read more about [Attachments](https://dev.frontapp.com/docs/attachments-1). Max 25 MB. */
    attachments?: (string)[];
    /** ID of the signature to attach to this draft. Only supported for email channels; using this on other channel types returns a 403 forbidden error. If null, no signature is attached. */
    signature_id?: string;
    /** Whether or not Front should try to resolve a signature for the message. Only applies to email channels and is ignored if signature_id is included or if author_id is omitted. Default false. */
    should_add_default_signature?: boolean;
    /** The sending channel ID. Alternatively, you can supply the sending channel address as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    channel_id: string;
  }) => Promise<{ status?: string; message_uid?: string }>;

  /**
   * Asynchronously validate an SMTP channel (this endpoint is irrelevant to other channel types). When you create an SMTP channel via the API, [create a channel](https://dev.frontapp.com/reference/post_inboxes-inbox-id-channels) with type smtp and the send_as set to the needed email address. You then [configure the email provider](https://help.front.com/en/articles/2081), after which you use this endpoint to asynchronously validate the SMTP settings.  Required scope: `channels:write`
   */
  validateChannel: (input: {
    /** The Channel ID. Alternatively, you can supply the channel address as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    channel_id: string;
  }) => Promise<{ status?: string }>;

  /**
   * Fetches a comment.  Required scope: `comments:read`
   */
  getComment: (input: {
    /** The Comment ID */
    comment_id: string;
  }) => Promise<CommentResponse>;

  /**
   * Update a comment in a [conversation](https://dev.frontapp.com/reference/conversations).  Required scope: `comments:write`
   */
  updateComment: (input: {
    /** Content of the comment. Can include markdown formatting. Can only be updated if the comment was created using the same token. */
    body?: string;
    /** Whether or not the comment is pinned in its conversation. */
    is_pinned?: boolean;
    /** The Comment ID */
    comment_id: string;
  }) => Promise<CommentResponse>;

  /**
   * Download an attachment file for a given comment ID  Required scope: `attachments:read`
   */
  downloadAttachmentForAComment: (input: {
    /** The Comment ID */
    comment_id: string;
    /** The Attachment ID */
    attachment_link_id: string;
  }) => Promise<string>;

  /**
   * List the teammates mentioned in a comment.  Required scope: `teammates:read`
   */
  listCommentMentions: (input: {
    /** The Comment ID */
    comment_id: string;
  }) => Promise<{ _links?: { self?: string }; _results?: (TeammateResponse)[] }>;

  /**
   * Add a reply to a comment on a [conversation](https://dev.frontapp.com/reference/conversations). Comment replies visually indicate which comment is being responded to, helping users follow the conversation.  Required scope: `comments:write`
   */
  addCommentReply: (input: {
    /** ID of the teammate creating the comment. Alternatively, you can supply the author as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). If omitted, will post as the API Token or OAuth client of the requester. */
    author_id?: string;
    /** Content of the comment. Can include markdown formatting. */
    body: string;
    /** Whether or not the comment is pinned in its conversation. */
    is_pinned?: boolean;
    /** Binary data of attached files. Must use `Content-Type: multipart/form-data` if specified. See [example](https://gist.github.com/hdornier/e04d04921032e98271f46ff8a539a4cb) or read more about [Attachments](https://dev.frontapp.com/docs/attachments-1).  Max 25 MB. */
    attachments?: (string)[];
    /** The comment ID to reply to */
    comment_id: string;
  }) => Promise<CommentResponse>;

  /**
   * List the company rules.  Required scope: `rules:read`
   */
  listAllCompanyRules: () => Promise<{ _links?: { self?: string }; _results?: (RuleResponse)[] }>;

  /**
   * List the ticket statuses available for your company.  Required scope: `statuses:read`
   */
  listCompanyTicketStatuses: () => Promise<{ _links?: { self?: string }; _results?: (StatusResponse)[] }>;

  /**
   * Fetch a ticket status.  Required scope: `statuses:read`
   */
  getTicketStatusById: (input: {
    /** The ticket status ID */
    status_id: string;
  }) => Promise<StatusResponse>;

  /**
   * List the company tags.  Required scope: `tags:read`
   */
  listCompanyTags: (input: {
    /** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
    limit?: number;
    /** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
    page_token?: string;
    /** Field used to sort the tags. Only supports `id`. */
    sort_by?: string;
    /** Order by which results should be sorted */
    sort_order?: "asc" | "desc";
  }) => Promise<{ _links?: { self?: string }; _results?: (TagResponse)[] }>;

  /**
   * Create a company tag.  Required scope: `tags:write`
   */
  createCompanyTag: (input: {
    /** Name of the tag */
    name: string;
    /** Description of the tag */
    description?: string;
    /** Highlight color of the tag. */
    highlight?: "grey" | "pink" | "red" | "orange" | "yellow" | "green" | "light-blue" | "blue" | "purple";
    /** Whether the tag is visible in conversation lists. */
    is_visible_in_conversation_lists?: boolean;
  }) => Promise<TagResponse>;

  /**
   * List the contact groups.  > ⚠️ Deprecated endpoint > > This endpoint has been deprecated. Please use the compatible contact list endpoints instead. > - `GET /contact_lists`.   Required scope: `contacts:read`
   */
  listGroups: () => Promise<{ _links?: { self?: string }; _results?: (ContactListResponses)[] }>;

  /**
   * Create a new contact group in the default team (workspace).  > ⚠️ Deprecated endpoint > > This endpoint has been deprecated. Please use the compatible contact list endpoints instead. > - `POST /contact_lists`.   Required scope: `contacts:write`
   */
  createGroup: (input: {
    /** Name of the contact list */
    name: string;
  }) => Promise<undefined>;

  /**
   * Delete a contact group.  > ⚠️ Deprecated endpoint > > This endpoint has been deprecated. Please use the compatible contact list endpoints instead. > - `DELETE /contact_lists/{contact_list_id}`.   Required scope: `contacts:delete`
   */
  deleteGroup: (input: {
    /** The contact group ID */
    contact_group_id: string;
  }) => Promise<undefined>;

  /**
   * List the contacts belonging to the requested group.  > ⚠️ Deprecated endpoint > > This endpoint has been deprecated. Please use the compatible contact list endpoints instead. > - `GET /contact_lists/{contact_list_id}/contacts`.   Required scope: `contacts:read`
   */
  listContactsInGroup: (input: {
    /** The contact group ID */
    contact_group_id: string;
    /** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
    page_token?: string;
    /** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
    limit?: number;
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (ContactResponse)[] }>;

  /**
   * Add contacts to the requested group.  > ⚠️ Deprecated endpoint > > This endpoint has been deprecated. Please use the compatible contact list endpoints instead. > - `POST /contact_lists/{contact_list_id}/contacts`.   Required scope: `contacts:write`
   */
  addContactsToGroup: (input: {
    /** List of IDs of the contacts to add in the requested contact list. Alternatively, you can supply the contact source and handle as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    contact_ids: (ResourceId)[];
    /** The contact group ID */
    contact_group_id: string;
  }) => Promise<undefined>;

  /**
   * Remove contacts from the requested group.  > ⚠️ Deprecated endpoint > > This endpoint has been deprecated. Please use the compatible contact list endpoints instead. > - `DELETE /contact_lists/{contact_list_id}/contacts`.   Required scope: `contacts:write`
   */
  removeContactsFromGroup: (input: {
    /** List of IDs of the contacts to remove from the requested contact list. Alternatively, you can supply the contact source and handle as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    contact_ids: (ResourceId)[];
    /** The contact group ID */
    contact_group_id: string;
  }) => Promise<undefined>;

  /**
   * List contact lists.  Required scope: `contacts:read`
   */
  listContactLists: () => Promise<{ _links?: { self?: string }; _results?: (ContactListResponses)[] }>;

  /**
   * Create a new contact list in the oldest active workspace that the token has access to. If you need to specify the workspace, we recommend using the [Create team contact list](https://dev.frontapp.com/reference/create-team-contact-list) endpoint instead.  Required scope: `contacts:write`
   */
  createContactList: (input: {
    /** Name of the contact list */
    name: string;
  }) => Promise<undefined>;

  /**
   * Delete a contact lists.  Required scope: `contacts:delete`
   */
  deleteContactList: (input: {
    /** The contact list ID */
    contact_list_id: string;
  }) => Promise<undefined>;

  /**
   * List the contacts belonging to the requested contact list.  Required scope: `contacts:read`
   */
  listContactsInContactList: (input: {
    /** The contact list ID */
    contact_list_id: string;
    /** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
    page_token?: string;
    /** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
    limit?: number;
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (ContactResponse)[] }>;

  /**
   * Add contacts to the requested contact list.  Required scope: `contacts:write`
   */
  addContactsToContactList: (input: {
    /** List of IDs of the contacts to add in the requested contact list. Alternatively, you can supply the contact source and handle as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    contact_ids: (ResourceId)[];
    /** The contact list ID */
    contact_list_id: string;
  }) => Promise<undefined>;

  /**
   * Remove contacts from the requested contact list.  Required scope: `contacts:write`
   */
  removeContactsFromContactList: (input: {
    /** List of IDs of the contacts to remove from the requested contact list. Alternatively, you can supply the contact source and handle as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    contact_ids: (ResourceId)[];
    /** The contact list ID */
    contact_list_id: string;
  }) => Promise<undefined>;

  /**
   * List the contacts of the company.  Required scope: `contacts:read`
   */
  listContacts: (input: {
    /** [Search query object](https://dev.frontapp.com/docs/query-object-q) with the optional properties `updated_after` and `updated_before`, whose value should be a timestamp in seconds with up to 3 decimal places. */
    q?: string;
    /** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
    limit?: number;
    /** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
    page_token?: string;
    /** Field used to sort the contacts. Either `created_at` or `updated_at`. */
    sort_by?: string;
    /** Order by which results should be sorted */
    sort_order?: "asc" | "desc";
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (ContactResponse)[] }>;

  /**
   * Create a new contact at the company level.  Required scope: `contacts:write`
   */
  createContact: (input: {
    /** Contact name */
    name?: string;
    /** Contact description */
    description?: string;
    /** Binary data of avatar. Must use `Content-Type: multipart/form-data` if specified. See [example](https://gist.github.com/hdornier/e04d04921032e98271f46ff8a539a4cb) or read more about [Attachments](https://dev.frontapp.com/docs/attachments-1).  Max 25 MB. */
    avatar?: string;
    /** List of all the links of the contact */
    links?: (string)[];
    /** List of all the group names the contact belongs to. It will automatically create missing groups. ⚠️ Deprecated. Use `list_names` instead. */
    group_names?: (string)[];
    /** List of all the contact list names the contact belongs to. It will automatically create missing groups */
    list_names?: (string)[];
    /** Custom fields for this contact. If you want to keep all custom fields the same when updating this resource, do not include any custom fields in the update. If you want to update custom fields, make sure to include all custom fields, not just the fields you want to add or update. If you send only the custom fields you want to update, the other custom fields will be erased. You can retrieve the existing custom fields before making the update to note the current fields. */
    custom_fields?: CustomFieldParameter;
    /** List of the handles for this contact. Each handle object should include `handle` and `source` fields. */
    handles: (ContactHandle)[];
  }) => Promise<ContactResponse>;

  /**
   * Lists the custom fields that can be attached to a Contact.  Required scope: `custom_fields:read`
   */
  listContactCustomFields: () => Promise<{ _links?: { self?: string }; _results?: (CustomFieldResponse)[] }>;

  /**
   * Merges the contacts specified into a single contact, deleting the merged-in contacts. If a target contact ID is supplied, the other contacts will be merged into that one. Otherwise, some contact in the contact ID list will be treated as the target contact. Merge conflicts will be resolved in the following ways:   * name will prioritize manually-updated and non-private contact names   * descriptions will be concatenated and separated by newlines in order from     oldest to newest with the (optional) target contact's description first   * all handles, groups, links, and notes will be preserved   * other conflicts will use the most recently updated contact's value   Required scope: `contacts:write`
   */
  mergeContacts: (input: {
    /** Optional contact ID to merge the other contacts into. */
    target_contact_id?: string;
    /** Array of all the contact IDs of the contacts to be merged.  If a target contact id is provided and that contact id is not in this array, the length of this array must be between 1 and 49.  If no target contact id is provided or it is contained in this array, the length must be between 2 and 50. */
    contact_ids: (string)[];
  }) => Promise<ContactResponse>;

  /**
   * Fetch a contact.  Required scope: `contacts:read`
   */
  getContact: (input: {
    /** The contact ID. Alternatively, you can supply the contact's source and handle as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    contact_id: string;
  }) => Promise<ContactResponse>;

  /**
   * Updates a contact.  Required scope: `contacts:write`
   */
  updateAContact: (input: {
    /** Contact name */
    name?: string;
    /** Contact description */
    description?: string;
    /** Binary data of avatar. Must use `Content-Type: multipart/form-data` if specified. See [example](https://gist.github.com/hdornier/e04d04921032e98271f46ff8a539a4cb) or read more about [Attachments](https://dev.frontapp.com/docs/attachments-1).  Max 25 MB. */
    avatar?: string;
    /** List of all the links of the contact */
    links?: (string)[];
    /** List of all the group names the contact belongs to. It will automatically create missing groups. ⚠️ Deprecated. Use `list_names` instead. */
    group_names?: (string)[];
    /** List of all the contact list names the contact belongs to. It will automatically create missing groups */
    list_names?: (string)[];
    /** Custom fields for this contact. If you want to keep all custom fields the same when updating this resource, do not include any custom fields in the update. If you want to update custom fields, make sure to include all custom fields, not just the fields you want to add or update. If you send only the custom fields you want to update, the other custom fields will be erased. You can retrieve the existing custom fields before making the update to note the current fields. */
    custom_fields?: CustomFieldParameter;
    /** The contact ID. Alternatively, you can supply the contact's source and handle as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    contact_id: string;
  }) => Promise<undefined>;

  /**
   * Delete a contact.  Required scope: `contacts:delete`
   */
  deleteAContact: (input: {
    /** The contact ID. Alternatively, you can supply the contact's source and handle as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    contact_id: string;
  }) => Promise<undefined>;

  /**
   * List the conversations for a contact in reverse chronological order (newest first). For more advanced filtering, see the [search endpoint](https://dev.frontapp.com/reference/conversations#search-conversations).   Required scope: `conversations:read`
   */
  listContactConversations: (input: {
    /** The Contact ID. Alternatively, you can supply the contact's source and handle as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    contact_id: string;
    /** [Search query object](https://dev.frontapp.com/docs/query-object-q) with a property `statuses`, whose value should be a list of conversation statuses (`assigned`, `unassigned`, `archived`, or `trashed`). If ticketing is enabled, this endpoint accepts either `status_categories` (`open`, `waiting`, `resolved`) or `status_ids` as an alternative. */
    q?: string;
    /** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
    limit?: number;
    /** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
    page_token?: string;
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (ConversationResponse)[] }>;

  /**
   * Adds a new handle to a contact.  Required scope: `contacts:write`
   */
  addContactHandle: (input: {
    /** Handle used to reach the contact. */
    handle: string;
    /** Source of the handle. Can be `email`, `phone`, `twitter`, `facebook`, `intercom`, `front_chat`, or `custom`. */
    source: "twitter" | "email" | "phone" | "facebook" | "intercom" | "front_chat" | "custom";
    /** The contact ID. Alternatively, you can supply the contact's source and handle as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    contact_id: string;
  }) => Promise<undefined>;

  /**
   * Remove a handle from a contact.  Required scope: `contacts:write`
   */
  deleteContactHandle: (input: {
    /** Handle used to reach the contact. */
    handle: string;
    /** Source of the handle. Can be `email`, `phone`, `twitter`, `facebook`, `intercom`, `front_chat`, or `custom`. */
    source: "twitter" | "email" | "phone" | "facebook" | "intercom" | "front_chat" | "custom";
    /** Force the deletetion of the contact if the handle is the last one */
    force?: boolean;
    /** The contact ID. Alternatively, you can supply the contact's source and handle as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    contact_id: string;
  }) => Promise<undefined>;

  /**
   * List the notes added to a contact.  Required scope: `contacts:read`
   */
  listNotes: (input: {
    /** The contact ID. Alternatively, you can supply the contact's source and handle as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    contact_id: string;
  }) => Promise<{ _links?: { self?: string }; _results?: (ContactNoteResponses)[] }>;

  /**
   * Create a new note on a contact.  Required scope: `contacts:write`
   */
  addNote: (input: {
    /** ID of teammate creating the note */
    author_id: string;
    /** Content of the note */
    body: string;
    /** The contact ID. Alternatively, you can supply the contact's source and handle as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    contact_id: string;
  }) => Promise<ContactNoteResponses>;

  /**
   * List the conversations in the company in reverse chronological order (most recently updated first). The order will respect your company's [bump settings](https://help.front.com/t/y729th/customize-when-conversations-bump-up), which determine when conversations bump to the top. For more advanced filtering, see the [search endpoint](https://dev.frontapp.com/reference/conversations#search-conversations).   Required scope: `conversations:read`
   */
  listConversations: (input: {
    /** [Search query object](https://dev.frontapp.com/docs/query-object-q) with a property `statuses`, whose value should be a list of conversation statuses (`assigned`, `unassigned`, `archived`, or `trashed`). If ticketing is enabled, this endpoint accepts either `status_categories` (`open`, `waiting`, `resolved`) or `status_ids` as an alternative. */
    q?: string;
    /** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
    limit?: number;
    /** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
    page_token?: string;
    /** Field used to sort the conversations. Only supports `date`. */
    sort_by?: string;
    /** Order by which results should be sorted */
    sort_order?: "asc" | "desc";
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (ConversationResponse)[] }>;

  /**
   * Create a new [conversation](https://dev.frontapp.com/reference/conversations#creating-a-new-conversation) that only supports comments (known as discussions in Front). If you want to create a conversation that supports messages, use the [Create message](https://dev.frontapp.com/reference/post_channels-channel-id-messages) endpoint. If you want to add a comment to an existing conversation, use the [Add comment](https://dev.frontapp.com/reference/post_conversations-conversation-id-comments) endpoint.  Required scope: `conversations:write`
   */
  createConversation: (input: {
    /** Conversation type */
    type: "discussion";
    /** Inbox ID for the conversation. Either `inbox_id` OR `teammate_ids` must be provided (not both). */
    inbox_id?: string;
    /** Teammates to add to the conversation. Either `inbox_id` OR `teammate_ids` must be provided (not both). */
    teammate_ids?: (string)[];
    /** Subject of the conversation */
    subject: string;
    /** Details for the starter comment */
    comment: { author_id?: string; body: string; attachments?: (string)[] };
    /** Custom fields for this conversation */
    custom_fields?: CustomFieldParameter;
  }) => Promise<ConversationResponse>;

  /**
   * Lists the custom fields that can be attached to a Conversation.  Required scope: `custom_fields:read`
   */
  listConversationCustomFields: () => Promise<{ _links?: { self?: string }; _results?: (CustomFieldResponse)[] }>;

  /**
   * Search for conversations. Response will include a count of total matches and an array of conversations in descending order by last activity. See the [search syntax documentation](https://dev.frontapp.com/docs/search-1) for usage examples. **Note:** This endpoint is subject to [proportional rate limiting](https://dev.frontapp.com/docs/rate-limiting#additional-proportional-limiting) at 40% of your company's rate limit.   Required scope: `conversations:read`
   */
  searchConversations: (input: {
    /** Search query string. See [Search](https://dev.frontapp.com/docs/search-1) topic for usage details. */
    query: string;
    /** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
    limit?: number;
    /** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
    page_token?: string;
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _total?: number; _results?: (ConversationResponse)[] }>;

  /**
   * Fetch a conversation.   Required scope: `conversations:read`
   */
  getConversationById: (input: {
    /** The conversation ID */
    conversation_id: string;
  }) => Promise<ConversationResponse>;

  /**
   * Update a conversation.  Required scope: `conversations:write`
   */
  updateConversation: (input: {
    /** ID of the teammate to assign the conversation to. Set it to null to unassign. */
    assignee_id?: string;
    /** ID of the inbox to move the conversation to. */
    inbox_id?: string;
    /** New status of the conversation */
    status?: "archived" | "open" | "deleted" | "spam";
    /** Unique identifier of the status to set the conversation to. Only one of status and status_id should be provided. Ticketing must be enabled for the company to use this field. */
    status_id?: string;
    /** List of all the tag IDs replacing the old conversation tags */
    tag_ids?: (ResourceId)[];
    /** Custom fields for this conversation. If you want to keep all custom fields the same when updating this resource, do not include any custom fields in the update. If you want to update custom fields, make sure to include all custom fields, not just the fields you want to add or update. If you send only the custom fields you want to update, the other custom fields will be erased. You can retrieve the existing custom fields before making the update to note the current fields. Send as an object of key:value pairs where the key is the custom field name and the value is the custom field value. */
    custom_fields?: CustomFieldParameter;
    /** The conversation ID */
    conversation_id: string;
  }) => Promise<undefined>;

  /**
   * Permanently delete a conversation. The conversation must have status "trashed" (in the trash) before it can be permanently deleted. This action cannot be undone.   Required scope: `conversations:delete`
   */
  deleteConversation: (input: {
    /** The conversation ID */
    conversation_id: string;
  }) => Promise<undefined>;

  /**
   * Assign or unassign a conversation.  Required scope: `conversations:write`
   */
  updateConversationAssignee: (input: {
    /** ID of the teammate to assign the conversation to. Set it to null to unassign. */
    assignee_id: string;
    /** The conversation ID */
    conversation_id: string;
  }) => Promise<undefined>;

  /**
   * List the comments in a conversation in reverse chronological order (newest first).  Required scope: `comments:read`
   */
  listConversationComments: (input: {
    /** The conversation ID */
    conversation_id: string;
  }) => Promise<{ _links?: { self?: string }; _results?: (CommentResponse)[] }>;

  /**
   * Add a comment to a [conversation](https://dev.frontapp.com/reference/conversations). If you want to create a new comment-only conversation, use the [Create discussion conversation](https://dev.frontapp.com/reference/create-conversation) endpoint.  Required scope: `comments:write`
   */
  addComment: (input: {
    /** ID of the teammate creating the comment. Alternatively, you can supply the author as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). If omitted, will post as the API Token or OAuth client of the requester. */
    author_id?: string;
    /** Content of the comment. Can include markdown formatting. */
    body: string;
    /** Whether or not the comment is pinned in its conversation. */
    is_pinned?: boolean;
    /** Binary data of attached files. Must use `Content-Type: multipart/form-data` if specified. See [example](https://gist.github.com/hdornier/e04d04921032e98271f46ff8a539a4cb) or read more about [Attachments](https://dev.frontapp.com/docs/attachments-1).  Max 25 MB. */
    attachments?: (string)[];
    /** The conversation ID */
    conversation_id: string;
  }) => Promise<CommentResponse>;

  /**
   * List the drafts in a conversation.  Required scope: `drafts:read`
   */
  listConversationDrafts: (input: {
    /** The conversation ID */
    conversation_id: string;
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (MessageResponse)[] }>;

  /**
   * Create a new draft as a reply to the last message in the conversation.  Required scope: `drafts:write`
   */
  createDraftReply: (input: {
    /** ID of the teammate on behalf of whom the draft will be created. Alternatively, you can supply the author ID as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). If omitted, will post as the API Token or Application making the request. */
    author_id?: string;
    /** List of recipient handles who will receive the message once the draft is sent */
    to?: (string)[];
    /** List of recipient handles who will receive a copy of the message once the draft is sent */
    cc?: (string)[];
    /** List of the recipient handles who will receive a blind copy of the message once the draft is sent */
    bcc?: (string)[];
    /** Subject of the draft. */
    subject?: string;
    /** Body of the draft */
    body: string;
    /** Body for the quote that the message is referencing. Only available on email channels. */
    quote_body?: string;
    /** Binary data of attached files. Must use `Content-Type: multipart/form-data` if specified. See [example](https://gist.github.com/hdornier/e04d04921032e98271f46ff8a539a4cb) or read more about [Attachments](https://dev.frontapp.com/docs/attachments-1). Max 25 MB. */
    attachments?: (string)[];
    /** Mode of the draft to create. Can be 'private' (draft is visible to the author only) or 'shared' (draft is visible to all teammates with access to the conversation). */
    mode?: "private" | "shared";
    /** ID of the signature to attach to this draft. If null, no signature is attached. */
    signature_id?: string;
    /** Whether or not Front should try to resolve a signature for the message. Is ignored if signature_id is included. Default false; */
    should_add_default_signature?: boolean;
    /** ID of the channel from which the draft will be sent. Alternatively, you can supply the channel address as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    channel_id: string;
    /** The conversation ID */
    conversation_id: string;
  }) => Promise<MessageResponse>;

  /**
   * List the events that occured for a conversation in reverse chronological order (newest first). The order will respect your company's [bump settings](https://help.front.com/t/y729th/customize-when-conversations-bump-up), which determine when conversations bump to the top.  Required scope: `events:*:read`
   */
  listConversationEvents: (input: {
    /** The conversation ID */
    conversation_id: string;
    /** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
    limit?: number;
    /** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
    page_token?: string;
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (EventResponse)[] }>;

  /**
   * List the teammates following a conversation.  Required scope: `teammates:read`
   */
  listConversationFollowers: (input: {
    /** The conversation ID */
    conversation_id: string;
  }) => Promise<{ _links?: { self?: string }; _results?: (TeammateResponse)[] }>;

  /**
   * Adds teammates to the list of followers of a conversation.  Required scope: `conversations:write`
   */
  addConversationFollowers: (input: {
    /** IDs of the teammate to add to the followers list. Alternatively, you can supply the teammates as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    teammate_ids: (string)[];
    /** The conversation ID */
    conversation_id: string;
    /** Whether to ignore invalid teammate IDs and continue adding valid ones. */
    ignore_errors?: boolean;
  }) => Promise<undefined>;

  /**
   * Removes teammates from the list of followers of a conversation.  Required scope: `conversations:write`
   */
  deleteConversationFollowers: (input: {
    /** IDs of the teammate to remove from the followers list. Alternatively, you can supply the teammates as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    teammate_ids: (string)[];
    /** The conversation ID */
    conversation_id: string;
  }) => Promise<undefined>;

  /**
   * List the inboxes in which a conversation is listed.  Required scope: `inboxes:read`
   */
  listConversationInboxes: (input: {
    /** The conversation ID */
    conversation_id: string;
  }) => Promise<{ _links?: { self?: string }; _results?: (InboxResponse)[] }>;

  /**
   * Adds one or more links to a conversation For more information on links, see the [Links](https://dev.frontapp.com/reference/links) topic.   Required scope: `conversations:write`
   */
  addConversationLink: (input: {
    /** Link IDs to add. Either link_ids or link_external_urls must be specified but not both */
    link_ids?: (string)[];
    /** Link external URLs to add. Creates links if necessary. Either link_ids or link_external_urls must be specified but not both */
    link_external_urls?: (string)[];
    /** The conversation ID */
    conversation_id: string;
  }) => Promise<undefined>;

  /**
   * Removes one or more links to a conversation. For more information on links, see the [Links](https://dev.frontapp.com/reference/links) topic.   Required scope: `conversations:write`
   */
  removeConversationLinks: (input: {
    /** Link IDs to remove. */
    link_ids: (string)[];
    /** The conversation ID */
    conversation_id: string;
  }) => Promise<undefined>;

  /**
   * List the messages in a conversation in reverse chronological order (newest first).  Required scope: `messages:read`
   */
  listConversationMessages: (input: {
    /** The conversation ID */
    conversation_id: string;
    /** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
    limit?: number;
    /** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
    page_token?: string;
    /** Field used to sort the messages. Only supports `created_at`. */
    sort_by?: string;
    /** Order by which results should be sorted */
    sort_order?: "asc" | "desc";
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (MessageResponse)[] }>;

  /**
   * Reply to a conversation by sending a message and appending it to the conversation.  Required scope: `messages:send`
   */
  createMessageReply: (input: {
    /** List of the recipient handles who will receive this message */
    to?: (string)[];
    /** List of the recipient handles who will receive a copy of this message */
    cc?: (string)[];
    /** List of the recipient handles who will receive a copy of this message */
    bcc?: (string)[];
    /** Name used for the sender info of the message */
    sender_name?: string;
    /** Subject of the message for email message */
    subject?: string;
    /** ID of the teammate on behalf of whom the answer is sent */
    author_id?: string;
    /** Channel ID the message is sent from */
    channel_id?: string;
    /** Body of the message */
    body: string;
    /** Text version of the body for email messages */
    text?: string;
    /** Body for the quote that the message is referencing. Only available on email channels. */
    quote_body?: string;
    options?: { tag_ids?: (string)[]; archive?: boolean };
    /** Binary data of attached files. Must use `Content-Type: multipart/form-data` if specified. See [example](https://gist.github.com/hdornier/e04d04921032e98271f46ff8a539a4cb) or read more about [Attachments](https://dev.frontapp.com/docs/attachments-1).  Max 25 MB. */
    attachments?: (string)[];
    /** ID of the signature to attach to this draft. Only supported for email channels; using this on other channel types returns a 403 forbidden error. If null, no signature is attached. */
    signature_id?: string;
    /** Whether or not Front should try to resolve a signature for the message. Only applies to email channels and is ignored if signature_id is included or if author_id is omitted. Default false; */
    should_add_default_signature?: boolean;
    /** The conversation ID */
    conversation_id: string;
  }) => Promise<{ status?: string; message_uid?: string }>;

  /**
   * Snooze or unsnooze a conversation for the provided user. For private conversations, reminders can only be created and edited through the API for teammates that own the conversation. For shared conversations, reminders created and edited through the API are shared for all teammates within the shared inbox(es) that the conversation belongs to.   Required scope: `conversations:write`
   */
  updateConversationReminders: (input: {
    /** ID of the teammate to create a reminder for. For a private conversation, specify the id of the teammate that owns the conversation. For a shared conversation, use the id of any teammate that has access to the conversation's shared inbox. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    teammate_id: string;
    /** Unix timestamp in seconds to schedule the reminder for. Must be in the future and within 50 years. Set to null to cancel. */
    scheduled_at: number;
    /** ID of the waiting status to which the conversation will be set. Ticketing must be enabled for the company to use this field. If no status is supplied and ticket is enabled, the default waiting status will be used. */
    status_id?: string;
    /** The conversation ID */
    conversation_id: string;
  }) => Promise<undefined>;

  /**
   * Adds one or more tags to a conversation  Required scope: `conversations:write`
   */
  addConversationTag: (input: {
    tag_ids: (ResourceId)[];
    /** The conversation ID */
    conversation_id: string;
  }) => Promise<undefined>;

  /**
   * Removes one or more tags to a conversation  Required scope: `conversations:write`
   */
  removeConversationTag: (input: {
    tag_ids: (ResourceId)[];
    /** The conversation ID */
    conversation_id: string;
  }) => Promise<undefined>;

  /**
   * Lists the custom fields that can be attached to a Contact.  > ⚠️ Deprecated endpoint > > This endpoint has been deprecated. Please use the fully compatible `GET /contacts/custom_fields` endpoint instead.   Required scope: `custom_fields:read`
   */
  listCustomFields: () => Promise<{ _links?: { self?: string }; _results?: (CustomFieldResponse)[] }>;

  /**
   * Download an attachment file.  Required scope: `attachments:read`
   */
  downloadAttachment: (input: {
    /** The Attachment ID */
    attachment_link_id: string;
  }) => Promise<string>;

  /**
   * Delete a draft message.  Required scope: `drafts:delete`
   */
  deleteDraft: (input: {
    /** Version of the draft */
    version: string;
    /** The draft ID */
    draft_id: string;
  }) => Promise<undefined>;

  /**
   * Edit a draft message.  Required scope: `drafts:write`
   */
  editDraft: (input: {
    /** ID of the teammate on behalf of whom the draft will be created. Alternatively, you can supply the author ID as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). If omitted, will post as the API Token or Application making the request. */
    author_id?: string;
    /** List of recipient handles who will receive the message once the draft is sent */
    to?: (string)[];
    /** List of recipient handles who will receive a copy of the message once the draft is sent */
    cc?: (string)[];
    /** List of the recipient handles who will receive a blind copy of the message once the draft is sent */
    bcc?: (string)[];
    /** Subject of the draft. */
    subject?: string;
    /** Body of the draft */
    body: string;
    /** Body for the quote that the message is referencing. Only available on email channels. */
    quote_body?: string;
    /** Binary data of attached files. Must use `Content-Type: multipart/form-data` if specified. See [example](https://gist.github.com/hdornier/e04d04921032e98271f46ff8a539a4cb) or read more about [Attachments](https://dev.frontapp.com/docs/attachments-1). Max 25 MB. */
    attachments?: (string)[];
    /** Mode of the draft to update. Can only be 'shared' (draft is visible to all teammates with access to the conversation). */
    mode?: "shared";
    /** ID of the signature to attach to this draft. If null, no signature is attached. */
    signature_id?: string;
    /** Whether or not Front should try to resolve a signature for the message. Is ignored if signature_id is included. Default false; */
    should_add_default_signature?: boolean;
    /** ID of the channel from which the draft will be sent. Alternatively, you can supply the channel address as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    channel_id: string;
    /** Version of the draft */
    version?: string;
    /** The draft ID */
    message_id: string;
  }) => Promise<MessageResponse>;

  /**
   * Lists all the detailed events which occurred in the inboxes of the company ordered in reverse chronological order (newest first). Refer to the [Events](https://dev.frontapp.com/reference/events) topic for more information, including sorting and filtering.   Required scope: `events:*:read`
   */
  listEvents: (input: {
    /** [Search query object](https://dev.frontapp.com/docs/query-object-q) with optional properties `before`, `after`, `types`, or `inboxes`. `before` and `after` should be a timestamp in seconds with up to 3 decimal places. `types` should be a list of [event types](https://dev.frontapp.com/reference/events). `inboxes` should be a list of inbox IDs. */
    q?: string;
    /** Max number of results per page (max 15) */
    limit?: number;
    /** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
    page_token?: string;
    /** Field used to sort the events. Only supports `created_at`. */
    sort_by?: string;
    /** Order by which results should be sorted */
    sort_order?: "asc" | "desc";
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (EventResponse)[] }>;

  /**
   * Fetch an event. Refer to the [Events](https://dev.frontapp.com/reference/events) topic for more information, including sorting and filtering.   Required scope: `events:*:read`
   */
  getEvent: (input: {
    /** The event ID */
    event_id: string;
  }) => Promise<EventResponse>;

  /**
   * List the inboxes of the company.  Required scope: `inboxes:read`
   */
  listInboxes: () => Promise<{ _links?: { self?: string }; _results?: (InboxResponse)[] }>;

  /**
   * Create an inbox in the oldest active workspace that the token has access to. If you need to specify the workspace, we recommend using the [Create team inbox](https://dev.frontapp.com/reference/create-team-inbox) endpoint instead.  Required scope: `inboxes:write`
   */
  createInbox: (input: {
    /** The name of the inbox */
    name: string;
    /** An array of teammate IDs that should have access to the inbox. Alternatively, you can supply teammate emails as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    teammate_ids?: (ResourceId)[];
    /** Whether the inbox is public or not */
    is_public?: boolean;
    /** Custom fields for this inbox */
    custom_fields?: CustomFieldParameter;
  }) => Promise<InboxResponse>;

  /**
   * Lists the custom fields that can be attached to an Inbox.  Required scope: `custom_fields:read`
   */
  listInboxCustomFields: () => Promise<{ _links?: { self?: string }; _results?: (CustomFieldResponse)[] }>;

  /**
   * Fetch an inbox.  Required scope: `inboxes:read`
   */
  getInbox: (input: {
    /** The Inbox ID */
    inbox_id: string;
  }) => Promise<InboxResponse>;

  /**
   * List the channels in an inbox.  Required scope: `channels:read`
   */
  listInboxChannels: (input: {
    /** The Inbox ID */
    inbox_id: string;
  }) => Promise<{ _links?: { self?: string }; _results?: (ChannelResponse)[] }>;

  /**
   * Create a channel in an inbox.  Required scope: `channels:write`
   */
  createAChannel: (input: {
    /** Name of the channel */
    name?: string;
    /** Settings of the channel */
    settings?: { undo_send_time?: 0 | 5 | 10 | 15 | 30 | 60; all_teammates_can_reply?: boolean; webhook_url?: string; sid?: string; auth_token?: string };
    /** Type of the channel */
    type: "custom" | "smtp" | "twilio";
    /** Sending address of your channel. Required for SMTP and Twilio channels. */
    send_as?: string;
    /** The Inbox ID */
    inbox_id: string;
  }) => Promise<undefined>;

  /**
   * List the conversations in an inbox. For more advanced filtering, see the [search endpoint](https://dev.frontapp.com/reference/conversations#search-conversations).   Required scope: `conversations:read`
   */
  listInboxConversations: (input: {
    /** The Inbox ID */
    inbox_id: string;
    /** [Search query object](https://dev.frontapp.com/docs/query-object-q) with a property `statuses`, whose value should be a list of conversation statuses (`assigned`, `unassigned`, `archived`, or `trashed`). If ticketing is enabled, this endpoint accepts either `status_categories` (`open`, `waiting`, `resolved`) or `status_ids` as an alternative. */
    q?: string;
    /** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
    limit?: number;
    /** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
    page_token?: string;
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (ConversationResponse)[] }>;

  /**
   * Use this endpoint to import conversations into Front without sending data through a channel. Typical use cases include importing historical conversations or creating new conversations from non-standard sources, such as web form submissions that can't use the default Form channel (for example, forms that don't have static URLs or form providers that send email notifications after submission). Avoid using this endpoint for conversations that can be handled by a dedicated Front channel—instead, use the [Create message](https://dev.frontapp.com/reference/create-message) endpoint to send (rather than import) a new message.  Required scope: `messages:write`
   */
  importInboxMessage: (input: {
    /** Data of the sender */
    sender: { author_id?: string; name?: string; handle: string };
    /** List of the recipient handles who will receive this message */
    to: (string)[];
    /** List of the recipient handles who will receive a copy of this message */
    cc?: (string)[];
    /** List of the recipient handles who will receive a blind copy of this message */
    bcc?: (string)[];
    /** Subject of the message */
    subject?: string;
    /** Body of the message */
    body: string;
    /** Format of the message body. Can be `markdown` (default) or `html`, and can only be specified for `email` type. */
    body_format?: "html" | "markdown";
    /** External identifier of the message. Front won't import two messages with the same external ID. */
    external_id: string;
    /** Date at which the message as been sent or received. */
    created_at: number;
    /** Type of the message to import. Default is `email`. */
    type?: "email" | "sms" | "intercom" | "custom";
    /** ID of the teammate who will be assigned to the conversation. */
    assignee_id?: string;
    /** List of tag names to add to the conversation */
    tags?: (string)[];
    /** If supplied, Front will thread this message into conversation with the given ID. Note that including this parameter nullifies the `thread_ref` parameter _completely_. */
    conversation_id?: string;
    metadata: { thread_ref?: string; is_inbound: boolean; is_archived?: boolean; should_skip_rules?: boolean };
    /** Binary data of attached files. Must use `Content-Type: multipart/form-data` if specified. See [example](https://gist.github.com/hdornier/e04d04921032e98271f46ff8a539a4cb) or read more about [Attachments](https://dev.frontapp.com/docs/attachments-1).  Max 25 MB. */
    attachments?: (string)[];
    /** The Inbox ID */
    inbox_id: string;
  }) => Promise<{ status?: string; message_uid?: string }>;

  /**
   * List the teammates with access to an inbox.  Required scope: `teammates:read`
   */
  listInboxAccess: (input: {
    /** The Inbox ID */
    inbox_id: string;
  }) => Promise<{ _links?: { self?: string }; _results?: (TeammateResponse)[] }>;

  /**
   * Give access to one or more teammates to an inbox.  Required scope: `inboxes:write`
   */
  addInboxAccess: (input: {
    teammate_ids: (ResourceId)[];
    /** The Inbox ID */
    inbox_id: string;
  }) => Promise<undefined>;

  /**
   * Remove access of one or more teammates from an inbox.  Required scope: `inboxes:write`
   */
  removesInboxAccess: (input: {
    teammate_ids: (ResourceId)[];
    /** The Inbox ID */
    inbox_id: string;
  }) => Promise<undefined>;

  /**
   * Fetches a knowledge base article.  Required scope: `knowledge_bases:read`
   */
  getAKnowledgeBaseArticle: (input: {
    /** The ID of the article to fetch */
    article_id: string;
  }) => Promise<KnowledgeBaseArticleSlimResponse>;

  /**
   * Deletes an article and all its content and translations.  Required scope: `knowledge_bases:delete`
   */
  deleteAnArticle: (input: {
    /** The ID of the article to delete */
    article_id: string;
  }) => Promise<KnowledgeBaseArticleSlimResponse>;

  /**
   * Fetches a knowledge base article with content in the default locale.  Required scope: `knowledge_bases:read`
   */
  getKnowledgeBaseArticleWithContentInDefaultLocale: (input: {
    /** The ID of the article to fetch */
    article_id: string;
  }) => Promise<KnowledgeBaseArticleResponse>;

  /**
   * Updates an article's content in the default locale  Required scope: `knowledge_bases:write`
   */
  updateArticleContentInDefaultLocale: (input: {
    /** Teammate ID of the article author */
    author_id?: string;
    /** Subject of the article */
    subject?: string;
    /** HTML content of the article */
    content?: string;
    /** Article status */
    status?: "draft" | "published";
    /** The ID of the article to update */
    article_id: string;
  }) => Promise<KnowledgeBaseArticleResponse>;

  /**
   * Downloads the attachment from an article.  Required scope: `knowledge_bases:read`
   */
  downloadAttachmentFromAnArticle: (input: {
    /** The ID of the article */
    article_id: string;
    /** The ID of the file to download */
    attachment_id: string;
  }) => Promise<string>;

  /**
   * Fetches a knowledge base article with content for a given locale.  Required scope: `knowledge_bases:read`
   */
  getKnowledgeBaseArticleWithContentInSpecifiedLocale: (input: {
    /** The ID of the article to fetch */
    article_id: string;
    /** The [locale](https://dev.frontapp.com/reference/knowledge-bases#locales) of the content to fetch */
    locale: string;
  }) => Promise<KnowledgeBaseArticleResponse>;

  /**
   * Updates an article's content for a given locale.  Required scope: `knowledge_bases:write`
   */
  updateArticleContentInSpecifiedLocale: (input: {
    /** Teammate ID of the article author */
    author_id?: string;
    /** Subject of the article */
    subject?: string;
    /** HTML content of the article */
    content?: string;
    /** Article status */
    status?: "draft" | "published";
    /** The ID of the article to update */
    article_id: string;
    /** The [locale](https://dev.frontapp.com/reference/knowledge-bases#locales) of the updated content */
    locale: string;
  }) => Promise<KnowledgeBaseArticleResponse>;

  /**
   * Fetches a knowledge base category.  Required scope: `knowledge_bases:read`
   */
  getAKnowledgeBaseCategory: (input: {
    /** The ID of the category to fetch */
    category_id: string;
  }) => Promise<KnowledgeBaseCategorySlimResponse>;

  /**
   * Deletes a knowledge base category.  > ⚠️ Warning > > When a category is deleted, all articles in the category are also deleted.   Required scope: `knowledge_bases:delete`
   */
  deleteAKnowledgeBaseCategory: (input: {
    /** The ID of the category to delete */
    category_id: string;
  }) => Promise<undefined>;

  /**
   * List articles in a category.  Required scope: `knowledge_bases:read`
   */
  listArticlesInACategory: (input: {
    /** The ID of the category */
    category_id: string;
    /** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
    limit?: number;
    /** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
    page_token?: string;
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (KnowledgeBaseArticleSlimResponse)[] }>;

  /**
   * Fetches a knowledge base category with content in the default locale.  Required scope: `knowledge_bases:read`
   */
  getKnowledgeBaseCategoryContentInDefaultLocale: (input: {
    /** The ID of the category to fetch */
    category_id: string;
  }) => Promise<KnowledgeBaseCategoryResponse>;

  /**
   * Updates a knowledge base category in the default locale. Will republish the knowledge base if the knowledge base is currently published.  Required scope: `knowledge_bases:write`
   */
  updateKnowledgeBaseCategoryInDefaultLocale: (input: {
    /** Name of the knowledge base category */
    name?: string;
    /** Description of the knowledge base category */
    description?: string;
    /** The ID of the category to update */
    category_id: string;
  }) => Promise<KnowledgeBaseCategoryResponse>;

  /**
   * Fetches a knowledge base category with content for a given locale.  Required scope: `knowledge_bases:read`
   */
  getKnowledgeBaseCategoryWithContentInSpecifiedLocale: (input: {
    /** The ID of the category to fetch */
    category_id: string;
    /** The [locale](https://dev.frontapp.com/reference/knowledge-bases#locales) of the content to fetch */
    locale: string;
  }) => Promise<KnowledgeBaseCategoryResponse>;

  /**
   * Updates a knowledge base category for a given locale. Will republish the knowledge base if the knowledge base is currently published.  Required scope: `knowledge_bases:write`
   */
  updateKnowledgeBaseCategoryInSpecifiedLocale: (input: {
    /** Name of the knowledge base category */
    name?: string;
    /** Description of the knowledge base category */
    description?: string;
    /** The ID of the category to update */
    category_id: string;
    /** The [locale](https://dev.frontapp.com/reference/knowledge-bases#locales) of the updated content */
    locale: string;
  }) => Promise<KnowledgeBaseCategoryResponse>;

  /**
   * List the knowledge bases of the company.  Required scope: `knowledge_bases:read`
   */
  listKnowledgeBases: () => Promise<{ _links?: { self?: string }; _results?: (KnowledgeBaseSlimResponse)[] }>;

  /**
   * Creates a knowledge base.  Required scope: `knowledge_bases:write`
   */
  createAKnowledgeBase: (input: {
    /** Name of the knowledge base */
    name: string;
    /** Determines if the knowledge base is publicly available or private only to your company */
    type?: "internal" | "external";
  }) => Promise<KnowledgeBaseResponse>;

  /**
   * Fetches a knowledge base.  Required scope: `knowledge_bases:read`
   */
  getAKnowledgeBase: (input: {
    /** The ID of the knowledge base to fetch */
    knowledge_base_id: string;
  }) => Promise<KnowledgeBaseSlimResponse>;

  /**
   * List articles in a knowledge base  Required scope: `knowledge_bases:read`
   */
  listArticlesInAKnowledgeBase: (input: {
    /** The ID of the knowledge base */
    knowledge_base_id: string;
    /** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
    limit?: number;
    /** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
    page_token?: string;
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (KnowledgeBaseArticleSlimResponse)[] }>;

  /**
   * Creates an article in a knowledge base in the default locale.  Required scope: `knowledge_bases:write`
   */
  createArticleInAKnowledgeBaseInDefaultLocale: (input: {
    /** ID of the category this article belongs to */
    category_id?: string;
    /** Teammate ID of the article author */
    author_id?: string;
    /** Subject of the article */
    subject?: string;
    /** HTML content of the article */
    content?: string;
    /** Article status */
    status?: "draft" | "published";
    /** The ID of the knowledge base to create the article in */
    knowledge_base_id: string;
  }) => Promise<KnowledgeBaseArticleResponse>;

  /**
   * List categories in a knowledge base.  Required scope: `knowledge_bases:read`
   */
  listCategoriesInAKnowledgeBase: (input: {
    /** The ID of the knowledge base */
    knowledge_base_id: string;
    /** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
    limit?: number;
    /** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
    page_token?: string;
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (KnowledgeBaseCategorySlimResponse)[] }>;

  /**
   * Creates a knowledge base category in the default locale.  Required scope: `knowledge_bases:write`
   */
  createKnowledgeBaseCategoryInDefaultLocale: (input: {
    /** ID of the parent category */
    parent_category_id?: string;
    /** Name of the knowledge base category */
    name: string;
    /** Description of the knowledge base category */
    description?: string;
    /** The ID of the knowledge base to create the category in */
    knowledge_base_id: string;
  }) => Promise<KnowledgeBaseCategoryResponse>;

  /**
   * Fetches a knowledge base with its content in the default locale.  Required scope: `knowledge_bases:read`
   */
  getAKnowledgeBaseWithContentInDefaultLocale: (input: {
    /** The ID of the knowledge base to fetch */
    knowledge_base_id: string;
  }) => Promise<KnowledgeBaseResponse>;

  /**
   * Updates a knowledge base in the default locale. Will republish the knowledge base if the knowledge base is currently published.  Required scope: `knowledge_bases:write`
   */
  updateKnowledgeBaseInDefaultLocale: (input: {
    /** Name of the knowledge base */
    name?: string;
    /** The ID of the knowledge base to update */
    knowledge_base_id: string;
  }) => Promise<KnowledgeBaseResponse>;

  /**
   * Create an article for a given locale in a knowledge base.  Required scope: `knowledge_bases:write`
   */
  createArticleInAKnowledgeBaseInSpecifiedLocale: (input: {
    /** ID of the category this article belongs to */
    category_id?: string;
    /** Teammate ID of the article author */
    author_id?: string;
    /** Subject of the article */
    subject?: string;
    /** HTML content of the article */
    content?: string;
    /** Article status */
    status?: "draft" | "published";
    /** The ID of the knowledge base to create the article in */
    knowledge_base_id: string;
    /** The [locale](https://dev.frontapp.com/reference/knowledge-bases#locales) of the article's content */
    locale: string;
  }) => Promise<KnowledgeBaseArticleResponse>;

  /**
   * Creates a knowledge base category for a given locale.  Required scope: `knowledge_bases:write`
   */
  createKnowledgeBaseCategoryInSpecifiedLocale: (input: {
    /** ID of the parent category */
    parent_category_id?: string;
    /** Name of the knowledge base category */
    name: string;
    /** Description of the knowledge base category */
    description?: string;
    /** The ID of the knowledge base to create the category in */
    knowledge_base_id: string;
    /** The [locale](https://dev.frontapp.com/reference/knowledge-bases#locales) of the category's content */
    locale: string;
  }) => Promise<KnowledgeBaseCategoryResponse>;

  /**
   * Fetches a knowledge base with its content for a given locale.  Required scope: `knowledge_bases:read`
   */
  getAKnowledgeBaseWithContentInSpecifiedLocale: (input: {
    /** The ID of the knowledge base to fetch */
    knowledge_base_id: string;
    /** The [locale](https://dev.frontapp.com/reference/knowledge-bases#locales) of the content to fetch */
    locale: string;
  }) => Promise<KnowledgeBaseResponse>;

  /**
   * Updates a knowledge base for a given locale. Will republish the knowledge base if the knowledge base is currently published.  Required scope: `knowledge_bases:write`
   */
  updateKnowledgeBaseInSpecifiedLocale: (input: {
    /** Name of the knowledge base */
    name?: string;
    /** The ID of the knowledge base to update */
    knowledge_base_id: string;
    /** The [locale](https://dev.frontapp.com/reference/knowledge-bases#locales) of the updated content */
    locale: string;
  }) => Promise<KnowledgeBaseResponse>;

  /**
   * List the links of the company paginated by id. Allows filtering by link type via the q.types param. These links include application objects; for more details, see the [Links](https://dev.frontapp.com/reference/links) topic.   Required scope: `links:read`
   */
  listLinks: (input: {
    /** [Search query object](https://dev.frontapp.com/docs/query-object-q) with a property `types`, whose value should be a list of link types. Links created via the API have type `web` and links created by application objects have type `app_<uid>`, matching the app UID where the object is configured. There are also types `jira`, `asana`, `monday`, `trello`, and `github`, which correspond to the integrations built by Front. */
    q?: string;
    /** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
    limit?: number;
    /** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
    page_token?: string;
    /** Field used to sort the links. Only supports `id`. */
    sort_by?: string;
    /** Order by which results should be sorted */
    sort_order?: "asc" | "desc";
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (LinkResponse)[] }>;

  /**
   * Create a link. You must supply either `pattern` or `external_url` in the request, but not both (`pattern` is for application objects while `external_url` is for standard links). If `pattern` is provided, the API call updates the application objects matching the exact pattern. Keep in mind this endpoint only creates or updates an existing link from an application object. It does not create new application objects. If the link is resolved to an installed links integration, any name retrieved from the integration will override the provided name in the request.  Required scope: `links:write`
   */
  createLink: (input: {
    /** Name of the link. If none is specified, the external_url is used as a default */
    name?: string;
    /** Underlying identifying url of the link */
    external_url?: string;
    /** The string that application object configurations will match on to update a specific application object. For example, if you've configured an application object to match on ORDER-{Digits}, and you want to specifically update the application objects for ORDER-777 to retrieve the latest information from external systems, send "ORDER-777". Repeat for other specific identifiers, such as "ORDER-435". */
    pattern?: string;
  }) => Promise<LinkResponse>;

  /**
   * Lists the custom fields that can be attached to a Link. For more information on links, see the [Links](https://dev.frontapp.com/reference/links) topic.   Required scope: `custom_fields:read`
   */
  listLinkCustomFields: () => Promise<{ _links?: { self?: string }; _results?: (CustomFieldResponse)[] }>;

  /**
   * Fetch a link. For more information on links, see the [Links](https://dev.frontapp.com/reference/links) topic.   Required scope: `links:read`
   */
  getLink: (input: {
    /** The link ID */
    link_id: string;
  }) => Promise<LinkResponse>;

  /**
   * Update a link. For more information on links, see the [Links](https://dev.frontapp.com/reference/links) topic.   Required scope: `links:write`
   */
  updateALink: (input: {
    /** Name of the link */
    name?: string;
    /** The Link ID */
    link_id: string;
  }) => Promise<undefined>;

  /**
   * List the conversations linked to a specific link. For more advanced filtering, see the [search endpoint](https://dev.frontapp.com/reference/conversations#search-conversations). For more information on links, see the [Links](https://dev.frontapp.com/reference/links) topic.   Required scope: `conversations:read`
   */
  listLinkConversations: (input: {
    /** The Link ID */
    link_id: string;
    /** [Search query object](https://dev.frontapp.com/docs/query-object-q) with a property `statuses`, whose value should be a list of conversation statuses (`assigned`, `unassigned`, `archived`, or `trashed`). If ticketing is enabled, this endpoint accepts either `status_categories` (`open`, `waiting`, `resolved`) or `status_ids` as an alternative. */
    q?: string;
    /** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
    limit?: number;
    /** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
    page_token?: string;
    /** Field used to sort the conversations. Only supports `date`. */
    sort_by?: string;
    /** Order by which results should be sorted */
    sort_order?: "asc" | "desc";
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (ConversationResponse)[] }>;

  /**
   * Fetch the details of the API token.
   */
  apiTokenDetails: () => Promise<IdentityResponse>;

  /**
   * List the message template folders.  Required scope: `message_templates:read`
   */
  listFolders: (input: {
    /** Field used to sort the message template folders. Either `created_at` or `updated_at`. */
    sort_by?: string;
    /** Order by which results should be sorted */
    sort_order?: "asc" | "desc";
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (MessageTemplateFolderResponse)[] }>;

  /**
   * Create a new message template folder in the oldest active workspace that the token has access to. If you need to specify the workspace, we recommend using the [Create team folder](https://dev.frontapp.com/reference/create-team-folder) endpoint instead.  Required scope: `message_templates:write`
   */
  createFolder: (input: {
    /** Name of the message template folder */
    name: string;
    /** ID of the parent folder to be placed into. Goes into the root folder if unspecified or if null. */
    parent_folder_id?: string;
  }) => Promise<MessageTemplateFolderResponse>;

  /**
   * Fetch a message template folder.  Required scope: `message_templates:read`
   */
  getFolder: (input: {
    /** The message template folder ID */
    message_template_folder_id: string;
  }) => Promise<MessageTemplateFolderResponse>;

  /**
   * Update message template folder  Required scope: `message_templates:write`
   */
  updateFolder: (input: {
    /** Name of the message template folder */
    name?: string;
    /** ID of the parent folder to be placed into. Goes into the root folder if unspecified or if null. */
    parent_folder_id?: string;
    /** The message template folder ID */
    message_template_folder_id: string;
  }) => Promise<MessageTemplateFolderResponse>;

  /**
   * Delete a message template folder and child folders/templates  Required scope: `message_templates:delete`
   */
  deleteFolder: (input: {
    /** The message template folder id */
    message_template_folder_id: string;
  }) => Promise<{ status?: string; message_template_folder_id?: string }>;

  /**
   * Fetch the child message templates folders of a message template folder.  Required scope: `message_templates:read`
   */
  getChildFolders: (input: {
    /** The message template folder ID */
    message_template_folder_id: string;
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (MessageTemplateFolderResponse)[] }>;

  /**
   * Create a new message template folder as a child of the given folder  Required scope: `message_templates:write`
   */
  createChildFolder: (input: {
    /** Name of the message template folder */
    name: string;
    /** The parent message template folder ID */
    message_template_folder_id: string;
  }) => Promise<MessageTemplateFolderResponse>;

  /**
   * Fetch the child message templates of a message template folder.  Required scope: `message_templates:read`
   */
  getChildTemplates: (input: {
    /** The message template folder ID */
    message_template_folder_id: string;
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (MessageTemplateFolderResponse)[] }>;

  /**
   * Create a new message template as a child of the given folder  Required scope: `message_templates:write`
   */
  createChildTemplate: (input: {
    /** Name of the message template */
    name: string;
    /** Subject of the message template. */
    subject?: string;
    /** Body of the message template. You can supply HTML with inline CSS to structure and style your template. */
    body: string;
    /** The specific inboxes this template is available in. If unspecified or null, then it will be available in all inboxes. Array should be non-empty. */
    inbox_ids?: (string)[];
    /** The parent message template folder ID */
    message_template_folder_id: string;
  }) => Promise<MessageTemplateResponse>;

  /**
   * List the message templates.  Required scope: `message_templates:read`
   */
  listMessageTemplates: (input: {
    /** Field used to sort the message templates. Either `created_at`, `updated_at`, or `sort_order`. */
    sort_by?: string;
    /** Order by which results should be sorted */
    sort_order?: "asc" | "desc";
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (MessageTemplateResponse)[] }>;

  /**
   * Create a new message template in the oldest active workspace that the token has access to. If you need to specify the workspace, we recommend using the [Create team message template](https://dev.frontapp.com/reference/create-team-message-template) endpoint instead.  Required scope: `message_templates:write`
   */
  createMessageTemplate: (input: {
    /** Name of the message template */
    name: string;
    /** Subject of the message template. */
    subject?: string;
    /** Body of the message template. You can supply HTML with inline CSS to structure and style your template. */
    body: string;
    /** ID of the message template folder to place this message template in */
    folder_id?: string;
    /** The specific inboxes this template is available in. If unspecified or null, then it will be available in all inboxes. Array should be non-empty. */
    inbox_ids?: (string)[];
    /** Binary data of attached files. Must use `Content-Type: multipart/form-data` if specified. See [example](https://dev.frontapp.com/docs/attachments-1).  Max 25 MB. */
    attachments?: (string)[];
  }) => Promise<MessageTemplateResponse>;

  /**
   * Fetch a message template.  Required scope: `message_templates:read`
   */
  getMessageTemplate: (input: {
    /** The message template ID */
    message_template_id: string;
  }) => Promise<MessageTemplateResponse>;

  /**
   * Update a message template.  Required scope: `message_templates:write`
   */
  updateMessageTemplate: (input: {
    /** The message template ID */
    message_template_id: string;
  }) => Promise<MessageTemplateResponse>;

  /**
   * Delete a message template  Required scope: `message_templates:delete`
   */
  deleteMessageTemplate: (input: {
    /** The message template ID */
    message_template_id: string;
  }) => Promise<undefined>;

  /**
   * Download an attachment file for a given message template ID  Required scope: `attachments:read`
   */
  downloadAttachmentForAMessageTemplate: (input: {
    /** The Message Template ID */
    message_template_id: string;
    /** The Attachment ID */
    attachment_link_id: string;
  }) => Promise<string>;

  /**
   * Fetch a message.  > ℹ️ The HTTP Header `Accept` can be used to request the message in a different format. > By default, Front will return the documented JSON response. By requesting `message/rfc822`, the response will contain the message in the EML format (for email messages only).   Required scope: `messages:read`
   */
  getMessage: (input: {
    /** The message ID */
    message_id: string;
  }) => Promise<MessageResponse>;

  /**
   * Download an attachment file for a given message id. Should be used by partner channels.  Required scope: `attachments:read`
   */
  downloadAttachmentForAMessage: (input: {
    /** The Message ID */
    message_id: string;
    /** The Attachment ID */
    attachment_link_id: string;
  }) => Promise<string>;

  /**
   * Get the seen receipts for the given message. If no seen-by information is available, there will be a single entry for the first time the message was seen by any recipient. If seen-by information is available, there will be an entry for each recipient who has seen the message.  Required scope: `messages:read`
   */
  getMessageSeenStatus: (input: {
    /** The message ID */
    message_id: string;
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (SeenReceiptResponse)[] }>;

  /**
   * Mark an outbound message from Front as seen. Note, the message seen route should only be called in response to an actual end-user's message-seen action. In accordance with this behavior, the route is rate limited to 10 requests per message per hour.  Required scope: `messages:write`
   */
  markMessageSeen: (input: {
    body?: { [key: string]: unknown };
    /** The message ID */
    message_id: string;
  }) => Promise<undefined>;

  /**
   * List the rules of the company.  Required scope: `rules:read`
   */
  listRules: () => Promise<{ _links?: { self?: string }; _results?: (RuleResponse)[] }>;

  /**
   * Fetch a rule.  Required scope: `rules:read`
   */
  getRule: (input: {
    /** The Rule ID */
    rule_id: string;
  }) => Promise<RuleResponse>;

  /**
   * List the shifts.  Required scope: `shifts:read`
   */
  listShifts: () => Promise<{ _links?: { self?: string }; _results?: (ShiftResponse)[] }>;

  /**
   * Create a shift in the oldest active workspace that the token has access to. If you need to specify the workspace, we recommend using the [Create team shift](https://dev.frontapp.com/reference/create-team-shift) endpoint instead.  Required scope: `shifts:write`
   */
  createShift: (input: {
    /** Name of the shift */
    name: string;
    /** Color of the shift */
    color: "black" | "grey" | "pink" | "purple" | "blue" | "teal" | "green" | "yellow" | "orange" | "red";
    /** A timezone name as defined in the IANA tz database */
    timezone: string;
    /** The shift intervals per day of the week */
    times: ShiftIntervals;
    /** List of all the teammate ids who will be part of this shift. Alternatively, you can supply emails as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    teammate_ids: (ResourceId)[];
  }) => Promise<ShiftResponse>;

  /**
   * Fetch a shift.  Required scope: `shifts:read`
   */
  getShift: (input: {
    /** The Shift ID */
    shift_id: string;
  }) => Promise<ShiftResponse>;

  /**
   * Update a shift.  Required scope: `shifts:write`
   */
  updateShift: (input: {
    /** Name of the shift */
    name?: string;
    /** Color of the shift */
    color?: "black" | "grey" | "pink" | "purple" | "blue" | "teal" | "green" | "yellow" | "orange" | "red";
    /** A timezone name as defined in the IANA tz database */
    timezone?: string;
    /** The shift intervals per day of the week */
    times?: ShiftIntervals;
    /** List of all the teammate ids who will be part of this shift. Alternatively, you can supply emails as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    teammate_ids?: (ResourceId)[];
    /** The Shift ID */
    shift_id: string;
  }) => Promise<undefined>;

  /**
   * List the teammates assigned to a shift.  Required scope: `teammates:read`
   */
  listShiftsTeammates: (input: {
    /** The Shift ID */
    shift_id: string;
  }) => Promise<{ _links?: { self?: string }; _results?: (TeammateResponse)[] }>;

  /**
   * Add teammates to a shift. The selected teammates must be in the team that owns the shift.  Required scope: `shifts:write`
   */
  addTeammatesToShift: (input: {
    teammate_ids: (ResourceId)[];
    /** The Shift ID */
    shift_id: string;
  }) => Promise<undefined>;

  /**
   * Remove teammates from a shift.  Required scope: `shifts:write`
   */
  removeTeammatesFromShift: (input: {
    teammate_ids: (ResourceId)[];
    /** The Shift ID */
    shift_id: string;
  }) => Promise<undefined>;

  /**
   * Get the given signature.  Required scope: `signatures:read`
   */
  getSignatures: (input: {
    /** The signature ID */
    signature_id: string;
  }) => Promise<SignatureResponse>;

  /**
   * Update signature  Required scope: `signatures:write`
   */
  updateSignature: (input: {
    /** Name of the signature */
    name?: string;
    /** Sender info of the signature that will appear in the From line of emails sent. */
    sender_info?: string;
    /** Body of the signature */
    body?: string;
    /** Whether or not the signature is visible in all individual channels for teammates in the given team. Can only be set for shared signatures. */
    is_visible_for_all_teammate_channels?: boolean;
    /** If true, the signature will be set as the default signature for the team or teammate. */
    is_default?: boolean;
    /** The specific shared channels this signature if available in. If null, then it will be available in all channels. If unspecified, will retain previous value. Alternatively, you can specify channels using a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    channel_ids?: (string)[];
    /** The signature ID */
    signature_id: string;
  }) => Promise<SignatureResponse>;

  /**
   * Delete signature  Required scope: `signatures:delete`
   */
  deleteSignature: (input: {
    /** The signature ID */
    signature_id: string;
  }) => Promise<undefined>;

  /**
   * List all the tags of the company that the API token has access to, whether they be company tags, team tags, or teammate tags.  Required scope: `tags:read`
   */
  listTags: (input: {
    /** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
    limit?: number;
    /** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
    page_token?: string;
    /** Field used to sort the tags. Only supports `id`. */
    sort_by?: string;
    /** Order by which results should be sorted */
    sort_order?: "asc" | "desc";
  }) => Promise<{ _links?: { self?: string }; _results?: (TagResponse)[] }>;

  /**
   * Create a tag in the oldest team (workspace). This is a legacy endpoint. Use the Create company tag, Create team tag, or Create teammate tag endpoints instead.  Required scope: `tags:write`
   */
  createTag: (input: {
    /** Name of the tag */
    name: string;
    /** Description of the tag */
    description?: string;
    /** Highlight color of the tag. */
    highlight?: "grey" | "pink" | "red" | "orange" | "yellow" | "green" | "light-blue" | "blue" | "purple";
    /** Whether the tag is visible in conversation lists. */
    is_visible_in_conversation_lists?: boolean;
  }) => Promise<TagResponse>;

  /**
   * Fetch a tag.  Required scope: `tags:read`
   */
  getTag: (input: {
    /** The tag ID */
    tag_id: string;
  }) => Promise<TagResponse>;

  /**
   * Update a tag.  Required scope: `tags:write`
   */
  updateATag: (input: {
    /** Name of the tag */
    name?: string;
    /** Description of the tag */
    description?: string;
    /** Highlight color of the tag. */
    highlight?: "grey" | "pink" | "red" | "orange" | "yellow" | "green" | "light-blue" | "blue" | "purple";
    /** ID of the parent of this tag. Set to `null` to remove  the parent tag. */
    parent_tag_id?: string;
    /** Whether the tag is visible in conversation lists. */
    is_visible_in_conversation_lists?: boolean;
    /** The tag ID */
    tag_id: string;
  }) => Promise<undefined>;

  /**
   * Delete a tag.  Required scope: `tags:delete`
   */
  deleteTag: (input: {
    /** The ID of the tag to delete */
    tag_id: string;
  }) => Promise<undefined>;

  /**
   * List the children of a specific tag.  Required scope: `tags:read`
   */
  listTagChildren: (input: {
    /** The tag ID */
    tag_id: string;
  }) => Promise<{ _links?: { self?: string }; _results?: (TagResponse)[] }>;

  /**
   * Creates a child tag.  Required scope: `tags:write`
   */
  createChildTag: (input: {
    /** Name of the tag */
    name: string;
    /** Description of the tag */
    description?: string;
    /** Highlight color of the tag. */
    highlight?: "grey" | "pink" | "red" | "orange" | "yellow" | "green" | "light-blue" | "blue" | "purple";
    /** Whether the tag is visible in conversation lists. */
    is_visible_in_conversation_lists?: boolean;
    /** The tag ID */
    tag_id: string;
  }) => Promise<TagResponse>;

  /**
   * List the conversations tagged with a tag. For more advanced filtering, see the [search endpoint](https://dev.frontapp.com/reference/conversations#search-conversations).   Required scope: `conversations:read`
   */
  listTaggedConversations: (input: {
    /** The ID of the tag */
    tag_id: string;
    /** [Search query object](https://dev.frontapp.com/docs/query-object-q) with a property `statuses`, whose value should be a list of conversation statuses (`assigned`, `unassigned`, `archived`, or `trashed`). If ticketing is enabled, this endpoint accepts either `status_categories` (`open`, `waiting`, `resolved`) or `status_ids` as an alternative. */
    q?: string;
    /** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
    limit?: number;
    /** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
    page_token?: string;
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (ConversationResponse)[] }>;

  /**
   * List the teammate groups in the company.  Required scope: `teammate_groups:read`
   */
  listCompanyTeammateGroups: () => Promise<{ _links?: { self?: string }; _results?: (TeammateGroupResponse)[] }>;

  /**
   * Create a new teammate group.  Required scope: `teammate_groups:write`
   */
  createCompanyTeammateGroup: (input: {
    /** Name of the teammate group */
    name: string;
    /** Description of the teammate group */
    description?: string;
    /** Permissions for the teammate group */
    permissions?: { contacts?: { access: string; contact_group_ids?: (string)[]; contact_list_ids?: (string)[] } };
  }) => Promise<TeammateGroupResponse>;

  /**
   * Fetch a teammate group.  Required scope: `teammate_groups:read`
   */
  getCompanyTeammateGroup: (input: {
    /** The teammate group ID. */
    teammate_group_id: string;
  }) => Promise<TeammateGroupResponse>;

  /**
   * Updates a teammate group. Note - You cannot modify a teammate group that is managed by SCIM.  Required scope: `teammate_groups:write`
   */
  updateACompanyTeammateGroup: (input: {
    /** Name of the teammate group */
    name?: string;
    /** Description of the teammate group */
    description?: string;
    /** Permissions for the teammate group */
    permissions?: { contacts?: { access: string; contact_group_ids?: (string)[]; contact_list_ids?: (string)[] } };
    /** The teammate group ID. */
    teammate_group_id: string;
  }) => Promise<undefined>;

  /**
   * Deletes a teammate group. Note - You cannot delete a teammate group that is managed by SCIM.  Required scope: `teammate_groups:delete`
   */
  deleteCompanyTeammateGroup: (input: {
    /** The teammate group ID. */
    teammate_group_id: string;
  }) => Promise<undefined>;

  /**
   * List inboxes that the teammate group has access to via its associated teams.  Required scope: `inboxes:read`
   */
  listCompanyTeammateGroupTeamInboxes: (input: {
    /** The teammate group ID. */
    teammate_group_id: string;
  }) => Promise<{ _links?: { self?: string }; _results?: (InboxResponse)[] }>;

  /**
   * Links non-public inboxes to the teammate group. The inbox must be part of a team that has been added to the teammate group.  Required scope: `teammate_groups:write`
   */
  addCompanyTeammateGroupTeamInboxes: (input: {
    inbox_ids: (ResourceId)[];
    /** The teammate group ID. */
    teammate_group_id: string;
  }) => Promise<undefined>;

  /**
   * Unlinks non-public inboxes from the teammate group.  Required scope: `teammate_groups:write`
   */
  removeCompanyTeammateGroupTeamInboxes: (input: {
    inbox_ids: (ResourceId)[];
    /** The teammate group ID. */
    teammate_group_id: string;
  }) => Promise<undefined>;

  /**
   * List teammate group teammates.  Required scope: `teammates:read`
   */
  listCompanyTeammateGroupTeammates: (input: {
    /** The teammate group ID. */
    teammate_group_id: string;
  }) => Promise<{ _links?: { self?: string }; _results?: (TeammateResponse)[] }>;

  /**
   * Add teammate group teammates. Note - You cannot modify a teammate group that is managed by SCIM.  Required scope: `teammate_groups:write`
   */
  addCompanyTeammateGroupTeammates: (input: {
    teammate_ids: (ResourceId)[];
    /** The teammate group ID. */
    teammate_group_id: string;
  }) => Promise<undefined>;

  /**
   * Remove teammate group teammates. Note - You cannot modify a teammate group that is managed by SCIM.  Required scope: `teammate_groups:write`
   */
  removeCompanyTeammateGroupTeammates: (input: {
    teammate_ids: (ResourceId)[];
    /** The teammate group ID. */
    teammate_group_id: string;
  }) => Promise<undefined>;

  /**
   * List teams added to the teammate group. Any teams added to the teammate group will automatically link public inboxes.  Required scope: `teams:read`
   */
  listCompanyTeammateGroupTeams: (input: {
    /** The teammate group ID. */
    teammate_group_id: string;
  }) => Promise<{ _links?: { self?: string }; _results?: (TeamPreviewResponse)[] }>;

  /**
   * Adds teams to the teammate group. Any teams added to the teammate group will automatically link public inboxes. Non-public inboxes can be added to the teammate group separately.  Required scope: `teammate_groups:write`
   */
  addCompanyTeammateGroupTeams: (input: {
    team_ids: (ResourceId)[];
    /** The teammate group ID. */
    teammate_group_id: string;
  }) => Promise<undefined>;

  /**
   * Remove teams from the teammate group. Unlinks to any associated team inboxes.  Required scope: `teammate_groups:write`
   */
  removeCompanyTeammateGroupTeams: (input: {
    team_ids: (ResourceId)[];
    /** The teammate group ID. */
    teammate_group_id: string;
  }) => Promise<undefined>;

  /**
   * List the teammates in the company.  Required scope: `teammates:read`
   */
  listTeammates: () => Promise<{ _links?: { self?: string }; _results?: (TeammateResponse)[] }>;

  /**
   * Lists the custom fields that can be attached to a Teammate.  Required scope: `custom_fields:read`
   */
  listTeammateCustomFields: () => Promise<{ _links?: { self?: string }; _results?: (CustomFieldResponse)[] }>;

  /**
   * Fetch a teammate.  Required scope: `teammates:read`
   */
  getTeammate: (input: {
    /** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    teammate_id: string;
  }) => Promise<TeammateResponse>;

  /**
   * Update a teammate.  Required scope: `teammates:write`
   */
  updateTeammate: (input: {
    /** New username. It must be unique and can only contains lowercase letters, numbers and underscores. */
    username?: string;
    /** New first name */
    first_name?: string;
    /** New last name */
    last_name?: string;
    /** New availability status */
    is_available?: boolean;
    /** Custom fields for this teammate. If you want to keep all custom fields the same when updating this resource, do not include any custom fields in the update. If you want to update custom fields, make sure to include all custom fields, not just the fields you want to add or update. If you send only the custom fields you want to update, the other custom fields will be erased. You can retrieve the existing custom fields before making the update to note the current fields. */
    custom_fields?: CustomFieldParameter;
    /** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    teammate_id: string;
  }) => Promise<undefined>;

  /**
   * List the channels of a teammate.  Required scope: `channels:read`
   */
  listTeammateChannels: (input: {
    /** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    teammate_id: string;
  }) => Promise<{ _links?: { self?: string }; _results?: (ChannelResponse)[] }>;

  /**
   * List the contact groups belonging to the requested teammate.  > ⚠️ Deprecated endpoint > > This endpoint has been deprecated. Please use the compatible contact list endpoints instead. > - `GET /teammates/{teammate_id}/contact_lists`.   Required scope: `contacts:read`
   */
  listTeammateGroups: (input: {
    /** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    teammate_id: string;
  }) => Promise<{ _links?: { self?: string }; _results?: (ContactListResponses)[] }>;

  /**
   * Create a new contact group for the requested teammate.  > ⚠️ Deprecated endpoint > > This endpoint has been deprecated. Please use the compatible contact list endpoints instead. > - `POST /teammates/{teammate_id}/contact_lists`.   Required scope: `contacts:write`
   */
  createTeammateGroup: (input: {
    /** Name of the contact list */
    name: string;
    /** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    teammate_id: string;
  }) => Promise<undefined>;

  /**
   * List the contact lists belonging to the requested teammate.  Required scope: `contacts:read`
   */
  listTeammateContactLists: (input: {
    /** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    teammate_id: string;
  }) => Promise<{ _links?: { self?: string }; _results?: (ContactListResponses)[] }>;

  /**
   * Create a new contact list for the requested teammate.  Required scope: `contacts:write`
   */
  createTeammateContactList: (input: {
    /** Name of the contact list */
    name: string;
    /** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    teammate_id: string;
  }) => Promise<undefined>;

  /**
   * List the contacts of a teammate.  Required scope: `contacts:read`
   */
  listTeammateContacts: (input: {
    /** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    teammate_id: string;
    /** [Search query object](https://dev.frontapp.com/docs/query-object-q) with the optional properties `updated_after` and `updated_before`, whose value should be a timestamp in seconds with up to 3 decimal places. */
    q?: string;
    /** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
    limit?: number;
    /** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
    page_token?: string;
    /** Field used to sort the contacts. Either `created_at` or `updated_at`. */
    sort_by?: string;
    /** Order by which results should be sorted */
    sort_order?: "asc" | "desc";
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (ContactResponse)[] }>;

  /**
   * Create a contact for a teammate.  Required scope: `contacts:write`
   */
  createTeammateContact: (input: {
    /** Contact name */
    name?: string;
    /** Contact description */
    description?: string;
    /** Binary data of avatar. Must use `Content-Type: multipart/form-data` if specified. See [example](https://gist.github.com/hdornier/e04d04921032e98271f46ff8a539a4cb) or read more about [Attachments](https://dev.frontapp.com/docs/attachments-1).  Max 25 MB. */
    avatar?: string;
    /** List of all the links of the contact */
    links?: (string)[];
    /** List of all the group names the contact belongs to. It will automatically create missing groups. ⚠️ Deprecated. Use `list_names` instead. */
    group_names?: (string)[];
    /** List of all the contact list names the contact belongs to. It will automatically create missing groups */
    list_names?: (string)[];
    /** Custom fields for this contact. If you want to keep all custom fields the same when updating this resource, do not include any custom fields in the update. If you want to update custom fields, make sure to include all custom fields, not just the fields you want to add or update. If you send only the custom fields you want to update, the other custom fields will be erased. You can retrieve the existing custom fields before making the update to note the current fields. */
    custom_fields?: CustomFieldParameter;
    /** List of the handles for this contact. Each handle object should include `handle` and `source` fields. */
    handles: (ContactHandle)[];
    /** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    teammate_id: string;
  }) => Promise<ContactResponse>;

  /**
   * List the conversations assigned to a teammate in reverse chronological order (most recently updated first). For more advanced filtering, see the [search endpoint](https://dev.frontapp.com/reference/conversations#search-conversations).   Required scope: `conversations:read`
   */
  listAssignedConversations: (input: {
    /** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    teammate_id: string;
    /** [Search query object](https://dev.frontapp.com/docs/query-object-q) with a property `statuses`, whose value should be a list of conversation statuses (`assigned`, `unassigned`, `archived`, or `trashed`). If ticketing is enabled, this endpoint accepts either `status_categories` (`open`, `waiting`, `resolved`) or `status_ids` as an alternative. */
    q?: string;
    /** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
    limit?: number;
    /** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
    page_token?: string;
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (ConversationResponse)[] }>;

  /**
   * Returns list of inboxes the teammate has access to.  Required scope: `inboxes:read`
   */
  listTeammateInboxes: (input: {
    /** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    teammate_id: string;
  }) => Promise<{ _links?: { self?: string }; _results?: (InboxResponse)[] }>;

  /**
   * List the message template folders belonging to the requested teammate.  Required scope: `message_templates:read`
   */
  listTeammateFolders: (input: {
    /** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    teammate_id: string;
    /** Field used to sort the message template folders. Either `created_at` or `updated_at`. */
    sort_by?: string;
    /** Order by which results should be sorted */
    sort_order?: "asc" | "desc";
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (MessageTemplateFolderResponse)[] }>;

  /**
   * Create a new message template folder belonging to the requested teammate.  Required scope: `message_templates:write`
   */
  createTeammateFolder: (input: {
    /** Name of the message template folder */
    name: string;
    /** ID of the parent folder to be placed into. Goes into the root folder if unspecified or if null. */
    parent_folder_id?: string;
    /** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    teammate_id: string;
  }) => Promise<MessageTemplateFolderResponse>;

  /**
   * List the message templates belonging to the requested teammate.  Required scope: `message_templates:read`
   */
  listTeammateMessageTemplates: (input: {
    /** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    teammate_id: string;
    /** Field used to sort the message templates. Either `created_at`, `updated_at`, or `sort_order`. */
    sort_by?: string;
    /** Order by which results should be sorted */
    sort_order?: "asc" | "desc";
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (MessageTemplateResponse)[] }>;

  /**
   * Create a new message template for the given teammate  Required scope: `message_templates:write`
   */
  createTeammateMessageTemplate: (input: {
    /** Name of the message template */
    name: string;
    /** Subject of the message template. */
    subject?: string;
    /** Body of the message template. You can supply HTML with inline CSS to structure and style your template. */
    body: string;
    /** ID of the message template folder to place this message template in */
    folder_id?: string;
    /** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    teammate_id: string;
  }) => Promise<MessageTemplateResponse>;

  /**
   * List the private inboxes of a teammate.  Required scope: `inboxes:read`
   */
  listTeammatePrivateInboxes: (input: {
    /** The teammate ID */
    teammate_id: string;
  }) => Promise<{ _links?: { self?: string }; _results?: (InboxResponse)[] }>;

  /**
   * Create a private inbox for a teammate.  Required scope: `inboxes:write`
   */
  createTeammatePrivateInbox: (input: {
    /** The name of the inbox */
    name: string;
    /** Custom fields for this inbox */
    custom_fields?: CustomFieldParameter;
    /** The teammate ID */
    teammate_id: string;
  }) => Promise<InboxResponse>;

  /**
   * List the rules of a teammate.  Required scope: `rules:read`
   */
  listTeammateRules: (input: {
    /** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    teammate_id: string;
  }) => Promise<{ _links?: { self?: string }; _results?: (RuleResponse)[] }>;

  /**
   * Lists all the shifts for the teammate.  Required scope: `shifts:read`
   */
  listTeammateShifts: (input: {
    /** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    teammate_id: string;
  }) => Promise<{ _links?: { self?: string }; _results?: (ShiftResponse)[] }>;

  /**
   * List the signatures belonging to the given teammate.  Required scope: `signatures:read`
   */
  listTeammateSignatures: (input: {
    /** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    teammate_id: string;
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (SignatureResponse)[] }>;

  /**
   * Create a new signature for the given teammate  Required scope: `signatures:write`
   */
  createTeammateSignature: (input: {
    /** Name of the signature */
    name: string;
    /** Sender info of the signature that will appear in the From line of emails sent. */
    sender_info?: string;
    /** Body of the signature */
    body: string;
    /** If true, the signature will be set as the default signature for the teammate. */
    is_default?: boolean;
    /** The specific channels this signature is available in. If omitted or null, the signature will be available in all channels the teammate has access to. Alternatively, you can specify channels using a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    channel_ids?: (string)[];
    /** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    teammate_id: string;
  }) => Promise<SignatureResponse>;

  /**
   * List the tags for a teammate.  Required scope: `tags:read`
   */
  listTeammateTags: (input: {
    /** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    teammate_id: string;
    /** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
    limit?: number;
    /** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
    page_token?: string;
    /** Field used to sort the tags. Only supports `id`. */
    sort_by?: string;
    /** Order by which results should be sorted */
    sort_order?: "asc" | "desc";
  }) => Promise<{ _links?: { self?: string }; _results?: (TagResponse)[] }>;

  /**
   * Create a tag for a teammate.  Required scope: `tags:write`
   */
  createTeammateTag: (input: {
    /** Name of the tag */
    name: string;
    /** Description of the tag */
    description?: string;
    /** Highlight color of the tag. */
    highlight?: "grey" | "pink" | "red" | "orange" | "yellow" | "green" | "light-blue" | "blue" | "purple";
    /** Whether the tag is visible in conversation lists. */
    is_visible_in_conversation_lists?: boolean;
    /** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    teammate_id: string;
  }) => Promise<TagResponse>;

  /**
   * List the time offs of a teammate.  Required scope: `time_off:read`
   */
  listTeammateTimeOffs: (input: {
    /** The teammate ID */
    teammate_id: string;
    /** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
    limit?: number;
    /** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
    page_token?: string;
    /** [Search query object](https://dev.frontapp.com/docs/query-object-q) with the optional properties `active_from` and `active_until`, whose value should be a timestamp in seconds with up to 3 decimal places. */
    q?: string;
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (TimeOffResponse)[] }>;

  /**
   * Create a time off for a teammate.  Required scope: `time_off:write`
   */
  createTimeOff: (input: {
    /** Name of the time off */
    name: string;
    /** Timestamp when the time off starts (in seconds) */
    start_at: number;
    /** Timestamp when the time off ends (in seconds), or null if open-ended */
    end_at?: number | null;
    auto_responder?: { body?: string; is_enabled?: boolean; is_contacts_only?: boolean; channel_ids?: (ResourceId)[] };
    /** The teammate ID. Alternatively, you can supply an email as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    teammate_id: string;
  }) => Promise<TimeOffResponse>;

  /**
   * List the teams (workspaces) in the company.  Required scope: `teams:read`
   */
  listTeams: () => Promise<{ _links?: { self?: string }; _results?: (TeamPreviewResponse)[] }>;

  /**
   * Fetch a team (workspace).  Required scope: `teams:read`
   */
  getTeam: (input: {
    /** The Team ID */
    team_id: string;
  }) => Promise<TeamResponse>;

  /**
   * List the channels of a team (workspace).  Required scope: `channels:read`
   */
  listTeamChannels: (input: {
    /** The team ID */
    team_id: string;
  }) => Promise<{ _links?: { self?: string }; _results?: (ChannelResponse)[] }>;

  /**
   * List contact groups belonging to the requested team (workspace).  > ⚠️ Deprecated endpoint > > This endpoint has been deprecated. Please use the compatible contact list endpoints instead. > - `GET /teams/{team_id}/contact_lists`.   Required scope: `contacts:read`
   */
  listTeamGroups: (input: {
    /** The team ID */
    team_id: string;
  }) => Promise<{ _links?: { self?: string }; _results?: (ContactListResponses)[] }>;

  /**
   * Create a new contact group for the requested team (workspace).  > ⚠️ Deprecated endpoint > > This endpoint has been deprecated. Please use the compatible contact list endpoints instead. > - `POST /teams/{team_id}/contact_lists`.   Required scope: `contacts:write`
   */
  createTeamGroup: (input: {
    /** Name of the contact list */
    name: string;
    /** The team ID */
    team_id: string;
  }) => Promise<undefined>;

  /**
   * List contact lists belonging to the requested team (workspace).  Required scope: `contacts:read`
   */
  listTeamContactLists: (input: {
    /** The team ID */
    team_id: string;
  }) => Promise<{ _links?: { self?: string }; _results?: (ContactListResponses)[] }>;

  /**
   * Create a new contact list for the requested team (workspace).  Required scope: `contacts:write`
   */
  createTeamContactList: (input: {
    /** Name of the contact list */
    name: string;
    /** The team ID */
    team_id: string;
  }) => Promise<undefined>;

  /**
   * List the contacts of a team (workspace).  Required scope: `contacts:read`
   */
  listTeamContacts: (input: {
    /** The team ID */
    team_id: string;
    /** [Search query object](https://dev.frontapp.com/docs/query-object-q) with the optional properties `updated_after` and `updated_before`, whose value should be a timestamp in seconds with up to 3 decimal places. */
    q?: string;
    /** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
    limit?: number;
    /** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
    page_token?: string;
    /** Field used to sort the contacts. Either `created_at` or `updated_at`. */
    sort_by?: string;
    /** Order by which results should be sorted */
    sort_order?: "asc" | "desc";
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (ContactResponse)[] }>;

  /**
   * Create a contact for a team (workspace).  Required scope: `contacts:write`
   */
  createTeamContact: (input: {
    /** Contact name */
    name?: string;
    /** Contact description */
    description?: string;
    /** Binary data of avatar. Must use `Content-Type: multipart/form-data` if specified. See [example](https://gist.github.com/hdornier/e04d04921032e98271f46ff8a539a4cb) or read more about [Attachments](https://dev.frontapp.com/docs/attachments-1).  Max 25 MB. */
    avatar?: string;
    /** List of all the links of the contact */
    links?: (string)[];
    /** List of all the group names the contact belongs to. It will automatically create missing groups. ⚠️ Deprecated. Use `list_names` instead. */
    group_names?: (string)[];
    /** List of all the contact list names the contact belongs to. It will automatically create missing groups */
    list_names?: (string)[];
    /** Custom fields for this contact. If you want to keep all custom fields the same when updating this resource, do not include any custom fields in the update. If you want to update custom fields, make sure to include all custom fields, not just the fields you want to add or update. If you send only the custom fields you want to update, the other custom fields will be erased. You can retrieve the existing custom fields before making the update to note the current fields. */
    custom_fields?: CustomFieldParameter;
    /** List of the handles for this contact. Each handle object should include `handle` and `source` fields. */
    handles: (ContactHandle)[];
    /** The team ID */
    team_id: string;
  }) => Promise<ContactResponse>;

  /**
   * List the inboxes belonging to a team (workspace).  Required scope: `inboxes:read`
   */
  listTeamInboxes: (input: {
    /** The team ID */
    team_id: string;
  }) => Promise<{ _links?: { self?: string }; _results?: (InboxResponse)[] }>;

  /**
   * Create an inbox for a team (workspace).  Required scope: `inboxes:write`
   */
  createTeamInbox: (input: {
    /** The name of the inbox */
    name: string;
    /** An array of teammate IDs that should have access to the inbox. Alternatively, you can supply teammate emails as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    teammate_ids?: (ResourceId)[];
    /** Whether the inbox is public or not */
    is_public?: boolean;
    /** Custom fields for this inbox */
    custom_fields?: CustomFieldParameter;
    /** The team ID */
    team_id: string;
  }) => Promise<InboxResponse>;

  /**
   * List the message template folders belonging to the requested team (workspace).  Required scope: `message_templates:read`
   */
  listTeamFolders: (input: {
    /** The team ID */
    team_id: string;
    /** Field used to sort the message template folders. Either `created_at` or `updated_at`. */
    sort_by?: string;
    /** Order by which results should be sorted */
    sort_order?: "asc" | "desc";
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (MessageTemplateFolderResponse)[] }>;

  /**
   * Create a new message template folder belonging to the requested team (workspace).  Required scope: `message_templates:write`
   */
  createTeamFolder: (input: {
    /** Name of the message template folder */
    name: string;
    /** ID of the parent folder to be placed into. Goes into the root folder if unspecified or if null. */
    parent_folder_id?: string;
    /** The team ID */
    team_id: string;
  }) => Promise<MessageTemplateFolderResponse>;

  /**
   * List the message templates belonging to the requested team (workspace).  Required scope: `message_templates:read`
   */
  listTeamMessageTemplates: (input: {
    /** The team ID */
    team_id: string;
    /** Field used to sort the message templates. Either `created_at`, `updated_at`, or `sort_order`. */
    sort_by?: string;
    /** Order by which results should be sorted */
    sort_order?: "asc" | "desc";
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (MessageTemplateResponse)[] }>;

  /**
   * Create a new message template for the given team (workspace).  Required scope: `message_templates:write`
   */
  createTeamMessageTemplate: (input: {
    /** Name of the message template */
    name: string;
    /** Subject of the message template. */
    subject?: string;
    /** Body of the message template. You can supply HTML with inline CSS to structure and style your template. */
    body: string;
    /** ID of the message template folder to place this message template in */
    folder_id?: string;
    /** The specific inboxes this template is available in. If unspecified or null, then it will be available in all inboxes. Array should be non-empty. */
    inbox_ids?: (string)[];
    /** Binary data of attached files. Must use `Content-Type: multipart/form-data` if specified. See [example](https://dev.frontapp.com/docs/attachments-1).  Max 25 MB. */
    attachments?: (string)[];
    /** The team ID */
    team_id: string;
  }) => Promise<MessageTemplateResponse>;

  /**
   * List the rules of a team (workspace).  Required scope: `rules:read`
   */
  listTeamRules: (input: {
    /** The team ID */
    team_id: string;
  }) => Promise<{ _links?: { self?: string }; _results?: (RuleResponse)[] }>;

  /**
   * List the shifts for a team (workspace).  Required scope: `shifts:read`
   */
  listTeamShifts: (input: {
    /** The team ID */
    team_id: string;
  }) => Promise<{ _links?: { self?: string }; _results?: (ShiftResponse)[] }>;

  /**
   * Create a shift for a team (workspace).  Required scope: `shifts:write`
   */
  createTeamShift: (input: {
    /** Name of the shift */
    name: string;
    /** Color of the shift */
    color: "black" | "grey" | "pink" | "purple" | "blue" | "teal" | "green" | "yellow" | "orange" | "red";
    /** A timezone name as defined in the IANA tz database */
    timezone: string;
    /** The shift intervals per day of the week */
    times: ShiftIntervals;
    /** List of all the teammate ids who will be part of this shift. Alternatively, you can supply emails as a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    teammate_ids: (ResourceId)[];
    /** The Team ID */
    team_id: string;
  }) => Promise<ShiftResponse>;

  /**
   * List the signatures belonging to the given team (workspace).  Required scope: `signatures:read`
   */
  listTeamSignatures: (input: {
    /** The team ID */
    team_id: string;
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (SignatureResponse)[] }>;

  /**
   * Create a new signature for the given team (workspace).  Required scope: `signatures:write`
   */
  createTeamSignature: (input: {
    /** Name of the signature */
    name: string;
    /** Sender info of the signature that will appear in the From line of emails sent. */
    sender_info?: string;
    /** Body of the signature */
    body: string;
    /** Whether or not the signature is visible in all individual channels for teammates in the given team. */
    is_visible_for_all_teammate_channels?: boolean;
    /** If true, the signature will be set as the default signature for the team. */
    is_default?: boolean;
    /** The specific channels this signature is available in. If omitted or null, the signature will be available in all channels the team has access to. Alternatively, you can specify channels using a [resource alias](https://dev.frontapp.com/docs/resource-aliases-1). */
    channel_ids?: (string)[];
    /** The team ID */
    team_id: string;
  }) => Promise<SignatureResponse>;

  /**
   * List the tags for a team (workspace).  Required scope: `tags:read`
   */
  listTeamTags: (input: {
    /** The team ID */
    team_id: string;
    /** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
    limit?: number;
    /** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
    page_token?: string;
    /** Field used to sort the tags. Only supports `id`. */
    sort_by?: string;
    /** Order by which results should be sorted */
    sort_order?: "asc" | "desc";
  }) => Promise<{ _links?: { self?: string }; _results?: (TagResponse)[] }>;

  /**
   * Create a tag for a team (workspace).  Required scope: `tags:write`
   */
  createTeamTag: (input: {
    /** Name of the tag */
    name: string;
    /** Description of the tag */
    description?: string;
    /** Highlight color of the tag. */
    highlight?: "grey" | "pink" | "red" | "orange" | "yellow" | "green" | "light-blue" | "blue" | "purple";
    /** Whether the tag is visible in conversation lists. */
    is_visible_in_conversation_lists?: boolean;
    /** The team ID */
    team_id: string;
  }) => Promise<TagResponse>;

  /**
   * Add one or more teammates to a team (workspace).  Required scope: `teams:write`
   */
  addTeammatesToTeam: (input: {
    teammate_ids: (ResourceId)[];
    /** The Team ID */
    team_id: string;
  }) => Promise<undefined>;

  /**
   * Remove one or more teammates from a team (workspace).  Required scope: `teams:write`
   */
  removeTeammatesFromTeam: (input: {
    teammate_ids: (ResourceId)[];
    /** The Team ID */
    team_id: string;
  }) => Promise<undefined>;

  /**
   * List the time offs of all teammates in a team.  Required scope: `time_off:read`
   */
  listTeamTimeOffs: (input: {
    /** The team ID */
    team_id: string;
    /** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
    limit?: number;
    /** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
    page_token?: string;
    /** [Search query object](https://dev.frontapp.com/docs/query-object-q) with the optional properties `active_from` and `active_until`, whose value should be a timestamp in seconds with up to 3 decimal places. */
    q?: string;
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (TimeOffResponse)[] }>;

  /**
   * List the views of a team.  Required scope: `views:read`
   */
  listTeamViews: (input: {
    /** The team ID */
    team_id: string;
    /** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
    limit?: number;
    /** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
    page_token?: string;
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (SharedViewResponse)[] }>;

  /**
   * Create a new view for a team.  Required scope: `views:write`
   */
  createTeamView: (input: {
    /** Name of the view */
    name: string;
    /** List of inbox IDs to filter by */
    inbox_ids: (ResourceId)[];
    /** List of tag IDs to filter by */
    tag_ids?: (ResourceId)[];
    /** List of tag IDs to exclude */
    not_tag_ids?: (ResourceId)[];
    /** Whether to filter for conversations without tags */
    no_tags?: boolean;
    /** List of assignee IDs to filter by */
    assignee_ids?: (ResourceId)[];
    /** List of assignee IDs to exclude */
    not_assignee_ids?: (ResourceId)[];
    /** Color highlight for the view */
    highlight?: string;
    /** The team ID */
    team_id: string;
  }) => Promise<SharedViewResponse>;

  /**
   * Fetch a time off.  Required scope: `time_off:read`
   */
  getTimeOff: (input: {
    /** The time off ID */
    time_off_id: string;
  }) => Promise<TimeOffResponse>;

  /**
   * Update a time off.  Required scope: `time_off:write`
   */
  updateTimeOff: (input: {
    /** Name of the time off */
    name?: string;
    /** Timestamp when the time off starts (in seconds) */
    start_at?: number;
    /** Timestamp when the time off ends (in seconds), or null to clear it */
    end_at?: number | null;
    auto_responder?: { body?: string; is_enabled?: boolean; is_contacts_only?: boolean; channel_ids?: (ResourceId)[] };
    /** The time off ID */
    time_off_id: string;
  }) => Promise<undefined>;

  /**
   * Delete a time off.  Required scope: `time_off:delete`
   */
  deleteTimeOff: (input: {
    /** The time off ID */
    time_off_id: string;
  }) => Promise<undefined>;

  /**
   * List the views accessible to the authenticated token.  Required scope: `views:read`
   */
  listViews: (input: {
    /** Max number of results per [page](https://dev.frontapp.com/docs/pagination) */
    limit?: number;
    /** Token to use to request the [next page](https://dev.frontapp.com/docs/pagination) */
    page_token?: string;
  }) => Promise<{ _pagination?: { next?: string | null }; _links?: { self?: string }; _results?: (SharedViewResponse)[] }>;

  /**
   * Fetch a view.  Required scope: `views:read`
   */
  getView: (input: {
    /** The view ID */
    view_id: string;
  }) => Promise<SharedViewResponse>;

  /**
   * Update a view.  Required scope: `views:write`
   */
  updateView: (input: {
    /** Name of the view */
    name?: string;
    /** List of inbox IDs to filter by */
    inbox_ids?: (ResourceId)[];
    /** List of tag IDs to filter by */
    tag_ids?: (ResourceId)[];
    /** List of tag IDs to exclude */
    not_tag_ids?: (ResourceId)[];
    /** Whether to filter for conversations without tags */
    no_tags?: boolean;
    /** List of assignee IDs to filter by */
    assignee_ids?: (ResourceId)[];
    /** List of assignee IDs to exclude */
    not_assignee_ids?: (ResourceId)[];
    /** Color highlight for the view */
    highlight?: string;
    /** The view ID */
    view_id: string;
  }) => Promise<undefined>;

  /**
   * Makes this view visible in specified teammates' sidebar navigation.  Required scope: `views:write`
   */
  addViewTeammates: (input: {
    teammate_ids: (string)[];
    /** The view ID */
    view_id: string;
  }) => Promise<undefined>;
};

export * from "./schemas.js";
