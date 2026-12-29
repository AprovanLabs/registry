export type FlagJsonValue = string | number | (FlagJsonValue)[] | { [key: string]: FlagJsonValue | undefined } | false | true | null;

/** This object contains information related to the pagination of the current request, including the necessary parameters to get the next or previous page of data. */
export type Pagination = {
  /** Amount of items in the current page. */
  count: number;
  /** Timestamp that must be used to request the next page. */
  next: number | null;
  /** Timestamp that must be used to request the previous page. */
  prev: number | null;
};

/** Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary. */
export type AclAction = "create" | "delete" | "list" | "read" | "update";

/** The member was successfully added to the team. */
export type InvitedTeamMember = {
  /** The email of the invited user. */
  email: string;
  /** The role used for the invitation */
  role: "BILLING" | "CONTRIBUTOR" | "DEVELOPER" | "MEMBER" | "OWNER" | "SECURITY" | "VIEWER" | "VIEWER_FOR_PLUS";
  /** The team permissions of the user */
  teamPermissions?: ("AiGatewayBudgetManager" | "AiGatewayCredits" | "AiGatewaySettings" | "AiGatewayTranscriptsManager" | "AiGatewayTranscriptsViewer" | "AiGatewayUser" | "AiTranscriptsFromTeamViewer" | "ConnectorManager" | "ConnectorProjectDeveloper" | "CreateProject" | "EnvVariableManager" | "EnvironmentManager" | "FullProductionDeployment" | "IntegrationManager" | "OrgAdmin" | "OrgViewer" | "UsageViewer" | "V0Builder" | "V0Chatter" | "V0Viewer" | "WorkflowDecryptor")[];
  /** The team roles of the user */
  teamRoles?: ("BILLING" | "CONTRIBUTOR" | "DEVELOPER" | "MEMBER" | "OWNER" | "SECURITY" | "VIEWER" | "VIEWER_FOR_PLUS")[];
  /** The ID of the invited user */
  uid: string;
  /** The username of the invited user */
  username: string;
};

/** Data representing a Team. */
export type Team = {
  /** Timestamp (ms) after which API keys created at or before this time are considered invalid for this team. */
  apiKeysInvalidatedAt?: number;
  /** Timestamp (ms) after which Vercel App tokens created at or before this time are considered invalid for this team. */
  appTokensInvalidatedAt?: number;
  /** The ID of the file used as avatar for this Team. */
  avatar: string | null;
  /** The team's billing plan. */
  billing: { plan: "enterprise" | "hobby" | "pro" } | null;
  connect?: { enabled?: false | true };
  /** UNIX timestamp (in milliseconds) when the Team was created. */
  createdAt: number;
  /** The ID of the user who created the Team. */
  creatorId: string;
  /** Default continuous-usage billing kind for projects under this team. Absent means projects stay unmetered. */
  defaultContinuousUsageKind?: "metered" | "unmetered";
  /** Deployment protection defaults for new projects in this team. When no Vercel Authentication default is saved, `ssoProtection` shows Standard Protection. An explicitly saved `null` remains disabled. Organization policy may override the team default during project creation. */
  defaultDeploymentProtection: { passwordProtection?: { deploymentType: string } | null; ssoProtection?: { deploymentType: string } | null };
  /** Deprecated. Use /v1/settings/deployment-retention instead. */
  defaultExpirationSettings?: { deploymentsToKeep?: number; expirationDays?: number; expirationDaysCanceled?: number; expirationDaysErrored?: number; expirationDaysProduction?: number };
  /** Default Passport configuration for new projects in this team. */
  defaultPassport?: { connectorId: string; deploymentType: "all" | "all_except_custom_domains" | "preview" | "prod_deployment_urls_and_all_previews" } | null;
  /** Default job configuration applied to new projects created in this team. */
  defaultProjectJobs?: { "flag-definitions-present"?: { targets: (string)[] }; "health-check"?: { targets: (string)[] }; lint?: { targets: (string)[] }; "mfe-config-present"?: { targets: (string)[] }; typecheck?: { targets: (string)[] } };
  /** Default roles for the team. */
  defaultRoles?: { teamPermissions?: ("AiGatewayBudgetManager" | "AiGatewayCredits" | "AiGatewaySettings" | "AiGatewayTranscriptsManager" | "AiGatewayTranscriptsViewer" | "AiGatewayUser" | "AiTranscriptsFromTeamViewer" | "ConnectorManager" | "ConnectorProjectDeveloper" | "CreateProject" | "EnvVariableManager" | "EnvironmentManager" | "FullProductionDeployment" | "IntegrationManager" | "OrgAdmin" | "OrgViewer" | "UsageViewer" | "V0Builder" | "V0Chatter" | "V0Viewer" | "WorkflowDecryptor")[]; teamRoles?: ("BILLING" | "CONTRIBUTOR" | "DEVELOPER" | "MEMBER" | "OWNER" | "SECURITY" | "VIEWER" | "VIEWER_FOR_PLUS")[] };
  /** Composable deployment-time policy for the team. Used as the default for every project on the team, with optional per-project overrides on `project.deploymentPolicy`. */
  deploymentPolicy?: { deploymentSources?: ({ enabled: false | true; environments: ({ target: "preview" | "production"; type: "system" } | { environmentId: string; type: "custom" })[]; sources: ("cli" | "deploy-hook" | "git" | "integration" | "rest-api" | "v0")[] })[]; gitSources?: ({ enabled: false | true; environments: ({ target: "preview" | "production"; type: "system" } | { environmentId: string; type: "custom" })[]; sources: ({ org: string; provider: "bitbucket" | "github"; repo?: string } | { namespace: string; project?: string; provider: "gitlab" })[] })[] };
  /** Pro deployment-storage pricing rollout cohort and milestones. Absent when the team has not been placed in a rollout cohort yet. */
  deploymentStorageRollout?: { cohort: "already_metered" | "extreme" | "high" | "low" | "medium" | "medium_no_billing_history" | "medium_plus" | "medium_under_50g" | "medium_under_5_percent" | "metered_opt_in"; discountAppliedAt?: number; discountDays?: number; meteredAt?: number; meterReason?: "low_scheduled" | "medium_scheduled" | "retention_opt_out"; retentionAppliedAt?: number; retentionOptOutAt?: number };
  /** A short description of the Team. */
  description: string | null;
  /** Directory Sync source, using existing local connection and organization authority rules. */
  directorySyncSource: "none" | "organization" | "team";
  /** Provider type of the directory selected by directorySyncSource. */
  directorySyncType?: string;
  /** Default for projects in the team. When `true`, projects in this team will not emit GitHub repository-dispatch events on deployment events unless the project explicitly overrides this setting via `project.gitProviderOptions.disableRepositoryDispatchEvents`. */
  disableRepositoryDispatchEvents?: false | true;
  /** Require production secrets to use a different value than preview or development. */
  disjunctiveProductionSecretPolicy?: "default" | "off" | "on" | null | null;
  /** Controls who can request access to protected deployments. */
  dpAccessRequestsMode?: "all" | "email-domain" | "none";
  /** Hostname that'll be matched with emails on sign-up to automatically join the Team. */
  emailDomain?: string | null;
  /** Whether toolbar is enabled on preview deployments */
  enablePreviewFeedback?: "default" | "default-force" | "off" | "off-force" | "on" | "on-force" | null | null;
  /** Whether toolbar is enabled on production deployments */
  enableProductionFeedback?: "default" | "default-force" | "off" | "off-force" | "on" | "on-force" | null | null;
  /** Indicates if IP addresses should be accessible in observability (o11y) tooling */
  hideIpAddresses?: false | true | null | null;
  /** Indicates if IP addresses should be accessible in log drains */
  hideIpAddressesInLogDrains?: false | true | null | null;
  /** The Team's unique identifier. */
  id: string;
  /** Timestamp (ms) after which integration tokens created at or before this time are considered invalid for this team. */
  integrationTokensInvalidatedAt?: number;
  /** Code that can be used to join this Team. Only visible to Team owners. */
  inviteCode?: string;
  ipBuckets?: ({ bucket: string; default?: false | true; supportUntil?: number })[];
  /** Property indicating that this Team data contains full information. Limited Team data has `limited: true`. */
  limited: false;
  /** The membership of the authenticated User in relation to the Team. */
  membership?: { accessRequestedAt?: number; confirmed: true; created: number; createdAt: number; entitlements?: ({ entitlement: string })[]; isOrgBackingTeamMembership?: false | true; joinedFrom?: { commitId?: string; dsyncConnectedAt?: number; dsyncUserId?: string; gitUserId?: string | number; gitUserLogin?: string; idpUserId?: string; origin: "account-update" | "bitbucket" | "dsync" | "feedback" | "github" | "gitlab" | "import" | "link" | "mail" | "nsnb-auto-approve" | "nsnb-hobby-upgrade" | "nsnb-invite" | "nsnb-redeploy" | "nsnb-redeploy-attribution-card" | "nsnb-request-access" | "nsnb-viewer-upgrade" | "org-admin-sync" | "organization-teams" | "saml" | "teams"; repoId?: string; repoPath?: string; ssoConnectedAt?: number; ssoIdFingerprint?: string; ssoUserId?: string }; organizationId?: string; role: "BILLING" | "CONTRIBUTOR" | "DEVELOPER" | "MEMBER" | "OWNER" | "SECURITY" | "VIEWER" | "VIEWER_FOR_PLUS"; teamId?: string; teamPermissions?: ("AiGatewayBudgetManager" | "AiGatewayCredits" | "AiGatewaySettings" | "AiGatewayTranscriptsManager" | "AiGatewayTranscriptsViewer" | "AiGatewayUser" | "AiTranscriptsFromTeamViewer" | "ConnectorManager" | "ConnectorProjectDeveloper" | "CreateProject" | "EnvVariableManager" | "EnvironmentManager" | "FullProductionDeployment" | "IntegrationManager" | "OrgAdmin" | "OrgViewer" | "UsageViewer" | "V0Builder" | "V0Chatter" | "V0Viewer" | "WorkflowDecryptor")[]; teamRoles?: ("BILLING" | "CONTRIBUTOR" | "DEVELOPER" | "MEMBER" | "OWNER" | "SECURITY" | "VIEWER" | "VIEWER_FOR_PLUS")[]; uid?: string };
  /** Name associated with the Team account, or `null` if none has been provided. */
  name: string | null;
  /** NSNB configuration for the team. */
  nsnbConfig?: { preference: "auto-approval" | "block" | "manual-approval" };
  /** Best-effort ID of the organization’s root billing team. When present, compare `orgRootTeamId === id` to identify the root team. It may be omitted even when `parentId` is set if organization resolution fails or the referenced organization is missing. Always omitted for non-organization teams. */
  orgRootTeamId?: string;
  /** The organizationId for teams that belong to an organization (set on both the organization's root team and its child teams). */
  parentId?: string;
  /** Timestamp (ms) after which personal access tokens created at or before this time are considered invalid for this team. */
  personalAccessTokensInvalidatedAt?: number;
  /** Whether the team is a platform team. */
  platform?: false | true;
  /** The hostname that is currently set as the Custom Domain Suffix (formerly Preview Deployment Suffix). */
  previewDeploymentSuffix?: string | null;
  /** Is remote caching enabled for this team */
  remoteCaching?: { enabled?: false | true };
  /** When enabled, all projects in the team require commits to be signed and verified by the git provider before deployments will be created. Projects may override this via `project.gitProviderOptions.requireVerifiedCommits` (gated by `Project:Update`). */
  requireVerifiedCommits?: false | true;
  resourceConfig?: { blobStores?: number; buildEntitlements?: { enhancedBuilds?: false | true }; buildMachine?: { default?: "basic" | "elastic" | "enhanced" | "standard" | "turbo" }; concurrentBuilds?: number; customEnvironmentsPerProject?: number; edgeConfigs?: number; edgeConfigSize?: number; elasticConcurrencyEnabled?: false | true; kvDatabases?: number; postgresDatabases?: number; serverlessFunctionMaxMemorySize?: number };
  /** When "Single Sign-On (SAML)" is configured, this object contains information regarding the configuration of the Identity Provider (IdP). */
  saml?: { connection?: { connectedAt: number; lastReceivedWebhookEvent?: number; lastSyncedAt?: number; state: string; syncState?: "ACTIVE" | "SETUP"; type: string; status: string }; defaultRedirectUri?: "v0.app" | "v0.dev" | "vercel.com"; directory?: { connectedAt: number; lastReceivedWebhookEvent?: number; lastSyncedAt?: number; state: string; syncState?: "ACTIVE" | "SETUP"; type: string }; enforced: false | true; roles?: { [key: string]: { accessGroupId: string } | { teamPermissions?: ("AiGatewayBudgetManager" | "AiGatewayCredits" | "AiGatewaySettings" | "AiGatewayTranscriptsManager" | "AiGatewayTranscriptsViewer" | "AiGatewayUser" | "AiTranscriptsFromTeamViewer" | "ConnectorManager" | "ConnectorProjectDeveloper" | "CreateProject" | "EnvVariableManager" | "EnvironmentManager" | "FullProductionDeployment" | "IntegrationManager" | "OrgAdmin" | "OrgViewer" | "UsageViewer" | "V0Builder" | "V0Chatter" | "V0Viewer" | "WorkflowDecryptor")[]; teamRoles: ("BILLING" | "CONTRIBUTOR" | "DEVELOPER" | "MEMBER" | "OWNER" | "SECURITY" | "VIEWER" | "VIEWER_FOR_PLUS")[] } | "BILLING" | "CONTRIBUTOR" | "DEVELOPER" | "MEMBER" | "OWNER" | "SECURITY" | "VIEWER" | "VIEWER_FOR_PLUS" | undefined } };
  /** Sensitive environment variable policy for this team */
  sensitiveEnvironmentVariablePolicy?: "default" | "off" | "on" | null | null;
  /** The Team's slug, which is unique across the Vercel platform. */
  slug: string;
  /** The prefix that is prepended to automatic aliases. */
  stagingPrefix: string;
  /** When enabled, creating and managing connectors requires Owner role or the ConnectorManager permission. */
  strictConnectors?: { enabled: false | true; updatedAt: number };
  /** When enabled, deployment protection settings require stricter permissions (owner-only). */
  strictDeploymentProtectionSettings?: { enabled: false | true; updatedAt: number };
  /** When enabled, adding, changing, or removing project password protection requires Owner role. */
  strictPasswordProtectionSettings?: { enabled: false | true; updatedAt: number };
  /** When enabled, creating shareable links requires Owner role. */
  strictShareableLinks?: { enabled: false | true; updatedAt: number };
  /** Timestamp (in milliseconds) of when the Team was last updated. */
  updatedAt: number;
  [key: string]: unknown;
};

/** A limited form of data representing a Team, due to the authentication token missing privileges to read the full Team data. */
export type TeamLimited = {
  /** The ID of the file used as avatar for this Team. */
  avatar: string | null;
  /** UNIX timestamp (in milliseconds) when the Team was created. */
  createdAt: number;
  /** Directory Sync source, using existing local connection and organization authority rules. */
  directorySyncSource: "none" | "organization" | "team";
  /** Provider type of the directory selected by directorySyncSource. */
  directorySyncType?: string;
  /** The Team's unique identifier. */
  id: string;
  /** Property indicating that this Team data contains only limited information, due to the authentication token missing privileges to read the full Team data or due to team having MFA enforced and the user not having MFA enabled. Re-login with the Team's configured SAML Single Sign-On provider in order to upgrade the authentication token with the necessary privileges. */
  limited: true;
  limitedBy: ("invalidated" | "mfa" | "scope")[];
  /** The membership of the authenticated User in relation to the Team. */
  membership?: { accessRequestedAt?: number; confirmed: true; created: number; createdAt: number; entitlements?: ({ entitlement: string })[]; isOrgBackingTeamMembership?: false | true; joinedFrom?: { commitId?: string; dsyncConnectedAt?: number; dsyncUserId?: string; gitUserId?: string | number; gitUserLogin?: string; idpUserId?: string; origin: "account-update" | "bitbucket" | "dsync" | "feedback" | "github" | "gitlab" | "import" | "link" | "mail" | "nsnb-auto-approve" | "nsnb-hobby-upgrade" | "nsnb-invite" | "nsnb-redeploy" | "nsnb-redeploy-attribution-card" | "nsnb-request-access" | "nsnb-viewer-upgrade" | "org-admin-sync" | "organization-teams" | "saml" | "teams"; repoId?: string; repoPath?: string; ssoConnectedAt?: number; ssoIdFingerprint?: string; ssoUserId?: string }; organizationId?: string; role: "BILLING" | "CONTRIBUTOR" | "DEVELOPER" | "MEMBER" | "OWNER" | "SECURITY" | "VIEWER" | "VIEWER_FOR_PLUS"; teamId?: string; teamPermissions?: ("AiGatewayBudgetManager" | "AiGatewayCredits" | "AiGatewaySettings" | "AiGatewayTranscriptsManager" | "AiGatewayTranscriptsViewer" | "AiGatewayUser" | "AiTranscriptsFromTeamViewer" | "ConnectorManager" | "ConnectorProjectDeveloper" | "CreateProject" | "EnvVariableManager" | "EnvironmentManager" | "FullProductionDeployment" | "IntegrationManager" | "OrgAdmin" | "OrgViewer" | "UsageViewer" | "V0Builder" | "V0Chatter" | "V0Viewer" | "WorkflowDecryptor")[]; teamRoles?: ("BILLING" | "CONTRIBUTOR" | "DEVELOPER" | "MEMBER" | "OWNER" | "SECURITY" | "VIEWER" | "VIEWER_FOR_PLUS")[]; uid?: string };
  /** Name associated with the Team account, or `null` if none has been provided. */
  name: string | null;
  /** Best-effort ID of the organization’s root billing team. When present, compare `orgRootTeamId === id` to identify the root team. It may be omitted even when `parentId` is set if organization resolution fails or the referenced organization is missing. Always omitted for non-organization teams. */
  orgRootTeamId?: string;
  /** The organizationId for teams that belong to an organization (set on both the organization's root team and its child teams). */
  parentId?: string;
  /** When "Single Sign-On (SAML)" is configured, this object contains information that allows the client-side to identify whether or not this Team has SAML enforced. */
  saml?: { connection?: { connectedAt: number; lastReceivedWebhookEvent?: number; lastSyncedAt?: number; state: string; syncState?: "ACTIVE" | "SETUP"; type: string; status: string }; directory?: { connectedAt: number; lastReceivedWebhookEvent?: number; lastSyncedAt?: number; state: string; syncState?: "ACTIVE" | "SETUP"; type: string }; enforced: false | true };
  /** The Team's slug, which is unique across the Vercel platform. */
  slug: string;
};

/** Authentication token metadata. */
export type AuthToken = {
  /** Timestamp (in milliseconds) of when the token was most recently used. */
  activeAt: number;
  /** Timestamp (in milliseconds) of when the token was created. */
  createdAt: number;
  /** Timestamp (in milliseconds) of when the token expires. */
  expiresAt?: number;
  /** The unique identifier of the token. */
  id: string;
  /** The user-facing kind of the token. */
  kind: "access-token" | "app" | "other" | "sign-in-session";
  /** Timestamp (in milliseconds) of when the token was marked as leaked. */
  leakedAt?: number;
  /** URL where the token was discovered as leaked. */
  leakedUrl?: string;
  /** The human-readable name of the token. */
  name: string;
  /** The identifier of the Organization that the token belongs to. Only present on Organization tokens. */
  organizationId?: string;
  /** The origin of how the token was created. */
  origin?: string;
  /** The token's prefix, for identification purposes. */
  prefix?: string;
  /** Timestamp (in milliseconds) of when the token was revoked. */
  revokedAt?: number;
  /** The access scopes granted to the token. */
  scopes?: ({ createdAt: number; expiresAt?: number; lastAuthenticatedAt?: number; origin?: "app" | "apple" | "bitbucket" | "chatgpt" | "claude" | "email" | "emu" | "github" | "github-webhook" | "gitlab" | "google" | "invite" | "manual" | "otp" | "passkey" | "saml" | "sms" | "token-exchange-oidc"; sudo?: { email?: string; expiresAt: number; origin: "email-otp" | "otp" | "recovery-code" | "totp" | "webauthn"; verifiedAt?: number }; type: "user" } | { createdAt: number; expiresAt?: number; lastAuthenticatedAt?: number; origin?: "app" | "apple" | "bitbucket" | "chatgpt" | "claude" | "email" | "emu" | "github" | "github-webhook" | "gitlab" | "google" | "invite" | "manual" | "otp" | "passkey" | "saml" | "sms" | "token-exchange-oidc"; teamId: string; type: "team" })[];
  /** The last few characters of the token, for identification purposes. */
  suffix?: string;
  /** The type of the token. */
  type: string;
};

/** Data for the currently authenticated User. */
export type AuthUser = {
  /** Context for the Update Account screen. Present only when `isAccountUpdateRequired` is true. `managedTeams` is empty for orphan mode (user matches an EMU domain but is not on the team). When the teams the user must complete Update Account for include an organization's backing team, that team is listed as the organization, followed by the organization's Enterprise Managed root and child teams the user is a member of, including through Directory Sync group mappings. */
  accountUpdateContext?: { canOptOut: false | true; managedTeams: ({ avatar: string | null; name: string; slug: string; teamId: string; workEmail: string })[]; organization?: { id: string; name: string; slug: string }; orphanSsoTeam?: { avatar: string | null; name: string; slug: string; teamId: string }; verifiedEmuDomains: (string)[] };
  /** set of dashboard view preferences (cards or list) per scopeId */
  activeDashboardViews?: ({ favoritesViewPreference?: "closed" | "open" | null | null; recentsViewPreference?: "closed" | "open" | null | null; scopeId: string; viewPreference?: "cards" | "list" | null | null })[];
  /** SHA1 hash of the avatar for the User account. Can be used in conjuction with the ... endpoint to retrieve the avatar image. */
  avatar: string | null;
  /** An object containing billing infomation associated with the User account. */
  billing: { [key: string]: unknown } | null;
  /** UNIX timestamp (in milliseconds) when the User account was created. */
  createdAt: number;
  /** data cache settings */
  dataCache?: { excessBillingEnabled?: false | true };
  /** The user's default team. */
  defaultTeamId: string | null;
  /** A record of when, under a certain scopeId, a toast was dismissed */
  dismissedToasts?: ({ dismissals: ({ createdAt: number; scopeId: string })[]; name: string })[];
  /** Email address associated with the User account. */
  email: string;
  /** A list of projects and spaces across teams that a user has marked as a favorite. */
  favoriteProjectsAndSpaces?: ({ projectId: string; teamId: string })[];
  /** Feature blocks for the user */
  featureBlocks?: { speedInsightsFree?: { blockedFrom?: number; blockedUntil?: number; blockReason: "admin_override" | "hard_blocked" | "limits_exceeded"; isCurrentlyBlocked: false | true }; webAnalytics?: { blockedFrom?: number; blockedUntil?: number; isCurrentlyBlocked: false | true } };
  /** Whether the user has a trial available for a paid plan subscription. */
  hasTrialAvailable: false | true;
  /** The User's unique identifier. */
  id: string;
  importFlowGitNamespace?: string | number | null;
  importFlowGitNamespaceId?: string | number | null;
  importFlowGitProvider?: "bitbucket" | "cursor-origin" | "entire" | "github" | "github-custom-host" | "github-limited" | "gitlab" | "vercel" | null | null;
  /** When `true`, the user must complete the EMU Update Account flow before they can use the dashboard. */
  isAccountUpdateRequired?: false | true;
  /** Indicates whether the user is managed by an enterprise. */
  isEnterpriseManaged?: false | true;
  /** Name associated with the User account, or `null` if none has been provided. */
  name: string | null;
  preferredScopesAndGitNamespaces?: ({ gitNamespaceId: string | number | null; scopeId: string })[];
  /** remote caching settings */
  remoteCaching?: { enabled?: false | true };
  /** An object containing infomation related to the amount of platform resources may be allocated to the User account. */
  resourceConfig: { awsAccountIds?: (string)[]; awsAccountType?: string; blobStores?: number; buildEntitlements?: { enhancedBuilds?: false | true }; buildQueue?: { configuration?: "SKIP_NAMESPACE_QUEUE" | "WAIT_FOR_NAMESPACE_QUEUE" }; bulkRedirectsFreeLimitOverride?: number; cfZoneName?: string; concurrentBuilds?: number; cronJobsPerProject?: number; customEnvironmentsPerProject?: number; edgeConfigs?: number; edgeConfigSize?: number; edgeFunctionExecutionTimeoutMs?: number; edgeFunctionMaxSizeBytes?: number; elasticConcurrencyEnabled?: false | true; enableMessageboardPrivateBoards?: false | true; flagsExplorerOverridesThreshold?: number; flagsExplorerUnlimitedOverrides?: false | true; imageOptimizationType?: string; integrationStores?: number; kvDatabases?: number; messageboardAttachmentBytes?: number; messageboardBoards?: number; messageboardChannelsPerBoard?: number; messageboardMessages?: number; messageboardStoredAttachmentBytes?: number; microfrontendGroupsPerTeam?: number; microfrontendProjectsPerGroup?: number; nodeType?: string; postgresDatabases?: number; security?: { customRules?: number; ipBlocks?: number; ipBypass?: number; rateLimit?: number; securityLists?: number; teamLevelConditions?: number; teamLevelRules?: number; teamLevelRulesets?: number }; serverlessFunctionMaxDuration?: number; serverlessFunctionMaxMemorySize?: number };
  /** Whether the Enterprise Managed User joined the current team through the Update Account flow and should see its welcome experience. */
  shouldShowEnterpriseManagedWelcome?: false | true;
  /** When the User account has been "soft blocked", this property will contain the date when the restriction was enacted, and the identifier for why. */
  softBlock: { blockedAt: number; blockedDueToOverageType?: "analyticsUsage" | "artifacts" | "bandwidth" | "blobDataTransfer" | "blobTotalAdvancedRequests" | "blobTotalAvgSizeInBytes" | "blobTotalGetResponseObjectSizeInBytes" | "blobTotalSimpleRequests" | "connectDataTransfer" | "dataCacheRead" | "dataCacheWrite" | "edgeConfigRead" | "edgeConfigWrite" | "edgeFunctionExecutionUnits" | "edgeMiddlewareInvocations" | "edgeRequest" | "edgeRequestAdditionalCpuDuration" | "elasticConcurrencyBuildSlots" | "fastDataTransfer" | "fastOriginTransfer" | "fluidCpuDuration" | "fluidDuration" | "functionDuration" | "functionInvocation" | "imageOptimizationCacheRead" | "imageOptimizationCacheWrite" | "imageOptimizationTransformation" | "logDrainsVolume" | "monitoringMetric" | "observabilityEvent" | "onDemandConcurrencyMinutes" | "runtimeCacheRead" | "runtimeCacheWrite" | "serverlessFunctionExecution" | "sourceImages" | "wafOwaspExcessBytes" | "wafOwaspRequests" | "wafRateLimitRequest" | "webAnalyticsEvent"; reason: "BLOCKED_FOR_PLATFORM_ABUSE" | "DOMAIN_OWNER_DELETION_REQUEST" | "ENTERPRISE_TRIAL_ENDED" | "ENTERPRISE_UNPAID_INVOICE" | "EXPOSURE_CAP_EXCEEDED" | "FAIR_USE_LIMITS_EXCEEDED" | "SUBSCRIPTION_CANCELED" | "SUBSCRIPTION_EXPIRED" | "UNPAID_INVOICE"; unpauseAt?: number } | null;
  /** Prefix that will be used in the URL of "Preview" deployments created by the User account. */
  stagingPrefix: string;
  /** Unique username associated with the User account. */
  username: string;
};

/** A limited form of data for the currently authenticated User, due to the authentication token missing privileges to read the full User data. */
export type AuthUserLimited = {
  /** SHA1 hash of the avatar for the User account. Can be used in conjuction with the ... endpoint to retrieve the avatar image. */
  avatar: string | null;
  /** The user's default team. */
  defaultTeamId: string | null;
  /** Email address associated with the User account. */
  email: string;
  /** The User's unique identifier. */
  id: string;
  /** Indicates whether the user is managed by an enterprise. */
  isEnterpriseManaged?: false | true;
  /** Property indicating that this User data contains only limited information, due to the authentication token missing privileges to read the full User data. Re-login with email, GitHub, GitLab or Bitbucket in order to upgrade the authentication token with the necessary privileges. */
  limited: true;
  /** Name associated with the User account, or `null` if none has been provided. */
  name: string | null;
  /** Whether the Enterprise Managed User joined the current team through the Update Account flow and should see its welcome experience. */
  shouldShowEnterpriseManagedWelcome?: false | true;
  /** Unique username associated with the User account. */
  username: string;
};

/** A deployment file tree entry */
export type FileTree = {
  /** The list of children files of the directory (only valid for the `directory` type) */
  children?: (FileTree)[];
  /** The content-type of the file (only valid for the `file` type) */
  contentType?: string;
  /** The file "mode" indicating file type and permissions. */
  mode: number;
  /** The name of the file tree entry */
  name: string;
  /** String indicating the type of file tree entry. */
  type: "directory" | "file" | "invalid" | "lambda" | "middleware" | "symlink";
  /** The unique identifier of the file (only valid for the `file` type) */
  uid?: string;
};
