import type { AccessKey, AccessKeyCreateResponse, AccessPointActionResponse, AccessPointGetResponse, AccessPointListResponse, AccessPolicy, Account, Action, ActionLink, AddonsAppInfo, AddonsAppMetadata, AddonsResource, AddonsResourceMetadata, AffectedResource, Alert, AlertPolicy, Alerts, AmdGpuDeviceMetricsExporterPlugin, AmdGpuDevicePlugin, ApiAgentGuardrailInput, ApiAwsDataSource, ApiCancelKnowledgeBaseIndexingJobOutput, ApiCancelModelEvaluationRunOutput, ApiCandidateInferenceConfig, ApiCandidateModelSource, ApiChunkingAlgorithm, ApiChunkingOptions, ApiCreateAgentApiKeyOutput, ApiCreateAgentOutput, ApiCreateAnthropicApiKeyOutput, ApiCreateCustomEvaluationMetricOutput, ApiCreateDataSourceFileUploadPresignedUrlsOutput, ApiCreateEvaluationDatasetOutput, ApiCreateEvaluationTestCaseOutput, ApiCreateKnowledgeBaseDataSourceOutput, ApiCreateKnowledgeBaseOutput, ApiCreateModelEvaluationRunOutput, ApiCreateModelRouterOutput, ApiCreateOpenAiapiKeyOutput, ApiCreateScheduledIndexingOutput, ApiCreateWorkspaceOutput, ApiCustomEvaluationMetricConfig, ApiDeleteAgentApiKeyOutput, ApiDeleteAgentOutput, ApiDeleteAnthropicApiKeyOutput, ApiDeleteCustomEvaluationMetricOutput, ApiDeleteCustomModelOutputPublic, ApiDeleteEvaluationDatasetOutput, ApiDeleteKnowledgeBaseDataSourceOutput, ApiDeleteKnowledgeBaseOutput, ApiDeleteModelApiKeyOutput, ApiDeleteModelEvaluationPresetOutput, ApiDeleteModelEvaluationRunOutputPublic, ApiDeleteModelRouterOutput, ApiDeleteOpenAiapiKeyOutput, ApiDeleteScheduledIndexingOutput, ApiDeleteWorkspaceOutput, ApiDeploymentVisibility, ApiDropboxOauth2GetTokensOutput, ApiEvaluationDatasetType, ApiEvaluationTestCaseMetricList, ApiFileUploadDataSource, ApiGenerateOauth2UrlOutput, ApiGetAgentOutput, ApiGetAgentUsageOutput, ApiGetAnthropicApiKeyOutput, ApiGetChildrenOutput, ApiGetCustomModelOutputPublic, ApiGetEvaluationDatasetDownloadUrlOutput, ApiGetEvaluationRunOutput, ApiGetEvaluationRunPromptResultsOutput, ApiGetEvaluationRunResultsOutput, ApiGetEvaluationTestCaseOutput, ApiGetIndexingJobDetailsSignedUrlOutput, ApiGetKnowledgeBaseIndexingJobOutput, ApiGetKnowledgeBaseOutput, ApiGetModelCatalogCardOutput, ApiGetModelEvaluationPresetOutput, ApiGetModelEvaluationRunOutput, ApiGetModelEvaluationRunResultsDownloadUrlOutput, ApiGetModelRouterOutput, ApiGetOpenAiapiKeyOutput, ApiGetScheduledIndexingOutput, ApiGetWorkspaceOutput, ApiImportCustomModelOutputPublic, ApiKbDataSource, ApiLinkAgentFunctionOutput, ApiLinkAgentGuardrailOutput, ApiLinkAgentOutput, ApiLinkKnowledgeBaseOutput, ApiListAgentApiKeysOutput, ApiListAgentVersionsOutput, ApiListAgentsByAnthropicKeyOutput, ApiListAgentsByOpenAiKeyOutput, ApiListAgentsByWorkspaceOutput, ApiListAgentsOutputPublic, ApiListAnthropicApiKeysOutput, ApiListCustomModelsOutputPublic, ApiListEvaluationDatasetsOutput, ApiListEvaluationMetricsOutput, ApiListEvaluationRunsByTestCaseOutput, ApiListEvaluationTestCasesByWorkspaceOutput, ApiListEvaluationTestCasesOutput, ApiListIndexingJobDataSourcesOutput, ApiListKnowledgeBaseDataSourcesOutput, ApiListKnowledgeBaseIndexingJobsOutput, ApiListKnowledgeBasesOutput, ApiListModelApiKeysOutput, ApiListModelCatalogOutput, ApiListModelEvaluationMetricsOutput, ApiListModelEvaluationPresetsOutput, ApiListModelEvaluationRunsOutput, ApiListModelRouterPresetsOutput, ApiListModelRouterTaskPresetsOutput, ApiListModelRoutersOutput, ApiListModelsOutputPublic, ApiListOpenAiapiKeysOutput, ApiListRegionsOutput, ApiListWorkspacesOutput, ApiMcpServer, ApiModelRouterTaskPolicy, ApiMoveAgentsToWorkspaceOutput, ApiOpenSearchPlanSize, ApiPresetSaveSection, ApiPresignedUrlFile, ApiRegenerateAgentApiKeyOutput, ApiRegenerateModelApiKeyOutput, ApiRerankingConfiguration, ApiRetrievalMethod, ApiRollbackToAgentVersionOutput, ApiRunEvaluationTestCaseOutput, ApiSpacesDataSource, ApiStarMetric, ApiStartKnowledgeBaseIndexingJobOutput, ApiUnlinkAgentFunctionOutput, ApiUnlinkAgentGuardrailOutput, ApiUnlinkAgentOutput, ApiUnlinkKnowledgeBaseOutput, ApiUpdateAgentApiKeyOutput, ApiUpdateAgentDeploymentVisbilityOutput, ApiUpdateAgentFunctionOutput, ApiUpdateAgentOutput, ApiUpdateAnthropicApiKeyOutput, ApiUpdateCustomEvaluationMetricOutput, ApiUpdateCustomModelMetadataOutputPublic, ApiUpdateEvaluationTestCaseOutput, ApiUpdateKnowledgeBaseDataSourceOutput, ApiUpdateKnowledgeBaseOutput, ApiUpdateLinkedAgentOutput, ApiUpdateModelApiKeyOutput, ApiUpdateModelEvaluationRunOutput, ApiUpdateModelRouterOutput, ApiUpdateOpenAiapiKeyOutput, ApiUpdateWorkspaceOutput, ApiWebCrawlerDataSource, AppAlertEmail, AppAlertSlackWebhook, AppEvent, AppEvents, AppHealthResponse, AppInstances, AppJobInvocation, AppJobInvocations, AppMetricsBandwidthUsage, AppProposeResponse, AppResponse, AppRollbackValidationCondition, AppSpec, AppsAlertResponse, AppsDeleteAppResponse, AppsDeploymentResponse, AppsDeploymentsResponse, AppsGetExecResponse, AppsGetInstanceSizeResponse, AppsGetLogsResponse, AppsListAlertsResponse, AppsListInstanceSizesResponse, AppsListRegionsResponse, AppsResponse, AssociatedKubernetesResources, AssociatedResource, AssociatedResourceStatus, AsyncInvokeResponse, AutoscalePool, AutoscalePoolDropletTemplate, AutoscalePoolDynamicConfig, AutoscalePoolStaticConfig, Backup, Balance, Batch, BatchFileCreateResponse, BatchListResponse, BatchResultsResponse, BillingDataPoint, BillingHistory, ByoipPrefix, ByoipPrefixResource, Ca, CdnEndpoint, Certificate, CertificateRequestCustom, CertificateRequestLetsEncrypt, ChatCompletionTool, ChatMessage, Check, Cluster, ClusterAutoscalerConfiguration, ClusterRead, ClusterlintResults, ConnectionPool, ConnectionPools, ControlPlaneFirewall, CorednsAutoscaler, CreateTeam, Credentials, CustomModelSourceRef, CustomModelSourceType, CustomModelTags, Database, DatabaseAutoscaleParams, DatabaseBackup, DatabaseClusterRead, DatabaseConnection, DatabaseMaintenanceWindow, DatabaseMetricsCredentials, DatabaseReplicaRead, DatabaseStorageAutoscaleParams, DatabaseUser, DatabasesBasicAuthCredentials, DatadogLogsink, DedicatedInference, DedicatedInferenceAccelerator, DedicatedInferenceAccessToken, DedicatedInferenceGpuModelConfigsResponse, DedicatedInferenceSizesResponse, DedicatedInferenceSpec, DestinationOmitCredentials, Distribution, DoSettings, DockerCredentials, Domain, DomainRecord, DomainRecordA, DomainRecordAaaa, DomainRecordCaa, DomainRecordCname, DomainRecordMx, DomainRecordNs, DomainRecordSoa, DomainRecordSrv, DomainRecordTxt, Droplet, DropletAction, DropletActionChangeBackupPolicy, DropletActionChangeKernel, DropletActionEnableBackups, DropletActionRebuild, DropletActionRename, DropletActionResize, DropletActionRestore, DropletActionSnapshot, DropletBackupPolicyRecord, DropletMultiCreate, DropletSingleCreate, DropletSnapshot, ElasticsearchLogsink, EmbeddingsResponse, EventsLogs, EvictionPolicyModel, ExistingTagsArray, Firewall, FirewallRule, FirewallRules, FloatingIp, FloatingIpActionAssign, FloatingIpActionUnassign, FloatingIpCreate, ForwardingRule, GarbageCollection, Grant, History, Image, ImageActionBase, ImageActionTransfer, ImageDescription, ImageName, ImagesPostAccountTransferCreate, InvoiceItem, InvoicePreview, InvoiceSummary, KafkaAdvancedConfig, KafkaSchemaVerbose, KafkaSchemaVersionVerbose, KafkaTopic, KafkaTopicConfig, KafkaTopicVerbose, Kernel, Key, KeyCreateResponse, KubernetesNodePool, KubernetesNodePoolTaint, KubernetesOptions, KubernetesVersion, ListAlertPolicy, ListModelsResponse, LoadBalancer, LoadBalancerCreate, LogsinkSchema, MaintenancePolicy, Member, MessagesApiMessageParam, MessagesRequestTextBlockParam, MessagesThinkingConfigParam, MessagesToolChoiceParam, MessagesToolDefinitionParam, Meta, MetaOptionalTotal, Metrics, MongoAdvancedConfig, Multiregistry, MysqlAdvancedConfig, MysqlSettings, NamespaceInfo, NeighborIds, NfsActionAttach, NfsActionDetach, NfsActionReassign, NfsActionResize, NfsActionSnapshot, NfsActionSwitchPerformanceTier, NfsActionsResponse, NfsCreateResponse, NfsGetResponse, NfsListResponse, NfsSnapshotGetResponse, NfsSnapshotListResponse, Notification, NvidiaGpuDevicePlugin, OneClicks, OnlineMigration, OpensearchAdvancedConfig, OpensearchConfigRequest, OpensearchConnection, OpensearchIndex, OpensearchLogsink, Options, OrganizationTeam, P2POciRegistryPlugin, Pagination, PartnerAttachment, PartnerAttachmentRemoteRoute, PartnerAttachmentUpdatable, PostgresAdvancedConfig, Project, RdmaSharedDevPlugin, RedisAdvancedConfig, Region, RegionSlug, Registry, Repository, RepositoryManifest, RepositoryTag, RepositoryV2, ReservedIp, ReservedIpActionAssign, ReservedIpActionUnassign, ReservedIpCreate, ReservedIpv6, ReservedIpv6ActionAssign, ReservedIpv6ActionUnassign, ReservedIpv6List, Resource, RoutingAgent, RsyslogLogsink, Scan, ScheduledDetails, Schema, SchemaRegistryConnection, Settings, SinkResource, SinksResponse, Size, Snapshots, SqlMode, SshKeyFingerprint, SshKeyId, SshKeyName, SshKeys, Sso, State, StatusMessages, Subscription, SubscriptionTierBase, SubscriptionTierExtended, SupportedDropletBackupPolicy, SuppressedResourceRoot, Tags, TagsArray, TeamInvitation, TeamInvitationStatus, TransferId, TriggerInfo, Urn, User, UserSettings, ValkeyAdvancedConfig, VectordbCreateVectorDbResponse, VectordbGetRestoreStatusResponse, VectordbGetVectorDbAdminCredentialsResponse, VectordbGetVectorDbResponse, VectordbListBackupsResponse, VectordbListVectorDBsResponse, VectordbResizeVectorDbResponse, VectordbRestoreBackupResponse, VectordbUpdateVectorDbResponse, VectordbUpdateVectorDbTagsResponse, VectordbVectorDbConfig, Version, VolumeAction, VolumeActionPostAttach, VolumeActionPostDetach, VolumeActionPostResize, VolumeFull, VolumesExt4, VolumesXfs, Vpc, VpcMember, VpcNatGatewayCreate, VpcNatGatewayGet, VpcNatGatewayUpdate, VpcPeering } from "./schemas.js";

export type DigitaloceanClient = {
  /**
   * To list all available 1-Click applications, send a GET request to `/v2/1-clicks`. The `type` may be provided as query paramater in order to restrict results to a certain type of 1-Click, for example: `/v2/1-clicks?type=droplet`. Current supported types are `kubernetes` and `droplet`.  The response will be a JSON object with a key called `1_clicks`. This will be set to an array of 1-Click application data, each of which will contain the the slug and type for the 1-Click. 
   */
  oneClicksList: (input: {
    /** Restrict results to a certain type of 1-Click. */
    type?: "droplet" | "kubernetes";
  }) => Promise<{ "1_clicks"?: (OneClicks)[] }>;

  /**
   * To install a Kubernetes 1-Click application on a cluster, send a POST request to `/v2/1-clicks/kubernetes`. The `addon_slugs` and `cluster_uuid` must be provided as body parameter in order to specify which 1-Click application(s) to install. To list all available 1-Click Kubernetes applications, send a request to `/v2/1-clicks?type=kubernetes`. 
   */
  oneClicksInstallKubernetes: (input: {
    /** An array of 1-Click Application slugs to be installed to the Kubernetes cluster. */
    addon_slugs: (string)[];
    /** A unique ID for the Kubernetes cluster to which the 1-Click Applications will be installed. */
    cluster_uuid: string;
  }) => Promise<{ message?: string }>;

  /**
   * To show information about the current user account, send a GET request to `/v2/account`.
   */
  accountGet: () => Promise<{ account?: Account }>;

  /**
   * To list all of the keys in your account, send a GET request to `/v2/account/keys`. The response will be a JSON object with a key set to `ssh_keys`. The value of this will be an array of ssh_key objects, each of which contains the standard ssh_key attributes.
   */
  sshKeysList: (input: {
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ ssh_keys?: (SshKeys)[] } & Pagination & Meta>;

  /**
   * To add a new SSH public key to your DigitalOcean account, send a POST request to `/v2/account/keys`. Set the `name` attribute to the name you wish to use and the `public_key` attribute to the full public key you are adding.
   */
  sshKeysCreate: (input: {
    /** The entire public key string that was uploaded. Embedded into the root user's `authorized_keys` file if you include this key during Droplet creation. */
    public_key: string;
    name: SshKeyName;
  }) => Promise<{ ssh_key?: SshKeys }>;

  /**
   * To get information about a key, send a GET request to `/v2/account/keys/$KEY_ID` or `/v2/account/keys/$KEY_FINGERPRINT`. The response will be a JSON object with the key `ssh_key` and value an ssh_key object which contains the standard ssh_key attributes.
   */
  sshKeysGet: (input: {
    /** Either the ID or the fingerprint of an existing SSH key. */
    ssh_key_identifier: SshKeyId | SshKeyFingerprint;
  }) => Promise<{ ssh_key?: SshKeys }>;

  /**
   * To update the name of an SSH key, send a PUT request to either `/v2/account/keys/$SSH_KEY_ID` or `/v2/account/keys/$SSH_KEY_FINGERPRINT`. Set the `name` attribute to the new name you want to use.
   */
  sshKeysUpdate: (input: {
    name?: SshKeyName;
    /** Either the ID or the fingerprint of an existing SSH key. */
    ssh_key_identifier: SshKeyId | SshKeyFingerprint;
  }) => Promise<{ ssh_key?: SshKeys }>;

  /**
   * To destroy a public SSH key that you have in your account, send a DELETE request to `/v2/account/keys/$KEY_ID` or `/v2/account/keys/$KEY_FINGERPRINT`. A 204 status will be returned, indicating that the action was successful and that the response body is empty.
   */
  sshKeysDelete: (input: {
    /** Either the ID or the fingerprint of an existing SSH key. */
    ssh_key_identifier: SshKeyId | SshKeyFingerprint;
  }) => Promise<undefined>;

  /**
   * This will be the entire list of actions taken on your account, so it will be quite large. As with any large collection returned by the API, the results will be paginated with only 20 on each page by default.
   */
  actionsList: (input: {
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ actions?: (Action)[] } & Pagination & Meta>;

  /**
   * To retrieve a specific action object, send a GET request to `/v2/actions/$ACTION_ID`.
   */
  actionsGet: (input: {
    /** A unique numeric ID that can be used to identify and reference an action. */
    action_id: number;
  }) => Promise<{ action?: Action }>;

  /**
   * To fetch details of all available Add-On Applications, send a GET request to `/v2/add-ons/apps`. 
   */
  addonsGetApp: () => Promise<{ apps?: (AddonsAppInfo)[] }>;

  /**
   * To find out what metadata is required for a specific add-on, send a GET request to `/v2/add-ons/apps/{app_slug}/metadata`. Metadata varies by application. 
   */
  addonsGetAppMetadata: (input: {
    /** The slug identifier for the application whose metadata is being requested. */
    app_slug: string;
  }) => Promise<{ metadata?: (AddonsAppMetadata)[] }>;

  /**
   * To fetch all Add-On Resources under your team, send a GET request to `/v2/add-ons/saas`. 
   */
  addonsList: () => Promise<{ resources?: (AddonsResource)[] }>;

  /**
   * To create an add-on resource, send a POST request to `/v2/add-ons/saas` with required parameters. Some add-ons require additional metadata to be provided in the request body. To find out what metadata is required for a specific add-on, send a GET request to `/v2/add-ons/apps/{app_slug}/metadata`. 
   */
  addonsCreate: (input: {
    /** The slug identifier for the application associated with the resource. */
    app_slug: string;
    /** The slug identifier for the plan associated with the resource. */
    plan_slug: string;
    /** The name of the addon resource. */
    name: string;
    /** Metadata associated with the resource, set by the user. Metadata expected varies per app, and can be verified with a GET request to "/v2/add-ons/apps/{app_slug}/metadata" */
    metadata: (AddonsResourceMetadata)[];
    /** ID of the droplet to be linked to this resource, if applicable. */
    linked_droplet_id?: number;
    /** UUID of the fleet/project to which this resource will belong. */
    fleet_uuid?: string;
  }) => Promise<{ resource?: AddonsResource }>;

  /**
   * To fetch details of a specific Add-On Resource, send a GET request to `/v2/add-ons/saas/{resource_uuid}`. Replace `{resource_uuid}` with the UUID of the resource you want to retrieve. 
   */
  addonsGet: (input: {
    /** The UUID of the add-on resource to retrieve. */
    resource_uuid: string;
  }) => Promise<{ resource?: AddonsResource }>;

  /**
   * To change the name of an Add-On Resource, send a PATCH request to `/v2/add-ons/saas/{resource_uuid}`. Replace `{resource_uuid}` with the UUID of the resource for which you want to change the name. 
   */
  addonsPatch: (input: {
    /** The new name for the add-on resource. */
    name: string;
    /** The UUID of the add-on resource to rename. */
    resource_uuid: string;
  }) => Promise<{ resource?: AddonsResource }>;

  /**
   * To delete an add-on resource, send a DELETE request to `/v2/add-ons/saas/{resource_uuid}` with the UUID of the resource to delete.  You cannot retrieve the resource after it has been deleted. The response indicates a request was sent to the 3rd party add-on provider to delete the resource. You will no longer be billed for this resource. 
   */
  addonsDelete: (input: {
    /** A unique identifier for the add-on resource. */
    resource_uuid: string;
  }) => Promise<undefined>;

  /**
   * To change the plan associated with an Add-On Resource, send a PATCH request to `/v2/add-ons/saas/{resource_uuid}/plan`. Replace `{resource_uuid}` with the UUID of the resource for which you want to change the plan. 
   */
  addonsPatchPlan: (input: {
    /** The slug identifier for the new plan to apply to the add-on resource. */
    plan_slug: string;
    /** The UUID of the add-on resource to update. */
    resource_uuid: string;
  }) => Promise<{ resource?: AddonsResource }>;

  /**
   * List all apps on your account. Information about the current active deployment as well as any in progress ones will also be included for each app.
   */
  appsList: (input: {
    /** Which 'page' of paginated results to return. */
    page?: number;
    /** Number of items returned per page */
    per_page?: number;
    /** Whether the project_id of listed apps should be fetched and included. */
    with_projects?: boolean;
  }) => Promise<AppsResponse>;

  /**
   * Create a new app by submitting an app specification. For documentation on app specifications (`AppSpec` objects), please refer to [the product documentation](https://docs.digitalocean.com/products/app-platform/reference/app-spec/).
   */
  appsCreate: (input: {
    spec: AppSpec;
    /** The ID of the project the app should be assigned to. If omitted, it will be assigned to your default project. <br><br>Requires `project:assign_resource` scope.  */
    project_id?: string;
    /** The content-type that should be used by the response. By default, the response will be `application/json`. `application/yaml` is also supported. */
    Accept?: "application/json" | "application/yaml";
    /** The content-type used for the request. By default, the requests are assumed to use `application/json`. `application/yaml` is also supported. */
    "Content-Type"?: "application/json" | "application/yaml";
  }, options?: { headers?: { Accept?: "application/json" | "application/yaml"; "Content-Type"?: "application/json" | "application/yaml" } }) => Promise<AppResponse>;

  /**
   * Retrieve details about an existing app by either its ID or name. To retrieve an app by its name, do not include an ID in the request path. Information about the current active deployment as well as any in progress ones will also be included in the response.
   */
  appsGet: (input: {
    /** The ID of the app */
    id: string;
    /** The name of the app to retrieve. */
    name?: string;
  }) => Promise<AppResponse>;

  /**
   * Update an existing app by submitting a new app specification. For documentation on app specifications (`AppSpec` objects), please refer to [the product documentation](https://docs.digitalocean.com/products/app-platform/reference/app-spec/).
   */
  appsUpdate: (input: {
    spec: AppSpec;
    /** Whether or not to update the source versions (for example fetching a new commit or image digest) of all components. By default (when this is false) only newly added sources will be updated to avoid changes like updating the scale of a component from also updating the respective code. */
    update_all_source_versions?: boolean;
    /** The ID of the app */
    id: string;
  }) => Promise<AppResponse>;

  /**
   * Delete an existing app. Once deleted, all active deployments will be permanently shut down and the app deleted. If needed, be sure to back up your app specification so that you may re-create it at a later time.
   */
  appsDelete: (input: {
    /** The ID of the app */
    id: string;
  }) => Promise<AppsDeleteAppResponse>;

  /**
   * Perform a rolling restart of all or specific components in an app.
   */
  appsRestart: (input: {
    components?: (string)[];
    /** The app ID */
    app_id: string;
  }) => Promise<AppsDeploymentResponse>;

  /**
   * Retrieve the logs of the active deployment if one exists. The response will include links to either real-time logs of an in-progress or active deployment or archived logs of a past deployment. Note log_type=BUILD logs will return logs associated with the current active deployment (being served). To view build logs associated with in-progress build, the query must explicitly reference the deployment id.
   */
  appsGetLogsActiveDeployment: (input: {
    /** The app ID */
    app_id: string;
    /** An optional component name. If set, logs will be limited to this component only. */
    component_name: string;
    /** Whether the logs should follow live updates. */
    follow?: boolean;
    /** The type of logs to retrieve - BUILD: Build-time logs - DEPLOY: Deploy-time logs - RUN: Live run-time logs - RUN_RESTARTED: Logs of crashed/restarted instances during runtime - AUTOSCALE_EVENT: Logs of an autoscaling event (requires event_id) */
    type: "UNSPECIFIED" | "BUILD" | "DEPLOY" | "RUN" | "RUN_RESTARTED" | "AUTOSCALE_EVENT";
    /** An optional time duration to wait if the underlying component instance is not immediately available. Default: `3m`. */
    pod_connection_timeout?: string;
  }) => Promise<AppsGetLogsResponse>;

  /**
   * Returns a websocket URL that allows sending/receiving console input and output to a component of the active deployment if one exists.
   */
  appsGetExecActiveDeployment: (input: {
    /** The app ID */
    app_id: string;
    /** An optional component name. If set, logs will be limited to this component only. */
    component_name: string;
    /** The name of the actively running ephemeral compute instance */
    instance_name?: string;
  }) => Promise<AppsGetExecResponse>;

  /**
   * Retrieve the list of running instances for a given application, including instance names and component types. Please note that these instances are ephemeral and may change over time. It is recommended not to make persistent changes or develop scripts that rely on their persistence.
   */
  appsGetInstances: (input: {
    /** The app ID */
    app_id: string;
  }) => Promise<AppInstances>;

  /**
   * List all deployments of an app.
   */
  appsListDeployments: (input: {
    /** The app ID */
    app_id: string;
    /** Which 'page' of paginated results to return. */
    page?: number;
    /** Number of items returned per page */
    per_page?: number;
    /** Optional. Filter deployments by deployment_type   - MANUAL: manual deployment   - DEPLOY_ON_PUSH: deployment triggered by a push to the app's repository   - MAINTENANCE: deployment for maintenance purposes   - MANUAL_ROLLBACK: manual revert to a previous deployment   - AUTO_ROLLBACK: automatic revert to a previous deployment   - UPDATE_DATABASE_TRUSTED_SOURCES: update database trusted sources   - AUTOSCALED: deployment that has been autoscaled */
    deployment_types?: ("MANUAL" | "DEPLOY_ON_PUSH" | "MAINTENANCE" | "MANUAL_ROLLBACK" | "AUTO_ROLLBACK" | "UPDATE_DATABASE_TRUSTED_SOURCES" | "AUTOSCALED")[];
  }) => Promise<AppsDeploymentsResponse>;

  /**
   * Creating an app deployment will pull the latest changes from your repository and schedule a new deployment for your app.
   */
  appsCreateDeployment: (input: {
    force_build?: boolean;
    /** The app ID */
    app_id: string;
  }) => Promise<AppsDeploymentResponse>;

  /**
   * Retrieve information about an app deployment.
   */
  appsGetDeployment: (input: {
    /** The app ID */
    app_id: string;
    /** The deployment ID */
    deployment_id: string;
  }) => Promise<AppsDeploymentResponse>;

  /**
   * Immediately cancel an in-progress deployment.
   */
  appsCancelDeployment: (input: {
    /** The app ID */
    app_id: string;
    /** The deployment ID */
    deployment_id: string;
  }) => Promise<AppsDeploymentResponse>;

  /**
   * Retrieve the logs of a past, in-progress, or active deployment. The response will include links to either real-time logs of an in-progress or active deployment or archived logs of a past deployment.
   */
  appsGetLogs: (input: {
    /** The app ID */
    app_id: string;
    /** The deployment ID */
    deployment_id: string;
    /** An optional component name. If set, logs will be limited to this component only. */
    component_name: string;
    /** Whether the logs should follow live updates. */
    follow?: boolean;
    /** The type of logs to retrieve - BUILD: Build-time logs - DEPLOY: Deploy-time logs - RUN: Live run-time logs - RUN_RESTARTED: Logs of crashed/restarted instances during runtime - AUTOSCALE_EVENT: Logs of an autoscaling event (requires event_id) */
    type: "UNSPECIFIED" | "BUILD" | "DEPLOY" | "RUN" | "RUN_RESTARTED" | "AUTOSCALE_EVENT";
    /** An optional time duration to wait if the underlying component instance is not immediately available. Default: `3m`. */
    pod_connection_timeout?: string;
  }) => Promise<AppsGetLogsResponse>;

  /**
   * Retrieve the logs of a past, in-progress, or active deployment. If a component name is specified, the logs will be limited to only that component. The response will include links to either real-time logs of an in-progress or active deployment or archived logs of a past deployment.
   */
  appsGetLogsAggregate: (input: {
    /** The app ID */
    app_id: string;
    /** The deployment ID */
    deployment_id: string;
    /** Whether the logs should follow live updates. */
    follow?: boolean;
    /** The type of logs to retrieve - BUILD: Build-time logs - DEPLOY: Deploy-time logs - RUN: Live run-time logs - RUN_RESTARTED: Logs of crashed/restarted instances during runtime - AUTOSCALE_EVENT: Logs of an autoscaling event (requires event_id) */
    type: "UNSPECIFIED" | "BUILD" | "DEPLOY" | "RUN" | "RUN_RESTARTED" | "AUTOSCALE_EVENT";
    /** An optional time duration to wait if the underlying component instance is not immediately available. Default: `3m`. */
    pod_connection_timeout?: string;
  }) => Promise<AppsGetLogsResponse>;

  /**
   * Returns a websocket URL that allows sending/receiving console input and output to a component of the specified deployment if one exists. Optionally, the instance_name parameter can be provided to retrieve the exec URL for a specific instance. Note that instances are ephemeral; therefore, we recommended to avoid making persistent changes or such scripting around them.
   */
  appsGetExec: (input: {
    /** The app ID */
    app_id: string;
    /** The deployment ID */
    deployment_id: string;
    /** An optional component name. If set, logs will be limited to this component only. */
    component_name: string;
    /** The name of the actively running ephemeral compute instance */
    instance_name?: string;
  }) => Promise<AppsGetExecResponse>;

  /**
   * Retrieve the logs of the active deployment if one exists. The response will include links to either real-time logs of an in-progress or active deployment or archived logs of a past deployment. Note log_type=BUILD logs will return logs associated with the current active deployment (being served). To view build logs associated with in-progress build, the query must explicitly reference the deployment id.
   */
  appsGetLogsActiveDeploymentAggregate: (input: {
    /** The app ID */
    app_id: string;
    /** Whether the logs should follow live updates. */
    follow?: boolean;
    /** The type of logs to retrieve - BUILD: Build-time logs - DEPLOY: Deploy-time logs - RUN: Live run-time logs - RUN_RESTARTED: Logs of crashed/restarted instances during runtime - AUTOSCALE_EVENT: Logs of an autoscaling event (requires event_id) */
    type: "UNSPECIFIED" | "BUILD" | "DEPLOY" | "RUN" | "RUN_RESTARTED" | "AUTOSCALE_EVENT";
    /** An optional time duration to wait if the underlying component instance is not immediately available. Default: `3m`. */
    pod_connection_timeout?: string;
  }) => Promise<AppsGetLogsResponse>;

  /**
   * List all job invocations for an app.
   */
  appsListJobInvocations: (input: {
    /** The app ID */
    app_id: string;
    /** The job names to list job invocations for. */
    job_names?: (Schema)[];
    /** The deployment ID */
    deployment_id?: string;
    /** Which 'page' of paginated results to return. */
    page?: number;
    /** Number of items returned per page */
    per_page?: number;
  }) => Promise<AppJobInvocations>;

  /**
   * Get a specific job invocation for an app.
   */
  appsGetJobInvocation: (input: {
    /** The app ID */
    app_id: string;
    /** The ID of the job invocation to retrieve. */
    job_invocation_id: string;
    /** The job name to list job invocations for. */
    job_name?: string;
  }) => Promise<AppJobInvocation>;

  /**
   * Cancel a specific job invocation for an app.
   */
  appsCancelJobInvocation: (input: {
    /** The app ID */
    app_id: string;
    /** The ID of the job invocation to retrieve. */
    job_invocation_id: string;
    /** The job name to list job invocations for. */
    job_name?: string;
  }) => Promise<AppJobInvocation>;

  /**
   * Retrieve the logs of a past, in-progress, or active deployment. If a component name is specified, the logs will be limited to only that component. If deployment is omitted the active deployment will be selected (if available). The response will include links to either real-time logs of an in-progress or active deployment or archived logs of a past deployment.
   */
  appsGetJobInvocationLogs: (input: {
    /** The app ID */
    app_id: string;
    /** The job name to list job invocations for. */
    job_name: string;
    /** The ID of the job invocation to retrieve. */
    job_invocation_id: string;
    /** The deployment ID */
    deployment_id?: string;
    /** Whether the logs should follow live updates. */
    follow?: boolean;
    /** The type of logs to retrieve */
    type: "JOB_INVOCATION";
    /** An optional time duration to wait if the underlying component instance is not immediately available. Default: `3m`. */
    pod_connection_timeout?: string;
    /** The number of lines from the end of the logs to retrieve. */
    tail_lines?: string;
  }) => Promise<AppsGetLogsResponse>;

  /**
   * List all events for an app, including deployments and autoscaling events.
   */
  appsListEvents: (input: {
    /** The app ID */
    app_id: string;
    /** Which 'page' of paginated results to return. */
    page?: number;
    /** Number of items returned per page */
    per_page?: number;
    /** Filter events by event type. */
    event_types?: ("UNKNOWN" | "DEPLOYMENT" | "AUTOSCALING")[];
  }) => Promise<AppEvents>;

  /**
   * Get a single event for an app.
   */
  appsGetEvent: (input: {
    /** The app ID */
    app_id: string;
    /** The event ID */
    event_id: string;
  }) => Promise<{ event?: AppEvent }>;

  /**
   * Cancel an in-progress autoscaling event.
   */
  appsCancelEvent: (input: {
    /** The app ID */
    app_id: string;
    /** The event ID */
    event_id: string;
  }) => Promise<{ event?: AppEvent }>;

  /**
   * Retrieve the logs of an autoscaling event for an app.
   */
  appsGetEventLogs: (input: {
    /** The app ID */
    app_id: string;
    /** The event ID */
    event_id: string;
    /** Whether the logs should follow live updates. */
    follow?: boolean;
    /** The type of logs to retrieve - BUILD: Build-time logs - DEPLOY: Deploy-time logs - RUN: Live run-time logs - RUN_RESTARTED: Logs of crashed/restarted instances during runtime - AUTOSCALE_EVENT: Logs of an autoscaling event (requires event_id) */
    type: "UNSPECIFIED" | "BUILD" | "DEPLOY" | "RUN" | "RUN_RESTARTED" | "AUTOSCALE_EVENT";
    /** An optional time duration to wait if the underlying component instance is not immediately available. Default: `3m`. */
    pod_connection_timeout?: string;
  }) => Promise<AppsGetLogsResponse>;

  /**
   * List all instance sizes for `service`, `worker`, and `job` components.
   */
  appsListInstanceSizes: () => Promise<AppsListInstanceSizesResponse>;

  /**
   * Retrieve information about a specific instance size for `service`, `worker`, and `job` components.
   */
  appsGetInstanceSize: (input: {
    /** The slug of the instance size */
    slug: string;
  }) => Promise<AppsGetInstanceSizeResponse>;

  /**
   * List all regions supported by App Platform.
   */
  appsListRegions: () => Promise<AppsListRegionsResponse>;

  /**
   * To propose and validate a spec for a new or existing app, send a POST request to the `/v2/apps/propose` endpoint. The request returns some information about the proposed app, including app cost and upgrade cost. If an existing app ID is specified, the app spec is treated as a proposed update to the existing app.
   */
  appsValidateAppSpec: (input: {
    spec: AppSpec;
    /** An optional ID of an existing app. If set, the spec will be treated as a proposed update to the specified app. The existing app is not modified using this method. */
    app_id?: string;
  }) => Promise<AppProposeResponse>;

  /**
   * List alerts associated to the app and any components. This includes configuration information about the alerts including emails, slack webhooks, and triggering events or conditions.
   */
  appsListAlerts: (input: {
    /** The app ID */
    app_id: string;
  }) => Promise<AppsListAlertsResponse>;

  /**
   * Updates the emails and slack webhook destinations for app alerts. Emails must be associated to a user with access to the app.
   */
  appsAssignAlertDestinations: (input: {
    emails?: (AppAlertEmail)[];
    slack_webhooks?: (AppAlertSlackWebhook)[];
    /** The app ID */
    app_id: string;
    /** The alert ID */
    alert_id: string;
  }) => Promise<AppsAlertResponse>;

  /**
   * Rollback an app to a previous deployment. A new deployment will be created to perform the rollback. The app will be pinned to the rollback deployment preventing any new deployments from being created, either manually or through Auto Deploy on Push webhooks. To resume deployments, the rollback must be either committed or reverted.  It is recommended to use the Validate App Rollback endpoint to double check if the rollback is valid and if there are any warnings. 
   */
  appsCreateRollback: (input: {
    /** The ID of the deployment to rollback to. */
    deployment_id?: string;
    /** Whether to skip pinning the rollback deployment. If false, the rollback deployment will be pinned and any new deployments including Auto Deploy on Push hooks will be disabled until the rollback is either manually committed or reverted via the CommitAppRollback or RevertAppRollback endpoints respectively. If true, the rollback will be immediately committed and the app will remain unpinned. */
    skip_pin?: boolean;
    /** The app ID */
    app_id: string;
  }) => Promise<AppsDeploymentResponse>;

  /**
   * Check whether an app can be rolled back to a specific deployment. This endpoint can also be used to check if there are any warnings or validation conditions that will cause the rollback to proceed under unideal circumstances. For example, if a component must be rebuilt as part of the rollback causing it to take longer than usual. 
   */
  appsValidateRollback: (input: {
    /** The ID of the deployment to rollback to. */
    deployment_id?: string;
    /** Whether to skip pinning the rollback deployment. If false, the rollback deployment will be pinned and any new deployments including Auto Deploy on Push hooks will be disabled until the rollback is either manually committed or reverted via the CommitAppRollback or RevertAppRollback endpoints respectively. If true, the rollback will be immediately committed and the app will remain unpinned. */
    skip_pin?: boolean;
    /** The app ID */
    app_id: string;
  }) => Promise<{ valid?: boolean; error?: unknown & AppRollbackValidationCondition; warnings?: (AppRollbackValidationCondition)[] }>;

  /**
   * Commit an app rollback. This action permanently applies the rollback and unpins the app to resume new deployments. 
   */
  appsCommitRollback: (input: {
    /** The app ID */
    app_id: string;
  }) => Promise<undefined>;

  /**
   * Revert an app rollback. This action reverts the active rollback by creating a new deployment from the latest app spec prior to the rollback and unpins the app to resume new deployments. 
   */
  appsRevertRollback: (input: {
    /** The app ID */
    app_id: string;
  }) => Promise<AppsDeploymentResponse>;

  /**
   * Retrieve daily bandwidth usage metrics for a single app.
   */
  appsGetMetricsBandwidthDaily: (input: {
    /** The app ID */
    app_id: string;
    /** Optional day to query. Only the date component of the timestamp will be considered. Default: yesterday. */
    date?: string;
  }) => Promise<AppMetricsBandwidthUsage>;

  /**
   * Retrieve daily bandwidth usage metrics for multiple apps.
   */
  appsListMetricsBandwidthDaily: (input: {
    /** A list of app IDs to query bandwidth metrics for. */
    app_ids: (string)[];
    /** Optional day to query. Only the date component of the timestamp will be considered. Default: yesterday. */
    date?: string;
  }) => Promise<AppMetricsBandwidthUsage>;

  /**
   * Retrieve information like health status, cpu and memory utilization of app components.
   */
  appsGetHealth: (input: {
    /** The app ID */
    app_id: string;
  }) => Promise<AppHealthResponse>;

  /**
   * To list all of the CDN endpoints available on your account, send a GET request to `/v2/cdn/endpoints`.
   */
  cdnListEndpoints: (input: {
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ endpoints?: (CdnEndpoint)[] } & Pagination & Meta>;

  /**
   * To create a new CDN endpoint, send a POST request to `/v2/cdn/endpoints`. The origin attribute must be set to the fully qualified domain name (FQDN) of a DigitalOcean Space. Optionally, the TTL may be configured by setting the `ttl` attribute.  A custom subdomain may be configured by specifying the `custom_domain` and `certificate_id` attributes. 
   */
  cdnCreateEndpoint: (input: {
    /** The fully qualified domain name (FQDN) for the origin server which provides the content for the CDN. This is currently restricted to a Space. */
    origin: string;
    /** The amount of time the content is cached by the CDN's edge servers in seconds. TTL must be one of 60, 600, 3600, 86400, or 604800. Defaults to 3600 (one hour) when excluded. */
    ttl?: 60 | 600 | 3600 | 86400 | 604800;
    /** The ID of a DigitalOcean managed TLS certificate used for SSL when a custom subdomain is provided. */
    certificate_id?: string;
    /** The fully qualified domain name (FQDN) of the custom subdomain used with the CDN endpoint. */
    custom_domain?: string;
  }) => Promise<{ endpoint?: CdnEndpoint }>;

  /**
   * To show information about an existing CDN endpoint, send a GET request to `/v2/cdn/endpoints/$ENDPOINT_ID`.
   */
  cdnGetEndpoint: (input: {
    /** A unique identifier for a CDN endpoint. */
    cdn_id: string;
  }) => Promise<{ endpoint?: CdnEndpoint }>;

  /**
   * To update the TTL, certificate ID, or the FQDN of the custom subdomain for an existing CDN endpoint, send a PUT request to `/v2/cdn/endpoints/$ENDPOINT_ID`. 
   */
  cdnUpdateEndpoints: (input: {
    /** The amount of time the content is cached by the CDN's edge servers in seconds. TTL must be one of 60, 600, 3600, 86400, or 604800. Defaults to 3600 (one hour) when excluded. */
    ttl?: 60 | 600 | 3600 | 86400 | 604800;
    /** The ID of a DigitalOcean managed TLS certificate used for SSL when a custom subdomain is provided. */
    certificate_id?: string;
    /** The fully qualified domain name (FQDN) of the custom subdomain used with the CDN endpoint. */
    custom_domain?: string;
    /** A unique identifier for a CDN endpoint. */
    cdn_id: string;
  }) => Promise<{ endpoint?: CdnEndpoint }>;

  /**
   * To delete a specific CDN endpoint, send a DELETE request to `/v2/cdn/endpoints/$ENDPOINT_ID`.  A status of 204 will be given. This indicates that the request was processed successfully, but that no response body is needed. 
   */
  cdnDeleteEndpoint: (input: {
    /** A unique identifier for a CDN endpoint. */
    cdn_id: string;
  }) => Promise<undefined>;

  /**
   * To purge cached content from a CDN endpoint, send a DELETE request to `/v2/cdn/endpoints/$ENDPOINT_ID/cache`. The body of the request should include a `files` attribute containing a list of cached file paths to be purged. A path may be for a single file or may contain a wildcard (`*`) to recursively purge all files under a directory. When only a wildcard is provided, all cached  files will be purged. There is a rate limit of 50 files per 20 seconds that can  be purged. CDN endpoints have a rate limit of 5 requests per 10 seconds.  Purging files using a wildcard path counts as a single request against the API's  rate limit. Two identical purge requests cannot be sent at the same time. 
   */
  cdnPurgeCache: (input: {
    /** An array of strings containing the path to the content to be purged from the CDN cache. */
    files: (string)[];
    /** A unique identifier for a CDN endpoint. */
    cdn_id: string;
  }) => Promise<undefined>;

  /**
   * To list all of the certificates available on your account, send a GET request to `/v2/certificates`.
   */
  certificatesList: (input: {
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
    /** Name of expected certificate */
    name?: string;
  }) => Promise<{ certificates?: (Certificate)[] } & Pagination & Meta>;

  /**
   * To upload new SSL certificate which you have previously generated, send a POST request to `/v2/certificates`.  When uploading a user-generated certificate, the `private_key`, `leaf_certificate`, and optionally the `certificate_chain` attributes should be provided. The type must be set to `custom`.  When using Let's Encrypt to create a certificate, the `dns_names` attribute must be provided, and the type must be set to `lets_encrypt`. 
   */
  certificatesCreate: (input: {
    body: CertificateRequestLetsEncrypt | CertificateRequestCustom;
  }) => Promise<{ certificate?: Certificate }>;

  /**
   * To show information about an existing certificate, send a GET request to `/v2/certificates/$CERTIFICATE_ID`.
   */
  certificatesGet: (input: {
    /** A unique identifier for a certificate. */
    certificate_id: string;
  }) => Promise<{ certificate?: Certificate }>;

  /**
   * To delete a specific certificate, send a DELETE request to `/v2/certificates/$CERTIFICATE_ID`. 
   */
  certificatesDelete: (input: {
    /** A unique identifier for a certificate. */
    certificate_id: string;
  }) => Promise<undefined>;

  /**
   * To retrieve the balances on a customer's account, send a GET request to `/v2/customers/my/balance`.
   */
  balanceGet: () => Promise<Balance>;

  /**
   * To retrieve a list of all billing history entries, send a GET request to `/v2/customers/my/billing_history`.
   */
  billingHistoryList: () => Promise<{ billing_history?: (BillingHistory)[] } & Pagination & MetaOptionalTotal>;

  /**
   * To retrieve a list of all invoices, send a GET request to `/v2/customers/my/invoices`.
   */
  invoicesList: (input: {
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ invoices?: (InvoicePreview)[]; invoice_preview?: InvoicePreview } & Pagination & Meta>;

  /**
   * To retrieve the invoice items for an invoice, send a GET request to `/v2/customers/my/invoices/$INVOICE_UUID`.
   */
  invoicesGetByUuid: (input: {
    /** UUID of the invoice */
    invoice_uuid: string;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ invoice_items?: (InvoiceItem)[] } & Pagination & Meta>;

  /**
   * To retrieve a CSV for an invoice, send a GET request to `/v2/customers/my/invoices/$INVOICE_UUID/csv`.
   */
  invoicesGetCsvByUuid: (input: {
    /** UUID of the invoice */
    invoice_uuid: string;
  }) => Promise<string>;

  /**
   * To retrieve a PDF for an invoice, send a GET request to `/v2/customers/my/invoices/$INVOICE_UUID/pdf`.
   */
  invoicesGetPdfByUuid: (input: {
    /** UUID of the invoice */
    invoice_uuid: string;
  }) => Promise<string>;

  /**
   * To retrieve a summary for an invoice, send a GET request to `/v2/customers/my/invoices/$INVOICE_UUID/summary`.
   */
  invoicesGetSummaryByUuid: (input: {
    /** UUID of the invoice */
    invoice_uuid: string;
  }) => Promise<InvoiceSummary>;

  /**
   *  This endpoint returns day-over-day changes in billing resource usage based on nightly invoice items, including total amount, region, SKU, and description for a specified date range. It is important to note that the daily resource usage may not reflect month-end billing totals when totaled for a given month as nightly invoice item estimates do not necessarily encompass all invoicing factors for the entire month.
   */
  billingInsightsList: (input: {
    /** URN of the customer account, can be a team (do:team:uuid) or an organization (do:teamgroup:uuid) */
    account_urn: string;
    /** Start date for billing insights in YYYY-MM-DD format */
    start_date: string;
    /** End date for billing insights in YYYY-MM-DD format. Must be within 31 days of start_date */
    end_date: string;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ data_points: (BillingDataPoint)[]; total_items: number; total_pages: number; current_page: number }>;

  /**
   * To list all of the options available for the offered database engines, send a GET request to `/v2/databases/options`. The result will be a JSON object with an `options` key.
   */
  databasesListOptions: () => Promise<Options>;

  /**
   * To list all of the database clusters available on your account, send a GET request to `/v2/databases`. To limit the results to database clusters with a specific tag, include the `tag_name` query parameter set to the name of the tag. For example, `/v2/databases?tag_name=$TAG_NAME`.  The result will be a JSON object with a `databases` key. This will be set to an array of database objects, each of which will contain the standard database attributes.  The embedded `connection` and `private_connection` objects will contain the information needed to access the database cluster. For multi-node clusters, the `standby_connection` and `standby_private_connection` objects will contain the information needed to connect to the cluster's standby node(s).  The embedded `maintenance_window` object will contain information about any scheduled maintenance for the database cluster.
   */
  databasesListClusters: (input: {
    /** Limits the results to database clusters with a specific tag.<br><br>Requires `tag:read` scope. */
    tag_name?: string;
  }) => Promise<{ databases?: (DatabaseClusterRead)[] }>;

  /**
   * To create a database cluster, send a POST request to `/v2/databases`. To see a list  of options for each engine, such as available regions, size slugs, and versions, send a GET request to the `/v2/databases/options` endpoint. The available sizes for  the `storage_size_mib` field depends on the cluster's size. To see a list of available sizes, see [Managed Database Pricing](https://www.digitalocean.com/pricing/managed-databases).  The create response returns a JSON object with a key called `database`. The value of this is an object that contains the standard attributes associated with a database cluster. The initial value of the database cluster's `status` attribute is `creating`. When the cluster is ready to receive traffic, this changes to `online`.  The embedded `connection` and `private_connection` objects contains the information needed to access the database cluster. For multi-node clusters, the `standby_connection` and `standby_private_connection` objects contain the information needed to connect to the cluster's standby node(s).  DigitalOcean managed PostgreSQL and MySQL database clusters take automated daily backups. To create a new database cluster based on a backup of an existing cluster, send a POST request to `/v2/databases`. In addition to the standard database cluster attributes, the JSON body must include a key named `backup_restore` with the name of the original database cluster and the timestamp of the backup to be restored. Creating a database from a backup is the same as forking a database in the control panel.  PostgreSQL and MySQL Advanced Edition clusters can be provisioned by setting `engine` to `advanced_pg` or `advanced_mysql`. Advanced Edition clusters are currently in public preview and target highly available workloads. `advanced_pg` supports 1-, 2-, and 3-node deployments; `advanced_mysql` only supports 1- and 3-node deployments. See the [PostgreSQL Advanced Edition](https://docs.digitalocean.com/products/databases/postgresql/how-to/use-advanced-edition-clusters/) and [MySQL Advanced Edition](https://docs.digitalocean.com/products/databases/mysql/how-to/use-advanced-edition-clusters/) documentation for the feature differences vs. Standard Edition and current preview limitations.  Note: Caching cluster creates are no longer supported as of 2025-04-30T00:00:00Z. Backups are also not supported for Caching or Valkey clusters.
   */
  databasesCreateCluster: (input: {
    /** A unique, human-readable name referring to a database cluster. */
    name: string;
    /** A slug representing the database engine used for the cluster. The possible values are: "pg" for PostgreSQL, "mysql" for MySQL, "redis" for Caching, "mongodb" for MongoDB, "kafka" for Kafka, "opensearch" for OpenSearch, "valkey" for Valkey, "advanced_pg" for PostgreSQL Advanced Edition, and "advanced_mysql" for MySQL Advanced Edition. Advanced Edition engines are currently in public preview. */
    engine: "pg" | "mysql" | "redis" | "valkey" | "mongodb" | "kafka" | "opensearch" | "advanced_pg" | "advanced_mysql";
    /** A string representing the version of the database engine in use for the cluster. */
    version?: string;
    /** The number of nodes in the database cluster. */
    num_nodes: number;
    /** The slug identifier representing the size of the nodes in the database cluster. */
    size: string;
    /** The slug identifier for the region where the database cluster is located. */
    region: string;
    /** A string specifying the UUID of the VPC to which the database cluster will be assigned. If excluded, the cluster when creating a new database cluster, it will be assigned to your account's default VPC for the region. <br><br>Requires `vpc:read` scope. */
    private_network_uuid?: string;
    /** An array of tags (as strings) to apply to the database cluster. <br><br>Requires `tag:create` scope. */
    tags?: (string)[] | null;
    /** The connection details for OpenSearch dashboard.  */
    ui_connection?: OpensearchConnection & unknown;
    /** The connection details for Schema Registry. */
    schema_registry_connection?: SchemaRegistryConnection & unknown;
    connection?: DatabaseConnection & unknown;
    private_connection?: DatabaseConnection & unknown;
    standby_connection?: DatabaseConnection & unknown;
    standby_private_connection?: DatabaseConnection & unknown;
    maintenance_window?: DatabaseMaintenanceWindow & unknown;
    /** The ID of the project that the database cluster is assigned to. If excluded when creating a new database cluster, it will be assigned to your default project.<br><br>Requires `project:assign_resource` scope. */
    project_id?: string;
    rules?: (FirewallRule)[];
    /** Additional storage added to the cluster, in MiB. If null, no additional storage is added to the cluster, beyond what is provided as a base amount from the 'size' and any previously added additional storage. */
    storage_size_mib?: number;
    /** Autoscaling configuration for the database cluster. Currently only supports storage autoscaling. If null, autoscaling is not configured for the cluster. */
    autoscale?: DatabaseAutoscaleParams;
    do_settings?: DoSettings & unknown;
    backup_restore?: DatabaseBackup;
  }) => Promise<{ database: DatabaseClusterRead }>;

  /**
   * To show information about an existing database cluster, send a GET request to `/v2/databases/$DATABASE_ID`.  The response will be a JSON object with a database key. This will be set to an object containing the standard database cluster attributes.  The embedded `connection` and `private_connection` objects will contain the information needed to access the database cluster. For multi-node clusters, the `standby_connection` and `standby_private_connection` objects contain the information needed to connect to the cluster's standby node(s).  The embedded maintenance_window object will contain information about any scheduled maintenance for the database cluster.
   */
  databasesGetCluster: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<{ database: DatabaseClusterRead }>;

  /**
   * To destroy a specific database, send a DELETE request to `/v2/databases/$DATABASE_ID`. A status of 204 will be given. This indicates that the request was processed successfully, but that no response body is needed.
   */
  databasesDestroyCluster: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<undefined>;

  /**
   * Shows configuration parameters for an existing database cluster by sending a GET request to `/v2/databases/$DATABASE_ID/config`. The response is a JSON object with a `config` key, which is set to an object containing any database configuration parameters. 
   */
  databasesGetConfig: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<{ config: MysqlAdvancedConfig | PostgresAdvancedConfig | RedisAdvancedConfig | ValkeyAdvancedConfig | KafkaAdvancedConfig | OpensearchAdvancedConfig | MongoAdvancedConfig }>;

  /**
   * To update the configuration for an existing database cluster, send a PATCH request to `/v2/databases/$DATABASE_ID/config`. 
   */
  databasesPatchConfig: (input: {
    config?: MysqlAdvancedConfig | PostgresAdvancedConfig | RedisAdvancedConfig | ValkeyAdvancedConfig | MongoAdvancedConfig | KafkaAdvancedConfig | OpensearchAdvancedConfig;
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<undefined>;

  /**
   * To retrieve the public certificate used to secure the connection to the database cluster send a GET request to `/v2/databases/$DATABASE_ID/ca`.  The response will be a JSON object with a `ca` key. This will be set to an object containing the base64 encoding of the public key certificate. 
   */
  databasesGetCa: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<{ ca: Ca }>;

  /**
   * To retrieve the status of the most recent online migration, send a GET request to `/v2/databases/$DATABASE_ID/online-migration`. 
   */
  databasesGetMigrationStatus: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<OnlineMigration>;

  /**
   * To start an online migration, send a PUT request to `/v2/databases/$DATABASE_ID/online-migration` endpoint. Migrating a cluster establishes a connection with an existing cluster and replicates its contents to the target cluster. Online migration is only available for MySQL, PostgreSQL, Caching, and Valkey clusters. If the existing database is continuously being written to,  the migration process will continue for up to two weeks unless it is manually stopped. Online migration is only available for [MySQL](https://docs.digitalocean.com/products/databases/mysql/how-to/migrate/#:~:text=To%20migrate%20a%20MySQL%20database,then%20select%20Set%20Up%20Migration),  [PostgreSQL](https://docs.digitalocean.com/products/databases/postgresql/how-to/migrate/),  [Caching](https://docs.digitalocean.com/products/databases/redis/how-to/migrate/), and [Valkey](https://docs.digitalocean.com/products/databases/valkey/how-to/migrate/) clusters. 
   */
  databasesUpdateOnlineMigration: (input: {
    source: { host?: string; port?: number; dbname?: string; username?: string; password?: string };
    /** Enables SSL encryption when connecting to the source database. */
    disable_ssl?: boolean;
    /** List of databases that should be ignored during migration. */
    ignore_dbs?: (string)[];
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<OnlineMigration>;

  /**
   * To stop an online migration, send a DELETE request to `/v2/databases/$DATABASE_ID/online-migration/$MIGRATION_ID`.  A status of 204 will be given. This indicates that the request was processed successfully, but that no response body is needed. 
   */
  databasesDeleteOnlineMigration: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
    /** A unique identifier assigned to the online migration. */
    migration_id: string;
  }) => Promise<undefined>;

  /**
   * To migrate a database cluster to a new region, send a `PUT` request to `/v2/databases/$DATABASE_ID/migrate`. The body of the request must specify a `region` attribute.  A successful request will receive a 202 Accepted status code with no body in response. Querying the database cluster will show that its `status` attribute will now be set to `migrating`. This will transition back to `online` when the migration has completed. 
   */
  databasesUpdateRegion: (input: {
    /** A slug identifier for the region to which the database cluster will be migrated. */
    region: string;
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<undefined>;

  /**
   * To resize a database cluster, send a PUT request to `/v2/databases/$DATABASE_ID/resize`. The body of the request must specify both the size and num_nodes attributes. A successful request will receive a 202 Accepted status code with no body in response. Querying the database cluster will show that its status attribute will now be set to resizing. This will transition back to online when the resize operation has completed.
   */
  databasesUpdateClusterSize: (input: {
    /** A slug identifier representing desired the size of the nodes in the database cluster. */
    size: string;
    /** The number of nodes in the database cluster. Valid values are are 1-3. In addition to the primary node, up to two standby nodes may be added for highly available configurations. */
    num_nodes: number;
    /** Additional storage added to the cluster, in MiB. If null, no additional storage is added to the cluster, beyond what is provided as a base amount from the 'size' and any previously added additional storage. */
    storage_size_mib?: number;
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<undefined>;

  /**
   * To list all of a database cluster's firewall rules (known as "trusted sources" in the control panel), send a GET request to `/v2/databases/$DATABASE_ID/firewall`. The result will be a JSON object with a `rules` key.
   */
  databasesListFirewallRules: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<{ rules?: (FirewallRule)[] }>;

  /**
   * To update a database cluster's firewall rules (known as "trusted sources" in the control panel), send a PUT request to `/v2/databases/$DATABASE_ID/firewall` specifying which resources should be able to open connections to the database. You may limit connections to specific Droplets, Kubernetes clusters, or IP addresses. When a tag is provided, any Droplet or Kubernetes node with that tag applied to it will have access. The firewall is limited to 100 rules (or trusted sources). You cannot add IPv6 addresses as trusted sources. For additional limits, see your database engine's limits page. When possible, we recommend [placing your databases into a VPC network](https://docs.digitalocean.com/products/networking/vpc/) to limit access to them instead of using a firewall. A successful request returns a 204 status code with no content.
   */
  databasesUpdateFirewallRules: (input: {
    rules?: (FirewallRule)[];
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<undefined>;

  /**
   * To retrieve the DigitalOcean-specific settings for a database cluster, send a GET request to `/v2/databases/$DATABASE_ID/do_settings`. The response will include the current `service_cnames` configuration.
   */
  databasesGetDoSettings: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<{ do_settings: DoSettings }>;

  /**
   * To update the DigitalOcean-specific settings for a database cluster, send a PUT request to `/v2/databases/$DATABASE_ID/do_settings`. Currently, the only supported setting is `service_cnames`, which allows you to specify custom DNS names (CNAMEs) to be included in the TLS certificate Subject Alternative Names (SANs) for the database cluster nodes. This enables TLS verification when connecting via a custom hostname. After updating, the database nodes will be replaced to apply the new certificate. This process is performed as a rolling replacement and does not cause downtime. To clear all custom CNAMEs, send an empty array or omit the field.
   */
  databasesUpdateDoSettings: (input: {
    do_settings: DoSettings;
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<undefined>;

  /**
   * To configure the window when automatic maintenance should be performed for a database cluster, send a PUT request to `/v2/databases/$DATABASE_ID/maintenance`. A successful request will receive a 204 No Content status code with no body in response.
   */
  databasesUpdateMaintenanceWindow: (input: {
    /** The day of the week on which to apply maintenance updates. */
    day: string;
    /** The hour in UTC at which maintenance updates will be applied in 24 hour format. */
    hour: string;
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<undefined>;

  /**
   * To start the installation of updates for a database cluster, send a PUT request to `/v2/databases/$DATABASE_ID/install_update`. A successful request will receive a 204 No Content status code with no body in response.
   */
  databasesInstallUpdate: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<undefined>;

  /**
   * To list all of the available backups of a PostgreSQL or MySQL database cluster, send a GET request to `/v2/databases/$DATABASE_ID/backups`. **Note**: Backups are not supported for Caching or Valkey clusters. The result will be a JSON object with a `backups key`. This will be set to an array of backup objects, each of which will contain the size of the backup and the timestamp at which it was created.
   */
  databasesListBackups: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<{ backups: (Backup)[]; scheduled_backup_time?: { backup_hour?: number; backup_minute?: number; backup_interval_hours?: number }; backup_progress?: string }>;

  /**
   * To list all of the read-only replicas associated with a database cluster, send a GET request to `/v2/databases/$DATABASE_ID/replicas`.  **Note**: Read-only replicas are not supported for Caching or Valkey clusters.  The result will be a JSON object with a `replicas` key. This will be set to an array of database replica objects, each of which will contain the standard database replica attributes.
   */
  databasesListReplicas: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<{ replicas?: (DatabaseReplicaRead)[] }>;

  /**
   * To create a read-only replica for a PostgreSQL or MySQL database cluster, send a POST request to `/v2/databases/$DATABASE_ID/replicas` specifying the name it should be given, the size of the node to be used, and the region where it will be located.  **Note**: Read-only replicas are not supported for Caching or Valkey clusters.  The response will be a JSON object with a key called `replica`. The value of this will be an object that contains the standard attributes associated with a database replica. The initial value of the read-only replica's `status` attribute will be `forking`. When the replica is ready to receive traffic, this will transition to `active`.
   */
  databasesCreateReplica: (input: {
    /** The name to give the read-only replicating */
    name: string;
    /** A slug identifier for the region where the read-only replica will be located. If excluded, the replica will be placed in the same region as the cluster. */
    region?: string;
    /** A slug identifier representing the size of the node for the read-only replica. The size of the replica must be at least as large as the node size for the database cluster from which it is replicating. */
    size: string;
    /** A flat array of tag names as strings to apply to the read-only replica after it is created. Tag names can either be existing or new tags. <br><br>Requires `tag:create` scope. */
    tags?: (string)[];
    /** A string specifying the UUID of the VPC to which the read-only replica will be assigned. If excluded, the replica will be assigned to your account's default VPC for the region. <br><br>Requires `vpc:read` scope. */
    private_network_uuid?: string;
    connection?: unknown & DatabaseConnection;
    private_connection?: unknown & DatabaseConnection;
    /** Additional storage added to the cluster, in MiB. If null, no additional storage is added to the cluster, beyond what is provided as a base amount from the 'size' and any previously added additional storage. */
    storage_size_mib?: number;
    do_settings?: DoSettings & unknown;
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<{ replica?: DatabaseReplicaRead }>;

  /**
   * To list all of the cluster events, send a GET request to `/v2/databases/$DATABASE_ID/events`.  The result will be a JSON object with a `events` key. 
   */
  databasesListEventsLogs: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<{ events?: (EventsLogs)[] }>;

  /**
   * To show information about an existing database replica, send a GET request to `/v2/databases/$DATABASE_ID/replicas/$REPLICA_NAME`.  **Note**: Read-only replicas are not supported for Caching or Valkey clusters.  The response will be a JSON object with a `replica key`. This will be set to an object containing the standard database replica attributes.
   */
  databasesGetReplica: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
    /** The name of the database replica. */
    replica_name: string;
  }) => Promise<{ replica?: DatabaseReplicaRead }>;

  /**
   * To destroy a specific read-only replica, send a DELETE request to `/v2/databases/$DATABASE_ID/replicas/$REPLICA_NAME`.  **Note**: Read-only replicas are not supported for Caching or Valkey clusters.  A status of 204 will be given. This indicates that the request was processed successfully, but that no response body is needed.
   */
  databasesDestroyReplica: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
    /** The name of the database replica. */
    replica_name: string;
  }) => Promise<undefined>;

  /**
   * To promote a specific read-only replica, send a PUT request to `/v2/databases/$DATABASE_ID/replicas/$REPLICA_NAME/promote`.  **Note**: Read-only replicas are not supported for Caching or Valkey clusters.  A status of 204 will be given. This indicates that the request was processed successfully, but that no response body is needed.
   */
  databasesPromoteReplica: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
    /** The name of the database replica. */
    replica_name: string;
  }) => Promise<undefined>;

  /**
   * To list all of the users for your database cluster, send a GET request to `/v2/databases/$DATABASE_ID/users`.  Note: User management is not supported for Caching or Valkey clusters.  The result will be a JSON object with a `users` key. This will be set to an array of database user objects, each of which will contain the standard database user attributes. User passwords will not show without the `database:view_credentials` scope.  For MySQL clusters, additional options will be contained in the mysql_settings object.  For PostgreSQL clusters, additional options will be contained in the `settings` object (for example, `pg_allow_replication`).  For Kafka clusters, additional options will be contained in the `settings` object.  For MongoDB clusters, additional information will be contained in the mongo_user_settings object 
   */
  databasesListUsers: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<{ users?: (DatabaseUser)[] }>;

  /**
   * To add a new database user, send a POST request to `/v2/databases/$DATABASE_ID/users` with the desired username.  Note: User management is not supported for Caching or Valkey clusters.  When adding a user to a MySQL cluster, additional options can be configured in the `mysql_settings` object.  When adding a user to a PostgreSQL cluster, additional options can be configured in the `settings` object (for example, `pg_allow_replication`). When `pg_allow_replication` is omitted, it defaults to `false`.  When adding a user to a Kafka cluster, additional options can be configured in the `settings` object.  When adding a user to a MongoDB cluster, additional options can be configured in the `settings.mongo_user_settings` object.  The response will be a JSON object with a key called `user`. The value of this will be an object that contains the standard attributes associated with a database user including its randomly generated password. 
   */
  databasesAddUser: (input: {
    /** The name of a database user. */
    name: string;
    mysql_settings?: MysqlSettings;
    settings?: UserSettings;
    /** (To be deprecated: use settings.mongo_user_settings.role instead for access controls to MongoDB databases).  For MongoDB clusters, set to `true` to create a read-only user. This option is not currently supported for other database engines.              */
    readonly?: boolean;
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<{ user: DatabaseUser }>;

  /**
   * To show information about an existing database user, send a GET request to `/v2/databases/$DATABASE_ID/users/$USERNAME`.  Note: User management is not supported for Caching or Valkey clusters.  The response will be a JSON object with a `user` key. This will be set to an object containing the standard database user attributes. The user's password will not show up unless the `database:view_credentials` scope is present.  For MySQL clusters, additional options will be contained in the `mysql_settings` object.  For PostgreSQL clusters, additional options will be contained in the `settings` object (for example, `pg_allow_replication`).  For Kafka clusters, additional options will be contained in the `settings` object.  For MongoDB clusters, additional information will be contained in the mongo_user_settings object 
   */
  databasesGetUser: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
    /** The name of the database user. */
    username: string;
  }) => Promise<{ user: DatabaseUser }>;

  /**
   * To update an existing database user, send a PUT request to `/v2/databases/$DATABASE_ID/users/$USERNAME` with the desired settings.  **Note**: only `settings` can be updated via this type of request. If you wish to change the name of a user, you must recreate a new user.  For PostgreSQL clusters, you can update `settings.pg_allow_replication` to enable or disable replication privileges for the user. When omitted, the value defaults to `false`.  For Kafka and OpenSearch clusters, additional options can be configured in the `settings` object (for example, topic or index ACLs).  The response will be a JSON object with a key called `user`. The value of this will be an object that contains the name of the updated database user, along with the `settings` object that has been updated. 
   */
  databasesUpdateUser: (input: {
    settings: UserSettings;
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
    /** The name of the database user. */
    username: string;
  }) => Promise<{ user: DatabaseUser }>;

  /**
   * To remove a specific database user, send a DELETE request to `/v2/databases/$DATABASE_ID/users/$USERNAME`.  A status of 204 will be given. This indicates that the request was processed successfully, but that no response body is needed.  Note: User management is not supported for Caching or Valkey clusters. 
   */
  databasesDeleteUser: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
    /** The name of the database user. */
    username: string;
  }) => Promise<undefined>;

  /**
   * To reset the password for a database user, send a POST request to `/v2/databases/$DATABASE_ID/users/$USERNAME/reset_auth`.  For `mysql` databases, the authentication method can be specifying by including a key in the JSON body called `mysql_settings` with the `auth_plugin` value specified.  The response will be a JSON object with a `user` key. This will be set to an object containing the standard database user attributes. 
   */
  databasesResetAuth: (input: {
    mysql_settings?: MysqlSettings;
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
    /** The name of the database user. */
    username: string;
  }) => Promise<{ user: DatabaseUser }>;

  /**
   * To list all of the databases in a clusters, send a GET request to `/v2/databases/$DATABASE_ID/dbs`.  The result will be a JSON object with a `dbs` key. This will be set to an array of database objects, each of which will contain the standard database attributes.  Note: Database management is not supported for Caching or Valkey clusters. 
   */
  databasesList: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<{ dbs?: (Database)[] }>;

  /**
   * To add a new database to an existing cluster, send a POST request to `/v2/databases/$DATABASE_ID/dbs`.  Note: Database management is not supported for Caching or Valkey clusters.  The response will be a JSON object with a key called `db`. The value of this will be an object that contains the standard attributes associated with a database. 
   */
  databasesAdd: (input: {
    /** The name of the database. */
    name: string;
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<{ db: Database }>;

  /**
   * To show information about an existing database cluster, send a GET request to `/v2/databases/$DATABASE_ID/dbs/$DB_NAME`.  Note: Database management is not supported for Caching or Valkey clusters.  The response will be a JSON object with a `db` key. This will be set to an object containing the standard database attributes. 
   */
  databasesGet: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
    /** The name of the database. */
    database_name: string;
  }) => Promise<{ db: Database }>;

  /**
   * To delete a specific database, send a DELETE request to `/v2/databases/$DATABASE_ID/dbs/$DB_NAME`.  A status of 204 will be given. This indicates that the request was processed successfully, but that no response body is needed.  Note: Database management is not supported for Caching or Valkey clusters. 
   */
  databasesDelete: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
    /** The name of the database. */
    database_name: string;
  }) => Promise<undefined>;

  /**
   * To list all of the connection pools available to a PostgreSQL database cluster, send a GET request to `/v2/databases/$DATABASE_ID/pools`. The result will be a JSON object with a `pools` key. This will be set to an array of connection pool objects.
   */
  databasesListConnectionPools: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<ConnectionPools>;

  /**
   * For PostgreSQL database clusters, connection pools can be used to allow a database to share its idle connections. The popular PostgreSQL connection pooling utility PgBouncer is used to provide this service. [See here for more information](https://docs.digitalocean.com/products/databases/postgresql/how-to/manage-connection-pools/) about how and why to use PgBouncer connection pooling including details about the available transaction modes.  To add a new connection pool to a PostgreSQL database cluster, send a POST request to `/v2/databases/$DATABASE_ID/pools` specifying a name for the pool, the user to connect with, the database to connect to, as well as its desired size and transaction mode. 
   */
  databasesAddConnectionPool: (input: {
    /** A unique name for the connection pool. Must be between 3 and 60 characters. */
    name: string;
    /** The PGBouncer transaction mode for the connection pool. The allowed values are session, transaction, and statement. */
    mode: string;
    /** The desired size of the PGBouncer connection pool. The maximum allowed size is determined by the size of the cluster's primary node. 25 backend server connections are allowed for every 1GB of RAM. Three are reserved for maintenance. For example, a primary node with 1 GB of RAM allows for a maximum of 22 backend server connections while one with 4 GB would allow for 97. Note that these are shared across all connection pools in a cluster. */
    size: number;
    /** The database for use with the connection pool. */
    db: string;
    /** The name of the user for use with the connection pool. When excluded, all sessions connect to the database as the inbound user. */
    user?: string;
    connection?: DatabaseConnection & unknown;
    private_connection?: DatabaseConnection & unknown;
    standby_connection?: DatabaseConnection & unknown;
    standby_private_connection?: DatabaseConnection & unknown;
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<{ pool: ConnectionPool }>;

  /**
   * To show information about an existing connection pool for a PostgreSQL database cluster, send a GET request to `/v2/databases/$DATABASE_ID/pools/$POOL_NAME`. The response will be a JSON object with a `pool` key.
   */
  databasesGetConnectionPool: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
    /** The name used to identify the connection pool. */
    pool_name: string;
  }) => Promise<{ pool: ConnectionPool }>;

  /**
   * To update a connection pool for a PostgreSQL database cluster, send a PUT request to  `/v2/databases/$DATABASE_ID/pools/$POOL_NAME`.
   */
  databasesUpdateConnectionPool: (input: {
    /** The PGBouncer transaction mode for the connection pool. The allowed values are session, transaction, and statement. */
    mode: string;
    /** The desired size of the PGBouncer connection pool. The maximum allowed size is determined by the size of the cluster's primary node. 25 backend server connections are allowed for every 1GB of RAM. Three are reserved for maintenance. For example, a primary node with 1 GB of RAM allows for a maximum of 22 backend server connections while one with 4 GB would allow for 97. Note that these are shared across all connection pools in a cluster. */
    size: number;
    /** The database for use with the connection pool. */
    db: string;
    /** The name of the user for use with the connection pool. When excluded, all sessions connect to the database as the inbound user. */
    user?: string;
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
    /** The name used to identify the connection pool. */
    pool_name: string;
  }) => Promise<undefined>;

  /**
   * To delete a specific connection pool for a PostgreSQL database cluster, send a DELETE request to `/v2/databases/$DATABASE_ID/pools/$POOL_NAME`.  A status of 204 will be given. This indicates that the request was processed successfully, but that no response body is needed. 
   */
  databasesDeleteConnectionPool: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
    /** The name used to identify the connection pool. */
    pool_name: string;
  }) => Promise<undefined>;

  /**
   * To retrieve the configured eviction policy for an existing Caching or Valkey cluster, send a GET request to `/v2/databases/$DATABASE_ID/eviction_policy`. The response will be a JSON object with an `eviction_policy` key. This will be set to a string representing the eviction policy.
   */
  databasesGetEvictionPolicy: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<{ eviction_policy: EvictionPolicyModel }>;

  /**
   * To configure an eviction policy for an existing Caching or Valkey cluster, send a PUT request to `/v2/databases/$DATABASE_ID/eviction_policy` specifying the desired policy.
   */
  databasesUpdateEvictionPolicy: (input: {
    eviction_policy: EvictionPolicyModel;
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<undefined>;

  /**
   * To retrieve the configured SQL modes for an existing MySQL cluster, send a GET request to `/v2/databases/$DATABASE_ID/sql_mode`. The response will be a JSON object with a `sql_mode` key. This will be set to a string representing the configured SQL modes.
   */
  databasesGetSqlMode: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<SqlMode>;

  /**
   * To configure the SQL modes for an existing MySQL cluster, send a PUT request to `/v2/databases/$DATABASE_ID/sql_mode` specifying the desired modes. See the official MySQL 8 documentation for a [full list of supported SQL modes](https://dev.mysql.com/doc/refman/8.0/en/sql-mode.html#sql-mode-full). A successful request will receive a 204 No Content status code with no body in response.
   */
  databasesUpdateSqlMode: (input: {
    /** A string specifying the configured SQL modes for the MySQL cluster. */
    sql_mode: string;
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<undefined>;

  /**
   * To upgrade the major version of a database, send a PUT request to `/v2/databases/$DATABASE_ID/upgrade`, specifying the target version. A successful request will receive a 204 No Content status code with no body in response.
   */
  databasesUpdateMajorVersion: (input: {
    version?: Version;
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<undefined>;

  /**
   * To retrieve the autoscale configuration for an existing database cluster, send a GET request to `/v2/databases/$DATABASE_ID/autoscale`. The response will be a JSON object with autoscaling configuration details.
   */
  databasesGetAutoscale: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<{ autoscale?: DatabaseAutoscaleParams }>;

  /**
   * To configure autoscale settings for an existing database cluster, send a PUT request to `/v2/databases/$DATABASE_ID/autoscale`, specifying the autoscale configuration. A successful request will receive a 204 No Content status code with no body in response.
   */
  databasesUpdateAutoscale: (input: {
    storage?: DatabaseStorageAutoscaleParams & unknown;
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<undefined>;

  /**
   * To list all of a Kafka cluster's topics, send a GET request to `/v2/databases/$DATABASE_ID/topics`.  The result will be a JSON object with a `topics` key. 
   */
  databasesListKafkaTopics: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<{ topics?: (KafkaTopic)[] }>;

  /**
   * To create a topic attached to a Kafka cluster, send a POST request to `/v2/databases/$DATABASE_ID/topics`.  The result will be a JSON object with a `topic` key. 
   */
  databasesCreateKafkaTopic: (input: {
    /** The name of the Kafka topic. */
    name: string;
    /** The number of nodes to replicate data across the cluster. */
    replication_factor?: number;
    /** The number of partitions available for the topic. On update, this value can only be increased. */
    partition_count?: number;
    config?: KafkaTopicConfig;
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<{ topic?: KafkaTopicVerbose }>;

  /**
   * To retrieve a given topic by name from the set of a Kafka cluster's topics, send a GET request to `/v2/databases/$DATABASE_ID/topics/$TOPIC_NAME`.  The result will be a JSON object with a `topic` key. 
   */
  databasesGetKafkaTopic: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
    /** The name used to identify the Kafka topic. */
    topic_name: string;
  }) => Promise<{ topic?: KafkaTopicVerbose }>;

  /**
   * To update a topic attached to a Kafka cluster, send a PUT request to `/v2/databases/$DATABASE_ID/topics/$TOPIC_NAME`.  The result will be a JSON object with a `topic` key. 
   */
  databasesUpdateKafkaTopic: (input: {
    /** The number of nodes to replicate data across the cluster. */
    replication_factor?: number;
    /** The number of partitions available for the topic. On update, this value can only be increased. */
    partition_count?: number;
    config?: KafkaTopicConfig;
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
    /** The name used to identify the Kafka topic. */
    topic_name: string;
  }) => Promise<{ topic?: KafkaTopicVerbose }>;

  /**
   * To delete a single topic within a Kafka cluster, send a DELETE request to `/v2/databases/$DATABASE_ID/topics/$TOPIC_NAME`.  A status of 204 will be given. This indicates that the request was processed successfully, but that no response body is needed. 
   */
  databasesDeleteKafkaTopic: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
    /** The name used to identify the Kafka topic. */
    topic_name: string;
  }) => Promise<undefined>;

  /**
   * To list logsinks for a database cluster, send a GET request to `/v2/databases/$DATABASE_ID/logsink`. 
   */
  databasesListLogsink: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<{ sinks?: (LogsinkSchema)[] }>;

  /**
   * To create logsink for a database cluster, send a POST request to `/v2/databases/$DATABASE_ID/logsink`. 
   */
  databasesCreateLogsink: (input: {
    /** The name of the Logsink */
    sink_name: string;
    /** Type of logsink integration.  - Use `datadog` for Datadog integration **only with MongoDB clusters**. - For non-MongoDB clusters, use `rsyslog` for general syslog forwarding. - Other supported types include `elasticsearch` and `opensearch`.  More details about the configuration can be found in the `config` property.  */
    sink_type: "rsyslog" | "elasticsearch" | "opensearch" | "datadog";
    config: RsyslogLogsink | ElasticsearchLogsink | OpensearchLogsink | DatadogLogsink;
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<{ sink?: LogsinkSchema }>;

  /**
   * To get a logsink for a database cluster, send a GET request to `/v2/databases/$DATABASE_ID/logsink/$LOGSINK_ID`. 
   */
  databasesGetLogsink: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
    /** A unique identifier for a logsink of a database cluster */
    logsink_id: string;
  }) => Promise<LogsinkSchema>;

  /**
   * To update a logsink for a database cluster, send a PUT request to `/v2/databases/$DATABASE_ID/logsink/$LOGSINK_ID`. 
   */
  databasesUpdateLogsink: (input: {
    config: RsyslogLogsink | ElasticsearchLogsink | OpensearchLogsink | DatadogLogsink;
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
    /** A unique identifier for a logsink of a database cluster */
    logsink_id: string;
  }) => Promise<undefined>;

  /**
   * To delete a logsink for a database cluster, send a DELETE request to `/v2/databases/$DATABASE_ID/logsink/$LOGSINK_ID`. 
   */
  databasesDeleteLogsink: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
    /** A unique identifier for a logsink of a database cluster */
    logsink_id: string;
  }) => Promise<undefined>;

  /**
   * To list all schemas for a Kafka cluster, send a GET request to `/v2/databases/$DATABASE_ID/schema-registry`. 
   */
  databasesListKafkaSchemas: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<{ subjects?: (KafkaSchemaVerbose)[] }>;

  /**
   * To create a Kafka schema for a database cluster, send a POST request to `/v2/databases/$DATABASE_ID/schema-registry`. 
   */
  databasesCreateKafkaSchema: (input: {
    /** The name of the schema subject. */
    subject_name: string;
    /** The type of the schema. */
    schema_type: "AVRO" | "JSON" | "PROTOBUF";
    /** The schema definition in the specified format. */
    schema: string;
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<KafkaSchemaVerbose>;

  /**
   * To get a specific schema by subject name for a Kafka cluster, send a GET request to `/v2/databases/$DATABASE_ID/schema-registry/$SUBJECT_NAME`. 
   */
  databasesGetKafkaSchema: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
    /** The name of the Kafka schema subject. */
    subject_name: string;
  }) => Promise<KafkaSchemaVersionVerbose>;

  /**
   * To delete a specific schema by subject name for a Kafka cluster, send a DELETE request to `/v2/databases/$DATABASE_ID/schema-registry/$SUBJECT_NAME`. 
   */
  databasesDeleteKafkaSchema: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
    /** The name of the Kafka schema subject. */
    subject_name: string;
  }) => Promise<undefined>;

  /**
   * To get a specific schema by subject name for a Kafka cluster, send a GET request to `/v2/databases/$DATABASE_ID/schema-registry/$SUBJECT_NAME/versions/$VERSION`. 
   */
  databasesGetKafkaSchemaVersion: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
    /** The name of the Kafka schema subject. */
    subject_name: string;
    /** The version of the Kafka schema subject. */
    version: string;
  }) => Promise<KafkaSchemaVersionVerbose>;

  /**
   * To retrieve the Schema Registry configuration for a Kafka cluster, send a GET request to `/v2/databases/$DATABASE_ID/schema-registry/config`. The response is a JSON object with a `compatibility_level` key, which is set to an object containing any database configuration parameters. 
   */
  databasesGetKafkaSchemaConfig: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<{ compatibility_level: "NONE" | "BACKWARD" | "BACKWARD_TRANSITIVE" | "FORWARD" | "FORWARD_TRANSITIVE" | "FULL" | "FULL_TRANSITIVE" }>;

  /**
   * To update the Schema Registry configuration for a Kafka cluster, send a PUT request to `/v2/databases/$DATABASE_ID/schema-registry/config`. The response is a JSON object with a `compatibility_level` key, which is set to an object containing any database configuration parameters. 
   */
  databasesUpdateKafkaSchemaConfig: (input: {
    /** The compatibility level of the schema registry. */
    compatibility_level: "NONE" | "BACKWARD" | "BACKWARD_TRANSITIVE" | "FORWARD" | "FORWARD_TRANSITIVE" | "FULL" | "FULL_TRANSITIVE";
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<{ compatibility_level: "NONE" | "BACKWARD" | "BACKWARD_TRANSITIVE" | "FORWARD" | "FORWARD_TRANSITIVE" | "FULL" | "FULL_TRANSITIVE" }>;

  /**
   * To retrieve the Schema Registry configuration for a Subject of a Kafka cluster, send a GET request to `/v2/databases/$DATABASE_ID/schema-registry/config/$SUBJECT_NAME`. The response is a JSON object with a `compatibility_level` key, which is set to an object containing any database configuration parameters. 
   */
  databasesGetKafkaSchemaSubjectConfig: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
    /** The name of the Kafka schema subject. */
    subject_name: string;
  }) => Promise<{ subject_name: string; compatibility_level: "NONE" | "BACKWARD" | "BACKWARD_TRANSITIVE" | "FORWARD" | "FORWARD_TRANSITIVE" | "FULL" | "FULL_TRANSITIVE" }>;

  /**
   * To update the Schema Registry configuration for a Subject of a Kafka cluster, send a PUT request to `/v2/databases/$DATABASE_ID/schema-registry/config/$SUBJECT_NAME`. The response is a JSON object with a `compatibility_level` key, which is set to an object containing any database configuration parameters. 
   */
  databasesUpdateKafkaSchemaSubjectConfig: (input: {
    /** The compatibility level of the schema registry. */
    compatibility_level: "NONE" | "BACKWARD" | "BACKWARD_TRANSITIVE" | "FORWARD" | "FORWARD_TRANSITIVE" | "FULL" | "FULL_TRANSITIVE";
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
    /** The name of the Kafka schema subject. */
    subject_name: string;
  }) => Promise<{ subject_name: string; compatibility_level: "NONE" | "BACKWARD" | "BACKWARD_TRANSITIVE" | "FORWARD" | "FORWARD_TRANSITIVE" | "FULL" | "FULL_TRANSITIVE" }>;

  /**
   * To show the credentials for all database clusters' metrics endpoints, send a GET request to `/v2/databases/metrics/credentials`. The result will be a JSON object with a `credentials` key.
   */
  databasesGetClusterMetricsCredentials: () => Promise<{ credentials?: DatabaseMetricsCredentials }>;

  /**
   * To update the credentials for all database clusters' metrics endpoints, send a PUT request to `/v2/databases/metrics/credentials`. A successful request will receive a 204 No Content status code  with no body in response.
   */
  databasesUpdateClusterMetricsCredentials: (input: {
    credentials?: DatabasesBasicAuthCredentials;
  }) => Promise<undefined>;

  /**
   * To list all of a OpenSearch cluster's indexes, send a GET request to `/v2/databases/$DATABASE_ID/indexes`.  The result will be a JSON object with a `indexes` key. 
   */
  databasesListOpeasearchIndexes: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
  }) => Promise<{ indexes?: (OpensearchIndex)[] }>;

  /**
   * To delete a single index within OpenSearch cluster, send a DELETE request to `/v2/databases/$DATABASE_ID/indexes/$INDEX_NAME`.  A status of 204 will be given. This indicates that the request was processed successfully, but that no response body is needed. 
   */
  databasesDeleteOpensearchIndex: (input: {
    /** A unique identifier for a database cluster. */
    database_cluster_uuid: string;
    /** The name of the OpenSearch index. */
    index_name: string;
  }) => Promise<undefined>;

  /**
   * Retrieve an existing Dedicated Inference by ID. Send a GET request to `/v2/dedicated-inferences/{dedicated_inference_id}`. The status in the response is one of active, new, provisioning, updating, deleting, or error. 
   */
  dedicatedInferencesGet: (input: {
    /** A unique identifier for a Dedicated Inference instance. */
    dedicated_inference_id: string;
  }) => Promise<{ dedicated_inference?: DedicatedInference }>;

  /**
   * Update an existing Dedicated Inference. Send a PATCH request to `/v2/dedicated-inferences/{dedicated_inference_id}` with updated `spec` and/or `access_tokens`. Status will move to updating and return to active when done. 
   */
  dedicatedInferencesPatch: (input: {
    spec?: DedicatedInferenceSpec;
    /** Provider tokens for model access (e.g. gated Hugging Face models). */
    access_tokens?: { hugging_face_token?: string };
    /** A unique identifier for a Dedicated Inference instance. */
    dedicated_inference_id: string;
  }) => Promise<{ dedicated_inference?: DedicatedInference }>;

  /**
   * Delete an existing Dedicated Inference. Send a DELETE request to `/v2/dedicated-inferences/{dedicated_inference_id}`. The response 202 Accepted indicates the request was accepted for processing. 
   */
  dedicatedInferencesDelete: (input: {
    /** A unique identifier for a Dedicated Inference instance. */
    dedicated_inference_id: string;
  }) => Promise<undefined>;

  /**
   * List all Dedicated Inference instances for your team. Send a GET request to `/v2/dedicated-inferences`. You may filter by region and use page and per_page for pagination. 
   */
  dedicatedInferencesList: (input: {
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
    /** Filter by region. Dedicated Inference is only available in nyc2, tor1, and atl1. */
    region?: "nyc2" | "tor1" | "atl1";
  }) => Promise<{ dedicated_inferences: (DedicatedInference)[]; links: { pages?: { [key: string]: string | undefined } }; meta: { total: number } }>;

  /**
   * Create a new Dedicated Inference for your team. Send a POST request to `/v2/dedicated-inferences` with a `spec` object (version, name, region, vpc, enable_public_endpoint, model_deployments) and optional `access_tokens` (e.g. hugging_face_token for gated models). The response code 202 Accepted indicates the request was accepted for processing; it does not indicate success or failure. The token value is returned only on create; store it securely. 
   */
  dedicatedInferencesCreate: (input: {
    spec: DedicatedInferenceSpec;
    /** Key-value pairs for provider tokens (e.g. Hugging Face). */
    access_tokens?: { [key: string]: string | undefined };
  }) => Promise<{ dedicated_inference?: DedicatedInference; token?: DedicatedInferenceAccessToken }>;

  /**
   * List all accelerators (GPUs) in use by a Dedicated Inference instance. Send a GET request to `/v2/dedicated-inferences/{dedicated_inference_id}/accelerators`. Optionally filter by slug and use page/per_page for pagination. 
   */
  dedicatedInferencesListAccelerators: (input: {
    /** A unique identifier for a Dedicated Inference instance. */
    dedicated_inference_id: string;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
    /** Filter accelerators by GPU slug. */
    slug?: string;
  }) => Promise<{ accelerators?: (DedicatedInferenceAccelerator)[] } & Pagination & Meta>;

  /**
   * Retrieve a single accelerator by ID for a Dedicated Inference instance. Send a GET request to `/v2/dedicated-inferences/{dedicated_inference_id}/accelerators/{accelerator_id}`. 
   */
  dedicatedInferencesGetAccelerator: (input: {
    /** A unique identifier for a Dedicated Inference instance. */
    dedicated_inference_id: string;
    /** A unique identifier for a Dedicated Inference accelerator. */
    accelerator_id: string;
  }) => Promise<DedicatedInferenceAccelerator>;

  /**
   * Get the CA certificate for a Dedicated Inference instance (base64-encoded). Required for private endpoint connectivity. Send a GET request to `/v2/dedicated-inferences/{dedicated_inference_id}/ca`. 
   */
  dedicatedInferencesGetCa: (input: {
    /** A unique identifier for a Dedicated Inference instance. */
    dedicated_inference_id: string;
  }) => Promise<{ cert: string }>;

  /**
   * List all access tokens for a Dedicated Inference instance. Token values are not returned; only id, name, created_at, and is_managed. Send a GET request to `/v2/dedicated-inferences/{dedicated_inference_id}/tokens`. 
   */
  dedicatedInferencesListTokens: (input: {
    /** A unique identifier for a Dedicated Inference instance. */
    dedicated_inference_id: string;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ tokens?: (DedicatedInferenceAccessToken)[] } & Pagination & Meta>;

  /**
   * Create a new access token for a Dedicated Inference instance. Send a POST request to `/v2/dedicated-inferences/{dedicated_inference_id}/tokens` with a `name`. The token value is returned only once in the response; store it securely. 
   */
  dedicatedInferencesCreateTokens: (input: {
    /** Name for the new token. */
    name: string;
    /** A unique identifier for a Dedicated Inference instance. */
    dedicated_inference_id: string;
  }) => Promise<{ token?: DedicatedInferenceAccessToken }>;

  /**
   * Revoke (delete) an access token for a Dedicated Inference instance. Send a DELETE request to `/v2/dedicated-inferences/{dedicated_inference_id}/tokens/{token_id}`. 
   */
  dedicatedInferencesDeleteTokens: (input: {
    /** A unique identifier for a Dedicated Inference instance. */
    dedicated_inference_id: string;
    /** A unique identifier for a Dedicated Inference access token. */
    token_id: string;
  }) => Promise<undefined>;

  /**
   * Get available Dedicated Inference sizes and pricing for supported GPUs. Send a GET request to `/v2/dedicated-inferences/sizes`. 
   */
  dedicatedInferencesListSizes: () => Promise<DedicatedInferenceSizesResponse>;

  /**
   * Get supported GPU and model configurations for Dedicated Inference. Use this to discover supported GPU slugs and model slugs (e.g. Hugging Face). Send a GET request to `/v2/dedicated-inferences/gpu-model-config`. 
   */
  dedicatedInferencesGetGpuModelConfig: () => Promise<DedicatedInferenceGpuModelConfigsResponse>;

  /**
   * To retrieve a list of all of the domains in your account, send a GET request to `/v2/domains`.
   */
  domainsList: (input: {
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ domains: (Domain)[] } & Pagination & Meta>;

  /**
   * To create a new domain, send a POST request to `/v2/domains`. Set the "name" attribute to the domain name you are adding. Optionally, you may set the "ip_address" attribute, and an A record will be automatically created pointing to the apex domain. 
   */
  domainsCreate: (input: {
    /** The name of the domain itself. This should follow the standard domain format of domain.TLD. For instance, `example.com` is a valid domain name. */
    name?: string;
    /** This optional attribute may contain an IP address. When provided, an A record will be automatically created pointing to the apex domain. */
    ip_address?: string;
  }) => Promise<{ domain?: Domain }>;

  /**
   * To get details about a specific domain, send a GET request to `/v2/domains/$DOMAIN_NAME`.
   */
  domainsGet: (input: {
    /** The name of the domain itself. */
    domain_name: string;
  }) => Promise<{ domain?: Domain }>;

  /**
   * To delete a domain, send a DELETE request to `/v2/domains/$DOMAIN_NAME`. 
   */
  domainsDelete: (input: {
    /** The name of the domain itself. */
    domain_name: string;
  }) => Promise<undefined>;

  /**
   * To get a listing of all records configured for a domain, send a GET request to `/v2/domains/$DOMAIN_NAME/records`. The list of records returned can be filtered by using the `name` and `type` query parameters. For example, to only include A records for a domain, send a GET request to `/v2/domains/$DOMAIN_NAME/records?type=A`. `name` must be a fully qualified record name. For example, to only include records matching `sub.example.com`, send a GET request to `/v2/domains/$DOMAIN_NAME/records?name=sub.example.com`. Both name and type may be used together.  
   */
  domainsListRecords: (input: {
    /** The name of the domain itself. */
    domain_name: string;
    /** A fully qualified record name. For example, to only include records matching sub.example.com, send a GET request to `/v2/domains/$DOMAIN_NAME/records?name=sub.example.com`. */
    name?: string;
    /** The type of the DNS record. For example: A, CNAME, TXT, ... */
    type?: "A" | "AAAA" | "CAA" | "CNAME" | "MX" | "NS" | "SOA" | "SRV" | "TXT";
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ domain_records?: (DomainRecord)[] } & Pagination & Meta>;

  /**
   * To create a new record to a domain, send a POST request to `/v2/domains/$DOMAIN_NAME/records`.  The request must include all of the required fields for the domain record type being added.  See the [attribute table](#tag/Domain-Records) for details regarding record types and their respective required attributes. 
   */
  domainsCreateRecord: (input: {
    body?: DomainRecordA | DomainRecordAaaa | DomainRecordCaa | DomainRecordCname | DomainRecordMx | DomainRecordNs | DomainRecordSoa | DomainRecordSrv | DomainRecordTxt;
    /** The name of the domain itself. */
    domain_name: string;
  }) => Promise<{ domain_record?: DomainRecord }>;

  /**
   * To retrieve a specific domain record, send a GET request to `/v2/domains/$DOMAIN_NAME/records/$RECORD_ID`.
   */
  domainsGetRecord: (input: {
    /** The name of the domain itself. */
    domain_name: string;
    /** The unique identifier of the domain record. */
    domain_record_id: number;
  }) => Promise<{ domain_record?: DomainRecord }>;

  /**
   * To update an existing record, send a PUT request to `/v2/domains/$DOMAIN_NAME/records/$DOMAIN_RECORD_ID`. Any attribute valid for the record type can be set to a new value for the record.  See the [attribute table](#tag/Domain-Records) for details regarding record types and their respective attributes. 
   */
  domainsUpdateRecord: (input: {
    /** The type of the DNS record. For example: A, CNAME, TXT, ... */
    type: string;
    /** The host name, alias, or service being defined by the record. */
    name?: string;
    /** Variable data depending on record type. For example, the "data" value for an A record would be the IPv4 address to which the domain will be mapped. For a CAA record, it would contain the domain name of the CA being granted permission to issue certificates. */
    data?: string;
    /** The priority for SRV and MX records. */
    priority?: number | null;
    /** The port for SRV records. */
    port?: number | null;
    /** This value is the time to live for the record, in seconds. This defines the time frame that clients can cache queried information before a refresh should be requested. */
    ttl?: number;
    /** The weight for SRV records. */
    weight?: number | null;
    /** An unsigned integer between 0-255 used for CAA records. */
    flags?: number | null;
    /** The parameter tag for CAA records. Valid values are "issue", "issuewild", or "iodef" */
    tag?: string | null;
    /** The name of the domain itself. */
    domain_name: string;
    /** The unique identifier of the domain record. */
    domain_record_id: number;
  }) => Promise<{ domain_record?: DomainRecord }>;

  /**
   * To update an existing record, send a PATCH request to `/v2/domains/$DOMAIN_NAME/records/$DOMAIN_RECORD_ID`. Any attribute valid for the record type can be set to a new value for the record.  See the [attribute table](#tag/Domain-Records) for details regarding record types and their respective attributes. 
   */
  domainsPatchRecord: (input: {
    /** The type of the DNS record. For example: A, CNAME, TXT, ... */
    type: string;
    /** The host name, alias, or service being defined by the record. */
    name?: string;
    /** Variable data depending on record type. For example, the "data" value for an A record would be the IPv4 address to which the domain will be mapped. For a CAA record, it would contain the domain name of the CA being granted permission to issue certificates. */
    data?: string;
    /** The priority for SRV and MX records. */
    priority?: number | null;
    /** The port for SRV records. */
    port?: number | null;
    /** This value is the time to live for the record, in seconds. This defines the time frame that clients can cache queried information before a refresh should be requested. */
    ttl?: number;
    /** The weight for SRV records. */
    weight?: number | null;
    /** An unsigned integer between 0-255 used for CAA records. */
    flags?: number | null;
    /** The parameter tag for CAA records. Valid values are "issue", "issuewild", or "iodef" */
    tag?: string | null;
    /** The name of the domain itself. */
    domain_name: string;
    /** The unique identifier of the domain record. */
    domain_record_id: number;
  }) => Promise<{ domain_record?: DomainRecord }>;

  /**
   * To delete a record for a domain, send a DELETE request to `/v2/domains/$DOMAIN_NAME/records/$DOMAIN_RECORD_ID`.  The record will be deleted and the response status will be a 204. This indicates a successful request with no body returned. 
   */
  domainsDeleteRecord: (input: {
    /** The name of the domain itself. */
    domain_name: string;
    /** The unique identifier of the domain record. */
    domain_record_id: number;
  }) => Promise<undefined>;

  /**
   * To list all Droplets in your account, send a GET request to `/v2/droplets`.  The response body will be a JSON object with a key of `droplets`. This will be set to an array containing objects each representing a Droplet. These will contain the standard Droplet attributes.  ### Filtering Results by Tag  It's possible to request filtered results by including certain query parameters. To only list Droplets assigned to a specific tag, include the `tag_name` query parameter set to the name of the tag in your GET request. For example, `/v2/droplets?tag_name=$TAG_NAME`.  ### GPU Droplets  By default, only non-GPU Droplets are returned. To list only GPU Droplets, set the `type` query parameter to `gpus`. For example, `/v2/droplets?type=gpus`. 
   */
  dropletsList: (input: {
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
    /** Used to filter Droplets by a specific tag. Can not be combined with `name` or `type`.<br>Requires `tag:read` scope. */
    tag_name?: string;
    /** Used to filter list response by Droplet name returning only exact matches. It is case-insensitive and can not be combined with `tag_name`. */
    name?: string;
    /** When `type` is set to `gpus`, only GPU Droplets will be returned. By default, only non-GPU Droplets are returned. Can not be combined with `tag_name`. */
    type?: "droplets" | "gpus";
  }) => Promise<{ droplets?: (Droplet)[] } & Pagination & Meta>;

  /**
   * To create a new Droplet, send a POST request to `/v2/droplets` setting the required attributes.  A Droplet will be created using the provided information. The response body will contain a JSON object with a key called `droplet`. The value will be an object containing the standard attributes for your new Droplet. The response code, 202 Accepted, does not indicate the success or failure of the operation, just that the request has been accepted for processing. The `actions` returned as part of the response's `links` object can be used to check the status of the Droplet create event.  ### Create Multiple Droplets  Creating multiple Droplets is very similar to creating a single Droplet. Instead of sending `name` as a string, send `names` as an array of strings. A Droplet will be created for each name you send using the associated information. Up to ten Droplets may be created this way at a time.  Rather than returning a single Droplet, the response body will contain a JSON array with a key called `droplets`. This will be set to an array of JSON objects, each of which will contain the standard Droplet attributes. The response code, 202 Accepted, does not indicate the success or failure of any operation, just that the request has been accepted for processing. The array of `actions` returned as part of the response's `links` object can be used to check the status of each individual Droplet create event. 
   */
  dropletsCreate: (input: {
    body?: DropletSingleCreate | DropletMultiCreate;
  }) => Promise<{ droplet: Droplet; links: { actions?: (ActionLink)[] } } | { droplets: (Droplet)[]; links: { actions?: (ActionLink)[] } }>;

  /**
   * To delete **all** Droplets assigned to a specific tag, include the `tag_name` query parameter set to the name of the tag in your DELETE request. For example, `/v2/droplets?tag_name=$TAG_NAME`.  This endpoint requires `tag:read` scope.  A successful request will receive a 204 status code with no body in response. This indicates that the request was processed successfully. 
   */
  dropletsDestroyByTag: (input: {
    /** Specifies Droplets to be deleted by tag. */
    tag_name: string;
  }) => Promise<undefined>;

  /**
   * To show information about an individual Droplet, send a GET request to `/v2/droplets/$DROPLET_ID`. 
   */
  dropletsGet: (input: {
    /** A unique identifier for a Droplet instance. */
    droplet_id: number;
  }) => Promise<{ droplet?: Droplet }>;

  /**
   * To delete a Droplet, send a DELETE request to `/v2/droplets/$DROPLET_ID`.  A successful request will receive a 204 status code with no body in response. This indicates that the request was processed successfully. 
   */
  dropletsDestroy: (input: {
    /** A unique identifier for a Droplet instance. */
    droplet_id: number;
  }) => Promise<undefined>;

  /**
   * To retrieve any backups associated with a Droplet, send a GET request to `/v2/droplets/$DROPLET_ID/backups`.  You will get back a JSON object that has a `backups` key. This will be set to an array of backup objects, each of which contain the standard Droplet backup attributes. 
   */
  dropletsListBackups: (input: {
    /** A unique identifier for a Droplet instance. */
    droplet_id: number;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ backups?: (DropletSnapshot)[] } & Pagination & Meta>;

  /**
   * To show information about an individual Droplet's backup policy, send a GET request to `/v2/droplets/$DROPLET_ID/backups/policy`. 
   */
  dropletsGetBackupPolicy: (input: {
    /** A unique identifier for a Droplet instance. */
    droplet_id: number;
  }) => Promise<{ policy?: DropletBackupPolicyRecord }>;

  /**
   * To list information about the backup policies for all Droplets in the account, send a GET request to `/v2/droplets/backups/policies`. 
   */
  dropletsListBackupPolicies: (input: {
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ policies?: { [key: string]: DropletBackupPolicyRecord | undefined } } & Pagination & Meta>;

  /**
   * To retrieve a list of all supported Droplet backup policies, send a GET request to `/v2/droplets/backups/supported_policies`. 
   */
  dropletsListSupportedBackupPolicies: () => Promise<{ supported_policies?: (SupportedDropletBackupPolicy)[] }>;

  /**
   * To retrieve the snapshots that have been created from a Droplet, send a GET request to `/v2/droplets/$DROPLET_ID/snapshots`.  You will get back a JSON object that has a `snapshots` key. This will be set to an array of snapshot objects, each of which contain the standard Droplet snapshot attributes. 
   */
  dropletsListSnapshots: (input: {
    /** A unique identifier for a Droplet instance. */
    droplet_id: number;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ snapshots?: (DropletSnapshot)[] } & Pagination & Meta>;

  /**
   * To retrieve a list of all actions that have been executed for a Droplet, send a GET request to `/v2/droplets/$DROPLET_ID/actions`.  The results will be returned as a JSON object with an `actions` key. This will be set to an array filled with `action` objects containing the standard `action` attributes. 
   */
  dropletActionsList: (input: {
    /** A unique identifier for a Droplet instance. */
    droplet_id: number;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ actions?: (Action)[] } & Pagination & Meta>;

  /**
   * To initiate an action on a Droplet send a POST request to `/v2/droplets/$DROPLET_ID/actions`. In the JSON body to the request, set the `type` attribute to one of the supported action types:  | Action                                   | Details | Required Permissions | | ---------------------------------------- | ----------- | ----------- | | <nobr>`enable_backups`</nobr>            | Enables backups for a Droplet | <nobr>`droplet:update`</nobr> | | <nobr>`disable_backups`</nobr>           | Disables backups for a Droplet | <nobr>`droplet:update`</nobr> | | <nobr>`change_backup_policy`</nobr>      | Update the backup policy for a Droplet | <nobr>`droplet:update`</nobr> | | <nobr>`reboot`</nobr>                    | Reboots a Droplet. A `reboot` action is an attempt to reboot the Droplet in a graceful way, similar to using the `reboot` command from the console. | <nobr>`droplet:update`</nobr> | | <nobr>`power_cycle`</nobr>               | Power cycles a Droplet. A `powercycle` action is similar to pushing the reset button on a physical machine, it's similar to booting from scratch. | <nobr>`droplet:update`</nobr> | | <nobr>`shutdown`</nobr>                  | Shuts down a Droplet. A shutdown action is an attempt to shutdown the Droplet in a graceful way, similar to using the `shutdown` command from the console. Since a `shutdown` command can fail, this action guarantees that the command is issued, not that it succeeds. The preferred way to turn off a Droplet is to attempt a shutdown, with a reasonable timeout, followed by a `power_off` action to ensure the Droplet is off. | <nobr>`droplet:update`</nobr> | | <nobr>`power_off`</nobr>                 | Powers off a Droplet. A `power_off` event is a hard shutdown and should only be used if the `shutdown` action is not successful. It is similar to cutting the power on a server and could lead to complications. | <nobr>`droplet:update`</nobr> | | <nobr>`power_on`</nobr>                  | Powers on a Droplet. | <nobr>`droplet:update`</nobr> | | <nobr>`restore`</nobr>                   | Restore a Droplet using a backup image. The image ID that is passed in must be a backup of the current Droplet instance. The operation will leave any embedded SSH keys intact. | <nobr>`droplet:update`</nobr><br><nobr>`droplet:admin`</nobr> | | <nobr>`password_reset`</nobr>            | Resets the root password for a Droplet. A new password will be provided via email. It must be changed after first use. | <nobr>`droplet:update`</nobr><br><nobr>`droplet:admin`</nobr> | | <nobr>`resize`</nobr>                    | Resizes a Droplet. Set the `size` attribute to a size slug. If a permanent resize with disk changes included is desired, set the `disk` attribute to `true`. | <nobr>`droplet:update`</nobr><br><nobr>`droplet:create`</nobr> | | <nobr>`rebuild`</nobr>                   | Rebuilds a Droplet from a new base image. Set the `image` attribute to an image ID or slug. | <nobr>`droplet:update`</nobr><br><nobr>`droplet:admin`</nobr> | | <nobr>`rename`</nobr>                    | Renames a Droplet. | <nobr>`droplet:update`</nobr> | | <nobr>`change_kernel`</nobr>             | Changes a Droplet's kernel. Only applies to Droplets with externally managed kernels. All Droplets created after March 2017 use internal kernels by default. | <nobr>`droplet:update`</nobr> | | <nobr>`enable_ipv6`</nobr>               | Enables IPv6 for a Droplet. Once enabled for a Droplet, IPv6 can not be disabled. When enabling IPv6 on an existing Droplet, [additional OS-level configuration](https://docs.digitalocean.com/products/networking/ipv6/how-to/enable/#on-existing-droplets) is required. | <nobr>`droplet:update`</nobr> | | <nobr>`snapshot`</nobr>                  | Takes a snapshot of a Droplet. | <nobr>`droplet:update`</nobr><br><nobr>`image:create`</nobr> | 
   */
  dropletActionsPost: (input: {
    body?: DropletAction | DropletActionEnableBackups | DropletActionChangeBackupPolicy | DropletActionRestore | DropletActionResize | DropletActionRebuild | DropletActionRename | DropletActionChangeKernel | DropletActionSnapshot;
    /** A unique identifier for a Droplet instance. */
    droplet_id: number;
  }) => Promise<{ action?: Action }>;

  /**
   * Some actions can be performed in bulk on tagged Droplets. The actions can be initiated by sending a POST to `/v2/droplets/actions?tag_name=$TAG_NAME` with the action arguments.  Only a sub-set of action types are supported:  - `power_cycle` - `power_on` - `power_off` - `shutdown` - `enable_ipv6` - `enable_backups` - `disable_backups` - `snapshot` (also requires `image:create` permission) 
   */
  dropletActionsPostByTag: (input: {
    body?: DropletAction | DropletActionSnapshot;
    /** Used to filter Droplets by a specific tag. Can not be combined with `name` or `type`.<br>Requires `tag:read` scope. */
    tag_name?: string;
  }) => Promise<{ actions?: (Action)[] }>;

  /**
   * To retrieve a Droplet action, send a GET request to `/v2/droplets/$DROPLET_ID/actions/$ACTION_ID`.  The response will be a JSON object with a key called `action`. The value will be a Droplet action object. 
   */
  dropletActionsGet: (input: {
    /** A unique identifier for a Droplet instance. */
    droplet_id: number;
    /** A unique numeric ID that can be used to identify and reference an action. */
    action_id: number;
  }) => Promise<{ action?: Action }>;

  /**
   * To retrieve a list of all kernels available to a Droplet, send a GET request to `/v2/droplets/$DROPLET_ID/kernels`  The response will be a JSON object that has a key called `kernels`. This will be set to an array of `kernel` objects, each of which contain the standard `kernel` attributes. 
   */
  dropletsListKernels: (input: {
    /** A unique identifier for a Droplet instance. */
    droplet_id: number;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ kernels?: (Kernel)[] } & Pagination & Meta>;

  /**
   * To retrieve a list of all firewalls available to a Droplet, send a GET request to `/v2/droplets/$DROPLET_ID/firewalls`  The response will be a JSON object that has a key called `firewalls`. This will be set to an array of `firewall` objects, each of which contain the standard `firewall` attributes. 
   */
  dropletsListFirewalls: (input: {
    /** A unique identifier for a Droplet instance. */
    droplet_id: number;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ firewalls?: (Firewall)[] } & Pagination & Meta>;

  /**
   * To retrieve a list of any "neighbors" (i.e. Droplets that are co-located on the same physical hardware) for a specific Droplet, send a GET request to `/v2/droplets/$DROPLET_ID/neighbors`.  The results will be returned as a JSON object with a key of `droplets`. This will be set to an array containing objects representing any other Droplets that share the same physical hardware. An empty array indicates that the Droplet is not co-located any other Droplets associated with your account. 
   */
  dropletsListNeighbors: (input: {
    /** A unique identifier for a Droplet instance. */
    droplet_id: number;
  }) => Promise<{ droplets?: (Droplet)[] }>;

  /**
   * To list the associated billable resources that can be destroyed along with a Droplet, send a GET request to the `/v2/droplets/$DROPLET_ID/destroy_with_associated_resources` endpoint.  This endpoint will only return resources that you are authorized to see. For example, to see associated Reserved IPs, include the `reserved_ip:read` scope.  The response will be a JSON object containing `snapshots`, `volumes`, and `volume_snapshots` keys. Each will be set to an array of objects containing information about the associated resources. 
   */
  dropletsListAssociatedResources: (input: {
    /** A unique identifier for a Droplet instance. */
    droplet_id: number;
  }) => Promise<{ reserved_ips?: (AssociatedResource)[]; floating_ips?: (AssociatedResource)[]; snapshots?: (AssociatedResource)[]; volumes?: (AssociatedResource)[]; volume_snapshots?: (AssociatedResource)[] }>;

  /**
   * To destroy a Droplet along with a sub-set of its associated resources, send a DELETE request to the `/v2/droplets/$DROPLET_ID/destroy_with_associated_resources/selective` endpoint. The JSON body of the request should include `reserved_ips`, `snapshots`, `volumes`, or `volume_snapshots` keys each set to an array of IDs for the associated resources to be destroyed. The IDs can be found by querying the Droplet's associated resources. Any associated resource not included in the request will remain and continue to accrue changes on your account.  A successful response will include a 202 response code and no content. Use the status endpoint to check on the success or failure of the destruction of the individual resources. 
   */
  dropletsDestroyWithAssociatedResourcesSelective: (input: {
    /** An array of unique identifiers for the floating IPs to be scheduled for deletion. */
    floating_ips?: (string)[];
    /** An array of unique identifiers for the reserved IPs to be scheduled for deletion. */
    reserved_ips?: (string)[];
    /** An array of unique identifiers for the snapshots to be scheduled for deletion. */
    snapshots?: (string)[];
    /** An array of unique identifiers for the volumes to be scheduled for deletion. */
    volumes?: (string)[];
    /** An array of unique identifiers for the volume snapshots to be scheduled for deletion. */
    volume_snapshots?: (string)[];
    /** A unique identifier for a Droplet instance. */
    droplet_id: number;
  }) => Promise<undefined>;

  /**
   * To destroy a Droplet along with all of its associated resources, send a DELETE request to the `/v2/droplets/$DROPLET_ID/destroy_with_associated_resources/dangerous` endpoint. The headers of this request must include an `X-Dangerous` key set to `true`. To preview which resources will be destroyed, first query the Droplet's associated resources. This operation _can not_ be reverse and should be used with caution.  A successful response will include a 202 response code and no content. Use the status endpoint to check on the success or failure of the destruction of the individual resources. 
   */
  dropletsDestroyWithAssociatedResourcesDangerous: (input: {
    /** A unique identifier for a Droplet instance. */
    droplet_id: number;
    /** Acknowledge this action will destroy the Droplet and all associated resources and _can not_ be reversed. */
    "X-Dangerous"?: boolean;
  }, options?: { headers: { "X-Dangerous": boolean } }) => Promise<undefined>;

  /**
   * To check on the status of a request to destroy a Droplet with its associated resources, send a GET request to the `/v2/droplets/$DROPLET_ID/destroy_with_associated_resources/status` endpoint. 
   */
  dropletsGetDestroyAssociatedResourcesStatus: (input: {
    /** A unique identifier for a Droplet instance. */
    droplet_id: number;
  }) => Promise<AssociatedResourceStatus>;

  /**
   * If the status of a request to destroy a Droplet with its associated resources reported any errors, it can be retried by sending a POST request to the `/v2/droplets/$DROPLET_ID/destroy_with_associated_resources/retry` endpoint.  Only one destroy can be active at a time per Droplet. If a retry is issued while another destroy is in progress for the Droplet a 409 status code will be returned. A successful response will include a 202 response code and no content. 
   */
  dropletsDestroyRetryWithAssociatedResources: (input: {
    /** A unique identifier for a Droplet instance. */
    droplet_id: number;
  }) => Promise<undefined>;

  /**
   * To list all autoscale pools in your team, send a GET request to `/v2/droplets/autoscale`. The response body will be a JSON object with a key of `autoscale_pools` containing an array of autoscale pool objects. These each contain the standard autoscale pool attributes. 
   */
  autoscalepoolsList: (input: {
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
    /** The name of the autoscale pool */
    name?: string;
  }) => Promise<{ autoscale_pools?: (AutoscalePool)[] } & Pagination & Meta>;

  /**
   * To create a new autoscale pool, send a POST request to `/v2/droplets/autoscale` setting the required attributes.  The response body will contain a JSON object with a key called `autoscale_pool` containing the standard attributes for the new autoscale pool. 
   */
  autoscalepoolsCreate: (input: {
    /** The human-readable name of the autoscale pool. This field cannot be updated */
    name: string;
    /** The scaling configuration for an autoscale pool, which is how the pool scales up and down (either by resource utilization or static configuration). */
    config: AutoscalePoolStaticConfig | AutoscalePoolDynamicConfig;
    droplet_template: AutoscalePoolDropletTemplate;
  }) => Promise<{ autoscale_pool?: AutoscalePool }>;

  /**
   * To show information about an individual autoscale pool, send a GET request to `/v2/droplets/autoscale/$AUTOSCALE_POOL_ID`. 
   */
  autoscalepoolsGet: (input: {
    /** A unique identifier for an autoscale pool. */
    autoscale_pool_id: string;
  }) => Promise<{ autoscale_pool?: AutoscalePool }>;

  /**
   * To update the configuration of an existing autoscale pool, send a PUT request to `/v2/droplets/autoscale/$AUTOSCALE_POOL_ID`. The request must contain a full representation of the autoscale pool including existing attributes.  
   */
  autoscalepoolsUpdate: (input: {
    /** The human-readable name of the autoscale pool. This field cannot be updated */
    name: string;
    /** The scaling configuration for an autoscale pool, which is how the pool scales up and down (either by resource utilization or static configuration). */
    config: AutoscalePoolStaticConfig | AutoscalePoolDynamicConfig;
    droplet_template: AutoscalePoolDropletTemplate;
    /** A unique identifier for an autoscale pool. */
    autoscale_pool_id: string;
  }) => Promise<{ autoscale_pool?: AutoscalePool }>;

  /**
   * To destroy an autoscale pool, send a DELETE request to the `/v2/droplets/autoscale/$AUTOSCALE_POOL_ID` endpoint.  A successful response will include a 202 response code and no content.  
   */
  autoscalepoolsDelete: (input: {
    /** A unique identifier for an autoscale pool. */
    autoscale_pool_id: string;
  }) => Promise<undefined>;

  /**
   * To destroy an autoscale pool and its associated resources (Droplets), send a DELETE request to the `/v2/droplets/autoscale/$AUTOSCALE_POOL_ID/dangerous` endpoint. 
   */
  autoscalepoolsDeleteDangerous: (input: {
    /** A unique identifier for an autoscale pool. */
    autoscale_pool_id: string;
    /** Acknowledge this action will destroy the autoscale pool and its associated resources and _can not_ be reversed. */
    "X-Dangerous"?: boolean;
  }, options?: { headers: { "X-Dangerous": boolean } }) => Promise<undefined>;

  /**
   * To list the Droplets in an autoscale pool, send a GET request to `/v2/droplets/autoscale/$AUTOSCALE_POOL_ID/members`.  The response body will be a JSON object with a key of `droplets`. This will be set to an array containing information about each of the Droplets in the autoscale pool. 
   */
  autoscalepoolsListMembers: (input: {
    /** A unique identifier for an autoscale pool. */
    autoscale_pool_id: string;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ droplets?: (Member)[] } & Pagination & Meta>;

  /**
   * To list all of the scaling history events of an autoscale pool, send a GET request to `/v2/droplets/autoscale/$AUTOSCALE_POOL_ID/history`.  The response body will be a JSON object with a key of `history`. This will be set to an array containing objects each representing a history event.  
   */
  autoscalepoolsListHistory: (input: {
    /** A unique identifier for an autoscale pool. */
    autoscale_pool_id: string;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ history?: (History)[] } & Pagination & Meta>;

  /**
   * To list all of the firewalls available on your account, send a GET request to `/v2/firewalls`.
   */
  firewallsList: (input: {
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ firewalls?: (Firewall)[] } & Pagination & Meta>;

  /**
   * To create a new firewall, send a POST request to `/v2/firewalls`. The request must contain at least one inbound or outbound access rule. 
   */
  firewallsCreate: (input: {
    body?: Firewall & unknown & unknown | unknown;
  }) => Promise<{ firewall?: Firewall }>;

  /**
   * To show information about an existing firewall, send a GET request to `/v2/firewalls/$FIREWALL_ID`.
   */
  firewallsGet: (input: {
    /** A unique ID that can be used to identify and reference a firewall. */
    firewall_id: string;
  }) => Promise<{ firewall?: Firewall }>;

  /**
   * To update the configuration of an existing firewall, send a PUT request to `/v2/firewalls/$FIREWALL_ID`. The request should contain a full representation of the firewall including existing attributes. **Note that any attributes that are not provided will be reset to their default values.** <br><br>You must have read access (e.g. `droplet:read`) to all resources attached to the firewall to successfully update the firewall. 
   */
  firewallsUpdate: (input: {
    body?: Firewall & unknown | unknown;
    /** A unique ID that can be used to identify and reference a firewall. */
    firewall_id: string;
  }) => Promise<{ firewall?: Firewall }>;

  /**
   * To delete a firewall send a DELETE request to `/v2/firewalls/$FIREWALL_ID`.  No response body will be sent back, but the response code will indicate success. Specifically, the response code will be a 204, which means that the action was successful with no returned body data. 
   */
  firewallsDelete: (input: {
    /** A unique ID that can be used to identify and reference a firewall. */
    firewall_id: string;
  }) => Promise<undefined>;

  /**
   * To assign a Droplet to a firewall, send a POST request to `/v2/firewalls/$FIREWALL_ID/droplets`. In the body of the request, there should be a `droplet_ids` attribute containing a list of Droplet IDs.  No response body will be sent back, but the response code will indicate success. Specifically, the response code will be a 204, which means that the action was successful with no returned body data. 
   */
  firewallsAssignDroplets: (input: {
    /** An array containing the IDs of the Droplets to be assigned to the firewall. */
    droplet_ids: (number)[];
    /** A unique ID that can be used to identify and reference a firewall. */
    firewall_id: string;
  }) => Promise<undefined>;

  /**
   * To remove a Droplet from a firewall, send a DELETE request to `/v2/firewalls/$FIREWALL_ID/droplets`. In the body of the request, there should be a `droplet_ids` attribute containing a list of Droplet IDs.  No response body will be sent back, but the response code will indicate success. Specifically, the response code will be a 204, which means that the action was successful with no returned body data. 
   */
  firewallsDeleteDroplets: (input: {
    /** An array containing the IDs of the Droplets to be removed from the firewall. */
    droplet_ids: (number)[];
    /** A unique ID that can be used to identify and reference a firewall. */
    firewall_id: string;
  }) => Promise<undefined>;

  /**
   * To assign a tag representing a group of Droplets to a firewall, send a POST request to `/v2/firewalls/$FIREWALL_ID/tags`. In the body of the request, there should be a `tags` attribute containing a list of tag names.  No response body will be sent back, but the response code will indicate success. Specifically, the response code will be a 204, which means that the action was successful with no returned body data. 
   */
  firewallsAddTags: (input: {
    tags: ExistingTagsArray & unknown;
    /** A unique ID that can be used to identify and reference a firewall. */
    firewall_id: string;
  }) => Promise<undefined>;

  /**
   * To remove a tag representing a group of Droplets from a firewall, send a DELETE request to `/v2/firewalls/$FIREWALL_ID/tags`. In the body of the request, there should be a `tags` attribute containing a list of tag names.  No response body will be sent back, but the response code will indicate success. Specifically, the response code will be a 204, which means that the action was successful with no returned body data. 
   */
  firewallsDeleteTags: (input: {
    tags: ExistingTagsArray & unknown;
    /** A unique ID that can be used to identify and reference a firewall. */
    firewall_id: string;
  }) => Promise<undefined>;

  /**
   * To add additional access rules to a firewall, send a POST request to `/v2/firewalls/$FIREWALL_ID/rules`. The body of the request may include an inbound_rules and/or outbound_rules attribute containing an array of rules to be added.  No response body will be sent back, but the response code will indicate success. Specifically, the response code will be a 204, which means that the action was successful with no returned body data. 
   */
  firewallsAddRules: (input: {
    body?: FirewallRules & unknown | unknown;
    /** A unique ID that can be used to identify and reference a firewall. */
    firewall_id: string;
  }) => Promise<undefined>;

  /**
   * To remove access rules from a firewall, send a DELETE request to `/v2/firewalls/$FIREWALL_ID/rules`. The body of the request may include an `inbound_rules` and/or `outbound_rules` attribute containing an array of rules to be removed.  No response body will be sent back, but the response code will indicate success. Specifically, the response code will be a 204, which means that the action was successful with no returned body data. 
   */
  firewallsDeleteRules: (input: {
    body?: FirewallRules & unknown | unknown;
    /** A unique ID that can be used to identify and reference a firewall. */
    firewall_id: string;
  }) => Promise<undefined>;

  /**
   * To list all of the floating IPs available on your account, send a GET request to `/v2/floating_ips`.
   */
  floatingIPsList: (input: {
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ floating_ips?: (FloatingIp)[] } & Pagination & Meta>;

  /**
   * On creation, a floating IP must be either assigned to a Droplet or reserved to a region. * To create a new floating IP assigned to a Droplet, send a POST   request to `/v2/floating_ips` with the `droplet_id` attribute.  * To create a new floating IP reserved to a region, send a POST request to   `/v2/floating_ips` with the `region` attribute.
   */
  floatingIPsCreate: (input: {
    body: FloatingIpCreate;
  }) => Promise<{ floating_ip?: FloatingIp; links?: { droplets?: (ActionLink)[]; actions?: (ActionLink)[] } }>;

  /**
   * To show information about a floating IP, send a GET request to `/v2/floating_ips/$FLOATING_IP_ADDR`.
   */
  floatingIPsGet: (input: {
    /** A floating IP address. */
    floating_ip: string;
  }) => Promise<{ floating_ip?: FloatingIp }>;

  /**
   * To delete a floating IP and remove it from your account, send a DELETE request to `/v2/floating_ips/$FLOATING_IP_ADDR`.  A successful request will receive a 204 status code with no body in response. This indicates that the request was processed successfully. 
   */
  floatingIPsDelete: (input: {
    /** A floating IP address. */
    floating_ip: string;
  }) => Promise<undefined>;

  /**
   * To retrieve all actions that have been executed on a floating IP, send a GET request to `/v2/floating_ips/$FLOATING_IP/actions`.
   */
  floatingIPsActionList: (input: {
    /** A floating IP address. */
    floating_ip: string;
  }) => Promise<{ actions?: (Action)[] } & Pagination & Meta>;

  /**
   * To initiate an action on a floating IP send a POST request to `/v2/floating_ips/$FLOATING_IP/actions`. In the JSON body to the request, set the `type` attribute to on of the supported action types:  | Action     | Details |------------|-------- | `assign`   | Assigns a floating IP to a Droplet | `unassign` | Unassign a floating IP from a Droplet 
   */
  floatingIPsActionPost: (input: {
    body?: FloatingIpActionUnassign | FloatingIpActionAssign;
    /** A floating IP address. */
    floating_ip: string;
  }) => Promise<{ action?: Action & { project_id?: string } }>;

  /**
   * To retrieve the status of a floating IP action, send a GET request to `/v2/floating_ips/$FLOATING_IP/actions/$ACTION_ID`.
   */
  floatingIPsActionGet: (input: {
    /** A floating IP address. */
    floating_ip: string;
    /** A unique numeric ID that can be used to identify and reference an action. */
    action_id: number;
  }) => Promise<{ action?: Action & { project_id?: string } }>;

  /**
   * Returns a list of namespaces associated with the current user. To get all namespaces, send a GET request to `/v2/functions/namespaces`.
   */
  functionsListNamespaces: () => Promise<{ namespaces?: (NamespaceInfo)[] }>;

  /**
   * Creates a new serverless functions namespace in the desired region and associates it with the provided label. A namespace is a collection of functions and their associated packages, triggers, and project specifications. To create a namespace, send a POST request to `/v2/functions/namespaces` with the `region` and `label` properties.
   */
  functionsCreateNamespace: (input: {
    /** The [datacenter region](https://docs.digitalocean.com/products/platform/availability-matrix/#available-datacenters) in which to create the namespace. */
    region: string;
    /** The namespace's unique name. */
    label: string;
  }) => Promise<{ namespace?: NamespaceInfo }>;

  /**
   * Gets the namespace details for the given namespace UUID. To get namespace details, send a GET request to `/v2/functions/namespaces/$NAMESPACE_ID` with no parameters.
   */
  functionsGetNamespace: (input: {
    /** The ID of the namespace to be managed. */
    namespace_id: string;
  }) => Promise<{ namespace?: NamespaceInfo }>;

  /**
   * Deletes the given namespace.  When a namespace is deleted all assets, in the namespace are deleted, this includes packages, functions and triggers. Deleting a namespace is a destructive operation and assets in the namespace are not recoverable after deletion. Some metadata is retained, such as activations, or soft deleted for reporting purposes. To delete namespace, send a DELETE request to `/v2/functions/namespaces/$NAMESPACE_ID`. A successful deletion returns a 204 response.
   */
  functionsDeleteNamespace: (input: {
    /** The ID of the namespace to be managed. */
    namespace_id: string;
  }) => Promise<undefined>;

  /**
   * Returns a list of triggers associated with the current user and namespace. To get all triggers, send a GET request to `/v2/functions/namespaces/$NAMESPACE_ID/triggers`.
   */
  functionsListTriggers: (input: {
    /** The ID of the namespace to be managed. */
    namespace_id: string;
  }) => Promise<{ triggers?: (TriggerInfo)[] }>;

  /**
   * Creates a new trigger for a given function in a namespace. To create a trigger, send a POST request to `/v2/functions/namespaces/$NAMESPACE_ID/triggers` with the `name`, `function`, `type`, `is_enabled` and `scheduled_details` properties.
   */
  functionsCreateTrigger: (input: {
    /** The trigger's unique name within the namespace. */
    name: string;
    /** Name of function(action) that exists in the given namespace. */
    function: string;
    /** One of different type of triggers. Currently only SCHEDULED is supported. */
    type: string;
    /** Indicates weather the trigger is paused or unpaused. */
    is_enabled: boolean;
    scheduled_details: ScheduledDetails;
    /** The ID of the namespace to be managed. */
    namespace_id: string;
  }) => Promise<{ trigger?: TriggerInfo }>;

  /**
   * Gets the trigger details. To get the trigger details, send a GET request to `/v2/functions/namespaces/$NAMESPACE_ID/triggers/$TRIGGER_NAME`.
   */
  functionsGetTrigger: (input: {
    /** The ID of the namespace to be managed. */
    namespace_id: string;
    /** The name of the trigger to be managed. */
    trigger_name: string;
  }) => Promise<{ trigger?: TriggerInfo }>;

  /**
   * Updates the details of the given trigger. To update a trigger, send a PUT request to `/v2/functions/namespaces/$NAMESPACE_ID/triggers/$TRIGGER_NAME` with new values for the `is_enabled ` or `scheduled_details` properties.
   */
  functionsUpdateTrigger: (input: {
    /** Indicates weather the trigger is paused or unpaused. */
    is_enabled?: boolean;
    scheduled_details?: ScheduledDetails;
    /** The ID of the namespace to be managed. */
    namespace_id: string;
    /** The name of the trigger to be managed. */
    trigger_name: string;
  }) => Promise<{ trigger?: TriggerInfo }>;

  /**
   * Deletes the given trigger. To delete trigger, send a DELETE request to `/v2/functions/namespaces/$NAMESPACE_ID/triggers/$TRIGGER_NAME`. A successful deletion returns a 204 response.
   */
  functionsDeleteTrigger: (input: {
    /** The ID of the namespace to be managed. */
    namespace_id: string;
    /** The name of the trigger to be managed. */
    trigger_name: string;
  }) => Promise<undefined>;

  /**
   * Lists all access keys for a serverless functions namespace.  To list access keys, send a GET request to `/v2/functions/namespaces/{namespace_id}/keys`. 
   */
  functionsAccessKeyList: (input: {
    /** The ID of the namespace to be managed. */
    namespace_id: string;
  }) => Promise<{ access_keys?: (AccessKey)[]; count?: number }>;

  /**
   * Creates a new access key for a serverless functions namespace.  The access key can be used to authenticate requests to the namespace's functions. The secret key is only returned once upon creation.  To create an access key, send a POST request to `/v2/functions/namespaces/{namespace_id}/keys`. 
   */
  functionsAccessKeyCreate: (input: {
    /** The access key's name. */
    name: string;
    /** The duration after which the access key expires, specified as a human-readable duration string in the format `<int>h` (hours) or `<int>d` (days). Minimum value is `1h`. If omitted, the key will never expire. */
    expires_in?: string;
    /** The ID of the namespace to be managed. */
    namespace_id: string;
  }) => Promise<{ access_key?: AccessKeyCreateResponse }>;

  /**
   * Updates the name of an access key for a serverless functions namespace.  To update an access key, send a PUT request to `/v2/functions/namespaces/{namespace_id}/keys/{key_id}`. 
   */
  functionsAccessKeyUpdate: (input: {
    /** The new name for the access key. */
    name: string;
    /** The ID of the namespace to be managed. */
    namespace_id: string;
    /** The ID of the access key to be managed. */
    key_id: string;
  }) => Promise<{ access_key?: AccessKey }>;

  /**
   * Deletes an access key for a serverless functions namespace.  To delete an access key, send a DELETE request to `/v2/functions/namespaces/{namespace_id}/keys/{key_id}`. 
   */
  functionsAccessKeyDelete: (input: {
    /** The ID of the namespace to be managed. */
    namespace_id: string;
    /** The ID of the access key to be managed. */
    key_id: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * To list all of the images available on your account, send a GET request to /v2/images.  ## Filtering Results -----  It's possible to request filtered results by including certain query parameters.  **Image Type**  Either 1-Click Application or OS Distribution images can be filtered by using the `type` query parameter.  > Important: The `type` query parameter does not directly relate to the `type` attribute.  To retrieve only ***distribution*** images, include the `type` query parameter set to distribution, `/v2/images?type=distribution`.  To retrieve only ***application*** images, include the `type` query parameter set to application, `/v2/images?type=application`.  **User Images**  To retrieve only the private images of a user, include the `private` query parameter set to true, `/v2/images?private=true`.  **Tags**  To list all images assigned to a specific tag, include the `tag_name` query parameter set to the name of the tag in your GET request. For example, `/v2/images?tag_name=$TAG_NAME`. 
   */
  imagesList: (input: {
    /** Filters results based on image type which can be either `application` or `distribution`. */
    type?: "application" | "distribution";
    /** Used to filter only user images. */
    private?: boolean;
    /** Used to filter images by a specific tag. */
    tag_name?: string;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ images: (Image)[] } & Pagination & Meta>;

  /**
   * To create a new custom image, send a POST request to /v2/images. The body must contain a url attribute pointing to a Linux virtual machine image to be imported into DigitalOcean. The image must be in the raw, qcow2, vhdx, vdi, or vmdk format. It may be compressed using gzip or bzip2 and must be smaller than 100 GB after  being decompressed. 
   */
  imagesCreateCustom: (input: {
    name: ImageName;
    distribution?: Distribution;
    description?: ImageDescription;
    /** A URL from which the custom Linux virtual machine image may be retrieved.  The image it points to must be in the raw, qcow2, vhdx, vdi, or vmdk format.  It may be compressed using gzip or bzip2 and must be smaller than 100 GB after being decompressed. */
    url: string;
    region: RegionSlug;
    tags?: TagsArray;
  }) => Promise<{ image?: Image }>;

  /**
   * To retrieve information about an image, send a `GET` request to `/v2/images/$IDENTIFIER`. 
   */
  imagesGet: (input: {
    /** A unique number (id) or string (slug) used to identify and reference a specific image.  **Public** images can be identified by image `id` or `slug`.  **Private** images *must* be identified by image `id`.  */
    image_id: number | string;
  }) => Promise<{ image: Image }>;

  /**
   * To update an image, send a `PUT` request to `/v2/images/$IMAGE_ID`. Set the `name` attribute to the new value you would like to use. For custom images, the `description` and `distribution` attributes may also be updated. 
   */
  imagesUpdate: (input: {
    name?: ImageName;
    distribution?: Distribution;
    description?: ImageDescription;
    /** A unique number that can be used to identify and reference a specific image. */
    image_id: number;
  }) => Promise<{ image: Image }>;

  /**
   * To delete a snapshot or custom image, send a `DELETE` request to `/v2/images/$IMAGE_ID`. 
   */
  imagesDelete: (input: {
    /** A unique number that can be used to identify and reference a specific image. */
    image_id: number;
  }) => Promise<undefined>;

  /**
   * To initiate an account transfer for an image, send a POST request to `/v2/images/$IMAGE_ID/account_transfer`.  Only snapshot images may be transferred by this endpoint to another account.  An image account transfer always has exactly one recipient, specified in the request body. The recipient can be one of the following:  * A DigitalOcean account, denoted by `recipient_email` in the request body. The recipient will receive an email with instructions to accept the transfer. Once the recipient accepts the transfer, the image will be moved to their account.  * A DigitalOcean team, denoted by `recipient_uuid` in the request body. If the user has sufficient permissions in the recipient team, the transfer will be automatically accepted and the image will be moved to the recipient team's account. Otherwise, the transfer will be pending until a user with sufficient permissions in the recipient team accepts the transfer. 
   */
  imagesPostAccountTransferCreate: (input: {
    body: ImagesPostAccountTransferCreate;
    /** A unique number that can be used to identify and reference a specific image. */
    image_id: number;
  }) => Promise<{ transfer_id?: TransferId }>;

  /**
   * To accept an account transfer for an image, send a POST request to `/v2/images/$IMAGE_ID/account_transfer/accept`. 
   */
  imagesPostAccountTransferAccept: (input: {
    /** A unique number that used to identify and reference an image account transfer. */
    transfer_id: number;
    /** The UUID of the team that the image will be transferred to. */
    recipient_uuid: string;
    /** A unique number that can be used to identify and reference a specific image. */
    image_id: number;
  }) => Promise<undefined>;

  /**
   * To cancel an account transfer for an image, send a POST request to `/v2/images/$IMAGE_ID/account_transfer/cancel`.  Only the sender of an image account transfer can cancel the transfer. If the transfer is canceled, the image will remain in the sender's account and will not be transferred to the recipient. 
   */
  imagesPostAccountTransferCancel: (input: {
    /** A unique number that used to identify and reference an image account transfer. */
    transfer_id: number;
    /** A unique number that can be used to identify and reference a specific image. */
    image_id: number;
  }) => Promise<undefined>;

  /**
   * To decline an account transfer for an image, send a POST request to `/v2/images/$IMAGE_ID/account_transfer/decline`.  Only the recipient of an image account transfer can decline the transfer. If the transfer is declined, the image will remain in the sender's account and will not be transferred to the recipient. 
   */
  imagesPostAccountTransferDecline: (input: {
    /** A unique number that used to identify and reference an image account transfer. */
    transfer_id: number;
    /** A unique number that can be used to identify and reference a specific image. */
    image_id: number;
  }) => Promise<undefined>;

  /**
   * To retrieve all actions that have been executed on an image, send a GET request to `/v2/images/$IMAGE_ID/actions`.
   */
  imageActionsList: (input: {
    /** A unique number that can be used to identify and reference a specific image. */
    image_id: number;
  }) => Promise<{ actions?: (Action)[] } & Pagination & Meta>;

  /**
   * The following actions are available on an Image.  ## Convert an Image to a Snapshot  To convert an image, for example, a backup to a snapshot, send a POST request to `/v2/images/$IMAGE_ID/actions`. Set the `type` attribute to `convert`.  ## Transfer an Image  To transfer an image to another region, send a POST request to `/v2/images/$IMAGE_ID/actions`. Set the `type` attribute to `transfer` and set `region` attribute to the slug identifier of the region you wish to transfer to. 
   */
  imageActionsPost: (input: {
    body?: ImageActionBase | ImageActionTransfer;
    /** A unique number that can be used to identify and reference a specific image. */
    image_id: number;
  }) => Promise<Action>;

  /**
   * To retrieve the status of an image action, send a GET request to `/v2/images/$IMAGE_ID/actions/$IMAGE_ACTION_ID`.
   */
  imageActionsGet: (input: {
    /** A unique number that can be used to identify and reference a specific image. */
    image_id: number;
    /** A unique numeric ID that can be used to identify and reference an action. */
    action_id: number;
  }) => Promise<Action>;

  /**
   * To list all of the Kubernetes clusters on your account, send a GET request to `/v2/kubernetes/clusters`. 
   */
  kubernetesListClusters: (input: {
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ kubernetes_clusters?: (ClusterRead)[] } & Pagination & Meta>;

  /**
   * To create a new Kubernetes cluster, send a POST request to `/v2/kubernetes/clusters`. The request must contain at least one node pool with at least one worker.  The request may contain a maintenance window policy describing a time period when disruptive maintenance tasks may be carried out. Omitting the policy implies that a window will be chosen automatically. See [here](https://docs.digitalocean.com/products/kubernetes/how-to/upgrade-cluster/) for details. 
   */
  kubernetesCreateCluster: (input: {
    /** A human-readable name for a Kubernetes cluster. */
    name: string;
    /** The slug identifier for the region where the Kubernetes cluster is located. */
    region: string;
    /** The slug identifier for the version of Kubernetes used for the cluster. If set to a minor version (e.g. "1.14"), the latest version within it will be used (e.g. "1.14.6-do.1"); if set to "latest", the latest published version will be used. See the `/v2/kubernetes/options` endpoint to find all currently available versions. */
    version: string;
    /** The range of IP addresses for the overlay network of the Kubernetes cluster in CIDR notation. */
    cluster_subnet?: string;
    /** The range of assignable IP addresses for services running in the Kubernetes cluster in CIDR notation. */
    service_subnet?: string;
    /** A string specifying the UUID of the VPC to which the Kubernetes cluster is assigned.<br><br>Requires `vpc:read` scope. */
    vpc_uuid?: string;
    /** The UUID of the VPC subnet to attach worker nodes to. When omitted on create, the default subnet for the VPC is used. This value cannot be changed after the cluster is created.  `vpc_uuid` must also be set. <br><br>Requires `vpc:read` scope.  */
    worker_subnet_uuid?: string;
    /** An array of tags to apply to the Kubernetes cluster. All clusters are automatically tagged `k8s` and `k8s:$K8S_CLUSTER_ID`. <br><br>Requires `tag:read` and `tag:create` scope, as well as `tag:delete` if existing tags are getting removed. */
    tags?: (string)[];
    /** An object specifying the details of the worker nodes available to the Kubernetes cluster. */
    node_pools: (KubernetesNodePool)[];
    maintenance_policy?: MaintenancePolicy;
    /** A boolean value indicating whether the cluster will be automatically upgraded to new patch releases during its maintenance window. */
    auto_upgrade?: boolean;
    /** A boolean value indicating whether worker nodes in the cluster are not assigned public IP addresses. When omitted on create, the default value is false. When enabled, a NAT gateway must exist in the VPC where the cluster is created. */
    isolated_workers?: boolean;
    /** A boolean value indicating whether surge upgrade is enabled/disabled for the cluster. Surge upgrade makes cluster upgrades fast and reliable by bringing up new nodes before destroying the outdated nodes. */
    surge_upgrade?: boolean;
    /** A boolean value indicating whether the control plane is run in a highly available configuration in the cluster. Highly available control planes incur less downtime. The property cannot be disabled. When omitted on create, the default is version-dependent; for DOKS 1.36.0 and later, the default is true; for earlier versions, the default is false. */
    ha?: boolean;
    control_plane_firewall?: ControlPlaneFirewall;
    cluster_autoscaler_configuration?: ClusterAutoscalerConfiguration;
    sso?: Sso;
    routing_agent?: RoutingAgent;
    p2p_oci_registry_plugin?: P2POciRegistryPlugin;
    amd_gpu_device_plugin?: AmdGpuDevicePlugin;
    amd_gpu_device_metrics_exporter_plugin?: AmdGpuDeviceMetricsExporterPlugin;
    nvidia_gpu_device_plugin?: NvidiaGpuDevicePlugin;
    rdma_shared_dev_plugin?: RdmaSharedDevPlugin;
    coredns_autoscaler?: CorednsAutoscaler;
  }) => Promise<{ kubernetes_cluster?: Cluster }>;

  /**
   * To show information about an existing Kubernetes cluster, send a GET request to `/v2/kubernetes/clusters/$K8S_CLUSTER_ID`. 
   */
  kubernetesGetCluster: (input: {
    /** A unique ID that can be used to reference a Kubernetes cluster. */
    cluster_id: string;
  }) => Promise<{ kubernetes_cluster?: ClusterRead }>;

  /**
   * To update a Kubernetes cluster, send a PUT request to `/v2/kubernetes/clusters/$K8S_CLUSTER_ID` and specify one or more of the attributes below. 
   */
  kubernetesUpdateCluster: (input: {
    /** A human-readable name for a Kubernetes cluster. */
    name: string;
    /** An array of tags applied to the Kubernetes cluster. All clusters are automatically tagged `k8s` and `k8s:$K8S_CLUSTER_ID`. */
    tags?: (string)[];
    maintenance_policy?: MaintenancePolicy;
    /** A boolean value indicating whether the cluster will be automatically upgraded to new patch releases during its maintenance window. */
    auto_upgrade?: boolean;
    /** A boolean value indicating whether surge upgrade is enabled/disabled for the cluster. Surge upgrade makes cluster upgrades fast and reliable by bringing up new nodes before destroying the outdated nodes. */
    surge_upgrade?: boolean;
    /** A boolean value indicating whether the control plane is run in a highly available configuration in the cluster. Highly available control planes incur less downtime. The property cannot be disabled. When omitted on create, the default is version-dependent; for DOKS 1.36.0 and later, the default is true; for earlier versions, the default is false. */
    ha?: boolean;
    control_plane_firewall?: ControlPlaneFirewall;
    cluster_autoscaler_configuration?: ClusterAutoscalerConfiguration;
    sso?: Sso;
    routing_agent?: RoutingAgent;
    p2p_oci_registry_plugin?: P2POciRegistryPlugin;
    amd_gpu_device_plugin?: AmdGpuDevicePlugin;
    amd_gpu_device_metrics_exporter_plugin?: AmdGpuDeviceMetricsExporterPlugin;
    nvidia_gpu_device_plugin?: NvidiaGpuDevicePlugin;
    rdma_shared_dev_plugin?: RdmaSharedDevPlugin;
    coredns_autoscaler?: CorednsAutoscaler;
    /** A unique ID that can be used to reference a Kubernetes cluster. */
    cluster_id: string;
  }) => Promise<{ kubernetes_cluster?: Cluster }>;

  /**
   * To delete a Kubernetes cluster and all services deployed to it, send a DELETE request to `/v2/kubernetes/clusters/$K8S_CLUSTER_ID`.  A 204 status code with no body will be returned in response to a successful request. 
   */
  kubernetesDeleteCluster: (input: {
    /** A unique ID that can be used to reference a Kubernetes cluster. */
    cluster_id: string;
  }) => Promise<undefined>;

  /**
   * To list the associated billable resources that can be destroyed along with a cluster, send a GET request to the `/v2/kubernetes/clusters/$K8S_CLUSTER_ID/destroy_with_associated_resources` endpoint.
   */
  kubernetesListAssociatedResources: (input: {
    /** A unique ID that can be used to reference a Kubernetes cluster. */
    cluster_id: string;
  }) => Promise<AssociatedKubernetesResources>;

  /**
   * To delete a Kubernetes cluster along with a subset of its associated resources, send a DELETE request to `/v2/kubernetes/clusters/$K8S_CLUSTER_ID/destroy_with_associated_resources/selective`.  The JSON body of the request should include `load_balancers`, `volumes`, or `volume_snapshots` keys each set to an array of IDs for the associated resources to be destroyed.  The IDs can be found by querying the cluster's associated resources endpoint. Any associated resource not included in the request will remain and continue to accrue changes on your account. 
   */
  kubernetesDestroyAssociatedResourcesSelective: (input: {
    /** A list of IDs for associated load balancers to destroy along with the cluster. */
    load_balancers?: (string)[];
    /** A list of IDs for associated volumes to destroy along with the cluster. */
    volumes?: (string)[];
    /** A list of IDs for associated volume snapshots to destroy along with the cluster. */
    volume_snapshots?: (string)[];
    /** A unique ID that can be used to reference a Kubernetes cluster. */
    cluster_id: string;
  }) => Promise<undefined>;

  /**
   * To delete a Kubernetes cluster with all of its associated resources, send a DELETE request to `/v2/kubernetes/clusters/$K8S_CLUSTER_ID/destroy_with_associated_resources/dangerous`. A 204 status code with no body will be returned in response to a successful request. 
   */
  kubernetesDestroyAssociatedResourcesDangerous: (input: {
    /** A unique ID that can be used to reference a Kubernetes cluster. */
    cluster_id: string;
  }) => Promise<undefined>;

  /**
   * This endpoint returns a kubeconfig file in YAML format. It can be used to connect to and administer the cluster using the Kubernetes command line tool, `kubectl`, or other programs supporting kubeconfig files (e.g., client libraries).  The resulting kubeconfig file uses token-based authentication for clusters supporting it, and certificate-based authentication otherwise. For a list of supported versions and more information, see "[How to Connect to a DigitalOcean Kubernetes Cluster](https://docs.digitalocean.com/products/kubernetes/how-to/connect-to-cluster/)".  To retrieve a kubeconfig file for use with a Kubernetes cluster, send a GET request to `/v2/kubernetes/clusters/$K8S_CLUSTER_ID/kubeconfig`.  Clusters supporting token-based authentication may define an expiration by passing a duration in seconds as a query parameter to `/v2/kubernetes/clusters/$K8S_CLUSTER_ID/kubeconfig?expiry_seconds=$DURATION_IN_SECONDS`. If not set or 0, then the token will have a 7 day expiry. The query parameter has no impact for other kubeconfig types.  Using an `sso` kubeconfig type requires `doctl` to be installed to handle the client side of the OAuth2 flow.  Kubernetes Roles granted to a user are derived from that user's DigitalOcean role. Predefined roles (Owner, Member, Modifier etc.) have an automatic mapping to Kubernetes roles. Custom roles are not automatically mapped to any Kubernetes roles, and require [additional configuration](https://docs.digitalocean.com/products/kubernetes/how-to/set-up-custom-rolebindings/) by a cluster administrator. 
   */
  kubernetesGetKubeconfig: (input: {
    /** A unique ID that can be used to reference a Kubernetes cluster. */
    cluster_id: string;
    /** The duration in seconds that the returned Kubernetes credentials will be valid. If not set or 0, the credentials will have a 7 day expiry. */
    expiry_seconds?: number;
    /** The type of credentials to return in the kubeconfig. When omitted, the default credential type for the cluster is used: `sso` for clusters with SSO enabled, `token` for clusters without SSO enabled.  */
    type?: "token" | "sso";
  }) => Promise<undefined>;

  /**
   * This endpoint returns a JSON object . It can be used to programmatically construct Kubernetes clients which cannot parse kubeconfig files.  The resulting JSON object contains token-based authentication for clusters supporting it, and certificate-based authentication otherwise. For a list of supported versions and more information, see "[How to Connect to a DigitalOcean Kubernetes Cluster](https://docs.digitalocean.com/products/kubernetes/how-to/connect-to-cluster/)".  To retrieve credentials for accessing a Kubernetes cluster, send a GET request to `/v2/kubernetes/clusters/$K8S_CLUSTER_ID/credentials`.  Clusters supporting token-based authentication may define an expiration by passing a duration in seconds as a query parameter to `/v2/kubernetes/clusters/$K8S_CLUSTER_ID/credentials?expiry_seconds=$DURATION_IN_SECONDS`. If not set or 0, then the token will have a 7 day expiry. The query parameter has no impact in certificate-based authentication. 
   */
  kubernetesGetCredentials: (input: {
    /** A unique ID that can be used to reference a Kubernetes cluster. */
    cluster_id: string;
    /** The duration in seconds that the returned Kubernetes credentials will be valid. If not set or 0, the credentials will have a 7 day expiry. */
    expiry_seconds?: number;
  }) => Promise<Credentials>;

  /**
   * To determine whether a cluster can be upgraded, and the versions to which it can be upgraded, send a GET request to `/v2/kubernetes/clusters/$K8S_CLUSTER_ID/upgrades`. 
   */
  kubernetesGetAvailableUpgrades: (input: {
    /** A unique ID that can be used to reference a Kubernetes cluster. */
    cluster_id: string;
  }) => Promise<{ available_upgrade_versions?: (KubernetesVersion)[] | null }>;

  /**
   * To immediately upgrade a Kubernetes cluster to a newer patch release of Kubernetes, send a POST request to `/v2/kubernetes/clusters/$K8S_CLUSTER_ID/upgrade`. The body of the request must specify a version attribute.  Available upgrade versions for a cluster can be fetched from `/v2/kubernetes/clusters/$K8S_CLUSTER_ID/upgrades`. 
   */
  kubernetesUpgradeCluster: (input: {
    /** The slug identifier for the version of Kubernetes that the cluster will be upgraded to. */
    version?: string;
    /** A unique ID that can be used to reference a Kubernetes cluster. */
    cluster_id: string;
  }) => Promise<undefined>;

  /**
   * To list all of the node pools in a Kubernetes clusters, send a GET request to `/v2/kubernetes/clusters/$K8S_CLUSTER_ID/node_pools`. 
   */
  kubernetesListNodePools: (input: {
    /** A unique ID that can be used to reference a Kubernetes cluster. */
    cluster_id: string;
  }) => Promise<{ node_pools?: (KubernetesNodePool)[] }>;

  /**
   * To add an additional node pool to a Kubernetes clusters, send a POST request to `/v2/kubernetes/clusters/$K8S_CLUSTER_ID/node_pools` with the following attributes. 
   */
  kubernetesAddNodePool: (input: {
    /** The slug identifier for the type of Droplet used as workers in the node pool. */
    size: string;
    /** A human-readable name for the node pool. */
    name: string;
    /** The number of Droplet instances in the node pool. */
    count: number;
    /** An array containing the tags applied to the node pool. All node pools are automatically tagged `k8s`, `k8s-worker`, and `k8s:$K8S_CLUSTER_ID`. <br><br>Requires `tag:read` scope. */
    tags?: (string)[];
    /** An object of key/value mappings specifying labels to apply to all nodes in a pool. Labels will automatically be applied to all existing nodes and any subsequent nodes added to the pool. Note that when a label is removed, it is not deleted from the nodes in the pool. */
    labels?: { [key: string]: unknown } | null;
    /** An array of taints to apply to all nodes in a pool. Taints will automatically be applied to all existing nodes and any subsequent nodes added to the pool. When a taint is removed, it is deleted from all nodes in the pool. */
    taints?: (KubernetesNodePoolTaint)[];
    /** A boolean value indicating whether auto-scaling is enabled for this node pool. */
    auto_scale?: boolean;
    /** The minimum number of nodes that this node pool can be auto-scaled to. The value will be `0` if `auto_scale` is set to `false`. */
    min_nodes?: number;
    /** The maximum number of nodes that this node pool can be auto-scaled to. The value will be `0` if `auto_scale` is set to `false`. */
    max_nodes?: number;
    /** A unique ID that can be used to reference a Kubernetes cluster. */
    cluster_id: string;
  }) => Promise<{ node_pool?: KubernetesNodePool }>;

  /**
   * To show information about a specific node pool in a Kubernetes cluster, send a GET request to `/v2/kubernetes/clusters/$K8S_CLUSTER_ID/node_pools/$NODE_POOL_ID`. 
   */
  kubernetesGetNodePool: (input: {
    /** A unique ID that can be used to reference a Kubernetes cluster. */
    cluster_id: string;
    /** A unique ID that can be used to reference a Kubernetes node pool. */
    node_pool_id: string;
  }) => Promise<{ node_pool?: KubernetesNodePool }>;

  /**
   * To update the name of a node pool, edit the tags applied to it, or adjust its number of nodes, send a PUT request to `/v2/kubernetes/clusters/$K8S_CLUSTER_ID/node_pools/$NODE_POOL_ID` with the following attributes. 
   */
  kubernetesUpdateNodePool: (input: {
    /** A human-readable name for the node pool. */
    name: string;
    /** The number of Droplet instances in the node pool. */
    count: number;
    /** An array containing the tags applied to the node pool. All node pools are automatically tagged `k8s`, `k8s-worker`, and `k8s:$K8S_CLUSTER_ID`. <br><br>Requires `tag:read` scope. */
    tags?: (string)[];
    /** An object of key/value mappings specifying labels to apply to all nodes in a pool. Labels will automatically be applied to all existing nodes and any subsequent nodes added to the pool. Note that when a label is removed, it is not deleted from the nodes in the pool. */
    labels?: { [key: string]: unknown } | null;
    /** An array of taints to apply to all nodes in a pool. Taints will automatically be applied to all existing nodes and any subsequent nodes added to the pool. When a taint is removed, it is deleted from all nodes in the pool. */
    taints?: (KubernetesNodePoolTaint)[];
    /** A boolean value indicating whether auto-scaling is enabled for this node pool. */
    auto_scale?: boolean;
    /** The minimum number of nodes that this node pool can be auto-scaled to. The value will be `0` if `auto_scale` is set to `false`. */
    min_nodes?: number;
    /** The maximum number of nodes that this node pool can be auto-scaled to. The value will be `0` if `auto_scale` is set to `false`. */
    max_nodes?: number;
    /** A unique ID that can be used to reference a Kubernetes cluster. */
    cluster_id: string;
    /** A unique ID that can be used to reference a Kubernetes node pool. */
    node_pool_id: string;
  }) => Promise<{ node_pool?: KubernetesNodePool }>;

  /**
   * To delete a node pool, send a DELETE request to `/v2/kubernetes/clusters/$K8S_CLUSTER_ID/node_pools/$NODE_POOL_ID`.  A 204 status code with no body will be returned in response to a successful request. Nodes in the pool will subsequently be drained and deleted. 
   */
  kubernetesDeleteNodePool: (input: {
    /** A unique ID that can be used to reference a Kubernetes cluster. */
    cluster_id: string;
    /** A unique ID that can be used to reference a Kubernetes node pool. */
    node_pool_id: string;
  }) => Promise<undefined>;

  /**
   * To delete a single node in a pool, send a DELETE request to `/v2/kubernetes/clusters/$K8S_CLUSTER_ID/node_pools/$NODE_POOL_ID/nodes/$NODE_ID`.  Appending the `skip_drain=1` query parameter to the request causes node draining to be skipped. Omitting the query parameter or setting its value to `0` carries out draining prior to deletion.  Appending the `replace=1` query parameter to the request causes the node to be replaced by a new one after deletion. Omitting the query parameter or setting its value to `0` deletes without replacement. 
   */
  kubernetesDeleteNode: (input: {
    /** A unique ID that can be used to reference a Kubernetes cluster. */
    cluster_id: string;
    /** A unique ID that can be used to reference a Kubernetes node pool. */
    node_pool_id: string;
    /** A unique ID that can be used to reference a node in a Kubernetes node pool. */
    node_id: string;
    /** Specifies whether or not to drain workloads from a node before it is deleted. Setting it to `1` causes node draining to be skipped. Omitting the query parameter or setting its value to `0` carries out draining prior to deletion. */
    skip_drain?: number;
    /** Specifies whether or not to replace a node after it has been deleted. Setting it to `1` causes the node to be replaced by a new one after deletion. Omitting the query parameter or setting its value to `0` deletes without replacement. */
    replace?: number;
  }) => Promise<undefined>;

  /**
   * The endpoint has been deprecated. Please use the DELETE `/v2/kubernetes/clusters/$K8S_CLUSTER_ID/node_pools/$NODE_POOL_ID/nodes/$NODE_ID` method instead. 
   */
  kubernetesRecycleNodePool: (input: {
    nodes?: (string)[];
    /** A unique ID that can be used to reference a Kubernetes cluster. */
    cluster_id: string;
    /** A unique ID that can be used to reference a Kubernetes node pool. */
    node_pool_id: string;
  }) => Promise<undefined>;

  /**
   * To show information the user associated with a Kubernetes cluster, send a GET request to `/v2/kubernetes/clusters/$K8S_CLUSTER_ID/user`. 
   */
  kubernetesGetClusterUser: (input: {
    /** A unique ID that can be used to reference a Kubernetes cluster. */
    cluster_id: string;
  }) => Promise<User>;

  /**
   * To list the versions of Kubernetes available for use, the regions that support Kubernetes, and the available node sizes, send a GET request to `/v2/kubernetes/options`.
   */
  kubernetesListOptions: () => Promise<KubernetesOptions>;

  /**
   * To request clusterlint diagnostics for your cluster, send a GET request to `/v2/kubernetes/clusters/$K8S_CLUSTER_ID/clusterlint`. If the `run_id` query parameter is provided, then the diagnostics for the specific run is fetched. By default, the latest results are shown.  To find out how to address clusterlint feedback, please refer to [the clusterlint check documentation](https://github.com/digitalocean/clusterlint/blob/master/checks.md). 
   */
  kubernetesGetClusterLintResults: (input: {
    /** A unique ID that can be used to reference a Kubernetes cluster. */
    cluster_id: string;
    /** Specifies the clusterlint run whose results will be retrieved. */
    run_id?: string;
  }) => Promise<ClusterlintResults>;

  /**
   * Clusterlint helps operators conform to Kubernetes best practices around resources, security and reliability to avoid common problems while operating or upgrading the clusters.  To request a clusterlint run on your cluster, send a POST request to `/v2/kubernetes/clusters/$K8S_CLUSTER_ID/clusterlint`. This will run all checks present in the `doks` group by default, if a request body is not specified. Optionally specify the below attributes.  For information about the available checks, please refer to [the clusterlint check documentation](https://github.com/digitalocean/clusterlint/blob/master/checks.md). 
   */
  kubernetesRunClusterLint: (input: {
    /** An array of check groups that will be run when clusterlint executes checks. */
    include_groups?: (string)[];
    /** An array of checks that will be run when clusterlint executes checks. */
    include_checks?: (string)[];
    /** An array of check groups that will be omitted when clusterlint executes checks. */
    exclude_groups?: (string)[];
    /** An array of checks that will be run when clusterlint executes checks. */
    exclude_checks?: (string)[];
    /** A unique ID that can be used to reference a Kubernetes cluster. */
    cluster_id: string;
  }) => Promise<{ run_id?: string }>;

  /**
   * To integrate the container registry with Kubernetes clusters, send a POST request to `/v2/kubernetes/registry`.
   */
  kubernetesAddRegistry: (input: {
    /** An array containing the UUIDs of Kubernetes clusters. */
    cluster_uuids?: (string)[];
  }) => Promise<undefined>;

  /**
   * To remove the container registry from Kubernetes clusters, send a DELETE request to `/v2/kubernetes/registry`.
   */
  kubernetesRemoveRegistry: (input: {
    /** An array containing the UUIDs of Kubernetes clusters. */
    cluster_uuids?: (string)[];
  }) => Promise<undefined>;

  /**
   * To integrate the container registries with Kubernetes clusters, send a POST request to `/v2/kubernetes/registries`.
   */
  kubernetesAddRegistries: (input: {
    /** An array containing the UUIDs of Kubernetes clusters. */
    cluster_uuids?: (string)[];
    /** An array containing the registry names. */
    registries?: (string)[];
  }) => Promise<undefined>;

  /**
   * To remove the container registries from Kubernetes clusters, send a DELETE request to `/v2/kubernetes/registries`.
   */
  kubernetesRemoveRegistries: (input: {
    /** An array containing the UUIDs of Kubernetes clusters. */
    cluster_uuids?: (string)[];
    /** An array containing the registry names. */
    registries?: (string)[];
  }) => Promise<undefined>;

  /**
   * To retrieve status messages for a Kubernetes cluster, send a GET request to `/v2/kubernetes/clusters/$K8S_CLUSTER_ID/status_messages`. Status messages inform users of any issues that come up during the cluster lifecycle. 
   */
  kubernetesGetStatusMessages: (input: {
    /** A unique ID that can be used to reference a Kubernetes cluster. */
    cluster_id: string;
    /** A timestamp used to return status messages emitted since the specified time. The timestamp should be in ISO8601 format. */
    since?: string;
  }) => Promise<{ messages?: (StatusMessages)[] }>;

  /**
   * To list all of the load balancer instances on your account, send a GET request to `/v2/load_balancers`. 
   */
  loadBalancersList: (input: {
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ load_balancers?: (LoadBalancer)[] } & Pagination & Meta>;

  /**
   * To create a new load balancer instance, send a POST request to `/v2/load_balancers`.  You can specify the Droplets that will sit behind the load balancer using one of two methods:  * Set `droplet_ids` to a list of specific Droplet IDs. * Set `tag` to the name of a tag. All Droplets with this tag applied will be   assigned to the load balancer. Additional Droplets will be automatically   assigned as they are tagged.  These methods are mutually exclusive. 
   */
  loadBalancersCreate: (input: {
    body: LoadBalancerCreate;
  }) => Promise<{ load_balancer?: LoadBalancer }>;

  /**
   * To show information about a load balancer instance, send a GET request to `/v2/load_balancers/$LOAD_BALANCER_ID`. 
   */
  loadBalancersGet: (input: {
    /** A unique identifier for a load balancer. */
    lb_id: string;
  }) => Promise<{ load_balancer?: LoadBalancer }>;

  /**
   * To update a load balancer's settings, send a PUT request to `/v2/load_balancers/$LOAD_BALANCER_ID`. The request should contain a full representation of the load balancer including existing attributes. It may contain _one of_ the `droplets_ids` or `tag` attributes as they are mutually exclusive. **Note that any attribute that is not provided will be reset to its default value.** 
   */
  loadBalancersUpdate: (input: {
    body: LoadBalancerCreate;
    /** A unique identifier for a load balancer. */
    lb_id: string;
  }) => Promise<{ load_balancer?: LoadBalancer }>;

  /**
   * To delete a load balancer instance, disassociating any Droplets assigned to it and removing it from your account, send a DELETE request to `/v2/load_balancers/$LOAD_BALANCER_ID`.  A successful request will receive a 204 status code with no body in response. This indicates that the request was processed successfully. 
   */
  loadBalancersDelete: (input: {
    /** A unique identifier for a load balancer. */
    lb_id: string;
  }) => Promise<undefined>;

  /**
   * To delete a Global load balancer CDN cache, send a DELETE request to `/v2/load_balancers/$LOAD_BALANCER_ID/cache`.  A successful request will receive a 204 status code with no body in response. This indicates that the request was processed successfully. 
   */
  loadBalancersDeleteCache: (input: {
    /** A unique identifier for a load balancer. */
    lb_id: string;
  }) => Promise<undefined>;

  /**
   * To assign a Droplet to a load balancer instance, send a POST request to `/v2/load_balancers/$LOAD_BALANCER_ID/droplets`. In the body of the request, there should be a `droplet_ids` attribute containing a list of Droplet IDs. Individual Droplets can not be added to a load balancer configured with a Droplet tag. Attempting to do so will result in a "422 Unprocessable Entity" response from the API.  No response body will be sent back, but the response code will indicate success. Specifically, the response code will be a 204, which means that the action was successful with no returned body data. 
   */
  loadBalancersAddDroplets: (input: {
    /** An array containing the IDs of the Droplets assigned to the load balancer. */
    droplet_ids: (number)[];
    /** A unique identifier for a load balancer. */
    lb_id: string;
  }) => Promise<undefined>;

  /**
   * To remove a Droplet from a load balancer instance, send a DELETE request to `/v2/load_balancers/$LOAD_BALANCER_ID/droplets`. In the body of the request, there should be a `droplet_ids` attribute containing a list of Droplet IDs.  No response body will be sent back, but the response code will indicate success. Specifically, the response code will be a 204, which means that the action was successful with no returned body data. 
   */
  loadBalancersRemoveDroplets: (input: {
    /** An array containing the IDs of the Droplets assigned to the load balancer. */
    droplet_ids: (number)[];
    /** A unique identifier for a load balancer. */
    lb_id: string;
  }) => Promise<undefined>;

  /**
   * To add an additional forwarding rule to a load balancer instance, send a POST request to `/v2/load_balancers/$LOAD_BALANCER_ID/forwarding_rules`. In the body of the request, there should be a `forwarding_rules` attribute containing an array of rules to be added.  No response body will be sent back, but the response code will indicate success. Specifically, the response code will be a 204, which means that the action was successful with no returned body data. 
   */
  loadBalancersAddForwardingRules: (input: {
    forwarding_rules: (ForwardingRule)[];
    /** A unique identifier for a load balancer. */
    lb_id: string;
  }) => Promise<undefined>;

  /**
   * To remove forwarding rules from a load balancer instance, send a DELETE request to `/v2/load_balancers/$LOAD_BALANCER_ID/forwarding_rules`. In the body of the request, there should be a `forwarding_rules` attribute containing an array of rules to be removed.  No response body will be sent back, but the response code will indicate success. Specifically, the response code will be a 204, which means that the action was successful with no returned body data. 
   */
  loadBalancersRemoveForwardingRules: (input: {
    forwarding_rules: (ForwardingRule)[];
    /** A unique identifier for a load balancer. */
    lb_id: string;
  }) => Promise<undefined>;

  /**
   * Returns all alert policies that are configured for the given account. To List all alert policies, send a GET request to `/v2/monitoring/alerts`.
   */
  monitoringListAlertPolicy: (input: {
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<ListAlertPolicy & Pagination & Meta>;

  /**
   * To create a new alert, send a POST request to `/v2/monitoring/alerts`.
   */
  monitoringCreateAlertPolicy: (input: {
    alerts: Alerts;
    compare: "GreaterThan" | "LessThan";
    description: string;
    enabled: boolean;
    entities: (string)[];
    tags: (string)[];
    type: "v1/insights/droplet/load_1" | "v1/insights/droplet/load_5" | "v1/insights/droplet/load_15" | "v1/insights/droplet/memory_utilization_percent" | "v1/insights/droplet/disk_utilization_percent" | "v1/insights/droplet/cpu" | "v1/insights/droplet/disk_read" | "v1/insights/droplet/disk_write" | "v1/insights/droplet/public_outbound_bandwidth" | "v1/insights/droplet/public_inbound_bandwidth" | "v1/insights/droplet/private_outbound_bandwidth" | "v1/insights/droplet/private_inbound_bandwidth" | "v1/insights/lbaas/avg_cpu_utilization_percent" | "v1/insights/lbaas/connection_utilization_percent" | "v1/insights/lbaas/droplet_health" | "v1/insights/lbaas/tls_connections_per_second_utilization_percent" | "v1/insights/lbaas/increase_in_http_error_rate_percentage_5xx" | "v1/insights/lbaas/increase_in_http_error_rate_percentage_4xx" | "v1/insights/lbaas/increase_in_http_error_rate_count_5xx" | "v1/insights/lbaas/increase_in_http_error_rate_count_4xx" | "v1/insights/lbaas/high_http_request_response_time" | "v1/insights/lbaas/high_http_request_response_time_50p" | "v1/insights/lbaas/high_http_request_response_time_95p" | "v1/insights/lbaas/high_http_request_response_time_99p" | "v1/dbaas/alerts/load_15_alerts" | "v1/dbaas/alerts/memory_utilization_alerts" | "v1/dbaas/alerts/disk_utilization_alerts" | "v1/dbaas/alerts/cpu_alerts" | "v1/droplet/autoscale_alerts/current_instances" | "v1/droplet/autoscale_alerts/target_instances" | "v1/droplet/autoscale_alerts/current_cpu_utilization" | "v1/droplet/autoscale_alerts/target_cpu_utilization" | "v1/droplet/autoscale_alerts/current_memory_utilization" | "v1/droplet/autoscale_alerts/target_memory_utilization" | "v1/droplet/autoscale_alerts/scale_up" | "v1/droplet/autoscale_alerts/scale_down";
    value: number;
    window: "5m" | "10m" | "30m" | "1h";
  }) => Promise<{ policy?: AlertPolicy }>;

  /**
   * To retrieve a given alert policy, send a GET request to `/v2/monitoring/alerts/{alert_uuid}`
   */
  monitoringGetAlertPolicy: (input: {
    /** A unique identifier for an alert policy. */
    alert_uuid: string;
  }) => Promise<{ policy?: AlertPolicy }>;

  /**
   * To update en existing policy, send a PUT request to `v2/monitoring/alerts/{alert_uuid}`.
   */
  monitoringUpdateAlertPolicy: (input: {
    alerts: Alerts;
    compare: "GreaterThan" | "LessThan";
    description: string;
    enabled: boolean;
    entities: (string)[];
    tags: (string)[];
    type: "v1/insights/droplet/load_1" | "v1/insights/droplet/load_5" | "v1/insights/droplet/load_15" | "v1/insights/droplet/memory_utilization_percent" | "v1/insights/droplet/disk_utilization_percent" | "v1/insights/droplet/cpu" | "v1/insights/droplet/disk_read" | "v1/insights/droplet/disk_write" | "v1/insights/droplet/public_outbound_bandwidth" | "v1/insights/droplet/public_inbound_bandwidth" | "v1/insights/droplet/private_outbound_bandwidth" | "v1/insights/droplet/private_inbound_bandwidth" | "v1/insights/lbaas/avg_cpu_utilization_percent" | "v1/insights/lbaas/connection_utilization_percent" | "v1/insights/lbaas/droplet_health" | "v1/insights/lbaas/tls_connections_per_second_utilization_percent" | "v1/insights/lbaas/increase_in_http_error_rate_percentage_5xx" | "v1/insights/lbaas/increase_in_http_error_rate_percentage_4xx" | "v1/insights/lbaas/increase_in_http_error_rate_count_5xx" | "v1/insights/lbaas/increase_in_http_error_rate_count_4xx" | "v1/insights/lbaas/high_http_request_response_time" | "v1/insights/lbaas/high_http_request_response_time_50p" | "v1/insights/lbaas/high_http_request_response_time_95p" | "v1/insights/lbaas/high_http_request_response_time_99p" | "v1/dbaas/alerts/load_15_alerts" | "v1/dbaas/alerts/memory_utilization_alerts" | "v1/dbaas/alerts/disk_utilization_alerts" | "v1/dbaas/alerts/cpu_alerts" | "v1/droplet/autoscale_alerts/current_instances" | "v1/droplet/autoscale_alerts/target_instances" | "v1/droplet/autoscale_alerts/current_cpu_utilization" | "v1/droplet/autoscale_alerts/target_cpu_utilization" | "v1/droplet/autoscale_alerts/current_memory_utilization" | "v1/droplet/autoscale_alerts/target_memory_utilization" | "v1/droplet/autoscale_alerts/scale_up" | "v1/droplet/autoscale_alerts/scale_down";
    value: number;
    window: "5m" | "10m" | "30m" | "1h";
    /** A unique identifier for an alert policy. */
    alert_uuid: string;
  }) => Promise<{ policy?: AlertPolicy }>;

  /**
   * To delete an alert policy, send a DELETE request to `/v2/monitoring/alerts/{alert_uuid}`
   */
  monitoringDeleteAlertPolicy: (input: {
    /** A unique identifier for an alert policy. */
    alert_uuid: string;
  }) => Promise<undefined>;

  /**
   * To retrieve bandwidth metrics for a given Droplet, send a GET request to `/v2/monitoring/metrics/droplet/bandwidth`. Use the `interface` query parameter to specify if the results should be for the `private` or `public` interface. Use the `direction` query parameter to specify if the results should be for `inbound` or `outbound` traffic. The metrics in the response body are in megabits per second (Mbps).
   */
  monitoringGetDropletBandwidthMetrics: (input: {
    /** The droplet ID. */
    host_id: string;
    /** The network interface. */
    interface: "private" | "public";
    /** The traffic direction. */
    direction: "inbound" | "outbound";
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve CPU metrics for a given droplet, send a GET request to `/v2/monitoring/metrics/droplet/cpu`.
   */
  monitoringGetDropletCpuMetrics: (input: {
    /** The droplet ID. */
    host_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve filesystem free metrics for a given droplet, send a GET request to `/v2/monitoring/metrics/droplet/filesystem_free`.
   */
  monitoringGetDropletFilesystemFreeMetrics: (input: {
    /** The droplet ID. */
    host_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve filesystem size metrics for a given droplet, send a GET request to `/v2/monitoring/metrics/droplet/filesystem_size`.
   */
  monitoringGetDropletFilesystemSizeMetrics: (input: {
    /** The droplet ID. */
    host_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve 1 minute load average metrics for a given droplet, send a GET request to `/v2/monitoring/metrics/droplet/load_1`.
   */
  monitoringGetDropletLoad1Metrics: (input: {
    /** The droplet ID. */
    host_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve 5 minute load average metrics for a given droplet, send a GET request to `/v2/monitoring/metrics/droplet/load_5`.
   */
  monitoringGetDropletLoad5Metrics: (input: {
    /** The droplet ID. */
    host_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve 15 minute load average metrics for a given droplet, send a GET request to `/v2/monitoring/metrics/droplet/load_15`.
   */
  monitoringGetDropletLoad15Metrics: (input: {
    /** The droplet ID. */
    host_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve cached memory metrics for a given droplet, send a GET request to `/v2/monitoring/metrics/droplet/memory_cached`.
   */
  monitoringGetDropletMemoryCachedMetrics: (input: {
    /** The droplet ID. */
    host_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve free memory metrics for a given droplet, send a GET request to `/v2/monitoring/metrics/droplet/memory_free`.
   */
  monitoringGetDropletMemoryFreeMetrics: (input: {
    /** The droplet ID. */
    host_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve total memory metrics for a given droplet, send a GET request to `/v2/monitoring/metrics/droplet/memory_total`.
   */
  monitoringGetDropletMemoryTotalMetrics: (input: {
    /** The droplet ID. */
    host_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve available memory metrics for a given droplet, send a GET request to `/v2/monitoring/metrics/droplet/memory_available`.
   */
  monitoringGetDropletMemoryAvailableMetrics: (input: {
    /** The droplet ID. */
    host_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve memory percentage metrics for a given app, send a GET request to `/v2/monitoring/metrics/apps/memory_percentage`.
   */
  monitoringGetAppMemoryPercentageMetrics: (input: {
    /** The app UUID. */
    app_id: string;
    /** The app component name. */
    app_component?: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve cpu percentage metrics for a given app, send a GET request to `/v2/monitoring/metrics/apps/cpu_percentage`.
   */
  monitoringGetAppCpuPercentageMetrics: (input: {
    /** The app UUID. */
    app_id: string;
    /** The app component name. */
    app_component?: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve restart count metrics for a given app, send a GET request to `/v2/monitoring/metrics/apps/restart_count`.
   */
  monitoringGetAppRestartCountMetricsYml: (input: {
    /** The app UUID. */
    app_id: string;
    /** The app component name. */
    app_component?: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve frontend total current active connections for a given load balancer, send a GET request to `/v2/monitoring/metrics/load_balancer/frontend_connections_current`.
   */
  monitoringGetLbFrontendConnectionsCurrent: (input: {
    /** A unique identifier for a load balancer. */
    lb_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve frontend max connections limit for a given load balancer, send a GET request to `/v2/monitoring/metrics/load_balancer/frontend_connections_limit`.
   */
  monitoringGetLbFrontendConnectionsLimit: (input: {
    /** A unique identifier for a load balancer. */
    lb_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve frontend average percentage CPU utilization for a given load balancer, send a GET request to `/v2/monitoring/metrics/load_balancer/frontend_cpu_utilization`.
   */
  monitoringGetLbFrontendCpuUtilization: (input: {
    /** A unique identifier for a load balancer. */
    lb_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve firewall dropped bytes for a given load balancer, send a GET request to `/v2/monitoring/metrics/load_balancer/frontend_firewall_dropped_bytes`. This is currently only supported for network load balancers.
   */
  monitoringGetLbFrontendFirewallDroppedBytes: (input: {
    /** A unique identifier for a load balancer. */
    lb_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve firewall dropped packets per second for a given load balancer, send a GET request to `/v2/monitoring/metrics/load_balancer/frontend_firewall_dropped_packets`. This is currently only supported for network load balancers.
   */
  monitoringGetLbFrontendFirewallDroppedPackets: (input: {
    /** A unique identifier for a load balancer. */
    lb_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve frontend HTTP rate of response code for a given load balancer, send a GET request to `/v2/monitoring/metrics/load_balancer/frontend_http_responses`.
   */
  monitoringGetLbFrontendHttpResponses: (input: {
    /** A unique identifier for a load balancer. */
    lb_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve frontend HTTP requests per second for a given load balancer, send a GET request to `/v2/monitoring/metrics/load_balancer/frontend_http_requests_per_second`.
   */
  monitoringGetLbFrontendHttpRequestsPerSecond: (input: {
    /** A unique identifier for a load balancer. */
    lb_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve frontend HTTP throughput in bytes per second for a given load balancer, send a GET request to `/v2/monitoring/metrics/load_balancer/frontend_network_throughput_http`.
   */
  monitoringGetLbFrontendNetworkThroughputHttp: (input: {
    /** A unique identifier for a load balancer. */
    lb_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve frontend UDP throughput in bytes per second for a given load balancer, send a GET request to `/v2/monitoring/metrics/load_balancer/frontend_network_throughput_udp`.
   */
  monitoringGetLbFrontendNetworkThroughputUdp: (input: {
    /** A unique identifier for a load balancer. */
    lb_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve frontend TCP throughput in bytes per second for a given load balancer, send a GET request to `/v2/monitoring/metrics/load_balancer/frontend_network_throughput_tcp`.
   */
  monitoringGetLbFrontendNetworkThroughputTcp: (input: {
    /** A unique identifier for a load balancer. */
    lb_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve frontend TCP throughput in bytes per second for a given load balancer, send a GET request to `/v2/monitoring/metrics/load_balancer/frontend_nlb_tcp_network_throughput`.
   */
  monitoringGetLbFrontendNlbTcpNetworkThroughput: (input: {
    /** A unique identifier for a load balancer. */
    lb_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve frontend UDP throughput in bytes per second for a given load balancer, send a GET request to `/v2/monitoring/metrics/load_balancer/frontend_nlb_udp_network_throughput`.
   */
  monitoringGetLbFrontendNlbUdpNetworkThroughput: (input: {
    /** A unique identifier for a load balancer. */
    lb_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve frontend current TLS connections rate for a given load balancer, send a GET request to `/v2/monitoring/metrics/load_balancer/frontend_tls_connections_current`.
   */
  monitoringGetLbFrontendTlsConnectionsCurrent: (input: {
    /** A unique identifier for a load balancer. */
    lb_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve frontend max TLS connections limit for a given load balancer, send a GET request to `/v2/monitoring/metrics/load_balancer/frontend_tls_connections_limit`.
   */
  monitoringGetLbFrontendTlsConnectionsLimit: (input: {
    /** A unique identifier for a load balancer. */
    lb_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve frontend closed TLS connections for exceeded rate limit for a given load balancer, send a GET request to `/v2/monitoring/metrics/load_balancer/frontend_tls_connections_exceeding_rate_limit`.
   */
  monitoringGetLbFrontendTlsConnectionsExceedingRateLimit: (input: {
    /** A unique identifier for a load balancer. */
    lb_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve Droplets average HTTP session duration in seconds for a given load balancer, send a GET request to `/v2/monitoring/metrics/load_balancer/droplets_http_session_duration_avg`.
   */
  monitoringGetLbDropletsHttpSessionDurationAvg: (input: {
    /** A unique identifier for a load balancer. */
    lb_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve Droplets 50th percentile HTTP session duration in seconds for a given load balancer, send a GET request to `/v2/monitoring/metrics/load_balancer/droplets_http_session_duration_50p`.
   */
  monitoringGetLbDropletsHttpSessionDuration50P: (input: {
    /** A unique identifier for a load balancer. */
    lb_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve Droplets 95th percentile HTTP session duration in seconds for a given load balancer, send a GET request to `/v2/monitoring/metrics/load_balancer/droplets_http_session_duration_95p`.
   */
  monitoringGetLbDropletsHttpSessionDuration95P: (input: {
    /** A unique identifier for a load balancer. */
    lb_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve Droplets average HTTP response time in seconds for a given load balancer, send a GET request to `/v2/monitoring/metrics/load_balancer/droplets_http_response_time_avg`.
   */
  monitoringGetLbDropletsHttpResponseTimeAvg: (input: {
    /** A unique identifier for a load balancer. */
    lb_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve Droplets 50th percentile HTTP response time in seconds for a given load balancer, send a GET request to `/v2/monitoring/metrics/load_balancer/droplets_http_response_time_50p`.
   */
  monitoringGetLbDropletsHttpResponseTime50P: (input: {
    /** A unique identifier for a load balancer. */
    lb_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve Droplets 95th percentile HTTP response time in seconds for a given load balancer, send a GET request to `/v2/monitoring/metrics/load_balancer/droplets_http_response_time_95p`.
   */
  monitoringGetLbDropletsHttpResponseTime95P: (input: {
    /** A unique identifier for a load balancer. */
    lb_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve Droplets 99th percentile HTTP response time in seconds for a given load balancer, send a GET request to `/v2/monitoring/metrics/load_balancer/droplets_http_response_time_99p`.
   */
  monitoringGetLbDropletsHttpResponseTime99P: (input: {
    /** A unique identifier for a load balancer. */
    lb_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve Droplets queue size for a given load balancer, send a GET request to `/v2/monitoring/metrics/load_balancer/droplets_queue_size`.
   */
  monitoringGetLbDropletsQueueSize: (input: {
    /** A unique identifier for a load balancer. */
    lb_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve Droplets HTTP rate of response code for a given load balancer, send a GET request to `/v2/monitoring/metrics/load_balancer/droplets_http_responses`.
   */
  monitoringGetLbDropletsHttpResponses: (input: {
    /** A unique identifier for a load balancer. */
    lb_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve Droplets active connections for a given load balancer, send a GET request to `/v2/monitoring/metrics/load_balancer/droplets_connections`.
   */
  monitoringGetLbDropletsConnections: (input: {
    /** A unique identifier for a load balancer. */
    lb_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve Droplets health check status for a given load balancer, send a GET request to `/v2/monitoring/metrics/load_balancer/droplets_health_checks`.
   */
  monitoringGetLbDropletsHealthChecks: (input: {
    /** A unique identifier for a load balancer. */
    lb_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve Droplets downtime status for a given load balancer, send a GET request to `/v2/monitoring/metrics/load_balancer/droplets_downtime`.
   */
  monitoringGetLbDropletsDowntime: (input: {
    /** A unique identifier for a load balancer. */
    lb_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve the current size for a given Droplet Autoscale Pool, send a GET request to `/v2/monitoring/metrics/droplet_autoscale/current_instances`.
   */
  monitoringGetDropletAutoscaleCurrentInstances: (input: {
    /** A unique identifier for an autoscale pool. */
    autoscale_pool_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve the target size for a given Droplet Autoscale Pool, send a GET request to `/v2/monitoring/metrics/droplet_autoscale/target_instances`.
   */
  monitoringGetDropletAutoscaleTargetInstances: (input: {
    /** A unique identifier for an autoscale pool. */
    autoscale_pool_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve the current average CPU utilization for a given Droplet Autoscale Pool, send a GET request to `/v2/monitoring/metrics/droplet_autoscale/current_cpu_utilization`.
   */
  monitoringGetDropletAutoscaleCurrentCpuUtilizationYml: (input: {
    /** A unique identifier for an autoscale pool. */
    autoscale_pool_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve the target average CPU utilization for a given Droplet Autoscale Pool, send a GET request to `/v2/monitoring/metrics/droplet_autoscale/target_cpu_utilization`.
   */
  monitoringGetDropletAutoscaleTargetCpuUtilization: (input: {
    /** A unique identifier for an autoscale pool. */
    autoscale_pool_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve the current average memory utilization for a given Droplet Autoscale Pool, send a GET request to `/v2/monitoring/metrics/droplet_autoscale/current_memory_utilization`.
   */
  monitoringGetDropletAutoscaleCurrentMemoryUtilization: (input: {
    /** A unique identifier for an autoscale pool. */
    autoscale_pool_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To retrieve the target average memory utilization for a given Droplet Autoscale Pool, send a GET request to `/v2/monitoring/metrics/droplet_autoscale/target_memory_utilization`.
   */
  monitoringGetDropletAutoscaleTargetMemoryUtilization: (input: {
    /** A unique identifier for an autoscale pool. */
    autoscale_pool_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * Retrieve CPU usage (percent) for a MySQL cluster. Response is a time series of cluster-level CPU usage. Use **aggregate** to get avg, max, or min over the range.
   */
  monitoringGetDatabaseMysqlCpuUsage: (input: {
    /** The DBaaS cluster UUID (database ID). */
    db_id: string;
    /** Aggregation over the time range (avg, max, or min). */
    aggregate: "avg" | "max" | "min";
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * Retrieve load metrics for a MySQL cluster. Use **metric** for the window: **load1** (1-minute), **load5** (5-minute), or **load15** (15-minute). Use **aggregate** to get either the average (avg) or maximum (max) over that window over the time range.
   */
  monitoringGetDatabaseMysqlLoad: (input: {
    /** The DBaaS cluster UUID (database ID). */
    db_id: string;
    /** Load window: **load1** (1-minute), **load5** (5-minute), **load15** (15-minute). The value is either average or max over that window, depending on the **aggregate** parameter (avg or max). */
    metric: "load1" | "load5" | "load15";
    /** Aggregation over the time range (avg or max). */
    aggregate: "avg" | "max";
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * Retrieve memory usage (percent) for a MySQL cluster. Use **aggregate** (avg, max, or min) over the time range.
   */
  monitoringGetDatabaseMysqlMemoryUsage: (input: {
    /** The DBaaS cluster UUID (database ID). */
    db_id: string;
    /** Aggregation over the time range (avg, max, or min). */
    aggregate: "avg" | "max" | "min";
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * Retrieve disk usage (percent) for a MySQL cluster. Use **aggregate** (avg, max, or min) over the time range.
   */
  monitoringGetDatabaseMysqlDiskUsage: (input: {
    /** The DBaaS cluster UUID (database ID). */
    db_id: string;
    /** Aggregation over the time range (avg, max, or min). */
    aggregate: "avg" | "max" | "min";
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * Retrieve current threads connected for a MySQL service (gauge).
   */
  monitoringGetDatabaseMysqlThreadsConnected: (input: {
    /** The DBaaS cluster UUID (database ID). */
    db_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * Retrieve threads created rate for a MySQL service (per second).
   */
  monitoringGetDatabaseMysqlThreadsCreatedRate: (input: {
    /** The DBaaS cluster UUID (database ID). */
    db_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * Retrieve active (running) threads for a MySQL service.
   */
  monitoringGetDatabaseMysqlThreadsActive: (input: {
    /** The DBaaS cluster UUID (database ID). */
    db_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * Retrieve index vs sequential reads ratio (percent) for a MySQL service — i.e. percentage of reads using an index.
   */
  monitoringGetDatabaseMysqlIndexVsSequentialReads: (input: {
    /** The DBaaS cluster UUID (database ID). */
    db_id: string;
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * Retrieve operations rate (per second) for a MySQL service. Use **metric** to choose select, insert, update, or delete.
   */
  monitoringGetDatabaseMysqlOpRates: (input: {
    /** The DBaaS cluster UUID (database ID). */
    db_id: string;
    /** Operation type (select, insert, update, or delete). */
    metric: "select" | "insert" | "update" | "delete";
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * Retrieve table I/O throughput (rows per second) for a schema. Requires **schema** and **metric** (insert, fetch, update, delete).
   */
  monitoringGetDatabaseMysqlSchemaThroughput: (input: {
    /** The DBaaS cluster UUID (database ID). */
    db_id: string;
    /** The schema (database) name. */
    schema: string;
    /** Table I/O operation (insert, fetch, update, or delete). */
    metric: "insert" | "fetch" | "update" | "delete";
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * Retrieve table I/O latency (seconds) for a schema. Requires **schema** and **metric** (insert, fetch, update, delete).
   */
  monitoringGetDatabaseMysqlSchemaLatency: (input: {
    /** The DBaaS cluster UUID (database ID). */
    db_id: string;
    /** The schema (database) name. */
    schema: string;
    /** Table I/O operation (insert, fetch, update, or delete). */
    metric: "insert" | "fetch" | "update" | "delete";
    /** UNIX timestamp to start metric window. */
    start: string;
    /** UNIX timestamp to end metric window. */
    end: string;
  }) => Promise<Metrics>;

  /**
   * To list all logging destinations, send a GET request to `/v2/monitoring/sinks/destinations`.
   */
  monitoringListDestinations: () => Promise<{ destinations?: (DestinationOmitCredentials)[] }>;

  /**
   * To create a new destination, send a POST request to `/v2/monitoring/sinks/destinations`.
   */
  monitoringCreateDestination: (input: {
    /** destination name */
    name?: string;
    /** The destination type. `opensearch_dbaas` for a DigitalOcean managed OpenSearch cluster or `opensearch_ext` for an externally managed one.  */
    type: "opensearch_dbaas" | "opensearch_ext";
    config: OpensearchConfigRequest;
  }) => Promise<{ destination?: DestinationOmitCredentials }>;

  /**
   * To get the details of a destination, send a GET request to `/v2/monitoring/sinks/destinations/${destination_uuid}`.
   */
  monitoringGetDestination: (input: {
    /** A unique identifier for a destination. */
    destination_uuid: string;
  }) => Promise<{ destination?: DestinationOmitCredentials }>;

  /**
   * To update the details of a destination, send a PATCH request to `/v2/monitoring/sinks/destinations/${destination_uuid}`.
   */
  monitoringUpdateDestination: (input: {
    /** destination name */
    name?: string;
    /** The destination type. `opensearch_dbaas` for a DigitalOcean managed OpenSearch cluster or `opensearch_ext` for an externally managed one.  */
    type: "opensearch_dbaas" | "opensearch_ext";
    config: OpensearchConfigRequest;
    /** A unique identifier for a destination. */
    destination_uuid: string;
  }) => Promise<undefined>;

  /**
   * To delete a destination and all associated sinks, send a DELETE request to `/v2/monitoring/sinks/destinations/${destination_uuid}`.
   */
  monitoringDeleteDestination: (input: {
    /** A unique identifier for a destination. */
    destination_uuid: string;
  }) => Promise<undefined>;

  /**
   * To list all sinks, send a GET request to `/v2/monitoring/sinks`.
   */
  monitoringListSinks: (input: {
    resource_id?: Urn;
  }) => Promise<{ sinks?: (SinksResponse)[] }>;

  /**
   * To create a new sink, send a POST request to `/v2/monitoring/sinks`. Forwards logs from the  resources identified in `resources` to the specified pre-existing destination. 
   */
  monitoringCreateSink: (input: {
    /** A unique identifier for an already-existing destination. */
    destination_uuid?: string;
    /** List of resources identified by their URNs. */
    resources?: (SinkResource)[];
  }) => Promise<undefined>;

  /**
   * To get the details of a sink (resources and destination), send a GET request to `/v2/monitoring/sinks/${sink_uuid}`.
   */
  monitoringGetSink: (input: {
    /** A unique identifier for a sink. */
    sink_uuid: string;
  }) => Promise<{ sink?: SinksResponse }>;

  /**
   * To delete a sink, send a DELETE request to `/v2/monitoring/sinks/${sink_uuid}`.
   */
  monitoringDeleteSink: (input: {
    /** A unique identifier for a sink. */
    sink_uuid: string;
  }) => Promise<undefined>;

  /**
   * To list NFS shares, send a GET request to `/v2/nfs?region=${region}`.  A successful request will return all NFS shares belonging to the authenticated user. 
   */
  nfsList: (input: {
    /** The DigitalOcean region slug (e.g., nyc2, atl1) where the NFS share resides. */
    region?: string;
  }) => Promise<NfsListResponse>;

  /**
   * To create a new NFS share, send a POST request to `/v2/nfs`. 
   */
  nfsCreate: (input: {
    /** The human-readable name of the share. */
    name: string;
    /** The desired/provisioned size of the share in GiB (Gibibytes). Must be >= 50. */
    size_gib: number;
    /** The DigitalOcean region slug (e.g., nyc2, atl1) where the NFS share resides. */
    region: string;
    /** List of VPC IDs that should be able to access the share. */
    vpc_ids: (string)[];
    /** The performance tier of the share. */
    performance_tier?: string;
  }) => Promise<NfsCreateResponse>;

  /**
   * To get an NFS share, send a GET request to `/v2/nfs/{nfs_id}?region=${region}`.  A successful request will return the NFS share. 
   */
  nfsGet: (input: {
    /** The unique ID of the NFS share */
    nfs_id: string;
    /** The DigitalOcean region slug (e.g., nyc2, atl1) where the NFS share resides. */
    region?: string;
  }) => Promise<NfsGetResponse>;

  /**
   * To delete an NFS share, send a DELETE request to `/v2/nfs/{nfs_id}?region=${region}`.  A successful request will return a `204 No Content` status code. 
   */
  nfsDelete: (input: {
    /** The unique ID of the NFS share */
    nfs_id: string;
    /** The DigitalOcean region slug (e.g., nyc2, atl1) where the NFS share resides. */
    region?: string;
  }) => Promise<undefined>;

  /**
   * To execute an action (such as resize) on a specified NFS share,  send a POST request to `/v2/nfs/{nfs_id}/actions`. In the JSON body  to the request, set the `type` attribute to on of the supported action types:  | Action                           | Details | | -------------------------------- | ----------- | | <nobr>`resize`</nobr>            | Resizes an NFS share. Set the size_gib attribute to a desired value in GiB | | <nobr>`snapshot`</nobr>          | Takes a snapshot of an NFS share | | <nobr>`attach`</nobr>            | Attaches an NFS share to a VPC. Set the vpc_id attribute to the desired VPC ID | | <nobr>`detach`</nobr>            | Detaches an NFS share from a VPC. Set the vpc_id attribute to the desired VPC ID | | <nobr>`reassign`</nobr>          | Reassigns an NFS share from one VPC to another. Set the old_vpc_id and new_vpc_id attributes to the desired VPC IDs | | <nobr>`switch_performance_tier`</nobr> | Switches the performance tier of an NFS share. Set the performance_tier attribute to the desired tier (e.g., standard, high) | 
   */
  nfsCreateAction: (input: {
    body: NfsActionResize | NfsActionSnapshot | NfsActionAttach | NfsActionDetach | NfsActionReassign | NfsActionSwitchPerformanceTier;
    /** The unique ID of the NFS share */
    nfs_id: string;
  }) => Promise<NfsActionsResponse>;

  /**
   * To list all NFS snapshots, send a GET request to `/v2/nfs/snapshots?region=${region}&share_id={share_id}`.  A successful request will return all NFS snapshots belonging to the authenticated user in the specified region.  Optionally, you can filter snapshots by a specific NFS share by including the `share_id` query parameter. 
   */
  nfsListSnapshot: (input: {
    /** The DigitalOcean region slug (e.g., nyc2, atl1) where the NFS share resides. */
    region?: string;
    /** The unique ID of an NFS share. If provided, only snapshots of this specific share will be returned. */
    share_id?: string;
  }) => Promise<NfsSnapshotListResponse>;

  /**
   * To get an NFS snapshot, send a GET request to `/v2/nfs/snapshots/{nfs_snapshot_id}?region=${region}`.  A successful request will return the NFS snapshot. 
   */
  nfsGetSnapshot: (input: {
    /** The unique ID of the NFS snapshot */
    nfs_snapshot_id: string;
    /** The DigitalOcean region slug (e.g., nyc2, atl1) where the NFS share resides. */
    region?: string;
  }) => Promise<NfsSnapshotGetResponse>;

  /**
   * To delete an NFS snapshot, send a DELETE request to `/v2/nfs/snapshots/{nfs_snapshot_id}?region=${region}`.  A successful request will return a `204 No Content` status code. 
   */
  nfsDeleteSnapshot: (input: {
    /** The unique ID of the NFS snapshot */
    nfs_snapshot_id: string;
    /** The DigitalOcean region slug (e.g., nyc2, atl1) where the NFS share resides. */
    region?: string;
  }) => Promise<undefined>;

  /**
   * To list access points for an NFS share, send a GET request to `/v2/nfs/shares/{share_id}/access_points`. You may use query parameters to filter by status.  A successful request will return a list of NFS access points ordered with the default access point first, then by `created_at` ascending. 
   */
  nfsListAccessPoints: (input: {
    /** The unique identifier of the NFS share. */
    share_id: string;
    /** Filter access points by status. */
    status?: "ACCESS_POINT_CREATING" | "ACCESS_POINT_ACTIVE" | "ACCESS_POINT_FAILED" | "ACCESS_POINT_DELETED";
  }) => Promise<AccessPointListResponse>;

  /**
   * To create a new access point on an NFS share, send a POST request to `/v2/nfs/shares/{share_id}/access_points`.  A successful request will return the newly created access point and an action object.  The parent share must be in `ACTIVE` or `INACTIVE` status. Validation failures and precondition errors (such as an ineligible share state) return `400 Bad Request`. Duplicate name or path conflicts return `409 Conflict`. 
   */
  nfsCreateAccessPoint: (input: {
    /** The name for the access point. Must be unique per share. Must be 2–63 characters and match `^[a-zA-Z0-9][a-zA-Z0-9-]{1,61}[a-zA-Z0-9]$`. The name `default` is reserved (case-insensitive) for the implicit default access point created with each share.  */
    name: string;
    /** The export sub-path. Must start with `/`, must not be exactly `/` (reserved for the default access point), must be at most 1024 characters, may contain only alphanumerics, `-`, `_`, `.`, and `/`, and must not contain `..` path segments.  */
    path: string;
    access_policy: AccessPolicy;
    /** Required. The VPC this access point will be pinned to. A storage gateway is provisioned (or reused) in this VPC, and the access point becomes mountable from this VPC regardless of whether the parent share is currently attached to it.  */
    vpc_id: string;
    /** The unique identifier of the NFS share. */
    share_id: string;
  }) => Promise<AccessPointActionResponse>;

  /**
   * To get an NFS access point, send a GET request to `/v2/nfs/access_points/{access_point_id}`.  A successful request will return the NFS access point. 
   */
  nfsGetAccessPoint: (input: {
    /** The unique identifier of the NFS access point. */
    access_point_id: string;
  }) => Promise<AccessPointGetResponse>;

  /**
   * To delete an NFS access point, send a DELETE request to `/v2/nfs/access_points/{access_point_id}`.  A successful request will soft-delete the access point and return the deleted access point with status `ACCESS_POINT_DELETED` and an action object indicating the delete operation.  The default access point (`is_default: true`) cannot be deleted. Access points already in `ACCESS_POINT_DELETED` or `ACCESS_POINT_FAILED` status return `400 Bad Request`. 
   */
  nfsDeleteAccessPoint: (input: {
    /** The unique identifier of the NFS access point. */
    access_point_id: string;
  }) => Promise<AccessPointActionResponse>;

  /**
   * To create a new team within an organization, send a POST request to `/v2/organizations/team`.  This endpoint must be called in an organization context. Optionally include `invitations` to invite users to the new team. The `owner` role cannot be assigned via invitation. 
   */
  organizationsCreateTeam: (input: {
    /** The human-readable name for the team to create. */
    name: string;
    /** Optional invitations to send when creating the team. Each invitation includes an email address and a role. The `owner` role cannot be assigned via invitation.  */
    invitations?: (TeamInvitation)[];
  }) => Promise<{ team: CreateTeam; invitations?: { [key: string]: TeamInvitationStatus | undefined } }>;

  /**
   * To list all teams in an organization, send a GET request to `/v2/organizations/teams`.  This endpoint must be called in an organization context. 
   */
  organizationsListTeams: () => Promise<{ teams: (OrganizationTeam)[] }>;

  /**
   * To list all of the Partner Attachments on your account, send a `GET` request to `/v2/partner_network_connect/attachments`.
   */
  partnerAttachmentsList: (input: {
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ partner_attachments?: (PartnerAttachment)[] } & Pagination & Meta>;

  /**
   * To create a new partner attachment, send a `POST` request to `/v2/partner_network_connect/attachments` with a JSON object containing the required configuration details. 
   */
  partnerAttachmentsCreate: (input: {
    /** The name of the partner attachment. Must be unique and may only contain alphanumeric characters, dashes, and periods. */
    name: string;
    /** Bandwidth (in Mbps) of the connection. */
    connection_bandwidth_in_mbps: 1000 | 2000 | 5000 | 10000;
    /** The region to create the partner attachment. */
    region: "nyc" | "sfo" | "fra" | "ams" | "sgp";
    naas_provider: string;
    /** An array of VPCs IDs. */
    vpc_ids: (string)[];
    /** Optional associated partner attachment UUID */
    parent_uuid?: string;
    /** Optional BGP configurations */
    bgp?: { local_router_ip: string; peer_router_ip: string; peer_router_asn: number; auth_key: string };
    /** Optional redundancy zone for the partner attachment. */
    redundancy_zone?: "MEGAPORT_BLUE" | "MEGAPORT_RED";
  }) => Promise<{ partner_attachment?: PartnerAttachment }>;

  /**
   * To get the details of a partner attachment, send a `GET` request to `/v2/partner_network_connect/attachments/{pa_id}`. 
   */
  partnerAttachmentsGet: (input: {
    /** A unique identifier for a partner attachment. */
    pa_id: string;
  }) => Promise<{ partner_attachment?: PartnerAttachment }>;

  /**
   * To update an existing partner attachment, send a `PATCH` request to `/v2/partner_network_connect/attachments/{pa_id}` with a JSON object containing the fields to be updated. 
   */
  partnerAttachmentsPatch: (input: {
    body?: PartnerAttachmentUpdatable;
    /** A unique identifier for a partner attachment. */
    pa_id: string;
  }) => Promise<{ partner_attachment?: PartnerAttachment }>;

  /**
   * To delete an existing partner attachment, send a `DELETE` request to `/v2/partner_network_connect/attachments/{pa_id}`. 
   */
  partnerAttachmentsDelete: (input: {
    /** A unique identifier for a partner attachment. */
    pa_id: string;
  }) => Promise<{ partner_attachment?: PartnerAttachment }>;

  /**
   * To get the current BGP auth key for a partner attachment, send a `GET` request to `/v2/partner_network_connect/attachments/{pa_id}/bgp_auth_key`. 
   */
  partnerAttachmentsGetBgpAuthKey: (input: {
    /** A unique identifier for a partner attachment. */
    pa_id: string;
  }) => Promise<{ bgp_auth_key?: { [key: string]: unknown } }>;

  /**
   * To list all remote routes associated with a partner attachment, send a `GET` request to `/v2/partner_network_connect/attachments/{pa_id}/remote_routes`. 
   */
  partnerAttachmentsListRemoteRoutes: (input: {
    /** A unique identifier for a partner attachment. */
    pa_id: string;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ remote_routes?: (PartnerAttachmentRemoteRoute)[] } & Pagination & Meta>;

  /**
   * To get the current service key for a partner attachment, send a `GET` request to `/v2/partner_network_connect/attachments/{pa_id}/service_key`. 
   */
  partnerAttachmentsGetServiceKey: (input: {
    /** A unique identifier for a partner attachment. */
    pa_id: string;
  }) => Promise<{ service_key?: { [key: string]: unknown } }>;

  /**
   * This operation generates a new service key for the specified partner attachment. The operation is asynchronous, and the response is an empty JSON object returned with a 202 status code. To poll for the new service key, send a `GET` request to `/v2/partner_network_connect/attachments/{pa_id}/service_key`. 
   */
  partnerAttachmentsCreateServiceKey: (input: {
    /** A unique identifier for a partner attachment. */
    pa_id: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * To list all your projects, send a GET request to `/v2/projects`.
   */
  projectsList: (input: {
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ projects?: (Project)[] } & Pagination & Meta>;

  /**
   * To create a project, send a POST request to `/v2/projects`.
   */
  projectsCreate: (input: {
    /** The human-readable name for the project. The maximum length is 175 characters and the name must be unique. */
    name: string;
    /** The description of the project. The maximum length is 255 characters. */
    description?: string;
    /** The purpose of the project. The maximum length is 255 characters. It can have one of the following values:  - Just trying out DigitalOcean - Class project / Educational purposes - Website or blog - Web Application - Service or API - Mobile Application - Machine learning / AI / Data processing - IoT - Operational / Developer tooling  If another value for purpose is specified, for example, "your custom purpose", your purpose will be stored as `Other: your custom purpose`.  */
    purpose: string;
    /** The environment of the project's resources. */
    environment?: "Development" | "Staging" | "Production";
  }) => Promise<{ project?: Project }>;

  /**
   * To get your default project, send a GET request to `/v2/projects/default`.
   */
  projectsGetDefault: () => Promise<{ project?: Project }>;

  /**
   * To update you default project, send a PUT request to `/v2/projects/default`. All of the following attributes must be sent.
   */
  projectsUpdateDefault: (input: {
    /** The human-readable name for the project. The maximum length is 175 characters and the name must be unique. */
    name: string;
    /** The description of the project. The maximum length is 255 characters. */
    description: string;
    /** The purpose of the project. The maximum length is 255 characters. It can have one of the following values:  - Just trying out DigitalOcean - Class project / Educational purposes - Website or blog - Web Application - Service or API - Mobile Application - Machine learning / AI / Data processing - IoT - Operational / Developer tooling  If another value for purpose is specified, for example, "your custom purpose", your purpose will be stored as `Other: your custom purpose`.  */
    purpose: string;
    /** The environment of the project's resources. */
    environment: "Development" | "Staging" | "Production";
    /** If true, all resources will be added to this project if no project is specified. */
    is_default: boolean;
  }) => Promise<{ project?: Project }>;

  /**
   * To update only specific attributes of your default project, send a PATCH request to `/v2/projects/default`. At least one of the following attributes needs to be sent.
   */
  projectsPatchDefault: (input: {
    /** The human-readable name for the project. The maximum length is 175 characters and the name must be unique. */
    name?: string;
    /** The description of the project. The maximum length is 255 characters. */
    description?: string;
    /** The purpose of the project. The maximum length is 255 characters. It can have one of the following values:  - Just trying out DigitalOcean - Class project / Educational purposes - Website or blog - Web Application - Service or API - Mobile Application - Machine learning / AI / Data processing - IoT - Operational / Developer tooling  If another value for purpose is specified, for example, "your custom purpose", your purpose will be stored as `Other: your custom purpose`.  */
    purpose?: string;
    /** The environment of the project's resources. */
    environment?: "Development" | "Staging" | "Production";
    /** If true, all resources will be added to this project if no project is specified. */
    is_default?: boolean;
  }) => Promise<{ project?: Project }>;

  /**
   * To get a project, send a GET request to `/v2/projects/$PROJECT_ID`.
   */
  projectsGet: (input: {
    /** A unique identifier for a project. */
    project_id: string;
  }) => Promise<{ project?: Project }>;

  /**
   * To update a project, send a PUT request to `/v2/projects/$PROJECT_ID`. All of the following attributes must be sent.
   */
  projectsUpdate: (input: {
    /** The human-readable name for the project. The maximum length is 175 characters and the name must be unique. */
    name: string;
    /** The description of the project. The maximum length is 255 characters. */
    description: string;
    /** The purpose of the project. The maximum length is 255 characters. It can have one of the following values:  - Just trying out DigitalOcean - Class project / Educational purposes - Website or blog - Web Application - Service or API - Mobile Application - Machine learning / AI / Data processing - IoT - Operational / Developer tooling  If another value for purpose is specified, for example, "your custom purpose", your purpose will be stored as `Other: your custom purpose`.  */
    purpose: string;
    /** The environment of the project's resources. */
    environment: "Development" | "Staging" | "Production";
    /** If true, all resources will be added to this project if no project is specified. */
    is_default: boolean;
    /** A unique identifier for a project. */
    project_id: string;
  }) => Promise<{ project?: Project }>;

  /**
   * To update only specific attributes of a project, send a PATCH request to `/v2/projects/$PROJECT_ID`. At least one of the following attributes needs to be sent.
   */
  projectsPatch: (input: {
    /** The human-readable name for the project. The maximum length is 175 characters and the name must be unique. */
    name?: string;
    /** The description of the project. The maximum length is 255 characters. */
    description?: string;
    /** The purpose of the project. The maximum length is 255 characters. It can have one of the following values:  - Just trying out DigitalOcean - Class project / Educational purposes - Website or blog - Web Application - Service or API - Mobile Application - Machine learning / AI / Data processing - IoT - Operational / Developer tooling  If another value for purpose is specified, for example, "your custom purpose", your purpose will be stored as `Other: your custom purpose`.  */
    purpose?: string;
    /** The environment of the project's resources. */
    environment?: "Development" | "Staging" | "Production";
    /** If true, all resources will be added to this project if no project is specified. */
    is_default?: boolean;
    /** A unique identifier for a project. */
    project_id: string;
  }) => Promise<{ project?: Project }>;

  /**
   * To delete a project, send a DELETE request to `/v2/projects/$PROJECT_ID`. To be deleted, a project must not have any resources assigned to it. Any existing resources must first be reassigned or destroyed, or you will receive a 412 error.  A successful request will receive a 204 status code with no body in response. This indicates that the request was processed successfully. 
   */
  projectsDelete: (input: {
    /** A unique identifier for a project. */
    project_id: string;
  }) => Promise<undefined>;

  /**
   * To list all your resources in a project, send a GET request to `/v2/projects/$PROJECT_ID/resources`.  This endpoint will only return resources that you are authorized to see. For example, to see Droplets in a project, include the `droplet:read` scope. 
   */
  projectsListResources: (input: {
    /** A unique identifier for a project. */
    project_id: string;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ resources?: (Resource)[] } & Pagination & Meta>;

  /**
   * To assign resources to a project, send a POST request to `/v2/projects/$PROJECT_ID/resources`.  You must have both `project:assign_resource` and `<resource>:read` scopes to assign new resources. For example, to assign a Droplet to a project, include both the `project:assign_resource` and `droplet:read` scopes. The `project:update` scope also grants `project:assign_resource`. 
   */
  projectsAssignResources: (input: {
    /** A list of uniform resource names (URNs) to be added to a project. Only resources that you are authorized to see will be returned. */
    resources?: (Urn)[];
    /** A unique identifier for a project. */
    project_id: string;
  }) => Promise<{ resources?: (Resource)[] }>;

  /**
   * To list all your resources in your default project, send a GET request to `/v2/projects/default/resources`.  Only resources that you are authorized to see will be returned. For example, to see Droplets in a project, include the `droplet:read` scope. 
   */
  projectsListResourcesDefault: () => Promise<{ resources?: (Resource)[] } & Pagination & Meta>;

  /**
   * To assign resources to your default project, send a POST request to `/v2/projects/default/resources`.  You must have both `project:assign_resource` and `<resource>:read` scopes to assign new resources. For example, to assign a Droplet to the default project, include both the `project:assign_resource` and `droplet:read` scopes. The `project:update` scope also grants `project:assign_resource`. 
   */
  projectsAssignResourcesDefault: (input: {
    /** A list of uniform resource names (URNs) to be added to a project. Only resources that you are authorized to see will be returned. */
    resources?: (Urn)[];
  }) => Promise<{ resources?: (Resource)[] }>;

  /**
   * To list all of the regions that are available, send a GET request to `/v2/regions`. The response will be a JSON object with a key called `regions`. The value of this will be an array of `region` objects, each of which will contain the standard region attributes.
   */
  regionsList: (input: {
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ regions: (Region)[] } & Pagination & Meta>;

  /**
   * To get information about any container registry in your account, send a GET request to `/v2/registries/`.
   */
  registriesList: () => Promise<{ registries?: (Registry)[] }>;

  /**
   * To create your container registry, send a POST request to `/v2/registries`.  The `name` becomes part of the URL for images stored in the registry. For example, if your registry is called `example`, an image in it will have the URL `registry.digitalocean.com/example/image:tag`. 
   */
  registriesCreate: (input: {
    /** A globally unique name for the container registry. Must be lowercase and be composed only of numbers, letters and `-`, up to a limit of 63 characters. */
    name: string;
    /** The slug of the subscription tier to sign up for. Valid values can be retrieved using the options endpoint. */
    subscription_tier_slug?: "starter" | "basic" | "professional";
    /** Slug of the region where registry data is stored. When not provided, a region will be selected. */
    region?: "nyc3" | "sfo3" | "sfo2" | "ams3" | "sgp1" | "fra1" | "blr1" | "syd1";
  }) => Promise<{ registry?: Multiregistry }>;

  /**
   * To get information about any container registry in your account, send a GET request to `/v2/registries/{registry_name}`.
   */
  registriesGet: (input: {
    /** The name of a container registry. */
    registry_name: string;
  }) => Promise<{ registry?: Multiregistry }>;

  /**
   * To delete your container registry, destroying all container image data stored in it, send a DELETE request to `/v2/registries/{registry_name}`.
   */
  registriesDelete: (input: {
    /** The name of a container registry. */
    registry_name: string;
  }) => Promise<undefined>;

  /**
   * In order to access your container registry with the Docker client or from a Kubernetes cluster, you will need to configure authentication. The necessary JSON configuration can be retrieved by sending a GET request to `/v2/registries/{registry_name}/docker-credentials`.  The response will be in the format of a Docker `config.json` file. To use the config in your Kubernetes cluster, create a Secret with:      kubectl create secret generic docr \       --from-file=.dockerconfigjson=config.json \       --type=kubernetes.io/dockerconfigjson  By default, the returned credentials have read-only access to your registry and cannot be used to push images. This is appropriate for most Kubernetes clusters. To retrieve read/write credentials, suitable for use with the Docker client or in a CI system, read_write may be provided as query parameter. For example: `/v2/registries/{registry_name}/docker-credentials?read_write=true`  By default, the returned credentials will not expire. To retrieve credentials with an expiry set, expiry_seconds may be provided as a query parameter. For example: `/v2/registries/{registry_name}/docker-credentials?expiry_seconds=3600` will return credentials that expire after one hour. 
   */
  registriesGetDockerCredentials: (input: {
    /** The name of a container registry. */
    registry_name: string;
  }) => Promise<DockerCredentials>;

  /**
   * A subscription is automatically created when you configure your container registry. To get information about your subscription, send a GET request to `/v2/registries/subscription`. It is similar to GET `/v2/registry/subscription`.
   */
  registriesGetSubscription: () => Promise<{ subscription?: Subscription }>;

  /**
   * After creating your registry, you can switch to a different subscription tier to better suit your needs. To do this, send a POST request to `/v2/registries/subscription`. It is similar to POST `/v2/registry/subscription`.
   */
  registriesUpdateSubscription: (input: {
    /** The slug of the subscription tier to sign up for. */
    tier_slug?: "starter" | "basic" | "professional";
  }) => Promise<{ subscription?: Subscription }>;

  /**
   * This endpoint serves to provide additional information as to which option values are available when creating a container registry. There are multiple subscription tiers available for container registry. Each tier allows a different number of image repositories to be created in your registry, and has a different amount of storage and transfer included. There are multiple regions available for container registry and controls where your data is stored. To list the available options, send a GET request to `/v2/registries/options`. This is similar to GET `/v2/registry/options`.
   */
  registriesGetOptions: () => Promise<{ options?: { available_regions?: (string)[]; subscription_tiers?: (SubscriptionTierBase & SubscriptionTierExtended)[] } }>;

  /**
   * To get information about the currently-active garbage collection for a registry, send a GET request to `/v2/registry/$REGISTRY_NAME/garbage-collection`.
   */
  registriesGetGarbageCollection: (input: {
    /** The name of a container registry. */
    registry_name: string;
  }) => Promise<{ garbage_collection?: GarbageCollection }>;

  /**
   * Garbage collection enables users to clear out unreferenced blobs (layer & manifest data) after deleting one or more manifests from a repository. If there are no unreferenced blobs resulting from the deletion of one or more manifests, garbage collection is effectively a noop. [See here for more information](https://docs.digitalocean.com/products/container-registry/how-to/clean-up-container-registry/) about how and why you should clean up your container registry periodically.  To request a garbage collection run on your registry, send a POST request to `/v2/registries/$REGISTRY_NAME/garbage-collection`. This will initiate the following sequence of events on your registry.  * Set the registry to read-only mode, meaning no further write-scoped   JWTs will be issued to registry clients. Existing write-scoped JWTs will   continue to work until they expire which can take up to 15 minutes. * Wait until all existing write-scoped JWTs have expired. * Scan all registry manifests to determine which blobs are unreferenced. * Delete all unreferenced blobs from the registry. * Record the number of blobs deleted and bytes freed, mark the garbage   collection status as `success`. * Remove the read-only mode restriction from the registry, meaning write-scoped   JWTs will once again be issued to registry clients. 
   */
  registriesRunGarbageCollection: (input: {
    /** The name of a container registry. */
    registry_name: string;
  }) => Promise<{ garbage_collection?: GarbageCollection }>;

  /**
   * To get information about past garbage collections for a registry, send a GET request to `/v2/registry/$REGISTRY_NAME/garbage-collections`.
   */
  registriesListGarbageCollections: (input: {
    /** The name of a container registry. */
    registry_name: string;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ garbage_collections?: (GarbageCollection)[] }>;

  /**
   * To cancel the currently-active garbage collection for a registry, send a PUT request to `/v2/registries/$REGISTRY_NAME/garbage-collection/$GC_UUID` and specify one or more of the attributes below. It is similar to PUT `/v2/registries/$REGISTRY_NAME/garbage-collection/$GC_UUID`.
   */
  registriesUpdateGarbageCollection: (input: {
    /** A boolean value indicating that the garbage collection should be cancelled. */
    cancel?: boolean;
    /** The name of a container registry. */
    registry_name: string;
    /** The UUID of a garbage collection run. */
    garbage_collection_uuid: string;
  }) => Promise<{ garbage_collection?: GarbageCollection }>;

  /**
   * To list all repositories in your container registry, send a GET request to `/v2/registries/$REGISTRY_NAME/repositoriesV2`. It is similar to GET `/v2/registry/$REGISTRY_NAME/repositoriesV2`.
   */
  registriesListRepositoriesV2: (input: {
    /** The name of a container registry. */
    registry_name: string;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. Ignored when 'page_token' is provided. */
    page?: number;
    /** Token to retrieve of the next or previous set of results more quickly than using 'page'. */
    page_token?: string;
  }) => Promise<{ repositories?: (RepositoryV2)[] } & Pagination & Meta>;

  /**
   * To delete a container repository including all of its tags, send a DELETE request to `/v2/registries/$REGISTRY_NAME/repositories/$REPOSITORY_NAME`.  A successful request will receive a 204 status code with no body in response. This indicates that the request was processed successfully. 
   */
  registriesDeleteRepository: (input: {
    /** The name of a container registry. */
    registry_name: string;
    /** The name of a container registry repository. If the name contains `/` characters, they must be URL-encoded, e.g. `%2F`. */
    repository_name: string;
  }) => Promise<undefined>;

  /**
   * To list all tags in one of your container registry's repository, send a GET request to `/v2/registries/$REGISTRY_NAME/repositories/$REPOSITORY_NAME/tags`.  Note that if your repository name contains `/` characters, it must be URL-encoded in the request URL. For example, to list tags for `registry.digitalocean.com/example/my/repo`, the path would be `/v2/registry/example/repositories/my%2Frepo/tags`.   It is similar to GET `/v2/registry/$REGISTRY_NAME/repositories/$REPOSITORY_NAME/tags`. 
   */
  registriesListRepositoryTags: (input: {
    /** The name of a container registry. */
    registry_name: string;
    /** The name of a container registry repository. If the name contains `/` characters, they must be URL-encoded, e.g. `%2F`. */
    repository_name: string;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ tags?: (RepositoryTag)[] } & Pagination & Meta>;

  /**
   * To delete a container repository tag in on of our container registries, send a DELETE request to `/v2/registries/$REGISTRY_NAME/repositories/$REPOSITORY_NAME/tags/$TAG`.  Note that if your repository name contains `/` characters, it must be URL-encoded in the request URL. For example, to delete `registry.digitalocean.com/example/my/repo:mytag`, the path would be `/v2/registry/example/repositories/my%2Frepo/tags/mytag`.  A successful request will receive a 204 status code with no body in response. This indicates that the request was processed successfully. It is similar to DELETE `/v2/registry/$REGISTRY_NAME/repositories/$REPOSITORY_NAME/tags/$TAG`. 
   */
  registriesDeleteRepositoryTag: (input: {
    /** The name of a container registry. */
    registry_name: string;
    /** The name of a container registry repository. If the name contains `/` characters, they must be URL-encoded, e.g. `%2F`. */
    repository_name: string;
    /** The name of a container registry repository tag. */
    repository_tag: string;
  }) => Promise<undefined>;

  /**
   * To list all manifests in your container registry repository, send a GET request to `/v2/registries/$REGISTRY_NAME/repositories/$REPOSITORY_NAME/digests`.  Note that if your repository name contains `/` characters, it must be URL-encoded in the request URL. For example, to list manifests for `registry.digitalocean.com/example/my/repo`, the path would be `/v2/registry/example/repositories/my%2Frepo/digests`.  It is similar to `/v2/registry/$REGISTRY_NAME/repositories/$REPOSITORY_NAME/digests`. 
   */
  registriesListRepositoryManifests: (input: {
    /** The name of a container registry. */
    registry_name: string;
    /** The name of a container registry repository. If the name contains `/` characters, they must be URL-encoded, e.g. `%2F`. */
    repository_name: string;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ manifests?: (RepositoryManifest)[] } & Pagination & Meta>;

  /**
   * To delete a container repository manifest by digest in one of your registries, send a DELETE request to `/v2/registries/$REGISTRY_NAME/repositories/$REPOSITORY_NAME/digests/$MANIFEST_DIGEST`.  Note that if your repository name contains `/` characters, it must be URL-encoded in the request URL. For example, to delete `registry.digitalocean.com/example/my/repo@sha256:abcd`, the path would be `/v2/registry/example/repositories/my%2Frepo/digests/sha256:abcd`.  A successful request will receive a 204 status code with no body in response. This indicates that the request was processed successfully.  It is similar to DELETE `/v2/registry/$REGISTRY_NAME/repositories/$REPOSITORY_NAME/digests/$MANIFEST_DIGEST`. 
   */
  registriesDeleteRepositoryManifest: (input: {
    /** The name of a container registry. */
    registry_name: string;
    /** The name of a container registry repository. If the name contains `/` characters, they must be URL-encoded, e.g. `%2F`. */
    repository_name: string;
    /** The manifest digest of a container registry repository tag. */
    manifest_digest: string;
  }) => Promise<undefined>;

  /**
   * To validate that a container registry name is available for use, send a POST request to `/v2/registries/validate-name`.  If the name is both formatted correctly and available, the response code will be 204 and contain no body. If the name is already in use, the response will be a 409 Conflict.   It is similar to `/v2/registry/validate-name`. 
   */
  registriesValidateName: (input: {
    /** A globally unique name for the container registry. Must be lowercase and be composed only of numbers, letters and `-`, up to a limit of 63 characters. */
    name: string;
  }) => Promise<undefined>;

  /**
   * **Note: This endpoint is deprecated. Please use the `/v2/registries` endpoint instead.**  To get information about your container registry, send a GET request to `/v2/registry`.  This operation is not compatible with multiple registries in a DO account. You should use `/v2/registries/{registry_name}` instead. 
   */
  registryGet: () => Promise<{ registry?: Registry }>;

  /**
   * **Note: This endpoint is deprecated. Please use the `/v2/registries` endpoint instead.**  To create your container registry, send a POST request to `/v2/registry`.  The `name` becomes part of the URL for images stored in the registry. For example, if your registry is called `example`, an image in it will have the URL `registry.digitalocean.com/example/image:tag`. 
   */
  registryCreate: (input: {
    /** A globally unique name for the container registry. Must be lowercase and be composed only of numbers, letters and `-`, up to a limit of 63 characters. */
    name: string;
    /** The slug of the subscription tier to sign up for. Valid values can be retrieved using the options endpoint. */
    subscription_tier_slug: "starter" | "basic" | "professional";
    /** Slug of the region where registry data is stored. When not provided, a region will be selected. */
    region?: "nyc3" | "sfo3" | "ams3" | "sgp1" | "fra1";
  }) => Promise<{ registry?: Registry }>;

  /**
   * **Note: This endpoint is deprecated. Please use the `/v2/registries` endpoint instead.**  To delete your container registry, destroying all container image data stored in it, send a DELETE request to `/v2/registry`.  This operation is not compatible with multiple registries in a DO account. You should use `/v2/registries/{registry_name}` instead. 
   */
  registryDelete: () => Promise<undefined>;

  /**
   * **Note: This endpoint is deprecated. Please use the `/v2/registries` endpoint instead.**  A subscription is automatically created when you configure your container registry. To get information about your subscription, send a GET request to `/v2/registry/subscription`. 
   */
  registryGetSubscription: () => Promise<{ subscription?: Subscription }>;

  /**
   * **Note: This endpoint is deprecated. Please use the `/v2/registries` endpoint instead.**  After creating your registry, you can switch to a different subscription tier to better suit your needs. To do this, send a POST request to `/v2/registry/subscription`. 
   */
  registryUpdateSubscription: (input: {
    /** The slug of the subscription tier to sign up for. */
    tier_slug?: "starter" | "basic" | "professional";
  }) => Promise<{ subscription?: Subscription }>;

  /**
   * **Note: This endpoint is deprecated. Please use the `/v2/registries` endpoint instead.**  In order to access your container registry with the Docker client or from a Kubernetes cluster, you will need to configure authentication. The necessary JSON configuration can be retrieved by sending a GET request to `/v2/registry/docker-credentials`.  The response will be in the format of a Docker `config.json` file. To use the config in your Kubernetes cluster, create a Secret with:      kubectl create secret generic docr \       --from-file=.dockerconfigjson=config.json \       --type=kubernetes.io/dockerconfigjson  By default, the returned credentials have read-only access to your registry and cannot be used to push images. This is appropriate for most Kubernetes clusters. To retrieve read/write credentials, suitable for use with the Docker client or in a CI system, read_write may be provided as query parameter. For example: `/v2/registry/docker-credentials?read_write=true`  By default, the returned credentials will not expire. To retrieve credentials with an expiry set, expiry_seconds may be provided as a query parameter. For example: `/v2/registry/docker-credentials?expiry_seconds=3600` will return credentials that expire after one hour. 
   */
  registryGetDockerCredentials: (input: {
    /** The duration in seconds that the returned registry credentials will be valid. If not set or 0, the credentials will not expire. */
    expiry_seconds?: number;
    /** By default, the registry credentials allow for read-only access. Set this query parameter to `true` to obtain read-write credentials. */
    read_write?: boolean;
  }) => Promise<DockerCredentials>;

  /**
   * **Note: This endpoint is deprecated. Please use the `/v2/registries` endpoint instead.**   To validate that a container registry name is available for use, send a POST  request to `/v2/registry/validate-name`.   If the name is both formatted correctly and available, the response code will  be 204 and contain no body. If the name is already in use, the response will  be a 409 Conflict. 
   */
  registryValidateName: (input: {
    /** A globally unique name for the container registry. Must be lowercase and be composed only of numbers, letters and `-`, up to a limit of 63 characters. */
    name: string;
  }) => Promise<undefined>;

  /**
   * **Note: This endpoint is deprecated. Please use the `/v2/registries` endpoint instead.**  This endpoint has been deprecated in favor of the _List All Container Registry Repositories [V2]_ endpoint.  To list all repositories in your container registry, send a GET request to `/v2/registry/$REGISTRY_NAME/repositories`. 
   */
  registryListRepositories: (input: {
    /** The name of a container registry. */
    registry_name: string;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ repositories?: (Repository)[] } & Pagination & Meta>;

  /**
   * **Note: This endpoint is deprecated. Please use the `/v2/registries` endpoint instead.**  To list all repositories in your container registry, send a GET request to `/v2/registry/$REGISTRY_NAME/repositoriesV2`. 
   */
  registryListRepositoriesV2: (input: {
    /** The name of a container registry. */
    registry_name: string;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. Ignored when 'page_token' is provided. */
    page?: number;
    /** Token to retrieve of the next or previous set of results more quickly than using 'page'. */
    page_token?: string;
  }) => Promise<{ repositories?: (RepositoryV2)[] } & Pagination & Meta>;

  /**
   * **Note: This endpoint is deprecated. Please use the `/v2/registries` endpoint instead.**  To list all tags in your container registry repository, send a GET request to `/v2/registry/$REGISTRY_NAME/repositories/$REPOSITORY_NAME/tags`.  Note that if your repository name contains `/` characters, it must be URL-encoded in the request URL. For example, to list tags for `registry.digitalocean.com/example/my/repo`, the path would be `/v2/registry/example/repositories/my%2Frepo/tags`. 
   */
  registryListRepositoryTags: (input: {
    /** The name of a container registry. */
    registry_name: string;
    /** The name of a container registry repository. If the name contains `/` characters, they must be URL-encoded, e.g. `%2F`. */
    repository_name: string;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ tags?: (RepositoryTag)[] } & Pagination & Meta>;

  /**
   * **Note: This endpoint is deprecated. Please use the `/v2/registries` endpoint instead.**  To delete a container repository tag, send a DELETE request to `/v2/registry/$REGISTRY_NAME/repositories/$REPOSITORY_NAME/tags/$TAG`.  Note that if your repository name contains `/` characters, it must be URL-encoded in the request URL. For example, to delete `registry.digitalocean.com/example/my/repo:mytag`, the path would be `/v2/registry/example/repositories/my%2Frepo/tags/mytag`.  A successful request will receive a 204 status code with no body in response. This indicates that the request was processed successfully. 
   */
  registryDeleteRepositoryTag: (input: {
    /** The name of a container registry. */
    registry_name: string;
    /** The name of a container registry repository. If the name contains `/` characters, they must be URL-encoded, e.g. `%2F`. */
    repository_name: string;
    /** The name of a container registry repository tag. */
    repository_tag: string;
  }) => Promise<undefined>;

  /**
   * **Note: This endpoint is deprecated. Please use the `/v2/registries` endpoint instead.**  To list all manifests in your container registry repository, send a GET request to `/v2/registry/$REGISTRY_NAME/repositories/$REPOSITORY_NAME/digests`.  Note that if your repository name contains `/` characters, it must be URL-encoded in the request URL. For example, to list manifests for `registry.digitalocean.com/example/my/repo`, the path would be `/v2/registry/example/repositories/my%2Frepo/digests`. 
   */
  registryListRepositoryManifests: (input: {
    /** The name of a container registry. */
    registry_name: string;
    /** The name of a container registry repository. If the name contains `/` characters, they must be URL-encoded, e.g. `%2F`. */
    repository_name: string;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ manifests?: (RepositoryManifest)[] } & Pagination & Meta>;

  /**
   * **Note: This endpoint is deprecated. Please use the `/v2/registries` endpoint instead.**  To delete a container repository manifest by digest, send a DELETE request to `/v2/registry/$REGISTRY_NAME/repositories/$REPOSITORY_NAME/digests/$MANIFEST_DIGEST`.  Note that if your repository name contains `/` characters, it must be URL-encoded in the request URL. For example, to delete `registry.digitalocean.com/example/my/repo@sha256:abcd`, the path would be `/v2/registry/example/repositories/my%2Frepo/digests/sha256:abcd`.  A successful request will receive a 204 status code with no body in response. This indicates that the request was processed successfully. 
   */
  registryDeleteRepositoryManifest: (input: {
    /** The name of a container registry. */
    registry_name: string;
    /** The name of a container registry repository. If the name contains `/` characters, they must be URL-encoded, e.g. `%2F`. */
    repository_name: string;
    /** The manifest digest of a container registry repository tag. */
    manifest_digest: string;
  }) => Promise<undefined>;

  /**
   * **Note: This endpoint is deprecated. Please use the `/v2/registries` endpoint instead.**  To get information about the currently-active garbage collection for a registry, send a GET request to `/v2/registry/$REGISTRY_NAME/garbage-collection`. 
   */
  registryGetGarbageCollection: (input: {
    /** The name of a container registry. */
    registry_name: string;
  }) => Promise<{ garbage_collection?: GarbageCollection }>;

  /**
   * **Note: This endpoint is deprecated. Please use the `/v2/registries` endpoint instead.**  Garbage collection enables users to clear out unreferenced blobs (layer & manifest data) after deleting one or more manifests from a repository. If there are no unreferenced blobs resulting from the deletion of one or more manifests, garbage collection is effectively a noop. [See here for more information](https://docs.digitalocean.com/products/container-registry/how-to/clean-up-container-registry/) about how and why you should clean up your container registry periodically.  To request a garbage collection run on your registry, send a POST request to `/v2/registry/$REGISTRY_NAME/garbage-collection`. This will initiate the following sequence of events on your registry.  * Set the registry to read-only mode, meaning no further write-scoped   JWTs will be issued to registry clients. Existing write-scoped JWTs will   continue to work until they expire which can take up to 15 minutes. * Wait until all existing write-scoped JWTs have expired. * Scan all registry manifests to determine which blobs are unreferenced. * Delete all unreferenced blobs from the registry. * Record the number of blobs deleted and bytes freed, mark the garbage   collection status as `success`. * Remove the read-only mode restriction from the registry, meaning write-scoped   JWTs will once again be issued to registry clients. 
   */
  registryRunGarbageCollection: (input: {
    /** Type of the garbage collection to run against this registry */
    type?: "untagged manifests only" | "unreferenced blobs only" | "untagged manifests and unreferenced blobs";
    /** The name of a container registry. */
    registry_name: string;
  }) => Promise<{ garbage_collection?: GarbageCollection }>;

  /**
   * **Note: This endpoint is deprecated. Please use the `/v2/registries` endpoint instead.**  To get information about past garbage collections for a registry, send a GET request to `/v2/registry/$REGISTRY_NAME/garbage-collections`. 
   */
  registryListGarbageCollections: (input: {
    /** The name of a container registry. */
    registry_name: string;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ garbage_collections?: (GarbageCollection)[] }>;

  /**
   * **Note: This endpoint is deprecated. Please use the `/v2/registries` endpoint instead.**  To cancel the currently-active garbage collection for a registry, send a PUT request to `/v2/registry/$REGISTRY_NAME/garbage-collection/$GC_UUID` and specify one or more of the attributes below. 
   */
  registryUpdateGarbageCollection: (input: {
    /** A boolean value indicating that the garbage collection should be cancelled. */
    cancel?: boolean;
    /** The name of a container registry. */
    registry_name: string;
    /** The UUID of a garbage collection run. */
    garbage_collection_uuid: string;
  }) => Promise<{ garbage_collection?: GarbageCollection }>;

  /**
   * **Note: This endpoint is deprecated and may be removed in a future version. There is no alternative.****Note: This endpoint is deprecated. Please use the `/v2/registries` endpoint instead.**  This endpoint serves to provide additional information as to which option values are available when creating a container registry.  There are multiple subscription tiers available for container registry. Each tier allows a different number of image repositories to be created in your registry, and has a different amount of storage and transfer included.  There are multiple regions available for container registry and controls where your data is stored.  To list the available options, send a GET request to `/v2/registry/options`. 
   */
  registryGetOptions: () => Promise<{ options?: { available_regions?: (string)[]; subscription_tiers?: (SubscriptionTierBase & SubscriptionTierExtended)[] } }>;

  /**
   * To retrieve a list of all Droplets that are co-located on the same physical hardware, send a GET request to `/v2/reports/droplet_neighbors_ids`.  The results will be returned as a JSON object with a key of `neighbor_ids`. This will be set to an array of arrays. Each array will contain a set of Droplet IDs for Droplets that share a physical server. An empty array indicates that all Droplets associated with your account are located on separate physical hardware. 
   */
  dropletsListNeighborsIds: () => Promise<NeighborIds>;

  /**
   * To list all of the reserved IPs available on your account, send a GET request to `/v2/reserved_ips`.
   */
  reservedIPsList: (input: {
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ reserved_ips?: (ReservedIp)[] } & Pagination & Meta>;

  /**
   * On creation, a reserved IP must be either assigned to a Droplet or reserved to a region. * To create a new reserved IP assigned to a Droplet, send a POST   request to `/v2/reserved_ips` with the `droplet_id` attribute.  * To create a new reserved IP reserved to a region, send a POST request to   `/v2/reserved_ips` with the `region` attribute.
   */
  reservedIPsCreate: (input: {
    body: ReservedIpCreate;
  }) => Promise<{ reserved_ip?: ReservedIp; links?: { droplets?: (ActionLink)[]; actions?: (ActionLink)[] } }>;

  /**
   * To show information about a reserved IP, send a GET request to `/v2/reserved_ips/$RESERVED_IP_ADDR`.
   */
  reservedIPsGet: (input: {
    /** A reserved IP address. */
    reserved_ip: string;
  }) => Promise<{ reserved_ip?: ReservedIp }>;

  /**
   * To delete a reserved IP and remove it from your account, send a DELETE request to `/v2/reserved_ips/$RESERVED_IP_ADDR`.  A successful request will receive a 204 status code with no body in response. This indicates that the request was processed successfully. 
   */
  reservedIPsDelete: (input: {
    /** A reserved IP address. */
    reserved_ip: string;
  }) => Promise<undefined>;

  /**
   * To retrieve all actions that have been executed on a reserved IP, send a GET request to `/v2/reserved_ips/$RESERVED_IP/actions`.
   */
  reservedIPsActionsList: (input: {
    /** A reserved IP address. */
    reserved_ip: string;
  }) => Promise<{ actions?: (Action)[] } & Pagination & Meta>;

  /**
   * To initiate an action on a reserved IP send a POST request to `/v2/reserved_ips/$RESERVED_IP/actions`. In the JSON body to the request, set the `type` attribute to on of the supported action types:  | Action     | Details |------------|-------- | `assign`   | Assigns a reserved IP to a Droplet | `unassign` | Unassign a reserved IP from a Droplet 
   */
  reservedIPsActionsPost: (input: {
    body?: ReservedIpActionUnassign | ReservedIpActionAssign;
    /** A reserved IP address. */
    reserved_ip: string;
  }) => Promise<{ action?: Action & { project_id?: string } }>;

  /**
   * To retrieve the status of a reserved IP action, send a GET request to `/v2/reserved_ips/$RESERVED_IP/actions/$ACTION_ID`.
   */
  reservedIPsActionsGet: (input: {
    /** A reserved IP address. */
    reserved_ip: string;
    /** A unique numeric ID that can be used to identify and reference an action. */
    action_id: number;
  }) => Promise<{ action?: Action & { project_id?: string } }>;

  /**
   * To list all of the reserved IPv6s available on your account, send a GET request to `/v2/reserved_ipv6`.
   */
  reservedIPv6List: (input: {
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<ReservedIpv6List & Pagination & Meta>;

  /**
   * On creation, a reserved IPv6 must be reserved to a region. * To create a new reserved IPv6 reserved to a region, send a POST request to   `/v2/reserved_ipv6` with the `region_slug` attribute.
   */
  reservedIPv6Create: (input: {
    /** The slug identifier for the region the reserved IPv6 will be reserved to. */
    region_slug: string;
  }) => Promise<{ reserved_ipv6?: { ip?: string; region_slug?: string; reserved_at?: string } }>;

  /**
   * To show information about a reserved IPv6, send a GET request to `/v2/reserved_ipv6/$RESERVED_IPV6`.
   */
  reservedIPv6Get: (input: {
    /** A reserved IPv6 address. */
    reserved_ipv6: string;
  }) => Promise<{ reserved_ipv6?: ReservedIpv6 }>;

  /**
   * To delete a reserved IP and remove it from your account, send a DELETE request to `/v2/reserved_ipv6/$RESERVED_IPV6`.  A successful request will receive a 204 status code with no body in response. This indicates that the request was processed successfully. 
   */
  reservedIPv6Delete: (input: {
    /** A reserved IPv6 address. */
    reserved_ipv6: string;
  }) => Promise<undefined>;

  /**
   * To initiate an action on a reserved IPv6 send a POST request to `/v2/reserved_ipv6/$RESERVED_IPV6/actions`. In the JSON body to the request, set the `type` attribute to on of the supported action types:  | Action     | Details |------------|-------- | `assign`   | Assigns a reserved IPv6 to a Droplet | `unassign` | Unassign a reserved IPv6 from a Droplet 
   */
  reservedIPv6ActionsPost: (input: {
    body?: ReservedIpv6ActionUnassign | ReservedIpv6ActionAssign;
    /** A reserved IPv6 address. */
    reserved_ipv6: string;
  }) => Promise<{ action?: Action & { resource_id?: number; resource_type?: string; region_slug?: string } }>;

  /**
   * To list all BYOIP prefixes, send a GET request to `/v2/byoip_prefixes`. A successful response will return a list of all BYOIP prefixes associated with the account. 
   */
  byoipPrefixesList: (input: {
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ byoip_prefixes?: (ByoipPrefix)[] } & Pagination & Meta>;

  /**
   * To create a BYOIP prefix, send a POST request to `/v2/byoip_prefixes`.  A successful request will initiate the process of bringing your BYOIP Prefix into your account. The response will include the details of the created prefix, including its UUID and status. 
   */
  byoipPrefixesCreate: (input: {
    /** The IP prefix in CIDR notation to bring */
    prefix: string;
    /** The region where the prefix will be created */
    region: string;
    /** The signature hash for the prefix creation request */
    signature: string;
  }) => Promise<{ uuid?: string; region?: string; status?: string }>;

  /**
   * To get a BYOIP prefix, send a GET request to `/v2/byoip_prefixes/$byoip_prefix_uuid`.   A successful response will return the details of the specified BYOIP prefix. 
   */
  byoipPrefixesGet: (input: {
    /** The unique identifier for the BYOIP Prefix. */
    byoip_prefix_uuid: string;
  }) => Promise<{ byoip_prefix?: ByoipPrefix }>;

  /**
   * To update a BYOIP prefix, send a PATCH request to `/v2/byoip_prefixes/$byoip_prefix_uuid`.  Currently, you can update the advertisement status of the prefix. The response will include the updated details of the prefix. 
   */
  byoipPrefixesPatch: (input: {
    /** Whether the BYOIP prefix should be advertised */
    advertise?: boolean;
    /** A unique identifier for a BYOIP prefix. */
    byoip_prefix_uuid: string;
  }) => Promise<{ byoip_prefix?: ByoipPrefix }>;

  /**
   * To delete a BYOIP prefix and remove it from your account, send a DELETE request to `/v2/byoip_prefixes/$byoip_prefix_uuid`.  A successful request will receive a 202 status code with no body in response. This indicates that the request was accepted and the prefix is being deleted. 
   */
  byoipPrefixesDelete: (input: {
    /** The unique identifier for the BYOIP Prefix. */
    byoip_prefix_uuid: string;
  }) => Promise<undefined>;

  /**
   * To list resources associated with BYOIP prefixes, send a GET request to `/v2/byoip_prefixes/{byoip_prefix_uuid}/ips`.  A successful response will return a list of resources associated with the specified BYOIP prefix. 
   */
  byoipPrefixesListResources: (input: {
    /** The unique identifier for the BYOIP Prefix. */
    byoip_prefix_uuid: string;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ ips?: (ByoipPrefixResource)[] } & Pagination & Meta>;

  /**
   * To list all CSPM scans, send a GET request to `/v2/security/scans`.
   */
  securityListScans: (input: {
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ scans?: (Scan)[] } & Pagination & Meta>;

  /**
   * To create a CSPM scan, send a POST request to `/v2/security/scans`.
   */
  securityCreateScan: () => Promise<{ scan?: Scan }>;

  /**
   * To get a CSPM scan by ID, send a GET request to `/v2/security/scans/{scan_id}`.
   */
  securityGetScan: (input: {
    /** The scan UUID. */
    scan_id: string;
    /** The finding severity level to include. */
    severity?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
    /** The finding type to include. */
    type?: string;
  }) => Promise<{ scan?: Scan }>;

  /**
   * To get the latest CSPM scan, send a GET request to `/v2/security/scans/latest`.
   */
  securityGetLatestScan: (input: {
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
    /** The finding severity level to include. */
    severity?: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
    /** The finding type to include. */
    type?: string;
  }) => Promise<{ scan?: Scan }>;

  /**
   * To mark a scan finding as a false positive, send a POST request to `/v2/security/scans/rules` to create a new scan rule.
   */
  securityCreateScanRule: (input: {
    /** The URN of a resource to exclude from future scans. */
    resource?: string;
  }) => Promise<undefined>;

  /**
   * To get affected resources for a scan finding, send a GET request to `/v2/security/scans/{scan_id}/findings/{finding_uuid}/affected_resources`.
   */
  securityListScanFindingAffectedResources: (input: {
    /** The scan UUID. */
    scan_id: string;
    /** The finding UUID. */
    finding_uuid: string;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ affected_resources?: (AffectedResource)[] }>;

  /**
   * To list CSPM scan settings, send a GET request to `/v2/security/settings`.
   */
  securityListSettings: (input: {
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<Settings>;

  /**
   * To update CSPM plan coverage, send a PUT request to `/v2/security/settings/plan`.
   */
  securityUpdateSettingsPlan: (input: {
    /** Scan coverage for each available plan tier. */
    tier_coverage?: { [key: string]: { resources?: (string)[]; tags?: (string)[] } | undefined };
  }) => Promise<{ tier_coverage?: { [key: string]: { resources?: (string)[]; tags?: (string)[] } | undefined } }>;

  /**
   * To suppress scan findings, send a POST request to `/v2/security/settings/suppressions`.
   */
  securityCreateSuppression: (input: {
    /** The rule UUID to suppress for the listed resources. */
    rule_uuid?: string;
    /** The URNs of resources to suppress for the rule. */
    resources?: (string)[];
  }) => Promise<SuppressedResourceRoot>;

  /**
   * To remove a suppression, send a DELETE request to `/v2/security/settings/suppressions/{suppression_uuid}`.
   */
  securityDeleteSuppression: (input: {
    /** The suppression UUID to remove. */
    suppression_uuid: string;
  }) => Promise<undefined>;

  /**
   * To list all of available Droplet sizes, send a GET request to `/v2/sizes`. The response will be a JSON object with a key called `sizes`. The value of this will be an array of `size` objects each of which contain the standard size attributes.
   */
  sizesList: (input: {
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ sizes: (Size)[] } & Pagination & Meta>;

  /**
   * To list all of the snapshots available on your account, send a GET request to `/v2/snapshots`.  The response will be a JSON object with a key called `snapshots`. This will be set to an array of `snapshot` objects, each of which will contain the standard snapshot attributes.  ### Filtering Results by Resource Type  It's possible to request filtered results by including certain query parameters.  #### List Droplet Snapshots  To retrieve only snapshots based on Droplets, include the `resource_type` query parameter set to `droplet`. For example, `/v2/snapshots?resource_type=droplet`.  #### List Volume Snapshots  To retrieve only snapshots based on volumes, include the `resource_type` query parameter set to `volume`. For example, `/v2/snapshots?resource_type=volume`. 
   */
  snapshotsList: (input: {
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
    /** Used to filter snapshots by a resource type. */
    resource_type?: "droplet" | "volume";
  }) => Promise<{ snapshots?: (Snapshots)[] } & Pagination & Meta>;

  /**
   * To retrieve information about a snapshot, send a GET request to `/v2/snapshots/$SNAPSHOT_ID`.  The response will be a JSON object with a key called `snapshot`. The value of this will be an snapshot object containing the standard snapshot attributes. 
   */
  snapshotsGet: (input: {
    /** Either the ID of an existing snapshot. This will be an integer for a Droplet snapshot or a string for a volume snapshot. */
    snapshot_id: number | string;
  }) => Promise<{ snapshot?: Snapshots }>;

  /**
   * Both Droplet and volume snapshots are managed through the `/v2/snapshots/` endpoint. To delete a snapshot, send a DELETE request to `/v2/snapshots/$SNAPSHOT_ID`.  A status of 204 will be given. This indicates that the request was processed successfully, but that no response body is needed. 
   */
  snapshotsDelete: (input: {
    /** Either the ID of an existing snapshot. This will be an integer for a Droplet snapshot or a string for a volume snapshot. */
    snapshot_id: number | string;
  }) => Promise<undefined>;

  /**
   * To list Spaces Access Key, send a GET request to `/v2/spaces/keys`. Sort parameter must be used with Sort Direction. 
   */
  spacesKeyList: (input: {
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
    /** The field to sort by. */
    sort?: string;
    /** The direction to sort by. Possible values are `asc` or `desc`. */
    sort_direction?: string;
    /** The access key's name. */
    name?: string;
    /** The bucket's name. */
    bucket?: string;
    /** The permission of the access key. Possible values are `read`, `readwrite`, `fullaccess`, or an empty string. */
    permission?: string;
  }) => Promise<{ keys?: (Key)[] } & Pagination & Meta>;

  /**
   * To create a new Spaces Access Key, send a POST request to `/v2/spaces/keys`. At the moment, you cannot mix a fullaccess permission with scoped permissions. A fullaccess permission will be prioritized if fullaccess and scoped permissions are both added. 
   */
  spacesKeyCreate: (input: {
    /** The access key's name. */
    name?: string;
    /** The list of permissions for the access key. */
    grants?: (Grant)[];
  }) => Promise<{ key?: KeyCreateResponse }>;

  /**
   * To get a Spaces Access Key, send a GET request to `/v2/spaces/keys/$ACCESS_KEY`.  A successful request will return the Access Key. 
   */
  spacesKeyGet: (input: {
    /** The access key's ID. */
    access_key: string;
  }) => Promise<{ keys?: (Key)[] }>;

  /**
   * To update Spaces Access Key, send a PUT or PATCH request to `/v2/spaces/keys/$ACCESS_KEY`. At the moment, you cannot convert a fullaccess key to a scoped key or vice versa. You can only update the name of the key. 
   */
  spacesKeyUpdate: (input: {
    /** The access key's name. */
    name?: string;
    /** The list of permissions for the access key. */
    grants?: (Grant)[];
    /** The access key's ID. */
    access_key: string;
  }) => Promise<{ key?: Key }>;

  /**
   * To update Spaces Access Key, send a PUT or PATCH request to `/v2/spaces/keys/$ACCESS_KEY`. At the moment, you cannot convert a fullaccess key to a scoped key or vice versa. You can only update the name of the key. 
   */
  spacesKeyPatch: (input: {
    /** The access key's name. */
    name?: string;
    /** The list of permissions for the access key. */
    grants?: (Grant)[];
    /** The access key's ID. */
    access_key: string;
  }) => Promise<{ key?: Key }>;

  /**
   * To delete a Spaces Access Key, send a DELETE request to `/v2/spaces/keys/$ACCESS_KEY`.  A successful request will return a `204 No Content` status code. 
   */
  spacesKeyDelete: (input: {
    /** The access key's ID. */
    access_key: string;
  }) => Promise<undefined>;

  /**
   * To list all of your tags, you can send a GET request to `/v2/tags`.  This endpoint will only return tagged resources that you are authorized to see (e.g. Droplets will only be returned if you have `droplet:read`). 
   */
  tagsList: (input: {
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ tags?: (Tags)[] } & Pagination & Meta>;

  /**
   * To create a tag you can send a POST request to `/v2/tags` with a `name` attribute.
   */
  tagsCreate: (input: {
    /** The name of the tag. Tags may contain letters, numbers, colons, dashes, and underscores. There is a limit of 255 characters per tag.  **Note:** Tag names are case stable, which means the capitalization you use when you first create a tag is canonical.  When working with tags in the API, you must use the tag's canonical capitalization. For example, if you create a tag named "PROD", the URL to add that tag to a resource would be `https://api.digitalocean.com/v2/tags/PROD/resources` (not `/v2/tags/prod/resources`).  Tagged resources in the control panel will always display the canonical capitalization. For example, if you create a tag named "PROD", you can tag resources in the control panel by entering "prod". The tag will still display with its canonical capitalization, "PROD".  */
    name?: string;
  }) => Promise<{ tag?: Tags }>;

  /**
   * To retrieve an individual tag, you can send a `GET` request to `/v2/tags/$TAG_NAME`.  This endpoint will only return tagged resources that you are authorized to see. For example, to see tagged Droplets, include the `droplet:read` scope. 
   */
  tagsGet: (input: {
    /** The name of the tag. Tags may contain letters, numbers, colons, dashes, and underscores. There is a limit of 255 characters per tag. */
    tag_id: string;
  }) => Promise<{ tag?: Tags }>;

  /**
   * A tag can be deleted by sending a `DELETE` request to `/v2/tags/$TAG_NAME`. Deleting a tag also untags all the resources that have previously been tagged by the Tag
   */
  tagsDelete: (input: {
    /** The name of the tag. Tags may contain letters, numbers, colons, dashes, and underscores. There is a limit of 255 characters per tag. */
    tag_id: string;
  }) => Promise<undefined>;

  /**
   * Resources can be tagged by sending a POST request to `/v2/tags/$TAG_NAME/resources` with an array of json objects containing `resource_id` and `resource_type` attributes.  Currently only tagging of Droplets, Databases, Images, Volumes, and Volume Snapshots is supported. `resource_type` is expected to be the string `droplet`, `database`, `image`, `volume` or `volume_snapshot`. `resource_id` is expected to be the ID of the resource as a string.  In order to tag a resource, you must have both `tag:create` and `<resource type>:update` scopes. For example,  to tag a Droplet, you must have `tag:create` and `droplet:update`. 
   */
  tagsAssignResources: (input: {
    /** An array of objects containing resource_id and resource_type  attributes.  This response will only include resources that you are authorized to see. For example, to see Droplets, include the `droplet:read` scope.  */
    resources: ({ resource_id?: string; resource_type?: "droplet" | "image" | "volume" | "volume_snapshot" })[];
    /** The name of the tag. Tags may contain letters, numbers, colons, dashes, and underscores. There is a limit of 255 characters per tag. */
    tag_id: string;
  }) => Promise<undefined>;

  /**
   * Resources can be untagged by sending a DELETE request to `/v2/tags/$TAG_NAME/resources` with an array of json objects containing `resource_id` and `resource_type` attributes.  Currently only untagging of Droplets, Databases, Images, Volumes, and Volume Snapshots is supported. `resource_type` is expected to be the string `droplet`, `database`, `image`, `volume` or `volume_snapshot`. `resource_id` is expected to be the ID of the resource as a string.  In order to untag a resource, you must have both `tag:delete` and `<resource type>:update` scopes. For example,  to untag a Droplet, you must have `tag:delete` and `droplet:update`. 
   */
  tagsUnassignResources: (input: {
    /** An array of objects containing resource_id and resource_type  attributes.  This response will only include resources that you are authorized to see. For example, to see Droplets, include the `droplet:read` scope.  */
    resources: ({ resource_id?: string; resource_type?: "droplet" | "image" | "volume" | "volume_snapshot" })[];
    /** The name of the tag. Tags may contain letters, numbers, colons, dashes, and underscores. There is a limit of 255 characters per tag. */
    tag_id: string;
  }) => Promise<undefined>;

  /**
   * To list all of the vector databases on your account, send a GET request to `/v2/vector-databases`. Use the `page` and `per_page` query parameters to paginate the results. The response body contains a `vector_dbs` array of vector database objects and a `total` field with the overall count.
   */
  vectorDatabasesList: (input: {
    page?: number;
    per_page?: number;
  }) => Promise<VectordbListVectorDBsResponse>;

  /**
   * To create a vector database, send a POST request to `/v2/vector-databases`. The response body contains a JSON object with a `vector_db` key holding the newly created database. Its initial `status` is `creating` and changes to `active` once the database is ready to receive traffic.
   */
  vectorDatabasesCreate: (input: {
    /** Required. Human-readable name for the database. */
    name?: string;
    /** Required. ID of the project to create the vector database in. */
    project_id?: string;
    /** Required. Region slug where the database will be provisioned. */
    region?: string;
    /** Required. Resource tier: small, medium, or large. */
    size?: string;
    /** A set of arbitrary tags to organize your vector database */
    tags?: (string)[];
  }) => Promise<VectordbCreateVectorDbResponse>;

  /**
   * To show information about an existing vector database, send a GET request to `/v2/vector-databases/{id}`. The response body contains a JSON object with a `vector_db` key holding the standard vector database attributes, including an embedded `endpoints` object with the connection information needed to access the database.
   */
  vectorDatabasesGet: (input: {
    /** ID of the vector database. */
    id: string;
  }) => Promise<VectordbGetVectorDbResponse>;

  /**
   * To update an existing vector database, send a PUT request to `/v2/vector-databases/{id}`. The response body contains a JSON object with a `vector_db` key holding the updated vector database.
   */
  vectorDatabasesUpdate: (input: {
    config?: VectordbVectorDbConfig;
    /** ID of the vector database. */
    id?: string;
    /** Optional. New project UUID to assign the database to. */
    project_id?: string;
    /** ID of the vector database. */
    pathId: string;
  }, options?: { params: { id: string } }) => Promise<VectordbUpdateVectorDbResponse>;

  /**
   * To delete a vector database, send a DELETE request to `/v2/vector-databases/{id}`. Deleting a vector database is irreversible and destroys the underlying instance along with its data.
   */
  vectorDatabasesDelete: (input: {
    /** ID of the vector database. */
    id: string;
  }) => Promise<undefined>;

  /**
   * To list the available backups for a vector database, send a GET request to `/v2/vector-databases/{id}/backups`. Only backups with a status of `SUCCESS` are returned.
   */
  vectorDatabasesListBackups: (input: {
    /** Required. ID of the vector database. */
    id: string;
  }) => Promise<VectordbListBackupsResponse>;

  /**
   * To check the status of a restore operation, send a GET request to `/v2/vector-databases/{id}/backups/{backup_id}/restore`. The response body contains the current status of the restore.
   */
  vectorDatabasesGetRestoreStatus: (input: {
    /** Required. ID of the vector database. */
    id: string;
    /** Required. ID of the backup being restored. */
    backup_id: string;
  }) => Promise<VectordbGetRestoreStatusResponse>;

  /**
   * To restore a vector database from a backup, send a POST request to `/v2/vector-databases/{id}/backups/{backup_id}/restore`. The restore runs asynchronously; use the restore-status endpoint to monitor its progress.
   */
  vectorDatabasesPostRestoreBackup: (input: {
    /** Required. ID of the backup to restore from. */
    backup_id?: string;
    /** Required. ID of the vector database. */
    id?: string;
    /** Required. ID of the vector database. */
    pathId: string;
    /** Required. ID of the backup to restore from. */
    pathBackupId: string;
  }, options?: { params: { id: string; backup_id: string } }) => Promise<VectordbRestoreBackupResponse>;

  /**
   * To retrieve the admin credentials for a vector database, send a GET request to `/v2/vector-databases/{id}/credentials`. The response body contains the `user_id` and `api_token` for the admin user provisioned on the cluster.
   */
  vectorDatabasesGetCredentials: (input: {
    /** ID of the vector database. */
    id: string;
  }) => Promise<VectordbGetVectorDbAdminCredentialsResponse>;

  /**
   * To resize a vector database, send a POST request to `/v2/vector-databases/{id}/resize`. This changes the database's resource tier. The response body contains a JSON object with the updated vector database.
   */
  vectorDatabasesPostResize: (input: {
    /** Required. ID of the vector database to resize. */
    id?: string;
    /** Required. Target resource tier: small, medium, or large. */
    size?: string;
    /** Required. ID of the vector database to resize. */
    pathId: string;
  }, options?: { params: { id: string } }) => Promise<VectordbResizeVectorDbResponse>;

  /**
   * To update the tags on a vector database, send a PUT request to `/v2/vector-databases/{id}/tags`. The supplied set of tags replaces the database's existing tags.
   */
  vectorDatabasesUpdateTags: (input: {
    /** Required. ID of the vector database to update tags for. */
    id?: string;
    /** Tags to set on the vector database. Replaces all existing tags. */
    tags?: (string)[];
    /** Required. ID of the vector database to update tags for. */
    pathId: string;
  }, options?: { params: { id: string } }) => Promise<VectordbUpdateVectorDbTagsResponse>;

  /**
   * To list all of the block storage volumes available on your account, send a GET request to `/v2/volumes`. ## Filtering Results ### By Region The `region` may be provided as query parameter in order to restrict results to volumes available in a specific region. For example: `/v2/volumes?region=nyc1` ### By Name It is also possible to list volumes on your account that match a specified name. To do so, send a GET request with the volume's name as a query parameter to `/v2/volumes?name=$VOLUME_NAME`. **Note:** You can only create one volume per region with the same name. ### By Name and Region It is also possible to retrieve information about a block storage volume by name. To do so, send a GET request with the volume's name and the region slug for the region it is located in as query parameters to `/v2/volumes?name=$VOLUME_NAME&region=nyc1`.   
   */
  volumesList: (input: {
    /** The block storage volume's name. */
    name?: string;
    region?: RegionSlug;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ volumes: (VolumeFull)[] } & Pagination & Meta>;

  /**
   * To create a new volume, send a POST request to `/v2/volumes`. Optionally, a `filesystem_type` attribute may be provided in order to automatically format the volume's filesystem. Pre-formatted volumes are automatically mounted when attached to Ubuntu, Debian, Fedora, Fedora Atomic, and CentOS Droplets created on or after April 26, 2018. Attaching pre-formatted volumes to Droplets without support for auto-mounting is not recommended.
   */
  volumesCreate: (input: {
    body: VolumesExt4 | VolumesXfs;
  }) => Promise<{ volume?: VolumeFull }>;

  /**
   * Block storage volumes may also be deleted by name by sending a DELETE request with the volume's **name** and the **region slug** for the region it is located in as query parameters to `/v2/volumes?name=$VOLUME_NAME&region=nyc1`. No response body will be sent back, but the response code will indicate success. Specifically, the response code will be a 204, which means that the action was successful with no returned body data.  
   */
  volumesDeleteByName: (input: {
    /** The block storage volume's name. */
    name?: string;
    region?: RegionSlug;
  }) => Promise<undefined>;

  /**
   * To initiate an action on a block storage volume by Name, send a POST request to `~/v2/volumes/actions`. The body should contain the appropriate attributes for the respective action.  ## Attach a Block Storage Volume to a Droplet  | Attribute   | Details                                                             | | ----------- | ------------------------------------------------------------------- | | type        | This must be `attach`                                               | | volume_name | The name of the block storage volume                                | | droplet_id  | Set to the Droplet's ID                                             | | region      | Set to the slug representing the region where the volume is located |  Each volume may only be attached to a single Droplet. However, up to fifteen volumes may be attached to a Droplet at a time. Pre-formatted volumes will be automatically mounted to Ubuntu, Debian, Fedora, Fedora Atomic, and CentOS Droplets created on or after April 26, 2018 when attached. On older Droplets, [additional configuration](https://docs.digitalocean.com/products/volumes/how-to/mount/) is required.  ## Remove a Block Storage Volume from a Droplet  | Attribute   | Details                                                             | | ----------- | ------------------------------------------------------------------- | | type        | This must be `detach`                                               | | volume_name | The name of the block storage volume                                | | droplet_id  | Set to the Droplet's ID                                             | | region      | Set to the slug representing the region where the volume is located | 
   */
  volumeActionsPost: (input: {
    body: VolumeActionPostAttach | VolumeActionPostDetach;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ action?: VolumeAction }>;

  /**
   * To retrieve the details of a snapshot that has been created from a volume, send a GET request to `/v2/volumes/snapshots/$VOLUME_SNAPSHOT_ID`.  
   */
  volumeSnapshotsGetById: (input: {
    /** The unique identifier for the snapshot. */
    snapshot_id: string;
  }) => Promise<{ snapshot?: Snapshots }>;

  /**
   * To delete a volume snapshot, send a DELETE request to `/v2/volumes/snapshots/$VOLUME_SNAPSHOT_ID`.  A status of 204 will be given. This indicates that the request was processed successfully, but that no response body is needed. 
   */
  volumeSnapshotsDeleteById: (input: {
    /** The unique identifier for the snapshot. */
    snapshot_id: string;
  }) => Promise<undefined>;

  /**
   * To show information about a block storage volume, send a GET request to `/v2/volumes/$VOLUME_ID`.  
   */
  volumesGet: (input: {
    /** The ID of the block storage volume. */
    volume_id: string;
  }) => Promise<{ volume?: VolumeFull }>;

  /**
   * To delete a block storage volume, destroying all data and removing it from your account, send a DELETE request to `/v2/volumes/$VOLUME_ID`. No response body will be sent back, but the response code will indicate success. Specifically, the response code will be a 204, which means that the action was successful with no returned body data.  
   */
  volumesDelete: (input: {
    /** The ID of the block storage volume. */
    volume_id: string;
  }) => Promise<undefined>;

  /**
   * To retrieve all actions that have been executed on a volume, send a GET request to `/v2/volumes/$VOLUME_ID/actions`.  
   */
  volumeActionsList: (input: {
    /** The ID of the block storage volume. */
    volume_id: string;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ actions?: (VolumeAction)[] } & Pagination & Meta>;

  /**
   * To initiate an action on a block storage volume by Id, send a POST request to `~/v2/volumes/$VOLUME_ID/actions`. The body should contain the appropriate attributes for the respective action.  ## Attach a Block Storage Volume to a Droplet  | Attribute  | Details                                                             | | ---------- | ------------------------------------------------------------------- | | type       | This must be `attach`                                               | | droplet_id | Set to the Droplet's ID                                             | | region     | Set to the slug representing the region where the volume is located |  Each volume may only be attached to a single Droplet. However, up to fifteen volumes may be attached to a Droplet at a time. Pre-formatted volumes will be automatically mounted to Ubuntu, Debian, Fedora, Fedora Atomic, and CentOS Droplets created on or after April 26, 2018 when attached. On older Droplets, [additional configuration](https://docs.digitalocean.com/products/volumes/how-to/mount/) is required.  ## Remove a Block Storage Volume from a Droplet  | Attribute  | Details                                                             | | ---------- | ------------------------------------------------------------------- | | type       | This must be `detach`                                               | | droplet_id | Set to the Droplet's ID                                             | | region     | Set to the slug representing the region where the volume is located |  ## Resize a Volume  | Attribute      | Details                                                             | | -------------- | ------------------------------------------------------------------- | | type           | This must be `resize`                                               | | size_gigabytes | The new size of the block storage volume in GiB (1024^3)            | | region         | Set to the slug representing the region where the volume is located |  Volumes may only be resized upwards. The maximum size for a volume is 16TiB. 
   */
  volumeActionsPostById: (input: {
    body: VolumeActionPostAttach | VolumeActionPostDetach | VolumeActionPostResize;
    /** The ID of the block storage volume. */
    volume_id: string;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ action?: VolumeAction }>;

  /**
   * To retrieve the status of a volume action, send a GET request to `/v2/volumes/$VOLUME_ID/actions/$ACTION_ID`.  
   */
  volumeActionsGet: (input: {
    /** The ID of the block storage volume. */
    volume_id: string;
    /** A unique numeric ID that can be used to identify and reference an action. */
    action_id: number;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ action?: VolumeAction }>;

  /**
   * To retrieve the snapshots that have been created from a volume, send a GET request to `/v2/volumes/$VOLUME_ID/snapshots`.  
   */
  volumeSnapshotsList: (input: {
    /** The ID of the block storage volume. */
    volume_id: string;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ snapshots?: (Snapshots)[] } & Pagination & Meta>;

  /**
   * To create a snapshot from a volume, sent a POST request to `/v2/volumes/$VOLUME_ID/snapshots`.
   */
  volumeSnapshotsCreate: (input: {
    /** A human-readable name for the volume snapshot. */
    name: string;
    tags?: TagsArray;
    /** The ID of the block storage volume. */
    volume_id: string;
  }) => Promise<{ snapshot?: Snapshots }>;

  /**
   * To list all of the VPCs on your account, send a GET request to `/v2/vpcs`.
   */
  vpcsList: (input: {
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ vpcs?: (Vpc)[] } & Pagination & Meta>;

  /**
   * To create a VPC, send a POST request to `/v2/vpcs` specifying the attributes in the table below in the JSON body.  **Note:** If you do not currently have a VPC network in a specific datacenter region, the first one that you create will be set as the default for that region. The default VPC for a region cannot be changed or deleted. 
   */
  vpcsCreate: (input: {
    /** The name of the VPC. Must be unique and may only contain alphanumeric characters, dashes, and periods. */
    name: string;
    /** A free-form text field for describing the VPC's purpose. It may be a maximum of 255 characters. */
    description?: string;
    /** The slug identifier for the region where the VPC will be created. */
    region: string;
    /** The range of IP addresses in the VPC in CIDR notation. Network ranges cannot overlap with other networks in the same account and must be in range of private addresses as defined in RFC1918. It may not be smaller than `/28` nor larger than `/16`. If no IP range is specified, a `/20` network range is generated that won't conflict with other VPC networks in your account. */
    ip_range?: string;
  }) => Promise<{ vpc?: Vpc }>;

  /**
   * To show information about an existing VPC, send a GET request to `/v2/vpcs/$VPC_ID`.
   */
  vpcsGet: (input: {
    /** A unique identifier for a VPC. */
    vpc_id: string;
  }) => Promise<{ vpc?: Vpc }>;

  /**
   * To update information about a VPC, send a PUT request to `/v2/vpcs/$VPC_ID`. 
   */
  vpcsUpdate: (input: {
    /** The name of the VPC. Must be unique and may only contain alphanumeric characters, dashes, and periods. */
    name: string;
    /** A free-form text field for describing the VPC's purpose. It may be a maximum of 255 characters. */
    description?: string;
    /** A boolean value indicating whether or not the VPC is the default network for the region. All applicable resources are placed into the default VPC network unless otherwise specified during their creation. The `default` field cannot be unset from `true`. If you want to set a new default VPC network, update the `default` field of another VPC network in the same region. The previous network's `default` field will be set to `false` when a new default VPC has been defined. */
    default?: boolean;
    /** A unique identifier for a VPC. */
    vpc_id: string;
  }) => Promise<{ vpc?: Vpc }>;

  /**
   * To update a subset of information about a VPC, send a PATCH request to `/v2/vpcs/$VPC_ID`. 
   */
  vpcsPatch: (input: {
    /** The name of the VPC. Must be unique and may only contain alphanumeric characters, dashes, and periods. */
    name?: string;
    /** A free-form text field for describing the VPC's purpose. It may be a maximum of 255 characters. */
    description?: string;
    /** A boolean value indicating whether or not the VPC is the default network for the region. All applicable resources are placed into the default VPC network unless otherwise specified during their creation. The `default` field cannot be unset from `true`. If you want to set a new default VPC network, update the `default` field of another VPC network in the same region. The previous network's `default` field will be set to `false` when a new default VPC has been defined. */
    default?: boolean;
    /** A unique identifier for a VPC. */
    vpc_id: string;
  }) => Promise<{ vpc?: Vpc }>;

  /**
   * To delete a VPC, send a DELETE request to `/v2/vpcs/$VPC_ID`. A 204 status code with no body will be returned in response to a successful request.  The default VPC for a region can not be deleted. Additionally, a VPC can only be deleted if it does not contain any member resources. Attempting to delete a region's default VPC or a VPC that still has members will result in a 403 Forbidden error response. 
   */
  vpcsDelete: (input: {
    /** A unique identifier for a VPC. */
    vpc_id: string;
  }) => Promise<undefined>;

  /**
   * To list all of the resources that are members of a VPC, send a GET request to `/v2/vpcs/$VPC_ID/members`.  To only list resources of a specific type that are members of the VPC, included a `resource_type` query parameter. For example, to only list Droplets in the VPC, send a GET request to `/v2/vpcs/$VPC_ID/members?resource_type=droplet`.  Only resources that you are authorized to see will be returned (e.g. to see Droplets, you must have `droplet:read`). 
   */
  vpcsListMembers: (input: {
    /** A unique identifier for a VPC. */
    vpc_id: string;
    /** Used to filter VPC members by a resource type. */
    resource_type?: string;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ members?: (VpcMember)[] } & Pagination & Meta>;

  /**
   * To list all of a VPC's peerings, send a GET request to `/v2/vpcs/$VPC_ID/peerings`. 
   */
  vpcsListPeerings: (input: {
    /** A unique identifier for a VPC. */
    vpc_id: string;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ peerings?: (VpcPeering)[] } & Pagination & Meta>;

  /**
   * To create a new VPC peering for a given VPC, send a POST request to `/v2/vpcs/$VPC_ID/peerings`. 
   */
  vpcsCreatePeerings: (input: {
    /** The name of the VPC peering. Must be unique and may only contain alphanumeric characters, dashes, and periods. */
    name: string;
    /** The ID of the VPC to peer with. */
    vpc_id: string;
    /** A unique identifier for a VPC. */
    pathVpcId: string;
  }, options?: { params: { vpc_id: string } }) => Promise<{ peering?: VpcPeering }>;

  /**
   * To update the name of a VPC peering in a particular VPC, send a PATCH request  to `/v2/vpcs/$VPC_ID/peerings/$VPC_PEERING_ID` with the new `name` in the  request body. 
   */
  vpcsPatchPeerings: (input: {
    /** The name of the VPC peering. Must be unique within the team and may only contain alphanumeric characters and dashes. */
    name: string;
    /** A unique identifier for a VPC. */
    vpc_id: string;
    /** A unique identifier for a VPC peering. */
    vpc_peering_id: string;
  }) => Promise<{ peering?: VpcPeering }>;

  /**
   * To list all of the VPC peerings on your account, send a GET request to `/v2/vpc_peerings`.
   */
  vpcPeeringsList: (input: {
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
    region?: RegionSlug;
  }) => Promise<{ vpc_peerings?: (VpcPeering)[] } & Pagination & Meta>;

  /**
   * To create a new VPC Peering, send a POST request to `/v2/vpc_peerings`  specifying a name and a list of two VPC IDs to peer. The response code, 202  Accepted, does not indicate the success or failure of the operation, just  that the request has been accepted for processing. 
   */
  vpcPeeringsCreate: (input: {
    /** The name of the VPC peering. Must be unique within the team and may only contain alphanumeric characters and dashes. */
    name: string;
    /** An array of the two peered VPCs IDs. */
    vpc_ids: (string)[];
  }) => Promise<{ vpc_peering?: VpcPeering }>;

  /**
   * To show information about an existing VPC Peering, send a GET request to `/v2/vpc_peerings/$VPC_PEERING_ID`. 
   */
  vpcPeeringsGet: (input: {
    /** A unique identifier for a VPC peering. */
    vpc_peering_id: string;
  }) => Promise<{ vpc_peering?: VpcPeering }>;

  /**
   * To update the name of a VPC peering, send a PATCH request to `/v2/vpc_peerings/$VPC_PEERING_ID` with the new `name` in the request body. 
   */
  vpcPeeringsPatch: (input: {
    /** The name of the VPC peering. Must be unique within the team and may only contain alphanumeric characters and dashes. */
    name: string;
    /** A unique identifier for a VPC peering. */
    vpc_peering_id: string;
  }) => Promise<{ vpc_peering?: VpcPeering }>;

  /**
   * To delete a VPC peering, send a DELETE request to `/v2/vpc_peerings/$VPC_PEERING_ID`. 
   */
  vpcPeeringsDelete: (input: {
    /** A unique identifier for a VPC peering. */
    vpc_peering_id: string;
  }) => Promise<{ vpc_peering?: VpcPeering }>;

  /**
   * To list all VPC NAT gateways in your team, send a GET request to `/v2/vpc_nat_gateways`. The response body will be a JSON object with a key of `vpc_nat_gateways` containing an array of VPC NAT gateway objects. These each contain the standard VPC NAT gateway attributes. 
   */
  vpcnatgatewaysList: (input: {
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
    /** The current state of the VPC NAT gateway. */
    state?: "new" | "provisioning" | "active" | "deleting" | "error" | "invalid";
    /** The region where the VPC NAT gateway is located. */
    region?: "nyc1" | "nyc2" | "nyc3" | "ams2" | "ams3" | "sfo1" | "sfo2" | "sfo3" | "sgp1" | "lon1" | "fra1" | "tor1" | "blr1" | "syd1" | "atl1";
    /** The type of the VPC NAT gateway. */
    type?: "public";
    /** The name of the VPC NAT gateway. */
    name?: string;
  }) => Promise<{ vpc_nat_gateways?: (VpcNatGatewayGet)[] } & Pagination & Meta>;

  /**
   * To create a new VPC NAT gateway, send a POST request to `/v2/vpc_nat_gateways` setting the required attributes.  The response body will contain a JSON object with a key called `vpc_nat_gateway` containing the standard attributes for the new VPC NAT gateway. 
   */
  vpcnatgatewaysCreate: (input: {
    /** The human-readable name of the VPC NAT gateway. */
    name: string;
    /** The type of the VPC NAT gateway. */
    type: "PUBLIC";
    /** The region in which the VPC NAT gateway is created. */
    region: "nyc1" | "nyc2" | "nyc3" | "ams2" | "ams3" | "sfo1" | "sfo2" | "sfo3" | "sgp1" | "lon1" | "fra1" | "tor1" | "blr1" | "syd1" | "atl1";
    /** The size of the VPC NAT gateway. */
    size: number;
    /** An array of VPCs associated with the VPC NAT gateway. */
    vpcs: ({ vpc_uuid: string; default_gateway?: boolean })[];
    /** The UDP timeout in seconds for the VPC NAT gateway. */
    udp_timeout_seconds?: number;
    /** The ICMP timeout in seconds for the VPC NAT gateway. */
    icmp_timeout_seconds?: number;
    /** The TCP timeout in seconds for the VPC NAT gateway. */
    tcp_timeout_seconds?: number;
  }) => Promise<{ vpc_nat_gateway?: VpcNatGatewayCreate }>;

  /**
   * To show information about an individual VPC NAT gateway, send a GET request to `/v2/vpc_nat_gateways/$VPC_NAT_GATEWAY_ID`. 
   */
  vpcnatgatewaysGet: (input: {
    /** The unique identifier of the VPC NAT gateway. */
    id: string;
  }) => Promise<{ vpc_nat_gateway?: VpcNatGatewayGet }>;

  /**
   * To update the configuration of an existing VPC NAT Gateway, send a PUT request to `/v2/vpc_nat_gateways/$VPC_NAT_GATEWAY_ID`. The request must contain a full representation of the VPC NAT Gateway including existing attributes.  
   */
  vpcnatgatewaysUpdate: (input: {
    /** The human-readable name of the VPC NAT gateway. */
    name: string;
    /** The size of the VPC NAT gateway. */
    size: number;
    /** An array of VPCs associated with the VPC NAT gateway. */
    vpcs?: ({ vpc_uuid?: string; default_gateway?: boolean })[];
    /** The UDP timeout in seconds for the VPC NAT gateway. */
    udp_timeout_seconds?: number;
    /** The ICMP timeout in seconds for the VPC NAT gateway. */
    icmp_timeout_seconds?: number;
    /** The TCP timeout in seconds for the VPC NAT gateway. */
    tcp_timeout_seconds?: number;
    /** The unique identifier of the VPC NAT gateway. */
    id: string;
  }) => Promise<{ vpc_nat_gateway?: VpcNatGatewayUpdate }>;

  /**
   * To destroy a VPC NAT Gateway, send a DELETE request to the `/v2/vpc_nat_gateways/$VPC_NAT_GATEWAY_ID` endpoint.  A successful response will include a 202 response code and no content.  
   */
  vpcnatgatewaysDelete: (input: {
    /** The unique identifier of the VPC NAT gateway. */
    id: string;
  }) => Promise<undefined>;

  /**
   * To list all of the Uptime checks on your account, send a GET request to `/v2/uptime/checks`.
   */
  uptimeListChecks: (input: {
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ checks?: (Check)[] } & Pagination & Meta>;

  /**
   * To create an Uptime check, send a POST request to `/v2/uptime/checks` specifying the attributes in the table below in the JSON body. 
   */
  uptimeCreateCheck: (input: {
    /** A human-friendly display name. */
    name: string;
    /** The type of health check to perform. */
    type: "ping" | "http" | "https";
    /** The endpoint to perform healthchecks on. */
    target: string;
    /** An array containing the selected regions to perform healthchecks from. */
    regions: ("us_east" | "us_west" | "eu_west" | "se_asia")[];
    /** A boolean value indicating whether the check is enabled/disabled. */
    enabled: boolean;
  }) => Promise<{ check?: Check }>;

  /**
   * To show information about an existing check, send a GET request to `/v2/uptime/checks/$CHECK_ID`.
   */
  uptimeGetCheck: (input: {
    /** A unique identifier for a check. */
    check_id: string;
  }) => Promise<{ check?: Check }>;

  /**
   * To update the settings of an Uptime check, send a PUT request to `/v2/uptime/checks/$CHECK_ID`. 
   */
  uptimeUpdateCheck: (input: {
    /** A human-friendly display name. */
    name?: string;
    /** The type of health check to perform. */
    type?: "ping" | "http" | "https";
    /** The endpoint to perform healthchecks on. */
    target?: string;
    /** An array containing the selected regions to perform healthchecks from. */
    regions?: ("us_east" | "us_west" | "eu_west" | "se_asia")[];
    /** A boolean value indicating whether the check is enabled/disabled. */
    enabled?: boolean;
    /** A unique identifier for a check. */
    check_id: string;
  }) => Promise<{ check?: Check }>;

  /**
   * To delete an Uptime check, send a DELETE request to `/v2/uptime/checks/$CHECK_ID`. A 204 status code with no body will be returned in response to a successful request.   Deleting a check will also delete alerts associated with the check. 
   */
  uptimeDeleteCheck: (input: {
    /** A unique identifier for a check. */
    check_id: string;
  }) => Promise<undefined>;

  /**
   * To show information about an existing check's state, send a GET request to `/v2/uptime/checks/$CHECK_ID/state`.
   */
  uptimeGetCheckState: (input: {
    /** A unique identifier for a check. */
    check_id: string;
  }) => Promise<{ state?: State }>;

  /**
   * To list all of the alerts for an Uptime check, send a GET request to `/v2/uptime/checks/$CHECK_ID/alerts`.
   */
  uptimeListAlerts: (input: {
    /** A unique identifier for a check. */
    check_id: string;
    /** Number of items returned per page */
    per_page?: number;
    /** Which 'page' of paginated results to return. */
    page?: number;
  }) => Promise<{ alerts?: (Alert)[] } & Pagination & Meta>;

  /**
   * To create an Uptime alert, send a POST request to `/v2/uptime/checks/$CHECK_ID/alerts` specifying the attributes in the table below in the JSON body. 
   */
  uptimeCreateAlert: (input: {
    /** A human-friendly display name. */
    name: string;
    /** The type of alert. */
    type: "latency" | "down" | "down_global" | "ssl_expiry";
    /** The threshold at which the alert will enter a trigger state. The specific threshold is dependent on the alert type. */
    threshold?: number;
    /** The comparison operator used against the alert's threshold. */
    comparison?: "greater_than" | "less_than";
    notifications: Notification;
    /** Period of time the threshold must be exceeded to trigger the alert. */
    period: "2m" | "3m" | "5m" | "10m" | "15m" | "30m" | "1h";
    /** A unique identifier for a check. */
    check_id: string;
  }) => Promise<{ alert?: Alert }>;

  /**
   * To show information about an existing alert, send a GET request to `/v2/uptime/checks/$CHECK_ID/alerts/$ALERT_ID`.
   */
  uptimeGetAlert: (input: {
    /** A unique identifier for a check. */
    check_id: string;
    /** A unique identifier for an alert. */
    alert_id: string;
  }) => Promise<{ alert?: Alert }>;

  /**
   * To update the settings of an Uptime alert, send a PUT request to `/v2/uptime/checks/$CHECK_ID/alerts/$ALERT_ID`. 
   */
  uptimeUpdateAlert: (input: {
    /** A human-friendly display name. */
    name: string;
    /** The type of alert. */
    type: "latency" | "down" | "down_global" | "ssl_expiry";
    /** The threshold at which the alert will enter a trigger state. The specific threshold is dependent on the alert type. */
    threshold?: number;
    /** The comparison operator used against the alert's threshold. */
    comparison?: "greater_than" | "less_than";
    notifications: Notification;
    /** Period of time the threshold must be exceeded to trigger the alert. */
    period: "2m" | "3m" | "5m" | "10m" | "15m" | "30m" | "1h";
    /** A unique identifier for a check. */
    check_id: string;
    /** A unique identifier for an alert. */
    alert_id: string;
  }) => Promise<{ alert?: Alert }>;

  /**
   * To delete an Uptime alert, send a DELETE request to `/v2/uptime/checks/$CHECK_ID/alerts/$ALERT_ID`. A 204 status code with no body will be returned in response to a successful request. 
   */
  uptimeDeleteAlert: (input: {
    /** A unique identifier for a check. */
    check_id: string;
    /** A unique identifier for an alert. */
    alert_id: string;
  }) => Promise<undefined>;

  /**
   * To list all agents, send a GET request to `/v2/gen-ai/agents`.
   */
  genaiListAgents: (input: {
    /** Only list agents that are deployed. */
    only_deployed?: boolean;
    /** Page number. */
    page?: number;
    /** Items per page. */
    per_page?: number;
  }) => Promise<ApiListAgentsOutputPublic>;

  /**
   * To create a new agent, send a POST request to `/v2/gen-ai/agents`. The response body contains a JSON object with the newly created agent object.
   */
  genaiCreateAgent: (input: {
    /** Optional Anthropic API key ID to use with Anthropic models */
    anthropic_key_uuid?: string;
    /** A text description of the agent, not used in inference */
    description?: string;
    /** Agent instruction. Instructions help your agent to perform its job effectively. See [Write Effective Agent Instructions](https://docs.digitalocean.com/products/genai-platform/concepts/best-practices/#agent-instructions) for best practices. */
    instruction?: string;
    /** Ids of the knowledge base(s) to attach to the agent */
    knowledge_base_uuid?: (string)[];
    /** MCP (Model Context Protocol) servers to attach to the agent */
    mcp_servers?: (ApiMcpServer)[];
    model_provider_key_uuid?: string;
    model_router_uuid?: string;
    /** Identifier for the foundation model. */
    model_uuid?: string;
    /** Agent name */
    name?: string;
    /** Optional OpenAI API key ID to use with OpenAI models */
    open_ai_key_uuid?: string;
    /** The id of the DigitalOcean project this agent will belong to */
    project_id?: string;
    reasoning_effort?: string;
    /** The DigitalOcean region to deploy your agent in */
    region?: string;
    router_preset_slug?: string;
    /** Agent tag to organize related resources */
    tags?: (string)[];
    thinking_token_budget?: number;
    /** Whether the agent can use the built-in web_fetch tool to retrieve content from public web pages. */
    web_fetch_enabled?: boolean;
    /** Whether the agent can use the built-in web_search tool to search the public web for current information. */
    web_search_enabled?: boolean;
    /** Identifier for the workspace */
    workspace_uuid?: string;
  }) => Promise<ApiCreateAgentOutput>;

  /**
   * To list all agent API keys, send a GET request to `/v2/gen-ai/agents/{agent_uuid}/api_keys`.
   */
  genaiListAgentApiKeys: (input: {
    /** Agent id */
    agent_uuid: string;
    /** Page number. */
    page?: number;
    /** Items per page. */
    per_page?: number;
  }) => Promise<ApiListAgentApiKeysOutput>;

  /**
   * To create an agent API key, send a POST request to `/v2/gen-ai/agents/{agent_uuid}/api_keys`.
   */
  genaiCreateAgentApiKey: (input: {
    /** Agent id */
    agent_uuid?: string;
    /** A human friendly name to identify the key */
    name?: string;
    /** Agent id */
    pathAgentUuid: string;
  }, options?: { params: { agent_uuid: string } }) => Promise<ApiCreateAgentApiKeyOutput>;

  /**
   * To update an agent API key, send a PUT request to `/v2/gen-ai/agents/{agent_uuid}/api_keys/{api_key_uuid}`.
   */
  genaiUpdateAgentApiKey: (input: {
    /** Agent id */
    agent_uuid?: string;
    /** API key ID */
    api_key_uuid?: string;
    /** Name */
    name?: string;
    /** Agent id */
    pathAgentUuid: string;
    /** API key ID */
    pathApiKeyUuid: string;
  }, options?: { params: { agent_uuid: string; api_key_uuid: string } }) => Promise<ApiUpdateAgentApiKeyOutput>;

  /**
   * To delete an API key for an agent, send a DELETE request to `/v2/gen-ai/agents/{agent_uuid}/api_keys/{api_key_uuid}`.
   */
  genaiDeleteAgentApiKey: (input: {
    /** A unique identifier for your agent. */
    agent_uuid: string;
    /** API key for an agent. */
    api_key_uuid: string;
  }) => Promise<ApiDeleteAgentApiKeyOutput>;

  /**
   * To regenerate an agent API key, send a PUT request to `/v2/gen-ai/agents/{agent_uuid}/api_keys/{api_key_uuid}/regenerate`.
   */
  genaiRegenerateAgentApiKey: (input: {
    /** Agent id */
    agent_uuid: string;
    /** API key ID */
    api_key_uuid: string;
  }) => Promise<ApiRegenerateAgentApiKeyOutput>;

  /**
   * To create a function route for an agent, send a POST request to `/v2/gen-ai/agents/{agent_uuid}/functions`.
   */
  genaiAttachAgentFunction: (input: {
    /** Agent id */
    agent_uuid?: string;
    /** Function description */
    description?: string;
    /** The name of the function in the DigitalOcean functions platform */
    faas_name?: string;
    /** The namespace of the function in the DigitalOcean functions platform */
    faas_namespace?: string;
    /** Function name */
    function_name?: string;
    /** Describe the input schema for the function so the agent may call it */
    input_schema?: { [key: string]: unknown };
    /** Describe the output schema for the function so the agent handle its response */
    output_schema?: { [key: string]: unknown };
    /** Agent id */
    pathAgentUuid: string;
  }, options?: { params: { agent_uuid: string } }) => Promise<ApiLinkAgentFunctionOutput>;

  /**
   * To update the function route, send a PUT request to `/v2/gen-ai/agents/{agent_uuid}/functions/{function_uuid}`.
   */
  genaiUpdateAgentFunction: (input: {
    /** Agent id */
    agent_uuid?: string;
    /** Funciton description */
    description?: string;
    /** The name of the function in the DigitalOcean functions platform */
    faas_name?: string;
    /** The namespace of the function in the DigitalOcean functions platform */
    faas_namespace?: string;
    /** Function name */
    function_name?: string;
    /** Function id */
    function_uuid?: string;
    /** Describe the input schema for the function so the agent may call it */
    input_schema?: { [key: string]: unknown };
    /** Describe the output schema for the function so the agent handle its response */
    output_schema?: { [key: string]: unknown };
    /** Agent id */
    pathAgentUuid: string;
    /** Function id */
    pathFunctionUuid: string;
  }, options?: { params: { agent_uuid: string; function_uuid: string } }) => Promise<ApiUpdateAgentFunctionOutput>;

  /**
   * To delete a function route from an agent, send a DELETE request to `/v2/gen-ai/agents/{agent_uuid}/functions/{function_uuid}`.
   */
  genaiDetachAgentFunction: (input: {
    /** The id of the agent the function route belongs to. */
    agent_uuid: string;
    /** The function route to be destroyed. This does not destroy the function itself. */
    function_uuid: string;
  }) => Promise<ApiUnlinkAgentFunctionOutput>;

  /**
   * To attach guardrails to an agent, send a POST request to `/v2/gen-ai/agents/{agent_uuid}/guardrails`.
   */
  genaiAttachAgentGuardrails: (input: {
    /** The UUID of the agent. */
    agent_uuid?: string;
    /** The list of guardrails to attach. */
    guardrails?: (ApiAgentGuardrailInput)[];
    /** The UUID of the agent. */
    pathAgentUuid: string;
  }, options?: { params: { agent_uuid: string } }) => Promise<ApiLinkAgentGuardrailOutput>;

  /**
   * To detach a guardrail from an agent, send a DELETE request to `/v2/gen-ai/agents/{agent_uuid}/guardrails/{guardrail_uuid}`.
   */
  genaiDetachAgentGuardrail: (input: {
    /** The UUID of the agent. */
    agent_uuid: string;
    /** The UUID of the guardrail to detach. */
    guardrail_uuid: string;
  }) => Promise<ApiUnlinkAgentGuardrailOutput>;

  /**
   * To attach knowledge bases to an agent, send a POST request to `/v2/gen-ai/agents/{agent_uuid}/knowledge_bases`
   */
  genaiAttachKnowledgeBases: (input: {
    /** A unique identifier for an agent. */
    agent_uuid: string;
  }) => Promise<ApiLinkKnowledgeBaseOutput>;

  /**
   * To attach a knowledge base to an agent, send a POST request to `/v2/gen-ai/agents/{agent_uuid}/knowledge_bases/{knowledge_base_uuid}`
   */
  genaiAttachKnowledgeBase: (input: {
    /** A unique identifier for an agent. */
    agent_uuid: string;
    /** A unique identifier for a knowledge base. */
    knowledge_base_uuid: string;
  }) => Promise<ApiLinkKnowledgeBaseOutput>;

  /**
   * To detach a knowledge base from an agent, send a DELETE request to `/v2/gen-ai/agents/{agent_uuid}/knowledge_bases/{knowledge_base_uuid}`.
   */
  genaiDetachKnowledgeBase: (input: {
    /** Agent id */
    agent_uuid: string;
    /** Knowledge base id */
    knowledge_base_uuid: string;
  }) => Promise<ApiUnlinkKnowledgeBaseOutput>;

  /**
   * To add an agent route to an agent, send a POST request to `/v2/gen-ai/agents/{parent_agent_uuid}/child_agents/{child_agent_uuid}`.
   */
  genaiAttachAgent: (input: {
    /** Routed agent id */
    child_agent_uuid?: string;
    if_case?: string;
    /** A unique identifier for the parent agent. */
    parent_agent_uuid?: string;
    /** Name of route */
    route_name?: string;
    /** A unique identifier for the parent agent. */
    pathParentAgentUuid: string;
    /** Routed agent id */
    pathChildAgentUuid: string;
  }, options?: { params: { parent_agent_uuid: string; child_agent_uuid: string } }) => Promise<ApiLinkAgentOutput>;

  /**
   * To update an agent route for an agent, send a PUT request to `/v2/gen-ai/agents/{parent_agent_uuid}/child_agents/{child_agent_uuid}`.
   */
  genaiUpdateAttachedAgent: (input: {
    /** Routed agent id */
    child_agent_uuid?: string;
    /** Describes the case in which the child agent should be used */
    if_case?: string;
    /** A unique identifier for the parent agent. */
    parent_agent_uuid?: string;
    /** Route name */
    route_name?: string;
    /** Unique id of linkage */
    uuid?: string;
    /** A unique identifier for the parent agent. */
    pathParentAgentUuid: string;
    /** Routed agent id */
    pathChildAgentUuid: string;
  }, options?: { params: { parent_agent_uuid: string; child_agent_uuid: string } }) => Promise<ApiUpdateLinkedAgentOutput>;

  /**
   * To delete an agent route from a parent agent, send a DELETE request to `/v2/gen-ai/agents/{parent_agent_uuid}/child_agents/{child_agent_uuid}`.
   */
  genaiDetachAgent: (input: {
    /** Pagent agent id */
    parent_agent_uuid: string;
    /** Routed agent id */
    child_agent_uuid: string;
  }) => Promise<ApiUnlinkAgentOutput>;

  /**
   * To retrieve details of an agent, GET request to `/v2/gen-ai/agents/{uuid}`. The response body is a JSON object containing the agent.
   */
  genaiGetAgent: (input: {
    /** Unique agent id */
    uuid: string;
  }) => Promise<ApiGetAgentOutput>;

  /**
   * To update an agent, send a PUT request to `/v2/gen-ai/agents/{uuid}`. The response body is a JSON object containing the agent.
   */
  genaiUpdateAgent: (input: {
    agent_log_insights_enabled?: boolean;
    /** Optional list of allowed domains for the chatbot - Must use fully qualified domain name (FQDN) such as https://example.com */
    allowed_domains?: (string)[];
    /** Optional anthropic key uuid for use with anthropic models */
    anthropic_key_uuid?: string;
    /** When true, removes all MCP servers from the agent. Use this instead of sending an empty mcp_servers array. */
    clear_mcp_servers?: boolean;
    /** Optional update of conversation logs enabled */
    conversation_logs_enabled?: boolean;
    /** Agent description */
    description?: string;
    /** Agent instruction. Instructions help your agent to perform its job effectively. See [Write Effective Agent Instructions](https://docs.digitalocean.com/products/genai-platform/concepts/best-practices/#agent-instructions) for best practices. */
    instruction?: string;
    /** How many results should be considered from an attached knowledge base */
    k?: number;
    /** Specifies the maximum number of tokens the model can process in a single input or output, set as a number between 1 and 512. This determines the length of each response. */
    max_tokens?: number;
    /** MCP (Model Context Protocol) servers to attach to the agent */
    mcp_servers?: (ApiMcpServer)[];
    /** Optional Model Provider uuid for use with provider models */
    model_provider_key_uuid?: string;
    model_router_uuid?: string;
    /** Identifier for the foundation model. */
    model_uuid?: string;
    /** Agent name */
    name?: string;
    /** Optional OpenAI key uuid for use with OpenAI models */
    open_ai_key_uuid?: string;
    /** The id of the DigitalOcean project this agent will belong to */
    project_id?: string;
    provide_citations?: boolean;
    reasoning_effort?: string;
    retrieval_method?: ApiRetrievalMethod;
    router_preset_slug?: string;
    /** A set of abitrary tags to organize your agent */
    tags?: (string)[];
    /** Controls the model’s creativity, specified as a number between 0 and 1. Lower values produce more predictable and conservative responses, while higher values encourage creativity and variation. */
    temperature?: number;
    thinking_token_budget?: number;
    /** Defines the cumulative probability threshold for word selection, specified as a number between 0 and 1. Higher values allow for more diverse outputs, while lower values ensure focused and coherent responses. */
    top_p?: number;
    /** Unique agent id */
    uuid?: string;
    /** Optional. Set to true to let the agent use the built-in web_fetch tool to retrieve content from public web pages, or false to disable it. */
    web_fetch_enabled?: boolean;
    /** Optional. Set to true to let the agent use the built-in web_search tool to search the public web for current information, or false to disable it. */
    web_search_enabled?: boolean;
    /** Unique agent id */
    pathUuid: string;
  }, options?: { params: { uuid: string } }) => Promise<ApiUpdateAgentOutput>;

  /**
   * To delete an agent, send a DELETE request to `/v2/gen-ai/agents/{uuid}`.
   */
  genaiDeleteAgent: (input: {
    /** Unique agent id */
    uuid: string;
  }) => Promise<ApiDeleteAgentOutput>;

  /**
   * To view agent routes for an agent, send a GET requtest to `/v2/gen-ai/agents/{uuid}/child_agents`.
   */
  genaiGetAgentChildren: (input: {
    /** Agent id */
    uuid: string;
  }) => Promise<ApiGetChildrenOutput>;

  /**
   * Check whether an agent is public or private. To update the agent status, send a PUT request to `/v2/gen-ai/agents/{uuid}/deployment_visibility`.
   */
  genaiUpdateAgentDeploymentVisibility: (input: {
    /** Unique id */
    uuid?: string;
    visibility?: ApiDeploymentVisibility;
    /** Unique id */
    pathUuid: string;
  }, options?: { params: { uuid: string } }) => Promise<ApiUpdateAgentDeploymentVisbilityOutput>;

  /**
   * To get agent usage, send a GET request to `/v2/gen-ai/agents/{uuid}/usage`. Returns usage metrics for the specified agent within the provided time range.
   */
  genaiGetAgentUsage: (input: {
    /** Agent id */
    uuid: string;
    /** Return all usage data from this date. */
    start?: string;
    /** Return all usage data up to this date, if omitted, will return up to the current date. */
    stop?: string;
  }) => Promise<ApiGetAgentUsageOutput>;

  /**
   * To list all agent versions, send a GET request to `/v2/gen-ai/agents/{uuid}/versions`.
   */
  genaiListAgentVersions: (input: {
    /** Agent uuid */
    uuid: string;
    /** Page number. */
    page?: number;
    /** Items per page. */
    per_page?: number;
  }) => Promise<ApiListAgentVersionsOutput>;

  /**
   * To update to a specific agent version, send a PUT request to `/v2/gen-ai/agents/{uuid}/versions`.
   */
  genaiRollbackToAgentVersion: (input: {
    /** Agent unique identifier */
    uuid?: string;
    /** Unique identifier */
    version_hash?: string;
    /** Agent unique identifier */
    pathUuid: string;
  }, options?: { params: { uuid: string } }) => Promise<ApiRollbackToAgentVersionOutput>;

  /**
   * To list all Anthropic API keys, send a GET request to `/v2/gen-ai/anthropic/keys`.
   */
  genaiListAnthropicApiKeys: (input: {
    /** Page number. */
    page?: number;
    /** Items per page. */
    per_page?: number;
  }) => Promise<ApiListAnthropicApiKeysOutput>;

  /**
   * To create an Anthropic API key, send a POST request to `/v2/gen-ai/anthropic/keys`.
   */
  genaiCreateAnthropicApiKey: (input: {
    /** Anthropic API key */
    api_key?: string;
    /** Name of the key */
    name?: string;
  }) => Promise<ApiCreateAnthropicApiKeyOutput>;

  /**
   * To retrieve details of an Anthropic API key, send a GET request to `/v2/gen-ai/anthropic/keys/{api_key_uuid}`.
   */
  genaiGetAnthropicApiKey: (input: {
    /** API key ID */
    api_key_uuid: string;
  }) => Promise<ApiGetAnthropicApiKeyOutput>;

  /**
   * To update an Anthropic API key, send a PUT request to `/v2/gen-ai/anthropic/keys/{api_key_uuid}`.
   */
  genaiUpdateAnthropicApiKey: (input: {
    /** Anthropic API key */
    api_key?: string;
    /** API key ID */
    api_key_uuid?: string;
    /** Name of the key */
    name?: string;
    /** API key ID */
    pathApiKeyUuid: string;
  }, options?: { params: { api_key_uuid: string } }) => Promise<ApiUpdateAnthropicApiKeyOutput>;

  /**
   * To delete an Anthropic API key, send a DELETE request to `/v2/gen-ai/anthropic/keys/{api_key_uuid}`.
   */
  genaiDeleteAnthropicApiKey: (input: {
    /** API key ID */
    api_key_uuid: string;
  }) => Promise<ApiDeleteAnthropicApiKeyOutput>;

  /**
   * List Agents by Anthropic Key.
   */
  genaiListAgentsByAnthropicKey: (input: {
    /** Unique ID of Anthropic key */
    uuid: string;
    /** Page number. */
    page?: number;
    /** Items per page. */
    per_page?: number;
  }) => Promise<ApiListAgentsByAnthropicKeyOutput>;

  /**
   * To list custom models, send a GET request to `/v2/gen-ai/custom_models`.
   */
  genaiListCustomModels: (input: {
    /** Page number for pagination. */
    page?: number;
    /** Number of items per page. */
    per_page?: number;
    /** Filter by model status. */
    status?: "STATUS_UNSPECIFIED" | "STATUS_IMPORTING" | "STATUS_READY" | "STATUS_FAILED" | "STATUS_DELETED";
  }) => Promise<ApiListCustomModelsOutputPublic>;

  /**
   * To import a custom model, send a POST request to `/v2/gen-ai/custom_models/import`.
   */
  genaiImportCustomModel: (input: {
    /** Whether the caller accepts storage of their HuggingFace token for gated model access */
    accept_hf_token_storage?: boolean;
    /** Whether the caller accepts the terms and conditions for importing this model */
    accept_terms_and_conditions?: boolean;
    /** Description of the model */
    description?: string;
    /** Name for the imported model */
    name?: string;
    /** Preferred GPU region for deployment */
    preferred_gpu_region?: string;
    source_ref?: CustomModelSourceRef;
    source_type?: CustomModelSourceType;
    tags?: CustomModelTags;
  }) => Promise<ApiImportCustomModelOutputPublic>;

  /**
   * To retrieve details of a custom model, send a GET request to `/v2/gen-ai/custom_models/{uuid}`.
   */
  genaiGetCustomModel: (input: {
    /** UUID of the custom model to retrieve */
    uuid: string;
  }) => Promise<ApiGetCustomModelOutputPublic>;

  /**
   * To delete a custom model, send a DELETE request to `/v2/genai/custom_models/{uuid}`.
   */
  genaiDeleteCustomModel: (input: {
    /** UUID of the custom model to delete */
    uuid: string;
  }) => Promise<ApiDeleteCustomModelOutputPublic>;

  /**
   * To update custom model metadata, send a PATCH request to `/v2/gen-ai/custom_models/{uuid}/metadata`.
   */
  genaiUpdateCustomModelMetadata: (input: {
    description?: string;
    /** Optional new input modalities for the model (replaces existing list when non-empty). Spaces-imported models only. */
    input_modalities?: (string)[];
    license?: string;
    name?: string;
    /** Optional new output modalities for the model (replaces existing list when non-empty). Spaces-imported models only. */
    output_modalities?: (string)[];
    parameters?: string;
    tags?: CustomModelTags;
    /** UUID of the custom model to update */
    uuid?: string;
    /** UUID of the custom model to update */
    pathUuid: string;
  }, options?: { params: { uuid: string } }) => Promise<ApiUpdateCustomModelMetadataOutputPublic>;

  /**
   * To list evaluation datasets, send a GET request to `/v2/gen-ai/evaluation_datasets`.
   */
  genaiListEvaluationDatasets: (input: {
    /** Filter by evaluation dataset type. */
    dataset_type?: "EVALUATION_DATASET_TYPE_UNKNOWN" | "EVALUATION_DATASET_TYPE_ADK" | "EVALUATION_DATASET_TYPE_NON_ADK" | "EVALUATION_DATASET_TYPE_MODEL";
  }) => Promise<ApiListEvaluationDatasetsOutput>;

  /**
   * To create an evaluation dataset, send a POST request to `/v2/gen-ai/evaluation_datasets`.
   */
  genaiCreateEvaluationDataset: (input: {
    dataset_type?: ApiEvaluationDatasetType;
    file_upload_dataset?: ApiFileUploadDataSource;
    /** The name of the agent evaluation dataset. */
    name?: string;
  }) => Promise<ApiCreateEvaluationDatasetOutput>;

  /**
   * To create presigned URLs for evaluation dataset file upload, send a POST request to `/v2/gen-ai/evaluation_datasets/file_upload_presigned_urls`.
   */
  genaiCreateEvaluationDatasetFileUploadPresignedUrls: (input: {
    /** A list of files to generate presigned URLs for. */
    files?: (ApiPresignedUrlFile)[];
  }) => Promise<ApiCreateDataSourceFileUploadPresignedUrlsOutput>;

  /**
   * To delete an evaluation dataset, send a DELETE request to `/v2/genai/evaluation_datasets/{dataset_uuid}`. This works for both model and agent evaluation datasets.
   */
  genaiDeleteEvaluationDataset: (input: {
    /** UUID of the evaluation dataset to delete. */
    dataset_uuid: string;
  }) => Promise<ApiDeleteEvaluationDatasetOutput>;

  /**
   * To get a presigned download URL for an evaluation dataset, send a GET request to `/v2/genai/evaluation_datasets/{dataset_uuid}/download_url`.
   */
  genaiGetEvaluationDatasetDownloadUrl: (input: {
    /** UUID of the evaluation dataset. */
    dataset_uuid: string;
  }) => Promise<ApiGetEvaluationDatasetDownloadUrlOutput>;

  /**
   * To list all evaluation metrics, send a GET request to `/v2/gen-ai/evaluation_metrics`.
   */
  genaiListEvaluationMetrics: () => Promise<ApiListEvaluationMetricsOutput>;

  /**
   * To create a custom LLM-as-judge metric for model evaluation, send a POST request to `/v2/gen-ai/custom_evaluation_metrics`.
   */
  genaiCreateCustomEvaluationMetric: (input: {
    config?: ApiCustomEvaluationMetricConfig;
    description?: string;
    metric_name?: string;
  }) => Promise<ApiCreateCustomEvaluationMetricOutput>;

  /**
   * To update a custom metric (issuing a new metric UUID), send a PUT request to `/v2/gen-ai/custom_evaluation_metrics/{metric_uuid}`.
   */
  genaiUpdateCustomEvaluationMetric: (input: {
    config?: ApiCustomEvaluationMetricConfig;
    description?: string;
    metric_name?: string;
    metric_uuid?: string;
    /** UUID of the custom metric to update. */
    pathMetricUuid: string;
  }, options?: { params: { metric_uuid: string } }) => Promise<ApiUpdateCustomEvaluationMetricOutput>;

  /**
   * To soft-delete a custom model evaluation metric, send a DELETE request to `/v2/gen-ai/custom_evaluation_metrics/{metric_uuid}`.
   */
  genaiDeleteCustomEvaluationMetric: (input: {
    /** UUID of the custom metric to delete. */
    metric_uuid: string;
  }) => Promise<ApiDeleteCustomEvaluationMetricOutput>;

  /**
   * To run an evaluation test case, send a POST request to `/v2/gen-ai/evaluation_runs`.
   */
  genaiRunEvaluationTestCase: (input: {
    /** Agent deployment names to run the test case against (ADK agent workspaces). */
    agent_deployment_names?: (string)[];
    /** Agent UUIDs to run the test case against (legacy agents). */
    agent_uuids?: (string)[];
    /** The name of the run. */
    run_name?: string;
    /** Test-case UUID to run */
    test_case_uuid?: string;
  }) => Promise<ApiRunEvaluationTestCaseOutput>;

  /**
   * To retrive information about an existing evaluation run, send a GET request to `/v2/gen-ai/evaluation_runs/{evaluation_run_uuid}`.
   */
  genaiGetEvaluationRun: (input: {
    /** Evaluation run UUID. */
    evaluation_run_uuid: string;
  }) => Promise<ApiGetEvaluationRunOutput>;

  /**
   * To retrieve results of an evaluation run, send a GET request to `/v2/gen-ai/evaluation_runs/{evaluation_run_uuid}/results`.
   */
  genaiGetEvaluationRunResults: (input: {
    /** Evaluation run UUID. */
    evaluation_run_uuid: string;
    /** Page number. */
    page?: number;
    /** Items per page. */
    per_page?: number;
  }) => Promise<ApiGetEvaluationRunResultsOutput>;

  /**
   * To retrieve results of an evaluation run, send a GET request to `/v2/gen-ai/evaluation_runs/{evaluation_run_uuid}/results/{prompt_id}`.
   */
  genaiGetEvaluationRunPromptResults: (input: {
    /** Evaluation run UUID. */
    evaluation_run_uuid: string;
    /** Prompt ID to get results for. */
    prompt_id: number;
  }) => Promise<ApiGetEvaluationRunPromptResultsOutput>;

  /**
   * To list all evaluation test cases, send a GET request to `/v2/gen-ai/evaluation_test_cases`.
   */
  genaiListEvaluationTestCases: () => Promise<ApiListEvaluationTestCasesOutput>;

  /**
   * To create an evaluation test-case send a POST request to `/v2/gen-ai/evaluation_test_cases`.
   */
  genaiCreateEvaluationTestCase: (input: {
    agent_workspace_name?: string;
    /** Dataset against which the test‑case is executed. */
    dataset_uuid?: string;
    /** Description of the test case. */
    description?: string;
    /** Full metric list to use for evaluation test case. */
    metrics?: (string)[];
    /** Name of the test case. */
    name?: string;
    star_metric?: ApiStarMetric;
    /** The workspace uuid. */
    workspace_uuid?: string;
  }) => Promise<ApiCreateEvaluationTestCaseOutput>;

  /**
   * To list all evaluation runs by test case, send a GET request to `/v2/gen-ai/evaluation_test_cases/{evaluation_test_case_uuid}/evaluation_runs`.
   */
  genaiListEvaluationRunsByTestCase: (input: {
    /** Evaluation run UUID. */
    evaluation_test_case_uuid: string;
    /** Version of the test case. */
    evaluation_test_case_version?: number;
  }) => Promise<ApiListEvaluationRunsByTestCaseOutput>;

  /**
   * To retrive information about an existing evaluation test case, send a GET request to `/v2/gen-ai/evaluation_test_case/{test_case_uuid}`.
   */
  genaiGetEvaluationTestCase: (input: {
    /** The test case uuid to retrieve. */
    test_case_uuid: string;
    /** Version of the test case. */
    evaluation_test_case_version?: number;
  }) => Promise<ApiGetEvaluationTestCaseOutput>;

  /**
   * To update an evaluation test-case send a PUT request to `/v2/gen-ai/evaluation_test_cases/{test_case_uuid}`.
   */
  genaiUpdateEvaluationTestCase: (input: {
    /** Dataset against which the test‑case is executed. */
    dataset_uuid?: string;
    /** Description of the test case. */
    description?: string;
    metrics?: ApiEvaluationTestCaseMetricList;
    /** Name of the test case. */
    name?: string;
    star_metric?: ApiStarMetric;
    /** Test-case UUID to update */
    test_case_uuid?: string;
    /** Test-case UUID to update */
    pathTestCaseUuid: string;
  }, options?: { params: { test_case_uuid: string } }) => Promise<ApiUpdateEvaluationTestCaseOutput>;

  /**
   * To list all indexing jobs for a knowledge base, send a GET request to `/v2/gen-ai/indexing_jobs`.
   */
  genaiListIndexingJobs: (input: {
    /** Page number. */
    page?: number;
    /** Items per page. */
    per_page?: number;
  }) => Promise<ApiListKnowledgeBaseIndexingJobsOutput>;

  /**
   * To start an indexing job for a knowledge base, send a POST request to `/v2/gen-ai/indexing_jobs`.
   */
  genaiCreateIndexingJob: (input: {
    /** List of data source ids to index, if none are provided, all data sources will be indexed */
    data_source_uuids?: (string)[];
    /** Knowledge base id */
    knowledge_base_uuid?: string;
  }) => Promise<ApiStartKnowledgeBaseIndexingJobOutput>;

  /**
   * To list all datasources for an indexing job, send a GET request to `/v2/gen-ai/indexing_jobs/{indexing_job_uuid}/data_sources`.
   */
  genaiListIndexingJobDataSources: (input: {
    /** Uuid of the indexing job */
    indexing_job_uuid: string;
  }) => Promise<ApiListIndexingJobDataSourcesOutput>;

  /**
   * To get a signed URL for indexing job details, send a GET request to `/v2/gen-ai/indexing_jobs/{uuid}/details_signed_url`.
   */
  genaiGetIndexingJobDetailsSignedUrl: (input: {
    /** The uuid of the indexing job */
    indexing_job_uuid: string;
  }) => Promise<ApiGetIndexingJobDetailsSignedUrlOutput>;

  /**
   * To get status of an indexing Job for a knowledge base, send a GET request to `/v2/gen-ai/indexing_jobs/{uuid}`.
   */
  genaiGetIndexingJob: (input: {
    /** Indexing job id */
    uuid: string;
  }) => Promise<ApiGetKnowledgeBaseIndexingJobOutput>;

  /**
   * To cancel an indexing job for a knowledge base, send a PUT request to `/v2/gen-ai/indexing_jobs/{uuid}/cancel`.
   */
  genaiCancelIndexingJob: (input: {
    /** A unique identifier for an indexing job. */
    uuid?: string;
    /** A unique identifier for an indexing job. */
    pathUuid: string;
  }, options?: { params: { uuid: string } }) => Promise<ApiCancelKnowledgeBaseIndexingJobOutput>;

  /**
   * To list all knowledge bases, send a GET request to `/v2/gen-ai/knowledge_bases`.
   */
  genaiListKnowledgeBases: (input: {
    /** Page number. */
    page?: number;
    /** Items per page. */
    per_page?: number;
  }) => Promise<ApiListKnowledgeBasesOutput>;

  /**
   * To create a knowledge base, send a POST request to `/v2/gen-ai/knowledge_bases`.
   */
  genaiCreateKnowledgeBase: (input: {
    /** Identifier of the DigitalOcean OpenSearch database this knowledge base will use, optional. If not provided, we create a new database for the knowledge base in the same region as the knowledge base. */
    database_id?: string;
    /** Optional data sources to attach at creation. Omit or use an empty list to create the knowledge base without sources, then add sources (with chunking strategy and sizes) using [Add a Data Source to a Knowledge Base](#operation/create_knowledge_base_data_source). When provided, see [Organize Data Sources](https://docs.digitalocean.com/products/gradient-ai-platform/how-to/create-manage-agent-knowledge-bases/#add-data-sources) for best practices. */
    datasources?: (ApiKbDataSource)[];
    /** Identifier for the [embedding model](https://docs.digitalocean.com/products/genai-platform/details/models/#embedding-models). */
    embedding_model_uuid?: string;
    /** Name of the knowledge base. */
    name?: string;
    /** Identifier of the DigitalOcean project this knowledge base will belong to. */
    project_id?: string;
    /** The datacenter region to deploy the knowledge base in. */
    region?: string;
    reranking_config?: ApiRerankingConfiguration;
    size?: ApiOpenSearchPlanSize;
    /** Tags to organize your knowledge base. */
    tags?: (string)[];
    /** The VPC to deploy the knowledge base database in */
    vpc_uuid?: string;
  }) => Promise<ApiCreateKnowledgeBaseOutput>;

  /**
   * To create presigned URLs for knowledge base data source file upload, send a POST request to `/v2/gen-ai/knowledge_bases/data_sources/file_upload_presigned_urls`.
   */
  genaiCreateDataSourceFileUploadPresignedUrls: (input: {
    /** A list of files to generate presigned URLs for. */
    files?: (ApiPresignedUrlFile)[];
  }) => Promise<ApiCreateDataSourceFileUploadPresignedUrlsOutput>;

  /**
   * To list all data sources for a knowledge base, send a GET request to `/v2/gen-ai/knowledge_bases/{knowledge_base_uuid}/data_sources`.
   */
  genaiListKnowledgeBaseDataSources: (input: {
    /** Knowledge base id */
    knowledge_base_uuid: string;
    /** Page number. */
    page?: number;
    /** Items per page. */
    per_page?: number;
  }) => Promise<ApiListKnowledgeBaseDataSourcesOutput>;

  /**
   * To add a data source to a knowledge base, send a POST request to `/v2/gen-ai/knowledge_bases/{knowledge_base_uuid}/data_sources`.
   */
  genaiCreateKnowledgeBaseDataSource: (input: {
    aws_data_source?: ApiAwsDataSource;
    chunking_algorithm?: ApiChunkingAlgorithm;
    chunking_options?: ApiChunkingOptions;
    /** Knowledge base id */
    knowledge_base_uuid?: string;
    spaces_data_source?: ApiSpacesDataSource;
    web_crawler_data_source?: ApiWebCrawlerDataSource;
    /** Knowledge base id */
    pathKnowledgeBaseUuid: string;
  }, options?: { params: { knowledge_base_uuid: string } }) => Promise<ApiCreateKnowledgeBaseDataSourceOutput>;

  /**
   * To update a data source (e.g. chunking options), send a PUT request to `/v2/gen-ai/knowledge_bases/{knowledge_base_uuid}/data_sources/{data_source_uuid}`.
   */
  genaiUpdateKnowledgeBaseDataSource: (input: {
    chunking_algorithm?: ApiChunkingAlgorithm;
    chunking_options?: ApiChunkingOptions;
    /** Data Source ID (Path Parameter) */
    data_source_uuid?: string;
    /** Knowledge Base ID (Path Parameter) */
    knowledge_base_uuid?: string;
    /** Knowledge Base ID (Path Parameter) */
    pathKnowledgeBaseUuid: string;
    /** Data Source ID (Path Parameter) */
    pathDataSourceUuid: string;
  }, options?: { params: { knowledge_base_uuid: string; data_source_uuid: string } }) => Promise<ApiUpdateKnowledgeBaseDataSourceOutput>;

  /**
   * To delete a data source from a knowledge base, send a DELETE request to `/v2/gen-ai/knowledge_bases/{knowledge_base_uuid}/data_sources/{data_source_uuid}`.
   */
  genaiDeleteKnowledgeBaseDataSource: (input: {
    /** Knowledge base id */
    knowledge_base_uuid: string;
    /** Data source id */
    data_source_uuid: string;
  }) => Promise<ApiDeleteKnowledgeBaseDataSourceOutput>;

  /**
   * To list latest 15 indexing jobs for a knowledge base, send a GET request to `/v2/gen-ai/knowledge_bases/{knowledge_base_uuid}/indexing_jobs`.
   */
  genaiListIndexingJobsByKnowledgeBase: (input: {
    /** Knowledge base uuid in string */
    knowledge_base_uuid: string;
  }) => Promise<ApiListKnowledgeBaseIndexingJobsOutput>;

  /**
   * To retrive information about an existing knowledge base, send a GET request to `/v2/gen-ai/knowledge_bases/{uuid}`.
   */
  genaiGetKnowledgeBase: (input: {
    /** Knowledge base id */
    uuid: string;
  }) => Promise<ApiGetKnowledgeBaseOutput>;

  /**
   * To update a knowledge base, send a PUT request to `/v2/gen-ai/knowledge_bases/{uuid}`.
   */
  genaiUpdateKnowledgeBase: (input: {
    /** The id of the DigitalOcean database this knowledge base will use, optional. */
    database_id?: string;
    /** Knowledge base name */
    name?: string;
    /** The id of the DigitalOcean project this knowledge base will belong to */
    project_id?: string;
    reranking_config?: ApiRerankingConfiguration;
    /** Tags to organize your knowledge base. */
    tags?: (string)[];
    /** Knowledge base id */
    uuid?: string;
    /** Knowledge base id */
    pathUuid: string;
  }, options?: { params: { uuid: string } }) => Promise<ApiUpdateKnowledgeBaseOutput>;

  /**
   * To delete a knowledge base, send a DELETE request to `/v2/gen-ai/knowledge_bases/{uuid}`.
   */
  genaiDeleteKnowledgeBase: (input: {
    /** Knowledge base id */
    uuid: string;
  }) => Promise<ApiDeleteKnowledgeBaseOutput>;

  /**
   * To create presigned URLs for model evaluation dataset file upload, send a POST request to `/v2/genai/model_evaluation/datasets/file_upload_presigned_urls`.
   */
  genaiCreateModelEvalDatasetUploadPresignedUrls: (input: {
    /** A list of files to generate presigned URLs for. */
    files?: (ApiPresignedUrlFile)[];
  }) => Promise<ApiCreateDataSourceFileUploadPresignedUrlsOutput>;

  /**
   * To list all available metrics for model evaluation, send a GET request to `/v2/genai/model_evaluation_metrics`.
   */
  genaiListModelEvaluationMetrics: () => Promise<ApiListModelEvaluationMetricsOutput>;

  /**
   * To list all saved model evaluation presets, send a GET request to `/v2/genai/model_evaluation_presets`.
   */
  genaiListModelEvaluationPresets: () => Promise<ApiListModelEvaluationPresetsOutput>;

  /**
   * To retrieve a saved model evaluation preset, send a GET request to `/v2/genai/model_evaluation_presets/{eval_preset_uuid}`.
   */
  genaiGetModelEvaluationPreset: (input: {
    /** UUID of the evaluation preset. */
    eval_preset_uuid: string;
  }) => Promise<ApiGetModelEvaluationPresetOutput>;

  /**
   * To delete a saved model evaluation preset, send a DELETE request to `/v2/gen-ai/model_evaluation_presets/{eval_preset_uuid}`.
   */
  genaiDeleteModelEvaluationPreset: (input: {
    /** UUID of the evaluation preset to delete. */
    eval_preset_uuid: string;
  }) => Promise<ApiDeleteModelEvaluationPresetOutput>;

  /**
   * To list model evaluation runs, send a GET request to `/v2/genai/model_evaluation_runs`.
   */
  genaiListModelEvaluationRuns: (input: {
    /** UUID of the evaluation preset to filter by. */
    eval_preset_uuid?: string;
    /** Filter by evaluation run status. */
    status?: "MODEL_EVALUATION_RUN_STATUS_UNSPECIFIED" | "MODEL_EVALUATION_RUN_QUEUED" | "MODEL_EVALUATION_RUN_RUNNING_DATASET" | "MODEL_EVALUATION_RUN_EVALUATING_RESULTS" | "MODEL_EVALUATION_RUN_CANCELLING" | "MODEL_EVALUATION_RUN_CANCELLED" | "MODEL_EVALUATION_RUN_SUCCESSFUL" | "MODEL_EVALUATION_RUN_PARTIALLY_SUCCESSFUL" | "MODEL_EVALUATION_RUN_FAILED";
    /** Page number. */
    page?: number;
    /** Items per page. */
    per_page?: number;
    /** Filter by one or more statuses. Empty means no status filter. */
    statuses?: ("MODEL_EVALUATION_RUN_STATUS_UNSPECIFIED" | "MODEL_EVALUATION_RUN_QUEUED" | "MODEL_EVALUATION_RUN_RUNNING_DATASET" | "MODEL_EVALUATION_RUN_EVALUATING_RESULTS" | "MODEL_EVALUATION_RUN_CANCELLING" | "MODEL_EVALUATION_RUN_CANCELLED" | "MODEL_EVALUATION_RUN_SUCCESSFUL" | "MODEL_EVALUATION_RUN_PARTIALLY_SUCCESSFUL" | "MODEL_EVALUATION_RUN_FAILED")[];
    /** Filter by one or more candidate model source types (serverless, dedicated, router). Empty means no candidate-type filter. */
    candidate_types?: ("CANDIDATE_MODEL_SOURCE_SERVERLESS" | "CANDIDATE_MODEL_SOURCE_DEDICATED" | "CANDIDATE_MODEL_SOURCE_ROUTER")[];
    /** Free-text search across the eval run name, candidate model name and dataset name (case-insensitive substring match). Empty means no search. */
    search?: string;
    /** Field to sort by. Defaults to creation date when unspecified. */
    sort_by?: "MODEL_EVALUATION_RUN_SORT_FIELD_UNSPECIFIED" | "MODEL_EVALUATION_RUN_SORT_FIELD_CREATED_AT" | "MODEL_EVALUATION_RUN_SORT_FIELD_STATUS";
    /** Sort direction. Defaults to descending when unspecified. */
    sort_direction?: "SORT_DIRECTION_UNSPECIFIED" | "SORT_DIRECTION_ASC" | "SORT_DIRECTION_DESC";
  }) => Promise<ApiListModelEvaluationRunsOutput>;

  /**
   * To create a model evaluation run, send a POST request to `/v2/genai/model_evaluation_runs`.
   */
  genaiCreateModelEvaluationRun: (input: {
    candidate_inference_config?: ApiCandidateInferenceConfig;
    /** Model slug used to call the candidate model API. For dedicated inference, this is the model slug from the deployment. For serverless, this should match the model's internal name. */
    candidate_model_name?: string;
    candidate_model_source?: ApiCandidateModelSource;
    /** UUID of the candidate model to evaluate. */
    candidate_model_uuid?: string;
    /** UUID of the dataset to use for evaluation. */
    dataset_uuid?: string;
    eval_preset_uuid?: string;
    /** UUID of the judge model used to score responses. */
    judge_model_uuid?: string;
    /** UUIDs of metrics to evaluate (selected from ListModelEvaluationMetrics). */
    metric_uuids?: (string)[];
    name?: string;
    preset_name?: string;
    /** Which sections of this run's resolved configuration to persist as a reusable preset. Each selected section saves only its own fields; the remaining sections stay empty on the preset and must be supplied inline on future runs that reference it. Empty means do not save a preset (unless the deprecated `save_as_preset` boolean is true, in which case all sections are saved). Ignored when `eval_preset_uuid` is set. Use `preset_name` to label the saved preset. */
    preset_save_sections?: (ApiPresetSaveSection)[];
    /** Deprecated: use `preset_save_sections`. When `true` and `preset_save_sections` is empty, all five sections of the resolved configuration are saved as a reusable preset (legacy behavior). Ignored when `eval_preset_uuid` is set. */
    save_as_preset?: boolean;
    /** Source of the run creation (api, sdk, cli). */
    source?: string;
    star_metric?: ApiStarMetric;
  }) => Promise<ApiCreateModelEvaluationRunOutput>;

  /**
   * To retrieve a model evaluation run, send a GET request to `/v2/genai/model_evaluation_runs/{eval_run_uuid}`.
   */
  genaiGetModelEvaluationRun: (input: {
    /** UUID of the evaluation run. */
    eval_run_uuid: string;
    /** Page number for per-prompt results (defaults to 1). */
    page?: number;
    /** Number of per-prompt results per page (defaults to 50). */
    per_page?: number;
  }) => Promise<ApiGetModelEvaluationRunOutput>;

  /**
   * To update a model evaluation run's display name, send a PATCH request to `/v2/gen-ai/model_evaluation_runs/{eval_run_uuid}`.
   */
  genaiUpdateModelEvaluationRun: (input: {
    /** UUID of the model evaluation run to update. Returned by `CreateModelEvaluationRun` and listed via `ListModelEvaluationRuns`. */
    eval_run_uuid?: string;
    /** Optional new display name for the evaluation run (max 255 characters). */
    name?: string;
    /** UUID of the model evaluation run to update. Returned by `CreateModelEvaluationRun` and listed via `ListModelEvaluationRuns`. */
    pathEvalRunUuid: string;
  }, options?: { params: { eval_run_uuid: string } }) => Promise<ApiUpdateModelEvaluationRunOutput>;

  /**
   * To delete a model evaluation run, send a DELETE request to `/v2/gen-ai/model_evaluation_runs/{eval_run_uuid}`. The run must be in a terminal status (`successful`, `partially_successful`, `failed`, or `cancelled`). For runs still in progress, either wait for the run to finish or cancel it, then retry the delete once the run reaches a terminal status.
   */
  genaiDeleteModelEvaluationRun: (input: {
    /** UUID of the model evaluation run to delete. The run must be in a terminal status (`successful`, `partially_successful`, `failed`, or `cancelled`). For runs still in progress, either wait for the run to finish or cancel it, then retry the delete. */
    eval_run_uuid: string;
  }) => Promise<ApiDeleteModelEvaluationRunOutputPublic>;

  /**
   * To cancel an in-progress model evaluation run, send a PUT request to `/v2/gen-ai/model_evaluation_runs/{eval_run_uuid}/cancel`.
   */
  genaiCancelModelEvaluationRun: (input: {
    /** UUID of the model evaluation run to cancel. Returned by `CreateModelEvaluationRun` and listed via `ListModelEvaluationRuns`. The run must be in a non-terminal status (queued, running_dataset, or evaluating_results); already-terminal runs return an error. */
    eval_run_uuid?: string;
    /** UUID of the model evaluation run to cancel. Returned by `CreateModelEvaluationRun` and listed via `ListModelEvaluationRuns`. The run must be in a non-terminal status (queued, running_dataset, or evaluating_results); already-terminal runs return an error. */
    pathEvalRunUuid: string;
  }, options?: { params: { eval_run_uuid: string } }) => Promise<ApiCancelModelEvaluationRunOutput>;

  /**
   * To get a presigned download URL for model evaluation run results (gzip-compressed JSON), send a GET request to `/v2/genai/model_evaluation_runs/{eval_run_uuid}/results/download_url`.
   */
  genaiGetModelEvaluationRunResultsDownloadUrl: (input: {
    /** UUID of the evaluation run. */
    eval_run_uuid: string;
  }) => Promise<ApiGetModelEvaluationRunResultsDownloadUrlOutput>;

  /**
   * To list all models, send a GET request to `/v2/gen-ai/models`.
   */
  genaiListModels: (input: {
    /** Include only models defined for the listed usecases.   - MODEL_USECASE_UNKNOWN: The use case of the model is unknown  - MODEL_USECASE_AGENT: The model maybe used in an agent  - MODEL_USECASE_FINETUNED: The model maybe used for fine tuning  - MODEL_USECASE_KNOWLEDGEBASE: The model maybe used for knowledge bases (embedding models)  - MODEL_USECASE_GUARDRAIL: The model maybe used for guardrails  - MODEL_USECASE_REASONING: The model usecase for reasoning  - MODEL_USECASE_SERVERLESS: The model usecase for serverless inference */
    usecases?: ("MODEL_USECASE_UNKNOWN" | "MODEL_USECASE_AGENT" | "MODEL_USECASE_FINETUNED" | "MODEL_USECASE_KNOWLEDGEBASE" | "MODEL_USECASE_GUARDRAIL" | "MODEL_USECASE_REASONING" | "MODEL_USECASE_SERVERLESS")[];
    /** Only include models that are publicly available. */
    public_only?: boolean;
    /** Page number. */
    page?: number;
    /** Items per page. */
    per_page?: number;
  }) => Promise<ApiListModelsOutputPublic>;

  /**
   * To list all model API keys, send a GET request to `/v2/gen-ai/models/api_keys`.
   */
  genaiListModelApiKeys: (input: {
    /** Page number. */
    page?: number;
    /** Items per page. */
    per_page?: number;
  }) => Promise<ApiListModelApiKeysOutput>;

  /**
   * **Note: This endpoint is deprecated and has been retired. All requests return a `410 gone` response.**  Creating model API keys through this endpoint is no longer supported. To create a model access key, visit the manage page in the control panel.  Previously, you could create a model API key by sending a POST request to `/v2/gen-ai/models/api_keys`. 
   */
  genaiCreateModelApiKey: (input: {
    /** A human friendly name to identify the key */
    name?: string;
  }) => Promise<unknown>;

  /**
   * To update a model API key, send a PUT request to `/v2/gen-ai/models/api_keys/{api_key_uuid}`.
   */
  genaiUpdateModelApiKey: (input: {
    /** API key ID */
    api_key_uuid?: string;
    /** Name */
    name?: string;
    /** API key ID */
    pathApiKeyUuid: string;
  }, options?: { params: { api_key_uuid: string } }) => Promise<ApiUpdateModelApiKeyOutput>;

  /**
   * To delete an API key for a model, send a DELETE request to `/v2/gen-ai/models/api_keys/{api_key_uuid}`.
   */
  genaiDeleteModelApiKey: (input: {
    /** API key for an agent. */
    api_key_uuid: string;
  }) => Promise<ApiDeleteModelApiKeyOutput>;

  /**
   * To regenerate a model API key, send a PUT request to `/v2/gen-ai/models/api_keys/{api_key_uuid}/regenerate`.
   */
  genaiRegenerateModelApiKey: (input: {
    /** API key ID */
    api_key_uuid: string;
  }) => Promise<ApiRegenerateModelApiKeyOutput>;

  /**
   * Returns all available models.
   */
  genaiListModelCatalog: (input: {
    page?: number;
    limit?: number;
  }) => Promise<ApiListModelCatalogOutput>;

  /**
   * Returns detailed information for a specific model in the catalog including capabilities, pricing, and code examples.
   */
  genaiGetModelCatalogCard: (input: {
    id: string;
    /** Model identifier used for API calls (e.g., "llama3.1-70b-instruct"). Alternative to UUID lookup. */
    model_id?: string;
  }) => Promise<ApiGetModelCatalogCardOutput>;

  /**
   * To list model routers, send a GET request to `/v2/gen-ai/models/routers`.
   */
  genaiListModelRouters: (input: {
    /** Page number. */
    page?: number;
    /** Items per page. */
    per_page?: number;
  }) => Promise<ApiListModelRoutersOutput>;

  /**
   * To create a model router, send a POST request to `/v2/gen-ai/models/routers`.
   */
  genaiCreateModelRouter: (input: {
    /** Model router description */
    description?: string;
    /** At least one fallback model is required; order defines failover priority */
    fallback_models?: (string)[];
    /** Model router name: lowercase, at most 255 characters, only a-z, 0-9, and hyphens */
    name?: string;
    /** Router policies */
    policies?: (ApiModelRouterTaskPolicy)[];
    /** DEPRECATED: this field does not affect deployment and model routers are always deployed to all regions. Must be omitted or set to ["all"]. */
    regions?: (string)[];
  }) => Promise<ApiCreateModelRouterOutput>;

  /**
   * To list model router presets, send a GET request to `/v2/gen-ai/models/routers/presets`.
   */
  genaiListModelRouterPresets: (input: {
    /** Page number. */
    page?: number;
    /** Items per page. */
    per_page?: number;
  }) => Promise<ApiListModelRouterPresetsOutput>;

  /**
   * To list model router task presets, send a GET request to `/v2/gen-ai/models/routers/tasks/presets`.
   */
  genaiListModelRouterTaskPresets: (input: {
    /** Page number. */
    page?: number;
    /** Items per page. */
    per_page?: number;
  }) => Promise<ApiListModelRouterTaskPresetsOutput>;

  /**
   * To retrieve details of a model router, send a GET request to `/v2/gen-ai/models/routers/{uuid}`.
   */
  genaiGetModelRouter: (input: {
    /** Model router id */
    uuid: string;
  }) => Promise<ApiGetModelRouterOutput>;

  /**
   * To update a model router, send a PUT request to `/v2/gen-ai/models/routers/{uuid}`.
   */
  genaiUpdateModelRouter: (input: {
    /** Model router description */
    description?: string;
    fallback_models?: ({ [key: string]: unknown })[];
    /** Model router name: lowercase, at most 255 characters, only a-z, 0-9, and hyphens */
    name?: string;
    /** Router policies */
    policies?: (ApiModelRouterTaskPolicy)[];
    /** DEPRECATED: this field does not affect deployment and model routers are always deployed to all regions. Must be omitted or set to ["all"]. */
    regions?: (string)[];
    /** Model router id */
    uuid?: string;
    /** Model router id */
    pathUuid: string;
  }, options?: { params: { uuid: string } }) => Promise<ApiUpdateModelRouterOutput>;

  /**
   * To delete a model router, send a DELETE request to `/v2/gen-ai/models/routers/{uuid}`.
   */
  genaiDeleteModelRouter: (input: {
    /** Model router id */
    uuid: string;
  }) => Promise<ApiDeleteModelRouterOutput>;

  /**
   * To obtain the refresh token, needed for creation of data sources, send a GET request to `/v2/gen-ai/oauth2/dropbox/tokens`. Pass the code you obtrained from the oauth flow in the field 'code'
   */
  genaiCreateOauth2DropboxTokens: (input: {
    /** The oauth2 code from google */
    code?: string;
    /** Redirect url */
    redirect_url?: string;
  }) => Promise<ApiDropboxOauth2GetTokensOutput>;

  /**
   * To generate an Oauth2-URL for use with your localhost, send a GET request to `/v2/gen-ai/oauth2/url`. Pass 'http://localhost:3000 as redirect_url
   */
  genaiGetOauth2Url: (input: {
    /** Type "google" / "dropbox". */
    type?: string;
    /** The redirect url. */
    redirect_url?: string;
  }) => Promise<ApiGenerateOauth2UrlOutput>;

  /**
   * To list all OpenAI API keys, send a GET request to `/v2/gen-ai/openai/keys`.
   */
  genaiListOpenaiApiKeys: (input: {
    /** Page number. */
    page?: number;
    /** Items per page. */
    per_page?: number;
  }) => Promise<ApiListOpenAiapiKeysOutput>;

  /**
   * To create an OpenAI API key, send a POST request to `/v2/gen-ai/openai/keys`.
   */
  genaiCreateOpenaiApiKey: (input: {
    /** OpenAI API key */
    api_key?: string;
    /** Name of the key */
    name?: string;
  }) => Promise<ApiCreateOpenAiapiKeyOutput>;

  /**
   * To retrieve details of an OpenAI API key, send a GET request to `/v2/gen-ai/openai/keys/{api_key_uuid}`.
   */
  genaiGetOpenaiApiKey: (input: {
    /** API key ID */
    api_key_uuid: string;
  }) => Promise<ApiGetOpenAiapiKeyOutput>;

  /**
   * To update an OpenAI API key, send a PUT request to `/v2/gen-ai/openai/keys/{api_key_uuid}`.
   */
  genaiUpdateOpenaiApiKey: (input: {
    /** OpenAI API key */
    api_key?: string;
    /** API key ID */
    api_key_uuid?: string;
    /** Name of the key */
    name?: string;
    /** API key ID */
    pathApiKeyUuid: string;
  }, options?: { params: { api_key_uuid: string } }) => Promise<ApiUpdateOpenAiapiKeyOutput>;

  /**
   * To delete an OpenAI API key, send a DELETE request to `/v2/gen-ai/openai/keys/{api_key_uuid}`.
   */
  genaiDeleteOpenaiApiKey: (input: {
    /** API key ID */
    api_key_uuid: string;
  }) => Promise<ApiDeleteOpenAiapiKeyOutput>;

  /**
   * List Agents by OpenAI Key.
   */
  genaiListAgentsByOpenaiKey: (input: {
    /** Unique ID of OpenAI key */
    uuid: string;
    /** Page number. */
    page?: number;
    /** Items per page. */
    per_page?: number;
  }) => Promise<ApiListAgentsByOpenAiKeyOutput>;

  /**
   * To list all datacenter regions, send a GET request to `/v2/gen-ai/regions`.
   */
  genaiListDatacenterRegions: (input: {
    /** Include datacenters that serve inference. */
    serves_inference?: boolean;
    /** Include datacenters that are capable of running batch jobs. */
    serves_batch?: boolean;
  }) => Promise<ApiListRegionsOutput>;

  /**
   * To create scheduled indexing for a knowledge base, send a POST request to `/v2/gen-ai/scheduled-indexing`.
   */
  genaiCreateScheduledIndexing: (input: {
    /** Days for execution (day is represented same as in a cron expression, e.g. Monday begins with 1 ) */
    days?: (number)[];
    /** Knowledge base uuid for which the schedule is created */
    knowledge_base_uuid?: string;
    /** Time of execution (HH:MM) UTC */
    time?: string;
  }) => Promise<ApiCreateScheduledIndexingOutput>;

  /**
   * Get Scheduled Indexing for knowledge base using knoweldge base uuid, send a GET request to `/v2/gen-ai/scheduled-indexing/knowledge-base/{knowledge_base_uuid}`.
   */
  genaiGetScheduledIndexing: (input: {
    /** UUID of the scheduled indexing entry */
    knowledge_base_uuid: string;
  }) => Promise<ApiGetScheduledIndexingOutput>;

  /**
   * Delete Scheduled Indexing for knowledge base, send a DELETE request to `/v2/gen-ai/scheduled-indexing/{uuid}`.
   */
  genaiDeleteScheduledIndexing: (input: {
    /** UUID of the scheduled indexing */
    uuid: string;
  }) => Promise<ApiDeleteScheduledIndexingOutput>;

  /**
   * To list all workspaces, send a GET request to `/v2/gen-ai/workspaces`.
   */
  genaiListWorkspaces: () => Promise<ApiListWorkspacesOutput>;

  /**
   * To create a new workspace, send a POST request to `/v2/gen-ai/workspaces`. The response body contains a JSON object with the newly created workspace object.
   */
  genaiCreateWorkspace: (input: {
    /** Ids of the agents(s) to attach to the workspace */
    agent_uuids?: (string)[];
    /** Description of the workspace */
    description?: string;
    /** Name of the workspace */
    name?: string;
  }) => Promise<ApiCreateWorkspaceOutput>;

  /**
   * To retrieve details of a workspace, GET request to `/v2/gen-ai/workspaces/{workspace_uuid}`. The response body is a JSON object containing the workspace.
   */
  genaiGetWorkspace: (input: {
    /** Workspace UUID. */
    workspace_uuid: string;
  }) => Promise<ApiGetWorkspaceOutput>;

  /**
   * To update a workspace, send a PUT request to `/v2/gen-ai/workspaces/{workspace_uuid}`. The response body is a JSON object containing the workspace.
   */
  genaiUpdateWorkspace: (input: {
    /** The new description of the workspace */
    description?: string;
    /** The new name of the workspace */
    name?: string;
    /** Workspace UUID. */
    workspace_uuid?: string;
    /** Workspace UUID. */
    pathWorkspaceUuid: string;
  }, options?: { params: { workspace_uuid: string } }) => Promise<ApiUpdateWorkspaceOutput>;

  /**
   * To delete a workspace, send a DELETE request to `/v2/gen-ai/workspace/{workspace_uuid}`.
   */
  genaiDeleteWorkspace: (input: {
    /** Workspace UUID. */
    workspace_uuid: string;
  }) => Promise<ApiDeleteWorkspaceOutput>;

  /**
   * To list all agents by a Workspace, send a GET request to `/v2/gen-ai/workspaces/{workspace_uuid}/agents`.
   */
  genaiListAgentsByWorkspace: (input: {
    /** Workspace UUID. */
    workspace_uuid: string;
    /** Only list agents that are deployed. */
    only_deployed?: boolean;
    /** Page number. */
    page?: number;
    /** Items per page. */
    per_page?: number;
  }) => Promise<ApiListAgentsByWorkspaceOutput>;

  /**
   * To move all listed agents a given workspace, send a PUT request to `/v2/gen-ai/workspaces/{workspace_uuid}/agents`.
   */
  genaiUpdateAgentsWorkspace: (input: {
    /** Agent uuids */
    agent_uuids?: (string)[];
    /** Workspace uuid to move agents to */
    workspace_uuid?: string;
    /** Workspace uuid to move agents to */
    pathWorkspaceUuid: string;
  }, options?: { params: { workspace_uuid: string } }) => Promise<ApiMoveAgentsToWorkspaceOutput>;

  /**
   * To list all evaluation test cases by a workspace, send a GET request to `/v2/gen-ai/workspaces/{workspace_uuid}/evaluation_test_cases`.
   */
  genaiListEvaluationTestCasesByWorkspace: (input: {
    /** Workspace UUID. */
    workspace_uuid: string;
  }) => Promise<ApiListEvaluationTestCasesByWorkspaceOutput>;

  /**
   * Creates a model response for the given chat conversation.
   */
  inferenceCreateChatCompletion: (input: {
    /** A list of messages comprising the conversation so far. */
    messages: (ChatMessage)[];
    /** Model ID used to generate the response. */
    model: string;
    /** The maximum number of tokens that can be generated in the completion. The token count of your prompt plus max_tokens cannot exceed the model's context length.  */
    max_tokens?: number | null;
    /** The maximum number of completion tokens that may be used over the course of the run. The run will make a best effort to use only the number of completion tokens specified, across multiple turns of the run.  */
    max_completion_tokens?: number | null;
    /** Number between -2.0 and 2.0. Positive values penalize new tokens based on their existing frequency in the text so far, decreasing the model's likelihood to repeat the same line verbatim.  */
    frequency_penalty?: number | null;
    /** Number between -2.0 and 2.0. Positive values penalize new tokens based on whether they appear in the text so far, increasing the model's likelihood to talk about new topics.  */
    presence_penalty?: number | null;
    /** An integer between 0 and 20 specifying the number of most likely tokens to return at each token position, each with an associated log probability. logprobs must be set to true if this parameter is used.  */
    top_logprobs?: number | null;
    /** A list of tools the model may call. Currently, only functions are supported as a tool. */
    tools?: (ChatCompletionTool)[];
    /** Controls which (if any) tool is called by the model. none means the model will not call any tool and instead generates a message. auto means the model can pick between generating a message or calling one or more tools. required means the model must call one or more tools. Specifying a particular tool via {"type": "function", "function": {"name": "my_function"}} forces the model to call that tool. none is the default when no tools are present. auto is the default if tools are present.  */
    tool_choice?: "none" | "auto" | "required" | { type: "function"; function: { name: string } };
    /** If set to true, the model response data will be streamed to the client as it is generated using server-sent events.  */
    stream?: boolean | null;
    /** Up to 4 sequences where the API will stop generating further tokens. The returned text will not contain the stop sequence.  */
    stop?: string | (string)[];
    /** Modify the likelihood of specified tokens appearing in the completion. Accepts a JSON object that maps tokens (specified by their token ID in the tokenizer) to an associated bias value from -100 to 100. Mathematically, the bias is added to the logits generated by the model prior to sampling. The exact effect will vary per model, but values between -1 and 1 should decrease or increase likelihood of selection; values like -100 or 100 should result in a ban or exclusive selection of the relevant token.  */
    logit_bias?: { [key: string]: number | undefined } | null;
    /** Whether to return log probabilities of the output tokens or not. If true, returns the log probabilities of each output token returned in the content of message.  */
    logprobs?: boolean | null;
    /** How many chat completion choices to generate for each input message. Note that you will be charged based on the number of generated tokens across all of the choices. Keep n as 1 to minimize costs. */
    n?: number | null;
    /** Options for streaming response. Only set this when you set stream to true. */
    stream_options?: { include_usage?: boolean } | null;
    /** Constrains effort on reasoning for reasoning models. Reducing reasoning effort can result in faster responses and fewer tokens used on reasoning in a response.  */
    reasoning_effort?: "none" | "minimal" | "low" | "medium" | "high" | "xhigh" | null;
    /** If specified, the system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed.  */
    seed?: number | null;
    /** Set of 16 key-value pairs that can be attached to an object. This can be useful for storing additional information about the object in a structured format. Keys are strings with a maximum length of 64 characters. Values are strings with a maximum length of 512 characters. */
    metadata?: { [key: string]: string | undefined } | null;
    /** What sampling temperature to use, between 0 and 2. Higher values like 0.8 will make the output more random, while lower values like 0.2 will make it more focused and deterministic. We generally recommend altering this or top_p but not both.  */
    temperature?: number | null;
    /** An alternative to sampling with temperature, called nucleus sampling, where the model considers the results of the tokens with top_p probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered. We generally recommend altering this or temperature but not both.  */
    top_p?: number | null;
    /** A unique identifier representing your end-user, which can help DigitalOcean to monitor and detect abuse. */
    user?: string;
  }) => Promise<ReadableStream<Uint8Array>>;

  /**
   * Send a structured list of input messages with text and/or image content, and the model will generate the next message in the conversation. 
   */
  inferenceCreateMessages: (input: {
    /** Model ID (for example `claude-opus-4-6` or a serverless model id). */
    model: string;
    /** Maximum tokens to generate before stopping. */
    max_tokens: number;
    /** Conversation turns. Each item has `role` `user` or `assistant` and `content` as a string or an array of content blocks.  */
    messages: (MessagesApiMessageParam)[];
    /** System prompt as plain text or as an array of text blocks. */
    system?: string | (MessagesRequestTextBlockParam)[];
    /** Custom strings that stop generation when produced. */
    stop_sequences?: (string)[];
    /** When true, the response is streamed using server-sent events (SSE). */
    stream?: boolean;
    /** Sampling temperature between 0.0 and 1.0. */
    temperature?: number | null;
    /** Nucleus sampling; use either `temperature` or `top_p`, not both. */
    top_p?: number | null;
    /** Top-K sampling cutoff. */
    top_k?: number | null;
    /** Tool definitions the model may invoke. */
    tools?: (MessagesToolDefinitionParam)[];
    tool_choice?: MessagesToolChoiceParam;
    /** Optional request metadata. */
    metadata?: { user_id?: string };
    /** DigitalOcean extension for reasoning-capable models. Ignored by executors that do not support it.  */
    reasoning_effort?: "none" | "minimal" | "low" | "medium" | "high" | "xhigh" | null;
    /** DigitalOcean extension for preferred inference speed. Ignored when not supported.  */
    speed?: "standard" | "fast" | null;
    thinking?: MessagesThinkingConfigParam;
  }) => Promise<ReadableStream<Uint8Array>>;

  /**
   * Create vector embeddings for one or more text inputs. OpenAI-compatible request and response. Unknown fields in the request body are rejected. There is no streaming response for this endpoint. 
   */
  inferenceCreateEmbedding: (input: {
    /** Model id to use for embeddings. Must match a model your account can access. */
    model: string;
    /** A single string or 1–2048 strings; each string produces one row in `data`, in order. */
    input: string | (string)[];
    /** Optional end-user identifier to help with abuse monitoring. */
    user?: string;
    /** How embedding values are returned in each `data[].embedding` field. */
    encoding_format?: "float" | "base64";
  }) => Promise<EmbeddingsResponse>;

  /**
   * Creates a model response for the given chat conversation via a customer-provisioned agent endpoint.
   */
  agentInferenceCreateChatCompletion: (input: {
    /** A list of messages comprising the conversation so far. */
    messages: (ChatMessage)[];
    /** Model ID used to generate the response. */
    model: string;
    /** The maximum number of tokens that can be generated in the completion. The token count of your prompt plus max_tokens cannot exceed the model's context length.  */
    max_tokens?: number | null;
    /** The maximum number of completion tokens that may be used over the course of the run. The run will make a best effort to use only the number of completion tokens specified, across multiple turns of the run.  */
    max_completion_tokens?: number | null;
    /** Number between -2.0 and 2.0. Positive values penalize new tokens based on their existing frequency in the text so far, decreasing the model's likelihood to repeat the same line verbatim.  */
    frequency_penalty?: number | null;
    /** Number between -2.0 and 2.0. Positive values penalize new tokens based on whether they appear in the text so far, increasing the model's likelihood to talk about new topics.  */
    presence_penalty?: number | null;
    /** An integer between 0 and 20 specifying the number of most likely tokens to return at each token position, each with an associated log probability. logprobs must be set to true if this parameter is used.  */
    top_logprobs?: number | null;
    /** A list of tools the model may call. Currently, only functions are supported as a tool. */
    tools?: (ChatCompletionTool)[];
    /** Controls which (if any) tool is called by the model. none means the model will not call any tool and instead generates a message. auto means the model can pick between generating a message or calling one or more tools. required means the model must call one or more tools. Specifying a particular tool via {"type": "function", "function": {"name": "my_function"}} forces the model to call that tool. none is the default when no tools are present. auto is the default if tools are present.  */
    tool_choice?: "none" | "auto" | "required" | { type: "function"; function: { name: string } };
    /** If set to true, the model response data will be streamed to the client as it is generated using server-sent events.  */
    stream?: boolean | null;
    /** Up to 4 sequences where the API will stop generating further tokens. The returned text will not contain the stop sequence.  */
    stop?: string | (string)[];
    /** Modify the likelihood of specified tokens appearing in the completion. Accepts a JSON object that maps tokens (specified by their token ID in the tokenizer) to an associated bias value from -100 to 100. Mathematically, the bias is added to the logits generated by the model prior to sampling. The exact effect will vary per model, but values between -1 and 1 should decrease or increase likelihood of selection; values like -100 or 100 should result in a ban or exclusive selection of the relevant token.  */
    logit_bias?: { [key: string]: number | undefined } | null;
    /** Whether to return log probabilities of the output tokens or not. If true, returns the log probabilities of each output token returned in the content of message.  */
    logprobs?: boolean | null;
    /** How many chat completion choices to generate for each input message. Note that you will be charged based on the number of generated tokens across all of the choices. Keep n as 1 to minimize costs. */
    n?: number | null;
    /** Options for streaming response. Only set this when you set stream to true. */
    stream_options?: { include_usage?: boolean } | null;
    /** Constrains effort on reasoning for reasoning models. Reducing reasoning effort can result in faster responses and fewer tokens used on reasoning in a response.  */
    reasoning_effort?: "none" | "minimal" | "low" | "medium" | "high" | "xhigh" | null;
    /** If specified, the system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed.  */
    seed?: number | null;
    /** Set of 16 key-value pairs that can be attached to an object. This can be useful for storing additional information about the object in a structured format. Keys are strings with a maximum length of 64 characters. Values are strings with a maximum length of 512 characters. */
    metadata?: { [key: string]: string | undefined } | null;
    /** What sampling temperature to use, between 0 and 2. Higher values like 0.8 will make the output more random, while lower values like 0.2 will make it more focused and deterministic. We generally recommend altering this or top_p but not both.  */
    temperature?: number | null;
    /** An alternative to sampling with temperature, called nucleus sampling, where the model considers the results of the tokens with top_p probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered. We generally recommend altering this or temperature but not both.  */
    top_p?: number | null;
    /** A unique identifier representing your end-user, which can help DigitalOcean to monitor and detect abuse. */
    user?: string;
    /** Must be set to true for agent-based completion behavior. */
    agent: boolean;
  }) => Promise<ReadableStream<Uint8Array>>;

  /**
   * Creates a high-quality image from a text prompt using GPT-IMAGE-1, the latest image generation model with automatic prompt optimization and enhanced visual capabilities.
   */
  inferenceCreateImage: (input: {
    /** A text description of the desired image(s). Supports up to 32,000 characters and provides automatic prompt optimization for best results.  */
    prompt: string;
    /** The model to use for image generation.  */
    model: string;
    /** The moderation setting for the image generation. Supported values: low, auto.  */
    moderation?: string | null;
    /** The background setting for the image generation. Supported values: transparent, opaque, auto.  */
    background?: string | null;
    /** The output format for the image generation. Supported values: png, webp, jpeg.  */
    output_format?: string | null;
    /** The output compression level for the image generation (0-100).  */
    output_compression?: number | null;
    /** The number of images to generate. Must be between 1 and 10.  */
    n: number;
    /** The quality of the image that will be generated. Supported values: auto, high, medium, low.  */
    quality?: string | null;
    /** The size of the generated images. GPT-IMAGE-1 supports: auto (automatically select best size), 1536x1024 (landscape), 1024x1536 (portrait).  */
    size?: "auto" | "1536x1024" | "1024x1536";
    /** If set to true, partial image data will be streamed as the image is being generated. The response will be sent as server-sent events with partial image chunks. When stream is true, partial_images must be greater than 0.  */
    stream?: boolean | null;
    /** The number of partial image chunks to return during streaming generation. Defaults to 0. When stream=true, this must be greater than 0 to receive progressive updates of the image as it is being generated.  */
    partial_images?: number | null;
    /** A unique identifier representing your end-user, which can help DigitalOcean to monitor and detect abuse.  */
    user?: string | null;
  }) => Promise<ReadableStream<Uint8Array>>;

  /**
   * Lists the currently available models, and provides basic information about each one such as the owner and availability.
   */
  inferenceListModels: () => Promise<ListModelsResponse>;

  /**
   * Generate text responses from text prompts. This endpoint supports both streaming and non-streaming responses for supported text models. 
   */
  inferenceCreateResponse: (input: {
    /** The model ID of the model you want to use. Get the model ID using `/v1/models` or on the available models page.  */
    model: string;
    /** The prompt or input content you want the model to respond to. Can be a simple text string or an array of message objects for conversation context.  */
    input: string | ({ role?: "user" | "assistant" | "system" | "tool" | "developer"; content: string })[];
    /** The maximum number of tokens to generate in the response.  */
    max_output_tokens?: number | null;
    /** A value between 0.0 and 2.0 to control randomness and creativity. Lower values like 0.2 make the output more focused and deterministic, while higher values like 0.8 make it more random.  */
    temperature?: number | null;
    /** Set to true to stream partial responses as Server-Sent Events.  */
    stream?: boolean | null;
    /** System-level instructions for the model. This sets the behavior and context for the response generation.  */
    instructions?: string | null;
    /** An alternative to sampling with temperature, called nucleus sampling, where the model considers the results of the tokens with top_p probability mass.  */
    top_p?: number | null;
    /** Options for streaming response. Only set this when you set stream to true. */
    stream_options?: { include_usage?: boolean } | null;
    /** A list of tools the model may call.  */
    tools?: ({ type: "function"; name?: string; description?: string; parameters?: { [key: string]: unknown } })[] | null;
    /** Controls which (if any) tool is called by the model.  */
    tool_choice?: "none" | "auto" | "required" | { type: "function"; function: { name: string } };
    /** Up to 4 sequences where the API will stop generating further tokens.  */
    stop?: string | (string)[] | null;
    /** Set of key-value pairs that can be attached to the request.  */
    metadata?: { [key: string]: string | undefined } | null;
    /** A unique identifier representing your end-user.  */
    user?: string | null;
  }) => Promise<ReadableStream<Uint8Array>>;

  /**
   * Generate Image, Audio, or Text-to-Speech Using fal Models. This endpoint starts an asynchronous job and returns a request_id. The job status is QUEUED initially. Use the request_id to poll for the result. 
   */
  inferenceCreateAsyncInvoke: (input: {
    /** The ID of the model to invoke asynchronously.  */
    model_id: string;
    /** The input parameters for the model invocation. Fields vary by model type.  For **image generation** models (e.g., `fal-ai/flux/schnell`, `fal-ai/fast-sdxl`), use `prompt` along with optional image parameters like `output_format`, `num_inference_steps`, `guidance_scale`, `num_images`, and `enable_safety_checker`.  For **audio generation** models (e.g., `fal-ai/stable-audio-25/text-to-audio`), use `prompt` along with `seconds_total` to control the duration.  For **text-to-speech** models (e.g., `fal-ai/elevenlabs/tts/multilingual-v2`), use `text` with the content you want converted to speech.  */
    input: { prompt?: string; text?: string; output_format?: string | null; num_inference_steps?: number | null; guidance_scale?: number | null; num_images?: number | null; enable_safety_checker?: boolean | null; seconds_total?: number | null; [key: string]: unknown };
    /** An optional list of key-value tags to attach to the invocation request for tracking or categorization.  */
    tags?: ({ key: string; value: string })[] | null;
  }) => Promise<AsyncInvokeResponse>;

  /**
   * Creates a file record and returns a `file_id` plus a short-lived presigned `PUT` URL (typically valid for ~15 minutes). Upload the raw JSONL bytes to `upload_url` (see `PUT /{upload_path}`) before calling `POST /v1/batches`. 
   */
  inferenceCreateBatchFile: (input: {
    /** The file you plan to upload. Must end with `.jsonl` (case-insensitive) and contain one request per line in the schema expected by the target `provider`.  */
    file_name: string;
  }) => Promise<BatchFileCreateResponse>;

  /**
   * Uploads the raw JSONL bytes to the presigned `upload_url` returned by `POST /v1/batches/files`.  **The URL is dynamic — do not construct it.** Use the `upload_url` value from the previous step verbatim. Its host, path, and query parameters are part of the short-lived (~15 minute) signature and change per request; the server and path shown here are illustrative. If the URL expires before the upload completes, create a new file intent and retry.  `POST /v1/batches` performs a `HEAD` check on the uploaded object and will reject the batch if this upload has not completed.  Send the raw JSONL bytes verbatim. Presigned PUT URLs are signature-sensitive to request headers — prefer `application/octet-stream` or omit `Content-Type` entirely. A custom value (for example `application/jsonl`) can cause signature mismatches unless the URL was signed for that exact header. 
   */
  inferenceUploadBatchFile: (input: {
    body: string;
  }) => Promise<undefined>;

  /**
   * Returns a cursor-paginated list of batch jobs, ordered newest first. Use `limit` to control page size and `after` to page forward using the `last_id` from the previous response. 
   */
  inferenceListBatches: (input: {
    /** Cursor for pagination. Pass the `last_id` value from the previous response to fetch the next page. Omit for the first page.  */
    after?: string;
    /** Maximum number of batches to return per page. */
    limit?: number;
    /** Optional filter restricting results to batches in the given lifecycle state.  */
    status?: "validating" | "in_progress" | "finalizing" | "completed" | "failed" | "expired" | "cancelling" | "cancelled";
  }) => Promise<BatchListResponse>;

  /**
   * Submits a batch job against a previously uploaded JSONL input file. The upload must have completed before this call; otherwise the request is rejected.  Supply a unique `request_id` to make the submission idempotent — retries with the same value return the existing job. When `provider` is `openai`, the `url` on each JSONL line must match `endpoint`. 
   */
  inferenceCreateBatch: (input: {
    /** The `file_id` returned by `POST /v1/batches/files`. */
    file_id: string;
    /** The inference provider whose JSONL schema the input file conforms to. `openai` follows the OpenAI Batch API input schema (`custom_id`, `method`, `url`, `body`); `anthropic` follows the Anthropic Message Batches JSONL conventions.  */
    provider: "openai" | "anthropic";
    /** Inference endpoint each request is dispatched to. **Required when `provider` is `openai` and must match the `url` on every JSONL line. Must be omitted when `provider` is `anthropic`.**  */
    endpoint?: "/v1/responses" | "/v1/chat/completions";
    /** Time window in which the job must complete. Jobs that do not finish in time transition to `expired`.  */
    completion_window: "24h";
    /** Client-supplied idempotency key. Retries with the same value return the existing job instead of creating a duplicate.  */
    request_id: string;
    /** Optional string-valued metadata to attach to the job. */
    metadata?: { [key: string]: string | undefined } | null;
  }) => Promise<Batch>;

  /**
   * Returns the current state of a batch job. Poll until `status` reaches a terminal value (`completed`, `failed`, `expired`, or `cancelled`). 
   */
  inferenceGetBatch: (input: {
    /** The batch job identifier. */
    batch_id: string;
  }) => Promise<Batch>;

  /**
   * Returns short-lived presigned download URLs for the output (and optional error sidecar) of a completed batch job. If results are not yet ready, the response sets `result_available: false` or returns `412 Precondition Failed`; in both cases, keep polling batch status and retry.  Download the artifacts soon after fetching — the URLs are short-lived. Result files themselves are retained for up to 30 days after the job completes, after which they are deleted. 
   */
  inferenceGetBatchResults: (input: {
    /** The batch job identifier. */
    batch_id: string;
  }) => Promise<BatchResultsResponse>;

  /**
   * Requests cancellation of a batch job. The job transitions to `cancelling` and, once in-flight requests drain, to `cancelled`. Jobs already in a terminal state (`completed`, `failed`, `expired`, `cancelled`) cannot be cancelled and return `409 Conflict`. Cancellation is also rejected with `409 Conflict` while the job has not yet been submitted to the upstream provider — there is nothing to cancel until the provider batch id is assigned.  Partial results produced before cancellation remain available via `GET /v1/batches/{batch_id}/results`. 
   */
  inferenceCancelBatch: (input: {
    /** The batch job identifier. */
    batch_id: string;
  }) => Promise<Batch>;
};

export * from "./schemas.js";
