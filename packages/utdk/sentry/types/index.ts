

export type SentryClient = {
  /**
   * Return a list of organizations available to the authenticated session in a region. This is particularly useful for requests with a user bound context. For API key-based requests this will only return the organization that belongs to the key.
   */
  listYourOrganizations: (input: {
    /** Specify `true` to restrict results to organizations in which you are an owner. */
    owner?: boolean;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
    /** Filters results by using [query syntax](/product/sentry-basics/search/).  Valid query fields include: - `id`: The organization ID - `slug`: The organization slug - `status`: The organization's current status (one of `active`, `pending_deletion`, or `deletion_in_progress`) - `email` or `member_id`: Filter your organizations by the emails or [organization member IDs](/api/organizations/list-an-organizations-members/) of specific members included - `query`: Filter your organizations by name, slug, and members that contain this substring  Example: `query=(slug:foo AND status:active) OR (email:[thing-one@example.com,thing-two@example.com] AND query:bar)`  */
    query?: string;
    /** The field to sort results by, in descending order. If not specified the results are sorted by the date they were created.  Valid fields include: - `members`: By number of members - `events`: By number of events in the past 24 hours  */
    sortBy?: string;
  }) => Promise<({ features?: (string)[]; extraOptions?: { [key: string]: { [key: string]: unknown } | undefined }; access?: (string)[]; onboardingTasks?: ({ task: string | null; status: string; completionSeen: string | null; dateCompleted: string; data: unknown })[]; id: string; slug: string; status: { id: string; name: string }; name: string; dateCreated: string; isEarlyAdopter: boolean; require2FA: boolean; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; links: { organizationUrl: string; regionUrl: string }; hasAuthProvider: boolean; allowMemberInvite: boolean; allowMemberProjectCreation: boolean; allowSuperuserAccess: boolean })[]>;

  /**
   * Return details on an individual organization, including various details such as membership access and teams.
   */
  retrieveAnOrganization: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /**  Specify `"0"` to return organization details that do not include projects or teams.  */
    detailed?: string;
  }) => Promise<{ features?: (string)[]; extraOptions?: { [key: string]: { [key: string]: unknown } | undefined }; access?: (string)[]; onboardingTasks?: ({ task: string | null; status: string; completionSeen: string | null; dateCompleted: string; data: unknown })[]; id: string; slug: string; status: { id: string; name: string }; name: string; dateCreated: string; isEarlyAdopter: boolean; require2FA: boolean; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; links: { organizationUrl: string; regionUrl: string }; hasAuthProvider: boolean; allowMemberInvite: boolean; allowMemberProjectCreation: boolean; allowSuperuserAccess: boolean }>;

  /**
   * Update various attributes and configurable settings for the given organization.
   */
  updateAnOrganization: (input: {
    /** The new slug for the organization, which needs to be unique. */
    slug?: string;
    /** The new name for the organization. */
    name?: string;
    /** Specify `true` to opt-in to new features before they're released to the public. */
    isEarlyAdopter?: boolean;
    /** Specify `true` to hide AI features from the organization. */
    hideAiFeatures?: boolean;
    /** Specify `true` to enable Code Coverage Insights. This feature is only available for organizations on the Team plan and above. Learn more about Codecov [here](/product/codecov/). */
    codecovAccess?: boolean;
    /** The default role new members will receive.  * `member` - Member * `admin` - Admin * `manager` - Manager * `owner` - Owner */
    defaultRole?: "member" | "admin" | "manager" | "owner";
    /** Specify `true` to allow organization members to freely join any team. */
    openMembership?: boolean;
    /** Specify `true` to allow members to delete events (including the delete & discard action) by granting them the `event:admin` scope. */
    eventsMemberAdmin?: boolean;
    /** Specify `true` to allow members to create, edit, and delete alert rules by granting them the `alerts:write` scope. */
    alertsMemberWrite?: boolean;
    /** The role required to download event attachments, such as native crash reports or log files.  * `member` - Member * `admin` - Admin * `manager` - Manager * `owner` - Owner */
    attachmentsRole?: "member" | "admin" | "manager" | "owner";
    /** The role required to download debug information files, ProGuard mappings and source maps.  * `member` - Member * `admin` - Admin * `manager` - Manager * `owner` - Owner */
    debugFilesRole?: "member" | "admin" | "manager" | "owner";
    /** Specify `true` to enable granular replay permissions, allowing per-member access control for replay data. */
    hasGranularReplayPermissions?: boolean;
    /** A list of user IDs who have permission to access replay data. Requires the hasGranularReplayPermissions flag to be true to be enforced. */
    replayAccessMembers?: (number)[] | null;
    /** The type of display picture for the organization.  * `letter_avatar` - Use initials * `upload` - Upload an image */
    avatarType?: "letter_avatar" | "upload";
    /** The image to upload as the organization avatar, in base64. Required if `avatarType` is `upload`. */
    avatar?: string;
    /** Specify `true` to require and enforce two-factor authentication for all members. */
    require2FA?: boolean;
    /** Specify `true` to allow sharing of limited details on issues to anonymous users. */
    allowSharedIssues?: boolean;
    /** Specify `true` to enable enhanced privacy controls to limit personally identifiable information (PII) as well as source code in things like notifications. */
    enhancedPrivacy?: boolean;
    /** Specify `true` to allow Sentry to scrape missing JavaScript source context when possible. */
    scrapeJavaScript?: boolean;
    /** How many native crash reports (such as Minidumps for improved processing and download in issue details) to store per issue.  * `0` - Disabled * `1` - 1 per issue * `5` - 5 per issue * `10` - 10 per issue * `20` - 20 per issue * `50` - 50 per issue * `100` - 100 per issue * `-1` - Unlimited */
    storeCrashReports?: 0 | 1 | 5 | 10 | 20 | 50 | 100 | -1;
    /** Specify `true` to allow users to request to join your organization. */
    allowJoinRequests?: boolean;
    /** Specify `true` to require server-side data scrubbing for all projects. */
    dataScrubber?: boolean;
    /** Specify `true` to apply the default scrubbers to prevent things like passwords and credit cards from being stored for all projects. */
    dataScrubberDefaults?: boolean;
    /** A list of additional global field names to match against when scrubbing data for all projects. */
    sensitiveFields?: (string)[];
    /** A list of global field names which data scrubbers should ignore. */
    safeFields?: (string)[];
    /** Specify `true` to prevent IP addresses from being stored for new events on all projects. */
    scrubIPAddresses?: boolean;
    /** Advanced data scrubbing rules that can be configured for each project as a JSON string. The new rules will only apply to new incoming events. For more details on advanced data scrubbing, see our [full documentation](/security-legal-pii/scrubbing/advanced-datascrubbing/).  > Warning: Calling this endpoint with this field fully overwrites the advanced data scrubbing rules.  Below is an example of a payload for a set of advanced data scrubbing rules for masking credit card numbers from the log message (equivalent to `[Mask] [Credit card numbers] from [$message]` in the Sentry app) and removing a specific key called `foo` (equivalent to `[Remove] [Anything] from [extra.foo]` in the Sentry app): ```json {     relayPiiConfig: "{\"rules":{\"0\":{\"type\":\"creditcard\",\"redaction\":{\"method\":\"mask\"}},\"1\":{\"type\":\"anything\",\"redaction\":{\"method\":\"remove\"}}},\"applications\":{\"$message\":[\"0\"],\"extra.foo\":[\"1\"]}}" } ```          */
    relayPiiConfig?: string;
    /** A list of local Relays (the name, public key, and description as a JSON) registered for the organization. This feature is only available for organizations on the Business and Enterprise plans. Read more about Relay [here](/product/relay/).                                            Below is an example of a list containing a single local Relay registered for the organization:                                           ```json                                           {                                             trustedRelays: [                                                 {                                                     name: "my-relay",                                                     publicKey: "eiwr9fdruw4erfh892qy4493reyf89ur34wefd90h",                                                     description: "Configuration for my-relay."                                                 }                                             ]                                           }                                           ```                                            */
    trustedRelays?: ({ [key: string]: unknown })[];
    /** Specify `true` to allow the Sentry Slack integration to post replies in threads for an Issue Alert notification. Requires a Slack integration. */
    issueAlertsThreadFlag?: boolean;
    /** Specify `true` to allow the Sentry Slack integration to post replies in threads for a Metric Alert notification. Requires a Slack integration. */
    metricAlertsThreadFlag?: boolean;
    /** Specify `true` to restore an organization that is pending deletion. */
    cancelDeletion?: boolean;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
  }) => Promise<{ features?: (string)[]; extraOptions?: { [key: string]: { [key: string]: unknown } | undefined }; access?: (string)[]; onboardingTasks?: ({ task: string | null; status: string; completionSeen: string | null; dateCompleted: string; data: unknown })[]; id: string; slug: string; status: { id: string; name: string }; name: string; dateCreated: string; isEarlyAdopter: boolean; require2FA: boolean; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; links: { organizationUrl: string; regionUrl: string }; hasAuthProvider: boolean; allowMemberInvite: boolean; allowMemberProjectCreation: boolean; allowSuperuserAccess: boolean; role?: unknown; orgRole?: string; targetSampleRate?: number; samplingMode?: string; planSampleRate?: number; desiredSampleRate?: number; experiments: { [key: string]: string | undefined }; isDefault: boolean; defaultRole: string; orgRoleList: ({ id: string; name: string; desc: string; scopes: (string)[]; allowed: boolean; isAllowed: boolean; isRetired: boolean; isTeamRolesAllowed: boolean; is_global: boolean; isGlobal: boolean; minimumTeamRole: string })[]; teamRoleList: ({ id: string; name: string; desc: string; scopes: (string)[]; allowed: boolean; isAllowed: boolean; isRetired: boolean; isTeamRolesAllowed: boolean; isMinimumRoleFor: string | null })[]; openMembership: boolean; allowSharedIssues: boolean; enhancedPrivacy: boolean; dataScrubber: boolean; dataScrubberDefaults: boolean; sensitiveFields: (string)[]; safeFields: (string)[]; storeCrashReports: number; attachmentsRole: string; debugFilesRole: string; eventsMemberAdmin: boolean; alertsMemberWrite: boolean; scrubIPAddresses: boolean; scrapeJavaScript: boolean; allowJoinRequests: boolean; relayPiiConfig: string | null; trustedRelays: ({ name?: string; description?: string; publicKey?: string; created?: string; lastModified?: string })[]; pendingAccessRequests: number; codecovAccess: boolean; hideAiFeatures: boolean; aggregatedDataConsent: boolean; isDynamicallySampled: boolean; issueAlertsThreadFlag: boolean; metricAlertsThreadFlag: boolean; requiresSso: boolean; defaultAutofixAutomationTuning: string; defaultSeerScannerAutomation: boolean; enableSeerCoding: boolean; defaultCodingAgent: string; defaultCodingAgentIntegrationId: string | null; defaultAutomatedRunStoppingPoint: string; autoEnableCodeReview: boolean; autoOpenPrs: boolean; defaultCodeReviewTriggers: (string)[]; teams: ({ id: string; slug: string; name: string; dateCreated: string | null; isMember: boolean; teamRole: string | null; flags: { [key: string]: unknown }; access: (string)[]; hasAccess: boolean; isPending: boolean; memberCount: number; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; externalTeams?: ({ externalId?: string; userId?: string; teamId?: string; id: string; provider: string; externalName: string; integrationId: string })[]; organization?: { features?: (string)[]; extraOptions?: { [key: string]: { [key: string]: unknown } | undefined }; access?: (string)[]; onboardingTasks?: ({ task: string | null; status: string; completionSeen: string | null; dateCompleted: string; data: unknown })[]; id: string; slug: string; status: { id: string; name: string }; name: string; dateCreated: string; isEarlyAdopter: boolean; require2FA: boolean; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; links: { organizationUrl: string; regionUrl: string }; hasAuthProvider: boolean; allowMemberInvite: boolean; allowMemberProjectCreation: boolean; allowSuperuserAccess: boolean }; projects?: ({ stats?: unknown; transactionStats?: unknown; sessionStats?: unknown; id: string; slug: string; name: string; platform: string | null; dateCreated: string; isBookmarked: boolean; isMember: boolean; features: (string)[]; firstEvent: string | null; firstTransactionEvent: boolean; access: (string)[]; hasAccess: boolean; hasFeedbacks: boolean; hasFlags: boolean; hasMinifiedStackTrace: boolean; hasMonitors: boolean; hasNewFeedbacks: boolean; hasProfiles: boolean; hasReplays: boolean; hasSessions: boolean; hasInsightsHttp: boolean; hasInsightsDb: boolean; hasInsightsAssets: boolean; hasInsightsAppStart: boolean; hasInsightsScreenLoad: boolean; hasInsightsVitals: boolean; hasInsightsCaches: boolean; hasInsightsQueues: boolean; hasInsightsAgentMonitoring: boolean; hasInsightsMCP: boolean; hasLogs: boolean; hasTraceMetrics: boolean; isInternal: boolean; isPublic: boolean; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; color: string; status: string })[] })[]; projects: ({ latestDeploys?: { [key: string]: { [key: string]: string | undefined } | undefined } | null; options?: { [key: string]: unknown }; stats?: unknown; transactionStats?: unknown; sessionStats?: unknown; id: string; slug: string; name: string; platform: string | null; dateCreated: string; isBookmarked: boolean; isMember: boolean; features: (string)[]; firstEvent: string | null; firstTransactionEvent: boolean; access: (string)[]; hasAccess: boolean; hasFeedbacks: boolean; hasFlags: boolean; hasMinifiedStackTrace: boolean; hasMonitors: boolean; hasNewFeedbacks: boolean; hasProfiles: boolean; hasReplays: boolean; hasSessions: boolean; hasInsightsHttp: boolean; hasInsightsDb: boolean; hasInsightsAssets: boolean; hasInsightsAppStart: boolean; hasInsightsScreenLoad: boolean; hasInsightsVitals: boolean; hasInsightsCaches: boolean; hasInsightsQueues: boolean; hasInsightsAgentMonitoring: boolean; hasInsightsMCP: boolean; hasLogs: boolean; hasTraceMetrics: boolean; team: { id: string; name: string; slug: string } | null; teams: ({ id: string; name: string; slug: string })[]; platforms: (string)[]; hasUserReports: boolean; environments: (string)[]; latestRelease: { version: string } | null })[] }>;

  /**
   * Get integration provider information about all available integrations for an organization.
   */
  getIntegrationProviderInformation: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** Specific integration provider to filter by such as `slack`. See our [Integrations Documentation](/product/integrations/) for an updated list of providers. */
    providerKey?: string;
  }) => Promise<{ providers: ({ key: string; slug: string; name: string; metadata: unknown; canAdd: boolean; canDisable: boolean; features: (string)[]; setupDialog: { [key: string]: unknown } })[] }>;

  /**
   * Retrieve a list of custom dashboards that are associated with the given organization.
   */
  listAnOrganizationSCustomDashboards: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** Limit the number of rows to return in the result. Default and maximum allowed is 100. */
    per_page?: number;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
  }) => Promise<({ id: string; title: string; dateCreated: string; createdBy: { identities?: ({ id: string; name: string; organization: { slug: string; name: string }; provider: { id: string; name: string }; dateVerified: string; dateSynced: string })[]; avatar?: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; authenticators?: (unknown)[]; canReset2fa?: boolean; id: string; name: string; username: string; email: string; avatarUrl: string; isActive: boolean; isSuspended: boolean; hasPasswordAuth: boolean; isManaged: boolean; dateJoined: string; lastLogin: string | null; has2fa: boolean; lastActive: string | null; isSuperuser: boolean; isStaff: boolean; experiments: { [key: string]: unknown }; emails: ({ id: string; email: string; is_verified: boolean })[] }; environment: (string)[]; filters: { release?: (string)[]; releaseId?: (string)[]; globalFilter?: ({ [key: string]: unknown })[] }; lastVisited: string | null; widgetDisplay: (string)[]; widgetPreview: ({ [key: string]: string | undefined })[]; permissions: { isEditableByEveryone: boolean; teamsWithEditAccess: (number)[] } | null; isFavorited: boolean; projects: (number)[]; prebuiltId: number | null })[]>;

  /**
   * Create a new dashboard for the given Organization
   */
  createANewDashboardForAnOrganization: (input: {
    /** The user defined title for this dashboard. */
    title: string;
    /** A dashboard's unique id. */
    id?: string;
    /** A json list of widgets saved in this dashboard. */
    widgets?: ({ id?: string; title?: string; description?: string | null; thresholds?: { [key: string]: unknown } | null; display_type?: "line" | "area" | "bar" | "table" | "big_number" | "details" | "categorical_bar" | "wheel" | "rage_and_dead_clicks" | "server_tree" | "text" | "agents_traces_table"; interval?: string; queries?: ({ id?: string; fields?: (string)[]; aggregates?: (string)[] | null; columns?: (string)[] | null; field_aliases?: (string)[] | null; name?: string; conditions?: string; orderby?: string; is_hidden?: boolean; on_demand_extraction?: { extraction_state?: string; enabled?: boolean }; on_demand_extraction_disabled?: boolean; selected_aggregate?: number | null; linked_dashboards?: ({ field: string; dashboard_id: string })[] | null })[]; widget_type?: "discover" | "issue" | "metrics" | "error-events" | "transaction-like" | "spans" | "logs" | "tracemetrics" | "preprod-app-size" | null | null; limit?: number | null; layout?: { x: number; y: number; w: number; h: number; min_h: number } | null; axis_range?: "auto" | "dataMin" | null | null; legend_type?: "default" | "breakdown" | null | null })[];
    /** The saved projects filter for this dashboard. */
    projects?: (number)[];
    /** The saved environment filter for this dashboard. */
    environment?: (string)[] | null;
    /** The saved time range period for this dashboard. */
    period?: string | null;
    /** The saved start time for this dashboard. */
    start?: string | null;
    /** The saved end time for this dashboard. */
    end?: string | null;
    /** The saved filters for this dashboard. */
    filters?: { [key: string]: unknown };
    /** Setting that lets you display saved time range for this dashboard in UTC. */
    utc?: boolean;
    /** Permissions that restrict users from editing dashboards */
    permissions?: { is_editable_by_everyone: boolean; teams_with_edit_access?: (number)[] } | null;
    /** Favorite the dashboard automatically for the request user */
    is_favorited?: boolean;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
  }) => Promise<{ environment?: (string)[]; period?: string; utc?: string; expired?: boolean; start?: string; end?: string; id: string; title: string; dateCreated: string; createdBy: { identities?: ({ id: string; name: string; organization: { slug: string; name: string }; provider: { id: string; name: string }; dateVerified: string; dateSynced: string })[]; avatar?: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; authenticators?: (unknown)[]; canReset2fa?: boolean; id: string; name: string; username: string; email: string; avatarUrl: string; isActive: boolean; isSuspended: boolean; hasPasswordAuth: boolean; isManaged: boolean; dateJoined: string; lastLogin: string | null; has2fa: boolean; lastActive: string | null; isSuperuser: boolean; isStaff: boolean; experiments: { [key: string]: unknown }; emails: ({ id: string; email: string; is_verified: boolean })[] } | null; widgets: ({ id: string; title: string; description: string | null; displayType: string; thresholds: { preferredPolarity?: string; max_values: { [key: string]: number | undefined }; unit: string } | null; interval: string; dateCreated: string; dashboardId: string; queries: ({ id: string; name: string; fields: (string)[]; aggregates: (string)[]; columns: (string)[]; fieldAliases: (string)[]; conditions: string; orderby: string; widgetId: string; onDemand: ({ enabled: boolean; extractionState: string; dashboardWidgetQueryId: number })[]; isHidden: boolean; selectedAggregate: number | null; linkedDashboards: ({ field: string; dashboardId: number })[] })[]; limit: number | null; widgetType: string | null; layout: { [key: string]: number | undefined } | null; axisRange: string | null; legendType: "default" | "breakdown" | null; datasetSource: string | null; exploreUrls: (string)[] | null; changedReason: ({ orderby: ({ [key: string]: string | undefined })[] | null; equations: ({ [key: string]: string | (string)[] | undefined })[] | null; selected_columns: (string)[] })[] | null })[]; projects: (number)[]; filters: { release?: (string)[]; releaseId?: (string)[]; globalFilter?: ({ [key: string]: unknown })[] }; permissions: { isEditableByEveryone: boolean; teamsWithEditAccess: (number)[] } | null; isFavorited: boolean; prebuiltId: number | null }>;

  /**
   * Return details about an organization's custom dashboard.
   */
  retrieveAnOrganizationSCustomDashboard: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the dashboard you'd like to retrieve. */
    dashboard_id: number;
  }) => Promise<{ environment?: (string)[]; period?: string; utc?: string; expired?: boolean; start?: string; end?: string; id: string; title: string; dateCreated: string; createdBy: { identities?: ({ id: string; name: string; organization: { slug: string; name: string }; provider: { id: string; name: string }; dateVerified: string; dateSynced: string })[]; avatar?: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; authenticators?: (unknown)[]; canReset2fa?: boolean; id: string; name: string; username: string; email: string; avatarUrl: string; isActive: boolean; isSuspended: boolean; hasPasswordAuth: boolean; isManaged: boolean; dateJoined: string; lastLogin: string | null; has2fa: boolean; lastActive: string | null; isSuperuser: boolean; isStaff: boolean; experiments: { [key: string]: unknown }; emails: ({ id: string; email: string; is_verified: boolean })[] } | null; widgets: ({ id: string; title: string; description: string | null; displayType: string; thresholds: { preferredPolarity?: string; max_values: { [key: string]: number | undefined }; unit: string } | null; interval: string; dateCreated: string; dashboardId: string; queries: ({ id: string; name: string; fields: (string)[]; aggregates: (string)[]; columns: (string)[]; fieldAliases: (string)[]; conditions: string; orderby: string; widgetId: string; onDemand: ({ enabled: boolean; extractionState: string; dashboardWidgetQueryId: number })[]; isHidden: boolean; selectedAggregate: number | null; linkedDashboards: ({ field: string; dashboardId: number })[] })[]; limit: number | null; widgetType: string | null; layout: { [key: string]: number | undefined } | null; axisRange: string | null; legendType: "default" | "breakdown" | null; datasetSource: string | null; exploreUrls: (string)[] | null; changedReason: ({ orderby: ({ [key: string]: string | undefined })[] | null; equations: ({ [key: string]: string | (string)[] | undefined })[] | null; selected_columns: (string)[] })[] | null })[]; projects: (number)[]; filters: { release?: (string)[]; releaseId?: (string)[]; globalFilter?: ({ [key: string]: unknown })[] }; permissions: { isEditableByEveryone: boolean; teamsWithEditAccess: (number)[] } | null; isFavorited: boolean; prebuiltId: number | null }>;

  /**
   * Edit an organization's custom dashboard as well as any bulk edits on widgets that may have been made. (For example, widgets that have been rearranged, updated queries and fields, specific display types, and so on.)
   */
  editAnOrganizationSCustomDashboard: (input: {
    /** A dashboard's unique id. */
    id?: string;
    /** The user-defined dashboard title. */
    title?: string;
    /** A json list of widgets saved in this dashboard. */
    widgets?: ({ id?: string; title?: string; description?: string | null; thresholds?: { [key: string]: unknown } | null; display_type?: "line" | "area" | "bar" | "table" | "big_number" | "details" | "categorical_bar" | "wheel" | "rage_and_dead_clicks" | "server_tree" | "text" | "agents_traces_table"; interval?: string; queries?: ({ id?: string; fields?: (string)[]; aggregates?: (string)[] | null; columns?: (string)[] | null; field_aliases?: (string)[] | null; name?: string; conditions?: string; orderby?: string; is_hidden?: boolean; on_demand_extraction?: { extraction_state?: string; enabled?: boolean }; on_demand_extraction_disabled?: boolean; selected_aggregate?: number | null; linked_dashboards?: ({ field: string; dashboard_id: string })[] | null })[]; widget_type?: "discover" | "issue" | "metrics" | "error-events" | "transaction-like" | "spans" | "logs" | "tracemetrics" | "preprod-app-size" | null | null; limit?: number | null; layout?: { x: number; y: number; w: number; h: number; min_h: number } | null; axis_range?: "auto" | "dataMin" | null | null; legend_type?: "default" | "breakdown" | null | null })[];
    /** The saved projects filter for this dashboard. */
    projects?: (number)[];
    /** The saved environment filter for this dashboard. */
    environment?: (string)[] | null;
    /** The saved time range period for this dashboard. */
    period?: string | null;
    /** The saved start time for this dashboard. */
    start?: string | null;
    /** The saved end time for this dashboard. */
    end?: string | null;
    /** The saved filters for this dashboard. */
    filters?: { [key: string]: unknown };
    /** Setting that lets you display saved time range for this dashboard in UTC. */
    utc?: boolean;
    /** Permissions that restrict users from editing dashboards */
    permissions?: { is_editable_by_everyone: boolean; teams_with_edit_access?: (number)[] } | null;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the dashboard you'd like to retrieve. */
    dashboard_id: number;
  }) => Promise<{ environment?: (string)[]; period?: string; utc?: string; expired?: boolean; start?: string; end?: string; id: string; title: string; dateCreated: string; createdBy: { identities?: ({ id: string; name: string; organization: { slug: string; name: string }; provider: { id: string; name: string }; dateVerified: string; dateSynced: string })[]; avatar?: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; authenticators?: (unknown)[]; canReset2fa?: boolean; id: string; name: string; username: string; email: string; avatarUrl: string; isActive: boolean; isSuspended: boolean; hasPasswordAuth: boolean; isManaged: boolean; dateJoined: string; lastLogin: string | null; has2fa: boolean; lastActive: string | null; isSuperuser: boolean; isStaff: boolean; experiments: { [key: string]: unknown }; emails: ({ id: string; email: string; is_verified: boolean })[] } | null; widgets: ({ id: string; title: string; description: string | null; displayType: string; thresholds: { preferredPolarity?: string; max_values: { [key: string]: number | undefined }; unit: string } | null; interval: string; dateCreated: string; dashboardId: string; queries: ({ id: string; name: string; fields: (string)[]; aggregates: (string)[]; columns: (string)[]; fieldAliases: (string)[]; conditions: string; orderby: string; widgetId: string; onDemand: ({ enabled: boolean; extractionState: string; dashboardWidgetQueryId: number })[]; isHidden: boolean; selectedAggregate: number | null; linkedDashboards: ({ field: string; dashboardId: number })[] })[]; limit: number | null; widgetType: string | null; layout: { [key: string]: number | undefined } | null; axisRange: string | null; legendType: "default" | "breakdown" | null; datasetSource: string | null; exploreUrls: (string)[] | null; changedReason: ({ orderby: ({ [key: string]: string | undefined })[] | null; equations: ({ [key: string]: string | (string)[] | undefined })[] | null; selected_columns: (string)[] })[] | null })[]; projects: (number)[]; filters: { release?: (string)[]; releaseId?: (string)[]; globalFilter?: ({ [key: string]: unknown })[] }; permissions: { isEditableByEveryone: boolean; teamsWithEditAccess: (number)[] } | null; isFavorited: boolean; prebuiltId: number | null }>;

  /**
   * Delete an organization's custom dashboard.
   */
  deleteAnOrganizationSCustomDashboard: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the dashboard you'd like to retrieve. */
    dashboard_id: number;
  }) => Promise<undefined>;

  /**
   * List an Organization's Monitors
   */
  fetchAnOrganizationSMonitors: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The IDs of projects to filter by. `-1` means all available projects. For example, the following are valid parameters: - `/?project=1234&project=56789` - `/?project=-1`  */
    project?: (number)[];
    /** An optional search query for filtering monitors.  Available fields are: - `name` - `type`: e.g. `error`, `metric_issue`, `issue_stream` - `assignee`: email, username, #team, me, none          */
    query?: string;
    /** The property to sort results by. If not specified, the results are sorted by id.  Available fields are: - `name` - `id` - `type` - `connectedWorkflows` - `latestGroup` - `openIssues`  Prefix with `-` to sort in descending order.          */
    sortBy?: string;
    /** The ID of the monitor you'd like to query. */
    id?: (number)[];
  }) => Promise<({ owner?: { type: "user" | "team"; id: string; name: string; email?: string } | null; createdBy?: string | null; latestGroup?: { [key: string]: unknown } | null; description?: string | null; id: string; projectId: string; name: string; type: string; workflowIds: (string)[] | null; dateCreated: string; dateUpdated: string; dataSources: ({ [key: string]: unknown })[] | null; conditionGroup: { [key: string]: unknown } | null; config: { [key: string]: unknown }; enabled: boolean })[]>;

  /**
   * Bulk enable or disable an Organization's Monitors
   */
  mutateAnOrganizationSMonitors: (input: {
    /** Whether to enable or disable the monitors */
    enabled: boolean;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The IDs of projects to filter by. `-1` means all available projects. For example, the following are valid parameters: - `/?project=1234&project=56789` - `/?project=-1`  */
    project?: (number)[];
    /** An optional search query for filtering monitors.  Available fields are: - `name` - `type`: e.g. `error`, `metric_issue`, `issue_stream` - `assignee`: email, username, #team, me, none          */
    query?: string;
    /** The ID of the monitor you'd like to query. */
    id?: (number)[];
  }) => Promise<({ owner?: { type: "user" | "team"; id: string; name: string; email?: string } | null; createdBy?: string | null; latestGroup?: { [key: string]: unknown } | null; description?: string | null; id: string; projectId: string; name: string; type: string; workflowIds: (string)[] | null; dateCreated: string; dateUpdated: string; dataSources: ({ [key: string]: unknown })[] | null; conditionGroup: { [key: string]: unknown } | null; config: { [key: string]: unknown }; enabled: boolean })[]>;

  /**
   * Bulk delete Monitors for a given organization
   */
  bulkDeleteMonitors: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The IDs of projects to filter by. `-1` means all available projects. For example, the following are valid parameters: - `/?project=1234&project=56789` - `/?project=-1`  */
    project?: (number)[];
    /** An optional search query for filtering monitors.  Available fields are: - `name` - `type`: e.g. `error`, `metric_issue`, `issue_stream` - `assignee`: email, username, #team, me, none          */
    query?: string;
    /** The property to sort results by. If not specified, the results are sorted by id.  Available fields are: - `name` - `id` - `type` - `connectedWorkflows` - `latestGroup` - `openIssues`  Prefix with `-` to sort in descending order.          */
    sortBy?: string;
    /** The ID of the monitor you'd like to query. */
    id?: (number)[];
  }) => Promise<undefined>;

  /**
   * Return details on an individual monitor
   */
  fetchAMonitor: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the monitor you'd like to query. */
    detector_id: number;
  }) => Promise<{ owner?: { type: "user" | "team"; id: string; name: string; email?: string } | null; createdBy?: string | null; latestGroup?: { [key: string]: unknown } | null; description?: string | null; id: string; projectId: string; name: string; type: string; workflowIds: (string)[] | null; dateCreated: string; dateUpdated: string; dataSources: ({ [key: string]: unknown })[] | null; conditionGroup: { [key: string]: unknown } | null; config: { [key: string]: unknown }; enabled: boolean }>;

  /**
   * Update an existing monitor
   */
  updateAMonitorById: (input: {
    /** Name of the monitor. */
    name: string;
    /** The type of monitor - `metric_issue`. */
    type: string;
    /** The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs. */
    workflow_ids?: (number)[];
    /**              The data sources for the monitor to use based on what you want to measure.              **Number of Errors Metric Monitor**             - `eventTypes`: Any of `error` or `default`.             ```json                 [                     {                         "aggregate": "count()",                         "dataset" : "events",                         "environment": "prod",                         "eventTypes": ["default", "error"],                         "query": "is:unresolved",                         "queryType": 0,                         "timeWindow": 3600,                     },                 ],             ```              **Users Experiencing Errors Metric Monitor**             - `eventTypes`: Any of `error` or `default`.             ```json                 [                     {                         "aggregate": "count_unique(tags[sentry:user])",                         "dataset" : "events",                         "environment": "prod",                         "eventTypes": ["default", "error"],                         "query": "is:unresolved",                         "queryType": 0,                         "timeWindow": 3600,                     },                 ],             ```               **Throughput Metric Monitor**             ```json                 [                     {                         "aggregate":"count(span.duration)",                         "dataset":"events_analytics_platform",                         "environment":"prod",                         "eventTypes":["trace_item_span"]                         "query":"",                         "queryType":1,                         "timeWindow":3600,                         "extrapolationMode":"unknown",                     },                 ],             ```              **Duration Metric Monitor**             ```json                 [                     {                         "aggregate":"p95(span.duration)",                         "dataset":"events_analytics_platform",                         "environment":"prod",                         "eventTypes":["trace_item_span"]                         "query":"",                         "queryType":1,                         "timeWindow":3600,                         "extrapolationMode":"unknown",                     },                 ],             ```              **Failure Rate Metric Monitor**             ```json                 [                     {                         "aggregate":"failure_rate()",                         "dataset":"events_analytics_platform",                         "environment":"prod",                         "eventTypes":["trace_item_span"]                         "query":"",                         "queryType":1,                         "timeWindow":3600,                         "extrapolationMode":"unknown",                     },                 ],             ```              **Largest Contentful Paint Metric Monitor**             - `dataset`: If a custom percentile is used, dataset is `transactions`. Otherwise, dataset is `events_analytics_platform`.             - `aggregate`: Valid values are `avg(measurements.lcp)`, `p50(measurements.lcp)`, `p75(measurements.lcp)`, `p95(measurements.lcp)`, `p99(measurements.lcp)`, `p100(measurements.lcp)`, and `percentile(measurements.lcp,x)`, where `x` is your custom percentile.              ```json                 [                     {                         "aggregate":"p95(measurements.lcp)",                         "dataset":"events_analytics_platform",                         "environment":"prod",                         "eventTypes":["trace_item_span"]                         "query":"",                         "queryType":1,                         "timeWindow":3600,                         "extrapolationMode":"unknown",                     },                 ],             ```              **Custom Metric Monitor**             - `dataset`: If a custom percentile is used, dataset is `transactions`. Otherwise, dataset is `events_analytics_platform`.             - `aggregate`: Valid values are:             `avg(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.             `p50(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.             `p75(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.             `p95(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.             `p99(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.             `p100(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.             `percentile(x,y)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`, and `y` is the custom percentile.             `failure_rate()`             `apdex(x)`, where `x` is the value of the Apdex score.             `count()`              ```json             [                 {                     "aggregate": "p75(measurements.ttfb)"                     "dataset": "events_analytics_platform",                     "queryType": 1,                 },             ],  */
    data_sources?: (unknown)[];
    /**              The issue detection type configuration.               - `detectionType`                 - `static`: Threshold based monitor                 - `percent`: Change based monitor                 - `dynamic`: Dynamic monitor             - `comparisonDelta`: If selecting a **change** detection type, the comparison delta is the time period at which to compare against in minutes.             For example, a value of 3600 compares the metric tracked against data 1 hour ago.                 - `300`: 5 minutes                 - `900`: 15 minutes                 - `3600`: 1 hour                 - `86400`: 1 day                 - `604800`: 1 week                 - `2592000`: 1 month              **Threshold**             ```json             {                 "detectionType": "static",             }             ```             **Change**             ```json             {                 "detectionType": "percent",                 "comparisonDelta": 3600,             }             ```             **Dynamic**             ```json             {                 "detectionType": "dynamic",             }             ```          */
    config?: { [key: string]: unknown };
    /**              Issue detection configuration for when to create an issue and at what priority level.               - `logicType`: `any`             - `type`: Any of `gt` (greater than), `lte` (less than or equal), or `anomaly_detection` (dynamic)             - `comparison`: Any positive integer. This is threshold that must be crossed for the monitor to create an issue, e.g. "Create a metric issue when there are more than 5 unresolved error events".                 - If creating a **dynamic** monitor, see the options below.                     - `seasonality`: `auto`                     - `sensitivity`: Level of responsiveness. Options are one of `low`, `medium`, or `high`                     - `thresholdType`: If you want to be alerted to anomalies that are moving above, below, or in both directions in relation to your threshold.                         - `0`: Above                         - `1`: Below                         - `2`: Above and below              - `conditionResult`: The issue state change when the threshold is crossed.                 - `75`: High priority                 - `50`: Low priority                 - `0`: Resolved               **Threshold and Change Monitor**             ```json                 "logicType": "any",                 "conditions": [                     {                         "type": "gt",                         "comparison": 10,                         "conditionResult": 75                     },                     {                         "type": "lte",                         "comparison": 10,                         "conditionResult": 0                     }                 ],                 "actions": []             ```              **Threshold Monitor with Medium Priority**             ```json                 "logicType": "any",                 "conditions": [                     {                         type: "gt",                         comparison: 5,                         conditionResult: 75                     },                     {                         type: "gt",                         comparison: 2,                         conditionResult: 50                     },                     {                         type: "lte",                         comparison: 2,                         conditionResult: 0                     }                 ],                 "actions": []             ```              **Dynamic Monitor**             ```json                 "logicType": "any",                 "conditions": [                     {                         "type": "anomaly_detection",                         "comparison": {                             "seasonality": "auto",                             "sensitivity": "medium",                             "thresholdType": 2                         },                         "conditionResult": 75                     }                 ],                 "actions": []             ```          */
    condition_group?: { id?: string; logic_type: "any" | "any-short" | "all" | "none"; conditions?: (unknown)[] };
    /**              The ID user or team who owns the monitor or alert prefaced by the string 'user' or 'team'.              **User**             ```json                 "user:123456"             ```              **Team**             ```json                 "team:456789"             ```          */
    owner?: string | null;
    /** A description of the monitor. Will be used in the resulting issue. */
    description?: string | null;
    /** Set to False if you want to disable the monitor. */
    enabled?: boolean;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the monitor you'd like to query. */
    detector_id: number;
  }) => Promise<{ owner?: { type: "user" | "team"; id: string; name: string; email?: string } | null; createdBy?: string | null; latestGroup?: { [key: string]: unknown } | null; description?: string | null; id: string; projectId: string; name: string; type: string; workflowIds: (string)[] | null; dateCreated: string; dateUpdated: string; dataSources: ({ [key: string]: unknown })[] | null; conditionGroup: { [key: string]: unknown } | null; config: { [key: string]: unknown }; enabled: boolean }>;

  /**
   * Delete a monitor
   */
  deleteAMonitor: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the monitor you'd like to query. */
    detector_id: number;
  }) => Promise<undefined>;

  /**
   * Retrieve a list of saved queries that are associated with the given organization.
   */
  listAnOrganizationSDiscoverSavedQueries: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** Limit the number of rows to return in the result. Default and maximum allowed is 100. */
    per_page?: number;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
    /** The name of the Discover query you'd like to filter by. */
    query?: string;
    /** The property to sort results by. If not specified, the results are sorted by query name.  Available fields are: - `name` - `dateCreated` - `dateUpdated` - `mostPopular` - `recentlyViewed` - `myqueries`          */
    sortBy?: string;
  }) => Promise<({ environment?: (string)[]; query?: string; fields?: (string)[]; widths?: (string)[]; conditions?: (string)[]; aggregations?: (string)[]; range?: string; start?: string; end?: string; orderby?: string; limit?: string; yAxis?: (string)[]; display?: string; topEvents?: number; interval?: string; exploreQuery?: { [key: string]: unknown }; id: string; name: string; projects: (number)[]; version: number; queryDataset: string; datasetSource: string; expired: boolean; dateCreated: string; dateUpdated: string; createdBy: { identities?: ({ id: string; name: string; organization: { slug: string; name: string }; provider: { id: string; name: string }; dateVerified: string; dateSynced: string })[]; avatar?: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; authenticators?: (unknown)[]; canReset2fa?: boolean; id: string; name: string; username: string; email: string; avatarUrl: string; isActive: boolean; isSuspended: boolean; hasPasswordAuth: boolean; isManaged: boolean; dateJoined: string; lastLogin: string | null; has2fa: boolean; lastActive: string | null; isSuperuser: boolean; isStaff: boolean; experiments: { [key: string]: unknown }; emails: ({ id: string; email: string; is_verified: boolean })[] } })[]>;

  /**
   * Create a new saved query for the given organization.
   */
  createANewSavedQuery: (input: {
    /** The user-defined saved query name. */
    name: string;
    /** The saved projects filter for this query. */
    projects?: (number)[];
    /** The dataset you would like to query. Note: `discover` is a **deprecated** value. The allowed values are: `error-events`, `transaction-like`  * `discover` * `error-events` * `transaction-like` */
    queryDataset?: "discover" | "error-events" | "transaction-like";
    /** The saved start time for this saved query. */
    start?: string | null;
    /** The saved end time for this saved query. */
    end?: string | null;
    /** The saved time range period for this saved query. */
    range?: string | null;
    /** The fields, functions, or equations that can be requested for the query. At most 20 fields can be selected per request. Each field can be one of the following types: - A built-in key field. See possible fields in the [properties table](/product/sentry-basics/search/searchable-properties/#properties-table), under any field that is an event property.     - example: `field=transaction` - A tag. Tags should use the `tag[]` formatting to avoid ambiguity with any fields     - example: `field=tag[isEnterprise]` - A function which will be in the format of `function_name(parameters,...)`. See possible functions in the [query builder documentation](/product/discover-queries/query-builder/#stacking-functions).     - when a function is included, Discover will group by any tags or fields     - example: `field=count_if(transaction.duration,greater,300)` - An equation when prefixed with `equation|`. Read more about [equations here](/product/discover-queries/query-builder/query-equations/).     - example: `field=equation|count_if(transaction.duration,greater,300) / count() * 100`  */
    fields?: (string)[] | null;
    /** How to order the query results. Must be something in the `field` list, excluding equations. */
    orderby?: string | null;
    /** The name of environments to filter by. */
    environment?: (string)[] | null;
    /** Filters results by using [query syntax](/product/sentry-basics/search/). */
    query?: string | null;
    /** Aggregate functions to be plotted on the chart. */
    yAxis?: (string)[] | null;
    /** Visualization type for saved query chart. Allowed values are: - default - previous - top5 - daily - dailytop5 - bar  */
    display?: string | null;
    /** Number of top events' timeseries to be visualized. */
    topEvents?: number | null;
    /** Resolution of the time series. */
    interval?: string | null;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
  }) => Promise<{ environment?: (string)[]; query?: string; fields?: (string)[]; widths?: (string)[]; conditions?: (string)[]; aggregations?: (string)[]; range?: string; start?: string; end?: string; orderby?: string; limit?: string; yAxis?: (string)[]; display?: string; topEvents?: number; interval?: string; exploreQuery?: { [key: string]: unknown }; id: string; name: string; projects: (number)[]; version: number; queryDataset: string; datasetSource: string; expired: boolean; dateCreated: string; dateUpdated: string; createdBy: { identities?: ({ id: string; name: string; organization: { slug: string; name: string }; provider: { id: string; name: string }; dateVerified: string; dateSynced: string })[]; avatar?: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; authenticators?: (unknown)[]; canReset2fa?: boolean; id: string; name: string; username: string; email: string; avatarUrl: string; isActive: boolean; isSuspended: boolean; hasPasswordAuth: boolean; isManaged: boolean; dateJoined: string; lastLogin: string | null; has2fa: boolean; lastActive: string | null; isSuperuser: boolean; isStaff: boolean; experiments: { [key: string]: unknown }; emails: ({ id: string; email: string; is_verified: boolean })[] } }>;

  /**
   * Retrieve a saved query.
   */
  retrieveAnOrganizationSDiscoverSavedQuery: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the Discover query you'd like to retrieve. */
    query_id: number;
  }) => Promise<{ environment?: (string)[]; query?: string; fields?: (string)[]; widths?: (string)[]; conditions?: (string)[]; aggregations?: (string)[]; range?: string; start?: string; end?: string; orderby?: string; limit?: string; yAxis?: (string)[]; display?: string; topEvents?: number; interval?: string; exploreQuery?: { [key: string]: unknown }; id: string; name: string; projects: (number)[]; version: number; queryDataset: string; datasetSource: string; expired: boolean; dateCreated: string; dateUpdated: string; createdBy: { identities?: ({ id: string; name: string; organization: { slug: string; name: string }; provider: { id: string; name: string }; dateVerified: string; dateSynced: string })[]; avatar?: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; authenticators?: (unknown)[]; canReset2fa?: boolean; id: string; name: string; username: string; email: string; avatarUrl: string; isActive: boolean; isSuspended: boolean; hasPasswordAuth: boolean; isManaged: boolean; dateJoined: string; lastLogin: string | null; has2fa: boolean; lastActive: string | null; isSuperuser: boolean; isStaff: boolean; experiments: { [key: string]: unknown }; emails: ({ id: string; email: string; is_verified: boolean })[] } }>;

  /**
   * Modify a saved query.
   */
  editAnOrganizationSDiscoverSavedQuery: (input: {
    /** The user-defined saved query name. */
    name: string;
    /** The saved projects filter for this query. */
    projects?: (number)[];
    /** The dataset you would like to query. Note: `discover` is a **deprecated** value. The allowed values are: `error-events`, `transaction-like`  * `discover` * `error-events` * `transaction-like` */
    queryDataset?: "discover" | "error-events" | "transaction-like";
    /** The saved start time for this saved query. */
    start?: string | null;
    /** The saved end time for this saved query. */
    end?: string | null;
    /** The saved time range period for this saved query. */
    range?: string | null;
    /** The fields, functions, or equations that can be requested for the query. At most 20 fields can be selected per request. Each field can be one of the following types: - A built-in key field. See possible fields in the [properties table](/product/sentry-basics/search/searchable-properties/#properties-table), under any field that is an event property.     - example: `field=transaction` - A tag. Tags should use the `tag[]` formatting to avoid ambiguity with any fields     - example: `field=tag[isEnterprise]` - A function which will be in the format of `function_name(parameters,...)`. See possible functions in the [query builder documentation](/product/discover-queries/query-builder/#stacking-functions).     - when a function is included, Discover will group by any tags or fields     - example: `field=count_if(transaction.duration,greater,300)` - An equation when prefixed with `equation|`. Read more about [equations here](/product/discover-queries/query-builder/query-equations/).     - example: `field=equation|count_if(transaction.duration,greater,300) / count() * 100`  */
    fields?: (string)[] | null;
    /** How to order the query results. Must be something in the `field` list, excluding equations. */
    orderby?: string | null;
    /** The name of environments to filter by. */
    environment?: (string)[] | null;
    /** Filters results by using [query syntax](/product/sentry-basics/search/). */
    query?: string | null;
    /** Aggregate functions to be plotted on the chart. */
    yAxis?: (string)[] | null;
    /** Visualization type for saved query chart. Allowed values are: - default - previous - top5 - daily - dailytop5 - bar  */
    display?: string | null;
    /** Number of top events' timeseries to be visualized. */
    topEvents?: number | null;
    /** Resolution of the time series. */
    interval?: string | null;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the Discover query you'd like to retrieve. */
    query_id: number;
  }) => Promise<{ environment?: (string)[]; query?: string; fields?: (string)[]; widths?: (string)[]; conditions?: (string)[]; aggregations?: (string)[]; range?: string; start?: string; end?: string; orderby?: string; limit?: string; yAxis?: (string)[]; display?: string; topEvents?: number; interval?: string; exploreQuery?: { [key: string]: unknown }; id: string; name: string; projects: (number)[]; version: number; queryDataset: string; datasetSource: string; expired: boolean; dateCreated: string; dateUpdated: string; createdBy: { identities?: ({ id: string; name: string; organization: { slug: string; name: string }; provider: { id: string; name: string }; dateVerified: string; dateSynced: string })[]; avatar?: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; authenticators?: (unknown)[]; canReset2fa?: boolean; id: string; name: string; username: string; email: string; avatarUrl: string; isActive: boolean; isSuspended: boolean; hasPasswordAuth: boolean; isManaged: boolean; dateJoined: string; lastLogin: string | null; has2fa: boolean; lastActive: string | null; isSuperuser: boolean; isStaff: boolean; experiments: { [key: string]: unknown }; emails: ({ id: string; email: string; is_verified: boolean })[] } }>;

  /**
   * Delete a saved query.
   */
  deleteAnOrganizationSDiscoverSavedQuery: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the Discover query you'd like to retrieve. */
    query_id: number;
  }) => Promise<undefined>;

  /**
   * Lists an organization's environments.
   */
  listAnOrganizationSEnvironments: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The visibility of the environments to filter by. Defaults to `visible`. */
    visibility?: "all" | "hidden" | "visible";
  }) => Promise<({ id: string; name: string })[]>;

  /**
   * This resolves an event ID to the project slug and internal issue ID and internal event ID.
   */
  resolveAnEventId: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The event ID to look up. */
    event_id: string;
  }) => Promise<{ organizationSlug: string; projectSlug: string; groupId: string; eventId: string; event: { id: string; groupID: string | null; eventID: string; projectID: string; message: string | null; title: string; location: string | null; user: { id?: string | null; email?: string | null; username?: string | null; ip_address?: string | null; name?: string | null; geo?: { [key: string]: string | undefined } | null; data?: { [key: string]: unknown } | null } | null; tags: ({ query?: string; key: string; value: string })[]; platform: string; dateReceived: string | null; contexts: { [key: string]: unknown } | null; size: number | null; entries: (unknown)[]; dist: string | null; sdk: { [key: string]: string | undefined }; context: { [key: string]: unknown } | null; packages: { [key: string]: unknown }; type: string; metadata: unknown; errors: (unknown)[]; occurrence: unknown; _meta: { [key: string]: unknown }; crashFile?: string | null; culprit?: string | null; dateCreated?: string; fingerprints?: (string)[]; groupingConfig?: unknown; startTimestamp?: string; endTimestamp?: string; measurements?: unknown; breakdowns?: unknown } }>;

  /**
   * Retrieves explore data for a given organization.  **Note**: This endpoint is intended to get a table of results, and is not for doing a full export of data sent to Sentry.  The `field` query parameter determines what fields will be selected in the `data` and `meta` keys of the endpoint response. - The `data` key contains a list of results row by row that match the `query` made - The `meta` key contains information about the response, including the unit or type of the fields requested
   */
  queryExploreEventsInTableFormat: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The fields, functions, or equations to request for the query. At most 20 fields can be selected per request. Each field can be one of the following types: - A built-in key field. See possible fields in the [properties table](/concepts/search/searchable-properties/), under any field that matches the dataset passed to the dataset parameter     - example: `field=transaction` - A tag. Tags should use the `tag[{name}, {type}]` formatting to avoid ambiguity with any fields,     - example: `field=tag[isEnterprise, string]`     - example: `field=tag[numberOfBytes, number]` - A function which will be in the format of `function_name(parameters,...)`. See possible functions in the [query builder documentation](/product/discover-queries/query-builder/#stacking-functions).     - when a function is included, Discover will group by any tags or fields     - example: `field=count_if(transaction.duration,greater,300)` - An equation when prefixed with `equation|`. Read more about [equations here](/product/discover-queries/query-builder/query-equations/).     - example: `field=equation|count_if(transaction.duration,greater,300) / count() * 100`  */
    field: (string)[];
    /** Which dataset to query. The chosen dataset determines which fields are queryable. - `errors` - Error events. - `logs` - Structured log events. - `profile_functions` - Function-level Profiling data. - `spans` - Distributed tracing span events. - `tracemetrics` - Application Metrics. - `uptime_results` - Uptime monitoring check results.  */
    dataset: "errors" | "logs" | "profile_functions" | "spans" | "tracemetrics" | "uptime_results";
    /** The end of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`. */
    end?: string;
    /** The name of environments to filter by. */
    environment?: (string)[];
    /** The IDs of projects to filter by. `-1` means all available projects. For example, the following are valid parameters: - `/?project=1234&project=56789` - `/?project=-1`  */
    project?: (number)[];
    /** The start of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`. */
    start?: string;
    /** The period of time for the query, will override the start & end parameters, a number followed by one of: - `d` for days - `h` for hours - `m` for minutes - `s` for seconds - `w` for weeks  For example, `24h`, to mean query data starting from 24 hours ago to now. */
    statsPeriod?: string;
    /** Limit the number of rows to return in the result. Default and maximum allowed is 100. */
    per_page?: number;
    /** Filters results by using [query syntax](/product/sentry-basics/search/).  Example: `query=(transaction:foo AND release:abc) OR (transaction:[bar,baz] AND release:def)`  */
    query?: string;
    /** What to order the results of the query by. Must be something in the `field` list, excluding equations. */
    sort?: string;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
  }) => Promise<{ data: ({ [key: string]: unknown })[]; meta: { fields: { [key: string]: string | undefined }; datasetReason?: string; isMetricsData?: boolean; isMetricsExtractedData?: boolean } }>;

  /**
   * Retrieves explore data for a given organization as a timeseries.  This endpoint can return timeseries for either 1 or many axis, and results grouped to the top events depending on the parameters passed
   */
  queryExploreEventsInTimeseriesFormat: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** Which dataset to query. The chosen dataset determines which fields are queryable. - `errors` - Error events. - `logs` - Structured log events. - `profile_functions` - Function-level Profiling data. - `spans` - Distributed tracing span events. - `tracemetrics` - Application Metrics. - `uptime_results` - Uptime monitoring check results.  */
    dataset: "errors" | "logs" | "profile_functions" | "spans" | "tracemetrics" | "uptime_results";
    /** The end of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`. */
    end?: string;
    /** The name of environments to filter by. */
    environment?: (string)[];
    /** The IDs of projects to filter by. `-1` means all available projects. For example, the following are valid parameters: - `/?project=1234&project=56789` - `/?project=-1`  */
    project?: (number)[];
    /** The start of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`. */
    start?: string;
    /** The period of time for the query, will override the start & end parameters, a number followed by one of: - `d` for days - `h` for hours - `m` for minutes - `s` for seconds - `w` for weeks  For example, `24h`, to mean query data starting from 24 hours ago to now. */
    statsPeriod?: string;
    /** The number of top event results to return, must be between 1 and 10. When TopEvents is passed, both sort and groupBy are required parameters */
    topEvents?: number;
    /** The delta in seconds to return additional offset timeseries by */
    comparisonDelta?: number;
    /** The size of the bucket for the timeseries to have, must be a value smaller than the window being queried. If the interval is invalid a default interval will be selected instead */
    interval?: number;
    /** What to order the results of the query by. Must be something in the `field` list, excluding equations. */
    sort?: string;
    /** List of fields to group by, *Required* for topEvents queries as this and sort determine what the top events are */
    groupBy?: (string)[];
    /** The aggregate field to create the timeseries for, defaults to `count()` when not included */
    yAxis?: string;
    /** Filters results by using [query syntax](/product/sentry-basics/search/).  Example: `query=(transaction:foo AND release:abc) OR (transaction:[bar,baz] AND release:def)`  */
    query?: string;
    /** Whether to disable the use of extrapolation and return the sampled values, due to sampling the number returned may be less than the actual values sent to Sentry */
    disableAggregateExtrapolation?: "0" | "1";
    /** Whether to throw an error when aggregates are passed in the query or groupBy */
    preventMetricAggregates?: "0" | "1";
    /** Only applicable with TopEvents, whether to include the 'other' timeseries which represents all the events that aren't in the top groups. */
    excludeOther?: "0" | "1";
  }) => Promise<{ meta?: { dataset: string; start: number; end: number }; timeSeries: ({ values: ({ timestamp: number; value: number; incomplete: boolean; comparisonValue?: number; sampleCount?: number; sampleRate?: number | null; confidence?: "low" | "high" | null; incompleteReason?: string })[]; yAxis: string; groupBy?: ({ key: string; value: string | number | { [key: string]: unknown } | null })[]; meta: { order?: number; isOther?: boolean; valueUnit: string | null; dataScanned?: "partial" | "full"; valueType: string; interval: number } })[] }>;

  /**
   * Link a user from an external provider to a Sentry user.
   */
  createAnExternalUser: (input: {
    /** The user ID in Sentry. */
    user_id: number;
    /** The associated name for the provider. */
    external_name: string;
    /** The provider of the external actor.  * `github` * `github_enterprise` * `jira_server` * `slack` * `slack_staging` * `perforce` * `gitlab` * `msteams` * `custom_scm` */
    provider: "github" | "github_enterprise" | "jira_server" | "slack" | "slack_staging" | "perforce" | "gitlab" | "msteams" | "custom_scm";
    /** The Integration ID. */
    integration_id: number;
    /** The associated user ID for provider. */
    external_id?: string | null;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
  }) => Promise<{ externalId?: string; userId?: string; teamId?: string; id: string; provider: string; externalName: string; integrationId: string }>;

  /**
   * Update a user in an external provider that is currently linked to a Sentry user.
   */
  updateAnExternalUser: (input: {
    /** The user ID in Sentry. */
    user_id: number;
    /** The associated name for the provider. */
    external_name: string;
    /** The provider of the external actor.  * `github` * `github_enterprise` * `jira_server` * `slack` * `slack_staging` * `perforce` * `gitlab` * `msteams` * `custom_scm` */
    provider: "github" | "github_enterprise" | "jira_server" | "slack" | "slack_staging" | "perforce" | "gitlab" | "msteams" | "custom_scm";
    /** The Integration ID. */
    integration_id: number;
    /** The associated user ID for provider. */
    external_id?: string | null;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the external user object. This is returned when creating an external user. */
    external_user_id: number;
  }) => Promise<{ externalId?: string; userId?: string; teamId?: string; id: string; provider: string; externalName: string; integrationId: string }>;

  /**
   * Delete the link between a user from an external provider and a Sentry user.
   */
  deleteAnExternalUser: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the external user object. This is returned when creating an external user. */
    external_user_id: number;
  }) => Promise<undefined>;

  /**
   * Returns a list of data forwarders for an organization.
   */
  retrieveDataForwardersForAnOrganization: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
  }) => Promise<({ id: string; organizationId: string; isEnabled: boolean; enrollNewProjects: boolean; enrolledProjects: ({ id: string; slug: string; platform: string | null })[]; provider: string; config: { [key: string]: string | undefined } | null; projectConfigs: ({ id: string; isEnabled: boolean; dataForwarderId: string; project: { id: string; slug: string; platform: string | null }; overrides: { [key: string]: string | undefined }; effectiveConfig: { [key: string]: string | undefined }; dateAdded: string; dateUpdated: string })[]; dateAdded: string; dateUpdated: string })[]>;

  /**
   * Creates a new data forwarder for an organization. Only one data forwarder can be created per provider for a given organization.  Project-specific overrides can only be created after creating the data forwarder.
   */
  createADataForwarderForAnOrganization: (input: {
    /** The ID of the organization related to the data forwarder. */
    organization_id: number;
    /** The provider of the data forwarder. One of "segment", "sqs", or "splunk".  * `segment` - Segment * `sqs` - Amazon SQS * `splunk` - Splunk */
    provider: "segment" | "sqs" | "splunk";
    /** Whether the data forwarder is enabled. */
    is_enabled?: boolean;
    /** Whether to enroll new projects automatically, after they're created. */
    enroll_new_projects?: boolean;
    /** The configuration for the data forwarder, specific to the provider type.  For a 'sqs' provider, the required keys are queue_url, region, access_key, secret_key. If using a FIFO queue, you must also provide a message_group_id, though s3_bucket is optional.  For a 'segment' provider, the required keys are write_key.  For a 'splunk' provider, the required keys are instance_url, index, source, token. */
    config?: { [key: string]: string | undefined };
    /** The IDs of the projects connected to the data forwarder. Missing project IDs will be unenrolled if previously enrolled. */
    project_ids?: (number)[];
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
  }) => Promise<{ id: string; organizationId: string; isEnabled: boolean; enrollNewProjects: boolean; enrolledProjects: ({ id: string; slug: string; platform: string | null })[]; provider: string; config: { [key: string]: string | undefined } | null; projectConfigs: ({ id: string; isEnabled: boolean; dataForwarderId: string; project: { id: string; slug: string; platform: string | null }; overrides: { [key: string]: string | undefined }; effectiveConfig: { [key: string]: string | undefined }; dateAdded: string; dateUpdated: string })[]; dateAdded: string; dateUpdated: string }>;

  /**
   * Updates a data forwarder for an organization or update a project-specific override. Updates to the data forwarder's configuration require `org:write` permissions, and the entire configuration to be provided, including the `project_ids` field.  To configure project-specific overrides, specify only the following fields:    - 'project_id': The ID of the project to create/modify the override for.   - 'overrides': Follows the same format as `config` but all provider fields are optional, since only specified fields are overridden.   - 'is_enabled': To enable/disable the forwarder for events on the specific project.  Overrides can be performed with `project:write` permissions on the project being modified.
   */
  updateADataForwarderForAnOrganization: (input: {
    /** The ID of the organization related to the data forwarder. */
    organization_id: number;
    /** The provider of the data forwarder. One of "segment", "sqs", or "splunk".  * `segment` - Segment * `sqs` - Amazon SQS * `splunk` - Splunk */
    provider: "segment" | "sqs" | "splunk";
    /** Whether the data forwarder is enabled. */
    is_enabled?: boolean;
    /** Whether to enroll new projects automatically, after they're created. */
    enroll_new_projects?: boolean;
    /** The configuration for the data forwarder, specific to the provider type.  For a 'sqs' provider, the required keys are queue_url, region, access_key, secret_key. If using a FIFO queue, you must also provide a message_group_id, though s3_bucket is optional.  For a 'segment' provider, the required keys are write_key.  For a 'splunk' provider, the required keys are instance_url, index, source, token. */
    config?: { [key: string]: string | undefined };
    /** The IDs of the projects connected to the data forwarder. Missing project IDs will be unenrolled if previously enrolled. */
    project_ids?: (number)[];
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the data forwarder you'd like to query. */
    data_forwarder_id: number;
  }) => Promise<{ id: string; organizationId: string; isEnabled: boolean; enrollNewProjects: boolean; enrolledProjects: ({ id: string; slug: string; platform: string | null })[]; provider: string; config: { [key: string]: string | undefined } | null; projectConfigs: ({ id: string; isEnabled: boolean; dataForwarderId: string; project: { id: string; slug: string; platform: string | null }; overrides: { [key: string]: string | undefined }; effectiveConfig: { [key: string]: string | undefined }; dateAdded: string; dateUpdated: string })[]; dateAdded: string; dateUpdated: string }>;

  /**
   * Deletes a data forwarder for an organization. All project-specific overrides will be deleted as well.
   */
  deleteADataForwarderForAnOrganization: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the data forwarder you'd like to query. */
    data_forwarder_id: number;
  }) => Promise<undefined>;

  /**
   * Lists all the available Integrations for an Organization.
   */
  listAnOrganizationSAvailableIntegrations: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** Specific integration provider to filter by such as `slack`. See our [Integrations Documentation](/product/integrations/) for an updated list of providers. */
    providerKey?: string;
    /** Integration features to filter by. See our [Integrations Documentation](/product/integrations/) for an updated list of features. Current available ones are: - `alert-rule` - `chat-unfurl` - `codeowners` - `commits` - `data-forwarding` - `deployment` - `enterprise-alert-rule` - `enterprise-incident-management` - `incident-management` - `issue-basic` - `issue-sync` - `mobile` - `serverless` - `session-replay` - `stacktrace-link` - `ticket-rules`      */
    features?: (string)[];
    /** Specify `True` to fetch third-party integration configurations. Note that this can add several seconds to the response time. */
    includeConfig?: boolean;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
  }) => Promise<({ id: string; name: string; icon: string | null; domainName: string | null; accountType: string | null; scopes: (string)[] | null; status: string; provider: unknown; configOrganization: unknown; configData: unknown; externalId: string; organizationId: number; organizationIntegrationStatus: string; gracePeriodEnd: string | null })[]>;

  /**
   * OrganizationIntegrationBaseEndpoints expect both Integration and OrganizationIntegration DB entries to exist for a given organization and integration_id.
   */
  retrieveAnIntegrationForAnOrganization: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the integration installed on the organization. */
    integration_id: string;
  }) => Promise<{ id: string; name: string; icon: string | null; domainName: string | null; accountType: string | null; scopes: (string)[] | null; status: string; provider: unknown; configOrganization: unknown; configData: unknown; externalId: string; organizationId: number; organizationIntegrationStatus: string; gracePeriodEnd: string | null }>;

  /**
   * OrganizationIntegrationBaseEndpoints expect both Integration and OrganizationIntegration DB entries to exist for a given organization and integration_id.
   */
  deleteAnIntegrationForAnOrganization: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the integration installed on the organization. */
    integration_id: string;
  }) => Promise<undefined>;

  /**
   * Return a list of issues for an organization. All parameters are supplied as query string parameters. A default query of `is:unresolved` is applied. To return all results, use an empty query value (i.e. ``?query=`). 
   */
  listAnOrganizationSIssues: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The name of environments to filter by. */
    environment?: (string)[];
    /** The IDs of projects to filter by. `-1` means all available projects. For example, the following are valid parameters: - `/?project=1234&project=56789` - `/?project=-1`  */
    project?: (number)[];
    /** The period of time for the query, will override the start & end parameters, a number followed by one of: - `d` for days - `h` for hours - `m` for minutes - `s` for seconds - `w` for weeks  For example, `24h`, to mean query data starting from 24 hours ago to now. */
    statsPeriod?: string;
    /** The start of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`. */
    start?: string;
    /** The end of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`. */
    end?: string;
    /** The timeline on which stats for the groups should be presented. */
    groupStatsPeriod?: "" | "14d" | "24h" | "auto";
    /** If this is set to `1` then the query will be parsed for issue short IDs. These may ignore other filters (e.g. projects), which is why it is an opt-in. */
    shortIdLookup?: "0" | "1";
    /** An optional search query for filtering issues. A default query will apply if no view/query is set. For all results use this parameter with an empty string. */
    query?: string;
    /** The ID of the view to use. If no query is present, the view's query and filters will be applied. */
    viewId?: string;
    /** The sort order of the view. Options include 'Last Seen' (`date`), 'First Seen' (`new`), 'Trends' (`trends`), 'Events' (`freq`), 'Users' (`user`), 'Date Added' (`inbox`), and 'Recommended' (`recommended`). */
    sort?: "date" | "freq" | "inbox" | "new" | "recommended" | "trends" | "user";
    /** The maximum number of issues to affect. The maximum is 100. */
    limit?: number;
    /** Additional data to include in the response. */
    expand?: ("inbox" | "integrationIssues" | "latestEventHasAttachments" | "owners" | "pluginActions" | "pluginIssues" | "sentryAppIssues" | "sessions")[];
    /** Fields to remove from the response to improve query performance. */
    collapse?: ("base" | "filtered" | "lifetime" | "stats" | "unhandled")[];
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
  }) => Promise<({ id: string; shareId: string | null; shortId: string; title: string; culprit: string | null; permalink: string; logger: string | null; level: string; status: string; statusDetails: { autoResolved?: boolean; ignoreCount?: number; ignoreUntil?: string; ignoreUserCount?: number; ignoreUserWindow?: number; ignoreWindow?: number; actor?: { identities?: ({ id: string; name: string; organization: { slug: string; name: string }; provider: { id: string; name: string }; dateVerified: string; dateSynced: string })[]; avatar?: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; authenticators?: (unknown)[]; canReset2fa?: boolean; id: string; name: string; username: string; email: string; avatarUrl: string; isActive: boolean; isSuspended: boolean; hasPasswordAuth: boolean; isManaged: boolean; dateJoined: string; lastLogin: string | null; has2fa: boolean; lastActive: string | null; isSuperuser: boolean; isStaff: boolean; experiments: { [key: string]: unknown }; emails: ({ id: string; email: string; is_verified: boolean })[] }; inNextRelease?: boolean; inRelease?: string; inCommit?: string; pendingEvents?: number; info?: unknown }; substatus: string | null; isPublic: boolean; platform: string | null; priority: string | null; priorityLockedAt: string | null; seerFixabilityScore: number | null; seerAutofixLastTriggered: string | null; seerExplorerAutofixLastTriggered: string | null; project: { id: string; name: string; slug: string; platform: string | null }; type: string; issueType: string; issueCategory: string; metadata: { [key: string]: unknown }; numComments: number; assignedTo: { type: "user" | "team"; id: string; name: string; email?: string } | null; isBookmarked: boolean; isSubscribed: boolean; subscriptionDetails: { disabled?: boolean; reason?: string } | null; hasSeen: boolean; annotations: ({ displayName: string; url: string })[]; isUnhandled: boolean; count: string; userCount: number; firstSeen: string | null; lastSeen: string | null; stats: { [key: string]: unknown }; lifetime: { [key: string]: unknown }; filtered: { count: string; userCount: number; firstSeen: string | null; lastSeen: string | null; stats: { [key: string]: unknown } } | null; sessionCount: number; inbox: { reason: number; reason_details: { until: string | null; count: number | null; window: number | null; user_count: number | null; user_window: number | null } | null; date_added: string }; owners: { type: string; owner: string; date_added: string }; pluginActions: ((string)[])[]; pluginIssues: ({ [key: string]: unknown })[]; integrationIssues: ({ [key: string]: unknown })[]; sentryAppIssues: ({ [key: string]: unknown })[]; latestEventHasAttachments: boolean })[]>;

  /**
   * Bulk mutate various attributes on a maxmimum of 1000 issues.  - For non-status updates, the `id` query parameter is required.  - For status updates, the `id` query parameter may be omitted to update issues that match the filtering.  If any IDs are out of scope, the data won't be mutated but the endpoint will still produce a successful response. For example, if no issues were found matching the criteria, a HTTP 204 is returned.
   */
  bulkMutateAnOrganizationSIssues: (input: {
    /** If true, marks the issue as reviewed by the requestor. */
    inbox: boolean;
    /** Limit mutations to only issues with the given status.  * `resolved` * `unresolved` * `ignored` * `resolvedInNextRelease` * `muted` */
    status: "resolved" | "unresolved" | "ignored" | "resolvedInNextRelease" | "muted";
    /** Additional details about the resolution. Status detail updates that include release data are only allowed for issues within a single project. */
    statusDetails: { inNextRelease: boolean; inRelease: string; inCommit?: { commit: string; repository: string }; ignoreDuration: number; ignoreCount: number; ignoreWindow: number; ignoreUserCount: number; ignoreUserWindow: number };
    /** The new substatus of the issue.  * `archived_until_escalating` * `archived_until_condition_met` * `archived_forever` * `escalating` * `ongoing` * `regressed` * `new` */
    substatus: "archived_until_escalating" | "archived_until_condition_met" | "archived_forever" | "escalating" | "ongoing" | "regressed" | "new" | null | null;
    /** If true, marks the issue as seen by the requestor. */
    hasSeen: boolean;
    /** If true, bookmarks the issue for the requestor. */
    isBookmarked: boolean;
    /** If true, publishes the issue. */
    isPublic: boolean;
    /** If true, subscribes the requestor to the issue. */
    isSubscribed: boolean;
    /** If true, merges the issues together. */
    merge: boolean;
    /** If true, discards the issues instead of updating them. */
    discard: boolean;
    /** The user or team that should be assigned to the issues. Values take the form of `<user_id>`, `user:<user_id>`, `<username>`, `<user_primary_email>`, or `team:<team_id>`. */
    assignedTo: string;
    /** The priority that should be set for the issues  * `low` * `medium` * `high` */
    priority: "low" | "medium" | "high";
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The name of environments to filter by. */
    environment?: (string)[];
    /** The IDs of projects to filter by. `-1` means all available projects. For example, the following are valid parameters: - `/?project=1234&project=56789` - `/?project=-1`  */
    project?: (number)[];
    /** The list of issue IDs to mutate. It is optional for status updates, in which an implicit `update all` is assumed. */
    id?: (number)[];
    /** An optional search query for filtering issues. A default query will apply if no view/query is set. For all results use this parameter with an empty string. */
    query?: string;
    /** The ID of the view to use. If no query is present, the view's query and filters will be applied. */
    viewId?: string;
    /** The sort order of the view. Options include 'Last Seen' (`date`), 'First Seen' (`new`), 'Trends' (`trends`), 'Events' (`freq`), 'Users' (`user`), 'Date Added' (`inbox`), and 'Recommended' (`recommended`). */
    sort?: "date" | "freq" | "inbox" | "new" | "recommended" | "trends" | "user";
    /** The maximum number of issues to affect. The maximum is 100. */
    limit?: number;
  }) => Promise<{ assignedTo?: { type: "user" | "team"; id: string; name: string; email?: string }; discard?: boolean; hasSeen?: boolean; inbox?: boolean; isBookmarked?: boolean; isPublic?: boolean; isSubscribed?: boolean; merge?: { parent: string; children: (string)[] }; priority?: string; shareId?: string; status?: string; statusDetails?: { inNextRelease?: boolean; inRelease?: string; inCommit?: { commit: string; repository: string }; ignoreDuration?: number; ignoreCount?: number; ignoreWindow?: number; ignoreUserCount?: number; ignoreUserWindow?: number }; subscriptionDetails?: { disabled?: boolean; reason?: string }; substatus?: string }>;

  /**
   * Permanently remove the given issues. If IDs are provided, queries and filtering will be ignored. If any IDs are out of scope, the data won't be mutated but the endpoint will still produce a successful response. For example, if no issues were found matching the criteria, a HTTP 204 is returned.
   */
  bulkRemoveAnOrganizationSIssues: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The name of environments to filter by. */
    environment?: (string)[];
    /** The IDs of projects to filter by. `-1` means all available projects. For example, the following are valid parameters: - `/?project=1234&project=56789` - `/?project=-1`  */
    project?: (number)[];
    /** The list of issue IDs to be removed. If not provided, it will attempt to remove the first 1000 issues. */
    id?: (number)[];
    /** An optional search query for filtering issues. A default query will apply if no view/query is set. For all results use this parameter with an empty string. */
    query?: string;
    /** The ID of the view to use. If no query is present, the view's query and filters will be applied. */
    viewId?: string;
    /** The sort order of the view. Options include 'Last Seen' (`date`), 'First Seen' (`new`), 'Trends' (`trends`), 'Events' (`freq`), 'Users' (`user`), 'Date Added' (`inbox`), and 'Recommended' (`recommended`). */
    sort?: "date" | "freq" | "inbox" | "new" | "recommended" | "trends" | "user";
    /** The maximum number of issues to affect. The maximum is 100. */
    limit?: number;
  }) => Promise<undefined>;

  /**
   * List all organization members.  Response includes pending invites that are approved by organization owners or managers but waiting to be accepted by the invitee.
   */
  listAnOrganizationSMembers: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
  }) => Promise<({ externalUsers?: ({ externalId?: string; userId?: string; teamId?: string; id: string; provider: string; externalName: string; integrationId: string })[]; id: string; email: string; name: string; user?: { identities?: ({ id: string; name: string; organization: { slug: string; name: string }; provider: { id: string; name: string }; dateVerified: string; dateSynced: string })[]; avatar?: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; authenticators?: (unknown)[]; canReset2fa?: boolean; id: string; name: string; username: string; email: string; avatarUrl: string; isActive: boolean; isSuspended: boolean; hasPasswordAuth: boolean; isManaged: boolean; dateJoined: string; lastLogin: string | null; has2fa: boolean; lastActive: string | null; isSuperuser: boolean; isStaff: boolean; experiments: { [key: string]: unknown }; emails: ({ id: string; email: string; is_verified: boolean })[] }; orgRole: string; pending: boolean; expired: boolean; flags: { "idp:provisioned": boolean; "idp:role-restricted": boolean; "sso:linked": boolean; "sso:invalid": boolean; "member-limit:restricted": boolean; "partnership:restricted": boolean }; dateCreated: string; inviteStatus: string; inviterName: string | null })[]>;

  /**
   * Add or invite a member to an organization.
   */
  addAMemberToAnOrganization: (input: {
    /** The email address to send the invitation to. */
    email: string;
    /** The organization-level role of the new member. Roles include:  * `billing` - Can manage payment and compliance details. * `member` - Can view and act on events, as well as view most other data within the organization. * `manager` - Has full management access to all teams and projects. Can also manage         the organization's membership. * `owner` - Has unrestricted access to the organization, its data, and its         settings. Can add, modify, and delete projects and members, as well as         make billing and plan changes. * `admin` - Can edit global integrations, manage projects, and add/remove teams.         They automatically assume the Team Admin role for teams they join.         Note: This role can no longer be assigned in Business and Enterprise plans. Use `TeamRoles` instead.          */
    orgRole?: "billing" | "member" | "manager" | "owner" | "admin";
    /** The team and team-roles assigned to the member. Team roles can be either:         - `contributor` - Can view and act on issues. Depending on organization settings, they can also add team members.         - `admin` - Has full management access to their team's membership and projects. */
    teamRoles?: ({ [key: string]: unknown })[] | null;
    /** Whether or not to send an invite notification through email. Defaults to True. */
    sendInvite?: boolean;
    /** Whether or not to re-invite a user who has already been invited to the organization. Defaults to True. */
    reinvite?: boolean;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
  }) => Promise<{ externalUsers?: ({ externalId?: string; userId?: string; teamId?: string; id: string; provider: string; externalName: string; integrationId: string })[]; id: string; email: string; name: string; user?: { identities?: ({ id: string; name: string; organization: { slug: string; name: string }; provider: { id: string; name: string }; dateVerified: string; dateSynced: string })[]; avatar?: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; authenticators?: (unknown)[]; canReset2fa?: boolean; id: string; name: string; username: string; email: string; avatarUrl: string; isActive: boolean; isSuspended: boolean; hasPasswordAuth: boolean; isManaged: boolean; dateJoined: string; lastLogin: string | null; has2fa: boolean; lastActive: string | null; isSuperuser: boolean; isStaff: boolean; experiments: { [key: string]: unknown }; emails: ({ id: string; email: string; is_verified: boolean })[] }; orgRole: string; pending: boolean; expired: boolean; flags: { "idp:provisioned": boolean; "idp:role-restricted": boolean; "sso:linked": boolean; "sso:invalid": boolean; "member-limit:restricted": boolean; "partnership:restricted": boolean }; dateCreated: string; inviteStatus: string; inviterName: string | null }>;

  /**
   * Retrieve an organization member's details.  Response will be a pending invite if it has been approved by organization owners or managers but is waiting to be accepted by the invitee.
   */
  retrieveAnOrganizationMember: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the organization member. */
    member_id: string;
  }) => Promise<{ externalUsers?: ({ externalId?: string; userId?: string; teamId?: string; id: string; provider: string; externalName: string; integrationId: string })[]; role?: string; roleName?: string; id: string; email: string; name: string; user?: { identities?: ({ id: string; name: string; organization: { slug: string; name: string }; provider: { id: string; name: string }; dateVerified: string; dateSynced: string })[]; avatar?: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; authenticators?: (unknown)[]; canReset2fa?: boolean; id: string; name: string; username: string; email: string; avatarUrl: string; isActive: boolean; isSuspended: boolean; hasPasswordAuth: boolean; isManaged: boolean; dateJoined: string; lastLogin: string | null; has2fa: boolean; lastActive: string | null; isSuperuser: boolean; isStaff: boolean; experiments: { [key: string]: unknown }; emails: ({ id: string; email: string; is_verified: boolean })[] }; orgRole: string; pending: boolean; expired: boolean; flags: { "idp:provisioned": boolean; "idp:role-restricted": boolean; "sso:linked": boolean; "sso:invalid": boolean; "member-limit:restricted": boolean; "partnership:restricted": boolean }; dateCreated: string; inviteStatus: string; inviterName: string | null; teams: (string)[]; teamRoles: ({ teamSlug: string; role: string | null })[]; invite_link: string | null; isOnlyOwner: boolean; orgRoleList: ({ id: string; name: string; desc: string; scopes: (string)[]; allowed: boolean; isAllowed: boolean; isRetired: boolean; isTeamRolesAllowed: boolean; is_global: boolean; isGlobal: boolean; minimumTeamRole: string })[]; teamRoleList: ({ id: string; name: string; desc: string; scopes: (string)[]; allowed: boolean; isAllowed: boolean; isRetired: boolean; isTeamRolesAllowed: boolean; isMinimumRoleFor: string | null })[] }>;

  /**
   * Update a member's [organization-level](https://docs.sentry.io/organization/membership/#organization-level-roles) and [team-level](https://docs.sentry.io/organization/membership/#team-level-roles) roles.  Note that for changing organization-roles, this endpoint is restricted to [user auth tokens](https://docs.sentry.io/account/auth-tokens/#user-auth-tokens). Additionally, both the original and desired organization role must have the same or lower permissions than the role of the organization user making the request  For example, an organization Manager may change someone's role from Member to Manager, but not to Owner.
   */
  updateAnOrganizationMemberSRoles: (input: {
    /** The organization role of the member. The options are:  * `billing` - Can manage payment and compliance details. * `member` - Can view and act on events, as well as view most other data within the organization. * `manager` - Has full management access to all teams and projects. Can also manage         the organization's membership. * `owner` - Has unrestricted access to the organization, its data, and its         settings. Can add, modify, and delete projects and members, as well as         make billing and plan changes. * `admin` - Can edit global integrations, manage projects, and add/remove teams.         They automatically assume the Team Admin role for teams they join.         Note: This role can no longer be assigned in Business and Enterprise plans. Use `TeamRoles` instead.          */
    orgRole?: "billing" | "member" | "manager" | "owner" | "admin";
    /**  Configures the team role of the member. The two roles are: - `contributor` - Can view and act on issues. Depending on organization settings, they can also add team members. - `admin` - Has full management access to their team's membership and projects. ```json {     "teamRoles": [         {             "teamSlug": "ancient-gabelers",             "role": "admin"         },         {             "teamSlug": "powerful-abolitionist",             "role": "contributor"         }     ] } ```  */
    teamRoles?: ({ [key: string]: unknown })[] | null;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the member to update. */
    member_id: string;
  }) => Promise<{ externalUsers?: ({ externalId?: string; userId?: string; teamId?: string; id: string; provider: string; externalName: string; integrationId: string })[]; role?: string; roleName?: string; id: string; email: string; name: string; user?: { identities?: ({ id: string; name: string; organization: { slug: string; name: string }; provider: { id: string; name: string }; dateVerified: string; dateSynced: string })[]; avatar?: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; authenticators?: (unknown)[]; canReset2fa?: boolean; id: string; name: string; username: string; email: string; avatarUrl: string; isActive: boolean; isSuspended: boolean; hasPasswordAuth: boolean; isManaged: boolean; dateJoined: string; lastLogin: string | null; has2fa: boolean; lastActive: string | null; isSuperuser: boolean; isStaff: boolean; experiments: { [key: string]: unknown }; emails: ({ id: string; email: string; is_verified: boolean })[] }; orgRole: string; pending: boolean; expired: boolean; flags: { "idp:provisioned": boolean; "idp:role-restricted": boolean; "sso:linked": boolean; "sso:invalid": boolean; "member-limit:restricted": boolean; "partnership:restricted": boolean }; dateCreated: string; inviteStatus: string; inviterName: string | null; teams: (string)[]; teamRoles: ({ teamSlug: string; role: string | null })[]; invite_link: string | null; isOnlyOwner: boolean; orgRoleList: ({ id: string; name: string; desc: string; scopes: (string)[]; allowed: boolean; isAllowed: boolean; isRetired: boolean; isTeamRolesAllowed: boolean; is_global: boolean; isGlobal: boolean; minimumTeamRole: string })[]; teamRoleList: ({ id: string; name: string; desc: string; scopes: (string)[]; allowed: boolean; isAllowed: boolean; isRetired: boolean; isTeamRolesAllowed: boolean; isMinimumRoleFor: string | null })[] }>;

  /**
   * Remove an organization member.
   */
  deleteAnOrganizationMember: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the member to delete. */
    member_id: string;
  }) => Promise<undefined>;

  /**
   * This request can return various success codes depending on the context of the team: - **`201`**: The member has been successfully added. - **`202`**: The member needs permission to join the team and an access request has been generated. - **`204`**: The member is already on the team.  If the team is provisioned through an identity provider, the member cannot join the team through Sentry.  Note the permission scopes vary depending on the organization setting `"Open Membership"` and the type of authorization token. The following table outlines the accepted scopes. <table style="width: 100%;"> <thead>     <tr>     <th style="width: 33%;"></th>     <th colspan="2" style="text-align: center; font-weight: bold; width: 33%;">Open Membership</th>     </tr> </thead> <tbody>     <tr>     <td style="width: 34%;"></td>     <td style="text-align: center; font-weight: bold; width: 33%;">On</td>     <td style="text-align: center; font-weight: bold; width: 33%;">Off</td>     </tr>     <tr>     <td style="text-align: center; font-weight: bold; vertical-align: middle;"><a     href="https://docs.sentry.io/account/auth-tokens/#internal-integrations">Internal Integration Token</a></td>     <td style="text-align: left; width: 33%;">         <ul style="list-style-type: none; padding-left: 0;">         <li><strong style="color: #9c5f99;">&bull; org:read</strong></li>         </ul>     </td>     <td style="text-align: left; width: 33%;">         <ul style="list-style-type: none; padding-left: 0;">         <li><strong style="color: #9c5f99;">&bull; org:write</strong></li>         <li><strong style="color: #9c5f99;">&bull; team:write</strong></li>         </ul>     </td>     </tr>     <tr>     <td style="text-align: center; font-weight: bold; vertical-align: middle;"><a     href="https://docs.sentry.io/account/auth-tokens/#user-auth-tokens">User Auth Token</a></td>     <td style="text-align: left; width: 33%;">         <ul style="list-style-type: none; padding-left: 0;">         <li><strong style="color: #9c5f99;">&bull; org:read</strong></li>         </ul>     </td>     <td style="text-align: left; width: 33%;">         <ul style="list-style-type: none; padding-left: 0;">         <li><strong style="color: #9c5f99;">&bull; org:read*</strong></li>         <li><strong style="color: #9c5f99;">&bull; org:write</strong></li>         <li><strong style="color: #9c5f99;">&bull; org:read +</strong></li>         <li><strong style="color: #9c5f99;">&nbsp; &nbsp;team:write**</strong></li>         </ul>     </td>     </tr> </tbody> </table>   *Organization members are restricted to this scope. When sending a request, it will always return a 202 and request an invite to the team.   \*\*Team Admins must have both **`org:read`** and **`team:write`** scopes in their user authorization token to add members to their teams.
   */
  addAnOrganizationMemberToATeam: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the organization member to add to the team */
    member_id: string;
    /** The ID or slug of the team the resource belongs to. */
    team_id_or_slug: string;
  }) => Promise<{ id: string; slug: string; name: string; dateCreated: string | null; isMember: boolean; teamRole: string | null; flags: { [key: string]: unknown }; access: (string)[]; hasAccess: boolean; isPending: boolean; memberCount: number; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null } }>;

  /**
   * The relevant organization member must already be a part of the team.  Note that for organization admins, managers, and owners, they are automatically granted a minimum team role of `admin` on all teams they are part of. Read more about [team roles](https://docs.sentry.io/product/teams/roles/).
   */
  updateAnOrganizationMemberSTeamRole: (input: {
    /** The team-level role to switch to. Valid roles include:  * `contributor` - Contributors can view and act on events, as well as view most other data within the team's projects. * `admin` - Admin privileges on the team. They can create and remove projects, and can manage the team's memberships. */
    teamRole?: "contributor" | "admin";
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the organization member to change */
    member_id: string;
    /** The ID or slug of the team the resource belongs to. */
    team_id_or_slug: string;
  }) => Promise<{ isActive: boolean; teamRole: "contributor" | "admin" }>;

  /**
   * Delete an organization member from a team.  Note the permission scopes vary depending on the type of authorization token. The following table outlines the accepted scopes. <table style="width: 100%;">     <tr style="width: 50%;">         <td style="width: 50%; text-align: center; font-weight: bold; vertical-align: middle;"><a href="https://docs.sentry.io/api/auth/#auth-tokens">Org Auth Token</a></td>         <td style="width: 50%; text-align: left;">             <ul style="list-style-type: none; padding-left: 0;">                 <li><strong style="color: #9c5f99;">&bull; org:write</strong></li>                 <li><strong style="color: #9c5f99;">&bull; org:admin</strong></li>                 <li><strong style="color: #9c5f99;">&bull; team:admin</strong></li>             </ul>         </td>     </tr>     <tr style="width: 50%;">         <td style="width: 50%; text-align: center; font-weight: bold; vertical-align: middle;"><a href="https://docs.sentry.io/api/auth/#user-authentication-tokens">User Auth Token</a></td>         <td style="width: 50%; text-align: left;">             <ul style="list-style-type: none; padding-left: 0;">                 <li><strong style="color: #9c5f99;">&bull; org:read*</strong></li>                 <li><strong style="color: #9c5f99;">&bull; org:write</strong></li>                 <li><strong style="color: #9c5f99;">&bull; org:admin</strong></li>                 <li><strong style="color: #9c5f99;">&bull; team:admin</strong></li>                 <li><strong style="color: #9c5f99;">&bull; org:read + team:admin**</strong></li>             </ul>         </td>     </tr> </table>   \***`org:read`** can only be used to remove yourself from the teams you are a member of.   \*\*Team Admins must have both **`org:read`** and **`team:admin`** scopes in their user authorization token to delete members from their teams.
   */
  deleteAnOrganizationMemberFromATeam: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the organization member to delete from the team */
    member_id: string;
    /** The ID or slug of the team the resource belongs to. */
    team_id_or_slug: string;
  }) => Promise<{ id: string; slug: string; name: string; dateCreated: string | null; isMember: boolean; teamRole: string | null; flags: { [key: string]: unknown }; access: (string)[]; hasAccess: boolean; isPending: boolean; memberCount: number; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null } }>;

  /**
   * Lists monitors, including nested monitor environments. May be filtered to a project or environment.
   */
  retrieveMonitorsForAnOrganization: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The IDs of projects to filter by. `-1` means all available projects. For example, the following are valid parameters: - `/?project=1234&project=56789` - `/?project=-1`  */
    project?: (number)[];
    /** The name of environments to filter by. */
    environment?: (string)[];
    /** The owner of the monitor, in the format `user:id` or `team:id`. May be specified multiple times. */
    owner?: string;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
  }) => Promise<({ alertRule?: { targets: ({ targetIdentifier: number; targetType: string })[]; environment: string }; id: string; name: string; slug: string; status: string; isMuted: boolean; isUpserting: boolean; config: { schedule_type: "crontab" | "interval"; schedule: string | (number)[]; checkin_margin: number | null; max_runtime: number | null; timezone: string | null; failure_issue_threshold: number | null; recovery_threshold: number | null; alert_rule_id: number | null }; dateCreated: string; project: { stats?: unknown; transactionStats?: unknown; sessionStats?: unknown; id: string; slug: string; name: string; platform: string | null; dateCreated: string; isBookmarked: boolean; isMember: boolean; features: (string)[]; firstEvent: string | null; firstTransactionEvent: boolean; access: (string)[]; hasAccess: boolean; hasFeedbacks: boolean; hasFlags: boolean; hasMinifiedStackTrace: boolean; hasMonitors: boolean; hasNewFeedbacks: boolean; hasProfiles: boolean; hasReplays: boolean; hasSessions: boolean; hasInsightsHttp: boolean; hasInsightsDb: boolean; hasInsightsAssets: boolean; hasInsightsAppStart: boolean; hasInsightsScreenLoad: boolean; hasInsightsVitals: boolean; hasInsightsCaches: boolean; hasInsightsQueues: boolean; hasInsightsAgentMonitoring: boolean; hasInsightsMCP: boolean; hasLogs: boolean; hasTraceMetrics: boolean; isInternal: boolean; isPublic: boolean; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; color: string; status: string }; environments: { name: string; status: string; isMuted: boolean; dateCreated: string; lastCheckIn: string; nextCheckIn: string; nextCheckInLatest: string; activeIncident: { startingTimestamp: string; resolvingTimestamp: string; brokenNotice: { userNotifiedTimestamp: string; environmentMutedTimestamp: string } | null } | null }; owner: { type: "user" | "team"; id: string; name: string; email?: string } })[]>;

  /**
   * Create a new monitor.
   */
  createAMonitor: (input: {
    /** The project slug to associate the monitor to. */
    project: string;
    /** Name of the monitor. Used for notifications. If not set the slug will be derived from your monitor name. */
    name: string;
    /** The configuration for the monitor. */
    config: { schedule_type?: "crontab" | "interval"; schedule: unknown; checkin_margin?: number | null; max_runtime?: number | null; timezone?: "Africa/Abidjan" | "Africa/Accra" | "Africa/Addis_Ababa" | "Africa/Algiers" | "Africa/Asmara" | "Africa/Asmera" | "Africa/Bamako" | "Africa/Bangui" | "Africa/Banjul" | "Africa/Bissau" | "Africa/Blantyre" | "Africa/Brazzaville" | "Africa/Bujumbura" | "Africa/Cairo" | "Africa/Casablanca" | "Africa/Ceuta" | "Africa/Conakry" | "Africa/Dakar" | "Africa/Dar_es_Salaam" | "Africa/Djibouti" | "Africa/Douala" | "Africa/El_Aaiun" | "Africa/Freetown" | "Africa/Gaborone" | "Africa/Harare" | "Africa/Johannesburg" | "Africa/Juba" | "Africa/Kampala" | "Africa/Khartoum" | "Africa/Kigali" | "Africa/Kinshasa" | "Africa/Lagos" | "Africa/Libreville" | "Africa/Lome" | "Africa/Luanda" | "Africa/Lubumbashi" | "Africa/Lusaka" | "Africa/Malabo" | "Africa/Maputo" | "Africa/Maseru" | "Africa/Mbabane" | "Africa/Mogadishu" | "Africa/Monrovia" | "Africa/Nairobi" | "Africa/Ndjamena" | "Africa/Niamey" | "Africa/Nouakchott" | "Africa/Ouagadougou" | "Africa/Porto-Novo" | "Africa/Sao_Tome" | "Africa/Timbuktu" | "Africa/Tripoli" | "Africa/Tunis" | "Africa/Windhoek" | "America/Adak" | "America/Anchorage" | "America/Anguilla" | "America/Antigua" | "America/Araguaina" | "America/Argentina/Buenos_Aires" | "America/Argentina/Catamarca" | "America/Argentina/ComodRivadavia" | "America/Argentina/Cordoba" | "America/Argentina/Jujuy" | "America/Argentina/La_Rioja" | "America/Argentina/Mendoza" | "America/Argentina/Rio_Gallegos" | "America/Argentina/Salta" | "America/Argentina/San_Juan" | "America/Argentina/San_Luis" | "America/Argentina/Tucuman" | "America/Argentina/Ushuaia" | "America/Aruba" | "America/Asuncion" | "America/Atikokan" | "America/Atka" | "America/Bahia" | "America/Bahia_Banderas" | "America/Barbados" | "America/Belem" | "America/Belize" | "America/Blanc-Sablon" | "America/Boa_Vista" | "America/Bogota" | "America/Boise" | "America/Buenos_Aires" | "America/Cambridge_Bay" | "America/Campo_Grande" | "America/Cancun" | "America/Caracas" | "America/Catamarca" | "America/Cayenne" | "America/Cayman" | "America/Chicago" | "America/Chihuahua" | "America/Ciudad_Juarez" | "America/Coral_Harbour" | "America/Cordoba" | "America/Costa_Rica" | "America/Coyhaique" | "America/Creston" | "America/Cuiaba" | "America/Curacao" | "America/Danmarkshavn" | "America/Dawson" | "America/Dawson_Creek" | "America/Denver" | "America/Detroit" | "America/Dominica" | "America/Edmonton" | "America/Eirunepe" | "America/El_Salvador" | "America/Ensenada" | "America/Fort_Nelson" | "America/Fort_Wayne" | "America/Fortaleza" | "America/Glace_Bay" | "America/Godthab" | "America/Goose_Bay" | "America/Grand_Turk" | "America/Grenada" | "America/Guadeloupe" | "America/Guatemala" | "America/Guayaquil" | "America/Guyana" | "America/Halifax" | "America/Havana" | "America/Hermosillo" | "America/Indiana/Indianapolis" | "America/Indiana/Knox" | "America/Indiana/Marengo" | "America/Indiana/Petersburg" | "America/Indiana/Tell_City" | "America/Indiana/Vevay" | "America/Indiana/Vincennes" | "America/Indiana/Winamac" | "America/Indianapolis" | "America/Inuvik" | "America/Iqaluit" | "America/Jamaica" | "America/Jujuy" | "America/Juneau" | "America/Kentucky/Louisville" | "America/Kentucky/Monticello" | "America/Knox_IN" | "America/Kralendijk" | "America/La_Paz" | "America/Lima" | "America/Los_Angeles" | "America/Louisville" | "America/Lower_Princes" | "America/Maceio" | "America/Managua" | "America/Manaus" | "America/Marigot" | "America/Martinique" | "America/Matamoros" | "America/Mazatlan" | "America/Mendoza" | "America/Menominee" | "America/Merida" | "America/Metlakatla" | "America/Mexico_City" | "America/Miquelon" | "America/Moncton" | "America/Monterrey" | "America/Montevideo" | "America/Montreal" | "America/Montserrat" | "America/Nassau" | "America/New_York" | "America/Nipigon" | "America/Nome" | "America/Noronha" | "America/North_Dakota/Beulah" | "America/North_Dakota/Center" | "America/North_Dakota/New_Salem" | "America/Nuuk" | "America/Ojinaga" | "America/Panama" | "America/Pangnirtung" | "America/Paramaribo" | "America/Phoenix" | "America/Port-au-Prince" | "America/Port_of_Spain" | "America/Porto_Acre" | "America/Porto_Velho" | "America/Puerto_Rico" | "America/Punta_Arenas" | "America/Rainy_River" | "America/Rankin_Inlet" | "America/Recife" | "America/Regina" | "America/Resolute" | "America/Rio_Branco" | "America/Rosario" | "America/Santa_Isabel" | "America/Santarem" | "America/Santiago" | "America/Santo_Domingo" | "America/Sao_Paulo" | "America/Scoresbysund" | "America/Shiprock" | "America/Sitka" | "America/St_Barthelemy" | "America/St_Johns" | "America/St_Kitts" | "America/St_Lucia" | "America/St_Thomas" | "America/St_Vincent" | "America/Swift_Current" | "America/Tegucigalpa" | "America/Thule" | "America/Thunder_Bay" | "America/Tijuana" | "America/Toronto" | "America/Tortola" | "America/Vancouver" | "America/Virgin" | "America/Whitehorse" | "America/Winnipeg" | "America/Yakutat" | "America/Yellowknife" | "Antarctica/Casey" | "Antarctica/Davis" | "Antarctica/DumontDUrville" | "Antarctica/Macquarie" | "Antarctica/Mawson" | "Antarctica/McMurdo" | "Antarctica/Palmer" | "Antarctica/Rothera" | "Antarctica/South_Pole" | "Antarctica/Syowa" | "Antarctica/Troll" | "Antarctica/Vostok" | "Arctic/Longyearbyen" | "Asia/Aden" | "Asia/Almaty" | "Asia/Amman" | "Asia/Anadyr" | "Asia/Aqtau" | "Asia/Aqtobe" | "Asia/Ashgabat" | "Asia/Ashkhabad" | "Asia/Atyrau" | "Asia/Baghdad" | "Asia/Bahrain" | "Asia/Baku" | "Asia/Bangkok" | "Asia/Barnaul" | "Asia/Beirut" | "Asia/Bishkek" | "Asia/Brunei" | "Asia/Calcutta" | "Asia/Chita" | "Asia/Choibalsan" | "Asia/Chongqing" | "Asia/Chungking" | "Asia/Colombo" | "Asia/Dacca" | "Asia/Damascus" | "Asia/Dhaka" | "Asia/Dili" | "Asia/Dubai" | "Asia/Dushanbe" | "Asia/Famagusta" | "Asia/Gaza" | "Asia/Harbin" | "Asia/Hebron" | "Asia/Ho_Chi_Minh" | "Asia/Hong_Kong" | "Asia/Hovd" | "Asia/Irkutsk" | "Asia/Istanbul" | "Asia/Jakarta" | "Asia/Jayapura" | "Asia/Jerusalem" | "Asia/Kabul" | "Asia/Kamchatka" | "Asia/Karachi" | "Asia/Kashgar" | "Asia/Kathmandu" | "Asia/Katmandu" | "Asia/Khandyga" | "Asia/Kolkata" | "Asia/Krasnoyarsk" | "Asia/Kuala_Lumpur" | "Asia/Kuching" | "Asia/Kuwait" | "Asia/Macao" | "Asia/Macau" | "Asia/Magadan" | "Asia/Makassar" | "Asia/Manila" | "Asia/Muscat" | "Asia/Nicosia" | "Asia/Novokuznetsk" | "Asia/Novosibirsk" | "Asia/Omsk" | "Asia/Oral" | "Asia/Phnom_Penh" | "Asia/Pontianak" | "Asia/Pyongyang" | "Asia/Qatar" | "Asia/Qostanay" | "Asia/Qyzylorda" | "Asia/Rangoon" | "Asia/Riyadh" | "Asia/Saigon" | "Asia/Sakhalin" | "Asia/Samarkand" | "Asia/Seoul" | "Asia/Shanghai" | "Asia/Singapore" | "Asia/Srednekolymsk" | "Asia/Taipei" | "Asia/Tashkent" | "Asia/Tbilisi" | "Asia/Tehran" | "Asia/Tel_Aviv" | "Asia/Thimbu" | "Asia/Thimphu" | "Asia/Tokyo" | "Asia/Tomsk" | "Asia/Ujung_Pandang" | "Asia/Ulaanbaatar" | "Asia/Ulan_Bator" | "Asia/Urumqi" | "Asia/Ust-Nera" | "Asia/Vientiane" | "Asia/Vladivostok" | "Asia/Yakutsk" | "Asia/Yangon" | "Asia/Yekaterinburg" | "Asia/Yerevan" | "Atlantic/Azores" | "Atlantic/Bermuda" | "Atlantic/Canary" | "Atlantic/Cape_Verde" | "Atlantic/Faeroe" | "Atlantic/Faroe" | "Atlantic/Jan_Mayen" | "Atlantic/Madeira" | "Atlantic/Reykjavik" | "Atlantic/South_Georgia" | "Atlantic/St_Helena" | "Atlantic/Stanley" | "Australia/ACT" | "Australia/Adelaide" | "Australia/Brisbane" | "Australia/Broken_Hill" | "Australia/Canberra" | "Australia/Currie" | "Australia/Darwin" | "Australia/Eucla" | "Australia/Hobart" | "Australia/LHI" | "Australia/Lindeman" | "Australia/Lord_Howe" | "Australia/Melbourne" | "Australia/NSW" | "Australia/North" | "Australia/Perth" | "Australia/Queensland" | "Australia/South" | "Australia/Sydney" | "Australia/Tasmania" | "Australia/Victoria" | "Australia/West" | "Australia/Yancowinna" | "Brazil/Acre" | "Brazil/DeNoronha" | "Brazil/East" | "Brazil/West" | "CET" | "CST6CDT" | "Canada/Atlantic" | "Canada/Central" | "Canada/Eastern" | "Canada/Mountain" | "Canada/Newfoundland" | "Canada/Pacific" | "Canada/Saskatchewan" | "Canada/Yukon" | "Chile/Continental" | "Chile/EasterIsland" | "Cuba" | "EET" | "EST" | "EST5EDT" | "Egypt" | "Eire" | "Etc/GMT" | "Etc/GMT+0" | "Etc/GMT+1" | "Etc/GMT+10" | "Etc/GMT+11" | "Etc/GMT+12" | "Etc/GMT+2" | "Etc/GMT+3" | "Etc/GMT+4" | "Etc/GMT+5" | "Etc/GMT+6" | "Etc/GMT+7" | "Etc/GMT+8" | "Etc/GMT+9" | "Etc/GMT-0" | "Etc/GMT-1" | "Etc/GMT-10" | "Etc/GMT-11" | "Etc/GMT-12" | "Etc/GMT-13" | "Etc/GMT-14" | "Etc/GMT-2" | "Etc/GMT-3" | "Etc/GMT-4" | "Etc/GMT-5" | "Etc/GMT-6" | "Etc/GMT-7" | "Etc/GMT-8" | "Etc/GMT-9" | "Etc/GMT0" | "Etc/Greenwich" | "Etc/UCT" | "Etc/UTC" | "Etc/Universal" | "Etc/Zulu" | "Europe/Amsterdam" | "Europe/Andorra" | "Europe/Astrakhan" | "Europe/Athens" | "Europe/Belfast" | "Europe/Belgrade" | "Europe/Berlin" | "Europe/Bratislava" | "Europe/Brussels" | "Europe/Bucharest" | "Europe/Budapest" | "Europe/Busingen" | "Europe/Chisinau" | "Europe/Copenhagen" | "Europe/Dublin" | "Europe/Gibraltar" | "Europe/Guernsey" | "Europe/Helsinki" | "Europe/Isle_of_Man" | "Europe/Istanbul" | "Europe/Jersey" | "Europe/Kaliningrad" | "Europe/Kiev" | "Europe/Kirov" | "Europe/Kyiv" | "Europe/Lisbon" | "Europe/Ljubljana" | "Europe/London" | "Europe/Luxembourg" | "Europe/Madrid" | "Europe/Malta" | "Europe/Mariehamn" | "Europe/Minsk" | "Europe/Monaco" | "Europe/Moscow" | "Europe/Nicosia" | "Europe/Oslo" | "Europe/Paris" | "Europe/Podgorica" | "Europe/Prague" | "Europe/Riga" | "Europe/Rome" | "Europe/Samara" | "Europe/San_Marino" | "Europe/Sarajevo" | "Europe/Saratov" | "Europe/Simferopol" | "Europe/Skopje" | "Europe/Sofia" | "Europe/Stockholm" | "Europe/Tallinn" | "Europe/Tirane" | "Europe/Tiraspol" | "Europe/Ulyanovsk" | "Europe/Uzhgorod" | "Europe/Vaduz" | "Europe/Vatican" | "Europe/Vienna" | "Europe/Vilnius" | "Europe/Volgograd" | "Europe/Warsaw" | "Europe/Zagreb" | "Europe/Zaporozhye" | "Europe/Zurich" | "GB" | "GB-Eire" | "GMT" | "GMT+0" | "GMT-0" | "GMT0" | "Greenwich" | "HST" | "Hongkong" | "Iceland" | "Indian/Antananarivo" | "Indian/Chagos" | "Indian/Christmas" | "Indian/Cocos" | "Indian/Comoro" | "Indian/Kerguelen" | "Indian/Mahe" | "Indian/Maldives" | "Indian/Mauritius" | "Indian/Mayotte" | "Indian/Reunion" | "Iran" | "Israel" | "Jamaica" | "Japan" | "Kwajalein" | "Libya" | "MET" | "MST" | "MST7MDT" | "Mexico/BajaNorte" | "Mexico/BajaSur" | "Mexico/General" | "NZ" | "NZ-CHAT" | "Navajo" | "PRC" | "PST8PDT" | "Pacific/Apia" | "Pacific/Auckland" | "Pacific/Bougainville" | "Pacific/Chatham" | "Pacific/Chuuk" | "Pacific/Easter" | "Pacific/Efate" | "Pacific/Enderbury" | "Pacific/Fakaofo" | "Pacific/Fiji" | "Pacific/Funafuti" | "Pacific/Galapagos" | "Pacific/Gambier" | "Pacific/Guadalcanal" | "Pacific/Guam" | "Pacific/Honolulu" | "Pacific/Johnston" | "Pacific/Kanton" | "Pacific/Kiritimati" | "Pacific/Kosrae" | "Pacific/Kwajalein" | "Pacific/Majuro" | "Pacific/Marquesas" | "Pacific/Midway" | "Pacific/Nauru" | "Pacific/Niue" | "Pacific/Norfolk" | "Pacific/Noumea" | "Pacific/Pago_Pago" | "Pacific/Palau" | "Pacific/Pitcairn" | "Pacific/Pohnpei" | "Pacific/Ponape" | "Pacific/Port_Moresby" | "Pacific/Rarotonga" | "Pacific/Saipan" | "Pacific/Samoa" | "Pacific/Tahiti" | "Pacific/Tarawa" | "Pacific/Tongatapu" | "Pacific/Truk" | "Pacific/Wake" | "Pacific/Wallis" | "Pacific/Yap" | "Poland" | "Portugal" | "ROC" | "ROK" | "Singapore" | "Turkey" | "UCT" | "US/Alaska" | "US/Aleutian" | "US/Arizona" | "US/Central" | "US/East-Indiana" | "US/Eastern" | "US/Hawaii" | "US/Indiana-Starke" | "US/Michigan" | "US/Mountain" | "US/Pacific" | "US/Samoa" | "UTC" | "Universal" | "W-SU" | "WET" | "Zulu" | "localtime" | ""; failure_issue_threshold?: number | null; recovery_threshold?: number | null };
    /** Uniquely identifies your monitor within your organization. Changing this slug will require updates to any instrumented check-in calls. */
    slug?: string;
    /** Status of the monitor. Disabled monitors will not accept events and will not count towards the monitor quota.  * `active` * `disabled` */
    status?: "active" | "disabled";
    /** The ID of the team or user that owns the monitor. (eg. user:51 or team:6) */
    owner?: string | null;
    /** Disable creation of monitor incidents */
    is_muted?: boolean;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
  }) => Promise<{ alertRule?: { targets: ({ targetIdentifier: number; targetType: string })[]; environment: string }; id: string; name: string; slug: string; status: string; isMuted: boolean; isUpserting: boolean; config: { schedule_type: "crontab" | "interval"; schedule: string | (number)[]; checkin_margin: number | null; max_runtime: number | null; timezone: string | null; failure_issue_threshold: number | null; recovery_threshold: number | null; alert_rule_id: number | null }; dateCreated: string; project: { stats?: unknown; transactionStats?: unknown; sessionStats?: unknown; id: string; slug: string; name: string; platform: string | null; dateCreated: string; isBookmarked: boolean; isMember: boolean; features: (string)[]; firstEvent: string | null; firstTransactionEvent: boolean; access: (string)[]; hasAccess: boolean; hasFeedbacks: boolean; hasFlags: boolean; hasMinifiedStackTrace: boolean; hasMonitors: boolean; hasNewFeedbacks: boolean; hasProfiles: boolean; hasReplays: boolean; hasSessions: boolean; hasInsightsHttp: boolean; hasInsightsDb: boolean; hasInsightsAssets: boolean; hasInsightsAppStart: boolean; hasInsightsScreenLoad: boolean; hasInsightsVitals: boolean; hasInsightsCaches: boolean; hasInsightsQueues: boolean; hasInsightsAgentMonitoring: boolean; hasInsightsMCP: boolean; hasLogs: boolean; hasTraceMetrics: boolean; isInternal: boolean; isPublic: boolean; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; color: string; status: string }; environments: { name: string; status: string; isMuted: boolean; dateCreated: string; lastCheckIn: string; nextCheckIn: string; nextCheckInLatest: string; activeIncident: { startingTimestamp: string; resolvingTimestamp: string; brokenNotice: { userNotifiedTimestamp: string; environmentMutedTimestamp: string } | null } | null }; owner: { type: "user" | "team"; id: string; name: string; email?: string } }>;

  /**
   * Retrieves details for a monitor.
   */
  retrieveAMonitor: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the monitor. */
    monitor_id_or_slug: string;
    /** The name of environments to filter by. */
    environment?: (string)[];
  }) => Promise<{ alertRule?: { targets: ({ targetIdentifier: number; targetType: string })[]; environment: string }; id: string; name: string; slug: string; status: string; isMuted: boolean; isUpserting: boolean; config: { schedule_type: "crontab" | "interval"; schedule: string | (number)[]; checkin_margin: number | null; max_runtime: number | null; timezone: string | null; failure_issue_threshold: number | null; recovery_threshold: number | null; alert_rule_id: number | null }; dateCreated: string; project: { stats?: unknown; transactionStats?: unknown; sessionStats?: unknown; id: string; slug: string; name: string; platform: string | null; dateCreated: string; isBookmarked: boolean; isMember: boolean; features: (string)[]; firstEvent: string | null; firstTransactionEvent: boolean; access: (string)[]; hasAccess: boolean; hasFeedbacks: boolean; hasFlags: boolean; hasMinifiedStackTrace: boolean; hasMonitors: boolean; hasNewFeedbacks: boolean; hasProfiles: boolean; hasReplays: boolean; hasSessions: boolean; hasInsightsHttp: boolean; hasInsightsDb: boolean; hasInsightsAssets: boolean; hasInsightsAppStart: boolean; hasInsightsScreenLoad: boolean; hasInsightsVitals: boolean; hasInsightsCaches: boolean; hasInsightsQueues: boolean; hasInsightsAgentMonitoring: boolean; hasInsightsMCP: boolean; hasLogs: boolean; hasTraceMetrics: boolean; isInternal: boolean; isPublic: boolean; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; color: string; status: string }; environments: { name: string; status: string; isMuted: boolean; dateCreated: string; lastCheckIn: string; nextCheckIn: string; nextCheckInLatest: string; activeIncident: { startingTimestamp: string; resolvingTimestamp: string; brokenNotice: { userNotifiedTimestamp: string; environmentMutedTimestamp: string } | null } | null }; owner: { type: "user" | "team"; id: string; name: string; email?: string } }>;

  /**
   * Update a monitor.
   */
  updateAMonitor: (input: {
    /** The project slug to associate the monitor to. */
    project: string;
    /** Name of the monitor. Used for notifications. If not set the slug will be derived from your monitor name. */
    name: string;
    /** The configuration for the monitor. */
    config: { schedule_type?: "crontab" | "interval"; schedule: unknown; checkin_margin?: number | null; max_runtime?: number | null; timezone?: "Africa/Abidjan" | "Africa/Accra" | "Africa/Addis_Ababa" | "Africa/Algiers" | "Africa/Asmara" | "Africa/Asmera" | "Africa/Bamako" | "Africa/Bangui" | "Africa/Banjul" | "Africa/Bissau" | "Africa/Blantyre" | "Africa/Brazzaville" | "Africa/Bujumbura" | "Africa/Cairo" | "Africa/Casablanca" | "Africa/Ceuta" | "Africa/Conakry" | "Africa/Dakar" | "Africa/Dar_es_Salaam" | "Africa/Djibouti" | "Africa/Douala" | "Africa/El_Aaiun" | "Africa/Freetown" | "Africa/Gaborone" | "Africa/Harare" | "Africa/Johannesburg" | "Africa/Juba" | "Africa/Kampala" | "Africa/Khartoum" | "Africa/Kigali" | "Africa/Kinshasa" | "Africa/Lagos" | "Africa/Libreville" | "Africa/Lome" | "Africa/Luanda" | "Africa/Lubumbashi" | "Africa/Lusaka" | "Africa/Malabo" | "Africa/Maputo" | "Africa/Maseru" | "Africa/Mbabane" | "Africa/Mogadishu" | "Africa/Monrovia" | "Africa/Nairobi" | "Africa/Ndjamena" | "Africa/Niamey" | "Africa/Nouakchott" | "Africa/Ouagadougou" | "Africa/Porto-Novo" | "Africa/Sao_Tome" | "Africa/Timbuktu" | "Africa/Tripoli" | "Africa/Tunis" | "Africa/Windhoek" | "America/Adak" | "America/Anchorage" | "America/Anguilla" | "America/Antigua" | "America/Araguaina" | "America/Argentina/Buenos_Aires" | "America/Argentina/Catamarca" | "America/Argentina/ComodRivadavia" | "America/Argentina/Cordoba" | "America/Argentina/Jujuy" | "America/Argentina/La_Rioja" | "America/Argentina/Mendoza" | "America/Argentina/Rio_Gallegos" | "America/Argentina/Salta" | "America/Argentina/San_Juan" | "America/Argentina/San_Luis" | "America/Argentina/Tucuman" | "America/Argentina/Ushuaia" | "America/Aruba" | "America/Asuncion" | "America/Atikokan" | "America/Atka" | "America/Bahia" | "America/Bahia_Banderas" | "America/Barbados" | "America/Belem" | "America/Belize" | "America/Blanc-Sablon" | "America/Boa_Vista" | "America/Bogota" | "America/Boise" | "America/Buenos_Aires" | "America/Cambridge_Bay" | "America/Campo_Grande" | "America/Cancun" | "America/Caracas" | "America/Catamarca" | "America/Cayenne" | "America/Cayman" | "America/Chicago" | "America/Chihuahua" | "America/Ciudad_Juarez" | "America/Coral_Harbour" | "America/Cordoba" | "America/Costa_Rica" | "America/Coyhaique" | "America/Creston" | "America/Cuiaba" | "America/Curacao" | "America/Danmarkshavn" | "America/Dawson" | "America/Dawson_Creek" | "America/Denver" | "America/Detroit" | "America/Dominica" | "America/Edmonton" | "America/Eirunepe" | "America/El_Salvador" | "America/Ensenada" | "America/Fort_Nelson" | "America/Fort_Wayne" | "America/Fortaleza" | "America/Glace_Bay" | "America/Godthab" | "America/Goose_Bay" | "America/Grand_Turk" | "America/Grenada" | "America/Guadeloupe" | "America/Guatemala" | "America/Guayaquil" | "America/Guyana" | "America/Halifax" | "America/Havana" | "America/Hermosillo" | "America/Indiana/Indianapolis" | "America/Indiana/Knox" | "America/Indiana/Marengo" | "America/Indiana/Petersburg" | "America/Indiana/Tell_City" | "America/Indiana/Vevay" | "America/Indiana/Vincennes" | "America/Indiana/Winamac" | "America/Indianapolis" | "America/Inuvik" | "America/Iqaluit" | "America/Jamaica" | "America/Jujuy" | "America/Juneau" | "America/Kentucky/Louisville" | "America/Kentucky/Monticello" | "America/Knox_IN" | "America/Kralendijk" | "America/La_Paz" | "America/Lima" | "America/Los_Angeles" | "America/Louisville" | "America/Lower_Princes" | "America/Maceio" | "America/Managua" | "America/Manaus" | "America/Marigot" | "America/Martinique" | "America/Matamoros" | "America/Mazatlan" | "America/Mendoza" | "America/Menominee" | "America/Merida" | "America/Metlakatla" | "America/Mexico_City" | "America/Miquelon" | "America/Moncton" | "America/Monterrey" | "America/Montevideo" | "America/Montreal" | "America/Montserrat" | "America/Nassau" | "America/New_York" | "America/Nipigon" | "America/Nome" | "America/Noronha" | "America/North_Dakota/Beulah" | "America/North_Dakota/Center" | "America/North_Dakota/New_Salem" | "America/Nuuk" | "America/Ojinaga" | "America/Panama" | "America/Pangnirtung" | "America/Paramaribo" | "America/Phoenix" | "America/Port-au-Prince" | "America/Port_of_Spain" | "America/Porto_Acre" | "America/Porto_Velho" | "America/Puerto_Rico" | "America/Punta_Arenas" | "America/Rainy_River" | "America/Rankin_Inlet" | "America/Recife" | "America/Regina" | "America/Resolute" | "America/Rio_Branco" | "America/Rosario" | "America/Santa_Isabel" | "America/Santarem" | "America/Santiago" | "America/Santo_Domingo" | "America/Sao_Paulo" | "America/Scoresbysund" | "America/Shiprock" | "America/Sitka" | "America/St_Barthelemy" | "America/St_Johns" | "America/St_Kitts" | "America/St_Lucia" | "America/St_Thomas" | "America/St_Vincent" | "America/Swift_Current" | "America/Tegucigalpa" | "America/Thule" | "America/Thunder_Bay" | "America/Tijuana" | "America/Toronto" | "America/Tortola" | "America/Vancouver" | "America/Virgin" | "America/Whitehorse" | "America/Winnipeg" | "America/Yakutat" | "America/Yellowknife" | "Antarctica/Casey" | "Antarctica/Davis" | "Antarctica/DumontDUrville" | "Antarctica/Macquarie" | "Antarctica/Mawson" | "Antarctica/McMurdo" | "Antarctica/Palmer" | "Antarctica/Rothera" | "Antarctica/South_Pole" | "Antarctica/Syowa" | "Antarctica/Troll" | "Antarctica/Vostok" | "Arctic/Longyearbyen" | "Asia/Aden" | "Asia/Almaty" | "Asia/Amman" | "Asia/Anadyr" | "Asia/Aqtau" | "Asia/Aqtobe" | "Asia/Ashgabat" | "Asia/Ashkhabad" | "Asia/Atyrau" | "Asia/Baghdad" | "Asia/Bahrain" | "Asia/Baku" | "Asia/Bangkok" | "Asia/Barnaul" | "Asia/Beirut" | "Asia/Bishkek" | "Asia/Brunei" | "Asia/Calcutta" | "Asia/Chita" | "Asia/Choibalsan" | "Asia/Chongqing" | "Asia/Chungking" | "Asia/Colombo" | "Asia/Dacca" | "Asia/Damascus" | "Asia/Dhaka" | "Asia/Dili" | "Asia/Dubai" | "Asia/Dushanbe" | "Asia/Famagusta" | "Asia/Gaza" | "Asia/Harbin" | "Asia/Hebron" | "Asia/Ho_Chi_Minh" | "Asia/Hong_Kong" | "Asia/Hovd" | "Asia/Irkutsk" | "Asia/Istanbul" | "Asia/Jakarta" | "Asia/Jayapura" | "Asia/Jerusalem" | "Asia/Kabul" | "Asia/Kamchatka" | "Asia/Karachi" | "Asia/Kashgar" | "Asia/Kathmandu" | "Asia/Katmandu" | "Asia/Khandyga" | "Asia/Kolkata" | "Asia/Krasnoyarsk" | "Asia/Kuala_Lumpur" | "Asia/Kuching" | "Asia/Kuwait" | "Asia/Macao" | "Asia/Macau" | "Asia/Magadan" | "Asia/Makassar" | "Asia/Manila" | "Asia/Muscat" | "Asia/Nicosia" | "Asia/Novokuznetsk" | "Asia/Novosibirsk" | "Asia/Omsk" | "Asia/Oral" | "Asia/Phnom_Penh" | "Asia/Pontianak" | "Asia/Pyongyang" | "Asia/Qatar" | "Asia/Qostanay" | "Asia/Qyzylorda" | "Asia/Rangoon" | "Asia/Riyadh" | "Asia/Saigon" | "Asia/Sakhalin" | "Asia/Samarkand" | "Asia/Seoul" | "Asia/Shanghai" | "Asia/Singapore" | "Asia/Srednekolymsk" | "Asia/Taipei" | "Asia/Tashkent" | "Asia/Tbilisi" | "Asia/Tehran" | "Asia/Tel_Aviv" | "Asia/Thimbu" | "Asia/Thimphu" | "Asia/Tokyo" | "Asia/Tomsk" | "Asia/Ujung_Pandang" | "Asia/Ulaanbaatar" | "Asia/Ulan_Bator" | "Asia/Urumqi" | "Asia/Ust-Nera" | "Asia/Vientiane" | "Asia/Vladivostok" | "Asia/Yakutsk" | "Asia/Yangon" | "Asia/Yekaterinburg" | "Asia/Yerevan" | "Atlantic/Azores" | "Atlantic/Bermuda" | "Atlantic/Canary" | "Atlantic/Cape_Verde" | "Atlantic/Faeroe" | "Atlantic/Faroe" | "Atlantic/Jan_Mayen" | "Atlantic/Madeira" | "Atlantic/Reykjavik" | "Atlantic/South_Georgia" | "Atlantic/St_Helena" | "Atlantic/Stanley" | "Australia/ACT" | "Australia/Adelaide" | "Australia/Brisbane" | "Australia/Broken_Hill" | "Australia/Canberra" | "Australia/Currie" | "Australia/Darwin" | "Australia/Eucla" | "Australia/Hobart" | "Australia/LHI" | "Australia/Lindeman" | "Australia/Lord_Howe" | "Australia/Melbourne" | "Australia/NSW" | "Australia/North" | "Australia/Perth" | "Australia/Queensland" | "Australia/South" | "Australia/Sydney" | "Australia/Tasmania" | "Australia/Victoria" | "Australia/West" | "Australia/Yancowinna" | "Brazil/Acre" | "Brazil/DeNoronha" | "Brazil/East" | "Brazil/West" | "CET" | "CST6CDT" | "Canada/Atlantic" | "Canada/Central" | "Canada/Eastern" | "Canada/Mountain" | "Canada/Newfoundland" | "Canada/Pacific" | "Canada/Saskatchewan" | "Canada/Yukon" | "Chile/Continental" | "Chile/EasterIsland" | "Cuba" | "EET" | "EST" | "EST5EDT" | "Egypt" | "Eire" | "Etc/GMT" | "Etc/GMT+0" | "Etc/GMT+1" | "Etc/GMT+10" | "Etc/GMT+11" | "Etc/GMT+12" | "Etc/GMT+2" | "Etc/GMT+3" | "Etc/GMT+4" | "Etc/GMT+5" | "Etc/GMT+6" | "Etc/GMT+7" | "Etc/GMT+8" | "Etc/GMT+9" | "Etc/GMT-0" | "Etc/GMT-1" | "Etc/GMT-10" | "Etc/GMT-11" | "Etc/GMT-12" | "Etc/GMT-13" | "Etc/GMT-14" | "Etc/GMT-2" | "Etc/GMT-3" | "Etc/GMT-4" | "Etc/GMT-5" | "Etc/GMT-6" | "Etc/GMT-7" | "Etc/GMT-8" | "Etc/GMT-9" | "Etc/GMT0" | "Etc/Greenwich" | "Etc/UCT" | "Etc/UTC" | "Etc/Universal" | "Etc/Zulu" | "Europe/Amsterdam" | "Europe/Andorra" | "Europe/Astrakhan" | "Europe/Athens" | "Europe/Belfast" | "Europe/Belgrade" | "Europe/Berlin" | "Europe/Bratislava" | "Europe/Brussels" | "Europe/Bucharest" | "Europe/Budapest" | "Europe/Busingen" | "Europe/Chisinau" | "Europe/Copenhagen" | "Europe/Dublin" | "Europe/Gibraltar" | "Europe/Guernsey" | "Europe/Helsinki" | "Europe/Isle_of_Man" | "Europe/Istanbul" | "Europe/Jersey" | "Europe/Kaliningrad" | "Europe/Kiev" | "Europe/Kirov" | "Europe/Kyiv" | "Europe/Lisbon" | "Europe/Ljubljana" | "Europe/London" | "Europe/Luxembourg" | "Europe/Madrid" | "Europe/Malta" | "Europe/Mariehamn" | "Europe/Minsk" | "Europe/Monaco" | "Europe/Moscow" | "Europe/Nicosia" | "Europe/Oslo" | "Europe/Paris" | "Europe/Podgorica" | "Europe/Prague" | "Europe/Riga" | "Europe/Rome" | "Europe/Samara" | "Europe/San_Marino" | "Europe/Sarajevo" | "Europe/Saratov" | "Europe/Simferopol" | "Europe/Skopje" | "Europe/Sofia" | "Europe/Stockholm" | "Europe/Tallinn" | "Europe/Tirane" | "Europe/Tiraspol" | "Europe/Ulyanovsk" | "Europe/Uzhgorod" | "Europe/Vaduz" | "Europe/Vatican" | "Europe/Vienna" | "Europe/Vilnius" | "Europe/Volgograd" | "Europe/Warsaw" | "Europe/Zagreb" | "Europe/Zaporozhye" | "Europe/Zurich" | "GB" | "GB-Eire" | "GMT" | "GMT+0" | "GMT-0" | "GMT0" | "Greenwich" | "HST" | "Hongkong" | "Iceland" | "Indian/Antananarivo" | "Indian/Chagos" | "Indian/Christmas" | "Indian/Cocos" | "Indian/Comoro" | "Indian/Kerguelen" | "Indian/Mahe" | "Indian/Maldives" | "Indian/Mauritius" | "Indian/Mayotte" | "Indian/Reunion" | "Iran" | "Israel" | "Jamaica" | "Japan" | "Kwajalein" | "Libya" | "MET" | "MST" | "MST7MDT" | "Mexico/BajaNorte" | "Mexico/BajaSur" | "Mexico/General" | "NZ" | "NZ-CHAT" | "Navajo" | "PRC" | "PST8PDT" | "Pacific/Apia" | "Pacific/Auckland" | "Pacific/Bougainville" | "Pacific/Chatham" | "Pacific/Chuuk" | "Pacific/Easter" | "Pacific/Efate" | "Pacific/Enderbury" | "Pacific/Fakaofo" | "Pacific/Fiji" | "Pacific/Funafuti" | "Pacific/Galapagos" | "Pacific/Gambier" | "Pacific/Guadalcanal" | "Pacific/Guam" | "Pacific/Honolulu" | "Pacific/Johnston" | "Pacific/Kanton" | "Pacific/Kiritimati" | "Pacific/Kosrae" | "Pacific/Kwajalein" | "Pacific/Majuro" | "Pacific/Marquesas" | "Pacific/Midway" | "Pacific/Nauru" | "Pacific/Niue" | "Pacific/Norfolk" | "Pacific/Noumea" | "Pacific/Pago_Pago" | "Pacific/Palau" | "Pacific/Pitcairn" | "Pacific/Pohnpei" | "Pacific/Ponape" | "Pacific/Port_Moresby" | "Pacific/Rarotonga" | "Pacific/Saipan" | "Pacific/Samoa" | "Pacific/Tahiti" | "Pacific/Tarawa" | "Pacific/Tongatapu" | "Pacific/Truk" | "Pacific/Wake" | "Pacific/Wallis" | "Pacific/Yap" | "Poland" | "Portugal" | "ROC" | "ROK" | "Singapore" | "Turkey" | "UCT" | "US/Alaska" | "US/Aleutian" | "US/Arizona" | "US/Central" | "US/East-Indiana" | "US/Eastern" | "US/Hawaii" | "US/Indiana-Starke" | "US/Michigan" | "US/Mountain" | "US/Pacific" | "US/Samoa" | "UTC" | "Universal" | "W-SU" | "WET" | "Zulu" | "localtime" | ""; failure_issue_threshold?: number | null; recovery_threshold?: number | null };
    /** Uniquely identifies your monitor within your organization. Changing this slug will require updates to any instrumented check-in calls. */
    slug?: string;
    /** Status of the monitor. Disabled monitors will not accept events and will not count towards the monitor quota.  * `active` * `disabled` */
    status?: "active" | "disabled";
    /** The ID of the team or user that owns the monitor. (eg. user:51 or team:6) */
    owner?: string | null;
    /** Disable creation of monitor incidents */
    is_muted?: boolean;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the monitor. */
    monitor_id_or_slug: string;
  }) => Promise<{ alertRule?: { targets: ({ targetIdentifier: number; targetType: string })[]; environment: string }; id: string; name: string; slug: string; status: string; isMuted: boolean; isUpserting: boolean; config: { schedule_type: "crontab" | "interval"; schedule: string | (number)[]; checkin_margin: number | null; max_runtime: number | null; timezone: string | null; failure_issue_threshold: number | null; recovery_threshold: number | null; alert_rule_id: number | null }; dateCreated: string; project: { stats?: unknown; transactionStats?: unknown; sessionStats?: unknown; id: string; slug: string; name: string; platform: string | null; dateCreated: string; isBookmarked: boolean; isMember: boolean; features: (string)[]; firstEvent: string | null; firstTransactionEvent: boolean; access: (string)[]; hasAccess: boolean; hasFeedbacks: boolean; hasFlags: boolean; hasMinifiedStackTrace: boolean; hasMonitors: boolean; hasNewFeedbacks: boolean; hasProfiles: boolean; hasReplays: boolean; hasSessions: boolean; hasInsightsHttp: boolean; hasInsightsDb: boolean; hasInsightsAssets: boolean; hasInsightsAppStart: boolean; hasInsightsScreenLoad: boolean; hasInsightsVitals: boolean; hasInsightsCaches: boolean; hasInsightsQueues: boolean; hasInsightsAgentMonitoring: boolean; hasInsightsMCP: boolean; hasLogs: boolean; hasTraceMetrics: boolean; isInternal: boolean; isPublic: boolean; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; color: string; status: string }; environments: { name: string; status: string; isMuted: boolean; dateCreated: string; lastCheckIn: string; nextCheckIn: string; nextCheckInLatest: string; activeIncident: { startingTimestamp: string; resolvingTimestamp: string; brokenNotice: { userNotifiedTimestamp: string; environmentMutedTimestamp: string } | null } | null }; owner: { type: "user" | "team"; id: string; name: string; email?: string } }>;

  /**
   * Delete a monitor or monitor environments.
   */
  deleteAMonitorOrMonitorEnvironments: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the monitor. */
    monitor_id_or_slug: string;
    /** The name of environments to filter by. */
    environment?: (string)[];
  }) => Promise<undefined>;

  /**
   * Retrieve a list of check-ins for a monitor
   */
  retrieveCheckInsForAMonitor: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the monitor. */
    monitor_id_or_slug: string;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
  }) => Promise<({ groups?: (string)[]; id: string; environment: string; status: string; duration: number | null; dateCreated: string; dateAdded: string; dateUpdated: string; dateInProgress: string | null; dateClock: string; expectedTime: string; monitorConfig: { schedule_type: "crontab" | "interval"; schedule: string | (number)[]; checkin_margin: number | null; max_runtime: number | null; timezone: string | null; failure_issue_threshold: number | null; recovery_threshold: number | null; alert_rule_id: number | null } })[]>;

  /**
   * Returns all Spike Protection Notification Actions for an organization.  Notification Actions notify a set of members when an action has been triggered through a notification service such as Slack or Sentry. For example, organization owners and managers can receive an email when a spike occurs.  You can use either the `project` or `projectSlug` query parameter to filter for certain projects. Note that if both are present, `projectSlug` takes priority.
   */
  listSpikeProtectionNotifications: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The IDs of projects to filter by. `-1` means all available projects. For example, the following are valid parameters: - `/?project=1234&project=56789` - `/?project=-1`  */
    project?: (number)[];
    /** The project slugs to filter by. Use `$all` to include all available projects. For example, the following are valid parameters: - `/?projectSlug=$all` - `/?projectSlug=android&projectSlug=javascript-react`  */
    project_id_or_slug?: (string)[];
    /** Type of the trigger that causes the notification. The only supported value right now is: `spike-protection` */
    triggerType?: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Creates a new Notification Action for Spike Protection.  Notification Actions notify a set of members when an action has been triggered through a notification service such as Slack or Sentry. For example, organization owners and managers can receive an email when a spike occurs.
   */
  createASpikeProtectionNotificationAction: (input: {
    /** Type of the trigger that causes the notification. The only supported trigger right now is: `spike-protection`. */
    trigger_type: string;
    /** Service that is used for sending the notification. - `email` - `slack` - `sentry_notification` - `pagerduty` - `opsgenie`  */
    service_type: string;
    /** ID of the integration used as the notification service. See [List Integrations](https://docs.sentry.io/api/integrations/list-an-organizations-available-integrations/) to retrieve a full list of integrations.  Required if **service_type** is `slack`, `pagerduty` or `opsgenie`.  */
    integration_id?: number;
    /** ID of the notification target, like a Slack channel ID.  Required if **service_type** is `slack` or `opsgenie`.  */
    target_identifier?: string;
    /** Name of the notification target, like a Slack channel name.  Required if **service_type** is `slack` or `opsgenie`.  */
    target_display?: string;
    /** List of projects slugs that the Notification Action is created for. */
    projects?: (string)[];
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Returns a serialized Spike Protection Notification Action object.  Notification Actions notify a set of members when an action has been triggered through a notification service such as Slack or Sentry. For example, organization owners and managers can receive an email when a spike occurs.
   */
  retrieveASpikeProtectionNotificationAction: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** ID of the notification action to retrieve */
    action_id: number;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Updates a Spike Protection Notification Action.  Notification Actions notify a set of members when an action has been triggered through a notification service such as Slack or Sentry. For example, organization owners and managers can receive an email when a spike occurs.
   */
  updateASpikeProtectionNotificationAction: (input: {
    /** Type of the trigger that causes the notification. The only supported trigger right now is: `spike-protection`. */
    trigger_type: string;
    /** Service that is used for sending the notification. - `email` - `slack` - `sentry_notification` - `pagerduty` - `opsgenie`  */
    service_type: string;
    /** ID of the integration used as the notification service. See [List Integrations](https://docs.sentry.io/api/integrations/list-an-organizations-available-integrations/) to retrieve a full list of integrations.  Required if **service_type** is `slack`, `pagerduty` or `opsgenie`.  */
    integration_id?: number;
    /** ID of the notification target, like a Slack channel ID.  Required if **service_type** is `slack` or `opsgenie`.  */
    target_identifier?: string;
    /** Name of the notification target, like a Slack channel name.  Required if **service_type** is `slack` or `opsgenie`.  */
    target_display?: string;
    /** List of projects slugs that the Notification Action is created for. */
    projects?: (string)[];
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** ID of the notification action to retrieve */
    action_id: number;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Deletes a Spike Protection Notification Action.  Notification Actions notify a set of members when an action has been triggered through a notification service such as Slack or Sentry. For example, organization owners and managers can receive an email when a spike occurs.
   */
  deleteASpikeProtectionNotificationAction: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** ID of the notification action to retrieve */
    action_id: number;
  }) => Promise<undefined>;

  /**
   * Retrieve install info for a given artifact.  Returns distribution and installation details for a specific preprod artifact, including whether the artifact is installable, the install URL, download count, and iOS-specific code signing information.
   */
  retrieveInstallInfoForAGivenArtifact: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the build artifact. */
    artifact_id: string;
  }) => Promise<{ buildId: string; state: string; appInfo: { appId: string | null; name: string | null; version: string | null; buildNumber: number | null; artifactType: string | null; dateAdded: string | null; dateBuilt: string | null }; gitInfo: { headSha: string | null; baseSha: string | null; provider: string | null; headRepoName: string | null; baseRepoName: string | null; headRef: string | null; baseRef: string | null; prNumber: number | null } | null; platform: string | null; projectId: string; projectSlug: string; buildConfiguration: string | null; isInstallable: boolean; installUrl: string | null; installUrlExpiresAt: string | null; downloadCount: number; releaseNotes: string | null; installGroups: (string)[] | null; isCodeSignatureValid: boolean | null; profileName: string | null; codesigningType: string | null }>;

  /**
   * Retrieve size analysis results for a given artifact.  Returns size metrics including download size, install size, and optional insights. When a base artifact exists (either from commit comparison or via the `baseArtifactId` parameter), comparison data showing size differences is included.  The response `state` field indicates the analysis status: - `PENDING`: Analysis has not started yet. - `PROCESSING`: Analysis is currently running. - `FAILED` / `NOT_RAN`: Analysis did not complete; `errorCode` and `errorMessage` are included. - `COMPLETED`: Analysis finished successfully with full size data.
   */
  retrieveSizeAnalysisResultsForAGivenArtifact: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the build artifact. */
    artifact_id: string;
    /** Optional ID of the base artifact to compare against. If not provided, uses the default base head artifact. */
    baseArtifactId?: string;
  }) => Promise<{ buildId: string; state: string; appInfo: { appId: string | null; name: string | null; version: string | null; buildNumber: number | null; artifactType: string | null; dateAdded: string | null; dateBuilt: string | null }; gitInfo: { headSha: string | null; baseSha: string | null; provider: string | null; headRepoName: string | null; baseRepoName: string | null; headRef: string | null; baseRef: string | null; prNumber: number | null } | null; errorCode: string | null; errorMessage: string | null; downloadSize: number | null; installSize: number | null; analysisDuration: number | null; analysisVersion: string | null; baseBuildId: string | null; baseAppInfo: { appId: string | null; name: string | null; version: string | null; buildNumber: number | null; artifactType: string | null; dateAdded: string | null; dateBuilt: string | null } | null; insights: { [key: string]: unknown } | null; appComponents: ({ componentType: string; name: string; appId: string; path: string; downloadSize: number; installSize: number })[] | null; comparisons: ({ metricsArtifactType: string; identifier: string | null; state: string; errorCode: string | null; errorMessage: string | null; sizeMetricDiff: { metricsArtifactType: string; identifier: string | null; headInstallSize: number; headDownloadSize: number; baseInstallSize: number; baseDownloadSize: number } | null; diffItems: ({ sizeDiff: number; headSize: number | null; baseSize: number | null; path: string; itemType: string | null; type: string; diffItems: (unknown)[] | null })[] | null; insightDiffItems: ({ insightType: string; status: string; totalSavingsChange: number; fileDiffs: ({ sizeDiff: number; headSize: number | null; baseSize: number | null; path: string; itemType: string | null; type: string; diffItems: (unknown)[] | null })[]; groupDiffs: ({ sizeDiff: number; headSize: number | null; baseSize: number | null; path: string; itemType: string | null; type: string; diffItems: (unknown)[] | null })[] })[] | null })[] | null }>;

  /**
   * Retrieve full details for a snapshot, including categorized image lists and comparison status.  When a comparison exists, images are categorized into `changed`, `added`, `removed`, `renamed`, `unchanged`, `errored`, and `skipped` lists with counts. Without a comparison, only the `images` list is populated.  Use `compact_metadata=1` to strip image objects down to `display_name`, `image_file_name`, `group`, and `description` only.  This endpoint requires a bearer token with `project:read` access.
   */
  retrieveSnapshotDetails: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the snapshot. */
    snapshot_id: string;
    /** Set to '1' or 'true' to strip image metadata to display_name, image_file_name, group, and description only. */
    compact_metadata?: string;
  }) => Promise<{ head_artifact_id?: string; base_artifact_id?: string | null; project_id?: string; comparison_type?: string; state?: string; vcs_info?: { head_sha?: string | null; base_sha?: string | null; provider?: string | null; head_repo_name?: string | null; base_repo_name?: string | null; head_ref?: string | null; base_ref?: string | null; pr_number?: number | null }; app_id?: string | null; is_selective?: boolean; images?: ({ key?: string; display_name?: string | null; group?: string | null; image_file_name?: string; width?: number; height?: number })[]; image_count?: number; added?: ({ key?: string; display_name?: string | null; group?: string | null; image_file_name?: string; width?: number; height?: number })[]; added_count?: number; removed?: ({ key?: string; display_name?: string | null; group?: string | null; image_file_name?: string; width?: number; height?: number })[]; removed_count?: number; renamed?: ({ base_image?: { key?: string; display_name?: string | null; group?: string | null; image_file_name?: string; width?: number; height?: number }; head_image?: { key?: string; display_name?: string | null; group?: string | null; image_file_name?: string; width?: number; height?: number }; diff_image_key?: string | null; diff?: number | null })[]; renamed_count?: number; changed?: ({ base_image?: { key?: string; display_name?: string | null; group?: string | null; image_file_name?: string; width?: number; height?: number }; head_image?: { key?: string; display_name?: string | null; group?: string | null; image_file_name?: string; width?: number; height?: number }; diff_image_key?: string | null; diff?: number | null })[]; changed_count?: number; unchanged?: ({ key?: string; display_name?: string | null; group?: string | null; image_file_name?: string; width?: number; height?: number })[]; unchanged_count?: number; errored?: ({ base_image?: { key?: string; display_name?: string | null; group?: string | null; image_file_name?: string; width?: number; height?: number }; head_image?: { key?: string; display_name?: string | null; group?: string | null; image_file_name?: string; width?: number; height?: number }; diff_image_key?: string | null; diff?: number | null })[]; errored_count?: number; skipped?: ({ key?: string; display_name?: string | null; group?: string | null; image_file_name?: string; width?: number; height?: number })[]; skipped_count?: number; diff_threshold?: number | null; comparison_state?: string | null; approval_status?: string | null; comparison_error_message?: string | null; approvers?: ({ id?: string | null; name?: string | null; email?: string | null; username?: string | null; avatar_url?: string | null; approved_at?: string | null; source?: "sentry" | "github" })[] }>;

  /**
   * Delete a snapshot and all associated data (images, comparisons, metrics).  This is a permanent, irreversible operation. The snapshot and its images will no longer be accessible after deletion.  This endpoint requires a bearer token with `project:write` access.
   */
  deleteASnapshot: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the snapshot to delete. */
    snapshot_id: string;
  }) => Promise<undefined>;

  /**
   * Download all images in a snapshot as a ZIP archive.  The response is a streaming `application/zip` file. Images that share the same content hash are deduplicated during fetch but written under their original filenames in the archive.  This endpoint requires a bearer token with `project:read` access.
   */
  downloadSnapshotImagesAsZip: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the snapshot to download. */
    snapshot_id: string;
  }) => Promise<undefined>;

  /**
   * Retrieve detailed information for a single image within a snapshot.  The `image_identifier` can be either the image filename or its content hash. The response includes head and base image metadata, comparison status, diff image URL, diff percentage, and previous filename for renames.  This endpoint uses a flat response format with nullable fields designed for LLM/MCP consumers.  This endpoint requires a bearer token with `project:read` access.
   */
  retrieveSnapshotImageDetail: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the snapshot. */
    snapshot_id: string;
    /** The image filename or content hash. */
    image_identifier: string;
  }) => Promise<{ image_file_name?: string; comparison_status?: string | null; head_image?: { content_hash?: string; display_name?: string | null; group?: string | null; image_file_name?: string; width?: number; height?: number; diff_threshold?: number | null; description?: string | null; tags?: { [key: string]: string | undefined } | null; image_url?: string } | null; base_image?: { content_hash?: string; display_name?: string | null; group?: string | null; image_file_name?: string; width?: number; height?: number; diff_threshold?: number | null; description?: string | null; tags?: { [key: string]: string | undefined } | null; image_url?: string } | null; diff_image_url?: string | null; diff_percentage?: number | null; previous_image_file_name?: string | null }>;

  /**
   * Retrieve the most recent base snapshot for a given app.  A base snapshot is one uploaded without a `base_sha` (i.e., a snapshot from a base branch like `main`). Use the optional `branch` and `project` parameters to narrow the search.  The response includes the full image list with download URLs. Use `compact_metadata=1` to reduce image metadata.  This endpoint requires a bearer token with `project:read` access.
   */
  retrieveLatestBaseSnapshot: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** App identifier to match. */
    app_id: string;
    /** Git branch name to filter on. */
    branch?: string;
    /** Project ID to scope the lookup. */
    project?: number;
    /** Set to '1' or 'true' to strip image metadata to display_name, image_file_name, group, description, and image_url only. */
    compact_metadata?: string;
  }) => Promise<{ head_artifact_id?: string; project_id?: string; project_slug?: string; app_id?: string | null; image_count?: number; images?: ({ key?: string; display_name?: string | null; group?: string | null; image_file_name?: string; width?: number; height?: number; image_url?: string })[]; diff_threshold?: number | null; date_added?: string; vcs_info?: { head_sha?: string | null; base_sha?: string | null; head_ref?: string | null; base_ref?: string | null; head_repo_name?: string | null; pr_number?: number | null } }>;

  /**
   * Retrieves repository data for a given owner.
   */
  retrievesListOfRepositoriesForAGivenOwner: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The owner of the repository. */
    owner: string;
    /** The number of results to return. If not specified, defaults to 20. */
    limit?: number;
    /** Whether to get the previous or next page from paginated results. Use `next` for forward pagination after the cursor or `prev` for backward pagination before the cursor. If not specified, defaults to `next`. If no cursor is provided, the cursor is the beginning of the result set. */
    navigation?: string;
    /** The cursor pointing to a specific position in the result set to start the query from. Results after the cursor will be returned if used with `next` or before the cursor if used with `prev` for `navigation`. */
    cursor?: string;
    /** The term substring to filter name strings by using the `contains` operator. */
    term?: string;
  }) => Promise<{ results: ({ name: string; updatedAt: string; latestCommitAt: string; defaultBranch: string })[]; pageInfo: { endCursor: string | null; startCursor: string | null; hasPreviousPage: boolean; hasNextPage: boolean }; totalCount: number }>;

  /**
   * Gets syncing status for repositories for an integrated organization.
   */
  getsSyncingStatusForRepositoriesForAnIntegratedOrg: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The owner of the repository. */
    owner: string;
  }) => Promise<{ isSyncing: boolean }>;

  /**
   * Syncs repositories for an integrated organization with GitHub.
   */
  syncsRepositoriesFromAnIntegratedOrgWithGitHub: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The owner of the repository. */
    owner: string;
  }) => Promise<{ isSyncing: boolean }>;

  /**
   * Retrieves a paginated list of repository tokens for a given owner.
   */
  retrievesAPaginatedListOfRepositoryTokensForAGivenOwner: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The owner of the repository. */
    owner: string;
    /** The number of results to return. If not specified, defaults to 20. */
    limit?: number;
    /** Whether to get the previous or next page from paginated results. Use `next` for forward pagination after the cursor or `prev` for backward pagination before the cursor. If not specified, defaults to `next`. If no cursor is provided, the cursor is the beginning of the result set. */
    navigation?: string;
    /** The cursor pointing to a specific position in the result set to start the query from. Results after the cursor will be returned if used with `next` or before the cursor if used with `prev` for `navigation`. */
    cursor?: string;
    /** The property to sort results by. If not specified, the default is `COMMIT_DATE` in descending order. Use `-`         for descending order.  Available fields are: - `NAME` - `COMMIT_DATE`          */
    sortBy?: string;
  }) => Promise<{ results: ({ name: string; token: string })[]; pageInfo: { endCursor: string | null; startCursor: string | null; hasPreviousPage: boolean; hasNextPage: boolean }; totalCount: number }>;

  /**
   * Retrieves repository data for a single repository.
   */
  retrievesASingleRepositoryForAGivenOwner: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The owner of the repository. */
    owner: string;
    /** The name of the repository. */
    repository: string;
  }) => Promise<{ uploadToken: string | null; testAnalyticsEnabled: boolean }>;

  /**
   * Retrieves branch data for a given owner and repository.
   */
  retrievesListOfBranchesForAGivenOwnerAndRepository: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The owner of the repository. */
    owner: string;
    /** The name of the repository. */
    repository: string;
    /** The number of results to return. If not specified, defaults to 20. */
    limit?: number;
    /** Whether to get the previous or next page from paginated results. Use `next` for forward pagination after the cursor or `prev` for backward pagination before the cursor. If not specified, defaults to `next`. If no cursor is provided, the cursor is the beginning of the result set. */
    navigation?: string;
    /** The cursor pointing to a specific position in the result set to start the query from. Results after the cursor will be returned if used with `next` or before the cursor if used with `prev` for `navigation`. */
    cursor?: string;
    /** The term substring to filter name strings by using the `contains` operator. */
    term?: string;
  }) => Promise<{ defaultBranch: string; results: ({ name: string })[]; pageInfo: { endCursor: string | null; startCursor: string | null; hasPreviousPage: boolean; hasNextPage: boolean }; totalCount: number }>;

  /**
   * Retrieves the list of test results for a given repository and owner. Also accepts a number of query parameters to filter the results.
   */
  retrievePaginatedListOfTestResultsForRepositoryOwnerAndOrganization: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The owner of the repository. */
    owner: string;
    /** The name of the repository. */
    repository: string;
    /** The property to sort results by. If not specified, the default is `TOTAL_FAIL_COUNT` in descending order. Use `-`         for descending order.  Available fields are: - `AVG_DURATION` - `FLAKE_RATE` - `FAILURE_RATE` - `TOTAL_FAIL_COUNT` - `UPDATED_AT`          */
    sortBy?: string;
    /** An optional field to filter by, which will constrain the results to only include tests that match the filter.  Available fields are: - `FLAKY_TESTS` - `FAILED_TESTS` - `SLOWEST_TESTS` - `SKIPPED_TESTS`          */
    filterBy?: string;
    /** The time interval to search for results by.  Available fields are: - `INTERVAL_30_DAY` - `INTERVAL_7_DAY` - `INTERVAL_1_DAY`  */
    interval?: string;
    /** The branch to search for results by. If not specified, the default is all branches.          */
    branch?: string;
    /** The number of results to return. If not specified, defaults to 20. */
    limit?: number;
    /** Whether to get the previous or next page from paginated results. Use `next` for forward pagination after the cursor or `prev` for backward pagination before the cursor. If not specified, defaults to `next`. If no cursor is provided, the cursor is the beginning of the result set. */
    navigation?: string;
    /** The cursor pointing to a specific position in the result set to start the query from. Results after the cursor will be returned if used with `next` or before the cursor if used with `prev` for `navigation`. */
    cursor?: string;
    /** The term substring to filter name strings by using the `contains` operator. */
    term?: string;
  }) => Promise<{ defaultBranch: string; results: ({ updatedAt: string; avgDuration: number; totalDuration: number; name: string; failureRate: number; flakeRate: number; totalFailCount: number; totalFlakyFailCount: number; totalSkipCount: number; totalPassCount: number; lastDuration: number })[]; pageInfo: { endCursor: string | null; startCursor: string | null; hasPreviousPage: boolean; hasNextPage: boolean }; totalCount: number }>;

  /**
   * Retrieves aggregated test result metrics for a given repository and owner. Also accepts a query parameter to specify the time period for the metrics.
   */
  retrieveAggregatedTestResultMetricsForRepositoryOwnerAndOrganization: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The owner of the repository. */
    owner: string;
    /** The name of the repository. */
    repository: string;
    /** The time interval to search for results by.  Available fields are: - `INTERVAL_30_DAY` - `INTERVAL_7_DAY` - `INTERVAL_1_DAY`  */
    interval?: string;
    /** The branch to search for results by. If not specified, the default is all branches.          */
    branch?: string;
  }) => Promise<{ totalDuration: number; totalDurationPercentChange: number; slowestTestsDuration: number; slowestTestsDurationPercentChange: number; totalSlowTests: number; totalSlowTestsPercentChange: number; totalFails: number; totalFailsPercentChange: number; totalSkips: number; totalSkipsPercentChange: number; flakeCount: number; flakeCountPercentChange: number; flakeRate: number; flakeRatePercentChange: number }>;

  /**
   * Retrieves test suites belonging to a repository's test results. It accepts a list of test suites as a query parameter to specify individual test suites.
   */
  retrieveTestSuitesBelongingToARepositorySTestResults: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The owner of the repository. */
    owner: string;
    /** The name of the repository. */
    repository: string;
    /** The term substring to filter name strings by using the `contains` operator. */
    term?: string;
  }) => Promise<{ testSuites: (string)[] }>;

  /**
   * Regenerates a repository upload token and returns the new token.
   */
  regeneratesARepositoryUploadTokenAndReturnsTheNewToken: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The owner of the repository. */
    owner: string;
    /** The name of the repository. */
    repository: string;
  }) => Promise<{ token: string }>;

  /**
   * Return a list of client keys (DSNs) for all projects in an organization.  This paginated endpoint lists client keys across all projects in an organization. Each key includes the project ID to identify which project it belongs to.  Query Parameters: - team: Filter by team slug or ID to get keys only for that team's projects - status: Filter by 'active' or 'inactive' to get keys with specific status
   */
  listAnOrganizationSClientKeys: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
    /** Filter keys by team slug or ID. If provided, only keys for projects belonging to this team will be returned. */
    team?: string;
    /** Filter keys by status. Options are 'active' or 'inactive'.  * `active` * `inactive` */
    status?: "active" | "inactive";
  }) => Promise<({ id: string; name: string; label: string; public: string | null; secret: string | null; projectId: number; isActive: boolean; rateLimit: { window: number; count: number } | null; dsn: { secret: string; public: string; csp: string; security: string; minidump: string; nel: string; unreal: string; crons: string; cdn: string; playstation: string; integration: string; otlp_traces: string; otlp_logs: string }; browserSdkVersion: string; browserSdk: { choices: ((string)[])[] }; dateCreated: string | null; dynamicSdkLoaderOptions: { hasReplay: boolean; hasPerformance: boolean; hasDebug: boolean; hasFeedback: boolean; hasLogsAndMetrics: boolean }; useCase?: string })[]>;

  /**
   * Return a list of projects bound to a organization.
   */
  listAnOrganizationSProjects: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
  }) => Promise<({ latestDeploys?: { [key: string]: { [key: string]: string | undefined } | undefined } | null; options?: { [key: string]: unknown }; stats?: unknown; transactionStats?: unknown; sessionStats?: unknown; id: string; slug: string; name: string; platform: string | null; dateCreated: string; isBookmarked: boolean; isMember: boolean; features: (string)[]; firstEvent: string | null; firstTransactionEvent: boolean; access: (string)[]; hasAccess: boolean; hasFeedbacks: boolean; hasFlags: boolean; hasMinifiedStackTrace: boolean; hasMonitors: boolean; hasNewFeedbacks: boolean; hasProfiles: boolean; hasReplays: boolean; hasSessions: boolean; hasInsightsHttp: boolean; hasInsightsDb: boolean; hasInsightsAssets: boolean; hasInsightsAppStart: boolean; hasInsightsScreenLoad: boolean; hasInsightsVitals: boolean; hasInsightsCaches: boolean; hasInsightsQueues: boolean; hasInsightsAgentMonitoring: boolean; hasInsightsMCP: boolean; hasLogs: boolean; hasTraceMetrics: boolean; team: { id: string; name: string; slug: string } | null; teams: ({ id: string; name: string; slug: string })[]; platforms: (string)[]; hasUserReports: boolean; environments: (string)[]; latestRelease: { version: string } | null })[]>;

  /**
   * Create a new project for an organization. A personal team (`team-{username}`) is automatically created for the caller with Team Admin role, and the project is bound to it. If the org has member project creation disabled (`disable_member_project_creation`), `org:write` scope is required.
   */
  createAProjectForAnOrganization: (input: {
    /** The name for the project. */
    name: string;
    /** Uniquely identifies a project and is used for the interface.         If not provided, it is automatically generated from the name. */
    slug?: string | null;
    /** The platform for the project. */
    platform?: string | null;
    /**  Defaults to true where the behavior is to alert the user on every new issue. Setting this to false will turn this off and the user must create their own alerts to be notified of new issues.          */
    default_rules?: boolean;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
  }) => Promise<{ latestDeploys?: { [key: string]: { [key: string]: string | undefined } | undefined } | null; options?: { [key: string]: unknown }; stats?: unknown; transactionStats?: unknown; sessionStats?: unknown; id: string; slug: string; name: string; platform: string | null; dateCreated: string; isBookmarked: boolean; isMember: boolean; features: (string)[]; firstEvent: string | null; firstTransactionEvent: boolean; access: (string)[]; hasAccess: boolean; hasFeedbacks: boolean; hasFlags: boolean; hasMinifiedStackTrace: boolean; hasMonitors: boolean; hasNewFeedbacks: boolean; hasProfiles: boolean; hasReplays: boolean; hasSessions: boolean; hasInsightsHttp: boolean; hasInsightsDb: boolean; hasInsightsAssets: boolean; hasInsightsAppStart: boolean; hasInsightsScreenLoad: boolean; hasInsightsVitals: boolean; hasInsightsCaches: boolean; hasInsightsQueues: boolean; hasInsightsAgentMonitoring: boolean; hasInsightsMCP: boolean; hasLogs: boolean; hasTraceMetrics: boolean; team: { id: string; name: string; slug: string } | null; teams: ({ id: string; name: string; slug: string })[]; platforms: (string)[]; hasUserReports: boolean; environments: (string)[]; latestRelease: { version: string } | null }>;

  /**
   * Create a Monitor for a project
   */
  createAMonitorForAProject: (input: {
    /** Name of the monitor. */
    name: string;
    /** The type of monitor - `metric_issue`. */
    type: string;
    /** The IDs of the alerts to connect this monitor to. Use the 'Fetch Alerts' endpoint to find the IDs. */
    workflow_ids?: (number)[];
    /**              The data sources for the monitor to use based on what you want to measure.              **Number of Errors Metric Monitor**             - `eventTypes`: Any of `error` or `default`.             ```json                 [                     {                         "aggregate": "count()",                         "dataset" : "events",                         "environment": "prod",                         "eventTypes": ["default", "error"],                         "query": "is:unresolved",                         "queryType": 0,                         "timeWindow": 3600,                     },                 ],             ```              **Users Experiencing Errors Metric Monitor**             - `eventTypes`: Any of `error` or `default`.             ```json                 [                     {                         "aggregate": "count_unique(tags[sentry:user])",                         "dataset" : "events",                         "environment": "prod",                         "eventTypes": ["default", "error"],                         "query": "is:unresolved",                         "queryType": 0,                         "timeWindow": 3600,                     },                 ],             ```               **Throughput Metric Monitor**             ```json                 [                     {                         "aggregate":"count(span.duration)",                         "dataset":"events_analytics_platform",                         "environment":"prod",                         "eventTypes":["trace_item_span"]                         "query":"",                         "queryType":1,                         "timeWindow":3600,                         "extrapolationMode":"unknown",                     },                 ],             ```              **Duration Metric Monitor**             ```json                 [                     {                         "aggregate":"p95(span.duration)",                         "dataset":"events_analytics_platform",                         "environment":"prod",                         "eventTypes":["trace_item_span"]                         "query":"",                         "queryType":1,                         "timeWindow":3600,                         "extrapolationMode":"unknown",                     },                 ],             ```              **Failure Rate Metric Monitor**             ```json                 [                     {                         "aggregate":"failure_rate()",                         "dataset":"events_analytics_platform",                         "environment":"prod",                         "eventTypes":["trace_item_span"]                         "query":"",                         "queryType":1,                         "timeWindow":3600,                         "extrapolationMode":"unknown",                     },                 ],             ```              **Largest Contentful Paint Metric Monitor**             - `dataset`: If a custom percentile is used, dataset is `transactions`. Otherwise, dataset is `events_analytics_platform`.             - `aggregate`: Valid values are `avg(measurements.lcp)`, `p50(measurements.lcp)`, `p75(measurements.lcp)`, `p95(measurements.lcp)`, `p99(measurements.lcp)`, `p100(measurements.lcp)`, and `percentile(measurements.lcp,x)`, where `x` is your custom percentile.              ```json                 [                     {                         "aggregate":"p95(measurements.lcp)",                         "dataset":"events_analytics_platform",                         "environment":"prod",                         "eventTypes":["trace_item_span"]                         "query":"",                         "queryType":1,                         "timeWindow":3600,                         "extrapolationMode":"unknown",                     },                 ],             ```              **Custom Metric Monitor**             - `dataset`: If a custom percentile is used, dataset is `transactions`. Otherwise, dataset is `events_analytics_platform`.             - `aggregate`: Valid values are:             `avg(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.             `p50(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.             `p75(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.             `p95(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.             `p99(x)`, where x is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.             `p100(x)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`.             `percentile(x,y)`, where `x` is `transaction.duration`, `measurements.cls`, `measurements.fcp`, `measurements.fid`, `measurements.fp`, `measurements.lcp`, `measurements.ttfb`, or `measurements.ttfb.requesttime`, and `y` is the custom percentile.             `failure_rate()`             `apdex(x)`, where `x` is the value of the Apdex score.             `count()`              ```json             [                 {                     "aggregate": "p75(measurements.ttfb)"                     "dataset": "events_analytics_platform",                     "queryType": 1,                 },             ],  */
    data_sources?: (unknown)[];
    /**              The issue detection type configuration.               - `detectionType`                 - `static`: Threshold based monitor                 - `percent`: Change based monitor                 - `dynamic`: Dynamic monitor             - `comparisonDelta`: If selecting a **change** detection type, the comparison delta is the time period at which to compare against in minutes.             For example, a value of 3600 compares the metric tracked against data 1 hour ago.                 - `300`: 5 minutes                 - `900`: 15 minutes                 - `3600`: 1 hour                 - `86400`: 1 day                 - `604800`: 1 week                 - `2592000`: 1 month              **Threshold**             ```json             {                 "detectionType": "static",             }             ```             **Change**             ```json             {                 "detectionType": "percent",                 "comparisonDelta": 3600,             }             ```             **Dynamic**             ```json             {                 "detectionType": "dynamic",             }             ```          */
    config?: { [key: string]: unknown };
    /**              Issue detection configuration for when to create an issue and at what priority level.               - `logicType`: `any`             - `type`: Any of `gt` (greater than), `lte` (less than or equal), or `anomaly_detection` (dynamic)             - `comparison`: Any positive integer. This is threshold that must be crossed for the monitor to create an issue, e.g. "Create a metric issue when there are more than 5 unresolved error events".                 - If creating a **dynamic** monitor, see the options below.                     - `seasonality`: `auto`                     - `sensitivity`: Level of responsiveness. Options are one of `low`, `medium`, or `high`                     - `thresholdType`: If you want to be alerted to anomalies that are moving above, below, or in both directions in relation to your threshold.                         - `0`: Above                         - `1`: Below                         - `2`: Above and below              - `conditionResult`: The issue state change when the threshold is crossed.                 - `75`: High priority                 - `50`: Low priority                 - `0`: Resolved               **Threshold and Change Monitor**             ```json                 "logicType": "any",                 "conditions": [                     {                         "type": "gt",                         "comparison": 10,                         "conditionResult": 75                     },                     {                         "type": "lte",                         "comparison": 10,                         "conditionResult": 0                     }                 ],                 "actions": []             ```              **Threshold Monitor with Medium Priority**             ```json                 "logicType": "any",                 "conditions": [                     {                         type: "gt",                         comparison: 5,                         conditionResult: 75                     },                     {                         type: "gt",                         comparison: 2,                         conditionResult: 50                     },                     {                         type: "lte",                         comparison: 2,                         conditionResult: 0                     }                 ],                 "actions": []             ```              **Dynamic Monitor**             ```json                 "logicType": "any",                 "conditions": [                     {                         "type": "anomaly_detection",                         "comparison": {                             "seasonality": "auto",                             "sensitivity": "medium",                             "thresholdType": 2                         },                         "conditionResult": 75                     }                 ],                 "actions": []             ```          */
    condition_group?: { id?: string; logic_type: "any" | "any-short" | "all" | "none"; conditions?: (unknown)[] };
    /**              The ID user or team who owns the monitor or alert prefaced by the string 'user' or 'team'.              **User**             ```json                 "user:123456"             ```              **Team**             ```json                 "team:456789"             ```          */
    owner?: string | null;
    /** A description of the monitor. Will be used in the resulting issue. */
    description?: string | null;
    /** Set to False if you want to disable the monitor. */
    enabled?: boolean;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
  }) => Promise<{ owner?: { type: "user" | "team"; id: string; name: string; email?: string } | null; createdBy?: string | null; latestGroup?: { [key: string]: unknown } | null; description?: string | null; id: string; projectId: string; name: string; type: string; workflowIds: (string)[] | null; dateCreated: string; dateUpdated: string; dataSources: ({ [key: string]: unknown })[] | null; conditionGroup: { [key: string]: unknown } | null; config: { [key: string]: unknown }; enabled: boolean }>;

  /**
   * Return a list of trusted relays bound to an organization.
   */
  listAnOrganizationSTrustedRelays: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
  }) => Promise<({ relayId: string; version: string; publicKey: string; firstSeen: string; lastSeen: string })[]>;

  /**
   * **`[WARNING]`**: This API is an experimental Alpha feature and is subject to change!  List all derived statuses of releases that fall within the provided start/end datetimes.  Constructs a response key'd off \{`release_version`\}-\{`project_slug`\} that lists thresholds with their status for *specified* projects. Each returned enriched threshold will contain the full serialized `release_threshold` instance as well as it's derived health statuses.
   */
  retrieveStatusesOfReleaseThresholdsAlpha: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The start of the time series range as an explicit datetime, either in UTC ISO8601 or epoch seconds. Use along with `end`. */
    start: string;
    /** The inclusive end of the time series range as an explicit datetime, either in UTC ISO8601 or epoch seconds. Use along with `start`. */
    end: string;
    /** A list of environment names to filter your results by. */
    environment?: (string)[];
    /** A list of project slugs to filter your results by. */
    projectSlug?: (string)[];
    /** A list of release versions to filter your results by. */
    release?: (string)[];
  }) => Promise<{ [key: string]: ({ id?: string; date?: string; environment?: { [key: string]: unknown } | null; project?: { [key: string]: unknown }; release?: string; threshold_type?: number; trigger_type?: string; value?: number; window_in_seconds?: number; end: string; is_healthy: boolean; key: string; project_slug: string; project_id: number; start: string; metric_value: number | number | { [key: string]: unknown } | null })[] | undefined }>;

  /**
   * Return details on an individual release.
   */
  retrieveAnOrganizationSRelease: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The version identifier of the release */
    version: string;
    /** The project ID to filter by. */
    project_id?: string;
    /** Whether or not to include health data with the release. By default, this is false. */
    health?: boolean;
    /** Whether or not to include adoption stages with the release. By default, this is false. */
    adoptionStages?: boolean;
    /** The period of time used to query summary stats for the release. By default, this is 14d. */
    summaryStatsPeriod?: "14d" | "1d" | "1h" | "24h" | "2d" | "30d" | "48h" | "7d" | "90d";
    /** The period of time used to query health stats for the release. By default, this is 24h if health is enabled. */
    healthStatsPeriod?: "14d" | "1d" | "1h" | "24h" | "2d" | "30d" | "48h" | "7d" | "90d";
    /** The field used to sort results by. By default, this is `date`. */
    sort?: "crash_free_sessions" | "crash_free_users" | "date" | "sessions" | "users";
    /** Release statuses that you can filter by. */
    status?: "archived" | "open";
    /** Filters results by using [query syntax](/product/sentry-basics/search/).  Example: `query=(transaction:foo AND release:abc) OR (transaction:[bar,baz] AND release:def)`  */
    query?: string;
  }) => Promise<{ ref?: string | null; url?: string | null; dateReleased?: string | null; dateCreated?: string | null; dateStarted?: string | null; owner?: { [key: string]: unknown } | null; lastCommit?: { [key: string]: unknown } | null; lastDeploy?: { dateStarted?: string | null; url?: string | null; id: string; environment: string; dateFinished: string; name: string } | null; firstEvent?: string | null; lastEvent?: string | null; currentProjectMeta?: { [key: string]: unknown } | null; userAgent?: string | null; adoptionStages?: { [key: string]: unknown } | null; id: number; version: string; newGroups: number; status: string; shortVersion: string; versionInfo: { description?: string; package: string | null; version: { [key: string]: unknown }; buildHash: string | null } | null; data: { [key: string]: unknown }; commitCount: number; deployCount: number; authors: ({ identities?: ({ id: string; name: string; organization: { slug: string; name: string }; provider: { id: string; name: string }; dateVerified: string; dateSynced: string })[]; avatar?: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; authenticators?: (unknown)[]; canReset2fa?: boolean; id: string; name: string; username: string; email: string; avatarUrl: string; isActive: boolean; isSuspended: boolean; hasPasswordAuth: boolean; isManaged: boolean; dateJoined: string; lastLogin: string | null; has2fa: boolean; lastActive: string | null; isSuperuser: boolean; isStaff: boolean; experiments: { [key: string]: unknown }; emails: ({ id: string; email: string; is_verified: boolean })[] } | { name: string | null; email: string })[]; projects: ({ healthData?: { durationP50?: number | null; durationP90?: number | null; crashFreeUsers?: number | null; crashFreeSessions?: number | null; totalUsers?: number | null; totalUsers24h?: number | null; totalProjectUsers24h?: number | null; totalSessions?: number | null; totalSessions24h?: number | null; totalProjectSessions24h?: number | null; adoption?: number | null; sessionsAdoption?: number | null; sessionsCrashed: number; sessionsErrored: number; hasHealthData: boolean; stats: { [key: string]: unknown } } | null; dateReleased?: string | null; dateCreated?: string | null; dateStarted?: string | null; id: number; slug: string; name: string; platform: string | null; platforms: (string)[] | null; hasHealthData: boolean; newGroups: number })[] }>;

  /**
   * Update a release. This can change some metadata associated with the release (the ref, url, and dates).
   */
  updateAnOrganizationSRelease: (input: {
    /** An optional commit reference. This is useful if a tagged version has been provided. */
    ref?: string | null;
    /** A URL that points to the release. For instance, this can be the path to an online interface to the source code, such as a GitHub URL. */
    url?: string | null;
    /** An optional date that indicates when the release went live.  If not provided the current time is used. */
    dateReleased?: string | null;
    /** An optional list of commit data to be associated. */
    commits?: ({ id: string; repository?: string | null; message?: string | null; author_name?: string | null; author_email?: string | null; timestamp?: string | null; patch_set?: ({ path: string; type: string })[] | null })[];
    /** An optional way to indicate the start and end commits for each repository included in a release. Head commits must include parameters ``repository`` and ``commit`` (the HEAD SHA). For GitLab repositories, please use the Group name instead of the slug. They can optionally include ``previousCommit`` (the SHA of the HEAD of the previous release), which should be specified if this is the first time you've sent commit data. */
    refs?: ({ commit: string; repository: string; previousCommit?: string | null })[];
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The version identifier of the release */
    version: string;
  }) => Promise<{ ref?: string | null; url?: string | null; dateReleased?: string | null; dateCreated?: string | null; dateStarted?: string | null; owner?: { [key: string]: unknown } | null; lastCommit?: { [key: string]: unknown } | null; lastDeploy?: { dateStarted?: string | null; url?: string | null; id: string; environment: string; dateFinished: string; name: string } | null; firstEvent?: string | null; lastEvent?: string | null; currentProjectMeta?: { [key: string]: unknown } | null; userAgent?: string | null; adoptionStages?: { [key: string]: unknown } | null; id: number; version: string; newGroups: number; status: string; shortVersion: string; versionInfo: { description?: string; package: string | null; version: { [key: string]: unknown }; buildHash: string | null } | null; data: { [key: string]: unknown }; commitCount: number; deployCount: number; authors: ({ identities?: ({ id: string; name: string; organization: { slug: string; name: string }; provider: { id: string; name: string }; dateVerified: string; dateSynced: string })[]; avatar?: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; authenticators?: (unknown)[]; canReset2fa?: boolean; id: string; name: string; username: string; email: string; avatarUrl: string; isActive: boolean; isSuspended: boolean; hasPasswordAuth: boolean; isManaged: boolean; dateJoined: string; lastLogin: string | null; has2fa: boolean; lastActive: string | null; isSuperuser: boolean; isStaff: boolean; experiments: { [key: string]: unknown }; emails: ({ id: string; email: string; is_verified: boolean })[] } | { name: string | null; email: string })[]; projects: ({ healthData?: { durationP50?: number | null; durationP90?: number | null; crashFreeUsers?: number | null; crashFreeSessions?: number | null; totalUsers?: number | null; totalUsers24h?: number | null; totalProjectUsers24h?: number | null; totalSessions?: number | null; totalSessions24h?: number | null; totalProjectSessions24h?: number | null; adoption?: number | null; sessionsAdoption?: number | null; sessionsCrashed: number; sessionsErrored: number; hasHealthData: boolean; stats: { [key: string]: unknown } } | null; dateReleased?: string | null; dateCreated?: string | null; dateStarted?: string | null; id: number; slug: string; name: string; platform: string | null; platforms: (string)[] | null; hasHealthData: boolean; newGroups: number })[] }>;

  /**
   * Permanently remove a release and all of its files.
   */
  deleteAnOrganizationSRelease: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The version identifier of the release */
    version: string;
  }) => Promise<undefined>;

  /**
   * Returns a list of deploys based on the organization, version, and project.
   */
  listAReleaseSDeploys: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The version identifier of the release */
    version: string;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
  }) => Promise<({ id: string; environment: string; dateStarted: string | null; dateFinished: string; name: string | null; url: string | null })[]>;

  /**
   * Create a deploy for a given release.
   */
  createADeploy: (input: {
    /** The environment you're deploying to */
    environment: string;
    /** The optional name of the deploy */
    name?: string | null;
    /** The optional URL that points to the deploy */
    url?: string | null;
    /** An optional date that indicates when the deploy started */
    dateStarted?: string | null;
    /** An optional date that indicates when the deploy ended. If not provided, the current time is used. */
    dateFinished?: string | null;
    /** The optional list of project slugs to create a deploy within. If not provided, deploys are created for all of the release's projects. */
    projects?: (string)[];
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The version identifier of the release */
    version: string;
  }) => Promise<{ id: string; environment: string; dateStarted: string | null; dateFinished: string; name: string | null; url: string | null }>;

  /**
   * Return a count of replays for a list of issue or transaction IDs.  The `query` parameter is required. It is a search query that includes exactly one of `issue.id`, `transaction`, or `replay_id` (string or list of strings).
   */
  retrieveACountOfReplaysForAGivenIssueOrTransaction: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The name of environments to filter by. */
    environment?: (string)[];
    /** The start of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`. */
    start?: string;
    /** The end of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`. */
    end?: string;
    /** The period of time for the query, will override the start & end parameters, a number followed by one of: - `d` for days - `h` for hours - `m` for minutes - `s` for seconds - `w` for weeks  For example, `24h`, to mean query data starting from 24 hours ago to now. */
    statsPeriod?: string;
    /** The project slugs to filter by. Use `$all` to include all available projects. For example, the following are valid parameters: - `/?projectSlug=$all` - `/?projectSlug=android&projectSlug=javascript-react`  */
    project_id_or_slug?: (string)[];
    /** Filters results by using [query syntax](/product/sentry-basics/search/).  Example: `query=(transaction:foo AND release:abc) OR (transaction:[bar,baz] AND release:def)`  */
    query?: string;
  }) => Promise<{ [key: string]: number | undefined }>;

  /**
   * Return a list of selectors for a given organization.
   */
  listAnOrganizationSSelectors: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The environment to filter by. */
    environment?: (string)[];
    /** This defines the range of the time series, relative to now. The range is given in a `<number><unit>` format. For example `1d` for a one day range. Possible units are `m` for minutes, `h` for hours, `d` for days and `w` for weeks.You must either provide a `statsPeriod`, or a `start` and `end`. */
    statsPeriod?: string;
    /** This defines the start of the time series range as an explicit datetime, either in UTC ISO8601 or epoch seconds.Use along with `end` instead of `statsPeriod`. */
    start?: string;
    /** This defines the inclusive end of the time series range as an explicit datetime, either in UTC ISO8601 or epoch seconds.Use along with `start` instead of `statsPeriod`. */
    end?: string;
    /** The ID of the projects to filter by. */
    project?: (number)[];
    /** A list of project slugs to filter your results by. */
    projectSlug?: (string)[];
    /** The field to sort the output by. */
    sort?: string;
    /** The field to sort the output by. */
    sortBy?: string;
    /** The field to sort the output by. */
    orderBy?: string;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
    /** Limit the number of rows to return in the result. Default and maximum allowed is 100. */
    per_page?: number;
    /** Filters results by using [query syntax](/product/sentry-basics/search/).  Example: `query=(transaction:foo AND release:abc) OR (transaction:[bar,baz] AND release:def)`  */
    query?: string;
  }) => Promise<{ data: ({ count_dead_clicks?: number; count_rage_clicks?: number; dom_element?: string; element?: { alt: string; aria_label: string; class: (string)[]; component_name: string; id: string; role: string; tag: string; testid: string; title: string }; project_id?: string })[] }>;

  /**
   * Return a list of replays belonging to an organization.
   */
  listAnOrganizationSReplays: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /**  This defines the range of the time series, relative to now. The range is given in a `<number><unit>` format. For example `1d` for a one day range. Possible units are `m` for minutes, `h` for hours, `d` for days and `w` for weeks. You must either provide a `statsPeriod`, or a `start` and `end`.  */
    statsPeriod?: string;
    /**  This defines the start of the time series range as an explicit datetime, either in UTC ISO8601 or epoch seconds. Use along with `end` instead of `statsPeriod`.  */
    start?: string;
    /**  This defines the inclusive end of the time series range as an explicit datetime, either in UTC ISO8601 or epoch seconds. Use along with `start` instead of `statsPeriod`.  */
    end?: string;
    /** Specifies a field that should be marshaled in the output. Invalid fields will be rejected. */
    field?: ("activity" | "browser" | "count_dead_clicks" | "count_errors" | "count_rage_clicks" | "count_segments" | "count_urls" | "device" | "dist" | "duration" | "environment" | "error_ids" | "finished_at" | "id" | "is_archived" | "os" | "platform" | "project_id" | "releases" | "sdk" | "started_at" | "tags" | "trace_ids" | "urls" | "user" | "clicks" | "info_ids" | "warning_ids" | "count_warnings" | "count_infos" | "has_viewed")[];
    /** The ID of the projects to filter by. */
    project?: (number)[];
    /** A list of project slugs to filter your results by. */
    projectSlug?: (string)[];
    /** The environment to filter by. */
    environment?: string;
    /** The field to sort the output by. */
    sort?: string;
    /** The field to sort the output by. */
    sortBy?: string;
    /** The field to sort the output by. */
    orderBy?: string;
    /** A structured query string to filter the output by. */
    query?: string;
    /** Limit the number of rows to return in the result. */
    per_page?: number;
    /** The cursor parameter is used to paginate results. See [here](https://docs.sentry.io/api/pagination/) for how to use this query parameter */
    cursor?: string;
  }) => Promise<({ id?: string; project_id?: string; trace_ids?: (string)[]; error_ids?: (string)[]; environment?: string | null; tags?: { [key: string]: (string)[] | undefined } | (unknown)[]; user?: { id?: string | null; username?: string | null; email?: string | null; ip?: string | null; display_name?: string | null; geo?: { city?: string | null; country_code?: string | null; region?: string | null; subdivision?: string | null } }; sdk?: { name?: string | null; version?: string | null }; os?: { name?: string | null; version?: string | null }; browser?: { name?: string | null; version?: string | null }; device?: { name?: string | null; brand?: string | null; model?: string | null; family?: string | null }; ota_updates?: { channel?: string | null; runtime_version?: string | null; update_id?: string | null }; is_archived?: boolean | null; urls?: (string)[] | null; clicks?: ({ [key: string]: unknown })[]; count_dead_clicks?: number | null; count_rage_clicks?: number | null; count_errors?: number | null; duration?: number | null; finished_at?: string | null; started_at?: string | null; activity?: number | null; count_urls?: number | null; replay_type?: string; count_segments?: number | null; platform?: string | null; releases?: (string)[]; dist?: string | null; count_warnings?: number | null; count_infos?: number | null; has_viewed?: boolean })[]>;

  /**
   * Return details on an individual replay.
   */
  retrieveAReplayInstance: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the replay you'd like to retrieve. It is a 32-character hexadecimal string. */
    replay_id: string;
    /**  This defines the range of the time series, relative to now. The range is given in a `<number><unit>` format. For example `1d` for a one day range. Possible units are `m` for minutes, `h` for hours, `d` for days and `w` for weeks. You must either provide a `statsPeriod`, or a `start` and `end`.  */
    statsPeriod?: string;
    /**  This defines the start of the time series range as an explicit datetime, either in UTC ISO8601 or epoch seconds. Use along with `end` instead of `statsPeriod`.  */
    start?: string;
    /**  This defines the inclusive end of the time series range as an explicit datetime, either in UTC ISO8601 or epoch seconds. Use along with `start` instead of `statsPeriod`.  */
    end?: string;
    /** Specifies a field that should be marshaled in the output. Invalid fields will be rejected. */
    field?: ("activity" | "browser" | "count_dead_clicks" | "count_errors" | "count_rage_clicks" | "count_segments" | "count_urls" | "device" | "dist" | "duration" | "environment" | "error_ids" | "finished_at" | "id" | "is_archived" | "os" | "platform" | "project_id" | "releases" | "sdk" | "started_at" | "tags" | "trace_ids" | "urls" | "user" | "clicks" | "info_ids" | "warning_ids" | "count_warnings" | "count_infos" | "has_viewed")[];
    /** The ID of the projects to filter by. */
    project?: (number)[];
    /** A list of project slugs to filter your results by. */
    projectSlug?: (string)[];
    /** The environment to filter by. */
    environment?: string;
    /** The field to sort the output by. */
    sort?: string;
    /** The field to sort the output by. */
    sortBy?: string;
    /** The field to sort the output by. */
    orderBy?: string;
    /** A structured query string to filter the output by. */
    query?: string;
    /** Limit the number of rows to return in the result. */
    per_page?: number;
    /** The cursor parameter is used to paginate results. See [here](https://docs.sentry.io/api/pagination/) for how to use this query parameter */
    cursor?: string;
  }) => Promise<{ data: { id?: string; project_id?: string; trace_ids?: (string)[]; error_ids?: (string)[]; environment?: string | null; tags?: { [key: string]: (string)[] | undefined } | (unknown)[]; user?: { id?: string | null; username?: string | null; email?: string | null; ip?: string | null; display_name?: string | null; geo?: { city?: string | null; country_code?: string | null; region?: string | null; subdivision?: string | null } }; sdk?: { name?: string | null; version?: string | null }; os?: { name?: string | null; version?: string | null }; browser?: { name?: string | null; version?: string | null }; device?: { name?: string | null; brand?: string | null; model?: string | null; family?: string | null }; ota_updates?: { channel?: string | null; runtime_version?: string | null; update_id?: string | null }; is_archived?: boolean | null; urls?: (string)[] | null; clicks?: ({ [key: string]: unknown })[]; count_dead_clicks?: number | null; count_rage_clicks?: number | null; count_errors?: number | null; duration?: number | null; finished_at?: string | null; started_at?: string | null; activity?: number | null; count_urls?: number | null; replay_type?: string; count_segments?: number | null; platform?: string | null; releases?: (string)[]; dist?: string | null; count_warnings?: number | null; count_infos?: number | null; has_viewed?: boolean } }>;

  /**
   * List a Repository's Commits
   */
  listARepositorySCommits: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The repository ID. */
    repo_id: string;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
  }) => Promise<({ id: string; message: string | null; dateCreated: string; pullRequest: { id: string; title: string | null; message: string | null; dateCreated: string; repository: { id?: string; name?: string; url?: string | null; provider?: { [key: string]: string | undefined }; status?: string; dateCreated?: string; integrationId?: string | null; externalSlug?: string | null; externalId?: string | null; settings?: { enabledCodeReview: boolean; codeReviewTriggers: (string)[] } | null }; author: { identities?: ({ id: string; name: string; organization: { slug: string; name: string }; provider: { id: string; name: string }; dateVerified: string; dateSynced: string })[]; avatar?: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; authenticators?: (unknown)[]; canReset2fa?: boolean; id: string; name: string; username: string; email: string; avatarUrl: string; isActive: boolean; isSuspended: boolean; hasPasswordAuth: boolean; isManaged: boolean; dateJoined: string; lastLogin: string | null; has2fa: boolean; lastActive: string | null; isSuperuser: boolean; isStaff: boolean; experiments: { [key: string]: unknown }; emails: ({ id: string; email: string; is_verified: boolean })[] } | { name: string | null; email: string }; externalUrl: string } | null; suspectCommitType: string; repository?: { id?: string; name?: string; url?: string | null; provider?: { [key: string]: string | undefined }; status?: string; dateCreated?: string; integrationId?: string | null; externalSlug?: string | null; externalId?: string | null; settings?: { enabledCodeReview: boolean; codeReviewTriggers: (string)[] } | null }; author?: { identities?: ({ id: string; name: string; organization: { slug: string; name: string }; provider: { id: string; name: string }; dateVerified: string; dateSynced: string })[]; avatar?: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; authenticators?: (unknown)[]; canReset2fa?: boolean; id: string; name: string; username: string; email: string; avatarUrl: string; isActive: boolean; isSuspended: boolean; hasPasswordAuth: boolean; isManaged: boolean; dateJoined: string; lastLogin: string | null; has2fa: boolean; lastActive: string | null; isSuperuser: boolean; isStaff: boolean; experiments: { [key: string]: unknown }; emails: ({ id: string; email: string; is_verified: boolean })[] } | { name: string | null; email: string } })[]>;

  /**
   * Returns a paginated list of teams bound to a organization with a SCIM Groups GET Request.  Note that the members field will only contain up to 10,000 members.
   */
  listAnOrganizationSPaginatedTeams: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** SCIM 1-offset based index for pagination. */
    startIndex?: number;
    /** The maximum number of results the query should return, maximum of 100. */
    count?: number;
    /** A SCIM filter expression. The only operator currently supported is `eq`. */
    filter?: string;
    /** Fields that should be left off of return values. Right now the only supported field for this query is members. */
    excludedAttributes?: (string)[];
  }) => Promise<{ schemas: (string)[]; totalResults: number; startIndex: number; itemsPerPage: number; Resources: ({ schemas: (string)[]; id: string; displayName: string; meta: { resourceType: string }; members?: ({ value: string; display: string })[] })[] }>;

  /**
   * Create a new team bound to an organization via a SCIM Groups POST Request. The slug will have a normalization of uppercases/spaces to lowercases and dashes.  Note that teams are always created with an empty member set.
   */
  provisionANewTeam: (input: {
    /** The slug of the team that is shown in the UI. */
    displayName: string;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
  }) => Promise<{ schemas: (string)[]; id: string; displayName: string; meta: { resourceType: string }; members?: ({ value: string; display: string })[] }>;

  /**
   * Query an individual team with a SCIM Group GET Request. - Note that the members field will only contain up to 10000 members.
   */
  queryAnIndividualTeam: (input: {
    /** The ID or slug of the team the resource belongs to. */
    team_id_or_slug: string;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
  }) => Promise<{ schemas: (string)[]; id: string; displayName: string; meta: { resourceType: string }; members?: ({ value: string; display: string })[] }>;

  /**
   * Update a team's attributes with a SCIM Group PATCH Request.
   */
  updateATeamSAttributes: (input: {
    /** The list of operations to perform. Valid operations are: * Renaming a team: ```json {     "Operations": [{         "op": "replace",         "value": {             "id": 23,             "displayName": "newName"         }     }] } ``` * Adding a member to a team: ```json {     "Operations": [{         "op": "add",         "path": "members",         "value": [             {                 "value": 23,                 "display": "testexample@example.com"             }         ]     }] } ``` * Removing a member from a team: ```json {     "Operations": [{         "op": "remove",         "path": "members[value eq "23"]"     }] } ``` * Replacing an entire member set of a team: ```json {     "Operations": [{         "op": "replace",         "path": "members",         "value": [             {                 "value": 23,                 "display": "testexample2@sentry.io"             },             {                 "value": 24,                 "display": "testexample3@sentry.io"             }         ]     }] } ```  */
    Operations: ({ op: string; value?: { [key: string]: unknown }; path?: string })[];
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the team the resource belongs to. */
    team_id_or_slug: string;
  }) => Promise<undefined>;

  /**
   * Delete a team with a SCIM Group DELETE Request.
   */
  deleteAnIndividualTeam: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the team the resource belongs to. */
    team_id_or_slug: string;
  }) => Promise<undefined>;

  /**
   * Returns a paginated list of members bound to a organization with a SCIM Users GET Request.
   */
  listAnOrganizationSScimMembers: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** SCIM 1-offset based index for pagination. */
    startIndex?: number;
    /** The maximum number of results the query should return, maximum of 100. */
    count?: number;
    /** A SCIM filter expression. The only operator currently supported is `eq`. */
    filter?: string;
    /** Fields that should be left off of return values. Right now the only supported field for this query is members. */
    excludedAttributes?: (string)[];
  }) => Promise<{ schemas: (string)[]; totalResults: number; startIndex: number; itemsPerPage: number; Resources: ({ active?: boolean; schemas: (string)[]; id: string; userName: string; name: { givenName: string; familyName: string }; emails: ({ primary: boolean; value: string; type: string })[]; meta: { resourceType: string }; sentryOrgRole: string })[] }>;

  /**
   * Create a new Organization Member via a SCIM Users POST Request.  Note that this API does not support setting secondary emails.
   */
  provisionANewOrganizationMember: (input: {
    /** The SAML field used for email. */
    userName: string;
    /** The organization role of the member. If unspecified, this will be                     set to the organization's default role. The options are:  * `billing` - Can manage payment and compliance details. * `member` - Can view and act on events, as well as view most other data within the organization. * `manager` - Has full management access to all teams and projects. Can also manage         the organization's membership. * `admin` - Can edit global integrations, manage projects, and add/remove teams.         They automatically assume the Team Admin role for teams they join.         Note: This role can no longer be assigned in Business and Enterprise plans. Use `TeamRoles` instead.          */
    sentryOrgRole?: "billing" | "member" | "manager" | "admin";
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
  }) => Promise<{ active?: boolean; schemas: (string)[]; id: string; userName: string; name: { givenName: string; familyName: string }; emails: ({ primary: boolean; value: string; type: string })[]; meta: { resourceType: string }; sentryOrgRole: string }>;

  /**
   * Query an individual organization member with a SCIM User GET Request. - The `name` object will contain fields `firstName` and `lastName` with the values of `N/A`. Sentry's SCIM API does not currently support these fields but returns them for compatibility purposes.
   */
  queryAnIndividualOrganizationMember: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the member to query. */
    member_id: string;
  }) => Promise<{ active?: boolean; schemas: (string)[]; id: string; userName: string; name: { givenName: string; familyName: string }; emails: ({ primary: boolean; value: string; type: string })[]; meta: { resourceType: string }; sentryOrgRole: string }>;

  /**
   * Update an organization member's attributes with a SCIM PATCH Request.
   */
  updateAnOrganizationMemberSAttributes: (input: {
    /** A list of operations to perform. Currently, the only valid operation is setting a member's `active` attribute to false, after which the member will be permanently deleted. ```json {     "Operations": [{         "op": "replace",         "path": "active",         "value": False     }] } ```  */
    Operations: ({ op: string; value: unknown; path?: string })[];
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the member to update. */
    member_id: string;
  }) => Promise<undefined>;

  /**
   * Delete an organization member with a SCIM User DELETE Request.
   */
  deleteAnOrganizationMemberViaScim: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the member to delete. */
    member_id: string;
  }) => Promise<undefined>;

  /**
   * Retrieve the custom integrations for an organization
   */
  retrieveTheCustomIntegrationsCreatedByAnOrganization: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
  }) => Promise<({ allowedOrigins: (string)[]; avatars: ({ avatarType: string; avatarUuid: string; avatarUrl: string; color: boolean; photoType: string })[]; events: (string)[]; featureData: (string)[]; isAlertable: boolean; metadata: string; name: string; schema: string; scopes: (string)[]; slug: string; status: string; uuid: string; verifyInstall: boolean; isDisabled?: boolean; author?: string | null; overview?: string | null; popularity?: number | null; redirectUrl?: string | null; webhookUrl?: string | null; clientSecret?: string | null; datePublished?: string; clientId?: string; owner?: { id: number; slug: string } })[]>;

  /**
   * Returns a time series of release health session statistics for projects bound to an organization.  The interval and date range are subject to certain restrictions and rounding rules.  The date range is rounded to align with the interval, and is rounded to at least one hour. The interval can at most be one day and at least one hour currently. It has to cleanly divide one day, for rounding reasons.  Because of technical limitations, this endpoint returns at most 10000 data points. For example, if you select a 90 day window grouped by releases, you will see at most `floor(10k / (90 + 1)) = 109` releases. To get more results, reduce the `statsPeriod`.
   */
  retrieveReleaseHealthSessionStatistics: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The list of fields to query.  The available fields are - `sum(session)` - `count_unique(user)` - `avg`, `p50`, `p75`, `p90`, `p95`, `p99`, `max` applied to `session.duration`. For example, `p99(session.duration)`. Session duration is [no longer being recorded](https://github.com/getsentry/sentry/discussions/42716) as of on Jan 12, 2023. Returned data may be incomplete. - `crash_rate`, `crash_free_rate` applied to `user` or `session`. For example, `crash_free_rate(user)`  */
    field: (string)[];
    /** The start of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`. */
    start?: string;
    /** The end of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`. */
    end?: string;
    /** The name of environments to filter by. */
    environment?: (string)[];
    /** The period of time for the query, will override the start & end parameters, a number followed by one of: - `d` for days - `h` for hours - `m` for minutes - `s` for seconds - `w` for weeks  For example, `24h`, to mean query data starting from 24 hours ago to now. */
    statsPeriod?: string;
    /** The IDs of projects to filter by. `-1` means all available projects. For example, the following are valid parameters: - `/?project=1234&project=56789` - `/?project=-1`  */
    project?: (number)[];
    /** The number of groups to return per request. */
    per_page?: number;
    /** Resolution of the time series, given in the same format as `statsPeriod`.  The default and         the minimum interval is `1h`. */
    interval?: string;
    /** The list of properties to group by.  The available groupBy conditions are `project`,         `release`, `environment` and `session.status`. */
    groupBy?: (string)[];
    /** An optional field to order by, which must be one of the fields provided in `field`. Use `-`         for descending order, for example, `-sum(session)` */
    orderBy?: string;
    /** Specify `0` to exclude totals from the response. The default is `1` */
    includeTotals?: number;
    /** Specify `0` to exclude series from the response. The default is `1` */
    includeSeries?: number;
    /** Filters results by using [query syntax](/product/sentry-basics/search/).  Example: `query=(transaction:foo AND release:abc) OR (transaction:[bar,baz] AND release:def)`  */
    query?: string;
  }) => Promise<{ start: string; end: string; intervals: (string)[]; groups: ({ by: { project?: number; release?: string; environment?: string; "session.status"?: string }; series: { [key: string]: (number | null)[] | undefined }; totals: { [key: string]: number | null | undefined } })[]; query: string }>;

  /**
   * Resolve a short ID to the project slug and group details.
   */
  resolveAShortId: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The short ID of the issue to resolve. */
    issue_id: string;
    /** Fields to remove from the response to improve query performance. */
    collapse?: ("base" | "filtered" | "lifetime" | "stats" | "unhandled")[];
  }) => Promise<{ organizationSlug: string; projectSlug: string; groupId: string; group: { isUnhandled?: boolean; count?: string; userCount?: number; firstSeen?: string | null; lastSeen?: string | null; id: string; shareId: string | null; shortId: string; title: string; culprit: string | null; permalink: string; logger: string | null; level: string; status: string; statusDetails: { autoResolved?: boolean; ignoreCount?: number; ignoreUntil?: string; ignoreUserCount?: number; ignoreUserWindow?: number; ignoreWindow?: number; actor?: { identities?: ({ id: string; name: string; organization: { slug: string; name: string }; provider: { id: string; name: string }; dateVerified: string; dateSynced: string })[]; avatar?: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; authenticators?: (unknown)[]; canReset2fa?: boolean; id: string; name: string; username: string; email: string; avatarUrl: string; isActive: boolean; isSuspended: boolean; hasPasswordAuth: boolean; isManaged: boolean; dateJoined: string; lastLogin: string | null; has2fa: boolean; lastActive: string | null; isSuperuser: boolean; isStaff: boolean; experiments: { [key: string]: unknown }; emails: ({ id: string; email: string; is_verified: boolean })[] }; inNextRelease?: boolean; inRelease?: string; inCommit?: string; pendingEvents?: number; info?: unknown }; substatus: string | null; isPublic: boolean; platform: string | null; priority: string | null; priorityLockedAt: string | null; seerFixabilityScore: number | null; seerAutofixLastTriggered: string | null; seerExplorerAutofixLastTriggered: string | null; project: { id: string; name: string; slug: string; platform: string | null }; type: string; issueType: string; issueCategory: string; metadata: { [key: string]: unknown }; numComments: number; assignedTo: { type: "user" | "team"; id: string; name: string; email?: string } | null; isBookmarked: boolean; isSubscribed: boolean; subscriptionDetails: { disabled?: boolean; reason?: string } | null; hasSeen: boolean; annotations: ({ displayName: string; url: string })[] }; shortId: string }>;

  /**
   * Query summarized event counts by project for your Organization. Also see https://docs.sentry.io/api/organizations/retrieve-event-counts-for-an-organization-v2/ for reference.
   */
  retrieveAnOrganizationSEventsCountByProject: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** the `sum(quantity)` field is bytes for attachments, and all others the 'event' count for those types of events.  `sum(times_seen)` sums the number of times an event has been seen. For 'normal' event types, this will be equal to `sum(quantity)` for now. For sessions, quantity will sum the total number of events seen in a session, while `times_seen` will be the unique number of sessions. and for attachments, `times_seen` will be the total number of attachments, while quantity will be the total sum of attachment bytes.  * `sum(quantity)` * `sum(times_seen)` */
    field: "sum(quantity)" | "sum(times_seen)";
    /** This defines the range of the time series, relative to now. The range is given in a `<number><unit>` format. For example `1d` for a one day range. Possible units are `m` for minutes, `h` for hours, `d` for days and `w` for weeks. You must either provide a `statsPeriod`, or a `start` and `end`. */
    statsPeriod?: string;
    /** This is the resolution of the time series, given in the same format as `statsPeriod`. The default resolution is `1h` and the minimum resolution is currently restricted to `1h` as well. Intervals larger than `1d` are not supported, and the interval has to cleanly divide one day. */
    interval?: string;
    /** This defines the start of the time series range as an explicit datetime, either in UTC ISO8601 or epoch seconds. Use along with `end` instead of `statsPeriod`. */
    start?: string;
    /** This defines the inclusive end of the time series range as an explicit datetime, either in UTC ISO8601 or epoch seconds. Use along with `start` instead of `statsPeriod`. */
    end?: string;
    /** The ID of the projects to filter by. */
    project?: (unknown)[];
    /** If filtering by attachments, you cannot filter by any other category due to quantity values becoming nonsensical (combining bytes and event counts).  If filtering by `error`, it will automatically add `default` and `security` as we currently roll those two categories into `error` for displaying.  * `error` * `transaction` * `attachment` * `replays` * `profiles` */
    category?: "error" | "transaction" | "attachment" | "replays" | "profiles";
    /** See https://docs.sentry.io/product/stats/ for more information on outcome statuses.  * `accepted` * `filtered` * `rate_limited` * `invalid` * `abuse` * `client_discard` * `cardinality_limited` */
    outcome?: "accepted" | "filtered" | "rate_limited" | "invalid" | "abuse" | "client_discard" | "cardinality_limited";
    /** The reason field will contain why an event was filtered/dropped. */
    reason?: string;
    /** Download the API response in as a csv file */
    download?: boolean;
  }) => Promise<{ start: string; end: string; projects: ({ id: string; slug: string; stats: ({ [key: string]: unknown })[] })[] }>;

  /**
   * Query event counts for your Organization. Select a field, define a date range, and group or filter by columns.
   */
  retrieveEventCountsForAnOrganizationV2: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** can pass multiple groupBy parameters to group by multiple, e.g. `groupBy=project&groupBy=outcome` to group by multiple dimensions. Note that grouping by project can cause missing rows if the number of projects / interval is large. If you have a large number of projects, we recommend filtering and querying by them individually.Also note that grouping by projects does not currently support timeseries interval responses and will instead be a sum of the projectover the entire period specified. */
    groupBy: ("outcome" | "category" | "reason" | "project")[];
    /** the `sum(quantity)` field is bytes for attachments, and all others the 'event' count for those types of events.  `sum(times_seen)` sums the number of times an event has been seen. For 'normal' event types, this will be equal to `sum(quantity)` for now. For sessions, quantity will sum the total number of events seen in a session, while `times_seen` will be the unique number of sessions. and for attachments, `times_seen` will be the total number of attachments, while quantity will be the total sum of attachment bytes.  * `sum(quantity)` * `sum(times_seen)` */
    field: "sum(quantity)" | "sum(times_seen)";
    /** This defines the range of the time series, relative to now. The range is given in a `<number><unit>` format. For example `1d` for a one day range. Possible units are `m` for minutes, `h` for hours, `d` for days and `w` for weeks. You must either provide a `statsPeriod`, or a `start` and `end`. */
    statsPeriod?: string;
    /** This is the resolution of the time series, given in the same format as `statsPeriod`. The default resolution is `1h` and the minimum resolution is currently restricted to `1h` as well. Intervals larger than `1d` are not supported, and the interval has to cleanly divide one day. */
    interval?: string;
    /** This defines the start of the time series range as an explicit datetime, either in UTC ISO8601 or epoch seconds. Use along with `end` instead of `statsPeriod`. */
    start?: string;
    /** This defines the inclusive end of the time series range as an explicit datetime, either in UTC ISO8601 or epoch seconds. Use along with `start` instead of `statsPeriod`. */
    end?: string;
    /** The ID of the projects to filter by.  Use `-1` to include all accessible projects. */
    project?: (unknown)[];
    /** Filter by data category. Each category represents a different type of data:  - `error`: Error events (includes `default` and `security` categories) - `transaction`: Transaction events - `attachment`: File attachments (note: cannot be combined with other categories since quantity represents bytes) - `replay`: Session replay events - `profile`: Performance profiles - `profile_duration`: Profile duration data (note: cannot be combined with other categories since quantity represents milliseconds) - `profile_duration_ui`: Profile duration (UI) data (note: cannot be combined with other categories since quantity represents milliseconds) - `profile_chunk`: Profile chunk data - `profile_chunk_ui`: Profile chunk (UI) data - `monitor`: Cron monitor events  * `error` * `transaction` * `attachment` * `replay` * `profile` * `profile_duration` * `profile_duration_ui` * `profile_chunk` * `profile_chunk_ui` * `monitor` */
    category?: "error" | "transaction" | "attachment" | "replay" | "profile" | "profile_duration" | "profile_duration_ui" | "profile_chunk" | "profile_chunk_ui" | "monitor";
    /** See https://docs.sentry.io/product/stats/ for more information on outcome statuses.  * `accepted` * `filtered` * `rate_limited` * `invalid` * `abuse` * `client_discard` * `cardinality_limited` */
    outcome?: "accepted" | "filtered" | "rate_limited" | "invalid" | "abuse" | "client_discard" | "cardinality_limited";
    /** The reason field will contain why an event was filtered/dropped. */
    reason?: string;
  }) => Promise<{ start: string; end: string; intervals: (string)[]; groups: ({ by: { [key: string]: unknown }; totals: { [key: string]: unknown }; series: { [key: string]: unknown } })[] }>;

  /**
   * Returns a list of teams bound to a organization.
   */
  listAnOrganizationSTeams: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /**  Specify `"0"` to return team details that do not include projects.  */
    detailed?: string;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
  }) => Promise<({ id: string; slug: string; name: string; dateCreated: string | null; isMember: boolean; teamRole: string | null; flags: { [key: string]: unknown }; access: (string)[]; hasAccess: boolean; isPending: boolean; memberCount: number; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; externalTeams?: ({ externalId?: string; userId?: string; teamId?: string; id: string; provider: string; externalName: string; integrationId: string })[]; organization?: { features?: (string)[]; extraOptions?: { [key: string]: { [key: string]: unknown } | undefined }; access?: (string)[]; onboardingTasks?: ({ task: string | null; status: string; completionSeen: string | null; dateCompleted: string; data: unknown })[]; id: string; slug: string; status: { id: string; name: string }; name: string; dateCreated: string; isEarlyAdopter: boolean; require2FA: boolean; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; links: { organizationUrl: string; regionUrl: string }; hasAuthProvider: boolean; allowMemberInvite: boolean; allowMemberProjectCreation: boolean; allowSuperuserAccess: boolean }; projects?: ({ stats?: unknown; transactionStats?: unknown; sessionStats?: unknown; id: string; slug: string; name: string; platform: string | null; dateCreated: string; isBookmarked: boolean; isMember: boolean; features: (string)[]; firstEvent: string | null; firstTransactionEvent: boolean; access: (string)[]; hasAccess: boolean; hasFeedbacks: boolean; hasFlags: boolean; hasMinifiedStackTrace: boolean; hasMonitors: boolean; hasNewFeedbacks: boolean; hasProfiles: boolean; hasReplays: boolean; hasSessions: boolean; hasInsightsHttp: boolean; hasInsightsDb: boolean; hasInsightsAssets: boolean; hasInsightsAppStart: boolean; hasInsightsScreenLoad: boolean; hasInsightsVitals: boolean; hasInsightsCaches: boolean; hasInsightsQueues: boolean; hasInsightsAgentMonitoring: boolean; hasInsightsMCP: boolean; hasLogs: boolean; hasTraceMetrics: boolean; isInternal: boolean; isPublic: boolean; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; color: string; status: string })[] })[]>;

  /**
   * Create a new team bound to an organization. Requires at least one of the `name` or `slug` body params to be set.
   */
  createANewTeam: (input: {
    /** Uniquely identifies a team and is used for the interface. If not         provided, it is automatically generated from the name. */
    slug?: string | null;
    /** **`[DEPRECATED]`** The name for the team. If not provided, it is         automatically generated from the slug */
    name?: string | null;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
  }) => Promise<{ id: string; slug: string; name: string; dateCreated: string | null; isMember: boolean; teamRole: string | null; flags: { [key: string]: unknown }; access: (string)[]; hasAccess: boolean; isPending: boolean; memberCount: number; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; externalTeams?: ({ externalId?: string; userId?: string; teamId?: string; id: string; provider: string; externalName: string; integrationId: string })[]; organization?: { features?: (string)[]; extraOptions?: { [key: string]: { [key: string]: unknown } | undefined }; access?: (string)[]; onboardingTasks?: ({ task: string | null; status: string; completionSeen: string | null; dateCompleted: string; data: unknown })[]; id: string; slug: string; status: { id: string; name: string }; name: string; dateCreated: string; isEarlyAdopter: boolean; require2FA: boolean; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; links: { organizationUrl: string; regionUrl: string }; hasAuthProvider: boolean; allowMemberInvite: boolean; allowMemberProjectCreation: boolean; allowSuperuserAccess: boolean }; projects?: ({ stats?: unknown; transactionStats?: unknown; sessionStats?: unknown; id: string; slug: string; name: string; platform: string | null; dateCreated: string; isBookmarked: boolean; isMember: boolean; features: (string)[]; firstEvent: string | null; firstTransactionEvent: boolean; access: (string)[]; hasAccess: boolean; hasFeedbacks: boolean; hasFlags: boolean; hasMinifiedStackTrace: boolean; hasMonitors: boolean; hasNewFeedbacks: boolean; hasProfiles: boolean; hasReplays: boolean; hasSessions: boolean; hasInsightsHttp: boolean; hasInsightsDb: boolean; hasInsightsAssets: boolean; hasInsightsAppStart: boolean; hasInsightsScreenLoad: boolean; hasInsightsVitals: boolean; hasInsightsCaches: boolean; hasInsightsQueues: boolean; hasInsightsAgentMonitoring: boolean; hasInsightsMCP: boolean; hasLogs: boolean; hasTraceMetrics: boolean; isInternal: boolean; isPublic: boolean; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; color: string; status: string })[] }>;

  /**
   * Returns a list of teams the user has access to in the specified organization. Note that this endpoint is restricted to [user auth tokens](https://docs.sentry.io/account/auth-tokens/#user-auth-tokens).
   */
  listAUserSTeamsForAnOrganization: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
  }) => Promise<({ id: string; slug: string; name: string; dateCreated: string | null; isMember: boolean; teamRole: string | null; flags: { [key: string]: unknown }; access: (string)[]; hasAccess: boolean; isPending: boolean; memberCount: number; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; externalTeams?: ({ externalId?: string; userId?: string; teamId?: string; id: string; provider: string; externalName: string; integrationId: string })[]; organization?: { features?: (string)[]; extraOptions?: { [key: string]: { [key: string]: unknown } | undefined }; access?: (string)[]; onboardingTasks?: ({ task: string | null; status: string; completionSeen: string | null; dateCompleted: string; data: unknown })[]; id: string; slug: string; status: { id: string; name: string }; name: string; dateCreated: string; isEarlyAdopter: boolean; require2FA: boolean; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; links: { organizationUrl: string; regionUrl: string }; hasAuthProvider: boolean; allowMemberInvite: boolean; allowMemberProjectCreation: boolean; allowSuperuserAccess: boolean }; projects?: ({ stats?: unknown; transactionStats?: unknown; sessionStats?: unknown; id: string; slug: string; name: string; platform: string | null; dateCreated: string; isBookmarked: boolean; isMember: boolean; features: (string)[]; firstEvent: string | null; firstTransactionEvent: boolean; access: (string)[]; hasAccess: boolean; hasFeedbacks: boolean; hasFlags: boolean; hasMinifiedStackTrace: boolean; hasMonitors: boolean; hasNewFeedbacks: boolean; hasProfiles: boolean; hasReplays: boolean; hasSessions: boolean; hasInsightsHttp: boolean; hasInsightsDb: boolean; hasInsightsAssets: boolean; hasInsightsAppStart: boolean; hasInsightsScreenLoad: boolean; hasInsightsVitals: boolean; hasInsightsCaches: boolean; hasInsightsQueues: boolean; hasInsightsAgentMonitoring: boolean; hasInsightsMCP: boolean; hasLogs: boolean; hasTraceMetrics: boolean; isInternal: boolean; isPublic: boolean; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; color: string; status: string })[] })[]>;

  /**
   * Returns a list of alerts for a given organization
   */
  fetchAlerts: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The field to sort results by. If not specified, the results are sorted by id.  Available fields are: - `name` - `id` - `dateCreated` - `dateUpdated` - `connectedDetectors` - `actions` - `priorityDetector`  Prefix with `-` to sort in descending order.      */
    sortBy?: string;
    /** An optional search query for filtering alerts. */
    query?: string;
    /** The ID of the alert you'd like to query. */
    id?: (number)[];
    /** The IDs of projects to filter by. `-1` means all available projects. For example, the following are valid parameters: - `/?project=1234&project=56789` - `/?project=-1`  */
    project?: (number)[];
  }) => Promise<({ id: string; name: string; organizationId: string; createdBy: string | null; dateCreated: string; dateUpdated: string; triggers: { id?: string; organizationId?: string; logicType?: string; conditions?: ({ id: string; type: string; comparison: boolean | number; conditionResult: boolean })[] | (unknown)[]; actions?: ({ id?: string; type?: string; integrationId?: string | null; data?: { [key: string]: string | undefined }; config?: { [key: string]: unknown }; status?: string })[] | (unknown)[] } | null; actionFilters: ({ id?: string; organizationId?: string; logicType?: string; conditions?: ({ id: string; type: string; comparison: boolean | number; conditionResult: boolean })[] | (unknown)[]; actions?: ({ id?: string; type?: string; integrationId?: string | null; data?: { [key: string]: string | undefined }; config?: { [key: string]: unknown }; status?: string })[] | (unknown)[] })[] | null; environment: string | null; config: { [key: string]: unknown }; detectorIds: (string)[] | null; enabled: boolean; lastTriggered: string | null; owner: string | null })[]>;

  /**
   * Creates an alert for an organization
   */
  createAnAlertForAnOrganization: (input: {
    /** The name of the alert */
    name: string;
    /** The ID of the existing alert */
    id?: string;
    /** Whether the alert is enabled or disabled */
    enabled?: boolean;
    /** The IDs of the monitors to connect this alert to. Use 'Fetch an Organization's Monitors' to find the IDs. */
    detector_ids?: (number)[];
    /**          Typically the frequency at which the alert will fire, in minutes.          - `0`: 0 minutes         - `5`: 5 minutes         - `10`: 10 minutes         - `30`: 30 minutes         - `60`: 1 hour         - `180`: 3 hours         - `720`: 12 hours         - `1440`: 24 hours          ```json             {                 "frequency":3600             }         ```          */
    config?: { [key: string]: unknown };
    /** The name of the environment for the alert to evaluate in */
    environment?: string | null;
    /** The conditions on which the alert will trigger. See available options below.         ```json             "triggers": {                 "organizationId": "1",                 "logicType": "any-short",                 "conditions": [                     {                         "type": "first_seen_event",                         "comparison": true,                         "conditionResult": true                     },                     {                         "type": "issue_resolved_trigger",                         "comparison": true,                         "conditionResult": true                     },                     {                         "type": "reappeared_event",                         "comparison": true,                         "conditionResult": true                     },                     {                         "type": "regression_event",                         "comparison": true,                         "conditionResult": true                     }                 ],                 "actions": []             }         ```          */
    triggers?: { id?: string; logic_type: "any" | "any-short" | "all" | "none"; conditions?: (unknown)[] };
    /** The filters to run before the action will fire and the action(s) to fire.          `logicType` can be one of `any-short`, `all`, or `none`.          Below is a basic example. See below for all other options.          ```json             "actionFilters": [                 {                     "logicType": "any",                     "conditions": [                         {                             "type": "level",                             "comparison": {                                 "level": 50,                                 "match": "eq"                             },                             "conditionResult": true                         }                     ],                     "actions": [                         {                             "id": "123",                             "type": "email",                             "integrationId": null,                             "data": {},                             "config": {                                 "targetType": "user",                                 "targetDisplay": null,                                 "targetIdentifier": "56789"                             },                             "status": "active"                         }                     ]                 }             ]         ```          ## Conditions          **Issue Age**         - `time`: One of `minute`, `hour`, `day`, or `week`.         - `value`: A positive integer.         - `comparisonType`: One of `older` or `newer`.         ```json             {                 "type": "age_comparison",                 "comparison": {                     "time": "minute",                     "value": 10,                     "comparisonType": "older"                 },                 "conditionResult": true             }          ```          **Issue Assignment**         - `targetType`: Who the issue is assigned to             - `Unassigned`: Unassigned             - `Member`: Assigned to a user             - `Team`: Assigned to a team         - `targetIdentifier`: The ID of the user or team from the `targetType`. Enter "" if `targetType` is `Unassigned`.         ```json             {                 "type": "assigned_to",                 "comparison": {                     "targetType": "Member",                     "targetIdentifier": 123456                 },                 "conditionResult": true             }         ```          **Issue Category**         - `value`: The issue category to filter to.             - `1`: Error issues             - `6`: Feedback issues             - `10`: Outage issues             - `11`: Metric issues             - `12`: DB Query issues             - `13`: HTTP Client issues             - `14`: Front end issues             - `15`: Mobile issues         ```json             {                 "type": "issue_category",                 "comparison": {                     "value": 1                 },                 "conditionResult": true             }         ```          **Issue Frequency**         - `value`: A positive integer representing how many times the issue has to happen before the alert will fire.         ```json             {                 "type": "issue_occurrences",                 "comparison": {                     "value": 10                 },                 "conditionResult": true             }         ```          **De-escalation**         ```json             {                 "type": "issue_priority_deescalating",                 "comparison": true,                 "conditionResult": true             }         ```          **Issue Priority**         - `comparison`: The priority the issue must be for the alert to fire.             - `75`: High priority             - `50`: Medium priority             - `25`: Low priority         ```json             {                 "type": "issue_priority_greater_or_equal",                 "comparison": 75,                 "conditionResult": true             }         ```          **Number of Users Affected**         - `value`: A positive integer representing the number of users that must be affected before the alert will fire.         - `filters`: A list of additional sub-filters to evaluate before the alert will fire.         - `interval`: The time period in which to evaluate the value. e.g. Number of users affected by an issue is more than `value` in `interval`.             - `1min`: 1 minute             - `5min`: 5 minutes             - `15min`: 15 minutes             - `1hr`: 1 hour             - `1d`: 1 day             - `1w`: 1 week             - `30d`: 30 days         ```json             {                 "type": "event_unique_user_frequency_count",                 "comparison": {                     "value": 100,                     "filters": [{"key": "foo", "match": "eq", "value": "bar"}],                     "interval": "1h"                 },                 "conditionResult": true             }         ```          **Number of Events**         - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire         - `interval`: The time period in which to evaluate the value. e.g. Number of events in an issue is more than `value` in `interval`.             - `1min`: 1 minute             - `5min`: 5 minutes             - `15min`: 15 minutes             - `1hr`: 1 hour             - `1d`: 1 day             - `1w`: 1 week             - `30d`: 30 days         ```json             {                 "type": "event_frequency_count",                 "comparison": {                     "value": 100,                     "interval": "1h"                 },                 "conditionResult": true             }         ```          **Percent of Events**         - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire         - `interval`: The time period in which to evaluate the value. e.g. Number of events in an issue is `comparisonInterval` percent higher `value` compared to `interval`.             - `1min`: 1 minute             - `5min`: 5 minutes             - `15min`: 15 minutes             - `1hr`: 1 hour             - `1d`: 1 day             - `1w`: 1 week             - `30d`: 30 days         - `comparisonInterval`: The time period to compare against. See `interval` for options.         ```json             {                 "type": "event_frequency_percent",                 "comparison": {                     "value": 100,                     "interval": "1h",                     "comparisonInterval": "1w"                 },                 "conditionResult": true             }          ```          **Percentage of Sessions Affected Count**         - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire         - `interval`: The time period in which to evaluate the value. e.g. Percentage of sessions affected by an issue is more than `value` in `interval`.             - `1min`: 1 minute             - `5min`: 5 minutes             - `15min`: 15 minutes             - `1hr`: 1 hour             - `1d`: 1 day             - `1w`: 1 week             - `30d`: 30 days         ```json             {                 "type": "percent_sessions_count",                 "comparison": {                     "value": 10,                     "interval": "1h"                 },                 "conditionResult": true             }         ```          **Percentage of Sessions Affected Percent**         - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire         - `interval`: The time period in which to evaluate the value. e.g. Percentage of sessions affected by an issue is `comparisonInterval` percent higher `value` compared to `interval`.             - `1min`: 1 minute             - `5min`: 5 minutes             - `15min`: 15 minutes             - `1hr`: 1 hour             - `1d`: 1 day             - `1w`: 1 week             - `30d`: 30 days         - `comparisonInterval`: The time period to compare against. See `interval` for options.         ```json             {                 "type": "percent_sessions_percent",                 "comparison": {                     "value": 10,                     "interval": "1h"                 },                 "conditionResult": true             }         ```          **Event Attribute**         The event's `attribute` value `match` `value`          - `attribute`: The event attribute to match on. Valid values are: `message`, `platform`, `environment`, `type`, `error.handled`, `error.unhandled`, `error.main_thread`, `exception.type`, `exception.value`, `user.id`, `user.email`, `user.username`, `user.ip_address`, `http.method`, `http.url`, `http.status_code`, `sdk.name`, `stacktrace.code`, `stacktrace.module`, `stacktrace.filename`, `stacktrace.abs_path`, `stacktrace.package`, `unreal.crash_type`, `app.in_foreground`.         - `match`: The comparison operator             - `co`: Contains             - `nc`: Does not contain             - `eq`: Equals             - `ne`: Does not equal             - `sw`: Starts with             - `ew`: Ends with             - `is`: Is set             - `ns`: Is not set         - `value`: A string. Not required when match is `is` or `ns`.          ```json             {                 "type": "event_attribute",                 "comparison": {                     "match": "co",                     "value": "bar",                     "attribute": "message"                 },                 "conditionResult": true             }         ```          **Tagged Event**         The event's tags `key` match `value`         - `key`: The tag value         - `match`: The comparison operator             - `co`: Contains             - `nc`: Does not contain             - `eq`: Equals             - `ne`: Does not equal             - `sw`: Starts with             - `ew`: Ends with             - `is`: Is set             - `ns`: Is not set         - `value`: A string. Not required when match is `is` or `ns`.          ```json             {                 "type": "tagged_event",                 "comparison": {                     "key": "level",                     "match": "eq",                     "value": "error"                 },                 "conditionResult": true             }         ```          **Latest Release**         The event is from the latest release          ```json             {                 "type": "latest_release",                 "comparison": true,                 "conditionResult": true             }         ```          **Release Age**         ```json             {                 "type": "latest_adopted_release",                 "comparison": {                     "environment": "12345",                     "ageComparison": "older",                     "releaseAgeType": "oldest"                 },                 "conditionResult": true             }         ```          **Event Level**         The event's level is `match` `level`         - `match`: The comparison operator             - `eq`: Equal             - `gte`: Greater than or equal             - `lte`: Less than or equal         - `level`: The event level             - `50`: Fatal             - `40`: Error             - `30`: Warning             - `20`: Info             - `10`: Debug             - `0`: Sample          ```json             {                 "type": "level",                 "comparison": {                     "level": 50,                     "match": "eq"                 },                 "conditionResult": true             }         ```          ## Actions         A list of actions that take place when all required conditions and filters for the alert are met. See below for a list of possible actions.           **Notify on Preferred Channel**         - `data`: A dictionary with the fallthrough type option when choosing to notify Suggested Assignees. Leave empty if notifying a user or team.             - `fallthroughType`                 - `ActiveMembers`                 - `AllMembers`                 - `NoOne`         - `config`: A dictionary with the configuration options for notification.             - `targetType`: The type of recipient to notify                 - `user`: User                 - `team`: Team                 - `issue_owners`: Suggested Assignees             - `targetDisplay`: null             - `targetIdentifier`: The id of the user or team to notify. Leave null for Suggested Assignees.          ```json             {                 "type":"email",                 "integrationId":null,                 "data":{},                 "config":{                     "targetType":"user",                     "targetDisplay":null,                     "targetIdentifier":"232692"                 },                 "status":"active"             },             {                 "type":"email",                 "integrationId":null,                 "data":{                     "fallthroughType":"ActiveMembers"                 },                 "config":{                     "targetType":"issue_owners",                     "targetDisplay":null,                     "targetIdentifier":""}                 ,                 "status":"active"             }         ```         **Notify on Slack**         - `targetDisplay`: The name of the channel to notify in.         `integrationId`: The stringified ID of the integration.          ```json             {                 "type":"slack",                 "config":{                     "targetType":"specific",                     "targetIdentifier":"",                     "targetDisplay":"notify-errors"                 },                 "integrationId":"1",                 "data":{},                 "status":"active"             }         ```          **Notify on PagerDuty**         - `targetDisplay`: The name of the service to create the ticket in.         - `integrationId`: The stringified ID of the integration.         - `data["priority"]`: The severity level for the notification.          ```json             {                 "type":"pagerduty",                 "config":{                     "targetType":"specific",                     "targetIdentifier":"123456",                     "targetDisplay":"Error Service"                     },                 "integrationId":"2345",                 "data":{                     "priority":"default"                 },                 "status":"active"             }         ```          **Notify on Discord**         - `targetDisplay`: The name of the service to create the ticket in.         - `integrationId`: The stringified ID of the integration.         - `data["tags"]`: Comma separated list of tags to add to the notification.          ```json             {                 "type":"discord",                 "config":{                     "targetType":"specific",                     "targetIdentifier":"12345",                     "targetDisplay":"",                     },                 "integrationId":"1234",                 "data":{                     "tags":"transaction,environment"                 },                 "status":"active"             }         ```          **Notify on MSTeams**         - `targetIdentifier` - The integration ID associated with the Microsoft Teams team.         - `targetDisplay` - The name of the channel to send the notification to.         - `integrationId`: The stringified ID of the integration.         ```json             {                 "type":"msteams",                 "config":{                     "targetType":"specific",                     "targetIdentifier":"19:a4b3kghaghgkjah357y6847@thread.skype",                     "targetDisplay":"notify-errors"                 },                 "integrationId":"1",                 "data":{},                 "status":"active"             }         ```          **Notify on OpsGenie**         - `targetDisplay`: The name of the Opsgenie team.         - `targetIdentifier`: The ID of the Opsgenie team to send the notification to.         - `integrationId`: The stringified ID of the integration.         - `data["priority"]`: The priority level for the notification.          ```json             {                 "type":"opsgenie",                 "config":{                     "targetType":"specific",                     "targetIdentifier":"123456-Error-Service",                     "targetDisplay":"Error Service"                     },                 "integrationId":"2345",                 "data":{                     "priority":"P3"                 },                 "status":"active"             }         ```          **Notify on Azure DevOps**         - `integrationId`: The stringified ID of the integration.         - `data` - A list of any fields you want to include in the ticket as objects.          ```json             {                 "type":"vsts",                 "config":{                     "targetType":"specific",                     "targetIdentifier":",                     "targetDisplay":""                     },                 "integrationId":"2345",                 "data":{...},                 "status":"active"             }         ```          **Create a Jira ticket**         - `integrationId`: The stringified ID of the integration.         - `data` - A list of any fields you want to include in the ticket as objects.          ```json             {                 "type":"jira",                 "config":{                     "targetType":"specific",                     "targetIdentifier":",                     "targetDisplay":""                     },                 "integrationId":"2345",                 "data":{...},                 "status":"active"             }         ```          **Create a Jira Server ticket**         - `integrationId`: The stringified ID of the integration.         - `data` - A list of any fields you want to include in the ticket as objects.          ```json             {                 "type":"jira_server",                 "config":{                     "targetType":"specific",                     "targetIdentifier":",                     "targetDisplay":""                     },                 "integrationId":"2345",                 "data":{...},                 "status":"active"             }         ```          **Create a GitHub issue**         - `integrationId`: The stringified ID of the integration.         - `data` - A list of any fields you want to include in the ticket as objects.          ```json             {                 "type":"github",                 "config":{                     "targetType":"specific",                     "targetIdentifier":",                     "targetDisplay":""                     },                 "integrationId":"2345",                 "data":{                   "additional_fields": {                       "assignee": "",                       "integration": "2345",                       "labels": [],                       "repo": "example-repo",                   },                   "dynamic_form_fields": [                       {                         "choices": [["YourOrg/example-repo", "example-repo"]],                         "default": "YourOrg/example-repo",                         "label": "GitHub Repository",                         "name": "repo",                         "required": true                         "type": "select",                         "updatesForm": true,                         "url": "/extensions/github/search/example-repo/1234567/",                       },                   ],                 },                 "status":"active"             }         ```          */
    action_filters?: ({ [key: string]: unknown })[];
    /**              The ID user or team who owns the monitor or alert prefaced by the string 'user' or 'team'.              **User**             ```json                 "user:123456"             ```              **Team**             ```json                 "team:456789"             ```          */
    owner?: string | null;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
  }) => Promise<{ id: string; name: string; organizationId: string; createdBy: string | null; dateCreated: string; dateUpdated: string; triggers: { id?: string; organizationId?: string; logicType?: string; conditions?: ({ id: string; type: string; comparison: boolean | number; conditionResult: boolean })[] | (unknown)[]; actions?: ({ id?: string; type?: string; integrationId?: string | null; data?: { [key: string]: string | undefined }; config?: { [key: string]: unknown }; status?: string })[] | (unknown)[] } | null; actionFilters: ({ id?: string; organizationId?: string; logicType?: string; conditions?: ({ id: string; type: string; comparison: boolean | number; conditionResult: boolean })[] | (unknown)[]; actions?: ({ id?: string; type?: string; integrationId?: string | null; data?: { [key: string]: string | undefined }; config?: { [key: string]: unknown }; status?: string })[] | (unknown)[] })[] | null; environment: string | null; config: { [key: string]: unknown }; detectorIds: (string)[] | null; enabled: boolean; lastTriggered: string | null; owner: string | null }>;

  /**
   * Bulk enable or disable alerts for a given Organization
   */
  mutateAnOrganizationSAlerts: (input: {
    /** Whether to enable or disable the alerts */
    enabled: boolean;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** An optional search query for filtering alerts. */
    query?: string;
    /** The ID of the alert you'd like to query. */
    id?: (number)[];
    /** The IDs of projects to filter by. `-1` means all available projects. For example, the following are valid parameters: - `/?project=1234&project=56789` - `/?project=-1`  */
    project?: (number)[];
  }) => Promise<({ id: string; name: string; organizationId: string; createdBy: string | null; dateCreated: string; dateUpdated: string; triggers: { id?: string; organizationId?: string; logicType?: string; conditions?: ({ id: string; type: string; comparison: boolean | number; conditionResult: boolean })[] | (unknown)[]; actions?: ({ id?: string; type?: string; integrationId?: string | null; data?: { [key: string]: string | undefined }; config?: { [key: string]: unknown }; status?: string })[] | (unknown)[] } | null; actionFilters: ({ id?: string; organizationId?: string; logicType?: string; conditions?: ({ id: string; type: string; comparison: boolean | number; conditionResult: boolean })[] | (unknown)[]; actions?: ({ id?: string; type?: string; integrationId?: string | null; data?: { [key: string]: string | undefined }; config?: { [key: string]: unknown }; status?: string })[] | (unknown)[] })[] | null; environment: string | null; config: { [key: string]: unknown }; detectorIds: (string)[] | null; enabled: boolean; lastTriggered: string | null; owner: string | null })[]>;

  /**
   * Bulk delete alerts for a given organization
   */
  bulkDeleteAlerts: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** An optional search query for filtering alerts. */
    query?: string;
    /** The ID of the alert you'd like to query. */
    id?: (number)[];
    /** The IDs of projects to filter by. `-1` means all available projects. For example, the following are valid parameters: - `/?project=1234&project=56789` - `/?project=-1`  */
    project?: (number)[];
  }) => Promise<undefined>;

  /**
   * Returns an alert.
   */
  fetchAnAlert: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the alert you'd like to query. */
    workflow_id: number;
  }) => Promise<{ id: string; name: string; organizationId: string; createdBy: string | null; dateCreated: string; dateUpdated: string; triggers: { id?: string; organizationId?: string; logicType?: string; conditions?: ({ id: string; type: string; comparison: boolean | number; conditionResult: boolean })[] | (unknown)[]; actions?: ({ id?: string; type?: string; integrationId?: string | null; data?: { [key: string]: string | undefined }; config?: { [key: string]: unknown }; status?: string })[] | (unknown)[] } | null; actionFilters: ({ id?: string; organizationId?: string; logicType?: string; conditions?: ({ id: string; type: string; comparison: boolean | number; conditionResult: boolean })[] | (unknown)[]; actions?: ({ id?: string; type?: string; integrationId?: string | null; data?: { [key: string]: string | undefined }; config?: { [key: string]: unknown }; status?: string })[] | (unknown)[] })[] | null; environment: string | null; config: { [key: string]: unknown }; detectorIds: (string)[] | null; enabled: boolean; lastTriggered: string | null; owner: string | null }>;

  /**
   * Updates an alert.
   */
  updateAnAlertById: (input: {
    /** The name of the alert */
    name: string;
    /** The ID of the existing alert */
    id?: string;
    /** Whether the alert is enabled or disabled */
    enabled?: boolean;
    /** The IDs of the monitors to connect this alert to. Use 'Fetch an Organization's Monitors' to find the IDs. */
    detector_ids?: (number)[];
    /**          Typically the frequency at which the alert will fire, in minutes.          - `0`: 0 minutes         - `5`: 5 minutes         - `10`: 10 minutes         - `30`: 30 minutes         - `60`: 1 hour         - `180`: 3 hours         - `720`: 12 hours         - `1440`: 24 hours          ```json             {                 "frequency":3600             }         ```          */
    config?: { [key: string]: unknown };
    /** The name of the environment for the alert to evaluate in */
    environment?: string | null;
    /** The conditions on which the alert will trigger. See available options below.         ```json             "triggers": {                 "organizationId": "1",                 "logicType": "any-short",                 "conditions": [                     {                         "type": "first_seen_event",                         "comparison": true,                         "conditionResult": true                     },                     {                         "type": "issue_resolved_trigger",                         "comparison": true,                         "conditionResult": true                     },                     {                         "type": "reappeared_event",                         "comparison": true,                         "conditionResult": true                     },                     {                         "type": "regression_event",                         "comparison": true,                         "conditionResult": true                     }                 ],                 "actions": []             }         ```          */
    triggers?: { id?: string; logic_type: "any" | "any-short" | "all" | "none"; conditions?: (unknown)[] };
    /** The filters to run before the action will fire and the action(s) to fire.          `logicType` can be one of `any-short`, `all`, or `none`.          Below is a basic example. See below for all other options.          ```json             "actionFilters": [                 {                     "logicType": "any",                     "conditions": [                         {                             "type": "level",                             "comparison": {                                 "level": 50,                                 "match": "eq"                             },                             "conditionResult": true                         }                     ],                     "actions": [                         {                             "id": "123",                             "type": "email",                             "integrationId": null,                             "data": {},                             "config": {                                 "targetType": "user",                                 "targetDisplay": null,                                 "targetIdentifier": "56789"                             },                             "status": "active"                         }                     ]                 }             ]         ```          ## Conditions          **Issue Age**         - `time`: One of `minute`, `hour`, `day`, or `week`.         - `value`: A positive integer.         - `comparisonType`: One of `older` or `newer`.         ```json             {                 "type": "age_comparison",                 "comparison": {                     "time": "minute",                     "value": 10,                     "comparisonType": "older"                 },                 "conditionResult": true             }          ```          **Issue Assignment**         - `targetType`: Who the issue is assigned to             - `Unassigned`: Unassigned             - `Member`: Assigned to a user             - `Team`: Assigned to a team         - `targetIdentifier`: The ID of the user or team from the `targetType`. Enter "" if `targetType` is `Unassigned`.         ```json             {                 "type": "assigned_to",                 "comparison": {                     "targetType": "Member",                     "targetIdentifier": 123456                 },                 "conditionResult": true             }         ```          **Issue Category**         - `value`: The issue category to filter to.             - `1`: Error issues             - `6`: Feedback issues             - `10`: Outage issues             - `11`: Metric issues             - `12`: DB Query issues             - `13`: HTTP Client issues             - `14`: Front end issues             - `15`: Mobile issues         ```json             {                 "type": "issue_category",                 "comparison": {                     "value": 1                 },                 "conditionResult": true             }         ```          **Issue Frequency**         - `value`: A positive integer representing how many times the issue has to happen before the alert will fire.         ```json             {                 "type": "issue_occurrences",                 "comparison": {                     "value": 10                 },                 "conditionResult": true             }         ```          **De-escalation**         ```json             {                 "type": "issue_priority_deescalating",                 "comparison": true,                 "conditionResult": true             }         ```          **Issue Priority**         - `comparison`: The priority the issue must be for the alert to fire.             - `75`: High priority             - `50`: Medium priority             - `25`: Low priority         ```json             {                 "type": "issue_priority_greater_or_equal",                 "comparison": 75,                 "conditionResult": true             }         ```          **Number of Users Affected**         - `value`: A positive integer representing the number of users that must be affected before the alert will fire.         - `filters`: A list of additional sub-filters to evaluate before the alert will fire.         - `interval`: The time period in which to evaluate the value. e.g. Number of users affected by an issue is more than `value` in `interval`.             - `1min`: 1 minute             - `5min`: 5 minutes             - `15min`: 15 minutes             - `1hr`: 1 hour             - `1d`: 1 day             - `1w`: 1 week             - `30d`: 30 days         ```json             {                 "type": "event_unique_user_frequency_count",                 "comparison": {                     "value": 100,                     "filters": [{"key": "foo", "match": "eq", "value": "bar"}],                     "interval": "1h"                 },                 "conditionResult": true             }         ```          **Number of Events**         - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire         - `interval`: The time period in which to evaluate the value. e.g. Number of events in an issue is more than `value` in `interval`.             - `1min`: 1 minute             - `5min`: 5 minutes             - `15min`: 15 minutes             - `1hr`: 1 hour             - `1d`: 1 day             - `1w`: 1 week             - `30d`: 30 days         ```json             {                 "type": "event_frequency_count",                 "comparison": {                     "value": 100,                     "interval": "1h"                 },                 "conditionResult": true             }         ```          **Percent of Events**         - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire         - `interval`: The time period in which to evaluate the value. e.g. Number of events in an issue is `comparisonInterval` percent higher `value` compared to `interval`.             - `1min`: 1 minute             - `5min`: 5 minutes             - `15min`: 15 minutes             - `1hr`: 1 hour             - `1d`: 1 day             - `1w`: 1 week             - `30d`: 30 days         - `comparisonInterval`: The time period to compare against. See `interval` for options.         ```json             {                 "type": "event_frequency_percent",                 "comparison": {                     "value": 100,                     "interval": "1h",                     "comparisonInterval": "1w"                 },                 "conditionResult": true             }          ```          **Percentage of Sessions Affected Count**         - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire         - `interval`: The time period in which to evaluate the value. e.g. Percentage of sessions affected by an issue is more than `value` in `interval`.             - `1min`: 1 minute             - `5min`: 5 minutes             - `15min`: 15 minutes             - `1hr`: 1 hour             - `1d`: 1 day             - `1w`: 1 week             - `30d`: 30 days         ```json             {                 "type": "percent_sessions_count",                 "comparison": {                     "value": 10,                     "interval": "1h"                 },                 "conditionResult": true             }         ```          **Percentage of Sessions Affected Percent**         - `value`: A positive integer representing the number of events in an issue that must come in before the alert will fire         - `interval`: The time period in which to evaluate the value. e.g. Percentage of sessions affected by an issue is `comparisonInterval` percent higher `value` compared to `interval`.             - `1min`: 1 minute             - `5min`: 5 minutes             - `15min`: 15 minutes             - `1hr`: 1 hour             - `1d`: 1 day             - `1w`: 1 week             - `30d`: 30 days         - `comparisonInterval`: The time period to compare against. See `interval` for options.         ```json             {                 "type": "percent_sessions_percent",                 "comparison": {                     "value": 10,                     "interval": "1h"                 },                 "conditionResult": true             }         ```          **Event Attribute**         The event's `attribute` value `match` `value`          - `attribute`: The event attribute to match on. Valid values are: `message`, `platform`, `environment`, `type`, `error.handled`, `error.unhandled`, `error.main_thread`, `exception.type`, `exception.value`, `user.id`, `user.email`, `user.username`, `user.ip_address`, `http.method`, `http.url`, `http.status_code`, `sdk.name`, `stacktrace.code`, `stacktrace.module`, `stacktrace.filename`, `stacktrace.abs_path`, `stacktrace.package`, `unreal.crash_type`, `app.in_foreground`.         - `match`: The comparison operator             - `co`: Contains             - `nc`: Does not contain             - `eq`: Equals             - `ne`: Does not equal             - `sw`: Starts with             - `ew`: Ends with             - `is`: Is set             - `ns`: Is not set         - `value`: A string. Not required when match is `is` or `ns`.          ```json             {                 "type": "event_attribute",                 "comparison": {                     "match": "co",                     "value": "bar",                     "attribute": "message"                 },                 "conditionResult": true             }         ```          **Tagged Event**         The event's tags `key` match `value`         - `key`: The tag value         - `match`: The comparison operator             - `co`: Contains             - `nc`: Does not contain             - `eq`: Equals             - `ne`: Does not equal             - `sw`: Starts with             - `ew`: Ends with             - `is`: Is set             - `ns`: Is not set         - `value`: A string. Not required when match is `is` or `ns`.          ```json             {                 "type": "tagged_event",                 "comparison": {                     "key": "level",                     "match": "eq",                     "value": "error"                 },                 "conditionResult": true             }         ```          **Latest Release**         The event is from the latest release          ```json             {                 "type": "latest_release",                 "comparison": true,                 "conditionResult": true             }         ```          **Release Age**         ```json             {                 "type": "latest_adopted_release",                 "comparison": {                     "environment": "12345",                     "ageComparison": "older",                     "releaseAgeType": "oldest"                 },                 "conditionResult": true             }         ```          **Event Level**         The event's level is `match` `level`         - `match`: The comparison operator             - `eq`: Equal             - `gte`: Greater than or equal             - `lte`: Less than or equal         - `level`: The event level             - `50`: Fatal             - `40`: Error             - `30`: Warning             - `20`: Info             - `10`: Debug             - `0`: Sample          ```json             {                 "type": "level",                 "comparison": {                     "level": 50,                     "match": "eq"                 },                 "conditionResult": true             }         ```          ## Actions         A list of actions that take place when all required conditions and filters for the alert are met. See below for a list of possible actions.           **Notify on Preferred Channel**         - `data`: A dictionary with the fallthrough type option when choosing to notify Suggested Assignees. Leave empty if notifying a user or team.             - `fallthroughType`                 - `ActiveMembers`                 - `AllMembers`                 - `NoOne`         - `config`: A dictionary with the configuration options for notification.             - `targetType`: The type of recipient to notify                 - `user`: User                 - `team`: Team                 - `issue_owners`: Suggested Assignees             - `targetDisplay`: null             - `targetIdentifier`: The id of the user or team to notify. Leave null for Suggested Assignees.          ```json             {                 "type":"email",                 "integrationId":null,                 "data":{},                 "config":{                     "targetType":"user",                     "targetDisplay":null,                     "targetIdentifier":"232692"                 },                 "status":"active"             },             {                 "type":"email",                 "integrationId":null,                 "data":{                     "fallthroughType":"ActiveMembers"                 },                 "config":{                     "targetType":"issue_owners",                     "targetDisplay":null,                     "targetIdentifier":""}                 ,                 "status":"active"             }         ```         **Notify on Slack**         - `targetDisplay`: The name of the channel to notify in.         `integrationId`: The stringified ID of the integration.          ```json             {                 "type":"slack",                 "config":{                     "targetType":"specific",                     "targetIdentifier":"",                     "targetDisplay":"notify-errors"                 },                 "integrationId":"1",                 "data":{},                 "status":"active"             }         ```          **Notify on PagerDuty**         - `targetDisplay`: The name of the service to create the ticket in.         - `integrationId`: The stringified ID of the integration.         - `data["priority"]`: The severity level for the notification.          ```json             {                 "type":"pagerduty",                 "config":{                     "targetType":"specific",                     "targetIdentifier":"123456",                     "targetDisplay":"Error Service"                     },                 "integrationId":"2345",                 "data":{                     "priority":"default"                 },                 "status":"active"             }         ```          **Notify on Discord**         - `targetDisplay`: The name of the service to create the ticket in.         - `integrationId`: The stringified ID of the integration.         - `data["tags"]`: Comma separated list of tags to add to the notification.          ```json             {                 "type":"discord",                 "config":{                     "targetType":"specific",                     "targetIdentifier":"12345",                     "targetDisplay":"",                     },                 "integrationId":"1234",                 "data":{                     "tags":"transaction,environment"                 },                 "status":"active"             }         ```          **Notify on MSTeams**         - `targetIdentifier` - The integration ID associated with the Microsoft Teams team.         - `targetDisplay` - The name of the channel to send the notification to.         - `integrationId`: The stringified ID of the integration.         ```json             {                 "type":"msteams",                 "config":{                     "targetType":"specific",                     "targetIdentifier":"19:a4b3kghaghgkjah357y6847@thread.skype",                     "targetDisplay":"notify-errors"                 },                 "integrationId":"1",                 "data":{},                 "status":"active"             }         ```          **Notify on OpsGenie**         - `targetDisplay`: The name of the Opsgenie team.         - `targetIdentifier`: The ID of the Opsgenie team to send the notification to.         - `integrationId`: The stringified ID of the integration.         - `data["priority"]`: The priority level for the notification.          ```json             {                 "type":"opsgenie",                 "config":{                     "targetType":"specific",                     "targetIdentifier":"123456-Error-Service",                     "targetDisplay":"Error Service"                     },                 "integrationId":"2345",                 "data":{                     "priority":"P3"                 },                 "status":"active"             }         ```          **Notify on Azure DevOps**         - `integrationId`: The stringified ID of the integration.         - `data` - A list of any fields you want to include in the ticket as objects.          ```json             {                 "type":"vsts",                 "config":{                     "targetType":"specific",                     "targetIdentifier":",                     "targetDisplay":""                     },                 "integrationId":"2345",                 "data":{...},                 "status":"active"             }         ```          **Create a Jira ticket**         - `integrationId`: The stringified ID of the integration.         - `data` - A list of any fields you want to include in the ticket as objects.          ```json             {                 "type":"jira",                 "config":{                     "targetType":"specific",                     "targetIdentifier":",                     "targetDisplay":""                     },                 "integrationId":"2345",                 "data":{...},                 "status":"active"             }         ```          **Create a Jira Server ticket**         - `integrationId`: The stringified ID of the integration.         - `data` - A list of any fields you want to include in the ticket as objects.          ```json             {                 "type":"jira_server",                 "config":{                     "targetType":"specific",                     "targetIdentifier":",                     "targetDisplay":""                     },                 "integrationId":"2345",                 "data":{...},                 "status":"active"             }         ```          **Create a GitHub issue**         - `integrationId`: The stringified ID of the integration.         - `data` - A list of any fields you want to include in the ticket as objects.          ```json             {                 "type":"github",                 "config":{                     "targetType":"specific",                     "targetIdentifier":",                     "targetDisplay":""                     },                 "integrationId":"2345",                 "data":{                   "additional_fields": {                       "assignee": "",                       "integration": "2345",                       "labels": [],                       "repo": "example-repo",                   },                   "dynamic_form_fields": [                       {                         "choices": [["YourOrg/example-repo", "example-repo"]],                         "default": "YourOrg/example-repo",                         "label": "GitHub Repository",                         "name": "repo",                         "required": true                         "type": "select",                         "updatesForm": true,                         "url": "/extensions/github/search/example-repo/1234567/",                       },                   ],                 },                 "status":"active"             }         ```          */
    action_filters?: ({ [key: string]: unknown })[];
    /**              The ID user or team who owns the monitor or alert prefaced by the string 'user' or 'team'.              **User**             ```json                 "user:123456"             ```              **Team**             ```json                 "team:456789"             ```          */
    owner?: string | null;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the alert you'd like to query. */
    workflow_id: number;
  }) => Promise<{ id: string; name: string; organizationId: string; createdBy: string | null; dateCreated: string; dateUpdated: string; triggers: { id?: string; organizationId?: string; logicType?: string; conditions?: ({ id: string; type: string; comparison: boolean | number; conditionResult: boolean })[] | (unknown)[]; actions?: ({ id?: string; type?: string; integrationId?: string | null; data?: { [key: string]: string | undefined }; config?: { [key: string]: unknown }; status?: string })[] | (unknown)[] } | null; actionFilters: ({ id?: string; organizationId?: string; logicType?: string; conditions?: ({ id: string; type: string; comparison: boolean | number; conditionResult: boolean })[] | (unknown)[]; actions?: ({ id?: string; type?: string; integrationId?: string | null; data?: { [key: string]: string | undefined }; config?: { [key: string]: unknown }; status?: string })[] | (unknown)[] })[] | null; environment: string | null; config: { [key: string]: unknown }; detectorIds: (string)[] | null; enabled: boolean; lastTriggered: string | null; owner: string | null }>;

  /**
   * Deletes an alert.
   */
  deleteAnAlert: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the alert you'd like to query. */
    workflow_id: number;
  }) => Promise<undefined>;

  /**
   * Return details on an individual project.
   */
  retrieveAProject: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
  }) => Promise<{ stats?: unknown; transactionStats?: unknown; sessionStats?: unknown; id: string; slug: string; name: string; platform: string | null; dateCreated: string; isBookmarked: boolean; isMember: boolean; features: (string)[]; firstEvent: string | null; firstTransactionEvent: boolean; access: (string)[]; hasAccess: boolean; hasFeedbacks: boolean; hasFlags: boolean; hasMinifiedStackTrace: boolean; hasMonitors: boolean; hasNewFeedbacks: boolean; hasProfiles: boolean; hasReplays: boolean; hasSessions: boolean; hasInsightsHttp: boolean; hasInsightsDb: boolean; hasInsightsAssets: boolean; hasInsightsAppStart: boolean; hasInsightsScreenLoad: boolean; hasInsightsVitals: boolean; hasInsightsCaches: boolean; hasInsightsQueues: boolean; hasInsightsAgentMonitoring: boolean; hasInsightsMCP: boolean; hasLogs: boolean; hasTraceMetrics: boolean; isInternal: boolean; isPublic: boolean; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; color: string; status: string; team?: { id: string; name: string; slug: string }; teams: ({ id: string; name: string; slug: string })[]; latestRelease: { version: string } | null; options: { [key: string]: unknown }; digestsMinDelay: number; digestsMaxDelay: number; subjectPrefix: string; allowedDomains: (string)[]; resolveAge: number; dataScrubber: boolean; dataScrubberDefaults: boolean; safeFields: (string)[]; storeCrashReports: number | null; sensitiveFields: (string)[]; subjectTemplate: string; securityToken: string; securityTokenHeader: string | null; verifySSL: boolean; scrubIPAddresses: boolean; scrapeJavaScript: boolean; highlightTags: (string)[]; highlightContext: { [key: string]: unknown }; highlightPreset: { tags: (string)[]; context: { [key: string]: (string)[] | undefined } }; groupingConfig: string; derivedGroupingEnhancements: string; groupingEnhancements: string; secondaryGroupingExpiry: number; secondaryGroupingConfig: string | null; fingerprintingRules: string; organization: { features?: (string)[]; extraOptions?: { [key: string]: { [key: string]: unknown } | undefined }; access?: (string)[]; onboardingTasks?: ({ task: string | null; status: string; completionSeen: string | null; dateCompleted: string; data: unknown })[]; id: string; slug: string; status: { id: string; name: string }; name: string; dateCreated: string; isEarlyAdopter: boolean; require2FA: boolean; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; links: { organizationUrl: string; regionUrl: string }; hasAuthProvider: boolean; allowMemberInvite: boolean; allowMemberProjectCreation: boolean; allowSuperuserAccess: boolean }; plugins: ({ id: string; name: string; slug: string; shortName: string; type: string; canDisable: boolean; isTestable: boolean; hasConfiguration: boolean; metadata: { [key: string]: unknown }; contexts: (string)[]; status: string; assets: (unknown)[]; doc: string; firstPartyAlternative: unknown; deprecationDate: unknown; altIsSentryApp: unknown; enabled: boolean; version: string; author: { [key: string]: string | undefined }; isDeprecated: boolean; isHidden: boolean; description: string; features: (string)[]; featureDescriptions: ({ [key: string]: string | undefined })[]; resourceLinks: ({ [key: string]: string | undefined })[] })[]; platforms: (string)[]; processingIssues: number; defaultEnvironment: string | null; relayPiiConfig: string | null; builtinSymbolSources: (string)[]; dynamicSamplingBiases: ({ [key: string]: string | boolean | undefined })[]; symbolSources: string; isDynamicallySampled: boolean; tempestFetchScreenshots: boolean; autofixAutomationTuning: string; seerScannerAutomation: boolean; seerNightshiftTweaks: unknown; scmSourceContextEnabled: boolean; debugFilesRole: string | null }>;

  /**
   * Update various attributes and configurable settings for the given project.  Note that solely having the **`project:read`** scope restricts updatable settings to `isBookmarked`, `autofixAutomationTuning`, `seerScannerAutomation`, `preprodSizeStatusChecksEnabled`, `preprodSizeStatusChecksRules`, `preprodSizeEnabledQuery`, `preprodDistributionEnabledQuery`, `preprodSizeEnabledByCustomer`, `preprodDistributionEnabledByCustomer`, and `preprodDistributionPrCommentsEnabledByCustomer`.
   */
  updateAProject: (input: {
    /** Enables starring the project within the projects tab. Can be updated with **`project:read`** permission. */
    isBookmarked?: boolean;
    /** The name for the project */
    name?: string;
    /** Uniquely identifies a project and is used for the interface. */
    slug?: string;
    /** The platform for the project */
    platform?: string | null;
    /** Custom prefix for emails from this project. */
    subjectPrefix?: string;
    /** The email subject to use (excluding the prefix) for individual alerts. Here are the list of variables you can use: - `$title` - `$shortID` - `$projectID` - `$orgID` - `${tag:key}` - such as `${tag:environment}` or `${tag:release}`. */
    subjectTemplate?: string;
    /** Automatically resolve an issue if it hasn't been seen for this many hours. Set to `0` to disable auto-resolve. */
    resolveAge?: number | null;
    /** A JSON mapping of context types to lists of strings for their keys. E.g. `{'user': ['id', 'email']}` */
    highlightContext?: { [key: string]: unknown };
    /** A list of strings with tag keys to highlight on this project's issues. E.g. `['release', 'environment']` */
    highlightTags?: (string)[];
    /** Enable on-demand source context fetching from SCM integrations for stack traces. */
    scmSourceContextEnabled?: boolean;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
  }) => Promise<{ stats?: unknown; transactionStats?: unknown; sessionStats?: unknown; id: string; slug: string; name: string; platform: string | null; dateCreated: string; isBookmarked: boolean; isMember: boolean; features: (string)[]; firstEvent: string | null; firstTransactionEvent: boolean; access: (string)[]; hasAccess: boolean; hasFeedbacks: boolean; hasFlags: boolean; hasMinifiedStackTrace: boolean; hasMonitors: boolean; hasNewFeedbacks: boolean; hasProfiles: boolean; hasReplays: boolean; hasSessions: boolean; hasInsightsHttp: boolean; hasInsightsDb: boolean; hasInsightsAssets: boolean; hasInsightsAppStart: boolean; hasInsightsScreenLoad: boolean; hasInsightsVitals: boolean; hasInsightsCaches: boolean; hasInsightsQueues: boolean; hasInsightsAgentMonitoring: boolean; hasInsightsMCP: boolean; hasLogs: boolean; hasTraceMetrics: boolean; isInternal: boolean; isPublic: boolean; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; color: string; status: string; team?: { id: string; name: string; slug: string }; teams: ({ id: string; name: string; slug: string })[]; latestRelease: { version: string } | null; options: { [key: string]: unknown }; digestsMinDelay: number; digestsMaxDelay: number; subjectPrefix: string; allowedDomains: (string)[]; resolveAge: number; dataScrubber: boolean; dataScrubberDefaults: boolean; safeFields: (string)[]; storeCrashReports: number | null; sensitiveFields: (string)[]; subjectTemplate: string; securityToken: string; securityTokenHeader: string | null; verifySSL: boolean; scrubIPAddresses: boolean; scrapeJavaScript: boolean; highlightTags: (string)[]; highlightContext: { [key: string]: unknown }; highlightPreset: { tags: (string)[]; context: { [key: string]: (string)[] | undefined } }; groupingConfig: string; derivedGroupingEnhancements: string; groupingEnhancements: string; secondaryGroupingExpiry: number; secondaryGroupingConfig: string | null; fingerprintingRules: string; organization: { features?: (string)[]; extraOptions?: { [key: string]: { [key: string]: unknown } | undefined }; access?: (string)[]; onboardingTasks?: ({ task: string | null; status: string; completionSeen: string | null; dateCompleted: string; data: unknown })[]; id: string; slug: string; status: { id: string; name: string }; name: string; dateCreated: string; isEarlyAdopter: boolean; require2FA: boolean; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; links: { organizationUrl: string; regionUrl: string }; hasAuthProvider: boolean; allowMemberInvite: boolean; allowMemberProjectCreation: boolean; allowSuperuserAccess: boolean }; plugins: ({ id: string; name: string; slug: string; shortName: string; type: string; canDisable: boolean; isTestable: boolean; hasConfiguration: boolean; metadata: { [key: string]: unknown }; contexts: (string)[]; status: string; assets: (unknown)[]; doc: string; firstPartyAlternative: unknown; deprecationDate: unknown; altIsSentryApp: unknown; enabled: boolean; version: string; author: { [key: string]: string | undefined }; isDeprecated: boolean; isHidden: boolean; description: string; features: (string)[]; featureDescriptions: ({ [key: string]: string | undefined })[]; resourceLinks: ({ [key: string]: string | undefined })[] })[]; platforms: (string)[]; processingIssues: number; defaultEnvironment: string | null; relayPiiConfig: string | null; builtinSymbolSources: (string)[]; dynamicSamplingBiases: ({ [key: string]: string | boolean | undefined })[]; symbolSources: string; isDynamicallySampled: boolean; tempestFetchScreenshots: boolean; autofixAutomationTuning: string; seerScannerAutomation: boolean; seerNightshiftTweaks: unknown; scmSourceContextEnabled: boolean; debugFilesRole: string | null }>;

  /**
   * Schedules a project for deletion.  Deletion happens asynchronously and therefore is not immediate. However once deletion has begun the state of a project changes and will be hidden from most public views.
   */
  deleteAProject: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
  }) => Promise<undefined>;

  /**
   * Lists a project's environments.
   */
  listAProjectSEnvironments: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
    /** The visibility of the environments to filter by. Defaults to `visible`. */
    visibility?: "all" | "hidden" | "visible";
  }) => Promise<({ id: string; name: string; isHidden: boolean })[]>;

  /**
   * Return details on a project environment.
   */
  retrieveAProjectEnvironment: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
    /** The name of the environment. */
    environment: string;
  }) => Promise<{ id: string; name: string; isHidden: boolean }>;

  /**
   * Update the visibility for a project environment.
   */
  updateAProjectEnvironment: (input: {
    /** Specify `true` to make the environment visible or `false` to make the environment hidden. */
    isHidden: boolean;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
    /** The name of the environment. */
    environment: string;
  }) => Promise<{ id: string; name: string; isHidden: boolean }>;

  /**
   * Return a list of events bound to a project.
   */
  listAProjectSErrorEvents: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
    /** The period of time for the query, will override the start & end parameters, a number followed by one of: - `d` for days - `h` for hours - `m` for minutes - `s` for seconds - `w` for weeks  For example, `24h`, to mean query data starting from 24 hours ago to now. */
    statsPeriod?: string;
    /** The start of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`. */
    start?: string;
    /** The end of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`. */
    end?: string;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
    /** Specify true to include the full event body, including the stacktrace, in the event payload. */
    full?: boolean;
    /** Return events in pseudo-random order. This is deterministic so an identical query will always return the same events in the same order. */
    sample?: boolean;
  }) => Promise<({ id: string; "event.type": string; groupID: string | null; eventID: string; projectID: string; message: string; title: string; location: string | null; culprit: string | null; user: { id?: string | null; email?: string | null; username?: string | null; ip_address?: string | null; name?: string | null; geo?: { [key: string]: string | undefined } | null; data?: { [key: string]: unknown } | null } | null; tags: ({ query?: string; key: string; value: string })[]; platform: string | null; dateCreated: string; crashFile: string | null; metadata: { [key: string]: unknown } | null })[]>;

  /**
   * Return details on an individual event.
   */
  retrieveAnEventForAProject: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
    /** The ID of the event. It is a 32-character hexadecimal string as reported by the client. */
    event_id: string;
    /** The name of environments to filter by. */
    environment?: (string)[];
  }) => Promise<{ id: string; groupID: string | null; eventID: string; projectID: string; message: string | null; title: string; location: string | null; user: { id?: string | null; email?: string | null; username?: string | null; ip_address?: string | null; name?: string | null; geo?: { [key: string]: string | undefined } | null; data?: { [key: string]: unknown } | null } | null; tags: ({ query?: string; key: string; value: string })[]; platform: string; dateReceived: string | null; contexts: { [key: string]: unknown } | null; size: number | null; entries: (unknown)[]; dist: string | null; sdk: { [key: string]: string | undefined }; context: { [key: string]: unknown } | null; packages: { [key: string]: unknown }; type: string; metadata: unknown; errors: (unknown)[]; occurrence: unknown; _meta: { [key: string]: unknown }; crashFile?: string | null; culprit?: string | null; dateCreated?: string; fingerprints?: (string)[]; groupingConfig?: unknown; startTimestamp?: string; endTimestamp?: string; measurements?: unknown; breakdowns?: unknown; release: { id?: number; commitCount?: number; data?: { [key: string]: unknown }; dateCreated?: string; dateReleased?: string | null; deployCount?: number; ref?: string | null; lastCommit?: { [key: string]: unknown } | null; lastDeploy?: { dateStarted?: string | null; url?: string | null; id: string; environment: string; dateFinished: string; name: string } | null; status?: string; url?: string | null; userAgent?: string | null; version?: string | null; versionInfo?: { description?: string; package: string | null; version: { [key: string]: unknown }; buildHash: string | null } | null } | null; userReport: { id: string; eventID: string; name: string | null; email: string | null; comments: string; dateCreated: string; user: { id: string; username: string | null; email: string | null; name: string | null; ipAddress: string | null; avatarUrl: string | null } | null; event: { id: string; eventID: string } } | null; sdkUpdates: ({ [key: string]: unknown })[]; resolvedWith: (string)[]; nextEventID: string | null; previousEventID: string | null }>;

  /**
   * Return a list of source map errors for a given event.
   */
  debugIssuesRelatedToSourceMapsForAGivenEvent: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
    /** The ID of the event. It is a 32-character hexadecimal string as reported by the client. */
    event_id: string;
    /** Index of the frame that should be used for source map resolution. */
    frame_idx: number;
    /** Index of the exception that should be used for source map resolution. */
    exception_idx: number;
  }) => Promise<{ errors: ({ type: string; message: string; data: { [key: string]: unknown } | null })[] }>;

  /**
   * Retrieve a list of debug information files for a given project.
   */
  listAProjectSDebugInformationFiles: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
    /** Substring filter matched against object name, debug ID, code ID, CPU name, and file headers. */
    query?: string;
    /** Filter results to debug information files matching the given debug ID. */
    debug_id?: string;
    /** Filter results to debug information files matching the given code ID. */
    code_id?: string;
    /** Restrict results to one or more file formats. */
    file_formats?: (string)[];
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
  }) => Promise<({ id: string; uuid: string; debugId: string; codeId: string | null; cpuName: string; objectName: string; symbolType: string; headers: { [key: string]: string | undefined }; size: number; sha1: string; dateCreated: string; data: { [key: string]: unknown } })[]>;

  /**
   * Retrieve a list of filters for a given project. `active` will be either a boolean or a list for the legacy browser filters.
   */
  listAProjectSDataFilters: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
  }) => Promise<({ id: string; active: boolean | (string)[] })[]>;

  /**
   * Update various inbound data filters for a project.
   */
  updateAnInboundDataFilter: (input: {
    /** Toggle the browser-extensions, localhost, filtered-transaction, or web-crawlers filter on or off. */
    active?: boolean;
    /**  Specifies which legacy browser filters should be active. Anything excluded from the list will be disabled. The options are: - `ie` - Internet Explorer Version 11 and lower - `edge` - Edge Version 110 and lower - `safari` - Safari Version 15 and lower - `firefox` - Firefox Version 110 and lower - `chrome` - Chrome Version 110 and lower - `opera` - Opera Version 99 and lower - `android` - Android Version 3 and lower - `opera_mini` - Opera Mini Version 34 and lower  Deprecated options: - `ie_pre_9` - Internet Explorer Version 8 and lower - `ie9` - Internet Explorer Version 9 - `ie10` - Internet Explorer Version 10 - `ie11` - Internet Explorer Version 11 - `safari_pre_6` - Safari Version 5 and lower - `opera_pre_15` - Opera Version 14 and lower - `opera_mini_pre_8` - Opera Mini Version 8 and lower - `android_pre_4` - Android Version 3 and lower - `edge_pre_79` - Edge Version 18 and lower (non Chromium based)  */
    subfilters?: ("ie" | "edge" | "safari" | "firefox" | "chrome" | "opera" | "android" | "opera_mini" | "ie_pre_9" | "ie9" | "ie10" | "ie11" | "opera_pre_15" | "android_pre_4" | "safari_pre_6" | "opera_mini_pre_8" | "edge_pre_79")[];
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
    /** The type of filter toggle to update. The options are: - `browser-extensions` - Filter out errors known to be caused by browser extensions. - `localhost` - Filter out events coming from localhost. This applies to both IPv4 (``127.0.0.1``) and IPv6 (``::1``) addresses. - `filtered-transaction` - Filter out transactions for healthcheck and ping endpoints. - `web-crawlers` - Filter out known web crawlers. Some crawlers may execute pages in incompatible ways which cause errors that are unlikely to be seen by a normal user. - `legacy-browser` - Filter out known errors from legacy browsers. Older browsers often give less accurate information, and while they may report valid issues, the context to understand them is incorrect or missing.  */
    filter_id: string;
  }) => Promise<undefined>;

  /**
   * Return a list of client keys bound to a project.
   */
  listAProjectSClientKeys: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
    /**  Filter client keys by `active` or `inactive`. Defaults to returning all keys if not specified.  */
    status?: string;
  }) => Promise<({ id: string; name: string; label: string; public: string | null; secret: string | null; projectId: number; isActive: boolean; rateLimit: { window: number; count: number } | null; dsn: { secret: string; public: string; csp: string; security: string; minidump: string; nel: string; unreal: string; crons: string; cdn: string; playstation: string; integration: string; otlp_traces: string; otlp_logs: string }; browserSdkVersion: string; browserSdk: { choices: ((string)[])[] }; dateCreated: string | null; dynamicSdkLoaderOptions: { hasReplay: boolean; hasPerformance: boolean; hasDebug: boolean; hasFeedback: boolean; hasLogsAndMetrics: boolean }; useCase?: string })[]>;

  /**
   * Create a new client key bound to a project.  The key's secret and public key are generated by the server.
   */
  createANewClientKey: (input: {
    /** The optional name of the key. If not provided it will be automatically generated. */
    name?: string | null;
    /** Applies a rate limit to cap the number of errors accepted during a given time window. To disable entirely set `rateLimit` to null. ```json {     "rateLimit": {         "window": 7200, // time in seconds         "count": 1000 // error cap     } } ``` */
    rateLimit?: { count?: number | null; window?: number | null };
    /** * `user` * `profiling` * `tempest` * `demo` */
    useCase?: "user" | "profiling" | "tempest" | "demo";
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
  }) => Promise<{ id: string; name: string; label: string; public: string | null; secret: string | null; projectId: number; isActive: boolean; rateLimit: { window: number; count: number } | null; dsn: { secret: string; public: string; csp: string; security: string; minidump: string; nel: string; unreal: string; crons: string; cdn: string; playstation: string; integration: string; otlp_traces: string; otlp_logs: string }; browserSdkVersion: string; browserSdk: { choices: ((string)[])[] }; dateCreated: string | null; dynamicSdkLoaderOptions: { hasReplay: boolean; hasPerformance: boolean; hasDebug: boolean; hasFeedback: boolean; hasLogsAndMetrics: boolean }; useCase?: string }>;

  /**
   * Return a client key bound to a project.
   */
  retrieveAClientKey: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
    /** The ID of the client key */
    key_id: string;
  }) => Promise<{ id: string; name: string; label: string; public: string | null; secret: string | null; projectId: number; isActive: boolean; rateLimit: { window: number; count: number } | null; dsn: { secret: string; public: string; csp: string; security: string; minidump: string; nel: string; unreal: string; crons: string; cdn: string; playstation: string; integration: string; otlp_traces: string; otlp_logs: string }; browserSdkVersion: string; browserSdk: { choices: ((string)[])[] }; dateCreated: string | null; dynamicSdkLoaderOptions: { hasReplay: boolean; hasPerformance: boolean; hasDebug: boolean; hasFeedback: boolean; hasLogsAndMetrics: boolean }; useCase?: string }>;

  /**
   * Update various settings for a client key.
   */
  updateAClientKey: (input: {
    /** The name for the client key */
    name?: string;
    /** Activate or deactivate the client key. */
    isActive?: boolean;
    /** Applies a rate limit to cap the number of errors accepted during a given time window. To disable entirely set `rateLimit` to null. ```json {     "rateLimit": {         "window": 7200, // time in seconds         "count": 1000 // error cap     } } ``` */
    rateLimit?: { count?: number | null; window?: number | null };
    /** The Sentry Javascript SDK version to use. The currently supported options are:  * `latest` - Most recent version * `7.x` - Version 7 releases */
    browserSdkVersion?: "latest" | "7.x";
    /** Configures multiple options for the Javascript Loader Script. - `Performance Monitoring` - `Debug Bundles & Logging` - `Session Replay` - Note that the loader will load the ES6 bundle instead of the ES5 bundle. - `User Feedback` - Note that the loader will load the ES6 bundle instead of the ES5 bundle. - `Logs and Metrics` - Note that the loader will load the ES6 bundle instead of the ES5 bundle. Requires SDK >= 10.0.0. ```json {     "dynamicSdkLoaderOptions": {         "hasReplay": true,         "hasPerformance": true,         "hasDebug": true,         "hasFeedback": true,         "hasLogsAndMetrics": true     } } ``` */
    dynamicSdkLoaderOptions?: { hasReplay?: boolean; hasPerformance?: boolean; hasDebug?: boolean; hasFeedback?: boolean; hasLogsAndMetrics?: boolean };
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
    /** The ID of the key to update. */
    key_id: string;
  }) => Promise<{ id: string; name: string; label: string; public: string | null; secret: string | null; projectId: number; isActive: boolean; rateLimit: { window: number; count: number } | null; dsn: { secret: string; public: string; csp: string; security: string; minidump: string; nel: string; unreal: string; crons: string; cdn: string; playstation: string; integration: string; otlp_traces: string; otlp_logs: string }; browserSdkVersion: string; browserSdk: { choices: ((string)[])[] }; dateCreated: string | null; dynamicSdkLoaderOptions: { hasReplay: boolean; hasPerformance: boolean; hasDebug: boolean; hasFeedback: boolean; hasLogsAndMetrics: boolean }; useCase?: string }>;

  /**
   * Delete a client key for a given project.
   */
  deleteAClientKey: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
    /** The ID of the key to delete. */
    key_id: string;
  }) => Promise<undefined>;

  /**
   * Returns a list of active organization members that belong to any team assigned to the project.
   */
  listAProjectSOrganizationMembers: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
  }) => Promise<({ externalUsers?: ({ externalId?: string; userId?: string; teamId?: string; id: string; provider: string; externalName: string; integrationId: string })[]; id: string; email: string; name: string; user?: { identities?: ({ id: string; name: string; organization: { slug: string; name: string }; provider: { id: string; name: string }; dateVerified: string; dateSynced: string })[]; avatar?: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; authenticators?: (unknown)[]; canReset2fa?: boolean; id: string; name: string; username: string; email: string; avatarUrl: string; isActive: boolean; isSuspended: boolean; hasPasswordAuth: boolean; isManaged: boolean; dateJoined: string; lastLogin: string | null; has2fa: boolean; lastActive: string | null; isSuperuser: boolean; isStaff: boolean; experiments: { [key: string]: unknown }; emails: ({ id: string; email: string; is_verified: boolean })[] }; orgRole: string; pending: boolean; expired: boolean; flags: { "idp:provisioned": boolean; "idp:role-restricted": boolean; "sso:linked": boolean; "sso:invalid": boolean; "member-limit:restricted": boolean; "partnership:restricted": boolean }; dateCreated: string; inviteStatus: string; inviterName: string | null })[]>;

  /**
   * Retrieves details for a monitor.
   */
  retrieveAMonitorForAProject: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
    /** The ID or slug of the monitor. */
    monitor_id_or_slug: string;
  }) => Promise<{ alertRule?: { targets: ({ targetIdentifier: number; targetType: string })[]; environment: string }; id: string; name: string; slug: string; status: string; isMuted: boolean; isUpserting: boolean; config: { schedule_type: "crontab" | "interval"; schedule: string | (number)[]; checkin_margin: number | null; max_runtime: number | null; timezone: string | null; failure_issue_threshold: number | null; recovery_threshold: number | null; alert_rule_id: number | null }; dateCreated: string; project: { stats?: unknown; transactionStats?: unknown; sessionStats?: unknown; id: string; slug: string; name: string; platform: string | null; dateCreated: string; isBookmarked: boolean; isMember: boolean; features: (string)[]; firstEvent: string | null; firstTransactionEvent: boolean; access: (string)[]; hasAccess: boolean; hasFeedbacks: boolean; hasFlags: boolean; hasMinifiedStackTrace: boolean; hasMonitors: boolean; hasNewFeedbacks: boolean; hasProfiles: boolean; hasReplays: boolean; hasSessions: boolean; hasInsightsHttp: boolean; hasInsightsDb: boolean; hasInsightsAssets: boolean; hasInsightsAppStart: boolean; hasInsightsScreenLoad: boolean; hasInsightsVitals: boolean; hasInsightsCaches: boolean; hasInsightsQueues: boolean; hasInsightsAgentMonitoring: boolean; hasInsightsMCP: boolean; hasLogs: boolean; hasTraceMetrics: boolean; isInternal: boolean; isPublic: boolean; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; color: string; status: string }; environments: { name: string; status: string; isMuted: boolean; dateCreated: string; lastCheckIn: string; nextCheckIn: string; nextCheckInLatest: string; activeIncident: { startingTimestamp: string; resolvingTimestamp: string; brokenNotice: { userNotifiedTimestamp: string; environmentMutedTimestamp: string } | null } | null }; owner: { type: "user" | "team"; id: string; name: string; email?: string } }>;

  /**
   * Update a monitor.
   */
  updateAMonitorForAProject: (input: {
    /** The project slug to associate the monitor to. */
    project: string;
    /** Name of the monitor. Used for notifications. If not set the slug will be derived from your monitor name. */
    name: string;
    /** The configuration for the monitor. */
    config: { schedule_type?: "crontab" | "interval"; schedule: unknown; checkin_margin?: number | null; max_runtime?: number | null; timezone?: "Africa/Abidjan" | "Africa/Accra" | "Africa/Addis_Ababa" | "Africa/Algiers" | "Africa/Asmara" | "Africa/Asmera" | "Africa/Bamako" | "Africa/Bangui" | "Africa/Banjul" | "Africa/Bissau" | "Africa/Blantyre" | "Africa/Brazzaville" | "Africa/Bujumbura" | "Africa/Cairo" | "Africa/Casablanca" | "Africa/Ceuta" | "Africa/Conakry" | "Africa/Dakar" | "Africa/Dar_es_Salaam" | "Africa/Djibouti" | "Africa/Douala" | "Africa/El_Aaiun" | "Africa/Freetown" | "Africa/Gaborone" | "Africa/Harare" | "Africa/Johannesburg" | "Africa/Juba" | "Africa/Kampala" | "Africa/Khartoum" | "Africa/Kigali" | "Africa/Kinshasa" | "Africa/Lagos" | "Africa/Libreville" | "Africa/Lome" | "Africa/Luanda" | "Africa/Lubumbashi" | "Africa/Lusaka" | "Africa/Malabo" | "Africa/Maputo" | "Africa/Maseru" | "Africa/Mbabane" | "Africa/Mogadishu" | "Africa/Monrovia" | "Africa/Nairobi" | "Africa/Ndjamena" | "Africa/Niamey" | "Africa/Nouakchott" | "Africa/Ouagadougou" | "Africa/Porto-Novo" | "Africa/Sao_Tome" | "Africa/Timbuktu" | "Africa/Tripoli" | "Africa/Tunis" | "Africa/Windhoek" | "America/Adak" | "America/Anchorage" | "America/Anguilla" | "America/Antigua" | "America/Araguaina" | "America/Argentina/Buenos_Aires" | "America/Argentina/Catamarca" | "America/Argentina/ComodRivadavia" | "America/Argentina/Cordoba" | "America/Argentina/Jujuy" | "America/Argentina/La_Rioja" | "America/Argentina/Mendoza" | "America/Argentina/Rio_Gallegos" | "America/Argentina/Salta" | "America/Argentina/San_Juan" | "America/Argentina/San_Luis" | "America/Argentina/Tucuman" | "America/Argentina/Ushuaia" | "America/Aruba" | "America/Asuncion" | "America/Atikokan" | "America/Atka" | "America/Bahia" | "America/Bahia_Banderas" | "America/Barbados" | "America/Belem" | "America/Belize" | "America/Blanc-Sablon" | "America/Boa_Vista" | "America/Bogota" | "America/Boise" | "America/Buenos_Aires" | "America/Cambridge_Bay" | "America/Campo_Grande" | "America/Cancun" | "America/Caracas" | "America/Catamarca" | "America/Cayenne" | "America/Cayman" | "America/Chicago" | "America/Chihuahua" | "America/Ciudad_Juarez" | "America/Coral_Harbour" | "America/Cordoba" | "America/Costa_Rica" | "America/Coyhaique" | "America/Creston" | "America/Cuiaba" | "America/Curacao" | "America/Danmarkshavn" | "America/Dawson" | "America/Dawson_Creek" | "America/Denver" | "America/Detroit" | "America/Dominica" | "America/Edmonton" | "America/Eirunepe" | "America/El_Salvador" | "America/Ensenada" | "America/Fort_Nelson" | "America/Fort_Wayne" | "America/Fortaleza" | "America/Glace_Bay" | "America/Godthab" | "America/Goose_Bay" | "America/Grand_Turk" | "America/Grenada" | "America/Guadeloupe" | "America/Guatemala" | "America/Guayaquil" | "America/Guyana" | "America/Halifax" | "America/Havana" | "America/Hermosillo" | "America/Indiana/Indianapolis" | "America/Indiana/Knox" | "America/Indiana/Marengo" | "America/Indiana/Petersburg" | "America/Indiana/Tell_City" | "America/Indiana/Vevay" | "America/Indiana/Vincennes" | "America/Indiana/Winamac" | "America/Indianapolis" | "America/Inuvik" | "America/Iqaluit" | "America/Jamaica" | "America/Jujuy" | "America/Juneau" | "America/Kentucky/Louisville" | "America/Kentucky/Monticello" | "America/Knox_IN" | "America/Kralendijk" | "America/La_Paz" | "America/Lima" | "America/Los_Angeles" | "America/Louisville" | "America/Lower_Princes" | "America/Maceio" | "America/Managua" | "America/Manaus" | "America/Marigot" | "America/Martinique" | "America/Matamoros" | "America/Mazatlan" | "America/Mendoza" | "America/Menominee" | "America/Merida" | "America/Metlakatla" | "America/Mexico_City" | "America/Miquelon" | "America/Moncton" | "America/Monterrey" | "America/Montevideo" | "America/Montreal" | "America/Montserrat" | "America/Nassau" | "America/New_York" | "America/Nipigon" | "America/Nome" | "America/Noronha" | "America/North_Dakota/Beulah" | "America/North_Dakota/Center" | "America/North_Dakota/New_Salem" | "America/Nuuk" | "America/Ojinaga" | "America/Panama" | "America/Pangnirtung" | "America/Paramaribo" | "America/Phoenix" | "America/Port-au-Prince" | "America/Port_of_Spain" | "America/Porto_Acre" | "America/Porto_Velho" | "America/Puerto_Rico" | "America/Punta_Arenas" | "America/Rainy_River" | "America/Rankin_Inlet" | "America/Recife" | "America/Regina" | "America/Resolute" | "America/Rio_Branco" | "America/Rosario" | "America/Santa_Isabel" | "America/Santarem" | "America/Santiago" | "America/Santo_Domingo" | "America/Sao_Paulo" | "America/Scoresbysund" | "America/Shiprock" | "America/Sitka" | "America/St_Barthelemy" | "America/St_Johns" | "America/St_Kitts" | "America/St_Lucia" | "America/St_Thomas" | "America/St_Vincent" | "America/Swift_Current" | "America/Tegucigalpa" | "America/Thule" | "America/Thunder_Bay" | "America/Tijuana" | "America/Toronto" | "America/Tortola" | "America/Vancouver" | "America/Virgin" | "America/Whitehorse" | "America/Winnipeg" | "America/Yakutat" | "America/Yellowknife" | "Antarctica/Casey" | "Antarctica/Davis" | "Antarctica/DumontDUrville" | "Antarctica/Macquarie" | "Antarctica/Mawson" | "Antarctica/McMurdo" | "Antarctica/Palmer" | "Antarctica/Rothera" | "Antarctica/South_Pole" | "Antarctica/Syowa" | "Antarctica/Troll" | "Antarctica/Vostok" | "Arctic/Longyearbyen" | "Asia/Aden" | "Asia/Almaty" | "Asia/Amman" | "Asia/Anadyr" | "Asia/Aqtau" | "Asia/Aqtobe" | "Asia/Ashgabat" | "Asia/Ashkhabad" | "Asia/Atyrau" | "Asia/Baghdad" | "Asia/Bahrain" | "Asia/Baku" | "Asia/Bangkok" | "Asia/Barnaul" | "Asia/Beirut" | "Asia/Bishkek" | "Asia/Brunei" | "Asia/Calcutta" | "Asia/Chita" | "Asia/Choibalsan" | "Asia/Chongqing" | "Asia/Chungking" | "Asia/Colombo" | "Asia/Dacca" | "Asia/Damascus" | "Asia/Dhaka" | "Asia/Dili" | "Asia/Dubai" | "Asia/Dushanbe" | "Asia/Famagusta" | "Asia/Gaza" | "Asia/Harbin" | "Asia/Hebron" | "Asia/Ho_Chi_Minh" | "Asia/Hong_Kong" | "Asia/Hovd" | "Asia/Irkutsk" | "Asia/Istanbul" | "Asia/Jakarta" | "Asia/Jayapura" | "Asia/Jerusalem" | "Asia/Kabul" | "Asia/Kamchatka" | "Asia/Karachi" | "Asia/Kashgar" | "Asia/Kathmandu" | "Asia/Katmandu" | "Asia/Khandyga" | "Asia/Kolkata" | "Asia/Krasnoyarsk" | "Asia/Kuala_Lumpur" | "Asia/Kuching" | "Asia/Kuwait" | "Asia/Macao" | "Asia/Macau" | "Asia/Magadan" | "Asia/Makassar" | "Asia/Manila" | "Asia/Muscat" | "Asia/Nicosia" | "Asia/Novokuznetsk" | "Asia/Novosibirsk" | "Asia/Omsk" | "Asia/Oral" | "Asia/Phnom_Penh" | "Asia/Pontianak" | "Asia/Pyongyang" | "Asia/Qatar" | "Asia/Qostanay" | "Asia/Qyzylorda" | "Asia/Rangoon" | "Asia/Riyadh" | "Asia/Saigon" | "Asia/Sakhalin" | "Asia/Samarkand" | "Asia/Seoul" | "Asia/Shanghai" | "Asia/Singapore" | "Asia/Srednekolymsk" | "Asia/Taipei" | "Asia/Tashkent" | "Asia/Tbilisi" | "Asia/Tehran" | "Asia/Tel_Aviv" | "Asia/Thimbu" | "Asia/Thimphu" | "Asia/Tokyo" | "Asia/Tomsk" | "Asia/Ujung_Pandang" | "Asia/Ulaanbaatar" | "Asia/Ulan_Bator" | "Asia/Urumqi" | "Asia/Ust-Nera" | "Asia/Vientiane" | "Asia/Vladivostok" | "Asia/Yakutsk" | "Asia/Yangon" | "Asia/Yekaterinburg" | "Asia/Yerevan" | "Atlantic/Azores" | "Atlantic/Bermuda" | "Atlantic/Canary" | "Atlantic/Cape_Verde" | "Atlantic/Faeroe" | "Atlantic/Faroe" | "Atlantic/Jan_Mayen" | "Atlantic/Madeira" | "Atlantic/Reykjavik" | "Atlantic/South_Georgia" | "Atlantic/St_Helena" | "Atlantic/Stanley" | "Australia/ACT" | "Australia/Adelaide" | "Australia/Brisbane" | "Australia/Broken_Hill" | "Australia/Canberra" | "Australia/Currie" | "Australia/Darwin" | "Australia/Eucla" | "Australia/Hobart" | "Australia/LHI" | "Australia/Lindeman" | "Australia/Lord_Howe" | "Australia/Melbourne" | "Australia/NSW" | "Australia/North" | "Australia/Perth" | "Australia/Queensland" | "Australia/South" | "Australia/Sydney" | "Australia/Tasmania" | "Australia/Victoria" | "Australia/West" | "Australia/Yancowinna" | "Brazil/Acre" | "Brazil/DeNoronha" | "Brazil/East" | "Brazil/West" | "CET" | "CST6CDT" | "Canada/Atlantic" | "Canada/Central" | "Canada/Eastern" | "Canada/Mountain" | "Canada/Newfoundland" | "Canada/Pacific" | "Canada/Saskatchewan" | "Canada/Yukon" | "Chile/Continental" | "Chile/EasterIsland" | "Cuba" | "EET" | "EST" | "EST5EDT" | "Egypt" | "Eire" | "Etc/GMT" | "Etc/GMT+0" | "Etc/GMT+1" | "Etc/GMT+10" | "Etc/GMT+11" | "Etc/GMT+12" | "Etc/GMT+2" | "Etc/GMT+3" | "Etc/GMT+4" | "Etc/GMT+5" | "Etc/GMT+6" | "Etc/GMT+7" | "Etc/GMT+8" | "Etc/GMT+9" | "Etc/GMT-0" | "Etc/GMT-1" | "Etc/GMT-10" | "Etc/GMT-11" | "Etc/GMT-12" | "Etc/GMT-13" | "Etc/GMT-14" | "Etc/GMT-2" | "Etc/GMT-3" | "Etc/GMT-4" | "Etc/GMT-5" | "Etc/GMT-6" | "Etc/GMT-7" | "Etc/GMT-8" | "Etc/GMT-9" | "Etc/GMT0" | "Etc/Greenwich" | "Etc/UCT" | "Etc/UTC" | "Etc/Universal" | "Etc/Zulu" | "Europe/Amsterdam" | "Europe/Andorra" | "Europe/Astrakhan" | "Europe/Athens" | "Europe/Belfast" | "Europe/Belgrade" | "Europe/Berlin" | "Europe/Bratislava" | "Europe/Brussels" | "Europe/Bucharest" | "Europe/Budapest" | "Europe/Busingen" | "Europe/Chisinau" | "Europe/Copenhagen" | "Europe/Dublin" | "Europe/Gibraltar" | "Europe/Guernsey" | "Europe/Helsinki" | "Europe/Isle_of_Man" | "Europe/Istanbul" | "Europe/Jersey" | "Europe/Kaliningrad" | "Europe/Kiev" | "Europe/Kirov" | "Europe/Kyiv" | "Europe/Lisbon" | "Europe/Ljubljana" | "Europe/London" | "Europe/Luxembourg" | "Europe/Madrid" | "Europe/Malta" | "Europe/Mariehamn" | "Europe/Minsk" | "Europe/Monaco" | "Europe/Moscow" | "Europe/Nicosia" | "Europe/Oslo" | "Europe/Paris" | "Europe/Podgorica" | "Europe/Prague" | "Europe/Riga" | "Europe/Rome" | "Europe/Samara" | "Europe/San_Marino" | "Europe/Sarajevo" | "Europe/Saratov" | "Europe/Simferopol" | "Europe/Skopje" | "Europe/Sofia" | "Europe/Stockholm" | "Europe/Tallinn" | "Europe/Tirane" | "Europe/Tiraspol" | "Europe/Ulyanovsk" | "Europe/Uzhgorod" | "Europe/Vaduz" | "Europe/Vatican" | "Europe/Vienna" | "Europe/Vilnius" | "Europe/Volgograd" | "Europe/Warsaw" | "Europe/Zagreb" | "Europe/Zaporozhye" | "Europe/Zurich" | "GB" | "GB-Eire" | "GMT" | "GMT+0" | "GMT-0" | "GMT0" | "Greenwich" | "HST" | "Hongkong" | "Iceland" | "Indian/Antananarivo" | "Indian/Chagos" | "Indian/Christmas" | "Indian/Cocos" | "Indian/Comoro" | "Indian/Kerguelen" | "Indian/Mahe" | "Indian/Maldives" | "Indian/Mauritius" | "Indian/Mayotte" | "Indian/Reunion" | "Iran" | "Israel" | "Jamaica" | "Japan" | "Kwajalein" | "Libya" | "MET" | "MST" | "MST7MDT" | "Mexico/BajaNorte" | "Mexico/BajaSur" | "Mexico/General" | "NZ" | "NZ-CHAT" | "Navajo" | "PRC" | "PST8PDT" | "Pacific/Apia" | "Pacific/Auckland" | "Pacific/Bougainville" | "Pacific/Chatham" | "Pacific/Chuuk" | "Pacific/Easter" | "Pacific/Efate" | "Pacific/Enderbury" | "Pacific/Fakaofo" | "Pacific/Fiji" | "Pacific/Funafuti" | "Pacific/Galapagos" | "Pacific/Gambier" | "Pacific/Guadalcanal" | "Pacific/Guam" | "Pacific/Honolulu" | "Pacific/Johnston" | "Pacific/Kanton" | "Pacific/Kiritimati" | "Pacific/Kosrae" | "Pacific/Kwajalein" | "Pacific/Majuro" | "Pacific/Marquesas" | "Pacific/Midway" | "Pacific/Nauru" | "Pacific/Niue" | "Pacific/Norfolk" | "Pacific/Noumea" | "Pacific/Pago_Pago" | "Pacific/Palau" | "Pacific/Pitcairn" | "Pacific/Pohnpei" | "Pacific/Ponape" | "Pacific/Port_Moresby" | "Pacific/Rarotonga" | "Pacific/Saipan" | "Pacific/Samoa" | "Pacific/Tahiti" | "Pacific/Tarawa" | "Pacific/Tongatapu" | "Pacific/Truk" | "Pacific/Wake" | "Pacific/Wallis" | "Pacific/Yap" | "Poland" | "Portugal" | "ROC" | "ROK" | "Singapore" | "Turkey" | "UCT" | "US/Alaska" | "US/Aleutian" | "US/Arizona" | "US/Central" | "US/East-Indiana" | "US/Eastern" | "US/Hawaii" | "US/Indiana-Starke" | "US/Michigan" | "US/Mountain" | "US/Pacific" | "US/Samoa" | "UTC" | "Universal" | "W-SU" | "WET" | "Zulu" | "localtime" | ""; failure_issue_threshold?: number | null; recovery_threshold?: number | null };
    /** Uniquely identifies your monitor within your organization. Changing this slug will require updates to any instrumented check-in calls. */
    slug?: string;
    /** Status of the monitor. Disabled monitors will not accept events and will not count towards the monitor quota.  * `active` * `disabled` */
    status?: "active" | "disabled";
    /** The ID of the team or user that owns the monitor. (eg. user:51 or team:6) */
    owner?: string | null;
    /** Disable creation of monitor incidents */
    is_muted?: boolean;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
    /** The ID or slug of the monitor. */
    monitor_id_or_slug: string;
  }) => Promise<{ alertRule?: { targets: ({ targetIdentifier: number; targetType: string })[]; environment: string }; id: string; name: string; slug: string; status: string; isMuted: boolean; isUpserting: boolean; config: { schedule_type: "crontab" | "interval"; schedule: string | (number)[]; checkin_margin: number | null; max_runtime: number | null; timezone: string | null; failure_issue_threshold: number | null; recovery_threshold: number | null; alert_rule_id: number | null }; dateCreated: string; project: { stats?: unknown; transactionStats?: unknown; sessionStats?: unknown; id: string; slug: string; name: string; platform: string | null; dateCreated: string; isBookmarked: boolean; isMember: boolean; features: (string)[]; firstEvent: string | null; firstTransactionEvent: boolean; access: (string)[]; hasAccess: boolean; hasFeedbacks: boolean; hasFlags: boolean; hasMinifiedStackTrace: boolean; hasMonitors: boolean; hasNewFeedbacks: boolean; hasProfiles: boolean; hasReplays: boolean; hasSessions: boolean; hasInsightsHttp: boolean; hasInsightsDb: boolean; hasInsightsAssets: boolean; hasInsightsAppStart: boolean; hasInsightsScreenLoad: boolean; hasInsightsVitals: boolean; hasInsightsCaches: boolean; hasInsightsQueues: boolean; hasInsightsAgentMonitoring: boolean; hasInsightsMCP: boolean; hasLogs: boolean; hasTraceMetrics: boolean; isInternal: boolean; isPublic: boolean; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; color: string; status: string }; environments: { name: string; status: string; isMuted: boolean; dateCreated: string; lastCheckIn: string; nextCheckIn: string; nextCheckInLatest: string; activeIncident: { startingTimestamp: string; resolvingTimestamp: string; brokenNotice: { userNotifiedTimestamp: string; environmentMutedTimestamp: string } | null } | null }; owner: { type: "user" | "team"; id: string; name: string; email?: string } }>;

  /**
   * Delete a monitor or monitor environments.
   */
  deleteAMonitorOrMonitorEnvironmentsForAProject: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
    /** The ID or slug of the monitor. */
    monitor_id_or_slug: string;
    /** The name of environments to filter by. */
    environment?: (string)[];
  }) => Promise<undefined>;

  /**
   * Retrieve a list of check-ins for a monitor
   */
  retrieveCheckInsForAMonitorByProject: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
    /** The ID or slug of the monitor. */
    monitor_id_or_slug: string;
  }) => Promise<({ groups?: (string)[]; id: string; environment: string; status: string; duration: number | null; dateCreated: string; dateAdded: string; dateUpdated: string; dateInProgress: string | null; dateClock: string; expectedTime: string; monitorConfig: { schedule_type: "crontab" | "interval"; schedule: string | (number)[]; checkin_margin: number | null; max_runtime: number | null; timezone: string | null; failure_issue_threshold: number | null; recovery_threshold: number | null; alert_rule_id: number | null } })[]>;

  /**
   * Returns details on a project's ownership configuration.
   */
  retrieveOwnershipConfigurationForAProject: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
  }) => Promise<{ schema?: { $version: number; rules: ({ matcher: { type: string; pattern: string }; owners: ({ type: string; name: string; id?: string })[] })[] } | null; raw: string; fallthrough: boolean; dateCreated: string; lastUpdated: string; isActive: boolean; autoAssignment: string; codeownersAutoSync: boolean }>;

  /**
   * Updates ownership configurations for a project. Note that only the attributes submitted are modified.
   */
  updateOwnershipConfigurationForAProject: (input: {
    /** Raw input for ownership configuration. See the [Ownership Rules Documentation](/product/issues/ownership-rules/) to learn more. */
    raw?: string;
    /** A boolean determining who to assign ownership to when an ownership rule has no match. If set to `True`, all project members are made owners. Otherwise, no owners are set. */
    fallthrough?: boolean;
    /** Auto-assignment settings. The available options are: - Auto Assign to Issue Owner - Auto Assign to Suspect Commits - Turn off Auto-Assignment */
    autoAssignment?: string;
    /** Set to `True` to sync issue owners with CODEOWNERS updates in a release. */
    codeownersAutoSync?: boolean;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
  }) => Promise<{ schema?: { $version: number; rules: ({ matcher: { type: string; pattern: string }; owners: ({ type: string; name: string; id?: string })[] })[] } | null; raw: string; fallthrough: boolean; dateCreated: string; lastUpdated: string; isActive: boolean; autoAssignment: string; codeownersAutoSync: boolean }>;

  /**
   * Retrieve the current Size Analysis status check rules configured for a project.  Use this endpoint after receiving a `size_analysis.completed` webhook when you want external CI to evaluate the same Size Analysis status check thresholds that Sentry uses. The endpoint returns the current project configuration, not a historical snapshot from when the webhook was emitted.  The response includes whether status check enforcement is enabled and the normalized rule list Sentry uses when evaluating Size Analysis thresholds.  This endpoint requires a bearer token with `project:read` access. Project distribution tokens are not supported.  Response notes:  - `enabled: false` means status-check enforcement is disabled for the project. - `rules: []` means there are no configured thresholds to evaluate. - `value` is returned as a string. For `absolute` and `absolute_diff`   measurements it is a byte value; for `relative_diff` it is a percentage. - `filterQuery` is the original configured filter string. - `filters` is the machine-readable version of `filterQuery`. - `filters: []` means the rule has no filters and applies to all builds. - `filters: null` means the saved filter query could not be parsed; Sentry's   status check trigger treats that rule as non-matching.  Rule evaluation semantics:  - Threshold comparisons are strict: a rule triggers only when the computed value   is greater than the configured threshold, not greater than or equal to it. - `absolute_diff` and `relative_diff` require a matching base metric/build. - `relative_diff` does not trigger when the base size is zero. - `artifactType` identifies the artifact scope the rule evaluates.   `main_artifact`, `watch_artifact`, `android_dynamic_feature_artifact`,   and `app_clip_artifact` target their matching artifact metric.   `all_artifacts` evaluates all available artifact metrics. - Rule filters support the keys `app_id`, `git_head_ref`,   `build_configuration_name`, and `platform_name`. - Filter objects are combined with AND. Multiple `conditions` inside one   filter object are combined with OR. - Each condition uses `values`; single-value operators still return a   one-item array. - Values in `filters` are decoded literal values for exact/simple operators,   not query syntax. For example, `app_id:\*com` in `filterQuery` becomes   `values: ["*com"]` with `operator: "equals"`. - The same key can appear in more than one filter object when positive and   negative conditions both exist; those filter objects are still combined with   AND. - Supported filter operators are `equals`, `notEquals`, `in`, `notIn`,   `contains`, `notContains`, `startsWith`, `notStartsWith`, `endsWith`,   `notEndsWith`, `matches`, and `notMatches`. - `matches` and `notMatches` values use Sentry wildcard pattern syntax, not   regular expressions. `*` matches zero or more characters, escaped `\*`   matches a literal asterisk, and a pattern without `*` is an exact match. - `in` and `notIn` are evaluated as one condition against all values, matching   Sentry's status check trigger behavior. - A rule applies only when the build metadata matches all filters. If a   referenced metadata key is missing, the filter does not match, even for   negated operators.
   */
  retrieveSizeAnalysisStatusCheckRulesForAProject: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
  }) => Promise<{ enabled: boolean; rules: ({ id: string; metric: "install_size" | "download_size"; measurement: "absolute" | "absolute_diff" | "relative_diff"; value: string; filterQuery: string; filters: ({ key: "app_id" | "build_configuration_name" | "git_head_ref" | "platform_name"; conditions: ({ operator: "contains" | "endsWith" | "equals" | "in" | "matches" | "notContains" | "notEndsWith" | "notEquals" | "notIn" | "notMatches" | "notStartsWith" | "startsWith"; values: (string)[] })[] })[] | null; artifactType: "main_artifact" | "watch_artifact" | "android_dynamic_feature_artifact" | "app_clip_artifact" | "all_artifacts" })[] }>;

  /**
   * Retrieve the current Snapshot status check rules configured for a project.  Use this endpoint when external CI needs to evaluate the same Snapshot change-type rules that Sentry uses. The endpoint returns the current project configuration, not a historical snapshot from when a build was processed.  The response includes whether status check enforcement is enabled and the Snapshot change types that fail the status check.  This endpoint requires a bearer token with `project:read` access. Project distribution tokens are not supported.  Response notes:  - `enabled: false` means status-check enforcement is disabled for the project. - `rules` contains one boolean per Snapshot change type. - `failOnAdded`, `failOnRemoved`, `failOnChanged`, and `failOnRenamed`   indicate which unapproved change types fail the status check.
   */
  retrieveSnapshotStatusCheckRulesForAProject: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
  }) => Promise<{ enabled: boolean; rules: { failOnAdded: boolean; failOnRemoved: boolean; failOnChanged: boolean; failOnRenamed: boolean } }>;

  /**
   * Get the latest installable build for a project.  Returns the latest installable build matching filter criteria. When buildVersion is provided, also returns the current build and whether an update is available.
   */
  getTheLatestInstallableBuildForAProject: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
    /** App identifier (exact match). */
    appId: string;
    /** Platform: "apple" or "android". */
    platform: string;
    /** Current build version. When provided, enables check-for-updates mode. */
    buildVersion?: string;
    /** Current build number. Either this or mainBinaryIdentifier must be provided when buildVersion is set. */
    buildNumber?: number;
    /** UUID of the main binary (e.g. Mach-O UUID for Apple builds). Either this or buildNumber must be provided when buildVersion is set. */
    mainBinaryIdentifier?: string;
    /** Filter by build configuration name (exact match). */
    buildConfiguration?: string;
    /** Filter by code signing type. */
    codesigningType?: string;
    /** Filter by install group name (repeatable for multiple groups). */
    installGroups?: (string)[];
  }) => Promise<{ latestArtifact: { buildId: string; state: string; appInfo: { appId: string | null; name: string | null; version: string | null; buildNumber: number | null; artifactType: string | null; dateAdded: string | null; dateBuilt: string | null }; gitInfo: { headSha: string | null; baseSha: string | null; provider: string | null; headRepoName: string | null; baseRepoName: string | null; headRef: string | null; baseRef: string | null; prNumber: number | null } | null; platform: string | null; projectId: string; projectSlug: string; buildConfiguration: string | null; isInstallable: boolean; installUrl: string | null; installUrlExpiresAt: string | null; downloadCount: number; releaseNotes: string | null; installGroups: (string)[] | null; isCodeSignatureValid: boolean | null; profileName: string | null; codesigningType: string | null } | null; currentArtifact: { buildId: string; state: string; appInfo: { appId: string | null; name: string | null; version: string | null; buildNumber: number | null; artifactType: string | null; dateAdded: string | null; dateBuilt: string | null }; gitInfo: { headSha: string | null; baseSha: string | null; provider: string | null; headRepoName: string | null; baseRepoName: string | null; headRef: string | null; baseRef: string | null; prNumber: number | null } | null; platform: string | null; projectId: string; projectSlug: string; buildConfiguration: string | null; isInstallable: boolean; installUrl: string | null; installUrlExpiresAt: string | null; downloadCount: number; releaseNotes: string | null; installGroups: (string)[] | null; isCodeSignatureValid: boolean | null; profileName: string | null; codesigningType: string | null } | null }>;

  /**
   * Upload a new snapshot with image metadata.  The request body is a JSON object containing `app_id` (required), `images` (required, a mapping of filenames to image metadata objects), and optional VCS fields (`head_sha`, `base_sha`, `provider`, `head_repo_name`, `head_ref`, `base_repo_name`, `base_ref`, `pr_number`).  When VCS info with a `base_sha` is provided and a matching base snapshot exists, a comparison is automatically triggered.  This endpoint requires a bearer token with `project:write` access.
   */
  uploadASnapshot: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
  }) => Promise<{ artifactId: string; snapshotMetricsId: string; imageCount: number; snapshotUrl: string }>;

  /**
   * Delete a replay.
   */
  deleteAReplayInstance: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
    /** The ID of the replay you'd like to retrieve. It is a 32-character hexadecimal string. */
    replay_id: string;
  }) => Promise<undefined>;

  /**
   * Retrieve a collection of RRWeb DOM node-ids and the timestamp they were clicked.
   */
  listClickedNodes: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
    /** The ID of the replay you'd like to retrieve. It is a 32-character hexadecimal string. */
    replay_id: string;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
    /** The name of environments to filter by. */
    environment?: (string)[];
    /** Limit the number of rows to return in the result. Default and maximum allowed is 100. */
    per_page?: number;
    /** Filters results by using [query syntax](/product/sentry-basics/search/).  Example: `query=(transaction:foo AND release:abc) OR (transaction:[bar,baz] AND release:def)`  */
    query?: string;
  }) => Promise<{ data: ({ node_id: number; timestamp: string })[] }>;

  /**
   * Return a collection of replay recording segments.
   */
  listRecordingSegments: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
    /** The ID of the replay you'd like to retrieve. It is a 32-character hexadecimal string. */
    replay_id: string;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
    /** Limit the number of rows to return in the result. Default and maximum allowed is 100. */
    per_page?: number;
  }) => Promise<(({ [key: string]: unknown })[])[]>;

  /**
   * Return a replay recording segment.
   */
  retrieveARecordingSegment: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
    /** The ID of the replay you'd like to retrieve. It is a 32-character hexadecimal string. */
    replay_id: string;
    /** The ID of the segment you'd like to retrieve. */
    segment_id: number;
  }) => Promise<({ [key: string]: unknown })[]>;

  /**
   * Return a list of users who have viewed a replay.
   */
  listUsersWhoHaveViewedAReplay: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
    /** The ID of the replay you'd like to retrieve. It is a 32-character hexadecimal string. */
    replay_id: string;
  }) => Promise<{ data: { viewed_by: ({ [key: string]: unknown })[] } }>;

  /**
   * Retrieve a collection of replay delete jobs.
   */
  listReplayBatchDeletionJobs: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
  }) => Promise<{ data: ({ id: number; dateCreated: string; dateUpdated: string; rangeStart: string; rangeEnd: string; environments: (string)[]; status: string; query: string; countDeleted: number })[] }>;

  /**
   * Create a new replay deletion job.
   */
  createReplayBatchDeletionJob: (input: {
    data: { rangeStart: string; rangeEnd: string; environments: (string)[]; query: string | null };
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
  }) => Promise<{ data: { id: number; dateCreated: string; dateUpdated: string; rangeStart: string; rangeEnd: string; environments: (string)[]; status: string; query: string; countDeleted: number } }>;

  /**
   * Fetch a replay delete job instance.
   */
  retrieveAReplayBatchDeletionJob: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
    /** The ID of the replay deletion job you'd like to retrieve. */
    job_id: number;
  }) => Promise<{ data: { id: number; dateCreated: string; dateUpdated: string; rangeStart: string; rangeEnd: string; environments: (string)[]; status: string; query: string; countDeleted: number } }>;

  /**
   * Link a repository to a project. The repository must already exist in the organization (connected via a VCS integration). Idempotent: returns 200 if the link already exists, 201 if created.
   */
  linkARepositoryToAProject: (input: {
    /** The ID of the repository to link. */
    repositoryId: number;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
  }) => Promise<{ id: string; projectId: string; repositoryId: string; source: string; created: boolean }>;

  /**
   * List custom symbol sources configured for a project.
   */
  retrieveAProjectSSymbolSources: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
    /** The ID of the source to look up. If this is not provided, all sources are returned. */
    id?: string;
  }) => Promise<({ type: "http"; url: string; username?: string; password?: { "hidden-secret"?: true }; id: string; name?: string; layout: { type: "native" | "symstore" | "symstore_index2" | "ssqp" | "unified" | "debuginfod" | "slashsymbols"; casing?: "lowercase" | "uppercase" | "default" }; filters?: { filetypes?: ("pe" | "pdb" | "portablepdb" | "mach_debug" | "mach_code" | "elf_debug" | "elf_code" | "wasm_debug" | "wasm_code" | "breakpad" | "sourcebundle" | "uuidmap" | "bcsymbolmap" | "il2cpp" | "proguard" | "dartsymbolmap")[]; path_patterns?: (string)[]; requires_checksum?: boolean }; is_public?: boolean; has_index?: boolean; platforms?: (string)[] } | { type: "s3"; bucket: string; region: string; access_key: string; secret_key: { "hidden-secret"?: true }; prefix?: string; id: string; name?: string; layout: { type: "native" | "symstore" | "symstore_index2" | "ssqp" | "unified" | "debuginfod" | "slashsymbols"; casing?: "lowercase" | "uppercase" | "default" }; filters?: { filetypes?: ("pe" | "pdb" | "portablepdb" | "mach_debug" | "mach_code" | "elf_debug" | "elf_code" | "wasm_debug" | "wasm_code" | "breakpad" | "sourcebundle" | "uuidmap" | "bcsymbolmap" | "il2cpp" | "proguard" | "dartsymbolmap")[]; path_patterns?: (string)[]; requires_checksum?: boolean }; is_public?: boolean; has_index?: boolean; platforms?: (string)[] } | { type: "gcs"; bucket: string; client_email: string; private_key: { "hidden-secret"?: true }; prefix?: string; id: string; name?: string; layout: { type: "native" | "symstore" | "symstore_index2" | "ssqp" | "unified" | "debuginfod" | "slashsymbols"; casing?: "lowercase" | "uppercase" | "default" }; filters?: { filetypes?: ("pe" | "pdb" | "portablepdb" | "mach_debug" | "mach_code" | "elf_debug" | "elf_code" | "wasm_debug" | "wasm_code" | "breakpad" | "sourcebundle" | "uuidmap" | "bcsymbolmap" | "il2cpp" | "proguard" | "dartsymbolmap")[]; path_patterns?: (string)[]; requires_checksum?: boolean }; is_public?: boolean; has_index?: boolean; platforms?: (string)[] } | { type: "appStoreConnect"; id: string; name: string; appconnectIssuer: string; appconnectKey: string; appconnectPrivateKey: string; appName: string; appId: string; bundleId: string })[]>;

  /**
   * Add a custom symbol source to a project.
   */
  addASymbolSourceToAProject: (input: {
    /** The type of the source.  * `http` - SymbolServer (HTTP) * `gcs` - Google Cloud Storage * `s3` - Amazon S3 */
    type: "http" | "gcs" | "s3";
    /** The human-readable name of the source. */
    name: string;
    /** The internal ID of the source. Must be distinct from all other source IDs and cannot start with '`sentry:`'. If this is not provided, a new UUID will be generated. */
    id?: string;
    /** Layout settings for the source. This is required for HTTP, GCS, and S3 sources.  **`type`** ***(string)*** - The layout of the folder structure. The options are: - `native` - Platform-Specific (SymStore / GDB / LLVM) - `symstore` - Microsoft SymStore - `symstore_index2` - Microsoft SymStore (with index2.txt) - `ssqp` - Microsoft SSQP - `unified` - Unified Symbol Server Layout - `debuginfod` - debuginfod  **`casing`** ***(string)*** - The layout of the folder structure. The options are: - `default` - Default (mixed case) - `uppercase` - Uppercase - `lowercase` - Lowercase  ```json {     "layout": {         "type": "native"         "casing": "default"     } } ``` */
    layout?: { type: "native" | "symstore" | "symstore_index2" | "ssqp" | "unified" | "debuginfod" | "slashsymbols"; casing: "lowercase" | "uppercase" | "default" };
    /** Filter settings for the source. This is optional for all sources.  **`filetypes`** ***(list)*** - A list of file types that can be found on this source. If this is left empty, all file types will be enabled. The options are: - `pe` - Windows executable files - `pdb` - Windows debug files - `portablepdb` - .NET portable debug files - `mach_code` - MacOS executable files - `mach_debug` - MacOS debug files - `elf_code` - ELF executable files - `elf_debug` - ELF debug files - `wasm_code` - WASM executable files - `wasm_debug` - WASM debug files - `breakpad` - Breakpad symbol files - `sourcebundle` - Source code bundles - `uuidmap` - Apple UUID mapping files - `bcsymbolmap` - Apple bitcode symbol maps - `il2cpp` - Unity IL2CPP mapping files - `proguard` - ProGuard mapping files  **`path_patterns`** ***(list)*** - A list of glob patterns to check against the debug and code file paths of debug files. Only files that match one of these patterns will be requested from the source. If this is left empty, no path-based filtering takes place.  **`requires_checksum`** ***(boolean)*** - Whether this source requires a debug checksum to be sent with each request. Defaults to `false`.  ```json {     "filters": {         "filetypes": ["pe", "pdb", "portablepdb"],         "path_patterns": ["*ffmpeg*"]     } } ``` */
    filters?: { filetypes?: ("pe" | "pdb" | "portablepdb" | "mach_debug" | "mach_code" | "elf_debug" | "elf_code" | "wasm_debug" | "wasm_code" | "breakpad" | "sourcebundle" | "uuidmap" | "bcsymbolmap" | "il2cpp" | "proguard" | "dartsymbolmap")[]; path_patterns?: (string)[]; requires_checksum?: boolean };
    /** The source's URL. Optional for HTTP sources, invalid for all others. */
    url?: string;
    /** The user name for accessing the source. Optional for HTTP sources, invalid for all others. */
    username?: string;
    /** The password for accessing the source. Optional for HTTP sources, invalid for all others. */
    password?: string;
    /** The GCS or S3 bucket where the source resides. Required for GCS and S3 source, invalid for HTTP sources. */
    bucket?: string;
    /** The source's [S3 region](https://docs.aws.amazon.com/general/latest/gr/s3.html). Required for S3 sources, invalid for all others.  * `us-east-2` - US East (Ohio) * `us-east-1` - US East (N. Virginia) * `us-west-1` - US West (N. California) * `us-west-2` - US West (Oregon) * `ap-east-1` - Asia Pacific (Hong Kong) * `ap-south-1` - Asia Pacific (Mumbai) * `ap-northeast-2` - Asia Pacific (Seoul) * `ap-southeast-1` - Asia Pacific (Singapore) * `ap-southeast-2` - Asia Pacific (Sydney) * `ap-northeast-1` - Asia Pacific (Tokyo) * `ca-central-1` - Canada (Central) * `cn-north-1` - China (Beijing) * `cn-northwest-1` - China (Ningxia) * `eu-central-1` - EU (Frankfurt) * `eu-west-1` - EU (Ireland) * `eu-west-2` - EU (London) * `eu-west-3` - EU (Paris) * `eu-north-1` - EU (Stockholm) * `sa-east-1` - South America (São Paulo) * `us-gov-east-1` - AWS GovCloud (US-East) * `us-gov-west-1` - AWS GovCloud (US) */
    region?: "us-east-2" | "us-east-1" | "us-west-1" | "us-west-2" | "ap-east-1" | "ap-south-1" | "ap-northeast-2" | "ap-southeast-1" | "ap-southeast-2" | "ap-northeast-1" | "ca-central-1" | "cn-north-1" | "cn-northwest-1" | "eu-central-1" | "eu-west-1" | "eu-west-2" | "eu-west-3" | "eu-north-1" | "sa-east-1" | "us-gov-east-1" | "us-gov-west-1";
    /** The [AWS Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others. */
    access_key?: string;
    /** The [AWS Secret Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others. */
    secret_key?: string;
    /** The GCS or [S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html) prefix. Optional for GCS and S3 sourcse, invalid for HTTP. */
    prefix?: string;
    /** The GCS email address for authentication. Required for GCS sources, invalid for all others. */
    client_email?: string;
    /** The GCS private key. Required for GCS sources if not using impersonated tokens. Invalid for all others. */
    private_key?: string;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
  }) => Promise<{ type: "http"; url: string; username?: string; password?: { "hidden-secret"?: true }; id: string; name?: string; layout: { type: "native" | "symstore" | "symstore_index2" | "ssqp" | "unified" | "debuginfod" | "slashsymbols"; casing?: "lowercase" | "uppercase" | "default" }; filters?: { filetypes?: ("pe" | "pdb" | "portablepdb" | "mach_debug" | "mach_code" | "elf_debug" | "elf_code" | "wasm_debug" | "wasm_code" | "breakpad" | "sourcebundle" | "uuidmap" | "bcsymbolmap" | "il2cpp" | "proguard" | "dartsymbolmap")[]; path_patterns?: (string)[]; requires_checksum?: boolean }; is_public?: boolean; has_index?: boolean; platforms?: (string)[] } | { type: "s3"; bucket: string; region: string; access_key: string; secret_key: { "hidden-secret"?: true }; prefix?: string; id: string; name?: string; layout: { type: "native" | "symstore" | "symstore_index2" | "ssqp" | "unified" | "debuginfod" | "slashsymbols"; casing?: "lowercase" | "uppercase" | "default" }; filters?: { filetypes?: ("pe" | "pdb" | "portablepdb" | "mach_debug" | "mach_code" | "elf_debug" | "elf_code" | "wasm_debug" | "wasm_code" | "breakpad" | "sourcebundle" | "uuidmap" | "bcsymbolmap" | "il2cpp" | "proguard" | "dartsymbolmap")[]; path_patterns?: (string)[]; requires_checksum?: boolean }; is_public?: boolean; has_index?: boolean; platforms?: (string)[] } | { type: "gcs"; bucket: string; client_email: string; private_key: { "hidden-secret"?: true }; prefix?: string; id: string; name?: string; layout: { type: "native" | "symstore" | "symstore_index2" | "ssqp" | "unified" | "debuginfod" | "slashsymbols"; casing?: "lowercase" | "uppercase" | "default" }; filters?: { filetypes?: ("pe" | "pdb" | "portablepdb" | "mach_debug" | "mach_code" | "elf_debug" | "elf_code" | "wasm_debug" | "wasm_code" | "breakpad" | "sourcebundle" | "uuidmap" | "bcsymbolmap" | "il2cpp" | "proguard" | "dartsymbolmap")[]; path_patterns?: (string)[]; requires_checksum?: boolean }; is_public?: boolean; has_index?: boolean; platforms?: (string)[] } | { type: "appStoreConnect"; id: string; name: string; appconnectIssuer: string; appconnectKey: string; appconnectPrivateKey: string; appName: string; appId: string; bundleId: string }>;

  /**
   * Update a custom symbol source in a project.
   */
  updateAProjectSSymbolSource: (input: {
    /** The type of the source.  * `http` - SymbolServer (HTTP) * `gcs` - Google Cloud Storage * `s3` - Amazon S3 */
    type: "http" | "gcs" | "s3";
    /** The human-readable name of the source. */
    name: string;
    /** The internal ID of the source. Must be distinct from all other source IDs and cannot start with '`sentry:`'. If this is not provided, a new UUID will be generated. */
    id?: string;
    /** Layout settings for the source. This is required for HTTP, GCS, and S3 sources.  **`type`** ***(string)*** - The layout of the folder structure. The options are: - `native` - Platform-Specific (SymStore / GDB / LLVM) - `symstore` - Microsoft SymStore - `symstore_index2` - Microsoft SymStore (with index2.txt) - `ssqp` - Microsoft SSQP - `unified` - Unified Symbol Server Layout - `debuginfod` - debuginfod  **`casing`** ***(string)*** - The layout of the folder structure. The options are: - `default` - Default (mixed case) - `uppercase` - Uppercase - `lowercase` - Lowercase  ```json {     "layout": {         "type": "native"         "casing": "default"     } } ``` */
    layout?: { type: "native" | "symstore" | "symstore_index2" | "ssqp" | "unified" | "debuginfod" | "slashsymbols"; casing: "lowercase" | "uppercase" | "default" };
    /** Filter settings for the source. This is optional for all sources.  **`filetypes`** ***(list)*** - A list of file types that can be found on this source. If this is left empty, all file types will be enabled. The options are: - `pe` - Windows executable files - `pdb` - Windows debug files - `portablepdb` - .NET portable debug files - `mach_code` - MacOS executable files - `mach_debug` - MacOS debug files - `elf_code` - ELF executable files - `elf_debug` - ELF debug files - `wasm_code` - WASM executable files - `wasm_debug` - WASM debug files - `breakpad` - Breakpad symbol files - `sourcebundle` - Source code bundles - `uuidmap` - Apple UUID mapping files - `bcsymbolmap` - Apple bitcode symbol maps - `il2cpp` - Unity IL2CPP mapping files - `proguard` - ProGuard mapping files  **`path_patterns`** ***(list)*** - A list of glob patterns to check against the debug and code file paths of debug files. Only files that match one of these patterns will be requested from the source. If this is left empty, no path-based filtering takes place.  **`requires_checksum`** ***(boolean)*** - Whether this source requires a debug checksum to be sent with each request. Defaults to `false`.  ```json {     "filters": {         "filetypes": ["pe", "pdb", "portablepdb"],         "path_patterns": ["*ffmpeg*"]     } } ``` */
    filters?: { filetypes?: ("pe" | "pdb" | "portablepdb" | "mach_debug" | "mach_code" | "elf_debug" | "elf_code" | "wasm_debug" | "wasm_code" | "breakpad" | "sourcebundle" | "uuidmap" | "bcsymbolmap" | "il2cpp" | "proguard" | "dartsymbolmap")[]; path_patterns?: (string)[]; requires_checksum?: boolean };
    /** The source's URL. Optional for HTTP sources, invalid for all others. */
    url?: string;
    /** The user name for accessing the source. Optional for HTTP sources, invalid for all others. */
    username?: string;
    /** The password for accessing the source. Optional for HTTP sources, invalid for all others. */
    password?: string;
    /** The GCS or S3 bucket where the source resides. Required for GCS and S3 source, invalid for HTTP sources. */
    bucket?: string;
    /** The source's [S3 region](https://docs.aws.amazon.com/general/latest/gr/s3.html). Required for S3 sources, invalid for all others.  * `us-east-2` - US East (Ohio) * `us-east-1` - US East (N. Virginia) * `us-west-1` - US West (N. California) * `us-west-2` - US West (Oregon) * `ap-east-1` - Asia Pacific (Hong Kong) * `ap-south-1` - Asia Pacific (Mumbai) * `ap-northeast-2` - Asia Pacific (Seoul) * `ap-southeast-1` - Asia Pacific (Singapore) * `ap-southeast-2` - Asia Pacific (Sydney) * `ap-northeast-1` - Asia Pacific (Tokyo) * `ca-central-1` - Canada (Central) * `cn-north-1` - China (Beijing) * `cn-northwest-1` - China (Ningxia) * `eu-central-1` - EU (Frankfurt) * `eu-west-1` - EU (Ireland) * `eu-west-2` - EU (London) * `eu-west-3` - EU (Paris) * `eu-north-1` - EU (Stockholm) * `sa-east-1` - South America (São Paulo) * `us-gov-east-1` - AWS GovCloud (US-East) * `us-gov-west-1` - AWS GovCloud (US) */
    region?: "us-east-2" | "us-east-1" | "us-west-1" | "us-west-2" | "ap-east-1" | "ap-south-1" | "ap-northeast-2" | "ap-southeast-1" | "ap-southeast-2" | "ap-northeast-1" | "ca-central-1" | "cn-north-1" | "cn-northwest-1" | "eu-central-1" | "eu-west-1" | "eu-west-2" | "eu-west-3" | "eu-north-1" | "sa-east-1" | "us-gov-east-1" | "us-gov-west-1";
    /** The [AWS Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others. */
    access_key?: string;
    /** The [AWS Secret Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others. */
    secret_key?: string;
    /** The GCS or [S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html) prefix. Optional for GCS and S3 sourcse, invalid for HTTP. */
    prefix?: string;
    /** The GCS email address for authentication. Required for GCS sources, invalid for all others. */
    client_email?: string;
    /** The GCS private key. Required for GCS sources if not using impersonated tokens. Invalid for all others. */
    private_key?: string;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
    /** The ID of the source to update. */
    queryId: string;
  }, options?: { query: { id: string } }) => Promise<{ type: "http"; url: string; username?: string; password?: { "hidden-secret"?: true }; id: string; name?: string; layout: { type: "native" | "symstore" | "symstore_index2" | "ssqp" | "unified" | "debuginfod" | "slashsymbols"; casing?: "lowercase" | "uppercase" | "default" }; filters?: { filetypes?: ("pe" | "pdb" | "portablepdb" | "mach_debug" | "mach_code" | "elf_debug" | "elf_code" | "wasm_debug" | "wasm_code" | "breakpad" | "sourcebundle" | "uuidmap" | "bcsymbolmap" | "il2cpp" | "proguard" | "dartsymbolmap")[]; path_patterns?: (string)[]; requires_checksum?: boolean }; is_public?: boolean; has_index?: boolean; platforms?: (string)[] } | { type: "s3"; bucket: string; region: string; access_key: string; secret_key: { "hidden-secret"?: true }; prefix?: string; id: string; name?: string; layout: { type: "native" | "symstore" | "symstore_index2" | "ssqp" | "unified" | "debuginfod" | "slashsymbols"; casing?: "lowercase" | "uppercase" | "default" }; filters?: { filetypes?: ("pe" | "pdb" | "portablepdb" | "mach_debug" | "mach_code" | "elf_debug" | "elf_code" | "wasm_debug" | "wasm_code" | "breakpad" | "sourcebundle" | "uuidmap" | "bcsymbolmap" | "il2cpp" | "proguard" | "dartsymbolmap")[]; path_patterns?: (string)[]; requires_checksum?: boolean }; is_public?: boolean; has_index?: boolean; platforms?: (string)[] } | { type: "gcs"; bucket: string; client_email: string; private_key: { "hidden-secret"?: true }; prefix?: string; id: string; name?: string; layout: { type: "native" | "symstore" | "symstore_index2" | "ssqp" | "unified" | "debuginfod" | "slashsymbols"; casing?: "lowercase" | "uppercase" | "default" }; filters?: { filetypes?: ("pe" | "pdb" | "portablepdb" | "mach_debug" | "mach_code" | "elf_debug" | "elf_code" | "wasm_debug" | "wasm_code" | "breakpad" | "sourcebundle" | "uuidmap" | "bcsymbolmap" | "il2cpp" | "proguard" | "dartsymbolmap")[]; path_patterns?: (string)[]; requires_checksum?: boolean }; is_public?: boolean; has_index?: boolean; platforms?: (string)[] } | { type: "appStoreConnect"; id: string; name: string; appconnectIssuer: string; appconnectKey: string; appconnectPrivateKey: string; appName: string; appId: string; bundleId: string }>;

  /**
   * Delete a custom symbol source from a project.
   */
  deleteASymbolSourceFromAProject: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
    /** The ID of the source to delete. */
    id: string;
  }) => Promise<undefined>;

  /**
   * Return a list of teams that have access to this project.
   */
  listAProjectSTeams: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
  }) => Promise<({ id: string; slug: string; name: string; dateCreated: string | null; isMember: boolean; teamRole: string | null; flags: { [key: string]: unknown }; access: (string)[]; hasAccess: boolean; isPending: boolean; memberCount: number; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null } })[]>;

  /**
   * Give a team access to a project.
   */
  addATeamToAProject: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
    /** The ID or slug of the team the resource belongs to. */
    team_id_or_slug: string;
  }) => Promise<{ stats?: unknown; transactionStats?: unknown; sessionStats?: unknown; id: string; slug: string; name: string; platform: string | null; dateCreated: string; isBookmarked: boolean; isMember: boolean; features: (string)[]; firstEvent: string | null; firstTransactionEvent: boolean; access: (string)[]; hasAccess: boolean; hasFeedbacks: boolean; hasFlags: boolean; hasMinifiedStackTrace: boolean; hasMonitors: boolean; hasNewFeedbacks: boolean; hasProfiles: boolean; hasReplays: boolean; hasSessions: boolean; hasInsightsHttp: boolean; hasInsightsDb: boolean; hasInsightsAssets: boolean; hasInsightsAppStart: boolean; hasInsightsScreenLoad: boolean; hasInsightsVitals: boolean; hasInsightsCaches: boolean; hasInsightsQueues: boolean; hasInsightsAgentMonitoring: boolean; hasInsightsMCP: boolean; hasLogs: boolean; hasTraceMetrics: boolean; isInternal: boolean; isPublic: boolean; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; color: string; status: string; team?: { id: string; name: string; slug: string }; teams: ({ id: string; name: string; slug: string })[] }>;

  /**
   * Revoke a team's access to a project.  Note that Team Admins can only revoke access to teams they are admins of.
   */
  deleteATeamFromAProject: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the resource belongs to. */
    project_id_or_slug: string;
    /** The ID or slug of the team the resource belongs to. */
    team_id_or_slug: string;
  }) => Promise<{ stats?: unknown; transactionStats?: unknown; sessionStats?: unknown; id: string; slug: string; name: string; platform: string | null; dateCreated: string; isBookmarked: boolean; isMember: boolean; features: (string)[]; firstEvent: string | null; firstTransactionEvent: boolean; access: (string)[]; hasAccess: boolean; hasFeedbacks: boolean; hasFlags: boolean; hasMinifiedStackTrace: boolean; hasMonitors: boolean; hasNewFeedbacks: boolean; hasProfiles: boolean; hasReplays: boolean; hasSessions: boolean; hasInsightsHttp: boolean; hasInsightsDb: boolean; hasInsightsAssets: boolean; hasInsightsAppStart: boolean; hasInsightsScreenLoad: boolean; hasInsightsVitals: boolean; hasInsightsCaches: boolean; hasInsightsQueues: boolean; hasInsightsAgentMonitoring: boolean; hasInsightsMCP: boolean; hasLogs: boolean; hasTraceMetrics: boolean; isInternal: boolean; isPublic: boolean; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; color: string; status: string; team?: { id: string; name: string; slug: string }; teams: ({ id: string; name: string; slug: string })[] }>;

  /**
   * Get list of actively used LLM model names from Seer.  Returns the list of AI models that are currently used in production in Seer. This endpoint does not require authentication and can be used to discover which models Seer uses.  Requests to this endpoint should use the region-specific domain eg. `us.sentry.io` or `de.sentry.io`
   */
  listSeerAiModels: () => Promise<{ models: (string)[] }>;

  /**
   * Retrieve a custom integration.
   */
  retrieveACustomIntegrationByIdOrSlug: (input: {
    /** The ID or slug of the custom integration. */
    sentry_app_id_or_slug: string;
  }) => Promise<{ allowedOrigins: (string)[]; avatars: ({ avatarType: string; avatarUuid: string; avatarUrl: string; color: boolean; photoType: string })[]; events: (string)[]; featureData: (string)[]; isAlertable: boolean; metadata: string; name: string; schema: string; scopes: (string)[]; slug: string; status: string; uuid: string; verifyInstall: boolean; isDisabled?: boolean; author?: string | null; overview?: string | null; popularity?: number | null; redirectUrl?: string | null; webhookUrl?: string | null; clientSecret?: string | null; datePublished?: string; clientId?: string; owner?: { id: number; slug: string } }>;

  /**
   * Update an existing custom integration.
   */
  updateAnExistingCustomIntegration: (input: {
    /** The name of the custom integration. */
    name: string;
    /** The custom integration's permission scopes for API access. */
    scopes: (string)[] | null;
    /** The custom integration's author. */
    author?: string | null;
    /** Webhook events the custom integration is subscribed to. */
    events?: (string)[] | null;
    /** The UI components schema, used to render the custom integration's configuration UI elements. See our [schema docs](https://docs.sentry.io/organization/integrations/integration-platform/ui-components/) for more information. */
    schema?: { [key: string]: unknown } | null;
    /** The webhook destination URL. */
    webhookUrl?: string | null;
    /** The post-installation redirect URL. */
    redirectUrl?: string | null;
    /** Whether or not the integration is internal only. False means the integration is public. */
    isInternal?: boolean;
    /** Marks whether or not the custom integration can be used in an alert rule. */
    isAlertable?: boolean;
    /** The custom integration's description. */
    overview?: string | null;
    /** Whether or not an installation of the custom integration should be verified. */
    verifyInstall?: boolean;
    /** The list of allowed origins for CORS. */
    allowedOrigins?: (string)[];
    /** The ID or slug of the custom integration. */
    sentry_app_id_or_slug: string;
  }) => Promise<{ allowedOrigins: (string)[]; avatars: ({ avatarType: string; avatarUuid: string; avatarUrl: string; color: boolean; photoType: string })[]; events: (string)[]; featureData: (string)[]; isAlertable: boolean; metadata: string; name: string; schema: string; scopes: (string)[]; slug: string; status: string; uuid: string; verifyInstall: boolean; isDisabled?: boolean; author?: string | null; overview?: string | null; popularity?: number | null; redirectUrl?: string | null; webhookUrl?: string | null; clientSecret?: string | null; datePublished?: string; clientId?: string; owner?: { id: number; slug: string } }>;

  /**
   * Delete a custom integration.
   */
  deleteACustomIntegration: (input: {
    /** The ID or slug of the custom integration. */
    sentry_app_id_or_slug: string;
  }) => Promise<undefined>;

  /**
   * Return details on an individual team.
   */
  retrieveATeam: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the team the resource belongs to. */
    team_id_or_slug: string;
    /**  List of strings to opt in to additional data. Supports `projects`, `externalTeams`.  */
    expand?: string;
    /**  List of strings to opt out of certain pieces of data. Supports `organization`.  */
    collapse?: string;
  }) => Promise<{ id: string; slug: string; name: string; dateCreated: string | null; isMember: boolean; teamRole: string | null; flags: { [key: string]: unknown }; access: (string)[]; hasAccess: boolean; isPending: boolean; memberCount: number; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; externalTeams?: ({ externalId?: string; userId?: string; teamId?: string; id: string; provider: string; externalName: string; integrationId: string })[]; organization?: { features?: (string)[]; extraOptions?: { [key: string]: { [key: string]: unknown } | undefined }; access?: (string)[]; onboardingTasks?: ({ task: string | null; status: string; completionSeen: string | null; dateCompleted: string; data: unknown })[]; id: string; slug: string; status: { id: string; name: string }; name: string; dateCreated: string; isEarlyAdopter: boolean; require2FA: boolean; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; links: { organizationUrl: string; regionUrl: string }; hasAuthProvider: boolean; allowMemberInvite: boolean; allowMemberProjectCreation: boolean; allowSuperuserAccess: boolean }; projects?: ({ stats?: unknown; transactionStats?: unknown; sessionStats?: unknown; id: string; slug: string; name: string; platform: string | null; dateCreated: string; isBookmarked: boolean; isMember: boolean; features: (string)[]; firstEvent: string | null; firstTransactionEvent: boolean; access: (string)[]; hasAccess: boolean; hasFeedbacks: boolean; hasFlags: boolean; hasMinifiedStackTrace: boolean; hasMonitors: boolean; hasNewFeedbacks: boolean; hasProfiles: boolean; hasReplays: boolean; hasSessions: boolean; hasInsightsHttp: boolean; hasInsightsDb: boolean; hasInsightsAssets: boolean; hasInsightsAppStart: boolean; hasInsightsScreenLoad: boolean; hasInsightsVitals: boolean; hasInsightsCaches: boolean; hasInsightsQueues: boolean; hasInsightsAgentMonitoring: boolean; hasInsightsMCP: boolean; hasLogs: boolean; hasTraceMetrics: boolean; isInternal: boolean; isPublic: boolean; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; color: string; status: string })[] }>;

  /**
   * Update various attributes and configurable settings for the given team.
   */
  updateATeam: (input: {
    /** Uniquely identifies a team. This is must be available. */
    slug: string;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the team the resource belongs to. */
    team_id_or_slug: string;
  }) => Promise<{ id: string; slug: string; name: string; dateCreated: string | null; isMember: boolean; teamRole: string | null; flags: { [key: string]: unknown }; access: (string)[]; hasAccess: boolean; isPending: boolean; memberCount: number; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; externalTeams?: ({ externalId?: string; userId?: string; teamId?: string; id: string; provider: string; externalName: string; integrationId: string })[]; organization?: { features?: (string)[]; extraOptions?: { [key: string]: { [key: string]: unknown } | undefined }; access?: (string)[]; onboardingTasks?: ({ task: string | null; status: string; completionSeen: string | null; dateCompleted: string; data: unknown })[]; id: string; slug: string; status: { id: string; name: string }; name: string; dateCreated: string; isEarlyAdopter: boolean; require2FA: boolean; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; links: { organizationUrl: string; regionUrl: string }; hasAuthProvider: boolean; allowMemberInvite: boolean; allowMemberProjectCreation: boolean; allowSuperuserAccess: boolean }; projects?: ({ stats?: unknown; transactionStats?: unknown; sessionStats?: unknown; id: string; slug: string; name: string; platform: string | null; dateCreated: string; isBookmarked: boolean; isMember: boolean; features: (string)[]; firstEvent: string | null; firstTransactionEvent: boolean; access: (string)[]; hasAccess: boolean; hasFeedbacks: boolean; hasFlags: boolean; hasMinifiedStackTrace: boolean; hasMonitors: boolean; hasNewFeedbacks: boolean; hasProfiles: boolean; hasReplays: boolean; hasSessions: boolean; hasInsightsHttp: boolean; hasInsightsDb: boolean; hasInsightsAssets: boolean; hasInsightsAppStart: boolean; hasInsightsScreenLoad: boolean; hasInsightsVitals: boolean; hasInsightsCaches: boolean; hasInsightsQueues: boolean; hasInsightsAgentMonitoring: boolean; hasInsightsMCP: boolean; hasLogs: boolean; hasTraceMetrics: boolean; isInternal: boolean; isPublic: boolean; avatar: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; color: string; status: string })[] }>;

  /**
   * Schedules a team for deletion.  **Note:** Deletion happens asynchronously and therefore is not immediate. Teams will have their slug released while waiting for deletion.
   */
  deleteATeam: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the team the resource belongs to. */
    team_id_or_slug: string;
  }) => Promise<undefined>;

  /**
   * Link a team from an external provider to a Sentry team.
   */
  createAnExternalTeam: (input: {
    /** The associated name for the provider. */
    external_name: string;
    /** The provider of the external actor.  * `github` * `github_enterprise` * `jira_server` * `slack` * `slack_staging` * `perforce` * `gitlab` * `msteams` * `custom_scm` */
    provider: "github" | "github_enterprise" | "jira_server" | "slack" | "slack_staging" | "perforce" | "gitlab" | "msteams" | "custom_scm";
    /** The Integration ID. */
    integration_id: number;
    /** The associated user ID for provider. */
    external_id?: string | null;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the team the resource belongs to. */
    team_id_or_slug: string;
  }) => Promise<{ externalId?: string; userId?: string; teamId?: string; id: string; provider: string; externalName: string; integrationId: string }>;

  /**
   * Update a team in an external provider that is currently linked to a Sentry team.
   */
  updateAnExternalTeam: (input: {
    /** The associated name for the provider. */
    external_name: string;
    /** The provider of the external actor.  * `github` * `github_enterprise` * `jira_server` * `slack` * `slack_staging` * `perforce` * `gitlab` * `msteams` * `custom_scm` */
    provider: "github" | "github_enterprise" | "jira_server" | "slack" | "slack_staging" | "perforce" | "gitlab" | "msteams" | "custom_scm";
    /** The Integration ID. */
    integration_id: number;
    /** The associated user ID for provider. */
    external_id?: string | null;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the team the resource belongs to. */
    team_id_or_slug: string;
    /** The ID of the external team object. This is returned when creating an external team. */
    external_team_id: number;
  }) => Promise<{ externalId?: string; userId?: string; teamId?: string; id: string; provider: string; externalName: string; integrationId: string }>;

  /**
   * Delete the link between a team from an external provider and a Sentry team.
   */
  deleteAnExternalTeam: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the team the resource belongs to. */
    team_id_or_slug: string;
    /** The ID of the external team object. This is returned when creating an external team. */
    external_team_id: number;
  }) => Promise<undefined>;

  /**
   * List all members on a team.  The response will not include members with pending invites.
   */
  listATeamSMembers: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the team the resource belongs to. */
    team_id_or_slug: string;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
  }) => Promise<({ externalUsers?: ({ externalId?: string; userId?: string; teamId?: string; id: string; provider: string; externalName: string; integrationId: string })[]; role?: string; roleName?: string; id: string; email: string; name: string; user: { identities?: ({ id: string; name: string; organization: { slug: string; name: string }; provider: { id: string; name: string }; dateVerified: string; dateSynced: string })[]; avatar?: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; authenticators?: (unknown)[]; canReset2fa?: boolean; id: string; name: string; username: string; email: string; avatarUrl: string; isActive: boolean; isSuspended: boolean; hasPasswordAuth: boolean; isManaged: boolean; dateJoined: string; lastLogin: string | null; has2fa: boolean; lastActive: string | null; isSuperuser: boolean; isStaff: boolean; experiments: { [key: string]: unknown }; emails: ({ id: string; email: string; is_verified: boolean })[] }; orgRole: string; pending: boolean; expired: boolean; flags: { "idp:provisioned": boolean; "idp:role-restricted": boolean; "sso:linked": boolean; "sso:invalid": boolean; "member-limit:restricted": boolean; "partnership:restricted": boolean }; dateCreated: string; inviteStatus: string; inviterName: string | null; teamRole: string | null; teamSlug: string })[]>;

  /**
   * Return a list of projects bound to a team.
   */
  listATeamSProjects: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the team the resource belongs to. */
    team_id_or_slug: string;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
  }) => Promise<({ latestDeploys?: { [key: string]: { [key: string]: string | undefined } | undefined } | null; options?: { [key: string]: unknown }; stats?: unknown; transactionStats?: unknown; sessionStats?: unknown; id: string; slug: string; name: string; platform: string | null; dateCreated: string; isBookmarked: boolean; isMember: boolean; features: (string)[]; firstEvent: string | null; firstTransactionEvent: boolean; access: (string)[]; hasAccess: boolean; hasFeedbacks: boolean; hasFlags: boolean; hasMinifiedStackTrace: boolean; hasMonitors: boolean; hasNewFeedbacks: boolean; hasProfiles: boolean; hasReplays: boolean; hasSessions: boolean; hasInsightsHttp: boolean; hasInsightsDb: boolean; hasInsightsAssets: boolean; hasInsightsAppStart: boolean; hasInsightsScreenLoad: boolean; hasInsightsVitals: boolean; hasInsightsCaches: boolean; hasInsightsQueues: boolean; hasInsightsAgentMonitoring: boolean; hasInsightsMCP: boolean; hasLogs: boolean; hasTraceMetrics: boolean; team: { id: string; name: string; slug: string } | null; teams: ({ id: string; name: string; slug: string })[]; platforms: (string)[]; hasUserReports: boolean; environments: (string)[]; latestRelease: { version: string } | null })[]>;

  /**
   * Create a new project bound to a team.          Note: If your organization has disabled member project creation, the `org:write` or `team:admin` scope is required.         
   */
  createANewProject: (input: {
    /** The name for the project. */
    name: string;
    /** Uniquely identifies a project and is used for the interface.         If not provided, it is automatically generated from the name. */
    slug?: string | null;
    /** The platform for the project. */
    platform?: string | null;
    /**  Defaults to true where the behavior is to alert the user on every new issue. Setting this to false will turn this off and the user must create their own alerts to be notified of new issues.          */
    default_rules?: boolean;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the team the resource belongs to. */
    team_id_or_slug: string;
  }) => Promise<{ latestDeploys?: { [key: string]: { [key: string]: string | undefined } | undefined } | null; options?: { [key: string]: unknown }; stats?: unknown; transactionStats?: unknown; sessionStats?: unknown; id: string; slug: string; name: string; platform: string | null; dateCreated: string; isBookmarked: boolean; isMember: boolean; features: (string)[]; firstEvent: string | null; firstTransactionEvent: boolean; access: (string)[]; hasAccess: boolean; hasFeedbacks: boolean; hasFlags: boolean; hasMinifiedStackTrace: boolean; hasMonitors: boolean; hasNewFeedbacks: boolean; hasProfiles: boolean; hasReplays: boolean; hasSessions: boolean; hasInsightsHttp: boolean; hasInsightsDb: boolean; hasInsightsAssets: boolean; hasInsightsAppStart: boolean; hasInsightsScreenLoad: boolean; hasInsightsVitals: boolean; hasInsightsCaches: boolean; hasInsightsQueues: boolean; hasInsightsAgentMonitoring: boolean; hasInsightsMCP: boolean; hasLogs: boolean; hasTraceMetrics: boolean; team: { id: string; name: string; slug: string } | null; teams: ({ id: string; name: string; slug: string })[]; platforms: (string)[]; hasUserReports: boolean; environments: (string)[]; latestRelease: { version: string } | null }>;

  /**
   * Return a list of version control repositories for a given organization.
   */
  listAnOrganizationSRepositories: (input: {
    /** The organization short name. */
    organization_id_or_slug: string;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
  }) => Promise<({ dateCreated: string; id: string; name: string })[]>;

  /**
   * Return a list of users seen within this project.
   */
  listAProjectSUsers: (input: {
    /** The ID or slug of the organization. */
    organization_id_or_slug: string;
    /** The ID or slug of the project. */
    project_id_or_slug: string;
    /** Limit results to users matching the given query. Prefixes should be used to suggest the field to match on: `id`, `email`, `username`, `ip`. For example, `query=email:foo@example.com` */
    query?: string;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
  }) => Promise<({ username: string | null; email: string | null })[]>;

  /**
   * Return a list of values associated with this key.  The `query` parameter can be used to to perform a "contains" match on values.   When [paginated](/api/pagination) can return at most 1000 values.
   */
  listATagSValues: (input: {
    /** The ID or slug of the organization. */
    organization_id_or_slug: string;
    /** The ID or slug of the project. */
    project_id_or_slug: string;
    /** The tag key to look up. */
    key: string;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
  }) => Promise<({ name: string })[]>;

  /**
   * Return a set of points representing a normalized timestamp and the number of events seen in the period.  Query ranges are limited to Sentry's configured time-series resolutions.
   */
  retrieveEventCountsForAProject: (input: {
    /** The ID or slug of the organization. */
    organization_id_or_slug: string;
    /** The ID or slug of the project. */
    project_id_or_slug: string;
    /** The name of the stat to query `("received", "rejected", "blacklisted", "generated")`. */
    stat?: "received" | "rejected" | "blacklisted" | "generated";
    /** A timestamp to set the start of the query in seconds since UNIX epoch. */
    since?: string;
    /** A timestamp to set the end of the query in seconds since UNIX epoch. */
    until?: string;
    /** An explicit resolution to search for (one of `10s`, `1h`, and `1d`). */
    resolution?: "10s" | "1h" | "1d";
  }) => Promise<((number)[])[]>;

  /**
   * Return a list of user feedback items within this project.  *This list does not include submissions from the [User Feedback Widget](https://docs.sentry.io/product/user-feedback/#user-feedback-widget). This is because it is based on an older format called User Reports - read more [here](https://develop.sentry.dev/application/feedback-architecture/#user-reports). To return a list of user feedback items from the widget, please use the [issue API](https://docs.sentry.io/api/events/list-a-projects-issues/) with the filter `issue.category:feedback`.*
   */
  listAProjectSUserFeedback: (input: {
    /** The ID or slug of the organization. */
    organization_id_or_slug: string;
    /** The ID or slug of the project. */
    project_id_or_slug: string;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
  }) => Promise<({ comments: string; dateCreated: string; email: string; event: { eventID?: string; id?: string | null }; eventID: string; id: string; issue: { [key: string]: unknown } | null; name: string; user: { [key: string]: unknown } | null })[]>;

  /**
   * *This endpoint is DEPRECATED. We document it here for older SDKs and users who are still migrating to the [User Feedback Widget](https://docs.sentry.io/product/user-feedback/#user-feedback-widget) or [API](https://docs.sentry.io/platforms/javascript/user-feedback/#user-feedback-api)(multi-platform). If you are a new user, do not use this endpoint - unless you don't have a JS frontend, and your platform's SDK does not offer a feedback API.*  Feedback must be received by the server no more than 30 minutes after the event was saved.  Additionally, within 5 minutes of submitting feedback it may also be overwritten. This is useful in situations where you may need to retry sending a request due to network failures.  If feedback is rejected due to a mutability threshold, a 409 status code will be returned.  Note: Feedback may be submitted with DSN authentication (see auth documentation).
   */
  submitUserFeedback: (input: {
    /** The event ID. This can be retrieved from the [beforeSend callback](https://docs.sentry.io/platforms/javascript/configuration/filtering/#using-beforesend). */
    event_id: string;
    /** User's name. */
    name: string;
    /** User's email address. */
    email: string;
    /** Comments supplied by user. */
    comments: string;
    /** The ID or slug of the organization. */
    organization_id_or_slug: string;
    /** The ID or slug of the project. */
    project_id_or_slug: string;
  }) => Promise<{ comments: string; dateCreated: string; email: string; event: { eventID?: string; id?: string | null }; eventID: string; id: string; issue: { [key: string]: unknown } | null; name: string; user: { [key: string]: unknown } | null }>;

  /**
   * Return a list of service hooks bound to a project.
   */
  listAProjectSServiceHooks: (input: {
    /** The ID or slug of the organization the client keys belong to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the client keys belong to. */
    project_id_or_slug: string;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
  }) => Promise<({ dateCreated: string; events: (string)[]; id: string; secret: string; status: string; url: string })[]>;

  /**
   * Register a new service hook on a project.  Events include:  - event.alert: An alert is generated for an event (via rules). - event.created: A new event has been processed.  This endpoint requires the 'servicehooks' feature to be enabled for your project.
   */
  registerANewServiceHook: (input: {
    /** The URL for the webhook. */
    url: string;
    /** The events to subscribe to. */
    events: (string)[];
    /** The ID or slug of the organization the client keys belong to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the client keys belong to. */
    project_id_or_slug: string;
  }) => Promise<{ dateCreated: string; events: (string)[]; id: string; secret: string; status: string; url: string }>;

  /**
   * Return a service hook bound to a project.
   */
  retrieveAServiceHook: (input: {
    /** The ID or slug of the organization the client keys belong to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the client keys belong to. */
    project_id_or_slug: string;
    /** The GUID of the service hook. */
    hook_id: string;
  }) => Promise<{ dateCreated: string; events: (string)[]; id: string; secret: string; status: string; url: string }>;

  /**
   * Update a service hook.
   */
  updateAServiceHook: (input: {
    /** The URL for the webhook. */
    url: string;
    /** The events to subscribe to. */
    events: (string)[];
    /** The ID or slug of the organization the client keys belong to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the client keys belong to. */
    project_id_or_slug: string;
    /** The GUID of the service hook. */
    hook_id: string;
  }) => Promise<{ dateCreated: string; events: (string)[]; id: string; secret: string; status: string; url: string }>;

  /**
   * Remove a service hook.
   */
  removeAServiceHook: (input: {
    /** The ID or slug of the organization the client keys belong to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the client keys belong to. */
    project_id_or_slug: string;
    /** The GUID of the service hook. */
    hook_id: string;
  }) => Promise<undefined>;

  /**
   * **Deprecated**: This endpoint has been replaced with the [Organization Issues endpoint](/api/events/list-an-organizations-issues/) which supports filtering on project and additional functionality.  Return a list of issues (groups) bound to a project.  All parameters are supplied as query string parameters.    A default query of ``is:unresolved`` is applied. To return results with other statuses send an new query value (i.e. ``?query=`` for all results).  The ``statsPeriod`` parameter can be used to select the timeline stats which should be present. Possible values are: ``""`` (disable),``"24h"`` (default), ``"14d"``  User feedback items from the [User Feedback Widget](https://docs.sentry.io/product/user-feedback/#user-feedback-widget) are built off the issue platform, so to return a list of user feedback items for a specific project, filter for `issue.category:feedback`.
   */
  listAProjectSIssues: (input: {
    /** The ID or slug of the organization the issues belong to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the issues belong to. */
    project_id_or_slug: string;
    /** An optional stat period (can be one of `"24h"`, `"14d"`, and `""`), defaults to "24h" if not provided. */
    statsPeriod?: string;
    /** If this is set to true then short IDs are looked up by this function as well. This can cause the return value of the function to return an event issue of a different project which is why this is an opt-in. Set to 1 to enable. */
    shortIdLookup?: boolean;
    /** An optional Sentry structured search query. If not provided an implied `"is:unresolved"` is assumed. */
    query?: string;
    /** A list of hashes of groups to return. Is not compatible with 'query' parameter. The maximum number of hashes that can be sent is 100. If more are sent, only the first 100 will be used. */
    hashes?: string;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
  }) => Promise<({ annotations: (string)[]; assignedTo: { [key: string]: unknown } | null; count: string; culprit: string; firstSeen: string; hasSeen: boolean; id: string; isBookmarked: boolean; isPublic: boolean; isSubscribed: boolean; lastSeen: string; level: string; logger: string | null; metadata: { filename: string; type: string; value: string } | { title: string }; numComments: number; permalink: string; project: { id?: string; name?: string; slug?: string }; shareId: string | null; shortId: string; stats: { "24h"?: ((number)[])[] }; status: "resolved" | "unresolved" | "ignored"; statusDetails: { [key: string]: unknown }; subscriptionDetails: { [key: string]: unknown } | null; title: string; type: string; userCount: number })[]>;

  /**
   * Bulk mutate various attributes on issues.  The list of issues to modify is given through the `id` query parameter.  It is repeated for each issue that should be modified.  - For non-status updates, the `id` query parameter is required. - For status updates, the `id` query parameter may be omitted for a batch "update all" query. - An optional `status` query parameter may be used to restrict mutations to only events with the given status.  The following attributes can be modified and are supplied as JSON object in the body:  If any IDs are out of scope this operation will succeed without any data mutation.
   */
  bulkMutateAListOfIssues: (input: {
    /** The new status for the issues. Valid values are `"resolved"`, `"resolvedInNextRelease"`, `"unresolved"`, and `"ignored"`. */
    status?: string;
    /** Additional details about the resolution. Valid values are `"inRelease"`, `"inNextRelease"`, `"inCommit"`, `"ignoreDuration"`, `"ignoreCount"`, `"ignoreWindow"`, `"ignoreUserCount"`, and `"ignoreUserWindow"`. */
    statusDetails?: { inRelease?: string; inNextRelease?: boolean; inCommit?: string; ignoreDuration?: number; ignoreCount?: number; ignoreWindow?: number; ignoreUserCount?: number; ignoreUserWindow?: number };
    /** The number of minutes to ignore this issue. */
    ignoreDuration?: number;
    /** Sets the issue to public or private. */
    isPublic?: boolean;
    /** Allows to merge or unmerge different issues. */
    merge?: boolean;
    /** The actor ID (or username) of the user or team that should be assigned to this issue. */
    assignedTo?: string;
    /** In case this API call is invoked with a user context this allows changing of the flag that indicates if the user has seen the event. */
    hasSeen?: boolean;
    /** In case this API call is invoked with a user context this allows changing of the bookmark flag. */
    isBookmarked?: boolean;
    /** The ID or slug of the organization the issues belong to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the issues belong to. */
    project_id_or_slug: string;
    /** A list of IDs of the issues to be mutated. This parameter shall be repeated for each issue. It is optional only if a status is mutated in which case an implicit update all is assumed. */
    id?: number;
    /** Optionally limits the query to issues of the specified status. Valid values are `"resolved"`, `"reprocessing"`, `"unresolved"`, and `"ignored"`. */
    queryStatus?: string;
  }, options?: { query?: { status?: string } }) => Promise<{ isPublic: boolean; status: "resolved" | "unresolved" | "ignored"; statusDetails: { [key: string]: unknown } }>;

  /**
   * Permanently remove the given issues. The list of issues to modify is given through the `id` query parameter.  It is repeated for each issue that should be removed.  Only queries by 'id' are accepted.  If any IDs are out of scope this operation will succeed without any data mutation.
   */
  bulkRemoveAListOfIssues: (input: {
    /** The ID or slug of the organization the issues belong to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the issues belong to. */
    project_id_or_slug: string;
    /** A list of IDs of the issues to be removed. This parameter shall be repeated for each issue, e.g. `?id=1&id=2&id=3`. If this parameter is not provided, it will attempt to remove the first 1000 issues. */
    id?: number;
  }) => Promise<undefined>;

  /**
   * Returns a list of values associated with this key for an issue. Returns at most 1000 values when paginated.
   */
  listATagSValuesForAnIssue: (input: {
    /** The ID of the issue you'd like to query. */
    issue_id: number;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The tag key to look the values up for. */
    key: string;
    /** Sort order of the resulting tag values. Prefix with '-' for descending order. Default is '-id'. */
    sort?: "age" | "count" | "date" | "id";
    /** The name of environments to filter by. */
    environment?: (string)[];
  }) => Promise<({ query?: string | null; key: string; name: string; value: string | null; count: number | null; lastSeen: string | null; firstSeen: string | null })[]>;

  /**
   * This endpoint lists an issue's hashes, which are the generated checksums used to aggregate individual events.
   */
  listAnIssueSHashes: (input: {
    /** The ID or slug of the organization the event belongs to. */
    organization_id_or_slug: string;
    /** The ID of the issue to retrieve. */
    issue_id: string;
    /** If this is set to true, the event payload will include the full event body, including the stacktrace. Set to 1 to enable. */
    full?: boolean;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
  }) => Promise<({ latestEvent?: { eventID: string; dist: string | null; message: string; id: string; size: number; errors: ({ message?: string; type?: string; data?: { column?: number; source?: string; row?: number } })[]; platform: string; type: string; metadata: { type: string; value: string } | { title: string }; tags: ({ value?: string; key?: string; _meta?: string | null })[]; dateCreated: string; dateReceived: string; user: { username: string | null; name: string | null; ip_address: string | null; email: string | null; data: { isStaff?: boolean } | null; id: string } | null; entries: ({ type: string; data: { values: ({ category: string; level: string; event_id: string | null; timestamp: string; data: { [key: string]: unknown } | null; message: string | null; type: string })[] } } | { type: string; data: { fragment: string | null; cookies: ((string)[])[] | null; inferredContentType: string | null; env: { ENV?: string } | null; headers: ((string)[])[]; url: string; query: ((string)[])[]; data: { [key: string]: unknown } | null; method: string | null } } | { type: string; data: { formatted: string } } | { type: string; data: { excOmitted: (number)[] | null; hasSystemFrames: boolean; values: ({ stacktrace: { frames: ({ function: string; errors: string | null; colNo: number | null; vars: { [key: string]: unknown } | null; package: string | null; absPath: string | null; inApp: boolean; lineNo: number; module: string; filename: string; platform: string | null; instructionAddr: string | null; context: ((number | string)[])[]; symbolAddr: string | null; trust: string | null; symbol: string | null })[]; framesOmitted: string | null; registers: string | null; hasSystemFrames: boolean } | null; module: string | null; rawStacktrace: { [key: string]: unknown } | null; mechanism: { type?: string; handled?: boolean } | null; threadId: string | null; value: string; type: string })[] } })[]; packages: { [key: string]: unknown }; sdk: { version?: string; name?: string }; _meta: { user?: string | null; context?: string | null; entries?: { [key: string]: unknown }; contexts?: string | null; message?: string | null; packages?: string | null; tags?: { [key: string]: unknown }; sdk?: string | null }; contexts: { ForbiddenError?: { status?: number; statusText?: string; responseJSON?: { detail?: string }; type?: string }; browser?: { version?: string; type?: string; name?: string }; os?: { version?: string; type?: string; name?: string }; trace?: { span_id?: string; type?: string; trace_id?: string; op?: string }; organization?: { type?: string; id?: string; slug?: string } }; fingerprints: (string)[]; context: { resp?: { status?: number; responseJSON?: { detail?: string }; name?: string; statusText?: string; message?: string; stack?: string }; session?: { foo?: string }; unauthorized?: boolean; url?: string }; groupID: string; title: string }; id?: string })[]>;

  /**
   * Return a list of releases for a given organization.
   */
  listAnOrganizationSReleases: (input: {
    /** The ID or slug of the organization. */
    organization_id_or_slug: string;
    /** This parameter can be used to create a "starts with" filter for the version. */
    query?: string;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
  }) => Promise<({ id?: number; authors: ({ [key: string]: unknown })[]; commitCount: number; data: { [key: string]: unknown }; dateCreated: string; dateReleased: string | null; deployCount: number; firstEvent: string | null; lastCommit: { [key: string]: unknown } | null; lastDeploy: { environment: string; name: string | null; dateStarted: string | null; dateFinished: string; url: string | null; id: string } | string | null | null; lastEvent: string | null; newGroups: number; owner: { [key: string]: unknown } | null; projects: ({ name?: string; slug?: string })[]; ref: string | null; shortVersion: string; version: string; url: string | null })[]>;

  /**
   * Create a new release for the given organization.  Releases are used by Sentry to improve its error reporting abilities by correlating first seen events with the release that might have introduced the problem. Releases are also necessary for source maps and other debug features that require manual upload for functioning well.
   */
  createANewReleaseForAnOrganization: (input: {
    /** A version identifier for this release. Can be a version number, a commit hash, etc. */
    version: string;
    /** A list of project slugs that are involved in this release. */
    projects: (string)[];
    /** An optional commit reference. This is useful if a tagged version has been provided. */
    ref?: string;
    /** A URL that points to the release. This can be the path to an online interface to the source code for instance */
    url?: string;
    /** An optional date that indicates when the release went live. If not provided the current time is assumed. */
    dateReleased?: string;
    /** An optional list of commit data to be associated with the release. Commits must include parameters `id` (the SHA of the commit), and can optionally include `repository`, `message`, `patch_set`, `author_name`, `author_email`, and `timestamp`. */
    commits?: ({ patch_set?: ({ path: string; type: "A" | "M" | "D" })[]; repository?: string; author_name?: string; author_email?: string; timestamp?: string; message?: string; id?: string })[];
    /** An optional way to indicate the start and end commits for each repository included in a release. Head commits must include parameters `repository` and `commit` (the HEAD sha). They can optionally include `previousCommit` (the sha of the HEAD of the previous release), which should be specified if this is the first time you've sent commit data. `commit` may contain a range in the form of `previousCommit..commit`. */
    refs?: ({ repository?: string; commit?: string; previousCommit?: string })[];
    /** The ID or slug of the organization. */
    organization_id_or_slug: string;
  }) => Promise<{ id?: number; authors: ({ [key: string]: unknown })[]; commitCount: number; data: { [key: string]: unknown }; dateCreated: string; dateReleased: string | null; deployCount: number; firstEvent: string | null; lastCommit: { [key: string]: unknown } | null; lastDeploy: { environment: string; name: string | null; dateStarted: string | null; dateFinished: string; url: string | null; id: string } | string | null | null; lastEvent: string | null; newGroups: number; owner: { [key: string]: unknown } | null; projects: ({ name?: string; slug?: string })[]; ref: string | null; shortVersion: string; version: string; url: string | null }>;

  /**
   * Return a list of files for a given release.
   */
  listAnOrganizationSReleaseFiles: (input: {
    /** The ID or slug of the organization. */
    organization_id_or_slug: string;
    /** The version identifier of the release. */
    version: string;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
  }) => Promise<({ sha1: string; dist: string | null; name: string; dateCreated: string; headers: { "Content-Type"?: string }; id: string; size: number })[]>;

  /**
   * Upload a new file for the given release.  Unlike other API requests, files must be uploaded using the traditional multipart/form-data content-type.  Requests to this endpoint should use the region-specific domain eg. `us.sentry.io` or `de.sentry.io`.  The optional 'name' attribute should reflect the absolute path that this file will be referenced as. For example, in the case of JavaScript you might specify the full web URI.
   */
  uploadANewOrganizationReleaseFile: (input: {
    /** The multipart encoded file. */
    file: string;
    /** The name (full path) of the file. */
    name?: string;
    /** The name of the dist. */
    dist?: string;
    /** This parameter can be supplied multiple times to attach headers to the file. Each header is a string in the format `key:value`. For instance it can be used to define a content type. */
    header?: string;
    /** The ID or slug of the organization. */
    organization_id_or_slug: string;
    /** The version identifier of the release. */
    version: string;
  }) => Promise<undefined>;

  /**
   * Return a list of files for a given release.
   */
  listAProjectSReleaseFiles: (input: {
    /** The ID or slug of the organization. */
    organization_id_or_slug: string;
    /** The ID or slug of the project. */
    project_id_or_slug: string;
    /** The version identifier of the release. */
    version: string;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
  }) => Promise<({ sha1: string; dist: string | null; name: string; dateCreated: string; headers: { "Content-Type"?: string }; id: string; size: number })[]>;

  /**
   * Upload a new file for the given release.  Unlike other API requests, files must be uploaded using the traditional multipart/form-data content-type.  Requests to this endpoint should use the region-specific domain eg. `us.sentry.io` or `de.sentry.io`  The optional 'name' attribute should reflect the absolute path that this file will be referenced as. For example, in the case of JavaScript you might specify the full web URI.
   */
  uploadANewProjectReleaseFile: (input: {
    /** The multipart encoded file. */
    file: string;
    /** The name (full path) of the file. */
    name?: string;
    /** The name of the dist. */
    dist?: string;
    /** This parameter can be supplied multiple times to attach headers to the file. Each header is a string in the format `key:value`. For instance it can be used to define a content type. */
    header?: string;
    /** The ID or slug of the organization. */
    organization_id_or_slug: string;
    /** The ID or slug of the project. */
    project_id_or_slug: string;
    /** The version identifier of the release. */
    version: string;
  }) => Promise<{ sha1: string; dist: string | null; name: string; dateCreated: string; headers: { "Content-Type"?: string }; id: string; size: number }>;

  /**
   * Retrieve a file for a given release.
   */
  retrieveAnOrganizationReleaseSFile: (input: {
    /** The ID or slug of the organization. */
    organization_id_or_slug: string;
    /** The version identifier of the release. */
    version: string;
    /** The ID of the file to retrieve. */
    file_id: string;
    /** If this is set to true, then the response payload will be the raw file contents. Otherwise, the response will be the file metadata as JSON. */
    download?: boolean;
  }) => Promise<{ sha1: string; dist: string | null; name: string; dateCreated: string; headers: { "Content-Type"?: string }; id: string; size: number }>;

  /**
   * Update an organization release file.
   */
  updateAnOrganizationReleaseFile: (input: {
    /** The new name (full path) of the file. */
    name?: string;
    /** The new name of the dist. */
    dist?: string;
    /** The ID or slug of the organization. */
    organization_id_or_slug: string;
    /** The version identifier of the release. */
    version: string;
    /** The ID of the file to retrieve. */
    file_id: string;
  }) => Promise<{ sha1: string; dist: string | null; name: string; dateCreated: string; headers: { "Content-Type"?: string }; id: string; size: number }>;

  /**
   * Delete a file for a given release.
   */
  deleteAnOrganizationReleaseSFile: (input: {
    /** The ID or slug of the organization the release belongs to. */
    organization_id_or_slug: string;
    /** The version identifier of the release. */
    version: string;
    /** The ID of the file to delete. */
    file_id: string;
  }) => Promise<undefined>;

  /**
   * Retrieve a file for a given release.
   */
  retrieveAProjectReleaseSFile: (input: {
    /** The ID or slug of the organization. */
    organization_id_or_slug: string;
    /** The ID or slug of the project. */
    project_id_or_slug: string;
    /** The version identifier of the release. */
    version: string;
    /** The ID of the file to retrieve. */
    file_id: string;
    /** If this is set to true, then the response payload will be the raw file contents. Otherwise, the response will be the file metadata as JSON. */
    download?: boolean;
  }) => Promise<{ sha1: string; dist: string | null; name: string; dateCreated: string; headers: { "Content-Type"?: string }; id: string; size: number }>;

  /**
   * Update a project release file.
   */
  updateAProjectReleaseFile: (input: {
    /** The new name (full path) of the file. */
    name?: string;
    /** The new name of the dist. */
    dist?: string;
    /** The ID or slug of the organization. */
    organization_id_or_slug: string;
    /** The ID or slug of the project. */
    project_id_or_slug: string;
    /** The version identifier of the release. */
    version: string;
    /** The ID of the file to retrieve. */
    file_id: string;
  }) => Promise<{ sha1: string; dist: string | null; name: string; dateCreated: string; headers: { "Content-Type"?: string }; id: string; size: number }>;

  /**
   * Delete a file for a given release.
   */
  deleteAProjectReleaseSFile: (input: {
    /** The ID or slug of the organization the release belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project. */
    project_id_or_slug: string;
    /** The version identifier of the release. */
    version: string;
    /** The ID of the file to delete. */
    file_id: string;
  }) => Promise<undefined>;

  /**
   * List an organization release's commits.
   */
  listAnOrganizationReleaseSCommits: (input: {
    /** The ID or slug of the organization the release belongs to. */
    organization_id_or_slug: string;
    /** The version identifier of the release. */
    version: string;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
  }) => Promise<({ dateCreated: string; id: string; message: string | null })[]>;

  /**
   * List a project release's commits.
   */
  listAProjectReleaseSCommits: (input: {
    /** The ID or slug of the organization the release belongs to. */
    organization_id_or_slug: string;
    /** The ID or slug of the project the release belongs to. */
    project_id_or_slug: string;
    /** The version identifier of the release. */
    version: string;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
  }) => Promise<({ dateCreated: string; id: string; message: string | null })[]>;

  /**
   * Retrieve files changed in a release's commits
   */
  retrieveFilesChangedInAReleaseSCommits: (input: {
    /** The ID or slug of the organization the release belongs to. */
    organization_id_or_slug: string;
    /** The version identifier of the release. */
    version: string;
  }) => Promise<undefined>;

  /**
   * Return a list of integration platform installations for a given organization.
   */
  listAnOrganizationSIntegrationPlatformInstallations: (input: {
    /** The organization short name. */
    organization_id_or_slug: string;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
  }) => Promise<({ app: { uuid: string; slug: string; sentryAppId: number }; organization: { slug: string }; uuid: string; status: string })[]>;

  /**
   * Create or update an external issue from an integration platform integration.
   */
  createOrUpdateAnExternalIssue: (input: {
    /** The ID of the Sentry issue to link the external issue to. */
    issueId: number;
    /** The URL of the external service to link the issue to. */
    webUrl: string;
    /** The external service's project. */
    project: string;
    /** A unique identifier of the external issue. */
    identifier: string;
    /** The uuid of the integration platform integration. */
    uuid: string;
  }) => Promise<{ id: string; issueId: string; serviceType: string; displayName: string; webUrl: string }>;

  /**
   * Delete an external issue.
   */
  deleteAnExternalIssue: (input: {
    /** The uuid of the integration platform integration. */
    uuid: string;
    /** The ID of the external issue. */
    external_issue_id: string;
  }) => Promise<undefined>;

  /**
   * Enables Spike Protection feature for some of the projects within the organization.
   */
  enableSpikeProtection: (input: {
    /** Slugs of projects to enable Spike Protection for. Set to `$all` to enable Spike Protection for all the projects in the organization. */
    projects: (string)[];
    /** The ID or slug of the organization the projects belong to */
    organization_id_or_slug: string;
  }) => Promise<undefined>;

  /**
   * Disables Spike Protection feature for some of the projects within the organization.
   */
  disableSpikeProtection: (input: {
    /** Slugs of projects to disable Spike Protection for. Set to `$all` to disable Spike Protection for all the projects in the organization. */
    projects: (string)[];
    /** The ID or slug of the organization the projects belong to */
    organization_id_or_slug: string;
  }) => Promise<undefined>;

  /**
   * Return details on an individual issue, including its basic stats, comment and user-report counts, and a summary of the latest event.
   */
  retrieveAnIssue: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the issue you'd like to query. */
    issue_id: number;
    /** The name of environments to filter by. */
    environment?: (string)[];
    /** Additional data to include in the response. */
    expand?: ("forecast" | "inbox" | "integrationIssues" | "latestEventHasAttachments" | "owners" | "sentryAppIssues")[];
    /** Fields to remove from the response to improve query performance. */
    collapse?: ("release" | "stats" | "tags")[];
  }) => Promise<{ isUnhandled?: boolean; count?: string; userCount?: number; firstSeen?: string | null; lastSeen?: string | null; id: string; shareId: string | null; shortId: string; title: string; culprit: string | null; permalink: string; logger: string | null; level: string; status: string; statusDetails: { autoResolved?: boolean; ignoreCount?: number; ignoreUntil?: string; ignoreUserCount?: number; ignoreUserWindow?: number; ignoreWindow?: number; actor?: { identities?: ({ id: string; name: string; organization: { slug: string; name: string }; provider: { id: string; name: string }; dateVerified: string; dateSynced: string })[]; avatar?: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; authenticators?: (unknown)[]; canReset2fa?: boolean; id: string; name: string; username: string; email: string; avatarUrl: string; isActive: boolean; isSuspended: boolean; hasPasswordAuth: boolean; isManaged: boolean; dateJoined: string; lastLogin: string | null; has2fa: boolean; lastActive: string | null; isSuperuser: boolean; isStaff: boolean; experiments: { [key: string]: unknown }; emails: ({ id: string; email: string; is_verified: boolean })[] }; inNextRelease?: boolean; inRelease?: string; inCommit?: string; pendingEvents?: number; info?: unknown }; substatus: string | null; isPublic: boolean; platform: string | null; priority: string | null; priorityLockedAt: string | null; seerFixabilityScore: number | null; seerAutofixLastTriggered: string | null; seerExplorerAutofixLastTriggered: string | null; project: { id: string; name: string; slug: string; platform: string | null }; type: string; issueType: string; issueCategory: string; metadata: { [key: string]: unknown }; numComments: number; assignedTo: { type: "user" | "team"; id: string; name: string; email?: string } | null; isBookmarked: boolean; isSubscribed: boolean; subscriptionDetails: { disabled?: boolean; reason?: string } | null; hasSeen: boolean; annotations: ({ displayName: string; url: string })[]; firstRelease?: { [key: string]: unknown } | null; lastRelease?: { [key: string]: unknown } | null; tags?: ({ [key: string]: unknown })[]; stats?: { [key: string]: ((number)[])[] | undefined }; inbox?: { [key: string]: unknown } | null; owners?: ({ [key: string]: unknown })[] | null; forecast?: { [key: string]: unknown }; integrationIssues?: ({ [key: string]: unknown })[]; sentryAppIssues?: ({ [key: string]: unknown })[]; latestEventHasAttachments?: boolean; activity: ({ [key: string]: unknown })[]; seenBy: ({ [key: string]: unknown })[]; pluginActions: (unknown)[]; pluginIssues: ({ [key: string]: unknown })[]; pluginContexts: ({ [key: string]: unknown })[]; userReportCount: number; participants: ({ [key: string]: unknown })[] }>;

  /**
   * Update an individual issue's attributes. Only the attributes submitted are modified.
   */
  updateAnIssue: (input: {
    /** If true, marks the issue as reviewed by the requestor. */
    inbox: boolean;
    /** Limit mutations to only issues with the given status.  * `resolved` * `unresolved` * `ignored` * `resolvedInNextRelease` * `muted` */
    status: "resolved" | "unresolved" | "ignored" | "resolvedInNextRelease" | "muted";
    /** Additional details about the resolution. Status detail updates that include release data are only allowed for issues within a single project. */
    statusDetails: { inNextRelease: boolean; inRelease: string; inCommit?: { commit: string; repository: string }; ignoreDuration: number; ignoreCount: number; ignoreWindow: number; ignoreUserCount: number; ignoreUserWindow: number };
    /** The new substatus of the issue.  * `archived_until_escalating` * `archived_until_condition_met` * `archived_forever` * `escalating` * `ongoing` * `regressed` * `new` */
    substatus: "archived_until_escalating" | "archived_until_condition_met" | "archived_forever" | "escalating" | "ongoing" | "regressed" | "new" | null | null;
    /** If true, marks the issue as seen by the requestor. */
    hasSeen: boolean;
    /** If true, bookmarks the issue for the requestor. */
    isBookmarked: boolean;
    /** If true, publishes the issue. */
    isPublic: boolean;
    /** If true, subscribes the requestor to the issue. */
    isSubscribed: boolean;
    /** If true, merges the issues together. */
    merge: boolean;
    /** If true, discards the issues instead of updating them. */
    discard: boolean;
    /** The user or team that should be assigned to the issues. Values take the form of `<user_id>`, `user:<user_id>`, `<username>`, `<user_primary_email>`, or `team:<team_id>`. */
    assignedTo: string;
    /** The priority that should be set for the issues  * `low` * `medium` * `high` */
    priority: "low" | "medium" | "high";
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the issue you'd like to query. */
    issue_id: number;
  }) => Promise<{ isUnhandled?: boolean; count?: string; userCount?: number; firstSeen?: string | null; lastSeen?: string | null; id: string; shareId: string | null; shortId: string; title: string; culprit: string | null; permalink: string; logger: string | null; level: string; status: string; statusDetails: { autoResolved?: boolean; ignoreCount?: number; ignoreUntil?: string; ignoreUserCount?: number; ignoreUserWindow?: number; ignoreWindow?: number; actor?: { identities?: ({ id: string; name: string; organization: { slug: string; name: string }; provider: { id: string; name: string }; dateVerified: string; dateSynced: string })[]; avatar?: { avatarType?: string; avatarUuid?: string | null; avatarUrl?: string | null }; authenticators?: (unknown)[]; canReset2fa?: boolean; id: string; name: string; username: string; email: string; avatarUrl: string; isActive: boolean; isSuspended: boolean; hasPasswordAuth: boolean; isManaged: boolean; dateJoined: string; lastLogin: string | null; has2fa: boolean; lastActive: string | null; isSuperuser: boolean; isStaff: boolean; experiments: { [key: string]: unknown }; emails: ({ id: string; email: string; is_verified: boolean })[] }; inNextRelease?: boolean; inRelease?: string; inCommit?: string; pendingEvents?: number; info?: unknown }; substatus: string | null; isPublic: boolean; platform: string | null; priority: string | null; priorityLockedAt: string | null; seerFixabilityScore: number | null; seerAutofixLastTriggered: string | null; seerExplorerAutofixLastTriggered: string | null; project: { id: string; name: string; slug: string; platform: string | null }; type: string; issueType: string; issueCategory: string; metadata: { [key: string]: unknown }; numComments: number; assignedTo: { type: "user" | "team"; id: string; name: string; email?: string } | null; isBookmarked: boolean; isSubscribed: boolean; subscriptionDetails: { disabled?: boolean; reason?: string } | null; hasSeen: boolean; annotations: ({ displayName: string; url: string })[] }>;

  /**
   * Asynchronously queue an individual issue for deletion.
   */
  removeAnIssue: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the issue you'd like to query. */
    issue_id: number;
  }) => Promise<undefined>;

  /**
   * Retrieve the current detailed state of an issue fix process for a specific issue including:  - Current status - Steps performed and their outcomes - Repository information and permissions - Root Cause Analysis - Proposed Solution - Generated code changes  This endpoint although documented is still experimental and the payload may change in the future.
   */
  retrieveSeerIssueFixState: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the issue you'd like to query. */
    issue_id: number;
  }) => Promise<{ autofix: { [key: string]: unknown } | null }>;

  /**
   * Trigger a Seer Issue Fix run for a specific issue.  The issue fix process can: - Identify the root cause of the issue - Propose a solution - Generate code changes - Create a pull request with the fix  The process runs asynchronously, and you can get the state using the GET endpoint.
   */
  startSeerIssueFix: (input: {
    /** Which autofix step to run.  * `root_cause` * `solution` * `code_changes` * `open_pr` * `coding_agent_handoff` */
    step?: "root_cause" | "solution" | "code_changes" | "open_pr" | "coding_agent_handoff";
    /** Where the issue fix process should stop. If not provided, will run to root cause.  * `root_cause` * `solution` * `code_changes` * `open_pr` */
    stopping_point?: "root_cause" | "solution" | "code_changes" | "open_pr";
    /** Existing run ID to continue. If not provided, starts a new run. */
    run_id?: number;
    /** Coding agent integration ID. Required for coding_agent_handoff step (unless provider is specified). */
    integration_id?: number;
    /** Coding agent provider (e.g., 'github_copilot'). Alternative to integration_id for user-authenticated providers. */
    provider?: string;
    /** Optional user context to append to the step prompt. */
    user_context?: string;
    /** Optional repository name for which to create the pull request. Do not pass a repository name to create pull requests in all relevant repositories. */
    repo_name?: string;
    /** Block index to insert at. When provided, truncates blocks after this point for retry-from-step. */
    insert_index?: number;
    /** Referrer identifying where the issue fix was triggered from. */
    referrer?: string;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the issue you'd like to query. */
    issue_id: number;
  }) => Promise<{ run_id: number }>;

  /**
   * Return a list of error events bound to an issue
   */
  listAnIssueSEvents: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the issue you'd like to query. */
    issue_id: number;
    /** The start of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`. */
    start?: string;
    /** The end of the period of time for the query, expected in ISO-8601 format. For example, `2001-12-14T12:34:56.7890`. */
    end?: string;
    /** The period of time for the query, will override the start & end parameters, a number followed by one of: - `d` for days - `h` for hours - `m` for minutes - `s` for seconds - `w` for weeks  For example, `24h`, to mean query data starting from 24 hours ago to now. */
    statsPeriod?: string;
    /** The name of environments to filter by. */
    environment?: (string)[];
    /** Specify true to include the full event body, including the stacktrace, in the event payload. */
    full?: boolean;
    /** Return events in pseudo-random order. This is deterministic so an identical query will always return the same events in the same order. */
    sample?: boolean;
    /** An optional search query for filtering events. See [search syntax](https://docs.sentry.io/concepts/search/) and queryable event properties at [Sentry Search Documentation](https://docs.sentry.io/concepts/search/searchable-properties/events/) for more information. An example query might be `query=transaction:foo AND release:abc` */
    query?: string;
    /** A pointer to the last object fetched and its sort order; used to retrieve the next or previous results. */
    cursor?: string;
  }) => Promise<({ id: string; "event.type": string; groupID: string | null; eventID: string; projectID: string; message: string; title: string; location: string | null; culprit: string | null; user: { id?: string | null; email?: string | null; username?: string | null; ip_address?: string | null; name?: string | null; geo?: { [key: string]: string | undefined } | null; data?: { [key: string]: unknown } | null } | null; tags: ({ query?: string; key: string; value: string })[]; platform: string | null; dateCreated: string; crashFile: string | null; metadata: { [key: string]: unknown } | null })[]>;

  /**
   * Retrieves the details of an issue event.
   */
  retrieveAnIssueEvent: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the issue you'd like to query. */
    issue_id: number;
    /** The ID of the event to retrieve, or 'latest', 'oldest', or 'recommended'. */
    event_id: "latest" | "oldest" | "recommended";
    /** The name of environments to filter by. */
    environment?: (string)[];
  }) => Promise<{ id: string; groupID: string | null; eventID: string; projectID: string; message: string | null; title: string; location: string | null; user: { id?: string | null; email?: string | null; username?: string | null; ip_address?: string | null; name?: string | null; geo?: { [key: string]: string | undefined } | null; data?: { [key: string]: unknown } | null } | null; tags: ({ query?: string; key: string; value: string })[]; platform: string; dateReceived: string | null; contexts: { [key: string]: unknown } | null; size: number | null; entries: (unknown)[]; dist: string | null; sdk: { [key: string]: string | undefined }; context: { [key: string]: unknown } | null; packages: { [key: string]: unknown }; type: string; metadata: unknown; errors: (unknown)[]; occurrence: unknown; _meta: { [key: string]: unknown }; crashFile?: string | null; culprit?: string | null; dateCreated?: string; fingerprints?: (string)[]; groupingConfig?: unknown; startTimestamp?: string; endTimestamp?: string; measurements?: unknown; breakdowns?: unknown; release: { id?: number; commitCount?: number; data?: { [key: string]: unknown }; dateCreated?: string; dateReleased?: string | null; deployCount?: number; ref?: string | null; lastCommit?: { [key: string]: unknown } | null; lastDeploy?: { dateStarted?: string | null; url?: string | null; id: string; environment: string; dateFinished: string; name: string } | null; status?: string; url?: string | null; userAgent?: string | null; version?: string | null; versionInfo?: { description?: string; package: string | null; version: { [key: string]: unknown }; buildHash: string | null } | null } | null; userReport: { id: string; eventID: string; name: string | null; email: string | null; comments: string; dateCreated: string; user: { id: string; username: string | null; email: string | null; name: string | null; ipAddress: string | null; avatarUrl: string | null } | null; event: { id: string; eventID: string } } | null; sdkUpdates: ({ [key: string]: unknown })[]; resolvedWith: (string)[]; nextEventID: string | null; previousEventID: string | null }>;

  /**
   * Retrieve custom integration issue links for the given Sentry issue
   */
  retrieveCustomIntegrationIssueLinksForTheGivenSentryIssue: (input: {
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The ID of the issue you'd like to query. */
    issue_id: number;
  }) => Promise<({ id: string; issueId: string; serviceType: string; displayName: string; webUrl: string })[]>;

  /**
   * Return a list of values associated with this key for an issue. When paginated can return at most 1000 values.
   */
  retrieveTagDetails: (input: {
    /** The ID of the issue you'd like to query. */
    issue_id: number;
    /** The ID or slug of the organization the resource belongs to. */
    organization_id_or_slug: string;
    /** The tag key to look the values up for. */
    key: string;
    /** The name of environments to filter by. */
    environment?: (string)[];
  }) => Promise<{ uniqueValues?: number | null; totalValues?: number | null; topValues?: ({ query?: string | null; key: string; name: string; value: string | null; count: number | null; lastSeen: string | null; firstSeen: string | null })[] | null; key: string; name: string }>;
};

export * from "./schemas.js";
