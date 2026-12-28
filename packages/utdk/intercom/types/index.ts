import type { ActivityLogList, Admin, AdminList, AdminReplyTicketRequest, AdminWithApp, AiCallResponse, Article, ArticleList, ArticleSearchResponse, ArticleTranslatedContent, AssignConversationRequest, AwayStatusReason, Brand, BrandList, Call, CallList, CloseConversationRequest, Collection, CollectionList, Company, CompanyAttachedContacts, CompanyAttachedSegments, CompanyList, CompanyScroll, Contact, ContactArchived, ContactAttachedCompanies, ContactBlocked, ContactDeleted, ContactList, ContactReplyTicketRequest, ContactSegments, ContactUnarchived, ContentImportSource, ContentImportSourcesList, Conversation, ConversationDeleted, ConversationList, CreateContactRequest, CreateDataAttributeRequest, CreateDataEventRequest, CreateMessageRequest, CreateOrUpdateTagRequest, CustomAttributes, CustomObjectInstance, CustomObjectInstanceDeleted, CustomerRequest, DataAttribute, DataAttributeList, DataEventSummary, DataExport, DeletedArticleObject, DeletedCollectionObject, DeletedCompanyObject, DeletedInternalArticleObject, DeletedObject, EmailList, EmailSetting, ExternalPage, ExternalPagesList, FinAgentAttachment, FinAgentAttributeErrors, FinAgentConversationMetadata, FinAgentMessage, FinAgentUser, GroupTranslatedContent, HelpCenter, HelpCenterList, IntercomVersion, InternalArticle, InternalArticleList, InternalArticleSearchResponse, IpAllowlist, Jobs, Message, MultipleFilterSearchRequest, NewsItem, Newsfeed, NewsfeedAssignment, Note, NoteList, OpenConversationRequest, PaginatedResponse, PhoneSwitch, RedactConversationRequest, ReplyConversationRequest, Segment, SegmentList, SingleFilterSearchRequest, SnoozeConversationRequest, StartingAfterPaging, SubscriptionType, SubscriptionTypeList, Tag, TagBasic, TagCompanyRequest, TagList, TagMultipleUsersRequest, Team, TeamList, Ticket, TicketDeleted, TicketList, TicketReply, TicketRequestCustomAttributes, TicketStateList, TicketType, TicketTypeAttribute, TicketTypeList, UntagCompanyRequest, UpdateContactRequest, UpdateDataAttributeRequest, UpdateVisitorRequest, Visitor, WorkflowExport } from "./schemas.js";

export type IntercomClient = {
  /**
   *  You can view the currently authorised admin along with the embedded app object (a "workspace" in legacy terminology).  > 🚧 Single Sign On > > If you are building a custom "Log in with Intercom" flow for your site, and you call the `/me` endpoint to identify the logged-in user, you should not accept any sign-ins from users with unverified email addresses as it poses a potential impersonation security risk. 
   */
  identifyAdmin: (input?: {
    "Intercom-Version"?: IntercomVersion;
  } | { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<AdminWithApp>;

  /**
   * You can set an Admin as away for the Inbox.
   */
  setAwayAdmin: (input: {
    /** Set to "true" to change the status of the admin to away. */
    away_mode_enabled: boolean;
    /** Set to "true" to assign any new conversation replies to your default inbox. */
    away_mode_reassign: boolean;
    /** The unique identifier of the away status reason */
    away_status_reason_id?: number;
    /** The unique identifier of a given admin */
    admin_id: number;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Admin>;

  /**
   * You can get a log of activities by all admins in an app.
   */
  listActivityLogs: (input: {
    /** The start date that you request data for. It must be formatted as a UNIX timestamp. */
    created_at_after: string;
    /** The end date that you request data for. It must be formatted as a UNIX timestamp. */
    created_at_before?: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<ActivityLogList>;

  /**
   * You can fetch a list of admins for a given workspace.
   */
  listAdmins: (input: {
    /** If set to true, the response will include the admin's avatar object containing the image URL. Defaults to false. */
    display_avatar?: boolean;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<AdminList>;

  /**
   * You can retrieve the details of a single admin.
   */
  retrieveAdmin: (input: {
    /** The unique identifier of a given admin */
    admin_id: number;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Admin>;

  /**
   * You can retrieve a list of all content import sources for a workspace.
   */
  listContentImportSources: (input?: {
    "Intercom-Version"?: IntercomVersion;
  } | { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<ContentImportSourcesList>;

  /**
   * You can create a new content import source by sending a POST request to this endpoint.
   */
  createContentImportSource: (input: {
    /** If you intend to create or update External Pages via the API, this should be set to `api`. */
    sync_behavior: "api";
    /** The status of the content import source. */
    status?: "active" | "deactivated";
    /** The URL of the content import source. */
    url: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<ContentImportSource>;

  /**
   * Retrieve a content import source
   */
  getContentImportSource: (input: {
    /** The unique identifier for the content import source which is given by Intercom. */
    source_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<ContentImportSource>;

  /**
   * You can update an existing content import source.
   */
  updateContentImportSource: (input: {
    /** If you intend to create or update External Pages via the API, this should be set to `api`. You can not change the value to or from api. */
    sync_behavior: "api" | "automated" | "manual";
    /** The status of the content import source. */
    status?: "active" | "deactivated";
    /** The URL of the content import source. This may only be different from the existing value if the sync behavior is API. */
    url: string;
    /** The unique identifier for the content import source which is given by Intercom. */
    source_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<ContentImportSource>;

  /**
   * You can delete a content import source by making a DELETE request this endpoint. This will also delete all external pages that were imported from this source.
   */
  deleteContentImportSource: (input: {
    /** The unique identifier for the content import source which is given by Intercom. */
    source_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<undefined>;

  /**
   * You can retrieve a list of all external pages for a workspace.
   */
  listExternalPages: (input?: {
    "Intercom-Version"?: IntercomVersion;
  } | { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<ExternalPagesList>;

  /**
   * You can create a new external page by sending a POST request to this endpoint. If an external page already exists with the specified source_id and external_id, it will be updated instead.
   */
  createExternalPage: (input: {
    /** The title of the external page. */
    title: string;
    /** The body of the external page in HTML. */
    html: string;
    /** The URL of the external page. This will be used by Fin to link end users to the page it based its answer on. When a URL is not present, Fin will not reference the source. */
    url?: string;
    /** Whether the external page should be used to answer questions by AI Agent. Will not default when updating an existing external page. */
    ai_agent_availability?: boolean;
    /** Whether the external page should be used to answer questions by AI Copilot. Will not default when updating an existing external page. */
    ai_copilot_availability?: boolean;
    /** Always en */
    locale: "en";
    /** The unique identifier for the source of the external page which was given by Intercom. Every external page must be associated with a Content Import Source which represents the place it comes from and from which it inherits a default audience (configured in the UI). For a new source, make a POST request to the Content Import Source endpoint and an ID for the source will be returned in the response. */
    source_id: number;
    /** The identifier for the external page which was given by the source. Must be unique for the source. */
    external_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<ExternalPage>;

  /**
   * You can retrieve an external page.
   */
  getExternalPage: (input: {
    /** The unique identifier for the external page which is given by Intercom. */
    page_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<ExternalPage>;

  /**
   * You can update an existing external page (if it was created via the API).
   */
  updateExternalPage: (input: {
    /** The title of the external page. */
    title: string;
    /** The body of the external page in HTML. */
    html: string;
    /** The URL of the external page. This will be used by Fin to link end users to the page it based its answer on. */
    url: string;
    /** Whether the external page should be used to answer questions by Fin. */
    fin_availability?: boolean;
    /** Always en */
    locale: "en";
    /** The unique identifier for the source of the external page which was given by Intercom. Every external page must be associated with a Content Import Source which represents the place it comes from and from which it inherits a default audience (configured in the UI). For a new source, make a POST request to the Content Import Source endpoint and an ID for the source will be returned in the response. */
    source_id: number;
    /** The identifier for the external page which was given by the source. Must be unique for the source. */
    external_id?: string;
    /** The unique identifier for the external page which is given by Intercom. */
    page_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<ExternalPage>;

  /**
   * Sending a DELETE request for an external page will remove it from the content library UI and from being used for AI answers.
   */
  deleteExternalPage: (input: {
    /** The unique identifier for the external page which is given by Intercom. */
    page_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<ExternalPage>;

  /**
   * You can fetch a list of all articles by making a GET request to `https://api.intercom.io/articles`.  > 📘 How are the articles sorted and ordered? > > Articles will be returned in descending order on the `updated_at` attribute. This means if you need to iterate through results then we'll show the most recently updated articles first. 
   */
  listArticles: (input?: {
    "Intercom-Version"?: IntercomVersion;
  } | { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<ArticleList>;

  /**
   * You can create a new article by making a POST request to `https://api.intercom.io/articles`.  > 📘 Tags cannot be managed via the Articles API > > Article tags are read-only in responses. To create, update, or delete tags, use the Intercom UI or the Tags API endpoints. 
   */
  createArticle: (input: {
    /** The title of the article.For multilingual articles, this will be the title of the default language's content. */
    title: string;
    /** The description of the article. For multilingual articles, this will be the description of the default language's content. */
    description?: string;
    /** The content of the article. For multilingual articles, this will be the body of the default language's content. */
    body?: string;
    /** The id of the author of the article. For multilingual articles, this will be the id of the author of the default language's content. Must be a teammate on the help center's workspace. */
    author_id: number;
    /** Whether the article will be `published` or will be a `draft`. Defaults to draft. For multilingual articles, this will be the state of the default language's content. */
    state?: "published" | "draft";
    /** The id of the article's parent collection or section. An article without this field stands alone. */
    parent_id?: number;
    /** The type of parent, which can either be a `collection` or `section`. */
    parent_type?: string;
    translated_content?: ArticleTranslatedContent;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Article>;

  /**
   * You can fetch the details of a single article by making a GET request to `https://api.intercom.io/articles/<id>`.
   */
  retrieveArticle: (input: {
    /** The unique identifier for the article which is given by Intercom. */
    article_id: number;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Article>;

  /**
   * You can update the details of a single article by making a PUT request to `https://api.intercom.io/articles/<id>`.  > 📘 Tags cannot be managed via the Articles API > > Article tags are read-only in responses. To create, update, or delete tags, use the Intercom UI or the Tags API endpoints. 
   */
  updateArticle: (input: {
    /** The title of the article.For multilingual articles, this will be the title of the default language's content. */
    title?: string;
    /** The description of the article. For multilingual articles, this will be the description of the default language's content. */
    description?: string;
    /** The content of the article. For multilingual articles, this will be the body of the default language's content. */
    body?: string;
    /** The id of the author of the article. For multilingual articles, this will be the id of the author of the default language's content. Must be a teammate on the help center's workspace. */
    author_id?: number;
    /** Whether the article will be `published` or will be a `draft`. Defaults to draft. For multilingual articles, this will be the state of the default language's content. */
    state?: "published" | "draft";
    /** The id of the article's parent collection or section. An article without this field stands alone. */
    parent_id?: string;
    /** The type of parent, which can either be a `collection` or `section`. */
    parent_type?: string;
    translated_content?: ArticleTranslatedContent;
    /** The unique identifier for the article which is given by Intercom. */
    article_id: number;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Article>;

  /**
   * You can delete a single article by making a DELETE request to `https://api.intercom.io/articles/<id>`.
   */
  deleteArticle: (input: {
    /** The unique identifier for the article which is given by Intercom. */
    article_id: number;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<DeletedArticleObject>;

  /**
   * You can search for articles by making a GET request to `https://api.intercom.io/articles/search`.
   */
  searchArticles: (input: {
    /** The phrase within your articles to search for. */
    phrase?: string;
    /** The state of the Articles returned. One of `published`, `draft` or `all`. */
    state?: string;
    /** The ID of the Help Center to search in. */
    help_center_id?: number;
    /** Return a highlighted version of the matching content within your articles. Refer to the response schema for more details. */
    highlight?: boolean;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<ArticleSearchResponse>;

  /**
   * Returns a list of all away status reasons configured for the workspace, including deleted ones.
   */
  listAwayStatusReasons: (input?: {
    "Intercom-Version"?: IntercomVersion;
  } | { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<(AwayStatusReason)[]>;

  /**
   * Enqueue a new reporting data export job
   */
  postExportReportingDataEnqueue: (input: {
    dataset_id: string;
    attribute_ids: (string)[];
    start_time: number;
    end_time: number;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<{ job_identifier?: string; status?: string; download_url?: string; download_expires_at?: string }>;

  /**
   * Get export job status
   */
  getExportReportingDataJobIdentifier: (input: {
    job_identifier: string;
    /** The Intercom defined code of the workspace the company is associated to. */
    app_id: string;
    client_id: string;
    /** Unique identifier of the job. */
    queryJobIdentifier: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<{ job_identifier?: string; status?: string; download_url?: string; download_expires_at?: string }>;

  /**
   * List available datasets and attributes
   */
  getExportReportingDataGetDatasets: (input?: {
    "Intercom-Version"?: IntercomVersion;
  } | { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<{ type?: string; data?: ({ id?: string; name?: string; description?: string; default_time_attribute_id?: string; attributes?: ({ id?: string; name?: string })[] })[] }>;

  /**
   * Download the data from a completed reporting data export job.  > Octet header required > > You will have to specify the header Accept: `application/octet-stream` when hitting this endpoint. 
   */
  getDownloadReportingDataJobIdentifier: (input: {
    job_identifier: string;
    app_id: string;
    queryJobIdentifier: string;
    "Intercom-Version"?: IntercomVersion;
    /** Required header for downloading the export file */
    Accept?: "application/octet-stream";
  }, options?: { headers: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14"; Accept: "application/octet-stream" } }) => Promise<undefined>;

  /**
   * Initialize Fin by passing it the user's message along with conversation history and user details.  These additional pieces of context will be used by Fin to provide a better and more contextual answer to the user.  {% admonition type="warning" %} Please reach out to your accounts team to discuss access. {% /admonition %}  Once Fin is initialized, it progresses through a series of statuses such as *thinking*, *awaiting_user_reply*, or *resolved* before ending with a status of *complete*.  During this workflow, the client should allow Fin to continue uninterrupted until a final *complete* status is returned via webhook, at which point control of the conversation passes back to the client. 
   */
  startFinConversation: (input: {
    /** The ID of the conversation that is calling Fin via this API. */
    conversation_id: string;
    message: FinAgentMessage;
    user: FinAgentUser;
    /** An array of attachments to include with the message. Maximum of 10 attachments. */
    attachments?: (FinAgentAttachment)[];
    conversation_metadata?: FinAgentConversationMetadata;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<{ conversation_id?: string; user_id?: string; status?: "thinking" | "awaiting_user_reply" | "escalated" | "resolved" | "complete"; created_at_ms?: string; errors?: FinAgentAttributeErrors; sse_subscription_url?: string }>;

  /**
   * Once Fin has returned a response to a user's message, its status will be `awaiting_user_reply`.  If a user replies, use this endpoint to send this response to Fin.  {% admonition type="warning" %} Please reach out to your accounts team to discuss access. {% /admonition %} 
   */
  replyToFin: (input: {
    /** The ID of the conversation. */
    conversation_id: string;
    message: FinAgentMessage;
    user: FinAgentUser;
    /** An array of attachments to include with the message. Maximum of 10 attachments. */
    attachments?: (FinAgentAttachment)[];
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<{ conversation_id?: string; user_id?: string; status?: "thinking" | "awaiting_user_reply" | "escalated" | "resolved" | "complete"; created_at_ms?: string; errors?: FinAgentAttributeErrors; sse_subscription_url?: string }>;

  /**
   * You can fetch a list of all collections by making a GET request to `https://api.intercom.io/help_center/collections`.  Collections will be returned in descending order on the `updated_at` attribute. This means if you need to iterate through results then we'll show the most recently updated collections first. 
   */
  listAllCollections: (input?: {
    "Intercom-Version"?: IntercomVersion;
  } | { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<CollectionList>;

  /**
   * You can create a new collection by making a POST request to `https://api.intercom.io/help_center/collections.`
   */
  createCollection: (input: {
    /** The name of the collection. For multilingual collections, this will be the name of the default language's content. */
    name: string;
    /** The description of the collection. For multilingual collections, this will be the description of the default language's content. */
    description?: string;
    translated_content?: GroupTranslatedContent;
    /** The id of the parent collection. If `null` then it will be created as the first level collection. */
    parent_id?: string | null;
    /** The id of the help center where the collection will be created. If `null` then it will be created in the default help center. */
    help_center_id?: number | null;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Collection>;

  /**
   * You can fetch the details of a single collection by making a GET request to `https://api.intercom.io/help_center/collections/<id>`.
   */
  retrieveCollection: (input: {
    /** The unique identifier for the collection which is given by Intercom. */
    collection_id: number;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Collection>;

  /**
   * You can update the details of a single collection by making a PUT request to `https://api.intercom.io/collections/<id>`.
   */
  updateCollection: (input: {
    /** The name of the collection. For multilingual collections, this will be the name of the default language's content. */
    name?: string;
    /** The description of the collection. For multilingual collections, this will be the description of the default language's content. */
    description?: string;
    translated_content?: GroupTranslatedContent;
    /** The id of the parent collection. If `null` then it will be updated as the first level collection. */
    parent_id?: string | null;
    /** The unique identifier for the collection which is given by Intercom. */
    collection_id: number;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Collection>;

  /**
   * You can delete a single collection by making a DELETE request to `https://api.intercom.io/collections/<id>`.
   */
  deleteCollection: (input: {
    /** The unique identifier for the collection which is given by Intercom. */
    collection_id: number;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<DeletedCollectionObject>;

  /**
   * You can fetch the details of a single Help Center by making a GET request to `https://api.intercom.io/help_center/help_center/<id>`.
   */
  retrieveHelpCenter: (input: {
    /** The unique identifier for the collection which is given by Intercom. */
    help_center_id: number;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<HelpCenter>;

  /**
   * You can list all Help Centers by making a GET request to `https://api.intercom.io/help_center/help_centers`.
   */
  listHelpCenters: (input?: {
    "Intercom-Version"?: IntercomVersion;
  } | { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<HelpCenterList>;

  /**
   * You can fetch a list of all internal articles by making a GET request to `https://api.intercom.io/internal_articles`.
   */
  listInternalArticles: (input?: {
    "Intercom-Version"?: IntercomVersion;
  } | { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<InternalArticleList>;

  /**
   * You can create a new internal article by making a POST request to `https://api.intercom.io/internal_articles`.
   */
  createInternalArticle: (input: {
    /** The title of the article. */
    title: string;
    /** The content of the article. */
    body?: string;
    /** The id of the author of the article. */
    author_id: number;
    /** The id of the owner of the article. */
    owner_id: number;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<InternalArticle>;

  /**
   * You can fetch the details of a single internal article by making a GET request to `https://api.intercom.io/internal_articles/<id>`.
   */
  retrieveInternalArticle: (input: {
    /** The unique identifier for the article which is given by Intercom. */
    internal_article_id: number;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<InternalArticle>;

  /**
   * You can update the details of a single internal article by making a PUT request to `https://api.intercom.io/internal_articles/<id>`.
   */
  updateInternalArticle: (input: {
    /** The title of the article. */
    title?: string;
    /** The content of the article. */
    body?: string;
    /** The id of the author of the article. */
    author_id?: number;
    /** The id of the author of the article. */
    owner_id?: number;
    /** The unique identifier for the internal article which is given by Intercom. */
    internal_article_id: number;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<InternalArticle>;

  /**
   * You can delete a single internal article by making a DELETE request to `https://api.intercom.io/internal_articles/<id>`.
   */
  deleteInternalArticle: (input: {
    /** The unique identifier for the internal article which is given by Intercom. */
    internal_article_id: number;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<DeletedInternalArticleObject>;

  /**
   * You can search for internal articles by making a GET request to `https://api.intercom.io/internal_articles/search`.
   */
  searchInternalArticles: (input: {
    /** The ID of the folder to search in. */
    folder_id?: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<InternalArticleSearchResponse>;

  /**
   * Retrieve the current IP allowlist configuration for the workspace.
   */
  getIpAllowlist: (input?: {
    "Intercom-Version"?: IntercomVersion;
  } | { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<IpAllowlist>;

  /**
   * Update the IP allowlist configuration for the workspace.  {% admonition type="warning" name="Lockout Protection" %}   The API will reject updates that would lock out the caller's IP address. Ensure your current IP is included in the allowlist when enabling the feature. {% /admonition %} 
   */
  updateIpAllowlist: (input: {
    /** String representing the object's type. Always has the value `ip_allowlist`. */
    type?: string;
    /** Whether the IP allowlist is enabled for the workspace. */
    enabled?: boolean;
    /** List of allowed IP addresses and/or IP ranges in CIDR notation. Examples: - Single IP: `192.168.0.1` - IP range: `192.168.0.1/24` (allows 192.168.0.0 - 192.168.0.255)  */
    ip_allowlist?: (string)[];
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<IpAllowlist>;

  /**
   * You can fetch a single company by passing in `company_id` or `name`.    `https://api.intercom.io/companies?name={name}`    `https://api.intercom.io/companies?company_id={company_id}`  You can fetch all companies and filter by `segment_id` or `tag_id` as a query parameter.    `https://api.intercom.io/companies?tag_id={tag_id}`    `https://api.intercom.io/companies?segment_id={segment_id}` 
   */
  retrieveCompany: (input: {
    /** The `name` of the company to filter by. */
    name?: string;
    /** The `company_id` of the company to filter by. */
    company_id?: string;
    /** The `tag_id` of the company to filter by. */
    tag_id?: string;
    /** The `segment_id` of the company to filter by. */
    segment_id?: string;
    /** The page of results to fetch. Defaults to first page */
    page?: number;
    /** How many results to display per page. Defaults to 15 */
    per_page?: number;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<CompanyList>;

  /**
   * You can create or update a company.  Companies will be only visible in Intercom when there is at least one associated user.  Companies are looked up via `company_id` in a `POST` request, if not found via `company_id`, the new company will be created, if found, that company will be updated.  {% admonition type="warning" name="Using `company_id`" %}   You can set a unique `company_id` value when creating a company. However, it is not possible to update `company_id`. Be sure to set a unique value once upon creation of the company. {% /admonition %} 
   */
  createOrUpdateCompany: (input: {
    /** The name of the Company */
    name?: string;
    /** The company id you have defined for the company. Can't be updated */
    company_id?: string;
    /** The name of the plan you have associated with the company. */
    plan?: string;
    /** The number of employees in this company. */
    size?: number;
    /** The URL for this company's website. Please note that the value specified here is not validated. Accepts any string. */
    website?: string;
    /** The industry that this company operates in. */
    industry?: string;
    /** A hash of key/value pairs containing any other data about the company you want Intercom to store. */
    custom_attributes?: { [key: string]: string | undefined };
    /** The time the company was created by you. */
    remote_created_at?: number;
    /** How much revenue the company generates for your business. Note that this will truncate floats. i.e. it only allow for whole integers, 155.98 will be truncated to 155. Note that this has an upper limit of 2**31-1 or 2147483647.. */
    monthly_spend?: number;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Company>;

  /**
   * You can fetch a single company.
   */
  retrieveACompanyById: (input: {
    /** The unique identifier for the company which is given by Intercom */
    company_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Company>;

  /**
   * You can update a single company using the Intercom provisioned `id`.  {% admonition type="warning" name="Using `company_id`" %}   When updating a company it is not possible to update `company_id`. This can only be set once upon creation of the company. {% /admonition %} 
   */
  updateCompany: (input: {
    /** The name of the Company */
    name?: string;
    /** The name of the plan you have associated with the company. */
    plan?: string;
    /** The number of employees in this company. */
    size?: number;
    /** The URL for this company's website. Please note that the value specified here is not validated. Accepts any string. */
    website?: string;
    /** The industry that this company operates in. */
    industry?: string;
    /** A hash of key/value pairs containing any other data about the company you want Intercom to store. */
    custom_attributes?: { [key: string]: string | undefined };
    /** How much revenue the company generates for your business. Note that this will truncate floats. i.e. it only allow for whole integers, 155.98 will be truncated to 155. Note that this has an upper limit of 2**31-1 or 2147483647.. */
    monthly_spend?: number;
    /** The unique identifier for the company which is given by Intercom */
    company_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Company>;

  /**
   * Delete a single company.  This endpoint does not permanently remove the company. It archives the company record and detaches any contacts attached to it; the contacts themselves are not deleted. A `company.deleted` webhook is sent once archival completes.  The endpoint returns `200` with `"deleted": true` as soon as the request is accepted — archival is processed asynchronously.  {% admonition type="warning" %} Third-party integrations that sync companies into Intercom (for example, Salesforce or Chargebee) will recreate any company deleted through this endpoint on their next sync. To prevent recreation, remove or filter the company at the source integration before deleting it via the API. {% /admonition %} 
   */
  deleteCompany: (input: {
    /** The unique identifier for the company which is given by Intercom */
    company_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<DeletedCompanyObject>;

  /**
   * You can fetch a list of all contacts that belong to a company.
   */
  listAttachedContacts: (input: {
    /** The unique identifier for the company which is given by Intercom */
    company_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<CompanyAttachedContacts>;

  /**
   * You can fetch a list of all segments that belong to a company.
   */
  listAttachedSegmentsForCompanies: (input: {
    /** The unique identifier for the company which is given by Intercom */
    company_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<CompanyAttachedSegments>;

  /**
   * You can fetch a list of notes that are associated to a company.
   */
  listCompanyNotes: (input: {
    /** The unique identifier for the company which is given by Intercom */
    company_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<NoteList>;

  /**
   * You can list companies. The company list is sorted by the `last_request_at` field and by default is ordered descending, most recently requested first.  Note that the API does not include companies who have no associated users in list responses.  When using the Companies endpoint and the pages object to iterate through the returned companies, there is a limit of 10,000 Companies that can be returned. If you need to list or iterate on more than 10,000 Companies, please use the [Scroll API](https://developers.intercom.com/reference#iterating-over-all-companies). {% admonition type="warning" name="Pagination" %}   You can use pagination to limit the number of results returned. The default is `20` results per page.   See the [pagination section](https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis/pagination/#pagination-for-list-apis) for more details on how to use the `starting_after` param. {% /admonition %} 
   */
  listAllCompanies: (input: {
    /** The page of results to fetch. Defaults to first page */
    page?: number;
    /** How many results to return per page. Defaults to 15 */
    per_page?: number;
    /** `asc` or `desc`. Return the companies in ascending or descending order. Defaults to desc */
    order?: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<CompanyList>;

  /**
   *       The `list all companies` functionality does not work well for huge datasets, and can result in errors and performance problems when paging deeply. The Scroll API provides an efficient mechanism for iterating over all companies in a dataset.  - Each app can only have 1 scroll open at a time. You'll get an error message if you try to have more than one open per app. - If the scroll isn't used for 1 minute, it expires and calls with that scroll param will fail - If the end of the scroll is reached, "companies" will be empty and the scroll parameter will expire  {% admonition type="info" name="Scroll Parameter" %}   You can get the first page of companies by simply sending a GET request to the scroll endpoint.   For subsequent requests you will need to use the scroll parameter from the response. {% /admonition %} {% admonition type="danger" name="Scroll network timeouts" %}   Since scroll is often used on large datasets network errors such as timeouts can be encountered. When this occurs you will see a HTTP 500 error with the following message:   "Request failed due to an internal network error. Please restart the scroll operation."   If this happens, you will need to restart your scroll query: It is not possible to continue from a specific point when using scroll. {% /admonition %} 
   */
  scrollOverAllCompanies: (input: {
    scroll_param?: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<CompanyScroll>;

  /**
   * You can fetch a list of companies that are associated to a contact.
   */
  listCompaniesForAContact: (input: {
    /** The unique identifier for the contact which is given by Intercom */
    contact_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<ContactAttachedCompanies>;

  /**
   * You can attach a company to a single contact.
   */
  attachContactToACompany: (input: {
    /** The unique identifier for the company which is given by Intercom */
    id: string;
    /** The unique identifier for the contact which is given by Intercom */
    contact_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Company>;

  /**
   * You can detach a company from a single contact.
   */
  detachContactFromACompany: (input: {
    /** The unique identifier for the contact which is given by Intercom */
    contact_id: string;
    /** The unique identifier for the company which is given by Intercom */
    company_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Company>;

  /**
   * You can fetch a list of notes that are associated to a contact.
   */
  listNotes: (input: {
    /** The unique identifier of a contact. */
    contact_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<NoteList>;

  /**
   * You can add a note to a single contact.
   */
  createNote: (input: {
    /** The text of the note. */
    body: string;
    /** The unique identifier of a given admin. */
    admin_id?: string;
    /** The unique identifier of a given contact. */
    contact_id: number;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Note>;

  /**
   * You can fetch a list of segments that are associated to a contact.
   */
  listSegmentsForAContact: (input: {
    /** The unique identifier for the contact which is given by Intercom */
    contact_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<ContactSegments>;

  /**
   * You can fetch a list of subscription types that are attached to a contact. These can be subscriptions that a user has 'opted-in' to or has 'opted-out' from, depending on the subscription type. This will return a list of Subscription Type objects that the contact is associated with.  The data property will show a combined list of:    1.Opt-out subscription types that the user has opted-out from.   2.Opt-in subscription types that the user has opted-in to receiving. 
   */
  listSubscriptionsForAContact: (input: {
    /** The unique identifier for the contact which is given by Intercom */
    contact_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<SubscriptionTypeList>;

  /**
   * You can add a specific subscription to a contact. In Intercom, we have two different subscription types based on user consent - opt-out and opt-in:    1.Attaching a contact to an opt-out subscription type will opt that user out from receiving messages related to that subscription type.    2.Attaching a contact to an opt-in subscription type will opt that user in to receiving messages related to that subscription type.  This will return a subscription type model for the subscription type that was added to the contact. 
   */
  attachSubscriptionTypeToContact: (input: {
    /** The unique identifier for the subscription which is given by Intercom */
    id: string;
    /** The consent_type of a subscription, opt_out or opt_in. */
    consent_type: string;
    /** The unique identifier for the contact which is given by Intercom */
    contact_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<SubscriptionType>;

  /**
   * You can remove a specific subscription from a contact. This will return a subscription type model for the subscription type that was removed from the contact.
   */
  detachSubscriptionTypeToContact: (input: {
    /** The unique identifier for the contact which is given by Intercom */
    contact_id: string;
    /** The unique identifier for the subscription type which is given by Intercom */
    subscription_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<SubscriptionType>;

  /**
   * You can fetch a list of all tags that are attached to a specific contact.
   */
  listTagsForAContact: (input: {
    /** The unique identifier for the contact which is given by Intercom */
    contact_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<TagList>;

  /**
   * You can tag a specific contact. This will return a tag object for the tag that was added to the contact.
   */
  attachTagToContact: (input: {
    /** The unique identifier for the tag which is given by Intercom */
    id: string;
    /** The unique identifier for the contact which is given by Intercom */
    contact_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Tag>;

  /**
   * You can remove tag from a specific contact. This will return a tag object for the tag that was removed from the contact.
   */
  detachTagFromContact: (input: {
    /** The unique identifier for the contact which is given by Intercom */
    contact_id: string;
    /** The unique identifier for the tag which is given by Intercom */
    tag_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Tag>;

  /**
   * You can fetch the details of a single contact.  {% admonition type="warning" name="Merged contacts" %}   If a contact has been merged into another contact via the Merge endpoint (POST /contacts/merge), requesting it by its original ID will return a `404 Not Found` error. Use the merged-into contact's ID instead. {% /admonition %} 
   */
  showContact: (input: {
    /** contact_id */
    contact_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Contact>;

  /**
   * You can update an existing contact (ie. user or lead).  {% admonition type="info" %}   This endpoint handles both **contact updates** and **custom object associations**.    See _`update a contact with an association to a custom object instance`_ in the request/response examples to see the custom object association format. {% /admonition %} 
   */
  updateContact: (input: {
    body?: UpdateContactRequest;
    /** id */
    contact_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Contact>;

  /**
   * You can delete a single contact.
   */
  deleteContact: (input: {
    /** contact_id */
    contact_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<ContactDeleted>;

  /**
   * You can merge a contact with a `role` of `lead` into a contact with a `role` of `user`.  {% admonition type="warning" name="Merged contacts are not retrievable via the API" %}   Once a merge is completed, the source contact (`from`) is permanently removed from the active contact list. This means:   - **GET /contacts/{id}** — Requesting the source contact by its original ID will return a `404 Not Found` error.   - **POST /contacts/search** — The source contact will not appear in search results, including queries filtered by `updated_at`.   - **GET /contacts** — The source contact will not appear in list results.    Only the target contact (`into`) remains accessible. If your application stores contact IDs, update them to use the target contact's ID after a merge. {% /admonition %} 
   */
  mergeContact: (input: {
    /** The unique identifier for the contact to merge away from. Must be a lead. */
    from?: string;
    /** The unique identifier for the contact to merge into. Must be a user. */
    into?: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Contact>;

  /**
   * You can search for multiple contacts by the value of their attributes in order to fetch exactly who you want.  To search for contacts, you need to send a `POST` request to `https://api.intercom.io/contacts/search`.  This will accept a query object in the body which will define your filters in order to search for contacts.  {% admonition type="warning" name="Optimizing search queries" %}   Search queries can be complex, so optimizing them can help the performance of your search.   Use the `AND` and `OR` operators to combine multiple filters to get the exact results you need and utilize   pagination to limit the number of results returned. The default is `50` results per page.   See the [pagination section](https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis/pagination/#example-search-conversations-request) for more details on how to use the `starting_after` param. {% /admonition %} ### Merged Contacts  Contacts that have been merged (via POST /contacts/merge) are excluded from search results. If a contact was recently merged into another, it will no longer appear in queries filtered by `updated_at` or any other field. Only the target contact from the merge remains searchable.  ### Contact Creation Delay  If a contact has recently been created, there is a possibility that it will not yet be available when searching. This means that it may not appear in the response. This delay can take a few minutes. If you need to be instantly notified it is recommended to use webhooks and iterate to see if they match your search filters.  ### Nesting & Limitations  You can nest these filters in order to get even more granular insights that pinpoint exactly what you need. Example: (1 OR 2) AND (3 OR 4). There are some limitations to the amount of multiple's there can be: * There's a limit of max 2 nested filters * There's a limit of max 15 filters for each AND or OR group  ### Searching for Timestamp Fields  All timestamp fields (created_at, updated_at etc.) are indexed as Dates for Contact Search queries; Datetime queries are not currently supported. This means you can only query for timestamp fields by day - not hour, minute or second. For example, if you search for all Contacts with a created_at value greater (>) than 1577869200 (the UNIX timestamp for January 1st, 2020 9:00 AM), that will be interpreted as 1577836800 (January 1st, 2020 12:00 AM). The search results will then include Contacts created from January 2nd, 2020 12:00 AM onwards. If you'd like to get contacts created on January 1st, 2020 you should search with a created_at value equal (=) to 1577836800 (January 1st, 2020 12:00 AM). This behaviour applies only to timestamps used in search queries. The search results will still contain the full UNIX timestamp and be sorted accordingly.  ### Accepted Fields  Most key listed as part of the Contacts Model are searchable, whether writeable or not. The value you search for has to match the accepted type, otherwise the query will fail (ie. as `created_at` accepts a date, the `value` cannot be a string such as `"foorbar"`).  | Field                              | Type                           | | ---------------------------------- | ------------------------------ | | id                                 | String                         | | role                               | String<br>Accepts user or lead | | name                               | String                         | | avatar                             | String                         | | owner_id                           | Integer                        | | email                              | String                         | | email_domain                       | String                         | | phone                              | String                         | | external_id                        | String                         | | created_at                         | Date (UNIX Timestamp)          | | signed_up_at                       | Date (UNIX Timestamp)          | | updated_at                         | Date (UNIX Timestamp)          | | last_seen_at                       | Date (UNIX Timestamp)          | | last_contacted_at                  | Date (UNIX Timestamp)          | | last_replied_at                    | Date (UNIX Timestamp)          | | last_email_opened_at               | Date (UNIX Timestamp)          | | last_email_clicked_at              | Date (UNIX Timestamp)          | | language_override                  | String                         | | browser                            | String                         | | browser_language                   | String                         | | os                                 | String                         | | location.country                   | String                         | | location.region                    | String                         | | location.city                      | String                         | | unsubscribed_from_emails           | Boolean                        | | marked_email_as_spam               | Boolean                        | | has_hard_bounced                   | Boolean                        | | ios_last_seen_at                   | Date (UNIX Timestamp)          | | ios_app_version                    | String                         | | ios_device                         | String                         | | ios_app_device                     | String                         | | ios_os_version                     | String                         | | ios_app_name                       | String                         | | ios_sdk_version                    | String                         | | android_last_seen_at               | Date (UNIX Timestamp)          | | android_app_version                | String                         | | android_device                     | String                         | | android_app_name                   | String                         | | andoid_sdk_version                 | String                         | | segment_id                         | String                         | | tag_id                             | String                         | | custom_attributes.{attribute_name} | String                         |  ### Accepted Operators  {% admonition type="warning" name="Searching based on `created_at`" %}   You cannot use the `<=` or `>=` operators to search by `created_at`. {% /admonition %}  The table below shows the operators you can use to define how you want to search for the value.  The operator should be put in as a string (`"="`). The operator has to be compatible with the field's type (eg. you cannot search with `>` for a given string value as it's only compatible for integer's and dates).  | Operator | Valid Types                      | Description                                                      | | :------- | :------------------------------- | :--------------------------------------------------------------- | | =        | All                              | Equals                                                           | | !=       | All                              | Doesn't Equal                                                    | | IN       | All                              | In<br>Shortcut for `OR` queries<br>Values must be in Array       | | NIN      | All                              | Not In<br>Shortcut for `OR !` queries<br>Values must be in Array | | >        | Integer<br>Date (UNIX Timestamp) | Greater than                                                     | | <       | Integer<br>Date (UNIX Timestamp) | Lower than                                                       | | ~        | String                           | Contains                                                         | | !~       | String                           | Doesn't Contain                                                  | | ^        | String                           | Starts With                                                      | | $        | String                           | Ends With                                                        | 
   */
  searchContacts: (input: {
    query: SingleFilterSearchRequest | MultipleFilterSearchRequest;
    pagination?: StartingAfterPaging;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<ContactList>;

  /**
   * You can fetch a list of all contacts (ie. users or leads) in your workspace. {% admonition type="info" name="Merged contacts" %}   Contacts that have been merged (via POST /contacts/merge) will not appear in list results. Only the target contact from the merge remains accessible. {% /admonition %} {% admonition type="warning" name="Pagination" %}   You can use pagination to limit the number of results returned. The default is `50` results per page.   See the [pagination section](https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis/pagination/#pagination-for-list-apis) for more details on how to use the `starting_after` param. {% /admonition %} 
   */
  listContacts: (input?: {
    "Intercom-Version"?: IntercomVersion;
  } | { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<ContactList>;

  /**
   * You can create a new contact (ie. user or lead).
   */
  createContact: (input: {
    body?: CreateContactRequest;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Contact>;

  /**
   * You can fetch the details of a single contact by external ID. Note that this endpoint only supports users and not leads.
   */
  showContactByExternalId: (input: {
    /** The external ID of the user that you want to retrieve */
    external_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Contact>;

  /**
   * You can archive a single contact.
   */
  archiveContact: (input: {
    /** contact_id */
    contact_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<ContactArchived>;

  /**
   * You can unarchive a single contact.
   */
  unarchiveContact: (input: {
    /** contact_id */
    contact_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<ContactUnarchived>;

  /**
   * Block a single contact.<br>**Note:** conversations of the contact will also be archived during the process.<br>More details in [FAQ How do I block Inbox spam?](https://www.intercom.com/help/en/articles/8838656-inbox-faqs)
   */
  blockContact: (input: {
    /** contact_id */
    contact_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<ContactBlocked>;

  /**
   * You can tag a specific conversation. This will return a tag object for the tag that was added to the conversation.
   */
  attachTagToConversation: (input: {
    /** The unique identifier for the tag which is given by Intercom */
    id: string;
    /** The unique identifier for the admin which is given by Intercom. */
    admin_id: string;
    /** conversation_id */
    conversation_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Tag>;

  /**
   * You can remove tag from a specific conversation. This will return a tag object for the tag that was removed from the conversation.
   */
  detachTagFromConversation: (input: {
    /** The unique identifier for the admin which is given by Intercom. */
    admin_id: string;
    /** conversation_id */
    conversation_id: string;
    /** tag_id */
    tag_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Tag>;

  /**
   * You can fetch a list of all conversations.  You can optionally request the result page size and the cursor to start after to fetch the result. {% admonition type="warning" name="Pagination" %}   You can use pagination to limit the number of results returned. The default is `20` results per page.   See the [pagination section](https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis/pagination/#pagination-for-list-apis) for more details on how to use the `starting_after` param. {% /admonition %} 
   */
  listConversations: (input: {
    /** How many results per page */
    per_page?: number;
    /** String used to get the next page of conversations. */
    starting_after?: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<ConversationList>;

  /**
   * You can create a conversation that has been initiated by a contact (ie. user or lead). The conversation can be an in-app message only.  {% admonition type="info" name="Sending for visitors" %} You can also send a message from a visitor by specifying their `user_id` or `id` value in the `from` field, along with a `type` field value of `contact`. This visitor will be automatically converted to a contact with a lead role once the conversation is created. {% /admonition %}  This will return the Message model that has been created.  
   */
  createConversation: (input: {
    from: { type: "lead" | "user" | "contact"; id: string };
    /** The content of the message. HTML is not supported. */
    body: string;
    /** The title of the email. Only applicable if the message type is email. */
    subject?: string;
    /** A list of image URLs that will be added as attachments. You can include up to 10 URLs. */
    attachment_urls?: (string)[];
    /** The time the conversation was created as a UTC Unix timestamp. If not provided, the current time will be used. This field is only recommneded for migrating past conversations from another source into Intercom. */
    created_at?: number;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Message>;

  /**
   *  You can fetch the details of a single conversation.  This will return a single Conversation model with all its conversation parts.  {% admonition type="warning" name="Hard limit of 500 parts" %} The maximum number of conversation parts that can be returned via the API is 500. If you have more than that we will return the 500 most recent conversation parts. {% /admonition %}  For AI agent conversation metadata, please note that you need to have the agent enabled in your workspace, which is a [paid feature](https://www.intercom.com/help/en/articles/8205718-fin-resolutions#h_97f8c2e671). 
   */
  retrieveConversation: (input: {
    /** The id of the conversation to target */
    conversation_id: number;
    /** Set to plaintext to retrieve conversation messages in plain text. */
    display_as?: string;
    /** If set to true, conversation parts will be translated to the detected language of the conversation. */
    include_translations?: boolean;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Conversation>;

  /**
   *  You can update an existing conversation.  {% admonition type="info" name="Replying and other actions" %} If you want to reply to a coveration or take an action such as assign, unassign, open, close or snooze, take a look at the reply and manage endpoints. {% /admonition %}  {% admonition type="info" %}   This endpoint handles both **conversation updates** and **custom object associations**.    See _`update a conversation with an association to a custom object instance`_ in the request/response examples to see the custom object association format. {% /admonition %}  {% admonition type="danger" name="Breaking change: duplicate custom attribute names" %} The `PUT /conversations/{id}` endpoint now returns a `400 INVALID_PARAMETER` error when the request includes `custom_attributes` and your workspace contains multiple non-archived conversation custom attributes with the same name. Previously, the update would silently apply to a non-deterministic attribute. To resolve, rename or archive the duplicate attribute in your workspace settings, then retry the request. {% /admonition %}  
   */
  updateConversation: (input: {
    /** Mark a conversation as read within Intercom. */
    read?: boolean;
    /** The title given to the conversation */
    title?: string;
    custom_attributes?: CustomAttributes;
    /** The ID of the company that the conversation is associated with. The unique identifier for the company which is given by Intercom. Set to nil to remove company. */
    company_id?: string;
    /** The id of the conversation to target */
    conversation_id: number;
    /** Set to plaintext to retrieve conversation messages in plain text. */
    display_as?: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Conversation>;

  /**
   * {% admonition type="warning" name="Irreversible operation" %} Deleting a conversation is permanent and cannot be reversed. {% /admonition %}  Deleting a conversation permanently removes it from the inbox. All sensitive data is deleted, including admin and user replies, conversation attributes, uploads, and related content. The conversation will still appear in reporting, though some data may be incomplete due to the deletion. 
   */
  deleteConversation: (input: {
    /** id */
    conversation_id: number;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<ConversationDeleted>;

  /**
   * You can search for multiple conversations by the value of their attributes in order to fetch exactly which ones you want.  To search for conversations, you need to send a `POST` request to `https://api.intercom.io/conversations/search`.  This will accept a query object in the body which will define your filters in order to search for conversations. {% admonition type="warning" name="Optimizing search queries" %}   Search queries can be complex, so optimizing them can help the performance of your search.   Use the `AND` and `OR` operators to combine multiple filters to get the exact results you need and utilize   pagination to limit the number of results returned. The default is `20` results per page and maximum is `150`.   See the [pagination section](https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis/pagination/#example-search-conversations-request) for more details on how to use the `starting_after` param. {% /admonition %}  ### Nesting & Limitations  You can nest these filters in order to get even more granular insights that pinpoint exactly what you need. Example: (1 OR 2) AND (3 OR 4). There are some limitations to the amount of multiple's there can be: - There's a limit of max 2 nested filters - There's a limit of max 15 filters for each AND or OR group  ### Accepted Fields  Most keys listed in the conversation model are searchable, whether writeable or not. The value you search for has to match the accepted type, otherwise the query will fail (ie. as `created_at` accepts a date, the `value` cannot be a string such as `"foorbar"`). The `source.body` field is unique as the search will not be performed against the entire value, but instead against every element of the value separately. For example, when searching for a conversation with a `"I need support"` body - the query should contain a `=` operator with the value `"support"` for such conversation to be returned. A query with a `=` operator and a `"need support"` value will not yield a result.  | Field                                     | Type                                                                                                                                                   | | :---------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------- | | id                                        | String                                                                                                                                                 | | created_at                                | Date (UNIX timestamp)                                                                                                                                  | | updated_at                                | Date (UNIX timestamp)                                                                                                                                  | | source.type                               | String<br>Accepted fields are `conversation`, `email`, `facebook`, `instagram`, `phone_call`, `phone_switch`, `push`, `sms`, `twitter` and `whatsapp`. | | source.id                                 | String                                                                                                                                                 | | source.delivered_as                       | String                                                                                                                                                 | | source.subject                            | String                                                                                                                                                 | | source.body                               | String                                                                                                                                                 | | source.author.id                          | String                                                                                                                                                 | | source.author.type                        | String                                                                                                                                                 | | source.author.name                        | String                                                                                                                                                 | | source.author.email                       | String                                                                                                                                                 | | source.url                                | String                                                                                                                                                 | | contact_ids                               | String                                                                                                                                                 | | teammate_ids                              | String                                                                                                                                                 | | admin_assignee_id                         | Integer                                                                                                                                                | | team_assignee_id                          | Integer                                                                                                                                                | | channel_initiated                         | String                                                                                                                                                 | | open                                      | Boolean                                                                                                                                                | | read                                      | Boolean                                                                                                                                                | | state                                     | String                                                                                                                                                 | | waiting_since                             | Date (UNIX timestamp)                                                                                                                                  | | snoozed_until                             | Date (UNIX timestamp)                                                                                                                                  | | tag_ids                                   | String                                                                                                                                                 | | priority                                  | String                                                                                                                                                 | | statistics.time_to_assignment             | Integer                                                                                                                                                | | statistics.time_to_admin_reply            | Integer                                                                                                                                                | | statistics.time_to_first_close            | Integer                                                                                                                                                | | statistics.time_to_last_close             | Integer                                                                                                                                                | | statistics.median_time_to_reply           | Integer                                                                                                                                                | | statistics.first_contact_reply_at         | Date (UNIX timestamp)                                                                                                                                  | | statistics.first_assignment_at            | Date (UNIX timestamp)                                                                                                                                  | | statistics.first_admin_reply_at           | Date (UNIX timestamp)                                                                                                                                  | | statistics.first_close_at                 | Date (UNIX timestamp)                                                                                                                                  | | statistics.last_assignment_at             | Date (UNIX timestamp)                                                                                                                                  | | statistics.last_assignment_admin_reply_at | Date (UNIX timestamp)                                                                                                                                  | | statistics.last_contact_reply_at          | Date (UNIX timestamp)                                                                                                                                  | | statistics.last_admin_reply_at            | Date (UNIX timestamp)                                                                                                                                  | | statistics.last_close_at                  | Date (UNIX timestamp)                                                                                                                                  | | statistics.last_closed_by_id              | String                                                                                                                                                 | | statistics.count_reopens                  | Integer                                                                                                                                                | | statistics.count_assignments              | Integer                                                                                                                                                | | statistics.count_conversation_parts       | Integer                                                                                                                                                | | conversation_rating.requested_at          | Date (UNIX timestamp)                                                                                                                                  | | conversation_rating.replied_at            | Date (UNIX timestamp)                                                                                                                                  | | conversation_rating.score                 | Integer                                                                                                                                                | | conversation_rating.remark                | String                                                                                                                                                 | | conversation_rating.contact_id            | String                                                                                                                                                 | | conversation_rating.admin_d               | String                                                                                                                                                 | | ai_agent_participated                     | Boolean                                                                                                                                                | | ai_agent.resolution_state                 | String                                                                                                                                                 | | ai_agent.last_answer_type                 | String                                                                                                                                                 | | ai_agent.rating                           | Integer                                                                                                                                                | | ai_agent.rating_remark                    | String                                                                                                                                                 | | ai_agent.source_type                      | String                                                                                                                                                 | | ai_agent.source_title                     | String                                                                                                                                                 |  ### Accepted Operators  The table below shows the operators you can use to define how you want to search for the value.  The operator should be put in as a string (`"="`). The operator has to be compatible with the field's type  (eg. you cannot search with `>` for a given string value as it's only compatible for integer's and dates).  | Operator | Valid Types                    | Description                                                  | | :------- | :----------------------------- | :----------------------------------------------------------- | | =        | All                            | Equals                                                       | | !=       | All                            | Doesn't Equal                                                | | IN       | All                            | In  Shortcut for `OR` queries  Values most be in Array       | | NIN      | All                            | Not In  Shortcut for `OR !` queries  Values must be in Array | | >        | Integer  Date (UNIX Timestamp) | Greater (or equal) than                                      | | <       | Integer  Date (UNIX Timestamp) | Lower (or equal) than                                        | | ~        | String                         | Contains                                                     | | !~       | String                         | Doesn't Contain                                              | | ^        | String                         | Starts With                                                  | | $        | String                         | Ends With                                                    | 
   */
  searchConversations: (input: {
    query: SingleFilterSearchRequest | MultipleFilterSearchRequest;
    pagination?: StartingAfterPaging;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<ConversationList>;

  /**
   * You can reply to a conversation with a message from an admin or on behalf of a contact, or with a note for admins.
   */
  replyConversation: (input: {
    body?: ReplyConversationRequest;
    /** The Intercom provisioned identifier for the conversation or the string "last" to reply to the last part of the conversation */
    conversation_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Conversation>;

  /**
   * For managing conversations you can: - Close a conversation - Snooze a conversation to reopen on a future date - Open a conversation which is `snoozed` or `closed` - Assign a conversation to an admin and/or team. 
   */
  manageConversation: (input: {
    body?: CloseConversationRequest | SnoozeConversationRequest | OpenConversationRequest | AssignConversationRequest;
    /** The identifier for the conversation as given by Intercom. */
    conversation_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Conversation>;

  /**
   * You can add participants who are contacts to a conversation, on behalf of either another contact or an admin.  {% admonition type="warning" name="Contacts without an email" %} If you add a contact via the email parameter and there is no user/lead found on that workspace with he given email, then we will create a new contact with `role` set to `lead`. {% /admonition %}  
   */
  attachContactToConversation: (input: {
    /** The `id` of the admin who is adding the new participant. */
    admin_id?: string;
    customer?: { intercom_user_id: string; customer?: CustomerRequest } | { user_id: string; customer?: CustomerRequest } | { email: string; customer?: CustomerRequest };
    /** The identifier for the conversation as given by Intercom. */
    conversation_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Conversation>;

  /**
   * You can remove participants who are contacts from a group conversation, on behalf of an admin.  {% admonition type="warning" name="Removing the last participant" %} You cannot remove the last remaining contact from a conversation. {% /admonition %}  
   */
  detachContactFromConversation: (input: {
    /** The `id` of the admin who is performing the action. */
    admin_id: string;
    /** The identifier for the conversation as given by Intercom. */
    conversation_id: string;
    /** The identifier for the contact as given by Intercom. */
    contact_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Conversation>;

  /**
   * You can redact a conversation part or the source message of a conversation (as seen in the source object).  {% admonition type="info" name="Redacting parts and messages" %} If you are redacting a conversation part, it must have a `body`. If you are redacting a source message, it must have been created by a contact. We will return a `conversation_part_not_redactable` error if these criteria are not met. {% /admonition %}  
   */
  redactConversation: (input: {
    body?: RedactConversationRequest;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Conversation>;

  /**
   * You can convert a conversation to a ticket.
   */
  convertConversationToTicket: (input: {
    /** The ID of the type of ticket you want to convert the conversation to */
    ticket_type_id: string;
    attributes?: TicketRequestCustomAttributes;
    /** The id of the conversation to target */
    conversation_id: number;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Ticket>;

  /**
   * Fetch a Custom Object Instance by external_id.
   */
  getCustomObjectInstancesByExternalId: (input: {
    /** The unique identifier of the custom object type that defines the structure of the custom object instance. */
    custom_object_type_identifier: string;
    /** The unique identifier for the instance in the external system it originated from. */
    external_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<CustomObjectInstance>;

  /**
   * Create or update a custom object instance
   */
  createCustomObjectInstances: (input: {
    /** A unique identifier for the Custom Object instance in the external system it originated from. */
    external_id?: string;
    /** The time when the Custom Object instance was created in the external system it originated from. */
    external_created_at?: number | null;
    /** The time when the Custom Object instance was last updated in the external system it originated from. */
    external_updated_at?: number | null;
    /** The custom attributes which are set for the Custom Object instance. */
    custom_attributes?: { [key: string]: string | undefined } | null;
    /** The unique identifier of the custom object type that defines the structure of the custom object instance. */
    custom_object_type_identifier: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<CustomObjectInstance>;

  /**
   * Delete a single Custom Object instance by external_id.
   */
  deleteCustomObjectInstancesById: (input: {
    /** The unique identifier of the custom object type that defines the structure of the custom object instance. */
    custom_object_type_identifier: string;
    /** The unique identifier for the instance in the external system it originated from. */
    external_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<CustomObjectInstanceDeleted>;

  /**
   * Fetch a Custom Object Instance by id.
   */
  getCustomObjectInstancesById: (input: {
    /** The unique identifier of the custom object type that defines the structure of the custom object instance. */
    custom_object_type_identifier: string;
    /** The id or external_id of the custom object instance */
    custom_object_instance_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<CustomObjectInstance>;

  /**
   * Delete a single Custom Object instance using the Intercom defined id.
   */
  deleteCustomObjectInstancesByExternalId: (input: {
    /** The unique identifier of the custom object type that defines the structure of the custom object instance. */
    custom_object_type_identifier: string;
    /** The Intercom defined id of the custom object instance */
    custom_object_instance_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<CustomObjectInstanceDeleted>;

  /**
   * You can fetch a list of all data attributes belonging to a workspace for contacts, companies or conversations.
   */
  lisDataAttributes: (input: {
    /** Specify the data attribute model to return. */
    model?: "contact" | "company" | "conversation";
    /** Include archived attributes in the list. By default we return only non archived data attributes. */
    include_archived?: boolean;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<DataAttributeList>;

  /**
   * You can create a data attributes for a `contact` or a `company`.
   */
  createDataAttribute: (input: {
    body?: CreateDataAttributeRequest;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<DataAttribute>;

  /**
   *  You can update a data attribute.  > 🚧 Updating the data type is not possible > > It is currently a dangerous action to execute changing a data attribute's type via the API. You will need to update the type via the UI instead. 
   */
  updateDataAttribute: (input: {
    body?: UpdateDataAttributeRequest;
    /** The data attribute id */
    data_attribute_id: number;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<DataAttribute>;

  /**
   *  > 🚧 > > Please note that you can only 'list' events that are less than 90 days old. Event counts and summaries will still include your events older than 90 days but you cannot 'list' these events individually if they are older than 90 days  The events belonging to a customer can be listed by sending a GET request to `https://api.intercom.io/events` with a user or lead identifier along with a `type` parameter. The identifier parameter can be one of `user_id`, `email` or `intercom_user_id`. The `type` parameter value must be `user`.  - `https://api.intercom.io/events?type=user&user_id={user_id}` - `https://api.intercom.io/events?type=user&email={email}` - `https://api.intercom.io/events?type=user&intercom_user_id={id}` (this call can be used to list leads)  The `email` parameter value should be [url encoded](http://en.wikipedia.org/wiki/Percent-encoding) when sending.  You can optionally define the result page size as well with the `per_page` parameter. 
   */
  lisDataEvents: (input: {
    filter: { user_id: string } | { intercom_user_id: string } | { email: string };
    /** The value must be user */
    type: string;
    /** summary flag */
    summary?: boolean;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<DataEventSummary>;

  /**
   *  You will need an Access Token that has write permissions to send Events. Once you have a key you can submit events via POST to the Events resource, which is located at https://api.intercom.io/events, or you can send events using one of the client libraries. When working with the HTTP API directly a client should send the event with a `Content-Type` of `application/json`.  When using the JavaScript API, [adding the code to your app](http://docs.intercom.io/configuring-Intercom/tracking-user-events-in-your-app) makes the Events API available. Once added, you can submit an event using the `trackEvent` method. This will associate the event with the Lead or currently logged-in user or logged-out visitor/lead and send it to Intercom. The final parameter is a map that can be used to send optional metadata about the event.  With the Ruby client you pass a hash describing the event to `Intercom::Event.create`, or call the `track_user` method directly on the current user object (e.g. `user.track_event`).  **NB: For the JSON object types, please note that we do not currently support nested JSON structure.**  | Type            | Description                                                                                                                                                                                                     | Example                                                                           | | :-------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------- | | String          | The value is a JSON String                                                                                                                                                                                      | `"source":"desktop"`                                                              | | Number          | The value is a JSON Number                                                                                                                                                                                      | `"load": 3.67`                                                                    | | Date            | The key ends with the String `_date` and the value is a [Unix timestamp](http://en.wikipedia.org/wiki/Unix_time), assumed to be in the [UTC](http://en.wikipedia.org/wiki/Coordinated_Universal_Time) timezone. | `"contact_date": 1392036272`                                                      | | Link            | The value is a HTTP or HTTPS URI.                                                                                                                                                                               | `"article": "https://example.org/ab1de.html"`                                     | | Rich Link       | The value is a JSON object that contains `url` and `value` keys.                                                                                                                                                | `"article": {"url": "https://example.org/ab1de.html", "value":"the dude abides"}` | | Monetary Amount | The value is a JSON object that contains `amount` and `currency` keys. The `amount` key is a positive integer representing the amount in cents. The price in the example to the right denotes €349.99.          | `"price": {"amount": 34999, "currency": "eur"}`                                   |  **Lead Events**  When submitting events for Leads, you will need to specify the Lead's `id`.  **Metadata behaviour**  - We currently limit the number of tracked metadata keys to 10 per event. Once the quota is reached, we ignore any further keys we receive. The first 10 metadata keys are determined by the order in which they are sent in with the event. - It is not possible to change the metadata keys once the event has been sent. A new event will need to be created with the new keys and you can archive the old one. - There might be up to 24 hrs delay when you send a new metadata for an existing event.  **Event de-duplication**  The API may detect and ignore duplicate events. Each event is uniquely identified as a combination of the following data - the Workspace identifier, the Contact external identifier, the Data Event name and the Data Event created time. As a result, it is **strongly recommended** to send a second granularity Unix timestamp in the `created_at` field.  Duplicated events are responded to using the normal `202 Accepted` code - an error is not thrown, however repeat requests will be counted against any rate limit that is in place.  ### HTTP API Responses  - Successful responses to submitted events return `202 Accepted` with an empty body. - Unauthorised access will be rejected with a `401 Unauthorized` or `403 Forbidden` response code. - Events sent about users that cannot be found will return a `404 Not Found`. - Event lists containing duplicate events will have those duplicates ignored. - Server errors will return a `500` response code and may contain an error message in the body.  
   */
  createDataEvent: (input: {
    body?: CreateDataEventRequest;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<undefined>;

  /**
   * Create event summaries for a user. Event summaries are used to track the number of times an event has occurred, the first time it occurred and the last time it occurred.  
   */
  dataEventSummaries: (input: {
    /** Your identifier for the user. */
    user_id?: string;
    /** A list of event summaries for the user. Each event summary should contain the event name, the time the event occurred, and the number of times the event occurred. The event name should be a past tense 'verb-noun' combination, to improve readability, for example `updated-plan`. */
    event_summaries?: { event_name?: string; count?: number; first?: number; last?: number };
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<undefined>;

  /**
   * To create your export job, you need to send a `POST` request to the export endpoint `https://api.intercom.io/export/content/data`.  This endpoint exports **message delivery and engagement data** for outbound content (Emails, Posts, Custom Bots, Surveys, Tours, Series, and more). The exported data includes who received each message, when they received it, and how they engaged with it (opens, clicks, replies, completions, dismissals, unsubscribes, and bounces). It does not export raw message or conversation content.  The only parameters you need to provide are the range of dates that you want exported.  >🚧 Limit of one active job > > You can only have one active job per workspace. You will receive a HTTP status code of 429 with the message Exceeded rate limit of 1 pending message data export jobs if you attempt to create a second concurrent job.  >❗️ Updated_at not included > > It should be noted that the timeframe only includes messages sent during the time period and not messages that were only updated during this period. For example, if a message was updated yesterday but sent two days ago, you would need to set the created_at_after date before the message was sent to include that in your retrieval job.  >📘 Date ranges are inclusive > > Requesting data for 2018-06-01 until 2018-06-30 will get all data for those days including those specified - e.g. 2018-06-01 00:00:00 until 2018-06-30 23:59:99. 
   */
  createDataExport: (input: {
    /** The start date that you request data for. It must be formatted as a unix timestamp. */
    created_at_after: number;
    /** The end date that you request data for. It must be formatted as a unix timestamp. */
    created_at_before: number;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<DataExport>;

  /**
   * You can view the status of your job by sending a `GET` request to the URL `https://api.intercom.io/export/content/data/{job_identifier}` - the `{job_identifier}` is the value returned in the response when you first created the export job. More on it can be seen in the Export Job Model.  > 🚧 Jobs expire after two days > All jobs that have completed processing (and are thus available to download from the provided URL) will have an expiry limit of two days from when the export ob completed. After this, the data will no longer be available. 
   */
  getDataExport: (input: {
    /** job_identifier */
    job_identifier: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<DataExport>;

  /**
   * You can cancel your job
   */
  cancelDataExport: (input: {
    /** job_identifier */
    job_identifier: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<DataExport>;

  /**
   * When a job has a status of complete, and thus a filled download_url, you can download your data by hitting that provided URL, formatted like so: https://api.intercom.io/download/content/data/xyz1234.  Your exported message data will be streamed continuously back down to you in a gzipped CSV format.  > 📘 Octet header required > > You will have to specify the header Accept: `application/octet-stream` when hitting this endpoint. 
   */
  downloadDataExport: (input: {
    /** job_identifier */
    job_identifier: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<undefined>;

  /**
   * Retrieve the status of job execution.
   */
  jobsStatus: (input: {
    /** The unique identifier for the job which is given by Intercom */
    job_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Jobs>;

  /**
   * You can create a message that has been initiated by an admin. The conversation can be either an in-app message or an email.  > 🚧 Sending for visitors > > There can be a short delay between when a contact is created and when a contact becomes available to be messaged through the API. A 404 Not Found error will be returned in this case.  This will return the Message model that has been created.  > 🚧 Retrieving Associated Conversations > > As this is a message, there will be no conversation present until the contact responds. Once they do, you will have to search for a contact's conversations with the id of the message. 
   */
  createMessage: (input: {
    body?: CreateMessageRequest;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Message>;

  /**
   * You can fetch a list of all news items
   */
  listNewsItems: (input?: {
    "Intercom-Version"?: IntercomVersion;
  } | { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<PaginatedResponse>;

  /**
   * You can create a news item
   */
  createNewsItem: (input: {
    /** The title of the news item. */
    title: string;
    /** The news item body, which may contain HTML. */
    body?: string;
    /** The id of the sender of the news item. Must be a teammate on the workspace. */
    sender_id: number;
    /** News items will not be visible to your users in the assigned newsfeeds until they are set live. */
    state?: "draft" | "live";
    /** When set to `true`, the news item will appear in the messenger newsfeed without showing a notification badge. */
    deliver_silently?: boolean;
    /** Label names displayed to users to categorize the news item. */
    labels?: (string)[];
    /** Ordered list of emoji reactions to the news item. When empty, reactions are disabled. */
    reactions?: (string | null)[];
    /** A list of newsfeed_assignments to assign to the specified newsfeed. */
    newsfeed_assignments?: (NewsfeedAssignment)[];
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<NewsItem>;

  /**
   * You can fetch the details of a single news item.
   */
  retrieveNewsItem: (input: {
    /** The unique identifier for the news item which is given by Intercom. */
    news_item_id: number;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<NewsItem>;

  /**
   * Update a news item
   */
  updateNewsItem: (input: {
    /** The title of the news item. */
    title: string;
    /** The news item body, which may contain HTML. */
    body?: string;
    /** The id of the sender of the news item. Must be a teammate on the workspace. */
    sender_id: number;
    /** News items will not be visible to your users in the assigned newsfeeds until they are set live. */
    state?: "draft" | "live";
    /** When set to `true`, the news item will appear in the messenger newsfeed without showing a notification badge. */
    deliver_silently?: boolean;
    /** Label names displayed to users to categorize the news item. */
    labels?: (string)[];
    /** Ordered list of emoji reactions to the news item. When empty, reactions are disabled. */
    reactions?: (string | null)[];
    /** A list of newsfeed_assignments to assign to the specified newsfeed. */
    newsfeed_assignments?: (NewsfeedAssignment)[];
    /** The unique identifier for the news item which is given by Intercom. */
    news_item_id: number;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<NewsItem>;

  /**
   * You can delete a single news item.
   */
  deleteNewsItem: (input: {
    /** The unique identifier for the news item which is given by Intercom. */
    news_item_id: number;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<DeletedObject>;

  /**
   * You can fetch a list of all news items that are live on a given newsfeed
   */
  listLiveNewsfeedItems: (input: {
    /** The unique identifier for the news feed item which is given by Intercom. */
    newsfeed_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<PaginatedResponse>;

  /**
   * You can fetch a list of all newsfeeds
   */
  listNewsfeeds: (input?: {
    "Intercom-Version"?: IntercomVersion;
  } | { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<PaginatedResponse>;

  /**
   * You can fetch the details of a single newsfeed
   */
  retrieveNewsfeed: (input: {
    /** The unique identifier for the news feed item which is given by Intercom. */
    newsfeed_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Newsfeed>;

  /**
   * You can fetch the details of a single note.
   */
  retrieveNote: (input: {
    /** The unique identifier of a given note */
    note_id: number;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Note>;

  /**
   * You can fetch a list of all segments.
   */
  listSegments: (input: {
    /** It includes the count of contacts that belong to each segment. */
    include_count?: boolean;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<SegmentList>;

  /**
   * You can fetch the details of a single segment.
   */
  retrieveSegment: (input: {
    /** The unique identified of a given segment. */
    segment_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Segment>;

  /**
   * You can list all subscription types. A list of subscription type objects will be returned.
   */
  listSubscriptionTypes: (input?: {
    "Intercom-Version"?: IntercomVersion;
  } | { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<SubscriptionTypeList>;

  /**
   * You can use the API to deflect phone calls to the Intercom Messenger. Calling this endpoint will send an SMS with a link to the Messenger to the phone number specified.  If custom attributes are specified, they will be added to the user or lead's custom data attributes. 
   */
  createPhoneSwitch: (input: {
    /** Phone number in E.164 format, that will receive the SMS to continue the conversation in the Messenger. */
    phone: string;
    custom_attributes?: CustomAttributes;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<PhoneSwitch>;

  /**
   * Retrieve a paginated list of calls. 
   */
  listCalls: (input: {
    /** The page of results to fetch. Defaults to first page */
    page?: number;
    /** How many results to display per page. Defaults to 25. Max 25. */
    per_page?: number;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<CallList>;

  /**
   * Retrieve a single call by id.
   */
  showCall: (input: {
    /** The id of the call to retrieve */
    call_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Call>;

  /**
   * Redirects to a signed URL for the call's recording if it exists.
   */
  showCallRecording: (input: {
    /** The id of the call */
    call_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<unknown>;

  /**
   * Returns the transcript for the specified call as a downloadable text file. 
   */
  showCallTranscript: (input: {
    /** The id of the call */
    call_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<string>;

  /**
   * Retrieve calls by a list of conversation ids and include transcripts when available. A maximum of 20 `conversation_ids` can be provided. If none are provided or more than 20 are provided, a 400 error is returned. 
   */
  listCallsWithTranscripts: (input: {
    /** A list of conversation ids to fetch calls for. Maximum 20. */
    conversation_ids: (string)[];
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<{ type?: string; data?: (Call & { transcript?: ({ [key: string]: unknown })[]; transcript_status?: string | null })[] }>;

  /**
   * You can fetch a list of all tags for a given workspace.  
   */
  listTags: (input?: {
    "Intercom-Version"?: IntercomVersion;
  } | { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<TagList>;

  /**
   * You can use this endpoint to perform the following operations:    **1. Create a new tag:** You can create a new tag by passing in the tag name as specified in "Create or Update Tag Request Payload" described below.    **2. Update an existing tag:** You can update an existing tag by passing the id of the tag as specified in "Create or Update Tag Request Payload" described below.    **3. Tag Companies:** You can tag single company or a list of companies. You can tag a company by passing in the tag name and the company details as specified in "Tag Company Request Payload" described below. Also, if the tag doesn't exist then a new one will be created automatically.    **4. Untag Companies:** You can untag a single company or a list of companies. You can untag a company by passing in the tag id and the company details as specified in "Untag Company Request Payload" described below.    **5. Tag Multiple Users:** You can tag a list of users. You can tag the users by passing in the tag name and the user details as specified in "Tag Users Request Payload" described below.  Each operation will return a tag object. 
   */
  createTag: (input: {
    body?: CreateOrUpdateTagRequest | TagCompanyRequest | UntagCompanyRequest | TagMultipleUsersRequest;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<TagBasic>;

  /**
   * You can fetch the details of tags that are on the workspace by their id. This will return a tag object. 
   */
  findTag: (input: {
    /** The unique identifier of a given tag */
    tag_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<TagBasic>;

  /**
   * You can delete the details of tags that are on the workspace by passing in the id.
   */
  deleteTag: (input: {
    /** The unique identifier of a given tag */
    tag_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<undefined>;

  /**
   * This will return a list of team objects for the App.
   */
  listTeams: (input?: {
    "Intercom-Version"?: IntercomVersion;
  } | { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<TeamList>;

  /**
   * You can fetch the details of a single team, containing an array of admins that belong to this team.
   */
  retrieveTeam: (input: {
    /** The unique identifier of a given team. */
    team_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Team>;

  /**
   * You can get a list of all ticket states for a workspace.
   */
  listTicketStates: (input?: {
    "Intercom-Version"?: IntercomVersion;
  } | { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<TicketStateList>;

  /**
   * You can create a new attribute for a ticket type.
   */
  createTicketTypeAttribute: (input: {
    /** The name of the ticket type attribute */
    name: string;
    /** The description of the attribute presented to the teammate or contact */
    description: string;
    /** The data type of the attribute */
    data_type: "string" | "list" | "integer" | "decimal" | "boolean" | "datetime" | "files";
    /** Whether the attribute is required to be filled in when teammates are creating the ticket in Inbox. */
    required_to_create?: boolean;
    /** Whether the attribute is required to be filled in when contacts are creating the ticket in Messenger. */
    required_to_create_for_contacts?: boolean;
    /** Whether the attribute is visible to teammates when creating a ticket in Inbox. */
    visible_on_create?: boolean;
    /** Whether the attribute is visible to contacts when creating a ticket in Messenger. */
    visible_to_contacts?: boolean;
    /** Whether the attribute allows multiple lines of text (only applicable to string attributes) */
    multiline?: boolean;
    /** A comma delimited list of items for the attribute value (only applicable to list attributes) */
    list_items?: string;
    /** Whether the attribute allows multiple files to be attached to it (only applicable to file attributes) */
    allow_multiple_values?: boolean;
    /** The unique identifier for the ticket type which is given by Intercom. */
    ticket_type_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<TicketTypeAttribute>;

  /**
   * You can update an existing attribute for a ticket type.
   */
  updateTicketTypeAttribute: (input: {
    /** The name of the ticket type attribute */
    name?: string;
    /** The description of the attribute presented to the teammate or contact */
    description?: string;
    /** Whether the attribute is required to be filled in when teammates are creating the ticket in Inbox. */
    required_to_create?: boolean;
    /** Whether the attribute is required to be filled in when contacts are creating the ticket in Messenger. */
    required_to_create_for_contacts?: boolean;
    /** Whether the attribute is visible to teammates when creating a ticket in Inbox. */
    visible_on_create?: boolean;
    /** Whether the attribute is visible to contacts when creating a ticket in Messenger. */
    visible_to_contacts?: boolean;
    /** Whether the attribute allows multiple lines of text (only applicable to string attributes) */
    multiline?: boolean;
    /** A comma delimited list of items for the attribute value (only applicable to list attributes) */
    list_items?: string;
    /** Whether the attribute allows multiple files to be attached to it (only applicable to file attributes) */
    allow_multiple_values?: boolean;
    /** Whether the attribute should be archived and not shown during creation of the ticket (it will still be present on previously created tickets) */
    archived?: boolean;
    /** The unique identifier for the ticket type which is given by Intercom. */
    ticket_type_id: string;
    /** The unique identifier for the ticket type attribute which is given by Intercom. */
    attribute_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<TicketTypeAttribute>;

  /**
   * You can get a list of all ticket types for a workspace.
   */
  listTicketTypes: (input?: {
    "Intercom-Version"?: IntercomVersion;
  } | { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<TicketTypeList>;

  /**
   * You can create a new ticket type. > 📘 Creating ticket types. > > Every ticket type will be created with two default attributes: _default_title_ and _default_description_. > For the `icon` propery, use an emoji from [Twemoji Cheatsheet](https://twemoji-cheatsheet.vercel.app/) 
   */
  createTicketType: (input: {
    /** The name of the ticket type. */
    name: string;
    /** The description of the ticket type. */
    description?: string;
    /** Category of the Ticket Type. */
    category?: "Customer" | "Back-office" | "Tracker";
    /** The icon of the ticket type. */
    icon?: string;
    /** Whether the tickets associated with this ticket type are intended for internal use only or will be shared with customers. This is currently a limited attribute. */
    is_internal?: boolean;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<TicketType>;

  /**
   * You can fetch the details of a single ticket type.
   */
  getTicketType: (input: {
    /** The unique identifier for the ticket type which is given by Intercom. */
    ticket_type_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<TicketType>;

  /**
   *  You can update a ticket type.  > 📘 Updating a ticket type. > > For the `icon` propery, use an emoji from [Twemoji Cheatsheet](https://twemoji-cheatsheet.vercel.app/) 
   */
  updateTicketType: (input: {
    /** The name of the ticket type. */
    name?: string;
    /** The description of the ticket type. */
    description?: string;
    /** Category of the Ticket Type. */
    category?: "Customer" | "Back-office" | "Tracker";
    /** The icon of the ticket type. */
    icon?: string;
    /** The archived status of the ticket type. */
    archived?: boolean;
    /** Whether the tickets associated with this ticket type are intended for internal use only or will be shared with customers. This is currently a limited attribute. */
    is_internal?: boolean;
    /** The unique identifier for the ticket type which is given by Intercom. */
    ticket_type_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<TicketType>;

  /**
   * You can reply to a ticket with a message from an admin or on behalf of a contact, or with a note for admins.
   */
  replyTicket: (input: {
    body?: ContactReplyTicketRequest | AdminReplyTicketRequest;
    /** The id of the ticket to target. {% admonition type="info" name="Not the Inbox ticket ID" %} This is the internal `id` field from the API response, not the `ticket_id` displayed in the Intercom Inbox (e.g., #12345). Use the `id` value from the ticket object returned by the API. {% /admonition %}  */
    ticket_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<TicketReply>;

  /**
   * You can tag a specific ticket. This will return a tag object for the tag that was added to the ticket.
   */
  attachTagToTicket: (input: {
    /** The unique identifier for the tag which is given by Intercom */
    id: string;
    /** The unique identifier for the admin which is given by Intercom. */
    admin_id: string;
    /** ticket_id */
    ticket_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Tag>;

  /**
   * You can remove tag from a specific ticket. This will return a tag object for the tag that was removed from the ticket.
   */
  detachTagFromTicket: (input: {
    /** The unique identifier for the admin which is given by Intercom. */
    admin_id: string;
    /** ticket_id */
    ticket_id: string;
    /** The unique identifier for the tag which is given by Intercom */
    tag_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Tag>;

  /**
   * You can create a new ticket.
   */
  createTicket: (input: {
    /** Option to disable notifications when a Ticket is created. */
    skip_notifications?: boolean;
    /** The ID of the type of ticket you want to create */
    ticket_type_id: string;
    /** The list of contacts (users or leads) affected by this ticket. Currently only one is allowed */
    contacts: ({ id: string } | { external_id: string } | { email: string })[];
    /** The ID of the conversation you want to link to the ticket. Here are the valid ways of linking two tickets:  - conversation | back-office ticket  - customer tickets | non-shared back-office ticket  - conversation | tracker ticket  - customer ticket | tracker ticket */
    conversation_to_link_id?: string;
    /** The ID of the company that the ticket is associated with. The unique identifier for the company which is given by Intercom */
    company_id?: string;
    /** The time the ticket was created. If not provided, the current time will be used. */
    created_at?: number;
    ticket_attributes?: TicketRequestCustomAttributes;
    assignment?: { admin_assignee_id?: string; team_assignee_id?: string };
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Ticket>;

  /**
   * Enqueues ticket creation for asynchronous processing, returning if the job was enqueued successfully to be processed. We attempt to perform a best-effort validation on inputs before tasks are enqueued. If the given parameters are incorrect, we won't enqueue the job.
   */
  enqueueCreateTicket: (input: {
    /** Option to disable notifications when a Ticket is created. */
    skip_notifications?: boolean;
    /** The ID of the type of ticket you want to create */
    ticket_type_id: string;
    /** The list of contacts (users or leads) affected by this ticket. Currently only one is allowed */
    contacts: ({ id: string } | { external_id: string } | { email: string })[];
    /** The ID of the conversation you want to link to the ticket. Here are the valid ways of linking two tickets:  - conversation | back-office ticket  - customer tickets | non-shared back-office ticket  - conversation | tracker ticket  - customer ticket | tracker ticket */
    conversation_to_link_id?: string;
    /** The ID of the company that the ticket is associated with. The unique identifier for the company which is given by Intercom */
    company_id?: string;
    /** The time the ticket was created. If not provided, the current time will be used. */
    created_at?: number;
    ticket_attributes?: TicketRequestCustomAttributes;
    assignment?: { admin_assignee_id?: string; team_assignee_id?: string };
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Jobs>;

  /**
   * You can fetch the details of a single ticket.
   */
  getTicket: (input: {
    /** The unique identifier for the ticket which is given by Intercom. {% admonition type="info" name="Not the Inbox ticket ID" %} This is the internal `id` field from the API response, not the `ticket_id` displayed in the Intercom Inbox (e.g., #12345). Use the `id` value from the ticket object returned by the API. {% /admonition %}  */
    ticket_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Ticket>;

  /**
   * You can update a ticket.
   */
  updateTicket: (input: {
    /** Option to disable notifications when a Ticket is updated. */
    skip_notifications?: boolean;
    /** The attributes set on the ticket. */
    ticket_attributes?: { [key: string]: unknown };
    /** The ID of the ticket state associated with the ticket type. */
    ticket_state_id?: string;
    /** The ID of the company that the ticket is associated with. The unique identifier for the company which is given by Intercom. Set to nil to remove company. */
    company_id?: string;
    /** Specify if a ticket is open. Set to false to close a ticket. Closing a ticket will also unsnooze it. */
    open?: boolean;
    /** Specify whether the ticket is visible to users. */
    is_shared?: boolean;
    /** The time you want the ticket to reopen. */
    snoozed_until?: number;
    /** The ID of the admin performing ticket update. Needed for workflows execution and attributing actions to specific admins. */
    admin_id?: number;
    /** The ID of the admin or team to which the ticket is assigned. Set this 0 to unassign it. */
    assignee_id?: string;
    /** The unique identifier for the ticket which is given by Intercom. {% admonition type="info" name="Not the Inbox ticket ID" %} This is the internal `id` field from the API response, not the `ticket_id` displayed in the Intercom Inbox (e.g., #12345). Use the `id` value from the ticket object returned by the API. {% /admonition %}  */
    ticket_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Ticket>;

  /**
   * {% admonition type="warning" name="Irreversible operation" %} Deleting a ticket is permanent and cannot be reversed. {% /admonition %}  Deleting a ticket permanently removes it from the inbox. All sensitive data is deleted, including admin and user replies, ticket attributes, uploads, and related content. The ticket will still appear in reporting, though some data may be incomplete due to the deletion. 
   */
  deleteTicket: (input: {
    /** The unique identifier for the ticket which is given by Intercom. {% admonition type="info" name="Not the Inbox ticket ID" %} This is the internal `id` field from the API response, not the `ticket_id` displayed in the Intercom Inbox (e.g., #12345). Use the `id` value from the ticket object returned by the API. {% /admonition %}  */
    ticket_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<TicketDeleted>;

  /**
   * You can search for multiple tickets by the value of their attributes in order to fetch exactly which ones you want.  To search for tickets, you send a `POST` request to `https://api.intercom.io/tickets/search`.  This will accept a query object in the body which will define your filters. {% admonition type="warning" name="Optimizing search queries" %}   Search queries can be complex, so optimizing them can help the performance of your search.   Use the `AND` and `OR` operators to combine multiple filters to get the exact results you need and utilize   pagination to limit the number of results returned. The default is `20` results per page.   See the [pagination section](https://developers.intercom.com/docs/build-an-integration/learn-more/rest-apis/pagination/#example-search-conversations-request) for more details on how to use the `starting_after` param. {% /admonition %}  ### Nesting & Limitations  You can nest these filters in order to get even more granular insights that pinpoint exactly what you need. Example: (1 OR 2) AND (3 OR 4). There are some limitations to the amount of multiples there can be: - There's a limit of max 2 nested filters - There's a limit of max 15 filters for each AND or OR group  ### Accepted Fields  Most keys listed as part of the Ticket model are searchable, whether writeable or not. The value you search for has to match the accepted type, otherwise the query will fail (ie. as `created_at` accepts a date, the `value` cannot be a string such as `"foobar"`). The `source.body` field is unique as the search will not be performed against the entire value, but instead against every element of the value separately. For example, when searching for a conversation with a `"I need support"` body - the query should contain a `=` operator with the value `"support"` for such conversation to be returned. A query with a `=` operator and a `"need support"` value will not yield a result.  | Field                                     | Type                                                                                     | | :---------------------------------------- | :--------------------------------------------------------------------------------------- | | id                                        | String                                                                                   | | created_at                                | Date (UNIX timestamp)                                                                    | | updated_at                                | Date (UNIX timestamp)                                                                    | | title                           | String                                                                                   | | description                     | String                                                                                   | | category                                  | String                                                                                   | | ticket_type_id                            | String                                                                                   | | contact_ids                               | String                                                                                   | | teammate_ids                              | String                                                                                   | | admin_assignee_id                         | String                                                                                   | | team_assignee_id                          | String                                                                                   | | open                                      | Boolean                                                                                  | | state                                     | String                                                                                   | | snoozed_until                             | Date (UNIX timestamp)                                                                    | | ticket_attribute.{id}                     | String or Boolean or Date (UNIX timestamp) or Float or Integer                           |  {% admonition type="info" name="Searching by Category" %} When searching for tickets by the **`category`** field, specific terms must be used instead of the category names: * For **Customer** category tickets, use the term `request`. * For **Back-office** category tickets, use the term `task`. * For **Tracker** category tickets, use the term `tracker`. {% /admonition %}  ### Accepted Operators  {% admonition type="info" name="Searching based on `created_at`" %}   You may use the `<=` or `>=` operators to search by `created_at`. {% /admonition %}  The table below shows the operators you can use to define how you want to search for the value.  The operator should be put in as a string (`"="`). The operator has to be compatible with the field's type  (eg. you cannot search with `>` for a given string value as it's only compatible for integer's and dates).  | Operator | Valid Types                    | Description                                                  | | :------- | :----------------------------- | :----------------------------------------------------------- | | =        | All                            | Equals                                                       | | !=       | All                            | Doesn't Equal                                                | | IN       | All                            | In  Shortcut for `OR` queries  Values most be in Array       | | NIN      | All                            | Not In  Shortcut for `OR !` queries  Values must be in Array | | >        | Integer  Date (UNIX Timestamp) | Greater (or equal) than                                      | | <       | Integer  Date (UNIX Timestamp) | Lower (or equal) than                                        | | ~        | String                         | Contains                                                     | | !~       | String                         | Doesn't Contain                                              | | ^        | String                         | Starts With                                                  | | $        | String                         | Ends With                                                    | 
   */
  searchTickets: (input: {
    query: SingleFilterSearchRequest | MultipleFilterSearchRequest;
    pagination?: StartingAfterPaging;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<TicketList>;

  /**
   * You can fetch the details of a single visitor.
   */
  retrieveVisitorWithUserId: (input: {
    /** The user_id of the Visitor you want to retrieve. */
    user_id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Visitor>;

  /**
   * Sending a PUT request to `/visitors` will result in an update of an existing Visitor.  **Option 1.** You can update a visitor by passing in the `user_id` of the visitor in the Request body.  **Option 2.** You can update a visitor by passing in the `id` of the visitor in the Request body. 
   */
  updateVisitor: (input: {
    body?: UpdateVisitorRequest;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Visitor>;

  /**
   * You can merge a Visitor to a Contact of role type `lead` or `user`.  > 📘 What happens upon a visitor being converted? > > If the User exists, then the Visitor will be merged into it, the Visitor deleted and the User returned. If the User does not exist, the Visitor will be converted to a User, with the User identifiers replacing it's Visitor identifiers. 
   */
  convertVisitor: (input: {
    /** Represents the role of the Contact model. Accepts `lead` or `user`. */
    type: string;
    /** The unique identifiers retained after converting or merging. */
    user: unknown | unknown;
    /** The unique identifiers to convert a single Visitor. */
    visitor: unknown | unknown | unknown;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Contact>;

  /**
   * Retrieves all brands for the workspace, including the default brand. The default brand id always matches the workspace 
   */
  listBrands: (input?: {
    "Intercom-Version"?: IntercomVersion;
  } | { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<BrandList>;

  /**
   * Fetches a specific brand by its unique identifier
   */
  retrieveBrand: (input: {
    /** The unique identifier of the brand */
    id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<Brand>;

  /**
   * Lists all sender email address settings for the workspace
   */
  listEmails: (input?: {
    "Intercom-Version"?: IntercomVersion;
  } | { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<EmailList>;

  /**
   * Fetches a specific email setting by its unique identifier
   */
  retrieveEmail: (input: {
    /** The unique identifier of the email setting */
    id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<EmailSetting>;

  /**
   * Register a Fin Voice call with Intercom. This endpoint creates an external reference that links an external call identifier to an Intercom call and conversation.  The call can be from different sources: - AWS Connect (default) - Five9 - Zoom Phone 
   */
  registerFinVoiceCall: (input: {
    /** Phone number in E.164 format for the call */
    phone_number: string;
    /** External call identifier from the call provider */
    call_id: string;
    /** Source of the call. Can be "five9", "zoom_phone", or defaults to "aws_connect" */
    source?: "five9" | "zoom_phone" | "aws_connect";
    /** Additional metadata about the call */
    data?: { [key: string]: unknown } | null;
  }) => Promise<AiCallResponse>;

  /**
   * Retrieve information about a Fin Voice call using the external reference ID.
   */
  collectFinVoiceCallById: (input: {
    /** The external reference ID */
    id: number;
  }) => Promise<AiCallResponse>;

  /**
   * Retrieve information about a Fin Voice call using the external call identifier.
   */
  collectFinVoiceCallByExternalId: (input: {
    /** The external call identifier from the call provider */
    external_id: string;
  }) => Promise<AiCallResponse>;

  /**
   * Retrieve information about a Fin Voice call using the phone number.  Returns the most recent matched call for the given phone number, ordered by creation date. 
   */
  collectFinVoiceCallByPhoneNumber: (input: {
    /** Phone number in E.164 format */
    phone_number: string;
  }) => Promise<unknown>;

  /**
   * Retrieve information about Fin Voice calls associated with a conversation.  Returns all matched calls for the given conversation ID. A conversation may have multiple associated calls. 
   */
  collectFinVoiceCallsByConversationId: (input: {
    /** The Intercom conversation identifier */
    conversation_id: string;
  }) => Promise<(AiCallResponse)[]>;

  /**
   * Export a workflow configuration by its ID. This endpoint returns the complete workflow definition including its steps, targeting rules, and attributes.  This endpoint is designed for EU Data Act compliance, allowing customers to export their workflow configurations. 
   */
  exportWorkflow: (input: {
    /** The unique identifier for the workflow */
    id: string;
    "Intercom-Version"?: IntercomVersion;
  }, options?: { headers?: { "Intercom-Version"?: "1.0" | "1.1" | "1.2" | "1.3" | "1.4" | "2.0" | "2.1" | "2.2" | "2.3" | "2.4" | "2.5" | "2.6" | "2.7" | "2.8" | "2.9" | "2.10" | "2.11" | "2.12" | "2.13" | "2.14" } }) => Promise<WorkflowExport>;
};

export * from "./schemas.js";
