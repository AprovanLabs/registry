import type { ApplicationPermissionLevels, BaseGroupCollaborator, BaseIndividualCollaborator, BaseInviteLink, CellValue, Collaborations, DateDependencyMetadata, DateDependencySettings, FieldConfig, FieldType, FieldTypeAndOptions, GroupCollaborator, IndividualCollaborator, InviteLink, Scope, TableConfig, TableModel, Timezone, UserMentioned, WebhooksNotification, WebhooksPayload, WebhooksSpecification, WorkspacePermissionLevels } from "./schemas.js";

export type AirtableClient = {
  /**
   * Lists all webhooks that are registered for a base, along with their statuses.  **Read level permissions are required in order to list webhooks.**
   */
  listWebhooks: (input: {
    baseId: string;
  }) => Promise<{ webhooks: ({ areNotificationsEnabled: boolean; cursorForNextPayload: number; expirationTime?: string; id: string; isHookEnabled: boolean; lastNotificationResult: WebhooksNotification | null; lastSuccessfulNotificationTime: string | null; notificationUrl: string | null; specification: { options: WebhooksSpecification } })[] }>;

  /**
   * Creates a new webhook in the specified base. Payloads may be generated and the notification URL (if given) will get a ping shortly after this completes.  The number of webhooks per base is limited to 10. A single OAuth integration can create up to 2 webhooks per base.  Each webhook created with OAuth or personal access token will expire and be disabled after 7 days. The webhook life can be extended while it is still active by calling [refresh webhook](/api/refresh-a-webhook) or [list webhook payloads](/api/list-webhook-payloads). After a webhook has expired and been disabled, the webhook's metadata and past payloads can be accessed for an additional 7 days.  **Creator level permissions are required in order to register a webhook.**
   */
  createAWebhook: (input: {
    /** An optional url that can receive notification pings. [See notification delivery](/api/webhooks-overview#webhook-notification-delivery). */
    notificationUrl?: string | null;
    /** A JSON object that describe the types of changes the webhook is interested in. */
    specification: { options: WebhooksSpecification };
    baseId: string;
  }) => Promise<{ expirationTime?: string; id: string; macSecretBase64: string }>;

  /**
   * Deletes a webhook.  **Creator level permissions are required in order to delete a webhook.**
   */
  deleteAWebhook: (input: {
    baseId: string;
    webhookId: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Enables or disables notification pings for a webhook. See [notification delivery](/api/webhooks-overview#webhook-notification-delivery).  **Creator level permissions are required in order to enable or disable webhook notification pings.**
   */
  enableDisableWebhookNotifications: (input: {
    enable: boolean;
    baseId: string;
    webhookId: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Enumerate the update messages for a client to consume. Clients should call this after they receive a ping.  The webhook payload format can be found [here](/api/model/webhooks-payload) and uses [V2 cell value format](/api/field-model).  Calling this endpoint will also extend the life of the webhook if it is active with an expiration time. The new expiration time will be 7 days after the list payloads call.
   */
  listWebhookPayloads: (input: {
    baseId: string;
    webhookId: string;
    /** The first time this action is called, the cursor argument may be omitted from the request and will default to 1. After that, cursors should be saved between invocations of this action. When a client receives a ping, it should use the last cursor that this action returned when polling for new payloads, no matter how old that cursor value is. The cursor argument indicates the transaction number of the payload to start listing from. */
    cursor?: number;
    /** If given the limit parameter specifies the maximum number of payloads to return in the response. A maximum of 50 payloads can be returned in a single request. A single payload can contain multiple updates. */
    limit?: number;
  }) => Promise<{ cursor: number; mightHaveMore: boolean; payloads: (WebhooksPayload)[] }>;

  /**
   * Extend the life of a webhook. The new expiration time will be 7 days after the refresh time.  Note that this endpoint only applies to active webhooks with an expiration time.  **Creator level permissions are required in order to refresh a webhook.**
   */
  refreshAWebhook: (input: {
    body?: { [key: string]: unknown };
    baseId: string;
    webhookId: string;
  }) => Promise<{ expirationTime: string | null }>;

  /**
   * Returns the list of bases the token can access, 1000 bases at a time. If there is another page to request, pass the offset as a URL query parameter. (e.g. `?offset=itr23sEjsdfEr3282/appSW9R5uCNmRmfl6`)
   */
  listBases: (input: {
    offset?: string | null;
  }) => Promise<{ bases: ({ id: string; name: string; permissionLevel: "none" | "read" | "comment" | "edit" | "create" | "interfaceOnly" | "permissionSetOnly" })[]; offset?: string }>;

  /**
   * Creates a new base with the provided tables and returns the schema for the newly created base.  Refer to field types for supported field types, the write format for field options, and other specifics for certain field types. Supported field types have a write format shown.  At least one table and field must be specified. The first field in the fields array will be used as the table's primary field and must be a supported primary field type. Fields must have case-insensitive unique names within the table.  A default grid view will be created with all fields visible for each provided table.
   */
  createBase: (input: {
    /** The name for the new base. */
    name: string;
    /** A list of JSON objects representing the tables that will be created along with the base. */
    tables: (TableConfig)[];
    /** The workspace where the base will be created. */
    workspaceId: string;
  }) => Promise<{ id: string; tables: (TableModel)[] }>;

  /**
   * Returns basic information on the base. Does not include deleted collaborators and only include [outstanding](/api/org-management-glossary#outstanding-invite) invites.
   */
  getBaseCollaborators: (input: {
    baseId: string;
    /** If specified, collaborators, interfaces, inviteLinks key, and/or packages will be included in the response object. Otherwise, they will be left out. */
    include?: ("collaborators" | "inviteLinks" | "interfaces" | "packages")[];
  }) => Promise<{ collaborators?: { baseCollaborators: (IndividualCollaborator)[]; workspaceCollaborators: (IndividualCollaborator)[] }; createdTime: string; groupCollaborators?: { baseCollaborators: (GroupCollaborator)[]; workspaceCollaborators: (GroupCollaborator)[] }; id: string; individualCollaborators?: { baseCollaborators: (IndividualCollaborator)[]; workspaceCollaborators: (IndividualCollaborator)[] }; interfaces?: { [key: string]: { createdTime: string; firstPublishTime: string | null; groupCollaborators?: (GroupCollaborator)[]; id: string; individualCollaborators?: (IndividualCollaborator)[]; inviteLinks?: (InviteLink)[]; name: string } | undefined }; inviteLinks?: { baseInviteLinks: (InviteLink)[]; workspaceInviteLinks?: (InviteLink)[] }; name: string; packageInstallations?: ({ id: string; installationType: "application" | "component"; packageId: string; packageReleaseId: string | null })[]; permissionLevel: "none" | "read" | "comment" | "edit" | "create" | "owner"; sensitivityLabel?: { description: string; id: string; name: string }; workspaceId: string }>;

  /**
   * Deletes the specified base. Deleted bases can be restored by workspace owners from the Trash UI, up to the workspace's billing plan retention period.
   */
  deleteBase: (input: {
    baseId: string;
  }) => Promise<{ deleted: boolean; id: string }>;

  /**
   * Lists basic information of base block installations.
   */
  listBlockInstallations: (input: {
    baseId: string;
  }) => Promise<({ blockId: string; blockSlug?: string; createdByUserId: string; createdTime: string; id: string; state: "enabled" | "disabled" })[]>;

  /**
   * Manages block installation state.
   */
  manageBlockInstallation: (input: {
    state: "enabled" | "disabled";
    baseId: string;
    blockInstallationId: string;
  }) => Promise<undefined>;

  /**
   * A deleted block installation is recoverable.
   */
  deleteBlockInstallation: (input: {
    baseId: string;
    blockInstallationId: string;
  }) => Promise<null>;

  /**
   * Add a new base collaborator. Despite the name, this route currently only supports adding one collaborator at a time.
   */
  addBaseCollaborator: (input: {
    /** This endpoint accepts two types of collaborators: **individual user** and **group**. */
    collaborators: ({ permissionLevel: ApplicationPermissionLevels; user: { id: string } } | { group: { id: string }; permissionLevel: ApplicationPermissionLevels })[];
    baseId: string;
  }) => Promise<undefined>;

  /**
   * Updates the permission level of a collaborator on a base.
   */
  updateCollaboratorBasePermission: (input: {
    permissionLevel: ApplicationPermissionLevels;
    baseId: string;
    userOrGroupId: string;
  }) => Promise<undefined>;

  /**
   * Delete a base collaborator.
   */
  deleteBaseCollaborator: (input: {
    baseId: string;
    userOrGroupId: string;
  }) => Promise<undefined>;

  /**
   * Returns general information about the interface. Does not include deleted collaborators and only includes [outstanding](/api/org-management-glossary#outstanding-invite) invites.  `pageBundleId` is the ID of the interface and can be found in the [`interfaces`](/api/get-base-collaborators#response-interfaces) object returned by the [get base collaborators](/api/get-base-collaborators) endpoint.
   */
  getInterface: (input: {
    baseId: string;
    pageBundleId: string;
    include?: ("collaborators" | "inviteLinks")[];
  }) => Promise<{ baseId: string; createdTime: string; groupCollaborators?: { baseCollaborators: (GroupCollaborator)[]; interfaceCollaborators: (GroupCollaborator)[]; workspaceCollaborators: (GroupCollaborator)[] }; id: string; individualCollaborators?: { baseCollaborators: (IndividualCollaborator)[]; interfaceCollaborators: (IndividualCollaborator)[]; workspaceCollaborators: (IndividualCollaborator)[] }; inviteLinks?: (InviteLink)[]; name: string; permissionLevel: "none" | "read" | "comment" | "edit" | "create" | "owner" }>;

  /**
   * Use this to add a collaborator to an interface.
   */
  addInterfaceCollaborator: (input: {
    /** This endpoint accepts two types of collaborators: **individual user** and **group**. This route currently supports adding only one collaborator at a time. */
    collaborators: ({ group?: unknown; permissionLevel: "read" | "comment" | "edit"; user: { id: string } } | { group: { id: string }; permissionLevel: "read" | "comment" | "edit"; user?: unknown })[];
    baseId: string;
    pageBundleId: string;
  }) => Promise<undefined>;

  /**
   * Use this to update permissions for an interface-only collaborator.
   */
  updateInterfaceCollaborator: (input: {
    permissionLevel: "read" | "comment" | "edit";
    baseId: string;
    pageBundleId: string;
    userOrGroupId: string;
  }) => Promise<undefined>;

  /**
   * Delete an interface collaborator. Requires base collaborator access to remove others, but can be used to remove yourself even with interface-only collaborator access.
   */
  deleteInterfaceCollaborator: (input: {
    baseId: string;
    pageBundleId: string;
    userOrGroupId: string;
  }) => Promise<undefined>;

  /**
   * Delete an interface invite.  The invite must be [outstanding](/api/org-management-glossary#outstanding-invite).
   */
  deleteInterfaceInvite: (input: {
    baseId: string;
    pageBundleId: string;
    inviteId: string;
  }) => Promise<undefined>;

  /**
   * Use this to add external users to an interface through the base's portal. The base must have a portal enabled. Collaborators that cannot be added are returned in errors, and the rest are still added. Portal collaborators share the base's 5,000 collaborator limit with non-portal collaborators and pending invites. A request that would exceed this limit fails with TOO_MANY_PORTAL_COLLABORATORS_IN_BASE, and no collaborators are added.
   */
  addInterfacePortalCollaborators: (input: {
    /** Portal collaborators are external users, identified by email. They do not need an existing Airtable account: users without an account, or with an unverified email, receive an invite. Up to 100 collaborators can be provided, all with the same permission level. Send collaborators with different permission levels in separate requests. */
    collaborators: ({ email: string; permissionLevel: "read" | "comment" | "edit" })[];
    baseId: string;
    pageBundleId: string;
  }) => Promise<{ addedCollaborators: ({ email: string; permissionLevel: "read" | "comment" | "edit" })[]; errors: ({ email: string; message: string; type: "DUPLICATE" | "EMAIL_NOT_EXTERNAL" | "USER_ALREADY_HAS_NON_PORTAL_ACCESS" | "USER_ALREADY_BILLABLE_ON_ANOTHER_PORTAL" })[]; portalSeats: { assignedSeatCount: number; purchasedSeatCount: number } | null; warnings: ({ message: string; type: string })[] }>;

  /**
   * Use this to change the permission level of a user who has access to an interface through the base's portal.
   */
  updateInterfacePortalCollaborator: (input: {
    permissionLevel: "read" | "comment" | "edit";
    baseId: string;
    pageBundleId: string;
    collaboratorId: string;
  }) => Promise<undefined>;

  /**
   * Use this to remove a user's access to an interface through the base's portal, or to cancel a pending portal invite to it. Removing a user also cancels their pending portal invites to the interface. Access to other interfaces is unaffected.
   */
  deleteInterfacePortalCollaborator: (input: {
    baseId: string;
    pageBundleId: string;
    collaboratorId: string;
  }) => Promise<{ hasRemainingPortalAccess: boolean }>;

  /**
   * Delete a base invite.  The invite must be [outstanding](/api/org-management-glossary#outstanding-invite).
   */
  deleteBaseInvite: (input: {
    baseId: string;
    inviteId: string;
  }) => Promise<undefined>;

  /**
   * Lists the users who can access interfaces through the base's portal, with the interfaces each one can access and their license type, and the pending portal invites.
   */
  listBasePortalCollaborators: (input: {
    baseId: string;
  }) => Promise<{ pendingInvites: ({ createdTime: string; interfaceId: string; inviteId: string; invitedEmail: string; permissionLevel: "none" | "read" | "comment" | "edit" | "create" | "owner"; referredByUserId: string })[]; portalCollaborators: ({ email: string; interfaces: ({ createdTime: string; grantedByUserId: string; interfaceId: string; permissionLevel: "read" | "comment" | "edit" })[]; licenseType: "editor" | "contributor" | "builder" | "viewer" | "viewerRestricted" | "portalEditor" | "none" | null; userId: string })[] }>;

  /**
   * Use this to remove a user's access to every interface they can access through the base's portal, like removing them from the portal in the interface's Manage access dialog, or to cancel a pending portal invite. Removing a user also cancels their pending portal invites to the base's interfaces.
   */
  deleteBasePortalCollaborator: (input: {
    baseId: string;
    collaboratorId: string;
  }) => Promise<{ hasRemainingPortalAccess: boolean }>;

  /**
   * Lists basic information of base shares.
   */
  listShares: (input: {
    baseId: string;
  }) => Promise<{ shares: ({ blockInstallationId?: string; canBeSynced?: boolean; createdByUserId: string; createdTime: string; effectiveEmailDomainAllowList?: (string)[]; isPasswordProtected: boolean; restrictedToEmailDomains: (string)[]; restrictedToEnterpriseMembers: boolean; shareId: string; shareTokenPrefix: string; state: "enabled" | "disabled"; type: "base" | "view" | "blockInstallation"; viewId?: string })[] }>;

  /**
   * Manages share state.
   */
  manageShare: (input: {
    /** When _enabling_ a share a user is subject to [sharing restrictions](https://support.airtable.com/docs/workspace-sharing-restrictions). These restrictions are not applicable when disabling a share. */
    state: "enabled" | "disabled";
    baseId: string;
    shareId: string;
  }) => Promise<undefined>;

  /**
   * **WARNING:** Hard deleted share is NOT recoverable!!!
   */
  deleteShare: (input: {
    baseId: string;
    shareId: string;
  }) => Promise<undefined>;

  /**
   * Returns the schema of the tables in the specified base.
   */
  listTables: (input: {
    baseId: string;
    /** If specified, additional fields to include in the `views` object response; currently, this list only allows a single literal value `visibleFieldIds` (for views of type `grid` only) */
    include?: (string)[];
  }) => Promise<{ tables: (TableModel)[] }>;

  /**
   * Creates a new table and returns the schema for the newly created table.  Refer to [field types](/api/model/field-type) for supported field types, the write format for field options, and other specifics for certain field types. Supported field types have a write format shown.  At least one field must be specified. The first field in the fields array will be used as the table's primary field and must be a supported primary field type. Fields must have case-insensitive unique names within the table.  A default grid view will be created with all fields visible.
   */
  createTable: (input: {
    /** The description for the table (optional). If present, must be a non-empty string no longer than 20,000 characters. */
    description?: string;
    /** A list of JSON objects representing the fields in the table. Refer to [field types](/api/model/field-type) for supported field types, the write format for field options, and other specifics for certain field types. */
    fields: (FieldConfig)[];
    /** The name for the table. */
    name: string;
    baseId: string;
  }) => Promise<TableModel>;

  /**
   * Updates the name, description, and/or date dependency settings of a table.
   */
  updateTable: (input: {
    /** The date dependency settings for the table (optional). */
    dateDependencySettings?: DateDependencySettings;
    /** The new description for the table (optional). If present, must be a string no longer than 20,000 characters. */
    description?: string;
    /** The new name for the table (optional). */
    name?: string;
    baseId: string;
    tableIdOrName: string;
  }) => Promise<{ dateDependencySettings?: DateDependencySettings; description?: string; fields: ({ description?: string; id: string; name: string; options?: unknown; type?: FieldType })[]; id: string; name: string; primaryFieldId: string; views: ({ id: string; name: string; type: "grid" | "form" | "calendar" | "gallery" | "kanban" | "timeline" | "block"; visibleFieldIds?: (string)[] })[] }>;

  /**
   * Creates a new column and returns the schema for the newly created column.  Refer to field types for supported [field types](/api/model/field-type), the write format for field options, and other specifics for certain field types. Supported field types have a write format shown.
   */
  createField: (input: {
    /** This identical to Field type and options, with an additional `name` and `description` property on all types */
    body?: { description?: string; name: string; type: string } | { description?: string; name: string; type: string } | { description?: string; name: string; type: string } | { description?: string; name: string; options: { color: "greenBright" | "tealBright" | "cyanBright" | "blueBright" | "purpleBright" | "pinkBright" | "redBright" | "orangeBright" | "yellowBright" | "grayBright"; icon: "check" | "xCheckbox" | "star" | "heart" | "thumbsUp" | "flag" | "dot" }; type: string } | { description?: string; name: string; type: string } | { description?: string; name: string; options: { result?: { options: { dateFormat: { format: "l" | "LL" | "M/D/YYYY" | "D/M/YYYY" | "YYYY-MM-DD"; name: "local" | "friendly" | "us" | "european" | "iso" } }; type: string } | { options: { dateFormat: { format: "l" | "LL" | "M/D/YYYY" | "D/M/YYYY" | "YYYY-MM-DD"; name: "local" | "friendly" | "us" | "european" | "iso" }; timeFormat: { format: "h:mma" | "HH:mm"; name: "12hour" | "24hour" }; timeZone: Timezone }; type: string } }; type: string } | { description?: string; name: string; options: { isValid: boolean; recordLinkFieldId?: string | null }; type: string } | { description?: string; name: string; options: { formula: string; isValid: boolean; referencedFieldIds: (string)[] | null; result: FieldTypeAndOptions | null }; type: string } | { description?: string; name: string; options: { isValid: boolean; referencedFieldIds: (string)[] | null; result: { options: { dateFormat: { format: "l" | "LL" | "M/D/YYYY" | "D/M/YYYY" | "YYYY-MM-DD"; name: "local" | "friendly" | "us" | "european" | "iso" } }; type: string } | { options: { dateFormat: { format: "l" | "LL" | "M/D/YYYY" | "D/M/YYYY" | "YYYY-MM-DD"; name: "local" | "friendly" | "us" | "european" | "iso" }; timeFormat: { format: "h:mma" | "HH:mm"; name: "12hour" | "24hour" }; timeZone: Timezone }; type: string } | null }; type: string } | { description?: string; name: string; type: string } | { description?: string; name: string; options: { fieldIdInLinkedTable: string | null; isValid: boolean; recordLinkFieldId: string | null; result: FieldTypeAndOptions | null }; type: string } | { description?: string; name: string; options: { precision: number }; type: string } | { description?: string; name: string; options: { precision: number }; type: string } | { description?: string; name: string; options: { precision: number; symbol: string }; type: string } | { description?: string; name: string; options: { durationFormat: "h:mm" | "h:mm:ss" | "h:mm:ss.S" | "h:mm:ss.SS" | "h:mm:ss.SSS" }; type: string } | { description?: string; name: string; type: string } | { description?: string; name: string; type: string } | { description?: string; name: string; options: { color: "yellowBright" | "orangeBright" | "redBright" | "pinkBright" | "purpleBright" | "blueBright" | "cyanBright" | "tealBright" | "greenBright" | "grayBright"; icon: "star" | "heart" | "thumbsUp" | "flag" | "dot"; max: number }; type: string } | { description?: string; name: string; type: string } | { description?: string; name: string; options: { fieldIdInLinkedTable?: string; isValid?: boolean; recordLinkFieldId?: string; referencedFieldIds?: (string)[]; result?: FieldTypeAndOptions | null }; type: string } | { description?: string; name: string; type: string } | { description?: string; name: string; type: string } | { description?: string; name: string; type: string } | { description?: string; name: string; options: { choices: ({ color?: string; id: string; name: string })[] }; type: string } | { description?: string; name: string; options: { prompt?: (string | { field: { fieldId: string } })[]; referencedFieldIds?: (string)[] }; type: string } | { description?: string; name: string; options: { linkedTableId: string; viewIdForRecordSelection?: string }; type: string } | { description?: string; name: string; options: { choices: ({ color?: string; id?: string; name: string })[] }; type: string } | { description?: string; name: string; options: { choices: ({ color?: string; id?: string; name: string })[] }; type: string } | { description?: string; name: string; options?: { [key: string]: unknown }; type: string } | { description?: string; name: string; options?: { [key: string]: unknown }; type: string } | { description?: string; name: string; options: { dateFormat: { format?: "l" | "LL" | "M/D/YYYY" | "D/M/YYYY" | "YYYY-MM-DD"; name: "local" | "friendly" | "us" | "european" | "iso" } }; type: string } | { description?: string; name: string; options: { dateFormat: { format?: "l" | "LL" | "M/D/YYYY" | "D/M/YYYY" | "YYYY-MM-DD"; name: "local" | "friendly" | "us" | "european" | "iso" }; timeFormat: { format?: "h:mma" | "HH:mm"; name: "12hour" | "24hour" }; timeZone: Timezone }; type: string } | { description?: string; name: string; type: string } | { description?: string; name: string; options: { formula: string }; type: string } | { description?: string; name: string; options: { recordLinkFieldId: string }; type: string } | { description?: string; name: string; options: { fieldIdInLinkedTable: string; recordLinkFieldId: string }; type: string } | { description?: string; name: string; options: { fieldIdInLinkedTable: string; formula: string; recordLinkFieldId: string }; type: string } | { description?: string; name: string; type: string } | { description?: string; name: string; options?: { referencedFieldIds?: (string)[] }; type: string } | { description?: string; name: string; type: string } | { description?: string; name: string; options?: { referencedFieldIds?: (string)[] }; type: string };
    baseId: string;
    tableId: string;
  }) => Promise<{ description?: string; id: string; name: string; options?: unknown; type?: FieldType }>;

  /**
   * Updates the name, description, and/or options of a field. At least one must be specified.
   */
  updateField: (input: {
    /** The new description for the field (optional). If present, must be a string no longer than 20,000 characters. */
    description?: string;
    /** The new name for the field (optional). */
    name?: string;
    /** Type-specific field options to update. */
    options?: { formula?: string };
    baseId: string;
    tableId: string;
    columnId: string;
  }) => Promise<{ description?: string; id: string; name: string; options?: unknown; type?: FieldType }>;

  /**
   * Lists basic information of base views.
   */
  listViews: (input: {
    baseId: string;
    /** If specified, additional fields to include in the `views` object response; currently, this list only allows a single literal value `visibleFieldIds` (for views of type `grid` only) */
    include?: (string)[];
  }) => Promise<{ views: ({ id: string; name: string; personalForUserId?: string; type: "grid" | "form" | "calendar" | "gallery" | "kanban" | "timeline" | "block"; visibleFieldIds?: (string)[] })[] }>;

  /**
   * Get basic information of base view.
   */
  getViewMetadata: (input: {
    baseId: string;
    viewId: string;
    /** If specified, additional fields to include in the `views` object response; currently, this list only allows a single literal value `visibleFieldIds` (for views of type `grid` only) */
    include?: (string)[];
  }) => Promise<{ id: string; name: string; personalForUserId?: string; type: "grid" | "form" | "calendar" | "gallery" | "kanban" | "timeline" | "block"; visibleFieldIds?: (string)[] }>;

  /**
   * Delete a view.
   */
  deleteView: (input: {
    baseId: string;
    viewId: string;
  }) => Promise<null>;

  /**
   * Returns basic information relevant to the user group.
   */
  getUserGroup: (input: {
    groupId: string;
    /** If specified, collaborations key will be included in the response object. Otherwise it will be left out. You must be a group member or enterprise admin to view this information. */
    include?: (string)[];
  }) => Promise<{ collaborations?: Collaborations; createdTime: string; enterpriseAccountId: string; id: string; mappedUserLicenseType?: "editor" | "contributor" | "builder" | "viewer" | "viewerRestricted" | "portalEditor" | "none"; members: ({ createdTime: string; email: string; firstName: string | null; lastName: string | null; role: "manager" | "member"; userId: string })[]; name: string; updatedTime: string }>;

  /**
   * Retrieve the user's ID. For OAuth access tokens, the scopes associated with the token used are also returned. For tokens with the `user.email:read` scope, the user's email is also returned.
   */
  whoami: () => Promise<{ email?: string; id: string; scopes?: (Scope)[] }>;

  /**
   * Creates a new workspace with the provided name within the specified enterprise account and returns the workspace id. The requesting user must be an active effective admin of the enterprise account; the created workspace's owner will be the user who makes the request.
   */
  createWorkspace: (input: {
    /** The enterprise account that the workspace will be created in. */
    enterpriseAccountId: string;
    /** Name of the workspace to be created. */
    name: string;
  }) => Promise<{ id: string }>;

  /**
   * Returns basic information on the workspace. Does not include deleted collaborators and only include [outstanding](/api/org-management-glossary#outstanding-invite) invites.
   */
  getWorkspaceCollaborators: (input: {
    workspaceId: string;
    /** If specified, collaborators or inviteLinks key will be included in the response object. Otherwise they will be left out. */
    include?: ("collaborators" | "inviteLinks")[];
  }) => Promise<{ baseIds: (string)[]; collaborators?: { baseCollaborators: (BaseIndividualCollaborator)[]; workspaceCollaborators: (IndividualCollaborator)[] }; createdTime: string; groupCollaborators?: { baseCollaborators: (BaseGroupCollaborator)[]; workspaceCollaborators: (GroupCollaborator)[] }; id: string; individualCollaborators?: { baseCollaborators: (BaseIndividualCollaborator)[]; workspaceCollaborators: (IndividualCollaborator)[] }; inviteLinks?: { baseInviteLinks: (BaseInviteLink)[]; workspaceInviteLinks: (InviteLink)[] }; name: string; workspaceRestrictions: { inviteCreationRestriction: "unrestricted" | "onlyOwners"; shareCreationRestriction: "unrestricted" | "onlyOwners" } }>;

  /**
   * Deletes the specified workspace.  Deleted workspaces can be restored by workspace owners from the Trash UI, up to the workspace's billing plan retention period.  **WARNING:** If the API user is not currently a workspace owner (one example where this can happen is if the API user is an enterprise admin), the workspace will not show up in the user's Trash.  **WARNING:** Any bases in the deleted workspace will no longer be accessible, be sure to double check whether there are any actively used bases before proceeding with workspace deletion. If you want to retain access to these bases, you should transfer the bases to another workspace before deleting the workspace.
   */
  deleteWorkspace: (input: {
    workspaceId: string;
  }) => Promise<{ deleted: boolean; id: string }>;

  /**
   * Add a new workspace collaborator. Despite the name, this route currently only supports adding one collaborator at a time.
   */
  addWorkspaceCollaborator: (input: {
    /** This endpoint accepts two types of collaborators: **individual user** and **group**. */
    collaborators: ({ permissionLevel: WorkspacePermissionLevels; user: { id: string } } | { group: { id: string }; permissionLevel: WorkspacePermissionLevels })[];
    workspaceId: string;
  }) => Promise<undefined>;

  /**
   * Updates the permission level of a collaborator on a workspace.
   */
  updateWorkspaceCollaborator: (input: {
    permissionLevel: WorkspacePermissionLevels;
    workspaceId: string;
    userOrGroupId: string;
  }) => Promise<undefined>;

  /**
   * Delete a workspace collaborator.
   */
  deleteWorkspaceCollaborator: (input: {
    workspaceId: string;
    userOrGroupId: string;
  }) => Promise<undefined>;

  /**
   * Delete a workspace invite.
   */
  deleteWorkspaceInvite: (input: {
    workspaceId: string;
    inviteId: string;
  }) => Promise<undefined>;

  /**
   * Move a base between two workspaces owned by the enterprise.
   */
  moveBase: (input: {
    /** ID of the base to be moved */
    baseId: string;
    /** The desired index for the base in the target workspace's base order (optional). If provided, targetIndex must be a number between 0 (beginning of the list) and the number of bases in the target workspace (end of the list). If targetIndex is not provided, the base will be moved to the end of the list of bases in the target workspace. */
    targetIndex?: number;
    /** ID of the target workspace of the move. I.e. the workspace that the base will belong to once the move is complete. The target workspace must be in the same enterprise account as the source workspace. */
    targetWorkspaceId: string;
    workspaceId: string;
  }) => Promise<null>;

  /**
   * Update [sharing restrictions settings](https://support.airtable.com/docs/workspace-sharing-restrictions) for the workspace.
   */
  updateWorkspaceRestrictions: (input: {
    inviteCreationRestriction?: "unrestricted" | "onlyOwners";
    shareCreationRestriction?: "unrestricted" | "onlyOwners";
    workspaceId: string;
  }) => Promise<undefined>;

  /**
   * List records in a table. Note that table names and table ids can be used interchangeably. We recommend using table IDs so you don't need to modify your API request when your table name changes.  The server returns one page of records at a time. Each page will contain **pageSize** records, which is 100 by default. If there are more records, the response will contain an **offset**. To fetch the next page of records, include **offset** in the next request's parameters. Pagination will stop when you've reached the end of your table. If the **maxRecords** parameter is passed, pagination will stop once you've reached this maximum.  Returned records do not include any fields with "empty" values, e.g. **""**, **[]**, or **false**.  You can filter, sort, and format the results with query parameters. Note that these parameters need to be URL encoded. You can use our [API URL encoder tool](https://codepen.io/airtable/pen/MeXqOg) to help with this. If you are using a helper library like [Airtable.js](https://github.com/Airtable/airtable.js), these parameters will be automatically encoded.  **Note** Airtable's API only accepts request with a URL shorter than 16,000 characters. Encoded formulas may cause your requests to exceed this limit. To fix this issue you can instead make a POST request to `/v0/{baseId}/{tableIdOrName}/listRecords` while passing the parameters within the body of the request instead of the query parameters.
   */
  listRecords: (input: {
    baseId: string;
    tableIdOrName: string;
    /** The [time zone](https://support.airtable.com/docs/supported-timezones-for-set-timezone) that should be used to format dates when using `string` as the `cellFormat`. This parameter is required when using `string` as the `cellFormat`. */
    timeZone?: Timezone;
    /** The [user locale](https://support.airtable.com/docs/supported-locale-modifiers-for-set-locale) that should be used to format dates when using `string` as the `cellFormat`. This parameter is required when using `string` as the `cellFormat`. */
    userLocale?: string;
    /** The number of records returned in each request. Must be less than or equal to 100. Default is 100. */
    pageSize?: number | null;
    /** The maximum total number of records that will be returned in your requests. If this value is larger than **pageSize** (which is 100 by default), you may have to load multiple pages to reach this total. */
    maxRecords?: number | null;
    /** To fetch the next page of records, include offset from the previous request in the next request's parameters. */
    offset?: string | null;
    /** The name or ID of a view in the table. If set, only the records in that view will be returned. The records will be sorted according to the order of the view unless the **sort** parameter is included, which overrides that order. Fields hidden in this view will be returned in the results. To only return a subset of fields, use the **fields** parameter. */
    view?: string | string | null;
    /** A list of sort objects that specifies how the records will be ordered. Each sort object must have a **field** key specifying the name of the field to sort on, and an optional **direction** key that is either **"asc"** or **"desc"**. The default direction is **"asc"**.  The **sort** parameter overrides the sorting of the view specified in the **view** parameter. If neither the **sort** nor the **view** parameter is included, the order of records is arbitrary. */
    sort?: ({ direction?: "asc" | "desc" | null; field: string })[] | null;
    /** A [formula](https://support.airtable.com/docs/formula-field-reference) used to filter records. The formula will be evaluated for each record, and if the result is not **0**, **false**, **""**, **NaN**, **[]**, or **#Error!** the record will be included in the response. We recommend testing your formula in the Formula field UI before using it in your API request.  If combined with the **view** parameter, only records in that view which satisfy the formula will be returned.  The formula must be encoded first before passing it as a value. You can use [this tool](https://codepen.io/airtable/full/MeXqOg) to not only encode the formula but also create the entire url you need.  Formulas can use field names or field IDs inside the formula.  **Note** Airtable's API only accepts request with a URL shorter than 16,000 characters. Encoded formulas may cause your requests to exceed this limit. To fix this issue you can instead make a POST request to `/v0/{baseId}/{tableIdOrName}/listRecords` while passing the parameters within the body of the request instead of the query parameters. */
    filterByFormula?: string | null;
    /** The format that should be used for cell values. Supported values are: - **json**: cells will be formatted as JSON, depending on the field type. - **string**: cells will be formatted as user-facing strings, regardless of the field type. The **timeZone** and **userLocale** parameters are required when using **string** as the **cellFormat**.  **Note**: You should not rely on the format of these strings, as it is subject to change.  The default is **json**. */
    cellFormat?: "json" | "string" | null;
    /** Only data for fields whose names or IDs are in this list will be included in the result. If you don't need every field, you can use this parameter to reduce the amount of data transferred.  **Note** Airtable's API only accepts request with a URL shorter than 16,000 characters. Encoded formulas may cause your requests to exceed this limit. To fix this issue you can instead make a POST request to `/v0/{baseId}/{tableIdOrName}/listRecords` while passing the parameters within the body of the request instead of the query parameters. */
    fields?: (string)[] | null;
    /** An optional boolean value that lets you return field objects where the key is the field id.  This defaults to **false**, which returns field objects where the key is the field name. */
    returnFieldsByFieldId?: boolean | null;
    /** An optional boolean value that returns linked record cell values as objects instead of record IDs.  When `true`, all linked record fields return an array of objects with an `id` property. Linked record fields configured for date dependencies include an optional `dateDependencyMetadata` object with `dependencyType` and `buffer` fields (when date dependencies are configured in fixed mode). When `false` or unset, linked record fields return an array of record ID strings.  This defaults to `false`. */
    includeDateDependencyMetadata?: boolean | null;
    /** An optional field that, if specified, includes **commentCount** on each record returned. */
    recordMetadata?: (string)[];
  }) => Promise<{ offset?: string; records: ({ commentCount?: number; createdTime: string; fields: { [key: string]: CellValue | undefined }; id: string })[] }>;

  /**
   * Creates multiple records. Note that table names and table ids can be used interchangeably. We recommend using table IDs so you don't need to modify your API request when your table name changes.  Your request body should include an array of record objects. Each of these objects should have one key whose value is an inner object containing your record's cell values, keyed by either field name or field id.  Returns a unique array of the newly created record ids if the call succeeds.  You can also include a single record object at the top level.  ### Response fields Create responses include the full created record — `id`, `createdTime`, and every field, including computed fields you didn't write.
   */
  createRecord: (input: {
    /** Create **a single** record */
    fields?: { [key: string]: CellValue | undefined } | null;
    /** Create **multiple** records  Pass in multiple records to create multiple in one request */
    records?: ({ fields: { [key: string]: CellValue | undefined } })[] | null;
    /** An optional boolean value that lets you return field objects keyed by the field id.  This defaults to `false`, which returns field objects where the key is the field name. */
    returnFieldsByFieldId?: boolean | null;
    /** The Airtable API will perform best-effort automatic data conversion from string values if the typecast parameter is passed in. Automatic conversion is disabled by default to ensure data integrity, but it may be helpful for integrating with 3rd party data sources. */
    typecast?: boolean | null;
    baseId: string;
    tableIdOrName: string;
  }) => Promise<{ details?: { message: "partialSuccess" | "cellsRedactedDueToLimitedPermissions"; reasons: ("attachmentsFailedUploading" | "attachmentUploadRateIsTooHigh" | "restrictedPermissions")[] }; records: ({ createdTime: string; fields: { [key: string]: CellValue | undefined }; id: string })[] } | { createdTime: string; details?: { message: "partialSuccess" | "cellsRedactedDueToLimitedPermissions"; reasons: ("attachmentsFailedUploading" | "attachmentUploadRateIsTooHigh" | "restrictedPermissions")[] }; fields: { [key: string]: CellValue | undefined }; id: string }>;

  /**
   * Updates records, or upserts them when `performUpsert` is set (see below).  The URL path accepts both table names and table IDs. We recommend using table IDs so you don't need to modify your API request when your table name changes.  A `PATCH` request will only update the fields included in the request. Fields not included in the request will be unchanged. A `PUT` request will perform a destructive update and clear all unincluded cell values.  ### Upserts Set the `performUpsert` property in your request to enable upsert behavior. When upserting is enabled, the `id` property of records becomes optional. Records that do not include `id` will use the fields chosen by [`fieldsToMergeOn`](/api/update-multiple-records#request-performupsert-fieldstomergeon) as an external ID to match with existing records.  * If zero matches are found, a new record will be created. * If one match is found, that record will be updated. * If multiple matches are found, the request will fail.  Records that include `id` will ignore `fieldsToMergeOn` and behave as normal updates. If no record with the given `id` exists, the request will fail and will not create a new record. The API response for upsert requests will additionally include `updatedRecords` and `createdRecords` arrays, indicating which records in the `records` array already existed and were updated, or did not exist and were created, respectively.  Airtable reserves the right to throttle upsert requests differently from the [standard rate limit throttling policy](https://airtable.com/developers/web/api/rate-limits).  ### Response fields If your token has the `data.records:write` scope but not `data.records:read`, the returned records only include the fields you wrote in the request, with their updated values. Other fields are left out of `fields`. A missing field doesn't mean the cell is empty. This also applies to records created by an upsert.  ### Typecasting Set the `typecast` parameter to `true` to enable typecasting. When typecasting is enabled, Airtable will try to convert string values in a record's `fields` object to the appropriate cell value. This conversion is only performed on a best-effort basis. Typecasting is disabled by default to ensure your data's integrity, but it may be helpful when integrating with third-party services.
   */
  updateRecords: (input: {
    /** Enables upsert behavior when set.  **fieldsToMergeOn** will be used as an external ID to match records for updates. For records where no match is found, a new Airtable record will be created. */
    performUpsert?: { fieldsToMergeOn: (string)[] } | null;
    records: ({ fields: { [key: string]: CellValue | undefined }; id?: string })[];
    /** If set to `true`, records in the API response will key the **fields** object by field ID.  Defaults to `false` when unset, which returns **fields** objects keyed by field name. */
    returnFieldsByFieldId?: boolean | null;
    /** If set to `true`, Airtable will try to convert string values into the appropriate cell value. This conversion is only performed on a best-effort basis. To ensure your data's integrity, this should only be used when necessary.  Defaults to `false` when unset. */
    typecast?: boolean | null;
    baseId: string;
    tableIdOrName: string;
  }) => Promise<{ details?: { message: "partialSuccess" | "cellsRedactedDueToLimitedPermissions"; reasons: ("attachmentsFailedUploading" | "attachmentUploadRateIsTooHigh" | "restrictedPermissions")[] }; records: ({ createdTime: string; fields: { [key: string]: CellValue | undefined }; id: string })[] } | { createdRecords: (string)[]; details?: { message: "partialSuccess" | "cellsRedactedDueToLimitedPermissions"; reasons: ("attachmentsFailedUploading" | "attachmentUploadRateIsTooHigh" | "restrictedPermissions")[] }; records: ({ createdTime: string; fields: { [key: string]: CellValue | undefined }; id: string })[]; updatedRecords: (string)[] }>;

  /**
   * Deletes records given an array of record ids
   */
  deleteRecords: (input: {
    baseId: string;
    tableIdOrName: string;
    /** The recordIds of each record to be deleted. */
    records?: (string)[];
  }) => Promise<{ records: ({ deleted: boolean; id: string })[] }>;

  /**
   * Syncs raw CSV data into a Sync API table. You must first set up a sync from a base (instructions in this [support article](https://support.airtable.com/docs/airtable-sync-integration-api-endpoint)). The **apiEndpointSyncId** in the path parameters can be found in the setup flow when creating a new Sync API table, or from the synced table settings.  The CSV data can contain up to 10k rows, 500 columns, and the HTTP request's size is limited to 2 MB.  Up to 10k rows will be synced per sync run. If you send two requests that each contain a CSV with 10k rows before a sync run occurs, then only 10k rows will be synced.  There is a rate limit of 20 requests, per 5 minutes, per base for this endpoint.
   */
  postSyncApiEndpoint: (input: {
    body?: { [key: string]: unknown };
    baseId: string;
    tableIdOrName: string;
    apiEndpointSyncId: string;
  }) => Promise<{ success: boolean }>;

  /**
   * Retrieve a single record. Any "empty" fields (e.g. **""**, **[]**, or **false**) in the record will not be returned.  **Note** If we can't locate the record on a given table, the request will fallback to a base wide search and will still return the record if the Record ID is valid and the record is located within the same base.
   */
  getRecord: (input: {
    baseId: string;
    tableIdOrName: string;
    recordId: string;
    /** The format that should be used for cell values. Supported values are:   - `json:` cells will be formatted as JSON, depending on the field type.  - `string:` cells will be formatted as user-facing strings, regardless of the field type. The `timeZone` and `userLocale` parameters are required when using `string` as the `cellFormat`.  **Note:** You should not rely on the format of these strings, as it is subject to change.  The default is `json`. */
    cellFormat?: "json" | "string" | null;
    /** An optional boolean value that lets you return field objects where the key is the field id.  This defaults to `false`, which returns field objects where the key is the field name. */
    returnFieldsByFieldId?: boolean | null;
    /** An optional boolean value that returns linked record cell values as objects instead of record IDs.  When `true`, all linked record fields return an array of objects with an `id` property. Linked record fields configured for date dependencies include an optional `dateDependencyMetadata` object with `dependencyType` and `buffer` fields (when date dependencies are configured in fixed mode). When `false` or unset, linked record fields return an array of record ID strings.  This defaults to `false`. */
    includeDateDependencyMetadata?: boolean | null;
  }) => Promise<{ createdTime: string; fields: { [key: string]: CellValue | undefined }; id: string }>;

  /**
   * Updates a single record. Any unspecified fields are **not updated**. Table names and table ids can be used interchangeably. We recommend using table IDs so you don't need to modify your API request when your table name changes.  Your request body should include a **fields** property whose value is an object containing your record's cell values, keyed by either field name or field id.  Automatic data conversion for update actions can be enabled via **typecast** parameter. The Airtable API will perform best-effort automatic data conversion from string values if the **typecast** parameter is passed in. Automatic conversion is disabled by default to ensure data integrity, but it may be helpful for integrating with 3rd party data sources.
   */
  replaceRecord: (input: {
    fields: { [key: string]: unknown };
    /** An optional boolean value that lets you return field objects keyed by the field id.  This defaults to `false`, which returns field objects where the key is the field name. */
    returnFieldsByFieldId?: boolean | null;
    /** The Airtable API will perform best-effort automatic data conversion from string values if the typecast parameter is passed in. Automatic conversion is disabled by default to ensure data integrity, but it may be helpful for integrating with 3rd party data sources. */
    typecast?: boolean | null;
    baseId: string;
    tableIdOrName: string;
    recordId: string;
  }) => Promise<{ createdTime: string; details?: { message: "partialSuccess" | "cellsRedactedDueToLimitedPermissions"; reasons: ("attachmentsFailedUploading" | "attachmentUploadRateIsTooHigh" | "restrictedPermissions")[] }; fields: { [key: string]: CellValue | undefined }; id: string }>;

  /**
   * Updates a single record. Table names and table ids can be used interchangeably. We recommend using table IDs so you don't need to modify your API request when your table name changes. A **PATCH** request will only update the fields you specify, leaving the rest as they were. A **PUT** request will perform a destructive update and clear all unspecified cell values.  Your request body should include a **fields** property whose value is an object containing your record's cell values, keyed by either field name or field id.  Automatic data conversion for update actions can be enabled via **typecast** parameter. The Airtable API will perform best-effort automatic data conversion from string values if the **typecast** parameter is passed in. Automatic conversion is disabled by default to ensure data integrity, but it may be helpful for integrating with 3rd party data sources.  If your token has the `data.records:write` scope but not `data.records:read`, the returned record only includes the fields you wrote in the request, with their updated values. Other fields are left out of `fields`. A missing field doesn't mean the cell is empty.
   */
  updateRecord: (input: {
    fields: { [key: string]: unknown };
    /** An optional boolean value that lets you return field objects keyed by the field id.  This defaults to `false`, which returns field objects where the key is the field name. */
    returnFieldsByFieldId?: boolean | null;
    /** The Airtable API will perform best-effort automatic data conversion from string values if the typecast parameter is passed in. Automatic conversion is disabled by default to ensure data integrity, but it may be helpful for integrating with 3rd party data sources. */
    typecast?: boolean | null;
    baseId: string;
    tableIdOrName: string;
    recordId: string;
  }) => Promise<{ createdTime: string; details?: { message: "partialSuccess" | "cellsRedactedDueToLimitedPermissions"; reasons: ("attachmentsFailedUploading" | "attachmentUploadRateIsTooHigh" | "restrictedPermissions")[] }; fields: { [key: string]: CellValue | undefined }; id: string }>;

  /**
   * Deletes a single record
   */
  deleteRecord: (input: {
    baseId: string;
    tableIdOrName: string;
    recordId: string;
  }) => Promise<{ deleted: boolean; id: string }>;

  /**
   * Returns a list of comments for the record from newest to oldest.  Note: Comments in reply to another comment (where `parentCommentId` is set) may not have their parent comment in the same page of results and vice versa.
   */
  listComments: (input: {
    baseId: string;
    tableIdOrName: string;
    recordId: string;
    /** If specified, this will determine the number of comments to return. Must be less than or equal to 100. Default is 100. */
    pageSize?: number;
    /** A pointer to a specific comment. If specified, the returned comments will begin at the specified **offset**. An **offset** to the next set of comments will be provided by the API if the number of returned comments exceed the **pageSize**. */
    offset?: string;
  }) => Promise<{ comments: ({ attachments?: ({ filename: string; height?: number; id: string; size?: number; thumbnails?: { full?: { height?: number; url: string; width?: number }; large?: { height?: number; url: string; width?: number }; small?: { height?: number; url: string; width?: number } }; type?: string; url: string; width?: number })[]; author: { email: string; id: string; name?: string }; createdTime: string; id: string; lastUpdatedTime: string | null; mentioned?: { [key: string]: UserMentioned | undefined }; parentCommentId?: string; reactions?: ({ emoji: { unicodeCharacter: string }; reactingUser: { email: string; name?: string; userId: string } })[]; text: string })[]; offset: string | null }>;

  /**
   * Creates a comment on a record. [User mentioned](/api/model/user-mentioned) is supported.
   */
  createComment: (input: {
    /** A comment ID */
    parentCommentId?: string;
    text: string;
    baseId: string;
    tableIdOrName: string;
    recordId: string;
  }) => Promise<{ attachments?: ({ filename: string; height?: number; id: string; size?: number; thumbnails?: { full?: { height?: number; url: string; width?: number }; large?: { height?: number; url: string; width?: number }; small?: { height?: number; url: string; width?: number } }; type?: string; url: string; width?: number })[]; author: { email: string; id: string; name?: string }; createdTime: string; id: string; lastUpdatedTime: string | null; mentioned?: { [key: string]: UserMentioned | undefined }; parentCommentId?: string; reactions?: ({ emoji: { unicodeCharacter: string }; reactingUser: { email: string; name?: string; userId: string } })[]; text: string }>;

  /**
   * Updates a comment on a record. API users can only update comments they have created. [User mentioned](/api/model/user-mentioned) is supported.
   */
  updateComment: (input: {
    text: string;
    baseId: string;
    tableIdOrName: string;
    recordId: string;
    rowCommentId: string;
  }) => Promise<{ attachments?: ({ filename: string; height?: number; id: string; size?: number; thumbnails?: { full?: { height?: number; url: string; width?: number }; large?: { height?: number; url: string; width?: number }; small?: { height?: number; url: string; width?: number } }; type?: string; url: string; width?: number })[]; author: { email: string; id: string; name?: string }; createdTime: string; id: string; lastUpdatedTime: string | null; mentioned?: { [key: string]: UserMentioned | undefined }; parentCommentId?: string; reactions?: ({ emoji: { unicodeCharacter: string }; reactingUser: { email: string; name?: string; userId: string } })[]; text: string }>;

  /**
   * Deletes a comment from a record. Non-admin API users can only delete comments they have created. Enterprise Admins can delete any comment from a record.
   */
  deleteComment: (input: {
    baseId: string;
    tableIdOrName: string;
    recordId: string;
    rowCommentId: string;
  }) => Promise<{ deleted: boolean; id: string }>;

  /**
   * Update date dependency metadata for a linked predecessor on a successor record. The rowId path parameter is the successor record ID.  If your token has the `data.records:write` scope but not `data.records:read`, the returned record only includes the linked predecessor field.
   */
  updateDateDependencyMetadata: (input: {
    /** Date dependency metadata to set on the successor→predecessor link. */
    dateDependencyMetadata: DateDependencyMetadata;
    /** The predecessor record ID that is already linked in the successor's predecessor field. */
    predecessorRecordId: string;
    baseId: string;
    tableIdOrName: string;
    recordId: string;
  }) => Promise<{ commentCount?: number; createdTime: string; details?: { message: "partialSuccess" | "cellsRedactedDueToLimitedPermissions"; reasons: ("attachmentsFailedUploading" | "attachmentUploadRateIsTooHigh" | "restrictedPermissions")[] }; fields: { [key: string]: CellValue | undefined }; id: string }>;
};

export * from "./schemas.js";
