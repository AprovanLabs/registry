import type { AgentConnectionResponse, AgentIconResponse, AgentModelResponse, AgentNestedFilter, AgentObjectResponse, AgentPropertyFilter, AgentTriggerResponse, AgentVersionResponse, ApiColor, BlockObjectRequest, BlockObjectResponse, CommentObjectResponse, ContentPositionSchema, ContentWithExpressionRequest, ContentWithRichTextAndColorRequest, ContentWithRichTextColorAndIconUpdateRequest, ContentWithRichTextRequest, ContentWithTableRowRequest, CreateDatabaseForViewRequest, CustomBlockConfigurationRequest, CustomBlockDefinitionObjectResponse, CustomEmojiResponse, DataSourceObjectResponse, DataSourceViewObjectResponse, DataSourceViewReferenceResponse, DatabaseObjectResponse, DeletedViewQueryResponse, EmptyObject, FileUploadObjectResponse, HeaderContentWithRichTextAndColorRequest, IdRequest, IdResponse, InitialDataSourceRequest, LanguageRequest, MeetingNoteResultResponse, MeetingNotesPropertyFilter, NumberFormat, PageCoverRequest, PageIconRequest, PageMarkdownResponse, PageObjectResponse, PageOrDataSourceListResponse, PagePositionSchema, PagePropertiesRequest, PageWriteNotificationsSchema, ParentOfDataSourceRequest, PartialBlockObjectResponse, PartialCommentObjectResponse, PartialDataSourceObjectResponse, PartialDataSourceViewObjectResponse, PartialDatabaseObjectResponse, PartialPageObjectResponse, PropertyConfigurationRequest, PropertyDescriptionRequest, PropertyItemListResponse, PropertyItemObjectResponse, PublicApiAsyncTaskStatusResultJsonValue, QuickFilterConditionRequest, RequestStatusResponse, RichTextItemRequest, RollupFunction, SelectColor, SessionAgentIdFilter, SessionEventIdFilter, SessionEventNestedFilter, SessionEventSequenceFilter, SessionEventTimestampFilter, SessionEventTypeFilter, SessionIdFilter, SessionNestedFilter, SessionObjectResponse, SessionRequiredActionResponse, SessionStatusFilter, SessionTimestampFilter, StatusPropertyConfigUpdateRequest, TemplateTimezone, UpdateEmbedFileUploadRequest, UpdateMediaContentWithFileAndCaptionRequest, UpdateMediaContentWithFileNameAndCaptionRequest, UpdateMediaContentWithUrlAndCaptionRequest, UserObjectResponse, ViewConfigRequest, ViewFilterRequest, ViewPositionRequest, ViewPropertySortsRequest, ViewQueryResponse, ViewSortRequest, ViewSortsRequest, ViewTypeRequest, WidgetPlacementRequest } from "./schemas.js";

export type NotionClient = {
  /**
   * Retrieve your token's bot user
   */
  getSelf: (input?: {
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  } | { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<UserObjectResponse>;

  /**
   * Retrieve a user
   */
  getUser: (input: {
    /** The ID of the user or bot to retrieve. */
    user_id: IdRequest;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<UserObjectResponse>;

  /**
   * List all users
   */
  getUsers: (input: {
    start_cursor?: string;
    page_size?: number;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<{ type: string; user: EmptyObject; object: string; next_cursor: string | null; has_more: boolean; results: (UserObjectResponse)[] }>;

  /**
   * Create a page
   */
  createPage: (input: {
    parent?: { page_id: IdRequest; type?: string } | { database_id: IdRequest; type?: string } | { data_source_id: IdRequest; type?: string } | { workspace: boolean; type?: string };
    custom_page?: CustomBlockConfigurationRequest;
    properties?: PagePropertiesRequest;
    icon?: PageIconRequest | null;
    cover?: PageCoverRequest | null;
    content?: (BlockObjectRequest)[];
    children?: (BlockObjectRequest)[];
    /** Page content as Markdown, in the syntax set by `markdown_version`: Notion-flavored Markdown (`v2`, recommended) or enhanced markdown (`v1`, deprecated, the default on `2026-03-11` and older). Mutually exclusive with content/children. */
    markdown?: string;
    /** Set to true to receive an async_task response for markdown page creation. Only supported when markdown is provided. */
    allow_async?: boolean;
    /** The Markdown syntax to use. `v2` is [Notion-flavored Markdown](/guides/data-apis/notion-flavored-markdown) and is recommended. `v1` is enhanced markdown. It's deprecated. It's the default on `2026-03-11` and older. On `2026-12-01`, `v2` is the default and `v1` returns a `400` `validation_error`. */
    markdown_version?: "v1" | "v2";
    template?: { type: string } | { type: string; timezone?: TemplateTimezone } | { type: string; template_id: IdRequest; timezone?: TemplateTimezone };
    position?: PagePositionSchema;
    notifications?: PageWriteNotificationsSchema;
    /** Property names or IDs to include in each page's `properties` object. Other properties are left out. Repeat the parameter to pass more than one value, for example `filter_properties=title&filter_properties=Status`. Pages that aren't in a data source always return only `title`. */
    filter_properties?: (string)[];
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<PageObjectResponse | PartialPageObjectResponse>;

  /**
   * Retrieve a page
   */
  retrieveAPage: (input: {
    /** The ID of the page to retrieve. */
    page_id: IdRequest;
    /** Property names or IDs to include in each page's `properties` object. Other properties are left out. Repeat the parameter to pass more than one value, for example `filter_properties=title&filter_properties=Status`. Pages that aren't in a data source always return only `title`. */
    filter_properties?: (string)[];
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<PartialPageObjectResponse | PageObjectResponse>;

  /**
   * Update page
   */
  updatePage: (input: {
    properties?: PagePropertiesRequest;
    custom_page?: CustomBlockConfigurationRequest;
    icon?: PageIconRequest | null;
    cover?: PageCoverRequest | null;
    /** Whether the page should be locked from editing in the Notion app UI. If not provided, the locked state will not be updated. */
    is_locked?: boolean;
    template?: { type: string; timezone?: TemplateTimezone } | { type: string; template_id: IdRequest; timezone?: TemplateTimezone };
    /** Whether to erase all existing content from the page. When used with a template, the template content replaces the existing content. When used without a template, simply clears the page content. */
    erase_content?: boolean;
    notifications?: PageWriteNotificationsSchema;
    in_trash?: boolean;
    is_archived?: boolean;
    page_id: IdRequest;
    /** Property names or IDs to include in each page's `properties` object. Other properties are left out. Repeat the parameter to pass more than one value, for example `filter_properties=title&filter_properties=Status`. Pages that aren't in a data source always return only `title`. */
    filter_properties?: (string)[];
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<PageObjectResponse | PartialPageObjectResponse>;

  /**
   * Move a page
   */
  movePage: (input: {
    /** The new parent of the page. */
    parent: { page_id: IdRequest; type?: string } | { data_source_id: IdRequest; type?: string };
    /** Applies to moves into a data source. `add` (default) adds supported properties with values when you can edit the destination schema. `omit` skips adding properties, as does `add` without schema edit permission. Both modes carry supported values into compatible properties. Relations need a unique match by name and target data source, and both sides must be one-way. Moves don't copy unique IDs or verification values to a different property. */
    missing_properties?: "add" | "omit";
    /** The ID of the page to move. */
    page_id: IdRequest;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<PartialPageObjectResponse | PageObjectResponse>;

  /**
   * Retrieve a page property item
   */
  retrieveAPageProperty: (input: {
    /** The ID of the page containing the property. */
    page_id: IdRequest;
    /** The ID or name of the property to retrieve. */
    property_id: string;
    start_cursor?: string;
    page_size?: number;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<PropertyItemObjectResponse | PropertyItemListResponse>;

  /**
   * Retrieve a page as markdown
   */
  retrievePageMarkdown: (input: {
    /** The ID of the page (or block) to retrieve as markdown. Non-navigable block IDs from truncated responses can be passed here to fetch their subtrees. */
    page_id: IdRequest;
    /** Whether to include meeting note transcripts. Defaults to false. When true, full transcripts are included; when false, a placeholder with the meeting note URL is shown instead. */
    include_transcript?: boolean;
    /** The Markdown syntax to use. `v2` is [Notion-flavored Markdown](/guides/data-apis/notion-flavored-markdown) and is recommended. `v1` is enhanced markdown. It's deprecated. It's the default on `2026-03-11` and older. On `2026-12-01`, `v2` is the default and `v1` returns a `400` `validation_error`. */
    markdown_version?: "v1" | "v2";
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<PageMarkdownResponse>;

  /**
   * Update a page's content as markdown
   */
  updatePageMarkdown: (input: {
    body: { allow_async?: boolean; markdown_version?: "v1" | "v2" } & { type: string; insert_content: { content: string; after?: string; position?: { type: string } | { type: string } | { type: string; anchor: string } | { type: string; anchor: string } } } | { type: string; replace_content_range: { content: string; content_range: string; allow_deleting_content?: boolean } } | { type: string; update_content: { content_updates: ({ old_str: string; new_str: string; replace_all_matches?: boolean })[]; allow_deleting_content?: boolean } } | { type: string; replace_content: { new_str: string; allow_deleting_content?: boolean } };
    /** The ID of the page to update. */
    page_id: IdRequest;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<PageMarkdownResponse>;

  /**
   * Retrieve an async task
   */
  retrieveAsyncTask: (input: {
    /** The ID of the async task to retrieve. */
    task_id: string;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<{ object: string; id: string; status_url: string; created_time: string; operation: { surface: "rest" | "mcp"; name: string }; status: "queued" | "running" | "retrying"; poll_after_seconds: number } | { object: string; id: string; status_url: string; created_time: string; operation: { surface: "rest" | "mcp"; name: string }; status: string; result: { [key: string]: PublicApiAsyncTaskStatusResultJsonValue | undefined } } | { object: string; id: string; status_url: string; created_time: string; operation: { surface: "rest" | "mcp"; name: string }; status: string; error: { object: string; status: number; code: string; message: string; additional_data?: { [key: string]: string | (string)[] | undefined } } | { object: string; status: number; code: string; message: string; additional_data?: { [key: string]: string | (string)[] | undefined } } | { object: string; status: number; code: string; message: string; additional_data?: { [key: string]: string | (string)[] | undefined } } | { object: string; status: number; code: string; message: string; additional_data?: { [key: string]: string | (string)[] | undefined } } | { object: string; status: number; code: string; message: string; additional_data?: { [key: string]: string | (string)[] | undefined } } | { object: string; status: number; code: string; message: string; additional_data?: { [key: string]: string | (string)[] | undefined } } | { object: string; status: number; code: string; message: string; additional_data?: { [key: string]: string | (string)[] | undefined } } | { object: string; status: number; code: string; message: string; additional_data?: { [key: string]: string | (string)[] | undefined } } | { object: string; status: number; code: string; message: string; additional_data?: { [key: string]: string | (string)[] | undefined } } | { object: string; status: number; code: string; message: string; additional_data?: { [key: string]: string | (string)[] | undefined } } | { object: string; status: number; code: string; message: string; additional_data?: { [key: string]: string | (string)[] | undefined } } | { object: string; status: number; code: string; message: string; additional_data?: { [key: string]: string | (string)[] | undefined } } | { object: string; status: number; code: string; message: string; additional_data?: { [key: string]: string | (string)[] | undefined } } | { object: string; status: number; code: string; message: string; additional_data?: { [key: string]: string | (string)[] | undefined } } | { object: string; status: number; code: string; message: string; additional_data?: { [key: string]: string | (string)[] | undefined } } | { object: string; status: number; code: string; message: string; additional_data?: { [key: string]: string | (string)[] | undefined } } | { object: string; status: number; code: string; message: string; additional_data?: { [key: string]: string | (string)[] | undefined } } | { object: string; status: number; code: string; message: string; additional_data?: { [key: string]: string | (string)[] | undefined } } | { object: string; status: number; code: string; message: string; additional_data?: { [key: string]: string | (string)[] | undefined } } | { object: string; status: number; code: string; message: string; additional_data?: { [key: string]: string | (string)[] | undefined } } | { object: string; status: number; code: string; message: string; additional_data?: { [key: string]: string | (string)[] | undefined } } | { object: string; status: number; code: string; message: string; additional_data?: { [key: string]: string | (string)[] | undefined } } | { object: string; status: number; code: string; message: string; additional_data?: { [key: string]: string | (string)[] | undefined } } }>;

  /**
   * Retrieve a block
   */
  retrieveABlock: (input: {
    block_id: IdRequest;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<PartialBlockObjectResponse | BlockObjectResponse>;

  /**
   * Update a block
   */
  updateABlock: (input: {
    body: { embed: UpdateMediaContentWithUrlAndCaptionRequest | UpdateEmbedFileUploadRequest; type?: string; in_trash?: boolean } | { bookmark: UpdateMediaContentWithUrlAndCaptionRequest; type?: string; in_trash?: boolean } | { image: UpdateMediaContentWithFileAndCaptionRequest; type?: string; in_trash?: boolean } | { video: UpdateMediaContentWithFileAndCaptionRequest; type?: string; in_trash?: boolean } | { pdf: UpdateMediaContentWithFileAndCaptionRequest; type?: string; in_trash?: boolean } | { file: UpdateMediaContentWithFileNameAndCaptionRequest; type?: string; in_trash?: boolean } | { audio: UpdateMediaContentWithFileAndCaptionRequest; type?: string; in_trash?: boolean } | { code: { rich_text?: (RichTextItemRequest)[]; language?: LanguageRequest; caption?: (RichTextItemRequest)[] }; type?: string; in_trash?: boolean } | { equation: ContentWithExpressionRequest; type?: string; in_trash?: boolean } | { divider: EmptyObject; type?: string; in_trash?: boolean } | { breadcrumb: EmptyObject; type?: string; in_trash?: boolean } | { tab: EmptyObject; type?: string; in_trash?: boolean } | { table_of_contents: { color?: ApiColor }; type?: string; in_trash?: boolean } | { link_to_page: { page_id: IdRequest; type?: string } | { database_id: IdRequest; type?: string } | { comment_id: IdRequest; type?: string }; type?: string; in_trash?: boolean } | { table_row: ContentWithTableRowRequest; type?: string; in_trash?: boolean } | { custom_block: CustomBlockConfigurationRequest; type?: string; in_trash?: boolean } | { heading_1: HeaderContentWithRichTextAndColorRequest; type?: string; in_trash?: boolean } | { heading_2: HeaderContentWithRichTextAndColorRequest; type?: string; in_trash?: boolean } | { heading_3: HeaderContentWithRichTextAndColorRequest; type?: string; in_trash?: boolean } | { heading_4: HeaderContentWithRichTextAndColorRequest; type?: string; in_trash?: boolean } | { paragraph: ContentWithRichTextColorAndIconUpdateRequest; type?: string; in_trash?: boolean } | { bulleted_list_item: ContentWithRichTextAndColorRequest; type?: string; in_trash?: boolean } | { numbered_list_item: ContentWithRichTextAndColorRequest; type?: string; in_trash?: boolean } | { quote: ContentWithRichTextAndColorRequest; type?: string; in_trash?: boolean } | { to_do: { rich_text?: (RichTextItemRequest)[]; checked?: boolean; color?: ApiColor }; type?: string; in_trash?: boolean } | { toggle: ContentWithRichTextAndColorRequest; type?: string; in_trash?: boolean } | { template: ContentWithRichTextRequest; type?: string; in_trash?: boolean } | { callout: { rich_text?: (RichTextItemRequest)[]; icon?: PageIconRequest; color?: ApiColor }; type?: string; in_trash?: boolean } | { synced_block: { synced_from: { [key: string]: unknown } | null }; type?: string; in_trash?: boolean } | { table: { has_column_header?: boolean; has_row_header?: boolean }; type?: string; in_trash?: boolean } | { column: { width_ratio?: number }; type?: string; in_trash?: boolean } | { in_trash?: boolean };
    block_id: IdRequest;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<PartialBlockObjectResponse | BlockObjectResponse>;

  /**
   * Delete a block
   */
  deleteABlock: (input: {
    block_id: IdRequest;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<PartialBlockObjectResponse | BlockObjectResponse>;

  /**
   * Retrieve block children
   */
  listBlockChildren: (input: {
    block_id: IdRequest;
    start_cursor?: string;
    page_size?: number;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<{ type: string; block: EmptyObject; object: string; next_cursor: string | null; has_more: boolean; results: (PartialBlockObjectResponse | BlockObjectResponse)[] }>;

  /**
   * Append block children
   */
  appendBlockChildren: (input: {
    children: (BlockObjectRequest)[];
    position?: ContentPositionSchema;
    notifications?: PageWriteNotificationsSchema;
    block_id: IdRequest;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<{ type: string; block: EmptyObject; object: string; next_cursor: string | null; has_more: boolean; results: (PartialBlockObjectResponse | BlockObjectResponse)[] }>;

  /**
   * Retrieve a data source
   */
  retrieveADataSource: (input: {
    /** ID of a Notion data source. */
    data_source_id: IdRequest;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<PartialDataSourceObjectResponse | DataSourceObjectResponse>;

  /**
   * Update a data source
   */
  updateADataSource: (input: {
    /** Title of data source as it appears in Notion. */
    title?: (RichTextItemRequest)[];
    /** Data source icon. */
    icon?: PageIconRequest | null;
    /** The property schema of the data source. The keys are property names or IDs, and the values are property configuration objects. Properties set to null will be removed. */
    properties?: { [key: string]: { name?: string; description?: PropertyDescriptionRequest | null } & { type?: string; number: { format?: NumberFormat } } | { type?: string; formula: { expression?: string } } | { type?: string; select: { options?: ({ color?: SelectColor; description?: string | null } & { name: string; id?: string } | { id: string; name?: string })[] } } | { type?: string; multi_select: { options?: ({ color?: SelectColor; description?: string | null } & { name: string; id?: string } | { id: string; name?: string })[] } } | { type?: string; status: StatusPropertyConfigUpdateRequest } | { type?: string; relation: { data_source_id: IdRequest } & { type?: string; single_property: EmptyObject } | { type?: string; dual_property: { synced_property_id?: string; synced_property_name?: string } } } | { type?: string; rollup: { function: RollupFunction } & { relation_property_name: string; rollup_property_name: string } | { relation_property_id: string; rollup_property_name: string } | { relation_property_name: string; rollup_property_id: string } | { relation_property_id: string; rollup_property_id: string } } | { type?: string; unique_id: { prefix?: string | null } } | { type?: string; title: EmptyObject } | { type?: string; rich_text: EmptyObject } | { type?: string; url: EmptyObject } | { type?: string; people: EmptyObject } | { type?: string; files: EmptyObject } | { type?: string; email: EmptyObject } | { type?: string; phone_number: EmptyObject } | { type?: string; date: EmptyObject } | { type?: string; checkbox: EmptyObject } | { type?: string; created_by: EmptyObject } | { type?: string; created_time: EmptyObject } | { type?: string; last_edited_by: EmptyObject } | { type?: string; last_edited_time: EmptyObject } | { type?: string; place: EmptyObject } | { name: string } | null | undefined };
    /** Whether the data source should be moved to or from the trash. If not provided, the trash status will not be updated. */
    in_trash?: boolean;
    /** The parent of the data source, when moving it to a different database. If not provided, the parent will not be updated. */
    parent?: ParentOfDataSourceRequest;
    /** ID of a Notion data source. */
    data_source_id: IdRequest;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<PartialDataSourceObjectResponse | DataSourceObjectResponse>;

  /**
   * Query a data source
   */
  queryDataSource: (input: {
    sorts?: (ViewSortRequest)[];
    filter?: ViewFilterRequest;
    start_cursor?: string;
    page_size?: number;
    /** Select active pages, archived pages, or both. Defaults to active. Takes precedence over is_archived. Trashed pages remain excluded, and permissions still apply. */
    archive_status?: "active" | "archived" | "all";
    /** Legacy archive selector. False selects active pages. True selects archived pages. Ignored when archive_status is provided. */
    is_archived?: boolean;
    /** Optionally filter the results to only include pages or data sources. Regular, non-wiki databases only support page children. The default behavior is no result type filtering, in other words, returning both pages and data sources for wikis. */
    result_type?: "page" | "data_source";
    data_source_id: IdRequest;
    /** Property names or IDs to include in each page's `properties` object. Other properties are left out. Repeat the parameter to pass more than one value, for example `filter_properties=title&filter_properties=Status`. Pages that aren't in a data source always return only `title`. From `2026-12-01`, a request without `filter_properties` returns only each page's title property. */
    filter_properties?: (string)[];
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<PageOrDataSourceListResponse>;

  /**
   * Create a data source
   */
  createDataSource: (input: {
    /** An object specifying the parent of the new data source to be created. */
    parent: ParentOfDataSourceRequest;
    /** Property schema of data source. */
    properties: { [key: string]: PropertyConfigurationRequest | undefined };
    /** Title of data source as it appears in Notion. */
    title?: (RichTextItemRequest)[];
    /** Page icon. */
    icon?: PageIconRequest | null;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<PartialDataSourceObjectResponse | DataSourceObjectResponse>;

  /**
   * List templates in a data source
   */
  listDataSourceTemplates: (input: {
    /** ID of a Notion data source. */
    data_source_id: IdRequest;
    /** Filter templates by name (case-insensitive substring match). */
    name?: string;
    /** If supplied, this endpoint will return a page of results starting after the cursor provided. If not supplied, this endpoint will return the first page of results. */
    start_cursor?: string;
    /** The number of items from the full list desired in the response. Maximum: 100 */
    page_size?: number;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<{ templates: ({ id: IdResponse; name: string; is_default: boolean })[]; has_more: boolean; next_cursor: IdResponse | null }>;

  /**
   * Retrieve a database
   */
  retrieveDatabase: (input: {
    /** ID of a Notion database, a container for one or more data sources. */
    database_id: IdRequest;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<PartialDatabaseObjectResponse | DatabaseObjectResponse>;

  /**
   * Update a database
   */
  updateDatabase: (input: {
    /** The parent page or workspace to move the database to. If not provided, the database will not be moved. */
    parent?: { type: "page_id" | "workspace" } & { type: string; page_id: IdRequest } | { type: string; workspace: boolean };
    /** The updated title of the database, if any. If not provided, the title will not be updated. */
    title?: (RichTextItemRequest)[];
    /** The updated description of the database, if any. If not provided, the description will not be updated. */
    description?: (RichTextItemRequest)[];
    /** Whether the database should be displayed inline in the parent page. If not provided, the inline status will not be updated. */
    is_inline?: boolean;
    /** The updated icon for the database, if any. If not provided, the icon will not be updated. */
    icon?: PageIconRequest;
    /** The updated cover image for the database, if any. If not provided, the cover will not be updated. */
    cover?: PageCoverRequest;
    /** Whether the database should be moved to or from the trash. If not provided, the trash status will not be updated. */
    in_trash?: boolean;
    /** Whether the database should be locked from editing in the Notion app UI. If not provided, the locked state will not be updated. */
    is_locked?: boolean;
    /** Whether to show the data source title above the database's views. Matches the Show data source title toggle in the Notion app. If not provided, the setting will not be updated. */
    show_data_source_title?: boolean;
    /** ID of a Notion database, a container for one or more data sources. */
    database_id: IdRequest;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<PartialDatabaseObjectResponse | DatabaseObjectResponse>;

  /**
   * Create a database
   */
  createDatabase: (input: {
    /** The parent page or workspace where the database will be created. */
    parent: { type: "page_id" | "workspace" } & { type: string; page_id: IdRequest } | { type: string; workspace: boolean };
    /** The title of the database. */
    title?: (RichTextItemRequest)[];
    /** The description of the database. */
    description?: (RichTextItemRequest)[];
    /** Whether the database should be displayed inline in the parent page. Defaults to false. */
    is_inline?: boolean;
    /** Initial data source configuration for the database. */
    initial_data_source?: InitialDataSourceRequest;
    /** Create a typed database with Notion's canonical schema. One of `tasks`, `projects`, or `skills`. Cannot be combined with `initial_data_source`. When `title` is omitted, the database is named after the type. */
    database_type?: "tasks" | "projects" | "skills";
    /** The icon for the database. */
    icon?: PageIconRequest;
    /** The cover image for the database. */
    cover?: PageCoverRequest;
    /** Whether to show the data source title above the database's views. Matches the Show data source title toggle in the Notion app. Defaults to true. Full-page databases with one data source don't show this title. */
    show_data_source_title?: boolean;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<PartialDatabaseObjectResponse | DatabaseObjectResponse>;

  /**
   * Search by title
   */
  search: (input: {
    sort?: { timestamp: "last_edited_time"; direction: "ascending" | "descending" } | { property: "relevance" };
    query?: string;
    start_cursor?: string;
    page_size?: number;
    filter?: { property: "object"; value: "page" | "data_source"; in_trash?: boolean } | { in_trash: boolean };
    /** Property names or IDs to include in each page's `properties` object. Other properties are left out. Repeat the parameter to pass more than one value, for example `filter_properties=title&filter_properties=Status`. Pages that aren't in a data source always return only `title`. From `2026-12-01`, a request without `filter_properties` returns only each page's title property. Search skips names or IDs that don't exist on a page. */
    filter_properties?: (string)[];
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<PageOrDataSourceListResponse>;

  /**
   * List comments
   */
  listComments: (input: {
    /** Identifier for a Notion block or page. */
    block_id: IdRequest;
    /** If supplied, this endpoint will return a page of results starting after the cursor provided. If not supplied, this endpoint will return the first page of results. */
    start_cursor?: string;
    /** The number of items from the full list desired in the response. Maximum: 100 */
    page_size?: number;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<{ object: string; next_cursor: IdResponse | null; has_more: boolean; results: (CommentObjectResponse)[]; type: string; comment: EmptyObject; request_status?: RequestStatusResponse }>;

  /**
   * Create a comment
   */
  createAComment: (input: {
    body: { attachments?: ({ file_upload_id: string; type?: string })[]; display_name?: { type: string } | { type: string } | { type: string; custom: { name: string } }; markdown_version?: "v1" | "v2" } & { parent: { page_id: IdRequest; type?: string } | { block_id: IdRequest; type?: string }; rich_text: (RichTextItemRequest)[] } | { parent: { page_id: IdRequest; type?: string } | { block_id: IdRequest; type?: string }; markdown: string } | { discussion_id: IdRequest; rich_text: (RichTextItemRequest)[] } | { discussion_id: IdRequest; markdown: string };
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<PartialCommentObjectResponse | CommentObjectResponse>;

  /**
   * Retrieve a comment
   */
  retrieveComment: (input: {
    /** The ID of the comment to retrieve. */
    comment_id: IdRequest;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<PartialCommentObjectResponse | CommentObjectResponse>;

  /**
   * Update a comment
   */
  updateAComment: (input: {
    body: { markdown_version?: "v1" | "v2" } & { rich_text: (RichTextItemRequest)[] } | { markdown: string };
    /** The ID of the comment to update. */
    comment_id: IdRequest;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<PartialCommentObjectResponse | CommentObjectResponse>;

  /**
   * Delete a comment
   */
  deleteAComment: (input: {
    /** The ID of the comment to delete. */
    comment_id: IdRequest;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<PartialCommentObjectResponse | CommentObjectResponse>;

  /**
   * List file uploads
   */
  listFileUploads: (input: {
    /** If supplied, the endpoint will return file uploads with the specified status. */
    status?: "pending" | "uploaded" | "expired" | "failed";
    /** If supplied, this endpoint will return a page of results starting after the cursor provided. If not supplied, this endpoint will return the first page of results. */
    start_cursor?: string;
    /** The number of items from the full list desired in the response. Maximum: 100 */
    page_size?: number;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<{ object: string; next_cursor: IdResponse | null; has_more: boolean; results: (FileUploadObjectResponse)[]; type: string; file_upload: EmptyObject; request_status?: RequestStatusResponse }>;

  /**
   * Create a file upload
   */
  createFileUpload: (input: {
    /** How the file is sent. Defaults to single_part. Use multi_part for files larger than 20 MiB or external_url for a temporary public HTTPS URL. */
    mode?: "single_part" | "multi_part" | "external_url";
    /** The filename. Required for multi_part and external_url uploads. Include an extension or provide content_type so one can be inferred. */
    filename?: string;
    /** The MIME type. It must match the uploaded file and any filename extension. */
    content_type?: string;
    /** The number of parts in a multi_part upload. Required only for multi_part uploads. This must match the number of uploaded parts and the final part_number sent. */
    number_of_parts?: number;
    /** A public HTTPS URL to import. Required only for external_url uploads. */
    external_url?: string;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<FileUploadObjectResponse>;

  /**
   * Upload a file
   */
  uploadFile: (input: {
    /** The raw binary file contents to upload. */
    file: { [key: string]: unknown };
    /** When uploading files greater than 20MB in parts, this is the current part number. Must be an integer between 1 and 1,000. */
    part_number?: string;
    /** Identifier for a Notion file upload object. */
    file_upload_id: IdRequest;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<FileUploadObjectResponse>;

  /**
   * Complete a multi-part file upload
   */
  completeFileUpload: (input: {
    /** Identifier for a Notion file upload object. */
    file_upload_id: IdRequest;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<FileUploadObjectResponse>;

  /**
   * Retrieve a file upload
   */
  retrieveFileUpload: (input: {
    /** Identifier for a Notion file upload object. */
    file_upload_id: IdRequest;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<FileUploadObjectResponse>;

  /**
   * List custom emojis
   */
  listCustomEmojis: (input: {
    /** If supplied, this endpoint will return a page of results starting after the cursor provided. If not supplied, this endpoint will return the first page of results. */
    start_cursor?: string;
    /** The number of items from the full list desired in the response. Maximum: 100 */
    page_size?: number;
    /** If supplied, filters custom emojis by exact name match. Useful for resolving a custom emoji name to its ID. */
    name?: string;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<{ object: string; type: string; results: (CustomEmojiResponse)[]; has_more: boolean; next_cursor: IdResponse | null }>;

  /**
   * Get custom block definition
   */
  getCustomBlockDefinition: (input: {
    /** UUID of the custom block definition to retrieve. */
    id: IdRequest;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<CustomBlockDefinitionObjectResponse>;

  /**
   * Update custom block definition
   */
  updateCustomBlockDefinition: (input: {
    /** Resolved data source bindings to set on the definition, replacing any prior bindings. Omit to preserve data source bindings. */
    data_sources?: ({ key: string; data_source_id: IdRequest; property_ids_by_key?: { [key: string]: string | undefined } })[];
    /** Replace page bindings with up to 100 key and page_id entries. Omit to preserve page bindings. */
    pages?: ({ key: string; page_id: IdRequest })[];
    /** Whether the block may render for viewers outside the workspace, on Notion Sites and public pages. Omit to preserve. */
    is_public?: boolean;
    /** UUID of the custom block definition to update. */
    id: IdRequest;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<{ object: string; id: IdResponse } | CustomBlockDefinitionObjectResponse>;

  /**
   * List views
   */
  listViews: (input: {
    /** ID of a Notion database (collection view block) to list views for. At least one of database_id or data_source_id is required. */
    database_id?: IdRequest;
    /** ID of a data source (collection) to list all views for, including linked views across the workspace. At least one of database_id or data_source_id is required. */
    data_source_id?: IdRequest;
    /** If supplied, this endpoint will return a page of results starting after the cursor provided. If not supplied, this endpoint will return the first page of results. */
    start_cursor?: string;
    /** The number of items from the full list desired in the response. Maximum: 100 */
    page_size?: number;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<{ object: string; next_cursor: IdResponse | null; has_more: boolean; results: (DataSourceViewReferenceResponse)[]; type: string; view: EmptyObject; request_status?: RequestStatusResponse }>;

  /**
   * Create a view
   */
  createView: (input: {
    /** The ID of the data source this view should be scoped to. */
    data_source_id: IdRequest;
    /** The name of the view. */
    name: string;
    /** The type of view to create. */
    type: ViewTypeRequest;
    /** The ID of the database to create a view in. Mutually exclusive with view_id and create_database. */
    database_id?: IdRequest;
    /** The ID of a dashboard view to add this view to as a widget. Mutually exclusive with database_id and create_database. */
    view_id?: IdRequest;
    /** Filter to apply to the view. Uses the same format as the data source query filter. Simple property filters appear in the view's filter bar. For example, a status filter can exclude several values with does_not_equal. */
    filter?: ViewFilterRequest;
    /** Property sorts to save on the view. Timestamp sorts are accepted but are not saved. */
    sorts?: ViewSortsRequest;
    /** Quick filters to pin in the view's filter bar. Keys are property names or IDs. Values are filter conditions (same shape as a property filter but without the property field). Each quick filter appears as a clickable pill above the view, independent of the advanced filter. */
    quick_filters?: { [key: string]: QuickFilterConditionRequest | undefined };
    /** Create a new linked database block on a page and add the view to it. Mutually exclusive with database_id and view_id. */
    create_database?: CreateDatabaseForViewRequest;
    /** View presentation configuration. The type field must match the view type. */
    configuration?: ViewConfigRequest;
    /** Where to place the new view in the database's view tab bar. Only applicable when database_id is provided. Defaults to "end" (append). */
    position?: ViewPositionRequest;
    /** Where to place the new widget in a dashboard view. Only applicable when view_id is provided. Defaults to creating a new row at the end. */
    placement?: WidgetPlacementRequest;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<PartialDataSourceViewObjectResponse | DataSourceViewObjectResponse>;

  /**
   * Retrieve a view
   */
  retrieveAView: (input: {
    /** ID of a Notion view. */
    view_id: IdRequest;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<PartialDataSourceViewObjectResponse | DataSourceViewObjectResponse>;

  /**
   * Update a view
   */
  updateAView: (input: {
    /** New name for the view. */
    name?: string;
    /** Filter to apply to the view. Uses the same format as the data source query filter. Pass null to clear the filter. */
    filter?: ViewFilterRequest | null;
    /** Property sorts to apply to the view. Only property-based sorts are supported. Pass null to clear the sorts. */
    sorts?: ViewPropertySortsRequest | null;
    /** Quick filters for the view's filter bar. Keys are property names or IDs. Set a key to a filter condition to add/update that quick filter. Set a key to null to remove it. Pass null for the entire field to clear all quick filters. Unmentioned quick filters are preserved. */
    quick_filters?: { [key: string]: QuickFilterConditionRequest | null | undefined } | null;
    /** View presentation configuration. The type field must match the view type. Individual nullable fields within the configuration can be set to null to clear them. */
    configuration?: ViewConfigRequest;
    /** ID of a Notion view. */
    view_id: IdRequest;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<PartialDataSourceViewObjectResponse | DataSourceViewObjectResponse>;

  /**
   * Delete a view
   */
  deleteView: (input: {
    /** The ID of the view to delete. */
    view_id: IdRequest;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<PartialDataSourceViewObjectResponse>;

  /**
   * Create a view query
   */
  createViewQuery: (input: {
    /** The number of results to return per page. Maximum: 100 */
    page_size?: number;
    /** The ID of the view. */
    view_id: IdRequest;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<ViewQueryResponse>;

  /**
   * Get view query results
   */
  getViewQueryResults: (input: {
    /** The ID of the view. */
    view_id: IdRequest;
    /** The ID of the query. */
    query_id: IdRequest;
    /** If supplied, this endpoint will return a page of results starting after the cursor provided. */
    start_cursor?: string;
    /** The number of results to return per page. Maximum: 100 */
    page_size?: number;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<{ object: string; next_cursor: IdResponse | null; has_more: boolean; results: (PartialPageObjectResponse)[]; type: string; page: EmptyObject; request_status?: RequestStatusResponse }>;

  /**
   * Delete a view query
   */
  deleteViewQuery: (input: {
    /** The ID of the view. */
    view_id: IdRequest;
    /** The ID of the query. */
    query_id: IdRequest;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<DeletedViewQueryResponse>;

  /**
   * Create a meeting note
   */
  createMeetingNote: (input: {
    body: { title?: string; language?: "auto" | "en" | "zh-CN" | "zh-TW" | "es" | "fr" | "de" | "ja" | "ko" | "pt" | "ru" | "th" | "vi" | "id" | "da" | "fi" | "no" | "nl" | "it" | "sv" | "ar" | "he" | "pl"; options?: { kickoff_summary?: boolean } } & { source: { type: string; file_upload_id: IdRequest }; parent: { type: string; page_id: IdRequest } } | { source: { type: string; block_id: IdRequest }; parent?: unknown };
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<{ object: string; id: IdResponse } | MeetingNoteResultResponse>;

  /**
   * Query meeting notes
   */
  queryMeetingNotes: (input: {
    /** Optional filter for querying meeting notes. Supports combinator (and/or) and property filters on title, attendees, created_time, created_by, last_edited_time, last_edited_by. */
    filter?: { operator: "and" | "or"; filters?: (MeetingNotesPropertyFilter | { operator: "and" | "or"; filters: (MeetingNotesPropertyFilter)[] })[] };
    /** Optional sort order for the results. Each entry specifies a property name and direction. */
    sort?: ({ property: "title" | "attendees" | "created_time" | "created_by" | "last_edited_time" | "last_edited_by"; direction: "ascending" | "descending" })[];
    /** Maximum number of results to return. Defaults to 50. */
    limit?: number;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<{ results: (MeetingNoteResultResponse)[]; has_more: boolean }>;

  /**
   * Create a full-page meeting note
   */
  createMeetingNotePage: (input: {
    /** Page or data source to create the meeting note in. Defaults to the user's meeting notes database, which is created if they don't have one. Not accepted with calendar_event. */
    parent?: { type: string; page_id: IdRequest } | { type: string; data_source_id: IdRequest };
    /** Title for the meeting note. Not accepted with calendar_event. */
    title?: string;
    /** Content for the meeting note's Notes tab, as Markdown. Not accepted with calendar_event. */
    markdown?: string;
    /** Calendar event to get or create the meeting note for. The meeting note is filed and titled like the event's other meeting notes. Add content to it afterwards. */
    calendar_event?: { calendar: { account_id: string; calendar_id: string }; event_id: string };
    /** The Markdown syntax to use. `v2` is [Notion-flavored Markdown](/guides/data-apis/notion-flavored-markdown) and is recommended. `v1` is enhanced markdown. It's deprecated. It's the default on `2026-03-11` and older. On `2026-12-01`, `v2` is the default and `v1` returns a `400` `validation_error`. */
    markdown_version?: "v1" | "v2";
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<{ object: string; meeting_note: MeetingNoteResultResponse; created: boolean }>;

  /**
   * Link a full-page meeting note to a calendar event
   */
  updateMeetingNotePage: (input: {
    /** Calendar event to link the meeting note to. Replaces any event it is already linked to. */
    calendar_event: { calendar: { account_id: string; calendar_id: string }; event_id: string };
    /** Link even when other meeting notes are linked to the same event. Defaults to false, which returns a 409 listing them instead. */
    allow_other_meeting_notes?: boolean;
    /** ID of the full-page meeting note. */
    meeting_note_id: IdRequest;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<{ object: string; meeting_note: MeetingNoteResultResponse; other_meeting_note_ids: (IdResponse)[] }>;

  /**
   * Query agents
   */
  queryAgents: (input: {
    /** Search agent names and descriptions using a case-insensitive substring match. */
    query?: string;
    /** Filter agents by public properties, optionally combined with and/or. */
    filter?: AgentPropertyFilter | { and: (AgentPropertyFilter | AgentNestedFilter)[] } | { or: (AgentPropertyFilter | AgentNestedFilter)[] };
    /** Ordered sort precedence. Defaults to created_time descending. */
    sorts?: ({ property: "created_time" | "last_run_at"; direction: "ascending" | "descending" })[];
    /** Opaque continuation cursor from the previous page. */
    start_cursor?: string;
    /** Number of agents to return. Maximum: 100. */
    page_size?: number;
    /** Whether to include inline instructions for each agent. Defaults to false. */
    verbose?: boolean;
    /** Whether to include soft-deleted agents. Defaults to false. */
    include_deleted?: boolean;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<{ object: string; type: string; results: ({ object: string; id: IdResponse; agent_type: "custom_agent" | "autofill_custom_agent"; name: string; description: string | null; instructions_page_id: IdResponse | null; icon: AgentIconResponse | null; model: AgentModelResponse; connections: (AgentConnectionResponse)[]; status: "active" | "disabled" | "deleted"; pause_reason: "run_limit" | "credit_limit" | "runaway_credit_usage" | "workspace_credit_limit" | "owner_allowance_limit" | "failure_limit" | "mark_session_failed_autopause" | "disabled_from_workspace_settings" | "disabled_from_workspace_settings_but_resumable" | "disabled_from_api" | "disabled_from_agent_settings" | "disabled_due_to_no_members_with_access" | "disabled_due_to_lack_of_editors" | "disabled_by_notion" | "internal_error" | "needs_user_review" | "tool_unavailable" | null; created_by: { type: "user" | "bot"; id: IdResponse } | null; agent_version: AgentVersionResponse | null; created_time: string; last_edited_time: string; last_run_at: string | string | null; credit_limit: number | string | null; triggers: (AgentTriggerResponse)[]; instructions?: string | null } | { object: string; id: string; agent_type: string; name: string; description: null; instructions_page_id: null; icon: AgentIconResponse; model: AgentModelResponse; connections: (AgentConnectionResponse)[]; status: string; pause_reason: null; created_by: null; agent_version: null; created_time: null; last_edited_time: null; last_run_at: null; credit_limit: null; triggers: (AgentTriggerResponse)[] })[]; has_more: boolean; next_cursor: string | null }>;

  /**
   * Get agent
   */
  getAgent: (input: {
    /** The agent ID (a UUID), or `notion_ai` for the personal agent. Endpoint-specific restrictions still apply. */
    agent_id: IdRequest | string;
    /** Whether to include the agent's inline instructions. Defaults to false. */
    verbose?: boolean;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<AgentObjectResponse>;

  /**
   * Update agent
   */
  updateAgent: (input: {
    /** Enable or disable the agent. Re-enabling works only for an agent an editor disabled, through the API or in agent settings. */
    status?: "active" | "disabled";
    /** The agent's display name. */
    name?: string;
    /** The custom agent's short description. Use an empty string to clear it. */
    description?: string;
    /** Whether the personal-access-token owner has this agent in their favorites. */
    is_favorited?: boolean;
    /** The model selection. Use auto to let Notion choose, or pinned with an available public model ID. */
    model?: { mode: string } | { mode: string; id: string };
    /** The agent ID (a UUID), or `notion_ai` for the personal agent. Endpoint-specific restrictions still apply. */
    agent_id: IdRequest | string;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<AgentObjectResponse>;

  /**
   * Delete agent
   */
  deleteAgent: (input: {
    /** The agent ID (a UUID), or `notion_ai` for the personal agent. The personal agent cannot be deleted. */
    agent_id: IdRequest | string;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<{ agent_id: IdResponse; status: string; deleted_at: string }>;

  /**
   * Get agent insights
   */
  getAgentInsights: (input: {
    /** The agent ID (a UUID), or `notion_ai` for the personal agent. Endpoint-specific restrictions still apply. */
    agent_id: IdRequest | string;
    /** Start of the insights window, as an epoch timestamp in seconds. Must be supplied together with `end_time`; if either is omitted the window defaults to the current billing period. */
    start_time?: number;
    /** End of the insights window, as an epoch timestamp in seconds. Must be supplied together with `start_time`; if either is omitted the window defaults to the current billing period. */
    end_time?: number;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<{ object: string; id: IdResponse | string; name: string; agent_type: "notion_ai" | "custom_agent" | "autofill_custom_agent"; status: "active" | "disabled" | "deleted"; pause_reason: "run_limit" | "credit_limit" | "runaway_credit_usage" | "workspace_credit_limit" | "owner_allowance_limit" | "failure_limit" | "mark_session_failed_autopause" | "disabled_from_workspace_settings" | "disabled_from_workspace_settings_but_resumable" | "disabled_from_api" | "disabled_from_agent_settings" | "disabled_due_to_no_members_with_access" | "disabled_due_to_lack_of_editors" | "disabled_by_notion" | "internal_error" | "needs_user_review" | "tool_unavailable" | null; created_by: { id: string; type: "user" | "bot" } | null; total_credits_used: number; credit_limit: number | string | null; runs_completed: number }>;

  /**
   * Update agent credit limit
   */
  updateAgentCreditLimit: (input: {
    /** The per-agent credit limit as a non-negative integer, or null to clear the limit. */
    credit_limit: number | null;
    /** The ID of the custom agent (a UUID). The personal agent (Notion AI) is not supported by this endpoint. */
    agent_id: IdRequest | string;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<{ agent_id: IdResponse; credit_limit: number | null; last_edited_time: string }>;

  /**
   * Apply many agent operations
   */
  agentBatch: (input: {
    /** The operations to apply, at least one and at most 100. Operations are applied in the order given, and the batch is not atomic: each operation succeeds or fails on its own, and per-operation outcomes are reported in the async task's result. */
    operations: ({ action: string; agent_id: IdRequest | string; fields: { status: "active" | "disabled" } } | { action: string; agent_id: IdRequest | string; fields: { credit_limit: number | null } } | { action: string; agent_id: IdRequest | string })[];
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<{ object: string; id: string; status_url: string; created_time: string; operation: { surface: "rest" | "mcp"; name: string }; status: "queued" | "running" | "retrying"; poll_after_seconds: number }>;

  /**
   * List skills plugins
   */
  listSkillsPlugins: (input: {
    /** The number of items to return. Maximum: 100. */
    page_size?: number;
    /** An opaque cursor returned by the previous page of results. */
    start_cursor?: string;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<{ object: string; results: ({ id: string; name: string; description: string; version_id: string })[]; next_cursor: string | null; has_more: boolean; type: string }>;

  /**
   * Get a plugin directory
   */
  getPluginDirectory: (input: {
    id: string;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<{ id: string; version_id: string; url: string }>;

  /**
   * Get a skill directory
   */
  getSkillDirectory: (input: {
    /** Identifier for a Notion skill page. */
    id: IdRequest;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<{ id: string; version_id: string; url: string }>;

  /**
   * Update a session
   */
  updateSession: (input: {
    /** Exactly one mode: append a message, answer pending actions, or replay from an event. */
    body: { message: string; agent_id?: IdRequest | string; session_id?: IdRequest; attachments?: ({ file_upload: { id: string }; type?: string; name?: string })[]; metadata?: { [key: string]: string | undefined }; prompt_context?: string } | { session_id: IdRequest; actions: ({ action_id: IdRequest; option_id: "approve" | "reject" })[]; metadata?: { [key: string]: string | undefined } } | { session_id: IdRequest; continue_from: string };
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<SessionObjectResponse>;

  /**
   * Retrieve a session
   */
  retrieveSession: (input: {
    /** The ID of the session to retrieve. */
    session_id: IdRequest;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<{ object: string; id: string; agent_id: string; title: string; status: "queued" | "in_progress" | "requires_action" | "completed" | "failed" | "canceled" | "terminated"; created_at: string; updated_at: string; created_by: { id: string; type: "user" | "bot" }; agent_version: { id: string; number: number; published_at: string } | null; models: { type: string } | { type: string; ids: (string | null)[] }; required_actions?: (SessionRequiredActionResponse)[]; error?: { code: string; message: string; retryable: boolean }; trigger_type?: string; type_labels?: (string)[] | null; chat_user_emails?: (string)[] | null; tool_types?: (string)[] | null; tool_call_count?: number | null; credits_used?: number | null; runs_completed?: number | null; message_count?: number | null }>;

  /**
   * Query sessions
   */
  querySessions: (input: {
    /** A case-insensitive substring search over session titles. */
    query?: string;
    /** A session property filter, or an and/or compound filter nested up to two levels deep. */
    filter?: SessionIdFilter | SessionAgentIdFilter | SessionStatusFilter | SessionTimestampFilter | { and: (SessionNestedFilter)[] } | { or: (SessionNestedFilter)[] };
    /** Ordered sort precedence. Defaults to updated_at descending. */
    sorts?: ({ property: "created_at" | "updated_at"; direction: "ascending" | "descending" })[];
    /** The continuation cursor returned by the previous page. */
    start_cursor?: string;
    /** The number of sessions to return. Maximum: 100. */
    page_size?: number;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<{ object: string; type: string; session: { [key: string]: unknown }; results: ({ object: string; id: string; agent_id: string; title: string; status: "queued" | "in_progress" | "requires_action" | "completed" | "failed" | "canceled" | "terminated"; created_by: { id: string; type: "user" | "bot" }; agent_version: { id: string; number: number; published_at: string } | null; models: { type: string } | { type: string; ids: (string | null)[] }; created_at: string; updated_at: string; required_actions?: ({ action_id: string; title: string; options: ({ id: "approve" | "reject"; label: string })[] })[]; error?: { code: string; message: string; retryable: boolean }; trigger_type?: string; type_labels?: (string)[] | null; chat_user_emails?: (string)[] | null; tool_types?: (string)[] | null; tool_call_count?: number | null; credits_used?: number | null; runs_completed?: number | null; message_count?: number | null })[]; has_more: boolean; next_cursor: string | null }>;

  /**
   * Query session events
   */
  querySessionEvents: (input: {
    /** A session event property filter, or an and/or compound filter nested up to three levels deep. */
    filter?: SessionEventIdFilter | SessionEventTypeFilter | SessionEventSequenceFilter | SessionEventTimestampFilter | { and: (SessionEventNestedFilter)[] } | { or: (SessionEventNestedFilter)[] };
    /** Ordered sort precedence. Defaults to sequence ascending. */
    sorts?: ({ property: "sequence" | "created_at"; direction: "ascending" | "descending" })[];
    /** The continuation cursor returned by the previous page. */
    start_cursor?: string;
    /** The number of events to return. Maximum: 100. */
    page_size?: number;
    /** The ID of the session whose events should be queried. */
    session_id: IdRequest;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<{ object: string; type: string; session_event: { [key: string]: unknown }; results: ({ object: string; id: string; session_id: string; sequence: number; created_at: string; type: string; content: ({ type: string; text: string } | { type: string; name: string; content_type: string; url: string; expiry_time?: string })[]; created_by: { id: string; type: "user" | "bot" } | null; metadata: { [key: string]: string | undefined } | null } | { object: string; id: string; session_id: string; sequence: number; created_at: string; type: string; content: ({ type: string; text: string } | { type: string; name: string; content_type: string; url: string; expiry_time?: string })[]; created_by: { id: string; type: "user" | "bot" } | null; metadata: { model: string } | null } | { object: string; id: string; session_id: string; sequence: number; created_at: string; type: string; content: ({ type: string; text: string })[] } | { object: string; id: string; session_id: string; sequence: number; created_at: string; type: string; tool_name: string } | { object: string; id: string; session_id: string; sequence: number; created_at: string; type: string; tool_use_id: string; tool_name: string; is_error: boolean } | { object: string; id: string; session_id: string; sequence: number; created_at: string; type: string; status: "requires_action" | "completed" | "failed" | "canceled" | "terminated"; required_actions?: ({ action_id: string; title: string; options: ({ id: "approve" | "reject"; label: string })[] })[]; error?: { code: string; message: string; retryable: boolean } })[]; has_more: boolean; next_cursor: string | null }>;

  /**
   * Cancel a session
   */
  cancelSession: (input: {
    /** A session event identifying the turn to cancel. If omitted, cancels the current nonterminal turn. */
    event_id?: string;
    /** The ID of the session to cancel. */
    session_id: IdRequest;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<SessionObjectResponse>;

  /**
   * Upload a skill
   */
  uploadSkill: (input: {
    /** The skill directory as a gzip-compressed tar archive (maximum 20 MiB). */
    file: { [key: string]: unknown };
    /** Target page in a Skills database. Create a new page first to import a new skill. */
    id: IdRequest;
    /** The [API version](/reference/versioning) to use for this request. The latest version is `2026-12-01`. */
    "Notion-Version"?: "2026-03-11" | "2026-12-01";
  }, options?: { headers: { "Notion-Version": "2026-03-11" | "2026-12-01" } }) => Promise<{ status: string; page_id: string; version_id: string }>;
};

export * from "./schemas.js";
