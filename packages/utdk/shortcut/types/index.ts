import type { Category, CreateCategoryParams, CreateLabelParams, CreateStoryCommentParams, CreateStoryContents, CreateStoryLinkParams, CreateStoryParams, CreateSubTaskParams, CreateTaskParams, CustomField, CustomFieldValueParams, Doc, DocSearchResults, DocSlim, EntityTemplate, Epic, EpicPaginatedResults, EpicSearchResults, EpicSlim, EpicWorkflow, Group, Health, History, Iteration, IterationSearchResults, IterationSlim, KeyResult, KeyResultValue, Label, LinkSubTaskParams, LinkedFile, Member, MemberInfo, Milestone, Objective, ObjectiveSearchResults, Project, RemoveCustomFieldParams, RemoveLabelParams, Repository, SearchResults, Story, StoryComment, StoryLink, StoryReaction, StorySearchResults, StorySlim, Task, ThreadedComment, UpdateCustomFieldEnumValue, UpdateStoryContents, UploadedFile, Workflow } from "./schemas.js";

export type ShortcutClient = {
  /**
   * List Categories returns a list of all Categories and their attributes.
   */
  listCategories: () => Promise<(Category)[]>;

  /**
   * Create Category allows you to create a new Category in Shortcut.
   */
  createCategory: (input: {
    /** The name of the new Category. */
    name: string;
    /** The hex color to be displayed with the Category (for example, "#ff0000"). */
    color?: string;
    /** This field can be set to another unique ID. In the case that the Category has been imported from another tool, the ID in the other tool can be indicated here. */
    external_id?: string;
    /** The type of entity this Category is associated with; currently Milestone or Objective is the only type of Category. */
    type?: unknown;
  }) => Promise<Category>;

  /**
   * Get Category returns information about the selected Category.
   */
  getCategory: (input: {
    /** The unique ID of the Category. */
    "category-public-id": number;
  }) => Promise<Category>;

  /**
   * Update Category allows you to replace a Category name with another name. If you try to name a Category something that already exists, you will receive a 422 response.
   */
  updateCategory: (input: {
    /** The new name of the Category. */
    name?: string;
    /** The hex color to be displayed with the Category (for example, "#ff0000"). */
    color?: string | null;
    /** A true/false boolean indicating if the Category has been archived. */
    archived?: boolean;
    /** The unique ID of the Category you wish to update. */
    "category-public-id": number;
  }) => Promise<Category>;

  /**
   * Delete Category can be used to delete any Category.
   */
  deleteCategory: (input: {
    /** The unique ID of the Category. */
    "category-public-id": number;
  }) => Promise<undefined>;

  /**
   * List Category Milestones returns a list of all Milestones with the Category.
   */
  listCategoryMilestones: (input: {
    /** The unique ID of the Category. */
    "category-public-id": number;
  }) => Promise<(Milestone)[]>;

  /**
   * Returns a list of all Objectives with the Category.
   */
  listCategoryObjectives: (input: {
    /** The unique ID of the Category. */
    "category-public-id": number;
  }) => Promise<(Milestone)[]>;

  /**
   * List Custom Fields
   */
  listCustomFields: () => Promise<(CustomField)[]>;

  /**
   * Get Custom Field
   */
  getCustomField: (input: {
    /** The unique ID of the CustomField. */
    "custom-field-public-id": string;
  }) => Promise<CustomField>;

  /**
   * Update Custom Field can be used to update the definition of a Custom Field. The order of items in the 'values' collection is interpreted to be their ascending sort order.To delete an existing enum value, simply omit it from the 'values' collection. New enum values may be created inline by including an object in the 'values' collection having a 'value' entry with no 'id' (eg. {'value': 'myNewValue', 'color_key': 'green'}).
   */
  updateCustomField: (input: {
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
    /** The unique ID of the CustomField. */
    "custom-field-public-id": string;
  }) => Promise<CustomField>;

  /**
   * Delete Custom Field
   */
  deleteCustomField: (input: {
    /** The unique ID of the CustomField. */
    "custom-field-public-id": string;
  }) => Promise<undefined>;

  /**
   * List Docs returns a list of Doc that the current user can read.
   */
  listDocs: () => Promise<(DocSlim)[]>;

  /**
   * Creates a new Doc. Supports markdown or HTML input via content_format parameter. WARNING: if content_format is not supplied, `content` input defaults to html.
   */
  createDoc: (input: {
    /** The title for the new document. */
    title: string;
    /** The content for the new document. */
    content: string;
    /** Default content_format: html. Format of the content being sent. If 'markdown', content will be converted to HTML for storage. Storage is always HTML; this parameter just tells us what format you're sending. */
    content_format?: "markdown" | "html";
  }) => Promise<DocSlim>;

  /**
   * Get a Doc by its public ID with content. Use content_format=html query parameter to include HTML content.
   */
  getDoc: (input: {
    /** The Doc's public ID */
    "doc-public-id": string;
    /** Default content_format: markdown. Format of the content to return. If 'html', includes HTML content in response. */
    content_format?: "markdown" | "html";
  }) => Promise<Doc>;

  /**
   * Updates an existing Doc's title and/or content. Supports markdown or HTML input via content_format parameter. WARNING: if content_format is not supplied, `content` input defaults to html. When a document is updated: (1) For Tiptap-migrated docs, SSE events notify connected Tiptap clients to refresh. (2) For non-migrated docs, CKEditor cache is flushed and SSE events notify connected CKEditor users.
   */
  updateDoc: (input: {
    /** The new title for the document */
    title?: string;
    /** The new content for the document. */
    content?: string;
    /** Default content_format: html. Format of content. For input: specifies format of provided content (defaults to 'html'). For output: controls response format - 'markdown' (default) or 'html' to include HTML content. Because output defaults to markdown, set 'markdown' when editing and writing back content you read from GET. */
    content_format?: "markdown" | "html";
    /** The Doc's public ID */
    "doc-public-id": string;
  }) => Promise<Doc>;

  /**
   * Permanently deletes a Doc and its associated data. Requires admin access to the doc. When a document is deleted, connected clients will be notified via SSE events.
   */
  deleteDoc: (input: {
    /** Default content_format: markdown. Format of the content to return. If 'html', includes HTML content in response. */
    content_format?: "markdown" | "html";
    /** The Doc's public ID */
    "doc-public-id": string;
  }) => Promise<undefined>;

  /**
   * Get a list of all Epics related to this Document.
   */
  listDocumentEpics: (input: {
    /** The public ID of the Document. */
    "doc-public-id": string;
  }) => Promise<(EpicSlim)[]>;

  /**
   * Create a relationship between a Document and an Epic.
   */
  linkDocumentToEpic: (input: {
    /** The public ID of the Document. */
    "doc-public-id": string;
    /** The public ID of the Epic. */
    "epic-public-id": number;
  }) => Promise<undefined>;

  /**
   * Remove a relationship between a Document and an Epic.
   */
  unlinkDocumentFromEpic: (input: {
    /** The public ID of the Document. */
    "doc-public-id": string;
    /** The public ID of the Epic. */
    "epic-public-id": number;
  }) => Promise<undefined>;

  /**
   * List all the entity templates for the Workspace.
   */
  listEntityTemplates: () => Promise<(EntityTemplate)[]>;

  /**
   * Create a new entity template for the Workspace.
   */
  createEntityTemplate: (input: {
    /** The name of the new entity template */
    name: string;
    /** The id of the user creating this template. */
    author_id?: string;
    story_contents: CreateStoryContents;
  }) => Promise<EntityTemplate>;

  /**
   * Disables the Story Template feature for the Workspace.
   */
  disableStoryTemplates: () => Promise<undefined>;

  /**
   * Enables the Story Template feature for the Workspace.
   */
  enableStoryTemplates: () => Promise<undefined>;

  /**
   * Get Entity Template returns information about a given entity template.
   */
  getEntityTemplate: (input: {
    /** The unique ID of the entity template. */
    "entity-template-public-id": string;
  }) => Promise<EntityTemplate>;

  /**
   * Update an entity template's name or its contents.
   */
  updateEntityTemplate: (input: {
    /** The updated template name. */
    name?: string;
    story_contents?: UpdateStoryContents;
    /** The unique ID of the template to be updated. */
    "entity-template-public-id": string;
  }) => Promise<EntityTemplate>;

  /**
   * Delete Entity Template
   */
  deleteEntityTemplate: (input: {
    /** The unique ID of the entity template. */
    "entity-template-public-id": string;
  }) => Promise<undefined>;

  /**
   * Returns the Epic Workflow for the Workspace.
   */
  getEpicWorkflow: () => Promise<EpicWorkflow>;

  /**
   * List Epics returns a list of all Epics and their attributes.
   */
  listEpics: (input: {
    /** A true/false boolean indicating whether to return Epics with their descriptions. */
    includes_description?: boolean;
  }) => Promise<(EpicSlim)[]>;

  /**
   * Create Epic allows you to create a new Epic in Shortcut.
   */
  createEpic: (input: {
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
  }) => Promise<Epic>;

  /**
   * List Epics with pagination returns a paginated list of Epics and their attributes.
   */
  listEpicsPaginated: (input: {
    /** A true/false boolean indicating whether to return Epics with their descriptions. */
    includes_description?: boolean;
    /** The page number to return, starting with 1. Defaults to 1. */
    page?: number;
    /** The number of Epics to return per page. Minimum 1, maximum 250, default 10. */
    page_size?: number;
  }) => Promise<EpicPaginatedResults>;

  /**
   * Get Epic returns information about the selected Epic.
   */
  getEpic: (input: {
    /** The unique ID of the Epic. */
    "epic-public-id": number;
  }) => Promise<Epic>;

  /**
   * Update Epic can be used to update numerous fields in the Epic. The only required parameter is Epic ID, which can be found in the Shortcut UI.
   */
  updateEpic: (input: {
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
    /** The unique ID of the Epic. */
    "epic-public-id": number;
  }) => Promise<Epic>;

  /**
   * Delete Epic can be used to delete the Epic. The only required parameter is Epic ID.
   */
  deleteEpic: (input: {
    /** The unique ID of the Epic. */
    "epic-public-id": number;
  }) => Promise<undefined>;

  /**
   * Get a list of all Comments on an Epic.
   */
  listEpicComments: (input: {
    /** The unique ID of the Epic. */
    "epic-public-id": number;
  }) => Promise<(ThreadedComment)[]>;

  /**
   * This endpoint allows you to create a threaded Comment on an Epic.
   */
  createEpicComment: (input: {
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
    /** The ID of the associated Epic. */
    "epic-public-id": number;
  }) => Promise<ThreadedComment>;

  /**
   * This endpoint returns information about the selected Epic Comment.
   */
  getEpicComment: (input: {
    /** The ID of the associated Epic. */
    "epic-public-id": number;
    /** The ID of the Comment. */
    "comment-public-id": number;
  }) => Promise<ThreadedComment>;

  /**
   * This endpoint allows you to create a nested Comment reply to an existing Epic Comment.
   */
  createEpicCommentComment: (input: {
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
    /** The ID of the associated Epic. */
    "epic-public-id": number;
    /** The ID of the parent Epic Comment. */
    "comment-public-id": number;
  }) => Promise<ThreadedComment>;

  /**
   * This endpoint allows you to update a threaded Comment on an Epic.
   */
  updateEpicComment: (input: {
    /** The updated comment text. */
    text: string;
    /** The ID of the associated Epic. */
    "epic-public-id": number;
    /** The ID of the Comment. */
    "comment-public-id": number;
  }) => Promise<ThreadedComment>;

  /**
   * This endpoint allows you to delete a Comment from an Epic.
   */
  deleteEpicComment: (input: {
    /** The ID of the associated Epic. */
    "epic-public-id": number;
    /** The ID of the Comment. */
    "comment-public-id": number;
  }) => Promise<undefined>;

  /**
   * Get a list of all Documents related to this Epic.
   */
  listEpicDocuments: (input: {
    /** The unique ID of the Epic. */
    "epic-public-id": number;
  }) => Promise<(DocSlim)[]>;

  /**
   * Get the current health for the specified Epic.
   */
  getEpicHealth: (input: {
    /** The unique ID of the Epic. */
    "epic-public-id": number;
  }) => Promise<Health>;

  /**
   * Create a new health status for the specified Epic.
   */
  createEpicHealth: (input: {
    /** The health status of the Epic. */
    status: "At Risk" | "On Track" | "Off Track" | "No Health";
    /** The description of the Health status. */
    text?: string;
    /** The unique ID of the Epic. */
    "epic-public-id": number;
  }) => Promise<Health>;

  /**
   * List the history of health statuses for the specified Epic, most recent first.
   */
  listEpicHealths: (input: {
    /** The unique ID of the Epic. */
    "epic-public-id": number;
  }) => Promise<(Health)[]>;

  /**
   * Get a list of all Stories in an Epic.
   */
  listEpicStories: (input: {
    /** The unique ID of the Epic. */
    "epic-public-id": number;
    /** A true/false boolean indicating whether to return Stories with their descriptions. */
    includes_description?: boolean;
  }) => Promise<(StorySlim)[]>;

  /**
   * Get Stories which have a given External Link associated with them.
   */
  getExternalLinkStories: (input: {
    /** The external link associated with one or more stories. */
    external_link: string;
  }) => Promise<(StorySlim)[]>;

  /**
   * List Files returns a list of all UploadedFiles in the workspace.
   */
  listFiles: () => Promise<(UploadedFile)[]>;

  /**
   * Upload Files uploads one or many files and optionally associates them with a story.    Use the multipart/form-data content-type to upload.    Each `file` key should contain a separate file.    Each UploadedFile's name comes from the Content-Disposition header "filename" directive for that field.
   */
  uploadFiles: (input: {
    /** The story ID that these files will be associated with. */
    story_id?: number;
    /** A file upload. At least one is required. */
    file0: string;
    /** Optional additional files. */
    file1?: string;
    /** Optional additional files. */
    file2?: string;
    /** Optional additional files. */
    file3?: string;
  }) => Promise<(UploadedFile)[]>;

  /**
   * Get File returns information about the selected UploadedFile.
   */
  getFile: (input: {
    /** The File’s unique ID. */
    "file-public-id": number;
  }) => Promise<UploadedFile>;

  /**
   * Update File updates the properties of an UploadedFile (but not its content).
   */
  updateFile: (input: {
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
    /** The unique ID assigned to the file in Shortcut. */
    "file-public-id": number;
  }) => Promise<UploadedFile>;

  /**
   * Delete File deletes a previously uploaded file.
   */
  deleteFile: (input: {
    /** The File’s unique ID. */
    "file-public-id": number;
  }) => Promise<undefined>;

  /**
   * A group in our API maps to a "Team" within the Shortcut Product. A Team is a collection of Users that can be associated to Stories, Epics, and Iterations within Shortcut.
   */
  listGroups: (input: {
    /** Filter groups by their archived state. If true, returns only archived groups. If false, returns only unarchived groups. If not provided, returns all groups */
    archived?: boolean;
  }) => Promise<(Group)[]>;

  /**
   * Create Group
   */
  createGroup: (input: {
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
  }) => Promise<Group>;

  /**
   * Get Group
   */
  getGroup: (input: {
    /** The unique ID of the Group. */
    "group-public-id": string;
  }) => Promise<Group>;

  /**
   * Update Group
   */
  updateGroup: (input: {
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
    /** The unique ID of the Group. */
    "group-public-id": string;
  }) => Promise<Group>;

  /**
   * List the Stories assigned to the Group. (By default, limited to 1,000).
   */
  listGroupStories: (input: {
    /** The unique ID of the Group. */
    "group-public-id": string;
    /** The maximum number of results to return. (Defaults to 1000, max 1000) */
    limit?: number;
    /** The offset at which to begin returning results. (Defaults to 0) */
    offset?: number;
  }) => Promise<(StorySlim)[]>;

  /**
   * Update an existing health status by its ID.
   */
  updateHealth: (input: {
    /** The health status of the Epic. */
    status?: "At Risk" | "On Track" | "Off Track" | "No Health";
    /** The description of the Health status. */
    text?: string;
    /** The unique ID of the Health record. */
    "health-public-id": string;
  }) => Promise<Health>;

  /**
   * Create Generic Integration
   */
  createGenericIntegration: (input: {
    webhook_url: string;
    secret?: string;
  }) => Promise<undefined>;

  /**
   * Get Generic Integration
   */
  getGenericIntegration: (input: {
    "integration-public-id": number;
  }) => Promise<undefined>;

  /**
   * Delete Generic Integration
   */
  deleteGenericIntegration: (input: {
    "integration-public-id": number;
  }) => Promise<undefined>;

  /**
   * List Iterations
   */
  listIterations: () => Promise<(IterationSlim)[]>;

  /**
   * Create Iteration
   */
  createIteration: (input: {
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
  }) => Promise<Iteration>;

  /**
   * Disables Iterations for the current workspace
   */
  disableIterations: () => Promise<undefined>;

  /**
   * Enables Iterations for the current workspace
   */
  enableIterations: () => Promise<undefined>;

  /**
   * Get Iteration
   */
  getIteration: (input: {
    /** The unique ID of the Iteration. */
    "iteration-public-id": number;
  }) => Promise<Iteration>;

  /**
   * Update Iteration
   */
  updateIteration: (input: {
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
    /** The unique ID of the Iteration. */
    "iteration-public-id": number;
  }) => Promise<Iteration>;

  /**
   * Delete Iteration
   */
  deleteIteration: (input: {
    /** The unique ID of the Iteration. */
    "iteration-public-id": number;
  }) => Promise<undefined>;

  /**
   * Get a list of all Stories in an Iteration.
   */
  listIterationStories: (input: {
    /** The unique ID of the Iteration. */
    "iteration-public-id": number;
    /** A true/false boolean indicating whether to return Stories with their descriptions. */
    includes_description?: boolean;
  }) => Promise<(StorySlim)[]>;

  /**
   * Get Key Result returns information about a chosen Key Result.
   */
  getKeyResult: (input: {
    /** The ID of the Key Result. */
    "key-result-public-id": string;
  }) => Promise<KeyResult>;

  /**
   * Update Key Result allows updating a Key Result's name or initial, observed, or target values.
   */
  updateKeyResult: (input: {
    /** The name of the Key Result. */
    name?: string;
    initial_observed_value?: KeyResultValue;
    observed_value?: KeyResultValue;
    target_value?: KeyResultValue;
    /** The ID of the Key Result. */
    "key-result-public-id": string;
  }) => Promise<KeyResult>;

  /**
   * List Labels returns a list of all Labels and their attributes.
   */
  listLabels: (input: {
    /** A true/false boolean indicating if the slim versions of the Label should be returned. */
    slim?: boolean;
  }) => Promise<(Label)[]>;

  /**
   * Create Label allows you to create a new Label in Shortcut.
   */
  createLabel: (input: {
    /** The name of the new Label. */
    name: string;
    /** The description of the new Label. */
    description?: string;
    /** The hex color to be displayed with the Label (for example, "#ff0000"). */
    color?: string;
    /** This field can be set to another unique ID. In the case that the Label has been imported from another tool, the ID in the other tool can be indicated here. */
    external_id?: string;
  }) => Promise<Label>;

  /**
   * Get Label returns information about the selected Label.
   */
  getLabel: (input: {
    /** The unique ID of the Label. */
    "label-public-id": number;
  }) => Promise<Label>;

  /**
   * Update Label allows you to replace a Label name with another name. If you try to name a Label something that already exists, you will receive a 422 response.
   */
  updateLabel: (input: {
    /** The new name of the label. */
    name?: string;
    /** The new description of the label. */
    description?: string;
    /** The hex color to be displayed with the Label (for example, "#ff0000"). */
    color?: string | null;
    /** A true/false boolean indicating if the Label has been archived. */
    archived?: boolean;
    /** The unique ID of the Label you wish to update. */
    "label-public-id": number;
  }) => Promise<Label>;

  /**
   * Delete Label can be used to delete any Label.
   */
  deleteLabel: (input: {
    /** The unique ID of the Label. */
    "label-public-id": number;
  }) => Promise<undefined>;

  /**
   * List all of the Epics with the Label.
   */
  listLabelEpics: (input: {
    /** The unique ID of the Label. */
    "label-public-id": number;
  }) => Promise<(EpicSlim)[]>;

  /**
   * List all of the Stories with the Label.
   */
  listLabelStories: (input: {
    /** The unique ID of the Label. */
    "label-public-id": number;
    /** A true/false boolean indicating whether to return Stories with their descriptions. */
    includes_description?: boolean;
  }) => Promise<(StorySlim)[]>;

  /**
   * List Linked Files returns a list of all Linked-Files and their attributes.
   */
  listLinkedFiles: () => Promise<(LinkedFile)[]>;

  /**
   * Create Linked File allows you to create a new Linked File in Shortcut.
   */
  createLinkedFile: (input: {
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
  }) => Promise<LinkedFile>;

  /**
   * Get File returns information about the selected Linked File.
   */
  getLinkedFile: (input: {
    /** The unique identifier of the linked file. */
    "linked-file-public-id": number;
  }) => Promise<LinkedFile>;

  /**
   * Updated Linked File allows you to update properties of a previously attached Linked-File.
   */
  updateLinkedFile: (input: {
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
    /** The unique identifier of the linked file. */
    "linked-file-public-id": number;
  }) => Promise<LinkedFile>;

  /**
   * Delete Linked File can be used to delete any previously attached Linked-File.
   */
  deleteLinkedFile: (input: {
    /** The unique identifier of the linked file. */
    "linked-file-public-id": number;
  }) => Promise<undefined>;

  /**
   * Returns information about the authenticated member.
   */
  getCurrentMemberInfo: () => Promise<MemberInfo>;

  /**
   * Returns information about members of the Workspace.
   */
  listMembers: (input: {
    /** The unique ID of the Organization to limit the list to. */
    "org-public-id"?: string;
    /** Filter members by their disabled state. If true, return only disabled members. If false, return only enabled members. */
    disabled?: boolean;
  }) => Promise<(Member)[]>;

  /**
   * Returns information about a Member.
   */
  getMember: (input: {
    /** The Member's unique ID. */
    "member-public-id": string;
    /** The unique ID of the Organization to limit the lookup to. */
    "org-public-id"?: string;
  }) => Promise<Member>;

  /**
   * List Objectives returns a list of all Objectives and their attributes.
   */
  listObjectives: () => Promise<(Objective)[]>;

  /**
   * Create Objective allows you to create a new Objective in Shortcut.
   */
  createObjective: (input: {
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
  }) => Promise<Objective>;

  /**
   * Get Objective returns information about a chosen Objective.
   */
  getObjective: (input: {
    /** The ID of the Objective. */
    "objective-public-id": number;
  }) => Promise<Objective>;

  /**
   * Update Objective can be used to update Objective properties.
   */
  updateObjective: (input: {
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
    /** The ID of the Objective. */
    "objective-public-id": number;
  }) => Promise<Objective>;

  /**
   * Delete Objective can be used to delete any Objective.
   */
  deleteObjective: (input: {
    /** The ID of the Objective. */
    "objective-public-id": number;
  }) => Promise<undefined>;

  /**
   * List all of the Epics within the Objective.
   */
  listObjectiveEpics: (input: {
    /** The ID of the Objective. */
    "objective-public-id": number;
  }) => Promise<(EpicSlim)[]>;

  /**
   * Get the current health for the specified Objective.
   */
  getObjectiveHealth: (input: {
    /** The unique ID of the Objective. */
    "objective-public-id": number;
  }) => Promise<Health>;

  /**
   * Create a new health status for the specified Objective.
   */
  createObjectiveHealth: (input: {
    /** The health status of the Objective. */
    status: "At Risk" | "On Track" | "Off Track" | "No Health";
    /** The description of the Health status. */
    text?: string;
    /** The unique ID of the Objective. */
    "objective-public-id": number;
  }) => Promise<Health>;

  /**
   * List the history of health statuses for the specified Objective, most recent first.
   */
  listObjectiveHealths: (input: {
    /** The unique ID of the Objective. */
    "objective-public-id": number;
  }) => Promise<(Health)[]>;

  /**
   * List Projects returns a list of all Projects and their attributes.
   */
  listProjects: () => Promise<(Project)[]>;

  /**
   * Create Project is used to create a new Shortcut Project.
   */
  createProject: (input: {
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
  }) => Promise<Project>;

  /**
   * Get Project returns information about the selected Project.
   */
  getProject: (input: {
    /** The unique ID of the Project. */
    "project-public-id": number;
  }) => Promise<Project>;

  /**
   * Update Project can be used to change properties of a Project.
   */
  updateProject: (input: {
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
    /** The unique ID of the Project. */
    "project-public-id": number;
  }) => Promise<Project>;

  /**
   * Delete Project can be used to delete a Project. Projects can only be deleted if all associated Stories are moved or deleted. In the case that the Project cannot be deleted, you will receive a 422 response.
   */
  deleteProject: (input: {
    /** The unique ID of the Project. */
    "project-public-id": number;
  }) => Promise<undefined>;

  /**
   * List Stories returns a list of all Stories in a selected Project and their attributes.
   */
  listStories: (input: {
    /** The unique ID of the Project. */
    "project-public-id": number;
    /** A true/false boolean indicating whether to return Stories with their descriptions. */
    includes_description?: boolean;
  }) => Promise<(StorySlim)[]>;

  /**
   * List Repositories returns a list of all Repositories and their attributes.
   */
  listRepositories: () => Promise<(Repository)[]>;

  /**
   * Get Repository returns information about the selected Repository.
   */
  getRepository: (input: {
    /** The unique ID of the Repository. */
    "repo-public-id": number;
  }) => Promise<Repository>;

  /**
   * Search lets you search Epics and Stories based on desired parameters. Since ordering of the results can change over time (due to search ranking decay, new Epics and Stories being created), the `next` value from the previous response can be used as the path and query string for the next page to ensure stable ordering.
   */
  search: (input: {
    /** See our help center article on [search operators](https://help.shortcut.com/hc/en-us/articles/360000046646-Search-Operators) */
    query: string;
    /** The number of search results to include in a page. Minimum of 1 and maximum of 250. */
    page_size?: number;
    /** The amount of detail included in each result item.    "full" will include all descriptions and comments and more fields on    related items such as pull requests, branches and tasks.    "slim" omits larger fulltext fields such as descriptions and comments    and only references related items by id.    The default is "full". */
    detail?: "full" | "slim";
    /** The next page token. */
    next?: string;
    /** A collection of entity_types to search. Defaults to story and epic. Supports: epic, iteration, objective, story. */
    entity_types?: ("story" | "milestone" | "epic" | "iteration" | "objective")[];
  }) => Promise<SearchResults>;

  /**
   * Search Documents lets you search Documents based on desired parameters.                           Supports structured filters: title, archived, created_by_me, followed_by_me.
   */
  searchDocuments: (input: {
    /** Search text to match against document titles. Supports fuzzy matching. Required. */
    title: string;
    /** When true, find archived documents. When false, find non-archived documents. */
    archived?: boolean;
    /** When true, find documents created by the current user. When false, find documents NOT created by current user. */
    created_by_me?: boolean;
    /** When true, find documents that the current user is following. When false, find documents NOT followed. */
    followed_by_me?: boolean;
    /** The number of search results to include in a page. Minimum of 1 and maximum of 250. */
    page_size?: number;
    /** The next page token. */
    next?: string;
  }) => Promise<DocSearchResults>;

  /**
   * Search Epics lets you search Epics based on desired parameters. Since ordering of stories can change over time (due to search ranking decay, new Epics being created), the `next` value from the previous response can be used as the path and query string for the next page to ensure stable ordering.
   */
  searchEpics: (input: {
    /** See our help center article on [search operators](https://help.shortcut.com/hc/en-us/articles/360000046646-Search-Operators) */
    query: string;
    /** The number of search results to include in a page. Minimum of 1 and maximum of 250. */
    page_size?: number;
    /** The amount of detail included in each result item.    "full" will include all descriptions and comments and more fields on    related items such as pull requests, branches and tasks.    "slim" omits larger fulltext fields such as descriptions and comments    and only references related items by id.    The default is "full". */
    detail?: "full" | "slim";
    /** The next page token. */
    next?: string;
    /** A collection of entity_types to search. Defaults to story and epic. Supports: epic, iteration, objective, story. */
    entity_types?: ("story" | "milestone" | "epic" | "iteration" | "objective")[];
  }) => Promise<EpicSearchResults>;

  /**
   * Search Iterations lets you search Iterations based on desired parameters. Since ordering of results can change over time (due to search ranking decay, new Iterations being created), the `next` value from the previous response can be used as the path and query string for the next page to ensure stable ordering.
   */
  searchIterations: (input: {
    /** See our help center article on [search operators](https://help.shortcut.com/hc/en-us/articles/360000046646-Search-Operators) */
    query: string;
    /** The number of search results to include in a page. Minimum of 1 and maximum of 250. */
    page_size?: number;
    /** The amount of detail included in each result item.    "full" will include all descriptions and comments and more fields on    related items such as pull requests, branches and tasks.    "slim" omits larger fulltext fields such as descriptions and comments    and only references related items by id.    The default is "full". */
    detail?: "full" | "slim";
    /** The next page token. */
    next?: string;
    /** A collection of entity_types to search. Defaults to story and epic. Supports: epic, iteration, objective, story. */
    entity_types?: ("story" | "milestone" | "epic" | "iteration" | "objective")[];
  }) => Promise<IterationSearchResults>;

  /**
   * Search Milestones lets you search Milestones based on desired parameters. Since ordering of results can change over time (due to search ranking decay, new Milestones being created), the `next` value from the previous response can be used as the path and query string for the next page to ensure stable ordering.
   */
  searchMilestones: (input: {
    /** See our help center article on [search operators](https://help.shortcut.com/hc/en-us/articles/360000046646-Search-Operators) */
    query: string;
    /** The number of search results to include in a page. Minimum of 1 and maximum of 250. */
    page_size?: number;
    /** The amount of detail included in each result item.    "full" will include all descriptions and comments and more fields on    related items such as pull requests, branches and tasks.    "slim" omits larger fulltext fields such as descriptions and comments    and only references related items by id.    The default is "full". */
    detail?: "full" | "slim";
    /** The next page token. */
    next?: string;
    /** A collection of entity_types to search. Defaults to story and epic. Supports: epic, iteration, objective, story. */
    entity_types?: ("story" | "milestone" | "epic" | "iteration" | "objective")[];
  }) => Promise<ObjectiveSearchResults>;

  /**
   * Search Objectives lets you search Objectives based on desired parameters. Since ordering of results can change over time (due to search ranking decay, new Objectives being created), the `next` value from the previous response can be used as the path and query string for the next page to ensure stable ordering.
   */
  searchObjectives: (input: {
    /** See our help center article on [search operators](https://help.shortcut.com/hc/en-us/articles/360000046646-Search-Operators) */
    query: string;
    /** The number of search results to include in a page. Minimum of 1 and maximum of 250. */
    page_size?: number;
    /** The amount of detail included in each result item.    "full" will include all descriptions and comments and more fields on    related items such as pull requests, branches and tasks.    "slim" omits larger fulltext fields such as descriptions and comments    and only references related items by id.    The default is "full". */
    detail?: "full" | "slim";
    /** The next page token. */
    next?: string;
    /** A collection of entity_types to search. Defaults to story and epic. Supports: epic, iteration, objective, story. */
    entity_types?: ("story" | "milestone" | "epic" | "iteration" | "objective")[];
  }) => Promise<ObjectiveSearchResults>;

  /**
   * Search Stories lets you search Stories based on desired parameters. Since ordering of stories can change over time (due to search ranking decay, new stories being created), the `next` value from the previous response can be used as the path and query string for the next page to ensure stable ordering.
   */
  searchStories: (input: {
    /** See our help center article on [search operators](https://help.shortcut.com/hc/en-us/articles/360000046646-Search-Operators) */
    query: string;
    /** The number of search results to include in a page. Minimum of 1 and maximum of 250. */
    page_size?: number;
    /** The amount of detail included in each result item.    "full" will include all descriptions and comments and more fields on    related items such as pull requests, branches and tasks.    "slim" omits larger fulltext fields such as descriptions and comments    and only references related items by id.    The default is "full". */
    detail?: "full" | "slim";
    /** The next page token. */
    next?: string;
    /** A collection of entity_types to search. Defaults to story and epic. Supports: epic, iteration, objective, story. */
    entity_types?: ("story" | "milestone" | "epic" | "iteration" | "objective")[];
  }) => Promise<StorySearchResults>;

  /**
   * Create Story is used to add a new story to your Shortcut Workspace.     This endpoint requires that either **workflow_state_id** or **project_id** be provided, but will reject the request if both or neither are specified. The workflow_state_id has been marked as required and is the recommended field to specify because we are in the process of sunsetting Projects in Shortcut.
   */
  createStory: (input: {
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
  }) => Promise<Story>;

  /**
   * Create Multiple Stories allows you to create multiple stories in a single request using the same syntax as [Create Story](https://developer.shortcut.com/api/rest/v3#create-story).
   */
  createMultipleStories: (input: {
    /** An array of stories to be created. */
    stories: (CreateStoryParams)[];
  }) => Promise<(StorySlim)[]>;

  /**
   * Update Multiple Stories allows you to make changes to numerous stories at once.
   */
  updateMultipleStories: (input: {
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
  }) => Promise<(StorySlim)[]>;

  /**
   * Delete Multiple Stories allows you to delete multiple archived stories at once.
   */
  deleteMultipleStories: (input: {
    /** An array of IDs of Stories to delete. */
    story_ids: (number)[];
  }) => Promise<undefined>;

  /**
   * Create Story From Template is used to add a new story derived from a template to your Shortcut Workspace.
   */
  createStoryFromTemplate: (input: {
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
  }) => Promise<Story>;

  /**
   * Search Stories lets you search Stories based on desired parameters.
   */
  queryStories: (input: {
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
  }) => Promise<(StorySlim)[]>;

  /**
   * Get Story returns information about a chosen Story.
   */
  getStory: (input: {
    /** The ID of the Story. */
    "story-public-id": number;
  }) => Promise<Story>;

  /**
   * Update Story can be used to update Story properties.
   */
  updateStory: (input: {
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
    /** The unique identifier of this story. */
    "story-public-id": number;
  }) => Promise<Story>;

  /**
   * Delete Story can be used to delete any Story.
   */
  deleteStory: (input: {
    /** The ID of the Story. */
    "story-public-id": number;
  }) => Promise<undefined>;

  /**
   * Lists Comments associated with a Story
   */
  listStoryComment: (input: {
    /** The ID of the Story that the Comment is in. */
    "story-public-id": number;
  }) => Promise<(StoryComment)[]>;

  /**
   * Create Comment allows you to create a Comment on any Story.
   */
  createStoryComment: (input: {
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
    /** The ID of the Story that the Comment is in. */
    "story-public-id": number;
  }) => Promise<StoryComment>;

  /**
   * Get Comment is used to get Comment information.
   */
  getStoryComment: (input: {
    /** The ID of the Story that the Comment is in. */
    "story-public-id": number;
    /** The ID of the Comment. */
    "comment-public-id": number;
  }) => Promise<StoryComment>;

  /**
   * Update Comment replaces the text of the existing Comment.
   */
  updateStoryComment: (input: {
    /** The updated comment text. */
    text: string;
    /** The ID of the Story that the Comment is in. */
    "story-public-id": number;
    /** The ID of the Comment */
    "comment-public-id": number;
  }) => Promise<StoryComment>;

  /**
   * Delete a Comment from any story.
   */
  deleteStoryComment: (input: {
    /** The ID of the Story that the Comment is in. */
    "story-public-id": number;
    /** The ID of the Comment. */
    "comment-public-id": number;
  }) => Promise<undefined>;

  /**
   * Create a reaction to a story comment.
   */
  createStoryReaction: (input: {
    /** The emoji short-code to add / remove. E.g. `:thumbsup::skin-tone-4:`. */
    emoji: string;
    /** The ID of the Story that the Comment is in. */
    "story-public-id": number;
    /** The ID of the Comment. */
    "comment-public-id": number;
  }) => Promise<(StoryReaction)[]>;

  /**
   * Delete a reaction from any story comment.
   */
  deleteStoryReaction: (input: {
    /** The emoji short-code to add / remove. E.g. `:thumbsup::skin-tone-4:`. */
    emoji: string;
    /** The ID of the Story that the Comment is in. */
    "story-public-id": number;
    /** The ID of the Comment. */
    "comment-public-id": number;
  }) => Promise<undefined>;

  /**
   * Unlinks a Comment from its linked Slack thread (Comment replies and Slack replies will no longer be synced)
   */
  unlinkCommentThreadFromSlack: (input: {
    /** The ID of the Story to unlink. */
    "story-public-id": number;
    /** The ID of the Comment to unlink. */
    "comment-public-id": number;
  }) => Promise<StoryComment>;

  /**
   * Story History
   */
  storyHistory: (input: {
    /** The ID of the Story. */
    "story-public-id": number;
  }) => Promise<(History)[]>;

  /**
   * List Story Sub tasks returns a list of all Sub-task Stories for a given parent Story.
   */
  listStorySubTasks: (input: {
    /** The ID of the Story. */
    "story-public-id": number;
  }) => Promise<(StorySlim)[]>;

  /**
   * Create Task is used to create a new task in a Story.
   */
  createTask: (input: {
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
    /** The ID of the Story that the Task will be in. */
    "story-public-id": number;
  }) => Promise<Task>;

  /**
   * Returns information about a chosen Task.
   */
  getTask: (input: {
    /** The unique ID of the Story this Task is associated with. */
    "story-public-id": number;
    /** The unique ID of the Task. */
    "task-public-id": number;
  }) => Promise<Task>;

  /**
   * Update Task can be used to update Task properties.
   */
  updateTask: (input: {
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
    /** The unique identifier of the parent Story. */
    "story-public-id": number;
    /** The unique identifier of the Task you wish to update. */
    "task-public-id": number;
  }) => Promise<Task>;

  /**
   * Delete Task can be used to delete any previously created Task on a Story.
   */
  deleteTask: (input: {
    /** The unique ID of the Story this Task is associated with. */
    "story-public-id": number;
    /** The unique ID of the Task. */
    "task-public-id": number;
  }) => Promise<undefined>;

  /**
   * Story Links (called Story Relationships in the UI) allow you create semantic relationships between two stories. The parameters read like an active voice grammatical sentence:  subject -> verb -> object.  The subject story acts on the object Story; the object story is the direct object of the sentence.  The subject story "blocks", "duplicates", or "relates to" the object story.  Examples: - "story 5 blocks story 6” -- story 6 is now "blocked" until story 5 is moved to a Done workflow state. - "story 2 duplicates story 1” -- Story 2 represents the same body of work as Story 1 (and should probably be archived). - "story 7 relates to story 3”
   */
  createStoryLink: (input: {
    /** The type of link. */
    verb: "blocks" | "duplicates" | "relates to";
    /** The ID of the subject Story. */
    subject_id: number;
    /** The ID of the object Story. */
    object_id: number;
  }) => Promise<StoryLink>;

  /**
   * Returns the stories and their relationship for the given Story Link.
   */
  getStoryLink: (input: {
    /** The unique ID of the Story Link. */
    "story-link-public-id": number;
  }) => Promise<StoryLink>;

  /**
   * Updates the stories and/or the relationship for the given Story Link.
   */
  updateStoryLink: (input: {
    /** The type of link. */
    verb?: "blocks" | "duplicates" | "relates to";
    /** The ID of the subject Story. */
    subject_id?: number;
    /** The ID of the object Story. */
    object_id?: number;
    /** The unique ID of the Story Link. */
    "story-link-public-id": number;
  }) => Promise<StoryLink>;

  /**
   * Removes the relationship between the stories for the given Story Link.
   */
  deleteStoryLink: (input: {
    /** The unique ID of the Story Link. */
    "story-link-public-id": number;
  }) => Promise<undefined>;

  /**
   * Returns a list of all Workflows in the Workspace.
   */
  listWorkflows: () => Promise<(Workflow)[]>;

  /**
   * Get Workflow returns information about a chosen Workflow.
   */
  getWorkflow: (input: {
    /** The ID of the Workflow. */
    "workflow-public-id": number;
  }) => Promise<Workflow>;
};

export * from "./schemas.js";
