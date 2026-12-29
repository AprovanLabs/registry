export type ApiColorId = "berry_red" | "red" | "orange" | "yellow" | "olive_green" | "lime_green" | "green" | "mint_green" | "teal" | "sky_blue" | "light_blue" | "blue" | "grape" | "violet" | "lavender" | "magenta" | "salmon" | "charcoal" | "grey" | "taupe" | 30 | 31 | 32 | 33 | 34 | 35 | 36 | 37 | 38 | 39 | 40 | 41 | 42 | 43 | 44 | 45 | 46 | 47 | 48 | 49;

export type ActionView = {
  /** Permission action name. */
  name: string;
};

export type ActivityEvents = {
  /** The type of object this activity relates to. Valid values are `"project"`, `"item"`, `"note"`, or `"section"`. */
  object_type: ActivityObjectType;
  /** The unique identifier of the object this activity relates to (project, item, note, or section ID). */
  object_id: string;
  /** The type of event that occurred. Valid values are: `"added"` (object was created), `"deleted"` (object was removed), `"updated"` (object was modified), `"archived"` (object was archived), `"unarchived"` (object was restored from archive), `"completed"` (task was completed), `"uncompleted"` (task was marked as incomplete), `"shared"` (project was shared with a user), `"left"` (user left a shared project), `"moved"` (task was moved between projects or between sections). */
  event_type: string;
  /** The timestamp when this activity occurred. */
  event_date: string;
  /** The internal unique identifier for this activity log entry. */
  id?: number | null;
  /** The ID of the project that contains the object this activity relates to. For project activities, this is the project itself. For item and note activities, this is the project containing the item or note. */
  parent_project_id?: string | null;
  /** For note (comment) activities, the ID of the item (task) that the note is attached to. `null` for project and item activities. */
  parent_item_id?: string | null;
  initiator_id?: string | null;
  /** Internal ID for the extra activity data row. */
  extra_data_id?: number | null;
  /** This object contains at least the `name` of the project, or the `content` of an item or comment, and optionally the `last_name` if a project was renamed, the `last_content` if an item or note was renamed, the `due_date` and `last_due_date` if an item's due date changed, the `responsible_uid` and `last_responsible_uid` if an item's responsible uid changed, the `description` and `last_description` if an item's description changed, the `priority` and `last_priority` if an item's priority changed, the `deadline` and `last_deadline` if an item's deadline changed, the `duration`, `last_duration`, `duration_unit`, and `last_duration_unit` if an item's duration changed, the `source_project_id` and `destination_project_id` if a task was moved between projects, the `section_id` on completion snapshots and section-move events, the `last_section_id` on section-move events indicating the previous section, and the `client` that caused the logging of the event */
  extra_data?: { [key: string]: unknown } | null;
};

export type ActivityObjectType = "project" | "item" | "note" | "section";

/** Who can perform an action. */
export type ActorType = "user" | "agent" | "integration";

/** Can be either a personal or a workspace project. */
export type AnyProjectOrderKeyViewResponse = PersonalProjectOrderKeyView | WorkspaceProjectOrderKeyView;

export type AttributionCard = {
  /** `user`, `agent` (a user registered as an agent) or `integration` (an app). Ignore types you don't know. */
  type: ActorType;
  /** The user ID of a user or an agent, the app ID of an integration. Unique only within its type. */
  id: string;
  /** Full name, agent name or app name. Null if it is blank or cannot be shown. */
  name: string | null;
  /** Avatar or app icon. Null for an app without an icon, and whenever the name is null. */
  avatar_url: string | null;
};

export type AttributionEntry = {
  /** Who performed the action. */
  actor: AttributionCard;
  /** Whose access the action was performed with, and who it was performed for. */
  principal: AttributionCard;
};

export type Body02786F52 = {
  /** ID of the project to move the task to */
  project_id?: string | null;
  /** ID of the section to move the task to */
  section_id?: string | null;
  /** ID of the parent task to move the task under */
  parent_id?: string | null;
};

export type Body0680De45 = {
  /** Shared label name to remove from matching tasks. */
  name: string;
};

export type Body0D5E560B = {
  /** Minutes before due time to trigger (for relative reminders). */
  minute_offset?: number | null;
  /** Due date dictionary for absolute reminders. */
  due?: ReminderDueAttribute | null;
  service?: ReminderServiceTypeAttribute;
  is_urgent?: UpdateReminderIsUrgentAttribute;
  /** String ID of the user who receives the reminder. Must be a collaborator of the task's project. To find User IDs, use [Get user](#operation/user_info_api_v1_user_get) for your own ID or [Get all collaborators](#operation/get_project_collaborators_api_v1_projects__project_id__collaborators_get) for project members. Passing null or omitting this field will leave it unchanged. */
  notify_uid?: string | null;
};

export type Body28D2B1B0 = {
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
};

export type Body37565102 = {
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
};

export type Body382A1224 = {
  /** Name of the new section. */
  name: string;
  /** ID of the project to add the section to */
  project_id: string;
  /** Order key that places the section in the project. Omit it to add the section at the bottom. */
  order_key?: string | null;
  /** Description of the new section. */
  description?: string | null;
};

export type Body3B3999Fa = {
  /** Reaction emoji. */
  reaction: string;
};

export type Body40158D1F = {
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
};

export type Body506Cc6F6 = {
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
};

export type Body579E1668 = {
  /** Reaction emoji. */
  reaction: string;
};

export type Body5C9543C2 = {
  /** Name of the new label. */
  name: string;
  /** Label color. */
  color?: ApiColorId;
  /** Whether the label is marked as a favorite. */
  is_favorite?: boolean;
  /** Order key that places the label in the list. Omit it to add the label at the bottom. */
  order_key?: string | null;
};

export type Body61D93E0E = {
  /** New content for the comment. If null or an empty string, no update is performed. */
  content: string | null;
};

export type Body6Ec83Bd4 = {
  /** Current shared label name to rename. */
  name: string;
  /** New shared label name to apply to matching tasks. */
  new_name: string;
};

export type Body829067Ab = {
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
};

export type Body88Fd4A9A = {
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
};

export type Body958E83Bd = {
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
};

export type Body9659A42D = {
  /** Curated template slug or saved template ID with a `UT_` prefix. */
  template_id: string;
  /** Locale for curated template content, with the template's English fallback. */
  locale?: string;
};

export type BodyA6Fc41D4 = {
  /** Updated section name. Passing null or omitting this field will leave it unchanged. */
  name?: string | null;
  /** Order key that places the section in the project. Passing null or omitting this field will leave it unchanged. */
  order_key?: string | null;
  /** Updated collapsed state of the section. Passing null or omitting this field will leave it unchanged. */
  is_collapsed?: boolean | null;
  /** Updated section description. Pass null to clear the value. Omit this field to keep it unchanged. */
  description?: string | null;
};

export type BodyC4D12Ac8 = {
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
};

export type BodyCreateProjectFromCsvApiV1ProjectsImportPost = {
  /** Name of the new project. */
  name: string;
  /** Workspace ID for the new project. Omit to create a personal project. */
  workspace_id?: string | null;
  /** The file to upload. */
  file: string;
};

export type BodyDab2A25A = {
  /** Updated label name. Passing null or omitting this field will leave it unchanged. */
  name?: string | null;
  /** Label color. Passing null or omitting this field will leave it unchanged. */
  color?: ApiColorId | null;
  /** Whether the label is marked as a favorite. Passing null or omitting this field will leave it unchanged. */
  is_favorite?: boolean | null;
  /** Order key that places the label in the list. `null` keeps the current key. */
  order_key?: string | null;
};

export type BodyImportProjectCsvApiV1ProjectsProjectIdImportPost = {
  /** The file to upload. */
  file: string;
};

export type BodyUploadFileApiV1UploadsPost = {
  /** Name for the uploaded file. If not provided, will be extracted from Content-Disposition header (multipart) or X-File-Name header (raw binary). */
  file_name?: string | null;
  /** Project ID to apply workspace-specific upload limits when uploading to a workspace project. */
  project_id?: string | null;
  /** The file to upload. Its size is limited by the user's plan, or by the workspace's plan when `project_id` is a workspace project. */
  file: string;
};

export type CalendarColor = "PRIORITY" | "LABEL" | "PROJECT";

export type CalendarLayout = "WEEK" | "MONTH";

export type CalendarSettings = {
  /** Calendar layout: `WEEK` or `MONTH`. */
  layout?: CalendarLayout | null;
  /** Number of consecutive days shown in the week calendar layout. */
  visible_day_count?: 1 | 3 | 7 | null;
  /** Attribute used to color tasks in calendar layouts. Defaults to priority when omitted. */
  color?: CalendarColor | null;
};

/** Usage information for task capture sessions */
export type CaptureUsage = {
  /** Sessions started in the current calendar month. */
  current_count: number;
  /** Sessions included in the user's plan each calendar month. */
  limit: number;
  /** Sessions left before the plan limit is reached. Zero once the limit is met, even though a small buffer of further sessions is allowed. */
  remaining: number;
  /** When the counter resets: midnight UTC on the first of next month. */
  reset_date: string;
};

export type Collaborator = {
  /** The user's ID */
  id: string;
  /** The user's full name */
  name: string;
  /** The user's email address */
  email: string;
};

/** User role in the project. For personal project the role should be always "CREATOR" User role for projects v1 maybe specified as "CREATOR" or "ADMIN", because in the past there was no permissions. */
export type CollaboratorRole = "CREATOR" | "ADMIN" | "READ_WRITE" | "EDIT_ONLY" | "COMPLETE_ONLY";

/** Completion statistics for a single day. */
export type DailyCompletionItem = {
  /** Date for this daily completion data (ISO 8601 format: YYYY-MM-DD) */
  date: string;
  /** Per-project completion breakdown for this day */
  items: (ProjectCompletedItem)[];
  /** Total number of tasks completed across all projects on this day */
  total_completed: number;
};

/** A task property the importer dropped, and the plan that excluded it. */
export type DiscardedField = {
  /** The task property that was dropped. */
  field: DiscardedFieldName;
  /** Which plan excluded the property, and so which one has to change to keep it. */
  reason: DiscardedFieldReason;
};

/** A task property the importer can drop because the plan excludes it. */
export type DiscardedFieldName = "deadline" | "duration";

/** Which plan excluded the field, and so which one has to change to keep it: `workspace_plan_limit` the workspace the target project belongs to, `personal_plan_limit` the importing user's own subscription. */
export type DiscardedFieldReason = "personal_plan_limit" | "workspace_plan_limit";

export type EffectScope = {
  /** Where the effect applies. Always `all` for now. */
  mode?: string;
  [key: string]: unknown;
};

/** A project collaborator, as exposed in sync and REST API responses. */
export type ExposedCollaborator = {
  /** String ID of the collaborator. */
  id: string;
  /** Full name of the collaborator. */
  full_name: string;
  /** Email address of the collaborator. */
  email: string;
  /** Timezone of the collaborator. */
  timezone: string;
  /** Avatar image ID for the collaborator. */
  image_id: string | null;
  /** The collaborator's status, shared across Todoist and Comms. `null` when they have none or it has expired. */
  status?: UserStatus | null;
  /** Whether the collaborator has been deleted. */
  is_deleted?: boolean;
  /** Whether the collaborator is an agent, such as `@todoist`, rather than a person. Only present when `true`. */
  is_agent?: boolean;
};

export type FolderSyncView = {
  /** String ID of the folder. */
  id: string;
  /** Folder name. */
  name: string;
  /** String ID of the workspace that contains the folder. */
  workspace_id: string;
  /** Default position of the folder in the workspace. */
  default_order: number;
  /** Fractional-indexing key for the workspace's shared default-ordering scope (folders and workspace projects together). `null` until assigned (backfill pending). */
  default_order_key: string | null;
  /** User-specific position of the folder. */
  child_order: number;
  /** Whether the folder is deleted. */
  is_deleted: boolean;
};

export type GettingStartedGuideProjectView = {
  /** ID of the guide project. */
  project_id: string;
  /** The onboarding use case the project was created for. */
  onboarding_use_case: string;
  /** Whether the user completed the project. */
  completed: boolean;
  /** Whether the user closed the project. Not included for projects added before projects could be closed: treat them as not closed. */
  closed?: boolean;
};

/** User goals and settings. */
export type GoalsSettings = {
  /** User ID (legacy field, same as user_id) */
  user: string;
  /** User ID */
  user_id: string;
  /** Daily task completion goal set by the user */
  daily_goal: number;
  /** Weekly task completion goal set by the user */
  weekly_goal: number;
  /** List of weekday numbers (0=Sunday, 1=Monday, ..., 6=Saturday) excluded from daily goals */
  ignore_days: (number)[];
  /** Vacation mode status (0=disabled, 1=enabled) */
  vacation_mode: number;
  /** Karma tracking status (0=enabled, 1=disabled) */
  karma_disabled: number;
  /** Current consecutive daily completion streak */
  current_daily_streak: StreakInfo;
  /** Current consecutive weekly completion streak */
  current_weekly_streak: StreakInfo;
  /** Previous daily streak (before the current one) */
  last_daily_streak: StreakInfo;
  /** Previous weekly streak (before the current one) */
  last_weekly_streak: StreakInfo;
  /** Longest daily streak achieved by the user */
  max_daily_streak: StreakInfo;
  /** Longest weekly streak achieved by the user */
  max_weekly_streak: StreakInfo;
};

/** Historical karma data point for graphing. */
export type GraphPoint = {
  /** Date for the karma data point in YYYY-MM-DD format. */
  date: string;
  /** Average karma score for this date. */
  karma_avg: number;
};

export type IdMapping = {
  /** Legacy ID for the object. */
  old_id: V1OrV2IdStr | null;
  /** Curent ID for the object. */
  new_id: V1OrV2IdStr | null;
};

export type IdMappingsMultipleResponse = (IdMapping)[];

/** Calendar-related subset of the defaults persisted for an imported project. */
export type ImportedProjectViewOptionsDefault = {
  /** ID of the project whose defaults were applied. */
  project_id: string;
  /** Default view mode applied to the project. */
  view_mode: ViewMode;
  /** Calendar settings applied to the project, or null when absent. */
  calendar_settings: CalendarSettings | null;
};

export type ItemAttribution = { [key: string]: AttributionEntry | undefined };

/** A representation of an Item Note View, extending the base class NoteSyncView, to be returned to clients in a sync (or sync-like) response. */
export type ItemNoteSyncView = {
  /** String ID of the comment. */
  id: string;
  /** String ID of the user who posted the comment. */
  posted_uid: string | null;
  /** Comment content. */
  content?: string;
  /** File attachment metadata, or `null` when the comment has no attachment. */
  file_attachment: { [key: string]: string | number | (unknown)[] | { [key: string]: unknown } | null | undefined } | null;
  /** String IDs of users notified by the comment. */
  uids_to_notify: (string)[] | null;
  /** Whether the comment is deleted. */
  is_deleted: boolean;
  /** Date and time when the comment was posted, or `null` if unknown. */
  posted_at: string | null;
  /** Reaction emoji mapped to user IDs that reacted. */
  reactions: { [key: string]: (string)[] | undefined } | null;
  /** Who acted for whom, when an app or an agent posted the comment for a person. Its `created` entry describes `posted_uid`, which is the agent on a comment an agent wrote and the person otherwise. A comment its author posted themselves has no entry, so the object is empty for most comments. Ignore keys you don't know. */
  attribution: NoteAttribution;
  /** ID of the task the comment is on. */
  item_id: string | null;
};

/** A class with fields representing an ItemView which will be returned to clients in a sync (or sync-like) response. */
export type ItemSyncView = {
  /** String ID of the user who owns the task. */
  user_id: string;
  /** String ID of the task. */
  id: string;
  /** String ID of the project that contains the task. */
  project_id: string;
  /** String ID of the section that contains the task, or `null` if the task is not in a section. */
  section_id: string | null;
  /** String ID of the parent task, or `null` if this is a top-level task. */
  parent_id: string | null;
  /** String ID of the user who created the task, or `null` if unknown. */
  added_by_uid: string | null;
  /** String ID of the user who assigned the task, or `null` if unassigned. */
  assigned_by_uid: string | null;
  /** String ID of the user responsible for the task, or `null` if unassigned. */
  responsible_uid: string | null;
  /** Names of labels attached to the task. */
  labels: (string)[];
  /** Deadline details for the task, or `null` when the task has no deadline. */
  deadline: { [key: string]: string | null | undefined } | null;
  /** Task duration details, or `null` when the task has no duration. */
  duration: { [key: string]: number | string | undefined } | null;
  /** Whether the task is collapsed in the user's view. */
  is_collapsed: boolean;
  /** Whether the task is completed. */
  checked: boolean;
  /** Whether the task is deleted. */
  is_deleted: boolean;
  /** Date and time when the task was created, or `null` if unknown. */
  added_at: string | null;
  /** Date and time when the task was completed, or `null` if active. */
  completed_at: string | null;
  /** String ID of the user who completed the task, or `null` if active. */
  completed_by_uid: string | null;
  /** Date and time when the task was last updated, or `null` if unknown. */
  updated_at: string | null;
  /** Due date details for the task, or `null` when the task has no due date. */
  due: { [key: string]: unknown } | null;
  /** Task priority from 1 (normal) to 4 (urgent). */
  priority: number;
  /** Position of the task among sibling tasks. */
  child_order: number;
  /** Fractional-indexing order key: tasks sort by comparing keys lexicographically among siblings sharing the same project, section and parent task. May be `null` for tasks not yet migrated. */
  order_key: string | null;
  /** Task content. */
  content: string;
  /** Task description. */
  description: string;
  /** **Deprecated**: only returns 0 and is marked for removal. */
  note_count: number;
  /** Task order for day-based views. */
  day_order: number;
  /** Number of times the task has been marked as completed. Increments on every completion, including recurring occurrences and re-completions of a previously reopened task. Decremented when a recurring completion is undone. */
  completed_count: number;
  /** Number of times the task's due date has been rescheduled by the user. Increments on any due-date change between two set dates (forward or backward); recurring completions and undos are not counted. */
  postponed_count: number;
  /** Who acted for whom, when an app or an agent added, assigned or completed the task for a person. Keyed by `created`, `assigned` and `completed`, which describe `added_by_uid`, `assigned_by_uid` and `completed_by_uid`. An action the user in that field performed themselves has no entry, so the object is empty for most tasks. Ignore keys you don't know. */
  attribution: ItemAttribution;
};

/** Karma update event with reasons and amounts. */
export type KarmaUpdateReasonEntry = {
  /** Timestamp when this karma update occurred (ISO 8601 datetime) */
  time?: string | null;
  /** New total karma score after this update */
  new_karma: number;
  /** Amount of karma gained in this update */
  positive_karma: number;
  /** Amount of karma lost in this update (negative value) */
  negative_karma: number;
  /** List of reason codes for karma gains. Values: 1=Tasks added, 2=Tasks completed, 3=Advanced features, 4=Signup, 5=Beta upgrade, 6=Support activity, 7=Premium upgrade, 8=Getting started, 9=Daily goal reached, 10=Weekly goal reached */
  positive_karma_reasons: (PositiveKarmaReason)[];
  /** List of reason codes for karma losses. Values: 50=Tasks overdue, 51=Tasks postponed, 52=Is inactive */
  negative_karma_reasons: (NegativeKarmaReason)[];
};

export type LabelOrderKeyRestView = {
  /** String ID of the label. */
  id: string;
  /** Label name. */
  name: string;
  /** Label color name. */
  color: string;
  /** Fractional-indexing order key: labels sort by comparing keys lexicographically. May be `null` for accounts not yet migrated; those labels are listed last. */
  order_key: string | null;
  /** Whether the label is marked as a favorite. */
  is_favorite: boolean;
};

/** Reasons why karma can decrease. */
export type NegativeKarmaReason = 50 | 51 | 52;

export type NoteAttribution = { [key: string]: AttributionEntry | undefined };

/** The base class for NoteSyncViews, to be extended for Items and Projects.  This class should generally not be instantiated directly, as it serves as a common structure for Items and Projects. */
export type NoteSyncView = {
  /** String ID of the comment. */
  id: string;
  /** String ID of the user who posted the comment. */
  posted_uid: string | null;
  /** Comment content. */
  content?: string;
  /** File attachment metadata, or `null` when the comment has no attachment. */
  file_attachment: { [key: string]: string | number | (unknown)[] | { [key: string]: unknown } | null | undefined } | null;
  /** String IDs of users notified by the comment. */
  uids_to_notify: (string)[] | null;
  /** Whether the comment is deleted. */
  is_deleted: boolean;
  /** Date and time when the comment was posted, or `null` if unknown. */
  posted_at: string | null;
  /** Reaction emoji mapped to user IDs that reacted. */
  reactions: { [key: string]: (string)[] | undefined } | null;
  /** Who acted for whom, when an app or an agent posted the comment for a person. Its `created` entry describes `posted_uid`, which is the agent on a comment an agent wrote and the person otherwise. A comment its author posted themselves has no entry, so the object is empty for most comments. Ignore keys you don't know. */
  attribution: NoteAttribution;
};

/** A class with fields representing a NotificationView which will be returned to clients in a sync (or sync-like) response. */
export type NotificationSyncView = {
  /** String ID of the reminder. */
  id: string;
  /** String ID of the task that owns the reminder. */
  item_id: string;
  /** String ID of the user who receives the reminder. */
  notify_uid: string;
  /** Whether the reminder is deleted. */
  is_deleted: boolean;
  /** Whether the reminder should be delivered urgently. */
  is_urgent: boolean;
  /** Reminder type. */
  type: "absolute" | "relative";
  /** Minutes before the task due time for relative reminders. */
  minute_offset: number | null;
  /** Datetime when the reminder fires, or `null` if unset. */
  due: { [key: string]: unknown } | null;
};

export type PaginatedListActivityEvents = {
  /** Objects in the current page of results. */
  results: (ActivityEvents)[];
  /** Cursor for the next page of results, or `null` when there are no more results. */
  next_cursor: string | null;
};

export type PaginatedListAnyProjectOrderKeyViewResponse = {
  /** Objects in the current page of results. */
  results: (AnyProjectOrderKeyViewResponse)[];
  /** Cursor for the next page of results, or `null` when there are no more results. */
  next_cursor: string | null;
};

export type PaginatedListCollaborator = {
  /** Objects in the current page of results. */
  results: (Collaborator)[];
  /** Cursor for the next page of results, or `null` when there are no more results. */
  next_cursor: string | null;
};

export type PaginatedListItemSyncView = {
  /** Objects in the current page of results. */
  results: (ItemSyncView)[];
  /** Cursor for the next page of results, or `null` when there are no more results. */
  next_cursor: string | null;
};

export type PaginatedListLabelOrderKeyRestView = {
  /** Objects in the current page of results. */
  results: (LabelOrderKeyRestView)[];
  /** Cursor for the next page of results, or `null` when there are no more results. */
  next_cursor: string | null;
};

export type PaginatedListNoteSyncView = {
  /** Objects in the current page of results. */
  results: (NoteSyncView)[];
  /** Cursor for the next page of results, or `null` when there are no more results. */
  next_cursor: string | null;
};

export type PaginatedListNotificationSyncView = {
  /** Objects in the current page of results. */
  results: (NotificationSyncView)[];
  /** Cursor for the next page of results, or `null` when there are no more results. */
  next_cursor: string | null;
};

export type PaginatedListSectionOrderKeyView = {
  /** Objects in the current page of results. */
  results: (SectionOrderKeyView)[];
  /** Cursor for the next page of results, or `null` when there are no more results. */
  next_cursor: string | null;
};

export type PaginatedListSharedLabelName = {
  /** Objects in the current page of results. */
  results: (SharedLabelName)[];
  /** Cursor for the next page of results, or `null` when there are no more results. */
  next_cursor: string | null;
};

export type PauseActivityEffect = {
  /** May be omitted, which means `all`. */
  scope?: EffectScope;
  [key: string]: unknown;
};

export type PauseNotificationsEffect = {
  /** May be omitted, which means `all`. */
  scope?: EffectScope;
  [key: string]: unknown;
};

/** A personal project as REST returns it from API v1.15, ordered by keys only. */
export type PersonalProjectOrderKeyView = {
  /** String ID of the project. */
  id: string;
  /** Whether the current user can assign tasks in the project. */
  can_assign_tasks: boolean;
  /** Whether the current user can comment in the project. */
  can_comment: boolean;
  /** Fractional-indexing order key among sibling projects, or `null` until assigned (backfill in progress). Always `null` for workspace projects, which are ordered via folders instead. */
  order_key: string | null;
  /** Whether the project is collapsed in the user's view. */
  is_collapsed: boolean;
  /** Project color name. */
  color: string;
  /** Project icon name, or `null` for the default icon. More icons will be added over time, so clients should fall back to the default icon for names they don't recognize. */
  icon?: string | null;
  /** String ID of the user who created the project. */
  creator_uid: string | null;
  /** Date and time when the project was created, or `null` if unknown. */
  created_at: string | null;
  /** Whether the project is archived. */
  is_archived: boolean;
  /** Whether the project is deleted. */
  is_deleted: boolean;
  /** Whether the project is marked as a favorite. */
  is_favorite: boolean;
  /** Whether the project is frozen and cannot be modified. */
  is_frozen: boolean;
  /** Project name. */
  name: string;
  /** Whether the project is shared with other users. */
  is_shared: boolean;
  /** Date and time when the project was last updated, or `null` if unknown. */
  updated_at: string | null;
  /** Project view style. */
  view_style: string;
  /** Fractional-indexing key for the workspace's shared default-ordering scope (folders and workspace projects together). `null` for personal projects, and for workspace projects not yet assigned one (backfill pending). */
  default_order_key: string | null;
  /** Project description. */
  description: string;
  /** Public access key for the project, or an empty string when public access is disabled. */
  public_key: string;
  /** Project access configuration. */
  access: ProjectAccessView | null;
  /** Current user's role in the project. */
  role: string | null;
  /** String ID of the parent project, or `null` for root projects. */
  parent_id: string | null;
  /** Whether this project is the user's Inbox project. */
  inbox_project: boolean;
};

/** A representation of a Personal Project Sync View, extending the base ProjectSync View, to be returned to clients in a sync (or sync-like) response. */
export type PersonalProjectSyncView = {
  /** String ID of the project. */
  id: string;
  /** Whether the current user can assign tasks in the project. */
  can_assign_tasks: boolean;
  /** Whether the current user can comment in the project. */
  can_comment: boolean;
  /** Position of the project among sibling projects. */
  child_order: number;
  /** Fractional-indexing order key among sibling projects, or `null` until assigned (backfill in progress). Always `null` for workspace projects, which are ordered via folders instead. */
  order_key: string | null;
  /** Whether the project is collapsed in the user's view. */
  is_collapsed: boolean;
  /** Project color name. */
  color: string;
  /** Project icon name, or `null` for the default icon. More icons will be added over time, so clients should fall back to the default icon for names they don't recognize. */
  icon?: string | null;
  /** String ID of the user who created the project. */
  creator_uid: string | null;
  /** Date and time when the project was created, or `null` if unknown. */
  created_at: string | null;
  /** Whether the project is archived. */
  is_archived: boolean;
  /** Whether the project is deleted. */
  is_deleted: boolean;
  /** Whether the project is marked as a favorite. */
  is_favorite: boolean;
  /** Whether the project is frozen and cannot be modified. */
  is_frozen: boolean;
  /** Project name. */
  name: string;
  /** Whether the project is shared with other users. */
  is_shared: boolean;
  /** Date and time when the project was last updated, or `null` if unknown. */
  updated_at: string | null;
  /** Project view style. */
  view_style: string;
  /** Default order of the project in team views. */
  default_order: number;
  /** Fractional-indexing key for the workspace's shared default-ordering scope (folders and workspace projects together). `null` for personal projects, and for workspace projects not yet assigned one (backfill pending). */
  default_order_key: string | null;
  /** Project description. */
  description: string;
  /** Public access key for the project, or an empty string when public access is disabled. */
  public_key: string;
  /** Project access configuration. */
  access: ProjectAccessView | null;
  /** Current user's role in the project. */
  role: string | null;
  /** String ID of the parent project, or `null` for root projects. */
  parent_id: string | null;
  /** Whether this project is the user's Inbox project. */
  inbox_project: boolean;
};

/** Reasons why karma can increase. */
export type PositiveKarmaReason = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

/** Comprehensive productivity statistics response.  Includes completion counts, karma information, goals, and streaks. */
export type ProductivityStatsResponse = {
  /** Daily completion statistics for the last 7 days, ordered chronologically */
  days_items: (DailyCompletionItem)[];
  /** Weekly completion statistics for the last 4 weeks, ordered chronologically. Only available for Pro and Business plan users */
  week_items: (WeeklyCompletionItem)[];
  /** Mapping of project IDs to their color names (e.g., {'2aB3cD4eF5gH6iJ7': 'blue', '8kL9mN0oP1qR2sT3': 'red'}) */
  project_colors: { [key: string]: string | undefined };
  /** Total number of tasks completed by the user (all time) */
  completed_count: number;
  /** Current karma score */
  karma: number;
  /** Karma trend indicator ('up' or 'down') */
  karma_trend: string;
  /** Historical karma data points for graphing, each containing date and karma_avg */
  karma_graph_data: (GraphPoint)[];
  /** Net karma change from the most recent update (positive_karma + negative_karma) */
  karma_last_update: number;
  /** Recent karma update events with reasons and amounts */
  karma_update_reasons: (KarmaUpdateReasonEntry)[];
  /** User goals, streaks, and productivity settings */
  goals: GoalsSettings;
};

/** Contains the details on who can view a project. */
export type ProjectAccessView = {
  /** Project visibility level. */
  visibility: ProjectVisibility;
  /** Configuration for the selected visibility level. */
  configuration: RestrictedProjectConfiguration | TeamProjectConfiguration | PublicProjectConfiguration;
};

/** Completion statistics for a specific project. */
export type ProjectCompletedItem = {
  /** Project ID (v1 or v2 format depending on API version) */
  id: string;
  /** Number of tasks completed in this project during the time period */
  completed: number;
};

export type ProjectImportCreateResponse = {
  /** ID of the project created from the template. */
  project_id: string;
  /** Always `ok` on success. */
  status: string;
};

export type ProjectImportCreateResponseWithObjects = {
  /** View options defaults applied to the imported project. */
  project_view_options_defaults: (ImportedProjectViewOptionsDefault)[];
  /** Always `ok` on success. */
  status: string;
  /** ID of the project created from the template. */
  project_id: string;
  /** Type of template that was imported. */
  template_type: string;
  /** Projects created by the import. */
  projects: (PersonalProjectSyncView | WorkspaceProjectSyncView)[];
  /** Sections created by the import. */
  sections: (SectionSyncView)[];
  /** Tasks created by the import. */
  tasks: (ItemSyncView)[];
  /** Task comments created by the import. */
  comments: (ItemNoteSyncView)[];
  /** Project comments created by the import. */
  project_notes: (ProjectNoteSyncView)[];
  /** Reminders created by the import. */
  reminders: (NotificationSyncView)[];
  /** Task properties the importer dropped from one or more imported tasks because the plan in force does not include them. Empty when nothing was dropped. `reason` says which plan has to change: `workspace_plan_limit` for the workspace the project belongs to, `personal_plan_limit` for the importing user's own subscription. */
  discarded_fields: (DiscardedField)[];
};

export type ProjectImportResponse = {
  /** View options defaults applied to the imported project. */
  project_view_options_defaults: (ImportedProjectViewOptionsDefault)[];
  /** Always `ok` on success. */
  status: string;
  /** Type of template that was imported. */
  template_type: string;
  /** Projects created or updated by the import. */
  projects: (PersonalProjectSyncView | WorkspaceProjectSyncView)[];
  /** Sections created by the import. */
  sections: (SectionSyncView)[];
  /** Tasks created by the import. */
  tasks: (ItemSyncView)[];
  /** Task comments created by the import. */
  comments: (ItemNoteSyncView)[];
  /** Project comments created by the import. */
  project_notes: (ProjectNoteSyncView)[];
  /** Reminders created by the import. */
  reminders: (NotificationSyncView)[];
  /** Task properties the importer dropped from one or more imported tasks because the plan in force does not include them. Empty when nothing was dropped. `reason` says which plan has to change: `workspace_plan_limit` for the workspace the project belongs to, `personal_plan_limit` for the importing user's own subscription. */
  discarded_fields: (DiscardedField)[];
};

/** A representation of a Project Note View, extending the base class NoteSyncView, to be returned to clients in a sync (or sync-like) response. */
export type ProjectNoteSyncView = {
  /** String ID of the comment. */
  id: string;
  /** String ID of the user who posted the comment. */
  posted_uid: string | null;
  /** Comment content. */
  content?: string;
  /** File attachment metadata, or `null` when the comment has no attachment. */
  file_attachment: { [key: string]: string | number | (unknown)[] | { [key: string]: unknown } | null | undefined } | null;
  /** String IDs of users notified by the comment. */
  uids_to_notify: (string)[] | null;
  /** Whether the comment is deleted. */
  is_deleted: boolean;
  /** Date and time when the comment was posted, or `null` if unknown. */
  posted_at: string | null;
  /** Reaction emoji mapped to user IDs that reacted. */
  reactions: { [key: string]: (string)[] | undefined } | null;
  /** Who acted for whom, when an app or an agent posted the comment for a person. Its `created` entry describes `posted_uid`, which is the agent on a comment an agent wrote and the person otherwise. A comment its author posted themselves has no entry, so the object is empty for most comments. Ignore keys you don't know. */
  attribution: NoteAttribution;
  /** String ID of the project the comment belongs to. */
  project_id: string | null;
};

/** Project status.  At the moment, this is for workspace projects only. */
export type ProjectStatus = "PLANNED" | "IN_PROGRESS" | "PAUSED" | "COMPLETED" | "CANCELED";

export type ProjectViewStyleV1 = "list" | "board" | "calendar" | "table";

/** Indicates who can see a project */
export type ProjectVisibility = "restricted" | "team" | "public";

/** Configuration specific to public projects. */
export type PublicProjectConfiguration = {
  /** Whether collaborator details are hidden on the public project. */
  hide_collaborator_details: boolean;
  /** Whether public project duplication is disabled. */
  disable_duplication: boolean;
};

/** The created task, plus what else Quick Add created from the request. Only used for the docs. */
export type QuickAddResponse = {
  /** String ID of the user who owns the task. */
  user_id: string;
  /** String ID of the task. */
  id: string;
  /** String ID of the project that contains the task. */
  project_id: string;
  /** String ID of the section that contains the task, or `null` if the task is not in a section. */
  section_id: string | null;
  /** String ID of the parent task, or `null` if this is a top-level task. */
  parent_id: string | null;
  /** String ID of the user who created the task, or `null` if unknown. */
  added_by_uid: string | null;
  /** String ID of the user who assigned the task, or `null` if unassigned. */
  assigned_by_uid: string | null;
  /** String ID of the user responsible for the task, or `null` if unassigned. */
  responsible_uid: string | null;
  /** Names of labels attached to the task. */
  labels: (string)[];
  /** Deadline details for the task, or `null` when the task has no deadline. */
  deadline: { [key: string]: string | null | undefined } | null;
  /** Task duration details, or `null` when the task has no duration. */
  duration: { [key: string]: number | string | undefined } | null;
  /** Whether the task is collapsed in the user's view. */
  is_collapsed: boolean;
  /** Whether the task is completed. */
  checked: boolean;
  /** Whether the task is deleted. */
  is_deleted: boolean;
  /** Date and time when the task was created, or `null` if unknown. */
  added_at: string | null;
  /** Date and time when the task was completed, or `null` if active. */
  completed_at: string | null;
  /** String ID of the user who completed the task, or `null` if active. */
  completed_by_uid: string | null;
  /** Date and time when the task was last updated, or `null` if unknown. */
  updated_at: string | null;
  /** Due date details for the task, or `null` when the task has no due date. */
  due: { [key: string]: unknown } | null;
  /** Task priority from 1 (normal) to 4 (urgent). */
  priority: number;
  /** Position of the task among sibling tasks. */
  child_order: number;
  /** Fractional-indexing order key: tasks sort by comparing keys lexicographically among siblings sharing the same project, section and parent task. May be `null` for tasks not yet migrated. */
  order_key: string | null;
  /** Task content. */
  content: string;
  /** Task description. */
  description: string;
  /** **Deprecated**: only returns 0 and is marked for removal. */
  note_count: number;
  /** Task order for day-based views. */
  day_order: number;
  /** Number of times the task has been marked as completed. Increments on every completion, including recurring occurrences and re-completions of a previously reopened task. Decremented when a recurring completion is undone. */
  completed_count: number;
  /** Number of times the task's due date has been rescheduled by the user. Increments on any due-date change between two set dates (forward or backward); recurring completions and undos are not counted. */
  postponed_count: number;
  /** Who acted for whom, when an app or an agent added, assigned or completed the task for a person. Keyed by `created`, `assigned` and `completed`, which describe `added_by_uid`, `assigned_by_uid` and `completed_by_uid`. An action the user in that field performed themselves has no entry, so the object is empty for most tasks. Ignore keys you don't know. */
  attribution: ItemAttribution;
  /** Comment created from `note`. Only present when one was created. */
  note?: ItemNoteSyncView | null;
  /** Reminder created from `reminder`, the text or `auto_reminder`. Only present when one was created. */
  reminder?: NotificationSyncView | null;
  /** How the text was parsed. Only present when `meta` is `true`. */
  meta?: { [key: string]: unknown } | null;
};

/** Due date input for absolute reminders. */
export type ReminderDueAttribute = {
  /** Absolute reminder date in ISO 8601 format. */
  date?: string | null;
  /** Natural-language reminder date. */
  string?: string | null;
  /** Language used to parse the natural-language date. */
  lang?: string | null;
  /** Timezone for the reminder date. */
  timezone?: string | null;
  /** Whether the reminder date is recurring. */
  is_recurring?: boolean | null;
};

/** Whether the reminder is an urgent reminder. Urgent reminders trigger an alarm notification on the user's designated urgent reminder device. */
export type ReminderIsUrgentAttribute = boolean;

export type ReminderServiceType = "email" | "push";

/** Notification service type: 'email', 'push'. */
export type ReminderServiceTypeAttribute = ReminderServiceType;

/** String ID of the task */
export type ReminderTaskIdAttribute = string;

/** Configuration specific to restricted projects. */
export type RestrictedProjectConfiguration = { [key: string]: unknown };

export type RoleToActionMappingView = {
  /** Project collaborator roles and their allowed actions. */
  project_collaborator_actions: (RoleView)[];
  /** Workspace collaborator roles and their allowed actions. */
  workspace_collaborator_actions: (RoleView)[];
};

export type RoleView = {
  /** Role that grants the listed actions. */
  name: CollaboratorRole | WorkspaceRole;
  /** Actions granted to this role. */
  actions: (ActionView)[];
};

export type SectionCompletedInfoSyncView = {
  /** Number of completed tasks in the object. */
  completed_items: number;
  /** String ID of the section. */
  section_id: string;
};

/** A section as returned from API v1.14, ordered by `order_key` only. */
export type SectionOrderKeyView = {
  /** String ID of the section. */
  id: string;
  /** String ID of the user who owns the section. */
  user_id: string;
  /** String ID of the project that contains the section. */
  project_id: string;
  /** Date and time when the section was created. */
  added_at: string;
  /** Date and time when the section was last updated, or `null` if unknown. */
  updated_at: string | null;
  /** Date and time when the section was archived, or `null` if it is active. */
  archived_at: string | null;
  /** Section name. */
  name: string;
  /** Section description, or `null` if it has none. */
  description: string | null;
  /** Fractional-indexing order key: sections sort by comparing keys lexicographically within a project. May be `null` for projects not yet migrated. */
  order_key: string | null;
  /** Whether the section is collapsed in the user's view. */
  is_collapsed: boolean;
  /** Whether the section is archived. */
  is_archived: boolean;
  /** Whether the section is deleted. */
  is_deleted: boolean;
};

/** A class with fields representing a SectionView which will be returned to clients in a sync (or sync-like) response. */
export type SectionSyncView = {
  /** String ID of the section. */
  id: string;
  /** String ID of the user who owns the section. */
  user_id: string;
  /** String ID of the project that contains the section. */
  project_id: string;
  /** Date and time when the section was created. */
  added_at: string;
  /** Date and time when the section was last updated, or `null` if unknown. */
  updated_at: string | null;
  /** Date and time when the section was archived, or `null` if it is active. */
  archived_at: string | null;
  /** Section name. */
  name: string;
  /** Section description, or `null` if it has none. */
  description: string | null;
  /** Position of the section in the project. */
  section_order: number;
  /** Fractional-indexing order key: sections sort by comparing keys lexicographically within a project. May be `null` for projects not yet migrated. */
  order_key: string | null;
  /** Whether the section is collapsed in the user's view. */
  is_collapsed: boolean;
  /** Whether the section is archived. */
  is_archived: boolean;
  /** Whether the section is deleted. */
  is_deleted: boolean;
};

/** `SectionsArchiveResponse` as returned from API v1.14. */
export type SectionsOrderKeyArchiveResponse = {
  /** Archived sections in the current page. */
  sections?: (SectionOrderKeyView)[];
  /** Completed-task counts for the returned sections, matched by `section_id`. Sections with no completed tasks have no entry. */
  completed_info?: (SectionCompletedInfoSyncView)[];
  /** Total number of archived sections in the project. */
  total?: number;
  /** Whether more results are available. */
  has_more?: boolean;
  /** Cursor for the next page of results. Omitted when there is no next page. */
  next_cursor?: string;
};

/** Name of a shared label. */
export type SharedLabelName = string;

/** Streak information (count and dates). */
export type StreakInfo = {
  /** Number of consecutive days/weeks in the streak */
  count: number;
  /** Start date of the streak (ISO 8601 format: YYYY-MM-DD), or null if no streak */
  start?: string | null;
  /** End date of the streak (ISO 8601 format: YYYY-MM-DD), or null if no streak */
  end?: string | null;
};

export type TasksCompletedDateResponse = {
  /** Completed tasks in the current page. */
  items?: (ItemSyncView)[];
  /** Cursor for the next page of completed tasks, when more results are available. Omitted when there is no next page. */
  next_cursor?: string;
};

/** Configuration specific to team projects. */
export type TeamProjectConfiguration = { [key: string]: unknown };

export type ThemeAppearance = "light" | "dark" | "system";

export type TimezoneInfoView = {
  /** The user's timezone name, or a fixed offset such as `GMT +10:00`. */
  timezone: string;
  /** The current offset from GMT, as `±HH:MM`. */
  gmt_string: string;
  /** The hours part of the offset. */
  hours: number;
  /** The minutes part of the offset. */
  minutes: number;
  /** 1 if daylight saving time is in effect, 0 otherwise. */
  is_dst: 0 | 1;
};

/** Whether the reminder is an urgent reminder. Urgent reminders trigger an alarm notification on the user's designated urgent reminder device. Omit this field to keep it unchanged. */
export type UpdateReminderIsUrgentAttribute = boolean;

export type UploadResult = {
  /** URL of the uploaded file. */
  file_url: string;
  /** Name of the uploaded file. */
  file_name: string;
  /** Size of the uploaded file in bytes. */
  file_size: number;
  /** MIME type of the uploaded file. */
  file_type: string;
  /** Detected resource type of the upload. */
  resource_type: string;
  /** Image URL for image uploads, or `null` for non-image files. */
  image?: string | null;
  /** Image width in pixels, or `null` for non-image files. */
  image_width?: number | null;
  /** Image height in pixels, or `null` for non-image files. */
  image_height?: number | null;
  /** Upload processing state. */
  upload_state?: "pending" | "completed";
};

export type UrgentReminderDeviceView = {
  /** Registered device platform. */
  device_platform: "ios" | "android";
  /** Registered device ID. */
  device_id: string;
  /** Registered device token. */
  device_token: string;
  /** Registered device name when available. */
  device_name?: string | null;
};

/** A complete stored status. Unknown stored fields survive partial updates. */
export type UserStatus = {
  /** The status text. Surrounding whitespace is trimmed. `null` when the status has only an emoji. */
  message?: string | null;
  /** An optional single emoji. */
  emoji?: string | null;
  /** When the status and its effects expire, in UTC. `null` or omitted means it stays until cleared. */
  active_until?: string | null;
  effects?: UserStatusEffects;
  [key: string]: unknown;
};

/** The optional behaviors a status enables. Empty for an informational status. Each effect is independent: a status may carry either, both, or neither. */
export type UserStatusEffects = {
  /** Pauses the user's notifications, in products that support it, while the status is active. */
  pause_notifications?: PauseNotificationsEffect | null;
  /** Pauses the user's productivity metrics (Karma and streaks) in Todoist while the status is active, as Vacation Mode does. */
  pause_activity?: PauseActivityEffect | null;
  [key: string]: unknown;
};

/** A model for the user objects returned by the sync/REST API. */
export type UserSyncView = {
  /** User ID */
  id: string;
  /** User's email address */
  email: string;
  /** The user's real name formatted as Firstname Lastname */
  full_name: string;
  /** Whether the user has a password set on the account. It will be false if they have only authenticated without a password (e.g. using Google, Facebook, etc.) */
  has_password: boolean;
  /** User's email verification status. unverified (just signed up), verified (verified email or social login), blocked (failed to verify in 7 days), legacy (signed up before August 2022) */
  verification_status: "unverified" | "verified" | "blocked" | "legacy";
  /** Whether multi-factor authentication is enabled */
  mfa_enabled: boolean;
  /** The user's token that should be used to call the other API methods. Only included when the user requests their own data with a session, their personal token, or their email and password. */
  token?: string;
  /** Whether the user has a Todoist Pro subscription (a true or false value) */
  is_premium: boolean;
  /** Outlines why a user is premium, possible values are: not_premium, current_personal_plan, legacy_personal_plan or teams_business_member */
  premium_status?: "not_premium" | "current_personal_plan" | "legacy_personal_plan" | "teams_business_member" | null;
  /** The date when the user's Todoist Pro subscription ends (null if not a Todoist Pro user). This should be used for informational purposes only as this does not include the grace period upon expiration */
  premium_until?: string | null;
  /** Date when free trial expires (ISO 8601 format) */
  free_trial_expires_at?: string | null;
  /** Whether the user has ever started a free trial */
  has_started_a_trial: boolean;
  /** Date when user joined Todoist (ISO 8601 format) */
  joined_at?: string | null;
  /** Whether the user is deleted */
  is_deleted?: boolean;
  /** Date when user was deleted (ISO 8601 format) */
  deleted_at?: string | null;
  /** The ID of the user's business account */
  business_account_id?: string | null;
  /** Whether to use the DD-MM-YYYY date format (if set to 0), or the MM-DD-YYYY format (if set to 1) */
  date_format: 0 | 1;
  /** Whether to use a 24h format such as 13:00 (if set to 0) when displaying time, or a 12h format such as 1:00pm (if set to 1) */
  time_format?: 0 | 1 | null;
  /** Whether to show projects in an oldest dates first order (if set to 0), or a oldest dates last order (if set to 1) */
  sort_order: 0 | 1;
  /** The currently selected Todoist theme (a number between 0 and 13, or 16) */
  theme_id: string;
  /** Whether Todoist uses a light theme, a dark theme, or follows the system appearance */
  theme_appearance: ThemeAppearance;
  /** The first day of the week (between 1 and 7, where 1 is Monday and 7 is Sunday) */
  start_day: number;
  /** The day used when a user chooses to schedule a task for the 'Weekend' (between 1 and 7, where 1 is Monday and 7 is Sunday) */
  weekend_start_day: number;
  /** The day of the next week, that tasks will be postponed to (between 1 and 7, where 1 is Monday and 7 is Sunday) */
  next_week: number;
  /** The default time in minutes for the automatic reminders set, whenever a due date has been specified for a task */
  auto_reminder: number;
  /** The device that should ring urgent reminders. Contains device_id, device_token, device_platform (ios or android), and optionally device_name. */
  urgent_reminder_device?: UrgentReminderDeviceView | null;
  /** The user's status, shared across Todoist and Comms. `null` when the user has none or it has expired. Set or clear it with `user_update`. */
  status?: UserStatus | null;
  /** The user's default view on Todoist. The start page can be one of the following: inbox, teaminbox, today, next7days, upcoming, assigned_to_me, project?id=1234 to open a project, label?name=abc to open a label, filter?id=1234 to open a filter, or workspace_filter?id=1234 to open a workspace filter */
  start_page: string;
  /** The ID of the user's Inbox project */
  inbox_project_id?: string | null;
  /** The user's language */
  lang: "cs" | "da" | "de" | "en" | "es" | "fi" | "fr" | "it" | "ja" | "ko" | "nb" | "nl" | "pl" | "pt_BR" | "ru" | "sv" | "tr" | "zh_CN" | "zh_TW";
  /** The user's timezone and its current offset from GMT */
  tz_info: TimezoneInfoView;
  /** The user's karma score */
  karma: number;
  /** The user's karma trend. Can be 'up', 'down', or '-' (no change) */
  karma_trend?: "up" | "down" | "-" | null;
  /** The daily goal number of completed tasks for karma */
  daily_goal: number;
  /** The target number of tasks to complete per week */
  weekly_goal: number;
  /** Array of integers representing user's days off (between 1 and 7, where 1 is Monday and 7 is Sunday) */
  days_off: (number)[];
  /** Whether celebration animations are enabled */
  is_celebrations_enabled: boolean;
  /** Total number of tasks completed by user. Not included in the sync `user` resource: read it from the `stats` resource instead. */
  completed_count?: number;
  /** Number of tasks completed today by the user. Not included in the sync `user` resource: read it from the `stats` resource instead. */
  completed_today?: number;
  /** Maximum number of collaborators allowed in shared projects */
  share_limit: number;
  /** Feature flags and settings for the user */
  features: { [key: string]: unknown };
  /** Feature identifier for feature flag evaluations */
  feature_identifier: string;
  /** Information about workspaces the user can join */
  joinable_workspace: { [key: string]: unknown } | null;
  /** Whether the user has completed onboarding */
  onboarding_completed: boolean;
  /** Whether the user has initiated onboarding */
  onboarding_initiated: boolean;
  /** Whether the user has started onboarding */
  onboarding_started: boolean;
  /** User's self-reported skill level during onboarding */
  onboarding_level?: "beginner" | "intermediate" | "pro" | null;
  /** User's onboarding persona selection */
  onboarding_persona?: "analog" | "tasks" | "calendar" | "organic" | null;
  /** User's role selection during onboarding */
  onboarding_role?: "leader" | "founder" | "ic" | null;
  /** Whether user selected team mode during onboarding */
  onboarding_team_mode?: boolean | null;
  /** Use cases the user selected during onboarding */
  onboarding_use_cases?: ("personal" | "work" | "education" | "teamwork" | "solo" | "teamcreator" | "simple" | "teamjoiner")[] | null;
  /** Projects of the getting started guide */
  getting_started_guide_projects?: (GettingStartedGuideProjectView)[] | null;
  /** True once the user has created at least 1 task with a due date that includes a time component (excluding auto-seeded getting-started-guide tasks). */
  onboarded_dated_tasks_created?: boolean | null;
  /** True once the user has completed at least 3 tasks. */
  onboarded_tasks_completed?: boolean | null;
  /** True once the user has synced from iOS or Android. */
  onboarded_mobile_accessed?: boolean | null;
  /** True once the user has synced from Web, macOS, or Windows. */
  onboarded_desktop_accessed?: boolean | null;
  /** True once the user skips Get Todoist on your computer. */
  onboarded_desktop_skipped?: boolean | null;
  /** True once the user completes the onboarding card: both task criteria are met, the user has accessed mobile, and has either accessed desktop or skipped the desktop step. */
  is_onboarded?: boolean | null;
  /** True once the team creator adds a project to the card's team or moves one in (excluding Getting Started Guide projects). */
  team_onboarded_project_created?: boolean | null;
  /** True once the team creator invites someone to the card's team or copies its invite link. */
  team_onboarded_teammate_invited?: boolean | null;
  /** True once the team creator saves a template in the card's team or moves a personal template into it, and uses web or a desktop app after creating the team, in either order. */
  team_onboarded_template_created?: boolean | null;
  /** True once the team creator opens the Teams Toolkit. */
  team_onboarded_toolkit_accessed?: boolean | null;
  /** For first-party clients usage only. This attribute may be removed or changed without notice, so we strongly advise not to rely on it. The team creator's variant in the Teams onboarded card test. Set when the user creates their first team, and never changes. null for users outside the test. */
  team_onboarded_variant?: string | null;
  /** The ID of the team the Teams onboarded card is about: the one whose creation started the card. Steps count only in this team. Never changes once set. null for users without the card. */
  team_onboarded_workspace_id?: string | null;
  /** True once the team creator has done every step of the Teams onboarded card that their variant needs. Stays true once set. null for users outside the test. */
  is_team_onboarded?: boolean | null;
  /** Whether the user is considered activated (completed key onboarding actions) */
  activated_user: boolean;
  /** Whether the user has reached a magic number milestone */
  has_magic_number: boolean;
  /** For first-party clients usage only. This attribute may be removed or changed without notice, so we strongly advise not to rely on it. The user's answer to the Help Center's Support Assistant consent gate, or `null` if they haven't answered. */
  has_accepted_support_assistant_terms?: boolean | null;
  /** For first-party clients usage only. This attribute may be removed or changed without notice, so we strongly advise not to rely on it. The user's task capture session usage this month. */
  capture_sessions_usage: CaptureUsage;
  /** The ID of the user's avatar */
  image_id?: string | null;
  /** The link to a 195x195 pixels image of the user's avatar. Not included when the user has no avatar. */
  avatar_big?: string;
  /** The link to a 60x60 pixels image of the user's avatar. Not included when the user has no avatar. */
  avatar_medium?: string;
  /** The link to a 640x640 pixels image of the user's avatar. Not included when the user has no avatar. */
  avatar_s640?: string;
  /** The link to a 35x35 pixels image of the user's avatar. Not included when the user has no avatar. */
  avatar_small?: string;
  /** WebSocket URL for real-time updates */
  websocket_url: string;
};

export type V1OrV2IdStr = string;

export type ViewMode = "LIST" | "BOARD" | "CALENDAR" | "TABLE";

/** Completion statistics for a week. */
export type WeeklyCompletionItem = {
  /** Start date of the week (Monday, ISO 8601 format: YYYY-MM-DD) */
  from: string;
  /** End date of the week (Sunday, ISO 8601 format: YYYY-MM-DD) */
  to: string;
  /** Per-project completion breakdown for this week */
  items: (ProjectCompletedItem)[];
  /** Total number of tasks completed across all projects during this week */
  total_completed: number;
};

/** A workspace project as REST returns it from API v1.15, ordered by keys only. */
export type WorkspaceProjectOrderKeyView = {
  /** String ID of the project. */
  id: string;
  /** Whether the current user can assign tasks in the project. */
  can_assign_tasks: boolean;
  /** Whether the current user can comment in the project. */
  can_comment: boolean;
  /** Fractional-indexing order key among sibling projects, or `null` until assigned (backfill in progress). Always `null` for workspace projects, which are ordered via folders instead. */
  order_key: string | null;
  /** Whether the project is collapsed in the user's view. */
  is_collapsed: boolean;
  /** Project color name. */
  color: string;
  /** Project icon name, or `null` for the default icon. More icons will be added over time, so clients should fall back to the default icon for names they don't recognize. */
  icon?: string | null;
  /** String ID of the user who created the project. */
  creator_uid: string | null;
  /** Date and time when the project was created, or `null` if unknown. */
  created_at: string | null;
  /** Whether the project is archived. */
  is_archived: boolean;
  /** Whether the project is deleted. */
  is_deleted: boolean;
  /** Whether the project is marked as a favorite. */
  is_favorite: boolean;
  /** Whether the project is frozen and cannot be modified. */
  is_frozen: boolean;
  /** Project name. */
  name: string;
  /** Whether the project is shared with other users. */
  is_shared: boolean;
  /** Date and time when the project was last updated, or `null` if unknown. */
  updated_at: string | null;
  /** Project view style. */
  view_style: string;
  /** Fractional-indexing key for the workspace's shared default-ordering scope (folders and workspace projects together). `null` for personal projects, and for workspace projects not yet assigned one (backfill pending). */
  default_order_key: string | null;
  /** Project description. */
  description: string;
  /** Public access key for the project, or an empty string when public access is disabled. */
  public_key: string;
  /** Project access configuration. */
  access: ProjectAccessView | null;
  /** Current user's role in the project. */
  role: string | null;
  /** Default collaborator role for the workspace project. */
  collaborator_role_default: string;
  /** String ID of the folder that contains the project, or `null`. */
  folder_id: string | null;
  /** Whether joining the workspace project requires an invitation. */
  is_invite_only: boolean | null;
  /** Whether invitation links are enabled for the project. */
  is_link_sharing_enabled: boolean;
  /** Project status. */
  status: ProjectStatus;
  /** String ID of the workspace that contains the project. */
  workspace_id: string;
  /** Whether default collaborator invitations are still being created in the background. */
  is_pending_default_collaborator_invites: boolean;
  /** Whether project insights are enabled for the project. */
  is_project_insights_enabled: boolean;
  /** Always null for workspace projects. */
  parent_id?: null;
};

/** A representation of a Workspace Project Sync View, extending the base ProjectSync View, to be returned to clients in a sync (or sync-like) response. */
export type WorkspaceProjectSyncView = {
  /** String ID of the project. */
  id: string;
  /** Whether the current user can assign tasks in the project. */
  can_assign_tasks: boolean;
  /** Whether the current user can comment in the project. */
  can_comment: boolean;
  /** Position of the project among sibling projects. */
  child_order: number;
  /** Fractional-indexing order key among sibling projects, or `null` until assigned (backfill in progress). Always `null` for workspace projects, which are ordered via folders instead. */
  order_key: string | null;
  /** Whether the project is collapsed in the user's view. */
  is_collapsed: boolean;
  /** Project color name. */
  color: string;
  /** Project icon name, or `null` for the default icon. More icons will be added over time, so clients should fall back to the default icon for names they don't recognize. */
  icon?: string | null;
  /** String ID of the user who created the project. */
  creator_uid: string | null;
  /** Date and time when the project was created, or `null` if unknown. */
  created_at: string | null;
  /** Whether the project is archived. */
  is_archived: boolean;
  /** Whether the project is deleted. */
  is_deleted: boolean;
  /** Whether the project is marked as a favorite. */
  is_favorite: boolean;
  /** Whether the project is frozen and cannot be modified. */
  is_frozen: boolean;
  /** Project name. */
  name: string;
  /** Whether the project is shared with other users. */
  is_shared: boolean;
  /** Date and time when the project was last updated, or `null` if unknown. */
  updated_at: string | null;
  /** Project view style. */
  view_style: string;
  /** Default order of the project in team views. */
  default_order: number;
  /** Fractional-indexing key for the workspace's shared default-ordering scope (folders and workspace projects together). `null` for personal projects, and for workspace projects not yet assigned one (backfill pending). */
  default_order_key: string | null;
  /** Project description. */
  description: string;
  /** Public access key for the project, or an empty string when public access is disabled. */
  public_key: string;
  /** Project access configuration. */
  access: ProjectAccessView | null;
  /** Current user's role in the project. */
  role: string | null;
  /** Default collaborator role for the workspace project. */
  collaborator_role_default: string;
  /** String ID of the folder that contains the project, or `null`. */
  folder_id: string | null;
  /** Whether joining the workspace project requires an invitation. */
  is_invite_only: boolean | null;
  /** Whether invitation links are enabled for the project. */
  is_link_sharing_enabled: boolean;
  /** Project status. */
  status: ProjectStatus;
  /** String ID of the workspace that contains the project. */
  workspace_id: string;
  /** Whether default collaborator invitations are still being created in the background. */
  is_pending_default_collaborator_invites: boolean;
  /** Whether project insights are enabled for the project. */
  is_project_insights_enabled: boolean;
  /** Always null for workspace projects. */
  parent_id?: null;
};

/** Role of the user inside the workspace */
export type WorkspaceRole = "ADMIN" | "MEMBER" | "GUEST";

export type GetDataV2Response = {
  /** Project details returned after joining. */
  project: PersonalProjectSyncView | WorkspaceProjectSyncView | null;
  /** Tasks in the joined project. */
  tasks: (ItemSyncView)[];
  /** Sections in the joined project. */
  sections: (SectionSyncView)[];
  /** Comments in the joined project. */
  comments: (ProjectNoteSyncView)[];
  /** Collaborators with access to the joined project. */
  collaborators: (ExposedCollaborator)[];
  /** Collaborator state records for the joined project. */
  collaborator_states: ({ [key: string]: unknown })[];
  /** Folder containing the project, or `null` when it is not in a folder. */
  folder: FolderSyncView | null;
  /** Subprojects of the joined project. */
  subprojects: (PersonalProjectSyncView | WorkspaceProjectSyncView)[];
};
