export type ApiError = {
  /** A human-readable explanation of the error. Its wording can change, so don't match on it. */
  message: string;
  /** The broad category of the error. */
  type: string;
};

/** Specifies who can invoke a tool.  Values:     direct: The model can call this tool directly.     code_execution_20250825: The tool can be called from the code execution environment (v1).     code_execution_20260120: The tool can be called from the code execution environment (v2 with persistence).     code_execution_20260521: The tool can be called from the code execution environment (v2 with persistence). */
export type AllowedCaller = "direct" | "code_execution_20250825" | "code_execution_20260120" | "code_execution_20260521";

export type AssistantInputMessage = {
  content: InputMessageContent;
  role: string;
};

export type AuthenticationError = {
  /** A human-readable explanation of the error. Its wording can change, so don't match on it. */
  message: string;
  /** The broad category of the error. */
  type: string;
};

export type Base64ImageSource = {
  data: string;
  media_type: "image/jpeg" | "image/png" | "image/gif" | "image/webp";
  type: string;
};

export type Base64PdfSource = {
  data: string;
  media_type: string;
  type: string;
};

export type BashCodeExecutionToolResultErrorCode = "invalid_tool_input" | "unavailable" | "too_many_requests" | "execution_time_exceeded" | "output_file_too_large";

export type BashTool20250124 = {
  allowed_callers?: (AllowedCaller)[];
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  /** If true, tool will not be included in initial system prompt. Only loaded when returned via tool_reference from tool search. */
  defer_loading?: boolean;
  input_examples?: ({ [key: string]: JsonValue | undefined })[];
  /** Name of the tool.  This is how the tool will be called by the model and in `tool_use` blocks. */
  name: string;
  /** When true, guarantees schema validation on tool names and inputs */
  strict?: boolean;
  type: string;
};

export type BillingError = {
  /** A human-readable explanation of the error. Its wording can change, so don't match on it. */
  message: string;
  /** The broad category of the error. */
  type: string;
};

export type BodyCreateSkillV1SkillsPost = {
  /** Files to upload for the skill.  All files must be in the same top-level directory and must include a SKILL.md file at the root of that directory. */
  files: (string)[];
  /** Human-readable, single-line label for the Skill. Maximum 255 characters. Always set: derived from the SKILL.md frontmatter `name` when omitted at creation. Not unique. */
  display_name?: string | null;
};

export type BodyCreateSkillVersionV1SkillsSkillIdVersionsPost = {
  /** Files to upload for the skill.  All files must be in the same top-level directory and must include a SKILL.md file at the root of that directory. */
  files: (string)[];
};

/** ``close_tab``'s config overrides. */
export type BrowserCloseTabConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``double_click``'s config overrides. */
export type BrowserDoubleClickConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``file_upload``'s config overrides. */
export type BrowserFileUploadConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``find``'s config overrides. */
export type BrowserFindConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``form_input``'s config overrides. */
export type BrowserFormInputConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``get_page_text``'s config overrides. */
export type BrowserGetPageTextConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``hold_key``'s config overrides. */
export type BrowserHoldKeyConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``hover``'s config overrides. */
export type BrowserHoverConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``javascript_exec``'s config overrides. */
export type BrowserJavascriptExecConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``key``'s config overrides. */
export type BrowserKeyConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``left_click``'s config overrides. */
export type BrowserLeftClickConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``left_click_drag``'s config overrides. */
export type BrowserLeftClickDragConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``left_mouse_down``'s config overrides. */
export type BrowserLeftMouseDownConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``left_mouse_up``'s config overrides. */
export type BrowserLeftMouseUpConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``list_tabs``'s config overrides. */
export type BrowserListTabsConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``middle_click``'s config overrides. */
export type BrowserMiddleClickConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``mouse_move``'s config overrides. */
export type BrowserMouseMoveConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``navigate``'s config overrides. */
export type BrowserNavigateConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``new_tab``'s config overrides. */
export type BrowserNewTabConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``read_console``'s config overrides. */
export type BrowserReadConsoleConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``read_network``'s config overrides. */
export type BrowserReadNetworkConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``read_page``'s config overrides. */
export type BrowserReadPageConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``right_click``'s config overrides. */
export type BrowserRightClickConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``screenshot``'s config overrides. */
export type BrowserScreenshotConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``scroll``'s config overrides. */
export type BrowserScrollConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``scroll_to``'s config overrides. */
export type BrowserScrollToConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** A file download that finished during this call, reported with the same `download_id` as its `download_started` — or without a prior `download_started`, when the download finished during the call that started it (at most one state change per `download_id` per result). */
export type BrowserStateChangeDownloadCompleted = {
  /** The caller-assigned identifier for this download, stable across the state changes reporting it. */
  download_id: string;
  /** Where the executor saved the file, on the executor's filesystem. Only included when another tool in the same environment can read the file at that path. */
  path?: string | null;
  /** The completed download's size. */
  size_bytes?: number | null;
  type: string;
  /** The final post-redirect URL the download was served from. */
  url: string;
};

/** A file download that failed — or was cancelled — during this call. */
export type BrowserStateChangeDownloadFailed = {
  /** The caller-assigned identifier for this download, stable across the state changes reporting it. */
  download_id: string;
  /** The failure or cancellation detail, when known. */
  error?: string | null;
  type: string;
  /** The final post-redirect URL the download was served from. */
  url: string;
};

/** A file download that started during this call. */
export type BrowserStateChangeDownloadStarted = {
  /** The caller-assigned identifier for this download, stable across the state changes reporting it. */
  download_id: string;
  type: string;
  /** The final post-redirect URL the download was served from. */
  url: string;
};

/** A tab this call's execution opened that remains open at its end — the creation delta of the `tabs` inventory, not an event log.  Carries only the `tab_id`; the tab's `title` and `url` live on its `tabs` entry, which must include the same `tab_id`. A tab opened during a failed call gets no deferred `tab_opened`; it simply appears in the next result's `tabs` inventory. */
export type BrowserStateChangeTabOpened = {
  /** The `tab_id` of the opened tab, present in `tabs`. */
  tab_id: string;
  type: string;
};

/** One open browser tab reported in a `browser_state` block's `tabs` inventory.  `tab_id` is the caller-assigned identifier for the tab; `title` and `url` describe the page the tab is currently showing and may be empty strings (a blank tab legitimately has both empty). `active` marks the tab that is active after this call; whenever `tabs` is non-empty, exactly one entry is marked. */
export type BrowserStateTabEntry = {
  /** Whether this tab is the active tab after this call. Whenever `tabs` is non-empty, exactly one entry is marked `active: true`. */
  active?: boolean;
  /** The caller-assigned identifier for this tab, unique within the inventory. */
  tab_id: string;
  /** The title of the page the tab is showing. May be empty. */
  title: string;
  /** The URL of the page the tab is showing. May be empty. */
  url: string;
};

/** ``switch_tab``'s config overrides. */
export type BrowserSwitchTabConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** Per-member configuration for ``browser_toolset_20260801``: one optional field per member tool, keyed by the member name — the same name the member's ``tool_use`` blocks carry. Every member is an accepted key, and a member's defaults apply wherever its key is absent. Unknown keys are rejected: the field set is this toolset version's complete member set. */
export type BrowserToolsetConfigs = {
  close_tab?: BrowserCloseTabConfig | null;
  double_click?: BrowserDoubleClickConfig | null;
  file_upload?: BrowserFileUploadConfig | null;
  find?: BrowserFindConfig | null;
  form_input?: BrowserFormInputConfig | null;
  get_page_text?: BrowserGetPageTextConfig | null;
  hold_key?: BrowserHoldKeyConfig | null;
  hover?: BrowserHoverConfig | null;
  javascript_exec?: BrowserJavascriptExecConfig | null;
  key?: BrowserKeyConfig | null;
  left_click?: BrowserLeftClickConfig | null;
  left_click_drag?: BrowserLeftClickDragConfig | null;
  left_mouse_down?: BrowserLeftMouseDownConfig | null;
  left_mouse_up?: BrowserLeftMouseUpConfig | null;
  list_tabs?: BrowserListTabsConfig | null;
  middle_click?: BrowserMiddleClickConfig | null;
  mouse_move?: BrowserMouseMoveConfig | null;
  navigate?: BrowserNavigateConfig | null;
  new_tab?: BrowserNewTabConfig | null;
  read_console?: BrowserReadConsoleConfig | null;
  read_network?: BrowserReadNetworkConfig | null;
  read_page?: BrowserReadPageConfig | null;
  right_click?: BrowserRightClickConfig | null;
  screenshot?: BrowserScreenshotConfig | null;
  scroll?: BrowserScrollConfig | null;
  scroll_to?: BrowserScrollToConfig | null;
  switch_tab?: BrowserSwitchTabConfig | null;
  triple_click?: BrowserTripleClickConfig | null;
  type?: BrowserTypeConfig | null;
  wait?: BrowserWaitConfig | null;
  zoom?: BrowserZoomConfig | null;
};

/** The browser toolset: a single ``tools[]`` entry (carrying no ``name``) that declares the browser tool family. The model is served the family's tool with any members disabled via ``configs`` removed from its schema. */
export type BrowserToolset20260801 = {
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  /** Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent. */
  configs?: BrowserToolsetConfigs | null;
  type: string;
};

/** ``triple_click``'s config overrides. */
export type BrowserTripleClickConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``type``'s config overrides. */
export type BrowserTypeConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``wait``'s config overrides. */
export type BrowserWaitConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``zoom``'s config overrides. */
export type BrowserZoomConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

export type CacheControlEphemeral = {
  /** The time-to-live for the cache control breakpoint.  This may be one the following values: - `5m`: 5 minutes - `1h`: 1 hour  Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details. */
  ttl?: "5m" | "1h";
  type: string;
};

export type CacheCreation = {
  /** The number of input tokens used to create the 1 hour cache entry. */
  ephemeral_1h_input_tokens: number;
  /** The number of input tokens used to create the 5 minute cache entry. */
  ephemeral_5m_input_tokens: number;
};

/** A `cache_miss_reason` for a request whose `messages` differ from the previous request's in an earlier entry, instead of only having entries appended. The `model`, `system`, and `tools` match.  See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics#cache-miss-reason-types) to learn what to change for each reason. */
export type CacheMissMessagesChanged = {
  /** Approximate number of input tokens that would have been read from cache had the prefix matched the previous request. */
  cache_missed_input_tokens: number;
  type: string;
};

/** A `cache_miss_reason` for a request whose `model` or `speed` differs from the previous request's.  See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics#cache-miss-reason-types) to learn what to change for each reason. */
export type CacheMissModelChanged = {
  /** Approximate number of input tokens that would have been read from cache had the prefix matched the previous request. */
  cache_missed_input_tokens: number;
  type: string;
};

/** A `cache_miss_reason` for when the API doesn't have a stored record of the request that `diagnostics.previous_message_id` references.  This doesn't mean that this request changed.  See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics#cache-miss-reason-types) to learn what to change for each reason. */
export type CacheMissPreviousMessageNotFound = {
  type: string;
};

export type CacheMissReason = CacheMissModelChanged | CacheMissSystemChanged | CacheMissToolsChanged | CacheMissMessagesChanged | CacheMissPreviousMessageNotFound | CacheMissUnavailable;

/** A `cache_miss_reason` for a request whose `system` differs from the previous request's.  See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics#cache-miss-reason-types) to learn what to change for each reason. */
export type CacheMissSystemChanged = {
  /** Approximate number of input tokens that would have been read from cache had the prefix matched the previous request. */
  cache_missed_input_tokens: number;
  type: string;
};

/** A `cache_miss_reason` for a request whose `tools` differ from the previous request's, for example because tools were added, removed, or reordered.  See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics#cache-miss-reason-types) to learn what to change for each reason. */
export type CacheMissToolsChanged = {
  /** Approximate number of input tokens that would have been read from cache had the prefix matched the previous request. */
  cache_missed_input_tokens: number;
  type: string;
};

/** A `cache_miss_reason` for when the API can't give a diagnosis. The request itself was processed normally.  This includes a request whose `model`, `system`, and `tools` match the previous request's but whose other prompt-affecting parameters, such as `thinking` or `tool_choice`, differ.  See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics#cache-miss-reason-types) to learn what to change for each reason. */
export type CacheMissUnavailable = {
  type: string;
};

export type CanceledResult = {
  type: string;
};

/** Indicates whether a capability is supported. */
export type CapabilitySupport = {
  /** Whether this capability is supported by the model. */
  supported: boolean;
};

export type CodeExecutionToolResultErrorCode = "invalid_tool_input" | "unavailable" | "too_many_requests" | "execution_time_exceeded";

export type CodeExecutionTool20250522 = {
  allowed_callers?: (AllowedCaller)[];
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  /** If true, tool will not be included in initial system prompt. Only loaded when returned via tool_reference from tool search. */
  defer_loading?: boolean;
  /** Name of the tool.  This is how the tool will be called by the model and in `tool_use` blocks. */
  name: string;
  /** When true, guarantees schema validation on tool names and inputs */
  strict?: boolean;
  type: string;
};

export type CodeExecutionTool20250825 = {
  allowed_callers?: (AllowedCaller)[];
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  /** If true, tool will not be included in initial system prompt. Only loaded when returned via tool_reference from tool search. */
  defer_loading?: boolean;
  /** Name of the tool.  This is how the tool will be called by the model and in `tool_use` blocks. */
  name: string;
  /** When true, guarantees schema validation on tool names and inputs */
  strict?: boolean;
  type: string;
};

/** A `tools` entry for the code execution tool, version `code_execution_20260120`. It adds REPL state persistence to version `code_execution_20250825`.  REPL state persistence applies with programmatic tool calling. With it, the Python interpreter state, such as variable bindings, persists across requests that reuse the container.  See the [code execution tool guide](https://platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool#tool-versions) to learn what each tool version adds. */
export type CodeExecutionTool20260120 = {
  allowed_callers?: (AllowedCaller)[];
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  /** If true, tool will not be included in initial system prompt. Only loaded when returned via tool_reference from tool search. */
  defer_loading?: boolean;
  /** Name of the tool.  This is how the tool will be called by the model and in `tool_use` blocks. */
  name: string;
  /** When true, guarantees schema validation on tool names and inputs */
  strict?: boolean;
  type: string;
};

/** Code execution tool with REPL state persistence. */
export type CodeExecutionTool20260521 = {
  allowed_callers?: (AllowedCaller)[];
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  /** If true, tool will not be included in initial system prompt. Only loaded when returned via tool_reference from tool search. */
  defer_loading?: boolean;
  /** Name of the tool.  This is how the tool will be called by the model and in `tool_use` blocks. */
  name: string;
  /** When true, guarantees schema validation on tool names and inputs */
  strict?: boolean;
  type: string;
};

/** ``cursor_position``'s config overrides. */
export type ComputerCursorPositionConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``double_click``'s config overrides. */
export type ComputerDoubleClickConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``hold_key``'s config overrides. */
export type ComputerHoldKeyConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``key``'s config overrides. */
export type ComputerKeyConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``left_click``'s config overrides. */
export type ComputerLeftClickConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``left_click_drag``'s config overrides. */
export type ComputerLeftClickDragConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``left_mouse_down``'s config overrides. */
export type ComputerLeftMouseDownConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``left_mouse_up``'s config overrides. */
export type ComputerLeftMouseUpConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``middle_click``'s config overrides. */
export type ComputerMiddleClickConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``mouse_move``'s config overrides. */
export type ComputerMouseMoveConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``right_click``'s config overrides. */
export type ComputerRightClickConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``screenshot``'s config overrides. */
export type ComputerScreenshotConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``scroll``'s config overrides. */
export type ComputerScrollConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** Per-member configuration for ``computer_toolset_20260801``: one optional field per member tool, keyed by the member name — the same name the member's ``tool_use`` blocks carry. Every member is an accepted key, and a member's defaults apply wherever its key is absent. Unknown keys are rejected: the field set is this toolset version's complete member set. */
export type ComputerToolsetConfigs = {
  cursor_position?: ComputerCursorPositionConfig | null;
  double_click?: ComputerDoubleClickConfig | null;
  hold_key?: ComputerHoldKeyConfig | null;
  key?: ComputerKeyConfig | null;
  left_click?: ComputerLeftClickConfig | null;
  left_click_drag?: ComputerLeftClickDragConfig | null;
  left_mouse_down?: ComputerLeftMouseDownConfig | null;
  left_mouse_up?: ComputerLeftMouseUpConfig | null;
  middle_click?: ComputerMiddleClickConfig | null;
  mouse_move?: ComputerMouseMoveConfig | null;
  right_click?: ComputerRightClickConfig | null;
  screenshot?: ComputerScreenshotConfig | null;
  scroll?: ComputerScrollConfig | null;
  triple_click?: ComputerTripleClickConfig | null;
  type?: ComputerTypeConfig | null;
  wait?: ComputerWaitConfig | null;
  zoom?: ComputerZoomConfig | null;
};

/** The computer toolset: a single ``tools[]`` entry (carrying no ``name``) that declares the computer tool family. The model is served the family's tool with any members disabled via ``configs`` removed from its schema. Every member is enabled by default, zoom included. The single-tool options ``display_number`` and ``enable_zoom`` are not fields of a toolset entry — it carries only ``type``, ``configs``, and ``cache_control``; zoom is controlled via ``configs.zoom.enabled``. */
export type ComputerToolset20260801 = {
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  /** Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent. */
  configs?: ComputerToolsetConfigs | null;
  type: string;
};

/** ``triple_click``'s config overrides. */
export type ComputerTripleClickConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``type``'s config overrides. */
export type ComputerTypeConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``wait``'s config overrides. */
export type ComputerWaitConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** ``zoom``'s config overrides. */
export type ComputerZoomConfig = {
  /** Defer loading for this member. Must resolve to the same value on every enabled member of the toolset. */
  defer_loading?: boolean | null;
  /** Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema. */
  enabled?: boolean | null;
};

/** Information about the container used in the request (for the code execution tool) */
export type Container = {
  /** The time at which the container will expire. */
  expires_at: string;
  /** Identifier for the container used in this request */
  id: string;
  /** Skills loaded in the container */
  skills: (ContainerSkill)[] | null;
};

/** Container parameters with skills to be loaded. */
export type ContainerParams = {
  /** Container id */
  id?: string | null;
  /** List of skills to load in the container */
  skills?: (SkillParams)[] | null;
};

/** A skill that was loaded in a container (response model). */
export type ContainerSkill = {
  /** Skill ID */
  skill_id: string;
  /** Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined) */
  type: "anthropic" | "custom";
  /** The resolved version: a skill version ID for custom skills. */
  version: string;
};

export type ContentBlock = ResponseTextBlock | ResponseThinkingBlock | ResponseRedactedThinkingBlock | ResponseToolUseBlock | ResponseServerToolUseBlock | ResponseWebSearchToolResultBlock | ResponseWebFetchToolResultBlock | ResponseCodeExecutionToolResultBlock | ResponseBashCodeExecutionToolResultBlock | ResponseTextEditorCodeExecutionToolResultBlock | ResponseToolSearchToolResultBlock | ResponseContainerUploadBlock;

export type ContentBlockSource = {
  content: string | (RequestTextBlock | RequestImageBlock)[];
  type: string;
};

/** Context management capability details. */
export type ContextManagementCapability = {
  /** Whether the clear_thinking_20251015 strategy is supported. */
  clear_thinking_20251015: CapabilitySupport | null;
  /** Whether the clear_tool_uses_20250919 strategy is supported. */
  clear_tool_uses_20250919: CapabilitySupport | null;
  /** Whether the compact_20260112 strategy is supported. */
  compact_20260112: CapabilitySupport | null;
  /** Whether this capability is supported by the model. */
  supported: boolean;
};

export type CountMessageTokensParams = {
  /** Top-level cache control automatically applies a cache_control marker to the last cacheable block in the request. */
  cache_control?: CacheControlEphemeral | null;
  /** Input messages.  Our models are trained to operate on alternating `user` and `assistant` conversational turns. When creating a new `Message`, you specify the prior conversational turns with the `messages` parameter, and the model then generates the next `Message` in the conversation. Consecutive `user` or `assistant` turns in your request will be combined into a single turn.  Each input message must be an object with a `role` and `content`. You can specify a single `user`-role message, or you can include multiple `user` and `assistant` messages.  If the final message uses the `assistant` role, the response content will continue immediately from the content in that message. This can be used to constrain part of the model's response. This is called prefill. On models that don't support prefill, creating a message that ends with a partial `assistant` response returns a 400 error. See [Prefill not supported](https://platform.claude.com/docs/en/api/errors#prefill-not-supported).  Example with a single `user` message:  ```json [{"role": "user", "content": "Hello, Claude"}] ```  Example with multiple conversational turns:  ```json [   {"role": "user", "content": "Hello there."},   {"role": "assistant", "content": "Hi, I'm Claude. How can I help you?"},   {"role": "user", "content": "Can you explain LLMs in plain English?"}, ] ```  Example with a partially-filled response from Claude, for models that support prefill:  ```json [   {"role": "user", "content": "What's the Greek name for Sun? (A) Sol (B) Helios (C) Sun"},   {"role": "assistant", "content": "The best answer is ("}, ] ```  Each input message `content` may be either a single `string` or an array of content blocks, where each block has a specific `type`. Using a `string` for `content` is shorthand for an array of one content block of type `"text"`. The following input messages are equivalent:  ```json {"role": "user", "content": "Hello, Claude"} ```  ```json {"role": "user", "content": [{"type": "text", "text": "Hello, Claude"}]} ```  See [input examples](https://platform.claude.com/docs/en/build-with-claude/working-with-messages).  Note that if you want to include a [system prompt](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#give-claude-a-role), you can use the top-level `system` parameter.  There is a limit of 100,000 messages in a single request. */
  messages: (InputMessageUnion)[];
  model: Model;
  /** Configuration options for the model's output, such as the output format. */
  output_config?: OutputConfig;
  /** The inference speed mode for this request. `"fast"` enables high output-tokens-per-second inference.  Some models require the `fast-mode-2026-02-01` beta header when `speed` is `"fast"`. See [fast mode](https://platform.claude.com/docs/en/build-with-claude/fast-mode) for which models. */
  speed?: Speed | null;
  /** System prompt.  A system prompt is a way of providing context and instructions to Claude, such as specifying a particular goal or role. See our [guide to system prompts](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#give-claude-a-role). */
  system?: string | (RequestTextBlock)[];
  thinking?: ThinkingConfigParam;
  tool_choice?: ToolChoice;
  /** Definitions of tools that the model may use.  If you include `tools` in your API request, the model may return `tool_use` content blocks that represent the model's use of those tools. You can then run those tools using the tool input generated by the model and then optionally return results back to the model using `tool_result` content blocks.  There are two types of tools: **client tools** and **server tools**. The behavior described below applies to client tools. For [server tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/server-tools), see their individual documentation as each has its own behavior (e.g., the [web search tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool)).  Each tool definition includes:  * `name`: Name of the tool. * `description`: Optional, but strongly-recommended description of the tool. * `input_schema`: [JSON schema](https://json-schema.org/draft/2020-12) for the tool `input` shape that the model will produce in `tool_use` output content blocks.  For example, if you defined `tools` as:  ```json [   {     "name": "get_stock_price",     "description": "Get the current stock price for a given ticker symbol.",     "input_schema": {       "type": "object",       "properties": {         "ticker": {           "type": "string",           "description": "The stock ticker symbol, e.g. AAPL for Apple Inc."         }       },       "required": ["ticker"]     }   } ] ```  And then asked the model "What's the S&P 500 at today?", the model might produce `tool_use` content blocks in the response like this:  ```json [   {     "type": "tool_use",     "id": "toolu_01D7FLrfh4GYq7yT1ULFeyMV",     "name": "get_stock_price",     "input": { "ticker": "^GSPC" }   } ] ```  You might then run your `get_stock_price` tool with `{"ticker": "^GSPC"}` as an input, and return the following back to the model in a subsequent `user` message:  ```json [   {     "type": "tool_result",     "tool_use_id": "toolu_01D7FLrfh4GYq7yT1ULFeyMV",     "content": "259.75 USD"   } ] ```  Tools can be used for workflows that include running client-side tools and functions, or more generally whenever you want the model to produce a particular JSON structure of output.  See our [guide](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview) for more details. */
  tools?: (Tool | BashTool20250124 | CodeExecutionTool20250522 | CodeExecutionTool20250825 | CodeExecutionTool20260120 | CodeExecutionTool20260521 | BrowserToolset20260801 | MemoryTool20250818 | ComputerToolset20260801 | TextEditor20250124 | TextEditor20250429 | TextEditor20250728 | WebSearchTool20250305 | WebFetchTool20250910 | WebSearchTool20260209 | WebFetchTool20260209 | WebFetchTool20260309 | WebSearchTool20260318 | WebFetchTool20260318 | ToolSearchToolBm2520251119 | ToolSearchToolRegex20251119 | WaitTool20261101)[];
};

export type CountMessageTokensResponse = {
  /** The total number of tokens across the provided list of messages, system prompt, and tools. */
  input_tokens: number;
};

export type CreateMessageBatchParams = {
  /** List of requests for prompt completion. Each is an individual request to create a Message. */
  requests: (MessageBatchIndividualRequestParams)[];
};

/** The parameters of a request for the next message in a conversation.  See the [Messages API guide](https://platform.claude.com/docs/en/build-with-claude/working-with-messages#basic-request-and-response) to learn more about requests and responses. */
export type CreateMessageParams = {
  model: Model;
  /** Input messages.  Our models are trained to operate on alternating `user` and `assistant` conversational turns. When creating a new `Message`, you specify the prior conversational turns with the `messages` parameter, and the model then generates the next `Message` in the conversation. Consecutive `user` or `assistant` turns in your request will be combined into a single turn.  Each input message must be an object with a `role` and `content`. You can specify a single `user`-role message, or you can include multiple `user` and `assistant` messages.  If the final message uses the `assistant` role, the response content will continue immediately from the content in that message. This can be used to constrain part of the model's response. This is called prefill. On models that don't support prefill, creating a message that ends with a partial `assistant` response returns a 400 error. See [Prefill not supported](https://platform.claude.com/docs/en/api/errors#prefill-not-supported).  Example with a single `user` message:  ```json [{"role": "user", "content": "Hello, Claude"}] ```  Example with multiple conversational turns:  ```json [   {"role": "user", "content": "Hello there."},   {"role": "assistant", "content": "Hi, I'm Claude. How can I help you?"},   {"role": "user", "content": "Can you explain LLMs in plain English?"}, ] ```  Example with a partially-filled response from Claude, for models that support prefill:  ```json [   {"role": "user", "content": "What's the Greek name for Sun? (A) Sol (B) Helios (C) Sun"},   {"role": "assistant", "content": "The best answer is ("}, ] ```  Each input message `content` may be either a single `string` or an array of content blocks, where each block has a specific `type`. Using a `string` for `content` is shorthand for an array of one content block of type `"text"`. The following input messages are equivalent:  ```json {"role": "user", "content": "Hello, Claude"} ```  ```json {"role": "user", "content": [{"type": "text", "text": "Hello, Claude"}]} ```  See [input examples](https://platform.claude.com/docs/en/build-with-claude/working-with-messages).  Note that if you want to include a [system prompt](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#give-claude-a-role), you can use the top-level `system` parameter.  There is a limit of 100,000 messages in a single request. */
  messages: (InputMessageUnion)[];
  /** Top-level cache control automatically applies a cache_control marker to the last cacheable block in the request. */
  cache_control?: CacheControlEphemeral | null;
  /** Container identifier for reuse across requests. */
  container?: ContainerParams | string | null;
  /** Request-level diagnostics. Supply `previous_message_id` to have the response include `diagnostics.cache_miss_reason` explaining any prompt-cache divergence from that prior request. */
  diagnostics?: DiagnosticsParam | null;
  /** Specifies the geographic region for inference processing. If not specified, the workspace's `default_inference_geo` is used. */
  inference_geo?: string | null;
  /** The maximum number of tokens to generate before stopping.  Note that our models may stop _before_ reaching this maximum. The limit applies to each call to the requested model. A request that uses server tools can call the model more than once, so `usage.output_tokens` can exceed `max_tokens`.  Set to `0` to populate the [prompt cache](https://platform.claude.com/docs/en/build-with-claude/prompt-caching#pre-warming-the-cache) without generating a response.  Different models have different maximum values for this parameter.  See [models](https://platform.claude.com/docs/en/about-claude/models/overview) for details. */
  max_tokens: number;
  /** An object describing metadata about the request. */
  metadata?: Metadata;
  /** Configuration options for the model's output, such as the output format. */
  output_config?: OutputConfig;
  /** Determines whether to use priority capacity (if available) or standard capacity for this request.  Anthropic offers different levels of service for your API requests. See [service-tiers](https://platform.claude.com/docs/en/api/service-tiers) for details. */
  service_tier?: "auto" | "standard_only";
  /** The inference speed mode for this request. `"fast"` enables high output-tokens-per-second inference.  Some models require the `fast-mode-2026-02-01` beta header when `speed` is `"fast"`. See [fast mode](https://platform.claude.com/docs/en/build-with-claude/fast-mode) for which models. */
  speed?: Speed | null;
  /** Custom text sequences that will cause the model to stop generating.  Our models will normally stop when they have naturally completed their turn, which will result in a response `stop_reason` of `"end_turn"`.  If you want the model to stop generating when it encounters custom strings of text, you can use the `stop_sequences` parameter. If the model encounters one of the custom sequences, the response `stop_reason` value will be `"stop_sequence"` and the response `stop_sequence` value will contain the matched stop sequence. */
  stop_sequences?: (string)[];
  /** Whether to incrementally stream the response using server-sent events. When `true`, SDKs return a raw event stream.  In the TypeScript, Python and Ruby SDKs, the recommended way to stream is `messages.stream()`. It sets `stream` for you and accumulates the events into the final message. See [Streaming with SDKs](https://platform.claude.com/docs/en/build-with-claude/streaming#streaming-with-sdks) for an example in each language. */
  stream?: boolean;
  /** System prompt.  A system prompt is a way of providing context and instructions to Claude, such as specifying a particular goal or role. See our [guide to system prompts](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices#give-claude-a-role). */
  system?: string | (RequestTextBlock)[];
  thinking?: ThinkingConfigParam;
  tool_choice?: ToolChoice;
  /** Definitions of tools that the model may use.  If you include `tools` in your API request, the model may return `tool_use` content blocks that represent the model's use of those tools. You can then run those tools using the tool input generated by the model and then optionally return results back to the model using `tool_result` content blocks.  There are two types of tools: **client tools** and **server tools**. The behavior described below applies to client tools. For [server tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/server-tools), see their individual documentation as each has its own behavior (e.g., the [web search tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool)).  Each tool definition includes:  * `name`: Name of the tool. * `description`: Optional, but strongly-recommended description of the tool. * `input_schema`: [JSON schema](https://json-schema.org/draft/2020-12) for the tool `input` shape that the model will produce in `tool_use` output content blocks.  For example, if you defined `tools` as:  ```json [   {     "name": "get_stock_price",     "description": "Get the current stock price for a given ticker symbol.",     "input_schema": {       "type": "object",       "properties": {         "ticker": {           "type": "string",           "description": "The stock ticker symbol, e.g. AAPL for Apple Inc."         }       },       "required": ["ticker"]     }   } ] ```  And then asked the model "What's the S&P 500 at today?", the model might produce `tool_use` content blocks in the response like this:  ```json [   {     "type": "tool_use",     "id": "toolu_01D7FLrfh4GYq7yT1ULFeyMV",     "name": "get_stock_price",     "input": { "ticker": "^GSPC" }   } ] ```  You might then run your `get_stock_price` tool with `{"ticker": "^GSPC"}` as an input, and return the following back to the model in a subsequent `user` message:  ```json [   {     "type": "tool_result",     "tool_use_id": "toolu_01D7FLrfh4GYq7yT1ULFeyMV",     "content": "259.75 USD"   } ] ```  Tools can be used for workflows that include running client-side tools and functions, or more generally whenever you want the model to produce a particular JSON structure of output.  See our [guide](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview) for more details. */
  tools?: (Tool | BashTool20250124 | CodeExecutionTool20250522 | CodeExecutionTool20250825 | CodeExecutionTool20260120 | CodeExecutionTool20260521 | BrowserToolset20260801 | MemoryTool20250818 | ComputerToolset20260801 | TextEditor20250124 | TextEditor20250429 | TextEditor20250728 | WebSearchTool20250305 | WebFetchTool20250910 | WebSearchTool20260209 | WebFetchTool20260209 | WebFetchTool20260309 | WebSearchTool20260318 | WebFetchTool20260318 | ToolSearchToolBm2520251119 | ToolSearchToolRegex20251119 | WaitTool20261101)[];
};

export type DeleteMessageBatchResponse = {
  /** ID of the Message Batch. */
  id: string;
  /** ID of the Message Batch. */
  message_batch_id: string;
  /** Deleted object type.  For Message Batches, this is always `"message_batch_deleted"`. */
  type: string;
};

export type DeletedSkill = {
  /** Unique identifier for the skill.  The format and length of IDs may change over time. */
  id: string;
  /** ID of the deleted Skill. */
  skill_id: string;
  /** Deleted object type.  For Skills, this is always `"skill_deleted"`. */
  type: string;
};

export type DeletedSkillVersion = {
  /** Unique identifier for this Skill Version. The id addresses the version in paths and pins it in references. */
  id: string;
  /** ID of the deleted Skill Version. */
  skill_version_id: string;
  /** Deleted object type.  For Skill Versions, this is always `"skill_version_deleted"`. */
  type: string;
};

/** Request-level diagnostics: why the prompt cache could not fully reuse the prefix of the request named by `diagnostics.previous_message_id`. */
export type Diagnostics = {
  /** Explains why the prompt cache could not fully reuse the prefix from the request identified by `diagnostics.previous_message_id`. `null` means diagnosis is still pending — the response was serialized before the background comparison completed. */
  cache_miss_reason: CacheMissReason | null;
};

/** Request-level diagnostics. Currently carries the previous response id for prompt-cache divergence reporting. */
export type DiagnosticsParam = {
  /** The `id` (`msg_...`) from this client's previous /v1/messages response. The server compares that request's prompt fingerprint against this one and returns `diagnostics.cache_miss_reason` when the prompt-cache prefix could not be reused. Pass `null` on the first turn to opt in without a prior message to compare. */
  previous_message_id?: string | null;
};

/** Tool invocation directly from the model. */
export type DirectCaller = {
  type: string;
};

/** Effort (reasoning_effort) capability details. */
export type EffortCapability = {
  /** Whether the model supports high effort level. */
  high: CapabilitySupport;
  /** Whether the model supports low effort level. */
  low: CapabilitySupport;
  /** Whether the model supports max effort level. */
  max: CapabilitySupport;
  /** Whether the model supports medium effort level. */
  medium: CapabilitySupport;
  /** Whether this capability is supported by the model. */
  supported: boolean;
  /** Whether the model supports xhigh effort level. */
  xhigh: CapabilitySupport | null;
};

/** All possible effort levels. */
export type EffortLevel = "low" | "medium" | "high" | "xhigh" | "max";

export type ErrorResponse = {
  error: InvalidRequestError | AuthenticationError | BillingError | PermissionError | NotFoundError | RateLimitError | GatewayTimeoutError | ApiError | OverloadedError;
  request_id: string | null;
  type: string;
};

export type ErroredResult = {
  error: ErrorResponse;
  type: string;
};

export type ExpiredResult = {
  type: string;
};

export type FileDeleteResponse = {
  /** ID of the deleted file. */
  id: string;
  /** Deleted object type.  For file deletion, this is always `"file_deleted"`. */
  type?: string;
};

export type FileDocumentSource = {
  file_id: string;
  type: string;
};

export type FileImageSource = {
  file_id: string;
  type: string;
};

export type FileListResponse = {
  /** List of file metadata objects. */
  data: (FileMetadataSchema)[];
  /** Opaque cursor for the next page. Supply as `?page=` to fetch the next page; null when there are no more results. */
  next_page?: string | null;
};

export type FileMetadataSchema = {
  /** RFC 3339 datetime string representing when the file was created. */
  created_at: string;
  /** Whether the file can be downloaded. */
  downloadable?: boolean;
  /** RFC 3339 datetime string representing when the file will expire and become unavailable for download. Null if the file does not expire. For files uploaded with `expires_in_seconds`, this is the upload time plus that value. */
  expires_at?: string | null;
  /** Original filename of the uploaded file. */
  filename: string;
  /** Unique object identifier.  The format and length of IDs may change over time. */
  id: string;
  /** MIME type of the file. */
  mime_type: string;
  /** Size of the file in bytes. */
  size_bytes: number;
  /** Object type.  For files, this is always `"file"`. */
  type: string;
};

export type GatewayTimeoutError = {
  /** A human-readable explanation of the error. Its wording can change, so don't match on it. */
  message: string;
  /** The broad category of the error. */
  type: string;
};

export type InputContentBlock = RequestTextBlock | RequestImageBlock | RequestDocumentBlock | RequestSearchResultBlock | RequestThinkingBlock | RequestRedactedThinkingBlock | RequestToolUseBlock | RequestToolResultBlock | RequestServerToolUseBlock | RequestWebSearchToolResultBlock | RequestWebFetchToolResultBlock | RequestCodeExecutionToolResultBlock | RequestBashCodeExecutionToolResultBlock | RequestTextEditorCodeExecutionToolResultBlock | RequestToolSearchToolResultBlock | RequestContainerUploadBlock;

export type InputMessageContent = string | (InputContentBlock)[];

export type InputMessageUnion = UserInputMessage | AssistantInputMessage | SystemInputMessage;

export type InputSchema = {
  properties?: { [key: string]: unknown } | null;
  required?: (string)[] | null;
  type: string;
  [key: string]: unknown;
};

export type InvalidRequestError = {
  /** A human-readable explanation of the error. Its wording can change, so don't match on it. */
  message: string;
  /** The broad category of the error. */
  type: string;
};

export type JsonOutputFormat = {
  /** The JSON schema of the format */
  schema: { [key: string]: unknown };
  type: string;
};

export type JsonValue = unknown;

export type ListResponseMessageBatch = {
  data: (MessageBatch)[];
  /** First ID in the `data` list. Can be used as the `before_id` for the previous page. */
  first_id: string | null;
  /** Indicates if there are more results in the requested page direction. */
  has_more: boolean;
  /** Last ID in the `data` list. Can be used as the `after_id` for the next page. */
  last_id: string | null;
};

export type ListResponseModelInfo = {
  data: (ModelInfo)[];
  /** First ID in the `data` list. Can be used as the `before_id` for the previous page. */
  first_id: string | null;
  /** Indicates if there are more results in the requested page direction. */
  has_more: boolean;
  /** Last ID in the `data` list. Can be used as the `after_id` for the next page. */
  last_id: string | null;
};

export type ListSkillVersionsResponse = {
  /** List of skills. */
  data: (SkillVersion)[];
  /** Token for fetching the next page of results.  If `null`, there are no more results available. Pass this value to the `page` parameter in the next request to get the next page. */
  next_page: string | null;
};

export type ListSkillsResponse = {
  /** List of skills. */
  data: (Skill)[];
  /** Token for fetching the next page of results.  If `null`, there are no more results available. Pass this value to the `page` parameter in the next request to get the next page. */
  next_page: string | null;
};

export type MemoryTool20250818 = {
  allowed_callers?: (AllowedCaller)[];
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  /** If true, tool will not be included in initial system prompt. Only loaded when returned via tool_reference from tool search. */
  defer_loading?: boolean;
  input_examples?: ({ [key: string]: JsonValue | undefined })[];
  /** Name of the tool.  This is how the tool will be called by the model and in `tool_use` blocks. */
  name: string;
  /** When true, guarantees schema validation on tool names and inputs */
  strict?: boolean;
  type: string;
};

export type Message = {
  /** Unique object identifier.  The format and length of IDs may change over time. */
  id: string;
  /** Object type.  For Messages, this is always `"message"`. */
  type: string;
  /** Conversational role of the generated message.  This will always be `"assistant"`. */
  role: string;
  /** Content generated by the model.  This is an array of content blocks, each of which has a `type` that determines its shape.  Example:  ```json [{"type": "text", "text": "Hi, I'm Claude."}] ```  If the request input `messages` ended with an `assistant` turn, then the response `content` will continue directly from that last turn. You can use this to constrain the model's output.  For example, if the input `messages` were: ```json [   {"role": "user", "content": "What's the Greek name for Sun? (A) Sol (B) Helios (C) Sun"},   {"role": "assistant", "content": "The best answer is ("} ] ```  Then the response `content` might be:  ```json [{"type": "text", "text": "B)"}] ``` */
  content: (ContentBlock)[];
  model: Model;
  /** The reason the response stopped.  Possible values: * `"end_turn"`: The model reached a natural stopping point. * `"max_tokens"`: The response reached your `max_tokens` limit or the model's maximum. * `"stop_sequence"`: The model generated one of your `stop_sequences`. * `"tool_use"`: The model called one or more tools. * `"pause_turn"`: The API paused a long-running turn. To continue, send the response back as-is in another request. * `"refusal"`: Streaming classifiers intervened to handle a possible policy violation. * `"model_context_window_exceeded"`: The model reached its context window limit. * `"schema_enforcement_failed"`: The model's output didn't match the schema of your output format or strict tool. Discard the response, and don't run its tool calls.  This value is null only in the `message_start` event of a streaming response. */
  stop_reason: StopReason | null;
  /** Which custom stop sequence was generated, if any.  This value will be a non-null string if one of your custom stop sequences was generated. */
  stop_sequence: string | null;
  /** Structured information about why model output stopped.  This is `null` when the `stop_reason` has no additional detail to report. */
  stop_details: StopDetails | null;
  /** Billing and rate-limit usage.  Anthropic's API bills and rate-limits by token counts, as tokens represent the underlying cost to our systems.  Under the hood, the API transforms requests into a format suitable for the model. The model's output then goes through a parsing stage before becoming an API response. As a result, the token counts in `usage` will not match one-to-one with the exact visible content of an API request or response.  For example, `output_tokens` will be non-zero, even for an empty string response from Claude.  Total input tokens in a request is the summation of `input_tokens`, `cache_creation_input_tokens`, and `cache_read_input_tokens`. */
  usage: Usage;
  /** Request-level diagnostics. `null` when the request did not supply `diagnostics`, or when it did and no prompt-cache divergence was detected. */
  diagnostics: Diagnostics | null;
  /** Information about the container used in this request.  This will be non-null if a container tool (e.g. code execution) was used. */
  container: Container | null;
};

export type MessageBatch = {
  /** RFC 3339 datetime string representing the time at which the Message Batch was archived and its results became unavailable. */
  archived_at: string | null;
  /** RFC 3339 datetime string representing the time at which cancellation was initiated for the Message Batch. Specified only if cancellation was initiated. */
  cancel_initiated_at: string | null;
  /** RFC 3339 datetime string representing the time at which the Message Batch was created. */
  created_at: string;
  /** RFC 3339 datetime string representing the time at which processing for the Message Batch ended. Specified only once processing ends.  Processing ends when every request in a Message Batch has either succeeded, errored, canceled, or expired. */
  ended_at: string | null;
  /** RFC 3339 datetime string representing the time at which the Message Batch will expire and end processing, which is 24 hours after creation. */
  expires_at: string;
  /** Unique object identifier.  The format and length of IDs may change over time. */
  id: string;
  /** Processing status of the Message Batch. */
  processing_status: "in_progress" | "canceling" | "ended";
  /** Tallies requests within the Message Batch, categorized by their status.  Requests start as `processing` and move to one of the other statuses only once processing of the entire batch ends. The sum of all values always matches the total number of requests in the batch. */
  request_counts: RequestCounts;
  /** URL to a `.jsonl` file containing the results of the Message Batch requests. Specified only once processing ends.  Results in the file are not guaranteed to be in the same order as requests. Use the `custom_id` field to match results to requests. */
  results_url: string | null;
  /** Object type.  For Message Batches, this is always `"message_batch"`. */
  type: string;
};

export type MessageBatchIndividualRequestParams = {
  /** Developer-provided ID created for each request in a Message Batch. Useful for matching results to requests, as results may be given out of request order.  Must be unique for each request within the Message Batch. */
  custom_id: string;
  /** Messages API creation parameters for the individual request.  See the [Messages API reference](https://platform.claude.com/docs/en/api/messages) for full documentation on available parameters. */
  params: CreateMessageParams;
};

/** This is a single line in the response `.jsonl` file and does not represent the response as a whole. */
export type MessageBatchIndividualResponse = {
  /** Developer-provided ID created for each request in a Message Batch. Useful for matching results to requests, as results may be given out of request order.  Must be unique for each request within the Message Batch. */
  custom_id: string;
  /** Processing result for this request.  Contains a Message output if processing was successful, an error response if processing failed, or the reason why processing was not attempted, such as cancellation or expiration. */
  result: SucceededResult | ErroredResult | CanceledResult | ExpiredResult;
};

export type Metadata = {
  /** An external identifier for the user who is associated with the request.  This should be a uuid, hash value, or other opaque identifier. Anthropic may use this id to help detect abuse. Do not include any identifying information such as name, email address, or phone number. */
  user_id?: string | null;
};

/** The model that will complete your prompt.  See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options. */
export type Model = unknown | unknown | unknown | unknown | unknown | unknown | unknown | unknown | unknown | unknown | unknown | unknown | unknown | unknown | unknown | unknown | unknown | unknown | unknown | unknown | unknown | string;

/** Model capability information. */
export type ModelCapabilities = {
  /** Whether the model accepts async tools: the `wait_20261101` tool, a `tool_result` whose `status` is `running`, and later results for the same tool call. When `supported` is false, a request that uses any of them gets a 400 from this model. */
  async_tools: CapabilitySupport;
  /** Whether the model supports the Batch API. */
  batch: CapabilitySupport;
  /** Whether the model supports citation generation. */
  citations: CapabilitySupport;
  /** Whether code that the model runs in the code execution tool can call the request's other tools, as in programmatic tool calling and dynamic filtering for web search and web fetch. Support for the code execution tool itself is in `server_tools.code_execution`. */
  code_execution: CapabilitySupport;
  /** Context management support and available strategies. */
  context_management: ContextManagementCapability;
  /** Effort (reasoning_effort) support and available levels. */
  effort: EffortCapability;
  /** Whether the model accepts image content blocks. */
  image_input: CapabilitySupport;
  /** Whether the model accepts PDF content blocks. */
  pdf_input: CapabilitySupport;
  /** Whether this model supports the web search and code execution server tools. `supported` is true when the model supports at least one of the tools. A supported tool can still be rejected for your organization, for example when an admin has turned web search off. */
  server_tools: ServerToolsCapability;
  /** Whether the model supports structured output / JSON mode / strict tool schemas. */
  structured_outputs: CapabilitySupport;
  /** Thinking capability and supported type configurations. */
  thinking: ThinkingCapability;
};

export type ModelInfo = {
  /** Object mapping capability names to their support details. Keys are always present for all known capabilities. */
  capabilities: ModelCapabilities | null;
  /** RFC 3339 datetime string representing the time at which the model was released. May be set to an epoch value if the release date is unknown. */
  created_at: string;
  /** RFC 3339 datetime string representing the time of the model's most recent deprecation. Populated for `deprecated` and `retired` models; `null` while the model is `active`. */
  deprecated_at: string | null;
  /** A human-readable name for the model. */
  display_name: string;
  /** Unique model identifier. */
  id: string;
  /** The model's current lifecycle stage.  - `active`: The model is available for use, open to new adopters, and not scheduled for retirement. - `deprecated`: The model remains callable for organizations with existing access, but is headed for retirement and closed to new adopters. - `retired`: The model is no longer available for use; inference requests naming it fail. It remains in the catalogue as the historical record of its retirement. */
  lifecycle: "active" | "deprecated" | "retired";
  /** The model line this model belongs to, such as `opus` for both Claude Opus 4.5 and Claude Opus 4.6. More lines may be added. `null` when the model belongs to no line; do not infer a line from the `id`. */
  line: ModelLine | null;
  /** Maximum input context window size in tokens for this model. */
  max_input_tokens: number | null;
  /** Maximum value for the `max_tokens` parameter when using this model. */
  max_tokens: number | null;
  /** RFC 3339 datetime string representing the model's currently scheduled retirement date. The schedule can be revised until retirement occurs; `null` while the model is `active` or while no retirement is scheduled. A past date on a `deprecated` model means retirement is overdue, not that it has occurred: `lifecycle` is the retirement signal. */
  retires_at: string | null;
  /** Object type.  For Models, this is always `"model"`. */
  type: string;
};

/** A Claude model line, such as `opus` or `sonnet`. More lines may be added as new values. */
export type ModelLine = "haiku" | "sonnet" | "opus" | "fable" | "mythos";

export type NotFoundError = {
  /** A human-readable explanation of the error. Its wording can change, so don't match on it. */
  message: string;
  /** The broad category of the error. */
  type: string;
};

export type OutputConfig = {
  /** How much effort the model should put into its response. Higher effort levels may result in more thorough analysis but take longer.  Valid values are `low`, `medium`, `high`, `xhigh`, or `max`. */
  effort?: EffortLevel | null;
  /** A schema to specify Claude's output format in responses. See [structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) */
  format?: JsonOutputFormat | null;
};

export type OutputTokensDetails = {
  /** Number of output tokens the model generated as internal reasoning, including the thinking-block delimiter tokens.  Reflects the raw reasoning the model produced, not the (possibly shorter) summarized thinking text returned in the response body. It may differ from the model's exact generation count by a small number of tokens. Always ≤ `output_tokens`; `output_tokens - thinking_tokens` approximates the non-reasoning output. */
  thinking_tokens: number;
};

export type OverloadedError = {
  /** A human-readable explanation of the error. Its wording can change, so don't match on it. */
  message: string;
  /** The broad category of the error. */
  type: string;
};

export type PermissionError = {
  /** A human-readable explanation of the error. Its wording can change, so don't match on it. */
  message: string;
  /** The broad category of the error. */
  type: string;
};

export type PlainTextSource = {
  data: string;
  media_type: string;
  type: string;
};

export type RateLimitError = {
  /** A human-readable explanation of the error. Its wording can change, so don't match on it. */
  message: string;
  /** The broad category of the error. */
  type: string;
};

/** The policy category that triggered a refusal. */
export type RefusalCategory = string | string | string | string | string | string;

/** Structured information about a refusal. */
export type RefusalStopDetails = {
  /** The policy category that triggered the refusal.  `null` when the refusal doesn't map to a named category. */
  category: RefusalCategory | null;
  /** Human-readable explanation of the refusal.  This text is not guaranteed to be stable. `null` when no explanation is available for the category. */
  explanation: string | null;
  type: string;
};

export type RequestBashCodeExecutionOutputBlock = {
  file_id: string;
  type: string;
};

export type RequestBashCodeExecutionResultBlock = {
  content: (RequestBashCodeExecutionOutputBlock)[];
  return_code: number;
  stderr: string;
  stdout: string;
  type: string;
};

export type RequestBashCodeExecutionToolResultBlock = {
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  content: RequestBashCodeExecutionToolResultError | RequestBashCodeExecutionResultBlock;
  tool_use_id: string;
  type: string;
};

export type RequestBashCodeExecutionToolResultError = {
  error_code: BashCodeExecutionToolResultErrorCode;
  type: string;
};

/** The caller's browser state after a browser toolset member call — the full inventory of open tabs, which tab is active, and any side effects (tabs opened, download state changes) the call produced.  At most one per `tool_result`, only on a non-error result answering a browser toolset member `tool_use`. The server renders the model-visible text from it; the model never sees the raw fields. */
export type RequestBrowserStateBlock = {
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  /** Tabs opened and download state changes during this call. "Nothing to report" is expressed by omitting the field, never by an empty list. */
  state_changes?: (BrowserStateChangeTabOpened | BrowserStateChangeDownloadStarted | BrowserStateChangeDownloadCompleted | BrowserStateChangeDownloadFailed)[] | null;
  /** All tabs open in the browser after this call — the full inventory, not a delta. May be empty. Whenever non-empty, exactly one entry carries `active: true`. */
  tabs: (BrowserStateTabEntry)[];
  type: string;
};

export type RequestCharLocationCitation = {
  cited_text: string;
  document_index: number;
  document_title: string | null;
  end_char_index: number;
  start_char_index: number;
  type: string;
};

export type RequestCitationsConfig = {
  enabled?: boolean;
};

export type RequestCodeExecutionOutputBlock = {
  file_id: string;
  type: string;
};

export type RequestCodeExecutionResultBlock = {
  content: (RequestCodeExecutionOutputBlock)[];
  return_code: number;
  stderr: string;
  stdout: string;
  type: string;
};

export type RequestCodeExecutionToolResultBlock = {
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  content: RequestCodeExecutionToolResultError | RequestCodeExecutionResultBlock | RequestEncryptedCodeExecutionResultBlock;
  tool_use_id: string;
  type: string;
};

export type RequestCodeExecutionToolResultError = {
  error_code: CodeExecutionToolResultErrorCode;
  type: string;
};

/** A content block that represents a file to be uploaded to the container Files uploaded via this block will be available in the container's input directory. */
export type RequestContainerUploadBlock = {
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  file_id: string;
  type: string;
};

export type RequestContentBlockLocationCitation = {
  /** The full text of the cited block range, concatenated.  Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns. */
  cited_text: string;
  document_index: number;
  document_title: string | null;
  /** Exclusive 0-based end index of the cited block range in the source's `content` array.  Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`. */
  end_block_index: number;
  /** 0-based index of the first cited block in the source's `content` array. */
  start_block_index: number;
  type: string;
};

export type RequestCounts = {
  /** Number of requests in the Message Batch that have been canceled.  This is zero until processing of the entire Message Batch has ended. */
  canceled: number;
  /** Number of requests in the Message Batch that encountered an error.  This is zero until processing of the entire Message Batch has ended. */
  errored: number;
  /** Number of requests in the Message Batch that have expired.  This is zero until processing of the entire Message Batch has ended. */
  expired: number;
  /** Number of requests in the Message Batch that are processing. */
  processing: number;
  /** Number of requests in the Message Batch that have completed successfully.  This is zero until processing of the entire Message Batch has ended. */
  succeeded: number;
};

export type RequestDocumentBlock = {
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  citations?: RequestCitationsConfig | null;
  context?: string | null;
  source: Base64PdfSource | PlainTextSource | ContentBlockSource | UrlpdfSource | FileDocumentSource;
  title?: string | null;
  type: string;
};

/** The output and exit code of Python code that Claude ran with the code execution tool, with standard output in encrypted form, sent back in a later request. */
export type RequestEncryptedCodeExecutionResultBlock = {
  content: (RequestCodeExecutionOutputBlock)[];
  encrypted_stdout: string;
  return_code: number;
  stderr: string;
  type: string;
};

export type RequestImageBlock = {
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  source: Base64ImageSource | UrlImageSource | FileImageSource;
  /** Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field. */
  transformations?: RequestImageTransformations | null;
  type: string;
};

/** Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field. */
export type RequestImageTransformations = {
  /** What the server does when this image exceeds the model's maximum image size. `"downsize"` (the default) scales the image down to fit, which changes the dimensions the model observes without telling you. `"error"` instead rejects the request with a 400 error naming the image's dimensions and the largest dimensions that fit, so you can scale the image deliberately — your image is never silently scaled down. */
  oversized_image?: "downsize" | "error";
};

export type RequestPageLocationCitation = {
  cited_text: string;
  document_index: number;
  document_title: string | null;
  end_page_number: number;
  start_page_number: number;
  type: string;
};

export type RequestRedactedThinkingBlock = {
  /** The `data` value of this redacted thinking block, exactly as returned by the API in a previous response. Opaque and encrypted; pass it back unchanged. */
  data: string;
  type: string;
};

export type RequestSearchResultBlock = {
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  citations?: RequestCitationsConfig;
  content: (RequestTextBlock)[];
  source: string;
  title: string;
  type: string;
};

export type RequestSearchResultLocationCitation = {
  /** The full text of the cited block range, concatenated.  Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns. */
  cited_text: string;
  /** Exclusive 0-based end index of the cited block range in the source's `content` array.  Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`. */
  end_block_index: number;
  /** 0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.  Counted separately from `document_index`; server-side web search results are not included in this count. */
  search_result_index: number;
  source: string;
  /** 0-based index of the first cited block in the source's `content` array. */
  start_block_index: number;
  title: string | null;
  type: string;
};

export type RequestServerToolUseBlock = {
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  caller?: DirectCaller | ServerToolCaller | ServerToolCaller20260120;
  id: string;
  input: { [key: string]: unknown };
  name: "web_search" | "web_fetch" | "code_execution" | "bash_code_execution" | "text_editor_code_execution" | "tool_search_tool_regex" | "tool_search_tool_bm25";
  type: string;
};

export type RequestTextBlock = {
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  citations?: (RequestCharLocationCitation | RequestPageLocationCitation | RequestContentBlockLocationCitation | RequestWebSearchResultLocationCitation | RequestSearchResultLocationCitation)[] | null;
  text: string;
  type: string;
};

export type RequestTextEditorCodeExecutionCreateResultBlock = {
  is_file_update: boolean;
  type: string;
};

export type RequestTextEditorCodeExecutionStrReplaceResultBlock = {
  lines?: (string)[] | null;
  new_lines?: number | null;
  new_start?: number | null;
  old_lines?: number | null;
  old_start?: number | null;
  type: string;
};

export type RequestTextEditorCodeExecutionToolResultBlock = {
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  content: RequestTextEditorCodeExecutionToolResultError | RequestTextEditorCodeExecutionViewResultBlock | RequestTextEditorCodeExecutionCreateResultBlock | RequestTextEditorCodeExecutionStrReplaceResultBlock;
  tool_use_id: string;
  type: string;
};

export type RequestTextEditorCodeExecutionToolResultError = {
  error_code: TextEditorCodeExecutionToolResultErrorCode;
  error_message?: string | null;
  type: string;
};

export type RequestTextEditorCodeExecutionViewResultBlock = {
  content: string;
  file_type: "text" | "image" | "pdf";
  num_lines?: number | null;
  start_line?: number | null;
  total_lines?: number | null;
  type: string;
};

export type RequestThinkingBlock = {
  /** The `signature` value of this thinking block, exactly as returned by the API in a previous response. Used to verify that the block was generated by Claude.  Thinking blocks must be passed back unmodified and in their original order; a modified block results in a 400 `invalid_request_error`. */
  signature: string;
  /** The `thinking` text of this block as returned by the API. */
  thinking: string;
  type: string;
};

/** Tool reference block that can be included in tool_result content. */
export type RequestToolReferenceBlock = {
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  tool_name: string;
  type: string;
};

export type RequestToolResultBlock = {
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  content?: string | (RequestTextBlock | RequestImageBlock | RequestSearchResultBlock | RequestDocumentBlock | RequestToolReferenceBlock | RequestBrowserStateBlock)[];
  is_error?: boolean;
  /** The state of the tool call after this result. `running` keeps the call open, so that later `user` messages can send more results for it. `running` works only for a call to a custom tool that the request defines, and only when the model made that call directly, not from code execution. The request must then declare the `wait_20261101` tool. `completed` and `failed` end the call, and `failed` means the same as `is_error: true`. `status` and `is_error` cannot be sent together. Without `status`, the call ends as `failed` if `is_error` is true, and as `completed` otherwise. */
  status?: "running" | "completed" | "failed";
  tool_use_id: string;
  /** For a toolset member tool_result, the toolset family of the paired tool_use. */
  toolset_name?: string | null;
  type: string;
};

export type RequestToolSearchToolResultBlock = {
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  content: RequestToolSearchToolResultError | RequestToolSearchToolSearchResultBlock;
  tool_use_id: string;
  type: string;
};

export type RequestToolSearchToolResultError = {
  error_code: ToolSearchToolResultErrorCode;
  error_message?: string | null;
  type: string;
};

export type RequestToolSearchToolSearchResultBlock = {
  tool_references: (RequestToolReferenceBlock)[];
  type: string;
};

export type RequestToolUseBlock = {
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  caller?: DirectCaller | ServerToolCaller | ServerToolCaller20260120;
  id: string;
  input: { [key: string]: unknown };
  name: string;
  /** For a toolset member tool_use, the toolset family this member belongs to. */
  toolset_name?: string | null;
  type: string;
};

export type RequestWebFetchResultBlock = {
  content: RequestDocumentBlock;
  /** ISO 8601 timestamp when the content was retrieved */
  retrieved_at?: string | null;
  type: string;
  /** Fetched content URL */
  url: string;
};

export type RequestWebFetchToolResultBlock = {
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  caller?: DirectCaller | ServerToolCaller | ServerToolCaller20260120;
  content: RequestWebFetchToolResultError | RequestWebFetchResultBlock;
  tool_use_id: string;
  type: string;
};

export type RequestWebFetchToolResultError = {
  error_code: WebFetchToolResultErrorCode;
  type: string;
};

export type RequestWebSearchResultBlock = {
  encrypted_content: string;
  page_age?: string | null;
  title: string;
  type: string;
  url: string;
};

export type RequestWebSearchResultLocationCitation = {
  cited_text: string;
  encrypted_index: string;
  title: string | null;
  type: string;
  url: string;
};

export type RequestWebSearchToolResultBlock = {
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  caller?: DirectCaller | ServerToolCaller | ServerToolCaller20260120;
  content: (RequestWebSearchResultBlock)[] | RequestWebSearchToolResultError;
  tool_use_id: string;
  type: string;
};

export type RequestWebSearchToolResultError = {
  error_code: WebSearchToolResultErrorCode;
  type: string;
};

export type ResponseBashCodeExecutionOutputBlock = {
  file_id: string;
  type: string;
};

export type ResponseBashCodeExecutionResultBlock = {
  content: (ResponseBashCodeExecutionOutputBlock)[];
  return_code: number;
  stderr: string;
  stdout: string;
  type: string;
};

export type ResponseBashCodeExecutionToolResultBlock = {
  content: ResponseBashCodeExecutionToolResultError | ResponseBashCodeExecutionResultBlock;
  tool_use_id: string;
  type: string;
};

export type ResponseBashCodeExecutionToolResultError = {
  error_code: BashCodeExecutionToolResultErrorCode;
  type: string;
};

export type ResponseCharLocationCitation = {
  cited_text: string;
  document_index: number;
  document_title: string | null;
  end_char_index: number;
  file_id: string | null;
  start_char_index: number;
  type: string;
};

export type ResponseCitationsConfig = {
  enabled: boolean;
};

export type ResponseCodeExecutionOutputBlock = {
  file_id: string;
  type: string;
};

export type ResponseCodeExecutionResultBlock = {
  content: (ResponseCodeExecutionOutputBlock)[];
  return_code: number;
  stderr: string;
  stdout: string;
  type: string;
};

export type ResponseCodeExecutionToolResultBlock = {
  content: ResponseCodeExecutionToolResultError | ResponseCodeExecutionResultBlock | ResponseEncryptedCodeExecutionResultBlock;
  tool_use_id: string;
  type: string;
};

export type ResponseCodeExecutionToolResultError = {
  error_code: CodeExecutionToolResultErrorCode;
  type: string;
};

/** Response model for a file uploaded to the container. */
export type ResponseContainerUploadBlock = {
  file_id: string;
  type: string;
};

export type ResponseContentBlockLocationCitation = {
  /** The full text of the cited block range, concatenated.  Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns. */
  cited_text: string;
  document_index: number;
  document_title: string | null;
  /** Exclusive 0-based end index of the cited block range in the source's `content` array.  Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`. */
  end_block_index: number;
  file_id: string | null;
  /** 0-based index of the first cited block in the source's `content` array. */
  start_block_index: number;
  type: string;
};

export type ResponseDocumentBlock = {
  /** Citation configuration for the document */
  citations: ResponseCitationsConfig | null;
  source: Base64PdfSource | PlainTextSource;
  /** The title of the document */
  title: string | null;
  type: string;
};

/** The output and exit code of Python code that Claude ran with the code execution tool, with standard output in encrypted form.  The API returns this block in place of `code_execution_result` when the code called the web search tool.  See the [programmatic tool calling guide](https://platform.claude.com/docs/en/agents-and-tools/tool-use/programmatic-tool-calling) to learn more about programmatic tool calling. */
export type ResponseEncryptedCodeExecutionResultBlock = {
  content: (ResponseCodeExecutionOutputBlock)[];
  encrypted_stdout: string;
  return_code: number;
  stderr: string;
  type: string;
};

export type ResponsePageLocationCitation = {
  cited_text: string;
  document_index: number;
  document_title: string | null;
  end_page_number: number;
  file_id: string | null;
  start_page_number: number;
  type: string;
};

export type ResponseRedactedThinkingBlock = {
  /** The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.  Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.  See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking#redacted-thinking-blocks) for details. */
  data: string;
  type: string;
};

export type ResponseSearchResultLocationCitation = {
  /** The full text of the cited block range, concatenated.  Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns. */
  cited_text: string;
  /** Exclusive 0-based end index of the cited block range in the source's `content` array.  Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`. */
  end_block_index: number;
  /** 0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.  Counted separately from `document_index`; server-side web search results are not included in this count. */
  search_result_index: number;
  source: string;
  /** 0-based index of the first cited block in the source's `content` array. */
  start_block_index: number;
  title: string | null;
  type: string;
};

export type ResponseServerToolUseBlock = {
  caller: DirectCaller | ServerToolCaller | ServerToolCaller20260120;
  id: string;
  input: { [key: string]: unknown };
  name: "web_search" | "web_fetch" | "code_execution" | "bash_code_execution" | "text_editor_code_execution" | "tool_search_tool_regex" | "tool_search_tool_bm25";
  type: string;
};

export type ResponseTextBlock = {
  /** Citations supporting the text block.  The type of citation returned will depend on the type of document being cited. Citing a PDF results in `page_location`, plain text results in `char_location`, and content document results in `content_block_location`. */
  citations: (ResponseCharLocationCitation | ResponsePageLocationCitation | ResponseContentBlockLocationCitation | ResponseWebSearchResultLocationCitation | ResponseSearchResultLocationCitation)[] | null;
  text: string;
  type: string;
};

export type ResponseTextEditorCodeExecutionCreateResultBlock = {
  is_file_update: boolean;
  type: string;
};

export type ResponseTextEditorCodeExecutionStrReplaceResultBlock = {
  lines: (string)[] | null;
  new_lines: number | null;
  new_start: number | null;
  old_lines: number | null;
  old_start: number | null;
  type: string;
};

export type ResponseTextEditorCodeExecutionToolResultBlock = {
  content: ResponseTextEditorCodeExecutionToolResultError | ResponseTextEditorCodeExecutionViewResultBlock | ResponseTextEditorCodeExecutionCreateResultBlock | ResponseTextEditorCodeExecutionStrReplaceResultBlock;
  tool_use_id: string;
  type: string;
};

export type ResponseTextEditorCodeExecutionToolResultError = {
  error_code: TextEditorCodeExecutionToolResultErrorCode;
  error_message: string | null;
  type: string;
};

export type ResponseTextEditorCodeExecutionViewResultBlock = {
  content: string;
  file_type: "text" | "image" | "pdf";
  num_lines: number | null;
  start_line: number | null;
  total_lines: number | null;
  type: string;
};

export type ResponseThinkingBlock = {
  /** A value used to verify that this thinking block was generated by Claude when it is passed back to the API.  This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.  See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details. */
  signature: string;
  /** The text of Claude's thinking process for this block. */
  thinking: string;
  type: string;
};

export type ResponseToolReferenceBlock = {
  tool_name: string;
  type: string;
};

export type ResponseToolSearchToolResultBlock = {
  content: ResponseToolSearchToolResultError | ResponseToolSearchToolSearchResultBlock;
  tool_use_id: string;
  type: string;
};

export type ResponseToolSearchToolResultError = {
  error_code: ToolSearchToolResultErrorCode;
  error_message: string | null;
  type: string;
};

export type ResponseToolSearchToolSearchResultBlock = {
  tool_references: (ResponseToolReferenceBlock)[];
  type: string;
};

export type ResponseToolUseBlock = {
  caller: DirectCaller | ServerToolCaller | ServerToolCaller20260120;
  id: string;
  input: { [key: string]: unknown };
  name: string;
  /** For a toolset member tool_use, the toolset family. */
  toolset_name?: string | null;
  type: string;
};

export type ResponseWebFetchResultBlock = {
  content: ResponseDocumentBlock;
  /** ISO 8601 timestamp when the content was retrieved */
  retrieved_at: string | null;
  type: string;
  /** Fetched content URL */
  url: string;
};

export type ResponseWebFetchToolResultBlock = {
  caller: DirectCaller | ServerToolCaller | ServerToolCaller20260120;
  content: ResponseWebFetchToolResultError | ResponseWebFetchResultBlock;
  tool_use_id: string;
  type: string;
};

export type ResponseWebFetchToolResultError = {
  error_code: WebFetchToolResultErrorCode;
  type: string;
};

export type ResponseWebSearchResultBlock = {
  encrypted_content: string;
  page_age: string | null;
  title: string;
  type: string;
  url: string;
};

export type ResponseWebSearchResultLocationCitation = {
  cited_text: string;
  encrypted_index: string;
  title: string | null;
  type: string;
  url: string;
};

export type ResponseWebSearchToolResultBlock = {
  caller: DirectCaller | ServerToolCaller | ServerToolCaller20260120;
  content: ResponseWebSearchToolResultError | (ResponseWebSearchResultBlock)[];
  tool_use_id: string;
  type: string;
};

export type ResponseWebSearchToolResultError = {
  error_code: WebSearchToolResultErrorCode;
  type: string;
};

/** Tool invocation generated by a server-side tool. */
export type ServerToolCaller = {
  tool_id: string;
  type: string;
};

export type ServerToolCaller20260120 = {
  tool_id: string;
  type: string;
};

export type ServerToolUsage = {
  /** The number of web fetch tool requests. */
  web_fetch_requests: number;
  /** The number of web search tool requests. */
  web_search_requests: number;
};

/** Web search and code execution tool support, with one entry per tool. */
export type ServerToolsCapability = {
  /** Whether the model supports the code execution tool: true when the model supports at least one version of the tool, not necessarily every version. */
  code_execution: CapabilitySupport;
  /** Whether this capability is supported by the model. */
  supported: boolean;
  /** Whether the model supports the web search tool: true when the model supports at least one version of the tool, not necessarily every version. */
  web_search: CapabilitySupport;
};

export type Skill = {
  /** ISO 8601 timestamp of when the skill was created. */
  created_at: string;
  /** Human-readable, single-line label for the Skill. Maximum 255 characters. Always set: derived from the SKILL.md frontmatter `name` when omitted at creation. Not unique. */
  display_name: string;
  /** Unique identifier for the skill.  The format and length of IDs may change over time. */
  id: string;
  /** ID of the newest Skill Version — what `latest` references resolve to. Always set: a Skill holds at least one version. */
  latest_version_id: string;
  /** Where the Skill comes from.  Possible values: * `"custom"`: authored by the platform user; private to their workspace * `"anthropic"`: published by Anthropic; shared and read-only * `"anthropic_example"`: Anthropic-published sample Skill * `"plugin"`: resolved from an installed plugin */
  source: SkillSource;
  /** Object type.  For Skills, this is always `"skill"`. */
  type: string;
  /** ISO 8601 timestamp of when the skill was last updated. */
  updated_at: string;
};

/** Specification for a skill to be loaded in a container. */
export type SkillParams = {
  /** Skill ID */
  skill_id: string;
  /** Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined) */
  type: "anthropic" | "custom";
  /** Skill version or 'latest' for most recent version */
  version?: string;
};

export type SkillSource = {
  /** Where the Skill comes from.  Possible values: * `"custom"`: authored by the platform user; private to their workspace * `"anthropic"`: published by Anthropic; shared and read-only * `"anthropic_example"`: Anthropic-published sample Skill * `"plugin"`: resolved from an installed plugin */
  type: "custom" | "anthropic" | "anthropic_example" | "plugin";
};

export type SkillVersion = {
  /** ISO 8601 timestamp of when the skill was created. */
  created_at: string;
  /** Description of the skill version.  This is extracted from the SKILL.md file in the skill upload. */
  description: string;
  /** Unique identifier for this Skill Version. The id addresses the version in paths and pins it in references. */
  id: string;
  /** The Skill's immutable kebab-case slug, set at creation from the first upload's SKILL.md frontmatter `name` (or its enclosing directory). Every later upload must resolve to the same value. Also the top-level directory of the Skill's mounted files and the base name of a downloaded archive. */
  name: string;
  /** Unique identifier for the skill.  The format and length of IDs may change over time. */
  skill_id: string;
  /** Object type.  For Skill Versions, this is always `"skill_version"`. */
  type: string;
};

export type Speed = "standard" | "fast";

export type StopDetails = RefusalStopDetails;

export type StopReason = "end_turn" | "max_tokens" | "stop_sequence" | "tool_use" | "pause_turn" | "refusal" | "model_context_window_exceeded" | "schema_enforcement_failed";

export type SucceededResult = {
  message: Message;
  type: string;
};

export type SystemInputMessage = {
  content: string | (RequestTextBlock)[];
  role: string;
};

export type TextEditorCodeExecutionToolResultErrorCode = "invalid_tool_input" | "unavailable" | "too_many_requests" | "execution_time_exceeded" | "file_not_found";

export type TextEditor20250124 = {
  allowed_callers?: (AllowedCaller)[];
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  /** If true, tool will not be included in initial system prompt. Only loaded when returned via tool_reference from tool search. */
  defer_loading?: boolean;
  input_examples?: ({ [key: string]: JsonValue | undefined })[];
  /** Name of the tool.  This is how the tool will be called by the model and in `tool_use` blocks. */
  name: string;
  /** When true, guarantees schema validation on tool names and inputs */
  strict?: boolean;
  type: string;
};

export type TextEditor20250429 = {
  allowed_callers?: (AllowedCaller)[];
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  /** If true, tool will not be included in initial system prompt. Only loaded when returned via tool_reference from tool search. */
  defer_loading?: boolean;
  input_examples?: ({ [key: string]: JsonValue | undefined })[];
  /** Name of the tool.  This is how the tool will be called by the model and in `tool_use` blocks. */
  name: string;
  /** When true, guarantees schema validation on tool names and inputs */
  strict?: boolean;
  type: string;
};

export type TextEditor20250728 = {
  allowed_callers?: (AllowedCaller)[];
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  /** If true, tool will not be included in initial system prompt. Only loaded when returned via tool_reference from tool search. */
  defer_loading?: boolean;
  input_examples?: ({ [key: string]: JsonValue | undefined })[];
  /** Maximum number of characters to display when viewing a file. If not specified, defaults to displaying the full file. */
  max_characters?: number | null;
  /** Name of the tool.  This is how the tool will be called by the model and in `tool_use` blocks. */
  name: string;
  /** When true, guarantees schema validation on tool names and inputs */
  strict?: boolean;
  type: string;
};

/** Thinking capability details. */
export type ThinkingCapability = {
  /** Whether this capability is supported by the model. */
  supported: boolean;
  /** Supported thinking type configurations. */
  types: ThinkingTypes;
};

export type ThinkingConfigAdaptive = {
  /** Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking#controlling-thinking-display). */
  display?: ThinkingDisplayMode | null;
  type: string;
};

export type ThinkingConfigBetweenTools = {
  type: string;
};

export type ThinkingConfigDisabled = {
  type: string;
};

export type ThinkingConfigEnabled = {
  /** Determines how many tokens Claude can use for its internal reasoning process. Larger budgets can enable more thorough analysis for complex problems, improving response quality.  Must be ≥1024 and less than `max_tokens`.  See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details. */
  budget_tokens: number;
  /** Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking#controlling-thinking-display). */
  display?: ThinkingDisplayMode | null;
  type: string;
};

/** Configuration for Claude's thinking.  With `{"type": "adaptive"}`, Claude decides when and how much to think. With `{"type": "enabled"}` (manual extended thinking), you set a `budget_tokens` of at least 1,024. Thinking tokens count toward your `max_tokens` limit.  Which `type` values are accepted, and what happens when you omit `thinking`, depend on the model. See [thinking](https://platform.claude.com/docs/en/build-with-claude/thinking#configuring-thinking) for each model's behavior. */
export type ThinkingConfigParam = ThinkingConfigEnabled | ThinkingConfigDisabled | ThinkingConfigBetweenTools | ThinkingConfigAdaptive;

export type ThinkingDisplayMode = "summarized" | "omitted";

/** Which `thinking.type` values the model accepts on requests. Read each key on its own: for example, `enabled` can be false while `disabled` is true. */
export type ThinkingTypes = {
  /** Whether the model accepts thinking with type 'adaptive' (the model decides whether and how much to think). */
  adaptive: CapabilitySupport;
  /** Whether the model accepts thinking with type 'between_tools' (thinking turned off, and any short progress updates the model writes between tool calls come back as thinking blocks). False exactly when a request that sends it gets a 400 from this model. A request that sends 'between_tools' can still be rejected for another reason, such as an effort level the model does not allow with thinking off. */
  between_tools: CapabilitySupport;
  /** Whether the model accepts thinking with type 'disabled' (thinking turned off). False exactly when a request that sends it gets a 400 from this model. True on a model that does not support thinking. A request that sends 'disabled' can still be rejected for another reason, such as an effort level the model does not allow with thinking off. */
  disabled: CapabilitySupport;
  /** Whether the model accepts thinking with type 'enabled' (extended thinking with a caller-set `budget_tokens`). */
  enabled: CapabilitySupport;
};

export type Tool = {
  type?: null | string;
  /** Description of what this tool does.  Tool descriptions should be as detailed as possible. The more information that the model has about what the tool is and how to use it, the better it will perform. You can use natural language descriptions to reinforce important aspects of the tool input JSON schema. */
  description?: string;
  /** Name of the tool.  This is how the tool will be called by the model and in `tool_use` blocks. */
  name: string;
  /** [JSON schema](https://json-schema.org/draft/2020-12) for this tool's input.  This defines the shape of the `input` that your tool accepts and that the model will produce. */
  input_schema: InputSchema;
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  /** When true, guarantees schema validation on tool names and inputs */
  strict?: boolean;
  /** Enable eager input streaming for this tool. When true, tool input parameters will be streamed incrementally as they are generated, and types will be inferred on-the-fly rather than buffering the full JSON output. When false, streaming is disabled for this tool even if the fine-grained-tool-streaming beta is active. When null (default), uses the default behavior based on beta headers. */
  eager_input_streaming?: boolean | null;
  allowed_callers?: (AllowedCaller)[];
  /** If true, tool will not be included in initial system prompt. Only loaded when returned via tool_reference from tool search. */
  defer_loading?: boolean;
  input_examples?: ({ [key: string]: JsonValue | undefined })[];
};

/** How the model should use the provided tools. The model can use a specific tool, any available tool, decide by itself, or not use tools at all. */
export type ToolChoice = ToolChoiceAuto | ToolChoiceAny | ToolChoiceTool | ToolChoiceNone;

/** The model will use any available tools. */
export type ToolChoiceAny = {
  /** Whether to disable parallel tool use.  Defaults to `false`. If set to `true`, the model will output exactly one tool use. */
  disable_parallel_tool_use?: boolean;
  type: string;
};

/** The model will automatically decide whether to use tools. */
export type ToolChoiceAuto = {
  /** Whether to disable parallel tool use.  Defaults to `false`. If set to `true`, the model will output at most one tool use. */
  disable_parallel_tool_use?: boolean;
  type: string;
};

/** The model will not be allowed to use tools. */
export type ToolChoiceNone = {
  type: string;
};

/** The model will use the specified tool with `tool_choice.name`. */
export type ToolChoiceTool = {
  /** Whether to disable parallel tool use.  Defaults to `false`. If set to `true`, the model will output exactly one tool use. */
  disable_parallel_tool_use?: boolean;
  /** The name of the tool to use. */
  name: string;
  type: string;
};

export type ToolSearchToolBm2520251119 = {
  allowed_callers?: (AllowedCaller)[];
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  /** If true, tool will not be included in initial system prompt. Only loaded when returned via tool_reference from tool search. */
  defer_loading?: boolean;
  /** Name of the tool.  This is how the tool will be called by the model and in `tool_use` blocks. */
  name: string;
  /** When true, guarantees schema validation on tool names and inputs */
  strict?: boolean;
  type: "tool_search_tool_bm25_20251119" | "tool_search_tool_bm25";
};

export type ToolSearchToolRegex20251119 = {
  allowed_callers?: (AllowedCaller)[];
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  /** If true, tool will not be included in initial system prompt. Only loaded when returned via tool_reference from tool search. */
  defer_loading?: boolean;
  /** Name of the tool.  This is how the tool will be called by the model and in `tool_use` blocks. */
  name: string;
  /** When true, guarantees schema validation on tool names and inputs */
  strict?: boolean;
  type: "tool_search_tool_regex_20251119" | "tool_search_tool_regex";
};

export type ToolSearchToolResultErrorCode = "invalid_tool_input" | "unavailable" | "too_many_requests" | "execution_time_exceeded";

export type UrlImageSource = {
  type: string;
  url: string;
};

export type UrlpdfSource = {
  type: string;
  url: string;
};

export type Usage = {
  /** Breakdown of cached tokens by TTL */
  cache_creation: CacheCreation | null;
  /** The number of input tokens used to create the cache entry. */
  cache_creation_input_tokens: number | null;
  /** The number of input tokens read from the cache. */
  cache_read_input_tokens: number | null;
  /** The geographic region where inference was performed for this request. */
  inference_geo: string | null;
  /** The number of input tokens which were used. */
  input_tokens: number;
  /** The number of output tokens which were used. */
  output_tokens: number;
  /** Breakdown of output tokens by category.  `output_tokens` remains the inclusive, authoritative total used for billing. This object provides a read-only decomposition for observability — for example, how many of the billed output tokens were spent on internal reasoning that may have been summarized before being returned to you. */
  output_tokens_details: OutputTokensDetails | null;
  /** The number of server tool requests. */
  server_tool_use: ServerToolUsage | null;
  /** If the request used the priority, standard, or batch tier. */
  service_tier: "standard" | "priority" | "batch" | null;
  /** The inference speed mode used for this request. */
  speed: Speed | null;
};

export type UserInputMessage = {
  content: InputMessageContent;
  role: string;
};

export type UserLocation = {
  /** The city of the user. */
  city?: string | null;
  /** The two letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the user. */
  country?: string | null;
  /** The region of the user. */
  region?: string | null;
  /** The [IANA timezone](https://nodatime.org/TimeZones) of the user. */
  timezone?: string | null;
  type: string;
};

/** The tool that the model calls when it has nothing to do until a running tool call has a result.  Declare it from the first request of a conversation, so that `tools` does not change midway. A request must declare it once `messages` holds a `tool_result` whose `status` is `running`, or a later result for the same call.  The API does not wait. After a `wait` call, send your next request when a result is ready, or when any `timeout_seconds` in the `wait` call's input or your `max_wait_seconds` has passed. In that request, answer the `wait` call with a `tool_result` of its own, and send each ready result as a `tool_result` with the `tool_use_id` of the call that it belongs to. */
export type WaitTool20261101 = {
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  /** The longest that one wait may last, in seconds. The model is told this limit. The API does not enforce it, so your code must end the wait. */
  max_wait_seconds?: number;
  /** Name of the tool.  This is how the tool will be called by the model and in `tool_use` blocks. */
  name: string;
  type: string;
};

export type WebFetchToolResultErrorCode = "invalid_tool_input" | "url_too_long" | "url_not_allowed" | "url_not_in_prior_context" | "url_not_accessible" | "unsupported_content_type" | "too_many_requests" | "max_uses_exceeded" | "unavailable" | "content_too_large";

export type WebFetchTool20250910 = {
  allowed_callers?: (AllowedCaller)[];
  /** List of domains to allow fetching from */
  allowed_domains?: (string)[] | null;
  /** List of domains to block fetching from */
  blocked_domains?: (string)[] | null;
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  /** Citations configuration for fetched documents. Citations are disabled by default. */
  citations?: RequestCitationsConfig | null;
  /** If true, tool will not be included in initial system prompt. Only loaded when returned via tool_reference from tool search. */
  defer_loading?: boolean;
  /** Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs. */
  max_content_tokens?: number | null;
  /** Maximum number of times the tool can be used in the API request. */
  max_uses?: number | null;
  /** Name of the tool.  This is how the tool will be called by the model and in `tool_use` blocks. */
  name: string;
  /** When true, guarantees schema validation on tool names and inputs */
  strict?: boolean;
  type: string;
  /** Which sources contribute to the set of URLs the tool may fetch. Omitted means every source. */
  url_sources?: WebFetchUrlSources | null;
};

export type WebFetchTool20260209 = {
  allowed_callers?: (AllowedCaller)[];
  /** List of domains to allow fetching from */
  allowed_domains?: (string)[] | null;
  /** List of domains to block fetching from */
  blocked_domains?: (string)[] | null;
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  /** Citations configuration for fetched documents. Citations are disabled by default. */
  citations?: RequestCitationsConfig | null;
  /** If true, tool will not be included in initial system prompt. Only loaded when returned via tool_reference from tool search. */
  defer_loading?: boolean;
  /** Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs. */
  max_content_tokens?: number | null;
  /** Maximum number of times the tool can be used in the API request. */
  max_uses?: number | null;
  /** Name of the tool.  This is how the tool will be called by the model and in `tool_use` blocks. */
  name: string;
  /** When true, guarantees schema validation on tool names and inputs */
  strict?: boolean;
  type: string;
  /** Which sources contribute to the set of URLs the tool may fetch. Omitted means every source. */
  url_sources?: WebFetchUrlSources | null;
};

/** Web fetch tool with use_cache parameter for bypassing cached content. */
export type WebFetchTool20260309 = {
  allowed_callers?: (AllowedCaller)[];
  /** List of domains to allow fetching from */
  allowed_domains?: (string)[] | null;
  /** List of domains to block fetching from */
  blocked_domains?: (string)[] | null;
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  /** Citations configuration for fetched documents. Citations are disabled by default. */
  citations?: RequestCitationsConfig | null;
  /** If true, tool will not be included in initial system prompt. Only loaded when returned via tool_reference from tool search. */
  defer_loading?: boolean;
  /** Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs. */
  max_content_tokens?: number | null;
  /** Maximum number of times the tool can be used in the API request. */
  max_uses?: number | null;
  /** Name of the tool.  This is how the tool will be called by the model and in `tool_use` blocks. */
  name: string;
  /** When true, guarantees schema validation on tool names and inputs */
  strict?: boolean;
  type: string;
  /** Which sources contribute to the set of URLs the tool may fetch. Omitted means every source. */
  url_sources?: WebFetchUrlSources | null;
  /** Whether to use cached content. Set to false to bypass the cache and fetch fresh content. Only set to false when the user explicitly requests fresh content or when fetching rapidly-changing sources. */
  use_cache?: boolean;
};

export type WebFetchTool20260318 = {
  allowed_callers?: (AllowedCaller)[];
  /** List of domains to allow fetching from */
  allowed_domains?: (string)[] | null;
  /** List of domains to block fetching from */
  blocked_domains?: (string)[] | null;
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  /** Citations configuration for fetched documents. Citations are disabled by default. */
  citations?: RequestCitationsConfig | null;
  /** If true, tool will not be included in initial system prompt. Only loaded when returned via tool_reference from tool search. */
  defer_loading?: boolean;
  /** Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs. */
  max_content_tokens?: number | null;
  /** Maximum number of times the tool can be used in the API request. */
  max_uses?: number | null;
  /** Name of the tool.  This is how the tool will be called by the model and in `tool_use` blocks. */
  name: string;
  /** How this tool's result blocks appear in the API response when the result was consumed by a completed code_execution call in the same turn. 'full' returns the complete content (default). 'excluded' drops the nested server_tool_use and result block pair entirely. Results from direct calls, or from code_execution calls that paused before completing, are always returned in full so they can be sent back on the next turn. */
  response_inclusion?: "full" | "excluded";
  /** When true, guarantees schema validation on tool names and inputs */
  strict?: boolean;
  type: string;
  /** Which sources contribute to the set of URLs the tool may fetch. Omitted means every source. */
  url_sources?: WebFetchUrlSources | null;
  /** Whether to use cached content. Set to false to bypass the cache and fetch fresh content. Only set to false when the user explicitly requests fresh content or when fetching rapidly-changing sources. */
  use_cache?: boolean;
};

/** The ``url_sources`` variant under which a source contributes in full: every result of the tool filter's source, or all user input. */
export type WebFetchUrlSourceAll = {
  type: string;
};

/** The tool filter variant under which every result but the named tools' contributes. */
export type WebFetchUrlSourceExcept = {
  tools: (WebFetchUrlSourceToolReference)[];
  type: string;
};

/** The ``url_sources`` variant under which a source contributes nothing: no result of the tool filter's source, or no user input. */
export type WebFetchUrlSourceNone = {
  type: string;
};

/** The tool filter variant under which only the named tools' results contribute. */
export type WebFetchUrlSourceOnly = {
  tools: (WebFetchUrlSourceToolReference)[];
  type: string;
};

/** One entry of a tool filter's ``tools``: it must name a tool declared in this request's ``tools[]``. */
export type WebFetchUrlSourceToolReference = {
  name: string;
  type: string;
};

/** Which sources contribute to the set of URLs web fetch may fetch.  Each key is a tagged variant: ``user_input`` is ``all`` or ``none``; the two tool filters are ``all``, ``none``, ``only`` (only the named tools' results) or ``except`` (every result but the named tools'). A named tool must be declared in this request's ``tools[]``. */
export type WebFetchUrlSources = {
  /** Which client tools' results contribute fetchable URLs: "all", "none", or an only or except list of client tool names from tools[]. */
  client_tool_results?: WebFetchUrlSourceAll | WebFetchUrlSourceNone | WebFetchUrlSourceOnly | WebFetchUrlSourceExcept;
  /** Which server tools' results contribute fetchable URLs: "all", "none", or an only or except list of server tool names from tools[]; only web_search and web_fetch results ever contribute. */
  server_tool_results?: WebFetchUrlSourceAll | WebFetchUrlSourceNone | WebFetchUrlSourceOnly | WebFetchUrlSourceExcept;
  /** Whether URLs in user messages are fetchable: "all" or "none". */
  user_input?: WebFetchUrlSourceAll | WebFetchUrlSourceNone;
};

export type WebSearchToolResultErrorCode = "invalid_tool_input" | "unavailable" | "max_uses_exceeded" | "too_many_requests" | "query_too_long" | "request_too_large";

export type WebSearchTool20250305 = {
  allowed_callers?: (AllowedCaller)[];
  /** If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`. */
  allowed_domains?: (string)[] | null;
  /** If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`. */
  blocked_domains?: (string)[] | null;
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  /** If true, tool will not be included in initial system prompt. Only loaded when returned via tool_reference from tool search. */
  defer_loading?: boolean;
  /** Maximum number of times the tool can be used in the API request. */
  max_uses?: number | null;
  /** Name of the tool.  This is how the tool will be called by the model and in `tool_use` blocks. */
  name: string;
  /** When true, guarantees schema validation on tool names and inputs */
  strict?: boolean;
  type: string;
  /** Parameters for the user's location. Used to provide more relevant search results. */
  user_location?: UserLocation | null;
};

export type WebSearchTool20260209 = {
  allowed_callers?: (AllowedCaller)[];
  /** If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`. */
  allowed_domains?: (string)[] | null;
  /** If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`. */
  blocked_domains?: (string)[] | null;
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  /** If true, tool will not be included in initial system prompt. Only loaded when returned via tool_reference from tool search. */
  defer_loading?: boolean;
  /** Maximum number of times the tool can be used in the API request. */
  max_uses?: number | null;
  /** Name of the tool.  This is how the tool will be called by the model and in `tool_use` blocks. */
  name: string;
  /** When true, guarantees schema validation on tool names and inputs */
  strict?: boolean;
  type: string;
  /** Parameters for the user's location. Used to provide more relevant search results. */
  user_location?: UserLocation | null;
};

export type WebSearchTool20260318 = {
  allowed_callers?: (AllowedCaller)[];
  /** If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`. */
  allowed_domains?: (string)[] | null;
  /** If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`. */
  blocked_domains?: (string)[] | null;
  /** Create a cache control breakpoint at this content block. */
  cache_control?: CacheControlEphemeral | null;
  /** If true, tool will not be included in initial system prompt. Only loaded when returned via tool_reference from tool search. */
  defer_loading?: boolean;
  /** Maximum number of times the tool can be used in the API request. */
  max_uses?: number | null;
  /** Name of the tool.  This is how the tool will be called by the model and in `tool_use` blocks. */
  name: string;
  /** How this tool's result blocks appear in the API response when the result was consumed by a completed code_execution call in the same turn. 'full' returns the complete content (default). 'excluded' drops the nested server_tool_use and result block pair entirely. Results from direct calls, or from code_execution calls that paused before completing, are always returned in full so they can be sent back on the next turn. */
  response_inclusion?: "full" | "excluded";
  /** When true, guarantees schema validation on tool names and inputs */
  strict?: boolean;
  type: string;
  /** Parameters for the user's location. Used to provide more relevant search results. */
  user_location?: UserLocation | null;
};
