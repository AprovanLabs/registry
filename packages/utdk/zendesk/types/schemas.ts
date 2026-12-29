export type ActionObject = {
  /** The name of a ticket field to modify */
  field?: string;
  /** The new value of the field. Type depends on the action: - Most field-setting actions: string - Checkbox fields: boolean - id-valued fields: integer or numeric string - Notification actions (`notification_user`, `notification_group`, `notification_target`): array of strings  */
  value?: string | number | boolean | (string)[];
};

export type AttachmentBaseObject = {
  /** The content type of the image. Example value: "image/png" */
  content_type?: string;
  /** A full URL where the attachment image file can be downloaded. The file may be hosted externally so take care not to inadvertently send Zendesk authentication credentials. See [Working with url properties](/documentation/api-basics/best-practices/working-with-url-properties/) */
  content_url?: string;
  /** If true, the attachment has been deleted */
  deleted?: boolean;
  /** The name of the image file */
  file_name?: string;
  /** The height of the image file in pixels. If height is unknown, returns null */
  height?: number | null;
  /** Automatically assigned when created */
  id?: number;
  /** If true, the attachment is excluded from the attachment list and the attachment's URL can be referenced within the comment of a ticket. Default is false  */
  inline?: boolean;
  /** If true, you can download an attachment flagged as malware. If false, you can't download such an attachment. */
  malware_access_override?: boolean;
  /** The result of the malware scan. There is a delay between the time the attachment is uploaded and when the malware scan is completed. Usually the scan is done within a few seconds, but high load conditions can delay the scan results. Possible values: "malware_found", "malware_not_found", "failed_to_scan", "not_scanned" */
  malware_scan_result?: string;
  /** The URL the attachment image file has been mapped to */
  mapped_content_url?: string;
  /** The size of the image file in bytes */
  size?: number;
  /** A URL to access the attachment details */
  url?: string;
  /** The width of the image file in pixels. If width is unknown, returns null */
  width?: number | null;
};

/** A file represented as an [Attachment](/api-reference/ticketing/tickets/ticket-attachments/) object */
export type AttachmentObject = AttachmentBaseObject & AttachmentThumbnails;

export type AttachmentThumbnails = {
  /** An array of attachment objects. Note that photo thumbnails do not have thumbnails */
  thumbnails?: (AttachmentBaseObject)[];
};

export type AuditObject = {
  author_id?: number;
  created_at?: string;
  events?: ({ body?: string; field_name?: string; id?: number; type?: string; value?: string | number })[];
  id?: number;
  metadata?: { [key: string]: unknown };
  ticket_id?: number;
  via?: ViaObject;
};

/** A collaborator can be specified as a user ID (integer or string), an email address string, or an object with name and email properties. */
export type CollaboratorObject = number | string | { email: string; name?: string; [key: string]: unknown };

export type CountOrganizationObject = {
  refreshed_at?: string;
  value?: number;
};

export type CountOrganizationResponse = {
  count?: CountOrganizationObject;
};

export type CountResponse = {
  count?: { refreshed_at?: string | null; value?: number };
};

export type CreateGroupRequest = {
  group: { description?: string; is_public?: boolean; name: string };
};

export type CreateOrganizationRequest = {
  organization: OrganizationCreateInput;
};

export type CreateResourceResult = {
  /** the id of the new resource */
  id: number;
  /** the index number of the resul */
  index: number;
};

export type CurrentUserResponse = {
  user?: UserObject & { authenticity_token?: string };
};

export type CursorPaginationMeta = {
  links?: { next: string | null; prev: string | null };
  meta?: { after_cursor: string | null; before_cursor: string | null; has_more: boolean };
};

export type CustomFieldOptionObject = {
  /** Whether selecting this option allows solving the ticket when the field is required to solve */
  allow_solving?: boolean;
  /** If true, this option is set as the default selection */
  default?: boolean;
  /** Automatically assigned upon creation */
  id?: number;
  /** Name of the dropdown option */
  name: string;
  /** Position of the dropdown option */
  position?: number;
  /** Raw name of the dropdown option */
  raw_name?: string;
  /** URL of the dropdown option */
  url?: string;
  /** Value of the dropdown option */
  value: string;
};

export type EmailCcObject = FollowerObject & { action?: "put" | "delete"; user_email?: string; user_name?: string };

export type FailedResult = {
  /** The action the job attempted (`"action": "update"`) */
  action: string;
  /** The details of the error */
  details: string;
  /** The error message */
  error: string;
  /** The id of the resource the job attempted to update */
  id: number;
  /** Whether the action was successful or not (`"success": true`) */
  success: boolean;
};

export type FollowerObject = {
  action?: "put" | "delete";
  user_email?: string;
  user_id?: number | string;
  user_name?: string | null;
};

export type GroupObject = {
  /** The time the group was created */
  created_at?: string;
  /** If the group is the default one for the account */
  default?: boolean;
  /** Deleted groups get marked as such */
  deleted?: boolean;
  /** The description of the group */
  description?: string;
  /** Automatically assigned when creating groups */
  id?: number;
  /** If true, the group is public. If false, the group is private. You can't change a private group to a public group  */
  is_public?: boolean;
  /** The name of the group */
  name: string;
  /** The time of the last update of the group */
  updated_at?: string;
  /** The API url of the group */
  url?: string;
};

export type GroupResponse = {
  group?: GroupObject;
};

export type GroupsCountObject = {
  count?: { refreshed_at?: string; value?: number };
};

export type GroupsResponse = {
  groups?: (GroupObject)[];
};

export type JobStatusObject = {
  /** Automatically assigned when the job is queued */
  id?: string;
  /** The type of the job */
  job_type?: string;
  /** Message from the job worker, if any */
  message?: string | null;
  /** Number of tasks that have already been completed */
  progress?: number | null;
  /** Result data from processed tasks. See [Results](#results) below */
  results?: (JobStatusResultObject)[] | null | { success: boolean };
  /** The current status. One of the following: "queued", "working", "failed", "completed" */
  status?: string;
  /** The total number of tasks this job is batching through */
  total?: number | null;
  /** The URL to poll for status updates */
  url?: string;
};

export type JobStatusResponse = {
  job_status?: JobStatusObject;
};

export type JobStatusResultObject = CreateResourceResult | UpdateResourceResult | FailedResult;

export type MacroApplyTicketResponse = {
  result?: { ticket?: { assignee_id?: number; comment?: { body?: string; public?: boolean; scoped_body?: ((string)[])[] }; fields?: ({ id: number; value?: string | null | number | boolean | (string)[] })[]; group_id?: number; id?: number; url?: string } };
};

export type MacroCommonObject = {
  /** Each action describes what the macro will do. See [Actions reference](/documentation/ticketing/reference-guides/actions-reference) */
  actions: (ActionObject)[];
  /** Useful for determining if the macro should be displayed */
  active?: boolean;
  /** The time the macro was created */
  created_at?: string;
  /** If true, the macro is a default macro */
  default?: boolean;
  /** The description of the macro */
  description?: string | null;
  /** The id automatically assigned when a macro is created */
  id?: number;
  /** The position of the macro */
  position?: number;
  /** The raw format of the title of the macro */
  raw_title?: string;
  /** Access to this macro. A null value allows unrestricted access for all users in the account */
  restriction?: { [key: string]: unknown } | null;
  /** The title of the macro */
  title: string;
  /** The time of the last update of the macro */
  updated_at?: string;
  /** A URL to access the macro's details */
  url?: string;
};

export type MacroInput = {
  /** Each action describes what the macro will do */
  actions: (ActionObject)[];
  /** Useful for determining if the macro should be displayed */
  active?: boolean;
  /** The ids of attachments to add to the macro's comment action. You must upload the attachments first. See [Creating Attachments](/api-reference/ticketing/tickets/attachments/) */
  attachments?: (number)[];
  /** The description of the macro */
  description?: string | null;
  /** The position of the macro. If not specified, the macro is appended to the end of the list */
  position?: number;
  /** Who may access this macro. Will be null when everyone in the account can access it */
  restriction?: { id?: number | string; ids?: (number | string)[]; type?: string; [key: string]: unknown } | null;
  /** The title of the macro */
  title: string;
};

export type MacroObject = MacroCommonObject & { app_installation?: string | null; attachments?: (number)[]; categories?: string | null; permissions?: { can_edit?: boolean } | null; usage_1h?: number; usage_7d?: number; usage_24h?: number; usage_30d?: number; valid?: boolean };

export type MacroResponse = {
  macro?: MacroObject;
};

export type MacrosResponse = { macros?: (MacroObject)[] } & OffsetPaginationObject & { links?: { next?: string | null; prev?: string | null }; meta?: { after_cursor?: string | null; before_cursor?: string | null; has_more?: boolean } };

export type OffsetPaginationObject = {
  /** the total record count */
  count?: number;
  /** the URL of the next page */
  next_page?: string | null;
  /** the URL of the previous page */
  previous_page?: string | null;
};

/** Organization attributes to create. Modeled on the parameters the create endpoints accept; response-only attributes such as `url`, `created_at`, `updated_at`, and `children_count` are not part of the request body. Every property other than `name` is optional. */
export type OrganizationCreateInput = {
  /** Any details about the organization, such as the address. `null` is accepted and leaves the stored value empty. */
  details?: string | null;
  /** Domain names and email addresses to associate with this organization. Accepts either an array of values or a single string of values separated by commas, semicolons or spaces. */
  domain_names?: (string)[] | string;
  /** A unique external id to associate the organization to an external record. The id is case-insensitive — "company1" and "Company1" are considered the same. A value already used by another organization fails with 422. */
  external_id?: string | null | number;
  /** New tickets from users in this organization are automatically put in this group. `null` unassigns the group. */
  group_id?: number | null;
  /** A unique name for the organization. Cannot contain the `|` character and must be unique within the account; a duplicate fails with 422. Cannot be cleared — an empty string or `null` fails the presence validation with 422. */
  name: string;
  /** Any notes you have about the organization. `null` is accepted and leaves the stored value empty. */
  notes?: string | null;
  /** Custom organization field values, keyed by field key. See [Custom organization fields](/api-reference/ticketing/organizations/organizations/#custom-organization-fields). Only keys matching an existing organization field take effect; unknown keys are silently ignored. Requires the `user_and_organization_fields` account feature; without it the whole map is silently ignored. */
  organization_fields?: { [key: string]: unknown } | null;
  /** End users in this organization are able to comment on each other's tickets. Only takes effect when `shared_tickets` is `true`. */
  shared_comments?: boolean;
  /** End users in this organization are able to see each other's tickets. Deprecated in favor of `ticket_restriction`, which takes precedence when both are sent in the same request. */
  shared_tickets?: boolean;
  /** The tags of the organization. Accepts either an array of tags or a single string of space-separated tags. Requires the `user_and_organization_tags` account feature; without it the value is accepted and silently ignored. */
  tags?: (string)[] | string;
  /** Which tickets end users in this organization can see. `restricted` hides each end user's tickets from the other end users in the organization; `organization` lets them see each other's tickets; `organization_and_descendants` extends that to end users in descendant organizations and requires the organization hierarchy to be enabled on the account, otherwise it is rejected with 422. `null` is accepted and leaves the restriction derived from `shared_tickets`. Takes precedence over `shared_tickets`. */
  ticket_restriction?: "restricted" | "organization" | "organization_and_descendants" | null;
};

export type OrganizationObject = {
  /** Number of direct children when organization hierarchy is enabled, 0 otherwise */
  children_count?: number;
  /** The time the organization was created */
  created_at?: string;
  /** Any details obout the organization, such as the address */
  details?: string | null;
  /** An array of domain names associated with this organization */
  domain_names?: (string)[];
  /** A unique external id to associate organizations to an external record. The id is case-insensitive. For example, "company1" and "Company1" are considered the same */
  external_id?: string | null;
  /** New tickets from users in this organization are automatically put in this group */
  group_id?: number | null;
  /** Automatically assigned when the organization is created */
  id?: number;
  /** A unique name for the organization */
  name: string;
  /** Any notes you have about the organization */
  notes?: string | null;
  /** Custom fields for this organization. See [Custom organization fields](/api-reference/ticketing/organizations/organizations/#custom-organization-fields) */
  organization_fields?: { [key: string]: string | number | boolean | (string)[] | null | undefined } | null;
  /** End users in this organization are able to comment on each other's tickets */
  shared_comments?: boolean;
  /** End users in this organization are able to see each other's tickets. This property will be deprecated in the future. Use `ticket_restriction` instead. */
  shared_tickets?: boolean;
  /** The tags of the organization */
  tags?: (string)[];
  /** Which tickets end users in this organization can see. Possible values are "restricted" or "organization". Takes precedence over the `shared_tickets` property. */
  ticket_restriction?: "restricted" | "organization";
  /** The time of the last update of the organization */
  updated_at?: string;
  /** The API url of this organization */
  url?: string;
};

export type OrganizationResponse = {
  organization?: OrganizationObject;
};

/** Organization attributes to update. Every property is optional and omitting one leaves the stored value unchanged, but see the per-property notes: several properties replace the stored value wholesale rather than merging into it. An empty object is accepted and changes nothing. */
export type OrganizationUpdateInput = {
  /** Any details about the organization, such as the address. `null` clears the stored value. */
  details?: string | null;
  /** Domain names and email addresses to associate with this organization. Accepts either an array of values or a single string of values separated by commas, semicolons or spaces. **Destructive:** the supplied list replaces the stored list wholesale, so every omitted domain and email is deleted; `null`, an empty array and an empty string all clear them all. Omit the property entirely to leave the stored list untouched. */
  domain_names?: (string)[] | null | string;
  /** A unique external id to associate the organization to an external record. The id is case-insensitive, so "company1" and "Company1" are considered the same. `null` or an empty string clears it; a value already used by another organization returns 422. */
  external_id?: string | null | number;
  /** New tickets from users in this organization are automatically put in this group. `null` unassigns the group. */
  group_id?: number | null;
  /** A unique name for the organization. Cannot contain the `|` character and must be unique within the account; a duplicate returns 422. Cannot be cleared — an empty string or `null` fails the presence validation with 422. */
  name?: string;
  /** Any notes you have about the organization. `null` clears the stored value for a caller with `edit` permission; for an agent restricted to `edit_notes`, `null` is ignored and the stored notes are left untouched — only a non-empty value (including an empty string) is assigned. This is the only attribute an agent restricted to `edit_notes` can change; for such an agent every other attribute here is silently ignored and the request still returns 200. `organization_fields` is the exception — it is applied for a restricted agent too, unless the account has `up_restrict_organization_field_updates` enabled. */
  notes?: string | null;
  /** Custom organization field values, keyed by field key. See [Custom organization fields](/api-reference/ticketing/organizations/organizations/#custom-organization-fields). Only keys matching an existing organization field take effect; unknown keys are silently ignored. Supplied keys are merged into the stored values, so omitted keys keep their value, and a `null` or blank value for a key deletes that field's stored value. `null` for the whole map is accepted and changes nothing. Requires the `user_and_organization_fields` account feature; without it the whole map is silently ignored, as it also is for agents without `edit` permission on organizations when the account has `up_restrict_organization_field_updates` enabled. */
  organization_fields?: { [key: string]: unknown } | null;
  /** End users in this organization are able to comment on each other's tickets. An explicit `null` is rejected with 400. Only takes effect when `shared_tickets` is `true` — the model resets it to `false` whenever the organization is not sharing tickets. */
  shared_comments?: boolean;
  /** End users in this organization are able to see each other's tickets. An explicit `null` is rejected with 400. Setting this to `false` also forces `shared_comments` to `false`. Deprecated in favor of `ticket_restriction`, which takes precedence when both are sent in the same request: `shared_tickets` is then silently dropped from the request and, when the two contradict, the response carries a top-level `warnings` array saying so (this precedence behavior requires the `enable_sync_ticket_restriction` account feature). Sent on its own, it still applies: when the `enable_sync_ticket_restriction` account feature is enabled, the stored `ticket_restriction` is synchronized to `organization` for `true` or `restricted` for `false`; with the feature disabled a non-null stored `ticket_restriction` is left unchanged (a stored `null` always reads as derived from `shared_tickets`). */
  shared_tickets?: boolean;
  /** The tags of the organization. Accepts either an array of tags or a single string of space-separated tags. Requires the `user_and_organization_tags` account feature; without it the value is accepted and silently ignored. **Destructive:** the supplied list replaces the stored list wholesale, so every omitted tag is deleted; `null`, an empty array and an empty string all remove every tag. Omit the property entirely to leave the stored tags untouched. */
  tags?: (string)[] | null | string;
  /** Which tickets end users in this organization can see. `restricted` hides each end user's tickets from the other end users in the organization; `organization` lets them see each other's tickets; `organization_and_descendants` extends that to end users in descendant organizations and requires the organization hierarchy to be enabled on the account, otherwise it is rejected with 422. Any other value is rejected with 422. `null` clears the stored restriction, which then derives from `shared_tickets`. Takes precedence over `shared_tickets` — see that property for what happens when both are sent. */
  ticket_restriction?: "restricted" | "organization" | "organization_and_descendants" | null;
};

export type OrganizationsResponse = {
  count?: number;
  /** Cursor pagination links. Present instead of offset pagination fields when cursor pagination is used */
  links?: { next?: string | null; prev?: string | null };
  /** Cursor pagination metadata. Present instead of offset pagination fields when cursor pagination is used */
  meta?: { after_cursor?: string | null; before_cursor?: string | null; has_more?: boolean };
  next_page?: string | null;
  organizations?: (OrganizationObject)[];
  previous_page?: string | null;
};

export type SearchResponse = {
  /** The number of resources returned by the query corresponding to this page of results in the paginated response */
  count?: number;
  /** The facets corresponding to the search query */
  facets?: string | null;
  /** URL to the next page of results */
  next_page?: string | null;
  /** URL to the previous page of results */
  previous_page?: string | null;
  /** May consist of tickets, users, groups, or organizations, as specified by the `result_type` property in each result object */
  results?: (SearchResultObject)[];
};

export type SearchResultObject = {
  /** When the resource was created */
  created_at?: string;
  /** Flag to indicate whether this is the default resource */
  default?: boolean;
  /** Flag to indicate whether or not resource has been deleted */
  deleted?: boolean;
  /** The description of the resource */
  description?: string;
  /** The ID of the resource */
  id?: number;
  /** The name of the resource */
  name?: string;
  /** The type of the resource */
  result_type?: string;
  /** When the resource was last updated */
  updated_at?: string;
  /** The url of the resource */
  url?: string;
};

/** A sharing agreement configuration to apply to a ticket */
export type SharingAgreementInput = {
  custom_fields?: (TicketFieldValueInput)[];
  /** The ID of the sharing agreement */
  id?: number;
};

export type SystemFieldOptionObject = {
  /** Name of the system field option */
  name?: string;
  /** Value of the system field option */
  value?: string;
};

export type TagsAddRequest = {
  /** Write only. When `true`, protects against ticket update collisions. Requires `updated_stamp`; sending `safe_update` without it returns a `409` on every resource. `false` has the same effect as omitting the property or sending `null`: no collision check is performed. Only affects the outcome for tickets. See [Protecting against ticket update collisions](/api-reference/ticketing/tickets/tickets/#protecting-against-ticket-update-collisions)  */
  safe_update?: boolean | null;
  /** The tags to add to the ones already applied. An array of tag strings, or a single string. In either form each value is split on whitespace and on `,` `;` `|` `(` `)`, then stripped of special characters, downcased and de-duplicated. `null`, an empty array, an empty string and omitting the property are all accepted and leave the existing tags unchanged. Unlike the Set Tags operation, nothing here can clear a tag  */
  tags?: (string)[] | null | string;
  /** Write only. The resource's last known `updated_at`. The update is applied only if it still matches, otherwise the request returns a `409`. `null` has the same effect as omitting the property: it is ignored unless `safe_update` is set, in which case the request returns a `409`. Only affects the outcome for tickets. See the `safe_update` property  */
  updated_stamp?: string | null;
  /** Write only. `null` is accepted and treated as omitted. Only affects the outcome for tickets */
  via?: { author_zrn?: string | null; channel?: string | null } | null;
};

export type TagsByObjectIdResponse = {
  /** An array of strings */
  tags: (string)[];
};

export type TagsRequest = {
  /** An array of tag strings, or a single string. In either form each value is split on whitespace and on `,` `;` `|` `(` `)`, then stripped of special characters, downcased and de-duplicated. **`null` is destructive**: it replaces the stored tags with nothing, clearing every tag. An empty array, an empty string and omitting the property entirely all do the same. Clearing every tag is the only thing `null` can mean here  */
  tags?: (string)[] | null | string;
};

export type TicketAuditObject = {
  /** The user who created the audit */
  author_id?: number;
  /** The time the audit was created */
  created_at?: string;
  /** An array of the events that happened in this audit. See the [Ticket Audit events reference](/documentation/ticketing/reference-guides/ticket-audit-events-reference) */
  events?: ({ [key: string]: unknown })[];
  /** Automatically assigned when creating audits */
  id?: number;
  /** Metadata for the audit, custom and system data */
  metadata?: { [key: string]: unknown };
  /** The ID of the associated ticket */
  ticket_id?: number;
  via?: TicketAuditViaObject;
};

/** Describes how the object was created. See the [Via object reference](/documentation/ticketing/reference-guides/via-object-reference) */
export type TicketAuditViaObject = {
  /** This tells you how the ticket or event was created. Examples: "web", "mobile", "rule", "system" */
  channel?: string;
  /** For some channels a source object gives more information about how or why the ticket or event was created */
  source?: { [key: string]: unknown };
};

export type TicketAuditsResponseNoneCursor = {
  audits?: (TicketAuditObject)[];
  count?: number;
  next_page?: string | null;
  previous_page?: string | null;
};

export type TicketCommentObject = {
  /** Internal flag for adding short URLs to the comment */
  add_short_url?: boolean;
  /** Attachments, if any. See [Attachment](/api-reference/ticketing/tickets/ticket-attachments/) */
  attachments?: (AttachmentObject)[];
  /** The id of the ticket audit record. See [Show Audit](/api-reference/ticketing/tickets/ticket_audits/#show-audit) */
  audit_id?: number;
  /** The id of the comment author. If null or omitted on create, defaults to the authenticated user. See [Author id](#author-id) */
  author_id?: number | null;
  /** The comment string. See [Bodies](#bodies) */
  body?: string;
  /** Internal channel back identifier for the comment */
  channel_back?: string;
  /** Internal channel source identifier for the comment */
  channel_source_id?: string | null;
  /** The time the comment was created */
  created_at?: string;
  /** The comment formatted as HTML. See [Bodies](#bodies) */
  html_body?: string;
  /** Automatically assigned when the comment is created */
  id?: number;
  /** System information (web client, IP address, etc.) and comment flags, if any. See [Comment flags](#comment-flags) */
  metadata?: { [key: string]: unknown };
  /** The comment presented as plain text. See [Bodies](#bodies) */
  plain_body?: string;
  /** true if a public comment; false if an internal note. The initial value set on ticket creation persists for any additional comment unless you change it */
  public?: boolean;
  /** The locale code to translate the comment body to. */
  translate_to?: string | null;
  /** `Comment` or `VoiceComment`. The JSON object for adding voice comments to tickets is different. See [Adding voice comments to tickets](/documentation/ticketing/managing-tickets/adding-voice-comments-to-tickets) */
  type?: string;
  /** List of tokens received from [uploading files](/api-reference/ticketing/tickets/ticket-attachments/#upload-files) for comment attachments. The files are attached by creating or updating tickets with the tokens. See [Attaching files](/api-reference/ticketing/tickets/tickets/#attaching-files) in Tickets */
  uploads?: (string)[];
  via?: TicketAuditViaObject;
};

export type TicketCommentsResponse = { comments?: (TicketCommentObject)[] } & OffsetPaginationObject & CursorPaginationMeta;

export type TicketCreateRequest = {
  /** System metadata for the request, typically set by internal clients */
  system_metadata?: { [key: string]: unknown };
  ticket: TicketObject;
};

export type TicketFieldCustomStatusObject = {
  /** If true, if the custom status is set to active. If false, the custom status is set to inactive */
  active?: boolean;
  /** The label displayed to agents */
  agent_label?: string;
  /** The date and time at which the custom ticket status was created */
  created_at?: string;
  /** If true, the custom status is set to default. If false, the custom status is set to non-default */
  default?: boolean;
  /** The description of when the user should select this custom ticket status */
  description?: string;
  /** The description displayed to end users */
  end_user_description?: string;
  /** The label displayed to end users */
  end_user_label?: string;
  /** Automatically assigned when the custom ticket status is created */
  id?: number;
  /** The status category the custom ticket status belongs to */
  status_category?: "new" | "open" | "pending" | "hold" | "solved";
  /** The date and time at which the custom ticket status was last updated */
  updated_at?: string;
  /** The URL for this resource */
  url?: string;
};

export type TicketFieldObject = {
  /** Whether this field is available */
  active?: boolean;
  /** The number of active ticket forms using this field. Only present when the `active_forms_count` query parameter is passed */
  active_forms_count?: number;
  /** Whether this field is editable by agents */
  agent_can_edit?: boolean;
  /** A description of the ticket field that only agents can see */
  agent_description?: string;
  /** If true, the field is shown to agents by default. If false, the field is hidden alongside infrequently used fields. Classic interface only */
  collapsed_for_agents?: boolean;
  /** The time the custom ticket field was created */
  created_at?: string;
  /** Name of the app that created the ticket field, or a null value if no app created the ticket field */
  creator_app_name?: string;
  /** The id of the user that created the ticket field, or a value of "-1" if an app created the ticket field */
  creator_user_id?: number;
  /** Required and presented for a custom ticket field of type "multiselect" or "tagger" */
  custom_field_options?: (CustomFieldOptionObject)[];
  /** List of customized ticket statuses. Only present for a system ticket field of type "custom_status" */
  custom_statuses?: (TicketFieldCustomStatusObject)[];
  /** Describes the purpose of the ticket field to users */
  description?: string;
  /** Whether this field is editable by end users in Help Center */
  editable_in_portal?: boolean;
  /** Automatically assigned when created */
  id?: number;
  /** A unique key that identifies the ticket field. System-managed fields use a `standard::` prefix. */
  key?: string | null;
  /** Present for [multi_lookup](/api-reference/ticketing/lookup_relationships/lookup_relationships/#about-multi-lookup-relationship-fields) fields only. The maximum number of target records the field accepts. Defaults to 20 */
  max_selections?: number;
  /** The relative position of the ticket field on a ticket. Note that for accounts with ticket forms, positions are controlled by the different forms */
  position?: number;
  /** The dynamic content placeholder if present, or the `description` value if not. See [Dynamic Content](/api-reference/ticketing/ticket-management/dynamic_content/) */
  raw_description?: string;
  /** The dynamic content placeholder if present, or the `title` value if not. See [Dynamic Content](/api-reference/ticketing/ticket-management/dynamic_content/) */
  raw_title?: string;
  /** The dynamic content placeholder if present, or the "title_in_portal" value if not. See [Dynamic Content](/api-reference/ticketing/ticket-management/dynamic_content/) */
  raw_title_in_portal?: string;
  /** For "regexp" fields only. The validation pattern for a field value to be deemed valid */
  regexp_for_validation?: string | null;
  /** A filter definition that allows your autocomplete to filter down results */
  relationship_filter?: { [key: string]: unknown };
  /** Present for "lookup" and "multi_lookup" fields that target a custom object, and only when the `include_anonymous_availability` query parameter is true. True if anonymous users can read the target custom object's records. See [Anonymous access](/api-reference/custom-data/custom-objects/custom_object_records/#anonymous-access). */
  relationship_target_publicly_listable?: boolean;
  /** Present for "lookup" and "multi_lookup" fields. A representation of what type of object the field references. Options are "zen:user", "zen:organization", "zen:ticket", or "zen:custom_object:{key}", where key is a custom object key. For example, "zen:custom_object:apartment". */
  relationship_target_type?: string;
  /** If false, this field is a system field that must be present on all tickets */
  removable?: boolean;
  /** If true, agents must enter a value in the field to change the ticket status to solved */
  required?: boolean;
  /** If true, end users must enter a value in the field to create the request */
  required_in_portal?: boolean;
  /** For system ticket fields of type "priority" and "status". Defaults to 0. A "priority" sub type of 1 removes the "Low" and "Urgent" options. A "status" sub type of 1 adds the "On-Hold" option */
  sub_type_id?: number;
  /** Presented for a system ticket field of type "tickettype", "priority" or "status" */
  system_field_options?: (SystemFieldOptionObject)[];
  /** For "checkbox" fields only. A tag added to tickets when the checkbox field is selected */
  tag?: string | null;
  /** The title of the ticket field */
  title: string;
  /** The title of the ticket field for end users in Help Center */
  title_in_portal?: string;
  /** System or custom field type. Editable for custom field types and only on creation. See [Create Ticket Field](#create-ticket-field) */
  type: string;
  /** The time the custom ticket field was last updated */
  updated_at?: string;
  /** The URL for this resource */
  url?: string;
  /** Whether this field is visible to end users in Help Center */
  visible_in_portal?: boolean;
};

/** A ticket custom field value assignment */
export type TicketFieldValueInput = {
  /** The ID of the custom field */
  id: number | string;
  /** The value to assign to the custom field. Type depends on the field configuration: - Text/textarea: string - Checkbox: boolean or "true"/"false" string - Dropdown/tagger: string or array of strings (multi-select) - Number/decimal: number or string representation - Date: string (ISO 8601 format) - Lookup: the target record's id, or an id prefixed with `external_id:` or `name:` - Multi-lookup: an array of target record ids, up to `max_selections` entries. Each write replaces the   entire set of selections. Unresolved ids are silently dropped. See   [Setting multi-lookup field values](/api-reference/ticketing/lookup_relationships/lookup_relationships/#setting-multi-lookup-field-values) - null when the field has no value set  */
  value?: string | number | boolean | (string)[] | null;
};

export type TicketFieldsResponse = {
  ticket_fields?: (TicketFieldObject)[];
};

export type TicketMetricObject = {
  /** Number of minutes the agent spent waiting during calendar and business hours */
  agent_wait_time_in_minutes?: TicketMetricTimeObject;
  /** When the ticket was assigned */
  assigned_at?: string;
  /** Number of assignees the ticket had */
  assignee_stations?: number;
  /** When the assignee last updated the ticket */
  assignee_updated_at?: string;
  /** When the record was created */
  created_at?: string;
  /** The date and time the ticket's custom status was last updated */
  custom_status_updated_at?: string;
  /** Number of minutes to the first resolution time during calendar and business hours */
  first_resolution_time_in_minutes?: TicketMetricTimeObject;
  /** Number of minutes to the full resolution during calendar and business hours */
  full_resolution_time_in_minutes?: TicketMetricTimeObject;
  /** Number of groups the ticket passed through */
  group_stations?: number;
  /** Automatically assigned when the client is created */
  id?: number;
  /** When the ticket was initially assigned */
  initially_assigned_at?: string;
  /** When the latest comment was added */
  latest_comment_added_at?: string;
  /** Number of minutes on hold */
  on_hold_time_in_minutes?: TicketMetricTimeObject;
  /** Total number of times the ticket was reopened */
  reopens?: number;
  /** The number of public replies added to a ticket by an agent */
  replies?: number;
  /** Number of minutes to the first reply during calendar and business hours */
  reply_time_in_minutes?: TicketMetricTimeObject;
  /** Number of seconds to the first reply during calendar hours, only available for Messaging tickets */
  reply_time_in_seconds?: TicketMetricTimeObject;
  /** When the requester last updated the ticket */
  requester_updated_at?: string;
  /** Number of minutes the requester spent waiting during calendar and business hours */
  requester_wait_time_in_minutes?: TicketMetricTimeObject;
  /** When the ticket was solved */
  solved_at?: string;
  /** When the status of the ticket was last updated */
  status_updated_at?: string;
  /** Id of the associated ticket */
  ticket_id?: number;
  /** When the record was last updated */
  updated_at?: string;
  /** The API url of the ticket metric */
  url?: string;
};

export type TicketMetricTimeObject = {
  /** Time in business hours */
  business?: number;
  /** Time in calendar hours */
  calendar?: number;
};

export type TicketMetricsByTicketMetricIdResponse = {
  ticket_metric?: TicketMetricObject;
};

export type TicketObject = {
  /** Write only. An array of numeric IDs, emails, or objects containing name and email properties. See [Setting Collaborators](/api-reference/ticketing/tickets/tickets/#setting-collaborators). An email notification is sent to them when the ticket is updated */
  additional_collaborators?: (CollaboratorObject)[];
  /** Permission for agents to add add attachments to a comment. Defaults to true */
  allow_attachments?: boolean;
  /** Is false if channelback is disabled, true otherwise. Only applicable for channels framework ticket */
  allow_channelback?: boolean;
  /** Write only. The email address of the agent to assign the ticket to */
  assignee_email?: string;
  /** The agent currently assigned to the ticket */
  assignee_id?: number | null;
  /** Write only. An array of the IDs of attribute values to be associated with the ticket */
  attribute_value_ids?: (number)[];
  /** The id of the brand this ticket is associated with. See [Setting up multiple brands](https://support.zendesk.com/hc/en-us/articles/4408829476378) */
  brand_id?: number | string | null;
  /** The ids of users currently CC'ed on the ticket */
  collaborator_ids?: (number)[];
  /** Write only. Users to add as cc's when creating a ticket. See [Setting Collaborators](/documentation/ticketing/managing-tickets/creating-and-updating-tickets#setting-collaborators) */
  collaborators?: (CollaboratorObject)[];
  comment?: TicketCommentObject;
  /** When this record was created */
  created_at?: string;
  /** Custom field values to set on the ticket. Each entry specifies a field ID and its value. See [Setting custom field values](/documentation/ticketing/managing-tickets/creating-and-updating-tickets#setting-custom-field-values)  */
  custom_fields?: (TicketFieldValueInput | { [key: string]: unknown })[];
  /** The custom ticket status id of the ticket. See [custom ticket statuses](#custom-ticket-statuses) */
  custom_status_id?: number | null;
  /** The first comment on the ticket. When [creating a ticket](#create-ticket), use `comment` to set the description. See [Description and first comment](#description-and-first-comment). On create, can be set directly as an alternative to `comment`. Silently ignored on update.  */
  description?: string;
  /** If this is a ticket of type "task" it has a due date.  Due date format uses [ISO 8601](http://en.wikipedia.org/wiki/ISO_8601) format */
  due_at?: string | null;
  /** The ids of agents or end users currently CC'ed on the ticket. See [CCs and followers resources](https://support.zendesk.com/hc/en-us/articles/4408822451482) in the Support Help Center */
  email_cc_ids?: (number)[];
  /** Write only. An array of objects that represent agent or end users email CCs to add or delete from the ticket. See [Setting email CCs](/documentation/ticketing/managing-tickets/creating-and-updating-tickets/#setting-email-ccs). Ignored when [CCs and followers](https://support.zendesk.com/hc/en-us/articles/4408822451482) is not enabled */
  email_ccs?: (EmailCcObject)[] | null;
  /** An encoded string representing the ticket's unique identifier */
  encoded_id?: string;
  /** An id you can use to link Zendesk Support tickets to local records */
  external_id?: string | null;
  /** Alias for custom_fields. Custom field values to set on the ticket. Each entry specifies a field ID and its value.  */
  fields?: (TicketFieldValueInput | { [key: string]: unknown })[];
  /** The ids of agents currently following the ticket. Ignored when [CCs and followers](https://support.zendesk.com/hc/en-us/articles/4408822451482) is not enabled */
  follower_ids?: (number)[];
  /** Write only. An array of objects that represents agent followers to add or delete from the ticket. See [Setting followers](/documentation/ticketing/managing-tickets/creating-and-updating-tickets/#setting-followers). Ignored when [CCs and followers](https://support.zendesk.com/hc/en-us/articles/4408822451482) is not enabled */
  followers?: (FollowerObject)[];
  /** The ids of the followups created from this ticket. Ids are only visible once the ticket is closed */
  followup_ids?: (number)[];
  /** The topic in the Zendesk Web portal this ticket originated from, if any. The Web portal is deprecated */
  forum_topic_id?: number;
  /** If true, the ticket's [via type](/documentation/ticketing/reference-guides/via-object-reference/) is a messaging channel. */
  from_messaging_channel?: boolean;
  /** A Unix timestamp that represents the most accurate reading of when this record was last updated. It is updated for all ticket updates, including system updates */
  generated_timestamp?: number;
  /** The group this ticket is assigned to */
  group_id?: number | null;
  /** Is true if a ticket is a problem type and has one or more incidents linked to it. Otherwise, the value is false. */
  has_incidents?: boolean;
  /** Automatically assigned when the ticket is created */
  id?: number;
  /** Is true if any comments are public, false otherwise */
  is_public?: boolean;
  /** Write only. A single macro ID to be recorded in the ticket audit */
  macro_id?: number;
  /** Write only. List of macro IDs to be recorded in the ticket audit */
  macro_ids?: (number | string)[];
  /** Write only. Metadata for the audit. In the `audit` object, the data is specified in the `custom` property of the `metadata` object. See [Setting Metadata](/documentation/ticketing/managing-tickets/creating-and-updating-tickets/#setting-metadata) */
  metadata?: { [key: string]: unknown };
  /** The organization of the requester. You can only specify the ID of an organization associated with the requester. See [Organization Memberships](/api-reference/ticketing/organizations/organization_memberships/) */
  organization_id?: number | null;
  /** Write only. The Zendesk Resource Name (ZRN) of the origin for this ticket */
  origin_zrn?: string;
  /** The urgency with which the ticket should be addressed */
  priority?: "urgent" | "high" | "normal" | "low" | null;
  /** For tickets of type "incident", the ID of the problem the incident is linked to */
  problem_id?: number | null;
  /** The dynamic content placeholder, if present, or the "subject" value, if not. See [Dynamic Content Items](/api-reference/ticketing/ticket-management/dynamic_content/). When set on create or update, overrides the `subject` field.  */
  raw_subject?: string;
  /** The original recipient e-mail address of the ticket. Notification emails for the ticket are sent from this address */
  recipient?: string | (string)[] | { email?: string; name?: string };
  /** Write only. Alternative to requester_id for specifying the ticket requester.  Can be provided as: - Email string: "user@example.com" - User ID integer: 12345 - User object: {name: "John Doe", email: "john@example.com"}  If both requester and requester_id are provided, requester_id takes precedence.  When creating a ticket, if the user doesn't exist, they may be created automatically depending on account settings.  */
  requester?: string | number | { email?: string; locale?: string; locale_id?: number; name?: string; organization_id?: number; role?: string; verified?: boolean };
  /** The user who requested this ticket */
  requester_id?: number | null;
  /** Write only. Optional boolean. When true and an `updated_stamp` date is included, protects against ticket update collisions and returns a message to let you know if one occurs. See [Protecting against ticket update collisions](/documentation/ticketing/managing-tickets/creating-and-updating-tickets/#protecting-against-ticket-update-collisions). A value of false has the same effect as true. Omit the property to force the updates to not be safe */
  safe_update?: boolean;
  /** The predicted satisfaction probability score */
  satisfaction_probability?: number;
  /** The satisfaction rating of the ticket, if it exists, or the state of satisfaction, "offered" or "unoffered". The value is null for plan types that don't support CSAT */
  satisfaction_rating?: { [key: string]: unknown };
  /** An array of the numeric IDs of sharing agreements. Note that this replaces any existing agreements */
  sharing_agreement_ids?: (number)[];
  /** Write only. Sharing agreement configuration for the ticket. Accepts a single object or an array of objects.  */
  sharing_agreements?: SharingAgreementInput | (SharingAgreementInput)[];
  /** The state of the ticket.  If your account has activated custom ticket statuses, this is the ticket's status category. See [custom ticket statuses](#custom-ticket-statuses)  */
  status?: "new" | "open" | "pending" | "hold" | "solved" | "closed";
  /** The value of the subject field for this ticket. See [Subject](/api-reference/ticketing/tickets/tickets/#subject)  */
  subject?: string | null;
  /** The user who submitted the ticket. The submitter always becomes the author of the first comment on the ticket.  If not specified, defaults to the authenticated user.  */
  submitter_id?: number | null;
  /** The type of support that handled the ticket */
  support_type?: "agent" | "ai_agent" | null;
  /** Write only. The ID of the suspended ticket being recovered */
  suspended_ticket_id?: number;
  /** Write only. The suspension type ID when recovering a suspended ticket */
  suspension_type_id?: number;
  /** Write only. System metadata for the ticket, typically set by internal clients */
  system_metadata?: { client?: string; ip_address?: string };
  /** The tags applied to this ticket. Unless otherwise specified, the [set tag](/api-reference/ticketing/ticket-management/tags/#set-tags) behavior is used, which overwrites and replaces existing tags */
  tags?: (string)[] | string;
  /** Write only. TDE workspace information for the ticket */
  tde_workspace?: { previous_workspace?: { id?: number; title?: string }; type?: "ADD" | "CHANGE" | "DELETE"; workspace?: { id?: number; title?: string } };
  /** Enterprise only. The id of the ticket form to render for the ticket */
  ticket_form_id?: number | null;
  /** Write only. A TPE voice comment for Talk Partner Edition tickets */
  tpe_voice_comment?: { agent_id?: number | null; answering_machine_detection_status?: string | null; app_id?: number; app_name?: string | null; author_id?: number; call_connected_at?: string | null; call_disposition?: string | null; call_ended_at?: string | null; call_id?: number; call_recording_consent?: string | null; call_recording_consent_action?: string | null; call_recording_consent_keypress?: string | null; call_started_at?: string; call_type?: string | null; callback_number?: string | null; callback_requested_at?: string | null; completion_status?: string | null; connection_attempts?: number | null; consultation_time?: number | null; direction?: string; disconnection_reason?: string | null; dnis?: string | null; duration?: number | null; end_user_id?: number | null; end_user_location?: string | null; exceeded_queue_time?: boolean | null; extension?: string | null; external_id?: string; from_line?: string; from_line_nickname?: string | null; hold_time?: number | null; intent?: string | null; ivr_destination_group_name?: string | null; ivr_time_spent?: number | null; language?: string | null; line_type?: string; longest_hold_time?: number | null; number_of_holds?: number | null; outside_business_hours?: boolean | null; overflowed_to?: string | null; phone_name?: string | null; public?: boolean; quality_score?: number | null; queue_name?: string | null; queue_time?: number | null; recorded?: boolean; recording_time?: number | null; recording_type?: string; recording_url?: string | null; sentiment_agent?: string | null; sentiment_call?: string | null; sentiment_customer?: string | null; sentiment_trend?: string | null; short_summary?: string | null; summary?: string | null; talk_time?: number | null; time_to_answer?: number | null; title?: string; to_line?: string; to_line_nickname?: string | null; transcript?: string | null; via_id?: number; video_recording_url?: string | null; voicemail?: boolean | null; voicemail_requested_at?: string | null; wait_time?: number | null };
  /** The type of this ticket */
  type?: "problem" | "incident" | "question" | "task" | null;
  /** When this record last got updated. It is updated only if the update generates a [ticket event](#incremental-ticket-event-export) */
  updated_at?: string;
  /** Write only. Datetime of last update received from API. See the `safe_update` property */
  updated_stamp?: string;
  /** The API url of this ticket */
  url?: string;
  via?: ViaObject;
  /** Write only. The id of a closed ticket when creating a follow-up ticket. See [Creating a follow-up ticket](/documentation/ticketing/managing-tickets/creating-and-updating-tickets#creating-a-follow-up-ticket) */
  via_followup_source_id?: number;
  /** Write only. For more information, see the [Via object reference](/documentation/ticketing/reference-guides/via-object-reference/) */
  via_id?: number;
  /** Write only. A voice comment for Talk tickets. See [Adding voice comments to tickets](/documentation/ticketing/managing-tickets/adding-voice-comments-to-tickets/) */
  voice_comment?: { answered_by_id?: number | null; call_duration?: number; from?: string; location?: string | null; recording_url?: string | null; to?: string; transcription_text?: string | null; [key: string]: unknown };
};

export type TicketResponse = {
  ticket?: TicketObject;
};

export type TicketUpdateRequest = {
  /** System metadata for the request, typically set by internal clients */
  system_metadata?: { [key: string]: unknown };
  ticket?: TicketObject;
  [key: string]: unknown;
};

export type TicketUpdateResponse = {
  audit?: AuditObject;
  ticket?: TicketObject;
};

export type TicketsCreateRequest = {
  tickets?: (TicketObject)[];
};

export type TicketsResponse = {
  tickets?: (TicketObject)[];
};

export type TicketsUpdateRequest = { ticket: TicketObject & { additional_tags?: (string)[]; remove_tags?: (string)[] } } | { tickets: (TicketObject & { additional_tags?: (string)[]; id: number; remove_tags?: (string)[] })[] };

export type UpdateGroupRequest = {
  group: { description?: string; is_public?: boolean; name?: string };
};

export type UpdateOrganizationRequest = {
  organization?: OrganizationUpdateInput;
};

export type UpdateResourceResult = {
  /** the action the job attempted (`"action": "update"`)  */
  action: string;
  /** errors encountered while updating the resource, if any */
  errors?: string;
  /** the id of the resource the job attempted to update */
  id: number;
  /** the status (`"status": "Updated"`)  */
  status: string;
  /** whether the action was successful or not (`"success": true`)  */
  success: boolean;
  /** the title of the updated resource, when the job provides one */
  title?: string;
};

/** A destination brand scope. The brand must be active and currently accept users into its separated scope. Supplying brand_id without scope infers scope: brand. Numeric-string IDs are coerced to integers by the API. */
export type UserBrandSeparationInput = {
  brand_id: number | string;
  scope?: "brand";
};

export type UserCreateInput = {
  /** The id of the brand to assign to the user */
  active_brand_id?: number | null;
  agent_brand_ids?: (number)[];
  /** An alias displayed to end users */
  alias?: string | null;
  /** When true, creates the identity specified by `email` as "owned", or as "shared" if another user owns the address. Does not apply to `identities[]`. See [Shared email](/api-reference/ticketing/users/user_identities/#shared-email). */
  auto_ownership?: boolean;
  /** A custom role if the user is an agent on the Enterprise plan or above */
  custom_role_id?: number | null;
  /** The id of the user's default group */
  default_group_id?: number | null;
  /** Any details you want to store about the user, such as an address */
  details?: string | null;
  email?: string;
  /** A unique identifier from another system */
  external_id?: string | null;
  /** The id of the user's default group. Alias for default_group_id */
  group_id?: number | null;
  /** The ids of the groups to assign to the user */
  group_ids?: (number)[];
  identities?: (UserIdentityInput)[];
  /** The user's language preference. Alias for locale. */
  language?: string | null;
  /** The user's locale. A BCP-47 compliant tag for the locale. If both "locale" and "locale_id" are present on create or update, "locale_id" is ignored and only "locale" is used. */
  locale?: string | null;
  /** The user's language identifier */
  locale_id?: number | null;
  /** Designates whether the user has forum moderation capabilities */
  moderator?: boolean | null;
  name: string;
  /** Any notes you want to store about the user */
  notes?: string | null;
  /** true if the user can only create private comments */
  only_private_comments?: boolean | null;
  organization?: { name: string };
  /** The id of the user's organization */
  organization_id?: number | null;
  /** The ids of the user's organizations */
  organization_ids?: (number)[] | null;
  /** The name of the user's organization (deprecated, use organization object instead) */
  organization_name?: string | null;
  /** The user's password */
  password?: string;
  /** The user's primary phone number */
  phone?: string | null;
  /** A URL pointing to the user's profile picture */
  remote_photo_url?: string | null;
  role?: string;
  /** Assigns the end user to a specific brand when brand separation is enabled. Only applicable to end users (not agents or admins). Immutable after creation.  */
  separation?: { scope: "account" } | { brand_id: number; scope: "brand" };
  /** Whether the phone number is shared or not */
  shared_phone_number?: boolean | null;
  /** The user's signature. Only agents and admins can have signatures */
  signature?: string | null;
  /** If true, the user won't receive a verification email */
  skip_verify_email?: boolean | null;
  /** If the user is suspended */
  suspended?: boolean | null;
  /** The user's tags */
  tags?: (string)[] | null;
  /** Specifies which tickets the user has access to */
  ticket_restriction?: string | null;
  /** The user's time zone */
  time_zone?: string | null;
  /** Values of custom fields in the user's profile */
  user_fields?: { [key: string]: unknown } | null;
  /** Any of the user's identities is verified */
  verified?: boolean | null;
};

export type UserForAdmin = {
  /** false if the user has been deleted */
  active?: boolean;
  /** PUT or POST requests only. Assigns agent or agents to a brand. For more information, see [Agent brand ids](#agent-brand-ids) */
  agent_brand_ids?: (number)[];
  /** An alias displayed to end users */
  alias?: string;
  /** Whether or not the user is a chat-only agent */
  chat_only?: boolean;
  /** The time the user was created */
  created_at?: string;
  /** A custom role if the user is an agent on the Enterprise plan or above */
  custom_role_id?: number | null;
  /** The id of the user's default group */
  default_group_id?: number;
  /** Any details you want to store about the user, such as an address */
  details?: string;
  /** In responses, the user's email address selected for notifications. This can differ from the primary email address if the primary email is unverified or undeliverable. Writeable on create only. On update, a secondary email is added. See [Email Address](#email-address) */
  email?: string;
  /** A unique identifier from another system. The API treats the id as case insensitive. Example: "ian1" and "IAN1" are the same value. */
  external_id?: string | null;
  /** The time zone for the user */
  iana_time_zone?: string;
  /** Automatically assigned when the user is created */
  id?: number;
  /** Last time the user signed in to Zendesk Support or made an API request using an API token  */
  last_login_at?: string;
  /** The user's locale. A BCP-47 compliant tag for the locale. If both "locale" and "locale_id" are present on create or update, "locale_id" is ignored and only "locale" is used. */
  locale?: string;
  /** The user's language identifier */
  locale_id?: number;
  /** Designates whether the user has forum moderation capabilities */
  moderator?: boolean;
  /** The user's name */
  name: string;
  /** Any notes you want to store about the user */
  notes?: string;
  /** true if the user can only create private comments */
  only_private_comments?: boolean;
  /** The id of the user's organization. If the user has more than one [organization memberships](/api-reference/ticketing/organizations/organization_memberships/), the id of the user's default organization. If updating, see [Organization ID](#organization-id) */
  organization_id?: number | null;
  /** The user's primary phone number. See [Phone Number](#phone-number) below */
  phone?: string | null;
  /** The user's profile picture represented as an [Attachment](/api-reference/ticketing/tickets/ticket-attachments/) object */
  photo?: { [key: string]: unknown } | null;
  /** A URL pointing to the user's profile picture. */
  remote_photo_url?: string;
  /** This parameter is inert and has no effect. It may be deprecated in the future.  Previously, this parameter determined whether a user could access a CSV report in a legacy Guide dashboard. This dashboard has been removed. See [Announcing Guide legacy reporting upgrade to Explore](https://support.zendesk.com/hc/en-us/articles/4762263171610-Announcing-Guide-legacy-reporting-upgrade-to-Explore-)  */
  report_csv?: boolean;
  /** If the agent has any restrictions; false for admins and unrestricted agents, true for other agents */
  restricted_agent?: boolean;
  /** The user's role. Possible values are "end-user", "agent", or "admin" */
  role?: string;
  /** The user's role id. 0 for a custom agent, 1 for a light agent, 2 for a chat agent, 3 for a chat agent added to the Support account as a contributor ([Chat Phase 4](https://support.zendesk.com/hc/en-us/articles/4408836197658#topic_p1h_sx4_pgb)), 4 for an admin, and 5 for a billing admin */
  role_type?: number | null;
  /** The brand separation scope for the user. Only present when the account has brand separation enabled. For end users, indicates whether they are scoped to the full account or a specific brand. Staff users (agents and admins) always have `scope: "account"`.  */
  separation?: { brand_id?: number; scope: "account" | "brand" };
  /** If the user is shared from a different Zendesk Support instance. Shared users can be added to organizations but cannot be modified through update requests. Any attempt to update a shared user results in a 403 Forbidden error. Ticket sharing accounts only */
  shared?: boolean;
  /** If the user is a shared agent from a different Zendesk Support instance. Ticket sharing accounts only */
  shared_agent?: boolean;
  /** Whether the `phone` number is shared or not. See [Phone Number](#phone-number) below */
  shared_phone_number?: boolean | null;
  /** The user's signature. Only agents and admins can have signatures */
  signature?: string;
  /** If the agent is suspended. Tickets from suspended users are also suspended, and these users cannot sign in to the end user portal */
  suspended?: boolean;
  /** Channel-level suspension state for the user. The value is null if the user has no active channel-level suspension */
  suspension_details?: { channels: ("all" | "messaging")[] } | null;
  /** The user's tags. Only present if your account has user tagging enabled */
  tags?: (string)[];
  /** Specifies which tickets the user has access to. Possible values are: "organization", "groups", "assigned", "requested", null. "groups" and "assigned" are valid only for agents. If you pass an invalid value to an end user (for example, "groups"), they will be assigned to "requested", regardless of their previous access */
  ticket_restriction?: string | null;
  /** The user's time zone. See [Time Zone](#time-zone) */
  time_zone?: string;
  /** If two factor authentication is enabled */
  two_factor_auth_enabled?: boolean | null;
  /** The time the user was last updated */
  updated_at?: string;
  /** The user's API url */
  url?: string;
  /** Values of custom fields in the user's profile. See [User Fields](#user-fields) */
  user_fields?: { [key: string]: unknown };
  /** Any of the user's identities is verified. See [User Identities](/api-reference/ticketing/users/user_identities) */
  verified?: boolean;
};

export type UserForEndUser = {
  /** The time the user was created */
  created_at?: string;
  /** The user's email address selected for notifications. This can differ from the primary email address if the primary email is unverified or undeliverable. */
  email?: string;
  /** The time zone for the user */
  iana_time_zone?: string;
  /** Automatically assigned when creating users */
  id?: number;
  /** The locale for this user */
  locale?: string;
  /** The language identifier for this user */
  locale_id?: number;
  /** The name of the user */
  name: string;
  /** The id of the user's organization. If the user has more than one [organization memberships](/api-reference/ticketing/organizations/organization_memberships/), the id of the user's default organization. If updating, see [Organization ID](/api-reference/ticketing/users/users/#organization-id) */
  organization_id?: number;
  /** The primary phone number of this user. See [Phone Number](/api-reference/ticketing/users/users/#phone-number) in the Users API */
  phone?: string;
  /** The user's profile picture represented as an [Attachment](/api-reference/ticketing/tickets/ticket-attachments/) object */
  photo?: { [key: string]: unknown };
  /** The role of the user. Possible values: `"end-user"`, `"agent"`, `"admin"` */
  role?: string;
  /** Whether the `phone` number is shared or not. See [Phone Number](/api-reference/ticketing/users/users/#phone-number) in the Users API */
  shared_phone_number?: boolean;
  /** The time-zone of this user */
  time_zone?: string;
  /** The time of the last update of the user */
  updated_at?: string;
  /** The API url of this user */
  url?: string;
  /** Any of the user's identities is verified. See [User Identities](/api-reference/ticketing/users/user_identities) */
  verified?: boolean;
};

export type UserIdentityInput = {
  /** When true, creates the email identity as "owned", or as "shared" if another user owns the address. See [Shared email](/api-reference/ticketing/users/user_identities/#shared-email). */
  auto_ownership?: boolean;
  /** Sets the email identity to "owned" or "shared". Defaults to "owned". See [Shared email](/api-reference/ticketing/users/user_identities/#shared-email). */
  ownership?: "owned" | "shared";
  /** If the identity is the primary identity. Writable only when creating, not when updating. */
  primary?: boolean;
  type: "email" | "twitter" | "facebook" | "google" | "phone_number" | "agent_forwarding" | "any_channel" | "foreign" | "sdk" | "messaging";
  value: string;
  /** Indicates the state of user identity verification. */
  verification_method?: "none" | "low" | "sso" | "embed" | "full";
  /** If the identity has been verified. Deprecated. Use `verification_method` as a more accurate representation of a user's state of verification. */
  verified?: boolean;
};

export type UserInput = UserCreateInput | UserMergeInput;

/** Variant for create_or_update when identifying an existing user by id, email, or external_id. No fields are strictly required since the caller may use any of these identifiers. */
export type UserMergeInput = {
  active_brand_id?: number | null;
  agent_brand_ids?: (number)[];
  alias?: string | null;
  custom_role_id?: number | null;
  default_group_id?: number | null;
  details?: string | null;
  email?: string;
  external_id?: string | null;
  group_id?: number | null;
  group_ids?: (number)[];
  /** The user's id */
  id?: number;
  identities?: (UserIdentityInput)[];
  language?: string | null;
  locale?: string | null;
  locale_id?: number | null;
  moderator?: boolean | null;
  name?: string;
  notes?: string | null;
  only_private_comments?: boolean | null;
  organization?: { name: string };
  organization_id?: number | null;
  organization_ids?: (number)[] | null;
  organization_name?: string | null;
  /** The user's password */
  password?: string;
  phone?: string | null;
  remote_photo_url?: string | null;
  role?: string;
  shared_phone_number?: boolean | null;
  signature?: string | null;
  skip_verify_email?: boolean | null;
  suspended?: boolean | null;
  tags?: (string)[] | null;
  ticket_restriction?: string | null;
  time_zone?: string | null;
  /** Values of custom fields in the user's profile */
  user_fields?: { [key: string]: unknown } | null;
  verified?: boolean | null;
};

export type UserObject = UserForAdmin | UserForEndUser;

export type UserRequest = {
  user: UserInput;
};

export type UserResponse = {
  user?: UserObject;
};

/** Input schema for updating a user. All fields are optional - only include the fields you want to update. */
export type UserUpdateInput = {
  /** The IDs of the brands the agent is assigned to */
  agent_brand_ids?: (number)[] | null;
  /** An alias displayed to end users */
  alias?: string | null;
  /** When true, creates the identity specified by `email` as "owned", or as "shared" if another user owns the address. See [Shared email](/api-reference/ticketing/users/user_identities/#shared-email). */
  auto_ownership?: boolean;
  /** A custom role if the user is an agent on the Enterprise plan or above */
  custom_role_id?: number | null;
  /** The id of the user's default group */
  default_group_id?: number | null;
  /** Any details you want to store about the user, such as an address */
  details?: string | null;
  /** The user's primary email address */
  email?: string;
  /** A unique identifier from another system */
  external_id?: string | null;
  /** The id of the user's default group. Alias for default_group_id */
  group_id?: number | null;
  identities?: (UserIdentityInput)[];
  /** The user's language preference. Alias for locale. */
  language?: string | null;
  /** The user's locale. A BCP-47 compliant tag for the locale. If both "locale" and "locale_id" are present on create or update, "locale_id" is ignored and only "locale" is used. */
  locale?: string | null;
  /** The user's language identifier */
  locale_id?: number | null;
  /** Designates whether the user has forum moderation capabilities */
  moderator?: boolean | null;
  /** The user's name */
  name?: string;
  /** Any notes you want to store about the user */
  notes?: string | null;
  /** true if the user can only create private comments */
  only_private_comments?: boolean | null;
  /** The id of the user's organization */
  organization_id?: number | null;
  /** The ids of the user's organizations */
  organization_ids?: (number)[] | null;
  /** The user's primary phone number */
  phone?: string | null;
  /** The user's profile picture */
  photo?: { [key: string]: unknown } | null;
  /** A URL pointing to the user's profile picture */
  remote_photo_url?: string | null;
  /** The user's role */
  role?: string;
  /** Whether the phone number is shared or not */
  shared_phone_number?: boolean | null;
  /** The user's signature. Only agents and admins can have signatures */
  signature?: string | null;
  /** If true, the user won't receive a verification email */
  skip_verify_email?: boolean | null;
  /** If the user is suspended */
  suspended?: boolean | null;
  /** The user's tags */
  tags?: (string)[] | null;
  /** Specifies which tickets the user has access to */
  ticket_restriction?: string | null;
  /** The user's time zone */
  time_zone?: string | null;
  /** Values of custom fields in the user's profile */
  user_fields?: { [key: string]: unknown } | null;
  /** Any of the user's identities is verified */
  verified?: boolean | null;
};

export type UserUpdateWithSeparationRequest = {
  user: UserUpdateInput & { separation?: UserBrandSeparationInput | { scope: "account" }; [key: string]: unknown };
};

export type UsersResponse = {
  users?: (UserObject)[];
};

/** An object explaining how the ticket was created. See the [Via object reference](/documentation/ticketing/reference-guides/via-object-reference) */
export type ViaObject = {
  /** This tells you how the ticket or event was created. Examples: "web", "mobile", "rule", "system". May be a string name or an integer channel ID.  */
  channel?: string | number;
  /** For some channels a source object gives more information about how or why the ticket or event was created  */
  source?: { from?: { address?: string | null; id?: number | null; name?: string | null; title?: string | null }; rel?: string | null; to?: { address?: string; name?: string }; [key: string]: unknown };
};

/** A single view condition. See the [Conditions reference](/documentation/ticketing/reference-guides/conditions-reference) for the fields, operators and values a view accepts. */
export type ViewConditionInput = {
  /** The ticket property the condition tests, for example "status", "priority", "group_id" or "current_tags". Use "custom_fields_{id}" (or "ticket_fields_{id}") for a custom field. A condition object with no `field` is silently discarded instead of returning an error, and so is one whose `field` is null.  */
  field?: string | null;
  /** The comparison operator, for example "is", "is_not", "less_than", "greater_than" or "includes". Defaults to "is" when omitted or null */
  operator?: string | null;
  /** The value the condition compares against. A scalar and a single-element array are equivalent - the value is always wrapped in an array before it is stored. null is normalized to an empty value, which is what value-less conditions such as "group_is_set_with_no_assignee" expect. Numbers must be sent as strings on this endpoint.  */
  value?: string | null | (string)[];
};

/** The writable attributes accepted when creating a view. */
export type ViewInput = {
  /** Whether the view is displayed. null is accepted and ignored, leaving the view active */
  active?: boolean | null;
  /** The conditions a ticket must all meet to be included in the view. Required in practice: at least one `all` condition must be on "status", "type", "group_id", "assignee_id", "requester_id", "organization_id", "due_date", "support_type", one of the status duration fields ("OPEN", "PENDING", "HOLD", "CLOSED") or, on accounts with custom statuses, "custom_status_id", otherwise the request fails validation. May also be supplied as `conditions.all`. null is accepted and ignored, exactly as if the property were left out, while an empty array is a real empty condition set and fails that validation. A form-urlencoded client may send the array as an indexed hash (`all[0][field]=status`), which is accepted like the JSON array form - also for `any` and the nested `conditions` arrays  */
  all?: (ViewConditionInput)[] | null;
  /** The conditions a ticket must meet at least one of to be included in the view. May also be supplied as `conditions.any`. null is accepted and ignored, exactly as if the property were left out; an empty array is a real empty condition set  */
  any?: (ViewConditionInput)[] | null;
  /** An alternative way of supplying `all` and `any`, mirroring the `conditions` object of the response. The top-level `all` and `any` properties take precedence when both forms are sent. null is accepted and ignored, exactly as if the property were left out  */
  conditions?: { all?: (ViewConditionInput)[] | null; any?: (ViewConditionInput)[] | null } | null;
  /** The description of the view. Must not exceed 512 characters. null is accepted and leaves the description empty */
  description?: string | null;
  /** The columns, grouping and sorting of the view. The object is not partial: of its properties only `columns` falls back to the default column set when it is left out. `group_by`, `group_order`, `sort_by` and `sort_order` are left unset instead of taking their system defaults, so send the complete object if you care how the view is rendered. Omit `output` altogether, or send null, to get the default output  */
  output?: ViewOutputInput;
  /** The position of the view relative to the other views. null is accepted and behaves exactly like leaving the property out, which places the view last  */
  position?: number | null;
  restriction?: ViewRestrictionInput;
  /** The title of the view. Must not exceed 255 characters */
  title: string;
};

export type ViewObject = {
  /** Whether the view is active */
  active?: boolean;
  /** Describes how the view is constructed. See [Conditions reference](/documentation/ticketing/reference-guides/conditions-reference) */
  conditions?: { [key: string]: unknown };
  /** The time the view was created */
  created_at?: string;
  /** If true, the view is a default view */
  default?: boolean;
  /** The description of the view */
  description?: string;
  /** Describes how the view should be executed. See [Execution](#execution) */
  execution?: { [key: string]: unknown };
  /** Automatically assigned when created */
  id?: number;
  /** The position of the view */
  position?: number;
  /** Who may access this view. Is null when everyone in the account can access it */
  restriction?: { [key: string]: unknown };
  /** The title of the view */
  title?: string;
  /** The time the view was last updated */
  updated_at?: string;
};

/** The columns, grouping and sorting used when the view is rendered in the agent interface. */
export type ViewOutputInput = {
  /** The columns to display, in order. System columns are given by name (see [View columns](#view-columns)); custom fields by their numeric id or by their title. Entries that resolve to no field, and the "score" column, are silently dropped rather than rejected. A maximum of 15 columns is enforced after that filtering - more than that fails validation. null and an empty array differ, and neither matches omitting the property: `[]` is a real empty column set, while null falls back to "satisfaction_score", "description", "requester", "created", "status", "assignee" - not to the "description", "requester", "created", "updated", "group", "assignee" set an omitted `columns` produces. On the `id` form of `POST /api/v2/views/preview/count` null keeps the referenced view's columns instead  */
  columns?: (string | number)[] | null;
  /** The column the tickets are grouped by. Unrecognised values are stored without error and simply do not group the view. An explicit null is accepted and leaves the view ungrouped  */
  group_by?: string | null;
  /** The direction the groups are ordered in. "asc" (case-insensitive) orders ascending and any other value, including null, orders descending. Leaving it out orders descending when the output is built from scratch; on the `id` form of `POST /api/v2/views/preview/count` the existing view's grouping direction is kept  */
  group_order?: string | null;
  /** The column the tickets are sorted by. "id" is stored as "nice_id". An explicit null is accepted and leaves the view unsorted, which on the `id` form of `POST /api/v2/views/preview/count` clears the referenced view's sort rather than keeping it  */
  sort_by?: string | null;
  /** The direction the tickets are sorted in. Send it explicitly, because the two paths disagree on the fallback: when the output is built from scratch only "asc" (case-insensitive) sorts ascending, but on the `id` form of `POST /api/v2/views/preview/count` anything other than "desc", including an absent or null value, sorts ascending  */
  sort_order?: string | null;
};

export type ViewRequest = {
  view: ViewInput;
};

export type ViewResponse = {
  columns?: ({ [key: string]: unknown })[];
  groups?: ({ [key: string]: unknown })[];
  rows?: ({ [key: string]: unknown })[];
  view?: ViewObject;
};

/** Who may access the view. Send null to remove any restriction and give every agent in the account access. Omitting the property on an update leaves the current restriction untouched. */
export type ViewRestrictionInput = {
  /** The id of the single group or user the view is restricted to. Ignored when `ids` is present. A numeric string is accepted and coerced, as in the example request body on the Create View endpoint  */
  id?: number | string;
  /** The ids of the groups the view is restricted to, and the preferred form for `type` "Group". All of them become the view's groups. For `type` "User" only the first id is used. Either `id` or `ids` must resolve to an existing group or user, otherwise the request fails validation. null, like an empty array, falls back to `id`  */
  ids?: (number | string)[] | null;
  /** Whether the view is restricted to a user ("User") or to one or more groups ("Group"). The value is normalized before it is checked, so lower case and plural spellings are accepted too. "Account" is also valid, but it requires the account's own id in `id`, so sending `restriction: null` is the usual way to make a view account-wide. Any other value, for example "Role" or "Actor", is rejected with a 400 on `restriction.type`. Omitting `type` still raises a server error rather than returning a 400  */
  type: string;
};

/** The writable attributes accepted when updating a view. Every property is optional and anything left out is left unchanged, with the exception of the condition and `output` properties noted below. */
export type ViewUpdateInput = {
  /** Whether the view is displayed. null is accepted and ignored, leaving the current value unchanged */
  active?: boolean | null;
  /** The conditions a ticket must all meet to be included in the view. The whole condition set is replaced, so send every condition you want to keep: sending `all` on its own **also clears the view's `any` conditions**. At least one `all` condition must be on "status", "type", "group_id", "assignee_id", "requester_id", "organization_id", "due_date", "support_type", one of the status duration fields ("OPEN", "PENDING", "HOLD", "CLOSED") or, on accounts with custom statuses, "custom_status_id", otherwise the request fails validation - which is why sending `any` on its own always fails. May also be supplied as `conditions.all`. **null and an empty array are not the same thing here**: null is accepted and ignored, leaving the view's conditions untouched, while `[]` is a real replacement with an empty condition set and fails the validation above. There is no way to clear a view's conditions. A form-urlencoded client may send the array as an indexed hash (`all[0][field]=status`), which is accepted like the JSON array form - also for `any` and the nested `conditions` arrays  */
  all?: (ViewConditionInput)[] | null;
  /** The conditions a ticket must meet at least one of to be included in the view. The whole condition set is replaced, so send every condition you want to keep, together with the `all` conditions. May also be supplied as `conditions.any`. **null and an empty array are not the same thing here**: null is accepted and ignored, leaving the view's conditions untouched, while `[]` replaces the `any` set with an empty one  */
  any?: (ViewConditionInput)[] | null;
  /** An alternative way of supplying `all` and `any`, mirroring the `conditions` object of the response. The top-level `all` and `any` properties take precedence when both forms are sent. Supplying only one of `conditions.all` or `conditions.any` clears the other one. null is accepted and ignored, leaving the view's conditions untouched  */
  conditions?: { all?: (ViewConditionInput)[] | null; any?: (ViewConditionInput)[] | null } | null;
  /** The description of the view. Must not exceed 512 characters. Send null to clear the description */
  description?: string | null;
  /** The columns, grouping and sorting of the view. **This object is not merged into the current one.** Anything you leave out is discarded: only `columns` falls back to the default column set, while `group_by`, `group_order`, `sort_by` and `sort_order` are cleared rather than defaulted. So sending `output` with only `columns` clears the view's grouping and sorting, and sending it with only `group_by` resets the view's columns to the default set. Send the complete `output` object on every update. Leaving it out keeps the view's current output, and so does sending null - an explicit null is accepted but changes nothing on this endpoint, it does not reset the output  */
  output?: ViewOutputInput;
  restriction?: ViewRestrictionInput;
  /** The title of the view. Must not exceed 255 characters */
  title?: string;
};

export type ViewUpdateRequest = {
  view: ViewUpdateInput;
};

export type ViewsCountResponse = {
  count?: { refreshed_at?: string; value?: number };
};

export type ViewsResponse = {
  count?: number;
  next_page?: string | null;
  previous_page?: string | null;
  views?: (ViewObject)[];
};
