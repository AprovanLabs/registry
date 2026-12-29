import type { AccountDetail, AccountShowResponse, AccountSummary, Agent, AgentBot, AgentConversationMetrics, AgentSummary, Article, AuditLog, AutomationRule, BrandedEmailLayout, Campaign, CampaignFields, CannedResponse, Category, ChannelSummary, Contact, ContactBase, ContactConversationsResponse, ContactExportOptions, ContactInboxes, ContactLabels, ContactShowResponse, ContactableInboxesResponse, ContactsListResponse, Conversation, ConversationExportOptions, ConversationLabels, ConversationList, ConversationShow, CustomAttribute, CustomFilter, DataExport, DataExportPage, ExtendedContact, FirstResponseTimeDistribution, GenericId, Inbox, InboxCreateApiChannelPayload, InboxCreateEmailChannelPayload, InboxCreateLineChannelPayload, InboxCreateSmsChannelPayload, InboxCreateTelegramChannelPayload, InboxCreateWebWidgetChannelPayload, InboxCreateWhatsappChannelPayload, InboxLabelMatrix, InboxSummary, InboxUpdateApiChannelPayload, InboxUpdateEmailChannelPayload, InboxUpdateLineChannelPayload, InboxUpdateSmsChannelPayload, InboxUpdateTelegramChannelPayload, InboxUpdateWebWidgetChannelPayload, InboxUpdateWhatsappChannelPayload, IntegrationsApp, IntegrationsHook, Label, Message, OutgoingMessagesCount, Portal, PortalItem, PortalSingle, ReportingEvent, ReportingEventsListResponse, Team, TeamSummary, User, Webhook } from "./schemas.js";

export type ChatwootClient = {
  /**
   * Get the details of the current account
   */
  getAccountDetails: (input: {
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<AccountShowResponse>;

  /**
   * Update account details, settings, and custom attributes
   */
  updateAccount: (input: {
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
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<AccountDetail>;

  /**
   * Get Details of Audit Log entries for an Account. This endpoint is only available in Enterprise editions and requires the audit_logs feature to be enabled.
   */
  getAccountAuditLogs: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** Page number for pagination */
    page?: number;
    /** Filter entries by the name or email of the user who performed the action */
    q?: string;
    /** Filter entries by the type of the audited record */
    types?: (string)[];
    /** Only return entries created at or after this unix timestamp */
    since?: number;
    /** Only return entries created at or before this unix timestamp */
    until?: number;
    /** Order of the entries by creation time */
    sort?: "desc" | "asc";
  }) => Promise<{ per_page?: number; total_entries?: number; current_page?: number; audit_logs?: (AuditLog)[] }>;

  /**
   * List all agent bots available for the current account
   */
  listAllAccountAgentBots: (input: {
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<(AgentBot)[]>;

  /**
   * Create an agent bot in the account
   */
  createAnAccountAgentBot: (input: {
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
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<AgentBot>;

  /**
   * Get the details of an agent bot in the account
   */
  getDetailsOfASingleAccountAgentBot: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The ID of the agentbot to be updated */
    id: number;
  }) => Promise<AgentBot>;

  /**
   * Update an agent bot's attributes
   */
  updateAnAccountAgentBot: (input: {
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
    /** The numeric ID of the account */
    account_id: number;
    /** The ID of the agentbot to be updated */
    id: number;
  }) => Promise<AgentBot>;

  /**
   * Delete an AgentBot from the account
   */
  deleteAnAccountAgentBot: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The ID of the agentbot to be updated */
    id: number;
  }) => Promise<undefined>;

  /**
   * Get Details of Agents in an Account
   */
  getAccountAgents: (input: {
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<(Agent)[]>;

  /**
   * Add a new Agent to Account
   */
  addNewAgentToAccount: (input: {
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
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<Agent>;

  /**
   * Update an Agent in Account
   */
  updateAgentInAccount: (input: {
    /** Whether its administrator or agent */
    role: "agent" | "administrator";
    /** The configured availability of the agent. */
    availability?: "online" | "busy" | "offline";
    /** Whether the agent is automatically marked offline when they are away. */
    auto_offline?: boolean;
    /** The numeric ID of the account */
    account_id: number;
    /** The ID of the agent to be updated. */
    id: number;
  }) => Promise<Agent>;

  /**
   * Remove an Agent from Account
   */
  deleteAgentFromAccount: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The ID of the agent to be deleted. */
    id: number;
  }) => Promise<undefined>;

  /**
   * Get the shared Canned Responses in an Account and the personal ones of the authenticated user
   */
  getAccountCannedResponse: (input: {
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<(CannedResponse)[]>;

  /**
   * Add a new Canned Response to Account
   */
  addNewCannedResponseToAccount: (input: {
    /** Message content for canned response */
    content?: string;
    /** Short Code for quick access of the canned response */
    short_code?: string;
    /** Who can use the canned response. A shared response is available to everyone in the account, a personal one only to the user who made it personal. New responses are shared unless this is set. */
    visibility?: "shared" | "personal";
    /** Signed ids of the uploaded files to attach, up to 15. The list replaces the files already attached; send an empty list to remove them all, or leave it out to keep them. */
    files?: (string)[];
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<CannedResponse>;

  /**
   * Update a Canned Response in Account
   */
  updateCannedResponseInAccount: (input: {
    /** Message content for canned response */
    content?: string;
    /** Short Code for quick access of the canned response */
    short_code?: string;
    /** Who can use the canned response. A shared response is available to everyone in the account, a personal one only to the user who made it personal. New responses are shared unless this is set. */
    visibility?: "shared" | "personal";
    /** Signed ids of the uploaded files to attach, up to 15. The list replaces the files already attached; send an empty list to remove them all, or leave it out to keep them. */
    files?: (string)[];
    /** The numeric ID of the account */
    account_id: number;
    /** The ID of the canned response to be updated. */
    id: number;
  }) => Promise<CannedResponse>;

  /**
   * Remove a Canned Response from Account
   */
  deleteCannedResponseFromAccount: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The ID of the canned response to be deleted */
    id: number;
  }) => Promise<undefined>;

  /**
   * Get details of custom attributes in an Account
   */
  getAccountCustomAttribute: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** conversation_attribute(0)/contact_attribute(1) */
    attribute_model: "0" | "1";
  }) => Promise<(CustomAttribute)[]>;

  /**
   * Add a new custom attribute to account
   */
  addNewCustomAttributeToAccount: (input: {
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
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<CustomAttribute>;

  /**
   * Get the details of a custom attribute in the account
   */
  getDetailsOfASingleCustomAttribute: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The ID of the custom attribute to be updated. */
    id: number;
  }) => Promise<CustomAttribute>;

  /**
   * Update a custom attribute in account
   */
  updateCustomAttributeInAccount: (input: {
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
    /** The numeric ID of the account */
    account_id: number;
    /** The ID of the custom attribute to be updated. */
    id: number;
  }) => Promise<CustomAttribute>;

  /**
   * Remove a custom attribute from account
   */
  deleteCustomAttributeFromAccount: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The ID of the custom attribute to be deleted */
    id: number;
  }) => Promise<undefined>;

  /**
   * Listing all the resolved contacts with pagination (Page size = 15). Resolved contacts are the ones with a value for identifier, email or phone number
   */
  contactList: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The attribute by which list should be sorted */
    sort?: "name" | "email" | "phone_number" | "last_activity_at" | "-name" | "-email" | "-phone_number" | "-last_activity_at";
    /** The page parameter */
    page?: number;
  }) => Promise<ContactsListResponse>;

  /**
   * Create a new Contact
   */
  contactCreate: (input: {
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
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<ExtendedContact>;

  /**
   * Get a contact belonging to the account using ID
   */
  contactDetails: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** ID of the contact */
    id: number;
  }) => Promise<ContactShowResponse>;

  /**
   * Update a contact belonging to the account using ID
   */
  contactUpdate: (input: {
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
    /** The numeric ID of the account */
    account_id: number;
    /** ID of the contact */
    id: number;
  }) => Promise<ContactBase>;

  /**
   * Delete a contact belonging to the account using ID
   */
  contactDelete: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** ID of the contact */
    id: number;
  }) => Promise<undefined>;

  /**
   * Get conversations associated with that contact
   */
  contactConversations: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** ID of the contact */
    id: number;
  }) => Promise<ContactConversationsResponse>;

  /**
   * Lists all the labels of a contact
   */
  listAllLabelsOfAContact: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** ID of the contact */
    id: number;
  }) => Promise<ContactLabels>;

  /**
   * Add labels to a contact. Note that this API would overwrite the existing list of labels associated to the conversation.
   */
  contactAddLabels: (input: {
    /** Array of labels (comma-separated strings) */
    labels: (string)[];
    /** The numeric ID of the account */
    account_id: number;
    /** ID of the contact */
    id: number;
  }) => Promise<ContactLabels>;

  /**
   * Search the resolved contacts using a search key, currently supports email search (Page size = 15). Resolved contacts are the ones with a value for identifier, email or phone number
   */
  contactSearch: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** Search using contact `name`, `identifier`, `email` or `phone number` */
    q?: string;
    /** The attribute by which list should be sorted */
    sort?: "name" | "email" | "phone_number" | "last_activity_at" | "-name" | "-email" | "-phone_number" | "-last_activity_at";
    /** The page parameter */
    page?: number;
  }) => Promise<ContactsListResponse>;

  /**
   * The existing Contacts endpoint returns an empty success response. The export appears in the account export history.
   */
  contactExport: (input: {
    body?: ContactExportOptions & unknown;
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<undefined>;

  /**
   * Filter contacts with custom filter options and pagination
   */
  contactFilter: (input: {
    payload?: ({ attribute_key?: string; filter_operator?: "equal_to" | "not_equal_to" | "contains" | "does_not_contain"; values?: (string)[]; timezone?: string; query_operator?: "AND" | "OR" })[];
    /** The numeric ID of the account */
    account_id: number;
    page?: number;
  }) => Promise<ContactsListResponse>;

  /**
   * Create a contact inbox record for an inbox
   */
  contactInboxCreation: (input: {
    /** The ID of the inbox */
    inbox_id: number;
    /** Contact Inbox Source Id */
    source_id?: string;
    /** The numeric ID of the account */
    account_id: number;
    /** ID of the contact */
    id: number;
  }) => Promise<ContactInboxes>;

  /**
   * Get List of contactable Inboxes
   */
  contactableInboxesGet: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** ID of the contact */
    id: number;
  }) => Promise<ContactableInboxesResponse>;

  /**
   * List authorized entries. The active filter also reports account-wide capacity across both types.
   */
  dataExportList: (input: {
    /** The numeric ID of the account */
    account_id: number;
    status?: "active";
    before_id?: number;
  }) => Promise<DataExportPage>;

  /**
   * Queue a private file. Contacts accept the existing flat body or defaults. Conversation exports require an administrator with Reports enabled.
   */
  contactExportCreate: (input: {
    body?: ContactExportOptions | ConversationExportOptions;
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<DataExport>;

  /**
   * Read up to five matching conversations with the chosen columns. Full message history affects the file format.
   */
  conversationExportPreview: (input: {
    data_type: "conversations";
    /** Ordered columns. The first must be conversation_display_id. Captain and SLA fields require the corresponding account feature. */
    columns?: ("conversation_display_id" | "created_at" | "last_activity_at" | "last_resolved_at" | "inbox_name" | "team_name" | "assignee_name" | "contact_name" | "status" | "priority" | "labels" | "contact_id" | "channel" | "contact_phone_number" | "contact_email" | "contact_country" | "first_reply_at" | "first_response_time_seconds" | "resolution_time_seconds" | "avg_next_response_time_seconds" | "last_captain_handoff_at" | "sla_policy_name" | "sla_status")[];
    include_message_history?: boolean;
    /** Combine fields with AND, choices inside a field with OR. Use none for an unset optional choice. Creation date bounds are UTC. */
    filters?: { created_at?: { gte?: string; lt?: string }; inbox_ids?: (number)[]; assignee_ids?: (number | "none")[]; team_ids?: (number | "none")[]; label_ids?: (number | "none")[]; statuses?: ("open" | "resolved" | "pending" | "snoozed")[]; priorities?: ("urgent" | "high" | "medium" | "low" | "none")[] };
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<{ file_format: "csv" | "zip"; rows: ({ [key: string]: unknown })[] }>;

  /**
   * Retrieve status, record counts, download availability and expiry.
   */
  dataExportShow: (input: {
    /** The numeric ID of the account */
    account_id: number;
    id: number;
  }) => Promise<DataExport>;

  /**
   * Re-evaluate the saved criteria on a new attempt of the same entry.
   */
  dataExportRetry: (input: {
    /** The numeric ID of the account */
    account_id: number;
    id: number;
  }) => Promise<DataExport>;

  /**
   * Get a private attachment URL valid for at most five minutes and capped at file expiry.
   */
  dataExportDownload: (input: {
    /** The numeric ID of the account */
    account_id: number;
    id: number;
  }) => Promise<{ download_url: string }>;

  /**
   * Merge two contacts into a single contact. The base contact remains and receives all data from the mergee contact. After the merge, the mergee contact is permanently deleted.  This action is irreversible. All conversations, labels, and custom attributes from the mergee contact will be moved to the base contact. 
   */
  contactMerge: (input: {
    /** ID of the contact that will remain after the merge and receive all data */
    base_contact_id: number;
    /** ID of the contact that will be merged into the base contact and deleted */
    mergee_contact_id: number;
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<ContactBase>;

  /**
   * Get details of automation rules in an Account
   */
  getAccountAutomationRule: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The page parameter */
    page?: number;
  }) => Promise<AutomationRule>;

  /**
   * Add a new automation rule to account
   */
  addNewAutomationRuleToAccount: (input: {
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
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<AutomationRule>;

  /**
   * Get the details of a automation rule in the account
   */
  getDetailsOfASingleAutomationRule: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The ID of the automation rule to be updated. */
    id: number;
  }) => Promise<AutomationRule>;

  /**
   * Update a automation rule in account
   */
  updateAutomationRuleInAccount: (input: {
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
    /** The numeric ID of the account */
    account_id: number;
    /** The ID of the automation rule to be updated. */
    id: number;
  }) => Promise<AutomationRule>;

  /**
   * Remove a automation rule from account
   */
  deleteAutomationRuleFromAccount: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The ID of the automation rule to be deleted */
    id: number;
  }) => Promise<undefined>;

  /**
   * Get details of portals in an Account
   */
  getPortal: (input: {
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<Portal>;

  /**
   * Add a new portal to account
   */
  addNewPortalToAccount: (input: {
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
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<Portal>;

  /**
   * Get the details of a portal in the account
   */
  getDetailsOfASinglePortal: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The slug of the portal. The numeric portal ID is not accepted. */
    portal_slug: string;
  }) => Promise<PortalItem>;

  /**
   * Update a portal to account
   */
  updatePortalToAccount: (input: {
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
    /** The numeric ID of the account */
    account_id: number;
    /** The slug of the portal. The numeric portal ID is not accepted. */
    portal_slug: string;
  }) => Promise<PortalSingle>;

  /**
   * Add a new category to portal
   */
  addNewCategoryToAccount: (input: {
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
    /** The numeric ID of the account */
    account_id: number;
    /** The slug of the portal. The numeric portal ID is not accepted. */
    portal_slug: string;
  }) => Promise<Category>;

  /**
   * Add a new article to portal
   */
  addNewArticleToAccount: (input: {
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
    /** The numeric ID of the account */
    account_id: number;
    /** The slug of the portal. The numeric portal ID is not accepted. */
    portal_slug: string;
  }) => Promise<Article>;

  /**
   * Get open, unassigned and all Conversation counts
   */
  conversationListMeta: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** Filter by conversation status. */
    status?: "all" | "open" | "resolved" | "pending" | "snoozed";
    /** Filters conversations with messages containing the search term */
    q?: string;
    inbox_id?: number;
    team_id?: number;
    labels?: (string)[];
  }) => Promise<{ meta?: { mine_count?: number; unassigned_count?: number; assigned_count?: number; all_count?: number } }>;

  /**
   * List all the conversations with pagination
   */
  conversationList: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** Filter conversations by assignee type. */
    assignee_type?: "me" | "unassigned" | "all" | "assigned";
    /** Filter by conversation status. */
    status?: "all" | "open" | "resolved" | "pending" | "snoozed";
    /** Order conversations before pagination. Last message sorting requires the account feature and places conversations without public messages last. */
    sort_by?: "last_activity_at_asc" | "last_activity_at_desc" | "last_message_at_desc" | "last_message_at_asc" | "created_at_asc" | "created_at_desc" | "priority_asc" | "priority_desc" | "waiting_since_asc" | "waiting_since_desc" | "priority_desc_created_at_asc" | "unread";
    /** Filters conversations with messages containing the search term */
    q?: string;
    inbox_id?: number;
    team_id?: number;
    labels?: (string)[];
    /** paginate through conversations */
    page?: number;
  }) => Promise<ConversationList>;

  /**
   * Creating a conversation in chatwoot requires a source id.    Learn more about source_id: https://www.chatwoot.com/hc/user-guide/articles/1677839703-how-to-create-an-api-channel-inbox#send-messages-to-the-api-channel
   */
  newConversation: (input: {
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
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<{ id?: number; account_id?: number; inbox_id?: number }>;

  /**
   * Filter conversations with custom filter options and pagination
   */
  conversationFilter: (input: {
    payload?: ({ attribute_key?: string; filter_operator?: "equal_to" | "not_equal_to" | "contains" | "does_not_contain"; values?: (string)[]; timezone?: string; query_operator?: "AND" | "OR" })[];
    /** The numeric ID of the account */
    account_id: number;
    page?: number;
    /** Order conversations before pagination. Last message sorting requires the account feature and places conversations without public messages last. */
    sort_by?: "last_activity_at_asc" | "last_activity_at_desc" | "last_message_at_desc" | "last_message_at_asc" | "created_at_asc" | "created_at_desc" | "priority_asc" | "priority_desc" | "waiting_since_asc" | "waiting_since_desc" | "priority_desc_created_at_asc" | "unread";
  }) => Promise<ConversationList>;

  /**
   * Get all details regarding a conversation with all messages in the conversation
   */
  getDetailsOfAConversation: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The numeric ID of the conversation */
    conversation_id: number;
  }) => Promise<ConversationShow>;

  /**
   * Update Conversation Attributes
   */
  updateConversation: (input: {
    /** The priority of the conversation. Set to null to clear the priority. */
    priority?: "urgent" | "high" | "medium" | "low" | null;
    /** The ID of the SLA policy (Available only in Enterprise edition) */
    sla_policy_id?: number;
    /** The numeric ID of the account */
    account_id: number;
    /** The numeric ID of the conversation */
    conversation_id: number;
  }) => Promise<Conversation>;

  /**
   * Toggle the status of a conversation. Pass `status` to explicitly set the conversation state. Use `snoozed` along with `snoozed_until` to snooze a conversation until a specific time. If `snoozed_until` is omitted, the conversation is snoozed until the next reply from the contact. Regardless of the value provided, snoozed conversations always reopen on the next reply from the contact.
   */
  toggleStatusOfAConversation: (input: {
    /** The status of the conversation */
    status: "open" | "resolved" | "pending" | "snoozed";
    /** When status is `snoozed`, schedule the reopen time as a Unix timestamp in seconds. If not provided, the conversation is snoozed until the next customer reply. The conversation always reopens when the customer replies. */
    snoozed_until?: number;
    /** The numeric ID of the account */
    account_id: number;
    /** The numeric ID of the conversation */
    conversation_id: number;
  }) => Promise<{ meta?: { [key: string]: unknown }; payload?: { success?: boolean; current_status?: "open" | "resolved" | "pending" | "snoozed"; conversation_id?: number } }>;

  /**
   * Toggles the priority of conversation
   */
  togglePriorityOfAConversation: (input: {
    /** The priority of the conversation. Omit or set to null to clear the priority. */
    priority?: "urgent" | "high" | "medium" | "low" | null;
    /** The numeric ID of the account */
    account_id: number;
    /** The numeric ID of the conversation */
    conversation_id: number;
  }) => Promise<undefined>;

  /**
   * Toggles the typing status for a conversation.
   */
  toggleTypingStatusOfAConversation: (input: {
    /** Typing status to set. */
    typing_status: "on" | "off";
    /** Whether the typing event is for private notes. */
    is_private?: boolean;
    /** The numeric ID of the account */
    account_id: number;
    /** The numeric ID of the conversation */
    conversation_id: number;
  }) => Promise<undefined>;

  /**
   * Updates the last seen of the conversation so that conversations will have the bubbles in the agents screen
   */
  conversationUpdateLastSeen: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The numeric ID of the conversation */
    conversation_id: number;
  }) => Promise<ConversationShow>;

  /**
   * Updates the custom attributes of a conversation
   */
  updateCustomAttributesOfAConversation: (input: {
    /** The custom attributes to be set for the conversation */
    custom_attributes: { [key: string]: unknown };
    /** When true, only the keys sent in `custom_attributes` are updated and the remaining keys are kept intact. When false (default), the whole custom attributes hash is replaced. Use the destroy_custom_attributes endpoint to remove keys. */
    merge?: boolean;
    /** The numeric ID of the account */
    account_id: number;
    /** The numeric ID of the conversation */
    conversation_id: number;
  }) => Promise<{ custom_attributes?: { [key: string]: unknown } }>;

  /**
   * Removes the given custom attribute keys from a conversation
   */
  destroyCustomAttributesOfAConversation: (input: {
    /** The list of custom attribute keys to remove from the conversation */
    custom_attributes: (string)[];
    /** The numeric ID of the account */
    account_id: number;
    /** The numeric ID of the conversation */
    conversation_id: number;
  }) => Promise<{ custom_attributes?: { [key: string]: unknown } }>;

  /**
   * Assign a conversation to an agent or a team
   */
  assignAConversation: (input: {
    /** Id of the assignee user */
    assignee_id?: number;
    /** Id of the team. If the assignee_id is present, this param would be ignored */
    team_id?: number;
    /** The numeric ID of the account */
    account_id: number;
    /** The numeric ID of the conversation */
    conversation_id: number;
  }) => Promise<User>;

  /**
   * Lists all the labels of a conversation
   */
  listAllLabelsOfAConversation: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The numeric ID of the conversation */
    conversation_id: number;
  }) => Promise<ConversationLabels>;

  /**
   * Add labels to a conversation. Note that this API would overwrite the existing list of labels associated to the conversation.
   */
  conversationAddLabels: (input: {
    /** Array of labels (comma-separated strings) */
    labels: (string)[];
    /** The numeric ID of the account */
    account_id: number;
    /** The numeric ID of the conversation */
    conversation_id: number;
  }) => Promise<ConversationLabels>;

  /**
   * Get reporting events for a specific conversation. This endpoint returns events such as first response time, resolution time, and other metrics for the conversation, sorted by creation time in ascending order.
   */
  getConversationReportingEvents: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The numeric ID of the conversation */
    conversation_id: number;
  }) => Promise<(ReportingEvent)[]>;

  /**
   * Get the account-scoped Liquid HTML layout used as the fallback for branded email replies.
   */
  getAccountBrandedEmailLayout: (input: {
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<BrandedEmailLayout>;

  /**
   * Update or clear the account-scoped Liquid HTML layout used as the fallback for branded email replies.
   */
  updateAccountBrandedEmailLayout: (input: {
    /** Account-scoped Liquid HTML layout for branded email replies. Maximum length is 262,144 characters. Blank or null removes the account override. */
    branded_email_layout?: string | null;
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<BrandedEmailLayout>;

  /**
   * List all inboxes available in the current account
   */
  listAllInboxes: (input: {
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<{ payload?: (Inbox)[] }>;

  /**
   * You can create more than one website inbox in each account
   */
  inboxCreation: (input: {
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
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<Inbox>;

  /**
   * Get an inbox available in the current account
   */
  getInbox: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** ID of the inbox */
    id: number;
  }) => Promise<Inbox>;

  /**
   * Update an existing inbox
   */
  updateInbox: (input: {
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
    /** The numeric ID of the account */
    account_id: number;
    /** ID of the inbox */
    id: number;
  }) => Promise<Inbox>;

  /**
   * List the cached message templates available for a native or Twilio WhatsApp inbox
   */
  listWhatsappMessageTemplates: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** ID of the native or Twilio WhatsApp inbox */
    id: number;
    /** Exact template name to filter by */
    name?: string;
  }) => Promise<{ payload?: ({ [key: string]: unknown })[]; meta?: { last_sync_attempt_at?: string | null } }>;

  /**
   * See if an agent bot is associated to the Inbox
   */
  getInboxAgentBot: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** ID of the inbox */
    id: number;
  }) => Promise<AgentBot>;

  /**
   * To add an agent bot pass agent_bot id, to remove agent bot from an inbox pass null
   */
  updateAgentBot: (input: {
    /** Agent bot ID */
    agent_bot: number;
    /** The numeric ID of the account */
    account_id: number;
    /** ID of the inbox */
    id: number;
  }) => Promise<undefined>;

  /**
   * Get Details of Agents in an Inbox
   */
  getInboxMembers: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The ID of the Inbox */
    inbox_id: number;
  }) => Promise<{ payload?: (Agent)[] }>;

  /**
   * Add a new Agent to Inbox
   */
  addNewAgentToInbox: (input: {
    /** The ID of the inbox */
    inbox_id: number;
    /** IDs of users to be added to the inbox */
    user_ids: (number)[];
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<{ payload?: (Agent)[] }>;

  /**
   * All agents except the one passed in params will be removed
   */
  updateAgentsInInbox: (input: {
    /** The ID of the inbox */
    inbox_id: string;
    /** IDs of users to be added to the inbox */
    user_ids: (number)[];
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<{ payload?: (Agent)[] }>;

  /**
   * Remove an Agent from Inbox
   */
  deleteAgentInInbox: (input: {
    /** The ID of the inbox */
    inbox_id: string;
    /** IDs of users to be deleted from the inbox */
    user_ids: (number)[];
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<undefined>;

  /**
   * List all labels available in the current account
   */
  listAllLabels: (input: {
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<{ payload?: (Label)[] }>;

  /**
   * Create a label in the account
   */
  createALabel: (input: {
    /** The label title */
    title?: string;
    /** A short description for the label */
    description?: string;
    /** Hex color code for the label */
    color?: string;
    /** Whether the label should appear in the sidebar */
    show_on_sidebar?: boolean;
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<Label>;

  /**
   * Get the details of a label in the account
   */
  getDetailsOfASingleLabel: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** ID of the label */
    id: number;
  }) => Promise<Label>;

  /**
   * Update a label's attributes
   */
  updateALabel: (input: {
    /** The label title */
    title?: string;
    /** A short description for the label */
    description?: string;
    /** Hex color code for the label */
    color?: string;
    /** Whether the label should appear in the sidebar */
    show_on_sidebar?: boolean;
    /** The numeric ID of the account */
    account_id: number;
    /** ID of the label */
    id: number;
  }) => Promise<Label>;

  /**
   * Delete a label from the account
   */
  deleteALabel: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** ID of the label */
    id: number;
  }) => Promise<undefined>;

  /**
   * List all messages of a conversation
   */
  listAllMessages: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The numeric ID of the conversation */
    conversation_id: number;
    /** Fetch messages after the message with this ID. Returns up to 100 messages in ascending order. */
    after?: number;
    /** Fetch messages before the message with this ID. Returns up to 20 messages in ascending order. */
    before?: number;
  }) => Promise<{ meta?: { labels?: (string)[]; additional_attributes?: { [key: string]: unknown }; contact?: Contact; assignee?: Agent; agent_last_seen_at?: string | null; assignee_last_seen_at?: string | null }; payload?: (Message)[] }>;

  /**
   * Create a new message in the conversation.  Use `application/json` for text messages and `multipart/form-data` when the message includes file attachments.  ### Multipart attachment request  Send files with the `attachments[]` form field. `curl -F` sets the `multipart/form-data` content type and boundary automatically.  ```bash curl -X POST "https://app.chatwoot.com/api/v1/accounts/{account_id}/conversations/{conversation_id}/messages" \   -H "Authorization: Bearer <your-api-token>" \   -F "content=Here is the screenshot" \   -F "message_type=outgoing" \   -F "private=false" \   -F "attachments[]=@/path/to/screenshot.png" ```  ### Replying to a message  Set `content_attributes.in_reply_to` to a Chatwoot message ID in this conversation, or `content_attributes.in_reply_to_external_id` to its `source_id`. Chatwoot resolves the other reference and displays the quoted message.  ```json {   "content": "Yes, that one is in stock",   "content_attributes": {     "in_reply_to_external_id": "external-message-123"   } } ```  ## WhatsApp Template Messages  For WhatsApp channels, you can send structured template messages using the `template_params` field.  Templates must be pre-approved in WhatsApp Business Manager.  By default, `content` is treated as the already-rendered transcript text for compatibility with existing API and mobile clients. To submit the original template body instead, set `template_params.content_mode` to `raw_template`; Chatwoot will substitute `processed_params.body` before saving the transcript.  ### Example Templates  **Text with Image Header:** ```json {   "content": "Hi your order 121212 is confirmed. Please wait for further updates",   "template_params": {     "name": "order_confirmation",     "category": "MARKETING",     "language": "en",     "processed_params": {       "body": {         "1": "121212"       },       "header": {         "media_url": "https://picsum.photos/200/300",         "media_type": "image"       }     }   } } ```  **Text with Copy Code Button:** ```json {   "content": "Special offer! Get 30% off your next purchase. Use the code below",   "template_params": {     "name": "discount_coupon",     "category": "MARKETING",     "language": "en",     "processed_params": {       "body": {         "discount_percentage": "30"       },       "buttons": [{         "type": "copy_code",         "parameter": "SAVE20"       }]     }   } } ``` 
   */
  createANewMessageInAConversation: (input: {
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
    /** The numeric ID of the account */
    account_id: number;
    /** The numeric ID of the conversation */
    conversation_id: number;
  }) => Promise<GenericId & Message>;

  /**
   * Updates the delivery status of a single message. Available only for messages in API channel inboxes, where your own system is responsible for delivering messages and reporting what happened. Use this to push `sent`, `delivered`, and `read` receipts into Chatwoot, for example, to mark an agent's message as read when the end user views it in your client, so the agent sees the read indicator on the message.  A message already marked `read` cannot be moved back to `delivered`. When reporting a failure, include `external_error` with the reason, which is shown to the agent along with the failed indicator. 
   */
  updateMessageStatus: (input: {
    /** The new status of the message */
    status: "sent" | "delivered" | "read" | "failed";
    /** Error description, stored only when status is failed */
    external_error?: string;
    /** The numeric ID of the account */
    account_id: number;
    /** The numeric ID of the conversation */
    conversation_id: number;
    /** The numeric ID of the message */
    message_id: number;
  }) => Promise<GenericId & Message>;

  /**
   * Delete a message and it's attachments from the conversation.
   */
  deleteAMessage: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The numeric ID of the conversation */
    conversation_id: number;
    /** The numeric ID of the message */
    message_id: number;
  }) => Promise<undefined>;

  /**
   * Get the details of all Integrations available for the account
   */
  getDetailsOfAllIntegrations: (input: {
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<{ payload?: (IntegrationsApp)[] }>;

  /**
   * Create an integration hook
   */
  createAnIntegrationHook: (input: {
    /** The ID of app for which integration hook is being created */
    app_id?: number;
    /** The inbox ID, if the hook is an inbox hook */
    inbox_id?: number;
    /** The status of the integration (0 for inactive, 1 for active) */
    status?: number;
    /** The settings required by the integration */
    settings?: { [key: string]: unknown };
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<IntegrationsHook>;

  /**
   * Update an Integration Hook
   */
  updateAnIntegrationsHook: (input: {
    /** The status of the integration (0 for inactive, 1 for active) */
    status?: number;
    /** The settings required by the integration */
    settings?: { [key: string]: unknown };
    /** The numeric ID of the account */
    account_id: number;
    /** The numeric ID of the integration hook */
    hook_id: number;
  }) => Promise<IntegrationsHook>;

  /**
   * Delete an Integration Hook
   */
  deleteAnIntegrationHook: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The numeric ID of the integration hook */
    hook_id: number;
  }) => Promise<undefined>;

  /**
   * Get the user profile details
   */
  fetchProfile: () => Promise<User>;

  /**
   * Update the user profile details
   */
  updateProfile: (input: {
    profile: { name?: string; email?: string; display_name?: string; message_signature?: string; phone_number?: string; current_password?: string; password?: string; password_confirmation?: string; ui_settings?: { [key: string]: unknown } };
  }) => Promise<User>;

  /**
   * List all teams available in the current account
   */
  listAllTeams: (input: {
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<(Team)[]>;

  /**
   * Create a team in the account
   */
  createATeam: (input: {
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
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<Team>;

  /**
   * Get the details of a team in the account
   */
  getDetailsOfASingleTeam: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The ID of the team to be updated */
    team_id: number;
  }) => Promise<Team>;

  /**
   * Update a team's attributes
   */
  updateATeam: (input: {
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
    /** The numeric ID of the account */
    account_id: number;
    /** The ID of the team to be updated */
    team_id: number;
  }) => Promise<Team>;

  /**
   * Delete a team from the account
   */
  deleteATeam: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The ID of the team to be updated */
    team_id: number;
  }) => Promise<undefined>;

  /**
   * Get Details of Agents in an Team
   */
  getTeamMembers: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The ID of the team to be updated */
    team_id: number;
  }) => Promise<(Agent)[]>;

  /**
   * Add a new Agent to Team
   */
  addNewAgentToTeam: (input: {
    /** IDs of users to be added to the team */
    user_ids: (number)[];
    /** The numeric ID of the account */
    account_id: number;
    /** The ID of the team to be updated */
    team_id: number;
  }) => Promise<(Agent)[]>;

  /**
   * All agents except the one passed in params will be removed
   */
  updateAgentsInTeam: (input: {
    /** IDs of users to be added to the team */
    user_ids: (number)[];
    /** The numeric ID of the account */
    account_id: number;
    /** The ID of the team to be updated */
    team_id: number;
  }) => Promise<(Agent)[]>;

  /**
   * Remove an Agent from Team
   */
  deleteAgentInTeam: (input: {
    /** IDs of users to be deleted from the team */
    user_ids: (number)[];
    /** The numeric ID of the account */
    account_id: number;
    /** The ID of the team to be updated */
    team_id: number;
  }) => Promise<undefined>;

  /**
   * List all custom filters in a category of a user
   */
  listAllFilters: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The type of custom filter */
    filter_type?: "conversation" | "contact" | "report";
  }) => Promise<(CustomFilter)[]>;

  /**
   * Create a custom filter in the account
   */
  createACustomFilter: (input: {
    /** The name of the custom filter */
    name?: string;
    /** The description about the custom filter */
    type?: "conversation" | "contact" | "report";
    /** A query that needs to be saved as a custom filter */
    query?: { [key: string]: unknown };
    /** The numeric ID of the account */
    account_id: number;
    /** The type of custom filter */
    filter_type?: "conversation" | "contact" | "report";
  }) => Promise<CustomFilter>;

  /**
   * Get the details of a custom filter in the account
   */
  getDetailsOfASingleCustomFilter: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The numeric ID of the custom filter */
    custom_filter_id: number;
  }) => Promise<CustomFilter>;

  /**
   * Update a custom filter's attributes
   */
  updateACustomFilter: (input: {
    /** The name of the custom filter */
    name?: string;
    /** The description about the custom filter */
    type?: "conversation" | "contact" | "report";
    /** A query that needs to be saved as a custom filter */
    query?: { [key: string]: unknown };
    /** The numeric ID of the account */
    account_id: number;
    /** The numeric ID of the custom filter */
    custom_filter_id: number;
  }) => Promise<CustomFilter>;

  /**
   * Delete a custom filter from the account
   */
  deleteACustomFilter: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The numeric ID of the custom filter */
    custom_filter_id: number;
  }) => Promise<undefined>;

  /**
   * List all webhooks in the account
   */
  listAllWebhooks: (input: {
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<(Webhook)[]>;

  /**
   * Add a webhook subscription to the account
   */
  createAWebhook: (input: {
    /** The url where the events should be sent */
    url?: string;
    /** The name of the webhook */
    name?: string;
    /** The events you want to subscribe to. */
    subscriptions?: ("conversation_created" | "conversation_status_changed" | "conversation_updated" | "message_created" | "message_updated" | "contact_created" | "contact_updated" | "webwidget_triggered" | "conversation_typing_on" | "conversation_typing_off" | "article_created" | "article_updated" | "article_deleted")[];
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<Webhook>;

  /**
   * Update a webhook object in the account
   */
  updateAWebhook: (input: {
    /** The url where the events should be sent */
    url?: string;
    /** The name of the webhook */
    name?: string;
    /** The events you want to subscribe to. */
    subscriptions?: ("conversation_created" | "conversation_status_changed" | "conversation_updated" | "message_created" | "message_updated" | "contact_created" | "contact_updated" | "webwidget_triggered" | "conversation_typing_on" | "conversation_typing_off" | "article_created" | "article_updated" | "article_deleted")[];
    /** The numeric ID of the account */
    account_id: number;
    /** The numeric ID of the webhook */
    webhook_id: number;
  }) => Promise<Webhook>;

  /**
   * Delete a webhook from the account
   */
  deleteAWebhook: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The numeric ID of the webhook */
    webhook_id: number;
  }) => Promise<undefined>;

  /**
   * Get paginated reporting events for the account. This endpoint returns reporting events such as first response time, resolution time, and other metrics. Only administrators can access this endpoint. Results are paginated with 25 items per page.
   */
  getAccountReportingEvents: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The page parameter */
    page?: number;
    /** The timestamp from where events should start (Unix timestamp in seconds) */
    since?: string;
    /** The timestamp from where events should stop (Unix timestamp in seconds) */
    until?: string;
    /** Filter events by inbox ID */
    inbox_id?: number;
    /** Filter events by user/agent ID */
    user_id?: number;
    /** Filter events by event name (e.g., first_response, resolution, reply_time) */
    name?: string;
  }) => Promise<ReportingEventsListResponse>;

  /**
   * Get Account reports for a specific type, metric and date range
   */
  listAllConversationStatistics: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The type of metric */
    metric: "conversations_count" | "incoming_messages_count" | "outgoing_messages_count" | "avg_first_response_time" | "avg_resolution_time" | "resolutions_count";
    /** Type of report */
    type: "account" | "agent" | "inbox" | "label" | "team";
    /** The Id of specific object in case of agent/inbox/label */
    id?: string;
    /** The timestamp from where report should start. */
    since?: string;
    /** The timestamp from where report should stop. */
    until?: string;
  }) => Promise<({ value?: string; timestamp?: number })[]>;

  /**
   * Get Account reports summary for a specific type and date range
   */
  listAllConversationStatisticsSummary: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** Type of report */
    type: "account" | "agent" | "inbox" | "label" | "team";
    /** The Id of specific object in case of agent/inbox/label */
    id?: string;
    /** The timestamp from where report should start. */
    since?: string;
    /** The timestamp from where report should stop. */
    until?: string;
  }) => Promise<AccountSummary>;

  /**
   * Get conversation metrics for Account
   */
  getAccountConversationMetrics: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** Type of report */
    type: "account";
  }) => Promise<{ open?: number; unattended?: number; unassigned?: number }>;

  /**
   * Get conversation metrics for Agent
   */
  getAgentConversationMetrics: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** Type of report */
    type: "agent";
    /** The numeric ID of the user */
    user_id?: string;
  }) => Promise<(AgentConversationMetrics)[]>;

  /**
   * Get conversation counts grouped by channel type and status for a given date range. Returns statistics for each channel type including open, resolved, pending, snoozed, and total conversation counts.  **Note:** This API endpoint is available only in Chatwoot version 4.10.0 and above. The date range is limited to a maximum of 6 months. 
   */
  getChannelSummaryReport: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The timestamp from where report should start (Unix timestamp). */
    since?: string;
    /** The timestamp from where report should stop (Unix timestamp). */
    until?: string;
  }) => Promise<ChannelSummary>;

  /**
   * Get conversation statistics grouped by inbox for a given date range. Returns metrics for each inbox including conversation counts, resolution counts, average first response time, average resolution time, and average reply time. 
   */
  getInboxSummaryReport: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The timestamp from where report should start (Unix timestamp). */
    since?: string;
    /** The timestamp from where report should stop (Unix timestamp). */
    until?: string;
    /** Whether to calculate metrics using business hours only. */
    business_hours?: boolean;
  }) => Promise<InboxSummary>;

  /**
   * Get conversation statistics grouped by agent for a given date range. Returns metrics for each agent including conversation counts, resolution counts, average first response time, average resolution time, and average reply time. 
   */
  getAgentSummaryReport: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The timestamp from where report should start (Unix timestamp). */
    since?: string;
    /** The timestamp from where report should stop (Unix timestamp). */
    until?: string;
    /** Whether to calculate metrics using business hours only. */
    business_hours?: boolean;
  }) => Promise<AgentSummary>;

  /**
   * Get conversation statistics grouped by team for a given date range. Returns metrics for each team including conversation counts, resolution counts, average first response time, average resolution time, and average reply time. 
   */
  getTeamSummaryReport: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The timestamp from where report should start (Unix timestamp). */
    since?: string;
    /** The timestamp from where report should stop (Unix timestamp). */
    until?: string;
    /** Whether to calculate metrics using business hours only. */
    business_hours?: boolean;
  }) => Promise<TeamSummary>;

  /**
   * Get the distribution of first response times grouped by channel type. Returns conversation counts in different time buckets (0-1h, 1-4h, 4-8h, 8-24h, 24h+) for each channel type.  **Note:** This API endpoint is available only in Chatwoot version 4.11.0 and above. 
   */
  getFirstResponseTimeDistribution: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The timestamp from where report should start (Unix timestamp). */
    since?: string;
    /** The timestamp from where report should stop (Unix timestamp). */
    until?: string;
  }) => Promise<FirstResponseTimeDistribution>;

  /**
   * Get a matrix showing the count of conversations for each inbox-label combination. Returns a list of inboxes, labels, and a 2D matrix where each cell contains the count of conversations in a specific inbox that have a specific label applied.  **Note:** This API endpoint is available only in Chatwoot version 4.11.0 and above. 
   */
  getInboxLabelMatrix: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The timestamp from where report should start (Unix timestamp). */
    since?: string;
    /** The timestamp from where report should stop (Unix timestamp). */
    until?: string;
    /** Filter by specific inbox IDs. */
    inbox_ids?: (number)[];
    /** Filter by specific label IDs. */
    label_ids?: (number)[];
  }) => Promise<InboxLabelMatrix>;

  /**
   * Get the count of outgoing messages grouped by a specified entity (agent, team, inbox, or label). When grouped by agent, messages sent by bots (AgentBot, Captain::Assistant) are excluded.  **Note:** This API endpoint is available only in Chatwoot version 4.11.0 and above. 
   */
  getOutgoingMessagesCount: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** The timestamp from where report should start (Unix timestamp). */
    since?: string;
    /** The timestamp from where report should stop (Unix timestamp). */
    until?: string;
    /** The entity to group outgoing message counts by. */
    group_by: "agent" | "team" | "inbox" | "label";
  }) => Promise<OutgoingMessagesCount>;

  /**
   * List all campaigns in the account. The response is an unpaginated array. Requires an account administrator and API access enabled for the account.
   */
  listCampaigns: (input: {
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<(Campaign)[]>;

  /**
   * Create a campaign. For a supported messaging inbox, provide scheduled_at to schedule a one-off campaign; omitting it makes the campaign eligible for the next scheduler run. Website campaigns use trigger_rules instead. Channel-specific campaign availability and requirements still apply. One-off campaigns require at least one audience label for delivery. WhatsApp campaigns also require template_params with the selected template name, language, and any variable values. A successful creation response does not confirm delivery. Requires an account administrator and API access enabled for the account.
   */
  createCampaign: (input: {
    /** Choose the variant matching the inbox referenced by inbox_id. The channel type is stored on the inbox and cannot be inferred from this request by a schema validator. These variants describe the inputs needed for delivery; creation can accept incomplete inputs without guaranteeing that the campaign will send. */
    campaign: CampaignFields & { [key: string]: unknown } & { trigger_rules: { url: string } } | { [key: string]: unknown } | { [key: string]: unknown };
    /** The numeric ID of the account */
    account_id: number;
  }) => Promise<Campaign>;

  /**
   * Retrieve a campaign using its account-scoped ID. Requires an account administrator and API access enabled for the account.
   */
  getCampaign: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** Account-scoped campaign ID returned by the campaign API. */
    id: number;
  }) => Promise<Campaign>;

  /**
   * Update campaign fields, including scheduled_at to reschedule an active one-off campaign. Completed campaigns cannot be updated. Requires an account administrator and API access enabled for the account.
   */
  updateCampaign: (input: {
    campaign: CampaignFields;
    /** The numeric ID of the account */
    account_id: number;
    /** Account-scoped campaign ID returned by the campaign API. */
    id: number;
  }) => Promise<Campaign>;

  /**
   * Delete a campaign from the account. Requires an account administrator and API access enabled for the account.
   */
  deleteCampaign: (input: {
    /** The numeric ID of the account */
    account_id: number;
    /** Account-scoped campaign ID returned by the campaign API. */
    id: number;
  }) => Promise<undefined>;
};

export * from "./schemas.js";
