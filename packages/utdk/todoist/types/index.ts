import type { ActivityObjectType, AnyProjectOrderKeyViewResponse, ApiColorId, GetDataV2Response, IdMappingsMultipleResponse, ItemSyncView, LabelOrderKeyRestView, NoteSyncView, NotificationSyncView, PaginatedListActivityEvents, PaginatedListAnyProjectOrderKeyViewResponse, PaginatedListCollaborator, PaginatedListItemSyncView, PaginatedListLabelOrderKeyRestView, PaginatedListNoteSyncView, PaginatedListNotificationSyncView, PaginatedListSectionOrderKeyView, PaginatedListSharedLabelName, ProductivityStatsResponse, ProjectImportCreateResponse, ProjectImportCreateResponseWithObjects, ProjectImportResponse, ProjectViewStyleV1, QuickAddResponse, ReminderDueAttribute, ReminderIsUrgentAttribute, ReminderServiceTypeAttribute, ReminderTaskIdAttribute, RoleToActionMappingView, SectionOrderKeyView, SectionsOrderKeyArchiveResponse, TasksCompletedDateResponse, UpdateReminderIsUrgentAttribute, UploadResult, UserSyncView } from "./schemas.js";

export type TodoistClient = {
  /**
   * Get the user's archived projects.
   */
  getArchived: (input: {
    cursor?: string | null;
    /** The number of objects to return in a page */
    limit?: number;
  }) => Promise<PaginatedListAnyProjectOrderKeyViewResponse>;

  /**
   * List the archived sections of a project, most recently archived first.  Walk pages by passing the `next_cursor` value from the previous response as `cursor`. `last_seen_id` is an alternative; passing both is rejected. `completed_info` holds the completed-task count of each returned section, matched by `section_id`; sections with no completed tasks have no entry, so a missing count means zero.  Returns `FORBIDDEN` when the user cannot view the project's completed tasks, which includes projects not shared with them, and `NOT_FOUND` when the project itself cannot be found.
   */
  getArchivedSectionsByOrderKey: (input: {
    /** ID of the project whose archived sections to list. */
    project_id: string;
    /** ID of the last archived section already seen. Only sections archived before it are returned. Cannot be combined with `cursor`. */
    last_seen_id?: string | null;
    cursor?: string | null;
    /** Maximum number of archived sections to return. */
    limit?: number;
  }) => Promise<SectionsOrderKeyArchiveResponse>;

  /**
   * Search active user projects by name.  This is a paginated endpoint. See the [Pagination guide](#tag/Pagination) for details on using cursor-based pagination.
   */
  searchProjects: (input: {
    /** Search query to match project names. Matching is case-insensitive. Queries are matched literally unless `*` (wildcard) is included. Use `\*` for literal asterisk and `\\` for literal backslash. */
    query: string;
    cursor?: string | null;
    /** The number of objects to return in a page */
    limit?: number;
  }) => Promise<PaginatedListAnyProjectOrderKeyViewResponse>;

  /**
   * Search active sections by name, optionally filtered by project or workspace.  This is a paginated endpoint. See the [Pagination guide](#tag/Pagination) for details on using cursor-based pagination.
   */
  searchSections: (input: {
    /** Search query to match section names. Matching is case-insensitive. Queries are matched literally unless `*` (wildcard) is included. Use `\*` for literal asterisk and `\\` for literal backslash. */
    query: string;
    /** String ID of the project to search sections from. If omitted or null, search sections from all projects. If provided, workspace_id is ignored. */
    project_id?: string | null;
    /** Numeric ID of the workspace to search sections from, limited to the user's joined projects. If omitted or null, search sections from all projects. Ignored if project_id is also provided. */
    workspace_id?: number | null;
    cursor?: string | null;
    /** The number of objects to return in a page */
    limit?: number;
  }) => Promise<PaginatedListSectionOrderKeyView>;

  /**
   * Search user labels by name, sorted by `order_key`.  This is a paginated endpoint. See the [Pagination guide](#tag/Pagination) for details on using cursor-based pagination.
   */
  searchLabels: (input: {
    /** Search query to match label names. Matching is case-insensitive. Queries are matched literally unless `*` (wildcard) is included. Use `\*` for literal asterisk and `\\` for literal backslash. */
    query: string;
    cursor?: string | null;
    /** The number of objects to return in a page */
    limit?: number;
  }) => Promise<PaginatedListLabelOrderKeyRestView>;

  /**
   * Get all active user projects, optionally filtered by folder or workspace.  This is a paginated endpoint. See the [Pagination guide](#tag/Pagination) for details on using cursor-based pagination.
   */
  getProjects: (input: {
    /** Filter projects to only those in this folder. If provided, workspace_id is ignored. */
    folder_id?: number | null;
    /** Filter projects to only those in this workspace. Ignored if folder_id is also provided. */
    workspace_id?: number | null;
    cursor?: string | null;
    /** The number of objects to return in a page */
    limit?: number;
  }) => Promise<PaginatedListAnyProjectOrderKeyViewResponse>;

  /**
   * Creates a new project and returns it
   */
  createProject: (input: {
    /** Name of the project. */
    name: string;
    /** Description of the project. */
    description?: string | null;
    /** Parent project ID. If provided, creates this project as a sub-project */
    parent_id?: string | null;
    /** Color of the project icon. */
    color?: ApiColorId;
    /** Project icon name. Pass null or omit it for the default icon. */
    icon?: "briefcase" | "folder" | "diagram" | "headset" | "microphone" | "flag" | "bullseye" | "house" | "heart" | "airplane" | "gift" | "pin" | "school_cap" | "lightbulb" | "star" | "command_prompt" | "laptop" | "envelope" | "calendar" | "person" | "sofa" | "cup_and_heat_waves" | "paintpalette" | "broom" | "sun_max" | "moon" | "beach_umbrella" | "pizza" | "checkmark_line_3" | "basketball" | "face_smiling" | "dog" | "dollarsign" | "smartphone" | "person_2" | "chart_line_uptrend_xyaxis_in_square" | "laboratory_flask" | "telescope" | "book" | "document" | "sparkles" | "video" | "paintbrush" | "puzzlepiece_extension" | "clock" | "pills" | "birthday_cake" | "stethoscope" | "apple" | null;
    /** Whether the project is a favorite for the user. */
    is_favorite?: boolean;
    /** View style of the project. */
    view_style?: ProjectViewStyleV1 | null;
    /** Workspace ID. If provided, creates a workspace project instead of a personal project. */
    workspace_id?: number | null;
    /** Order key that places the project among its siblings. Only supported for personal projects. Omit it to add the project at the bottom. */
    order_key?: string | null;
    /** Order key that places the project in the workspace's shared order. Only supported for workspace projects. Omit it to add the project at the bottom. */
    default_order_key?: string | null;
  }) => Promise<AnyProjectOrderKeyViewResponse>;

  /**
   * Get all active sections for the user, optionally filtered by project or workspace.  This is a paginated endpoint. See the [Pagination guide](#tag/Pagination) for details on using cursor-based pagination.
   */
  getSections: (input: {
    /** String ID of the project to get sections from. If omitted or null, get sections from all projects. If provided, workspace_id is ignored. */
    project_id?: string | null;
    /** Numeric ID of the workspace to get sections from, limited to the user's joined projects. If omitted or null, get sections from all projects. Ignored if project_id is also provided. */
    workspace_id?: number | null;
    cursor?: string | null;
    /** The number of objects to return in a page */
    limit?: number;
    public_key?: string | null;
  }) => Promise<PaginatedListSectionOrderKeyView>;

  /**
   * Create a new section
   */
  createSection: (input: {
    /** Name of the new section. */
    name: string;
    /** ID of the project to add the section to */
    project_id: string;
    /** Order key that places the section in the project. Omit it to add the section at the bottom. */
    order_key?: string | null;
    /** Description of the new section. */
    description?: string | null;
  }) => Promise<SectionOrderKeyView>;

  /**
   * Get all user labels, sorted by `order_key`.  This is a paginated endpoint. See the [Pagination guide](#tag/Pagination) for details on using cursor-based pagination.
   */
  getLabels: (input: {
    cursor?: string | null;
    /** The number of objects to return in a page */
    limit?: number;
  }) => Promise<PaginatedListLabelOrderKeyRestView>;

  /**
   * Create a personal label.  Premium limits apply to personal label creation. Free users who exceed the plan limit receive a premium-only error.
   */
  createLabel: (input: {
    /** Name of the new label. */
    name: string;
    /** Label color. */
    color?: ApiColorId;
    /** Whether the label is marked as a favorite. */
    is_favorite?: boolean;
    /** Order key that places the label in the list. Omit it to add the label at the bottom. */
    order_key?: string | null;
  }) => Promise<LabelOrderKeyRestView>;

  /**
   * Removes the authenticated user's reaction from a task or project comment.  Removing a reaction the user has not added succeeds without changing the reactions. Other users' reactions are not affected.
   */
  removeCommentReaction: (input: {
    /** Reaction emoji. */
    reaction: string;
    /** String ID of the comment */
    comment_id: string;
  }) => Promise<undefined>;

  /**
   * Remove the given shared label from all active tasks
   */
  sharedLabelsRemove: (input: {
    /** Shared label name to remove from matching tasks. */
    name: string;
  }) => Promise<undefined>;

  /**
   * Rename the given shared label from all active tasks
   */
  sharedLabelsRename: (input: {
    /** Current shared label name to rename. */
    name: string;
    /** New shared label name to apply to matching tasks. */
    new_name: string;
  }) => Promise<undefined>;

  /**
   * Retrieves completed tasks by completion date for a period of up to 3 months.  It can retrieve completed tasks:  - From all the projects the user has joined in a workspace - From all the projects of the user - That match many [supported   filters](https://todoist.com/help/articles/introduction-to-filters-V98wIH)  By default, the response is limited to a page containing a maximum of 50 items (configurable using `limit`).  Subsequent pages of results can be fetched by using the `next_cursor` value from the response as the `cursor` value for the next request.  **Note:** Recurring tasks are returned only if permanently completed. Individual occurrences are not included. Use the activity log to see when each occurrence was completed.
   */
  tasksCompletedByCompletionDate: (input: {
    /** Start of the completion date range, inclusive. */
    since: string;
    /** End of the completion date range, exclusive. */
    until: string;
    /** Workspace ID to limit completed tasks to. */
    workspace_id?: number | null;
    /** Project ID to limit completed tasks to. */
    project_id?: string | null;
    /** Section ID to limit completed tasks to. */
    section_id?: string | null;
    /** Parent task ID to limit completed subtasks to. */
    parent_id?: string | null;
    /** Todoist filter query to limit completed tasks. */
    filter_query?: string | null;
    /** Language code used to parse `filter_query`. */
    filter_lang?: string | null;
    cursor?: string | null;
    /** Maximum number of completed tasks to return. */
    limit?: number;
    public_key?: string | null;
  }) => Promise<TasksCompletedDateResponse>;

  /**
   * Retrieves completed tasks by due date for a period of up to 6 weeks.  It can retrieve completed tasks:  - From within a project, section, or parent item - From all the projects the user has joined in a workspace - From all the projects of the user - That match many [supported   filters](https://todoist.com/help/articles/introduction-to-filters-V98wIH)  By default, the response is limited to a page containing a maximum of 50 items (configurable using `limit`).  Subsequent pages of results can be fetched by using the `next_cursor` value from the response as the `cursor` value for the next request.  **Note:** In API v1, recurring tasks are returned only if permanently completed. Individual occurrences are not included. Use the activity log to see when each occurrence was completed.
   */
  tasksCompletedByDueDate: (input: {
    /** Start of the due date range, inclusive. */
    since: string;
    /** End of the due date range, exclusive. */
    until: string;
    /** Workspace ID to limit completed tasks to. */
    workspace_id?: number | null;
    /** Project ID to limit completed tasks to. */
    project_id?: string | null;
    /** Section ID to limit completed tasks to. */
    section_id?: string | null;
    /** Parent task ID to limit completed subtasks to. */
    parent_id?: string | null;
    /** Todoist filter query to limit completed tasks. */
    filter_query?: string | null;
    /** Language code used to parse `filter_query`. */
    filter_lang?: string | null;
    cursor?: string | null;
    /** Maximum number of completed tasks to return. */
    limit?: number;
  }) => Promise<TasksCompletedDateResponse>;

  /**
   * Get comprehensive productivity statistics for the authenticated user. This endpoint is used to display information about the [Karma system](https://www.todoist.com/help/articles/introduction-to-karma-OgWkWy).  Returns detailed completion statistics including:  - Daily completion counts with per-project breakdowns for the last 7 days - Weekly completion counts with per-project breakdowns for the last 4 weeks - Total completed task count - Karma score, trend, graph data, and update history - Goal settings (daily/weekly goals, ignore days, vacation mode) - Streak information (current, last, and maximum daily and weekly streaks) - Project color mappings for visualization
   */
  getProductivityStats: () => Promise<ProductivityStatsResponse>;

  /**
   * Marks a previously archived project as active again. For personal projects, this will make the project visible again for the initiating user. For workspace projects, this will make the project visible again for all applicable workspace users.
   */
  unarchiveProject: (input: {
    /** String ID of the project */
    project_id: string;
  }) => Promise<AnyProjectOrderKeyViewResponse>;

  /**
   * Marks a section as active again.
   */
  unarchiveSection: (input: {
    /** String ID of the section */
    section_id: string;
  }) => Promise<SectionOrderKeyView>;

  /**
   * Marks a project as archived. For personal projects, this will archive it just for the initiating user (leaving it visible to any other collaborators). For workspace projects, this will archive it for all workspace users, removing it from view.
   */
  archiveProject: (input: {
    /** String ID of the project */
    project_id: string;
  }) => Promise<AnyProjectOrderKeyViewResponse>;

  /**
   * Marks a section as archived.
   */
  archiveSection: (input: {
    /** String ID of the section */
    section_id: string;
  }) => Promise<SectionOrderKeyView>;

  /**
   * Create a project from a template, returning only its ID and success status.  Requires `data:read_write`. Setup templates are not supported. Workspace templates can only be imported into their associated workspace. Calendar defaults are applied to the project according to the destination plan.
   */
  createProjectFromTemplate: (input: {
    /** Curated template slug or saved template ID with a `UT_` prefix. */
    template_id: string;
    /** Project name. Empty or omitted uses the localized template name. */
    name?: string;
    /** Locale for curated template content, with the template's English fallback. */
    locale?: string;
    /** Destination workspace ID. Omit to create a personal project. */
    workspace_id?: string | null;
    /** Destination folder ID. Requires workspace_id and a folder in that workspace. */
    folder_id?: string | null;
  }) => Promise<ProjectImportCreateResponse>;

  /**
   * Returns a list of all the available roles and the associated actions they can perform in a project.
   */
  permissions: () => Promise<RoleToActionMappingView>;

  /**
   * Create a project from CSV and return its ID and imported objects.  Send a multipart file upload or raw CSV request body. For raw CSV, pass name and optional workspace_id as query parameters. Invalid UTF-8 bytes are replaced.
   */
  createProjectFromCsv: (input: {
    /** Name of the new project. */
    name: string;
    /** Workspace ID for the new project. Omit to create a personal project. */
    workspace_id?: string | null;
    /** The file to upload. */
    file: string;
    /** Send in the query string for raw uploads, or the form for multipart uploads. Required for raw uploads. */
    queryName?: string;
    /** Send in the query string for raw uploads, or the form for multipart uploads. */
    queryWorkspaceId?: string | null;
  }, options?: { query?: { name?: string; workspace_id?: string | null } }) => Promise<ProjectImportCreateResponseWithObjects>;

  /**
   * Import a project template, returning tasks, comments, reminders and applied defaults.  Requires `data:read_write` and permission to apply templates to the project. The project must be active and unfrozen. Workspace templates can only be imported into their associated workspace. Setup templates are rejected; use `/templates/{template_id}/use`. The `projects` array is empty.
   */
  importProjectTemplate: (input: {
    /** Curated template slug or saved template ID with a `UT_` prefix. */
    template_id: string;
    /** Locale for curated template content, with the template's English fallback. */
    locale?: string;
    /** ID of the project to import into. */
    project_id: string;
  }) => Promise<ProjectImportResponse>;

  /**
   * Get all collaborators for a given project.  This is a paginated endpoint. See the [Pagination guide](#tag/Pagination) for details on using cursor-based pagination.
   */
  getProjectCollaborators: (input: {
    /** String ID of the project */
    project_id: string;
    cursor?: string | null;
    /** The number of objects to return in a page */
    limit?: number;
    public_key?: string | null;
  }) => Promise<PaginatedListCollaborator>;

  /**
   * Adds the authenticated user's reaction to a task or project comment and returns the updated comment.  Adding a reaction the user has already added leaves the reactions unchanged. Returns an error if the comment's stored reactions would exceed 65,535 bytes.
   */
  addCommentReaction: (input: {
    /** Reaction emoji. */
    reaction: string;
    /** String ID of the comment */
    comment_id: string;
  }) => Promise<NoteSyncView>;

  /**
   * Import CSV into an existing project and return the imported objects.  Send a multipart file upload or raw CSV request body. CSV is decoded as UTF-8, replacing invalid bytes, and must include TYPE and CONTENT header columns.
   */
  importProjectCsv: (input: {
    /** The file to upload. */
    file: string;
    /** ID of the project to import the CSV into. */
    project_id: string;
  }) => Promise<ProjectImportResponse>;

  /**
   * _Only used for workspaces_  This endpoint is used to join a workspace project by a workspace_user and is only usable by the workspace user.
   */
  join: (input: {
    /** String ID of the workspace project to join. */
    project_id: string;
  }) => Promise<GetDataV2Response>;

  /**
   * Returns a set of unique strings containing [shared labels](https://www.todoist.com/help/articles/introduction-to-labels-dSo2eE#h_01HE1NNWMV8MCXNVF10GT13ZEX) from active tasks.
   */
  sharedLabels: (input: {
    /** Whether to exclude the user's personal labels from the shared label names. */
    omit_personal?: boolean;
    cursor?: string | null;
    /** The number of objects to return in a page */
    limit?: number;
  }) => Promise<PaginatedListSharedLabelName>;

  /**
   * Get all tasks matching the filter.  `project_id`, `section_id` and `parent_id` narrow the matches further. Like every filter, this searches only the projects the user has joined, so a project, section or parent outside them, or one that doesn't exist, returns no tasks.  This is a paginated endpoint. See the [Pagination guide](#tag/Pagination) for details on using cursor-based pagination.
   */
  getTasksByFilter: (input: {
    /** Filter by any [supported filter](https://todoist.com/help/articles/introduction-to-filters-V98wIH). Multiple filters (using the comma `,` operator) are not supported. */
    query: string;
    /** IETF language tag defining what language filter is written in, if differs from default English */
    lang?: string | null;
    /** Only return matching tasks in this project, as `GET /tasks` does. Tasks in its sub-projects are not included. */
    project_id?: string | null;
    /** Only return matching tasks in this section, as `GET /tasks` does. */
    section_id?: string | null;
    /** Only return matching direct sub-tasks of this task, as `GET /tasks` does. */
    parent_id?: string | null;
    cursor?: string | null;
    /** The number of objects to return in a page */
    limit?: number;
  }) => Promise<PaginatedListItemSyncView>;

  /**
   * Add a new task using Quick Add with natural language processing.  Quick Add allows creating tasks with rich metadata using natural language text. This endpoint uses the same parsing engine as Todoist's official clients, supporting dates, projects, labels, priorities, assignees, and more in a single text string.  ## Basic Syntax Overview  - **Due dates**: Natural language like `today`, `tomorrow at 5pm`, `next Monday` - **Projects**: `#ProjectName` (use `#My\\ Project` for names with spaces) - **Sections**: `/SectionName` (requires a project to be specified) - **Labels**: `@labelname` (multiple labels supported) - **Priority**: `p1` to `p4`, `P1` to `P4`, or `!!1` to `!!4` - **Assignees**: `+Name` (requires a project to be specified) - **Deadlines**: `{date expression}` (e.g., `{tomorrow}`, `{in 3 days}`) - **Reminders**: `!30m` (30 min before), `!1h` (1 hour before), `!0mb` (at due time),   `!14:00` (absolute time), `!30 min before` (verbose, English only) - **Descriptions**: ` // description text` (must be at the end)  ## Examples  - `"Buy milk today at 5pm #Shopping @groceries p1"` - `"Team meeting next Monday at 10am #Work +JohnDoe !30m"` - `"Review PR {Friday} // Check the new authentication flow"` - `"Submit report tomorrow #Work /Urgent @important // Include Q3 metrics"`  ## Important Notes  - Natural language date parsing supports multiple languages based on account settings - If parsing fails for any element, the task is still created (with unparsed text   remaining in the content) - The task is created before its comment and reminder, so an error response can   still leave a created task behind - Use the `meta` parameter to see detailed parsing results for debugging  For comprehensive documentation including all supported date formats, language support, and advanced syntax, see the [Quick Add help article](https://www.todoist.com/help/articles/use-task-quick-add-in-todoist-va4Lhpzz).
   */
  quickAdd: (input: {
    /** The text of the task to parse using Quick Add syntax. See the endpoint description for supported syntax elements. */
    text: string;
    /** A note to attach to the task. The note content is added as a comment on the created task. If the user's plan does not support comments, this parameter is ignored. */
    note?: string | null;
    /** A reminder date in natural language format, similar to due date parsing. If the user's plan does not support reminders, this parameter is ignored. If the reminder text cannot be parsed or the reminder cannot be set (e.g. its time has passed or the reminder limit is reached), it is silently ignored. Any other error creating the reminder is returned, even though the task was already created. */
    reminder?: string | null;
    /** When enabled, the default reminder will be added to the new item if it has a due date with time set. See also the [auto_reminder user option](#tag/Sync/User) for more info about the default reminder. */
    auto_reminder?: boolean;
    /** When enabled, the response includes a `meta` object containing the detailed parsing results. This shows exactly how the Quick Add text was interpreted, including which project, labels, due date, priority, etc. were detected. Useful for debugging parsing behavior or building integrations that need to understand how text was parsed. */
    meta?: boolean;
  }) => Promise<QuickAddResponse>;

  /**
   * Reopens a task.  Any ancestor tasks or sections will also be marked as uncomplete and restored from history.  The reinstated tasks and sections will appear at the end of the list within their parent, after any previously active tasks.
   */
  reopenTask: (input: {
    /** String ID of the task */
    task_id: string;
  }) => Promise<undefined>;

  /**
   * Closes a task.  The command performs in the same way as our official clients:  Regular tasks are marked complete and moved to history, along with their subtasks. Tasks with [recurring due dates](https://todoist.com/help/articles/introduction-to-recurring-dates-YUYVJJAV) will be scheduled to their next occurrence.
   */
  closeTask: (input: {
    /** String ID of the task */
    task_id: string;
  }) => Promise<undefined>;

  /**
   * Moves task to another project, section or parent.
   */
  moveTask: (input: {
    /** ID of the project to move the task to */
    project_id?: string | null;
    /** ID of the section to move the task to */
    section_id?: string | null;
    /** ID of the parent task to move the task under */
    parent_id?: string | null;
    /** ID of the task to move */
    task_id: string;
  }) => Promise<ItemSyncView>;

  /**
   * Returns a project object related to the given ID
   */
  getProject: (input: {
    /** String ID of the project */
    project_id: string;
  }) => Promise<AnyProjectOrderKeyViewResponse>;

  /**
   * Updates a project and returns it.
   */
  updateProject: (input: {
    /** Updated project name. Passing null or omitting this field will leave it unchanged. */
    name?: string | null;
    /** Updated project description. Passing null or omitting this field will leave it unchanged. */
    description?: string | null;
    /** Updated project color. Passing null or omitting this field will leave it unchanged. */
    color?: ApiColorId | null;
    /** Updated project icon name. Pass null to reset to the default icon. Omit this field to keep it unchanged. */
    icon?: "briefcase" | "folder" | "diagram" | "headset" | "microphone" | "flag" | "bullseye" | "house" | "heart" | "airplane" | "gift" | "pin" | "school_cap" | "lightbulb" | "star" | "command_prompt" | "laptop" | "envelope" | "calendar" | "person" | "sofa" | "cup_and_heat_waves" | "paintpalette" | "broom" | "sun_max" | "moon" | "beach_umbrella" | "pizza" | "checkmark_line_3" | "basketball" | "face_smiling" | "dog" | "dollarsign" | "smartphone" | "person_2" | "chart_line_uptrend_xyaxis_in_square" | "laboratory_flask" | "telescope" | "book" | "document" | "sparkles" | "video" | "paintbrush" | "puzzlepiece_extension" | "clock" | "pills" | "birthday_cake" | "stethoscope" | "apple" | null;
    /** Whether the project is marked as a favorite. Passing null or omitting this field will leave it unchanged. */
    is_favorite?: boolean | null;
    /** Updated project view style. Passing null or omitting this field will leave it unchanged. */
    view_style?: ProjectViewStyleV1 | null;
    /** Order key that places the project among its siblings. Only supported for personal projects. Passing null or omitting this field will leave it unchanged. */
    order_key?: string | null;
    /** Order key that places the project in the workspace's shared order. Only supported for workspace projects. Passing null or omitting this field will leave it unchanged. */
    default_order_key?: string | null;
    /** Whether the project is collapsed. Passing null or omitting this field will leave it unchanged. */
    is_collapsed?: boolean | null;
    /** Folder to move the project into. Only supported for workspace projects. Pass null to clear the value. Omit this field to keep it unchanged. */
    folder_id?: number | null;
    /** String ID of the project */
    project_id: string;
  }) => Promise<AnyProjectOrderKeyViewResponse>;

  /**
   * Deletes a project and all of its sections and tasks.
   */
  deleteProject: (input: {
    /** String ID of the project */
    project_id: string;
  }) => Promise<undefined>;

  /**
   * Return the section for the given section ID
   */
  getSection: (input: {
    /** String ID of the section */
    section_id: string;
    public_key?: string | null;
  }) => Promise<SectionOrderKeyView>;

  /**
   * Update a section.
   */
  updateSection: (input: {
    /** Updated section name. Passing null or omitting this field will leave it unchanged. */
    name?: string | null;
    /** Order key that places the section in the project. Passing null or omitting this field will leave it unchanged. */
    order_key?: string | null;
    /** Updated collapsed state of the section. Passing null or omitting this field will leave it unchanged. */
    is_collapsed?: boolean | null;
    /** Updated section description. Pass null to clear the value. Omit this field to keep it unchanged. */
    description?: string | null;
    /** String ID of the section */
    section_id: string;
  }) => Promise<SectionOrderKeyView>;

  /**
   * Delete the section and all of its tasks
   */
  deleteSection: (input: {
    /** String ID of the section */
    section_id: string;
  }) => Promise<undefined>;

  /**
   * Return a personal label by ID.  Returns `NOT_FOUND` when the label does not exist or the ID is invalid.
   */
  getLabel: (input: {
    /** String ID of the label */
    label_id: number;
  }) => Promise<LabelOrderKeyRestView>;

  /**
   * Update a personal label.  At least one mutable field must be provided. Passing `null` for an optional field keeps the existing value unchanged.
   */
  updateLabel: (input: {
    /** Updated label name. Passing null or omitting this field will leave it unchanged. */
    name?: string | null;
    /** Label color. Passing null or omitting this field will leave it unchanged. */
    color?: ApiColorId | null;
    /** Whether the label is marked as a favorite. Passing null or omitting this field will leave it unchanged. */
    is_favorite?: boolean | null;
    /** Order key that places the label in the list. `null` keeps the current key. */
    order_key?: string | null;
    /** String ID of the label */
    label_id: number;
  }) => Promise<LabelOrderKeyRestView>;

  /**
   * Deletes a personal label. All instances of the label will be removed from tasks
   */
  deleteLabel: (input: {
    /** String ID of the label */
    label_id: number;
  }) => Promise<undefined>;

  /**
   * Translates IDs from v1 to v2 or vice versa.  IDs are not unique across object types, hence the need to specify the object type.  When V1 ids are provided, the function will return the corresponding V2 ids, if they exist, and vice versa.  When no objects are found, an empty list is returned.
   */
  idMappings: (input: {
    /** Object type for the IDs to translate. */
    obj_name: "sections" | "tasks" | "comments" | "reminders" | "location_reminders" | "projects";
    /** A comma-separated list of IDs */
    obj_ids: string;
  }) => Promise<IdMappingsMultipleResponse>;

  /**
   * Get activity logs.  Returns a paginated list of activity events for the user. Events can be filtered by object type (project, item, note, section), event type, and other criteria. Uses cursor-based pagination for efficient navigation through results.
   */
  getActivityLogs: (input: {
    /** The type of object to filter activities by. Must be one of "project", "item" (task), "note" (comment), or "section". When specified with `object_id`, returns activities for that specific object. Prefix the value with `!` to return all activities EXCEPT those for this object type (e.g., "!item"). */
    object_type?: ActivityObjectType | "!project" | "!item" | "!note" | "!section" | null;
    /** The ID of the specific object to get activities for. Requires the object's type, either in `object_type` or as the only object type in `object_event_types`. For example, to get activities for a specific task, set `object_id=<task_id>` with `object_type=item` or `object_event_types=["item:"]`. */
    object_id?: number | string | null;
    /** Filter activities to only those belonging to the specified project. Returns activities for the project itself and all its tasks and comments. Accepts a single project ID or a JSON array of project IDs. Prefix every ID with `!` to exclude those projects instead. */
    parent_project_id?: string | string | number | null;
    /** Filter activities to only those belonging to the specified task. Returns activities for the task itself and all its comments. */
    parent_item_id?: number | string | null;
    /** When `true` and `object_id` is specified, also include activities for the parent object. For example, when filtering by a specific task, also include activities for its parent project. */
    include_parent_object?: boolean;
    /** When `true` and `object_id` is specified, also include activities for all child objects. For example, when filtering by a project, also include activities for all its tasks and comments. */
    include_child_objects?: boolean;
    /** Filter activities to only those initiated by the specified user ID(s). Accepts either a single user ID or a list of user IDs. Useful for shared projects to see who made which changes. Prefix every ID with `!` to exclude those users instead. */
    initiator_id?: string | string | number | null;
    /** Filter by whether the activity has an initiator. When `true`, returns only activities with no initiator (your own activities). When `false`, returns only activities initiated by collaborators. */
    initiator_id_null?: boolean | null;
    /** Filter by a simple event type (e.g., "added", "deleted", "completed"). Returns events of this type across ALL object types that support it. Valid types: "added", "deleted", "updated", "archived", "unarchived", "completed", "uncompleted", "shared", "left", "moved". Prefix the value with `!` to negate the filter and return all events EXCEPT this type (e.g., "!deleted"). For more precise filtering by both object type and event type, use `object_event_types` instead. */
    event_type?: string | null;
    /** **Deprecated** - This parameter has no implementation and will be removed in a future version. */
    ensure_last_state?: boolean;
    /** Advanced filtering for specific object type and event type combinations. Format: `["object_type:event_type"]`. Examples: `["item:deleted"]` for deleted tasks, `["item:"]` for all task events, `[":deleted"]` for all delete events across all types, `["item:deleted", "note:added"]` for multiple filters. Valid event types: "added", "deleted", "updated", "completed", "uncompleted", "archived", "unarchived", "shared", "left", "moved". This is the recommended way to filter events. */
    object_event_types?: string | null;
    /** Filter activities by workspace. Accepts a single workspace ID, a list of workspace IDs, or `null` to filter for personal projects (projects not belonging to any workspace). Use `[null, 123]` to include both personal projects and workspace 123. When not set, returns activities from all workspaces and personal projects. */
    workspace_id?: string | number | string | null;
    /** When `true`, includes additional information about comments in the `extra_data` field, such as the content of the comment. */
    annotate_notes?: boolean;
    /** When `true`, includes additional information about parent objects in the `extra_data` field, such as the name of the parent project or task. */
    annotate_parents?: boolean;
    /** Pagination cursor for fetching the next page of results. Use the value returned in the `next_cursor` field from a previous response. */
    cursor?: string | null;
    /** The number of objects to return in a page */
    limit?: number;
    /** Filter activities to only those that occurred on or after this date. Must be in ISO 8601 format (e.g. '2026-01-01T00:00:00Z'). When specified, overrides the default pagination behavior and allows custom date ranges. */
    date_from?: string | null;
    /** Filter activities to only those that occurred before this date (exclusive upper bound). Must be in ISO 8601 format (e.g. '2026-02-01T00:00:00Z'). When specified, overrides the default pagination behavior and allows custom date ranges. */
    date_to?: string | null;
  }) => Promise<PaginatedListActivityEvents>;

  /**
   * Return a single reminder by ID.
   */
  getReminder: (input: {
    /** String ID of the reminder */
    reminder_id: string;
  }) => Promise<NotificationSyncView>;

  /**
   * Update an existing reminder.
   */
  updateReminder: (input: {
    /** Minutes before due time to trigger (for relative reminders). */
    minute_offset?: number | null;
    /** Due date dictionary for absolute reminders. */
    due?: ReminderDueAttribute | null;
    service?: ReminderServiceTypeAttribute;
    is_urgent?: UpdateReminderIsUrgentAttribute;
    /** String ID of the user who receives the reminder. Must be a collaborator of the task's project. To find User IDs, use [Get user](#operation/user_info_api_v1_user_get) for your own ID or [Get all collaborators](#operation/get_project_collaborators_api_v1_projects__project_id__collaborators_get) for project members. Passing null or omitting this field will leave it unchanged. */
    notify_uid?: string | null;
    /** String ID of the reminder */
    reminder_id: string;
  }) => Promise<NotificationSyncView>;

  /**
   * Delete a reminder by ID.
   */
  deleteReminder: (input: {
    /** String ID of the reminder */
    reminder_id: string;
  }) => Promise<undefined>;

  /**
   * Get all active reminders.  Optionally filter by `task_id` to return only reminders for a specific task.  This is a paginated endpoint. See the [Pagination guide](#tag/Pagination) for details on using cursor-based pagination.
   */
  getReminders: (input: {
    /** String ID of the task */
    task_id?: string | null;
    cursor?: string | null;
    /** The number of objects to return in a page */
    limit?: number;
  }) => Promise<PaginatedListNotificationSyncView>;

  /**
   * Create a new reminder for a task.  For **relative** reminders, provide `minute_offset` (minutes before the task's due time). For **absolute** reminders, provide a `due` dictionary with a specific date/time. Supported `due` keys are `date` or `string`, with optional `lang`, `timezone`, and `is_recurring`.  The reminders a user can add depend on their [user plan limits](#tag/Sync/User/User-plan-limits). When `reminders` is `false` and `reminders_at_due` is `true`, only relative reminders with a `minute_offset` of `0` are allowed. When both are `false`, no reminder is allowed. A reminder the plan doesn't allow is rejected with HTTP 403 and `error_tag` `PREMIUM_ONLY`.
   */
  createReminder: (input: {
    task_id: ReminderTaskIdAttribute;
    /** Type of the reminder: 'relative' or 'absolute' */
    reminder_type?: "absolute" | "relative";
    /** Minutes before due time to trigger (for relative reminders) */
    minute_offset?: number | null;
    /** Due date dictionary for absolute reminders. */
    due?: ReminderDueAttribute | null;
    service?: ReminderServiceTypeAttribute;
    is_urgent?: ReminderIsUrgentAttribute;
    /** String ID of the user who receives the reminder. Must be a collaborator of the task's project. Defaults to the user creating the reminder. To find User IDs, use [Get user](#operation/user_info_api_v1_user_get) for your own ID or [Get all collaborators](#operation/get_project_collaborators_api_v1_projects__project_id__collaborators_get) for project members. */
    notify_uid?: string | null;
  }) => Promise<NotificationSyncView>;

  /**
   * Returns a single comment by ID
   */
  getComment: (input: {
    /** String ID of the comment */
    comment_id: string;
  }) => Promise<NoteSyncView>;

  /**
   * Update a comment by ID and returns its content
   */
  updateComment: (input: {
    /** New content for the comment. If null or an empty string, no update is performed. */
    content: string | null;
    /** String ID of the comment */
    comment_id: string;
  }) => Promise<NoteSyncView | null>;

  /**
   * Delete a comment by ID
   */
  deleteComment: (input: {
    /** String ID of the comment */
    comment_id: string;
  }) => Promise<undefined>;

  /**
   * Get all comments for a given task or project.  Exactly one of `task_id` or `project_id` arguments is required. Providing neither or both will return an error.  This is a paginated endpoint. See the [Pagination guide](#tag/Pagination) for details on using cursor-based pagination.
   */
  getComments: (input: {
    /** String ID of the project */
    project_id?: string | null;
    /** String ID of the task */
    task_id?: string | null;
    cursor?: string | null;
    /** The number of objects to return in a page */
    limit?: number;
    public_key?: string | null;
  }) => Promise<PaginatedListNoteSyncView>;

  /**
   * Creates a new comment on a project or task and returns it.  Exactly one of `task_id` or `project_id` arguments is required. Providing neither or both will return an error.
   */
  createComment: (input: {
    /** Content of the comment */
    content: string;
    /** String ID of the project */
    project_id?: string | null;
    /** String ID of the task */
    task_id?: string | null;
    /** A [File attachment](#tag/Sync/Comments/File-Attachments) object */
    attachment?: { [key: string]: unknown } | null;
    /** Optional list of user IDs to notify about this comment. */
    uids_to_notify?: (number)[] | null;
  }) => Promise<NoteSyncView>;

  /**
   * Delete a personal filter.  Only available on plans that include filters. Returns a not found error if the filter doesn't exist, was already deleted, or belongs to another user. Workspace filters can't be deleted with this endpoint.
   */
  deleteFilter: (input: {
    /** String ID of the filter */
    filter_id: number;
  }) => Promise<undefined>;

  /**
   * Upload a file to Todoist.  This endpoint accepts file uploads via two methods:  1. **Multipart form-data** (recommended):    - Send the file as a form field with the actual file content    - Optionally include `project_id` as another form field    - The filename will be extracted from the Content-Disposition header  2. **Raw binary stream**:    - Send the file content directly in the request body    - Set `Content-Type` header to the file's MIME type    - Set `X-File-Name` header with the desired filename    - Optionally include `project_id` as a query parameter  The optional `project_id` parameter can be used to apply workspace-specific upload limits when uploading to a workspace project.
   */
  uploadFile: (input: {
    /** Name for the uploaded file. If not provided, will be extracted from Content-Disposition header (multipart) or X-File-Name header (raw binary). */
    file_name?: string | null;
    /** Project ID to apply workspace-specific upload limits when uploading to a workspace project. */
    project_id?: string | null;
    /** The file to upload. Its size is limited by the user's plan, or by the workspace's plan when `project_id` is a workspace project. */
    file: string;
  }) => Promise<UploadResult>;

  /**
   * Delete an uploaded file.  The file must belong to the authenticated user. Returns `FILE_NOT_FOUND` when the upload cannot be found.
   */
  deleteUpload: (input: {
    /** URL of the uploaded file to delete. */
    file_url: string;
  }) => Promise<string>;

  /**
   * Returns a single active (non-completed) task by ID
   */
  getTask: (input: {
    /** String ID of the task */
    task_id: string;
    public_key?: string | null;
  }) => Promise<ItemSyncView>;

  /**
   * Updates an existing task.
   */
  updateTask: (input: {
    /** Updated task content. Passing null or omitting this field will leave it unchanged. */
    content?: string | null;
    /** Updated task description. Passing null or omitting this field will leave it unchanged. */
    description?: string | null;
    /** Replaces the task's full list of label names. Send an empty array to remove all labels. To add or remove a single label, send the full updated list. Omit this field to keep it unchanged. */
    labels?: (string)[];
    /** Updated task priority from 1 (normal) to 4 (urgent). Passing null or omitting this field will leave it unchanged. */
    priority?: number | null;
    /** Updated human-readable representation of the due date. See the [Due dates](#tag/Due-dates) section for more details. Passing null or omitting this field will leave it unchanged. */
    due_string?: string | null;
    /** Updated due date in RFC 3339 format or similar. See the [Due dates](#tag/Due-dates) section for more details. Passing null or omitting this field will leave it unchanged. */
    due_date?: string | null;
    /** Updated due date and time. See the [Due dates](#tag/Due-dates) section for more details. Passing null or omitting this field will leave it unchanged. */
    due_datetime?: string | null;
    /** Updated due date language code. See the [Due dates](#tag/Due-dates) section for more details. Passing null or omitting this field will leave it unchanged. */
    due_lang?: string | null;
    /** ID of the user to assign the task to. To find User IDs, use [Get user](#operation/user_info_api_v1_user_get) for your own ID or [Get all collaborators](#operation/get_project_collaborators_api_v1_projects__project_id__collaborators_get) for project members. Pass null to clear the value. Omit this field to keep it unchanged. */
    assignee_id?: number | null;
    /** Updated task duration, as a positive whole number of minutes or days, up to 2147483647. The API accepts durations longer than 24 hours, but the Todoist web and desktop date picker limits duration edits to 24 hours. Only used if `duration_unit` is also provided. Pass null to clear the value. Omit this field to keep it unchanged. */
    duration?: number | null;
    /** Unit of time for duration. Must be provided to update the task duration. Pass null to clear the value. Omit this field to keep it unchanged. */
    duration_unit?: "minute" | "day" | null;
    /** Updated deadline date in YYYY-MM-DD format. Pass null to clear the value. Omit this field to keep it unchanged. */
    deadline_date?: string | null;
    /** Updated position of the task in its current scope. Omit this field to keep it unchanged. */
    child_order?: number;
    /** Updated collapsed state of the task for the current user. Passing null or omitting this field will leave it unchanged. */
    is_collapsed?: boolean | null;
    /** Updated position of the task in Today and Upcoming views. Omit this field to keep it unchanged. */
    day_order?: number;
    /** String ID of the task */
    task_id: string;
  }) => Promise<ItemSyncView>;

  /**
   * Delete a task and all of its subtasks.  Returns `NOT_FOUND` when the task does not exist and `FORBIDDEN` when the authenticated user cannot modify the task.
   */
  deleteTask: (input: {
    /** String ID of the task */
    task_id: string;
  }) => Promise<undefined>;

  /**
   * Get all active tasks for the user.  All provided parameters are used to narrow down the list of tasks.  This is a paginated endpoint. See the [Pagination guide](#tag/Pagination) for details on using cursor-based pagination.
   */
  getTasks: (input: {
    /** String ID of the project to get tasks from */
    project_id?: string | null;
    /** String ID of the section to get tasks from */
    section_id?: string | null;
    /** String ID of the parent task to get sub-tasks from */
    parent_id?: string | null;
    /** Filter tasks by label name. */
    label?: string | null;
    /** A list of the task IDs to retrieve, this should be a comma separated list */
    ids?: string | null;
    cursor?: string | null;
    /** The number of objects to return in a page */
    limit?: number;
  }) => Promise<PaginatedListItemSyncView>;

  /**
   * Create a new task.
   */
  createTask: (input: {
    /** Task content. */
    content: string;
    /** Task description. */
    description?: string | null;
    /** ID of the project to add the task to. If omitted or null, the task will be added to the user's Inbox. */
    project_id?: string | null;
    /** ID of the section to add the task to */
    section_id?: string | null;
    /** ID of the parent task */
    parent_id?: string | null;
    /** Position of the task in the project or section */
    order?: number | null;
    /** Initial list of label names. Labels written as `@name` in `content` are also added to the task and removed from the content. */
    labels?: (string)[] | null;
    /** Task priority from 1 (normal) to 4 (urgent). */
    priority?: number | null;
    /** ID of the user to assign the task to. To find User IDs, use [Get user](#operation/user_info_api_v1_user_get) for your own ID or [Get all collaborators](#operation/get_project_collaborators_api_v1_projects__project_id__collaborators_get) for project members. */
    assignee_id?: number | null;
    /** Human-readable representation of the due date. See the [Due dates](#tag/Due-dates) section for more details. */
    due_string?: string | null;
    /** Due date in RFC 3339 format or similar. See the [Due dates](#tag/Due-dates) section for more details. */
    due_date?: string | null;
    /** Due date and time. See the [Due dates](#tag/Due-dates) section for more details. */
    due_datetime?: string | null;
    /** Due date language code. See the [Due dates](#tag/Due-dates) section for more details. */
    due_lang?: string | null;
    /** Task duration, as a positive whole number of minutes or days, up to 2147483647. The API accepts durations longer than 24 hours, but the Todoist web and desktop date picker limits duration edits to 24 hours. Only used if `duration_unit` is also provided. */
    duration?: number | null;
    /** Unit of time for duration. */
    duration_unit?: "minute" | "day" | null;
    /** Deadline date in YYYY-MM-DD format */
    deadline_date?: string | null;
  }) => Promise<ItemSyncView>;

  /**
   * Get information about the currently authenticated user.  This is the OIDC userinfo endpoint. OAuth tokens of any product audience are accepted as long as they carry the `user:read` scope (implied by `data:read`).
   */
  userInfo: () => Promise<UserSyncView>;
};

export * from "./schemas.js";
