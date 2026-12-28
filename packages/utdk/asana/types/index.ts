import type { AccessRequestCreateRequest, AccessRequestResponse, AddCustomFieldSettingRequest, AddFollowersRequest, AddMembersRequest, AgentCompact, AgentResponse, AllocationRequest, AllocationResponse, AsanaNamedResource, AttachmentCompact, AttachmentResponse, AuditLogEvent, BatchRequest, BatchResponse, BudgetRequest, BudgetResponse, CreateMembershipRequest, CreateTimeTrackingEntryRequest, CreateTimesheetApprovalStatusRequest, CustomFieldCreateRequest, CustomFieldRequest, CustomFieldResponse, CustomFieldSettingResponse, CustomTypeResponse, DeprecatedPortfolioMembershipCompact, DeprecatedPortfolioMembershipResponse, EmptyResponse, EnumOption, EnumOptionBase, EnumOptionInsertRequest, EnumOptionRequest, EventResponse, GoalAddSupportingRelationshipRequest, GoalCompact, GoalMetricCurrentValueRequest, GoalMetricRequest, GoalRelationshipCompact, GoalRelationshipRequest, GoalRelationshipResponse, GoalRemoveSupportingRelationshipRequest, GoalRequest, GoalResponse, GoalUpdateRequest, GraphExportRequest, GraphExportResponse, JobResponse, MembershipCompact, MembershipRequest, MembershipResponse, ModifyDependenciesRequest, ModifyDependentsRequest, NextPage, OooEntryCreateRequest, OooEntryResponse, OooEntryUpdateRequest, OrganizationExportRequest, OrganizationExportResponse, PortfolioAddItemRequest, PortfolioCompact, PortfolioDuplicateRequest, PortfolioRemoveItemRequest, PortfolioRequest, PortfolioResponse, PortfolioUpdateRequest, ProjectBriefRequest, ProjectBriefResponse, ProjectCompact, ProjectDuplicateRequest, ProjectMembershipCompact, ProjectMembershipNormalResponse, ProjectPortfolioSettingCompact, ProjectPortfolioSettingResponse, ProjectPortfolioSettingUpdateRequest, ProjectRequest, ProjectResponse, ProjectSaveAsTemplateRequest, ProjectSectionInsertRequest, ProjectStatusCompact, ProjectStatusRequest, ProjectStatusResponse, ProjectTemplateCompact, ProjectTemplateInstantiateProjectRequest, ProjectTemplateResponse, ProjectUpdateRequest, RateOrPlaceholderCompact, RateRequest, RateResponse, RateUpdateRequest, RbacRoleCompact, RbacRoleRequest, RbacRoleResponse, RbacRoleUpdateRequest, ReactionCompact, RemoveCustomFieldSettingRequest, RemoveFollowersRequest, RemoveMembersRequest, ResourceExportRequest, ResourceExportResponse, RuleTriggerRequest, RuleTriggerResponse, SectionCompact, SectionRequest, SectionResponse, SectionTaskInsertRequest, StatusUpdateCompact, StatusUpdateRequest, StatusUpdateResponse, StoryCompact, StoryRequest, StoryResponse, TagCompact, TagCreateRequest, TagCreateTagForWorkspaceRequest, TagResponse, TagUpdateRequest, TaskAddFollowersRequest, TaskAddProjectRequest, TaskAddTagRequest, TaskCompact, TaskCountResponse, TaskCreateRequest, TaskDuplicateRequest, TaskRemoveFollowersRequest, TaskRemoveProjectRequest, TaskRemoveTagRequest, TaskResponse, TaskSetParentRequest, TaskTemplateCompact, TaskTemplateInstantiateTaskRequest, TaskTemplateResponse, TaskUpdateRequest, TeamAddUserRequest, TeamCompact, TeamMembershipCompact, TeamMembershipResponse, TeamRemoveUserRequest, TeamRequest, TeamResponse, TimePeriodCompact, TimePeriodResponse, TimeTrackingCategoryCompact, TimeTrackingCategoryCreateRequest, TimeTrackingCategoryResponse, TimeTrackingCategoryUpdateRequest, TimeTrackingEntryBase, TimeTrackingEntryCompact, TimesheetApprovalStatusCompact, TimesheetApprovalStatusResponse, UpdateTimeTrackingEntryRequest, UpdateTimesheetApprovalStatusRequest, UserBaseResponse, UserCompact, UserResponse, UserTaskListResponse, UserUpdateRequest, WebhookRequest, WebhookResponse, WebhookUpdateRequest, WorkspaceAddUserRequest, WorkspaceCompact, WorkspaceMembershipCompact, WorkspaceMembershipResponse, WorkspaceRemoveUserRequest, WorkspaceRequest, WorkspaceResponse } from "./schemas.js";

export type AsanaClient = {
  /**
   * Returns the pending access requests for a target object or a target object filtered by user.
   */
  getAccessRequests: (input: {
    /** Globally unique identifier for the target object. */
    target: string;
    /** A string identifying a user. This can either be the string "me", an email, or the gid of a user. */
    user?: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("approval_status" | "message" | "requester" | "requester.name" | "target")[];
  }) => Promise<{ data?: (AccessRequestResponse)[] }>;

  /**
   * Submits a new access request for a private object. Currently supports projects and portfolios.
   */
  createAccessRequest: (input: {
    data?: AccessRequestCreateRequest;
  }) => Promise<{ data?: AccessRequestResponse }>;

  /**
   * Approves an access request for a target object.
   */
  approveAccessRequest: (input: {
    /** Globally unique identifier for the access request. */
    access_request_gid: string;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * Rejects an access request for a target object.
   */
  rejectAccessRequest: (input: {
    /** Globally unique identifier for the access request. */
    access_request_gid: string;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * Returns the compact records of agents (AI Teammates) configured. Use `opt_fields` to request additional fields in the workspace.
   */
  getAgentsForWorkspace: (input: {
    /** Globally unique identifier for the workspace or organization. */
    workspace_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("behavior_guidance" | "description" | "name" | "offset" | "path" | "photo" | "photo.image_1024x1024" | "photo.image_128x128" | "photo.image_21x21" | "photo.image_27x27" | "photo.image_36x36" | "photo.image_60x60" | "resource_subtype" | "uri" | "workspace")[];
  }) => Promise<{ data?: (AgentCompact)[]; next_page?: NextPage }>;

  /**
   * Returns the complete record for a single agent (AI Teammate).
   */
  getAgent: (input: {
    /** Globally unique identifier for the agent. */
    agent_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("behavior_guidance" | "description" | "name" | "photo" | "photo.image_1024x1024" | "photo.image_128x128" | "photo.image_21x21" | "photo.image_27x27" | "photo.image_36x36" | "photo.image_60x60" | "resource_subtype" | "workspace")[];
  }) => Promise<{ data?: AgentResponse }>;

  /**
   * Returns the complete allocation record for a single allocation.
   */
  getAllocation: (input: {
    /** Globally unique identifier for the allocation. */
    allocation_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("assignee" | "assignee.name" | "created_by" | "created_by.name" | "effort" | "effort.type" | "effort.value" | "end_date" | "parent" | "parent.name" | "resource_subtype" | "start_date")[];
  }) => Promise<{ data?: AllocationResponse }>;

  /**
   * An existing allocation can be updated by making a PUT request on the URL for that allocation. Only the fields provided in the `data` block will be updated; any unspecified fields will remain unchanged.  Returns the complete updated allocation record.
   */
  updateAllocation: (input: {
    data?: AllocationRequest;
    /** Globally unique identifier for the allocation. */
    allocation_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("assignee" | "assignee.name" | "created_by" | "created_by.name" | "effort" | "effort.type" | "effort.value" | "end_date" | "parent" | "parent.name" | "resource_subtype" | "start_date")[];
  }) => Promise<{ data?: AllocationResponse }>;

  /**
   * A specific, existing allocation can be deleted by making a DELETE request on the URL for that allocation.  Returns an empty data record.
   */
  deleteAllocation: (input: {
    /** Globally unique identifier for the allocation. */
    allocation_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * Returns a list of allocations filtered to a specific project, user or placeholder.
   */
  getAllocations: (input: {
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Globally unique identifier for the project to filter allocations by. */
    parent?: string;
    /** Globally unique identifier for the user or placeholder the allocation is assigned to. */
    assignee?: string;
    /** Globally unique identifier for the workspace. */
    workspace?: string;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("assignee" | "assignee.name" | "created_by" | "created_by.name" | "effort" | "effort.type" | "effort.value" | "end_date" | "offset" | "parent" | "parent.name" | "path" | "resource_subtype" | "start_date" | "uri")[];
  }) => Promise<{ data?: (AllocationResponse)[]; next_page?: NextPage }>;

  /**
   * Creates a new allocation.  Returns the full record of the newly created allocation.
   */
  createAllocation: (input: {
    data?: AllocationRequest & { [key: string]: unknown };
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("assignee" | "assignee.name" | "created_by" | "created_by.name" | "effort" | "effort.type" | "effort.value" | "end_date" | "parent" | "parent.name" | "resource_subtype" | "start_date")[];
  }) => Promise<{ data?: AllocationResponse }>;

  /**
   * <b>Required scope: </b><code>attachments:read</code>  Get the full record for a single attachment.
   */
  getAttachment: (input: {
    /** Globally unique identifier for the attachment. */
    attachment_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("connected_to_app" | "created_at" | "download_url" | "host" | "name" | "parent" | "parent.created_by" | "parent.name" | "parent.resource_subtype" | "permanent_url" | "resource_subtype" | "size" | "view_url")[];
  }) => Promise<{ data?: AttachmentResponse }>;

  /**
   * <b>Required scope: </b><code>attachments:delete</code>  Deletes a specific, existing attachment.  Returns an empty data record.
   */
  deleteAttachment: (input: {
    /** Globally unique identifier for the attachment. */
    attachment_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * <b>Required scope: </b><code>attachments:read</code>  Returns the compact records for all attachments on the object. There are three possible `parent` values for this request: `project`, `project_brief`, and `task`. For a project, an attachment refers to a file uploaded to the "Key resources" section in the project Overview. For a project brief, an attachment refers to inline files in the project brief itself. For a task, an attachment refers to a file directly associated to that task.  Note that within the Asana app, inline images in the task description do not appear in the index of image thumbnails nor as stories in the task. However, requests made to `GET /attachments` for a task will return all of the images in the task, including inline images.
   */
  getAttachmentsForObject: (input: {
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** Globally unique identifier for object to fetch statuses from. Must be a GID for a `project`, `project_brief`, or `task`. */
    parent: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("connected_to_app" | "created_at" | "download_url" | "host" | "name" | "offset" | "parent" | "parent.created_by" | "parent.name" | "parent.resource_subtype" | "path" | "permanent_url" | "resource_subtype" | "size" | "uri" | "view_url")[];
  }) => Promise<{ data?: (AttachmentCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>attachments:write</code>  Upload an attachment.  This method uploads an attachment on an object and returns the compact record for the created attachment object. This is possible by either:  - Providing the URL of the external resource being attached, or - Downloading the file content first and then uploading it as any other attachment. Note that it is not possible to attach files from third party services such as Dropbox, Box, Vimeo & Google Drive via the API  The 100MB size limit on attachments in Asana is enforced on this endpoint.  This endpoint expects a multipart/form-data encoded request containing the full contents of the file to be uploaded.  Requests made should follow the HTTP/1.1 specification that line terminators are of the form `CRLF` or `\r\n` outlined [here](http://www.w3.org/Protocols/HTTP/1.1/draft-ietf-http-v11-spec-01#Basic-Rules) in order for the server to reliably and properly handle the request.  For file names that contain non-ASCII characters, the file name should be URL-encoded. For example, a file named `résumé.pdf` should be encoded as `r%C3%A9sum%C3%A9.pdf` and the `filename` parameter in the `Content-Disposition` header should be set to the encoded file name.  Below is an example of a cURL request with the `Content-Disposition` header:  ``` export ASANA_PAT="<YOUR_ASANA_PERSONAL_ACCESS_TOKEN>" export PARENT_ID="<PARENT_GID>" export ENCODED_NAME="r%C3%A9sum%C3%A9.pdf" curl --location 'https://app.asana.com/api/1.0/attachments' \   --header 'Content-Type: multipart/form-data' \   --header 'Accept: application/json' \   --header "Authorization: Bearer $ASANA_PAT" \   --form "parent=$PARENT_ID" \   --form "file=@/Users/exampleUser/Downloads/résumé.pdf;headers=\"Content-Disposition: form-data; name="file"; filename="$ENCODED_NAME.pdf"; filename*=UTF-8''$ENCODED_NAME.pdf\"" ```
   */
  createAttachmentForObject: (input: {
    /** The type of the attachment. Must be one of the given values. If not specified, a file attachment of type `asana` will be assumed. Note that if the value of `resource_subtype` is `external`, a `parent`, `name`, and `url` must also be provided.  */
    resource_subtype?: "asana" | "external";
    /** Required for `asana` attachments.  */
    file?: string;
    /** Required identifier of the parent task, project, or project_brief, as a string.  */
    parent: string;
    /** The URL of the external resource being attached. Required for attachments of type `external`.  */
    url?: string;
    /** The name of the external resource being attached. Required for attachments of type `external`.  */
    name?: string;
    /** *Optional*. Only relevant for external attachments with a parent task. A boolean indicating whether the current app should be connected with the attachment for the purposes of showing an app components widget. Requires the app to have been added to a project the parent task is in. This property can only be set if an OAuth token is used to authenticate the request.  Criteria for displaying app widget: 1. An OAuth token must be used to authenticate the request 2. The app needs to have its `widget_metadata_url` configured in the developer console 3. The task the attachment is being attached to must be in a project with the app installed */
    connect_to_app?: boolean;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("connected_to_app" | "created_at" | "download_url" | "host" | "name" | "parent" | "parent.created_by" | "parent.name" | "parent.resource_subtype" | "permanent_url" | "resource_subtype" | "size" | "view_url")[];
  }) => Promise<{ data?: AttachmentResponse }>;

  /**
   * Retrieve the audit log events that have been captured in your domain.  This endpoint will return a list of [AuditLogEvent](/reference/audit-log-api) objects, sorted by creation time in ascending order. Note that the Audit Log API captures events from October 8th, 2021 and later. Queries for events before this date will not return results.  There are a number of query parameters (below) that can be used to filter the set of [AuditLogEvent](/reference/audit-log-api) objects that are returned in the response. Any combination of query parameters is valid. When no filters are provided, all of the events that have been captured in your domain will match.  The list of events will always be [paginated](/docs/pagination). The default limit is 1000 events. The next set of events can be retrieved using the `offset` from the previous response. If there are no events that match the provided filters in your domain, the endpoint will return `null` for the `next_page` field. Querying again with the same filters may return new events if they were captured after the last request. Once a response includes a `next_page` with an `offset`, subsequent requests can be made with the latest `offset` to poll for new events that match the provided filters.  *Note: If the filters you provided match events in your domain and `next_page` is present in the response, we will continue to send `next_page` on subsequent requests even when there are no more events that match the filters. This was put in place so that you can implement an audit log stream that will return future events that match these filters. If you are not interested in future events that match the filters you have defined, you can rely on checking empty `data` response for the end of current events that match your filters.*  When no `offset` is provided, the response will begin with the oldest events that match the provided filters. It is important to note that [AuditLogEvent](/reference/audit-log-api) objects will be permanently deleted from our systems after 90 days. If you wish to keep a permanent record of these events, we recommend using a SIEM tool to ingest and store these logs.
   */
  getAuditLogEvents: (input: {
    /** Globally unique identifier for the workspace or organization. */
    workspace_gid: string;
    /** Filter to events created after this time (inclusive). */
    start_at?: string;
    /** Filter to events created before this time (exclusive). */
    end_at?: string;
    /** Filter to events of this type. Refer to the [supported audit log events](/docs/audit-log-events#supported-audit-log-events) for a full list of values. */
    event_type?: string;
    /** Filter to events with an actor of this type. This only needs to be included if querying for actor types without an ID. If `actor_gid` is included, this should be excluded. */
    actor_type?: "user" | "asana" | "asana_support" | "anonymous" | "external_administrator";
    /** Filter to events triggered by the actor with this ID. */
    actor_gid?: string;
    /** Filter to events with this resource ID. */
    resource_gid?: string;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
  }) => Promise<{ data?: (AuditLogEvent)[]; next_page?: NextPage }>;

  /**
   * Make multiple requests in parallel to Asana's API.
   */
  createBatchRequest: (input: {
    data?: BatchRequest;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("body" | "headers" | "status_code")[];
  }) => Promise<{ data?: (BatchResponse)[] }>;

  /**
   * Gets all budgets for a given *parent*. This will at most return a list of size 1 for a given *parent*.
   */
  getBudgets: (input: {
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Globally unique identifier for the budget's parent object. This currently can only be a `project`. */
    parent: string;
  }) => Promise<{ data?: (BudgetResponse)[] }>;

  /**
   * Creates a new budget.
   */
  createBudget: (input: {
    data?: BudgetRequest;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: BudgetResponse }>;

  /**
   * Returns the complete budget record for a single budget.
   */
  getBudget: (input: {
    /** Globally unique identifier for the budget. */
    budget_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("actual" | "actual.billable_status_filter" | "actual.units" | "actual.value" | "budget_type" | "estimate" | "estimate.billable_status_filter" | "estimate.enabled" | "estimate.source" | "estimate.units" | "estimate.value" | "parent" | "parent.name" | "total" | "total.enabled" | "total.units" | "total.value")[];
  }) => Promise<{ data?: BudgetResponse }>;

  /**
   * An existing budget can be updated by making a PUT request on the URL for that budget. Only the fields provided in the `data` block will be updated; any unspecified fields will remain unchanged.
   */
  updateBudget: (input: {
    data?: BudgetRequest;
    /** Globally unique identifier for the budget. */
    budget_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("actual" | "actual.billable_status_filter" | "actual.units" | "actual.value" | "budget_type" | "estimate" | "estimate.billable_status_filter" | "estimate.enabled" | "estimate.source" | "estimate.units" | "estimate.value" | "parent" | "parent.name" | "total" | "total.enabled" | "total.units" | "total.value")[];
  }) => Promise<{ data?: BudgetResponse }>;

  /**
   * A specific, existing budget can be deleted by making a DELETE request on the URL for that budget.  Returns an empty data record.
   */
  deleteBudget: (input: {
    /** Globally unique identifier for the budget. */
    budget_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * <b>Required scope: </b><code>projects:read</code>  Returns a list of all of the custom fields settings on a project, in compact form. Note that, as in all queries to collections which return compact representation, `opt_fields` can be used to include more data than is returned in the compact representation. See the [documentation for input/output options](https://developers.asana.com/docs/inputoutput-options) for more information.
   */
  getCustomFieldSettingsForProject: (input: {
    /** Globally unique identifier for the project. */
    project_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("custom_field" | "custom_field.asana_created_field" | "custom_field.created_by" | "custom_field.created_by.name" | "custom_field.currency_code" | "custom_field.custom_label" | "custom_field.custom_label_position" | "custom_field.date_value" | "custom_field.date_value.date" | "custom_field.date_value.date_time" | "custom_field.default_access_level" | "custom_field.description" | "custom_field.display_value" | "custom_field.enabled" | "custom_field.enum_options" | "custom_field.enum_options.color" | "custom_field.enum_options.enabled" | "custom_field.enum_options.name" | "custom_field.enum_value" | "custom_field.enum_value.color" | "custom_field.enum_value.enabled" | "custom_field.enum_value.name" | "custom_field.format" | "custom_field.has_notifications_enabled" | "custom_field.html_text_value" | "custom_field.id_prefix" | "custom_field.input_restrictions" | "custom_field.is_formula_field" | "custom_field.is_global_to_workspace" | "custom_field.is_value_read_only" | "custom_field.multi_enum_values" | "custom_field.multi_enum_values.color" | "custom_field.multi_enum_values.enabled" | "custom_field.multi_enum_values.name" | "custom_field.name" | "custom_field.number_value" | "custom_field.people_value" | "custom_field.people_value.name" | "custom_field.precision" | "custom_field.privacy_setting" | "custom_field.reference_value" | "custom_field.reference_value.name" | "custom_field.representation_type" | "custom_field.resource_subtype" | "custom_field.text_value" | "custom_field.type" | "is_important" | "offset" | "parent" | "parent.name" | "path" | "project" | "project.name" | "uri")[];
  }) => Promise<{ data?: (CustomFieldSettingResponse)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>portfolios:read</code>  Returns a list of all of the custom fields settings on a portfolio, in compact form.
   */
  getCustomFieldSettingsForPortfolio: (input: {
    /** Globally unique identifier for the portfolio. */
    portfolio_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("custom_field" | "custom_field.asana_created_field" | "custom_field.created_by" | "custom_field.created_by.name" | "custom_field.currency_code" | "custom_field.custom_label" | "custom_field.custom_label_position" | "custom_field.date_value" | "custom_field.date_value.date" | "custom_field.date_value.date_time" | "custom_field.default_access_level" | "custom_field.description" | "custom_field.display_value" | "custom_field.enabled" | "custom_field.enum_options" | "custom_field.enum_options.color" | "custom_field.enum_options.enabled" | "custom_field.enum_options.name" | "custom_field.enum_value" | "custom_field.enum_value.color" | "custom_field.enum_value.enabled" | "custom_field.enum_value.name" | "custom_field.format" | "custom_field.has_notifications_enabled" | "custom_field.html_text_value" | "custom_field.id_prefix" | "custom_field.input_restrictions" | "custom_field.is_formula_field" | "custom_field.is_global_to_workspace" | "custom_field.is_value_read_only" | "custom_field.multi_enum_values" | "custom_field.multi_enum_values.color" | "custom_field.multi_enum_values.enabled" | "custom_field.multi_enum_values.name" | "custom_field.name" | "custom_field.number_value" | "custom_field.people_value" | "custom_field.people_value.name" | "custom_field.precision" | "custom_field.privacy_setting" | "custom_field.reference_value" | "custom_field.reference_value.name" | "custom_field.representation_type" | "custom_field.resource_subtype" | "custom_field.text_value" | "custom_field.type" | "is_important" | "offset" | "parent" | "parent.name" | "path" | "project" | "project.name" | "uri")[];
  }) => Promise<{ data?: (CustomFieldSettingResponse)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>goals:read</code>  Returns a list of all of the custom fields settings on a goal, in compact form. Note that, as in all queries to collections which return compact representation, `opt_fields` can be used to include more data than is returned in the compact representation. See the [documentation for input/output options](https://developers.asana.com/docs/inputoutput-options) for more information.
   */
  getCustomFieldSettingsForGoal: (input: {
    /** Globally unique identifier for the goal. */
    goal_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("custom_field" | "custom_field.asana_created_field" | "custom_field.created_by" | "custom_field.created_by.name" | "custom_field.currency_code" | "custom_field.custom_label" | "custom_field.custom_label_position" | "custom_field.date_value" | "custom_field.date_value.date" | "custom_field.date_value.date_time" | "custom_field.default_access_level" | "custom_field.description" | "custom_field.display_value" | "custom_field.enabled" | "custom_field.enum_options" | "custom_field.enum_options.color" | "custom_field.enum_options.enabled" | "custom_field.enum_options.name" | "custom_field.enum_value" | "custom_field.enum_value.color" | "custom_field.enum_value.enabled" | "custom_field.enum_value.name" | "custom_field.format" | "custom_field.has_notifications_enabled" | "custom_field.html_text_value" | "custom_field.id_prefix" | "custom_field.input_restrictions" | "custom_field.is_formula_field" | "custom_field.is_global_to_workspace" | "custom_field.is_value_read_only" | "custom_field.multi_enum_values" | "custom_field.multi_enum_values.color" | "custom_field.multi_enum_values.enabled" | "custom_field.multi_enum_values.name" | "custom_field.name" | "custom_field.number_value" | "custom_field.people_value" | "custom_field.people_value.name" | "custom_field.precision" | "custom_field.privacy_setting" | "custom_field.reference_value" | "custom_field.reference_value.name" | "custom_field.representation_type" | "custom_field.resource_subtype" | "custom_field.text_value" | "custom_field.type" | "is_important" | "offset" | "parent" | "parent.name" | "path" | "project" | "project.name" | "uri")[];
  }) => Promise<{ data?: (CustomFieldSettingResponse)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>teams:read</code>  Returns a list of all of the custom fields settings on a team, in compact form. Note that, as in all queries to collections which return compact representation, `opt_fields` can be used to include more data than is returned in the compact representation. See the [documentation for input/output options](https://developers.asana.com/docs/inputoutput-options) for more information.
   */
  getCustomFieldSettingsForTeam: (input: {
    /** Globally unique identifier for the team. */
    team_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("custom_field" | "custom_field.asana_created_field" | "custom_field.created_by" | "custom_field.created_by.name" | "custom_field.currency_code" | "custom_field.custom_label" | "custom_field.custom_label_position" | "custom_field.date_value" | "custom_field.date_value.date" | "custom_field.date_value.date_time" | "custom_field.default_access_level" | "custom_field.description" | "custom_field.display_value" | "custom_field.enabled" | "custom_field.enum_options" | "custom_field.enum_options.color" | "custom_field.enum_options.enabled" | "custom_field.enum_options.name" | "custom_field.enum_value" | "custom_field.enum_value.color" | "custom_field.enum_value.enabled" | "custom_field.enum_value.name" | "custom_field.format" | "custom_field.has_notifications_enabled" | "custom_field.html_text_value" | "custom_field.id_prefix" | "custom_field.input_restrictions" | "custom_field.is_formula_field" | "custom_field.is_global_to_workspace" | "custom_field.is_value_read_only" | "custom_field.multi_enum_values" | "custom_field.multi_enum_values.color" | "custom_field.multi_enum_values.enabled" | "custom_field.multi_enum_values.name" | "custom_field.name" | "custom_field.number_value" | "custom_field.people_value" | "custom_field.people_value.name" | "custom_field.precision" | "custom_field.privacy_setting" | "custom_field.reference_value" | "custom_field.reference_value.name" | "custom_field.representation_type" | "custom_field.resource_subtype" | "custom_field.text_value" | "custom_field.type" | "is_important" | "parent" | "parent.name" | "project" | "project.name")[];
  }) => Promise<{ data?: (CustomFieldSettingResponse)[] }>;

  /**
   * <b>Required scope: </b><code>custom_fields:write</code>  Creates a new custom field in a workspace. Every custom field is required to be created in a specific workspace, and this workspace cannot be changed once set.  A custom field’s name must be unique within a workspace and not conflict with names of existing task properties such as `Due Date` or `Assignee`. A custom field’s type must be one of `text`, `enum`, `multi_enum`, `number`, `date`, or `people`.  Returns the full record of the newly created custom field.
   */
  createCustomField: (input: {
    data?: CustomFieldCreateRequest;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("asana_created_field" | "created_by" | "created_by.name" | "currency_code" | "custom_label" | "custom_label_position" | "date_value" | "date_value.date" | "date_value.date_time" | "default_access_level" | "description" | "display_value" | "enabled" | "enum_options" | "enum_options.color" | "enum_options.enabled" | "enum_options.name" | "enum_value" | "enum_value.color" | "enum_value.enabled" | "enum_value.name" | "format" | "has_notifications_enabled" | "html_text_value" | "id_prefix" | "input_restrictions" | "is_formula_field" | "is_global_to_workspace" | "is_value_read_only" | "multi_enum_values" | "multi_enum_values.color" | "multi_enum_values.enabled" | "multi_enum_values.name" | "name" | "number_value" | "people_value" | "people_value.name" | "precision" | "privacy_setting" | "reference_value" | "reference_value.name" | "representation_type" | "resource_subtype" | "text_value" | "type")[];
  }) => Promise<{ data?: CustomFieldResponse }>;

  /**
   * <b>Required scope: </b><code>custom_fields:read</code>  Get the complete definition of a custom field’s metadata.  Since custom fields can be defined for one of a number of types, and these types have different data and behaviors, there are fields that are relevant to a particular type. For instance, as noted above, enum_options is only relevant for the enum type and defines the set of choices that the enum could represent. The examples below show some of these type-specific custom field definitions.
   */
  getCustomField: (input: {
    /** Globally unique identifier for the custom field. */
    custom_field_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("asana_created_field" | "created_by" | "created_by.name" | "currency_code" | "custom_label" | "custom_label_position" | "date_value" | "date_value.date" | "date_value.date_time" | "default_access_level" | "description" | "display_value" | "enabled" | "enum_options" | "enum_options.color" | "enum_options.enabled" | "enum_options.name" | "enum_value" | "enum_value.color" | "enum_value.enabled" | "enum_value.name" | "format" | "has_notifications_enabled" | "html_text_value" | "id_prefix" | "input_restrictions" | "is_formula_field" | "is_global_to_workspace" | "is_value_read_only" | "multi_enum_values" | "multi_enum_values.color" | "multi_enum_values.enabled" | "multi_enum_values.name" | "name" | "number_value" | "people_value" | "people_value.name" | "precision" | "privacy_setting" | "reference_value" | "reference_value.name" | "representation_type" | "resource_subtype" | "text_value" | "type")[];
  }) => Promise<{ data?: CustomFieldResponse }>;

  /**
   * <b>Required scope: </b><code>custom_fields:write</code>  A specific, existing custom field can be updated by making a PUT request on the URL for that custom field. Only the fields provided in the `data` block will be updated; any unspecified fields will remain unchanged When using this method, it is best to specify only those fields you wish to change, or else you may overwrite changes made by another user since you last retrieved the custom field. A custom field’s `type` cannot be updated. An enum custom field’s `enum_options` cannot be updated with this endpoint. Instead see “Work With Enum Options” for information on how to update `enum_options`. Locked custom fields can only be updated by the user who locked the field. Returns the complete updated custom field record.
   */
  updateCustomField: (input: {
    data?: CustomFieldRequest;
    /** Globally unique identifier for the custom field. */
    custom_field_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("asana_created_field" | "created_by" | "created_by.name" | "currency_code" | "custom_label" | "custom_label_position" | "date_value" | "date_value.date" | "date_value.date_time" | "default_access_level" | "description" | "display_value" | "enabled" | "enum_options" | "enum_options.color" | "enum_options.enabled" | "enum_options.name" | "enum_value" | "enum_value.color" | "enum_value.enabled" | "enum_value.name" | "format" | "has_notifications_enabled" | "html_text_value" | "id_prefix" | "input_restrictions" | "is_formula_field" | "is_global_to_workspace" | "is_value_read_only" | "multi_enum_values" | "multi_enum_values.color" | "multi_enum_values.enabled" | "multi_enum_values.name" | "name" | "number_value" | "people_value" | "people_value.name" | "precision" | "privacy_setting" | "reference_value" | "reference_value.name" | "representation_type" | "resource_subtype" | "text_value" | "type")[];
  }) => Promise<{ data?: CustomFieldResponse }>;

  /**
   * A specific, existing custom field can be deleted by making a DELETE request on the URL for that custom field. Locked custom fields can only be deleted by the user who locked the field. Returns an empty data record.
   */
  deleteCustomField: (input: {
    /** Globally unique identifier for the custom field. */
    custom_field_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * <b>Required scope: </b><code>custom_fields:read</code>  Returns a list of the compact representation of all of the custom fields in a workspace.
   */
  getCustomFieldsForWorkspace: (input: {
    /** Globally unique identifier for the workspace or organization. */
    workspace_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("asana_created_field" | "created_by" | "created_by.name" | "currency_code" | "custom_label" | "custom_label_position" | "date_value" | "date_value.date" | "date_value.date_time" | "default_access_level" | "description" | "display_value" | "enabled" | "enum_options" | "enum_options.color" | "enum_options.enabled" | "enum_options.name" | "enum_value" | "enum_value.color" | "enum_value.enabled" | "enum_value.name" | "format" | "has_notifications_enabled" | "html_text_value" | "id_prefix" | "input_restrictions" | "is_formula_field" | "is_global_to_workspace" | "is_value_read_only" | "multi_enum_values" | "multi_enum_values.color" | "multi_enum_values.enabled" | "multi_enum_values.name" | "name" | "number_value" | "offset" | "path" | "people_value" | "people_value.name" | "precision" | "privacy_setting" | "reference_value" | "reference_value.name" | "representation_type" | "resource_subtype" | "text_value" | "type" | "uri")[];
  }) => Promise<{ data?: (CustomFieldResponse)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>custom_fields:write</code>  Creates an enum option and adds it to this custom field’s list of enum options. A custom field can have at most 500 enum options (including disabled options). By default new enum options are inserted at the end of a custom field’s list. Locked custom fields can only have enum options added by the user who locked the field. Returns the full record of the newly created enum option.
   */
  createEnumOptionForCustomField: (input: {
    data?: EnumOptionRequest;
    /** Globally unique identifier for the custom field. */
    custom_field_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("color" | "enabled" | "name")[];
  }) => Promise<{ data?: EnumOption }>;

  /**
   * <b>Required scope: </b><code>custom_fields:write</code>  Moves a particular enum option to be either before or after another specified enum option in the custom field. Locked custom fields can only be reordered by the user who locked the field.
   */
  insertEnumOptionForCustomField: (input: {
    data?: EnumOptionInsertRequest;
    /** Globally unique identifier for the custom field. */
    custom_field_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("color" | "enabled" | "name")[];
  }) => Promise<{ data?: EnumOption }>;

  /**
   * <b>Required scope: </b><code>custom_fields:write</code>  Updates an existing enum option. Enum custom fields require at least one enabled enum option. Locked custom fields can only be updated by the user who locked the field. Returns the full record of the updated enum option.
   */
  updateEnumOption: (input: {
    data?: EnumOptionBase;
    /** Globally unique identifier for the enum option. */
    enum_option_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("color" | "enabled" | "name")[];
  }) => Promise<{ data?: EnumOption }>;

  /**
   * Returns a list of all of the custom types associated with an object. Currently, only projects are supported. Note that, as in all queries to collections which return compact representation, `opt_fields` can be used to include more data than is returned in the compact representation. See the [documentation for input/output options](https://developers.asana.com/docs/inputoutput-options) for more information.
   */
  getCustomTypes: (input: {
    /** Globally unique identifier for the project, which is used as a filter when retrieving all custom types. */
    project: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("name" | "offset" | "path" | "status_options" | "status_options.color" | "status_options.completion_state" | "status_options.enabled" | "status_options.name" | "uri")[];
  }) => Promise<{ data?: (CustomTypeResponse)[]; next_page?: NextPage }>;

  /**
   * Returns the complete custom type record for a single custom type.
   */
  getCustomType: (input: {
    /** Globally unique identifier for the custom type. */
    custom_type_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("name" | "status_options" | "status_options.color" | "status_options.completion_state" | "status_options.enabled" | "status_options.name")[];
  }) => Promise<{ data?: CustomTypeResponse }>;

  /**
   * Returns the full record for all events that have occurred since the sync token was created.  A `GET` request to the endpoint `/[path_to_resource]/events` can be made in lieu of including the resource ID in the data for the request.  Asana limits a single sync token to 100 events. If more than 100 events exist for a given resource, `has_more: true` will be returned in the response, indicating that there are more events to pull.  *Note: The resource returned will be the resource that triggered the event. This may be different from the one that the events were requested for. For example, a subscription to a project will contain events for tasks contained within the project.*
   */
  getEvents: (input: {
    /** A resource ID to subscribe to. The resource can be a task, project, or goal. */
    resource: string;
    /** A sync token received from the last request, or none on first sync. Events will be returned from the point in time that the sync token was generated. *Note: On your first request, omit the sync token. The response will be the same as for an expired sync token, and will include a new valid sync token.If the sync token is too old (which may happen from time to time) the API will return a `412 Precondition Failed` error, and include a fresh sync token in the response.* */
    sync?: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("action" | "change" | "change.action" | "change.added_value" | "change.field" | "change.new_value" | "change.removed_value" | "created_at" | "parent" | "parent.name" | "resource" | "resource.name" | "type" | "user" | "user.name")[];
  }) => Promise<{ data?: (EventResponse)[]; sync?: string; has_more?: boolean }>;

  /**
   * Initiates a graph export job for a given parent object (goal, team, portfolio, or project). The export will be processed asynchronously. Once initiated, use the [jobs](/reference/getjob) endpoint to monitor progress.  **Export Caching:** When exporting more than 1,000 tasks, the results are cached for 4 hours. Any new export requests made within this 4-hour window will return the same cached results rather than generating a fresh export.
   */
  createGraphExport: (input: {
    data?: GraphExportRequest;
  }) => Promise<{ data?: GraphExportResponse }>;

  /**
   * Initiates a bulk export of resources for a workspace. The export will be processed asynchronously. Once the export has been requested, its progress can be monitored using the [jobs](/reference/getjob) endpoint.  ## Supported resource types This endpoint currently supports exporting tasks, teams and messages within a workspace. Resources can be requested to be part of the export by providing the `export_request_parameters` parameter. The following resource types are supported:  ### Tasks: Tasks are formatted for exports with some differences from their documented [schema](/reference/tasks):   - `attachments` are included by default and returns an array of associated attachments.   - Attachment objects do not include `download_url` or `view_url`. The `attachments` [endpoint](/reference/attachment) should be queried for up-to-date URLs.   - `stories` are included by default and returns an array of comments and other changes made to a task  ### Teams: Teams are formatted for exports with these differences from their documented [schema](/reference/teams):   - `members` are included by default and returns an array of Users that are members of the team   - Filtering is not supported for teams.  ### Messages: The returned schema encompasses both default messages and status updates and is similar to the status update schema. The available fields for messages are:   - `gid` - The globally unique identifier for the message.   - `resource_type` - The type of resource, which is always "message".   - `resource_subtype` - Optional. The subtype of the message, which can be "default" or "status_update".   - `status_type` - The type associated with the status update. This can be one of: “on_track”, “at_risk”, “off_track”, “on_hold”, “complete”, “achieved”, “partial”, “missed”, “dropped”   - `created_by` - The user who created the message.   - `created_at` - The time at which this resource was created and sent available to other users.   - `modified_at` - The time at which this resource was last modified.   - `title` - The title of the message.   - `text` - The text content of the message.   - `html_notes` - The text content of the message with formatting as HTML. Not included by default. Can be included by using “fields” in the initial request.   - `num_likes` - The number of users who have liked this message.   - `likes` - An array of users who have liked this message.   - `stories` - Optional. Array of stories applied to the message.   - `attachments` - Optional. Array of attachments added to the message.   - `followers` - Optional. Array of users currently following the message. Users that were sent the message are treated as followers.   - `parents` - Array of objects the message was sent to. Can be a Project, Portfolio, Team or Goal. Limited to a single object for status updates.   ## Export file The final export file will be in JSON Lines format and compressed in a gzip container.  Objects are formatted according to their corresponding API schema, or limited to the fields included in the `fields` parameter. Exports currently include undeleted objects.  An object in the export will be up to date anywhere between the exports `created_at` and `completed_at`. There is no guaranteed ordering of objects in the export.  Access to the export file expires 30 days after its completion.  ## Exporting specific fields By default, each object in an export includes a predefined set of fields based on its schema. If a more limited set of fields or fields not included by default are required, the Export API allows for specifying which fields to include in the requested export.  Fields can be specified using the `fields` parameter. The fields parameter conforms to the fields optional parameter available for all Asana endpoints which is documented [here](https://developers.asana.com/docs/inputoutput-options).  Utilizing the `fields` parameter is recommended if the full object is not required, especially when a large number of objects are being exported, to reduce the overall export time.  ## Filtering resources A disjunction of two or more filters can be achieved by providing multiple `export_request_parameters` for the same resource, each with different filters. However, this approach may result in duplicate resources being returned.  ## Rate Limits A workspace is currently limited to *one* in progress export request at a given time. The request will return with a 403 Forbidden status code if the limit is exceeded.
   */
  createResourceExport: (input: {
    data?: ResourceExportRequest;
  }) => Promise<{ data?: ResourceExportResponse }>;

  /**
   * Returns the complete updated goal relationship record for a single goal relationship.
   */
  getGoalRelationship: (input: {
    /** Globally unique identifier for the goal relationship. */
    goal_relationship_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("contribution_weight" | "resource_subtype" | "supported_goal" | "supported_goal.name" | "supported_goal.owner" | "supported_goal.owner.name" | "supporting_resource" | "supporting_resource.name")[];
  }) => Promise<{ data?: GoalRelationshipResponse }>;

  /**
   * An existing goal relationship can be updated by making a PUT request on the URL for that goal relationship. Only the fields provided in the `data` block will be updated; any unspecified fields will remain unchanged.  Returns the complete updated goal relationship record.
   */
  updateGoalRelationship: (input: {
    data?: GoalRelationshipRequest;
    /** Globally unique identifier for the goal relationship. */
    goal_relationship_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("contribution_weight" | "resource_subtype" | "supported_goal" | "supported_goal.name" | "supported_goal.owner" | "supported_goal.owner.name" | "supporting_resource" | "supporting_resource.name")[];
  }) => Promise<{ data?: GoalRelationshipResponse }>;

  /**
   * Returns compact goal relationship records.
   */
  getGoalRelationships: (input: {
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** Globally unique identifier for the supported goal in the goal relationship. */
    supported_goal: string;
    /** If provided, filter to goal relationships with a given resource_subtype. */
    resource_subtype?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("contribution_weight" | "offset" | "path" | "resource_subtype" | "supported_goal" | "supported_goal.name" | "supported_goal.owner" | "supported_goal.owner.name" | "supporting_resource" | "supporting_resource.name" | "uri")[];
  }) => Promise<{ data?: (GoalRelationshipCompact)[]; next_page?: NextPage }>;

  /**
   * Creates a goal relationship by adding a supporting resource to a given goal.  Returns the newly created goal relationship record.
   */
  addSupportingRelationship: (input: {
    data?: GoalAddSupportingRelationshipRequest;
    /** Globally unique identifier for the goal. */
    goal_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("contribution_weight" | "resource_subtype" | "supported_goal" | "supported_goal.name" | "supported_goal.owner" | "supported_goal.owner.name" | "supporting_resource" | "supporting_resource.name")[];
  }) => Promise<{ data?: GoalRelationshipResponse }>;

  /**
   * Removes a goal relationship for a given parent goal.
   */
  removeSupportingRelationship: (input: {
    data?: GoalRemoveSupportingRelationshipRequest;
    /** Globally unique identifier for the goal. */
    goal_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * <b>Required scope: </b><code>goals:read</code>  <table>   <tr>     <th>Field</th>     <th>Required Scope</th>   </tr>   <tr>     <td><code>time_period</code></td>     <td><code>time_periods:read</code></td>   </tr> </table>  Returns the complete goal record for a single goal.
   */
  getGoal: (input: {
    /** Globally unique identifier for the goal. */
    goal_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("current_status_update" | "current_status_update.resource_subtype" | "current_status_update.title" | "custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "default_access_level" | "due_on" | "followers" | "followers.name" | "html_notes" | "is_workspace_level" | "liked" | "likes" | "likes.user" | "likes.user.name" | "metric" | "metric.can_manage" | "metric.currency_code" | "metric.current_display_value" | "metric.current_number_value" | "metric.initial_number_value" | "metric.is_custom_weight" | "metric.precision" | "metric.progress_source" | "metric.resource_subtype" | "metric.target_number_value" | "metric.unit" | "name" | "notes" | "num_likes" | "owner" | "owner.name" | "privacy_setting" | "start_on" | "status" | "team" | "team.name" | "time_period" | "time_period.display_name" | "time_period.end_on" | "time_period.period" | "time_period.start_on" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: GoalResponse }>;

  /**
   * An existing goal can be updated by making a PUT request on the URL for that goal. Only the fields provided in the `data` block will be updated; any unspecified fields will remain unchanged.  Returns the complete updated goal record.
   */
  updateGoal: (input: {
    data?: GoalUpdateRequest;
    /** Globally unique identifier for the goal. */
    goal_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("current_status_update" | "current_status_update.resource_subtype" | "current_status_update.title" | "custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "default_access_level" | "due_on" | "followers" | "followers.name" | "html_notes" | "is_workspace_level" | "liked" | "likes" | "likes.user" | "likes.user.name" | "metric" | "metric.can_manage" | "metric.currency_code" | "metric.current_display_value" | "metric.current_number_value" | "metric.initial_number_value" | "metric.is_custom_weight" | "metric.precision" | "metric.progress_source" | "metric.resource_subtype" | "metric.target_number_value" | "metric.unit" | "name" | "notes" | "num_likes" | "owner" | "owner.name" | "privacy_setting" | "start_on" | "status" | "team" | "team.name" | "time_period" | "time_period.display_name" | "time_period.end_on" | "time_period.period" | "time_period.start_on" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: GoalResponse }>;

  /**
   * A specific, existing goal can be deleted by making a DELETE request on the URL for that goal.  Returns an empty data record.
   */
  deleteGoal: (input: {
    /** Globally unique identifier for the goal. */
    goal_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * <b>Required scope: </b><code>goals:read</code>  Returns compact goal records.
   */
  getGoals: (input: {
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Globally unique identifier for supporting portfolio. */
    portfolio?: string;
    /** Globally unique identifier for supporting project. */
    project?: string;
    /** Globally unique identifier for supporting task. */
    task?: string;
    /** Filter to goals with is_workspace_level set to query value. Must be used with the workspace parameter. */
    is_workspace_level?: boolean;
    /** Globally unique identifier for the team. */
    team?: string;
    /** Globally unique identifier for the workspace. */
    workspace?: string;
    /** Globally unique identifiers for the time periods. */
    time_periods?: (string)[];
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("current_status_update" | "current_status_update.resource_subtype" | "current_status_update.title" | "custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "default_access_level" | "due_on" | "followers" | "followers.name" | "html_notes" | "is_workspace_level" | "liked" | "likes" | "likes.user" | "likes.user.name" | "metric" | "metric.can_manage" | "metric.currency_code" | "metric.current_display_value" | "metric.current_number_value" | "metric.initial_number_value" | "metric.is_custom_weight" | "metric.precision" | "metric.progress_source" | "metric.resource_subtype" | "metric.target_number_value" | "metric.unit" | "name" | "notes" | "num_likes" | "offset" | "owner" | "owner.name" | "path" | "privacy_setting" | "start_on" | "status" | "team" | "team.name" | "time_period" | "time_period.display_name" | "time_period.end_on" | "time_period.period" | "time_period.start_on" | "uri" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: (GoalCompact)[]; next_page?: NextPage }>;

  /**
   * Creates a new goal in a workspace or team.  Returns the full record of the newly created goal.
   */
  createGoal: (input: {
    data?: GoalRequest;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("current_status_update" | "current_status_update.resource_subtype" | "current_status_update.title" | "custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "default_access_level" | "due_on" | "followers" | "followers.name" | "html_notes" | "is_workspace_level" | "liked" | "likes" | "likes.user" | "likes.user.name" | "metric" | "metric.can_manage" | "metric.currency_code" | "metric.current_display_value" | "metric.current_number_value" | "metric.initial_number_value" | "metric.is_custom_weight" | "metric.precision" | "metric.progress_source" | "metric.resource_subtype" | "metric.target_number_value" | "metric.unit" | "name" | "notes" | "num_likes" | "owner" | "owner.name" | "privacy_setting" | "start_on" | "status" | "team" | "team.name" | "time_period" | "time_period.display_name" | "time_period.end_on" | "time_period.period" | "time_period.start_on" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: GoalResponse }>;

  /**
   * Creates and adds a goal metric to a specified goal. Note that this replaces an existing goal metric if one already exists.
   */
  createGoalMetric: (input: {
    data?: GoalMetricRequest;
    /** Globally unique identifier for the goal. */
    goal_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("current_status_update" | "current_status_update.resource_subtype" | "current_status_update.title" | "custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "default_access_level" | "due_on" | "followers" | "followers.name" | "html_notes" | "is_workspace_level" | "liked" | "likes" | "likes.user" | "likes.user.name" | "metric" | "metric.can_manage" | "metric.currency_code" | "metric.current_display_value" | "metric.current_number_value" | "metric.initial_number_value" | "metric.is_custom_weight" | "metric.precision" | "metric.progress_source" | "metric.resource_subtype" | "metric.target_number_value" | "metric.unit" | "name" | "notes" | "num_likes" | "owner" | "owner.name" | "privacy_setting" | "start_on" | "status" | "team" | "team.name" | "time_period" | "time_period.display_name" | "time_period.end_on" | "time_period.period" | "time_period.start_on" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: GoalResponse }>;

  /**
   * Updates a goal's existing metric's `current_number_value` if one exists, otherwise responds with a 400 status code.  Returns the complete updated goal metric record.
   */
  updateGoalMetric: (input: {
    data?: GoalMetricCurrentValueRequest;
    /** Globally unique identifier for the goal. */
    goal_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("current_status_update" | "current_status_update.resource_subtype" | "current_status_update.title" | "custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "default_access_level" | "due_on" | "followers" | "followers.name" | "html_notes" | "is_workspace_level" | "liked" | "likes" | "likes.user" | "likes.user.name" | "metric" | "metric.can_manage" | "metric.currency_code" | "metric.current_display_value" | "metric.current_number_value" | "metric.initial_number_value" | "metric.is_custom_weight" | "metric.precision" | "metric.progress_source" | "metric.resource_subtype" | "metric.target_number_value" | "metric.unit" | "name" | "notes" | "num_likes" | "owner" | "owner.name" | "privacy_setting" | "start_on" | "status" | "team" | "team.name" | "time_period" | "time_period.display_name" | "time_period.end_on" | "time_period.period" | "time_period.start_on" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: GoalResponse }>;

  /**
   * Adds followers to a goal. Returns the goal the followers were added to. Each goal can be associated with zero or more followers in the system. Requests to add/remove followers, if successful, will return the complete updated goal record, described above.
   */
  addFollowers: (input: {
    data?: TaskAddFollowersRequest;
    /** Globally unique identifier for the goal. */
    goal_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("current_status_update" | "current_status_update.resource_subtype" | "current_status_update.title" | "custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "default_access_level" | "due_on" | "followers" | "followers.name" | "html_notes" | "is_workspace_level" | "liked" | "likes" | "likes.user" | "likes.user.name" | "metric" | "metric.can_manage" | "metric.currency_code" | "metric.current_display_value" | "metric.current_number_value" | "metric.initial_number_value" | "metric.is_custom_weight" | "metric.precision" | "metric.progress_source" | "metric.resource_subtype" | "metric.target_number_value" | "metric.unit" | "name" | "notes" | "num_likes" | "owner" | "owner.name" | "privacy_setting" | "start_on" | "status" | "team" | "team.name" | "time_period" | "time_period.display_name" | "time_period.end_on" | "time_period.period" | "time_period.start_on" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: GoalResponse }>;

  /**
   * Removes followers from a goal. Returns the goal the followers were removed from. Each goal can be associated with zero or more followers in the system. Requests to add/remove followers, if successful, will return the complete updated goal record, described above.
   */
  removeFollowers: (input: {
    data?: TaskAddFollowersRequest;
    /** Globally unique identifier for the goal. */
    goal_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("current_status_update" | "current_status_update.resource_subtype" | "current_status_update.title" | "custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "default_access_level" | "due_on" | "followers" | "followers.name" | "html_notes" | "is_workspace_level" | "liked" | "likes" | "likes.user" | "likes.user.name" | "metric" | "metric.can_manage" | "metric.currency_code" | "metric.current_display_value" | "metric.current_number_value" | "metric.initial_number_value" | "metric.is_custom_weight" | "metric.precision" | "metric.progress_source" | "metric.resource_subtype" | "metric.target_number_value" | "metric.unit" | "name" | "notes" | "num_likes" | "owner" | "owner.name" | "privacy_setting" | "start_on" | "status" | "team" | "team.name" | "time_period" | "time_period.display_name" | "time_period.end_on" | "time_period.period" | "time_period.start_on" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: GoalResponse }>;

  /**
   * <b>Required scope: </b><code>goals:read</code>  Returns a compact representation of all of the parent goals of a goal.
   */
  getParentGoalsForGoal: (input: {
    /** Globally unique identifier for the goal. */
    goal_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("current_status_update" | "current_status_update.resource_subtype" | "current_status_update.title" | "custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "default_access_level" | "due_on" | "followers" | "followers.name" | "html_notes" | "is_workspace_level" | "liked" | "likes" | "likes.user" | "likes.user.name" | "metric" | "metric.can_manage" | "metric.currency_code" | "metric.current_display_value" | "metric.current_number_value" | "metric.initial_number_value" | "metric.is_custom_weight" | "metric.precision" | "metric.progress_source" | "metric.resource_subtype" | "metric.target_number_value" | "metric.unit" | "name" | "notes" | "num_likes" | "owner" | "owner.name" | "privacy_setting" | "start_on" | "status" | "team" | "team.name" | "time_period" | "time_period.display_name" | "time_period.end_on" | "time_period.period" | "time_period.start_on" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: (GoalCompact)[] }>;

  /**
   * <b>Required scope: </b><code>goals:write</code>  Custom fields are associated with goals by way of custom field settings.  This method creates a setting for the goal.
   */
  addCustomFieldSettingForGoal: (input: {
    data?: AddCustomFieldSettingRequest;
    /** Globally unique identifier for the goal. */
    goal_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: CustomFieldSettingResponse }>;

  /**
   * <b>Required scope: </b><code>goals:write</code>  Removes a custom field setting from a goal.
   */
  removeCustomFieldSettingForGoal: (input: {
    data?: RemoveCustomFieldSettingRequest;
    /** Globally unique identifier for the goal. */
    goal_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * <b>Required scope: </b><code>jobs:read</code>  <table>   <tr>     <th>Field</th>     <th>Required Scope</th>   </tr>   <tr>     <td><code>new_task_template</code></td>     <td><code>task_templates:read</code></td>   </tr>   <tr>     <td><code>new_portfolio</code></td>     <td><code>portfolios:read</code></td>   </tr>   <tr>     <td><code>new_project</code></td>     <td><code>projects:read</code></td>   </tr>   <tr>     <td><code>new_task</code></td>     <td><code>tasks:read</code></td>   </tr>   <tr>     <td><code>new_project_template</code></td>     <td><code>project_templates:read</code></td>   </tr> </table>  Returns the full record for a job.
   */
  getJob: (input: {
    /** Globally unique identifier for the job. */
    job_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("new_graph_export" | "new_graph_export.completed_at" | "new_graph_export.created_at" | "new_graph_export.download_url" | "new_portfolio" | "new_portfolio.name" | "new_project" | "new_project.name" | "new_project_template" | "new_project_template.name" | "new_resource_export" | "new_resource_export.completed_at" | "new_resource_export.created_at" | "new_resource_export.download_url" | "new_task" | "new_task.created_by" | "new_task.name" | "new_task.resource_subtype" | "resource_subtype" | "status")[];
  }) => Promise<{ data?: JobResponse }>;

  /**
   * Returns compact `goal_membership`, `project_membership`, `portfolio_membership`, `custom_type_membership`, or `custom_field_membership` records. The possible types for `parent` in this request are `goal`, `project`, `portfolio`, `custom_type`, or `custom_field`. An additional member (user GID or team GID) can be passed in to filter to a specific membership.  Alternatively, when `parent` is absent, you can use the `member` and `resource_subtype` parameters together to fetch all memberships of a specific type for a given member. For example, passing `member` as a team GID and `resource_subtype` as `project_membership` will return all project memberships for that team.
   */
  getMemberships: (input: {
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Globally unique identifier for `goal`, `project`, `portfolio`, `custom_type`, or `custom_field`. This parameter is optional when `resource_subtype` is provided along with `member` of type `team`. */
    parent?: string;
    /** Globally unique identifier for `team` or `user`. When used with `resource_subtype` and without `parent`, `member` must be of type `team`. For user-type memberships `parent` parameter is required to disambiguate the workspace from which memberships should be retrieved. */
    member?: string;
    /** The type of membership to return. Required when `parent` is absent. Currently supported value is `project_membership` (when `member` is a team GID, returns all project memberships for that team). */
    resource_subtype?: "project_membership";
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("offset" | "path" | "uri")[];
  }) => Promise<{ data?: (MembershipCompact)[]; next_page?: NextPage }>;

  /**
   * Creates a new membership in a `goal`, `project`, `portfolio`, `custom_type`, or `custom_field`, where members can be Teams or Users.  Returns the full record of the newly created membership.
   */
  createMembership: (input: {
    data?: CreateMembershipRequest;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: MembershipResponse }>;

  /**
   * Returns a `project_membership`, `goal_membership`, `portfolio_membership`, `custom_type_membership`, or `custom_field_membership` record for a membership id.
   */
  getMembership: (input: {
    /** Globally unique identifier for the membership. */
    membership_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: MembershipResponse }>;

  /**
   * An existing membership can be updated by making a `PUT` request on the membership. Only the fields provided in the `data` block will be updated; any unspecified fields will remain unchanged. Memberships on `goals`, `projects`, `portfolios`, `custom_types`, and `custom_fields` can be updated.  Returns the full record of the updated membership.
   */
  updateMembership: (input: {
    data?: MembershipRequest;
    /** Globally unique identifier for the membership. */
    membership_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: MembershipResponse }>;

  /**
   * A specific, existing membership for a `goal`, `project`, `portfolio`, `custom_type`, or `custom_field` can be deleted by making a `DELETE` request on the URL for that membership.  Returns an empty data record.
   */
  deleteMembership: (input: {
    /** Globally unique identifier for the membership. */
    membership_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * <b>Required scope: </b><code>ooo_entries:read</code>  Returns the complete OOO entry record for a single OOO entry.
   */
  getOooEntry: (input: {
    /** Globally unique identifier for the OOO entry. */
    ooo_entry_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("created_by" | "created_by.name" | "end_date" | "start_date" | "user" | "user.name")[];
  }) => Promise<{ data?: OooEntryResponse }>;

  /**
   * <b>Required scope: </b><code>ooo_entries:write</code>  An existing OOO entry can be updated by making a PUT request on the URL for that OOO entry. Only the fields provided in the `data` block will be updated; any unspecified fields will remain unchanged.  Returns the complete updated OOO entry record.
   */
  updateOooEntry: (input: {
    data?: OooEntryUpdateRequest;
    /** Globally unique identifier for the OOO entry. */
    ooo_entry_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("created_by" | "created_by.name" | "end_date" | "start_date" | "user" | "user.name")[];
  }) => Promise<{ data?: OooEntryResponse }>;

  /**
   * <b>Required scope: </b><code>ooo_entries:delete</code>  A specific, existing OOO entry can be deleted by making a DELETE request on the URL for that OOO entry.  Returns an empty data record.
   */
  deleteOooEntry: (input: {
    /** Globally unique identifier for the OOO entry. */
    ooo_entry_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * <b>Required scope: </b><code>ooo_entries:read</code>  Returns a list of OOO entries for the specified user.
   */
  getOooEntries: (input: {
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Globally unique identifier for the user to filter OOO entries by. */
    user: string;
    /** Globally unique identifier for the workspace. */
    workspace: string;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** An ISO 8601 date string. Filters to OOO entries that overlap with or end after this date. */
    start_date?: string;
    /** An ISO 8601 date string. Filters to OOO entries that overlap with or start before this date. */
    end_date?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("created_by" | "created_by.name" | "end_date" | "offset" | "path" | "start_date" | "uri" | "user" | "user.name")[];
  }) => Promise<{ data?: (OooEntryResponse)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>ooo_entries:write</code>  Creates a new OOO entry.  Returns the full record of the newly created OOO entry.
   */
  createOooEntry: (input: {
    data?: OooEntryCreateRequest & { [key: string]: unknown };
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("created_by" | "created_by.name" | "end_date" | "start_date" | "user" | "user.name")[];
  }) => Promise<{ data?: OooEntryResponse }>;

  /**
   * This method creates a request to export an Organization. Asana will complete the export at some point after you create the request.
   */
  createOrganizationExport: (input: {
    data?: OrganizationExportRequest;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("created_at" | "download_url" | "organization" | "organization.name" | "state")[];
  }) => Promise<{ data?: OrganizationExportResponse }>;

  /**
   * Returns details of a previously-requested Organization export.
   */
  getOrganizationExport: (input: {
    /** Globally unique identifier for the organization export. */
    organization_export_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("created_at" | "download_url" | "organization" | "organization.name" | "state")[];
  }) => Promise<{ data?: OrganizationExportResponse }>;

  /**
   * Returns a list of portfolio memberships in compact representation. You must specify `portfolio`, `portfolio` and `user`, or `workspace` and `user`.
   */
  getPortfolioMemberships: (input: {
    /** The portfolio to filter results on. */
    portfolio?: string;
    /** The workspace to filter results on. */
    workspace?: string;
    /** A string identifying a user. This can either be the string "me", an email, or the gid of a user. */
    user?: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("access_level" | "offset" | "path" | "portfolio" | "portfolio.name" | "uri" | "user" | "user.name")[];
  }) => Promise<{ data?: (DeprecatedPortfolioMembershipCompact)[]; next_page?: NextPage }>;

  /**
   * Returns the complete portfolio record for a single portfolio membership.
   */
  getPortfolioMembership: (input: {
    portfolio_membership_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("access_level" | "portfolio" | "portfolio.name" | "user" | "user.name")[];
  }) => Promise<{ data?: DeprecatedPortfolioMembershipResponse }>;

  /**
   * Returns the compact portfolio membership records for the portfolio.
   */
  getPortfolioMembershipsForPortfolio: (input: {
    /** Globally unique identifier for the portfolio. */
    portfolio_gid: string;
    /** A string identifying a user. This can either be the string "me", an email, or the gid of a user. */
    user?: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("access_level" | "offset" | "path" | "portfolio" | "portfolio.name" | "uri" | "user" | "user.name")[];
  }) => Promise<{ data?: (DeprecatedPortfolioMembershipCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>portfolios:read</code>  Returns a list of the portfolios in compact representation. The portfolios are filtered based on the following criteria: - If the request is made from a regular API user (PAT or OAuth), then only portfolios owned by the current API user are returned. - If the request is made from a Service Account without the `owner` parameter, then all portfolios across the workspace are returned. - If the request is made from a Service Account with the `owner` parameter, then only portfolios owned by the specified user are returned.
   */
  getPortfolios: (input: {
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** The workspace or organization to filter portfolios on. */
    workspace: string;
    /** The user who owns the portfolio. Currently, API users can only get a list of portfolios that they themselves own, unless the request is made from a Service Account. In the case of a Service Account, if this parameter is specified, then all portfolios owned by this parameter are returned. Otherwise, all portfolios across the workspace are returned. */
    owner?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("archived" | "color" | "created_at" | "created_by" | "created_by.name" | "current_status_update" | "current_status_update.resource_subtype" | "current_status_update.title" | "custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "default_access_level" | "due_on" | "members" | "members.name" | "name" | "offset" | "owner" | "owner.name" | "path" | "permalink_url" | "privacy_setting" | "project_templates" | "project_templates.name" | "public" | "start_on" | "uri" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: (PortfolioCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>portfolios:write</code>  Creates a new portfolio in the given workspace with the supplied name.  Note that portfolios created in the Asana UI may have some state (like the “Priority” custom field) which is automatically added to the portfolio when it is created. Portfolios created via our API will *not* be created with the same initial state to allow integrations to create their own starting state on a portfolio.
   */
  createPortfolio: (input: {
    data?: PortfolioRequest;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("archived" | "color" | "created_at" | "created_by" | "created_by.name" | "current_status_update" | "current_status_update.resource_subtype" | "current_status_update.title" | "custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "default_access_level" | "due_on" | "members" | "members.name" | "name" | "owner" | "owner.name" | "permalink_url" | "privacy_setting" | "project_templates" | "project_templates.name" | "public" | "start_on" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: PortfolioResponse }>;

  /**
   * <b>Required scope: </b><code>portfolios:read</code>  Returns the complete portfolio record for a single portfolio.
   */
  getPortfolio: (input: {
    /** Globally unique identifier for the portfolio. */
    portfolio_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("archived" | "color" | "created_at" | "created_by" | "created_by.name" | "current_status_update" | "current_status_update.resource_subtype" | "current_status_update.title" | "custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "default_access_level" | "due_on" | "members" | "members.name" | "name" | "owner" | "owner.name" | "permalink_url" | "privacy_setting" | "project_templates" | "project_templates.name" | "public" | "start_on" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: PortfolioResponse }>;

  /**
   * <b>Required scope: </b><code>portfolios:write</code>  An existing portfolio can be updated by making a PUT request on the URL for that portfolio. Only the fields provided in the `data` block will be updated; any unspecified fields will remain unchanged.  Returns the complete updated portfolio record.
   */
  updatePortfolio: (input: {
    data?: PortfolioUpdateRequest;
    /** Globally unique identifier for the portfolio. */
    portfolio_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("archived" | "color" | "created_at" | "created_by" | "created_by.name" | "current_status_update" | "current_status_update.resource_subtype" | "current_status_update.title" | "custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "default_access_level" | "due_on" | "members" | "members.name" | "name" | "owner" | "owner.name" | "permalink_url" | "privacy_setting" | "project_templates" | "project_templates.name" | "public" | "start_on" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: PortfolioResponse }>;

  /**
   * An existing portfolio can be deleted by making a DELETE request on the URL for that portfolio.  Returns an empty data record.
   */
  deletePortfolio: (input: {
    /** Globally unique identifier for the portfolio. */
    portfolio_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * <b>Required scope: </b><code>portfolios:read</code>  Get a list of the items in compact form in a portfolio.
   */
  getItemsForPortfolio: (input: {
    /** Globally unique identifier for the portfolio. */
    portfolio_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("archived" | "color" | "completed" | "completed_at" | "completed_by" | "completed_by.name" | "created_at" | "created_from_template" | "created_from_template.name" | "current_status" | "current_status.author" | "current_status.author.name" | "current_status.color" | "current_status.created_at" | "current_status.created_by" | "current_status.created_by.name" | "current_status.html_text" | "current_status.modified_at" | "current_status.text" | "current_status.title" | "current_status_update" | "current_status_update.resource_subtype" | "current_status_update.title" | "custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "default_access_level" | "default_view" | "due_date" | "due_on" | "followers" | "followers.name" | "html_notes" | "icon" | "members" | "members.name" | "minimum_access_level_for_customization" | "minimum_access_level_for_sharing" | "modified_at" | "name" | "notes" | "offset" | "owner" | "path" | "permalink_url" | "privacy_setting" | "project_brief" | "public" | "start_on" | "team" | "team.name" | "uri" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: (ProjectCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>portfolios:write</code>  Add an item to a portfolio. Returns an empty data block.
   */
  addItemForPortfolio: (input: {
    data?: PortfolioAddItemRequest;
    /** Globally unique identifier for the portfolio. */
    portfolio_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * <b>Required scope: </b><code>portfolios:write</code>  Remove an item from a portfolio. Returns an empty data block.
   */
  removeItemForPortfolio: (input: {
    data?: PortfolioRemoveItemRequest;
    /** Globally unique identifier for the portfolio. */
    portfolio_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * <b>Required scope: </b><code>portfolios:write</code>  Custom fields are associated with portfolios by way of custom field settings.  This method creates a setting for the portfolio.
   */
  addCustomFieldSettingForPortfolio: (input: {
    data?: AddCustomFieldSettingRequest;
    /** Globally unique identifier for the portfolio. */
    portfolio_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: CustomFieldSettingResponse }>;

  /**
   * <b>Required scope: </b><code>portfolios:write</code>  Removes a custom field setting from a portfolio.
   */
  removeCustomFieldSettingForPortfolio: (input: {
    data?: RemoveCustomFieldSettingRequest;
    /** Globally unique identifier for the portfolio. */
    portfolio_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * Adds the specified list of users as members of the portfolio. Returns the updated portfolio record.
   */
  addMembersForPortfolio: (input: {
    data?: AddMembersRequest;
    /** Globally unique identifier for the portfolio. */
    portfolio_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("archived" | "color" | "created_at" | "created_by" | "created_by.name" | "current_status_update" | "current_status_update.resource_subtype" | "current_status_update.title" | "custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "default_access_level" | "due_on" | "members" | "members.name" | "name" | "owner" | "owner.name" | "permalink_url" | "privacy_setting" | "project_templates" | "project_templates.name" | "public" | "start_on" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: PortfolioResponse }>;

  /**
   * Removes the specified list of users from members of the portfolio. Returns the updated portfolio record.
   */
  removeMembersForPortfolio: (input: {
    data?: RemoveMembersRequest;
    /** Globally unique identifier for the portfolio. */
    portfolio_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("archived" | "color" | "created_at" | "created_by" | "created_by.name" | "current_status_update" | "current_status_update.resource_subtype" | "current_status_update.title" | "custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "default_access_level" | "due_on" | "members" | "members.name" | "name" | "owner" | "owner.name" | "permalink_url" | "privacy_setting" | "project_templates" | "project_templates.name" | "public" | "start_on" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: PortfolioResponse }>;

  /**
   * <b>Required scope: </b><code>portfolios:write</code>  Creates and returns a job that will asynchronously handle the duplication.
   */
  duplicatePortfolio: (input: {
    data?: PortfolioDuplicateRequest;
    /** Globally unique identifier for the portfolio. */
    portfolio_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("new_graph_export" | "new_graph_export.completed_at" | "new_graph_export.created_at" | "new_graph_export.download_url" | "new_portfolio" | "new_portfolio.name" | "new_project" | "new_project.name" | "new_project_template" | "new_project_template.name" | "new_resource_export" | "new_resource_export.completed_at" | "new_resource_export.created_at" | "new_resource_export.download_url" | "new_task" | "new_task.created_by" | "new_task.name" | "new_task.resource_subtype" | "resource_subtype" | "status")[];
  }) => Promise<{ data?: JobResponse }>;

  /**
   * Get the full record for a project brief.
   */
  getProjectBrief: (input: {
    /** Globally unique identifier for the project brief. */
    project_brief_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("html_text" | "permalink_url" | "project" | "project.name" | "text" | "title")[];
  }) => Promise<{ data?: ProjectBriefResponse }>;

  /**
   * An existing project brief can be updated by making a PUT request on the URL for that project brief. Only the fields provided in the `data` block will be updated; any unspecified fields will remain unchanged.  Returns the complete updated project brief record.
   */
  updateProjectBrief: (input: {
    data?: ProjectBriefRequest;
    /** Globally unique identifier for the project brief. */
    project_brief_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("html_text" | "permalink_url" | "project" | "project.name" | "text" | "title")[];
  }) => Promise<{ data?: ProjectBriefResponse }>;

  /**
   * Deletes a specific, existing project brief.  Returns an empty data record.
   */
  deleteProjectBrief: (input: {
    /** Globally unique identifier for the project brief. */
    project_brief_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * Creates a new project brief.  Returns the full record of the newly created project brief.
   */
  createProjectBrief: (input: {
    data?: ProjectBriefRequest;
    /** Globally unique identifier for the project. */
    project_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("html_text" | "permalink_url" | "project" | "project.name" | "text" | "title")[];
  }) => Promise<{ data?: ProjectBriefResponse }>;

  /**
   * Returns the complete project record for a single project membership.
   */
  getProjectMembership: (input: {
    project_membership_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("access_level" | "member" | "member.name" | "parent" | "parent.name" | "project" | "project.name" | "user" | "user.name" | "write_access")[];
  }) => Promise<{ data?: ProjectMembershipNormalResponse }>;

  /**
   * Returns the compact project membership records for the project.
   */
  getProjectMembershipsForProject: (input: {
    /** Globally unique identifier for the project. */
    project_gid: string;
    /** A string identifying a user. This can either be the string "me", an email, or the gid of a user. */
    user?: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("access_level" | "member" | "member.name" | "offset" | "parent" | "parent.name" | "path" | "uri")[];
  }) => Promise<{ data?: (ProjectMembershipCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>project_portfolio_settings:read</code>  Returns the complete project portfolio setting record for a single project portfolio setting.
   */
  getProjectPortfolioSetting: (input: {
    /** Globally unique identifier for the project portfolio setting. */
    project_portfolio_setting_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("created_at" | "is_access_control_inherited" | "portfolio" | "project")[];
  }) => Promise<{ data?: ProjectPortfolioSettingResponse }>;

  /**
   * <b>Required scope: </b><code>project_portfolio_settings:write</code>  An existing project portfolio setting can be updated by making a PUT request on the URL for that setting. Only the fields provided in the `data` block will be updated; any unspecified fields will remain unchanged.  Returns the complete updated project portfolio setting record.
   */
  updateProjectPortfolioSetting: (input: {
    data?: ProjectPortfolioSettingUpdateRequest;
    /** Globally unique identifier for the project portfolio setting. */
    project_portfolio_setting_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("created_at" | "is_access_control_inherited" | "portfolio" | "project")[];
  }) => Promise<{ data?: ProjectPortfolioSettingResponse }>;

  /**
   * <b>Required scope: </b><code>project_portfolio_settings:read</code>  Returns a compact representation of all of the project portfolio settings for the given project.
   */
  getProjectPortfolioSettingsForProject: (input: {
    /** Globally unique identifier for the project. */
    project_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("created_at" | "is_access_control_inherited" | "offset" | "path" | "portfolio" | "project" | "uri")[];
  }) => Promise<{ data?: (ProjectPortfolioSettingCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>project_portfolio_settings:read</code>  Returns a compact representation of all of the project portfolio settings for the given portfolio.
   */
  getProjectPortfolioSettingsForPortfolio: (input: {
    /** Globally unique identifier for the portfolio. */
    portfolio_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("created_at" | "is_access_control_inherited" | "offset" | "path" | "portfolio" | "project" | "uri")[];
  }) => Promise<{ data?: (ProjectPortfolioSettingCompact)[]; next_page?: NextPage }>;

  /**
   * *Deprecated: new integrations should prefer the `/status_updates/{status_gid}` route.*  Returns the complete record for a single status update.
   */
  getProjectStatus: (input: {
    /** The project status update to get. */
    project_status_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("author" | "author.name" | "color" | "created_at" | "created_by" | "created_by.name" | "html_text" | "modified_at" | "text" | "title")[];
  }) => Promise<{ data?: ProjectStatusResponse }>;

  /**
   * *Deprecated: new integrations should prefer the `/status_updates/{status_gid}` route.*  Deletes a specific, existing project status update.  Returns an empty data record.
   */
  deleteProjectStatus: (input: {
    /** The project status update to get. */
    project_status_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * *Deprecated: new integrations should prefer the `/status_updates` route.*  Returns the compact project status update records for all updates on the project.
   */
  getProjectStatusesForProject: (input: {
    /** Globally unique identifier for the project. */
    project_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("author" | "author.name" | "color" | "created_at" | "created_by" | "created_by.name" | "html_text" | "modified_at" | "offset" | "path" | "text" | "title" | "uri")[];
  }) => Promise<{ data?: (ProjectStatusCompact)[]; next_page?: NextPage }>;

  /**
   * *Deprecated: new integrations should prefer the `/status_updates` route.*  Creates a new status update on the project.  Returns the full record of the newly created project status update.
   */
  createProjectStatusForProject: (input: {
    data?: ProjectStatusRequest;
    /** Globally unique identifier for the project. */
    project_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("author" | "author.name" | "color" | "created_at" | "created_by" | "created_by.name" | "html_text" | "modified_at" | "text" | "title")[];
  }) => Promise<{ data?: ProjectStatusResponse }>;

  /**
   * <b>Required scope: </b><code>project_templates:read</code>  Returns the complete project template record for a single project template.
   */
  getProjectTemplate: (input: {
    /** Globally unique identifier for the project template. */
    project_template_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("color" | "description" | "html_description" | "name" | "owner" | "public" | "requested_dates" | "requested_dates.description" | "requested_dates.name" | "requested_roles" | "requested_roles.name" | "team" | "team.name")[];
  }) => Promise<{ data?: ProjectTemplateResponse }>;

  /**
   * A specific, existing project template can be deleted by making a DELETE request on the URL for that project template.  Returns an empty data record.
   */
  deleteProjectTemplate: (input: {
    /** Globally unique identifier for the project template. */
    project_template_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * <b>Required scope: </b><code>project_templates:read</code>  Returns the compact project template records for all project templates in the given team or workspace.
   */
  getProjectTemplates: (input: {
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** The workspace to filter results on. */
    workspace?: string;
    /** The team to filter projects on. */
    team?: string;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("color" | "description" | "html_description" | "name" | "offset" | "owner" | "path" | "public" | "requested_dates" | "requested_dates.description" | "requested_dates.name" | "requested_roles" | "requested_roles.name" | "team" | "team.name" | "uri")[];
  }) => Promise<{ data?: (ProjectTemplateCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>project_templates:read</code>  Returns the compact project template records for all project templates in the team.
   */
  getProjectTemplatesForTeam: (input: {
    /** Globally unique identifier for the team. */
    team_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("color" | "description" | "html_description" | "name" | "offset" | "owner" | "path" | "public" | "requested_dates" | "requested_dates.description" | "requested_dates.name" | "requested_roles" | "requested_roles.name" | "team" | "team.name" | "uri")[];
  }) => Promise<{ data?: (ProjectTemplateCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>projects:write</code>  Creates and returns a job that will asynchronously handle the project instantiation.  To form this request, it is recommended to first make a request to [get a project template](/reference/getprojecttemplate). Then, from the response, copy the `gid` from the object in the `requested_dates` array. This `gid` should be used in `requested_dates` to instantiate a project.  _Note: The body of this request will differ if your workspace is an organization. To determine if your workspace is an organization, use the [is_organization](/reference/workspaces) parameter._
   */
  instantiateProject: (input: {
    data?: ProjectTemplateInstantiateProjectRequest;
    /** Globally unique identifier for the project template. */
    project_template_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("new_graph_export" | "new_graph_export.completed_at" | "new_graph_export.created_at" | "new_graph_export.download_url" | "new_portfolio" | "new_portfolio.name" | "new_project" | "new_project.name" | "new_project_template" | "new_project_template.name" | "new_resource_export" | "new_resource_export.completed_at" | "new_resource_export.created_at" | "new_resource_export.download_url" | "new_task" | "new_task.created_by" | "new_task.name" | "new_task.resource_subtype" | "resource_subtype" | "status")[];
  }) => Promise<{ data?: JobResponse }>;

  /**
   * <b>Required scope: </b><code>projects:read</code>  Returns the compact project records for some filtered set of projects. Use one or more of the parameters provided to filter the projects returned. *Note: This endpoint may timeout for large domains. Try filtering by team!* **The `team` filter is deprecated.** Please use `GET /memberships` with `{ member: team, resource_subtype: project_membership }` to find projects shared with a team.
   */
  getProjects: (input: {
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** The workspace or organization to filter projects on. */
    workspace?: string;
    /** **Deprecated.** The team to filter projects on. Please use `GET /memberships` with `{ member: team, resource_subtype: project_membership }` instead. */
    team?: string;
    /** Only return projects whose `archived` field takes on the value of this parameter. */
    archived?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("archived" | "color" | "completed" | "completed_at" | "completed_by" | "completed_by.name" | "created_at" | "created_from_template" | "created_from_template.name" | "current_status" | "current_status.author" | "current_status.author.name" | "current_status.color" | "current_status.created_at" | "current_status.created_by" | "current_status.created_by.name" | "current_status.html_text" | "current_status.modified_at" | "current_status.text" | "current_status.title" | "current_status_update" | "current_status_update.resource_subtype" | "current_status_update.title" | "custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "default_access_level" | "default_view" | "due_date" | "due_on" | "followers" | "followers.name" | "html_notes" | "icon" | "members" | "members.name" | "minimum_access_level_for_customization" | "minimum_access_level_for_sharing" | "modified_at" | "name" | "notes" | "offset" | "owner" | "path" | "permalink_url" | "privacy_setting" | "project_brief" | "public" | "start_on" | "team" | "team.name" | "uri" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: (ProjectCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>projects:write</code>  Create a new project in a workspace or team.  Every project is required to be created in a specific workspace or organization, and this cannot be changed once set. Note that you can use the `workspace` parameter regardless of whether or not it is an organization.  If the workspace for your project is an organization, you must also supply a `team` to share the project with.  Returns the full record of the newly created project.  **Deprecation notice:** The `team` parameter and the `private_to_team` value for `privacy_setting` are deprecated. When either is included in the request, the `Asana-Change` response header will indicate an affected deprecation. Clients should switch to using `POST /memberships` with `{ parent: project, member: team }` to share a project with a team after creation.
   */
  createProject: (input: {
    data?: ProjectRequest;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("archived" | "color" | "completed" | "completed_at" | "completed_by" | "completed_by.name" | "created_at" | "created_from_template" | "created_from_template.name" | "current_status" | "current_status.author" | "current_status.author.name" | "current_status.color" | "current_status.created_at" | "current_status.created_by" | "current_status.created_by.name" | "current_status.html_text" | "current_status.modified_at" | "current_status.text" | "current_status.title" | "current_status_update" | "current_status_update.resource_subtype" | "current_status_update.title" | "custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "default_access_level" | "default_view" | "due_date" | "due_on" | "followers" | "followers.name" | "html_notes" | "icon" | "members" | "members.name" | "minimum_access_level_for_customization" | "minimum_access_level_for_sharing" | "modified_at" | "name" | "notes" | "owner" | "permalink_url" | "privacy_setting" | "project_brief" | "public" | "start_on" | "team" | "team.name" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: ProjectResponse }>;

  /**
   * <b>Required scope: </b><code>projects:read</code>  <table>   <tr>     <th>Field</th>     <th>Required Scope</th>   </tr>   <tr>     <td><code>team</code></td>     <td><code>teams:read</code></td>   </tr> </table>  Returns the complete project record for a single project.
   */
  getProject: (input: {
    /** Globally unique identifier for the project. */
    project_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("archived" | "color" | "completed" | "completed_at" | "completed_by" | "completed_by.name" | "created_at" | "created_from_template" | "created_from_template.name" | "current_status" | "current_status.author" | "current_status.author.name" | "current_status.color" | "current_status.created_at" | "current_status.created_by" | "current_status.created_by.name" | "current_status.html_text" | "current_status.modified_at" | "current_status.text" | "current_status.title" | "current_status_update" | "current_status_update.resource_subtype" | "current_status_update.title" | "custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "default_access_level" | "default_view" | "due_date" | "due_on" | "followers" | "followers.name" | "html_notes" | "icon" | "members" | "members.name" | "minimum_access_level_for_customization" | "minimum_access_level_for_sharing" | "modified_at" | "name" | "notes" | "owner" | "permalink_url" | "privacy_setting" | "project_brief" | "public" | "start_on" | "team" | "team.name" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: ProjectResponse }>;

  /**
   * <b>Required scope: </b><code>projects:write</code>  A specific, existing project can be updated by making a PUT request on the URL for that project. Only the fields provided in the `data` block will be updated; any unspecified fields will remain unchanged.  When using this method, it is best to specify only those fields you wish to change, or else you may overwrite changes made by another user since you last retrieved the task.  Returns the complete updated project record.  **Deprecation notice:** Updating the `team` field is deprecated. When this field is included in the request, the `Asana-Change` response header will indicate an affected deprecation. Clients should switch to using `POST /memberships` with `{ parent: project, member: team }` to share a project with a team.
   */
  updateProject: (input: {
    data?: ProjectUpdateRequest;
    /** Globally unique identifier for the project. */
    project_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("archived" | "color" | "completed" | "completed_at" | "completed_by" | "completed_by.name" | "created_at" | "created_from_template" | "created_from_template.name" | "current_status" | "current_status.author" | "current_status.author.name" | "current_status.color" | "current_status.created_at" | "current_status.created_by" | "current_status.created_by.name" | "current_status.html_text" | "current_status.modified_at" | "current_status.text" | "current_status.title" | "current_status_update" | "current_status_update.resource_subtype" | "current_status_update.title" | "custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "default_access_level" | "default_view" | "due_date" | "due_on" | "followers" | "followers.name" | "html_notes" | "icon" | "members" | "members.name" | "minimum_access_level_for_customization" | "minimum_access_level_for_sharing" | "modified_at" | "name" | "notes" | "owner" | "permalink_url" | "privacy_setting" | "project_brief" | "public" | "start_on" | "team" | "team.name" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: ProjectResponse }>;

  /**
   * <b>Required scope: </b><code>projects:delete</code>  A specific, existing project can be deleted by making a DELETE request on the URL for that project.  Returns an empty data record.
   */
  deleteProject: (input: {
    /** Globally unique identifier for the project. */
    project_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * <b>Required scope: </b><code>projects:write</code>  Creates and returns a job that will asynchronously handle the duplication.
   */
  duplicateProject: (input: {
    data?: ProjectDuplicateRequest;
    /** Globally unique identifier for the project. */
    project_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("new_graph_export" | "new_graph_export.completed_at" | "new_graph_export.created_at" | "new_graph_export.download_url" | "new_portfolio" | "new_portfolio.name" | "new_project" | "new_project.name" | "new_project_template" | "new_project_template.name" | "new_resource_export" | "new_resource_export.completed_at" | "new_resource_export.created_at" | "new_resource_export.download_url" | "new_task" | "new_task.created_by" | "new_task.name" | "new_task.resource_subtype" | "resource_subtype" | "status")[];
  }) => Promise<{ data?: JobResponse }>;

  /**
   * <b>Required scope: </b><code>projects:read</code>  Returns a compact representation of all of the projects the task is in.
   */
  getProjectsForTask: (input: {
    /** The task to operate on. */
    task_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("archived" | "color" | "completed" | "completed_at" | "completed_by" | "completed_by.name" | "created_at" | "created_from_template" | "created_from_template.name" | "current_status" | "current_status.author" | "current_status.author.name" | "current_status.color" | "current_status.created_at" | "current_status.created_by" | "current_status.created_by.name" | "current_status.html_text" | "current_status.modified_at" | "current_status.text" | "current_status.title" | "current_status_update" | "current_status_update.resource_subtype" | "current_status_update.title" | "custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "default_access_level" | "default_view" | "due_date" | "due_on" | "followers" | "followers.name" | "html_notes" | "icon" | "members" | "members.name" | "minimum_access_level_for_customization" | "minimum_access_level_for_sharing" | "modified_at" | "name" | "notes" | "offset" | "owner" | "path" | "permalink_url" | "privacy_setting" | "project_brief" | "public" | "start_on" | "team" | "team.name" | "uri" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: (ProjectCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>projects:read</code>  Returns the compact project records for all projects in the team.
   */
  getProjectsForTeam: (input: {
    /** Globally unique identifier for the team. */
    team_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** Only return projects whose `archived` field takes on the value of this parameter. */
    archived?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("archived" | "color" | "completed" | "completed_at" | "completed_by" | "completed_by.name" | "created_at" | "created_from_template" | "created_from_template.name" | "current_status" | "current_status.author" | "current_status.author.name" | "current_status.color" | "current_status.created_at" | "current_status.created_by" | "current_status.created_by.name" | "current_status.html_text" | "current_status.modified_at" | "current_status.text" | "current_status.title" | "current_status_update" | "current_status_update.resource_subtype" | "current_status_update.title" | "custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "default_access_level" | "default_view" | "due_date" | "due_on" | "followers" | "followers.name" | "html_notes" | "icon" | "members" | "members.name" | "minimum_access_level_for_customization" | "minimum_access_level_for_sharing" | "modified_at" | "name" | "notes" | "offset" | "owner" | "path" | "permalink_url" | "privacy_setting" | "project_brief" | "public" | "start_on" | "team" | "team.name" | "uri" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: (ProjectCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>projects:write</code>  Creates a project shared with the given team.  Returns the full record of the newly created project.
   */
  createProjectForTeam: (input: {
    data?: ProjectRequest;
    /** Globally unique identifier for the team. */
    team_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("archived" | "color" | "completed" | "completed_at" | "completed_by" | "completed_by.name" | "created_at" | "created_from_template" | "created_from_template.name" | "current_status" | "current_status.author" | "current_status.author.name" | "current_status.color" | "current_status.created_at" | "current_status.created_by" | "current_status.created_by.name" | "current_status.html_text" | "current_status.modified_at" | "current_status.text" | "current_status.title" | "current_status_update" | "current_status_update.resource_subtype" | "current_status_update.title" | "custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "default_access_level" | "default_view" | "due_date" | "due_on" | "followers" | "followers.name" | "html_notes" | "icon" | "members" | "members.name" | "minimum_access_level_for_customization" | "minimum_access_level_for_sharing" | "modified_at" | "name" | "notes" | "owner" | "permalink_url" | "privacy_setting" | "project_brief" | "public" | "start_on" | "team" | "team.name" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: ProjectResponse }>;

  /**
   * <b>Required scope: </b><code>projects:read</code>  Returns the compact project records for all projects in the workspace. *Note: This endpoint may timeout for large domains. To fetch projects shared with a specific team, use `GET /memberships` with `member` set to the team GID and `resource_subtype` set to `project_membership`.*
   */
  getProjectsForWorkspace: (input: {
    /** Globally unique identifier for the workspace or organization. */
    workspace_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** Only return projects whose `archived` field takes on the value of this parameter. */
    archived?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("archived" | "color" | "completed" | "completed_at" | "completed_by" | "completed_by.name" | "created_at" | "created_from_template" | "created_from_template.name" | "current_status" | "current_status.author" | "current_status.author.name" | "current_status.color" | "current_status.created_at" | "current_status.created_by" | "current_status.created_by.name" | "current_status.html_text" | "current_status.modified_at" | "current_status.text" | "current_status.title" | "current_status_update" | "current_status_update.resource_subtype" | "current_status_update.title" | "custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "default_access_level" | "default_view" | "due_date" | "due_on" | "followers" | "followers.name" | "html_notes" | "icon" | "members" | "members.name" | "minimum_access_level_for_customization" | "minimum_access_level_for_sharing" | "modified_at" | "name" | "notes" | "offset" | "owner" | "path" | "permalink_url" | "privacy_setting" | "project_brief" | "public" | "start_on" | "team" | "team.name" | "uri" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: (ProjectCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>projects:write</code>  Creates a project in the workspace.  If the workspace for your project is an organization, you must also supply a team to share the project with.  Returns the full record of the newly created project.
   */
  createProjectForWorkspace: (input: {
    data?: ProjectRequest;
    /** Globally unique identifier for the workspace or organization. */
    workspace_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("archived" | "color" | "completed" | "completed_at" | "completed_by" | "completed_by.name" | "created_at" | "created_from_template" | "created_from_template.name" | "current_status" | "current_status.author" | "current_status.author.name" | "current_status.color" | "current_status.created_at" | "current_status.created_by" | "current_status.created_by.name" | "current_status.html_text" | "current_status.modified_at" | "current_status.text" | "current_status.title" | "current_status_update" | "current_status_update.resource_subtype" | "current_status_update.title" | "custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "default_access_level" | "default_view" | "due_date" | "due_on" | "followers" | "followers.name" | "html_notes" | "icon" | "members" | "members.name" | "minimum_access_level_for_customization" | "minimum_access_level_for_sharing" | "modified_at" | "name" | "notes" | "owner" | "permalink_url" | "privacy_setting" | "project_brief" | "public" | "start_on" | "team" | "team.name" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: ProjectResponse }>;

  /**
   * <b>Required scope: </b><code>projects:read</code>  To mirror the functionality of the Asana web app's advanced search feature, the Asana API has a project search endpoint that allows you to build complex filters to find and retrieve the exact data you need. #### Premium access Like the Asana web product's advance search feature, this search endpoint will only be available to premium Asana users. A user is premium if any of the following is true:  - The workspace in which the search is being performed is a premium workspace - The user is a member of a premium team inside the workspace  Even if a user is only a member of a premium team inside a non-premium workspace, search will allow them to find data anywhere in the workspace, not just inside the premium team. Making a search request using credentials of a non-premium user will result in a `402 Payment Required` error. #### Pagination Search results are not stable; repeating the same query multiple times may return the data in a different order, even if the data do not change. Because of this, the traditional [pagination](/docs/pagination) available elsewhere in the Asana API is not available here. However, you can paginate manually by sorting the search results by their creation time and then modifying each subsequent query to exclude data you have already seen. Page sizes are limited to a maximum of 100 items, and can be specified by the `limit` query parameter. #### Eventual consistency Changes in Asana (regardless of whether they’re made though the web product or the API) are forwarded to our search infrastructure to be indexed. This process can take between 10 and 60 seconds to complete under normal operation, and longer during some production incidents. Making a change to a project that would alter its presence in a particular search query will not be reflected immediately. This is also true of the advanced search feature in the web product. Because of this delay, the search endpoint is not suited for use cases that require immediate consistency after writes. If you need read-your-write behavior or strongly consistent results, we recommend using [Get multiple projects](/reference/getprojects) instead. #### Rate limits You may receive a `429 Too Many Requests` response if you hit any of our [rate limits](/docs/rate-limits). #### Custom field parameters | Parameter name | Custom field type | Accepted type | |---|---|---| | custom_fields.{gid}.is_set | All | Boolean | | custom_fields.{gid}.value | Text | String | | custom_fields.{gid}.value | Number | Number | | custom_fields.{gid}.value | Enum | Enum option ID | | custom_fields.{gid}.starts_with | Text only | String | | custom_fields.{gid}.ends_with | Text only | String | | custom_fields.{gid}.contains | Text only | String | | custom_fields.{gid}.less_than | Number only | Number | | custom_fields.{gid}.greater_than | Number only | Number |   For example, if the gid of the custom field is 12345, the query parameter to find projects where it is set would be `custom_fields.12345.is_set=true`. To match an exact value for an enum custom field, use the gid of the desired enum option and not the name of the enum option: `custom_fields.12345.value=67890`.  **Not Supported**: searching for multiple exact matches of a custom field, searching for multi-enum custom field
   */
  searchProjectsForWorkspace: (input: {
    /** Globally unique identifier for the workspace or organization. */
    workspace_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Performs full-text search on the project name. */
    text?: string;
    /** One of `due_date`, `created_at`, `completed_at`, or `modified_at`, defaults to `modified_at`. */
    sort_by?: "due_date" | "created_at" | "completed_at" | "modified_at";
    /** Default `false`. */
    sort_ascending?: boolean;
    /** Filter on project completion status. */
    completed?: boolean;
    /** Comma-separated list of team IDs. */
    "teams.any"?: string;
    /** Comma-separated list of user identifiers to filter on as project owners. This can either be the string "me", an email, or the gid of a user. */
    "owner.any"?: string;
    /** Comma-separated list of user identifiers to filter on as members. This can either be the string "me", an email, or the gid of a user. */
    "members.any"?: string;
    /** Comma-separated list of user identifiers to exclude as members. This can either be the string "me", an email, or the gid of a user. */
    "members.not"?: string;
    /** Comma-separated list of portfolio IDs to filter on. */
    "portfolios.any"?: string;
    /** ISO 8601 date string or `null`. */
    completed_on?: string | null;
    /** ISO 8601 date string. */
    "completed_on.before"?: string;
    /** ISO 8601 date string. */
    "completed_on.after"?: string;
    /** ISO 8601 datetime string. */
    "completed_at.before"?: string;
    /** ISO 8601 datetime string. */
    "completed_at.after"?: string;
    /** ISO 8601 date string or `null`. */
    created_on?: string | null;
    /** ISO 8601 date string. */
    "created_on.before"?: string;
    /** ISO 8601 date string. */
    "created_on.after"?: string;
    /** ISO 8601 datetime string. */
    "created_at.before"?: string;
    /** ISO 8601 datetime string. */
    "created_at.after"?: string;
    /** ISO 8601 date string or `null`. */
    due_on?: string | null;
    /** ISO 8601 date string. */
    "due_on.before"?: string;
    /** ISO 8601 date string. */
    "due_on.after"?: string;
    /** ISO 8601 datetime string. */
    "due_at.before"?: string;
    /** ISO 8601 datetime string. */
    "due_at.after"?: string;
    /** ISO 8601 date string or `null`. */
    start_on?: string | null;
    /** ISO 8601 date string. */
    "start_on.before"?: string;
    /** ISO 8601 date string. */
    "start_on.after"?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("archived" | "color" | "completed" | "completed_at" | "completed_by" | "completed_by.name" | "created_at" | "created_from_template" | "created_from_template.name" | "current_status" | "current_status.author" | "current_status.author.name" | "current_status.color" | "current_status.created_at" | "current_status.created_by" | "current_status.created_by.name" | "current_status.html_text" | "current_status.modified_at" | "current_status.text" | "current_status.title" | "current_status_update" | "current_status_update.resource_subtype" | "current_status_update.title" | "custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "default_access_level" | "default_view" | "due_date" | "due_on" | "followers" | "followers.name" | "html_notes" | "icon" | "members" | "members.name" | "minimum_access_level_for_customization" | "minimum_access_level_for_sharing" | "modified_at" | "name" | "notes" | "owner" | "permalink_url" | "privacy_setting" | "project_brief" | "public" | "start_on" | "team" | "team.name" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: (ProjectCompact)[] }>;

  /**
   * <b>Required scope: </b><code>projects:write</code>  Custom fields are associated with projects by way of custom field settings.  This method creates a setting for the project.
   */
  addCustomFieldSettingForProject: (input: {
    data?: AddCustomFieldSettingRequest;
    /** Globally unique identifier for the project. */
    project_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("custom_field" | "custom_field.asana_created_field" | "custom_field.created_by" | "custom_field.created_by.name" | "custom_field.currency_code" | "custom_field.custom_label" | "custom_field.custom_label_position" | "custom_field.date_value" | "custom_field.date_value.date" | "custom_field.date_value.date_time" | "custom_field.default_access_level" | "custom_field.description" | "custom_field.display_value" | "custom_field.enabled" | "custom_field.enum_options" | "custom_field.enum_options.color" | "custom_field.enum_options.enabled" | "custom_field.enum_options.name" | "custom_field.enum_value" | "custom_field.enum_value.color" | "custom_field.enum_value.enabled" | "custom_field.enum_value.name" | "custom_field.format" | "custom_field.has_notifications_enabled" | "custom_field.html_text_value" | "custom_field.id_prefix" | "custom_field.input_restrictions" | "custom_field.is_formula_field" | "custom_field.is_global_to_workspace" | "custom_field.is_value_read_only" | "custom_field.multi_enum_values" | "custom_field.multi_enum_values.color" | "custom_field.multi_enum_values.enabled" | "custom_field.multi_enum_values.name" | "custom_field.name" | "custom_field.number_value" | "custom_field.people_value" | "custom_field.people_value.name" | "custom_field.precision" | "custom_field.privacy_setting" | "custom_field.reference_value" | "custom_field.reference_value.name" | "custom_field.representation_type" | "custom_field.resource_subtype" | "custom_field.text_value" | "custom_field.type" | "is_important" | "parent" | "parent.name" | "project" | "project.name")[];
  }) => Promise<{ data?: CustomFieldSettingResponse }>;

  /**
   * <b>Required scope: </b><code>projects:write</code>  Removes a custom field setting from a project.
   */
  removeCustomFieldSettingForProject: (input: {
    data?: RemoveCustomFieldSettingRequest;
    /** Globally unique identifier for the project. */
    project_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * <b>Required scope: </b><code>projects:read</code>  <table>   <tr>     <th>Field</th>     <th>Required Scope</th>   </tr>   <tr>     <td><code>team</code></td>     <td><code>teams:read</code></td>   </tr> </table>  Get an object that holds task count fields. **All fields are excluded by default**. You must [opt in](/docs/inputoutput-options) using `opt_fields` to get any information from this endpoint.  This endpoint has an additional [rate limit](/docs/rate-limits) and each field counts especially high against our [cost limits](/docs/rate-limits#cost-limits).  Milestones are just tasks, so they are included in the `num_tasks`, `num_incomplete_tasks`, and `num_completed_tasks` counts.
   */
  getTaskCountsForProject: (input: {
    /** Globally unique identifier for the project. */
    project_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("num_completed_milestones" | "num_completed_tasks" | "num_incomplete_milestones" | "num_incomplete_tasks" | "num_milestones" | "num_tasks")[];
  }) => Promise<{ data?: TaskCountResponse }>;

  /**
   * Adds the specified list of users as members of the project. Note that a user being added as a member may also be added as a *follower* as a result of this operation. This is because the user's default notification settings (i.e., in the "Notifications" tab of "My Profile Settings") will override this endpoint's default behavior of setting "Tasks added" notifications to `false`. Returns the updated project record.
   */
  addMembersForProject: (input: {
    data?: AddMembersRequest;
    /** Globally unique identifier for the project. */
    project_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("archived" | "color" | "completed" | "completed_at" | "completed_by" | "completed_by.name" | "created_at" | "created_from_template" | "created_from_template.name" | "current_status" | "current_status.author" | "current_status.author.name" | "current_status.color" | "current_status.created_at" | "current_status.created_by" | "current_status.created_by.name" | "current_status.html_text" | "current_status.modified_at" | "current_status.text" | "current_status.title" | "current_status_update" | "current_status_update.resource_subtype" | "current_status_update.title" | "custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "default_access_level" | "default_view" | "due_date" | "due_on" | "followers" | "followers.name" | "html_notes" | "icon" | "members" | "members.name" | "minimum_access_level_for_customization" | "minimum_access_level_for_sharing" | "modified_at" | "name" | "notes" | "owner" | "permalink_url" | "privacy_setting" | "project_brief" | "public" | "start_on" | "team" | "team.name" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: ProjectResponse }>;

  /**
   * Removes the specified list of users from members of the project. Returns the updated project record.
   */
  removeMembersForProject: (input: {
    data?: RemoveMembersRequest;
    /** Globally unique identifier for the project. */
    project_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("archived" | "color" | "completed" | "completed_at" | "completed_by" | "completed_by.name" | "created_at" | "created_from_template" | "created_from_template.name" | "current_status" | "current_status.author" | "current_status.author.name" | "current_status.color" | "current_status.created_at" | "current_status.created_by" | "current_status.created_by.name" | "current_status.html_text" | "current_status.modified_at" | "current_status.text" | "current_status.title" | "current_status_update" | "current_status_update.resource_subtype" | "current_status_update.title" | "custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "default_access_level" | "default_view" | "due_date" | "due_on" | "followers" | "followers.name" | "html_notes" | "icon" | "members" | "members.name" | "minimum_access_level_for_customization" | "minimum_access_level_for_sharing" | "modified_at" | "name" | "notes" | "owner" | "permalink_url" | "privacy_setting" | "project_brief" | "public" | "start_on" | "team" | "team.name" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: ProjectResponse }>;

  /**
   * Adds the specified list of users as followers to the project. Followers are a subset of members who have opted in to receive "tasks added" notifications for a project. Therefore, if the users are not already members of the project, they will also become members as a result of this operation. Returns the updated project record.
   */
  addFollowersForProject: (input: {
    data?: AddFollowersRequest;
    /** Globally unique identifier for the project. */
    project_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("archived" | "color" | "completed" | "completed_at" | "completed_by" | "completed_by.name" | "created_at" | "created_from_template" | "created_from_template.name" | "current_status" | "current_status.author" | "current_status.author.name" | "current_status.color" | "current_status.created_at" | "current_status.created_by" | "current_status.created_by.name" | "current_status.html_text" | "current_status.modified_at" | "current_status.text" | "current_status.title" | "current_status_update" | "current_status_update.resource_subtype" | "current_status_update.title" | "custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "default_access_level" | "default_view" | "due_date" | "due_on" | "followers" | "followers.name" | "html_notes" | "icon" | "members" | "members.name" | "minimum_access_level_for_customization" | "minimum_access_level_for_sharing" | "modified_at" | "name" | "notes" | "owner" | "permalink_url" | "privacy_setting" | "project_brief" | "public" | "start_on" | "team" | "team.name" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: ProjectResponse }>;

  /**
   * Removes the specified list of users from following the project, this will not affect project membership status. Returns the updated project record.
   */
  removeFollowersForProject: (input: {
    data?: RemoveFollowersRequest;
    /** Globally unique identifier for the project. */
    project_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("archived" | "color" | "completed" | "completed_at" | "completed_by" | "completed_by.name" | "created_at" | "created_from_template" | "created_from_template.name" | "current_status" | "current_status.author" | "current_status.author.name" | "current_status.color" | "current_status.created_at" | "current_status.created_by" | "current_status.created_by.name" | "current_status.html_text" | "current_status.modified_at" | "current_status.text" | "current_status.title" | "current_status_update" | "current_status_update.resource_subtype" | "current_status_update.title" | "custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "default_access_level" | "default_view" | "due_date" | "due_on" | "followers" | "followers.name" | "html_notes" | "icon" | "members" | "members.name" | "minimum_access_level_for_customization" | "minimum_access_level_for_sharing" | "modified_at" | "name" | "notes" | "owner" | "permalink_url" | "privacy_setting" | "project_brief" | "public" | "start_on" | "team" | "team.name" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: ProjectResponse }>;

  /**
   * Creates and returns a job that will asynchronously handle the project template creation.
   */
  projectSaveAsTemplate: (input: {
    data?: ProjectSaveAsTemplateRequest;
    /** Globally unique identifier for the project. */
    project_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("new_graph_export" | "new_graph_export.completed_at" | "new_graph_export.created_at" | "new_graph_export.download_url" | "new_portfolio" | "new_portfolio.name" | "new_project" | "new_project.name" | "new_project_template" | "new_project_template.name" | "new_resource_export" | "new_resource_export.completed_at" | "new_resource_export.created_at" | "new_resource_export.download_url" | "new_task" | "new_task.created_by" | "new_task.name" | "new_task.resource_subtype" | "resource_subtype" | "status")[];
  }) => Promise<{ data?: JobResponse }>;

  /**
   * Returns a list of `rate` records. The possible types for `parent` in this request are `project`. An additional `resource` (`user` GID or `placeholder` GID) can be passed in to filter to a specific rate.  Modifying placeholder rates is only available for Enterprise and Enterprise+ users.
   */
  getRates: (input: {
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Globally unique identifier for `project`. */
    parent?: string;
    /** Globally unique identifier for `user` or `placeholder`. */
    resource?: string;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("offset" | "path" | "uri")[];
  }) => Promise<{ data?: (RateOrPlaceholderCompact)[]; next_page?: NextPage }>;

  /**
   * Creates a new rate for a `parent` + `resource` combination.
   */
  createRate: (input: {
    data?: RateRequest;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("created_by" | "created_by.name" | "currency_code" | "parent" | "parent.name" | "rate" | "resource" | "resource.name")[];
  }) => Promise<{ data?: RateResponse }>;

  /**
   * Returns the complete rate record for a single rate.
   */
  getRate: (input: {
    /** Globally unique identifier for the rate. */
    rate_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("created_by" | "created_by.name" | "currency_code" | "parent" | "parent.name" | "rate" | "resource" | "resource.name")[];
  }) => Promise<{ data?: RateResponse }>;

  /**
   * An existing rate can be updated by making a PUT request on the URL for that rate. Only the fields provided in the `data` block will be updated; any unspecified fields will remain unchanged. (note that at this time, the only field that can be updated is the `rate` field.)  Returns the complete updated rate record.
   */
  updateRate: (input: {
    data?: RateUpdateRequest;
    /** Globally unique identifier for the rate. */
    rate_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("created_by" | "created_by.name" | "currency_code" | "parent" | "parent.name" | "rate" | "resource" | "resource.name")[];
  }) => Promise<{ data?: RateResponse }>;

  /**
   * Deletes a rate.
   */
  deleteRate: (input: {
    /** Globally unique identifier for the rate. */
    rate_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * Returns the reactions with a specified emoji base character on the object.
   */
  getReactionsOnObject: (input: {
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** Globally unique identifier for object to fetch reactions from. Must be a GID for a status update or story. */
    target: string;
    /** Only return reactions with this emoji base character. */
    emoji_base: string;
  }) => Promise<{ data?: (ReactionCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>roles:read</code>  Returns all RBAC roles for a workspace.
   */
  getRoles: (input: {
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** The workspace or organization to filter roles on. */
    workspace?: string;
    /** Only return projects whose `archived` field takes on the value of this parameter. */
    archived?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("base_role_type" | "creation_time" | "description" | "is_standard_role" | "modified_at" | "name" | "offset" | "path" | "permissions" | "permissions.allowed_guest_invites" | "permissions.assign_roles" | "permissions.create_and_edit_ai_automations" | "permissions.create_and_edit_ai_teammates" | "permissions.create_app_authorization" | "permissions.create_global_custom_fields" | "permissions.create_pat_authorization" | "permissions.create_team" | "permissions.download_mobile_attachments" | "permissions.export_project_data" | "permissions.import_data" | "permissions.manage_roles" | "permissions.proactive_ai" | "permissions.share_goal_with_domain" | "permissions.share_portfolios_with_org" | "permissions.standard_ai" | "permissions.task_deletion_policy" | "permissions.upload_attachments" | "uri" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: (RbacRoleCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>roles:write</code>  Creates a new RBAC role in the workspace.
   */
  createRole: (input: {
    data?: RbacRoleRequest;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("base_role_type" | "creation_time" | "description" | "is_standard_role" | "modified_at" | "name" | "permissions" | "permissions.allowed_guest_invites" | "permissions.assign_roles" | "permissions.create_and_edit_ai_automations" | "permissions.create_and_edit_ai_teammates" | "permissions.create_app_authorization" | "permissions.create_global_custom_fields" | "permissions.create_pat_authorization" | "permissions.create_team" | "permissions.download_mobile_attachments" | "permissions.export_project_data" | "permissions.import_data" | "permissions.manage_roles" | "permissions.proactive_ai" | "permissions.share_goal_with_domain" | "permissions.share_portfolios_with_org" | "permissions.standard_ai" | "permissions.task_deletion_policy" | "permissions.upload_attachments" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: RbacRoleResponse }>;

  /**
   * <b>Required scope: </b><code>roles:read</code>  Returns the complete role record for a single role.
   */
  getRole: (input: {
    /** Globally unique identifier for the role. */
    role_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("base_role_type" | "creation_time" | "description" | "is_standard_role" | "modified_at" | "name" | "permissions" | "permissions.allowed_guest_invites" | "permissions.assign_roles" | "permissions.create_and_edit_ai_automations" | "permissions.create_and_edit_ai_teammates" | "permissions.create_app_authorization" | "permissions.create_global_custom_fields" | "permissions.create_pat_authorization" | "permissions.create_team" | "permissions.download_mobile_attachments" | "permissions.export_project_data" | "permissions.import_data" | "permissions.manage_roles" | "permissions.proactive_ai" | "permissions.share_goal_with_domain" | "permissions.share_portfolios_with_org" | "permissions.standard_ai" | "permissions.task_deletion_policy" | "permissions.upload_attachments" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: RbacRoleResponse }>;

  /**
   * <b>Required scope: </b><code>roles:write</code>  Updates a role in a workspace.
   */
  updateRole: (input: {
    data?: RbacRoleUpdateRequest;
    /** Globally unique identifier for the role. */
    role_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("base_role_type" | "creation_time" | "description" | "is_standard_role" | "modified_at" | "name" | "permissions" | "permissions.allowed_guest_invites" | "permissions.assign_roles" | "permissions.create_and_edit_ai_automations" | "permissions.create_and_edit_ai_teammates" | "permissions.create_app_authorization" | "permissions.create_global_custom_fields" | "permissions.create_pat_authorization" | "permissions.create_team" | "permissions.download_mobile_attachments" | "permissions.export_project_data" | "permissions.import_data" | "permissions.manage_roles" | "permissions.proactive_ai" | "permissions.share_goal_with_domain" | "permissions.share_portfolios_with_org" | "permissions.standard_ai" | "permissions.task_deletion_policy" | "permissions.upload_attachments" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: RbacRoleResponse }>;

  /**
   * <b>Required scope: </b><code>roles:delete</code>  Deletes a role from a workspace.
   */
  deleteRole: (input: {
    /** Globally unique identifier for the role. */
    role_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * Trigger a rule which uses an ["incoming web request"](/docs/incoming-web-requests) trigger.
   */
  triggerRule: (input: {
    data?: RuleTriggerRequest;
    /** The ID of the incoming web request trigger. This value is a path parameter that is automatically generated for the API endpoint. */
    rule_trigger_gid: string;
  }) => Promise<{ data?: RuleTriggerResponse }>;

  /**
   * Returns the complete record for a single section.
   */
  getSection: (input: {
    /** The globally unique identifier for the section. */
    section_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("created_at" | "name" | "project" | "project.name" | "projects" | "projects.name")[];
  }) => Promise<{ data?: SectionResponse }>;

  /**
   * A specific, existing section can be updated by making a PUT request on the URL for that project. Only the fields provided in the `data` block will be updated; any unspecified fields will remain unchanged. (note that at this time, the only field that can be updated is the `name` field.)  When using this method, it is best to specify only those fields you wish to change, or else you may overwrite changes made by another user since you last retrieved the task.  Returns the complete updated section record.
   */
  updateSection: (input: {
    data?: SectionRequest;
    /** The globally unique identifier for the section. */
    section_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("created_at" | "name" | "project" | "project.name" | "projects" | "projects.name")[];
  }) => Promise<{ data?: SectionResponse }>;

  /**
   * A specific, existing section can be deleted by making a DELETE request on the URL for that section.  Note that sections must be empty to be deleted.  The last remaining section cannot be deleted.  Returns an empty data block.
   */
  deleteSection: (input: {
    /** The globally unique identifier for the section. */
    section_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * Returns the compact records for all sections in the specified project.
   */
  getSectionsForProject: (input: {
    /** Globally unique identifier for the project. */
    project_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("created_at" | "name" | "offset" | "path" | "project" | "project.name" | "projects" | "projects.name" | "uri")[];
  }) => Promise<{ data?: (SectionCompact)[]; next_page?: NextPage }>;

  /**
   * Creates a new section in a project. Returns the full record of the newly created section.
   */
  createSectionForProject: (input: {
    data?: SectionRequest;
    /** Globally unique identifier for the project. */
    project_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("created_at" | "name" | "project" | "project.name" | "projects" | "projects.name")[];
  }) => Promise<{ data?: SectionResponse }>;

  /**
   * <b>Required scope: </b><code>tasks:write</code>  Add a task to a specific, existing section. This will remove the task from other sections of the project.  The task will be inserted at the top of a section unless an insert_before or insert_after parameter is declared.  This does not work for separators (tasks with the resource_subtype of section).
   */
  addTaskForSection: (input: {
    data?: SectionTaskInsertRequest;
    /** The globally unique identifier for the section. */
    section_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * Move sections relative to each other. One of `before_section` or `after_section` is required.  Sections cannot be moved between projects.  Returns an empty data block.
   */
  insertSectionForProject: (input: {
    data?: ProjectSectionInsertRequest;
    /** Globally unique identifier for the project. */
    project_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * Returns the complete record for a single status update.
   */
  getStatus: (input: {
    /** The status update to get. */
    status_update_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("author" | "author.name" | "created_at" | "created_by" | "created_by.name" | "hearted" | "hearts" | "hearts.user" | "hearts.user.name" | "html_text" | "liked" | "likes" | "likes.user" | "likes.user.name" | "modified_at" | "num_hearts" | "num_likes" | "parent" | "parent.name" | "reaction_summary" | "reaction_summary.count" | "reaction_summary.emoji_base" | "reaction_summary.reacted" | "reaction_summary.variant" | "resource_subtype" | "status_type" | "text" | "title")[];
  }) => Promise<{ data?: StatusUpdateResponse }>;

  /**
   * Deletes a specific, existing status update.  Returns an empty data record.
   */
  deleteStatus: (input: {
    /** The status update to get. */
    status_update_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * Returns the compact status update records for all updates on the object.
   */
  getStatusesForObject: (input: {
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** Globally unique identifier for object to fetch statuses from. Must be a GID for a project, portfolio, or goal. */
    parent: string;
    /** Only return statuses that have been created since the given time. */
    created_since?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("author" | "author.name" | "created_at" | "created_by" | "created_by.name" | "hearted" | "hearts" | "hearts.user" | "hearts.user.name" | "html_text" | "liked" | "likes" | "likes.user" | "likes.user.name" | "modified_at" | "num_hearts" | "num_likes" | "offset" | "parent" | "parent.name" | "path" | "reaction_summary" | "reaction_summary.count" | "reaction_summary.emoji_base" | "reaction_summary.reacted" | "reaction_summary.variant" | "resource_subtype" | "status_type" | "text" | "title" | "uri")[];
  }) => Promise<{ data?: (StatusUpdateCompact)[]; next_page?: NextPage }>;

  /**
   * Creates a new status update on an object. Returns the full record of the newly created status update.
   */
  createStatusForObject: (input: {
    data?: StatusUpdateRequest;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("author" | "author.name" | "created_at" | "created_by" | "created_by.name" | "hearted" | "hearts" | "hearts.user" | "hearts.user.name" | "html_text" | "liked" | "likes" | "likes.user" | "likes.user.name" | "modified_at" | "num_hearts" | "num_likes" | "parent" | "parent.name" | "reaction_summary" | "reaction_summary.count" | "reaction_summary.emoji_base" | "reaction_summary.reacted" | "reaction_summary.variant" | "resource_subtype" | "status_type" | "text" | "title")[];
  }) => Promise<{ data?: StatusUpdateResponse }>;

  /**
   * <b>Required scope: </b><code>stories:read</code>  <table>   <tr>     <th>Field</th>     <th>Required Scope</th>   </tr>   <tr>     <td><code>previews</code></td>     <td><code>attachments:read</code></td>   </tr>   <tr>     <td><code>attachments</code></td>     <td><code>attachments:read</code></td>   </tr> </table>  Returns the full record for a single story.
   */
  getStory: (input: {
    /** Globally unique identifier for the story. */
    story_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("assignee" | "assignee.name" | "created_at" | "created_by" | "created_by.name" | "custom_field" | "custom_field.date_value" | "custom_field.date_value.date" | "custom_field.date_value.date_time" | "custom_field.display_value" | "custom_field.enabled" | "custom_field.enum_options" | "custom_field.enum_options.color" | "custom_field.enum_options.enabled" | "custom_field.enum_options.name" | "custom_field.enum_value" | "custom_field.enum_value.color" | "custom_field.enum_value.enabled" | "custom_field.enum_value.name" | "custom_field.id_prefix" | "custom_field.input_restrictions" | "custom_field.is_formula_field" | "custom_field.multi_enum_values" | "custom_field.multi_enum_values.color" | "custom_field.multi_enum_values.enabled" | "custom_field.multi_enum_values.name" | "custom_field.name" | "custom_field.number_value" | "custom_field.representation_type" | "custom_field.text_value" | "custom_field.type" | "dependency" | "dependency.created_by" | "dependency.name" | "dependency.resource_subtype" | "duplicate_of" | "duplicate_of.created_by" | "duplicate_of.name" | "duplicate_of.resource_subtype" | "duplicated_from" | "duplicated_from.created_by" | "duplicated_from.name" | "duplicated_from.resource_subtype" | "follower" | "follower.name" | "hearted" | "hearts" | "hearts.user" | "hearts.user.name" | "html_text" | "is_editable" | "is_edited" | "is_pinned" | "liked" | "likes" | "likes.user" | "likes.user.name" | "new_approval_status" | "new_date_value" | "new_dates" | "new_dates.due_at" | "new_dates.due_on" | "new_dates.start_on" | "new_enum_value" | "new_enum_value.color" | "new_enum_value.enabled" | "new_enum_value.name" | "new_multi_enum_values" | "new_multi_enum_values.color" | "new_multi_enum_values.enabled" | "new_multi_enum_values.name" | "new_name" | "new_number_value" | "new_people_value" | "new_people_value.name" | "new_resource_subtype" | "new_section" | "new_section.name" | "new_text_value" | "num_hearts" | "num_likes" | "old_approval_status" | "old_date_value" | "old_dates" | "old_dates.due_at" | "old_dates.due_on" | "old_dates.start_on" | "old_enum_value" | "old_enum_value.color" | "old_enum_value.enabled" | "old_enum_value.name" | "old_multi_enum_values" | "old_multi_enum_values.color" | "old_multi_enum_values.enabled" | "old_multi_enum_values.name" | "old_name" | "old_number_value" | "old_people_value" | "old_people_value.name" | "old_resource_subtype" | "old_section" | "old_section.name" | "old_text_value" | "previews" | "previews.fallback" | "previews.footer" | "previews.header" | "previews.header_link" | "previews.html_text" | "previews.text" | "previews.title" | "previews.title_link" | "project" | "project.name" | "reaction_summary" | "reaction_summary.count" | "reaction_summary.emoji_base" | "reaction_summary.reacted" | "reaction_summary.variant" | "resource_subtype" | "source" | "sticker_name" | "story" | "story.created_at" | "story.created_by" | "story.created_by.name" | "story.resource_subtype" | "story.text" | "tag" | "tag.name" | "target" | "target.created_by" | "target.name" | "target.resource_subtype" | "task" | "task.created_by" | "task.name" | "task.resource_subtype" | "text" | "type")[];
  }) => Promise<{ data?: StoryResponse }>;

  /**
   * <b>Required scope: </b><code>stories:write</code>  Updates the story and returns the full record for the updated story. Only comment stories can have their text updated, and only comment stories and attachment stories can be pinned. Only one of `text` and `html_text` can be specified.
   */
  updateStory: (input: {
    data?: StoryRequest;
    /** Globally unique identifier for the story. */
    story_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("assignee" | "assignee.name" | "created_at" | "created_by" | "created_by.name" | "custom_field" | "custom_field.date_value" | "custom_field.date_value.date" | "custom_field.date_value.date_time" | "custom_field.display_value" | "custom_field.enabled" | "custom_field.enum_options" | "custom_field.enum_options.color" | "custom_field.enum_options.enabled" | "custom_field.enum_options.name" | "custom_field.enum_value" | "custom_field.enum_value.color" | "custom_field.enum_value.enabled" | "custom_field.enum_value.name" | "custom_field.id_prefix" | "custom_field.input_restrictions" | "custom_field.is_formula_field" | "custom_field.multi_enum_values" | "custom_field.multi_enum_values.color" | "custom_field.multi_enum_values.enabled" | "custom_field.multi_enum_values.name" | "custom_field.name" | "custom_field.number_value" | "custom_field.representation_type" | "custom_field.text_value" | "custom_field.type" | "dependency" | "dependency.created_by" | "dependency.name" | "dependency.resource_subtype" | "duplicate_of" | "duplicate_of.created_by" | "duplicate_of.name" | "duplicate_of.resource_subtype" | "duplicated_from" | "duplicated_from.created_by" | "duplicated_from.name" | "duplicated_from.resource_subtype" | "follower" | "follower.name" | "hearted" | "hearts" | "hearts.user" | "hearts.user.name" | "html_text" | "is_editable" | "is_edited" | "is_pinned" | "liked" | "likes" | "likes.user" | "likes.user.name" | "new_approval_status" | "new_date_value" | "new_dates" | "new_dates.due_at" | "new_dates.due_on" | "new_dates.start_on" | "new_enum_value" | "new_enum_value.color" | "new_enum_value.enabled" | "new_enum_value.name" | "new_multi_enum_values" | "new_multi_enum_values.color" | "new_multi_enum_values.enabled" | "new_multi_enum_values.name" | "new_name" | "new_number_value" | "new_people_value" | "new_people_value.name" | "new_resource_subtype" | "new_section" | "new_section.name" | "new_text_value" | "num_hearts" | "num_likes" | "old_approval_status" | "old_date_value" | "old_dates" | "old_dates.due_at" | "old_dates.due_on" | "old_dates.start_on" | "old_enum_value" | "old_enum_value.color" | "old_enum_value.enabled" | "old_enum_value.name" | "old_multi_enum_values" | "old_multi_enum_values.color" | "old_multi_enum_values.enabled" | "old_multi_enum_values.name" | "old_name" | "old_number_value" | "old_people_value" | "old_people_value.name" | "old_resource_subtype" | "old_section" | "old_section.name" | "old_text_value" | "previews" | "previews.fallback" | "previews.footer" | "previews.header" | "previews.header_link" | "previews.html_text" | "previews.text" | "previews.title" | "previews.title_link" | "project" | "project.name" | "reaction_summary" | "reaction_summary.count" | "reaction_summary.emoji_base" | "reaction_summary.reacted" | "reaction_summary.variant" | "resource_subtype" | "source" | "sticker_name" | "story" | "story.created_at" | "story.created_by" | "story.created_by.name" | "story.resource_subtype" | "story.text" | "tag" | "tag.name" | "target" | "target.created_by" | "target.name" | "target.resource_subtype" | "task" | "task.created_by" | "task.name" | "task.resource_subtype" | "text" | "type")[];
  }) => Promise<{ data?: StoryResponse }>;

  /**
   * <b>Required scope: </b><code>stories:delete</code>  Deletes a story. A user can only delete stories they have created.  Returns an empty data record.
   */
  deleteStory: (input: {
    /** Globally unique identifier for the story. */
    story_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * <b>Required scope: </b><code>stories:read</code>  Returns the compact records for all stories on the task.
   */
  getStoriesForTask: (input: {
    /** The task to operate on. */
    task_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("assignee" | "assignee.name" | "created_at" | "created_by" | "created_by.name" | "custom_field" | "custom_field.date_value" | "custom_field.date_value.date" | "custom_field.date_value.date_time" | "custom_field.display_value" | "custom_field.enabled" | "custom_field.enum_options" | "custom_field.enum_options.color" | "custom_field.enum_options.enabled" | "custom_field.enum_options.name" | "custom_field.enum_value" | "custom_field.enum_value.color" | "custom_field.enum_value.enabled" | "custom_field.enum_value.name" | "custom_field.id_prefix" | "custom_field.input_restrictions" | "custom_field.is_formula_field" | "custom_field.multi_enum_values" | "custom_field.multi_enum_values.color" | "custom_field.multi_enum_values.enabled" | "custom_field.multi_enum_values.name" | "custom_field.name" | "custom_field.number_value" | "custom_field.representation_type" | "custom_field.text_value" | "custom_field.type" | "dependency" | "dependency.created_by" | "dependency.name" | "dependency.resource_subtype" | "duplicate_of" | "duplicate_of.created_by" | "duplicate_of.name" | "duplicate_of.resource_subtype" | "duplicated_from" | "duplicated_from.created_by" | "duplicated_from.name" | "duplicated_from.resource_subtype" | "follower" | "follower.name" | "hearted" | "hearts" | "hearts.user" | "hearts.user.name" | "html_text" | "is_editable" | "is_edited" | "is_pinned" | "liked" | "likes" | "likes.user" | "likes.user.name" | "new_approval_status" | "new_date_value" | "new_dates" | "new_dates.due_at" | "new_dates.due_on" | "new_dates.start_on" | "new_enum_value" | "new_enum_value.color" | "new_enum_value.enabled" | "new_enum_value.name" | "new_multi_enum_values" | "new_multi_enum_values.color" | "new_multi_enum_values.enabled" | "new_multi_enum_values.name" | "new_name" | "new_number_value" | "new_people_value" | "new_people_value.name" | "new_resource_subtype" | "new_section" | "new_section.name" | "new_text_value" | "num_hearts" | "num_likes" | "offset" | "old_approval_status" | "old_date_value" | "old_dates" | "old_dates.due_at" | "old_dates.due_on" | "old_dates.start_on" | "old_enum_value" | "old_enum_value.color" | "old_enum_value.enabled" | "old_enum_value.name" | "old_multi_enum_values" | "old_multi_enum_values.color" | "old_multi_enum_values.enabled" | "old_multi_enum_values.name" | "old_name" | "old_number_value" | "old_people_value" | "old_people_value.name" | "old_resource_subtype" | "old_section" | "old_section.name" | "old_text_value" | "path" | "previews" | "previews.fallback" | "previews.footer" | "previews.header" | "previews.header_link" | "previews.html_text" | "previews.text" | "previews.title" | "previews.title_link" | "project" | "project.name" | "reaction_summary" | "reaction_summary.count" | "reaction_summary.emoji_base" | "reaction_summary.reacted" | "reaction_summary.variant" | "resource_subtype" | "source" | "sticker_name" | "story" | "story.created_at" | "story.created_by" | "story.created_by.name" | "story.resource_subtype" | "story.text" | "tag" | "tag.name" | "target" | "target.created_by" | "target.name" | "target.resource_subtype" | "task" | "task.created_by" | "task.name" | "task.resource_subtype" | "text" | "type" | "uri")[];
  }) => Promise<{ data?: (StoryCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>stories:write</code>  Adds a story to a task. This endpoint currently only allows for comment stories to be created. The comment will be authored by the currently authenticated user, and timestamped when the server receives the request.  Returns the full record for the new story added to the task.
   */
  createStoryForTask: (input: {
    data?: StoryRequest;
    /** The task to operate on. */
    task_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("assignee" | "assignee.name" | "created_at" | "created_by" | "created_by.name" | "custom_field" | "custom_field.date_value" | "custom_field.date_value.date" | "custom_field.date_value.date_time" | "custom_field.display_value" | "custom_field.enabled" | "custom_field.enum_options" | "custom_field.enum_options.color" | "custom_field.enum_options.enabled" | "custom_field.enum_options.name" | "custom_field.enum_value" | "custom_field.enum_value.color" | "custom_field.enum_value.enabled" | "custom_field.enum_value.name" | "custom_field.id_prefix" | "custom_field.input_restrictions" | "custom_field.is_formula_field" | "custom_field.multi_enum_values" | "custom_field.multi_enum_values.color" | "custom_field.multi_enum_values.enabled" | "custom_field.multi_enum_values.name" | "custom_field.name" | "custom_field.number_value" | "custom_field.representation_type" | "custom_field.text_value" | "custom_field.type" | "dependency" | "dependency.created_by" | "dependency.name" | "dependency.resource_subtype" | "duplicate_of" | "duplicate_of.created_by" | "duplicate_of.name" | "duplicate_of.resource_subtype" | "duplicated_from" | "duplicated_from.created_by" | "duplicated_from.name" | "duplicated_from.resource_subtype" | "follower" | "follower.name" | "hearted" | "hearts" | "hearts.user" | "hearts.user.name" | "html_text" | "is_editable" | "is_edited" | "is_pinned" | "liked" | "likes" | "likes.user" | "likes.user.name" | "new_approval_status" | "new_date_value" | "new_dates" | "new_dates.due_at" | "new_dates.due_on" | "new_dates.start_on" | "new_enum_value" | "new_enum_value.color" | "new_enum_value.enabled" | "new_enum_value.name" | "new_multi_enum_values" | "new_multi_enum_values.color" | "new_multi_enum_values.enabled" | "new_multi_enum_values.name" | "new_name" | "new_number_value" | "new_people_value" | "new_people_value.name" | "new_resource_subtype" | "new_section" | "new_section.name" | "new_text_value" | "num_hearts" | "num_likes" | "old_approval_status" | "old_date_value" | "old_dates" | "old_dates.due_at" | "old_dates.due_on" | "old_dates.start_on" | "old_enum_value" | "old_enum_value.color" | "old_enum_value.enabled" | "old_enum_value.name" | "old_multi_enum_values" | "old_multi_enum_values.color" | "old_multi_enum_values.enabled" | "old_multi_enum_values.name" | "old_name" | "old_number_value" | "old_people_value" | "old_people_value.name" | "old_resource_subtype" | "old_section" | "old_section.name" | "old_text_value" | "previews" | "previews.fallback" | "previews.footer" | "previews.header" | "previews.header_link" | "previews.html_text" | "previews.text" | "previews.title" | "previews.title_link" | "project" | "project.name" | "reaction_summary" | "reaction_summary.count" | "reaction_summary.emoji_base" | "reaction_summary.reacted" | "reaction_summary.variant" | "resource_subtype" | "source" | "sticker_name" | "story" | "story.created_at" | "story.created_by" | "story.created_by.name" | "story.resource_subtype" | "story.text" | "tag" | "tag.name" | "target" | "target.created_by" | "target.name" | "target.resource_subtype" | "task" | "task.created_by" | "task.name" | "task.resource_subtype" | "text" | "type")[];
  }) => Promise<{ data?: StoryResponse }>;

  /**
   * <b>Required scope: </b><code>stories:read</code>  Returns the compact records for all stories on the goal.
   */
  getStoriesForGoal: (input: {
    /** Globally unique identifier for the goal. */
    goal_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("assignee" | "assignee.name" | "created_at" | "created_by" | "created_by.name" | "custom_field" | "custom_field.date_value" | "custom_field.date_value.date" | "custom_field.date_value.date_time" | "custom_field.display_value" | "custom_field.enabled" | "custom_field.enum_options" | "custom_field.enum_options.color" | "custom_field.enum_options.enabled" | "custom_field.enum_options.name" | "custom_field.enum_value" | "custom_field.enum_value.color" | "custom_field.enum_value.enabled" | "custom_field.enum_value.name" | "custom_field.id_prefix" | "custom_field.input_restrictions" | "custom_field.is_formula_field" | "custom_field.multi_enum_values" | "custom_field.multi_enum_values.color" | "custom_field.multi_enum_values.enabled" | "custom_field.multi_enum_values.name" | "custom_field.name" | "custom_field.number_value" | "custom_field.representation_type" | "custom_field.text_value" | "custom_field.type" | "dependency" | "dependency.created_by" | "dependency.name" | "dependency.resource_subtype" | "duplicate_of" | "duplicate_of.created_by" | "duplicate_of.name" | "duplicate_of.resource_subtype" | "duplicated_from" | "duplicated_from.created_by" | "duplicated_from.name" | "duplicated_from.resource_subtype" | "follower" | "follower.name" | "hearted" | "hearts" | "hearts.user" | "hearts.user.name" | "html_text" | "is_editable" | "is_edited" | "is_pinned" | "liked" | "likes" | "likes.user" | "likes.user.name" | "new_approval_status" | "new_date_value" | "new_dates" | "new_dates.due_at" | "new_dates.due_on" | "new_dates.start_on" | "new_enum_value" | "new_enum_value.color" | "new_enum_value.enabled" | "new_enum_value.name" | "new_multi_enum_values" | "new_multi_enum_values.color" | "new_multi_enum_values.enabled" | "new_multi_enum_values.name" | "new_name" | "new_number_value" | "new_people_value" | "new_people_value.name" | "new_resource_subtype" | "new_section" | "new_section.name" | "new_text_value" | "num_hearts" | "num_likes" | "offset" | "old_approval_status" | "old_date_value" | "old_dates" | "old_dates.due_at" | "old_dates.due_on" | "old_dates.start_on" | "old_enum_value" | "old_enum_value.color" | "old_enum_value.enabled" | "old_enum_value.name" | "old_multi_enum_values" | "old_multi_enum_values.color" | "old_multi_enum_values.enabled" | "old_multi_enum_values.name" | "old_name" | "old_number_value" | "old_people_value" | "old_people_value.name" | "old_resource_subtype" | "old_section" | "old_section.name" | "old_text_value" | "path" | "previews" | "previews.fallback" | "previews.footer" | "previews.header" | "previews.header_link" | "previews.html_text" | "previews.text" | "previews.title" | "previews.title_link" | "project" | "project.name" | "reaction_summary" | "reaction_summary.count" | "reaction_summary.emoji_base" | "reaction_summary.reacted" | "reaction_summary.variant" | "resource_subtype" | "source" | "sticker_name" | "story" | "story.created_at" | "story.created_by" | "story.created_by.name" | "story.resource_subtype" | "story.text" | "tag" | "tag.name" | "target" | "target.created_by" | "target.name" | "target.resource_subtype" | "task" | "task.created_by" | "task.name" | "task.resource_subtype" | "text" | "type" | "uri")[];
  }) => Promise<{ data?: (StoryCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>stories:write</code>  Adds a story to a goal. This endpoint currently only allows for comment stories to be created. The comment will be authored by the currently authenticated user, and timestamped when the server receives the request.  Returns the full record for the new story added to the goal.
   */
  createStoryForGoal: (input: {
    data?: StoryRequest;
    /** Globally unique identifier for the goal. */
    goal_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("assignee" | "assignee.name" | "created_at" | "created_by" | "created_by.name" | "custom_field" | "custom_field.date_value" | "custom_field.date_value.date" | "custom_field.date_value.date_time" | "custom_field.display_value" | "custom_field.enabled" | "custom_field.enum_options" | "custom_field.enum_options.color" | "custom_field.enum_options.enabled" | "custom_field.enum_options.name" | "custom_field.enum_value" | "custom_field.enum_value.color" | "custom_field.enum_value.enabled" | "custom_field.enum_value.name" | "custom_field.id_prefix" | "custom_field.input_restrictions" | "custom_field.is_formula_field" | "custom_field.multi_enum_values" | "custom_field.multi_enum_values.color" | "custom_field.multi_enum_values.enabled" | "custom_field.multi_enum_values.name" | "custom_field.name" | "custom_field.number_value" | "custom_field.representation_type" | "custom_field.text_value" | "custom_field.type" | "dependency" | "dependency.created_by" | "dependency.name" | "dependency.resource_subtype" | "duplicate_of" | "duplicate_of.created_by" | "duplicate_of.name" | "duplicate_of.resource_subtype" | "duplicated_from" | "duplicated_from.created_by" | "duplicated_from.name" | "duplicated_from.resource_subtype" | "follower" | "follower.name" | "hearted" | "hearts" | "hearts.user" | "hearts.user.name" | "html_text" | "is_editable" | "is_edited" | "is_pinned" | "liked" | "likes" | "likes.user" | "likes.user.name" | "new_approval_status" | "new_date_value" | "new_dates" | "new_dates.due_at" | "new_dates.due_on" | "new_dates.start_on" | "new_enum_value" | "new_enum_value.color" | "new_enum_value.enabled" | "new_enum_value.name" | "new_multi_enum_values" | "new_multi_enum_values.color" | "new_multi_enum_values.enabled" | "new_multi_enum_values.name" | "new_name" | "new_number_value" | "new_people_value" | "new_people_value.name" | "new_resource_subtype" | "new_section" | "new_section.name" | "new_text_value" | "num_hearts" | "num_likes" | "old_approval_status" | "old_date_value" | "old_dates" | "old_dates.due_at" | "old_dates.due_on" | "old_dates.start_on" | "old_enum_value" | "old_enum_value.color" | "old_enum_value.enabled" | "old_enum_value.name" | "old_multi_enum_values" | "old_multi_enum_values.color" | "old_multi_enum_values.enabled" | "old_multi_enum_values.name" | "old_name" | "old_number_value" | "old_people_value" | "old_people_value.name" | "old_resource_subtype" | "old_section" | "old_section.name" | "old_text_value" | "previews" | "previews.fallback" | "previews.footer" | "previews.header" | "previews.header_link" | "previews.html_text" | "previews.text" | "previews.title" | "previews.title_link" | "project" | "project.name" | "reaction_summary" | "reaction_summary.count" | "reaction_summary.emoji_base" | "reaction_summary.reacted" | "reaction_summary.variant" | "resource_subtype" | "source" | "sticker_name" | "story" | "story.created_at" | "story.created_by" | "story.created_by.name" | "story.resource_subtype" | "story.text" | "tag" | "tag.name" | "target" | "target.created_by" | "target.name" | "target.resource_subtype" | "task" | "task.created_by" | "task.name" | "task.resource_subtype" | "text" | "type")[];
  }) => Promise<{ data?: StoryResponse }>;

  /**
   * <b>Required scope: </b><code>tags:read</code>  Returns the compact tag records for some filtered set of tags. Use one or more of the parameters provided to filter the tags returned.
   */
  getTags: (input: {
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** The workspace to filter tags on. */
    workspace?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("color" | "created_at" | "followers" | "followers.name" | "name" | "notes" | "offset" | "path" | "permalink_url" | "uri" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: (TagCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>tags:write</code>  Creates a new tag in a workspace or organization.  Every tag is required to be created in a specific workspace or organization, and this cannot be changed once set. Note that you can use the workspace parameter regardless of whether or not it is an organization.  Returns the full record of the newly created tag.
   */
  createTag: (input: {
    data?: TagCreateRequest;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("color" | "created_at" | "followers" | "followers.name" | "name" | "notes" | "permalink_url" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: TagResponse }>;

  /**
   * <b>Required scope: </b><code>tags:read</code>  Returns the complete tag record for a single tag.
   */
  getTag: (input: {
    /** Globally unique identifier for the tag. */
    tag_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("color" | "created_at" | "followers" | "followers.name" | "name" | "notes" | "permalink_url" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: TagResponse }>;

  /**
   * <b>Required scope: </b><code>tags:write</code>  Updates the properties of a tag. Only the fields provided in the `data` block will be updated; any unspecified fields will remain unchanged.  When using this method, it is best to specify only those fields you wish to change, or else you may overwrite changes made by another user since you last retrieved the tag.  Returns the complete updated tag record.
   */
  updateTag: (input: {
    data?: TagUpdateRequest;
    /** Globally unique identifier for the tag. */
    tag_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("color" | "created_at" | "followers" | "followers.name" | "name" | "notes" | "permalink_url" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: TagResponse }>;

  /**
   * A specific, existing tag can be deleted by making a DELETE request on the URL for that tag.  Returns an empty data record.
   */
  deleteTag: (input: {
    /** Globally unique identifier for the tag. */
    tag_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * <b>Required scope: </b><code>tags:read</code>  Get a compact representation of all of the tags the task has.
   */
  getTagsForTask: (input: {
    /** The task to operate on. */
    task_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("color" | "created_at" | "followers" | "followers.name" | "name" | "notes" | "offset" | "path" | "permalink_url" | "uri" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: (TagCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>tags:read</code>  Returns the compact tag records for some filtered set of tags. Use one or more of the parameters provided to filter the tags returned.
   */
  getTagsForWorkspace: (input: {
    /** Globally unique identifier for the workspace or organization. */
    workspace_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("color" | "created_at" | "followers" | "followers.name" | "name" | "notes" | "offset" | "path" | "permalink_url" | "uri" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: (TagCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>tags:write</code>  Creates a new tag in a workspace or organization.  Every tag is required to be created in a specific workspace or organization, and this cannot be changed once set. Note that you can use the workspace parameter regardless of whether or not it is an organization.  Returns the full record of the newly created tag.
   */
  createTagForWorkspace: (input: {
    data?: TagCreateTagForWorkspaceRequest;
    /** Globally unique identifier for the workspace or organization. */
    workspace_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("color" | "created_at" | "followers" | "followers.name" | "name" | "notes" | "permalink_url" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: TagResponse }>;

  /**
   * <b>Required scope: </b><code>task_templates:read</code>  Returns the compact task template records for some filtered set of task templates. You must specify a `project`
   */
  getTaskTemplates: (input: {
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** The project to filter task templates on. */
    project?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("created_at" | "created_by" | "name" | "project" | "template")[];
  }) => Promise<{ data?: (TaskTemplateCompact)[] }>;

  /**
   * <b>Required scope: </b><code>task_templates:read</code>  Returns the complete task template record for a single task template.
   */
  getTaskTemplate: (input: {
    /** Globally unique identifier for the task template. */
    task_template_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("created_at" | "created_by" | "name" | "project" | "template")[];
  }) => Promise<{ data?: TaskTemplateResponse }>;

  /**
   * A specific, existing task template can be deleted by making a DELETE request on the URL for that task template. Returns an empty data record.
   */
  deleteTaskTemplate: (input: {
    /** Globally unique identifier for the task template. */
    task_template_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * Creates and returns a job that will asynchronously handle the task instantiation.
   */
  instantiateTask: (input: {
    data?: TaskTemplateInstantiateTaskRequest;
    /** Globally unique identifier for the task template. */
    task_template_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("new_graph_export" | "new_graph_export.completed_at" | "new_graph_export.created_at" | "new_graph_export.download_url" | "new_portfolio" | "new_portfolio.name" | "new_project" | "new_project.name" | "new_project_template" | "new_project_template.name" | "new_resource_export" | "new_resource_export.completed_at" | "new_resource_export.created_at" | "new_resource_export.download_url" | "new_task" | "new_task.created_by" | "new_task.name" | "new_task.resource_subtype" | "resource_subtype" | "status")[];
  }) => Promise<{ data?: JobResponse }>;

  /**
   * <b>Required scope: </b><code>tasks:read</code>  Returns the compact task records for some filtered set of tasks. Use one or more of the parameters provided to filter the tasks returned. You must specify a `project` or `tag` if you do not specify `assignee` and `workspace`.  For more complex task retrieval, use [workspaces/{workspace_gid}/tasks/search](/reference/searchtasksforworkspace).
   */
  getTasks: (input: {
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** The assignee to filter tasks on. If searching for unassigned tasks, assignee.any = null can be specified. *Note: If you specify `assignee`, you must also specify the `workspace` to filter on.* */
    assignee?: string;
    /** The project to filter tasks on. */
    project?: string;
    /** The section to filter tasks on. */
    section?: string;
    /** The workspace to filter tasks on. *Note: If you specify `workspace`, you must also specify the `assignee` to filter on.* */
    workspace?: string;
    /** Only return tasks that are either incomplete or that have been completed since this time. */
    completed_since?: string;
    /** Only return tasks that have been modified since the given time.  *Note: A task is considered “modified” if any of its properties change, or associations between it and other objects are modified (e.g.  a task being added to a project). A task is not considered modified just because another object it is associated with (e.g. a subtask) is modified. Actions that count as modifying the task include assigning, renaming, completing, and adding stories.* */
    modified_since?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("actual_time_minutes" | "approval_status" | "assigned_by" | "assigned_by.name" | "assignee" | "assignee.name" | "assignee_section" | "assignee_section.name" | "assignee_status" | "completed" | "completed_at" | "completed_by" | "completed_by.name" | "created_at" | "created_by" | "custom_fields" | "custom_fields.asana_created_field" | "custom_fields.created_by" | "custom_fields.created_by.name" | "custom_fields.currency_code" | "custom_fields.custom_label" | "custom_fields.custom_label_position" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.default_access_level" | "custom_fields.description" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.format" | "custom_fields.has_notifications_enabled" | "custom_fields.html_text_value" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.is_global_to_workspace" | "custom_fields.is_value_read_only" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.people_value" | "custom_fields.people_value.name" | "custom_fields.precision" | "custom_fields.privacy_setting" | "custom_fields.reference_value" | "custom_fields.reference_value.name" | "custom_fields.representation_type" | "custom_fields.resource_subtype" | "custom_fields.text_value" | "custom_fields.type" | "custom_type" | "custom_type.name" | "custom_type_status_option" | "custom_type_status_option.name" | "dependencies" | "dependents" | "due_at" | "due_on" | "external" | "external.data" | "followers" | "followers.name" | "hearted" | "hearts" | "hearts.user" | "hearts.user.name" | "html_notes" | "is_rendered_as_separator" | "liked" | "likes" | "likes.user" | "likes.user.name" | "memberships" | "memberships.project" | "memberships.project.name" | "memberships.section" | "memberships.section.name" | "modified_at" | "name" | "notes" | "num_hearts" | "num_likes" | "num_subtasks" | "offset" | "parent" | "parent.created_by" | "parent.name" | "parent.resource_subtype" | "path" | "permalink_url" | "projects" | "projects.name" | "resource_subtype" | "start_at" | "start_on" | "tags" | "tags.name" | "uri" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: (TaskCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>tasks:write</code>  Creating a new task is as easy as POSTing to the `/tasks` endpoint with a data block containing the fields you’d like to set on the task. Any unspecified fields will take on default values.  Every task is required to be created in a specific workspace, and this workspace cannot be changed once set. The workspace need not be set explicitly if you specify `projects` or a `parent` task instead.
   */
  createTask: (input: {
    data?: TaskCreateRequest;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("actual_time_minutes" | "approval_status" | "assigned_by" | "assigned_by.name" | "assignee" | "assignee.name" | "assignee_section" | "assignee_section.name" | "assignee_status" | "completed" | "completed_at" | "completed_by" | "completed_by.name" | "created_at" | "created_by" | "custom_fields" | "custom_fields.asana_created_field" | "custom_fields.created_by" | "custom_fields.created_by.name" | "custom_fields.currency_code" | "custom_fields.custom_label" | "custom_fields.custom_label_position" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.default_access_level" | "custom_fields.description" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.format" | "custom_fields.has_notifications_enabled" | "custom_fields.html_text_value" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.is_global_to_workspace" | "custom_fields.is_value_read_only" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.people_value" | "custom_fields.people_value.name" | "custom_fields.precision" | "custom_fields.privacy_setting" | "custom_fields.reference_value" | "custom_fields.reference_value.name" | "custom_fields.representation_type" | "custom_fields.resource_subtype" | "custom_fields.text_value" | "custom_fields.type" | "custom_type" | "custom_type.name" | "custom_type_status_option" | "custom_type_status_option.name" | "dependencies" | "dependents" | "due_at" | "due_on" | "external" | "external.data" | "followers" | "followers.name" | "hearted" | "hearts" | "hearts.user" | "hearts.user.name" | "html_notes" | "is_rendered_as_separator" | "liked" | "likes" | "likes.user" | "likes.user.name" | "memberships" | "memberships.project" | "memberships.project.name" | "memberships.section" | "memberships.section.name" | "modified_at" | "name" | "notes" | "num_hearts" | "num_likes" | "num_subtasks" | "parent" | "parent.created_by" | "parent.name" | "parent.resource_subtype" | "permalink_url" | "projects" | "projects.name" | "resource_subtype" | "start_at" | "start_on" | "tags" | "tags.name" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: TaskResponse }>;

  /**
   * <b>Required scope: </b><code>tasks:read</code>  <table>   <tr>     <th>Field</th>     <th>Required Scope</th>   </tr>   <tr>     <td><code>memberships</code></td>     <td><code>projects:read</code>, <code>project_sections:read</code></td>   </tr>   <tr>     <td><code>actual_time_minutes</code></td>     <td><code>time_tracking_entries:read</code></td>   </tr> </table>  Returns the complete task record for a single task.
   */
  getTask: (input: {
    /** The task to operate on. */
    task_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("actual_time_minutes" | "approval_status" | "assigned_by" | "assigned_by.name" | "assignee" | "assignee.name" | "assignee_section" | "assignee_section.name" | "assignee_status" | "completed" | "completed_at" | "completed_by" | "completed_by.name" | "created_at" | "created_by" | "custom_fields" | "custom_fields.asana_created_field" | "custom_fields.created_by" | "custom_fields.created_by.name" | "custom_fields.currency_code" | "custom_fields.custom_label" | "custom_fields.custom_label_position" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.default_access_level" | "custom_fields.description" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.format" | "custom_fields.has_notifications_enabled" | "custom_fields.html_text_value" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.is_global_to_workspace" | "custom_fields.is_value_read_only" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.people_value" | "custom_fields.people_value.name" | "custom_fields.precision" | "custom_fields.privacy_setting" | "custom_fields.reference_value" | "custom_fields.reference_value.name" | "custom_fields.representation_type" | "custom_fields.resource_subtype" | "custom_fields.text_value" | "custom_fields.type" | "custom_type" | "custom_type.name" | "custom_type_status_option" | "custom_type_status_option.name" | "dependencies" | "dependents" | "due_at" | "due_on" | "external" | "external.data" | "followers" | "followers.name" | "hearted" | "hearts" | "hearts.user" | "hearts.user.name" | "html_notes" | "is_rendered_as_separator" | "liked" | "likes" | "likes.user" | "likes.user.name" | "memberships" | "memberships.project" | "memberships.project.name" | "memberships.section" | "memberships.section.name" | "modified_at" | "name" | "notes" | "num_hearts" | "num_likes" | "num_subtasks" | "parent" | "parent.created_by" | "parent.name" | "parent.resource_subtype" | "permalink_url" | "projects" | "projects.name" | "resource_subtype" | "start_at" | "start_on" | "tags" | "tags.name" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: TaskResponse }>;

  /**
   * <b>Required scope: </b><code>tasks:write</code>  A specific, existing task can be updated by making a PUT request on the URL for that task. Only the fields provided in the `data` block will be updated; any unspecified fields will remain unchanged.  When using this method, it is best to specify only those fields you wish to change, or else you may overwrite changes made by another user since you last retrieved the task.  Returns the complete updated task record.
   */
  updateTask: (input: {
    data?: TaskUpdateRequest;
    /** The task to operate on. */
    task_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("actual_time_minutes" | "approval_status" | "assigned_by" | "assigned_by.name" | "assignee" | "assignee.name" | "assignee_section" | "assignee_section.name" | "assignee_status" | "completed" | "completed_at" | "completed_by" | "completed_by.name" | "created_at" | "created_by" | "custom_fields" | "custom_fields.asana_created_field" | "custom_fields.created_by" | "custom_fields.created_by.name" | "custom_fields.currency_code" | "custom_fields.custom_label" | "custom_fields.custom_label_position" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.default_access_level" | "custom_fields.description" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.format" | "custom_fields.has_notifications_enabled" | "custom_fields.html_text_value" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.is_global_to_workspace" | "custom_fields.is_value_read_only" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.people_value" | "custom_fields.people_value.name" | "custom_fields.precision" | "custom_fields.privacy_setting" | "custom_fields.reference_value" | "custom_fields.reference_value.name" | "custom_fields.representation_type" | "custom_fields.resource_subtype" | "custom_fields.text_value" | "custom_fields.type" | "custom_type" | "custom_type.name" | "custom_type_status_option" | "custom_type_status_option.name" | "dependencies" | "dependents" | "due_at" | "due_on" | "external" | "external.data" | "followers" | "followers.name" | "hearted" | "hearts" | "hearts.user" | "hearts.user.name" | "html_notes" | "is_rendered_as_separator" | "liked" | "likes" | "likes.user" | "likes.user.name" | "memberships" | "memberships.project" | "memberships.project.name" | "memberships.section" | "memberships.section.name" | "modified_at" | "name" | "notes" | "num_hearts" | "num_likes" | "num_subtasks" | "parent" | "parent.created_by" | "parent.name" | "parent.resource_subtype" | "permalink_url" | "projects" | "projects.name" | "resource_subtype" | "start_at" | "start_on" | "tags" | "tags.name" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: TaskResponse }>;

  /**
   * <b>Required scope: </b><code>tasks:delete</code>  A specific, existing task can be deleted by making a DELETE request on the URL for that task. Deleted tasks go into the “trash” of the user making the delete request. Tasks can be recovered from the trash within a period of 30 days; afterward they are completely removed from the system.  Returns an empty data record.
   */
  deleteTask: (input: {
    /** The task to operate on. */
    task_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * <b>Required scope: </b><code>tasks:write</code>  Creates and returns a job that will asynchronously handle the duplication.
   */
  duplicateTask: (input: {
    data?: TaskDuplicateRequest;
    /** The task to operate on. */
    task_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("new_graph_export" | "new_graph_export.completed_at" | "new_graph_export.created_at" | "new_graph_export.download_url" | "new_portfolio" | "new_portfolio.name" | "new_project" | "new_project.name" | "new_project_template" | "new_project_template.name" | "new_resource_export" | "new_resource_export.completed_at" | "new_resource_export.created_at" | "new_resource_export.download_url" | "new_task" | "new_task.created_by" | "new_task.name" | "new_task.resource_subtype" | "resource_subtype" | "status")[];
  }) => Promise<{ data?: JobResponse }>;

  /**
   * <b>Required scope: </b><code>tasks:read</code>  Returns the compact task records for all tasks within the given project, ordered by their priority within the project. Tasks can exist in more than one project at a time.
   */
  getTasksForProject: (input: {
    /** Globally unique identifier for the project. */
    project_gid: string;
    /** Only return tasks that are either incomplete or that have been completed since this time. Accepts a date-time string or the keyword *now*.  */
    completed_since?: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("actual_time_minutes" | "approval_status" | "assigned_by" | "assigned_by.name" | "assignee" | "assignee.name" | "assignee_section" | "assignee_section.name" | "assignee_status" | "completed" | "completed_at" | "completed_by" | "completed_by.name" | "created_at" | "created_by" | "custom_fields" | "custom_fields.asana_created_field" | "custom_fields.created_by" | "custom_fields.created_by.name" | "custom_fields.currency_code" | "custom_fields.custom_label" | "custom_fields.custom_label_position" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.default_access_level" | "custom_fields.description" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.format" | "custom_fields.has_notifications_enabled" | "custom_fields.html_text_value" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.is_global_to_workspace" | "custom_fields.is_value_read_only" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.people_value" | "custom_fields.people_value.name" | "custom_fields.precision" | "custom_fields.privacy_setting" | "custom_fields.reference_value" | "custom_fields.reference_value.name" | "custom_fields.representation_type" | "custom_fields.resource_subtype" | "custom_fields.text_value" | "custom_fields.type" | "custom_type" | "custom_type.name" | "custom_type_status_option" | "custom_type_status_option.name" | "dependencies" | "dependents" | "due_at" | "due_on" | "external" | "external.data" | "followers" | "followers.name" | "hearted" | "hearts" | "hearts.user" | "hearts.user.name" | "html_notes" | "is_rendered_as_separator" | "liked" | "likes" | "likes.user" | "likes.user.name" | "memberships" | "memberships.project" | "memberships.project.name" | "memberships.section" | "memberships.section.name" | "modified_at" | "name" | "notes" | "num_hearts" | "num_likes" | "num_subtasks" | "offset" | "parent" | "parent.created_by" | "parent.name" | "parent.resource_subtype" | "path" | "permalink_url" | "projects" | "projects.name" | "resource_subtype" | "start_at" | "start_on" | "tags" | "tags.name" | "uri" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: (TaskCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>tasks:read</code>  *Board view only*: Returns the compact section records for all tasks within the given section.
   */
  getTasksForSection: (input: {
    /** The globally unique identifier for the section. */
    section_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** Only return tasks that are either incomplete or that have been completed since this time. Accepts a date-time string or the keyword *now*.  */
    completed_since?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("actual_time_minutes" | "approval_status" | "assigned_by" | "assigned_by.name" | "assignee" | "assignee.name" | "assignee_section" | "assignee_section.name" | "assignee_status" | "completed" | "completed_at" | "completed_by" | "completed_by.name" | "created_at" | "created_by" | "custom_fields" | "custom_fields.asana_created_field" | "custom_fields.created_by" | "custom_fields.created_by.name" | "custom_fields.currency_code" | "custom_fields.custom_label" | "custom_fields.custom_label_position" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.default_access_level" | "custom_fields.description" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.format" | "custom_fields.has_notifications_enabled" | "custom_fields.html_text_value" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.is_global_to_workspace" | "custom_fields.is_value_read_only" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.people_value" | "custom_fields.people_value.name" | "custom_fields.precision" | "custom_fields.privacy_setting" | "custom_fields.reference_value" | "custom_fields.reference_value.name" | "custom_fields.representation_type" | "custom_fields.resource_subtype" | "custom_fields.text_value" | "custom_fields.type" | "custom_type" | "custom_type.name" | "custom_type_status_option" | "custom_type_status_option.name" | "dependencies" | "dependents" | "due_at" | "due_on" | "external" | "external.data" | "followers" | "followers.name" | "hearted" | "hearts" | "hearts.user" | "hearts.user.name" | "html_notes" | "is_rendered_as_separator" | "liked" | "likes" | "likes.user" | "likes.user.name" | "memberships" | "memberships.project" | "memberships.project.name" | "memberships.section" | "memberships.section.name" | "modified_at" | "name" | "notes" | "num_hearts" | "num_likes" | "num_subtasks" | "offset" | "parent" | "parent.created_by" | "parent.name" | "parent.resource_subtype" | "path" | "permalink_url" | "projects" | "projects.name" | "resource_subtype" | "start_at" | "start_on" | "tags" | "tags.name" | "uri" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: (TaskCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>tasks:read</code>  Returns the compact task records for all tasks with the given tag. Tasks can have more than one tag at a time.
   */
  getTasksForTag: (input: {
    /** Globally unique identifier for the tag. */
    tag_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("actual_time_minutes" | "approval_status" | "assigned_by" | "assigned_by.name" | "assignee" | "assignee.name" | "assignee_section" | "assignee_section.name" | "assignee_status" | "completed" | "completed_at" | "completed_by" | "completed_by.name" | "created_at" | "created_by" | "custom_fields" | "custom_fields.asana_created_field" | "custom_fields.created_by" | "custom_fields.created_by.name" | "custom_fields.currency_code" | "custom_fields.custom_label" | "custom_fields.custom_label_position" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.default_access_level" | "custom_fields.description" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.format" | "custom_fields.has_notifications_enabled" | "custom_fields.html_text_value" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.is_global_to_workspace" | "custom_fields.is_value_read_only" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.people_value" | "custom_fields.people_value.name" | "custom_fields.precision" | "custom_fields.privacy_setting" | "custom_fields.reference_value" | "custom_fields.reference_value.name" | "custom_fields.representation_type" | "custom_fields.resource_subtype" | "custom_fields.text_value" | "custom_fields.type" | "custom_type" | "custom_type.name" | "custom_type_status_option" | "custom_type_status_option.name" | "dependencies" | "dependents" | "due_at" | "due_on" | "external" | "external.data" | "followers" | "followers.name" | "hearted" | "hearts" | "hearts.user" | "hearts.user.name" | "html_notes" | "is_rendered_as_separator" | "liked" | "likes" | "likes.user" | "likes.user.name" | "memberships" | "memberships.project" | "memberships.project.name" | "memberships.section" | "memberships.section.name" | "modified_at" | "name" | "notes" | "num_hearts" | "num_likes" | "num_subtasks" | "offset" | "parent" | "parent.created_by" | "parent.name" | "parent.resource_subtype" | "path" | "permalink_url" | "projects" | "projects.name" | "resource_subtype" | "start_at" | "start_on" | "tags" | "tags.name" | "uri" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: (TaskCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>tasks:read</code>  Returns the compact list of tasks in a user’s My Tasks list. *Note: Access control is enforced for this endpoint as with all Asana API endpoints, meaning a user’s private tasks will be filtered out if the API-authenticated user does not have access to them.* *Note: Both complete and incomplete tasks are returned by default unless they are filtered out (for example, setting `completed_since=now` will return only incomplete tasks, which is the default view for “My Tasks” in Asana.)*
   */
  getTasksForUserTaskList: (input: {
    /** Globally unique identifier for the user task list. */
    user_task_list_gid: string;
    /** Only return tasks that are either incomplete or that have been completed since this time. Accepts a date-time string or the keyword *now*.  */
    completed_since?: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("actual_time_minutes" | "approval_status" | "assigned_by" | "assigned_by.name" | "assignee" | "assignee.name" | "assignee_section" | "assignee_section.name" | "assignee_status" | "completed" | "completed_at" | "completed_by" | "completed_by.name" | "created_at" | "created_by" | "custom_fields" | "custom_fields.asana_created_field" | "custom_fields.created_by" | "custom_fields.created_by.name" | "custom_fields.currency_code" | "custom_fields.custom_label" | "custom_fields.custom_label_position" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.default_access_level" | "custom_fields.description" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.format" | "custom_fields.has_notifications_enabled" | "custom_fields.html_text_value" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.is_global_to_workspace" | "custom_fields.is_value_read_only" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.people_value" | "custom_fields.people_value.name" | "custom_fields.precision" | "custom_fields.privacy_setting" | "custom_fields.reference_value" | "custom_fields.reference_value.name" | "custom_fields.representation_type" | "custom_fields.resource_subtype" | "custom_fields.text_value" | "custom_fields.type" | "custom_type" | "custom_type.name" | "custom_type_status_option" | "custom_type_status_option.name" | "dependencies" | "dependents" | "due_at" | "due_on" | "external" | "external.data" | "followers" | "followers.name" | "hearted" | "hearts" | "hearts.user" | "hearts.user.name" | "html_notes" | "is_rendered_as_separator" | "liked" | "likes" | "likes.user" | "likes.user.name" | "memberships" | "memberships.project" | "memberships.project.name" | "memberships.section" | "memberships.section.name" | "modified_at" | "name" | "notes" | "num_hearts" | "num_likes" | "num_subtasks" | "offset" | "parent" | "parent.created_by" | "parent.name" | "parent.resource_subtype" | "path" | "permalink_url" | "projects" | "projects.name" | "resource_subtype" | "start_at" | "start_on" | "tags" | "tags.name" | "uri" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: (TaskCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>tasks:read</code>  Returns a compact representation of all of the subtasks of a task.
   */
  getSubtasksForTask: (input: {
    /** The task to operate on. */
    task_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("actual_time_minutes" | "approval_status" | "assigned_by" | "assigned_by.name" | "assignee" | "assignee.name" | "assignee_section" | "assignee_section.name" | "assignee_status" | "completed" | "completed_at" | "completed_by" | "completed_by.name" | "created_at" | "created_by" | "custom_fields" | "custom_fields.asana_created_field" | "custom_fields.created_by" | "custom_fields.created_by.name" | "custom_fields.currency_code" | "custom_fields.custom_label" | "custom_fields.custom_label_position" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.default_access_level" | "custom_fields.description" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.format" | "custom_fields.has_notifications_enabled" | "custom_fields.html_text_value" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.is_global_to_workspace" | "custom_fields.is_value_read_only" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.people_value" | "custom_fields.people_value.name" | "custom_fields.precision" | "custom_fields.privacy_setting" | "custom_fields.reference_value" | "custom_fields.reference_value.name" | "custom_fields.representation_type" | "custom_fields.resource_subtype" | "custom_fields.text_value" | "custom_fields.type" | "custom_type" | "custom_type.name" | "custom_type_status_option" | "custom_type_status_option.name" | "dependencies" | "dependents" | "due_at" | "due_on" | "external" | "external.data" | "followers" | "followers.name" | "hearted" | "hearts" | "hearts.user" | "hearts.user.name" | "html_notes" | "is_rendered_as_separator" | "liked" | "likes" | "likes.user" | "likes.user.name" | "memberships" | "memberships.project" | "memberships.project.name" | "memberships.section" | "memberships.section.name" | "modified_at" | "name" | "notes" | "num_hearts" | "num_likes" | "num_subtasks" | "offset" | "parent" | "parent.created_by" | "parent.name" | "parent.resource_subtype" | "path" | "permalink_url" | "projects" | "projects.name" | "resource_subtype" | "start_at" | "start_on" | "tags" | "tags.name" | "uri" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: (TaskCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>tasks:write</code>  Creates a new subtask and adds it to the parent task. Returns the full record for the newly created subtask.
   */
  createSubtaskForTask: (input: {
    data?: TaskCreateRequest;
    /** The task to operate on. */
    task_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("actual_time_minutes" | "approval_status" | "assigned_by" | "assigned_by.name" | "assignee" | "assignee.name" | "assignee_section" | "assignee_section.name" | "assignee_status" | "completed" | "completed_at" | "completed_by" | "completed_by.name" | "created_at" | "created_by" | "custom_fields" | "custom_fields.asana_created_field" | "custom_fields.created_by" | "custom_fields.created_by.name" | "custom_fields.currency_code" | "custom_fields.custom_label" | "custom_fields.custom_label_position" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.default_access_level" | "custom_fields.description" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.format" | "custom_fields.has_notifications_enabled" | "custom_fields.html_text_value" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.is_global_to_workspace" | "custom_fields.is_value_read_only" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.people_value" | "custom_fields.people_value.name" | "custom_fields.precision" | "custom_fields.privacy_setting" | "custom_fields.reference_value" | "custom_fields.reference_value.name" | "custom_fields.representation_type" | "custom_fields.resource_subtype" | "custom_fields.text_value" | "custom_fields.type" | "custom_type" | "custom_type.name" | "custom_type_status_option" | "custom_type_status_option.name" | "dependencies" | "dependents" | "due_at" | "due_on" | "external" | "external.data" | "followers" | "followers.name" | "hearted" | "hearts" | "hearts.user" | "hearts.user.name" | "html_notes" | "is_rendered_as_separator" | "liked" | "likes" | "likes.user" | "likes.user.name" | "memberships" | "memberships.project" | "memberships.project.name" | "memberships.section" | "memberships.section.name" | "modified_at" | "name" | "notes" | "num_hearts" | "num_likes" | "num_subtasks" | "parent" | "parent.created_by" | "parent.name" | "parent.resource_subtype" | "permalink_url" | "projects" | "projects.name" | "resource_subtype" | "start_at" | "start_on" | "tags" | "tags.name" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: TaskResponse }>;

  /**
   * <b>Required scope: </b><code>tasks:write</code>  Updates the parent of a given task. This endpoint can be used to make a task a subtask of another task, or to remove its existing parent. When using `insert_before` and `insert_after`, at most one of those two options can be specified, and they must already be subtasks of the parent. Returns the complete, updated record of the affected [task](/reference/tasks#/task).
   */
  setParentForTask: (input: {
    data?: TaskSetParentRequest;
    /** The task to operate on. */
    task_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("actual_time_minutes" | "approval_status" | "assigned_by" | "assigned_by.name" | "assignee" | "assignee.name" | "assignee_section" | "assignee_section.name" | "assignee_status" | "completed" | "completed_at" | "completed_by" | "completed_by.name" | "created_at" | "created_by" | "custom_fields" | "custom_fields.asana_created_field" | "custom_fields.created_by" | "custom_fields.created_by.name" | "custom_fields.currency_code" | "custom_fields.custom_label" | "custom_fields.custom_label_position" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.default_access_level" | "custom_fields.description" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.format" | "custom_fields.has_notifications_enabled" | "custom_fields.html_text_value" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.is_global_to_workspace" | "custom_fields.is_value_read_only" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.people_value" | "custom_fields.people_value.name" | "custom_fields.precision" | "custom_fields.privacy_setting" | "custom_fields.reference_value" | "custom_fields.reference_value.name" | "custom_fields.representation_type" | "custom_fields.resource_subtype" | "custom_fields.text_value" | "custom_fields.type" | "custom_type" | "custom_type.name" | "custom_type_status_option" | "custom_type_status_option.name" | "dependencies" | "dependents" | "due_at" | "due_on" | "external" | "external.data" | "followers" | "followers.name" | "hearted" | "hearts" | "hearts.user" | "hearts.user.name" | "html_notes" | "is_rendered_as_separator" | "liked" | "likes" | "likes.user" | "likes.user.name" | "memberships" | "memberships.project" | "memberships.project.name" | "memberships.section" | "memberships.section.name" | "modified_at" | "name" | "notes" | "num_hearts" | "num_likes" | "num_subtasks" | "parent" | "parent.created_by" | "parent.name" | "parent.resource_subtype" | "permalink_url" | "projects" | "projects.name" | "resource_subtype" | "start_at" | "start_on" | "tags" | "tags.name" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: TaskResponse }>;

  /**
   * <b>Required scope: </b><code>tasks:read</code>  Returns the compact representations of all of the dependencies of a task.
   */
  getDependenciesForTask: (input: {
    /** The task to operate on. */
    task_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("actual_time_minutes" | "approval_status" | "assigned_by" | "assigned_by.name" | "assignee" | "assignee.name" | "assignee_section" | "assignee_section.name" | "assignee_status" | "completed" | "completed_at" | "completed_by" | "completed_by.name" | "created_at" | "created_by" | "custom_fields" | "custom_fields.asana_created_field" | "custom_fields.created_by" | "custom_fields.created_by.name" | "custom_fields.currency_code" | "custom_fields.custom_label" | "custom_fields.custom_label_position" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.default_access_level" | "custom_fields.description" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.format" | "custom_fields.has_notifications_enabled" | "custom_fields.html_text_value" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.is_global_to_workspace" | "custom_fields.is_value_read_only" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.people_value" | "custom_fields.people_value.name" | "custom_fields.precision" | "custom_fields.privacy_setting" | "custom_fields.reference_value" | "custom_fields.reference_value.name" | "custom_fields.representation_type" | "custom_fields.resource_subtype" | "custom_fields.text_value" | "custom_fields.type" | "custom_type" | "custom_type.name" | "custom_type_status_option" | "custom_type_status_option.name" | "dependencies" | "dependents" | "due_at" | "due_on" | "external" | "external.data" | "followers" | "followers.name" | "hearted" | "hearts" | "hearts.user" | "hearts.user.name" | "html_notes" | "is_rendered_as_separator" | "liked" | "likes" | "likes.user" | "likes.user.name" | "memberships" | "memberships.project" | "memberships.project.name" | "memberships.section" | "memberships.section.name" | "modified_at" | "name" | "notes" | "num_hearts" | "num_likes" | "num_subtasks" | "offset" | "parent" | "parent.created_by" | "parent.name" | "parent.resource_subtype" | "path" | "permalink_url" | "projects" | "projects.name" | "resource_subtype" | "start_at" | "start_on" | "tags" | "tags.name" | "uri" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: (TaskCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>tasks:write</code>  Marks a set of tasks as dependencies of this task, if they are not already dependencies. *A task can have at most 30 dependents and dependencies combined*.
   */
  addDependenciesForTask: (input: {
    data?: ModifyDependenciesRequest;
    /** The task to operate on. */
    task_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * <b>Required scope: </b><code>tasks:write</code>  Unlinks a set of dependencies from this task.
   */
  removeDependenciesForTask: (input: {
    data?: ModifyDependenciesRequest;
    /** The task to operate on. */
    task_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * <b>Required scope: </b><code>tasks:read</code>  Returns the compact representations of all of the dependents of a task.
   */
  getDependentsForTask: (input: {
    /** The task to operate on. */
    task_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("actual_time_minutes" | "approval_status" | "assigned_by" | "assigned_by.name" | "assignee" | "assignee.name" | "assignee_section" | "assignee_section.name" | "assignee_status" | "completed" | "completed_at" | "completed_by" | "completed_by.name" | "created_at" | "created_by" | "custom_fields" | "custom_fields.asana_created_field" | "custom_fields.created_by" | "custom_fields.created_by.name" | "custom_fields.currency_code" | "custom_fields.custom_label" | "custom_fields.custom_label_position" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.default_access_level" | "custom_fields.description" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.format" | "custom_fields.has_notifications_enabled" | "custom_fields.html_text_value" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.is_global_to_workspace" | "custom_fields.is_value_read_only" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.people_value" | "custom_fields.people_value.name" | "custom_fields.precision" | "custom_fields.privacy_setting" | "custom_fields.reference_value" | "custom_fields.reference_value.name" | "custom_fields.representation_type" | "custom_fields.resource_subtype" | "custom_fields.text_value" | "custom_fields.type" | "custom_type" | "custom_type.name" | "custom_type_status_option" | "custom_type_status_option.name" | "dependencies" | "dependents" | "due_at" | "due_on" | "external" | "external.data" | "followers" | "followers.name" | "hearted" | "hearts" | "hearts.user" | "hearts.user.name" | "html_notes" | "is_rendered_as_separator" | "liked" | "likes" | "likes.user" | "likes.user.name" | "memberships" | "memberships.project" | "memberships.project.name" | "memberships.section" | "memberships.section.name" | "modified_at" | "name" | "notes" | "num_hearts" | "num_likes" | "num_subtasks" | "offset" | "parent" | "parent.created_by" | "parent.name" | "parent.resource_subtype" | "path" | "permalink_url" | "projects" | "projects.name" | "resource_subtype" | "start_at" | "start_on" | "tags" | "tags.name" | "uri" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: (TaskCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>tasks:write</code>  Marks a set of tasks as dependents of this task, if they are not already dependents. *A task can have at most 30 dependents and dependencies combined*.
   */
  addDependentsForTask: (input: {
    data?: ModifyDependentsRequest;
    /** The task to operate on. */
    task_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * <b>Required scope: </b><code>tasks:write</code>  Unlinks a set of dependents from this task.
   */
  removeDependentsForTask: (input: {
    data?: ModifyDependentsRequest;
    /** The task to operate on. */
    task_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * <b>Required scope: </b><code>tasks:write</code>  Adds the task to the specified project, in the optional location specified. If no location arguments are given, the task will be added to the end of the project.  `addProject` can also be used to reorder a task within a project or section that already contains it.  **Positioning the task:** - Use `insert_before` or `insert_after` with a task ID to position relative to another task - Use `section` alone to add the task to the end of a section - Use `section` with `insert_after: null` to add to the **beginning** of a section - Use `section` with `insert_before: null` to add to the **end** of a section - Use `section` with `insert_before` or `insert_after` (non-null) to position relative to a task within that section. The anchor task must be in the specified section.  At most one of `insert_before` or `insert_after` should be specified (both cannot be used together).  A task can have at most 20 projects multi-homed to it.  Returns an empty data block.
   */
  addProjectForTask: (input: {
    data?: TaskAddProjectRequest;
    /** The task to operate on. */
    task_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * <b>Required scope: </b><code>tasks:write</code>  Removes the task from the specified project. The task will still exist in the system, but it will not be in the project anymore.  Returns an empty data block.
   */
  removeProjectForTask: (input: {
    data?: TaskRemoveProjectRequest;
    /** The task to operate on. */
    task_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * <b>Required scope: </b><code>tasks:write</code>  Adds a tag to a task. Returns an empty data block.
   */
  addTagForTask: (input: {
    data?: TaskAddTagRequest;
    /** The task to operate on. */
    task_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * <b>Required scope: </b><code>tasks:write</code>  Removes a tag from a task. Returns an empty data block.
   */
  removeTagForTask: (input: {
    data?: TaskRemoveTagRequest;
    /** The task to operate on. */
    task_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * <b>Required scope: </b><code>tasks:write</code>  Adds followers to a task. Returns an empty data block. Each task can be associated with zero or more followers in the system. Requests to add/remove followers, if successful, will return the complete updated task record, described above.
   */
  addFollowersForTask: (input: {
    data?: TaskAddFollowersRequest;
    /** The task to operate on. */
    task_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("actual_time_minutes" | "approval_status" | "assigned_by" | "assigned_by.name" | "assignee" | "assignee.name" | "assignee_section" | "assignee_section.name" | "assignee_status" | "completed" | "completed_at" | "completed_by" | "completed_by.name" | "created_at" | "created_by" | "custom_fields" | "custom_fields.asana_created_field" | "custom_fields.created_by" | "custom_fields.created_by.name" | "custom_fields.currency_code" | "custom_fields.custom_label" | "custom_fields.custom_label_position" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.default_access_level" | "custom_fields.description" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.format" | "custom_fields.has_notifications_enabled" | "custom_fields.html_text_value" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.is_global_to_workspace" | "custom_fields.is_value_read_only" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.people_value" | "custom_fields.people_value.name" | "custom_fields.precision" | "custom_fields.privacy_setting" | "custom_fields.reference_value" | "custom_fields.reference_value.name" | "custom_fields.representation_type" | "custom_fields.resource_subtype" | "custom_fields.text_value" | "custom_fields.type" | "custom_type" | "custom_type.name" | "custom_type_status_option" | "custom_type_status_option.name" | "dependencies" | "dependents" | "due_at" | "due_on" | "external" | "external.data" | "followers" | "followers.name" | "hearted" | "hearts" | "hearts.user" | "hearts.user.name" | "html_notes" | "is_rendered_as_separator" | "liked" | "likes" | "likes.user" | "likes.user.name" | "memberships" | "memberships.project" | "memberships.project.name" | "memberships.section" | "memberships.section.name" | "modified_at" | "name" | "notes" | "num_hearts" | "num_likes" | "num_subtasks" | "parent" | "parent.created_by" | "parent.name" | "parent.resource_subtype" | "permalink_url" | "projects" | "projects.name" | "resource_subtype" | "start_at" | "start_on" | "tags" | "tags.name" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: TaskResponse }>;

  /**
   * <b>Required scope: </b><code>tasks:write</code>  Removes each of the specified followers from the task if they are following. Returns the complete, updated record for the affected task.
   */
  removeFollowerForTask: (input: {
    data?: TaskRemoveFollowersRequest;
    /** The task to operate on. */
    task_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("actual_time_minutes" | "approval_status" | "assigned_by" | "assigned_by.name" | "assignee" | "assignee.name" | "assignee_section" | "assignee_section.name" | "assignee_status" | "completed" | "completed_at" | "completed_by" | "completed_by.name" | "created_at" | "created_by" | "custom_fields" | "custom_fields.asana_created_field" | "custom_fields.created_by" | "custom_fields.created_by.name" | "custom_fields.currency_code" | "custom_fields.custom_label" | "custom_fields.custom_label_position" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.default_access_level" | "custom_fields.description" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.format" | "custom_fields.has_notifications_enabled" | "custom_fields.html_text_value" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.is_global_to_workspace" | "custom_fields.is_value_read_only" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.people_value" | "custom_fields.people_value.name" | "custom_fields.precision" | "custom_fields.privacy_setting" | "custom_fields.reference_value" | "custom_fields.reference_value.name" | "custom_fields.representation_type" | "custom_fields.resource_subtype" | "custom_fields.text_value" | "custom_fields.type" | "custom_type" | "custom_type.name" | "custom_type_status_option" | "custom_type_status_option.name" | "dependencies" | "dependents" | "due_at" | "due_on" | "external" | "external.data" | "followers" | "followers.name" | "hearted" | "hearts" | "hearts.user" | "hearts.user.name" | "html_notes" | "is_rendered_as_separator" | "liked" | "likes" | "likes.user" | "likes.user.name" | "memberships" | "memberships.project" | "memberships.project.name" | "memberships.section" | "memberships.section.name" | "modified_at" | "name" | "notes" | "num_hearts" | "num_likes" | "num_subtasks" | "parent" | "parent.created_by" | "parent.name" | "parent.resource_subtype" | "permalink_url" | "projects" | "projects.name" | "resource_subtype" | "start_at" | "start_on" | "tags" | "tags.name" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: TaskResponse }>;

  /**
   * <b>Required scope: </b><code>tasks:read</code>  <table>   <tr>     <th>Field</th>     <th>Required Scope</th>   </tr>   <tr>     <td><code>memberships</code></td>     <td><code>projects:read</code>, <code>project_sections:read</code></td>   </tr>   <tr>     <td><code>actual_time_minutes</code></td>     <td><code>time_tracking_entries:read</code></td>   </tr> </table>  Returns a task given a custom ID shortcode.
   */
  getTaskForCustomId: (input: {
    /** Globally unique identifier for the workspace or organization. */
    workspace_gid: string;
    /** Generated custom ID for a task. */
    custom_id: string;
  }) => Promise<{ data?: TaskResponse }>;

  /**
   * <b>Required scope: </b><code>tasks:read</code>  To mirror the functionality of the Asana web app's advanced search feature, the Asana API has a task search endpoint that allows you to build complex filters to find and retrieve the exact data you need. #### Premium access Like the Asana web product's advance search feature, this search endpoint will only be available to premium Asana users. A user is premium if any of the following is true:  - The workspace in which the search is being performed is a premium workspace - The user is a member of a premium team inside the workspace  Even if a user is only a member of a premium team inside a non-premium workspace, search will allow them to find data anywhere in the workspace, not just inside the premium team. Making a search request using credentials of a non-premium user will result in a `402 Payment Required` error. #### Pagination Search results are not stable; repeating the same query multiple times may return the data in a different order, even if the data do not change. Because of this, the traditional [pagination](/docs/pagination) available elsewhere in the Asana API is not available here. However, you can paginate manually by sorting the search results by their creation time and then modifying each subsequent query to exclude data you have already seen. Page sizes are limited to a maximum of 100 items, and can be specified by the `limit` query parameter. #### Eventual consistency Changes in Asana (regardless of whether they’re made though the web product or the API) are forwarded to our search infrastructure to be indexed. This process can take between 10 and 60 seconds to complete under normal operation, and longer during some production incidents. Making a change to a task that would alter its presence in a particular search query will not be reflected immediately. This is also true of the advanced search feature in the web product. Because of this delay, the search endpoint is not suited for use cases that require immediate consistency after writes. If you need read-your-write behavior or strongly consistent results, we recommend using [Get multiple tasks](/reference/gettasks) instead. #### Rate limits You may receive a `429 Too Many Requests` response if you hit any of our [rate limits](/docs/rate-limits). #### Custom field parameters | Parameter name | Custom field type | Accepted type | |---|---|---| | custom_fields.{gid}.is_set | All | Boolean | | custom_fields.{gid}.value | Text | String | | custom_fields.{gid}.value | Number | Number | | custom_fields.{gid}.value | Enum | Enum option ID | | custom_fields.{gid}.value | Date | ISO 8601 date string (yyyy-mm-dd) | | custom_fields.{gid}.starts_with | Text only | String | | custom_fields.{gid}.ends_with | Text only | String | | custom_fields.{gid}.contains | Text only | String | | custom_fields.{gid}.less_than | Number only | Number | | custom_fields.{gid}.greater_than | Number only | Number | | custom_fields.{gid}.before | Date only | ISO 8601 date string (yyyy-mm-dd) | | custom_fields.{gid}.after | Date only | ISO 8601 date string (yyyy-mm-dd) |   For example, if the gid of the custom field is 12345, the query parameter to find tasks where it is set would be `custom_fields.12345.is_set=true`. To match an exact value for an enum custom field, use the gid of the desired enum option and not the name of the enum option: `custom_fields.12345.value=67890`. To find tasks with a date custom field before April 21, 2026, use `custom_fields.12345.before=2026-04-21`.  **Not Supported**: searching for multiple exact matches of a custom field, searching for multi-enum custom field  #### Custom task type parameters | Parameter name | Accepted type | |---|---| | custom_types.{gid}.custom_type_status_option.gid | Enum option GID |  This parameter filters tasks by their custom task status option. The `{gid}` is the GID of the custom task type, and the value is the GID of a valid status option for that type's status field.  **Requirements**: - `resource_subtype=custom` must be set when using this parameter. - Only one `custom_types.*` parameter may be specified per request. - The provided custom task type GID must reference a valid custom object type. - The status option GID must be a valid option for the custom type's status field. - Cannot be combined with `custom_fields.{status_field_gid}.value` when `{status_field_gid}` is the status field belonging to the same custom task type.  For example, to find custom tasks of type `12345` with status option `67890`: `custom_types.12345.custom_type_status_option.gid=67890&resource_subtype=custom`.  *Note: If you specify `projects.any` and `sections.any`, you will receive tasks for the project **and** tasks for the section. If you're looking for only tasks in a section, omit the `projects.any` from the request.*
   */
  searchTasksForWorkspace: (input: {
    /** Globally unique identifier for the workspace or organization. */
    workspace_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Performs full-text search on both task name and description */
    text?: string;
    /** Filters results by the task's resource_subtype */
    resource_subtype?: "default_task" | "milestone" | "approval" | "custom";
    /** Comma-separated list of user identifiers. This can either be the string "me", an email, or the gid of a user. */
    "assignee.any"?: string;
    /** Comma-separated list of user identifiers. This can either be the string "me", an email, or the gid of a user. */
    "assignee.not"?: string;
    /** Comma-separated list of portfolio IDs */
    "portfolios.any"?: string;
    /** Comma-separated list of project IDs */
    "projects.any"?: string;
    /** Comma-separated list of project IDs */
    "projects.not"?: string;
    /** Comma-separated list of project IDs */
    "projects.all"?: string;
    /** Comma-separated list of section or column IDs */
    "sections.any"?: string;
    /** Comma-separated list of section or column IDs */
    "sections.not"?: string;
    /** Comma-separated list of section or column IDs */
    "sections.all"?: string;
    /** Comma-separated list of tag IDs */
    "tags.any"?: string;
    /** Comma-separated list of tag IDs */
    "tags.not"?: string;
    /** Comma-separated list of tag IDs */
    "tags.all"?: string;
    /** Comma-separated list of team IDs */
    "teams.any"?: string;
    /** Comma-separated list of user identifiers. This can either be the string "me", an email, or the gid of a user. */
    "followers.any"?: string;
    /** Comma-separated list of user identifiers. This can either be the string "me", an email, or the gid of a user. */
    "followers.not"?: string;
    /** Comma-separated list of user identifiers. This can either be the string "me", an email, or the gid of a user. */
    "created_by.any"?: string;
    /** Comma-separated list of user identifiers. This can either be the string "me", an email, or the gid of a user. */
    "created_by.not"?: string;
    /** Comma-separated list of user identifiers. This can either be the string "me", an email, or the gid of a user. */
    "assigned_by.any"?: string;
    /** Comma-separated list of user identifiers. This can either be the string "me", an email, or the gid of a user. */
    "assigned_by.not"?: string;
    /** Comma-separated list of user identifiers. This can either be the string "me", an email, or the gid of a user. */
    "liked_by.not"?: string;
    /** Comma-separated list of user identifiers. This can either be the string "me", an email, or the gid of a user. */
    "commented_on_by.not"?: string;
    /** ISO 8601 date string */
    "due_on.before"?: string;
    /** ISO 8601 date string */
    "due_on.after"?: string;
    /** ISO 8601 date string or `null` */
    due_on?: string | null;
    /** ISO 8601 datetime string */
    "due_at.before"?: string;
    /** ISO 8601 datetime string */
    "due_at.after"?: string;
    /** ISO 8601 date string */
    "start_on.before"?: string;
    /** ISO 8601 date string */
    "start_on.after"?: string;
    /** ISO 8601 date string or `null` */
    start_on?: string | null;
    /** ISO 8601 date string */
    "created_on.before"?: string;
    /** ISO 8601 date string */
    "created_on.after"?: string;
    /** ISO 8601 date string or `null` */
    created_on?: string | null;
    /** ISO 8601 datetime string */
    "created_at.before"?: string;
    /** ISO 8601 datetime string */
    "created_at.after"?: string;
    /** ISO 8601 date string */
    "completed_on.before"?: string;
    /** ISO 8601 date string */
    "completed_on.after"?: string;
    /** ISO 8601 date string or `null` */
    completed_on?: string | null;
    /** ISO 8601 datetime string */
    "completed_at.before"?: string;
    /** ISO 8601 datetime string */
    "completed_at.after"?: string;
    /** ISO 8601 date string */
    "modified_on.before"?: string;
    /** ISO 8601 date string */
    "modified_on.after"?: string;
    /** ISO 8601 date string or `null` */
    modified_on?: string | null;
    /** ISO 8601 datetime string */
    "modified_at.before"?: string;
    /** ISO 8601 datetime string */
    "modified_at.after"?: string;
    /** Filter to incomplete tasks with dependents */
    is_blocking?: boolean;
    /** Filter to tasks with incomplete dependencies */
    is_blocked?: boolean;
    /** Filter to tasks with attachments */
    has_attachment?: boolean;
    /** Filter to completed tasks */
    completed?: boolean;
    /** Filter to subtasks */
    is_subtask?: boolean;
    /** One of `due_date`, `created_at`, `completed_at`, `likes`, or `modified_at`, defaults to `modified_at` */
    sort_by?: "due_date" | "created_at" | "completed_at" | "likes" | "modified_at";
    /** Default `false` */
    sort_ascending?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("actual_time_minutes" | "approval_status" | "assigned_by" | "assigned_by.name" | "assignee" | "assignee.name" | "assignee_section" | "assignee_section.name" | "assignee_status" | "completed" | "completed_at" | "completed_by" | "completed_by.name" | "created_at" | "created_by" | "custom_fields" | "custom_fields.asana_created_field" | "custom_fields.created_by" | "custom_fields.created_by.name" | "custom_fields.currency_code" | "custom_fields.custom_label" | "custom_fields.custom_label_position" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.default_access_level" | "custom_fields.description" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.format" | "custom_fields.has_notifications_enabled" | "custom_fields.html_text_value" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.is_global_to_workspace" | "custom_fields.is_value_read_only" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.people_value" | "custom_fields.people_value.name" | "custom_fields.precision" | "custom_fields.privacy_setting" | "custom_fields.reference_value" | "custom_fields.reference_value.name" | "custom_fields.representation_type" | "custom_fields.resource_subtype" | "custom_fields.text_value" | "custom_fields.type" | "custom_type" | "custom_type.name" | "custom_type_status_option" | "custom_type_status_option.name" | "dependencies" | "dependents" | "due_at" | "due_on" | "external" | "external.data" | "followers" | "followers.name" | "hearted" | "hearts" | "hearts.user" | "hearts.user.name" | "html_notes" | "is_rendered_as_separator" | "liked" | "likes" | "likes.user" | "likes.user.name" | "memberships" | "memberships.project" | "memberships.project.name" | "memberships.section" | "memberships.section.name" | "modified_at" | "name" | "notes" | "num_hearts" | "num_likes" | "num_subtasks" | "parent" | "parent.created_by" | "parent.name" | "parent.resource_subtype" | "permalink_url" | "projects" | "projects.name" | "resource_subtype" | "start_at" | "start_on" | "tags" | "tags.name" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: (TaskCompact)[] }>;

  /**
   * <b>Required scope: </b><code>team_memberships:read</code>  <table>   <tr>     <th>Field</th>     <th>Required Scope</th>   </tr>   <tr>     <td><code>team</code></td>     <td><code>teams:read</code></td>   </tr> </table>  Returns the complete team membership record for a single team membership.
   */
  getTeamMembership: (input: {
    team_membership_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("is_admin" | "is_guest" | "is_limited_access" | "team" | "team.name" | "user" | "user.name")[];
  }) => Promise<{ data?: TeamMembershipResponse }>;

  /**
   * <b>Required scope: </b><code>team_memberships:read</code>  Returns compact team membership records.
   */
  getTeamMemberships: (input: {
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** Globally unique identifier for the team. */
    team?: string;
    /** A string identifying a user. This can either be the string "me", an email, or the gid of a user. This parameter must be used with the workspace parameter. */
    user?: string;
    /** Globally unique identifier for the workspace. This parameter must be used with the user parameter. */
    workspace?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("is_admin" | "is_guest" | "is_limited_access" | "offset" | "path" | "team" | "team.name" | "uri" | "user" | "user.name")[];
  }) => Promise<{ data?: (TeamMembershipCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>team_memberships:read</code>  Returns the compact team memberships for the team.
   */
  getTeamMembershipsForTeam: (input: {
    /** Globally unique identifier for the team. */
    team_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("is_admin" | "is_guest" | "is_limited_access" | "offset" | "path" | "team" | "team.name" | "uri" | "user" | "user.name")[];
  }) => Promise<{ data?: (TeamMembershipCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>team_memberships:read</code>  Returns the compact team membership records for the user.
   */
  getTeamMembershipsForUser: (input: {
    /** A string identifying a user. This can either be the string "me", an email, or the gid of a user. */
    user_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** Globally unique identifier for the workspace. */
    workspace: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("is_admin" | "is_guest" | "is_limited_access" | "offset" | "path" | "team" | "team.name" | "uri" | "user" | "user.name")[];
  }) => Promise<{ data?: (TeamMembershipCompact)[]; next_page?: NextPage }>;

  /**
   * Creates a team within the current workspace.
   */
  createTeam: (input: {
    data?: TeamRequest;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "description" | "edit_team_name_or_description_access_level" | "edit_team_visibility_or_trash_team_access_level" | "endorsed" | "guest_invite_management_access_level" | "html_description" | "join_request_management_access_level" | "member_invite_management_access_level" | "name" | "organization" | "organization.name" | "permalink_url" | "team_content_management_access_level" | "team_member_removal_access_level" | "visibility")[];
  }) => Promise<{ data?: TeamResponse }>;

  /**
   * <b>Required scope: </b><code>teams:read</code>  Returns the full record for a single team.
   */
  getTeam: (input: {
    /** Globally unique identifier for the team. */
    team_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "description" | "edit_team_name_or_description_access_level" | "edit_team_visibility_or_trash_team_access_level" | "endorsed" | "guest_invite_management_access_level" | "html_description" | "join_request_management_access_level" | "member_invite_management_access_level" | "name" | "organization" | "organization.name" | "permalink_url" | "team_content_management_access_level" | "team_member_removal_access_level" | "visibility")[];
  }) => Promise<{ data?: TeamResponse }>;

  /**
   * Updates a team within the current workspace.
   */
  updateTeam: (input: {
    data?: TeamRequest;
    /** Globally unique identifier for the team. */
    team_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "description" | "edit_team_name_or_description_access_level" | "edit_team_visibility_or_trash_team_access_level" | "endorsed" | "guest_invite_management_access_level" | "html_description" | "join_request_management_access_level" | "member_invite_management_access_level" | "name" | "organization" | "organization.name" | "permalink_url" | "team_content_management_access_level" | "team_member_removal_access_level" | "visibility")[];
  }) => Promise<{ data?: TeamResponse }>;

  /**
   * <b>Required scope: </b><code>teams:read</code>  Returns the compact records for all teams in the workspace visible to the authorized user.
   */
  getTeamsForWorkspace: (input: {
    /** Globally unique identifier for the workspace or organization. */
    workspace_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "description" | "edit_team_name_or_description_access_level" | "edit_team_visibility_or_trash_team_access_level" | "endorsed" | "guest_invite_management_access_level" | "html_description" | "join_request_management_access_level" | "member_invite_management_access_level" | "name" | "offset" | "organization" | "organization.name" | "path" | "permalink_url" | "team_content_management_access_level" | "team_member_removal_access_level" | "uri" | "visibility")[];
  }) => Promise<{ data?: (TeamCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>teams:read</code>  Returns the compact records for all teams to which the given user is assigned.
   */
  getTeamsForUser: (input: {
    /** A string identifying a user. This can either be the string "me", an email, or the gid of a user. */
    user_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** The workspace or organization to filter teams on. */
    organization: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("custom_field_settings" | "custom_field_settings.custom_field" | "custom_field_settings.custom_field.asana_created_field" | "custom_field_settings.custom_field.created_by" | "custom_field_settings.custom_field.created_by.name" | "custom_field_settings.custom_field.currency_code" | "custom_field_settings.custom_field.custom_label" | "custom_field_settings.custom_field.custom_label_position" | "custom_field_settings.custom_field.date_value" | "custom_field_settings.custom_field.date_value.date" | "custom_field_settings.custom_field.date_value.date_time" | "custom_field_settings.custom_field.default_access_level" | "custom_field_settings.custom_field.description" | "custom_field_settings.custom_field.display_value" | "custom_field_settings.custom_field.enabled" | "custom_field_settings.custom_field.enum_options" | "custom_field_settings.custom_field.enum_options.color" | "custom_field_settings.custom_field.enum_options.enabled" | "custom_field_settings.custom_field.enum_options.name" | "custom_field_settings.custom_field.enum_value" | "custom_field_settings.custom_field.enum_value.color" | "custom_field_settings.custom_field.enum_value.enabled" | "custom_field_settings.custom_field.enum_value.name" | "custom_field_settings.custom_field.format" | "custom_field_settings.custom_field.has_notifications_enabled" | "custom_field_settings.custom_field.html_text_value" | "custom_field_settings.custom_field.id_prefix" | "custom_field_settings.custom_field.input_restrictions" | "custom_field_settings.custom_field.is_formula_field" | "custom_field_settings.custom_field.is_global_to_workspace" | "custom_field_settings.custom_field.is_value_read_only" | "custom_field_settings.custom_field.multi_enum_values" | "custom_field_settings.custom_field.multi_enum_values.color" | "custom_field_settings.custom_field.multi_enum_values.enabled" | "custom_field_settings.custom_field.multi_enum_values.name" | "custom_field_settings.custom_field.name" | "custom_field_settings.custom_field.number_value" | "custom_field_settings.custom_field.people_value" | "custom_field_settings.custom_field.people_value.name" | "custom_field_settings.custom_field.precision" | "custom_field_settings.custom_field.privacy_setting" | "custom_field_settings.custom_field.reference_value" | "custom_field_settings.custom_field.reference_value.name" | "custom_field_settings.custom_field.representation_type" | "custom_field_settings.custom_field.resource_subtype" | "custom_field_settings.custom_field.text_value" | "custom_field_settings.custom_field.type" | "custom_field_settings.is_important" | "custom_field_settings.parent" | "custom_field_settings.parent.name" | "custom_field_settings.project" | "custom_field_settings.project.name" | "description" | "edit_team_name_or_description_access_level" | "edit_team_visibility_or_trash_team_access_level" | "endorsed" | "guest_invite_management_access_level" | "html_description" | "join_request_management_access_level" | "member_invite_management_access_level" | "name" | "offset" | "organization" | "organization.name" | "path" | "permalink_url" | "team_content_management_access_level" | "team_member_removal_access_level" | "uri" | "visibility")[];
  }) => Promise<{ data?: (TeamCompact)[]; next_page?: NextPage }>;

  /**
   * The user making this call must be a member of the team in order to add others. The user being added must exist in the same organization as the team.  Returns the complete team membership record for the newly added user.
   */
  addUserForTeam: (input: {
    data?: TeamAddUserRequest;
    /** Globally unique identifier for the team. */
    team_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("is_admin" | "is_guest" | "is_limited_access" | "team" | "team.name" | "user" | "user.name")[];
  }) => Promise<{ data?: TeamMembershipResponse }>;

  /**
   * The user making this call must be a member of the team in order to remove themselves or others.
   */
  removeUserForTeam: (input: {
    data?: TeamRemoveUserRequest;
    /** Globally unique identifier for the team. */
    team_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * Returns the full record for a single time period.
   */
  getTimePeriod: (input: {
    /** Globally unique identifier for the time period. */
    time_period_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("display_name" | "end_on" | "parent" | "parent.display_name" | "parent.end_on" | "parent.period" | "parent.start_on" | "period" | "start_on")[];
  }) => Promise<{ data?: TimePeriodResponse }>;

  /**
   * Returns compact time period records.
   */
  getTimePeriods: (input: {
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** ISO 8601 date string */
    start_on?: string;
    /** ISO 8601 date string */
    end_on?: string;
    /** Globally unique identifier for the workspace. */
    workspace: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("display_name" | "end_on" | "offset" | "parent" | "parent.display_name" | "parent.end_on" | "parent.period" | "parent.start_on" | "path" | "period" | "start_on" | "uri")[];
  }) => Promise<{ data?: (TimePeriodCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>time_tracking_categories:read</code>  Returns the complete time tracking category record for a single time tracking category.
   */
  getTimeTrackingCategory: (input: {
    /** Globally unique identifier for the time tracking category. */
    time_tracking_category_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("color" | "is_archived" | "name")[];
  }) => Promise<{ data?: TimeTrackingCategoryResponse }>;

  /**
   * <b>Required scope: </b><code>time_tracking_categories:write</code>  Updates the properties of a time tracking category. Only the fields provided in the `data` block will be updated; any unspecified fields will remain unchanged.  Returns the complete updated time tracking category record.
   */
  updateTimeTrackingCategory: (input: {
    data?: TimeTrackingCategoryUpdateRequest;
    /** Globally unique identifier for the time tracking category. */
    time_tracking_category_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("color" | "is_archived" | "name")[];
  }) => Promise<{ data?: TimeTrackingCategoryResponse }>;

  /**
   * <b>Required scope: </b><code>time_tracking_categories:delete</code>  Deletes a specific, existing time tracking category.  Returns an empty data record.
   */
  deleteTimeTrackingCategory: (input: {
    /** Globally unique identifier for the time tracking category. */
    time_tracking_category_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * <b>Required scope: </b><code>time_tracking_categories:read</code>  Returns a paginated list of time tracking entries filtered by a given time tracking category.
   */
  getTimeTrackingEntriesForTimeTrackingCategory: (input: {
    /** Globally unique identifier for the time tracking category. */
    time_tracking_category_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** The start date for filtering time tracking entries by their entry date. */
    start_date?: string;
    /** The end date for filtering time tracking entries by their entry date. */
    end_date?: string;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("attributable_to" | "attributable_to.name" | "categories" | "categories.color" | "categories.name" | "created_by" | "created_by.name" | "duration_minutes" | "entered_on" | "offset" | "path" | "uri")[];
  }) => Promise<{ data?: (TimeTrackingEntryCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>time_tracking_categories:read</code>  Returns a paginated list of time tracking categories for a given workspace.
   */
  getTimeTrackingCategories: (input: {
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Globally unique identifier for the workspace. */
    workspace: string;
    /** Filter by archived status. If not provided, defaults to returning non-archived categories. */
    is_archived?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("color" | "is_archived" | "name" | "offset" | "path" | "uri")[];
  }) => Promise<{ data?: (TimeTrackingCategoryCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>time_tracking_categories:write</code>  Creates a new time tracking category in a given workspace.  Returns the record of the newly created time tracking category.
   */
  createTimeTrackingCategory: (input: {
    data?: TimeTrackingCategoryCreateRequest;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("color" | "is_archived" | "name")[];
  }) => Promise<{ data?: TimeTrackingCategoryResponse }>;

  /**
   * <b>Required scope: </b><code>time_tracking_entries:read</code>  Returns time tracking entries for a given task.
   */
  getTimeTrackingEntriesForTask: (input: {
    /** The task to operate on. */
    task_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("attributable_to" | "attributable_to.name" | "categories" | "categories.color" | "categories.name" | "created_by" | "created_by.name" | "duration_minutes" | "entered_on" | "offset" | "path" | "uri")[];
  }) => Promise<{ data?: (TimeTrackingEntryCompact)[]; next_page?: NextPage }>;

  /**
   * Creates a time tracking entry on a given task.  Returns the record of the newly created time tracking entry.
   */
  createTimeTrackingEntry: (input: {
    data?: CreateTimeTrackingEntryRequest;
    /** The task to operate on. */
    task_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("approval_status" | "attributable_to" | "attributable_to.name" | "billable_status" | "categories" | "categories.color" | "categories.name" | "created_at" | "created_by" | "created_by.name" | "description" | "duration_minutes" | "entered_on" | "task" | "task.created_by" | "task.name" | "task.resource_subtype")[];
  }) => Promise<{ data?: TimeTrackingEntryBase }>;

  /**
   * <b>Required scope: </b><code>time_tracking_entries:read</code>  Returns the complete time tracking entry record for a single time tracking entry.
   */
  getTimeTrackingEntry: (input: {
    /** Globally unique identifier for the time tracking entry. */
    time_tracking_entry_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("approval_status" | "attributable_to" | "attributable_to.name" | "billable_status" | "categories" | "categories.color" | "categories.name" | "created_at" | "created_by" | "created_by.name" | "description" | "duration_minutes" | "entered_on" | "task" | "task.created_by" | "task.name" | "task.resource_subtype")[];
  }) => Promise<{ data?: TimeTrackingEntryBase }>;

  /**
   * A specific, existing time tracking entry can be updated by making a `PUT` request on the URL for that time tracking entry. Only the fields provided in the `data` block will be updated; any unspecified fields will remain unchanged.  When using this method, it is best to specify only those fields you wish to change, or else you may overwrite changes made by another user since you last retrieved the task.  Returns the complete updated time tracking entry record.
   */
  updateTimeTrackingEntry: (input: {
    data?: UpdateTimeTrackingEntryRequest;
    /** Globally unique identifier for the time tracking entry. */
    time_tracking_entry_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("approval_status" | "attributable_to" | "attributable_to.name" | "billable_status" | "categories" | "categories.color" | "categories.name" | "created_at" | "created_by" | "created_by.name" | "description" | "duration_minutes" | "entered_on" | "task" | "task.created_by" | "task.name" | "task.resource_subtype")[];
  }) => Promise<{ data?: TimeTrackingEntryBase }>;

  /**
   * A specific, existing time tracking entry can be deleted by making a `DELETE` request on the URL for that time tracking entry.  Returns an empty data record.
   */
  deleteTimeTrackingEntry: (input: {
    /** Globally unique identifier for the time tracking entry. */
    time_tracking_entry_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * <b>Required scope: </b><code>time_tracking_entries:read</code>  Returns a list of time tracking entries filtered to a task, attributed project, portfolio or user.
   */
  getTimeTrackingEntries: (input: {
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Globally unique identifier for the task to filter time tracking entries by. */
    task?: string;
    /** Globally unique identifier for the project the time tracking entries are attributed to. */
    attributable_to?: string;
    /** Globally unique identifier for the portfolio to filter time tracking entries by. */
    portfolio?: string;
    /** Globally unique identifier for the user to filter time tracking entries by. */
    user?: string;
    /** Globally unique identifier for the workspace. At least one of `entered_on_start_date` or `entered_on_end_date` must be provided when filtering by workspace. */
    workspace?: string;
    /** The start date for filtering time tracking entries by when they were entered. */
    entered_on_start_date?: string;
    /** The end date for filtering time tracking entries by when they were entered. */
    entered_on_end_date?: string;
    /** Globally unique identifier for the timesheet approval status to filter time tracking entries by. */
    timesheet_approval_status?: string;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("attributable_to" | "attributable_to.name" | "categories" | "categories.color" | "categories.name" | "created_by" | "created_by.name" | "duration_minutes" | "entered_on" | "offset" | "path" | "uri")[];
  }) => Promise<{ data?: (TimeTrackingEntryCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>timesheet_approval_statuses:read</code>  Returns the complete timesheet approval status record for a single timesheet approval status.
   */
  getTimesheetApprovalStatus: (input: {
    /** Globally unique identifier for the timesheet approval status. */
    timesheet_approval_status_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("approval_status" | "created_at" | "end_date" | "start_date" | "user" | "user.name" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: TimesheetApprovalStatusResponse }>;

  /**
   * <b>Required scope: </b><code>timesheet_approval_statuses:write</code>  Updates the approval status of a timesheet approval status. The update supports state transitions such as submitting, recalling submission, approving, and rejecting. Only the fields provided in the `data` block will be updated; any unspecified fields will remain unchanged. Invalid transitions will result in a 400 error.
   */
  updateTimesheetApprovalStatus: (input: {
    data?: UpdateTimesheetApprovalStatusRequest;
    /** Globally unique identifier for the timesheet approval status. */
    timesheet_approval_status_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("approval_status" | "created_at" | "end_date" | "start_date" | "user" | "user.name" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: TimesheetApprovalStatusResponse }>;

  /**
   * <b>Required scope: </b><code>timesheet_approval_statuses:read</code>  Returns a list of timesheet approval statuses filtered by workspace and optionally by user, date range, or approval status.
   */
  getTimesheetApprovalStatuses: (input: {
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Globally unique identifier for the workspace. */
    workspace: string;
    /** Globally unique identifier for the user to filter timesheet approval statuses by. */
    user?: string;
    /** The start date for filtering timesheet approval statuses. */
    from_date?: string;
    /** The end date for filtering timesheet approval statuses. */
    to_date?: string;
    /** Filter by approval status. Can be one or more of draft, submitted, approved, or rejected. */
    approval_statuses?: string;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("approval_status" | "created_at" | "end_date" | "offset" | "path" | "start_date" | "uri" | "user" | "user.name" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: (TimesheetApprovalStatusCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>timesheet_approval_statuses:write</code>  Creates a new timesheet approval status for a user's timesheet week. The start_date must be a Monday and end_date must be the following Sunday. Returns the created timesheet approval status record.
   */
  createTimesheetApprovalStatus: (input: {
    data?: CreateTimesheetApprovalStatusRequest;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("approval_status" | "created_at" | "end_date" | "start_date" | "user" | "user.name" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: TimesheetApprovalStatusResponse }>;

  /**
   * <b>Required scope: </b><code>workspaces.typeahead:read</code>  Retrieves objects in the workspace based via an auto-completion/typeahead search algorithm. This feature is meant to provide results quickly, so do not rely on this API to provide extremely accurate search results. The result set is limited to a single page of results with a maximum size, so you won’t be able to fetch large numbers of results.  The typeahead search API provides search for objects from a single workspace. This endpoint should be used to query for objects when creating an auto-completion/typeahead search feature. This API is meant to provide results quickly and should not be relied upon for accurate or exhaustive search results. The results sets are limited in size and cannot be paginated.  Queries return a compact representation of each object which is typically the gid and name fields. Interested in a specific set of fields or all of the fields?! Of course you are. Use field selectors to manipulate what data is included in a response.  Resources with type `user` are returned in order of most contacted to least contacted. This is determined by task assignments, adding the user to projects, and adding the user as a follower to tasks, messages, etc.  Resources with type `project` are returned in order of recency. This is determined when the user visits the project, is added to the project, and completes tasks in the project.  Resources with type `task` are returned with priority placed on tasks the user is following, but no guarantee on the order of those tasks.  Resources with type `project_template` are returned with priority placed on favorited project templates.  Leaving the `query` string empty or omitted will give you results, still following the resource ordering above. This could be used to list users or projects that are relevant for the requesting user's api token.  The `agent` type returns only agents, currently limited to AI Teammates, which are Asana's first-party agents. The `actor` type returns a combined set of users and agents.
   */
  typeaheadForWorkspace: (input: {
    /** Globally unique identifier for the workspace or organization. */
    workspace_gid: string;
    /** The type of values the typeahead should return. You can choose from one of the following: `actor`, `agent`, `custom_field`, `goal`, `project`, `project_template`, `portfolio`, `tag`, `task`, `team`, and `user`. Note that unlike in the names of endpoints, the types listed here are in singular form (e.g. `task`). Using multiple types is not yet supported. The `agent` type returns only agents, currently limited to AI Teammates, which are Asana's first-party agents. The `actor` type returns a combined set of users and agents. */
    resource_type: "actor" | "agent" | "custom_field" | "goal" | "project" | "project_template" | "portfolio" | "tag" | "task" | "team" | "user";
    /** *Deprecated: new integrations should prefer the resource_type field.* */
    type?: "custom_field" | "portfolio" | "project" | "tag" | "task" | "user";
    /** The string that will be used to search for relevant objects. If an empty string is passed in, the API will return results. */
    query?: string;
    /** The number of results to return. The default is 20 if this parameter is omitted, with a minimum of 1 and a maximum of 100. If there are fewer results found than requested, all will be returned. */
    count?: number;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("name")[];
  }) => Promise<{ data?: (AsanaNamedResource)[] }>;

  /**
   * <b>Required scope: </b><code>tasks:read</code>  Returns the full record for a user task list.
   */
  getUserTaskList: (input: {
    /** Globally unique identifier for the user task list. */
    user_task_list_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("name" | "owner" | "workspace")[];
  }) => Promise<{ data?: UserTaskListResponse }>;

  /**
   * <b>Required scope: </b><code>tasks:read</code>  Returns the full record for a user's task list.
   */
  getUserTaskListForUser: (input: {
    /** A string identifying a user. This can either be the string "me", an email, or the gid of a user. */
    user_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** The workspace in which to get the user task list. */
    workspace: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("name" | "owner" | "workspace")[];
  }) => Promise<{ data?: UserTaskListResponse }>;

  /**
   * <b>Required scope: </b><code>users:read</code>  Returns the user records for all users in all workspaces and organizations accessible to the authenticated user. Accepts an optional workspace ID parameter. Results are sorted by user ID.
   */
  getUsers: (input: {
    /** The workspace or organization ID to filter users on. */
    workspace?: string;
    /** The team ID to filter users on. */
    team?: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "email" | "name" | "offset" | "path" | "photo" | "photo.image_1024x1024" | "photo.image_128x128" | "photo.image_21x21" | "photo.image_27x27" | "photo.image_36x36" | "photo.image_60x60" | "uri" | "workspaces" | "workspaces.name")[];
  }) => Promise<{ data?: (UserCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>users:read</code>  Returns the full user record for the single user with the provided ID.
   */
  getUser: (input: {
    /** A string identifying a user. This can either be the string "me", an email, or the gid of a user. */
    user_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** The workspace to filter results on. */
    workspace?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "email" | "name" | "photo" | "photo.image_1024x1024" | "photo.image_128x128" | "photo.image_21x21" | "photo.image_27x27" | "photo.image_36x36" | "photo.image_60x60" | "workspaces" | "workspaces.name")[];
  }) => Promise<{ data?: UserResponse }>;

  /**
   * A specific, existing user can be updated by making a PUT request on the URL for that user. Only the fields provided in the `data` block will be updated; any unspecified fields will remain unchanged.  Returns the complete updated user record.
   */
  updateUser: (input: {
    data?: UserUpdateRequest;
    /** A string identifying a user. This can either be the string "me", an email, or the gid of a user. */
    user_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** The workspace to filter results on. */
    workspace?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "email" | "name" | "photo" | "photo.image_1024x1024" | "photo.image_128x128" | "photo.image_21x21" | "photo.image_27x27" | "photo.image_36x36" | "photo.image_60x60" | "workspaces" | "workspaces.name")[];
  }) => Promise<{ data?: UserResponse }>;

  /**
   * <b>Required scope: </b><code>users:read</code>  Returns all of a user's favorites within a specified workspace and of a given type. The results are ordered exactly as they appear in the user's Asana sidebar in the web application. Note that this endpoint currently only returns favorites for the current user (i.e., the user associated with the authentication token).
   */
  getFavoritesForUser: (input: {
    /** A string identifying a user. This can either be the string "me", an email, or the gid of a user. */
    user_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** The resource type of favorites to be returned. */
    resource_type: "portfolio" | "project" | "tag" | "task" | "user" | "project_template";
    /** The workspace in which to get favorites. */
    workspace: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("name" | "offset" | "path" | "uri")[];
  }) => Promise<{ data?: (AsanaNamedResource)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>users:read</code>  Returns the compact records for all users that are members of the team. Results are sorted alphabetically and limited to 2000. For more results use the `/users` endpoint.
   */
  getUsersForTeam: (input: {
    /** Globally unique identifier for the team. */
    team_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "email" | "name" | "photo" | "photo.image_1024x1024" | "photo.image_128x128" | "photo.image_21x21" | "photo.image_27x27" | "photo.image_36x36" | "photo.image_60x60" | "workspaces" | "workspaces.name")[];
  }) => Promise<{ data?: (UserCompact)[] }>;

  /**
   * <b>Required scope: </b><code>users:read</code>  Returns the compact records for all users in the specified workspace or organization. Results are sorted alphabetically and limited to 2000. For more results use the `/users` endpoint.
   */
  getUsersForWorkspace: (input: {
    /** Globally unique identifier for the workspace or organization. */
    workspace_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "email" | "name" | "photo" | "photo.image_1024x1024" | "photo.image_128x128" | "photo.image_21x21" | "photo.image_27x27" | "photo.image_36x36" | "photo.image_60x60" | "workspaces" | "workspaces.name")[];
  }) => Promise<{ data?: (UserCompact)[] }>;

  /**
   * <b>Required scope: </b><code>users:read</code>  Returns the full user record for the single user with the provided ID in the specified workspace or organization.
   */
  getUserForWorkspace: (input: {
    /** Globally unique identifier for the workspace or organization. */
    workspace_gid: string;
    /** A string identifying a user. This can either be the string "me", an email, or the gid of a user. */
    user_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "email" | "name" | "photo" | "photo.image_1024x1024" | "photo.image_128x128" | "photo.image_21x21" | "photo.image_27x27" | "photo.image_36x36" | "photo.image_60x60" | "workspaces" | "workspaces.name")[];
  }) => Promise<{ data?: UserResponse }>;

  /**
   * An existing user can be updated by making a PUT request on the URL for that user in the specified workspace or organization. Only the fields provided in the `data` block will be updated; any unspecified fields will remain unchanged.
   */
  updateUserForWorkspace: (input: {
    data?: UserUpdateRequest;
    /** Globally unique identifier for the workspace or organization. */
    workspace_gid: string;
    /** A string identifying a user. This can either be the string "me", an email, or the gid of a user. */
    user_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("custom_fields" | "custom_fields.date_value" | "custom_fields.date_value.date" | "custom_fields.date_value.date_time" | "custom_fields.display_value" | "custom_fields.enabled" | "custom_fields.enum_options" | "custom_fields.enum_options.color" | "custom_fields.enum_options.enabled" | "custom_fields.enum_options.name" | "custom_fields.enum_value" | "custom_fields.enum_value.color" | "custom_fields.enum_value.enabled" | "custom_fields.enum_value.name" | "custom_fields.id_prefix" | "custom_fields.input_restrictions" | "custom_fields.is_formula_field" | "custom_fields.multi_enum_values" | "custom_fields.multi_enum_values.color" | "custom_fields.multi_enum_values.enabled" | "custom_fields.multi_enum_values.name" | "custom_fields.name" | "custom_fields.number_value" | "custom_fields.representation_type" | "custom_fields.text_value" | "custom_fields.type" | "email" | "name" | "photo" | "photo.image_1024x1024" | "photo.image_128x128" | "photo.image_21x21" | "photo.image_27x27" | "photo.image_36x36" | "photo.image_60x60" | "workspaces" | "workspaces.name")[];
  }) => Promise<{ data?: UserResponse }>;

  /**
   * <b>Required scope: </b><code>webhooks:read</code>  Get the compact representation of all webhooks your app has registered for the authenticated user in the given workspace.
   */
  getWebhooks: (input: {
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** The workspace to query for webhooks in. */
    workspace: string;
    /** Only return webhooks for the given resource. */
    resource?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("active" | "created_at" | "delivery_retry_count" | "failure_deletion_timestamp" | "filters" | "filters.action" | "filters.fields" | "filters.resource_subtype" | "last_failure_at" | "last_failure_content" | "last_success_at" | "next_attempt_after" | "offset" | "path" | "resource" | "resource.name" | "target" | "uri")[];
  }) => Promise<{ data?: (WebhookResponse)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>webhooks:write</code>  Establishing a webhook is a two-part process. First, a simple HTTP POST request initiates the creation similar to creating any other resource.  Next, in the middle of this request comes the confirmation handshake. When a webhook is created, we will send a test POST to the target with an `X-Hook-Secret` header. The target must respond with a `200 OK` or `204 No Content` and a matching `X-Hook-Secret` header to confirm that this webhook subscription is indeed expected. We strongly recommend storing this secret to be used to verify future webhook event signatures.  The POST request to create the webhook will then return with the status of the request. If you do not acknowledge the webhook’s confirmation handshake it will fail to setup, and you will receive an error in response to your attempt to create it. This means you need to be able to receive and complete the webhook *while* the POST request is in-flight (in other words, have a server that can handle requests asynchronously).  Invalid hostnames like localhost will receive a 403 Forbidden status code.  ``` # Request curl -H "Authorization: Bearer <personal_access_token>" \ -X POST https://app.asana.com/api/1.0/webhooks \ -d "resource=8675309" \ -d "target=https://example.com/receive-webhook/7654" ```  ``` # Handshake sent to https://example.com/ POST /receive-webhook/7654 X-Hook-Secret: b537207f20cbfa02357cf448134da559e8bd39d61597dcd5631b8012eae53e81 ```  ``` # Handshake response sent by example.com HTTP/1.1 200 X-Hook-Secret: b537207f20cbfa02357cf448134da559e8bd39d61597dcd5631b8012eae53e81 ```  ``` # Response HTTP/1.1 201 {   "data": {     "gid": "43214",     "resource": {       "gid": "8675309",       "name": "Bugs"     },     "target": "https://example.com/receive-webhook/7654",     "active": false,     "last_success_at": null,     "last_failure_at": null,     "last_failure_content": null   },   "X-Hook-Secret": "b537207f20cbfa02357cf448134da559e8bd39d61597dcd5631b8012eae53e81" } ```
   */
  createWebhook: (input: {
    data?: WebhookRequest;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("active" | "created_at" | "delivery_retry_count" | "failure_deletion_timestamp" | "filters" | "filters.action" | "filters.fields" | "filters.resource_subtype" | "last_failure_at" | "last_failure_content" | "last_success_at" | "next_attempt_after" | "resource" | "resource.name" | "target")[];
  }) => Promise<{ data?: WebhookResponse; "X-Hook-Secret"?: string }>;

  /**
   * <b>Required scope: </b><code>webhooks:read</code>  Returns the full record for the given webhook.
   */
  getWebhook: (input: {
    /** Globally unique identifier for the webhook. */
    webhook_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("active" | "created_at" | "delivery_retry_count" | "failure_deletion_timestamp" | "filters" | "filters.action" | "filters.fields" | "filters.resource_subtype" | "last_failure_at" | "last_failure_content" | "last_success_at" | "next_attempt_after" | "resource" | "resource.name" | "target")[];
  }) => Promise<{ data?: WebhookResponse }>;

  /**
   * <b>Required scope: </b><code>webhooks:write</code>  An existing webhook's filters can be updated by making a PUT request on the URL for that webhook. Note that the webhook's previous `filters` array will be completely overwritten by the `filters` sent in the PUT request.
   */
  updateWebhook: (input: {
    data?: WebhookUpdateRequest;
    /** Globally unique identifier for the webhook. */
    webhook_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("active" | "created_at" | "delivery_retry_count" | "failure_deletion_timestamp" | "filters" | "filters.action" | "filters.fields" | "filters.resource_subtype" | "last_failure_at" | "last_failure_content" | "last_success_at" | "next_attempt_after" | "resource" | "resource.name" | "target")[];
  }) => Promise<{ data?: WebhookResponse }>;

  /**
   * <b>Required scope: </b><code>webhooks:delete</code>  This method *permanently* removes a webhook. Note that it may be possible to receive a request that was already in flight after deleting the webhook, but no further requests will be issued.
   */
  deleteWebhook: (input: {
    /** Globally unique identifier for the webhook. */
    webhook_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * Returns the complete workspace record for a single workspace membership.
   */
  getWorkspaceMembership: (input: {
    workspace_membership_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("created_at" | "is_active" | "is_admin" | "is_guest" | "is_view_only" | "user" | "user.name" | "user_task_list" | "user_task_list.name" | "user_task_list.owner" | "user_task_list.workspace" | "vacation_dates" | "vacation_dates.end_on" | "vacation_dates.start_on" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: WorkspaceMembershipResponse }>;

  /**
   * Returns the compact workspace membership records for the user.
   */
  getWorkspaceMembershipsForUser: (input: {
    /** A string identifying a user. This can either be the string "me", an email, or the gid of a user. */
    user_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("created_at" | "is_active" | "is_admin" | "is_guest" | "is_view_only" | "offset" | "path" | "uri" | "user" | "user.name" | "user_task_list" | "user_task_list.name" | "user_task_list.owner" | "user_task_list.workspace" | "vacation_dates" | "vacation_dates.end_on" | "vacation_dates.start_on" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: (WorkspaceMembershipCompact)[]; next_page?: NextPage }>;

  /**
   * Returns the compact workspace membership records for the workspace.
   */
  getWorkspaceMembershipsForWorkspace: (input: {
    /** Globally unique identifier for the workspace or organization. */
    workspace_gid: string;
    /** A string identifying a user. This can either be the string "me", an email, or the gid of a user. */
    user?: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("created_at" | "is_active" | "is_admin" | "is_guest" | "is_view_only" | "offset" | "path" | "uri" | "user" | "user.name" | "user_task_list" | "user_task_list.name" | "user_task_list.owner" | "user_task_list.workspace" | "vacation_dates" | "vacation_dates.end_on" | "vacation_dates.start_on" | "workspace" | "workspace.name")[];
  }) => Promise<{ data?: (WorkspaceMembershipCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>workspaces:read</code>  Returns the compact records for all workspaces visible to the authorized user.
   */
  getWorkspaces: (input: {
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** Results per page. The number of objects to return per page. The value must be between 1 and 100. */
    limit?: number;
    /** Offset token. An offset to the next page returned by the API. A pagination request will return an offset token, which can be used as an input parameter to the next request. If an offset is not passed in, the API will return the first page of results. *Note: You can only pass in an offset that was returned to you via a previously paginated request.* */
    offset?: string;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("email_domains" | "is_organization" | "name" | "offset" | "path" | "uri")[];
  }) => Promise<{ data?: (WorkspaceCompact)[]; next_page?: NextPage }>;

  /**
   * <b>Required scope: </b><code>workspaces:read</code>  Returns the full workspace record for a single workspace.
   */
  getWorkspace: (input: {
    /** Globally unique identifier for the workspace or organization. */
    workspace_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("email_domains" | "is_organization" | "name")[];
  }) => Promise<{ data?: WorkspaceResponse }>;

  /**
   * A specific, existing workspace can be updated by making a PUT request on the URL for that workspace. Only the fields provided in the data block will be updated; any unspecified fields will remain unchanged. Currently the only field that can be modified for a workspace is its name. Returns the complete, updated workspace record.
   */
  updateWorkspace: (input: {
    data?: WorkspaceRequest;
    /** Globally unique identifier for the workspace or organization. */
    workspace_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("email_domains" | "is_organization" | "name")[];
  }) => Promise<{ data?: WorkspaceResponse }>;

  /**
   * Add a user to a workspace or organization. The user can be referenced by their globally unique user ID or their email address. Returns the full user record for the invited user.
   */
  addUserForWorkspace: (input: {
    data?: WorkspaceAddUserRequest;
    /** Globally unique identifier for the workspace or organization. */
    workspace_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** This endpoint returns a resource which excludes some properties by default. To include those optional properties, set this query parameter to a comma-separated list of the properties you wish to include. */
    opt_fields?: ("email" | "name" | "photo" | "photo.image_1024x1024" | "photo.image_128x128" | "photo.image_21x21" | "photo.image_27x27" | "photo.image_36x36" | "photo.image_60x60")[];
  }) => Promise<{ data?: UserBaseResponse }>;

  /**
   * Remove a user from a workspace or organization.  The user making this call must be an admin in the workspace. The user can be referenced by their globally unique user ID or their email address.  When invoked using a **Service Account Token (SAT)**, this endpoint follows the same behavior as the [SCIM API Delete endpoint](/docs/scim). To learn more about how Asana handles user deprovisioning, refer to our [Help Center article on deprovisioning users](https://help.asana.com/s/article/user-deprovisioning).  When invoked using a **Personal Access Token (PAT)**, the endpoint behaves similarly, except that ownership of the user’s resources is transferred to the **PAT owner** instead of the admin [specified in the Admin Console](https://help.asana.com/s/article/user-deprovisioning#gl-deprovisioning).  **Note:** If you wish to retain access to a user’s private resources (i.e., those visible only to that user), you have to make them public manually (or ask the user to do so) before removal.  Returns an empty data record.
   */
  removeUserForWorkspace: (input: {
    data?: WorkspaceRemoveUserRequest;
    /** Globally unique identifier for the workspace or organization. */
    workspace_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
  }) => Promise<{ data?: EmptyResponse }>;

  /**
   * Returns the full record for all events that have occurred since the sync token was created. The response is a list of events and the schema of each event is as described [here](/reference/events). Asana limits a single sync token to 1000 events. If more than 1000 events exist for a given domain, `has_more: true` will be returned in the response, indicating that there are more events to pull.
   */
  getWorkspaceEvents: (input: {
    /** Globally unique identifier for the workspace or organization. */
    workspace_gid: string;
    /** Provides “pretty” output. Provides the response in a “pretty” format. In the case of JSON this means doing proper line breaking and indentation to make it readable. This will take extra time and increase the response size so it is advisable only to use this during debugging. */
    opt_pretty?: boolean;
    /** A sync token received from the last request, or none on first sync. Events will be returned from the point in time that the sync token was generated. *Note: On your first request, omit the sync token. The response will be the same as for an expired sync token, and will include a new valid sync token. If the sync token is too old (which may happen from time to time) the API will return a `412 Precondition Failed` error, and include a fresh sync token in the response.* */
    sync?: string;
  }) => Promise<{ data?: (EventResponse)[]; sync?: string; has_more?: boolean }>;
};

export * from "./schemas.js";
