import type { AddUpdateEnvVarInput, AuditLogWithCursor, AutoDeploy, BackgroundWorkerDetailsPatch, BackgroundWorkerDetailsPost, BuildFilter, CidrBlockAndDescription, CronJobDetailsPatch, CronJobDetailsPost, CustomDomain, CustomDomainWithCursor, Deploy, DeployList, DeployMode, DeployStatus, DiskSnapshot, DiskWithCursor, EnvGroup, EnvGroupWithCursor, EnvVar, EnvVarWithCursor, Environment, EnvironmentWithCursor, Header, HeaderInput, HeaderWithCursor, Image, InstanceId, JobWithCursor, KeyValueConnectionInfo, KeyValueDetail, KeyValuePlan, KeyValueWithCursor, MaxmemoryPolicy, NetworkIsolationEnabled, OutboundIps, Owner, OwnerWithCursor, PersistenceMode, Plan, PostgresConnectionInfo, PostgresDetail, PostgresVersion, PostgresWithCursor, PrivateServiceDetailsPatch, PrivateServiceDetailsPost, Project, ProjectPostEnvironmentInput, ProjectWithCursor, ProtectedStatus, ReadReplicasInput, Region, Route, RoutePut, RouteType, RouteWithCursor, SecretFile, SecretFileWithCursor, Service, ServiceAndDeploy, ServiceEventWithCursor, ServiceInstance, ServiceList, ServiceRuntime, ServiceType, StaticSiteDetailsPatch, StaticSiteDetailsPost, TeamMember, TeamMemberRole, TeamMembers, User, WebServiceDetailsPatch, WebServiceDetailsPost, WebhookEventWithCursor, WebhookWithCursor } from "./schemas.js";

export type RenderClient = {
  /**
   * Update the role of an existing workspace member. 
   */
  updateWorkspaceMember: (input: {
    role: TeamMemberRole;
    /** The ID of the workspace to return resources for */
    ownerId: string;
    /** The ID of the user (Render object ID with a `usr-` prefix). */
    userId: string;
  }) => Promise<TeamMember>;

  /**
   * Remove a user from the specified workspace. 
   */
  removeWorkspaceMember: (input: {
    /** The ID of the workspace to return resources for */
    ownerId: string;
    /** The ID of the user (Render object ID with a `usr-` prefix). */
    userId: string;
  }) => Promise<undefined>;

  /**
   * List persistent disks matching the provided filters. If no filters are provided, returns all disks you have permissions to view. 
   */
  listDisks: (input: {
    /** The ID of the workspaces to return resources for */
    ownerId?: (string)[];
    /** Filter by disk IDs */
    diskId?: (string)[];
    /** Filter by name */
    name?: (string)[];
    /** Filter for resources created before a certain time (specified as an ISO 8601 timestamp) */
    createdBefore?: string;
    /** Filter for resources created after a certain time (specified as an ISO 8601 timestamp) */
    createdAfter?: string;
    /** Filter for resources updated before a certain time (specified as an ISO 8601 timestamp) */
    updatedBefore?: string;
    /** Filter for resources updated after a certain time (specified as an ISO 8601 timestamp) */
    updatedAfter?: string;
    /** Filter for resources by service ID */
    serviceId?: (string)[];
    /** The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    cursor?: string;
    /** The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    limit?: number;
  }) => Promise<(DiskWithCursor)[]>;

  /**
   * Attach a persistent disk to a web service, private service, or background worker.  The service must be redeployed for the disk to be attached. 
   */
  addDisk: (input: {
    name: string;
    sizeGB: number;
    mountPath: string;
    serviceId: string;
  }) => Promise<{ id: string; name: string; sizeGB: number; mountPath: string; serviceId?: string; createdAt: string; updatedAt: string }>;

  /**
   * Retrieve the persistent disk with the provided ID. 
   */
  retrieveDisk: (input: {
    /** The ID of the disk */
    diskId: string;
  }) => Promise<{ id: string; name: string; sizeGB: number; mountPath: string; serviceId?: string; createdAt: string; updatedAt: string }>;

  /**
   * Update the persistent disk with the provided ID.  The disk's associated service must be deployed and active for updates to take effect.  When resizing a disk, the new size must be greater than the current size. 
   */
  updateDisk: (input: {
    name?: string;
    sizeGB?: number;
    mountPath?: string;
    /** The ID of the disk */
    diskId: string;
  }) => Promise<{ id: string; name: string; sizeGB: number; mountPath: string; serviceId?: string; createdAt: string; updatedAt: string }>;

  /**
   * Delete a persistent disk attached to a service.  **All data on the disk will be lost.** The disk's associated service will immediately lose access to it. 
   */
  deleteDisk: (input: {
    /** The ID of the disk */
    diskId: string;
  }) => Promise<undefined>;

  /**
   * List snapshots for the persistent disk with the provided ID. Each snapshot is a point-in-time copy of the disk's data. 
   */
  listSnapshots: (input: {
    /** The ID of the disk */
    diskId: string;
  }) => Promise<(DiskSnapshot)[]>;

  /**
   * Restore a persistent disk to an available snapshot.  **This operation is irreversible.** It will overwrite the current disk data. It might also trigger a service deploy.  Snapshot keys returned from the [List snapshots](https://api-docs.render.com/reference/list-snapshots) endpoint expire after 24 hours. If a snapshot key has expired, query the endpoint again for a new key. 
   */
  restoreSnapshot: (input: {
    snapshotKey: string;
    instanceId?: InstanceId;
    /** The ID of the disk */
    diskId: string;
  }) => Promise<{ id: string; name: string; sizeGB: number; mountPath: string; serviceId?: string; createdAt: string; updatedAt: string }>;

  /**
   * Retrieve the user associated with the provided API key. 
   */
  getUser: () => Promise<User>;

  /**
   * List the workspaces that your API key has access to, optionally filtered by name or owner email address. 
   */
  listOwners: (input: {
    /** Only return workspaces with one of the provided names. Only exact matches are returned. */
    name?: (string)[];
    /** Only return workspaces owned by one of the provided email addresses. */
    email?: (string)[];
    /** The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    cursor?: string;
    /** The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    limit?: number;
  }) => Promise<(OwnerWithCursor)[]>;

  /**
   * Retrieve the workspace with the provided ID.  Workspace IDs start with `tea-`. If you provide a user ID (starts with `own-`), this endpoint returns the user's default workspace. 
   */
  retrieveOwner: (input: {
    /** The ID of the user or team */
    ownerId: string;
  }) => Promise<Owner>;

  /**
   * Retrieves the list of users belonging to the workspace with the provided ID. 
   */
  retrieveOwnerMembers: (input: {
    /** The ID of the team */
    ownerId: string;
  }) => Promise<TeamMembers>;

  /**
   * Retrieve audit logs for a specific workspace with optional filtering and pagination. 
   */
  listOwnerAuditLogs: (input: {
    /** The ID of the workspace to return resources for */
    ownerId: string;
    /** Start time for filtering audit logs (ISO 8601 format) */
    startTime?: string;
    /** End time for filtering audit logs (ISO 8601 format) */
    endTime?: string;
    /** The direction to query logs for. Backward will return most recent logs first. Forward will start with the oldest logs in the time range.  */
    direction?: "forward" | "backward";
    /** The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    cursor?: string;
    /** The maximum number of audit log items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    limit?: number;
  }) => Promise<(AuditLogWithCursor)[]>;

  /**
   * List services matching the provided filters. If no filters are provided, returns all services you have permissions to view. 
   */
  listServices: (input: {
    /** Filter by name */
    name?: (string)[];
    /** Filter for types of services */
    type?: (ServiceType)[];
    /** Filter for resources that belong to an environment */
    environmentId?: (string)[];
    /** Filter for environments (runtimes) of services (deprecated; use `runtime` instead) */
    env?: (ServiceRuntime)[];
    /** Filter by resource region */
    region?: (Region)[];
    /** Filter resources based on whether they're suspended or not suspended */
    suspended?: ("suspended" | "not_suspended")[];
    /** Filter for resources created before a certain time (specified as an ISO 8601 timestamp) */
    createdBefore?: string;
    /** Filter for resources created after a certain time (specified as an ISO 8601 timestamp) */
    createdAfter?: string;
    /** Filter for resources updated before a certain time (specified as an ISO 8601 timestamp) */
    updatedBefore?: string;
    /** Filter for resources updated after a certain time (specified as an ISO 8601 timestamp) */
    updatedAfter?: string;
    /** The ID of the workspaces to return resources for */
    ownerId?: (string)[];
    /** Include previews in the response */
    includePreviews?: boolean;
    /** The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    cursor?: string;
    /** The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    limit?: number;
  }) => Promise<ServiceList>;

  /**
   * Creates a new Render service in the specified workspace with the specified configuration.  400 with `code: build_source_region_mismatch` if `buildSourceId` names a git-backed Build Source in a different region than the service. 
   */
  createService: (input: {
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
  }) => Promise<ServiceAndDeploy>;

  /**
   * Retrieve the service with the provided ID. 
   */
  retrieveService: (input: {
    /** The ID of the service */
    serviceId: string;
  }) => Promise<Service>;

  /**
   * Update the service with the provided ID.  400 with `code: build_source_region_mismatch` if `buildSourceId` names a git-backed Build Source in a different region than the service. 
   */
  updateService: (input: {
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
    /** The ID of the service */
    serviceId: string;
  }) => Promise<Service>;

  /**
   * Delete the service with the provided ID. 
   */
  deleteService: (input: {
    /** The ID of the service */
    serviceId: string;
  }) => Promise<undefined>;

  /**
   * Trigger cache purge for the web service if caching is enabled. 
   */
  purgeCache: (input: {
    /** The ID of the service */
    serviceId: string;
  }) => Promise<undefined>;

  /**
   * List deploys matching the provided filters. If no filters are provided, all deploys for the service are returned. 
   */
  listDeploys: (input: {
    /** The ID of the service */
    serviceId: string;
    /** Filter for deploys with the specified statuses */
    status?: (DeployStatus)[];
    /** Filter for deploys created before a certain time (specified as an ISO 8601 timestamp) */
    createdBefore?: string;
    /** Filter for deploys created after a certain time (specified as an ISO 8601 timestamp) */
    createdAfter?: string;
    /** Filter for deploys updated before a certain time (specified as an ISO 8601 timestamp) */
    updatedBefore?: string;
    /** Filter for deploys updated after a certain time (specified as an ISO 8601 timestamp) */
    updatedAfter?: string;
    /** Filter for deploys finished before a certain time (specified as an ISO 8601 timestamp) */
    finishedBefore?: string;
    /** Filter for deploys finished after a certain time (specified as an ISO 8601 timestamp) */
    finishedAfter?: string;
    /** The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    cursor?: string;
    /** The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    limit?: number;
  }) => Promise<DeployList>;

  /**
   * Trigger a deploy for the service with the provided ID. 
   */
  createDeploy: (input: {
    /** The ID of the build to deploy. Cannot be combined with `commitId`, `imageUrl`, or `deployMode`.  */
    buildId?: string;
    /** If `clear`, Render clears the service's build cache before deploying. This can be useful if you're experiencing issues with your build. */
    clearCache?: "clear" | "do_not_clear";
    /** The SHA of a specific Git commit to deploy for a service. Defaults to the latest commit on the service's connected branch. Cannot be combined with `buildId`, `imageUrl`, or `deployMode: deploy_only`.  Note that deploying a specific commit with this endpoint does not disable autodeploys for the service.  You can toggle autodeploys for your service with the [Update service](https://api-docs.render.com/reference/update-service) endpoint or in the Render Dashboard.  Not supported for cron jobs.  */
    commitId?: string;
    /** The URL of the image to deploy for an image-backed service. Cannot be combined with `buildId`, `commitId`, or `deployMode: deploy_only`.  The host, repository, and image name all must match the currently configured image for the service.  */
    imageUrl?: string;
    /** Deployment mode controlling build and deploy behavior.  Defaults to `build_and_deploy` when not specified.  **Validation:** `deployMode` cannot be combined with `buildId`. `deploy_only` cannot be combined with `commitId`, `imageUrl`, or `clearCache`.  */
    deployMode?: DeployMode;
    /** The ID of the service */
    serviceId: string;
  }) => Promise<Deploy>;

  /**
   * Retrieve the details of a particular deploy for a particular service. 
   */
  retrieveDeploy: (input: {
    /** The ID of the service */
    serviceId: string;
    /** The ID of the deploy */
    deployId: string;
  }) => Promise<Deploy>;

  /**
   * Cancel an in-progress deploy for a service.  Not supported for cron jobs. 
   */
  cancelDeploy: (input: {
    /** The ID of the service */
    serviceId: string;
    /** The ID of the deploy */
    deployId: string;
  }) => Promise<Deploy>;

  /**
   * Trigger a rollback to a previous deploy of the specified service.  Triggering a rollback with this endpoint does not disable autodeploys for the service. This means an autodeploy might restore changes you had intentionally rolled back.  You can toggle autodeploys for your service with the [Update service](https://api-docs.render.com/reference/update-service) endpoint or in the Render Dashboard. 
   */
  rollbackDeploy: (input: {
    /** The ID of the deploy to roll back to */
    deployId: string;
    /** The ID of the service */
    serviceId: string;
  }) => Promise<Deploy>;

  /**
   * List all environment variables for the service with the provided ID. 
   */
  getEnvVarsForService: (input: {
    /** The ID of the service */
    serviceId: string;
    /** The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    cursor?: string;
    /** The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    limit?: number;
  }) => Promise<(EnvVarWithCursor)[]>;

  /**
   * Replace all environment variables for a service with the provided list of environment variables.
   */
  updateEnvVarsForService: (input: {
    body: ({ key: string; value: string } | { key: string; generateValue: boolean })[];
    /** The ID of the service */
    serviceId: string;
  }) => Promise<(EnvVarWithCursor)[]>;

  /**
   * Retrieve a particular environment variable for a particular service.  This only applies to environment variables set directly on the service, not to environment variables in a linked environment group. 
   */
  retrieveEnvVar: (input: {
    /** The ID of the service */
    serviceId: string;
    /** The name of the environment variable */
    envVarKey: string;
  }) => Promise<EnvVar>;

  /**
   * Add or update a particular environment variable for a particular service.  This only applies to environment variables set directly on the service, not to environment variables in a linked environment group. 
   */
  updateEnvVar: (input: {
    body: AddUpdateEnvVarInput;
    /** The ID of the service */
    serviceId: string;
    /** The name of the environment variable */
    envVarKey: string;
  }) => Promise<EnvVar>;

  /**
   * Delete a particular environment variable from a particular service.  This only applies to environment variables set directly on the service, not to environment variables in a linked environment group. 
   */
  deleteEnvVar: (input: {
    /** The ID of the service */
    serviceId: string;
    /** The name of the environment variable */
    envVarKey: string;
  }) => Promise<undefined>;

  /**
   * List all secret files for the service with the provided ID. 
   */
  listSecretFilesForService: (input: {
    /** The ID of the service */
    serviceId: string;
    /** The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    cursor?: string;
    /** The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    limit?: number;
  }) => Promise<(SecretFileWithCursor)[]>;

  /**
   * Replace all secret files for a service with the provided list of secret files.  **Any of the service's existing secret files not included in this request will be deleted.**  This only applies to secret files set directly on the service, not to secret files in a linked environment group. 
   */
  updateSecretFilesForService: (input: {
    body: ({ name: string; content: string })[];
    /** The ID of the service */
    serviceId: string;
  }) => Promise<(SecretFileWithCursor)[]>;

  /**
   * Retrieve a particular secret file for a particular service.  This only applies to secret files set directly on the service, not to secret files in a linked environment group. 
   */
  retrieveSecretFile: (input: {
    /** The ID of the service */
    serviceId: string;
    /** The file name of the secret file */
    envVarKey: string;
  }) => Promise<SecretFile>;

  /**
   * Add or update a particular secret file for a particular service.  This only applies to secret files set directly on the service, not to secret files in a linked environment group. 
   */
  addOrUpdateSecretFile: (input: {
    content?: string;
    /** The ID of the service */
    serviceId: string;
    /** The file name of the secret file */
    envVarKey: string;
  }) => Promise<SecretFile>;

  /**
   * Delete a particular secret file from a particular service.  This only applies to secret files set directly on the service, not to secret files in a linked environment group. 
   */
  deleteSecretFile: (input: {
    /** The ID of the service */
    serviceId: string;
    /** The file name of the secret file */
    envVarKey: string;
  }) => Promise<undefined>;

  /**
   * List recent events that occurred for the service with the provided ID.
   */
  listEvents: (input: {
    /** The ID of the service */
    serviceId: string;
    /** The type of event to filter to */
    type?: "artifact_fetch_failed" | "artifact_source_changed" | "autoscaling_config_changed" | "autoscaling_ended" | "autoscaling_started" | "branch_deleted" | "build_ended" | "build_started" | "commit_ignored" | "cron_job_run_ended" | "cron_job_run_started" | "deploy_ended" | "deploy_started" | "disk_created" | "disk_updated" | "disk_deleted" | "disk_snapshot_restored" | "edge_cache_disabled" | "edge_cache_enabled" | "edge_cache_purged" | "service_disk_usage_high" | "service_disk_usage_recovered" | "image_pull_failed" | "initial_deploy_hook_ended" | "initial_deploy_hook_started" | "instance_count_changed" | "job_run_ended" | "maintenance_mode_enabled" | "maintenance_mode_uri_updated" | "maintenance_ended" | "maintenance_started" | "pipeline_minutes_exhausted" | "plan_changed" | "pre_deploy_ended" | "pre_deploy_started" | "server_available" | "server_failed" | "server_hardware_failure" | "server_restarted" | "service_resumed" | "service_suspended" | "suspender_added" | "suspender_removed" | "zero_downtime_redeploy_ended" | "zero_downtime_redeploy_started" | "auto_deploy_disabled" | "auto_deploy_enabled";
    /** Epoch/Unix timestamp of start of time range to return. Defaults to `now() - 1 hour`. */
    startTime?: string;
    /** Epoch/Unix timestamp of end of time range to return. Defaults to `now()`. */
    endTime?: string;
    /** The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    cursor?: string;
    /** The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    limit?: number;
  }) => Promise<(ServiceEventWithCursor)[]>;

  /**
   * List a particular service's response header rules that match the provided filters. If no filters are provided, all rules for the service are returned. 
   */
  listHeaders: (input: {
    /** The ID of the service */
    serviceId: string;
    /** Filter for specific paths that headers apply to */
    path?: (string)[];
    /** Filter for header names */
    name?: (string)[];
    /** Filter for header values */
    value?: (string)[];
    /** The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    cursor?: string;
    /** The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    limit?: number;
  }) => Promise<(HeaderWithCursor)[]>;

  /**
   * Add a response header rule to the service with the provided ID. 
   */
  addHeaders: (input: {
    /** The request path to add the header to. Wildcards will cause headers to be applied to all matching paths. */
    path: string;
    /** Header name */
    name: string;
    /** Header value */
    value: string;
    /** The ID of the service */
    serviceId: string;
  }) => Promise<Header>;

  /**
   * Replace all header rules for a particular service with the provided list.  **This deletes all existing header rules for the service that aren't included in the request.** 
   */
  updateHeaders: (input: {
    body: (HeaderInput)[];
    /** The ID of the service */
    serviceId: string;
  }) => Promise<(Header)[]>;

  /**
   * Delete a particular response header rule for a particular service. 
   */
  deleteHeader: (input: {
    /** The ID of the service */
    serviceId: string;
    /** The id of the header */
    headerId: string;
  }) => Promise<undefined>;

  /**
   * List a particular service's redirect/rewrite rules that match the provided filters. If no filters are provided, all rules for the service are returned. 
   */
  listRoutes: (input: {
    /** The ID of the service */
    serviceId: string;
    /** Filter for the type of route rule */
    type?: ("redirect" | "rewrite")[];
    /** Filter for the source path of the route */
    source?: (string)[];
    /** Filter for the destination path of the route */
    destination?: (string)[];
    /** The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    cursor?: string;
    /** The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    limit?: number;
  }) => Promise<(RouteWithCursor)[]>;

  /**
   * Add redirect/rewrite rules to the service with the provided ID. 
   */
  addRoute: (input: {
    type: RouteType;
    source: string;
    destination: string;
    /** Redirect and Rewrite Rules are applied in priority order starting at 0. Defaults to last in the priority list. */
    priority?: number;
    /** The ID of the service */
    serviceId: string;
  }) => Promise<Route>;

  /**
   * Replace all redirect/rewrite rules for a particular service with the provided list.  **This deletes all existing redirect/rewrite rules for the service that aren't included in the request.**  Rule priority is assigned according to list order (the first rule in the list has the highest priority). 
   */
  putRoutes: (input: {
    body: (RoutePut)[];
    /** The ID of the service */
    serviceId: string;
  }) => Promise<(Route)[]>;

  /**
   * Update the priority for a particular redirect/rewrite rule.  To apply redirect/rewrite rules to an incoming request, Render starts from the rule with priority `0` and applies the first encountered rule that matches the request's path (if any).  Render increments the priority of other rules by `1` as necessary to make space for the updated rule. 
   */
  patchRoute: (input: {
    /** Redirect and Rewrite Rules are applied in priority order starting at 0. Moves this route to the specified priority and adjusts other route priorities accordingly. */
    priority: number;
    /** The ID of the service */
    serviceId: string;
    /** The id of the route */
    routeId: string;
  }) => Promise<Route>;

  /**
   * Delete a particular redirect/rewrite rule for a particular service. 
   */
  deleteRoute: (input: {
    /** The ID of the service */
    serviceId: string;
    /** The id of the route */
    routeId: string;
  }) => Promise<undefined>;

  /**
   * List a particular service's custom domains that match the provided filters. If no filters are provided, all custom domains for the service are returned. 
   */
  listCustomDomains: (input: {
    /** The ID of the service */
    serviceId: string;
    /** The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    cursor?: string;
    /** The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    limit?: number;
    /** Filter for the names of custom domain */
    name?: (string)[];
    /** Filter for domain type */
    domainType?: "apex" | "subdomain";
    /** Filter for domain verification status (`verified` or `unverified`) */
    verificationStatus?: "verified" | "unverified";
    /** Filter for custom domains created before a certain time (specified as an ISO 8601 timestamp) */
    createdBefore?: string;
    /** Filter for custom domains created after a certain time (specified as an ISO 8601 timestamp) */
    createdAfter?: string;
  }) => Promise<(CustomDomainWithCursor)[]>;

  /**
   * Add a custom domain to the service with the provided ID. 
   */
  createCustomDomain: (input: {
    name: string;
    /** The ID of the service */
    serviceId: string;
  }) => Promise<(CustomDomain)[]>;

  /**
   * Retrieve a particular custom domain for a particular service. 
   */
  retrieveCustomDomain: (input: {
    /** The ID of the service */
    serviceId: string;
    /** The ID or name of the custom domain */
    customDomainNameOrID: string;
  }) => Promise<CustomDomain>;

  /**
   * Delete a custom domain for a service given the service id and custom domain id or name. 
   */
  deleteCustomDomain: (input: {
    /** The ID of the service */
    serviceId: string;
    /** The ID or name of the custom domain */
    customDomainNameOrID: string;
  }) => Promise<undefined>;

  /**
   * Verify the DNS configuration for a custom domain. 
   */
  refreshCustomDomain: (input: {
    /** The ID of the service */
    serviceId: string;
    /** The ID or name of the custom domain */
    customDomainNameOrID: string;
  }) => Promise<undefined>;

  /**
   * Suspend the service with the provided ID. 
   */
  suspendService: (input: {
    /** The ID of the service */
    serviceId: string;
  }) => Promise<undefined>;

  /**
   * Resume the service with the provided ID (if it's currently suspended). 
   */
  resumeService: (input: {
    /** The ID of the service */
    serviceId: string;
  }) => Promise<undefined>;

  /**
   * Restart the service with the provided ID.  Not supported for cron jobs. 
   */
  restartService: (input: {
    /** The ID of the service */
    serviceId: string;
  }) => Promise<undefined>;

  /**
   * [Scale](https://render.com/docs/scaling#manual-scaling) the service with the provided ID to a fixed number of instances.  Render ignores this value as long as autoscaling is enabled for the service. 
   */
  scaleService: (input: {
    numInstances: number;
    /** The ID of the service */
    serviceId: string;
  }) => Promise<undefined>;

  /**
   * Update the [autoscaling](https://render.com/docs/scaling#autoscaling) config for the service with the provided ID. 
   */
  autoscaleService: (input: {
    enabled: boolean;
    /** The minimum number of instances for the service */
    min: number;
    /** The maximum number of instances for the service */
    max: number;
    criteria: { cpu: { enabled: boolean; percentage: number }; memory: { enabled: boolean; percentage: number } };
    /** The ID of the service */
    serviceId: string;
  }) => Promise<{ enabled: boolean; min: number; max: number; criteria: { cpu: { enabled: boolean; percentage: number }; memory: { enabled: boolean; percentage: number } } }>;

  /**
   * Delete the autoscaling config for a service given the service id. 
   */
  deleteAutoscalingConfig: (input: {
    /** The ID of the service */
    serviceId: string;
  }) => Promise<undefined>;

  /**
   * Create a preview instance for an image-backed service. The preview uses the settings of the base service (referenced by `serviceId`), except settings overridden via provided parameters.  View all active previews from your service's Previews tab in the Render Dashboard.  Note that you can't create previews for Git-backed services using the Render API. 
   */
  previewService: (input: {
    /** Must be either a full URL or the relative path to an image. If a relative path, Render uses the base service's image URL as its root. For example, if the base service's image URL is `docker.io/library/nginx:latest`, then valid values are: `docker.io/library/nginx:<any tag or SHA>`, `library/nginx:<any tag or SHA>`, or `nginx:<any tag or SHA>`. Note that the path must match (only the tag or SHA can vary). */
    imagePath: string;
    /** A name for the service preview instance. If not specified, Render generates the name using the base service's name and the specified tag or SHA. */
    name?: string;
    plan?: Plan;
    /** The ID of the service */
    serviceId: string;
  }) => Promise<ServiceAndDeploy>;

  /**
   * List jobs for the provided service that match the provided filters. If no filters are provided, all jobs for the service are returned. 
   */
  listJob: (input: {
    /** The ID of the service */
    serviceId: string;
    /** The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    cursor?: string;
    /** The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    limit?: number;
    /** Filter for the status of the job (`pending`, `running`, `succeeded`, `failed`, or `canceled`) */
    status?: ("pending" | "running" | "succeeded" | "failed" | "canceled")[];
    /** Filter for jobs created before a certain time (specified as an ISO 8601 timestamp) */
    createdBefore?: string;
    /** Filter for jobs created after a certain time (specified as an ISO 8601 timestamp) */
    createdAfter?: string;
    /** Filter for jobs started before a certain time (specified as an ISO 8601 timestamp) */
    startedBefore?: string;
    /** Filter for jobs started after a certain time (specified as an ISO 8601 timestamp) */
    startedAfter?: string;
    /** Filter for jobs finished before a certain time (specified as an ISO 8601 timestamp) */
    finishedBefore?: string;
    /** Filter for jobs finished after a certain time (specified as an ISO 8601 timestamp) */
    finishedAfter?: string;
  }) => Promise<(JobWithCursor)[]>;

  /**
   * Create a one-off job using the provided service. For details, see [One-Off Jobs](https://render.com/docs/one-off-jobs). 
   */
  postJob: (input: {
    startCommand: string;
    planId?: string;
    /** The ID of the service */
    serviceId: string;
  }) => Promise<{ id: string; serviceId: string; startCommand: string; planId: string; status?: "pending" | "running" | "succeeded" | "failed" | "canceled"; createdAt: string; startedAt?: string; finishedAt?: string }>;

  /**
   * Retrieve the details of a particular one-off job for a particular service. 
   */
  retrieveJob: (input: {
    /** The ID of the service */
    serviceId: string;
    /** The ID of the job */
    jobId: string;
  }) => Promise<{ id: string; serviceId: string; startCommand: string; planId: string; status?: "pending" | "running" | "succeeded" | "failed" | "canceled"; createdAt: string; startedAt?: string; finishedAt?: string }>;

  /**
   * Cancel a particular one-off job for a particular service. 
   */
  cancelJob: (input: {
    /** The ID of the service */
    serviceId: string;
    /** The ID of the job */
    jobId: string;
  }) => Promise<{ id: string; serviceId: string; startCommand: string; planId: string; status?: "pending" | "running" | "succeeded" | "failed" | "canceled"; createdAt: string; startedAt?: string; finishedAt?: string }>;

  /**
   * List instances for the provided service.
   */
  listInstances: (input: {
    /** The ID of the service */
    serviceId: string;
  }) => Promise<(ServiceInstance)[]>;

  /**
   * Retrieve the IP addresses the service's outbound traffic originates from.  A service uses either a dedicated IP set that applies to it, or the shared Render IPs for its region. 
   */
  retrieveServiceOutboundIps: (input: {
    /** The ID of the service */
    serviceId: string;
  }) => Promise<OutboundIps>;

  /**
   * Retrieve the details of a particular event 
   */
  retrieveEvent: (input: {
    /** The ID of the event */
    eventId: string;
  }) => Promise<{ id: string; timestamp: string; serviceId: string; type: "artifact_fetch_failed" | "artifact_source_changed" | "autoscaling_config_changed" | "autoscaling_ended" | "autoscaling_started" | "branch_deleted" | "build_ended" | "build_started" | "commit_ignored" | "cron_job_run_ended" | "cron_job_run_started" | "deploy_ended" | "deploy_started" | "disk_created" | "disk_updated" | "disk_deleted" | "disk_snapshot_restored" | "image_pull_failed" | "instance_count_changed" | "job_run_ended" | "maintenance_mode_enabled" | "maintenance_mode_uri_updated" | "maintenance_ended" | "maintenance_started" | "pipeline_minutes_exhausted" | "plan_changed" | "pre_deploy_ended" | "pre_deploy_started" | "server_available" | "server_failed" | "server_hardware_failure" | "server_restarted" | "service_resumed" | "service_suspended" | "zero_downtime_redeploy_ended" | "zero_downtime_redeploy_started" | "edge_cache_enabled" | "edge_cache_disabled" | "edge_cache_purged" | "auto_deploy_disabled" | "auto_deploy_enabled" | "workflow_version_ended" | "postgres_available" | "postgres_backup_completed" | "postgres_backup_failed" | "postgres_backup_started" | "postgres_cluster_leader_changed" | "postgres_connection_pool_changed" | "postgres_connection_pool_enabled_changed" | "postgres_created" | "postgres_disk_size_changed" | "postgres_disk_autoscaling_enabled_changed" | "postgres_ha_status_changed" | "postgres_restarted" | "postgres_unavailable" | "postgres_upgrade_failed" | "postgres_upgrade_started" | "postgres_upgrade_succeeded" | "postgres_restore_failed" | "postgres_restore_succeeded" | "postgres_read_replicas_changed" | "postgres_pitr_checkpoint_started" | "postgres_pitr_checkpoint_failed" | "postgres_pitr_checkpoint_completed" | "postgres_read_replica_stale" | "postgres_wal_archive_failed" | "key_value_available" | "key_value_config_restart" | "key_value_unhealthy"; details: { buildId: string; message: string } | { fromBuildSourceId?: string; toBuildSourceId?: string } | { fromConfig?: { enabled: boolean; min: number; max: number; criteria: { cpu: { enabled: boolean; percentage: number }; memory: { enabled: boolean; percentage: number } } }; toConfig: { enabled: boolean; min: number; max: number; criteria: { cpu: { enabled: boolean; percentage: number }; memory: { enabled: boolean; percentage: number } } } } | { fromInstances: number; toInstances: number } | { fromInstances: number; toInstances: number; currentCPU?: number; targetCPU?: number; currentMemory?: number; targetMemory?: number } | { deletedBranch: string; newBranch: string } | { buildId: string; buildStatus: "succeeded" | "failed" | "canceled"; reason: { buildFailed?: { id: string }; newBuild?: { id: string }; newDeploy?: { id: string }; failure?: { evicted: boolean; evictionReason?: string; nonZeroExit?: number; earlyExit?: boolean; oomKilled?: { memoryLimit: string }; timedOutSeconds?: number; unhealthy?: string; timedOutReason?: string } }; status: number } | { buildId: string; trigger: { firstBuild: boolean; envUpdated: boolean; manual: boolean; user?: { id: string; email: string }; updatedProperty?: string; newCommit?: string; deployedByRender: boolean; clearCache: boolean; rollback: boolean; rollbackTargetDeployId?: string } } | { id: string; url: string } | { cronJobRunId: string; status: "canceled" | "pending" | "successful" | "unsuccessful"; reason?: { evicted: boolean; evictionReason?: string; nonZeroExit?: number; earlyExit?: boolean; oomKilled?: { memoryLimit: string }; timedOutSeconds?: number; unhealthy?: string; timedOutReason?: string }; user?: { id: string; email: string } } | { cronJobRunId: string } | { deployId: string; reason: { buildFailed?: { id: string }; newBuild?: { id: string }; newDeploy?: { id: string }; failure?: { evicted: boolean; evictionReason?: string; nonZeroExit?: number; earlyExit?: boolean; oomKilled?: { memoryLimit: string }; timedOutSeconds?: number; unhealthy?: string; timedOutReason?: string } }; deployStatus: "succeeded" | "failed" | "canceled"; status: number; buildId?: string } | { deployId: string; trigger: { firstBuild: boolean; envUpdated: boolean; manual: boolean; user?: { id: string; email: string }; updatedProperty?: string; newCommit?: string; deployedByRender: boolean; clearCache: boolean; rollback: boolean; rollbackTargetDeployId?: string }; buildId?: string } | { diskId: string; sizeGB: number } | { diskId: string; fromSizeGB: number; toSizeGB: number } | { diskId: string } | { diskId: string; instanceId?: string; snapshotCreatedAt?: string; triggeredByUser: string | null } | { diskId: string; diskName: string; mountPath: string; usagePercent: number; thresholdPercent: number } | { diskId: string; diskName: string; mountPath: string; usagePercent: number; thresholdPercent: number } | { message: string; imageURL: string } | { deployId: string } | { deployId: string } | { fromInstances: number; toInstances: number } | { jobId: string; status: "pending" | "running" | "succeeded" | "failed" | "canceled"; reason?: { evicted: boolean; evictionReason?: string; nonZeroExit?: number; earlyExit?: boolean; oomKilled?: { memoryLimit: string }; timedOutSeconds?: number; unhealthy?: string; timedOutReason?: string } } | { enabled: boolean } | { fromURI: string; toURI: string } | { [key: string]: unknown } | { trigger: { user?: { id: string; email: string }; manual: boolean; startedByRender: boolean } } | { buildId: string; trigger: { firstBuild: boolean; envUpdated: boolean; manual: boolean; user?: { id: string; email: string }; updatedProperty?: string; newCommit?: string; deployedByRender: boolean; clearCache: boolean; rollback: boolean; rollbackTargetDeployId?: string } } | { from: string; to: string } | { deployCommandExecutionId: string; deployId: string; preDeployStatus: "succeeded" | "failed" | "canceled"; reason: { buildFailed?: { id: string }; newBuild?: { id: string }; newDeploy?: { id: string }; failure?: { evicted: boolean; evictionReason?: string; nonZeroExit?: number; earlyExit?: boolean; oomKilled?: { memoryLimit: string }; timedOutSeconds?: number; unhealthy?: string; timedOutReason?: string } }; status: number } | { deployCommandExecutionId: string; deployId: string } | { [key: string]: unknown } | { instanceID?: string; reason?: { evicted: boolean; evictionReason?: string; nonZeroExit?: number; earlyExit?: boolean; oomKilled?: { memoryLimit: string }; timedOutSeconds?: number; unhealthy?: string; timedOutReason?: string } } | { [key: string]: unknown } | { triggeredByUser: string | null } | { [key: string]: unknown } | { [key: string]: unknown } | { actor: string; suspendedByUser?: { id: string; email: string } } | { actor: string; resumedByUser?: { id: string; email: string } } | { [key: string]: unknown } | { trigger: string } | { trigger: { manual: boolean; user?: { id: string; email: string }; system: boolean } } | { trigger: { manual: boolean; user?: { id: string; email: string }; system: boolean } } | { trigger: { manual: boolean; user?: { id: string; email: string }; system: boolean } } | { reason: string; fromTrigger?: "commit" | "off" | "checksPass" } | { newTrigger?: "commit" | "off" | "checksPass" } | { [key: string]: unknown } | { [key: string]: unknown } | { [key: string]: unknown } | { [key: string]: unknown } | { leaderId?: string } | { user?: { id: string; email: string }; from: string; to: string } | { user?: { id: string; email: string }; enabled: boolean } | { user?: { id: string; email: string } } | { user?: { id: string; email: string }; fromDiskSize: number; toDiskSize: number } | { fromStatus: string; toStatus: string } | { fromReplicas: number; toReplicas: number } | { user?: { id: string; email: string } } | { [key: string]: unknown } | { fromVersion: string; toVersion: string } | { user?: { id: string; email: string }; fromVersion: string; toVersion: string } | { fromVersion: string; toVersion: string } | { [key: string]: unknown } | { [key: string]: unknown } | { [key: string]: unknown } | { [key: string]: unknown } | { [key: string]: unknown } | { reason: string; message: string } | { [key: string]: unknown } | { workflowVersionId: string; status: string } }>;

  /**
   * List logs matching the provided filters. Logs are paginated by start and end timestamps. There are more logs to fetch if `hasMore` is true in the response. Provide the `nextStartTime` and `nextEndTime` timestamps as the `startTime` and `endTime` query parameters to fetch the next page of logs.  You can query for logs across multiple resources, but all resources must be in the same region and belong to the same owner. 
   */
  listLogs: (input: {
    /** The ID of the workspace to return logs for */
    ownerId: string;
    /** Epoch/Unix timestamp of start of time range to return. Defaults to `now() - 1 hour`. */
    startTime?: string;
    /** Epoch/Unix timestamp of end of time range to return. Defaults to `now()`. */
    endTime?: string;
    /** The direction to query logs for. Backward will return most recent logs first. Forward will start with the oldest logs in the time range.  */
    direction?: "forward" | "backward";
    /** Filter logs by their resource. A resource is the id of a server, cronjob, job, postgres, redis, workflow, or sandbox group. Required unless `project` is provided. */
    resource?: (string)[];
    /** The ID of a project to return logs for. The query covers the project's services, cron jobs, Postgres databases, and Key Value instances. Combine with `resource` to narrow the query to specific resources in the project. */
    project?: string;
    /** The ID of an environment in the project to return logs for. Requires `project`. */
    environment?: string;
    /** The region to return logs for, such as `oregon`. Requires `project`. Required when the project's or environment's resources are in more than one region. */
    region?: string;
    /** Filter logs by the instance they were emitted from. An instance is the id of a specific running server. */
    instance?: (string)[];
    /** Filter request logs by their host. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported. */
    host?: (string)[];
    /** Filter request logs by their status code. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported. */
    statusCode?: (string)[];
    /** Filter request logs by their requests method. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported. */
    method?: (string)[];
    /** Filter logs by their task(s) */
    task?: (string)[];
    /** Filter logs by their task run id(s) */
    taskRun?: (string)[];
    /** Filter logs by sandbox ID. */
    sandbox?: (string)[];
    /** Filter logs by build ID, such as a service build or a sandbox image build. */
    build?: (string)[];
    /** Filter logs by their severity level. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported. */
    level?: (string)[];
    /** Filter logs by their type. Types include `app` for application logs, `request` for request logs, and `build` for build logs. You can find the full set of types available for a query by using the `GET /logs/values` endpoint. */
    type?: (string)[];
    /** Filter by the text of the logs. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported. */
    text?: (string)[];
    /** Filter request logs by their path. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported. */
    path?: (string)[];
    /** The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    limit?: number;
  }) => Promise<{ hasMore: boolean; nextStartTime: string; nextEndTime: string; logs: ({ id: string; message: string; timestamp: string; labels: ({ name: "resource" | "instance" | "host" | "statusCode" | "method" | "level" | "workflowService" | "workflowVeresion" | "task" | "taskRun" | "sandbox" | "build" | "type" | "text" | "path" | "blocked"; value: string })[] })[] }>;

  /**
   * Open a websocket connection to subscribe to logs matching the provided filters. Logs are streamed in real-time as they are generated.  You can query for logs across multiple resources, but all resources must be in the same region and belong to the same owner. 
   */
  subscribeLogs: (input: {
    /** The ID of the workspace to return logs for */
    ownerId: string;
    /** Epoch/Unix timestamp of start of time range to return. Defaults to `now() - 1 hour`. */
    startTime?: string;
    /** Epoch/Unix timestamp of end of time range to return. Defaults to `now()`. */
    endTime?: string;
    /** The direction to query logs for. Backward will return most recent logs first. Forward will start with the oldest logs in the time range.  */
    direction?: "forward" | "backward";
    /** Filter logs by their resource. A resource is the id of a server, cronjob, job, postgres, redis, workflow, or sandbox group. Required unless `project` is provided. */
    resource?: (string)[];
    /** The ID of a project to return logs for. The query covers the project's services, cron jobs, Postgres databases, and Key Value instances. Combine with `resource` to narrow the query to specific resources in the project. */
    project?: string;
    /** The ID of an environment in the project to return logs for. Requires `project`. */
    environment?: string;
    /** The region to return logs for, such as `oregon`. Requires `project`. Required when the project's or environment's resources are in more than one region. */
    region?: string;
    /** Filter logs by the instance they were emitted from. An instance is the id of a specific running server. */
    instance?: (string)[];
    /** Filter request logs by their host. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported. */
    host?: (string)[];
    /** Filter request logs by their status code. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported. */
    statusCode?: (string)[];
    /** Filter request logs by their requests method. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported. */
    method?: (string)[];
    /** Filter logs by their task(s) */
    task?: (string)[];
    /** Filter logs by their task run id(s) */
    taskRun?: (string)[];
    /** Filter logs by sandbox ID. */
    sandbox?: (string)[];
    /** Filter logs by build ID, such as a service build or a sandbox image build. */
    build?: (string)[];
    /** Filter logs by their severity level. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported. */
    level?: (string)[];
    /** Filter logs by their type. Types include `app` for application logs, `request` for request logs, and `build` for build logs. You can find the full set of types available for a query by using the `GET /logs/values` endpoint. */
    type?: (string)[];
    /** Filter by the text of the logs. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported. */
    text?: (string)[];
    /** Filter request logs by their path. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported. */
    path?: (string)[];
    /** The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    limit?: number;
  }) => Promise<unknown>;

  /**
   * List all values for a given log label in the logs matching the provided filters.
   */
  listLogsValues: (input: {
    /** The ID of the workspace to return log label values for */
    ownerId: string;
    /** The label to query logs for */
    label: "instance" | "host" | "statusCode" | "method" | "level" | "type";
    /** Epoch/Unix timestamp of start of time range to return. Defaults to `now() - 1 hour`. */
    startTime?: string;
    /** Epoch/Unix timestamp of end of time range to return. Defaults to `now()`. */
    endTime?: string;
    /** The direction to query logs for. Backward will return most recent logs first. Forward will start with the oldest logs in the time range.  */
    direction?: "forward" | "backward";
    /** Filter logs by their resource. A resource is the id of a server, cronjob, job, postgres, redis, workflow, or sandbox group. Required unless `project` is provided. */
    resource?: (string)[];
    /** The ID of a project to return logs for. The query covers the project's services, cron jobs, Postgres databases, and Key Value instances. Combine with `resource` to narrow the query to specific resources in the project. */
    project?: string;
    /** The ID of an environment in the project to return logs for. Requires `project`. */
    environment?: string;
    /** The region to return logs for, such as `oregon`. Requires `project`. Required when the project's or environment's resources are in more than one region. */
    region?: string;
    /** Filter logs by the instance they were emitted from. An instance is the id of a specific running server. */
    instance?: (string)[];
    /** Filter request logs by their host. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported. */
    host?: (string)[];
    /** Filter request logs by their status code. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported. */
    statusCode?: (string)[];
    /** Filter request logs by their requests method. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported. */
    method?: (string)[];
    /** Filter logs by their task(s) */
    task?: (string)[];
    /** Filter logs by their task run id(s) */
    taskRun?: (string)[];
    /** Filter logs by sandbox ID. */
    sandbox?: (string)[];
    /** Filter logs by build ID, such as a service build or a sandbox image build. */
    build?: (string)[];
    /** Filter logs by their severity level. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported. */
    level?: (string)[];
    /** Filter logs by their type. Types include `app` for application logs, `request` for request logs, and `build` for build logs. You can find the full set of types available for a query by using the `GET /logs/values` endpoint. */
    type?: (string)[];
    /** Filter by the text of the logs. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported. */
    text?: (string)[];
    /** Filter request logs by their path. [Wildcards and regex](https://render.com/docs/logging#wildcards-and-regular-expressions) are supported. */
    path?: (string)[];
    /** The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    limit?: number;
  }) => Promise<(string)[]>;

  /**
   * Returns log stream information for the specified workspace.
   */
  getOwnerLogStream: (input: {
    /** The ID of the workspace to return log stream information for */
    ownerId: string;
  }) => Promise<{ ownerId?: string; endpoint?: string; preview?: "send" | "drop" }>;

  /**
   * Updates log stream information for the specified workspace. All logs for resources owned by this workspace will be sent to this log stream unless overridden by individual resources.
   */
  updateOwnerLogStream: (input: {
    /** The endpoint to stream logs to. */
    endpoint?: string;
    /** The optional token to authenticate the log stream. */
    token?: string;
    /** Whether to send logs or drop them. */
    preview: "send" | "drop";
    /** The ID of the workspace to update log stream information for */
    ownerId: string;
  }) => Promise<{ ownerId?: string; endpoint?: string; preview?: "send" | "drop" }>;

  /**
   * Removes the log stream for the specified workspace.
   */
  deleteOwnerLogStream: (input: {
    /** The ID of the workspace to delete the log stream for */
    ownerId: string;
  }) => Promise<undefined>;

  /**
   * Lists log stream overrides for the provided workspace that match the provided filters. These overrides take precedence over the workspace's default log stream.
   */
  listResourceLogStreams: (input: {
    /** The ID of the workspaces to return resources for */
    ownerId?: (string)[];
    /** Filter log streams by their id. */
    logStreamId?: (string)[];
    /** IDs of resources (server, cron job, postgres, or redis) to filter by */
    resourceId?: (string)[];
    /** Filter log streams by their setting. */
    setting?: ("send" | "drop")[];
    /** The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    cursor?: string;
    /** The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    limit?: number;
  }) => Promise<({ resourceId?: string; endpoint?: string; setting?: "send" | "drop" })[]>;

  /**
   * Returns log stream override information for the specified resource. A log stream override takes precedence over a workspace's default log stream.
   */
  getResourceLogStream: (input: {
    /** The ID of the resource (server, cron job, postgres, or redis) to return log stream override information for */
    resourceId: string;
  }) => Promise<{ resourceId?: string; endpoint?: string; setting?: "send" | "drop" }>;

  /**
   * Updates log stream override information for the specified resource. A log stream override takes precedence over a workspace's default log stream.
   */
  updateResourceLogStream: (input: {
    /** The endpoint to stream logs to. */
    endpoint?: string;
    /** The optional token to authenticate the log stream. */
    token?: string;
    /** Whether to send logs or drop them. */
    setting: "send" | "drop";
    /** The ID of the resource (server, cron job, postgres, or redis) to update log stream override information for */
    resourceId: string;
  }) => Promise<{ resourceId?: string; endpoint?: string; setting?: "send" | "drop" }>;

  /**
   * Removes the log stream override for the specified resource. After deletion, the resource will use the workspace's default log stream setting.
   */
  deleteResourceLogStream: (input: {
    /** The ID of the resource (server, cron job, postgres, or redis) whose log streams should be returned */
    resourceId: string;
  }) => Promise<undefined>;

  /**
   * List Key Value instances matching the provided filters. If no filters are provided, all Key Value instances are returned. 
   */
  listKeyValue: (input: {
    /** Filter by name */
    name?: (string)[];
    /** Filter by resource region */
    region?: (Region)[];
    /** Filter for resources created before a certain time (specified as an ISO 8601 timestamp) */
    createdBefore?: string;
    /** Filter for resources created after a certain time (specified as an ISO 8601 timestamp) */
    createdAfter?: string;
    /** Filter for resources updated before a certain time (specified as an ISO 8601 timestamp) */
    updatedBefore?: string;
    /** Filter for resources updated after a certain time (specified as an ISO 8601 timestamp) */
    updatedAfter?: string;
    /** The ID of the workspaces to return resources for */
    ownerId?: (string)[];
    /** Filter for resources that belong to an environment */
    environmentId?: (string)[];
    /** The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    cursor?: string;
    /** The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    limit?: number;
  }) => Promise<(KeyValueWithCursor)[]>;

  /**
   * Create a new Key Value instance. 
   */
  createKeyValue: (input: {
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
  }) => Promise<KeyValueDetail>;

  /**
   * Retrieve a Key Value instance by ID. 
   */
  retrieveKeyValue: (input: {
    redisId: string;
  }) => Promise<KeyValueDetail>;

  /**
   * Update a Key Value instance by ID. Note that changing your plan, max memory policy, or persistence mode will restart your Key Value instance. 
   */
  updateKeyValue: (input: {
    /** The name of the Key Value instance */
    name?: string;
    plan?: KeyValuePlan;
    maxmemoryPolicy?: MaxmemoryPolicy;
    persistenceMode?: PersistenceMode;
    ipAllowList?: (CidrBlockAndDescription)[];
    redisId: string;
  }) => Promise<KeyValueDetail>;

  /**
   * Delete a Key Value instance by ID. 
   */
  deleteKeyValue: (input: {
    redisId: string;
  }) => Promise<undefined>;

  /**
   * Retrieve connection info for a Key Value instance by ID. Connection info includes sensitive information. 
   */
  retrieveKeyValueConnectionInfo: (input: {
    redisId: string;
  }) => Promise<KeyValueConnectionInfo>;

  /**
   * Suspend a Key Value instance by ID. 
   */
  suspendKeyValue: (input: {
    redisId: string;
  }) => Promise<undefined>;

  /**
   * Resume a Key Value instance by ID. 
   */
  resumeKeyValue: (input: {
    redisId: string;
  }) => Promise<undefined>;

  /**
   * List Postgres instances matching the provided filters. If no filters are provided, all Postgres instances are returned. 
   */
  listPostgres: (input: {
    /** Filter by name */
    name?: (string)[];
    /** Filter by resource region */
    region?: (Region)[];
    /** Filter resources based on whether they're suspended or not suspended */
    suspended?: ("suspended" | "not_suspended")[];
    /** Filter for resources created before a certain time (specified as an ISO 8601 timestamp) */
    createdBefore?: string;
    /** Filter for resources created after a certain time (specified as an ISO 8601 timestamp) */
    createdAfter?: string;
    /** Filter for resources updated before a certain time (specified as an ISO 8601 timestamp) */
    updatedBefore?: string;
    /** Filter for resources updated after a certain time (specified as an ISO 8601 timestamp) */
    updatedAfter?: string;
    /** The ID of the workspaces to return resources for */
    ownerId?: (string)[];
    /** Filter for resources that belong to an environment */
    environmentId?: (string)[];
    /** Include replicas in the response */
    includeReplicas?: boolean;
    /** The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    cursor?: string;
    /** The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    limit?: number;
  }) => Promise<(PostgresWithCursor)[]>;

  /**
   * Create a new Postgres instance. 
   */
  createPostgres: (input: {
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
  }) => Promise<PostgresDetail>;

  /**
   * Retrieve a Postgres instance by ID. 
   */
  retrievePostgres: (input: {
    postgresId: string;
  }) => Promise<PostgresDetail>;

  /**
   * Update a Postgres instance by ID. 
   */
  updatePostgres: (input: {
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
    postgresId: string;
  }) => Promise<PostgresDetail>;

  /**
   * Delete a Postgres instance by ID. This operation is irreversible, and all data will be lost. 
   */
  deletePostgres: (input: {
    postgresId: string;
  }) => Promise<undefined>;

  /**
   * Retrieve connection info for a Postgres instance by ID. Connection info includes sensitive information. 
   */
  retrievePostgresConnectionInfo: (input: {
    postgresId: string;
  }) => Promise<PostgresConnectionInfo>;

  /**
   * Retrieve information on the availability of Postgres point-in-time recovery for a Postgres instance by ID. 
   */
  retrievePostgresRecoveryInfo: (input: {
    postgresId: string;
  }) => Promise<{ recoveryStatus: "AVAILABLE" | "BACKUP_NOT_READY" | "NOT_AVAILABLE"; startsAt?: string }>;

  /**
   * Trigger [point-in-time recovery](https://render.com/docs/postgresql-backups) on the Postgres instance with the provided ID. 
   */
  recoverPostgres: (input: {
    /** Name of the new database. */
    restoreName?: string;
    /** The point in time to restore the database to. See `/recovery-info` for restore availability */
    restoreTime?: string;
    /** Datadog API key to use for monitoring the new database. Defaults to the API key of the original database. Use an empty string to prevent copying of the API key to the new database. */
    datadogApiKey?: string;
    /** Datadog region code to use for monitoring the new database. Defaults to the region code of the original database. Use an empty string to prevent copying of the region code to the new database. */
    datadogSite?: string;
    /** The plan to use for the new database. Defaults to the same plan as the original database. Cannot be a lower tier plan than the original database. */
    plan?: string;
    /** The environment to create the new database in. Defaults to the environment of the original database. */
    environmentId?: string;
    postgresId: string;
  }) => Promise<PostgresDetail>;

  /**
   * Suspend a Postgres instance by ID. 
   */
  suspendPostgres: (input: {
    postgresId: string;
  }) => Promise<undefined>;

  /**
   * Resume a Postgres instance by ID. 
   */
  resumePostgres: (input: {
    postgresId: string;
  }) => Promise<undefined>;

  /**
   * Restart a Postgres instance by ID. 
   */
  restartPostgres: (input: {
    postgresId: string;
  }) => Promise<undefined>;

  /**
   * Failover a [highly available Postgres](https://render.com/docs/postgresql-high-availability) instance. 
   */
  failoverPostgres: (input: {
    postgresId: string;
  }) => Promise<undefined>;

  /**
   * List [exports](https://render.com/docs/postgresql-backups#logical-backups) for a Postgres instance by ID. Returns a URL to download the export. 
   */
  listPostgresExport: (input: {
    postgresId: string;
  }) => Promise<({ id: string; createdAt: string; url?: string })[]>;

  /**
   * Create an [export](https://render.com/docs/postgresql-backups#logical-backups) of a Postgres instance by ID. 
   */
  createPostgresExport: (input: {
    postgresId: string;
  }) => Promise<undefined>;

  /**
   * List PostgreSQL users for the Render Postgres instance with the provided ID. 
   */
  listPostgresUsers: (input: {
    postgresId: string;
  }) => Promise<({ username?: string; default?: boolean; createdAt?: string; openConnections?: number })[]>;

  /**
   * Create a new PostgreSQL user for the Render Postgres instance with the provided ID. This becomes the database's new "default" user. 
   */
  createPostgresUser: (input: {
    /** Name of the new user. */
    username: string;
    postgresId: string;
  }) => Promise<undefined>;

  /**
   * Delete a PostgreSQL user from the Render Postgres instance with the provided ID. 
   */
  deletePostgresUser: (input: {
    postgresId: string;
    username: string;
  }) => Promise<undefined>;

  /**
   * List currently running queries (from `pg_stat_activity`) on a Postgres instance by ID. 
   */
  listPostgresProcesses: (input: {
    postgresId: string;
  }) => Promise<{ processes: ({ pid?: number; databaseName?: string; username?: string; applicationName?: string; clientAddr?: string; backendStart?: string; queryStart?: string; state?: string; waitEvent?: string; waitEventType?: string; query?: string; duration?: number; isLeader?: boolean })[] }>;

  /**
   * List the top 50 queries by total execution time (from `pg_stat_statements`) on a Postgres instance by ID. 
   */
  listPostgresTopQueries: (input: {
    postgresId: string;
  }) => Promise<{ topQueries: ({ queryId?: string; query?: string; calls?: number; totalTimeMs?: number; minTimeMs?: number; maxTimeMs?: number; meanTimeMs?: number; stddevTimeMs?: number; rows?: number; sharedBlocksHit?: number; sharedBlocksRead?: number; sharedBlocksDirtied?: number; sharedBlocksWritten?: number; localBlocksHit?: number; localBlocksRead?: number; localBlocksDirtied?: number; localBlocksWritten?: number; tempBlocksRead?: number; tempBlocksWritten?: number })[] }>;

  /**
   * List the sizes of databases, tables, and indexes on a Postgres instance by ID. 
   */
  listPostgresSizes: (input: {
    postgresId: string;
  }) => Promise<{ sizes: ({ Database?: string; Schema?: string; Table?: string; Index?: string; Bytes?: number })[] }>;

  /**
   * List the number of sequential scans performed against each table on a Postgres instance by ID. 
   */
  listPostgresTableScans: (input: {
    postgresId: string;
  }) => Promise<{ tableScans: ({ Database?: string; Schema?: string; Table?: string; Scans?: number })[] }>;

  /**
   * List projects matching the provided filters. If no filters are provided, all projects are returned. 
   */
  listProjects: (input: {
    /** Filter by name */
    name?: (string)[];
    /** Filter for resources created before a certain time (specified as an ISO 8601 timestamp) */
    createdBefore?: string;
    /** Filter for resources created after a certain time (specified as an ISO 8601 timestamp) */
    createdAfter?: string;
    /** Filter for resources updated before a certain time (specified as an ISO 8601 timestamp) */
    updatedBefore?: string;
    /** Filter for resources updated after a certain time (specified as an ISO 8601 timestamp) */
    updatedAfter?: string;
    /** The ID of the workspaces to return resources for */
    ownerId?: (string)[];
    /** The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    cursor?: string;
    /** The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    limit?: number;
  }) => Promise<(ProjectWithCursor)[]>;

  /**
   * Create a new project. 
   */
  createProject: (input: {
    /** The name of the project */
    name: string;
    /** The ID of the owner that the project belongs to */
    ownerId: string;
    /** The environments to create when creating the project */
    environments: (ProjectPostEnvironmentInput)[];
  }) => Promise<Project>;

  /**
   * Retrieve the project with the provided ID. 
   */
  retrieveProject: (input: {
    projectId: string;
  }) => Promise<Project>;

  /**
   * Update the details of a project.  To update the details of a particular _environment_ in the project, instead use the [Update environment](https://api-docs.render.com/reference/update-environment) endpoint. 
   */
  updateProject: (input: {
    name?: string;
    projectId: string;
  }) => Promise<Project>;

  /**
   * Delete the project with the provided ID.  Requires _all_ of the project's environments to be empty (i.e., they must contain no services or other resources). Otherwise, deletion fails with a `409` response.  To delete a non-empty project, do one of the following: - First move or delete all contained services and other resources. - Delete the project in the [Render Dashboard](https://dashboard.render.com). 
   */
  deleteProject: (input: {
    projectId: string;
  }) => Promise<undefined>;

  /**
   * List a particular project's environments matching the provided filters. If no filters are provided, all environments are returned. 
   */
  listEnvironments: (input: {
    /** Filter by name */
    name?: (string)[];
    /** Filter for resources that belong to a project */
    projectId: (string)[];
    /** Filter for resources created before a certain time (specified as an ISO 8601 timestamp) */
    createdBefore?: string;
    /** Filter for resources created after a certain time (specified as an ISO 8601 timestamp) */
    createdAfter?: string;
    /** Filter for resources updated before a certain time (specified as an ISO 8601 timestamp) */
    updatedBefore?: string;
    /** Filter for resources updated after a certain time (specified as an ISO 8601 timestamp) */
    updatedAfter?: string;
    /** The ID of the workspaces to return resources for */
    ownerId?: (string)[];
    /** Filter for resources that belong to an environment */
    environmentId?: (string)[];
    /** The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    cursor?: string;
    /** The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    limit?: number;
  }) => Promise<(EnvironmentWithCursor)[]>;

  /**
   * Create a new environment belonging to the project with the provided ID. 
   */
  createEnvironment: (input: {
    name: string;
    projectId: string;
    protectedStatus?: ProtectedStatus;
    networkIsolationEnabled?: NetworkIsolationEnabled;
    /** IP allow list for this environment. Available to Enterprise and Scale workspaces. */
    ipAllowList?: (CidrBlockAndDescription)[];
  }) => Promise<Environment>;

  /**
   * Retrieve the environment with the provided ID.
   */
  retrieveEnvironment: (input: {
    environmentId: string;
  }) => Promise<Environment>;

  /**
   * Update the details of the environment with the provided ID.  Enabling environment protection or network isolation requires Pro or higher (Professional or higher on legacy pricing). Requests that fail this plan check return `403`. 
   */
  updateEnvironment: (input: {
    name?: string;
    networkIsolationEnabled?: NetworkIsolationEnabled;
    protectedStatus?: ProtectedStatus;
    /** IP allow list for this environment. Available to Enterprise and Scale workspaces. */
    ipAllowList?: (CidrBlockAndDescription)[];
    environmentId: string;
  }) => Promise<Environment>;

  /**
   * Delete the environment with the provided ID.  Requires the environment to be empty (i.e., it must contain no services or other resources). Otherwise, deletion fails with a `409` response.  A project's last environment can't be deleted: deletion fails with a `409` response. Delete the project instead.  To delete a non-empty environment, do one of the following: - First move or delete all contained services and other resources. - Delete the environment in the [Render Dashboard](https://dashboard.render.com). 
   */
  deleteEnvironment: (input: {
    environmentId: string;
  }) => Promise<undefined>;

  /**
   * Add resources to the environment with the provided ID. 
   */
  addResourcesToEnvironment: (input: {
    resourceIds: (string)[];
    environmentId: string;
  }) => Promise<Environment>;

  /**
   * Remove resources from the environment with the provided ID. 
   */
  removeResourcesFromEnvironment: (input: {
    environmentId: string;
    resourceIds: (string)[];
  }) => Promise<undefined>;

  /**
   * List environment groups matching the provided filters. If no filters are provided, all environment groups are returned. 
   */
  listEnvGroups: (input: {
    /** Filter by name */
    name?: (string)[];
    /** Filter for resources created before a certain time (specified as an ISO 8601 timestamp) */
    createdBefore?: string;
    /** Filter for resources created after a certain time (specified as an ISO 8601 timestamp) */
    createdAfter?: string;
    /** Filter for resources updated before a certain time (specified as an ISO 8601 timestamp) */
    updatedBefore?: string;
    /** Filter for resources updated after a certain time (specified as an ISO 8601 timestamp) */
    updatedAfter?: string;
    /** The ID of the workspaces to return resources for */
    ownerId?: (string)[];
    /** Filter for resources that belong to an environment */
    environmentId?: (string)[];
    /** The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    cursor?: string;
    /** The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    limit?: number;
  }) => Promise<(EnvGroupWithCursor)[]>;

  /**
   * Create a new environment group. 
   */
  createEnvGroup: (input: {
    name: string;
    ownerId: string;
    envVars: ({ key: string; value: string } | { key: string; generateValue: boolean })[];
    secretFiles?: ({ name: string; content: string })[];
    serviceIds?: (string)[];
    environmentId?: string;
  }) => Promise<EnvGroup>;

  /**
   * Retrieve an environment group by ID. 
   */
  retrieveEnvGroup: (input: {
    /** Filter for resources that belong to an environment group */
    envGroupId: string;
  }) => Promise<EnvGroup>;

  /**
   * Update the attributes of an environment group.
   */
  updateEnvGroup: (input: {
    name: string;
    envGroupId: string;
  }) => Promise<EnvGroup>;

  /**
   * Delete the environment group with the provided ID, including all environment variables and secret files it contains.
   */
  deleteEnvGroup: (input: {
    envGroupId: string;
  }) => Promise<undefined>;

  /**
   * Link a particular service to a particular environment group.  The linked service will have access to the environment variables and secret files in the group. 
   */
  linkServiceToEnvGroup: (input: {
    /** Filter for resources that belong to an environment group */
    envGroupId: string;
    /** The ID of the service */
    serviceId: string;
  }) => Promise<EnvGroup>;

  /**
   * Unlink a particular service from a particular environment group.  The service will lose access to the environment variables and secret files in the group. 
   */
  unlinkServiceFromEnvGroup: (input: {
    envGroupId: string;
    serviceId: string;
  }) => Promise<EnvGroup>;

  /**
   * Retrieve a particular environment variable in a particular environment group. 
   */
  retrieveEnvGroupEnvVar: (input: {
    /** Filter for resources that belong to an environment group */
    envGroupId: string;
    /** The name of the environment variable */
    envVarKey: string;
  }) => Promise<EnvVar>;

  /**
   * Add or update a particular environment variable in a particular environment group. 
   */
  updateEnvGroupEnvVar: (input: {
    body: AddUpdateEnvVarInput;
    /** Filter for resources that belong to an environment group */
    envGroupId: string;
    /** The name of the environment variable */
    envVarKey: string;
  }) => Promise<EnvGroup>;

  /**
   * Remove a particular environment variable from a particular environment group. 
   */
  deleteEnvGroupEnvVar: (input: {
    envGroupId: string;
    /** The name of the environment variable */
    envVarKey: string;
  }) => Promise<undefined>;

  /**
   * Retrieve a particular secret file in a particular environment group. 
   */
  retrieveEnvGroupSecretFile: (input: {
    /** Filter for resources that belong to an environment group */
    envGroupId: string;
    /** The name of the secret file */
    envVarKey: string;
  }) => Promise<SecretFile>;

  /**
   * Add or update a particular secret file in an particular environment group. 
   */
  updateEnvGroupSecretFile: (input: {
    content?: string;
    envGroupId: string;
    envVarKey: string;
  }) => Promise<EnvGroup>;

  /**
   * Remove a particular secret file from a particular environment group. 
   */
  deleteEnvGroupSecretFile: (input: {
    /** Filter for resources that belong to an environment group */
    envGroupId: string;
    /** The name of the secret file */
    envVarKey: string;
  }) => Promise<undefined>;

  /**
   * List webhooks
   */
  listWebhooks: (input: {
    /** The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    cursor?: string;
    /** The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    limit?: number;
    /** The ID of the workspaces to return resources for */
    ownerId?: (string)[];
  }) => Promise<(WebhookWithCursor)[]>;

  /**
   * Create a new webhook. 
   */
  createWebhook: (input: {
    /** The ID of the owner (team or personal user) whose resources should be returned */
    ownerId: string;
    url: string;
    name: string;
    enabled: boolean;
    /** The event types that will trigger the webhook. An empty list means all event types will trigger the webhook. */
    eventFilter: ("artifact_fetch_failed" | "artifact_source_changed" | "autoscaling_config_changed" | "autoscaling_ended" | "autoscaling_started" | "branch_deleted" | "build_ended" | "build_started" | "commit_ignored" | "cron_job_run_ended" | "cron_job_run_started" | "deploy_ended" | "deploy_started" | "disk_created" | "disk_updated" | "disk_deleted" | "disk_snapshot_restored" | "image_pull_failed" | "instance_count_changed" | "job_run_ended" | "maintenance_mode_enabled" | "maintenance_mode_uri_updated" | "maintenance_ended" | "maintenance_started" | "pipeline_minutes_exhausted" | "plan_changed" | "pre_deploy_ended" | "pre_deploy_started" | "server_available" | "server_failed" | "server_hardware_failure" | "server_restarted" | "service_resumed" | "service_suspended" | "zero_downtime_redeploy_ended" | "zero_downtime_redeploy_started" | "edge_cache_enabled" | "edge_cache_disabled" | "edge_cache_purged" | "auto_deploy_disabled" | "auto_deploy_enabled" | "workflow_version_ended" | "postgres_available" | "postgres_backup_completed" | "postgres_backup_failed" | "postgres_backup_started" | "postgres_cluster_leader_changed" | "postgres_connection_pool_changed" | "postgres_connection_pool_enabled_changed" | "postgres_created" | "postgres_disk_size_changed" | "postgres_disk_autoscaling_enabled_changed" | "postgres_ha_status_changed" | "postgres_restarted" | "postgres_unavailable" | "postgres_upgrade_failed" | "postgres_upgrade_started" | "postgres_upgrade_succeeded" | "postgres_restore_failed" | "postgres_restore_succeeded" | "postgres_read_replicas_changed" | "postgres_pitr_checkpoint_started" | "postgres_pitr_checkpoint_failed" | "postgres_pitr_checkpoint_completed" | "postgres_read_replica_stale" | "postgres_wal_archive_failed" | "key_value_available" | "key_value_config_restart" | "key_value_unhealthy")[];
  }) => Promise<{ id: string; url: string; name: string; secret: string; enabled: boolean; eventFilter: ("artifact_fetch_failed" | "artifact_source_changed" | "autoscaling_config_changed" | "autoscaling_ended" | "autoscaling_started" | "branch_deleted" | "build_ended" | "build_started" | "commit_ignored" | "cron_job_run_ended" | "cron_job_run_started" | "deploy_ended" | "deploy_started" | "disk_created" | "disk_updated" | "disk_deleted" | "disk_snapshot_restored" | "image_pull_failed" | "instance_count_changed" | "job_run_ended" | "maintenance_mode_enabled" | "maintenance_mode_uri_updated" | "maintenance_ended" | "maintenance_started" | "pipeline_minutes_exhausted" | "plan_changed" | "pre_deploy_ended" | "pre_deploy_started" | "server_available" | "server_failed" | "server_hardware_failure" | "server_restarted" | "service_resumed" | "service_suspended" | "zero_downtime_redeploy_ended" | "zero_downtime_redeploy_started" | "edge_cache_enabled" | "edge_cache_disabled" | "edge_cache_purged" | "auto_deploy_disabled" | "auto_deploy_enabled" | "workflow_version_ended" | "postgres_available" | "postgres_backup_completed" | "postgres_backup_failed" | "postgres_backup_started" | "postgres_cluster_leader_changed" | "postgres_connection_pool_changed" | "postgres_connection_pool_enabled_changed" | "postgres_created" | "postgres_disk_size_changed" | "postgres_disk_autoscaling_enabled_changed" | "postgres_ha_status_changed" | "postgres_restarted" | "postgres_unavailable" | "postgres_upgrade_failed" | "postgres_upgrade_started" | "postgres_upgrade_succeeded" | "postgres_restore_failed" | "postgres_restore_succeeded" | "postgres_read_replicas_changed" | "postgres_pitr_checkpoint_started" | "postgres_pitr_checkpoint_failed" | "postgres_pitr_checkpoint_completed" | "postgres_read_replica_stale" | "postgres_wal_archive_failed" | "key_value_available" | "key_value_config_restart" | "key_value_unhealthy")[] }>;

  /**
   * Retrieve the webhook with the provided ID
   */
  retrieveWebhook: (input: {
    /** Unique identifier for the webhook */
    webhookId: string;
  }) => Promise<{ id: string; url: string; name: string; secret: string; enabled: boolean; eventFilter: ("artifact_fetch_failed" | "artifact_source_changed" | "autoscaling_config_changed" | "autoscaling_ended" | "autoscaling_started" | "branch_deleted" | "build_ended" | "build_started" | "commit_ignored" | "cron_job_run_ended" | "cron_job_run_started" | "deploy_ended" | "deploy_started" | "disk_created" | "disk_updated" | "disk_deleted" | "disk_snapshot_restored" | "image_pull_failed" | "instance_count_changed" | "job_run_ended" | "maintenance_mode_enabled" | "maintenance_mode_uri_updated" | "maintenance_ended" | "maintenance_started" | "pipeline_minutes_exhausted" | "plan_changed" | "pre_deploy_ended" | "pre_deploy_started" | "server_available" | "server_failed" | "server_hardware_failure" | "server_restarted" | "service_resumed" | "service_suspended" | "zero_downtime_redeploy_ended" | "zero_downtime_redeploy_started" | "edge_cache_enabled" | "edge_cache_disabled" | "edge_cache_purged" | "auto_deploy_disabled" | "auto_deploy_enabled" | "workflow_version_ended" | "postgres_available" | "postgres_backup_completed" | "postgres_backup_failed" | "postgres_backup_started" | "postgres_cluster_leader_changed" | "postgres_connection_pool_changed" | "postgres_connection_pool_enabled_changed" | "postgres_created" | "postgres_disk_size_changed" | "postgres_disk_autoscaling_enabled_changed" | "postgres_ha_status_changed" | "postgres_restarted" | "postgres_unavailable" | "postgres_upgrade_failed" | "postgres_upgrade_started" | "postgres_upgrade_succeeded" | "postgres_restore_failed" | "postgres_restore_succeeded" | "postgres_read_replicas_changed" | "postgres_pitr_checkpoint_started" | "postgres_pitr_checkpoint_failed" | "postgres_pitr_checkpoint_completed" | "postgres_read_replica_stale" | "postgres_wal_archive_failed" | "key_value_available" | "key_value_config_restart" | "key_value_unhealthy")[] }>;

  /**
   * Update the webhook with the provided ID. 
   */
  updateWebhook: (input: {
    name?: string;
    url?: string;
    enabled?: boolean;
    /** The event types that will trigger the webhook. An empty list means all event types will trigger the webhook. */
    eventFilter?: ("artifact_fetch_failed" | "artifact_source_changed" | "autoscaling_config_changed" | "autoscaling_ended" | "autoscaling_started" | "branch_deleted" | "build_ended" | "build_started" | "commit_ignored" | "cron_job_run_ended" | "cron_job_run_started" | "deploy_ended" | "deploy_started" | "disk_created" | "disk_updated" | "disk_deleted" | "disk_snapshot_restored" | "image_pull_failed" | "instance_count_changed" | "job_run_ended" | "maintenance_mode_enabled" | "maintenance_mode_uri_updated" | "maintenance_ended" | "maintenance_started" | "pipeline_minutes_exhausted" | "plan_changed" | "pre_deploy_ended" | "pre_deploy_started" | "server_available" | "server_failed" | "server_hardware_failure" | "server_restarted" | "service_resumed" | "service_suspended" | "zero_downtime_redeploy_ended" | "zero_downtime_redeploy_started" | "edge_cache_enabled" | "edge_cache_disabled" | "edge_cache_purged" | "auto_deploy_disabled" | "auto_deploy_enabled" | "workflow_version_ended" | "postgres_available" | "postgres_backup_completed" | "postgres_backup_failed" | "postgres_backup_started" | "postgres_cluster_leader_changed" | "postgres_connection_pool_changed" | "postgres_connection_pool_enabled_changed" | "postgres_created" | "postgres_disk_size_changed" | "postgres_disk_autoscaling_enabled_changed" | "postgres_ha_status_changed" | "postgres_restarted" | "postgres_unavailable" | "postgres_upgrade_failed" | "postgres_upgrade_started" | "postgres_upgrade_succeeded" | "postgres_restore_failed" | "postgres_restore_succeeded" | "postgres_read_replicas_changed" | "postgres_pitr_checkpoint_started" | "postgres_pitr_checkpoint_failed" | "postgres_pitr_checkpoint_completed" | "postgres_read_replica_stale" | "postgres_wal_archive_failed" | "key_value_available" | "key_value_config_restart" | "key_value_unhealthy")[];
    /** Unique identifier for the webhook */
    webhookId: string;
  }) => Promise<{ id: string; url: string; name: string; secret: string; enabled: boolean; eventFilter: ("artifact_fetch_failed" | "artifact_source_changed" | "autoscaling_config_changed" | "autoscaling_ended" | "autoscaling_started" | "branch_deleted" | "build_ended" | "build_started" | "commit_ignored" | "cron_job_run_ended" | "cron_job_run_started" | "deploy_ended" | "deploy_started" | "disk_created" | "disk_updated" | "disk_deleted" | "disk_snapshot_restored" | "image_pull_failed" | "instance_count_changed" | "job_run_ended" | "maintenance_mode_enabled" | "maintenance_mode_uri_updated" | "maintenance_ended" | "maintenance_started" | "pipeline_minutes_exhausted" | "plan_changed" | "pre_deploy_ended" | "pre_deploy_started" | "server_available" | "server_failed" | "server_hardware_failure" | "server_restarted" | "service_resumed" | "service_suspended" | "zero_downtime_redeploy_ended" | "zero_downtime_redeploy_started" | "edge_cache_enabled" | "edge_cache_disabled" | "edge_cache_purged" | "auto_deploy_disabled" | "auto_deploy_enabled" | "workflow_version_ended" | "postgres_available" | "postgres_backup_completed" | "postgres_backup_failed" | "postgres_backup_started" | "postgres_cluster_leader_changed" | "postgres_connection_pool_changed" | "postgres_connection_pool_enabled_changed" | "postgres_created" | "postgres_disk_size_changed" | "postgres_disk_autoscaling_enabled_changed" | "postgres_ha_status_changed" | "postgres_restarted" | "postgres_unavailable" | "postgres_upgrade_failed" | "postgres_upgrade_started" | "postgres_upgrade_succeeded" | "postgres_restore_failed" | "postgres_restore_succeeded" | "postgres_read_replicas_changed" | "postgres_pitr_checkpoint_started" | "postgres_pitr_checkpoint_failed" | "postgres_pitr_checkpoint_completed" | "postgres_read_replica_stale" | "postgres_wal_archive_failed" | "key_value_available" | "key_value_config_restart" | "key_value_unhealthy")[] }>;

  /**
   * Delete the webhook with the provided ID. 
   */
  deleteWebhook: (input: {
    /** Unique identifier for the webhook */
    webhookId: string;
  }) => Promise<undefined>;

  /**
   * Retrieve a list of events that have been sent to this webhook, with optional filtering by timestamp. 
   */
  listWebhookEvents: (input: {
    /** Unique identifier for the webhook */
    webhookId: string;
    /** Filter events sent before this time (specified as an ISO 8601 timestamp) */
    sentBefore?: string;
    /** Filter for resources sent after a certain time (specified as an ISO 8601 timestamp) */
    sentAfter?: string;
    /** The maximum number of items to return. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    limit?: number;
    /** The position in the result list to start from when fetching paginated results. For details, see [Pagination](https://api-docs.render.com/reference/pagination). */
    cursor?: string;
  }) => Promise<(WebhookEventWithCursor)[]>;
};

export * from "./schemas.js";
