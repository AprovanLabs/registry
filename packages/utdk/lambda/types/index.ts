import type { Account, AccountRoleScope, ApiKeyCreatedResponse, ApiKeyResponse, ApiKeyStatus, Attachment, AttachmentDownloadResponse, AttachmentInitiateResponse, AttachmentListResponse, AttachmentUploadStatus, AuditEvent, CreateServiceIdentityRequest, CreateUserIdentityRequest, EmptyResponse, Filesystem, FilesystemDeleteResponse, FirewallRule, FirewallRuleset, FirewallRulesetEntry, GeneratedSshKey, GlobalFirewallRuleset, Group, GroupMembership, IdentityGroup, IdentityType, Image, ImageSpecificationFamily, ImageSpecificationId, Instance, InstanceLaunchResponse, InstanceRestartResponse, InstanceTerminateResponse, InstanceTypes, Region, RequestedFilesystemMountEntry, RequestedTagEntry, Role, RoleAssignmentSourceType, RoleBackedRoleAssignment, RoleOrderByField, RoleScopeType, RoleType, ServiceIdentity, SortDirection, SshKey, Ticket, TicketCommentInput, TicketCreateResponse, TicketListResponse, TicketOrderByField, TicketPriority, TicketRequestType, TicketSeverity, TicketStatus, TicketType, UserIdentity, Workspace, WorkspaceMemberType, WorkspaceMembership, WorkspaceRoleScope } from "./schemas.js";

export type LambdaClient = {
  /**
   * Retrieves information about the requester's account.
   */
  getCurrentAccount: () => Promise<{ data: Account }>;

  /**
   * Lists every API key in the account across all identities, with the owning identity on each key. Revoked API keys are never returned. Requires the user-identity API-key read permission on the account; service-identity keys are included only when the caller also holds the service-identity API-key read permission, and requesting them explicitly without it is rejected.
   */
  listApiKeys: (input: {
    /** Maximum number of results per page. Can be between 1 and 100. The default is 50. */
    page_size?: number;
    /** A page token for cursor-based pagination. */
    page_token?: string;
    /** Return only API keys with exactly this name. */
    name?: string;
    /** Filter API keys by status. If omitted, active and expired keys are returned. */
    status?: ApiKeyStatus;
    /** Return only API keys owned by this identity. */
    identity_id?: string;
    /** Return only API keys owned by identities of this type. */
    identity_type?: IdentityType;
  }) => Promise<{ data: (ApiKeyResponse)[]; page_token: string | null }>;

  /**
   * Retrieves metadata for the specified API key.
   */
  getApiKey: (input: {
    /** The unique identifier (ID) of the API key. */
    key_id: string;
  }) => Promise<{ data: ApiKeyResponse }>;

  /**
   * Deletes the specified API key. To delete an API key that belongs to an identity other than your own, you must have a role that contains the relevant permissions.
   */
  deleteApiKey: (input: {
    /** The unique identifier (ID) of the API key. */
    key_id: string;
  }) => Promise<{ data: EmptyResponse }>;

  /**
   * Retrieves a list of audit events that have occurred in your account. To view the full catalog of possible audit events, visit [Access and security > Audit logs](https://docs.lambda.com/public-cloud/access-security#audit-logs) in the Lambda Cloud documentation.
   */
  getAuditEvents: (input: {
    /** An ISO 8601 timestamp defining the start of the time range to query, inclusive. If omitted, the response starts at the earliest available event. */
    start?: string;
    /** An ISO 8601 timestamp defining the end of the time range to query, inclusive. If omitted, the response ends at the most recent event. */
    end?: string;
    /** The token returned by the previous API response to retrieve the next page of results. */
    page_token?: string;
    /** The resource type to filter by. By default, all available resource types are retrieved. */
    resource_type?: string;
  }) => Promise<{ data: (AuditEvent)[]; page_token: string | null }>;

  /**
   * Retrieves a list of your filesystems.
   */
  listFilesystems: (input: {
    /** The unique identifier (ID) of the workspace to filter by */
    workspace_id?: string;
  }) => Promise<{ data: (Filesystem)[] }>;

  /**
   * Creates a new filesystem.
   */
  createFilesystem: (input: {
    /** The name of the filesystem. */
    name: string;
    /** The region in which you want to create the filesystem. */
    region: string;
    /** The workspace in which to create the filesystem. If not specified, the filesystem will be created within the default workspace. */
    workspace_id?: string;
  }) => Promise<{ data: Filesystem }>;

  /**
   * Deletes the filesystem with the specified ID. The filesystem must not be mounted to any running instances at the time of deletion.
   */
  filesystemDelete: (input: {
    /** The unique identifier (ID) of the filesystem to delete */
    id: string;
  }) => Promise<{ data: FilesystemDeleteResponse }>;

  /**
   * Retrieves a list of your firewall rules.  **Note:** Firewall rules do not apply to the **us-south-1** region.
   */
  firewallRulesList: () => Promise<{ data: (FirewallRule)[] }>;

  /**
   * Overwrites the inbound firewall rules currently active for your account's instances with the desired rules.  **Note:** Firewall rules do not apply to the **us-south-1** region.
   */
  firewallRulesSet: (input: {
    /** The list of inbound firewall rules. */
    data: (FirewallRule)[];
  }) => Promise<{ data: (FirewallRule)[] }>;

  /**
   * Retrieves a list of your firewall rulesets.
   */
  firewallRulesetsList: (input: {
    /** The unique identifier (ID) of the workspace to filter by */
    workspace_id?: string;
  }) => Promise<{ data: (FirewallRuleset)[] }>;

  /**
   * Creates a new firewall ruleset with the specified name and rules.
   */
  createFirewallRuleset: (input: {
    /** The workspace in which to create the firewall ruleset. If not specified, the ruleset will be created within the default workspace. */
    workspace_id?: string;
    /** The name of the firewall ruleset. */
    name: string;
    /** The region in which the firewall ruleset is deployed. */
    region: string;
    /** The firewall rules to include in the ruleset. */
    rules: (FirewallRule)[];
  }) => Promise<{ data: FirewallRuleset }>;

  /**
   * Retrieves the details of the global firewall ruleset.
   */
  getGlobalFirewallRuleset: (input: {
    /** The unique identifier (ID) of the workspace to filter by */
    workspace_id?: string;
  }) => Promise<{ data: GlobalFirewallRuleset }>;

  /**
   * Updates the global firewall ruleset. This allows updating the rules only.
   */
  updateGlobalFirewallRuleset: (input: {
    /** The workspace whose global firewall rules to update. Defaults to the default workspace. */
    workspace_id?: string;
    /** The new firewall rules for the ruleset. If not provided, the rules will not be updated. */
    rules?: (FirewallRule)[];
  }) => Promise<{ data: GlobalFirewallRuleset }>;

  /**
   * Retrieves the details of a specific firewall ruleset.
   */
  getFirewallRuleset: (input: {
    /** The unique identifier (ID) of the firewall ruleset */
    id: string;
  }) => Promise<{ data: FirewallRuleset }>;

  /**
   * Updates a firewall ruleset. This is a partial update that allows updating either the name, rules, or both.
   */
  updateFirewallRuleset: (input: {
    /** The new name for the firewall ruleset. If not provided, the name will not be updated. */
    name?: string;
    /** The new firewall rules for the ruleset. If not provided, the rules will not be updated. */
    rules?: (FirewallRule)[];
    /** The unique identifier (ID) of the firewall ruleset */
    id: string;
  }) => Promise<{ data: FirewallRuleset }>;

  /**
   * Deletes the firewall ruleset with the specified ID.
   */
  deleteFirewallRuleset: (input: {
    /** The unique identifier (ID) of the firewall ruleset */
    id: string;
  }) => Promise<{ data: EmptyResponse }>;

  /**
   * Lists all groups in the account.
   */
  listGroups: (input: {
    /** Maximum number of results per page. Can be between 1 and 100. The default is 50. */
    page_size?: number;
    /** A page token for cursor-based pagination. */
    page_token?: string;
  }) => Promise<{ data: (Group)[]; page_token: string | null }>;

  /**
   * Creates a new group.
   */
  createGroup: (input: {
    /** The name of the group. */
    name: string;
    /** The description of the group. */
    description?: string | null;
  }) => Promise<{ data: Group }>;

  /**
   * Retrieves details for the specified group.
   */
  getGroup: (input: {
    /** The unique identifier (ID) of the group. */
    group_id: string;
  }) => Promise<{ data: Group }>;

  /**
   * Updates details for the specified group.
   */
  updateGroup: (input: {
    /** The name of the group. */
    name?: string;
    /** The description of the group. */
    description?: string | null;
    /** The unique identifier (ID) of the group. */
    group_id: string;
  }) => Promise<{ data: Group }>;

  /**
   * Deletes the specified group.
   */
  deleteGroup: (input: {
    /** The unique identifier (ID) of the group. */
    group_id: string;
  }) => Promise<{ data: EmptyResponse }>;

  /**
   * Lists the members of the specified group.
   */
  listGroupMemberships: (input: {
    /** The unique identifier (ID) of the group. */
    group_id: string;
    /** Maximum number of results per page. Can be between 1 and 100. The default is 50. */
    page_size?: number;
    /** A page token for cursor-based pagination. */
    page_token?: string;
    /** A list of search tokens, separated by `+` or `%20`. Iteratively filters against each successive token in the list (AND behavior). Matches a user on its first name, last name, or email; a service identity on its display name. A token matches when it is similar to a word of the searched field, so a prefix or a typo of a word still matches; case-insensitive. */
    search?: string;
    /** Filter memberships by the member's identity type. If omitted, all members are returned. */
    identity_type?: IdentityType;
  }) => Promise<{ data: (GroupMembership)[]; page_token: string | null }>;

  /**
   * Adds the specified identity to the specified group.
   */
  createGroupMembership: (input: {
    /** The unique identifier (ID) of the identity to add to the group. */
    member_id: string;
    /** The member's type. */
    member_type?: string;
    /** The unique identifier (ID) of the group. */
    group_id: string;
  }) => Promise<{ data: GroupMembership }>;

  /**
   * Retrieves a group member's membership details.
   */
  getGroupMembership: (input: {
    /** The unique identifier (ID) of the group. */
    group_id: string;
    /** The unique identifier (ID) of the group membership. */
    membership_id: string;
  }) => Promise<{ data: GroupMembership }>;

  /**
   * Revokes an identity's membership in the specified group.
   */
  deleteGroupMembership: (input: {
    /** The unique identifier (ID) of the group. */
    group_id: string;
    /** The unique identifier (ID) of the group membership. */
    membership_id: string;
  }) => Promise<{ data: EmptyResponse }>;

  /**
   * Lists all roles assigned to the specified group.
   */
  listGroupRoleAssignments: (input: {
    /** The unique identifier (ID) of the group. */
    group_id: string;
    /** Maximum number of results per page. Can be between 1 and 100. The default is 50. */
    page_size?: number;
    /** A page token for cursor-based pagination. */
    page_token?: string;
    /** The role scope to filter the results by. If omitted, all role scopes are returned. */
    scope?: RoleScopeType;
    /** The workspace to filter the results by. Required if `scope` is set to `workspace`. */
    workspace_id?: string;
  }) => Promise<{ data: (RoleBackedRoleAssignment)[]; page_token: string | null }>;

  /**
   * Assigns the specified role to the specified group.
   */
  createGroupRoleAssignment: (input: {
    /** The type of role assignment to create. Defaults to `role`. */
    role_assignment_type?: string;
    /** The unique identifier (ID) of the role. */
    role_id: string;
    /** The scope at which to assign the role. */
    scope: AccountRoleScope | WorkspaceRoleScope;
    /** The unique identifier (ID) of the group. */
    group_id: string;
  }) => Promise<{ data: RoleBackedRoleAssignment }>;

  /**
   * Revokes the specified role assignment from the specified group.
   */
  deleteGroupRoleAssignment: (input: {
    /** The unique identifier (ID) of the group. */
    group_id: string;
    /** The unique identifier (ID) of the role assignment. */
    assignment_id: string;
  }) => Promise<{ data: EmptyResponse }>;

  /**
   * Lists the workspaces the specified group can access.
   */
  listGroupWorkspaces: (input: {
    /** The unique identifier (ID) of the group. */
    group_id: string;
    /** Maximum number of results per page. Can be between 1 and 100. The default is 50. */
    page_size?: number;
    /** A page token for cursor-based pagination. */
    page_token?: string;
  }) => Promise<{ data: (Workspace)[]; page_token: string | null }>;

  /**
   * Lists the identities in the account the requesting identity belongs to.
   */
  listIdentities: (input: {
    /** Maximum number of results per page. Can be between 1 and 100. The default is 50. */
    page_size?: number;
    /** A page token for cursor-based pagination. */
    page_token?: string;
    /** The type of identity to filter the results by. If omitted, all identity types are returned. */
    identity_type?: IdentityType;
    /** A list of search tokens, separated by `+` or `%20`. Iteratively filters against each successive token in the list (AND behavior). For user identities, searches the first name, last name, and email for the token. For service identities, searches the display name. A token matches when it is similar to a word of the searched field, so a prefix or a typo of a word still matches; case-insensitive. Requires `identity_type` to be set. */
    search?: string;
  }) => Promise<{ data: (UserIdentity | ServiceIdentity)[]; page_token: string | null }>;

  /**
   * Creates a new identity in the same account as the identity that sent the API request. Creating a user identity requires an SSO-enabled account.
   */
  createIdentity: (input: {
    body: CreateServiceIdentityRequest | CreateUserIdentityRequest;
  }) => Promise<{ data: ServiceIdentity | UserIdentity }>;

  /**
   * Retrieves metadata for the specified identity, if it exists.
   */
  getIdentity: (input: {
    /** The unique identifier (ID) of the identity. */
    identity_id: string;
  }) => Promise<{ data: UserIdentity | ServiceIdentity }>;

  /**
   * Updates the name of the specified identity.
   */
  updateIdentity: (input: {
    display_name: string;
    /** The unique identifier (ID) of the identity. */
    identity_id: string;
  }) => Promise<{ data: ServiceIdentity }>;

  /**
   * Deletes the specified identity from the account. Returns an error if you attempt to delete your own identity, if the identity you tried to delete is the only remaining admin in the account, or if the identity is Lambda-managed.
   */
  deleteIdentity: (input: {
    /** The unique identifier (ID) of the identity. */
    identity_id: string;
  }) => Promise<{ data: EmptyResponse }>;

  /**
   * Lists the API keys associated with the specified identity. To list API keys associated with identities other than you own, you must have a role that contains the relevant permissions.
   */
  listIdentityApiKeys: (input: {
    /** The unique identifier (ID) of the identity. */
    identity_id: string;
    /** Maximum number of results per page. Can be between 1 and 100. The default is 50. */
    page_size?: number;
    /** A page token for cursor-based pagination. */
    page_token?: string;
    /** The API key status to filter the API keys by. If omitted, all API key statuses are returned. */
    status?: ApiKeyStatus;
  }) => Promise<{ data: (ApiKeyResponse)[]; page_token: string | null }>;

  /**
   * Creates an API key for the specified identity. To list API keys associated with identities other than your own, you must have a role that contains the relevant permissions.
   */
  createIdentityApiKey: (input: {
    name: string;
    /** The API key lifetime in seconds. If omitted, the API key does not expire. Expired keys remain listed but do not count toward the service identity's active API key limit. */
    expires_in?: number;
    /** The unique identifier (ID) of the identity. */
    identity_id: string;
  }) => Promise<{ data: ApiKeyCreatedResponse }>;

  /**
   * Lists the groups the specified identity belongs to.
   */
  listIdentityGroups: (input: {
    /** The unique identifier (ID) of the identity. */
    identity_id: string;
    /** Maximum number of results per page. Can be between 1 and 100. The default is 50. */
    page_size?: number;
    /** A page token for cursor-based pagination. */
    page_token?: string;
    /** A user-provided string to filter the results by. */
    search?: string;
  }) => Promise<{ data: (IdentityGroup)[]; page_token: string | null }>;

  /**
   * Lists the roles assigned to the specified identity, including roles assigned to groups the identity is a member of.
   */
  listIdentityRoleAssignments: (input: {
    /** The unique identifier (ID) of the identity. */
    identity_id: string;
    /** Maximum number of results per page. Can be between 1 and 100. The default is 50. */
    page_size?: number;
    /** A page token for cursor-based pagination. */
    page_token?: string;
    /** The role scope to filter the results by. If omitted, all role scopes are returned. */
    scope?: RoleScopeType;
    /** The workspace to filter the results by. Required if `scope` is set to `workspace`. */
    workspace_id?: string;
    /** If set, results will include role assignments inherited from the groups the identity belongs to. */
    include_inherited?: boolean;
    /** The source to filter the results by. `direct` returns the identity's direct role assignments, and `group` returns role assignments the identity inherits from the groups it belongs to. If omitted, all role assignments are returned. */
    source?: RoleAssignmentSourceType;
    /** If set, limits results to role assignments inherited by the specified group. */
    source_group_id?: string;
    /** A list of search tokens, separated by `+` or `%20`. Iteratively filters against each successive token in the list (AND behavior). Searches the role name for each token. A token matches when it is similar to a word of the name, so a prefix or a typo of a word still matches; case-insensitive. */
    search?: string;
  }) => Promise<{ data: (RoleBackedRoleAssignment)[]; page_token: string | null }>;

  /**
   * Assigns the specified role to the specified identity.
   */
  createIdentityRoleAssignment: (input: {
    /** The type of role assignment to create. Defaults to `role`. */
    role_assignment_type?: string;
    /** The unique identifier (ID) of the role. */
    role_id: string;
    /** The scope at which to assign the role. */
    scope: AccountRoleScope | WorkspaceRoleScope;
    /** The unique identifier (ID) of the identity. */
    identity_id: string;
  }) => Promise<{ data: RoleBackedRoleAssignment }>;

  /**
   * Revokes the specified role assignment from the specified identity.
   */
  deleteIdentityRoleAssignment: (input: {
    /** The unique identifier (ID) of the identity. */
    identity_id: string;
    /** The unique identifier (ID) of the role assignment. */
    assignment_id: string;
  }) => Promise<{ data: EmptyResponse }>;

  /**
   * Lists the workspaces the specified identity can access.
   */
  listIdentityWorkspaces: (input: {
    /** The unique identifier (ID) of the identity. */
    identity_id: string;
    /** Maximum number of results per page. Can be between 1 and 100. The default is 50. */
    page_size?: number;
    /** A page token for cursor-based pagination. */
    page_token?: string;
  }) => Promise<{ data: (Workspace)[]; page_token: string | null }>;

  /**
   * Retrieves the details of the current identity.
   */
  getCurrentIdentity: () => Promise<{ data: UserIdentity | ServiceIdentity }>;

  /**
   * Updates the current user identity's profile.
   */
  updateCurrentIdentity: (input: {
    /** The user's first name. Omit to leave it unchanged. */
    first_name?: string;
    /** The user's last name. Omit to leave it unchanged. */
    last_name?: string;
  }) => Promise<{ data: UserIdentity }>;

  /**
   * Retrieves a list of available images by region.
   */
  listImages: (input: {
    /** The unique identifier (ID) of the workspace to filter by */
    workspace_id?: string;
  }) => Promise<{ data: (Image)[] }>;

  /**
   * Launches a Lambda On-Demand Cloud instance.
   */
  launchInstance: (input: {
    /** The region into which you want to launch the instance. */
    region_name: string;
    /** The type of instance you want to launch. To retrieve a list of available instance types, see [List available instance types](#listInstanceTypes). */
    instance_type_name: string;
    /** The names of the SSH keys you want to use to provide access to the instance. Currently, exactly one SSH key must be specified. */
    ssh_key_names: (string)[];
    /** The names of the filesystems you want to mount to the instance. When specified alongside `file_system_mounts`, any filesystems referred to in both lists will use the mount path specified in `file_system_mounts`, rather than the default. */
    file_system_names?: (string)[];
    /** The filesystem mounts to mount to the instance. When specified alongside `file_system_names`, any filesystems referred to in both lists will use the mount path specified in `file_system_mounts`, rather than the default. */
    file_system_mounts?: (RequestedFilesystemMountEntry)[];
    /** The hostname to assign to the instance. If not specified, a default, IP-address-based hostname is assigned. This hostname is driven into /etc/hostname on the instance. */
    hostname?: string;
    /** The name you want to assign to your instance. Must be 64 characters or fewer. */
    name?: string;
    /** The machine image you want to use. Defaults to the latest Lambda Stack image. */
    image?: ImageSpecificationId | ImageSpecificationFamily;
    /** An instance configuration string specified in a valid [cloud-init user-data](https://cloudinit.readthedocs.io/en/latest/explanation/format.html) format. You can use this field to configure your instance on launch. The user data string must be plain text and cannot exceed 1MB in size. */
    user_data?: string;
    /** Key/value pairs representing the instance's tags. */
    tags?: (RequestedTagEntry)[];
    /** The firewall rulesets to associate with the instance. The firewall rulesets must exist in the same region as the instance. */
    firewall_rulesets?: (FirewallRulesetEntry)[];
    /** The workspace ID to associate with the instance. When specified, the instance will be created within the specified workspace. */
    workspace_id?: string;
  }) => Promise<{ data: InstanceLaunchResponse }>;

  /**
   * Restarts one or more instances.
   */
  restartInstance: (input: {
    /** The unique identifiers (IDs) of the instances to restart. */
    instance_ids: (string)[];
  }) => Promise<{ data: InstanceRestartResponse }>;

  /**
   * Terminates one or more instances.
   */
  terminateInstance: (input: {
    /** The unique identifiers (IDs) of the instances to terminate. */
    instance_ids: (string)[];
  }) => Promise<{ data: InstanceTerminateResponse }>;

  /**
   * Retrieves a list of the instance types currently offered on Lambda's public cloud, as well as details about each type. Details include resource specifications, pricing, and regional availability.
   */
  listInstanceTypes: (input: {
    /** The unique identifier (ID) of the workspace to filter by */
    workspace_id?: string;
  }) => Promise<{ data: InstanceTypes }>;

  /**
   * Retrieves a list of your running instances.  Pagination is opt-in. If you send neither `page_size` nor `page_token`, the response contains every instance, oldest first, and `page_token` is null. If you send either, results are paged newest first, `page_size` (default 50) per page; pass the returned `page_token` to get the next page.
   */
  listInstances: (input: {
    /** Maximum number of results per page. Can be between 1 and 100. The default is 50. */
    page_size?: number;
    /** A page token for cursor-based pagination. */
    page_token?: string;
    /** If provided, the resulting list will only include instances that are part of a cluster with this unique identifier (ID). */
    cluster_id?: string;
    /** The unique identifier (ID) of the workspace to filter by */
    workspace_id?: string;
  }) => Promise<{ data: (Instance)[]; page_token: string | null }>;

  /**
   * Retrieves the details of a specific instance, including whether or not the instance is running.
   */
  getInstance: (input: {
    /** The unique identifier (ID) of the instance */
    id: string;
  }) => Promise<{ data: Instance }>;

  /**
   * Updates the details of the specified instance.
   */
  postInstance: (input: {
    /** The new, user-provided name for the instance. */
    name?: string;
    /** The new tags for the instance. If provided, this replaces the existing tags (an empty list clears them). If not provided, the tags will not be updated. */
    tags?: (RequestedTagEntry)[];
    /** The unique identifier (ID) of the instance */
    id: string;
  }) => Promise<{ data: Instance }>;

  /**
   * Retrieves a list of available regions.
   */
  listRegions: () => Promise<{ data: (Region)[] }>;

  /**
   * Retrieves the roles available to the requestor.
   */
  listRoles: (input: {
    /** Maximum number of results per page. Can be between 1 and 100. The default is 50. */
    page_size?: number;
    /** A page token for cursor-based pagination. */
    page_token?: string;
    /** Search against the role name and description. Unless order_by is given, results are ranked best match first. */
    search?: string;
    /** Filter to account roles or workspace roles. If omitted, both are returned. */
    role_type?: RoleType;
    /** Filter to built-in roles (true) or custom roles (false). If omitted, both are returned. */
    is_builtin?: boolean;
    /** Only return roles that grant every listed permission. Repeat the parameter to require several. */
    permission_ids?: (string)[];
    /** The field to sort by. Defaults to relevance when search is given and created_at otherwise. relevance requires search. */
    order_by?: RoleOrderByField;
    /** The sort direction. Defaults to desc for created_at and relevance and asc for every other field. */
    direction?: SortDirection;
  }) => Promise<{ data: (Role)[]; page_token: string | null }>;

  /**
   * Retrieves details about the specified role.
   */
  getRole: (input: {
    /** The unique identifier (ID) of the role. */
    role_id: string;
  }) => Promise<{ data: Role }>;

  /**
   * Retrieves a list of your SSH keys.
   */
  listSshKeys: (input: {
    /** The unique identifier (ID) of the workspace to filter by */
    workspace_id?: string;
  }) => Promise<{ data: (SshKey)[] }>;

  /**
   * Add an SSH key to your Lambda Cloud account. You can upload an existing public key, or you can generate a new key pair.  -  To use an existing key pair, set the `public_key` property in the request body    to your public key.  -  To generate a new key pair, omit the `public_key` property from the request    body.  :::note{type="attention" title="Important"} Lambda doesn't store your private key after it's been generated. If you generate a new key pair, make sure to save the resulting private key locally. :::  For example, to generate a new key pair and associate it with a Lambda On-Demand Cloud instance:  1. Generate the key pair. The command provided below automatically extracts and     saves the returned private key to a new file called `key.pem`. Replace     `<NEW-KEY-NAME>` with the name you want to assign to the SSH key:      ```bash     curl --request POST --url 'https://cloud.lambda.com/api/v1/ssh-keys' \     --fail \     --header "Authorization: Bearer ${LAMBDA_API_KEY}" \     --data '{"name": "<NEW-KEY-NAME>"}' \     | jq -r '.data.private_key' > key.pem     ```  2. Next, set the private key's permissions to read-only:      ```bash     chmod 400 key.pem     ```  3. Launch a new instance. Replace `<NEW-KEY-NAME>` with the name you assigned    to your SSH key.      ```bash     curl --request POST 'https://cloud.lambda.com/api/v1/instance-operations/launch' \     --fail \     --header "Authorization: Bearer ${LAMBDA_API_KEY}" \     --data '{"region_name":"us-west-1","instance_type_name":"gpu_1x_a10","ssh_key_names":["<NEW-KEY-NAME>"],"file_system_names":[],"name":"My Instance"}'     ```  4. From your local terminal, establish an SSH connection to the instance.    Replace `<INSTANCE-IP>` with the public IP of the instance:      ```bash     ssh -i key.pem <INSTANCE-IP>     ```
   */
  addSshKey: (input: {
    /** The name of the SSH key. */
    name: string;
    /** The public key to store. Omit this to generate a new key pair. */
    public_key?: string;
    /** The unique identifier (ID) of the workspace that will own this SSH key. Defaults to the account's default workspace. */
    workspace_id?: string;
  }) => Promise<{ data: GeneratedSshKey | SshKey }>;

  /**
   * Deletes the specified SSH key.
   */
  deleteSshKey: (input: {
    /** The unique identifier (ID) of the SSH key to delete */
    id: string;
  }) => Promise<{ data: EmptyResponse }>;

  /**
   * Retrieves a list of support tickets for your account.
   */
  listTickets: (input: {
    /** The current status of a support ticket. */
    status?: (TicketStatus)[];
    /** The type of support ticket. */
    type?: (TicketType)[];
    /** The severity level for incident tickets. */
    severity?: (TicketSeverity)[];
    /** The priority level of a support ticket. */
    priority?: (TicketPriority)[];
    /** The serial number of the affected device. Matching is case-insensitive. */
    device_serial?: (string)[];
    /** Specifies the field used to sort the list of tickets. */
    order_by?: TicketOrderByField;
    /** Specifies the order in which to sort the list of tickets. */
    direction?: SortDirection;
    /** A page token. Provide this token in your next request to retrieve the next page of results. If there are no additional pages, this field has a null value. */
    page_token?: string;
  }) => Promise<{ data: TicketListResponse }>;

  /**
   * Creates a new support ticket.
   */
  createTicket: (input: {
    /** A short summary of the issue. */
    subject: string;
    /** An initial description of the issue or request. When you make an API request to list the comments on this ticket, this will appear as the first public comment in the list. */
    description: string;
    type: TicketRequestType;
    /** The severity level of the issue. Required for incident tickets, must not be provided for service requests. */
    severity?: TicketSeverity;
    /** The priority level of the ticket. */
    priority?: TicketPriority;
    /** The IP address of the affected node. */
    ip?: string;
    /** The ID of the affected on-demand instance. */
    instance_id?: string;
    /** The ID of the affected 1CC or Supercluster. */
    cluster_id?: string;
    /** The hostname of the affected device. */
    hostname?: string;
    /** The serial number of the affected device. */
    device_serial?: string;
    /** The email address to associate with the ticket's requester. */
    requester_email?: string;
    /** The list of devices affected by the issue. */
    affected_devices?: (string)[];
  }) => Promise<{ data: TicketCreateResponse }>;

  /**
   * Retrieves a specific support ticket by ID.
   */
  getTicket: (input: {
    /** The ticket ID. */
    ticket_id: string;
  }) => Promise<{ data: Ticket }>;

  /**
   * Updates a support ticket status, severity, or priority, or adds a comment to the ticket. Returns a 202. Ticket updates happen asynchronously so to see the result of an update, re-query the tickets API.
   */
  updateTicket: (input: {
    /** The new status to set the ticket to. */
    status?: string;
    /** The new severity level to set the ticket to. */
    severity?: TicketSeverity;
    /** The new priority level to set the ticket to. */
    priority?: TicketPriority;
    /** Adds a new comment. */
    comment?: TicketCommentInput;
    /** The list of devices affected by the issue. */
    affected_devices?: (string)[];
    /** The ticket ID. */
    ticket_id: string;
  }) => Promise<{ data: EmptyResponse }>;

  /**
   * Retrieves all attachments for a ticket.
   */
  listAttachments: (input: {
    /** The ticket ID. */
    ticket_id: string;
    /** The current status of an attachment upload. */
    status?: AttachmentUploadStatus;
  }) => Promise<{ data: AttachmentListResponse }>;

  /**
   * Start the upload process for a ticket attachment. Returns a presigned URL for direct upload to storage.
   */
  initiateAttachmentUpload: (input: {
    /** The original filename. */
    filename: string;
    /** The MIME type of the attachment, such as `application/gzip` for a .gz file or text/plain for a plaintext file. */
    content_type: string;
    /** The file size in bytes. The file size must be one or more bytes. */
    size_bytes: number;
    /** The ticket ID. */
    ticket_id: string;
  }) => Promise<{ data: AttachmentInitiateResponse }>;

  /**
   * Delete an attachment.
   */
  deleteAttachment: (input: {
    /** The ticket ID. */
    ticket_id: string;
    /** The attachment ID. */
    attachment_id: string;
  }) => Promise<{ data: EmptyResponse }>;

  /**
   * Mark attachment upload as complete after client finishes uploading to storage.
   */
  completeAttachmentUpload: (input: {
    /** The ticket ID. */
    ticket_id: string;
    /** The attachment ID. */
    attachment_id: string;
  }) => Promise<{ data: Attachment }>;

  /**
   * Generate a temporary download URL for an attachment.
   */
  getAttachmentDownloadUrl: (input: {
    /** The ticket ID. */
    ticket_id: string;
    /** The attachment ID. */
    attachment_id: string;
  }) => Promise<{ data: AttachmentDownloadResponse }>;

  /**
   * Lists the workspaces the requester is a member of, by default (when `view=membership`), or all workspaces in the account (when `view=all`). The `view=all` option requires the `iam:workspace:read` permission on the account.
   */
  listWorkspaces: (input: {
    view?: "membership" | "all";
  }) => Promise<{ data: (Workspace)[] }>;

  /**
   * Creates a workspace with the specified name and makes the requester a member.
   */
  createWorkspace: (input: {
    /** The name of the workspace. */
    name: string;
  }) => Promise<{ data: Workspace }>;

  /**
   * Retrieves the details of a specific workspace.
   */
  getWorkspace: (input: {
    /** The unique identifier (ID) of the workspace */
    id: string;
  }) => Promise<{ data: Workspace }>;

  /**
   * Updates a workspace. This is a partial update that allows updating the name.
   */
  updateWorkspace: (input: {
    /** The new name for the workspace. If not provided, the name will not be updated. */
    name?: string;
    /** The unique identifier (ID) of the workspace */
    id: string;
  }) => Promise<{ data: Workspace }>;

  /**
   * Deletes the workspace with the specified ID.
   */
  deleteWorkspace: (input: {
    /** The unique identifier (ID) of the workspace */
    id: string;
  }) => Promise<{ data: EmptyResponse }>;

  /**
   * Retrieves a list of all memberships for a workspace.
   */
  listWorkspaceMemberships: (input: {
    /** The unique identifier (ID) of the workspace. */
    workspace_id: string;
  }) => Promise<{ data: (WorkspaceMembership)[] }>;

  /**
   * Adds an identity to a workspace.
   */
  createWorkspaceMembership: (input: {
    member_type?: WorkspaceMemberType;
    member_id: string;
    /** Workspace roles to assign to the new member.  When omitted, the built-in Workspace Member role is assigned. An empty list assigns no roles. */
    role_ids?: (string)[];
    /** The unique identifier (ID) of the workspace. */
    workspace_id: string;
  }) => Promise<{ data: WorkspaceMembership }>;

  /**
   * Retrieves the details of a specific workspace membership.
   */
  getWorkspaceMembership: (input: {
    /** The unique identifier (ID) of the workspace. */
    workspace_id: string;
    /** The unique identifier (ID) of the membership. */
    membership_id: string;
  }) => Promise<{ data: WorkspaceMembership }>;

  /**
   * Removes an identity or group from a workspace. Cascades to related workspace-scoped role assignments.
   */
  deleteWorkspaceMembership: (input: {
    /** The unique identifier (ID) of the workspace. */
    workspace_id: string;
    /** The unique identifier (ID) of the membership. */
    membership_id: string;
  }) => Promise<{ data: EmptyResponse }>;
};

export * from "./schemas.js";
