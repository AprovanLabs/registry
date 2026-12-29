import type { AllowedNodeAttributes, AwsExternalId, ConfigurationAuditLog, Contact, CreateOrganizationTailnetResponse, Description, Device, DeviceInvite, DevicePostureAttributes, DeviceRoutes, DnsConfiguration, DnsConfigurationPreferences, DnsConfigurationResolver, DnsPreferences, DnsSearchPaths, Key, KeyCapabilities, ListOrganizationTailnetsResponse, LogType, LogstreamEndpointConfiguration, LogstreamEndpointPublishingStatus, Name, NetworkFlowLog, OAuthApp, PostureIntegration, ProviderType, RedirectUrIs, Scopes, ServiceHostInfo, SplitDns, Subscriptions, TailnetSettings, User, UserInvite, VipServiceApproval, VipServiceInfo, Webhook } from "./schemas.js";

export type TailscaleClient = {
  /**
   * Lists the devices in a tailnet.  OAuth Scope: `devices:core:read`. 
   */
  listTailnetDevices: (input: {
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
    /** Optionally controls whether the response returns **all** fields or only a predefined subset of fields. Currently, there are two supported options:  - **`all`:** return all fields in the response - **`default`:** return the following fields   - `addresses`   - `id`   - `nodeId`   - `user`   - `name`   - `hostname`   - `clientVersion`   - `updateAvailable`   - `os`   - `created`   - `connectedToControl`   - `lastSeen`   - `keyExpiryDisabled`   - `expires`   - `authorized`   - `isExternal`   - `machineKey`   - `nodeKey`   - `blocksIncomingConnections`   - `tailnetLockKey`   - `tailnetLockError`   - `tags`   - `isEphemeral`  If the `fields` parameter is not supplied, then the default (limited fields) option is used.  */
    fields?: "all" | "default";
    /** This endpoint supports server-side filtering of devices by specifying one or more filters in the form `<field>=<value>`. Fields must be a top-level device property - e.g. `isEphemeral`, `tags`, `hostname`, etc. Values are matched as _exact_ matches. Properties with simple types (strings, numbers, dates, etc) and lists are supported. Properties that are complex objects (e.g. `clientConnectivity`) are not supported. When multiple parameters are provided, the server performs a logical `AND` across all filter parameters before returning results. For example, `isEphemeral=true&tags=tag:prod&tags=tag:subnetrouter` would return devices where `isEphemeral` is `true` and `tags` contains both `tag:prod` and `tag:subnetrouter`.  */
    "<field>=<value> filters"?: string;
  }) => Promise<{ devices?: (Device)[] }>;

  /**
   * Delete the specified tailnet and all of its users, devices, and configuration.  [API-only tailnets](https://tailscale.com/docs/features/tailnet-creation-api) can be deleted using an access token for the tailnet being deleted. You can get a tailnet-specific access token by exchanging either the OAuth client credentials returned when the tailnet was created or an OAuth client from the creating tailnet that has the `all` scope.  OAuth Scope: `all`. 
   */
  deleteTailnet: (input: {
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
  }) => Promise<undefined>;

  /**
   * Batch updates posture attributes across devices in a tailnet.  This endpoint uses [JSON Merge Patch](https://datatracker.ietf.org/doc/html/rfc7396) semantics. Specifying `null` for an attribute will delete that attribute.  Attributes must be in the `custom:` namespace.  OAuth Scope: `devices:posture_attributes`. 
   */
  batchUpdateCustomDevicePostureAttributes: (input: {
    /** A mapping of deviceId → posture attributes.  */
    nodes?: { [key: string]: { [key: string]: { value: string | number | boolean; expiry?: string } | null | undefined } | undefined };
    /** An optional comment indicating why attributes are being set, which will be added to the audit log.  */
    comment?: string;
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
  }) => Promise<null>;

  /**
   * Retrieve the details for the specified device.  OAuth Scope: `devices:core:read`. 
   */
  getDevice: (input: {
    /** ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.  */
    deviceId: string;
    /** Optionally controls whether the response returns **all** fields or only a predefined subset of fields. Currently, there are two supported options:  - **`all`:** return all fields in the response - **`default`:** return the following fields   - `addresses`   - `id`   - `nodeId`   - `user`   - `name`   - `hostname`   - `clientVersion`   - `updateAvailable`   - `os`   - `created`   - `connectedToControl`   - `lastSeen`   - `keyExpiryDisabled`   - `expires`   - `authorized`   - `isExternal`   - `machineKey`   - `nodeKey`   - `blocksIncomingConnections`   - `tailnetLockKey`   - `tailnetLockError`   - `tags`   - `isEphemeral`  If the `fields` parameter is not supplied, then the default (limited fields) option is used.  */
    fields?: "all" | "default";
  }) => Promise<Device>;

  /**
   * Deletes the device from its tailnet. The device must belong to the requesting user's tailnet. Deleting devices shared with the tailnet is not supported.  OAuth Scope: `devices:core`. 
   */
  deleteDevice: (input: {
    /** ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.  */
    deviceId: string;
  }) => Promise<undefined>;

  /**
   * Mark a device's node key as expired. This will require the device to re-authenticate in order to connect to the tailnet. The device must belong to the requesting user's tailnet.  OAuth Scope: `devices:core`. 
   */
  expireDeviceKey: (input: {
    /** ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.  */
    deviceId: string;
  }) => Promise<undefined>;

  /**
   * Retrieve the list of subnet routes that a device is advertising, as well as those that are enabled for it.  Routes must be both advertised and enabled for a device to act as a subnet router or exit node. If a device has advertised routes, they are not exposed to traffic until they are enabled. Conversely, if routes are enabled before they are advertised, they are not available for routing until the device in question has advertised them.  Learn more about [subnet routers](/docs/features/subnet-routers) and [exit nodes](/docs/features/exit-nodes).  OAuth Scope: `devices:routes:read`. 
   */
  listDeviceRoutes: (input: {
    /** ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.  */
    deviceId: string;
  }) => Promise<DeviceRoutes>;

  /**
   * Set a device's enabled subnet routes by replacing the existing list of subnet routes with the supplied parameters. [Advertised routes](/docs/features/subnet-routers#advertise-subnet-routes) cannot be set through the API, since they must be set directly on the device.  Routes must be both advertised and enabled for a device to act as a subnet router or exit node. If a device has advertised routes, they are not exposed to traffic until they are enabled. Conversely, if routes are enabled before they are advertised, they are not available for routing until the device in question has advertised them.  Learn more about [subnet routers](/docs/features/subnet-routers) and [exit nodes](/docs/features/exit-nodes).  OAuth Scope: `devices:routes`. 
   */
  setDeviceRoutes: (input: {
    /** The new list of enabled subnet routes.  */
    routes?: (string)[];
    /** ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.  */
    deviceId: string;
  }) => Promise<DeviceRoutes>;

  /**
   * This call marks a device as authorized or revokes its authorization for tailnets where device authorization is required, according to the authorized field in the payload.  OAuth Scope: `devices:core`. 
   */
  authorizeDevice: (input: {
    /** - If `true`, authorize a new device or re-authorize a previously deauthorized device. - If `false`, deauthorize an authorized device.  */
    authorized: boolean;
    /** ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.  */
    deviceId: string;
  }) => Promise<undefined>;

  /**
   * When a device is added to a tailnet, its Tailscale [device name](https://tailscale.com/docs/concepts/machine-names) (also sometimes referred to as machine name) is generated from its OS hostname. The device name is the canonical name for the device on your tailnet.  Device name changes immediately get propogated through your tailnet, so be aware that any existing [Magic DNS](https://tailscale.com/docs/features/magicdns) URLs using the old name will no longer work.  OAuth Scope: `devices:core`. 
   */
  setDeviceName: (input: {
    /** The new name for the device.  This can be provided as either the fully qualified domain name for the device (e.g. "nodename.your-domain.ts.net") or just the base name (e.g. "nodename").  If `name` is unset or provided empty, the device's name is reset to be generated from its OS hostname.  */
    name: string;
    /** ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.  */
    deviceId: string;
  }) => Promise<undefined>;

  /**
   * Tags let you assign an identity to a device that is separate from human users, and use that identity as part of an ACL to restrict access. Tags are similar to role accounts, but more flexible.  Tags are created in the tailnet policy file by defining the tag and an owner of the tag. Once a device is tagged, the tag is the owner of that device. A single node can have multiple tags assigned.  Consult the policy file for your tailnet in the [admin console](https://login.tailscale.com/admin/acls) for the list of tags that have been created for your tailnet. Learn more about [tags](https://tailscale.com/docs/features/tags).  OAuth Scope: `devices:core`. 
   */
  setDeviceTags: (input: {
    /** The new list of tags for the device.  */
    tags?: (string)[];
    /** ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.  */
    deviceId: string;
  }) => Promise<undefined>;

  /**
   * When a device is added to a tailnet, its key expiry is set according to the tailnet's key expiry setting. If the key is not refreshed and expires, the device can no longer communicate with other devices in the tailnet.  OAuth Scope: `devices:core`. 
   */
  updateDeviceKey: (input: {
    /** - If `true`, disable the device's key expiry. The original key expiry time is still maintained. Upon re-enabling, the key will expire at that original time. - If `false`, enable the device's key expiry. Sets the key to expire at the original expiry time prior to disabling. The key may already have expired. In that case, the device must be re-authenticated.  */
    keyExpiryDisabled: boolean;
    /** ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.  */
    deviceId: string;
  }) => Promise<undefined>;

  /**
   * When a device is added to a tailnet, its Tailscale IPv4 address is set at random either from the CGNAT range, or a subset of the CGNAT range specified by an [ip pool](https://tailscale.com/docs/reference/ip-pool). This endpoint can be used to replace the existing IPv4 address with a specific value.  This action will break any existing connections to this machine. You will need to reconnect to this machine using the new IP address. You may also need to flush your DNS cache.  OAuth Scope: `devices:core`. 
   */
  setDeviceIp: (input: {
    /** The new IPv4 address for the device.  */
    ipv4: string;
    /** ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.  */
    deviceId: string;
  }) => Promise<undefined>;

  /**
   * Retrieve all posture attributes for the specified device. This returns a JSON object of all the key-value pairs of posture attributes for the device.  OAuth Scope: `devices:posture_attributes:read`. 
   */
  getDevicePostureAttributes: (input: {
    /** ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.  */
    deviceId: string;
  }) => Promise<DevicePostureAttributes>;

  /**
   * Create or update a custom posture attribute on the specified device. User-managed attributes must be in the custom namespace, which is indicated by prefixing the attribute key with `custom:`.  OAuth Scope: `devices:posture_attributes`. 
   */
  setCustomDevicePostureAttributes: (input: {
    /** A value can be either a string, number or boolean.  A string value can have a maximum length of 50 characters, and can only contain letters, numbers, underscores, and periods.  A number value is an integer and must be a JSON safe number (up to 2^53 - 1).  */
    value?: string | number | boolean;
    /** An optional expiry time for a given posture attribute. If set, Tailscale will automatically remove the attribute within a few minutes after the specified time.  */
    expiry?: string;
    /** An optional comment indicating a reason why an attribute is set, which will be added to the audit log.  */
    comment?: string;
    /** ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.  */
    deviceId: string;
    /** The name of the posture attribute to set. This must be prefixed with `custom`:  Keys have a maximum length of 128 characters including the namespace, and can only contain letters, numbers, underscores, and colon.  Keys are case-sensitive. Keys must be unique, but are checked for uniqueness in a case-insensitive manner. For example, `custom:MyAttribute` and `custom:myattribute` cannot both be set within a single tailnet.  All values for a given key need to be of the same type, which is determined when the first value is written for a given key. For example, `custom:myattribute` cannot have a numeric value (`87`) for one node and a string value (`"78"`) for another node within the same tailnet.  */
    attributeKey: string;
  }) => Promise<DevicePostureAttributes>;

  /**
   * Delete a posture attribute from the specified device. This is only applicable to user-managed posture attributes in the custom namespace, which is indicated by prefixing the attribute key with `custom:`.  OAuth Scope: `devices:posture_attributes`. 
   */
  deleteCustomDevicePostureAttributes: (input: {
    /** ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.  */
    deviceId: string;
    /** The name of the posture attribute to set. This must be prefixed with `custom`:  Keys have a maximum length of 128 characters including the namespace, and can only contain letters, numbers, underscores, and colon.  Keys are case-sensitive. Keys must be unique, but are checked for uniqueness in a case-insensitive manner. For example, `custom:MyAttribute` and `custom:myattribute` cannot both be set within a single tailnet.  All values for a given key need to be of the same type, which is determined when the first value is written for a given key. For example, `custom:myattribute` cannot have a numeric value (`87`) for one node and a string value (`"78"`) for another node within the same tailnet.  */
    attributeKey: string;
  }) => Promise<undefined>;

  /**
   * List all share invites for a device.  OAuth Scope: `device_invites:read`. 
   */
  listDeviceInvites: (input: {
    /** ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.  */
    deviceId: string;
  }) => Promise<(DeviceInvite)[]>;

  /**
   * Create new share invites for a device.  Note that device invites cannot be created using an API access token generated from an OAuth client as the shared device is scoped to a user. 
   */
  createDeviceInvites: (input: {
    body?: ({ multiUse?: boolean; allowExitNode?: boolean; email?: string })[];
    /** ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.  */
    deviceId: string;
  }) => Promise<(DeviceInvite)[]>;

  /**
   * List all open (not yet accepted) user invites to the tailnet.
   */
  listUserInvites: (input: {
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
  }) => Promise<(UserInvite)[]>;

  /**
   * Create, and optionally email out, new user invites to join the tailnet.  > ⓘ Only permitted for user-owned keys, because invites require an inviting user. 
   */
  createUserInvites: (input: {
    body?: ({ role?: "member" | "admin" | "it-admin" | "network-admin" | "billing-admin" | "auditor"; email?: string })[];
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
  }) => Promise<(UserInvite)[]>;

  /**
   * Retrieve a specific user invite. 
   */
  getUserInvite: (input: {
    /** ID of the user invite. */
    userInviteId: string;
  }) => Promise<UserInvite>;

  /**
   * Deletes a specific user invite.  > ⓘ Only permitted for user-owned keys, because invites require an inviting user. 
   */
  deleteUserInvite: (input: {
    /** ID of the user invite. */
    userInviteId: string;
  }) => Promise<undefined>;

  /**
   * Resend a user invite by email. You can only use this if the specified invite was originally created with an email specified. Refer to [creating user invites for a tailnet](#tag/userinvites/post/tailnet/{tailnet}/user-invites).  Note: Invite resends are rate limited to one per minute.  > ⓘ Only permitted for user-owned keys, because invites require an inviting user. 
   */
  resendUserInvite: (input: {
    /** ID of the user invite. */
    userInviteId: string;
  }) => Promise<undefined>;

  /**
   * Retrieve a specific device invite.  OAuth Scope: `device_invites:read`. 
   */
  getDeviceInvite: (input: {
    /** ID of the device invite. */
    deviceInviteId: string;
  }) => Promise<DeviceInvite>;

  /**
   * Delete a specific device invite.  OAuth Scope: `device_invites`. 
   */
  deleteDeviceInvite: (input: {
    /** ID of the device invite. */
    deviceInviteId: string;
  }) => Promise<undefined>;

  /**
   * Resend a device invite by email. You can only use this if the specified invite was originally created with an email specified. Refer to [creating device invites for a device](#tag/deviceinvites/post/device/{deviceId}/device-invites).  Note: Invite resends are rate limited to one per minute.  Note that device invites cannot be resent using an API access token generated from an OAuth client as the shared device is scoped to a user. 
   */
  resendDeviceInvite: (input: {
    /** ID of the device invite. */
    deviceInviteId: string;
  }) => Promise<undefined>;

  /**
   * Accepts the invitation to share a device into the requesting user's tailnet.  Note that device invites cannot be accepted using an API access token generated from an OAuth client as the shared device is scoped to a user. 
   */
  acceptDeviceInvite: (input: {
    /** The URL of the invite (in the form `https://login.tailscale.com/admin/invite/{code}`) or the `{code}` component of the URL.  */
    invite: string;
  }) => Promise<{ device?: { id?: string; os?: string; name?: string; fqdn?: string; ipv4?: string; ipv6?: string; includeExitNode?: boolean }; sharer?: { id?: string; displayName?: string; loginName?: string; profilePicURL?: string }; acceptedBy?: { id?: string; displayName?: string; loginName?: string; profilePicURL?: string } }>;

  /**
   * List all configuration audit logs for a tailnet.  OAuth Scope: `logs:configuration:read`. 
   */
  listConfigurationAuditLogs: (input: {
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
    /** The start of the time window for which to retrieve logs, in RFC 3339 format. */
    start: string;
    /** The end of the time window for which to retrieve logs, in RFC 3339 format. */
    end: string;
    /** List of filters on actors, either exact actor IDs or a wildcard search on login name or display name indicated as `~search`. */
    actor?: (string)[];
    /** List of target elements for which to filter, attempts to match any part of any of the targets to any of the given strings. */
    target?: (string)[];
    /** List of events for which to filter. */
    event?: ("ADMIN_CONSOLE.LOGIN" | "ADMIN_CONSOLE.LOGOUT" | "API_KEY.CREATE" | "API_KEY.EXPIRED" | "API_KEY.REVOKE" | "BILLING.CANCEL.SUBSCRIPTION" | "BILLING.CREATE.SUBSCRIPTION" | "BILLING.UPDATE.ADDRESS" | "BILLING.UPDATE.BILLING_OWNER" | "BILLING.UPDATE.EMAIL" | "BILLING.UPDATE.PAYMENT_INFO" | "BILLING.UPDATE.STRIPE_CUSTOMER_ID" | "BILLING.UPDATE.SUBSCRIPTION" | "FAILED_REQUEST.UPDATE" | "GROUP.PUSH_GROUP.ATTRIBUTES" | "GROUP.UPDATE.USER_ROLE" | "INVITE.ACCEPT.FEATURE" | "INVITE.ACCEPT.NODE_SHARE" | "INVITE.ACCEPT.TAILNET_INVITE" | "INVITE.CREATE.FEATURE" | "INVITE.CREATE.NODE_SHARE" | "INVITE.CREATE.TAILNET_INVITE" | "INVITE.DELETE.NODE_SHARE" | "INVITE.DELETE.TAILNET_INVITE" | "INVITE.RESEND.NODE_SHARE" | "INVITE.RESEND.TAILNET_INVITE" | "NODE.APPROVE" | "NODE.CREATE" | "NODE.CREATE.ATTRIBUTES" | "NODE.DELETE" | "NODE.DELETE.ATTRIBUTES" | "NODE.DISABLE.KEY_EXPIRY" | "NODE.DISCONNECT_NODE.CLIENT_LOG" | "NODE.ENABLE.KEY_EXPIRY" | "NODE.EXPIRED.KEY_EXPIRY_TIME" | "NODE.LOGIN" | "NODE.LOGOUT" | "NODE.REVOKE" | "NODE.UPDATE.ACL_TAGS" | "NODE.UPDATE.ALLOWED_IPS" | "NODE.UPDATE.ATTRIBUTES" | "NODE.UPDATE.AUTO_APPROVED_ROUTES" | "NODE.UPDATE.EXIT_NODE" | "NODE.UPDATE.KEY_EXPIRY_TIME" | "NODE.UPDATE.MACHINE_NAME" | "NODE.UPDATE.POSTURE_IDENTITY" | "NODE.UPDATE.TKA" | "SHARE.CREATE" | "SHARE.DELETE" | "SHARE.UPDATE" | "TAILNET.ACCEPT.FEATURE" | "TAILNET.CREATE" | "TAILNET.CREATE.LOGSTREAM_ENDPOINT" | "TAILNET.CREATE.POSTURE_INTEGRATION" | "TAILNET.CREATE.TKA" | "TAILNET.DELETE.LOGSTREAM_ENDPOINT" | "TAILNET.DELETE.POSTURE_INTEGRATION" | "TAILNET.DELETE.TKA" | "TAILNET.DISABLE.COLLECT_POSTURE_IDENTITY" | "TAILNET.DISABLE.COLLECT_SERVICES" | "TAILNET.DISABLE.FILE_SHARING" | "TAILNET.DISABLE.GEOSTEERING" | "TAILNET.DISABLE.HTTPS" | "TAILNET.DISABLE.LOG_EXIT_FLOWS" | "TAILNET.DISABLE.MACHINE_APPROVAL_NEEDED" | "TAILNET.DISABLE.MAGIC_DNS" | "TAILNET.DISABLE.MULLVAD_VPN" | "TAILNET.DISABLE.NETWORK_FLOW_LOGGING" | "TAILNET.DISABLE.SCIM" | "TAILNET.DISABLE.TKA" | "TAILNET.DISABLE.USER_APPROVAL_REQUIRED" | "TAILNET.ENABLE.COLLECT_POSTURE_IDENTITY" | "TAILNET.ENABLE.COLLECT_SERVICES" | "TAILNET.ENABLE.FILE_SHARING" | "TAILNET.ENABLE.GEOSTEERING" | "TAILNET.ENABLE.HTTPS" | "TAILNET.ENABLE.LOG_EXIT_FLOWS" | "TAILNET.ENABLE.MACHINE_APPROVAL_NEEDED" | "TAILNET.ENABLE.MAGIC_DNS" | "TAILNET.ENABLE.MULLVAD_VPN" | "TAILNET.ENABLE.NETWORK_FLOW_LOGGING" | "TAILNET.ENABLE.SCIM" | "TAILNET.ENABLE.TKA" | "TAILNET.ENABLE.USER_APPROVAL_REQUIRED" | "TAILNET.JOIN" | "TAILNET.JOIN_WAITLIST.FEATURE" | "TAILNET.LEAVE" | "TAILNET.UPDATE.ACCOUNT_EMAIL" | "TAILNET.UPDATE.ACL" | "TAILNET.UPDATE.DNS_CONFIG" | "TAILNET.UPDATE.LOGSTREAM_ENDPOINT" | "TAILNET.UPDATE.MAX_KEY_DURATION" | "TAILNET.UPDATE.POSTURE_INTEGRATION" | "TAILNET.UPDATE.ROUTE_SELECTION" | "TAILNET.UPDATE.SECURITY_EMAIL" | "TAILNET.UPDATE.SUPPORT_EMAIL" | "TAILNET.UPDATE.TCD" | "TAILNET.UPDATE.TKA" | "TAILNET.VERIFY.ACCOUNT_EMAIL" | "TAILNET.VERIFY.SECURITY_EMAIL" | "TAILNET.VERIFY.SUPPORT_EMAIL" | "USER.APPROVE" | "USER.CREATE" | "USER.DELETE" | "USER.INVITE" | "USER.PUSH_USER.ATTRIBUTES" | "USER.RESEND.TAILNET_INVITE" | "USER.RESTORE" | "USER.RESTORE_GLOBAL" | "USER.SUSPEND" | "USER.SUSPEND_GLOBAL" | "USER.UPDATE.USER_ROLE" | "WEBHOOK_ENDPOINT.CREATE" | "WEBHOOK_ENDPOINT.DELETE" | "WEBHOOK_ENDPOINT.UPDATE.SECRET" | "WEBHOOK_ENDPOINT.UPDATE.SUBSCRIBED_EVENTS" | "WEB_INTERFACE.LOGIN" | "WEB_INTERFACE.LOGOUT" | "PAM_CONNECTOR.CREATE" | "PAM_CONNECTOR.CREATE.ACCESS_TOKEN" | "PAM_CONNECTOR.DELETE" | "PAM_CONNECTOR.DISABLE.ACCESS_TOKEN" | "PAM_CONNECTOR.UPDATE" | "PAM_SERVICE.CREATE" | "PAM_SERVICE.DELETE" | "PAM_SERVICE.UPDATE" | "PAM_SERVICE_ACCOUNT.CREATE" | "PAM_SERVICE_ACCOUNT.CREATE.ACCESS_TOKEN" | "PAM_SERVICE_ACCOUNT.DELETE" | "PAM_SERVICE_ACCOUNT.UPDATE" | "PAM_SETTINGS.CREATE.CUSTOM_DOMAIN" | "PAM_SETTINGS.CREATE.NOTIFICATION" | "PAM_SETTINGS.CREATE.RECORDING_STORAGE" | "PAM_SETTINGS.DELETE.CUSTOM_DOMAIN" | "PAM_SETTINGS.DELETE.NOTIFICATION" | "PAM_SETTINGS.DELETE.RECORDING_STORAGE" | "PAM_SETTINGS.UPDATE" | "PAM_SETTINGS.UPDATE.CUSTOM_DOMAIN" | "PAM_SETTINGS.UPDATE.NOTIFICATION" | "PAM_SETTINGS.UPDATE.SETUP_WIZARD")[];
  }) => Promise<{ version?: string; tailnet?: string; logs?: (ConfigurationAuditLog)[] }>;

  /**
   * List all network flow logs for a tailnet.  OAuth Scope: `logs:network:read`. 
   */
  listNetworkFlowLogs: (input: {
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
    /** The start of the time window for which to retrieve logs, in RFC 3339 format. */
    start: string;
    /** The end of the time window for which to retrieve logs, in RFC 3339 format. */
    end: string;
  }) => Promise<{ logs?: (NetworkFlowLog)[] }>;

  /**
   * Retrieve the log streaming status for the provided log type.  OAuth Scope: `log_streaming:read`. 
   */
  getLogStreamingStatus: (input: {
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
    logType: LogType;
  }) => Promise<LogstreamEndpointPublishingStatus>;

  /**
   * Retrieve the log streaming configuration for the provided log type.  OAuth Scope: `log_streaming:read`. 
   */
  getLogStreamingConfiguration: (input: {
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
    logType: LogType;
  }) => Promise<LogstreamEndpointConfiguration>;

  /**
   * Set the log streaming configuration for the provided log type.  OAuth Scope: `log_streaming`. `device_invites` and `policy_file` are also required if streaming to a [private endpoint](https://tailscale.com/docs/features/logging/log-streaming#private-endpoints). 
   */
  setLogStreamingConfiguration: (input: {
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
    /** The GCS bucket name. Required if the destinationType is `gcs`. */
    gcsBucket?: string;
    /** An optional GCS key prefix to append to the GCS bucket name. */
    gcsKeyPrefix?: string;
    /** The GCS scopes needed to be able to write to the GCS bucket. */
    gcsScopes?: (string)[];
    /** The JSON workload identity credentials from GCS needed for accessing the GCS account. */
    gcsCredentials?: string;
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
    pathLogType: LogType;
  }, options?: { params: { logType: "configuration" | "network" } }) => Promise<undefined>;

  /**
   * Delete the log streaming configuration for the provided log type.  OAuth Scope: `log_streaming`. 
   */
  disableLogStreaming: (input: {
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
    logType: LogType;
  }) => Promise<undefined>;

  /**
   * Get an AWS external id to use for streaming tailnet logs to S3 using role-based authentication, creating a new one for this tailnet when necessary.  OAuth Scope: `log_streaming`. 
   */
  getAwsExternalId: (input: {
    /** If set to true, this same AWS external id will be returned on future calls to this endpoint, if and only if those calls also mark `reusable` as true, and the ID has not yet been linked with an AWS account. */
    reusable?: boolean;
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
  }) => Promise<AwsExternalId>;

  /**
   * Validate that Tailscale can assume your IAM role with (and only with) this external ID.  OAuth Scope: `log_streaming`. 
   */
  validateAwsExternalId: (input: {
    /** ARN of the AWS IAM role to validate with this external ID. */
    roleArn?: string;
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
    /** The AWS external ID to validate. */
    id: string;
  }) => Promise<undefined>;

  /**
   * Lists the global DNS nameservers for a tailnet. 
   */
  listDnsNameservers: (input: {
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
  }) => Promise<{ dns?: (string)[] }>;

  /**
   * Replaces the list of global DNS nameservers for the given tailnet with the list supplied in the request.  Note that changing the list of DNS nameservers may also affect the status of MagicDNS (if MagicDNS is on; learn about [MagicDNS](https://tailscale.com/docs/features/magicdns)). If all nameservers have been removed, MagicDNS will be automatically disabled (until explicitly turned back on by the user). 
   */
  setDnsNameservers: (input: {
    /** DNS nameservers.  */
    dns?: (string)[];
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
  }) => Promise<{ dns?: (string)[]; magicDNS?: boolean }>;

  /**
   * Retrieves the DNS preferences that are currently set for the given tailnet. 
   */
  getDnsPreferences: (input: {
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
  }) => Promise<DnsPreferences>;

  /**
   * Set the DNS preferences for a tailnet; specifically, the MagicDNS setting. Note that MagicDNS is dependent on DNS servers. Learn about [MagicDNS](https://tailscale.com/docs/features/magicdns).  If there is at least one DNS server, then MagicDNS can be enabled. Otherwise, it returns an error.  Note that removing all nameservers will turn off MagicDNS. To reenable it, nameservers must be added back, and MagicDNS must be explicitly turned on. 
   */
  setDnsPreferences: (input: {
    /** Whether MagicDNS is active for this tailnet.  */
    magicDNS: boolean;
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
  }) => Promise<DnsPreferences>;

  /**
   * Retrieves the list of search paths, also referred to as *search domains*, that is currently set for the given tailnet. 
   */
  listDnsSearchPaths: (input: {
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
  }) => Promise<DnsSearchPaths>;

  /**
   * Replaces the list of search paths for the given tailnet. 
   */
  setDnsSearchPaths: (input: {
    /** The search domains for the given tailnet.  */
    searchPaths: (string)[];
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
  }) => Promise<DnsSearchPaths>;

  /**
   * Retrieves the split DNS settings, which is a map from domains to lists of nameservers, that is currently set for the given tailnet. 
   */
  getSplitDns: (input: {
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
  }) => Promise<SplitDns>;

  /**
   * Replaces the split DNS settings for a given tailnet. Setting the value of a mapping to `null` clears the nameservers for that domain. Sending an empty object clears nameservers for all domains. 
   */
  setSplitDns: (input: {
    body?: SplitDns;
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
  }) => Promise<SplitDns>;

  /**
   * Performs partial updates of the split DNS settings for a given tailnet. Only domains specified in the request map will be modified. Setting the value of a mapping to `null` clears the nameservers for that domain. 
   */
  updateSplitDns: (input: {
    body?: SplitDns;
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
  }) => Promise<SplitDns>;

  /**
   * Retrieves the full DNS configuration for a tailnet, including global nameservers, split DNS routes, search paths, and MagicDNS configuration. 
   */
  getDnsConfiguration: (input: {
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
  }) => Promise<DnsConfiguration>;

  /**
   * Replaces the DNS configuration for the given tailnet.  - `nameservers` defines the global resolvers to use when `preferences.overrideLocalDNS` is true. - `splitDNS` maps DNS name suffixes (domains) to lists of resolvers for Split DNS. - `searchPaths` sets custom DNS search domain paths. - `preferences.overrideLocalDNS` controls whether resolvers in `nameservers` override the local OS configuration (true) or are used or local resolvers are used (false). Defaults to false. - `preferences.magicDNS` enables MagicDNS. Defaults to false. 
   */
  setDnsConfiguration: (input: {
    /** Global DNS resolvers to use. If `preferences.overrideLocalDNS` is true, these override the local OS configuration; otherwise they are used as fallback resolvers.  */
    nameservers?: (DnsConfigurationResolver)[];
    /** Map of DNS name suffixes (domains) to lists of resolvers for Split DNS and advanced routing overlays.  */
    splitDNS?: { [key: string]: unknown[] | null | undefined };
    /** Search domain paths to apply.  */
    searchPaths?: (string)[];
    preferences?: DnsConfigurationPreferences;
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
  }) => Promise<DnsConfiguration>;

  /**
   * Returns a list of active auth keys, API access tokens and trust credentials.  If the parameter {all} was not specified, the set of keys returned depends on the access token used to make the request: - If the API call is made with a user-owned API access token, this returns only the keys owned by that user. - If the API call is made with an access token derived from an OAuth client, this returns all OAuth clients for the tailnet. - If the API call is made with an access token derived from a federated identity, this returns all federated identities for the tailnet.  OAuth Scope: `api_access_tokens:read` grants access to personal API access tokens.  OAuth Scope: `auth_keys:read` grants access to machine auth keys.  OAuth Scope: `oauth_keys:read` grants access to OAuth clients and OAuth tokens.  OAuth Scope: `federated_keys:read` grants access to federated identities. 
   */
  listTailnetKeys: (input: {
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
    /** If set to true, this will return all auth keys, API access tokens and OAuth clients for the tailnet. */
    all: boolean;
  }) => Promise<{ keys?: (Key)[] }>;

  /**
   * Creates a new [auth key](https://tailscale.com/docs/features/access-control/auth-keys), or [trust credential](https://tailscale.com/docs/reference/trust-credentials) in the specified tailnet. Trust credentials include [OAuth clients](https://tailscale.com/docs/features/oauth-clients) and [federated identities](https://tailscale.com/docs/features/workload-identity-federation). The key will be associated with the user who owns the API access token used to make this call, or, if the call is made with an access token derived from an OAuth client or federated identity, the key will be owned by the tailnet.  Returns a JSON object with the generated key. The key should be recorded and kept safe and secure because it wields the capabilities or scopes specified in the request. The identity of the key is embedded in the key itself and can be used to perform operations on the key (e.g., revoking it or retrieving information about it). The full key can no longer be retrieved after the initial response.  OAuth Scope: `auth_keys` grants access to create machine auth keys. If you include `nodeAttributes` in the request body, you must also have `devices:posture_attributes`.  OAuth Scope: `oauth_keys` grants access to create OAuth clients.  OAuth Scope: `federated_keys` grants access to created federated identities. 
   */
  createKey: (input: {
    /** The type of key to create. Defaults to "auth" if omitted.  */
    keyType?: "auth" | "client" | "federated";
    /** A short string specifying the purpose of the key. Can be a maximum of 50 alphanumeric characters. Hyphens and spaces are also allowed.  */
    description?: string;
    capabilities?: KeyCapabilities;
    /** Specifies the duration in seconds until the key expires. Defaults to 90 days if not supplied.  Only applies to auth keys.  */
    expirySeconds?: number;
    /** A list of scopes to grant to the key. At least one scope is required for OAuth clients and federated identities. See [trust credentials scopes](https://tailscale.com/docs/reference/trust-credentials#scopes) for a list of available scopes.  Only applies to OAuth clients and federated identities.  */
    scopes?: (string)[];
    /** A list of tags associated to the trust credential. Auth keys created with this credential must have these exact tags, or tags owned by the credential's tags. Mandatory if the scopes include "devices:core" or "auth_keys".  Only applies to OAuth clients and federated identities.  */
    tags?: (string)[];
    /** The issuer of the OIDC identity token used in the token exchange. Must be a valid and publicly reachable https:// URL.  Only applies to federated identities.  */
    issuer?: string;
    /** The pattern used when matching against the `sub` claim from an OIDC identity token. Patterns can include `*` characters to match against any character.  Only applies to federated identities.  */
    subject?: string;
    /** The value used when matching against the `aud` claim from an OIDC identity token.  Specifying the audience is optional as Tailscale will generate a secure audience at creation time by default. It is recommended to let Tailscale generate the audience unless the identity provider you are integrating with requires a specific audience format.  Only applies to federated identities.  */
    audience?: string;
    /** A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token. Patterns can include `*` characters to match against any character.  Only applies to federated identities.  */
    customClaimRules?: { [key: string]: string | undefined };
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
  }) => Promise<Key>;

  /**
   * Returns a JSON object with information about a specific api access token, OAuth client, federated identity, or auth key, such as its creation and expiration dates and its capabilities.  OAuth Scope: `api_access_tokens:read` grants access to personal API access tokens.  OAuth Scope: `auth_keys:read` grants access to machine auth keys.  OAuth Scope: `oauth_keys:read` grants access to OAuth clients and OAuth tokens.  OAuth Scope: `federated_keys:read` grants access to federated identities. 
   */
  getKey: (input: {
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
    /** The id of the key. The key ID can be found in the [admin console](https://login.tailscale.com/admin/settings/keys).  */
    keyId: string;
  }) => Promise<Key>;

  /**
   * Set the configuration for an existing OAuth client or federated identity.  OAuth Scope: `oauth_keys` grants access to OAuth clients.  OAuth Scope: `federated_keys` grants access to federated identities. 
   */
  setKey: (input: {
    /** The type of the key being updated.  */
    keyType?: "client" | "federated";
    /** A short string specifying the purpose of the key. Can be a maximum of 50 alphanumeric characters. Hyphens and spaces are also allowed.  */
    description?: string;
    /** A list of scopes to grant to the key. At least one scope is required. See [trust credentials scopes](https://tailscale.com/docs/reference/trust-credentials#scopes) for a list of available scopes.  */
    scopes?: (string)[];
    /** A list of tags associated to the trust credential. Auth keys created with this credential must have these exact tags, or tags owned by the credential's tags. Mandatory if the scopes include "devices:core" or "auth_keys".  */
    tags?: (string)[];
    /** The issuer of the OIDC identity token used in the token exchange. Must be a valid https:// URL.  Only applies to federated identities.  */
    issuer?: string;
    /** The pattern used when matching against the `sub` claim from an OIDC identity token. Patterns can include `*` characters to match against any character.  Only applies to federated identities.  */
    subject?: string;
    /** The value used when matching against the `aud` claim from an OIDC identity token.  Only applies to federated identities.  */
    audience?: string;
    /** A map of claim names to pattern strings used to match against arbitrary claims in the OIDC identity token. Patterns can include `*` characters to match against any character.  Only applies to federated identities.  */
    customClaimRules?: { [key: string]: string | undefined };
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
    /** The id of the key. The key ID can be found in the [admin console](https://login.tailscale.com/admin/settings/keys).  */
    keyId: string;
  }) => Promise<Key>;

  /**
   * Deletes a specific api access token or auth key.  OAuth Scope: `api_access_tokens` grants access to personal API access tokens.  OAuth Scope: `auth_keys` grants access to machine auth keys.  OAuth Scope: `oauth_keys` grants access to OAuth clients and OAuth tokens.  OAuth Scope: `federated_keys` grants access to federated identities. 
   */
  deleteKey: (input: {
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
    /** The id of the key. The key ID can be found in the [admin console](https://login.tailscale.com/admin/settings/keys).  */
    keyId: string;
  }) => Promise<undefined>;

  /**
   * Retrieves the current policy file for the given tailnet;  this includes the ACL along with the rules and tests that have been defined.  This method can return the policy file as JSON or HuJSON, depending on the Accept header. The response also includes an `ETag` header, which can be optionally included when [setting the policy file](#tag/policyfile/post/tailnet/{tailnet}/acl) to avoid missed updates.  Learn more about [policy file ACL syntax](https://tailscale.com/docs/reference/syntax/policy-file).  OAuth Scope: `policy_file:read`. 
   */
  getPolicyFile: (input: {
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
    /** Request a detailed description of the tailnet policy file by providing `details=true` in the URL query string. Supplying any other value for `details`, or not sending the param, is treated as sending `details=false`. If using this, do not supply an `Accept` parameter in the header.  The response will contain a JSON object with the fields: - `acl`: a base64-encoded string representation of the huJSON format. - `warnings`: array of strings for syntactically valid but nonsensical entries. - `errors`: an array of strings for parsing failures.  */
    details?: boolean;
    /** Response is encoded as JSON if `application/json` is requested, otherwise HuJSON will be returned. */
    Accept?: string;
  }, options?: { headers?: { Accept?: string } }) => Promise<{ [key: string]: unknown }>;

  /**
   * Sets the ACL for the given tailnet. HuJSON and JSON are both accepted inputs. An `If-Match` header can be set to avoid missed updates.  On success, returns the updated ACL in JSON or HuJSON according to the `Accept` header. Otherwise, errors are returned for incorrectly defined ACLs, ACLs with failing tests on attempted updates, and mismatched `If-Match` header and `ETag`.  Learn more about [policy file ACL syntax](https://tailscale.com/docs/reference/syntax/policy-file).  OAuth Scope: `policy_file`. 
   */
  setPolicyFile: (input: {
    body?: { [key: string]: unknown };
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
    /** Response is encoded as JSON if `application/json` is requested, otherwise HuJSON will be returned. */
    Accept?: string;
    /** This is a safety mechanism to avoid overwriting other users' updates to the tailnet policy file.  - Set the `If-Match` value to that of the `ETag` header returned in a `GET` request to `/api/v2/tailnet/{tailnet}/acl`.   Tailscale compares the `ETag` value in your request to that of the current tailnet file and only replaces the file if there's a match.   (A mismatch indicates that another update has been made to the file.) For example: `-H "If-Match: \"e0b2816b418\""`. - Alternately, set the `If-Match` value to `ts-default` to ensure that the policy file is replaced *only if the current policy file is still the untouched default created automatically* for each tailnet.   For example: `-H "If-Match: \"ts-default\""`.  */
    "If-Match"?: string;
  }, options?: { headers?: { Accept?: string; "If-Match"?: string } }) => Promise<{ [key: string]: unknown }>;

  /**
   * When given a user or IP port to match against, returns the tailnet policy rules that apply to that resource, without saving the policy file to the server. 
   */
  previewRuleMatches: (input: {
    body?: { [key: string]: unknown };
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
    /** Specify for which type of resource (user or IP port) matching rules are to be fetched. Read about [previewing changes in the admin console](https://tailscale.com/docs/features/tailnet-policy-file/manage-tailnet-policies#preview-changes).  OAuth Scope: `policy_file:read`.  */
    type: "user" | "ipport";
    /** - If `type` is `user`, provide the email of a valid user with registered machines. - If `type` is `ipport`, provide an IP address + port: `10.0.0.1:80`.  The supplied policy file is queried with this parameter to determine which rules match.  */
    previewFor: string;
  }) => Promise<{ matches: ({ users: (string)[]; ports: (string)[]; lineNumber: number })[]; type: string; previewFor: string }>;

  /**
   * This endpoint works in one of two modes, neither of which modifies your current tailnet policy file:  - Run ACL tests: When the request body contains ACL tests as a JSON array,   Tailscale runs ACL tests against the tailnet's current policy file.   Learn more about [ACL tests](https://tailscale.com/docs/reference/syntax/policy-file#tests). - Validate a new policy file: When the request body is a JSON object,   Tailscale interprets the body as a hypothetical new tailnet policy file with new ACLs,   including any new rules and tests.   It validates that the policy file is parsable and runs tests to validate the existing rules.  In either case, this method does not modify the tailnet policy file in any way.  OAuth Scope: `policy_file:read`. 
   */
  validateAndTestPolicyFile: (input: {
    body?: ({ src: string; srcPostureAttrs?: { [key: string]: string | number | boolean | undefined }; proto?: string; accept?: (string)[]; deny?: (string)[] })[] | string;
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
  }) => Promise<{ message?: string; data?: ({ [key: string]: unknown })[] }>;

  /**
   * List all of the posture integrations for a tailnet.  OAuth Scope: `feature_settings:read`. 
   */
  getPostureIntegrations: (input: {
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
  }) => Promise<{ integrations?: (PostureIntegration)[] }>;

  /**
   * Create a posture integration, returning the resulting [PostureIntegration](#model/postureintegration).  Must include `provider` and `clientSecret`.  Currently, only one integration for each provider is supported.  OAuth Scope: `feature_settings`. 
   */
  createPostureIntegration: (input: {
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
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
  }) => Promise<PostureIntegration>;

  /**
   * Gets the posture integration identified by `{id}`.  OAuth Scope: `feature_settings:read`. 
   */
  getPostureIntegration: (input: {
    /** Unique identifier for a posture integration. */
    id: string;
  }) => Promise<PostureIntegration>;

  /**
   * Updates the posture integration identified by `{id}`. You may omit the `clientSecret` from your request to retain the previously configured `clientSecret`.  OAuth Scope: `feature_settings`. 
   */
  updatePostureIntegration: (input: {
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
    /** Unique identifier for a posture integration. */
    id: string;
  }) => Promise<PostureIntegration>;

  /**
   * Delete a specific posture integration.  OAuth Scope: `feature_settings`. 
   */
  deletePostureIntegration: (input: {
    /** Unique identifier for a posture integration. */
    id: string;
  }) => Promise<undefined>;

  /**
   * List all users of a tailnet.  OAuth Scope: `users:read`. 
   */
  listUsers: (input: {
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
    /** Allows for filtering the output by user type.  */
    type?: "member" | "shared" | "all";
    /** Allows for filtering the output by user role. Learn more about [user roles](/docs/reference/user-roles).  */
    role?: "owner" | "member" | "admin" | "it-admin" | "network-admin" | "billing-admin" | "auditor" | "all";
  }) => Promise<{ users?: (User)[] }>;

  /**
   * Retrieve details about the specified user.  OAuth Scope: `users:read`. 
   */
  getUser: (input: {
    /** ID of the user.  */
    userId: string;
  }) => Promise<User>;

  /**
   * Update the role for the specified user.  Learn more about [user roles](/docs/reference/user-roles).  OAuth Scope: `users`.  > ⓘ User-based access tokens cannot update their own user's role. 
   */
  updateUserRole: (input: {
    /** The role of the user. Learn more about [user roles](/docs/reference/user-roles). A pending user cannot be made the owner until they are approved.  */
    role?: "owner" | "member" | "admin" | "it-admin" | "network-admin" | "billing-admin" | "auditor";
    /** ID of the user.  */
    userId: string;
  }) => Promise<undefined>;

  /**
   * Approve a pending user's access to the tailnet. This is a no-op if user approval has not been enabled for the tailnet, or if the user is already approved.  User approval can be managed using the [tailnet settings endpoints](#tag/tailnetsettings).  Learn more about [user approval](/docs/features/access-control/user-approval) and [enabling user approval for your network](/docs/features/access-control/user-approval#enable-user-approval-for-your-network).  OAuth Scope: `users`.  > ⓘ User-based access tokens cannot approve their own user. 
   */
  approveUser: (input: {
    /** ID of the user.  */
    userId: string;
  }) => Promise<undefined>;

  /**
   * Suspends a user from their tailnet. Learn more about [suspending users](/docs/features/sharing/how-to/remove-team-members#suspending-users).  OAuth Scope: `users`.  > ⓘ User-based access tokens cannot suspend their own user. 
   */
  suspendUser: (input: {
    /** ID of the user.  */
    userId: string;
  }) => Promise<undefined>;

  /**
   * Restores a suspended user's access to their tailnet. Learn more about [restoring users](/docs/features/sharing/how-to/remove-team-members#restoring-users).  OAuth Scope: `users`.  > ⓘ User-based access tokens cannot restore their own user. 
   */
  restoreUser: (input: {
    /** ID of the user.  */
    userId: string;
  }) => Promise<undefined>;

  /**
   * Delete a user from their tailnet. Learn more about [deleting users](/docs/features/sharing/how-to/remove-team-members#deleting-users).  OAuth Scope: `users`.  > ⓘ User-based access tokens cannot delete their own user. 
   */
  deleteUser: (input: {
    /** ID of the user.  */
    userId: string;
  }) => Promise<undefined>;

  /**
   * Retrieve the tailnet's current contacts.  OAuth Scope: `account_settings:read`. 
   */
  getContacts: (input: {
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
  }) => Promise<{ account?: Contact; support?: Contact; security?: Contact }>;

  /**
   * Update the preferences for this type of contact. If the email address has changed, the system will send a verification email to confirm the change.  OAuth Scope: `account_settings`. 
   */
  updateContact: (input: {
    /** The contact's email address. */
    email: string;
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
    /** Type of contact. */
    contactType: "account" | "support" | "security";
  }) => Promise<undefined>;

  /**
   * Resends the verification email for this contact, if and only if verification is still pending.  OAuth Scope: `account_settings`. 
   */
  resendContactVerificationEmail: (input: {
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
    /** Type of contact. */
    contactType: "account" | "support" | "security";
  }) => Promise<undefined>;

  /**
   * List all webhooks for a tailnet.  OAuth Scope: `webhooks:read`. 
   */
  listWebhooks: (input: {
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
  }) => Promise<{ webhooks?: (Webhook)[] }>;

  /**
   * Create a webhook within a tailnet.  OAuth Scope: `webhooks`. 
   */
  createWebhook: (input: {
    /** The endpoint that events are sent to from Tailscale via POST requests.  */
    endpointUrl: string;
    providerType?: ProviderType;
    subscriptions: Subscriptions;
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
  }) => Promise<Webhook>;

  /**
   * Retrieve a specific webhook.  OAuth Scope: `webhooks:read`. 
   */
  getWebhook: (input: {
    /** ID for the webhook endpoint.  */
    endpointId: string;
  }) => Promise<Webhook>;

  /**
   * Update a specific webhook.  OAuth Scope: `webhooks`. 
   */
  updateWebhook: (input: {
    subscriptions?: Subscriptions;
    /** ID for the webhook endpoint.  */
    endpointId: string;
  }) => Promise<Webhook>;

  /**
   * Delete a specific webhook.  OAuth Scope: `webhooks`. 
   */
  deleteWebhook: (input: {
    /** ID for the webhook endpoint.  */
    endpointId: string;
  }) => Promise<undefined>;

  /**
   * Test a specific webhook by sending out a test event to the endpoint URL. This endpoint queues the event which is sent out asynchronously.  If your webhook is configured correctly, within a few seconds your webhook endpoint should receive an event with type of "test".  OAuth Scope: `webhooks`. 
   */
  testWebhook: (input: {
    /** ID for the webhook endpoint.  */
    endpointId: string;
  }) => Promise<undefined>;

  /**
   * Rotate and generate a new secret for a specific webhook.  This secret is used for generating the `Tailscale-Webhook-Signature` header in requests sent to the endpoint URL. Learn more about [verifying webhook event signatures](/docs/features/webhooks#verifying-an-event-signature).  OAuth Scope: `webhooks`. 
   */
  rotateWebhookSecret: (input: {
    /** ID for the webhook endpoint.  */
    endpointId: string;
  }) => Promise<Webhook>;

  /**
   * Retrieve the settings for a specific tailnet.  OAuth Scope: `feature_settings:read` - required to view all settings except those governed by the below scopes.  OAuth Scope: `logs:network:read` - required to view the `networkFlowLoggingOn` setting.  OAuth Scope: `networking_settings:read` - required to view the `httpsEnabled` setting.  OAuth Scope: `policy_file:read` - required to view the `aclsExternallyManagedOn` & `aclsExternalLink` settings. 
   */
  getTailnetSettings: (input: {
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
  }) => Promise<TailnetSettings>;

  /**
   * Update the settings for a specific tailnet.  OAuth Scope: `feature_settings` - required to update all settings except those governed by the below scopes.  OAuth Scope: `logs:network` - required to update the `networkFlowLoggingOn` setting.  OAuth Scope: `networking_settings` - required to update the `httpsEnabled` setting.  OAuth Scope: `policy_file` - required to update the `aclsExternallyManagedOn` & `aclsExternalLink` settings. 
   */
  updateTailnetSettings: (input: {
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
    /** The [route selection](/docs/features/route-selection) algorithm used by the tailnet: * `active-passive-failover` - Active-passive failover (formerly known as "Failover") * `regional-routing` - Regional routing * `regional-routing-failover` - Regional routing with in-region failover * `magicroute` - MagicRoute  A PATCH request must not specify both the `regionalRoutingOn` and `routeSelection` fields.  */
    routeSelection?: "active-passive-failover" | "regional-routing" | "regional-routing-failover" | "magicroute";
    /** Whether [identity collection](/docs/features/access-control/device-management/how-to/manage-identity) is enabled for [device posture](/docs/features/device-posture) integrations for the tailnet.  */
    postureIdentityCollectionOn?: boolean | null;
    /** Whether provisioning of [HTTPS certificates](/docs/how-to/set-up-https-certificates) is enabled for this tailnet.  */
    httpsEnabled?: boolean | null;
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
  }) => Promise<TailnetSettings>;

  /**
   * List all Services configured for the tailnet. This includes all Services in the "advertised" tab of the Services page in the Tailscale admin console.  OAuth Scope: `services:read`. 
   */
  listServices: (input: {
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
  }) => Promise<{ vipServices?: (VipServiceInfo)[] }>;

  /**
   * Retrieve the details for the specified Service.  OAuth Scope: `services:read`. 
   */
  getService: (input: {
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
    /** The unique name of a Service. The name should be prefixed with "svc:". It should be unique across the tailnet, so names already used for a machine cannot be reused for a Service.  */
    serviceName: string;
  }) => Promise<VipServiceInfo>;

  /**
   * Update or create the specified Service. If the Service does not exist, it will create a Service with the provided details. When creating a new Service, the name in the request body must match the serviceName path parameter. When updating an existing Service, the path parameter is the current name of the Service, and the name in the request body can be used to rename the Service.  OAuth Scope: `services`. 
   */
  updateService: (input: {
    /** The IP addresses assigned to the Service: the IPv4 followed by the IPv6.  */
    addrs?: (string)[];
    /** The unique name of the Service. */
    name?: string;
    /** An optional human-readable label for the Service, shown in the Tailscale admin console and to clients with access to the Service. Must be 64 characters or fewer.  */
    displayName?: string;
    /** An optional comment for the Service. */
    comment?: string;
    /** A list of protocol:port pairs to be exposed by the Service.  The only supported protocol is "tcp" at this time. "do-not-validate" can be used to skip validation.  */
    ports?: (string)[];
    /** A list of optional tags associated with the Service. */
    tags?: (string)[];
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
    /** The unique name of a Service. The name should be prefixed with "svc:". It should be unique across the tailnet, so names already used for a machine cannot be reused for a Service.  */
    serviceName: string;
  }) => Promise<VipServiceInfo>;

  /**
   * Delete the specified Service from the tailnet.  OAuth Scope: `services`. 
   */
  deleteService: (input: {
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
    /** The unique name of a Service. The name should be prefixed with "svc:". It should be unique across the tailnet, so names already used for a machine cannot be reused for a Service.  */
    serviceName: string;
  }) => Promise<undefined>;

  /**
   * List all devices that are hosting the specified Service.  OAuth Scope: `services`, `devices:core`. 
   */
  listServiceHosts: (input: {
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
    /** The unique name of a Service. The name should be prefixed with "svc:". It should be unique across the tailnet, so names already used for a machine cannot be reused for a Service.  */
    serviceName: string;
  }) => Promise<{ hosts?: (ServiceHostInfo)[] }>;

  /**
   * Retrieve the approval status of the specified Service on a specific device.  OAuth Scope: `services`, `devices:core`. 
   */
  getServiceDeviceApproval: (input: {
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
    /** The unique name of a Service. The name should be prefixed with "svc:". It should be unique across the tailnet, so names already used for a machine cannot be reused for a Service.  */
    serviceName: string;
    /** ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.  */
    deviceId: string;
  }) => Promise<VipServiceApproval>;

  /**
   * Update the approval status of the specified Service on a specific device.  OAuth Scope: `services`, `devices:core`. 
   */
  updateServiceDeviceApproval: (input: {
    /** Indicates whether to approve or revoke approval for the Service on the device.  */
    approved?: boolean;
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
    /** The unique name of a Service. The name should be prefixed with "svc:". It should be unique across the tailnet, so names already used for a machine cannot be reused for a Service.  */
    serviceName: string;
    /** ID of the device. Using the device's `nodeId` is preferred, but its numeric `id` value can also be used.  */
    deviceId: string;
  }) => Promise<VipServiceApproval>;

  /**
   * List all OAuth apps for a tailnet.  OAuth Scope: `oauth_apps:read`. 
   */
  listOAuthApps: (input: {
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
  }) => Promise<{ oauthApps?: (OAuthApp)[] }>;

  /**
   * Create an OAuth app within a tailnet.  The generated client secret is returned only in this response and cannot be retrieved later, so be sure to record it.  OAuth Scope: `oauth_apps`.  If you include `allowedNodeAttributes` in the request body, you must also have `devices:posture_attributes`. 
   */
  createOAuthApp: (input: {
    name: Name;
    description?: Description;
    redirectURIs: RedirectUrIs;
    scopes: Scopes;
    allowedNodeAttributes?: AllowedNodeAttributes;
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
  }) => Promise<OAuthApp>;

  /**
   * Retrieve a specific OAuth app.  OAuth Scope: `oauth_apps:read`. 
   */
  getOAuthApp: (input: {
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
    /** The ID of the OAuth app.  */
    appId: string;
  }) => Promise<OAuthApp>;

  /**
   * Update a specific OAuth app.  The client secret is not regenerated and is not returned in this response.  OAuth Scope: `oauth_apps`. 
   */
  updateOAuthApp: (input: {
    name: Name;
    description?: Description;
    redirectURIs: RedirectUrIs;
    scopes: Scopes;
    allowedNodeAttributes?: AllowedNodeAttributes;
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
    /** The ID of the OAuth app.  */
    appId: string;
  }) => Promise<OAuthApp>;

  /**
   * Delete a specific OAuth app.  OAuth Scope: `oauth_apps`. 
   */
  deleteOAuthApp: (input: {
    /** The tailnet ID.   Tailnets created before Oct 2025 can still use the legacy ID, but the Tailnet ID is the preferred identifier.  When specifying a tailnet in the API, you can:  - Provide a dash (`-`) to reference the default tailnet of the access token being used to make the API call.   This is the best option for most users.   Your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/-/..."   ```  - Provide the **tailnet ID** found on the **[General Settings](https://login.tailscale.com/admin/settings/general)**   page of the Tailscale admin console.    For example, if your tailnet ID name is `T1234CNTRL`, your API calls would start:    ```sh   curl "https://api.tailscale.com/api/v2/tailnet/T1234CNTRL/..."   ```    Learn more about [tailnet ID](https://tailscale.com/docs/concepts/tailnet-name#tailnet-id).  */
    tailnet: string;
    /** The ID of the OAuth app.  */
    appId: string;
  }) => Promise<undefined>;

  /**
   * List all tailnets in the organization, including the original tailnet and any [API-only tailnets](https://tailscale.com/docs/features/tailnet-creation-api) created with the tailnet creation API.  OAuth Scope: `tailnets:read`. 
   */
  listOrganizationTailnets: (input: {
    /** The organization identifier.  Use a dash (`-`) to reference the organization of the access token being used to make the API call.  */
    organization: string;
    /** Maximum number of tailnets to return per page; defaults to the maximum of 100. */
    limit?: number;
    /** Opaque pagination cursor from a previous response. */
    cursor?: string;
  }) => Promise<ListOrganizationTailnetsResponse>;

  /**
   * Create an [API-only tailnet](https://tailscale.com/docs/features/tailnet-creation-api) in the organization. API-only tailnets have no human users and do not appear in the admin console. Use them for applications and infrastructure that manage tailnets entirely through the API.  All plans can create a maximum of 10 tailnets, including their original tailnet. If your use case requires more than 10 tailnets, [contact sales](https://tailscale.com/contact/sales).  The response includes an OAuth client for the new tailnet. The client secret is returned only in this response and cannot be retrieved later, so be sure to record it.  OAuth Scope: `tailnets`. 
   */
  createOrganizationTailnet: (input: {
    /** A custom name for the tailnet. It can contain letters, numbers, spaces, apostrophes, and hyphens, and must be unique within the organization.  */
    displayName: string;
    /** The organization identifier.  Use a dash (`-`) to reference the organization of the access token being used to make the API call.  */
    organization: string;
  }) => Promise<CreateOrganizationTailnetResponse>;
};

export * from "./schemas.js";
