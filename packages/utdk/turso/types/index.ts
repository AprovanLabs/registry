import type { ApiToken, AuditLog, CreateDatabaseOutput, Database, DatabaseConfigurationResponse, DatabaseStatsOutput, DatabaseUsageOutput, DeletedDatabase, DeletedGroup, Extensions, Group, GroupConfigurationResponse, Instance, InviteCreatedV2, InviteV2, Member, Organization, OrganizationPlan, Pagination } from "./schemas.js";

export type TursoClient = {
  /**
   * Returns a list of databases belonging to the organization or user.
   */
  listDatabases: (input: {
    /** The slug of the organization or user account. */
    organizationSlug: string;
    /** Filter databases by group name. */
    group?: string;
    /** The schema database name that can be used to get databases that belong to that parent schema. */
    schema?: string;
    /** Filter database branches by using their parent database ID. */
    parent?: string;
  }) => Promise<{ databases?: (Database)[] }>;

  /**
   * Creates a new database in a group for the organization or user.
   */
  createDatabase: (input: {
    /** The name of the new database. Must contain only lowercase letters, numbers, dashes. No longer than 64 characters. */
    name: string;
    /** The name of the group where the database should be created. **The group must already exist.** */
    group: string;
    seed?: { type?: "database" | "database_upload"; name?: string; timestamp?: string };
    /** The maximum size of the database in bytes. Values with units are also accepted, e.g. 1mb, 256mb, 1gb. */
    size_limit?: string;
    /** Encryption configuration for the database. Can be used when creating a new encrypted database, creating a encrypted database from upload (`seed.type = "database_upload"`), or forking from an encrypted database (required when the source database is encrypted). */
    remote_encryption?: { encryption_key?: string; encryption_cipher?: "aes256gcm" | "aes128gcm" | "chacha20poly1305" | "aegis128l" | "aegis128x2" | "aegis128x4" | "aegis256" | "aegis256x2" | "aegis256x4" };
    /** The slug of the organization or user account. */
    organizationSlug: string;
  }) => Promise<{ database?: CreateDatabaseOutput }>;

  /**
   * Returns a database belonging to the organization or user.
   */
  getDatabase: (input: {
    /** The slug of the organization or user account. */
    organizationSlug: string;
    /** The name of the database. */
    databaseName: string;
  }) => Promise<{ database?: Database }>;

  /**
   * Delete a database belonging to the organization or user.
   */
  deleteDatabase: (input: {
    /** The slug of the organization or user account. */
    organizationSlug: string;
    /** The name of the database. */
    databaseName: string;
  }) => Promise<{ database?: string }>;

  /**
   * Retrieve an individual database configuration belonging to the organization or user.
   */
  getDatabaseConfiguration: (input: {
    /** The slug of the organization or user account. */
    organizationSlug: string;
    /** The name of the database. */
    databaseName: string;
  }) => Promise<DatabaseConfigurationResponse>;

  /**
   * Update a database configuration belonging to the organization or user.
   */
  updateDatabaseConfiguration: (input: {
    /** The maximum size of the database in bytes. Values with units are also accepted, e.g. 1mb, 256mb, 1gb. */
    size_limit?: string;
    /** Allow or disallow attaching databases to the current database. */
    allow_attach?: boolean;
    /** Block all database reads. */
    block_reads?: boolean;
    /** Block all database writes. */
    block_writes?: boolean;
    /** Prevent the database from being deleted. */
    delete_protection?: boolean;
    /** List of allowed IP addresses and CIDR blocks. Only connections from these sources are accepted. Pass an empty array to clear the list. Omit to leave unchanged. */
    allowed_ips?: (string)[];
    /** List of allowed AWS VPC endpoint IDs (vpce-...). Only connections arriving through these endpoints are accepted. Pass an empty array to clear the list. Omit to leave unchanged. */
    allowed_aws_vpc_ids?: (string)[];
    /** The slug of the organization or user account. */
    organizationSlug: string;
    /** The name of the database. */
    databaseName: string;
  }) => Promise<DatabaseConfigurationResponse>;

  /**
   * Returns a list of instances of a database. Instances are the individual primary or replica databases in each region defined by the group.
   */
  listDatabaseInstances: (input: {
    /** The slug of the organization or user account. */
    organizationSlug: string;
    /** The name of the database. */
    databaseName: string;
  }) => Promise<{ instances?: (Instance)[] }>;

  /**
   * Return the individual database instance by name.
   */
  getDatabaseInstance: (input: {
    /** The slug of the organization or user account. */
    organizationSlug: string;
    /** The name of the database. */
    databaseName: string;
    /** The name of the instance (location code). */
    instanceName: string;
  }) => Promise<{ instance?: Instance }>;

  /**
   * Generates an authorization token for the specified database.
   */
  createDatabaseToken: (input: {
    /** The permissions for the token. */
    permissions?: { read_attach?: { databases?: (string)[] } };
    /** The slug of the organization or user account. */
    organizationSlug: string;
    /** The name of the database. */
    databaseName: string;
    /** Expiration time for the token (e.g., 2w1d30m). */
    expiration?: string;
    /** Authorization level for the token (full-access or read-only). */
    authorization?: "full-access" | "read-only";
  }) => Promise<{ jwt?: string }>;

  /**
   * Fetch activity usage for a database in a given time period.
   */
  getDatabaseUsage: (input: {
    /** The slug of the organization or user account. */
    organizationSlug: string;
    /** The name of the database. */
    databaseName: string;
    /** The datetime to retrieve usage **from** in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. Defaults to the current calendar month if not provided. Example: `2023-01-01T00:00:00Z` */
    from?: string;
    /** The datetime to retrieve usage **to** in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format. Defaults to the current calendar month if not provided. Example: `2023-02-01T00:00:00Z` */
    to?: string;
  }) => Promise<{ database?: DatabaseUsageOutput }>;

  /**
   * Fetch the top queries of a database, including the count of rows read and written.
   */
  getDatabaseStats: (input: {
    /** The slug of the organization or user account. */
    organizationSlug: string;
    /** The name of the database. */
    databaseName: string;
  }) => Promise<{ top_queries?: (DatabaseStatsOutput)[] | null }>;

  /**
   * Invalidates all database-scoped authorization tokens for the specified database. On AWS, only tokens for this database are invalidated; group tokens and tokens for other databases in the group are not affected.
   */
  invalidateDatabaseTokens: (input: {
    /** The slug of the organization or user account. */
    organizationSlug: string;
    /** The name of the database. */
    databaseName: string;
  }) => Promise<undefined>;

  /**
   * Returns a list of groups belonging to the organization or user.
   */
  listGroups: (input: {
    /** The slug of the organization or user account. */
    organizationSlug: string;
  }) => Promise<{ groups?: (Group)[] }>;

  /**
   * Creates a new group for the organization or user.
   */
  createGroup: (input: {
    /** The name of the new group. */
    name: string;
    /** The location key for the new group. */
    location: string;
    extensions?: Extensions;
    /** The slug of the organization or user account. */
    organizationSlug: string;
  }) => Promise<{ group?: Group }>;

  /**
   * Returns a group belonging to the organization or user.
   */
  getGroup: (input: {
    /** The slug of the organization or user account. */
    organizationSlug: string;
    /** The name of the group. */
    groupName: string;
  }) => Promise<{ group?: Group }>;

  /**
   * Delete a group belonging to the organization or user.
   */
  deleteGroup: (input: {
    /** The slug of the organization or user account. */
    organizationSlug: string;
    /** The name of the group. */
    groupName: string;
  }) => Promise<{ group?: Group }>;

  /**
   * Retrieve an individual group configuration belonging to the organization or user.
   */
  getGroupConfiguration: (input: {
    /** The slug of the organization or user account. */
    organizationSlug: string;
    /** The name of the group. */
    groupName: string;
  }) => Promise<GroupConfigurationResponse>;

  /**
   * Update a group configuration belonging to the organization or user.
   */
  updateGroupConfiguration: (input: {
    /** Prevent the group from being deleted. */
    delete_protection?: boolean;
    /** The slug of the organization or user account. */
    organizationSlug: string;
    /** The name of the group. */
    groupName: string;
  }) => Promise<GroupConfigurationResponse>;

  /**
   * Transfer a group to another organization that you own or a member of.
   */
  transferGroup: (input: {
    /** The slug of the organization to transfer the group to. */
    organization?: string;
    /** The slug of the organization or user account. */
    organizationSlug: string;
    /** The name of the group. */
    groupName: string;
  }) => Promise<Group>;

  /**
   * Unarchive a group that has been archived due to inactivity.
   */
  unarchiveGroup: (input: {
    /** The slug of the organization or user account. */
    organizationSlug: string;
    /** The name of the group. */
    groupName: string;
  }) => Promise<{ group?: Group }>;

  /**
   * Adds a location to the specified group.
   */
  addLocationToGroup: (input: {
    /** The slug of the organization or user account. */
    organizationSlug: string;
    /** The name of the group. */
    groupName: string;
    /** The location code to add to the group. */
    location: string;
  }) => Promise<{ group?: Group }>;

  /**
   * Removes a location from the specified group.
   */
  removeLocationFromGroup: (input: {
    /** The slug of the organization or user account. */
    organizationSlug: string;
    /** The name of the group. */
    groupName: string;
    /** The location code to remove from the group. */
    location: string;
  }) => Promise<{ group?: Group }>;

  /**
   * Updates all databases in the group to the latest libSQL version.
   */
  updateGroupDatabases: (input: {
    /** The slug of the organization or user account. */
    organizationSlug: string;
    /** The name of the group. */
    groupName: string;
  }) => Promise<undefined>;

  /**
   * Generates an authorization token for the specified group.
   */
  createGroupToken: (input: {
    /** The permissions for the token. */
    permissions?: { read_attach?: { databases?: (string)[] } };
    /** The slug of the organization or user account. */
    organizationSlug: string;
    /** The name of the group. */
    groupName: string;
    /** Expiration time for the token (e.g., 2w1d30m). */
    expiration?: string;
    /** Authorization level for the token (full-access or read-only). */
    authorization?: "full-access" | "read-only";
  }) => Promise<{ jwt?: string }>;

  /**
   * Invalidates all group authorization tokens for the specified group. On AWS, database-scoped tokens are not invalidated; invalidate them per database.
   */
  invalidateGroupTokens: (input: {
    /** The slug of the organization or user account. */
    organizationSlug: string;
    /** The name of the group. */
    groupName: string;
  }) => Promise<undefined>;

  /**
   * Returns a list of locations where you can create or replicate databases.
   */
  listLocations: () => Promise<{ locations?: { [key: string]: string | undefined } }>;

  /**
   * Returns a list of organizations the authenticated user owns or is a member of.
   */
  listOrganizations: () => Promise<(Organization)[]>;

  /**
   * Retrieve details of a specific organization.
   */
  getOrganization: (input: {
    /** The slug of the organization or user account. */
    organizationSlug: string;
  }) => Promise<{ organization?: Organization }>;

  /**
   * Update an organization you own or are a member of.
   */
  updateOrganization: (input: {
    /** Enable or disable overages for the organization. */
    overages?: boolean;
    /** Require all members of the organization to have multi-factor authentication enabled. The requesting user must have MFA enabled on their own account before enabling this requirement. */
    require_mfa?: boolean;
    /** Enable or disable deleted database and group recovery for the organization. Must be updated separately from other organization settings. Requires an admin or owner. */
    restore_enabled?: boolean;
    /** The slug of the organization or user account. */
    organizationSlug: string;
  }) => Promise<{ organization?: Organization }>;

  /**
   * Returns a list of available plans and their quotas.
   */
  listOrganizationPlans: (input: {
    /** The slug of the organization or user account. */
    organizationSlug: string;
  }) => Promise<{ plans?: (OrganizationPlan)[] }>;

  /**
   * Returns a list of invoices for the organization.
   */
  listOrganizationInvoices: (input: {
    /** The slug of the organization or user account. */
    organizationSlug: string;
    /** The type of invoice to retrieve. */
    type?: "all" | "upcoming" | "issued";
  }) => Promise<{ invoices?: ({ invoice_number?: string; amount_due?: string; due_date?: string; paid_at?: string; payment_failed_at?: string; invoice_pdf?: string })[] }>;

  /**
   * Returns the current subscription details for the organization.
   */
  getOrganizationSubscription: (input: {
    /** The slug of the organization or user account. */
    organizationSlug: string;
  }) => Promise<{ subscription?: { name?: string; overages?: boolean; plan?: string; timeline?: string } }>;

  /**
   * Fetch current billing cycle usage for an organization.
   */
  getOrganizationUsage: (input: {
    /** The slug of the organization or user account. */
    organizationSlug: string;
  }) => Promise<{ organization?: { uuid?: string; usage?: { rows_read?: number; rows_written?: number; databases?: number; locations?: number; storage_bytes?: number; groups?: number; bytes_synced?: number }; databases?: (DatabaseUsageOutput)[] } }>;

  /**
   * Returns a list of members part of the organization.
   */
  listOrganizationMembers: (input: {
    /** The slug of the organization or user account. */
    organizationSlug: string;
  }) => Promise<{ members?: (Member)[] }>;

  /**
   * Add an existing Turso user to an organization.
   */
  addOrganizationMember: (input: {
    /** The username of an existing Turso user. */
    username?: string;
    /** The role given to the user. */
    role?: "admin" | "member" | "viewer";
    /** The slug of the organization or user account. */
    organizationSlug: string;
  }) => Promise<{ member?: string; role?: "owner" | "admin" | "member" | "viewer" }>;

  /**
   * Retrieve details of a specific member in the organization.
   */
  getOrganizationMember: (input: {
    /** The slug of the organization or user account. */
    organizationSlug: string;
    /** The username of a Turso user or organization member. */
    username: string;
  }) => Promise<{ member?: Member }>;

  /**
   * Update the role of an organization member. Only organization admins or owners can perform this action.
   */
  updateMemberRole: (input: {
    /** The new role to assign to the member. */
    role: "admin" | "member" | "viewer";
    /** The slug of the organization or user account. */
    organizationSlug: string;
    /** The username of a Turso user or organization member. */
    username: string;
  }) => Promise<{ member?: { username?: string; email?: string; role?: "admin" | "member" | "viewer" } }>;

  /**
   * Remove a user from the organization by username.
   */
  removeOrganizationMember: (input: {
    /** The slug of the organization or user account. */
    organizationSlug: string;
    /** The username of a Turso user or organization member. */
    username: string;
  }) => Promise<{ member?: string }>;

  /**
   * Validates an API token belonging to a user.
   */
  validateApiToken: () => Promise<{ exp?: number }>;

  /**
   * Returns a list of API tokens belonging to a user.
   */
  listApiTokens: () => Promise<{ tokens?: (ApiToken)[] }>;

  /**
   * Returns a new API token belonging to a user.  The token can be minted at three levels of restriction, in increasing order of narrowness:  - **Organization-scoped** — pass `organization`, and optionally `scopes`. The token can only act on resources inside that organization. With `scopes`, it can do only the listed operations, in every group of the organization. - **Group-scoped** — pass `organization`, `group`, and `scopes`. The token is pinned to a single group inside the organization and only the operations listed in `scopes` are allowed. The caller must be an admin or owner of the organization. - **Unrestricted** *(deprecated)* — no request body. The token can act on every organization the caller belongs to. **Unrestricted tokens are deprecated and will be removed in a future release.** Always pass `organization` for new tokens and rotate existing unrestricted tokens to scoped tokens.  Group-scoped tokens are designed for automations that should be able to provision and manage databases inside a single group without being able to touch the rest of the organization.
   */
  createApiToken: (input: {
    /** The organization slug to restrict this token to. Required when `group` is set. */
    organization?: string;
    /** The group name (inside `organization`) to restrict this token to. Requires `organization` and a non-empty `scopes` list. */
    group?: string;
    /** Permissions to grant the token. Each entry is either an individual scope or one of the presets `read-only` (expands to `read`) and `full-access` (expands to every group scope, without `group:create`, `group:delete`, and `org:read`). Required and must be non-empty when `group` is set. Optional for an org-scoped token: without `scopes`, the token can do everything that its user can do in the organization. `group:create`, `group:delete`, and `org:read` are valid only on org-scoped tokens. `db:mint-token` lets the token issue new SQL credentials; `db:rotate-creds` invalidates every existing SQL token for the database — they are deliberately separate because rotation is destructive. */
    scopes?: ("read" | "db:create" | "db:delete" | "db:configure" | "db:mint-token" | "db:rotate-creds" | "group:configure" | "group:mint-token" | "group:rotate-creds" | "group:create" | "group:delete" | "org:read" | "read-only" | "full-access")[];
    /** The name of the api token. */
    tokenName: string;
  }) => Promise<{ name?: string; id?: string; token?: string }>;

  /**
   * Revokes the provided API token belonging to a user.
   */
  revokeApiToken: (input: {
    /** The name of the api token. */
    tokenName: string;
  }) => Promise<{ token?: string }>;

  /**
   * Returns the API tokens scoped to this organization (both organization-scoped and group-scoped). Unrestricted tokens are not returned here — manage those via [`GET /v1/auth/api-tokens`](/api-reference/tokens/list).  Authorization is symmetric with the revoke endpoint:  - **Admins and owners** see every token scoped to the organization, with the minting user attached in the `owner` field. - **Members and viewers** see only tokens they minted themselves.  This mirrors the personal-access-token model used in GitHub organization settings: admins get the full attribution list; everyone else sees their own access.
   */
  listOrganizationApiTokens: (input: {
    /** The slug of the organization or user account. */
    organizationSlug: string;
  }) => Promise<{ tokens?: ({ name?: string; id?: string; organization?: string; group?: string; scopes?: (string)[]; owner?: { username?: string; email?: string }; created_at?: string })[] }>;

  /**
   * Revokes a token scoped to this organization.  The path takes a token **ID**, not a name, because names are unique per user but not across users — an admin revoking a member's token can't disambiguate by name alone.  Authorization is symmetric with the list endpoint:  - **Admins and owners** can revoke any token scoped to the organization (org-scoped or group-scoped, regardless of who minted it). - **Members and viewers** can revoke only tokens they minted themselves.  A token scoped to a different organization returns `404`, not `403`, so the endpoint does not leak the existence of cross-org token IDs. Unrestricted tokens are also unreachable here and must be revoked via [`DELETE /v1/auth/api-tokens/{tokenName}`](/api-reference/tokens/revoke).
   */
  revokeOrganizationApiToken: (input: {
    /** The slug of the organization or user account. */
    organizationSlug: string;
    /** The ID of the token to revoke (from the list endpoint). */
    tokenId: string;
  }) => Promise<{ token?: string }>;

  /**
   * Return the audit logs for the given organization, ordered by the `created_at` field in descending order.
   */
  listOrganizationAuditLogs: (input: {
    /** The slug of the organization or user account. */
    organizationSlug: string;
    /** The limit of items to return per page. Defaults to 100. */
    page_size?: number;
    /** The page number to return. Defaults to 1. */
    page?: number;
  }) => Promise<{ audit_logs?: (AuditLog)[]; pagination?: { page?: number; page_size?: number; total_pages?: number; total_rows?: number } }>;

  /**
   * Returns a list of pending invites for the organization.
   */
  listOrganizationInvitesV2: (input: {
    /** The slug of the organization or user account. */
    organizationSlug: string;
  }) => Promise<{ invites?: (InviteV2)[] }>;

  /**
   * Invite a user to an organization. If the user isn't already registered with Turso, they will receive a signup link. If an existing pending invite exists for the same email, it will be replaced.
   */
  inviteOrganizationMemberV2: (input: {
    /** The email of the user you want to invite. Exactly one of email or username must be provided. */
    email?: string;
    /** The username of an existing Turso user you want to invite. Exactly one of email or username must be provided. */
    username?: string;
    /** The role given to the user. */
    role?: "admin" | "member" | "viewer";
    /** The slug of the organization or user account. */
    organizationSlug: string;
  }) => Promise<{ invited?: InviteCreatedV2 }>;

  /**
   * Delete a pending invite for the organization by email.
   */
  deleteOrganizationInviteByEmailV2: (input: {
    /** The slug of the organization or user account. */
    organizationSlug: string;
    /** The email of the user invited. */
    email: string;
  }) => Promise<undefined>;

  /**
   * Returns information about the currently authenticated user.
   */
  getCurrentUser: () => Promise<{ user?: { username?: string; name?: string; email?: string; avatarUrl?: string; plan?: string; mfa?: boolean; has_pending_invites?: boolean } }>;

  /**
   * Returns databases deleted within the last five days, which can still be restored. Requires a paid plan. Available even while recovery is disabled for the organization.
   */
  listDeletedDatabases: (input: {
    /** The UUID of the organization. Retrieve it with the Retrieve Organization endpoint (the `id` field). */
    organizationId: string;
    /** Must be `true` to list deleted databases. */
    deleted: boolean;
    /** Filter deleted databases by name. */
    search?: string;
    /** Page size, from 1 to 1000. */
    limit?: number;
    /** Opaque pagination cursor from the previous page's `pagination.next`. */
    cursor?: string;
  }) => Promise<{ databases?: (DeletedDatabase)[]; pagination?: Pagination }>;

  /**
   * Restore a database deleted within the last five days, exactly as it was at the moment it was deleted. Requires a paid plan, an admin or owner of the organization, and recovery enabled for the organization.
   */
  restoreDatabase: (input: {
    /** Optional new name for the restored database. If omitted, the original name is reused. The hostname is re-derived from the name. */
    name?: string;
    /** The UUID of the organization. Retrieve it with the Retrieve Organization endpoint (the `id` field). */
    organizationId: string;
    /** The UUID of the database, as returned when listing deleted databases (the `DbId` field). */
    databaseId: string;
  }) => Promise<{ database?: DeletedDatabase }>;

  /**
   * Returns groups deleted within the last five days, including empty groups, which can still be restored. Requires a paid plan and an organization-level token. Available even while recovery is disabled for the organization.
   */
  listDeletedGroups: (input: {
    /** The UUID of the organization. Retrieve it with the Retrieve Organization endpoint (the `id` field). */
    organizationId: string;
    /** Page size, from 1 to 1000. */
    limit?: number;
    /** Opaque pagination cursor from the previous page's `pagination.next`. */
    cursor?: string;
  }) => Promise<{ groups?: (DeletedGroup)[]; pagination?: Pagination }>;

  /**
   * Restore a group deleted within the last five days, along with the member databases that were deleted with it. Requires a paid plan, an admin or owner of the organization, and recovery enabled for the organization. If some databases fail to restore, the group still becomes active: retry the failed database UUIDs individually with Restore Database.
   */
  restoreGroup: (input: {
    /** The UUID of the organization. Retrieve it with the Retrieve Organization endpoint (the `id` field). */
    organizationId: string;
    /** The UUID of the group, as returned when listing deleted groups (the `uuid` field). */
    groupId: string;
  }) => Promise<{ group?: Group; databases?: (DeletedDatabase)[]; failures?: { [key: string]: string | undefined } }>;
};

export * from "./schemas.js";
