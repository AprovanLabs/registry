/** A Tailscale device (sometimes referred to as *node* or *machine*), is any computer or mobile device that joins a tailnet.  Each device has a unique ID (`nodeId` in the schema below) that is used to identify the device in API calls. This ID can be found by going to the [Machines](https://login.tailscale.com/admin/machines) page in the admin console, selecting the relevant device, then finding the ID in the Machine Details section. You can also [list all devices](#tag/devices/get/tailnet/{tailnet}/devices) in the tailnet to get their `nodeId` values. */
export type Device = {
  /** A list of Tailscale IP addresses for the device, including both IPv4 (formatted as 100.x.y.z) and IPv6 (formatted as fd7a:115c:a1e0:a:b:c:d:e) addresses.  */
  addresses?: (string)[];
  /** The legacy identifier for a device; you can supply this value wherever {deviceId} is indicated in the endpoint. Note that although "id" is still accepted, "nodeId" is preferred.  */
  id?: string;
  /** The preferred identifier for a device; supply this value wherever {deviceId} is indicated in the endpoint.  */
  nodeId?: string;
  /** The user who registered the node. For untagged nodes,  this user is the device owner.  */
  user?: string;
  /** The MagicDNS name of the device. Learn more about MagicDNS at https://tailscale.com/docs/features/magicdns.  */
  name?: string;
  /** The machine name in the admin console. Learn more about machine names at https://tailscale.com/docs/concepts/machine-names.  */
  hostname?: string;
  /** The version of the Tailscale client software; this is empty for external devices.  */
  clientVersion?: string;
  /** 'true' if a Tailscale client version upgrade is available. This value is empty for external devices.  */
  updateAvailable?: boolean;
  /** The operating system that the device is running.  */
  os?: string;
  /** The date on which the device was added to the tailnet; this is empty for external devices.  */
  created?: string;
  /** Indicates if the device recently maintained a TCP connection to the Tailscale control server.  */
  connectedToControl?: boolean;
  /** When the device was last connected to the Tailscale control server. Omitted if the device has never been online or `connectedToControl` is true.  */
  lastSeen?: string;
  /** 'true' if the keys for the device will not expire. Learn more at https://tailscale.com/docs/features/access-control/key-expiry.  */
  keyExpiryDisabled?: boolean;
  /** The expiration date of the device's auth key. Learn more about key expiry at https://tailscale.com/docs/features/access-control/key-expiry.  */
  expires?: string;
  /** 'true' if the device has been authorized to join the tailnet; otherwise, 'false'. Learn more about device authorization at https://tailscale.com/docs/features/access-control/device-management/device-approval.  */
  authorized?: boolean;
  /** 'true', indicates that a device is not a member of the tailnet, but is shared in to the tailnet; if 'false', the device is a member of the tailnet. Learn more about node sharing at https://tailscale.com/docs/features/sharing.  */
  isExternal?: boolean;
  /** 'true', indicates that multiple devices are currently connected using the same node key, which is usually a sign of node state being copied between machines. If only one device is connected using this node's key, the field is omitted. If the number of live connections goes back to 0 or 1, this field is also omitted, meaning it's not sticky. In case an attacker steals node state from a legitimate node, they can mask their activities by not connecting concurrently with the legitimate node.  */
  multipleConnections?: boolean;
  /** For internal use and is not required for any API operations. This value is empty for external devices.  */
  machineKey?: string;
  /** Mostly for internal use, required for select operations, such as adding a node to a locked tailnet. Learn about tailnet locks at https://tailscale.com/docs/features/tailnet-lock.  */
  nodeKey?: string;
  /** 'true' if the device is not allowed to accept any connections over Tailscale, including pings. Learn more in the "Allow incoming connections" section of https://tailscale.com/docs/features/client/manage-preferences.  */
  blocksIncomingConnections?: boolean;
  /** The subnet routes for this device that have been approved by a tailnet admin. Learn more about subnet routes at https://tailscale.com/docs/features/subnet-routers.  */
  enabledRoutes?: (string)[];
  /** The subnets this device requests to expose. Learn more about subnet routes at https://tailscale.com/docs/features/subnet-routers.  */
  advertisedRoutes?: (string)[];
  /** clientConnectivity provides a report on the device's current physical network conditions.  */
  clientConnectivity?: { endpoints?: (string)[]; mappingVariesByDestIP?: boolean; latency?: { [key: string]: { preferred?: boolean; latencyMs?: number } | undefined }; clientSupports?: { hairPinning?: boolean | null; ipv6?: boolean | null; pcp?: boolean | null; pmp?: boolean | null; udp?: boolean | null; upnp?: boolean | null } };
  /** Lets you assign an identity to a device that is separate from human users, and use it as part of an ACL to restrict access. Once a device is tagged, the tag is the owner of that device. A single node can have multiple tags assigned. This value is empty for external devices. Learn more about tags at https://tailscale.com/docs/features/tags.  */
  tags?: (string)[];
  /** Indicates an issue with the tailnet lock node-key signature on this device. This field is only populated when tailnet lock is enabled.  */
  tailnetLockError?: string;
  /** The node's tailnet lock key. Every node generates a tailnet lock key (so the value will be present) even if tailnet lock is not enabled. Learn more about tailnet lock at https://tailscale.com/docs/features/tailnet-lock.  */
  tailnetLockKey?: string;
  /** 'true' if Tailscale SSH is enabled on this device. Learn more about Tailscale SSH at https://tailscale.com/docs/features/tailscale-ssh.  */
  sshEnabled?: boolean;
  /** Contains extra identifiers from the device when the tailnet it is connected to has device posture identification collection enabled. If the device has not opted-in to posture identification collection, this will contain {"disabled": true}. Learn more about posture identity at https://tailscale.com/docs/features/access-control/device-management/how-to/manage-identity.  */
  postureIdentity?: { serialNumbers?: (string)[]; disabled?: boolean };
  /** Reports the status of a single posture for a device.  */
  postureStatus?: { passing?: boolean; impacting?: boolean; failingAssertions?: (string)[] };
  /** 'true' if the device is ephemeral. Learn more about ephemeral nodes at https://tailscale.com/docs/features/ephemeral-nodes.  */
  isEphemeral?: boolean;
  /** distro provides details of the operating system distribution, if available.  */
  distro?: { name?: string; version?: string; codeName?: string };
};

export type DeviceRoutes = {
  /** The subnets this device requests to expose.  */
  advertisedRoutes?: (string)[];
  /** The subnet routes for this device that have been approved by a tailnet admin.  */
  enabledRoutes?: (string)[];
};

export type DevicePostureAttributes = {
  /** Contains all the posture attributes assigned to a node. Attribute values can be strings, numbers or booleans.  */
  attributes?: { [key: string]: string | number | boolean | undefined };
  /** Contains the expiry time for each posture attribute, if set.  */
  expiries?: { [key: string]: string | undefined };
};

/** A device invite is an invitation that shares a device with an external user (a user not in the device's tailnet).  Each device invite has a unique ID that is used to identify the invite in API calls. You can find all device invite IDs for a particular device by [listing all device invites](#tag/deviceinvites/POST/device/{deviceId}/device-invites) for a device. */
export type DeviceInvite = {
  /** The unique identifier for the invite. Supply this value wherever {deviceInviteId} is indicated in the endpoint.  */
  id?: string;
  /** The creation time of the invite.  */
  created?: string;
  /** The ID of the tailnet to which the shared device belongs.  */
  tailnetId?: number;
  /** The ID of the device being shared.  */
  deviceId?: number;
  /** The ID of the user who created the share invite.  */
  sharerId?: number;
  /** Specifies whether this device invite can be accepted more than once.  */
  multiUse?: boolean;
  /** Specifies whether the invited user is able to use the device as an exit node when the device is advertising as one.  */
  allowExitNode?: boolean;
  /** The email to which the invite was sent. If empty, the invite was not emailed to anyone, but the inviteUrl can be shared manually.  */
  email?: string;
  /** The last time the invite was attempted to be sent to Email. Only ever set if `email` is not empty.  */
  lastEmailSentAt?: string;
  /** The link to accept the invite. Anyone with this link can accept the invite. It is not restricted to the person to which the invite was emailed.  */
  inviteUrl?: string;
  /** `true` when the share invite has been accepted.  */
  accepted?: boolean;
  /** Set when the invite has been accepted. It holds information about the user who accepted the share invite.  */
  acceptedBy?: { id?: number; loginName?: string; profilePicUrl?: string };
};

/** A user invite is an active invitation that lets a user join a tailnet with a preassigned [user role](https://tailscale.com/docs/reference/user-roles).  Each user invite has a unique ID that is used to identify the invite in API calls. You can find all user invite IDs for a particular tailnet by [listing user invites](#tag/userinvites/get/tailnet/{tailnet}/user-invites). */
export type UserInvite = {
  /** The unique identifier for the invite. Supply this value wherever `userInviteId` is indicated in the endpoint.  */
  id: string;
  /** The tailnet user role to assign to the invited user upon accepting the invite.  */
  role: "member" | "admin" | "it-admin" | "network-admin" | "billing-admin" | "auditor";
  /** The ID of the tailnet to which the user was invited.  */
  tailnetId: number;
  /** The ID of the user who created the invite.  */
  inviterId: number;
  /** The email to which the invite was sent. If empty, the invite was not emailed to anyone, but the inviteUrl can be shared manually.  */
  email?: string;
  /** The last time the invite was attempted to be sent to Email. Only ever set if `email` is not empty.  */
  lastEmailSentAt?: string;
  /** Included when `email` is not part of the tailnet's domain, or when `email` is empty. It is the link to accept the invite.  When included, anyone with this link can accept the invite. It is not restricted to the person to which the invite was emailed.  When `email` is part of the tailnet's domain (has the same @domain.com suffix as the tailnet), the user can join the tailnet automatically by logging in with their domain email at https://login.tailscale.com/start. They'll be assigned the specified `role` upon signing in for the first time.  */
  inviteUrl?: string;
};

export type ConfigurationAuditLog = {
  /** Timestamp of the audit log event, in RFC 3339 format. */
  eventTime: string;
  /** The type of log (always "CONFIG"). */
  type: "CONFIG";
  /** Timestamp recording the time that the audit log rate limiter enqueued the record to be logged at a future time, in RFC 3339 format. */
  deferredAt?: string;
  /** Identifier assigned to one or more audit log events, all of which are the result of a single operation. */
  eventGroupID: string;
  /** The initiator of the action that generated the event, typically an API or user interface, like the Tailscale admin panel. */
  origin: "ADMIN_CONSOLE" | "CONFIG_API" | "CONTROL" | "IDENTITY_PROVIDER" | "NODE" | "SUPPORT_REQUEST" | "STRIPE" | "SECURITY_NOTIFICATION" | "LEGAL_NOTIFICATION" | "BORDER0_API";
  /** The person who caused the action related to this event. */
  actor: { id?: string; type?: "USER" | "NODE" | "AUTOMATED_WORKER" | "OAUTH_CLIENT" | "SCIM" | "MULLVAD" | "LOGSTREAM" | "SECRET_SCANNER" | "PAM_CONNECTOR" | "PAM_SERVICE_ACCOUNT"; loginName?: string; displayName?: string; tags?: (string)[] };
  /** The object of this event's action. */
  target: { id?: string; name?: string; type?: "TAILNET" | "USER" | "GROUP" | "NODE" | "API_KEY" | "INVITE" | "SHARE" | "BILLING" | "ADMIN_CONSOLE" | "WEB_INTERFACE" | "WEBHOOK_ENDPOINT" | "FAILED_REQUEST"; isEphemeral?: boolean; property?: "ACL" | "ACL_TAGS" | "ACCOUNT_EMAIL" | "ADDRESS" | "ALLOWED_IPS" | "AUTO_APPROVED_ROUTES" | "ATTRIBUTES" | "BILLING_OWNER" | "COLLECT_SERVICES" | "COLLECT_POSTURE_IDENTITY" | "MULLVAD_VPN" | "DNS_CONFIG" | "EMAIL" | "EXIT_NODE" | "FEATURE" | "FILE_SHARING" | "HTTPS" | "KEY_EXPIRY_TIME" | "KEY_EXPIRY" | "LOG_EXIT_FLOWS" | "LOGSTREAM_ENDPOINT" | "MAGIC_DNS" | "MACHINE_AUTH_NEEDED" | "MACHINE_APPROVAL_NEEDED" | "USER_APPROVAL_REQUIRED" | "MACHINE_NAME" | "MAX_KEY_DURATION" | "NETWORK_FLOW_LOGGING" | "GEOSTEERING" | "NODE_SHARE" | "TAILNET_INVITE" | "PAYMENT_INFO" | "POSTURE_IDENTITY" | "POSTURE_INTEGRATION" | "USER_ROLE" | "SCIM" | "SECURITY_EMAIL" | "STRIPE_CUSTOMER_ID" | "SUBSCRIPTION" | "SUBSCRIBED_EVENTS" | "SUPPORT_EMAIL" | "SECRET" | "TCD" | "TKA" | "AUTH_PROVIDER" | "ROUTE_SELECTION" };
  /** The type of change attempted against the `target`. */
  action: "LOGIN" | "LOGOUT" | "CREATE" | "UPDATE" | "DELETE" | "CANCEL" | "REVOKE" | "APPROVE" | "SUSPEND" | "RESTORE" | "ENABLE" | "DISABLE" | "ACCEPT" | "EXPIRED" | "PUSH_USER" | "PUSH_GROUP" | "VERIFY" | "JOIN_WAITLIST" | "INVITE" | "JOIN" | "LEAVE" | "RESEND" | "MIGRATE_AUTH_PROVIDER";
  /** The value of `target.property`` prior to the event. */
  old?: string | number | number | boolean | (unknown)[] | { [key: string]: unknown };
  /** The value of `target.property` after the event. */
  new?: string | number | number | boolean | (unknown)[] | { [key: string]: unknown };
  /** Additional information about the event, such as a client-provided reason, if it exists. */
  actionDetails?: string;
  /** Provided when the configuration change failed to be completed. It is a user-presentable reason for the failure. */
  error?: string;
};

export type ConnectionCounts = {
  /** IP protocol name (or number if no name used). */
  proto?: "ah" | "dccp" | "egp" | "esp" | "gre" | "icmp" | "igmp" | "igp" | "ipv4" | "ipv6-icmp" | "sctp" | "tcp" | "udp";
  /** Source addr:port. */
  src?: string;
  /** Destination addr:port. */
  dst?: string;
  /** Number of packets sent. */
  txPkts?: number;
  /** Number of bytes sent. */
  txBytes?: number;
  /** Number of packets received. */
  rxPkts?: number;
  /** Number of bytes received. */
  rxBytes?: number;
};

export type NetworkFlowLog = {
  /** Timestamp of the flow log, in RFC 3339 format. */
  logged?: string;
  /** Identifier of the node. */
  nodeId?: string;
  /** Time at which flow started, in RFC 3339 format. */
  start?: string;
  /** Time at which flow ended, in RFC 3339 format. */
  end?: string;
  virtualTraffic?: (ConnectionCounts)[];
  subnetTraffic?: (ConnectionCounts)[];
  exitTraffic?: (ConnectionCounts)[];
  physicalTraffic?: (ConnectionCounts)[];
};

/** The type of log for logging endpoints. */
export type LogType = "configuration" | "network";

/** Latest status of log stream publishing for a specific type of log. */
export type LogstreamEndpointPublishingStatus = {
  /** Timestamp of the most recent publishing activity, in RFC 3339 format. */
  lastActivity: string;
  /** The most recent error (if any). */
  lastError: string;
  /** The size of the largest single request body. */
  maxBodySize: number;
  /** Total bytes published across all requests. */
  numBytesSent: number;
  /** The total number of entries published. */
  numEntriesSent: number;
  /** The number of spoofed entries published. A spoofed entry is one that failed to validate because we did not see receive a matching flow log from the other side of the connection. */
  numSpoofedEntries: number;
  /** The total number of requests made to the streaming endpoint. */
  numTotalRequests: number;
  /** The total number of requests to the streaming endpoint that have failed. */
  numFailedRequests: number;
  /** The exponentially weighted moving average rate at which data is being streamed to the endpoint, in bytes per second. */
  rateBytesSent: number;
  /** The exponentially weighted moving average rate at which entries are being sent to the endpoint, in entries per second. */
  rateEntriesSent: number;
  /** The exponentially weighted moving average rate at which requests are being made to the endpoint, in requests per second. */
  rateTotalRequests: number;
  /** The exponentially weighted moving average rate at which requests are failing, in requests per second. */
  rateFailedRequests: number;
};

/** The current configuration of a log streaming endpoint. */
export type LogstreamEndpointConfiguration = {
  /** The type of log that is streamed to this endpoint. */
  logType?: LogType;
  /** The type of system to which logs are being streamed. */
  destinationType?: "splunk" | "elastic" | "panther" | "cribl" | "crowdstrike" | "datadog" | "axiom" | "s3";
  /** The URL to which log streams are being posted. If the DestinationType is `s3`, the URL may be (and often is) empty to use the official Amazon S3 endpoint. */
  url?: string;
  /** The username with which log streams to this endpoint are authenticated. */
  user?: string;
  /** An optional number of minutes to wait in between uploading new logs. If the quantity of logs does not fit within a single upload, multiple uploads will be made. */
  uploadPeriodMinutes?: number;
  /** The compression algorithm with which to compress logs. `none` disables compression. Defaults to `none`. */
  compressionFormat?: "zstd" | "gzip" | "none";
  /** The token/password with which log streams to this endpoint should be authenticated. */
  token?: string;
  /** The S3 bucket name. Required if the destinationType is `s3`. */
  s3Bucket?: string;
  /** The region in which the S3 bucket is located. Required if the destinationType is `s3`. */
  s3Region?: string;
  /** An optional S3 key prefix to prepend to the auto-generated S3 key name. */
  s3KeyPrefix?: string;
  /** What type of authentication to use for S3. Required if the destinationType is `s3`. Tailscale recommends using `rolearn`. See [Amazon documentation](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html). */
  s3AuthenticationType?: "accesskey" | "rolearn";
  /** The S3 access key ID. Required if the destinationType is `s3` and `authenticationType` is `accesskey`. */
  s3AccessKeyId?: string;
  /** The S3 secret access key. Required if the destinationType is `s3` and `authenticationType` is `accesskey`. */
  s3SecretAccessKey?: string;
  /** The Role ARN that Tailscale should supply to AWS when authenticating using role-based authentication. Required if the destinationType is `s3` and `authenticationType` is `rolearn`. */
  s3RoleArn?: string;
  /** The AWS external id that Tailscale supplies when authenticating using role-based authentication. Populated if the destinationType is `s3` and `authenticationType` is `rolearn`. This corresponds to the `externalId` field obtained from [tailnet/{tailnet}/aws-external-id](#tag/logging/POST/tailnet/{tailnet}/aws-external-id). */
  s3ExternalId?: string;
  /** The GCS bucket name. Required if the destinationType is `gcs`. */
  gcsBucket?: string;
  /** An optional GCS key prefix to append to the GCS bucket name. */
  gcsKeyPrefix?: string;
  /** The GCS scopes needed to be able to write to the GCS bucket. */
  gcsScopes?: (string)[];
  /** The JSON workload identity credentials from GCS needed for accessing the GCS account. */
  gcsCredentials?: string;
};

/** An external ID for use in authenticating to AWS using role-based authentication. */
export type AwsExternalId = {
  /** The external id that Tailscale will supply to AWS when authenticating using role-based authentication. */
  externalId?: string;
  /** The AWS account id that Tailscale will supply to AWS when authenticating using role-based authentication. */
  tailscaleAwsAccountId?: string;
};

export type DnsPreferences = {
  /** Whether MagicDNS is active for this tailnet.  */
  magicDNS: boolean;
};

export type DnsSearchPaths = {
  /** The search domains for the given tailnet.  */
  searchPaths: (string)[];
};

/** Map of domain names to lists of nameservers or to `null`. */
export type SplitDns = { [key: string]: unknown[] | null | undefined };

export type DnsConfigurationResolver = {
  /** IPv4 or IPv6 address of the DNS resolver.  */
  address?: string;
  /** If true, this resolver should still be used when a device is configured to use a Tailscale exit node. Requires Tailscale v1.88.1 or later.  */
  useWithExitNode?: boolean;
};

export type DnsConfigurationPreferences = {
  /** If true, resolvers in `nameservers` override the local OS DNS configuration; if false, local resolvers are used.  */
  overrideLocalDNS?: boolean;
  /** Whether MagicDNS is enabled for this tailnet.  */
  magicDNS?: boolean;
};

export type DnsConfiguration = {
  /** Global DNS resolvers to use. If `preferences.overrideLocalDNS` is true, these override the local OS configuration; otherwise they are used as fallback resolvers.  */
  nameservers?: (DnsConfigurationResolver)[];
  /** Map of DNS name suffixes (domains) to lists of resolvers for Split DNS and advanced routing overlays.  */
  splitDNS?: { [key: string]: unknown[] | null | undefined };
  /** Search domain paths to apply.  */
  searchPaths?: (string)[];
  preferences?: DnsConfigurationPreferences;
};

/** `capabilities` is a mapping of resources to permissible actions. */
export type KeyCapabilities = {
  /** `devices` specifies the key's permissions over devices. This field is only populated for auth keys.  */
  devices?: { create?: { reusable?: boolean; ephemeral?: boolean; preauthorized?: boolean; tags?: (string)[]; nodeAttributes?: { [key: string]: string | number | boolean | undefined } } };
};

/** An API access token or Auth Key. */
export type Key = {
  id?: string;
  /** The secret key material (only populated at creation time). */
  key?: string;
  /** The type of key. Can be one of "auth", "client", "federated", or "api". - "auth" refers to machine auth keys. - "client" refers to OAuth clients. - "federated" refers to federated identities. - "api" refers to personal API access tokens or tokens generated using an OAuth client or federated identity.  */
  keyType?: "auth" | "client" | "api" | "federated";
  /** Duration in seconds until the key expires. Only applies to auth keys.  */
  expirySeconds?: number;
  created?: string;
  updated?: string;
  expires?: string;
  revoked?: string;
  capabilities?: KeyCapabilities;
  /** A list of scopes granted to the key.  Only applies to OAuth clients, API access tokens, and federated identities.  */
  scopes?: (string)[];
  /** A list of tags associated to the trust credential.  Auth keys created with this client must have these exact tags, or tags owned by the client's tags.  Mandatory if the scopes include "devices:core" or "auth_keys".   Only applies to OAuth clients and federated identities.  */
  tags?: (string)[];
  description?: string;
  /** Response for a revoked (deleted) or expired key will have an `invalid` field set to true.  */
  invalid?: boolean;
  /** ID of the user who created this key, empty for keys created by trust credentials.  */
  userId?: string;
  /** The value used when matching against the `aud` claim from an OIDC identity token.  Specifying the audience is optional as Tailscale will generate a secure audience at creation time by default. It is recommended to let Tailscale generate the audience unless the identity provider you are integrating with requires a specific audience format.  Only applies to federated identities.  */
  audience?: string;
  /** The issuer of the OIDC identity token used in the token exchange. Must be a valid and publicly reachable https:// URL.  Only applies to federated identities.  */
  issuer?: string;
  /** The pattern used when matching against the `sub` claim from an OIDC identity token. This pattern can include `*` characters to match against any character.  Only applies to federated identities.  */
  subject?: string;
  /** A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token. Patterns can include `*` characters to match against any character.  Only applies to federated identities.  */
  customClaimRules?: { [key: string]: string | undefined };
};

/** A configured PostureIntegration. */
export type PostureIntegration = {
  /** The device posture provider.  Required on POST requests, ignored on PATCH requests.  */
  provider?: "falcon" | "intune" | "jamfpro" | "kandji" | "kolide" | "sentinelone";
  /** Identifies which of the provider's clouds to integrate with.  - For CrowdStrike Falcon, it will be one of `us-1`, `us-2`, `eu-1` or `us-gov`. - For Microsoft Intune, it will be one of `global` or `us-gov`.  - For Jamf Pro, Kandji and Sentinel One, it is the FQDN of your subdomain, for example `mydomain.sentinelone.net`. - For Kolide, this is left blank.  */
  cloudId?: string;
  /** Unique identifier for your client.  - For Microsoft Intune, it will be your application's UUID. - For CrowdStrike Falcon and Jamf Pro, it will be your client id. - For Kandji, Kolide and Sentinel One, this is left blank.  */
  clientId?: string;
  /** The Microsoft Intune directory (tenant) ID. For other providers, this is left blank. */
  tenantId?: string;
  /** The secret (auth key, token, etc.) used to authenticate with the provider.  Required when creating a new integration, may be omitted when updating an existing integration, in which case we retain the existing password.  */
  clientSecret?: string;
  /** A unique identifier for the integration (generated by the system). */
  id?: string;
  /** Timestamp of the last time this configuration was updated, in RFC 3339 format. */
  configUpdated?: string;
  /** Most recent status for this integration. */
  status?: { lastSync?: string; error?: string; providerHostCount?: number; matchedCount?: number; possibleMatchedCount?: number };
};

/** Representation of a user within a tailnet. */
export type User = {
  /** The unique identifier for the user. Supply this value wherever {userId} is indicated in an endpoint.  */
  id?: string;
  /** The name of the user.  */
  displayName?: string;
  /** The emailish login name of the user.  */
  loginName?: string;
  /** The profile pic URL for the user.  */
  profilePicUrl?: string;
  /** The tailnet that owns the user.  */
  tailnetId?: string;
  /** The time the user joined their tailnet.  */
  created?: string;
  /** The type of relation this user has to the tailnet associated with the request.  */
  type?: "member" | "shared";
  /** The role of the user. Learn more about [user roles](/docs/reference/user-roles).  */
  role?: "owner" | "member" | "admin" | "it-admin" | "network-admin" | "billing-admin" | "auditor";
  /** The status of the user.  */
  status?: "active" | "idle" | "suspended" | "needs-approval" | "over-billing-limit";
  /** Number of devices the user owns.  */
  deviceCount?: number;
  /** The later of either: - The last time any of the user's nodes were connected to the network. - The last time the user authenticated to any tailscale service, including the admin panel.  */
  lastSeen?: string;
  /** `true` when the user has a node currently connected to the control server.  */
  currentlyConnected?: boolean;
};

/** A tailnet contact. */
export type Contact = {
  /** The contact's email address. */
  email?: string;
  /** The email address used when contact's email address has not been verified. */
  fallbackEmail?: string;
  /** Indicates whether the contact's email address still needs to be verified. */
  needsVerification?: boolean;
};

export type Webhook = {
  /** ID of the webhook endpoint.  */
  endpointId?: string;
  /** The endpoint that events are sent to from Tailscale via POST requests.  */
  endpointUrl?: string;
  /** The provider type for the webhook destination, or an empty string if none are applicable. Outgoing webhook events are sent in the format expected by the provider type if non-empty.  */
  providerType?: "slack" | "mattermost" | "googlechat" | "discord";
  /** The login name for the creator of the webhook endpoint. In some cases, such as webhooks created with an OAuth client, this can be blank.  */
  creatorLoginName?: string;
  /** The time the webhook endpoint was created.  */
  created?: string;
  /** The time the webhook endpoint was last modified.  */
  lastModified?: string;
  /** The list of subscribed events that trigger POST requests to the configured endpoint URL. Learn more about [webhook events](/docs/features/webhooks#events).  */
  subscriptions?: ("nodeCreated" | "nodeNeedsApproval" | "nodeApproved" | "nodeKeyExpiringInOneDay" | "nodeKeyExpired" | "nodeDeleted" | "nodeSigned" | "nodeNeedsSignature" | "policyUpdate" | "userCreated" | "userNeedsApproval" | "userSuspended" | "userRestored" | "userDeleted" | "userApproved" | "userRoleUpdated" | "subnetIPForwardingNotEnabled" | "exitNodeIPForwardingNotEnabled")[];
  /** The webhook secret associated with the endpoint. Only populated on creation or when the secret is rotated.  This secret is used for generating the `Tailscale-Webhook-Signature` header in requests sent to the endpoint URL. Learn more about [verifying webhook event signatures](/docs/features/webhooks#verifying-an-event-signature).  */
  secret?: string;
};

/** The provider type for the webhook destination, or an empty string if none are applicable. Outgoing webhook events are sent in the format expected by the provider type if non-empty. */
export type ProviderType = "slack" | "mattermost" | "googlechat" | "discord";

/** The list of subscribed events that trigger POST requests to the configured endpoint URL. Learn more about [webhook events](/docs/features/webhooks#events). */
export type Subscriptions = ("nodeCreated" | "nodeNeedsApproval" | "nodeApproved" | "nodeKeyExpiringInOneDay" | "nodeKeyExpired" | "nodeDeleted" | "nodeSigned" | "nodeNeedsSignature" | "policyUpdate" | "userCreated" | "userNeedsApproval" | "userSuspended" | "userRestored" | "userDeleted" | "userApproved" | "userRoleUpdated" | "subnetIPForwardingNotEnabled" | "exitNodeIPForwardingNotEnabled")[];

/** Settings for a tailnet. */
export type TailnetSettings = {
  /** Prevents users from editing policies in the admin console to avoid conflicts with external management workflows like GitOps or Terraform.  */
  aclsExternallyManagedOn?: boolean | null;
  /** Link to the external tailnet policy definition or management solution for this tailnet.  */
  aclsExternalLink?: string;
  /** The [admin console session timeout](/docs/account/admin-console-session-timeout) for members of this tailnet. Setting it to 0 disables the timeout.  */
  adminConsoleSessionTimeoutMinutes?: number;
  /** Whether [device approval](/docs/features/access-control/device-management/device-approval) is enabled for the tailnet.  */
  devicesApprovalOn?: boolean | null;
  /** Whether [auto updates](/docs/features/client/update#auto-updates) are enabled for devices that belong to this tailnet.  */
  devicesAutoUpdatesOn?: boolean | null;
  /** The [key expiry](/docs/features/access-control/key-expiry) duration for devices on this tailnet.  */
  devicesKeyDurationDays?: number;
  /** Whether [user approval](/docs/features/access-control/user-approval) is enabled for this tailnet.  */
  usersApprovalOn?: boolean | null;
  /** Which user roles are allowed to [join external tailnets](/docs/features/sharing/how-to/invite-any-user).  */
  usersRoleAllowedToJoinExternalTailnets?: "none" | "admin" | "member";
  /** Whether [network flog logs](/docs/features/logging/network-flow-logs) are enabled for the tailnet.  */
  networkFlowLoggingOn?: boolean | null;
  /** Whether [regional routing](/docs/features/route-selection#regional-routing) is enabled for the tailnet. A PATCH request should prefer setting `routeSelection`. A PATCH request must not specify both the `regionalRoutingOn` and `routeSelection` fields.  */
  regionalRoutingOn?: boolean | null;
  /** The [route selection](/docs/features/route-selection) algorithm used by the tailnet: * `active-passive-failover` - Active-passive failover (formerly known as "Failover") * `regional-routing` - Regional routing * `regional-routing-failover` - Regional routing with in-region failover * `magicroute` - MagicRoute  A PATCH request must not specify both the `regionalRoutingOn` and `routeSelection` fields.  */
  routeSelection?: "active-passive-failover" | "regional-routing" | "regional-routing-failover" | "magicroute";
  /** Whether [identity collection](/docs/features/access-control/device-management/how-to/manage-identity) is enabled for [device posture](/docs/features/device-posture) integrations for the tailnet.  */
  postureIdentityCollectionOn?: boolean | null;
  /** Whether provisioning of [HTTPS certificates](/docs/how-to/set-up-https-certificates) is enabled for this tailnet.  */
  httpsEnabled?: boolean | null;
};

/** An information summary for a Service.  Each Service has a unique name within the tailnet, one IPv4 and one IPv6 address, optional comment, list of ports,  and optional tags. */
export type VipServiceInfo = {
  /** A stable identifier for the Service, assigned by the system. It is unique within the tailnet and, unlike the name, does not change when the Service is renamed.  */
  id?: string;
  /** The unique name of the Service. */
  name?: string;
  /** An optional human-readable label for the Service, shown in the Tailscale admin console and to clients with access to the Service. Must be 64 characters or fewer.  */
  displayName?: string;
  /** The IP addresses assigned to the Service: the IPv4 followed by the IPv6.  */
  addrs?: (string)[];
  /** An optional comment for the Service. */
  comment?: string;
  /** A list of protocol:port pairs to be exposed by the Service.  The only supported protocol is "tcp" at this time. "do-not-validate" can be used to skip validation.  */
  ports?: (string)[];
  /** A list of optional tags associated with the Service. */
  tags?: (string)[];
};

export type VipServiceInfoPut = { addrs?: (string)[] } & VipServiceInfo;

/** An information summary for a device hosting a Service. */
export type ServiceHostInfo = {
  /** The preferred identifier for a device.  */
  stableNodeID?: string;
  /** The approval level of the device hosting the Service.  */
  approvalLevel?: "not-approved" | "approved:auto" | "approved:manual";
  /** The configuration status of the device hosting the Service. */
  configured?: string;
};

/** The approval status of a Service on a specific device. */
export type VipServiceApproval = {
  /** Indicates whether the Service is approved on the device.  */
  approved?: boolean;
  /** Indicates whether the Service was auto-approved by an auto-approver.  */
  autoApproved?: boolean;
};

export type OAuthApp = {
  /** The unique identifier for the OAuth app.  */
  id?: string;
  /** The name of the OAuth app. Must be between 3 and 50 characters and contain only alphanumeric characters, dashes, periods, and underscores.  */
  name?: string;
  /** A human-readable description of the OAuth app. Must be at most 300 characters.  */
  description?: string;
  /** The list of permitted redirect URIs for the OAuth authorization code flow. At least one redirect URI is required.  Each URI must use the `https` scheme, except for `localhost`, `127.0.0.1`, and `::1`, which may use any scheme. Raw IP address hosts are not permitted.  */
  redirectURIs?: (string)[];
  /** The list of OAuth scopes granted to the app. Must be non-empty. Learn more about [OAuth clients and scopes](/docs/features/oauth-clients).  */
  scopes?: (string)[];
  /** The list of custom device attributes that the OAuth app is allowed to set.  */
  allowedNodeAttributes?: (string)[];
  /** The client secret for the OAuth app. Only populated when the app is created and cannot be retrieved afterwards.  */
  clientSecret?: string;
  /** The time the OAuth app was created.  */
  created?: string;
  /** The time the OAuth app was last updated.  */
  updated?: string;
};

/** The name of the OAuth app. Must be between 3 and 50 characters and contain only alphanumeric characters, dashes, periods, and underscores. */
export type Name = string;

/** A human-readable description of the OAuth app. Must be at most 300 characters. */
export type Description = string;

/** The list of permitted redirect URIs for the OAuth authorization code flow. At least one redirect URI is required.  Each URI must use the `https` scheme, except for `localhost`, `127.0.0.1`, and `::1`, which may use any scheme. Raw IP address hosts are not permitted. */
export type RedirectUrIs = (string)[];

/** The list of OAuth scopes granted to the app. Must be non-empty. Learn more about [OAuth clients and scopes](/docs/features/oauth-clients). */
export type Scopes = (string)[];

/** The list of custom device attributes that the OAuth app is allowed to set. */
export type AllowedNodeAttributes = (string)[];

export type OrganizationTailnet = {
  /** A stable, globally unique identifier for the tailnet. */
  id?: string;
  /** The tailnet's display name. */
  displayName?: string;
  /** A stable, globally unique identifier for the organization. */
  orgId?: string;
  /** RFC3339 timestamp of when the tailnet was created. */
  createdAt?: string;
};

export type ListOrganizationTailnetsResponse = {
  /** Tailnets in the organization. */
  tailnets?: (OrganizationTailnet)[];
  /** Opaque pagination cursor for the next page. */
  cursor?: string;
  /** Total number of tailnets in the organization. */
  totalCount?: number;
};

export type CreateOrganizationTailnetRequest = {
  /** A custom name for the tailnet. It can contain letters, numbers, spaces, apostrophes, and hyphens, and must be unique within the organization.  */
  displayName: string;
};

/** OAuth client credentials with the `all` scope for the newly created tailnet. The secret is returned only once. */
export type TailnetOAuthClient = {
  /** A stable, globally unique identifier for the OAuth client. */
  id?: string;
  /** The OAuth client secret. */
  secret?: string;
};

export type CreateOrganizationTailnetResponse = {
  /** A stable, globally unique identifier for the tailnet. */
  id?: string;
  /** The tailnet name provided in the request. */
  displayName?: string;
  /** A stable, globally unique identifier for the organization. */
  orgId?: string;
  /** The DNS suffix used to construct fully qualified domain names for devices in this tailnet. */
  dnsName?: string;
  /** RFC3339 timestamp of when the tailnet was created. */
  createdAt?: string;
  oauthClient?: TailnetOAuthClient;
  /** True if the requested tailnet already exists. */
  alreadyExists?: boolean;
};
