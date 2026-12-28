import type { ActionConnectionData, ActionConnectionDataUpdate, ActiveBillingDimensionsResponse, AllocationDataRequest, AllocationExposureScheduleResponse, AllocationResponse, ApiId, ApiKeyCreateData, ApiKeyResponse, ApiKeyUpdateData, ApiKeysResponse, ApiKeysSort, ApplicationKeyCreateData, ApplicationKeyResponse, ApplicationKeyUpdateData, ApplicationKeysSort, ApplicationSecurityWafCustomRuleCreateData, ApplicationSecurityWafCustomRuleListResponse, ApplicationSecurityWafCustomRuleResponse, ApplicationSecurityWafCustomRuleUpdateData, ApplicationSecurityWafExclusionFilterCreateData, ApplicationSecurityWafExclusionFilterResponse, ApplicationSecurityWafExclusionFilterUpdateData, ApplicationSecurityWafExclusionFiltersResponse, AppsSortField, ArbitraryCostUpsertRequestData, ArbitraryRuleResponse, ArbitraryRuleResponseArray, AssetType, AssignSeatsUserRequestData, AssignSeatsUserResponse, AttachCaseRequestData, AttachJiraIssueRequestData, Attachment, AttachmentArray, AuditLogsEventsResponse, AuditLogsQueryFilter, AuditLogsQueryOptions, AuditLogsQueryPageOptions, AuditLogsSort, AuthNMappingCreateData, AuthNMappingResourceType, AuthNMappingResponse, AuthNMappingUpdateData, AuthNMappingsResponse, AuthNMappingsSort, AwsAccountCreateRequestData, AwsAccountResponse, AwsAccountUpdateRequestData, AwsAccountsResponse, AwsCcmConfigRequestData, AwsCcmConfigResponse, AwsCloudAuthPersonaMappingCreateData, AwsCloudAuthPersonaMappingResponse, AwsCloudAuthPersonaMappingsResponse, AwsCurConfigPatchData, AwsCurConfigPostData, AwsCurConfigResponse, AwsCurConfigsResponse, AwsEventBridgeCreateRequestData, AwsEventBridgeCreateResponse, AwsEventBridgeDeleteRequestData, AwsEventBridgeDeleteResponse, AwsEventBridgeListResponse, AwsIntegrationIamPermissionsResponse, AwsLogsServicesResponse, AwsNamespacesResponse, AwsNewExternalIdResponse, AwsOnDemandCreateData, AwsOnDemandListResponse, AwsOnDemandResponse, AwsScanOptionsCreateData, AwsScanOptionsListResponse, AwsScanOptionsResponse, AwsScanOptionsUpdateData, AzureScanOptions, AzureScanOptionsArray, AzureScanOptionsData, AzureScanOptionsInputUpdateData, AzureUcConfigPairsResponse, AzureUcConfigPatchData, AzureUcConfigPostData, AzureUcConfigsResponse, BatchRowsQueryRequestData, BatchRowsQueryResponse, BatchUpsertRowsRequestData, BillingDimensionsMappingResponse, BranchCoverageSummaryRequestData, BudgetArray, BudgetValidationRequestData, BudgetValidationResponse, BudgetWithEntries, BudgetWithEntriesData, BulkDeleteAppsDatastoreItemsRequestData, BulkMuteFindingsRequestData, BulkMuteFindingsResponse, BulkPutAppsDatastoreItemsRequestData, CalculatedField, CancelDataDeletionResponseBody, CaseAssign, CaseComment, CaseCreate, CaseEmpty, CaseNotificationRuleCreate, CaseNotificationRuleResponse, CaseNotificationRuleUpdate, CaseNotificationRulesResponse, CaseResponse, CaseSortableField, CaseTypeCreate, CaseTypeResponse, CaseTypesResponse, CaseUpdateAttributes, CaseUpdateCustomAttribute, CaseUpdateDescription, CaseUpdatePriority, CaseUpdateStatus, CaseUpdateTitle, CasesResponse, ChangeRequestBranchCreateData, ChangeRequestCreateData, ChangeRequestDecisionUpdateData, ChangeRequestResponse, ChangeRequestUpdateData, ChangeRequestUpdateIncluded, CiAppCompute, CiAppCreatePipelineEventRequestDataSingleOrArray, CiAppPipelineEventsResponse, CiAppPipelinesAnalyticsAggregateResponse, CiAppPipelinesGroupBy, CiAppPipelinesQueryFilter, CiAppQueryOptions, CiAppQueryPageOptions, CiAppSort, CiAppTestEventsResponse, CiAppTestsAnalyticsAggregateResponse, CiAppTestsGroupBy, CiAppTestsQueryFilter, CloudAssetType, CloudConfigurationRuleComplianceSignalOptions, CloudWorkloadSecurityAgentPoliciesListResponse, CloudWorkloadSecurityAgentPolicyCreateData, CloudWorkloadSecurityAgentPolicyResponse, CloudWorkloadSecurityAgentPolicyUpdateData, CloudWorkloadSecurityAgentRuleCreateData, CloudWorkloadSecurityAgentRuleResponse, CloudWorkloadSecurityAgentRuleUpdateData, CloudWorkloadSecurityAgentRulesListResponse, CloudflareAccountCreateRequestData, CloudflareAccountResponse, CloudflareAccountUpdateRequestData, CloudflareAccountsResponse, CommitCoverageSummaryRequestData, ConfluentAccountCreateRequestData, ConfluentAccountResponse, ConfluentAccountUpdateRequestData, ConfluentAccountsResponse, ConfluentResourceRequestData, ConfluentResourceResponse, ConfluentResourcesResponse, ContainerImagesResponse, ContainersResponse, ContentEncoding, ConvertJobResultsToSignalsData, CostAggregationType, CostByOrgResponse, CoverageSummaryResponse, CreateActionConnectionResponse, CreateAppRequestData, CreateAppResponse, CreateAppsDatastoreRequestData, CreateAppsDatastoreResponse, CreateAttachmentRequestData, CreateCaseRequestData, CreateComponentRequestData, CreateConnectionRequestData, CreateCustomFrameworkResponse, CreateDataDeletionRequestBodyData, CreateDataDeletionResponseBody, CreateDegradationRequestData, CreateDeploymentGateParamsData, CreateDeploymentRuleParamsData, CreateEnvironmentData, CreateFeatureFlagData, CreateJiraIssueRequestData, CreateMaintenanceRequestData, CreateNotificationChannelData, CreateNotificationRuleParametersData, CreateOnCallNotificationRuleRequestData, CreateOpenApiResponse, CreateOrUpdateWidgetRequestData, CreatePageRequestData, CreatePageResponse, CreateRuleRequestData, CreateRuleResponse, CreateRulesetRequestData, CreateStatusPageRequestData, CreateTableRequestData, CreateTenancyConfigData, CreateUploadRequestData, CreateUploadResponse, CreateWorkflowResponse, CsmAgentsResponse, CsmCloudAccountsCoverageAnalysisResponse, CsmHostsAndContainersCoverageAnalysisResponse, CsmServerlessCoverageAnalysisResponse, CustomAttributeConfigCreate, CustomAttributeConfigResponse, CustomAttributeConfigsResponse, CustomCostsFileGetResponse, CustomCostsFileListResponse, CustomCostsFileUploadRequest, CustomCostsFileUploadResponse, CustomDestinationCreateRequestDefinition, CustomDestinationResponse, CustomDestinationUpdateRequestDefinition, CustomDestinationsResponse, CustomFrameworkData, CustomRuleRequestData, CustomRuleResponse, CustomRuleRevisionRequestData, CustomRuleRevisionResponse, CustomRuleRevisionsResponse, CustomRulesetRequestData, CustomRulesetResponse, DashboardListAddItemsResponse, DashboardListDeleteItemsResponse, DashboardListItemRequest, DashboardListItems, DashboardListUpdateItemsResponse, DatasetRequest, DatasetResponseMulti, DatasetResponseSingle, Datastore, DatastoreArray, Degradation, DegradationArray, DeleteAppResponse, DeleteAppsDatastoreItemRequestData, DeleteAppsDatastoreItemResponse, DeleteAppsDatastoreItemResponseArray, DeleteAppsRequestDataItems, DeleteAppsResponse, DeleteCustomFrameworkResponse, DeletedSuitesRequestDelete, DeletedSuitesResponse, DeletedTestsRequestDelete, DeletedTestsResponse, DeploymentGateResponse, DeploymentGateRulesResponse, DeploymentGatesEvaluationRequestData, DeploymentGatesEvaluationResponse, DeploymentGatesEvaluationResultResponse, DeploymentGatesListResponse, DeploymentRuleResponse, DetachCaseRequestData, DomainAllowlist, DomainAllowlistResponse, DoraDeploymentFetchResponse, DoraDeploymentPatchRequestData, DoraDeploymentRequestData, DoraDeploymentResponse, DoraDeploymentsListResponse, DoraFailureFetchResponse, DoraFailureRequestData, DoraFailureResponse, DoraFailuresListResponse, DoraListDeploymentsRequestData, DoraListFailuresRequestData, DowntimeCreateRequestData, DowntimeResponse, DowntimeUpdateRequestData, EntityResponseArray, EnvironmentResponse, EscalationPolicy, EscalationPolicyCreateRequestData, EscalationPolicyUpdateRequestData, EventCreateRequest, EventCreateResponsePayload, EventsListResponse, EventsQueryFilter, EventsQueryOptions, EventsRequestPage, EventsSort, FacetInfoRequestData, FacetInfoResponse, FastlyAccountCreateRequestData, FastlyAccountResponse, FastlyAccountUpdateRequestData, FastlyAccountsResponse, FastlyServiceData, FastlyServiceResponse, FastlyServicesResponse, FeatureFlagResponse, FindingCaseResponse, FindingCaseResponseArray, FindingEvaluation, FindingStatus, FindingVulnerabilityType, FlakyTestsSearchRequestData, FlakyTestsSearchResponse, FleetAgentInfoResponse, FleetAgentVersionsResponse, FleetAgentsResponse, FleetDeploymentConfigureCreate, FleetDeploymentPackageUpgradeCreate, FleetDeploymentResponse, FleetDeploymentsResponse, FleetScheduleCreate, FleetSchedulePatch, FleetScheduleResponse, FleetSchedulesResponse, GcpScanOptions, GcpScanOptionsArray, GcpScanOptionsData, GcpScanOptionsInputUpdateData, GcpUcConfigResponse, GcpUsageCostConfigPatchData, GcpUsageCostConfigPostData, GcpUsageCostConfigResponse, GcpUsageCostConfigsResponse, GcpstsDelegateAccountResponse, GcpstsServiceAccountData, GcpstsServiceAccountResponse, GcpstsServiceAccountUpdateRequestData, GcpstsServiceAccountsResponse, GetActionConnectionResponse, GetAppKeyRegistrationResponse, GetAppResponse, GetCustomFrameworkResponse, GetDataDeletionsResponseBody, GetDeviceResponse, GetFindingResponse, GetInterfacesResponse, GetIssueIncludeQueryParameterItem, GetMappingResponse, GetMultipleRulesetsRequestData, GetMultipleRulesetsResponse, GetResourceEvaluationFiltersResponse, GetRuleVersionHistoryResponse, GetSbomResponse, GetSuppressionVersionHistoryResponse, GetTeamMembershipsSort, GetWorkflowResponse, GlobalIncidentSettingsDataRequest, GlobalIncidentSettingsResponse, GlobalVariableJsonPatchRequestData, GlobalVariableResponse, GoogleChatAppNamedSpaceResponse, GoogleChatCreateOrganizationHandleRequestData, GoogleChatOrganizationHandleResponse, GoogleChatOrganizationHandleType, GoogleChatOrganizationHandlesResponse, GoogleChatUpdateOrganizationHandleRequestData, HamrOrgConnectionDataRequest, HamrOrgConnectionResponse, HourlyUsageResponse, HttpLog, IncidentCreateData, IncidentHandleDataRequest, IncidentHandleResponse, IncidentHandlesResponse, IncidentImpactCreateData, IncidentImpactRelatedObject, IncidentImpactResponse, IncidentImpactsResponse, IncidentImportRelatedObject, IncidentImportRequestData, IncidentImportResponse, IncidentIntegrationMetadataCreateData, IncidentIntegrationMetadataListResponse, IncidentIntegrationMetadataPatchData, IncidentIntegrationMetadataResponse, IncidentNotificationRule, IncidentNotificationRuleArray, IncidentNotificationRuleCreateData, IncidentNotificationRuleUpdateData, IncidentNotificationTemplate, IncidentNotificationTemplateArray, IncidentNotificationTemplateCreateData, IncidentNotificationTemplateUpdateData, IncidentRelatedObject, IncidentRelationshipData, IncidentResponse, IncidentSearchResponse, IncidentSearchSortOrder, IncidentServiceCreateData, IncidentServiceResponse, IncidentServiceUpdateData, IncidentServicesResponse, IncidentTeamCreateData, IncidentTeamResponse, IncidentTeamUpdateData, IncidentTeamsResponse, IncidentTodoCreateData, IncidentTodoListResponse, IncidentTodoPatchData, IncidentTodoResponse, IncidentTypeCreateData, IncidentTypeListResponse, IncidentTypePatchData, IncidentTypeResponse, IncidentUpdateData, IncidentUserDefinedFieldCreateData, IncidentUserDefinedFieldListResponse, IncidentUserDefinedFieldResponse, IncidentUserDefinedFieldUpdateData, IncidentsResponse, IncludeType, IntakePayloadAccepted, IpAllowlistData, IpAllowlistResponse, IssueResponse, IssueUpdateAssigneeRequestData, IssueUpdateStateRequestData, IssuesSearchRequestData, IssuesSearchResponse, ItemApiPayload, ItemApiPayloadArray, JiraAccountsResponse, JiraIssueCreateData, JiraIssueLinkData, JiraIssueTemplateCreateRequestData, JiraIssueTemplateResponse, JiraIssueTemplateUpdateRequestData, JiraIssueTemplatesResponse, JobCreateResponse, ListAllocationsResponse, ListApIsResponse, ListAppKeyRegistrationsResponse, ListApplicationKeysResponse, ListAppsResponse, ListAssetsSboMsResponse, ListConnectionsResponse, ListDevicesResponse, ListDowntimesResponse, ListEntityCatalogResponse, ListEnvironmentsResponse, ListFeatureFlagsResponse, ListFindingsResponse, ListIntegrationsResponse, ListInterfaceTagsResponse, ListInterfaceTagsResponseData, ListKindCatalogResponse, ListNotificationChannelsResponse, ListOnCallNotificationRulesResponse, ListPipelinesResponse, ListPowerpacksResponse, ListRelationCatalogResponse, ListRulesResponse, ListSecurityFindingsResponse, ListTagsResponse, ListTagsResponseData, ListTeamsInclude, ListTeamsSort, ListThreatHuntingJobsResponse, ListVulnerabilitiesResponse, ListVulnerableAssetsResponse, LlmObsDatasetDataRequest, LlmObsDatasetRecordsDataRequest, LlmObsDatasetRecordsListResponse, LlmObsDatasetRecordsMutationResponse, LlmObsDatasetRecordsUpdateDataRequest, LlmObsDatasetResponse, LlmObsDatasetUpdateDataRequest, LlmObsDatasetsResponse, LlmObsDeleteDatasetRecordsDataRequest, LlmObsDeleteDatasetsDataRequest, LlmObsDeleteExperimentsDataRequest, LlmObsDeleteProjectsDataRequest, LlmObsExperimentDataRequest, LlmObsExperimentEventsDataRequest, LlmObsExperimentResponse, LlmObsExperimentUpdateDataRequest, LlmObsExperimentsResponse, LlmObsProjectDataRequest, LlmObsProjectResponse, LlmObsProjectUpdateDataRequest, LlmObsProjectsResponse, LogsAggregateRequestPage, LogsAggregateResponse, LogsArchive, LogsArchiveCreateRequestDefinition, LogsArchiveOrder, LogsArchiveOrderDefinition, LogsArchives, LogsCompute, LogsGroupBy, LogsListRequestPage, LogsListResponse, LogsMetricCreateData, LogsMetricResponse, LogsMetricUpdateData, LogsMetricsResponse, LogsQueryFilter, LogsQueryOptions, LogsSort, LogsStorageTier, Maintenance, MaintenanceArray, MemberTeam, MetricAllTagsResponse, MetricAssetsResponse, MetricBulkTagConfigCreate, MetricBulkTagConfigDelete, MetricBulkTagConfigResponse, MetricContentEncoding, MetricEstimateResponse, MetricSeries, MetricSuggestedTagsAndAggregationsResponse, MetricTagCardinalitiesResponse, MetricTagConfigurationCreateData, MetricTagConfigurationMetricTypeCategory, MetricTagConfigurationResponse, MetricTagConfigurationUpdateData, MetricVolumesResponse, MetricsAndMetricTagConfigurationsResponse, MicrosoftTeamsGetChannelByNameResponse, MicrosoftTeamsTenantBasedHandleRequestData, MicrosoftTeamsTenantBasedHandleResponse, MicrosoftTeamsTenantBasedHandlesResponse, MicrosoftTeamsUpdateTenantBasedHandleRequestData, MicrosoftTeamsUpdateWorkflowsWebhookHandleRequestData, MicrosoftTeamsWorkflowsWebhookHandleRequestData, MicrosoftTeamsWorkflowsWebhookHandleResponse, MicrosoftTeamsWorkflowsWebhookHandlesResponse, MonitorConfigPolicyCreateData, MonitorConfigPolicyEditData, MonitorConfigPolicyListResponse, MonitorConfigPolicyResponse, MonitorDowntimeMatchResponse, MonitorNotificationRuleCreateRequestData, MonitorNotificationRuleListResponse, MonitorNotificationRuleResponse, MonitorNotificationRuleUpdateRequestData, MonitorUserTemplateCreateData, MonitorUserTemplateCreateResponse, MonitorUserTemplateListResponse, MonitorUserTemplateResponse, MonitorUserTemplateUpdateData, MonthlyCostAttributionResponse, NotebookCreateData, NotificationChannel, NotificationRule, NotificationRuleResponse, ObservabilityPipeline, ObservabilityPipelineData, ObservabilityPipelineSpecData, OktaAccount, OktaAccountResponse, OktaAccountUpdateRequestData, OktaAccountsResponse, OnCallNotificationRule, OnDemandConcurrencyCapResponse, OpsgenieServiceCreateData, OpsgenieServiceResponse, OpsgenieServiceUpdateData, OpsgenieServicesResponse, OrderDirection, OrgConfigGetResponse, OrgConfigListResponse, OrgConfigWrite, OrgConnectionCreate, OrgConnectionListResponse, OrgConnectionResponse, OrgConnectionUpdate, OutcomesBatchRequestData, OutcomesBatchResponse, OutcomesResponse, PartialApplicationKeyResponse, PatchAttachmentRequestData, PatchComponentRequestData, PatchDegradationRequestData, PatchMaintenanceRequestData, PatchNotificationRuleParametersData, PatchStatusPageRequestData, PatchTableRequestData, PermissionsResponse, Playlist, PlaylistArray, PlaylistData, PlaylistsSession, PlaylistsSessionArray, PostmortemAttachmentRequestData, PostmortemTemplateDataRequest, PostmortemTemplateResponse, PostmortemTemplatesResponse, PowerpackData, PowerpackResponse, ProcessSummariesResponse, ProductAnalyticsAnalyticsRequestData, ProductAnalyticsScalarResponse, ProductAnalyticsServerSideEventItemAccount, ProductAnalyticsServerSideEventItemApplication, ProductAnalyticsServerSideEventItemEvent, ProductAnalyticsServerSideEventItemSession, ProductAnalyticsServerSideEventItemType, ProductAnalyticsServerSideEventItemUsr, ProductAnalyticsTimeseriesResponse, ProjectCreate, ProjectRelationshipData, ProjectResponse, ProjectUpdate, ProjectedCostResponse, ProjectsResponse, PublishAppResponse, PutAppsDatastoreItemResponseArray, QueryAccountRequestData, QueryEventFilteredUsersRequestData, QueryResponse, QuerySortOrder, QueryUsersRequestData, RecommendationDocument, ReferenceTableSortType, RegisterAppKeyResponse, RelationIncludeType, RelationType, RelationshipToPermissionData, RelationshipToRoleData, RelationshipToUserData, ReorderRuleResourceData, ReorderRulesetResourceData, ResolveVulnerableSymbolsRequestData, ResolveVulnerableSymbolsResponse, RestrictionPolicy, RestrictionPolicyResponse, RestrictionQueryCreateData, RestrictionQueryListResponse, RestrictionQueryRolesResponse, RestrictionQueryUpdateData, RestrictionQueryWithRelationshipsResponse, RestrictionQueryWithoutRelationshipsResponse, RetentionFilterCreateData, RetentionFilterCreateResponse, RetentionFilterResponse, RetentionFilterUpdateData, RetentionFilterWithoutAttributes, RetentionFiltersResponse, RevertCustomRuleRevisionRequestData, RoleClone, RoleCreateData, RoleCreateResponse, RoleResponse, RoleTemplateArray, RoleUpdateData, RoleUpdateResponse, RolesResponse, RolesSort, RulesValidateQueryRequestData, RulesValidateQueryResponse, RulesetResp, RulesetRespArray, RumAnalyticsAggregateResponse, RumApplicationCreate, RumApplicationResponse, RumApplicationUpdate, RumApplicationsResponse, RumCompute, RumEventsResponse, RumGroupBy, RumMetricCreateData, RumMetricResponse, RumMetricUpdateData, RumMetricsResponse, RumQueryFilter, RumQueryOptions, RumQueryPageOptions, RumRetentionFilterCreateData, RumRetentionFilterResponse, RumRetentionFilterUpdateData, RumRetentionFiltersOrderData, RumRetentionFiltersOrderResponse, RumRetentionFiltersResponse, RumSort, RunThreatHuntingJobRequestData, SbomComponentLicenseType, SbomFormat, ScaRequestData, ScalarFormulaQueryResponse, ScalarFormulaRequest, ScannedAssetsMetadata, Schedule, ScheduleCreateRequestData, ScheduleUpdateRequestData, SearchIssuesIncludeQueryParameterItem, SeatUserDataArray, SecretRuleArray, SecurityEntityRiskScoresResponse, SecurityFilterCreateData, SecurityFilterResponse, SecurityFilterUpdateData, SecurityFiltersResponse, SecurityFindingsSearchRequestData, SecurityFindingsSort, SecurityMonitoringContentPackStatesResponse, SecurityMonitoringCriticalAssetCreateData, SecurityMonitoringCriticalAssetResponse, SecurityMonitoringCriticalAssetUpdateData, SecurityMonitoringCriticalAssetsResponse, SecurityMonitoringFilter, SecurityMonitoringListRulesResponse, SecurityMonitoringPaginatedSuppressionsResponse, SecurityMonitoringReferenceTable, SecurityMonitoringRuleBulkExportData, SecurityMonitoringRuleCase, SecurityMonitoringRuleConvertPayload, SecurityMonitoringRuleConvertResponse, SecurityMonitoringRuleCreatePayload, SecurityMonitoringRuleOptions, SecurityMonitoringRuleQuery, SecurityMonitoringRuleQueryPayload, SecurityMonitoringRuleResponse, SecurityMonitoringRuleSort, SecurityMonitoringRuleTestPayload, SecurityMonitoringRuleTestResponse, SecurityMonitoringRuleValidatePayload, SecurityMonitoringSchedulingOptions, SecurityMonitoringSignalAssigneeUpdateData, SecurityMonitoringSignalIncidentsUpdateData, SecurityMonitoringSignalListRequestFilter, SecurityMonitoringSignalListRequestPage, SecurityMonitoringSignalResponse, SecurityMonitoringSignalStateUpdateData, SecurityMonitoringSignalTriageUpdateResponse, SecurityMonitoringSignalsBulkAssigneeUpdateData, SecurityMonitoringSignalsBulkStateUpdateData, SecurityMonitoringSignalsBulkTriageUpdateResponse, SecurityMonitoringSignalsListResponse, SecurityMonitoringSignalsSort, SecurityMonitoringSuppressionCreateData, SecurityMonitoringSuppressionResponse, SecurityMonitoringSuppressionSort, SecurityMonitoringSuppressionUpdateData, SecurityMonitoringSuppressionsResponse, SecurityMonitoringThirdPartyRuleCase, SensitiveDataScannerCreateGroupResponse, SensitiveDataScannerCreateRuleResponse, SensitiveDataScannerGetConfigResponse, SensitiveDataScannerGroupCreate, SensitiveDataScannerGroupDeleteResponse, SensitiveDataScannerGroupUpdate, SensitiveDataScannerGroupUpdateResponse, SensitiveDataScannerMetaVersionOnly, SensitiveDataScannerReorderConfig, SensitiveDataScannerReorderGroupsResponse, SensitiveDataScannerRuleCreate, SensitiveDataScannerRuleDeleteResponse, SensitiveDataScannerRuleUpdate, SensitiveDataScannerRuleUpdateResponse, SensitiveDataScannerStandardPatternsResponseData, ServiceAccountCreateData, ServiceDefinitionCreateResponse, ServiceDefinitionGetResponse, ServiceDefinitionSchemaVersions, ServiceDefinitionsCreateRequest, ServiceDefinitionsListResponse, ServiceList, ServiceNowAssignmentGroupsResponse, ServiceNowBusinessServicesResponse, ServiceNowInstancesResponse, ServiceNowTemplateCreateRequestData, ServiceNowTemplateResponse, ServiceNowTemplateUpdateRequestData, ServiceNowTemplatesResponse, ServiceNowTicketCreateData, ServiceNowUsersResponse, SessionIdData, Shift, SingleAggregatedConnectionResponseArray, SingleAggregatedDnsResponseArray, SloReportCreateRequestData, SloReportPostResponse, SloReportStatusGetResponse, SloStatusResponse, Snapshot, SnapshotArray, SnapshotCreateRequestData, SnapshotUpdateRequestData, SortDirection, SpansAggregateData, SpansAggregateResponse, SpansListRequestData, SpansListResponse, SpansMetricCreateData, SpansMetricResponse, SpansMetricUpdateData, SpansMetricsResponse, SpansSort, StatusPage, StatusPageArray, StatusPagesComponent, StatusPagesComponentArray, SuiteCreateEdit, SuiteJsonPatchRequestData, SyntheticsApiMultistepParentTestsResponse, SyntheticsApiMultistepSubtestsResponse, SyntheticsFastTestResult, SyntheticsNetworkTestEdit, SyntheticsNetworkTestResponse, SyntheticsSuiteResponse, SyntheticsSuiteSearchResponse, SyntheticsTestFileCompleteMultipartUploadPart, SyntheticsTestFileDownloadResponse, SyntheticsTestFileMultipartPresignedUrlsPart, SyntheticsTestFileMultipartPresignedUrlsRequestBucketKeyPrefix, SyntheticsTestFileMultipartPresignedUrlsResponse, SyntheticsTestParentSuitesResponse, SyntheticsTestVersionHistoryResponse, SyntheticsTestVersionResponse, TableResultV2, TableResultV2Array, TableRowResourceArray, TableRowResourceIdentifier, TeamConnectionCreateData, TeamConnectionDeleteRequestDataItem, TeamConnectionsResponse, TeamCreate, TeamHierarchyLinkCreate, TeamHierarchyLinkResponse, TeamHierarchyLinksResponse, TeamLinkCreate, TeamLinkResponse, TeamLinksResponse, TeamNotificationRule, TeamNotificationRuleResponse, TeamNotificationRulesResponse, TeamOnCallResponders, TeamPermissionSettingResponse, TeamPermissionSettingUpdate, TeamPermissionSettingsResponse, TeamResponse, TeamRoutingRules, TeamRoutingRulesRequestData, TeamSyncAttributesSource, TeamSyncData, TeamSyncResponse, TeamUpdate, TeamsField, TeamsResponse, TenancyConfig, TenancyConfigList, TenancyProductsList, TestOptimizationDeleteServiceSettingsRequestData, TestOptimizationGetServiceSettingsRequestData, TestOptimizationServiceSettingsResponse, TestOptimizationUpdateServiceSettingsRequestData, ThreatHuntingJobResponse, TimelineResponse, TimeseriesFormulaQueryResponse, TimeseriesFormulaRequest, UcConfigPair, UnassignSeatsUserRequestData, UnpublishAppResponse, UpdateActionConnectionResponse, UpdateAppRequestData, UpdateAppResponse, UpdateAppsDatastoreItemRequestData, UpdateAppsDatastoreRequestData, UpdateConnectionRequestData, UpdateCustomFrameworkResponse, UpdateDeploymentGateParamsData, UpdateDeploymentRuleParamsData, UpdateEnvironmentData, UpdateFeatureFlagData, UpdateFlakyTestsRequestData, UpdateFlakyTestsResponse, UpdateOnCallNotificationRuleRequestData, UpdateOpenApiResponse, UpdateOutcomesAsyncRequestData, UpdateResourceEvaluationFiltersRequestData, UpdateResourceEvaluationFiltersResponse, UpdateRuleRequestData, UpdateRuleResponse, UpdateRulesetRequestData, UpdateTenancyConfigData, UpdateWorkflowResponse, UpsertCatalogEntityRequest, UpsertCatalogEntityResponse, UpsertCatalogKindRequest, UpsertCatalogKindResponse, UsageApplicationSecurityMonitoringResponse, UsageAttributionTypesResponse, UsageLambdaTracedInvocationsResponse, UsageObservabilityPipelinesResponse, UserCreateData, UserInvitationData, UserInvitationResponse, UserInvitationsResponse, UserResponse, UserTeamCreate, UserTeamResponse, UserTeamUpdate, UserTeamsResponse, UserUpdateData, UsersResponse, V2EventResponse, ValidationResponse, ViewershipHistorySessionArray, VulnerabilityEcosystem, VulnerabilitySeverity, VulnerabilityStatus, VulnerabilityTool, VulnerabilityType, Watch, WatchData, WatcherArray, WidgetExperienceType, WidgetListResponse, WidgetResponse, WidgetType, WorkflowData, WorkflowDataUpdate, WorkflowInstanceCreateMeta, WorkflowInstanceCreateResponse, WorkflowListInstancesResponse, WorklflowCancelInstanceResponse, WorklflowGetInstanceResponse } from "./schemas.js";

export type DatadogClient = {
  /**
   * Retrieve a list of all available Datadog Agent versions.  This endpoint returns the available Agent versions that can be deployed to your fleet. These versions are used when creating deployments or configuring schedules for automated Agent upgrades.
   */
  listFleetAgentVersions: () => Promise<FleetAgentVersionsResponse>;

  /**
   * Retrieve a paginated list of all Datadog Agents. This endpoint returns a paginated list of all Datadog Agents with support for pagination, sorting, and filtering. Use the `page_number` and `page_size` query parameters to paginate through results.
   */
  listFleetAgents: (input: {
    /** Page number for pagination (starts at 0). */
    page_number?: number;
    /** Number of results per page (must be greater than 0 and less than or equal to 100). */
    page_size?: number;
    /** Attribute to sort by. */
    sort_attribute?: string;
    /** Sort order (true for descending, false for ascending). */
    sort_descending?: boolean;
    /** Comma-separated list of tags to filter agents. */
    tags?: string;
    /** Filter string for narrowing down agent results. */
    filter?: string;
  }) => Promise<FleetAgentsResponse>;

  /**
   * Retrieve detailed information about a specific Datadog Agent. This endpoint returns comprehensive information about an agent including: - Agent details and metadata - Configured integrations organized by status (working, warning, error, missing) - Detected integrations - Configuration files and layers
   */
  getFleetAgentInfo: (input: {
    /** The unique identifier (agent key) for the Datadog Agent. */
    agent_key: string;
  }) => Promise<FleetAgentInfoResponse>;

  /**
   * Retrieve a list of all deployments for fleet automation. Use the `page_size` and `page_offset` parameters to paginate results.
   */
  listFleetDeployments: (input: {
    /** Number of deployments to return per page. Maximum value is 100. */
    page_size?: number;
    /** Index of the first deployment to return. Use this with `page_size` to paginate through results. */
    page_offset?: number;
  }) => Promise<FleetDeploymentsResponse>;

  /**
   * Create a new deployment to apply configuration changes to a fleet of hosts matching the specified filter query.  This endpoint supports two types of configuration operations: - `merge-patch`: Merges the provided patch data with the existing configuration file,   creating the file if it doesn't exist - `delete`: Removes the specified configuration file from the target hosts  The deployment is created and started automatically. You can specify multiple configuration operations that will be executed in order on each target host. Use the filter query to target specific hosts using the Datadog query syntax.
   */
  createFleetDeploymentConfigure: (input: {
    data: FleetDeploymentConfigureCreate;
  }) => Promise<FleetDeploymentResponse>;

  /**
   * Create and immediately start a new package upgrade on hosts matching the specified filter query.  This endpoint allows you to upgrade the Datadog Agent to a specific version on hosts matching the specified filter query.  The deployment is created and started automatically. The system will: 1. Identify all hosts matching the filter query 2. Validate that the specified version is available 3. Begin rolling out the package upgrade to the target hosts
   */
  createFleetDeploymentUpgrade: (input: {
    data: FleetDeploymentPackageUpgradeCreate;
  }) => Promise<FleetDeploymentResponse>;

  /**
   * Retrieve detailed information about a specific deployment using its unique identifier. This endpoint returns comprehensive information about a deployment, including: - Deployment metadata (ID, type, filter query) - Total number of target hosts - Current high-level status (pending, running, succeeded, failed) - Estimated completion time - Configuration operations that were or are being applied - Detailed host list: A paginated array of hosts included in this deployment with individual   host status, current package versions, and any errors  The host list provides visibility into the per-host execution status, allowing you to: - Monitor which hosts have completed successfully - Identify hosts that are still in progress - Investigate failures on specific hosts - View current package versions installed on each host (including initial, target, and current   versions for each package)  Pagination: Use the `limit` and `page` query parameters to paginate through hosts. The response includes pagination metadata in the `meta.hosts` field with information about the current page, total pages, and total host count. The default page size is 50 hosts, with a maximum of 100.
   */
  getFleetDeployment: (input: {
    /** The unique identifier of the deployment to retrieve. */
    deployment_id: string;
    /** Maximum number of hosts to return per page. Default is 50, maximum is 100. */
    limit?: number;
    /** Page index for pagination (zero-based). Use this to retrieve subsequent pages of hosts. */
    page?: number;
  }) => Promise<FleetDeploymentResponse>;

  /**
   * Cancel an active deployment and stop all pending operations. When you cancel a deployment: - All pending operations on hosts that haven't started yet are stopped - Operations currently in progress on hosts may complete or be interrupted, depending on their current state - Configuration changes or package upgrades already applied to hosts are not rolled back  After cancellation, you can view the final state of the deployment using the GET endpoint to see which hosts were successfully updated before the cancellation.
   */
  cancelFleetDeployment: (input: {
    /** The unique identifier of the deployment to cancel. */
    deployment_id: string;
  }) => Promise<undefined>;

  /**
   * Retrieve a list of all schedules for automated fleet deployments.  Schedules allow you to automate package upgrades by defining maintenance windows and recurrence rules. Each schedule automatically creates deployments based on its configuration.
   */
  listFleetSchedules: () => Promise<FleetSchedulesResponse>;

  /**
   * Create a new schedule for automated package upgrades.  Schedules define when and how often to automatically deploy package upgrades to a fleet of hosts. Each schedule includes: - A filter query to select target hosts - A recurrence rule defining maintenance windows - A version strategy (e.g., always latest, or N versions behind latest)  When the schedule triggers during a maintenance window, it automatically creates a deployment that upgrades the Datadog Agent to the specified version on all matching hosts.
   */
  createFleetSchedule: (input: {
    data: FleetScheduleCreate;
  }) => Promise<FleetScheduleResponse>;

  /**
   * Retrieve detailed information about a specific schedule using its unique identifier.  This endpoint returns comprehensive information about a schedule, including: - Schedule metadata (ID, name, creation/update timestamps) - Filter query for selecting target hosts - Recurrence rule defining when deployments are triggered - Version strategy for package upgrades - Current status (active or inactive)
   */
  getFleetSchedule: (input: {
    /** The unique identifier of the schedule to retrieve. */
    id: string;
  }) => Promise<FleetScheduleResponse>;

  /**
   * Partially update a schedule by providing only the fields you want to change.  This endpoint allows you to modify specific attributes of a schedule without affecting other fields. Common use cases include: - Changing the schedule status between active and inactive - Updating the maintenance window times - Modifying the filter query to target different hosts - Adjusting the version strategy  Only include the fields you want to update in the request body. All fields are optional in a PATCH request.
   */
  updateFleetSchedule: (input: {
    data: FleetSchedulePatch;
    /** The unique identifier of the schedule to update. */
    id: string;
  }) => Promise<FleetScheduleResponse>;

  /**
   * Delete a schedule permanently.  When you delete a schedule: - The schedule is permanently removed and will no longer create deployments - Any deployments already created by this schedule are not affected - This action cannot be undone  If you want to temporarily stop a schedule from creating deployments, consider updating its status to "inactive" instead of deleting it.
   */
  deleteFleetSchedule: (input: {
    /** The unique identifier of the schedule to delete. */
    id: string;
  }) => Promise<undefined>;

  /**
   * Manually trigger a schedule to immediately create and start a deployment.  This endpoint allows you to manually initiate a deployment using the schedule's configuration, without waiting for the next scheduled maintenance window. This is useful for: - Testing a schedule before it runs automatically - Performing an emergency update outside the regular maintenance window - Creating an ad-hoc deployment with the same settings as a schedule  The deployment is created immediately with: - The same filter query as the schedule - The package version determined by the schedule's version strategy - All matching hosts as targets  The manually triggered deployment is independent of the schedule and does not affect the schedule's normal recurrence pattern.
   */
  triggerFleetSchedule: (input: {
    /** The unique identifier of the schedule to trigger. */
    id: string;
  }) => Promise<FleetDeploymentResponse>;

  /**
   * Lists all datastores for the organization.
   */
  listDatastores: () => Promise<DatastoreArray>;

  /**
   * Creates a new datastore.
   */
  createDatastore: (input: {
    data?: CreateAppsDatastoreRequestData;
  }) => Promise<CreateAppsDatastoreResponse>;

  /**
   * Retrieves a specific datastore by its ID.
   */
  getDatastore: (input: {
    /** The unique identifier of the datastore to retrieve. */
    datastore_id: string;
  }) => Promise<Datastore>;

  /**
   * Updates an existing datastore's attributes.
   */
  updateDatastore: (input: {
    data?: UpdateAppsDatastoreRequestData;
    /** The unique identifier of the datastore to retrieve. */
    datastore_id: string;
  }) => Promise<Datastore>;

  /**
   * Deletes a datastore by its unique identifier.
   */
  deleteDatastore: (input: {
    /** The unique identifier of the datastore to retrieve. */
    datastore_id: string;
  }) => Promise<undefined>;

  /**
   * Lists items from a datastore. You can filter the results by specifying either an item key or a filter query parameter, but not both at the same time. Supports server-side pagination for large datasets.
   */
  listDatastoreItems: (input: {
    /** The unique identifier of the datastore to retrieve. */
    datastore_id: string;
    /** Optional query filter to search items using the [logs search syntax](https://docs.datadoghq.com/logs/explorer/search_syntax/). */
    filter?: string;
    /** Optional primary key value to retrieve a specific item. Cannot be used together with the filter parameter. */
    item_key?: string;
    /** Optional field to limit the number of items to return per page for pagination. Up to 100 items can be returned per page. */
    "page[limit]"?: number;
    /** Optional field to offset the number of items to skip from the beginning of the result set for pagination. */
    "page[offset]"?: number;
    /** Optional field to sort results by. Prefix with '-' for descending order (e.g., '-created_at'). */
    sort?: string;
  }) => Promise<ItemApiPayloadArray>;

  /**
   * Partially updates an item in a datastore by its key.
   */
  updateDatastoreItem: (input: {
    data?: UpdateAppsDatastoreItemRequestData;
    /** The unique identifier of the datastore to retrieve. */
    datastore_id: string;
  }) => Promise<ItemApiPayload>;

  /**
   * Deletes an item from a datastore by its key.
   */
  deleteDatastoreItem: (input: {
    data?: DeleteAppsDatastoreItemRequestData;
    /** The unique identifier of the datastore to retrieve. */
    datastore_id: string;
  }) => Promise<DeleteAppsDatastoreItemResponse>;

  /**
   * Creates or replaces multiple items in a datastore by their keys in a single operation.
   */
  bulkWriteDatastoreItems: (input: {
    data?: BulkPutAppsDatastoreItemsRequestData;
    /** The unique identifier of the datastore to retrieve. */
    datastore_id: string;
  }) => Promise<PutAppsDatastoreItemResponseArray>;

  /**
   * Deletes multiple items from a datastore by their keys in a single operation.
   */
  bulkDeleteDatastoreItems: (input: {
    data?: BulkDeleteAppsDatastoreItemsRequestData;
    /** The ID of the datastore. */
    datastore_id: string;
  }) => Promise<DeleteAppsDatastoreItemResponseArray>;

  /**
   * List App Key Registrations
   */
  listAppKeyRegistrations: (input: {
    /** The number of App Key Registrations to return per page. */
    "page[size]"?: number;
    /** The page number to return. */
    "page[number]"?: number;
  }) => Promise<ListAppKeyRegistrationsResponse>;

  /**
   * Get an existing App Key Registration
   */
  getAppKeyRegistration: (input: {
    /** The ID of the app key */
    app_key_id: string;
  }) => Promise<GetAppKeyRegistrationResponse>;

  /**
   * Register a new App Key
   */
  registerAppKey: (input: {
    /** The ID of the app key */
    app_key_id: string;
  }) => Promise<RegisterAppKeyResponse>;

  /**
   * Unregister an App Key
   */
  unregisterAppKey: (input: {
    /** The ID of the app key */
    app_key_id: string;
  }) => Promise<undefined>;

  /**
   * Create a new Action Connection. This API requires a [registered application key](https://docs.datadoghq.com/api/latest/action-connection/#register-a-new-app-key).
   */
  createActionConnection: (input: {
    data: ActionConnectionData;
  }) => Promise<CreateActionConnectionResponse>;

  /**
   * Get an existing Action Connection. This API requires a [registered application key](https://docs.datadoghq.com/api/latest/action-connection/#register-a-new-app-key).
   */
  getActionConnection: (input: {
    /** The ID of the action connection */
    connection_id: string;
  }) => Promise<GetActionConnectionResponse>;

  /**
   * Update an existing Action Connection. This API requires a [registered application key](https://docs.datadoghq.com/api/latest/action-connection/#register-a-new-app-key).
   */
  updateActionConnection: (input: {
    data: ActionConnectionDataUpdate;
    /** The ID of the action connection */
    connection_id: string;
  }) => Promise<UpdateActionConnectionResponse>;

  /**
   * Delete an existing Action Connection. This API requires a [registered application key](https://docs.datadoghq.com/api/latest/action-connection/#register-a-new-app-key). Alternatively, you can configure these permissions [in the UI](https://docs.datadoghq.com/account_management/api-app-keys/#actions-api-access).
   */
  deleteActionConnection: (input: {
    /** The ID of the action connection */
    connection_id: string;
  }) => Promise<undefined>;

  /**
   * Fetches the scan options configured for AWS accounts.
   */
  listAwsScanOptions: () => Promise<AwsScanOptionsListResponse>;

  /**
   * Activate Agentless scan options for an AWS account.
   */
  createAwsScanOptions: (input: {
    data: AwsScanOptionsCreateData;
  }) => Promise<AwsScanOptionsResponse>;

  /**
   * Fetches the Agentless scan options for an activated account.
   */
  getAwsScanOptions: (input: {
    /** The ID of an AWS account. */
    account_id: string;
  }) => Promise<AwsScanOptionsResponse>;

  /**
   * Update the Agentless scan options for an activated account.
   */
  updateAwsScanOptions: (input: {
    data: AwsScanOptionsUpdateData;
    /** The ID of an AWS account. */
    account_id: string;
  }) => Promise<undefined>;

  /**
   * Delete Agentless scan options for an AWS account.
   */
  deleteAwsScanOptions: (input: {
    /** The ID of an AWS account. */
    account_id: string;
  }) => Promise<undefined>;

  /**
   * Fetches the scan options configured for Azure accounts.
   */
  listAzureScanOptions: () => Promise<AzureScanOptionsArray>;

  /**
   * Activate Agentless scan options for an Azure subscription.
   */
  createAzureScanOptions: (input: {
    data?: AzureScanOptionsData;
  }) => Promise<AzureScanOptions>;

  /**
   * Fetches the Agentless scan options for an activated subscription.
   */
  getAzureScanOptions: (input: {
    /** The Azure subscription ID. */
    subscription_id: string;
  }) => Promise<AzureScanOptions>;

  /**
   * Update the Agentless scan options for an activated subscription.
   */
  updateAzureScanOptions: (input: {
    data?: AzureScanOptionsInputUpdateData;
    /** The Azure subscription ID. */
    subscription_id: string;
  }) => Promise<AzureScanOptions>;

  /**
   * Delete Agentless scan options for an Azure subscription.
   */
  deleteAzureScanOptions: (input: {
    /** The Azure subscription ID. */
    subscription_id: string;
  }) => Promise<undefined>;

  /**
   * Fetches the scan options configured for all GCP projects.
   */
  listGcpScanOptions: () => Promise<GcpScanOptionsArray>;

  /**
   * Activate Agentless scan options for a GCP project.
   */
  createGcpScanOptions: (input: {
    data?: GcpScanOptionsData;
  }) => Promise<GcpScanOptions>;

  /**
   * Fetches the Agentless scan options for an activated GCP project.
   */
  getGcpScanOptions: (input: {
    /** The GCP project ID. */
    project_id: string;
  }) => Promise<GcpScanOptions>;

  /**
   * Update the Agentless scan options for an activated GCP project.
   */
  updateGcpScanOptions: (input: {
    data?: GcpScanOptionsInputUpdateData;
    /** The GCP project ID. */
    project_id: string;
  }) => Promise<GcpScanOptions>;

  /**
   * Delete Agentless scan options for a GCP project.
   */
  deleteGcpScanOptions: (input: {
    /** The GCP project ID. */
    project_id: string;
  }) => Promise<undefined>;

  /**
   * Fetches the most recent 1000 AWS on demand tasks.
   */
  listAwsOnDemandTasks: () => Promise<AwsOnDemandListResponse>;

  /**
   * Trigger the scan of an AWS resource with a high priority. Agentless scanning must be activated for the AWS account containing the resource to scan.
   */
  createAwsOnDemandTask: (input: {
    data: AwsOnDemandCreateData;
  }) => Promise<AwsOnDemandResponse>;

  /**
   * Fetch the data of a specific on demand task.
   */
  getAwsOnDemandTask: (input: {
    /** The UUID of the task. */
    task_id: string;
  }) => Promise<AwsOnDemandResponse>;

  /**
   * List all API keys available for your account.
   */
  listApiKeys: (input: {
    /** Size for a given page. The maximum allowed value is 100. */
    "page[size]"?: number;
    /** Specific page number to return. */
    "page[number]"?: number;
    sort?: ApiKeysSort;
    /** Filter API keys by the specified string. */
    filter?: string;
    /** Only include API keys created on or after the specified date. */
    "filter[created_at][start]"?: string;
    /** Only include API keys created on or before the specified date. */
    "filter[created_at][end]"?: string;
    /** Only include API keys modified on or after the specified date. */
    "filter[modified_at][start]"?: string;
    /** Only include API keys modified on or before the specified date. */
    "filter[modified_at][end]"?: string;
    /** Comma separated list of resource paths for related resources to include in the response. Supported resource paths are `created_by` and `modified_by`. */
    include?: string;
    /** Filter API keys by remote config read enabled status. */
    "filter[remote_config_read_enabled]"?: boolean;
    /** Filter API keys by category. */
    "filter[category]"?: string;
  }) => Promise<ApiKeysResponse>;

  /**
   * Create an API key.
   */
  createApiKey: (input: {
    data: ApiKeyCreateData;
  }) => Promise<ApiKeyResponse>;

  /**
   * Get an API key.
   */
  getApiKey: (input: {
    /** The ID of the API key. */
    api_key_id: string;
    /** Comma separated list of resource paths for related resources to include in the response. Supported resource paths are `created_by` and `modified_by`. */
    include?: string;
  }) => Promise<ApiKeyResponse>;

  /**
   * Update an API key.
   */
  updateApiKey: (input: {
    data: ApiKeyUpdateData;
    /** The ID of the API key. */
    api_key_id: string;
  }) => Promise<ApiKeyResponse>;

  /**
   * Delete an API key.
   */
  deleteApiKey: (input: {
    /** The ID of the API key. */
    api_key_id: string;
  }) => Promise<undefined>;

  /**
   * List APIs and their IDs.
   */
  listApIs: (input: {
    /** Filter APIs by name */
    query?: string;
    /** Number of items per page. */
    "page[limit]"?: number;
    /** Offset for pagination. */
    "page[offset]"?: number;
  }) => Promise<ListApIsResponse>;

  /**
   * Delete a specific API by ID.
   */
  deleteOpenApi: (input: {
    id: ApiId;
  }) => Promise<undefined>;

  /**
   * Retrieve information about a specific API in [OpenAPI](https://spec.openapis.org/oas/latest.html) format file.
   */
  getOpenApi: (input: {
    id: ApiId;
  }) => Promise<string>;

  /**
   * Update information about a specific API. The given content will replace all API content of the given ID. The ID is returned by the create API, or can be found in the URL in the API catalog UI.
   */
  updateOpenApi: (input: {
    /** Binary `OpenAPI` spec file */
    openapi_spec_file?: string;
    id: ApiId;
  }) => Promise<UpdateOpenApiResponse>;

  /**
   * Create a new API from the [OpenAPI](https://spec.openapis.org/oas/latest.html) specification given. See the [API Catalog documentation](https://docs.datadoghq.com/api_catalog/add_metadata/) for additional information about the possible metadata. It returns the created API ID.
   */
  createOpenApi: (input: {
    /** Binary `OpenAPI` spec file */
    openapi_spec_file?: string;
  }) => Promise<CreateOpenApiResponse>;

  /**
   * Get the list of configured span-based metrics with their definitions.
   */
  listSpansMetrics: () => Promise<SpansMetricsResponse>;

  /**
   * Create a metric based on your ingested spans in your organization. Returns the span-based metric object from the request body when the request is successful.
   */
  createSpansMetric: (input: {
    data: SpansMetricCreateData;
  }) => Promise<SpansMetricResponse>;

  /**
   * Get a specific span-based metric from your organization.
   */
  getSpansMetric: (input: {
    /** The name of the span-based metric. */
    metric_id: string;
  }) => Promise<SpansMetricResponse>;

  /**
   * Update a specific span-based metric from your organization. Returns the span-based metric object from the request body when the request is successful.
   */
  updateSpansMetric: (input: {
    data: SpansMetricUpdateData;
    /** The name of the span-based metric. */
    metric_id: string;
  }) => Promise<SpansMetricResponse>;

  /**
   * Delete a specific span-based metric from your organization.
   */
  deleteSpansMetric: (input: {
    /** The name of the span-based metric. */
    metric_id: string;
  }) => Promise<undefined>;

  /**
   * Get the list of APM retention filters.
   */
  listApmRetentionFilters: () => Promise<RetentionFiltersResponse>;

  /**
   * Create a retention filter to index spans in your organization. Returns the retention filter definition when the request is successful.  Default filters with types spans-errors-sampling-processor and spans-appsec-sampling-processor cannot be created.
   */
  createApmRetentionFilter: (input: {
    data: RetentionFilterCreateData;
  }) => Promise<RetentionFilterCreateResponse>;

  /**
   * Re-order the execution order of retention filters.
   */
  reorderApmRetentionFilters: (input: {
    /** A list of retention filters objects. */
    data: (RetentionFilterWithoutAttributes)[];
  }) => Promise<undefined>;

  /**
   * Get an APM retention filter.
   */
  getApmRetentionFilter: (input: {
    /** The ID of the retention filter. */
    filter_id: string;
  }) => Promise<RetentionFilterResponse>;

  /**
   * Update a retention filter from your organization.  Default filters (filters with types spans-errors-sampling-processor and spans-appsec-sampling-processor) cannot be renamed or removed.
   */
  updateApmRetentionFilter: (input: {
    data: RetentionFilterUpdateData;
    /** The ID of the retention filter. */
    filter_id: string;
  }) => Promise<RetentionFilterResponse>;

  /**
   * Delete a specific retention filter from your organization.  Default filters with types spans-errors-sampling-processor and spans-appsec-sampling-processor cannot be deleted.
   */
  deleteApmRetentionFilter: (input: {
    /** The ID of the retention filter. */
    filter_id: string;
  }) => Promise<undefined>;

  /**
   * Get service list
   */
  getServiceList: (input: {
    /** Filter services by environment. Can be set to `*` to return all services across all environments. */
    "filter[env]": string;
  }) => Promise<ServiceList>;

  /**
   * List all apps, with optional filters and sorting. This endpoint is paginated. Only basic app information such as the app ID, name, and description is returned by this endpoint. This API requires a [registered application key](https://docs.datadoghq.com/api/latest/action-connection/#register-a-new-app-key). Alternatively, you can configure these permissions [in the UI](https://docs.datadoghq.com/account_management/api-app-keys/#actions-api-access).
   */
  listApps: (input: {
    /** The number of apps to return per page. */
    limit?: number;
    /** The page number to return. */
    page?: number;
    /** Filter apps by the app creator. Usually the user's email. */
    "filter[user_name]"?: string;
    /** Filter apps by the app creator's UUID. */
    "filter[user_uuid]"?: string;
    /** Filter by app name. */
    "filter[name]"?: string;
    /** Filter apps by the app name or the app creator. */
    "filter[query]"?: string;
    /** Filter apps by whether they are published. */
    "filter[deployed]"?: boolean;
    /** Filter apps by tags. */
    "filter[tags]"?: string;
    /** Filter apps by whether you have added them to your favorites. */
    "filter[favorite]"?: boolean;
    /** Filter apps by whether they are enabled for self-service. */
    "filter[self_service]"?: boolean;
    /** The fields and direction to sort apps by. */
    sort?: (AppsSortField)[];
  }) => Promise<ListAppsResponse>;

  /**
   * Create a new app, returning the app ID. This API requires a [registered application key](https://docs.datadoghq.com/api/latest/action-connection/#register-a-new-app-key). Alternatively, you can configure these permissions [in the UI](https://docs.datadoghq.com/account_management/api-app-keys/#actions-api-access).
   */
  createApp: (input: {
    data?: CreateAppRequestData;
  }) => Promise<CreateAppResponse>;

  /**
   * Delete multiple apps in a single request from a list of app IDs. This API requires a [registered application key](https://docs.datadoghq.com/api/latest/action-connection/#register-a-new-app-key). Alternatively, you can configure these permissions [in the UI](https://docs.datadoghq.com/account_management/api-app-keys/#actions-api-access).
   */
  deleteApps: (input: {
    /** An array of objects containing the IDs of the apps to delete. */
    data?: (DeleteAppsRequestDataItems)[];
  }) => Promise<DeleteAppsResponse>;

  /**
   * Get the full definition of an app. This API requires a [registered application key](https://docs.datadoghq.com/api/latest/action-connection/#register-a-new-app-key). Alternatively, you can configure these permissions [in the UI](https://docs.datadoghq.com/account_management/api-app-keys/#actions-api-access).
   */
  getApp: (input: {
    /** The ID of the app to retrieve. */
    app_id: string;
    /** The version number of the app to retrieve. If not specified, the latest version is returned. Version numbers start at 1 and increment with each update. The special values `latest` and `deployed` can be used to retrieve the latest version or the published version, respectively. */
    version?: string;
  }) => Promise<GetAppResponse>;

  /**
   * Update an existing app. This creates a new version of the app. This API requires a [registered application key](https://docs.datadoghq.com/api/latest/action-connection/#register-a-new-app-key). Alternatively, you can configure these permissions [in the UI](https://docs.datadoghq.com/account_management/api-app-keys/#actions-api-access).
   */
  updateApp: (input: {
    data?: UpdateAppRequestData;
    /** The ID of the app to update. */
    app_id: string;
  }) => Promise<UpdateAppResponse>;

  /**
   * Delete a single app. This API requires a [registered application key](https://docs.datadoghq.com/api/latest/action-connection/#register-a-new-app-key). Alternatively, you can configure these permissions [in the UI](https://docs.datadoghq.com/account_management/api-app-keys/#actions-api-access).
   */
  deleteApp: (input: {
    /** The ID of the app to delete. */
    app_id: string;
  }) => Promise<DeleteAppResponse>;

  /**
   * Publish an app for use by other users. To ensure the app is accessible to the correct users, you also need to set a [Restriction Policy](https://docs.datadoghq.com/api/latest/restriction-policies/) on the app if a policy does not yet exist. This API requires a [registered application key](https://docs.datadoghq.com/api/latest/action-connection/#register-a-new-app-key). Alternatively, you can configure these permissions [in the UI](https://docs.datadoghq.com/account_management/api-app-keys/#actions-api-access).
   */
  publishApp: (input: {
    /** The ID of the app to publish. */
    app_id: string;
  }) => Promise<PublishAppResponse>;

  /**
   * Unpublish an app, removing the live version of the app. Unpublishing creates a new instance of a `deployment` object on the app, with a nil `app_version_id` (`00000000-0000-0000-0000-000000000000`). The app can still be updated and published again in the future. This API requires a [registered application key](https://docs.datadoghq.com/api/latest/action-connection/#register-a-new-app-key). Alternatively, you can configure these permissions [in the UI](https://docs.datadoghq.com/account_management/api-app-keys/#actions-api-access).
   */
  unpublishApp: (input: {
    /** The ID of the app to unpublish. */
    app_id: string;
  }) => Promise<UnpublishAppResponse>;

  /**
   * List all application keys available for your org
   */
  listApplicationKeys: (input: {
    /** Size for a given page. The maximum allowed value is 100. */
    "page[size]"?: number;
    /** Specific page number to return. */
    "page[number]"?: number;
    sort?: ApplicationKeysSort;
    /** Filter application keys by the specified string. */
    filter?: string;
    /** Only include application keys created on or after the specified date. */
    "filter[created_at][start]"?: string;
    /** Only include application keys created on or before the specified date. */
    "filter[created_at][end]"?: string;
    /** Resource path for related resources to include in the response. Only `owned_by` is supported. */
    include?: string;
  }) => Promise<ListApplicationKeysResponse>;

  /**
   * Get an application key for your org.
   */
  getApplicationKey: (input: {
    /** The ID of the application key. */
    app_key_id: string;
    /** Resource path for related resources to include in the response. Only `owned_by` is supported. */
    include?: string;
  }) => Promise<ApplicationKeyResponse>;

  /**
   * Edit an application key
   */
  updateApplicationKey: (input: {
    data: ApplicationKeyUpdateData;
    /** The ID of the application key. */
    app_key_id: string;
  }) => Promise<ApplicationKeyResponse>;

  /**
   * Delete an application key
   */
  deleteApplicationKey: (input: {
    /** The ID of the application key. */
    app_key_id: string;
  }) => Promise<undefined>;

  /**
   * List endpoint returns events that match a Audit Logs search query. [Results are paginated][1].  Use this endpoint to see your latest Audit Logs events.  [1]: https://docs.datadoghq.com/logs/guide/collect-multiple-logs-with-pagination
   */
  listAuditLogs: (input: {
    /** Search query following Audit Logs syntax. */
    "filter[query]"?: string;
    /** Minimum timestamp for requested events. */
    "filter[from]"?: string;
    /** Maximum timestamp for requested events. */
    "filter[to]"?: string;
    sort?: AuditLogsSort;
    /** List following results with a cursor provided in the previous query. */
    "page[cursor]"?: string;
    /** Maximum number of events in the response. */
    "page[limit]"?: number;
  }) => Promise<AuditLogsEventsResponse>;

  /**
   * List endpoint returns Audit Logs events that match an Audit search query. [Results are paginated][1].  Use this endpoint to build complex Audit Logs events filtering and search.  [1]: https://docs.datadoghq.com/logs/guide/collect-multiple-logs-with-pagination
   */
  searchAuditLogs: (input: {
    filter?: AuditLogsQueryFilter;
    options?: AuditLogsQueryOptions;
    page?: AuditLogsQueryPageOptions;
    sort?: AuditLogsSort;
  }) => Promise<AuditLogsEventsResponse>;

  /**
   * List all AuthN Mappings in the org.
   */
  listAuthNMappings: (input: {
    /** Size for a given page. The maximum allowed value is 100. */
    "page[size]"?: number;
    /** Specific page number to return. */
    "page[number]"?: number;
    sort?: AuthNMappingsSort;
    /** Filter all mappings by the given string. */
    filter?: string;
    resource_type?: AuthNMappingResourceType;
  }) => Promise<AuthNMappingsResponse>;

  /**
   * Create an AuthN Mapping.
   */
  createAuthNMapping: (input: {
    data: AuthNMappingCreateData;
  }) => Promise<AuthNMappingResponse>;

  /**
   * Get an AuthN Mapping specified by the AuthN Mapping UUID.
   */
  getAuthNMapping: (input: {
    /** The UUID of the AuthN Mapping. */
    authn_mapping_id: string;
  }) => Promise<AuthNMappingResponse>;

  /**
   * Edit an AuthN Mapping.
   */
  updateAuthNMapping: (input: {
    data: AuthNMappingUpdateData;
    /** The UUID of the AuthN Mapping. */
    authn_mapping_id: string;
  }) => Promise<AuthNMappingResponse>;

  /**
   * Delete an AuthN Mapping specified by AuthN Mapping UUID.
   */
  deleteAuthNMapping: (input: {
    /** The UUID of the AuthN Mapping. */
    authn_mapping_id: string;
  }) => Promise<undefined>;

  /**
   * Search cases.
   */
  searchCases: (input: {
    /** Size for a given page. The maximum allowed value is 100. */
    "page[size]"?: number;
    /** Specific page number to return. */
    "page[number]"?: number;
    "sort[field]"?: CaseSortableField;
    /** Search query */
    filter?: string;
    /** Specify if order is ascending or not */
    "sort[asc]"?: boolean;
  }) => Promise<CasesResponse>;

  /**
   * Create a Case
   */
  createCase: (input: {
    data: CaseCreate;
  }) => Promise<CaseResponse>;

  /**
   * Get all projects.
   */
  getProjects: () => Promise<ProjectsResponse>;

  /**
   * Create a project.
   */
  createProject: (input: {
    data: ProjectCreate;
  }) => Promise<ProjectResponse>;

  /**
   * Get the details of a project by `project_id`.
   */
  getProject: (input: {
    /** Project UUID. */
    project_id: string;
  }) => Promise<ProjectResponse>;

  /**
   * Update a project.
   */
  updateProject: (input: {
    data: ProjectUpdate;
    /** Project UUID. */
    project_id: string;
  }) => Promise<ProjectResponse>;

  /**
   * Remove a project using the project's `id`.
   */
  deleteProject: (input: {
    /** Project UUID. */
    project_id: string;
  }) => Promise<undefined>;

  /**
   * Get all notification rules for a project.
   */
  getProjectNotificationRules: (input: {
    /** Project UUID */
    project_id: string;
  }) => Promise<CaseNotificationRulesResponse>;

  /**
   * Create a notification rule for a project.
   */
  createProjectNotificationRule: (input: {
    data: CaseNotificationRuleCreate;
    /** Project UUID */
    project_id: string;
  }) => Promise<CaseNotificationRuleResponse>;

  /**
   * Update a notification rule.
   */
  updateProjectNotificationRule: (input: {
    data: CaseNotificationRuleUpdate;
    /** Project UUID */
    project_id: string;
    /** Notification Rule UUID */
    notification_rule_id: string;
  }) => Promise<undefined>;

  /**
   * Delete a notification rule using the notification rule's `id`.
   */
  deleteProjectNotificationRule: (input: {
    /** Project UUID */
    project_id: string;
    /** Notification Rule UUID */
    notification_rule_id: string;
  }) => Promise<undefined>;

  /**
   * Get all case types
   */
  getAllCaseTypes: () => Promise<CaseTypesResponse>;

  /**
   * Create a Case Type
   */
  createCaseType: (input: {
    data: CaseTypeCreate;
  }) => Promise<CaseTypeResponse>;

  /**
   * Get all custom attributes
   */
  getAllCustomAttributes: () => Promise<CustomAttributeConfigsResponse>;

  /**
   * Delete a case type
   */
  deleteCaseType: (input: {
    /** Case type's UUID */
    case_type_id: string;
  }) => Promise<undefined>;

  /**
   * Get all custom attribute config of case type
   */
  getAllCustomAttributeConfigsByCaseType: (input: {
    /** Case type's UUID */
    case_type_id: string;
  }) => Promise<CustomAttributeConfigsResponse>;

  /**
   * Create custom attribute config for a case type
   */
  createCustomAttributeConfig: (input: {
    data: CustomAttributeConfigCreate;
    /** Case type's UUID */
    case_type_id: string;
  }) => Promise<CustomAttributeConfigResponse>;

  /**
   * Delete custom attribute config
   */
  deleteCustomAttributeConfig: (input: {
    /** Case type's UUID */
    case_type_id: string;
    /** Case Custom attribute's UUID */
    custom_attribute_id: string;
  }) => Promise<undefined>;

  /**
   * Get the details of case by `case_id`
   */
  getCase: (input: {
    /** Case's UUID or key */
    case_id: string;
  }) => Promise<CaseResponse>;

  /**
   * Archive case
   */
  archiveCase: (input: {
    data: CaseEmpty;
    /** Case's UUID or key */
    case_id: string;
  }) => Promise<CaseResponse>;

  /**
   * Assign case to a user
   */
  assignCase: (input: {
    data: CaseAssign;
    /** Case's UUID or key */
    case_id: string;
  }) => Promise<CaseResponse>;

  /**
   * Update case attributes
   */
  updateAttributes: (input: {
    data: CaseUpdateAttributes;
    /** Case's UUID or key */
    case_id: string;
  }) => Promise<CaseResponse>;

  /**
   * Comment case
   */
  commentCase: (input: {
    data: CaseComment;
    /** Case's UUID or key */
    case_id: string;
  }) => Promise<TimelineResponse>;

  /**
   * Delete case comment
   */
  deleteCaseComment: (input: {
    /** Case's UUID or key */
    case_id: string;
    /** Timeline cell's UUID */
    cell_id: string;
  }) => Promise<undefined>;

  /**
   * Update case custom attribute
   */
  updateCaseCustomAttribute: (input: {
    data: CaseUpdateCustomAttribute;
    /** Case's UUID or key */
    case_id: string;
    /** Case Custom attribute's key */
    custom_attribute_key: string;
  }) => Promise<CaseResponse>;

  /**
   * Delete custom attribute from case
   */
  deleteCaseCustomAttribute: (input: {
    /** Case's UUID or key */
    case_id: string;
    /** Case Custom attribute's key */
    custom_attribute_key: string;
  }) => Promise<CaseResponse>;

  /**
   * Update case description
   */
  updateCaseDescription: (input: {
    data: CaseUpdateDescription;
    /** Case's UUID or key */
    case_id: string;
  }) => Promise<CaseResponse>;

  /**
   * Update case priority
   */
  updatePriority: (input: {
    data: CaseUpdatePriority;
    /** Case's UUID or key */
    case_id: string;
  }) => Promise<CaseResponse>;

  /**
   * Link an incident to a case
   */
  linkIncident: (input: {
    data: IncidentRelationshipData;
    /** Case's UUID or key */
    case_id: string;
  }) => Promise<CaseResponse>;

  /**
   * Create a new Jira issue and link it to a case
   */
  createCaseJiraIssue: (input: {
    data: JiraIssueCreateData;
    /** Case's UUID or key */
    case_id: string;
  }) => Promise<undefined>;

  /**
   * Link an existing Jira issue to a case
   */
  linkJiraIssueToCase: (input: {
    data: JiraIssueLinkData;
    /** Case's UUID or key */
    case_id: string;
  }) => Promise<undefined>;

  /**
   * Remove the link between a Jira issue and a case
   */
  unlinkJiraIssue: (input: {
    /** Case's UUID or key */
    case_id: string;
  }) => Promise<undefined>;

  /**
   * Create a new investigation notebook and link it to a case
   */
  createCaseNotebook: (input: {
    data: NotebookCreateData;
    /** Case's UUID or key */
    case_id: string;
  }) => Promise<undefined>;

  /**
   * Update the project associated with a case
   */
  moveCaseToProject: (input: {
    data: ProjectRelationshipData;
    /** Case's UUID or key */
    case_id: string;
  }) => Promise<CaseResponse>;

  /**
   * Create a new ServiceNow incident ticket and link it to a case
   */
  createCaseServiceNowTicket: (input: {
    data: ServiceNowTicketCreateData;
    /** Case's UUID or key */
    case_id: string;
  }) => Promise<undefined>;

  /**
   * Update case status
   */
  updateStatus: (input: {
    data: CaseUpdateStatus;
    /** Case's UUID or key */
    case_id: string;
  }) => Promise<CaseResponse>;

  /**
   * Update case title
   */
  updateCaseTitle: (input: {
    data: CaseUpdateTitle;
    /** Case's UUID or key */
    case_id: string;
  }) => Promise<CaseResponse>;

  /**
   * Unarchive case
   */
  unarchiveCase: (input: {
    data: CaseEmpty;
    /** Case's UUID or key */
    case_id: string;
  }) => Promise<CaseResponse>;

  /**
   * Unassign case
   */
  unassignCase: (input: {
    data: CaseEmpty;
    /** Case's UUID or key */
    case_id: string;
  }) => Promise<CaseResponse>;

  /**
   * Get a list of entities from Software Catalog.
   */
  listCatalogEntity: (input: {
    /** Specific offset to use as the beginning of the returned page. */
    "page[offset]"?: number;
    /** Maximum number of entities in the response. */
    "page[limit]"?: number;
    /** Filter entities by UUID. */
    "filter[id]"?: string;
    /** Filter entities by reference */
    "filter[ref]"?: string;
    /** Filter entities by name. */
    "filter[name]"?: string;
    /** Filter entities by kind. */
    "filter[kind]"?: string;
    /** Filter entities by owner. */
    "filter[owner]"?: string;
    "filter[relation][type]"?: RelationType;
    /** Filter entities by excluding snapshotted entities. */
    "filter[exclude_snapshot]"?: string;
    include?: IncludeType;
    /** If true, includes discovered services from APM and USM that do not have entity definitions. */
    includeDiscovered?: boolean;
  }) => Promise<ListEntityCatalogResponse>;

  /**
   * Create or update entities in Software Catalog.
   */
  upsertCatalogEntity: (input: {
    body: UpsertCatalogEntityRequest;
  }) => Promise<UpsertCatalogEntityResponse>;

  /**
   * Preview catalog entities
   */
  previewCatalogEntities: () => Promise<EntityResponseArray>;

  /**
   * Delete a single entity in Software Catalog.
   */
  deleteCatalogEntity: (input: {
    /** UUID or Entity Ref. */
    entity_id: string;
  }) => Promise<undefined>;

  /**
   * Get a list of entity kinds from Software Catalog.
   */
  listCatalogKind: (input: {
    /** Specific offset to use as the beginning of the returned page. */
    "page[offset]"?: number;
    /** Maximum number of kinds in the response. */
    "page[limit]"?: number;
    /** Filter entities by UUID. */
    "filter[id]"?: string;
    /** Filter entities by name. */
    "filter[name]"?: string;
  }) => Promise<ListKindCatalogResponse>;

  /**
   * Create or update kinds in Software Catalog.
   */
  upsertCatalogKind: (input: {
    body: UpsertCatalogKindRequest;
  }) => Promise<UpsertCatalogKindResponse>;

  /**
   * Delete a single kind in Software Catalog.
   */
  deleteCatalogKind: (input: {
    /** Entity kind. */
    kind_id: string;
  }) => Promise<undefined>;

  /**
   * Get a list of entity relations from Software Catalog.
   */
  listCatalogRelation: (input: {
    /** Specific offset to use as the beginning of the returned page. */
    "page[offset]"?: number;
    /** Maximum number of relations in the response. */
    "page[limit]"?: number;
    "filter[type]"?: RelationType;
    /** Filter relations by the reference of the first entity in the relation. */
    "filter[from_ref]"?: string;
    /** Filter relations by the reference of the second entity in the relation. */
    "filter[to_ref]"?: string;
    include?: RelationIncludeType;
    /** If true, includes relationships discovered by APM and USM. */
    includeDiscovered?: boolean;
  }) => Promise<ListRelationCatalogResponse>;

  /**
   * Create a new change request.
   */
  createChangeRequest: (input: {
    data: ChangeRequestCreateData;
  }) => Promise<ChangeRequestResponse>;

  /**
   * Get the details of a change request by its ID.
   */
  getChangeRequest: (input: {
    /** The identifier of the change request. */
    change_request_id: string;
  }) => Promise<ChangeRequestResponse>;

  /**
   * Update the properties of a change request.
   */
  updateChangeRequest: (input: {
    data: ChangeRequestUpdateData;
    included?: ChangeRequestUpdateIncluded;
    /** The identifier of the change request. */
    change_request_id: string;
  }) => Promise<ChangeRequestResponse>;

  /**
   * Create a new branch in a repository for a change request.
   */
  createChangeRequestBranch: (input: {
    data: ChangeRequestBranchCreateData;
    /** The identifier of the change request. */
    change_request_id: string;
  }) => Promise<ChangeRequestResponse>;

  /**
   * Update a decision on a change request, such as approving or declining it.
   */
  updateChangeRequestDecision: (input: {
    data: ChangeRequestDecisionUpdateData;
    included?: ChangeRequestUpdateIncluded;
    /** The identifier of the change request. */
    change_request_id: string;
    /** The identifier of the change request decision. */
    decision_id: string;
  }) => Promise<ChangeRequestResponse>;

  /**
   * Delete a decision from a change request.
   */
  deleteChangeRequestDecision: (input: {
    /** The identifier of the change request. */
    change_request_id: string;
    /** The identifier of the change request decision. */
    decision_id: string;
  }) => Promise<ChangeRequestResponse>;

  /**
   * Send your pipeline event to your Datadog platform over HTTP. For details about how pipeline executions are modeled and what execution types we support, see [Pipeline Data Model And Execution Types](https://docs.datadoghq.com/continuous_integration/guides/pipeline_data_model/).  Multiple events can be sent in an array (up to 1000).  Pipeline events can be submitted with a timestamp that is up to 18 hours in the past. The duration between the event start and end times cannot exceed 1 year.
   */
  createCiAppPipelineEvent: (input: {
    data?: CiAppCreatePipelineEventRequestDataSingleOrArray;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Use this API endpoint to aggregate CI Visibility pipeline events into buckets of computed metrics and timeseries.
   */
  aggregateCiAppPipelineEvents: (input: {
    /** The list of metrics or timeseries to compute for the retrieved buckets. */
    compute?: (CiAppCompute)[];
    filter?: CiAppPipelinesQueryFilter;
    /** The rules for the group-by. */
    group_by?: (CiAppPipelinesGroupBy)[];
    options?: CiAppQueryOptions;
  }) => Promise<CiAppPipelinesAnalyticsAggregateResponse>;

  /**
   * List endpoint returns CI Visibility pipeline events that match a [search query](https://docs.datadoghq.com/continuous_integration/explorer/search_syntax/). [Results are paginated similarly to logs](https://docs.datadoghq.com/logs/guide/collect-multiple-logs-with-pagination).  Use this endpoint to see your latest pipeline events.
   */
  listCiAppPipelineEvents: (input: {
    /** Search query following log syntax. */
    "filter[query]"?: string;
    /** Minimum timestamp for requested events. */
    "filter[from]"?: string;
    /** Maximum timestamp for requested events. */
    "filter[to]"?: string;
    sort?: CiAppSort;
    /** List following results with a cursor provided in the previous query. */
    "page[cursor]"?: string;
    /** Maximum number of events in the response. */
    "page[limit]"?: number;
  }) => Promise<CiAppPipelineEventsResponse>;

  /**
   * List endpoint returns CI Visibility pipeline events that match a [search query](https://docs.datadoghq.com/continuous_integration/explorer/search_syntax/). [Results are paginated similarly to logs](https://docs.datadoghq.com/logs/guide/collect-multiple-logs-with-pagination).  Use this endpoint to build complex events filtering and search.
   */
  searchCiAppPipelineEvents: (input: {
    filter?: CiAppPipelinesQueryFilter;
    options?: CiAppQueryOptions;
    page?: CiAppQueryPageOptions;
    sort?: CiAppSort;
  }) => Promise<CiAppPipelineEventsResponse>;

  /**
   * Retrieve Test Optimization settings for a specific service identified by repository, service name, and environment.
   */
  getTestOptimizationServiceSettings: (input: {
    data: TestOptimizationGetServiceSettingsRequestData;
  }) => Promise<TestOptimizationServiceSettingsResponse>;

  /**
   * Partially update Test Optimization settings for a specific service identified by repository, service name, and environment. Only provided fields are updated; null or omitted fields are left unchanged.
   */
  updateTestOptimizationServiceSettings: (input: {
    data: TestOptimizationUpdateServiceSettingsRequestData;
  }) => Promise<TestOptimizationServiceSettingsResponse>;

  /**
   * Delete Test Optimization settings for a specific service identified by repository, service name, and environment.
   */
  deleteTestOptimizationServiceSettings: (input: {
    data: TestOptimizationDeleteServiceSettingsRequestData;
  }) => Promise<undefined>;

  /**
   * The API endpoint to aggregate CI Visibility test events into buckets of computed metrics and timeseries.
   */
  aggregateCiAppTestEvents: (input: {
    /** The list of metrics or timeseries to compute for the retrieved buckets. */
    compute?: (CiAppCompute)[];
    filter?: CiAppTestsQueryFilter;
    /** The rules for the group-by. */
    group_by?: (CiAppTestsGroupBy)[];
    options?: CiAppQueryOptions;
  }) => Promise<CiAppTestsAnalyticsAggregateResponse>;

  /**
   * List endpoint returns CI Visibility test events that match a [search query](https://docs.datadoghq.com/continuous_integration/explorer/search_syntax/). [Results are paginated similarly to logs](https://docs.datadoghq.com/logs/guide/collect-multiple-logs-with-pagination).  Use this endpoint to see your latest test events.
   */
  listCiAppTestEvents: (input: {
    /** Search query following log syntax. */
    "filter[query]"?: string;
    /** Minimum timestamp for requested events. */
    "filter[from]"?: string;
    /** Maximum timestamp for requested events. */
    "filter[to]"?: string;
    sort?: CiAppSort;
    /** List following results with a cursor provided in the previous query. */
    "page[cursor]"?: string;
    /** Maximum number of events in the response. */
    "page[limit]"?: number;
  }) => Promise<CiAppTestEventsResponse>;

  /**
   * List endpoint returns CI Visibility test events that match a [search query](https://docs.datadoghq.com/continuous_integration/explorer/search_syntax/). [Results are paginated similarly to logs](https://docs.datadoghq.com/logs/guide/collect-multiple-logs-with-pagination).  Use this endpoint to build complex events filtering and search.
   */
  searchCiAppTestEvents: (input: {
    filter?: CiAppTestsQueryFilter;
    options?: CiAppQueryOptions;
    page?: CiAppQueryPageOptions;
    sort?: CiAppSort;
  }) => Promise<CiAppTestEventsResponse>;

  /**
   * List all AWS cloud authentication persona mappings. This endpoint retrieves all configured persona mappings that associate AWS IAM principals with Datadog users.
   */
  listAwsCloudAuthPersonaMappings: () => Promise<AwsCloudAuthPersonaMappingsResponse>;

  /**
   * Create an AWS cloud authentication persona mapping. This endpoint associates an AWS IAM principal with a Datadog user.
   */
  createAwsCloudAuthPersonaMapping: (input: {
    data: AwsCloudAuthPersonaMappingCreateData;
  }) => Promise<AwsCloudAuthPersonaMappingResponse>;

  /**
   * Get a specific AWS cloud authentication persona mapping by ID. This endpoint retrieves a single configured persona mapping that associates an AWS IAM principal with a Datadog user.
   */
  getAwsCloudAuthPersonaMapping: (input: {
    /** The ID of the persona mapping */
    persona_mapping_id: string;
  }) => Promise<AwsCloudAuthPersonaMappingResponse>;

  /**
   * Delete an AWS cloud authentication persona mapping by ID. This removes the association between an AWS IAM principal and a Datadog user.
   */
  deleteAwsCloudAuthPersonaMapping: (input: {
    /** The ID of the persona mapping */
    persona_mapping_id: string;
  }) => Promise<undefined>;

  /**
   * Create a custom framework.
   */
  createCustomFramework: (input: {
    data: CustomFrameworkData;
  }) => Promise<CreateCustomFrameworkResponse>;

  /**
   * Get a custom framework.
   */
  getCustomFramework: (input: {
    /** The framework handle */
    handle: string;
    /** The framework version */
    version: string;
  }) => Promise<GetCustomFrameworkResponse>;

  /**
   * Update a custom framework.
   */
  updateCustomFramework: (input: {
    data: CustomFrameworkData;
    /** The framework handle */
    handle: string;
    /** The framework version */
    version: string;
  }) => Promise<UpdateCustomFrameworkResponse>;

  /**
   * Delete a custom framework.
   */
  deleteCustomFramework: (input: {
    /** The framework handle */
    handle: string;
    /** The framework version */
    version: string;
  }) => Promise<DeleteCustomFrameworkResponse>;

  /**
   * List resource filters.
   */
  getResourceEvaluationFilters: (input: {
    /** Filter resource filters by cloud provider (e.g. aws, gcp, azure). */
    cloud_provider?: string;
    /** Filter resource filters by cloud provider account ID. This parameter is only valid when provider is specified. */
    account_id?: string;
    /** Skip cache for resource filters. */
    skip_cache?: boolean;
  }) => Promise<GetResourceEvaluationFiltersResponse>;

  /**
   * Update resource filters.
   */
  updateResourceEvaluationFilters: (input: {
    data: UpdateResourceEvaluationFiltersRequestData;
  }) => Promise<UpdateResourceEvaluationFiltersResponse>;

  /**
   * Retrieve aggregated code coverage statistics for a specific branch in a repository. This endpoint provides overall coverage metrics as well as breakdowns by service and code owner.
   */
  getCodeCoverageBranchSummary: (input: {
    data: BranchCoverageSummaryRequestData;
  }) => Promise<CoverageSummaryResponse>;

  /**
   * Retrieve aggregated code coverage statistics for a specific commit in a repository. This endpoint provides overall coverage metrics as well as breakdowns by service and code owner.  The commit SHA must be a 40-character hexadecimal string (SHA-1 hash).
   */
  getCodeCoverageCommitSummary: (input: {
    data: CommitCoverageSummaryRequestData;
  }) => Promise<CoverageSummaryResponse>;

  /**
   * Get all Container Images for your organization. **Note**: To enrich the data returned by this endpoint with security scans, see the new [api/v2/security/scanned-assets-metadata](https://docs.datadoghq.com/api/latest/security-monitoring/#list-scanned-assets-metadata) endpoint.
   */
  listContainerImages: (input: {
    /** Comma-separated list of tags to filter Container Images by. */
    "filter[tags]"?: string;
    /** Comma-separated list of tags to group Container Images by. */
    group_by?: string;
    /** Attribute to sort Container Images by. */
    sort?: string;
    /** Maximum number of results returned. */
    "page[size]"?: number;
    /** String to query the next page of results. This key is provided with each valid response from the API in `meta.pagination.next_cursor`. */
    "page[cursor]"?: string;
  }) => Promise<ContainerImagesResponse>;

  /**
   * Get all containers for your organization.
   */
  listContainers: (input: {
    /** Comma-separated list of tags to filter containers by. */
    "filter[tags]"?: string;
    /** Comma-separated list of tags to group containers by. */
    group_by?: string;
    /** Attribute to sort containers by. */
    sort?: string;
    /** Maximum number of results returned. */
    "page[size]"?: number;
    /** String to query the next page of results. This key is provided with each valid response from the API in `meta.pagination.next_cursor`. */
    "page[cursor]"?: string;
  }) => Promise<ContainersResponse>;

  /**
   * List all custom allocation rules - Retrieve a list of all custom allocation rules for the organization
   */
  listCustomAllocationRules: () => Promise<ArbitraryRuleResponseArray>;

  /**
   * Create a new custom allocation rule with the specified filters and allocation strategy.  **Strategy Methods:** - **PROPORTIONAL/EVEN**: Allocates costs proportionally/evenly based on existing costs. Requires: granularity, allocated_by_tag_keys. Optional: based_on_costs, allocated_by_filters, evaluate_grouped_by_tag_keys, evaluate_grouped_by_filters. - **PROPORTIONAL_TIMESERIES/EVEN_TIMESERIES**: Allocates based on timeseries data. Requires: granularity, based_on_timeseries. Optional: evaluate_grouped_by_tag_keys. - **PERCENT**: Allocates fixed percentages to specific tags. Requires: allocated_by (array of percentage allocations).  **Filter Conditions:** - Use **value** for single-value conditions: "is", "is not", "contains", "does not contain", "=", "!=", "like", "not like", "is all values", "is untagged" - Use **values** for multi-value conditions: "in", "not in" - Cannot use both value and values simultaneously.  **Supported operators**: is, is not, is all values, is untagged, contains, does not contain, in, not in, =, !=, like, not like
   */
  createCustomAllocationRule: (input: {
    data?: ArbitraryCostUpsertRequestData;
  }) => Promise<ArbitraryRuleResponse>;

  /**
   * Reorder custom allocation rules - Change the execution order of custom allocation rules.  **Important**: You must provide the **complete list** of all rule IDs in the desired execution order. The API will reorder ALL rules according to the provided sequence.  Rules are executed in the order specified, with lower indices (earlier in the array) having higher priority.  **Example**: If you have rules with IDs [123, 456, 789] and want to change order from 123→456→789 to 456→123→789, send: [{"id": "456"}, {"id": "123"}, {"id": "789"}]
   */
  reorderCustomAllocationRules: (input: {
    /** The `ReorderRuleResourceArray` `data`. */
    data: (ReorderRuleResourceData)[];
  }) => Promise<undefined>;

  /**
   * Get a specific custom allocation rule - Retrieve a specific custom allocation rule by its ID
   */
  getCustomAllocationRule: (input: {
    /** The unique identifier of the custom allocation rule */
    rule_id: number;
  }) => Promise<ArbitraryRuleResponse>;

  /**
   * Update an existing custom allocation rule with new filters and allocation strategy.  **Strategy Methods:** - **PROPORTIONAL/EVEN**: Allocates costs proportionally/evenly based on existing costs. Requires: granularity, allocated_by_tag_keys. Optional: based_on_costs, allocated_by_filters, evaluate_grouped_by_tag_keys, evaluate_grouped_by_filters. - **PROPORTIONAL_TIMESERIES/EVEN_TIMESERIES**: Allocates based on timeseries data. Requires: granularity, based_on_timeseries. Optional: evaluate_grouped_by_tag_keys. - **PERCENT**: Allocates fixed percentages to specific tags. Requires: allocated_by (array of percentage allocations). - **USAGE_METRIC**: Allocates based on usage metrics (implementation varies).  **Filter Conditions:** - Use **value** for single-value conditions: "is", "is not", "contains", "does not contain", "=", "!=", "like", "not like", "is all values", "is untagged" - Use **values** for multi-value conditions: "in", "not in" - Cannot use both value and values simultaneously.  **Supported operators**: is, is not, is all values, is untagged, contains, does not contain, in, not in, =, !=, like, not like
   */
  updateCustomAllocationRule: (input: {
    data?: ArbitraryCostUpsertRequestData;
    /** The unique identifier of the custom allocation rule */
    rule_id: number;
  }) => Promise<ArbitraryRuleResponse>;

  /**
   * Delete a custom allocation rule - Delete an existing custom allocation rule by its ID
   */
  deleteCustomAllocationRule: (input: {
    /** The unique identifier of the custom allocation rule */
    rule_id: number;
  }) => Promise<undefined>;

  /**
   * List the AWS CUR configs.
   */
  listCostAwscurConfigs: () => Promise<AwsCurConfigsResponse>;

  /**
   * Create a Cloud Cost Management account for an AWS CUR config.
   */
  createCostAwscurConfig: (input: {
    data: AwsCurConfigPostData;
  }) => Promise<AwsCurConfigResponse>;

  /**
   * Get a specific AWS CUR config.
   */
  getCostAwscurConfig: (input: {
    /** The unique identifier of the cloud account */
    cloud_account_id: number;
  }) => Promise<AwsCurConfigResponse>;

  /**
   * Update the status (active/archived) and/or account filtering configuration of an AWS CUR config.
   */
  updateCostAwscurConfig: (input: {
    data: AwsCurConfigPatchData;
    /** Cloud Account id. */
    cloud_account_id: number;
  }) => Promise<AwsCurConfigsResponse>;

  /**
   * Archive a Cloud Cost Management Account.
   */
  deleteCostAwscurConfig: (input: {
    /** Cloud Account id. */
    cloud_account_id: number;
  }) => Promise<undefined>;

  /**
   * List the Azure configs.
   */
  listCostAzureUcConfigs: () => Promise<AzureUcConfigsResponse>;

  /**
   * Create a Cloud Cost Management account for an Azure config.
   */
  createCostAzureUcConfigs: (input: {
    data: AzureUcConfigPostData;
  }) => Promise<AzureUcConfigPairsResponse>;

  /**
   * Get a specific Azure config.
   */
  getCostAzureUcConfig: (input: {
    /** The unique identifier of the cloud account */
    cloud_account_id: number;
  }) => Promise<UcConfigPair>;

  /**
   * Update the status of an  Azure config (active/archived).
   */
  updateCostAzureUcConfigs: (input: {
    data: AzureUcConfigPatchData;
    /** Cloud Account id. */
    cloud_account_id: number;
  }) => Promise<AzureUcConfigPairsResponse>;

  /**
   * Archive a Cloud Cost Management Account.
   */
  deleteCostAzureUcConfig: (input: {
    /** Cloud Account id. */
    cloud_account_id: number;
  }) => Promise<undefined>;

  /**
   * Create a new budget or update an existing one.
   */
  upsertBudget: (input: {
    data?: BudgetWithEntriesData;
  }) => Promise<BudgetWithEntries>;

  /**
   * Validate CSV budget
   */
  validateCsvBudget: () => Promise<ValidationResponse>;

  /**
   * Validate a budget configuration without creating or modifying it
   */
  validateBudget: (input: {
    data?: BudgetValidationRequestData;
  }) => Promise<BudgetValidationResponse>;

  /**
   * Get a budget
   */
  getBudget: (input: {
    /** Budget id. */
    budget_id: string;
  }) => Promise<BudgetWithEntries>;

  /**
   * Delete a budget
   */
  deleteBudget: (input: {
    /** Budget id. */
    budget_id: string;
  }) => Promise<undefined>;

  /**
   * List budgets.
   */
  listBudgets: () => Promise<BudgetArray>;

  /**
   * List the Custom Costs files.
   */
  listCustomCostsFiles: (input: {
    /** Page number for pagination */
    "page[number]"?: number;
    /** Page size for pagination */
    "page[size]"?: number;
    /** Filter by file status */
    "filter[status]"?: string;
    /** Sort key with optional descending prefix */
    sort?: string;
  }) => Promise<CustomCostsFileListResponse>;

  /**
   * Upload a Custom Costs file.
   */
  uploadCustomCostsFile: (input: {
    body: CustomCostsFileUploadRequest;
  }) => Promise<CustomCostsFileUploadResponse>;

  /**
   * Fetch the specified Custom Costs file.
   */
  getCustomCostsFile: (input: {
    /** File ID. */
    file_id: string;
  }) => Promise<CustomCostsFileGetResponse>;

  /**
   * Delete the specified Custom Costs file.
   */
  deleteCustomCostsFile: (input: {
    /** File ID. */
    file_id: string;
  }) => Promise<undefined>;

  /**
   * List the Google Cloud Usage Cost configs.
   */
  listCostGcpUsageCostConfigs: () => Promise<GcpUsageCostConfigsResponse>;

  /**
   * Create a Cloud Cost Management account for an Google Cloud Usage Cost config.
   */
  createCostGcpUsageCostConfig: (input: {
    data: GcpUsageCostConfigPostData;
  }) => Promise<GcpUsageCostConfigResponse>;

  /**
   * Get a specific Google Cloud Usage Cost config.
   */
  getCostGcpUsageCostConfig: (input: {
    /** The unique identifier of the cloud account */
    cloud_account_id: number;
  }) => Promise<GcpUcConfigResponse>;

  /**
   * Update the status of an Google Cloud Usage Cost config (active/archived).
   */
  updateCostGcpUsageCostConfig: (input: {
    data: GcpUsageCostConfigPatchData;
    /** Cloud Account id. */
    cloud_account_id: number;
  }) => Promise<GcpUsageCostConfigResponse>;

  /**
   * Archive a Cloud Cost Management account.
   */
  deleteCostGcpUsageCostConfig: (input: {
    /** Cloud Account id. */
    cloud_account_id: number;
  }) => Promise<undefined>;

  /**
   * Get active billing dimensions for cost attribution. Cost data for a given month becomes available no later than the 19th of the following month.
   */
  getActiveBillingDimensions: () => Promise<ActiveBillingDimensionsResponse>;

  /**
   * Get monthly cost attribution by tag across multi-org and single root-org accounts. Cost Attribution data for a given month becomes available no later than the 19th of the following month. This API endpoint is paginated. To make sure you receive all records, check if the value of `next_record_id` is set in the response. If it is, make another request and pass `next_record_id` as a parameter. Pseudo code example: ``` response := GetMonthlyCostAttribution(start_month, end_month) cursor := response.metadata.pagination.next_record_id WHILE cursor != null BEGIN   sleep(5 seconds)  # Avoid running into rate limit   response := GetMonthlyCostAttribution(start_month, end_month, next_record_id=cursor)   cursor := response.metadata.pagination.next_record_id END ```  This endpoint is only accessible for [parent-level organizations](https://docs.datadoghq.com/account_management/multi_organization/). This endpoint is not available in the Government (US1-FED) site.
   */
  getMonthlyCostAttribution: (input: {
    /** Datetime in ISO-8601 format, UTC, precise to month: `[YYYY-MM]` for cost beginning in this month. */
    start_month: string;
    /** Datetime in ISO-8601 format, UTC, precise to month: `[YYYY-MM]` for cost ending this month. */
    end_month?: string;
    /** Comma-separated list specifying cost types (e.g., `<billing_dimension>_on_demand_cost`, `<billing_dimension>_committed_cost`, `<billing_dimension>_total_cost`) and the proportions (`<billing_dimension>_percentage_in_org`, `<billing_dimension>_percentage_in_account`). Use `*` to retrieve all fields. Example: `infra_host_on_demand_cost,infra_host_percentage_in_account` To obtain the complete list of active billing dimensions that can be used to replace `<billing_dimension>` in the field names, make a request to the [Get active billing dimensions API](https://docs.datadoghq.com/api/latest/usage-metering/#get-active-billing-dimensions-for-cost-attribution). */
    fields: string;
    sort_direction?: SortDirection;
    /** The billing dimension to sort by. Always sorted by total cost. Example: `infra_host`. */
    sort_name?: string;
    /** Comma separated list of tag keys used to group cost. If no value is provided the cost will not be broken down by tags. To see which tags are available, look for the value of `tag_config_source` in the API response. */
    tag_breakdown_keys?: string;
    /** List following results with a next_record_id provided in the previous query. */
    next_record_id?: string;
    /** Include child org cost in the response. Defaults to `true`. */
    include_descendants?: boolean;
  }) => Promise<MonthlyCostAttributionResponse>;

  /**
   * Get the list of all CSM Agents running on your hosts and containers.
   */
  listAllCsmAgents: (input: {
    /** The page index for pagination (zero-based). */
    page?: number;
    /** The number of items to include in a single page. */
    size?: number;
    /** A search query string to filter results (for example, `hostname:COMP-T2H4J27423`). */
    query?: string;
    order_direction?: OrderDirection;
  }) => Promise<CsmAgentsResponse>;

  /**
   * Get the CSM Coverage Analysis of your Cloud Accounts. This is calculated based on the number of your Cloud Accounts that are scanned for security issues.
   */
  getCsmCloudAccountsCoverageAnalysis: () => Promise<CsmCloudAccountsCoverageAnalysisResponse>;

  /**
   * Get the CSM Coverage Analysis of your Hosts and Containers. This is calculated based on the number of agents running on your Hosts and Containers with CSM feature(s) enabled.
   */
  getCsmHostsAndContainersCoverageAnalysis: () => Promise<CsmHostsAndContainersCoverageAnalysisResponse>;

  /**
   * Get the CSM Coverage Analysis of your Serverless Resources. This is calculated based on the number of agents running on your Serverless Resources with CSM feature(s) enabled.
   */
  getCsmServerlessCoverageAnalysis: () => Promise<CsmServerlessCoverageAnalysisResponse>;

  /**
   * Get the list of all CSM Serverless Agents running on your hosts and containers.
   */
  listAllCsmServerlessAgents: (input: {
    /** The page index for pagination (zero-based). */
    page?: number;
    /** The number of items to include in a single page. */
    size?: number;
    /** A search query string to filter results (for example, `hostname:COMP-T2H4J27423`). */
    query?: string;
    order_direction?: OrderDirection;
  }) => Promise<CsmAgentsResponse>;

  /**
   * List all application keys available for current user
   */
  listCurrentUserApplicationKeys: (input: {
    /** Size for a given page. The maximum allowed value is 100. */
    "page[size]"?: number;
    /** Specific page number to return. */
    "page[number]"?: number;
    sort?: ApplicationKeysSort;
    /** Filter application keys by the specified string. */
    filter?: string;
    /** Only include application keys created on or after the specified date. */
    "filter[created_at][start]"?: string;
    /** Only include application keys created on or before the specified date. */
    "filter[created_at][end]"?: string;
    /** Resource path for related resources to include in the response. Only `owned_by` is supported. */
    include?: string;
  }) => Promise<ListApplicationKeysResponse>;

  /**
   * Create an application key for current user
   */
  createCurrentUserApplicationKey: (input: {
    data: ApplicationKeyCreateData;
  }) => Promise<ApplicationKeyResponse>;

  /**
   * Get an application key owned by current user. The `key` field is not returned for organizations in [One-Time Read mode](https://docs.datadoghq.com/account_management/api-app-keys/#one-time-read-mode).
   */
  getCurrentUserApplicationKey: (input: {
    /** The ID of the application key. */
    app_key_id: string;
  }) => Promise<ApplicationKeyResponse>;

  /**
   * Edit an application key owned by current user. The `key` field is not returned for organizations in [One-Time Read mode](https://docs.datadoghq.com/account_management/api-app-keys/#one-time-read-mode).
   */
  updateCurrentUserApplicationKey: (input: {
    data: ApplicationKeyUpdateData;
    /** The ID of the application key. */
    app_key_id: string;
  }) => Promise<ApplicationKeyResponse>;

  /**
   * Delete an application key owned by current user
   */
  deleteCurrentUserApplicationKey: (input: {
    /** The ID of the application key. */
    app_key_id: string;
  }) => Promise<undefined>;

  /**
   * Fetch the dashboard list’s dashboard definitions.
   */
  getDashboardListItems: (input: {
    /** ID of the dashboard list to get items from. */
    dashboard_list_id: number;
  }) => Promise<DashboardListItems>;

  /**
   * Add dashboards to an existing dashboard list.
   */
  createDashboardListItems: (input: {
    /** List of dashboards to add the dashboard list. */
    dashboards?: (DashboardListItemRequest)[];
    /** ID of the dashboard list to add items to. */
    dashboard_list_id: number;
  }) => Promise<DashboardListAddItemsResponse>;

  /**
   * Update dashboards of an existing dashboard list.
   */
  updateDashboardListItems: (input: {
    /** List of dashboards to update the dashboard list to. */
    dashboards?: (DashboardListItemRequest)[];
    /** ID of the dashboard list to update items from. */
    dashboard_list_id: number;
  }) => Promise<DashboardListUpdateItemsResponse>;

  /**
   * Delete dashboards from an existing dashboard list.
   */
  deleteDashboardListItems: (input: {
    /** List of dashboards to delete from the dashboard list. */
    dashboards?: (DashboardListItemRequest)[];
    /** ID of the dashboard list to delete items from. */
    dashboard_list_id: number;
  }) => Promise<DashboardListDeleteItemsResponse>;

  /**
   * Get all datasets that have been configured for an organization.
   */
  getAllDatasets: () => Promise<DatasetResponseMulti>;

  /**
   * Create a dataset with the configurations in the request.
   */
  createDataset: (input: {
    data: DatasetRequest;
  }) => Promise<DatasetResponseSingle>;

  /**
   * Retrieves the dataset associated with the ID.
   */
  getDataset: (input: {
    /** The ID of a defined dataset. */
    dataset_id: string;
  }) => Promise<DatasetResponseSingle>;

  /**
   * Edits the dataset associated with the ID.
   */
  updateDataset: (input: {
    data: DatasetRequest;
    /** The ID of a defined dataset. */
    dataset_id: string;
  }) => Promise<DatasetResponseSingle>;

  /**
   * Deletes the dataset associated with the ID.
   */
  deleteDataset: (input: {
    /** The ID of a defined dataset. */
    dataset_id: string;
  }) => Promise<undefined>;

  /**
   * Creates a data deletion request by providing a query and a timeframe targeting the proper data.
   */
  createDataDeletionRequest: (input: {
    data: CreateDataDeletionRequestBodyData;
    /** Name of the product to be deleted, either `logs` or `rum`. */
    product: string;
  }) => Promise<CreateDataDeletionResponseBody>;

  /**
   * Gets a list of data deletion requests based on several filter parameters.
   */
  getDataDeletionRequests: (input: {
    /** The next page of the previous search. If the next_page parameter is included, the rest of the query elements are ignored. */
    next_page?: string;
    /** Retrieve only the requests related to the given product. */
    product?: string;
    /** Retrieve only the requests that matches the given query. */
    query?: string;
    /** Retrieve only the requests with the given status. */
    status?: string;
    /** Sets the page size of the search. */
    page_size?: number;
  }) => Promise<GetDataDeletionsResponseBody>;

  /**
   * Cancels a data deletion request by providing its ID.
   */
  cancelDataDeletionRequest: (input: {
    /** ID of the deletion request. */
    id: string;
  }) => Promise<CancelDataDeletionResponseBody>;

  /**
   * Returns a paginated list of all deployment gates for the organization. Use `page[cursor]` and `page[size]` query parameters to paginate through results.
   */
  listDeploymentGates: (input: {
    /** Cursor for pagination. Use the `meta.page.next_cursor` value from the previous response. */
    "page[cursor]"?: string;
    /** Number of results per page. Defaults to 50. Must be between 1 and 1000. */
    "page[size]"?: number;
  }) => Promise<DeploymentGatesListResponse>;

  /**
   * Endpoint to create a deployment gate.
   */
  createDeploymentGate: (input: {
    data: CreateDeploymentGateParamsData;
  }) => Promise<DeploymentGateResponse>;

  /**
   * Endpoint to get rules for a deployment gate.
   */
  getDeploymentGateRules: (input: {
    /** The ID of the deployment gate. */
    gate_id: string;
  }) => Promise<DeploymentGateRulesResponse>;

  /**
   * Endpoint to create a deployment rule. A gate for the rule must already exist.
   */
  createDeploymentRule: (input: {
    data?: CreateDeploymentRuleParamsData;
    /** The ID of the deployment gate. */
    gate_id: string;
  }) => Promise<DeploymentRuleResponse>;

  /**
   * Endpoint to get a deployment rule.
   */
  getDeploymentRule: (input: {
    /** The ID of the deployment gate. */
    gate_id: string;
    /** The ID of the deployment rule. */
    id: string;
  }) => Promise<DeploymentRuleResponse>;

  /**
   * Endpoint to update a deployment rule.
   */
  updateDeploymentRule: (input: {
    data: UpdateDeploymentRuleParamsData;
    /** The ID of the deployment gate. */
    gate_id: string;
    /** The ID of the deployment rule. */
    id: string;
  }) => Promise<DeploymentRuleResponse>;

  /**
   * Endpoint to delete a deployment rule.
   */
  deleteDeploymentRule: (input: {
    /** The ID of the deployment gate. */
    gate_id: string;
    /** The ID of the deployment rule. */
    id: string;
  }) => Promise<undefined>;

  /**
   * Endpoint to get a deployment gate.
   */
  getDeploymentGate: (input: {
    /** The ID of the deployment gate. */
    id: string;
  }) => Promise<DeploymentGateResponse>;

  /**
   * Endpoint to update a deployment gate.
   */
  updateDeploymentGate: (input: {
    data: UpdateDeploymentGateParamsData;
    /** The ID of the deployment gate. */
    id: string;
  }) => Promise<DeploymentGateResponse>;

  /**
   * Endpoint to delete a deployment gate. Rules associated with the gate are also deleted.
   */
  deleteDeploymentGate: (input: {
    /** The ID of the deployment gate. */
    id: string;
  }) => Promise<undefined>;

  /**
   * Triggers an asynchronous deployment gate evaluation for the given service and environment. Returns an evaluation ID that can be used to poll for the result via the `GET /api/v2/deployments/gates/evaluation/{id}` endpoint.
   */
  triggerDeploymentGatesEvaluation: (input: {
    data: DeploymentGatesEvaluationRequestData;
  }) => Promise<DeploymentGatesEvaluationResponse>;

  /**
   * Retrieves the result of a deployment gate evaluation by its evaluation ID. If the evaluation is still in progress, `data.attributes.gate_status` will be `in_progress`; continue polling until it returns `pass` or `fail`. Polling every 10-20 seconds is recommended. The endpoint may return a 404 if called too soon after triggering; retry after a few seconds.
   */
  getDeploymentGatesEvaluationResult: (input: {
    /** The evaluation ID returned by the trigger endpoint. */
    id: string;
  }) => Promise<DeploymentGatesEvaluationResultResponse>;

  /**
   * Get the domain allowlist for an organization.
   */
  getDomainAllowlist: () => Promise<DomainAllowlistResponse>;

  /**
   * Update the domain allowlist for an organization.
   */
  patchDomainAllowlist: (input: {
    data: DomainAllowlist;
  }) => Promise<DomainAllowlistResponse>;

  /**
   * Use this API endpoint to provide deployment data.  This is necessary for: - Deployment Frequency - Change Lead Time - Change Failure Rate - Failed Deployment Recovery Time
   */
  createDoraDeployment: (input: {
    data: DoraDeploymentRequestData;
  }) => Promise<DoraDeploymentResponse>;

  /**
   * Use this API endpoint to delete a deployment event.
   */
  deleteDoraDeployment: (input: {
    /** The ID of the deployment event to delete. */
    deployment_id: string;
  }) => Promise<undefined>;

  /**
   * Use this API endpoint to get a list of deployment events.
   */
  listDoraDeployments: (input: {
    data: DoraListDeploymentsRequestData;
  }) => Promise<DoraDeploymentsListResponse>;

  /**
   * Use this API endpoint to get a deployment event.
   */
  getDoraDeployment: (input: {
    /** The ID of the deployment event. */
    deployment_id: string;
  }) => Promise<DoraDeploymentFetchResponse>;

  /**
   * Update a deployment's change failure status. Use this to mark a deployment as a change failure or back to stable. You can optionally include remediation details to enable failed deployment recovery time calculation.
   */
  patchDoraDeployment: (input: {
    data: DoraDeploymentPatchRequestData;
    /** The ID of the deployment event. */
    deployment_id: string;
  }) => Promise<undefined>;

  /**
   * Use this API endpoint to provide incident data for DORA Metrics. Note that change failure rate and failed deployment recovery time are computed from change failures detected on deployments, not from incident events sent through this endpoint. Tracking incidents gives a side-by-side view of how failed deployments translate into real-world incidents, including their severity and frequency.
   */
  createDoraFailure: (input: {
    data: DoraFailureRequestData;
  }) => Promise<DoraFailureResponse>;

  /**
   * Use this API endpoint to delete an incident event.
   */
  deleteDoraFailure: (input: {
    /** The ID of the incident event to delete. */
    failure_id: string;
  }) => Promise<undefined>;

  /**
   * Use this API endpoint to get a list of incident events.
   */
  listDoraFailures: (input: {
    data: DoraListFailuresRequestData;
  }) => Promise<DoraFailuresListResponse>;

  /**
   * Use this API endpoint to get an incident event.
   */
  getDoraFailure: (input: {
    /** The ID of the incident event. */
    failure_id: string;
  }) => Promise<DoraFailureFetchResponse>;

  /**
   * **Note**: This endpoint is deprecated. Please use `/api/v2/dora/failure` instead.  Use this API endpoint to provide incident data. Tracking incidents gives a side-by-side view of how failed deployments translate into real-world incidents.
   */
  createDoraIncident: (input: {
    data: DoraFailureRequestData;
  }) => Promise<DoraFailureResponse>;

  /**
   * Get all scheduled downtimes.
   */
  listDowntimes: (input: {
    /** Only return downtimes that are active when the request is made. */
    current_only?: boolean;
    /** Comma-separated list of resource paths for related resources to include in the response. Supported resource paths are `created_by` and `monitor`. */
    include?: string;
    /** Specific offset to use as the beginning of the returned page. */
    "page[offset]"?: number;
    /** Maximum number of downtimes in the response. */
    "page[limit]"?: number;
  }) => Promise<ListDowntimesResponse>;

  /**
   * Schedule a downtime.
   */
  createDowntime: (input: {
    data: DowntimeCreateRequestData;
  }) => Promise<DowntimeResponse>;

  /**
   * Get downtime detail by `downtime_id`.
   */
  getDowntime: (input: {
    /** ID of the downtime to fetch. */
    downtime_id: string;
    /** Comma-separated list of resource paths for related resources to include in the response. Supported resource paths are `created_by` and `monitor`. */
    include?: string;
  }) => Promise<DowntimeResponse>;

  /**
   * Update a downtime by `downtime_id`.
   */
  updateDowntime: (input: {
    data: DowntimeUpdateRequestData;
    /** ID of the downtime to update. */
    downtime_id: string;
  }) => Promise<DowntimeResponse>;

  /**
   * Cancel a downtime.  **Note**: Downtimes canceled through the API are no longer active, but are retained for approximately two days before being permanently removed. The downtime may still appear in search results until it is permanently removed.
   */
  cancelDowntime: (input: {
    /** ID of the downtime to cancel. */
    downtime_id: string;
  }) => Promise<undefined>;

  /**
   * Search issues endpoint allows you to programmatically search for issues within your organization. This endpoint returns a list of issues that match a given search query, following the event search syntax. The search results are limited to a maximum of 100 issues per request.
   */
  searchIssues: (input: {
    data: IssuesSearchRequestData;
    /** Comma-separated list of relationship objects that should be included in the response. Possible values are `issue`, `issue.assignee`, `issue.case`, and `issue.team_owners`. */
    include?: (SearchIssuesIncludeQueryParameterItem)[];
  }) => Promise<IssuesSearchResponse>;

  /**
   * Retrieve the full details for a specific error tracking issue, including attributes and relationships.
   */
  getIssue: (input: {
    /** The identifier of the issue. */
    issue_id: string;
    /** Comma-separated list of relationship objects that should be included in the response. Possible values are `assignee`, `case`, and `team_owners`. */
    include?: (GetIssueIncludeQueryParameterItem)[];
  }) => Promise<IssueResponse>;

  /**
   * Update the assignee of an issue by `issue_id`.
   */
  updateIssueAssignee: (input: {
    data: IssueUpdateAssigneeRequestData;
    /** The identifier of the issue. */
    issue_id: string;
  }) => Promise<IssueResponse>;

  /**
   * Remove the assignee of an issue by `issue_id`.
   */
  deleteIssueAssignee: (input: {
    /** The identifier of the issue. */
    issue_id: string;
  }) => Promise<undefined>;

  /**
   * Update the state of an issue by `issue_id`. Use this endpoint to move an issue between states such as `OPEN`, `RESOLVED`, or `IGNORED`.
   */
  updateIssueState: (input: {
    data: IssueUpdateStateRequestData;
    /** The identifier of the issue. */
    issue_id: string;
  }) => Promise<IssueResponse>;

  /**
   * List endpoint returns events that match an events search query. [Results are paginated similarly to logs](https://docs.datadoghq.com/logs/guide/collect-multiple-logs-with-pagination).  Use this endpoint to see your latest events.
   */
  listEvents: (input: {
    /** Search query following events syntax. */
    "filter[query]"?: string;
    /** Minimum timestamp for requested events, in milliseconds. */
    "filter[from]"?: string;
    /** Maximum timestamp for requested events, in milliseconds. */
    "filter[to]"?: string;
    sort?: EventsSort;
    /** List following results with a cursor provided in the previous query. */
    "page[cursor]"?: string;
    /** Maximum number of events in the response. */
    "page[limit]"?: number;
  }) => Promise<EventsListResponse>;

  /**
   * This endpoint allows you to publish events.  **Note:** To utilize this endpoint with our client libraries, please ensure you are using the latest version released on or after July 1, 2025. Earlier versions do not support this functionality.  **Important:** Upgrade to the latest client library version to use the updated endpoint at `https://event-management-intake.{site}/api/v2/events`. Older client library versions of the Post an event (v2) API send requests to a deprecated endpoint (`https://api.{site}/api/v2/events`).  ✅ **Only events with the `change` or `alert` category** are in General Availability. For change events, see [Change Tracking](https://docs.datadoghq.com/change_tracking) for more details.  ❌ For use cases involving other event categories, use the V1 endpoint or reach out to [support](https://www.datadoghq.com/support/).
   */
  createEvent: (input: {
    data: EventCreateRequest;
  }) => Promise<EventCreateResponsePayload>;

  /**
   * List endpoint returns events that match an events search query. [Results are paginated similarly to logs](https://docs.datadoghq.com/logs/guide/collect-multiple-logs-with-pagination).  Use this endpoint to build complex events filtering and search.
   */
  searchEvents: (input: {
    filter?: EventsQueryFilter;
    options?: EventsQueryOptions;
    page?: EventsRequestPage;
    sort?: EventsSort;
  }) => Promise<EventsListResponse>;

  /**
   * Get the details of an event by `event_id`.
   */
  getEvent: (input: {
    /** The UID of the event. */
    event_id: string;
  }) => Promise<V2EventResponse>;

  /**
   * Returns a list of feature flags for the organization. Supports filtering by key and archived status.
   */
  listFeatureFlags: (input: {
    /** Filter feature flags by key (partial matching). */
    key?: string;
    /** Filter by archived status. */
    is_archived?: boolean;
    /** Maximum number of results to return. */
    limit?: number;
    /** Number of results to skip. */
    offset?: number;
  }) => Promise<ListFeatureFlagsResponse>;

  /**
   * Creates a new feature flag with variants.
   */
  createFeatureFlag: (input: {
    data: CreateFeatureFlagData;
  }) => Promise<FeatureFlagResponse>;

  /**
   * Returns a list of environments for the organization. Supports filtering by name and key.
   */
  listFeatureFlagsEnvironments: (input: {
    /** Filter environments by name (partial matching). */
    name?: string;
    /** Filter environments by key (partial matching). */
    key?: string;
    /** Maximum number of results to return. */
    limit?: number;
    /** Number of results to skip. */
    offset?: number;
  }) => Promise<ListEnvironmentsResponse>;

  /**
   * Creates a new environment for organizing feature flags.
   */
  createFeatureFlagsEnvironment: (input: {
    data: CreateEnvironmentData;
  }) => Promise<EnvironmentResponse>;

  /**
   * Returns the details of a specific environment.
   */
  getFeatureFlagsEnvironment: (input: {
    /** The ID of the environment. */
    environment_id: string;
  }) => Promise<EnvironmentResponse>;

  /**
   * Updates an existing environment's metadata such as  name and description.
   */
  updateFeatureFlagsEnvironment: (input: {
    data: UpdateEnvironmentData;
    /** The ID of the environment. */
    environment_id: string;
  }) => Promise<EnvironmentResponse>;

  /**
   * Deletes an environment. This operation cannot be undone.
   */
  deleteFeatureFlagsEnvironment: (input: {
    /** The ID of the environment. */
    environment_id: string;
  }) => Promise<undefined>;

  /**
   * Pauses a progressive rollout while preserving rollout state.
   */
  pauseExposureSchedule: (input: {
    /** The ID of the exposure schedule. */
    exposure_schedule_id: string;
  }) => Promise<AllocationExposureScheduleResponse>;

  /**
   * Resumes progression for a previously paused progressive rollout.
   */
  resumeExposureSchedule: (input: {
    /** The ID of the exposure schedule. */
    exposure_schedule_id: string;
  }) => Promise<AllocationExposureScheduleResponse>;

  /**
   * Starts a progressive rollout and begins progression.
   */
  startExposureSchedule: (input: {
    /** The ID of the exposure schedule. */
    exposure_schedule_id: string;
  }) => Promise<AllocationExposureScheduleResponse>;

  /**
   * Stops a progressive rollout and marks it as aborted.
   */
  stopExposureSchedule: (input: {
    /** The ID of the exposure schedule. */
    exposure_schedule_id: string;
  }) => Promise<AllocationExposureScheduleResponse>;

  /**
   * Returns the details of a specific feature flag including variants and environment status.
   */
  getFeatureFlag: (input: {
    /** The ID of the feature flag. */
    feature_flag_id: string;
  }) => Promise<FeatureFlagResponse>;

  /**
   * Updates an existing feature flag's metadata such as  name and description. Does not modify targeting rules or allocations.
   */
  updateFeatureFlag: (input: {
    data: UpdateFeatureFlagData;
    /** The ID of the feature flag. */
    feature_flag_id: string;
  }) => Promise<FeatureFlagResponse>;

  /**
   * Archives a feature flag. Archived flags are hidden from the main list but remain accessible and can be unarchived.
   */
  archiveFeatureFlag: (input: {
    /** The ID of the feature flag. */
    feature_flag_id: string;
  }) => Promise<FeatureFlagResponse>;

  /**
   * Creates a new targeting rule (allocation) for a specific feature flag in a specific environment.
   */
  createAllocationsForFeatureFlagInEnvironment: (input: {
    data: AllocationDataRequest;
    /** The ID of the feature flag. */
    feature_flag_id: string;
    /** The ID of the environment. */
    environment_id: string;
  }) => Promise<AllocationResponse>;

  /**
   * Updates targeting rules (allocations) for a specific feature flag in a specific environment. This operation replaces the existing allocation set with the request payload.
   */
  updateAllocationsForFeatureFlagInEnvironment: (input: {
    /** Targeting rules (allocations) to replace existing ones with. */
    data: (AllocationDataRequest)[];
    /** The ID of the feature flag. */
    feature_flag_id: string;
    /** The ID of the environment. */
    environment_id: string;
  }) => Promise<ListAllocationsResponse>;

  /**
   * Disable a feature flag in a specific environment.
   */
  disableFeatureFlagEnvironment: (input: {
    /** The ID of the feature flag. */
    feature_flag_id: string;
    /** The ID of the environment. */
    environment_id: string;
  }) => Promise<undefined>;

  /**
   * Enable a feature flag in a specific environment.
   */
  enableFeatureFlagEnvironment: (input: {
    /** The ID of the feature flag. */
    feature_flag_id: string;
    /** The ID of the environment. */
    environment_id: string;
  }) => Promise<undefined>;

  /**
   * Unarchives a previously archived feature flag, making it visible in the main list again.
   */
  unarchiveFeatureFlag: (input: {
    /** The ID of the feature flag. */
    feature_flag_id: string;
  }) => Promise<FeatureFlagResponse>;

  /**
   * Retrieve the High Availability Multi-Region (HAMR) organization connection details for the authenticated organization. This endpoint returns information about the HAMR connection configuration, including the target organization, datacenter, status, and whether this is the primary or secondary organization in the HAMR relationship.
   */
  getHamrOrgConnection: () => Promise<HamrOrgConnectionResponse>;

  /**
   * Create or update the High Availability Multi-Region (HAMR) organization connection. This endpoint allows you to configure the HAMR connection between the authenticated organization and a target organization, including setting the connection status (ONBOARDING, PASSIVE, FAILOVER, ACTIVE, RECOVERY)
   */
  createHamrOrgConnection: (input: {
    data: HamrOrgConnectionDataRequest;
  }) => Promise<HamrOrgConnectionResponse>;

  /**
   * Get all incidents for the user's organization.
   */
  listIncidents: (input: {
    /** Specifies which types of related objects should be included in the response. */
    include?: (IncidentRelatedObject)[];
    /** Size for a given page. The maximum allowed value is 100. */
    "page[size]"?: number;
    /** Specific offset to use as the beginning of the returned page. */
    "page[offset]"?: number;
  }) => Promise<IncidentsResponse>;

  /**
   * Create an incident.
   */
  createIncident: (input: {
    data: IncidentCreateData;
  }) => Promise<IncidentResponse>;

  /**
   * Retrieve a list of global incident handles.
   */
  listGlobalIncidentHandles: (input: {
    /** Comma-separated list of related resources to include in the response */
    include?: string;
  }) => Promise<IncidentHandlesResponse>;

  /**
   * Create a new global incident handle.
   */
  createGlobalIncidentHandle: (input: {
    data: IncidentHandleDataRequest;
    /** Comma-separated list of related resources to include in the response */
    include?: string;
  }) => Promise<IncidentHandleResponse>;

  /**
   * Update an existing global incident handle.
   */
  updateGlobalIncidentHandle: (input: {
    data: IncidentHandleDataRequest;
    /** Comma-separated list of related resources to include in the response */
    include?: string;
  }) => Promise<IncidentHandleResponse>;

  /**
   * Delete a global incident handle.
   */
  deleteGlobalIncidentHandle: () => Promise<undefined>;

  /**
   * Retrieve global incident settings for the organization.
   */
  getGlobalIncidentSettings: () => Promise<GlobalIncidentSettingsResponse>;

  /**
   * Update global incident settings for the organization.
   */
  updateGlobalIncidentSettings: (input: {
    data: GlobalIncidentSettingsDataRequest;
  }) => Promise<GlobalIncidentSettingsResponse>;

  /**
   * Lists all notification rules for the organization. Optionally filter by incident type.
   */
  listIncidentNotificationRules: (input: {
    /** Comma-separated list of resources to include. Supported values: `created_by_user`, `last_modified_by_user`, `incident_type`, `notification_template` */
    include?: string;
  }) => Promise<IncidentNotificationRuleArray>;

  /**
   * Creates a new notification rule.
   */
  createIncidentNotificationRule: (input: {
    data: IncidentNotificationRuleCreateData;
  }) => Promise<IncidentNotificationRule>;

  /**
   * Retrieves a specific notification rule by its ID.
   */
  getIncidentNotificationRule: (input: {
    /** The ID of the notification rule. */
    id: string;
    /** Comma-separated list of resources to include. Supported values: `created_by_user`, `last_modified_by_user`, `incident_type`, `notification_template` */
    include?: string;
  }) => Promise<IncidentNotificationRule>;

  /**
   * Updates an existing notification rule with a complete replacement.
   */
  updateIncidentNotificationRule: (input: {
    data: IncidentNotificationRuleUpdateData;
    /** The ID of the notification rule. */
    id: string;
    /** Comma-separated list of resources to include. Supported values: `created_by_user`, `last_modified_by_user`, `incident_type`, `notification_template` */
    include?: string;
  }) => Promise<IncidentNotificationRule>;

  /**
   * Deletes a notification rule by its ID.
   */
  deleteIncidentNotificationRule: (input: {
    /** The ID of the notification rule. */
    id: string;
    /** Comma-separated list of resources to include. Supported values: `created_by_user`, `last_modified_by_user`, `incident_type`, `notification_template` */
    include?: string;
  }) => Promise<undefined>;

  /**
   * Lists all notification templates. Optionally filter by incident type.
   */
  listIncidentNotificationTemplates: (input: {
    /** Optional incident type ID filter. */
    "filter[incident-type]"?: string;
    /** Comma-separated list of relationships to include. Supported values: `created_by_user`, `last_modified_by_user`, `incident_type` */
    include?: string;
  }) => Promise<IncidentNotificationTemplateArray>;

  /**
   * Creates a new notification template.
   */
  createIncidentNotificationTemplate: (input: {
    data: IncidentNotificationTemplateCreateData;
  }) => Promise<IncidentNotificationTemplate>;

  /**
   * Retrieves a specific notification template by its ID.
   */
  getIncidentNotificationTemplate: (input: {
    /** The ID of the notification template. */
    id: string;
    /** Comma-separated list of relationships to include. Supported values: `created_by_user`, `last_modified_by_user`, `incident_type` */
    include?: string;
  }) => Promise<IncidentNotificationTemplate>;

  /**
   * Updates an existing notification template's attributes.
   */
  updateIncidentNotificationTemplate: (input: {
    data: IncidentNotificationTemplateUpdateData;
    /** The ID of the notification template. */
    id: string;
    /** Comma-separated list of relationships to include. Supported values: `created_by_user`, `last_modified_by_user`, `incident_type` */
    include?: string;
  }) => Promise<IncidentNotificationTemplate>;

  /**
   * Deletes a notification template by its ID.
   */
  deleteIncidentNotificationTemplate: (input: {
    /** The ID of the notification template. */
    id: string;
    /** Comma-separated list of relationships to include. Supported values: `created_by_user`, `last_modified_by_user`, `incident_type` */
    include?: string;
  }) => Promise<undefined>;

  /**
   * Retrieve a list of all postmortem templates for incidents.
   */
  listIncidentPostmortemTemplates: () => Promise<PostmortemTemplatesResponse>;

  /**
   * Create a new postmortem template for incidents.
   */
  createIncidentPostmortemTemplate: (input: {
    data: PostmortemTemplateDataRequest;
  }) => Promise<PostmortemTemplateResponse>;

  /**
   * Retrieve details of a specific postmortem template.
   */
  getIncidentPostmortemTemplate: (input: {
    /** The ID of the postmortem template */
    template_id: string;
  }) => Promise<PostmortemTemplateResponse>;

  /**
   * Update an existing postmortem template.
   */
  updateIncidentPostmortemTemplate: (input: {
    data: PostmortemTemplateDataRequest;
    /** The ID of the postmortem template */
    template_id: string;
  }) => Promise<PostmortemTemplateResponse>;

  /**
   * Delete a postmortem template.
   */
  deleteIncidentPostmortemTemplate: (input: {
    /** The ID of the postmortem template */
    template_id: string;
  }) => Promise<undefined>;

  /**
   * Get all incident types.
   */
  listIncidentTypes: (input: {
    /** Include deleted incident types in the response. */
    include_deleted?: boolean;
  }) => Promise<IncidentTypeListResponse>;

  /**
   * Create an incident type.
   */
  createIncidentType: (input: {
    data: IncidentTypeCreateData;
  }) => Promise<IncidentTypeResponse>;

  /**
   * Get incident type details.
   */
  getIncidentType: (input: {
    /** The UUID of the incident type. */
    incident_type_id: string;
  }) => Promise<IncidentTypeResponse>;

  /**
   * Update an incident type.
   */
  updateIncidentType: (input: {
    data: IncidentTypePatchData;
    /** The UUID of the incident type. */
    incident_type_id: string;
  }) => Promise<IncidentTypeResponse>;

  /**
   * Delete an incident type.
   */
  deleteIncidentType: (input: {
    /** The UUID of the incident type. */
    incident_type_id: string;
  }) => Promise<undefined>;

  /**
   * Get a list of all incident user-defined fields.
   */
  listIncidentUserDefinedFields: (input: {
    /** The number of results to return per page. Must be between 0 and 1000. */
    "page[size]"?: number;
    /** The page number to retrieve, starting at 0. */
    "page[number]"?: number;
    /** When true, include soft-deleted fields in the response. */
    "include-deleted"?: boolean;
    /** Filter results to fields associated with the given incident type UUID. */
    "filter[incident-type]"?: string;
    /** Comma-separated list of related resources to include. Supported values are "last_modified_by_user", "created_by_user", and "incident_type". */
    include?: string;
  }) => Promise<IncidentUserDefinedFieldListResponse>;

  /**
   * Create an incident user-defined field.
   */
  createIncidentUserDefinedField: (input: {
    data: IncidentUserDefinedFieldCreateData;
    /** Comma-separated list of related resources to include. Supported values are "last_modified_by_user", "created_by_user", and "incident_type". */
    include?: string;
  }) => Promise<IncidentUserDefinedFieldResponse>;

  /**
   * Get details of an incident user-defined field.
   */
  getIncidentUserDefinedField: (input: {
    /** The ID of the incident user-defined field. */
    field_id: string;
    /** Comma-separated list of related resources to include. Supported values are "last_modified_by_user", "created_by_user", and "incident_type". */
    include?: string;
  }) => Promise<IncidentUserDefinedFieldResponse>;

  /**
   * Update an incident user-defined field.
   */
  updateIncidentUserDefinedField: (input: {
    data: IncidentUserDefinedFieldUpdateData;
    /** The ID of the incident user-defined field. */
    field_id: string;
    /** Comma-separated list of related resources to include. Supported values are "last_modified_by_user", "created_by_user", and "incident_type". */
    include?: string;
  }) => Promise<IncidentUserDefinedFieldResponse>;

  /**
   * Delete an incident user-defined field.
   */
  deleteIncidentUserDefinedField: (input: {
    /** The ID of the incident user-defined field. */
    field_id: string;
  }) => Promise<undefined>;

  /**
   * Import an incident from an external system. This endpoint allows you to create incidents with historical data such as custom timestamps for detection, declaration, and resolution. Imported incidents do not execute integrations or notification rules.
   */
  importIncident: (input: {
    data: IncidentImportRequestData;
    /** Specifies which related object types to include in the response when importing an incident. */
    include?: (IncidentImportRelatedObject)[];
  }) => Promise<IncidentImportResponse>;

  /**
   * Search for incidents matching a certain query.
   */
  searchIncidents: (input: {
    include?: IncidentRelatedObject;
    /** Specifies which incidents should be returned. The query can contain any number of incident facets joined by `ANDs`, along with multiple values for each of those facets joined by `OR`s. For example: `state:active AND severity:(SEV-2 OR SEV-1)`. */
    query: string;
    sort?: IncidentSearchSortOrder;
    /** Size for a given page. The maximum allowed value is 100. */
    "page[size]"?: number;
    /** Specific offset to use as the beginning of the returned page. */
    "page[offset]"?: number;
  }) => Promise<IncidentSearchResponse>;

  /**
   * Get the details of an incident by `incident_id`.
   */
  getIncident: (input: {
    /** The UUID of the incident. */
    incident_id: string;
    /** Specifies which types of related objects should be included in the response. */
    include?: (IncidentRelatedObject)[];
  }) => Promise<IncidentResponse>;

  /**
   * Updates an incident. Provide only the attributes that should be updated as this request is a partial update.
   */
  updateIncident: (input: {
    data: IncidentUpdateData;
    /** The UUID of the incident. */
    incident_id: string;
    /** Specifies which types of related objects should be included in the response. */
    include?: (IncidentRelatedObject)[];
  }) => Promise<IncidentResponse>;

  /**
   * Deletes an existing incident from the users organization.
   */
  deleteIncident: (input: {
    /** The UUID of the incident. */
    incident_id: string;
  }) => Promise<undefined>;

  /**
   * List incident attachments.
   */
  listIncidentAttachments: (input: {
    /** The UUID of the incident. */
    incident_id: string;
    /** Filter attachments by type. Supported values are `1` (`postmortem`) and `2` (`link`). */
    "filter[attachment_type]"?: string;
    /** Resource to include in the response. Supported value: `last_modified_by_user`. */
    include?: string;
  }) => Promise<AttachmentArray>;

  /**
   * Create an incident attachment.
   */
  createIncidentAttachment: (input: {
    data?: CreateAttachmentRequestData;
    /** The UUID of the incident. */
    incident_id: string;
    /** Resource to include in the response. Supported value: `last_modified_by_user`. */
    include?: string;
  }) => Promise<Attachment>;

  /**
   * Create a postmortem attachment for an incident.  The endpoint accepts markdown for notebooks created in Confluence or Google Docs. Postmortems created from notebooks need to be formatted using frontend notebook cells, in addition to markdown format.
   */
  createIncidentPostmortemAttachment: (input: {
    data: PostmortemAttachmentRequestData;
    /** The ID of the incident */
    incident_id: string;
  }) => Promise<Attachment>;

  /**
   * Update incident attachment
   */
  updateIncidentAttachment: (input: {
    data?: PatchAttachmentRequestData;
    /** The UUID of the incident. */
    incident_id: string;
    /** The ID of the attachment. */
    attachment_id: string;
    /** Resource to include in the response. Supported value: `last_modified_by_user`. */
    include?: string;
  }) => Promise<Attachment>;

  /**
   * Delete incident attachment
   */
  deleteIncidentAttachment: (input: {
    /** The UUID of the incident. */
    incident_id: string;
    /** The ID of the attachment. */
    attachment_id: string;
  }) => Promise<undefined>;

  /**
   * Get all impacts for an incident.
   */
  listIncidentImpacts: (input: {
    /** The UUID of the incident. */
    incident_id: string;
    /** Specifies which related resources should be included in the response. */
    include?: (IncidentImpactRelatedObject)[];
  }) => Promise<IncidentImpactsResponse>;

  /**
   * Create an impact for an incident.
   */
  createIncidentImpact: (input: {
    data: IncidentImpactCreateData;
    /** The UUID of the incident. */
    incident_id: string;
    /** Specifies which related resources should be included in the response. */
    include?: (IncidentImpactRelatedObject)[];
  }) => Promise<IncidentImpactResponse>;

  /**
   * Delete an incident impact.
   */
  deleteIncidentImpact: (input: {
    /** The UUID of the incident. */
    incident_id: string;
    /** The UUID of the incident impact. */
    impact_id: string;
  }) => Promise<undefined>;

  /**
   * Get all integration metadata for an incident.
   */
  listIncidentIntegrations: (input: {
    /** The UUID of the incident. */
    incident_id: string;
  }) => Promise<IncidentIntegrationMetadataListResponse>;

  /**
   * Create an incident integration metadata.
   */
  createIncidentIntegration: (input: {
    data: IncidentIntegrationMetadataCreateData;
    /** The UUID of the incident. */
    incident_id: string;
  }) => Promise<IncidentIntegrationMetadataResponse>;

  /**
   * Get incident integration metadata details.
   */
  getIncidentIntegration: (input: {
    /** The UUID of the incident. */
    incident_id: string;
    /** The UUID of the incident integration metadata. */
    integration_metadata_id: string;
  }) => Promise<IncidentIntegrationMetadataResponse>;

  /**
   * Update an existing incident integration metadata.
   */
  updateIncidentIntegration: (input: {
    data: IncidentIntegrationMetadataPatchData;
    /** The UUID of the incident. */
    incident_id: string;
    /** The UUID of the incident integration metadata. */
    integration_metadata_id: string;
  }) => Promise<IncidentIntegrationMetadataResponse>;

  /**
   * Delete an incident integration metadata.
   */
  deleteIncidentIntegration: (input: {
    /** The UUID of the incident. */
    incident_id: string;
    /** The UUID of the incident integration metadata. */
    integration_metadata_id: string;
  }) => Promise<undefined>;

  /**
   * Get all todos for an incident.
   */
  listIncidentTodos: (input: {
    /** The UUID of the incident. */
    incident_id: string;
  }) => Promise<IncidentTodoListResponse>;

  /**
   * Create an incident todo.
   */
  createIncidentTodo: (input: {
    data: IncidentTodoCreateData;
    /** The UUID of the incident. */
    incident_id: string;
  }) => Promise<IncidentTodoResponse>;

  /**
   * Get incident todo details.
   */
  getIncidentTodo: (input: {
    /** The UUID of the incident. */
    incident_id: string;
    /** The UUID of the incident todo. */
    todo_id: string;
  }) => Promise<IncidentTodoResponse>;

  /**
   * Update an incident todo.
   */
  updateIncidentTodo: (input: {
    data: IncidentTodoPatchData;
    /** The UUID of the incident. */
    incident_id: string;
    /** The UUID of the incident todo. */
    todo_id: string;
  }) => Promise<IncidentTodoResponse>;

  /**
   * Delete an incident todo.
   */
  deleteIncidentTodo: (input: {
    /** The UUID of the incident. */
    incident_id: string;
    /** The UUID of the incident todo. */
    todo_id: string;
  }) => Promise<undefined>;

  /**
   * Get a list of AWS Account Integration Configs.
   */
  listAwsAccounts: (input: {
    /** Optional query parameter to filter accounts by AWS Account ID. If not provided, all accounts are returned. */
    aws_account_id?: string;
  }) => Promise<AwsAccountsResponse>;

  /**
   * Create a new AWS Account Integration Config.
   */
  createAwsAccount: (input: {
    data: AwsAccountCreateRequestData;
  }) => Promise<AwsAccountResponse>;

  /**
   * Get an AWS Account Integration Config by config ID.
   */
  getAwsAccount: (input: {
    /** Unique Datadog ID of the AWS Account Integration Config. To get the config ID for an account, use the [List all AWS integrations](https://docs.datadoghq.com/api/latest/aws-integration/#list-all-aws-integrations) endpoint and query by AWS Account ID. */
    aws_account_config_id: string;
  }) => Promise<AwsAccountResponse>;

  /**
   * Update an AWS Account Integration Config by config ID.
   */
  updateAwsAccount: (input: {
    data: AwsAccountUpdateRequestData;
    /** Unique Datadog ID of the AWS Account Integration Config. To get the config ID for an account, use the [List all AWS integrations](https://docs.datadoghq.com/api/latest/aws-integration/#list-all-aws-integrations) endpoint and query by AWS Account ID. */
    aws_account_config_id: string;
  }) => Promise<AwsAccountResponse>;

  /**
   * Delete an AWS Account Integration Config by config ID.
   */
  deleteAwsAccount: (input: {
    /** Unique Datadog ID of the AWS Account Integration Config. To get the config ID for an account, use the [List all AWS integrations](https://docs.datadoghq.com/api/latest/aws-integration/#list-all-aws-integrations) endpoint and query by AWS Account ID. */
    aws_account_config_id: string;
  }) => Promise<undefined>;

  /**
   * Get the Cloud Cost Management config for an AWS Account Integration Config using Cost and Usage Report (CUR) 2.0 by config ID.
   */
  getAwsAccountCcmConfig: (input: {
    /** Unique Datadog ID of the AWS Account Integration Config. To get the config ID for an account, use the [List all AWS integrations](https://docs.datadoghq.com/api/latest/aws-integration/#list-all-aws-integrations) endpoint and query by AWS Account ID. */
    aws_account_config_id: string;
  }) => Promise<AwsCcmConfigResponse>;

  /**
   * Create the Cloud Cost Management config for an AWS Account Integration Config using Cost and Usage Report (CUR) 2.0 by config ID.
   */
  createAwsAccountCcmConfig: (input: {
    data: AwsCcmConfigRequestData;
    /** Unique Datadog ID of the AWS Account Integration Config. To get the config ID for an account, use the [List all AWS integrations](https://docs.datadoghq.com/api/latest/aws-integration/#list-all-aws-integrations) endpoint and query by AWS Account ID. */
    aws_account_config_id: string;
  }) => Promise<AwsCcmConfigResponse>;

  /**
   * Update the Cloud Cost Management config for an AWS Account Integration Config using Cost and Usage Report (CUR) 2.0 by config ID.
   */
  updateAwsAccountCcmConfig: (input: {
    data: AwsCcmConfigRequestData;
    /** Unique Datadog ID of the AWS Account Integration Config. To get the config ID for an account, use the [List all AWS integrations](https://docs.datadoghq.com/api/latest/aws-integration/#list-all-aws-integrations) endpoint and query by AWS Account ID. */
    aws_account_config_id: string;
  }) => Promise<AwsCcmConfigResponse>;

  /**
   * Delete the Cloud Cost Management config for an AWS Account Integration Config using Cost and Usage Report (CUR) 2.0 by config ID.
   */
  deleteAwsAccountCcmConfig: (input: {
    /** Unique Datadog ID of the AWS Account Integration Config. To get the config ID for an account, use the [List all AWS integrations](https://docs.datadoghq.com/api/latest/aws-integration/#list-all-aws-integrations) endpoint and query by AWS Account ID. */
    aws_account_config_id: string;
  }) => Promise<undefined>;

  /**
   * Get a list of available AWS CloudWatch namespaces that can send metrics to Datadog.
   */
  listAwsNamespaces: () => Promise<AwsNamespacesResponse>;

  /**
   * Get all Amazon EventBridge sources.
   */
  listAwsEventBridgeSources: () => Promise<AwsEventBridgeListResponse>;

  /**
   * Create an Amazon EventBridge source.
   */
  createAwsEventBridgeSource: (input: {
    data: AwsEventBridgeCreateRequestData;
  }) => Promise<AwsEventBridgeCreateResponse>;

  /**
   * Delete an Amazon EventBridge source.
   */
  deleteAwsEventBridgeSource: (input: {
    data: AwsEventBridgeDeleteRequestData;
  }) => Promise<AwsEventBridgeDeleteResponse>;

  /**
   * Generate a new external ID for AWS role-based authentication.
   */
  createNewAwsExternalId: () => Promise<AwsNewExternalIdResponse>;

  /**
   * Get all AWS IAM permissions required for the AWS integration.
   */
  getAwsIntegrationIamPermissions: () => Promise<AwsIntegrationIamPermissionsResponse>;

  /**
   * Get all resource collection AWS IAM permissions required for the AWS integration.
   */
  getAwsIntegrationIamPermissionsResourceCollection: () => Promise<AwsIntegrationIamPermissionsResponse>;

  /**
   * Get all standard AWS IAM permissions required for the AWS integration.
   */
  getAwsIntegrationIamPermissionsStandard: () => Promise<AwsIntegrationIamPermissionsResponse>;

  /**
   * Get a list of AWS services that can send logs to Datadog.
   */
  listAwsLogsServices: () => Promise<AwsLogsServicesResponse>;

  /**
   * List all GCP STS-enabled service accounts configured in your Datadog account.
   */
  listGcpstsAccounts: () => Promise<GcpstsServiceAccountsResponse>;

  /**
   * Create a new entry within Datadog for your STS enabled service account.
   */
  createGcpstsAccount: (input: {
    data?: GcpstsServiceAccountData;
  }) => Promise<GcpstsServiceAccountResponse>;

  /**
   * Update an STS enabled service account.
   */
  updateGcpstsAccount: (input: {
    data?: GcpstsServiceAccountUpdateRequestData;
    /** Your GCP STS enabled service account's unique ID. */
    account_id: string;
  }) => Promise<GcpstsServiceAccountResponse>;

  /**
   * Delete an STS enabled GCP account from within Datadog.
   */
  deleteGcpstsAccount: (input: {
    /** Your GCP STS enabled service account's unique ID. */
    account_id: string;
  }) => Promise<undefined>;

  /**
   * List your Datadog-GCP STS delegate account configured in your Datadog account.
   */
  getGcpstsDelegate: () => Promise<GcpstsDelegateAccountResponse>;

  /**
   * Create a Datadog GCP principal.
   */
  makeGcpstsDelegate: (input: {
    body?: { [key: string]: unknown };
  }) => Promise<GcpstsDelegateAccountResponse>;

  /**
   * Get the resource name and organization binding ID of a space in the Datadog Google Chat integration.
   */
  getSpaceByDisplayName: (input: {
    /** The Google Chat domain name. */
    domain_name: string;
    /** The Google Chat space display name. */
    space_display_name: string;
  }) => Promise<GoogleChatAppNamedSpaceResponse>;

  /**
   * Get a list of all organization handles from the Datadog Google Chat integration.
   */
  listOrganizationHandles: (input: {
    /** Your organization binding ID. */
    organization_binding_id: string;
  }) => Promise<GoogleChatOrganizationHandlesResponse>;

  /**
   * Create an organization handle in the Datadog Google Chat integration.
   */
  createOrganizationHandle: (input: {
    data: GoogleChatCreateOrganizationHandleRequestData;
    type: GoogleChatOrganizationHandleType;
    /** Your organization binding ID. */
    organization_binding_id: string;
  }) => Promise<GoogleChatOrganizationHandleResponse>;

  /**
   * Get an organization handle from the Datadog Google Chat integration.
   */
  getOrganizationHandle: (input: {
    /** Your organization binding ID. */
    organization_binding_id: string;
    /** Your organization handle ID. */
    handle_id: string;
  }) => Promise<GoogleChatOrganizationHandleResponse>;

  /**
   * Update an organization handle from the Datadog Google Chat integration.
   */
  updateOrganizationHandle: (input: {
    data: GoogleChatUpdateOrganizationHandleRequestData;
    type: GoogleChatOrganizationHandleType;
    /** Your organization binding ID. */
    organization_binding_id: string;
    /** Your organization handle ID. */
    handle_id: string;
  }) => Promise<GoogleChatOrganizationHandleResponse>;

  /**
   * Delete an organization handle from the Datadog Google Chat integration.
   */
  deleteOrganizationHandle: (input: {
    /** Your organization binding ID. */
    organization_binding_id: string;
    /** Your organization handle ID. */
    handle_id: string;
  }) => Promise<undefined>;

  /**
   * Get all Jira accounts for the organization.
   */
  listJiraAccounts: () => Promise<JiraAccountsResponse>;

  /**
   * Delete a Jira account by ID.
   */
  deleteJiraAccount: (input: {
    /** The ID of the Jira account to delete */
    account_id: string;
  }) => Promise<undefined>;

  /**
   * Get all Jira issue templates for the organization.
   */
  listJiraIssueTemplates: () => Promise<JiraIssueTemplatesResponse>;

  /**
   * Create a new Jira issue template.
   */
  createJiraIssueTemplate: (input: {
    data?: JiraIssueTemplateCreateRequestData;
  }) => Promise<JiraIssueTemplateResponse>;

  /**
   * Get a Jira issue template by ID.
   */
  getJiraIssueTemplate: (input: {
    /** The ID of the Jira issue template to retrieve */
    issue_template_id: string;
  }) => Promise<JiraIssueTemplateResponse>;

  /**
   * Update a Jira issue template by ID.
   */
  updateJiraIssueTemplate: (input: {
    data: JiraIssueTemplateUpdateRequestData;
    /** The ID of the Jira issue template to update */
    issue_template_id: string;
  }) => Promise<JiraIssueTemplateResponse>;

  /**
   * Delete a Jira issue template by ID.
   */
  deleteJiraIssueTemplate: (input: {
    /** The ID of the Jira issue template to delete */
    issue_template_id: string;
  }) => Promise<undefined>;

  /**
   * Get the tenant, team, and channel ID of a channel in the Datadog Microsoft Teams integration.
   */
  getChannelByName: (input: {
    /** Your tenant name. */
    tenant_name: string;
    /** Your team name. */
    team_name: string;
    /** Your channel name. */
    channel_name: string;
  }) => Promise<MicrosoftTeamsGetChannelByNameResponse>;

  /**
   * Get a list of all tenant-based handles from the Datadog Microsoft Teams integration.
   */
  listTenantBasedHandles: (input: {
    /** Your tenant id. */
    tenant_id?: string;
    /** Your tenant-based handle name. */
    name?: string;
  }) => Promise<MicrosoftTeamsTenantBasedHandlesResponse>;

  /**
   * Create a tenant-based handle in the Datadog Microsoft Teams integration.
   */
  createTenantBasedHandle: (input: {
    data: MicrosoftTeamsTenantBasedHandleRequestData;
  }) => Promise<MicrosoftTeamsTenantBasedHandleResponse>;

  /**
   * Get the tenant, team, and channel information of a tenant-based handle from the Datadog Microsoft Teams integration.
   */
  getTenantBasedHandle: (input: {
    /** Your tenant-based handle id. */
    handle_id: string;
  }) => Promise<MicrosoftTeamsTenantBasedHandleResponse>;

  /**
   * Update a tenant-based handle from the Datadog Microsoft Teams integration.
   */
  updateTenantBasedHandle: (input: {
    data: MicrosoftTeamsUpdateTenantBasedHandleRequestData;
    /** Your tenant-based handle id. */
    handle_id: string;
  }) => Promise<MicrosoftTeamsTenantBasedHandleResponse>;

  /**
   * Delete a tenant-based handle from the Datadog Microsoft Teams integration.
   */
  deleteTenantBasedHandle: (input: {
    /** Your tenant-based handle id. */
    handle_id: string;
  }) => Promise<undefined>;

  /**
   * Get a list of all Workflows webhook handles from the Datadog Microsoft Teams integration.
   */
  listWorkflowsWebhookHandles: (input: {
    /** Your Workflows webhook handle name. */
    name?: string;
  }) => Promise<MicrosoftTeamsWorkflowsWebhookHandlesResponse>;

  /**
   * Create a Workflows webhook handle in the Datadog Microsoft Teams integration.
   */
  createWorkflowsWebhookHandle: (input: {
    data: MicrosoftTeamsWorkflowsWebhookHandleRequestData;
  }) => Promise<MicrosoftTeamsWorkflowsWebhookHandleResponse>;

  /**
   * Get the name of a Workflows webhook handle from the Datadog Microsoft Teams integration.
   */
  getWorkflowsWebhookHandle: (input: {
    /** Your Workflows webhook handle id. */
    handle_id: string;
  }) => Promise<MicrosoftTeamsWorkflowsWebhookHandleResponse>;

  /**
   * Update a Workflows webhook handle from the Datadog Microsoft Teams integration.
   */
  updateWorkflowsWebhookHandle: (input: {
    data: MicrosoftTeamsUpdateWorkflowsWebhookHandleRequestData;
    /** Your Workflows webhook handle id. */
    handle_id: string;
  }) => Promise<MicrosoftTeamsWorkflowsWebhookHandleResponse>;

  /**
   * Delete a Workflows webhook handle from the Datadog Microsoft Teams integration.
   */
  deleteWorkflowsWebhookHandle: (input: {
    /** Your Workflows webhook handle id. */
    handle_id: string;
  }) => Promise<undefined>;

  /**
   * Lists the products for a given tenancy. Returns the enabled/disabled status of Datadog products (such as Cloud Security Posture Management) for specific OCI tenancies.
   */
  listTenancyProducts: (input: {
    /** Comma-separated list of product keys to filter by. */
    productKeys: string;
  }) => Promise<TenancyProductsList>;

  /**
   * Get a list of all configured OCI tenancy integrations. Returns basic information about each tenancy including authentication credentials, region settings, and collection preferences for metrics, logs, and resources.
   */
  getTenancyConfigs: () => Promise<TenancyConfigList>;

  /**
   * Create a new tenancy config to establish monitoring and data collection from your OCI environment. Requires OCI authentication credentials and tenancy details. Warning: Datadog recommends interacting with this endpoint only through the Datadog web UI to ensure all necessary OCI resources have been created and configured properly.
   */
  createTenancyConfig: (input: {
    data: CreateTenancyConfigData;
  }) => Promise<TenancyConfig>;

  /**
   * Get a single tenancy config object by its OCID. Returns detailed configuration including authentication credentials, enabled services, region settings, and collection preferences.
   */
  getTenancyConfig: (input: {
    /** The OCID of the tenancy config to retrieve. */
    tenancy_ocid: string;
  }) => Promise<TenancyConfig>;

  /**
   * Update an existing tenancy config. You can modify authentication credentials, enable/disable collection types, update service filters, and change region settings. Warning: We recommend using the Datadog web UI to avoid unintended update effects.
   */
  updateTenancyConfig: (input: {
    data: UpdateTenancyConfigData;
    /** The OCID of the tenancy config to update. */
    tenancy_ocid: string;
  }) => Promise<TenancyConfig>;

  /**
   * Delete an existing tenancy config. This will stop all data collection from the specified OCI tenancy and remove the stored configuration. This operation cannot be undone.
   */
  deleteTenancyConfig: (input: {
    /** The OCID of the tenancy config to delete. */
    tenancy_ocid: string;
  }) => Promise<undefined>;

  /**
   * Get a list of all services from the Datadog Opsgenie integration.
   */
  listOpsgenieServices: () => Promise<OpsgenieServicesResponse>;

  /**
   * Create a new service object in the Opsgenie integration.
   */
  createOpsgenieService: (input: {
    data: OpsgenieServiceCreateData;
  }) => Promise<OpsgenieServiceResponse>;

  /**
   * Get a single service from the Datadog Opsgenie integration.
   */
  getOpsgenieService: (input: {
    /** The UUID of the service. */
    integration_service_id: string;
  }) => Promise<OpsgenieServiceResponse>;

  /**
   * Update a single service object in the Datadog Opsgenie integration.
   */
  updateOpsgenieService: (input: {
    data: OpsgenieServiceUpdateData;
    /** The UUID of the service. */
    integration_service_id: string;
  }) => Promise<OpsgenieServiceResponse>;

  /**
   * Delete a single service object in the Datadog Opsgenie integration.
   */
  deleteOpsgenieService: (input: {
    /** The UUID of the service. */
    integration_service_id: string;
  }) => Promise<undefined>;

  /**
   * Get all assignment groups for a ServiceNow instance.
   */
  listServiceNowAssignmentGroups: (input: {
    /** The ID of the ServiceNow instance */
    instance_id: string;
  }) => Promise<ServiceNowAssignmentGroupsResponse>;

  /**
   * Get all business services for a ServiceNow instance.
   */
  listServiceNowBusinessServices: (input: {
    /** The ID of the ServiceNow instance */
    instance_id: string;
  }) => Promise<ServiceNowBusinessServicesResponse>;

  /**
   * Get all ServiceNow templates for the organization.
   */
  listServiceNowTemplates: () => Promise<ServiceNowTemplatesResponse>;

  /**
   * Create a new ServiceNow template.
   */
  createServiceNowTemplate: (input: {
    data: ServiceNowTemplateCreateRequestData;
  }) => Promise<ServiceNowTemplateResponse>;

  /**
   * Get a ServiceNow template by ID.
   */
  getServiceNowTemplate: (input: {
    /** The ID of the ServiceNow template to retrieve */
    template_id: string;
  }) => Promise<ServiceNowTemplateResponse>;

  /**
   * Update a ServiceNow template by ID.
   */
  updateServiceNowTemplate: (input: {
    data: ServiceNowTemplateUpdateRequestData;
    /** The ID of the ServiceNow template to update */
    template_id: string;
  }) => Promise<ServiceNowTemplateResponse>;

  /**
   * Delete a ServiceNow template by ID.
   */
  deleteServiceNowTemplate: (input: {
    /** The ID of the ServiceNow template to delete */
    template_id: string;
  }) => Promise<undefined>;

  /**
   * Get all ServiceNow instances for the organization.
   */
  listServiceNowInstances: () => Promise<ServiceNowInstancesResponse>;

  /**
   * Get all users for a ServiceNow instance.
   */
  listServiceNowUsers: (input: {
    /** The ID of the ServiceNow instance */
    instance_id: string;
  }) => Promise<ServiceNowUsersResponse>;

  /**
   * List Integrations
   */
  listIntegrations: () => Promise<ListIntegrationsResponse>;

  /**
   * List Cloudflare accounts.
   */
  listCloudflareAccounts: () => Promise<CloudflareAccountsResponse>;

  /**
   * Create a Cloudflare account.
   */
  createCloudflareAccount: (input: {
    data: CloudflareAccountCreateRequestData;
  }) => Promise<CloudflareAccountResponse>;

  /**
   * Get a Cloudflare account.
   */
  getCloudflareAccount: (input: {
    /** None */
    account_id: string;
  }) => Promise<CloudflareAccountResponse>;

  /**
   * Update a Cloudflare account.
   */
  updateCloudflareAccount: (input: {
    data: CloudflareAccountUpdateRequestData;
    /** None */
    account_id: string;
  }) => Promise<CloudflareAccountResponse>;

  /**
   * Delete a Cloudflare account.
   */
  deleteCloudflareAccount: (input: {
    /** None */
    account_id: string;
  }) => Promise<undefined>;

  /**
   * List Confluent accounts.
   */
  listConfluentAccount: () => Promise<ConfluentAccountsResponse>;

  /**
   * Create a Confluent account.
   */
  createConfluentAccount: (input: {
    data: ConfluentAccountCreateRequestData;
  }) => Promise<ConfluentAccountResponse>;

  /**
   * Get the Confluent account with the provided account ID.
   */
  getConfluentAccount: (input: {
    /** Confluent Account ID. */
    account_id: string;
  }) => Promise<ConfluentAccountResponse>;

  /**
   * Update the Confluent account with the provided account ID.
   */
  updateConfluentAccount: (input: {
    data: ConfluentAccountUpdateRequestData;
    /** Confluent Account ID. */
    account_id: string;
  }) => Promise<ConfluentAccountResponse>;

  /**
   * Delete a Confluent account with the provided account ID.
   */
  deleteConfluentAccount: (input: {
    /** Confluent Account ID. */
    account_id: string;
  }) => Promise<undefined>;

  /**
   * Get a Confluent resource for the account associated with the provided ID.
   */
  listConfluentResource: (input: {
    /** Confluent Account ID. */
    account_id: string;
  }) => Promise<ConfluentResourcesResponse>;

  /**
   * Create a Confluent resource for the account associated with the provided ID.
   */
  createConfluentResource: (input: {
    data: ConfluentResourceRequestData;
    /** Confluent Account ID. */
    account_id: string;
  }) => Promise<ConfluentResourceResponse>;

  /**
   * Get a Confluent resource with the provided resource id for the account associated with the provided account ID.
   */
  getConfluentResource: (input: {
    /** Confluent Account ID. */
    account_id: string;
    /** Confluent Account Resource ID. */
    resource_id: string;
  }) => Promise<ConfluentResourceResponse>;

  /**
   * Update a Confluent resource with the provided resource id for the account associated with the provided account ID.
   */
  updateConfluentResource: (input: {
    data: ConfluentResourceRequestData;
    /** Confluent Account ID. */
    account_id: string;
    /** Confluent Account Resource ID. */
    resource_id: string;
  }) => Promise<ConfluentResourceResponse>;

  /**
   * Delete a Confluent resource with the provided resource id for the account associated with the provided account ID.
   */
  deleteConfluentResource: (input: {
    /** Confluent Account ID. */
    account_id: string;
    /** Confluent Account Resource ID. */
    resource_id: string;
  }) => Promise<undefined>;

  /**
   * List Fastly accounts.
   */
  listFastlyAccounts: () => Promise<FastlyAccountsResponse>;

  /**
   * Create a Fastly account.
   */
  createFastlyAccount: (input: {
    data: FastlyAccountCreateRequestData;
  }) => Promise<FastlyAccountResponse>;

  /**
   * Get a Fastly account.
   */
  getFastlyAccount: (input: {
    /** Fastly Account id. */
    account_id: string;
  }) => Promise<FastlyAccountResponse>;

  /**
   * Update a Fastly account.
   */
  updateFastlyAccount: (input: {
    data: FastlyAccountUpdateRequestData;
    /** Fastly Account id. */
    account_id: string;
  }) => Promise<FastlyAccountResponse>;

  /**
   * Delete a Fastly account.
   */
  deleteFastlyAccount: (input: {
    /** Fastly Account id. */
    account_id: string;
  }) => Promise<undefined>;

  /**
   * List Fastly services for an account.
   */
  listFastlyServices: (input: {
    /** Fastly Account id. */
    account_id: string;
  }) => Promise<FastlyServicesResponse>;

  /**
   * Create a Fastly service for an account.
   */
  createFastlyService: (input: {
    data: FastlyServiceData;
    /** Fastly Account id. */
    account_id: string;
  }) => Promise<FastlyServiceResponse>;

  /**
   * Get a Fastly service for an account.
   */
  getFastlyService: (input: {
    /** Fastly Account id. */
    account_id: string;
    /** Fastly Service ID. */
    service_id: string;
  }) => Promise<FastlyServiceResponse>;

  /**
   * Update a Fastly service for an account.
   */
  updateFastlyService: (input: {
    data: FastlyServiceData;
    /** Fastly Account id. */
    account_id: string;
    /** Fastly Service ID. */
    service_id: string;
  }) => Promise<FastlyServiceResponse>;

  /**
   * Delete a Fastly service for an account.
   */
  deleteFastlyService: (input: {
    /** Fastly Account id. */
    account_id: string;
    /** Fastly Service ID. */
    service_id: string;
  }) => Promise<undefined>;

  /**
   * List Okta accounts.
   */
  listOktaAccounts: () => Promise<OktaAccountsResponse>;

  /**
   * Create an Okta account.
   */
  createOktaAccount: (input: {
    data: OktaAccount;
  }) => Promise<OktaAccountResponse>;

  /**
   * Get an Okta account.
   */
  getOktaAccount: (input: {
    /** None */
    account_id: string;
  }) => Promise<OktaAccountResponse>;

  /**
   * Update an Okta account.
   */
  updateOktaAccount: (input: {
    data: OktaAccountUpdateRequestData;
    /** None */
    account_id: string;
  }) => Promise<OktaAccountResponse>;

  /**
   * Delete an Okta account.
   */
  deleteOktaAccount: (input: {
    /** None */
    account_id: string;
  }) => Promise<undefined>;

  /**
   * Returns the IP allowlist and its enabled or disabled state.
   */
  getIpAllowlist: () => Promise<IpAllowlistResponse>;

  /**
   * Edit the entries in the IP allowlist, and enable or disable it.
   */
  updateIpAllowlist: (input: {
    data: IpAllowlistData;
  }) => Promise<IpAllowlistResponse>;

  /**
   * List all LLM Observability experiments sorted by creation date, newest first.
   */
  listLlmObsExperiments: (input: {
    /** Filter experiments by project ID. Required if `filter[dataset_id]` is not provided. */
    "filter[project_id]"?: string;
    /** Filter experiments by dataset ID. */
    "filter[dataset_id]"?: string;
    /** Filter experiments by experiment ID. Can be specified multiple times. */
    "filter[id]"?: string;
    /** Use the Pagination cursor to retrieve the next page of results. */
    "page[cursor]"?: string;
    /** Maximum number of results to return per page. */
    "page[limit]"?: number;
  }) => Promise<LlmObsExperimentsResponse>;

  /**
   * Create a new LLM Observability experiment.
   */
  createLlmObsExperiment: (input: {
    data: LlmObsExperimentDataRequest;
  }) => Promise<LlmObsExperimentResponse>;

  /**
   * Delete one or more LLM Observability experiments.
   */
  deleteLlmObsExperiments: (input: {
    data: LlmObsDeleteExperimentsDataRequest;
  }) => Promise<undefined>;

  /**
   * Partially update an existing LLM Observability experiment.
   */
  updateLlmObsExperiment: (input: {
    data: LlmObsExperimentUpdateDataRequest;
    /** The ID of the LLM Observability experiment. */
    experiment_id: string;
  }) => Promise<LlmObsExperimentResponse>;

  /**
   * Push spans and metrics for an LLM Observability experiment.
   */
  createLlmObsExperimentEvents: (input: {
    data: LlmObsExperimentEventsDataRequest;
    /** The ID of the LLM Observability experiment. */
    experiment_id: string;
  }) => Promise<undefined>;

  /**
   * List all LLM Observability projects sorted by creation date, newest first.
   */
  listLlmObsProjects: (input: {
    /** Filter projects by project ID. */
    "filter[id]"?: string;
    /** Filter projects by name. */
    "filter[name]"?: string;
    /** Use the Pagination cursor to retrieve the next page of results. */
    "page[cursor]"?: string;
    /** Maximum number of results to return per page. */
    "page[limit]"?: number;
  }) => Promise<LlmObsProjectsResponse>;

  /**
   * Create a new LLM Observability project. Returns the existing project if a name conflict occurs.
   */
  createLlmObsProject: (input: {
    data: LlmObsProjectDataRequest;
  }) => Promise<LlmObsProjectResponse>;

  /**
   * Delete one or more LLM Observability projects.
   */
  deleteLlmObsProjects: (input: {
    data: LlmObsDeleteProjectsDataRequest;
  }) => Promise<undefined>;

  /**
   * Partially update an existing LLM Observability project.
   */
  updateLlmObsProject: (input: {
    data: LlmObsProjectUpdateDataRequest;
    /** The ID of the LLM Observability project. */
    project_id: string;
  }) => Promise<LlmObsProjectResponse>;

  /**
   * List all LLM Observability datasets for a project, sorted by creation date, newest first.
   */
  listLlmObsDatasets: (input: {
    /** The ID of the LLM Observability project. */
    project_id: string;
    /** Filter datasets by name. */
    "filter[name]"?: string;
    /** Filter datasets by dataset ID. */
    "filter[id]"?: string;
    /** Use the Pagination cursor to retrieve the next page of results. */
    "page[cursor]"?: string;
    /** Maximum number of results to return per page. */
    "page[limit]"?: number;
  }) => Promise<LlmObsDatasetsResponse>;

  /**
   * Create a new LLM Observability dataset within the specified project.
   */
  createLlmObsDataset: (input: {
    data: LlmObsDatasetDataRequest;
    /** The ID of the LLM Observability project. */
    project_id: string;
  }) => Promise<LlmObsDatasetResponse>;

  /**
   * Delete one or more LLM Observability datasets within the specified project.
   */
  deleteLlmObsDatasets: (input: {
    data: LlmObsDeleteDatasetsDataRequest;
    /** The ID of the LLM Observability project. */
    project_id: string;
  }) => Promise<undefined>;

  /**
   * Partially update an existing LLM Observability dataset within the specified project.
   */
  updateLlmObsDataset: (input: {
    data: LlmObsDatasetUpdateDataRequest;
    /** The ID of the LLM Observability project. */
    project_id: string;
    /** The ID of the LLM Observability dataset. */
    dataset_id: string;
  }) => Promise<LlmObsDatasetResponse>;

  /**
   * List all records in an LLM Observability dataset, sorted by creation date, newest first.
   */
  listLlmObsDatasetRecords: (input: {
    /** The ID of the LLM Observability project. */
    project_id: string;
    /** The ID of the LLM Observability dataset. */
    dataset_id: string;
    /** Retrieve records from a specific dataset version. Defaults to the current version. */
    "filter[version]"?: number;
    /** Use the Pagination cursor to retrieve the next page of results. */
    "page[cursor]"?: string;
    /** Maximum number of results to return per page. */
    "page[limit]"?: number;
  }) => Promise<LlmObsDatasetRecordsListResponse>;

  /**
   * Append one or more records to an LLM Observability dataset.
   */
  createLlmObsDatasetRecords: (input: {
    data: LlmObsDatasetRecordsDataRequest;
    /** The ID of the LLM Observability project. */
    project_id: string;
    /** The ID of the LLM Observability dataset. */
    dataset_id: string;
  }) => Promise<LlmObsDatasetRecordsMutationResponse>;

  /**
   * Update one or more existing records in an LLM Observability dataset.
   */
  updateLlmObsDatasetRecords: (input: {
    data: LlmObsDatasetRecordsUpdateDataRequest;
    /** The ID of the LLM Observability project. */
    project_id: string;
    /** The ID of the LLM Observability dataset. */
    dataset_id: string;
  }) => Promise<LlmObsDatasetRecordsMutationResponse>;

  /**
   * Delete one or more records from an LLM Observability dataset.
   */
  deleteLlmObsDatasetRecords: (input: {
    data: LlmObsDeleteDatasetRecordsDataRequest;
    /** The ID of the LLM Observability project. */
    project_id: string;
    /** The ID of the LLM Observability dataset. */
    dataset_id: string;
  }) => Promise<undefined>;

  /**
   * Send your logs to your Datadog platform over HTTP. Limits per HTTP request are:  - Maximum content size per payload (uncompressed): 5MB - Maximum size for a single log: 1MB - Maximum array size if sending multiple logs in an array: 1000 entries  Any log exceeding 1MB is accepted and truncated by Datadog: - For a single log request, the API truncates the log at 1MB and returns a 2xx. - For a multi-logs request, the API processes all logs, truncates only logs larger than 1MB, and returns a 2xx.  Datadog recommends sending your logs compressed. Add the `Content-Encoding: gzip` header to the request when sending compressed logs. Log events can be submitted with a timestamp that is up to 18 hours in the past.  The status codes answered by the HTTP API are: - 202: Accepted: the request has been accepted for processing - 400: Bad request (likely an issue in the payload formatting) - 401: Unauthorized (likely a missing API Key) - 403: Permission issue (likely using an invalid API Key) - 408: Request Timeout, request should be retried after some time - 413: Payload too large (batch is above 5MB uncompressed) - 429: Too Many Requests, request should be retried after some time - 500: Internal Server Error, the server encountered an unexpected condition that prevented it from fulfilling the request, request should be retried after some time - 503: Service Unavailable, the server is not ready to handle the request probably because it is overloaded, request should be retried after some time
   */
  submitLog: (input: {
    body: HttpLog;
    /** Log tags can be passed as query parameters with `text/plain` content type. */
    ddtags?: string;
    "Content-Encoding"?: ContentEncoding;
  }, options?: { headers?: { "Content-Encoding"?: "identity" | "gzip" | "deflate" } }) => Promise<{ [key: string]: unknown }>;

  /**
   * The API endpoint to aggregate events into buckets and compute metrics and timeseries.
   */
  aggregateLogs: (input: {
    /** The list of metrics or timeseries to compute for the retrieved buckets. */
    compute?: (LogsCompute)[];
    filter?: LogsQueryFilter;
    /** The rules for the group by */
    group_by?: (LogsGroupBy)[];
    options?: LogsQueryOptions;
    page?: LogsAggregateRequestPage;
  }) => Promise<LogsAggregateResponse>;

  /**
   * Get the current order of your archives. This endpoint takes no JSON arguments.
   */
  getLogsArchiveOrder: () => Promise<LogsArchiveOrder>;

  /**
   * Update the order of your archives. Since logs are processed sequentially, reordering an archive may change the structure and content of the data processed by other archives.  **Note**: Using the `PUT` method updates your archive's order by replacing the current order with the new one.
   */
  updateLogsArchiveOrder: (input: {
    data?: LogsArchiveOrderDefinition;
  }) => Promise<LogsArchiveOrder>;

  /**
   * Get the list of configured logs archives with their definitions.
   */
  listLogsArchives: () => Promise<LogsArchives>;

  /**
   * Create an archive in your organization.
   */
  createLogsArchive: (input: {
    data?: LogsArchiveCreateRequestDefinition;
  }) => Promise<LogsArchive>;

  /**
   * Get a specific archive from your organization.
   */
  getLogsArchive: (input: {
    /** The ID of the archive. */
    archive_id: string;
  }) => Promise<LogsArchive>;

  /**
   * Update a given archive configuration.  **Note**: Using this method updates your archive configuration by **replacing** your current configuration with the new one sent to your Datadog organization.
   */
  updateLogsArchive: (input: {
    data?: LogsArchiveCreateRequestDefinition;
    /** The ID of the archive. */
    archive_id: string;
  }) => Promise<LogsArchive>;

  /**
   * Delete a given archive from your organization.
   */
  deleteLogsArchive: (input: {
    /** The ID of the archive. */
    archive_id: string;
  }) => Promise<undefined>;

  /**
   * Returns all read roles a given archive is restricted to.
   */
  listArchiveReadRoles: (input: {
    /** The ID of the archive. */
    archive_id: string;
  }) => Promise<RolesResponse>;

  /**
   * Adds a read role to an archive. ([Roles API](https://docs.datadoghq.com/api/v2/roles/))
   */
  addReadRoleToArchive: (input: {
    data?: RelationshipToRoleData;
    /** The ID of the archive. */
    archive_id: string;
  }) => Promise<undefined>;

  /**
   * Removes a role from an archive. ([Roles API](https://docs.datadoghq.com/api/v2/roles/))
   */
  removeRoleFromArchive: (input: {
    data?: RelationshipToRoleData;
    /** The ID of the archive. */
    archive_id: string;
  }) => Promise<undefined>;

  /**
   * Get the list of configured custom destinations in your organization with their definitions.
   */
  listLogsCustomDestinations: () => Promise<CustomDestinationsResponse>;

  /**
   * Create a custom destination in your organization.
   */
  createLogsCustomDestination: (input: {
    data?: CustomDestinationCreateRequestDefinition;
  }) => Promise<CustomDestinationResponse>;

  /**
   * Get a specific custom destination in your organization.
   */
  getLogsCustomDestination: (input: {
    /** The ID of the custom destination. */
    custom_destination_id: string;
  }) => Promise<CustomDestinationResponse>;

  /**
   * Update the given fields of a specific custom destination in your organization.
   */
  updateLogsCustomDestination: (input: {
    data?: CustomDestinationUpdateRequestDefinition;
    /** The ID of the custom destination. */
    custom_destination_id: string;
  }) => Promise<CustomDestinationResponse>;

  /**
   * Delete a specific custom destination in your organization.
   */
  deleteLogsCustomDestination: (input: {
    /** The ID of the custom destination. */
    custom_destination_id: string;
  }) => Promise<undefined>;

  /**
   * Get the list of configured log-based metrics with their definitions.
   */
  listLogsMetrics: () => Promise<LogsMetricsResponse>;

  /**
   * Create a metric based on your ingested logs in your organization. Returns the log-based metric object from the request body when the request is successful.
   */
  createLogsMetric: (input: {
    data: LogsMetricCreateData;
  }) => Promise<LogsMetricResponse>;

  /**
   * Get a specific log-based metric from your organization.
   */
  getLogsMetric: (input: {
    /** The name of the log-based metric. */
    metric_id: string;
  }) => Promise<LogsMetricResponse>;

  /**
   * Update a specific log-based metric from your organization. Returns the log-based metric object from the request body when the request is successful.
   */
  updateLogsMetric: (input: {
    data: LogsMetricUpdateData;
    /** The name of the log-based metric. */
    metric_id: string;
  }) => Promise<LogsMetricResponse>;

  /**
   * Delete a specific log-based metric from your organization.
   */
  deleteLogsMetric: (input: {
    /** The name of the log-based metric. */
    metric_id: string;
  }) => Promise<undefined>;

  /**
   * Returns all restriction queries, including their names and IDs.
   */
  listRestrictionQueries: (input: {
    /** Size for a given page. The maximum allowed value is 100. */
    "page[size]"?: number;
    /** Specific page number to return. */
    "page[number]"?: number;
  }) => Promise<RestrictionQueryListResponse>;

  /**
   * Create a new restriction query for your organization.
   */
  createRestrictionQuery: (input: {
    data?: RestrictionQueryCreateData;
  }) => Promise<RestrictionQueryWithoutRelationshipsResponse>;

  /**
   * Get restriction query for a given role.
   */
  getRoleRestrictionQuery: (input: {
    /** The ID of the role. */
    role_id: string;
  }) => Promise<RestrictionQueryListResponse>;

  /**
   * Get all restriction queries for a given user.
   */
  listUserRestrictionQueries: (input: {
    /** The ID of the user. */
    user_id: string;
  }) => Promise<RestrictionQueryListResponse>;

  /**
   * Get a restriction query in the organization specified by the restriction query's `restriction_query_id`.
   */
  getRestrictionQuery: (input: {
    /** The ID of the restriction query. */
    restriction_query_id: string;
  }) => Promise<RestrictionQueryWithRelationshipsResponse>;

  /**
   * Replace a restriction query.
   */
  replaceRestrictionQuery: (input: {
    data?: RestrictionQueryUpdateData;
    /** The ID of the restriction query. */
    restriction_query_id: string;
  }) => Promise<RestrictionQueryWithoutRelationshipsResponse>;

  /**
   * Edit a restriction query.
   */
  updateRestrictionQuery: (input: {
    data?: RestrictionQueryUpdateData;
    /** The ID of the restriction query. */
    restriction_query_id: string;
  }) => Promise<RestrictionQueryWithoutRelationshipsResponse>;

  /**
   * Deletes a restriction query.
   */
  deleteRestrictionQuery: (input: {
    /** The ID of the restriction query. */
    restriction_query_id: string;
  }) => Promise<undefined>;

  /**
   * Returns all roles that have a given restriction query.
   */
  listRestrictionQueryRoles: (input: {
    /** The ID of the restriction query. */
    restriction_query_id: string;
    /** Size for a given page. The maximum allowed value is 100. */
    "page[size]"?: number;
    /** Specific page number to return. */
    "page[number]"?: number;
  }) => Promise<RestrictionQueryRolesResponse>;

  /**
   * Adds a role to a restriction query.  **Note**: This operation automatically grants the `logs_read_data` permission to the role if it doesn't already have it.
   */
  addRoleToRestrictionQuery: (input: {
    data?: RelationshipToRoleData;
    /** The ID of the restriction query. */
    restriction_query_id: string;
  }) => Promise<undefined>;

  /**
   * Removes a role from a restriction query.
   */
  removeRoleFromRestrictionQuery: (input: {
    data?: RelationshipToRoleData;
    /** The ID of the restriction query. */
    restriction_query_id: string;
  }) => Promise<undefined>;

  /**
   * List endpoint returns logs that match a log search query. [Results are paginated][1].  Use this endpoint to search and filter your logs.  **If you are considering archiving logs for your organization, consider use of the Datadog archive capabilities instead of the log list API. See [Datadog Logs Archive documentation][2].**  [1]: /logs/guide/collect-multiple-logs-with-pagination [2]: https://docs.datadoghq.com/logs/archives
   */
  listLogsGet: (input: {
    /** Search query following logs syntax. */
    "filter[query]"?: string;
    /** For customers with multiple indexes, the indexes to search. Defaults to '*' which means all indexes */
    "filter[indexes]"?: (string)[];
    /** Minimum timestamp for requested logs. */
    "filter[from]"?: string;
    /** Maximum timestamp for requested logs. */
    "filter[to]"?: string;
    "filter[storage_tier]"?: LogsStorageTier;
    sort?: LogsSort;
    /** List following results with a cursor provided in the previous query. */
    "page[cursor]"?: string;
    /** Maximum number of logs in the response. */
    "page[limit]"?: number;
  }) => Promise<LogsListResponse>;

  /**
   * List endpoint returns logs that match a log search query. [Results are paginated][1].  Use this endpoint to search and filter your logs.  **If you are considering archiving logs for your organization, consider use of the Datadog archive capabilities instead of the log list API. See [Datadog Logs Archive documentation][2].**  [1]: /logs/guide/collect-multiple-logs-with-pagination [2]: https://docs.datadoghq.com/logs/archives
   */
  listLogs: (input: {
    filter?: LogsQueryFilter;
    options?: LogsQueryOptions;
    page?: LogsListRequestPage;
    sort?: LogsSort;
  }) => Promise<LogsListResponse>;

  /**
   * Get a list of actively reporting metrics for your organization. Pagination is optional using the `page[cursor]` and `page[size]` query parameters.
   */
  listTagConfigurations: (input: {
    /** Only return custom metrics that have been configured with Metrics Without Limits. */
    "filter[configured]"?: boolean;
    /** Only return metrics that have the given tag key(s) in their Metrics Without Limits configuration (included or excluded). */
    "filter[tags_configured]"?: string;
    "filter[metric_type]"?: MetricTagConfigurationMetricTypeCategory;
    /** Only return distribution metrics that have percentile aggregations enabled (true) or disabled (false). */
    "filter[include_percentiles]"?: boolean;
    /** Only return metrics that have been queried (true) or not queried (false) in the look back window. Set the window with `filter[queried][window][seconds]`; if omitted, a default window is used. */
    "filter[queried]"?: boolean;
    /** Only return metrics that have been queried or not queried in the specified window. Dependent on being sent with `filter[queried]`. The default value is 2,592,000 seconds (30 days), the maximum value is 15,552,000 seconds (180 days), and the minimum value is 1 second. */
    "filter[queried][window][seconds]"?: number;
    /** Only return metrics that were submitted with tags matching this expression. You can use AND, OR, IN, and wildcards (for example, service:web*). */
    "filter[tags]"?: string;
    /** Only return metrics that are used in at least one dashboard, monitor, notebook, or SLO. */
    "filter[related_assets]"?: boolean;
    /** Only return metrics that have been actively reporting in the specified window. The default value is 3600 seconds (1 hour), the maximum value is 2,592,000 seconds (30 days), and the minimum value is 1 second. */
    "window[seconds]"?: number;
    /** Maximum number of results per page. Use with `page[cursor]` for pagination. The default value is 10000, the maximum value is 10000, and the minimum value is 1. */
    "page[size]"?: number;
    /** Cursor for pagination. Use `page[size]` to opt-in to pagination and get the first page; for subsequent pages, use the value from `meta.pagination.next_cursor` in the response. Pagination is complete when `next_cursor` is null. */
    "page[cursor]"?: string;
  }) => Promise<MetricsAndMetricTagConfigurationsResponse>;

  /**
   * Create and define a list of queryable tag keys for a set of existing count, gauge, rate, and distribution metrics. Metrics are selected by passing a metric name prefix. Use the Delete method of this API path to remove tag configurations. Results can be sent to a set of account email addresses, just like the same operation in the Datadog web app. If multiple calls include the same metric, the last configuration applied (not by submit order) is used, do not expect deterministic ordering of concurrent calls. The `exclude_tags_mode` value will set all metrics that match the prefix to the same exclusion state, metric tag configurations do not support mixed inclusion and exclusion for tags on the same metric. Can only be used with application keys of users with the `Manage Tags for Metrics` permission.
   */
  createBulkTagsMetricsConfiguration: (input: {
    data: MetricBulkTagConfigCreate;
  }) => Promise<MetricBulkTagConfigResponse>;

  /**
   * Delete all custom lists of queryable tag keys for a set of existing count, gauge, rate, and distribution metrics. Metrics are selected by passing a metric name prefix. Results can be sent to a set of account email addresses, just like the same operation in the Datadog web app. Can only be used with application keys of users with the `Manage Tags for Metrics` permission.
   */
  deleteBulkTagsMetricsConfiguration: (input: {
    data: MetricBulkTagConfigDelete;
  }) => Promise<MetricBulkTagConfigResponse>;

  /**
   * List tags and aggregations that are actively queried on dashboards, notebooks, monitors, the Metrics Explorer, and using the API for a given metric name.
   */
  listActiveMetricConfigurations: (input: {
    /** The name of the metric. */
    metric_name: string;
    /** The number of seconds of look back (from now). Default value is 604,800 (1 week), minimum value is 7200 (2 hours), maximum value is 2,630,000 (1 month). */
    "window[seconds]"?: number;
  }) => Promise<MetricSuggestedTagsAndAggregationsResponse>;

  /**
   * View indexed and ingested tags for a given metric name. Results are filtered by the `window[seconds]` parameter, which defaults to 14400 (4 hours).
   */
  listTagsByMetricName: (input: {
    /** The name of the metric. */
    metric_name: string;
    /** The number of seconds of look back (from now) to query for tag data. Default value is 14400 (4 hours), minimum value is 14400 (4 hours). */
    "window[seconds]"?: number;
    /** Filter results to tags from data points that have the specified tags. For example, `filter[tags]=env:staging,host:123` returns tags only from data points with both `env:staging` and `host:123`. */
    "filter[tags]"?: string;
    /** Filter returned tags to those matching a substring. For example, `filter[match]=env` returns tags like `env:prod`, `environment:staging`, etc. */
    "filter[match]"?: string;
    /** Whether to include tag values in the response. Defaults to true. */
    "filter[include_tag_values]"?: boolean;
    /** Whether to allow partial results. Defaults to false. */
    "filter[allow_partial]"?: boolean;
    /** Maximum number of results to return. */
    "page[limit]"?: number;
  }) => Promise<MetricAllTagsResponse>;

  /**
   * Returns dashboards, monitors, notebooks, and SLOs that a metric is stored in, if any.  Updated every 24 hours.
   */
  listMetricAssets: (input: {
    /** The name of the metric. */
    metric_name: string;
  }) => Promise<MetricAssetsResponse>;

  /**
   * Returns the estimated cardinality for a metric with a given tag, percentile and number of aggregations configuration using Metrics without Limits&trade;.
   */
  estimateMetricsOutputSeries: (input: {
    /** The name of the metric. */
    metric_name: string;
    /** Filtered tag keys that the metric is configured to query with. */
    "filter[groups]"?: string;
    /** The number of hours of look back (from now) to estimate cardinality with. If unspecified, it defaults to 0 hours. */
    "filter[hours_ago]"?: number;
    /** Deprecated. Number of aggregations has no impact on volume. */
    "filter[num_aggregations]"?: number;
    /** A boolean, for distribution metrics only, to estimate cardinality if the metric includes additional percentile aggregators. */
    "filter[pct]"?: boolean;
    /** A window, in hours, from the look back to estimate cardinality with. The minimum and default is 1 hour. */
    "filter[timespan_h]"?: number;
  }) => Promise<MetricEstimateResponse>;

  /**
   * Returns the cardinality details of tags for a specific metric.
   */
  getMetricTagCardinalityDetails: (input: {
    /** The name of the metric. */
    metric_name: string;
  }) => Promise<MetricTagCardinalitiesResponse>;

  /**
   * Returns the tag configuration for the given metric name.
   */
  listTagConfigurationByName: (input: {
    /** The name of the metric. */
    metric_name: string;
  }) => Promise<MetricTagConfigurationResponse>;

  /**
   * Create and define a list of queryable tag keys for an existing count/gauge/rate/distribution metric. Optionally, include percentile aggregations on any distribution metric. By setting `exclude_tags_mode` to true, the behavior is changed from an allow-list to a deny-list, and tags in the defined list are not queryable. Can only be used with application keys of users with the `Manage Tags for Metrics` permission.
   */
  createTagConfiguration: (input: {
    data: MetricTagConfigurationCreateData;
    /** The name of the metric. */
    metric_name: string;
  }) => Promise<MetricTagConfigurationResponse>;

  /**
   * Update the tag configuration of a metric or percentile aggregations of a distribution metric or custom aggregations of a count, rate, or gauge metric. By setting `exclude_tags_mode` to true the behavior is changed from an allow-list to a deny-list, and tags in the defined list will not be queryable. Can only be used with application keys from users with the `Manage Tags for Metrics` permission. This endpoint requires a tag configuration to be created first.
   */
  updateTagConfiguration: (input: {
    data: MetricTagConfigurationUpdateData;
    /** The name of the metric. */
    metric_name: string;
  }) => Promise<MetricTagConfigurationResponse>;

  /**
   * Deletes a metric's tag configuration. Can only be used with application keys from users with the `Manage Tags for Metrics` permission. Note: This operation is irreversible.
   */
  deleteTagConfiguration: (input: {
    /** The name of the metric. */
    metric_name: string;
  }) => Promise<undefined>;

  /**
   * View distinct metrics volumes for the given metric name.  Custom metrics generated in-app from other products will return `null` for ingested volumes.
   */
  listVolumesByMetricName: (input: {
    /** The name of the metric. */
    metric_name: string;
  }) => Promise<MetricVolumesResponse>;

  /**
   * Returns a list of all monitor notification rules.
   */
  getMonitorNotificationRules: (input: {
    /** The page to start paginating from. If `page` is not specified, the argument defaults to the first page. */
    page?: number;
    /** The number of rules to return per page. If `per_page` is not specified, the argument defaults to 100. */
    per_page?: number;
    /** String for sort order, composed of field and sort order separated by a colon, for example `name:asc`. Supported sort directions: `asc`, `desc`. Supported fields: `name`, `created_at`. */
    sort?: string;
    /** JSON-encoded filter object. Supported keys: * `text`: Free-text query matched against rule name, tags, and recipients. * `tags`: Array of strings. Return rules that have any of these tags. * `recipients`: Array of strings. Return rules that have any of these recipients. */
    filters?: string;
    /** Comma-separated list of resource paths for related resources to include in the response. Supported resource path is `created_by`. */
    include?: string;
  }) => Promise<MonitorNotificationRuleListResponse>;

  /**
   * Creates a monitor notification rule.
   */
  createMonitorNotificationRule: (input: {
    data: MonitorNotificationRuleCreateRequestData;
  }) => Promise<MonitorNotificationRuleResponse>;

  /**
   * Returns a monitor notification rule by `rule_id`.
   */
  getMonitorNotificationRule: (input: {
    /** ID of the monitor notification rule to fetch. */
    rule_id: string;
    /** Comma-separated list of resource paths for related resources to include in the response. Supported resource path is `created_by`. */
    include?: string;
  }) => Promise<MonitorNotificationRuleResponse>;

  /**
   * Updates a monitor notification rule by `rule_id`.
   */
  updateMonitorNotificationRule: (input: {
    data: MonitorNotificationRuleUpdateRequestData;
    /** ID of the monitor notification rule to update. */
    rule_id: string;
  }) => Promise<MonitorNotificationRuleResponse>;

  /**
   * Deletes a monitor notification rule by `rule_id`.
   */
  deleteMonitorNotificationRule: (input: {
    /** ID of the monitor notification rule to delete. */
    rule_id: string;
  }) => Promise<undefined>;

  /**
   * Get all monitor configuration policies.
   */
  listMonitorConfigPolicies: () => Promise<MonitorConfigPolicyListResponse>;

  /**
   * Create a monitor configuration policy.
   */
  createMonitorConfigPolicy: (input: {
    data: MonitorConfigPolicyCreateData;
  }) => Promise<MonitorConfigPolicyResponse>;

  /**
   * Get a monitor configuration policy by `policy_id`.
   */
  getMonitorConfigPolicy: (input: {
    /** ID of the monitor configuration policy. */
    policy_id: string;
  }) => Promise<MonitorConfigPolicyResponse>;

  /**
   * Edit a monitor configuration policy.
   */
  updateMonitorConfigPolicy: (input: {
    data: MonitorConfigPolicyEditData;
    /** ID of the monitor configuration policy. */
    policy_id: string;
  }) => Promise<MonitorConfigPolicyResponse>;

  /**
   * Delete a monitor configuration policy.
   */
  deleteMonitorConfigPolicy: (input: {
    /** ID of the monitor configuration policy. */
    policy_id: string;
  }) => Promise<undefined>;

  /**
   * Retrieve all monitor user templates.
   */
  listMonitorUserTemplates: () => Promise<MonitorUserTemplateListResponse>;

  /**
   * Create a new monitor user template.
   */
  createMonitorUserTemplate: (input: {
    data: MonitorUserTemplateCreateData;
  }) => Promise<MonitorUserTemplateCreateResponse>;

  /**
   * Validate the structure and content of a monitor user template.
   */
  validateMonitorUserTemplate: (input: {
    data: MonitorUserTemplateCreateData;
  }) => Promise<undefined>;

  /**
   * Retrieve a monitor user template by its ID.
   */
  getMonitorUserTemplate: (input: {
    /** ID of the monitor user template. */
    template_id: string;
    /** Whether to include all versions of the template in the response in the versions field. */
    with_all_versions?: boolean;
  }) => Promise<MonitorUserTemplateResponse>;

  /**
   * Creates a new version of an existing monitor user template.
   */
  updateMonitorUserTemplate: (input: {
    data: MonitorUserTemplateUpdateData;
    /** ID of the monitor user template. */
    template_id: string;
  }) => Promise<MonitorUserTemplateResponse>;

  /**
   * Delete an existing monitor user template by its ID.
   */
  deleteMonitorUserTemplate: (input: {
    /** ID of the monitor user template. */
    template_id: string;
  }) => Promise<undefined>;

  /**
   * Validate the structure and content of an existing monitor user template being updated to a new version.
   */
  validateExistingMonitorUserTemplate: (input: {
    data: MonitorUserTemplateUpdateData;
    /** ID of the monitor user template. */
    template_id: string;
  }) => Promise<undefined>;

  /**
   * Get all active downtimes for the specified monitor.
   */
  listMonitorDowntimes: (input: {
    /** The id of the monitor. */
    monitor_id: number;
    /** Specific offset to use as the beginning of the returned page. */
    "page[offset]"?: number;
    /** Maximum number of downtimes in the response. */
    "page[limit]"?: number;
  }) => Promise<MonitorDowntimeMatchResponse>;

  /**
   * Get the list of devices.
   */
  listDevices: (input: {
    /** Size for a given page. The maximum allowed value is 500. Defaults to 50. */
    "page[size]"?: number;
    /** Specific page number to return. Defaults to 0. */
    "page[number]"?: number;
    /** The field to sort the devices by. Defaults to `name`. */
    sort?: string;
    /** Filter devices by tag. */
    "filter[tag]"?: string;
  }) => Promise<ListDevicesResponse>;

  /**
   * Get the device details.
   */
  getDevice: (input: {
    /** The id of the device to fetch. */
    device_id: string;
  }) => Promise<GetDeviceResponse>;

  /**
   * Get the list of interfaces of the device.
   */
  getInterfaces: (input: {
    /** The ID of the device to get interfaces from. */
    device_id: string;
    /** Whether to get the IP addresses of the interfaces. */
    get_ip_addresses?: boolean;
  }) => Promise<GetInterfacesResponse>;

  /**
   * Get the list of tags for a device.
   */
  listDeviceUserTags: (input: {
    /** The id of the device to fetch tags for. */
    device_id: string;
  }) => Promise<ListTagsResponse>;

  /**
   * Update the tags for a device.
   */
  updateDeviceUserTags: (input: {
    data?: ListTagsResponseData;
    /** The id of the device to update tags for. */
    device_id: string;
  }) => Promise<ListTagsResponse>;

  /**
   * Returns the tags associated with the specified interface.
   */
  listInterfaceUserTags: (input: {
    /** The ID of the interface for which to retrieve tags. */
    interface_id: string;
  }) => Promise<ListInterfaceTagsResponse>;

  /**
   * Updates the tags associated with the specified interface.
   */
  updateInterfaceUserTags: (input: {
    data?: ListInterfaceTagsResponseData;
    /** The ID of the interface for which to update tags. */
    interface_id: string;
  }) => Promise<ListInterfaceTagsResponse>;

  /**
   * Get all aggregated connections.
   */
  getAggregatedConnections: (input: {
    /** Unix timestamp (number of seconds since epoch) of the start of the query window. If not provided, the start of the query window is 15 minutes before the `to` timestamp. If neither `from` nor `to` are provided, the query window is `[now - 15m, now]`. */
    from?: number;
    /** Unix timestamp (number of seconds since epoch) of the end of the query window. If not provided, the end of the query window is the current time. If neither `from` nor `to` are provided, the query window is `[now - 15m, now]`. */
    to?: number;
    /** Comma-separated list of fields to group connections by. The maximum number of group_by(s) is 10. */
    group_by?: string;
    /** Comma-separated list of tags to filter connections by. */
    tags?: string;
    /** The number of connections to be returned. The maximum value is 7500. The default is 100. */
    limit?: number;
  }) => Promise<SingleAggregatedConnectionResponseArray>;

  /**
   * Get all aggregated DNS traffic.
   */
  getAggregatedDns: (input: {
    /** Unix timestamp (number of seconds since epoch) of the start of the query window. If not provided, the start of the query window is 15 minutes before the `to` timestamp. If neither `from` nor `to` are provided, the query window is `[now - 15m, now]`. */
    from?: number;
    /** Unix timestamp (number of seconds since epoch) of the end of the query window. If not provided, the end of the query window is the current time. If neither `from` nor `to` are provided, the query window is `[now - 15m, now]`. */
    to?: number;
    /** Comma-separated list of fields to group DNS traffic by. The server side defaults to `network.dns_query` if unspecified. `server_ungrouped` may be used if groups are not desired. The maximum number of group_by(s) is 10. */
    group_by?: string;
    /** Comma-separated list of tags to filter DNS traffic by. */
    tags?: string;
    /** The number of aggregated DNS entries to be returned. The maximum value is 7500. The default is 100. */
    limit?: number;
  }) => Promise<SingleAggregatedDnsResponseArray>;

  /**
   * Retrieve a list of pipelines.
   */
  listPipelines: (input: {
    /** Size for a given page. The maximum allowed value is 100. */
    "page[size]"?: number;
    /** Specific page number to return. */
    "page[number]"?: number;
  }) => Promise<ListPipelinesResponse>;

  /**
   * Create a new pipeline.
   */
  createPipeline: (input: {
    data: ObservabilityPipelineSpecData;
  }) => Promise<ObservabilityPipeline>;

  /**
   * Validates a pipeline configuration without creating or updating any resources. Returns a list of validation errors, if any.
   */
  validatePipeline: (input: {
    data: ObservabilityPipelineSpecData;
  }) => Promise<ValidationResponse>;

  /**
   * Get a specific pipeline by its ID.
   */
  getPipeline: (input: {
    /** The ID of the pipeline to retrieve. */
    pipeline_id: string;
  }) => Promise<ObservabilityPipeline>;

  /**
   * Update a pipeline.
   */
  updatePipeline: (input: {
    data: ObservabilityPipelineData;
    /** The ID of the pipeline to update. */
    pipeline_id: string;
  }) => Promise<ObservabilityPipeline>;

  /**
   * Delete a pipeline.
   */
  deletePipeline: (input: {
    /** The ID of the pipeline to delete. */
    pipeline_id: string;
  }) => Promise<undefined>;

  /**
   * Create a new On-Call escalation policy
   */
  createOnCallEscalationPolicy: (input: {
    data: EscalationPolicyCreateRequestData;
    /** Comma-separated list of included relationships to be returned. Allowed values: `teams`, `steps`, `steps.targets`. */
    include?: string;
  }) => Promise<EscalationPolicy>;

  /**
   * Get an On-Call escalation policy
   */
  getOnCallEscalationPolicy: (input: {
    /** The ID of the escalation policy */
    policy_id: string;
    /** Comma-separated list of included relationships to be returned. Allowed values: `teams`, `steps`, `steps.targets`. */
    include?: string;
  }) => Promise<EscalationPolicy>;

  /**
   * Update an On-Call escalation policy
   */
  updateOnCallEscalationPolicy: (input: {
    data: EscalationPolicyUpdateRequestData;
    /** The ID of the escalation policy */
    policy_id: string;
    /** Comma-separated list of included relationships to be returned. Allowed values: `teams`, `steps`, `steps.targets`. */
    include?: string;
  }) => Promise<EscalationPolicy>;

  /**
   * Delete an On-Call escalation policy
   */
  deleteOnCallEscalationPolicy: (input: {
    /** The ID of the escalation policy */
    policy_id: string;
  }) => Promise<undefined>;

  /**
   * Trigger a new On-Call Page.
   */
  createOnCallPage: (input: {
    data?: CreatePageRequestData;
  }) => Promise<CreatePageResponse>;

  /**
   * Acknowledges an On-Call Page.
   */
  acknowledgeOnCallPage: (input: {
    /** The page ID. */
    page_id: string;
  }) => Promise<undefined>;

  /**
   * Escalates an On-Call Page.
   */
  escalateOnCallPage: (input: {
    /** The page ID. */
    page_id: string;
  }) => Promise<undefined>;

  /**
   * Resolves an On-Call Page.
   */
  resolveOnCallPage: (input: {
    /** The page ID. */
    page_id: string;
  }) => Promise<undefined>;

  /**
   * Create a new On-Call schedule
   */
  createOnCallSchedule: (input: {
    data: ScheduleCreateRequestData;
    /** Comma-separated list of included relationships to be returned. Allowed values: `teams`, `layers`, `layers.members`, `layers.members.user`. */
    include?: string;
  }) => Promise<Schedule>;

  /**
   * Get an On-Call schedule
   */
  getOnCallSchedule: (input: {
    /** The ID of the schedule */
    schedule_id: string;
    /** Comma-separated list of included relationships to be returned. Allowed values: `teams`, `layers`, `layers.members`, `layers.members.user`. */
    include?: string;
  }) => Promise<Schedule>;

  /**
   * Update a new On-Call schedule
   */
  updateOnCallSchedule: (input: {
    data: ScheduleUpdateRequestData;
    /** The ID of the schedule */
    schedule_id: string;
    /** Comma-separated list of included relationships to be returned. Allowed values: `teams`, `layers`, `layers.members`, `layers.members.user`. */
    include?: string;
  }) => Promise<Schedule>;

  /**
   * Delete an On-Call schedule
   */
  deleteOnCallSchedule: (input: {
    /** The ID of the schedule */
    schedule_id: string;
  }) => Promise<undefined>;

  /**
   * Retrieves the user who is on-call for the specified schedule at a given time.
   */
  getScheduleOnCallUser: (input: {
    /** The ID of the schedule. */
    schedule_id: string;
    /** Specifies related resources to include in the response as a comma-separated list. Allowed value: `user`. */
    include?: string;
    /** Retrieves the on-call user at the given timestamp in RFC3339 format (for example, `2025-05-07T02:53:01Z` or `2025-05-07T02:53:01+00:00`). When using timezone offsets with `+` or `-`, ensure proper URL encoding (`+` should be encoded as `%2B`). Defaults to the current time if omitted. */
    "filter[at_ts]"?: string;
  }) => Promise<Shift>;

  /**
   * Get a team's on-call users at a given time
   */
  getTeamOnCallUsers: (input: {
    /** The team ID */
    team_id: string;
    /** Comma-separated list of included relationships to be returned. Allowed values: `responders`, `escalations`, `escalations.responders`. */
    include?: string;
  }) => Promise<TeamOnCallResponders>;

  /**
   * Get a team's On-Call routing rules
   */
  getOnCallTeamRoutingRules: (input: {
    /** The team ID */
    team_id: string;
    /** Comma-separated list of included relationships to be returned. Allowed values: `rules`, `rules.policy`. */
    include?: string;
  }) => Promise<TeamRoutingRules>;

  /**
   * Set a team's On-Call routing rules
   */
  setOnCallTeamRoutingRules: (input: {
    data?: TeamRoutingRulesRequestData;
    /** The team ID */
    team_id: string;
    /** Comma-separated list of included relationships to be returned. Allowed values: `rules`, `rules.policy`. */
    include?: string;
  }) => Promise<TeamRoutingRules>;

  /**
   * List the notification channels for a user. The authenticated user must be the target user or have the `on_call_admin` permission
   */
  listUserNotificationChannels: (input: {
    /** The user ID */
    user_id: string;
  }) => Promise<ListNotificationChannelsResponse>;

  /**
   * Create a new notification channel for a user. The authenticated user must be the target user or have the `on_call_admin` permission
   */
  createUserNotificationChannel: (input: {
    data: CreateNotificationChannelData;
    /** The user ID */
    user_id: string;
  }) => Promise<NotificationChannel>;

  /**
   * Get a notification channel for a user. The authenticated user must be the target user or have the `on_call_admin` permission
   */
  getUserNotificationChannel: (input: {
    /** The user ID */
    user_id: string;
    /** The channel ID */
    channel_id: string;
  }) => Promise<NotificationChannel>;

  /**
   * Delete a notification channel for a user. The authenticated user must be the target user or have the `on_call_admin` permission
   */
  deleteUserNotificationChannel: (input: {
    /** The user ID */
    user_id: string;
    /** The channel ID */
    channel_id: string;
  }) => Promise<undefined>;

  /**
   * List the notification rules for a user. The authenticated user must be the target user or have the `on_call_admin` permission
   */
  listUserNotificationRules: (input: {
    /** The user ID */
    user_id: string;
    /** Comma-separated list of included relationships to be returned. Allowed values: `channel`. */
    include?: string;
  }) => Promise<ListOnCallNotificationRulesResponse>;

  /**
   * Create a new notification rule for a user. The authenticated user must be the target user or have the `on_call_admin` permission
   */
  createUserNotificationRule: (input: {
    data: CreateOnCallNotificationRuleRequestData;
    /** The user ID */
    user_id: string;
  }) => Promise<OnCallNotificationRule>;

  /**
   * Get a notification rule for a user. The authenticated user must be the target user or have the `on_call_admin` permission
   */
  getUserNotificationRule: (input: {
    /** The user ID */
    user_id: string;
    /** The rule ID */
    rule_id: string;
    /** Comma-separated list of included relationships to be returned. Allowed values: `channel`. */
    include?: string;
  }) => Promise<OnCallNotificationRule>;

  /**
   * Update a notification rule for a user. The authenticated user must be the target user or have the `on_call_admin` permission
   */
  updateUserNotificationRule: (input: {
    data: UpdateOnCallNotificationRuleRequestData;
    /** The user ID */
    user_id: string;
    /** The rule ID */
    rule_id: string;
    /** Comma-separated list of included relationships to be returned. Allowed values: `channel`. */
    include?: string;
  }) => Promise<OnCallNotificationRule>;

  /**
   * Delete a notification rule for a user. The authenticated user must be the target user or have the `on_call_admin` permission
   */
  deleteUserNotificationRule: (input: {
    /** The user ID */
    user_id: string;
    /** The rule ID */
    rule_id: string;
  }) => Promise<undefined>;

  /**
   * Returns all Org Configs (name, description, and value).
   */
  listOrgConfigs: () => Promise<OrgConfigListResponse>;

  /**
   * Return the name, description, and value of a specific Org Config.
   */
  getOrgConfig: (input: {
    /** The name of an Org Config. */
    org_config_name: string;
  }) => Promise<OrgConfigGetResponse>;

  /**
   * Update the value of a specific Org Config.
   */
  updateOrgConfig: (input: {
    data: OrgConfigWrite;
    /** The name of an Org Config. */
    org_config_name: string;
  }) => Promise<OrgConfigGetResponse>;

  /**
   * Returns a list of org connections.
   */
  listOrgConnections: (input: {
    /** The Org ID of the sink org. */
    sink_org_id?: string;
    /** The Org ID of the source org. */
    source_org_id?: string;
    /** The limit of number of entries you want to return. Default is 1000. */
    limit?: number;
    /** The pagination offset which you want to query from. Default is 0. */
    offset?: number;
  }) => Promise<OrgConnectionListResponse>;

  /**
   * Create a new org connection between the current org and a target org.
   */
  createOrgConnections: (input: {
    data: OrgConnectionCreate;
  }) => Promise<OrgConnectionResponse>;

  /**
   * Update an existing org connection.
   */
  updateOrgConnections: (input: {
    data: OrgConnectionUpdate;
    /** The unique identifier of the org connection. */
    connection_id: string;
  }) => Promise<OrgConnectionResponse>;

  /**
   * Delete an existing org connection.
   */
  deleteOrgConnections: (input: {
    /** The unique identifier of the org connection. */
    connection_id: string;
  }) => Promise<undefined>;

  /**
   * Returns a list of all permissions, including name, description, and ID.
   */
  listPermissions: () => Promise<PermissionsResponse>;

  /**
   * Get a list of findings. These include both misconfigurations and identity risks.  **Note**: To filter and return only identity risks, add the following query parameter: `?filter[tags]=dd_rule_type:ciem`  ### Filtering  Filters can be applied by appending query parameters to the URL.    - Using a single filter: `?filter[attribute_key]=attribute_value`   - Chaining filters: `?filter[attribute_key]=attribute_value&filter[attribute_key]=attribute_value...`   - Filtering on tags: `?filter[tags]=tag_key:tag_value&filter[tags]=tag_key_2:tag_value_2`  Here, `attribute_key` can be any of the filter keys described further below.  Query parameters of type `integer` support comparison operators (`>`, `>=`, `<`, `<=`). This is particularly useful when filtering by `evaluation_changed_at` or `resource_discovery_timestamp`. For example: `?filter[evaluation_changed_at]=>20123123121`.  You can also use the negation operator on strings. For example, use `filter[resource_type]=-aws*` to filter for any non-AWS resources.  The operator must come after the equal sign. For example, to filter with the `>=` operator, add the operator after the equal sign: `filter[evaluation_changed_at]=>=1678809373257`.  Query parameters must be only among the documented ones and with values of correct types. Duplicated query parameters (e.g. `filter[status]=low&filter[status]=info`) are not allowed.  ### Additional extension fields  Additional extension fields are available for some findings.  The data is available when you include the query parameter `?detailed_findings=true` in the request.  The following fields are available for findings: - `external_id`: The resource external ID related to the finding. - `description`: The description and remediation steps for the finding. - `datadog_link`: The Datadog relative link for the finding. - `ip_addresses`: The list of private IP addresses for the resource related to the finding.  ### Response  The response includes an array of finding objects, pagination metadata, and a count of items that match the query.  Each finding object contains the following:  - The finding ID that can be used in a `GetFinding` request to retrieve the full finding details. - Core attributes, including status, evaluation, high-level resource details, muted state, and rule details. - `evaluation_changed_at` and `resource_discovery_date` time stamps. - An array of associated tags.
   */
  listFindings: (input: {
    /** Limit the number of findings returned. Must be <= 1000. */
    "page[limit]"?: number;
    /** Return findings for a given snapshot of time (Unix ms). */
    snapshot_timestamp?: number;
    /** Return the next page of findings pointed to by the cursor. */
    "page[cursor]"?: string;
    /** Return findings that have these associated tags (repeatable). */
    "filter[tags]"?: string;
    /** Return findings that have changed from pass to fail or vice versa on a specified date (Unix ms) or date range (using comparison operators). */
    "filter[evaluation_changed_at]"?: string;
    /** Set to `true` to return findings that are muted. Set to `false` to return unmuted findings. */
    "filter[muted]"?: boolean;
    /** Return findings for the specified rule ID. */
    "filter[rule_id]"?: string;
    /** Return findings for the specified rule. */
    "filter[rule_name]"?: string;
    /** Return only findings for the specified resource type. */
    "filter[resource_type]"?: string;
    /** Return only findings for the specified resource id. */
    "filter[@resource_id]"?: string;
    /** Return findings that were found on a specified date (Unix ms) or date range (using comparison operators). */
    "filter[discovery_timestamp]"?: string;
    "filter[evaluation]"?: FindingEvaluation;
    "filter[status]"?: FindingStatus;
    /** Return findings that match the selected vulnerability types (repeatable). */
    "filter[vulnerability_type]"?: (FindingVulnerabilityType)[];
    /** Return additional fields for some findings. */
    detailed_findings?: boolean;
  }) => Promise<ListFindingsResponse>;

  /**
   * Mute or unmute findings.
   */
  muteFindings: (input: {
    data: BulkMuteFindingsRequestData;
  }) => Promise<BulkMuteFindingsResponse>;

  /**
   * Returns a single finding with message and resource configuration.
   */
  getFinding: (input: {
    /** The ID of the finding. */
    finding_id: string;
    /** Return the finding for a given snapshot of time (Unix ms). */
    snapshot_timestamp?: number;
  }) => Promise<GetFindingResponse>;

  /**
   * Get a list of all powerpacks.
   */
  listPowerpacks: (input: {
    /** Maximum number of powerpacks in the response. */
    "page[limit]"?: number;
    /** Specific offset to use as the beginning of the returned page. */
    "page[offset]"?: number;
  }) => Promise<ListPowerpacksResponse>;

  /**
   * Create a powerpack.
   */
  createPowerpack: (input: {
    data?: PowerpackData;
  }) => Promise<PowerpackResponse>;

  /**
   * Get a powerpack.
   */
  getPowerpack: (input: {
    /** ID of the powerpack. */
    powerpack_id: string;
  }) => Promise<PowerpackResponse>;

  /**
   * Update a powerpack.
   */
  updatePowerpack: (input: {
    data?: PowerpackData;
    /** ID of the powerpack. */
    powerpack_id: string;
  }) => Promise<PowerpackResponse>;

  /**
   * Delete a powerpack.
   */
  deletePowerpack: (input: {
    /** Powerpack id */
    powerpack_id: string;
  }) => Promise<undefined>;

  /**
   * Get all processes for your organization.
   */
  listProcesses: (input: {
    /** String to search processes by. */
    search?: string;
    /** Comma-separated list of tags to filter processes by. */
    tags?: string;
    /** Unix timestamp (number of seconds since epoch) of the start of the query window. If not provided, the start of the query window will be 15 minutes before the `to` timestamp. If neither `from` nor `to` are provided, the query window will be `[now - 15m, now]`. */
    from?: number;
    /** Unix timestamp (number of seconds since epoch) of the end of the query window. If not provided, the end of the query window will be 15 minutes after the `from` timestamp. If neither `from` nor `to` are provided, the query window will be `[now - 15m, now]`. */
    to?: number;
    /** Maximum number of results returned. */
    "page[limit]"?: number;
    /** String to query the next page of results. This key is provided with each valid response from the API in `meta.page.after`. */
    "page[cursor]"?: string;
  }) => Promise<ProcessSummariesResponse>;

  /**
   * Send server-side events to Product Analytics. Server-side events are retained for 15 months.  Server-Side events in Product Analytics are helpful for tracking events that occur on the server, as opposed to client-side events, which are captured by Real User Monitoring (RUM) SDKs. This allows for a more comprehensive view of the user journey by including actions that happen on the server. Typical examples could be `checkout.completed` or `payment.processed`.  Ingested server-side events are integrated into Product Analytics to allow users to select and filter these events in the event picker, similar to how views or actions are handled.  **Requirements:** - At least one of `usr`, `account`, or `session` must be provided with a valid ID. - The `application.id` must reference a Product Analytics-enabled application.  **Custom Attributes:** Any additional fields in the payload are flattened and searchable as facets. For example, a payload with `{"customer": {"tier": "premium"}}` is searchable with the syntax `@customer.tier:premium` in Datadog.  The status codes answered by the HTTP API are: - 202: Accepted: The request has been accepted for processing - 400: Bad request (likely an issue in the payload formatting) - 401: Unauthorized (likely a missing API Key) - 403: Permission issue (likely using an invalid API Key) - 408: Request Timeout, request should be retried after some time - 413: Payload too large (batch is above 5MB uncompressed) - 429: Too Many Requests, request should be retried after some time - 500: Internal Server Error, the server encountered an unexpected condition that prevented it from fulfilling the request, request should be retried after some time - 503: Service Unavailable, the server is not ready to handle the request probably because it is overloaded, request should be retried after some time
   */
  submitProductAnalyticsEvent: (input: {
    account?: ProductAnalyticsServerSideEventItemAccount;
    application: ProductAnalyticsServerSideEventItemApplication;
    event: ProductAnalyticsServerSideEventItemEvent;
    session?: ProductAnalyticsServerSideEventItemSession;
    type: ProductAnalyticsServerSideEventItemType;
    usr?: ProductAnalyticsServerSideEventItemUsr;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Get facet information for account attributes including possible values and counts
   */
  getAccountFacetInfo: (input: {
    data?: FacetInfoRequestData;
  }) => Promise<FacetInfoResponse>;

  /**
   * Query accounts with flexible filtering by account properties
   */
  queryAccounts: (input: {
    data?: QueryAccountRequestData;
  }) => Promise<QueryResponse>;

  /**
   * Compute scalar analytics results for Product Analytics data. Returns aggregated values (counts, averages, percentiles) optionally grouped by facets.
   */
  queryProductAnalyticsScalar: (input: {
    data: ProductAnalyticsAnalyticsRequestData;
  }) => Promise<ProductAnalyticsScalarResponse>;

  /**
   * Compute timeseries analytics results for Product Analytics data. Returns time-bucketed values for charts and trend analysis. The `compute.interval` field (milliseconds) is required for time bucketing.
   */
  queryProductAnalyticsTimeseries: (input: {
    data: ProductAnalyticsAnalyticsRequestData;
  }) => Promise<ProductAnalyticsTimeseriesResponse>;

  /**
   * Query users filtered by both user properties and event platform data
   */
  queryEventFilteredUsers: (input: {
    data?: QueryEventFilteredUsersRequestData;
  }) => Promise<QueryResponse>;

  /**
   * Get facet information for user attributes including possible values and counts
   */
  getUserFacetInfo: (input: {
    data?: FacetInfoRequestData;
  }) => Promise<FacetInfoResponse>;

  /**
   * Query users with flexible filtering by user properties, with optional wildcard search
   */
  queryUsers: (input: {
    data?: QueryUsersRequestData;
  }) => Promise<QueryResponse>;

  /**
   * Get entity mapping configuration including all available attributes and their properties
   */
  getMapping: (input: {
    /** The entity for which to get the mapping */
    entity: string;
  }) => Promise<GetMappingResponse>;

  /**
   * Create a new data connection and its fields for an entity
   */
  createConnection: (input: {
    data?: CreateConnectionRequestData;
    /** The entity for which to create the connection */
    entity: string;
  }) => Promise<undefined>;

  /**
   * Update an existing data connection by adding, updating, or deleting fields
   */
  updateConnection: (input: {
    data?: UpdateConnectionRequestData;
    /** The entity for which to update the connection */
    entity: string;
  }) => Promise<undefined>;

  /**
   * Delete an existing data connection for an entity
   */
  deleteConnection: (input: {
    /** The connection ID to delete */
    id: string;
    /** The entity for which to delete the connection */
    entity: string;
  }) => Promise<undefined>;

  /**
   * List all data connections for an entity
   */
  listConnections: (input: {
    /** The entity for which to list connections */
    entity: string;
  }) => Promise<ListConnectionsResponse>;

  /**
   * Query scalar values (as seen on Query Value, Table, and Toplist widgets). Multiple data sources are supported with the ability to process the data using formulas and functions.
   */
  queryScalarData: (input: {
    data: ScalarFormulaRequest;
  }) => Promise<ScalarFormulaQueryResponse>;

  /**
   * Query timeseries data across various data sources and process the data by applying formulas and functions.
   */
  queryTimeseriesData: (input: {
    data: TimeseriesFormulaRequest;
  }) => Promise<TimeseriesFormulaQueryResponse>;

  /**
   * Batch query reference table rows by their primary key values.  Returns only found rows in the included array.
   */
  batchRowsQuery: (input: {
    data?: BatchRowsQueryRequestData;
  }) => Promise<BatchRowsQueryResponse>;

  /**
   * List all reference tables in this organization.
   */
  listTables: (input: {
    /** Number of tables to return. */
    "page[limit]"?: number;
    /** Number of tables to skip for pagination. */
    "page[offset]"?: number;
    sort?: ReferenceTableSortType;
    /** Filter by table status. */
    "filter[status]"?: string;
    /** Filter by exact table name match. */
    "filter[table_name][exact]"?: string;
    /** Filter by table name containing substring. */
    "filter[table_name][contains]"?: string;
  }) => Promise<TableResultV2Array>;

  /**
   * Creates a reference table. You can provide data in two ways: 1. Call POST /api/v2/reference-tables/upload to get an upload ID. Then, PUT the CSV data    (not the file itself) in chunks to each URL in the request body. Finally, call this    POST endpoint with `upload_id` in `file_metadata`. 2. Provide `access_details` in `file_metadata` pointing to a CSV file in cloud storage.
   */
  createReferenceTable: (input: {
    data?: CreateTableRequestData;
  }) => Promise<TableResultV2>;

  /**
   * Get a reference table by ID
   */
  getTable: (input: {
    /** Unique identifier of the reference table to retrieve */
    id: string;
  }) => Promise<TableResultV2>;

  /**
   * Update a reference table by ID. You can update the table's data, description, and tags. Note: The source type cannot be changed after table creation. For data updates: For existing tables of type `source:LOCAL_FILE`, call POST api/v2/reference-tables/uploads first to get an upload ID, then PUT chunks of CSV data to each provided URL, and finally call this PATCH endpoint with the upload_id in file_metadata. For existing tables with `source:` types of `S3`, `GCS`, or `AZURE`, provide updated access_details in file_metadata pointing to a CSV file in the same type of cloud storage.
   */
  updateReferenceTable: (input: {
    data?: PatchTableRequestData;
    /** Unique identifier of the reference table to update */
    id: string;
  }) => Promise<undefined>;

  /**
   * Delete a reference table by ID
   */
  deleteTable: (input: {
    /** Unique identifier of the reference table to delete */
    id: string;
  }) => Promise<undefined>;

  /**
   * Get reference table rows by their primary key values.
   */
  getRowsById: (input: {
    /** Unique identifier of the reference table to get rows from */
    id: string;
    /** List of row IDs (primary key values) to retrieve from the reference table. */
    row_id: (string)[];
  }) => Promise<TableRowResourceArray>;

  /**
   * Create or update rows in a Reference Table by their primary key values. If a row with the specified primary key exists, it is updated; otherwise, a new row is created.
   */
  upsertRows: (input: {
    /** List of row resources to create or update in the reference table. */
    data: (BatchUpsertRowsRequestData)[];
    /** Unique identifier of the reference table to upsert rows into */
    id: string;
  }) => Promise<undefined>;

  /**
   * Delete multiple rows from a Reference Table by their primary key values.
   */
  deleteRows: (input: {
    /** List of row resources to delete from the reference table. */
    data: (TableRowResourceIdentifier)[];
    /** Unique identifier of the reference table to delete rows from */
    id: string;
  }) => Promise<undefined>;

  /**
   * Create a reference table upload for bulk data ingestion
   */
  createReferenceTableUpload: (input: {
    data?: CreateUploadRequestData;
  }) => Promise<CreateUploadResponse>;

  /**
   * Retrieve a list of WAF custom rule.
   */
  listApplicationSecurityWafCustomRules: () => Promise<ApplicationSecurityWafCustomRuleListResponse>;

  /**
   * Create a new WAF custom rule with the given parameters.
   */
  createApplicationSecurityWafCustomRule: (input: {
    data: ApplicationSecurityWafCustomRuleCreateData;
  }) => Promise<ApplicationSecurityWafCustomRuleResponse>;

  /**
   * Retrieve a WAF custom rule by ID.
   */
  getApplicationSecurityWafCustomRule: (input: {
    /** The ID of the custom rule. */
    custom_rule_id: string;
  }) => Promise<ApplicationSecurityWafCustomRuleResponse>;

  /**
   * Update a specific WAF custom Rule. Returns the Custom Rule object when the request is successful.
   */
  updateApplicationSecurityWafCustomRule: (input: {
    data: ApplicationSecurityWafCustomRuleUpdateData;
    /** The ID of the custom rule. */
    custom_rule_id: string;
  }) => Promise<ApplicationSecurityWafCustomRuleResponse>;

  /**
   * Delete a specific WAF custom rule.
   */
  deleteApplicationSecurityWafCustomRule: (input: {
    /** The ID of the custom rule. */
    custom_rule_id: string;
  }) => Promise<undefined>;

  /**
   * Retrieve a list of WAF exclusion filters.
   */
  listApplicationSecurityWafExclusionFilters: () => Promise<ApplicationSecurityWafExclusionFiltersResponse>;

  /**
   * Create a new WAF exclusion filter with the given parameters.  A request matched by an exclusion filter will be ignored by the Application Security WAF product. Go to https://app.datadoghq.com/security/appsec/passlist to review existing exclusion filters (also called passlist entries).
   */
  createApplicationSecurityWafExclusionFilter: (input: {
    data: ApplicationSecurityWafExclusionFilterCreateData;
  }) => Promise<ApplicationSecurityWafExclusionFilterResponse>;

  /**
   * Retrieve a specific WAF exclusion filter using its identifier.
   */
  getApplicationSecurityWafExclusionFilter: (input: {
    /** The identifier of the WAF exclusion filter. */
    exclusion_filter_id: string;
  }) => Promise<ApplicationSecurityWafExclusionFilterResponse>;

  /**
   * Update a specific WAF exclusion filter using its identifier. Returns the exclusion filter object when the request is successful.
   */
  updateApplicationSecurityWafExclusionFilter: (input: {
    data: ApplicationSecurityWafExclusionFilterUpdateData;
    /** The identifier of the WAF exclusion filter. */
    exclusion_filter_id: string;
  }) => Promise<ApplicationSecurityWafExclusionFilterResponse>;

  /**
   * Delete a specific WAF exclusion filter using its identifier.
   */
  deleteApplicationSecurityWafExclusionFilter: (input: {
    /** The identifier of the WAF exclusion filter. */
    exclusion_filter_id: string;
  }) => Promise<undefined>;

  /**
   * Get the list of Workload Protection agent rules.  **Note**: This endpoint is not available for the Government (US1-FED) site. Please reference the (US1-FED) specific resource below.
   */
  listCsmThreatsAgentRules: (input: {
    /** The ID of the Agent policy */
    policy_id?: string;
  }) => Promise<CloudWorkloadSecurityAgentRulesListResponse>;

  /**
   * Create a new Workload Protection agent rule with the given parameters.  **Note**: This endpoint is not available for the Government (US1-FED) site. Please reference the (US1-FED) specific resource below.
   */
  createCsmThreatsAgentRule: (input: {
    data: CloudWorkloadSecurityAgentRuleCreateData;
  }) => Promise<CloudWorkloadSecurityAgentRuleResponse>;

  /**
   * Get the details of a specific Workload Protection agent rule.  **Note**: This endpoint is not available for the Government (US1-FED) site. Please reference the (US1-FED) specific resource below.
   */
  getCsmThreatsAgentRule: (input: {
    /** The ID of the Agent rule */
    agent_rule_id: string;
    /** The ID of the Agent policy */
    policy_id?: string;
  }) => Promise<CloudWorkloadSecurityAgentRuleResponse>;

  /**
   * Update a specific Workload Protection Agent rule. Returns the agent rule object when the request is successful.  **Note**: This endpoint is not available for the Government (US1-FED) site. Please reference the (US1-FED) specific resource below.
   */
  updateCsmThreatsAgentRule: (input: {
    data: CloudWorkloadSecurityAgentRuleUpdateData;
    /** The ID of the Agent rule */
    agent_rule_id: string;
    /** The ID of the Agent policy */
    policy_id?: string;
  }) => Promise<CloudWorkloadSecurityAgentRuleResponse>;

  /**
   * Delete a specific Workload Protection agent rule.  **Note**: This endpoint is not available for the Government (US1-FED) site. Please reference the (US1-FED) specific resource below.
   */
  deleteCsmThreatsAgentRule: (input: {
    /** The ID of the Agent rule */
    agent_rule_id: string;
    /** The ID of the Agent policy */
    policy_id?: string;
  }) => Promise<undefined>;

  /**
   * Get the list of Workload Protection policies.  **Note**: This endpoint is not available for the Government (US1-FED) site. Please reference the (US1-FED) specific resource below.
   */
  listCsmThreatsAgentPolicies: () => Promise<CloudWorkloadSecurityAgentPoliciesListResponse>;

  /**
   * Create a new Workload Protection policy with the given parameters.  **Note**: This endpoint is not available for the Government (US1-FED) site. Please reference the (US1-FED) specific resource below.
   */
  createCsmThreatsAgentPolicy: (input: {
    data: CloudWorkloadSecurityAgentPolicyCreateData;
  }) => Promise<CloudWorkloadSecurityAgentPolicyResponse>;

  /**
   * The download endpoint generates a Workload Protection policy file from your currently active Workload Protection agent rules, and downloads them as a `.policy` file. This file can then be deployed to your agents to update the policy running in your environment.  **Note**: This endpoint is not available for the Government (US1-FED) site. Please reference the (US1-FED) specific resource below.
   */
  downloadCsmThreatsPolicy: () => Promise<string>;

  /**
   * Get the details of a specific Workload Protection policy.  **Note**: This endpoint is not available for the Government (US1-FED) site. Please reference the (US1-FED) specific resource below.
   */
  getCsmThreatsAgentPolicy: (input: {
    /** The ID of the Agent policy */
    policy_id: string;
  }) => Promise<CloudWorkloadSecurityAgentPolicyResponse>;

  /**
   * Update a specific Workload Protection policy. Returns the policy object when the request is successful.  **Note**: This endpoint is not available for the Government (US1-FED) site. Please reference the (US1-FED) specific resource below.
   */
  updateCsmThreatsAgentPolicy: (input: {
    data: CloudWorkloadSecurityAgentPolicyUpdateData;
    /** The ID of the Agent policy */
    policy_id: string;
  }) => Promise<CloudWorkloadSecurityAgentPolicyResponse>;

  /**
   * Delete a specific Workload Protection policy.  **Note**: This endpoint is not available for the Government (US1-FED) site. Please reference the (US1-FED) specific resource below.
   */
  deleteCsmThreatsAgentPolicy: (input: {
    /** The ID of the Agent policy */
    policy_id: string;
  }) => Promise<undefined>;

  /**
   * List heatmap snapshots.
   */
  listReplayHeatmapSnapshots: (input: {
    /** Device type to filter snapshots. */
    "filter[device_type]"?: string;
    /** View name to filter snapshots. */
    "filter[view_name]": string;
    /** Maximum number of snapshots to return. */
    "page[limit]"?: number;
    /** Filter by application ID. */
    "filter[application_id]"?: string;
  }) => Promise<SnapshotArray>;

  /**
   * Create a heatmap snapshot.
   */
  createReplayHeatmapSnapshot: (input: {
    data: SnapshotCreateRequestData;
  }) => Promise<Snapshot>;

  /**
   * Update a heatmap snapshot.
   */
  updateReplayHeatmapSnapshot: (input: {
    data: SnapshotUpdateRequestData;
    /** Unique identifier of the heatmap snapshot. */
    snapshot_id: string;
  }) => Promise<Snapshot>;

  /**
   * Delete a heatmap snapshot.
   */
  deleteReplayHeatmapSnapshot: (input: {
    /** Unique identifier of the heatmap snapshot. */
    snapshot_id: string;
  }) => Promise<undefined>;

  /**
   * Retrieves the restriction policy associated with a specified resource.
   */
  getRestrictionPolicy: (input: {
    /** Identifier, formatted as `type:id`. Supported types: `dashboard`, `integration-service`, `integration-webhook`, `notebook`, `powerpack`, `reference-table`, `security-rule`, `slo`, `synthetics-global-variable`, `synthetics-test`, `synthetics-private-location`, `monitor`, `workflow`, `app-builder-app`, `connection`, `connection-group`, `rum-application`, `cross-org-connection`, `spreadsheet`, `on-call-schedule`, `on-call-escalation-policy`, `on-call-team-routing-rules`, `logs-pipeline`, `case-management-project`, `monitor-notification-rule`. */
    resource_id: string;
  }) => Promise<RestrictionPolicyResponse>;

  /**
   * Updates the restriction policy associated with a resource.  #### Supported resources Restriction policies can be applied to the following resources: - Dashboards: `dashboard` - Integration Services: `integration-service` - Integration Webhooks: `integration-webhook` - Notebooks: `notebook` - Powerpacks: `powerpack` - Reference Tables: `reference-table` - Security Rules: `security-rule` - Service Level Objectives: `slo` - Synthetic Global Variables: `synthetics-global-variable` - Synthetic Tests: `synthetics-test` - Synthetic Private Locations: `synthetics-private-location` - Monitors: `monitor` - Workflows: `workflow` - App Builder Apps: `app-builder-app` - Connections: `connection` - Connection Groups: `connection-group` - RUM Applications: `rum-application` - Cross Org Connections: `cross-org-connection` - Spreadsheets: `spreadsheet` - On-Call Schedules: `on-call-schedule` - On-Call Escalation Policies: `on-call-escalation-policy` - On-Call Team Routing Rules: `on-call-team-routing-rules` - Logs Pipelines: `logs-pipeline` - Case Management Projects: `case-management-project` - Monitor Notification Rules: `monitor-notification-rule`  #### Supported relations for resources Resource Type               | Supported Relations ----------------------------|-------------------------- Dashboards                  | `viewer`, `editor` Integration Services        | `viewer`, `editor` Integration Webhooks        | `viewer`, `editor` Notebooks                   | `viewer`, `editor` Powerpacks                  | `viewer`, `editor` Security Rules              | `viewer`, `editor` Service Level Objectives    | `viewer`, `editor` Synthetic Global Variables  | `viewer`, `editor` Synthetic Tests             | `viewer`, `editor` Synthetic Private Locations | `viewer`, `editor` Monitors                    | `viewer`, `editor` Reference Tables            | `viewer`, `editor` Workflows                   | `viewer`, `runner`, `editor` App Builder Apps            | `viewer`, `editor` Connections                 | `viewer`, `resolver`, `editor` Connection Groups           | `viewer`, `editor` RUM Application             | `viewer`, `editor` Cross Org Connections       | `viewer`, `editor` Spreadsheets                | `viewer`, `editor` On-Call Schedules           | `viewer`, `overrider`, `editor` On-Call Escalation Policies | `viewer`, `editor` On-Call Team Routing Rules  | `viewer`, `editor` Logs Pipelines              | `viewer`, `processors_editor`, `editor` Case Management Projects    | `viewer`, `contributor`, `manager` Monitor Notification Rules  | `viewer`, `editor`
   */
  updateRestrictionPolicy: (input: {
    data: RestrictionPolicy;
    /** Identifier, formatted as `type:id`. Supported types: `dashboard`, `integration-service`, `integration-webhook`, `notebook`, `powerpack`, `reference-table`, `security-rule`, `slo`, `synthetics-global-variable`, `synthetics-test`, `synthetics-private-location`, `monitor`, `workflow`, `app-builder-app`, `connection`, `connection-group`, `rum-application`, `cross-org-connection`, `spreadsheet`, `on-call-schedule`, `on-call-escalation-policy`, `on-call-team-routing-rules`, `logs-pipeline`, `case-management-project`, `monitor-notification-rule`. */
    resource_id: string;
    /** Allows admins (users with the `user_access_manage` permission) to remove their own access from the resource if set to `true`. By default, this is set to `false`, preventing admins from locking themselves out. */
    allow_self_lockout?: boolean;
  }) => Promise<RestrictionPolicyResponse>;

  /**
   * Deletes the restriction policy associated with a specified resource.
   */
  deleteRestrictionPolicy: (input: {
    /** Identifier, formatted as `type:id`. Supported types: `dashboard`, `integration-service`, `integration-webhook`, `notebook`, `powerpack`, `reference-table`, `security-rule`, `slo`, `synthetics-global-variable`, `synthetics-test`, `synthetics-private-location`, `monitor`, `workflow`, `app-builder-app`, `connection`, `connection-group`, `rum-application`, `cross-org-connection`, `spreadsheet`, `on-call-schedule`, `on-call-escalation-policy`, `on-call-team-routing-rules`, `logs-pipeline`, `case-management-project`, `monitor-notification-rule`. */
    resource_id: string;
  }) => Promise<undefined>;

  /**
   * Returns all roles, including their names and their unique identifiers.
   */
  listRoles: (input: {
    /** Size for a given page. The maximum allowed value is 100. */
    "page[size]"?: number;
    /** Specific page number to return. */
    "page[number]"?: number;
    sort?: RolesSort;
    /** Filter all roles by the given string. */
    filter?: string;
    /** Filter all roles by the given list of role IDs. */
    "filter[id]"?: string;
  }) => Promise<RolesResponse>;

  /**
   * Create a new role for your organization.
   */
  createRole: (input: {
    data: RoleCreateData;
  }) => Promise<RoleCreateResponse>;

  /**
   * List all role templates
   */
  listRoleTemplates: () => Promise<RoleTemplateArray>;

  /**
   * Get a role in the organization specified by the role’s `role_id`.
   */
  getRole: (input: {
    /** The unique identifier of the role. */
    role_id: string;
  }) => Promise<RoleResponse>;

  /**
   * Edit a role. Can only be used with application keys belonging to administrators.
   */
  updateRole: (input: {
    data: RoleUpdateData;
    /** The unique identifier of the role. */
    role_id: string;
  }) => Promise<RoleUpdateResponse>;

  /**
   * Disables a role.
   */
  deleteRole: (input: {
    /** The unique identifier of the role. */
    role_id: string;
  }) => Promise<undefined>;

  /**
   * Clone an existing role
   */
  cloneRole: (input: {
    data: RoleClone;
    /** The unique identifier of the role. */
    role_id: string;
  }) => Promise<RoleResponse>;

  /**
   * Returns a list of all permissions for a single role.
   */
  listRolePermissions: (input: {
    /** The unique identifier of the role. */
    role_id: string;
  }) => Promise<PermissionsResponse>;

  /**
   * Adds a permission to a role.
   */
  addPermissionToRole: (input: {
    data?: RelationshipToPermissionData;
    /** The unique identifier of the role. */
    role_id: string;
  }) => Promise<PermissionsResponse>;

  /**
   * Removes a permission from a role.
   */
  removePermissionFromRole: (input: {
    data?: RelationshipToPermissionData;
    /** The unique identifier of the role. */
    role_id: string;
  }) => Promise<PermissionsResponse>;

  /**
   * Gets all users of a role.
   */
  listRoleUsers: (input: {
    /** The unique identifier of the role. */
    role_id: string;
    /** Size for a given page. The maximum allowed value is 100. */
    "page[size]"?: number;
    /** Specific page number to return. */
    "page[number]"?: number;
    /** User attribute to order results by. Sort order is **ascending** by default. Sort order is **descending** if the field is prefixed by a negative sign, for example `sort=-name`. Options: `name`, `email`, `status`. */
    sort?: string;
    /** Filter all users by the given string. Defaults to no filtering. */
    filter?: string;
  }) => Promise<UsersResponse>;

  /**
   * Adds a user to a role.
   */
  addUserToRole: (input: {
    data: RelationshipToUserData;
    /** The unique identifier of the role. */
    role_id: string;
  }) => Promise<UsersResponse>;

  /**
   * Removes a user from a role.
   */
  removeUserFromRole: (input: {
    data: RelationshipToUserData;
    /** The unique identifier of the role. */
    role_id: string;
  }) => Promise<UsersResponse>;

  /**
   * The API endpoint to aggregate RUM events into buckets of computed metrics and timeseries.
   */
  aggregateRumEvents: (input: {
    /** The list of metrics or timeseries to compute for the retrieved buckets. */
    compute?: (RumCompute)[];
    filter?: RumQueryFilter;
    /** The rules for the group by. */
    group_by?: (RumGroupBy)[];
    options?: RumQueryOptions;
    page?: RumQueryPageOptions;
  }) => Promise<RumAnalyticsAggregateResponse>;

  /**
   * List all the RUM applications in your organization.
   */
  getRumApplications: () => Promise<RumApplicationsResponse>;

  /**
   * Create a new RUM application in your organization.
   */
  createRumApplication: (input: {
    data: RumApplicationCreate;
  }) => Promise<RumApplicationResponse>;

  /**
   * Order RUM retention filters for a RUM application. Returns RUM retention filter objects without attributes from the request body when the request is successful.
   */
  orderRetentionFilters: (input: {
    /** A list of RUM retention filter IDs along with type. */
    data?: (RumRetentionFiltersOrderData)[];
    /** RUM application ID. */
    app_id: string;
  }) => Promise<RumRetentionFiltersOrderResponse>;

  /**
   * Get the list of RUM retention filters for a RUM application.
   */
  listRetentionFilters: (input: {
    /** RUM application ID. */
    app_id: string;
  }) => Promise<RumRetentionFiltersResponse>;

  /**
   * Create a RUM retention filter for a RUM application. Returns RUM retention filter objects from the request body when the request is successful.
   */
  createRetentionFilter: (input: {
    data: RumRetentionFilterCreateData;
    /** RUM application ID. */
    app_id: string;
  }) => Promise<RumRetentionFilterResponse>;

  /**
   * Get a RUM retention filter for a RUM application.
   */
  getRetentionFilter: (input: {
    /** RUM application ID. */
    app_id: string;
    /** Retention filter ID. */
    rf_id: string;
  }) => Promise<RumRetentionFilterResponse>;

  /**
   * Update a RUM retention filter for a RUM application. Returns RUM retention filter objects from the request body when the request is successful.
   */
  updateRetentionFilter: (input: {
    data: RumRetentionFilterUpdateData;
    /** RUM application ID. */
    app_id: string;
    /** Retention filter ID. */
    rf_id: string;
  }) => Promise<RumRetentionFilterResponse>;

  /**
   * Delete a RUM retention filter for a RUM application.
   */
  deleteRetentionFilter: (input: {
    /** RUM application ID. */
    app_id: string;
    /** Retention filter ID. */
    rf_id: string;
  }) => Promise<undefined>;

  /**
   * Get the RUM application with given ID in your organization.
   */
  getRumApplication: (input: {
    /** RUM application ID. */
    id: string;
  }) => Promise<RumApplicationResponse>;

  /**
   * Update the RUM application with given ID in your organization.
   */
  updateRumApplication: (input: {
    data: RumApplicationUpdate;
    /** RUM application ID. */
    id: string;
  }) => Promise<RumApplicationResponse>;

  /**
   * Delete an existing RUM application in your organization.
   */
  deleteRumApplication: (input: {
    /** RUM application ID. */
    id: string;
  }) => Promise<undefined>;

  /**
   * Get the list of configured rum-based metrics with their definitions.
   */
  listRumMetrics: () => Promise<RumMetricsResponse>;

  /**
   * Create a metric based on your organization's RUM data. Returns the rum-based metric object from the request body when the request is successful.
   */
  createRumMetric: (input: {
    data: RumMetricCreateData;
  }) => Promise<RumMetricResponse>;

  /**
   * Get a specific rum-based metric from your organization.
   */
  getRumMetric: (input: {
    /** The name of the rum-based metric. */
    metric_id: string;
  }) => Promise<RumMetricResponse>;

  /**
   * Update a specific rum-based metric from your organization. Returns the rum-based metric object from the request body when the request is successful.
   */
  updateRumMetric: (input: {
    data: RumMetricUpdateData;
    /** The name of the rum-based metric. */
    metric_id: string;
  }) => Promise<RumMetricResponse>;

  /**
   * Delete a specific rum-based metric from your organization.
   */
  deleteRumMetric: (input: {
    /** The name of the rum-based metric. */
    metric_id: string;
  }) => Promise<undefined>;

  /**
   * List endpoint returns events that match a RUM search query. [Results are paginated][1].  Use this endpoint to see your latest RUM events.  [1]: https://docs.datadoghq.com/logs/guide/collect-multiple-logs-with-pagination
   */
  listRumEvents: (input: {
    /** Search query following RUM syntax. */
    "filter[query]"?: string;
    /** Minimum timestamp for requested events. */
    "filter[from]"?: string;
    /** Maximum timestamp for requested events. */
    "filter[to]"?: string;
    sort?: RumSort;
    /** List following results with a cursor provided in the previous query. */
    "page[cursor]"?: string;
    /** Maximum number of events in the response. */
    "page[limit]"?: number;
  }) => Promise<RumEventsResponse>;

  /**
   * List endpoint returns RUM events that match a RUM search query. [Results are paginated][1].  Use this endpoint to build complex RUM events filtering and search.  [1]: https://docs.datadoghq.com/logs/guide/collect-multiple-logs-with-pagination
   */
  searchRumEvents: (input: {
    filter?: RumQueryFilter;
    options?: RumQueryOptions;
    page?: RumQueryPageOptions;
    sort?: RumSort;
  }) => Promise<RumEventsResponse>;

  /**
   * List playlists.
   */
  listRumReplayPlaylists: (input: {
    /** Filter playlists by the UUID of the user who created them. */
    "filter[created_by_uuid]"?: string;
    /** Search query to filter playlists by name. */
    "filter[query]"?: string;
    /** Page number for pagination (0-indexed). */
    "page[number]"?: number;
    /** Number of items per page. */
    "page[size]"?: number;
  }) => Promise<PlaylistArray>;

  /**
   * Create a playlist.
   */
  createRumReplayPlaylist: (input: {
    data: PlaylistData;
  }) => Promise<Playlist>;

  /**
   * Get a playlist.
   */
  getRumReplayPlaylist: (input: {
    /** Unique identifier of the playlist. */
    playlist_id: number;
  }) => Promise<Playlist>;

  /**
   * Update a playlist.
   */
  updateRumReplayPlaylist: (input: {
    data: PlaylistData;
    /** Unique identifier of the playlist. */
    playlist_id: number;
  }) => Promise<Playlist>;

  /**
   * Delete a playlist.
   */
  deleteRumReplayPlaylist: (input: {
    /** Unique identifier of the playlist. */
    playlist_id: number;
  }) => Promise<undefined>;

  /**
   * List sessions in a playlist.
   */
  listRumReplayPlaylistSessions: (input: {
    /** Unique identifier of the playlist. */
    playlist_id: number;
    /** Page number for pagination (0-indexed). */
    "page[number]"?: number;
    /** Number of items per page. */
    "page[size]"?: number;
  }) => Promise<PlaylistsSessionArray>;

  /**
   * Remove sessions from a playlist.
   */
  bulkRemoveRumReplayPlaylistSessions: (input: {
    /** Array of session identifier data objects. */
    data: (SessionIdData)[];
    /** Unique identifier of the playlist. */
    playlist_id: number;
  }) => Promise<undefined>;

  /**
   * Add a session to a playlist.
   */
  addRumReplaySessionToPlaylist: (input: {
    /** Unique identifier of the playlist. */
    playlist_id: number;
    /** Unique identifier of the session. */
    session_id: string;
    /** Data source type. Valid values: 'rum' or 'product_analytics'. Defaults to 'rum'. */
    data_source?: string;
    /** Server-side timestamp in milliseconds. */
    ts: number;
  }) => Promise<PlaylistsSession>;

  /**
   * Remove a session from a playlist.
   */
  removeRumReplaySessionFromPlaylist: (input: {
    /** Unique identifier of the playlist. */
    playlist_id: number;
    /** Unique identifier of the session. */
    session_id: string;
  }) => Promise<undefined>;

  /**
   * Get segments for a view.
   */
  getSegments: (input: {
    /** Unique identifier of the view. */
    view_id: string;
    /** Unique identifier of the session. */
    session_id: string;
    /** Storage source: 'event_platform' or 'blob'. */
    source?: string;
    /** Server-side timestamp in milliseconds. */
    ts?: number;
    /** Maximum size in bytes for the segment list. */
    max_list_size?: number;
    /** Paging token for pagination. */
    paging?: string;
  }) => Promise<undefined>;

  /**
   * List session watchers.
   */
  listRumReplaySessionWatchers: (input: {
    /** Unique identifier of the session. */
    session_id: string;
    /** Number of items per page. */
    "page[size]"?: number;
    /** Page number for pagination (0-indexed). */
    "page[number]"?: number;
  }) => Promise<WatcherArray>;

  /**
   * Record a session watch.
   */
  createRumReplaySessionWatch: (input: {
    data: WatchData;
    /** Unique identifier of the session. */
    session_id: string;
  }) => Promise<Watch>;

  /**
   * Delete session watch history.
   */
  deleteRumReplaySessionWatch: (input: {
    /** Unique identifier of the session. */
    session_id: string;
  }) => Promise<undefined>;

  /**
   * List watched sessions.
   */
  listRumReplayViewershipHistorySessions: (input: {
    /** Start timestamp in milliseconds for watched_at filter. */
    "filter[watched_at][start]"?: number;
    /** Page number for pagination (0-indexed). */
    "page[number]"?: number;
    /** Filter by user UUID. Defaults to current user if not specified. */
    "filter[created_by]"?: string;
    /** End timestamp in milliseconds for watched_at filter. */
    "filter[watched_at][end]"?: number;
    /** Comma-separated list of session IDs to filter by. */
    "filter[session_ids]"?: string;
    /** Number of items per page. */
    "page[size]"?: number;
    /** Filter by application ID. */
    "filter[application_id]"?: string;
  }) => Promise<ViewershipHistorySessionArray>;

  /**
   * Endpoint for uploading IdP metadata for SAML setup.  Use this endpoint to upload or replace IdP metadata for SAML login configuration.
   */
  uploadIdPMetadata: (input: {
    /** The IdP metadata XML file */
    idp_file?: string;
  }) => Promise<undefined>;

  /**
   * Fetches all rule outcomes.
   */
  listScorecardOutcomes: (input: {
    /** Size for a given page. The maximum allowed value is 100. */
    "page[size]"?: number;
    /** Specific offset to use as the beginning of the returned page. */
    "page[offset]"?: number;
    /** Include related rule details in the response. */
    include?: string;
    /** Return only specified values in the outcome attributes. */
    "fields[outcome]"?: string;
    /** Return only specified values in the included rule details. */
    "fields[rule]"?: string;
    /** Filter the outcomes on a specific service name. */
    "filter[outcome][service_name]"?: string;
    /** Filter the outcomes by a specific state. */
    "filter[outcome][state]"?: string;
    /** Filter outcomes on whether a rule is enabled/disabled. */
    "filter[rule][enabled]"?: boolean;
    /** Filter outcomes based on rule ID. */
    "filter[rule][id]"?: string;
    /** Filter outcomes based on rule name. */
    "filter[rule][name]"?: string;
  }) => Promise<OutcomesResponse>;

  /**
   * Updates multiple scorecard rule outcomes in a single batched request.
   */
  updateScorecardOutcomesAsync: (input: {
    data?: UpdateOutcomesAsyncRequestData;
  }) => Promise<undefined>;

  /**
   * Sets multiple service-rule outcomes in a single batched request.
   */
  createScorecardOutcomesBatch: (input: {
    data?: OutcomesBatchRequestData;
  }) => Promise<OutcomesBatchResponse>;

  /**
   * Fetch all rules.
   */
  listScorecardRules: (input: {
    /** Size for a given page. The maximum allowed value is 100. */
    "page[size]"?: number;
    /** Specific offset to use as the beginning of the returned page. */
    "page[offset]"?: number;
    /** Include related scorecard details in the response. */
    include?: string;
    /** Filter the rules on a rule ID. */
    "filter[rule][id]"?: string;
    /** Filter for enabled rules only. */
    "filter[rule][enabled]"?: boolean;
    /** Filter for custom rules only. */
    "filter[rule][custom]"?: boolean;
    /** Filter rules on the rule name. */
    "filter[rule][name]"?: string;
    /** Filter rules on the rule description. */
    "filter[rule][description]"?: string;
    /** Return only specific fields in the response for rule attributes. */
    "fields[rule]"?: string;
    /** Return only specific fields in the included response for scorecard attributes. */
    "fields[scorecard]"?: string;
  }) => Promise<ListRulesResponse>;

  /**
   * Creates a new rule.
   */
  createScorecardRule: (input: {
    data?: CreateRuleRequestData;
  }) => Promise<CreateRuleResponse>;

  /**
   * Updates an existing rule.
   */
  updateScorecardRule: (input: {
    data?: UpdateRuleRequestData;
    /** The ID of the rule. */
    rule_id: string;
  }) => Promise<UpdateRuleResponse>;

  /**
   * Deletes a single rule.
   */
  deleteScorecardRule: (input: {
    /** The ID of the rule. */
    rule_id: string;
  }) => Promise<undefined>;

  /**
   * Get the list of users assigned seats for a product code.
   */
  getSeatsUsers: (input: {
    /** The product code for which to retrieve seat users. */
    product_code: string;
    /** Maximum number of results to return. */
    "page[limit]"?: number;
    /** Cursor for pagination. */
    "page[cursor]"?: string;
  }) => Promise<SeatUserDataArray>;

  /**
   * Assign seats to users for a product code.
   */
  assignSeatsUser: (input: {
    /** The data for the assign seats user request. */
    data?: AssignSeatsUserRequestData;
  }) => Promise<AssignSeatsUserResponse>;

  /**
   * Unassign seats from users for a product code.
   */
  unassignSeatsUser: (input: {
    /** The data for the unassign seats user request. */
    data?: UnassignSeatsUserRequestData;
  }) => Promise<undefined>;

  /**
   * Get a list of entity risk scores for your organization. Entity risk scores provide security risk assessment for entities like cloud resources, identities, or services based on detected signals, misconfigurations, and identity risks.
   */
  listEntityRiskScores: (input: {
    /** Start time for the query in Unix timestamp (milliseconds). Defaults to 2 weeks ago. */
    from?: number;
    /** End time for the query in Unix timestamp (milliseconds). Defaults to now. */
    to?: number;
    /** Size of the page to return. Maximum is 1000. */
    "page[size]"?: number;
    /** Page number to return (1-indexed). */
    "page[number]"?: number;
    /** Query ID for pagination consistency. */
    "page[queryId]"?: string;
    /** Sort order for results. Format: `field:direction` where direction is `asc` or `desc`. Supported fields: `riskScore`, `lastDetected`, `firstDetected`, `entityName`, `signalsDetected`. */
    "filter[sort]"?: string;
    /** Supports filtering by entity attributes, risk scores, severity, and more. Example: `severity:critical AND entityType:aws_iam_user` */
    "filter[query]"?: string;
    /** Filter by entity type(s). Can specify multiple values. */
    entityType?: (string)[];
  }) => Promise<SecurityEntityRiskScoresResponse>;

  /**
   * The download endpoint generates a Workload Protection policy file from your currently active Workload Protection agent rules, and downloads them as a `.policy` file. This file can then be deployed to your agents to update the policy running in your environment.  **Note**: This endpoint should only be used for the Government (US1-FED) site.
   */
  downloadCloudWorkloadPolicyFile: () => Promise<string>;

  /**
   * Get a list of security findings that match a search query. [See the schema for security findings](https://docs.datadoghq.com/security/guide/findings-schema/).  ### Query Syntax  This endpoint uses the logs query syntax. Findings attributes (living in the attributes.attributes. namespace) are prefixed by @ when queried. Tags are queried without a prefix.  Example: `@severity:(critical OR high) @status:open team:platform`
   */
  listSecurityFindings: (input: {
    /** The search query following log search syntax. */
    "filter[query]"?: string;
    /** Get the next page of results with a cursor provided in the previous query. */
    "page[cursor]"?: string;
    /** The maximum number of findings in the response. */
    "page[limit]"?: number;
    sort?: SecurityFindingsSort;
  }) => Promise<ListSecurityFindingsResponse>;

  /**
   * Create cases for security findings. You can create up to 50 cases per request and associate up to 50 security findings per case. Security findings that are already attached to another case will be detached from their previous case and attached to the newly created case.
   */
  createCases: (input: {
    /** Array of case creation request data objects. */
    data: (CreateCaseRequestData)[];
  }) => Promise<FindingCaseResponseArray>;

  /**
   * Detach security findings from their case. This operation dissociates security findings from their associated cases without deleting the cases themselves. You can detach security findings from multiple different cases in a single request, with a limit of 50 security findings per request. Security findings that are not currently attached to any case will be ignored.
   */
  detachCase: (input: {
    data?: DetachCaseRequestData;
  }) => Promise<undefined>;

  /**
   * Attach security findings to a case. You can attach up to 50 security findings per case. Security findings that are already attached to another case will be detached from their previous case and attached to the specified case.
   */
  attachCase: (input: {
    data?: AttachCaseRequestData;
    /** Unique identifier of the case to attach security findings to */
    case_id: string;
  }) => Promise<FindingCaseResponse>;

  /**
   * Create Jira issues for security findings. This operation creates a case in Datadog and a Jira issue linked to that case for bidirectional sync between Datadog and Jira. To configure the Jira integration, see [Bidirectional ticket syncing with Jira](https://docs.datadoghq.com/security/ticketing_integrations/#bidirectional-ticket-syncing-with-jira). You can create up to 50 Jira issues per request and associate up to 50 security findings per Jira issue. Security findings that are already attached to another Jira issue will be detached from their previous Jira issue and attached to the newly created Jira issue.
   */
  createJiraIssues: (input: {
    /** Array of Jira issue creation request data objects. */
    data: (CreateJiraIssueRequestData)[];
  }) => Promise<FindingCaseResponseArray>;

  /**
   * Attach security findings to a Jira issue by providing the Jira issue URL. You can attach up to 50 security findings per Jira issue. If the Jira issue is not linked to any case, this operation will create a case for the security findings and link the Jira issue to the newly created case. To configure the Jira integration, see [Bidirectional ticket syncing with Jira](https://docs.datadoghq.com/security/ticketing_integrations/#bidirectional-ticket-syncing-with-jira). Security findings that are already attached to another Jira issue will be detached from their previous Jira issue and attached to the specified Jira issue.
   */
  attachJiraIssue: (input: {
    data?: AttachJiraIssueRequestData;
  }) => Promise<FindingCaseResponse>;

  /**
   * Get a list of security findings that match a search query. [See the schema for security findings](https://docs.datadoghq.com/security/guide/findings-schema/).  ### Query Syntax  The API uses the logs query syntax. Findings attributes (living in the attributes.attributes. namespace) are prefixed by @ when queried. Tags are queried without a prefix.  Example: `@severity:(critical OR high) @status:open team:platform`
   */
  searchSecurityFindings: (input: {
    data?: SecurityFindingsSearchRequestData;
  }) => Promise<ListSecurityFindingsResponse>;

  /**
   * Get a list of assets SBOMs for an organization.  ### Pagination  Please review the [Pagination section](#pagination) for the "List Vulnerabilities" endpoint.  ### Filtering  Please review the [Filtering section](#filtering) for the "List Vulnerabilities" endpoint.  ### Metadata  Please review the [Metadata section](#metadata) for the "List Vulnerabilities" endpoint.
   */
  listAssetsSboMs: (input: {
    /** Its value must come from the `links` section of the response of the first request. Do not manually edit it. */
    "page[token]"?: string;
    /** The page number to be retrieved. It should be equal to or greater than 1. */
    "page[number]"?: number;
    "filter[asset_type]"?: AssetType;
    /** The name of the asset for the SBOM request. */
    "filter[asset_name]"?: string;
    /** The name of the component that is a dependency of an asset. */
    "filter[package_name]"?: string;
    /** The version of the component that is a dependency of an asset. */
    "filter[package_version]"?: string;
    /** The software license name of the component that is a dependency of an asset. */
    "filter[license_name]"?: string;
    "filter[license_type]"?: SbomComponentLicenseType;
  }) => Promise<ListAssetsSboMsResponse>;

  /**
   * Get a single SBOM related to an asset by its type and name.
   */
  getSbom: (input: {
    asset_type: AssetType;
    /** The name of the asset for the SBOM request. */
    "filter[asset_name]": string;
    /** The container image `repo_digest` for the SBOM request. When the requested asset type is 'Image', this filter is mandatory. */
    "filter[repo_digest]"?: string;
    "ext:format"?: SbomFormat;
  }) => Promise<GetSbomResponse>;

  /**
   * Get a list of security scanned assets metadata for an organization.  ### Pagination  For the "List Vulnerabilities" endpoint, see the [Pagination section](#pagination).  ### Filtering  For the "List Vulnerabilities" endpoint, see the [Filtering section](#filtering).  ### Metadata   For the "List Vulnerabilities" endpoint, see the [Metadata section](#metadata).  ### Related endpoints  This endpoint returns additional metadata for cloud resources that is not available from the standard resource endpoints. To access a richer dataset, call this endpoint together with the relevant resource endpoint(s) and merge (join) their results using the resource identifier.  **Hosts**  To enrich host data, join the response from the [Hosts](https://docs.datadoghq.com/api/latest/hosts/) endpoint with the response from the scanned-assets-metadata endpoint on the following key fields:  | ENDPOINT | JOIN KEY | TYPE | | --- | --- | --- | | [/api/v1/hosts](https://docs.datadoghq.com/api/latest/hosts/) | host_list.host_name | string | | /api/v2/security/scanned-assets-metadata | data.attributes.asset.name | string |  **Host Images**  To enrich host image data, join the response from the [Hosts](https://docs.datadoghq.com/api/latest/hosts/) endpoint with the response from the scanned-assets-metadata endpoint on the following key fields:  | ENDPOINT | JOIN KEY | TYPE | | --- | --- | --- | | [/api/v1/hosts](https://docs.datadoghq.com/api/latest/hosts/) | host_list.tags_by_source["Amazon Web Services"]["image"] | string | | /api/v2/security/scanned-assets-metadata | data.attributes.asset.name | string |  **Container Images**  To enrich container image data, join the response from the [Container Images](https://docs.datadoghq.com/api/latest/container-images/) endpoint with the response from the scanned-assets-metadata endpoint on the following key fields:  | ENDPOINT | JOIN KEY | TYPE | | --- | --- | --- | | [/api/v2/container_images](https://docs.datadoghq.com/api/latest/container-images/) | `data.attributes.name`@`data.attributes.repo_digest` | string | | /api/v2/security/scanned-assets-metadata | data.attributes.asset.name | string |
   */
  listScannedAssetsMetadata: (input: {
    /** Its value must come from the `links` section of the response of the first request. Do not manually edit it. */
    "page[token]"?: string;
    /** The page number to be retrieved. It should be equal to or greater than 1. */
    "page[number]"?: number;
    "filter[asset.type]"?: CloudAssetType;
    /** The name of the scanned asset. */
    "filter[asset.name]"?: string;
    /** The origin of last success scan. */
    "filter[last_success.origin]"?: string;
    /** The environment of last success scan. */
    "filter[last_success.env]"?: string;
  }) => Promise<ScannedAssetsMetadata>;

  /**
   * Returns the list of notification rules for security signals.
   */
  getSignalNotificationRules: () => Promise<{ data?: (NotificationRule)[] }>;

  /**
   * Create a new notification rule for security signals and return the created rule.
   */
  createSignalNotificationRule: (input: {
    data?: CreateNotificationRuleParametersData;
  }) => Promise<NotificationRuleResponse>;

  /**
   * Get the details of a notification rule for security signals.
   */
  getSignalNotificationRule: (input: {
    /** ID of the notification rule. */
    id: string;
  }) => Promise<NotificationRuleResponse>;

  /**
   * Partially update the notification rule. All fields are optional; if a field is not provided, it is not updated.
   */
  patchSignalNotificationRule: (input: {
    data?: PatchNotificationRuleParametersData;
    /** ID of the notification rule. */
    id: string;
  }) => Promise<NotificationRuleResponse>;

  /**
   * Delete a notification rule for security signals.
   */
  deleteSignalNotificationRule: (input: {
    /** ID of the notification rule. */
    id: string;
  }) => Promise<undefined>;

  /**
   * Get a list of vulnerabilities.  ### Pagination  Pagination is enabled by default in both `vulnerabilities` and `assets`. The size of the page varies depending on the endpoint and cannot be modified. To automate the request of the next page, you can use the links section in the response.  This endpoint will return paginated responses. The pages are stored in the links section of the response:  ```JSON {   "data": [...],   "meta": {...},   "links": {     "self": "https://.../api/v2/security/vulnerabilities",     "first": "https://.../api/v2/security/vulnerabilities?page[number]=1&page[token]=abc",     "last": "https://.../api/v2/security/vulnerabilities?page[number]=43&page[token]=abc",     "next": "https://.../api/v2/security/vulnerabilities?page[number]=2&page[token]=abc"   } } ```   - `links.previous` is empty if the first page is requested. - `links.next` is empty if the last page is requested.  #### Token  Vulnerabilities can be created, updated or deleted at any point in time.  Upon the first request, a token is created to ensure consistency across subsequent paginated requests.  A token is valid only for 24 hours.  #### First request  We consider a request to be the first request when there is no `page[token]` parameter.  The response of this first request contains the newly created token in the `links` section.  This token can then be used in the subsequent paginated requests.  *Note: The first request may take longer to complete than subsequent requests.*  #### Subsequent requests  Any request containing valid `page[token]` and `page[number]` parameters will be considered a subsequent request.  If the `token` is invalid, a `404` response will be returned.  If the page `number` is invalid, a `400` response will be returned.  The returned `token` is valid for all requests in the pagination sequence. To send paginated requests in parallel, reuse the same `token` and change only the `page[number]` parameter.  ### Filtering  The request can include some filter parameters to filter the data to be retrieved. The format of the filter parameters follows the [JSON:API format](https://jsonapi.org/format/#fetching-filtering): `filter[$prop_name]`, where `prop_name` is the property name in the entity being filtered by.  All filters can include multiple values, where data will be filtered with an OR clause: `filter[title]=Title1,Title2` will filter all vulnerabilities where title is equal to `Title1` OR `Title2`.  String filters are case sensitive.  Boolean filters accept `true` or `false` as values.  Number filters must include an operator as a second filter input: `filter[$prop_name][$operator]`. For example, for the vulnerabilities endpoint: `filter[cvss.base.score][lte]=8`.  Available operators are: `eq` (==), `lt` (<), `lte` (<=), `gt` (>) and `gte` (>=).  ### Metadata  Following [JSON:API format](https://jsonapi.org/format/#document-meta), object including non-standard meta-information.  This endpoint includes the meta member in the response. For more details on each of the properties included in this section, check the endpoints response tables.  ```JSON {   "data": [...],   "meta": {     "total": 1500,     "count": 18732,     "token": "some_token"   },   "links": {...} } ``` ### Extensions  Requests may include extensions to modify the behavior of the requested endpoint. The filter parameters follow the [JSON:API format](https://jsonapi.org/extensions/#extensions) format: `ext:$extension_name`, where `extension_name` is the name of the modifier that is being applied.  Extensions can only include one value: `ext:modifier=value`.
   */
  listVulnerabilities: (input: {
    /** Its value must come from the `links` section of the response of the first request. Do not manually edit it. */
    "page[token]"?: string;
    /** The page number to be retrieved. It should be equal or greater than `1` */
    "page[number]"?: number;
    "filter[type]"?: VulnerabilityType;
    /** Filter by vulnerability base (i.e. from the original advisory) severity score. */
    "filter[cvss.base.score][`$op`]"?: number;
    "filter[cvss.base.severity]"?: VulnerabilitySeverity;
    /** Filter by vulnerability base CVSS vector. */
    "filter[cvss.base.vector]"?: string;
    /** Filter by vulnerability Datadog severity score. */
    "filter[cvss.datadog.score][`$op`]"?: number;
    "filter[cvss.datadog.severity]"?: VulnerabilitySeverity;
    /** Filter by vulnerability Datadog CVSS vector. */
    "filter[cvss.datadog.vector]"?: string;
    "filter[status]"?: VulnerabilityStatus;
    "filter[tool]"?: VulnerabilityTool;
    /** Filter by library name. */
    "filter[library.name]"?: string;
    /** Filter by library version. */
    "filter[library.version]"?: string;
    /** Filter by advisory ID. */
    "filter[advisory.id]"?: string;
    /** Filter by exploitation probability. */
    "filter[risks.exploitation_probability]"?: boolean;
    /** Filter by POC exploit availability. */
    "filter[risks.poc_exploit_available]"?: boolean;
    /** Filter by public exploit availability. */
    "filter[risks.exploit_available]"?: boolean;
    /** Filter by vulnerability [EPSS](https://www.first.org/epss/) severity score. */
    "filter[risks.epss.score][`$op`]"?: number;
    "filter[risks.epss.severity]"?: VulnerabilitySeverity;
    /** Filter by language. */
    "filter[language]"?: string;
    "filter[ecosystem]"?: VulnerabilityEcosystem;
    /** Filter by vulnerability location. */
    "filter[code_location.location]"?: string;
    /** Filter by vulnerability file path. */
    "filter[code_location.file_path]"?: string;
    /** Filter by method. */
    "filter[code_location.method]"?: string;
    /** Filter by fix availability. */
    "filter[fix_available]"?: boolean;
    /** Filter by vulnerability `repo_digest` (when the vulnerability is related to `Image` asset). */
    "filter[repo_digests]"?: string;
    /** Filter by origin. */
    "filter[origin]"?: string;
    /** Filter for whether the vulnerability affects a running kernel (for vulnerabilities related to a `Host` asset). */
    "filter[running_kernel]"?: boolean;
    /** Filter by asset name. This field supports the usage of wildcards (*). */
    "filter[asset.name]"?: string;
    "filter[asset.type]"?: AssetType;
    /** Filter by the first version of the asset this vulnerability has been detected on. */
    "filter[asset.version.first]"?: string;
    /** Filter by the last version of the asset this vulnerability has been detected on. */
    "filter[asset.version.last]"?: string;
    /** Filter by the repository url associated to the asset. */
    "filter[asset.repository_url]"?: string;
    /** Filter whether the asset is in production or not. */
    "filter[asset.risks.in_production]"?: boolean;
    /** Filter whether the asset is under attack or not. */
    "filter[asset.risks.under_attack]"?: boolean;
    /** Filter whether the asset is publicly accessible or not. */
    "filter[asset.risks.is_publicly_accessible]"?: boolean;
    /** Filter whether the asset is publicly accessible or not. */
    "filter[asset.risks.has_privileged_access]"?: boolean;
    /** Filter whether the asset  has access to sensitive data or not. */
    "filter[asset.risks.has_access_to_sensitive_data]"?: boolean;
    /** Filter by asset environments. */
    "filter[asset.environments]"?: string;
    /** Filter by asset teams. */
    "filter[asset.teams]"?: string;
    /** Filter by asset architecture. */
    "filter[asset.arch]"?: string;
    /** Filter by asset operating system name. */
    "filter[asset.operating_system.name]"?: string;
    /** Filter by asset operating system version. */
    "filter[asset.operating_system.version]"?: string;
  }) => Promise<ListVulnerabilitiesResponse>;

  /**
   * Returns the list of notification rules for security vulnerabilities.
   */
  getVulnerabilityNotificationRules: () => Promise<{ data?: (NotificationRule)[] }>;

  /**
   * Create a new notification rule for security vulnerabilities and return the created rule.
   */
  createVulnerabilityNotificationRule: (input: {
    data?: CreateNotificationRuleParametersData;
  }) => Promise<NotificationRuleResponse>;

  /**
   * Get the details of a notification rule for security vulnerabilities.
   */
  getVulnerabilityNotificationRule: (input: {
    /** ID of the notification rule. */
    id: string;
  }) => Promise<NotificationRuleResponse>;

  /**
   * Partially update the notification rule. All fields are optional; if a field is not provided, it is not updated.
   */
  patchVulnerabilityNotificationRule: (input: {
    data?: PatchNotificationRuleParametersData;
    /** ID of the notification rule. */
    id: string;
  }) => Promise<NotificationRuleResponse>;

  /**
   * Delete a notification rule for security vulnerabilities.
   */
  deleteVulnerabilityNotificationRule: (input: {
    /** ID of the notification rule. */
    id: string;
  }) => Promise<undefined>;

  /**
   * Get a list of vulnerable assets.  ### Pagination  Please review the [Pagination section for the "List Vulnerabilities"](#pagination) endpoint.  ### Filtering  Please review the [Filtering section for the "List Vulnerabilities"](#filtering) endpoint.  ### Metadata  Please review the [Metadata section for the "List Vulnerabilities"](#metadata) endpoint.
   */
  listVulnerableAssets: (input: {
    /** Its value must come from the `links` section of the response of the first request. Do not manually edit it. */
    "page[token]"?: string;
    /** The page number to be retrieved. It should be equal or greater than `1` */
    "page[number]"?: number;
    /** Filter by name. This field supports the usage of wildcards (*). */
    "filter[name]"?: string;
    "filter[type]"?: AssetType;
    /** Filter by the first version of the asset since it has been vulnerable. */
    "filter[version.first]"?: string;
    /** Filter by the last detected version of the asset. */
    "filter[version.last]"?: string;
    /** Filter by the repository url associated to the asset. */
    "filter[repository_url]"?: string;
    /** Filter whether the asset is in production or not. */
    "filter[risks.in_production]"?: boolean;
    /** Filter whether the asset (Service) is under attack or not. */
    "filter[risks.under_attack]"?: boolean;
    /** Filter whether the asset (Host) is publicly accessible or not. */
    "filter[risks.is_publicly_accessible]"?: boolean;
    /** Filter whether the asset (Host) has privileged access or not. */
    "filter[risks.has_privileged_access]"?: boolean;
    /** Filter whether the asset (Host)  has access to sensitive data or not. */
    "filter[risks.has_access_to_sensitive_data]"?: boolean;
    /** Filter by environment. */
    "filter[environments]"?: string;
    /** Filter by teams. */
    "filter[teams]"?: string;
    /** Filter by architecture. */
    "filter[arch]"?: string;
    /** Filter by operating system name. */
    "filter[operating_system.name]"?: string;
    /** Filter by operating system version. */
    "filter[operating_system.version]"?: string;
  }) => Promise<ListVulnerableAssetsResponse>;

  /**
   * Get the list of agent rules.  **Note**: This endpoint should only be used for the Government (US1-FED) site.
   */
  listCloudWorkloadSecurityAgentRules: () => Promise<CloudWorkloadSecurityAgentRulesListResponse>;

  /**
   * Create a new agent rule with the given parameters.  **Note**: This endpoint should only be used for the Government (US1-FED) site.
   */
  createCloudWorkloadSecurityAgentRule: (input: {
    data: CloudWorkloadSecurityAgentRuleCreateData;
  }) => Promise<CloudWorkloadSecurityAgentRuleResponse>;

  /**
   * Get the details of a specific agent rule.  **Note**: This endpoint should only be used for the Government (US1-FED) site.
   */
  getCloudWorkloadSecurityAgentRule: (input: {
    /** The ID of the Agent rule */
    agent_rule_id: string;
  }) => Promise<CloudWorkloadSecurityAgentRuleResponse>;

  /**
   * Update a specific agent rule. Returns the agent rule object when the request is successful.  **Note**: This endpoint should only be used for the Government (US1-FED) site.
   */
  updateCloudWorkloadSecurityAgentRule: (input: {
    data: CloudWorkloadSecurityAgentRuleUpdateData;
    /** The ID of the Agent rule */
    agent_rule_id: string;
  }) => Promise<CloudWorkloadSecurityAgentRuleResponse>;

  /**
   * Delete a specific agent rule.  **Note**: This endpoint should only be used for the Government (US1-FED) site.
   */
  deleteCloudWorkloadSecurityAgentRule: (input: {
    /** The ID of the Agent rule */
    agent_rule_id: string;
  }) => Promise<undefined>;

  /**
   * Get the list of all critical assets.
   */
  listSecurityMonitoringCriticalAssets: () => Promise<SecurityMonitoringCriticalAssetsResponse>;

  /**
   * Create a new critical asset.
   */
  createSecurityMonitoringCriticalAsset: (input: {
    data: SecurityMonitoringCriticalAssetCreateData;
  }) => Promise<SecurityMonitoringCriticalAssetResponse>;

  /**
   * Get the list of critical assets that affect a specific existing rule by the rule's ID.
   */
  getCriticalAssetsAffectingRule: (input: {
    /** The ID of the rule. */
    rule_id: string;
  }) => Promise<SecurityMonitoringCriticalAssetsResponse>;

  /**
   * Get the details of a specific critical asset.
   */
  getSecurityMonitoringCriticalAsset: (input: {
    /** The ID of the critical asset. */
    critical_asset_id: string;
  }) => Promise<SecurityMonitoringCriticalAssetResponse>;

  /**
   * Update a specific critical asset.
   */
  updateSecurityMonitoringCriticalAsset: (input: {
    data: SecurityMonitoringCriticalAssetUpdateData;
    /** The ID of the critical asset. */
    critical_asset_id: string;
  }) => Promise<SecurityMonitoringCriticalAssetResponse>;

  /**
   * Delete a specific critical asset.
   */
  deleteSecurityMonitoringCriticalAsset: (input: {
    /** The ID of the critical asset. */
    critical_asset_id: string;
  }) => Promise<undefined>;

  /**
   * Get the list of configured security filters with their definitions.
   */
  listSecurityFilters: () => Promise<SecurityFiltersResponse>;

  /**
   * Create a security filter.  See the [security filter guide](https://docs.datadoghq.com/security_platform/guide/how-to-setup-security-filters-using-security-monitoring-api/) for more examples.
   */
  createSecurityFilter: (input: {
    data: SecurityFilterCreateData;
  }) => Promise<SecurityFilterResponse>;

  /**
   * Get the details of a specific security filter.  See the [security filter guide](https://docs.datadoghq.com/security_platform/guide/how-to-setup-security-filters-using-security-monitoring-api/) for more examples.
   */
  getSecurityFilter: (input: {
    /** The ID of the security filter. */
    security_filter_id: string;
  }) => Promise<SecurityFilterResponse>;

  /**
   * Update a specific security filter. Returns the security filter object when the request is successful.
   */
  updateSecurityFilter: (input: {
    data: SecurityFilterUpdateData;
    /** The ID of the security filter. */
    security_filter_id: string;
  }) => Promise<SecurityFilterResponse>;

  /**
   * Delete a specific security filter.
   */
  deleteSecurityFilter: (input: {
    /** The ID of the security filter. */
    security_filter_id: string;
  }) => Promise<undefined>;

  /**
   * Get the list of all suppression rules.
   */
  listSecurityMonitoringSuppressions: (input: {
    /** Query string. */
    query?: string;
    sort?: SecurityMonitoringSuppressionSort;
    /** Size for a given page. Use `-1` to return all items. */
    "page[size]"?: number;
    /** Specific page number to return. */
    "page[number]"?: number;
  }) => Promise<SecurityMonitoringPaginatedSuppressionsResponse>;

  /**
   * Create a new suppression rule.
   */
  createSecurityMonitoringSuppression: (input: {
    data: SecurityMonitoringSuppressionCreateData;
  }) => Promise<SecurityMonitoringSuppressionResponse>;

  /**
   * Get the list of suppressions that would affect a rule.
   */
  getSuppressionsAffectingFutureRule: (input: {
    body: SecurityMonitoringRuleCreatePayload;
  }) => Promise<SecurityMonitoringSuppressionsResponse>;

  /**
   * Get the list of suppressions that affect a specific existing rule by its ID.
   */
  getSuppressionsAffectingRule: (input: {
    /** The ID of the rule. */
    rule_id: string;
  }) => Promise<SecurityMonitoringSuppressionsResponse>;

  /**
   * Validate a suppression rule.
   */
  validateSecurityMonitoringSuppression: (input: {
    data: SecurityMonitoringSuppressionCreateData;
  }) => Promise<undefined>;

  /**
   * Get the details of a specific suppression rule.
   */
  getSecurityMonitoringSuppression: (input: {
    /** The ID of the suppression rule */
    suppression_id: string;
  }) => Promise<SecurityMonitoringSuppressionResponse>;

  /**
   * Update a specific suppression rule.
   */
  updateSecurityMonitoringSuppression: (input: {
    data: SecurityMonitoringSuppressionUpdateData;
    /** The ID of the suppression rule */
    suppression_id: string;
  }) => Promise<SecurityMonitoringSuppressionResponse>;

  /**
   * Delete a specific suppression rule.
   */
  deleteSecurityMonitoringSuppression: (input: {
    /** The ID of the suppression rule */
    suppression_id: string;
  }) => Promise<undefined>;

  /**
   * Get a suppression's version history.
   */
  getSuppressionVersionHistory: (input: {
    /** The ID of the suppression rule */
    suppression_id: string;
    /** Size for a given page. The maximum allowed value is 100. */
    "page[size]"?: number;
    /** Specific page number to return. */
    "page[number]"?: number;
  }) => Promise<GetSuppressionVersionHistoryResponse>;

  /**
   * Get the activation and configuration states for all security monitoring content packs. This endpoint returns status information about each content pack including activation state, integration status, and log collection status.
   */
  getContentPacksStates: () => Promise<SecurityMonitoringContentPackStatesResponse>;

  /**
   * Activate a security monitoring content pack. This operation configures the necessary log filters or security filters depending on the pricing model and updates the content pack activation state.
   */
  activateContentPack: (input: {
    /** The ID of the content pack to activate. */
    content_pack_id: string;
  }) => Promise<undefined>;

  /**
   * Deactivate a security monitoring content pack. This operation removes the content pack's configuration from log filters or security filters and updates the content pack activation state.
   */
  deactivateContentPack: (input: {
    /** The ID of the content pack to deactivate. */
    content_pack_id: string;
  }) => Promise<undefined>;

  /**
   * List rules.
   */
  listSecurityMonitoringRules: (input: {
    /** Size for a given page. The maximum allowed value is 100. */
    "page[size]"?: number;
    /** Specific page number to return. */
    "page[number]"?: number;
    /** A search query to filter security rules. You can filter by attributes such as `type`, `source`, `tags`. */
    query?: string;
    sort?: SecurityMonitoringRuleSort;
  }) => Promise<SecurityMonitoringListRulesResponse>;

  /**
   * Create a detection rule.
   */
  createSecurityMonitoringRule: (input: {
    body: SecurityMonitoringRuleCreatePayload;
  }) => Promise<SecurityMonitoringRuleResponse>;

  /**
   * Export a list of security monitoring rules as a ZIP file containing JSON rule definitions. The endpoint accepts a list of rule IDs and returns a ZIP archive where each rule is saved as a separate JSON file named after the rule.
   */
  bulkExportSecurityMonitoringRules: (input: {
    data: SecurityMonitoringRuleBulkExportData;
  }) => Promise<string>;

  /**
   * Convert a rule that doesn't (yet) exist from JSON to Terraform for Datadog provider resource `datadog_security_monitoring_rule`. You can do so for the following rule types: - App and API Protection - Cloud SIEM (log detection and signal correlation) - Workload Protection  You can convert Cloud Security configuration rules using Terraform's [Datadog Cloud Configuration Rule resource](https://registry.terraform.io/providers/DataDog/datadog/latest/docs/resources/cloud_configuration_rule).
   */
  convertSecurityMonitoringRuleFromJsonToTerraform: (input: {
    body: SecurityMonitoringRuleConvertPayload;
  }) => Promise<SecurityMonitoringRuleConvertResponse>;

  /**
   * Test a rule.
   */
  testSecurityMonitoringRule: (input: {
    rule?: SecurityMonitoringRuleTestPayload;
    /** Data payloads used to test rules query with the expected result. */
    ruleQueryPayloads?: (SecurityMonitoringRuleQueryPayload)[];
  }) => Promise<SecurityMonitoringRuleTestResponse>;

  /**
   * Validate a detection rule.
   */
  validateSecurityMonitoringRule: (input: {
    body: SecurityMonitoringRuleValidatePayload;
  }) => Promise<undefined>;

  /**
   * Get a rule's details.
   */
  getSecurityMonitoringRule: (input: {
    /** The ID of the rule. */
    rule_id: string;
  }) => Promise<SecurityMonitoringRuleResponse>;

  /**
   * Update an existing rule. When updating `cases`, `queries` or `options`, the whole field must be included. For example, when modifying a query all queries must be included. Default rules can only be updated to be enabled, to change notifications, or to update the tags (default tags cannot be removed).
   */
  updateSecurityMonitoringRule: (input: {
    /** Calculated fields. Only allowed for scheduled rules - in other words, when schedulingOptions is also defined. */
    calculatedFields?: (CalculatedField)[];
    /** Cases for generating signals. */
    cases?: (SecurityMonitoringRuleCase)[];
    complianceSignalOptions?: CloudConfigurationRuleComplianceSignalOptions;
    /** Custom/Overridden Message for generated signals (used in case of Default rule update). */
    customMessage?: string;
    /** Custom/Overridden name (used in case of Default rule update). */
    customName?: string;
    /** Additional queries to filter matched events before they are processed. This field is deprecated for log detection, signal correlation, and workload security rules. */
    filters?: (SecurityMonitoringFilter)[];
    /** Additional grouping to perform on top of the existing groups in the query section. Must be a subset of the existing groups. */
    groupSignalsBy?: (string)[];
    /** Whether the notifications include the triggering group-by values in their title. */
    hasExtendedTitle?: boolean;
    /** Whether the rule is enabled. */
    isEnabled?: boolean;
    /** Message for generated signals. */
    message?: string;
    /** Name of the rule. */
    name?: string;
    options?: SecurityMonitoringRuleOptions;
    /** Queries for selecting logs which are part of the rule. */
    queries?: (SecurityMonitoringRuleQuery)[];
    /** Reference tables for the rule. */
    referenceTables?: (SecurityMonitoringReferenceTable)[];
    schedulingOptions?: SecurityMonitoringSchedulingOptions;
    /** Tags for generated signals. */
    tags?: (string)[];
    /** Cases for generating signals from third-party rules. Only available for third-party rules. */
    thirdPartyCases?: (SecurityMonitoringThirdPartyRuleCase)[];
    /** The version of the rule being updated. */
    version?: number;
    /** The ID of the rule. */
    rule_id: string;
  }) => Promise<SecurityMonitoringRuleResponse>;

  /**
   * Delete an existing rule. Default rules cannot be deleted.
   */
  deleteSecurityMonitoringRule: (input: {
    /** The ID of the rule. */
    rule_id: string;
  }) => Promise<undefined>;

  /**
   * Convert an existing rule from JSON to Terraform for Datadog provider resource `datadog_security_monitoring_rule`. You can do so for the following rule types: - App and API Protection - Cloud SIEM (log detection and signal correlation) - Workload Protection  You can convert Cloud Security configuration rules using Terraform's [Datadog Cloud Configuration Rule resource](https://registry.terraform.io/providers/DataDog/datadog/latest/docs/resources/cloud_configuration_rule).
   */
  convertExistingSecurityMonitoringRule: (input: {
    /** The ID of the rule. */
    rule_id: string;
  }) => Promise<SecurityMonitoringRuleConvertResponse>;

  /**
   * Test an existing rule.
   */
  testExistingSecurityMonitoringRule: (input: {
    rule?: SecurityMonitoringRuleTestPayload;
    /** Data payloads used to test rules query with the expected result. */
    ruleQueryPayloads?: (SecurityMonitoringRuleQueryPayload)[];
    /** The ID of the rule. */
    rule_id: string;
  }) => Promise<SecurityMonitoringRuleTestResponse>;

  /**
   * Get a rule's version history.
   */
  getRuleVersionHistory: (input: {
    /** The ID of the rule. */
    rule_id: string;
    /** Size for a given page. The maximum allowed value is 100. */
    "page[size]"?: number;
    /** Specific page number to return. */
    "page[number]"?: number;
  }) => Promise<GetRuleVersionHistoryResponse>;

  /**
   * The list endpoint returns security signals that match a search query. Both this endpoint and the POST endpoint can be used interchangeably when listing security signals.
   */
  listSecurityMonitoringSignals: (input: {
    /** The search query for security signals. */
    "filter[query]"?: string;
    /** The minimum timestamp for requested security signals. */
    "filter[from]"?: string;
    /** The maximum timestamp for requested security signals. */
    "filter[to]"?: string;
    sort?: SecurityMonitoringSignalsSort;
    /** A list of results using the cursor provided in the previous query. */
    "page[cursor]"?: string;
    /** The maximum number of security signals in the response. */
    "page[limit]"?: number;
  }) => Promise<SecurityMonitoringSignalsListResponse>;

  /**
   * Change the triage assignees of multiple security signals at once. The maximum number of signals that can be updated in a single request is 199.
   */
  bulkEditSecurityMonitoringSignalsAssignee: (input: {
    /** An array of signal assignee updates. */
    data: (SecurityMonitoringSignalsBulkAssigneeUpdateData)[];
  }) => Promise<SecurityMonitoringSignalsBulkTriageUpdateResponse>;

  /**
   * Change the triage states of multiple security signals at once. The maximum number of signals that can be updated in a single request is 199.
   */
  bulkEditSecurityMonitoringSignalsState: (input: {
    /** An array of signal state updates. */
    data: (SecurityMonitoringSignalsBulkStateUpdateData)[];
  }) => Promise<SecurityMonitoringSignalsBulkTriageUpdateResponse>;

  /**
   * Returns security signals that match a search query. Both this endpoint and the GET endpoint can be used interchangeably for listing security signals.
   */
  searchSecurityMonitoringSignals: (input: {
    filter?: SecurityMonitoringSignalListRequestFilter;
    page?: SecurityMonitoringSignalListRequestPage;
    sort?: SecurityMonitoringSignalsSort;
  }) => Promise<SecurityMonitoringSignalsListResponse>;

  /**
   * Get a signal's details.
   */
  getSecurityMonitoringSignal: (input: {
    /** The ID of the signal. */
    signal_id: string;
  }) => Promise<SecurityMonitoringSignalResponse>;

  /**
   * Modify the triage assignee of a security signal.
   */
  editSecurityMonitoringSignalAssignee: (input: {
    data: SecurityMonitoringSignalAssigneeUpdateData;
    /** The ID of the signal. */
    signal_id: string;
  }) => Promise<SecurityMonitoringSignalTriageUpdateResponse>;

  /**
   * Change the related incidents for a security signal.
   */
  editSecurityMonitoringSignalIncidents: (input: {
    data: SecurityMonitoringSignalIncidentsUpdateData;
    /** The ID of the signal. */
    signal_id: string;
  }) => Promise<SecurityMonitoringSignalTriageUpdateResponse>;

  /**
   * Change the triage state of a security signal.
   */
  editSecurityMonitoringSignalState: (input: {
    data: SecurityMonitoringSignalStateUpdateData;
    /** The ID of the signal. */
    signal_id: string;
  }) => Promise<SecurityMonitoringSignalTriageUpdateResponse>;

  /**
   * List all the Scanning groups in your organization.
   */
  listScanningGroups: () => Promise<SensitiveDataScannerGetConfigResponse>;

  /**
   * Reorder the list of groups.
   */
  reorderScanningGroups: (input: {
    data: SensitiveDataScannerReorderConfig;
    meta: SensitiveDataScannerMetaVersionOnly;
  }) => Promise<SensitiveDataScannerReorderGroupsResponse>;

  /**
   * Create a scanning group. The request MAY include a configuration relationship. A rules relationship can be omitted entirely, but if it is included it MUST be null or an empty array (rules cannot be created at the same time). The new group will be ordered last within the configuration.
   */
  createScanningGroup: (input: {
    data?: SensitiveDataScannerGroupCreate;
    meta?: SensitiveDataScannerMetaVersionOnly;
  }) => Promise<SensitiveDataScannerCreateGroupResponse>;

  /**
   * Update a group, including the order of the rules. Rules within the group are reordered by including a rules relationship. If the rules relationship is present, its data section MUST contain linkages for all of the rules currently in the group, and MUST NOT contain any others.
   */
  updateScanningGroup: (input: {
    data: SensitiveDataScannerGroupUpdate;
    meta: SensitiveDataScannerMetaVersionOnly;
    /** The ID of a group of rules. */
    group_id: string;
  }) => Promise<SensitiveDataScannerGroupUpdateResponse>;

  /**
   * Delete a given group.
   */
  deleteScanningGroup: (input: {
    meta: SensitiveDataScannerMetaVersionOnly;
    /** The ID of a group of rules. */
    group_id: string;
  }) => Promise<SensitiveDataScannerGroupDeleteResponse>;

  /**
   * Create a scanning rule in a sensitive data scanner group, ordered last. The posted rule MUST include a group relationship. It MUST include either a standard_pattern relationship or a regex attribute, but not both. If included_attributes is empty or missing, we will scan all attributes except excluded_attributes. If both are missing, we will scan the whole event.
   */
  createScanningRule: (input: {
    data: SensitiveDataScannerRuleCreate;
    meta: SensitiveDataScannerMetaVersionOnly;
  }) => Promise<SensitiveDataScannerCreateRuleResponse>;

  /**
   * Update a scanning rule. The request body MUST NOT include a standard_pattern relationship, as that relationship is non-editable. Trying to edit the regex attribute of a rule with a standard_pattern relationship will also result in an error.
   */
  updateScanningRule: (input: {
    data: SensitiveDataScannerRuleUpdate;
    meta: SensitiveDataScannerMetaVersionOnly;
    /** The ID of the rule. */
    rule_id: string;
  }) => Promise<SensitiveDataScannerRuleUpdateResponse>;

  /**
   * Delete a given rule.
   */
  deleteScanningRule: (input: {
    meta: SensitiveDataScannerMetaVersionOnly;
    /** The ID of the rule. */
    rule_id: string;
  }) => Promise<SensitiveDataScannerRuleDeleteResponse>;

  /**
   * Returns all standard patterns.
   */
  listStandardPatterns: () => Promise<SensitiveDataScannerStandardPatternsResponseData>;

  /**
   * The metrics end-point allows you to post time-series data that can be graphed on Datadog’s dashboards. The maximum payload size is 500 kilobytes (512000 bytes). Compressed payloads must have a decompressed size of less than 5 megabytes (5242880 bytes).  If you’re submitting metrics directly to the Datadog API without using DogStatsD, expect:  - 64 bits for the timestamp - 64 bits for the value - 20 bytes for the metric names - 50 bytes for the timeseries - The full payload is approximately 100 bytes.  Host name is one of the resources in the Resources field.
   */
  submitMetrics: (input: {
    /** A list of timeseries to submit to Datadog. */
    series: (MetricSeries)[];
    "Content-Encoding"?: MetricContentEncoding;
  }, options?: { headers?: { "Content-Encoding"?: "deflate" | "zstd1" | "gzip" } }) => Promise<IntakePayloadAccepted>;

  /**
   * Create a service account for your organization.
   */
  createServiceAccount: (input: {
    data: ServiceAccountCreateData;
  }) => Promise<UserResponse>;

  /**
   * List all application keys available for this service account.
   */
  listServiceAccountApplicationKeys: (input: {
    /** The ID of the service account. */
    service_account_id: string;
    /** Size for a given page. The maximum allowed value is 100. */
    "page[size]"?: number;
    /** Specific page number to return. */
    "page[number]"?: number;
    sort?: ApplicationKeysSort;
    /** Filter application keys by the specified string. */
    filter?: string;
    /** Only include application keys created on or after the specified date. */
    "filter[created_at][start]"?: string;
    /** Only include application keys created on or before the specified date. */
    "filter[created_at][end]"?: string;
  }) => Promise<ListApplicationKeysResponse>;

  /**
   * Create an application key for this service account.
   */
  createServiceAccountApplicationKey: (input: {
    data: ApplicationKeyCreateData;
    /** The ID of the service account. */
    service_account_id: string;
  }) => Promise<ApplicationKeyResponse>;

  /**
   * Get an application key owned by this service account.
   */
  getServiceAccountApplicationKey: (input: {
    /** The ID of the service account. */
    service_account_id: string;
    /** The ID of the application key. */
    app_key_id: string;
  }) => Promise<PartialApplicationKeyResponse>;

  /**
   * Edit an application key owned by this service account.
   */
  updateServiceAccountApplicationKey: (input: {
    data: ApplicationKeyUpdateData;
    /** The ID of the service account. */
    service_account_id: string;
    /** The ID of the application key. */
    app_key_id: string;
  }) => Promise<PartialApplicationKeyResponse>;

  /**
   * Delete an application key owned by this service account.
   */
  deleteServiceAccountApplicationKey: (input: {
    /** The ID of the service account. */
    service_account_id: string;
    /** The ID of the application key. */
    app_key_id: string;
  }) => Promise<undefined>;

  /**
   * Get all incident services uploaded for the requesting user's organization. If the `include[users]` query parameter is provided, the included attribute will contain the users related to these incident services.
   */
  listIncidentServices: (input: {
    include?: IncidentRelatedObject;
    /** Size for a given page. The maximum allowed value is 100. */
    "page[size]"?: number;
    /** Specific offset to use as the beginning of the returned page. */
    "page[offset]"?: number;
    /** A search query that filters services by name. */
    filter?: string;
  }) => Promise<IncidentServicesResponse>;

  /**
   * Creates a new incident service.
   */
  createIncidentService: (input: {
    data: IncidentServiceCreateData;
  }) => Promise<IncidentServiceResponse>;

  /**
   * Get a list of all service definitions from the Datadog Service Catalog.
   */
  listServiceDefinitions: (input: {
    /** Size for a given page. The maximum allowed value is 100. */
    "page[size]"?: number;
    /** Specific page number to return. */
    "page[number]"?: number;
    schema_version?: ServiceDefinitionSchemaVersions;
  }) => Promise<ServiceDefinitionsListResponse>;

  /**
   * Create or update service definition in the Datadog Service Catalog.
   */
  createOrUpdateServiceDefinitions: (input: {
    body: ServiceDefinitionsCreateRequest;
  }) => Promise<ServiceDefinitionCreateResponse>;

  /**
   * Get a single service definition from the Datadog Service Catalog.
   */
  getServiceDefinition: (input: {
    /** The name of the service. */
    service_name: string;
    schema_version?: ServiceDefinitionSchemaVersions;
  }) => Promise<ServiceDefinitionGetResponse>;

  /**
   * Delete a single service definition in the Datadog Service Catalog.
   */
  deleteServiceDefinition: (input: {
    /** The name of the service. */
    service_name: string;
  }) => Promise<undefined>;

  /**
   * Get details of an incident service. If the `include[users]` query parameter is provided, the included attribute will contain the users related to these incident services.
   */
  getIncidentService: (input: {
    /** The ID of the incident service. */
    service_id: string;
    include?: IncidentRelatedObject;
  }) => Promise<IncidentServiceResponse>;

  /**
   * Updates an existing incident service. Only provide the attributes which should be updated as this request is a partial update.
   */
  updateIncidentService: (input: {
    data: IncidentServiceUpdateData;
    /** The ID of the incident service. */
    service_id: string;
  }) => Promise<IncidentServiceResponse>;

  /**
   * Deletes an existing incident service.
   */
  deleteIncidentService: (input: {
    /** The ID of the incident service. */
    service_id: string;
  }) => Promise<undefined>;

  /**
   * List hist signals.
   */
  listSecurityMonitoringHistsignals: (input: {
    /** The search query for security signals. */
    "filter[query]"?: string;
    /** The minimum timestamp for requested security signals. */
    "filter[from]"?: string;
    /** The maximum timestamp for requested security signals. */
    "filter[to]"?: string;
    sort?: SecurityMonitoringSignalsSort;
    /** A list of results using the cursor provided in the previous query. */
    "page[cursor]"?: string;
    /** The maximum number of security signals in the response. */
    "page[limit]"?: number;
  }) => Promise<SecurityMonitoringSignalsListResponse>;

  /**
   * Search hist signals.
   */
  searchSecurityMonitoringHistsignals: (input: {
    filter?: SecurityMonitoringSignalListRequestFilter;
    page?: SecurityMonitoringSignalListRequestPage;
    sort?: SecurityMonitoringSignalsSort;
  }) => Promise<SecurityMonitoringSignalsListResponse>;

  /**
   * Get a hist signal's details.
   */
  getSecurityMonitoringHistsignal: (input: {
    /** The ID of the threat hunting signal. */
    histsignal_id: string;
  }) => Promise<SecurityMonitoringSignalResponse>;

  /**
   * List threat hunting jobs.
   */
  listThreatHuntingJobs: (input: {
    /** Size for a given page. The maximum allowed value is 100. */
    "page[size]"?: number;
    /** Specific page number to return. */
    "page[number]"?: number;
    /** The order of the jobs in results. */
    sort?: string;
    /** Query used to filter items from the fetched list. */
    "filter[query]"?: string;
  }) => Promise<ListThreatHuntingJobsResponse>;

  /**
   * Run a threat hunting job.
   */
  runThreatHuntingJob: (input: {
    data?: RunThreatHuntingJobRequestData;
  }) => Promise<JobCreateResponse>;

  /**
   * Convert a job result to a signal.
   */
  convertJobResultToSignal: (input: {
    data?: ConvertJobResultsToSignalsData;
  }) => Promise<undefined>;

  /**
   * Get a job's details.
   */
  getThreatHuntingJob: (input: {
    /** The ID of the job. */
    job_id: string;
  }) => Promise<ThreatHuntingJobResponse>;

  /**
   * Delete an existing job.
   */
  deleteThreatHuntingJob: (input: {
    /** The ID of the job. */
    job_id: string;
  }) => Promise<undefined>;

  /**
   * Cancel a threat hunting job.
   */
  cancelThreatHuntingJob: (input: {
    /** The ID of the job. */
    job_id: string;
  }) => Promise<undefined>;

  /**
   * Get a job's hist signals.
   */
  getSecurityMonitoringHistsignalsByJobId: (input: {
    /** The ID of the job. */
    job_id: string;
    /** The search query for security signals. */
    "filter[query]"?: string;
    /** The minimum timestamp for requested security signals. */
    "filter[from]"?: string;
    /** The maximum timestamp for requested security signals. */
    "filter[to]"?: string;
    sort?: SecurityMonitoringSignalsSort;
    /** A list of results using the cursor provided in the previous query. */
    "page[cursor]"?: string;
    /** The maximum number of security signals in the response. */
    "page[limit]"?: number;
  }) => Promise<SecurityMonitoringSignalsListResponse>;

  /**
   * Create a job to generate an SLO report. The report job is processed asynchronously and eventually results in a CSV report being available for download.  Check the status of the job and download the CSV report using the returned `report_id`.
   */
  createSloReportJob: (input: {
    data: SloReportCreateRequestData;
  }) => Promise<SloReportPostResponse>;

  /**
   * Download an SLO report. This can only be performed after the report job has completed.  Reports are not guaranteed to exist indefinitely. Datadog recommends that you download the report as soon as it is available.
   */
  getSloReport: (input: {
    /** The ID of the report job. */
    report_id: string;
  }) => Promise<string>;

  /**
   * Get the status of the SLO report job.
   */
  getSloReportJobStatus: (input: {
    /** The ID of the report job. */
    report_id: string;
  }) => Promise<SloReportStatusGetResponse>;

  /**
   * Get the status of a Service Level Objective (SLO) for a given time period.  This endpoint returns the current SLI value, error budget remaining, and other status information for the specified SLO.
   */
  getSloStatus: (input: {
    /** The ID of the SLO. */
    slo_id: string;
    /** The starting timestamp for the SLO status query in epoch seconds. */
    from_ts: number;
    /** The ending timestamp for the SLO status query in epoch seconds. */
    to_ts: number;
    /** Whether to exclude correction windows from the SLO status calculation. Defaults to false. */
    disable_corrections?: boolean;
  }) => Promise<SloStatusResponse>;

  /**
   * This endpoint is currently experimental and restricted to Datadog internal use only. Retrieve resource recommendations for a Spark job. The caller (Spark Gateway or DJM UI) provides a service name and SPA returns structured recommendations for driver and executor resources. The version with a shard should be preferred, where possible, as it gives more accurate results.
   */
  getSpaRecommendations: (input: {
    /** The service name for a spark job. */
    service: string;
    /** The recommendation service should not use its metrics cache. */
    bypass_cache?: string;
  }) => Promise<RecommendationDocument>;

  /**
   * This endpoint is currently experimental and restricted to Datadog internal use only. Retrieve resource recommendations for a Spark job. The caller (Spark Gateway or DJM UI) provides a service name and shard identifier, and SPA returns structured recommendations for driver and executor resources.
   */
  getSpaRecommendationsWithShard: (input: {
    /** The shard tag for a spark job, which differentiates jobs within the same service that have different resource needs */
    shard: string;
    /** The service name for a spark job */
    service: string;
    /** The recommendation service should not use its metrics cache. */
    bypass_cache?: string;
  }) => Promise<RecommendationDocument>;

  /**
   * The API endpoint to aggregate spans into buckets and compute metrics and timeseries. This endpoint is rate limited to `300` requests per hour.
   */
  aggregateSpans: (input: {
    data?: SpansAggregateData;
  }) => Promise<SpansAggregateResponse>;

  /**
   * List endpoint returns spans that match a span search query. [Results are paginated][1].  Use this endpoint to see your latest spans. This endpoint is rate limited to `300` requests per hour.  [1]: /logs/guide/collect-multiple-logs-with-pagination?tab=v2api
   */
  listSpansGet: (input: {
    /** Search query following spans syntax. */
    "filter[query]"?: string;
    /** Minimum timestamp for requested spans. Supports date-time ISO8601, date math, and regular timestamps (milliseconds). */
    "filter[from]"?: string;
    /** Maximum timestamp for requested spans. Supports date-time ISO8601, date math, and regular timestamps (milliseconds). */
    "filter[to]"?: string;
    sort?: SpansSort;
    /** List following results with a cursor provided in the previous query. */
    "page[cursor]"?: string;
    /** Maximum number of spans in the response. */
    "page[limit]"?: number;
  }) => Promise<SpansListResponse>;

  /**
   * List endpoint returns spans that match a span search query. [Results are paginated][1].  Use this endpoint to build complex spans filtering and search. This endpoint is rate limited to `300` requests per hour.  [1]: /logs/guide/collect-multiple-logs-with-pagination?tab=v2api
   */
  listSpans: (input: {
    data?: SpansListRequestData;
  }) => Promise<SpansListResponse>;

  /**
   * Post dependencies for analysis
   */
  createScaResult: (input: {
    data?: ScaRequestData;
  }) => Promise<undefined>;

  /**
   * POST request to resolve vulnerable symbols
   */
  createScaResolveVulnerableSymbols: (input: {
    data?: ResolveVulnerableSymbolsRequestData;
  }) => Promise<ResolveVulnerableSymbolsResponse>;

  /**
   * Get a custom ruleset by name
   */
  getCustomRuleset: (input: {
    /** The ruleset name */
    ruleset_name: string;
  }) => Promise<CustomRulesetResponse>;

  /**
   * Update an existing custom ruleset
   */
  updateCustomRuleset: (input: {
    data?: CustomRulesetRequestData;
    /** The ruleset name */
    ruleset_name: string;
  }) => Promise<CustomRulesetResponse>;

  /**
   * Delete a custom ruleset
   */
  deleteCustomRuleset: (input: {
    /** The ruleset name */
    ruleset_name: string;
  }) => Promise<undefined>;

  /**
   * Create a new custom rule within a ruleset
   */
  createCustomRule: (input: {
    data?: CustomRuleRequestData;
    /** The ruleset name */
    ruleset_name: string;
  }) => Promise<CustomRuleResponse>;

  /**
   * Get a custom rule by name
   */
  getCustomRule: (input: {
    /** The ruleset name */
    ruleset_name: string;
    /** The rule name */
    rule_name: string;
  }) => Promise<CustomRuleResponse>;

  /**
   * Delete a custom rule
   */
  deleteCustomRule: (input: {
    /** The ruleset name */
    ruleset_name: string;
    /** The rule name */
    rule_name: string;
  }) => Promise<undefined>;

  /**
   * Get all revisions for a custom rule
   */
  listCustomRuleRevisions: (input: {
    /** The ruleset name */
    ruleset_name: string;
    /** The rule name */
    rule_name: string;
    /** Pagination offset */
    "page[offset]"?: number;
    /** Pagination limit */
    "page[limit]"?: number;
  }) => Promise<CustomRuleRevisionsResponse>;

  /**
   * Create a new revision for a custom rule
   */
  createCustomRuleRevision: (input: {
    data?: CustomRuleRevisionRequestData;
    /** The ruleset name */
    ruleset_name: string;
    /** The rule name */
    rule_name: string;
  }) => Promise<undefined>;

  /**
   * Revert a custom rule to a previous revision
   */
  revertCustomRuleRevision: (input: {
    data?: RevertCustomRuleRevisionRequestData;
    /** The ruleset name */
    ruleset_name: string;
    /** The rule name */
    rule_name: string;
  }) => Promise<undefined>;

  /**
   * Get a specific revision of a custom rule
   */
  getCustomRuleRevision: (input: {
    /** The ruleset name */
    ruleset_name: string;
    /** The rule name */
    rule_name: string;
    /** The revision ID */
    id: string;
  }) => Promise<CustomRuleRevisionResponse>;

  /**
   * Get rules for multiple rulesets in batch.
   */
  listMultipleRulesets: (input: {
    data?: GetMultipleRulesetsRequestData;
  }) => Promise<GetMultipleRulesetsResponse>;

  /**
   * Returns a list of Secrets rules with ID, Pattern, Description, Priority, and SDS ID.
   */
  getSecretsRules: () => Promise<SecretRuleArray>;

  /**
   * Lists all status pages for the organization.
   */
  listStatusPages: (input: {
    /** Offset to use as the start of the page. */
    "page[offset]"?: number;
    /** The number of status pages to return per page. */
    "page[limit]"?: number;
    /** Comma-separated list of resources to include. Supported values: created_by_user, last_modified_by_user. */
    include?: string;
  }) => Promise<StatusPageArray>;

  /**
   * Creates a new status page. **Note**: Publishing a status page on creation via the `enabled` property will be deprecated. Use the dedicated [publish](#publish-status-page) status page endpoint after creation instead.
   */
  createStatusPage: (input: {
    data?: CreateStatusPageRequestData;
    /** Comma-separated list of resources to include. Supported values: created_by_user, last_modified_by_user. */
    include?: string;
  }) => Promise<StatusPage>;

  /**
   * Lists all degradations for the organization. Optionally filter by status and page.
   */
  listDegradations: (input: {
    /** Optional page id filter. */
    "filter[page_id]"?: string;
    /** Offset to use as the start of the page. */
    "page[offset]"?: number;
    /** The number of degradations to return per page. */
    "page[limit]"?: number;
    /** Comma-separated list of resources to include. Supported values: created_by_user, last_modified_by_user, status_page. */
    include?: string;
    /** Optional degradation status filter. Supported values: investigating, identified, monitoring, resolved. */
    "filter[status]"?: string;
    /** Sort order. Prefix with '-' for descending. Supported values: created_at, -created_at, modified_at, -modified_at. */
    sort?: string;
  }) => Promise<DegradationArray>;

  /**
   * Lists all maintenances for the organization. Optionally filter by status and page.
   */
  listMaintenances: (input: {
    /** Optional page id filter. */
    "filter[page_id]"?: string;
    /** Offset to use as the start of the page. */
    "page[offset]"?: number;
    /** The number of maintenances to return per page. */
    "page[limit]"?: number;
    /** Comma-separated list of resources to include. Supported values: created_by_user, last_modified_by_user, status_page. */
    include?: string;
    /** Optional maintenance status filter. Supported values: scheduled, in_progress, completed. */
    "filter[status]"?: string;
    /** Sort order. Prefix with '-' for descending. Supported values: created_at, -created_at, start_date, -start_date. */
    sort?: string;
  }) => Promise<MaintenanceArray>;

  /**
   * Retrieves a specific status page by its ID.
   */
  getStatusPage: (input: {
    /** The ID of the status page. */
    page_id: string;
    /** Comma-separated list of resources to include. Supported values: created_by_user, last_modified_by_user. */
    include?: string;
  }) => Promise<StatusPage>;

  /**
   * Updates an existing status page's attributes. **Note**: Publishing and unpublishing via the `enabled` property will be deprecated on this endpoint. Use the dedicated [publish](#publish-status-page) and [unpublish](#unpublish-status-page) status page endpoints instead.
   */
  updateStatusPage: (input: {
    data?: PatchStatusPageRequestData;
    /** The ID of the status page. */
    page_id: string;
    /** Whether to delete existing subscribers when updating a status page's type. */
    delete_subscribers?: boolean;
    /** Comma-separated list of resources to include. Supported values: created_by_user, last_modified_by_user. */
    include?: string;
  }) => Promise<StatusPage>;

  /**
   * Deletes a status page by its ID.
   */
  deleteStatusPage: (input: {
    /** The ID of the status page. */
    page_id: string;
  }) => Promise<undefined>;

  /**
   * Lists all components for a status page.
   */
  listComponents: (input: {
    /** The ID of the status page. */
    page_id: string;
    /** Comma-separated list of resources to include. Supported values: created_by_user, last_modified_by_user, status_page, group. */
    include?: string;
  }) => Promise<StatusPagesComponentArray>;

  /**
   * Creates a new component.
   */
  createComponent: (input: {
    data?: CreateComponentRequestData;
    /** The ID of the status page. */
    page_id: string;
    /** Comma-separated list of resources to include. Supported values: created_by_user, last_modified_by_user, status_page, group. */
    include?: string;
  }) => Promise<StatusPagesComponent>;

  /**
   * Retrieves a specific component by its ID.
   */
  getComponent: (input: {
    /** The ID of the status page. */
    page_id: string;
    /** The ID of the component. */
    component_id: string;
    /** Comma-separated list of resources to include. Supported values: created_by_user, last_modified_by_user, status_page, group. */
    include?: string;
  }) => Promise<StatusPagesComponent>;

  /**
   * Updates an existing component's attributes.
   */
  updateComponent: (input: {
    data?: PatchComponentRequestData;
    /** The ID of the status page. */
    page_id: string;
    /** The ID of the component. */
    component_id: string;
    /** Comma-separated list of resources to include. Supported values: created_by_user, last_modified_by_user, status_page, group. */
    include?: string;
  }) => Promise<StatusPagesComponent>;

  /**
   * Deletes a component by its ID.
   */
  deleteComponent: (input: {
    /** The ID of the status page. */
    page_id: string;
    /** The ID of the component. */
    component_id: string;
  }) => Promise<undefined>;

  /**
   * Creates a new degradation.
   */
  createDegradation: (input: {
    data?: CreateDegradationRequestData;
    /** The ID of the status page. */
    page_id: string;
    /** Whether to notify page subscribers of the degradation. */
    notify_subscribers?: boolean;
    /** Comma-separated list of resources to include. Supported values: created_by_user, last_modified_by_user, status_page. */
    include?: string;
  }) => Promise<Degradation>;

  /**
   * Retrieves a specific degradation by its ID.
   */
  getDegradation: (input: {
    /** The ID of the status page. */
    page_id: string;
    /** The ID of the degradation. */
    degradation_id: string;
    /** Comma-separated list of resources to include. Supported values: created_by_user, last_modified_by_user, status_page. */
    include?: string;
  }) => Promise<Degradation>;

  /**
   * Updates an existing degradation's attributes.
   */
  updateDegradation: (input: {
    data?: PatchDegradationRequestData;
    /** The ID of the status page. */
    page_id: string;
    /** The ID of the degradation. */
    degradation_id: string;
    /** Whether to notify page subscribers of the degradation. */
    notify_subscribers?: boolean;
    /** Comma-separated list of resources to include. Supported values: created_by_user, last_modified_by_user, status_page. */
    include?: string;
  }) => Promise<Degradation>;

  /**
   * Deletes a degradation by its ID.
   */
  deleteDegradation: (input: {
    /** The ID of the status page. */
    page_id: string;
    /** The ID of the degradation. */
    degradation_id: string;
  }) => Promise<undefined>;

  /**
   * Schedules a new maintenance.
   */
  createMaintenance: (input: {
    data?: CreateMaintenanceRequestData;
    /** The ID of the status page. */
    page_id: string;
    /** Whether to notify page subscribers of the maintenance. */
    notify_subscribers?: boolean;
    /** Comma-separated list of resources to include. Supported values: created_by_user, last_modified_by_user, status_page. */
    include?: string;
  }) => Promise<Maintenance>;

  /**
   * Retrieves a specific maintenance by its ID.
   */
  getMaintenance: (input: {
    /** The ID of the status page. */
    page_id: string;
    /** The ID of the maintenance. */
    maintenance_id: string;
    /** Comma-separated list of resources to include. Supported values: created_by_user, last_modified_by_user, status_page. */
    include?: string;
  }) => Promise<Maintenance>;

  /**
   * Updates an existing maintenance's attributes.
   */
  updateMaintenance: (input: {
    data?: PatchMaintenanceRequestData;
    /** The ID of the status page. */
    page_id: string;
    /** The ID of the maintenance. */
    maintenance_id: string;
    /** Whether to notify page subscribers of the maintenance. */
    notify_subscribers?: boolean;
    /** Comma-separated list of resources to include. Supported values: created_by_user, last_modified_by_user, status_page. */
    include?: string;
  }) => Promise<Maintenance>;

  /**
   * Publishes a status page. For pages of type `public`, makes the status page available on the public internet and requires the `status_pages_public_page_publish` permission. For pages of type `internal`, makes the status page available under the `status-pages/$domain_prefix/view` route within the Datadog organization and requires the `status_pages_internal_page_publish` permission. The `status_pages_settings_write` permission is temporarily honored as we migrate publishing functionality from the update status page endpoint to the publish status page endpoint.
   */
  publishStatusPage: (input: {
    /** The ID of the status page. */
    page_id: string;
  }) => Promise<undefined>;

  /**
   * Unpublishes a status page. For pages of type `public`, removes the status page from the public internet and requires the `status_pages_public_page_publish` permission. For pages of type `internal`, removes the `status-pages/$domain_prefix/view` route from the Datadog organization and requires the `status_pages_internal_page_publish` permission. The `status_pages_settings_write` permission is temporarily honored as we migrate unpublishing functionality from the update status page endpoint to the unpublish status page endpoint.
   */
  unpublishStatusPage: (input: {
    /** The ID of the status page. */
    page_id: string;
  }) => Promise<undefined>;

  /**
   * Get the list of API tests that can be added as subtests to a given API multistep test. The current test is excluded from the list since a test cannot be a subtest of itself.
   */
  getApiMultistepSubtests: (input: {
    /** The public ID of the API multistep test. */
    public_id: string;
  }) => Promise<SyntheticsApiMultistepSubtestsResponse>;

  /**
   * Get the list of API multistep tests that include a given subtest, along with their monitor status.
   */
  getApiMultistepSubtestParents: (input: {
    /** The public ID of the subtest. */
    public_id: string;
  }) => Promise<SyntheticsApiMultistepParentTestsResponse>;

  /**
   * Get the on-demand concurrency cap.
   */
  getOnDemandConcurrencyCap: () => Promise<OnDemandConcurrencyCapResponse>;

  /**
   * Save new value for on-demand concurrency cap.
   */
  setOnDemandConcurrencyCap: (input: {
    /** Value of the on-demand concurrency cap. */
    on_demand_concurrency_cap?: number;
  }) => Promise<OnDemandConcurrencyCapResponse>;

  /**
   * Create a test suite
   */
  createSyntheticsSuite: (input: {
    data: SuiteCreateEdit;
  }) => Promise<SyntheticsSuiteResponse>;

  /**
   * Bulk delete suites
   */
  deleteSyntheticsSuites: (input: {
    data: DeletedSuitesRequestDelete;
  }) => Promise<DeletedSuitesResponse>;

  /**
   * Search for test suites.
   */
  searchSuites: (input: {
    /** The search query. */
    query?: string;
    /** The sort order for the results (e.g., `name,asc` or `name,desc`). */
    sort?: string;
    /** If true, return only facets instead of full test details. */
    facets_only?: boolean;
    /** The offset from which to start returning results. */
    start?: number;
    /** The maximum number of results to return. */
    count?: number;
  }) => Promise<SyntheticsSuiteSearchResponse>;

  /**
   * Get a suite
   */
  getSyntheticsSuite: (input: {
    /** The public ID of the suite to get details from. */
    public_id: string;
  }) => Promise<SyntheticsSuiteResponse>;

  /**
   * Edit a test suite
   */
  editSyntheticsSuite: (input: {
    data: SuiteCreateEdit;
    /** The public ID of the suite to edit. */
    public_id: string;
  }) => Promise<SyntheticsSuiteResponse>;

  /**
   * Patch a Synthetic test suite using JSON Patch (RFC 6902). Use partial updates to modify only specific fields of a test suite.  Common operations include: - Replace field values: `{"op": "replace", "path": "/name", "value": "new_name"}` - Add/update tags: `{"op": "add", "path": "/tags/-", "value": "new_tag"}` - Remove fields: `{"op": "remove", "path": "/message"}`
   */
  patchTestSuite: (input: {
    data: SuiteJsonPatchRequestData;
    /** The public ID of the Synthetic test suite to patch. */
    public_id: string;
  }) => Promise<SyntheticsSuiteResponse>;

  /**
   * Bulk delete tests
   */
  deleteSyntheticsTests: (input: {
    data: DeletedTestsRequestDelete;
  }) => Promise<DeletedTestsResponse>;

  /**
   * Get a fast test result
   */
  getSyntheticsFastTestResult: (input: {
    /** The UUID of the fast test to retrieve the result for. */
    id: string;
  }) => Promise<SyntheticsFastTestResult>;

  /**
   * Create a Network Path test
   */
  createSyntheticsNetworkTest: (input: {
    data: SyntheticsNetworkTestEdit;
  }) => Promise<SyntheticsNetworkTestResponse>;

  /**
   * Get a Network Path test
   */
  getSyntheticsNetworkTest: (input: {
    /** The public ID of the Network Path test to get details from. */
    public_id: string;
  }) => Promise<SyntheticsNetworkTestResponse>;

  /**
   * Edit a Network Path test
   */
  updateSyntheticsNetworkTest: (input: {
    data: SyntheticsNetworkTestEdit;
    /** The public ID of the Network Path test to edit. */
    public_id: string;
  }) => Promise<SyntheticsNetworkTestResponse>;

  /**
   * Get a presigned URL to download a file attached to a Synthetic test. The returned URL is temporary and expires after a short period.
   */
  getTestFileDownloadUrl: (input: {
    /** The bucket key referencing the file to download. */
    bucketKey: string;
    /** The public ID of the Synthetic test. */
    public_id: string;
  }) => Promise<SyntheticsTestFileDownloadResponse>;

  /**
   * Get presigned URLs for uploading a file to a Synthetic test using multipart upload. Returns the presigned URLs for each part along with the bucket key that references the file.
   */
  getTestFileMultipartPresignedUrls: (input: {
    bucketKeyPrefix: SyntheticsTestFileMultipartPresignedUrlsRequestBucketKeyPrefix;
    /** Array of part descriptors for the multipart upload. */
    parts: (SyntheticsTestFileMultipartPresignedUrlsPart)[];
    /** The public ID of the Synthetic test. */
    public_id: string;
  }) => Promise<SyntheticsTestFileMultipartPresignedUrlsResponse>;

  /**
   * Abort an in-progress multipart file upload for a Synthetic test. This cancels the upload and releases any storage used by already-uploaded parts.
   */
  abortTestFileMultipartUpload: (input: {
    /** The full storage path of the file whose upload should be aborted. */
    key: string;
    /** The upload ID of the multipart upload to abort. */
    uploadId: string;
    /** The public ID of the Synthetic test. */
    public_id: string;
  }) => Promise<undefined>;

  /**
   * Complete a multipart file upload for a Synthetic test. Call this endpoint after all parts have been uploaded using the presigned URLs obtained from the multipart presigned URLs endpoint.
   */
  completeTestFileMultipartUpload: (input: {
    /** The full storage path for the uploaded file. */
    key: string;
    /** Array of completed parts with their ETags. */
    parts: (SyntheticsTestFileCompleteMultipartUploadPart)[];
    /** The upload ID returned when the multipart upload was initiated. */
    uploadId: string;
    /** The public ID of the Synthetic test. */
    public_id: string;
  }) => Promise<undefined>;

  /**
   * Get the list of parent suites and their status for a given Synthetic test.
   */
  getTestParentSuites: (input: {
    /** The public ID of the Synthetic test. */
    public_id: string;
  }) => Promise<SyntheticsTestParentSuitesResponse>;

  /**
   * Get the paginated version history for a Synthetic test.
   */
  listSyntheticsTestVersions: (input: {
    /** The public ID of the Synthetic test. */
    public_id: string;
    /** The version number of the last item from the previous page. Omit to get the first page. */
    last_version_number?: number;
    /** Maximum number of version records to return per page. */
    limit?: number;
  }) => Promise<SyntheticsTestVersionHistoryResponse>;

  /**
   * Get a specific version of a Synthetic test by its version number.
   */
  getSyntheticsTestVersion: (input: {
    /** The public ID of the Synthetic test. */
    public_id: string;
    /** The version number to retrieve. */
    version_number: number;
    /** If `true`, include change metadata in the response. */
    include_change_metadata?: boolean;
    /** If `true`, only check whether the version exists without returning its full payload. Returns an empty object if the version exists, or 404 if not. */
    only_check_existence?: boolean;
  }) => Promise<SyntheticsTestVersionResponse>;

  /**
   * Patch a global variable using JSON Patch (RFC 6902). This endpoint allows partial updates to a global variable by specifying only the fields to modify.  Common operations include: - Replace field values: `{"op": "replace", "path": "/name", "value": "new_name"}` - Update nested values: `{"op": "replace", "path": "/value/value", "value": "new_value"}` - Add/update tags: `{"op": "add", "path": "/tags/-", "value": "new_tag"}` - Remove fields: `{"op": "remove", "path": "/description"}`
   */
  patchGlobalVariable: (input: {
    data: GlobalVariableJsonPatchRequestData;
    /** The ID of the global variable. */
    variable_id: string;
  }) => Promise<GlobalVariableResponse>;

  /**
   * List all tag pipeline rulesets - Retrieve a list of all tag pipeline rulesets for the organization
   */
  listTagPipelinesRulesets: () => Promise<RulesetRespArray>;

  /**
   * Create a new tag pipeline ruleset with the specified rules and configuration
   */
  createTagPipelinesRuleset: (input: {
    data?: CreateRulesetRequestData;
  }) => Promise<RulesetResp>;

  /**
   * Reorder tag pipeline rulesets - Change the execution order of tag pipeline rulesets
   */
  reorderTagPipelinesRulesets: (input: {
    /** The `ReorderRulesetResourceArray` `data`. */
    data: (ReorderRulesetResourceData)[];
  }) => Promise<undefined>;

  /**
   * Validate a tag pipeline query - Validate the syntax and structure of a tag pipeline query
   */
  validateQuery: (input: {
    data?: RulesValidateQueryRequestData;
  }) => Promise<RulesValidateQueryResponse>;

  /**
   * Get a specific tag pipeline ruleset - Retrieve a specific tag pipeline ruleset by its ID
   */
  getTagPipelinesRuleset: (input: {
    /** The unique identifier of the ruleset */
    ruleset_id: string;
  }) => Promise<RulesetResp>;

  /**
   * Update a tag pipeline ruleset - Update an existing tag pipeline ruleset with new rules and configuration
   */
  updateTagPipelinesRuleset: (input: {
    data?: UpdateRulesetRequestData;
    /** The unique identifier of the ruleset */
    ruleset_id: string;
  }) => Promise<RulesetResp>;

  /**
   * Delete a tag pipeline ruleset - Delete an existing tag pipeline ruleset by its ID
   */
  deleteTagPipelinesRuleset: (input: {
    /** The unique identifier of the ruleset */
    ruleset_id: string;
  }) => Promise<undefined>;

  /**
   * Get all teams. Can be used to search for teams using the `filter[keyword]` and `filter[me]` query parameters.
   */
  listTeams: (input: {
    /** Specific page number to return. */
    "page[number]"?: number;
    /** Size for a given page. The maximum allowed value is 100. */
    "page[size]"?: number;
    sort?: ListTeamsSort;
    /** Included related resources optionally requested. Allowed enum values: `team_links, user_team_permissions` */
    include?: (ListTeamsInclude)[];
    /** Search query. Can be team name, team handle, or email of team member */
    "filter[keyword]"?: string;
    /** When true, only returns teams the current user belongs to */
    "filter[me]"?: boolean;
    /** List of fields that need to be fetched. */
    "fields[team]"?: (TeamsField)[];
  }) => Promise<TeamsResponse>;

  /**
   * Create a new team. User IDs passed through the `users` relationship field are added to the team.
   */
  createTeam: (input: {
    data: TeamCreate;
  }) => Promise<TeamResponse>;

  /**
   * List all team hierarchy links that match the provided filters.
   */
  listTeamHierarchyLinks: (input: {
    /** Specific page number to return. */
    "page[number]"?: number;
    /** Size for a given page. The maximum allowed value is 100. */
    "page[size]"?: number;
    /** Filter by parent team ID */
    "filter[parent_team]"?: string;
    /** Filter by sub team ID */
    "filter[sub_team]"?: string;
  }) => Promise<TeamHierarchyLinksResponse>;

  /**
   * Create a new team hierarchy link between a parent team and a sub team.
   */
  addTeamHierarchyLink: (input: {
    data: TeamHierarchyLinkCreate;
  }) => Promise<TeamHierarchyLinkResponse>;

  /**
   * Get a single team hierarchy link for the given link_id.
   */
  getTeamHierarchyLink: (input: {
    /** The team hierarchy link's identifier */
    link_id: string;
  }) => Promise<TeamHierarchyLinkResponse>;

  /**
   * Remove a team hierarchy link by the given link_id.
   */
  removeTeamHierarchyLink: (input: {
    /** The team hierarchy link's identifier */
    link_id: string;
  }) => Promise<undefined>;

  /**
   * Returns all team connections.
   */
  listTeamConnections: (input: {
    /** Size for a given page. The maximum allowed value is 100. */
    "page[size]"?: number;
    /** Specific page number to return. */
    "page[number]"?: number;
    /** Filter team connections by external source systems. */
    "filter[sources]"?: (string)[];
    /** Filter team connections by Datadog team IDs. */
    "filter[team_ids]"?: (string)[];
    /** Filter team connections by connected team IDs from external systems. */
    "filter[connected_team_ids]"?: (string)[];
    /** Filter team connections by connection IDs. */
    "filter[connection_ids]"?: (string)[];
  }) => Promise<TeamConnectionsResponse>;

  /**
   * Create multiple team connections.
   */
  createTeamConnections: (input: {
    /** Array of team connections to create. */
    data: (TeamConnectionCreateData)[];
  }) => Promise<TeamConnectionsResponse>;

  /**
   * Delete multiple team connections.
   */
  deleteTeamConnections: (input: {
    /** Array of team connection IDs to delete. */
    data: (TeamConnectionDeleteRequestDataItem)[];
  }) => Promise<undefined>;

  /**
   * Get all team synchronization configurations. Returns a list of configurations used for linking or provisioning teams with external sources like GitHub.
   */
  getTeamSync: (input: {
    "filter[source]": TeamSyncAttributesSource;
  }) => Promise<TeamSyncResponse>;

  /**
   * This endpoint configures synchronization between your existing Datadog teams and GitHub teams by matching their names. It evaluates all current Datadog teams and compares them against teams in the GitHub organization connected to your Datadog account, based on Datadog Team handle and GitHub Team slug (lowercased and kebab-cased).  This operation is read-only on the GitHub side, no teams will be modified or created.  Optionally, provide `selection_state` to limit synchronization to specific teams or organizations and their subtrees, instead of syncing all teams.  [A GitHub organization must be connected to your Datadog account](https://docs.datadoghq.com/integrations/github/), and the GitHub App integrated with Datadog must have the `Members Read` permission. Matching is performed by comparing the Datadog team handle to the GitHub team slug using a normalized exact match; case is ignored and spaces are removed. No modifications are made to teams in GitHub. This only creates new teams in Datadog when type is set to `provision`.
   */
  syncTeams: (input: {
    data: TeamSyncData;
  }) => Promise<undefined>;

  /**
   * Get all member teams.  **Note**: This API is deprecated. For team hierarchy relationships (parent-child teams), use the team hierarchy links API: `GET /api/v2/team-hierarchy-links`.
   */
  listMemberTeams: (input: {
    /** None */
    super_team_id: string;
    /** Size for a given page. The maximum allowed value is 100. */
    "page[size]"?: number;
    /** Specific page number to return. */
    "page[number]"?: number;
    /** List of fields that need to be fetched. */
    "fields[team]"?: (TeamsField)[];
  }) => Promise<TeamsResponse>;

  /**
   * Add a member team. Adds the team given by the `id` in the body as a member team of the super team.  **Note**: This API is deprecated. For creating team hierarchy links, use the team hierarchy links API: `POST /api/v2/team-hierarchy-links`.
   */
  addMemberTeam: (input: {
    data: MemberTeam;
    /** None */
    super_team_id: string;
  }) => Promise<undefined>;

  /**
   * Remove a super team's member team identified by `member_team_id`.  **Note**: This API is deprecated. For deleting team hierarchy links, use the team hierarchy links API: `DELETE /api/v2/team-hierarchy-links/{link_id}`.
   */
  removeMemberTeam: (input: {
    /** None */
    super_team_id: string;
    /** None */
    member_team_id: string;
  }) => Promise<undefined>;

  /**
   * Get a single team using the team's `id`.
   */
  getTeam: (input: {
    /** None */
    team_id: string;
  }) => Promise<TeamResponse>;

  /**
   * Update a team using the team's `id`. If the `team_links` relationship is present, the associated links are updated to be in the order they appear in the array, and any existing team links not present are removed.
   */
  updateTeam: (input: {
    data: TeamUpdate;
    /** None */
    team_id: string;
  }) => Promise<TeamResponse>;

  /**
   * Remove a team using the team's `id`.
   */
  deleteTeam: (input: {
    /** None */
    team_id: string;
  }) => Promise<undefined>;

  /**
   * Get all links for a given team.
   */
  getTeamLinks: (input: {
    /** None */
    team_id: string;
  }) => Promise<TeamLinksResponse>;

  /**
   * Add a new link to a team.
   */
  createTeamLink: (input: {
    data: TeamLinkCreate;
    /** None */
    team_id: string;
  }) => Promise<TeamLinkResponse>;

  /**
   * Get a single link for a team.
   */
  getTeamLink: (input: {
    /** None */
    team_id: string;
    /** None */
    link_id: string;
  }) => Promise<TeamLinkResponse>;

  /**
   * Update a team link.
   */
  updateTeamLink: (input: {
    data: TeamLinkCreate;
    /** None */
    team_id: string;
    /** None */
    link_id: string;
  }) => Promise<TeamLinkResponse>;

  /**
   * Remove a link from a team.
   */
  deleteTeamLink: (input: {
    /** None */
    team_id: string;
    /** None */
    link_id: string;
  }) => Promise<undefined>;

  /**
   * Get a paginated list of members for a team
   */
  getTeamMemberships: (input: {
    /** None */
    team_id: string;
    /** Size for a given page. The maximum allowed value is 100. */
    "page[size]"?: number;
    /** Specific page number to return. */
    "page[number]"?: number;
    sort?: GetTeamMembershipsSort;
    /** Search query, can be user email or name */
    "filter[keyword]"?: string;
  }) => Promise<UserTeamsResponse>;

  /**
   * Add a user to a team.  **Note**: Each team has a setting that determines who is allowed to modify membership of the team. The `user_access_manage` permission generally grants access to modify membership of any team. To get the full picture, see [Team Membership documentation](https://docs.datadoghq.com/account_management/teams/manage/#team-membership).
   */
  createTeamMembership: (input: {
    data: UserTeamCreate;
    /** None */
    team_id: string;
  }) => Promise<UserTeamResponse>;

  /**
   * Update a user's membership attributes on a team.  **Note**: Each team has a setting that determines who is allowed to modify membership of the team. The `user_access_manage` permission generally grants access to modify membership of any team. To get the full picture, see [Team Membership documentation](https://docs.datadoghq.com/account_management/teams/manage/#team-membership).
   */
  updateTeamMembership: (input: {
    data: UserTeamUpdate;
    /** None */
    team_id: string;
    /** None */
    user_id: string;
  }) => Promise<UserTeamResponse>;

  /**
   * Remove a user from a team.  **Note**: Each team has a setting that determines who is allowed to modify membership of the team. The `user_access_manage` permission generally grants access to modify membership of any team. To get the full picture, see [Team Membership documentation](https://docs.datadoghq.com/account_management/teams/manage/#team-membership).
   */
  deleteTeamMembership: (input: {
    /** None */
    team_id: string;
    /** None */
    user_id: string;
  }) => Promise<undefined>;

  /**
   * Get team notification rules
   */
  getTeamNotificationRules: (input: {
    /** None */
    team_id: string;
  }) => Promise<TeamNotificationRulesResponse>;

  /**
   * Create team notification rule
   */
  createTeamNotificationRule: (input: {
    data: TeamNotificationRule;
    /** None */
    team_id: string;
  }) => Promise<TeamNotificationRuleResponse>;

  /**
   * Get team notification rule
   */
  getTeamNotificationRule: (input: {
    /** None */
    team_id: string;
    /** None */
    rule_id: string;
  }) => Promise<TeamNotificationRuleResponse>;

  /**
   * Update team notification rule
   */
  updateTeamNotificationRule: (input: {
    data: TeamNotificationRule;
    /** None */
    team_id: string;
    /** None */
    rule_id: string;
  }) => Promise<TeamNotificationRuleResponse>;

  /**
   * Delete team notification rule
   */
  deleteTeamNotificationRule: (input: {
    /** None */
    team_id: string;
    /** None */
    rule_id: string;
  }) => Promise<undefined>;

  /**
   * Get all permission settings for a given team.
   */
  getTeamPermissionSettings: (input: {
    /** None */
    team_id: string;
  }) => Promise<TeamPermissionSettingsResponse>;

  /**
   * Update a team permission setting for a given team.
   */
  updateTeamPermissionSetting: (input: {
    data: TeamPermissionSettingUpdate;
    /** None */
    team_id: string;
    /** None */
    action: string;
  }) => Promise<TeamPermissionSettingResponse>;

  /**
   * Get all incident teams for the requesting user's organization. If the `include[users]` query parameter is provided, the included attribute will contain the users related to these incident teams.
   */
  listIncidentTeams: (input: {
    include?: IncidentRelatedObject;
    /** Size for a given page. The maximum allowed value is 100. */
    "page[size]"?: number;
    /** Specific offset to use as the beginning of the returned page. */
    "page[offset]"?: number;
    /** A search query that filters teams by name. */
    filter?: string;
  }) => Promise<IncidentTeamsResponse>;

  /**
   * Creates a new incident team.
   */
  createIncidentTeam: (input: {
    data: IncidentTeamCreateData;
  }) => Promise<IncidentTeamResponse>;

  /**
   * Get details of an incident team. If the `include[users]` query parameter is provided, the included attribute will contain the users related to these incident teams.
   */
  getIncidentTeam: (input: {
    /** The ID of the incident team. */
    team_id: string;
    include?: IncidentRelatedObject;
  }) => Promise<IncidentTeamResponse>;

  /**
   * Updates an existing incident team. Only provide the attributes which should be updated as this request is a partial update.
   */
  updateIncidentTeam: (input: {
    data: IncidentTeamUpdateData;
    /** The ID of the incident team. */
    team_id: string;
  }) => Promise<IncidentTeamResponse>;

  /**
   * Deletes an existing incident team.
   */
  deleteIncidentTeam: (input: {
    /** The ID of the incident team. */
    team_id: string;
  }) => Promise<undefined>;

  /**
   * List endpoint returning flaky tests from Flaky Test Management. Results are paginated.  The response includes comprehensive test information including: - Test identification and metadata (module, suite, name) - Flaky state and categorization - First and last flake occurrences (timestamp, branch, commit SHA) - Test execution statistics from the last 7 days (failure rate) - Pipeline impact metrics (failed pipelines count, total lost time) - Complete status change history (optional, ordered from most recent to oldest)  Set `include_history` to `true` in the request to receive the status change history for each test. History is disabled by default for better performance.  Results support filtering by various facets including service, environment, repository, branch, and test state.
   */
  searchFlakyTests: (input: {
    data?: FlakyTestsSearchRequestData;
  }) => Promise<FlakyTestsSearchResponse>;

  /**
   * Update the state of multiple flaky tests in Flaky Test Management.
   */
  updateFlakyTests: (input: {
    data: UpdateFlakyTestsRequestData;
  }) => Promise<UpdateFlakyTestsResponse>;

  /**
   * Get hourly usage for application security . **Note:** This endpoint has been deprecated. Hourly usage data for all products is now available in the [Get hourly usage by product family API](https://docs.datadoghq.com/api/latest/usage-metering/#get-hourly-usage-by-product-family)
   */
  getUsageApplicationSecurityMonitoring: (input: {
    /** Datetime in ISO-8601 format, UTC, precise to hour: `[YYYY-MM-DDThh]` for usage beginning at this hour. */
    start_hr: string;
    /** Datetime in ISO-8601 format, UTC, precise to hour: `[YYYY-MM-DDThh]` for usage ending **before** this hour. */
    end_hr?: string;
  }) => Promise<UsageApplicationSecurityMonitoringResponse>;

  /**
   * Get a mapping of billing dimensions to the corresponding keys for the supported usage metering public API endpoints. Mapping data is updated on a monthly cadence.  This endpoint is only accessible to [parent-level organizations](https://docs.datadoghq.com/account_management/multi_organization/).
   */
  getBillingDimensionMapping: (input: {
    /** Datetime in ISO-8601 format, UTC, and for mappings beginning this month. Defaults to the current month. */
    "filter[month]"?: string;
    /** String to specify whether to retrieve active billing dimension mappings for the contract or for all available mappings. Allowed views have the string `active` or `all`. Defaults to `active`. */
    "filter[view]"?: string;
  }) => Promise<BillingDimensionsMappingResponse>;

  /**
   * Get cost across multi-org account. Cost by org data for a given month becomes available no later than the 16th of the following month. **Note:** This endpoint has been deprecated. Please use the new endpoint [`/historical_cost`](https://docs.datadoghq.com/api/latest/usage-metering/#get-historical-cost-across-your-account) instead.  This endpoint is only accessible for [parent-level organizations](https://docs.datadoghq.com/account_management/multi_organization/).
   */
  getCostByOrg: (input: {
    /** Datetime in ISO-8601 format, UTC, precise to month: `[YYYY-MM]` for cost beginning this month. */
    start_month: string;
    /** Datetime in ISO-8601 format, UTC, precise to month: `[YYYY-MM]` for cost ending this month. */
    end_month?: string;
  }) => Promise<CostByOrgResponse>;

  /**
   * Get estimated cost across multi-org and single root-org accounts. Estimated cost data is only available for the current month and previous month and is delayed by up to 72 hours from when it was incurred. To access historical costs prior to this, use the `/historical_cost` endpoint.  This endpoint is only accessible for [parent-level organizations](https://docs.datadoghq.com/account_management/multi_organization/).
   */
  getEstimatedCostByOrg: (input: {
    /** String to specify whether cost is broken down at a parent-org level or at the sub-org level. Available views are `summary` and `sub-org`. Defaults to `summary`. */
    view?: string;
    /** Datetime in ISO-8601 format, UTC, precise to month: `[YYYY-MM]` for cost beginning this month. **Either start_month or start_date should be specified, but not both.** (start_month cannot go beyond two months in the past). Provide an `end_month` to view month-over-month cost. */
    start_month?: string;
    /** Datetime in ISO-8601 format, UTC, precise to month: `[YYYY-MM]` for cost ending this month. */
    end_month?: string;
    /** Datetime in ISO-8601 format, UTC, precise to day: `[YYYY-MM-DD]` for cost beginning this day. **Either start_month or start_date should be specified, but not both.** (start_date cannot go beyond two months in the past). Provide an `end_date` to view day-over-day cumulative cost. */
    start_date?: string;
    /** Datetime in ISO-8601 format, UTC, precise to day: `[YYYY-MM-DD]` for cost ending this day. */
    end_date?: string;
    cost_aggregation?: CostAggregationType;
    /** Boolean to specify whether to include accounts connected to the current account as partner customers in the Datadog partner network program. Defaults to `false`. */
    include_connected_accounts?: boolean;
  }) => Promise<CostByOrgResponse>;

  /**
   * Get historical cost across multi-org and single root-org accounts. Cost data for a given month becomes available no later than the 16th of the following month.  This endpoint is only accessible for [parent-level organizations](https://docs.datadoghq.com/account_management/multi_organization/).
   */
  getHistoricalCostByOrg: (input: {
    /** Datetime in ISO-8601 format, UTC, precise to month: `[YYYY-MM]` for cost beginning this month. */
    start_month: string;
    /** String to specify whether cost is broken down at a parent-org level or at the sub-org level. Available views are `summary` and `sub-org`.  Defaults to `summary`. */
    view?: string;
    /** Datetime in ISO-8601 format, UTC, precise to month: `[YYYY-MM]` for cost ending this month. */
    end_month?: string;
    /** Boolean to specify whether to include accounts connected to the current account as partner customers in the Datadog partner network program. Defaults to `false`. */
    include_connected_accounts?: boolean;
  }) => Promise<CostByOrgResponse>;

  /**
   * Get hourly usage by product family.
   */
  getHourlyUsage: (input: {
    /** Datetime in ISO-8601 format, UTC, precise to hour: [YYYY-MM-DDThh] for usage beginning at this hour. */
    "filter[timestamp][start]": string;
    /** Datetime in ISO-8601 format, UTC, precise to hour: [YYYY-MM-DDThh] for usage ending **before** this hour. */
    "filter[timestamp][end]"?: string;
    /** Comma separated list of product families to retrieve. Available families are `all`, `analyzed_logs`, `application_security`, `audit_trail`, `bits_ai`, `serverless`, `ci_app`, `cloud_cost_management`, `cloud_siem`, `csm_container_enterprise`, `csm_host_enterprise`, `cspm`, `custom_events`, `cws`, `dbm`, `error_tracking`, `fargate`, `infra_hosts`, `incident_management`, `indexed_logs`, `indexed_spans`, `ingested_spans`, `iot`, `lambda_traced_invocations`, `llm_observability`, `logs`, `network_flows`, `network_hosts`, `network_monitoring`, `observability_pipelines`, `online_archive`, `profiling`, `product_analytics`, `rum`, `rum_browser_sessions`, `rum_mobile_sessions`, `sds`, `snmp`, `software_delivery`, `synthetics_api`, `synthetics_browser`, `synthetics_mobile`, `synthetics_parallel_testing`, `timeseries`, `vuln_management` and `workflow_executions`. The following product family has been **deprecated**: `audit_logs`. */
    "filter[product_families]": string;
    /** Include child org usage in the response. Defaults to false. */
    "filter[include_descendants]"?: boolean;
    /** Boolean to specify whether to include accounts connected to the current account as partner customers in the Datadog partner network program. Defaults to false. */
    "filter[include_connected_accounts]"?: boolean;
    /** Include breakdown of usage by subcategories where applicable (for product family logs only). Defaults to false. */
    "filter[include_breakdown]"?: boolean;
    /** Comma separated list of product family versions to use in the format `product_family:version`. For example, `infra_hosts:1.0.0`. If this parameter is not used, the API will use the latest version of each requested product family. Currently all families have one version `1.0.0`. */
    "filter[versions]"?: string;
    /** Maximum number of results to return (between 1 and 500) - defaults to 500 if limit not specified. */
    "page[limit]"?: number;
    /** List following results with a next_record_id provided in the previous query. */
    "page[next_record_id]"?: string;
  }) => Promise<HourlyUsageResponse>;

  /**
   * Get hourly usage for Lambda traced invocations. **Note:** This endpoint has been deprecated.. Hourly usage data for all products is now available in the [Get hourly usage by product family API](https://docs.datadoghq.com/api/latest/usage-metering/#get-hourly-usage-by-product-family)
   */
  getUsageLambdaTracedInvocations: (input: {
    /** Datetime in ISO-8601 format, UTC, precise to hour: `[YYYY-MM-DDThh]` for usage beginning at this hour. */
    start_hr: string;
    /** Datetime in ISO-8601 format, UTC, precise to hour: `[YYYY-MM-DDThh]` for usage ending **before** this hour. */
    end_hr?: string;
  }) => Promise<UsageLambdaTracedInvocationsResponse>;

  /**
   * Get hourly usage for observability pipelines. **Note:** This endpoint has been deprecated. Hourly usage data for all products is now available in the [Get hourly usage by product family API](https://docs.datadoghq.com/api/latest/usage-metering/#get-hourly-usage-by-product-family)
   */
  getUsageObservabilityPipelines: (input: {
    /** Datetime in ISO-8601 format, UTC, precise to hour: `[YYYY-MM-DDThh]` for usage beginning at this hour. */
    start_hr: string;
    /** Datetime in ISO-8601 format, UTC, precise to hour: `[YYYY-MM-DDThh]` for usage ending **before** this hour. */
    end_hr?: string;
  }) => Promise<UsageObservabilityPipelinesResponse>;

  /**
   * Get projected cost across multi-org and single root-org accounts. Projected cost data is only available for the current month and becomes available around the 12th of the month.  This endpoint is only accessible for [parent-level organizations](https://docs.datadoghq.com/account_management/multi_organization/).
   */
  getProjectedCost: (input: {
    /** String to specify whether cost is broken down at a parent-org level or at the sub-org level. Available views are `summary` and `sub-org`. Defaults to `summary`. */
    view?: string;
    /** Boolean to specify whether to include accounts connected to the current account as partner customers in the Datadog partner network program. Defaults to `false`. */
    include_connected_accounts?: boolean;
  }) => Promise<ProjectedCostResponse>;

  /**
   * Get usage attribution types.
   */
  getUsageAttributionTypes: () => Promise<UsageAttributionTypesResponse>;

  /**
   * Sends emails to one or more users inviting them to join the organization.
   */
  sendInvitations: (input: {
    /** List of user invitations. */
    data: (UserInvitationData)[];
  }) => Promise<UserInvitationsResponse>;

  /**
   * Returns a single user invitation by its UUID.
   */
  getInvitation: (input: {
    /** The UUID of the user invitation. */
    user_invitation_uuid: string;
  }) => Promise<UserInvitationResponse>;

  /**
   * Get the list of all users in the organization. This list includes all users even if they are deactivated or unverified.
   */
  listUsers: (input: {
    /** Size for a given page. The maximum allowed value is 100. */
    "page[size]"?: number;
    /** Specific page number to return. */
    "page[number]"?: number;
    /** User attribute to order results by. Sort order is ascending by default. Sort order is descending if the field is prefixed by a negative sign, for example `sort=-name`. Options: `name`, `modified_at`, `user_count`. */
    sort?: string;
    sort_dir?: QuerySortOrder;
    /** Filter all users by the given string. Defaults to no filtering. */
    filter?: string;
    /** Filter on status attribute. Comma separated list, with possible values `Active`, `Pending`, and `Disabled`. Defaults to no filtering. */
    "filter[status]"?: string;
  }) => Promise<UsersResponse>;

  /**
   * Create a user for your organization.
   */
  createUser: (input: {
    data: UserCreateData;
  }) => Promise<UserResponse>;

  /**
   * Get a user in the organization specified by the user’s `user_id`.
   */
  getUser: (input: {
    /** The ID of the user. */
    user_id: string;
  }) => Promise<UserResponse>;

  /**
   * Edit a user. Can only be used with an application key belonging to an administrator user.
   */
  updateUser: (input: {
    data: UserUpdateData;
    /** The ID of the user. */
    user_id: string;
  }) => Promise<UserResponse>;

  /**
   * Disable a user. Can only be used with an application key belonging to an administrator user.
   */
  disableUser: (input: {
    /** The ID of the user. */
    user_id: string;
  }) => Promise<undefined>;

  /**
   * Get a user organization. Returns the user information and all organizations joined by this user.
   */
  listUserOrganizations: (input: {
    /** The ID of the user. */
    user_id: string;
  }) => Promise<UserResponse>;

  /**
   * Get a user permission set. Returns a list of the user’s permissions granted by the associated user's roles.
   */
  listUserPermissions: (input: {
    /** The ID of the user. */
    user_id: string;
  }) => Promise<PermissionsResponse>;

  /**
   * Get a list of memberships for a user
   */
  getUserMemberships: (input: {
    /** None */
    user_uuid: string;
  }) => Promise<UserTeamsResponse>;

  /**
   * Search and list widgets for a given experience type. Supports filtering by widget type, creator, title, and tags, as well as sorting and pagination.
   */
  searchWidgets: (input: {
    experience_type: WidgetExperienceType;
    "filter[widgetType]"?: WidgetType;
    /** Filter widgets by the email handle of the creator. */
    "filter[creatorHandle]"?: string;
    /** Filter to only widgets favorited by the current user. */
    "filter[isFavorited]"?: boolean;
    /** Filter widgets by title (substring match). */
    "filter[title]"?: string;
    /** Filter widgets by tags. Format as bracket-delimited CSV, e.g. `[tag1,tag2]`. */
    "filter[tags]"?: string;
    /** Sort field for the results. Prefix with `-` for descending order. Allowed values: `title`, `created_at`, `modified_at`. */
    sort?: string;
    /** Page number for pagination (0-indexed). */
    "page[number]"?: number;
    /** Number of widgets per page. */
    "page[size]"?: number;
  }) => Promise<WidgetListResponse>;

  /**
   * Create a new widget for a given experience type.
   */
  createWidget: (input: {
    data: CreateOrUpdateWidgetRequestData;
    experience_type: WidgetExperienceType;
  }) => Promise<WidgetResponse>;

  /**
   * Retrieve a widget by its UUID for a given experience type.
   */
  getWidget: (input: {
    experience_type: WidgetExperienceType;
    /** The UUID of the widget. */
    uuid: string;
  }) => Promise<WidgetResponse>;

  /**
   * Update a widget by its UUID for a given experience type. This performs a full replacement of the widget definition.
   */
  updateWidget: (input: {
    data: CreateOrUpdateWidgetRequestData;
    experience_type: WidgetExperienceType;
    /** The UUID of the widget. */
    uuid: string;
  }) => Promise<WidgetResponse>;

  /**
   * Soft-delete a widget by its UUID for a given experience type.
   */
  deleteWidget: (input: {
    experience_type: WidgetExperienceType;
    /** The UUID of the widget. */
    uuid: string;
  }) => Promise<undefined>;

  /**
   * Create a new workflow, returning the workflow ID. This API requires a [registered application key](https://docs.datadoghq.com/api/latest/action-connection/#register-a-new-app-key). Alternatively, you can configure these permissions [in the UI](https://docs.datadoghq.com/account_management/api-app-keys/#actions-api-access).
   */
  createWorkflow: (input: {
    data: WorkflowData;
  }) => Promise<CreateWorkflowResponse>;

  /**
   * Get a workflow by ID. This API requires a [registered application key](https://docs.datadoghq.com/api/latest/action-connection/#register-a-new-app-key). Alternatively, you can configure these permissions [in the UI](https://docs.datadoghq.com/account_management/api-app-keys/#actions-api-access).
   */
  getWorkflow: (input: {
    /** The ID of the workflow. */
    workflow_id: string;
  }) => Promise<GetWorkflowResponse>;

  /**
   * Update a workflow by ID. This API requires a [registered application key](https://docs.datadoghq.com/api/latest/action-connection/#register-a-new-app-key). Alternatively, you can configure these permissions [in the UI](https://docs.datadoghq.com/account_management/api-app-keys/#actions-api-access).
   */
  updateWorkflow: (input: {
    data: WorkflowDataUpdate;
    /** The ID of the workflow. */
    workflow_id: string;
  }) => Promise<UpdateWorkflowResponse>;

  /**
   * Delete a workflow by ID. This API requires a [registered application key](https://docs.datadoghq.com/api/latest/action-connection/#register-a-new-app-key). Alternatively, you can configure these permissions [in the UI](https://docs.datadoghq.com/account_management/api-app-keys/#actions-api-access).
   */
  deleteWorkflow: (input: {
    /** The ID of the workflow. */
    workflow_id: string;
  }) => Promise<undefined>;

  /**
   * List all instances of a given workflow. This API requires a [registered application key](https://docs.datadoghq.com/api/latest/action-connection/#register-a-new-app-key). Alternatively, you can configure these permissions [in the UI](https://docs.datadoghq.com/account_management/api-app-keys/#actions-api-access).
   */
  listWorkflowInstances: (input: {
    /** The ID of the workflow. */
    workflow_id: string;
    /** Size for a given page. The maximum allowed value is 100. */
    "page[size]"?: number;
    /** Specific page number to return. */
    "page[number]"?: number;
  }) => Promise<WorkflowListInstancesResponse>;

  /**
   * Execute the given workflow. This API requires a [registered application key](https://docs.datadoghq.com/api/latest/action-connection/#register-a-new-app-key). Alternatively, you can configure these permissions [in the UI](https://docs.datadoghq.com/account_management/api-app-keys/#actions-api-access).
   */
  createWorkflowInstance: (input: {
    meta?: WorkflowInstanceCreateMeta;
    /** The ID of the workflow. */
    workflow_id: string;
  }) => Promise<WorkflowInstanceCreateResponse>;

  /**
   * Get a specific execution of a given workflow. This API requires a [registered application key](https://docs.datadoghq.com/api/latest/action-connection/#register-a-new-app-key). Alternatively, you can configure these permissions [in the UI](https://docs.datadoghq.com/account_management/api-app-keys/#actions-api-access).
   */
  getWorkflowInstance: (input: {
    /** The ID of the workflow. */
    workflow_id: string;
    /** The ID of the workflow instance. */
    instance_id: string;
  }) => Promise<WorklflowGetInstanceResponse>;

  /**
   * Cancels a specific execution of a given workflow. This API requires a [registered application key](https://docs.datadoghq.com/api/latest/action-connection/#register-a-new-app-key). Alternatively, you can configure these permissions [in the UI](https://docs.datadoghq.com/account_management/api-app-keys/#actions-api-access).
   */
  cancelWorkflowInstance: (input: {
    /** The ID of the workflow. */
    workflow_id: string;
    /** The ID of the workflow instance. */
    instance_id: string;
  }) => Promise<WorklflowCancelInstanceResponse>;
};

export * from "./schemas.js";
