export type Cursor = string;

export type AuditLogWithCursor = {
  cursor: Cursor;
  auditLog: AuditLog;
};

export type AuditLog = {
  /** Unique identifier for the audit log entry */
  id: string;
  /** When the event occurred (ISO 8601 format) */
  timestamp: string;
  /** The type of event that occurred */
  event: "AcceptOrgInviteEvent" | "AcceptTeamInviteEvent" | "AddOrgMemberEvent" | "ApplyBlueprintEvent" | "ChangeEnvironmentProtectionEvent" | "ChangeOrg2FAEnforcementEvent" | "ChangeOrgAllowedLoginMethodsEvent" | "ChangeOrgNameEvent" | "ChangeOrgRoleEvent" | "ChangeTeam2FAEnforcementEvent" | "ChangeTeamAllowedLoginMethodsEvent" | "ChangeTeamMemberRoleEvent" | "ChangeWorkspaceDeployHandlingEvent" | "ChangeWorkspacePrivacyEvent" | "CreateBuildSourceEvent" | "DeleteBuildSourceEvent" | "UpdateBuildSourceEvent" | "CreateCronJobEvent" | "CreateCustomDomainEvent" | "CreateDedicatedStaticIPEvent" | "CreateEnvVarsEvent" | "CreateEnvironmentEvent" | "CreateEphemeralShellEvent" | "CreateOrgDomainEvent" | "CreateOrganizationEvent" | "CreateOtelIntegrationEvent" | "CreatePostgresEvent" | "CreatePrivateLinkEvent" | "CreateProjectEvent" | "CreateRedisEvent" | "CreateSSOConnectionEvent" | "CreateSandboxCredentialEvent" | "CreateSandboxEvent" | "CreateSavedSearchEvent" | "CreateServerDiskEvent" | "CreateServerEvent" | "CreateWebhookEvent" | "CreateWorkspaceEvent" | "DeleteCronJobEvent" | "DeleteCustomDomainEvent" | "DeleteDedicatedStaticIPEvent" | "DeleteEnvGroupEvent" | "DeleteEnvVarsEvent" | "DeleteEnvironmentEvent" | "DeleteOrgDomainEvent" | "DeleteOrganizationEvent" | "DeleteOtelIntegrationEvent" | "DeletePostgresEvent" | "DeletePrivateLinkEvent" | "DeleteProjectEvent" | "DeleteRedisEvent" | "DeleteSSOConnectionEvent" | "DeleteSandboxCredentialEvent" | "DeleteSavedSearchEvent" | "DeleteServerDiskEvent" | "DeleteServerEvent" | "DeleteWebhookEvent" | "DeleteWorkspaceEvent" | "DocumentDownloadEvent" | "DownloadDatabaseBackupEvent" | "EnableRedisInternalAuthEvent" | "InviteToOrgEvent" | "InviteToTeamEvent" | "JoinTeamEvent" | "LinkBuildSourceEnvGroupEvent" | "LoginEvent" | "LogoutEvent" | "MaintenanceModeEnabledEvent" | "MaintenanceModeURIUpdatedEvent" | "MoveEnvironmentResourceEvent" | "ProvisionOrganizationAPIToken" | "ProvisionOrganizationSCIMToken" | "ReleaseClaimedCustomDomainsEvent" | "RemoveOrgMemberEvent" | "RemoveUserFromTeamEvent" | "RestoreDiskSnapshotEvent" | "RestoreSandboxCredentialEvent" | "ResumePostgresEvent" | "ResumeServiceEvent" | "RevokeOrganizationAPIToken" | "RevokeOrganizationSCIMToken" | "SignNDAEvent" | "EndShellEvent" | "StartShellEvent" | "SuspendPostgresEvent" | "SuspendServiceEvent" | "UnlinkBuildSourceEnvGroupEvent" | "UpdateAutoDeployEvent" | "UpdateAutoDeployTriggerEvent" | "UpdateDedicatedStaticIPEvent" | "UpdateEnvVarsEvent" | "UpdateEnvironmentIsolatedEvent" | "UpdateIPAllowListEvent" | "UpdateOrgPaymentMethodEvent" | "UpdateOtelIntegrationEvent" | "UpdateSSOConnectionEvent" | "UpdateSandboxCredentialEvent" | "UpdateServiceBuildSourceEvent" | "UpdateServiceNameEvent" | "UpdateWebhookEvent" | "UpdateWorkspacePaymentMethodEvent" | "VerifyOrgDomainEvent" | "ViewConnectionInfoEvent" | "ViewEnvVarValuesEvent" | "GrantOAuthAccessEvent" | "RevokeOAuthAccessEvent";
  /** The status of the event */
  status: "success" | "error";
  actor: AuditLogActor;
  /** Additional context information about the event */
  metadata: { [key: string]: string | undefined };
};

export type AuditLogActor = {
  /** The type of actor that performed the action */
  type: "user" | "rest_api" | "system";
  /** Email address of the actor (if applicable) */
  email?: string;
  /** Unique identifier of the actor (if applicable) */
  id?: string;
};

export type Service = {
  id: string;
  /** The ID of the Build Source the service builds and deploys from, if any. A git-backed Build Source must be in the same region as the service. */
  buildSourceId?: string;
  autoDeploy: AutoDeploy;
  autoDeployTrigger?: "commit" | "off" | "checksPass";
  branch?: string;
  buildFilter?: BuildFilter;
  createdAt: string;
  /** The URL to view the service in the Render Dashboard */
  dashboardUrl: string;
  environmentId?: string;
  imagePath?: string;
  name: string;
  notifyOnFail: NotifySetting;
  ownerId: string;
  registryCredential?: RegistryCredentialSummary;
  repo?: string;
  rootDir: string;
  slug: string;
  suspended: "suspended" | "not_suspended";
  suspenders: (SuspenderType)[];
  type: ServiceType;
  updatedAt: string;
  serviceDetails: StaticSiteDetails | WebServiceDetails | PrivateServiceDetails | BackgroundWorkerDetails | CronJobDetails;
};

export type DeployList = (DeployWithCursor)[];

export type EnvGroupWithCursor = {
  envGroup: EnvGroupMeta;
  cursor: Cursor;
};

export type DeployWithCursor = {
  deploy?: Deploy;
  cursor?: Cursor;
};

export type ServiceAndDeploy = {
  service?: Service;
  deployId?: string;
};

/** Deprecated: use `autoDeployTrigger` instead. You can't set both `autoDeploy` and `autoDeployTrigger` in the same request.  - `yes` is equivalent to `autoDeployTrigger: commit`. - `no` is equivalent to `autoDeployTrigger: off`. */
export type AutoDeploy = "yes" | "no";

export type BuildFilter = {
  paths: (string)[];
  ignoredPaths: (string)[];
};

export type RegistryCredentialSummary = {
  id: string;
  name: string;
};

/** The registry to use this credential with */
export type RegistryCredentialRegistry = "GITHUB" | "GITLAB" | "DOCKER" | "GOOGLE_ARTIFACT" | "AWS_ECR";

export type RegistryCredential = {
  /** Unique identifier for this credential */
  id: string;
  /** Descriptive name for this credential */
  name: string;
  registry: RegistryCredentialRegistry;
  /** The username associated with the credential */
  username: string;
  /** Last updated time for the credential */
  updatedAt: string;
};

export type Image = {
  /** The ID of the owner for this image. This should match the owner of the service as well as the owner of any specified registry credential. */
  ownerId: string;
  /** Optional reference to the registry credential passed to the image repository to retrieve this image. */
  registryCredentialId?: string;
  /** Path to the image used for this server (e.g docker.io/library/nginx:latest). */
  imagePath: string;
};

export type DockerDetails = {
  dockerCommand: string;
  dockerContext: string;
  dockerfilePath: string;
  preDeployCommand?: string;
  registryCredential?: RegistryCredential;
};

export type NativeEnvironmentDetails = {
  buildCommand: string;
  startCommand: string;
  preDeployCommand?: string;
};

export type StaticSiteDetails = {
  buildCommand: string;
  ipAllowList?: (CidrBlockAndDescription)[];
  parentServer?: Resource;
  publishPath: string;
  pullRequestPreviewsEnabled?: PullRequestPreviewsEnabled;
  previews?: Previews;
  url: string;
  buildPlan: BuildPlan;
  renderSubdomainPolicy?: RenderSubdomainPolicy;
};

export type MaintenanceMode = {
  enabled: boolean;
  /** The page to be served when [maintenance mode](https://render.com/docs/maintenance-mode) is enabled. When empty, the default maintenance mode page is served. */
  uri: string;
};

/** The maximum amount of time (in seconds) that Render waits for your application process to exit gracefully after sending it a SIGTERM signal. */
export type MaxShutdownDelaySeconds = number;

export type WebServiceDetails = {
  autoscaling?: { enabled: boolean; min: number; max: number; criteria: { cpu: { enabled: boolean; percentage: number }; memory: { enabled: boolean; percentage: number } } };
  cache?: Cache;
  disk?: { id: string; name: string; sizeGB: number; mountPath: string };
  env: ServiceEnv;
  envSpecificDetails: EnvSpecificDetails;
  healthCheckPath: string;
  ipAllowList?: (CidrBlockAndDescription)[];
  maintenanceMode?: MaintenanceMode;
  /** For a *manually* scaled service, this is the number of instances the service is scaled to. DOES NOT indicate the number of running instances for an *autoscaled* service. */
  numInstances: number;
  openPorts: (ServerPort)[];
  parentServer?: Resource;
  plan: Plan;
  pullRequestPreviewsEnabled?: PullRequestPreviewsEnabled;
  previews?: Previews;
  region: Region;
  runtime: ServiceRuntime;
  sshAddress?: SshAddress;
  url: string;
  buildPlan: BuildPlan;
  maxShutdownDelaySeconds?: MaxShutdownDelaySeconds;
  renderSubdomainPolicy?: RenderSubdomainPolicy;
};

export type EnvSpecificDetails = DockerDetails | NativeEnvironmentDetails;

export type EnvSpecificDetailsPatch = DockerDetailsPatch | NativeEnvironmentDetailsPatch;

export type EnvSpecificDetailsPost = DockerDetailsPost | NativeEnvironmentDetailsPost;

export type Resource = {
  id: string;
  name: string;
};

export type PrivateServiceDetails = {
  autoscaling?: { enabled: boolean; min: number; max: number; criteria: { cpu: { enabled: boolean; percentage: number }; memory: { enabled: boolean; percentage: number } } };
  disk?: { id: string; name: string; sizeGB: number; mountPath: string };
  env: ServiceEnv;
  envSpecificDetails: EnvSpecificDetails;
  /** For a *manually* scaled service, this is the number of instances the service is scaled to. DOES NOT indicate the number of running instances for an *autoscaled* service. */
  numInstances: number;
  openPorts: (ServerPort)[];
  parentServer?: Resource;
  plan: Plan;
  pullRequestPreviewsEnabled?: PullRequestPreviewsEnabled;
  previews?: Previews;
  region: Region;
  runtime: ServiceRuntime;
  sshAddress?: SshAddress;
  url: string;
  buildPlan: BuildPlan;
  maxShutdownDelaySeconds?: MaxShutdownDelaySeconds;
};

export type ServiceDisk = {
  name: string;
  mountPath: string;
  /** Defaults to 1 */
  sizeGB?: number;
};

export type Cache = {
  profile: "no-cache" | "origin-controlled" | "origin-controlled-all";
};

export type DiskWithCursor = {
  disk: { id: string; name: string; sizeGB: number; mountPath: string; serviceId?: string; createdAt: string; updatedAt: string };
  cursor: Cursor;
};

/** When a service with a disk is scaled, the instanceId is used to identify the instance that the disk is attached to. Each instance's disks get their own snapshots, and can be restored separately. */
export type InstanceId = string;

export type DiskSnapshot = {
  createdAt?: string;
  snapshotKey?: string;
  instanceId?: InstanceId;
};

export type SnapshotRestorePost = {
  snapshotKey: string;
  instanceId?: InstanceId;
};

export type BackgroundWorkerDetails = {
  autoscaling?: { enabled: boolean; min: number; max: number; criteria: { cpu: { enabled: boolean; percentage: number }; memory: { enabled: boolean; percentage: number } } };
  disk?: { id: string; name: string; sizeGB: number; mountPath: string };
  env: ServiceEnv;
  envSpecificDetails: EnvSpecificDetails;
  /** For a *manually* scaled service, this is the number of instances the service is scaled to. DOES NOT indicate the number of running instances for an *autoscaled* service. */
  numInstances: number;
  parentServer?: Resource;
  plan: Plan;
  pullRequestPreviewsEnabled?: PullRequestPreviewsEnabled;
  previews?: Previews;
  region: Region;
  runtime: ServiceRuntime;
  sshAddress?: SshAddress;
  buildPlan: BuildPlan;
  maxShutdownDelaySeconds?: MaxShutdownDelaySeconds;
};

export type CronJobDetails = {
  env: ServiceEnv;
  envSpecificDetails: EnvSpecificDetails;
  lastSuccessfulRunAt?: string;
  plan: Plan;
  region: Region;
  runtime: ServiceRuntime;
  schedule: string;
  buildPlan: BuildPlan;
};

export type ServiceList = (ServiceWithCursor)[];

export type ServiceWithCursor = {
  service: Service;
  cursor: Cursor;
};

export type ServicePost = {
  type: ServiceType;
  /** The service's name. Must be unique within the workspace. */
  name: string;
  /** The ID of the workspace the service belongs to. Obtain your workspace's ID from its Settings page in the Render Dashboard. */
  ownerId: string;
  /** The service's repository URL. Do not specify a branch in this string (use the `branch` parameter instead). */
  repo?: string;
  autoDeploy?: AutoDeploy;
  /** Controls autodeploy behavior.  - `commit`: Deploy each time a commit is pushed to the service's linked branch. - `checksPass`: Deploy each time a commit is pushed to the linked branch, but only after the commit's CI checks pass. - `off`: Disable autodeploys.  */
  autoDeployTrigger?: "commit" | "off" | "checksPass";
  /** The repo branch to pull, build, and deploy. If omitted, uses the repository's default branch. */
  branch?: string;
  image?: Image;
  buildFilter?: BuildFilter;
  rootDir?: string;
  envVars?: ({ key: string; value: string } | { key: string; generateValue: boolean })[];
  secretFiles?: ({ name: string; content: string })[];
  /** The ID of the environment the service belongs to, if any. Obtain an environment's ID from its Settings page in the Render Dashboard. */
  environmentId?: string;
  serviceDetails?: StaticSiteDetailsPost | WebServiceDetailsPost | PrivateServiceDetailsPost | BackgroundWorkerDetailsPost | CronJobDetailsPost;
};

export type DockerDetailsPost = {
  dockerCommand?: string;
  dockerContext?: string;
  /** Defaults to "./Dockerfile" */
  dockerfilePath?: string;
  registryCredentialId?: string;
};

/** Fields for native environment (runtime) services */
export type NativeEnvironmentDetailsPost = {
  buildCommand: string;
  startCommand: string;
};

export type StaticSiteDetailsPost = {
  buildCommand?: string;
  headers?: (HeaderInput)[];
  /** Defaults to "public" */
  publishPath?: string;
  pullRequestPreviewsEnabled?: PullRequestPreviewsEnabled;
  previews?: Previews;
  routes?: (RoutePost)[];
  renderSubdomainPolicy?: RenderSubdomainPolicy;
  ipAllowList?: (CidrBlockAndDescription)[];
};

export type WebServiceDetailsPost = {
  /** The ID of the Build Source to build and deploy from. Provides all source and build configuration: omit `repo`, `branch`, `image`, `buildFilter`, `runtime`, and build-related `envSpecificDetails` fields when set. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`. */
  buildSourceId?: string;
  autoscaling?: { enabled: boolean; min: number; max: number; criteria: { cpu: { enabled: boolean; percentage: number }; memory: { enabled: boolean; percentage: number } } };
  disk?: ServiceDisk;
  env?: ServiceEnv;
  /** Required unless `buildSourceId` is set, since the build source provides its own runtime. */
  runtime?: ServiceRuntime;
  envSpecificDetails?: EnvSpecificDetailsPost;
  healthCheckPath?: string;
  maintenanceMode?: MaintenanceMode;
  /** Defaults to 1 */
  numInstances?: number;
  /** The compute plan to use. If omitted, defaults to `0.5c-512mb` when creating a new service. */
  plan?: Plan;
  preDeployCommand?: string;
  pullRequestPreviewsEnabled?: PullRequestPreviewsEnabled;
  previews?: Previews;
  region?: Region;
  maxShutdownDelaySeconds?: MaxShutdownDelaySeconds;
  renderSubdomainPolicy?: RenderSubdomainPolicy;
  ipAllowList?: (CidrBlockAndDescription)[];
};

export type PrivateServiceDetailsPost = {
  /** The ID of the Build Source to build and deploy from. Provides all source and build configuration: omit `repo`, `branch`, `image`, `buildFilter`, `runtime`, and build-related `envSpecificDetails` fields when set. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`. */
  buildSourceId?: string;
  autoscaling?: { enabled: boolean; min: number; max: number; criteria: { cpu: { enabled: boolean; percentage: number }; memory: { enabled: boolean; percentage: number } } };
  disk?: ServiceDisk;
  env?: ServiceEnv;
  /** Required unless `buildSourceId` is set, since the build source provides its own runtime. */
  runtime?: ServiceRuntime;
  envSpecificDetails?: EnvSpecificDetailsPost;
  /** Defaults to 1 */
  numInstances?: number;
  plan?: PaidPlan;
  preDeployCommand?: string;
  pullRequestPreviewsEnabled?: PullRequestPreviewsEnabled;
  previews?: Previews;
  region?: Region;
  maxShutdownDelaySeconds?: MaxShutdownDelaySeconds;
};

export type BackgroundWorkerDetailsPost = {
  /** The ID of the Build Source to build and deploy from. Provides all source and build configuration: omit `repo`, `branch`, `image`, `buildFilter`, `runtime`, and build-related `envSpecificDetails` fields when set. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`. */
  buildSourceId?: string;
  autoscaling?: { enabled: boolean; min: number; max: number; criteria: { cpu: { enabled: boolean; percentage: number }; memory: { enabled: boolean; percentage: number } } };
  disk?: ServiceDisk;
  env?: ServiceEnv;
  /** Required unless `buildSourceId` is set, since the build source provides its own runtime. */
  runtime?: ServiceRuntime;
  envSpecificDetails?: EnvSpecificDetailsPost;
  /** Defaults to 1 */
  numInstances?: number;
  plan?: PaidPlan;
  preDeployCommand?: string;
  pullRequestPreviewsEnabled?: PullRequestPreviewsEnabled;
  previews?: Previews;
  region?: Region;
  maxShutdownDelaySeconds?: MaxShutdownDelaySeconds;
};

export type CronJobDetailsPost = {
  /** The ID of the Build Source to build and deploy from. Provides all source and build configuration: omit `repo`, `branch`, `image`, `buildFilter`, `runtime`, and build-related `envSpecificDetails` fields when set. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`. */
  buildSourceId?: string;
  env?: ServiceEnv;
  /** Required unless `buildSourceId` is set, since the build source provides its own runtime. */
  runtime?: ServiceRuntime;
  envSpecificDetails?: EnvSpecificDetails;
  plan?: PaidPlan;
  region?: Region;
  schedule: string;
};

export type ServicePatch = {
  /** The ID of the Build Source to link this service to. Cannot be combined with build-configuration changes or other `serviceDetails` fields, except `startCommand`. Linking to a Build Source with a native runtime requires a start command, either in this request or already set on the service. Linking to a Build Source with a Docker or image runtime rejects a start command. A git-backed Build Source must be in the same region as the service; otherwise the request is rejected with 400 and `code: build_source_region_mismatch`. */
  buildSourceId?: string;
  autoDeploy?: AutoDeploy;
  autoDeployTrigger?: "commit" | "off" | "checksPass";
  repo?: string;
  branch?: string;
  image?: Image;
  name?: string;
  buildFilter?: BuildFilter;
  rootDir?: string;
  serviceDetails?: StaticSiteDetailsPatch | WebServiceDetailsPatch | PrivateServiceDetailsPatch | BackgroundWorkerDetailsPatch | CronJobDetailsPatch;
};

export type DockerDetailsPatch = {
  dockerCommand?: string;
  dockerContext?: string;
  dockerfilePath?: string;
  /** Optional reference to the registry credential for this build. Omit the field to leave the stored credential unchanged; send an empty string to clear it. */
  registryCredentialId?: string;
};

export type NativeEnvironmentDetailsPatch = {
  buildCommand?: string;
  startCommand?: string;
};

export type StaticSiteDetailsPatch = {
  buildCommand?: string;
  publishPath?: string;
  pullRequestPreviewsEnabled?: PullRequestPreviewsEnabled;
  previews?: Previews;
  renderSubdomainPolicy?: RenderSubdomainPolicy;
  ipAllowList?: (CidrBlockAndDescription)[];
};

export type WebServiceDetailsPatch = {
  envSpecificDetails?: EnvSpecificDetailsPatch;
  healthCheckPath?: string;
  maintenanceMode?: MaintenanceMode;
  plan?: Plan;
  preDeployCommand?: string;
  pullRequestPreviewsEnabled?: PullRequestPreviewsEnabled;
  previews?: Previews;
  runtime?: ServiceRuntime;
  maxShutdownDelaySeconds?: MaxShutdownDelaySeconds;
  renderSubdomainPolicy?: RenderSubdomainPolicy;
  ipAllowList?: (CidrBlockAndDescription)[];
  cache?: Cache;
};

export type PrivateServiceDetailsPatch = {
  envSpecificDetails?: EnvSpecificDetailsPatch;
  plan?: PaidPlan;
  preDeployCommand?: string;
  pullRequestPreviewsEnabled?: PullRequestPreviewsEnabled;
  previews?: Previews;
  runtime?: ServiceRuntime;
  maxShutdownDelaySeconds?: MaxShutdownDelaySeconds;
};

export type BackgroundWorkerDetailsPatch = {
  envSpecificDetails?: EnvSpecificDetailsPatch;
  plan?: PaidPlan;
  preDeployCommand?: string;
  pullRequestPreviewsEnabled?: PullRequestPreviewsEnabled;
  previews?: Previews;
  runtime?: ServiceRuntime;
  maxShutdownDelaySeconds?: MaxShutdownDelaySeconds;
};

export type CronJobDetailsPatch = {
  envSpecificDetails?: EnvSpecificDetailsPatch;
  plan?: PaidPlan;
  schedule?: string;
  runtime?: ServiceRuntime;
};

export type EnvVarValue = {
  value: string;
};

export type EnvVarGenerateValue = {
  generateValue: boolean;
};

export type AddUpdateEnvVarInput = EnvVarValue | EnvVarGenerateValue;

export type PreviewInput = {
  /** Must be either a full URL or the relative path to an image. If a relative path, Render uses the base service's image URL as its root. For example, if the base service's image URL is `docker.io/library/nginx:latest`, then valid values are: `docker.io/library/nginx:<any tag or SHA>`, `library/nginx:<any tag or SHA>`, or `nginx:<any tag or SHA>`. Note that the path must match (only the tag or SHA can vary). */
  imagePath: string;
  /** A name for the service preview instance. If not specified, Render generates the name using the base service's name and the specified tag or SHA. */
  name?: string;
  plan?: Plan;
};

/** The compute plan to use. Legacy variants (`*_legacy`) identify grandfathered plans no longer offered for new services. Note that base services on any paid compute plan can't create preview instances with the `free` plan. */
export type Plan = "starter" | "starter_plus" | "standard" | "standard_plus" | "pro" | "pro_plus" | "pro_max" | "pro_ultra" | "free" | "custom" | "starter_legacy" | "standard_legacy" | "standard_plus_legacy" | "pro_legacy" | "pro_plus_legacy" | "0.5c-512mb" | "1c-2g" | "2c-4g" | "2c-8g" | "2c-16g" | "4c-8g" | "4c-16g" | "4c-32g" | "8c-16g" | "8c-32g" | "8c-64g" | "12c-24g" | "12c-48g" | "12c-96g";

export type Header = {
  id: string;
  path: string;
  name: string;
  value: string;
};

export type HeaderInput = {
  /** The request path to add the header to. Wildcards will cause headers to be applied to all matching paths. */
  path: string;
  /** Header name */
  name: string;
  /** Header value */
  value: string;
};

export type Owner = {
  id: string;
  name: string;
  email: string;
  ipAllowList?: (CidrBlockAndDescription)[];
  /** Whether two-factor authentication is enabled for the owner. Only present if `type` is `user`. */
  twoFactorAuthEnabled?: boolean;
  type: "user" | "team";
};

export type TeamMember = {
  userId: string;
  name: string;
  email: string;
  status: "active" | "inactive";
  role: TeamMemberRole;
  mfaEnabled: boolean;
};

export type TeamMembers = (TeamMember)[];

/** The member's workspace role. Values are always returned in uppercase. */
export type TeamMemberRole = "ADMIN" | "DEVELOPER" | "WORKSPACE_CONTRIBUTOR" | "WORKSPACE_BILLING" | "WORKSPACE_VIEWER";

export type OwnerWithCursor = {
  owner?: Owner;
  cursor?: Cursor;
};

export type Route = {
  id: string;
  type: RouteType;
  source: string;
  destination: string;
  /** Redirect and Rewrite Rules are applied in priority order starting at 0 */
  priority: number;
};

export type HeaderWithCursor = {
  header: Header;
  cursor: string;
};

export type RouteWithCursor = {
  route: Route;
  cursor: string;
};

export type RoutePost = {
  type: RouteType;
  source: string;
  destination: string;
  /** Redirect and Rewrite Rules are applied in priority order starting at 0. Defaults to last in the priority list. */
  priority?: number;
};

export type RoutePatch = {
  /** Redirect and Rewrite Rules are applied in priority order starting at 0. Moves this route to the specified priority and adjusts other route priorities accordingly. */
  priority: number;
};

export type RoutePut = {
  type: RouteType;
  source: string;
  destination: string;
};

export type RouteType = "redirect" | "rewrite";

export type ServiceType = "static_site" | "web_service" | "private_service" | "background_worker" | "cron_job";

export type ServiceTypeShort = "static" | "web" | "pserv" | "worker" | "cron";

/** Runtime */
export type ServiceRuntime = "docker" | "elixir" | "go" | "node" | "python" | "ruby" | "rust" | "image";

/** This field has been deprecated, runtime should be used in its place. */
export type ServiceEnv = "docker" | "elixir" | "go" | "node" | "python" | "ruby" | "rust" | "image";

/** The SSH address for the service. Only present for services that have SSH enabled. */
export type SshAddress = string;

/** Defaults to "oregon" */
export type Region = "frankfurt" | "oregon" | "ohio" | "singapore" | "virginia";

export type NotifySetting = "default" | "notify" | "ignore";

export type SuspenderType = "admin" | "billing" | "user" | "parent_service" | "stuck_crashlooping" | "hipaa_enablement" | "unknown";

export type DeployStatus = "created" | "queued" | "build_in_progress" | "update_in_progress" | "live" | "deactivated" | "build_failed" | "update_failed" | "canceled" | "pre_deploy_in_progress" | "pre_deploy_failed";

export type Deploy = {
  id: string;
  /** The ID of the build this deploy shipped. Only present for deploys of a build from a Build Source. */
  buildId?: string;
  commit?: { id?: string; message?: string; createdAt?: string };
  /** Image information used when creating the deploy. Not present for Git-backed deploys */
  image?: { ref?: string; sha?: string; registryCredential?: string };
  status?: DeployStatus;
  trigger?: "api" | "blueprint_sync" | "deploy_hook" | "deployed_by_render" | "manual" | "other" | "new_commit" | "rollback" | "service_resumed" | "service_updated";
  startedAt?: string;
  finishedAt?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type EnvVar = {
  key: string;
  value: string;
};

export type EnvVarWithCursor = {
  envVar: EnvVar;
  cursor: Cursor;
};

export type CustomDomainWithCursor = {
  customDomain: CustomDomain;
  cursor: Cursor;
};

export type CustomDomain = {
  id: string;
  name: string;
  domainType: "apex" | "subdomain";
  publicSuffix: string;
  redirectForName: string;
  verificationStatus: "verified" | "unverified";
  createdAt: string;
  server?: { id?: string; name?: string };
};

export type ServerPort = {
  port: number;
  protocol: "TCP" | "UDP";
};

/** This field has been deprecated. previews.generation should be used in its place. */
export type PullRequestPreviewsEnabled = "yes" | "no";

export type Previews = {
  /** Defaults to "off" */
  generation?: "off" | "manual" | "automatic";
};

export type BuildPlan = "starter" | "performance";

/** Controls whether render.com subdomains are available for the service */
export type RenderSubdomainPolicy = "enabled" | "disabled";

/** Input type for creating a Key Value instance */
export type KeyValuePostInput = {
  /** The name of the Key Value instance */
  name: string;
  /** The ID of the owner of the Key Value instance */
  ownerId: string;
  plan: KeyValuePlan;
  region?: Region;
  environmentId?: string;
  maxmemoryPolicy?: MaxmemoryPolicy;
  persistenceMode?: PersistenceMode;
  ipAllowList?: (CidrBlockAndDescription)[];
};

/** Input type for updating a Key Value instance */
export type KeyValuePatchInput = {
  /** The name of the Key Value instance */
  name?: string;
  plan?: KeyValuePlan;
  maxmemoryPolicy?: MaxmemoryPolicy;
  persistenceMode?: PersistenceMode;
  ipAllowList?: (CidrBlockAndDescription)[];
};

/** The persistence mode for the Key Value instance. The default for paid instances is journal_snapshot (both journaling and snapshots). Only turn off persistence if you're using this Key Value instance as a cache and are okay with losing data. Free instances do not have persistence. */
export type PersistenceMode = "journal_snapshot" | "snapshot" | "off";

/** The eviction policy for the Key Value instance */
export type MaxmemoryPolicy = "noeviction" | "allkeys_lfu" | "allkeys_lru" | "allkeys_random" | "volatile_lfu" | "volatile_lru" | "volatile_random" | "volatile_ttl";

/** A Key Value instance */
export type KeyValue = {
  /** The ID of the Key Value instance */
  id: string;
  /** The creation time of the Key Value instance */
  createdAt: string;
  /** The last updated time of the Key Value instance */
  updatedAt: string;
  status: DatabaseStatus;
  region: Region;
  plan: KeyValuePlan;
  /** The name of the Key Value instance */
  name: string;
  owner: Owner;
  options: KeyValueOptions;
  /** The IP allow list for the Key Value instance */
  ipAllowList: (CidrBlockAndDescription)[];
  /** The ID of the environment the Key Value instance is associated with */
  environmentId?: string;
  /** The version of Key Value */
  version: string;
  /** The URL to view the Key Value instance in the Render Dashboard */
  dashboardUrl: string;
};

export type KeyValueWithCursor = {
  keyValue: KeyValue;
  cursor: Cursor;
};

/** A Key Value instance */
export type KeyValueDetail = {
  /** The ID of the Key Value instance */
  id: string;
  /** The creation time of the Key Value instance */
  createdAt: string;
  /** The last updated time of the Key Value instance */
  updatedAt: string;
  status: DatabaseStatus;
  region: Region;
  plan: KeyValuePlan;
  /** The name of the Key Value instance */
  name: string;
  owner: Owner;
  options: KeyValueOptions;
  /** The IP allow list for the Key Value instance */
  ipAllowList: (CidrBlockAndDescription)[];
  /** The ID of the environment the Key Value instance is associated with */
  environmentId?: string;
  /** The version of Key Value */
  version: string;
  maintenance?: { id: string; type: string; scheduledAt: string; pendingMaintenanceBy?: string; state: "scheduled" | "in_progress" | "user_fix_required" | "cancelled" | "succeeded" | "failed" };
};

/** A Key Value instance */
export type KeyValueConnectionInfo = {
  /** The connection string to use from within Render */
  internalConnectionString: string;
  /** The connection string to use from outside Render */
  externalConnectionString: string;
  /** The CLI (redis-cli or valkey-cli) command to connect to the Key Value instance */
  cliCommand: string;
};

/** Options for a Key Value instance */
export type KeyValueOptions = {
  maxmemoryPolicy?: string;
  persistenceMode?: PersistenceMode;
};

export type CidrBlockAndDescription = {
  cidrBlock: string;
  /** User-provided description of the CIDR block */
  description: string;
};

export type KeyValuePlan = "free" | "starter" | "standard" | "pro" | "pro_plus" | "custom" | "256mb" | "1g" | "5g" | "10g" | "20g" | "40g";

/** A Redis instance */
export type RedisDetail = {
  /** The ID of the Redis instance */
  id: string;
  /** The creation time of the Redis instance */
  createdAt: string;
  /** The last updated time of the Redis instance */
  updatedAt: string;
  status: DatabaseStatus;
  region: Region;
  plan: RedisPlan;
  /** The name of the Redis instance */
  name: string;
  owner: Owner;
  options: RedisOptions;
  /** The IP allow list for the Redis instance */
  ipAllowList: (CidrBlockAndDescription)[];
  /** The ID of the environment the Redis instance is associated with */
  environmentId?: string;
  /** The version of Redis */
  version: string;
  maintenance?: { id: string; type: string; scheduledAt: string; pendingMaintenanceBy?: string; state: "scheduled" | "in_progress" | "user_fix_required" | "cancelled" | "succeeded" | "failed" };
};

/** Options for a Redis instance */
export type RedisOptions = {
  maxmemoryPolicy?: string;
  persistenceMode?: PersistenceMode;
};

export type RedisPlan = "free" | "starter" | "standard" | "pro" | "pro_plus" | "custom" | "256mb" | "1g" | "5g" | "10g" | "20g" | "40g";

export type DatabaseStatus = "creating" | "available" | "unavailable" | "config_restart" | "suspended" | "maintenance_scheduled" | "maintenance_in_progress" | "recovery_failed" | "recovery_in_progress" | "unknown" | "updating_instance";

/** Controls deployment behavior when triggering a deploy.  - `deploy_only`: Deploy the last successful build without rebuilding (minimizes downtime) - `build_and_deploy`: Build new code and deploy it (default behavior when not specified)  **Note:** `deployMode` cannot be combined with `buildId`. `deploy_only` cannot be combined with `commitId`, `imageUrl`, or `clearCache`, as those are build related fields. */
export type DeployMode = "deploy_only" | "build_and_deploy";

export type ProjectWithCursor = {
  project: Project;
  cursor: Cursor;
};

/** A project is a collection of environments */
export type Project = {
  /** The ID of the project */
  id: string;
  createdAt: string;
  updatedAt: string;
  /** The name of the project */
  name: string;
  owner: Owner;
  /** The environments associated with the project */
  environmentIds: (string)[];
};

export type ProjectPostInput = {
  /** The name of the project */
  name: string;
  /** The ID of the owner that the project belongs to */
  ownerId: string;
  /** The environments to create when creating the project */
  environments: (ProjectPostEnvironmentInput)[];
};

/** Input type for updating a project */
export type ProjectPatchInput = {
  name?: string;
};

export type ProjectPostEnvironmentInput = {
  name: string;
  protectedStatus?: ProtectedStatus;
  networkIsolationEnabled?: NetworkIsolationEnabled;
  /** IP allow list for this environment. Available to Enterprise and Scale workspaces. */
  ipAllowList?: (CidrBlockAndDescription)[];
};

export type EnvironmentPostInput = {
  name: string;
  projectId: string;
  protectedStatus?: ProtectedStatus;
  networkIsolationEnabled?: NetworkIsolationEnabled;
  /** IP allow list for this environment. Available to Enterprise and Scale workspaces. */
  ipAllowList?: (CidrBlockAndDescription)[];
};

export type EnvironmentResourcesPostInput = {
  resourceIds: (string)[];
};

export type EnvironmentPatchInput = {
  name?: string;
  networkIsolationEnabled?: NetworkIsolationEnabled;
  protectedStatus?: ProtectedStatus;
  /** IP allow list for this environment. Available to Enterprise and Scale workspaces. */
  ipAllowList?: (CidrBlockAndDescription)[];
};

export type Environment = {
  id: string;
  name: string;
  projectId: string;
  databasesIds: (string)[];
  ipAllowList?: (CidrBlockAndDescription)[];
  redisIds: (string)[];
  serviceIds: (string)[];
  envGroupIds: (string)[];
  protectedStatus: ProtectedStatus;
  networkIsolationEnabled: NetworkIsolationEnabled;
};

/** An environment with a cursor */
export type EnvironmentWithCursor = {
  environment: Environment;
  cursor: Cursor;
};

/** Indicates whether an environment is `unprotected` or `protected`. Only admin users can perform destructive actions in `protected` environments. */
export type ProtectedStatus = "unprotected" | "protected";

/** Indicates whether network connections across environments are allowed. */
export type NetworkIsolationEnabled = boolean;

export type EnvGroupPostInput = {
  name: string;
  ownerId: string;
  envVars: ({ key: string; value: string } | { key: string; generateValue: boolean })[];
  secretFiles?: ({ name: string; content: string })[];
  serviceIds?: (string)[];
  environmentId?: string;
};

export type EnvGroupPatchInput = {
  name: string;
};

export type EnvGroup = EnvGroupMeta & { envVars?: (EnvVar)[]; secretFiles?: (SecretFile)[] };

export type EnvGroupMeta = {
  id: string;
  name: string;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
  /** List of serviceIds linked to the envGroup */
  serviceLinks: (EnvGroupLink)[];
  environmentId?: string;
};

export type SecretFile = {
  name: string;
  content: string;
};

export type SecretFileWithCursor = {
  secretFile: SecretFile;
  cursor: Cursor;
};

export type EnvGroupLink = {
  id: string;
  name: string;
  type: ServiceTypeShort;
};

/** Input for creating a database */
export type PostgresPostInput = {
  databaseName?: string;
  databaseUser?: string;
  /** The Datadog API key for the Datadog agent to monitor the new database. */
  datadogAPIKey?: string;
  /** Datadog region to use for monitoring the new database. Defaults to 'US1'. */
  datadogSite?: string;
  /** The name of the database as it will appear in the Render Dashboard */
  name: string;
  enableHighAvailability?: boolean;
  environmentId?: string;
  /** The ID of the workspace to create the database for */
  ownerId: string;
  plan: "free" | "starter" | "standard" | "pro" | "pro_plus" | "custom" | "basic_256mb" | "basic_1gb" | "basic_4gb" | "pro_4gb" | "pro_8gb" | "pro_16gb" | "pro_32gb" | "pro_64gb" | "pro_128gb" | "pro_192gb" | "pro_256gb" | "pro_384gb" | "pro_512gb" | "accelerated_16gb" | "accelerated_32gb" | "accelerated_64gb" | "accelerated_128gb" | "accelerated_256gb" | "accelerated_384gb" | "accelerated_512gb" | "accelerated_768gb" | "accelerated_1024gb" | "0.1c-256mb" | "0.5c-1g" | "1c-2g" | "1c-4g" | "2c-4g" | "2c-8g" | "2c-16g" | "4c-16g" | "4c-32g" | "8c-32g" | "8c-64g" | "16c-64g" | "16c-128g" | "32c-128g" | "32c-256g" | "48c-192g" | "48c-384g" | "64c-256g" | "64c-512g" | "96c-384g" | "96c-768g" | "128c-512g" | "128c-1024g";
  /** The number of gigabytes of disk space to allocate for the database */
  diskSizeGB?: number;
  enableDiskAutoscaling?: boolean;
  /** What connection pool to use (if any) out of 'pgbouncer' and 'none' */
  connectionPool?: string;
  region?: Region;
  ipAllowList?: (CidrBlockAndDescription)[];
  readReplicas?: ReadReplicasInput;
  version: PostgresVersion;
};

export type PostgresPatchInput = {
  /** Switch the default for future password changes to SCRAM. Runs immediate maintenance on the primary and its read replicas. */
  passwordEncryption?: string;
  name?: string;
  plan?: "free" | "starter" | "standard" | "pro" | "pro_plus" | "custom" | "basic_256mb" | "basic_1gb" | "basic_4gb" | "pro_4gb" | "pro_8gb" | "pro_16gb" | "pro_32gb" | "pro_64gb" | "pro_128gb" | "pro_192gb" | "pro_256gb" | "pro_384gb" | "pro_512gb" | "accelerated_16gb" | "accelerated_32gb" | "accelerated_64gb" | "accelerated_128gb" | "accelerated_256gb" | "accelerated_384gb" | "accelerated_512gb" | "accelerated_768gb" | "accelerated_1024gb" | "0.1c-256mb" | "0.5c-1g" | "1c-2g" | "1c-4g" | "2c-4g" | "2c-8g" | "2c-16g" | "4c-16g" | "4c-32g" | "8c-32g" | "8c-64g" | "16c-64g" | "16c-128g" | "32c-128g" | "32c-256g" | "48c-192g" | "48c-384g" | "64c-256g" | "64c-512g" | "96c-384g" | "96c-768g" | "128c-512g" | "128c-1024g";
  /** The number of gigabytes of disk space to allocate for the database */
  diskSizeGB?: number;
  enableDiskAutoscaling?: boolean;
  /** What connection pool to use (if any) out of 'pgbouncer' and 'none' */
  connectionPool?: string;
  enableHighAvailability?: boolean;
  /** The Datadog API key for the Datadog agent to monitor the database. Pass empty string to remove. Restarts Postgres on change. */
  datadogAPIKey?: string;
  /** Datadog region to use for monitoring the new database. Defaults to 'US1'. */
  datadogSite?: string;
  ipAllowList?: (CidrBlockAndDescription)[];
  readReplicas?: ReadReplicasInput;
};

export type ReadReplicas = (ReadReplica)[];

export type ReadReplica = {
  /** The replica instance identifier. */
  id: string;
  /** The display name of the replica instance. */
  name: string;
};

export type ReadReplicasInput = (ReadReplicaInput)[];

export type ReadReplicaInput = {
  /** The display name of the replica instance. */
  name: string;
};

export type PostgresConnectionInfo = {
  password: string;
  internalConnectionString: string;
  externalConnectionString: string;
  internalConnectionPoolString?: string;
  externalConnectionPoolString?: string;
  psqlCommand: string;
};

export type PostgresWithCursor = {
  postgres: Postgres;
  cursor: Cursor;
};

export type Postgres = {
  id: string;
  ipAllowList: (CidrBlockAndDescription)[];
  createdAt: string;
  updatedAt: string;
  /** The time at which the database will be expire. Applies to free tier databases only. */
  expiresAt?: string;
  databaseName: string;
  databaseUser: string;
  /** Configured default for future password changes. Existing role passwords may use a different format. */
  passwordEncryption?: string;
  environmentId?: string;
  highAvailabilityEnabled: boolean;
  name: string;
  owner: Owner;
  plan: "free" | "starter" | "standard" | "pro" | "pro_plus" | "custom" | "basic_256mb" | "basic_1gb" | "basic_4gb" | "pro_4gb" | "pro_8gb" | "pro_16gb" | "pro_32gb" | "pro_64gb" | "pro_128gb" | "pro_192gb" | "pro_256gb" | "pro_384gb" | "pro_512gb" | "accelerated_16gb" | "accelerated_32gb" | "accelerated_64gb" | "accelerated_128gb" | "accelerated_256gb" | "accelerated_384gb" | "accelerated_512gb" | "accelerated_768gb" | "accelerated_1024gb" | "0.1c-256mb" | "0.5c-1g" | "1c-2g" | "1c-4g" | "2c-4g" | "2c-8g" | "2c-16g" | "4c-16g" | "4c-32g" | "8c-32g" | "8c-64g" | "16c-64g" | "16c-128g" | "32c-128g" | "32c-256g" | "48c-192g" | "48c-384g" | "64c-256g" | "64c-512g" | "96c-384g" | "96c-768g" | "128c-512g" | "128c-1024g";
  diskSizeGB?: number;
  primaryPostgresID?: string;
  region: Region;
  readReplicas: ReadReplicas;
  role: DatabaseRole;
  status: DatabaseStatus;
  version: PostgresVersion;
  minorVersion?: string;
  suspended: "suspended" | "not_suspended";
  suspenders: (SuspenderType)[];
  /** The URL to view the Postgres instance in the Render Dashboard */
  dashboardUrl: string;
  diskAutoscalingEnabled: boolean;
  /** What connection pool to use (if any) out of 'pgbouncer' and 'none' */
  connectionPool: string;
};

export type PostgresDetail = {
  id: string;
  ipAllowList: (CidrBlockAndDescription)[];
  createdAt: string;
  updatedAt: string;
  /** The time at which the database will be expire. Applies to free tier databases only. */
  expiresAt?: string;
  /** The URL to view the Postgres instance in the Render Dashboard */
  dashboardUrl: string;
  databaseName: string;
  databaseUser: string;
  /** Configured default for future password changes. Existing role passwords may use a different format. */
  passwordEncryption?: string;
  environmentId?: string;
  highAvailabilityEnabled: boolean;
  maintenance?: { id: string; type: string; scheduledAt: string; pendingMaintenanceBy?: string; state: "scheduled" | "in_progress" | "user_fix_required" | "cancelled" | "succeeded" | "failed" };
  name: string;
  owner: Owner;
  plan: "free" | "starter" | "standard" | "pro" | "pro_plus" | "custom" | "basic_256mb" | "basic_1gb" | "basic_4gb" | "pro_4gb" | "pro_8gb" | "pro_16gb" | "pro_32gb" | "pro_64gb" | "pro_128gb" | "pro_192gb" | "pro_256gb" | "pro_384gb" | "pro_512gb" | "accelerated_16gb" | "accelerated_32gb" | "accelerated_64gb" | "accelerated_128gb" | "accelerated_256gb" | "accelerated_384gb" | "accelerated_512gb" | "accelerated_768gb" | "accelerated_1024gb" | "0.1c-256mb" | "0.5c-1g" | "1c-2g" | "1c-4g" | "2c-4g" | "2c-8g" | "2c-16g" | "4c-16g" | "4c-32g" | "8c-32g" | "8c-64g" | "16c-64g" | "16c-128g" | "32c-128g" | "32c-256g" | "48c-192g" | "48c-384g" | "64c-256g" | "64c-512g" | "96c-384g" | "96c-768g" | "128c-512g" | "128c-1024g";
  diskSizeGB?: number;
  primaryPostgresID?: string;
  region: Region;
  readReplicas: ReadReplicas;
  role: DatabaseRole;
  status: DatabaseStatus;
  version: PostgresVersion;
  minorVersion?: string;
  suspended: "suspended" | "not_suspended";
  suspenders: (SuspenderType)[];
  diskAutoscalingEnabled: boolean;
  /** What connection pool to use (if any) out of 'pgbouncer' and 'none' */
  connectionPool: string;
};

/** The PostgreSQL version */
export type PostgresVersion = "11" | "12" | "13" | "14" | "15" | "16" | "17" | "18" | "19";

export type DatabaseRole = "primary" | "replica";

/** Defaults to `0.5c-512mb` when creating a new service. */
export type PaidPlan = "starter" | "standard" | "pro" | "pro_plus" | "pro_max" | "pro_ultra" | "0.5c-512mb" | "1c-2g" | "2c-4g" | "2c-8g" | "2c-16g" | "4c-8g" | "4c-16g" | "4c-32g" | "8c-16g" | "8c-32g" | "8c-64g" | "12c-24g" | "12c-48g" | "12c-96g";

/** A service event with a cursor */
export type ServiceEventWithCursor = {
  event: { id: string; timestamp: string; serviceId: string; type: "artifact_fetch_failed" | "artifact_source_changed" | "autoscaling_config_changed" | "autoscaling_ended" | "autoscaling_started" | "branch_deleted" | "build_ended" | "build_started" | "commit_ignored" | "cron_job_run_ended" | "cron_job_run_started" | "deploy_ended" | "deploy_started" | "disk_created" | "disk_updated" | "disk_deleted" | "disk_snapshot_restored" | "edge_cache_disabled" | "edge_cache_enabled" | "edge_cache_purged" | "service_disk_usage_high" | "service_disk_usage_recovered" | "image_pull_failed" | "initial_deploy_hook_ended" | "initial_deploy_hook_started" | "instance_count_changed" | "job_run_ended" | "maintenance_mode_enabled" | "maintenance_mode_uri_updated" | "maintenance_ended" | "maintenance_started" | "pipeline_minutes_exhausted" | "plan_changed" | "pre_deploy_ended" | "pre_deploy_started" | "server_available" | "server_failed" | "server_hardware_failure" | "server_restarted" | "service_resumed" | "service_suspended" | "suspender_added" | "suspender_removed" | "zero_downtime_redeploy_ended" | "zero_downtime_redeploy_started" | "auto_deploy_disabled" | "auto_deploy_enabled"; details: { buildId: string; message: string } | { fromBuildSourceId?: string; toBuildSourceId?: string } | { fromConfig?: { enabled: boolean; min: number; max: number; criteria: { cpu: { enabled: boolean; percentage: number }; memory: { enabled: boolean; percentage: number } } }; toConfig: { enabled: boolean; min: number; max: number; criteria: { cpu: { enabled: boolean; percentage: number }; memory: { enabled: boolean; percentage: number } } } } | { fromInstances: number; toInstances: number } | { fromInstances: number; toInstances: number; currentCPU?: number; targetCPU?: number; currentMemory?: number; targetMemory?: number } | { deletedBranch: string; newBranch: string } | { buildId: string; buildStatus: "succeeded" | "failed" | "canceled"; reason: { buildFailed?: { id: string }; newBuild?: { id: string }; newDeploy?: { id: string }; failure?: { evicted: boolean; evictionReason?: string; nonZeroExit?: number; earlyExit?: boolean; oomKilled?: { memoryLimit: string }; timedOutSeconds?: number; unhealthy?: string; timedOutReason?: string } }; status: number } | { buildId: string; trigger: { firstBuild: boolean; envUpdated: boolean; manual: boolean; user?: { id: string; email: string }; updatedProperty?: string; newCommit?: string; deployedByRender: boolean; clearCache: boolean; rollback: boolean; rollbackTargetDeployId?: string } } | { id: string; url: string } | { cronJobRunId: string; status: "canceled" | "pending" | "successful" | "unsuccessful"; reason?: { evicted: boolean; evictionReason?: string; nonZeroExit?: number; earlyExit?: boolean; oomKilled?: { memoryLimit: string }; timedOutSeconds?: number; unhealthy?: string; timedOutReason?: string }; user?: { id: string; email: string } } | { cronJobRunId: string } | { deployId: string; reason: { buildFailed?: { id: string }; newBuild?: { id: string }; newDeploy?: { id: string }; failure?: { evicted: boolean; evictionReason?: string; nonZeroExit?: number; earlyExit?: boolean; oomKilled?: { memoryLimit: string }; timedOutSeconds?: number; unhealthy?: string; timedOutReason?: string } }; deployStatus: "succeeded" | "failed" | "canceled"; status: number; buildId?: string } | { deployId: string; trigger: { firstBuild: boolean; envUpdated: boolean; manual: boolean; user?: { id: string; email: string }; updatedProperty?: string; newCommit?: string; deployedByRender: boolean; clearCache: boolean; rollback: boolean; rollbackTargetDeployId?: string }; buildId?: string } | { diskId: string; sizeGB: number } | { diskId: string; fromSizeGB: number; toSizeGB: number } | { diskId: string } | { diskId: string; instanceId?: string; snapshotCreatedAt?: string; triggeredByUser: string | null } | { diskId: string; diskName: string; mountPath: string; usagePercent: number; thresholdPercent: number } | { diskId: string; diskName: string; mountPath: string; usagePercent: number; thresholdPercent: number } | { message: string; imageURL: string } | { deployId: string } | { deployId: string } | { fromInstances: number; toInstances: number } | { jobId: string; status: "pending" | "running" | "succeeded" | "failed" | "canceled"; reason?: { evicted: boolean; evictionReason?: string; nonZeroExit?: number; earlyExit?: boolean; oomKilled?: { memoryLimit: string }; timedOutSeconds?: number; unhealthy?: string; timedOutReason?: string } } | { enabled: boolean } | { fromURI: string; toURI: string } | { [key: string]: unknown } | { trigger: { user?: { id: string; email: string }; manual: boolean; startedByRender: boolean } } | { buildId: string; trigger: { firstBuild: boolean; envUpdated: boolean; manual: boolean; user?: { id: string; email: string }; updatedProperty?: string; newCommit?: string; deployedByRender: boolean; clearCache: boolean; rollback: boolean; rollbackTargetDeployId?: string } } | { from: string; to: string } | { deployCommandExecutionId: string; deployId: string; preDeployStatus: "succeeded" | "failed" | "canceled"; reason: { buildFailed?: { id: string }; newBuild?: { id: string }; newDeploy?: { id: string }; failure?: { evicted: boolean; evictionReason?: string; nonZeroExit?: number; earlyExit?: boolean; oomKilled?: { memoryLimit: string }; timedOutSeconds?: number; unhealthy?: string; timedOutReason?: string } }; status: number } | { deployCommandExecutionId: string; deployId: string } | { [key: string]: unknown } | { instanceID?: string; reason?: { evicted: boolean; evictionReason?: string; nonZeroExit?: number; earlyExit?: boolean; oomKilled?: { memoryLimit: string }; timedOutSeconds?: number; unhealthy?: string; timedOutReason?: string } } | { [key: string]: unknown } | { triggeredByUser: string | null } | { [key: string]: unknown } | { [key: string]: unknown } | { actor: string; suspendedByUser?: { id: string; email: string } } | { actor: string; resumedByUser?: { id: string; email: string } } | { [key: string]: unknown } | { trigger: string } | { trigger: { manual: boolean; user?: { id: string; email: string }; system: boolean } } | { trigger: { manual: boolean; user?: { id: string; email: string }; system: boolean } } | { trigger: { manual: boolean; user?: { id: string; email: string }; system: boolean } } | { reason: string; fromTrigger?: "commit" | "off" | "checksPass" } | { newTrigger?: "commit" | "off" | "checksPass" } };
  cursor: Cursor;
};

export type JobWithCursor = {
  job: { id: string; serviceId: string; startCommand: string; planId: string; status?: "pending" | "running" | "succeeded" | "failed" | "canceled"; createdAt: string; startedAt?: string; finishedAt?: string };
  cursor: Cursor;
};

export type User = {
  /** The authenticated user's ID. */
  id: string;
  email: string;
  name: string;
};

export type WebhookWithCursor = {
  webhook: { id: string; url: string; name: string; secret: string; enabled: boolean; eventFilter: ("artifact_fetch_failed" | "artifact_source_changed" | "autoscaling_config_changed" | "autoscaling_ended" | "autoscaling_started" | "branch_deleted" | "build_ended" | "build_started" | "commit_ignored" | "cron_job_run_ended" | "cron_job_run_started" | "deploy_ended" | "deploy_started" | "disk_created" | "disk_updated" | "disk_deleted" | "disk_snapshot_restored" | "image_pull_failed" | "instance_count_changed" | "job_run_ended" | "maintenance_mode_enabled" | "maintenance_mode_uri_updated" | "maintenance_ended" | "maintenance_started" | "pipeline_minutes_exhausted" | "plan_changed" | "pre_deploy_ended" | "pre_deploy_started" | "server_available" | "server_failed" | "server_hardware_failure" | "server_restarted" | "service_resumed" | "service_suspended" | "zero_downtime_redeploy_ended" | "zero_downtime_redeploy_started" | "edge_cache_enabled" | "edge_cache_disabled" | "edge_cache_purged" | "auto_deploy_disabled" | "auto_deploy_enabled" | "workflow_version_ended" | "postgres_available" | "postgres_backup_completed" | "postgres_backup_failed" | "postgres_backup_started" | "postgres_cluster_leader_changed" | "postgres_connection_pool_changed" | "postgres_connection_pool_enabled_changed" | "postgres_created" | "postgres_disk_size_changed" | "postgres_disk_autoscaling_enabled_changed" | "postgres_ha_status_changed" | "postgres_restarted" | "postgres_unavailable" | "postgres_upgrade_failed" | "postgres_upgrade_started" | "postgres_upgrade_succeeded" | "postgres_restore_failed" | "postgres_restore_succeeded" | "postgres_read_replicas_changed" | "postgres_pitr_checkpoint_started" | "postgres_pitr_checkpoint_failed" | "postgres_pitr_checkpoint_completed" | "postgres_read_replica_stale" | "postgres_wal_archive_failed" | "key_value_available" | "key_value_config_restart" | "key_value_unhealthy")[] };
  cursor: Cursor;
};

export type WebhookEventWithCursor = {
  webhookEvent: { id: string; eventId: string; eventType: "artifact_fetch_failed" | "artifact_source_changed" | "autoscaling_config_changed" | "autoscaling_ended" | "autoscaling_started" | "branch_deleted" | "build_ended" | "build_started" | "commit_ignored" | "cron_job_run_ended" | "cron_job_run_started" | "deploy_ended" | "deploy_started" | "disk_created" | "disk_updated" | "disk_deleted" | "disk_snapshot_restored" | "image_pull_failed" | "instance_count_changed" | "job_run_ended" | "maintenance_mode_enabled" | "maintenance_mode_uri_updated" | "maintenance_ended" | "maintenance_started" | "pipeline_minutes_exhausted" | "plan_changed" | "pre_deploy_ended" | "pre_deploy_started" | "server_available" | "server_failed" | "server_hardware_failure" | "server_restarted" | "service_resumed" | "service_suspended" | "zero_downtime_redeploy_ended" | "zero_downtime_redeploy_started" | "edge_cache_enabled" | "edge_cache_disabled" | "edge_cache_purged" | "auto_deploy_disabled" | "auto_deploy_enabled" | "workflow_version_ended" | "postgres_available" | "postgres_backup_completed" | "postgres_backup_failed" | "postgres_backup_started" | "postgres_cluster_leader_changed" | "postgres_connection_pool_changed" | "postgres_connection_pool_enabled_changed" | "postgres_created" | "postgres_disk_size_changed" | "postgres_disk_autoscaling_enabled_changed" | "postgres_ha_status_changed" | "postgres_restarted" | "postgres_unavailable" | "postgres_upgrade_failed" | "postgres_upgrade_started" | "postgres_upgrade_succeeded" | "postgres_restore_failed" | "postgres_restore_succeeded" | "postgres_read_replicas_changed" | "postgres_pitr_checkpoint_started" | "postgres_pitr_checkpoint_failed" | "postgres_pitr_checkpoint_completed" | "postgres_read_replica_stale" | "postgres_wal_archive_failed" | "key_value_available" | "key_value_config_restart" | "key_value_unhealthy"; sentAt: string; statusCode?: number; responseBody?: string; error?: string };
  cursor: Cursor;
};

export type ServiceInstance = {
  id: string;
  createdAt: string;
  /** The instance's state. One of `PENDING`, `RUNNING`, `SUCCEEDED`, `FAILED` or `UNKNOWN`. */
  status?: string;
  /** Whether the instance is passing its readiness checks. */
  ready?: boolean;
};

export type OutboundIps = {
  /** `dedicated` if a dedicated IP set applies to the resource, `shared` if its traffic originates from the shared Render IPs for its region.  */
  type: "shared" | "dedicated";
  /** The dedicated IP set the traffic originates from. Only present when `type` is `dedicated`. */
  dedicatedIpId?: string;
  /** The IP addresses the resource's outbound traffic originates from. */
  ips: (string)[];
};
