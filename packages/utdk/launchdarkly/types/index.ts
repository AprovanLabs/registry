import type { AgentGraph, AgentGraphEdge, AgentGraphEdgePost, AgentGraphs, AgentOptimization, AgentOptimizationAcceptanceStatement, AgentOptimizationJudge, AgentOptimizationResult, AgentOptimizationResultActivity, AgentOptimizationResultStatus, AgentOptimizationResults, AgentOptimizationRuns, AgentOptimizations, AiConfig, AiConfigTargeting, AiConfigVariation, AiConfigVariationPost, AiConfigVariationsResponse, AiConfigs, AiTool, AiTools, AnalysisConfigInput, AnnouncementJsonPatch, AnnouncementResponse, ApplicationCollectionRep, ApplicationRep, ApplicationVersionRep, ApplicationVersionsCollectionRep, ApprovalRequestResponse, ApprovalRequestSettings, AuditLogEntryListingRepCollection, AuditLogEntryRep, BigSegmentStoreIntegration, BigSegmentStoreIntegrationCollection, BigSegmentTarget, BooleanFlagDefaults, BranchCollectionRep, BranchRep, BulkEditMembersRep, BulkEditTeamsRep, CallerIdentityRep, CapabilityConfigPost, Client, ClientCollection, ClientSideAvailabilityPost, ContextAttributeNamesCollection, ContextAttributeValuesCollection, ContextInstance, ContextInstanceEvaluations, ContextInstanceSegmentMemberships, ContextInstances, ContextKindsCollectionRep, Contexts, CountBucketsResult, CreatePhaseInput, CustomProperties, CustomRole, CustomRoles, CustomWorkflowOutput, CustomWorkflowsListingOutput, DefaultClientSideAvailability, DefaultClientSideAvailabilityPost, Defaults, DependentFlagsByEnvironment, DeploymentCollectionRep, DeploymentRep, Destination, Destinations, Environment, EnvironmentPost, Environments, EventFilter, ExpandableApprovalRequestResponse, ExpandableApprovalRequestsResponse, Experiment, ExperimentCollectionRep, ExpiringTargetGetResponse, ExpiringTargetPatchResponse, ExpiringUserTargetGetResponse, ExpiringUserTargetPatchResponse, Export, ExtinctionCollectionRep, ExtinctionListPost, FeatureFlag, FeatureFlagScheduledChange, FeatureFlagScheduledChanges, FeatureFlagStatusAcrossEnvironments, FeatureFlagStatuses, FeatureFlags, FeatureWorkflowId, FlagConfigApprovalRequestResponse, FlagConfigApprovalRequestsResponse, FlagCopyConfigEnvironment, FlagDefaultsRep, FlagEventCollectionRep, FlagFollowersByProjEnvGetRep, FlagFollowersGetRep, FlagImportIntegration, FlagImportIntegrationCollection, FlagLinkCollectionRep, FlagLinkRep, FlagPrerequisitePost, FlagStatusRep, FlagsInput, FormVariableConfig, GenerateTrustPolicyPostRep, GenerateWarehouseDestinationKeyPairPostRep, GetAnnouncementsPublic200Response, GuardedReleaseConfig, HoldoutDetailRep, HoldoutRep, HoldoutsCollectionRep, Import, InsightGroup, InsightGroupCollection, InsightScores, InsightsChart, InsightsRepositoryCollection, InsightsRepositoryProject, InsightsRepositoryProjectCollection, Instruction, InstructionUserRequest, Instructions, Integration, IntegrationConfigurationCollectionRep, IntegrationConfigurationsRep, IntegrationDeliveryConfiguration, IntegrationDeliveryConfigurationCollection, IntegrationDeliveryConfigurationResponse, Integrations, IpAllowlistEntryResponse, IpAllowlistResponse, IpList, IterationInput, IterationRep, JsonPatch, JudgeConfiguration, LayerCollectionRep, LayerRep, LinkResourceSuccessResponse, Member, Members, Message, MetricCollectionRep, MetricDataSourceRefRep, MetricEventDefaultRep, MetricGroupCollectionRep, MetricGroupRep, MetricInMetricGroupInput, MetricInput, MetricRep, Metrics, MetricsByVariation, MetricsInput, MigrationSafetyIssueRep, MigrationSettingsPost, ModelConfig, MultiEnvironmentDependentFlags, NamingConvention, NewMemberFormListPost, ObjectId, PatchSegmentExpiringTargetInstruction, PatchSegmentInstruction, PermissionGrantInput, PhaseStatus, ProgressiveReleaseConfig, Project, ProjectRep, Projects, PromptSnippet, PromptSnippets, PullRequestCollectionRep, QuickStats, RandomizationSettingsRep, RandomizationUnitInput, ReferenceRep, RelayAutoConfigCollectionRep, RelayAutoConfigRep, Release, ReleaseMethod, ReleasePipeline, ReleasePipelineCollection, ReleasePoliciesResponse, ReleasePolicy, ReleasePolicyScope, ReleaseProgressionCollection, ReleaserAudienceConfigInput, RepositoryCollectionRep, RepositoryRep, ResourceCategory, RestrictedModelsResponse, RoleAttributeMap, RoleType, RootResponse, SdkListRep, SdkVersionDetailsRep, SdkVersionListRep, SegmentUserList, SeriesListRep, SeriesListRepFloat, SnippetReferences, SourceEnv, SourceFlag, StageInput, Statement, StatementPost, StatementPostList, StatisticCollectionRep, StatisticsRoot, TagsCollection, Team, TeamCustomRoles, TeamImportsRep, TeamMaintainers, Teams, Token, Tokens, ToolReferences, TreatmentsInput, TriggerWorkflowCollectionRep, TriggerWorkflowRep, UnixMillis, UnlinkResourceSuccessResponse, UpsertPayloadRep, UpsertResponseRep, UrlPost, UserAttributeNamesRep, UserFlagSetting, UserFlagSettings, UserRecord, UserSegment, UserSegments, Users, UsersRep, Variation, VariationToolPost, VersionsRep, View, ViewLinkRequest, ViewLinkedResources, Views, WarehouseDestinationSetupScriptRep, Webhook, Webhooks, WorkflowTemplateOutput, WorkflowTemplatesListingOutputRep } from "./schemas.js";

export type LaunchdarklyClient = {
  /**
   * Get all of the resource categories the API supports. In the sandbox, click 'Play' and enter any string in the 'Authorization' field to test this endpoint.
   */
  getRoot: () => Promise<RootResponse>;

  /**
   * Get a list of Relay Proxy configurations in the account.
   */
  getRelayProxyConfigs: () => Promise<RelayAutoConfigCollectionRep>;

  /**
   * Create a Relay Proxy config.
   */
  postRelayAutoConfig: (input: {
    /** A human-friendly name for the Relay Proxy configuration */
    name: string;
    /** A description of what environments and projects the Relay Proxy should include or exclude. To learn more, read [Write an inline policy](https://launchdarkly.com/docs/sdk/relay-proxy/automatic-configuration#write-an-inline-policy). */
    policy: (Statement)[];
  }) => Promise<RelayAutoConfigRep>;

  /**
   * Get a single Relay Proxy auto config by ID.
   */
  getRelayProxyConfig: (input: {
    /** The relay auto config id */
    id: string;
  }) => Promise<RelayAutoConfigRep>;

  /**
   * Update a Relay Proxy configuration. Updating a configuration uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) or [JSON merge patch](https://datatracker.ietf.org/doc/html/rfc7386) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).
   */
  patchRelayAutoConfig: (input: {
    /** A JSON patch representation of the change to make */
    patch: JsonPatch;
    /** Optional comment */
    comment?: string;
    /** The relay auto config id */
    id: string;
  }) => Promise<RelayAutoConfigRep>;

  /**
   * Delete a Relay Proxy config.
   */
  deleteRelayAutoConfig: (input: {
    /** The relay auto config id */
    id: string;
  }) => Promise<undefined>;

  /**
   * Reset a Relay Proxy configuration's secret key with an optional expiry time for the old key.
   */
  resetRelayAutoConfig: (input: {
    /** The Relay Proxy configuration ID */
    id: string;
    /** An expiration time for the old Relay Proxy configuration key, expressed as a Unix epoch time in milliseconds. By default, the Relay Proxy configuration will expire immediately. */
    expiry?: number;
  }) => Promise<RelayAutoConfigRep>;

  /**
   *  Get a list of applications.  ### Expanding the applications response  LaunchDarkly supports expanding the "Get applications" response to include additional fields.  To expand the response, append the `expand` query parameter and include the following:  * `flags` includes details on the flags that have been evaluated by the application  For example, use `?expand=flags` to include the `flags` field in the response. By default, this field is **not** included in the response. 
   */
  getApplications: (input: {
    /** Accepts filter by `key`, `name`, `kind`, and `autoAdded`. To learn more about the filter syntax, read [Filtering applications and application versions](https://launchdarkly.com/docs/api/applications-beta#filtering-applications-and-application-versions). */
    filter?: string;
    /** The number of applications to return. Defaults to 10. */
    limit?: number;
    /** Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
    /** Accepts sorting order and fields. Fields can be comma separated. Possible fields are `creationDate`, `name`. Examples: `sort=name` sort by names ascending, `sort=-name,creationDate` sort by names descending and creationDate ascending. */
    sort?: string;
    /** A comma-separated list of properties that can reveal additional information in the response. Options: `flags`. */
    expand?: string;
  }) => Promise<ApplicationCollectionRep>;

  /**
   *  Retrieve an application by the application key.  ### Expanding the application response  LaunchDarkly supports expanding the "Get application" response to include additional fields.  To expand the response, append the `expand` query parameter and include the following:  * `flags` includes details on the flags that have been evaluated by the application  For example, use `?expand=flags` to include the `flags` field in the response. By default, this field is **not** included in the response. 
   */
  getApplication: (input: {
    /** The application key */
    applicationKey: string;
    /** A comma-separated list of properties that can reveal additional information in the response. Options: `flags`. */
    expand?: string;
  }) => Promise<ApplicationRep>;

  /**
   * Update an application. You can update the `description` and `kind` fields. Requires a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes to the application. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).
   */
  patchApplication: (input: {
    body: JsonPatch;
    /** The application key */
    applicationKey: string;
  }) => Promise<ApplicationRep>;

  /**
   * Delete an application.
   */
  deleteApplication: (input: {
    /** The application key */
    applicationKey: string;
  }) => Promise<undefined>;

  /**
   * Get a list of versions for a specific application in an account.
   */
  getApplicationVersions: (input: {
    /** The application key */
    applicationKey: string;
    /** Accepts filter by `key`, `name`, `supported`, and `autoAdded`. To learn more about the filter syntax, read [Filtering applications and application versions](https://launchdarkly.com/docs/api/applications-beta#filtering-applications-and-application-versions). */
    filter?: string;
    /** The number of versions to return. Defaults to 50. */
    limit?: number;
    /** Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
    /** Accepts sorting order and fields. Fields can be comma separated. Possible fields are `creationDate`, `name`. Examples: `sort=name` sort by names ascending, `sort=-name,creationDate` sort by names descending and creationDate ascending. */
    sort?: string;
  }) => Promise<ApplicationVersionsCollectionRep>;

  /**
   * Update an application version. You can update the `supported` field. Requires a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes to the application version. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).
   */
  patchApplicationVersion: (input: {
    body: JsonPatch;
    /** The application key */
    applicationKey: string;
    /** The application version key */
    versionKey: string;
  }) => Promise<ApplicationVersionRep>;

  /**
   * Delete an application version.
   */
  deleteApplicationVersion: (input: {
    /** The application key */
    applicationKey: string;
    /** The application version key */
    versionKey: string;
  }) => Promise<undefined>;

  /**
   * Get all approval requests.  ### Filtering approvals  LaunchDarkly supports the `filter` query param for filtering, with the following fields:  - `notifyMemberIds` filters for only approvals that are assigned to a member in the specified list. For example: `filter=notifyMemberIds anyOf ["memberId1", "memberId2"]`. - `requestorId` filters for only approvals that correspond to the ID of the member who requested the approval. For example: `filter=requestorId equals 457034721476302714390214`. - `resourceId` filters for only approvals that correspond to the the specified resource identifier. For example: `filter=resourceId equals proj/my-project:env/my-environment:flag/my-flag`. - `resourceKind` filters for only approvals that correspond to the specified resource kind. For example: `filter=resourceKind equals flag`. Currently, `flag`, `segment`, and `aiConfig` resource kinds are supported. - `reviewStatus` filters for only approvals which correspond to the review status in the specified list. The possible values are `approved`, `declined`, and `pending`. For example: `filter=reviewStatus anyOf ["pending", "approved"]`. - `status` filters for only approvals which correspond to the status in the specified list. The possible values are `pending`, `scheduled`, `failed`, and `completed`. For example: `filter=status anyOf ["pending", "scheduled"]`.  You can also apply multiple filters at once. For example, setting `filter=projectKey equals my-project, reviewStatus anyOf ["pending","approved"]` matches approval requests which correspond to the `my-project` project key, and a review status of either `pending` or `approved`.  ### Expanding approval response  LaunchDarkly supports the `expand` query param to include additional fields in the response, with the following fields:  - `flag` includes the flag the approval request belongs to - `project` includes the project the approval request belongs to - `environments` includes the environments the approval request relates to  For example, `expand=project,flag` includes the `project` and `flag` fields in the response. 
   */
  getApprovalRequests: (input: {
    /** A comma-separated list of filters. Each filter is of the form `field operator value`. Supported fields are explained above. */
    filter?: string;
    /** A comma-separated list of fields to expand in the response. Supported fields are explained above. */
    expand?: string;
    /** The number of approvals to return. Defaults to 20. Maximum limit is 200. */
    limit?: number;
    /** Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
  }) => Promise<ExpandableApprovalRequestsResponse>;

  /**
   * Create an approval request.  This endpoint requires a list of `instructions`, in semantic patch format, that will be applied when the approval request is approved and applied.  ### Flags  If you are creating an approval request for a flag, you can use the following `instructions`:  - `addVariation` - `removeVariation` - `updateVariation` - `updateDefaultVariation`  For details on using these instructions, read [Update feature flag](https://launchdarkly.com/docs/api/feature-flags/patch-feature-flag).  To create an approval for a flag specific to an environment, use [Create approval request for a flag](https://launchdarkly.com/docs/api/approvals/post-approval-request-for-flag).  ### AI Configs  If you are creating an approval request for an AI Config, you can use the semantic patch instructions listed under [Update AI Config targeting](https://launchdarkly.com/docs/api/ai-configs/patch-ai-config-targeting).  ### Segments  If you are creating an approval request for a segment, you can use the semantic patch instructions listed under [Patch segment](https://launchdarkly.com/docs/api/segments/patch-segment). 
   */
  postApprovalRequest: (input: {
    /** String representation of the resource specifier */
    resourceId: string;
    /** Optional comment describing the approval request */
    comment?: string;
    /** A brief description of the changes you're requesting */
    description: string;
    /** List of instructions in semantic patch format to be applied to the feature flag. Review the [Update feature flag](https://launchdarkly.com/docs/ld-docs/api/feature-flags/patch-feature-flag) documentation for details on available instructions. */
    instructions: Instructions;
    /** An array of member IDs. These members are notified to review the approval request. */
    notifyMemberIds?: (string)[];
    /** An array of team keys. The members of these teams are notified to review the approval request. */
    notifyTeamKeys?: (string)[];
    /** Additional approval request fields for third-party integration approval systems. If you are using a third-party integration to manage approval requests, these additional fields will be described in the <code>manifest.json</code> for that integration, at https://github.com/launchdarkly/integration-framework. */
    integrationConfig?: FormVariableConfig;
  }) => Promise<ApprovalRequestResponse>;

  /**
   * Get an approval request by approval request ID.  ### Expanding approval response  LaunchDarkly supports the `expand` query param to include additional fields in the response, with the following fields:  - `environments` includes the environments the approval request relates to - `flag` includes the flag the approval request belongs to - `project` includes the project the approval request belongs to - `resource` includes details on the resource (flag or segment) the approval request relates to  For example, `expand=project,flag` includes the `project` and `flag` fields in the response. 
   */
  getApprovalRequest: (input: {
    /** The approval request ID */
    id: string;
    /** A comma-separated list of fields to expand in the response. Supported fields are explained above. */
    expand?: string;
  }) => Promise<ExpandableApprovalRequestResponse>;

  /**
   * Perform a partial update to an approval request. Updating an approval request uses the semantic patch format. This endpoint works with any approval requests.  To make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).  ### Instructions  Semantic patch requests support the following `kind` instructions for updating an approval request.  #### addReviewers  Adds the specified members and teams to the existing list of reviewers. You must include at least one of `notifyMemberIds` and `notifyTeamKeys`.  ##### Parameters  - `notifyMemberIds`: (Optional) List of member IDs. - `notifyTeamKeys`: (Optional) List of team keys.  Here's an example:  ```json {   "instructions": [{     "kind": "addReviewers",     "notifyMemberIds": [ "user-key-123abc", "user-key-456def" ],     "notifyTeamKeys": [ "team-key-789abc"]   }] } ```  #### updateDescription  Updates the description (title) of the approval request.  ##### Parameters  - `value`: (Required) The new description for the approval request. Must be non-empty and no more than 5000 characters.  Here's an example:  ```json {   "instructions": [{     "kind": "updateDescription",     "value": "Updated approval request title"   }] } ``` 
   */
  patchApprovalRequest: (input: {
    /** Optional comment describing the update */
    comment?: string;
    /** The instructions to perform when updating */
    instructions: Instructions;
    /** The approval ID */
    id: string;
  }) => Promise<FlagConfigApprovalRequestResponse>;

  /**
   * Delete an approval request.
   */
  deleteApprovalRequest: (input: {
    /** The approval request ID */
    id: string;
  }) => Promise<undefined>;

  /**
   * Apply an approval request that has been approved. This endpoint works with any approval requests.
   */
  postApprovalRequestApply: (input: {
    /** Optional comment about the approval request */
    comment?: string;
    /** The approval request ID */
    id: string;
  }) => Promise<ApprovalRequestResponse>;

  /**
   * Review an approval request by approving or denying changes.
   */
  postApprovalRequestReview: (input: {
    /** The type of review for this approval request */
    kind?: "approve" | "comment" | "decline";
    /** Optional comment about the approval request */
    comment?: string;
    /** The approval request ID */
    id: string;
  }) => Promise<ApprovalRequestResponse>;

  /**
   * Get a list of all audit log entries. The query parameters let you restrict the results that return by date ranges, resource specifiers, or a full-text search query.  LaunchDarkly uses a resource specifier syntax to name resources or collections of resources. To learn more, read [About the resource specifier syntax](https://launchdarkly.com/docs/home/account/role-resources#about-the-resource-specifier-syntax). 
   */
  getAuditLogEntries: (input: {
    /** A timestamp filter, expressed as a Unix epoch time in milliseconds.  All entries this returns occurred before the timestamp. */
    before?: number;
    /** A timestamp filter, expressed as a Unix epoch time in milliseconds. All entries this returns occurred after the timestamp. */
    after?: number;
    /** Text to search for. You can search for the full or partial name of the resource. */
    q?: string;
    /** A limit on the number of audit log entries that return. Set between 1 and 20. The default is 10. */
    limit?: number;
    /** A resource specifier that lets you filter audit log listings by resource */
    spec?: string;
  }) => Promise<AuditLogEntryListingRepCollection>;

  /**
   * Search your audit log entries. The query parameters let you restrict the results that return by date ranges, or a full-text search query. The request body lets you restrict the results that return by resource specifiers.  LaunchDarkly uses a resource specifier syntax to name resources or collections of resources. To learn more, read [About the resource specifier syntax](https://launchdarkly.com/docs/home/account/role-resources#about-the-resource-specifier-syntax). 
   */
  postAuditLogEntries: (input: {
    body?: StatementPostList;
    /** A timestamp filter, expressed as a Unix epoch time in milliseconds.  All entries returned occurred before the timestamp. */
    before?: number;
    /** A timestamp filter, expressed as a Unix epoch time in milliseconds. All entries returned occurred after the timestamp. */
    after?: number;
    /** Text to search for. You can search for the full or partial name of the resource. */
    q?: string;
    /** A limit on the number of audit log entries that return. Set between 1 and 20. The default is 10. */
    limit?: number;
  }) => Promise<AuditLogEntryListingRepCollection>;

  /**
   * Returns aggregate counts of audit log entries per time bucket. Used for dashboard overlays that show flag targeting changes.
   */
  postAuditLogEntryCounts: (input: {
    body: StatementPostList;
    /** A timestamp filter, expressed as a Unix epoch time in milliseconds. Defaults to now. */
    before?: number;
    /** A timestamp filter, expressed as a Unix epoch time in milliseconds. Required. */
    after: number;
    /** Number of time buckets to divide the range into. Default 50, max 500. */
    buckets?: number;
  }) => Promise<CountBucketsResult>;

  /**
   * Fetch a detailed audit log entry representation. The detailed representation includes several fields that are not present in the summary representation, including:  - `previousVersion`: a JSON representation of the previous version of the entity. - `currentVersion`: a JSON representation of the current version of the entity. - `delta`: the JSON patch body that was used in the request to update the entity. This is only included if the update was made through a [JSON patch](https://launchdarkly.com/docs/api#updates-using-json-patch). It is null when the update was made using [semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch). Because most [flag updates](https://launchdarkly.com/docs/api/feature-flags/patch-feature-flag) are made using semantic patch, this field is rarely returned. 
   */
  getAuditLogEntry: (input: {
    /** The ID of the audit log entry */
    id: string;
  }) => Promise<AuditLogEntryRep>;

  /**
   * Get basic information about the identity used (session cookie, API token, SDK keys, etc.) to call the API
   */
  getCallerIdentity: () => Promise<CallerIdentityRep>;

  /**
   * Get a list of all extinctions. LaunchDarkly creates an extinction event after you remove all code references to a flag. To learn more, read [About extinction events](https://launchdarkly.com/docs/home/observability/code-references#about-extinction-events).
   */
  getExtinctions: (input: {
    /** Filter results to a specific repository */
    repoName?: string;
    /** Filter results to a specific branch. By default, only the default branch will be queried for extinctions. */
    branchName?: string;
    /** Filter results to a specific project */
    projKey?: string;
    /** Filter results to a specific flag key */
    flagKey?: string;
    /** Filter results to a specific timeframe based on commit time, expressed as a Unix epoch time in milliseconds. Must be used with `to`. */
    from?: number;
    /** Filter results to a specific timeframe based on commit time, expressed as a Unix epoch time in milliseconds. Must be used with `from`. */
    to?: number;
  }) => Promise<ExtinctionCollectionRep>;

  /**
   * Get a list of connected repositories. Optionally, you can include branch metadata with the `withBranches` query parameter. Embed references for the default branch with `ReferencesForDefaultBranch`. You can also filter the list of code references by project key and flag key.
   */
  getRepositories: (input: {
    /** If set to any value, the endpoint returns repositories with associated branch data */
    withBranches?: string;
    /** If set to any value, the endpoint returns repositories with associated branch data, as well as code references for the default git branch */
    withReferencesForDefaultBranch?: string;
    /** A LaunchDarkly project key. If provided, this filters code reference results to the specified project. */
    projKey?: string;
    /** If set to any value, the endpoint returns repositories with associated branch data, as well as code references for the default git branch */
    flagKey?: string;
  }) => Promise<RepositoryCollectionRep>;

  /**
   * Create a repository with the specified name.
   */
  postRepository: (input: {
    /** The repository name */
    name: string;
    /** A URL to access the repository */
    sourceLink?: string;
    /** A template for constructing a valid URL to view the commit */
    commitUrlTemplate?: string;
    /** A template for constructing a valid URL to view the hunk */
    hunkUrlTemplate?: string;
    /** The type of repository. If not specified, the default value is <code>custom</code>. */
    type?: "bitbucket" | "custom" | "github" | "gitlab";
    /** The repository's default branch. If not specified, the default value is <code>main</code>. */
    defaultBranch?: string;
  }) => Promise<RepositoryRep>;

  /**
   * Get a single repository by name.
   */
  getRepository: (input: {
    /** The repository name */
    repo: string;
  }) => Promise<RepositoryRep>;

  /**
   * Update a repository's settings. Updating repository settings uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) or [JSON merge patch](https://datatracker.ietf.org/doc/html/rfc7386) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).
   */
  patchRepository: (input: {
    body: JsonPatch;
    /** The repository name */
    repo: string;
  }) => Promise<RepositoryRep>;

  /**
   * Delete a repository with the specified name.
   */
  deleteRepository: (input: {
    /** The repository name */
    repo: string;
  }) => Promise<undefined>;

  /**
   * Asynchronously delete a number of branches.
   */
  deleteBranches: (input: {
    body: (string)[];
    /** The repository name to delete branches for. */
    repo: string;
  }) => Promise<undefined>;

  /**
   * Get a list of branches.
   */
  getBranches: (input: {
    /** The repository name */
    repo: string;
  }) => Promise<BranchCollectionRep>;

  /**
   * Get a specific branch in a repository.
   */
  getBranch: (input: {
    /** The repository name */
    repo: string;
    /** The url-encoded branch name */
    branch: string;
    /** Filter results to a specific project */
    projKey?: string;
    /** Filter results to a specific flag key */
    flagKey?: string;
  }) => Promise<BranchRep>;

  /**
   * Create a new branch if it doesn't exist, or update the branch if it already exists.
   */
  putBranch: (input: {
    /** The branch name */
    name: string;
    /** An ID representing the branch HEAD. For example, a commit SHA. */
    head: string;
    /** An optional ID used to prevent older data from overwriting newer data. If no sequence ID is included, the newly submitted data will always be saved. */
    updateSequenceId?: number;
    /** A timestamp indicating when the branch was last synced */
    syncTime: UnixMillis;
    /** An array of flag references found on the branch */
    references?: (ReferenceRep)[];
    /** A timestamp of the current commit */
    commitTime?: UnixMillis;
    /** The repository name */
    repo: string;
    /** The URL-encoded branch name */
    branch: string;
  }) => Promise<undefined>;

  /**
   * Create a new extinction.
   */
  postExtinction: (input: {
    body: ExtinctionListPost;
    /** The repository name */
    repo: string;
    /** The URL-encoded branch name */
    branch: string;
  }) => Promise<undefined>;

  /**
   * Get links for all projects that have code references.
   */
  getRootStatistic: () => Promise<StatisticsRoot>;

  /**
   * Get statistics about all the code references across repositories for all flags in your project that have code references in the default branch, for example, `main`. Optionally, you can include the `flagKey` query parameter to limit your request to statistics about code references for a single flag. This endpoint returns the number of references to your flag keys in your repositories, as well as a link to each repository.
   */
  getStatistics: (input: {
    /** The project key */
    projectKey: string;
    /** Filter results to a specific flag key */
    flagKey?: string;
  }) => Promise<StatisticCollectionRep>;

  /**
   * Get a list of Data Export destinations configured across all projects and environments.
   */
  getDestinations: () => Promise<Destinations>;

  /**
   * Generate key pair to allow Data Export to authenticate into a Snowflake warehouse destination
   */
  postGenerateWarehouseDestinationKeyPair: () => Promise<GenerateWarehouseDestinationKeyPairPostRep>;

  /**
   * Trust policy to allow Data Export to assume the role and perform operations on AWS resources
   */
  postGenerateTrustPolicy: (input: {
    /** The project key */
    projKey: string;
    /** The environment key */
    envKey: string;
  }) => Promise<GenerateTrustPolicyPostRep>;

  /**
   * Generate key pair to allow Data Export to authenticate into a Snowflake warehouse destination
   */
  postGenerateProjectEnvWarehouseDestinationKeyPair: (input: {
    /** The project key */
    projKey: string;
    /** The environment key */
    envKey: string;
  }) => Promise<GenerateWarehouseDestinationKeyPairPostRep>;

  /**
   * Complete the setup of a warehouse destination by providing the Snowflake host address and the public keys from the /setup response. The custom names are read from the stored configuration.
   */
  postCompleteWarehouseDestinationSetup: (input: {
    publicKey?: string;
    /** The project key */
    projKey: string;
    /** The environment key */
    envKey: string;
    /** The destination kind (snowflake-v2) */
    kind: string;
  }) => Promise<Destination>;

  /**
   * Generate the SQL setup script required to prepare a warehouse for LaunchDarkly Data Export. For Snowflake, this also generates a key pair. Custom Snowflake object names may be provided. If omitted, defaults are used.
   */
  postGenerateWarehouseDestinationSetupScript: (input: {
    name?: string;
    snowflakeHostAddress?: string;
    databaseName?: string;
    warehouseName?: string;
    roleName?: string;
    schemaName?: string;
    userName?: string;
    includeNetworkPolicy?: boolean;
    clusterIdentifier?: string;
    clusterRegion?: string;
    clusterAwsAccountId?: string;
    /** The project key */
    projKey: string;
    /** The environment key */
    envKey: string;
    /** The destination kind (snowflake-v2, redshift) */
    kind: string;
  }) => Promise<WarehouseDestinationSetupScriptRep>;

  /**
   *  Create a new Data Export destination.  In the `config` request body parameter, the fields required depend on the type of Data Export destination.  <details> <summary>Click to expand <code>config</code> parameter details</summary>  #### Azure Event Hubs  To create a Data Export destination with a `kind` of `azure-event-hubs`, the `config` object requires the following fields:  * `namespace`: The Event Hub Namespace name * `name`: The Event Hub name * `policyName`: The shared access signature policy name. You can find your policy name in the settings of your Azure Event Hubs Namespace. * `policyKey`: The shared access signature key. You can find your policy key in the settings of your Azure Event Hubs Namespace.  #### Google Cloud Pub/Sub  To create a Data Export destination with a `kind` of `google-pubsub`, the `config` object requires the following fields:  * `project`: The Google PubSub project ID for the project to publish to * `topic`: The Google PubSub topic ID for the topic to publish to  #### Amazon Kinesis  To create a Data Export destination with a `kind` of `kinesis`, the `config` object requires the following fields:  * `region`: The Kinesis stream's AWS region key * `roleArn`: The Amazon Resource Name (ARN) of the AWS role that will be writing to Kinesis * `streamName`: The name of the Kinesis stream that LaunchDarkly is sending events to. This is not the ARN of the stream.  #### mParticle  To create a Data Export destination with a `kind` of `mparticle`, the `config` object requires the following fields:  * `apiKey`: The mParticle API key * `secret`: The mParticle API secret * `userIdentity`: The type of identifier you use to identify your end users in mParticle * `anonymousUserIdentity`: The type of identifier you use to identify your anonymous end users in mParticle  #### Segment  To create a Data Export destination with a `kind` of `segment`, the `config` object requires the following fields:  * `writeKey`: The Segment write key. This is used to authenticate LaunchDarkly's calls to Segment.  #### Snowflake  To create a Data Export destination with a `kind` of `snowflake-v2`, the `config` object requires the following fields:  * `publicKey`: The `publicKey` is returned as part of the [Generate Snowflake destination key pair](https://launchdarkly.com/docs/api/data-export-destinations/post-generate-warehouse-destination-key-pair) response. It is the `public_key` field. * `snowflakeHostAddress`: Your Snowflake account URL.  </details> 
   */
  postDestination: (input: {
    /** A human-readable name for your Data Export destination */
    name?: string;
    /** The type of Data Export destination */
    kind?: "google-pubsub" | "kinesis" | "mparticle" | "segment" | "azure-event-hubs" | "snowflake-v2" | "databricks" | "bigquery" | "redshift";
    /** An object with the configuration parameters required for the destination type */
    config?: unknown;
    /** Whether the export is on. Displayed as the integration status in the LaunchDarkly UI. */
    on?: boolean;
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
  }) => Promise<Destination>;

  /**
   * Get a single Data Export destination by ID.
   */
  getDestination: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The Data Export destination ID */
    id: string;
  }) => Promise<Destination>;

  /**
   * Update a Data Export destination. Updating a destination uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) or [JSON merge patch](https://datatracker.ietf.org/doc/html/rfc7386) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).
   */
  patchDestination: (input: {
    body: JsonPatch;
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The Data Export destination ID */
    id: string;
  }) => Promise<Destination>;

  /**
   * Delete a Data Export destination by ID.
   */
  deleteDestination: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The Data Export destination ID */
    id: string;
  }) => Promise<undefined>;

  /**
   * Get a list of all flag links.
   */
  getFlagLinks: (input: {
    /** The project key */
    projectKey: string;
    /** The feature flag key */
    featureFlagKey: string;
  }) => Promise<FlagLinkCollectionRep>;

  /**
   * Create a new flag link. Flag links let you reference external resources and associate them with your flags.
   */
  createFlagLink: (input: {
    /** The flag link key */
    key?: string;
    /** The integration key for an integration whose <code>manifest.json</code> includes the <code>flagLink</code> capability, if this is a flag link for an existing integration. Do not include for URL flag links. */
    integrationKey?: string;
    /** The time, in Unix milliseconds, to mark this flag link as associated with the external URL. If omitted, defaults to the creation time of this flag link. */
    timestamp?: UnixMillis;
    /** The URL for the external resource you are linking the flag to */
    deepLink?: string;
    /** The title of the flag link */
    title?: string;
    /** The description of the flag link */
    description?: string;
    /** The metadata required by this integration in order to create a flag link, if this is a flag link for an existing integration. Defined in the integration's <code>manifest.json</code> file under <code>flagLink</code>. */
    metadata?: { [key: string]: string | undefined };
    /** The project key */
    projectKey: string;
    /** The feature flag key */
    featureFlagKey: string;
  }) => Promise<FlagLinkRep>;

  /**
   * Update a flag link. Updating a flag link uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).
   */
  updateFlagLink: (input: {
    body: JsonPatch;
    /** The project key */
    projectKey: string;
    /** The feature flag key */
    featureFlagKey: string;
    /** The flag link ID */
    id: string;
  }) => Promise<FlagLinkRep>;

  /**
   * Delete a flag link by ID or key.
   */
  deleteFlagLink: (input: {
    /** The project key */
    projectKey: string;
    /** The feature flag key */
    featureFlagKey: string;
    /** The flag link ID or Key */
    id: string;
  }) => Promise<undefined>;

  /**
   * Get the status for a particular feature flag across environments.
   */
  getFeatureFlagStatusAcrossEnvironments: (input: {
    /** The project key */
    projectKey: string;
    /** The feature flag key */
    featureFlagKey: string;
    /** Optional environment filter */
    env?: string;
  }) => Promise<FeatureFlagStatusAcrossEnvironments>;

  /**
   * Get a list of statuses for all feature flags. The status includes the last time the feature flag was requested, as well as a state, which is one of the following:  - `new`: You created the flag fewer than seven days ago and it has never been requested. - `active`: LaunchDarkly is receiving requests for this flag, but there are either multiple variations configured, or it is toggled off, or there have been changes to configuration in the past seven days. - `inactive`: You created the feature flag more than seven days ago, and hasn't been requested within the past seven days. - `launched`: LaunchDarkly is receiving requests for this flag, it is toggled on, there is only one variation configured, and there have been no changes to configuration in the past seven days.  To learn more, read [Flag statuses](https://launchdarkly.com/docs/home/observability/flag-status). 
   */
  getFeatureFlagStatuses: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
  }) => Promise<FeatureFlagStatuses>;

  /**
   * Get the status for a particular feature flag.
   */
  getFeatureFlagStatus: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The feature flag key */
    featureFlagKey: string;
  }) => Promise<FlagStatusRep>;

  /**
   * Get a list of all feature flags in the given project. You can include information specific to different environments by adding `env` query parameter. For example, setting `env=production` adds configuration details about your production environment to the response. You can also filter feature flags by tag with the `tag` query parameter.  > #### Recommended use > > This endpoint can return a large amount of information. We recommend using some or all of these query parameters to decrease response time and overall payload size: `limit`, `env`, `query`, and `filter=creationDate`.  ### Filtering flags  You can filter on certain fields using the `filter` query parameter. For example, setting `filter=query:dark-mode,tags:beta+test` matches flags with the string `dark-mode` in their key or name, ignoring case, which also have the tags `beta` and `test`.  The `filter` query parameter supports the following arguments:  | Filter argument       | Description | Example              | |-----------------------|-------------|----------------------| | `applicationEvaluated`  | A string. It filters the list to flags that are evaluated in the application with the given key. | `filter=applicationEvaluated:com.launchdarkly.cafe` | | `archived`              | (deprecated) A boolean value. It filters the list to archived flags. | Use `filter=state:archived` instead | | `contextKindsEvaluated` | A `+`-separated list of context kind keys. It filters the list to flags which have been evaluated in the past 30 days for all of the context kinds in the list. | `filter=contextKindsEvaluated:user+application` | | `codeReferences.max`    | An integer value. Use `0` to return flags that do not have code references. | `filter=codeReferences.max:0` | | `codeReferences.min`    | An integer value. Use `1` to return flags that do have code references. | `filter=codeReferences.min:1` | | `creationDate`          | An object with an optional `before` field whose value is Unix time in milliseconds. It filters the list to flags created before the date. | `filter=creationDate:{"before":1690527600000}` | | `evaluated`             | An object that contains a key of `after` and a value in Unix time in milliseconds. It filters the list to all flags that have been evaluated since the time you specify, in the environment provided. This filter requires the `filterEnv` filter. | `filter=evaluated:{"after":1690527600000},filterEnv:production` | | `filterEnv`             | A valid environment key. You must use this field for filters that are environment-specific. If there are multiple environment-specific filters, you only need to include this field once. | `filter=evaluated:{"after": 1590768455282},filterEnv:production` | | `guardedRollout` | A string, one of `any`, `monitoring`, `regressed`, `rolledBack`, `completed`, `archived`. It filters the list to flags that are part of guarded rollouts. | `filter=guardedRollout:monitoring` | | `hasExperiment`         | A boolean value. It filters the list to flags that are used in an experiment. | `filter=hasExperiment:true` | | `maintainerId`          | A valid member ID. It filters the list to flags that are maintained by this member. | `filter=maintainerId:12ab3c45de678910abc12345` | | `maintainerTeamKey`     | A string. It filters the list to flags that are maintained by the team with this key. | `filter=maintainerTeamKey:example-team-key` | | `query`                 | A string. It filters the list to flags that include the specified string in their key or name. It is not case sensitive. | `filter=query:example` | | `releasePipeline`       | A release pipeline key. It filters the list to flags that are either currently active in the release pipeline or have completed the release pipeline. | `filter=releasePipeline:default-release-pipeline` | | `state`                 | A string, either `live`, `deprecated`, or `archived`. It filters the list to flags in this state. | `filter=state:archived` | | `sdkAvailability`       | A string, one of `client`, `mobile`, `anyClient`, `server`. Using `client` filters the list to flags whose client-side SDK availability is set to use the client-side ID. Using `mobile` filters to flags set to use the mobile key. Using `anyClient` filters to flags set to use either the client-side ID or the mobile key. Using `server` filters to flags set to use neither, that is, to flags only available in server-side SDKs.  | `filter=sdkAvailability:client` | | `tags`                  | A `+`-separated list of tags. It filters the list to flags that have all of the tags in the list. | `filter=tags:beta+test` | | `type`                  | A string, either `temporary` or `permanent`. It filters the list to flags with the specified type. | `filter=type:permanent` |  The documented values for the `filter` query are prior to URL encoding. For example, the `+` in `filter=tags:beta+test` must be encoded to `%2B`.  By default, this endpoint returns all flags. You can page through the list with the `limit` parameter and by following the `first`, `prev`, `next`, and `last` links in the returned `_links` field. These links will not be present if the pages they refer to don't exist. For example, the `first` and `prev` links will be missing from the response on the first page.  ### Sorting flags  You can sort flags based on the following fields:  - `creationDate` sorts by the creation date of the flag. - `key` sorts by the key of the flag. - `maintainerId` sorts by the flag maintainer. - `name` sorts by flag name. - `tags` sorts by tags. - `targetingModifiedDate` sorts by the date that the flag's targeting rules were last modified in a given environment. It must be used with `env` parameter and it can not be combined with any other sort. If multiple `env` values are provided, it will perform sort using the first one. For example, `sort=-targetingModifiedDate&env=production&env=staging` returns results sorted by `targetingModifiedDate` for the `production` environment. - `type` sorts by flag type  All fields are sorted in ascending order by default. To sort in descending order, prefix the field with a dash ( - ). For example, `sort=-name` sorts the response by flag name in descending order.  ### Expanding response  LaunchDarkly supports the `expand` query param to include additional fields in the response, with the following fields:  - `codeReferences` includes code references for the feature flag - `evaluation` includes evaluation information within returned environments, including which context kinds the flag has been evaluated for in the past 30 days - `migrationSettings` includes migration settings information within the flag and within returned environments. These settings are only included for migration flags, that is, where `purpose` is `migration`.  For example, `expand=evaluation` includes the `evaluation` field in the response.  ### Migration flags For migration flags, the cohort information is included in the `rules` property of a flag's response, and default cohort information is included in the `fallthrough` property of a flag's response. To learn more, read [Migration Flags](https://launchdarkly.com/docs/home/flags/migration). 
   */
  getFeatureFlags: (input: {
    /** The project key */
    projectKey: string;
    /** Filter configurations by environment */
    env?: string;
    /** Filter feature flags by tag */
    tag?: string;
    /** The number of feature flags to return. Defaults to 20. */
    limit?: number;
    /** Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
    /** Deprecated, use `filter=archived:true` instead. A boolean to filter the list to archived flags. When this is absent, only unarchived flags will be returned */
    archived?: boolean;
    /** By default, flags do _not_ include their lists of prerequisites, targets, or rules for each environment. Set `summary=0` and include the `env` query parameter to include these fields for each flag returned. */
    summary?: boolean;
    /** A comma-separated list of filters. Each filter is of the form field:value. Read the endpoint description for a full list of available filter fields. */
    filter?: string;
    /** A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order. Read the endpoint description for a full list of available sort fields. */
    sort?: string;
    /** Deprecated, unavailable in API version `20240415`. A boolean to filter results by only flags that have differences between environments. */
    compare?: boolean;
    /** A comma-separated list of fields to expand in the response. Supported fields are explained above. */
    expand?: string;
  }) => Promise<FeatureFlags>;

  /**
   * Create a feature flag with the given name, key, and variations.  <details> <summary>Click to expand instructions for <strong>creating a migration flag</strong></summary>  ### Creating a migration flag  When you create a migration flag, the variations are pre-determined based on the number of stages in the migration.  To create a migration flag, omit the `variations` and `defaults` information. Instead, provide a `purpose` of `migration`, and `migrationSettings`. If you create a migration flag with six stages, `contextKind` is required. Otherwise, it should be omitted.  Here's an example:  ```json {   "key": "flag-key-123",   "purpose": "migration",   "migrationSettings": {     "stageCount": 6,     "contextKind": "account"   } } ```  To learn more, read [Migration Flags](https://launchdarkly.com/docs/home/flags/migration).  </details> 
   */
  postFeatureFlag: (input: {
    /** A human-friendly name for the feature flag */
    name: string;
    /** A unique key used to reference the flag in your code */
    key: string;
    /** Description of the feature flag. Defaults to an empty string. */
    description?: string;
    /** Deprecated, use <code>clientSideAvailability</code>. Whether this flag should be made available to the client-side JavaScript SDK. Defaults to <code>false</code>. */
    includeInSnippet?: boolean;
    /** Which type of client-side SDKs the feature flag is available to */
    clientSideAvailability?: ClientSideAvailabilityPost;
    /** An array of possible variations for the flag. The variation values must be unique. If omitted, two boolean variations of <code>true</code> and <code>false</code> will be used. */
    variations?: (Variation)[];
    /** Whether the flag is a temporary flag. Defaults to <code>true</code>. */
    temporary?: boolean;
    /** Tags for the feature flag. Defaults to an empty array. */
    tags?: (string)[];
    /** Metadata attached to the feature flag, in the form of the property key associated with a name and array of values for the metadata to associate with this flag. Typically used to store data related to an integration. */
    customProperties?: CustomProperties;
    /** The indices, from the array of variations, for the variations to serve by default when targeting is on and when targeting is off. These variations will be used for this flag in new environments. If omitted, the first and last variation will be used. */
    defaults?: Defaults;
    /** Purpose of the flag */
    purpose?: "migration" | "holdout";
    /** Settings relevant to flags where <code>purpose</code> is <code>migration</code> */
    migrationSettings?: MigrationSettingsPost;
    /** The ID of the member who maintains this feature flag */
    maintainerId?: string;
    /** The key of the team that maintains this feature flag */
    maintainerTeamKey?: string;
    /** Initial set of prerequisite flags for all environments */
    initialPrerequisites?: (FlagPrerequisitePost)[];
    /** Whether to automatically turn the flag on across all environments at creation. Defaults to <code>false</code>. */
    isFlagOn?: boolean;
    /** The project key */
    projectKey: string;
    /** The key of the feature flag to be cloned. The key identifies the flag in your code. For example, setting `clone=flagKey` copies the full targeting configuration for all environments, including `on/off` state, from the original flag to the new flag. */
    clone?: string;
  }) => Promise<FeatureFlag>;

  /**
   * > ### Flag prerequisites is an Enterprise feature > > Flag prerequisites is available to customers on an Enterprise plan. To learn more, [read about our pricing](https://launchdarkly.com/pricing/). To upgrade your plan, [contact Sales](https://launchdarkly.com/contact-sales/).  List dependent flags across all environments for the flag specified in the path parameters. A dependent flag is a flag that uses another flag as a prerequisite. To learn more, read [Flag prerequisites](https://launchdarkly.com/docs/home/flags/prereqs). 
   */
  getDependentFlagsByEnv: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The feature flag key */
    featureFlagKey: string;
  }) => Promise<DependentFlagsByEnvironment>;

  /**
   * Get a single feature flag by key. By default, this returns the configurations for all environments. You can filter environments with the `env` query parameter. For example, setting `env=production` restricts the returned configurations to just the `production` environment.  > #### Recommended use > > This endpoint can return a large amount of information. Specifying one or multiple environments with the `env` parameter can decrease response time and overall payload size. We recommend using this parameter to return only the environments relevant to your query.  ### Expanding response  LaunchDarkly supports the `expand` query param to include additional fields in the response, with the following fields:  - `evaluation` includes evaluation information within returned environments, including which context kinds the flag has been evaluated for in the past 30 days  - `migrationSettings` includes migration settings information within the flag and within returned environments. These settings are only included for migration flags, that is, where `purpose` is `migration`.  For example, `expand=evaluation` includes the `evaluation` field in the response. 
   */
  getFeatureFlag: (input: {
    /** The project key */
    projectKey: string;
    /** The feature flag key */
    featureFlagKey: string;
    /** Filter configurations by environment */
    env?: string;
    /** A comma-separated list of fields to expand in the response. Supported fields are explained above. */
    expand?: string;
  }) => Promise<FeatureFlag>;

  /**
   * Perform a partial update to a feature flag. The request body must be a valid semantic patch, JSON patch, or JSON merge patch. To learn more the different formats, read [Updates](https://launchdarkly.com/docs/api#updates).  ### Using semantic patches on a feature flag  To make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).  The body of a semantic patch request for updating feature flags takes the following properties:  * `comment` (string): (Optional) A description of the update. * `environmentKey` (string): (Required for some instructions only) The key of the LaunchDarkly environment. * `instructions` (array): (Required) A list of actions the update should perform. Each action in the list must be an object with a `kind` property that indicates the instruction. If the action requires parameters, you must include those parameters as additional fields in the object. The body of a single semantic patch can contain many different instructions.  ### Instructions  Semantic patch requests support the following `kind` instructions for updating feature flags.  <details> <summary>Click to expand instructions for <strong>turning flags on and off</strong></summary>  These instructions require the `environmentKey` parameter.  #### turnFlagOff  Sets the flag's targeting state to **Off**.  Here's an example:  ```json {   "environmentKey": "environment-key-123abc",   "instructions": [ { "kind": "turnFlagOff" } ] } ```  #### turnFlagOn  Sets the flag's targeting state to **On**.  Here's an example:  ```json {   "environmentKey": "environment-key-123abc",   "instructions": [ { "kind": "turnFlagOn" } ] } ```  </details><br />  <details> <summary>Click to expand instructions for <strong>working with targeting and variations</strong></summary>  These instructions require the `environmentKey` parameter.  Several of the instructions for working with targeting and variations require flag rule IDs, variation IDs, or clause IDs as parameters. Each of these are returned as part of the [Get feature flag](https://launchdarkly.com/docs/api/feature-flags/get-feature-flag) response. The flag rule ID is the `_id` field of each element in the `rules` array within each environment listed in the `environments` object. The variation ID is the `_id` field in each element of the `variations` array. The clause ID is the `_id` field of each element of the `clauses` array within the `rules` array within each environment listed in the `environments` object.  #### addClauses  Adds the given clauses to the rule indicated by `ruleId`.  ##### Parameters  - `ruleId`: ID of a rule in the flag. - `clauses`: Array of clause objects, with `contextKind` (string), `attribute` (string), `op` (string), `negate` (boolean), and `values` (array of strings, numbers, or dates) properties. The `contextKind`, `attribute`, and `values` are case sensitive. The `op` must be lower-case.  Here's an example:  ```json { 	"environmentKey": "environment-key-123abc", 	"instructions": [{ 		"kind": "addClauses", 		"ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29", 		"clauses": [{ 			"contextKind": "user", 			"attribute": "country", 			"op": "in", 			"negate": false, 			"values": ["USA", "Canada"] 		}] 	}] } ```  #### addPrerequisite  Adds the flag indicated by `key` with variation `variationId` as a prerequisite to the flag in the path parameter.  ##### Parameters  - `key`: Flag key of the prerequisite flag. - `variationId`: ID of a variation of the prerequisite flag.  Here's an example:  ```json { 	"environmentKey": "environment-key-123abc", 	"instructions": [{ 		"kind": "addPrerequisite", 		"key": "example-prereq-flag-key", 		"variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00" 	}] } ```  #### addRule  Adds a new targeting rule to the flag. The rule may contain `clauses` and serve the variation that `variationId` indicates, or serve a percentage rollout that `rolloutWeights`, `rolloutBucketBy`, and `rolloutContextKind` indicate.  If you set `beforeRuleId`, this adds the new rule before the indicated rule. Otherwise, adds the new rule to the end of the list.  ##### Parameters  - `clauses`: Array of clause objects, with `contextKind` (string), `attribute` (string), `op` (string), `negate` (boolean), and `values` (array of strings, numbers, or dates) properties. The `contextKind`, `attribute`, and `values` are case sensitive. The `op` must be lower-case. - `beforeRuleId`: (Optional) ID of a flag rule. - Either   - `variationId`: ID of a variation of the flag.    or    - `rolloutWeights`: (Optional) Map of `variationId` to weight, in thousandths of a percent (0-100000).   - `rolloutBucketBy`: (Optional) Context attribute available in the specified `rolloutContextKind`.   - `rolloutContextKind`: (Optional) Context kind, defaults to `user`  Here's an example that uses a `variationId`:  ```json {   "environmentKey": "environment-key-123abc",   "instructions": [{     "kind": "addRule",     "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00",     "clauses": [{       "contextKind": "organization",       "attribute": "located_in",       "op": "in",       "negate": false,       "values": ["Sweden", "Norway"]     }]   }] } ```  Here's an example that uses a percentage rollout:  ```json {   "environmentKey": "environment-key-123abc",   "instructions": [{     "kind": "addRule",     "clauses": [{       "contextKind": "organization",       "attribute": "located_in",       "op": "in",       "negate": false,       "values": ["Sweden", "Norway"]     }],     "rolloutContextKind": "organization",     "rolloutWeights": {       "2f43f67c-3e4e-4945-a18a-26559378ca00": 15000, // serve 15% this variation       "e5830889-1ec5-4b0c-9cc9-c48790090c43": 85000  // serve 85% this variation     }   }] } ```  #### addTargets  Adds context keys to the individual context targets for the context kind that `contextKind` specifies and the variation that `variationId` specifies. Returns an error if this causes the flag to target the same context key in multiple variations.  ##### Parameters  - `values`: List of context keys. - `contextKind`: (Optional) Context kind to target, defaults to `user` - `variationId`: ID of a variation on the flag.  Here's an example:  ```json { 	"environmentKey": "environment-key-123abc", 	"instructions": [{ 		"kind": "addTargets", 		"values": ["context-key-123abc", "context-key-456def"], 		"variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00" 	}] } ```  #### addUserTargets  Adds user keys to the individual user targets for the variation that `variationId` specifies. Returns an error if this causes the flag to target the same user key in multiple variations. If you are working with contexts, use `addTargets` instead of this instruction.  ##### Parameters  - `values`: List of user keys. - `variationId`: ID of a variation on the flag.  Here's an example:  ```json { 	"environmentKey": "environment-key-123abc", 	"instructions": [{ 		"kind": "addUserTargets", 		"values": ["user-key-123abc", "user-key-456def"], 		"variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00" 	}] } ```  #### addValuesToClause  Adds `values` to the values of the clause that `ruleId` and `clauseId` indicate. Does not update the context kind, attribute, or operator.  ##### Parameters  - `ruleId`: ID of a rule in the flag. - `clauseId`: ID of a clause in that rule. - `values`: Array of strings, case sensitive.  Here's an example:  ```json { 	"environmentKey": "environment-key-123abc", 	"instructions": [{ 		"kind": "addValuesToClause", 		"ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29", 		"clauseId": "10a58772-3121-400f-846b-b8a04e8944ed", 		"values": ["beta_testers"] 	}] } ```  #### addVariation  Adds a variation to the flag.  ##### Parameters  - `value`: The variation value. - `name`: (Optional) The variation name. - `description`: (Optional) A description for the variation.  Here's an example:  ```json { 	"instructions": [ { "kind": "addVariation", "value": 20, "name": "New variation" } ] } ```  #### clearTargets  Removes all individual targets from the variation that `variationId` specifies. This includes both user and non-user targets.  ##### Parameters  - `variationId`: ID of a variation on the flag.  Here's an example:  ```json {   "environmentKey": "environment-key-123abc",   "instructions": [ { "kind": "clearTargets", "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00" } ] } ```  #### clearUserTargets  Removes all individual user targets from the variation that `variationId` specifies. If you are working with contexts, use `clearTargets` instead of this instruction.  ##### Parameters  - `variationId`: ID of a variation on the flag.  Here's an example:  ```json {   "environmentKey": "environment-key-123abc",   "instructions": [ { "kind": "clearUserTargets", "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00" } ] } ```  #### removeClauses  Removes the clauses specified by `clauseIds` from the rule indicated by `ruleId`.  ##### Parameters  - `ruleId`: ID of a rule in the flag. - `clauseIds`: Array of IDs of clauses in the rule.  Here's an example:  ```json { 	"environmentKey": "environment-key-123abc", 	"instructions": [{ 		"kind": "removeClauses", 		"ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29", 		"clauseIds": ["10a58772-3121-400f-846b-b8a04e8944ed", "36a461dc-235e-4b08-97b9-73ce9365873e"] 	}] } ```  #### removePrerequisite  Removes the prerequisite flag indicated by `key`. Does nothing if this prerequisite does not exist.  ##### Parameters  - `key`: Flag key of an existing prerequisite flag.  Here's an example:  ```json {   "environmentKey": "environment-key-123abc",   "instructions": [ { "kind": "removePrerequisite", "key": "prereq-flag-key-123abc" } ] } ```  #### removeRule  Removes the targeting rule specified by `ruleId`. Does nothing if the rule does not exist.  ##### Parameters  - `ruleId`: ID of a rule in the flag.  Here's an example:  ```json {   "environmentKey": "environment-key-123abc",   "instructions": [ { "kind": "removeRule", "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29" } ] } ```  #### removeTargets  Removes context keys from the individual context targets for the context kind that `contextKind` specifies and the variation that `variationId` specifies. Does nothing if the flag does not target the context keys.  ##### Parameters  - `values`: List of context keys. - `contextKind`: (Optional) Context kind to target, defaults to `user` - `variationId`: ID of a flag variation.  Here's an example:  ```json { 	"environmentKey": "environment-key-123abc", 	"instructions": [{ 		"kind": "removeTargets", 		"values": ["context-key-123abc", "context-key-456def"], 		"variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00" 	}] } ```  #### removeUserTargets  Removes user keys from the individual user targets for the variation that `variationId` specifies. Does nothing if the flag does not target the user keys. If you are working with contexts, use `removeTargets` instead of this instruction.  ##### Parameters  - `values`: List of user keys. - `variationId`: ID of a flag variation.  Here's an example:  ```json { 	"environmentKey": "environment-key-123abc", 	"instructions": [{ 		"kind": "removeUserTargets", 		"values": ["user-key-123abc", "user-key-456def"], 		"variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00" 	}] } ```  #### removeValuesFromClause  Removes `values` from the values of the clause indicated by `ruleId` and `clauseId`. Does not update the context kind, attribute, or operator.  ##### Parameters  - `ruleId`: ID of a rule in the flag. - `clauseId`: ID of a clause in that rule. - `values`: Array of strings, case sensitive.  Here's an example:  ```json { 	"environmentKey": "environment-key-123abc", 	"instructions": [{ 		"kind": "removeValuesFromClause", 		"ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29", 		"clauseId": "10a58772-3121-400f-846b-b8a04e8944ed", 		"values": ["beta_testers"] 	}] } ```  #### removeVariation  Removes a variation from the flag.  ##### Parameters  - `variationId`: ID of a variation of the flag to remove.  Here's an example:  ```json { 	"instructions": [ { "kind": "removeVariation", "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00" } ] } ```  #### reorderRules  Rearranges the rules to match the order given in `ruleIds`. Returns an error if `ruleIds` does not match the current set of rules on the flag.  ##### Parameters  - `ruleIds`: Array of IDs of all rules in the flag.  Here's an example:  ```json { 	"environmentKey": "environment-key-123abc", 	"instructions": [{ 		"kind": "reorderRules", 		"ruleIds": ["a902ef4a-2faf-4eaf-88e1-ecc356708a29", "63c238d1-835d-435e-8f21-c8d5e40b2a3d"] 	}] } ```  #### replacePrerequisites  Removes all existing prerequisites and replaces them with the list you provide.  ##### Parameters  - `prerequisites`: A list of prerequisites. Each item in the list must include a flag `key` and `variationId`.  Here's an example:  ```json {   "environmentKey": "environment-key-123abc",   "instructions": [     {       "kind": "replacePrerequisites",       "prerequisites": [         {           "key": "prereq-flag-key-123abc",           "variationId": "10a58772-3121-400f-846b-b8a04e8944ed"         },         {           "key": "another-prereq-flag-key-456def",           "variationId": "e5830889-1ec5-4b0c-9cc9-c48790090c43"         }       ]     }   ] } ```  #### replaceRules  Removes all targeting rules for the flag and replaces them with the list you provide.  ##### Parameters  - `rules`: A list of rules.  Here's an example:  ```json {   "environmentKey": "environment-key-123abc",   "instructions": [     {       "kind": "replaceRules",       "rules": [         {           "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00",           "description": "My new rule",           "clauses": [             {               "contextKind": "user",               "attribute": "segmentMatch",               "op": "segmentMatch",               "values": ["test"]             }           ],           "trackEvents": true         }       ]     }   ] } ```  #### replaceTargets  Removes all existing targeting and replaces it with the list of targets you provide.  ##### Parameters  - `targets`: A list of context targeting. Each item in the list includes an optional `contextKind` that defaults to `user`, a required `variationId`, and a required list of `values`.  Here's an example:  ```json {   "environmentKey": "environment-key-123abc",   "instructions": [     {       "kind": "replaceTargets",       "targets": [         {           "contextKind": "user",           "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00",           "values": ["user-key-123abc"]         },         {           "contextKind": "device",           "variationId": "e5830889-1ec5-4b0c-9cc9-c48790090c43",           "values": ["device-key-456def"]         }       ]     }       ] } ```  #### replaceUserTargets  Removes all existing user targeting and replaces it with the list of targets you provide. In the list of targets, you must include a target for each of the flag's variations. If you are working with contexts, use `replaceTargets` instead of this instruction.  ##### Parameters  - `targets`: A list of user targeting. Each item in the list must include a `variationId` and a list of `values`.  Here's an example:  ```json {   "environmentKey": "environment-key-123abc",   "instructions": [     {       "kind": "replaceUserTargets",       "targets": [         {           "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00",           "values": ["user-key-123abc", "user-key-456def"]         },         {           "variationId": "e5830889-1ec5-4b0c-9cc9-c48790090c43",           "values": ["user-key-789ghi"]         }       ]     }   ] } ```  #### updateClause  Replaces the clause indicated by `ruleId` and `clauseId` with `clause`.  ##### Parameters  - `ruleId`: ID of a rule in the flag. - `clauseId`: ID of a clause in that rule. - `clause`: New `clause` object, with `contextKind` (string), `attribute` (string), `op` (string), `negate` (boolean), and `values` (array of strings, numbers, or dates) properties. The `contextKind`, `attribute`, and `values` are case sensitive. The `op` must be lower-case.  Here's an example:  ```json {   "environmentKey": "environment-key-123abc",   "instructions": [{     "kind": "updateClause",     "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",     "clauseId": "10c7462a-2062-45ba-a8bb-dfb3de0f8af5",     "clause": {       "contextKind": "user",       "attribute": "country",       "op": "in",       "negate": false,       "values": ["Mexico", "Canada"]     }   }] } ```  #### updateDefaultVariation  Updates the default on or off variation of the flag.  ##### Parameters  - `onVariationValue`: (Optional) The value of the variation of the new on variation. - `offVariationValue`: (Optional) The value of the variation of the new off variation  Here's an example:  ```json { 	"instructions": [ { "kind": "updateDefaultVariation", "OnVariationValue": true, "OffVariationValue": false } ] } ```  #### updateFallthroughVariationOrRollout  Updates the default or "fallthrough" rule for the flag, which the flag serves when a context matches none of the targeting rules. The rule can serve either the variation that `variationId` indicates, or a percentage rollout that `rolloutWeights` and `rolloutBucketBy` indicate.  ##### Parameters  - `variationId`: ID of a variation of the flag.  or  - `rolloutWeights`: Map of `variationId` to weight, in thousandths of a percent (0-100000). - `rolloutBucketBy`: (Optional) Context attribute available in the specified `rolloutContextKind`. - `rolloutContextKind`: (Optional) Context kind, defaults to `user`  Here's an example that uses a `variationId`:  ```json { 	"environmentKey": "environment-key-123abc", 	"instructions": [{ 		"kind": "updateFallthroughVariationOrRollout", 		"variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00" 	}] } ```  Here's an example that uses a percentage rollout:  ```json { 	"environmentKey": "environment-key-123abc", 	"instructions": [{ 		"kind": "updateFallthroughVariationOrRollout", 		"rolloutContextKind": "user", 		"rolloutWeights": { 			"2f43f67c-3e4e-4945-a18a-26559378ca00": 15000, // serve 15% this variation 			"e5830889-1ec5-4b0c-9cc9-c48790090c43": 85000  // serve 85% this variation 		} 	}] } ```  #### updateOffVariation  Updates the default off variation to `variationId`. The flag serves the default off variation when the flag's targeting is **Off**.  ##### Parameters  - `variationId`: ID of a variation of the flag.  Here's an example:  ```json {   "environmentKey": "environment-key-123abc",   "instructions": [ { "kind": "updateOffVariation", "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00" } ] } ```  #### updatePrerequisite  Changes the prerequisite flag that `key` indicates to use the variation that `variationId` indicates. Returns an error if this prerequisite does not exist.  ##### Parameters  - `key`: Flag key of an existing prerequisite flag. - `variationId`: ID of a variation of the prerequisite flag.  Here's an example:  ```json { 	"environmentKey": "environment-key-123abc", 	"instructions": [{ 		"kind": "updatePrerequisite", 		"key": "example-prereq-flag-key", 		"variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00" 	}] } ```  #### updateRuleDescription  Updates the description of the feature flag rule.  ##### Parameters  - `description`: The new human-readable description for this rule. - `ruleId`: The ID of the rule. You can retrieve this by making a GET request for the flag.  Here's an example:  ```json { 	"environmentKey": "environment-key-123abc", 	"instructions": [{ 		"kind": "updateRuleDescription", 		"description": "New rule description", 		"ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29" 	}] } ```  #### updateRuleTrackEvents  Updates whether or not LaunchDarkly tracks events for the feature flag associated with this rule.  ##### Parameters  - `ruleId`: The ID of the rule. You can retrieve this by making a GET request for the flag. - `trackEvents`: Whether or not events are tracked.  Here's an example:  ```json { 	"environmentKey": "environment-key-123abc", 	"instructions": [{ 		"kind": "updateRuleTrackEvents", 		"ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29", 		"trackEvents": true 	}] } ```  #### updateRuleVariationOrRollout  Updates what `ruleId` serves when its clauses evaluate to true. The rule can serve either the variation that `variationId` indicates, or a percent rollout that `rolloutWeights` and `rolloutBucketBy` indicate.  ##### Parameters  - `ruleId`: ID of a rule in the flag. - `variationId`: ID of a variation of the flag.    or  - `rolloutWeights`: Map of `variationId` to weight, in thousandths of a percent (0-100000). - `rolloutBucketBy`: (Optional) Context attribute available in the specified `rolloutContextKind`. - `rolloutContextKind`: (Optional) Context kind, defaults to `user`  Here's an example:  ```json { 	"environmentKey": "environment-key-123abc", 	"instructions": [{ 		"kind": "updateRuleVariationOrRollout", 		"ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29", 		"variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00" 	}] } ```  #### updateTrackEvents  Updates whether or not LaunchDarkly tracks events for the feature flag, for all rules.  ##### Parameters  - `trackEvents`: Whether or not events are tracked.  Here's an example:  ```json {   "environmentKey": "environment-key-123abc",   "instructions": [ { "kind": "updateTrackEvents", "trackEvents": true } ] } ```  #### updateTrackEventsFallthrough  Updates whether or not LaunchDarkly tracks events for the feature flag, for the default rule.  ##### Parameters  - `trackEvents`: Whether or not events are tracked.  Here's an example:  ```json {   "environmentKey": "environment-key-123abc",   "instructions": [ { "kind": "updateTrackEventsFallthrough", "trackEvents": true } ] } ```  #### updateVariation  Updates a variation of the flag.  ##### Parameters  - `variationId`: The ID of the variation to update. - `name`: (Optional) The updated variation name. - `value`: (Optional) The updated variation value. - `description`: (Optional) The updated variation description.  Here's an example:  ```json { 	"instructions": [ { "kind": "updateVariation", "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00", "value": 20 } ] } ```  </details><br />  <details> <summary>Click to expand instructions for <strong>updating flag settings</strong></summary>  These instructions do not require the `environmentKey` parameter. They make changes that apply to the flag across all environments.  #### addCustomProperties  Adds a new custom property to the feature flag. Custom properties are used to associate feature flags with LaunchDarkly integrations. For example, if you create an integration with an issue tracking service, you may want to associate a flag with a list of issues related to a feature's development.  ##### Parameters   - `key`: The custom property key.  - `name`: The custom property name.  - `values`: A list of the associated values for the custom property.  Here's an example:  ```json { 	"instructions": [{ 		"kind": "addCustomProperties", 		"key": "example-custom-property", 		"name": "Example custom property", 		"values": ["value1", "value2"] 	}] } ```  #### addTags  Adds tags to the feature flag.  ##### Parameters  - `values`: A list of tags to add.  Here's an example:  ```json {   "instructions": [ { "kind": "addTags", "values": ["tag1", "tag2"] } ] } ```  #### makeFlagPermanent  Marks the feature flag as permanent. LaunchDarkly does not prompt you to remove permanent flags, even if one variation is rolled out to all your customers.  Here's an example:  ```json {   "instructions": [ { "kind": "makeFlagPermanent" } ] } ```  #### makeFlagTemporary  Marks the feature flag as temporary.  Here's an example:  ```json {   "instructions": [ { "kind": "makeFlagTemporary" } ] } ```  #### removeCustomProperties  Removes the associated values from a custom property. If all the associated values are removed, this instruction also removes the custom property.  ##### Parameters   - `key`: The custom property key.  - `values`: A list of the associated values to remove from the custom property.  ```json { 	"instructions": [{ 		"kind": "replaceCustomProperties", 		"key": "example-custom-property", 		"values": ["value1", "value2"] 	}] } ```  #### removeMaintainer  Removes the flag's maintainer. To set a new maintainer, use the `updateMaintainerMember` or `updateMaintainerTeam` instructions.  Here's an example:  ```json {   "instructions": [ { "kind": "removeMaintainer" } ] } ```  #### removeTags  Removes tags from the feature flag.  ##### Parameters  - `values`: A list of tags to remove.  Here's an example:  ```json {   "instructions": [ { "kind": "removeTags", "values": ["tag1", "tag2"] } ] } ```  #### replaceCustomProperties  Replaces the existing associated values for a custom property with the new values.  ##### Parameters   - `key`: The custom property key.  - `name`: The custom property name.  - `values`: A list of the new associated values for the custom property.  Here's an example:  ```json {  "instructions": [{    "kind": "replaceCustomProperties",    "key": "example-custom-property",    "name": "Example custom property",    "values": ["value1", "value2"]  }] } ```  #### turnOffClientSideAvailability  Turns off client-side SDK availability for the flag. This is equivalent to unchecking the **SDKs using Mobile key** and/or **SDKs using Client-side ID** boxes for the flag. If you're using a client-side or mobile SDK, you must expose your feature flags in order for the client-side or mobile SDKs to evaluate them.  ##### Parameters  - `value`: Use "usingMobileKey" to turn off availability for mobile SDKs. Use "usingEnvironmentId" to turn on availability for client-side SDKs.  Here's an example:  ```json {   "instructions": [ { "kind": "turnOffClientSideAvailability", "value": "usingMobileKey" } ] } ```  #### turnOnClientSideAvailability  Turns on client-side SDK availability for the flag. This is equivalent to checking the **SDKs using Mobile key** and/or **SDKs using Client-side ID** boxes for the flag. If you're using a client-side or mobile SDK, you must expose your feature flags in order for the client-side or mobile SDKs to evaluate them.  ##### Parameters  - `value`: Use "usingMobileKey" to turn on availability for mobile SDKs. Use "usingEnvironmentId" to turn on availability for client-side SDKs.  Here's an example:  ```json {   "instructions": [ { "kind": "turnOnClientSideAvailability", "value": "usingMobileKey" } ] } ```  #### updateDescription  Updates the feature flag description.  ##### Parameters  - `value`: The new description.  Here's an example:  ```json {   "instructions": [ { "kind": "updateDescription", "value": "Updated flag description" } ] } ``` #### updateMaintainerMember  Updates the maintainer of the flag to an existing member and removes the existing maintainer.  ##### Parameters  - `value`: The ID of the member.  Here's an example:  ```json {   "instructions": [ { "kind": "updateMaintainerMember", "value": "61e9b714fd47591727db558a" } ] } ```  #### updateMaintainerTeam  Updates the maintainer of the flag to an existing team and removes the existing maintainer.  ##### Parameters  - `value`: The key of the team.  Here's an example:  ```json {   "instructions": [ { "kind": "updateMaintainerTeam", "value": "example-team-key" } ] } ```  #### updateName  Updates the feature flag name.  ##### Parameters  - `value`: The new name.  Here's an example:  ```json {   "instructions": [ { "kind": "updateName", "value": "Updated flag name" } ] } ```  </details><br />  <details> <summary>Click to expand instructions for <strong>updating the flag lifecycle</strong></summary>  These instructions do not require the `environmentKey` parameter. They make changes that apply to the flag across all environments.  #### archiveFlag  Archives the feature flag. This retires it from LaunchDarkly without deleting it. You cannot archive a flag that is a prerequisite of other flags.  ```json {   "instructions": [ { "kind": "archiveFlag" } ] } ```  #### deleteFlag  Deletes the feature flag and its rules. You cannot restore a deleted flag. If this flag is requested again, the flag value defined in code will be returned for all contexts.  Here's an example:  ```json {   "instructions": [ { "kind": "deleteFlag" } ] } ```  #### deprecateFlag  Deprecates the feature flag. This hides it from the live flags list without archiving or deleting it.  Here's an example:  ```json {   "instructions": [ { "kind": "deprecateFlag" } ] } ```  #### restoreDeprecatedFlag  Restores the feature flag if it was previously deprecated.  Here's an example:  ```json {   "instructions": [ { "kind": "restoreDeprecatedFlag" } ] } ```  #### restoreFlag  Restores the feature flag if it was previously archived.  Here's an example:  ```json {   "instructions": [ { "kind": "restoreFlag" } ] } ```  </details>  ### Using JSON patches on a feature flag  If you do not include the semantic patch header described above, you can use a [JSON patch](https://launchdarkly.com/docs/api#updates-using-json-patch) or [JSON merge patch](https://datatracker.ietf.org/doc/html/rfc7386) representation of the desired changes.  In the JSON patch representation, use a JSON pointer in the `path` element to describe what field to change. Use the [Get feature flag](https://launchdarkly.com/docs/api/feature-flags/get-feature-flag) endpoint to find the field you want to update.  There are a few special cases to keep in mind when determining the value of the `path` element:    * To add an individual target to a specific variation if the flag variation already has individual targets, the path for the JSON patch operation is:    ```json   [     {       "op": "add",       "path": "/environments/devint/targets/0/values/-",       "value": "TestClient10"     }   ]   ```    * To add an individual target to a specific variation if the flag variation does not already have individual targets, the path for the JSON patch operation is:    ```json   [     {       "op": "add",       "path": "/environments/devint/targets/-",       "value": { "variation": 0, "values": ["TestClient10"] }     }   ]   ```    * To add a flag to a release pipeline, the path for the JSON patch operation is:    ```json   [     {       "op": "add",       "path": "/releasePipelineKey",       "value": "example-release-pipeline-key"     }   ]   ```  ### Required approvals If a request attempts to alter a flag configuration in an environment where approvals are required for the flag, the request will fail with a 405. Changes to the flag configuration in that environment will require creating an [approval request](https://launchdarkly.com/docs/api/approvals).  ### Conflicts If a flag configuration change made through this endpoint would cause a pending scheduled change or approval request to fail, this endpoint will return a 400. You can ignore this check by adding an `ignoreConflicts` query parameter set to `true`.  ### Migration flags For migration flags, the cohort information is included in the `rules` property of a flag's response. You can update cohorts by updating `rules`. Default cohort information is included in the `fallthrough` property of a flag's response. You can update the default cohort by updating `fallthrough`. When you update the rollout for a cohort or the default cohort through the API, provide a rollout instead of a single `variationId`. To learn more, read [Migration flags](https://launchdarkly.com/docs/home/flags/migration). 
   */
  patchFeatureFlag: (input: {
    /** A JSON patch representation of the change to make */
    patch: JsonPatch;
    /** Optional comment */
    comment?: string;
    /** The project key */
    projectKey: string;
    /** The feature flag key. The key identifies the flag in your code. */
    featureFlagKey: string;
    /** If true, the patch will be applied even if it causes a pending scheduled change or approval request to fail. */
    ignoreConflicts?: boolean;
    /** If true, the patch will be validated but not persisted. Returns a preview of the flag after the patch is applied. */
    dryRun?: boolean;
  }) => Promise<FeatureFlag>;

  /**
   * Delete a feature flag in all environments. Use with caution: only delete feature flags your application no longer uses.
   */
  deleteFeatureFlag: (input: {
    /** The project key */
    projectKey: string;
    /** The feature flag key. The key identifies the flag in your code. */
    featureFlagKey: string;
  }) => Promise<undefined>;

  /**
   *  > ### Copying flag settings is an Enterprise feature > > Copying flag settings is available to customers on an Enterprise plan. To learn more, [read about our pricing](https://launchdarkly.com/pricing/). To upgrade your plan, [contact Sales](https://launchdarkly.com/contact-sales/).  Copy flag settings from a source environment to a target environment.  By default, this operation copies the entire flag configuration. You can use the `includedActions` or `excludedActions` to specify that only part of the flag configuration is copied.  If you provide the optional `currentVersion` of a flag, this operation tests to ensure that the current flag version in the environment matches the version you've specified. The operation rejects attempts to copy flag settings if the environment's current version  of the flag does not match the version you've specified. You can use this to enforce optimistic locking on copy attempts. 
   */
  copyFeatureFlag: (input: {
    /** The source environment */
    source: FlagCopyConfigEnvironment;
    /** The target environment */
    target: FlagCopyConfigEnvironment;
    /** Optional comment */
    comment?: string;
    /** Optional list of the flag changes to copy from the source environment to the target environment. You may include either <code>includedActions</code> or <code>excludedActions</code>, but not both. If you include neither, then all flag changes will be copied. */
    includedActions?: ("updateOn" | "updateRules" | "updateFallthrough" | "updateOffVariation" | "updatePrerequisites" | "updateTargets" | "updateFlagConfigMigrationSettings")[];
    /** Optional list of the flag changes NOT to copy from the source environment to the target environment. You may include either  <code>includedActions</code> or <code>excludedActions</code>, but not both. If you include neither, then all flag changes will be copied. */
    excludedActions?: ("updateOn" | "updateRules" | "updateFallthrough" | "updateOffVariation" | "updatePrerequisites" | "updateTargets" | "updateFlagConfigMigrationSettings")[];
    /** The project key */
    projectKey: string;
    /** The feature flag key. The key identifies the flag in your code. */
    featureFlagKey: string;
  }) => Promise<FeatureFlag>;

  /**
   * > ### Flag prerequisites is an Enterprise feature > > Flag prerequisites is available to customers on an Enterprise plan. To learn more, [read about our pricing](https://launchdarkly.com/pricing/). To upgrade your plan, [contact Sales](https://launchdarkly.com/contact-sales/).  List dependent flags across all environments for the flag specified in the path parameters. A dependent flag is a flag that uses another flag as a prerequisite. To learn more, read [Flag prerequisites](https://launchdarkly.com/docs/home/flags/prereqs). 
   */
  getDependentFlags: (input: {
    /** The project key */
    projectKey: string;
    /** The feature flag key */
    featureFlagKey: string;
  }) => Promise<MultiEnvironmentDependentFlags>;

  /**
   * Get a list of context targets on a feature flag that are scheduled for removal.
   */
  getExpiringContextTargets: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The feature flag key */
    featureFlagKey: string;
  }) => Promise<ExpiringTargetGetResponse>;

  /**
   * Schedule a context for removal from individual targeting on a feature flag. The flag must already individually target the context.  You can add, update, or remove a scheduled removal date. You can only schedule a context for removal on a single variation per flag.  Updating an expiring target uses the semantic patch format. To make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).  ### Instructions  Semantic patch requests support the following `kind` instructions for updating expiring targets.  <details> <summary>Click to expand instructions for <strong>updating expiring targets</strong></summary>  #### addExpiringTarget  Adds a date and time that LaunchDarkly will remove the context from the flag's individual targeting.  ##### Parameters  * `value`: The time, in Unix milliseconds, when LaunchDarkly should remove the context from individual targeting for this flag * `variationId`: ID of a variation on the flag * `contextKey`: The context key for the context to remove from individual targeting * `contextKind`: The kind of context represented by the `contextKey`  Here's an example:  ```json {   "instructions": [{     "kind": "addExpiringTarget",     "value": 1754006460000,     "variationId": "4254742c-71ae-411f-a992-43b18a51afe0",     "contextKey": "user-key-123abc",     "contextKind": "user"   }] } ```  #### updateExpiringTarget  Updates the date and time that LaunchDarkly will remove the context from the flag's individual targeting  ##### Parameters  * `value`: The time, in Unix milliseconds, when LaunchDarkly should remove the context from individual targeting for this flag * `variationId`: ID of a variation on the flag * `contextKey`: The context key for the context to remove from individual targeting * `contextKind`: The kind of context represented by the `contextKey` * `version`: (Optional) The version of the expiring target to update. If included, update will fail if version doesn't match current version of the expiring target.  Here's an example:  ```json {   "instructions": [{     "kind": "updateExpiringTarget",     "value": 1754006460000,     "variationId": "4254742c-71ae-411f-a992-43b18a51afe0",     "contextKey": "user-key-123abc",     "contextKind": "user"   }] } ```  #### removeExpiringTarget  Removes the scheduled removal of the context from the flag's individual targeting. The context will remain part of the flag's individual targeting until you explicitly remove it, or until you schedule another removal.  ##### Parameters  * `variationId`: ID of a variation on the flag * `contextKey`: The context key for the context to remove from individual targeting * `contextKind`: The kind of context represented by the `contextKey`  Here's an example:  ```json {   "instructions": [{     "kind": "removeExpiringTarget",     "variationId": "4254742c-71ae-411f-a992-43b18a51afe0",     "contextKey": "user-key-123abc",     "contextKind": "user"   }] } ```  </details> 
   */
  patchExpiringTargets: (input: {
    /** Optional comment describing the change */
    comment?: string;
    /** The instructions to perform when updating */
    instructions: (Instruction)[];
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The feature flag key */
    featureFlagKey: string;
  }) => Promise<ExpiringTargetPatchResponse>;

  /**
   *  > ### Contexts are now available > > After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should use [Get expiring context targets for feature flag](https://launchdarkly.com/docs/api/feature-flags/get-expiring-context-targets) instead of this endpoint. To learn more, read [Contexts](https://launchdarkly.com/docs/home/observability/contexts).  Get a list of user targets on a feature flag that are scheduled for removal. 
   */
  getExpiringUserTargets: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The feature flag key */
    featureFlagKey: string;
  }) => Promise<ExpiringUserTargetGetResponse>;

  /**
   * > ### Contexts are now available > > After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should use [Update expiring context targets on feature flag](https://launchdarkly.com/docs/api/feature-flags/patch-expiring-targets) instead of this endpoint. To learn more, read [Contexts](https://launchdarkly.com/docs/home/observability/contexts).  Schedule a target for removal from individual targeting on a feature flag. The flag must already serve a variation to specific targets based on their key.  You can add, update, or remove a scheduled removal date. You can only schedule a target for removal on a single variation per flag.  Updating an expiring target uses the semantic patch format. To make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).  ### Instructions  Semantic patch requests support the following `kind` instructions for updating expiring user targets.  <details> <summary>Click to expand instructions for <strong>updating expiring user targets</strong></summary>  #### addExpireUserTargetDate  Adds a date and time that LaunchDarkly will remove the user from the flag's individual targeting.  ##### Parameters  * `value`: The time, in Unix milliseconds, when LaunchDarkly should remove the user from individual targeting for this flag * `variationId`: ID of a variation on the flag * `userKey`: The user key for the user to remove from individual targeting  #### updateExpireUserTargetDate  Updates the date and time that LaunchDarkly will remove the user from the flag's individual targeting.  ##### Parameters  * `value`: The time, in Unix milliseconds, when LaunchDarkly should remove the user from individual targeting for this flag * `variationId`: ID of a variation on the flag * `userKey`: The user key for the user to remove from individual targeting * `version`: (Optional) The version of the expiring user target to update. If included, update will fail if version doesn't match current version of the expiring user target.  #### removeExpireUserTargetDate  Removes the scheduled removal of the user from the flag's individual targeting. The user will remain part of the flag's individual targeting until you explicitly remove them, or until you schedule another removal.  ##### Parameters  * `variationId`: ID of a variation on the flag * `userKey`: The user key for the user to remove from individual targeting  </details> 
   */
  patchExpiringUserTargets: (input: {
    /** Optional comment describing the change */
    comment?: string;
    /** The instructions to perform when updating */
    instructions: (Instruction)[];
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The feature flag key */
    featureFlagKey: string;
  }) => Promise<ExpiringUserTargetPatchResponse>;

  /**
   * Get a list of all flag triggers.
   */
  getTriggerWorkflows: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The feature flag key */
    featureFlagKey: string;
  }) => Promise<TriggerWorkflowCollectionRep>;

  /**
   * Create a new flag trigger.
   */
  createTriggerWorkflow: (input: {
    /** Optional comment describing the trigger */
    comment?: string;
    /** The action to perform when triggering. This should be an array with a single object that looks like <code>{"kind": "flag_action"}</code>. Supported flag actions are <code>turnFlagOn</code> and <code>turnFlagOff</code>. */
    instructions?: (Instruction)[];
    /** The unique identifier of the integration for your trigger. Use <code>generic-trigger</code> for integrations not explicitly supported. */
    integrationKey: string;
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The feature flag key */
    featureFlagKey: string;
  }) => Promise<TriggerWorkflowRep>;

  /**
   * Get a flag trigger by ID.
   */
  getTriggerWorkflowById: (input: {
    /** The project key */
    projectKey: string;
    /** The feature flag key */
    featureFlagKey: string;
    /** The environment key */
    environmentKey: string;
    /** The flag trigger ID */
    id: string;
  }) => Promise<TriggerWorkflowRep>;

  /**
   * Update a flag trigger. Updating a flag trigger uses the semantic patch format.  To make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).  ### Instructions  Semantic patch requests support the following `kind` instructions for updating flag triggers.  <details> <summary>Click to expand instructions for <strong>updating flag triggers</strong></summary>  #### replaceTriggerActionInstructions  Removes the existing trigger action and replaces it with the new instructions.  ##### Parameters  - `value`: An array of the new `kind`s of actions to perform when triggering. Supported flag actions are `turnFlagOn` and `turnFlagOff`.  Here's an example that replaces the existing action with new instructions to turn flag targeting off:  ```json {   "instructions": [     {       "kind": "replaceTriggerActionInstructions",       "value": [ {"kind": "turnFlagOff"} ]     }   ] } ```  #### cycleTriggerUrl  Generates a new URL for this trigger. You must update any clients using the trigger to use this new URL.  Here's an example:  ```json {   "instructions": [{ "kind": "cycleTriggerUrl" }] } ```  #### disableTrigger  Disables the trigger. This saves the trigger configuration, but the trigger stops running. To re-enable, use `enableTrigger`.  Here's an example:  ```json {   "instructions": [{ "kind": "disableTrigger" }] } ```  #### enableTrigger  Enables the trigger. If you previously disabled the trigger, it begins running again.  Here's an example:  ```json {   "instructions": [{ "kind": "enableTrigger" }] } ```  </details> 
   */
  patchTriggerWorkflow: (input: {
    /** Optional comment describing the update */
    comment?: string;
    /** The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "trigger_action"}</code>. */
    instructions?: (Instruction)[];
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The feature flag key */
    featureFlagKey: string;
    /** The flag trigger ID */
    id: string;
  }) => Promise<TriggerWorkflowRep>;

  /**
   * Delete a flag trigger by ID.
   */
  deleteTriggerWorkflow: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The feature flag key */
    featureFlagKey: string;
    /** The flag trigger ID */
    id: string;
  }) => Promise<undefined>;

  /**
   * Get currently active release for a flag
   */
  getReleaseByFlagKey: (input: {
    /** The project key */
    projectKey: string;
    /** The flag key */
    flagKey: string;
  }) => Promise<Release>;

  /**
   * This endpoint is only available for releases that are part of a legacy release pipeline. Releases for new release pipelines should use the [Update phase status for release](https://launchdarkly.com/docs/api/releases-beta/update-phase-status) endpoint.  Update currently active release for a flag. Updating releases requires the [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) format. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).  You can only use this endpoint to mark a release phase complete or incomplete. To indicate which phase to update, use the array index in the `path`. For example, to mark the first phase of a release as complete, use the following request body:  ```   [     {       "op": "replace",       "path": "/phase/0/complete",       "value": true     }   ] ``` 
   */
  patchReleaseByFlagKey: (input: {
    body: JsonPatch;
    /** The project key */
    projectKey: string;
    /** The flag key */
    flagKey: string;
  }) => Promise<Release>;

  /**
   * Deletes a release from a flag
   */
  deleteReleaseByFlagKey: (input: {
    /** The project key */
    projectKey: string;
    /** The flag key */
    flagKey: string;
  }) => Promise<undefined>;

  /**
   * List all big segment store integrations.
   */
  getBigSegmentStoreIntegrations: () => Promise<BigSegmentStoreIntegrationCollection>;

  /**
   *  Create a persistent store integration.  If you are using server-side SDKs, segments synced from external tools and larger list-based segments require a persistent store within your infrastructure. LaunchDarkly keeps the persistent store up to date and consults it during flag evaluation.  You can use either Redis or DynamoDB as your persistent store. When you create a persistent store integration, the fields in the `config` object in the request vary depending on which persistent store you use.  If you are using Redis to create your persistent store integration, you will need to know:  * Your Redis host * Your Redis port * Your Redis username * Your Redis password * Whether or not LaunchDarkly should connect using TLS  If you are using DynamoDB to create your persistent store integration, you will need to know:  * Your DynamoDB table name. The table must have the following schema:   * Partition key: `namespace` (string)   * Sort key: `key` (string) * Your DynamoDB Amazon Web Services (AWS) region. * Your AWS role Amazon Resource Name (ARN). This is the role that LaunchDarkly will assume to manage your DynamoDB table. * The External ID you specified when creating your Amazon Resource Name (ARN).  To learn more, read [Segment configuration](https://launchdarkly.com/docs/home/flags/segment-config). 
   */
  createBigSegmentStoreIntegration: (input: {
    /** Whether the integration configuration is active. Default value is false. */
    on?: boolean;
    /** The global integration settings, as specified by the <code>formVariables</code> in the <code>manifest.json</code> for this integration. */
    config: FormVariableConfig;
    /** Tags to associate with the integration */
    tags?: (string)[];
    /** Name to identify the integration */
    name?: string;
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The integration key, either `redis` or `dynamodb` */
    integrationKey: string;
  }) => Promise<BigSegmentStoreIntegration>;

  /**
   * Get a big segment store integration by ID.
   */
  getBigSegmentStoreIntegration: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The integration key, either `redis` or `dynamodb` */
    integrationKey: string;
    /** The integration ID */
    integrationId: string;
  }) => Promise<BigSegmentStoreIntegration>;

  /**
   * Update a big segment store integration. Updating a big segment store requires a [JSON Patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).
   */
  patchBigSegmentStoreIntegration: (input: {
    body: JsonPatch;
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The integration key, either `redis` or `dynamodb` */
    integrationKey: string;
    /** The integration ID */
    integrationId: string;
  }) => Promise<BigSegmentStoreIntegration>;

  /**
   * Delete a persistent store integration. Each integration uses either Redis or DynamoDB.
   */
  deleteBigSegmentStoreIntegration: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The integration key, either `redis` or `dynamodb` */
    integrationKey: string;
    /** The integration ID */
    integrationId: string;
  }) => Promise<undefined>;

  /**
   * List all delivery configurations.
   */
  getIntegrationDeliveryConfigurations: () => Promise<IntegrationDeliveryConfigurationCollection>;

  /**
   * Get delivery configurations by environment.
   */
  getIntegrationDeliveryConfigurationByEnvironment: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
  }) => Promise<IntegrationDeliveryConfigurationCollection>;

  /**
   * Create a delivery configuration.
   */
  createIntegrationDeliveryConfiguration: (input: {
    /** Whether the integration configuration is active. Default value is false. */
    on?: boolean;
    /** The global integration settings, as specified by the <code>formVariables</code> in the <code>manifest.json</code> for this integration. */
    config: FormVariableConfig;
    /** Tags to associate with the integration */
    tags?: (string)[];
    /** Name to identify the integration */
    name?: string;
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The integration key */
    integrationKey: string;
  }) => Promise<IntegrationDeliveryConfiguration>;

  /**
   * Get delivery configuration by ID.
   */
  getIntegrationDeliveryConfigurationById: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The integration key */
    integrationKey: string;
    /** The configuration ID */
    id: string;
  }) => Promise<IntegrationDeliveryConfiguration>;

  /**
   * Update an integration delivery configuration. Updating an integration delivery configuration uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).
   */
  patchIntegrationDeliveryConfiguration: (input: {
    body: JsonPatch;
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The integration key */
    integrationKey: string;
    /** The configuration ID */
    id: string;
  }) => Promise<IntegrationDeliveryConfiguration>;

  /**
   * Delete a delivery configuration.
   */
  deleteIntegrationDeliveryConfiguration: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The integration key */
    integrationKey: string;
    /** The configuration ID */
    id: string;
  }) => Promise<undefined>;

  /**
   * Validate the saved delivery configuration, using the `validationRequest` in the integration's `manifest.json` file.
   */
  validateIntegrationDeliveryConfiguration: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The integration key */
    integrationKey: string;
    /** The configuration ID */
    id: string;
  }) => Promise<IntegrationDeliveryConfigurationResponse>;

  /**
   * List all flag import configurations.
   */
  getFlagImportConfigurations: () => Promise<FlagImportIntegrationCollection>;

  /**
   * Create a new flag import configuration. The `integrationKey` path parameter identifies the feature management system from which the import occurs, for example, `split`. The `config` object in the request body schema is described by the global integration settings, as specified by the <code>formVariables</code> in the <code>manifest.json</code> for this integration. It varies slightly based on the `integrationKey`.
   */
  createFlagImportConfiguration: (input: {
    /** The global configuration settings, as specified by the <code>formVariables</code> in the <code>manifest.json</code> for this configuration. */
    config: FormVariableConfig;
    /** Tags to associate with the configuration */
    tags?: (string)[];
    /** Name to identify the configuration */
    name?: string;
    /** The project key */
    projectKey: string;
    /** The integration key */
    integrationKey: string;
  }) => Promise<FlagImportIntegration>;

  /**
   * Get a single flag import configuration by ID. The `integrationKey` path parameter identifies the feature management system from which the import occurs, for example, `split`.
   */
  getFlagImportConfiguration: (input: {
    /** The project key */
    projectKey: string;
    /** The integration key, for example, `split` */
    integrationKey: string;
    /** The integration ID */
    integrationId: string;
  }) => Promise<FlagImportIntegration>;

  /**
   * Updating a flag import configuration uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).<br/><br/>To add an element to the import configuration fields that are arrays, set the `path` to the name of the field and then append `/<array index>`. Use `/0` to add to the beginning of the array. Use `/-` to add to the end of the array.<br/><br/>You can update the `config`, `tags`, and `name` of the flag import configuration.
   */
  patchFlagImportConfiguration: (input: {
    body: JsonPatch;
    /** The project key */
    projectKey: string;
    /** The integration key */
    integrationKey: string;
    /** The integration ID */
    integrationId: string;
  }) => Promise<FlagImportIntegration>;

  /**
   * Delete a flag import configuration by ID. The `integrationKey` path parameter identifies the feature management system from which the import occurs, for example, `split`.
   */
  deleteFlagImportConfiguration: (input: {
    /** The project key */
    projectKey: string;
    /** The integration key */
    integrationKey: string;
    /** The integration ID */
    integrationId: string;
  }) => Promise<undefined>;

  /**
   * Trigger a single flag import run for an existing flag import configuration. The `integrationKey` path parameter identifies the feature management system from which the import occurs, for example, `split`.
   */
  triggerFlagImportJob: (input: {
    /** The project key */
    projectKey: string;
    /** The integration key */
    integrationKey: string;
    /** The integration ID */
    integrationId: string;
  }) => Promise<undefined>;

  /**
   * Get all integration configurations with the specified integration key. (Excludes [persistent store](https://launchdarkly.com/docs/api/persistent-store-integrations-beta) and [flag import configurations](https://launchdarkly.com/docs/api/flag-import-configurations-beta).).
   */
  getAllIntegrationConfigurations: (input: {
    /** Integration key */
    integrationKey: string;
  }) => Promise<IntegrationConfigurationCollectionRep>;

  /**
   * Create a new integration configuration. (Excludes [persistent store](https://launchdarkly.com/docs/api/persistent-store-integrations-beta) and [flag import configurations](https://launchdarkly.com/docs/api/flag-import-configurations-beta).)
   */
  createIntegrationConfiguration: (input: {
    /** The name of the integration configuration */
    name: string;
    /** Whether the integration configuration is enabled. If omitted, defaults to true */
    enabled?: boolean;
    /** Tags for the integration */
    tags?: (string)[];
    /** The unique set of fields required to configure the integration. Refer to the <code>formVariables</code> field in the corresponding <code>manifest.json</code> at https://github.com/launchdarkly/integration-framework/tree/main/integrations for a full list of fields for the integration you wish to configure. */
    configValues: { [key: string]: unknown };
    /** The capability configuration for the integration */
    capabilityConfig?: CapabilityConfigPost;
    /** The integration key */
    integrationKey: string;
  }) => Promise<IntegrationConfigurationsRep>;

  /**
   * Get integration configuration with the specified ID. (Excludes [persistent store](https://launchdarkly.com/docs/api/persistent-store-integrations-beta) and [flag import configurations](https://launchdarkly.com/docs/api/flag-import-configurations-beta).)
   */
  getIntegrationConfiguration: (input: {
    /** Integration configuration ID */
    integrationConfigurationId: string;
  }) => Promise<IntegrationConfigurationsRep>;

  /**
   * Update an integration configuration. Updating an integration configuration uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).
   */
  updateIntegrationConfiguration: (input: {
    body: JsonPatch;
    /** The ID of the integration configuration */
    integrationConfigurationId: string;
  }) => Promise<IntegrationConfigurationsRep>;

  /**
   * Delete an integration configuration by ID. (Excludes [persistent store](https://launchdarkly.com/docs/api/persistent-store-integrations-beta) and [flag import configurations](https://launchdarkly.com/docs/api/flag-import-configurations-beta).)
   */
  deleteIntegrationConfiguration: (input: {
    /** The ID of the integration configuration to be deleted */
    integrationConfigurationId: string;
  }) => Promise<undefined>;

  /**
   * Get all audit log subscriptions associated with a given integration.
   */
  getSubscriptions: (input: {
    /** The integration key */
    integrationKey: string;
  }) => Promise<Integrations>;

  /**
   * Create an audit log subscription.<br /><br />For each subscription, you must specify the set of resources you wish to subscribe to audit log notifications for. You can describe these resources using a custom role policy. To learn more, read [Custom role concepts](https://launchdarkly.com/docs/home/account/role-concepts).
   */
  createSubscription: (input: {
    /** A human-friendly name for your audit log subscription. */
    name: string;
    /** The set of resources you wish to subscribe to audit log notifications for. */
    statements?: StatementPostList;
    /** Whether or not you want your subscription to actively send events. */
    on?: boolean;
    /** An array of tags for this subscription. */
    tags?: (string)[];
    /** The unique set of fields required to configure an audit log subscription integration of this type. Refer to the <code>formVariables</code> field in the corresponding <code>manifest.json</code> at https://github.com/launchdarkly/integration-framework/tree/main/integrations for a full list of fields for the integration you wish to configure. */
    config: { [key: string]: unknown };
    /** Slack webhook receiver URL. Only necessary for legacy Slack webhook integrations. */
    url?: string;
    /** Datadog API key. Only necessary for legacy Datadog webhook integrations. */
    apiKey?: string;
    /** The integration key */
    integrationKey: string;
  }) => Promise<Integration>;

  /**
   * Get an audit log subscription by ID.
   */
  getSubscriptionById: (input: {
    /** The integration key */
    integrationKey: string;
    /** The subscription ID */
    id: string;
  }) => Promise<Integration>;

  /**
   * Update an audit log subscription configuration. Updating an audit log subscription uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).
   */
  updateSubscription: (input: {
    body: JsonPatch;
    /** The integration key */
    integrationKey: string;
    /** The ID of the audit log subscription */
    id: string;
  }) => Promise<Integration>;

  /**
   * Delete an audit log subscription.
   */
  deleteSubscription: (input: {
    /** The integration key */
    integrationKey: string;
    /** The subscription ID */
    id: string;
  }) => Promise<undefined>;

  /**
   * Return a list of account members.  By default, this returns the first 20 members. Page through this list with the `limit` parameter and by following the `first`, `prev`, `next`, and `last` links in the returned `_links` field. These links are not present if the pages they refer to don't exist. For example, the `first` and `prev` links will be missing from the response on the first page.  ### Filtering members  LaunchDarkly supports the following fields for filters:  - `query` is a string that matches against the members' emails and names. It is not case sensitive. - `role` is a `|` separated list of roles and custom roles. It filters the list to members who have any of the roles in the list. For the purposes of this filtering, `Owner` counts as `Admin`. - `id` is a `|` separated list of member IDs. It filters the list to members who match any of the IDs in the list. - `email` is a `|` separated list of member emails. It filters the list to members who match any of the emails in the list. - `team` is a string that matches against the key of the teams the members belong to. It is not case sensitive. - `noteam` is a boolean that filters the list of members who are not on a team if true and members on a team if false. - `lastSeen` is a JSON object in one of the following formats:   - `{"never": true}` - Members that have never been active, such as those who have not accepted their invitation to LaunchDarkly, or have not logged in after being provisioned via SCIM.   - `{"noData": true}` - Members that have not been active since LaunchDarkly began recording last seen timestamps.   - `{"before": 1608672063611}` - Members that have not been active since the provided value, which should be a timestamp in Unix epoch milliseconds. - `accessCheck` is a string that represents a specific action on a specific resource and is in the format `<ActionSpecifier>:<ResourceSpecifier>`. It filters the list to members who have the ability to perform that action on that resource. Note: `accessCheck` is only supported in API version `20220603` and earlier. To learn more, read [Versioning](https://launchdarkly.com/docs/api#versioning).   - For example, the filter `accessCheck:createApprovalRequest:proj/default:env/test:flag/alternate-page` matches members with the ability to create an approval request for the `alternate-page` flag in the `test` environment of the `default` project.   - Wildcard and tag filters are not supported when filtering for access.  For example, the filter `query:abc,role:admin|customrole` matches members with the string `abc` in their email or name, ignoring case, who also are either an `Owner` or `Admin` or have the custom role `customrole`.  ### Sorting members  LaunchDarkly supports two fields for sorting: `displayName` and `lastSeen`:  - `displayName` sorts by first + last name, using the member's email if no name is set. - `lastSeen` sorts by the `_lastSeen` property. LaunchDarkly considers members that have never been seen or have no data the oldest.  ### Expanding the members response LaunchDarkly supports two fields for expanding the "List members" response. By default, these fields are **not** included in the response.  To expand the response, append the `expand` query parameter and add a comma-separated list with any of the following fields:  * `customRoles` includes a list of the roles that you have assigned to the member. * `roleAttributes` includes a list of the role attributes that you have assigned to the member.  For example, `expand=roleAttributes` includes `roleAttributes` field in the response. 
   */
  getMembers: (input: {
    /** The number of members to return in the response. Defaults to 20. */
    limit?: number;
    /** Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
    /** A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above. */
    filter?: string;
    /** A comma-separated list of properties that can reveal additional information in the response. */
    expand?: string;
    /** A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order. */
    sort?: string;
  }) => Promise<Members>;

  /**
   * Invite one or more new members to join an account. Each member is sent an invitation. Members with Admin or Owner roles may create new members, as well as anyone with a `createMember` permission for "member/\*". If a member cannot be invited, the entire request is rejected and no members are invited from that request.  Each member _must_ have an `email` field and either a `role` or a `customRoles` field. If any of the fields are not populated correctly, the request is rejected with the reason specified in the "message" field of the response.  Valid base role names that you can provide for the `role` field include `reader`, `writer`, `admin`, `owner/admin`, and `no_access`. To learn more about base roles, read [Organization roles](https://launchdarkly.com/docs/home/account/roles/organization-roles).  If you are using the `customRoles` field instead, you can provide the key for any role that you have created, or for any preset [organization role](https://launchdarkly.com/docs/home/account/roles/organization-roles) or [project role](https://launchdarkly.com/docs/home/account/roles/project-roles) provided by LaunchDarkly. Some preset roles additionally require that you specify `roleAttributes`. To learn more, read [Using role scope](https://launchdarkly.com/docs/home/account/roles/role-scope).  Requests to create account members will not work if SCIM is enabled for the account.  _No more than 50 members may be created per request._  A request may also fail because of conflicts with existing members. These conflicts are reported using the additional `code` and `invalid_emails` response fields with the following possible values for `code`:  - **email_already_exists_in_account**: A member with this email address already exists in this account. - **email_taken_in_different_account**: A member with this email address exists in another account. - **duplicate_email**s: This request contains two or more members with the same email address.  A request that fails for one of the above reasons returns an HTTP response code of 400 (Bad Request). 
   */
  postMembers: (input: {
    body: NewMemberFormListPost;
  }) => Promise<Members>;

  /**
   * > ### Full use of this API resource is an Enterprise feature > > The ability to perform a partial update to multiple members is available to customers on an Enterprise plan. If you are on another plan, you can update members individually. To learn more, [read about our pricing](https://launchdarkly.com/pricing/). To upgrade your plan, [contact Sales](https://launchdarkly.com/contact-sales/).  Perform a partial update to multiple members. Updating members uses the semantic patch format.  To make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).  ### Instructions  Semantic patch requests support the following `kind` instructions for updating members.  <details> <summary>Click to expand instructions for <strong>updating members</strong></summary>  #### replaceMembersRoles  Replaces the roles of the specified members. This also removes all custom roles assigned to the specified members.  ##### Parameters  - `value`: The new role. Must be a valid [base role](https://launchdarkly.com/docs/home/getting-started/vocabulary#base-role). To learn more, read [Roles](https://launchdarkly.com/docs/home/account/roles). - `memberIDs`: List of member IDs.  Here's an example:  ```json {   "instructions": [{     "kind": "replaceMembersRoles",     "value": "reader",     "memberIDs": [       "1234a56b7c89d012345e678f",       "507f1f77bcf86cd799439011"     ]   }] } ```  #### replaceAllMembersRoles  Replaces the roles of all members. This also removes all custom roles assigned to the specified members.  Members that match any of the filters are **excluded** from the update.  ##### Parameters  - `value`: The new role. Must be a valid [base role](https://launchdarkly.com/docs/home/getting-started/vocabulary#base-role). To learn more, read [Roles](https://launchdarkly.com/docs/home/account/roles). - `filterLastSeen`: (Optional) A JSON object with one of the following formats:   - `{"never": true}` - Members that have never been active, such as those who have not accepted their invitation to LaunchDarkly, or have not logged in after being provisioned via SCIM.   - `{"noData": true}` - Members that have not been active since LaunchDarkly began recording last seen timestamps.   - `{"before": 1608672063611}` - Members that have not been active since the provided value, which should be a timestamp in Unix epoch milliseconds. - `filterQuery`: (Optional) A string that matches against the members' emails and names. It is not case sensitive. - `filterRoles`: (Optional) A `|` separated list of roles and custom roles. For the purposes of this filtering, `Owner` counts as `Admin`. - `filterTeamKey`: (Optional) A string that matches against the key of the team the members belong to. It is not case sensitive. - `ignoredMemberIDs`: (Optional) A list of member IDs.  Here's an example:  ```json {   "instructions": [{     "kind": "replaceAllMembersRoles",     "value": "reader",     "filterLastSeen": { "never": true }   }] } ```  #### replaceMembersCustomRoles  Replaces the custom roles of the specified members.  ##### Parameters  - `values`: List of new custom roles. Must be a valid custom role key or ID. - `memberIDs`: List of member IDs.  Here's an example:  ```json {   "instructions": [{     "kind": "replaceMembersCustomRoles",     "values": [ "example-custom-role" ],     "memberIDs": [       "1234a56b7c89d012345e678f",       "507f1f77bcf86cd799439011"     ]   }] } ```  #### replaceAllMembersCustomRoles  Replaces the custom roles of all members. Members that match any of the filters are **excluded** from the update.  ##### Parameters  - `values`: List of new roles. Must be a valid custom role key or ID. - `filterLastSeen`: (Optional) A JSON object with one of the following formats:   - `{"never": true}` - Members that have never been active, such as those who have not accepted their invitation to LaunchDarkly, or have not logged in after being provisioned via SCIM.   - `{"noData": true}` - Members that have not been active since LaunchDarkly began recording last seen timestamps.   - `{"before": 1608672063611}` - Members that have not been active since the provided value, which should be a timestamp in Unix epoch milliseconds. - `filterQuery`: (Optional) A string that matches against the members' emails and names. It is not case sensitive. - `filterRoles`: (Optional) A `|` separated list of roles and custom roles. For the purposes of this filtering, `Owner` counts as `Admin`. - `filterTeamKey`: (Optional) A string that matches against the key of the team the members belong to. It is not case sensitive. - `ignoredMemberIDs`: (Optional) A list of member IDs.  Here's an example:  ```json {   "instructions": [{     "kind": "replaceAllMembersCustomRoles",     "values": [ "example-custom-role" ],     "filterLastSeen": { "never": true }   }] } ```  #### replaceMembersRoleAttributes  Replaces the role attributes of the specified members.  ##### Parameters  - `value`: Map of role attribute keys to lists of values. - `memberIDs`: List of member IDs.  Here's an example:  ```json {   "instructions": [{     "kind": "replaceMembersRoleAttributes",     "value": {       "myRoleProjectKey": ["mobile", "web"],       "myRoleEnvironmentKey": ["production"]     },     "memberIDs": [       "1234a56b7c89d012345e678f",       "507f1f77bcf86cd799439011"     ]   }] } ```  </details> 
   */
  patchMembers: (input: {
    /** Optional comment describing the update */
    comment?: string;
    /** The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require additional parameters as part of this object. */
    instructions: Instructions;
  }) => Promise<BulkEditMembersRep>;

  /**
   * Get a single account member by member ID.  `me` is a reserved value for the `id` parameter that returns the caller's member information.  ### Expanding the member response LaunchDarkly supports the following fields for expanding the "Get member" response. By default, these fields are **not** included in the response.  To expand the response, append the `expand` query parameter and add a comma-separated list with any of the following fields:  * `customRoles` includes details on each custom role assigned to the member, including the role key, name, and ID. * `roleAttributes` includes a list of the role attributes that you have assigned to the member.  For example, `expand=customRoles,roleAttributes` includes both the `customRolesInfo` and `roleAttributes` fields in the response. 
   */
  getMember: (input: {
    /** The member ID */
    id: string;
    /** A comma-separated list of properties that can reveal additional information in the response. */
    expand?: string;
  }) => Promise<Member>;

  /**
   *  Update a single account member. Updating a member uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).  To update fields in the account member object that are arrays, set the `path` to the name of the field and then append `/<array index>`. Use `/0` to add to the beginning of the array. Use `/-` to add to the end of the array. For example, to add a new custom role to a member, use the following request body:  ```   [     {       "op": "add",       "path": "/customRoles/0",       "value": "some-role-id"     }   ] ```  You can update only an account member's role or custom role using a JSON patch. Members can update their own names and email addresses though the LaunchDarkly UI.  When SAML SSO or SCIM is enabled for the account, account members are managed in the Identity Provider (IdP). Requests to update account members will succeed, but the IdP will override the update shortly afterwards. 
   */
  patchMember: (input: {
    body: JsonPatch;
    /** The member ID */
    id: string;
  }) => Promise<Member>;

  /**
   * Delete a single account member by ID. Requests to delete account members will not work if SCIM is enabled for the account.
   */
  deleteMember: (input: {
    /** The member ID */
    id: string;
  }) => Promise<undefined>;

  /**
   * Add one member to one or more teams.
   */
  postMemberTeams: (input: {
    /** List of team keys */
    teamKeys: (string)[];
    /** The member ID */
    id: string;
  }) => Promise<Member>;

  /**
   * Get a list of all metrics for the specified project.  ### Filtering metrics  The `filter` parameter supports the following operators: `contains`, `equals`, `anyOf`.  #### Supported fields and operators  You can only filter certain fields in metrics when using the `filter` parameter. Additionally, you can only filter some fields with certain operators.  When you search for metrics, the `filter` parameter supports the following fields and operators:  |<div style="width:120px">Field</div> |Description |Supported operators | |---|---|---| | `dataSourceKeys` | The data source that provides events for this metric (for example, "launchdarkly-hosted"). | `anyOf`, `notEquals` | | `eventKeys` | The metric event key. | `anyOf` | | `eventKind` | The metric event kind. One of `custom`, `pageview`, `click`. | `equals` | | `hasConnections` | Whether the metric has connections to experiments or guarded rollouts. One of `true`, `false`. | `equals` | | `isNumeric` | Whether the metric is numeric. One of `true`, `false`. | `equals` | | `maintainerIds` | A comma-separated list of metric maintainer IDs. | `anyOf` | | `maintainerTeamKey` | The metric maintainer team key. | `equals` | | `metricUsedIn` | Filter by where the metric is used. One of `experiments`, `guarded_rollouts`, `any`, `none`. | `equals` | | `query` | A "fuzzy" search across metric key and name. Supply a string or list of strings to the operator. | `equals` | | `tags` | The metric tags. | `contains` | | `unitAggregationType` | The metric's unit aggregation type. One of `sum`, `average`. | `equals` | | `versionIds` | The metric version number. | `anyOf` | | `view` | The view used to restrict access to the metric. | `equals` |  For example, the filter `?filter=tags contains ["tag1", "tag2", "tag3"]` matches metrics that have all three tags.  The documented values for `filter` query parameters are prior to URL encoding. For example, the `[` in `?filter=tags contains ["tag1", "tag2", "tag3"]` must be encoded to `%5B`.  ### Expanding the metric list response  LaunchDarkly supports expanding the "List metrics" response. By default, the expandable field is **not** included in the response.  To expand the response, append the `expand` query parameter and add the following supported field:  - `experimentCount` includes the number of experiments from the specific project that use the metric  For example, `expand=experimentCount` includes the `experimentCount` field for each metric in the response. 
   */
  getMetrics: (input: {
    /** The project key */
    projectKey: string;
    /** A comma-separated list of properties that can reveal additional information in the response. */
    expand?: string;
    /** The number of metrics to return in the response. Defaults to 20. Maximum limit is 50. */
    limit?: number;
    /** Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items. */
    offset?: number;
    /** A field to sort the items by. Prefix field by a dash ( - ) to sort in descending order. This endpoint supports sorting by `createdAt` or `name`. */
    sort?: string;
    /** A comma-separated list of filters. This endpoint accepts filtering by `query`, `tags`, `eventKind`, `isNumeric`, `unitAggregationType`, `hasConnections`, `maintainerIds`, `maintainerTeamKey`, `view`, `dataSourceKeys`, `metricUsedIn`, `eventKeys`, and `versionIds`. To learn more about the filter syntax, read the 'Filtering metrics' section above. */
    filter?: string;
  }) => Promise<MetricCollectionRep>;

  /**
   * Create a new metric in the specified project. The expected `POST` body differs depending on the specified `kind` property.
   */
  postMetric: (input: {
    /** A unique key to reference the metric */
    key: string;
    /** A human-friendly name for the metric */
    name?: string;
    /** Description of the metric */
    description?: string;
    /** The kind of event your metric will track */
    kind: "pageview" | "click" | "custom" | "trace";
    /** One or more CSS selectors. Required for click metrics only. */
    selector?: string;
    /** One or more target URLs. Required for click and pageview metrics only. */
    urls?: (UrlPost)[];
    /** Whether to track numeric changes in value against a baseline (<code>true</code>) or to track a conversion when an end user takes an action (<code>false</code>). Required for custom and trace metrics only. */
    isNumeric?: boolean;
    /** The unit of measure. Applicable for numeric custom and trace metrics only. */
    unit?: string;
    /** The event key to use in your code. Required for custom conversion/binary and custom numeric metrics only. */
    eventKey?: string;
    /** Success criteria. Required for custom and trace numeric metrics, optional for custom and trace conversion metrics. */
    successCriteria?: "HigherThanBaseline" | "LowerThanBaseline";
    /** Tags for the metric */
    tags?: (string)[];
    /** Deprecated, use <code>analysisUnits</code> instead. */
    randomizationUnits?: (string)[];
    /** An array of analysis units allowed for this metric. */
    analysisUnits?: (string)[];
    /** The ID of the member who maintains this metric */
    maintainerId?: string;
    /** The method by which multiple unit event values are aggregated */
    unitAggregationType?: "average" | "sum";
    /** The method for analyzing metric events */
    analysisType?: string;
    /** The percentile for the analysis method. An integer denoting the target percentile between 0 and 100. Required when <code>analysisType</code> is <code>percentile</code>. */
    percentileValue?: number;
    eventDefault?: MetricEventDefaultRep;
    dataSource?: MetricDataSourceRefRep;
    /** Filters for the metric to exclude certain events from being included. This is only supported for custom metrics. */
    filters?: EventFilter;
    /** Not yet implemented - The start of the measurement window, in milliseconds relative to the unit's first exposure to a flag variation */
    windowStartOffset?: number;
    /** Not yet implemented - The end of the measurement window, in milliseconds relative to the unit's first exposure to a flag variation */
    windowEndOffset?: number;
    /** Lower winsorization percentile, expressed as a percent in the open interval (0, 100). When both bounds are set, defines a two-sided clamp range. Otherwise lower-only winsorization. */
    winsorLowerPercentile?: number;
    /** Upper winsorization percentile, expressed as a percent in the open interval (0, 100). When both bounds are set, must be greater than winsorLowerPercentile. */
    winsorUpperPercentile?: number;
    /** When true, the percentile bound calculation excludes imputed zeros. Only meaningful when at least one bound is set and the metric includes units that didn't send events. */
    winsorExcludeImputed?: boolean;
    /** The trace query to use for the metric. Required for trace metrics. */
    traceQuery?: string;
    /** The location in the trace to use for numeric values. Required for numeric trace metrics. */
    traceValueLocation?: string;
    /** The project key */
    projectKey: string;
  }) => Promise<MetricRep>;

  /**
   * Get information for a single metric from the specific project.  ### Expanding the metric response LaunchDarkly supports four fields for expanding the "Get metric" response. By default, these fields are **not** included in the response.  To expand the response, append the `expand` query parameter and add a comma-separated list with any of the following fields:  - `experiments` includes all experiments from the specific project that use the metric - `experimentCount` includes the number of experiments from the specific project that use the metric - `metricGroups` includes all metric groups from the specific project that use the metric - `metricGroupCount` includes the number of metric groups from the specific project that use the metric  For example, `expand=experiments` includes the `experiments` field in the response. 
   */
  getMetric: (input: {
    /** The project key */
    projectKey: string;
    /** The metric key */
    metricKey: string;
    /** A comma-separated list of properties that can reveal additional information in the response. Supported fields are `experiments`, `experimentCount`, `metricGroups`, `metricGroupCount`, `eventSources`, `guardedRollouts`, `guardedRolloutCount`, `lastUsedInExperiment`, and `lastUsedInGuardedRollout`. */
    expand?: string;
    /** The specific version ID of the metric */
    versionId?: string;
  }) => Promise<MetricRep>;

  /**
   * Patch a metric by key. Updating a metric uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).
   */
  patchMetric: (input: {
    body: JsonPatch;
    /** The project key */
    projectKey: string;
    /** The metric key */
    metricKey: string;
  }) => Promise<MetricRep>;

  /**
   * Delete a metric by key.
   */
  deleteMetric: (input: {
    /** The project key */
    projectKey: string;
    /** The metric key */
    metricKey: string;
  }) => Promise<undefined>;

  /**
   * Get all OAuth 2.0 clients registered by your account.
   */
  getOAuthClients: () => Promise<ClientCollection>;

  /**
   * Create (register) a LaunchDarkly OAuth2 client. OAuth2 clients allow you to build custom integrations using LaunchDarkly as your identity provider.
   */
  createOAuth2Client: (input: {
    /** The name of your new LaunchDarkly OAuth 2.0 client. */
    name?: string;
    /** The redirect URI for your new OAuth 2.0 application. This should be an absolute URL conforming with the standard HTTPS protocol. */
    redirectUri?: string;
    /** Description of your OAuth 2.0 client. */
    description?: string;
  }) => Promise<Client>;

  /**
   * Get a registered OAuth 2.0 client by unique client ID.
   */
  getOAuthClientById: (input: {
    /** The client ID */
    clientId: string;
  }) => Promise<Client>;

  /**
   * Patch an existing OAuth 2.0 client by client ID. Updating an OAuth2 client uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates). Only `name`, `description`, and `redirectUri` may be patched.
   */
  patchOAuthClient: (input: {
    body: JsonPatch;
    /** The client ID */
    clientId: string;
  }) => Promise<Client>;

  /**
   * Delete an existing OAuth 2.0 client by unique client ID.
   */
  deleteOAuthClient: (input: {
    /** The client ID */
    clientId: string;
  }) => Promise<undefined>;

  /**
   * Get the latest version of the OpenAPI specification for LaunchDarkly's API in JSON format. In the sandbox, click 'Play' and enter any string in the 'Authorization' field to test this endpoint.
   */
  getOpenapiSpec: () => Promise<undefined>;

  /**
   * Return a list of projects.  By default, this returns the first 20 projects. Page through this list with the `limit` parameter and by following the `first`, `prev`, `next`, and `last` links in the `_links` field that returns. If those links do not appear, the pages they refer to don't exist. For example, the `first` and `prev` links will be missing from the response on the first page, because there is no previous page and you cannot return to the first page when you are already on the first page.  ### Filtering projects  LaunchDarkly supports three fields for filters: - `query` is a string that matches against the projects' names and keys. It is not case sensitive. - `tags` is a `+`-separated list of project tags. It filters the list of projects that have all of the tags in the list. - `keys` is a `|` separated list of project keys. It filters the list to projects that have any of the keys in the list.  For example, the filter `filter=query:abc,tags:tag-1+tag-2` matches projects with the string `abc` in their name or key and also are tagged with `tag-1` and `tag-2`. The filter is not case-sensitive.  The documented values for `filter` query parameters are prior to URL encoding. For example, the `+` in `filter=tags:tag-1+tag-2` must be encoded to `%2B`.  ### Sorting projects  LaunchDarkly supports two fields for sorting: - `name` sorts by project name. - `createdOn` sorts by the creation date of the project.  For example, `sort=name` sorts the response by project name in ascending order.  ### Expanding the projects response  LaunchDarkly supports one field for expanding the "List projects" response. By default, these fields are **not** included in the response.  To expand the response, append the `expand` query parameter and add a comma-separated list with the `environments` field.  * `environments` includes a paginated list of the project environments.  For example, `expand=environments` includes the `environments` field for each project in the response. 
   */
  getProjects: (input: {
    /** The number of projects to return in the response. Defaults to 20. */
    limit?: number;
    /** Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items. */
    offset?: number;
    /** A comma-separated list of filters. Each filter is constructed as `field:value`. */
    filter?: string;
    /** A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order. */
    sort?: string;
    /** A comma-separated list of properties that can reveal additional information in the response. */
    expand?: string;
  }) => Promise<Projects>;

  /**
   * Create a new project with the given key and name. Project keys must be unique within an account.
   */
  postProject: (input: {
    /** A human-friendly name for the project. */
    name: string;
    /** A unique key used to reference the project in your code. */
    key: string;
    /** Whether or not flags created in this project are made available to the client-side JavaScript SDK by default. */
    includeInSnippetByDefault?: boolean;
    /** Controls which client-side SDKs can use new flags by default. */
    defaultClientSideAvailability?: DefaultClientSideAvailabilityPost;
    /** Tags for the project */
    tags?: (string)[];
    /** Creates the provided environments for this project. If omitted default environments will be created instead. */
    environments?: (EnvironmentPost)[];
    /** The flag key convention for this project. Omit this field if you don't want to enforce any conventions for flag keys. */
    namingConvention?: NamingConvention;
  }) => Promise<ProjectRep>;

  /**
   * Get a single project by key.  ### Expanding the project response  LaunchDarkly supports one field for expanding the "Get project" response. By default, these fields are **not** included in the response.  To expand the response, append the `expand` query parameter and add a comma-separated list with any of the following fields: * `environments` includes a paginated list of the project environments.  For example, `expand=environments` includes the `environments` field for the project in the response. 
   */
  getProject: (input: {
    /** The project key. */
    projectKey: string;
    /** A comma-separated list of properties that can reveal additional information in the response. */
    expand?: string;
  }) => Promise<Project>;

  /**
   * Update a project. Updating a project uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).<br/><br/>To add an element to the project fields that are arrays, set the `path` to the name of the field and then append `/<array index>`. Use `/0` to add to the beginning of the array. Use `/-` to add to the end of the array. For example, `"path": "/tags/0"` adds a tag.<br/><br/>Note that `tags` are always deduplicated and returned in alphabetical order, regardless of the array index used in the patch path.
   */
  patchProject: (input: {
    body: JsonPatch;
    /** The project key */
    projectKey: string;
  }) => Promise<ProjectRep>;

  /**
   * Delete a project by key. Use this endpoint with caution. Deleting a project will delete all associated environments and feature flags. You cannot delete the last project in an account.
   */
  deleteProject: (input: {
    /** The project key */
    projectKey: string;
  }) => Promise<undefined>;

  /**
   * Get all context kinds for a given project.
   */
  getContextKindsByProjectKey: (input: {
    /** The project key */
    projectKey: string;
  }) => Promise<ContextKindsCollectionRep>;

  /**
   * Create or update a context kind by key. Only the included fields will be updated.
   */
  putContextKind: (input: {
    /** The context kind name */
    name: string;
    /** The context kind description */
    description?: string;
    /** Alias for archived. */
    hideInTargeting?: boolean;
    /** Whether the context kind is archived. Archived context kinds are unavailable for targeting. */
    archived?: boolean;
    /** The context kind version. If not specified when the context kind is created, defaults to 1. */
    version?: number;
    /** The project key */
    projectKey: string;
    /** The context kind key */
    key: string;
  }) => Promise<UpsertResponseRep>;

  /**
   * Return a list of environments for the specified project.  By default, this returns the first 20 environments. Page through this list with the `limit` parameter and by following the `first`, `prev`, `next`, and `last` links in the `_links` field that returns. If those links do not appear, the pages they refer to don't exist. For example, the `first` and `prev` links will be missing from the response on the first page, because there is no previous page and you cannot return to the first page when you are already on the first page.  ### Filtering environments  LaunchDarkly supports two fields for filters: - `query` is a string that matches against the environments' names and keys. It is not case sensitive. - `tags` is a `+`-separated list of environment tags. It filters the list of environments that have all of the tags in the list.  For example, the filter `filter=query:abc,tags:tag-1+tag-2` matches environments with the string `abc` in their name or key and also are tagged with `tag-1` and `tag-2`. The filter is not case-sensitive.  The documented values for `filter` query parameters are prior to URL encoding. For example, the `+` in `filter=tags:tag-1+tag-2` must be encoded to `%2B`.  ### Sorting environments  LaunchDarkly supports the following fields for sorting:  - `createdOn` sorts by the creation date of the environment. - `critical` sorts by whether the environments are marked as critical. - `name` sorts by environment name.  For example, `sort=name` sorts the response by environment name in ascending order. 
   */
  getEnvironmentsByProject: (input: {
    /** The project key */
    projectKey: string;
    /** The number of environments to return in the response. Defaults to 20. */
    limit?: number;
    /** Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
    /** A comma-separated list of filters. Each filter is of the form `field:value`. */
    filter?: string;
    /** A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order. */
    sort?: string;
  }) => Promise<Environments>;

  /**
   * > ### Approval settings > > You cannot configure approval settings when you create a new environment. Use [Update environment](https://launchdarkly.com/docs/api/environments/patch-environment) to update approval settings. > > The `approvalSettings` and `resourceApprovalSettings` keys are only returned when the [approvals](https://launchdarkly.com/docs/home/releases/approvals/) feature is enabled.  Create a new environment in a specified project with a given name, key, swatch color, and default TTL. 
   */
  postEnvironment: (input: {
    /** A human-friendly name for the new environment */
    name: string;
    /** A project-unique key for the new environment */
    key: string;
    /** A color to indicate this environment in the UI */
    color: string;
    /** The default time (in minutes) that the PHP SDK can cache feature flag rules locally */
    defaultTtl?: number;
    /** Ensures that one end user of the client-side SDK cannot inspect the variations for another end user */
    secureMode?: boolean;
    /** Enables tracking detailed information for new flags by default */
    defaultTrackEvents?: boolean;
    /** Requires confirmation for all flag and segment changes via the UI in this environment */
    confirmChanges?: boolean;
    /** Requires comments for all flag and segment changes via the UI in this environment */
    requireComments?: boolean;
    /** Tags to apply to the new environment */
    tags?: (string)[];
    /** Indicates that the new environment created will be cloned from the provided source environment */
    source?: SourceEnv;
    /** Whether the environment is critical */
    critical?: boolean;
    /** The project key */
    projectKey: string;
  }) => Promise<Environment>;

  /**
   * > ### Approval settings > > The `approvalSettings` and `resourceApprovalSettings` keys are only returned when the [approvals](https://launchdarkly.com/docs/home/releases/approvals/) feature is enabled.  Get an environment given a project and key. 
   */
  getEnvironment: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
  }) => Promise<Environment>;

  /**
   *  Update an environment. Updating an environment uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).  To update fields in the environment object that are arrays, set the `path` to the name of the field and then append `/<array index>`. Using `/0` appends to the beginning of the array.  ### Approval settings  This request only returns the `approvalSettings` and `resourceApprovalSettings` if the [approvals](https://launchdarkly.com/docs/home/releases/approvals/) feature is enabled.  Only the `canReviewOwnRequest`, `canApplyDeclinedChanges`, `minNumApprovals`, `required` and `requiredApprovalTagsfields` are editable.  If you try to patch the environment by setting both `required` and `requiredApprovalTags`, the request fails and an error appears. You can specify either required approvals for all flags in an environment or those with specific tags, but not both. 
   */
  patchEnvironment: (input: {
    body: JsonPatch;
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
  }) => Promise<Environment>;

  /**
   * Delete a environment by key.
   */
  deleteEnvironment: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
  }) => Promise<undefined>;

  /**
   * Reset an environment's SDK key with an optional expiry time for the old key.
   */
  resetEnvironmentSdkKey: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The time at which you want the old SDK key to expire, in UNIX milliseconds. By default, the key expires immediately. During the period between this call and the time when the old SDK key expires, both the old SDK key and the new SDK key will work. */
    expiry?: number;
  }) => Promise<Environment>;

  /**
   * Get context attribute names.
   */
  getContextAttributeNames: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** A comma-separated list of context filters. This endpoint only accepts `kind` filters, with the `equals` operator, and `name` filters, with the `startsWith` operator. To learn more about the filter syntax, read [Filtering contexts and context instances](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts-and-context-instances). */
    filter?: string;
    /** Specifies the maximum number of items in the collection to return (max: 100, default: 100) */
    limit?: number;
  }) => Promise<ContextAttributeNamesCollection>;

  /**
   * Get context attribute values.
   */
  getContextAttributeValues: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The attribute name */
    attributeName: string;
    /** A comma-separated list of context filters. This endpoint only accepts `kind` filters, with the `equals` operator, and `value` filters, with the `startsWith` operator. To learn more about the filter syntax, read [Filtering contexts and context instances](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts-and-context-instances). */
    filter?: string;
    /** Specifies the maximum number of items in the collection to return (max: 100, default: 50) */
    limit?: number;
  }) => Promise<ContextAttributeValuesCollection>;

  /**
   *  Search for context instances.  You can use either the query parameters or the request body parameters. If both are provided, there is an error.  To learn more about the filter syntax, read [Filtering contexts and context instances](https://launchdarkly.com/docs/api/contexts#filtering-contexts-and-context-instances). To learn more about context instances, read [Context instances](https://launchdarkly.com/docs/home/observability/multi-contexts#context-instances). 
   */
  searchContextInstances: (input: {
    /** A collection of context instance filters */
    filter?: string;
    /** Specifies a field by which to sort. LaunchDarkly supports sorting by timestamp in ascending order by specifying <code>ts</code> for this value, or descending order by specifying <code>-ts</code>. */
    sort?: string;
    /** Specifies the maximum number of items in the collection to return (max: 50, default: 20) */
    limit?: number;
    /** Limits results to context instances with sort values after the value specified. You can use this for pagination, however, we recommend using the <code>next</code> link instead, because this value is an obfuscated string. */
    continuationToken?: string;
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** Specifies the maximum number of items in the collection to return (max: 50, default: 20) */
    queryLimit?: number;
    /** Limits results to context instances with sort values after the value specified. You can use this for pagination, however, we recommend using the `next` link we provide instead. */
    queryContinuationToken?: string;
    /** Specifies a field by which to sort. LaunchDarkly supports sorting by timestamp in ascending order by specifying `ts` for this value, or descending order by specifying `-ts`. */
    querySort?: string;
    /** A comma-separated list of context filters. This endpoint only accepts an `applicationId` filter. To learn more about the filter syntax, read [Filtering contexts and context instances](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts-and-context-instances). */
    queryFilter?: string;
    /** Specifies whether to include or omit the total count of matching context instances. Defaults to true. */
    includeTotalCount?: boolean;
  }, options?: { query?: { limit?: number; continuationToken?: string; sort?: string; filter?: string } }) => Promise<ContextInstances>;

  /**
   * Get context instances by ID.
   */
  getContextInstances: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The context instance ID */
    id: string;
    /** Specifies the maximum number of context instances to return (max: 50, default: 20) */
    limit?: number;
    /** Limits results to context instances with sort values after the value specified. You can use this for pagination, however, we recommend using the `next` link we provide instead. */
    continuationToken?: string;
    /** Specifies a field by which to sort. LaunchDarkly supports sorting by timestamp in ascending order by specifying `ts` for this value, or descending order by specifying `-ts`. */
    sort?: string;
    /** A comma-separated list of context filters. This endpoint only accepts an `applicationId` filter. To learn more about the filter syntax, read [Filtering contexts and context instances](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts-and-context-instances). */
    filter?: string;
    /** Specifies whether to include or omit the total count of matching context instances. Defaults to true. */
    includeTotalCount?: boolean;
  }) => Promise<ContextInstances>;

  /**
   * Delete context instances by ID.
   */
  deleteContextInstances: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The context instance ID */
    id: string;
  }) => Promise<undefined>;

  /**
   *  Search for contexts.  You can use either the query parameters or the request body parameters. If both are provided, there is an error.  To learn more about the filter syntax, read [Filtering contexts and context instances](https://launchdarkly.com/docs/api/contexts#filtering-contexts-and-context-instances). To learn more about contexts, read [Contexts and context kinds](https://launchdarkly.com/docs/home/observability/contexts#contexts-and-context-kinds). 
   */
  searchContexts: (input: {
    /** A collection of context filters */
    filter?: string;
    /** Specifies a field by which to sort. LaunchDarkly supports sorting by timestamp in ascending order by specifying <code>ts</code> for this value, or descending order by specifying <code>-ts</code>. */
    sort?: string;
    /** Specifies the maximum number of items in the collection to return (max: 50, default: 20) */
    limit?: number;
    /** Limits results to contexts with sort values after the value specified. You can use this for pagination, however, we recommend using the <code>next</code> link instead, because this value is an obfuscated string. */
    continuationToken?: string;
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** Specifies the maximum number of items in the collection to return (max: 50, default: 20) */
    queryLimit?: number;
    /** Limits results to contexts with sort values after the value specified. You can use this for pagination, however, we recommend using the `next` link we provide instead. */
    queryContinuationToken?: string;
    /** Specifies a field by which to sort. LaunchDarkly supports sorting by timestamp in ascending order by specifying `ts` for this value, or descending order by specifying `-ts`. */
    querySort?: string;
    /** A comma-separated list of context filters. To learn more about the filter syntax, read [Filtering contexts and context instances](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts-and-context-instances). */
    queryFilter?: string;
    /** Specifies whether to include or omit the total count of matching contexts. Defaults to true. */
    includeTotalCount?: boolean;
  }, options?: { query?: { limit?: number; continuationToken?: string; sort?: string; filter?: string } }) => Promise<Contexts>;

  /**
   *  Enable or disable a feature flag for a context based on its context kind and key.  In the request body, the `setting` should be the variation value to set for the context. It must match the flag's variation type. For example, for a boolean flag you can use `"setting": true` or `"setting": false` in the request body. For a string flag, you can use `"setting": "existing_variation_value_to_use"`.  Omitting the `setting` attribute from the request body, or including a `setting` of `null`, erases the current setting for a context.  If you previously patched the flag, and the patch included the context's data, LaunchDarkly continues to use that data. If LaunchDarkly has never encountered the combination of the context's key and kind before, it calculates the flag values based on the context kind and key. 
   */
  putContextFlagSetting: (input: {
    /** The variation value to set for the context. Must match the flag's variation type. */
    setting?: unknown;
    /** Optional comment describing the change */
    comment?: string;
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The context kind */
    contextKind: string;
    /** The context key */
    contextKey: string;
    /** The feature flag key */
    featureFlagKey: string;
  }) => Promise<undefined>;

  /**
   * Get contexts based on kind and key.
   */
  getContexts: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The context kind */
    kind: string;
    /** The context key */
    key: string;
    /** Specifies the maximum number of items in the collection to return (max: 50, default: 20) */
    limit?: number;
    /** Limits results to contexts with sort values after the value specified. You can use this for pagination, however, we recommend using the `next` link we provide instead. */
    continuationToken?: string;
    /** Specifies a field by which to sort. LaunchDarkly supports sorting by timestamp in ascending order by specifying `ts` for this value, or descending order by specifying `-ts`. */
    sort?: string;
    /** A comma-separated list of context filters. This endpoint only accepts an `applicationId` filter. To learn more about the filter syntax, read [Filtering contexts and context instances](https://launchdarkly.com/docs/ld-docs/api/contexts#filtering-contexts-and-context-instances). */
    filter?: string;
    /** Specifies whether to include or omit the total count of matching contexts. Defaults to true. */
    includeTotalCount?: boolean;
  }) => Promise<Contexts>;

  /**
   * Get details about all experiments in an environment.  ### Filtering experiments  LaunchDarkly supports the `filter` query param for filtering, with the following fields:  - `flagKey` filters for only experiments that use the flag with the given key. - `metricKey` filters for only experiments that use the metric with the given key. - `status` filters for only experiments with an iteration with the given status. An iteration can have the status `not_started`, `running` or `stopped`.  For example, `filter=flagKey:my-flag,status:running,metricKey:page-load-ms` filters for experiments for the given flag key and the given metric key which have a currently running iteration.  ### Expanding the experiments response  LaunchDarkly supports five fields for expanding the "Get experiments" response. By default, these fields are **not** included in the response.  To expand the response, append the `expand` query parameter and add a comma-separated list with any of the following fields:  - `previousIterations` includes all iterations prior to the current iteration. By default only the current iteration is included in the response. - `draftIteration` includes the iteration which has not been started yet, if any. - `secondaryMetrics` includes secondary metrics. By default only the primary metric is included in the response. - `treatments` includes all treatment and parameter details. By default treatment data is not included in the response. - `analysisConfig` includes the analysis configuration for the experiment, such as the Bayesian threshold or significance threshold.  For example, `expand=draftIteration,treatments` includes the `draftIteration` and `treatments` fields in the response. If fields that you request with the `expand` query parameter are empty, they are not included in the response. 
   */
  getExperiments: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The maximum number of experiments to return. Defaults to 20. */
    limit?: number;
    /** Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
    /** A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above. */
    filter?: string;
    /** A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above. */
    expand?: string;
    /** A comma-separated list of experiment archived states. Supports `archived`, `active`, or both. Defaults to `active` experiments. */
    lifecycleState?: string;
  }) => Promise<ExperimentCollectionRep>;

  /**
   * Create an experiment.  To run this experiment, you'll need to [create an iteration](https://launchdarkly.com/docs/api/experiments/create-iteration) and then [update the experiment](https://launchdarkly.com/docs/api/experiments/patch-experiment) with the `startIteration` instruction.  ### Experiment types  Use the `type` field to specify the experiment type: `experiment` (default), `mab` (multi-armed bandit), or `holdout`.  For multi-armed bandit experiments, set `reallocationFrequencyMillis` on the iteration to control how often traffic is reallocated across variations.  ### Results analysis  Use the `methodology` field to specify the results analysis approach: `bayesian` (default) or `frequentist`.  Use the `dataSource` field to specify the source of metric data: `launchdarkly` (default), `snowflake`, or `databricks`.  Use the `analysisConfig` field to customize analysis settings such as the Bayesian threshold, significance threshold, or multiple comparison correction method.  To learn more, read [Creating experiments](https://launchdarkly.com/docs/home/experimentation/create). 
   */
  createExperiment: (input: {
    /** The experiment name */
    name: string;
    /** The experiment description */
    description?: string;
    /** The ID of the member who maintains this experiment */
    maintainerId?: string;
    /** The experiment key */
    key: string;
    /** Details on the construction of the initial iteration */
    iteration: IterationInput;
    /** The ID of the holdout */
    holdoutId?: string;
    /** Tags for the experiment */
    tags?: (string)[];
    /** The results analysis approach. */
    methodology?: "bayesian" | "frequentist" | "export_only";
    /** Details of the Analysis Configuration for this experiment */
    analysisConfig?: AnalysisConfigInput;
    /** The source of metric data in order to analyze results. Defaults to "launchdarkly" when not provided. */
    dataSource?: "launchdarkly" | "snowflake";
    /** The type of experiment. */
    type?: "experiment" | "mab" | "holdout";
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
  }) => Promise<Experiment>;

  /**
   * Get details about an experiment.  ### Expanding the experiment response  LaunchDarkly supports five fields for expanding the "Get experiment" response. By default, these fields are **not** included in the response.  To expand the response, append the `expand` query parameter and add a comma-separated list with any of the following fields:  - `previousIterations` includes all iterations prior to the current iteration. By default only the current iteration is included in the response. - `draftIteration` includes the iteration which has not been started yet, if any. - `secondaryMetrics` includes secondary metrics. By default only the primary metric is included in the response. - `treatments` includes all treatment and parameter details. By default treatment data is not included in the response. - `analysisConfig` includes the analysis configuration for the experiment, such as the Bayesian threshold or significance threshold.  For example, `expand=draftIteration,treatments` includes the `draftIteration` and `treatments` fields in the response. If fields that you request with the `expand` query parameter are empty, they are not included in the response. 
   */
  getExperiment: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The experiment key */
    experimentKey: string;
    /** A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above. */
    expand?: string;
  }) => Promise<Experiment>;

  /**
   * Update an experiment. Updating an experiment uses the semantic patch format.  To make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).  ### Instructions  Semantic patch requests support the following `kind` instructions for updating experiments.  #### updateName  > **Deprecated**: `updateName` will be removed in a future version. Use `updateExperimentFields` instead.  Updates the experiment name.  ##### Parameters  - `value`: The new name.  Here's an example:  ```json {   "instructions": [{     "kind": "updateName",     "value": "Example updated experiment name"   }] } ```  #### updateDescription  > **Deprecated**: `updateDescription` will be removed in a future version. Use `updateExperimentFields` instead.  Updates the experiment description.  ##### Parameters  - `value`: The new description.  Here's an example:  ```json {   "instructions": [{     "kind": "updateDescription",     "value": "Example updated description"   }] } ```  #### updateExperimentFields  Updates one or more fields on an experiment or its current iteration. Each field update specifies an operation (`add`, `update`, or `remove`) and an optional value.  Which fields are mutable depends on the current iteration status. To discover which fields and operations are allowed, expand `mutableFieldsByStatus` on the [Get experiment](https://launchdarkly.com/docs/api/experiments/get-experiment) response.  ##### Parameters  - `value`: An object mapping field names to field updates. Each field update has the following properties:   - `operation`: The operation to perform. One of `add`, `update`, or `remove`.   - `value`: The new value for the field. Required for `add` and `update` operations.  To find which fields are supported and which operations are allowed for each iteration status, expand `mutableFieldsByStatus` on the [Get experiment](https://launchdarkly.com/docs/api/experiments/get-experiment) response.  Here's an example:  ```json {   "instructions": [{     "kind": "updateExperimentFields",     "value": {       "name": {         "operation": "update",         "value": "Updated experiment name"       },       "tags": {         "operation": "add",         "value": ["tag1", "tag2"]       }     }   }] } ```  #### saveAndStartNewIteration  Stops the current running iteration, creates a new iteration from it, optionally applies field updates, and starts the new iteration. This is a convenience instruction that combines stopping, updating, and starting in a single operation.  ##### Parameters  - `changeJustification`: (Optional) The reason for stopping and starting a new iteration. - `value`: (Optional) An object mapping field names to field updates, using the same format as `updateExperimentFields`. These updates are applied to the new iteration before it is started.  Here's an example:  ```json {   "instructions": [{     "kind": "saveAndStartNewIteration",     "changeJustification": "Adjusting hypothesis based on early results",     "value": {       "hypothesis": {         "operation": "update",         "value": "Updated hypothesis text"       }     }   }] } ```  #### startIteration  Starts a new iteration for this experiment. You must [create a new iteration](https://launchdarkly.com/docs/api/experiments/create-iteration) before calling this instruction.  An iteration may not be started until it meets the following criteria:  * Its associated flag is toggled on and is not archived * Its `randomizationUnit` is set * At least one of its `treatments` has a non-zero `allocationPercent`  ##### Parameters  - `changeJustification`: The reason for starting a new iteration. Required when you call `startIteration` on an already running experiment, otherwise optional.  Here's an example:  ```json {   "instructions": [{     "kind": "startIteration",     "changeJustification": "It's time to start a new iteration"   }] } ```  #### stopIteration  Stops the current iteration for this experiment.  ##### Parameters  - `winningTreatmentId`: The ID of the winning treatment. Treatment IDs are returned as part of the [Get experiment](https://launchdarkly.com/docs/api/experiments/get-experiment) response. They are the `_id` of each element in the `treatments` array. - `winningReason`: The reason for the winner  Here's an example:  ```json {   "instructions": [{     "kind": "stopIteration",     "winningTreatmentId": "3a548ec2-72ac-4e59-8518-5c24f5609ccf",     "winningReason": "Example reason to stop the iteration"   }] } ```  #### archiveExperiment  Archives this experiment. Archived experiments are hidden by default in the LaunchDarkly user interface. You cannot start new iterations for archived experiments.  Here's an example:  ```json {   "instructions": [{ "kind": "archiveExperiment" }] } ```  #### restoreExperiment  Restores an archived experiment. After restoring an experiment, you can start new iterations for it again.  Here's an example:  ```json {   "instructions": [{ "kind": "restoreExperiment" }] } ``` 
   */
  patchExperiment: (input: {
    /** Optional comment describing the update */
    comment?: string;
    /** The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require a <code>value</code> field in the array element. */
    instructions: Instructions;
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The experiment key */
    experimentKey: string;
  }) => Promise<Experiment>;

  /**
   * > **Deprecated**: This endpoint will be removed in a future version. Use the `updateExperimentFields` and `saveAndStartNewIteration` instructions on [Update experiment](https://launchdarkly.com/docs/api/experiments/patch-experiment) instead.  Create an experiment iteration.  Experiment iterations let you record experiments in individual blocks of time. Initially, iterations are created with a status of `not_started` and appear in the `draftIteration` field of an experiment. To start or stop an iteration, [update the experiment](https://launchdarkly.com/docs/api/experiments/patch-experiment) with the `startIteration` or `stopIteration` instruction.  To learn more, read [Start experiment iterations](https://launchdarkly.com/docs/home/experimentation/create#start-an-experiment-iteration). 
   */
  createIteration: (input: {
    /** The expected outcome of this experiment */
    hypothesis: string;
    /** Whether to allow the experiment to reassign traffic to different variations when you increase or decrease the traffic in your experiment audience (true) or keep all traffic assigned to its initial variation (false). Defaults to true. */
    canReshuffleTraffic?: boolean;
    /** Details on the metrics for this experiment */
    metrics: MetricsInput;
    /** The key of the primary metric for this experiment. Either <code>primarySingleMetricKey</code> or <code>primaryFunnelKey</code> must be present. */
    primarySingleMetricKey?: string;
    /** The key of the primary funnel group for this experiment. Either <code>primarySingleMetricKey</code> or <code>primaryFunnelKey</code> must be present. */
    primaryFunnelKey?: string;
    /** Details on the variations you are testing in the experiment. You establish these variations in feature flags, and then reuse them in experiments. */
    treatments: TreatmentsInput;
    /** Details on the feature flag and targeting rules for this iteration */
    flags: FlagsInput;
    /** The unit of randomization for this iteration. Defaults to user. */
    randomizationUnit?: string;
    /** The cadence (in milliseconds) to update the allocation. */
    reallocationFrequencyMillis?: number;
    /** The ID of the covariate CSV */
    covariateId?: string;
    /** The attributes that this iteration's results can be sliced by */
    attributes?: (string)[];
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The experiment key */
    experimentKey: string;
  }) => Promise<IterationRep>;

  /**
   * Evaluate flags for a context instance, for example, to determine the expected flag variation. **Do not use this API instead of an SDK.** The LaunchDarkly SDKs are specialized for the tasks of evaluating feature flags in your application at scale and generating analytics events based on those evaluations. This API is not designed for that use case. Any evaluations you perform with this API will not be reflected in features such as flag statuses and flag insights. Context instances evaluated by this API will not appear in the Contexts list. To learn more, read [Comparing LaunchDarkly's SDKs and REST API](https://launchdarkly.com/docs/guides/api/comparing-sdk-rest-api).  ### Filtering  LaunchDarkly supports the `filter` query param for filtering, with the following fields:  - `query` filters for a string that matches against the flags' keys and names. It is not case sensitive. For example: `filter=query equals dark-mode`. - `tags` filters the list to flags that have all of the tags in the list. For example: `filter=tags contains ["beta","q1"]`.  You can also apply multiple filters at once. For example, setting `filter=query equals dark-mode, tags contains ["beta","q1"]` matches flags which match the key or name `dark-mode` and are tagged `beta` and `q1`. 
   */
  evaluateContextInstance: (input: {
    body: ContextInstance;
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The number of feature flags to return. Defaults to -1, which returns all flags */
    limit?: number;
    /** Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
    /** A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order */
    sort?: string;
    /** A comma-separated list of filters. Each filter is of the form `field operator value`. Supported fields are explained above. */
    filter?: string;
  }) => Promise<ContextInstanceEvaluations>;

  /**
   * Get followers of all flags in a given environment and project
   */
  getFollowersByProjEnv: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
  }) => Promise<FlagFollowersByProjEnvGetRep>;

  /**
   * Get all holdouts
   */
  getAllHoldouts: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The number of holdouts to return in the response. Defaults to 20 */
    limit?: number;
    /** Where to start in the list. Use this with pagination. For example, an `offset` of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
  }) => Promise<HoldoutsCollectionRep>;

  /**
   * Create a new holdout in the specified project.
   */
  postHoldout: (input: {
    /** A human-friendly name for the holdout */
    name?: string;
    /** A key that identifies the holdout */
    key?: string;
    /** Description of the holdout */
    description?: string;
    /** The chosen randomization unit for the holdout base experiment */
    randomizationunit?: string;
    /** The attributes that the holdout iteration's results can be sliced by */
    attributes?: (string)[];
    /** Audience allocation for the holdout */
    holdoutamount?: string;
    /** The key of the primary metric for this holdout */
    primarymetrickey?: string;
    /** Details on the metrics for this experiment */
    metrics?: (MetricInput)[];
    /** The key of the flag that the holdout is dependent on */
    prerequisiteflagkey?: string;
    /** Maintainer id */
    maintainerId?: string;
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
  }) => Promise<HoldoutRep>;

  /**
   * Get Holdout by Id
   */
  getHoldoutById: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The holdout experiment ID */
    holdoutId: string;
  }) => Promise<HoldoutRep>;

  /**
   * Get details about a holdout.  ### Expanding the holdout response  LaunchDarkly supports the following fields for expanding the "Get holdout" response. By default, these fields are **not** included in the response.  To expand the response, append the `expand` query parameter and add a comma-separated list with any of the following fields:  - `draftIteration` includes the iteration which has not been started yet, if any, for this holdout. - `previousIterations` includes all iterations prior to the current iteration, for this holdout. By default only the current iteration is included in the response. - `rel-draftIteration` includes the iteration which has not been started yet, if any, for the experiments related to this holdout. - `rel-metrics` includes metrics for experiments related to this holdout. - `rel-previousIterations` includes all iterations prior to the current iteration, for the experiments related to this holdout. - `rel-secondaryMetrics` includes secondary metrics for experiments related to this holdout. - `rel-treatments` includes all treatment and parameter details for experiments related to this holdout. - `secondaryMetrics` includes secondary metrics for this holdout. By default only the primary metric is included in the response. - `treatments` includes all treatment and parameter details for this holdout. By default treatment data is not included in the response.  For example, `expand=draftIteration,rel-draftIteration` includes the `draftIteration` and `rel-draftIteration` fields in the response. If fields that you request with the `expand` query parameter are empty, they are not included in the response. 
   */
  getHoldout: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The holdout experiment key */
    holdoutKey: string;
    /** A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above. Holdout experiment expansion fields have no prefix. Related experiment expansion fields have `rel-` as a prefix. */
    expand?: string;
  }) => Promise<HoldoutDetailRep>;

  /**
   * Updates an existing holdout, and returns the updated holdout. Updating holdouts uses the semantic patch format.  To make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).  ### Instructions  Semantic patch requests support the following `kind` instructions for updating holdouts.  <details> <summary>Click to expand instructions for <strong>updating holdouts</strong></summary>  #### endHoldout  Ends a holdout.  ##### Parameters  None.  Here's an example:  ```json {   "comment": "Optional comment describing why the holdout is ending",   "instructions": [{     "kind": "endHoldout"   }] } ```  #### removeExperiment  Removes an experiment from a holdout.  ##### Parameters  - `value`: The key of the experiment to remove  Here's an example:  ```json {   "comment": "Optional comment describing the change",   "instructions": [{     "kind": "removeExperiment",     "value": "experiment-key"   }] } ```  #### updateDescription  Updates the description of the holdout.  ##### Parameters  - `value`: The new description.  Here's an example:  ```json {   "comment": "Optional comment describing the update",   "instructions": [{     "kind": "updateDescription",     "value": "Updated holdout description"   }] } ```  #### updateName  Updates the name of the holdout.  ##### Parameters  - `value`: The new name.  Here's an example:  ```json {   "comment": "Optional comment describing the update",   "instructions": [{     "kind": "updateName",     "value": "Updated holdout name"   }] } ```  </details> 
   */
  patchHoldout: (input: {
    /** Optional comment describing the update */
    comment?: string;
    /** The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require a <code>value</code> field in the array element. */
    instructions: Instructions;
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The holdout key */
    holdoutKey: string;
  }) => Promise<HoldoutRep>;

  /**
   * Reset an environment's mobile key. The optional expiry for the old key is deprecated for this endpoint, so the old key will always expire immediately.
   */
  resetEnvironmentMobileKey: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
  }) => Promise<Environment>;

  /**
   * For a given context instance with attributes, get membership details for all segments. In the request body, pass in the context instance.
   */
  getContextInstanceSegmentsMembershipByEnv: (input: {
    body: ContextInstance;
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
  }) => Promise<ContextInstanceSegmentMemberships>;

  /**
   * Get current experimentation settings for the given project
   */
  getExperimentationSettings: (input: {
    /** The project key */
    projectKey: string;
  }) => Promise<RandomizationSettingsRep>;

  /**
   * Update experimentation settings for the given project
   */
  putExperimentationSettings: (input: {
    /** An array of randomization units allowed for this project. */
    randomizationUnits: (RandomizationUnitInput)[];
    /** The project key */
    projectKey: string;
  }) => Promise<RandomizationSettingsRep>;

  /**
   * Get a list of experiments from across all environments in the project
   */
  getExperimentsAnyEnv: (input: {
    /** The project key */
    projectKey: string;
    /** The maximum number of experiments to return. Defaults to 20. */
    limit?: number;
    /** Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
    /** A comma-separated list of filters. Each filter is of the form `field:value`. Supported fields are explained above. */
    filter?: string;
    /** A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above. */
    expand?: string;
    /** A comma-separated list of experiment archived states. Supports `archived`, `active`, or both. Defaults to `active` experiments. */
    lifecycleState?: string;
  }) => Promise<ExperimentCollectionRep>;

  /**
   * Get the flag defaults for a specific project.
   */
  getFlagDefaultsByProject: (input: {
    /** The project key */
    projectKey: string;
  }) => Promise<FlagDefaultsRep>;

  /**
   * Create or update flag defaults for a project.
   */
  putFlagDefaultsByProject: (input: {
    /** A list of default tags for each flag */
    tags: (string)[];
    /** Whether the flag should be temporary by default */
    temporary: boolean;
    booleanDefaults: BooleanFlagDefaults;
    /** Which client-side SDK types can use this flag by default. */
    defaultClientSideAvailability: DefaultClientSideAvailability;
    /** The project key */
    projectKey: string;
  }) => Promise<UpsertPayloadRep>;

  /**
   * Update a flag default. Updating a flag default uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) or [JSON merge patch](https://datatracker.ietf.org/doc/html/rfc7386) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).
   */
  patchFlagDefaultsByProject: (input: {
    body: JsonPatch;
    /** The project key */
    projectKey: string;
  }) => Promise<UpsertPayloadRep>;

  /**
   * Get all approval requests for a feature flag.
   */
  getApprovalsForFlag: (input: {
    /** The project key */
    projectKey: string;
    /** The feature flag key */
    featureFlagKey: string;
    /** The environment key */
    environmentKey: string;
  }) => Promise<FlagConfigApprovalRequestsResponse>;

  /**
   * Create an approval request for a feature flag.
   */
  postApprovalRequestForFlag: (input: {
    /** Optional comment describing the approval request */
    comment?: string;
    /** A brief description of the changes you're requesting */
    description: string;
    /** List of instructions in semantic patch format to be applied to the feature flag. Review the [Update feature flag](https://launchdarkly.com/docs/ld-docs/api/feature-flags/patch-feature-flag) documentation for details on available instructions. */
    instructions: Instructions;
    /** An array of member IDs. These members are notified to review the approval request. */
    notifyMemberIds?: (string)[];
    /** An array of team keys. The members of these teams are notified to review the approval request. */
    notifyTeamKeys?: (string)[];
    /** Timestamp for when instructions will be executed */
    executionDate?: UnixMillis;
    /** The ID of a scheduled change. Include this if your <code>instructions</code> include editing or deleting a scheduled change. */
    operatingOnId?: string;
    /** Additional approval request fields for third-party integration approval systems. If you are using a third-party integration to manage approval requests, these additional fields will be described in the <code>manifest.json</code> for that integration, at https://github.com/launchdarkly/integration-framework. */
    integrationConfig?: FormVariableConfig;
    /** The project key */
    projectKey: string;
    /** The feature flag key */
    featureFlagKey: string;
    /** The environment key */
    environmentKey: string;
  }) => Promise<FlagConfigApprovalRequestResponse>;

  /**
   * Create an approval request to copy a feature flag's configuration across environments.
   */
  postFlagCopyConfigApprovalRequest: (input: {
    /** Optional comment describing the approval request */
    comment?: string;
    /** A brief description of your changes */
    description: string;
    /** An array of member IDs. These members are notified to review the approval request. */
    notifyMemberIds?: (string)[];
    /** An array of team keys. The members of these teams are notified to review the approval request. */
    notifyTeamKeys?: (string)[];
    /** The flag to copy */
    source: SourceFlag;
    /** Optional list of the flag changes to copy from the source environment to the target environment. You may include either <code>includedActions</code> or <code>excludedActions</code>, but not both. If neither are included, then all flag changes will be copied. */
    includedActions?: ("updateOn" | "updateFallthrough" | "updateOffVariation" | "updateRules" | "updateTargets" | "updatePrerequisites")[];
    /** Optional list of the flag changes NOT to copy from the source environment to the target environment. You may include either <code>includedActions</code> or <code>excludedActions</code>, but not both. If neither are included, then all flag changes will be copied. */
    excludedActions?: ("updateOn" | "updateFallthrough" | "updateOffVariation" | "updateRules" | "updateTargets" | "updatePrerequisites")[];
    /** The project key */
    projectKey: string;
    /** The feature flag key */
    featureFlagKey: string;
    /** The environment key for the target environment */
    environmentKey: string;
  }) => Promise<FlagConfigApprovalRequestResponse>;

  /**
   * Get a single approval request for a feature flag.
   */
  getApprovalForFlag: (input: {
    /** The project key */
    projectKey: string;
    /** The feature flag key */
    featureFlagKey: string;
    /** The environment key */
    environmentKey: string;
    /** The feature flag approval request ID */
    id: string;
  }) => Promise<FlagConfigApprovalRequestResponse>;

  /**
   * Perform a partial update to an approval request. Updating an approval request uses the semantic patch format. This endpoint requires a feature flag key, and can only be used for updating approval requests for flags.  To make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).  ### Instructions  Semantic patch requests support the following `kind` instructions for updating an approval request.  #### addReviewers  Adds the specified members and teams to the existing list of reviewers. You must include at least one of `notifyMemberIds` and `notifyTeamKeys`.  ##### Parameters  - `notifyMemberIds`: (Optional) List of member IDs. - `notifyTeamKeys`: (Optional) List of team keys.  #### updateDescription  Updates the description (title) of the approval request.  ##### Parameters  - `value`: (Required) The new description for the approval request. Must be non-empty and no more than 5000 characters. 
   */
  patchFlagConfigApprovalRequest: (input: {
    /** The project key */
    projectKey: string;
    /** The feature flag key */
    featureFlagKey: string;
    /** The environment key */
    environmentKey: string;
    /** The approval ID */
    id: string;
  }) => Promise<FlagConfigApprovalRequestResponse>;

  /**
   * Delete an approval request for a feature flag.
   */
  deleteApprovalRequestForFlag: (input: {
    /** The project key */
    projectKey: string;
    /** The feature flag key */
    featureFlagKey: string;
    /** The environment key */
    environmentKey: string;
    /** The feature flag approval request ID */
    id: string;
  }) => Promise<undefined>;

  /**
   * Apply an approval request that has been approved. This endpoint requires a feature flag key, and can only be used for applying approval requests on flags.
   */
  postApprovalRequestApplyForFlag: (input: {
    /** Optional comment about the approval request */
    comment?: string;
    /** The project key */
    projectKey: string;
    /** The feature flag key */
    featureFlagKey: string;
    /** The environment key */
    environmentKey: string;
    /** The feature flag approval request ID */
    id: string;
  }) => Promise<FlagConfigApprovalRequestResponse>;

  /**
   * Review an approval request by approving or denying changes.
   */
  postApprovalRequestReviewForFlag: (input: {
    /** The type of review for this approval request */
    kind?: "approve" | "comment" | "decline";
    /** Optional comment about the approval request */
    comment?: string;
    /** The project key */
    projectKey: string;
    /** The feature flag key */
    featureFlagKey: string;
    /** The environment key */
    environmentKey: string;
    /** The feature flag approval request ID */
    id: string;
  }) => Promise<FlagConfigApprovalRequestResponse>;

  /**
   * Get a list of members following a flag in a project and environment
   */
  getFlagFollowers: (input: {
    /** The project key */
    projectKey: string;
    /** The feature flag key */
    featureFlagKey: string;
    /** The environment key */
    environmentKey: string;
  }) => Promise<FlagFollowersGetRep>;

  /**
   * Add a member as a follower to a flag in a project and environment
   */
  putFlagFollower: (input: {
    /** The project key */
    projectKey: string;
    /** The feature flag key */
    featureFlagKey: string;
    /** The environment key */
    environmentKey: string;
    /** The memberId of the member to add as a follower of the flag. Reader roles can only add themselves. */
    memberId: string;
  }) => Promise<undefined>;

  /**
   * Remove a member as a follower to a flag in a project and environment
   */
  deleteFlagFollower: (input: {
    /** The project key */
    projectKey: string;
    /** The feature flag key */
    featureFlagKey: string;
    /** The environment key */
    environmentKey: string;
    /** The memberId of the member to remove as a follower of the flag. Reader roles can only remove themselves. */
    memberId: string;
  }) => Promise<undefined>;

  /**
   * Get a list of scheduled changes that will be applied to the feature flag.
   */
  getFlagConfigScheduledChanges: (input: {
    /** The project key */
    projectKey: string;
    /** The feature flag key */
    featureFlagKey: string;
    /** The environment key */
    environmentKey: string;
  }) => Promise<FeatureFlagScheduledChanges>;

  /**
   * Create scheduled changes for a feature flag. The changes you schedule may include any semantic patch instructions available when [updating a feature flag](https://launchdarkly.com/docs/api/feature-flags/patch-feature-flag#using-semantic-patches-on-a-feature-flag). If the `ignoreConflicts` query parameter is false and there are conflicts between these instructions and existing scheduled changes, the request will fail. If the parameter is true and there are conflicts, the request will succeed.
   */
  postFlagConfigScheduledChanges: (input: {
    /** Optional comment describing the scheduled changes */
    comment?: string;
    /** When the scheduled changes should be executed */
    executionDate: UnixMillis;
    /** The actions to perform on the execution date for these scheduled changes. This should be an array with a single object that looks like <code>{"kind": "scheduled_action"}</code>. Supported scheduled actions include any semantic patch instructions available when updating a feature flag. */
    instructions: Instructions;
    /** The project key */
    projectKey: string;
    /** The feature flag key */
    featureFlagKey: string;
    /** The environment key */
    environmentKey: string;
    /** Whether to succeed (`true`) or fail (`false`) when these instructions conflict with existing scheduled changes */
    ignoreConflicts?: boolean;
  }) => Promise<FeatureFlagScheduledChange>;

  /**
   * Get a scheduled change that will be applied to the feature flag by ID.
   */
  getFeatureFlagScheduledChange: (input: {
    /** The project key */
    projectKey: string;
    /** The feature flag key */
    featureFlagKey: string;
    /** The environment key */
    environmentKey: string;
    /** The scheduled change id */
    id: string;
  }) => Promise<FeatureFlagScheduledChange>;

  /**
   *  Update a scheduled change, overriding existing instructions with the new ones. Updating a scheduled change uses the semantic patch format.  To make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).  ### Instructions  Semantic patch requests support the following `kind` instructions for updating scheduled changes.  <details> <summary>Click to expand instructions for <strong>updating scheduled changes</strong></summary>  #### deleteScheduledChange  Removes the scheduled change.  Here's an example:  ```json {   "instructions": [{ "kind": "deleteScheduledChange" }] } ```  #### replaceScheduledChangesInstructions  Removes the existing scheduled changes and replaces them with the new instructions.  ##### Parameters  - `value`: An array of the new actions to perform when the execution date for these scheduled changes arrives. Supported scheduled actions are `turnFlagOn` and `turnFlagOff`.  Here's an example that replaces the scheduled changes with new instructions to turn flag targeting off:  ```json {   "instructions": [     {       "kind": "replaceScheduledChangesInstructions",       "value": [ {"kind": "turnFlagOff"} ]     }   ] } ```  #### updateScheduledChangesExecutionDate  Updates the execution date for the scheduled changes.  ##### Parameters  - `value`: the new execution date, in Unix milliseconds.  Here's an example:  ```json {   "instructions": [     {       "kind": "updateScheduledChangesExecutionDate",       "value": 1754092860000     }   ] } ```  </details> 
   */
  patchFlagConfigScheduledChange: (input: {
    /** Optional comment describing the update to the scheduled changes */
    comment?: string;
    /** The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require a <code>value</code> field in the array element. */
    instructions: Instructions;
    /** The project key */
    projectKey: string;
    /** The feature flag key */
    featureFlagKey: string;
    /** The environment key */
    environmentKey: string;
    /** The scheduled change ID */
    id: string;
    /** Whether to succeed (`true`) or fail (`false`) when these new instructions conflict with existing scheduled changes */
    ignoreConflicts?: boolean;
  }) => Promise<FeatureFlagScheduledChange>;

  /**
   * Delete a scheduled changes workflow.
   */
  deleteFlagConfigScheduledChanges: (input: {
    /** The project key */
    projectKey: string;
    /** The feature flag key */
    featureFlagKey: string;
    /** The environment key */
    environmentKey: string;
    /** The scheduled change id */
    id: string;
  }) => Promise<undefined>;

  /**
   * Display workflows associated with a feature flag.
   */
  getWorkflows: (input: {
    /** The project key */
    projectKey: string;
    /** The feature flag key */
    featureFlagKey: string;
    /** The environment key */
    environmentKey: string;
    /** Filter results by workflow status. Valid status filters are `active`, `completed`, and `failed`. */
    status?: string;
    /** A field to sort the items by. Prefix field by a dash ( - ) to sort in descending order. This endpoint supports sorting by `creationDate` or `stopDate`. */
    sort?: string;
    /** The maximum number of workflows to return. Defaults to 20. */
    limit?: number;
    /** Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
  }) => Promise<CustomWorkflowsListingOutput>;

  /**
   * > ### Workflows are in maintenance mode > > The workflows feature is in maintenance mode, and is planned for future deprecation at a date not yet specified. We will work with existing customers using workflows to migrate to a replacement solution when deprecation occurs.  Create a workflow for a feature flag. You can create a workflow directly, or you can apply a template to create a new workflow.  ### Creating a workflow  You can use the create workflow endpoint to create a workflow directly by adding a `stages` array to the request body.  For each stage, define the `name`, `conditions` when the stage should be executed, and `action` that describes the stage. For approval stages, only standard LaunchDarkly approvals are permitted. Workflows of `kind` `integration-approval` cannot be used for custom workflows.   <details> <summary>Click to expand example</summary>  _Example request body_ ```json {   "name": "Progressive rollout starting in two days",   "description": "Turn flag targeting on and increase feature rollout in 10% increments each day",   "stages": [     {       "name": "10% rollout on day 1",       "conditions": [         {           "kind": "schedule",           "scheduleKind": "relative", // or "absolute"               //  If "scheduleKind" is "absolute", set "executionDate";               // "waitDuration" and "waitDurationUnit" will be ignored           "waitDuration": 2,           "waitDurationUnit": "calendarDay"         },         {           "kind": "ld-approval",           "notifyMemberIds": [ "507f1f77bcf86cd799439011" ],           "notifyTeamKeys": [ "team-key-123abc" ]         }       ],       "action": {         "instructions": [           {             "kind": "turnFlagOn"           },           {             "kind": "updateFallthroughVariationOrRollout",             "rolloutWeights": {               "452f5fb5-7320-4ba3-81a1-8f4324f79d49": 90000,               "fc15f6a4-05d3-4aa4-a997-446be461345d": 10000             }           }         ]       }     }   ] } ``` </details>  ### Creating a workflow by applying a workflow template  You can also create a workflow by applying a workflow template. If you pass a valid workflow template key as the `templateKey` query parameter with the request, the API will attempt to create a new workflow with the stages defined in the workflow template with the corresponding key.  #### Applicability of stages Templates are created in the context of a particular flag in a particular environment in a particular project. However, because workflows created from a template can be applied to any project, environment, and flag, some steps of the workflow may need to be updated in order to be applicable for the target resource.  You can pass a `dryRun` query parameter to tell the API to return a report of which steps of the workflow template are applicable in the target project/environment/flag, and which will need to be updated. When the `dryRun` query parameter is present the response body includes a `meta` property that holds a list of parameters that could potentially be inapplicable for the target resource. Each of these parameters will include a `valid` field. You will need to update any invalid parameters in order to create the new workflow. You can do this using the `parameters` property, which overrides the workflow template parameters.  #### Overriding template parameters You can use the `parameters` property in the request body to tell the API to override the specified workflow template parameters with new values that are specific to your target project/environment/flag.  <details> <summary>Click to expand example</summary>  _Example request body_ ```json { 	"name": "workflow created from my-template", 	"description": "description of my workflow", 	"parameters": [ 		{ 			"_id": "62cf2bc4cadbeb7697943f3b", 			"path": "/clauses/0/values", 			"default": { 				"value": ["updated-segment"] 			} 		}, 		{ 			"_id": "62cf2bc4cadbeb7697943f3d", 			"path": "/variationId", 			"default": { 				"value": "abcd1234-abcd-1234-abcd-1234abcd12" 			} 		} 	] } ``` </details>  If there are any steps in the template that are not applicable to the target resource, the workflow will not be created, and the `meta` property will be included in the response body detailing which parameters need to be updated. 
   */
  postWorkflow: (input: {
    /** The ID of the workflow maintainer. Defaults to the workflow creator. */
    maintainerId?: ObjectId;
    /** The workflow name */
    name: string;
    /** The workflow description */
    description?: string;
    /** A list of the workflow stages */
    stages?: (StageInput)[];
    /** The template key */
    templateKey?: string;
    /** The project key */
    projectKey: string;
    /** The feature flag key */
    featureFlagKey: string;
    /** The environment key */
    environmentKey: string;
    /** The template key to apply as a starting point for the new workflow */
    queryTemplateKey?: string;
    /** Whether to call the endpoint in dry-run mode */
    dryRun?: boolean;
  }, options?: { query?: { templateKey?: string } }) => Promise<CustomWorkflowOutput>;

  /**
   * Get a specific workflow by ID.
   */
  getCustomWorkflow: (input: {
    /** The project key */
    projectKey: string;
    /** The feature flag key */
    featureFlagKey: string;
    /** The environment key */
    environmentKey: string;
    /** The workflow ID */
    workflowId: string;
  }) => Promise<CustomWorkflowOutput>;

  /**
   * Delete a workflow from a feature flag.
   */
  deleteWorkflow: (input: {
    /** The project key */
    projectKey: string;
    /** The feature flag key */
    featureFlagKey: string;
    /** The environment key */
    environmentKey: string;
    /** The workflow id */
    workflowId: string;
  }) => Promise<undefined>;

  /**
   * Returns the migration safety issues that are associated with the POSTed flag patch. The patch must use the semantic patch format for updating feature flags.
   */
  postMigrationSafetyIssues: (input: {
    /** Semantic patch instructions. The same ones that are valid for flags are valid here. */
    instructions: Instructions;
    comment?: string;
    /** The project key */
    projectKey: string;
    /** The migration flag key */
    flagKey: string;
    /** The environment key */
    environmentKey: string;
  }) => Promise<(MigrationSafetyIssueRep)[]>;

  /**
   * Creates a release by adding a flag to a release pipeline
   */
  createReleaseForFlag: (input: {
    /** The variation id to release to across all phases */
    releaseVariationId?: string;
    /** The key of the release pipeline to attach the flag to */
    releasePipelineKey: string;
    /** The project key */
    projectKey: string;
    /** The flag key */
    flagKey: string;
  }) => Promise<Release>;

  /**
   * Updates the execution status of a phase of a release
   */
  updatePhaseStatus: (input: {
    /** Status of the phase */
    status?: PhaseStatus;
    /** Extra configuration for audiences required upon phase initialization. */
    audiences?: (ReleaserAudienceConfigInput)[];
    /** The project key */
    projectKey: string;
    /** The flag key */
    flagKey: string;
    /** The phase ID */
    phaseId: string;
  }) => Promise<Release>;

  /**
   * Get a collection of all layers for a project
   */
  getLayers: (input: {
    /** The project key */
    projectKey: string;
    /** A comma-separated list of filters. This endpoint only accepts filtering by `experimentKey`. The filter returns layers which include that experiment for the selected environment(s). For example: `filter=reservations.experimentKey contains expKey`. */
    filter?: string;
  }) => Promise<LayerCollectionRep>;

  /**
   * Create a layer. Experiments running in the same layer are granted mutually-exclusive traffic. 
   */
  createLayer: (input: {
    /** Unique identifier for the layer */
    key: string;
    /** Layer name */
    name: string;
    /** The checkout flow for the application */
    description: string;
    /** The project key */
    projectKey: string;
  }) => Promise<LayerRep>;

  /**
   * Update a layer by adding, changing, or removing traffic reservations for experiments, or by changing layer name or description. Updating a layer uses the semantic patch format.  To make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).  ### Instructions  Semantic patch requests support the following `kind` instructions for updating layers.  <details> <summary>Click to expand instructions for <strong>updating layers</strong></summary>  #### updateName  Updates the layer name.  ##### Parameters  - `name`: The new layer name.  Here's an example:  ```json {   "instructions": [{       "kind": "updateName",       "name": "New name"   }] } ```  #### updateDescription  Updates the layer description.  ##### Parameters  - `description`: The new description.  Here's an example:  ```json {   "instructions": [{       "kind": "updateDescription",       "description": "New description"   }] } ```  #### updateExperimentReservation  Adds or updates a traffic reservation for an experiment in a layer.  ##### Parameters  - `experimentKey`: The key of the experiment whose reservation you are adding to or updating in the layer. - `reservationPercent`: The amount of traffic in the layer to reserve. Must be an integer. Zero is allowed until iteration start.  Here's an example:  ```json {   "environmentKey": "production",   "instructions": [{       "kind": "updateExperimentReservation",       "experimentKey": "exp-key",       "reservationPercent": 10   }] } ```  #### removeExperiment  Removes a traffic reservation for an experiment from a layer.  ##### Parameters  - `experimentKey`: The key of the experiment whose reservation you want to remove from the layer.  Here's an example:  ```json {   "environmentKey": "production",   "instructions": [{       "kind": "removeExperiment",       "experimentKey": "exp-key"   }] } ```  </details> 
   */
  updateLayer: (input: {
    /** Optional comment describing the update */
    comment?: string;
    /** The environment key used for making environment specific updates. For example, updating the reservation of an experiment */
    environmentKey?: string;
    /** The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require a <code>value</code> field in the array element. */
    instructions: Instructions;
    /** The project key */
    projectKey: string;
    /** The layer key */
    layerKey: string;
  }) => Promise<LayerRep>;

  /**
   * Get a list of all metric groups for the specified project.  ### Expanding the metric groups response  This endpoint does not support response expansion.  Although the API accepts an `expand` query parameter for compatibility reasons, it does not currently modify the response. The parameter is reserved for future use.  ### Filtering metric groups  The `filter` parameter supports the following operators: `contains`, `equals`, `anyOf`.  #### Supported fields and operators  You can only filter certain fields in metrics when using the `filter` parameter. Additionally, you can only filter some fields with certain operators.  When you search for metrics, the `filter` parameter supports the following fields and operators:  |<div style="width:120px">Field</div> |Description |Supported operators | |---|---|---| | `experimentStatus` | The experiment's status. One of `not_started`, `running`, `stopped`, `started`. | `equals` | | `hasConnections` | Whether the metric group has connections to experiments or guarded rollouts. One of `true`, `false`. | `equals` | | `kind` | The metric group kind. One of `funnel`, `standard`. | `equals` | | `maintainerIds` | The metric maintainer IDs. | `anyOf` | | `maintainerTeamKey` | The metric maintainer team key. | `equals` | | `query` | A "fuzzy" search across metric group key and name. Supply a string or list of strings to the operator. | `equals` |  ### Sorting metric groups  LaunchDarkly supports the following fields for sorting:  - `name` sorts by metric group name. - `createdAt` sorts by the creation date of the metric group. - `connectionCount` sorts by the number of connections to experiments the metric group has.  By default, the sort is in ascending order. Use `-` to sort in descending order. For example, `?sort=name` sorts the response by metric group name in ascending order, and `?sort=-name` sorts in descending order.  #### Sample query  `filter=experimentStatus equals 'not_started' and query equals 'metric name'` 
   */
  getMetricGroups: (input: {
    /** The project key */
    projectKey: string;
    /** Accepts filter by `experimentStatus`, `query`, `kind`, `hasConnections`, `maintainerIds`, and `maintainerTeamKey`. Example: `filter=experimentStatus equals 'running' and query equals 'test'`. */
    filter?: string;
    /** A comma-separated list of fields to sort by. Fields prefixed by a dash ( - ) sort in descending order. Read the endpoint description for a full list of available sort fields. */
    sort?: string;
    /** This parameter is reserved for future use and is not currently supported on this endpoint. */
    expand?: string;
    /** The number of metric groups to return in the response. Defaults to 20. Maximum limit is 50. */
    limit?: number;
    /** Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items. */
    offset?: number;
  }) => Promise<MetricGroupCollectionRep>;

  /**
   * Create a new metric group in the specified project
   */
  createMetricGroup: (input: {
    /** A unique key to reference the metric group */
    key?: string;
    /** A human-friendly name for the metric group */
    name: string;
    /** The type of the metric group */
    kind: "funnel" | "standard";
    /** Description of the metric group */
    description?: string;
    /** The ID of the member who maintains this metric group */
    maintainerId: string;
    /** Tags for the metric group */
    tags: (string)[];
    /** An ordered list of the metrics in this metric group */
    metrics: (MetricInMetricGroupInput)[];
    /** The project key */
    projectKey: string;
  }) => Promise<MetricGroupRep>;

  /**
   * Get information for a single metric group from the specific project.  ### Expanding the metric group response LaunchDarkly supports two fields for expanding the "Get metric group" response. By default, these fields are **not** included in the response.  To expand the response, append the `expand` query parameter and add a comma-separated list with either or both of the following fields:  - `experiments` includes all experiments from the specific project that use the metric group - `experimentCount` includes the number of experiments from the specific project that use the metric group  For example, `expand=experiments` includes the `experiments` field in the response. 
   */
  getMetricGroup: (input: {
    /** The project key */
    projectKey: string;
    /** The metric group key */
    metricGroupKey: string;
    /** A comma-separated list of properties that can reveal additional information in the response. */
    expand?: string;
  }) => Promise<MetricGroupRep>;

  /**
   * Patch a metric group by key. Updating a metric group uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes.
   */
  patchMetricGroup: (input: {
    body: JsonPatch;
    /** The project key */
    projectKey: string;
    /** The metric group key */
    metricGroupKey: string;
  }) => Promise<MetricGroupRep>;

  /**
   * Delete a metric group by key.
   */
  deleteMetricGroup: (input: {
    /** The project key */
    projectKey: string;
    /** The metric group key */
    metricGroupKey: string;
  }) => Promise<undefined>;

  /**
   * Get all release pipelines for a project.  ### Filtering release pipelines  LaunchDarkly supports the following fields for filters:  - `query` is a string that matches against the release pipeline `key`, `name`, and `description`. It is not case sensitive. For example: `?filter=query:examplePipeline`.  - `env` is a string that matches an environment key. For example: `?filter=env:production`. 
   */
  getAllReleasePipelines: (input: {
    /** The project key */
    projectKey: string;
    /** A comma-separated list of filters. Each filter is of the form field:value. Read the endpoint description for a full list of available filter fields. */
    filter?: string;
    /** The maximum number of items to return. Defaults to 20. */
    limit?: number;
    /** Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
  }) => Promise<ReleasePipelineCollection>;

  /**
   * Creates a new release pipeline.  The first release pipeline you create is automatically set as the default release pipeline for your project. To change the default release pipeline, use the [Update project](https://launchdarkly.com/docs/api/projects/patch-project) API to set the `defaultReleasePipelineKey`.  You can create up to 20 release pipelines per project. 
   */
  postReleasePipeline: (input: {
    /** The release pipeline description */
    description?: string;
    /** The unique identifier of this release pipeline */
    key: string;
    /** The name of the release pipeline */
    name: string;
    /** A logical grouping of one or more environments that share attributes for rolling out changes */
    phases: (CreatePhaseInput)[];
    /** A list of tags for this release pipeline */
    tags?: (string)[];
    /** Whether or not the newly created pipeline should be set as the default pipeline for this project */
    isProjectDefault?: boolean;
    /** Whether or not the pipeline is enabled for Release Automation. */
    isLegacy?: boolean;
    /** The project key */
    projectKey: string;
  }) => Promise<ReleasePipeline>;

  /**
   * Get a release pipeline by key
   */
  getReleasePipelineByKey: (input: {
    /** The project key */
    projectKey: string;
    /** The release pipeline key */
    pipelineKey: string;
  }) => Promise<ReleasePipeline>;

  /**
   * Updates a release pipeline.
   */
  putReleasePipeline: (input: {
    /** The release pipeline description */
    description?: string;
    /** The name of the release pipeline */
    name: string;
    /** A logical grouping of one or more environments that share attributes for rolling out changes */
    phases: (CreatePhaseInput)[];
    /** A list of tags for this release pipeline */
    tags?: (string)[];
    /** The project key */
    projectKey: string;
    /** The release pipeline key */
    pipelineKey: string;
  }) => Promise<ReleasePipeline>;

  /**
   * Deletes a release pipeline.  You cannot delete the default release pipeline.  If you want to delete a release pipeline that is currently the default, create a second release pipeline and set it as the default. Then delete the first release pipeline. To change the default release pipeline, use the [Update project](https://launchdarkly.com/docs/api/projects/patch-project) API to set the `defaultReleasePipelineKey`. 
   */
  deleteReleasePipeline: (input: {
    /** The project key */
    projectKey: string;
    /** The release pipeline key */
    pipelineKey: string;
  }) => Promise<undefined>;

  /**
   * Get details on the progression of all releases, across all flags, for a release pipeline
   */
  getAllReleaseProgressionsForReleasePipeline: (input: {
    /** The project key */
    projectKey: string;
    /** The pipeline key */
    pipelineKey: string;
    /** Accepts filter by `status` and `activePhaseId`. `status` can take a value of `completed` or `active`. `activePhaseId` takes a UUID and will filter results down to releases active on the specified phase. Providing `status equals completed` along with an `activePhaseId` filter will return an error as they are disjoint sets of data. The combination of `status equals active` and `activePhaseId` will return the same results as `activePhaseId` alone. */
    filter?: string;
    /** The maximum number of items to return. Defaults to 20. */
    limit?: number;
    /** Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
  }) => Promise<ReleaseProgressionCollection>;

  /**
   * Get a list of IP ranges the LaunchDarkly service uses. You can use this list to allow LaunchDarkly through your firewall. We post upcoming changes to this list in advance on our [status page](https://status.launchdarkly.com/). <br /><br />In the sandbox, click 'Play' and enter any string in the 'Authorization' field to test this endpoint.
   */
  getIps: () => Promise<IpList>;

  /**
   * Get a complete list of custom roles. This includes project and organization roles that you create, or that are provided as presets by LaunchDarkly. It does not include base roles.
   */
  getCustomRoles: (input: {
    /** The maximum number of custom roles to return. Defaults to 20. */
    limit?: number;
    /** Where to start in the list. Defaults to 0. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
  }) => Promise<CustomRoles>;

  /**
   * Create a new custom role
   */
  postCustomRole: (input: {
    /** A human-friendly name for the custom role */
    name: string;
    /** The custom role key */
    key: string;
    /** Description of custom role */
    description?: string;
    /** Resource statements for custom role */
    policy: StatementPostList;
    /** Base permissions to use for this role. Defaults to no_access (older roles defaulted to reader). Recommended to set this to no_access in all cases. */
    basePermissions?: RoleType;
    /** The category of resources this role is intended to manage. Can be <code>organization</code>, <code>project</code>, or <code>any</code>. This field is immutable. */
    resourceCategory?: ResourceCategory;
  }) => Promise<CustomRole>;

  /**
   * Get a single custom role by key or ID
   */
  getCustomRole: (input: {
    /** The custom role key or ID */
    customRoleKey: string;
  }) => Promise<CustomRole>;

  /**
   * Update a single custom role. Updating a custom role uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) or [JSON merge patch](https://datatracker.ietf.org/doc/html/rfc7386) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).<br/><br/>To add an element to the `policy` array, set the `path` to `/policy` and then append `/<array index>`. Use `/0` to add to the beginning of the array. Use `/-` to add to the end of the array.
   */
  patchCustomRole: (input: {
    /** A JSON patch representation of the change to make */
    patch: JsonPatch;
    /** Optional comment */
    comment?: string;
    /** The custom role key */
    customRoleKey: string;
  }) => Promise<CustomRole>;

  /**
   * Delete a custom role by key
   */
  deleteCustomRole: (input: {
    /** The custom role key */
    customRoleKey: string;
  }) => Promise<undefined>;

  /**
   * Get a list of all segments in the given project.  Segments can be rule-based, list-based, or synced. Big segments include larger list-based segments and synced segments. Some fields in the response only apply to big segments.  ### Filtering segments  The `filter` parameter supports the following operators: `equals`, `anyOf`, and `exists`.  You can also combine filters in the following ways:  - Use a comma (`,`) as an AND operator - Use a vertical bar (`|`) as an OR operator - Use parentheses (`()`) to group filters  #### Supported fields and operators  You can only filter certain fields in segments when using the `filter` parameter. Additionally, you can only filter some fields with certain operators.  When you search for segments, the `filter` parameter supports the following fields and operators:  |<div style="width:120px">Field</div> |Description |Supported operators | |---|---|---| | `excludedKeys` | The segment keys of segments to exclude from the results. | `anyOf` | | `external` | Whether the segment is a synced segment. | `exists` | | `includedKeys` | The segment keys of segments to include in the results. | `anyOf` | | `query` | A "fuzzy" search across segment key, name, and description. Supply a string or list of strings to the operator. | `equals` | | `tags` | The segment tags. | `anyOf` | | `unbounded` | Whether the segment is a standard segment (`false`) or a big segment (`true`). Standard segments include rule-based segments and smaller list-based segments. Big segments include larger list-based segments and synced segments. | `equals` |  Here are a few examples:  * The filter `?filter=tags anyOf ["enterprise", "beta"],query equals "toggle"` matches segments with "toggle" in their key, name, or description that also have "enterprise" or "beta" as a tag. * The filter `?filter=excludedKeys anyOf ["segmentKey1", "segmentKey2"]` excludes the segments with those keys from the results. * The filter `?filter=unbounded equals true` matches larger list-based segments and synced segments.  The documented values for `filter` query parameters are prior to URL encoding. For example, the `[` in `?filter=tags anyOf ["enterprise", "beta"]` must be encoded to `%5B`. 
   */
  getSegments: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The number of segments to return. Defaults to 20. */
    limit?: number;
    /** Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
    /** Accepts sorting order and fields. Fields can be comma separated. Possible fields are 'creationDate', 'name', 'lastModified'. Example: `sort=name` sort by names ascending or `sort=-name,creationDate` sort by names descending and creationDate ascending. */
    sort?: string;
    /** Accepts filter by `excludedKeys`, `external`, `includedKeys`, `query`, `tags`, `unbounded`, `view`. To learn more about the filter syntax, read the  'Filtering segments' section above. */
    filter?: string;
  }) => Promise<UserSegments>;

  /**
   * Create a new segment.
   */
  postSegment: (input: {
    /** A human-friendly name for the segment */
    name: string;
    /** A unique key used to reference the segment */
    key: string;
    /** A description of the segment's purpose */
    description?: string;
    /** Tags for the segment */
    tags?: (string)[];
    /** Whether to create a standard segment (<code>false</code>) or a big segment (<code>true</code>). Standard segments include rule-based and smaller list-based segments. Big segments include larger list-based segments and synced segments. Only use a big segment if you need to add more than 15,000 individual targets. */
    unbounded?: boolean;
    /** For big segments, the targeted context kind. */
    unboundedContextKind?: string;
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
  }) => Promise<UserSegment>;

  /**
   * Get a single segment by key.<br/><br/>Segments can be rule-based, list-based, or synced. Big segments include larger list-based segments and synced segments. Some fields in the response only apply to big segments.
   */
  getSegment: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The segment key */
    segmentKey: string;
  }) => Promise<UserSegment>;

  /**
   * Update a segment. The request body must be a valid semantic patch, JSON patch, or JSON merge patch. To learn more the different formats, read [Updates](https://launchdarkly.com/docs/api#updates).  ### Using semantic patches on a segment  To make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).  The body of a semantic patch request for updating segments requires an `environmentKey` in addition to `instructions` and an optional `comment`. The body of the request takes the following properties:  * `comment` (string): (Optional) A description of the update. * `environmentKey` (string): (Required) The key of the LaunchDarkly environment. * `instructions` (array): (Required) A list of actions the update should perform. Each action in the list must be an object with a `kind` property that indicates the instruction. If the action requires parameters, you must include those parameters as additional fields in the object.  ### Instructions  Semantic patch requests support the following `kind` instructions for updating segments.  <details> <summary>Click to expand instructions for <strong>updating segment details and settings</strong></summary>  #### addTags  Adds tags to the segment.  ##### Parameters  - `values`: A list of tags to add.  Here's an example:  ```json {   "instructions": [{     "kind": "addTags",     "values": ["tag1", "tag2"]   }] } ```  #### removeTags  Removes tags from the segment.  ##### Parameters  - `values`: A list of tags to remove.  Here's an example:  ```json {   "instructions": [{     "kind": "removeTags",     "values": ["tag1", "tag2"]   }] } ```  #### updateName  Updates the name of the segment.  ##### Parameters  - `value`: Name of the segment.  Here's an example:  ```json {   "instructions": [{     "kind": "updateName",     "value": "Updated segment name"   }] } ```  </details>  <details> <summary>Click to expand instructions for <strong>updating segment individual targets</strong></summary>  #### addExcludedTargets  Adds context keys to the individual context targets excluded from the segment for the specified `contextKind`. Returns an error if this causes the same context key to be both included and excluded, or if the number of operations on targets exceeds the batch limit of 1,500.  ##### Parameters  - `contextKind`: The context kind the targets should be added to. - `values`: List of keys.  Here's an example:  ```json {   "instructions": [{     "kind": "addExcludedTargets",     "contextKind": "org",     "values": [ "org-key-123abc", "org-key-456def" ]   }] } ```  #### addExcludedUsers  Adds user keys to the individual user targets excluded from the segment. Returns an error if this causes the same user key to be both included and excluded, or if the number of operations on targets exceeds the batch limit of 1,500. If you are working with contexts, use `addExcludedTargets` instead of this instruction.  ##### Parameters  - `values`: List of user keys.  Here's an example:  ```json {   "instructions": [{     "kind": "addExcludedUsers",     "values": [ "user-key-123abc", "user-key-456def" ]   }] } ```  #### addIncludedTargets  Adds context keys to the individual context targets included in the segment for the specified `contextKind`. Returns an error if this causes the same context key to be both included and excluded, or if the number of operations on targets exceeds the batch limit of 1,500.  ##### Parameters  - `contextKind`: The context kind the targets should be added to. - `values`: List of keys.  Here's an example:  ```json {   "instructions": [{     "kind": "addIncludedTargets",     "contextKind": "org",     "values": [ "org-key-123abc", "org-key-456def" ]   }] } ```  #### addIncludedUsers  Adds user keys to the individual user targets included in the segment. Returns an error if this causes the same user key to be both included and excluded, or if the number of operations on targets exceeds the batch limit of 1,500. If you are working with contexts, use `addIncludedTargets` instead of this instruction.  ##### Parameters  - `values`: List of user keys.  Here's an example:  ```json {   "instructions": [{     "kind": "addIncludedUsers",     "values": [ "user-key-123abc", "user-key-456def" ]   }] } ```  #### removeExcludedTargets  Removes context keys from the individual context targets excluded from the segment for the specified `contextKind`. Returns an error if the number of operations on targets exceeds the batch limit of 1,500.  ##### Parameters  - `contextKind`: The context kind the targets should be removed from. - `values`: List of keys.  Here's an example:  ```json {   "instructions": [{     "kind": "removeExcludedTargets",     "contextKind": "org",     "values": [ "org-key-123abc", "org-key-456def" ]   }] } ```  #### removeExcludedUsers  Removes user keys from the individual user targets excluded from the segment. If you are working with contexts, use `removeExcludedTargets` instead of this instruction. Returns an error if the number of operations on targets exceeds the batch limit of 1,500.  ##### Parameters  - `values`: List of user keys.  Here's an example:  ```json {   "instructions": [{     "kind": "removeExcludedUsers",     "values": [ "user-key-123abc", "user-key-456def" ]   }] } ```  #### removeIncludedTargets  Removes context keys from the individual context targets included in the segment for the specified `contextKind`. Returns an error if the number of operations on targets exceeds the batch limit of 1,500.  ##### Parameters  - `contextKind`: The context kind the targets should be removed from. - `values`: List of keys.  Here's an example:  ```json {   "instructions": [{     "kind": "removeIncludedTargets",     "contextKind": "org",     "values": [ "org-key-123abc", "org-key-456def" ]   }] } ```  #### removeIncludedUsers  Removes user keys from the individual user targets included in the segment. If you are working with contexts, use `removeIncludedTargets` instead of this instruction. Returns an error if the number of operations on targets exceeds the batch limit of 1,500.  ##### Parameters  - `values`: List of user keys.  Here's an example:  ```json {   "instructions": [{     "kind": "removeIncludedUsers",     "values": [ "user-key-123abc", "user-key-456def" ]   }] } ```  </details>  <details> <summary>Click to expand instructions for <strong>updating segment targeting rules</strong></summary>  #### addClauses  Adds the given clauses to the rule indicated by `ruleId`.  ##### Parameters  - `clauses`: Array of clause objects, with `contextKind` (string), `attribute` (string), `op` (string), `negate` (boolean), and `values` (array of strings, numbers, or dates) properties. The `contextKind`, if not provided, defaults to `user`. The `contextKind`, `attribute`, and `values` are case sensitive. The `op` must be lower-case. - `ruleId`: ID of a rule in the segment.  Here's an example:  ```json {   "instructions": [{     "kind": "addClauses",     "clauses": [       {         "attribute": "email",         "negate": false,         "op": "contains",         "values": ["value1"]       }     ],     "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",   }] } ```  #### addRule  Adds a new targeting rule to the segment. The rule may contain `clauses`.  ##### Parameters  - `clauses`: Array of clause objects, with `contextKind` (string), `attribute` (string), `op` (string), `negate` (boolean), and `values` (array of strings, numbers, or dates) properties. The `contextKind`, if not provided, defaults to `user`. The `contextKind`, `attribute`, and `values` are case sensitive. The `op` must be lower-case. - `description`: A description of the rule.  Here's an example:  ```json {   "instructions": [{     "kind": "addRule",     "clauses": [       {         "attribute": "email",         "op": "contains",         "negate": false,         "values": ["@launchdarkly.com"]       }     ],     "description": "Targeting rule for LaunchDarkly employees",   }] } ```  #### addValuesToClause  Adds `values` to the values of the clause that `ruleId` and `clauseId` indicate. Does not update the context kind, attribute, or operator.  ##### Parameters  - `ruleId`: ID of a rule in the segment. - `clauseId`: ID of a clause in that rule. - `values`: Array of strings, case sensitive.  Here's an example:  ```json {   "instructions": [{     "kind": "addValuesToClause",     "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",     "clauseId": "10a58772-3121-400f-846b-b8a04e8944ed",     "values": ["beta_testers"]   }] } ```  #### removeClauses  Removes the clauses specified by `clauseIds` from the rule indicated by `ruleId`.  ##### Parameters  - `ruleId`: ID of a rule in the segment. - `clauseIds`: Array of IDs of clauses in the rule.  Here's an example:  ```json {   "instructions": [{     "kind": "removeClauses",     "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",     "clauseIds": ["10a58772-3121-400f-846b-b8a04e8944ed", "36a461dc-235e-4b08-97b9-73ce9365873e"]   }] } ```  #### removeRule  Removes the targeting rule specified by `ruleId`. Does nothing if the rule does not exist.  ##### Parameters  - `ruleId`: ID of a rule in the segment.  Here's an example:  ```json {   "instructions": [{     "kind": "removeRule",     "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29"   }] } ```  #### removeValuesFromClause  Removes `values` from the values of the clause indicated by `ruleId` and `clauseId`. Does not update the context kind, attribute, or operator.  ##### Parameters  - `ruleId`: ID of a rule in the segment. - `clauseId`: ID of a clause in that rule. - `values`: Array of strings, case sensitive.  Here's an example:  ```json {   "instructions": [{     "kind": "removeValuesFromClause",     "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",     "clauseId": "10a58772-3121-400f-846b-b8a04e8944ed",     "values": ["beta_testers"]   }] } ```  #### reorderRules  Rearranges the rules to match the order given in `ruleIds`. Returns an error if `ruleIds` does not match the current set of rules in the segment.  ##### Parameters  - `ruleIds`: Array of IDs of all targeting rules in the segment.  Here's an example:  ```json {   "instructions": [{     "kind": "reorderRules",     "ruleIds": ["a902ef4a-2faf-4eaf-88e1-ecc356708a29", "63c238d1-835d-435e-8f21-c8d5e40b2a3d"]   }] } ```  #### updateClause  Replaces the clause indicated by `ruleId` and `clauseId` with `clause`.  ##### Parameters  - `ruleId`: ID of a rule in the segment. - `clauseId`: ID of a clause in that rule. - `clause`: New `clause` object, with `contextKind` (string), `attribute` (string), `op` (string), `negate` (boolean), and `values` (array of strings, numbers, or dates) properties. The `contextKind`, if not provided, defaults to `user`. The `contextKind`, `attribute`, and `values` are case sensitive. The `op` must be lower-case.  Here's an example:  ```json {   "instructions": [{     "kind": "updateClause",     "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",     "clauseId": "10c7462a-2062-45ba-a8bb-dfb3de0f8af5",     "clause": {       "contextKind": "user",       "attribute": "country",       "op": "in",       "negate": false,       "values": ["Mexico", "Canada"]     }   }] } ```  #### updateRuleDescription  Updates the description of the segment targeting rule.  ##### Parameters  - `description`: The new human-readable description for this rule. - `ruleId`: The ID of the rule. You can retrieve this by making a GET request for the segment.  Here's an example:  ```json {   "instructions": [{     "kind": "updateRuleDescription",     "description": "New rule description",     "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29"   }] } ```  #### updateRuleRolloutAndContextKind  For a rule that includes a percentage of targets, updates the percentage and the context kind of the targets to include.  ##### Parameters  - `ruleId`: The ID of a targeting rule in the segment that includes a percentage of targets. - `weight`: The weight, in thousandths of a percent (0-100000). - `contextKind`: The context kind.  Here's an example:  ```json {   "instructions": [{     "kind": "reorderRules",     "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",     "weight": "20000",     "contextKind": "device"   }] } ```  </details>  <details> <summary>Click to expand instructions for <strong>working with Big Segments</strong></summary>  A "big segment" is a segment that is either a synced segment, or a list-based segment with more than 15,000 entries that includes only one targeted context kind. LaunchDarkly uses different implementations for different types of segments so that all of your segments have good performance.  The following semantic patch instructions apply only to these [larger list-based segments](https://launchdarkly.com/docs/home/flags/segments-create#create-larger-list-based-segments).  #### addBigSegmentExcludedTargets  For use with [larger list-based segments](https://launchdarkly.com/docs/home/flags/segments-create#create-larger-list-based-segments) ONLY. Adds context keys to the context targets excluded from the segment. Returns an error if this causes the same context key to be both included and excluded.  ##### Parameters  - `values`: List of context keys.  Here's an example:  ```json {   "instructions": [{     "kind": "addBigSegmentExcludedTargets",     "values": [ "org-key-123abc", "org-key-456def" ]   }] } ```  #### addBigSegmentIncludedTargets  For use with [larger list-based segments](https://launchdarkly.com/docs/home/flags/segments-create#create-larger-list-based-segments) ONLY. Adds context keys to the context targets included in the segment. Returns an error if this causes the same context key to be both included and excluded.  ##### Parameters  - `values`: List of context keys.  Here's an example:  ```json {   "instructions": [{     "kind": "addBigSegmentIncludedTargets",     "values": [ "org-key-123abc", "org-key-456def" ]   }] } ```  #### processBigSegmentImport  For use with [larger list-based segments](https://launchdarkly.com/docs/home/flags/segments-create#create-larger-list-based-segments) ONLY. Processes a segment import.  ##### Parameters  - `importId`: The ID of the import. The import ID is returned in the `Location` header as part of the [Create big segment import](https://launchdarkly.com/docs/api/segments/create-big-segment-import) request.  Here's an example:  ```json {   "instructions": [{     "kind": "processBigSegmentImport",     "importId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29"   }] } ```   #### removeBigSegmentExcludedTargets  For use with [larger list-based segments](https://launchdarkly.com/docs/home/flags/segments-create#create-larger-list-based-segments) ONLY. Removes context keys from the context targets excluded from the segment.  ##### Parameters  - `values`: List of context keys.  Here's an example:  ```json {   "instructions": [{     "kind": "removeBigSegmentExcludedTargets",     "values": [ "org-key-123abc", "org-key-456def" ]   }] } ```  #### removeBigSegmentIncludedTargets  For use with [larger list-based segments](https://launchdarkly.com/docs/home/flags/segments-create#create-larger-list-based-segments) ONLY. Removes context keys from the context targets included in the segment.  ##### Parameters  - `values`: List of context keys.  Here's an example:  ```json {   "instructions": [{     "kind": "removeBigSegmentIncludedTargets",     "values": [ "org-key-123abc", "org-key-456def" ]   }] } ```  </details>  ### Using JSON patches on a segment  If you do not include the header described above, you can use a [JSON patch](https://launchdarkly.com/docs/api#updates-using-json-patch) or [JSON merge patch](https://datatracker.ietf.org/doc/html/rfc7386) representation of the desired changes.  For example, to update the description for a segment with a JSON patch, use the following request body:  ```json {   "patch": [     {       "op": "replace",       "path": "/description",       "value": "new description"     }   ] } ```  To update fields in the segment that are arrays, set the `path` to the name of the field and then append `/<array index>`. Use `/0` to add the new entry to the beginning of the array. Use `/-` to add the new entry to the end of the array.  For example, to add a rule to a segment, use the following request body:  ```json {   "patch":[     {       "op": "add",       "path": "/rules/0",       "value": {         "clauses": [{ "contextKind": "user", "attribute": "email", "op": "endsWith", "values": [".edu"], "negate": false }]       }     }   ] } ```  To add or remove targets from segments, we recommend using semantic patch. Semantic patch for segments includes specific instructions for adding and removing both included and excluded targets. 
   */
  patchSegment: (input: {
    /** A JSON patch representation of the change to make */
    patch: JsonPatch;
    /** Optional comment */
    comment?: string;
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The segment key */
    segmentKey: string;
    /** If true, the patch will be validated but not persisted. Returns a preview of the segment after the patch is applied. */
    dryRun?: boolean;
  }) => Promise<UserSegment>;

  /**
   * Delete a segment.
   */
  deleteSegment: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The segment key */
    segmentKey: string;
  }) => Promise<undefined>;

  /**
   * Update context targets included or excluded in a big segment. Big segments include larger list-based segments and synced segments. This operation does not support standard segments.
   */
  updateBigSegmentContextTargets: (input: {
    included?: SegmentUserList;
    excluded?: SegmentUserList;
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The segment key */
    segmentKey: string;
  }) => Promise<undefined>;

  /**
   * Get the membership status (included/excluded) for a given context in this big segment. Big segments include larger list-based segments and synced segments. This operation does not support standard segments.
   */
  getSegmentMembershipForContext: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The segment key */
    segmentKey: string;
    /** The context key */
    contextKey: string;
  }) => Promise<BigSegmentTarget>;

  /**
   * Starts a new export process for a big segment. This is an export for a synced segment or a list-based segment that can include more than 15,000 entries.
   */
  createBigSegmentExport: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The segment key */
    segmentKey: string;
  }) => Promise<undefined>;

  /**
   * Returns information about a big segment export process. This is an export for a synced segment or a list-based segment that can include more than 15,000 entries.
   */
  getBigSegmentExport: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The segment key */
    segmentKey: string;
    /** The export ID */
    exportID: string;
  }) => Promise<Export>;

  /**
   * Start a new import process for a big segment. This is an import for a list-based segment that can include more than 15,000 entries.
   */
  createBigSegmentImport: (input: {
    /** CSV file containing keys */
    file?: string;
    /** Import mode. Use either `merge` or `replace` */
    mode?: string;
    /** Whether to wait for approvals before processing the import */
    waitOnApprovals?: boolean;
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The segment key */
    segmentKey: string;
  }) => Promise<undefined>;

  /**
   * Returns information about a big segment import process. This is the import of a list-based segment that can include more than 15,000 entries.
   */
  getBigSegmentImport: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The segment key */
    segmentKey: string;
    /** The import ID */
    importID: string;
  }) => Promise<Import>;

  /**
   * Update user context targets included or excluded in a big segment. Big segments include larger list-based segments and synced segments. This operation does not support standard segments.
   */
  updateBigSegmentTargets: (input: {
    included?: SegmentUserList;
    excluded?: SegmentUserList;
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The segment key */
    segmentKey: string;
  }) => Promise<undefined>;

  /**
   * > ### Contexts are now available > > After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should use [Get expiring targets for segment](https://launchdarkly.com/docs/api/segments/get-expiring-targets-for-segment) instead of this endpoint. To learn more, read [Contexts](https://launchdarkly.com/docs/home/observability/contexts).  Get the membership status (included/excluded) for a given user in this big segment. This operation does not support standard segments. 
   */
  getSegmentMembershipForUser: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The segment key */
    segmentKey: string;
    /** The user key */
    userKey: string;
  }) => Promise<BigSegmentTarget>;

  /**
   * Get a list of a segment's context targets that are scheduled for removal.
   */
  getExpiringTargetsForSegment: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The segment key */
    segmentKey: string;
  }) => Promise<ExpiringTargetGetResponse>;

  /**
   *  Update expiring context targets for a segment. Updating a context target expiration uses the semantic patch format.  To make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).  If the request is well-formed but any of its instructions failed to process, this operation returns status code `200`. In this case, the response `errors` array will be non-empty.  ### Instructions  Semantic patch requests support the following `kind` instructions for updating expiring context targets.  <details> <summary>Click to expand instructions for <strong>updating expiring context targets</strong></summary>  #### addExpiringTarget  Schedules a date and time when LaunchDarkly will remove a context from segment targeting. The segment must already have the context as an individual target.  ##### Parameters  - `targetType`: The type of individual target for this context. Must be either `included` or `excluded`. - `contextKey`: The context key. - `contextKind`: The kind of context being targeted. - `value`: The date when the context should expire from the segment targeting, in Unix milliseconds.  Here's an example:  ```json {   "instructions": [{     "kind": "addExpiringTarget",     "targetType": "included",     "contextKey": "user-key-123abc",     "contextKind": "user",     "value": 1754092860000   }] } ```  #### updateExpiringTarget  Updates the date and time when LaunchDarkly will remove a context from segment targeting.  ##### Parameters  - `targetType`: The type of individual target for this context. Must be either `included` or `excluded`. - `contextKey`: The context key. - `contextKind`: The kind of context being targeted. - `value`: The new date when the context should expire from the segment targeting, in Unix milliseconds. - `version`: (Optional) The version of the expiring target to update. If included, update will fail if version doesn't match current version of the expiring target.  Here's an example:  ```json {   "instructions": [{     "kind": "updateExpiringTarget",     "targetType": "included",     "contextKey": "user-key-123abc",     "contextKind": "user",     "value": 1754179260000   }] } ```  #### removeExpiringTarget  Removes the scheduled expiration for the context in the segment.  ##### Parameters  - `targetType`: The type of individual target for this context. Must be either `included` or `excluded`. - `contextKey`: The context key. - `contextKind`: The kind of context being targeted.  Here's an example:  ```json {   "instructions": [{     "kind": "removeExpiringTarget",     "targetType": "included",     "contextKey": "user-key-123abc",     "contextKind": "user",   }] } ```  </details> 
   */
  patchExpiringTargetsForSegment: (input: {
    /** Optional description of changes */
    comment?: string;
    /** Semantic patch instructions for the desired changes to the resource */
    instructions: (PatchSegmentExpiringTargetInstruction)[];
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The segment key */
    segmentKey: string;
  }) => Promise<ExpiringTargetPatchResponse>;

  /**
   * > ### Contexts are now available > > After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should use [Get expiring targets for segment](https://launchdarkly.com/docs/api/segments/get-expiring-targets-for-segment) instead of this endpoint. To learn more, read [Contexts](https://launchdarkly.com/docs/home/observability/contexts).  Get a list of a segment's user targets that are scheduled for removal. 
   */
  getExpiringUserTargetsForSegment: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The segment key */
    segmentKey: string;
  }) => Promise<ExpiringUserTargetGetResponse>;

  /**
   *  > ### Contexts are now available > > After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should use [Update expiring targets for segment](https://launchdarkly.com/docs/api/segments/patch-expiring-targets-for-segment) instead of this endpoint. To learn more, read [Contexts](https://launchdarkly.com/docs/home/observability/contexts).  Update expiring user targets for a segment. Updating a user target expiration uses the semantic patch format.  To make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).  If the request is well-formed but any of its instructions failed to process, this operation returns status code `200`. In this case, the response `errors` array will be non-empty.  ### Instructions  Semantic patch requests support the following `kind` instructions for updating expiring user targets.  <details> <summary>Click to expand instructions for <strong>updating expiring user targets</strong></summary>  #### addExpireUserTargetDate  Schedules a date and time when LaunchDarkly will remove a user from segment targeting.  ##### Parameters  - `targetType`: A segment's target type, must be either `included` or `excluded`. - `userKey`: The user key. - `value`: The date when the user should expire from the segment targeting, in Unix milliseconds.  #### updateExpireUserTargetDate  Updates the date and time when LaunchDarkly will remove a user from segment targeting.  ##### Parameters  - `targetType`: A segment's target type, must be either `included` or `excluded`. - `userKey`: The user key. - `value`: The new date when the user should expire from the segment targeting, in Unix milliseconds. - `version`: The segment version.  #### removeExpireUserTargetDate  Removes the scheduled expiration for the user in the segment.  ##### Parameters  - `targetType`: A segment's target type, must be either `included` or `excluded`. - `userKey`: The user key.  </details> 
   */
  patchExpiringUserTargetsForSegment: (input: {
    /** Optional description of changes */
    comment?: string;
    /** Semantic patch instructions for the desired changes to the resource */
    instructions: (PatchSegmentInstruction)[];
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The segment key */
    segmentKey: string;
  }) => Promise<ExpiringUserTargetPatchResponse>;

  /**
   * Return a list of teams.  By default, this returns the first 20 teams. Page through this list with the `limit` parameter and by following the `first`, `prev`, `next`, and `last` links in the `_links` field that returns. If those links do not appear, the pages they refer to don't exist. For example, the `first` and `prev` links will be missing from the response on the first page, because there is no previous page and you cannot return to the first page when you are already on the first page.  ### Filtering teams  LaunchDarkly supports the following fields for filters:  - `query` is a string that matches against the teams' names and keys. It is not case-sensitive.   - A request with `query:abc` returns teams with the string `abc` in their name or key. - `nomembers` is a boolean that filters the list of teams who have 0 members   - A request with `nomembers:true` returns teams that have 0 members   - A request with `nomembers:false` returns teams that have 1 or more members  ### Expanding the teams response LaunchDarkly supports expanding several fields in the "List teams" response. By default, these fields are **not** included in the response.  To expand the response, append the `expand` query parameter and add a comma-separated list with any of the following fields:  * `members` includes the total count of members that belong to the team. * `roles` includes a paginated list of the custom roles that you have assigned to the team. * `roleAttributes` includes a list of the role attributes that you have assigned to the team. * `projects` includes a paginated list of the projects that the team has any write access to. * `maintainers` includes a paginated list of the maintainers that you have assigned to the team.  For example, `expand=members,maintainers` includes the `members` and `maintainers` fields in the response. 
   */
  getTeams: (input: {
    /** The number of teams to return in the response. Defaults to 20. */
    limit?: number;
    /** Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and returns the next `limit` items. */
    offset?: number;
    /** A comma-separated list of filters. Each filter is constructed as `field:value`. */
    filter?: string;
    /** A comma-separated list of properties that can reveal additional information in the response. */
    expand?: string;
  }) => Promise<Teams>;

  /**
   * Create a team. To learn more, read [Creating a team](https://launchdarkly.com/docs/home/account/create-teams).  ### Expanding the teams response LaunchDarkly supports four fields for expanding the "Create team" response. By default, these fields are **not** included in the response.  To expand the response, append the `expand` query parameter and add a comma-separated list with any of the following fields:  * `members` includes the total count of members that belong to the team. * `roles` includes a paginated list of the custom roles that you have assigned to the team. * `projects` includes a paginated list of the projects that the team has any write access to. * `maintainers` includes a paginated list of the maintainers that you have assigned to the team.  For example, `expand=members,roles` includes the `members` and `roles` fields in the response. 
   */
  postTeam: (input: {
    /** List of custom role keys the team will access */
    customRoleKeys?: (string)[];
    /** A description of the team */
    description?: string;
    /** The team key */
    key: string;
    /** A list of member IDs who belong to the team */
    memberIDs?: (string)[];
    /** A human-friendly name for the team */
    name: string;
    /** A list of permission grants. Permission grants allow access to a specific action, without having to create or update a custom role. */
    permissionGrants?: (PermissionGrantInput)[];
    /** A map of role attributes for the team */
    roleAttributes?: RoleAttributeMap;
    /** A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above. */
    expand?: string;
  }) => Promise<Team>;

  /**
   * Perform a partial update to multiple teams. Updating teams uses the semantic patch format.  To make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).  ### Instructions  Semantic patch requests support the following `kind` instructions for updating teams.  <details> <summary>Click to expand instructions for <strong>updating teams</strong></summary>  #### addMembersToTeams  Add the members to teams.  ##### Parameters  - `memberIDs`: List of member IDs to add. - `teamKeys`: List of teams to update.  Here's an example:  ```json {   "instructions": [{     "kind": "addMembersToTeams",     "memberIDs": [       "1234a56b7c89d012345e678f"     ],     "teamKeys": [       "example-team-1",       "example-team-2"     ]   }] } ```  #### addAllMembersToTeams  Add all members to the team. Members that match any of the filters are **excluded** from the update.  ##### Parameters  - `teamKeys`: List of teams to update. - `filterLastSeen`: (Optional) A JSON object with one of the following formats:   - `{"never": true}` - Members that have never been active, such as those who have not accepted their invitation to LaunchDarkly, or have not logged in after being provisioned via SCIM.   - `{"noData": true}` - Members that have not been active since LaunchDarkly began recording last seen timestamps.   - `{"before": 1608672063611}` - Members that have not been active since the provided value, which should be a timestamp in Unix epoch milliseconds. - `filterQuery`: (Optional) A string that matches against the members' emails and names. It is not case sensitive. - `filterRoles`: (Optional) A `|` separated list of roles and custom roles. For the purposes of this filtering, `Owner` counts as `Admin`. - `filterTeamKey`: (Optional) A string that matches against the key of the team the members belong to. It is not case sensitive. - `ignoredMemberIDs`: (Optional) A list of member IDs.  Here's an example:  ```json {   "instructions": [{     "kind": "addAllMembersToTeams",     "teamKeys": [       "example-team-1",       "example-team-2"     ],     "filterLastSeen": { "never": true }   }] } ```  </details> 
   */
  patchTeams: (input: {
    /** Optional comment describing the update */
    comment?: string;
    /** The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require additional parameters as part of this object. */
    instructions: Instructions;
  }) => Promise<BulkEditTeamsRep>;

  /**
   * Fetch a team by key.  ### Expanding the teams response LaunchDarkly supports several fields for expanding the "Get team" response. By default, these fields are **not** included in the response.  To expand the response, append the `expand` query parameter and add a comma-separated list with any of the following fields:  * `members` includes the total count of members that belong to the team. * `roles` includes a paginated list of the custom roles that you have assigned to the team. * `roleAttributes` includes a list of the role attributes that you have assigned to the team. * `projects` includes a paginated list of the projects that the team has any write access to. * `maintainers` includes a paginated list of the maintainers that you have assigned to the team.  For example, `expand=members,roles` includes the `members` and `roles` fields in the response. 
   */
  getTeam: (input: {
    /** The team key. */
    teamKey: string;
    /** A comma-separated list of properties that can reveal additional information in the response. */
    expand?: string;
  }) => Promise<Team>;

  /**
   * Perform a partial update to a team. Updating a team uses the semantic patch format.  To make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).  ### Instructions  Semantic patch requests support the following `kind` instructions for updating teams. Several of the instructions require one or more member IDs as parameters. The member ID is returned as part of the [List account members](https://launchdarkly.com/docs/api/account-members/get-members) response. It is the `_id` field of each element in the `items` array.   <details> <summary>Click to expand instructions for <strong>updating teams</strong></summary>  #### addCustomRoles  Adds custom roles to the team. Team members will have these custom roles granted to them.  ##### Parameters  - `values`: List of custom role keys.  Here's an example:  ```json {   "instructions": [{     "kind": "addCustomRoles",     "values": [ "example-custom-role" ]   }] } ```  #### addMembers  Adds members to the team.  ##### Parameters  - `values`: List of member IDs to add.  Here's an example:  ```json {   "instructions": [{     "kind": "addMembers",     "values": [ "1234a56b7c89d012345e678f", "507f1f77bcf86cd799439011" ]   }] } ```  #### addPermissionGrants  Adds permission grants to members for the team. For example, a permission grant could allow a member to act as a team maintainer. A permission grant may have either an `actionSet` or a list of `actions` but not both at the same time. The members do not have to be team members to have a permission grant for the team.  ##### Parameters  - `actionSet`: Name of the action set. - `actions`: List of actions. - `memberIDs`: List of member IDs.  Here's an example:  ```json {   "instructions": [{     "kind": "addPermissionGrants",     "actions": [ "updateTeamName", "updateTeamDescription" ],     "memberIDs": [ "1234a56b7c89d012345e678f", "507f1f77bcf86cd799439011" ]   }] } ```  #### addRoleAttribute  Adds a role attribute to a team. Team members will have these role attribute values scoped for all custom roles granted to them.  ##### Parameters  - `key`: The role attribute key to add. - `values`: List of role attribute values for that key.  Here's an example:  ```json {   "instructions": [     {       "kind": "addRoleAttribute",       "key": "testAttribute",       "values": ["someNewValue", "someOtherNewValue"]     }   ] } ```  #### removeCustomRoles  Removes custom roles from the team. The app will no longer grant these custom roles to the team members.  ##### Parameters  - `values`: List of custom role keys.  Here's an example:  ```json {   "instructions": [{     "kind": "removeCustomRoles",     "values": [ "example-custom-role" ]   }] } ```  #### removeMembers  Removes members from the team.  ##### Parameters  - `values`: List of member IDs to remove.  Here's an example:  ```json {   "instructions": [{     "kind": "removeMembers",     "values": [ "1234a56b7c89d012345e678f", "507f1f77bcf86cd799439011" ]   }] } ```  #### removePermissionGrants  Removes permission grants from members for the team. A permission grant may have either an `actionSet` or a list of `actions` but not both at the same time. The `actionSet` and `actions` must match an existing permission grant.  ##### Parameters  - `actionSet`: Name of the action set. - `actions`: List of actions. - `memberIDs`: List of member IDs.  Here's an example:  ```json {   "instructions": [{     "kind": "removePermissionGrants",     "actions": [ "updateTeamName", "updateTeamDescription" ],     "memberIDs": [ "1234a56b7c89d012345e678f", "507f1f77bcf86cd799439011" ]   }] } ```  #### removeRoleAttribute  Removes a role attribute from the team.  ##### Parameters  - `key`: The role attribute key to remove.  Here's an example: ```json {   "instructions": [     {       "kind": "removeRoleAttribute",       "key": "testAttribute"     }   ] } ```  #### replaceMembers  Replaces the existing members of the team with the new members.  ##### Parameters  - `values`: List of member IDs of the new members.  Here's an example:  ```json {   "instructions": [{     "kind": "replaceMembers",     "values": [ "1234a56b7c89d012345e678f", "507f1f77bcf86cd799439011" ]   }] } ```  #### replaceRoleAttributes  Replaces the existing role attributes for the team with new role attributes.  ##### Parameters  - `value`: A map of role attribute keys to lists of role attribute values  Here's an example:  ```json {   "instructions": [{     "kind": "replaceRoleAttributes",     "value": {       "testAttribute": [ "someNewValue", "someOtherNewValue" ],       "projectRoleAttribute": [ "project1", "project2"]     }   }] } ```  #### updateDescription  Updates the description of the team.  ##### Parameters  - `value`: The new description.  Here's an example:  ```json {   "instructions": [{     "kind": "updateDescription",     "value": "Updated team description"   }] } ```  #### updateName  Updates the name of the team.  ##### Parameters  - `value`: The new name.  Here's an example:  ```json {   "instructions": [{     "kind": "updateName",     "value": "Updated team name"   }] } ```  #### updateRoleAttribute  Updates a role attribute on the team. Any existing values for the given key will be replaced with the new values. Team members will have these role attribute values scoped for all custom roles granted to them.  ##### Parameters  - `key`: The role attribute key to update. - `values`: List of role attribute values for that key.  Here's an example: ```json {   "instructions": [     {       "kind": "updateRoleAttribute",       "key": "testAttribute",       "values": ["someNewValue", "someOtherNewValue"]     }   ] } ```  </details>  ### Expanding the teams response LaunchDarkly supports four fields for expanding the "Update team" response. By default, these fields are **not** included in the response.  To expand the response, append the `expand` query parameter and add a comma-separated list with any of the following fields:  * `members` includes the total count of members that belong to the team. * `roles` includes a paginated list of the custom roles that you have assigned to the team. * `projects` includes a paginated list of the projects that the team has any write access to. * `maintainers` includes a paginated list of the maintainers that you have assigned to the team.  For example, `expand=members,roles` includes the `members` and `roles` fields in the response. 
   */
  patchTeam: (input: {
    /** Optional comment describing the update */
    comment?: string;
    /** The instructions to perform when updating. This should be an array with objects that look like <code>{"kind": "update_action"}</code>. Some instructions also require additional parameters as part of this object. */
    instructions: Instructions;
    /** The team key */
    teamKey: string;
    /** A comma-separated list of properties that can reveal additional information in the response. Supported fields are explained above. */
    expand?: string;
  }) => Promise<Team>;

  /**
   * Delete a team by key. To learn more, read [Deleting teams](https://launchdarkly.com/docs/home/account/delete-teams).
   */
  deleteTeam: (input: {
    /** The team key */
    teamKey: string;
  }) => Promise<undefined>;

  /**
   * Fetch the maintainers that have been assigned to the team. To learn more, read [Managing team maintainers](https://launchdarkly.com/docs/home/account/team-maintainers).
   */
  getTeamMaintainers: (input: {
    /** The team key */
    teamKey: string;
    /** The number of maintainers to return in the response. Defaults to 20. */
    limit?: number;
    /** Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
  }) => Promise<TeamMaintainers>;

  /**
   * Add multiple members to an existing team by uploading a CSV file of member email addresses. Your CSV file must include email addresses in the first column. You can include data in additional columns, but LaunchDarkly ignores all data outside the first column. Headers are optional. To learn more, read [Manage team members](https://launchdarkly.com/docs/home/account/manage-teams#manage-team-members).  **Members are only added on a `201` response.** A `207` indicates the CSV file contains a combination of valid and invalid entries. A `207` results in no members being added to the team.  On a `207` response, if an entry contains bad input, the `message` field contains the row number as well as the reason for the error. The `message` field is omitted if the entry is valid.  Example `207` response: ```json {   "items": [     {       "status": "success",       "value": "new-team-member@acme.com"     },     {       "message": "Line 2: empty row",       "status": "error",       "value": ""     },     {       "message": "Line 3: email already exists in the specified team",       "status": "error",       "value": "existing-team-member@acme.com"     },     {       "message": "Line 4: invalid email formatting",       "status": "error",       "value": "invalid email format"     }   ] } ```  Message | Resolution --- | --- Empty row | This line is blank. Add an email address and try again. Duplicate entry | This email address appears in the file twice. Remove the email from the file and try again. Email already exists in the specified team | This member is already on your team. Remove the email from the file and try again. Invalid formatting | This email address is not formatted correctly. Fix the formatting and try again. Email does not belong to a LaunchDarkly member | The email address doesn't belong to a LaunchDarkly account member. Invite them to LaunchDarkly, then re-add them to the team.  On a `400` response, the `message` field may contain errors specific to this endpoint.  Example `400` response: ```json {   "code": "invalid_request",   "message": "Unable to process file" } ```  Message | Resolution --- | --- Unable to process file | LaunchDarkly could not process the file for an unspecified reason. Review your file for errors and try again. File exceeds 25mb | Break up your file into multiple files of less than 25mbs each. All emails have invalid formatting | None of the email addresses in the file are in the correct format. Fix the formatting and try again. All emails belong to existing team members | All listed members are already on this team. Populate the file with member emails that do not belong to the team and try again. File is empty | The CSV file does not contain any email addresses. Populate the file and try again. No emails belong to members of your LaunchDarkly organization | None of the email addresses belong to members of your LaunchDarkly account. Invite these members to LaunchDarkly, then re-add them to the team. 
   */
  postTeamMembers: (input: {
    /** CSV file containing email addresses */
    file?: string;
    /** The team key */
    teamKey: string;
  }) => Promise<TeamImportsRep>;

  /**
   * Fetch the custom roles that have been assigned to the team. To learn more, read [Managing team permissions](https://launchdarkly.com/docs/home/account/team-permissions).
   */
  getTeamRoles: (input: {
    /** The team key */
    teamKey: string;
    /** The number of roles to return in the response. Defaults to 20. */
    limit?: number;
    /** Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
  }) => Promise<TeamCustomRoles>;

  /**
   * Get workflow templates belonging to an account, or can optionally return templates_endpoints.workflowTemplateSummariesListingOutputRep when summary query param is true
   */
  getWorkflowTemplates: (input: {
    /** Whether the entire template object or just a summary should be returned */
    summary?: boolean;
    /** The substring in either the name or description of a template */
    search?: string;
  }) => Promise<WorkflowTemplatesListingOutputRep>;

  /**
   * > ### Workflows are in maintenance mode > > The workflows feature is in maintenance mode, and is planned for future deprecation at a date not yet specified. We will work with existing customers using workflows to migrate to a replacement solution when deprecation occurs.  Create a template for a feature flag workflow. 
   */
  createWorkflowTemplate: (input: {
    key: string;
    name?: string;
    description?: string;
    workflowId?: FeatureWorkflowId;
    stages?: (StageInput)[];
    projectKey?: string;
    environmentKey?: string;
    flagKey?: string;
  }) => Promise<WorkflowTemplateOutput>;

  /**
   * Delete a workflow template
   */
  deleteWorkflowTemplate: (input: {
    /** The template key */
    templateKey: string;
  }) => Promise<undefined>;

  /**
   * Fetch a list of all access tokens.
   */
  getTokens: (input: {
    /** If set to true, and the authentication access token has the 'Admin' role, personal access tokens for all members will be retrieved. */
    showAll?: boolean;
    /** The number of access tokens to return in the response. Defaults to 25. */
    limit?: number;
    /** Where to start in the list. This is for use with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
  }) => Promise<Tokens>;

  /**
   * Create a new access token.
   */
  postToken: (input: {
    /** A human-friendly name for the access token */
    name?: string;
    /** A description for the access token */
    description?: string;
    /** Base role for the token */
    role?: "reader" | "writer" | "admin";
    /** A list of custom role IDs to use as access limits for the access token */
    customRoleIds?: (string)[];
    /** A JSON array of statements represented as JSON objects with three attributes: effect, resources, actions. May be used in place of a role. */
    inlineRole?: (StatementPost)[];
    /** Whether the token is a service token */
    serviceToken?: boolean;
    /** The default API version for this token */
    defaultApiVersion?: number;
  }) => Promise<Token>;

  /**
   * Get a single access token by ID.
   */
  getToken: (input: {
    /** The ID of the access token */
    id: string;
  }) => Promise<Token>;

  /**
   * Update an access token's settings. Updating an access token uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).
   */
  patchToken: (input: {
    body: JsonPatch;
    /** The ID of the access token to update */
    id: string;
  }) => Promise<Token>;

  /**
   * Delete an access token by ID.
   */
  deleteToken: (input: {
    /** The ID of the access token to update */
    id: string;
  }) => Promise<undefined>;

  /**
   * Reset an access token's secret key with an optional expiry time for the old key.
   */
  resetToken: (input: {
    /** The ID of the access token to update */
    id: string;
    /** An expiration time for the old token key, expressed as a Unix epoch time in milliseconds. By default, the token will expire immediately. */
    expiry?: number;
  }) => Promise<Token>;

  /**
   * Get a time series array showing the number of AI runs recorded for your account. The supported granularity varies by aggregation type. The maximum time range is 365 days.
   */
  getAiRunsUsage: (input: {
    /** The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month. */
    from?: string;
    /** The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time. */
    to?: string;
    /** A project key to filter results by. Can be specified multiple times, one query parameter per project key. */
    projectKey?: string;
    /** An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key. */
    environmentKey?: string;
    /** An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name. */
    sdkName?: string;
    /** An SDK version to filter results by. Can be specified multiple times, one query parameter per SDK version. */
    sdkVersion?: string;
    /** An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type. */
    sdkType?: string;
    /** If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkVersion`, `sdkType`. */
    groupBy?: string;
    /** Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`. */
    aggregationType?: string;
    /** Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`. */
    granularity?: string;
  }) => Promise<SeriesListRep>;

  /**
   * Get a detailed time series of the number of context key usages observed by LaunchDarkly in your account, including non-primary context kinds. Use this for breakdowns that go beyond the primary-only aggregation of MAU endpoints. The counts reflect data reported by client-side SDKs.<br/><br/>The supported granularity varies by aggregation type. The maximum time range is 365 days.
   */
  getContextsClientsideUsage: (input: {
    /** The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month. */
    from?: string;
    /** The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time. */
    to?: string;
    /** A project key to filter results by. Can be specified multiple times, one query parameter per project key. */
    projectKey?: string;
    /** An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key. */
    environmentKey?: string;
    /** A context kind to filter results by. Can be specified multiple times, one query parameter per context kind. */
    contextKind?: string;
    /** An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name. */
    sdkName?: string;
    /** An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`. */
    anonymous?: string;
    /** If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`. */
    groupBy?: string;
    /** Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`. */
    aggregationType?: string;
    /** Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only. */
    granularity?: string;
  }) => Promise<SeriesListRep>;

  /**
   * Get a time series of the number of context key usages observed by LaunchDarkly in your account, for the primary context kind only. The counts reflect data reported from client-side SDKs.<br/><br/>For past months, the primary context kind is fixed and reflects the last known primary kind for that month. For the current month, it may vary as new primary context kinds are observed.<br/><br/>The supported granularity varies by aggregation type. The maximum time range is 365 days.
   */
  getMauClientsideUsage: (input: {
    /** The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month. */
    from?: string;
    /** The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time. */
    to?: string;
    /** A project key to filter results by. Can be specified multiple times, one query parameter per project key. */
    projectKey?: string;
    /** An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key. */
    environmentKey?: string;
    /** An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name. */
    sdkName?: string;
    /** An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`. */
    anonymous?: string;
    /** If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`. */
    groupBy?: string;
    /** Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`. */
    aggregationType?: string;
    /** Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only. */
    granularity?: string;
  }) => Promise<SeriesListRep>;

  /**
   * Get a time series array showing the number of data export events from your account. The supported granularity varies by aggregation type. The maximum time range is 365 days.
   */
  getDataExportEventsUsage: (input: {
    /** The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month. */
    from?: string;
    /** The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time. */
    to?: string;
    /** A project key to filter results by. Can be specified multiple times, one query parameter per project key. */
    projectKey?: string;
    /** An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key. */
    environmentKey?: string;
    /** An event kind to filter results by. Can be specified multiple times, one query parameter per event kind. */
    eventKind?: string;
    /** If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `environmentId`, `eventKind`. */
    groupBy?: string;
    /** Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`. */
    aggregationType?: string;
    /** Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`. */
    granularity?: string;
  }) => Promise<SeriesListRep>;

  /**
   * Get time-series arrays of the number of times a flag is evaluated, broken down by the variation that resulted from that evaluation. The granularity of the data depends on the age of the data requested. If the requested range is within the past two hours, minutely data is returned. If it is within the last two days, hourly data is returned. Otherwise, daily data is returned.
   */
  getEvaluationsUsage: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The feature flag key */
    featureFlagKey: string;
    /** The series of data returned starts from this timestamp. Defaults to 30 days ago. */
    from?: string;
    /** The series of data returned ends at this timestamp. Defaults to the current time. */
    to?: string;
    /** The timezone to use for breaks between days when returning daily data. */
    tz?: string;
  }) => Promise<SeriesListRep>;

  /**
   * Get time-series arrays of the number of times a flag is evaluated, broken down by the variation that resulted from that evaluation. The granularity of the data depends on the age of the data requested. If the requested range is within the past two hours, minutely data is returned. If it is within the last two days, hourly data is returned. Otherwise, daily data is returned.
   */
  getEventsUsage: (input: {
    /** The type of event to retrieve. Must be either `received` or `published`. */
    type: string;
    /** The series of data returned starts from this timestamp. Defaults to 24 hours ago. */
    from?: string;
    /** The series of data returned ends at this timestamp. Defaults to the current time. */
    to?: string;
  }) => Promise<SeriesListRep>;

  /**
   * Get a time series array showing the number of experimentation events from your account. The supported granularity varies by aggregation type. The maximum time range is 365 days.
   */
  getExperimentationEventsUsage: (input: {
    /** The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month. */
    from?: string;
    /** The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time. */
    to?: string;
    /** A project key to filter results by. Can be specified multiple times, one query parameter per project key. */
    projectKey?: string;
    /** An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key. */
    environmentKey?: string;
    /** An event key to filter results by. Can be specified multiple times, one query parameter per event key. */
    eventKey?: string;
    /** An event kind to filter results by. Can be specified multiple times, one query parameter per event kind. */
    eventKind?: string;
    /** If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `environmentId`, `eventKey`, `eventKind`. */
    groupBy?: string;
    /** Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`. */
    aggregationType?: string;
    /** Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`. */
    granularity?: string;
  }) => Promise<SeriesListRep>;

  /**
   * Get a time series array showing the number of experimentation keys from your account. The supported granularity varies by aggregation type. The maximum time range is 365 days.
   */
  getExperimentationKeysUsage: (input: {
    /** The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month. */
    from?: string;
    /** The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time. */
    to?: string;
    /** A project key to filter results by. Can be specified multiple times, one query parameter per project key. */
    projectKey?: string;
    /** An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key. */
    environmentKey?: string;
    /** An experiment ID to filter results by. Can be specified multiple times, one query parameter per experiment ID. */
    experimentId?: string;
    /** If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `experimentId`. */
    groupBy?: string;
    /** Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`. */
    aggregationType?: string;
    /** Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`. */
    granularity?: string;
  }) => Promise<SeriesListRep>;

  /**
   * Get a time-series array of the number of monthly active users (MAU) seen by LaunchDarkly from your account. The granularity is always daily.<br/><br/>Endpoints for retrieving monthly active users (MAU) do not return information about active context instances. After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should not rely on this endpoint. To learn more, read [Account usage metrics](https://launchdarkly.com/docs/home/account/metrics).
   */
  getMauUsage: (input: {
    /** The series of data returned starts from this timestamp. Defaults to 30 days ago. */
    from?: string;
    /** The series of data returned ends at this timestamp. Defaults to the current time. */
    to?: string;
    /** A project key to filter results to. Can be specified multiple times, one query parameter per project key, to view data for multiple projects. */
    project?: string;
    /** An environment key to filter results to. When using this parameter, exactly one project key must also be set. Can be specified multiple times as separate query parameters to view data for multiple environments within a single project. */
    environment?: string;
    /** An SDK type to filter results to. Can be specified multiple times, one query parameter per SDK type. Valid values: client, server */
    sdktype?: string;
    /** An SDK name to filter results to. Can be specified multiple times, one query parameter per SDK. */
    sdk?: string;
    /** If specified, filters results to either anonymous or nonanonymous users. */
    anonymous?: string;
    /** If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions (for example, to group by both project and SDK). Valid values: project, environment, sdktype, sdk, anonymous, contextKind, sdkAppId */
    groupby?: string;
    /** If specified, queries for rolling 30-day, month-to-date, or daily incremental counts. Default is rolling 30-day. Valid values: rolling_30d, month_to_date, daily_incremental */
    aggregationType?: string;
    /** Filters results to the specified context kinds. Can be specified multiple times, one query parameter per context kind. If not set, queries for the user context kind. */
    contextKind?: string;
  }) => Promise<SeriesListRep>;

  /**
   * Get time-series arrays of the number of monthly active users (MAU) seen by LaunchDarkly from your account, broken down by the category of users. The category is either `browser`, `mobile`, or `backend`.<br/><br/>Endpoints for retrieving monthly active users (MAU) do not return information about active context instances. After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should not rely on this endpoint. To learn more, read [Account usage metrics](https://launchdarkly.com/docs/home/account/metrics).
   */
  getMauUsageByCategory: (input: {
    /** The series of data returned starts from this timestamp. Defaults to 30 days ago. */
    from?: string;
    /** The series of data returned ends at this timestamp. Defaults to the current time. */
    to?: string;
  }) => Promise<SeriesListRep>;

  /**
   * Get a list of SDKs. These are all of the SDKs that have connected to LaunchDarkly by monthly active users (MAU) in the requested time period.<br/><br/>Endpoints for retrieving monthly active users (MAU) do not return information about active context instances. After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should not rely on this endpoint. To learn more, read [Account usage metrics](https://launchdarkly.com/docs/home/account/metrics).
   */
  getMauSdksByType: (input: {
    /** The data returned starts from this timestamp. Defaults to seven days ago. The timestamp is in Unix milliseconds, for example, 1656694800000. */
    from?: string;
    /** The data returned ends at this timestamp. Defaults to the current time. The timestamp is in Unix milliseconds, for example, 1657904400000. */
    to?: string;
    /** The type of SDK with monthly active users (MAU) to list. Must be either `client` or `server`. */
    sdktype?: string;
  }) => Promise<SdkListRep>;

  /**
   * Get time-series arrays of the number of observability errors. Supports `daily` and `monthly` granularity.
   */
  getObservabilityErrorsUsage: (input: {
    /** The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month. */
    from?: string;
    /** The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time. */
    to?: string;
    /** A project key to filter results by. Can be specified multiple times, one query parameter per project key. */
    projectKey?: string;
    /** Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only. */
    granularity?: string;
    /** Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`. */
    aggregationType?: string;
  }) => Promise<SeriesListRep>;

  /**
   * Get time-series arrays of the number of observability logs. Supports `daily` and `monthly` granularity.
   */
  getObservabilityLogsUsage: (input: {
    /** The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month. */
    from?: string;
    /** The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time. */
    to?: string;
    /** A project key to filter results by. Can be specified multiple times, one query parameter per project key. */
    projectKey?: string;
    /** Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only. */
    granularity?: string;
    /** Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`. */
    aggregationType?: string;
  }) => Promise<SeriesListRep>;

  /**
   * Get time-series arrays of the number of observability metrics. Supports `hourly`, `daily`, and `monthly` granularity.
   */
  getObservabilityMetricsUsage: (input: {
    /** The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month. */
    from?: string;
    /** The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time. */
    to?: string;
    /** A project key to filter results by. Can be specified multiple times, one query parameter per project key. */
    projectKey?: string;
    /** Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `hourly`, `daily`, and `monthly`; **average** supports `hourly`, `daily`, and `monthly`. */
    granularity?: string;
    /** Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `average`. */
    aggregationType?: string;
  }) => Promise<SeriesListRep>;

  /**
   * Get time-series arrays of the number of observability sessions. Supports `daily` and `monthly` granularity.
   */
  getObservabilitySessionsUsage: (input: {
    /** The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month. */
    from?: string;
    /** The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time. */
    to?: string;
    /** A project key to filter results by. Can be specified multiple times, one query parameter per project key. */
    projectKey?: string;
    /** Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only. */
    granularity?: string;
    /** Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`. */
    aggregationType?: string;
  }) => Promise<SeriesListRep>;

  /**
   * Get time-series arrays of the number of observability traces. Supports `daily` and `monthly` granularity.
   */
  getObservabilityTracesUsage: (input: {
    /** The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month. */
    from?: string;
    /** The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time. */
    to?: string;
    /** A project key to filter results by. Can be specified multiple times, one query parameter per project key. */
    projectKey?: string;
    /** Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only. */
    granularity?: string;
    /** Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`. */
    aggregationType?: string;
  }) => Promise<SeriesListRep>;

  /**
   * Get detailed SDK version usage data for all versions observed in the last 24 hours in your account. Unlike the `/details` endpoint which returns only the max version per SDK, this endpoint returns all SDK versions for the specified filters. This data is refreshed hourly.<br/><br/>All query parameters are optional, allowing you to filter results as broadly or narrowly as needed.
   */
  getSdkAllVersions: (input: {
    /** Filter to a specific environment ID. */
    environmentId?: string;
    /** Filter to a specific project ID. */
    projectId?: string;
    /** Filter to a specific SDK name. */
    sdkName?: string;
    /** Filter to a specific SDK type (for example, 'server', 'browser', 'mobile'). */
    sdkType?: string;
    /** Filter to a specific SDK application ID. */
    sdkAppId?: string;
    /** Filter to a specific connection type (for example, 'direct', 'proxy'). */
    connectionType?: string;
  }) => Promise<(SdkVersionDetailsRep)[]>;

  /**
   * Get detailed SDK version usage data for your account, including version information, EOL status, and relay proxy metadata. Refreshed hourly, returns the max version for each SDK observed in the last 24 hours, including those without EOL metadata available.<br/><br/>This endpoint provides comprehensive information about SDK versions in use across your projects and environments.
   */
  getSdkVersionsDetails: () => Promise<(SdkVersionDetailsRep)[]>;

  /**
   * Get a detailed time series of the number of context key usages observed by LaunchDarkly in your account, including non-primary context kinds. Use this for breakdowns that go beyond the primary-only aggregation of MAU endpoints. The counts reflect data reported by server-side SDKs.<br/><br/>The supported granularity varies by aggregation type. The maximum time range is 365 days.
   */
  getContextsServersideUsage: (input: {
    /** The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month. */
    from?: string;
    /** The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time. */
    to?: string;
    /** A project key to filter results by. Can be specified multiple times, one query parameter per project key. */
    projectKey?: string;
    /** An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key. */
    environmentKey?: string;
    /** A context kind to filter results by. Can be specified multiple times, one query parameter per context kind. */
    contextKind?: string;
    /** An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name. */
    sdkName?: string;
    /** An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`. */
    anonymous?: string;
    /** If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkAppId`, `anonymousV2`. */
    groupBy?: string;
    /** Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`. */
    aggregationType?: string;
    /** Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only. */
    granularity?: string;
  }) => Promise<SeriesListRep>;

  /**
   * Get a time series array showing the number of service connection minutes from your account. The supported granularity varies by aggregation type. The maximum time range is 365 days.
   */
  getServiceConnectionsUsage: (input: {
    /** The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month. */
    from?: string;
    /** The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time. */
    to?: string;
    /** A project key to filter results by. Can be specified multiple times, one query parameter per project key. */
    projectKey?: string;
    /** An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key. */
    environmentKey?: string;
    /** A connection type to filter results by. Can be specified multiple times, one query parameter per connection type. */
    connectionType?: string;
    /** A relay version to filter results by. Can be specified multiple times, one query parameter per relay version. */
    relayVersion?: string;
    /** An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name. */
    sdkName?: string;
    /** An SDK version to filter results by. Can be specified multiple times, one query parameter per SDK version. */
    sdkVersion?: string;
    /** An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type. */
    sdkType?: string;
    /** An SDK app ID to filter results by. Can be specified multiple times, one query parameter per SDK app ID. */
    sdkAppId?: string;
    /** If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `connectionType`, `relayVersion`, `sdkName`, `sdkVersion`, `sdkType`, `sdkAppId`. */
    groupBy?: string;
    /** Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`. */
    aggregationType?: string;
    /** Specifies the data granularity. Defaults to `daily`. `monthly` granularity is only supported with the **month_to_date** aggregation type.<br/>Valid values: `daily`, `hourly`, `monthly`. */
    granularity?: string;
  }) => Promise<SeriesListRepFloat>;

  /**
   * Get a time-series array of the number of streaming connections to LaunchDarkly in each time period. The granularity of the data depends on the age of the data requested. If the requested range is within the past two hours, minutely data is returned. If it is within the last two days, hourly data is returned. Otherwise, daily data is returned.
   */
  getStreamUsage: (input: {
    /** The source of streaming connections to describe. Must be either `client` or `server`. */
    source: string;
    /** The series of data returned starts from this timestamp. Defaults to 30 days ago. */
    from?: string;
    /** The series of data returned ends at this timestamp. Defaults to the current time. */
    to?: string;
    /** The timezone to use for breaks between days when returning daily data. */
    tz?: string;
  }) => Promise<SeriesListRep>;

  /**
   * Get multiple series of the number of streaming connections to LaunchDarkly in each time period, separated by SDK type and version. Information about each series is in the metadata array. The granularity of the data depends on the age of the data requested. If the requested range is within the past 2 hours, minutely data is returned. If it is within the last two days, hourly data is returned. Otherwise, daily data is returned.
   */
  getStreamUsageBySdkVersion: (input: {
    /** The source of streaming connections to describe. Must be either `client` or `server`. */
    source: string;
    /** The series of data returned starts from this timestamp. Defaults to 24 hours ago. */
    from?: string;
    /** The series of data returned ends at this timestamp. Defaults to the current time. */
    to?: string;
    /** The timezone to use for breaks between days when returning daily data. */
    tz?: string;
    /** If included, this filters the returned series to only those that match this SDK name. */
    sdk?: string;
    /** If included, this filters the returned series to only those that match this SDK version. */
    version?: string;
  }) => Promise<SeriesListRep>;

  /**
   * Get a list of SDK version objects, which contain an SDK name and version. These are all of the SDKs that have connected to LaunchDarkly from your account in the past 60 days.
   */
  getStreamUsageSdkversion: (input: {
    /** The source of streaming connections to describe. Must be either `client` or `server`. */
    source: string;
  }) => Promise<SdkVersionListRep>;

  /**
   * Get a detailed time series of the number of context key usages observed by LaunchDarkly in your account, including non-primary context kinds. Use this for breakdowns that go beyond the primary-only aggregation of MAU endpoints.<br/><br/>The supported granularity varies by aggregation type. The maximum time range is 365 days.
   */
  getContextsTotalUsage: (input: {
    /** The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month. */
    from?: string;
    /** The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time. */
    to?: string;
    /** A project key to filter results by. Can be specified multiple times, one query parameter per project key. */
    projectKey?: string;
    /** An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key. */
    environmentKey?: string;
    /** A context kind to filter results by. Can be specified multiple times, one query parameter per context kind. */
    contextKind?: string;
    /** An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name. */
    sdkName?: string;
    /** An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type. */
    sdkType?: string;
    /** An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`. */
    anonymous?: string;
    /** If specified, returns data for each distinct value of the given field. `contextKind` is always included as a grouping dimension. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkType`, `sdkAppId`, `anonymousV2`. */
    groupBy?: string;
    /** Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`. */
    aggregationType?: string;
    /** Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only. */
    granularity?: string;
  }) => Promise<SeriesListRep>;

  /**
   * Get a time series of the number of context key usages observed by LaunchDarkly in your account, for the primary context kind only.<br/><br/>For past months, this reflects the context kind that was most recently marked as primary for that month. For the current month, the context kind may vary as new primary kinds are observed.<br/><br/>The supported granularity varies by aggregation type. The maximum time range is 365 days.
   */
  getMauTotalUsage: (input: {
    /** The series of data returned starts from this timestamp (Unix milliseconds). Defaults to the beginning of the current month. */
    from?: string;
    /** The series of data returned ends at this timestamp (Unix milliseconds). Defaults to the current time. */
    to?: string;
    /** A project key to filter results by. Can be specified multiple times, one query parameter per project key. */
    projectKey?: string;
    /** An environment key to filter results by. If specified, exactly one `projectKey` must be provided. Can be specified multiple times, one query parameter per environment key. */
    environmentKey?: string;
    /** An SDK name to filter results by. Can be specified multiple times, one query parameter per SDK name. */
    sdkName?: string;
    /** An SDK type to filter results by. Can be specified multiple times, one query parameter per SDK type. */
    sdkType?: string;
    /** An anonymous value to filter results by. Can be specified multiple times, one query parameter per anonymous value.<br/>Valid values: `true`, `false`. */
    anonymous?: string;
    /** If specified, returns data for each distinct value of the given field. Can be specified multiple times to group data by multiple dimensions, one query parameter per dimension.<br/>Valid values: `projectId`, `environmentId`, `sdkName`, `sdkType`, `sdkAppId`, `anonymousV2`. */
    groupBy?: string;
    /** Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`. */
    aggregationType?: string;
    /** Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only. */
    granularity?: string;
  }) => Promise<SeriesListRep>;

  /**
   * Get time-series arrays of the number of Vega AI usage. Supports `daily` and `monthly` granularity.
   */
  getVegaAiUsage: (input: {
    /** The series of data returned starts from this timestamp (Unix seconds). Defaults to the beginning of the current month. */
    from?: string;
    /** The series of data returned ends at this timestamp (Unix seconds). Defaults to the current time. */
    to?: string;
    /** A project key to filter results by. Can be specified multiple times, one query parameter per project key. */
    projectKey?: string;
    /** Specifies the data granularity. Defaults to `daily`. Valid values depend on `aggregationType`: **month_to_date** supports `daily` and `monthly`; **incremental** and **rolling_30d** support `daily` only. */
    granularity?: string;
    /** Specifies the aggregation method. Defaults to `month_to_date`.<br/>Valid values: `month_to_date`, `incremental`, `rolling_30d`. */
    aggregationType?: string;
  }) => Promise<SeriesListRep>;

  /**
   * > ### Use contexts instead > > After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should use [Get context attribute names ](https://launchdarkly.com/docs/api/contexts/get-context-attribute-names) instead of this endpoint.  Get all in-use user attributes in the specified environment. The set of in-use attributes typically consists of all attributes seen within the past 30 days. 
   */
  getUserAttributeNames: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
  }) => Promise<UserAttributeNamesRep>;

  /**
   * > ### Use contexts instead > > After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should use [Search for context instances](https://launchdarkly.com/docs/api/contexts/search-context-instances) instead of this endpoint.  Search users in LaunchDarkly based on their last active date, a user attribute filter set, or a search query.  An example user attribute filter set is `filter=firstName:Anna,activeTrial:false`. This matches users that have the user attribute `firstName` set to `Anna`, that also have the attribute `activeTrial` set to `false`.  To paginate through results, follow the `next` link in the `_links` object. To learn more, read [Representations](https://launchdarkly.com/docs/api#representations). 
   */
  getSearchUsers: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** Full-text search for users based on name, first name, last name, e-mail address, or key */
    q?: string;
    /** Specifies the maximum number of items in the collection to return (max: 50, default: 20) */
    limit?: number;
    /** Deprecated, use `searchAfter` instead. Specifies the first item to return in the collection. */
    offset?: number;
    /** A Unix epoch time in milliseconds specifying the maximum last time a user requested a feature flag from LaunchDarkly */
    after?: number;
    /** Specifies a field by which to sort. LaunchDarkly supports the `userKey` and `lastSeen` fields. Fields prefixed by a dash ( - ) sort in descending order. */
    sort?: string;
    /** Limits results to users with sort values after the value you specify. You can use this for pagination, but we recommend using the `next` link we provide instead. */
    searchAfter?: string;
    /** A comma-separated list of user attribute filters. Each filter is in the form of attributeKey:attributeValue */
    filter?: string;
  }) => Promise<Users>;

  /**
   * > ### Use contexts instead > > After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should use [Search for contexts](https://launchdarkly.com/docs/api/contexts/search-contexts) instead of this endpoint.  List all users in the environment. Includes the total count of users. This is useful for exporting all users in the system for further analysis.  Each page displays users up to a set `limit`. The default is 20. To page through, follow the `next` link in the `_links` object. To learn more, read [Representations](https://launchdarkly.com/docs/api#representations). 
   */
  getUsers: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The number of elements to return per page */
    limit?: number;
    /** Limits results to users with sort values after the value you specify. You can use this for pagination, but we recommend using the `next` link we provide instead. */
    searchAfter?: string;
  }) => Promise<UsersRep>;

  /**
   * > ### Use contexts instead > > After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should use [Get context instances](https://launchdarkly.com/docs/api/contexts/get-context-instances) instead of this endpoint.  Get a user by key. The `user` object contains all attributes sent in `variation` calls for that key. 
   */
  getUser: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The user key */
    userKey: string;
  }) => Promise<UserRecord>;

  /**
   * > ### Use contexts instead > > After you have upgraded your LaunchDarkly SDK to use contexts instead of users, you should use [Delete context instances](https://launchdarkly.com/docs/api/contexts/delete-context-instances) instead of this endpoint.  Delete a user by key. 
   */
  deleteUser: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The user key */
    userKey: string;
  }) => Promise<undefined>;

  /**
   * Get the current flag settings for a given user. <br /><br />The `_value` is the flag variation that the user receives. The `setting` indicates whether you've explicitly targeted a user to receive a particular variation. For example, if you have turned off a feature flag for a user, this setting will be `false`. The example response indicates that the user `Abbie_Braun` has the `sort.order` flag enabled and the `alternate.page` flag disabled, and that the user has not been explicitly targeted to receive a particular variation.
   */
  getUserFlagSettings: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The user key */
    userKey: string;
  }) => Promise<UserFlagSettings>;

  /**
   * Get a single flag setting for a user by flag key. <br /><br />The `_value` is the flag variation that the user receives. The `setting` indicates whether you've explicitly targeted a user to receive a particular variation. For example, if you have turned off a feature flag for a user, this setting will be `false`. The example response indicates that the user `Abbie_Braun` has the `sort.order` flag enabled.
   */
  getUserFlagSetting: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The user key */
    userKey: string;
    /** The feature flag key */
    featureFlagKey: string;
  }) => Promise<UserFlagSetting>;

  /**
   * Enable or disable a feature flag for a user based on their key.  Omitting the `setting` attribute from the request body, or including a `setting` of `null`, erases the current setting for a user.  If you previously patched the flag, and the patch included the user's data, LaunchDarkly continues to use that data. If LaunchDarkly has never encountered the user's key before, it calculates the flag values based on the user key alone. 
   */
  putFlagSetting: (input: {
    /** The variation value to set for the context. Must match the flag's variation type. */
    setting?: unknown;
    /** Optional comment describing the change */
    comment?: string;
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The user key */
    userKey: string;
    /** The feature flag key */
    featureFlagKey: string;
  }) => Promise<undefined>;

  /**
   * Get a list of flags for which the given user is scheduled for removal.
   */
  getExpiringFlagsForUser: (input: {
    /** The project key */
    projectKey: string;
    /** The user key */
    userKey: string;
    /** The environment key */
    environmentKey: string;
  }) => Promise<ExpiringUserTargetGetResponse>;

  /**
   * Schedule the specified user for removal from individual targeting on one or more flags. The user must already be individually targeted for each flag.  You can add, update, or remove a scheduled removal date. You can only schedule a user for removal on a single variation per flag.  Updating an expiring target uses the semantic patch format. To make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).  ### Instructions  Semantic patch requests support the following `kind` instructions for updating expiring user targets.  <details> <summary>Click to expand instructions for <strong>updating expiring user targets</strong></summary>  #### addExpireUserTargetDate  Adds a date and time that LaunchDarkly will remove the user from the flag's individual targeting.  ##### Parameters  * `flagKey`: The flag key * `variationId`: ID of a variation on the flag * `value`: The time, in Unix milliseconds, when LaunchDarkly should remove the user from individual targeting for this flag.  #### updateExpireUserTargetDate  Updates the date and time that LaunchDarkly will remove the user from the flag's individual targeting.  ##### Parameters  * `flagKey`: The flag key * `variationId`: ID of a variation on the flag * `value`: The time, in Unix milliseconds, when LaunchDarkly should remove the user from individual targeting for this flag. * `version`: The version of the expiring user target to update. If included, update will fail if version doesn't match current version of the expiring user target.  #### removeExpireUserTargetDate  Removes the scheduled removal of the user from the flag's individual targeting. The user will remain part of the flag's individual targeting until explicitly removed, or until another removal is scheduled.  ##### Parameters  * `flagKey`: The flag key * `variationId`: ID of a variation on the flag  </details> 
   */
  patchExpiringFlagsForUser: (input: {
    /** Optional comment describing the change */
    comment?: string;
    /** The instructions to perform when updating */
    instructions: (InstructionUserRequest)[];
    /** The project key */
    projectKey: string;
    /** The user key */
    userKey: string;
    /** The environment key */
    environmentKey: string;
  }) => Promise<ExpiringUserTargetPatchResponse>;

  /**
   * Get the latest API version, the list of valid API versions in ascending order, and the version being used for this request. These are all in the external, date-based format.
   */
  getVersions: () => Promise<VersionsRep>;

  /**
   * Fetch a list of all webhooks.
   */
  getAllWebhooks: () => Promise<Webhooks>;

  /**
   * Create a new webhook.
   */
  postWebhook: (input: {
    /** A human-readable name for your webhook */
    name?: string;
    /** The URL of the remote webhook */
    url: string;
    /** If sign is true, and the secret attribute is omitted, LaunchDarkly automatically generates a secret for you. */
    secret?: string;
    /** Represents a Custom role policy, defining a resource kinds filter the webhook should respond to. */
    statements?: StatementPostList;
    /** If sign is false, the webhook does not include a signature header, and the secret can be omitted. */
    sign: boolean;
    /** Whether or not this webhook is enabled. */
    on: boolean;
    /** List of tags for this webhook */
    tags?: (string)[];
  }) => Promise<Webhook>;

  /**
   * Get a single webhook by ID.
   */
  getWebhook: (input: {
    /** The ID of the webhook */
    id: string;
  }) => Promise<Webhook>;

  /**
   * Update a webhook's settings. Updating webhook settings uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).
   */
  patchWebhook: (input: {
    body: JsonPatch;
    /** The ID of the webhook to update */
    id: string;
  }) => Promise<Webhook>;

  /**
   * Delete a webhook by ID.
   */
  deleteWebhook: (input: {
    /** The ID of the webhook to delete */
    id: string;
  }) => Promise<undefined>;

  /**
   * Get a list of tags.
   */
  getTags: (input: {
    /** Fetch tags associated with the specified resource type. Options are `flag`, `project`, `environment`, `segment`, `metric`, `metric-data-source`, `aiconfig`, and `view`. Returns all types by default. */
    kind?: (string)[];
    /** Return tags with the specified prefix */
    pre?: string;
    /** Whether or not to return archived flags */
    archived?: boolean;
    /** The number of tags to return. Maximum is 1000. */
    limit?: number;
    /** The index of the first tag to return. Default is 0. */
    offset?: number;
    /** The time to retrieve tags as of. Default is the current time. */
    asOf?: string;
  }) => Promise<TagsCollection>;

  /**
   * Retrieves a specific AI Config's targeting by its key
   */
  getAiConfigTargeting: (input: {
    projectKey: string;
    configKey: string;
  }) => Promise<AiConfigTargeting>;

  /**
   * Perform a partial update to an AI Config's targeting. The request body must be a valid semantic patch.  ### Using semantic patches on an AI Config  To make a semantic patch request, you must append `domain-model=launchdarkly.semanticpatch` to your `Content-Type` header. To learn more, read [Updates using semantic patch](https://launchdarkly.com/docs/api#updates-using-semantic-patch).  The body of a semantic patch request for updating an AI Config's targeting takes the following properties:  * `comment` (string): (Optional) A description of the update. * `environmentKey` (string): The key of the LaunchDarkly environment. * `instructions` (array): (Required) A list of actions the update should perform. Each action in the list must be an object with a `kind` property that indicates the instruction. If the action requires parameters, you must include those parameters as additional fields in the object. The body of a single semantic patch can contain many different instructions.  ### Instructions  Semantic patch requests support the following `kind` instructions for updating AI Configs.  <details> <summary>Click to expand instructions for <strong>working with targeting and variations</strong> for AI Configs</summary>  #### addClauses  Adds the given clauses to the rule indicated by `ruleId`.  ##### Parameters  - `ruleId`: ID of a rule in the AI Config. - `clauses`: Array of clause objects, with `contextKind` (string), `attribute` (string), `op` (string), `negate` (boolean), and `values` (array of strings, numbers, or dates) properties. The `contextKind`, `attribute`, and `values` are case sensitive. The `op` must be lower-case.  Here's an example:  ```json {   "environmentKey": "environment-key-123abc",   "instructions": [{     "kind": "addClauses",     "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",     "clauses": [{       "contextKind": "user",       "attribute": "country",       "op": "in",       "negate": false,       "values": ["USA", "Canada"]     }]   }] } ```  #### addRule  Adds a new targeting rule to the AI Config. The rule may contain `clauses` and serve the variation that `variationId` indicates, or serve a percentage rollout that `rolloutWeights`, `rolloutBucketBy`, and `rolloutContextKind` indicate.  If you set `beforeRuleId`, this adds the new rule before the indicated rule. Otherwise, adds the new rule to the end of the list.  ##### Parameters  - `clauses`: Array of clause objects, with `contextKind` (string), `attribute` (string), `op` (string), `negate` (boolean), and `values` (array of strings, numbers, or dates) properties. The `contextKind`, `attribute`, and `values` are case sensitive. The `op` must be lower-case. - `beforeRuleId`: (Optional) ID of a rule. - Either - `variationId`: ID of a variation.  or  - `rolloutWeights`: (Optional) Map of `variationId` to weight, in thousandths of a percent (0-100000). - `rolloutBucketBy`: (Optional) Context attribute available in the specified `rolloutContextKind`. - `rolloutContextKind`: (Optional) Context kind, defaults to `user`  Here's an example that uses a `variationId`:  ```json { "environmentKey": "environment-key-123abc", "instructions": [{   "kind": "addRule",   "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00",   "clauses": [{     "contextKind": "organization",     "attribute": "located_in",     "op": "in",     "negate": false,     "values": ["Sweden", "Norway"]   }] }] } ```  Here's an example that uses a percentage rollout:  ```json { "environmentKey": "environment-key-123abc", "instructions": [{   "kind": "addRule",   "clauses": [{     "contextKind": "organization",     "attribute": "located_in",     "op": "in",     "negate": false,     "values": ["Sweden", "Norway"]   }],   "rolloutContextKind": "organization",   "rolloutWeights": {     "2f43f67c-3e4e-4945-a18a-26559378ca00": 15000, // serve 15% this variation     "e5830889-1ec5-4b0c-9cc9-c48790090c43": 85000  // serve 85% this variation   } }] } ```  #### addTargets  Adds context keys to the individual context targets for the context kind that `contextKind` specifies and the variation that `variationId` specifies. Returns an error if this causes the AI Config to target the same context key in multiple variations.  ##### Parameters  - `values`: List of context keys. - `contextKind`: (Optional) Context kind to target, defaults to `user` - `variationId`: ID of a variation.  Here's an example:  ```json { "environmentKey": "environment-key-123abc", "instructions": [{   "kind": "addTargets",   "values": ["context-key-123abc", "context-key-456def"],   "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00" }] } ```  #### addValuesToClause  Adds `values` to the values of the clause that `ruleId` and `clauseId` indicate. Does not update the context kind, attribute, or operator.  ##### Parameters  - `ruleId`: ID of a rule in the AI Config. - `clauseId`: ID of a clause in that rule. - `values`: Array of strings, case sensitive.  Here's an example:  ```json { "environmentKey": "environment-key-123abc", "instructions": [{   "kind": "addValuesToClause",   "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",   "clauseId": "10a58772-3121-400f-846b-b8a04e8944ed",   "values": ["beta_testers"] }] } ```  #### clearTargets  Removes all individual targets from the variation that `variationId` specifies. This includes both user and non-user targets.  ##### Parameters  - `variationId`: ID of a variation.  Here's an example:  ```json { "environmentKey": "environment-key-123abc", "instructions": [ { "kind": "clearTargets", "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00" } ] } ```  #### removeClauses  Removes the clauses specified by `clauseIds` from the rule indicated by `ruleId`.  ##### Parameters  - `ruleId`: ID of a rule. - `clauseIds`: Array of IDs of clauses in the rule.  Here's an example:  ```json { "environmentKey": "environment-key-123abc", "instructions": [{   "kind": "removeClauses",   "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",   "clauseIds": ["10a58772-3121-400f-846b-b8a04e8944ed", "36a461dc-235e-4b08-97b9-73ce9365873e"] }] } ```  #### removeRule  Removes the targeting rule specified by `ruleId`. Does nothing if the rule does not exist.  ##### Parameters  - `ruleId`: ID of a rule.  Here's an example:  ```json { "environmentKey": "environment-key-123abc", "instructions": [ { "kind": "removeRule", "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29" } ] } ```  #### removeTargets  Removes context keys from the individual context targets for the context kind that `contextKind` specifies and the variation that `variationId` specifies. Does nothing if the flag does not target the context keys.  ##### Parameters  - `values`: List of context keys. - `contextKind`: (Optional) Context kind to target, defaults to `user` - `variationId`: ID of a variation.  Here's an example:  ```json { "environmentKey": "environment-key-123abc", "instructions": [{   "kind": "removeTargets",   "values": ["context-key-123abc", "context-key-456def"],   "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00" }] } ```  #### removeValuesFromClause  Removes `values` from the values of the clause indicated by `ruleId` and `clauseId`. Does not update the context kind, attribute, or operator.  ##### Parameters  - `ruleId`: ID of a rule. - `clauseId`: ID of a clause in that rule. - `values`: Array of strings, case sensitive.  Here's an example:  ```json { "environmentKey": "environment-key-123abc", "instructions": [{   "kind": "removeValuesFromClause",   "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",   "clauseId": "10a58772-3121-400f-846b-b8a04e8944ed",   "values": ["beta_testers"] }] } ```  #### reorderRules  Rearranges the rules to match the order given in `ruleIds`. Returns an error if `ruleIds` does not match the current set of rules on the AI Config.  ##### Parameters  - `ruleIds`: Array of IDs of all rules.  Here's an example:  ```json { "environmentKey": "environment-key-123abc", "instructions": [{   "kind": "reorderRules",   "ruleIds": ["a902ef4a-2faf-4eaf-88e1-ecc356708a29", "63c238d1-835d-435e-8f21-c8d5e40b2a3d"] }] } ```  #### replaceRules  Removes all targeting rules for the AI Config and replaces them with the list you provide.  ##### Parameters  - `rules`: A list of rules.  Here's an example:  ```json { "environmentKey": "environment-key-123abc", "instructions": [   {     "kind": "replaceRules",     "rules": [       {         "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00",         "description": "My new rule",         "clauses": [           {             "contextKind": "user",             "attribute": "segmentMatch",             "op": "segmentMatch",             "values": ["test"]           }         ]       }     ]   } ] } ```  #### replaceTargets  Removes all existing targeting and replaces it with the list of targets you provide.  ##### Parameters  - `targets`: A list of context targeting. Each item in the list includes an optional `contextKind` that defaults to `user`, a required `variationId`, and a required list of `values`.  Here's an example:  ```json { "environmentKey": "environment-key-123abc", "instructions": [   {     "kind": "replaceTargets",     "targets": [       {         "contextKind": "user",         "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00",         "values": ["user-key-123abc"]       },       {         "contextKind": "device",         "variationId": "e5830889-1ec5-4b0c-9cc9-c48790090c43",         "values": ["device-key-456def"]       }     ]   } ] } ```  #### updateClause  Replaces the clause indicated by `ruleId` and `clauseId` with `clause`.  ##### Parameters  - `ruleId`: ID of a rule. - `clauseId`: ID of a clause in that rule. - `clause`: New `clause` object, with `contextKind` (string), `attribute` (string), `op` (string), `negate` (boolean), and `values` (array of strings, numbers, or dates) properties. The `contextKind`, `attribute`, and `values` are case sensitive. The `op` must be lower-case.  Here's an example:  ```json { "environmentKey": "environment-key-123abc", "instructions": [{   "kind": "updateClause",   "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",   "clauseId": "10c7462a-2062-45ba-a8bb-dfb3de0f8af5",   "clause": {     "contextKind": "user",     "attribute": "country",     "op": "in",     "negate": false,     "values": ["Mexico", "Canada"]   } }] } ```  #### updateDefaultVariation  Updates the default on or off variation of the AI Config.  ##### Parameters  - `onVariationValue`: (Optional) The value of the variation of the new on variation. - `offVariationValue`: (Optional) The value of the variation of the new off variation  Here's an example:  ```json { "instructions": [ { "kind": "updateDefaultVariation", "OnVariationValue": true, "OffVariationValue": false } ] } ```  #### updateFallthroughVariationOrRollout  Updates the default or "fallthrough" rule for the AI Config, which the AI Config serves when a context matches none of the targeting rules. The rule can serve either the variation that `variationId` indicates, or a percentage rollout that `rolloutWeights` and `rolloutBucketBy` indicate.  ##### Parameters  - `variationId`: ID of a variation.  or  - `rolloutWeights`: Map of `variationId` to weight, in thousandths of a percent (0-100000). - `rolloutBucketBy`: (Optional) Context attribute available in the specified `rolloutContextKind`. - `rolloutContextKind`: (Optional) Context kind, defaults to `user`  Here's an example that uses a `variationId`:  ```json { "environmentKey": "environment-key-123abc", "instructions": [{   "kind": "updateFallthroughVariationOrRollout",   "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00" }] } ```  Here's an example that uses a percentage rollout:  ```json { "environmentKey": "environment-key-123abc", "instructions": [{   "kind": "updateFallthroughVariationOrRollout",   "rolloutContextKind": "user",   "rolloutWeights": {     "2f43f67c-3e4e-4945-a18a-26559378ca00": 15000, // serve 15% this variation     "e5830889-1ec5-4b0c-9cc9-c48790090c43": 85000  // serve 85% this variation   } }] } ```  #### updateOffVariation  Updates the default off variation to `variationId`. The AI Config serves the default off variation when the AI Config's targeting is **Off**.  ##### Parameters  - `variationId`: ID of a variation.  Here's an example:  ```json { "environmentKey": "environment-key-123abc", "instructions": [ { "kind": "updateOffVariation", "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00" } ] } ```  #### updateRuleDescription  Updates the description of the targeting rule.  ##### Parameters  - `description`: The new human-readable description for this rule. - `ruleId`: The ID of the rule. You can retrieve this by making a GET request for the AI Config.  Here's an example:  ```json { "environmentKey": "environment-key-123abc", "instructions": [{   "kind": "updateRuleDescription",   "description": "New rule description",   "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29" }] } ```  #### updateRuleTrackEvents  Updates whether or not LaunchDarkly tracks events for the AI Config associated with this rule.  ##### Parameters  - `ruleId`: The ID of the rule. You can retrieve this by making a GET request for the AI Config. - `trackEvents`: Whether or not events are tracked.  Here's an example:  ```json { "environmentKey": "environment-key-123abc", "instructions": [{   "kind": "updateRuleTrackEvents",   "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",   "trackEvents": true }] } ```  #### updateRuleVariationOrRollout  Updates what `ruleId` serves when its clauses evaluate to true. The rule can serve either the variation that `variationId` indicates, or a percent rollout that `rolloutWeights` and `rolloutBucketBy` indicate.  ##### Parameters  - `ruleId`: ID of a rule. - `variationId`: ID of a variation.  or  - `rolloutWeights`: Map of `variationId` to weight, in thousandths of a percent (0-100000). - `rolloutBucketBy`: (Optional) Context attribute available in the specified `rolloutContextKind`. - `rolloutContextKind`: (Optional) Context kind, defaults to `user`  Here's an example:  ```json { "environmentKey": "environment-key-123abc", "instructions": [{   "kind": "updateRuleVariationOrRollout",   "ruleId": "a902ef4a-2faf-4eaf-88e1-ecc356708a29",   "variationId": "2f43f67c-3e4e-4945-a18a-26559378ca00" }] } ```  #### updateTrackEvents  Updates whether or not LaunchDarkly tracks events for the AI Config, for all rules.  ##### Parameters  - `trackEvents`: Whether or not events are tracked.  Here's an example:  ```json { "environmentKey": "environment-key-123abc", "instructions": [ { "kind": "updateTrackEvents", "trackEvents": true } ] } ```  #### updateTrackEventsFallthrough  Updates whether or not LaunchDarkly tracks events for the AI Config, for the default rule.  ##### Parameters  - `trackEvents`: Whether or not events are tracked.  Here's an example:  ```json { "environmentKey": "environment-key-123abc", "instructions": [ { "kind": "updateTrackEventsFallthrough", "trackEvents": true } ] } ``` </details> 
   */
  patchAiConfigTargeting: (input: {
    comment?: string;
    environmentKey: string;
    instructions: ({ [key: string]: unknown })[];
    projectKey: string;
    configKey: string;
  }) => Promise<AiConfigTargeting>;

  /**
   * Get a list of all AI Configs in the given project.
   */
  getAiConfigs: (input: {
    projectKey: string;
    /** A sort to apply to the list of AI Configs. */
    sort?: string;
    /** The number of resources to return. */
    limit?: number;
    /** Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
    /** A filter to apply to the list. */
    filter?: string;
  }) => Promise<AiConfigs>;

  /**
   * Create a new AI Config within the given project.
   */
  postAiConfig: (input: {
    description?: string;
    key: string;
    maintainerId?: string;
    maintainerTeamKey?: string;
    mode?: "agent" | "completion" | "judge";
    name: string;
    tags?: (string)[];
    viewKeys?: (string)[];
    defaultVariation?: AiConfigVariationPost;
    /** Evaluation metric key for this AI Config */
    evaluationMetricKey?: string;
    /** Whether the evaluation metric is inverted, meaning a lower value is better if set as true */
    isInverted?: boolean;
    projectKey: string;
  }) => Promise<AiConfig>;

  /**
   * Retrieve a specific AI Config by its key.
   */
  getAiConfig: (input: {
    projectKey: string;
    configKey: string;
  }) => Promise<AiConfig>;

  /**
   * Edit an existing AI Config.  The request body must be a JSON object of the fields to update. The values you include replace the existing values for the fields.  Here's an example:   ```     {       "description": "Example updated description",       "tags": ["new-tag"]     }   ``` 
   */
  patchAiConfig: (input: {
    description?: string;
    maintainerId?: string;
    maintainerTeamKey?: string;
    name?: string;
    tags?: (string)[];
    /** Evaluation metric key for this AI Config */
    evaluationMetricKey?: string;
    /** Whether the evaluation metric is inverted, meaning a lower value is better if set as true */
    isInverted?: boolean;
    projectKey: string;
    configKey: string;
  }) => Promise<AiConfig>;

  /**
   * Delete an existing AI Config.
   */
  deleteAiConfig: (input: {
    projectKey: string;
    configKey: string;
  }) => Promise<undefined>;

  /**
   * Create a new variation for a given AI Config.  The <code>model</code> in the request body requires a <code>modelName</code> and <code>parameters</code>, for example:  ```   "model": {     "modelName": "claude-3-opus-20240229",     "parameters": {       "max_tokens": 1024     }   } ``` 
   */
  postAiConfigVariation: (input: {
    /** Human-readable description of this variation */
    comment?: string;
    /** Returns the description for the agent. This is only returned for agent variations. */
    description?: string;
    /** Returns the instructions for the agent. This is only returned for agent variations. */
    instructions?: string;
    key: string;
    messages?: (Message)[];
    model?: { [key: string]: unknown };
    name: string;
    modelConfigKey?: string;
    /** List of tools to use for this variation. The latest version of the tool will be used. */
    tools?: (VariationToolPost)[];
    /** List of tool keys to use for this variation. The latest version of the tool will be used. */
    toolKeys?: (string)[];
    judgeConfiguration?: JudgeConfiguration;
    projectKey: string;
    configKey: string;
  }) => Promise<AiConfigVariation>;

  /**
   * Get an AI Config variation by key. The response includes all variation versions for the given variation key.
   */
  getAiConfigVariation: (input: {
    projectKey: string;
    configKey: string;
    variationKey: string;
  }) => Promise<AiConfigVariationsResponse>;

  /**
   * Edit an existing variation of an AI Config. This creates a new version of the variation.  The request body must be a JSON object of the fields to update. The values you include replace the existing values for the fields.  Here's an example: ```   {     "messages": [       {         "role": "system",         "content": "The new message"       }     ]   } ``` 
   */
  patchAiConfigVariation: (input: {
    /** Human-readable description of what this patch changes */
    comment?: string;
    /** Description for agent when AI Config is in agent mode. */
    description?: string;
    /** Instructions for agent when AI Config is in agent mode. */
    instructions?: string;
    messages?: (Message)[];
    model?: { [key: string]: unknown };
    modelConfigKey?: string;
    name?: string;
    published?: boolean;
    /** One of 'archived', 'published' */
    state?: string;
    /** List of tools to use for this variation. The latest version of the tool will be used. */
    tools?: (VariationToolPost)[];
    /** List of tool keys to use for this variation. The latest version of the tool will be used. */
    toolKeys?: (string)[];
    judgeConfiguration?: JudgeConfiguration;
    projectKey: string;
    configKey: string;
    variationKey: string;
  }) => Promise<AiConfigVariation>;

  /**
   * Delete a specific variation of an AI Config by config key and variation key.
   */
  deleteAiConfigVariation: (input: {
    projectKey: string;
    configKey: string;
    variationKey: string;
  }) => Promise<undefined>;

  /**
   * Retrieve aggregate quick stats for AI Configs in a project.
   */
  getAiConfigQuickStats: (input: {
    projectKey: string;
    /** An environment key. Only metrics from this environment will be included. */
    env: string;
  }) => Promise<QuickStats>;

  /**
   * Retrieve usage metrics for an AI Config by config key.
   */
  getAiConfigMetrics: (input: {
    projectKey: string;
    configKey: string;
    /** The starting time, as milliseconds since epoch (inclusive). */
    from: number;
    /** The ending time, as milliseconds since epoch (exclusive). May not be more than 100 days after `from`. */
    to: number;
    /** An environment key. Only metrics from this environment will be included. */
    env: string;
  }) => Promise<Metrics>;

  /**
   * Retrieve usage metrics for an AI Config by config key, with results split by variation.
   */
  getAiConfigMetricsByVariation: (input: {
    projectKey: string;
    configKey: string;
    /** The starting time, as milliseconds since epoch (inclusive). */
    from: number;
    /** The ending time, as milliseconds since epoch (exclusive). May not be more than 100 days after `from`. */
    to: number;
    /** An environment key. Only metrics from this environment will be included. */
    env: string;
  }) => Promise<MetricsByVariation>;

  /**
   * Add AI models, by key, to the restricted list. Keys are included in the response from the [List AI model configs](https://launchdarkly.com/docs/api/ai-configs/list-model-configs) endpoint.
   */
  postRestrictedModels: (input: {
    keys: (string)[];
    projectKey: string;
  }) => Promise<RestrictedModelsResponse>;

  /**
   * Remove AI models, by key, from the restricted list.
   */
  deleteRestrictedModels: (input: {
    keys: (string)[];
    projectKey: string;
  }) => Promise<undefined>;

  /**
   * Get all AI model configs for a project.
   */
  listModelConfigs: (input: {
    projectKey: string;
    /** Whether to return only restricted models */
    restricted?: boolean;
  }) => Promise<(ModelConfig)[]>;

  /**
   * Create an AI model config. You can use this in any variation for any AI Config in your project.
   */
  postModelConfig: (input: {
    /** Human readable name of the model */
    name: string;
    /** Unique key for the model */
    key: string;
    /** Identifier for the model, for use with third party providers */
    id: string;
    /** Icon for the model */
    icon?: string;
    /** Provider for the model */
    provider?: string;
    params?: { [key: string]: unknown };
    customParams?: { [key: string]: unknown };
    tags?: (string)[];
    /** Cost per input token in USD */
    costPerInputToken?: number;
    /** Cost per output token in USD */
    costPerOutputToken?: number;
    /** Cost per cached input token in USD */
    costPerCachedInputToken?: number;
    projectKey: string;
  }) => Promise<ModelConfig>;

  /**
   * Get an AI model config by key.
   */
  getModelConfig: (input: {
    projectKey: string;
    modelConfigKey: string;
  }) => Promise<ModelConfig>;

  /**
   * Delete an AI model config.
   */
  deleteModelConfig: (input: {
    projectKey: string;
    modelConfigKey: string;
  }) => Promise<undefined>;

  /**
   * Get a list of all AI tools in the given project.
   */
  listAiTools: (input: {
    projectKey: string;
    /** A sort to apply to the list of AI Configs. */
    sort?: string;
    /** The number of resources to return. */
    limit?: number;
    /** Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
    /** A filter to apply to the list. */
    filter?: string;
  }) => Promise<AiTools>;

  /**
   * Create an AI tool
   */
  postAiTool: (input: {
    key: string;
    maintainerId?: string;
    maintainerTeamKey?: string;
    description?: string;
    /** JSON Schema defining the tool's parameters for LLM consumption */
    schema: { [key: string]: unknown };
    /** Custom metadata and configuration for application-level use (not sent to LLM) */
    customParameters?: { [key: string]: unknown };
    projectKey: string;
  }) => Promise<AiTool>;

  /**
   * Get a list of all versions of an AI tool in the given project.
   */
  listAiToolVersions: (input: {
    projectKey: string;
    toolKey: string;
    /** A sort to apply to the list of AI Configs. */
    sort?: string;
    /** The number of resources to return. */
    limit?: number;
    /** Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
  }) => Promise<AiTools>;

  /**
   * Get all AgentControl config variations that currently reference this tool.
   */
  listAiToolReferences: (input: {
    projectKey: string;
    toolKey: string;
    /** The number of resources to return. */
    limit?: number;
    /** Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
  }) => Promise<ToolReferences>;

  /**
   * Retrieve a specific AI tool by its key.
   */
  getAiTool: (input: {
    projectKey: string;
    toolKey: string;
  }) => Promise<AiTool>;

  /**
   * Edit an existing AI tool.
   */
  patchAiTool: (input: {
    maintainerId?: string;
    maintainerTeamKey?: string;
    description?: string;
    /** JSON Schema defining the tool's parameters for LLM consumption */
    schema?: { [key: string]: unknown };
    /** Custom metadata and configuration for application-level use (not sent to LLM) */
    customParameters?: { [key: string]: unknown };
    projectKey: string;
    toolKey: string;
  }) => Promise<AiTool>;

  /**
   * Delete an existing AI tool.
   */
  deleteAiTool: (input: {
    projectKey: string;
    toolKey: string;
  }) => Promise<undefined>;

  /**
   * Get a list of all prompt snippets in the given project.
   */
  listPromptSnippets: (input: {
    projectKey: string;
    /** The number of resources to return. */
    limit?: number;
    /** Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
    /** A filter to apply to the list. */
    filter?: string;
  }) => Promise<PromptSnippets>;

  /**
   * Create a new prompt snippet within the given project.
   */
  postPromptSnippet: (input: {
    key: string;
    name: string;
    description?: string;
    /** The text content of the prompt snippet */
    text: string;
    maintainerId?: string;
    maintainerTeamKey?: string;
    tags?: (string)[];
    projectKey: string;
  }) => Promise<PromptSnippet>;

  /**
   * Retrieve a specific prompt snippet by its key.
   */
  getPromptSnippet: (input: {
    projectKey: string;
    snippetKey: string;
  }) => Promise<PromptSnippet>;

  /**
   * Update an existing prompt snippet. Creates a new version of the snippet.
   */
  patchPromptSnippet: (input: {
    name?: string;
    description?: string;
    /** The text content of the prompt snippet */
    text?: string;
    maintainerId?: string;
    maintainerTeamKey?: string;
    tags?: (string)[];
    projectKey: string;
    snippetKey: string;
  }) => Promise<PromptSnippet>;

  /**
   * Delete an existing prompt snippet.
   */
  deletePromptSnippet: (input: {
    projectKey: string;
    snippetKey: string;
  }) => Promise<undefined>;

  /**
   * Get all AI Config variations that currently reference this prompt snippet.
   */
  listPromptSnippetReferences: (input: {
    projectKey: string;
    snippetKey: string;
    /** The number of resources to return. */
    limit?: number;
    /** Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
  }) => Promise<SnippetReferences>;

  /**
   * Get all versions of a prompt snippet in the given project, ordered by version descending.
   */
  listPromptSnippetVersions: (input: {
    projectKey: string;
    snippetKey: string;
    /** The number of resources to return. */
    limit?: number;
    /** Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
  }) => Promise<PromptSnippets>;

  /**
   * Get a list of all agent graphs in the given project. Returns metadata only, without edge data.
   */
  listAgentGraphs: (input: {
    projectKey: string;
    /** The number of resources to return. */
    limit?: number;
    /** Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
    /** Version of the endpoint. */
    "LD-API-Version"?: "beta";
  }, options?: { headers: { "LD-API-Version": "beta" } }) => Promise<AgentGraphs>;

  /**
   * Create a new agent graph within the given project.
   */
  postAgentGraph: (input: {
    /** A unique key for the agent graph */
    key: string;
    /** A human-readable name for the agent graph */
    name: string;
    /** A description of the agent graph */
    description?: string;
    /** The ID of the member who maintains this agent graph */
    maintainerId?: string;
    /** The key of the team that maintains this agent graph */
    maintainerTeamKey?: string;
    /** The AI Config key of the root node. A missing root implies a newly created graph with metadata only. */
    rootConfigKey?: string;
    /** The edges in the graph. If edges or rootConfigKey is present, both must be present. */
    edges?: (AgentGraphEdgePost)[];
    projectKey: string;
    /** Version of the endpoint. */
    "LD-API-Version"?: "beta";
  }, options?: { headers: { "LD-API-Version": "beta" } }) => Promise<AgentGraph>;

  /**
   * Retrieve a specific agent graph by its key, including its edges.
   */
  getAgentGraph: (input: {
    projectKey: string;
    graphKey: string;
    /** Version of the endpoint. */
    "LD-API-Version"?: "beta";
  }, options?: { headers: { "LD-API-Version": "beta" } }) => Promise<AgentGraph>;

  /**
   * Edit an existing agent graph.  The request body must be a JSON object of the fields to update. The values you include replace the existing values for the fields.  If the update includes `rootConfigKey` or `edges`, both must be present and will be treated as full replacements. 
   */
  patchAgentGraph: (input: {
    /** A human-readable name for the agent graph */
    name?: string;
    /** A description of the agent graph */
    description?: string;
    /** The ID of the member who maintains this agent graph. Pass an empty string to remove maintainer. */
    maintainerId?: string;
    /** The key of the team that maintains this agent graph. Pass an empty string to remove maintainer. */
    maintainerTeamKey?: string;
    /** The AI Config key of the root node. If present, edges must also be present. */
    rootConfigKey?: string;
    /** The edges in the graph. If present, rootConfigKey must also be present. Replaces all existing edges. */
    edges?: (AgentGraphEdge)[];
    projectKey: string;
    graphKey: string;
    /** Version of the endpoint. */
    "LD-API-Version"?: "beta";
  }, options?: { headers: { "LD-API-Version": "beta" } }) => Promise<AgentGraph>;

  /**
   * Delete an existing agent graph and all of its edges.
   */
  deleteAgentGraph: (input: {
    projectKey: string;
    graphKey: string;
    /** Version of the endpoint. */
    "LD-API-Version"?: "beta";
  }, options?: { headers: { "LD-API-Version": "beta" } }) => Promise<undefined>;

  /**
   * Get a list of all agent optimizations in the given project.
   */
  listAgentOptimizations: (input: {
    projectKey: string;
    /** The number of resources to return. */
    limit?: number;
    /** Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
  }) => Promise<AgentOptimizations>;

  /**
   * Create a new agent optimization within the given project.
   */
  postAgentOptimization: (input: {
    key: string;
    aiConfigKey: string;
    maxAttempts: number;
    modelChoices?: (string)[];
    judgeModel: string;
    variableChoices?: ({ [key: string]: unknown })[];
    acceptanceStatements?: (AgentOptimizationAcceptanceStatement)[];
    judges?: (AgentOptimizationJudge)[];
    userInputOptions?: (string)[];
    groundTruthResponses?: (string)[];
    metricKey?: string;
    tokenLimit?: number;
    variationKey?: string;
    label?: string;
    latencyOptimization?: boolean;
    tokenOptimization?: boolean;
    autoCommit?: boolean;
    projectKey: string;
  }) => Promise<AgentOptimization>;

  /**
   * Retrieve a specific agent optimization by its key.
   */
  getAgentOptimization: (input: {
    projectKey: string;
    optimizationKey: string;
  }) => Promise<AgentOptimization>;

  /**
   * Update an existing agent optimization. Creates a new version of the optimization.
   */
  patchAgentOptimization: (input: {
    maxAttempts?: number;
    modelChoices?: (string)[];
    judgeModel?: string;
    variableChoices?: ({ [key: string]: unknown })[];
    acceptanceStatements?: (AgentOptimizationAcceptanceStatement)[];
    judges?: (AgentOptimizationJudge)[];
    userInputOptions?: (string)[];
    groundTruthResponses?: (string)[];
    metricKey?: string;
    tokenLimit?: number;
    variationKey?: string;
    label?: string;
    latencyOptimization?: boolean;
    tokenOptimization?: boolean;
    autoCommit?: boolean;
    projectKey: string;
    optimizationKey: string;
  }) => Promise<AgentOptimization>;

  /**
   * Delete an existing agent optimization.
   */
  deleteAgentOptimization: (input: {
    projectKey: string;
    optimizationKey: string;
  }) => Promise<undefined>;

  /**
   * Get the most recent result for each unique run of an agent optimization.
   */
  listAgentOptimizationResults: (input: {
    projectKey: string;
    optimizationKey: string;
    /** The number of resources to return. */
    limit?: number;
    /** Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
  }) => Promise<AgentOptimizationResults>;

  /**
   * Create a new result for an agent optimization run.
   */
  postAgentOptimizationResult: (input: {
    runId: string;
    agentOptimizationVersion: number;
    iteration: number;
    instructions: string;
    userInput: string;
    parameters?: { [key: string]: unknown };
    projectKey: string;
    optimizationKey: string;
  }) => Promise<AgentOptimizationResult>;

  /**
   * Get all results across all versions of an agent optimization.
   */
  listAllAgentOptimizationResults: (input: {
    projectKey: string;
    optimizationKey: string;
    /** The number of resources to return. */
    limit?: number;
    /** Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
  }) => Promise<AgentOptimizationResults>;

  /**
   * Get one run summary per distinct run_id across all versions of an agent optimization config, ordered by created_at DESC.
   */
  listAgentOptimizationRuns: (input: {
    projectKey: string;
    optimizationKey: string;
    /** The number of resources to return. */
    limit?: number;
    /** Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
  }) => Promise<AgentOptimizationRuns>;

  /**
   * Get all results for a specific run of an agent optimization, sorted by iteration descending.
   */
  listAgentOptimizationResultsByRunId: (input: {
    projectKey: string;
    optimizationKey: string;
    runId: string;
  }) => Promise<AgentOptimizationResults>;

  /**
   * Update status, activity, and AI request metadata fields on an agent optimization result.
   */
  patchAgentOptimizationResult: (input: {
    status?: AgentOptimizationResultStatus;
    activity?: AgentOptimizationResultActivity;
    completionResponse?: string;
    variation?: { [key: string]: unknown };
    scores?: { [key: string]: unknown };
    generationTokens?: { [key: string]: unknown };
    evaluationTokens?: { [key: string]: unknown };
    generationLatency?: number;
    evaluationLatencies?: { [key: string]: unknown };
    createdVariationKey?: string;
    projectKey: string;
    optimizationKey: string;
    resultId: string;
  }) => Promise<AgentOptimizationResult>;

  /**
   * Get announcements
   */
  getAnnouncementsPublic: (input: {
    /** Filter announcements by status. */
    status?: "active" | "inactive" | "scheduled";
    /** The number of announcements to return. */
    limit?: number;
    /** Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
  }) => Promise<GetAnnouncementsPublic200Response>;

  /**
   * Create an announcement
   */
  createAnnouncementPublic: (input: {
    /** true if the announcement is dismissible */
    isDismissible: boolean;
    /** The title of the announcement */
    title: string;
    /** The message of the announcement */
    message: string;
    /** The start time of the announcement. This is a Unix timestamp in milliseconds. */
    startTime: number;
    /** The end time of the announcement. This is a Unix timestamp in milliseconds. */
    endTime?: number;
    /** The severity of the announcement */
    severity: "info" | "warning" | "critical";
  }) => Promise<AnnouncementResponse>;

  /**
   * Update an announcement
   */
  updateAnnouncementPublic: (input: {
    body: AnnouncementJsonPatch;
    announcementId: string;
  }) => Promise<AnnouncementResponse>;

  /**
   * Delete an announcement
   */
  deleteAnnouncementPublic: (input: {
    announcementId: string;
  }) => Promise<undefined>;

  /**
   * Get the approval request settings for the given project, optionally filtered by environment and resource kind.
   */
  getApprovalRequestSettings: (input: {
    projectKey: string;
    /** An environment key filter to apply to the approval request settings. */
    environmentKey?: string;
    /** A resource kind filter to apply to the approval request settings. */
    resourceKind?: string;
    /** A comma-separated list of fields to expand in the response. Options include 'default' and 'strict'. */
    expand?: string;
    /** Version of the endpoint. */
    "LD-API-Version"?: "beta";
  }, options?: { headers: { "LD-API-Version": "beta" } }) => Promise<ApprovalRequestSettings>;

  /**
   * Perform a partial update to approval request settings
   */
  patchApprovalRequestSettings: (input: {
    /** Automatically apply changes that have been approved by all reviewers. This field is only applicable for approval services other than LaunchDarkly.  */
    autoApplyApprovedChanges?: boolean | null;
    /** Whether to skip approvals for pending changes */
    bypassApprovalsForPendingChanges?: boolean;
    /** Allow applying the change as long as at least one person has approved */
    canApplyDeclinedChanges?: boolean;
    /** Allow someone who makes an approval request to apply their own change */
    canReviewOwnRequest?: boolean;
    environmentKey: string;
    /** Sets the amount of approvals required before a member can apply a change. The minimum is one and the maximum is five.  */
    minNumApprovals?: number;
    /** If approvals are required for this environment */
    required?: boolean;
    /** Require approval only on flags with the provided tags. Otherwise all flags will require approval.  */
    requiredApprovalTags?: (string)[];
    resourceKind: string;
    /** Arbitrary service-specific configuration */
    serviceConfig?: { [key: string]: unknown };
    /** Which service to use for managing approvals */
    serviceKind?: string;
    /** Optional integration configuration ID of a custom approval integration. This is an Enterprise-only feature.  */
    serviceKindConfigurationId?: string | null;
    projectKey: string;
    /** Version of the endpoint. */
    "LD-API-Version"?: "beta";
  }, options?: { headers: { "LD-API-Version": "beta" } }) => Promise<ApprovalRequestSettings>;

  /**
   * Get a list of all views in the given project.
   */
  getViews: (input: {
    projectKey: string;
    /** A sort to apply to the list of views. */
    sort?: "key" | "name" | "updatedAt";
    /** The number of views to return. */
    limit?: number;
    /** Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
    /** A filter to apply to the list of views. Supports the following fields and operators: `name` (equals, notEquals, startsWith, contains, anyOf), `key` (equals, notEquals, startsWith, contains, anyOf), `tag` (equals, anyOf), `maintainerId` (equals, anyOf), `isPayloadView` (equals). */
    filter?: string;
    /** A comma-separated list of fields to expand. */
    expand?: ("flagsSummary" | "segmentsSummary" | "metricsSummary" | "aiConfigsSummary" | "resourceSummary")[];
    /** Version of the endpoint. */
    "LD-API-Version"?: "beta";
  }, options?: { headers: { "LD-API-Version": "beta" } }) => Promise<Views>;

  /**
   * Create a new view in the given project.
   */
  createView: (input: {
    /** Unique key for the view within the account/project */
    key: string;
    /** Human-readable name for the view */
    name: string;
    /** Optional detailed description of the view */
    description?: string;
    /** Member ID of the maintainer for this view. Only one of `maintainerId` or `maintainerTeamKey` can be specified. */
    maintainerId?: string;
    /** Key of the maintainer team for this view. Only one of `maintainerId` or `maintainerTeamKey` can be specified. */
    maintainerTeamKey?: string;
    /** Tags associated with this view */
    tags?: (string)[];
    projectKey: string;
    /** Version of the endpoint. */
    "LD-API-Version"?: "beta";
  }, options?: { headers: { "LD-API-Version": "beta" } }) => Promise<View>;

  /**
   * Retrieve a specific view by its key.
   */
  getView: (input: {
    projectKey: string;
    viewKey: string;
    /** A sort to apply to the list of views. */
    sort?: "key" | "name" | "updatedAt";
    /** The number of views to return. */
    limit?: number;
    /** Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
    /** A filter to apply to the list of views. Supports the following fields and operators: `name` (equals, notEquals, startsWith, contains, anyOf), `key` (equals, notEquals, startsWith, contains, anyOf), `tag` (equals, anyOf), `maintainerId` (equals, anyOf), `isPayloadView` (equals). */
    filter?: string;
    /** A comma-separated list of fields to expand. */
    expand?: ("allFlags" | "allSegments" | "allMetrics" | "allAIConfigs" | "allResources" | "maintainer" | "flagsSummary" | "segmentsSummary" | "metricsSummary" | "aiConfigsSummary" | "resourceSummary")[];
    /** Version of the endpoint. */
    "LD-API-Version"?: "beta";
  }, options?: { headers: { "LD-API-Version": "beta" } }) => Promise<View>;

  /**
   * Edit an existing view.  The request body must be a JSON object of the fields to update. The values you include replace the existing values for the fields.  Here's an example:   ```     {       "description": "Example updated description",       "tags": ["new-tag"]     }   ``` 
   */
  updateView: (input: {
    /** Human-readable name for the view */
    name?: string;
    /** Optional detailed description of the view */
    description?: string;
    /** Member ID of the maintainer for this view. Only one of `maintainerId` or `maintainerTeamKey` can be specified. */
    maintainerId?: string;
    /** Key of the maintainer team for this view. Only one of `maintainerId` or `maintainerTeamKey` can be specified. */
    maintainerTeamKey?: string;
    /** Tags associated with this view */
    tags?: (string)[];
    /** Whether or not the view is archived */
    archived?: boolean;
    projectKey: string;
    viewKey: string;
    /** Version of the endpoint. */
    "LD-API-Version"?: "beta";
  }, options?: { headers: { "LD-API-Version": "beta" } }) => Promise<View>;

  /**
   * Delete a specific view by its key.
   */
  deleteView: (input: {
    projectKey: string;
    viewKey: string;
    /** Version of the endpoint. */
    "LD-API-Version"?: "beta";
  }, options?: { headers: { "LD-API-Version": "beta" } }) => Promise<undefined>;

  /**
   * Link one or multiple resources to a view by keys, filters, or both: - Link flags using flag keys or filters (maintainerId, maintainerTeamKey, tags, state, query) - Link segments using segment IDs or filters (tags, query, unbounded) - Link AI configs using config keys  When both keys and filters are provided, resources matching either condition are linked (union). 
   */
  linkResource: (input: {
    body: ViewLinkRequest;
    projectKey: string;
    viewKey: string;
    resourceType: "flags" | "segments" | "aiConfigs";
    /** Version of the endpoint. */
    "LD-API-Version"?: "beta";
  }, options?: { headers: { "LD-API-Version": "beta" } }) => Promise<LinkResourceSuccessResponse>;

  /**
   * Unlink one or multiple resources from a view: - Unlink flags using flag keys - Unlink segments using segment IDs - Unlink AI configs using config keys 
   */
  unlinkResource: (input: {
    body: ViewLinkRequest;
    projectKey: string;
    viewKey: string;
    resourceType: "flags" | "segments" | "aiConfigs";
    /** Version of the endpoint. */
    "LD-API-Version"?: "beta";
  }, options?: { headers: { "LD-API-Version": "beta" } }) => Promise<UnlinkResourceSuccessResponse>;

  /**
   * Get a list of all linked resources for a given view.
   */
  getLinkedResources: (input: {
    projectKey: string;
    viewKey: string;
    resourceType: "flags" | "segments" | "aiConfigs";
    /** The number of views to return. */
    limit?: number;
    /** Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
    /** Field to sort by. Default field is `linkedAt`, default order is ascending. */
    sort?: "linkedAt" | "name";
    /** Case-insensitive search query for linked resources. Matches resource key and, when expanded, resource name. */
    query?: string;
    /** Optional resource filter expression for linked resources. - Supported for `flags` and `segments` resource types. - Uses the same syntax as link/unlink and list endpoints. - For `segments`, `environmentId` is required when `filter` is provided.  */
    filter?: string;
    /** A comma-separated list of fields to expand. */
    expand?: ("maintainer" | "resourceDetails")[];
    /** Version of the endpoint. */
    "LD-API-Version"?: "beta";
  }, options?: { headers: { "LD-API-Version": "beta" } }) => Promise<ViewLinkedResources>;

  /**
   * Get a list of all linked views for a resource. Flags and AI configs are identified by key. Segments are identified by segment ID.
   */
  getLinkedViews: (input: {
    projectKey: string;
    resourceType: "flags" | "segments" | "aiConfigs";
    resourceKey: string;
    /** Environment ID. Required when resourceType is 'segments' */
    environmentId?: string;
    /** The number of views to return. */
    limit?: number;
    /** Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
    /** Version of the endpoint. */
    "LD-API-Version"?: "beta";
  }, options?: { headers: { "LD-API-Version": "beta" } }) => Promise<Views>;

  /**
   * Get a list of release policies for the specified project with optional filtering.
   */
  getReleasePolicies: (input: {
    /** The project key */
    projectKey: string;
    /** When true, exclude the default release policy from the response. When false or omitted, include the default policy if an environment filter is present. */
    excludeDefault?: boolean;
    /** Version of the endpoint. */
    "LD-API-Version"?: "beta";
  }, options?: { headers: { "LD-API-Version": "beta" } }) => Promise<ReleasePoliciesResponse>;

  /**
   * Create a new release policy for the specified project.
   */
  postReleasePolicy: (input: {
    scope?: ReleasePolicyScope;
    releaseMethod: ReleaseMethod;
    guardedReleaseConfig?: GuardedReleaseConfig;
    progressiveReleaseConfig?: ProgressiveReleaseConfig;
    /** The name of the release policy */
    name: string;
    /** The human-readable key of the release policy */
    key: string;
    /** The project key */
    projectKey: string;
    /** Version of the endpoint. */
    "LD-API-Version"?: "beta";
  }, options?: { headers: { "LD-API-Version": "beta" } }) => Promise<ReleasePolicy>;

  /**
   * Update the order of existing release policies for the specified project.
   */
  postReleasePoliciesOrder: (input: {
    /** Ordered list of release policy keys */
    body: (string)[];
    /** The project key */
    projectKey: string;
    /** Version of the endpoint. */
    "LD-API-Version"?: "beta";
  }, options?: { headers: { "LD-API-Version": "beta" } }) => Promise<(ReleasePolicy)[]>;

  /**
   * Retrieve a single release policy by its key for the specified project.
   */
  getReleasePolicy: (input: {
    /** The project key */
    projectKey: string;
    /** The release policy key */
    policyKey: string;
    /** Version of the endpoint. */
    "LD-API-Version"?: "beta";
  }, options?: { headers: { "LD-API-Version": "beta" } }) => Promise<ReleasePolicy>;

  /**
   * Update an existing release policy for the specified project.
   */
  putReleasePolicy: (input: {
    scope?: ReleasePolicyScope;
    releaseMethod: ReleaseMethod;
    guardedReleaseConfig?: GuardedReleaseConfig;
    progressiveReleaseConfig?: ProgressiveReleaseConfig;
    /** The name of the release policy */
    name: string;
    /** The project key */
    projectKey: string;
    /** The human-readable key of the release policy */
    policyKey: string;
    /** Version of the endpoint. */
    "LD-API-Version"?: "beta";
  }, options?: { headers: { "LD-API-Version": "beta" } }) => Promise<ReleasePolicy>;

  /**
   * Delete an existing release policy for the specified project.
   */
  deleteReleasePolicy: (input: {
    /** The project key */
    projectKey: string;
    /** The human-readable key of the release policy */
    policyKey: string;
    /** Version of the endpoint. */
    "LD-API-Version"?: "beta";
  }, options?: { headers: { "LD-API-Version": "beta" } }) => Promise<undefined>;

  /**
   * Get the current IP allowlist configuration and entries.
   */
  getIpAllowlist: () => Promise<IpAllowlistResponse>;

  /**
   * Create a new IP allowlist entry.
   */
  createIpAllowlistEntry: (input: {
    ipAddress: string;
    description?: string;
  }) => Promise<IpAllowlistEntryResponse>;

  /**
   * Update sessionAllowlistEnabled and apiTokenAllowlistEnabled settings.
   */
  patchIpAllowlistConfig: (input: {
    /** Enable or disable session allowlist */
    sessionAllowlistEnabled?: boolean;
    /** Enable or disable API token allowlist */
    apiTokenAllowlistEnabled?: boolean;
  }) => Promise<IpAllowlistResponse>;

  /**
   * Update the description of an IP allowlist entry.
   */
  patchIpAllowlistEntry: (input: {
    description: string;
    /** Unique identifier for the allowlist entry */
    id: string;
  }) => Promise<IpAllowlistEntryResponse>;

  /**
   * Delete an IP allowlist entry by id.
   */
  deleteIpAllowlistEntry: (input: {
    /** Unique identifier for the allowlist entry */
    id: string;
  }) => Promise<undefined>;

  /**
   * Get deployment frequency chart data. Engineering insights displays deployment frequency data in the [deployment frequency metric view](https://launchdarkly.com/docs/home/observability/deployments).  ### Expanding the chart response  LaunchDarkly supports expanding the chart response to include additional fields.  To expand the response, append the `expand` query parameter and include the following:  * `metrics` includes details on the metrics related to deployment frequency  For example, use `?expand=metrics` to include the `metrics` field in the response. By default, this field is **not** included in the response. 
   */
  getDeploymentFrequencyChart: (input: {
    /** The project key */
    projectKey?: string;
    /** The environment key */
    environmentKey?: string;
    /** Comma separated list of application keys */
    applicationKey?: string;
    /** Unix timestamp in milliseconds. Default value is 7 days ago. */
    from?: string;
    /** Unix timestamp in milliseconds. Default value is now. */
    to?: string;
    /** Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`. */
    bucketType?: string;
    /** Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds). */
    bucketMs?: number;
    /** Options: `application`, `kind` */
    groupBy?: string;
    /** Options: `metrics` */
    expand?: string;
  }) => Promise<InsightsChart>;

  /**
   * Get stale flags chart data. Engineering insights displays stale flags data in the [flag health metric view](https://launchdarkly.com/docs/home/observability/flag-health).  ### Expanding the chart response  LaunchDarkly supports expanding the chart response to include additional fields.  To expand the response, append the `expand` query parameter and include the following:  * `metrics` includes details on the metrics related to stale flags  For example, use `?expand=metrics` to include the `metrics` field in the response. By default, this field is **not** included in the response. 
   */
  getStaleFlagsChart: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** Comma separated list of application keys */
    applicationKey?: string;
    /** Property to group results by. Options: `maintainer` */
    groupBy?: string;
    /** Comma-separated list of individual maintainers to filter results. */
    maintainerId?: string;
    /** Comma-separated list of team maintainer keys to filter results. */
    maintainerTeamKey?: string;
    /** Options: `metrics` */
    expand?: string;
  }) => Promise<InsightsChart>;

  /**
   * Get flag status chart data. To learn more, read [Flag statuses](https://launchdarkly.com/docs/home/observability/flag-health#flag-statuses).
   */
  getFlagStatusChart: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** Comma separated list of application keys */
    applicationKey?: string;
  }) => Promise<InsightsChart>;

  /**
   * Get lead time chart data. The engineering insights UI displays lead time data in the [lead time metric view](https://launchdarkly.com/docs/home/observability/lead-time).
   */
  getLeadTimeChart: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey?: string;
    /** Comma separated list of application keys */
    applicationKey?: string;
    /** Unix timestamp in milliseconds. Default value is 7 days ago. */
    from?: number;
    /** Unix timestamp in milliseconds. Default value is now. */
    to?: number;
    /** Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`. */
    bucketType?: string;
    /** Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds). */
    bucketMs?: number;
    /** Options: `application`, `stage`. Default: `stage`. */
    groupBy?: string;
    /** Options: `metrics`, `percentiles`. */
    expand?: string;
  }) => Promise<InsightsChart>;

  /**
   * Get release frequency chart data. Engineering insights displays release frequency data in the [release frequency metric view](https://launchdarkly.com/docs/home/observability/releases).
   */
  getReleaseFrequencyChart: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** Comma separated list of application keys */
    applicationKey?: string;
    /** Filter events to those associated with an experiment (`true`) or without an experiment (`false`) */
    hasExperiments?: boolean;
    /** Filter to include or exclude global events. Default value is `include`. Options: `include`, `exclude` */
    global?: string;
    /** Property to group results by. Options: `impact` */
    groupBy?: string;
    /** Unix timestamp in milliseconds. Default value is 7 days ago. */
    from?: string;
    /** Unix timestamp in milliseconds. Default value is now. */
    to?: string;
    /** Specify type of bucket. Options: `rolling`, `hour`, `day`. Default: `rolling`. */
    bucketType?: string;
    /** Duration of intervals for x-axis in milliseconds. Default value is one day (`86400000` milliseconds). */
    bucketMs?: number;
    /** Options: `metrics` */
    expand?: string;
  }) => Promise<InsightsChart>;

  /**
   * Create deployment event
   */
  createDeploymentEvent: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** The application key. This defines the granularity at which you want to view your insights metrics. Typically it is the name of one of the GitHub repositories that you use in this project.<br/><br/>LaunchDarkly automatically creates a new application each time you send a unique application key. */
    applicationKey: string;
    /** The application name. This defines how the application is displayed */
    applicationName?: string;
    /** The kind of application. Default: <code>server</code> */
    applicationKind?: "server" | "browser" | "mobile";
    /** The application version. You can set the application version to any string that includes only letters, numbers, periods (<code>.</code>), hyphens (<code>-</code>), or underscores (<code>_</code>).<br/><br/>We recommend setting the application version to at least the first seven characters of the SHA or to the tag of the GitHub commit for this deployment. */
    version: string;
    /** The version name. This defines how the version is displayed */
    versionName?: string;
    /** The event type */
    eventType: "started" | "failed" | "finished" | "custom";
    /** The time, in Unix milliseconds, when the event occurred. If not included, the time will default to when the event is processed and stored in LaunchDarkly. */
    eventTime?: UnixMillis;
    /** A JSON object containing metadata about the event */
    eventMetadata?: { [key: string]: unknown };
    /** A JSON object containing metadata about the deployment */
    deploymentMetadata?: { [key: string]: unknown };
  }) => Promise<undefined>;

  /**
   * Get a list of deployments  ### Expanding the deployment collection response  LaunchDarkly supports expanding the deployment collection response to include additional fields.  To expand the response, append the `expand` query parameter and include the following:  * `pullRequests` includes details on all of the pull requests associated with each deployment * `flagReferences` includes details on all of the references to flags in each deployment  For example, use `?expand=pullRequests` to include the `pullRequests` field in the response. By default, this field is **not** included in the response. 
   */
  getDeployments: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** Comma separated list of application keys */
    applicationKey?: string;
    /** The number of deployments to return. Default is 20. Maximum allowed is 100. */
    limit?: number;
    /** Expand properties in response. Options: `pullRequests`, `flagReferences` */
    expand?: string;
    /** Unix timestamp in milliseconds. Default value is 7 days ago. */
    from?: number;
    /** Unix timestamp in milliseconds. Default value is now. */
    to?: number;
    /** Identifier used for pagination */
    after?: string;
    /** Identifier used for pagination */
    before?: string;
    /** The deployment kind */
    kind?: string;
    /** The deployment status */
    status?: string;
  }) => Promise<DeploymentCollectionRep>;

  /**
   * Get a deployment by ID.  The deployment ID is returned as part of the [List deployments](https://launchdarkly.com/docs/api/insights-deployments-beta/get-deployments) response. It is the `id` field of each element in the `items` array.  ### Expanding the deployment response  LaunchDarkly supports expanding the deployment response to include additional fields.  To expand the response, append the `expand` query parameter and include the following:  * `pullRequests` includes details on all of the pull requests associated with each deployment * `flagReferences` includes details on all of the references to flags in each deployment  For example, use `?expand=pullRequests` to include the `pullRequests` field in the response. By default, this field is **not** included in the response. 
   */
  getDeployment: (input: {
    /** The deployment ID */
    deploymentID: string;
    /** Expand properties in response. Options: `pullRequests`, `flagReferences` */
    expand?: string;
  }) => Promise<DeploymentRep>;

  /**
   * Update a deployment by ID. Updating a deployment uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).<br/><br/>The deployment ID is returned as part of the [List deployments](https://launchdarkly.com/docs/api/insights-deployments-beta/get-deployments) response. It is the `id` field of each element in the `items` array.
   */
  updateDeployment: (input: {
    body: JsonPatch;
    /** The deployment ID */
    deploymentID: string;
  }) => Promise<DeploymentRep>;

  /**
   * Get a list of flag events  ### Expanding the flag event collection response  LaunchDarkly supports expanding the flag event collection response to include additional fields.  To expand the response, append the `expand` query parameter and include the following:  * `experiments` includes details on all of the experiments run on each flag  For example, use `?expand=experiments` to include the `experiments` field in the response. By default, this field is **not** included in the response. 
   */
  getFlagEvents: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** Comma separated list of application keys */
    applicationKey?: string;
    /** Filter events by flag key */
    query?: string;
    /** Filter events by impact size. A small impact created a less than 20% change in the proportion of end users receiving one or more flag variations. A medium impact created between a 20%-80% change. A large impact created a more than 80% change. Options: `none`, `small`, `medium`, `large` */
    impactSize?: string;
    /** Filter events to those associated with an experiment (`true`) or without an experiment (`false`) */
    hasExperiments?: boolean;
    /** Filter to include or exclude global events. Default value is `include`. Options: `include`, `exclude` */
    global?: string;
    /** Expand properties in response. Options: `experiments` */
    expand?: string;
    /** The number of deployments to return. Default is 20. Maximum allowed is 100. */
    limit?: number;
    /** Unix timestamp in milliseconds. Default value is 7 days ago. */
    from?: number;
    /** Unix timestamp in milliseconds. Default value is now. */
    to?: number;
    /** Identifier used for pagination */
    after?: string;
    /** Identifier used for pagination */
    before?: string;
  }) => Promise<FlagEventCollectionRep>;

  /**
   * Create insight group
   */
  createInsightGroup: (input: {
    /** The name of the insight group */
    name: string;
    /** The key of the insight group */
    key: string;
    /** The projectKey to be associated with the insight group */
    projectKey: string;
    /** The environmentKey to be associated with the insight group */
    environmentKey: string;
    /** The application keys to associate with the insight group. If not provided, the insight group will include data from all applications. */
    applicationKeys?: (string)[];
  }) => Promise<InsightGroup>;

  /**
   * List groups for which you are collecting insights  ### Expanding the insight groups collection response  LaunchDarkly supports expanding the insight groups collection response to include additional fields.  To expand the response, append the `expand` query parameter and include the following:  * `scores` includes details on all of the scores used in the engineering insights metrics views for each group * `environment` includes details on each environment associated with each group * `metadata` includes counts of the number of insight groups with particular indicators, such as "excellent," "good," "fair," and so on.  For example, use `?expand=scores` to include the `scores` field in the response. By default, this field is **not** included in the response. 
   */
  getInsightGroups: (input: {
    /** The number of insight groups to return. Default is 20. Must be between 1 and 20 inclusive. */
    limit?: number;
    /** Where to start in the list. Use this with pagination. For example, an offset of 10 skips the first ten items and then returns the next items in the list, up to the query `limit`. */
    offset?: number;
    /** Sort flag list by field. Prefix field with <code>-</code> to sort in descending order. Allowed fields: name */
    sort?: string;
    /** Filter list of insights groups by name. */
    query?: string;
    /** Options: `scores`, `environment`, `metadata` */
    expand?: string;
  }) => Promise<InsightGroupCollection>;

  /**
   * Get insight group  ### Expanding the insight group response  LaunchDarkly supports expanding the insight group response to include additional fields.  To expand the response, append the `expand` query parameter and include the following:  * `scores` includes details on all of the scores used in the engineering insights metrics views for this group * `environment` includes details on each environment associated with this group  For example, use `?expand=scores` to include the `scores` field in the response. By default, this field is **not** included in the response. 
   */
  getInsightGroup: (input: {
    /** The insight group key */
    insightGroupKey: string;
    /** Options: `scores`, `environment` */
    expand?: string;
  }) => Promise<InsightGroup>;

  /**
   * Update an insight group. Updating an insight group uses a [JSON patch](https://datatracker.ietf.org/doc/html/rfc6902) representation of the desired changes. To learn more, read [Updates](https://launchdarkly.com/docs/api#updates).
   */
  patchInsightGroup: (input: {
    body: JsonPatch;
    /** The insight group key */
    insightGroupKey: string;
  }) => Promise<InsightGroup>;

  /**
   * Delete insight group
   */
  deleteInsightGroup: (input: {
    /** The insight group key */
    insightGroupKey: string;
  }) => Promise<undefined>;

  /**
   * Return insights scores, based on the given parameters. This data is also used in engineering insights metrics views.
   */
  getInsightsScores: (input: {
    /** The project key */
    projectKey: string;
    /** The environment key */
    environmentKey: string;
    /** Comma separated list of application keys */
    applicationKey?: string;
  }) => Promise<InsightScores>;

  /**
   * Get a list of pull requests  ### Expanding the pull request collection response  LaunchDarkly supports expanding the pull request collection response to include additional fields.  To expand the response, append the `expand` query parameter and include the following:  * `deployments` includes details on all of the deployments associated with each pull request * `flagReferences` includes details on all of the references to flags in each pull request * `leadTime` includes details about the lead time of the pull request for each stage  For example, use `?expand=deployments` to include the `deployments` field in the response. By default, this field is **not** included in the response. 
   */
  getPullRequests: (input: {
    /** The project key */
    projectKey: string;
    /** Required if you are using the <code>sort</code> parameter's <code>leadTime</code> option to sort pull requests. */
    environmentKey?: string;
    /** Filter the results to pull requests deployed to a comma separated list of applications */
    applicationKey?: string;
    /** Filter results to pull requests with the given status. Options: `open`, `merged`, `closed`, `deployed`. */
    status?: string;
    /** Filter list of pull requests by title or author */
    query?: string;
    /** The number of pull requests to return. Default is 20. Maximum allowed is 100. */
    limit?: number;
    /** Expand properties in response. Options: `deployments`, `flagReferences`, `leadTime`. */
    expand?: string;
    /** Sort results. Requires the `environmentKey` to be set. Options: `leadTime` (asc) and `-leadTime` (desc). When query option is excluded, default sort is by created or merged date. */
    sort?: string;
    /** Unix timestamp in milliseconds. Default value is 7 days ago. */
    from?: string;
    /** Unix timestamp in milliseconds. Default value is now. */
    to?: string;
    /** Identifier used for pagination */
    after?: string;
    /** Identifier used for pagination */
    before?: string;
  }) => Promise<PullRequestCollectionRep>;

  /**
   * Get a list of repositories  ### Expanding the repository collection response  LaunchDarkly supports expanding the repository collection response to include additional fields.  To expand the response, append the `expand` query parameter and include the following:  * `projects` includes details on all of the LaunchDarkly projects associated with each repository  For example, use `?expand=projects` to include the `projects` field in the response. By default, this field is **not** included in the response. 
   */
  getInsightsRepositories: (input: {
    /** Expand properties in response. Options: `projects` */
    expand?: string;
  }) => Promise<InsightsRepositoryCollection>;

  /**
   * Associate repositories with projects
   */
  associateRepositoriesAndProjects: (input: {
    mappings: (InsightsRepositoryProject)[];
  }) => Promise<InsightsRepositoryProjectCollection>;

  /**
   * Remove repository project association
   */
  deleteRepositoryProject: (input: {
    /** The repository key */
    repositoryKey: string;
    /** The project key */
    projectKey: string;
  }) => Promise<undefined>;
};

export * from "./schemas.js";
