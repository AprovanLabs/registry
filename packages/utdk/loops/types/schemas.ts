export type Contact = {
  /** The contact's Loops ID. */
  id?: string;
  /** The contact's email address. */
  email?: string;
  /** The contact's first name. */
  firstName?: string | null;
  /** The contact's last name. */
  lastName?: string | null;
  /** The source the contact was created from. */
  source?: string;
  /** Whether the contact will receive campaign and workflow emails. */
  subscribed?: boolean;
  /** The contact's user group. */
  userGroup?: string;
  /** The contact's unique user ID. */
  userId?: string | null;
  /** Mailing lists the contact is subscribed to, represented by key-value pairs of mailing list IDs and `true`. */
  mailingLists?: { [key: string]: unknown };
  /** Double opt-in status. This will be `null` for contacts unless they are created via a form while double opt-in is enabled. */
  optInStatus?: "accepted" | "pending" | "rejected" | null;
};

export type ContactFields = {
  /** The contact's email address. */
  email?: string;
  /** The contact's first name. */
  firstName?: string;
  /** The contact's last name. */
  lastName?: string;
  /** A custom source value to replace the default “API”. */
  source?: string;
  /** Whether the contact will receive campaign and workflow emails. All new contacts are subscribed by default. */
  subscribed?: boolean;
  /** You can use groups to segment users when sending emails. Currently, a contact can only be in one user group. [Read more](/contacts/properties#user-group) */
  userGroup?: string;
  /** A unique user ID (for example, from an external application). */
  userId?: string;
  mailingLists?: MailingListSubscriptions;
  [key: string]: string | number | boolean | string | boolean | MailingListSubscriptions | undefined;
};

export type ContactRequest = ContactFields & { [key: string]: unknown };

export type ContactUpdateRequest = ContactFields & unknown | unknown;

export type ContactSuccessResponse = {
  success: boolean;
  id: string;
};

export type ContactDeleteRequest = {
  email: string;
  userId: string;
};

export type ContactDeleteResponse = {
  success: boolean;
  message: string;
};

export type ContactSuppressionStatusResponse = {
  contact: { id: string; email: string; userId: string | null };
  /** Whether the contact is suppressed. */
  isSuppressed: boolean;
  /** The removal quota for the contact. */
  removalQuota: ContactSuppressionRemovalQuota;
};

export type ContactSuppressionRemoveResponse = {
  /** Whether the suppression removal was successful. */
  success: boolean;
  message: string;
  removalQuota: ContactSuppressionRemovalQuota;
};

export type ContactSuppressionRemovalQuota = {
  /** The number of suppression removals allowed in a rolling 30 day period. */
  limit: number;
  /** The remaining number of suppression removals left in the current 30 day period. */
  remaining: number;
};

/** There are a few [reserved names](https://loops.so/docs/contacts/properties#reserved-names) that you cannot use for contact properties. */
export type ContactPropertyCreateRequest = {
  /** The name of the property. This should be in camelCase, like `planName` or `importDate`. */
  name: string;
  /** The type of property. */
  type: "string" | "number" | "boolean" | "date";
};

export type ContactPropertySuccessResponse = {
  success: boolean;
};

export type EventRequest = {
  /** The contact's email address. **Required if `userId` is not provided.** */
  email?: string;
  /** The contact's unique user ID. **Required if `email` is not provided.** */
  userId?: string;
  /** The name of the event. */
  eventName: string;
  /** An object containing event property data for the event, available in emails sent by the event. */
  eventProperties?: { [key: string]: unknown };
  mailingLists?: MailingListSubscriptions;
  [key: string]: string | number | boolean | string | { [key: string]: unknown } | MailingListSubscriptions | undefined;
};

export type EventSuccessResponse = {
  success: boolean;
};

export type TransactionalRequest = {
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
};

export type TransactionalSuccessResponse = {
  success: boolean;
};

export type TransactionalResource = {
  /** The ID of the transactional email. */
  id: string;
  /** The name of the transactional email. */
  name: string;
  /** The ID of the draft email message. `null` if there is no draft version. */
  draftEmailMessageId: string | null;
  /** The ID of the published email message. `null` if there is no published version. */
  publishedEmailMessageId: string | null;
  /** The ID of the group this transactional email belongs to. */
  transactionalGroupId: string | null;
  /** ISO 8601 timestamp for when the transactional email was created. */
  createdAt: string;
  /** ISO 8601 timestamp for when the transactional email was last updated. */
  updatedAt: string;
  /** Data variable names used by the published email. Empty for unpublished transactional emails. */
  dataVariables: (string)[];
};

export type TransactionalDraftResponse = {
  /** The ID of the transactional email. */
  id: string;
  /** The name of the transactional email. */
  name: string;
  /** The ID of the draft email message. */
  draftEmailMessageId: string | null;
  /** The `contentRevisionId` of the draft email message. Pass this as `expectedRevisionId` on your first update via `POST /v1/email-messages/{emailMessageId}`. */
  draftEmailMessageContentRevisionId: string | null;
  /** The ID of the published email message. `null` if there is no published version. */
  publishedEmailMessageId: string | null;
  /** The ID of the group this transactional email belongs to. Returned when creating a transactional email. */
  transactionalGroupId?: string | null;
  /** ISO 8601 timestamp for when the transactional email was created. */
  createdAt: string;
  /** ISO 8601 timestamp for when the transactional email was last updated. */
  updatedAt: string;
  /** Data variable names used by the published email. Empty for unpublished transactional emails. */
  dataVariables: (string)[];
};

export type ListTransactionalsResourceResponse = {
  pagination: { totalResults?: number; returnedResults?: number; perPage?: number; totalPages?: number; nextCursor?: string | null; nextPage?: string | null };
  data: (TransactionalResource)[];
};

export type CreateTransactionalRequest = {
  /** The name of the transactional email. */
  name: string;
  /** The ID of the group to add this transactional email to. Defaults to the team's default group when omitted. */
  transactionalGroupId?: string;
};

/** At least one field must be provided. */
export type UpdateTransactionalRequest = {
  name?: string;
  /** The ID of the group to move this transactional email to. */
  transactionalGroupId?: string;
};

export type ContactProperty = {
  /** The key of the contact property. */
  key: string;
  /** The human-friendly label for this property.. */
  label: string;
  /** The type of property. */
  type: "string" | "number" | "boolean" | "date";
};

export type MailingList = {
  /** The ID of the mailing list. */
  id: string;
  /** The name of the mailing list. */
  name: string;
  /** The description of the mailing list. */
  description: string | null;
  /** Whether the mailing list is public (`true`) or private (`false`). */
  isPublic: boolean;
};

/** Manage mailing list subscriptions.  Include key-value pairs of mailing list IDs and a `boolean` denoting if the contact should be added (`true`) or removed (`false`) from the list. */
export type MailingListSubscriptions = { [key: string]: unknown };

export type Theme = {
  /** The ID of the theme. */
  id: string;
  /** The name of the theme. */
  name: string;
  styles: ThemeStyles;
  /** Whether this theme is the team's default. */
  isDefault: boolean;
  /** ISO 8601 timestamp for when the theme was created. */
  createdAt: string;
  /** ISO 8601 timestamp for when the theme was last updated. */
  updatedAt: string;
};

/** Flat map of style attributes, matching the attribute names accepted by the LMX `<Style />` tag. */
export type ThemeStyles = {
  backgroundColor?: string;
  backgroundXPadding?: number;
  backgroundYPadding?: number;
  bodyColor?: string;
  bodyXPadding?: number;
  bodyYPadding?: number;
  bodyFontFamily?: string;
  bodyFontCategory?: string;
  borderColor?: string;
  borderWidth?: number;
  borderRadius?: number;
  buttonBodyColor?: string;
  buttonBodyXPadding?: number;
  buttonBodyYPadding?: number;
  buttonBorderColor?: string;
  buttonBorderWidth?: number;
  buttonBorderRadius?: number;
  buttonTextColor?: string;
  buttonTextFormat?: number;
  buttonTextFontSize?: number;
  dividerColor?: string;
  dividerBorderWidth?: number;
  textBaseColor?: string;
  textBaseFontSize?: number;
  textBaseLineHeight?: number;
  textBaseLetterSpacing?: number;
  textLinkColor?: string;
  heading1Color?: string;
  heading1FontSize?: number;
  heading1LineHeight?: number;
  heading1LetterSpacing?: number;
  heading2Color?: string;
  heading2FontSize?: number;
  heading2LineHeight?: number;
  heading2LetterSpacing?: number;
  heading3Color?: string;
  heading3FontSize?: number;
  heading3LineHeight?: number;
  heading3LetterSpacing?: number;
};

export type ListThemesResponse = {
  pagination: { totalResults?: number; returnedResults?: number; perPage?: number; totalPages?: number; nextCursor?: string | null; nextPage?: string | null };
  data: (Theme)[];
};

export type ThemeResponse = {
  /** The ID of the theme. */
  id: string;
  /** The name of the theme. */
  name: string;
  styles: ThemeStyles;
  /** Whether this theme is the team's default. */
  isDefault: boolean;
  /** ISO 8601 timestamp for when the theme was created. */
  createdAt: string;
  /** ISO 8601 timestamp for when the theme was last updated. */
  updatedAt: string;
};

export type CreateThemeBody = {
  /** The theme name. */
  name: string;
  /** Style attributes for the theme. Attributes use the same names as the LMX [`<Style />`](/creating-emails/lmx#document-styles) tag attributes. */
  styles?: ThemeStyles;
};

/** At least one of `name` or `styles` must be provided. */
export type UpdateThemeBody = {
  name?: string;
  styles?: ThemeStyles;
};

export type UpdateThemeResponse = ThemeResponse & { affectedEmailCount: number };

export type Component = {
  id: string;
  name: string;
  /** The component body serialized as LMX. */
  lmx: string;
};

export type ListComponentsResponse = {
  pagination: { totalResults?: number; returnedResults?: number; perPage?: number; totalPages?: number; nextCursor?: string | null; nextPage?: string | null };
  data: (Component)[];
};

export type ComponentResponse = {
  /** The ID of the component. */
  id: string;
  /** The name of the component. */
  name: string;
  /** The component body serialized as LMX. */
  lmx: string;
};

export type CreateComponentBody = {
  /** The component name. */
  name: string;
  /** The component body as an LMX string. */
  lmx: string;
};

/** At least one of `name` or `lmx` must be provided. */
export type UpdateComponentBody = {
  name?: string;
  /** The component body as an LMX string. */
  lmx?: string;
};

export type UpdateComponentResponse = ComponentResponse & { affectedEmailCount: number };

export type AudienceSegment = {
  /** The ID of the audience segment. */
  id: string;
  /** The name of the audience segment. */
  name: string;
  /** An optional description of the audience segment. */
  description: string | null;
  /** ISO 8601 timestamp for when the audience segment was created. */
  createdAt: string;
  /** ISO 8601 timestamp for when the audience segment was last updated. */
  updatedAt: string;
  filter: AudienceFilter;
};

export type ListAudienceSegmentsResponse = {
  pagination: { totalResults?: number; returnedResults?: number; perPage?: number; totalPages?: number; nextCursor?: string | null; nextPage?: string | null };
  data: (AudienceSegment)[];
};

export type AudienceSegmentResponse = AudienceSegment;

export type CreateAudienceSegmentRequest = {
  /** The name of the audience segment. Must be unique within the team. */
  name: string;
  /** An optional description of the audience segment. */
  description?: string;
  /** A tree of audience conditions combined with `match`. */
  filter: { match: "all" | "any"; conditions: (AudienceFilterCondition)[] };
};

/** When the campaign is scheduled to send. */
export type CampaignScheduling = {
  method: "now" | "schedule";
  /** ISO 8601 send time. Null when the method is `now`. */
  timestamp: string | null;
};

/** When the campaign should send. `timestamp` is required and must be in the future when `method` is `schedule`, and must be omitted when `method` is `now`. */
export type CampaignSchedulingRequest = {
  method: "now" | "schedule";
  timestamp?: string;
};

/** A tree of audience conditions combined with `match`. */
export type AudienceFilter = {
  match: "all" | "any";
  conditions: (AudienceFilterCondition)[];
};

/** A tree of audience conditions combined with `match`. Setting this without also providing `audienceSegmentId` clears any existing `audienceSegmentId`. When both are provided, this filter is applied on top of the segment's filter. */
export type AudienceFilterInRequest = {
  match: "all" | "any";
  conditions: (AudienceFilterCondition)[];
};

export type AudienceFilterCondition = PropertyCondition | OptInCondition | ActivityCondition;

/** Matches contacts by a property value. */
export type PropertyCondition = {
  type: "property";
  /** The contact property name. */
  key: string;
  operator: "any" | "contains" | "notContains" | "equals" | "notEquals" | "greaterThan" | "lessThan" | "isTrue" | "isFalse" | "empty" | "notEmpty" | "dateEmpty" | "dateNotEmpty" | "after" | "before" | "between";
  /** The comparison value. Omitted for value-less operators (e.g. `isTrue`, `empty`). A `{ from, to }` object for `between`. */
  value?: string | number | { from: string; to: string };
};

/** Matches contacts by mailing-list opt-in status. */
export type OptInCondition = {
  type: "optIn";
  status: "accepted" | "pending" | "rejected" | null;
};

/** Matches contacts by their activity on a campaign or workflow. */
export type ActivityCondition = {
  type: "activity";
  action: "sent" | "opened" | "clicked";
  negate: boolean;
  target: "campaign" | "workflow" | "workflowEmail";
  /** The ID of the campaign, workflow, or workflow email. */
  id: string;
};

export type ListCampaignsResponse = {
  pagination: { totalResults?: number; returnedResults?: number; perPage?: number; totalPages?: number; nextCursor?: string | null; nextPage?: string | null };
  data: (CampaignResponse)[];
};

export type CreateCampaignRequest = {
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
};

export type CreateCampaignResponse = {
  /** The ID of the campaign. */
  id: string;
  /** The name of the campaign. */
  name: string;
  /** The status of the campaign. */
  status: string;
  /** ISO 8601 timestamp for when the campaign was created. */
  createdAt: string;
  /** ISO 8601 timestamp for when the campaign was last updated. */
  updatedAt: string;
  /** The ID of the empty email message created for this campaign. Use `POST /v1/email-messages/{emailMessageId}` to set its fields and LMX content. */
  emailMessageId: string | null;
  /** The `contentRevisionId` of the newly created email message. Pass this as `expectedRevisionId` on your first update. */
  emailMessageContentRevisionId: string | null;
  /** The ID of the campaign group this campaign belongs to, if set. */
  campaignGroupId: string | null;
  /** The ID of the mailing list this campaign sends to, if set. */
  mailingListId: string | null;
  /** The ID of the audience segment this campaign targets, if set. */
  audienceSegmentId: string | null;
  /** The filter rules that define the audience for this campaign, if set. */
  audienceFilter: AudienceFilter;
  /** When the campaign is scheduled to send. */
  scheduling: CampaignScheduling;
};

/** At least one field must be provided. */
export type UpdateCampaignRequest = {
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
};

export type CampaignResponse = {
  /** The ID of the campaign. */
  id: string;
  /** The name of the campaign. */
  name: string;
  /** The status of the campaign. */
  status: "Draft" | "Scheduled" | "Sending" | "Sent";
  /** ISO 8601 timestamp for when the campaign was created. */
  createdAt: string;
  /** ISO 8601 timestamp for when the campaign was last updated. */
  updatedAt: string;
  /** The associated email message ID. */
  emailMessageId: string | null;
  /** The ID of the campaign group this campaign belongs to.. */
  campaignGroupId: string | null;
  /** The ID of the mailing list this campaign sends to, if set. */
  mailingListId: string | null;
  /** The ID of the audience segment this campaign targets, if set. */
  audienceSegmentId: string | null;
  /** The filter rules that define the audience for this campaign, if set. */
  audienceFilter: AudienceFilter;
  scheduling: CampaignScheduling;
};

export type WorkflowSummary = {
  /** The ID of the workflow. */
  id: string;
  /** The name of the workflow. */
  name: string;
  /** ISO 8601 timestamp for when the workflow was created. */
  createdAt: string;
  /** ISO 8601 timestamp for when the workflow was last updated. */
  updatedAt: string;
};

export type ListWorkflowsResponse = {
  pagination: { totalResults?: number; returnedResults?: number; perPage?: number; totalPages?: number; nextCursor?: string | null; nextPage?: string | null };
  data: (WorkflowSummary)[];
};

/** The current workflow revision token. Pass the latest value as `expectedRevisionId` on the next workflow mutation. */
export type WorkflowRevisionId = string;

/** The current workflow revision token. Pass the latest value as `expectedRevisionId` on the next workflow mutation. Will be `null` for workflows without a revision token yet. */
export type NullableWorkflowRevisionId = string | null;

/** If `true`, the contacts will be able to enter this workflow every time the trigger is matched. If `false`, contacts will only ever enter this workflow once. Matches the "Trigger frequency" option in the UI. */
export type WorkflowReEligible = boolean;

/** The IDs of the nodes that are downstream of this node. */
export type WorkflowNextNodeIds = (string)[];

/** The workflow revision token returned by the latest workflow read or mutation. Older workflows may return `null` before their first revision-aware mutation; pass `null` back as `expectedRevisionId` in that case. If the token is stale, the API returns a `409 Conflict` error. */
export type WorkflowExpectedRevisionId = string | null;

/** `fail` returns queued-contact impact instead of mutating. `discard` confirms that matching queued contacts should be discarded. Defaults to `fail` when omitted. */
export type WorkflowQueuedContactPolicy = "fail" | "discard";

export type SimplifiedWorkflow = {
  /** The ID of the workflow. */
  id: string;
  workflowRevisionId: NullableWorkflowRevisionId;
  status: "Draft" | "Sending" | "Paused" | "PausedAndQueueing";
  /** The name of the workflow. */
  name?: string;
  /** The description of the workflow. */
  description?: string;
  /** The ID of the mailing list the workflow sends to. */
  mailingListId: string | null;
  /** The ID of the root node in the workflow graph. */
  rootNodeId: string;
  /** A map of node IDs to simplified node objects. Each node includes `typeName` and `nextNodeIds`, plus type-specific fields when present. To get the full node object, use the `GET /v1/workflows/{workflowId}/nodes/{nodeId}` endpoint. */
  nodes: { [key: string]: SimplifiedWorkflowNode | undefined };
};

export type CreateWorkflowRequest = {
  /** The name of the workflow. */
  name: string;
  /** The description of the workflow. */
  description?: string;
  /** The ID of a mailing list the workflow sends to. After creation, the mailing list can be changed with the `POST /v1/workflows/{workflowId}/mailing-list` endpoint. */
  mailingListId?: string | null;
};

/** At least one property must be provided. */
export type UpdateWorkflowPropertiesRequest = {
  expectedRevisionId: WorkflowExpectedRevisionId;
  /** The updated workflow name. */
  name?: string;
  /** The updated workflow description. */
  description?: string;
};

/** Detailed workflow node returned from create and update mutations. The exact fields depend on `typeName`. */
export type WorkflowMutationNode = SignupTriggerWorkflowMutationNode | EventTriggerWorkflowMutationNode | ContactPropertyTriggerWorkflowMutationNode | AddToListTriggerWorkflowMutationNode | BlankTriggerWorkflowMutationNode | AudienceFilterWorkflowMutationNode | TimerActionWorkflowMutationNode | SendEmailActionWorkflowMutationNode | ExitActionWorkflowMutationNode | BranchWorkflowMutationNode | ExperimentBranchWorkflowMutationNode | VariantWorkflowMutationNode;

export type WorkflowMutationNodeRevision = {
  workflowRevisionId: WorkflowRevisionId;
};

export type SignupTriggerWorkflowMutationNode = {
  id: string;
  typeName: "SignupTrigger";
  nextNodeIds: WorkflowNextNodeIds;
};

export type EventTriggerWorkflowMutationNode = {
  id: string;
  typeName: "EventTrigger";
  nextNodeIds: WorkflowNextNodeIds;
  /** The name of the event pattern that triggers this node. */
  eventName?: string;
  /** The properties of the event pattern, which can be used in emails. */
  eventProperties?: (WorkflowEventProperty)[];
  reEligible: WorkflowReEligible;
};

export type ContactPropertyTriggerWorkflowMutationNode = {
  id: string;
  typeName: "ContactPropertyTrigger";
  nextNodeIds: WorkflowNextNodeIds;
  contactPropertyQuery: WorkflowContactPropertyQuery | null;
  reEligible: WorkflowReEligible;
};

export type AddToListTriggerWorkflowMutationNode = {
  id: string;
  typeName: "AddToListTrigger";
  nextNodeIds: WorkflowNextNodeIds;
  /** The ID of the mailing list this trigger sends to, if set. */
  mailingListId: string | null;
  reEligible: WorkflowReEligible;
};

export type BlankTriggerWorkflowMutationNode = {
  id: string;
  typeName: "BlankTrigger";
  nextNodeIds: WorkflowNextNodeIds;
};

export type AudienceFilterWorkflowMutationNode = {
  id: string;
  typeName: "AudienceFilter";
  nextNodeIds: WorkflowNextNodeIds;
  audienceFilter?: AudienceFilter;
  /** The ID of the audience segment this trigger targets. */
  audienceSegmentId?: string;
  /** If `true`, the audience filter will apply to all downstream nodes. If `false`, the audience filter will only apply to the current node. Matches the "Filter scope" option in the UI. */
  appliesDownstream: boolean;
};

export type TimerActionWorkflowMutationNode = {
  id: string;
  typeName: "TimerAction";
  nextNodeIds: WorkflowNextNodeIds;
  amount: WorkflowTimerAmount;
  unit: WorkflowTimerUnit;
};

export type SendEmailActionWorkflowMutationNode = {
  id: string;
  typeName: "SendEmailAction";
  nextNodeIds: WorkflowNextNodeIds;
  /** The ID of the email message to send. To edit this email, use the `POST /v1/email-messages/{emailMessageId}` endpoint. */
  emailMessageId: string;
  subject: string;
};

export type ExitActionWorkflowMutationNode = {
  id: string;
  typeName: "ExitAction";
  nextNodeIds: WorkflowNextNodeIds;
};

export type BranchWorkflowMutationNode = {
  id: string;
  typeName: "BranchNode";
  nextNodeIds: WorkflowNextNodeIds;
};

export type ExperimentBranchWorkflowMutationNode = {
  id: string;
  typeName: "ExperimentBranchNode";
  nextNodeIds: WorkflowNextNodeIds;
  /** The percentage of contacts that will be sent to variant branches, between `0` and `100`. The remaining percentage will be sent to the control branch. `100` sends all contacts to variant branches. */
  samplingRate: number;
};

export type VariantWorkflowMutationNode = {
  id: string;
  typeName: "VariantNode";
  nextNodeIds: WorkflowNextNodeIds;
  /** Whether this is the control variant of an experiment. */
  isControl?: boolean;
};

/** Node-type-specific fields to update. The allowed fields depend on the existing node type. Trigger node updates may include `typeName` when changing one trigger node type to another trigger node type. */
export type UpdateWorkflowNodePayload = WorkflowSignupTriggerPayload | WorkflowEventTriggerPayload | WorkflowContactPropertyTriggerPayload | WorkflowAddToListTriggerPayload | WorkflowAudienceFilterPayload | WorkflowTimerActionPayload | WorkflowExperimentBranchPayload | WorkflowVariantPayload;

/** Changes an existing trigger node to a signup trigger. */
export type WorkflowSignupTriggerPayload = {
  typeName: "SignupTrigger";
};

/** Updates an event trigger, or changes an existing trigger node to an event trigger. Assign the event pattern with either `eventPatternId` or `eventName`, not both. Set either field to `null` to clear the event-pattern relationship. */
export type WorkflowEventTriggerPayload = {
  typeName?: "EventTrigger";
  /** The ID of the event pattern to trigger on. Use either `eventPatternId` or `eventName`, not both. Set to `null` to clear the event-pattern relationship. */
  eventPatternId?: string | null;
  /** The name of the event pattern to trigger on. Use this when you know the event name but not the internal event pattern ID. Use either `eventName` or `eventPatternId`, not both. Set to `null` to clear the event-pattern relationship. */
  eventName?: string | null;
  reEligible?: WorkflowReEligible;
};

/** Updates a contact-property trigger, or changes an existing trigger node to a contact-property trigger. */
export type WorkflowContactPropertyTriggerPayload = {
  typeName?: "ContactPropertyTrigger";
  contactPropertyQuery?: WorkflowContactPropertyQuery;
  reEligible?: WorkflowReEligible;
};

/** Updates an add-to-list trigger, or changes an existing trigger node to an add-to-list trigger. */
export type WorkflowAddToListTriggerPayload = {
  typeName?: "AddToListTrigger";
  reEligible?: WorkflowReEligible;
};

/** Configuration for the audience filter node. */
export type WorkflowAudienceFilterPayload = {
  /** The ID of an audience segment. Setting this without also providing `audienceFilter` clears any existing `audienceFilter`. If both are provided, the filter is applied on top of the segment's filter. */
  audienceSegmentId?: string | null;
  audienceFilter?: AudienceFilterInRequest;
  /** If `true`, the audience filter will apply to all downstream nodes. If `false`, the audience filter will only apply to the current node. Matches the "Filter scope" option in the UI. */
  appliesDownstream?: boolean;
};

/** Configuration for the timer action node. */
export type WorkflowTimerActionPayload = {
  amount?: WorkflowTimerAmount;
  unit?: WorkflowTimerUnit;
};

/** Configuration for the experiment branch node. */
export type WorkflowExperimentBranchPayload = {
  /** The percentage of contacts that will be sent to variant branches, between `0` and `100`. The remaining percentage will be sent to the control branch. `100` sends all contacts to variant branches. */
  samplingRate?: number;
};

/** Configuration for the variant node. */
export type WorkflowVariantPayload = {
  /** Use `true` to set this variant as the control of the experiment. This will set `false` on the existing control, if one exists. Experiments do not require a control variant. */
  isControl?: boolean;
};

/** Node types that can be created with the API. `*Trigger` nodes and `ExitAction` nodes cannot be created. */
export type CreateWorkflowNodeTypeName = "AudienceFilter" | "BranchNode" | "ExperimentBranchNode" | "TimerAction" | "SendEmailAction" | "VariantNode";

/** Insert a new node between two existing nodes, `fromNodeId` and `toNodeId`. */
export type CreateWorkflowNodeBetweenRequest = {
  expectedRevisionId: WorkflowExpectedRevisionId;
  insertMode: "between";
  nodeTypeName: CreateWorkflowNodeTypeName;
  /** The node to insert after. This node must currently point to `toNodeId`. */
  fromNodeId: string;
  /** The node to insert before. */
  toNodeId: string;
};

/** Insert a new node before `beforeNodeId`. */
export type CreateWorkflowNodeBeforeRequest = {
  expectedRevisionId: WorkflowExpectedRevisionId;
  insertMode: "before";
  nodeTypeName: CreateWorkflowNodeTypeName;
  /** The node to insert before. The target must have at least one incoming parent and cannot be a trigger node. */
  beforeNodeId: string;
};

/** Create a new workflow node with an explicit `insertMode`. To configure the node after creation, use the `POST /v1/workflows/{workflowId}/nodes/{nodeId}` endpoint. */
export type CreateWorkflowNodeRequest = CreateWorkflowNodeBetweenRequest | CreateWorkflowNodeBeforeRequest;

/** Detailed workflow node returned from a mutation, plus the latest workflow revision token. */
export type WorkflowMutationNodeWithRevision = SignupTriggerWorkflowMutationNodeWithRevision | EventTriggerWorkflowMutationNodeWithRevision | ContactPropertyTriggerWorkflowMutationNodeWithRevision | AddToListTriggerWorkflowMutationNodeWithRevision | BlankTriggerWorkflowMutationNodeWithRevision | AudienceFilterWorkflowMutationNodeWithRevision | TimerActionWorkflowMutationNodeWithRevision | SendEmailActionWorkflowMutationNodeWithRevision | ExitActionWorkflowMutationNodeWithRevision | BranchWorkflowMutationNodeWithRevision | ExperimentBranchWorkflowMutationNodeWithRevision | VariantWorkflowMutationNodeWithRevision;

export type SignupTriggerWorkflowMutationNodeWithRevision = SignupTriggerWorkflowMutationNode & WorkflowMutationNodeRevision;

export type EventTriggerWorkflowMutationNodeWithRevision = EventTriggerWorkflowMutationNode & WorkflowMutationNodeRevision;

export type ContactPropertyTriggerWorkflowMutationNodeWithRevision = ContactPropertyTriggerWorkflowMutationNode & WorkflowMutationNodeRevision;

export type AddToListTriggerWorkflowMutationNodeWithRevision = AddToListTriggerWorkflowMutationNode & WorkflowMutationNodeRevision;

export type BlankTriggerWorkflowMutationNodeWithRevision = BlankTriggerWorkflowMutationNode & WorkflowMutationNodeRevision;

export type AudienceFilterWorkflowMutationNodeWithRevision = AudienceFilterWorkflowMutationNode & WorkflowMutationNodeRevision;

export type TimerActionWorkflowMutationNodeWithRevision = TimerActionWorkflowMutationNode & WorkflowMutationNodeRevision;

export type SendEmailActionWorkflowMutationNodeWithRevision = SendEmailActionWorkflowMutationNode & WorkflowMutationNodeRevision;

export type ExitActionWorkflowMutationNodeWithRevision = ExitActionWorkflowMutationNode & WorkflowMutationNodeRevision;

export type BranchWorkflowMutationNodeWithRevision = BranchWorkflowMutationNode & WorkflowMutationNodeRevision;

export type ExperimentBranchWorkflowMutationNodeWithRevision = ExperimentBranchWorkflowMutationNode & WorkflowMutationNodeRevision;

export type VariantWorkflowMutationNodeWithRevision = VariantWorkflowMutationNode & WorkflowMutationNodeRevision;

export type CreatedWorkflowNode = WorkflowMutationNodeWithRevision & { createdChildNodes?: (WorkflowMutationNode)[] };

export type CreateWorkflowNodeResponse = {
  node: CreatedWorkflowNode;
  workflow: SimplifiedWorkflow;
};

export type AddWorkflowBranchRequest = {
  expectedRevisionId: WorkflowExpectedRevisionId;
};

export type AddWorkflowBranchResponse = {
  node: WorkflowMutationNodeWithRevision;
  workflow: SimplifiedWorkflow;
};

export type UpdateWorkflowNodeRequest = {
  expectedRevisionId: WorkflowExpectedRevisionId;
  payload: UpdateWorkflowNodePayload;
};

/** The updated workflow node. The exact fields depend on `typeName`. */
export type UpdateWorkflowNodeResponse = SignupTriggerWorkflowMutationNodeWithRevision | EventTriggerWorkflowMutationNodeWithRevision | ContactPropertyTriggerWorkflowMutationNodeWithRevision | AddToListTriggerWorkflowMutationNodeWithRevision | AudienceFilterWorkflowMutationNodeWithRevision | TimerActionWorkflowMutationNodeWithRevision | ExperimentBranchWorkflowMutationNodeWithRevision | VariantWorkflowMutationNodeWithRevision;

export type DeleteWorkflowNodeRequest = {
  expectedRevisionId: WorkflowExpectedRevisionId;
  /** If `true`, the request will be validated but the workflow will not be modified. */
  dryRun?: boolean;
  queuedContactPolicy?: WorkflowQueuedContactPolicy;
};

export type WorkflowQueuedContactDeletePreview = {
  status: "dryRun" | "queuedContactsFound";
  /** The IDs of the nodes that would be deleted. */
  nodeIds: (string)[];
  /** The number of queued contacts that would be removed from the workflow due to the node deletion. */
  queuedContactCount: number;
  /** Whether the queued contact limit would be reached if the nodes were deleted. */
  queuedContactLimitReached: boolean;
};

export type WorkflowDeletedResponse = {
  status: "deleted";
  nodeIds: (string)[];
  workflowRevisionId: WorkflowRevisionId;
  /** The number of queued contacts that were removed from the workflow due to the node deletion. */
  queuedContactCount: number;
  /** Whether the queued contact limit was reached due to the node deletion. */
  queuedContactLimitReached: boolean;
};

export type DeleteWorkflowNodeResponse = WorkflowQueuedContactDeletePreview | WorkflowDeletedResponse;

export type ChangeWorkflowMailingListRequest = {
  expectedRevisionId: WorkflowExpectedRevisionId;
  /** The mailing list to use for the workflow. When assigning a mailing list, queued contacts excluded by the new list can return `queuedContactsFound`; retry with `queuedContactPolicy: "discard"` to apply the change and discard those contacts. Use `null` to clear the workflow mailing list; clearing does not discard queued contacts. */
  mailingListId: string | null;
  /** If `true`, the request will be validated but the workflow will not be modified. */
  dryRun?: boolean;
  queuedContactPolicy?: WorkflowQueuedContactPolicy;
};

export type WorkflowMailingListPreview = {
  status: "dryRun" | "queuedContactsFound";
  mailingListId: string | null;
  /** The number of queued contacts that would be removed from the workflow due to the mailing list changing. */
  queuedContactCount: number;
  /** Whether the queued contact limit would be reached if the mailing list was changed. */
  queuedContactLimitReached: boolean;
};

export type WorkflowMailingListUpdatedResponse = {
  status: "updated";
  mailingListId: string | null;
  workflowRevisionId: WorkflowRevisionId;
  /** The number of queued contacts that were removed from the workflow due to the mailing list changing. */
  queuedContactCount: number;
  /** Whether the queued contact limit was reached due to the mailing list changing. */
  queuedContactLimitReached: boolean;
};

export type ChangeWorkflowMailingListResponse = WorkflowMailingListPreview | WorkflowMailingListUpdatedResponse;

export type EventPatternSummary = {
  /** The ID of the event pattern. */
  id: string;
  /** The name of the event pattern. Use this when sending events with the API. */
  eventName: string;
  /** The platform that sent this event pattern, if the event pattern is from an incoming webhook. Will be `null` for custom events. */
  incomingWebhookPlatform: "clerk" | "polar" | "stripe" | "supabase" | "null";
};

export type ListEventPatternsResponse = {
  pagination: { totalResults?: number; returnedResults?: number; perPage?: number; totalPages?: number; nextCursor?: string | null; nextPage?: string | null };
  data: (EventPatternSummary)[];
};

export type EventPattern = {
  id: string;
  /** The name of the event pattern. Use this when sending events with the API. */
  eventName: string;
  /** The properties of the event pattern, which can be used in emails. */
  eventProperties: (WorkflowEventProperty)[];
  /** The platform that sent this event pattern, if the event pattern is from an incoming webhook. Will be `null` for custom events. */
  incomingWebhookPlatform: "clerk" | "polar" | "stripe" | "supabase" | "null";
};

export type SimplifiedWorkflowNode = SimplifiedSignupTriggerWorkflowNode | SimplifiedEventTriggerWorkflowNode | SimplifiedContactPropertyTriggerWorkflowNode | SimplifiedAddToListTriggerWorkflowNode | SimplifiedBlankTriggerWorkflowNode | SimplifiedAudienceFilterWorkflowNode | SimplifiedTimerActionWorkflowNode | SimplifiedSendEmailActionWorkflowNode | SimplifiedExitActionWorkflowNode | SimplifiedBranchWorkflowNode | SimplifiedExperimentBranchWorkflowNode | SimplifiedVariantWorkflowNode;

export type SimplifiedSignupTriggerWorkflowNode = {
  typeName: "SignupTrigger";
  nextNodeIds: WorkflowNextNodeIds;
};

export type SimplifiedEventTriggerWorkflowNode = {
  typeName: "EventTrigger";
  nextNodeIds: WorkflowNextNodeIds;
  /** The name of the event that triggers the workflow. */
  eventName: string | null;
  reEligible: WorkflowReEligible;
};

export type SimplifiedContactPropertyTriggerWorkflowNode = {
  typeName: "ContactPropertyTrigger";
  nextNodeIds: WorkflowNextNodeIds;
  contactPropertyQuery: WorkflowContactPropertyQuery | null;
  reEligible: WorkflowReEligible;
};

export type SimplifiedAddToListTriggerWorkflowNode = {
  typeName: "AddToListTrigger";
  nextNodeIds: WorkflowNextNodeIds;
  /** The ID of the mailing list that triggers the workflow. */
  mailingListId: string | null;
  reEligible: WorkflowReEligible;
};

export type SimplifiedBlankTriggerWorkflowNode = {
  typeName: "BlankTrigger";
  nextNodeIds: WorkflowNextNodeIds;
};

export type SimplifiedAudienceFilterWorkflowNode = {
  typeName: "AudienceFilter";
  nextNodeIds: WorkflowNextNodeIds;
};

export type SimplifiedTimerActionWorkflowNode = {
  typeName: "TimerAction";
  nextNodeIds: WorkflowNextNodeIds;
  amount: WorkflowTimerAmount;
  unit: WorkflowTimerUnit;
};

export type SimplifiedSendEmailActionWorkflowNode = {
  typeName: "SendEmailAction";
  nextNodeIds: WorkflowNextNodeIds;
  /** The ID of the email message to send. To edit this email, use the `POST /v1/email-messages/{emailMessageId}` endpoint. */
  emailMessageId: string | null;
  /** The subject of the email message (reference only). */
  subject: string;
};

export type SimplifiedExitActionWorkflowNode = {
  typeName: "ExitAction";
  nextNodeIds: WorkflowNextNodeIds;
};

export type SimplifiedBranchWorkflowNode = {
  typeName: "BranchNode";
  nextNodeIds: WorkflowNextNodeIds;
};

export type SimplifiedExperimentBranchWorkflowNode = {
  typeName: "ExperimentBranchNode";
  nextNodeIds: WorkflowNextNodeIds;
  /** The percentage of contacts that will be sent to variant branches, between `0` and `100`. The remaining percentage will be sent to the control branch. */
  samplingRate: number;
};

export type SimplifiedVariantWorkflowNode = {
  typeName: "VariantNode";
  nextNodeIds: WorkflowNextNodeIds;
  /** Whether this is the control variant of an experiment. */
  isControl: boolean;
};

export type WorkflowNode = SignupTriggerWorkflowNode | EventTriggerWorkflowNode | ContactPropertyTriggerWorkflowNode | AddToListTriggerWorkflowNode | BlankTriggerWorkflowNode | AudienceFilterWorkflowNode | TimerActionWorkflowNode | SendEmailActionWorkflowNode | ExitActionWorkflowNode | BranchWorkflowNode | ExperimentBranchWorkflowNode | VariantWorkflowNode;

/** Detailed workflow node returned from read operations. The exact fields depend on `typeName`. */
export type WorkflowNodeWithRevision = WorkflowNode & { workflowRevisionId: NullableWorkflowRevisionId };

export type SignupTriggerWorkflowNode = {
  id: string;
  workflowId: string;
  typeName: "SignupTrigger";
  nextNodeIds: WorkflowNextNodeIds;
};

export type EventTriggerWorkflowNode = {
  id: string;
  workflowId: string;
  typeName: "EventTrigger";
  nextNodeIds: WorkflowNextNodeIds;
  /** The name of the event pattern that triggers this node. */
  eventName?: string;
  /** The properties of the event pattern, which can be used in emails. */
  eventProperties?: (WorkflowEventProperty)[];
  reEligible: WorkflowReEligible;
};

export type ContactPropertyTriggerWorkflowNode = {
  id: string;
  workflowId: string;
  typeName: "ContactPropertyTrigger";
  nextNodeIds: WorkflowNextNodeIds;
  contactPropertyQuery: WorkflowContactPropertyQuery | null;
  reEligible: WorkflowReEligible;
};

export type AddToListTriggerWorkflowNode = {
  id: string;
  workflowId: string;
  typeName: "AddToListTrigger";
  nextNodeIds: WorkflowNextNodeIds;
  mailingListId: string | null;
  reEligible: WorkflowReEligible;
};

export type BlankTriggerWorkflowNode = {
  id: string;
  workflowId: string;
  typeName: "BlankTrigger";
  nextNodeIds: WorkflowNextNodeIds;
};

export type AudienceFilterWorkflowNode = {
  id: string;
  workflowId: string;
  typeName: "AudienceFilter";
  nextNodeIds: WorkflowNextNodeIds;
  audienceFilter?: AudienceFilter;
  audienceSegmentId?: string;
  /** If `true`, the audience filter will apply to all downstream nodes. If `false`, the audience filter will only apply to the current node. Matches the "Filter scope" option in the UI. */
  appliesDownstream: boolean;
};

export type TimerActionWorkflowNode = {
  id: string;
  workflowId: string;
  typeName: "TimerAction";
  nextNodeIds: WorkflowNextNodeIds;
  amount: WorkflowTimerAmount;
  unit: WorkflowTimerUnit;
};

export type SendEmailActionWorkflowNode = {
  id: string;
  workflowId: string;
  typeName: "SendEmailAction";
  nextNodeIds: WorkflowNextNodeIds;
  /** The ID of the email message to send. To edit this email, use the `POST /v1/email-messages/{emailMessageId}` endpoint. */
  emailMessageId: string;
  subject: string;
};

export type ExitActionWorkflowNode = {
  id: string;
  workflowId: string;
  typeName: "ExitAction";
  nextNodeIds: WorkflowNextNodeIds;
};

export type BranchWorkflowNode = {
  id: string;
  workflowId: string;
  typeName: "BranchNode";
  nextNodeIds: WorkflowNextNodeIds;
};

export type ExperimentBranchWorkflowNode = {
  id: string;
  workflowId: string;
  typeName: "ExperimentBranchNode";
  nextNodeIds: WorkflowNextNodeIds;
  /** The percentage of contacts that will be sent to variant branches, between `0` and `100`. The remaining percentage will be sent to the control branch. `100` sends all contacts to variant branches. */
  samplingRate: number;
};

export type VariantWorkflowNode = {
  id: string;
  workflowId: string;
  typeName: "VariantNode";
  nextNodeIds: WorkflowNextNodeIds;
  /** Whether this is the control variant of an experiment. */
  isControl?: boolean;
};

export type WorkflowEventProperty = {
  name: string;
  type: "string" | "number" | "boolean" | "date";
};

/** Define the contact property change that triggers the workflow. In update requests, `key` must resolve to an existing contact property that is available for Contact Updated triggers. Hidden or unsupported fields, such as `createdAt`, `notes`, and computed contact properties, are rejected. */
export type WorkflowContactPropertyQuery = {
  /** The camel-cased `key` of the contact property to query. The property must exist for the team and must be available for Contact Updated triggers. */
  key: string;
  /** Comparison for the new contact property value after the update. */
  is: WorkflowContactPropertyComparison;
  /** Comparison for the previous contact property value before the update. */
  was: WorkflowContactPropertyComparison;
};

/** For Contact Updated triggers, the API validates `operator` against the selected contact property's type and the side of the comparison. The `was` comparison can use any operator supported by the selected property type. The `is` comparison uses the same operators, except number and boolean properties cannot use `empty`. String properties support `any`, `equal`, `not_equal`, `contains`, `not_contains`, `empty`, and `not_empty`. Number properties support `any`, `greater_than`, `less_than`, `numeric_equal`, `numeric_not_equal`, `empty`, and `not_empty`. Boolean properties support `any`, `true`, `false`, `empty`, and `not_empty`. Date properties support `any`, `empty`, `not_empty`, `after`, `before`, and `between`. */
export type WorkflowContactPropertyComparison = {
  value: string | number | boolean;
  /** The comparison operator. It must be valid for the selected contact property's type and for the `is` or `was` side of the comparison. Number and boolean properties allow `empty` on `was`, but not on `is`. */
  operator: "any" | "contains" | "not_contains" | "empty" | "not_empty" | "equal" | "not_equal" | "greater_than" | "less_than" | "true" | "false" | "numeric_equal" | "numeric_not_equal" | "after" | "before" | "between";
};

/** The amount of time to wait before triggering the next node. Set to `0` to move to the next node immediately. */
export type WorkflowTimerAmount = number;

/** The unit of time for the timer action node. m = minutes, h = hours, d = days. */
export type WorkflowTimerUnit = "m" | "h" | "d";

export type GroupResponse = {
  /** The ID of the group. */
  id: string;
  /** The name of the group. */
  name: string;
  /** The description of the group. */
  description: string;
  /** ISO 8601 timestamp for when the group was created. */
  createdAt: string;
  /** ISO 8601 timestamp for when the group was last updated. */
  updatedAt: string;
};

export type ListGroupsResponse = {
  pagination: { totalResults?: number; returnedResults?: number; perPage?: number; totalPages?: number; nextCursor?: string | null; nextPage?: string | null };
  data: (GroupResponse)[];
};

export type CreateGroupRequest = {
  /** The group name. Cannot be the reserved name "Unsorted". */
  name: string;
  /** An optional description for the group. */
  description?: string;
};

/** At least one field must be provided. */
export type UpdateGroupRequest = {
  /** The group name. Cannot be the reserved name "Unsorted". */
  name?: string;
  /** A description for the group. */
  description?: string;
};

export type UpdateEmailMessageRequest = {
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
};

export type EmailMessageResponse = {
  /** The ID of the email message. */
  id: string;
  /** The campaign this email message belongs to. Present only when the message belongs to a campaign (mutually exclusive with `transactionalId`). */
  campaignId?: string;
  /** The transactional email this email message belongs to. Present only when the message belongs to a transactional email (mutually exclusive with `campaignId`). */
  transactionalId?: string;
  /** The email subject. */
  subject: string;
  /** The email preview text. */
  previewText: string;
  /** The email sender name. */
  fromName: string;
  /** The email sender email address. */
  fromEmail: string;
  /** The email reply-to address. */
  replyToEmail: string;
  /** The email CC address. Only present when set. */
  ccEmail?: string;
  /** The email BCC address. Only present when set. */
  bccEmail?: string;
  /** Only present when set. */
  languageCode?: string;
  /** The rendering format of the email. */
  emailFormat: "styled" | "plain";
  /** The email body serialized as LMX. */
  lmx: string;
  /** The current content revision. Pass this as `expectedRevisionId` on your next update. */
  contentRevisionId: string | null;
  updatedAt: string;
  /** Fallback values for contact properties. Only present when set. */
  contactPropertiesFallbacks?: { [key: string]: string | undefined };
  /** Fallback values for event properties. Only present when set. */
  eventPropertiesFallbacks?: { [key: string]: string | undefined };
  /** Fallback values for data variables. Only present when set. */
  dataVariablesFallbacks?: { [key: string]: string | undefined };
  /** Non-fatal issues raised while compiling the submitted LMX. Only present on update responses when warnings were produced. */
  warnings?: ({ rule: string; severity: "warning"; message: string; path?: string })[];
};

export type EmailMessagePreviewRequest = {
  /** One or more addresses to send the preview to. */
  emails: (string)[];
  /** Contact property values to render. Accepted for campaign and workflow previews. */
  contactProperties?: { [key: string]: string | undefined };
  /** Event property values to render. Accepted for workflow previews only. */
  eventProperties?: { [key: string]: string | undefined };
  /** Transactional data variables to render. Accepted for transactional previews only. */
  dataVariables?: { [key: string]: unknown };
};

export type EmailMessagePreviewResponse = {
  /** The ID of the email message the preview was sent for. */
  id: string;
};

export type EmailMessageGuardianResponse = {
  /** Validation errors. These must be resolved before the email can be published. */
  errors: (GuardianRule)[];
  /** Validation warnings. These are advisory and do not block publishing. */
  warnings: (GuardianRule)[];
};

export type GuardianRule = {
  /** The identifier of the Guardian rule that fired. */
  rule: "unsupportedContactProperties" | "missingFallbackContactProperties" | "unsupportedEventProperties" | "missingFallbackEventProperties" | "unsupportedDataVariables" | "invalidCustomDataVariables" | "missingRequiredDataVariables" | "missingButtonHrefs" | "invalidButtonHrefs" | "shortenedYouTubeButtonHrefs" | "missingLinkHrefs" | "invalidLinkHrefs" | "shortenedYouTubeLinkHrefs" | "shortenedYouTubeImageHrefs" | "emailWithoutMailtoButtonHrefs" | "emailWithoutMailtoLinkHrefs" | "emailWithoutMailtoImageHrefs" | "bareArrayNodes" | "missingSocialIconHrefs";
  /** A short summary of the rule. */
  title: string;
  /** A longer explanation of why the issue matters. */
  description: string;
  /** The specific elements that triggered the rule. */
  items: ({ label: string; codeName?: string })[];
};

export type CreateUploadRequest = {
  /** The MIME type of the file to upload. Supported types are `image/jpeg`, `image/png`, `image/gif` and `image/webp`. */
  contentType: string;
  /** The size of the file in bytes. Must be a positive integer no greater than 4,000,000 bytes. */
  contentLength: number;
};

export type CreateUploadResponse = {
  /** The ID of the created asset. Pass this as `emailAssetId` to `POST /v1/uploads/{emailAssetId}/complete` once the file has been uploaded. */
  emailAssetId: string;
  /** The pre-signed URL to upload the file to with an HTTP `PUT` request. Send the same `Content-Type` and `Content-Length` used in the create request. */
  presignedUrl: string;
};

export type CompleteUploadResponse = {
  /** The ID of the created asset. */
  emailAssetId: string;
  /** The public URL of the uploaded asset. */
  finalUrl: string;
};
