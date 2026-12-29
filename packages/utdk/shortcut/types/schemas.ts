/** Request parameters for specifying how to pre-populate a task through a template. */
export type BaseTaskParams = {
  /** The Task description. */
  description: string;
  /** True/false boolean indicating whether the Task is completed. Defaults to false. */
  complete?: boolean;
  /** An array of UUIDs for any members you want to add as Owners on this new Task. */
  owner_ids?: (string)[];
  /** This field can be set to another unique ID. In the case that the Task has been imported from another tool, the ID in the other tool can be indicated here. */
  external_id?: string;
};

export type BasicWorkspaceInfo = {
  id: string;
  created_at: string;
  default_workflow_id: number;
  estimate_scale: (number)[];
  name: string;
  url_slug: string;
  utc_offset: string;
  korey_enabled?: boolean;
};

/** Branch refers to a VCS branch. Branches are feature branches associated with Shortcut Stories. */
export type Branch = {
  /** A string description of this resource. */
  entity_type: string;
  /** A true/false boolean indicating if the Branch has been deleted. */
  deleted: boolean;
  /** The name of the Branch. */
  name: string;
  /** This field is deprecated, and will always be false. */
  persistent: boolean;
  /** The time/date the Branch was updated. */
  updated_at: string | null;
  /** An array of PullRequests attached to the Branch (there is usually only one). */
  pull_requests: (PullRequest)[];
  /** The IDs of the Branches the Branch has been merged into. */
  merged_branch_ids: (number)[];
  /** The unique ID of the Branch. */
  id: number | null;
  /** The URL of the Branch. */
  url: string;
  /** The ID of the Repository that contains the Branch. */
  repository_id: number;
  /** The time/date the Branch was created. */
  created_at: string | null;
};

/** A Category can be used to associate Objectives. */
export type Category = {
  /** A true/false boolean indicating if the Category has been archived. */
  archived: boolean;
  /** A string description of this resource. */
  entity_type: string;
  /** The hex color to be displayed with the Category (for example, "#ff0000"). */
  color: string | null;
  /** The name of the Category. */
  name: string;
  /** The Global ID of the Category. */
  global_id: string;
  /** The type of entity this Category is associated with; currently Milestone or Objective is the only type of Category. */
  type: string;
  /** The time/date that the Category was updated. */
  updated_at: string;
  /** This field can be set to another unique ID. In the case that the Category has been imported from another tool, the ID in the other tool can be indicated here. */
  external_id: string | null;
  /** The unique ID of the Category. */
  id: number;
  /** The time/date that the Category was created. */
  created_at: string;
};

/** Commit refers to a VCS commit and all associated details. */
export type Commit = {
  /** A string description of this resource. */
  entity_type: string;
  /** The ID of the Member that authored the Commit, if known. */
  author_id: string | null;
  /** The Commit hash. */
  hash: string;
  /** The time/date the Commit was updated. */
  updated_at: string | null;
  /** The unique ID of the Commit. */
  id: number | null;
  /** The URL of the Commit. */
  url: string;
  /** The email address of the VCS user that authored the Commit. */
  author_email: string;
  /** The time/date the Commit was pushed. */
  timestamp: string;
  author_identity: Identity;
  /** The ID of the Repository that contains the Commit. */
  repository_id: number | null;
  /** The time/date the Commit was created. */
  created_at: string;
  /** The Commit message. */
  message: string;
};

export type CreateCategory = {
  /** The name of the new Category. */
  name: string;
  /** The hex color to be displayed with the Category (for example, "#ff0000"). */
  color?: string;
  /** This field can be set to another unique ID. In the case that the Category has been imported from another tool, the ID in the other tool can be indicated here. */
  external_id?: string;
  /** The type of entity this Category is associated with; currently Milestone or Objective is the only type of Category. */
  type?: unknown;
};

/** Request parameters for creating a Category with a Objective. */
export type CreateCategoryParams = {
  /** The name of the new Category. */
  name: string;
  /** The hex color to be displayed with the Category (for example, "#ff0000"). */
  color?: string;
  /** This field can be set to another unique ID. In the case that the Category has been imported from another tool, the ID in the other tool can be indicated here. */
  external_id?: string;
};

export type CreateCommentComment = {
  /** The comment text. */
  text: string;
  /** The Member ID of the Comment's author. Defaults to the user identified by the API token. */
  author_id?: string;
  /** Defaults to the time/date the comment is created, but can be set to reflect another date. */
  created_at?: string;
  /** Defaults to the time/date the comment is last updated, but can be set to reflect another date. */
  updated_at?: string;
  /** This field can be set to another unique ID. In the case that the comment has been imported from another tool, the ID in the other tool can be indicated here. */
  external_id?: string;
};

export type CreateDoc = {
  /** The title for the new document. */
  title: string;
  /** The content for the new document. */
  content: string;
  /** Default content_format: html. Format of the content being sent. If 'markdown', content will be converted to HTML for storage. Storage is always HTML; this parameter just tells us what format you're sending. */
  content_format?: "markdown" | "html";
};

/** Request parameters for creating an entirely new entity template. */
export type CreateEntityTemplate = {
  /** The name of the new entity template */
  name: string;
  /** The id of the user creating this template. */
  author_id?: string;
  story_contents: CreateStoryContents;
};

export type CreateEpic = {
  /** The Epic's description. */
  description?: string;
  /** An array of Labels attached to the Epic. */
  labels?: (CreateLabelParams)[];
  /** A manual override for the time/date the Epic was completed. */
  completed_at_override?: string;
  /** An array of IDs for Objectives to which this Epic is related. */
  objective_ids?: (number)[];
  /** The Epic's name. */
  name: string;
  /** The Epic's planned start date. */
  planned_start_date?: string | null;
  /** `Deprecated` The Epic's state (to do, in progress, or done); will be ignored when `epic_state_id` is set. */
  state?: "in progress" | "to do" | "done";
  /** `Deprecated` The ID of the Milestone this Epic is related to. Use `objective_ids`. */
  milestone_id?: number | null;
  /** The ID of the member that requested the epic. */
  requested_by_id?: string;
  /** The t-shirt size of the Epic for high-level effort estimation. */
  size?: "small" | "xlarge" | "medium" | "large" | null;
  /** The ID of the Epic State. */
  epic_state_id?: number;
  /** A manual override for the time/date the Epic was started. */
  started_at_override?: string;
  /** `Deprecated` The ID of the group to associate with the epic. Use `group_ids`. */
  group_id?: string | null;
  /** Defaults to the time/date it is created but can be set to reflect another date. */
  updated_at?: string;
  /** An array of UUIDs for any Members you want to add as Followers on this new Epic. */
  follower_ids?: (string)[];
  /** An array of UUIDS for Groups to which this Epic is related. */
  group_ids?: (string)[];
  /** The ID of the Story that was converted to an Epic. */
  converted_from_story_id?: number | null;
  /** An array of UUIDs for any members you want to add as Owners on this new Epic. */
  owner_ids?: (string)[];
  /** This field can be set to another unique ID. In the case that the Epic has been imported from another tool, the ID in the other tool can be indicated here. */
  external_id?: string;
  /** The Epic's deadline. */
  deadline?: string | null;
  /** Defaults to the time/date it is created but can be set to reflect another date. */
  created_at?: string;
};

export type CreateEpicComment = {
  /** The comment text. */
  text: string;
  /** The Member ID of the Comment's author. Defaults to the user identified by the API token. */
  author_id?: string;
  /** Defaults to the time/date the comment is created, but can be set to reflect another date. */
  created_at?: string;
  /** Defaults to the time/date the comment is last updated, but can be set to reflect another date. */
  updated_at?: string;
  /** This field can be set to another unique ID. In the case that the comment has been imported from another tool, the ID in the other tool can be indicated here. */
  external_id?: string;
};

export type CreateEpicHealth = {
  /** The health status of the Epic. */
  status: "At Risk" | "On Track" | "Off Track" | "No Health";
  /** The description of the Health status. */
  text?: string;
};

export type CreateGenericIntegration = {
  webhook_url: string;
  secret?: string;
};

export type CreateGroup = {
  /** The description of the Group. */
  description?: string;
  /** The card aging mode for stories in this Group: "gradual" (fixed fade steps at 1, 2, and 4 weeks), "immediate", or "off" (explicitly disabled for this Group). Set to null to inherit the Workspace default. */
  card_aging_mode?: "off" | "gradual" | "immediate" | null;
  /** The color you wish to use for the Group in the system. */
  color?: string;
  /** The number of days an in-progress Story can go without activity before it is considered stale. Required when card_aging_mode is "immediate"; not allowed otherwise. */
  card_aging_threshold_days?: number | null;
  /** The Icon id for the avatar of this Group. */
  display_icon_id?: string;
  /** The mention name of this Group. */
  mention_name: string;
  /** The name of this Group. */
  name: string;
  /** The color key you wish to use for the Group in the system. */
  color_key?: "blue" | "purple" | "midnight-blue" | "orange" | "yellow-green" | "brass" | "gray" | "fuchsia" | "yellow" | "pink" | "sky-blue" | "green" | "red" | "black" | "slate" | "turquoise";
  /** The Member ids to add to this Group. */
  member_ids?: (string)[];
  /** The Workflow ids to add to the Group. */
  workflow_ids?: (number)[];
};

export type CreateIteration = {
  /** An array of UUIDs for any Members you want to add as Followers. */
  follower_ids?: (string)[];
  /** An array of UUIDs for any Groups you want to add as Followers. Currently, only one Group association is presented in our web UI. */
  group_ids?: (string)[];
  /** An array of Labels attached to the Iteration. */
  labels?: (CreateLabelParams)[];
  /** The description of the Iteration. */
  description?: string;
  /** The name of this Iteration. */
  name: string;
  /** The date this Iteration begins, e.g. 2019-07-01. */
  start_date: string;
  /** The date this Iteration ends, e.g. 2019-07-01. */
  end_date: string;
};

/** Request parameters for creating a Label on a Shortcut Story. */
export type CreateLabelParams = {
  /** The name of the new Label. */
  name: string;
  /** The description of the new Label. */
  description?: string;
  /** The hex color to be displayed with the Label (for example, "#ff0000"). */
  color?: string;
  /** This field can be set to another unique ID. In the case that the Label has been imported from another tool, the ID in the other tool can be indicated here. */
  external_id?: string;
};

export type CreateLinkedFile = {
  /** The description of the file. */
  description?: string;
  /** The ID of the linked story. */
  story_id?: number;
  /** The name of the file. */
  name: string;
  /** The URL of the thumbnail, if the integration provided it. */
  thumbnail_url?: string;
  /** The integration type of the file (e.g. google, dropbox, box). */
  type: "google" | "url" | "dropbox" | "box" | "onedrive";
  /** The filesize, if the integration provided it. */
  size?: number;
  /** The UUID of the member that uploaded the file. */
  uploader_id?: string;
  /** The content type of the image (e.g. txt/plain). */
  content_type?: string;
  /** The URL of linked file. */
  url: string;
};

export type CreateObjective = {
  /** The name of the Objective. */
  name: string;
  /** The Objective's description. */
  description?: string;
  /** The workflow state that the Objective is in. */
  state?: "in progress" | "to do" | "done";
  /** A manual override for the time/date the Objective was started. */
  started_at_override?: string;
  /** A manual override for the time/date the Objective was completed. */
  completed_at_override?: string;
  /** An array of IDs of Categories attached to the Objective. */
  categories?: (CreateCategoryParams)[];
};

export type CreateObjectiveHealth = {
  /** The health status of the Objective. */
  status: "At Risk" | "On Track" | "Off Track" | "No Health";
  /** The description of the Health status. */
  text?: string;
};

export type CreateOrDeleteStoryReaction = {
  /** The emoji short-code to add / remove. E.g. `:thumbsup::skin-tone-4:`. */
  emoji: string;
};

export type CreateProject = {
  /** The Project description. */
  description?: string;
  /** The color you wish to use for the Project in the system. */
  color?: string;
  /** The name of the Project. */
  name: string;
  /** The date at which the Project was started. */
  start_time?: string;
  /** Defaults to the time/date it is created but can be set to reflect another date. */
  updated_at?: string;
  /** An array of UUIDs for any members you want to add as Owners on this new Epic. */
  follower_ids?: (string)[];
  /** This field can be set to another unique ID. In the case that the Project has been imported from another tool, the ID in the other tool can be indicated here. */
  external_id?: string;
  /** The ID of the team the project belongs to. */
  team_id: number;
  /** The number of weeks per iteration in this Project. */
  iteration_length?: number;
  /** The Project abbreviation used in Story summaries. Should be kept to 3 characters at most. */
  abbreviation?: string;
  /** Defaults to the time/date it is created but can be set to reflect another date. */
  created_at?: string;
};

export type CreateStories = {
  /** An array of stories to be created. */
  stories: (CreateStoryParams)[];
};

export type CreateStoryComment = {
  /** The comment text. */
  text: string;
  /** The Member ID of the Comment's author. Defaults to the user identified by the API token. */
  author_id?: string;
  /** Defaults to the time/date the comment is created, but can be set to reflect another date. */
  created_at?: string;
  /** Defaults to the time/date the comment is last updated, but can be set to reflect another date. */
  updated_at?: string;
  /** This field can be set to another unique ID. In the case that the comment has been imported from another tool, the ID in the other tool can be indicated here. */
  external_id?: string;
  /** The ID of the Comment that this comment is threaded under. */
  parent_id?: number | null;
};

/** Request parameters for creating a Comment on a Shortcut Story. */
export type CreateStoryCommentParams = {
  /** The comment text. */
  text: string;
  /** The Member ID of the Comment's author. Defaults to the user identified by the API token. */
  author_id?: string;
  /** Defaults to the time/date the comment is created, but can be set to reflect another date. */
  created_at?: string;
  /** Defaults to the time/date the comment is last updated, but can be set to reflect another date. */
  updated_at?: string;
  /** This field can be set to another unique ID. In the case that the comment has been imported from another tool, the ID in the other tool can be indicated here. */
  external_id?: string;
  /** The ID of the Comment that this comment is threaded under. */
  parent_id?: number | null;
};

/** A map of story attributes this template populates. */
export type CreateStoryContents = {
  /** The description of the story. */
  description?: string;
  /** An array of labels to be populated by the template. */
  labels?: (CreateLabelParams)[];
  /** The type of story (feature, bug, chore). */
  story_type?: string;
  /** An array of maps specifying a CustomField ID and CustomFieldEnumValue ID that represents an assertion of some value for a CustomField. */
  custom_fields?: (CustomFieldValueParams)[];
  /** An array of the attached file IDs to be populated. */
  file_ids?: (number)[];
  /** The name of the story. */
  name?: string;
  /** The ID of the epic the to be populated. */
  epic_id?: number | null;
  /** An array of external links to be populated. */
  external_links?: (string)[];
  /** An array of maps specifying the sub-tasks to create and link to the story. Field only applicable when Sub-task feature is enabled. */
  sub_tasks?: (CreateSubTaskParams)[];
  /** The ID of the iteration the to be populated. */
  iteration_id?: number | null;
  /** An array of tasks to be populated by the template. */
  tasks?: (BaseTaskParams)[];
  /** The ID of the group to be populated. */
  group_id?: string | null;
  /** The ID of the workflow state to be populated. */
  workflow_state_id?: number | null;
  /** An array of UUIDs for any Members listed as Followers. */
  follower_ids?: (string)[];
  /** An array of UUIDs of the owners of this story. */
  owner_ids?: (string)[];
  /** The numeric point estimate to be populated. */
  estimate?: number | null;
  /** The ID of the project the story belongs to. */
  project_id?: number;
  /** An array of the linked file IDs to be populated. */
  linked_file_ids?: (number)[];
  /** The due date of the story. */
  deadline?: string | null;
};

/** Request parameters for creating a story from a story template. These parameters are merged with the values derived from the template. */
export type CreateStoryFromTemplateParams = {
  /** The description of the story. */
  description?: string;
  /** Controls the story's archived state. */
  archived?: boolean;
  /** An array of story links attached to the story. */
  story_links?: (CreateStoryLinkParams)[];
  /** An array of labels attached to the story. */
  labels?: (CreateLabelParams)[];
  /** An array of External Links associated with this story. These will be added to any links provided by the template. Cannot be used in conjunction with `external_links`. */
  external_links_add?: (string)[];
  /** The type of story (feature, bug, chore). */
  story_type?: "feature" | "chore" | "bug";
  /** A map specifying a CustomField ID and CustomFieldEnumValue ID that represents an assertion of some value for a CustomField. */
  custom_fields?: (CustomFieldValueParams)[];
  /** One of "first" or "last". This can be used to move the given story to the first or last position in the workflow state. */
  move_to?: "last" | "first";
  /** An array of IDs of files attached to the story. */
  file_ids?: (number)[];
  /** Given this story was converted from a task in another story, this is the original task ID that was converted to this story. */
  source_task_id?: number | null;
  /** A manual override for the time/date the Story was completed. */
  completed_at_override?: string;
  /** The name of the story. Must be provided if the template does not provide a name. */
  name?: string;
  /** An array of IDs of files attached to the story in addition to files from the template. Cannot be used in conjunction with `file_ids`. */
  file_ids_add?: (number)[];
  /** An array of IDs of files removed from files from the template. Cannot be used in conjunction with `file_ids`. */
  file_ids_remove?: (number)[];
  /** An array of comments to add to the story. */
  comments?: (CreateStoryCommentParams)[];
  /** The UUIDs of the new followers to be added in addition to followers from the template. Cannot be used in conjunction with `follower_ids.` */
  follower_ids_add?: (string)[];
  /** The ID of the epic the story belongs to. */
  epic_id?: number | null;
  /** The id of the story template used to create this story. */
  story_template_id: string;
  /** An array of External Links associated with this story. */
  external_links?: (string)[];
  /** The UUIDs of the new followers to be removed from followers from the template. Cannot be used in conjunction with `follower_ids`. */
  follower_ids_remove?: (string)[];
  /** An array of maps specifying sub-tasks to be associated with the created story. Each map can either link to an existing story or create a new sub-task story to be linked to the created story. Field only applicable when Sub-task feature is enabled. */
  sub_tasks?: (LinkSubTaskParams | CreateSubTaskParams)[];
  /** An array of IDs of linked files removed from files from the template. Cannot be used in conjunction with `linked_files.` */
  linked_file_ids_remove?: (number)[];
  /** The ID of the member that requested the story. */
  requested_by_id?: string;
  /** The ID of the iteration the story belongs to. */
  iteration_id?: number | null;
  /** A map specifying a CustomField ID. These will be removed from any fields provided by the template. Cannot be used in conjunction with `custom_fields`. */
  custom_fields_remove?: (RemoveCustomFieldParams)[];
  /** An array of tasks connected to the story. */
  tasks?: (CreateTaskParams)[];
  /** A manual override for the time/date the Story was started. */
  started_at_override?: string;
  /** An array of labels attached to the story in addition to the labels provided by the template. Cannot be used in conjunction with `labels`. */
  labels_add?: (CreateLabelParams)[];
  /** The id of the group to associate with this story. */
  group_id?: string | null;
  /** The ID of the workflow state the story will be in. */
  workflow_state_id?: number;
  /** The time/date the Story was updated. */
  updated_at?: string;
  /** An array of UUIDs of the followers of this story. */
  follower_ids?: (string)[];
  /** An array of UUIDs of the owners of this story. */
  owner_ids?: (string)[];
  /** This field can be set to another unique ID. In the case that the Story has been imported from another tool, the ID in the other tool can be indicated here. */
  external_id?: string;
  /** The ID of the parent story to associate with this story (making the created story a sub-task). Field only applicable when Sub-task feature is enabled. */
  parent_story_id?: number | null;
  /** The numeric point estimate of the story. Can also be null, which means unestimated. */
  estimate?: number | null;
  /** The UUIDs of the new owners to be removed from owners from the template. Cannot be used in conjunction with `owners`. */
  owner_ids_remove?: (string)[];
  /** A map specifying a CustomField ID and CustomFieldEnumValue ID that represents an assertion of some value for a CustomField. These will be added to any fields provided by the template. Cannot be used in conjunction with `custom_fields`. */
  custom_fields_add?: (CustomFieldValueParams)[];
  /** The ID of the project the story belongs to. */
  project_id?: number | null;
  /** An array of IDs of linked files attached to the story in addition to files from the template. Cannot be used in conjunction with `linked_files`. */
  linked_file_ids_add?: (number)[];
  /** An array of IDs of linked files attached to the story. */
  linked_file_ids?: (number)[];
  /** An array of labels to remove from the labels provided by the template. Cannot be used in conjunction with `labels`. */
  labels_remove?: (RemoveLabelParams)[];
  /** The due date of the story. */
  deadline?: string | null;
  /** The UUIDs of the new owners to be added in addition to owners from the template. Cannot be used in conjunction with `owners`. */
  owner_ids_add?: (string)[];
  /** The time/date the Story was created. */
  created_at?: string;
  /** An array of External Links associated with this story. These will be removed from any links provided by the template. Cannot be used in conjunction with `external_links`. */
  external_links_remove?: (string)[];
};

export type CreateStoryLink = {
  /** The type of link. */
  verb: "blocks" | "duplicates" | "relates to";
  /** The ID of the subject Story. */
  subject_id: number;
  /** The ID of the object Story. */
  object_id: number;
};

/** Request parameters for creating a Story Link within a Story. */
export type CreateStoryLinkParams = {
  /** The unique ID of the Story defined as subject. */
  subject_id?: number;
  /** How the subject Story acts on the object Story. This can be "blocks", "duplicates", or "relates to". */
  verb: "blocks" | "duplicates" | "relates to";
  /** The unique ID of the Story defined as object. */
  object_id?: number;
};

/** Request parameters for creating a story. */
export type CreateStoryParams = {
  /** The description of the story. */
  description?: string;
  /** Controls the story's archived state. */
  archived?: boolean;
  /** An array of story links attached to the story. */
  story_links?: (CreateStoryLinkParams)[];
  /** An array of labels attached to the story. */
  labels?: (CreateLabelParams)[];
  /** The type of story (feature, bug, chore). */
  story_type?: "feature" | "chore" | "bug";
  /** A map specifying a CustomField ID and CustomFieldEnumValue ID that represents an assertion of some value for a CustomField. */
  custom_fields?: (CustomFieldValueParams)[];
  /** One of "first" or "last". This can be used to move the given story to the first or last position in the workflow state. */
  move_to?: "last" | "first";
  /** An array of IDs of files attached to the story. */
  file_ids?: (number)[];
  /** Given this story was converted from a task in another story, this is the original task ID that was converted to this story. */
  source_task_id?: number | null;
  /** A manual override for the time/date the Story was completed. */
  completed_at_override?: string;
  /** The name of the story. */
  name: string;
  /** An array of comments to add to the story. */
  comments?: (CreateStoryCommentParams)[];
  /** The ID of the epic the story belongs to. */
  epic_id?: number | null;
  /** The id of the story template used to create this story, if applicable. This is just an association; no content from the story template is inherited by the story simply by setting this field. */
  story_template_id?: string | null;
  /** An array of External Links associated with this story. */
  external_links?: (string)[];
  /** An array of maps specifying sub-tasks to be associated with the created story. Each map can either link to an existing story or create a new sub-task story to be linked to the created story. Field only applicable when Sub-task feature is enabled. */
  sub_tasks?: (LinkSubTaskParams | CreateSubTaskParams)[];
  /** The ID of the member that requested the story. */
  requested_by_id?: string;
  /** The ID of the iteration the story belongs to. */
  iteration_id?: number | null;
  /** An array of tasks connected to the story. */
  tasks?: (CreateTaskParams)[];
  /** A manual override for the time/date the Story was started. */
  started_at_override?: string;
  /** The id of the group to associate with this story. */
  group_id?: string | null;
  /** The ID of the workflow state the story will be in. */
  workflow_state_id?: number;
  /** The time/date the Story was updated. */
  updated_at?: string;
  /** An array of UUIDs of the followers of this story. */
  follower_ids?: (string)[];
  /** An array of UUIDs of the owners of this story. */
  owner_ids?: (string)[];
  /** This field can be set to another unique ID. In the case that the Story has been imported from another tool, the ID in the other tool can be indicated here. */
  external_id?: string;
  /** The ID of the parent story to associate with this story (making the created story a sub-task). Field only applicable when Sub-task feature is enabled. */
  parent_story_id?: number | null;
  /** The numeric point estimate of the story. Can also be null, which means unestimated. */
  estimate?: number | null;
  /** The ID of the project the story belongs to. */
  project_id?: number | null;
  /** An array of IDs of linked files attached to the story. */
  linked_file_ids?: (number)[];
  /** The due date of the story. */
  deadline?: string | null;
  /** The time/date the Story was created. */
  created_at?: string;
};

export type CreateSubTaskParams = {
  /** The name of the SubTask. */
  name: string;
  /** An array of UUIDs of the owners of this story. */
  owner_ids?: (string)[];
  /** The ID of the workflow state the story will be in. */
  workflow_state_id?: number;
};

export type CreateTask = {
  /** The Task description. */
  description: string;
  /** True/false boolean indicating whether the Task is completed. Defaults to false. */
  complete?: boolean;
  /** An array of UUIDs for any members you want to add as Owners on this new Task. */
  owner_ids?: (string)[];
  /** This field can be set to another unique ID. In the case that the Task has been imported from another tool, the ID in the other tool can be indicated here. */
  external_id?: string;
  /** Defaults to the time/date the Task is created but can be set to reflect another creation time/date. */
  created_at?: string;
  /** Defaults to the time/date the Task is created in Shortcut but can be set to reflect another time/date. */
  updated_at?: string;
};

/** Request parameters for creating a Task on a Story. */
export type CreateTaskParams = {
  /** The Task description. */
  description: string;
  /** True/false boolean indicating whether the Task is completed. Defaults to false. */
  complete?: boolean;
  /** An array of UUIDs for any members you want to add as Owners on this new Task. */
  owner_ids?: (string)[];
  /** This field can be set to another unique ID. In the case that the Task has been imported from another tool, the ID in the other tool can be indicated here. */
  external_id?: string;
  /** Defaults to the time/date the Task is created but can be set to reflect another creation time/date. */
  created_at?: string;
  /** Defaults to the time/date the Task is created in Shortcut but can be set to reflect another time/date. */
  updated_at?: string;
};

export type CustomField = {
  /** A string description of the CustomField */
  description?: string;
  /** A string that represents the icon that corresponds to this custom field. */
  icon_set_identifier?: string;
  /** A string description of this resource. */
  entity_type: "custom-field";
  /** The types of stories this CustomField is scoped to. */
  story_types?: (string)[];
  /** The ID of the Member who last edited this CustomField or its values, or null when unknown. */
  last_edited_by_id: string | null;
  /** The name of the Custom Field. */
  name: string;
  /** When true, the CustomFieldEnumValues may not be reordered. */
  fixed_position?: boolean;
  /** The ID of the Member who created this CustomField, or null when unknown. */
  creator_id: string | null;
  /** The instant when this CustomField was last updated. */
  updated_at: string;
  /** The unique public ID for the CustomField. */
  id: string;
  /** A collection of legal values for a CustomField. */
  values?: (CustomFieldEnumValue)[];
  /** The instant of the last edit by a Member to this CustomField or its values, or null when unknown. */
  last_edited_at: string | null;
  /** The type of Custom Field, eg. 'enum'. */
  field_type: "enum";
  /** An integer indicating the position of this Custom Field with respect to the other CustomField */
  position: number;
  /** The canonical name for a Shortcut-defined field. */
  canonical_name?: string;
  /** When true, the CustomField can be applied to entities in the Workspace. */
  enabled: boolean;
  /** The instant when this CustomField was created. */
  created_at: string;
};

export type CustomFieldEnumValue = {
  /** The unique public ID for the Custom Field. */
  id: string;
  /** A string value within the domain of this Custom Field. */
  value: string;
  /** An integer indicating the position of this Value with respect to the other CustomFieldEnumValues in the enumeration. */
  position: number;
  /** A color key associated with this CustomFieldEnumValue. */
  color_key: string | null;
  /** A string description of this resource. */
  entity_type: "custom-field-enum-value";
  /** When true, the CustomFieldEnumValue can be selected for the CustomField. */
  enabled: boolean;
};

export type CustomFieldValueParams = {
  /** The unique public ID for the CustomField. */
  field_id: string;
  /** The unique public ID for the CustomFieldEnumValue. */
  value_id: string;
  /** A literal value for the CustomField. Currently ignored. */
  value?: string;
};

export type DeleteStories = {
  /** An array of IDs of Stories to delete. */
  story_ids: (number)[];
};

export type Doc = {
  /** The public id of the Doc */
  id: string;
  /** The Doc's title */
  title: string | null;
  /** The Doc's content in Markdown format (converted from HTML storage). */
  content_markdown: string | null;
  /** The Doc's content in HTML format (as stored in S3). Only included when include_html=true query parameter is provided. */
  content_html?: string | null;
  /** The Shortcut application url for the Doc */
  app_url: string;
  /** The time/date the Doc was created */
  created_at: string;
  /** The time/date the Doc was last updated */
  updated_at: string;
  /** Whether the Doc is archived */
  archived: boolean;
};

/** The results of the Document search query. */
export type DocSearchResults = {
  /** The total number of matches for the search query. The first 1000 matches can be paged through via the API. */
  total: number;
  /** A list of document search results. */
  data: (DocSlim)[];
  /** The URL path and query string for the next page of search results. */
  next: string | null;
};

export type DocSlim = {
  /** The public id of the Doc */
  id: string;
  /** The Docs Title */
  title: string | null;
  /** The Shortcut application url for the Doc. */
  app_url: string;
};

/** An entity template can be used to prefill various fields when creating new stories. */
export type EntityTemplate = {
  /** A string description of this resource. */
  entity_type: string;
  /** The unique identifier for the entity template. */
  id: string;
  /** The time/date when the entity template was created. */
  created_at: string;
  /** The time/date when the entity template was last updated. */
  updated_at: string;
  /** The template's name. */
  name: string;
  /** The unique ID of the member who created the template. */
  author_id: string;
  /** The last time that someone created an entity using this template. */
  last_used_at: string;
  story_contents: StoryContents;
};

/** An Epic is a collection of stories that together might make up a release, a objective, or some other large initiative that you are working on. */
export type Epic = {
  /** The Shortcut application url for the Epic. */
  app_url: string;
  /** The Epic's description. */
  description: string;
  /** True/false boolean that indicates whether the Epic is archived or not. */
  archived: boolean;
  /** A true/false boolean indicating if the Epic has been started. */
  started: boolean;
  /** A string description of this resource. */
  entity_type: string;
  /** An array of Labels attached to the Epic. */
  labels: (LabelSlim)[];
  /** `Deprecated:` use `member_mention_ids`. */
  mention_ids: (string)[];
  /** An array of Member IDs that have been mentioned in the Epic description. */
  member_mention_ids: (string)[];
  /** An array containing Group IDs and Group-owned story counts for the Epic's associated groups. */
  associated_groups: (EpicAssociatedGroup)[];
  /** The IDs of Projects related to this Epic. */
  project_ids: (number)[];
  /** The number of stories in this epic which are not associated with a project. */
  stories_without_projects: number;
  /** A manual override for the time/date the Epic was completed. */
  completed_at_override: string | null;
  /** The ID of the associated productboard integration. */
  productboard_plugin_id: string | null;
  /** The time/date the Epic was started. */
  started_at: string | null;
  /** The time/date the Epic was completed. */
  completed_at: string | null;
  /** An array of IDs for Objectives to which this epic is related. */
  objective_ids: (number)[];
  /** The name of the Epic. */
  name: string;
  global_id: string;
  /** A true/false boolean indicating if the Epic has been completed. */
  completed: boolean;
  /** A nested array of threaded comments. */
  comments: (ThreadedComment)[];
  /** The URL of the associated productboard feature. */
  productboard_url: string | null;
  /** The Epic's planned start date. */
  planned_start_date: string | null;
  /** `Deprecated` The workflow state that the Epic is in. */
  state: string;
  /** `Deprecated` The ID of the Objective this Epic is related to. Use `objective_ids`. */
  milestone_id: number | null;
  /** The ID of the Member that requested the epic. */
  requested_by_id: string;
  /** The t-shirt size of the Epic for high-level effort estimation. */
  size: string | null;
  /** The ID of the Epic State. */
  epic_state_id: number;
  /** An array of Label ids attached to the Epic. */
  label_ids: (number)[];
  /** A manual override for the time/date the Epic was started. */
  started_at_override: string | null;
  /** `Deprecated` The ID of the group to associate with the epic. Use `group_ids`. */
  group_id: string | null;
  /** The time/date the Epic was updated. */
  updated_at: string | null;
  /** An array of Group IDs that have been mentioned in the Epic description. */
  group_mention_ids: (string)[];
  /** The ID of the associated productboard feature. */
  productboard_id: string | null;
  /** An array of UUIDs for any Members you want to add as Followers on this Epic. */
  follower_ids: (string)[];
  /** An array of UUIDS for Groups to which this Epic is related. */
  group_ids: (string)[];
  /** An array of UUIDs for any members you want to add as Owners on this new Epic. */
  owner_ids: (string)[];
  /** This field can be set to another unique ID. In the case that the Epic has been imported from another tool, the ID in the other tool can be indicated here. */
  external_id: string | null;
  /** The unique ID of the Epic. */
  id: number;
  health?: Health;
  /** The Epic's relative position in the Epic workflow state. */
  position: number;
  /** The name of the associated productboard feature. */
  productboard_name: string | null;
  /** The Epic's deadline. */
  deadline: string | null;
  stats: EpicStats;
  /** The time/date the Epic was created. */
  created_at: string | null;
};

export type EpicAssociatedGroup = {
  /** The Group ID of the associated group. */
  group_id: string;
  /** The number of stories this Group owns in the Epic. */
  associated_stories_count?: number;
};

/** Results schema for paginated Epic listing. */
export type EpicPaginatedResults = {
  /** Array of Epic objects on the current page */
  data: (EpicSlim)[];
  /** The next page number if there are more results, or null for the last page */
  next: number | null;
  /** The total number of Epics matching the query over all pages */
  total: number;
};

/** An Epic in search results. This is typed differently from Epic because the details=slim search argument will omit some fields. */
export type EpicSearchResult = {
  /** The Shortcut application url for the Epic. */
  app_url: string;
  /** The Epic's description. */
  description?: string;
  /** True/false boolean that indicates whether the Epic is archived or not. */
  archived: boolean;
  /** A true/false boolean indicating if the Epic has been started. */
  started: boolean;
  /** A string description of this resource. */
  entity_type: string;
  /** An array of Labels attached to the Epic. */
  labels: (LabelSlim)[];
  /** `Deprecated:` use `member_mention_ids`. */
  mention_ids: (string)[];
  /** An array of Member IDs that have been mentioned in the Epic description. */
  member_mention_ids: (string)[];
  /** An array containing Group IDs and Group-owned story counts for the Epic's associated groups. */
  associated_groups: (EpicAssociatedGroup)[];
  /** The IDs of Projects related to this Epic. */
  project_ids: (number)[];
  /** The number of stories in this epic which are not associated with a project. */
  stories_without_projects: number;
  /** A manual override for the time/date the Epic was completed. */
  completed_at_override: string | null;
  /** The ID of the associated productboard integration. */
  productboard_plugin_id: string | null;
  /** The time/date the Epic was started. */
  started_at: string | null;
  /** The time/date the Epic was completed. */
  completed_at: string | null;
  /** An array of IDs for Objectives to which this epic is related. */
  objective_ids: (number)[];
  /** The name of the Epic. */
  name: string;
  global_id: string;
  /** A true/false boolean indicating if the Epic has been completed. */
  completed: boolean;
  /** A nested array of threaded comments. */
  comments?: (ThreadedComment)[];
  /** The URL of the associated productboard feature. */
  productboard_url: string | null;
  /** The Epic's planned start date. */
  planned_start_date: string | null;
  /** `Deprecated` The workflow state that the Epic is in. */
  state: string;
  /** `Deprecated` The ID of the Objective this Epic is related to. Use `objective_ids`. */
  milestone_id: number | null;
  /** The ID of the Member that requested the epic. */
  requested_by_id: string;
  /** The t-shirt size of the Epic for high-level effort estimation. */
  size: string | null;
  /** The ID of the Epic State. */
  epic_state_id: number;
  /** An array of Label ids attached to the Epic. */
  label_ids: (number)[];
  /** A manual override for the time/date the Epic was started. */
  started_at_override: string | null;
  /** `Deprecated` The ID of the group to associate with the epic. Use `group_ids`. */
  group_id: string | null;
  /** The time/date the Epic was updated. */
  updated_at: string | null;
  /** An array of Group IDs that have been mentioned in the Epic description. */
  group_mention_ids: (string)[];
  /** The ID of the associated productboard feature. */
  productboard_id: string | null;
  /** An array of UUIDs for any Members you want to add as Followers on this Epic. */
  follower_ids: (string)[];
  /** An array of UUIDS for Groups to which this Epic is related. */
  group_ids: (string)[];
  /** An array of UUIDs for any members you want to add as Owners on this new Epic. */
  owner_ids: (string)[];
  /** This field can be set to another unique ID. In the case that the Epic has been imported from another tool, the ID in the other tool can be indicated here. */
  external_id: string | null;
  /** The unique ID of the Epic. */
  id: number;
  health?: Health;
  /** The Epic's relative position in the Epic workflow state. */
  position: number;
  /** The name of the associated productboard feature. */
  productboard_name: string | null;
  /** The Epic's deadline. */
  deadline: string | null;
  stats: EpicStats;
  /** The time/date the Epic was created. */
  created_at: string | null;
};

/** The results of the Epic search query. */
export type EpicSearchResults = {
  /** The total number of matches for the search query. The first 1000 matches can be paged through via the API. */
  total: number;
  /** A list of search results. */
  data: (EpicSearchResult)[];
  /** The URL path and query string for the next page of search results. */
  next: string | null;
};

/** EpicSlim represents the same resource as an Epic but is more light-weight, including all Epic fields except the comments array. The description string can be optionally included. Use the [Get Epic](#Get-Epic) endpoint to fetch the unabridged payload for an Epic. */
export type EpicSlim = {
  /** The Shortcut application url for the Epic. */
  app_url: string;
  /** The Epic's description. */
  description?: string;
  /** True/false boolean that indicates whether the Epic is archived or not. */
  archived: boolean;
  /** A true/false boolean indicating if the Epic has been started. */
  started: boolean;
  /** A string description of this resource. */
  entity_type: string;
  /** An array of Labels attached to the Epic. */
  labels: (LabelSlim)[];
  /** `Deprecated:` use `member_mention_ids`. */
  mention_ids: (string)[];
  /** An array of Member IDs that have been mentioned in the Epic description. */
  member_mention_ids: (string)[];
  /** An array containing Group IDs and Group-owned story counts for the Epic's associated groups. */
  associated_groups: (EpicAssociatedGroup)[];
  /** The IDs of Projects related to this Epic. */
  project_ids: (number)[];
  /** The number of stories in this epic which are not associated with a project. */
  stories_without_projects: number;
  /** A manual override for the time/date the Epic was completed. */
  completed_at_override: string | null;
  /** The ID of the associated productboard integration. */
  productboard_plugin_id: string | null;
  /** The time/date the Epic was started. */
  started_at: string | null;
  /** The time/date the Epic was completed. */
  completed_at: string | null;
  /** An array of IDs for Objectives to which this epic is related. */
  objective_ids: (number)[];
  /** The name of the Epic. */
  name: string;
  global_id: string;
  /** A true/false boolean indicating if the Epic has been completed. */
  completed: boolean;
  /** The URL of the associated productboard feature. */
  productboard_url: string | null;
  /** The Epic's planned start date. */
  planned_start_date: string | null;
  /** `Deprecated` The workflow state that the Epic is in. */
  state: string;
  /** `Deprecated` The ID of the Objective this Epic is related to. Use `objective_ids`. */
  milestone_id: number | null;
  /** The ID of the Member that requested the epic. */
  requested_by_id: string;
  /** The t-shirt size of the Epic for high-level effort estimation. */
  size: string | null;
  /** The ID of the Epic State. */
  epic_state_id: number;
  /** An array of Label ids attached to the Epic. */
  label_ids: (number)[];
  /** A manual override for the time/date the Epic was started. */
  started_at_override: string | null;
  /** `Deprecated` The ID of the group to associate with the epic. Use `group_ids`. */
  group_id: string | null;
  /** The time/date the Epic was updated. */
  updated_at: string | null;
  /** An array of Group IDs that have been mentioned in the Epic description. */
  group_mention_ids: (string)[];
  /** The ID of the associated productboard feature. */
  productboard_id: string | null;
  /** An array of UUIDs for any Members you want to add as Followers on this Epic. */
  follower_ids: (string)[];
  /** An array of UUIDS for Groups to which this Epic is related. */
  group_ids: (string)[];
  /** An array of UUIDs for any members you want to add as Owners on this new Epic. */
  owner_ids: (string)[];
  /** This field can be set to another unique ID. In the case that the Epic has been imported from another tool, the ID in the other tool can be indicated here. */
  external_id: string | null;
  /** The unique ID of the Epic. */
  id: number;
  /** The Epic's relative position in the Epic workflow state. */
  position: number;
  /** The name of the associated productboard feature. */
  productboard_name: string | null;
  /** The Epic's deadline. */
  deadline: string | null;
  stats: EpicStats;
  /** The time/date the Epic was created. */
  created_at: string | null;
};

/** Epic State is any of the at least 3 columns. Epic States correspond to one of 3 types: Unstarted, Started, or Done. */
export type EpicState = {
  /** The description of what sort of Epics belong in that Epic State. */
  description: string;
  /** A string description of this resource. */
  entity_type: string;
  /** The hex color for this Epic State. */
  color?: string;
  /** The Epic State's name. */
  name: string;
  global_id: string;
  /** The type of Epic State (Unstarted, Started, or Done) */
  type: string;
  /** When the Epic State was last updated. */
  updated_at: string;
  /** The unique ID of the Epic State. */
  id: number;
  /** The position that the Epic State is in, starting with 0 at the left. */
  position: number;
  /** The time/date the Epic State was created. */
  created_at: string;
};

/** A group of calculated values for this Epic. */
export type EpicStats = {
  /** The total number of completed points in this Epic. */
  num_points_done: number;
  /** The total number of documents associated with this Epic. */
  num_related_documents: number;
  /** The total number of unstarted Stories in this Epic. */
  num_stories_unstarted: number;
  /** The total number of Stories in this Epic. */
  num_stories_total: number;
  /** The date of the last update of a Story in this Epic. */
  last_story_update: string | null;
  /** The total number of started points in this Epic. */
  num_points_started: number;
  /** The total number of unstarted points in this Epic. */
  num_points_unstarted: number;
  /** The total number of started Stories in this Epic. */
  num_stories_started: number;
  /** The total number of Stories with no point estimate. */
  num_stories_unestimated: number;
  /** The total number of backlog Stories in this Epic. */
  num_stories_backlog: number;
  /** The total number of backlog points in this Epic. */
  num_points_backlog: number;
  /** The total number of points in this Epic. */
  num_points: number;
  /** The total number of done Stories in this Epic. */
  num_stories_done: number;
};

/** Epic Workflow is the array of defined Epic States. Epic Workflow can be queried using the API but must be updated in the Shortcut UI. */
export type EpicWorkflow = {
  /** A string description of this resource. */
  entity_type: string;
  /** The unique ID of the Epic Workflow. */
  id: number;
  /** The date the Epic Workflow was created. */
  created_at: string;
  /** The date the Epic Workflow was updated. */
  updated_at: string;
  /** The unique ID of the default Epic State that new Epics are assigned by default. */
  default_epic_state_id: number;
  /** A map of the Epic States in this Epic Workflow. */
  epic_states: (EpicState)[];
};

export type GetDoc = {
  /** Default content_format: markdown. Format of the content to return. If 'html', includes HTML content in response. */
  content_format?: "markdown" | "html";
};

/** A Group. */
export type Group = {
  /** The Shortcut application url for the Group. */
  app_url: string;
  /** The description of the Group. */
  description: string;
  /** Whether or not the Group is archived. */
  archived: boolean;
  /** A string description of this resource. */
  entity_type: string;
  /** The card aging mode for stories in this Group: "gradual" or "immediate". Null if card aging is off. */
  card_aging_mode: "off" | "gradual" | "immediate" | null;
  /** The hex color to be displayed with the Group (for example, "#ff0000"). */
  color: string | null;
  /** The number of days an in-progress Story can go without activity before it is considered stale. */
  card_aging_threshold_days: number | null;
  /** The number of stories assigned to the group which are in a started workflow state. */
  num_stories_started: number;
  /** The mention name of the Group. */
  mention_name: string;
  /** The name of the Group. */
  name: string;
  global_id: string;
  /** The color key to be displayed with the Group. */
  color_key: "blue" | "purple" | "midnight-blue" | "orange" | "yellow-green" | "brass" | "gray" | "fuchsia" | "yellow" | "pink" | "sky-blue" | "green" | "red" | "black" | "slate" | "turquoise" | null;
  /** The total number of stories assigned to the group. */
  num_stories: number;
  /** The number of epics assigned to the group which are in the started workflow state. */
  num_epics_started: number;
  /** The ID of the Member who created this Group, or null when unknown. */
  creator_id: string | null;
  /** The last instant when this group was updated. */
  updated_at: string;
  /** The number of stories assigned to the group which are in a backlog workflow state. */
  num_stories_backlog: number;
  /** The id of the Group. */
  id: string;
  display_icon: Icon;
  /** The ID of the default workflow for stories created in this group. */
  default_workflow_id?: number | null;
  /** The Member IDs contain within the Group. */
  member_ids: (string)[];
  /** The Workflow IDs contained within the Group. */
  workflow_ids: (number)[];
  /** The instant when this group was created. */
  created_at: string;
};

/** The current health status of the Epic. */
export type Health = {
  /** A string description of this resource. */
  entity_type: string;
  /** The ID of the permission who created or updated the Health record. */
  author_id?: string;
  /** The ID of the Epic associated with this Health record. */
  epic_id?: number;
  /** The ID of the Objective associated with this Health record. */
  objective_id?: number;
  /** The time that the Health record was updated. */
  updated_at?: string;
  /** The health status of the Epic or Objective. */
  status: "At Risk" | "On Track" | "Off Track" | "No Health";
  /** The unique ID of the Health record. */
  id: string | null;
  /** The time that the Health record was created. */
  created_at?: string;
  /** The text of the Health record. */
  text?: string;
};

/** A history item is a group of actions that represent a transactional change to a Story. */
export type History = {
  /** The name of the actor that performed the action, if it can be determined. */
  actor_name?: string;
  /** The date when the change occurred. */
  changed_at: string;
  /** The ID of the primary entity that has changed, if applicable. */
  primary_id?: number | string;
  /** An array of objects affected by the change. Reference objects provide basic information for the entities reference in the history actions. Some have specific fields, but they always contain an id, entity_type, and a name. */
  references?: (HistoryReferenceBranch | HistoryReferenceCommit | HistoryReferenceEpic | HistoryReferenceGroup | HistoryReferenceIteration | HistoryReferenceLabel | HistoryReferenceProject | HistoryReferenceStory | HistoryReferenceStoryTask | HistoryReferenceCustomFieldEnumValue | HistoryReferenceWorkflowState | HistoryReferenceGeneral)[];
  /** An array of actions that were performed for the change. */
  actions: (HistoryActionBranchCreate | HistoryActionBranchMerge | HistoryActionBranchPush | HistoryActionLabelCreate | HistoryActionLabelUpdate | HistoryActionLabelDelete | HistoryActionProjectUpdate | HistoryActionPullRequest | HistoryActionStoryCreate | HistoryActionStoryUpdate | HistoryActionStoryDelete | HistoryActionStoryCommentCreate | HistoryActionStoryLinkCreate | HistoryActionStoryLinkUpdate | HistoryActionStoryLinkDelete | HistoryActionTaskCreate | HistoryActionTaskUpdate | HistoryActionTaskDelete | HistoryActionWorkspace2BulkUpdate)[];
  /** The ID of the member who performed the change. */
  member_id?: string;
  /** The ID of the webhook that handled the change. */
  external_id?: string;
  /** The ID representing the change for the story. */
  id: string;
  /** The version of the change format. */
  version: "v1";
  /** The ID of the webhook that handled the change. */
  webhook_id?: string | null;
  /** The ID of the automation that performed the change. */
  automation_id?: string;
};

/** An action representing a VCS Branch being created. */
export type HistoryActionBranchCreate = {
  /** The ID of the entity referenced. */
  id: number;
  /** The type of entity referenced. */
  entity_type: string;
  /** The name of the VCS Branch that was pushed */
  name: string;
  /** The URL from the provider of the VCS Branch that was pushed */
  url: string;
  /** The action of the entity referenced. */
  action: "create";
};

/** An action representing a VCS Branch being merged. */
export type HistoryActionBranchMerge = {
  /** The ID of the entity referenced. */
  id: number;
  /** The type of entity referenced. */
  entity_type: string;
  /** The name of the VCS Branch that was pushed */
  name: string;
  /** The URL from the provider of the VCS Branch that was pushed */
  url: string;
  /** The action of the entity referenced. */
  action: "merge";
};

/** An action representing a VCS Branch being pushed. */
export type HistoryActionBranchPush = {
  /** The ID of the entity referenced. */
  id: number;
  /** The type of entity referenced. */
  entity_type: string;
  /** The name of the VCS Branch that was pushed */
  name: string;
  /** The URL from the provider of the VCS Branch that was pushed */
  url: string;
  /** The action of the entity referenced. */
  action: "push";
};

/** An action representing a Label being created. */
export type HistoryActionLabelCreate = {
  /** The ID of the entity referenced. */
  id: number;
  /** The type of entity referenced. */
  entity_type: string;
  /** The action of the entity referenced. */
  action: "create";
  /** The application URL of the Label. */
  app_url: string;
  /** The name of the Label. */
  name: string;
};

/** An action representing a Label being deleted. */
export type HistoryActionLabelDelete = {
  /** The ID of the entity referenced. */
  id: number;
  /** The type of entity referenced. */
  entity_type: string;
  /** The action of the entity referenced. */
  action: "delete";
  /** The name of the Label. */
  name: string;
};

/** An action representing a Label being updated. */
export type HistoryActionLabelUpdate = {
  /** The ID of the entity referenced. */
  id: number;
  /** The type of entity referenced. */
  entity_type: string;
  /** The action of the entity referenced. */
  action: "update";
};

/** An action representing a Project being updated. */
export type HistoryActionProjectUpdate = {
  /** The ID of the entity referenced. */
  id: number;
  /** The type of entity referenced. */
  entity_type: string;
  /** The action of the entity referenced. */
  action: "update";
  /** The application URL of the Project. */
  app_url: string;
  /** The name of the Project. */
  name: string;
};

/** An action representing various operations for a Pull Request. */
export type HistoryActionPullRequest = {
  /** The ID of the entity referenced. */
  id: number;
  /** The type of entity referenced. */
  entity_type: string;
  /** The action of the entity referenced. */
  action: "open" | "update" | "reopen" | "close" | "sync" | "comment";
  /** The VCS Repository-specific ID for the Pull Request. */
  number: number;
  /** The title of the Pull Request. */
  title: string;
  /** The URL from the provider of the VCS Pull Request. */
  url: string;
};

/** An action representing a Story Comment being created. */
export type HistoryActionStoryCommentCreate = {
  /** The ID of the entity referenced. */
  id: number;
  /** The type of entity referenced. */
  entity_type: string;
  /** The action of the entity referenced. */
  action: "create";
  /** The application URL of the Story Comment. */
  app_url: string;
  /** The Member ID of who created the Story Comment. */
  author_id: string;
};

/** An action representing a Story being created. */
export type HistoryActionStoryCreate = {
  /** The application URL of the Story. */
  app_url: string;
  /** The description of the Story. */
  description?: string;
  /** Whether or not the Story has been started. */
  started?: boolean;
  /** The type of entity referenced. */
  entity_type: string;
  /** An array of Task IDs on this Story. */
  task_ids?: (number)[];
  /** The type of Story; either feature, bug, or chore. */
  story_type: "feature" | "chore" | "bug";
  /** The name of the Story. */
  name: string;
  /** Whether or not the Story is completed. */
  completed?: boolean;
  /** Whether or not the Story is blocking another Story. */
  blocker?: boolean;
  /** The Epic ID for this Story. */
  epic_id?: number;
  /** The ID of the Member that requested the Story. */
  requested_by_id?: string;
  /** The Iteration ID the Story is in. */
  iteration_id?: number | null;
  /** An array of Labels IDs attached to the Story. */
  label_ids?: (number)[];
  /** The Team IDs for the followers of the Story. */
  group_id?: string;
  /** An array of Workflow State IDs attached to the Story. */
  workflow_state_id?: number;
  /** An array of Story IDs that are the object of a Story Link relationship. */
  object_story_link_ids?: (number)[];
  /** An array of Member IDs for the followers of the Story. */
  follower_ids?: (string)[];
  /** An array of Member IDs that are the owners of the Story. */
  owner_ids?: (string)[];
  /** An array of Custom Field Enum Value ids on this Story. */
  custom_field_value_ids?: (string)[];
  /** The ID of the entity referenced. */
  id: number;
  /** The Story's Parent ID (only applicable if Story is a Sub-task) */
  parent_story_id?: number;
  /** The estimate (or point value) for the Story. */
  estimate?: number;
  /** An array of Story IDs that are the subject of a Story Link relationship. */
  subject_story_link_ids?: (number)[];
  /** The action of the entity referenced. */
  action: "create";
  /** Whether or not the Story is blocked by another Story. */
  blocked?: boolean;
  /** The Project ID of the Story is in. */
  project_id?: number;
  /** The timestamp representing the Story's deadline. */
  deadline?: string;
};

/** An action representing a Story being deleted. */
export type HistoryActionStoryDelete = {
  /** The ID of the entity referenced. */
  id: number;
  /** The type of entity referenced. */
  entity_type: string;
  /** The action of the entity referenced. */
  action: "delete";
  /** The name of the Story. */
  name: string;
  /** The type of Story; either feature, bug, or chore. */
  story_type: "feature" | "chore" | "bug";
  /** The Story's Parent ID (only applicable if Story is a Sub-task) */
  parent_story_id?: number;
};

/** An action representing a Story Link being created. */
export type HistoryActionStoryLinkCreate = {
  /** The ID of the entity referenced. */
  id: number;
  /** The type of entity referenced. */
  entity_type: string;
  /** The action of the entity referenced. */
  action: "create";
  /** The verb describing the link's relationship. */
  verb: "blocks" | "duplicates" | "relates to";
  /** The Story ID of the subject Story. */
  subject_id: number;
  /** The Story ID of the object Story. */
  object_id: number;
};

/** An action representing a Story Link being deleted. */
export type HistoryActionStoryLinkDelete = {
  /** The ID of the entity referenced. */
  id: number;
  /** The type of entity referenced. */
  entity_type: string;
  /** The action of the entity referenced. */
  action: "delete";
  /** The verb describing the link's relationship. */
  verb: "blocks" | "duplicates" | "relates to";
  /** The Story ID of the subject Story. */
  subject_id: number | null;
  /** The Story ID of the object Story. */
  object_id: number | null;
};

/** An action representing a Story Link being updated. */
export type HistoryActionStoryLinkUpdate = {
  /** The ID of the entity referenced. */
  id: number;
  /** The type of entity referenced. */
  entity_type: string;
  /** The action of the entity referenced. */
  action: "update";
  /** The verb describing the link's relationship. */
  verb: "blocks" | "duplicates" | "relates to";
  /** The Story ID of the subject Story. */
  subject_id: number;
  /** The Story ID of the object Story. */
  object_id: number;
  changes: HistoryChangesStoryLink;
};

/** An action representing a Story being updated. */
export type HistoryActionStoryUpdate = {
  /** The ID of the entity referenced. */
  id: number;
  /** The type of entity referenced. */
  entity_type: string;
  /** The action of the entity referenced. */
  action: "update";
  /** The application URL of the Story. */
  app_url: string;
  changes?: HistoryChangesStory;
  /** The name of the Story. */
  name: string;
  /** The type of Story; either feature, bug, or chore. */
  story_type: "feature" | "chore" | "bug";
  /** The Story's Parent ID (only applicable if Story is a Sub-task) */
  parent_story_id?: number;
};

/** An action representing a Task being created. */
export type HistoryActionTaskCreate = {
  /** The description of the Task. */
  description: string;
  /** The type of entity referenced. */
  entity_type: string;
  /** An array of Member IDs that represent who has been mentioned in the Task. */
  mention_ids?: (string)[];
  /** An array of Groups IDs that represent which have been mentioned in the Task. */
  group_mention_ids?: (string)[];
  /** An array of Member IDs that represent the Task's owners. */
  owner_ids?: (string)[];
  /** The ID of the entity referenced. */
  id: number;
  /** The action of the entity referenced. */
  action: "create";
  /** Whether or not the Task is complete. */
  complete: boolean;
  /** A timestamp that represent's the Task's deadline. */
  deadline?: string;
};

/** An action representing a Task being deleted. */
export type HistoryActionTaskDelete = {
  /** The ID of the entity referenced. */
  id: number;
  /** The type of entity referenced. */
  entity_type: string;
  /** The action of the entity referenced. */
  action: "delete";
  /** The description of the Task being deleted. */
  description: string;
};

/** An action representing a Task being updated. */
export type HistoryActionTaskUpdate = {
  /** The ID of the entity referenced. */
  id: number;
  /** The type of entity referenced. */
  entity_type: string;
  /** The action of the entity referenced. */
  action: "update";
  changes: HistoryChangesTask;
  /** Whether or not the Task is complete. */
  complete?: boolean;
  /** The description of the Task. */
  description: string;
  /** The Story ID that contains the Task. */
  story_id: number;
};

/** An action representing a bulk operation within a workspace2. */
export type HistoryActionWorkspace2BulkUpdate = {
  /** The ID of the entity referenced. */
  id: string;
  /** The type of entity referenced. */
  entity_type: string;
  /** The action of the entity referenced. */
  action: "bulk-update";
  /** The name of the workspace2 in which the BulkUpdate occurred. */
  name: string;
};

/** The changes that have occurred as a result of the action. */
export type HistoryChangesStory = {
  description?: StoryHistoryChangeOldNewStr;
  archived?: StoryHistoryChangeOldNewBool;
  started?: StoryHistoryChangeOldNewBool;
  task_ids?: StoryHistoryChangeAddsRemovesInt;
  mention_ids?: StoryHistoryChangeAddsRemovesUuid;
  story_type?: StoryHistoryChangeOldNewStr;
  name?: StoryHistoryChangeOldNewStr;
  completed?: StoryHistoryChangeOldNewBool;
  blocker?: StoryHistoryChangeOldNewBool;
  epic_id?: StoryHistoryChangeOldNewInt;
  branch_ids?: StoryHistoryChangeAddsRemovesInt;
  commit_ids?: StoryHistoryChangeAddsRemovesInt;
  requested_by_id?: StoryHistoryChangeOldNewUuid;
  iteration_id?: StoryHistoryChangeOldNewInt;
  label_ids?: StoryHistoryChangeAddsRemovesInt;
  group_id?: StoryHistoryChangeOldNewUuid;
  workflow_state_id?: StoryHistoryChangeOldNewInt;
  object_story_link_ids?: StoryHistoryChangeAddsRemovesInt;
  follower_ids?: StoryHistoryChangeAddsRemovesUuid;
  owner_ids?: StoryHistoryChangeAddsRemovesUuid;
  custom_field_value_ids?: StoryHistoryChangeAddsRemovesUuid;
  parent_story_id?: StoryHistoryChangeOldNewInt;
  estimate?: StoryHistoryChangeOldNewInt;
  subject_story_link_ids?: StoryHistoryChangeAddsRemovesInt;
  blocked?: StoryHistoryChangeOldNewBool;
  project_id?: StoryHistoryChangeOldNewInt;
  deadline?: StoryHistoryChangeOldNewStr;
};

/** The changes that have occurred as a result of the action. */
export type HistoryChangesStoryLink = {
  verb?: StoryHistoryChangeOldNewStr;
  object_id?: StoryHistoryChangeOldNewInt;
  subject_id?: StoryHistoryChangeOldNewInt;
};

/** The changes that have occurred as a result of the action. */
export type HistoryChangesTask = {
  complete?: StoryHistoryChangeOldNewBool;
  description?: StoryHistoryChangeOldNewStr;
  mention_ids?: StoryHistoryChangeAddsRemovesUuid;
  owner_ids?: StoryHistoryChangeAddsRemovesUuid;
};

/** A reference to a VCS Branch. */
export type HistoryReferenceBranch = {
  /** The ID of the entity referenced. */
  id: number | string;
  /** The type of entity referenced. */
  entity_type: string;
  /** The name of the entity referenced. */
  name: string;
  /** The external URL for the Branch. */
  url: string;
};

/** A reference to a VCS Commit. */
export type HistoryReferenceCommit = {
  /** The ID of the entity referenced. */
  id: number | string;
  /** The type of entity referenced. */
  entity_type: string;
  /** The message from the Commit. */
  message: string;
  /** The external URL for the Branch. */
  url: string;
};

/** A reference to a CustomField value asserted on a Story. */
export type HistoryReferenceCustomFieldEnumValue = {
  /** The ID of the entity referenced. */
  id: number | string;
  /** The type of entity referenced. */
  entity_type: string;
  /** The custom-field enum value as a string. */
  string_value: string | null;
  /** Whether or not the custom-field enum value is enabled. */
  enum_value_enabled: boolean | null;
  /** The public-id of the parent custom-field of this enum value. */
  field_id: string;
  /** The type variety of the parent custom-field of this enum value. */
  field_type: string;
  /** The name as it is displayed to the user of the parent custom-field of this enum value. */
  field_name: string;
  /** Whether or not the custom-field is enabled. */
  field_enabled: boolean;
};

/** A reference to an Epic. */
export type HistoryReferenceEpic = {
  /** The ID of the entity referenced. */
  id: number | string;
  /** The type of entity referenced. */
  entity_type: string;
  /** The application URL of the Epic. */
  app_url: string;
  /** The name of the entity referenced. */
  name: string;
};

/** A default reference for entity types that don't have extra fields. */
export type HistoryReferenceGeneral = {
  /** The ID of the entity referenced. */
  id: number | string;
  /** The type of entity referenced. */
  entity_type: string;
  /** The name of the entity referenced. */
  name: string;
};

/** A reference to a Group. */
export type HistoryReferenceGroup = {
  /** The ID of the entity referenced. */
  id: string;
  /** The type of entity referenced. */
  entity_type: string;
  /** The name of the entity referenced. */
  name: string;
};

/** A reference to an Iteration. */
export type HistoryReferenceIteration = {
  /** The ID of the entity referenced. */
  id: number | string;
  /** The type of entity referenced. */
  entity_type: string;
  /** The application URL of the Iteration. */
  app_url: string;
  /** The name of the entity referenced. */
  name: string;
};

/** A reference to an Label. */
export type HistoryReferenceLabel = {
  /** The ID of the entity referenced. */
  id: number | string;
  /** The type of entity referenced. */
  entity_type: string;
  /** The application URL of the Label. */
  app_url: string;
  /** The name of the entity referenced. */
  name: string;
};

/** A reference to an Project. */
export type HistoryReferenceProject = {
  /** The ID of the entity referenced. */
  id: number | string;
  /** The type of entity referenced. */
  entity_type: string;
  /** The application URL of the Project. */
  app_url: string;
  /** The name of the entity referenced. */
  name: string;
};

/** A reference to a Story. */
export type HistoryReferenceStory = {
  /** The ID of the entity referenced. */
  id: number | string;
  /** The type of entity referenced. */
  entity_type: string;
  /** The application URL of the Story. */
  app_url: string;
  /** The name of the entity referenced. */
  name: string;
  /** If the referenced entity is a Story, either "bug", "chore", or "feature". */
  story_type: "feature" | "chore" | "bug";
  /** The Story's Parent ID (only applicable if Story is a Sub-task) */
  parent_story_id?: number;
};

/** A reference to a Story Task. */
export type HistoryReferenceStoryTask = {
  /** The ID of the entity referenced. */
  id: number | string;
  /** The type of entity referenced. */
  entity_type: string;
  /** The description of the Story Task. */
  description: string;
};

/** A references to a Story Workflow State. */
export type HistoryReferenceWorkflowState = {
  /** The ID of the entity referenced. */
  id: number | string;
  /** The type of entity referenced. */
  entity_type: string;
  /** Either "backlog", "unstarted", "started", or "done". */
  type: "started" | "backlog" | "unstarted" | "done";
  /** The name of the entity referenced. */
  name: string;
};

/** Icons are used to attach images to Groups, Workspaces, Members, and Loading screens in the Shortcut web application. */
export type Icon = {
  /** A string description of this resource. */
  entity_type: string;
  /** The unique ID of the Icon. */
  id: string;
  /** The time/date that the Icon was created. */
  created_at: string;
  /** The time/date that the Icon was updated. */
  updated_at: string;
  /** The URL of the Icon. */
  url: string;
};

/** The Identity of the VCS user that authored the Commit. */
export type Identity = {
  /** A string description of this resource. */
  entity_type: string;
  /** This is your login in VCS. */
  name: string | null;
  /** The service this Identity is for. */
  type: "slack" | "github" | "gitlab" | "bitbucket" | null;
};

/** An Iteration is a defined, time-boxed period of development for a collection of Stories. See https://help.shortcut.com/hc/en-us/articles/360028953452-Iterations-Overview for more information. */
export type Iteration = {
  /** The Shortcut application url for the Iteration. */
  app_url: string;
  /** The description of the iteration. */
  description: string;
  /** A string description of this resource */
  entity_type: string;
  /** An array of labels attached to the iteration. */
  labels: (Label)[];
  /** `Deprecated:` use `member_mention_ids`. */
  mention_ids: (string)[];
  /** An array of Member IDs that have been mentioned in the Story description. */
  member_mention_ids: (string)[];
  /** An array containing Group IDs and Group-owned story counts for the Iteration's associated groups. */
  associated_groups: (IterationAssociatedGroup)[];
  /** The name of the iteration. */
  name: string;
  global_id: string;
  /** An array of label ids attached to the iteration. */
  label_ids: (number)[];
  /** The instant when this iteration was last updated. */
  updated_at: string;
  /** An array of Group IDs that have been mentioned in the Story description. */
  group_mention_ids: (string)[];
  /** The date this iteration ends. */
  end_date: string;
  /** An array of UUIDs for any Members listed as Followers. */
  follower_ids: (string)[];
  /** An array of UUIDs for any Groups you want to add as Followers. Currently, only one Group association is presented in our web UI. */
  group_ids: (string)[];
  /** The date this iteration begins. */
  start_date: string;
  /** The status of the iteration. Values are either "unstarted", "started", or "done". */
  status: string;
  /** The ID of the iteration. */
  id: number;
  stats: IterationStats;
  /** The instant when this iteration was created. */
  created_at: string;
};

export type IterationAssociatedGroup = {
  /** The Group ID of the associated group. */
  group_id: string;
  /** The number of stories this Group owns in the Iteration. */
  associated_stories_count?: number;
};

/** The results of the Iteration search query. */
export type IterationSearchResults = {
  /** The total number of matches for the search query. The first 1000 matches can be paged through via the API. */
  total: number;
  /** A list of search results. */
  data: (IterationSlim)[];
  /** The URL path and query string for the next page of search results. */
  next: string | null;
};

/** IterationSlim represents the same resource as an Iteration, but is more light-weight. Use the [Get Iteration](#Get-Iteration) endpoint to fetch the unabridged payload for an Iteration. */
export type IterationSlim = {
  /** The Shortcut application url for the Iteration. */
  app_url: string;
  /** A string description of this resource */
  entity_type: string;
  /** An array of labels attached to the iteration. */
  labels: (Label)[];
  /** `Deprecated:` use `member_mention_ids`. */
  mention_ids: (string)[];
  /** An array of Member IDs that have been mentioned in the Story description. */
  member_mention_ids: (string)[];
  /** An array containing Group IDs and Group-owned story counts for the Iteration's associated groups. */
  associated_groups: (IterationAssociatedGroup)[];
  /** The name of the iteration. */
  name: string;
  global_id: string;
  /** An array of label ids attached to the iteration. */
  label_ids: (number)[];
  /** The instant when this iteration was last updated. */
  updated_at: string;
  /** An array of Group IDs that have been mentioned in the Story description. */
  group_mention_ids: (string)[];
  /** The date this iteration ends. */
  end_date: string;
  /** An array of UUIDs for any Members listed as Followers. */
  follower_ids: (string)[];
  /** An array of UUIDs for any Groups you want to add as Followers. Currently, only one Group association is presented in our web UI. */
  group_ids: (string)[];
  /** The date this iteration begins. */
  start_date: string;
  /** The status of the iteration. Values are either "unstarted", "started", or "done". */
  status: string;
  /** The ID of the iteration. */
  id: number;
  stats: IterationStats;
  /** The instant when this iteration was created. */
  created_at: string;
};

/** A group of calculated values for this Iteration. */
export type IterationStats = {
  /** The total number of completed points in this Iteration. */
  num_points_done: number;
  /** The total number of documents related to an Iteration */
  num_related_documents: number;
  /** The average cycle time (in seconds) of completed stories in this Iteration. */
  average_cycle_time?: number;
  /** The total number of unstarted Stories in this Iteration. */
  num_stories_unstarted: number;
  /** The total number of started points in this Iteration. */
  num_points_started: number;
  /** The total number of unstarted points in this Iteration. */
  num_points_unstarted: number;
  /** The total number of started Stories in this Iteration. */
  num_stories_started: number;
  /** The total number of Stories with no point estimate. */
  num_stories_unestimated: number;
  /** The total number of backlog Stories in this Iteration. */
  num_stories_backlog: number;
  /** The average lead time (in seconds) of completed stories in this Iteration. */
  average_lead_time?: number;
  /** The total number of backlog points in this Iteration. */
  num_points_backlog: number;
  /** The total number of points in this Iteration. */
  num_points: number;
  /** The total number of done Stories in this Iteration. */
  num_stories_done: number;
};

export type KeyResult = {
  /** The ID of the Key Result. */
  id: string;
  /** The name of the Key Result. */
  name: string;
  /** The Objective to which this Key Result belongs. */
  objective_id: number;
  /** The type of the Key Result (numeric, percent, or boolean). */
  type: "percent" | "boolean" | "numeric";
  initial_observed_value: KeyResultValue;
  current_observed_value: KeyResultValue;
  current_target_value: KeyResultValue;
  /** The integer percentage of progress toward completion of the Key Result. */
  progress: number;
};

/** The starting value of the Key Result. */
export type KeyResultValue = {
  /** The numeric value, as a decimal string. No more than two decimal places are allowed. */
  numeric_value?: string;
  /** The boolean value. */
  boolean_value?: boolean;
};

/** A Label can be used to associate and filter Stories and Epics, and also create new Workspaces. */
export type Label = {
  /** The Shortcut application url for the Label. */
  app_url: string;
  /** The description of the Label. */
  description: string | null;
  /** A true/false boolean indicating if the Label has been archived. */
  archived: boolean;
  /** A string description of this resource. */
  entity_type: string;
  /** The hex color to be displayed with the Label (for example, "#ff0000"). */
  color: string | null;
  /** The name of the Label. */
  name: string;
  global_id: string;
  /** The time/date that the Label was updated. */
  updated_at: string | null;
  /** This field can be set to another unique ID. In the case that the Label has been imported from another tool, the ID in the other tool can be indicated here. */
  external_id: string | null;
  /** The unique ID of the Label. */
  id: number;
  stats?: LabelStats;
  /** The time/date that the Label was created. */
  created_at: string | null;
};

/** A Label can be used to associate and filter Stories and Epics, and also create new Workspaces. A slim Label does not include aggregate stats. Fetch the Label using the labels endpoint to retrieve them. */
export type LabelSlim = {
  /** The Shortcut application url for the Label. */
  app_url: string;
  /** The description of the Label. */
  description: string | null;
  /** A true/false boolean indicating if the Label has been archived. */
  archived: boolean;
  /** A string description of this resource. */
  entity_type: string;
  /** The hex color to be displayed with the Label (for example, "#ff0000"). */
  color: string | null;
  /** The name of the Label. */
  name: string;
  global_id: string;
  /** The time/date that the Label was updated. */
  updated_at: string | null;
  /** This field can be set to another unique ID. In the case that the Label has been imported from another tool, the ID in the other tool can be indicated here. */
  external_id: string | null;
  /** The unique ID of the Label. */
  id: number;
  /** The time/date that the Label was created. */
  created_at: string | null;
};

/** A group of calculated values for this Label. This is not included if the slim? flag is set to true for the List Labels endpoint. */
export type LabelStats = {
  /** The total number of Documents associated this Label. */
  num_related_documents: number;
  /** The total number of Epics with this Label. */
  num_epics: number;
  /** The total number of stories unstarted Stories with this Label. */
  num_stories_unstarted: number;
  /** The total number of Stories with this Label. */
  num_stories_total: number;
  /** The number of unstarted epics associated with this label. */
  num_epics_unstarted: number;
  /** The number of in progress epics associated with this label. */
  num_epics_in_progress: number;
  /** The total number of unstarted points with this Label. */
  num_points_unstarted: number;
  /** The total number of Stories with no point estimate with this Label. */
  num_stories_unestimated: number;
  /** The total number of in-progress points with this Label. */
  num_points_in_progress: number;
  /** The total number of Epics associated with this Label. */
  num_epics_total: number;
  /** The total number of completed Stories with this Label. */
  num_stories_completed: number;
  /** The total number of completed points with this Label. */
  num_points_completed: number;
  /** The total number of stories backlog Stories with this Label. */
  num_stories_backlog: number;
  /** The total number of points with this Label. */
  num_points_total: number;
  /** The total number of in-progress Stories with this Label. */
  num_stories_in_progress: number;
  /** The total number of backlog points with this Label. */
  num_points_backlog: number;
  /** The number of completed Epics associated with this Label. */
  num_epics_completed: number;
};

export type LinkSubTaskParams = {
  /** The ID of the story to link as a sub-task of the parent story */
  story_id: number;
};

/** Linked files are stored on a third-party website and linked to one or more Stories. Shortcut currently supports linking files from Google Drive, Dropbox, Box, and by URL. */
export type LinkedFile = {
  /** The description of the file. */
  description: string | null;
  /** A string description of this resource. */
  entity_type: string;
  /** The IDs of the stories this file is attached to. */
  story_ids: (number)[];
  /** `Deprecated:` use `member_mention_ids`. */
  mention_ids: (string)[];
  /** The members that are mentioned in the description of the file. */
  member_mention_ids: (string)[];
  /** The name of the linked file. */
  name: string;
  /** The URL of the file thumbnail, if the integration provided it. */
  thumbnail_url: string | null;
  /** The integration type (e.g. google, dropbox, box). */
  type: string;
  /** The filesize, if the integration provided it. */
  size: number | null;
  /** The UUID of the member that uploaded the file. */
  uploader_id: string;
  /** The content type of the image (e.g. txt/plain). */
  content_type: string | null;
  /** The time/date the LinkedFile was updated. */
  updated_at: string;
  /** The groups that are mentioned in the description of the file. */
  group_mention_ids: (string)[];
  /** The unique identifier for the file. */
  id: number;
  /** The URL of the file. */
  url: string;
  /** The time/date the LinkedFile was created. */
  created_at: string;
};

/** Details about an individual user within the Workspace. */
export type Member = {
  /** The Member's role in the Workspace. */
  role: string;
  /** A string description of this resource. */
  entity_type: string;
  /** True/false boolean indicating whether the Member has been disabled within the Workspace. */
  disabled: boolean;
  global_id: string;
  /** The user state, one of partial, full, disabled, or imported.  A partial user is disabled, has no means to log in, and is not an import user.  A full user is enabled and has a means to log in.  A disabled user is disabled and has a means to log in.  An import user is disabled, has no means to log in, and is marked as an import user. */
  state: "partial" | "full" | "disabled" | "imported";
  /** The time/date the Member was last updated. */
  updated_at: string | null;
  /** Whether this member was created as a placeholder entity. */
  created_without_invite: boolean;
  /** The Member's group ids */
  group_ids: (string)[];
  /** The Member's ID in Shortcut. */
  id: string;
  /** Only set for agents. The installation id associated with this agent. */
  installation_id?: string;
  profile: Profile;
  /** The time/date the Member was created. */
  created_at: string | null;
  /** The id of the member that replaces this one when merged. */
  replaced_by?: string;
};

export type MemberInfo = {
  id: string;
  is_owner: boolean;
  mention_name: string;
  name: string;
  role: string;
  workspace2: BasicWorkspaceInfo;
  organization2: MemberInfoOrganization2;
};

export type MemberInfoOrganization2 = {
  id: string;
};

/** (Deprecated) A Milestone is a collection of Epics that represent a release or some other large initiative that you are working on. Milestones have become Objectives, so you should use Objective-related API resources instead of Milestone ones. */
export type Milestone = {
  /** The Shortcut application url for the Milestone. */
  app_url: string;
  /** The Milestone's description. */
  description: string;
  /** A boolean indicating whether the Milestone has been archived or not. */
  archived: boolean;
  /** A true/false boolean indicating if the Milestone has been started. */
  started: boolean;
  /** A string description of this resource. */
  entity_type: string;
  /** A manual override for the time/date the Milestone was completed. */
  completed_at_override: string | null;
  /** The time/date the Milestone was started. */
  started_at: string | null;
  /** The time/date the Milestone was completed. */
  completed_at: string | null;
  /** The name of the Milestone. */
  name: string;
  global_id: string;
  /** A true/false boolean indicating if the Milestone has been completed. */
  completed: boolean;
  /** The workflow state that the Milestone is in. */
  state: string;
  /** A manual override for the time/date the Milestone was started. */
  started_at_override: string | null;
  /** The time/date the Milestone was updated. */
  updated_at: string;
  /** An array of Categories attached to the Milestone. */
  categories: (Category)[];
  /** The unique ID of the Milestone. */
  id: number;
  /** The IDs of the Key Results associated with the Objective. */
  key_result_ids: (string)[];
  /** A number representing the position of the Milestone in relation to every other Milestone within the Workspace. */
  position: number;
  stats: MilestoneStats;
  /** The time/date the Milestone was created. */
  created_at: string;
};

/** A group of calculated values for this Milestone. */
export type MilestoneStats = {
  /** The average cycle time (in seconds) of completed stories in this Milestone. */
  average_cycle_time?: number;
  /** The average lead time (in seconds) of completed stories in this Milestone. */
  average_lead_time?: number;
  /** The number of related documents to this Milestone. */
  num_related_documents: number;
};

/** An Objective is a collection of Epics that represent a release or some other large initiative that you are working on. */
export type Objective = {
  /** The Shortcut application url for the Objective. */
  app_url: string;
  /** The Objective's description. */
  description: string;
  /** A boolean indicating whether the Objective has been archived or not. */
  archived: boolean;
  /** A true/false boolean indicating if the Objective has been started. */
  started: boolean;
  /** A string description of this resource. */
  entity_type: string;
  /** A manual override for the time/date the Objective was completed. */
  completed_at_override: string | null;
  /** The time/date the Objective was started. */
  started_at: string | null;
  /** The time/date the Objective was completed. */
  completed_at: string | null;
  /** The name of the Objective. */
  name: string;
  global_id: string;
  /** A true/false boolean indicating if the Objectivehas been completed. */
  completed: boolean;
  /** The workflow state that the Objective is in. */
  state: string;
  /** A manual override for the time/date the Objective was started. */
  started_at_override: string | null;
  /** The time/date the Objective was updated. */
  updated_at: string;
  /** An array of Categories attached to the Objective. */
  categories: (Category)[];
  /** The unique ID of the Objective. */
  id: number;
  /** The IDs of the Key Results associated with the Objective. */
  key_result_ids: (string)[];
  /** A number representing the position of the Objective in relation to every other Objective within the Workspace. */
  position: number;
  stats: ObjectiveStats;
  /** The time/date the Objective was created. */
  created_at: string;
};

/** A Milestone in search results. This is typed differently from Milestone because the details=slim search argument will omit some fields. */
export type ObjectiveSearchResult = {
  /** The Shortcut application url for the Milestone. */
  app_url: string;
  /** The Milestone's description. */
  description?: string;
  /** A boolean indicating whether the Milestone has been archived or not. */
  archived: boolean;
  /** A true/false boolean indicating if the Milestone has been started. */
  started: boolean;
  /** A string description of this resource. */
  entity_type: string;
  /** A manual override for the time/date the Milestone was completed. */
  completed_at_override: string | null;
  /** The time/date the Milestone was started. */
  started_at: string | null;
  /** The time/date the Milestone was completed. */
  completed_at: string | null;
  /** The name of the Milestone. */
  name: string;
  global_id: string;
  /** A true/false boolean indicating if the Milestone has been completed. */
  completed: boolean;
  /** The workflow state that the Milestone is in. */
  state: string;
  /** A manual override for the time/date the Milestone was started. */
  started_at_override: string | null;
  /** The time/date the Milestone was updated. */
  updated_at: string;
  /** An array of Categories attached to the Milestone. */
  categories: (Category)[];
  /** The unique ID of the Milestone. */
  id: number;
  /** The IDs of the Key Results associated with the Objective. */
  key_result_ids: (string)[];
  /** A number representing the position of the Milestone in relation to every other Milestone within the Workspace. */
  position: number;
  stats: MilestoneStats;
  /** The time/date the Milestone was created. */
  created_at: string;
};

/** The results of the Objective search query. */
export type ObjectiveSearchResults = {
  /** The total number of matches for the search query. The first 1000 matches can be paged through via the API. */
  total: number;
  /** A list of search results. */
  data: (ObjectiveSearchResult)[];
  /** The URL path and query string for the next page of search results. */
  next: string | null;
};

/** A group of calculated values for this Objective. */
export type ObjectiveStats = {
  /** The average cycle time (in seconds) of completed stories in this Objective. */
  average_cycle_time?: number;
  /** The average lead time (in seconds) of completed stories in this Objective. */
  average_lead_time?: number;
  /** The number of related documents to this Objective. */
  num_related_documents: number;
};

/** A group of Member profile details. */
export type Profile = {
  /** A string description of this resource. */
  entity_type: string;
  /** A true/false boolean indicating whether the Member has been deactivated within Shortcut. */
  deactivated: boolean;
  /** If Two Factor Authentication is activated for this User. */
  two_factor_auth_activated?: boolean;
  /** The Member's username within the Organization. */
  mention_name: string;
  /** For an Agent: whether it may be @-mentioned in comments and descriptions. */
  is_mentionable?: boolean;
  /** The Member's name within the Organization. */
  name: string | null;
  /** Whether this profile is an Agent/Bot user. */
  is_agent?: boolean;
  /** This is the gravatar hash associated with email_address. */
  gravatar_hash: string | null;
  /** The unique identifier of the profile. */
  id: string;
  display_icon: Icon;
  /** A boolean indicating whether this profile is an owner at their associated organization. */
  is_owner: boolean;
  /** For an Agent: whether it may be set as an owner on Stories and Epics. */
  is_assignable?: boolean;
  /** The primary email address of the Member with the Organization. */
  email_address: string | null;
};

/** Projects typically map to teams (such as Frontend, Backend, Mobile, Devops, etc) but can represent any open-ended product, component, or initiative. */
export type Project = {
  /** The Shortcut application url for the Project. */
  app_url: string;
  /** The description of the Project. */
  description: string | null;
  /** True/false boolean indicating whether the Project is in an Archived state. */
  archived: boolean;
  /** A string description of this resource. */
  entity_type: string;
  /** The number of days before the thermometer appears in the Story summary. */
  days_to_thermometer: number;
  /** The color associated with the Project in the Shortcut member interface. */
  color: string | null;
  /** The ID of the workflow the project belongs to. */
  workflow_id: number;
  /** The name of the Project */
  name: string;
  /** The Global ID of the Project. */
  global_id: string;
  /** The date at which the Project was started. */
  start_time: string;
  /** The time/date that the Project was last updated. */
  updated_at: string | null;
  /** An array of UUIDs for any Members listed as Followers. */
  follower_ids: (string)[];
  /** This field can be set to another unique ID. In the case that the Project has been imported from another tool, the ID in the other tool can be indicated here. */
  external_id: string | null;
  /** The unique ID of the Project. */
  id: number;
  /** Configuration to enable or disable thermometers in the Story summary. */
  show_thermometer: boolean;
  /** The ID of the team the project belongs to. */
  team_id: number;
  /** The number of weeks per iteration in this Project. */
  iteration_length: number;
  /** The Project abbreviation used in Story summaries. Should be kept to 3 characters at most. */
  abbreviation: string | null;
  stats: ProjectStats;
  /** The time/date that the Project was created. */
  created_at: string | null;
};

/** A group of calculated values for this Project. */
export type ProjectStats = {
  /** The total number of stories in this Project. */
  num_stories: number;
  /** The total number of points in this Project. */
  num_points: number;
  /** The total number of documents related to this Project */
  num_related_documents: number;
};

/** Corresponds to a VCS Pull Request attached to a Shortcut story. */
export type PullRequest = {
  /** A string description of this resource. */
  entity_type: string;
  /** True/False boolean indicating whether the VCS pull request has been closed. */
  closed: boolean;
  /** True/False boolean indicating whether the VCS pull request has been merged. */
  merged: boolean;
  /** Number of lines added in the pull request, according to VCS. */
  num_added: number;
  /** The ID of the branch for the particular pull request. */
  branch_id: number;
  /** An array of Story ids that have Pull Requests that change at least one of the same lines this Pull Request changes. */
  overlapping_stories?: (number)[];
  /** The pull request's unique number ID in VCS. */
  number: number;
  /** The name of the branch for the particular pull request. */
  branch_name: string;
  /** The name of the target branch for the particular pull request. */
  target_branch_name: string;
  /** The number of commits on the pull request. */
  num_commits: number | null;
  /** The title of the pull request. */
  title: string;
  /** The time/date the pull request was created. */
  updated_at: string;
  /** Boolean indicating that the Pull Request has Stories that have Pull Requests that change at least one of the same lines this Pull Request changes. */
  has_overlapping_stories: boolean;
  /** True/False boolean indicating whether the VCS pull request is in the draft state. */
  draft: boolean;
  /** The unique ID associated with the pull request in Shortcut. */
  id: number;
  /** An array of PullRequestLabels attached to the PullRequest. */
  vcs_labels?: (PullRequestLabel)[] | null;
  /** The URL for the pull request. */
  url: string;
  /** Number of lines removed in the pull request, according to VCS. */
  num_removed: number;
  /** The status of the review for the pull request. */
  review_status?: string;
  /** Number of lines modified in the pull request, according to VCS. */
  num_modified: number | null;
  /** The status of the Continuous Integration workflow for the pull request. */
  build_status?: string;
  /** The ID of the target branch for the particular pull request. */
  target_branch_id: number;
  /** The ID of the repository for the particular pull request. */
  repository_id: number;
  /** The time/date the pull request was created. */
  created_at: string;
};

/** Corresponds to a VCS Label associated with a Pull Request. */
export type PullRequestLabel = {
  /** A string description of this resource. */
  entity_type: string;
  /** The unique ID of the VCS Label. */
  id: number;
  /** The color of the VCS label. */
  color: string;
  /** The description of the VCS label. */
  description?: string | null;
  /** The name of the VCS label. */
  name: string;
};

export type RemoveCustomFieldParams = {
  /** The unique public ID for the CustomField. */
  field_id: string;
};

/** Request parameters for removing a Label from a Shortcut Story. */
export type RemoveLabelParams = {
  /** The name of the new Label to remove. */
  name: string;
};

/** Repository refers to a VCS repository. */
export type Repository = {
  /** A string description of this resource. */
  entity_type: string;
  /** The shorthand name of the VCS repository. */
  name: string | null;
  /** The VCS provider for the Repository. */
  type: "github" | "gitlab" | "bitbucket";
  /** The time/date the Repository was updated. */
  updated_at: string | null;
  /** The VCS unique identifier for the Repository. */
  external_id: string | null;
  /** The ID associated to the VCS repository in Shortcut. */
  id: number | null;
  /** The URL of the Repository. */
  url: string | null;
  /** The full name of the VCS repository. */
  full_name: string | null;
  /** The time/date the Repository was created. */
  created_at: string | null;
};

/** The results of the multi-entity search query. */
export type SearchResults = {
  epics?: EpicSearchResults;
  stories?: StorySearchResults;
  iterations?: IterationSearchResults;
  milestones?: ObjectiveSearchResults;
};

export type SearchStories = {
  /** A true/false boolean indicating whether the Story is in archived state. */
  archived?: boolean;
  /** An array of UUIDs for any Users who may be Owners of the Stories. */
  owner_id?: string | null;
  /** The type of Stories that you want returned. */
  story_type?: "feature" | "chore" | "bug";
  /** The Epic IDs that may be associated with the Stories. */
  epic_ids?: (number)[];
  /** The IDs for the Projects the Stories may be assigned to. */
  project_ids?: (number | null)[];
  /** Stories should have been updated on or before this date. */
  updated_at_end?: string;
  /** Stories should have been completed on or before this date. */
  completed_at_end?: string;
  /** The type of Workflow State the Stories may be in. */
  workflow_state_types?: ("started" | "backlog" | "unstarted" | "done")[];
  /** Stories should have a deadline on or before this date. */
  deadline_end?: string;
  /** Stories should have been created on or after this date. */
  created_at_start?: string;
  /** The Epic IDs that may be associated with the Stories. */
  epic_id?: number | null;
  /** The name of any associated Labels. */
  label_name?: string;
  /** The UUID of any Users who may have requested the Stories. */
  requested_by_id?: string;
  /** The Iteration ID that may be associated with the Stories. */
  iteration_id?: number | null;
  /** The Label IDs that may be associated with the Stories. */
  label_ids?: (number)[];
  /** The Group ID that is associated with the Stories */
  group_id?: string | null;
  /** The unique IDs of the specific Workflow States that the Stories should be in. */
  workflow_state_id?: number;
  /** The Iteration IDs that may be associated with the Stories. */
  iteration_ids?: (number)[];
  /** Stories should have been created on or before this date. */
  created_at_end?: string;
  /** Stories should have a deadline on or after this date. */
  deadline_start?: string;
  /** The Group IDs that are associated with the Stories */
  group_ids?: (string)[];
  /** An array of UUIDs for any Users who may be Owners of the Stories. */
  owner_ids?: (string)[];
  /** An ID or URL that references an external resource. Useful during imports. */
  external_id?: string;
  /** Whether to include the story description in the response. */
  includes_description?: boolean;
  /** The number of estimate points associate with the Stories. */
  estimate?: number;
  /** The IDs for the Projects the Stories may be assigned to. */
  project_id?: number | null;
  /** Stories should have been completed on or after this date. */
  completed_at_start?: string;
  /** Stories should have been updated on or after this date. */
  updated_at_start?: string;
};

/** Stories are the standard unit of work in Shortcut and represent individual features, bugs, and chores. */
export type Story = {
  /** The Shortcut application url for the Story. */
  app_url: string;
  /** The description of the story. */
  description: string;
  /** True if the story has been archived or not. */
  archived: boolean;
  /** A true/false boolean indicating if the Story has been started. */
  started: boolean;
  /** An array of story links attached to the Story. */
  story_links: (TypedStoryLink)[];
  /** A string description of this resource. */
  entity_type: string;
  /** An array of labels attached to the story. */
  labels: (LabelSlim)[];
  /** `Deprecated:` use `member_mention_ids`. */
  mention_ids: (string)[];
  synced_item?: SyncedItem;
  /** An array of Member IDs that have been mentioned in the Story description. */
  member_mention_ids: (string)[];
  /** The type of story (feature, bug, chore). */
  story_type: string;
  /** An array of CustomField value assertions for the story. */
  custom_fields?: (StoryCustomField)[];
  /** An array of linked files attached to the story. */
  linked_files: (LinkedFile)[];
  /** The ID of the workflow the story belongs to. */
  workflow_id: number;
  /** A manual override for the time/date the Story was completed. */
  completed_at_override: string | null;
  /** The time/date the Story was started. */
  started_at: string | null;
  /** The time/date the Story was completed. */
  completed_at: string | null;
  /** The name of the story. */
  name: string;
  global_id: string;
  /** A true/false boolean indicating if the Story has been completed. */
  completed: boolean;
  /** An array of comments attached to the story. */
  comments: (StoryComment)[];
  /** A true/false boolean indicating if the Story is currently a blocker of another story. */
  blocker: boolean;
  /** An array of Git branches attached to the story. */
  branches: (Branch)[];
  /** The ID of the epic the story belongs to. */
  epic_id: number | null;
  /** The ID of the story template used to create this story, or null if not created using a template. */
  story_template_id: string | null;
  /** An array of external links (strings) associated with a Story */
  external_links: (string)[];
  /** The IDs of the iteration the story belongs to. */
  previous_iteration_ids: (number)[];
  /** The ID of the Member that requested the story. */
  requested_by_id: string;
  /** The ID of the iteration the story belongs to. */
  iteration_id: number | null;
  /** The Story IDs of Sub-tasks attached to the Story Field only applicable when Sub-task feature is enabled. */
  sub_task_story_ids?: (number)[];
  /** An array of tasks connected to the story. */
  tasks: (Task)[];
  /** The formatted branch name for this story. */
  formatted_vcs_branch_name?: string | null;
  /** An array of label ids attached to the story. */
  label_ids: (number)[];
  /** A manual override for the time/date the Story was started. */
  started_at_override: string | null;
  /** The ID of the group associated with the story. */
  group_id: string | null;
  /** The ID of the workflow state the story is currently in. */
  workflow_state_id: number;
  /** The time/date the Story was updated. */
  updated_at: string | null;
  /** An array of Pull/Merge Requests attached to the story. */
  pull_requests: (PullRequest)[];
  /** An array of Group IDs that have been mentioned in the Story description. */
  group_mention_ids: (string)[];
  /** An array of UUIDs for any Members listed as Followers. */
  follower_ids: (string)[];
  /** An array of UUIDs of the owners of this story. */
  owner_ids: (string)[];
  /** This field can be set to another unique ID. In the case that the Story has been imported from another tool, the ID in the other tool can be indicated here. */
  external_id: string | null;
  /** The unique ID of the Story. */
  id: number;
  /** The lead time (in seconds) of this story when complete. */
  lead_time?: number;
  /** The ID of the parent story to this story (making this story a sub-task). Field only applicable when Sub-task feature is enabled. */
  parent_story_id?: number | null;
  /** The numeric point estimate of the story. Can also be null, which means unestimated. */
  estimate: number | null;
  /** An array of commits attached to the story. */
  commits: (Commit)[];
  /** An array of files attached to the story. */
  files: (UploadedFile)[];
  /** A number representing the position of the story in relation to every other story in the current project. */
  position: number;
  /** A true/false boolean indicating if the Story is currently blocked. */
  blocked: boolean;
  /** The ID of the project the story belongs to. */
  project_id: number | null;
  /** The due date of the story. */
  deadline: string | null;
  stats: StoryStats;
  /** The cycle time (in seconds) of this story when complete. */
  cycle_time?: number;
  /** The time/date the Story was created. */
  created_at: string;
  /** The time/date the Story was last changed workflow-state. */
  moved_at: string | null;
};

/** A Comment is any note added within the Comment field of a Story. */
export type StoryComment = {
  /** The Shortcut application url for the Comment. */
  app_url: string;
  /** A string description of this resource. */
  entity_type: string;
  /** True/false boolean indicating whether the Comment has been deleted. */
  deleted: boolean;
  /** The ID of the Story on which the Comment appears. */
  story_id: number;
  /** `Deprecated:` use `member_mention_ids`. */
  mention_ids: (string)[];
  /** The unique ID of the Member who is the Comment's author. */
  author_id: string | null;
  /** The unique IDs of the Member who are mentioned in the Comment. */
  member_mention_ids: (string)[];
  /** Marks the comment as a blocker that can be surfaced to permissions or teams mentioned in the comment. Can only be used on a top-level comment. */
  blocker?: boolean;
  /** Whether the Comment is currently the root of a thread that is linked to Slack. */
  linked_to_slack: boolean;
  /** The time/date when the Comment was updated. */
  updated_at: string | null;
  /** The unique IDs of the Group who are mentioned in the Comment. */
  group_mention_ids: (string)[];
  /** This field can be set to another unique ID. In the case that the Comment has been imported from another tool, the ID in the other tool can be indicated here. */
  external_id: string | null;
  /** The ID of the parent Comment this Comment is threaded under. */
  parent_id?: number | null;
  /** The unique ID of the Comment. */
  id: number;
  /** The Comments numerical position in the list from oldest to newest. */
  position: number;
  /** Marks the comment as an unblocker to its  blocker parent. Can only be set on a threaded comment who has a parent with `blocker` set. */
  unblocks_parent?: boolean;
  /** A set of Reactions to this Comment. */
  reactions: (StoryReaction)[];
  /** The time/date when the Comment was created. */
  created_at: string;
  /** The text of the Comment. In the case that the Comment has been deleted, this field can be set to nil. */
  text: string | null;
};

/** A container entity for the attributes this template should populate. */
export type StoryContents = {
  /** The description of the story. */
  description?: string;
  /** A string description of this resource. */
  entity_type?: string;
  /** An array of labels attached to the story. */
  labels?: (LabelSlim)[];
  /** The type of story (feature, bug, chore). */
  story_type?: string;
  /** An array of maps specifying a CustomField ID and CustomFieldEnumValue ID that represents an assertion of some value for a CustomField. */
  custom_fields?: (CustomFieldValueParams)[];
  /** An array of linked files attached to the story. */
  linked_files?: (LinkedFile)[];
  /** The name of the story. */
  name?: string;
  /** The ID of the epic the story belongs to. */
  epic_id?: number;
  /** An array of external links connected to the story. */
  external_links?: (string)[];
  /** An array of maps specifying the sub-tasks to create and link to the story. Field only applicable when Sub-task feature is enabled. */
  sub_tasks?: (CreateSubTaskParams)[];
  /** The ID of the iteration the story belongs to. */
  iteration_id?: number;
  /** An array of tasks connected to the story. */
  tasks?: (StoryContentsTask)[];
  /** An array of label ids attached to the story. */
  label_ids?: (number)[];
  /** The ID of the group to which the story is assigned. */
  group_id?: string;
  /** The ID of the workflow state the story is currently in. */
  workflow_state_id?: number;
  /** An array of UUIDs for any Members listed as Followers. */
  follower_ids?: (string)[];
  /** An array of UUIDs of the owners of this story. */
  owner_ids?: (string)[];
  /** The numeric point estimate of the story. Can also be null, which means unestimated. */
  estimate?: number;
  /** An array of files attached to the story. */
  files?: (UploadedFile)[];
  /** The ID of the project the story belongs to. */
  project_id?: number;
  /** The due date of the story. */
  deadline?: string;
};

export type StoryContentsTask = {
  /** Full text of the Task. */
  description: string;
  /** The number corresponding to the Task's position within a list of Tasks on a Story. */
  position?: number;
  /** True/false boolean indicating whether the Task has been completed. */
  complete?: boolean;
  /** An array of UUIDs of the Owners of this Task. */
  owner_ids?: (string)[];
  /** This field can be set to another unique ID. In the case that the Task has been imported from another tool, the ID in the other tool can be indicated here. */
  external_id?: string | null;
};

export type StoryCustomField = {
  /** The unique public ID for a CustomField. */
  field_id: string;
  /** The unique public ID for a CustomFieldEnumValue. */
  value_id: string;
  /** A string representation of the value, if applicable. */
  value: string;
};

/** Task IDs that have been added or removed from the Story. */
export type StoryHistoryChangeAddsRemovesInt = {
  /** The values that have been added. */
  adds?: (number)[];
  /** The values that have been removed */
  removes?: (number)[];
};

/** Custom Field Enum Value IDs that have been added or removed from the Story. */
export type StoryHistoryChangeAddsRemovesUuid = {
  /** The values that have been added. */
  adds?: (string)[];
  /** The values that have been removed */
  removes?: (string)[];
};

/** True if the Story has archived, otherwise false. */
export type StoryHistoryChangeOldNewBool = {
  /** The old value. */
  old?: boolean;
  /** The new value. */
  new?: boolean;
};

/** The estimate value for the Story */
export type StoryHistoryChangeOldNewInt = {
  /** The old value. */
  old?: number;
  /** The new value. */
  new?: number;
};

/** A timestamp that represents the Story's deadline. */
export type StoryHistoryChangeOldNewStr = {
  /** The old value. */
  old?: string | null;
  /** The new value. */
  new?: string;
};

/** The Team ID for the Story. */
export type StoryHistoryChangeOldNewUuid = {
  /** The old value. */
  old?: string;
  /** The new value. */
  new?: string;
};

/** Story links allow you create semantic relationships between two stories. Relationship types are relates to, blocks / blocked by, and duplicates / is duplicated by. The format is `subject -> link -> object`, or for example "story 5 blocks story 6". */
export type StoryLink = {
  /** A string description of this resource. */
  entity_type: string;
  /** The unique identifier of the Story Link. */
  id: number;
  /** The ID of the subject Story. */
  subject_id: number;
  /** The workflow state of the "subject" story. */
  subject_workflow_state_id: number;
  /** How the subject Story acts on the object Story. This can be "blocks", "duplicates", or "relates to". */
  verb: string;
  /** The ID of the object Story. */
  object_id: number;
  /** The time/date when the Story Link was created. */
  created_at: string;
  /** The time/date when the Story Link was last updated. */
  updated_at: string;
};

/** Emoji reaction on a comment. */
export type StoryReaction = {
  /** Emoji text of the reaction. */
  emoji: string;
  /** Permissions who have reacted with this. */
  permission_ids: (string)[];
};

/** A Story in search results. This is typed differently from Story because the details=slim search argument will omit some fields. */
export type StorySearchResult = {
  /** The Shortcut application url for the Story. */
  app_url: string;
  /** The description of the story. */
  description?: string;
  /** True if the story has been archived or not. */
  archived: boolean;
  /** A true/false boolean indicating if the Story has been started. */
  started: boolean;
  /** An array of story links attached to the Story. */
  story_links: (TypedStoryLink)[];
  /** A string description of this resource. */
  entity_type: string;
  /** An array of labels attached to the story. */
  labels: (LabelSlim)[];
  /** An array of IDs of Tasks attached to the story. */
  task_ids?: (number)[];
  /** `Deprecated:` use `member_mention_ids`. */
  mention_ids: (string)[];
  synced_item?: SyncedItem;
  /** An array of Member IDs that have been mentioned in the Story description. */
  member_mention_ids: (string)[];
  /** The type of story (feature, bug, chore). */
  story_type: string;
  /** An array of CustomField value assertions for the story. */
  custom_fields?: (StoryCustomField)[];
  /** An array of linked files attached to the story. */
  linked_files?: (LinkedFile)[];
  /** An array of IDs of Files attached to the story. */
  file_ids?: (number)[];
  /** The number of tasks on the story which are complete. */
  num_tasks_completed?: number;
  /** The ID of the workflow the story belongs to. */
  workflow_id: number;
  /** A manual override for the time/date the Story was completed. */
  completed_at_override: string | null;
  /** The time/date the Story was started. */
  started_at: string | null;
  /** The time/date the Story was completed. */
  completed_at: string | null;
  /** The name of the story. */
  name: string;
  global_id: string;
  /** A true/false boolean indicating if the Story has been completed. */
  completed: boolean;
  /** An array of comments attached to the story. */
  comments?: (StoryComment)[];
  /** A true/false boolean indicating if the Story is currently a blocker of another story. */
  blocker: boolean;
  /** An array of Git branches attached to the story. */
  branches?: (Branch)[];
  /** The ID of the epic the story belongs to. */
  epic_id: number | null;
  /** The ID of the story template used to create this story, or null if not created using a template. */
  story_template_id: string | null;
  /** An array of external links (strings) associated with a Story */
  external_links: (string)[];
  /** The IDs of the iteration the story belongs to. */
  previous_iteration_ids: (number)[];
  /** The ID of the Member that requested the story. */
  requested_by_id: string;
  /** The ID of the iteration the story belongs to. */
  iteration_id: number | null;
  /** The Story IDs of Sub-tasks attached to the Story Field only applicable when Sub-task feature is enabled. */
  sub_task_story_ids?: (number)[];
  /** An array of tasks connected to the story. */
  tasks?: (Task)[];
  /** The formatted branch name for this story. */
  formatted_vcs_branch_name?: string | null;
  /** An array of label ids attached to the story. */
  label_ids: (number)[];
  /** A manual override for the time/date the Story was started. */
  started_at_override: string | null;
  /** The ID of the group associated with the story. */
  group_id: string | null;
  /** The ID of the workflow state the story is currently in. */
  workflow_state_id: number;
  /** The time/date the Story was updated. */
  updated_at: string | null;
  /** An array of Pull/Merge Requests attached to the story. */
  pull_requests?: (PullRequest)[];
  /** An array of Group IDs that have been mentioned in the Story description. */
  group_mention_ids: (string)[];
  /** An array of UUIDs for any Members listed as Followers. */
  follower_ids: (string)[];
  /** An array of UUIDs of the owners of this story. */
  owner_ids: (string)[];
  /** This field can be set to another unique ID. In the case that the Story has been imported from another tool, the ID in the other tool can be indicated here. */
  external_id: string | null;
  /** The unique ID of the Story. */
  id: number;
  /** The lead time (in seconds) of this story when complete. */
  lead_time?: number;
  /** The ID of the parent story to this story (making this story a sub-task). Field only applicable when Sub-task feature is enabled. */
  parent_story_id?: number | null;
  /** The numeric point estimate of the story. Can also be null, which means unestimated. */
  estimate: number | null;
  /** An array of commits attached to the story. */
  commits?: (Commit)[];
  /** An array of files attached to the story. */
  files?: (UploadedFile)[];
  /** A number representing the position of the story in relation to every other story in the current project. */
  position: number;
  /** A true/false boolean indicating if the Story is currently blocked. */
  blocked: boolean;
  /** The ID of the project the story belongs to. */
  project_id: number | null;
  /** An array of IDs of LinkedFiles attached to the story. */
  linked_file_ids?: (number)[];
  /** The due date of the story. */
  deadline: string | null;
  stats: StoryStats;
  /** An array of IDs of Comments attached to the story. */
  comment_ids?: (number)[];
  /** The cycle time (in seconds) of this story when complete. */
  cycle_time?: number;
  /** The time/date the Story was created. */
  created_at: string;
  /** The time/date the Story was last changed workflow-state. */
  moved_at: string | null;
};

/** The results of the Story search query. */
export type StorySearchResults = {
  /** The total number of matches for the search query. The first 1000 matches can be paged through via the API. */
  total: number;
  /** A list of search results. */
  data: (StorySearchResult)[];
  /** The URL path and query string for the next page of search results. */
  next: string | null;
};

/** StorySlim represents the same resource as a Story, but is more light-weight. For certain fields it provides ids rather than full resources (e.g., `comment_ids` and `file_ids`) and it also excludes certain aggregate values (e.g., `cycle_time`). The `description` field can be optionally included. Use the [Get Story](#Get-Story) endpoint to fetch the unabridged payload for a Story. */
export type StorySlim = {
  /** The Shortcut application url for the Story. */
  app_url: string;
  /** The description of the Story. */
  description?: string;
  /** True if the story has been archived or not. */
  archived: boolean;
  /** A true/false boolean indicating if the Story has been started. */
  started: boolean;
  /** An array of story links attached to the Story. */
  story_links: (TypedStoryLink)[];
  /** A string description of this resource. */
  entity_type: string;
  /** An array of labels attached to the story. */
  labels: (LabelSlim)[];
  /** An array of IDs of Tasks attached to the story. */
  task_ids: (number)[];
  /** `Deprecated:` use `member_mention_ids`. */
  mention_ids: (string)[];
  synced_item?: SyncedItem;
  /** An array of Member IDs that have been mentioned in the Story description. */
  member_mention_ids: (string)[];
  /** The type of story (feature, bug, chore). */
  story_type: string;
  /** An array of CustomField value assertions for the story. */
  custom_fields?: (StoryCustomField)[];
  /** An array of IDs of Files attached to the story. */
  file_ids: (number)[];
  /** The number of tasks on the story which are complete. */
  num_tasks_completed: number;
  /** The ID of the workflow the story belongs to. */
  workflow_id: number;
  /** A manual override for the time/date the Story was completed. */
  completed_at_override: string | null;
  /** The time/date the Story was started. */
  started_at: string | null;
  /** The time/date the Story was completed. */
  completed_at: string | null;
  /** The name of the story. */
  name: string;
  global_id: string;
  /** A true/false boolean indicating if the Story has been completed. */
  completed: boolean;
  /** A true/false boolean indicating if the Story is currently a blocker of another story. */
  blocker: boolean;
  /** The ID of the epic the story belongs to. */
  epic_id: number | null;
  /** The ID of the story template used to create this story, or null if not created using a template. */
  story_template_id: string | null;
  /** An array of external links (strings) associated with a Story */
  external_links: (string)[];
  /** The IDs of the iteration the story belongs to. */
  previous_iteration_ids: (number)[];
  /** The ID of the Member that requested the story. */
  requested_by_id: string;
  /** The ID of the iteration the story belongs to. */
  iteration_id: number | null;
  /** The Story IDs of Sub-tasks attached to the Story Field only applicable when Sub-task feature is enabled. */
  sub_task_story_ids?: (number)[];
  /** The formatted branch name for this story. */
  formatted_vcs_branch_name?: string | null;
  /** An array of label ids attached to the story. */
  label_ids: (number)[];
  /** A manual override for the time/date the Story was started. */
  started_at_override: string | null;
  /** The ID of the group associated with the story. */
  group_id: string | null;
  /** The ID of the workflow state the story is currently in. */
  workflow_state_id: number;
  /** The time/date the Story was updated. */
  updated_at: string | null;
  /** An array of Group IDs that have been mentioned in the Story description. */
  group_mention_ids: (string)[];
  /** An array of UUIDs for any Members listed as Followers. */
  follower_ids: (string)[];
  /** An array of UUIDs of the owners of this story. */
  owner_ids: (string)[];
  /** This field can be set to another unique ID. In the case that the Story has been imported from another tool, the ID in the other tool can be indicated here. */
  external_id: string | null;
  /** The unique ID of the Story. */
  id: number;
  /** The lead time (in seconds) of this story when complete. */
  lead_time?: number;
  /** The ID of the parent story to this story (making this story a sub-task). Field only applicable when Sub-task feature is enabled. */
  parent_story_id?: number | null;
  /** The numeric point estimate of the story. Can also be null, which means unestimated. */
  estimate: number | null;
  /** A number representing the position of the story in relation to every other story in the current project. */
  position: number;
  /** A true/false boolean indicating if the Story is currently blocked. */
  blocked: boolean;
  /** The ID of the project the story belongs to. */
  project_id: number | null;
  /** An array of IDs of LinkedFiles attached to the story. */
  linked_file_ids: (number)[];
  /** The due date of the story. */
  deadline: string | null;
  stats: StoryStats;
  /** An array of IDs of Comments attached to the story. */
  comment_ids: (number)[];
  /** The cycle time (in seconds) of this story when complete. */
  cycle_time?: number;
  /** The time/date the Story was created. */
  created_at: string;
  /** The time/date the Story was last changed workflow-state. */
  moved_at: string | null;
};

/** The stats object for Stories */
export type StoryStats = {
  /** The number of documents related to this Story. */
  num_related_documents: number;
};

/** The synced item for the story. */
export type SyncedItem = {
  /** The id used to reference an external entity. */
  external_id: string;
  /** The url to the external entity. */
  url: string;
};

/** A Task on a Story. */
export type Task = {
  /** Full text of the Task. */
  description: string;
  /** A string description of this resource. */
  entity_type: string;
  /** The unique identifier of the parent Story. */
  story_id: number;
  /** `Deprecated:` use `member_mention_ids`. */
  mention_ids: (string)[];
  /** An array of UUIDs of Members mentioned in this Task. */
  member_mention_ids: (string)[];
  /** The time/date the Task was completed. */
  completed_at: string | null;
  global_id: string;
  /** The time/date the Task was updated. */
  updated_at: string | null;
  /** An array of UUIDs of Groups mentioned in this Task. */
  group_mention_ids: (string)[];
  /** An array of UUIDs of the Owners of this Task. */
  owner_ids: (string)[];
  /** This field can be set to another unique ID. In the case that the Task has been imported from another tool, the ID in the other tool can be indicated here. */
  external_id: string | null;
  /** The unique ID of the Task. */
  id: number;
  /** The number corresponding to the Task's position within a list of Tasks on a Story. */
  position: number;
  /** True/false boolean indicating whether the Task has been completed. */
  complete: boolean;
  /** The time/date the Task was created. */
  created_at: string;
};

/** Comments associated with Epic Discussions. */
export type ThreadedComment = {
  /** The Shortcut application url for the Comment. */
  app_url: string;
  /** A string description of this resource. */
  entity_type: string;
  /** True/false boolean indicating whether the Comment is deleted. */
  deleted: boolean;
  /** `Deprecated:` use `member_mention_ids`. */
  mention_ids: (string)[];
  /** The unique ID of the Member that authored the Comment. */
  author_id: string;
  /** An array of Member IDs that have been mentioned in this Comment. */
  member_mention_ids: (string)[];
  /** A nested array of threaded comments. */
  comments: (ThreadedComment)[];
  /** The time/date the Comment was updated. */
  updated_at: string;
  /** An array of Group IDs that have been mentioned in this Comment. */
  group_mention_ids: (string)[];
  /** This field can be set to another unique ID. In the case that the Comment has been imported from another tool, the ID in the other tool can be indicated here. */
  external_id: string | null;
  /** The unique ID of the Comment. */
  id: number;
  /** The time/date the Comment was created. */
  created_at: string;
  /** The text of the Comment. */
  text: string;
};

/** The type of Story Link. The string can be subject or object. */
export type TypedStoryLink = {
  /** A string description of this resource. */
  entity_type: string;
  /** The ID of the object Story. */
  object_id: number;
  /** How the subject Story acts on the object Story. This can be "blocks", "duplicates", or "relates to". */
  verb: string;
  /** This indicates whether the Story is the subject or object in the Story Link. */
  type: string;
  /** The time/date when the Story Link was last updated. */
  updated_at: string;
  /** The unique identifier of the Story Link. */
  id: number;
  /** The ID of the subject Story. */
  subject_id: number;
  /** The workflow state of the "subject" story. */
  subject_workflow_state_id: number;
  /** The time/date when the Story Link was created. */
  created_at: string;
};

export type UpdateCategory = {
  /** The new name of the Category. */
  name?: string;
  /** The hex color to be displayed with the Category (for example, "#ff0000"). */
  color?: string | null;
  /** A true/false boolean indicating if the Category has been archived. */
  archived?: boolean;
};

export type UpdateComment = {
  /** The updated comment text. */
  text: string;
};

export type UpdateCustomField = {
  /** Indicates whether the Field is enabled for the Workspace. Only enabled fields can be applied to Stories. */
  enabled?: boolean;
  /** A collection of objects representing reporting periods for years. */
  name?: string;
  /** A collection of EnumValue objects representing the values in the domain of some Custom Field. */
  values?: (UpdateCustomFieldEnumValue)[];
  /** A frontend-controlled string that represents the icon for this custom field. */
  icon_set_identifier?: string;
  /** A description of the purpose of this field. */
  description?: string;
  /** The ID of the CustomField we want to move this CustomField before. */
  before_id?: string;
  /** The ID of the CustomField we want to move this CustomField after. */
  after_id?: string;
};

export type UpdateCustomFieldEnumValue = {
  /** The unique ID of an existing EnumValue within the CustomField's domain. */
  id?: string;
  /** A string value within the domain of this Custom Field. */
  value?: string;
  /** A color key associated with this EnumValue within the CustomField's domain. */
  color_key?: "blue" | "purple" | "midnight-blue" | "orange" | "yellow-green" | "brass" | "gray" | "fuchsia" | "yellow" | "pink" | "sky-blue" | "green" | "red" | "black" | "slate" | "turquoise" | null;
  /** Whether this EnumValue is enabled for its CustomField or not. Leaving this key out of the request leaves the current enabled state untouched. */
  enabled?: boolean;
};

export type UpdateDoc = {
  /** The new title for the document */
  title?: string;
  /** The new content for the document. */
  content?: string;
  /** Default content_format: html. Format of content. For input: specifies format of provided content (defaults to 'html'). For output: controls response format - 'markdown' (default) or 'html' to include HTML content. Because output defaults to markdown, set 'markdown' when editing and writing back content you read from GET. */
  content_format?: "markdown" | "html";
};

/** Request parameters for changing either a template's name or any of   the attributes it is designed to pre-populate. */
export type UpdateEntityTemplate = {
  /** The updated template name. */
  name?: string;
  story_contents?: UpdateStoryContents;
};

export type UpdateEpic = {
  /** The Epic's description. */
  description?: string;
  /** A true/false boolean indicating whether the Epic is in archived state. */
  archived?: boolean;
  /** An array of Labels attached to the Epic. */
  labels?: (CreateLabelParams)[];
  /** A manual override for the time/date the Epic was completed. */
  completed_at_override?: string | null;
  /** An array of IDs for Objectives to which this Epic is related. */
  objective_ids?: (number)[];
  /** The Epic's name. */
  name?: string;
  /** The Epic's planned start date. */
  planned_start_date?: string | null;
  /** `Deprecated` The Epic's state (to do, in progress, or done); will be ignored when `epic_state_id` is set. */
  state?: "in progress" | "to do" | "done";
  /** `Deprecated` The ID of the Milestone this Epic is related to. Use `objective_ids`. */
  milestone_id?: number | null;
  /** The ID of the member that requested the epic. */
  requested_by_id?: string;
  /** The t-shirt size of the Epic for high-level effort estimation. */
  size?: "small" | "xlarge" | "medium" | "large" | null;
  /** The ID of the Epic State. */
  epic_state_id?: number;
  /** A manual override for the time/date the Epic was started. */
  started_at_override?: string | null;
  /** `Deprecated` The ID of the group to associate with the epic. Use `group_ids`. */
  group_id?: string | null;
  /** An array of UUIDs for any Members you want to add as Followers on this Epic. */
  follower_ids?: (string)[];
  /** An array of UUIDS for Groups to which this Epic is related. */
  group_ids?: (string)[];
  /** An array of UUIDs for any members you want to add as Owners on this Epic. */
  owner_ids?: (string)[];
  /** This field can be set to another unique ID. In the case that the Epic has been imported from another tool, the ID in the other tool can be indicated here. */
  external_id?: string;
  /** The ID of the Epic we want to move this Epic before. */
  before_id?: number;
  /** The ID of the Epic we want to move this Epic after. */
  after_id?: number;
  /** The Epic's deadline. */
  deadline?: string | null;
};

export type UpdateFile = {
  /** The description of the file. */
  description?: string;
  /** The time/date that the file was uploaded. */
  created_at?: string;
  /** The time/date that the file was last updated. */
  updated_at?: string;
  /** The name of the file. */
  name?: string;
  /** The unique ID assigned to the Member who uploaded the file to Shortcut. */
  uploader_id?: string;
  /** An additional ID that you may wish to assign to the file. */
  external_id?: string;
};

export type UpdateGroup = {
  /** The description of this Group. */
  description?: string;
  /** Whether or not this Group is archived. */
  archived?: boolean | null;
  /** The card aging mode for stories in this Group: "gradual" (fixed fade steps at 1, 2, and 4 weeks), "immediate", or "off" (explicitly disabled for this Group). Set to null to inherit the Workspace default. */
  card_aging_mode?: "off" | "gradual" | "immediate" | null;
  /** The color you wish to use for the Group in the system. */
  color?: string | null;
  /** The number of days an in-progress Story can go without activity before it is considered stale. Required when card_aging_mode is "immediate"; not allowed otherwise. */
  card_aging_threshold_days?: number | null;
  /** The Icon id for the avatar of this Group. */
  display_icon_id?: string | null;
  /** The mention name of this Group. */
  mention_name?: string;
  /** The name of this Group. */
  name?: string;
  /** The color key you wish to use for the Group in the system. */
  color_key?: "blue" | "purple" | "midnight-blue" | "orange" | "yellow-green" | "brass" | "gray" | "fuchsia" | "yellow" | "pink" | "sky-blue" | "green" | "red" | "black" | "slate" | "turquoise";
  /** The ID of the default workflow for stories created in this group. */
  default_workflow_id?: number | null;
  /** The Member ids to add to this Group. */
  member_ids?: (string)[];
  /** The Workflow ids to add to the Group. */
  workflow_ids?: (number)[];
};

export type UpdateHealth = {
  /** The health status of the Epic. */
  status?: "At Risk" | "On Track" | "Off Track" | "No Health";
  /** The description of the Health status. */
  text?: string;
};

export type UpdateIteration = {
  /** An array of UUIDs for any Members you want to add as Followers. */
  follower_ids?: (string)[];
  /** An array of UUIDs for any Groups you want to add as Followers. Currently, only one Group association is presented in our web UI. */
  group_ids?: (string)[];
  /** An array of Labels attached to the Iteration. */
  labels?: (CreateLabelParams)[];
  /** The description of the Iteration. */
  description?: string;
  /** The name of this Iteration */
  name?: string;
  /** The date this Iteration begins, e.g. 2019-07-01 */
  start_date?: string;
  /** The date this Iteration ends, e.g. 2019-07-05. */
  end_date?: string;
};

export type UpdateKeyResult = {
  /** The name of the Key Result. */
  name?: string;
  initial_observed_value?: KeyResultValue;
  observed_value?: KeyResultValue;
  target_value?: KeyResultValue;
};

export type UpdateLabel = {
  /** The new name of the label. */
  name?: string;
  /** The new description of the label. */
  description?: string;
  /** The hex color to be displayed with the Label (for example, "#ff0000"). */
  color?: string | null;
  /** A true/false boolean indicating if the Label has been archived. */
  archived?: boolean;
};

export type UpdateLinkedFile = {
  /** The description of the file. */
  description?: string;
  /** The ID of the linked story. */
  story_id?: number;
  /** The name of the file. */
  name?: string;
  /** The URL of the thumbnail, if the integration provided it. */
  thumbnail_url?: string;
  /** The integration type of the file (e.g. google, dropbox, box). */
  type?: "google" | "url" | "dropbox" | "box" | "onedrive";
  /** The filesize, if the integration provided it. */
  size?: number;
  /** The UUID of the member that uploaded the file. */
  uploader_id?: string;
  /** The URL of linked file. */
  url?: string;
};

export type UpdateObjective = {
  /** The Objective's description. */
  description?: string;
  /** A boolean indicating whether the Objective is archived or not */
  archived?: boolean;
  /** A manual override for the time/date the Objective was completed. */
  completed_at_override?: string | null;
  /** The name of the Objective. */
  name?: string;
  /** The workflow state that the Objective is in. */
  state?: "in progress" | "to do" | "done";
  /** A manual override for the time/date the Objective was started. */
  started_at_override?: string | null;
  /** An array of IDs of Categories attached to the Objective. */
  categories?: (CreateCategoryParams)[];
  /** The ID of the Objective we want to move this Objective before. */
  before_id?: number;
  /** The ID of the Objective we want to move this Objective after. */
  after_id?: number;
};

export type UpdateProject = {
  /** The Project's description. */
  description?: string;
  /** A true/false boolean indicating whether the Story is in archived state. */
  archived?: boolean;
  /** The number of days before the thermometer appears in the Story summary. */
  days_to_thermometer?: number;
  /** The color that represents the Project in the UI. */
  color?: string;
  /** The Project's name. */
  name?: string;
  /** An array of UUIDs for any Members you want to add as Followers. */
  follower_ids?: (string)[];
  /** Configuration to enable or disable thermometers in the Story summary. */
  show_thermometer?: boolean;
  /** The ID of the team the project belongs to. */
  team_id?: number;
  /** The Project abbreviation used in Story summaries. Should be kept to 3 characters at most. */
  abbreviation?: string;
};

export type UpdateStories = {
  /** If the Stories should be archived or not. */
  archived?: boolean;
  /** The Ids of the Stories you wish to update. */
  story_ids: (number)[];
  /** The type of story (feature, bug, chore). */
  story_type?: "feature" | "chore" | "bug";
  /** One of "first" or "last". This can be used to move the given story to the first or last position in the workflow state. */
  move_to?: "last" | "first";
  /** The UUIDs of the new followers to be added. */
  follower_ids_add?: (string)[];
  /** The ID of the epic the story belongs to. */
  epic_id?: number | null;
  /** An array of External Links associated with this story. */
  external_links?: (string)[];
  /** The UUIDs of the followers to be removed. */
  follower_ids_remove?: (string)[];
  /** The ID of the member that requested the story. */
  requested_by_id?: string;
  /** The ID of the iteration the story belongs to. */
  iteration_id?: number | null;
  /** A map specifying a CustomField ID and CustomFieldEnumValue ID that represents an assertion of some value for a CustomField. */
  custom_fields_remove?: (CustomFieldValueParams)[];
  /** An array of labels to be added. */
  labels_add?: (CreateLabelParams)[];
  /** The Id of the Group the Stories should belong to. */
  group_id?: string | null;
  /** The ID of the workflow state to put the stories in. */
  workflow_state_id?: number;
  /** The ID of the story that the stories are to be moved before. */
  before_id?: number;
  /** The numeric point estimate of the story. Can also be null, which means unestimated. */
  estimate?: number | null;
  /** The ID of the story that the stories are to be moved below. */
  after_id?: number;
  /** The UUIDs of the owners to be removed. */
  owner_ids_remove?: (string)[];
  /** A map specifying a CustomField ID and CustomFieldEnumValue ID that represents an assertion of some value for a CustomField. */
  custom_fields_add?: (CustomFieldValueParams)[];
  /** The ID of the Project the Stories should belong to. */
  project_id?: number | null;
  /** An array of labels to be removed. */
  labels_remove?: (CreateLabelParams)[];
  /** The due date of the story. */
  deadline?: string | null;
  /** The UUIDs of the new owners to be added. */
  owner_ids_add?: (string)[];
};

export type UpdateStory = {
  /** The description of the story. */
  description?: string;
  /** True if the story is archived, otherwise false. */
  archived?: boolean;
  /** An array of labels attached to the story. */
  labels?: (CreateLabelParams)[];
  /** An array of IDs of Pull/Merge Requests attached to the story. */
  pull_request_ids?: (number)[];
  /** The type of story (feature, bug, chore). */
  story_type?: "feature" | "chore" | "bug";
  /** A map specifying a CustomField ID and CustomFieldEnumValue ID that represents an assertion of some value for a CustomField. */
  custom_fields?: (CustomFieldValueParams)[];
  /** One of "first" or "last". This can be used to move the given story to the first or last position in the workflow state. */
  move_to?: "last" | "first";
  /** An array of IDs of files attached to the story. */
  file_ids?: (number)[];
  /** A manual override for the time/date the Story was completed. */
  completed_at_override?: string | null;
  /** The title of the story. */
  name?: string;
  /** The ID of the epic the story belongs to. */
  epic_id?: number | null;
  /** An array of External Links associated with this story. */
  external_links?: (string)[];
  /** An array of IDs of Branches attached to the story. */
  branch_ids?: (number)[];
  /** An array of IDs of Commits attached to the story. */
  commit_ids?: (number)[];
  /** An array of story IDs to attach to this story as sub-tasks. This list represents the final state of the parent's sub-tasks - missing stories will be unlinked, new stories will be linked, and the input order reflects sub-task positions. */
  sub_tasks?: (LinkSubTaskParams)[];
  /** The ID of the member that requested the story. */
  requested_by_id?: string;
  /** The ID of the iteration the story belongs to. */
  iteration_id?: number | null;
  /** A manual override for the time/date the Story was started. */
  started_at_override?: string | null;
  /** The ID of the group to associate with this story */
  group_id?: string | null;
  /** The ID of the workflow state to put the story in. */
  workflow_state_id?: number;
  /** An array of UUIDs of the followers of this story. */
  follower_ids?: (string)[];
  /** An array of UUIDs of the owners of this story. */
  owner_ids?: (string)[];
  /** The parent story id. If you want to unset this value set parent_story_id to null. */
  parent_story_id?: number | null;
  /** The ID of the story we want to move this story before. */
  before_id?: number;
  /** The numeric point estimate of the story. Can also be null, which means unestimated. */
  estimate?: number | null;
  /** The ID of the story we want to move this story after. */
  after_id?: number;
  /** The ID of the project the story belongs to. */
  project_id?: number | null;
  /** An array of IDs of linked files attached to the story. */
  linked_file_ids?: (number)[];
  /** The due date of the story. */
  deadline?: string | null;
};

export type UpdateStoryComment = {
  /** The updated comment text. */
  text: string;
};

/** Updated attributes for the template to populate. */
export type UpdateStoryContents = {
  /** The description of the story. */
  description?: string;
  /** An array of labels to be populated by the template. */
  labels?: (CreateLabelParams)[];
  /** The type of story (feature, bug, chore). */
  story_type?: string;
  /** An array of maps specifying a CustomField ID and CustomFieldEnumValue ID that represents an assertion of some value for a CustomField. */
  custom_fields?: (CustomFieldValueParams)[];
  /** An array of the attached file IDs to be populated. */
  file_ids?: (number)[];
  /** The name of the story. */
  name?: string;
  /** The ID of the epic the to be populated. */
  epic_id?: number | null;
  /** An array of external links to be populated. */
  external_links?: (string)[];
  /** An array of maps specifying the sub-tasks to create and link to the story. Field only applicable when Sub-task feature is enabled. */
  sub_tasks?: (CreateSubTaskParams)[];
  /** The ID of the iteration the to be populated. */
  iteration_id?: number | null;
  /** An array of tasks to be populated by the template. */
  tasks?: (BaseTaskParams)[];
  /** The ID of the group to be populated. */
  group_id?: string | null;
  /** The ID of the workflow state to be populated. */
  workflow_state_id?: number | null;
  /** An array of UUIDs for any Members listed as Followers. */
  follower_ids?: (string)[];
  /** An array of UUIDs of the owners of this story. */
  owner_ids?: (string)[];
  /** The numeric point estimate to be populated. */
  estimate?: number | null;
  /** The ID of the project the story belongs to. */
  project_id?: number | null;
  /** An array of the linked file IDs to be populated. */
  linked_file_ids?: (number)[];
  /** The due date of the story. */
  deadline?: string | null;
};

export type UpdateStoryLink = {
  /** The type of link. */
  verb?: "blocks" | "duplicates" | "relates to";
  /** The ID of the subject Story. */
  subject_id?: number;
  /** The ID of the object Story. */
  object_id?: number;
};

export type UpdateTask = {
  /** The Task's description. */
  description?: string;
  /** An array of UUIDs of the owners of this story. */
  owner_ids?: (string)[];
  /** A true/false boolean indicating whether the task is complete. */
  complete?: boolean;
  /** Move task before this task ID. */
  before_id?: number;
  /** Move task after this task ID. */
  after_id?: number;
};

/** An UploadedFile is any document uploaded to your Shortcut Workspace. Files attached from a third-party service are different: see the Linked Files endpoint. */
export type UploadedFile = {
  /** The description of the file. */
  description: string | null;
  /** A string description of this resource. */
  entity_type: string;
  /** The unique IDs of the Stories associated with this file. */
  story_ids: (number)[];
  /** `Deprecated:` use `member_mention_ids`. */
  mention_ids: (string)[];
  /** The unique IDs of the Members who are mentioned in the file description. */
  member_mention_ids: (string)[];
  /** The optional User-specified name of the file. */
  name: string;
  /** The url where the thumbnail of the file can be found in Shortcut. */
  thumbnail_url: string | null;
  /** The size of the file. */
  size: number;
  /** The unique ID of the Member who uploaded the file. */
  uploader_id: string;
  /** Free form string corresponding to a text or image file. */
  content_type: string;
  /** The time/date that the file was updated. */
  updated_at: string | null;
  /** The name assigned to the file in Shortcut upon upload. */
  filename: string;
  /** The unique IDs of the Groups who are mentioned in the file description. */
  group_mention_ids: (string)[];
  /** This field can be set to another unique ID. In the case that the File has been imported from another tool, the ID in the other tool can be indicated here. */
  external_id: string | null;
  /** The unique ID for the file. */
  id: number;
  /** The URL for the file. */
  url: string | null;
  /** The time/date that the file was created. */
  created_at: string;
};

/** Workflow is the array of defined Workflow States. Workflow can be queried using the API but must be updated in the Shortcut UI. */
export type Workflow = {
  /** A description of the workflow. */
  description: string;
  /** A string description of this resource. */
  entity_type: string;
  /** An array of IDs of projects within the Workflow. */
  project_ids: (number)[];
  /** A map of the states in this Workflow. */
  states: (WorkflowState)[];
  /** The name of the workflow. */
  name: string;
  /** The date the Workflow was updated. */
  updated_at: string;
  /** Indicates if an owner is automatically assigned when an unowned story is started. */
  auto_assign_owner: boolean;
  /** The unique ID of the Workflow. */
  id: number;
  /** The ID of the team the workflow belongs to. */
  team_id: number;
  /** The date the Workflow was created. */
  created_at: string;
  /** The unique ID of the default state that new Stories are entered into. */
  default_state_id: number;
};

/** Workflow State is any of the at least 3 columns. Workflow States correspond to one of 3 types: Unstarted, Started, or Done. */
export type WorkflowState = {
  /** The description of what sort of Stories belong in that Workflow state. */
  description: string;
  /** A string description of this resource. */
  entity_type: string;
  /** The hex color for this Workflow State. */
  color?: string;
  /** The verb that triggers a move to that Workflow State when making VCS commits. */
  verb: string | null;
  /** The Workflow State's name. */
  name: string;
  global_id: string;
  /** The number of Stories currently in that Workflow State. */
  num_stories: number;
  /** The type of Workflow State (Unstarted, Started, or Finished) */
  type: string;
  /** When the Workflow State was last updated. */
  updated_at: string;
  /** The unique ID of the Workflow State. */
  id: number;
  /** The number of Story Templates associated with that Workflow State. */
  num_story_templates: number;
  /** The position that the Workflow State is in, starting with 0 at the left. */
  position: number;
  /** The time/date the Workflow State was created. */
  created_at: string;
};
