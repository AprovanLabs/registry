import type { AddWorkflowBranchResponse, AudienceFilterCondition, AudienceFilterInRequest, AudienceSegmentResponse, CampaignResponse, CampaignSchedulingRequest, ChangeWorkflowMailingListResponse, CompleteUploadResponse, ComponentResponse, Contact, ContactDeleteResponse, ContactProperty, ContactPropertySuccessResponse, ContactRequest, ContactSuccessResponse, ContactSuppressionRemoveResponse, ContactSuppressionStatusResponse, ContactUpdateRequest, CreateCampaignResponse, CreateUploadResponse, CreateWorkflowNodeRequest, CreateWorkflowNodeResponse, DeleteWorkflowNodeResponse, EmailMessageGuardianResponse, EmailMessagePreviewResponse, EmailMessageResponse, EventPattern, EventRequest, EventSuccessResponse, GroupResponse, ListAudienceSegmentsResponse, ListCampaignsResponse, ListComponentsResponse, ListEventPatternsResponse, ListGroupsResponse, ListThemesResponse, ListTransactionalsResourceResponse, ListWorkflowsResponse, MailingList, SimplifiedWorkflow, ThemeResponse, ThemeStyles, TransactionalDraftResponse, TransactionalResource, TransactionalSuccessResponse, UpdateComponentResponse, UpdateThemeResponse, UpdateWorkflowNodePayload, UpdateWorkflowNodeResponse, UpdateWorkflowPropertiesRequest, WorkflowExpectedRevisionId, WorkflowNodeWithRevision, WorkflowQueuedContactPolicy } from "./schemas.js";

export type LoopsClient = {
  /**
   * Test your API key and get team context.
   */
  apiKey: () => Promise<{ success: boolean; teamName: string }>;

  /**
   * Add a contact to your audience.
   */
  createContact: (input: {
    body: ContactRequest;
  }) => Promise<ContactSuccessResponse>;

  /**
   * Update a contact by `email` or `userId`. You must provide one of these parameters.  If you want to update a contact's email address, the contact will first need a `userId` value. You can then make a request containing the `userId` field along with an updated email address.  This endpoint will create a contact if a matching contact does not already exist in your audience.  Provide either `email` or `userId` to identify the contact you want to update. If both are provided, the system will look for a contact with either a matching `email` or `userId` value. If a contact is found for one of the values (e.g. `email`), the other value (e.g. `userId`) will be updated. If a contact is not found, a new contact will be created using both `email` and `userId` values.
   */
  updateContact: (input: {
    body: ContactUpdateRequest;
  }) => Promise<ContactSuccessResponse>;

  /**
   * Search for a contact by `email` or `userId`. Only one parameter is allowed.
   */
  findContact: (input: {
    /** Email address (URI-encoded) */
    email?: string;
    userId?: string;
  }) => Promise<(Contact)[]>;

  /**
   * Delete a contact by `email` or `userId`.
   */
  deleteContact: (input: {
    email: string;
    userId: string;
  }) => Promise<ContactDeleteResponse>;

  /**
   * Retrieve suppression status and removal quota for a contact by `email` or `userId`. Include only one query parameter.
   */
  getSuppressionStatusForContact: (input: {
    /** Email address (URI-encoded) */
    email?: string;
    userId?: string;
  }) => Promise<ContactSuppressionStatusResponse>;

  /**
   * Remove a suppressed contact from the suppression list by `email` or `userId`. Include only one query parameter.
   */
  removeContactFromSuppressionList: (input: {
    /** Email address (URI-encoded) */
    email?: string;
    userId?: string;
  }) => Promise<ContactSuppressionRemoveResponse>;

  /**
   * Retrieve a list of your account's contact properties.<br>Use the `list` parameter to query "all" or "custom" properties.
   */
  listContactProperties: (input: {
    /** `all` (default) or `custom` (only custom contact properties) */
    list?: string;
  }) => Promise<(ContactProperty)[]>;

  /**
   * Create a custom contact property.
   */
  createContactProperty: (input: {
    /** The name of the property. This should be in camelCase, like `planName` or `importDate`. */
    name: string;
    /** The type of property. */
    type: "string" | "number" | "boolean" | "date";
  }) => Promise<ContactPropertySuccessResponse>;

  /**
   * Retrieve a list of Loops' dedicated sending IP addresses.  This endpoint is provided for the rare instances where you may need to whitelist our sending IPs. Please note that this list is subject to change and will not include shared IPs used for sending mail.  Unless you are sure you need this and are comfortable watching for changes, we strongly recommend you _do not_ whitelist these IPs.
   */
  listDedicatedSendingIpAddresses: () => Promise<(string)[]>;

  /**
   * Retrieve a list of your account's mailing lists.
   */
  listMailingLists: () => Promise<(MailingList)[]>;

  /**
   * Send events to trigger workflows.
   */
  sendEvent: (input: {
    body: EventRequest;
    /** Include a unique ID for this request (maximum 100 characters) to avoid duplicate emails.  The value should be a string of up to 100 characters and should be unique for each request. We recommend using V4 UUIDs or some other method with enough guaranteed entropy to avoid collisions during a 24 hour window.  This endpoint will return a `409 Conflict` response if the idempotency key has been used in the previous 24 hours. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<EventSuccessResponse>;

  /**
   * Send a transactional email to a contact.<br>Please [email us](mailto:help@loops.so) to enable attachments on your account before using them with the API.  To set dynamic Subject, From, Reply to, CC, BCC email header fields, add data variables to those fields in the editor, then include data for each variable in the API request. Read our transactional email guide for more details.
   */
  sendTransactionalEmail: (input: {
    /** The recipient's email address. */
    email: string;
    /** The ID of the transactional email to send. */
    transactionalId: string;
    /** If `true`, a contact will be created in your audience using the `email` value (if a matching contact doesn't already exist). */
    addToAudience?: boolean;
    /** An object containing data as defined by the data variables added to the transactional email template. Values can be of type string or number.  If you have added optional data variables to your email, you can exclude them from the dataVariables object or set the value to "".  If you have added an array data variable to your email, make sure to include an array matching the data variables you added to your array block. */
    dataVariables?: { [key: string]: unknown };
    /** A list containing file objects to be sent along with an email message. Attachments must be enabled by Loops support before they can be used with the API. */
    attachments?: ({ filename: string; contentType: string; data: string })[];
    /** Include a unique ID for this request (maximum 100 characters) to avoid duplicate emails.  The value should be a string of up to 100 characters and should be unique for each request. We recommend using V4 UUIDs or some other method with enough guaranteed entropy to avoid collisions during a 24 hour window.  This endpoint will return a `409 Conflict` response if the idempotency key has been used in the previous 24 hours. */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<TransactionalSuccessResponse>;

  /**
   * Retrieve a paginated list of transactional emails, most recently created first.
   */
  listTransactionalEmails: (input: {
    /** How many results to return in each request. Must be between 10 and 50. Default is 20. */
    perPage?: string;
    /** A cursor to return a specific page of results. Cursors can be found from the `pagination.nextCursor` value in each response. */
    cursor?: string;
  }) => Promise<ListTransactionalsResourceResponse>;

  /**
   * Create a new transactional email. An empty draft email message is created automatically and its `draftEmailMessageId` is returned. Use the `POST /v1/email-messages/{emailMessageId}` endpoint along with the returned `draftEmailMessageContentRevisionId` to set subject, sender, preview text, and LMX content, then call `POST /v1/transactional-emails/{transactionalId}/publish` to publish the draft.
   */
  createTransactionalEmail: (input: {
    /** The name of the transactional email. */
    name: string;
    /** The ID of the group to add this transactional email to. Defaults to the team's default group when omitted. */
    transactionalGroupId?: string;
  }) => Promise<TransactionalDraftResponse>;

  /**
   * Retrieve a single transactional email by ID.
   */
  getTransactionalEmail: (input: {
    /** The ID of the transactional email. */
    transactionalId: string;
  }) => Promise<TransactionalResource>;

  /**
   * Update a transactional email by ID.
   */
  updateTransactionalEmail: (input: {
    name?: string;
    /** The ID of the group to move this transactional email to. */
    transactionalGroupId?: string;
    /** The ID of the transactional email. */
    transactionalId: string;
  }) => Promise<TransactionalResource>;

  /**
   * Ensure the transactional email has a draft email message. If a draft already exists it is returned unchanged; otherwise a new empty draft is created (seeded from the most recent published version when present). Use `POST /v1/email-messages/{emailMessageId}` to edit the draft's content.
   */
  ensureDraftEmailMessage: (input: {
    /** The ID of the transactional email. */
    transactionalId: string;
  }) => Promise<TransactionalDraftResponse>;

  /**
   * Publish the transactional email's current draft email message. The draft becomes the published version and the draft is cleared.
   */
  publishTransactionalEmailDraft: (input: {
    /** The ID of the transactional email. */
    transactionalId: string;
  }) => Promise<TransactionalResource>;

  /**
   * Retrieve a single theme by ID.
   */
  getTheme: (input: {
    /** The ID of the theme. */
    themeId: string;
  }) => Promise<ThemeResponse>;

  /**
   * Update a theme's name and/or styles. When `styles` change, the update cascades to every email using this theme, and `affectedEmailCount` in the response reports how many emails were affected. Manual style edits made on individual emails are preserved: the cascade only changes properties an email has not overridden. A per-email override is removed only when it becomes identical to the theme's new value, after which that email follows the theme for that property.
   */
  updateTheme: (input: {
    name?: string;
    styles?: ThemeStyles;
    /** The ID of the theme. */
    themeId: string;
  }) => Promise<UpdateThemeResponse>;

  /**
   * Retrieve a paginated list of email themes, most recently created first.
   */
  listThemes: (input: {
    /** How many results to return in each request. Must be between 10 and 50. Default is 20. */
    perPage?: string;
    /** A cursor to return a specific page of results. Cursors can be found from the `pagination.nextCursor` value in each response. */
    cursor?: string;
  }) => Promise<ListThemesResponse>;

  /**
   * Create a new email theme for use across Loops emails.
   */
  createTheme: (input: {
    /** The theme name. */
    name: string;
    /** Style attributes for the theme. Attributes use the same names as the LMX [`<Style />`](/creating-emails/lmx#document-styles) tag attributes. */
    styles?: ThemeStyles;
  }) => Promise<ThemeResponse>;

  /**
   * Retrieve a single component by ID.
   */
  getComponent: (input: {
    /** The ID of the component. */
    componentId: string;
  }) => Promise<ComponentResponse>;

  /**
   * Update a component's name and/or body. When the `lmx` body changes, the update cascades to every email using this component, and `affectedEmailCount` reports how many were affected. A change that would introduce a dynamic variable an email using the component cannot use is rejected.
   */
  updateComponent: (input: {
    name?: string;
    /** The component body as an LMX string. */
    lmx?: string;
    /** The ID of the component. */
    componentId: string;
  }) => Promise<UpdateComponentResponse>;

  /**
   * Retrieve a paginated list of email components.
   */
  listComponents: (input: {
    /** How many results to return in each request. Must be between 10 and 50. Default is 20. */
    perPage?: string;
    /** A cursor to return a specific page of results. Cursors can be found from the `pagination.nextCursor` value in each response. */
    cursor?: string;
  }) => Promise<ListComponentsResponse>;

  /**
   * Create a new email component from an LMX body.
   */
  createComponent: (input: {
    /** The component name. */
    name: string;
    /** The component body as an LMX string. */
    lmx: string;
  }) => Promise<ComponentResponse>;

  /**
   * Retrieve a single audience segment by ID.
   */
  getAudienceSegment: (input: {
    /** The ID of the audience segment. */
    audienceSegmentId: string;
  }) => Promise<AudienceSegmentResponse>;

  /**
   * Retrieve a paginated list of audience segments, most recently created first.
   */
  listAudienceSegments: (input: {
    /** How many results to return in each request. Must be between 10 and 50. Default is 20. */
    perPage?: string;
    /** A cursor to return a specific page of results. Cursors can be found from the `pagination.nextCursor` value in each response. */
    cursor?: string;
  }) => Promise<ListAudienceSegmentsResponse>;

  /**
   * Create a new audience segment.
   */
  createAudienceSegment: (input: {
    /** The name of the audience segment. Must be unique within the team. */
    name: string;
    /** An optional description of the audience segment. */
    description?: string;
    /** A tree of audience conditions combined with `match`. */
    filter: { match: "all" | "any"; conditions: (AudienceFilterCondition)[] };
  }) => Promise<AudienceSegmentResponse>;

  /**
   * Retrieve a paginated list of campaigns.
   */
  listCampaigns: (input: {
    /** How many results to return in each request. Must be between 10 and 50. Default is 20. */
    perPage?: string;
    /** A cursor to return a specific page of results. Cursors can be found from the `pagination.nextCursor` value in each response. */
    cursor?: string;
  }) => Promise<ListCampaignsResponse>;

  /**
   * Create a new draft campaign. An empty email message is created automatically and its `emailMessageId` is returned. Use the `/email-messages/{emailMessageId}` endpoint to set subject, sender, preview text, and LMX content. The audience (mailing list, segment, or filter), group, and scheduling can be set on create or later via update.
   */
  createCampaign: (input: {
    /** The campaign name. */
    name: string;
    /** The ID of the group to add this campaign to. Defaults to the team's default group when omitted. */
    campaignGroupId?: string;
    /** The ID of the mailing list to send to. */
    mailingListId?: string | null;
    /** The ID of an audience segment. Setting this without also providing `audienceFilter` clears any existing `audienceFilter`. If both are provided, the filter is applied on top of the segment's filter. */
    audienceSegmentId?: string | null;
    audienceFilter?: AudienceFilterInRequest;
    scheduling?: CampaignSchedulingRequest;
  }) => Promise<CreateCampaignResponse>;

  /**
   * Retrieve a single campaign by ID.
   */
  getCampaign: (input: {
    /** The ID of the campaign. */
    campaignId: string;
  }) => Promise<CampaignResponse>;

  /**
   * Update a draft campaign's name, group, audience (mailing list, segment, or filter), or scheduling. At least one field must be provided. Campaigns can only be updated while in draft status.
   */
  updateCampaign: (input: {
    /** The updated campaign name. */
    name?: string;
    /** The ID of the group to move this campaign to. */
    campaignGroupId?: string;
    /** The ID of the mailing list to send to. */
    mailingListId?: string | null;
    /** The ID of an audience segment. Setting this without also providing `audienceFilter` clears any existing `audienceFilter`. If both are provided, the filter is applied on top of the segment's filter. */
    audienceSegmentId?: string | null;
    audienceFilter?: AudienceFilterInRequest;
    scheduling?: CampaignSchedulingRequest;
    /** The ID of the campaign. */
    campaignId: string;
  }) => Promise<CampaignResponse>;

  /**
   * Retrieve an email message, including its compiled LMX content.
   */
  getEmailMessage: (input: {
    /** The ID of the email message. */
    emailMessageId: string;
  }) => Promise<EmailMessageResponse>;

  /**
   * Update fields on an email message (subject, preview text, sender, LMX content). The campaign must be in draft status. Supply `expectedRevisionId` matching the current `contentRevisionId` — the server rejects mismatched revisions with 409.
   */
  updateEmailMessage: (input: {
    /** The `contentRevisionId` you last fetched, or the `emailMessageContentRevisionId` you received when creating the campaign. */
    expectedRevisionId?: string;
    subject?: string;
    previewText?: string;
    fromName?: string;
    /** The sender username (without `@` or domain). The team's sending domain is appended automatically. */
    fromEmail?: string;
    /** Reply-to email. Must be empty or a valid email address. */
    replyToEmail?: string;
    /** CC email address. Requires the team to have CC/BCC enabled. */
    ccEmail?: string;
    /** BCC email address. Requires the team to have CC/BCC enabled. */
    bccEmail?: string;
    /** Language code for the email. Requires translation to be enabled for the team. */
    languageCode?: string;
    /** The rendering format of the email. */
    emailFormat?: "styled" | "plain";
    /** The email body serialized as LMX. Styles must be embedded in the LMX `<Style />` tag. */
    lmx?: string;
    /** Fallback values for contact properties, keyed by property name. Per-key merge: a string value sets the fallback, a null value deletes it, and keys omitted from the map are left unchanged. */
    contactPropertiesFallbacks?: { [key: string]: string | null | undefined };
    /** Fallback values for event properties, keyed by property name. Per-key merge: a string value sets the fallback, a null value deletes it, and keys omitted from the map are left unchanged. */
    eventPropertiesFallbacks?: { [key: string]: string | null | undefined };
    /** Fallback values for data variables, keyed by variable name. Per-key merge: a string value sets the fallback, a null value deletes it, and keys omitted from the map are left unchanged. */
    dataVariablesFallbacks?: { [key: string]: string | null | undefined };
    /** The ID of the email message. */
    emailMessageId: string;
  }) => Promise<EmailMessageResponse>;

  /**
   * Send a test preview of an email message to one or more addresses. The accepted variable fields depend on the parent's type - campaign previews accept `contactProperties`, workflow previews accept `contactProperties` and `eventProperties`, and transactional previews accept `dataVariables`. Supplying a field the parent cannot reference is rejected with 400.
   */
  sendPreviewOfEmailMessage: (input: {
    /** One or more addresses to send the preview to. */
    emails: (string)[];
    /** Contact property values to render. Accepted for campaign and workflow previews. */
    contactProperties?: { [key: string]: string | undefined };
    /** Event property values to render. Accepted for workflow previews only. */
    eventProperties?: { [key: string]: string | undefined };
    /** Transactional data variables to render. Accepted for transactional previews only. */
    dataVariables?: { [key: string]: unknown };
    /** The ID of the email message. */
    emailMessageId: string;
  }) => Promise<EmailMessagePreviewResponse>;

  /**
   * Validate an email message's content against Guardian rules and return any errors and warnings. Errors must be resolved before the email can be published, warnings are advisory.
   */
  runGuardianChecksOnEmailMessage: (input: {
    /** The ID of the email message. */
    emailMessageId: string;
  }) => Promise<EmailMessageGuardianResponse>;

  /**
   * Retrieve a paginated list of workflows.
   */
  listWorkflows: (input: {
    /** How many results to return in each request. Must be between 10 and 50. Default is 20. */
    perPage?: string;
    /** A cursor to return a specific page of results. Cursors can be found from the `pagination.nextCursor` value in each response. */
    cursor?: string;
  }) => Promise<ListWorkflowsResponse>;

  /**
   * Create a draft workflow with a blank trigger and exit node.
   */
  createWorkflow: (input: {
    /** The name of the workflow. */
    name: string;
    /** The description of the workflow. */
    description?: string;
    /** The ID of a mailing list the workflow sends to. After creation, the mailing list can be changed with the `POST /v1/workflows/{workflowId}/mailing-list` endpoint. */
    mailingListId?: string | null;
  }) => Promise<SimplifiedWorkflow>;

  /**
   * Retrieve a workflow graph with node type names, connections, and selected display fields.
   */
  getWorkflow: (input: {
    /** The ID of the workflow. */
    workflowId: string;
  }) => Promise<SimplifiedWorkflow>;

  /**
   * Update a workflow's display properties. At least one property must be provided. To change the workflow's mailing list, use the `POST /v1/workflows/{workflowId}/mailing-list` endpoint instead.
   */
  updateWorkflow: (input: {
    body: UpdateWorkflowPropertiesRequest;
    /** The ID of the workflow. */
    workflowId: string;
  }) => Promise<SimplifiedWorkflow>;

  /**
   * Dry run or apply a workflow mailing list change. If queued contacts would be removed from the workflow due to the change of mailing list, Loops returns with `"status": "queuedContactsFound"` instead of applying the change. Retry with `queuedContactPolicy: "discard"` to apply the change and discard those contacts.
   */
  changeWorkflowMailingList: (input: {
    expectedRevisionId: WorkflowExpectedRevisionId;
    /** The mailing list to use for the workflow. When assigning a mailing list, queued contacts excluded by the new list can return `queuedContactsFound`; retry with `queuedContactPolicy: "discard"` to apply the change and discard those contacts. Use `null` to clear the workflow mailing list; clearing does not discard queued contacts. */
    mailingListId: string | null;
    /** If `true`, the request will be validated but the workflow will not be modified. */
    dryRun?: boolean;
    queuedContactPolicy?: WorkflowQueuedContactPolicy;
    /** The ID of the workflow. */
    workflowId: string;
  }) => Promise<ChangeWorkflowMailingListResponse>;

  /**
   * Create a new default workflow node and return it with the latest workflow.  Choose where the node goes with `insertMode`: `between` places it between an existing `fromNodeId` -> `toNodeId` connection, and `before` places it before `beforeNodeId`.  New nodes start with default settings; update the node after creation to configure it. Branch nodes create their default paths too: `BranchNode` creates two `AudienceFilter` children, and `ExperimentBranchNode` creates two regular `VariantNode` children plus one control `VariantNode`. Public workflows can have up to 300 nodes. Generated children count toward that limit, so a normal create adds 1 node, `BranchNode` adds 3, and `ExperimentBranchNode` adds 4. To add a new branch or experiment branch, use the `POST /v1/workflows/{workflowId}/nodes/{nodeId}/add-branch` endpoint instead.
   */
  createWorkflowNode: (input: {
    body: CreateWorkflowNodeRequest;
    /** The ID of the workflow. */
    workflowId: string;
  }) => Promise<CreateWorkflowNodeResponse>;

  /**
   * Add a branch and a child node under an existing Branch or Experiment node. Returns the created child node plus the latest workflow.  - Adding a branch to a `BranchNode` creates one `AudienceFilter` child node. - Adding a branch to an `ExperimentBranchNode` creates one `VariantNode` child node.  This endpoint does not accept node configuration fields; update the child node with `POST /v1/workflows/{workflowId}/nodes/{nodeId}` after creation. Public workflows are limited to 300 nodes, and this endpoint adds 1 node.
   */
  addBranch: (input: {
    expectedRevisionId: WorkflowExpectedRevisionId;
    /** The ID of the workflow. */
    workflowId: string;
    /** The ID of the BranchNode or ExperimentBranchNode that should receive one new child. */
    nodeId: string;
  }) => Promise<AddWorkflowBranchResponse>;

  /**
   * Retrieve detailed data for a single workflow node.
   */
  getWorkflowNode: (input: {
    /** The ID of the workflow. */
    workflowId: string;
    /** The ID of the workflow node. */
    nodeId: string;
  }) => Promise<WorkflowNodeWithRevision>;

  /**
   * Update workflow-node-owned fields for a single node. Shared resources such as email messages and audience segments should be updated through their own APIs.
   */
  updateWorkflowNode: (input: {
    expectedRevisionId: WorkflowExpectedRevisionId;
    payload: UpdateWorkflowNodePayload;
    /** The ID of the workflow. */
    workflowId: string;
    /** The ID of the workflow node. */
    nodeId: string;
  }) => Promise<UpdateWorkflowNodeResponse>;

  /**
   * Delete a single workflow node. If contacts are queued at the node, Loops returns with `"status": "queuedContactsFound"` instead of deleting. Retry with `queuedContactPolicy: "discard"` to delete the node and discard those queued contacts.
   */
  deleteWorkflowNode: (input: {
    expectedRevisionId: WorkflowExpectedRevisionId;
    /** If `true`, the request will be validated but the workflow will not be modified. */
    dryRun?: boolean;
    queuedContactPolicy?: WorkflowQueuedContactPolicy;
    /** The ID of the workflow. */
    workflowId: string;
    /** The ID of the workflow node. */
    nodeId: string;
  }) => Promise<DeleteWorkflowNodeResponse>;

  /**
   * Delete a node and its downstream subtree. If contacts are queued at any node that would be deleted, Loops returns with `"status": "queuedContactsFound"` instead of deleting. Retry with `queuedContactPolicy: "discard"` to delete the nodes and discard those queued contacts.
   */
  deleteWorkflowNodesRecursively: (input: {
    expectedRevisionId: WorkflowExpectedRevisionId;
    /** If `true`, the request will be validated but the workflow will not be modified. */
    dryRun?: boolean;
    queuedContactPolicy?: WorkflowQueuedContactPolicy;
    /** The ID of the workflow. */
    workflowId: string;
    /** The root node ID of the subtree to delete. */
    nodeId: string;
  }) => Promise<DeleteWorkflowNodeResponse>;

  /**
   * Retrieve a paginated list of event patterns available to workflow event trigger nodes.
   */
  listEventPatterns: (input: {
    /** How many results to return in each request. Must be between 10 and 50. Default is 20. */
    perPage?: string;
    /** A cursor to return a specific page of results. Cursors can be found from the `pagination.nextCursor` value in each response. */
    cursor?: string;
  }) => Promise<ListEventPatternsResponse>;

  /**
   * Retrieve event pattern details by event name for a workflow event trigger. Event names are case-sensitive, so `PaymentReceived` and `paymentReceived` are different events.
   */
  getEventPatternByName: (input: {
    /** The exact event name. Event names are case-sensitive and should be URL-encoded if they contain special characters. */
    eventName: string;
  }) => Promise<EventPattern>;

  /**
   * Retrieve event pattern details for a workflow event trigger.
   */
  getEventPatternById: (input: {
    /** The ID of the event pattern. */
    eventPatternId: string;
  }) => Promise<EventPattern>;

  /**
   * Retrieve a paginated list of campaign groups, most recently created first.
   */
  listCampaignGroups: (input: {
    /** How many results to return in each request. Must be between 10 and 50. Default is 20. */
    perPage?: string;
    /** A cursor to return a specific page of results. Cursors can be found from the `pagination.nextCursor` value in each response. */
    cursor?: string;
  }) => Promise<ListGroupsResponse>;

  /**
   * Create a new campaign group.
   */
  createCampaignGroup: (input: {
    /** The group name. Cannot be the reserved name "Unsorted". */
    name: string;
    /** An optional description for the group. */
    description?: string;
  }) => Promise<GroupResponse>;

  /**
   * Retrieve a single campaign group by ID.
   */
  getCampaignGroup: (input: {
    /** The ID of the campaign group. */
    campaignGroupId: string;
  }) => Promise<GroupResponse>;

  /**
   * Update a campaign group's name or description. At least one field must be provided. The reserved "Unsorted" group cannot be edited.
   */
  updateCampaignGroup: (input: {
    /** The group name. Cannot be the reserved name "Unsorted". */
    name?: string;
    /** A description for the group. */
    description?: string;
    /** The ID of the campaign group. */
    campaignGroupId: string;
  }) => Promise<GroupResponse>;

  /**
   * Retrieve a paginated list of transactional groups, most recently created first.
   */
  listTransactionalGroups: (input: {
    /** How many results to return in each request. Must be between 10 and 50. Default is 20. */
    perPage?: string;
    /** A cursor to return a specific page of results. Cursors can be found from the `pagination.nextCursor` value in each response. */
    cursor?: string;
  }) => Promise<ListGroupsResponse>;

  /**
   * Create a new transactional group.
   */
  createTransactionalGroup: (input: {
    /** The group name. Cannot be the reserved name "Unsorted". */
    name: string;
    /** An optional description for the group. */
    description?: string;
  }) => Promise<GroupResponse>;

  /**
   * Retrieve a single transactional group by ID.
   */
  getTransactionalGroup: (input: {
    /** The ID of the transactional group. */
    transactionalGroupId: string;
  }) => Promise<GroupResponse>;

  /**
   * Update a transactional group's name or description. At least one field must be provided. The reserved "Unsorted" group cannot be edited.
   */
  updateTransactionalGroup: (input: {
    /** The group name. Cannot be the reserved name "Unsorted". */
    name?: string;
    /** A description for the group. */
    description?: string;
    /** The ID of the transactional group. */
    transactionalGroupId: string;
  }) => Promise<GroupResponse>;

  /**
   * Request a pre-signed URL to upload an image asset. Upload the file with an HTTP `PUT` to the returned `presignedUrl` (sending the same `Content-Type` and `Content-Length`), then call `/uploads/{emailAssetId}/complete` to finalize the asset.
   */
  createUpload: (input: {
    /** The MIME type of the file to upload. Supported types are `image/jpeg`, `image/png`, `image/gif` and `image/webp`. */
    contentType: string;
    /** The size of the file in bytes. Must be a positive integer no greater than 4,000,000 bytes. */
    contentLength: number;
  }) => Promise<CreateUploadResponse>;

  /**
   * Finalize an image upload after the file has been uploaded to the pre-signed URL. Returns the public URL of the uploaded image asset.
   */
  completeUpload: (input: {
    /** The `emailAssetId` returned when the upload was created via `POST /v1/uploads`. */
    emailAssetId: string;
  }) => Promise<CompleteUploadResponse>;
};

export * from "./schemas.js";
