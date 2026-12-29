

export type ClickupClient = {
  /**
   * Upload a file to a task as an attachment. Files stored in the cloud cannot be used in this API request.\  \ ***Note:** This request uses multipart/form-data as the content type.*  \  ***Tip:** Try our new [V3 Attachments API](ref:postentityattachment), which supports both tasks and File type Custom Fields!*
   */
  createTaskAttachment: (input: {
    attachment?: (unknown)[];
    task_id: string;
    /** If you want to reference a task by its custom task id, this value must be `true`. */
    custom_task_ids?: boolean;
    /** When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.  \ For example: `custom_task_ids=true&team_id=123`. */
    team_id?: number;
  }) => Promise<{ id: string; version: string; date: number; title: string; extension: string; thumbnail_small: string; thumbnail_large: string; url: string }>;

  /**
   * View the details of the authenticated user's ClickUp account.
   */
  getAuthorizedUser: () => Promise<{ user?: { id?: number; username?: string; email?: string; color?: string; profilePicture?: string; initials?: string; week_start_day?: number; global_font_support?: boolean; timezeone?: string } }>;

  /**
   * View the Workspaces available to the authenticated user.
   */
  getAuthorizedTeams: () => Promise<{ teams: ({ id: string; name: string; color: string; avatar: string; members: ({ user: { id?: number; username?: string; email?: string; color?: string; profilePicture?: string; initials?: string; week_start_day?: number; global_font_support?: boolean; timezeone?: string } })[] })[] }>;

  /**
   * Add a new checklist to a task.
   */
  createChecklist: (input: {
    name: string;
    task_id: string;
    /** If you want to reference a task by it's custom task id, this value must be `true`. */
    custom_task_ids?: boolean;
    /** When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.  \ For example: `custom_task_ids=true&team_id=123`. */
    team_id?: number;
  }) => Promise<{ checklist: { id: string; task_id: string; name: string; orderindex: number; resolved: number; unresolved: number; items: (string)[] } }>;

  /**
   * Rename a task checklist, or reorder a checklist so it appears above or below other checklists on a task. 
   */
  editChecklist: (input: {
    name?: string;
    /** Position refers to the order of appearance of checklists on a task.\  \ To set a checklist to appear at the top of the checklists section of a task, use `"position": 0`. */
    position?: number;
    /** b8a8-48d8-a0c6-b4200788a683 (uuid) */
    checklist_id: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Delete a checklist from a task.
   */
  deleteChecklist: (input: {
    /** b8a8-48d8-a0c6-b4200788a683 (uuid) */
    checklist_id: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Add a line item to a task checklist.
   */
  createChecklistItem: (input: {
    name?: string;
    assignee?: number;
    /** b8a8-48d8-a0c6-b4200788a683 (uuid) */
    checklist_id: string;
  }) => Promise<{ checklist: { id: string; task_id: string; name: string; date_created: string; orderindex: number; resolved: number; unresolved: number; items: ({ id: string; name: string; orderindex: number; assignee: { id: number; username: string; email: string; color: string; initials: string; profilePicture: string }; resolved: boolean; parent: string | null; date_created: string; children: (string)[] })[] } }>;

  /**
   * Update an individual line item in a task checklist. \  \ You can rename it, set the assignee, mark it as resolved, or nest it under another checklist item.
   */
  editChecklistItem: (input: {
    name?: string;
    assignee?: string | null;
    resolved?: boolean;
    /** To nest a checklist item under another checklist item, include the other item's `checklist_item_id`. */
    parent?: string | null;
    /** b8a8-48d8-a0c6-b4200788a683 (uuid) */
    checklist_id: string;
    /** e491-47f5-9fd8-d1dc4cedcc6f (uuid) */
    checklist_item_id: string;
  }) => Promise<{ checklist: { id: string; task_id: string; name: string; date_created: string; orderindex: number; resolved: number; unresolved: number; items: ({ id: string; name: string; orderindex: number; assignee: string | null; resolved: boolean; parent: string | null; date_created: string; children: (string)[] })[] } }>;

  /**
   * Delete a line item from a task checklist.
   */
  deleteChecklistItem: (input: {
    /** b8a8-48d8-a0c6-b4200788a683 (uuid) */
    checklist_id: string;
    /** e491-47f5-9fd8-d1dc4cedcc6f (uuid) */
    checklist_item_id: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * View task comments. \  \ Retrieve comments from a task. Results are returned in reverse chronological order (newest to oldest). By default, the request returns the 25 most recent comments.\  \ [Pagination](https://developer.clickup.com/docs/task-comments-pagination): To fetch the next page of history (older comments), you must use the `start` and `start_id` parameters together, using the data from the last comment of the current response.
   */
  getTaskComments: (input: {
    task_id: string;
    /** If you want to reference a task by it's custom task id, this value must be `true`. */
    custom_task_ids?: boolean;
    /** When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.  \ For example: `custom_task_ids=true&team_id=123`. */
    team_id?: number;
    /** The Unix timestamp (in milliseconds) of the reference comment. Required for pagination. Must be used in combination with `start_id`. \  Value should be the `date` of the last comment from the previous response. */
    start?: number;
    /** The unique ID of the reference comment. Required for pagination. Must be used in combination with `start`.  \  Value should be the `id` of the last comment from the previous response. */
    start_id?: string;
  }) => Promise<{ comments: ({ id: string; comment: ({ text: string })[]; comment_text: string; user: { id?: number; username?: string; initials?: string; email?: string; color?: string; profilePicture?: string }; resolved: boolean; assignee: { id: number; username: string; email: string; color: string; initials: string; profilePicture: string }; assigned_by: { id: number; username: string; initials: string; email: string; color: string; profilePicture: string }; reactions: (string)[]; date: string; reply_count?: string })[] }>;

  /**
   * Add a new comment to a task.
   */
  createTaskComment: (input: {
    /** The plain-text content of the comment. Provide either `comment_text` or `comment_markdown`, not both. */
    comment_text?: string;
    /** The Markdown content of the comment, converted to rich text formatting (bold, italics, lists, links, code). Provide either `comment_text` or `comment_markdown`, not both. */
    comment_markdown?: string;
    assignee?: number;
    group_assignee?: string;
    /** If `notify_all` is true, the creator of the comment will also be notified. Other assignees and watchers on the task are always notified regardless of this setting. */
    notify_all: boolean;
    task_id: string;
    /** If you want to reference a task by it's custom task id, this value must be `true`. */
    custom_task_ids?: boolean;
    /** When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.  \ For example: `custom_task_ids=true&team_id=123`. */
    team_id?: number;
  }) => Promise<{ id: string; hist_id: string; date: number }>;

  /**
   * View comments from a Chat view. \  \ If you do not include the `start` and `start_id` parameters, this endpoint will return the most recent 25 comments.\  \ Use the `start` and `start id` parameters of the oldest comment to retrieve the next 25 comments.
   */
  getChatViewComments: (input: {
    /** 105 (string) */
    view_id: string;
    /** Enter the `date` of a Chat view comment using Unix time in milliseconds. */
    start?: number;
    /** Enter the Comment `id` of a Chat view comment. */
    start_id?: string;
  }) => Promise<{ comments: ({ id: string; comment: ({ text: string })[]; comment_text: string; user: { id?: number; username?: string; initials?: string; email?: string; color?: string; profilePicture?: string }; resolved: boolean; assignee: string | null; assigned_by: string | null; reactions: (string)[]; date: string; reply_count?: string })[] }>;

  /**
   * Add a new comment to a Chat view.
   */
  createChatViewComment: (input: {
    comment_text: string;
    /** If `notify_all` is true, the creator of the comment will also be notified. Other assignees and watchers on the view are always notified regardless of this setting. */
    notify_all: boolean;
    /** 105 (string) */
    view_id: string;
  }) => Promise<{ id: string; hist_id: string; date: number }>;

  /**
   * View the comments added to a List. \  \ If you do not include the `start` and `start_id` parameters, this endpoint will return the most recent 25 comments.\  \ Use the `start` and `start id` parameters of the oldest comment to retrieve the next 25 comments.
   */
  getListComments: (input: {
    list_id: number;
    /** Enter the `date` of a List info comment using Unix time in milliseconds. */
    start?: number;
    /** Enter the Comment `id` of a List info comment. */
    start_id?: string;
  }) => Promise<{ comments: ({ id: string; comment: ({ text: string })[]; comment_text: string; user: { id?: number; username?: string; initials?: string; email?: string; color?: string; profilePicture?: string }; resolved: boolean; assignee: { id: number; username: string; email: string; color: string; initials: string; profilePicture: string }; assigned_by: { id: number; username: string; initials: string; email: string; color: string; profilePicture: string }; reactions: (string)[]; date: string; reply_count?: string })[] }>;

  /**
   * Add a comment to a List.
   */
  createListComment: (input: {
    comment_text: string;
    assignee: number;
    /** If `notify_all` is true, the creator of the comment will also be notified. Other assignees and watchers on the List are always notified regardless of this setting. */
    notify_all: boolean;
    list_id: number;
  }) => Promise<{ id: string; hist_id: string; date: number }>;

  /**
   * Replace the content of a task commment, assign a comment, and mark a comment as resolved.
   */
  updateComment: (input: {
    comment_text: string;
    assignee: number;
    group_assignee?: number;
    resolved: boolean;
    comment_id: number;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Delete a task comment.
   */
  deleteComment: (input: {
    comment_id: number;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * View threaded comments. The parent comment is not included in the response.
   */
  getThreadedComments: (input: {
    comment_id: number;
  }) => Promise<{ comments: ({ id: string; comment: ({ text: string })[]; comment_text: string; user: { id?: number; username?: string; initials?: string; email?: string; color?: string; profilePicture?: string }; resolved: boolean; assignee: { id: number; username: string; email: string; color: string; initials: string; profilePicture: string }; assigned_by: { id: number; username: string; initials: string; email: string; color: string; profilePicture: string }; reactions: (string)[]; date: string; reply_count?: string })[] }>;

  /**
   * Create a threaded comment.
   */
  createThreadedComment: (input: {
    /** The plain-text content of the comment. Provide either `comment_text` or `comment_markdown`, not both. */
    comment_text?: string;
    /** The Markdown content of the comment, converted to rich text formatting (bold, italics, lists, links, code). Provide either `comment_text` or `comment_markdown`, not both. */
    comment_markdown?: string;
    assignee?: number;
    group_assignee?: string;
    /** If `notify_all` is true, the creator of the comment will also be notified. Other assignees and watchers on the task are always notified regardless of this setting. */
    notify_all: boolean;
    comment_id: number;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * View the Custom Fields you have access to in a specific List.\  \ Custom Fields scoped to specific custom task types include an `applied_objects` array on each field object. Each entry has `object_type` (`19` for custom task type) and `object_id` (the custom task type ID, matching `custom_item_id` on tasks). Use [Get Custom Task Types](ref:getcustomitems) to resolve IDs to names. Fields without task-type scoping omit `applied_objects`. Workspace-scoped Custom Fields are included when querying a List.
   */
  getAccessibleCustomFields: (input: {
    list_id: number;
    /** When `true`, includes `applied_objects` on task-type-scoped Custom Fields in the response. */
    include_applied_objects?: boolean;
    "Content-Type"?: string;
  }, options?: { headers: { "Content-Type": string } }) => Promise<{ fields: ({ id: string; name: string; type: string; type_config: { options?: ({ id: string; label?: string; color: string | null; name?: string; value?: number; type?: string; orderindex?: number })[]; default?: string | null | number | unknown; precision?: number; currency_type?: string; placeholder?: string | null; end?: number; start?: number; count?: number; code_point?: string; tracking?: { subtasks: boolean; checklists: boolean; assigned_comments: boolean }; complete_on?: number }; date_created: string; hide_from_guests: boolean; applied_objects?: ({ object_type: number; object_id: number })[] })[] }>;

  /**
   * View the Custom Fields you have access to in a Folder. Get Folder Custom Fields only returns Custom Fields created at the Folder level. Custom Fields created at the List level are not included.\  \ Custom Fields scoped to specific custom task types include an `applied_objects` array on each field object. Each entry has `object_type` (`19` for custom task type) and `object_id` (the custom task type ID, matching `custom_item_id` on tasks). Use [Get Custom Task Types](ref:getcustomitems) to resolve IDs to names. Fields without task-type scoping omit `applied_objects`. Workspace-scoped Custom Fields are included when querying a Folder.
   */
  getFolderAvailableFields: (input: {
    folder_id: number;
    /** When `true`, includes `applied_objects` on task-type-scoped Custom Fields in the response. */
    include_applied_objects?: boolean;
    "Content-Type"?: string;
  }, options?: { headers: { "Content-Type": string } }) => Promise<{ fields: ({ id: string; name: string; type: string; type_config: { options?: ({ id: string; label?: string; color: string | null; name?: string; value?: number; type?: string; orderindex?: number })[]; default?: string | null | number | unknown; precision?: number; currency_type?: string; placeholder?: string | null; end?: number; start?: number; count?: number; code_point?: string; tracking?: { subtasks: boolean; checklists: boolean; assigned_comments: boolean }; complete_on?: number }; date_created: string; hide_from_guests: boolean; applied_objects?: ({ object_type: number; object_id: number })[] })[] }>;

  /**
   * View the Custom Fields you have access to in a specific Space. Get Space Custom Fields only returns Custom Fields created at the Space level. Custom Fields created at the Folder and List level are not included.\  \ Custom Fields scoped to specific custom task types include an `applied_objects` array on each field object. Each entry has `object_type` (`19` for custom task type) and `object_id` (the custom task type ID, matching `custom_item_id` on tasks). Use [Get Custom Task Types](ref:getcustomitems) to resolve IDs to names. Fields without task-type scoping omit `applied_objects`. Workspace-scoped Custom Fields are included when querying a Space.
   */
  getSpaceAvailableFields: (input: {
    space_id: number;
    /** When `true`, includes `applied_objects` on task-type-scoped Custom Fields in the response. */
    include_applied_objects?: boolean;
    "Content-Type"?: string;
  }, options?: { headers: { "Content-Type": string } }) => Promise<{ fields: ({ id: string; name: string; type: string; type_config: { options?: ({ id: string; label?: string; color: string | null; name?: string; value?: number; type?: string; orderindex?: number })[]; default?: string | null | number | unknown; precision?: number; currency_type?: string; placeholder?: string | null; end?: number; start?: number; count?: number; code_point?: string; tracking?: { subtasks: boolean; checklists: boolean; assigned_comments: boolean }; complete_on?: number }; date_created: string; hide_from_guests: boolean; applied_objects?: ({ object_type: number; object_id: number })[] })[] }>;

  /**
   * View the Custom Fields you have access to in a specific Workspace. Get Workspace Custom Fields only returns Custom Fields created at the Workspace level. Custom Fields created at the Space, Folder, and List level are not included.\  \ Custom Fields scoped to specific custom task types include an `applied_objects` array on each field object. Each entry has `object_type` (`19` for custom task type) and `object_id` (the custom task type ID, matching `custom_item_id` on tasks). Use [Get Custom Task Types](ref:getcustomitems) to resolve IDs to names. Fields without task-type scoping omit `applied_objects`.
   */
  getTeamAvailableFields: (input: {
    /** Workspace ID */
    team_id: number;
    /** When `true`, includes `applied_objects` on task-type-scoped Custom Fields in the response. */
    include_applied_objects?: boolean;
    "Content-Type"?: string;
  }, options?: { headers: { "Content-Type": string } }) => Promise<{ fields: ({ id: string; name: string; type: string; type_config: { options?: ({ id: string; label?: string; color: string | null; name?: string; value?: number; type?: string; orderindex?: number })[]; default?: string | null | number | unknown; precision?: number; currency_type?: string; placeholder?: string | null; end?: number; start?: number; count?: number; code_point?: string; tracking?: { subtasks: boolean; checklists: boolean; assigned_comments: boolean }; complete_on?: number }; date_created: string; hide_from_guests: boolean; applied_objects?: ({ object_type: number; object_id: number })[] })[] }>;

  /**
   * Add data to a Custom field on a task. \  \ You'll need to know the `task_id` of the task you want to update, and the universal unique identifier (UUID) `field_id` of the Custom Field you want to set. \  \ The Custom Field must be applicable to the task's current `custom_item_id`. Use [Get Custom Fields](ref:getaccessiblecustomfields) (check each field's `applied_objects`) or [Get Task](ref:gettask) to find applicable `field_id` values.\  \ Returns `400` if the field is not enabled for the task's custom task type.
   */
  setCustomFieldValue: (input: {
    body: { value: string } | { value: string } | { value: string } | { value: string } | { value?: number; value_options?: { time: boolean } } | { value: string } | { value: number } | { value: number } | { value: { add?: (string)[]; rem?: (string)[] } } | { value: { add?: (number)[]; rem?: (number)[] } } | { value: { add?: (string)[]; rem?: (string)[] } } | { value: number } | { value: { current: number } } | { value: (string)[] } | { value: { location?: { lat?: number; lng?: number }; formatted_address?: string } } | { value: boolean };
    /** Enter the task ID of the task you want to update. */
    task_id: string;
    /** Enter the universal unique identifier (UUID) of the Custom Field you want to set. */
    field_id: string;
    /** If you want to reference a task by its Custom Task ID, this value must be `true`. */
    custom_task_ids?: boolean;
    /** When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.   \ For example: `custom_task_ids=true&team_id=123`. */
    team_id?: number;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Remove the data from a Custom Field on a task. This does not delete the option from the Custom Field.
   */
  removeCustomFieldValue: (input: {
    task_id: string;
    /** b8a8-48d8-a0c6-b4200788a683 (uuid) */
    field_id: string;
    /** If you want to reference a task by it's custom task id, this value must be `true`. */
    custom_task_ids?: boolean;
    /** When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.  \ For example: `custom_task_ids=true&team_id=123`. */
    team_id?: number;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Set a task as waiting on or blocking another task.
   */
  addDependency: (input: {
    depends_on?: string;
    dependency_of?: string;
    /** This is the task which is waiting on or blocking another task. */
    task_id: string;
    /** If you want to reference a task by it's custom task id, this value must be `true`. */
    custom_task_ids?: boolean;
    /** When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter. \ For example: `custom_task_ids=true&team_id=123`. */
    team_id?: number;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Remove the dependency relationship between two or more tasks.
   */
  deleteDependency: (input: {
    task_id: string;
    depends_on: string;
    dependency_of: string;
    /** If you want to reference a task by it's custom task id, this value must be `true`. */
    custom_task_ids?: boolean;
    /** When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.  \ For example: `custom_task_ids=true&team_id=123`. */
    team_id?: number;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * This is the equivalent of the feature _Task Links_ in the right-hand sidebar of a Task.  It allows you to link two tasks together. General links or links to other objects than tasks are not supported.
   */
  addTaskLink: (input: {
    /** The task to initiate the link from. */
    task_id: string;
    /** The task to link to. */
    links_to: string;
    /** If you want to reference a task by it's custom task id, this value must be `true`. */
    custom_task_ids?: boolean;
    /** When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.  \ For example: `custom_task_ids=true&team_id=123`. */
    team_id?: number;
  }) => Promise<{ task: { id: string; name: string; status: { id?: string; status?: string; color?: string; orderindex?: number; type?: string }; orderindex: string; date_created: string; date_updated: string; date_closed: string | null; creator: { id?: number; username?: string; color?: string; email?: string; profilePicture?: string | null }; assignees: (string)[]; checklists: (string)[]; tags: (string)[]; parent: string | null; priority: string | null; due_date: string | null; start_date: string | null; time_estimate: string | null; time_spent: string | null; list: { id?: string; name?: string; access?: boolean }; folder: { id?: string; name?: string; hidden?: boolean; access?: boolean }; space: { id?: string }; linked_tasks: ({ task_id: string; link_id: string; date_created: string; userid: string })[]; url: string } }>;

  /**
   * Remove the link between two tasks.
   */
  deleteTaskLink: (input: {
    task_id: string;
    links_to: string;
    /** If you want to reference a task by it's custom task id, this value must be `true`. */
    custom_task_ids?: boolean;
    /** When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.  \ For example: `custom_task_ids=true&team_id=123`. */
    team_id?: number;
  }) => Promise<{ task: { id: string; name: string; status: { id?: string; status?: string; color?: string; orderindex?: number; type?: string }; orderindex: string; date_created: string; date_updated: string; date_closed: string | null; creator: { id?: number; username?: string; color?: string; email?: string; profilePicture?: string | null }; assignees: (string)[]; checklists: (string)[]; tags: (string)[]; parent: string | null; priority: string | null; due_date: string | null; start_date: string | null; time_estimate: string | null; time_spent: string | null; list: { id?: string; name?: string; access?: boolean }; folder: { id?: string; name?: string; hidden?: boolean; access?: boolean }; space: { id?: string }; linked_tasks: (string)[]; url: string } }>;

  /**
   * View the Folders in a Space. Subfolders are returned in the same flat list as top-level Folders, each with a `parent_folder` field holding the ID of the Folder it is nested inside of. This endpoint does not nest them; to get a Folder's subfolder tree, use [Get Folder](#tag/Folders/operation/GetFolder) with `include_subfolders=true`. 
   */
  getFolders: (input: {
    space_id: number;
    archived?: boolean;
  }) => Promise<{ folders: ({ id: string; name: string; orderindex: number; override_statuses: boolean; hidden: boolean; space: { id: string; name: string; access: boolean }; task_count: string; archived?: boolean; statuses?: ({ id?: string; status?: string; orderindex?: number; color?: string; type?: string })[]; lists: (string)[]; parent_folder?: string })[] }>;

  /**
   * Add a new Folder to a Space. You can optionally create the Folder as a subfolder within an existing Folder by providing `parent_folder_id` in the request body. Subfolder support must be enabled for the Workspace. 
   */
  createFolder: (input: {
    name: string;
    /** ID of an existing Folder to create this Folder inside of as a subfolder. The parent Folder must belong to the same Space specified in the path. Subfolder support must be enabled for the Workspace.  */
    parent_folder_id?: string;
    space_id: number;
  }) => Promise<{ id: string; name: string; orderindex: number; override_statuses: boolean; hidden: boolean; space: { id: string; name: string; access: boolean }; task_count: string; archived?: boolean; statuses?: ({ id?: string; status?: string; orderindex?: number; color?: string; type?: string })[]; parent_folder?: string }>;

  /**
   * View the Lists within a Folder. If the Folder is a subfolder, the response includes a `parent_folder` field with the parent Folder ID.  Use the `include_subfolders` query parameter to include a `folders` array in the response. Each entry is a complete Folder object with the same fields as the Folder you requested, including its own `folders` array, so the response contains the whole subfolder tree down to the Workspace's subfolder nesting limit. Subfolders the requesting user cannot access are excluded. 
   */
  getFolder: (input: {
    folder_id: number;
    /** Set to `true` to include the nested subfolder tree in the response as a `folders` array of complete Folder objects. Subfolder support must be enabled for the Workspace.  */
    include_subfolders?: boolean;
  }) => Promise<{ id: string; name: string; orderindex: number; override_statuses: boolean; hidden: boolean; space: { id: string; name: string; access: boolean }; task_count: string; archived?: boolean; statuses?: ({ id?: string; status?: string; orderindex?: number; color?: string; type?: string })[]; permission_level?: string; lists: (string)[]; parent_folder?: string; folders?: ({ id: string; name: string; orderindex: number; override_statuses: boolean; hidden: boolean; task_count: string; archived?: boolean; statuses?: ({ id?: string; status?: string; orderindex?: number; color?: string; type?: string })[]; lists?: ({ [key: string]: unknown })[]; parent_folder: string; folders?: ({ id: string; name: string; orderindex: number; override_statuses: boolean; hidden: boolean; task_count: string; archived?: boolean; statuses?: ({ id?: string; status?: string; orderindex?: number; color?: string; type?: string })[]; lists?: ({ [key: string]: unknown })[]; parent_folder: string; folders?: (unknown)[] })[] })[] }>;

  /**
   * Rename a Folder. Renaming a subfolder leaves it nested inside its parent Folder, and the response includes the `parent_folder` field.  This endpoint only renames a Folder. To nest a Folder inside another Folder or move it to another Space, use the [Move Folder](#tag/Folders/operation/MoveFolder) endpoint; a `parent_folder_id` sent to this endpoint is ignored. 
   */
  updateFolder: (input: {
    name: string;
    folder_id: number;
  }) => Promise<{ id: string; name: string; orderindex: number; override_statuses: boolean; hidden: boolean; space: { id: string; name: string; access: boolean }; task_count: string; archived?: boolean; statuses?: ({ id?: string; status?: string; orderindex?: number; color?: string; type?: string })[]; parent_folder?: string }>;

  /**
   * Delete a Folder from your Workspace.
   */
  deleteFolder: (input: {
    folder_id: number;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Move a Folder, either by nesting it inside another Folder as a subfolder or by moving it to another Space as a top-level Folder.  Provide `parent_folder_id` to nest the Folder inside another Folder, or `space_id` to move it to another Space as a top-level Folder. If both are provided, `parent_folder_id` takes precedence and `space_id` is ignored, so the Folder inherits the Space of its new parent Folder. Use `position` to control placement among siblings in the destination; the Folder is placed at the top when `position` is omitted.  Nesting a Folder requires subfolder support to be enabled for the Workspace. Lists and tasks in the Folder move with it. To rename a Folder instead, use the [Update Folder](#tag/Folders/operation/UpdateFolder) endpoint. 
   */
  moveFolder: (input: {
    /** ID of the Folder to nest this Folder inside of, making it a subfolder. The destination Folder must be in the same Workspace. Subfolder support must be enabled for the Workspace.  */
    parent_folder_id?: string;
    /** ID of the Space to move this Folder to as a top-level Folder. Ignored when `parent_folder_id` is also provided, in which case the Folder inherits the Space of its new parent Folder.  */
    space_id?: string;
    /** Position of the Folder among its siblings in the destination. Defaults to the top of the destination when omitted.  */
    position?: number;
    /** Map of task type IDs in the Folder to the task type IDs to use after the move, as `{"<source_type_id>": <destination_type_id>}`. Required when moving to a destination where a task type used in the Folder is unavailable.  */
    custom_type_map?: { [key: string]: number | undefined };
    folder_id: number;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * View the Goals available in a Workspace.
   */
  getGoals: (input: {
    /** Workspace ID */
    team_id: number;
    include_completed?: boolean;
  }) => Promise<{ goals: ({ id: string; pretty_id: string; name: string; team_id: string; creator: number; owner: string | null; color: string; date_created: string; start_date: string | null; due_date: string; description: string; private: boolean; archived: boolean; multiple_owners: boolean; editor_token: string; date_updated: string; last_update: string; folder_id: string | null; pinned: boolean; owners: (string)[]; key_result_count: number; members: ({ id: number; username: string; email: string; color: string; permission_level: string; profilePicture: string; initials: string; isCreator: boolean })[]; group_members: (string)[]; percent_completed: number })[]; folders: ({ id: string; name: string; team_id: string; private: boolean; date_created: string; creator: number; goal_count: number; members: ({ id: number; email: string; username: string; color: string; permission_level: string; date_added: number; added_by: number; initials: string; profilePicture: string })[]; goals: ({ id: string; pretty_id: string; name: string; team_id: string; creator: number; owner: string | null; color: string; date_created: string; start_date: string | null; due_date: string; description: string; private: boolean; archived: boolean; multiple_owners: boolean; editor_token: string; date_updated: string; last_update: string; folder_id: string; folder_access: boolean; pinned: boolean; owners: (string)[]; key_result_count: number; members: ({ id: number; username: string; email: string; color: string; permission_level: string; profilePicture: string; initials: string; isCreator: boolean })[]; group_members: (string)[]; percent_completed: number })[] })[] }>;

  /**
   * Add a new Goal to a Workspace.
   */
  createGoal: (input: {
    name: string;
    due_date: number;
    description: string;
    multiple_owners: boolean;
    /** Array of user IDs. */
    owners: (number)[];
    color: string;
    /** Workspace ID */
    team_id: number;
  }) => Promise<{ goal: { id: string; name: string; team_id: string; date_created: string; start_date: string | null; due_date: string; description: string; private: boolean; archived: boolean; creator: number; color: string; pretty_id: string; multiple_owners: boolean; folder_id: string | null; members: (string)[]; owners: ({ id: number; username: string; initials: string; email: string; color: string; profilePicture: string })[]; key_results: (string)[]; percent_completed: number; history: (string)[]; pretty_url: string } }>;

  /**
   * View the details of a Goal including its Targets.
   */
  getGoal: (input: {
    /** 900e-462d-a849-4a216b06d930 (uuid) */
    goal_id: string;
  }) => Promise<{ goal: { id: string; name: string; team_id: string; date_created: string; start_date: string | null; due_date: string; description: string; private: boolean; archived: boolean; creator: number; color: string; pretty_id: string; multiple_owners: boolean; folder_id: string | null; members: (string)[]; owners: ({ id: number; username: string; initials: string; email: string; color: string; profilePicture: string })[]; key_results: (string)[]; percent_completed: number; history: (string)[]; pretty_url: string } }>;

  /**
   * Rename a Goal, set the due date, replace the description, add or remove owners, and set the Goal color.
   */
  updateGoal: (input: {
    name: string;
    due_date: number;
    description: string;
    /** Array of user IDs. */
    rem_owners: (number)[];
    /** Array of user IDs. */
    add_owners: (number)[];
    color: string;
    /** 900e-462d-a849-4a216b06d930 (uuid) */
    goal_id: string;
  }) => Promise<{ goal: { id: string; name: string; team_id: string; date_created: string; start_date: string | null; due_date: string; description: string; private: boolean; archived: boolean; creator: number; color: string; pretty_id: string; multiple_owners: boolean; folder_id: string | null; members: (string)[]; owners: ({ id: number; username: string; initials: string; email: string; color: string; profilePicture: string })[]; key_results: (string)[]; percent_completed: number; history: (string)[]; pretty_url: string } }>;

  /**
   * Remove a Goal from your Workspace.
   */
  deleteGoal: (input: {
    /** 900e-462d-a849-4a216b06d930 (uuid) */
    goal_id: string;
    "Content-Type"?: string;
  }, options?: { headers: { "Content-Type": string } }) => Promise<{ [key: string]: unknown }>;

  /**
   * Add a Target to a Goal.
   */
  createKeyResult: (input: {
    name: string;
    owners: (number)[];
    /** Target (key result) types include: `number`, `currency`, `boolean`, `percentage`, or `automatic`. */
    type: string;
    steps_start: number;
    steps_end: number;
    unit: string;
    /** Enter an array of task IDs to link this target with one or more tasks. */
    task_ids: (string)[];
    /** Enter an array of List IDs to link this target with one or more Lists. */
    list_ids: (string)[];
    /** 900e-462d-a849-4a216b06d930 (uuid) */
    goal_id: string;
  }) => Promise<{ key_result: { id: string; goal_id: string; name: string; type: string; unit: string; creator: number; date_created: string; goal_pretty_id: string; percent_completed: string | null; completed: boolean; task_ids: (string)[]; subcategory_ids: (string)[]; owners: ({ id: number; username: string; initials: string; email: string; color: string; profilePicture: string })[]; last_action: { id: string; key_result_id: string; userid: number; date_modified: string; steps_taken: string | null; note: string; steps_before: string | null; steps_current: string | null } } }>;

  /**
   * Update a Target.
   */
  editKeyResult: (input: {
    steps_current: number;
    note: string;
    /** 8480-49bc-8c57-e569747efe93 (uuid) */
    key_result_id: string;
  }) => Promise<{ key_result: { id: string; goal_id: string; name: string; type: string; unit: string; creator: number; date_created: string; goal_pretty_id: string; percent_completed: string | null; completed: boolean; task_ids: (string)[]; subcategory_ids: (string)[]; owners: ({ id: number; username: string; initials: string; email: string; color: string; profilePicture: string })[]; last_action: { id: string; key_result_id: string; userid: number; date_modified: string; steps_taken: string | null; note: string; steps_before: string | null; steps_current: string | null; steps_before_float: number; steps_taken_float: number; steps_current_float: string | null } } }>;

  /**
   * Delete a target from a Goal.
   */
  deleteKeyResult: (input: {
    /** 8480-49bc-8c57-e569747efe93 (uuid) */
    key_result_id: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Invite a guest to join a Workspace. To invite a member to your Workspace, use the [Invite User to Workspace](ref:inviteusertoworkspace) endpoint. \  \ You'll also need to grant the guest access to specific items using the following endpoints: [Add Guest to Folder](ref:addguesttofolder), [Add Guest to List](ref:addguesttolist), or [Add Guest to Task](ref:addguesttotask). \  \ ***Note:** This endpoint is only available to Workspaces on our [Enterprise Plan](https://clickup.com/pricing).*
   */
  inviteGuestToWorkspace: (input: {
    email: string;
    can_edit_tags?: boolean;
    can_see_time_spent?: boolean;
    can_see_time_estimated?: boolean;
    can_create_views?: boolean;
    can_see_points_estimated?: boolean;
    custom_role_id?: number;
    /** Workspace ID */
    team_id: number;
  }) => Promise<{ team: { id: string; name: string; color: string; avatar: string | null; members: ({ user: { id: number; username: string | null; email: string; color: string | null; profilePicture: string | null; initials: string; role: number; custom_role: { id: number; name: string }; last_active: string | null; date_joined: string | null; date_invited: string }; invited_by: { id?: number; color?: string; username?: string; email?: string; initials?: string; profilePicture?: string }; can_see_time_spent: boolean; can_see_time_estimated: boolean; can_edit_tags: boolean; can_create_views: boolean; can_see_points_estimated?: boolean })[]; roles: ({ id: number; name: string; custom: boolean; inherited_role?: number })[] } }>;

  /**
   * View information about a guest. \  \ ***Note:** This endpoint is only available to Workspaces on our [Enterprise Plan](https://clickup.com/pricing).*
   */
  getGuest: (input: {
    /** Workspace ID */
    team_id: number;
    guest_id: number;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Configure options for a guest. \  \ ***Note:** This endpoint is only available to Workspaces on our [Enterprise Plan](https://clickup.com/pricing).*
   */
  editGuestOnWorkspace: (input: {
    can_see_points_estimated?: boolean;
    can_edit_tags?: boolean;
    can_see_time_spent?: boolean;
    can_see_time_estimated?: boolean;
    can_create_views?: boolean;
    custom_role_id?: number;
    /** Workspace ID */
    team_id: number;
    guest_id: number;
  }) => Promise<{ guest: { user?: { id: number; username: string | null; email: string; color: string | null; profilePicture: string | null; initials: string; role: number; custom_role: { id: number; name: string }; last_active: string | null; date_joined: string | null; date_invited: string }; invited_by?: { id?: number; color?: string; username?: string; email?: string; initials?: string; profilePicture?: string }; can_see_time_spent?: boolean; can_see_time_estimated?: boolean; can_see_points_estimated?: boolean; can_edit_tags?: boolean; can_create_views?: boolean; shared?: { tasks?: (string)[]; lists?: (string)[]; folders?: (string)[] } } }>;

  /**
   * Revoke a guest's access to a Workspace. \  \ ***Note:** This endpoint is only available to Workspaces on our [Enterprise Plan](https://clickup.com/pricing).*
   */
  removeGuestFromWorkspace: (input: {
    /** Workspace ID */
    team_id: number;
    guest_id: number;
  }) => Promise<{ team: { id: string; name: string; color: string; avatar: string | null; members: (string)[] } }>;

  /**
   * Share a task with a guest. \  \ ***Note:** This endpoint is only available to Workspaces on our [Enterprise Plan](https://clickup.com/pricing).*
   */
  addGuestToTask: (input: {
    /** Can be `read` (view only), `comment`, `edit`, or `create` (full). */
    permission_level: string;
    task_id: string;
    guest_id: number;
    /** Exclude details of items shared with the guest by setting this parameter to `false`. By default this parameter is set to `true`. */
    include_shared?: boolean;
    /** If you want to reference a task by it's custom task id, this value must be `true`. */
    custom_task_ids?: boolean;
    /** When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.  \ For example: `custom_task_ids=true&team_id=123`. */
    team_id?: number;
  }) => Promise<{ guest: { user: { id: number; username: string | null; email: string; color: string | null; profilePicture: string | null; initials: string; role: number; last_active: string | null; date_joined: string | null; date_invited: string }; invited_by: { id?: number; color?: string; username?: string; email?: string; initials?: string; profilePicture?: string }; can_see_time_spent: boolean; can_see_time_estimated: boolean; can_edit_tags: boolean; shared: { tasks: ({ id: string; name: string; status: { id?: string; status?: string; color?: string; orderindex?: number; type?: string }; orderindex: string; date_created: string; date_updated: string; date_closed: string | null; archived: boolean; creator: { id?: number; username?: string; color?: string; email?: string; profilePicture?: string | null }; assignees: (string)[]; checklists: (string)[]; tags: (string)[]; parent: string | null; priority: { color?: string; id?: string; orderindex?: string; priority?: string } | null; due_date: string; start_date: string | null; points: string | null; time_estimate: string | null; custom_fields: (string)[]; dependencies: (string)[]; team_id: string; url: string; permission_level: string; list: { id: string; name: string; access: boolean }; folder: { id: string; name: string; hidden: boolean; access: boolean }; space: { id?: string } })[]; lists: (string)[]; folders: (string)[] } } }>;

  /**
   * Revoke a guest's access to a task. \  \ ***Note:** This endpoint is only available to Workspaces on our [Enterprise Plan](https://clickup.com/pricing).*
   */
  removeGuestFromTask: (input: {
    task_id: string;
    guest_id: number;
    /** Exclude details of items shared with the guest by setting this parameter to `false`. By default this parameter is set to `true`. */
    include_shared?: boolean;
    /** If you want to reference a task by it's custom task id, this value must be `true`. */
    custom_task_ids?: boolean;
    /** When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.  \ For example: `custom_task_ids=true&team_id=123`. */
    team_id?: number;
  }) => Promise<{ guest: { user: { id: number; username: string | null; email: string; color: string | null; profilePicture: string | null; initials: string; role: number; last_active: string | null; date_joined: string | null; date_invited: string }; invited_by: { id?: number; color?: string; username?: string; email?: string; initials?: string; profilePicture?: string }; can_see_time_spent: boolean; can_see_time_estimated: boolean; can_edit_tags: boolean; shared: { tasks?: (string)[]; lists?: (string)[]; folders?: (string)[] } } }>;

  /**
   * Share a List with a guest. \  \ ***Note:** This endpoint is only available to Workspaces on our [Enterprise Plan](https://clickup.com/pricing).*
   */
  addGuestToList: (input: {
    /** Can be `read` (view only), `comment`, `edit`, or `create` (full). */
    permission_level: string;
    list_id: number;
    guest_id: number;
    /** Exclude details of items shared with the guest by setting this parameter to `false`. By default this parameter is set to `true`. */
    include_shared?: boolean;
  }) => Promise<{ guest: { user: { id: number; username: string | null; email: string; color: string | null; profilePicture: string | null; initials: string; role: number; last_active: string | null; date_joined: string | null; date_invited: string }; invited_by: { id?: number; color?: string; username?: string; email?: string; initials?: string; profilePicture?: string }; can_see_time_spent: boolean; can_see_time_estimated: boolean; can_edit_tags: boolean; shared: { tasks: (string)[]; lists: ({ id: string; name: string; orderindex: number; status: string | null; priority: string | null; assignee: string | null; task_count: string; due_date: string | null; start_date: string | null; archived: boolean; override_statuses: boolean; statuses: ({ id?: string; status?: string; color?: string; orderindex?: number; type?: string })[]; permission_level: string })[]; folders: (string)[] } } }>;

  /**
   * Revoke a guest's access to a List.\  \ ***Note:** This endpoint is only available to Workspaces on our [Enterprise Plan](https://clickup.com/pricing).*
   */
  removeGuestFromList: (input: {
    list_id: number;
    guest_id: number;
    /** Exclude details of items shared with the guest by setting this parameter to `false`. By default this parameter is set to `true`. */
    include_shared?: boolean;
  }) => Promise<{ guest: { user: { id: number; username: string | null; email: string; color: string | null; profilePicture: string | null; initials: string; role: number; last_active: string | null; date_joined: string | null; date_invited: string }; invited_by: { id?: number; color?: string; username?: string; email?: string; initials?: string; profilePicture?: string }; can_see_time_spent: boolean; can_see_time_estimated: boolean; can_edit_tags: boolean; shared: { tasks?: (string)[]; lists?: (string)[]; folders?: (string)[] } } }>;

  /**
   * Share a Folder with a guest. \  \ ***Note:** This endpoint is only available to Workspaces on our [Enterprise Plan](https://clickup.com/pricing).*
   */
  addGuestToFolder: (input: {
    /** Can be `read` (view only), `comment`, `edit`, or `create` (full). */
    permission_level: string;
    folder_id: number;
    guest_id: number;
    /** Exclude details of items shared with the guest by setting this parameter to `false`. By default this parameter is set to `true`. */
    include_shared?: boolean;
  }) => Promise<{ guest: { user: { id: number; username: string | null; email: string; color: string | null; profilePicture: string | null; initials: string; role: number; last_active: string | null; date_joined: string | null; date_invited: string }; invited_by: { id?: number; color?: string; username?: string; email?: string; initials?: string; profilePicture?: string }; can_see_time_spent: boolean; can_see_time_estimated: boolean; can_edit_tags: boolean; shared: { tasks: (string)[]; lists: (string)[]; folders: ({ id: string; name: string; orderindex: number; override_statuses: boolean; hidden: boolean; task_count: string; archived: boolean; statuses: ({ id?: string; status?: string; color?: string; orderindex?: number; type?: string })[]; lists: (string)[]; permission_level: string })[] } } }>;

  /**
   * Revoke a guest's access to a Folder. \  \ ***Note:** This endpoint is only available to Workspaces on our [Enterprise Plan](https://clickup.com/pricing).*
   */
  removeGuestFromFolder: (input: {
    folder_id: number;
    guest_id: number;
    /** Exclude details of items shared with the guest by setting this parameter to `false`. By default this parameter is set to `true`. */
    include_shared?: boolean;
  }) => Promise<{ guest: { user: { id: number; username: string | null; email: string; color: string | null; profilePicture: string | null; initials: string; role: number; last_active: string | null; date_joined: string | null; date_invited: string }; invited_by: { id?: number; color?: string; username?: string; email?: string; initials?: string; profilePicture?: string }; can_see_time_spent: boolean; can_see_time_estimated: boolean; can_edit_tags: boolean; shared: { tasks?: (string)[]; lists?: (string)[]; folders?: (string)[] } } }>;

  /**
   * View the Lists within a Folder.
   */
  getLists: (input: {
    folder_id: number;
    archived?: boolean;
  }) => Promise<{ lists: ({ id: string; name: string; orderindex: number; content: string; status: { status?: string; color?: string; hide_label?: boolean } | string | null | unknown; priority: { priority?: string; color?: string } | string | null | unknown; assignee: string | null; task_count: string | null; due_date: string | null; start_date: string | null; folder: { id: string; name: string; hidden: boolean; access: boolean }; space: { id: string; name: string; access: boolean }; archived: boolean; override_statuses: boolean; permission_level: string })[] }>;

  /**
   * Add a new List to a Folder.
   */
  createList: (input: {
    name: string;
    content?: string;
    /** Use `markdown_content` instead of `content` to format your List description. */
    markdown_content?: string;
    due_date?: number;
    due_date_time?: boolean;
    priority?: number;
    /** Include a `user_id` to assign this List. */
    assignee?: number;
    /** **Status** refers to the List color rather than the task Statuses available in the List. */
    status?: string;
    folder_id: number;
  }) => Promise<{ id?: string; name?: string; orderindex?: number; content?: string; status?: { status: string; color: string; hide_label: boolean }; priority?: { priority: string; color: string }; assignee?: { id: number; color: string; username: string; initials: string; profilePicture: string }; task_count?: string | null; due_date?: string; due_date_time?: boolean; start_date?: string | null; start_date_time?: string | null; folder?: { id: string; name: string; hidden: boolean; access: boolean }; space?: { id: string; name: string; access: boolean }; statuses?: ({ id?: string; status?: string; color?: string; orderindex?: number; type?: string })[]; inbound_address?: string }>;

  /**
   * Create a new Folder using a Folder template within a Space. This endpoint allows you to create a folder with all its nested assets (lists, tasks, etc.) from a predefined template available in your Workspace. Publicly shared templates must be [added to your Workspace](https://help.clickup.com/hc/en-us/articles/6326023965591-Add-a-template-to-your-library) before you can use them with the public API. You can optionally create the Folder as a subfolder within an existing Folder by providing `parent_folder_id` in the request body. Subfolder support must be enabled for the Workspace. This request can be run asynchronously or synchronously via the `return_immediately` parameter. 
   */
  createFolderFromTemplate: (input: {
    /** Name of the new Folder */
    name: string;
    /** ID of an existing Folder to create this Folder inside of as a subfolder. The parent Folder must belong to the same Space specified in the path. Subfolder support must be enabled for the Workspace.  */
    parent_folder_id?: string;
    /** Options for creating the Folder */
    options?: { return_immediately?: boolean; content?: string; time_estimate?: boolean; automation?: boolean; include_views?: boolean; old_due_date?: boolean; old_start_date?: boolean; old_followers?: boolean; comment_attachments?: boolean; recur_settings?: boolean; old_tags?: boolean; old_statuses?: boolean; subtasks?: boolean; custom_type?: boolean; old_assignees?: boolean; attachments?: boolean; comment?: boolean; old_status?: boolean; external_dependencies?: boolean; internal_dependencies?: boolean; priority?: boolean; custom_fields?: boolean; old_checklists?: boolean; relationships?: boolean; old_subtask_assignees?: boolean; start_date?: string; due_date?: string; remap_start_date?: boolean; skip_weekends?: boolean; archived?: 1 | 2 | null };
    /** ID of the Space where the Folder will be created */
    space_id: string;
    /** ID of the Folder template to use. Template IDs include a `t-` prefix (e.g., `t-7162342`). Retrieve available template IDs using the [Get Folder Templates](#tag/Templates/operation/GetFolderTemplates) endpoint.  */
    template_id: string;
  }) => Promise<{ id?: number; folder?: { id?: string; name?: string; orderindex?: number; override_statuses?: boolean; hidden?: boolean; space?: { id?: string; name?: string; access?: boolean }; task_count?: string; archived?: boolean; statuses?: ({ id?: string; status?: string; orderindex?: number; color?: string; type?: string })[]; lists?: ({ [key: string]: unknown })[]; parent_folder?: string; permission_level?: string } }>;

  /**
   * View the Lists in a Space that aren't located in a Folder.
   */
  getFolderlessLists: (input: {
    space_id: number;
    archived?: boolean;
  }) => Promise<{ lists: ({ id: string; name: string; orderindex: number; content: string; status: { status?: string; color?: string; hide_label?: boolean } | string | null | unknown; priority: { priority?: string; color?: string } | string | null | unknown; assignee: string | null; task_count: string | null; due_date: string | null; start_date: string | null; folder: { id: string; name: string; hidden: boolean; access: boolean }; space: { id: string; name: string; access: boolean }; archived: boolean; override_statuses: boolean; permission_level: string })[] }>;

  /**
   * Add a new List in a Space.
   */
  createFolderlessList: (input: {
    name: string;
    content?: string;
    /** Use `markdown_content` instead of `content` to format your List description. */
    markdown_content?: string;
    due_date?: number;
    due_date_time?: boolean;
    priority?: number;
    /** Include a `user_id` to add a List owner. */
    assignee?: number;
    /** **Status** refers to the List color rather than the task Statuses available in the List. */
    status?: string;
    space_id: number;
  }) => Promise<{ id?: string; name?: string; orderindex?: number; content?: string; status?: { status: string; color: string; hide_label: boolean }; priority?: { priority: string; color: string }; assignee?: { id: number; color: string; username: string; initials: string; profilePicture: string }; task_count?: string | null; due_date?: string; due_date_time?: boolean; start_date?: string | null; start_date_time?: string | null; folder?: { id: string; name: string; hidden: boolean; access: boolean }; space?: { id: string; name: string; access: boolean }; statuses?: ({ id?: string; status?: string; color?: string; orderindex?: number; type?: string })[]; inbound_address?: string }>;

  /**
   * View information about a List.
   */
  getList: (input: {
    /** The List ID. To find the List ID, right-click the List in your Sidebar, select Copy link, and paste the link in your URL. The last string in the URL is your List ID. */
    list_id: number;
  }) => Promise<{ id?: string; name?: string; orderindex?: number; content?: string; status?: { status: string; color: string; hide_label: boolean }; priority?: { priority: string; color: string }; assignee?: string | null; task_count?: string | null; due_date?: string; due_date_time?: boolean; start_date?: string | null; start_date_time?: string | null; folder?: { id: string; name: string; hidden: boolean; access: boolean }; space?: { id: string; name: string; access: boolean }; inbound_address?: string; archived?: boolean; override_statuses?: boolean; statuses?: ({ id?: string; status?: string; color?: string; orderindex?: number; type?: string })[]; permission_level?: string }>;

  /**
   * Rename a List, update the List Info description, set a due date/time, set the List's priority, set an assignee, set or remove the List color.
   */
  updateList: (input: {
    name: string;
    content?: string;
    /** Use `markdown_content` instead of `content` to format your List description. */
    markdown_content?: string;
    due_date?: number;
    due_date_time?: boolean;
    priority?: number;
    assignee?: string;
    /** **Status** refers to the List color rather than the task Statuses available in the List. */
    status?: string;
    /** By default, this is `false.` To remove the List color use `unset_status: true`. */
    unset_status?: boolean;
    list_id: string;
  }) => Promise<{ id?: string; name?: string; orderindex?: number; content?: string; status?: { status: string; color: string; hide_label: boolean }; priority?: { priority: string; color: string }; assignee?: string | null; task_count?: string | null; due_date?: string; due_date_time?: boolean; start_date?: string | null; start_date_time?: string | null; folder?: { id: string; name: string; hidden: boolean; access: boolean }; space?: { id: string; name: string; access: boolean }; statuses?: ({ id?: string; status?: string; color?: string; orderindex?: number; type?: string })[]; inbound_address?: string }>;

  /**
   * Delete a List from your Workspace.
   */
  deleteList: (input: {
    list_id: number;
    "Content-Type"?: string;
  }, options?: { headers: { "Content-Type": string } }) => Promise<{ [key: string]: unknown }>;

  /**
   * Add a task to an additional List. \  \ ***Note:** This endpoint requires the [Tasks in Multiple List ClickApp](https://help.clickup.com/hc/en-us/articles/6309958824727-Tasks-in-Multiple-Lists) to be enabled.*
   */
  addTaskToList: (input: {
    list_id: number;
    task_id: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Remove a task from an additional List. You can't remove a task from its home List. \  \ ***Note:** This endpoint requires the [Tasks in Multiple List ClickApp](https://help.clickup.com/hc/en-us/articles/6309958824727-Tasks-in-Multiple-Lists) to be enabled.*
   */
  removeTaskFromList: (input: {
    list_id: number;
    task_id: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Get Workspace members who have explicit access to a task. Responses do not include people with access through a Team, or people with access from the List, Folder, or Space where the task exists.
   */
  getTaskMembers: (input: {
    task_id: string;
  }) => Promise<{ members: ({ id: number; username: string; email: string; color: string | null; initials: string; profilePicture: string; profileInfo: { display_profile: string | null; verified_ambassador: string | null; verified_consultant: string | null; top_tier_user: string | null; viewed_verified_ambassador: string | null; viewed_verified_consultant: string | null; viewed_top_tier_user: string | null } })[] }>;

  /**
   * Get Workspace members who have explicit access to a List. Responses do not include people with access through a Team, or people with access from the Folder or Space where the List exists.
   */
  getListMembers: (input: {
    list_id: number;
  }) => Promise<{ members: ({ id: number; username: string; email: string; color: string | null; initials: string; profilePicture: string; profileInfo: { display_profile: string | null; verified_ambassador: string | null; verified_consultant: string | null; top_tier_user: string | null; viewed_verified_ambassador: string | null; viewed_verified_consultant: string | null; viewed_top_tier_user: string | null } })[] }>;

  /**
   * View the Custom Roles available in a Workspace.
   */
  getCustomRoles: (input: {
    /** Workspace ID */
    team_id: number;
    include_members?: boolean;
  }) => Promise<{ custom_roles: ({ id: number; team_id: string; name: string; inherited_role: number; date_created: string; members: (number)[] })[] }>;

  /**
   * View the tasks, Lists, and Folders that have been shared with the authenticated user.
   */
  sharedHierarchy: (input: {
    /** Workspace ID */
    team_id: number;
  }) => Promise<{ shared: { tasks: (string)[]; lists: ({ id: string; name: string; orderindex: number; content: string | null; status: string | null; priority: string | null; assignee: string | null; task_count: string; due_date: string | null; start_date: string | null; archived: boolean })[]; folders: ({ id: string; name: string; orderindex: number; content: string | null; task_count: string; due_date: string | null; archived: boolean })[] } }>;

  /**
   * View the Spaces avialable in a Workspace. You can only get member info in private Spaces.
   */
  getSpaces: (input: {
    /** Workspace ID */
    team_id: number;
    archived?: boolean;
  }) => Promise<{ spaces: ({ id: string; name: string; private: boolean; color?: string; avatar?: string; admin_can_manage?: boolean; archived?: boolean; members?: ({ user: { id?: number; username?: string; email?: string; color?: string; profilePicture?: string; initials?: string; week_start_day?: number; global_font_support?: boolean; timezeone?: string } })[]; statuses: ({ id?: string; status?: string; color?: string; orderindex?: number; type?: string })[]; multiple_assignees: boolean; features: { due_dates: { enabled: boolean; start_date: boolean; remap_due_dates: boolean; remap_closed_due_date: boolean }; time_tracking: { enabled: boolean }; tags: { enabled: boolean }; time_estimates: { enabled: boolean }; checklists: { enabled: boolean }; custom_fields?: { enabled: boolean }; remap_dependencies?: { enabled: boolean }; dependency_warning?: { enabled: boolean }; portfolios?: { enabled: boolean } } })[] }>;

  /**
   * Add a new Space to a Workspace.
   */
  createSpace: (input: {
    name: string;
    multiple_assignees: boolean;
    features: { due_dates: { enabled: boolean; start_date: boolean; remap_due_dates: boolean; remap_closed_due_date: boolean }; time_tracking: { enabled: boolean }; tags: { enabled: boolean }; time_estimates: { enabled: boolean }; checklists: { enabled: boolean }; custom_fields: { enabled: boolean }; remap_dependencies: { enabled: boolean }; dependency_warning: { enabled: boolean }; portfolios: { enabled: boolean } };
    /** Workspace ID */
    team_id: number;
  }) => Promise<{ id: string; name: string; private: boolean; statuses: ({ id: string; status: string; type: string; orderindex: number; color: string })[]; multiple_assignees: boolean; features: { due_dates: { enabled: boolean; start_date: boolean; remap_due_dates: boolean; remap_closed_due_date: boolean }; sprints: { enabled: boolean }; points: { enabled: boolean }; custom_items: { enabled: boolean }; tags: { enabled: boolean }; time_estimates: { enabled: boolean }; checklists: { enabled: boolean }; zoom: { enabled: boolean }; milestones: { enabled: boolean }; custom_fields: { enabled: boolean }; remap_dependencies: { enabled: boolean }; dependency_warning: { enabled: boolean }; multiple_assignees: { enabled: boolean }; portfolios: { enabled: boolean }; emails: { enabled: boolean } }; archived: boolean }>;

  /**
   * View the Spaces available in a Workspace.
   */
  getSpace: (input: {
    space_id: number;
  }) => Promise<{ id: string; name: string; private: boolean; statuses: ({ id?: string; status?: string; color?: string; orderindex?: number; type?: string })[]; multiple_assignees: boolean; features: { due_dates: { enabled: boolean; start_date: boolean; remap_due_dates: boolean; remap_closed_due_date: boolean }; time_tracking: { enabled: boolean }; tags: { enabled: boolean }; time_estimates: { enabled: boolean }; checklists: { enabled: boolean }; custom_fields: { enabled: boolean }; remap_dependencies: { enabled: boolean }; dependency_warning: { enabled: boolean }; portfolios: { enabled: boolean } } }>;

  /**
   * Rename, set the Space color, and enable ClickApps for a Space.
   */
  updateSpace: (input: {
    name: string;
    color: string;
    private: boolean;
    /** ***Note:** Allowing or restricting admins from managing private Spaces using `"admin_can_manage"` is an [Enterprise Plan](https://clickup.com/pricing) feature.* */
    admin_can_manage: boolean;
    multiple_assignees: boolean;
    features: { due_dates: { enabled: boolean; start_date: boolean; remap_due_dates: boolean; remap_closed_due_date: boolean }; time_tracking: { enabled: boolean }; tags: { enabled: boolean }; time_estimates: { enabled: boolean }; checklists: { enabled: boolean }; custom_fields: { enabled: boolean }; remap_dependencies: { enabled: boolean }; dependency_warning: { enabled: boolean }; portfolios: { enabled: boolean } };
    space_id: number;
  }) => Promise<{ id: string; name: string; private: boolean; statuses: ({ id?: string; status?: string; color?: string; orderindex?: number; type?: string })[]; multiple_assignees: boolean; features: { due_dates: { enabled: boolean; start_date: boolean; remap_due_dates: boolean; remap_closed_due_date: boolean }; time_tracking: { enabled: boolean }; tags: { enabled: boolean }; time_estimates: { enabled: boolean }; checklists: { enabled: boolean }; custom_fields: { enabled: boolean }; remap_dependencies: { enabled: boolean }; dependency_warning: { enabled: boolean }; portfolios: { enabled: boolean } } }>;

  /**
   * Delete a Space from your Workspace.
   */
  deleteSpace: (input: {
    space_id: number;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * View the task Tags available in a Space.
   */
  getSpaceTags: (input: {
    space_id: number;
    "Content-Type"?: string;
  }, options?: { headers: { "Content-Type": string } }) => Promise<{ tags: ({ name: string; tag_fg: string; tag_bg: string })[] }>;

  /**
   * Add a new task Tag to a Space.
   */
  createSpaceTag: (input: {
    tag: { name: string; tag_fg: string; tag_bg: string };
    space_id: number;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Update a task Tag.
   */
  editSpaceTag: (input: {
    tag: { name: string; fg_color: string; bg_color: string };
    space_id: number;
    tag_name: string;
  }) => Promise<{ tag: { name: string; fg_color: string; bg_color: string } }>;

  /**
   * Delete a task Tag from a Space.
   */
  deleteSpaceTag: (input: {
    tag: { name: string; tag_fg: string; tag_bg: string };
    space_id: number;
    tag_name: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Add a Tag to a task.
   */
  addTagToTask: (input: {
    task_id: string;
    tag_name: string;
    /** If you want to reference a task by it's custom task id, this value must be `true`. */
    custom_task_ids?: boolean;
    /** When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.  \ For example: `custom_task_ids=true&team_id=123`. */
    team_id?: number;
    "Content-Type"?: string;
  }, options?: { headers: { "Content-Type": string } }) => Promise<{ [key: string]: unknown }>;

  /**
   * Remove a Tag from a task. This does not delete the Tag from the Space.
   */
  removeTagFromTask: (input: {
    task_id: string;
    tag_name: string;
    /** If you want to reference a task by it's custom task id, this value must be `true`. */
    custom_task_ids?: boolean;
    /** When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.  \ For example: `custom_task_ids=true&team_id=123`. */
    team_id?: number;
    "Content-Type"?: string;
  }, options?: { headers: { "Content-Type": string } }) => Promise<{ [key: string]: unknown }>;

  /**
   * View the tasks in a List. Responses are limited to 100 tasks per page. You can only view task information of tasks you can access. \  \ This endpoint only includes tasks where the specified `list_id` is their home List. Tasks added to the `list_id` with a different home List are not included in the response by default. To include tasks that exist in multiple lists, use the `include_timl` parameter. \  \ The `time_spent` field displays time tracked in milliseconds, and is only included in the response for tasks with time entries.\  \ Each task's `custom_fields` array only includes Custom Fields applicable to that task's `custom_item_id`.
   */
  getTasks: (input: {
    /** To find the list_id: \ 1. In the Sidebar, hover over the List and click the **ellipsis ...** menu. \ 2. Select **Copy link.** \ 3. Use the copied URL to find the list_id. The list_id is the number that follows /li in the URL. */
    list_id: number;
    archived?: boolean;
    /** To return task descriptions in Markdown format, use `?include_markdown_description=true`. */
    include_markdown_description?: boolean;
    /** Page to fetch (starts at 0). */
    page?: number;
    /** Order by a particular field. By default, tasks are ordered by `created`.\  \ Options include: `id`, `created`, `updated`, and `due_date`. */
    order_by?: string;
    /** Tasks are displayed in reverse order. */
    reverse?: boolean;
    /** Include or exclude subtasks. By default, subtasks are excluded. */
    subtasks?: boolean;
    /** Filter by statuses. To include closed tasks, use the `include_closed` parameter. \  \ For example: \  \ `?statuses[]=to%20do&statuses[]=in%20progress` */
    statuses?: (string)[];
    /** Include or excluse closed tasks. By default, they are excluded.\  \ To include closed tasks, use `include_closed: true`. */
    include_closed?: boolean;
    /** Include Tasks in Multiple Lists. By default, tasks that exist in multiple lists are excluded from the response.\  \ To include tasks that exist in multiple lists, use `include_timl: true`. */
    include_timl?: boolean;
    /** Filter by Assignees. For example: \  \ `?assignees[]=1234&assignees[]=5678` */
    assignees?: (string)[];
    /** Filter by watchers. */
    watchers?: (string)[];
    /** Filter by tags. For example: \  \ `?tags[]=tag1&tags[]=this%20tag` */
    tags?: (string)[];
    /** Filter by due date greater than Unix time in milliseconds. */
    due_date_gt?: number;
    /** Filter by due date less than Unix time in milliseconds. */
    due_date_lt?: number;
    /** Filter by date created greater than Unix time in milliseconds. */
    date_created_gt?: number;
    /** Filter by date created less than Unix time in milliseconds. */
    date_created_lt?: number;
    /** Filter by date updated greater than Unix time in milliseconds. */
    date_updated_gt?: number;
    /** Filter by date updated less than Unix time in milliseconds. */
    date_updated_lt?: number;
    /** Filter by date done greater than Unix time in milliseconds. */
    date_done_gt?: number;
    /** Filter by date done less than Unix time in milliseconds. */
    date_done_lt?: number;
    /** Include tasks with specific values in one or more Custom Fields. Custom Relationships are included.\  \ For example: `?custom_fields=[{"field_id":"abcdefghi12345678","operator":"=","value":"1234"},{"field_id":"jklmnop123456","operator":"<","value":"5"}]`\  \ Only set Custom Field values display in the `value` property of the `custom_fields` parameter. If you want to include tasks with specific values in only one Custom Field, use `custom_field` instead.\  \ Learn more about [filtering using Custom Fields.](doc:taskfilters) */
    custom_fields?: (string)[];
    /** Include tasks with specific values in only one Custom Field. This Custom Field can be a Custom Relationship. */
    custom_field?: (string)[];
    /** Filter by custom task types. For example: \  \ `?custom_items[]=0&custom_items[]=1300` \  \ Including `0` returns tasks. Including `1` returns Milestones. Including any other number returns the custom task type as defined in your Workspace. */
    custom_items?: (number)[];
  }) => Promise<{ tasks?: ({ id?: string; custom_id?: string | null; custom_item_id?: number | null; name?: string; text_content?: string; description?: string; markdown_description?: string; status?: { id?: string; status?: string; color?: string; orderindex?: number; type?: string }; orderindex?: string | number; date_created?: string; date_updated?: string; date_closed?: string | null; date_done?: string | null; archived?: boolean; creator?: { id?: number; username?: string; color?: string; email?: string; profilePicture?: string | null }; assignees?: (string)[]; group_assignees?: (string)[]; watchers?: (string)[]; checklists?: (string)[]; tags?: (string)[]; parent?: string | null; top_level_parent?: string | null; priority?: { color?: string; id?: string; orderindex?: string; priority?: string } | null; due_date?: string | null; start_date?: string | null; points?: number | null; time_estimate?: string | null; time_spent?: number; custom_fields?: ({ id?: string; name?: string; type?: string; type_config?: { [key: string]: unknown }; date_created?: string; hide_from_guests?: boolean; required?: boolean })[]; dependencies?: (string)[]; linked_tasks?: (string)[]; locations?: ({ id?: string; name?: string })[]; team_id?: string; url?: string; sharing?: { public?: boolean; public_share_expires_on?: string | null; public_fields?: (string)[]; token?: string | null; seo_optimized?: boolean }; permission_level?: string; list?: { id?: string; name?: string; access?: boolean }; project?: { id?: string; name?: string; hidden?: boolean; access?: boolean }; folder?: { id?: string; name?: string; hidden?: boolean; access?: boolean }; space?: { id?: string } })[]; last_page?: boolean }>;

  /**
   * Create a new task.\  \ Custom Field values in the request body are only saved when the field is applicable to the task's `custom_item_id`. Use [Get Custom Fields](ref:getaccessiblecustomfields) and each field's `applied_objects` to determine applicability before creating the task.
   */
  createTask: (input: {
    name: string;
    description?: string;
    assignees?: (number)[];
    archived?: boolean;
    /** Assign multiple user groups to the task. */
    group_assignees?: (string)[];
    tags?: (string)[];
    status?: string;
    priority?: number | null;
    due_date?: number;
    due_date_time?: boolean;
    time_estimate?: number;
    start_date?: number;
    start_date_time?: boolean;
    /** Add Sprint Points to the task. */
    points?: number;
    /** If `notify_all` is true, the creator of the task will also be notified. Other assignees and watchers are always notified regardless of this setting. */
    notify_all?: boolean;
    /** You can create a subtask by including an existing task ID.\  \ The `parent` task ID you include can be a subtask, but must be in the same List specified in the path parameter. */
    parent?: string | null;
    /** Markdown formatted description for the task. If both `markdown_content` and `description` are provided, `markdown_content` will be used instead of `description`. */
    markdown_content?: string;
    /** Include a task ID to create a linked dependency with your new task. */
    links_to?: string | null;
    /** When creating a task via API any required Custom Fields are ignored by default (`false`).\  \ You can enforce required Custom Fields by including `check_required_custom_fields: true`. */
    check_required_custom_fields?: boolean;
    /** You can include one or more Custom Fields to set them when creating a new task.\  \ Custom Fields that use object and array type values are nullable by sending `"value": null`.\  \ Only Custom Fields applicable to the task's `custom_item_id` are saved. Values for fields scoped to other custom task types are ignored. Use a [Get Custom Fields](ref:getaccessiblecustomfields) endpoint and check each field's `applied_objects` to see which fields apply to which task types before creating the task. */
    custom_fields?: ({ id: string; value: string | null } | { id: string; value: string | null } | { id: string; value: string | null } | { id: string; value: string | null } | { id: string; value: number | null; value_options?: { time?: boolean } } | { id: string; value: string | null } | { id: string; value: number | null } | { id: string; value: number | null } | { id: string; value: { add?: (string)[]; rem?: (string)[] } } | { id: string; value: { add?: (number)[]; rem?: (number)[] } } | { id: string; value: number | null } | { id: string; value: { current: number } } | { id: string; value: (string)[] } | { id: string; value: { location?: { lat?: number; lng?: number }; formatted_address?: string } } | { id: string; value: boolean | null })[];
    /** The custom task type ID for this task. A value of `0` (default) creates a standard task type "Task".\  \ This determines which Custom Fields from the `custom_fields` array are accepted.\  \ To get a list of available custom task type IDs for your Workspace, use the [Get Custom Task Types endpoint](ref:getcustomitems). */
    custom_item_id?: number;
    list_id: number;
  }) => Promise<{ id?: string; custom_id?: string | null; custom_item_id?: number | null; name?: string; text_content?: string; description?: string; markdown_description?: string; status?: { id?: string; status?: string; color?: string; orderindex?: number; type?: string }; orderindex?: string; date_created?: string; date_updated?: string; date_closed?: string | null; date_done?: string | null; archived?: boolean; creator?: { id?: number; username?: string; color?: string; email?: string; profilePicture?: string | null }; assignees?: (string)[]; group_assignees?: (string)[]; watchers?: (string)[]; checklists?: (string)[]; tags?: (string)[]; parent?: string | null; top_level_parent?: string | null; priority?: { color?: string; id?: string; orderindex?: string; priority?: string } | null; due_date?: string | null; start_date?: string | null; points?: number | null; time_estimate?: string | null; time_spent?: number; custom_fields?: ({ id?: string; name?: string; type?: string; type_config?: { [key: string]: unknown }; date_created?: string; hide_from_guests?: boolean; value?: unknown; value_richtext?: string; value_markdown?: string; required?: boolean })[]; dependencies?: (string)[]; linked_tasks?: (string)[]; locations?: ({ id?: string; name?: string })[]; team_id?: string; url?: string; sharing?: { public?: boolean; public_share_expires_on?: string | null; public_fields?: (string)[]; token?: string | null; seo_optimized?: boolean }; permission_level?: string; list?: { id?: string; name?: string; access?: boolean }; project?: { id?: string; name?: string; hidden?: boolean; access?: boolean }; folder?: { id?: string; name?: string; hidden?: boolean; access?: boolean }; space?: { id?: string } }>;

  /**
   * View information about a task. You can only view task information of tasks you can access. \  \ Tasks with attachments will return an "attachments" response. \  \ Docs attached to a task are not returned.\  \ The `custom_fields` array only includes Custom Fields applicable to the task's `custom_item_id`. Use [Get Custom Fields](ref:getaccessiblecustomfields) and each field's `applied_objects` to discover which fields apply to which task types.
   */
  getTask: (input: {
    task_id: string;
    /** If you want to reference a task by its custom task id, this value must be `true`. */
    custom_task_ids?: boolean;
    /** When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.  \ For example: `custom_task_ids=true&team_id=123`. */
    team_id?: number;
    /** Include subtasks, default false */
    include_subtasks?: boolean;
    /** To return task descriptions in Markdown format, use `?include_markdown_description=true`. */
    include_markdown_description?: boolean;
    /** Include tasks with specific values in one or more Custom Fields. Custom Relationships are included.\  \ For example: `?custom_fields=[{"field_id":"abcdefghi12345678","operator":"=","value":"1234"},{"field_id":"jklmnop123456","operator":"<","value":"5"}]`\  \ Only set Custom Field values display in the `value` property of the `custom_fields` parameter. If you want to include tasks with specific values in only one Custom Field, use `custom_field` instead.\  \ Learn more about [filtering using Custom Fields.](doc:filtertasks) */
    custom_fields?: (string)[];
  }) => Promise<{ id?: string; custom_id?: string | null; custom_item_id?: number | null; name?: string; text_content?: string; description?: string; markdown_description?: string; status?: { id?: string; status?: string; color?: string; orderindex?: number; type?: string }; orderindex?: string; date_created?: string; date_updated?: string; date_closed?: string | null; date_done?: string | null; archived?: boolean; creator?: { id?: number; username?: string; color?: string; email?: string; profilePicture?: string | null }; assignees?: ({ id?: number; username?: string; color?: string; initials?: string; email?: string; profilePicture?: string | null })[]; group_assignees?: ({ [key: string]: unknown })[]; watchers?: ({ id?: number; username?: string; color?: string; initials?: string; email?: string; profilePicture?: string | null })[]; checklists?: ({ [key: string]: unknown })[]; tags?: ({ name?: string; tag_fg?: string; tag_bg?: string; creator?: number })[]; parent?: string | null; top_level_parent?: string | null; priority?: { color?: string; id?: string; orderindex?: string; priority?: string } | null; due_date?: string | null; start_date?: string | null; points?: number | null; time_estimate?: number | null; time_spent?: number | null; custom_fields?: ({ id?: string; name?: string; type?: string; type_config?: { [key: string]: unknown }; date_created?: string; hide_from_guests?: boolean; value?: unknown; value_richtext?: string; value_markdown?: string; required?: boolean })[]; dependencies?: ({ task_id?: string; depends_on?: string; type?: number; date_created?: string; userid?: string; workspace_id?: string; chain_id?: string | null })[]; linked_tasks?: ({ [key: string]: unknown })[]; locations?: ({ id?: string; name?: string })[]; team_id?: string; url?: string; sharing?: { public?: boolean; public_share_expires_on?: string | null; public_fields?: (string)[]; token?: string | null; seo_optimized?: boolean }; permission_level?: string; list?: { id?: string; name?: string; access?: boolean }; project?: { id?: string; name?: string; hidden?: boolean; access?: boolean }; folder?: { id?: string; name?: string; hidden?: boolean; access?: boolean }; space?: { id?: string }; subtasks?: ({ id?: string; custom_item_id?: number | null; name?: string; status?: { status?: string; orderindex?: number; color?: string; type?: string }; orderindex?: string; date_created?: string; date_updated?: string; date_closed?: string | null; date_done?: string | null; archived?: boolean; creator?: { id?: number; username?: string; color?: string; email?: string; profilePicture?: string | null }; assignees?: ({ id?: number; username?: string; color?: string; initials?: string; email?: string; profilePicture?: string | null })[]; group_assignees?: ({ [key: string]: unknown })[]; watchers?: ({ [key: string]: unknown })[]; checklists?: ({ [key: string]: unknown })[]; tags?: ({ [key: string]: unknown })[]; parent?: string | null; top_level_parent?: string | null; due_date?: string | null; start_date?: string | null; points?: number | null; time_estimate?: number | null; time_spent?: number | null; custom_fields?: ({ id?: string; name?: string; type?: string; type_config?: { [key: string]: unknown }; date_created?: string; hide_from_guests?: boolean; value?: unknown; value_richtext?: string; value_markdown?: string; required?: boolean })[]; dependencies?: ({ [key: string]: unknown })[]; linked_tasks?: ({ [key: string]: unknown })[]; locations?: ({ [key: string]: unknown })[]; url?: string })[]; attachments?: ({ id?: string; date?: number; title?: string; type?: number; source?: number; version?: number; extension?: string; thumbnail_small?: string; thumbnail_medium?: string; thumbnail_large?: string; is_folder?: boolean; mimetype?: string; hidden?: boolean; parent_id?: string; size?: number; total_comments?: number; resolved_comments?: number; user?: { id?: number; username?: string; initials?: string; email?: string; color?: string; profilePicture?: string }; deleted?: boolean; orientation?: string; url?: string; email_data?: { [key: string]: unknown }; url_w_query?: string; url_w_host?: string })[] }>;

  /**
   * Update a task by including one or more fields in the request body.
   */
  updateTask: (input: {
    /** The custom task type ID for this task. A value of `0` (default) sets the task type to type "Task".\  \ Changing the task type affects which Custom Fields appear on subsequent [Get Task](ref:gettask) responses.\  \ To get a list of available custom task type IDs for your Workspace, use the [Get Custom Task Types endpoint](ref:getcustomitems). */
    custom_item_id?: number | null;
    name?: string;
    /** To clear the task description, include `Description` with `" "`. */
    description?: string;
    /** Markdown formatted description for the task. If both `markdown_content` and `description` are provided, `markdown_content` will be used instead of `description`. */
    markdown_content?: string;
    status?: string;
    priority?: number;
    due_date?: number;
    due_date_time?: boolean;
    /** You can move a subtask to another parent task by including `"parent"` with a valid `task id`.\  \ You cannot convert a subtask to a task by setting `"parent"` to `null`. */
    parent?: string;
    time_estimate?: number;
    start_date?: number;
    start_date_time?: boolean;
    /** Update the task's Sprint Points. */
    points?: number;
    assignees?: { add: (number)[]; rem: (number)[] };
    group_assignees?: { add?: (string)[]; rem?: (string)[] };
    watchers?: { add: (number)[]; rem: (number)[] };
    archived?: boolean;
    task_id: string;
    /** If you want to reference a task by its custom task id, this value must be `true`. */
    custom_task_ids?: boolean;
    /** When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.  \ For example: `custom_task_ids=true&team_id=123`. */
    team_id?: number;
  }) => Promise<{ id?: string; custom_id?: string | null; custom_item_id?: number | null; name?: string; text_content?: string | null; description?: string | null; markdown_description?: string; status?: { id?: string; status?: string; color?: string; orderindex?: number; type?: string }; archived?: boolean; orderindex?: string; date_created?: string; date_updated?: string; date_closed?: string | null; date_done?: string | null; creator?: { id?: number; username?: string; color?: string; email?: string; profilePicture?: string | null }; assignees?: (string)[]; group_assignees?: (string)[]; watchers?: (string)[]; checklists?: (string)[]; tags?: (string)[]; parent?: string | null; top_level_parent?: string | null; priority?: { color?: string; id?: string; orderindex?: string; priority?: string } | null; due_date?: string | null; start_date?: string | null; points?: number | null; time_estimate?: string | null; time_spent?: number; custom_fields?: ({ id?: string; name?: string; type?: string; type_config?: { [key: string]: unknown }; date_created?: string; hide_from_guests?: boolean; value?: unknown; value_richtext?: string; value_markdown?: string; required?: boolean })[]; dependencies?: (string)[]; linked_tasks?: (string)[]; locations?: ({ id?: string; name?: string })[]; team_id?: string; url?: string; sharing?: { public?: boolean; public_share_expires_on?: string | null; public_fields?: (string)[]; token?: string | null; seo_optimized?: boolean }; permission_level?: string; list?: { id?: string; name?: string; access?: boolean }; project?: { id?: string; name?: string; hidden?: boolean; access?: boolean }; folder?: { id?: string; name?: string; hidden?: boolean; access?: boolean }; space?: { id?: string }; subtasks?: ({ [key: string]: unknown })[]; attachments?: ({ [key: string]: unknown })[] }>;

  /**
   * Delete a task from your Workspace.
   */
  deleteTask: (input: {
    task_id: string;
    /** If you want to reference a task by its custom task id, this value must be `true`. */
    custom_task_ids?: boolean;
    /** When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.  \ For example: `custom_task_ids=true&team_id=123`. */
    team_id?: number;
    "Content-Type"?: string;
  }, options?: { headers: { "Content-Type": string } }) => Promise<{ [key: string]: unknown }>;

  /**
   * View the tasks that meet specific criteria from a Workspace. Responses are limited to 100 tasks per page.  \  \ You can only view task information of tasks you can access. \  \ Each task's `custom_fields` array only includes Custom Fields applicable to that task's `custom_item_id`.\  \  Our Try It modal currently supports filtering by two or more Lists, Folders, or Spaces. To filter by a single List, Folder, or Space, we recommend using a free app like [Postman](https://www.postman.com/) to test our public API.
   */
  getFilteredTeamTasks: (input: {
    /** Workspace ID */
    team_Id: number;
    /** Page to fetch (starts at 0). */
    page?: number;
    /** Order by a particular field. By default, tasks are ordered by `created`.\  \ Options include: `id`, `created`, `updated`, and `due_date`. */
    order_by?: string;
    /** Tasks are displayed in reverse order. */
    reverse?: boolean;
    /** Include or exclude subtasks. By default, subtasks are excluded. */
    subtasks?: boolean;
    /** Filter by Spaces. For example: \  \ `?space_ids[]=1234&space_ids[]=6789` */
    "space_ids[]"?: (string)[];
    /** Filter by Folders. For example: \  \ `?project_ids[]=1234&project_ids[]=6789` */
    "project_ids[]"?: (string)[];
    /** Filter by Lists. For example: \  \ `?list_ids[]=1234&list_ids[]=6789`  */
    "list_ids[]"?: (string)[];
    /** Filter by statuses. Use `%20` to represent a space character. To include closed tasks, use the `include_closed` parameter. \  \ For example: \  \ `?statuses[]=to%20do&statuses[]=in%20progress` */
    "statuses[]"?: (string)[];
    /** Include or excluse closed tasks. By default, they are excluded.\  \ To include closed tasks, use `include_closed: true`. */
    include_closed?: boolean;
    /** Filter by Assignees using people's ClickUp user id. For example: \  \ `?assignees[]=1234&assignees[]=5678` */
    "assignees[]"?: (string)[];
    /** Filter by tags. User `%20` to represent a space character. For example: \  \ `?tags[]=tag1&tags[]=this%20tag` */
    "tags[]"?: (string)[];
    /** Filter by due date greater than Unix time in milliseconds. */
    due_date_gt?: number;
    /** Filter by due date less than Unix time in milliseconds. */
    due_date_lt?: number;
    /** Filter by date created greater than Unix time in milliseconds. */
    date_created_gt?: number;
    /** Filter by date created less than Unix time in milliseconds. */
    date_created_lt?: number;
    /** Filter by date updated greater than Unix time in milliseconds. */
    date_updated_gt?: number;
    /** Filter by date updated less than Unix time in milliseconds. */
    date_updated_lt?: number;
    /** Filter by date done greater than Unix time in milliseconds. */
    date_done_gt?: number;
    /** Filter by date done less than Unix time in milliseconds. */
    date_done_lt?: number;
    /** Include tasks with specific values in one or more Custom Fields. Custom Relationships are included.\  \ For example: `?custom_fields=[{"field_id":"abcdefghi12345678","operator":"=","value":"1234"}{"field_id":"jklmnop123456","operator":"<","value":"5"}]`\  \ Only set Custom Field values display in the `value` property of the `custom_fields` parameter. The `=` operator isn't supported with Label Custom Fields.\  \ Learn more about [filtering using Custom Fields.](doc:taskfilters) */
    custom_fields?: (string)[];
    /** Include the parent task ID to return subtasks. */
    parent?: string;
    /** To return task descriptions in Markdown format, use `?include_markdown_description=true`. */
    include_markdown_description?: boolean;
    /** Filter by custom task types. For example: \  \ `?custom_items[]=0&custom_items[]=1300` \  \ Including `0` returns tasks. Including `1` returns Milestones. Including any other number returns the custom task type as defined in your Workspace. */
    "custom_items[]"?: (number)[];
  }) => Promise<{ tasks: ({ id: string; custom_id: string | null; name: string; text_content: string; description: string; markdown_description?: string; status: { id?: string; status?: string; color?: string; orderindex?: number; type?: string }; orderindex: string; date_created: string; date_updated: string; date_closed: string; date_done: string | null; creator: { id: number; username: string; color: string; email: string; profilePicture: string }; assignees: ({ id: number; username: string; color: string; email: string; profilePicture: string })[]; watchers: ({ id: number; username: string; color: string; email: string; profilePicture: string })[]; checklists: ({ id: string; task_id: string; name: string; date_created: string; orderindex: number; creator: number; resolved: number; unresolved: number; items: ({ id: string; name: string; orderindex: number; assignee: string | null; resolved: boolean; parent: string | null; date_created: string; children: (string)[] })[] })[]; tags: ({ name: string; tag_fg: string; tag_bg: string })[]; parent: string; priority: number; due_date: string; start_date: string; points: number; time_estimate: number; custom_fields: ({ id: string; name: string; type: string; type_config: { [key: string]: unknown }; date_created: string; hide_from_guests: boolean; required: boolean })[]; dependencies: (string)[]; linked_tasks: (string)[]; locations?: ({ id?: string; name?: string })[]; team_id: string; url: string; permission_level: string; list: { id: string; name: string; access: boolean }; project: { id: string; name: string; hidden: boolean; access: boolean }; folder: { id: string; name: string; hidden: boolean; access: boolean }; space: { id?: string } })[] }>;

  /**
   * Merge multiple tasks into a target task. The target task is specified by the task_id parameter, while the source tasks to be merged are provided in the request body. Custom Task IDs are not supported.
   */
  mergeTasks: (input: {
    /** Array of task IDs to merge into the target task. */
    source_task_ids: (string)[];
    /** ID of the target task that other tasks will be merged into. */
    task_id: string;
  }) => Promise<undefined>;

  /**
   * View how long a task has been in each status. The Total time in Status ClickApp must first be enabled by the Workspace owner or an admin.
   */
  getTaskSTimeinStatus: (input: {
    task_id: string;
    /** If you want to reference a task by it's custom task id, this value must be `true`. */
    custom_task_ids?: boolean;
    /** When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.  \ For example: `custom_task_ids=true&team_id=123`. */
    team_id?: number;
    "Content-Type"?: string;
  }, options?: { headers: { "Content-Type": string } }) => Promise<{ current_status: { status: string; color: string; total_time: { by_minute: number; since: string } }; status_history: ({ status: string; color: string; type: string; total_time: { by_minute: number; since: string }; orderindex: number })[] }>;

  /**
   * View how long two or more tasks have been in each status. The Total time in Status ClickApp must first be enabled by the Workspace owner or an admin.
   */
  getBulkTasksTimeinStatus: (input: {
    /** Include this paramater once per `task_id`. You can include up to 100 task ids per request. For example: `task_ids=3cuh&task_ids=g4fs` */
    task_ids: string;
    /** If you want to reference a task by it's custom task id, this value must be `true`. */
    custom_task_ids?: boolean;
    /** When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.  \ For example: `custom_task_ids=true&team_id=123`. */
    team_id?: number;
    "Content-Type"?: string;
  }, options?: { headers: { "Content-Type": string } }) => Promise<{ "27075wz": { current_status: { status: string; color: string; total_time: { by_minute: number; since: string } }; status_history: ({ status: string; color: string; type: string; total_time: { by_minute: number; since: string }; orderindex: number })[] }; "20bbn28": { current_status: { status: string; color: string; total_time: { by_minute: number; since: string } }; status_history: ({ status: string; color: string; type: string; total_time: { by_minute: number; since: string }; orderindex: number })[] } }>;

  /**
   * View the task templates available in a Workspace.
   */
  getTaskTemplates: (input: {
    /** Workspace ID */
    team_id: number;
    page: number;
    "Content-Type"?: string;
  }, options?: { headers: { "Content-Type": string } }) => Promise<{ templates: (string)[] }>;

  /**
   * View the List templates available in a Workspace.  Use this endpoint to retrieve List template IDs for use with the [Create List From Template in Folder](#tag/Lists/operation/CreateFolderListFromTemplate) and [Create List From Template in Space](#tag/Lists/operation/CreateSpaceListFromTemplate) endpoints.  Template IDs are returned with a `t-` prefix (e.g., `t-15363293`). Pass the full ID including the prefix as the `template_id` path parameter when creating a List from a template. 
   */
  getListTemplates: (input: {
    /** Workspace ID */
    team_id: number;
    "Content-Type"?: string;
  }, options?: { headers: { "Content-Type": string } }) => Promise<{ templates: ({ name?: string; id?: string })[] }>;

  /**
   * View the Folder templates available in a Workspace.  Use this endpoint to retrieve Folder template IDs for use with the [Create Folder From Template](#tag/Folders/operation/CreateFolderFromTemplate) endpoint.  Template IDs are returned with a `t-` prefix (e.g., `t-7162342`). Pass the full ID including the prefix as the `template_id` path parameter when creating a Folder from a template. 
   */
  getFolderTemplates: (input: {
    /** Workspace ID */
    team_id: number;
    "Content-Type"?: string;
  }, options?: { headers: { "Content-Type": string } }) => Promise<{ templates: ({ name?: string; id?: string })[] }>;

  /**
   * Create a new task using a task template defined in your workspace. Publicly shared templates must be [added to your Workspace](https://help.clickup.com/hc/en-us/articles/6326023965591-Add-a-template-to-your-library) before you can use them with the public API. 
   */
  createTaskFromTemplate: (input: {
    name: string;
    list_id: number;
    template_id: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Create a new list using a list template in a Folder. Publicly shared templates must be [added to your Workspace](https://help.clickup.com/hc/en-us/articles/6326023965591-Add-a-template-to-your-library) before you can use them with the public API. This request runs synchronously by default with `return_immediately=true`. The request returns the future List ID immediatly, but the List may not be created when the response is sent. Small templates can be applied synchronously, which guarantees that all sub objects are created. In case of a timeout on synchronous requests, the objects from the template will continue to be created past the timeout. 
   */
  createFolderListFromTemplate: (input: {
    /** Name of the new List */
    name: string;
    /** Options for creating the List */
    options?: { return_immediately?: boolean; content?: string; time_estimate?: number; automation?: boolean; include_views?: boolean; old_due_date?: boolean; old_start_date?: boolean; old_followers?: boolean; comment_attachments?: boolean; recur_settings?: boolean; old_tags?: boolean; old_statuses?: boolean; subtasks?: boolean; custom_type?: boolean; old_assignees?: boolean; attachments?: boolean; comment?: boolean; old_status?: boolean; external_dependencies?: boolean; internal_dependencies?: boolean; priority?: boolean; custom_fields?: boolean; old_checklists?: boolean; relationships?: boolean; old_subtask_assignees?: boolean; start_date?: string; due_date?: string; remap_start_date?: boolean; skip_weekends?: boolean; archived?: 1 | 2 | null };
    /** ID of the Folder where the List will be created */
    folder_id: string;
    /** ID of the List template to use. Template IDs include a `t-` prefix (e.g., `t-15363293`). Retrieve available template IDs using the [Get List Templates](#tag/Templates/operation/GetListTemplates) endpoint.  */
    template_id: string;
  }) => Promise<{ id?: string; list?: { id?: string; name?: string; deleted?: boolean; orderindex?: number; priority?: string | null; assignee?: string | null; due_date?: string | null; start_date?: string | null; folder?: { id?: string; name?: string; hidden?: boolean; access?: boolean }; space?: { id?: string; name?: string; access?: boolean }; inbound_address?: string; archived?: boolean; override_statuses?: boolean; statuses?: ({ id?: string; status?: string; orderindex?: number; color?: string; type?: string; status_group?: string })[]; permission_level?: string } }>;

  /**
   * Create a new List using a List template within a Space. Publicly shared templates must be [added to your Workspace](https://help.clickup.com/hc/en-us/articles/6326023965591-Add-a-template-to-your-library) before you can use them with the public API. This request can be run asynchronously or synchronously via the `return_immediately` parameter. 
   */
  createSpaceListFromTemplate: (input: {
    /** Name of the new List */
    name: string;
    /** Options for creating the List */
    options?: { return_immediately?: boolean; content?: string; time_estimate?: number; automation?: boolean; include_views?: boolean; old_due_date?: boolean; old_start_date?: boolean; old_followers?: boolean; comment_attachments?: boolean; recur_settings?: boolean; old_tags?: boolean; old_statuses?: boolean; subtasks?: boolean; custom_type?: boolean; old_assignees?: boolean; attachments?: boolean; comment?: boolean; old_status?: boolean; external_dependencies?: boolean; internal_dependencies?: boolean; priority?: boolean; custom_fields?: boolean; old_checklists?: boolean; relationships?: boolean; old_subtask_assignees?: boolean; start_date?: string; due_date?: string; remap_start_date?: boolean; skip_weekends?: boolean; archived?: 1 | 2 | null };
    /** ID of the Space where the List will be created */
    space_id: string;
    /** ID of the List template to use. Template IDs include a `t-` prefix (e.g., `t-15363293`). Retrieve available template IDs using the [Get List Templates](#tag/Templates/operation/GetListTemplates) endpoint.  */
    template_id: string;
  }) => Promise<{ id?: string; list?: { id?: string; name?: string; deleted?: boolean; orderindex?: number; priority?: string | null; assignee?: string | null; due_date?: string | null; start_date?: string | null; folder?: { id?: string; name?: string; hidden?: boolean; access?: boolean }; space?: { id?: string; name?: string; access?: boolean }; inbound_address?: string; archived?: boolean; override_statuses?: boolean; statuses?: ({ id?: string; status?: string; orderindex?: number; color?: string; type?: string; status_group?: string })[]; permission_level?: string } }>;

  /**
   * View the used, total, and available member and guest seats for a Workspace.
   */
  getWorkspaceseats: (input: {
    /** Workspace ID */
    team_id: string;
  }) => Promise<{ members: { filled_members_seats: number; total_member_seats: number; empty_member_seats: number }; guests: { filled_guest_seats: number; total_guest_seats: number | "Infinity"; empty_guest_seats: number | "Infinity" } }>;

  /**
   * View the current [Plan](https://clickup.com/pricing) for the specified Workspace.
   */
  getWorkspaceplan: (input: {
    /** Workspace ID */
    team_id: string;
  }) => Promise<{ plan_name?: string; plan_id?: number }>;

  /**
   * This endpoint creates a [User Group](https://docs.clickup.com/en/articles/4010016-teams-how-to-create-user-groups) within a Workspace.\  \ User Groups are used to organize and manage users within a Workspace.\  \ In the API documentation, `team_id` refers to the Workspace ID, and `group_id` refers to the User Group ID.\  \ **Note:** Adding a guest with view-only permissions to a Team automatically converts them to a paid guest.\  \ If no paid guest seats are available, an additional member seat will be added, increasing the number of paid guest seats.\  \ This change incurs a prorated charge based on the billing cycle.
   */
  createUserGroup: (input: {
    name: string;
    handle?: string;
    members: (number)[];
    /** Workspace ID */
    team_id: number;
  }) => Promise<{ id: string; team_id: string; userid: number; name: string; handle: string; date_created: string; initials: string; members: ({ id: number; username: string; email: string; color: string; initials: string; profilePicture: string })[]; avatar: { attachment_id: string | null; color: string | null; source: string | null; icon: string | null } }>;

  /**
   * View the custom task types available in a Workspace.
   */
  getCustomItems: (input: {
    /** Workspace ID */
    team_id: number;
  }) => Promise<{ custom_items?: ({ id?: number; name?: string; name_plural?: string; description?: string })[] }>;

  /**
   * This endpoint is used to manage [User Groups](https://docs.clickup.com/en/articles/4010016-teams-how-to-create-user-groups), which are groups of users within your Workspace.\  \ In our API, `team_id` in the path refers to the Workspace ID, and `group_id` refers to the ID of a User Group.\  \ **Note:** Adding a guest with view-only permissions to a User Group automatically converts them to a paid guest.\  \ If you don't have any paid guest seats available, a new member seat is automatically added to increase the number of paid guest seats.\  \ This incurs a prorated charge based on your billing cycle.
   */
  updateTeam: (input: {
    name?: string;
    handle?: string;
    members?: { add: (number)[]; rem: (number)[] };
    /** User Group ID */
    group_id: string;
  }) => Promise<{ id: string; team_id: string; userid: number; name: string; handle: string; date_created: string; initials: string; members: ({ id: number; username: string; email: string; color: string; initials: string; profilePicture: string | null })[]; avatar: { attachment_id: string | null; color: string | null; source: string | null; icon: string | null } }>;

  /**
   * This endpoint is used to remove a [User Group](https://docs.clickup.com/en/articles/4010016-teams-how-to-create-user-groups) from your Workspace.\  \ In our API documentation, `team_id` refers to the id of a Workspace, and `group_id` refers to the id of a user group.
   */
  deleteTeam: (input: {
    /** User Group ID */
    group_id: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * This endpoint is used to view [User Groups](https://docs.clickup.com/en/articles/4010016-teams-how-to-create-user-groups) in your Workspace.\  \ In our API documentation, `team_id` refers to the ID of a Workspace, and `group_id` refers to the ID of a User Group.
   */
  getTeams1: (input: {
    /** Workspace ID. **Note**: For this endpoint, `team_id`` is a required query parameter. */
    team_id: number;
    /** Enter one or more User Group IDs to retrieve information about specific User Group(s).\  \ For example: \  \ `?team_id=12456&group_ids=ABC12345&group_ids=DEF98765` */
    group_ids?: (string)[];
  }) => Promise<{ groups: ({ id: string; team_id: string; userid: number; name: string; handle: string; date_created: string; initials: string; members: ({ id: number; username: string; email: string; color: string; initials: string; profilePicture: string | null })[]; avatar: { attachment_id: string | null; color: string | null; source: string | null; icon: string | null } })[] }>;

  /**
   * ***Note:** This is a legacy time tracking endpoint. We recommend using the Time Tracking API endpoints to manage time entries.*
   */
  gettrackedtime: (input: {
    task_id: string;
    /** If you want to reference a task by it's custom task id, this value must be `true`. */
    custom_task_ids?: boolean;
    /** When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.  \ For example: `custom_task_ids=true&team_id=123`. */
    team_id?: number;
    "Content-Type"?: string;
  }, options?: { headers: { "Content-Type": string } }) => Promise<{ data: ({ user: { id: number; username: string; email: string; color: string; initials: string; profilePicture: string | null }; time: number; intervals: ({ id: string; start: string | null; end: string | null; time: string; source: string; date_added: string })[] })[] }>;

  /**
   * ***Note:** This is a legacy time tracking endpoint. We recommend using the Time Tracking API endpoints to manage time entries.*
   */
  tracktime: (input: {
    start: number;
    end: number;
    time: number;
    task_id: string;
    /** If you want to reference a task by it's custom task id, this value must be `true`. */
    custom_task_ids?: boolean;
    /** When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.  \ For example: `custom_task_ids=true&team_id=123`. */
    team_id?: number;
  }) => Promise<{ id: string }>;

  /**
   * ***Note:** This is a legacy time tracking endpoint. We recommend using the Time Tracking API endpoints to manage time entries.*
   */
  edittimetracked: (input: {
    start: number;
    end: number;
    time: number;
    task_id: string;
    interval_id: string;
    /** If you want to reference a task by it's custom task id, this value must be `true`. */
    custom_task_ids?: boolean;
    /** When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.  \ For example: `custom_task_ids=true&team_id=123`. */
    team_id?: number;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * ***Note:** This is a legacy time tracking endpoint. We recommend using the Time Tracking API endpoints to manage time entries.*
   */
  deletetimetracked: (input: {
    task_id: string;
    interval_id: string;
    /** If you want to reference a task by it's custom task id, this value must be `true`. */
    custom_task_ids?: boolean;
    /** When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.  \ For example: `custom_task_ids=true&team_id=123`. */
    team_id?: number;
    "Content-Type"?: string;
  }, options?: { headers: { "Content-Type": string } }) => Promise<{ [key: string]: unknown }>;

  /**
   * View time entries filtered by start and end date. \  \ By default, this endpoint returns time entries from the last 30 days created by the authenticated user. \  \ To retrieve time entries for other users, you must include the `assignee` query parameter. \  \ Only one of the following location filters can be included at a time: `space_id`, `folder_id`, `list_id`, or `task_id`. \  \ ***Note:** A time entry that has a negative duration means that timer is currently running for that user.*
   */
  gettimeentrieswithinadaterange: (input: {
    /** Workspace ID */
    team_Id: number;
    /** Unix time in milliseconds */
    start_date?: number;
    /** Unix time in milliseconds */
    end_date?: number;
    /** Filter by `user_id`. For multiple assignees, separate `user_id` using commas.\  \  **Example:** `assignee=1234,9876`\  \ ***Note:** Only Workspace Owners/Admins have access to do this.* */
    assignee?: number;
    /** Include task tags in the response for time entries associated with tasks. */
    include_task_tags?: boolean;
    /** Include the names of the List, Folder, and Space along with the `list_id`,`folder_id`, and `space_id`. */
    include_location_names?: boolean;
    /** Include the history of the approval for each time entry. Adds status changes, notes, and approvers. */
    include_approval_history?: boolean;
    /** Include the details of the approval for each time entry. Adds Approver ID, Approved Time, List of Approvers, and Approval Status. */
    include_approval_details?: boolean;
    /** Only include time entries associated with tasks in a specific Space. */
    space_id?: number;
    /** Only include time entries associated with tasks in a specific Folder. */
    folder_id?: number;
    /** Only include time entries associated with tasks in a specific List. */
    list_id?: number;
    /** Only include time entries associated with a specific task. */
    task_id?: string;
    /** If you want to reference a task by it's custom task id, this value must be `true`. */
    custom_task_ids?: boolean;
    /** When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.  \ For example: `custom_task_ids=true&team_id=123`. */
    team_id?: number;
    /** Include only billable time entries by using a value of `true` or only non-billable time entries by using a value of `false`.\  \ For example: `?is_billable=true`. */
    is_billable?: boolean;
    "Content-Type"?: string;
  }, options?: { headers: { "Content-Type": string } }) => Promise<{ data: ({ id: string; task: { id: string; custom_id: string; name: string; status: { id?: string; status?: string; color?: string; orderindex?: number; type?: string }; custom_type: string | null }; wid: string; user: { id?: number; username?: string; initials?: string; email?: string; color?: string; profilePicture?: string }; billable: boolean; start: string; end: string; duration: string; description: string; tags: (string)[]; source: string; at: string; approval_id?: string; approval?: { id?: string; workspace_id?: number; status?: string; data?: { end_of_week?: number; start_of_week?: number }; user?: { id: number; username: string; email: string; color: string; initials: string; profilePicture: string | null }; approvers?: ({ id?: number })[]; approver_id?: number; approved_at?: number; history?: ({ id?: string; field?: string; before?: string; after?: string; created_at?: number; user?: { id: number; username: string; email: string; color: string; initials: string; profilePicture: string | null } })[] }; task_location: { list_id: number; folder_id: number; space_id: number; list_name: string; folder_name: string; space_name: string }; task_tags: ({ name: string; tag_fg: string; tag_bg: string; creator: number })[]; task_url: string })[] }>;

  /**
   * Create a time entry. \  \ ***Note:** A time entry that has a negative duration means that timer is currently running for that user.*
   */
  createatimeentry: (input: {
    description?: string;
    /** Unlimited uses of time entry tags are available on the Business Plus and Enterprise Plan. */
    tags?: ({ name: string; tag_fg: string; tag_bg: string })[];
    start: number;
    /** The `duration` parameter can be used instead of the `stop` parameter.  */
    stop?: number;
    end?: number;
    billable?: boolean;
    /** When there are values for both `start` and `end`, `duration` is ignored. The `stop` parameter can be used instead of the `duration` parameter. */
    duration: number;
    /** Workspace owners and admins can include any user id. Workspace members can only include their own user id. Unlimited uses of creating time entries for other people is available on the Business Plus and Enterprise Plan. */
    assignee?: number;
    /** You can provide a task ID to associate the time entry with a task. Unlimited uses of time entries that are not associated with tasks are available on the Business Plus and Enterprise Plan. */
    tid?: string;
    /** Workspace ID */
    team_Id: number;
    /** If you want to reference a task by it's custom task id, this value must be `true`. */
    custom_task_ids?: boolean;
    /** When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.  \ For example: `custom_task_ids=true&team_id=123`. */
    team_id?: number;
  }) => Promise<{ description: string; tags: ({ name: string; tag_fg: string; tag_bg: string })[]; start: number; billable: boolean; duration: number; assignee: number; tid: string }>;

  /**
   * View a single time entry. \  \ ***Note:** A time entry that has a negative duration means that timer is currently running for that user.*
   */
  getsingulartimeentry: (input: {
    /** Workspace ID */
    team_id: number;
    /** The ID of a time entry. \  \ This can be found using the [Get Time Entries Within a Date Range](ref:gettimeentrieswithinadaterange) endpoint. */
    timer_id: string;
    /** Include task tags in the response for time entries associated with tasks. */
    include_task_tags?: boolean;
    /** Include the names of the List, Folder, and Space along with `list_id`,`folder_id`, and `space_id`. */
    include_location_names?: boolean;
    /** Include the history of the approval for the time entry. */
    include_approval_history?: boolean;
    /** Include the details of the approval for the time entry. */
    include_approval_details?: boolean;
    "Content-Type"?: string;
  }, options?: { headers: { "Content-Type": string } }) => Promise<{ data: { id: string; wid: string; user: { id?: number; username?: string; initials?: string; email?: string; color?: string; profilePicture?: string }; billable: boolean; start: string; end: string; duration: string; description: string; tags: (string)[]; source: string; at: string; approval_id?: string; approval?: { id?: string; workspace_id?: number; status?: string; data?: { end_of_week?: number; start_of_week?: number }; user?: { id: number; username: string; email: string; color: string; initials: string; profilePicture: string | null }; approvers?: ({ id?: number })[]; approver_id?: number; approved_at?: number; history?: ({ id?: string; field?: string; before?: string; after?: string; created_at?: number; user?: { id: number; username: string; email: string; color: string; initials: string; profilePicture: string | null } })[] }; task_location: { list_id: number; folder_id: number; space_id: number; list_name: string; folder_name: string; space_name: string }; task_tags: ({ name: string; tag_fg: string; tag_bg: string; creator: number })[]; task_url: string } }>;

  /**
   * Update the details of a time entry.
   */
  updateatimeEntry: (input: {
    description?: string;
    /** Unlimited uses of time entry tags are available on the Business Plus and Enterprise Plan. */
    tags: ({ name: string; tag_fg: string; tag_bg: string })[];
    /** Tag actions are `replace`, `add`, and `remove`. You can perform one tag action per request. */
    tag_action?: string;
    /** When providing `start`, you must also provide `end`. */
    start?: number;
    /** When providing `end`, you must also provide `start`. */
    end?: number;
    /** You can provide a task ID to associate the time entry with a task. Unlimited uses of time entries that are not associated with tasks are available on the Business Plus and Enterprise Plan. */
    tid?: string;
    billable?: boolean;
    duration?: number;
    /** Workspace ID */
    team_id: number;
    timer_id: number;
    /** If you want to reference a task by it's custom task id, this value must be `true`. */
    custom_task_ids?: boolean;
    /** When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.  \ For example: `custom_task_ids=true&team_id=123` */
    queryTeamId?: number;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Delete a time entry from a Workspace.
   */
  deleteatimeEntry: (input: {
    /** Workspace ID */
    team_id: number;
    /** Array of timer ids to delete separated by commas */
    timer_id: number;
    "Content-Type"?: string;
  }, options?: { headers: { "Content-Type": string } }) => Promise<{ data: { id: string; task: { id: string; name: string; status: { id?: string; status?: string; color?: string; orderindex?: number; type?: string }; custom_type: string | null }; wid: string; user: { id?: number; username?: string; initials?: string; email?: string; color?: string; profilePicture?: string }; billable: boolean; start: string; end: number; duration: number; description: string; tags: (string)[]; source: string; at: number } }>;

  /**
   * View a list of changes made to a time entry.
   */
  gettimeentryhistory: (input: {
    /** Workspace ID */
    team_id: number;
    /** The ID of a time entry. \  \ This can be found using the [Get Time Entries Within a Date Range](ref:gettimeentrieswithinadaterange) endpoint. */
    timer_id: string;
    "Content-Type"?: string;
  }, options?: { headers: { "Content-Type": string } }) => Promise<{ [key: string]: unknown }>;

  /**
   * View a time entry that's currently tracking time for the authenticated user. \  \ ***Note:** A time entry that has a negative duration means that timer is currently running for that user.*
   */
  getrunningtimeentry: (input: {
    /** Workspace ID */
    team_id: number;
    /** user id */
    assignee?: number;
    "Content-Type"?: string;
  }, options?: { headers: { "Content-Type": string } }) => Promise<{ data: { id: string; task: { id: string; name: string; status: { id?: string; status?: string; color?: string; orderindex?: number; type?: string } }; wid: string; user: { id?: number; username?: string; initials?: string; email?: string; color?: string; profilePicture?: string }; billable: boolean; start: string; duration: number; description: string; tags: (string)[]; at: string } }>;

  /**
   * View all the labels that have been applied to time entries in a Workspace.
   */
  getalltagsfromtimeentries: (input: {
    /** Workspace ID */
    team_id: number;
    "Content-Type"?: string;
  }, options?: { headers: { "Content-Type": string } }) => Promise<{ data: ({ name: string; creator: number; tag_bg: string; tag_fg: string })[] }>;

  /**
   * Add a label to a time entry.
   */
  addtagsfromtimeentries: (input: {
    time_entry_ids: (string)[];
    tags: ({ name: string; tag_fg: string; tag_bg: string })[];
    /** Workspace ID */
    team_id: number;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Rename an time entry label.
   */
  changetagnamesfromtimeentries: (input: {
    name: string;
    new_name: string;
    tag_bg: string;
    tag_fg: string;
    /** Workspace ID */
    team_id: number;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Remove labels from time entries. This does not remove the label from a Workspace.
   */
  removetagsfromtimeentries: (input: {
    time_entry_ids: (string)[];
    tags: ({ name: string })[];
    /** Workspace ID */
    team_id: number;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Start a timer for the authenticated user.
   */
  startatimeEntry: (input: {
    description?: string;
    /** Unlimited uses of time entry tags are available on the Business Plus and Enterprise Plan. */
    tags?: ({ name: string })[];
    /** You can provide a task ID to associate the time entry with a task. Unlimited uses of time entries that are not associated with tasks are available on the Business Plus and Enterprise Plan. */
    tid?: string;
    billable?: boolean;
    /** Workspace ID */
    team_Id: number;
    /** If you want to reference a task by it's custom task id, this value must be `true`. */
    custom_task_ids?: boolean;
    /** When the `custom_task_ids` parameter is set to `true`, the Workspace ID must be provided using the `team_id` parameter.  \ For example: `custom_task_ids=true&team_id=123`. */
    team_id?: number;
  }) => Promise<{ data: { id: string; task: { id: string; name: string; status: { id?: string; status?: string; color?: string; orderindex?: number; type?: string }; custom_type: string | null }; wid: string; user: { id?: number; username?: string; initials?: string; email?: string; color?: string; profilePicture?: string }; billable: boolean; start: string; duration: number; description: string; tags: (string)[]; at: number } }>;

  /**
   * Stop a timer that's currently running for the authenticated user.
   */
  stopatimeEntry: (input: {
    /** Workspace ID */
    team_id: number;
    "Content-Type"?: string;
  }, options?: { headers: { "Content-Type": string } }) => Promise<{ data: { id: string; task: { id: string; name: string; status: { id?: string; status?: string; color?: string; orderindex?: number; type?: string }; custom_type: string | null }; wid: string; user: { id?: number; username?: string; initials?: string; email?: string; color?: string; profilePicture?: string }; billable: boolean; start: string; end: number; duration: number; description: string; tags: (string)[]; source: string; at: number } }>;

  /**
   * Invite someone to join your Workspace as a member. To invite someone as a guest, use the [Invite Guest](ref:inviteguesttoworkspace) endpoint.\  \ ***Note:** This endpoint is only available to Workspaces on our [Enterprise Plan](https://clickup.com/pricing).*
   */
  inviteUserToWorkspace: (input: {
    email: string;
    admin: boolean;
    custom_role_id?: number;
    /** Workspace ID */
    team_id: number;
  }) => Promise<{ team: { id: string; name: string; color: string; avatar: string | null; members: ({ user: { id: number; username: string | null; email: string; color: string | null; profilePicture: string | null; initials: string; role: number; custom_role: { id: number; name: string }; last_active: string | null; date_joined: string | null; date_invited: string }; invited_by: { id?: number; color?: string; username?: string; email?: string; initials?: string; profilePicture?: string } })[]; roles: ({ id: number; name: string; custom: boolean; inherited_role?: number })[] } }>;

  /**
   * View information about a user in a Workspace. \  \ ***Note:** This endpoint is only available to Workspaces on our [Enterprise Plan](https://clickup.com/pricing).*
   */
  getUser: (input: {
    /** Workspace ID */
    team_id: number;
    user_id: number;
    /** Exclude details of items shared with the guest by setting this parameter to `false`. By default this parameter is set to `true`. */
    include_shared?: boolean;
  }) => Promise<{ member?: { user?: { id?: number; username?: string; email?: string; color?: string | null; profilePicture?: string | null; initials?: string; role?: number; custom_role?: { id: number; name: string }; last_active?: string | null; date_joined?: string | null; date_invited?: string }; invited_by?: { id?: number; color?: string; username?: string; email?: string; initials?: string; profilePicture?: string }; shared?: { tasks?: (string)[]; lists?: (string)[]; folders?: (string)[] } } }>;

  /**
   * Update a user's name and role. \  \ ***Note:** This endpoint is only available to Workspaces on our [Enterprise Plan](https://clickup.com/pricing).*
   */
  editUserOnWorkspace: (input: {
    username: string;
    admin: boolean;
    custom_role_id: number;
    /** Workspace ID */
    team_id: number;
    user_id: number;
  }) => Promise<{ member: { user?: { id?: number; username?: string; email?: string; color?: string | null; profilePicture?: string | null; initials?: string; role?: number; custom_role?: { id: number; name: string }; last_active?: string | null; date_joined?: string | null; date_invited?: string }; invited_by?: { id?: number; color?: string; username?: string; email?: string; initials?: string; profilePicture?: string }; shared?: { tasks?: (string)[]; lists?: (string)[]; folders?: (string)[] } } }>;

  /**
   * Deactivate a user from a Workspace. \  \ ***Note:** This endpoint is only available to Workspaces on our [Enterprise Plan](https://clickup.com/pricing).*
   */
  removeUserFromWorkspace: (input: {
    /** Workspace ID */
    team_id: number;
    user_id: number;
  }) => Promise<{ team: { id: string; name: string; color: string; avatar: string | null; members: (string)[] } }>;

  /**
   * View the task and page views available at the Everything Level of a Workspace.
   */
  getTeamViews: (input: {
    /** Workspace ID */
    team_id: number;
  }) => Promise<{ views?: ({ view?: { id?: string; name?: string; type?: "list"; parent?: { id: string; type: number }; grouping?: { field: string; dir: number; collapsed: (string)[]; ignore: boolean }; divide?: { field?: null; dir?: null; collapsed: (string)[] }; sorting?: { fields: (string)[] }; filters?: { op: string; fields: (string)[]; search: string; show_closed: boolean } } })[] }>;

  /**
   * Add a List, Board, Calendar, Table, Timeline, Workload, Activity, Map, Chat, or Gantt view at the Everything Level of a Workspace.
   */
  createTeamView: (input: {
    name: string;
    /** The type of view to create. Options include: `list`, `board`, `calendar`, `table`, `timeline`, `workload`, `activity`, `map`, `conversation`, or `gantt`. */
    type: string;
    grouping: { field: string; dir: number; collapsed: (string)[]; ignore: boolean };
    divide: { field?: null; dir?: null; collapsed: (string)[] };
    sorting: { fields: (string)[] };
    filters: { op: string; fields: (string)[]; search: string; show_closed: boolean };
    /** Custom Fields added to a view at the Everything level will be added to all tasks in your Workspace. Once Custom Fields are added to one of these views, you cannot move it to another level of the Hierarchy. */
    columns: { fields: (string)[] };
    team_sidebar: { assignees: (string)[]; assigned_comments: boolean; unassigned_tasks: boolean };
    settings: { show_task_locations: boolean; show_subtasks: number; show_subtask_parent_names: boolean; show_closed_subtasks: boolean; show_assignees: boolean; show_images: boolean; collapse_empty_columns: string | null; me_comments: boolean; me_subtasks: boolean; me_checklists: boolean };
    /** Workspace ID */
    team_id: number;
  }) => Promise<{ view: unknown }>;

  /**
   * View the task and page views available for a Space.
   */
  getSpaceViews: (input: {
    space_id: number;
  }) => Promise<{ views?: ({ view?: { id?: string; name?: string; type?: "list"; parent?: { id: string; type: number }; grouping?: { field: string; dir: number; collapsed: (string)[]; ignore: boolean }; divide?: { field?: null; dir?: null; collapsed: (string)[] }; sorting?: { fields: (string)[] }; filters?: { op: string; fields: (string)[]; search: string; show_closed: boolean } } })[] }>;

  /**
   * Add a List, Board, Calendar, Table, Timeline, Workload, Activity, Map, Chat, or Gantt view to a Space.
   */
  createSpaceView: (input: {
    name: string;
    /** The type of view to create. Options include: `list`, `board`, `calendar`, `table`, `timeline`, `workload`, `activity`, `map`, `conversation`, or `gantt`. */
    type: string;
    grouping: { field: string; dir: number; collapsed: (string)[]; ignore: boolean };
    divide: { field?: null; dir?: null; collapsed: (string)[] };
    sorting: { fields: (string)[] };
    filters: { op: string; fields: (string)[]; search: string; show_closed: boolean };
    /** Custom Fields added to a view at the Everything level will be added to all tasks in your Workspace. Once Custom Fields are added to one of these views, you cannot move it to another level of the Hierarchy. */
    columns: { fields: (string)[] };
    team_sidebar: { assignees: (string)[]; assigned_comments: boolean; unassigned_tasks: boolean };
    settings: { show_task_locations: boolean; show_subtasks: number; show_subtask_parent_names: boolean; show_closed_subtasks: boolean; show_assignees: boolean; show_images: boolean; collapse_empty_columns: string | null; me_comments: boolean; me_subtasks: boolean; me_checklists: boolean };
    space_id: number;
  }) => Promise<{ view: unknown }>;

  /**
   * View the task and page views available for a Folder.
   */
  getFolderViews: (input: {
    folder_id: number;
  }) => Promise<{ views?: ({ view?: { id?: string; name?: string; type?: "list"; parent?: { id: string; type: number }; grouping?: { field: string; dir: number; collapsed: (string)[]; ignore: boolean }; divide?: { field?: null; dir?: null; collapsed: (string)[] }; sorting?: { fields: (string)[] }; filters?: { op: string; fields: (string)[]; search: string; show_closed: boolean } } })[] }>;

  /**
   * Add a List, Board, Calendar, Table, Timeline, Workload, Activity, Map, Chat, or Gantt view to a Folder.
   */
  createFolderView: (input: {
    name: string;
    /** The type of view to create. Options include: `list`, `board`, `calendar`, `table`, `timeline`, `workload`, `activity`, `map`, `conversation`, or `gantt`. */
    type: string;
    grouping: { field: string; dir: number; collapsed: (string)[]; ignore: boolean };
    divide: { field?: null; dir?: null; collapsed: (string)[] };
    sorting: { fields: (string)[] };
    filters: { op: string; fields: (string)[]; search: string; show_closed: boolean };
    /** Custom Fields added to a view at the Everything level will be added to all tasks in your Workspace. Once Custom Fields are added to one of these views, you cannot move it to another level of the Hierarchy. */
    columns: { fields: (string)[] };
    team_sidebar: { assignees: (string)[]; assigned_comments: boolean; unassigned_tasks: boolean };
    settings: { show_task_locations: boolean; show_subtasks: number; show_subtask_parent_names: boolean; show_closed_subtasks: boolean; show_assignees: boolean; show_images: boolean; collapse_empty_columns: string | null; me_comments: boolean; me_subtasks: boolean; me_checklists: boolean };
    folder_id: number;
  }) => Promise<{ view: unknown }>;

  /**
   * View the task and page views available for a List.\  \ Views and required views are separate responses.
   */
  getListViews: (input: {
    list_id: number;
  }) => Promise<{ views?: ({ view?: { id?: string; name?: string; type?: "list"; parent?: { id: string; type: number }; grouping?: { field: string; dir: number; collapsed: (string)[]; ignore: boolean }; divide?: { field?: null; dir?: null; collapsed: (string)[] }; sorting?: { fields: (string)[] }; filters?: { op: string; fields: (string)[]; search: string; show_closed: boolean } } })[] }>;

  /**
   * Add a List, Board, Calendar, Table, Timeline, Workload, Activity, Map, Chat, or Gantt view to a List.
   */
  createListView: (input: {
    name: string;
    /** The type of view to create. Options include: `list`, `board`, `calendar`, `table`, `timeline`, `workload`, `activity`, `map`, `conversation`, or `gantt`. */
    type: string;
    grouping: { field: string; dir: number; collapsed: (string)[]; ignore: boolean };
    divide: { field?: null; dir?: null; collapsed: (string)[] };
    sorting: { fields: (string)[] };
    filters: { op: string; fields: (string)[]; search: string; show_closed: boolean };
    /** Custom Fields added to a view at the Everything level will be added to all tasks in your Workspace. Once Custom Fields are added to one of these views, you cannot move it to another level of the Hierarchy. */
    columns: { fields: (string)[] };
    team_sidebar: { assignees: (string)[]; assigned_comments: boolean; unassigned_tasks: boolean };
    settings: { show_task_locations: boolean; show_subtasks: number; show_subtask_parent_names: boolean; show_closed_subtasks: boolean; show_assignees: boolean; show_images: boolean; collapse_empty_columns: string | null; me_comments: boolean; me_subtasks: boolean; me_checklists: boolean };
    list_id: number;
  }) => Promise<{ view: unknown }>;

  /**
   * View information about a specific task or page view. The information returned about a view varies by the type of view.
   */
  getView: (input: {
    view_id: string;
  }) => Promise<{ view?: { id?: string; name?: string; type?: "list"; parent?: { id: string; type: number }; grouping?: { field: string; dir: number; collapsed: (string)[]; ignore: boolean }; divide?: { field?: null; dir?: null; collapsed: (string)[] }; sorting?: { fields: (string)[] }; filters?: { op: string; fields: (string)[]; search: string; show_closed: boolean } } } | { view?: { id?: string; name?: string; type?: "form"; parent?: { id?: string; type?: number }; date_created?: string; creator?: number; visibility?: string; protected?: boolean; protected_note?: null; protected_by?: null; date_protected?: null; orderindex?: number; public?: boolean; public_url?: string } }>;

  /**
   * Rename a view, update the grouping, sorting, filters, columns, and settings of a view.
   */
  updateView: (input: {
    name: string;
    type: string;
    /** The parent parameter specifies where the view is located in the ClickUp Hierarchy. Both `id` and `type` are required. \  \ The `id` is the id of the Workspace, Space, Folder, or List where the view is located. \  \ The `type` value indciates the level of the Hierarchy where the view is located. */
    parent: { id: string; type: number };
    grouping: { field: string; dir: number; collapsed: (string)[]; ignore: boolean };
    divide: { field?: null; dir?: null; collapsed: (string)[] };
    sorting: { fields: (string)[] };
    filters: { op: string; fields: (string)[]; search: string; show_closed: boolean };
    /** Custom Fields added to a view at the Everything level will be added to all tasks in your Workspace. Once Custom Fields are added to one of these views, you cannot move it to another level of the Hierarchy. */
    columns: { fields: (string)[] };
    team_sidebar: { assignees: (string)[]; assigned_comments: boolean; unassigned_tasks: boolean };
    settings: { show_task_locations: boolean; show_subtasks: number; show_subtask_parent_names: boolean; show_closed_subtasks: boolean; show_assignees: boolean; show_images: boolean; collapse_empty_columns: string | null; me_comments: boolean; me_subtasks: boolean; me_checklists: boolean };
    view_id: string;
  }) => Promise<{ view: unknown }>;

  /**
   * Delete View
   */
  deleteView: (input: {
    /** 105 (string) */
    view_id: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * See all visible tasks in a view in ClickUp.
   */
  getViewTasks: (input: {
    /** 105 (string) */
    view_id: string;
    page: number;
  }) => Promise<{ tasks: ({ id?: string; custom_item_id?: number | null; name?: string; status?: { id?: string; status?: string; color?: string; orderindex?: number; type?: string }; markdown_description?: string; orderindex?: string; date_created?: string; date_updated?: string; date_closed?: string | null; date_done?: string | null; creator?: { id?: number; username?: string; color?: string; email?: string; profilePicture?: string | null }; assignees?: (string)[]; watchers?: (string)[]; checklists?: (string)[]; tags?: (string)[]; parent?: string | null; priority?: { color?: string; id?: string; orderindex?: string; priority?: string } | null; due_date?: string | null; start_date?: string | null; points?: number; time_estimate?: string | null; time_spent?: string; custom_fields?: { id?: string; name?: string; type?: string; type_config?: { [key: string]: unknown }; date_created?: string; hide_from_guests?: boolean; value?: unknown; value_richtext?: string; value_markdown?: string; required?: boolean }; locations?: ({ id?: string; name?: string })[]; list?: { id?: string; name?: string; access?: boolean }; folder?: { id?: string; name?: string; hidden?: boolean; access?: boolean }; space?: { id?: string }; url?: string })[]; last_page: boolean }>;

  /**
   * View the webhooks created via the API for a Workspace. This endpoint returns webhooks created by the authenticated user.
   */
  getWebhooks: (input: {
    /** Workspace ID */
    team_id: number;
  }) => Promise<{ webhooks: ({ id: string; userid: number; team_id: number; endpoint: string; client_id: string; events: (string)[]; task_id: string | null; list_id: string | null; folder_id: string | null; space_id: string | null; health: { status: string; fail_count: number }; secret: string })[] }>;

  /**
   * Set up a webhook to monitor for events.<br> We do not have a dedicated IP address for webhooks. We use our domain name and dynamic addressing.
   */
  createWebhook: (input: {
    endpoint: string;
    /** See [documentation](doc:webhooks#task-webhooks) for available event options. Use `*` to subscribe to all events. */
    events: (string)[];
    space_id?: number;
    folder_id?: number;
    list_id?: number;
    task_id?: string;
    /** Workspace ID */
    team_id: number;
  }) => Promise<{ id: string; webhook: { id: string; userid: number; team_id: number; endpoint: string; client_id: string; events: (string)[]; task_id: string | null; list_id: string | null; folder_id: string | null; space_id: string | null; health: { status: string; fail_count: number }; secret: string } }>;

  /**
   * Update a webhook to change the events to be monitored.
   */
  updateWebhook: (input: {
    endpoint: string;
    events: string;
    status: string;
    /** e506-4a29-9d42-26e504e3435e (uuid) */
    webhook_id: string;
  }) => Promise<{ id: string; webhook: { id: string; userid: number; team_id: number; endpoint: string; client_id: string; events: (string)[]; task_id: string | null; list_id: string | null; folder_id: string | null; space_id: string | null; health: { status: string; fail_count: number }; secret: string } }>;

  /**
   * Delete a webhook to stop monitoring the events and locations of the webhook.
   */
  deleteWebhook: (input: {
    /** e506-4a29-9d42-26e504e3435e (uuid) */
    webhook_id: string;
  }) => Promise<{ [key: string]: unknown }>;
};


