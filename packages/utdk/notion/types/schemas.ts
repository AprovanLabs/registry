export type AgentConnectionResponse = { type: string; name: string; account: null; permissions: ({ target: { type: string; id: string } | { type: string; data_source_id: string; property_id: string } | { type: string; id: string } | { type: string } | { type: string } | { type: string; allowed_domains: (string)[] | null } | { type: string }; scopes: (string)[] })[] } | { type: string; name: string; account: { type: string; team_id: string } | string | null; permissions: ({ target: { type: string; id: string } | { type: string } | { type: string }; scopes: (string)[] })[] } | { type: string; name: string; account: { type: string; id: string } | string | null; permissions: ({ target: { type: string; id: string } | { type: string }; scopes: (string)[] })[] } | { type: string; name: string; account: { type: string; server_host: string } | string | null; enabled_tools: ({ name: string; title: string | null })[] | string | null; run_tools_automatically: { read: boolean; write: boolean } } | { type: string; name: string; account: { type: string; server_host: string } | string | null; enabled_tools: ({ name: string; title: string | null })[] | string | null; run_tools_automatically: { read: boolean; write: boolean } } | { type: "asana" | "box" | "calendar" | "computer" | "confluence" | "cursor" | "feedback" | "files" | "fs" | "github" | "gmail" | "google_calendar" | "google_drive" | "google_drive_oauth" | "gtm" | "helpdocs" | "images" | "jira" | "linear" | "mail" | "marketplace" | "memory" | "microsoft_teams" | "microsoft_teams_oauth" | "outlook" | "salesforce" | "search" | "security" | "sharepoint" | "sharepoint_oauth" | "shopify" | "skills" | "system" | "test" | "web" | "webhooks" | "worker" | "workers"; name: string; account: string | null; permissions: ({ target: { type: string; id: string }; scopes: (string)[] })[] };

export type AgentIconResponse = PageIconResponse | { type: string; custom_agent_avatar: { static_url: string; animated_url: string } };

export type AgentIdParentForBlockBasedObjectResponse = {
  /** The parent type. */
  type: string;
  /** The ID of the parent agent. */
  agent_id: IdResponse;
};

export type AgentModelResponse = { mode: string } | { mode: string; id: string | null };

export type AgentNestedFilter = { and: (AgentPropertyFilter)[] } | { or: (AgentPropertyFilter)[] };

export type AgentObjectResponse = {
  /** Always `agent` */
  object: string;
  id: IdResponse | string;
  /** What kind of agent this is: "notion_ai" is the personal agent; "custom_agent" is a standalone agent you chat with; "autofill_custom_agent" fills a database property; "external" runs through an external provider. */
  agent_type: "notion_ai" | "custom_agent" | "autofill_custom_agent" | "external";
  name: string;
  description: string | null;
  instructions_page_id: IdResponse | null;
  icon: AgentIconResponse | null;
  /** The model the agent runs on: auto (Notion selects) or a pinned model. */
  model: AgentModelResponse;
  /** Integrations the agent is connected to (Notion, Slack, Discord, MCP servers, and other connectors), each with an account and per-target permissions. */
  connections: (AgentConnectionResponse)[];
  /** "active" when the agent can run; "disabled" when it is paused (see pause_reason); "deleted" when it has been removed. */
  status: "active" | "disabled" | "deleted";
  /** Why the agent is paused when status is "disabled" (e.g. "credit_limit", "disabled_from_workspace_settings"); null when active. */
  pause_reason: "run_limit" | "credit_limit" | "runaway_credit_usage" | "workspace_credit_limit" | "owner_allowance_limit" | "failure_limit" | "mark_session_failed_autopause" | "disabled_from_workspace_settings" | "disabled_from_workspace_settings_but_resumable" | "disabled_from_api" | "disabled_from_agent_settings" | "disabled_due_to_no_members_with_access" | "disabled_due_to_lack_of_editors" | "disabled_by_notion" | "internal_error" | "needs_user_review" | "tool_unavailable" | null;
  created_by: { object: string; type: string; id: IdResponse } | null;
  version: AgentVersionResponse | null;
  agent_version: AgentVersionResponse | null;
  /** Whether the draft has edits not yet in the published version, or "hidden" when the caller lacks edit access to the agent. */
  has_unpublished_changes: boolean | string;
  /** ISO 8601 timestamp of the agent's most recent run, null if it has never run, or "hidden" when the caller lacks edit access to the agent. */
  last_run_time: string | string | null;
  /** ISO 8601 timestamp of the agent's most recent run, null if it has never run, or "hidden" when the caller lacks edit access to the agent. */
  last_run_at: string | string | null;
  /** The per-agent credit limit that applies to this agent, null when uncapped, or "hidden" when the caller lacks full access to the agent. This is the effective limit computed at runtime, folding in both the agent's own limit and any workspace-admin default. */
  credit_limit: number | string | null;
  /** The agent's configured triggers, each with a machine type, an enabled flag, and (for recurrence triggers) a structured schedule. */
  triggers: (AgentTriggerResponse)[];
  /** Whether this agent is in the caller's personal favorites, or null when the caller has no personal favorites scope. */
  is_favorited: boolean | null;
  /** Date and time when this agent was created. */
  created_time?: string;
  /** Date and time when this agent was last edited. */
  last_edited_time?: string;
  /** The agent's inline instructions when verbose=true, or null when its instructions are stored on a page. */
  instructions?: string | null;
};

export type AgentPropertyFilter = { property: string; id: { equals: string } } | { property: string; string: { equals: "notion_ai" | "custom_agent" | "autofill_custom_agent" } } | { property: string; people: { contains: string } } | { property: string; date: { after?: string; before?: string } } | { property: string; checkbox: { equals: boolean } } | { property: string; mcp_server: { contains: string } } | { property: string; status: { in: ("active" | "disabled" | "deleted")[] } } | { property: string; select: { equals: "auto" | "pinned" } } | { property: string; number: { equals: number } } | { property: string; date: { after?: string; before?: string } };

export type AgentTriggerResponse = {
  /** Machine trigger type (e.g. "notion.agent.mentioned", "recurrence", "slack.reaction.added"). */
  type: string;
  /** Whether this trigger is currently enabled. */
  enabled: boolean;
  /** Structured recurrence cadence. Present only for recurrence triggers. */
  schedule?: { frequency: string; interval: number; weekdays?: (string)[]; monthdays?: (number)[]; week_numbers?: (number)[]; hour?: number; minute?: number; timezone?: string; start_date?: string; end?: { type: string; end_at: string } | { type: string; occurrences: number } };
  /** Remaining per-type trigger configuration (e.g. watched channel ids, reaction config), keys in snake_case. Present only when the trigger carries such state. */
  config?: { [key: string]: unknown };
};

export type AgentVersionResponse = {
  /** The ID of the published artifact. */
  id: IdResponse;
  /** The version number. */
  number: number;
  /** The ISO 8601 timestamp when this version was published. */
  published_at: string;
};

export type AnnotationRequest = {
  /** Whether the text is formatted as bold. */
  bold?: boolean;
  /** Whether the text is formatted as italic. */
  italic?: boolean;
  /** Whether the text is formatted with a strikethrough. */
  strikethrough?: boolean;
  /** Whether the text is formatted with an underline. */
  underline?: boolean;
  /** Whether the text is formatted as code. */
  code?: boolean;
  /** The color of the text. */
  color?: ApiColor;
};

export type AnnotationResponse = {
  bold: boolean;
  italic: boolean;
  strikethrough: boolean;
  underline: boolean;
  code: boolean;
  color: ApiColor;
};

/** One of: `default`, `gray`, `brown`, `orange`, `yellow`, `green`, `blue`, `purple`, `pink`, `red`, `default_background`, `gray_background`, `brown_background`, `orange_background`, `yellow_background`, `green_background`, `blue_background`, `purple_background`, `pink_background`, `red_background` */
export type ApiColor = "default" | "gray" | "brown" | "orange" | "yellow" | "green" | "blue" | "purple" | "pink" | "red" | "default_background" | "gray_background" | "brown_background" | "orange_background" | "yellow_background" | "green_background" | "blue_background" | "purple_background" | "pink_background" | "red_background";

export type ApiTranscriptionStatus = "transcription_not_started" | "transcription_paused" | "transcription_in_progress" | "transcription_failed" | "summary_in_progress" | "notes_ready";

export type ArrayBasedPropertyValueResponse = TitleArrayBasedPropertyValueResponse | RichTextArrayBasedPropertyValueResponse | PeopleArrayBasedPropertyValueResponse | RelationArrayBasedPropertyValueResponse;

export type ArrayPartialRollupValueResponse = {
  /** Always `array` */
  type: string;
  array: (SimpleOrArrayPropertyValueResponse)[];
};

export type AsyncTaskMcpOperationName = "create_pages" | "update_page";

export type AsyncTaskRestOperationName = "POST /v1/pages" | "PATCH /v1/pages/:page_id/markdown";

export type AudioBlockObjectResponse = {
  type: string;
  audio: MediaContentWithFileAndCaptionResponse;
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type BlockIdCommentParentResponse = {
  /** Always `block_id` */
  type: string;
  block_id: IdResponse;
};

export type BlockIdParentForBlockBasedObjectResponse = {
  /** The parent type. */
  type: string;
  /** The ID of the parent block. */
  block_id: IdResponse;
};

export type BlockObjectRequest = { embed: MediaContentWithUrlAndCaptionRequest | EmbedFileUploadRequest; type?: string; object?: string } | { bookmark: MediaContentWithUrlAndCaptionRequest; type?: string; object?: string } | { image: MediaContentWithFileAndCaptionRequest; type?: string; object?: string } | { video: MediaContentWithFileAndCaptionRequest; type?: string; object?: string } | { pdf: MediaContentWithFileAndCaptionRequest; type?: string; object?: string } | { file: MediaContentWithFileNameAndCaptionRequest; type?: string; object?: string } | { audio: MediaContentWithFileAndCaptionRequest; type?: string; object?: string } | { code: { rich_text: (RichTextItemRequest)[]; language: LanguageRequest; caption?: (RichTextItemRequest)[] }; type?: string; object?: string } | { equation: ContentWithExpressionRequest; type?: string; object?: string } | { divider: EmptyObject; type?: string; object?: string } | { breadcrumb: EmptyObject; type?: string; object?: string } | { tab: TabRequestWithNestedTabItemChildren; type?: string; object?: string } | { table_of_contents: { color?: ApiColor }; type?: string; object?: string } | { link_to_page: { page_id: IdRequest; type?: string } | { database_id: IdRequest; type?: string } | { comment_id: IdRequest; type?: string }; type?: string; object?: string } | { table_row: ContentWithTableRowRequest; type?: string; object?: string } | { custom_block: CustomBlockConfigurationRequest; type?: string; object?: string } | { table: TableRequestWithTableRowChildren; type?: string; object?: string } | { column_list: ColumnListRequest; type?: string; object?: string } | { column: ColumnWithChildrenRequest; type?: string; object?: string } | { heading_1: { rich_text: (RichTextItemRequest)[]; color?: ApiColor; is_toggleable?: boolean; children?: (BlockObjectWithSingleLevelOfChildrenRequest)[] }; type?: string; object?: string } | { heading_2: { rich_text: (RichTextItemRequest)[]; color?: ApiColor; is_toggleable?: boolean; children?: (BlockObjectWithSingleLevelOfChildrenRequest)[] }; type?: string; object?: string } | { heading_3: { rich_text: (RichTextItemRequest)[]; color?: ApiColor; is_toggleable?: boolean; children?: (BlockObjectWithSingleLevelOfChildrenRequest)[] }; type?: string; object?: string } | { heading_4: { rich_text: (RichTextItemRequest)[]; color?: ApiColor; is_toggleable?: boolean; children?: (BlockObjectWithSingleLevelOfChildrenRequest)[] }; type?: string; object?: string } | { paragraph: { rich_text: (RichTextItemRequest)[]; color?: ApiColor; icon?: PageIconRequest; children?: (BlockObjectWithSingleLevelOfChildrenRequest)[] }; type?: string; object?: string } | { bulleted_list_item: { rich_text: (RichTextItemRequest)[]; color?: ApiColor; children?: (BlockObjectWithSingleLevelOfChildrenRequest)[] }; type?: string; object?: string } | { numbered_list_item: { rich_text: (RichTextItemRequest)[]; color?: ApiColor; children?: (BlockObjectWithSingleLevelOfChildrenRequest)[] }; type?: string; object?: string } | { quote: { rich_text: (RichTextItemRequest)[]; color?: ApiColor; children?: (BlockObjectWithSingleLevelOfChildrenRequest)[] }; type?: string; object?: string } | { to_do: { rich_text: (RichTextItemRequest)[]; color?: ApiColor; children?: (BlockObjectWithSingleLevelOfChildrenRequest)[]; checked?: boolean }; type?: string; object?: string } | { toggle: { rich_text: (RichTextItemRequest)[]; color?: ApiColor; children?: (BlockObjectWithSingleLevelOfChildrenRequest)[] }; type?: string; object?: string } | { template: { rich_text: (RichTextItemRequest)[]; children?: (BlockObjectWithSingleLevelOfChildrenRequest)[] }; type?: string; object?: string } | { callout: { rich_text: (RichTextItemRequest)[]; color?: ApiColor; children?: (BlockObjectWithSingleLevelOfChildrenRequest)[]; icon?: PageIconRequest }; type?: string; object?: string } | { synced_block: { synced_from: { [key: string]: unknown } | null; children?: (BlockObjectWithSingleLevelOfChildrenRequest)[] }; type?: string; object?: string };

export type BlockObjectRequestWithoutChildren = { embed: MediaContentWithUrlAndCaptionRequest | EmbedFileUploadRequest; type?: string; object?: string } | { bookmark: MediaContentWithUrlAndCaptionRequest; type?: string; object?: string } | { image: MediaContentWithFileAndCaptionRequest; type?: string; object?: string } | { video: MediaContentWithFileAndCaptionRequest; type?: string; object?: string } | { pdf: MediaContentWithFileAndCaptionRequest; type?: string; object?: string } | { file: MediaContentWithFileNameAndCaptionRequest; type?: string; object?: string } | { audio: MediaContentWithFileAndCaptionRequest; type?: string; object?: string } | { code: { rich_text: (RichTextItemRequest)[]; language: LanguageRequest; caption?: (RichTextItemRequest)[] }; type?: string; object?: string } | { equation: ContentWithExpressionRequest; type?: string; object?: string } | { divider: EmptyObject; type?: string; object?: string } | { breadcrumb: EmptyObject; type?: string; object?: string } | { tab: EmptyObject; type?: string; object?: string } | { table_of_contents: { color?: ApiColor }; type?: string; object?: string } | { link_to_page: { page_id: IdRequest; type?: string } | { database_id: IdRequest; type?: string } | { comment_id: IdRequest; type?: string }; type?: string; object?: string } | { table_row: ContentWithTableRowRequest; type?: string; object?: string } | { custom_block: CustomBlockConfigurationRequest; type?: string; object?: string } | { heading_1: HeaderContentWithRichTextAndColorRequest; type?: string; object?: string } | { heading_2: HeaderContentWithRichTextAndColorRequest; type?: string; object?: string } | { heading_3: HeaderContentWithRichTextAndColorRequest; type?: string; object?: string } | { heading_4: HeaderContentWithRichTextAndColorRequest; type?: string; object?: string } | { paragraph: ContentWithRichTextColorAndIconRequest; type?: string; object?: string } | { bulleted_list_item: ContentWithRichTextAndColorRequest; type?: string; object?: string } | { numbered_list_item: ContentWithRichTextAndColorRequest; type?: string; object?: string } | { quote: ContentWithRichTextAndColorRequest; type?: string; object?: string } | { to_do: { rich_text: (RichTextItemRequest)[]; checked?: boolean; color?: ApiColor }; type?: string; object?: string } | { toggle: ContentWithRichTextAndColorRequest; type?: string; object?: string } | { template: ContentWithRichTextRequest; type?: string; object?: string } | { callout: { rich_text: (RichTextItemRequest)[]; icon?: PageIconRequest; color?: ApiColor }; type?: string; object?: string } | { synced_block: { synced_from: { [key: string]: unknown } | null }; type?: string; object?: string };

export type BlockObjectResponse = ParagraphBlockObjectResponse | Heading1BlockObjectResponse | Heading2BlockObjectResponse | Heading3BlockObjectResponse | Heading4BlockObjectResponse | BulletedListItemBlockObjectResponse | NumberedListItemBlockObjectResponse | QuoteBlockObjectResponse | ToDoBlockObjectResponse | ToggleBlockObjectResponse | TemplateBlockObjectResponse | SyncedBlockBlockObjectResponse | ChildPageBlockObjectResponse | ChildDatabaseBlockObjectResponse | EquationBlockObjectResponse | CodeBlockObjectResponse | CalloutBlockObjectResponse | DividerBlockObjectResponse | BreadcrumbBlockObjectResponse | TableOfContentsBlockObjectResponse | TabBlockObjectResponse | ColumnListBlockObjectResponse | ColumnBlockObjectResponse | LinkToPageBlockObjectResponse | TableBlockObjectResponse | TableRowBlockObjectResponse | MeetingNotesBlockObjectResponse | CustomBlockBlockObjectResponse | CustomPageBlockObjectResponse | EmbedBlockObjectResponse | BookmarkBlockObjectResponse | ImageBlockObjectResponse | VideoBlockObjectResponse | PdfBlockObjectResponse | FileBlockObjectResponse | AudioBlockObjectResponse | LinkPreviewBlockObjectResponse | UnsupportedBlockObjectResponse;

export type BlockObjectWithSingleLevelOfChildrenRequest = { embed: MediaContentWithUrlAndCaptionRequest | EmbedFileUploadRequest; type?: string; object?: string } | { bookmark: MediaContentWithUrlAndCaptionRequest; type?: string; object?: string } | { image: MediaContentWithFileAndCaptionRequest; type?: string; object?: string } | { video: MediaContentWithFileAndCaptionRequest; type?: string; object?: string } | { pdf: MediaContentWithFileAndCaptionRequest; type?: string; object?: string } | { file: MediaContentWithFileNameAndCaptionRequest; type?: string; object?: string } | { audio: MediaContentWithFileAndCaptionRequest; type?: string; object?: string } | { code: { rich_text: (RichTextItemRequest)[]; language: LanguageRequest; caption?: (RichTextItemRequest)[] }; type?: string; object?: string } | { equation: ContentWithExpressionRequest; type?: string; object?: string } | { divider: EmptyObject; type?: string; object?: string } | { breadcrumb: EmptyObject; type?: string; object?: string } | { tab: TabRequestWithTabItemChildren; type?: string; object?: string } | { table_of_contents: { color?: ApiColor }; type?: string; object?: string } | { link_to_page: { page_id: IdRequest; type?: string } | { database_id: IdRequest; type?: string } | { comment_id: IdRequest; type?: string }; type?: string; object?: string } | { table_row: ContentWithTableRowRequest; type?: string; object?: string } | { custom_block: CustomBlockConfigurationRequest; type?: string; object?: string } | { heading_1: HeaderContentWithSingleLevelOfChildrenRequest; type?: string; object?: string } | { heading_2: HeaderContentWithSingleLevelOfChildrenRequest; type?: string; object?: string } | { heading_3: HeaderContentWithSingleLevelOfChildrenRequest; type?: string; object?: string } | { heading_4: HeaderContentWithSingleLevelOfChildrenRequest; type?: string; object?: string } | { paragraph: ParagraphWithSingleLevelOfChildrenRequest; type?: string; object?: string } | { bulleted_list_item: ContentWithSingleLevelOfChildrenRequest; type?: string; object?: string } | { numbered_list_item: ContentWithSingleLevelOfChildrenRequest; type?: string; object?: string } | { quote: ContentWithSingleLevelOfChildrenRequest; type?: string; object?: string } | { table: TableRequestWithTableRowChildren; type?: string; object?: string } | { to_do: { rich_text: (RichTextItemRequest)[]; color?: ApiColor; children?: (BlockObjectRequestWithoutChildren)[]; checked?: boolean }; type?: string; object?: string } | { toggle: ContentWithSingleLevelOfChildrenRequest; type?: string; object?: string } | { template: { rich_text: (RichTextItemRequest)[]; children?: (BlockObjectRequestWithoutChildren)[] }; type?: string; object?: string } | { callout: { rich_text: (RichTextItemRequest)[]; color?: ApiColor; children?: (BlockObjectRequestWithoutChildren)[]; icon?: PageIconRequest }; type?: string; object?: string } | { synced_block: { synced_from: { [key: string]: unknown } | null; children?: (BlockObjectRequestWithoutChildren)[] }; type?: string; object?: string };

export type BoardViewConfigRequest = {
  /** The view type. Must be "board". */
  type: string;
  /** Group-by configuration for board columns. */
  group_by: GroupByConfigRequest;
  /** Secondary group-by configuration for sub-grouping within columns. Pass null to remove sub-grouping. */
  sub_group_by?: GroupByConfigRequest | null;
  /** Property visibility and display configuration on cards. Pass null to clear. */
  properties?: (ViewPropertyConfigRequest)[] | null;
  /** Cover image configuration for cards. Pass null to clear. */
  cover?: CoverConfigRequest | null;
  /** Size of the cover image on cards. Pass null to clear. */
  cover_size?: "small" | "medium" | "large" | null;
  /** Aspect ratio mode for cover images. "contain" fits the image, "cover" fills the area. Pass null to clear. */
  cover_aspect?: "contain" | "cover" | null;
  /** Card layout mode. "list" shows full cards, "compact" shows condensed cards. Pass null to clear. */
  card_layout?: "list" | "compact" | null;
};

export type BoardViewConfigResponse = {
  /** The view configuration type. */
  type: string;
  /** Column (horizontal) grouping - required for board view. */
  group_by: GroupByConfigResponse;
  /** Sub-grouping (vertical swimlanes within columns). */
  sub_group_by?: GroupByConfigResponse;
  /** Properties to display on each card. */
  properties?: (ViewPropertyConfigResponse)[];
  /** Card cover/preview image configuration. */
  cover?: CoverConfigResponse;
  /** Cover image size. */
  cover_size?: "small" | "medium" | "large";
  /** Cover image aspect ratio. */
  cover_aspect?: "contain" | "cover";
  /** Card layout mode (list shows all properties, compact shows inline). */
  card_layout?: "list" | "compact";
};

export type BookmarkBlockObjectResponse = {
  type: string;
  bookmark: MediaContentWithUrlAndCaptionResponse;
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type BooleanFormulaPropertyResponse = {
  type: string;
  boolean: boolean | null;
};

export type BooleanFormulaPropertyValueResponse = {
  /** Always `boolean` */
  type: string;
  boolean: boolean | null;
};

export type BotInfoResponse = {
  /** Details about the owner of the bot. */
  owner: { type: string; user: { id: IdResponse; object: string; name: string | null; avatar_url: string | null; type: string; person: { email?: string; email_verified?: boolean } } | PartialUserObjectResponse } | { type: string; workspace: boolean };
  /** The ID of the bot's workspace. */
  workspace_id: string;
  /** Limits and restrictions that apply to the bot's workspace */
  workspace_limits: { max_file_upload_size_in_bytes: number };
  /** The name of the bot's workspace. */
  workspace_name: string | null;
};

export type BotUserObjectResponse = {
  /** Indicates this user is a bot. */
  type: string;
  /** Details about the bot, when the `type` of the user is `bot`. */
  bot: EmptyObject | BotInfoResponse;
};

export type BreadcrumbBlockObjectResponse = {
  type: string;
  breadcrumb: EmptyObject;
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type BulletedListItemBlockObjectResponse = {
  type: string;
  bulleted_list_item: ContentWithRichTextAndColorResponse;
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type ButtonPropertyConfigurationRequest = {
  /** Always `button` */
  type?: string;
  button: EmptyObject;
};

export type ButtonPropertyItemObjectResponse = {
  type: string;
  button: EmptyObject;
  object: string;
  id: string;
};

export type ButtonSimplePropertyValueResponse = {
  /** Always `button` */
  type: string;
  button: EmptyObject;
};

export type CalendarViewConfigRequest = {
  /** The view type. Must be "calendar". */
  type: string;
  /** Property ID of the date property used to position items on the calendar. */
  date_property_id: string;
  /** Property visibility and display configuration on calendar cards. Pass null to clear. */
  properties?: (ViewPropertyConfigRequest)[] | null;
  /** Default calendar range. "week" shows a week view, "month" shows a month view. Pass null to clear. */
  view_range?: "week" | "month" | null;
  /** Whether to show weekend days. Pass null to clear. */
  show_weekends?: boolean | null;
};

export type CalendarViewConfigResponse = {
  /** The view configuration type. */
  type: string;
  /** Date property used to position items on the calendar - required. */
  date_property_id: string;
  /** Date property name (convenience field). */
  date_property_name?: string;
  /** Properties to display on calendar event cards. */
  properties?: (ViewPropertyConfigResponse)[];
  /** Calendar view range. */
  view_range?: "week" | "month";
  /** Whether to show weekend days. */
  show_weekends?: boolean;
};

export type CalloutBlockObjectResponse = {
  type: string;
  callout: { rich_text: (RichTextItemResponse)[]; color: ApiColor; icon: PageIconResponse | null };
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type ChartAggregationRequest = {
  /** The aggregation operator. "count" counts all rows and does not require a property_id. All other operators require a property_id. */
  aggregator: "count" | "count_values" | "sum" | "average" | "median" | "min" | "max" | "range" | "unique" | "empty" | "not_empty" | "percent_empty" | "percent_not_empty" | "checked" | "unchecked" | "percent_checked" | "percent_unchecked" | "earliest_date" | "latest_date" | "date_range";
  /** The property to aggregate on. Required for all operators except "count". */
  property_id?: string;
};

export type ChartAggregationResponse = {
  /** The aggregation operator. "count" counts all rows and does not require a property_id. All other operators require a property_id. */
  aggregator: "count" | "count_values" | "sum" | "average" | "median" | "min" | "max" | "range" | "unique" | "empty" | "not_empty" | "percent_empty" | "percent_not_empty" | "checked" | "unchecked" | "percent_checked" | "percent_unchecked" | "earliest_date" | "latest_date" | "date_range";
  /** The property to aggregate on. Required for all operators except "count". */
  property_id?: string;
};

export type ChartReferenceLineRequest = {
  /** The y-axis value where the reference line is drawn. */
  value: number;
  /** Label displayed alongside the reference line. */
  label: string;
  /** Color of the reference line. */
  color: "gray" | "lightgray" | "brown" | "yellow" | "orange" | "green" | "blue" | "purple" | "pink" | "red";
  /** Line style: "solid" for a continuous line, "dash" for a dashed line. */
  dash_style: "solid" | "dash";
  /** Unique identifier for the reference line. Auto-generated if omitted. */
  id?: string;
};

export type ChartReferenceLineResponse = {
  /** Unique identifier for the reference line. */
  id: string;
  /** The y-axis value where the reference line is drawn. */
  value: number;
  /** Label displayed alongside the reference line. */
  label: string;
  /** Color of the reference line. */
  color: "gray" | "lightgray" | "brown" | "yellow" | "orange" | "green" | "blue" | "purple" | "pink" | "red";
  /** Line style: "solid" for a continuous line, "dash" for a dashed line. */
  dash_style: "solid" | "dash";
};

export type ChartViewConfigRequest = {
  /** The view type. Must be "chart". */
  type: string;
  /** The chart type. */
  chart_type: "column" | "bar" | "line" | "donut" | "number";
  /** X-axis grouping configuration for grouped data mode. Pass null to clear. */
  x_axis?: GroupByConfigRequest | null;
  /** Y-axis aggregation for grouped data mode. Pass null to clear. */
  y_axis?: ChartAggregationRequest | null;
  /** Property ID for x-axis values in results mode. Pass null to clear. */
  x_axis_property_id?: string | null;
  /** Property ID for y-axis values in results mode. Pass null to clear. */
  y_axis_property_id?: string | null;
  /** Aggregation for number charts. Pass null to clear. */
  value?: ChartAggregationRequest | null;
  /** Sort order for chart data. Pass null to clear. */
  sort?: "manual" | "x_ascending" | "x_descending" | "y_ascending" | "y_descending" | null;
  /** Color theme. Pass null to clear. */
  color_theme?: "gray" | "blue" | "yellow" | "green" | "purple" | "teal" | "orange" | "pink" | "red" | "auto" | "colorful" | null;
  /** Chart height. Pass null to clear. */
  height?: "small" | "medium" | "large" | "extra_large" | null;
  /** Whether to hide groups with no data. Pass null to clear. */
  hide_empty_groups?: boolean | null;
  /** Legend position. Pass null to clear. */
  legend_position?: "off" | "bottom" | "side" | null;
  /** Whether to show data labels. Pass null to clear. */
  show_data_labels?: boolean | null;
  /** Which axis labels to show. Pass null to clear. */
  axis_labels?: "none" | "x_axis" | "y_axis" | "both" | null;
  /** Which grid lines to show. Pass null to clear. */
  grid_lines?: "none" | "horizontal" | "vertical" | "both" | null;
  /** Cumulative values (line only). Pass null to clear. */
  cumulative?: boolean | null;
  /** Smooth line curves (line only). Pass null to clear. */
  smooth_line?: boolean | null;
  /** Hide area fill (line only). Pass null to clear. */
  hide_line_fill_area?: boolean | null;
  /** Grouped/stacked bar display style. Pass null to clear. */
  group_style?: "normal" | "percent" | "side_by_side" | null;
  /** Custom y-axis minimum. Pass null to clear. */
  y_axis_min?: number | null;
  /** Custom y-axis maximum. Pass null to clear. */
  y_axis_max?: number | null;
  /** Donut slice labels. Pass null to clear. */
  donut_labels?: "none" | "value" | "name" | "name_and_value" | null;
  /** Hide title (number only). Pass null to clear. */
  hide_title?: boolean | null;
  /** Stack-by grouping for stacked/grouped bar charts. Pass null to clear. */
  stack_by?: GroupByConfigRequest | null;
  /** Reference lines on the chart. Pass null to clear. */
  reference_lines?: (ChartReferenceLineRequest)[] | null;
  /** Chart caption text. Pass null to clear. */
  caption?: string | null;
  /** Whether to color chart elements by their numeric value (gradient coloring). Pass null to clear. */
  color_by_value?: boolean | null;
};

export type ChartViewConfigResponse = {
  /** The view configuration type. */
  type: string;
  /** The chart type: column (vertical bars), bar (horizontal bars), line, donut, or number (single value display). */
  chart_type: "column" | "bar" | "line" | "donut" | "number";
  /** X-axis grouping configuration for column/bar/line/donut charts using grouped data. Null when using results (raw property values) mode. */
  x_axis?: GroupByConfigResponse | null;
  /** Y-axis aggregation for column/bar/line/donut charts using grouped data. Null when using results mode. */
  y_axis?: ChartAggregationResponse | null;
  /** Property ID for the x-axis name values when using results (raw property values) mode. */
  x_axis_property_id?: string;
  /** Property ID for the y-axis numeric values when using results (raw property values) mode. */
  y_axis_property_id?: string;
  /** Aggregation configuration for number charts (single value display). */
  value?: ChartAggregationResponse;
  /** Sort order for chart data. */
  sort?: "manual" | "x_ascending" | "x_descending" | "y_ascending" | "y_descending";
  /** Color theme for the chart. */
  color_theme?: "gray" | "blue" | "yellow" | "green" | "purple" | "teal" | "orange" | "pink" | "red" | "auto" | "colorful";
  /** Chart height. */
  height?: "small" | "medium" | "large" | "extra_large";
  /** Whether to hide groups with no data on the x-axis. */
  hide_empty_groups?: boolean;
  /** Legend display position. "off" hides the legend. */
  legend_position?: "off" | "bottom" | "side";
  /** Whether to show data value labels on chart elements. */
  show_data_labels?: boolean;
  /** Which axis labels to display. */
  axis_labels?: "none" | "x_axis" | "y_axis" | "both";
  /** Which grid lines to display. */
  grid_lines?: "none" | "horizontal" | "vertical" | "both";
  /** Whether to show cumulative values (line charts only). */
  cumulative?: boolean;
  /** Whether to use smooth curves (line charts only). */
  smooth_line?: boolean;
  /** Whether to hide the shaded area under the line (line charts only). */
  hide_line_fill_area?: boolean;
  /** How grouped/stacked bars are displayed. "normal" stacks values, "percent" normalizes to 100%, "side_by_side" places bars next to each other. */
  group_style?: "normal" | "percent" | "side_by_side";
  /** Custom minimum value for the y-axis. Null clears the override. */
  y_axis_min?: number | null;
  /** Custom maximum value for the y-axis. Null clears the override. */
  y_axis_max?: number | null;
  /** What to display on donut chart slices. */
  donut_labels?: "none" | "value" | "name" | "name_and_value";
  /** Whether to hide the title label (number charts only). */
  hide_title?: boolean;
  /** Stack-by grouping configuration for stacked/grouped bar charts (column/bar/line only). Null when not stacked. */
  stack_by?: GroupByConfigResponse | null;
  /** Reference lines drawn on the chart. Null when no reference lines are configured. */
  reference_lines?: (ChartReferenceLineResponse)[] | null;
  /** Text caption displayed below the chart. Null when no caption is shown. */
  caption?: string | null;
  /** Whether chart elements are colored by their numeric value (gradient coloring). */
  color_by_value?: boolean;
};

export type CheckboxDatabasePropertyConfigResponse = {
  /** Always `checkbox` */
  type: string;
  checkbox: EmptyObject;
};

export type CheckboxGroupByConfigRequest = {
  /** The property type for grouping. */
  type: string;
  /** Property ID to group by. */
  property_id: string;
  /** Sort order for groups. */
  sort: GroupSortRequest;
  /** Whether to hide groups that have no items. */
  hide_empty_groups?: boolean;
};

export type CheckboxGroupByConfigResponse = {
  /** The property type for grouping. */
  type: string;
  /** Property ID to group by. */
  property_id: string;
  /** Sort order for groups (only manual for checkbox). */
  sort: GroupSortResponse;
  /** Property name (convenience field). */
  property_name?: string;
  /** Whether to hide groups that have no items. */
  hide_empty_groups?: boolean;
};

export type CheckboxPropertyConfigurationRequest = {
  /** Always `checkbox` */
  type?: string;
  checkbox: EmptyObject;
};

export type CheckboxPropertyFilter = { equals: boolean } | { does_not_equal: boolean };

export type CheckboxPropertyItemObjectResponse = {
  type: string;
  checkbox: boolean;
  object: string;
  id: string;
};

export type CheckboxSimplePropertyValueResponse = {
  /** Always `checkbox` */
  type: string;
  checkbox: boolean;
};

export type ChildDatabaseBlockObjectResponse = {
  type: string;
  child_database: TitleObjectResponse;
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type ChildPageBlockObjectResponse = {
  type: string;
  child_page: TitleObjectResponse;
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type CodeBlockObjectResponse = {
  type: string;
  code: { rich_text: (RichTextItemResponse)[]; caption: (RichTextItemResponse)[]; language: LanguageRequest };
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type ColumnBlockObjectResponse = {
  type: string;
  column: ColumnResponse;
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type ColumnBlockWithChildrenRequest = {
  column: ColumnWithChildrenRequest;
  type?: string;
  object?: string;
};

export type ColumnListBlockObjectResponse = {
  type: string;
  column_list: EmptyObject;
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type ColumnListRequest = {
  children: (ColumnBlockWithChildrenRequest)[];
};

export type ColumnResponse = {
  /** Ratio between 0 and 1 of the width of this column relative to all columns in the list. If not provided, uses an equal width. */
  width_ratio?: number;
};

export type ColumnWithChildrenRequest = {
  children: (BlockObjectWithSingleLevelOfChildrenRequest)[];
  /** Ratio between 0 and 1 of the width of this column relative to all columns in the list. If not provided, uses an equal width. */
  width_ratio?: number;
};

export type CommentObjectResponse = {
  /** The comment object type name. */
  object: string;
  /** The ID of the comment. */
  id: IdResponse;
  /** The parent of the comment. */
  parent: CommentParentResponse;
  /** The ID of the discussion thread this comment belongs to. */
  discussion_id: IdResponse;
  /** The time when the comment was created. */
  created_time: string;
  /** The time when the comment was last edited. */
  last_edited_time: string;
  /** The user who created the comment. */
  created_by: PartialUserObjectResponse;
  /** The rich text content of the comment. */
  rich_text: (RichTextItemResponse)[];
  /** The display name of the comment. */
  display_name: { type: "custom" | "user" | "integration"; resolved_name: string | null };
  /** Whether this comment's original content was deleted. */
  original_content_deleted: boolean;
  /** Whether any file attachments on this comment are still uploading. Pending files are not listed in `attachments` yet. A `comment.updated` webhook is sent when each upload finishes. */
  has_pending_attachments: boolean;
  /** Any file attachments associated with the comment. */
  attachments?: ({ category: "audio" | "image" | "pdf" | "productivity" | "video"; file: InternalFileResponse })[];
  /** The ID of the database property the comment is on, for comments on a page property. Matches the property's `id` in the page object. Omitted for other comments. */
  property_id?: string;
};

export type CommentParentResponse = PageIdCommentParentResponse | BlockIdCommentParentResponse;

export type ContentPositionSchema = { type: string; after_block: { id: IdRequest } } | { type: string } | { type: string };

export type ContentWithExpressionRequest = {
  expression: string;
};

export type ContentWithRichTextAndColorAndListResponse = {
  rich_text: (RichTextItemResponse)[];
  color: ApiColor;
  list_start_index?: number;
  list_format?: NumberedListFormat;
};

export type ContentWithRichTextAndColorRequest = {
  rich_text: (RichTextItemRequest)[];
  color?: ApiColor;
};

export type ContentWithRichTextAndColorResponse = {
  rich_text: (RichTextItemResponse)[];
  color: ApiColor;
};

export type ContentWithRichTextColorAndIconRequest = {
  rich_text: (RichTextItemRequest)[];
  color?: ApiColor;
  icon?: PageIconRequest;
};

export type ContentWithRichTextColorAndIconResponse = {
  rich_text: (RichTextItemResponse)[];
  color: ApiColor;
  icon: PageIconResponse | null;
};

export type ContentWithRichTextColorAndIconUpdateRequest = {
  rich_text?: (RichTextItemRequest)[];
  icon?: PageIconRequest;
  color?: ApiColor;
};

export type ContentWithRichTextRequest = {
  rich_text: (RichTextItemRequest)[];
};

export type ContentWithSingleLevelOfChildrenRequest = {
  rich_text: (RichTextItemRequest)[];
  color?: ApiColor;
  children?: (BlockObjectRequestWithoutChildren)[];
};

export type ContentWithTableResponse = {
  has_column_header: boolean;
  has_row_header: boolean;
  table_width: number;
  merged_cells: (TableMergedCellResponse)[];
};

export type ContentWithTableRowRequest = {
  cells: ((RichTextItemRequest)[])[];
};

export type ContentWithTableRowResponse = {
  cells: ((RichTextItemResponse)[])[];
};

export type CoverConfigRequest = {
  /** Source of the cover image. */
  type: "page_cover" | "page_content" | "property";
  /** Property ID when type is "property". */
  property_id?: string;
};

export type CoverConfigResponse = {
  /** Source of the cover image. */
  type: "page_cover" | "page_content" | "page_content_first" | "property";
  /** Property ID when type is "property". */
  property_id?: string;
};

export type CreateDatabaseForViewRequest = {
  /** The parent page for the new linked database block. */
  parent: { type: string; page_id: IdRequest };
  /** Where to place the new database block within the parent page. Defaults to appending at the end. */
  position?: { type: string; block_id: IdRequest };
  /** Whether to show the data source title above the new linked database's views. Defaults to true. */
  show_data_source_title?: boolean;
};

export type CreateViewQueryRequest = {
  /** The number of results to return per page. Maximum: 100 */
  page_size?: number;
};

export type CreateViewRequest = {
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
};

export type CreatedByDatabasePropertyConfigResponse = {
  /** Always `created_by` */
  type: string;
  created_by: EmptyObject;
};

export type CreatedByPropertyConfigurationRequest = {
  /** Always `created_by` */
  type?: string;
  created_by: EmptyObject;
};

export type CreatedByPropertyItemObjectResponse = {
  type: string;
  created_by: PartialUserObjectResponse | UserObjectResponse;
  object: string;
  id: string;
};

export type CreatedBySimplePropertyValueResponse = {
  /** Always `created_by` */
  type: string;
  created_by: UserValueResponse;
};

export type CreatedTimeDatabasePropertyConfigResponse = {
  /** Always `created_time` */
  type: string;
  created_time: EmptyObject;
};

export type CreatedTimePropertyConfigurationRequest = {
  /** Always `created_time` */
  type?: string;
  created_time: EmptyObject;
};

export type CreatedTimePropertyItemObjectResponse = {
  type: string;
  created_time: string;
  object: string;
  id: string;
};

export type CreatedTimeSimplePropertyValueResponse = {
  /** Always `created_time` */
  type: string;
  created_time: string;
};

export type CustomBlockBlockObjectResponse = {
  type: string;
  custom_block: CustomBlockInstanceResponse;
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type CustomBlockConfigurationRequest = {
  data_sources?: (CustomBlockDataSourceRequest)[];
  definition_id?: IdRequest;
};

export type CustomBlockConfigurationResponse = {
  data_sources: (CustomBlockDataSourceResponse)[];
  definition_id?: string;
};

export type CustomBlockDataSourceRequest = {
  /** Stable key declared by the custom block's manifest. Identifies which slot in the block this binding fills. */
  key: string;
  data_source_id: IdRequest;
  property_ids_by_key?: { [key: string]: string | undefined };
};

export type CustomBlockDataSourceResponse = {
  key: string;
  data_source_id: string;
  property_ids_by_key?: { [key: string]: string | undefined };
};

export type CustomBlockDefinitionObjectResponse = {
  /** The type of object, always 'custom_block_definition'. */
  object: string;
  /** UUID of the custom block definition. */
  id: IdResponse;
  /** Whether the block may render for viewers outside the workspace, on Notion Sites and public pages. */
  is_public: boolean;
  /** Resources bound to the keys declared in the manifest. */
  bindings: { data_sources?: ({ key: string; data_source_id: IdResponse; property_ids_by_key?: { [key: string]: string | undefined } })[]; pages?: ({ key: string; page_id: IdResponse })[] };
  /** Identity of the worker that owns this definition. Absent for one-off definitions. */
  worker_id?: string;
  /** Per-worker block key from `worker.customBlock(key)` that identifies this custom block. Absent for one-off definitions. */
  block_declaration_key?: string;
  /** Use `bindings.data_sources`. */
  data_sources?: ({ key: string; data_source_id: IdResponse; property_ids_by_key?: { [key: string]: string | undefined } })[];
  /** UUID of the custom block deploy currently served for this definition. Absent until a deploy is bound. */
  active_deploy_id?: IdResponse;
  /** The author-declared block manifest (`{ version, dataSources }`). Absent for pre-manifest and one-off definitions, and for a definition whose worker no longer declares its block. */
  manifest?: unknown;
};

export type CustomBlockInstanceResponse = {
  data_sources: (CustomBlockDataSourceResponse)[];
  title: string;
  definition_id?: string;
};

export type CustomEmojiPageIconRequest = {
  /** Always `custom_emoji` */
  type?: string;
  custom_emoji: { id: IdRequest; name?: string; url?: string };
};

export type CustomEmojiPageIconResponse = {
  /** Type of icon. In this case, a custom emoji. */
  type: string;
  /** The custom emoji details for the icon. */
  custom_emoji: CustomEmojiResponse;
};

export type CustomEmojiResponse = {
  /** The ID of the custom emoji. */
  id: IdResponse;
  /** The name of the custom emoji. */
  name: string;
  /** The URL of the custom emoji. */
  url: string;
};

export type CustomPageBlockObjectResponse = {
  type: string;
  custom_page: CustomBlockInstanceResponse;
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type DashboardRowResponse = {
  /** The ID of this row module. */
  id: string;
  /** The widget modules within this row. */
  widgets: (DashboardWidgetResponse)[];
  /** Fixed height of the row in pixels. */
  height?: number;
};

export type DashboardViewConfigResponse = {
  /** The view configuration type. */
  type: string;
  /** The rows that make up the dashboard layout. Each row contains one or more widget modules. */
  rows: (DashboardRowResponse)[];
};

export type DashboardWidgetResponse = {
  /** The ID of this widget module. */
  id: string;
  /** The ID of the collection view rendered by this widget. */
  view_id: string;
  /** Width of the widget in a 12-column grid (1-12). 12 means full width. */
  width?: number;
  /** The 0-based index of the row this widget belongs to. Widgets in the same row share the same row_index. */
  row_index?: number;
};

export type DataSourceObjectResponse = {
  /** The data source object type name. */
  object: string;
  /** The ID of the data source. */
  id: IdResponse;
  /** The title of the data source. */
  title: (RichTextItemResponse)[];
  /** The description of the data source. */
  description: (RichTextItemResponse)[];
  /** The parent of the data source. */
  parent: ParentOfDataSourceResponse;
  /** The parent of the data source's containing database. This is typically a page, block, or workspace, but can be another database in the case of wikis. */
  database_parent: ParentOfDatabaseResponse;
  /** Whether the data source is inline. */
  is_inline: boolean;
  /** The type of typed database this data source belongs to, or `null` for a regular data source. */
  database_type: "tasks" | "projects" | "sprints" | "docs" | "wiki" | "meetings" | "meeting_notes" | "skills" | "github_prs" | null;
  /** Whether the data source is in the trash. */
  in_trash: boolean;
  /** The time when the data source was created. */
  created_time: string;
  /** The time when the data source was last edited. */
  last_edited_time: string;
  /** The user who created the data source. */
  created_by: PartialUserObjectResponse;
  /** The user who last edited the data source. */
  last_edited_by: PartialUserObjectResponse;
  /** The properties schema of the data source. */
  properties: { [key: string]: DatabasePropertyConfigResponse | undefined };
  /** The icon of the data source. */
  icon: PageIconResponse | null;
  /** The cover of the data source. */
  cover: PageCoverResponse | null;
  /** The URL of the data source. */
  url: string;
  /** The public URL of the data source if it is publicly accessible. */
  public_url: string | null;
  /** Sync identity and available health, included when listing or retrieving data sources. */
  sync_metadata?: { health?: null | { checks: { sync_version_updated_at: string; delta_synced_through_at?: string; last_execution_succeeded_at?: string }; error: { code: string; severity: "action_required" | "degraded" | "failing" }; ok: boolean; paused: boolean; stage: "backfilling" | "initializing" | "steady" } | { checks: { sync_version_updated_at: string; delta_synced_through_at?: string; last_execution_succeeded_at?: string }; ok: boolean; paused: boolean; stage: "backfilling" | "initializing" | "steady" } | { paused: boolean }; owner_user_id?: IdResponse; resource?: string; external_database_sync?: { sync_id: IdResponse; provider: "github" | "jira" | "salesforce" }; external_collection_type?: "Jira" | "Salesforce"; sync_id?: IdResponse; sync_state?: { syncing: boolean | string; last_synced_at?: string; last_sync_checkpoint_at?: string; last_sync_heartbeat_at?: string }; synced_collection_key?: string };
};

export type DataSourceParentResponse = {
  /** The parent type. */
  type: string;
  /** The ID of the parent data source. */
  data_source_id: IdResponse;
  /** The ID of the data source's parent database. */
  database_id: IdResponse;
};

export type DataSourceReferenceResponse = {
  /** The ID of the data source. */
  id: IdResponse;
  /** The name of the data source. */
  name: string;
  /** Sync identity and available health, included when retrieving a database. */
  sync_metadata?: { health?: null | { checks: { sync_version_updated_at: string; delta_synced_through_at?: string; last_execution_succeeded_at?: string }; error: { code: string; severity: "action_required" | "degraded" | "failing" }; ok: boolean; paused: boolean; stage: "backfilling" | "initializing" | "steady" } | { checks: { sync_version_updated_at: string; delta_synced_through_at?: string; last_execution_succeeded_at?: string }; ok: boolean; paused: boolean; stage: "backfilling" | "initializing" | "steady" } | { paused: boolean }; owner_user_id?: IdResponse; resource?: string; external_database_sync?: { sync_id: IdResponse; provider: "github" | "jira" | "salesforce" }; external_collection_type?: "Jira" | "Salesforce"; sync_id?: IdResponse; sync_state?: { syncing: boolean | string; last_synced_at?: string; last_sync_checkpoint_at?: string; last_sync_heartbeat_at?: string }; synced_collection_key?: string };
};

export type DataSourceViewObjectResponse = {
  /** The object type name. */
  object: string;
  /** The ID of the view. */
  id: IdResponse;
  /** The parent database of the view. */
  parent: DatabaseParentResponse;
  /** The name of the view. */
  name: string;
  /** The view type. */
  type: "table" | "board" | "list" | "calendar" | "timeline" | "gallery" | "form" | "chart" | "map" | "dashboard";
  /** The time when the view was created. */
  created_time: string;
  /** The time when the view was last edited. */
  last_edited_time: string;
  /** Canonical deep link to the view in Notion. */
  url: string;
  /** The ID of the data source this view is scoped to, or null for dashboard views. */
  data_source_id?: string | null;
  /** The user who created the view, or null if not available. */
  created_by?: PartialUserObjectResponse | null;
  /** The user who last edited the view, or null if not available. */
  last_edited_by?: PartialUserObjectResponse | null;
  /** The filter applied to this view (same shape as data source query filter). */
  filter?: ViewFilterResponse | null;
  /** The sorts applied to this view (same shape as data source query sorts). */
  sorts?: (ViewSortResponse)[] | null;
  /** Quick filters pinned to the view's filter bar. Keys are property IDs. Values are filter conditions (same shape as a property filter without the property field). Null when no quick filters are set. */
  quick_filters?: { [key: string]: QuickFilterConditionResponse | undefined } | null;
  /** View presentation configuration. */
  configuration?: ViewConfigResponse | null;
  /** For dashboard widget views, the ID of the parent dashboard view. Only present when this view is a widget inside a dashboard. */
  dashboard_view_id?: string;
};

export type DataSourceViewReferenceResponse = {
  /** The object type name. */
  object: string;
  /** The ID of the view. */
  id: IdResponse;
};

export type DatabaseObjectResponse = {
  /** The database object type name. */
  object: string;
  /** The ID of the database. */
  id: IdResponse;
  /** The title of the database. */
  title: (RichTextItemResponse)[];
  /** The description of the database. */
  description: (RichTextItemResponse)[];
  /** The parent of the database. This is typically a page, block, or workspace, but can be another database in the case of wikis. */
  parent: ParentOfDatabaseResponse;
  /** Whether the database is inline. */
  is_inline: boolean;
  /** The type of typed database, such as `tasks`, `projects`, or `skills`, or `null` for a regular database. Create a database accepts `tasks`, `projects`, and `skills`. */
  database_type: "tasks" | "projects" | "sprints" | "docs" | "wiki" | "meetings" | "meeting_notes" | "skills" | "github_prs" | null;
  /** Whether the database is in the trash. */
  in_trash: boolean;
  /** Whether the database is locked from editing in the Notion app UI. */
  is_locked: boolean;
  /** Whether the data source title is shown above the database's views, matching the Show data source title toggle in the Notion app. Full-page databases with one data source don't show this title even when this is `true`. */
  show_data_source_title: boolean;
  /** The time when the database was created. */
  created_time: string;
  /** The time when the database was last edited. */
  last_edited_time: string;
  /** The data sources of the database. */
  data_sources: (DataSourceReferenceResponse)[];
  /** The icon of the database. */
  icon: PageIconResponse | null;
  /** The cover of the database. */
  cover: PageCoverResponse | null;
  /** The URL of the database. */
  url: string;
  /** The public URL of the database if it is publicly accessible. */
  public_url: string | null;
};

export type DatabaseParentResponse = {
  /** The parent type. */
  type: string;
  /** The ID of the parent database. */
  database_id: IdResponse;
};

export type DatabasePropertyConfigResponse = DatabasePropertyConfigResponseCommon & NumberDatabasePropertyConfigResponse | FormulaDatabasePropertyConfigResponse | SelectDatabasePropertyConfigResponse | MultiSelectDatabasePropertyConfigResponse | StatusDatabasePropertyConfigResponse | RelationDatabasePropertyConfigResponse | RollupDatabasePropertyConfigResponse | UniqueIdDatabasePropertyConfigResponse | TitleDatabasePropertyConfigResponse | RichTextDatabasePropertyConfigResponse | UrlDatabasePropertyConfigResponse | PeopleDatabasePropertyConfigResponse | FilesDatabasePropertyConfigResponse | EmailDatabasePropertyConfigResponse | PhoneNumberDatabasePropertyConfigResponse | DateDatabasePropertyConfigResponse | CheckboxDatabasePropertyConfigResponse | CreatedByDatabasePropertyConfigResponse | CreatedTimeDatabasePropertyConfigResponse | LastEditedByDatabasePropertyConfigResponse | LastEditedTimeDatabasePropertyConfigResponse;

export type DatabasePropertyConfigResponseCommon = {
  /** The ID of the property. */
  id: string;
  /** The name of the property. */
  name: string;
  /** The description of the property. */
  description: PropertyDescriptionRequest | null;
};

export type DatabasePropertyRelationConfigResponse = DatabasePropertyRelationConfigResponseCommon & SinglePropertyDatabasePropertyRelationConfigResponse | DualPropertyDatabasePropertyRelationConfigResponse;

export type DatabasePropertyRelationConfigResponseCommon = {
  database_id: IdResponse;
  data_source_id: IdResponse;
  /** The maximum number of pages each page can relate to, or null when there is no limit. Read-only. */
  limit: number | null;
};

export type DateDatabasePropertyConfigResponse = {
  /** Always `date` */
  type: string;
  date: EmptyObject;
};

export type DateFormulaPropertyResponse = {
  type: string;
  date: DateResponse | null;
};

export type DateFormulaPropertyValueResponse = {
  /** Always `date` */
  type: string;
  date: DateResponse | null;
};

export type DateGroupByConfigRequest = {
  /** The property type for grouping. */
  type: "date" | "created_time" | "last_edited_time";
  /** Property ID to group by. */
  property_id: string;
  /** Granularity for date grouping. */
  group_by: "relative" | "day" | "week" | "month" | "year";
  /** Sort order for groups. */
  sort: GroupSortRequest;
  /** Whether to hide groups that have no items. */
  hide_empty_groups?: boolean;
  /** Start day of week for week grouping (0 = Sunday, 1 = Monday). */
  start_day_of_week?: 0 | 1;
};

export type DateGroupByConfigResponse = {
  /** The property type for grouping. */
  type: "date" | "created_time" | "last_edited_time";
  /** Property ID to group by. */
  property_id: string;
  /** Granularity for date grouping. */
  group_by: "relative" | "day" | "week" | "month" | "year";
  /** Sort order for groups (no manual sort for dates). */
  sort: GroupSortResponse;
  /** Property name (convenience field). */
  property_name?: string;
  /** Whether to hide groups that have no items. */
  hide_empty_groups?: boolean;
  /** Start day of week for week grouping (0 = Sunday, 1 = Monday). */
  start_day_of_week?: 0 | 1;
};

export type DateOrRelativeDate = string | RelativeDateValue;

export type DatePartialRollupValueResponse = {
  /** Always `date` */
  type: string;
  date: DateResponse | null;
};

export type DatePropertyConfigurationRequest = {
  /** Always `date` */
  type?: string;
  date: EmptyObject;
};

export type DatePropertyFilter = { equals: DateOrRelativeDate } | { before: DateOrRelativeDate } | { after: DateOrRelativeDate } | { on_or_before: DateOrRelativeDate } | { on_or_after: DateOrRelativeDate } | { this_week: EmptyObject } | { past_week: EmptyObject } | { past_month: EmptyObject } | { past_year: EmptyObject } | { next_week: EmptyObject } | { next_month: EmptyObject } | { next_year: EmptyObject } | ExistencePropertyFilter;

export type DatePropertyItemObjectResponse = {
  type: string;
  date: DateResponse | null;
  object: string;
  id: string;
};

export type DateRequest = {
  /** The start date of the date object. */
  start: string;
  /** The end date of the date object, if any. */
  end?: string | null;
  /** The time zone of the date object, if any. E.g. America/Los_Angeles, Europe/London, etc. */
  time_zone?: TimeZoneRequest | null;
};

export type DateResponse = {
  /** The start date of the date object. */
  start: string;
  /** The end date of the date object, if any. */
  end: string | null;
  /** The time zone of the date object. */
  time_zone: TimeZoneRequest | null;
};

export type DateSimplePropertyValueResponse = {
  /** Always `date` */
  type: string;
  date: DateResponse | null;
};

export type DeletedViewQueryResponse = {
  /** The object type. */
  object: string;
  /** The ID of the deleted view query. */
  id: IdResponse;
  /** Whether the view query was deleted. */
  deleted: boolean;
};

export type DividerBlockObjectResponse = {
  type: string;
  divider: EmptyObject;
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type DualPropertyDatabasePropertyRelationConfigResponse = {
  /** Always `dual_property` */
  type?: string;
  dual_property: { synced_property_id: string; synced_property_name: string };
};

export type EmailDatabasePropertyConfigResponse = {
  /** Always `email` */
  type: string;
  email: EmptyObject;
};

export type EmailPropertyConfigurationRequest = {
  /** Always `email` */
  type?: string;
  email: EmptyObject;
};

export type EmailPropertyItemObjectResponse = {
  type: string;
  email: string | null;
  object: string;
  id: string;
};

export type EmailSimplePropertyValueResponse = {
  /** Always `email` */
  type: string;
  email: string | null;
};

export type EmbedBlockObjectResponse = {
  type: string;
  embed: MediaContentWithUrlAndCaptionResponse;
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type EmbedFileUploadRequest = {
  file_upload: FileUploadIdRequest;
  type?: string;
  caption?: (RichTextItemRequest)[];
};

export type EmojiPageIconRequest = {
  /** Always `emoji` */
  type?: string;
  /** An emoji character. */
  emoji: EmojiRequest;
};

export type EmojiPageIconResponse = {
  /** Type of icon. In this case, an emoji. */
  type: string;
  /** The emoji character used as the icon. */
  emoji: EmojiRequest;
};

export type EmojiRequest = string;

export type EmptyObject = { [key: string]: unknown };

export type EquationBlockObjectResponse = {
  type: string;
  equation: ExpressionObjectResponse;
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type EquationRichTextItemRequest = {
  /** Always `equation` */
  type?: string;
  /** Notion supports inline LaTeX equations as rich text objects with a type value of `equation`. */
  equation: { expression: string };
};

export type EquationRichTextItemResponse = {
  /** Always `equation` */
  type: string;
  /** Notion supports inline LaTeX equations as rich text objects with a type value of `equation`. */
  equation: { expression: string };
};

export type ExistencePropertyFilter = { is_empty: boolean } | { is_not_empty: boolean };

export type ExpressionObjectResponse = {
  expression: string;
};

export type ExternalFileRequest = {
  url: TextRequest;
};

export type ExternalInternalOrExternalFileWithNameResponse = {
  /** Type of attachment. In this case, an external URL. */
  type: string;
  /** The external URL. */
  external: { url: string };
};

export type ExternalMediaContentWithFileAndCaptionResponse = {
  type: string;
  external: { url: TextRequest };
  caption: (RichTextItemResponse)[];
};

export type ExternalMediaContentWithFileNameAndCaptionResponse = {
  type: string;
  external: { url: TextRequest };
  caption: (RichTextItemResponse)[];
  name: string;
};

export type ExternalPageCoverRequest = {
  /** Always `external` */
  type?: string;
  /** External URL for the cover. */
  external: { url: string };
};

export type ExternalPageCoverResponse = {
  /** Type of cover. In this case, an external URL. */
  type: string;
  /** The external URL for the cover. */
  external: { url: string };
};

export type ExternalPageIconRequest = {
  /** Always `external` */
  type?: string;
  external: { url: string };
};

export type ExternalPageIconResponse = {
  /** Type of icon. In this case, an external URL. */
  type: string;
  /** The external URL for the icon. */
  external: { url: string };
};

export type FileBlockObjectResponse = {
  type: string;
  file: MediaContentWithFileNameAndCaptionResponse;
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type FileInternalOrExternalFileWithNameResponse = {
  /** Type of attachment. In this case, a file uploaded to a Notion workspace. */
  type: string;
  /** The file URL. */
  file: InternalFileResponse;
};

export type FileMediaContentWithFileAndCaptionResponse = {
  type: string;
  file: InternalFileResponse;
  caption: (RichTextItemResponse)[];
};

export type FileMediaContentWithFileNameAndCaptionResponse = {
  type: string;
  file: InternalFileResponse;
  caption: (RichTextItemResponse)[];
  name: string;
};

export type FilePageCoverResponse = {
  /** Type of cover. In this case, a file. */
  type: string;
  /** The file URL for the cover. */
  file: InternalFileResponse;
};

export type FilePageIconResponse = {
  /** Type of icon. In this case, a file. */
  type: string;
  /** The file URL for the icon. */
  file: InternalFileResponse;
};

export type FileUploadIdRequest = {
  id: IdRequest;
};

export type FileUploadObjectResponse = {
  /** Always `file_upload` */
  object: string;
  id: IdResponse;
  created_time: string;
  created_by: { id: IdResponse; type: "person" | "bot" | "agent" };
  last_edited_time: string;
  in_trash: boolean;
  expiry_time: string | null;
  /** One of: `pending`, `uploaded`, `expired`, `failed` */
  status: "pending" | "uploaded" | "expired" | "failed";
  filename: string | null;
  content_type: string | null;
  content_length: number | null;
  upload_url?: string;
  complete_url?: string;
  file_import_result?: { imported_time: string } & { type: string; success: EmptyObject } | { type: string; error: { type: "validation_error" | "internal_system_error" | "download_error" | "upload_error"; code: string; message: string; parameter: string | null; status_code: number | null } };
  number_of_parts?: { total: number; sent: number };
};

export type FileUploadPageCoverRequest = {
  /** Always `file_upload` */
  type?: string;
  /** The file upload for the cover. */
  file_upload: { id: string };
};

export type FileUploadPageIconRequest = {
  /** Always `file_upload` */
  type?: string;
  file_upload: { id: string };
};

export type FileUploadWithOptionalNameRequest = {
  file_upload: FileUploadIdRequest;
  type?: string;
  name?: StringRequest;
};

export type FilesDatabasePropertyConfigResponse = {
  /** Always `files` */
  type: string;
  files: EmptyObject;
};

export type FilesPropertyConfigurationRequest = {
  /** Always `files` */
  type?: string;
  files: EmptyObject;
};

export type FilesPropertyItemObjectResponse = {
  type: string;
  files: (InternalOrExternalFileWithNameResponse)[];
  object: string;
  id: string;
};

export type FilesSimplePropertyValueResponse = {
  /** Always `files` */
  type: string;
  files: (InternalOrExternalFileWithNameResponse)[];
};

export type FormViewConfigRequest = {
  /** The view type. Must be "form". */
  type: string;
  /** Whether the form is closed for submissions. Pass null to clear. */
  is_form_closed?: boolean | null;
  /** Whether anonymous (non-logged-in) submissions are allowed. Pass null to clear. */
  anonymous_submissions?: boolean | null;
  /** Permission level granted to the submitter on the created page after form submission. Pass null to clear. */
  submission_permissions?: "none" | "comment_only" | "reader" | "read_and_write" | "editor" | null;
};

export type FormViewConfigResponse = {
  /** The view configuration type. */
  type: string;
  /** Whether the form is closed for submissions. */
  is_form_closed?: boolean;
  /** Whether anonymous (non-logged-in) submissions are allowed. */
  anonymous_submissions?: boolean;
  /** Permission level granted to the submitter on the created page after form submission. */
  submission_permissions?: "none" | "comment_only" | "reader" | "read_and_write" | "editor";
};

export type FormulaCheckboxSubGroupByRequest = {
  /** The formula result type for grouping. */
  type: string;
  /** Sort order for groups. */
  sort: GroupSortRequest;
};

export type FormulaCheckboxSubGroupByResponse = {
  /** The formula result type for grouping. */
  type: string;
  /** Sort order for groups (only manual for checkbox). */
  sort: GroupSortResponse;
};

export type FormulaDatabasePropertyConfigResponse = {
  /** Always `formula` */
  type: string;
  formula: { expression: string };
};

export type FormulaDateSubGroupByRequest = {
  /** The formula result type for grouping. */
  type: string;
  /** Granularity for date grouping. */
  group_by: "relative" | "day" | "week" | "month" | "year";
  /** Sort order for groups. */
  sort: GroupSortRequest;
  /** Start day of week for week grouping (0 = Sunday, 1 = Monday). */
  start_day_of_week?: 0 | 1;
};

export type FormulaDateSubGroupByResponse = {
  /** The formula result type for grouping. */
  type: string;
  /** Granularity for date grouping. */
  group_by: "relative" | "day" | "week" | "month" | "year";
  /** Sort order for groups. */
  sort: GroupSortResponse;
  /** Start day of week for week grouping (0 = Sunday, 1 = Monday). */
  start_day_of_week?: 0 | 1;
};

export type FormulaGroupByConfigRequest = {
  /** The property type for grouping. */
  type: string;
  /** Property ID of the formula to group by. */
  property_id: string;
  /** Sub-group-by configuration based on the formula result type. */
  group_by: FormulaDateSubGroupByRequest | FormulaTextSubGroupByRequest | FormulaNumberSubGroupByRequest | FormulaCheckboxSubGroupByRequest;
  /** Whether to hide groups that have no items. */
  hide_empty_groups?: boolean;
};

export type FormulaGroupByConfigResponse = {
  /** The property type for grouping. */
  type: string;
  /** Property ID of the formula to group by. */
  property_id: string;
  /** Sub-group-by configuration based on the formula result type. */
  group_by: FormulaSubGroupByResponse;
  /** Property name (convenience field). */
  property_name?: string;
  /** Whether to hide groups that have no items. */
  hide_empty_groups?: boolean;
};

export type FormulaNumberSubGroupByRequest = {
  /** The formula result type for grouping. */
  type: string;
  /** Sort order for groups. */
  sort: GroupSortRequest;
  /** Start of the range for number grouping buckets. */
  range_start?: number;
  /** End of the range for number grouping buckets. */
  range_end?: number;
  /** Size of each bucket in number grouping. Must be greater than 0. */
  range_size?: number;
};

export type FormulaNumberSubGroupByResponse = {
  /** The formula result type for grouping. */
  type: string;
  /** Sort order for groups (ascending or descending only). */
  sort: GroupSortResponse;
  /** How numbers are grouped. "unique" puts each value in its own group. "range" puts values in buckets set by range_start, range_end, and range_size. */
  group_by?: "unique" | "range";
  /** Start of the range for number grouping buckets. */
  range_start?: number;
  /** End of the range for number grouping buckets. */
  range_end?: number;
  /** Size of each bucket in number grouping. Always greater than 0. */
  range_size?: number;
};

export type FormulaPropertyConfigurationRequest = {
  /** Always `formula` */
  type?: string;
  formula: { expression?: string };
};

export type FormulaPropertyFilter = { string: TextPropertyFilter } | { checkbox: CheckboxPropertyFilter } | { number: NumberPropertyFilter } | { date: DatePropertyFilter };

export type FormulaPropertyItemObjectResponse = {
  type: string;
  formula: FormulaPropertyResponse;
  object: string;
  id: string;
};

export type FormulaPropertyResponse = StringFormulaPropertyResponse | DateFormulaPropertyResponse | NumberFormulaPropertyResponse | BooleanFormulaPropertyResponse | UnsupportedFormulaPropertyResponse;

export type FormulaPropertyValueResponse = BooleanFormulaPropertyValueResponse | DateFormulaPropertyValueResponse | NumberFormulaPropertyValueResponse | StringFormulaPropertyValueResponse | UnsupportedFormulaPropertyValueResponse;

export type FormulaSimplePropertyValueResponse = {
  /** Always `formula` */
  type: string;
  formula: FormulaPropertyValueResponse;
};

/** Sub-group-by configuration for formula properties based on result type. */
export type FormulaSubGroupByResponse = FormulaDateSubGroupByResponse | FormulaTextSubGroupByResponse | FormulaNumberSubGroupByResponse | FormulaCheckboxSubGroupByResponse;

export type FormulaTextSubGroupByRequest = {
  /** The formula result type for grouping. */
  type: string;
  /** How to group text values. "exact" = exact match, "alphabet_prefix" = first letter. */
  group_by: "exact" | "alphabet_prefix";
  /** Sort order for groups. */
  sort: GroupSortRequest;
};

export type FormulaTextSubGroupByResponse = {
  /** The formula result type for grouping. */
  type: string;
  /** How to group text values. "exact" = exact match, "alphabet_prefix" = first letter. */
  group_by: "exact" | "alphabet_prefix";
  /** Sort order for groups. */
  sort: GroupSortResponse;
};

export type GalleryViewConfigRequest = {
  /** The view type. Must be "gallery". */
  type: string;
  /** Property visibility and display configuration on gallery cards. Pass null to clear. */
  properties?: (ViewPropertyConfigRequest)[] | null;
  /** Cover image configuration for cards. Pass null to clear. */
  cover?: CoverConfigRequest | null;
  /** Size of the cover image on cards. Pass null to clear. */
  cover_size?: "small" | "medium" | "large" | null;
  /** Aspect ratio mode for cover images. "contain" fits the image, "cover" fills the area. Pass null to clear. */
  cover_aspect?: "contain" | "cover" | null;
  /** Card layout mode. "list" shows full cards, "compact" shows condensed cards. Pass null to clear. */
  card_layout?: "list" | "compact" | null;
};

export type GalleryViewConfigResponse = {
  /** The view configuration type. */
  type: string;
  /** Properties to display on gallery cards. */
  properties?: (ViewPropertyConfigResponse)[];
  /** Grouping configuration. */
  group_by?: GroupByConfigResponse;
  /** Card cover/preview image configuration. */
  cover?: CoverConfigResponse;
  /** Cover image size. */
  cover_size?: "small" | "medium" | "large";
  /** Cover image aspect ratio. */
  cover_aspect?: "contain" | "cover";
  /** Card layout mode (list shows all properties, compact shows inline). */
  card_layout?: "list" | "compact";
};

/** Group-by configuration based on property type. */
export type GroupByConfigRequest = SelectGroupByConfigRequest | StatusGroupByConfigRequest | PersonGroupByConfigRequest | RelationGroupByConfigRequest | DateGroupByConfigRequest | TextGroupByConfigRequest | NumberGroupByConfigRequest | CheckboxGroupByConfigRequest | FormulaGroupByConfigRequest;

/** Group-by configuration based on property type. */
export type GroupByConfigResponse = SelectGroupByConfigResponse | StatusGroupByConfigResponse | PersonGroupByConfigResponse | RelationGroupByConfigResponse | DateGroupByConfigResponse | TextGroupByConfigResponse | NumberGroupByConfigResponse | CheckboxGroupByConfigResponse | FormulaGroupByConfigResponse;

export type GroupFilterOperatorArray = (PropertyOrTimestampFilter | { or: PropertyOrTimestampFilterArray } | { and: PropertyOrTimestampFilterArray })[];

export type GroupObjectRequest = {
  id: IdRequest;
  name?: string | null;
  object?: string;
};

export type GroupObjectResponse = {
  /** The ID of the group. */
  id: IdResponse;
  /** The group object type name. */
  object: string;
  /** The name of the group. */
  name: string | null;
};

export type GroupSortRequest = {
  /** Sort direction for groups. */
  type: "manual" | "ascending" | "descending";
};

export type GroupSortResponse = {
  /** Sort direction for groups. */
  type: "manual" | "ascending" | "descending";
};

export type HeaderContentWithRichTextAndColorRequest = {
  rich_text: (RichTextItemRequest)[];
  color?: ApiColor;
  is_toggleable?: boolean;
};

export type HeaderContentWithRichTextAndColorResponse = {
  rich_text: (RichTextItemResponse)[];
  color: ApiColor;
  is_toggleable: boolean;
};

export type HeaderContentWithSingleLevelOfChildrenRequest = {
  rich_text: (RichTextItemRequest)[];
  color?: ApiColor;
  is_toggleable?: boolean;
  children?: (BlockObjectRequestWithoutChildren)[];
};

export type Heading1BlockObjectResponse = {
  type: string;
  heading_1: HeaderContentWithRichTextAndColorResponse;
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type Heading2BlockObjectResponse = {
  type: string;
  heading_2: HeaderContentWithRichTextAndColorResponse;
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type Heading3BlockObjectResponse = {
  type: string;
  heading_3: HeaderContentWithRichTextAndColorResponse;
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type Heading4BlockObjectResponse = {
  type: string;
  heading_4: HeaderContentWithRichTextAndColorResponse;
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type IconPageIconRequest = {
  /** Always `icon` */
  type?: string;
  /** A Notion native icon, specified by name and optional color. */
  icon: { name: NoticonName; color?: NoticonColor };
};

export type IconPageIconResponse = {
  /** Type of icon. In this case, a Notion native icon. */
  type: string;
  /** The Notion native icon, specified by name and color. */
  icon: NoticonIconResponse;
};

export type IdObjectResponse = {
  id: string;
};

export type IdRequest = string;

export type IdResponse = string;

export type ImageBlockObjectResponse = {
  type: string;
  image: MediaContentWithFileAndCaptionResponse;
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type InitialDataSourceRequest = {
  /** Property schema for the initial data source, if you'd like to create one. */
  properties?: { [key: string]: PropertyConfigurationRequest | undefined };
};

export type InternalFileRequest = {
  url: string;
  expiry_time?: string;
};

export type InternalFileResponse = {
  /** The URL of the file. */
  url: string;
  /** The time when the URL will expire. */
  expiry_time: string;
};

export type InternalOrExternalFileWithNameRequest = { file: InternalFileRequest; name: StringRequest; type?: string } | { external: ExternalFileRequest; name: StringRequest; type?: string };

export type InternalOrExternalFileWithNameResponse = InternalOrExternalFileWithNameResponseCommon & FileInternalOrExternalFileWithNameResponse | ExternalInternalOrExternalFileWithNameResponse;

export type InternalOrExternalFileWithNameResponseCommon = {
  /** The name of the file. */
  name: string;
};

export type LanguageRequest = "abap" | "abc" | "agda" | "arduino" | "ascii art" | "assembly" | "bash" | "basic" | "bnf" | "c" | "c#" | "c++" | "clojure" | "coffeescript" | "coq" | "css" | "dart" | "dhall" | "diff" | "docker" | "ebnf" | "elixir" | "elm" | "erlang" | "f#" | "flow" | "fortran" | "gherkin" | "glsl" | "go" | "graphql" | "groovy" | "haskell" | "hcl" | "html" | "idris" | "java" | "javascript" | "json" | "julia" | "kotlin" | "latex" | "less" | "lisp" | "livescript" | "llvm ir" | "lua" | "makefile" | "markdown" | "markup" | "matlab" | "mathematica" | "mermaid" | "nix" | "notion formula" | "objective-c" | "ocaml" | "pascal" | "perl" | "php" | "plain text" | "powershell" | "prolog" | "protobuf" | "purescript" | "python" | "r" | "racket" | "reason" | "ruby" | "rust" | "sass" | "scala" | "scheme" | "scss" | "shell" | "smalltalk" | "solidity" | "sql" | "swift" | "toml" | "typescript" | "vb.net" | "verilog" | "vhdl" | "visual basic" | "webassembly" | "xml" | "yaml" | "java/c/c++/c#";

export type LastEditedByDatabasePropertyConfigResponse = {
  /** Always `last_edited_by` */
  type: string;
  last_edited_by: EmptyObject;
};

export type LastEditedByPropertyConfigurationRequest = {
  /** Always `last_edited_by` */
  type?: string;
  last_edited_by: EmptyObject;
};

export type LastEditedByPropertyItemObjectResponse = {
  type: string;
  last_edited_by: PartialUserObjectResponse | UserObjectResponse;
  object: string;
  id: string;
};

export type LastEditedBySimplePropertyValueResponse = {
  /** Always `last_edited_by` */
  type: string;
  last_edited_by: UserValueResponse;
};

export type LastEditedTimeDatabasePropertyConfigResponse = {
  /** Always `last_edited_time` */
  type: string;
  last_edited_time: EmptyObject;
};

export type LastEditedTimePropertyConfigurationRequest = {
  /** Always `last_edited_time` */
  type?: string;
  last_edited_time: EmptyObject;
};

export type LastEditedTimePropertyItemObjectResponse = {
  type: string;
  last_edited_time: string;
  object: string;
  id: string;
};

export type LastEditedTimeSimplePropertyValueResponse = {
  /** Always `last_edited_time` */
  type: string;
  last_edited_time: string;
};

export type LastVisitedTimePropertyConfigurationRequest = {
  /** Always `last_visited_time` */
  type?: string;
  last_visited_time: EmptyObject;
};

export type LinkMentionResponse = {
  /** The href of the link mention. */
  href: string;
  /** The title of the link. */
  title?: string;
  /** The description of the link. */
  description?: string;
  /** The author of the link. */
  link_author?: string;
  /** The provider of the link. */
  link_provider?: string;
  /** The thumbnail URL of the link. */
  thumbnail_url?: string;
  /** The icon URL of the link. */
  icon_url?: string;
  /** The iframe URL of the link. */
  iframe_url?: string;
  /** The height of the link preview iframe. */
  height?: number;
  /** The padding of the link preview iframe. */
  padding?: number;
  /** The top padding of the link preview iframe. */
  padding_top?: number;
};

export type LinkPreviewBlockObjectResponse = {
  type: string;
  link_preview: MediaContentWithUrlResponse;
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type LinkPreviewMentionResponse = {
  /** The URL of the link preview mention. */
  url: string;
};

export type LinkToPageBlockObjectResponse = {
  type: string;
  link_to_page: { type: string; page_id: IdRequest } | { type: string; database_id: IdRequest } | { type: string; comment_id: IdRequest };
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type ListViewConfigRequest = {
  /** The view type. Must be "list". */
  type: string;
  /** Property visibility and display configuration. Pass null to clear. */
  properties?: (ViewPropertyConfigRequest)[] | null;
};

export type ListViewConfigResponse = {
  /** The view configuration type. */
  type: string;
  /** Properties to display in list items. */
  properties?: (ViewPropertyConfigResponse)[];
  /** Grouping configuration. */
  group_by?: GroupByConfigResponse;
};

export type LocationPropertyConfigurationRequest = {
  /** Always `location` */
  type?: string;
  location: EmptyObject;
};

export type MapViewConfigRequest = {
  /** The view type. Must be "map". */
  type: string;
  /** Map display height. Pass null to clear. */
  height?: "small" | "medium" | "large" | "extra_large" | null;
  /** Property ID of the location property used to position items on the map. Pass null to clear. */
  map_by?: string | null;
  /** Property visibility and display configuration on map pin cards. Pass null to clear. */
  properties?: (ViewPropertyConfigRequest)[] | null;
};

export type MapViewConfigResponse = {
  /** The view configuration type. */
  type: string;
  /** Map display height. */
  height?: "small" | "medium" | "large" | "extra_large";
  /** Property ID of the location property used to position items on the map. */
  map_by?: string;
  /** Map-by property name (convenience field). */
  map_by_property_name?: string;
  /** Properties to display on map pin cards. */
  properties?: (ViewPropertyConfigResponse)[];
};

export type MediaContentWithFileAndCaptionRequest = { external: ExternalFileRequest; type?: string; caption?: (RichTextItemRequest)[] } | { file_upload: FileUploadIdRequest; type?: string; caption?: (RichTextItemRequest)[] };

export type MediaContentWithFileAndCaptionResponse = ExternalMediaContentWithFileAndCaptionResponse | FileMediaContentWithFileAndCaptionResponse;

export type MediaContentWithFileNameAndCaptionRequest = { external: ExternalFileRequest; type?: string; caption?: (RichTextItemRequest)[]; name?: StringRequest } | { file_upload: FileUploadIdRequest; type?: string; caption?: (RichTextItemRequest)[]; name?: StringRequest };

export type MediaContentWithFileNameAndCaptionResponse = ExternalMediaContentWithFileNameAndCaptionResponse | FileMediaContentWithFileNameAndCaptionResponse;

export type MediaContentWithUrlAndCaptionRequest = {
  url: string;
  caption?: (RichTextItemRequest)[];
};

export type MediaContentWithUrlAndCaptionResponse = {
  url: string;
  caption: (RichTextItemResponse)[];
};

export type MediaContentWithUrlResponse = {
  url: TextRequest;
};

export type MeetingNoteResultResponse = {
  /** Always "block". */
  object: string;
  /** The ID of the meeting note block. */
  id: IdResponse;
  /** Always "meeting_notes". */
  type: string;
  /** Meeting note content fields. */
  meeting_notes: { is_full_page: boolean; title?: (RichTextItemResponse)[]; status?: "transcription_not_started" | "transcription_paused" | "transcription_in_progress" | "transcription_failed" | "summary_in_progress" | "notes_ready"; children?: { summary_block_id?: IdResponse; notes_block_id?: IdResponse; transcript_block_id?: IdResponse }; calendar_event?: { start_time: string; end_time: string; event_id?: string; attendees?: (IdResponse)[] }; recording?: { start_time?: string; end_time?: string } };
  /** ISO-8601 timestamp when this meeting note was created. */
  created_time: string;
  /** ISO-8601 timestamp when this meeting note was last edited. */
  last_edited_time: string;
  /** User who created this meeting note. */
  created_by: PartialUserObjectResponse;
  /** User who last edited this meeting note. */
  last_edited_by: PartialUserObjectResponse;
  /** Whether this block has child blocks. */
  has_children: boolean;
  /** Whether this meeting note is in the trash. */
  in_trash: boolean;
};

export type MeetingNotesBlockObjectResponse = {
  type: string;
  meeting_notes: TranscriptionBlockResponse;
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type MeetingNotesPropertyFilter = {
  /** Which meeting-note property to filter on. Prefer the short names; the schema URI form is accepted for compatibility. */
  property: "title" | "attendees" | "created_time" | "created_by" | "last_edited_time" | "last_edited_by" | "notion://meeting_notes/attendees";
  /** The comparison to apply. Use the arm matching the property's type. */
  filter: { operator: "string_is" | "string_is_not" | "string_contains" | "string_does_not_contain" | "string_starts_with" | "string_ends_with"; value: { type: string; value: string } } | { operator: "person_contains" | "person_does_not_contain"; value: ({ type: string; value: { table: string; id: string } } | { type: string; value: string })[] } | { operator: "date_is" | "date_is_before" | "date_is_after" | "date_is_on_or_before" | "date_is_on_or_after"; value: { type: string; value: "today" | "tomorrow" | "yesterday" | "one_week_ago" | "one_week_from_now" | "one_month_ago" | "one_month_from_now" } | { type: string; value: { type: string; start_date: string } | { type: string; start_date: string; start_time: string; time_zone: string } }; use_end?: boolean } | { operator: "date_is_within" | "date_is_relative_to"; value: { type: string; value: string; direction: "past" | "future"; unit: "year" | "month" | "week" | "day"; count: number } | { type: string; value: string; unit: "year" | "month" | "week" | "day" } | { type: string; value: "this_week" | "the_past_week" | "the_past_month" | "the_past_year" | "the_next_week" | "the_next_month" | "the_next_year" } | { type: string; value: { type: string; start_date?: string; end_date?: string } }; use_end?: boolean } | { operator: "is_empty" | "is_not_empty" };
};

export type MentionRichTextItemRequest = {
  /** Always `mention` */
  type?: string;
  /** Mention objects represent an inline mention of a database, date, link preview mention, page, template mention, or user. A mention is created in the Notion UI when a user types `@` followed by the name of the reference. */
  mention: { type?: string; user: PartialUserObjectRequest } | { type?: string; date: DateRequest } | { type?: string; page: { id: IdRequest } } | { type?: string; database: { id: IdRequest } } | { type?: string; template_mention: TemplateMentionRequest } | { type?: string; custom_emoji: { id: IdRequest; name?: string; url?: string } };
};

export type MentionRichTextItemResponse = {
  /** Always `mention` */
  type: string;
  /** Mention objects represent an inline mention of a database, date, link preview mention, page, template mention, or user. A mention is created in the Notion UI when a user types `@` followed by the name of the reference. */
  mention: { type: string; user: UserValueResponse } | { type: string; date: DateResponse } | { type: string; link_preview: LinkPreviewMentionResponse } | { type: string; link_mention: LinkMentionResponse } | { type: string; page: { id: IdResponse } } | { type: string; database: { id: IdResponse } } | { type: string; template_mention: TemplateMentionResponse } | { type: string; custom_emoji: CustomEmojiResponse };
};

export type MultiSelectDatabasePropertyConfigResponse = {
  /** Always `multi_select` */
  type: string;
  multi_select: { options: (SelectPropertyResponse)[] };
};

export type MultiSelectPropertyConfigurationRequest = {
  /** Always `multi_select` */
  type?: string;
  multi_select: { options?: ({ name: string; color?: SelectColor; description?: string | null })[] };
};

export type MultiSelectPropertyFilter = { contains: StringOrStringArray } | { does_not_contain: StringOrStringArray } | ExistencePropertyFilter;

export type MultiSelectPropertyItemObjectResponse = {
  type: string;
  multi_select: (PartialSelectResponse)[];
  object: string;
  id: string;
};

export type MultiSelectSimplePropertyValueResponse = {
  /** Always `multi_select` */
  type: string;
  multi_select: (PartialSelectPropertyValueResponse)[];
};

export type NonTerminalAsyncTaskStatus = "queued" | "running" | "retrying";

/** One of: `gray`, `lightgray`, `brown`, `yellow`, `orange`, `green`, `blue`, `purple`, `pink`, `red` */
export type NoticonColor = "gray" | "lightgray" | "brown" | "yellow" | "orange" | "green" | "blue" | "purple" | "pink" | "red";

export type NoticonIconResponse = {
  /** The name of the Notion icon (e.g. pizza, meeting, home). See the Notion icon picker for valid names. */
  name: NoticonName;
  /** The color variant of the icon. Valid values: gray, lightgray, brown, yellow, orange, green, blue, purple, pink, red. */
  color: NoticonColor;
};

export type NoticonName = string;

export type NumberDatabasePropertyConfigResponse = {
  /** Always `number` */
  type: string;
  number: { format: NumberFormat };
};

export type NumberFormat = string;

export type NumberFormulaPropertyResponse = {
  type: string;
  number: number | null;
};

export type NumberFormulaPropertyValueResponse = {
  /** Always `number` */
  type: string;
  number: number | null;
};

export type NumberGroupByConfigRequest = {
  /** The property type for grouping. */
  type: string;
  /** Property ID to group by. */
  property_id: string;
  /** Sort order for groups. */
  sort: GroupSortRequest;
  /** Whether to hide groups that have no items. */
  hide_empty_groups?: boolean;
  /** Start of the range for number grouping buckets. */
  range_start?: number;
  /** End of the range for number grouping buckets. */
  range_end?: number;
  /** Size of each bucket in number grouping. Must be greater than 0. */
  range_size?: number;
};

export type NumberGroupByConfigResponse = {
  /** The property type for grouping. */
  type: string;
  /** Property ID to group by. */
  property_id: string;
  /** Sort order for groups (ascending or descending only). */
  sort: GroupSortResponse;
  /** Property name (convenience field). */
  property_name?: string;
  /** Whether to hide groups that have no items. */
  hide_empty_groups?: boolean;
  /** How numbers are grouped. "unique" puts each value in its own group. "range" puts values in buckets set by range_start, range_end, and range_size. */
  group_by?: "unique" | "range";
  /** Start of the range for number grouping buckets. */
  range_start?: number;
  /** End of the range for number grouping buckets. */
  range_end?: number;
  /** Size of each bucket in number grouping. Always greater than 0. */
  range_size?: number;
};

export type NumberPartialRollupValueResponse = {
  /** Always `number` */
  type: string;
  number: number | null;
};

export type NumberPropertyConfigurationRequest = {
  /** Always `number` */
  type?: string;
  number: { format?: NumberFormat };
};

export type NumberPropertyFilter = { equals: number } | { does_not_equal: number } | { greater_than: number } | { less_than: number } | { greater_than_or_equal_to: number } | { less_than_or_equal_to: number } | ExistencePropertyFilter;

export type NumberPropertyItemObjectResponse = {
  type: string;
  number: number | null;
  object: string;
  id: string;
};

export type NumberSimplePropertyValueResponse = {
  /** Always `number` */
  type: string;
  number: number | null;
};

export type NumberedListFormat = "numbers" | "letters" | "roman";

export type NumberedListItemBlockObjectResponse = {
  type: string;
  numbered_list_item: ContentWithRichTextAndColorAndListResponse;
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type PageCoverRequest = FileUploadPageCoverRequest | ExternalPageCoverRequest;

export type PageCoverResponse = FilePageCoverResponse | ExternalPageCoverResponse;

export type PageIconRequest = FileUploadPageIconRequest | EmojiPageIconRequest | ExternalPageIconRequest | CustomEmojiPageIconRequest | IconPageIconRequest;

export type PageIconResponse = EmojiPageIconResponse | FilePageIconResponse | ExternalPageIconResponse | CustomEmojiPageIconResponse | IconPageIconResponse;

export type PageIdCommentParentResponse = {
  /** Always `page_id` */
  type: string;
  page_id: IdResponse;
};

export type PageIdParentForBlockBasedObjectResponse = {
  /** The parent type. */
  type: string;
  /** The ID of the parent page. */
  page_id: IdResponse;
};

export type PageMarkdownResponse = {
  /** The type of object, always 'page_markdown'. */
  object: string;
  /** The ID of the page or block. */
  id: IdResponse;
  /** The page content as Markdown, in the syntax set by `markdown_version`: Notion-flavored Markdown (`v2`, recommended) or enhanced markdown (`v1`, deprecated, the default on `2026-03-11` and older). */
  markdown: string;
  /** Whether the content was truncated due to exceeding the record count limit. */
  truncated: boolean;
  /** Block IDs that could not be loaded (appeared as <unknown> tags in the markdown). Pass these IDs back to this endpoint to fetch their content separately. */
  unknown_block_ids: (IdResponse)[];
  /** Content warnings from a synchronous update. Returned only when there is at least one warning. */
  warnings?: ({ code: string; message: string })[];
};

export type PageObjectResponse = {
  /** The page object type name. */
  object: string;
  /** The ID of the page. */
  id: IdResponse;
  /** Date and time when this page was created. */
  created_time: string;
  /** Date and time when this page was last edited. */
  last_edited_time: string;
  /** Whether the page is in trash. */
  in_trash: boolean;
  /** Whether the page has been archived. */
  is_archived: boolean;
  /** Whether the page is locked from editing in the Notion app UI. */
  is_locked: boolean;
  /** The URL of the Notion page. */
  url: string;
  /** The public URL of the Notion page, if it has been published to the web. */
  public_url: string | null;
  /** Information about the page's parent. */
  parent: ParentForBlockBasedObjectResponse;
  /** Property values of this page. */
  properties: { [key: string]: PagePropertyValueWithIdResponse | undefined };
  /** Page icon. */
  icon: PageIconResponse | null;
  /** Page cover image. */
  cover: PageCoverResponse | null;
  /** User who created the page. */
  created_by: PartialUserObjectResponse;
  /** User who last edited the page. */
  last_edited_by: PartialUserObjectResponse;
  /** Definition and data source bindings for a custom page. */
  custom_page?: CustomBlockConfigurationResponse;
};

export type PageOrDataSourceListResponse = {
  type: string;
  page_or_data_source: EmptyObject;
  object: string;
  next_cursor: string | null;
  has_more: boolean;
  results: (PageObjectResponse | PartialPageObjectResponse | PartialDataSourceObjectResponse | DataSourceObjectResponse)[];
  request_status?: { type: "complete" | "incomplete"; incomplete_reason?: "query_result_limit_reached" };
};

export type PagePositionSchema = { type: string; after_block: { id: IdRequest } } | { type: string } | { type: string };

export type PagePropertiesRequest = { [key: string]: { title: (RichTextItemRequest)[]; type?: string } | { rich_text: (RichTextItemRequest)[]; type?: string } | { number: number | null; type?: string } | { url: TextRequest | null; type?: string } | { select: { id: StringRequest; name?: TextRequest; color?: SelectColor; description?: TextRequest | null } | { name: TextRequest; id?: StringRequest; color?: SelectColor; description?: TextRequest | null } | null; type?: string } | { multi_select: ({ id: StringRequest; name?: TextRequest; color?: SelectColor; description?: TextRequest | null } | { name: TextRequest; id?: StringRequest; color?: SelectColor; description?: TextRequest | null })[]; type?: string } | { people: (PartialUserObjectRequest | GroupObjectRequest)[]; type?: string } | { email: StringRequest | null; type?: string } | { phone_number: StringRequest | null; type?: string } | { date: DateRequest | null; type?: string } | { checkbox: boolean; type?: string } | { relation: (RelationItemPropertyValueResponse)[]; type?: string } | { files: (InternalOrExternalFileWithNameRequest | FileUploadWithOptionalNameRequest)[]; type?: string } | { status: { id: StringRequest; name?: TextRequest; color?: SelectColor; description?: TextRequest | null } | { name: TextRequest; id?: StringRequest; color?: SelectColor; description?: TextRequest | null } | null; type?: string } | { place: { [key: string]: unknown } | null; type?: string } | { verification: { state: string; date?: DateRequest } | { state: string }; type?: string } | undefined };

export type PagePropertyValueWithIdResponse = IdObjectResponse & SimpleOrArrayPropertyValueResponse | PartialRollupPropertyResponse;

export type PageReferenceResponse = {
  /** The object type. */
  object: string;
  /** The object ID. */
  id: IdResponse;
};

/** Controls the notifications Notion sends people about this change. Set mode to "silent" to skip page update notifications, @mention notifications, and notifications to people added to a Person property, or "default" to use the standard behavior. Database automations, reminders, and connection webhooks still work as usual. Page history, page activity, and workspace audit logs still record the change. */
export type PageWriteNotificationsSchema = {
  mode: "default" | "silent";
};

export type ParagraphBlockObjectResponse = {
  type: string;
  paragraph: ContentWithRichTextColorAndIconResponse;
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type ParagraphWithSingleLevelOfChildrenRequest = {
  rich_text: (RichTextItemRequest)[];
  color?: ApiColor;
  icon?: PageIconRequest;
  children?: (BlockObjectRequestWithoutChildren)[];
};

export type ParentForBlockBasedObjectResponse = DatabaseParentResponse | DataSourceParentResponse | PageIdParentForBlockBasedObjectResponse | BlockIdParentForBlockBasedObjectResponse | AgentIdParentForBlockBasedObjectResponse | WorkspaceParentForBlockBasedObjectResponse;

export type ParentOfDataSourceRequest = {
  /** Always `database_id` */
  type?: string;
  /** The ID of the parent database (with or without dashes), for example, 195de9221179449fab8075a27c979105 */
  database_id: IdRequest;
};

/** The parent of the data source. This is typically a database (`database_id`), but for externally synced data sources, can be another data source (`data_source_id`). */
export type ParentOfDataSourceResponse = DatabaseParentResponse | DataSourceParentResponse;

export type ParentOfDatabaseResponse = PageIdParentForBlockBasedObjectResponse | WorkspaceParentForBlockBasedObjectResponse | DatabaseParentResponse | BlockIdParentForBlockBasedObjectResponse;

export type PartialBlockObjectResponse = {
  object: string;
  id: string;
};

export type PartialCommentObjectResponse = {
  /** The comment object type name. */
  object: string;
  /** The ID of the comment. */
  id: IdResponse;
};

export type PartialDataSourceObjectResponse = {
  /** The data source object type name. */
  object: string;
  /** The ID of the data source. */
  id: IdResponse;
  /** The properties schema of the data source. */
  properties: { [key: string]: DatabasePropertyConfigResponse | undefined };
};

export type PartialDataSourceViewObjectResponse = {
  /** The object type name. */
  object: string;
  /** The ID of the view. */
  id: IdResponse;
  /** The parent database of the view. */
  parent: DatabaseParentResponse;
  /** The view type. */
  type: "table" | "board" | "list" | "calendar" | "timeline" | "gallery" | "form" | "chart" | "map" | "dashboard";
};

export type PartialDatabaseObjectResponse = {
  /** The database object type name. */
  object: string;
  /** The ID of the database. */
  id: IdResponse;
};

export type PartialPageObjectResponse = {
  /** The page object type name. */
  object: string;
  /** The ID of the page. */
  id: IdResponse;
};

export type PartialRollupPropertyResponse = {
  /** Always `rollup` */
  type: string;
  rollup: PartialRollupValueResponse;
};

export type PartialRollupValueResponse = PartialRollupValueResponseCommon & NumberPartialRollupValueResponse | DatePartialRollupValueResponse | ArrayPartialRollupValueResponse | UnsupportedPartialRollupValueResponse;

export type PartialRollupValueResponseCommon = {
  /** The function used for the rollup, e.g. count, count_values, percent_not_empty, max. */
  function: RollupFunction;
};

export type PartialSelectPropertyValueResponse = {
  id: string;
  name: string;
  /** One of: `default`, `gray`, `brown`, `orange`, `yellow`, `green`, `blue`, `purple`, `pink`, `red` */
  color: "default" | "gray" | "brown" | "orange" | "yellow" | "green" | "blue" | "purple" | "pink" | "red";
};

export type PartialSelectResponse = {
  id: string;
  name: string;
  color: SelectColor;
};

export type PartialUserObjectRequest = {
  /** The ID of the user. */
  id: IdRequest;
  /** The user object type name. */
  object?: string;
};

export type PartialUserObjectResponse = {
  id: IdResponse;
  /** Always `user` */
  object: string;
};

export type PdfBlockObjectResponse = {
  type: string;
  pdf: MediaContentWithFileAndCaptionResponse;
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type PeopleArrayBasedPropertyValueResponse = {
  /** Always `people` */
  type: string;
  people: (UserValueResponse | GroupObjectResponse)[];
};

export type PeopleDatabasePropertyConfigResponse = {
  /** Always `people` */
  type: string;
  people: EmptyObject;
};

export type PeoplePropertyConfigurationRequest = {
  /** Always `people` */
  type?: string;
  people: EmptyObject;
};

export type PeoplePropertyFilter = { contains: PersonIdOrMe } | { does_not_contain: PersonIdOrMe } | ExistencePropertyFilter;

export type PeoplePropertyItemObjectResponse = {
  type: string;
  people: PartialUserObjectResponse | UserObjectResponse | GroupObjectResponse;
  object: string;
  id: string;
};

export type PersonGroupByConfigRequest = {
  /** The property type for grouping. */
  type: "person" | "created_by" | "last_edited_by";
  /** Property ID to group by. */
  property_id: string;
  /** Sort order for groups. */
  sort: GroupSortRequest;
  /** Whether to hide groups that have no items. */
  hide_empty_groups?: boolean;
};

export type PersonGroupByConfigResponse = {
  /** The property type for grouping. */
  type: "person" | "created_by" | "last_edited_by";
  /** Property ID to group by. */
  property_id: string;
  /** Sort order for groups (only manual supported). */
  sort: GroupSortResponse;
  /** Property name (convenience field). */
  property_name?: string;
  /** Whether to hide groups that have no items. */
  hide_empty_groups?: boolean;
};

export type PersonIdOrMe = IdRequest | string;

export type PersonUserObjectResponse = {
  /** Indicates this user is a person. */
  type: string;
  /** Details about the person, when the `type` of the user is `person`. */
  person: { email?: string; email_verified?: boolean };
};

export type PhoneNumberDatabasePropertyConfigResponse = {
  /** Always `phone_number` */
  type: string;
  phone_number: EmptyObject;
};

export type PhoneNumberPropertyConfigurationRequest = {
  /** Always `phone_number` */
  type?: string;
  phone_number: EmptyObject;
};

export type PhoneNumberPropertyItemObjectResponse = {
  type: string;
  phone_number: string | null;
  object: string;
  id: string;
};

export type PhoneNumberSimplePropertyValueResponse = {
  /** Always `phone_number` */
  type: string;
  phone_number: string | null;
};

export type PlacePropertyConfigurationRequest = {
  /** Always `place` */
  type?: string;
  place: EmptyObject;
};

export type PlacePropertyItemObjectResponse = {
  type: string;
  place: { [key: string]: unknown } | null;
  object: string;
  id: string;
};

export type PlacePropertyValueResponse = {
  lat: number;
  lon: number;
  name?: string | null;
  address?: string | null;
  aws_place_id?: string | null;
  google_place_id?: string | null;
};

export type PlaceSimplePropertyValueResponse = {
  /** Always `place` */
  type: string;
  place: PlacePropertyValueResponse | null;
};

export type PropertyConfigurationRequest = PropertyConfigurationRequestCommon & NumberPropertyConfigurationRequest | FormulaPropertyConfigurationRequest | SelectPropertyConfigurationRequest | MultiSelectPropertyConfigurationRequest | StatusPropertyConfigurationRequest | RelationPropertyConfigurationRequest | RollupPropertyConfigurationRequest | UniqueIdPropertyConfigurationRequest | TitlePropertyConfigurationRequest | RichTextPropertyConfigurationRequest | UrlPropertyConfigurationRequest | PeoplePropertyConfigurationRequest | FilesPropertyConfigurationRequest | EmailPropertyConfigurationRequest | PhoneNumberPropertyConfigurationRequest | DatePropertyConfigurationRequest | CheckboxPropertyConfigurationRequest | CreatedByPropertyConfigurationRequest | CreatedTimePropertyConfigurationRequest | LastEditedByPropertyConfigurationRequest | LastEditedTimePropertyConfigurationRequest | ButtonPropertyConfigurationRequest | LocationPropertyConfigurationRequest | VerificationPropertyConfigurationRequest | LastVisitedTimePropertyConfigurationRequest | PlacePropertyConfigurationRequest;

export type PropertyConfigurationRequestCommon = {
  /** The description of the property. */
  description?: PropertyDescriptionRequest | null;
};

export type PropertyDescriptionRequest = string;

export type PropertyFilter = { title: TextPropertyFilter; property: string; type?: string } | { rich_text: TextPropertyFilter; property: string; type?: string } | { number: NumberPropertyFilter; property: string; type?: string } | { checkbox: CheckboxPropertyFilter; property: string; type?: string } | { select: SelectPropertyFilter; property: string; type?: string } | { multi_select: MultiSelectPropertyFilter; property: string; type?: string } | { status: StatusPropertyFilter; property: string; type?: string } | { date: DatePropertyFilter; property: string; type?: string } | { people: PeoplePropertyFilter; property: string; type?: string } | { files: ExistencePropertyFilter; property: string; type?: string } | { url: TextPropertyFilter; property: string; type?: string } | { email: TextPropertyFilter; property: string; type?: string } | { phone_number: TextPropertyFilter; property: string; type?: string } | { relation: RelationPropertyFilter; property: string; type?: string } | { created_by: PeoplePropertyFilter; property: string; type?: string } | { created_time: DatePropertyFilter; property: string; type?: string } | { last_edited_by: PeoplePropertyFilter; property: string; type?: string } | { last_edited_time: DatePropertyFilter; property: string; type?: string } | { formula: FormulaPropertyFilter; property: string; type?: string } | { unique_id: NumberPropertyFilter; property: string; type?: string } | { rollup: RollupPropertyFilter; property: string; type?: string } | { verification: VerificationPropertyStatusFilter | VerificationPropertyDoesNotEqualFilter; property: string; type?: string };

export type PropertyItemListResponse = PropertyItemPropertyItemListResponse;

export type PropertyItemObjectResponse = NumberPropertyItemObjectResponse | UrlPropertyItemObjectResponse | SelectPropertyItemObjectResponse | MultiSelectPropertyItemObjectResponse | StatusPropertyItemObjectResponse | DatePropertyItemObjectResponse | EmailPropertyItemObjectResponse | PhoneNumberPropertyItemObjectResponse | CheckboxPropertyItemObjectResponse | FilesPropertyItemObjectResponse | CreatedByPropertyItemObjectResponse | CreatedTimePropertyItemObjectResponse | LastEditedByPropertyItemObjectResponse | LastEditedTimePropertyItemObjectResponse | FormulaPropertyItemObjectResponse | ButtonPropertyItemObjectResponse | UniqueIdPropertyItemObjectResponse | VerificationPropertyItemObjectResponse | PlacePropertyItemObjectResponse | TitlePropertyItemObjectResponse | RichTextPropertyItemObjectResponse | PeoplePropertyItemObjectResponse | RelationPropertyItemObjectResponse | RollupPropertyItemObjectResponse;

export type PropertyItemPropertyItemListResponse = {
  type: string;
  property_item: { type: string; title: EmptyObject; next_url: string | null; id: string } | { type: string; rich_text: EmptyObject; next_url: string | null; id: string } | { type: string; people: EmptyObject; next_url: string | null; id: string } | { type: string; relation: EmptyObject; next_url: string | null; id: string } | { type: string; rollup: { type: string; number: number | null; function: RollupFunction } | { type: string; date: DateResponse | null; function: RollupFunction } | { type: string; array: (EmptyObject)[]; function: RollupFunction } | { type: string; unsupported: EmptyObject; function: RollupFunction } | { type: string; incomplete: EmptyObject; function: RollupFunction }; next_url: string | null; id: string };
  object: string;
  next_cursor: string | null;
  has_more: boolean;
  results: (PropertyItemObjectResponse)[];
};

export type PropertyOrTimestampFilter = PropertyFilter | TimestampFilter;

export type PropertyOrTimestampFilterArray = (PropertyOrTimestampFilter)[];

export type PropertySortResponse = {
  /** The name or ID of the property to sort by. */
  property: string;
  /** Sort direction. */
  direction: "ascending" | "descending";
};

export type PublicApiAsyncTaskStatusResultJsonValue = string | number | boolean | null | (PublicApiAsyncTaskStatusResultJsonValue)[] | { [key: string]: PublicApiAsyncTaskStatusResultJsonValue | undefined };

/** A property filter condition. The quick filter key identifies the property. Pass an empty object to add the property to the filter bar without criteria. */
export type QuickFilterConditionRequest = EmptyObject | { title: TextPropertyFilter; type?: string } | { rich_text: TextPropertyFilter; type?: string } | { number: NumberPropertyFilter; type?: string } | { checkbox: CheckboxPropertyFilter; type?: string } | { select: SelectPropertyFilter; type?: string } | { multi_select: MultiSelectPropertyFilter; type?: string } | { status: StatusPropertyFilter; type?: string } | { date: DatePropertyFilter; type?: string } | { people: PeoplePropertyFilter; type?: string } | { files: ExistencePropertyFilter; type?: string } | { url: TextPropertyFilter; type?: string } | { email: TextPropertyFilter; type?: string } | { phone_number: TextPropertyFilter; type?: string } | { relation: RelationPropertyFilter; type?: string } | { created_by: PeoplePropertyFilter; type?: string } | { created_time: DatePropertyFilter; type?: string } | { last_edited_by: PeoplePropertyFilter; type?: string } | { last_edited_time: DatePropertyFilter; type?: string } | { formula: FormulaPropertyFilter; type?: string } | { unique_id: NumberPropertyFilter; type?: string } | { rollup: RollupPropertyFilter; type?: string } | { verification: VerificationPropertyStatusFilter | VerificationPropertyDoesNotEqualFilter; type?: string };

/** A property filter condition. Same shape as a property filter but without the "property" field. For example: { "select": { "equals": "High" } }. An empty object means the quick filter has no criteria yet. */
export type QuickFilterConditionResponse = { [key: string]: unknown };

export type QuoteBlockObjectResponse = {
  type: string;
  quote: ContentWithRichTextAndColorResponse;
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type RelationArrayBasedPropertyValueResponse = {
  /** Always `relation` */
  type: string;
  relation: (RelationItemPropertyValueResponse)[];
  /** Whether the relation has more than 25 page references. Present on page property values; omitted in rollup array elements. */
  has_more?: boolean;
};

export type RelationDatabasePropertyConfigResponse = {
  /** Always `relation` */
  type: string;
  relation: DatabasePropertyRelationConfigResponse;
};

export type RelationGroupByConfigRequest = {
  /** The property type for grouping. */
  type: string;
  /** Property ID to group by. */
  property_id: string;
  /** Sort order for groups. */
  sort: GroupSortRequest;
  /** Whether to hide groups that have no items. */
  hide_empty_groups?: boolean;
};

export type RelationGroupByConfigResponse = {
  /** The property type for grouping. */
  type: string;
  /** Property ID to group by. */
  property_id: string;
  /** Sort order for groups. */
  sort: GroupSortResponse;
  /** Property name (convenience field). */
  property_name?: string;
  /** Whether to hide groups that have no items. */
  hide_empty_groups?: boolean;
};

export type RelationItemPropertyValueResponse = {
  id: IdRequest;
};

export type RelationPropertyConfigurationRequest = {
  /** Always `relation` */
  type?: string;
  relation: { data_source_id: IdRequest } & { type?: string; single_property: EmptyObject } | { type?: string; dual_property: { synced_property_id?: string; synced_property_name?: string } };
};

export type RelationPropertyFilter = { contains: IdRequest } | { does_not_contain: IdRequest } | ExistencePropertyFilter;

export type RelationPropertyItemObjectResponse = {
  type: string;
  relation: { id: string };
  object: string;
  id: string;
};

export type RelativeDateValue = "today" | "tomorrow" | "yesterday" | "one_week_ago" | "one_week_from_now" | "one_month_ago" | "one_month_from_now";

export type RequestStatusResponse = {
  /** Whether the result set is complete or incomplete. `incomplete` means the response does not include all rows that match the query parameters (e.g. due to a server-side pagination depth limit). */
  type: "complete" | "incomplete";
  /** Why the result set is incomplete. Only present when `type` is `incomplete`. */
  incomplete_reason?: string;
};

export type RichTextArrayBasedPropertyValueResponse = {
  /** Always `rich_text` */
  type: string;
  rich_text: (RichTextItemResponse)[];
};

export type RichTextDatabasePropertyConfigResponse = {
  /** Always `rich_text` */
  type: string;
  rich_text: EmptyObject;
};

export type RichTextItemRequest = RichTextItemRequestCommon & TextRichTextItemRequest | MentionRichTextItemRequest | EquationRichTextItemRequest;

export type RichTextItemRequestCommon = {
  /** All rich text objects contain an annotations object that sets the styling for the rich text. */
  annotations?: AnnotationRequest;
};

export type RichTextItemResponse = RichTextItemResponseCommon & TextRichTextItemResponse | MentionRichTextItemResponse | EquationRichTextItemResponse;

export type RichTextItemResponseCommon = {
  /** The plain text content of the rich text object, without any styling. */
  plain_text: string;
  /** A URL that the rich text object links to or mentions. */
  href: string | null;
  /** All rich text objects contain an annotations object that sets the styling for the rich text. */
  annotations: AnnotationResponse;
};

export type RichTextPropertyConfigurationRequest = {
  /** Always `rich_text` */
  type?: string;
  rich_text: EmptyObject;
};

export type RichTextPropertyItemObjectResponse = {
  type: string;
  rich_text: RichTextItemResponse;
  object: string;
  id: string;
};

export type RollupDatabasePropertyConfigResponse = {
  /** Always `rollup` */
  type: string;
  rollup: { function: RollupFunction; rollup_property_name: string; relation_property_name: string; rollup_property_id: string; relation_property_id: string };
};

export type RollupFunction = "count" | "count_values" | "empty" | "not_empty" | "unique" | "show_unique" | "percent_empty" | "percent_not_empty" | "sum" | "average" | "median" | "min" | "max" | "range" | "earliest_date" | "latest_date" | "date_range" | "checked" | "unchecked" | "percent_checked" | "percent_unchecked" | "count_per_group" | "percent_per_group" | "show_original";

export type RollupPropertyConfigurationRequest = {
  /** Always `rollup` */
  type?: string;
  rollup: { function: RollupFunction } & { relation_property_name: string; rollup_property_name: string } | { relation_property_id: string; rollup_property_name: string } | { relation_property_name: string; rollup_property_id: string } | { relation_property_id: string; rollup_property_id: string };
};

export type RollupPropertyFilter = { any: RollupSubfilterPropertyFilter } | { none: RollupSubfilterPropertyFilter } | { every: RollupSubfilterPropertyFilter } | { date: DatePropertyFilter } | { number: NumberPropertyFilter };

export type RollupPropertyItemObjectResponse = {
  type: string;
  rollup: { type: string; number: number | null; function: RollupFunction } | { type: string; date: DateResponse | null; function: RollupFunction } | { type: string; array: (EmptyObject)[]; function: RollupFunction } | { type: string; unsupported: EmptyObject; function: RollupFunction } | { type: string; incomplete: EmptyObject; function: RollupFunction };
  object: string;
  id: string;
};

export type RollupSubfilterPropertyFilter = { rich_text: TextPropertyFilter } | { number: NumberPropertyFilter } | { checkbox: CheckboxPropertyFilter } | { select: SelectPropertyFilter } | { multi_select: MultiSelectPropertyFilter } | { relation: RelationPropertyFilter } | { date: DatePropertyFilter } | { people: PeoplePropertyFilter } | { files: ExistencePropertyFilter } | { status: StatusPropertyFilter };

/** One of: `default`, `gray`, `brown`, `orange`, `yellow`, `green`, `blue`, `purple`, `pink`, `red` */
export type SelectColor = "default" | "gray" | "brown" | "orange" | "yellow" | "green" | "blue" | "purple" | "pink" | "red";

export type SelectDatabasePropertyConfigResponse = {
  /** Always `select` */
  type: string;
  select: { options: (SelectPropertyResponse)[] };
};

export type SelectGroupByConfigRequest = {
  /** The property type for grouping. */
  type: "select" | "multi_select";
  /** Property ID to group by. */
  property_id: string;
  /** Sort order for groups. */
  sort: GroupSortRequest;
  /** Whether to hide groups that have no items. */
  hide_empty_groups?: boolean;
};

export type SelectGroupByConfigResponse = {
  /** The property type for grouping. */
  type: "select" | "multi_select";
  /** Property ID to group by. */
  property_id: string;
  /** Sort order for groups. */
  sort: GroupSortResponse;
  /** Property name (convenience field). */
  property_name?: string;
  /** Whether to hide groups that have no items. */
  hide_empty_groups?: boolean;
};

export type SelectPropertyConfigurationRequest = {
  /** Always `select` */
  type?: string;
  select: { options?: ({ name: string; color?: SelectColor; description?: string | null })[] };
};

export type SelectPropertyFilter = { equals: StringOrStringArray } | { does_not_equal: StringOrStringArray } | ExistencePropertyFilter;

export type SelectPropertyItemObjectResponse = {
  type: string;
  select: PartialSelectResponse | null;
  object: string;
  id: string;
};

export type SelectPropertyResponse = {
  id: string;
  name: string;
  color: SelectColor;
  description: string | null;
};

export type SelectSimplePropertyValueResponse = {
  /** Always `select` */
  type: string;
  select: PartialSelectPropertyValueResponse | null;
};

export type SessionAgentIdFilter = {
  /** Filter sessions by agent_id. */
  property: "agent_id";
  /** An exact string comparison. */
  string: { equals: string };
};

export type SessionEventIdFilter = {
  property: "id";
  string: { equals: string };
};

export type SessionEventInnerNestedFilter = SessionEventIdFilter | SessionEventTypeFilter | SessionEventSequenceFilter | SessionEventTimestampFilter | { and: (SessionEventIdFilter | SessionEventTypeFilter | SessionEventSequenceFilter | SessionEventTimestampFilter)[] } | { or: (SessionEventIdFilter | SessionEventTypeFilter | SessionEventSequenceFilter | SessionEventTimestampFilter)[] };

export type SessionEventNestedFilter = SessionEventIdFilter | SessionEventTypeFilter | SessionEventSequenceFilter | SessionEventTimestampFilter | { and: (SessionEventInnerNestedFilter)[] } | { or: (SessionEventInnerNestedFilter)[] };

export type SessionEventSequenceFilter = {
  property: "sequence";
  number: { greater_than?: number; greater_than_or_equal_to?: number; less_than?: number; less_than_or_equal_to?: number };
};

export type SessionEventTimestampFilter = {
  property: "created_at";
  timestamp: { equals?: string; before?: string; after?: string; on_or_before?: string; on_or_after?: string };
};

export type SessionEventTypeFilter = {
  property: "type";
  event_type: { equals?: "user.message" | "agent.message" | "agent.thinking" | "agent.tool_use" | "agent.tool_result" | "session.status"; in?: ("user.message" | "agent.message" | "agent.thinking" | "agent.tool_use" | "agent.tool_result" | "session.status")[] };
};

export type SessionIdFilter = {
  /** Filter sessions by id. */
  property: "id";
  /** An exact string comparison. */
  string: { equals: string };
};

export type SessionNestedFilter = SessionIdFilter | SessionAgentIdFilter | SessionStatusFilter | SessionTimestampFilter | { and: (SessionIdFilter | SessionAgentIdFilter | SessionStatusFilter | SessionTimestampFilter)[] } | { or: (SessionIdFilter | SessionAgentIdFilter | SessionStatusFilter | SessionTimestampFilter)[] };

export type SessionObjectResponse = {
  /** Always `session` */
  object: string;
  id: string;
  agent_id: string;
  title: string;
  /** One of: `queued`, `in_progress`, `requires_action`, `completed`, `failed`, `canceled`, `terminated` */
  status: "queued" | "in_progress" | "requires_action" | "completed" | "failed" | "canceled" | "terminated";
  created_at: string;
  updated_at: string;
  required_actions?: (SessionRequiredActionResponse)[];
  error?: { code: string; message: string; retryable: boolean };
};

export type SessionRequiredActionResponse = {
  action_id: string;
  title: string;
  options: ({ id: "approve" | "reject"; label: string })[];
};

export type SessionStatusFilter = {
  /** Filter sessions by status. */
  property: "status";
  /** A session status comparison. */
  status: { equals?: "queued" | "in_progress" | "requires_action" | "completed" | "failed" | "canceled" | "terminated"; in?: ("queued" | "in_progress" | "requires_action" | "completed" | "failed" | "canceled" | "terminated")[] };
};

export type SessionTimestampFilter = {
  /** The session timestamp to compare. */
  property: "created_at" | "updated_at";
  /** A timestamp range. */
  timestamp: { before?: string; after?: string; on_or_before?: string; on_or_after?: string };
};

export type SimpleOrArrayPropertyValueResponse = SimplePropertyValueResponse | ArrayBasedPropertyValueResponse;

export type SimplePropertyValueResponse = NumberSimplePropertyValueResponse | UrlSimplePropertyValueResponse | SelectSimplePropertyValueResponse | MultiSelectSimplePropertyValueResponse | StatusSimplePropertyValueResponse | DateSimplePropertyValueResponse | EmailSimplePropertyValueResponse | PhoneNumberSimplePropertyValueResponse | CheckboxSimplePropertyValueResponse | FilesSimplePropertyValueResponse | CreatedBySimplePropertyValueResponse | CreatedTimeSimplePropertyValueResponse | LastEditedBySimplePropertyValueResponse | LastEditedTimeSimplePropertyValueResponse | FormulaSimplePropertyValueResponse | ButtonSimplePropertyValueResponse | UniqueIdSimplePropertyValueResponse | VerificationSimplePropertyValueResponse | PlaceSimplePropertyValueResponse;

export type SinglePropertyDatabasePropertyRelationConfigResponse = {
  /** Always `single_property` */
  type: string;
  single_property: EmptyObject;
};

/** One of: `ascending`, `descending` */
export type SortDirectionRequest = "ascending" | "descending";

export type StatusDatabasePropertyConfigResponse = {
  /** Always `status` */
  type: string;
  status: { default_option: string | null; options: (StatusPropertyResponse)[]; groups: ({ id: string; name: string; color: SelectColor; option_ids: (string)[] })[] };
};

export type StatusGroupByConfigRequest = {
  /** The property type for grouping. */
  type: string;
  /** Property ID to group by. */
  property_id: string;
  /** How to group status values. "group" groups by status group (To Do/In Progress/Done), "option" groups by individual option. */
  group_by: "group" | "option";
  /** Sort order for groups. */
  sort: GroupSortRequest;
  /** Whether to hide groups that have no items. */
  hide_empty_groups?: boolean;
};

export type StatusGroupByConfigResponse = {
  /** The property type for grouping. */
  type: string;
  /** Property ID to group by. */
  property_id: string;
  /** How to group status values. "group" groups by status group (To Do/In Progress/Done), "option" groups by individual option. */
  group_by: "group" | "option";
  /** Sort order for groups. */
  sort: GroupSortResponse;
  /** Property name (convenience field). */
  property_name?: string;
  /** Whether to hide groups that have no items. */
  hide_empty_groups?: boolean;
};

export type StatusGroupNames = StringRequest | (StringRequest)[];

/** One of: `To-do`, `In progress`, `Complete` */
export type StatusOptionGroup = "To-do" | "In progress" | "Complete";

export type StatusOptionRequest = {
  name: string;
  color?: SelectColor;
  description?: string | null;
  group?: StatusOptionGroup;
};

export type StatusOptionRequestArray = (StatusOptionRequest)[];

export type StatusOptionUpdateRequest = StatusOptionUpdateRequestCommon & { name: string; id?: string } | { id: string; name?: string };

export type StatusOptionUpdateRequestArray = (StatusOptionUpdateRequest)[];

export type StatusOptionUpdateRequestCommon = {
  color?: SelectColor;
  description?: string | null;
  group?: StatusOptionGroup;
};

export type StatusPropertyConfigRequest = {
  /** The initial status options. If not provided, defaults are created. */
  options?: StatusOptionRequestArray;
};

export type StatusPropertyConfigUpdateRequest = {
  /** Status options to add or update. Use group to assign an option to To-do, In progress, or Complete. Existing options keep their current group when group is omitted; new options use To-do when present, or the first existing group otherwise. */
  options?: StatusOptionUpdateRequestArray;
};

export type StatusPropertyConfigurationRequest = {
  /** Always `status` */
  type?: string;
  status: StatusPropertyConfigRequest;
};

export type StatusPropertyFilter = StatusValueFilter | ExistencePropertyFilter;

export type StatusPropertyItemObjectResponse = {
  type: string;
  status: PartialSelectResponse | null;
  object: string;
  id: string;
};

export type StatusPropertyResponse = {
  /** The ID of the status option. */
  id: string;
  /** The name of the status option. */
  name: string;
  /** The color of the status option. */
  color: SelectColor;
  /** The description of the status option. */
  description: string | null;
};

export type StatusSimplePropertyValueResponse = {
  /** Always `status` */
  type: string;
  status: PartialSelectPropertyValueResponse | null;
};

/** The group operators match status groups instead of options. They require the `Notion-Beta: status-group-filters-2026-10-06` header. */
export type StatusValueFilter = { equals: StringOrStringArray } | { does_not_equal: StringOrStringArray } | { group_equals: StatusGroupNames } | { group_does_not_equal: StatusGroupNames };

export type StringFormulaPropertyResponse = {
  type: string;
  string: string | null;
};

export type StringFormulaPropertyValueResponse = {
  /** Always `string` */
  type: string;
  string: string | null;
};

export type StringOrStringArray = string | (string)[];

export type StringRequest = string;

export type SubtaskConfigRequest = {
  /** Relation property ID used for parent-child nesting. */
  property_id?: string;
  /** How sub-items are displayed. "show" renders hierarchically with toggles, "hidden" shows parents with a count, "flattened" shows sub-items with a parent indicator, "disabled" turns off sub-item rendering. */
  display_mode?: "show" | "hidden" | "flattened" | "disabled";
  /** Which items are included when filtering. "parents" includes parent items only, "parents_and_subitems" includes both, "subitems" includes sub-items only. */
  filter_scope?: "parents" | "parents_and_subitems" | "subitems";
  /** Property ID of the column showing the sub-item expand/collapse toggle. */
  toggle_column_id?: string;
};

export type SubtaskConfigResponse = {
  /** Relation property ID used for parent-child nesting. */
  property_id?: string;
  /** How sub-items are displayed. "show" renders hierarchically with toggles, "hidden" shows parents with a count, "flattened" shows sub-items with a parent indicator, "disabled" turns off sub-item rendering. */
  display_mode?: "show" | "hidden" | "flattened" | "disabled";
  /** Which items are included when filtering. "parents" includes parent items only, "parents_and_subitems" includes both, "subitems" includes sub-items only. */
  filter_scope?: "parents" | "parents_and_subitems" | "subitems";
  /** Property ID of the column showing the sub-item expand/collapse toggle. */
  toggle_column_id?: string;
};

export type SyncedBlockBlockObjectResponse = {
  type: string;
  synced_block: { synced_from: { [key: string]: unknown } | null };
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type TabBlockObjectResponse = {
  type: string;
  tab: EmptyObject;
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type TabItemRequestWithSingleLevelOfChildren = {
  paragraph: ParagraphWithSingleLevelOfChildrenRequest;
  type?: string;
  object?: string;
};

export type TabItemRequestWithoutChildren = {
  paragraph: ContentWithRichTextColorAndIconRequest;
  type?: string;
  object?: string;
};

export type TabRequestWithNestedTabItemChildren = {
  children: (TabItemRequestWithSingleLevelOfChildren)[];
};

export type TabRequestWithTabItemChildren = {
  children: (TabItemRequestWithoutChildren)[];
};

export type TableBlockObjectResponse = {
  type: string;
  table: ContentWithTableResponse;
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type TableMergedCellResponse = {
  row_index: number;
  column_index: number;
  row_span: number;
  column_span: number;
};

export type TableOfContentsBlockObjectResponse = {
  type: string;
  table_of_contents: { color: ApiColor };
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type TableRequestWithTableRowChildren = {
  table_width: number;
  children: (TableRowRequest)[];
  has_column_header?: boolean;
  has_row_header?: boolean;
};

export type TableRowBlockObjectResponse = {
  type: string;
  table_row: ContentWithTableRowResponse;
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type TableRowRequest = {
  table_row: ContentWithTableRowRequest;
  type?: string;
  object?: string;
};

export type TableViewConfigRequest = {
  /** The view type. Must be "table". */
  type: string;
  /** Property visibility and display configuration. Pass null to clear. */
  properties?: (ViewPropertyConfigRequest)[] | null;
  /** Group-by configuration for the table. Pass null to remove grouping. */
  group_by?: GroupByConfigRequest | null;
  /** Subtask (sub-item) configuration. Pass null to reset subtask config to defaults (which may show subtasks). Use `{ "display_mode": "disabled" }` to explicitly disable subtasks. */
  subtasks?: SubtaskConfigRequest | null;
  /** Whether to wrap cell content in the table. */
  wrap_cells?: boolean;
  /** Index of the last frozen column. Columns up to and including this index are frozen. Use -1 to unfreeze all columns. */
  frozen_column_index?: number;
  /** Whether to show vertical grid lines between columns. */
  show_vertical_lines?: boolean;
};

export type TableViewConfigResponse = {
  /** The view configuration type. */
  type: string;
  /** Columns/properties visible in the table view. */
  properties?: (ViewPropertyConfigResponse)[];
  /** Vertical (row) grouping configuration. */
  group_by?: GroupByConfigResponse;
  /** Sub-item (subtask) display configuration. */
  subtasks?: SubtaskConfigResponse;
  /** Whether to wrap cell content by default. */
  wrap_cells?: boolean;
  /** Index of the last frozen column. Columns up to and including this index are frozen. -1 means no columns are frozen. */
  frozen_column_index?: number;
  /** Whether to show vertical lines between columns. */
  show_vertical_lines?: boolean;
};

export type TemplateBlockObjectResponse = {
  type: string;
  template: { rich_text: (RichTextItemResponse)[] };
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type TemplateMentionDateTemplateMentionRequest = {
  /** Always `template_mention_date` */
  type?: string;
  /** The date of the template mention. */
  template_mention_date: "today" | "now";
};

export type TemplateMentionDateTemplateMentionResponse = {
  /** Always `template_mention_date` */
  type: string;
  /** The date of the template mention. */
  template_mention_date: "today" | "now";
};

export type TemplateMentionRequest = TemplateMentionDateTemplateMentionRequest | TemplateMentionUserTemplateMentionRequest;

export type TemplateMentionResponse = TemplateMentionDateTemplateMentionResponse | TemplateMentionUserTemplateMentionResponse;

export type TemplateMentionUserTemplateMentionRequest = {
  /** Always `template_mention_user` */
  type?: string;
  /** The user of the template mention. */
  template_mention_user: string;
};

export type TemplateMentionUserTemplateMentionResponse = {
  /** Always `template_mention_user` */
  type: string;
  /** The user of the template mention. */
  template_mention_user: string;
};

/** IANA timezone to use when resolving template variables like @now and @today (e.g. 'America/New_York'). Defaults to the authorizing user's timezone for public integrations, or UTC for internal integrations. */
export type TemplateTimezone = string;

export type TextGroupByConfigRequest = {
  /** The property type for grouping. */
  type: "text" | "title" | "url" | "email" | "phone_number";
  /** Property ID to group by. */
  property_id: string;
  /** How to group text values. "exact" = exact match, "alphabet_prefix" = first letter. */
  group_by: "exact" | "alphabet_prefix";
  /** Sort order for groups. */
  sort: GroupSortRequest;
  /** Whether to hide groups that have no items. */
  hide_empty_groups?: boolean;
};

export type TextGroupByConfigResponse = {
  /** The property type for grouping. */
  type: "text" | "title" | "url" | "email" | "phone_number";
  /** Property ID to group by. */
  property_id: string;
  /** How to group text values. "exact" = exact match, "alphabet_prefix" = first letter. */
  group_by: "exact" | "alphabet_prefix";
  /** Sort order for groups. */
  sort: GroupSortResponse;
  /** Property name (convenience field). */
  property_name?: string;
  /** Whether to hide groups that have no items. */
  hide_empty_groups?: boolean;
};

export type TextPropertyFilter = { equals: string } | { does_not_equal: string } | { contains: string } | { does_not_contain: string } | { starts_with: string } | { ends_with: string } | ExistencePropertyFilter;

export type TextRequest = string;

export type TextRichTextItemRequest = {
  /** Always `text` */
  type?: string;
  /** If a rich text object's type value is `text`, then the corresponding text field contains an object including the text content and any inline link. */
  text: { content: string; link?: { url: string } | null };
};

export type TextRichTextItemResponse = {
  /** Always `text` */
  type: string;
  /** If a rich text object's type value is `text`, then the corresponding text field contains an object including the text content and any inline link. */
  text: { content: string; link: { url: string } | null };
};

export type TimeZoneRequest = string;

export type TimelineArrowsByRequest = {
  /** Relation property ID used for dependency arrows, or null to disable arrows. */
  property_id?: string | null;
};

export type TimelineArrowsByResponse = {
  /** Relation property ID used for dependency arrows. */
  property_id?: string | null;
};

export type TimelinePreferenceRequest = {
  /** Zoom level for the timeline. */
  zoom_level: "hours" | "day" | "week" | "bi_week" | "month" | "quarter" | "year" | "5_years";
  /** Timestamp (ms) to center the timeline view on. */
  center_timestamp?: number;
};

export type TimelinePreferenceResponse = {
  /** Zoom level for the timeline. */
  zoom_level: "hours" | "day" | "week" | "bi_week" | "month" | "quarter" | "year" | "5_years";
  /** Center timestamp for the timeline view (Unix timestamp in ms). */
  center_timestamp?: number;
};

export type TimelineViewConfigRequest = {
  /** The view type. Must be "timeline". */
  type: string;
  /** Property ID of the date property used for the start of timeline items. */
  date_property_id: string;
  /** Property ID of the date property used for the end of timeline items. Pass null to clear. */
  end_date_property_id?: string | null;
  /** Property visibility and display configuration on timeline items. Pass null to clear. */
  properties?: (ViewPropertyConfigRequest)[] | null;
  /** Whether to show the table panel alongside the timeline. Pass null to clear. */
  show_table?: boolean | null;
  /** Property configuration for the table panel (when show_table is true). Pass null to clear. */
  table_properties?: (ViewPropertyConfigRequest)[] | null;
  /** Timeline display preferences (zoom level and center position). Pass null to clear. */
  preference?: TimelinePreferenceRequest | null;
  /** Configuration for dependency arrows between timeline items. Pass null to clear. */
  arrows_by?: TimelineArrowsByRequest | null;
  /** Whether to color timeline items by a property. Pass null to clear. */
  color_by?: boolean | null;
};

export type TimelineViewConfigResponse = {
  /** The view configuration type. */
  type: string;
  /** Start date property - required. */
  date_property_id: string;
  /** Start date property name (convenience field). */
  date_property_name?: string;
  /** End date property (optional, for items that span a range). */
  end_date_property_id?: string;
  /** End date property name (convenience field). */
  end_date_property_name?: string;
  /** Properties to display on timeline items. */
  properties?: (ViewPropertyConfigResponse)[];
  /** Grouping configuration. */
  group_by?: GroupByConfigResponse;
  /** Whether to show the table panel alongside the timeline. */
  show_table?: boolean;
  /** Properties to display in the table panel (when show_table is true). */
  table_properties?: (ViewPropertyConfigResponse)[];
  /** Timeline zoom/preference state. */
  preference?: TimelinePreferenceResponse;
  /** Dependency arrows configuration. */
  arrows_by?: TimelineArrowsByResponse;
  /** Whether to color-code items by property. */
  color_by?: boolean;
};

export type TimestampCreatedTimeFilter = {
  created_time: DatePropertyFilter;
  timestamp: string;
  type?: string;
};

export type TimestampFilter = TimestampCreatedTimeFilter | TimestampLastEditedTimeFilter;

export type TimestampLastEditedTimeFilter = {
  last_edited_time: DatePropertyFilter;
  timestamp: string;
  type?: string;
};

export type TimestampSortResponse = {
  /** The timestamp to sort by. */
  timestamp: "created_time" | "last_edited_time";
  /** Sort direction. */
  direction: "ascending" | "descending";
};

export type TitleArrayBasedPropertyValueResponse = {
  /** Always `title` */
  type: string;
  title: (RichTextItemResponse)[];
};

export type TitleDatabasePropertyConfigResponse = {
  /** Always `title` */
  type: string;
  title: EmptyObject;
};

export type TitleObjectResponse = {
  title: string;
};

export type TitlePropertyConfigurationRequest = {
  /** Always `title` */
  type?: string;
  title: EmptyObject;
};

export type TitlePropertyItemObjectResponse = {
  type: string;
  title: RichTextItemResponse;
  object: string;
  id: string;
};

export type ToDoBlockObjectResponse = {
  type: string;
  to_do: { rich_text: (RichTextItemResponse)[]; color: ApiColor; checked: boolean };
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type ToggleBlockObjectResponse = {
  type: string;
  toggle: ContentWithRichTextAndColorResponse;
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type TranscriptionBlockResponse = {
  is_full_page: boolean;
  title?: (RichTextItemResponse)[];
  status?: ApiTranscriptionStatus;
  children?: TranscriptionChildrenResponse;
  calendar_event?: TranscriptionCalendarEventResponse;
  recording?: TranscriptionRecordingResponse;
};

export type TranscriptionCalendarEventResponse = {
  start_time: string;
  end_time: string;
  event_id?: string;
  attendees?: (IdRequest)[];
};

export type TranscriptionChildrenResponse = {
  summary_block_id?: IdRequest;
  notes_block_id?: IdRequest;
  transcript_block_id?: IdRequest;
};

export type TranscriptionRecordingResponse = {
  start_time?: string;
  end_time?: string;
};

export type UniqueIdDatabasePropertyConfigResponse = {
  /** Always `unique_id` */
  type: string;
  unique_id: { prefix: string | null };
};

export type UniqueIdPropertyConfigurationRequest = {
  /** Always `unique_id` */
  type?: string;
  unique_id: { prefix?: string | null };
};

export type UniqueIdPropertyItemObjectResponse = {
  type: string;
  unique_id: { prefix: string | null; number: number | null };
  object: string;
  id: string;
};

export type UniqueIdPropertyValueResponse = {
  prefix: string | null;
  number: number | null;
};

export type UniqueIdSimplePropertyValueResponse = {
  /** Always `unique_id` */
  type: string;
  unique_id: UniqueIdPropertyValueResponse;
};

export type UnsupportedBlockObjectResponse = {
  type: string;
  unsupported: { block_type: string };
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

export type UnsupportedFormulaPropertyResponse = {
  type: string;
  unsupported: EmptyObject;
};

export type UnsupportedFormulaPropertyValueResponse = {
  /** Always `unsupported` */
  type: string;
  unsupported: EmptyObject;
};

export type UnsupportedPartialRollupValueResponse = {
  /** Always `unsupported` */
  type: string;
  unsupported: EmptyObject;
};

export type UpdateEmbedFileUploadRequest = {
  file_upload: FileUploadIdRequest;
  caption?: (RichTextItemRequest)[];
};

export type UpdateMediaContentWithFileAndCaptionRequest = {
  caption?: (RichTextItemRequest)[];
  external?: ExternalFileRequest;
  file_upload?: FileUploadIdRequest;
};

export type UpdateMediaContentWithFileNameAndCaptionRequest = {
  caption?: (RichTextItemRequest)[];
  external?: ExternalFileRequest;
  file_upload?: FileUploadIdRequest;
  name?: StringRequest;
};

export type UpdateMediaContentWithUrlAndCaptionRequest = {
  url?: string;
  caption?: (RichTextItemRequest)[];
};

export type UpdateViewRequest = {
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
};

export type UrlDatabasePropertyConfigResponse = {
  /** Always `url` */
  type: string;
  url: EmptyObject;
};

export type UrlPropertyConfigurationRequest = {
  /** Always `url` */
  type?: string;
  url: EmptyObject;
};

export type UrlPropertyItemObjectResponse = {
  type: string;
  url: string | null;
  object: string;
  id: string;
};

export type UrlSimplePropertyValueResponse = {
  /** Always `url` */
  type: string;
  url: string | null;
};

export type UserObjectResponse = UserObjectResponseCommon & PersonUserObjectResponse | BotUserObjectResponse;

export type UserObjectResponseCommon = {
  /** The ID of the user. */
  id: IdResponse;
  /** The user object type name. */
  object: string;
  /** The name of the user. */
  name: string | null;
  /** The avatar URL of the user. */
  avatar_url: string | null;
  /** The ID of the Custom Agent this bot acts for. Only present when the user is a Custom Agent's bot. */
  agent_id?: IdResponse;
};

export type UserValueResponse = PartialUserObjectResponse | UserObjectResponse;

export type VerificationPropertyConfigurationRequest = {
  /** Always `verification` */
  type?: string;
  verification: EmptyObject;
};

export type VerificationPropertyDoesNotEqualFilter = {
  does_not_equal: "verified" | "expired" | "none";
};

export type VerificationPropertyItemObjectResponse = {
  type: string;
  verification: VerificationPropertyValueResponse | null;
  object: string;
  id: string;
};

export type VerificationPropertyResponse = {
  /** One of: `verified`, `expired` */
  state: "verified" | "expired";
  date: DateResponse | null;
  verified_by: UserValueResponse | null;
};

export type VerificationPropertyStatusFilter = {
  status: "verified" | "expired" | "none";
};

export type VerificationPropertyUnverifiedResponse = {
  /** Always `unverified` */
  state: string;
  date: null;
  verified_by: null;
};

export type VerificationPropertyValueResponse = VerificationPropertyUnverifiedResponse | VerificationPropertyResponse;

export type VerificationSimplePropertyValueResponse = {
  /** Always `verification` */
  type: string;
  verification: VerificationPropertyValueResponse | null;
};

export type VideoBlockObjectResponse = {
  type: string;
  video: MediaContentWithFileAndCaptionResponse;
  parent: ParentForBlockBasedObjectResponse;
  object: string;
  id: string;
  created_time: string;
  created_by: PartialUserObjectResponse;
  last_edited_time: string;
  last_edited_by: PartialUserObjectResponse;
  has_children: boolean;
  in_trash: boolean;
};

/** View configuration, discriminated by the type field. */
export type ViewConfigRequest = TableViewConfigRequest | BoardViewConfigRequest | CalendarViewConfigRequest | TimelineViewConfigRequest | GalleryViewConfigRequest | ListViewConfigRequest | MapViewConfigRequest | FormViewConfigRequest | ChartViewConfigRequest;

/** View configuration, typed by view type (table, board, calendar, etc.). */
export type ViewConfigResponse = TableViewConfigResponse | BoardViewConfigResponse | CalendarViewConfigResponse | TimelineViewConfigResponse | GalleryViewConfigResponse | ListViewConfigResponse | MapViewConfigResponse | FormViewConfigResponse | ChartViewConfigResponse | DashboardViewConfigResponse;

/** A property filter, timestamp filter, or compound and/or filter. */
export type ViewFilterRequest = { or: GroupFilterOperatorArray } | { and: GroupFilterOperatorArray } | PropertyFilter | TimestampFilter;

/** Filter for the view. Can be a property filter (filter by property value), timestamp filter (filter by created_time or last_edited_time), or compound filter (combine filters with and/or logic). Compound filters support up to 2 levels of nesting. */
export type ViewFilterResponse = ViewPropertyFilterResponse | ViewTimestampFilterResponse | { or?: (ViewNestedFilterResponse)[]; and?: (ViewNestedFilterResponse)[] };

/** A filter that can be a property filter, timestamp filter, or nested compound filter. */
export type ViewNestedFilterResponse = ViewPropertyFilterResponse | ViewTimestampFilterResponse | { or?: (ViewPropertyFilterResponse | ViewTimestampFilterResponse)[]; and?: (ViewPropertyFilterResponse | ViewTimestampFilterResponse)[] };

/** Position of the new view in the database's view tab bar. */
export type ViewPositionRequest = { type: string } | { type: string } | { type: string; view_id: IdRequest };

export type ViewPropertyConfigRequest = {
  /** Property ID (stable identifier). */
  property_id: string;
  /** Whether this property is visible in the view. */
  visible?: boolean;
  /** Width of the property column in pixels (table view only). */
  width?: number;
  /** Whether to wrap content in this property cell/card. */
  wrap?: boolean;
  /** How to display status properties (select dropdown or checkbox). */
  status_show_as?: "select" | "checkbox";
  /** Property width mode in compact card layouts (board/gallery). */
  card_property_width_mode?: "full_line" | "inline";
  /** Date display format (date properties only). */
  date_format?: "full" | "short" | "month_day_year" | "day_month_year" | "year_month_day" | "relative";
  /** Time display format (date properties only). */
  time_format?: "12_hour" | "24_hour" | "hidden";
};

export type ViewPropertyConfigResponse = {
  /** Property ID (stable identifier). */
  property_id: string;
  /** Property name (convenience field, not stable across renames). */
  property_name?: string;
  /** Whether this property is visible in the view. */
  visible?: boolean;
  /** Width of the property column in pixels (table view only). */
  width?: number;
  /** Whether to wrap content in this property cell/card. */
  wrap?: boolean;
  /** How to display status properties (as select dropdown or checkbox). */
  status_show_as?: "select" | "checkbox";
  /** Property width mode in compact card layouts (board/gallery). */
  card_property_width_mode?: "full_line" | "inline";
  /** Date display format (date properties only). "full" = localized full date, "short" = month and day, "month_day_year" = MM/DD/YYYY, "day_month_year" = DD/MM/YYYY, "year_month_day" = YYYY/MM/DD, "relative" = relative dates. */
  date_format?: "full" | "short" | "month_day_year" | "day_month_year" | "year_month_day" | "relative";
  /** Time display format (date properties only). "12_hour" = 12-hour clock with AM/PM, "24_hour" = 24-hour clock, "hidden" = hide time. */
  time_format?: "12_hour" | "24_hour" | "hidden";
};

/** A filter condition on a specific property. The property field specifies which property to filter, and an additional field specifies the filter type and condition (e.g., title, rich_text, number, checkbox, select, multi_select, date, people, files, relation, formula, rollup, etc.). */
export type ViewPropertyFilterResponse = {
  /** The name or ID of the property to filter on. */
  property: string;
  [key: string]: unknown;
};

export type ViewPropertySortRequest = {
  /** Property name or ID to sort by. */
  property: string;
  /** Sort direction. */
  direction: SortDirectionRequest;
};

export type ViewPropertySortsRequest = (ViewPropertySortRequest)[];

export type ViewQueryResponse = {
  /** The object type. */
  object: string;
  /** The query ID. */
  id: IdResponse;
  /** The view this query was executed against. */
  view_id: IdResponse;
  /** When the cached query results expire. */
  expires_at: string;
  /** Total number of results in the query. */
  total_count: number;
  /** The page results for this page. */
  results: (PageReferenceResponse)[];
  /** Cursor for the next page of results. */
  next_cursor: IdResponse | null;
  /** Whether there are more results. */
  has_more: boolean;
  /** Set to `{ type: 'incomplete', incomplete_reason: 'query_result_limit_reached' }` when the view's underlying data source has more rows matching this query than the server-side pagination depth limit allows. */
  request_status?: RequestStatusResponse;
};

/** Sort by property name or ID, or by timestamp. */
export type ViewSortRequest = { property: string; direction: "ascending" | "descending" } | { timestamp: "created_time" | "last_edited_time"; direction: "ascending" | "descending" };

/** Sort for the view. Can sort by property or timestamp. */
export type ViewSortResponse = PropertySortResponse | TimestampSortResponse;

export type ViewSortsRequest = (ViewSortRequest)[];

/** A filter condition on a timestamp (created_time or last_edited_time). The timestamp field specifies which timestamp, and a matching field contains the date filter condition. */
export type ViewTimestampFilterResponse = {
  /** The timestamp to filter on. */
  timestamp: "created_time" | "last_edited_time";
  [key: string]: unknown;
};

/** One of: `table`, `board`, `list`, `calendar`, `timeline`, `gallery`, `form`, `chart`, `map`, `dashboard` */
export type ViewTypeRequest = "table" | "board" | "list" | "calendar" | "timeline" | "gallery" | "form" | "chart" | "map" | "dashboard";

/** Where to place the new widget in the dashboard. "new_row" creates a new row, "existing_row" adds to an existing row side-by-side with other widgets. */
export type WidgetPlacementRequest = { type: string; row_index?: number } | { type: string; row_index: number };

export type WorkspaceParentForBlockBasedObjectResponse = {
  /** The parent type. */
  type: string;
  /** Always true for workspace parent. */
  workspace: boolean;
};
