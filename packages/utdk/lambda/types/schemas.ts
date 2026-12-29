export type Account = {
  /** The unique identifier for the account. */
  id: string;
  /** The name of the account. */
  name?: string;
};

export type AccountRoleScope = {
  /** Account-wide scope. */
  type: string;
};

export type ApiKeyCreatedResponse = {
  /** The unique identifier (ID) of the API key. */
  id: string;
  /** The user-defined name of the API key. */
  name: string;
  /** The unique identifier (ID) of the identity that owns the API key. */
  identity_id: string;
  /** The date and time at which the API key was created. Formatted as an ISO 8601 timestamp. */
  created_at: string;
  /** The date and time at which the API key will expire. Formatted as an ISO 8601 timestamp. Returns `null` if no expiration period was set during key creation. */
  expires_at: string | null;
  /** The date and time at which the API key was last used. Formatted as an ISO 8601 timestamp. Returns `null` if the key hasn't been used. */
  last_used_at: string | null;
  /** The current status of the API key. */
  status: ApiKeyStatus;
  /** Whether the owning identity is a user or a service identity. */
  identity_type?: IdentityType;
  /** The owning identity's display name: a user's full name or a service identity's name. Empty when the identity has no name on record. */
  identity_display_name?: string;
  /** The newly created API key. */
  api_key: string;
};

export type ApiKeyResponse = {
  /** The unique identifier (ID) of the API key. */
  id: string;
  /** The user-defined name of the API key. */
  name: string;
  /** The unique identifier (ID) of the identity that owns the API key. */
  identity_id: string;
  /** The date and time at which the API key was created. Formatted as an ISO 8601 timestamp. */
  created_at: string;
  /** The date and time at which the API key will expire. Formatted as an ISO 8601 timestamp. Returns `null` if no expiration period was set during key creation. */
  expires_at: string | null;
  /** The date and time at which the API key was last used. Formatted as an ISO 8601 timestamp. Returns `null` if the key hasn't been used. */
  last_used_at: string | null;
  /** The current status of the API key. */
  status: ApiKeyStatus;
  /** Whether the owning identity is a user or a service identity. */
  identity_type?: IdentityType;
  /** The owning identity's display name: a user's full name or a service identity's name. Empty when the identity has no name on record. */
  identity_display_name?: string;
};

export type ApiKeyStatus = "active" | "expired";

/** Attachment metadata. */
export type Attachment = {
  /** The unique identifier for the attachment. */
  id: string;
  /** The original filename. */
  filename: string;
  /** The MIME type of the attached file. */
  content_type: string;
  /** The attached file's size in bytes. */
  size_bytes: number;
  /** The current upload status of the attachment. */
  upload_status: AttachmentUploadStatus;
  /** The date and time at which the attachment finished uploading. Formatted as an ISO 8601 timestamp. Omitted if the attachment hasn't been uploaded yet. */
  uploaded_at?: string;
  /** The date and time at which the attachment was created. Formatted as an ISO 8601 timestamp. */
  created_at: string;
};

/** The response with the download URL. */
export type AttachmentDownloadResponse = {
  /** A presigned URL for downloading the file. */
  download_url: string;
  /** The URL expiration time in seconds. */
  expires_in: number;
};

/** Response with upload instructions. */
export type AttachmentInitiateResponse = {
  /** The unique identifier for the attachment. */
  attachment_id: string;
  /** A presigned URL. Use this URL to directly upload the attachment to storage. */
  upload_url: string;
  /** The HTTP method to use when uploading your attachment (PUT or POST). */
  upload_method: string;
  /** The current upload status of your attachment. */
  upload_status: AttachmentUploadStatus;
  /** The window of time, in seconds, that the provided presigned URL is available to be uploaded to. */
  expires_in: number;
};

/** Response containing list of attachments. */
export type AttachmentListResponse = {
  /** Retrieves all attachments associated with the specified ticket. If status is omitted, only uploaded attachments will be returned. */
  attachments: (Attachment)[];
};

/** The current status of an attachment upload. */
export type AttachmentUploadStatus = "pending" | "uploaded" | "failed" | "deleted";

/** Audit event in the account's audit log. To view the full catalog of possible audit events, visit [Access and security > Audit logs](https://docs.lambda.com/public-cloud/access-security#audit-logs) in the Lambda Cloud documentation. */
export type AuditEvent = {
  /** The service in which the action was performed. */
  service_name: string;
  /** The type of resource that was affected. */
  resource_name: string;
  /** The action that was performed. */
  action: string;
  /** The version of the event catalog schema. */
  catalog_version: string;
  /** The unique identifier (ID) for this audit event. */
  event_id: string;
  /** The UTC timestamp for when the event occurred (ISO 8601 format). */
  event_time: string;
  /** The Lambda Resource Name (LRN) of the actor who performed the action. This is the stable identifier for the actor; emails and display names can change or be reassigned over time. */
  actor_lrn: string | null;
  /** The email address of the actor, resolved at read time from the actor's identity. Reflects the current email, not the email at the time of the event. `null` for service identities (which have no email), system-generated events, and actors that no longer resolve to an identity in this account. */
  actor_email: string | null;
  /** A human-readable name for the actor, resolved at read time: the user's full name, or the display name of a service identity. `null` when unavailable or when the actor no longer resolves to an identity in this account. */
  actor_display_name: string | null;
  /** The Lambda Resource Names (LRNs) of the resources affected by this action. */
  resource_lrns: (string)[];
  /** The Lambda Resource Name (LRN) of the account that owns the affected resources. */
  resource_owner_lrn: string | null;
  /** The Lambda Resource Name (LRN) of the API key used to authenticate the request, if applicable. */
  request_api_key_lrn: string | null;
  /** The Lambda Resource Name (LRN) of the workspace the affected resources belong to, if applicable. */
  workspace_lrn: string | null;
  /** The IP address the request originated from. Shows `lambda-internal` for actions performed by Lambda staff. `null` for system-generated events and events recorded before this field was introduced. */
  client_ip: string | null;
  /** The User-Agent header supplied by the client that made the request. This value is client-controlled and informational only. `null` for system-generated events and events recorded before this field was introduced. */
  client_user_agent: string | null;
  /** The interface the request came through: `console` (the Lambda console), `api` (the Lambda Cloud API), `scim` (the SCIM API, called by your identity provider), or `system` (generated by Lambda systems without a request). `null` when the surface could not be determined (for example, unauthenticated requests) and for events recorded before this field was introduced. */
  surface: string | null;
  /** The result of the audited action, including its status and the HTTP status code when the action originated from an API request. `null` for events recorded before this field was introduced. */
  result: AuditResult | null;
  /** Additional event-specific details. The exact keys returned vary by event type. */
  additional_details: { [key: string]: unknown };
};

/** The result of an audited action. */
export type AuditResult = {
  status: ResultStatus;
  status_code?: number | null;
};

export type CreateServiceIdentityRequest = {
  /** The type of identity to create. Defaults to `service`. */
  identity_type?: string;
  /** A user-provided name for the identity. */
  display_name: string;
  /** The IDs of the account roles to assign to the new identity. To view a list of account roles and their role IDs, call [List roles](#listRoles) and filter by `role_type`. */
  role_ids?: (string)[];
};

export type CreateUserIdentityRequest = {
  /** The type of identity to create. */
  identity_type: string;
  /** Email address for the identity. Must not be in use by another identity. */
  email: string;
  /** The first name of the user. */
  first_name?: string;
  /** The last name of the user. */
  last_name?: string;
  /** The IDs of the account roles to assign to the new identity. To view a list of account roles and their role IDs, call [List roles](#listRoles) and filter by `role_type`. When omitted, the identity receives the default account-member role. */
  role_ids?: (string)[];
};

export type EmptyResponse = { [key: string]: unknown };

/** Information about a shared filesystem. */
export type Filesystem = {
  /** The unique identifier (ID) of the filesystem. */
  id: string;
  /** The name of the filesystem. */
  name: string;
  /** The DEFAULT absolute path indicating where on instances the filesystem will be mounted. If `file_system_mounts` were used at launch time, the actual mount point is in the instance response. */
  mount_point: string;
  /** The workspace in which the filesystem was created. */
  workspace_id?: string;
  /** The date and time at which the filesystem was created. Formatted as an ISO 8601 timestamp. */
  created: string;
  /** The user in your Team that created the filesystem. */
  created_by: User;
  /** Whether the filesystem is currently mounted to an instance. Filesystems that are mounted cannot be deleted. */
  is_in_use: boolean;
  /** The region in which the filesystem is deployed. */
  region: Region;
  /** The approximate amount of storage used by the filesystem in bytes. This estimate is updated every few hours. */
  bytes_used?: number;
};

export type FilesystemDeleteResponse = {
  /** The unique identifiers of the filesystems that were deleted. */
  deleted_ids: (string)[];
};

/** The mount point for a filesystem mounted to an instance. */
export type FilesystemMountEntry = {
  /** The absolute path indicating where on the instance the filesystem will be mounted. */
  mount_point: string;
  /** The id of the filesystem to mount to the instance. */
  file_system_id: string;
};

export type FirewallRule = {
  /** The protocol to which the rule applies. */
  protocol: NetworkProtocol;
  /** An inclusive range of network ports specified as `[min, max]`. Not allowed for the `icmp` protocol but required for the others.  To specify a single port, list it twice (for example, `[22,22]`). */
  port_range?: (number)[];
  /** The set of source IPv4 addresses from which you want to allow inbound traffic. These addresses must be specified in CIDR notation. You can specify individual public IPv4 CIDR blocks such as `1.2.3.4` or `1.2.3.4/32`, or you can specify `0.0.0.0/0` to allow access from any address.  This value is a string consisting of a public IPv4 address optionally followed by a slash (/) and an integer mask (the network prefix). If no mask is provided, the API assumes `/32` by default. */
  source_network: string;
  /** A human-readable description of the rule. */
  description: string;
};

/** A collection of firewall rules that can be associated with instances. */
export type FirewallRuleset = {
  /** The unique identifier of the firewall ruleset. */
  id: string;
  /** The name of the firewall ruleset. */
  name: string;
  /** The region in which the firewall ruleset is deployed. */
  region: Region;
  /** The list of firewall rules in this ruleset. */
  rules: (FirewallRule)[];
  /** The workspace in which the firewall ruleset was created. */
  workspace_id?: string;
  /** The date and time at which the firewall ruleset was created. Formatted as an ISO 8601 timestamp. */
  created: string;
  /** The IDs of instances this firewall ruleset is associated with. */
  instance_ids: (string)[];
};

/** Reference to a firewall ruleset. */
export type FirewallRulesetEntry = {
  /** The unique identifier of the firewall ruleset. */
  id: string;
};

/** Information about a server-generated SSH key. */
export type GeneratedSshKey = {
  /** The unique identifier (ID) of the SSH key. */
  id: string;
  /** The name of the SSH key. */
  name: string;
  /** The public key for the SSH key. */
  public_key: string;
  /** The unique identifier (ID) of the workspace that owns this SSH key. */
  workspace_id?: string;
  /** The private key generated in the SSH key pair. Store this value locally; Lambda does not retain the private key server-side. */
  private_key: string;
};

/** Firewall rules that apply across all regions. */
export type GlobalFirewallRuleset = {
  /** The unique identifier of the firewall ruleset. */
  id: string;
  /** The name of the firewall ruleset. */
  name: string;
  /** The list of firewall rules in this ruleset. */
  rules: (FirewallRule)[];
  /** The workspace in which these firewall rules exist. */
  workspace_id?: string;
};

export type Group = {
  /** The unique identifier (ID) of the group. */
  id: string;
  /** The ID of the account that the group belongs to. */
  account_id: string;
  /** The name of the group. */
  name: string;
  /** The description of the group. */
  description: string | null;
};

export type GroupMembership = {
  /** The unique identifier (ID) of the group membership. */
  id: string;
  /** The unique identifier (ID) of the group. */
  group_id: string;
  /** The unique identifier (ID) of the identity that is a member of the group. */
  member_id: string;
  /** The member's type. */
  member_type: string;
};

/** A group an identity belongs to. Dashboard-only.  Carries the membership id so the caller can remove the identity from the group without a second lookup: the delete route is addressed by membership, not by (group, identity). */
export type IdentityGroup = {
  /** The unique identifier (ID) of the group. */
  id: string;
  /** The ID of the account that the group belongs to. */
  account_id: string;
  /** The name of the group. */
  name: string;
  /** The description of the group. */
  description: string | null;
  /** The unique identifier (ID) of the membership linking the identity to this group. */
  membership_id: string;
  /** The date and time at which the identity joined the group. Formatted as an ISO 8601 timestamp. */
  membership_created_at?: string;
};

/** The status of a user identity, open to future values. */
export type IdentityStatus = "active" | "inactive";

export type IdentityType = "user" | "service";

/** An available machine image in Lambda Cloud. */
export type Image = {
  /** The unique identifier (ID) for an image. */
  id: string;
  /** The date and time that the image was created. */
  created_time: string;
  /** The date and time that the image was last updated. */
  updated_time: string;
  /** The human-readable identifier for an image. */
  name: string;
  /** Additional information about the image. */
  description: string;
  /** The family the image belongs to. */
  family: string;
  /** The image version. */
  version: string;
  /** The CPU architecture the image supports. */
  architecture: ImageArchitecture;
  /** The region in which this image is available. */
  region: Region;
};

export type ImageArchitecture = "x86_64" | "arm64";

/** Specifies the image to use by its family name. */
export type ImageSpecificationFamily = {
  /** The family name of the image. */
  family: string;
};

/** Specifies the image to use by its unique identifier. */
export type ImageSpecificationId = {
  id: string;
};

/** Detailed information about the instance. */
export type Instance = {
  /** The unique identifier of the instance. */
  id: string;
  /** If set, the user-provided name of the instance. */
  name?: string;
  /** The public IPv4 address of the instance. */
  ip?: string;
  /** The private IPv4 address of the instance. */
  private_ip?: string;
  status: InstanceStatus;
  /** The names of the SSH keys that are allowed to access the instance. */
  ssh_key_names: (string)[];
  /** The names of the filesystems mounted to the instance. If no filesystems are mounted, this array is empty. */
  file_system_names: (string)[];
  /** The filesystems, along with the mount paths, mounted to the instances. If no filesystems are mounted, this parameter will be missing from the response. */
  file_system_mounts?: (FilesystemMountEntry)[];
  /** The region in which the instance is deployed. */
  region: Region;
  /** Detailed information about the instance's instance type. */
  instance_type: InstanceType;
  /** The unique identifier (ID) of the workspace that owns the instance. */
  workspace_id?: string;
  /** The machine image the instance booted from. Absent when it can no longer be resolved, such as for a terminated instance. */
  image?: InstanceImage;
  /** The hostname assigned to this instance, which resolves to the instance's IP. */
  hostname?: string;
  /** The secret token used to log into the JupyterLab server hosted on the instance. */
  jupyter_token?: string;
  /** The URL that opens the JupyterLab environment on the instance. */
  jupyter_url?: string;
  /** When the instance first became healthy, or null if it never has. */
  first_healthy: string | null;
  /** A set of status objects representing the current availability of common instance operations. */
  actions: InstanceActionAvailability;
  /** Key/value pairs representing the instance's tags. */
  tags?: (TagEntry)[];
  /** The firewall rulesets associated with this instance. */
  firewall_rulesets?: (FirewallRulesetEntry)[];
};

export type InstanceActionAvailability = {
  /** Indicates whether the instance is currently able to be migrated. If not, describes why the operation is blocked. */
  migrate: InstanceActionAvailabilityDetails;
  /** Indicates whether the instance is currently able to be rebuilt. If not, describes why the operation is blocked. */
  rebuild: InstanceActionAvailabilityDetails;
  /** Indicates whether the instance is currently able to be restarted. If not, describes why the operation is blocked. */
  restart: InstanceActionAvailabilityDetails;
  /** Indicates whether the instance is currently eligible for a cold reboot. If not, describes why the operation is blocked.  Deprecated: use `power_cycle` instead, which reports the same availability. */
  cold_reboot: InstanceActionAvailabilityDetails;
  /** Indicates whether the instance is currently eligible for a power cycle. If not, describes why the operation is blocked. */
  power_cycle: InstanceActionAvailabilityDetails;
  /** Indicates whether the instance is currently able to be terminated. If not, describes why the operation is blocked. */
  terminate: InstanceActionAvailabilityDetails;
};

export type InstanceActionAvailabilityDetails = {
  /** If set, indicates that the relevant operation can be performed on the instance in its current state. */
  available: boolean;
  /** A code representing the instance state that is blocking the operation. Only provided if the operation is blocked. */
  reason_code?: InstanceActionUnavailableCode | string;
  /** A longer description of why this operation is currently blocked. Only provided if the operation is blocked. */
  reason_description?: string;
};

export type InstanceActionUnavailableCode = "vm-has-not-launched" | "vm-is-too-old" | "vm-is-terminating" | "vm-action-in-progress" | "vm-action-unavailable-bare-metal" | "vm-action-unavailable-virtualized";

/** The machine image an instance booted from. */
export type InstanceImage = {
  /** The unique identifier (ID) of the image. */
  id: string;
  /** The family the image belongs to. */
  family: string;
};

export type InstanceLaunchResponse = {
  /** The unique identifiers (IDs) of the launched instances. */
  instance_ids: (string)[];
};

export type InstanceRestartResponse = {
  /** The list of instances that were successfully restarted. */
  restarted_instances: (Instance)[];
};

/** The current status of the instance. */
export type InstanceStatus = "booting" | "active" | "unhealthy" | "terminated" | "terminating" | "preempted";

export type InstanceTerminateResponse = {
  /** The list of instances that were successfully terminated. */
  terminated_instances: (Instance)[];
};

export type InstanceType = {
  /** The name of the instance type. */
  name: string;
  /** A description of the instance type. */
  description: string;
  /** The type of GPU used by this instance type. */
  gpu_description: string;
  /** The price of the instance type in US cents per hour. */
  price_cents_per_hour: number;
  /** Detailed technical specifications for the instance type. */
  specs: InstanceTypeSpecs;
  /** The CPU architecture of the instance type. */
  architecture: InstanceTypeArchitecture;
};

/** CPU architecture of an instance type. */
export type InstanceTypeArchitecture = "x86_64" | "arm64";

export type InstanceTypeSpecs = {
  /** The number of virtual CPUs. */
  vcpus: number;
  /** The amount of RAM in gibibytes (GiB). */
  memory_gib: number;
  /** The amount of storage in gibibytes (GiB). */
  storage_gib: number;
  /** The number of GPUs. */
  gpus: number;
};

export type InstanceTypes = { [key: string]: InstanceTypesItem | undefined };

/** Detailed information and regional availability for the instance type. */
export type InstanceTypesItem = {
  /** The description, technical specifications, and metadata for this instance type. */
  instance_type: InstanceType;
  /** A list of the regions in which this instance type is available. */
  regions_with_capacity_available: (Region)[];
};

export type NetworkProtocol = "tcp" | "udp" | "icmp" | "all";

export type Region = {
  /** The region code. */
  name: string;
  /** The region description. */
  description: string;
};

/** The mount point for a filesystem mounted to an instance. */
export type RequestedFilesystemMountEntry = {
  /** The absolute path indicating where on the instance the filesystem will be mounted. */
  mount_point: string;
  /** The id of the filesystem to mount to the instance. */
  file_system_id: string;
};

export type RequestedTagEntry = {
  /** The key of the tag. On instances, keys starting with `lambda-ai-` are reserved. */
  key: string;
  /** The value of the tag. */
  value: string;
};

/** The result of an audited action, open to future status values. */
export type ResultStatus = "success" | "failure";

export type Role = {
  /** The unique identifier (ID) of the role. */
  id: string;
  /** The name of the role. */
  name: string;
  /** The type of the role. */
  role_type: RoleType;
  /** The description of the role. */
  description: string;
  /** The permissions included in the role. */
  permission_ids: (string)[];
  /** Whether the role is a built-in (predefined) role. */
  is_builtin: boolean;
  /** The time the role was created. */
  created_at: string;
};

export type RoleAssignmentSource = {
  /** The group whose membership grants this inherited assignment. */
  via_group_id: string;
};

export type RoleAssignmentSourceType = "direct" | "group";

/** A role assignment that grants a role. */
export type RoleBackedRoleAssignment = {
  /** The unique identifier (ID) of the role assignment. */
  id: string;
  /** The source of the role assignment. Appears only when the role assignment is inherited from a group. */
  source?: RoleAssignmentSource;
  /** The role assignment's type. */
  role_assignment_type: string;
  /** The unique identifier (ID) of the role. */
  role_id: string;
  /** The name of the role. */
  role_name: string;
  /** The scope at which the role is assigned. */
  scope: AccountRoleScope | WorkspaceRoleScope;
};

export type RoleOrderByField = "name" | "description" | "role_type" | "is_builtin" | "created_at" | "relevance";

export type RoleScopeType = "account" | "workspace" | "resource";

export type RoleType = "account" | "workspace";

/** Information about a stored SSH key that can be used to access instances over SSH. */
export type SshKey = {
  /** The unique identifier (ID) of the SSH key. */
  id: string;
  /** The name of the SSH key. */
  name: string;
  /** The public key for the SSH key. */
  public_key: string;
  /** The unique identifier (ID) of the workspace that owns this SSH key. */
  workspace_id?: string;
};

export type ServiceIdentity = {
  /** The unique identifier (ID) of the identity. */
  id: string;
  /** The ID of the account that the identity belongs to. */
  account_id: string;
  /** The type of the identity. */
  identity_type: string;
  /** The time the identity was created. */
  created_at?: string;
  /** The display name of the service identity. */
  display_name: string;
  /** Whether this service identity is managed by Lambda. */
  is_managed: boolean;
};

/** The direction to sort results in. */
export type SortDirection = "asc" | "desc";

export type TagEntry = {
  /** The key of the tag. */
  key: string;
  /** The value of the tag. */
  value: string;
};

export type Ticket = {
  /** The unique identifier for the ticket. */
  id: string;
  /** A short summary of the issue. */
  subject: string;
  /** The initial text provided when creating the issue or request. */
  description: string;
  type?: TicketType;
  /** The severity level of the issue represented by the ticket. Omitted if the ticket isn't an `incident`. */
  severity?: TicketSeverity;
  /** The priority level of the ticket. */
  priority?: TicketPriority;
  /** The current status of the ticket. */
  status: TicketStatus;
  /** The external ticketing provider name (e.g., "zendesk"). */
  external_ticket_provider?: string;
  /** The external provider ticket ID (e.g., Zendesk ticket ID). */
  external_ticket_id?: string;
  /** The hostname of the affected device. */
  hostname?: string;
  /** The serial number of the affected device. */
  device_serial?: string;
  /** The date and time at which the ticket was created. Formatted as an ISO 8601 timestamp. */
  created_at: string;
  /** The date and time at which the ticket was last updated. Formatted as an ISO 8601 timestamp. */
  updated_at?: string;
  /** The date and time at which the ticket was resolved. Formatted as an ISO 8601 timestamp. */
  resolved_at?: string;
  /** The list of devices affected by the issue. */
  affected_devices?: (string)[];
  /** The ticket's full comment history. */
  comments: (TicketComment)[];
};

export type TicketComment = {
  /** Comment text. */
  body: string;
  /** The identifier of the comment author. */
  author: string;
  /** The date and time at which the comment was created. Formatted as an ISO 8601 timestamp. */
  created_at: string;
};

export type TicketCommentInput = {
  /** The text of the new comment. */
  body: string;
};

export type TicketCreateResponse = {
  /** The unique identifier for the ticket. */
  id: string;
  /** The external ticketing provider name (e.g., "zendesk"). */
  external_ticket_provider?: string;
  /** The external provider ticket ID (e.g., Zendesk ticket ID). */
  external_ticket_id?: string;
  /** The current status of the ticket. */
  status: TicketStatus;
  /** The type of issue or request. */
  type: TicketType;
  /** The severity level of the issue represented by the ticket. Omitted if the ticket isn't an `incident`. */
  severity?: TicketSeverity;
  /** The priority level of the ticket. */
  priority?: TicketPriority;
  /** The list of devices affected by the issue. */
  affected_devices?: (string)[];
  /** The hostname of the affected device. */
  hostname?: string;
  /** The serial number of the affected device. */
  device_serial?: string;
  /** The date and time at which the ticket was created. Formatted as an ISO 8601 timestamp. */
  created_at: string;
};

export type TicketListResponse = {
  /** The current page of tickets. */
  tickets: (Ticket)[];
  /** A page token. Provide this token in your next request to retrieve the next page of results. Null if there are no additional pages. */
  page_token: string | null;
};

/** Specifies the field used to sort the list of tickets. */
export type TicketOrderByField = "created_at" | "updated_at";

/** The priority level of a support ticket. */
export type TicketPriority = "low" | "normal" | "high" | "urgent";

/** The type of support ticket. */
export type TicketRequestType = "incident" | "service_request";

/** The severity level for incident tickets. */
export type TicketSeverity = "sev_1" | "sev_2" | "sev_3";

/** The current status of a support ticket. */
export type TicketStatus = "open" | "on_hold" | "pending" | "solved" | "confirm_solved";

/** The type of support ticket. */
export type TicketType = "service_request" | "incident" | "automated_event";

/** Information about a user in your Team. */
export type User = {
  /** The unique identifier for the user. */
  id: string;
  /** The email address of the user. */
  email: string;
  /** The status of the user's account. */
  status: UserStatus;
};

export type UserIdentity = {
  /** The unique identifier (ID) of the identity. */
  id: string;
  /** The ID of the account that the identity belongs to. */
  account_id: string;
  /** The type of the identity. */
  identity_type: string;
  /** The time the identity was created. */
  created_at?: string;
  /** The email address of the user. */
  email: string;
  /** Whether the user's email address has been verified. */
  is_verified: boolean;
  /** The first name of the user. */
  first_name?: string;
  /** The last name of the user. */
  last_name?: string;
  /** The status of the user. `active`: the user can sign in and use their API keys. `inactive`: the account's identity provider deactivated the user; the user keeps their access and API keys but cannot sign in or use the keys until the identity provider activates them again. */
  status?: IdentityStatus;
};

/** Status of the user's account. */
export type UserStatus = "active" | "deactivated";

/** A workspace provides logical isolation for resources within an account. */
export type Workspace = {
  /** The unique identifier (ID) of the workspace. */
  id: string;
  /** The name of the workspace. */
  name: string;
  /** The unique identifier of the account that owns this workspace. */
  account_id: string;
  /** The date and time at which the workspace was created. Formatted as an ISO 8601 timestamp. */
  created: string;
  /** Whether this is the default workspace for the account. */
  is_default: boolean;
};

export type WorkspaceMemberType = "identity" | "group";

/** A workspace membership, keyed on its own ID so identities and groups can be referenced uniformly. */
export type WorkspaceMembership = {
  id: string;
  workspace_id: string;
  /** The kind of entity referenced by `member_id`. */
  member_type: WorkspaceMemberType;
  /** The unique identifier of the identity or group that is a member of the workspace. */
  member_id: string;
};

export type WorkspaceRoleScope = {
  /** Workspace scope. */
  type: string;
  /** The workspace the assignment applies to. */
  workspace_id: string;
};
