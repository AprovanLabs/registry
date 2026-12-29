/** The add-on tier. */
export type Tier = "hobby" | "starter" | "team";

export type AddonTier = {
  tier?: Tier;
  /** The human-readable display name of the add-on tier. */
  tierDisplayName?: string;
};

/** The add-ons available to the account. */
export type Addons = {
  communicate?: AddonTier;
  resolve?: AddonTier;
};

/** The settings of the account. */
export type Settings = { [key: string]: unknown };

/** The alert settings of the account. */
export type AlertSettings = { [key: string]: unknown };

export type Account = {
  /** Checkly account ID. */
  id: string;
  /** The name of the account. */
  name?: string;
  /** The account default runtime ID. */
  runtimeId?: string;
  /** The account plan type. */
  plan?: string;
  /** The human-readable display name of the account plan. */
  planDisplayName?: string;
  addons?: Addons;
  settings?: Settings;
  alertSettings?: AlertSettings;
};

export type AccountList = (Account)[];

export type Location = {
  /** Location identifier (e.g. us-east-1). */
  id: string;
  /** Human-readable location name (e.g. N. Virginia). */
  name: string;
  /** Whether this location is available on the current plan. */
  available: boolean;
};

/** All Checkly locations with availability for this account. */
export type All = (Location)[];

/** Check run locations and limits for this account. */
export type Locations = {
  all: All;
  /** Maximum locations selectable per check. Absent when unlimited. */
  maxPerCheck?: number;
};

/** Whether this entitlement is a boolean feature flag or a metered resource with a quantity limit. */
export type Type = "flag" | "metered";

/** The minimum addon tier required (e.g. starter, team). */
export type Model4 = "hobby" | "starter" | "team";

/** The addon and tier required to unlock this entitlement. Only present for disabled entitlements. */
export type RequiredAddon = {
  /** The addon name. */
  name: string;
  /** Human-readable addon name. */
  displayName: string;
  tier: Model4;
  /** Human-readable addon tier name. */
  tierDisplayName: string;
};

export type Entitlement = {
  /** Unique entitlement identifier. */
  key: string;
  /** Human-friendly display name. */
  name: string;
  /** Short description of what this entitlement controls. */
  description: string;
  type: Type;
  /** Whether this entitlement is available on the current plan. */
  enabled: boolean;
  /** Maximum allowed quantity. Only present for metered entitlements. */
  quantity?: number;
  /** The minimum plan required to unlock this entitlement. Only present for disabled entitlements. */
  requiredPlan?: string;
  /** Human-readable name of the required plan. */
  requiredPlanDisplayName?: string;
  requiredAddon?: RequiredAddon;
};

/** List of entitled features for this account. */
export type Entitlements = (Entitlement)[];

export type Entitlements2 = {
  /** The account plan type. */
  plan: string;
  /** The human-readable display name of the account plan. */
  planDisplayName?: string;
  addons?: Addons;
  locations: Locations;
  entitlements: Entitlements;
};

export type Model5 = "EMAIL" | "SLACK" | "SLACK_APP" | "WEBHOOK" | "SMS" | "PAGERDUTY" | "OPSGENIE" | "CALL";

/** The configuration details for this alert channel. These can be very different based on the type of the channel. */
export type AlertChannelConfig = { [key: string]: unknown };

export type AlertChanelSubscription = {
  id?: number;
  checkId?: string;
  groupId?: number;
  activated: boolean;
};

/** All checks subscribed to this channel. */
export type AlertChanelSubscriptionList = (AlertChanelSubscription)[];

export type AlertChannel = {
  id: number;
  type: Model5;
  config: AlertChannelConfig;
  subscriptions?: AlertChanelSubscriptionList;
  sendRecovery?: boolean;
  sendFailure?: boolean;
  sendDegraded?: boolean;
  /** Determines if an alert should be sent for expiring SSL certificates. */
  sslExpiry?: boolean;
  /** At what moment in time to start alerting on SSL certificates. */
  sslExpiryThreshold?: number;
  /** Automatically subscribe newly created checks to this alert channel. */
  autoSubscribe?: boolean;
  created_at?: string;
  updated_at?: string;
};

export type AlertChannelList = (AlertChannel)[];

export type Model6 = "EMAIL" | "SLACK" | "SLACK_APP" | "WEBHOOK" | "SMS" | "PAGERDUTY" | "OPSGENIE" | "CALL";

export type AlertChannelCreateConfig = { [key: string]: unknown };

export type AlertChannelCreate = {
  subscriptions?: AlertChanelSubscriptionList;
  type: Model6;
  config: AlertChannelCreateConfig;
  sendRecovery?: boolean;
  sendFailure?: boolean;
  sendDegraded?: boolean;
  /** Determines if an alert should be sent for expiring SSL certificates. */
  sslExpiry?: boolean;
  /** At what moment in time to start alerting on SSL certificates. */
  sslExpiryThreshold?: number;
  /** Automatically subscribe newly created checks to this alert channel. */
  autoSubscribe?: boolean;
};

export type AlertChannelSubscriptionCreate = {
  /** You can either pass a checkId or a groupId, but not both. */
  checkId?: string;
  /** You can either pass a checkId or a groupId, but not both. */
  groupId?: number;
  activated: boolean;
};

/** The type of the check. */
export type CheckType = "AGENTIC" | "API" | "BROWSER" | "HEARTBEAT" | "ICMP" | "MULTI_STEP" | "TCP" | "PLAYWRIGHT" | "URL" | "DNS";

/** Tags for organizing and filtering checks. */
export type CheckGroupTagList = (string)[];

export type Model39 = "us-east-1" | "us-east-2" | "us-west-1" | "us-west-2" | "ca-central-1" | "sa-east-1" | "eu-west-1" | "eu-central-1" | "eu-west-2" | "eu-west-3" | "eu-north-1" | "eu-south-1" | "me-south-1" | "ap-southeast-1" | "ap-northeast-1" | "ap-east-1" | "ap-southeast-2" | "ap-southeast-3" | "ap-northeast-2" | "ap-northeast-3" | "ap-south-1" | "af-south-1";

/** An array of one or more data center locations where to run the checks. */
export type CheckGroupLocationList = (Model39)[];

export type KeyValue = {
  key: string;
  value: string;
  locked?: boolean;
};

export type HeaderList = (KeyValue)[];

export type QueryParameterList = (KeyValue)[];

export type AssertionSource = "STATUS_CODE" | "JSON_BODY" | "HEADERS" | "TEXT_BODY" | "RESPONSE_TIME";

export type AssertionComparison = "EQUALS" | "NOT_EQUALS" | "HAS_KEY" | "NOT_HAS_KEY" | "HAS_VALUE" | "NOT_HAS_VALUE" | "IS_EMPTY" | "NOT_EMPTY" | "GREATER_THAN" | "LESS_THAN" | "CONTAINS" | "NOT_CONTAINS" | "IS_NULL" | "NOT_NULL";

export type Assertion = {
  source?: AssertionSource;
  comparison?: AssertionComparison;
  property?: string;
  target?: string;
  regex?: string;
};

/** Check the main Checkly documentation on assertions for specific values like regular expressions and JSON path descriptors you can use in the "property" field. */
export type AssertionList = (Assertion)[];

export type BasicAuth = {
  username: string;
  password: string;
};

export type CheckGroupApiCheckDefaults = {
  /** The base url for this group which you can reference with the {{GROUP_BASE_URL}} variable in all group checks. */
  url?: string;
  headers?: HeaderList;
  queryParameters?: QueryParameterList;
  assertions?: AssertionList;
  basicAuth?: BasicAuth;
};

export type EnvironmentVariableGet = {
  /** The key of the environment variable (this value cannot be changed). */
  key: string;
  value: string;
  /** Used only in the UI to hide the value like a password. */
  locked?: boolean;
  /** Set an environment variable as secret. Once set, its value cannot be unlocked. */
  secret?: boolean;
};

export type EnvironmentVariableList = (EnvironmentVariableGet)[];

/** Determines what type of escalation to use. */
export type EscalationType = "RUN_BASED" | "TIME_BASED";

export type AlertSettingsReminders = {
  /** How many reminders to send out after the initial alert notification. */
  amount?: 0 | 1 | 2 | 3 | 4 | 5 | 100000;
  /** At what interval the reminders should be send. */
  interval?: 1 | 2 | 3 | 4 | 5 | 10 | 15 | 30;
};

/** [DEPRECATED] `sslCertificates` is deprecated and is not longer used. Please ignore it, will be removed in a future version. */
export type AlertSettingsSslCertificates = {
  /** Determines if alert notifications should be send for expiring SSL certificates. */
  enabled?: boolean;
  /** At what moment in time to start alerting on SSL certificates. */
  alertThreshold?: number;
};

export type AlertSettingsRunBasedEscalation = {
  /** After how many failed consecutive check runs an alert notification should be send. */
  failedRunThreshold?: 1 | 2 | 3 | 4 | 5;
};

export type AlertSettingsTimeBasedEscalation = {
  /** After how many minutes after a check starts failing an alert should be send. */
  minutesFailingThreshold?: 5 | 10 | 15 | 30;
};

export type ParallelRunFailureThreshold = {
  /** Determines if parallel run threshold is enabled */
  enabled?: boolean;
  /** The percentage of parallel runs that should fail before an alert is triggered */
  percentage?: 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 | 100;
};

/** Alert settings. */
export type CheckGroupAlertSettings = {
  escalationType?: EscalationType;
  reminders?: AlertSettingsReminders;
  sslCertificates?: AlertSettingsSslCertificates;
  runBasedEscalation?: AlertSettingsRunBasedEscalation;
  timeBasedEscalation?: AlertSettingsTimeBasedEscalation;
  parallelRunFailureThreshold?: ParallelRunFailureThreshold;
};

/** Alert channel subscription. */
export type Model40 = {
  alertChannelId: number;
  activated: boolean;
};

/** List of alert channel subscriptions. */
export type AlertChannelSubscriptionCreateList = (Model40)[];

/** The runtime version, i.e. fixed set of runtime dependencies, used to execute checks in this group. */
export type RuntimeId = "2026.04" | "2025.04" | "2024.09" | "2024.02" | "2023.09" | "2023.02" | "2022.10";

/** An array of one or more private locations where to run the check. */
export type PrivateLocations = (string)[];

/** Determines which type of retry strategy to use. */
export type RetryStrategyType = "FIXED" | "LINEAR" | "EXPONENTIAL" | "SINGLE_RETRY";

/** The HTTP request could not be completed due to a network error: no response status code was received */
export type RetryOnlyOnValue = "NETWORK_ERROR";

export type RetryOnlyOn = (RetryOnlyOnValue)[];

/** The strategy to determine how failed checks are retried. */
export type GroupRetryStrategy = {
  type: RetryStrategyType;
  /** The number of seconds to wait before the first retry attempt. */
  baseBackoffSeconds?: number;
  /** Whether retries should be run in the same region as the initial check run. */
  sameRegion?: boolean;
  /** The maximum number of attempts to retry the check. Not supported for SINGLE_RETRY */
  maxRetries?: number;
  /** The total amount of time to continue retrying the check. Not supported for SINGLE_RETRY */
  maxDurationSeconds?: number;
  onlyOn?: RetryOnlyOn;
};

export type CheckGroup = {
  id?: number;
  /** The name of the check group. */
  name: string;
  /** Determines if the checks in the  group are running or not. */
  activated: boolean;
  /** Determines if any notifications will be send out when a check in this group fails and/or recovers. */
  muted?: boolean;
  tags?: CheckGroupTagList;
  locations?: CheckGroupLocationList;
  /** Determines how many checks are invoked concurrently when triggering a check group from CI/CD or through the API. */
  concurrency: number;
  apiCheckDefaults: CheckGroupApiCheckDefaults;
  browserCheckDefaults?: string;
  environmentVariables?: EnvironmentVariableList;
  /** [Deprecated] Retry failed check runs. This property is deprecated, and `retryStrategy` can be used instead. */
  doubleCheck?: boolean;
  /** When true, the account level alert setting will be used, not the alert setting defined on this check group. */
  useGlobalAlertSettings?: boolean;
  alertSettings?: CheckGroupAlertSettings;
  alertChannelSubscriptions?: AlertChannelSubscriptionCreateList;
  /** An ID reference to a snippet to use in the setup phase of an API check in this group. */
  setupSnippetId?: number;
  /** An ID reference to a snippet to use in the teardown phase of an API check in this group. */
  tearDownSnippetId?: number;
  /** A valid piece of Node.js code to run in the setup phase of an API check in this group. */
  localSetupScript?: string;
  /** A valid piece of Node.js code to run in the teardown phase of an API check in this group. */
  localTearDownScript?: string;
  runtimeId?: RuntimeId;
  privateLocations?: PrivateLocations;
  retryStrategy?: GroupRetryStrategy;
  created_at?: string;
  updated_at?: string;
  /** When true, the checks in the group will run in parallel in all selected locations. */
  runParallel?: boolean;
};

export type CheckGroupList = (CheckGroup)[];

export type CheckGroupCreateApiCheckDefaults = {
  /** The base url for this group which you can reference with the {{GROUP_BASE_URL}} variable in all group checks. */
  url?: string;
  headers?: HeaderList;
  queryParameters?: QueryParameterList;
  assertions?: AssertionList;
  basicAuth?: BasicAuth;
};

export type EnvironmentVariableUpdate = {
  /** The key of the environment variable (this value cannot be changed). */
  key?: string;
  /** The value of the environment variable. */
  value: string;
  /** Used only in the UI to hide the value like a password. */
  locked?: boolean;
  /** Set an environment variable as secret. Once set, its value cannot be unlocked. */
  secret?: boolean;
};

export type EnvironmentVariables = (EnvironmentVariableUpdate)[];

/** Alert settings. */
export type AlertSettings2 = {
  escalationType?: EscalationType;
  reminders?: AlertSettingsReminders;
  sslCertificates?: AlertSettingsSslCertificates;
  runBasedEscalation?: AlertSettingsRunBasedEscalation;
  timeBasedEscalation?: AlertSettingsTimeBasedEscalation;
  parallelRunFailureThreshold?: ParallelRunFailureThreshold;
};

export type CheckGroupCheck = {
  id?: string;
  checkType: CheckType;
};

export type Model53 = (CheckGroupCheck)[];

/** List of API check assertions. */
export type Assertions = (string)[];

export type Headers = { [key: string]: unknown };

export type Params = { [key: string]: unknown };

/** The request for the API. */
export type Request = {
  method?: string;
  url?: string;
  data?: string;
  headers?: Headers;
  params?: Params;
};

export type Timings = { [key: string]: unknown };

export type TimingPhases = { [key: string]: unknown };

/** The API response. */
export type Response = {
  status?: number;
  statusText?: string;
  body?: string;
  headers?: Headers;
  timings?: Timings;
  timingPhases?: TimingPhases;
};

/** Check run log results. */
export type JobLog = { [key: string]: unknown };

/** Assets generated from the check run. */
export type JobAssets = (string)[];

/** The response data for an API check. */
export type CheckResultApi = {
  assertions?: Assertions;
  request?: Request;
  response?: Response;
  /** Describes if an error occurred on the request. */
  requestError?: string;
  jobLog?: JobLog;
  jobAssets?: JobAssets;
  /** Packet capture data if available as redirect/download URL. */
  pcapDataUrl?: string;
};

/** The summary of errors in the check run. */
export type TraceSummary = { [key: string]: unknown };

/** List of pages used on the check run. */
export type Pages = (string)[];

/** List of Playwright Test videos. */
export type PlaywrightTestVideos = (string)[];

/** List of errors on the check run. */
export type Errors = (string)[];

/** Check run log results. */
export type Model54 = (string)[];

/** List of Playwright Test traces. */
export type PlaywrightTestTraces = (string)[];

/** The response data for a browser check. */
export type CheckResultBrowser = {
  /** The type of framework the check is using. */
  type?: string;
  traceSummary?: TraceSummary;
  pages?: Pages;
  playwrightTestVideos?: PlaywrightTestVideos;
  errors?: Errors;
  /** End time of the check run. */
  endTime?: number;
  /** Start time of the check run. */
  startTime?: number;
  /** Active runtime version. */
  runtimeVersion?: string;
  jobLog?: Model54;
  jobAssets?: JobAssets;
  playwrightTestTraces?: PlaywrightTestTraces;
  /** Playwright Test JSON report. */
  playwrightTestJsonReportFile?: string;
};

/** Check run log results. */
export type Model55 = (string)[];

/** The response data for a multi-step check. */
export type MultiStepResultBrowser = {
  errors?: Errors;
  /** End time of the check run. */
  endTime?: number;
  /** Start time of the check run. */
  startTime?: number;
  /** Active runtime version. */
  runtimeVersion?: string;
  jobLog?: Model55;
  jobAssets?: JobAssets;
  playwrightTestTraces?: PlaywrightTestTraces;
  /** Playwright Test JSON report. */
  playwrightTestJsonReportFile?: string;
};

export type AgenticAssertion = {
  /** Human-readable condition the agent evaluated. */
  condition?: string;
  /** Whether the assertion passed. */
  passed?: boolean;
  /** What the agent actually observed. */
  actual?: string;
  /** What the assertion required. */
  expected?: string;
};

/** List of assertions the agent evaluated during the run. */
export type Model56 = (AgenticAssertion)[];

/** Environment variable names the suggestion would require. */
export type Secrets = (string)[];

/** Category of the suggestion. */
export type Category = "credentials" | "endpoint" | "configuration";

export type AgenticSuggestion = {
  /** Human-readable summary of the agent's suggestion. */
  summary?: string;
  /** Prompt fragment the user can append to extend the check. */
  prompt?: string;
  /** Full replacement prompt the user can apply when the suggestion is a correction instead of an append-only fragment. */
  promptReplacement?: string;
  secrets?: Secrets;
  category?: Category;
};

/** Suggestions the agent produced for extending the check. */
export type Suggestions = (AgenticSuggestion)[];

/** Kind of step emitted by the agent. */
export type Model57 = "tool_call" | "tool_result" | "message";

/** Input passed to the tool, when applicable. */
export type Input = { [key: string]: unknown };

export type AgenticStep = {
  type?: Model57;
  /** Name of the tool invoked (for tool_call / tool_result steps). */
  name?: string;
  input?: Input;
  /** Output text or message body. */
  output?: string;
  /** ISO timestamp when the step was emitted. */
  timestamp?: string;
  /** Monotonic sequence number within a run. */
  sequenceNumber?: number;
};

/** Sequence of tool calls and messages emitted by the agent. */
export type Steps = (AgenticStep)[];

export type Model58 = { [key: string]: unknown };

/** Errors recorded during the run, if any. */
export type Model59 = (Model58)[];

/** Map of artifact file paths to human-readable descriptions. */
export type ArtifactManifest = { [key: string]: unknown };

/** The response data for an agentic check. */
export type CheckResultAgentic = {
  /** Human-readable recap of the agent run written by the agent itself. */
  summary?: string;
  /** The prompt that was executed for this run. */
  prompt?: string;
  assertions?: Model56;
  suggestions?: Suggestions;
  steps?: Steps;
  errors?: Model59;
  artifactManifest?: ArtifactManifest;
};

/** The type of result. FINAL means this is the final result of the check run. ATTEMPT means this is a result of a double check attempt. */
export type ResultType = "FINAL" | "ATTEMPT" | "ALL";

/** IDs of the error groups associated with this check result. Always an array: empty when the result has no associated error groups, single-element when there is one (typical for API/URL/TCP/ICMP checks), or multi-element for Playwright and multistep checks that can produce multiple distinct errors per run. Use these IDs to fetch the corresponding error group via the error-groups endpoint. */
export type ErrorGroupIds = (string)[];

export type CheckResult = {
  /** The unique ID of this result. */
  id?: string;
  /** The name of the check. */
  name?: string;
  /** The ID of the check. */
  checkId?: string;
  /** Describes if any failure has occurred during this check run. This is should be your mainmain focus for assessing API or browser check behaviour. Assertions that fail, timeouts or failing scripts all resolve tothis value being true. */
  hasFailures?: boolean;
  /** Describes if an internal error has occured in Checkly's backend. This should be false in almost all cases. */
  hasErrors?: boolean;
  /** A check is degraded if it is over the degradation limit set by the "degradedResponseTime" field on the check. Applies only to API checks. */
  isDegraded?: boolean;
  /** Whether the run was cancelled before completion. */
  isCancelled?: boolean;
  /** Set to true if the response time is over the limit set by the "maxResponseTime" field on the check. Applies only to API checks. */
  overMaxResponseTime?: boolean;
  /** What data center location this check result originated from. */
  runLocation?: string;
  startedAt?: string;
  stoppedAt?: string;
  created_at?: string;
  /** Describes the time it took to execute relevant parts of this check. Any setup timeor system time needed to start executing this check in the Checkly backend is not part of this. */
  responseTime?: number;
  apiCheckResult?: CheckResultApi;
  browserCheckResult?: CheckResultBrowser;
  multiStepCheckResult?: MultiStepResultBrowser;
  agenticCheckResult?: CheckResultAgentic;
  /** The id of the specific check run that created this check result. */
  checkRunId?: number;
  /** How often this check was retried. This will be larger than 0 when double checking is enabled. */
  attempts?: number;
  resultType: ResultType;
  /** The sequence ID of the check run. This is used to group check runs with multiple attempts together. */
  sequenceId?: string;
  errorGroupIds?: ErrorGroupIds;
};

export type CheckStatus = {
  /** The name of the check. */
  name: string;
  /** The ID of check this status belongs to. */
  checkId?: string;
  /** Describes if this check is currently failing. If any of the assertions for an API checkfail this value is true. If a browser check fails for whatever reason, this is true. */
  hasFailures?: boolean;
  /** Describes if due to some error outside of normal operation this check is failing. This should be extremely rare and only when there is an error in the Checkly backend. */
  hasErrors?: boolean;
  /** A check is degraded if it is over the degradation limit set by the "degradedResponseTime" field on the check. Applies only to API checks. */
  isDegraded?: boolean;
  /** The longest ever recorded response time for this check. */
  longestRun?: number;
  /** The shortest ever recorded response time for this check. */
  shortestRun?: number;
  /** What location this check was last run at. */
  lastRunLocation?: string;
  /** The unique incrementing ID for each check run. */
  lastCheckRunId?: string;
  /** How many days remain till the current SSL certificate expires. */
  sslDaysRemaining?: number;
  created_at?: string;
  updated_at?: string;
};

export type CheckStatusList = (CheckStatus)[];

export type Check = {
  id?: string;
  checkType: CheckType;
};

export type CheckList = (Check)[];

/** Tags for organizing and filtering checks. */
export type CheckTagList = (string)[];

/** Alert settings. */
export type CheckAlertSettings = {
  escalationType?: EscalationType;
  reminders?: AlertSettingsReminders;
  sslCertificates?: AlertSettingsSslCertificates;
  runBasedEscalation?: AlertSettingsRunBasedEscalation;
  timeBasedEscalation?: AlertSettingsTimeBasedEscalation;
  parallelRunFailureThreshold?: ParallelRunFailureThreshold;
};

/** The severity level of the incident. */
export type Severity = "CRITICAL" | "MAJOR" | "MEDIUM" | "MINOR";

/** Determines whether the check or monitor should create and resolve an incident based on its alert configuration. Useful for status page automation. */
export type TriggerIncident = {
  /** The status page service that the incident will be associated with. */
  serviceId: string;
  severity: Severity;
  /** The name of the incident. */
  name: string;
  /** A detailed description of the incident. */
  description: string;
  /** Whether to notify subscribers when the incident is triggered. */
  notifySubscribers: boolean;
};

export type CheckRequest = { [key: string]: unknown };

export type Heartbeat = { [key: string]: unknown };

export type EnvironmentVariable = {
  /** The key of the environment variable (this value cannot be changed). */
  key: string;
  value: string;
  /** Used only in the UI to hide the value like a password. */
  locked?: boolean;
  /** Set an environment variable as secret. Once set, its value cannot be unlocked. */
  secret?: boolean;
};

/** Key/value pairs for setting environment variables during check execution. These are only relevant for Browser checks. Use global environment variables whenever possible. */
export type CheckEnvironmentVariableList = (EnvironmentVariable)[];

export type CheckDependency = {
  path: string;
  content: string;
};

/** An array of BCR dependency files. */
export type CheckDependencyList = (CheckDependency)[];

export type Model73 = "us-east-1" | "us-east-2" | "us-west-1" | "us-west-2" | "ca-central-1" | "sa-east-1" | "eu-west-1" | "eu-central-1" | "eu-west-2" | "eu-west-3" | "eu-north-1" | "eu-south-1" | "ap-southeast-1" | "ap-northeast-1" | "ap-east-1" | "ap-southeast-2" | "ap-southeast-3" | "ap-northeast-2" | "ap-northeast-3" | "ap-south-1" | "af-south-1";

/** An array of one or more data center locations where to run this check. */
export type Model74 = (Model73)[];

/** The runtime version, i.e. fixed set of runtime dependencies, used to execute this check. */
export type Model75 = "2026.04" | "2025.04" | "2024.09" | "2024.02" | "2023.09" | "2023.02" | "2022.10";

/** List of alert channel subscriptions. */
export type Model76 = (Model40)[];

export type Method = "GET" | "POST" | "PUT" | "HEAD" | "DELETE" | "PATCH";

export type IpFamily = "IPv4" | "IPv6";

export type BodyType = "JSON" | "FORM" | "RAW" | "GRAPHQL" | "NONE";

export type Model77 = (KeyValue)[];

export type Model78 = (KeyValue)[];

/** Determines the request that the check is going to run. */
export type Request2 = {
  method: Method;
  url: string;
  followRedirects?: boolean;
  skipSSL?: boolean;
  ipFamily?: IpFamily;
  body?: string;
  bodyType?: BodyType;
  headers?: Model77;
  queryParameters?: Model78;
  assertions?: AssertionList;
  basicAuth?: BasicAuth;
};

export type CheckApiCreate = {
  /** The name of the check. */
  name: string;
  /** Determines if the check is running or not. */
  activated?: boolean;
  /** Determines if any notifications will be send out when a check fails and/or recovers. */
  muted?: boolean;
  /** [Deprecated] Retry failed check runs. This property is deprecated, and `retryStrategy` can be used instead. */
  doubleCheck?: boolean;
  /** Allows to invert the behaviour of when a check is considered to fail. Allows for validating error status like 404. */
  shouldFail?: boolean;
  locations?: Model74;
  tags?: CheckTagList;
  alertSettings?: AlertSettings2;
  /** When true, the account level alert setting will be used, not the alert setting defined on this check. */
  useGlobalAlertSettings?: boolean;
  /** The id of the check group this check is part of. */
  groupId?: number;
  /** The position of this check in a check group. It determines in what order checks are run when a group is triggered from the API or from CI/CD. */
  groupOrder?: number;
  runtimeId?: Model75;
  alertChannelSubscriptions?: Model76;
  retryStrategy?: GroupRetryStrategy;
  triggerIncident?: TriggerIncident;
  /** When true, the check will run in parallel in all selected locations. */
  runParallel?: boolean;
  /** A description of the check. */
  description?: string;
  request: Request2;
  /** How often the check should run in minutes. */
  frequency?: 0 | 1 | 2 | 5 | 10 | 15 | 30 | 60 | 120 | 180 | 360 | 720 | 1440;
  /** Used for setting seconds for check frequencies under 1 minutes (only for API & TCP checks) and spreading checks over a time range for frequencies over 1 minute. This works as follows: Checks with a frequency of 0 can have a frequencyOffset of 10, 20 or 30 meaning they will run every 10, 20 or 30 seconds. Checks with a frequency lower than and equal to 60 can have a frequencyOffset between 1 and a max value based on the formula "Math.floor(frequency * 10)", i.e. for a check that runs every 5 minutes the max frequencyOffset is 50. Checks with a frequency higher than 60 can have a frequencyOffset between 1 and a max value based on the formula "Math.ceil(frequency / 60)", i.e. for a check that runs every 720 minutes, the max frequencyOffset is 12.  */
  frequencyOffset?: number;
  /** The response time in milliseconds where a check should be considered degraded. */
  degradedResponseTime?: number;
  /** The response time in milliseconds where a check should be considered failing. */
  maxResponseTime?: number;
  privateLocations?: PrivateLocations;
  /** An ID reference to a snippet to use in the teardown phase of an API check. */
  tearDownSnippetId?: number;
  /** An ID reference to a snippet to use in the setup phase of an API check. */
  setupSnippetId?: number;
  /** A valid piece of Node.js code to run in the setup phase. */
  localSetupScript?: string;
  /** A valid piece of Node.js code to run in the teardown phase. */
  localTearDownScript?: string;
};

export type Model79 = "us-east-1" | "us-east-2" | "us-west-1" | "us-west-2" | "ca-central-1" | "sa-east-1" | "eu-west-1" | "eu-central-1" | "eu-west-2" | "eu-west-3" | "eu-north-1" | "eu-south-1" | "me-south-1" | "ap-southeast-1" | "ap-northeast-1" | "ap-east-1" | "ap-southeast-2" | "ap-southeast-3" | "ap-northeast-2" | "ap-northeast-3" | "ap-south-1" | "af-south-1";

/** An array of one or more data center locations where to run this check. */
export type Model80 = (Model79)[];

/** The runtime version, i.e. fixed set of runtime dependencies, used to execute this check. */
export type Model81 = "2026.04" | "2025.04" | "2024.09" | "2024.02" | "2023.09" | "2023.02" | "2022.10";

export type CheckAlertChannelSubscription = {
  alertChannelId: number;
  activated: boolean;
};

export type CheckAlertChannelSubscriptionList = (CheckAlertChannelSubscription)[];

export type CheckAlertEmail = {
  address: string;
};

export type CheckAlertEmailList = (CheckAlertEmail)[];

export type Model82 = "GET" | "POST" | "PUT" | "HEAD" | "DELETE" | "PATCH";

export type Model83 = (KeyValue)[];

export type Model84 = (KeyValue)[];

export type CheckAlertWebhook = {
  name?: string;
  url: string;
  method?: Model82;
  headers?: Model83;
  queryParameters?: Model84;
};

export type CheckAlertWebhookList = (CheckAlertWebhook)[];

export type CheckAlertSlack = {
  url: string;
};

export type CheckAlertSlackList = (CheckAlertSlack)[];

export type CheckAlertSms = {
  number: string;
  name: string;
};

export type CheckAlertSmsList = (CheckAlertSms)[];

export type CheckAlertChannels = {
  email?: CheckAlertEmailList;
  webhook?: CheckAlertWebhookList;
  slack?: CheckAlertSlackList;
  sms?: CheckAlertSmsList;
};

export type Model85 = (KeyValue)[];

export type Model86 = (KeyValue)[];

/** Determines the request that the check is going to run. */
export type Model87 = {
  method: Method;
  url: string;
  followRedirects?: boolean;
  skipSSL?: boolean;
  ipFamily?: IpFamily;
  body?: string;
  bodyType?: BodyType;
  headers?: Model85;
  queryParameters?: Model86;
  assertions?: AssertionList;
  basicAuth?: BasicAuth;
};

export type Model88 = "API";

export type CheckApi = {
  id?: string;
  /** The name of the check. */
  name: string;
  /** Determines if the check is running or not. */
  activated?: boolean;
  /** Determines if any notifications will be send out when a check fails and/or recovers. */
  muted?: boolean;
  /** [Deprecated] Retry failed check runs. This property is deprecated, and `retryStrategy` can be used instead. */
  doubleCheck?: boolean;
  /** Allows to invert the behaviour of when a check is considered to fail. Allows for validating error status like 404. */
  shouldFail?: boolean;
  locations?: Model80;
  tags?: CheckTagList;
  alertSettings?: CheckAlertSettings;
  /** When true, the account level alert setting will be used, not the alert setting defined on this check. */
  useGlobalAlertSettings?: boolean;
  /** The id of the check group this check is part of. */
  groupId?: number;
  /** The position of this check in a check group. It determines in what order checks are run when a group is triggered from the API or from CI/CD. */
  groupOrder?: number;
  runtimeId?: Model81;
  alertChannelSubscriptions?: CheckAlertChannelSubscriptionList;
  retryStrategy?: GroupRetryStrategy;
  triggerIncident?: TriggerIncident;
  /** When true, the check will run in parallel in all selected locations. */
  runParallel?: boolean;
  /** A description of the check. */
  description?: string;
  /** How often the check should run in minutes. */
  frequency?: 0 | 1 | 2 | 5 | 10 | 15 | 30 | 60 | 120 | 180 | 360 | 720 | 1440;
  /** Used for setting seconds for check frequencies under 1 minutes (only for API & TCP checks) and spreading checks over a time range for frequencies over 1 minute. This works as follows: Checks with a frequency of 0 can have a frequencyOffset of 10, 20 or 30 meaning they will run every 10, 20 or 30 seconds. Checks with a frequency lower than and equal to 60 can have a frequencyOffset between 1 and a max value based on the formula "Math.floor(frequency * 10)", i.e. for a check that runs every 5 minutes the max frequencyOffset is 50. Checks with a frequency higher than 60 can have a frequencyOffset between 1 and a max value based on the formula "Math.ceil(frequency / 60)", i.e. for a check that runs every 720 minutes, the max frequencyOffset is 12.  */
  frequencyOffset?: number;
  degradedResponseTime?: number;
  maxResponseTime?: number;
  created_at?: string;
  updated_at?: string;
  alertChannels?: CheckAlertChannels;
  privateLocations?: PrivateLocations;
  request?: Model87;
  checkType?: Model88;
  /** An ID reference to a snippet to use in the teardown phase of an API check. */
  tearDownSnippetId?: number;
  /** An ID reference to a snippet to use in the setup phase of an API check. */
  setupSnippetId?: number;
  /** A valid piece of Node.js code to run in the setup phase. */
  localSetupScript?: string;
  /** A valid piece of Node.js code to run in the teardown phase. */
  localTearDownScript?: string;
};

export type Model89 = "us-east-1" | "us-east-2" | "us-west-1" | "us-west-2" | "ca-central-1" | "sa-east-1" | "eu-west-1" | "eu-central-1" | "eu-west-2" | "eu-west-3" | "eu-north-1" | "eu-south-1" | "ap-southeast-1" | "ap-northeast-1" | "ap-east-1" | "ap-southeast-2" | "ap-southeast-3" | "ap-northeast-2" | "ap-northeast-3" | "ap-south-1" | "af-south-1";

/** An array of one or more data center locations where to run this check. */
export type Model90 = (Model89)[];

/** Alert settings. */
export type Model91 = {
  escalationType?: EscalationType;
  reminders?: AlertSettingsReminders;
  sslCertificates?: AlertSettingsSslCertificates;
  runBasedEscalation?: AlertSettingsRunBasedEscalation;
  timeBasedEscalation?: AlertSettingsTimeBasedEscalation;
  parallelRunFailureThreshold?: ParallelRunFailureThreshold;
};

/** The runtime version, i.e. fixed set of runtime dependencies, used to execute this check. */
export type Model92 = "2026.04" | "2025.04" | "2024.09" | "2024.02" | "2023.09" | "2023.02" | "2022.10";

/** List of alert channel subscriptions. */
export type Model93 = (Model40)[];

/** The strategy to determine how failed checks are retried. */
export type RetryStrategy = {
  type: RetryStrategyType;
  /** The number of seconds to wait before the first retry attempt. */
  baseBackoffSeconds?: number;
  /** Whether retries should be run in the same region as the initial check run. */
  sameRegion?: boolean;
  /** The maximum number of attempts to retry the check. Not supported for SINGLE_RETRY */
  maxRetries?: number;
  /** The total amount of time to continue retrying the check. Not supported for SINGLE_RETRY */
  maxDurationSeconds?: number;
  onlyOn?: RetryOnlyOn;
};

export type Model94 = (KeyValue)[];

export type Model95 = (KeyValue)[];

/** Determines the request that the check is going to run. */
export type Model96 = {
  method: Method;
  url: string;
  followRedirects?: boolean;
  skipSSL?: boolean;
  ipFamily?: IpFamily;
  body?: string;
  bodyType?: BodyType;
  headers?: Model94;
  queryParameters?: Model95;
  assertions?: AssertionList;
  basicAuth?: BasicAuth;
};

export type CheckApiUpdate = {
  /** The name of the check. */
  name?: string;
  /** Determines if the check is running or not. */
  activated?: boolean;
  /** Determines if any notifications will be send out when a check fails and/or recovers. */
  muted?: boolean;
  /** [Deprecated] Retry failed check runs. This property is deprecated, and `retryStrategy` can be used instead. */
  doubleCheck?: boolean;
  /** Allows to invert the behaviour of when a check is considered to fail. Allows for validating error status like 404. */
  shouldFail?: boolean;
  locations?: Model90;
  tags?: CheckTagList;
  alertSettings?: Model91;
  /** When true, the account level alert setting will be used, not the alert setting defined on this check. */
  useGlobalAlertSettings?: boolean;
  /** The id of the check group this check is part of. */
  groupId?: number;
  /** The position of this check in a check group. It determines in what order checks are run when a group is triggered from the API or from CI/CD. */
  groupOrder?: number;
  runtimeId?: Model92;
  alertChannelSubscriptions?: Model93;
  retryStrategy?: RetryStrategy;
  triggerIncident?: TriggerIncident;
  /** When true, the check will run in parallel in all selected locations. */
  runParallel?: boolean;
  /** A description of the check. */
  description?: string;
  request?: Model96;
  /** How often the check should run in minutes. */
  frequency?: 0 | 1 | 2 | 5 | 10 | 15 | 30 | 60 | 120 | 180 | 360 | 720 | 1440;
  /** Used for setting seconds for check frequencies under 1 minutes (only for API & TCP checks) and spreading checks over a time range for frequencies over 1 minute. This works as follows: Checks with a frequency of 0 can have a frequencyOffset of 10, 20 or 30 meaning they will run every 10, 20 or 30 seconds. Checks with a frequency lower than and equal to 60 can have a frequencyOffset between 1 and a max value based on the formula "Math.floor(frequency * 10)", i.e. for a check that runs every 5 minutes the max frequencyOffset is 50. Checks with a frequency higher than 60 can have a frequencyOffset between 1 and a max value based on the formula "Math.ceil(frequency / 60)", i.e. for a check that runs every 720 minutes, the max frequencyOffset is 12.  */
  frequencyOffset?: number;
  /** The response time in milliseconds where a check should be considered degraded. */
  degradedResponseTime?: number;
  /** The response time in milliseconds where a check should be considered failing. */
  maxResponseTime?: number;
  privateLocations?: PrivateLocations;
  /** An ID reference to a snippet to use in the teardown phase of an API check. */
  tearDownSnippetId?: number;
  /** An ID reference to a snippet to use in the setup phase of an API check. */
  setupSnippetId?: number;
  /** A valid piece of Node.js code to run in the setup phase. */
  localSetupScript?: string;
  /** A valid piece of Node.js code to run in the teardown phase. */
  localTearDownScript?: string;
};

export type Model97 = "us-east-1" | "us-east-2" | "us-west-1" | "us-west-2" | "ca-central-1" | "sa-east-1" | "eu-west-1" | "eu-central-1" | "eu-west-2" | "eu-west-3" | "eu-north-1" | "eu-south-1" | "ap-southeast-1" | "ap-northeast-1" | "ap-east-1" | "ap-southeast-2" | "ap-southeast-3" | "ap-northeast-2" | "ap-northeast-3" | "ap-south-1" | "af-south-1";

/** An array of one or more data center locations where to run this check. */
export type Model98 = (Model97)[];

/** The runtime version, i.e. fixed set of runtime dependencies, used to execute this check. */
export type Model99 = "2026.04" | "2025.04" | "2024.09" | "2024.02" | "2023.09" | "2023.02" | "2022.10";

/** List of alert channel subscriptions. */
export type Model100 = (Model40)[];

/** Key/value pairs for setting environment variables during check execution. Use global environment variables whenever possible. */
export type Model101 = (EnvironmentVariable)[];

export type CheckBrowserCreate = {
  /** The name of the check. */
  name: string;
  /** Determines if the check is running or not. */
  activated?: boolean;
  /** Determines if any notifications will be send out when a check fails and/or recovers. */
  muted?: boolean;
  /** [Deprecated] Retry failed check runs. This property is deprecated, and `retryStrategy` can be used instead. */
  doubleCheck?: boolean;
  /** Allows to invert the behaviour of when a check is considered to fail. Allows for validating error status like 404. */
  shouldFail?: boolean;
  locations?: Model98;
  tags?: CheckTagList;
  alertSettings?: AlertSettings2;
  /** When true, the account level alert setting will be used, not the alert setting defined on this check. */
  useGlobalAlertSettings?: boolean;
  /** The id of the check group this check is part of. */
  groupId?: number;
  /** The position of this check in a check group. It determines in what order checks are run when a group is triggered from the API or from CI/CD. */
  groupOrder?: number;
  runtimeId?: Model99;
  alertChannelSubscriptions?: Model100;
  retryStrategy?: GroupRetryStrategy;
  triggerIncident?: TriggerIncident;
  /** When true, the check will run in parallel in all selected locations. */
  runParallel?: boolean;
  /** A description of the check. */
  description?: string;
  environmentVariables?: Model101;
  /** How often the check should run in minutes. */
  frequency?: 1 | 2 | 5 | 10 | 15 | 30 | 60 | 120 | 180 | 360 | 720 | 1440;
  /** A valid piece of Node.js javascript code describing a browser interaction with the Playwright frameworks. */
  script: string;
  /** Path of the script in the runtime. */
  scriptPath?: string;
  privateLocations?: PrivateLocations;
  dependencies?: CheckDependencyList;
  /** A valid fully qualified domain name (FQDN) to check its SSL certificate. */
  sslCheckDomain?: string;
};

export type Model102 = "us-east-1" | "us-east-2" | "us-west-1" | "us-west-2" | "ca-central-1" | "sa-east-1" | "eu-west-1" | "eu-central-1" | "eu-west-2" | "eu-west-3" | "eu-north-1" | "eu-south-1" | "me-south-1" | "ap-southeast-1" | "ap-northeast-1" | "ap-east-1" | "ap-southeast-2" | "ap-southeast-3" | "ap-northeast-2" | "ap-northeast-3" | "ap-south-1" | "af-south-1";

/** An array of one or more data center locations where to run this check. */
export type Model103 = (Model102)[];

/** The runtime version, i.e. fixed set of runtime dependencies, used to execute this check. */
export type Model104 = "2026.04" | "2025.04" | "2024.09" | "2024.02" | "2023.09" | "2023.02" | "2022.10";

export type Model105 = "BROWSER";

/** Key/value pairs for setting environment variables during check execution. Use global environment variables whenever possible. */
export type Model106 = (EnvironmentVariable)[];

export type CheckBrowser = {
  id?: string;
  /** The name of the check. */
  name: string;
  /** Determines if the check is running or not. */
  activated?: boolean;
  /** Determines if any notifications will be send out when a check fails and/or recovers. */
  muted?: boolean;
  /** [Deprecated] Retry failed check runs. This property is deprecated, and `retryStrategy` can be used instead. */
  doubleCheck?: boolean;
  /** Allows to invert the behaviour of when a check is considered to fail. Allows for validating error status like 404. */
  shouldFail?: boolean;
  locations?: Model103;
  tags?: CheckTagList;
  alertSettings?: CheckAlertSettings;
  /** When true, the account level alert setting will be used, not the alert setting defined on this check. */
  useGlobalAlertSettings?: boolean;
  /** The id of the check group this check is part of. */
  groupId?: number;
  /** The position of this check in a check group. It determines in what order checks are run when a group is triggered from the API or from CI/CD. */
  groupOrder?: number;
  runtimeId?: Model104;
  alertChannelSubscriptions?: CheckAlertChannelSubscriptionList;
  retryStrategy?: GroupRetryStrategy;
  triggerIncident?: TriggerIncident;
  /** When true, the check will run in parallel in all selected locations. */
  runParallel?: boolean;
  /** A description of the check. */
  description?: string;
  checkType?: Model105;
  /** How often the check should run in minutes. */
  frequency?: 1 | 2 | 5 | 10 | 15 | 30 | 60 | 120 | 180 | 360 | 720 | 1440;
  /** A valid piece of Node.js javascript code describing a browser interaction with the Playwright frameworks. */
  script: string;
  /** A valid fully qualified domain name (FQDN) to check its SSL certificate. */
  sslCheckDomain?: string;
  privateLocations?: PrivateLocations;
  alertChannels?: CheckAlertChannels;
  environmentVariables?: Model106;
  created_at?: string;
  updated_at?: string;
};

export type Model107 = "us-east-1" | "us-east-2" | "us-west-1" | "us-west-2" | "ca-central-1" | "sa-east-1" | "eu-west-1" | "eu-central-1" | "eu-west-2" | "eu-west-3" | "eu-north-1" | "eu-south-1" | "ap-southeast-1" | "ap-northeast-1" | "ap-east-1" | "ap-southeast-2" | "ap-southeast-3" | "ap-northeast-2" | "ap-northeast-3" | "ap-south-1" | "af-south-1";

/** An array of one or more data center locations where to run this check. */
export type Model108 = (Model107)[];

/** Alert settings. */
export type Model109 = {
  escalationType?: EscalationType;
  reminders?: AlertSettingsReminders;
  sslCertificates?: AlertSettingsSslCertificates;
  runBasedEscalation?: AlertSettingsRunBasedEscalation;
  timeBasedEscalation?: AlertSettingsTimeBasedEscalation;
  parallelRunFailureThreshold?: ParallelRunFailureThreshold;
};

/** The runtime version, i.e. fixed set of runtime dependencies, used to execute this check. */
export type Model110 = "2026.04" | "2025.04" | "2024.09" | "2024.02" | "2023.09" | "2023.02" | "2022.10";

/** List of alert channel subscriptions. */
export type Model111 = (Model40)[];

/** The strategy to determine how failed checks are retried. */
export type Model112 = {
  type: RetryStrategyType;
  /** The number of seconds to wait before the first retry attempt. */
  baseBackoffSeconds?: number;
  /** Whether retries should be run in the same region as the initial check run. */
  sameRegion?: boolean;
  /** The maximum number of attempts to retry the check. Not supported for SINGLE_RETRY */
  maxRetries?: number;
  /** The total amount of time to continue retrying the check. Not supported for SINGLE_RETRY */
  maxDurationSeconds?: number;
  onlyOn?: RetryOnlyOn;
};

/** Key/value pairs for setting environment variables during check execution. Use global environment variables whenever possible. */
export type Model113 = (EnvironmentVariable)[];

export type CheckBrowserUpdate = {
  /** The name of the check. */
  name?: string;
  /** Determines if the check is running or not. */
  activated?: boolean;
  /** Determines if any notifications will be send out when a check fails and/or recovers. */
  muted?: boolean;
  /** [Deprecated] Retry failed check runs. This property is deprecated, and `retryStrategy` can be used instead. */
  doubleCheck?: boolean;
  /** Allows to invert the behaviour of when a check is considered to fail. Allows for validating error status like 404. */
  shouldFail?: boolean;
  locations?: Model108;
  tags?: CheckTagList;
  alertSettings?: Model109;
  /** When true, the account level alert setting will be used, not the alert setting defined on this check. */
  useGlobalAlertSettings?: boolean;
  /** The id of the check group this check is part of. */
  groupId?: number;
  /** The position of this check in a check group. It determines in what order checks are run when a group is triggered from the API or from CI/CD. */
  groupOrder?: number;
  runtimeId?: Model110;
  alertChannelSubscriptions?: Model111;
  retryStrategy?: Model112;
  triggerIncident?: TriggerIncident;
  /** When true, the check will run in parallel in all selected locations. */
  runParallel?: boolean;
  /** A description of the check. */
  description?: string;
  environmentVariables?: Model113;
  /** How often the check should run in minutes. */
  frequency?: 1 | 2 | 5 | 10 | 15 | 30 | 60 | 120 | 180 | 360 | 720 | 1440;
  /** A valid piece of Node.js javascript code describing a browser interaction with the Playwright frameworks. */
  script?: string;
  /** Path of the script in the runtime. */
  scriptPath?: string;
  privateLocations?: PrivateLocations;
  dependencies?: CheckDependencyList;
  /** A valid fully qualified domain name (FQDN) to check its SSL certificate. */
  sslCheckDomain?: string;
};

export type Model114 = "us-east-1" | "us-east-2" | "us-west-1" | "us-west-2" | "ca-central-1" | "sa-east-1" | "eu-west-1" | "eu-central-1" | "eu-west-2" | "eu-west-3" | "eu-north-1" | "eu-south-1" | "ap-southeast-1" | "ap-northeast-1" | "ap-east-1" | "ap-southeast-2" | "ap-southeast-3" | "ap-northeast-2" | "ap-northeast-3" | "ap-south-1" | "af-south-1";

/** An array of one or more data center locations where to run this check. */
export type Model115 = (Model114)[];

/** The runtime version, i.e. fixed set of runtime dependencies, used to execute this check. */
export type Model116 = "2026.04" | "2025.04" | "2024.09" | "2024.02" | "2023.09" | "2023.02" | "2022.10";

/** List of alert channel subscriptions. */
export type Model117 = (Model40)[];

export type RecordType = "A" | "AAAA" | "CNAME" | "MX" | "TXT" | "SOA" | "NS" | "HTTPS";

export type DnsMonitorAssertionSource = "RESPONSE_TIME" | "RESPONSE_CODE" | "TEXT_ANSWER" | "JSON_ANSWER";

export type DnsMonitorAssertionComparison = "EQUALS" | "NOT_EQUALS" | "HAS_KEY" | "NOT_HAS_KEY" | "HAS_VALUE" | "NOT_HAS_VALUE" | "IS_EMPTY" | "NOT_EMPTY" | "GREATER_THAN" | "LESS_THAN" | "CONTAINS" | "NOT_CONTAINS" | "IS_NULL" | "NOT_NULL";

export type Model118 = {
  property?: string;
  target?: string;
  regex?: string;
  source?: DnsMonitorAssertionSource;
  comparison?: DnsMonitorAssertionComparison;
};

/** Check the main Checkly documentation on assertions. */
export type DnsMonitorAssertionList = (Model118)[];

export type Protocol = "TCP" | "UDP";

/** Determines the request that the DNS monitor is going to run. */
export type DnsMonitorRequest = {
  query: string;
  nameServer?: string;
  port?: number;
  recordType: RecordType;
  assertions?: DnsMonitorAssertionList;
  protocol?: Protocol;
};

export type CheckDnsCreate = {
  /** The name of the check. */
  name: string;
  /** Determines if the check is running or not. */
  activated?: boolean;
  /** Determines if any notifications will be send out when a check fails and/or recovers. */
  muted?: boolean;
  /** [Deprecated] Retry failed check runs. This property is deprecated, and `retryStrategy` can be used instead. */
  doubleCheck?: boolean;
  /** Allows to invert the behaviour of when a check is considered to fail. Allows for validating error status like 404. */
  shouldFail?: boolean;
  locations?: Model115;
  tags?: CheckTagList;
  alertSettings?: AlertSettings2;
  /** When true, the account level alert setting will be used, not the alert setting defined on this check. */
  useGlobalAlertSettings?: boolean;
  /** The id of the check group this check is part of. */
  groupId?: number;
  /** The position of this check in a check group. It determines in what order checks are run when a group is triggered from the API or from CI/CD. */
  groupOrder?: number;
  runtimeId?: Model116;
  alertChannelSubscriptions?: Model117;
  retryStrategy?: GroupRetryStrategy;
  triggerIncident?: TriggerIncident;
  /** When true, the check will run in parallel in all selected locations. */
  runParallel?: boolean;
  /** A description of the check. */
  description?: string;
  /** How often the check should run in minutes. */
  frequency?: 0 | 1 | 2 | 5 | 10 | 15 | 30 | 60 | 120 | 180 | 360 | 720 | 1440;
  /** Used for setting seconds for check frequencies under 1 minutes (only for API & TCP checks) and spreading checks over a time range for frequencies over 1 minute. This works as follows: Checks with a frequency of 0 can have a frequencyOffset of 10, 20 or 30 meaning they will run every 10, 20 or 30 seconds. Checks with a frequency lower than and equal to 60 can have a frequencyOffset between 1 and a max value based on the formula "Math.floor(frequency * 10)", i.e. for a check that runs every 5 minutes the max frequencyOffset is 50. Checks with a frequency higher than 60 can have a frequencyOffset between 1 and a max value based on the formula "Math.ceil(frequency / 60)", i.e. for a check that runs every 720 minutes, the max frequencyOffset is 12.  */
  frequencyOffset?: number;
  request: DnsMonitorRequest;
  heartbeat: Heartbeat;
  script: string;
  /** Path of the script in the runtime. */
  scriptPath?: string;
  sslCheckDomain?: string;
  environmentVariables?: CheckEnvironmentVariableList;
  /** An ID reference to a snippet to use in the setup phase of an API check. */
  setupSnippetId?: number;
  /** An ID reference to a snippet to use in the teardown phase of an API check. */
  tearDownSnippetId?: number;
  /** A valid piece of Node.js code to run in the setup phase. */
  localSetupScript?: string;
  /** A valid piece of Node.js code to run in the teardown phase. */
  localTearDownScript?: string;
  /** The response time in milliseconds where a check should be considered degraded. */
  degradedResponseTime?: number;
  /** The response time in milliseconds where a check should be considered failing. */
  maxResponseTime?: number;
  privateLocations?: PrivateLocations;
};

export type Model119 = "us-east-1" | "us-east-2" | "us-west-1" | "us-west-2" | "ca-central-1" | "sa-east-1" | "eu-west-1" | "eu-central-1" | "eu-west-2" | "eu-west-3" | "eu-north-1" | "eu-south-1" | "me-south-1" | "ap-southeast-1" | "ap-northeast-1" | "ap-east-1" | "ap-southeast-2" | "ap-southeast-3" | "ap-northeast-2" | "ap-northeast-3" | "ap-south-1" | "af-south-1";

/** An array of one or more data center locations where to run this check. */
export type Model120 = (Model119)[];

/** The runtime version, i.e. fixed set of runtime dependencies, used to execute this check. */
export type Model121 = "2026.04" | "2025.04" | "2024.09" | "2024.02" | "2023.09" | "2023.02" | "2022.10";

/** Determines the request that the DNS monitor is going to run. */
export type Model122 = {
  query: string;
  nameServer?: string;
  port?: number;
  recordType: RecordType;
  assertions?: DnsMonitorAssertionList;
  protocol?: Protocol;
};

export type Model123 = "DNS";

export type MonitorDns = {
  id?: string;
  /** The name of the check. */
  name: string;
  /** Determines if the check is running or not. */
  activated?: boolean;
  /** Determines if any notifications will be send out when a check fails and/or recovers. */
  muted?: boolean;
  /** [Deprecated] Retry failed check runs. This property is deprecated, and `retryStrategy` can be used instead. */
  doubleCheck?: boolean;
  /** Allows to invert the behaviour of when a check is considered to fail. Allows for validating error status like 404. */
  shouldFail?: boolean;
  locations?: Model120;
  tags?: CheckTagList;
  alertSettings?: CheckAlertSettings;
  /** When true, the account level alert setting will be used, not the alert setting defined on this check. */
  useGlobalAlertSettings?: boolean;
  /** The id of the check group this check is part of. */
  groupId?: number;
  /** The position of this check in a check group. It determines in what order checks are run when a group is triggered from the API or from CI/CD. */
  groupOrder?: number;
  runtimeId?: Model121;
  alertChannelSubscriptions?: CheckAlertChannelSubscriptionList;
  retryStrategy?: GroupRetryStrategy;
  triggerIncident?: TriggerIncident;
  /** When true, the check will run in parallel in all selected locations. */
  runParallel?: boolean;
  /** A description of the check. */
  description?: string;
  /** How often the check should run in minutes. */
  frequency?: 0 | 1 | 2 | 5 | 10 | 15 | 30 | 60 | 120 | 180 | 360 | 720 | 1440;
  /** Used for setting seconds for check frequencies under 1 minutes (only for API & TCP checks) and spreading checks over a time range for frequencies over 1 minute. This works as follows: Checks with a frequency of 0 can have a frequencyOffset of 10, 20 or 30 meaning they will run every 10, 20 or 30 seconds. Checks with a frequency lower than and equal to 60 can have a frequencyOffset between 1 and a max value based on the formula "Math.floor(frequency * 10)", i.e. for a check that runs every 5 minutes the max frequencyOffset is 50. Checks with a frequency higher than 60 can have a frequencyOffset between 1 and a max value based on the formula "Math.ceil(frequency / 60)", i.e. for a check that runs every 720 minutes, the max frequencyOffset is 12.  */
  frequencyOffset?: number;
  degradedResponseTime?: number;
  maxResponseTime?: number;
  created_at?: string;
  updated_at?: string;
  alertChannels?: CheckAlertChannels;
  privateLocations?: PrivateLocations;
  request?: Model122;
  checkType?: Model123;
};

export type Model124 = "us-east-1" | "us-east-2" | "us-west-1" | "us-west-2" | "ca-central-1" | "sa-east-1" | "eu-west-1" | "eu-central-1" | "eu-west-2" | "eu-west-3" | "eu-north-1" | "eu-south-1" | "ap-southeast-1" | "ap-northeast-1" | "ap-east-1" | "ap-southeast-2" | "ap-southeast-3" | "ap-northeast-2" | "ap-northeast-3" | "ap-south-1" | "af-south-1";

/** An array of one or more data center locations where to run this check. */
export type Model125 = (Model124)[];

/** The runtime version, i.e. fixed set of runtime dependencies, used to execute this check. */
export type Model126 = "2026.04" | "2025.04" | "2024.09" | "2024.02" | "2023.09" | "2023.02" | "2022.10";

/** List of alert channel subscriptions. */
export type Model127 = (Model40)[];

export type PeriodUnit = "seconds" | "minutes" | "hours" | "days";

export type GraceUnit = "seconds" | "minutes" | "hours" | "days";

export type Model128 = {
  /** Interval expected between pings. */
  period: number;
  periodUnit: PeriodUnit;
  /** Grace added to the period. */
  grace: number;
  graceUnit: GraceUnit;
  /** UUID token used to build a unique ping URL. */
  pingToken?: string;
};

export type CheckHeartbeatCreate = {
  /** The name of the check. */
  name: string;
  /** Determines if the check is running or not. */
  activated?: boolean;
  /** Determines if any notifications will be send out when a check fails and/or recovers. */
  muted?: boolean;
  /** [Deprecated] Retry failed check runs. This property is deprecated, and `retryStrategy` can be used instead. */
  doubleCheck?: boolean;
  /** Allows to invert the behaviour of when a check is considered to fail. Allows for validating error status like 404. */
  shouldFail?: boolean;
  locations?: Model125;
  tags?: CheckTagList;
  alertSettings?: AlertSettings2;
  /** When true, the account level alert setting will be used, not the alert setting defined on this check. */
  useGlobalAlertSettings?: boolean;
  /** The id of the check group this check is part of. */
  groupId?: number;
  /** The position of this check in a check group. It determines in what order checks are run when a group is triggered from the API or from CI/CD. */
  groupOrder?: number;
  runtimeId?: Model126;
  alertChannelSubscriptions?: Model127;
  triggerIncident?: TriggerIncident;
  /** When true, the check will run in parallel in all selected locations. */
  runParallel?: boolean;
  /** A description of the check. */
  description?: string;
  /** How often the check should run in minutes. */
  frequency?: number;
  frequencyOffset?: number;
  request?: CheckRequest;
  heartbeat: Model128;
  script: string;
  /** Path of the script in the runtime. */
  scriptPath?: string;
  sslCheckDomain?: string;
  environmentVariables?: CheckEnvironmentVariableList;
  /** An ID reference to a snippet to use in the setup phase of an API check. */
  setupSnippetId?: number;
  /** An ID reference to a snippet to use in the teardown phase of an API check. */
  tearDownSnippetId?: number;
  /** A valid piece of Node.js code to run in the setup phase. */
  localSetupScript?: string;
  /** A valid piece of Node.js code to run in the teardown phase. */
  localTearDownScript?: string;
  /** The response time in milliseconds where a check should be considered degraded. */
  degradedResponseTime?: number;
  /** The response time in milliseconds where a check should be considered failing. */
  maxResponseTime?: number;
};

export type Model129 = "HEARTBEAT";

export type Model130 = {
  /** Interval expected between pings. */
  period: number;
  periodUnit: PeriodUnit;
  /** Grace added to the period. */
  grace: number;
  graceUnit: GraceUnit;
  /** UUID token used to build a unique ping URL. */
  pingToken?: string;
  pingUrl?: string;
};

export type CheckHeartbeat = {
  id?: string;
  /** The name of the check. */
  name: string;
  /** Determines if the check is running or not. */
  activated?: boolean;
  /** Determines if any notifications will be send out when a check fails and/or recovers. */
  muted?: boolean;
  tags?: CheckTagList;
  alertSettings?: CheckAlertSettings;
  /** When true, the account level alert setting will be used, not the alert setting defined on this check. */
  useGlobalAlertSettings?: boolean;
  alertChannelSubscriptions?: CheckAlertChannelSubscriptionList;
  triggerIncident?: TriggerIncident;
  /** When true, the check will run in parallel in all selected locations. */
  runParallel?: boolean;
  /** A description of the check. */
  description?: string;
  checkType?: Model129;
  heartbeat?: Model130;
  alertChannels?: CheckAlertChannels;
  created_at?: string;
  updated_at?: string;
};

export type Model131 = "us-east-1" | "us-east-2" | "us-west-1" | "us-west-2" | "ca-central-1" | "sa-east-1" | "eu-west-1" | "eu-central-1" | "eu-west-2" | "eu-west-3" | "eu-north-1" | "eu-south-1" | "ap-southeast-1" | "ap-northeast-1" | "ap-east-1" | "ap-southeast-2" | "ap-southeast-3" | "ap-northeast-2" | "ap-northeast-3" | "ap-south-1" | "af-south-1";

/** An array of one or more data center locations where to run this check. */
export type Model132 = (Model131)[];

/** Alert settings. */
export type Model133 = {
  escalationType?: EscalationType;
  reminders?: AlertSettingsReminders;
  sslCertificates?: AlertSettingsSslCertificates;
  runBasedEscalation?: AlertSettingsRunBasedEscalation;
  timeBasedEscalation?: AlertSettingsTimeBasedEscalation;
  parallelRunFailureThreshold?: ParallelRunFailureThreshold;
};

/** The runtime version, i.e. fixed set of runtime dependencies, used to execute this check. */
export type Model134 = "2026.04" | "2025.04" | "2024.09" | "2024.02" | "2023.09" | "2023.02" | "2022.10";

/** List of alert channel subscriptions. */
export type Model135 = (Model40)[];

export type Model136 = {
  /** Interval expected between pings. */
  period: number;
  periodUnit: PeriodUnit;
  /** Grace added to the period. */
  grace: number;
  graceUnit: GraceUnit;
  /** UUID token used to build a unique ping URL. */
  pingToken?: string;
};

export type CheckHeartbeatUpdate = {
  /** The name of the check. */
  name?: string;
  /** Determines if the check is running or not. */
  activated?: boolean;
  /** Determines if any notifications will be send out when a check fails and/or recovers. */
  muted?: boolean;
  /** [Deprecated] Retry failed check runs. This property is deprecated, and `retryStrategy` can be used instead. */
  doubleCheck?: boolean;
  /** Allows to invert the behaviour of when a check is considered to fail. Allows for validating error status like 404. */
  shouldFail?: boolean;
  locations?: Model132;
  tags?: CheckTagList;
  alertSettings?: Model133;
  /** When true, the account level alert setting will be used, not the alert setting defined on this check. */
  useGlobalAlertSettings?: boolean;
  /** The id of the check group this check is part of. */
  groupId?: number;
  /** The position of this check in a check group. It determines in what order checks are run when a group is triggered from the API or from CI/CD. */
  groupOrder?: number;
  runtimeId?: Model134;
  alertChannelSubscriptions?: Model135;
  triggerIncident?: TriggerIncident;
  /** When true, the check will run in parallel in all selected locations. */
  runParallel?: boolean;
  /** A description of the check. */
  description?: string;
  /** How often the check should run in minutes. */
  frequency?: number;
  frequencyOffset?: number;
  request?: CheckRequest;
  heartbeat?: Model136;
  script: string;
  /** Path of the script in the runtime. */
  scriptPath?: string;
  sslCheckDomain?: string;
  environmentVariables?: CheckEnvironmentVariableList;
  /** An ID reference to a snippet to use in the setup phase of an API check. */
  setupSnippetId?: number;
  /** An ID reference to a snippet to use in the teardown phase of an API check. */
  tearDownSnippetId?: number;
  /** A valid piece of Node.js code to run in the setup phase. */
  localSetupScript?: string;
  /** A valid piece of Node.js code to run in the teardown phase. */
  localTearDownScript?: string;
  /** The response time in milliseconds where a check should be considered degraded. */
  degradedResponseTime?: number;
  /** The response time in milliseconds where a check should be considered failing. */
  maxResponseTime?: number;
};

export type SuccessRatio = {
  previousPeriod?: number;
  currentPeriod?: number;
};

export type Model137 = {
  successRatio?: SuccessRatio;
  totalEntitiesCurrentPeriod?: number;
};

/** Describe the event state, if the ping was received or not. */
export type State = "FAILING" | "EARLY" | "RECEIVED" | "GRACE" | "LATE";

export type Model138 = {
  id: string;
  state?: State;
  /** UTC timestamp on which we received the event. */
  timestamp?: string;
  /** Source which triggered the event. */
  source?: string;
  /** User agent from the ping. */
  userAgent?: string;
};

export type Events = (Model138)[];

export type Stats = {
  last24Hours?: Model137;
  last7Days?: Model137;
};

export type Model139 = {
  events?: Events;
  stats?: Stats;
};

export type Model140 = (Model139)[];

export type Model141 = {
  event?: Model138;
  stats?: Stats;
};

export type Model142 = "us-east-1" | "us-east-2" | "us-west-1" | "us-west-2" | "ca-central-1" | "sa-east-1" | "eu-west-1" | "eu-central-1" | "eu-west-2" | "eu-west-3" | "eu-north-1" | "eu-south-1" | "ap-southeast-1" | "ap-northeast-1" | "ap-east-1" | "ap-southeast-2" | "ap-southeast-3" | "ap-northeast-2" | "ap-northeast-3" | "ap-south-1" | "af-south-1";

/** An array of one or more data center locations where to run this check. */
export type Model143 = (Model142)[];

/** The runtime version, i.e. fixed set of runtime dependencies, used to execute this check. */
export type Model144 = "2026.04" | "2025.04" | "2024.09" | "2024.02" | "2023.09" | "2023.02" | "2022.10";

/** List of alert channel subscriptions. */
export type Model145 = (Model40)[];

export type IcmpMonitorAssertionSource = "LATENCY" | "JSON_RESPONSE";

export type Model146 = {
  source?: IcmpMonitorAssertionSource;
  comparison?: string;
  property: string;
  target?: string;
  regex?: string;
};

/** Check the main Checkly documentation on assertions. */
export type IcmpMonitorAssertionList = (Model146)[];

/** Determines the request that the ICMP monitor is going to run. */
export type IcmpMonitorRequest = {
  hostname: string;
  ipFamily?: IpFamily;
  pingCount?: number;
  assertions?: IcmpMonitorAssertionList;
};

export type IcmpMonitorCreate = {
  /** The name of the check. */
  name: string;
  /** Determines if the check is running or not. */
  activated?: boolean;
  /** Determines if any notifications will be send out when a check fails and/or recovers. */
  muted?: boolean;
  /** [Deprecated] Retry failed check runs. This property is deprecated, and `retryStrategy` can be used instead. */
  doubleCheck?: boolean;
  /** Allows to invert the behaviour of when a check is considered to fail. Allows for validating error status like 404. */
  shouldFail?: boolean;
  locations?: Model143;
  tags?: CheckTagList;
  alertSettings?: AlertSettings2;
  /** When true, the account level alert setting will be used, not the alert setting defined on this check. */
  useGlobalAlertSettings?: boolean;
  /** The id of the check group this check is part of. */
  groupId?: number;
  /** The position of this check in a check group. It determines in what order checks are run when a group is triggered from the API or from CI/CD. */
  groupOrder?: number;
  runtimeId?: Model144;
  alertChannelSubscriptions?: Model145;
  retryStrategy?: GroupRetryStrategy;
  triggerIncident?: TriggerIncident;
  /** When true, the check will run in parallel in all selected locations. */
  runParallel?: boolean;
  /** A description of the check. */
  description?: string;
  /** How often the check should run in minutes. */
  frequency?: 0 | 1 | 2 | 5 | 10 | 15 | 30 | 60 | 120 | 180 | 360 | 720 | 1440;
  /** Used for setting seconds for check frequencies under 1 minutes (only for API & TCP checks) and spreading checks over a time range for frequencies over 1 minute. This works as follows: Checks with a frequency of 0 can have a frequencyOffset of 10, 20 or 30 meaning they will run every 10, 20 or 30 seconds. Checks with a frequency lower than and equal to 60 can have a frequencyOffset between 1 and a max value based on the formula "Math.floor(frequency * 10)", i.e. for a check that runs every 5 minutes the max frequencyOffset is 50. Checks with a frequency higher than 60 can have a frequencyOffset between 1 and a max value based on the formula "Math.ceil(frequency / 60)", i.e. for a check that runs every 720 minutes, the max frequencyOffset is 12.  */
  frequencyOffset?: number;
  request: IcmpMonitorRequest;
  heartbeat: Heartbeat;
  script: string;
  /** Path of the script in the runtime. */
  scriptPath?: string;
  sslCheckDomain?: string;
  environmentVariables?: CheckEnvironmentVariableList;
  /** An ID reference to a snippet to use in the setup phase of an API check. */
  setupSnippetId?: number;
  /** An ID reference to a snippet to use in the teardown phase of an API check. */
  tearDownSnippetId?: number;
  /** A valid piece of Node.js code to run in the setup phase. */
  localSetupScript?: string;
  /** A valid piece of Node.js code to run in the teardown phase. */
  localTearDownScript?: string;
  /** The response time in milliseconds where a check should be considered degraded. */
  degradedResponseTime?: number;
  /** The response time in milliseconds where a check should be considered failing. */
  maxResponseTime?: number;
  /** The packet loss percentage threshold for degraded state. Must be greater than 0. */
  degradedPacketLossThreshold?: number;
  /** The packet loss percentage threshold for failed state. Must be greater than 0 and greater than or equal to degradedPacketLossThreshold. */
  maxPacketLossThreshold?: number;
  privateLocations?: PrivateLocations;
};

export type Model147 = "us-east-1" | "us-east-2" | "us-west-1" | "us-west-2" | "ca-central-1" | "sa-east-1" | "eu-west-1" | "eu-central-1" | "eu-west-2" | "eu-west-3" | "eu-north-1" | "eu-south-1" | "me-south-1" | "ap-southeast-1" | "ap-northeast-1" | "ap-east-1" | "ap-southeast-2" | "ap-southeast-3" | "ap-northeast-2" | "ap-northeast-3" | "ap-south-1" | "af-south-1";

/** An array of one or more data center locations where to run this check. */
export type Model148 = (Model147)[];

/** The runtime version, i.e. fixed set of runtime dependencies, used to execute this check. */
export type Model149 = "2026.04" | "2025.04" | "2024.09" | "2024.02" | "2023.09" | "2023.02" | "2022.10";

/** Determines the request that the ICMP monitor is going to run. */
export type Model150 = {
  hostname: string;
  ipFamily?: IpFamily;
  pingCount?: number;
  assertions?: IcmpMonitorAssertionList;
};

export type Model151 = "ICMP";

export type MonitorIcmp = {
  id?: string;
  /** The name of the check. */
  name: string;
  /** Determines if the check is running or not. */
  activated?: boolean;
  /** Determines if any notifications will be send out when a check fails and/or recovers. */
  muted?: boolean;
  /** [Deprecated] Retry failed check runs. This property is deprecated, and `retryStrategy` can be used instead. */
  doubleCheck?: boolean;
  /** Allows to invert the behaviour of when a check is considered to fail. Allows for validating error status like 404. */
  shouldFail?: boolean;
  locations?: Model148;
  tags?: CheckTagList;
  alertSettings?: CheckAlertSettings;
  /** When true, the account level alert setting will be used, not the alert setting defined on this check. */
  useGlobalAlertSettings?: boolean;
  /** The id of the check group this check is part of. */
  groupId?: number;
  /** The position of this check in a check group. It determines in what order checks are run when a group is triggered from the API or from CI/CD. */
  groupOrder?: number;
  runtimeId?: Model149;
  alertChannelSubscriptions?: CheckAlertChannelSubscriptionList;
  retryStrategy?: GroupRetryStrategy;
  triggerIncident?: TriggerIncident;
  /** When true, the check will run in parallel in all selected locations. */
  runParallel?: boolean;
  /** A description of the check. */
  description?: string;
  /** How often the check should run in minutes. */
  frequency?: 0 | 1 | 2 | 5 | 10 | 15 | 30 | 60 | 120 | 180 | 360 | 720 | 1440;
  /** Used for setting seconds for check frequencies under 1 minutes (only for API & TCP checks) and spreading checks over a time range for frequencies over 1 minute. This works as follows: Checks with a frequency of 0 can have a frequencyOffset of 10, 20 or 30 meaning they will run every 10, 20 or 30 seconds. Checks with a frequency lower than and equal to 60 can have a frequencyOffset between 1 and a max value based on the formula "Math.floor(frequency * 10)", i.e. for a check that runs every 5 minutes the max frequencyOffset is 50. Checks with a frequency higher than 60 can have a frequencyOffset between 1 and a max value based on the formula "Math.ceil(frequency / 60)", i.e. for a check that runs every 720 minutes, the max frequencyOffset is 12.  */
  frequencyOffset?: number;
  created_at?: string;
  updated_at?: string;
  alertChannels?: CheckAlertChannels;
  degradedPacketLossThreshold?: number;
  maxPacketLossThreshold?: number;
  privateLocations?: PrivateLocations;
  request?: Model150;
  checkType?: Model151;
};

export type Model152 = "us-east-1" | "us-east-2" | "us-west-1" | "us-west-2" | "ca-central-1" | "sa-east-1" | "eu-west-1" | "eu-central-1" | "eu-west-2" | "eu-west-3" | "eu-north-1" | "eu-south-1" | "ap-southeast-1" | "ap-northeast-1" | "ap-east-1" | "ap-southeast-2" | "ap-southeast-3" | "ap-northeast-2" | "ap-northeast-3" | "ap-south-1" | "af-south-1";

/** An array of one or more data center locations where to run this check. */
export type Model153 = (Model152)[];

/** Alert settings. */
export type Model154 = {
  escalationType?: EscalationType;
  reminders?: AlertSettingsReminders;
  sslCertificates?: AlertSettingsSslCertificates;
  runBasedEscalation?: AlertSettingsRunBasedEscalation;
  timeBasedEscalation?: AlertSettingsTimeBasedEscalation;
  parallelRunFailureThreshold?: ParallelRunFailureThreshold;
};

/** The runtime version, i.e. fixed set of runtime dependencies, used to execute this check. */
export type Model155 = "2026.04" | "2025.04" | "2024.09" | "2024.02" | "2023.09" | "2023.02" | "2022.10";

/** List of alert channel subscriptions. */
export type Model156 = (Model40)[];

/** The strategy to determine how failed checks are retried. */
export type Model157 = {
  type: RetryStrategyType;
  /** The number of seconds to wait before the first retry attempt. */
  baseBackoffSeconds?: number;
  /** Whether retries should be run in the same region as the initial check run. */
  sameRegion?: boolean;
  /** The maximum number of attempts to retry the check. Not supported for SINGLE_RETRY */
  maxRetries?: number;
  /** The total amount of time to continue retrying the check. Not supported for SINGLE_RETRY */
  maxDurationSeconds?: number;
  onlyOn?: RetryOnlyOn;
};

/** Determines the request that the ICMP monitor is going to run. */
export type Model158 = {
  hostname: string;
  ipFamily?: IpFamily;
  pingCount?: number;
  assertions?: IcmpMonitorAssertionList;
};

export type IcmpMonitorUpdate = {
  /** The name of the check. */
  name?: string;
  /** Determines if the check is running or not. */
  activated?: boolean;
  /** Determines if any notifications will be send out when a check fails and/or recovers. */
  muted?: boolean;
  /** [Deprecated] Retry failed check runs. This property is deprecated, and `retryStrategy` can be used instead. */
  doubleCheck?: boolean;
  /** Allows to invert the behaviour of when a check is considered to fail. Allows for validating error status like 404. */
  shouldFail?: boolean;
  locations?: Model153;
  tags?: CheckTagList;
  alertSettings?: Model154;
  /** When true, the account level alert setting will be used, not the alert setting defined on this check. */
  useGlobalAlertSettings?: boolean;
  /** The id of the check group this check is part of. */
  groupId?: number;
  /** The position of this check in a check group. It determines in what order checks are run when a group is triggered from the API or from CI/CD. */
  groupOrder?: number;
  runtimeId?: Model155;
  alertChannelSubscriptions?: Model156;
  retryStrategy?: Model157;
  triggerIncident?: TriggerIncident;
  /** When true, the check will run in parallel in all selected locations. */
  runParallel?: boolean;
  /** A description of the check. */
  description?: string;
  /** How often the check should run in minutes. */
  frequency?: 0 | 1 | 2 | 5 | 10 | 15 | 30 | 60 | 120 | 180 | 360 | 720 | 1440;
  /** Used for setting seconds for check frequencies under 1 minutes (only for API & TCP checks) and spreading checks over a time range for frequencies over 1 minute. This works as follows: Checks with a frequency of 0 can have a frequencyOffset of 10, 20 or 30 meaning they will run every 10, 20 or 30 seconds. Checks with a frequency lower than and equal to 60 can have a frequencyOffset between 1 and a max value based on the formula "Math.floor(frequency * 10)", i.e. for a check that runs every 5 minutes the max frequencyOffset is 50. Checks with a frequency higher than 60 can have a frequencyOffset between 1 and a max value based on the formula "Math.ceil(frequency / 60)", i.e. for a check that runs every 720 minutes, the max frequencyOffset is 12.  */
  frequencyOffset?: number;
  request?: Model158;
  heartbeat: Heartbeat;
  script: string;
  /** Path of the script in the runtime. */
  scriptPath?: string;
  sslCheckDomain?: string;
  environmentVariables?: CheckEnvironmentVariableList;
  /** An ID reference to a snippet to use in the setup phase of an API check. */
  setupSnippetId?: number;
  /** An ID reference to a snippet to use in the teardown phase of an API check. */
  tearDownSnippetId?: number;
  /** A valid piece of Node.js code to run in the setup phase. */
  localSetupScript?: string;
  /** A valid piece of Node.js code to run in the teardown phase. */
  localTearDownScript?: string;
  /** The response time in milliseconds where a check should be considered degraded. */
  degradedResponseTime?: number;
  /** The response time in milliseconds where a check should be considered failing. */
  maxResponseTime?: number;
  /** The packet loss percentage threshold for degraded state. Must be greater than 0. */
  degradedPacketLossThreshold?: number;
  /** The packet loss percentage threshold for failed state. Must be greater than 0 and greater than or equal to degradedPacketLossThreshold. */
  maxPacketLossThreshold?: number;
  privateLocations?: PrivateLocations;
};

export type Model159 = "us-east-1" | "us-east-2" | "us-west-1" | "us-west-2" | "ca-central-1" | "sa-east-1" | "eu-west-1" | "eu-central-1" | "eu-west-2" | "eu-west-3" | "eu-north-1" | "eu-south-1" | "ap-southeast-1" | "ap-northeast-1" | "ap-east-1" | "ap-southeast-2" | "ap-southeast-3" | "ap-northeast-2" | "ap-northeast-3" | "ap-south-1" | "af-south-1";

/** An array of one or more data center locations where to run this check. */
export type Model160 = (Model159)[];

/** The runtime version, i.e. fixed set of runtime dependencies, used to execute this check. */
export type Model161 = "2026.04" | "2025.04" | "2024.09" | "2024.02" | "2023.09" | "2023.02" | "2022.10";

/** List of alert channel subscriptions. */
export type Model162 = (Model40)[];

export type Model163 = "MULTI_STEP";

/** Key/value pairs for setting environment variables during check execution. Use global environment variables whenever possible. */
export type Model164 = (EnvironmentVariable)[];

/** An array of one or more private locations where to run the check. */
export type Model165 = (string)[];

export type CheckMultiStepCreate = {
  /** The name of the check. */
  name: string;
  /** Determines if the check is running or not. */
  activated?: boolean;
  /** Determines if any notifications will be send out when a check fails and/or recovers. */
  muted?: boolean;
  /** [Deprecated] Retry failed check runs. This property is deprecated, and `retryStrategy` can be used instead. */
  doubleCheck?: boolean;
  /** Allows to invert the behaviour of when a check is considered to fail. Allows for validating error status like 404. */
  shouldFail?: boolean;
  locations?: Model160;
  tags?: CheckTagList;
  alertSettings?: AlertSettings2;
  /** When true, the account level alert setting will be used, not the alert setting defined on this check. */
  useGlobalAlertSettings?: boolean;
  /** The id of the check group this check is part of. */
  groupId?: number;
  /** The position of this check in a check group. It determines in what order checks are run when a group is triggered from the API or from CI/CD. */
  groupOrder?: number;
  runtimeId?: Model161;
  alertChannelSubscriptions?: Model162;
  retryStrategy?: GroupRetryStrategy;
  triggerIncident?: TriggerIncident;
  /** When true, the check will run in parallel in all selected locations. */
  runParallel?: boolean;
  /** A description of the check. */
  description?: string;
  checkType?: Model163;
  environmentVariables?: Model164;
  /** How often the check should run in minutes. */
  frequency?: 1 | 2 | 5 | 10 | 15 | 30 | 60 | 120 | 180 | 360 | 720 | 1440;
  /** A valid piece of Node.js javascript code describing a multi-step API interaction with the Playwright frameworks. */
  script: string;
  /** Path of the script in the runtime. */
  scriptPath?: string;
  privateLocations?: Model165;
  dependencies?: CheckDependencyList;
};

export type Model166 = "us-east-1" | "us-east-2" | "us-west-1" | "us-west-2" | "ca-central-1" | "sa-east-1" | "eu-west-1" | "eu-central-1" | "eu-west-2" | "eu-west-3" | "eu-north-1" | "eu-south-1" | "me-south-1" | "ap-southeast-1" | "ap-northeast-1" | "ap-east-1" | "ap-southeast-2" | "ap-southeast-3" | "ap-northeast-2" | "ap-northeast-3" | "ap-south-1" | "af-south-1";

/** An array of one or more data center locations where to run this check. */
export type Model167 = (Model166)[];

/** The runtime version, i.e. fixed set of runtime dependencies, used to execute this check. */
export type Model168 = "2026.04" | "2025.04" | "2024.09" | "2024.02" | "2023.09" | "2023.02" | "2022.10";

export type Model169 = "MULTI_STEP";

/** Key/value pairs for setting environment variables during check execution. Use global environment variables whenever possible. */
export type Model170 = (EnvironmentVariable)[];

export type CheckMultiStep = {
  id?: string;
  /** The name of the check. */
  name: string;
  /** Determines if the check is running or not. */
  activated?: boolean;
  /** Determines if any notifications will be send out when a check fails and/or recovers. */
  muted?: boolean;
  /** [Deprecated] Retry failed check runs. This property is deprecated, and `retryStrategy` can be used instead. */
  doubleCheck?: boolean;
  /** Allows to invert the behaviour of when a check is considered to fail. Allows for validating error status like 404. */
  shouldFail?: boolean;
  locations?: Model167;
  tags?: CheckTagList;
  alertSettings?: CheckAlertSettings;
  /** When true, the account level alert setting will be used, not the alert setting defined on this check. */
  useGlobalAlertSettings?: boolean;
  /** The id of the check group this check is part of. */
  groupId?: number;
  /** The position of this check in a check group. It determines in what order checks are run when a group is triggered from the API or from CI/CD. */
  groupOrder?: number;
  runtimeId?: Model168;
  alertChannelSubscriptions?: CheckAlertChannelSubscriptionList;
  retryStrategy?: GroupRetryStrategy;
  triggerIncident?: TriggerIncident;
  /** When true, the check will run in parallel in all selected locations. */
  runParallel?: boolean;
  /** A description of the check. */
  description?: string;
  checkType?: Model169;
  /** How often the check should run in minutes. */
  frequency?: 1 | 2 | 5 | 10 | 15 | 30 | 60 | 120 | 180 | 360 | 720 | 1440;
  /** A valid piece of Node.js javascript code describing a multi-step API interaction with the Playwright frameworks. */
  script: string;
  privateLocations?: PrivateLocations;
  alertChannels?: CheckAlertChannels;
  created_at?: string;
  updated_at?: string;
  environmentVariables?: Model170;
};

export type Model171 = "us-east-1" | "us-east-2" | "us-west-1" | "us-west-2" | "ca-central-1" | "sa-east-1" | "eu-west-1" | "eu-central-1" | "eu-west-2" | "eu-west-3" | "eu-north-1" | "eu-south-1" | "ap-southeast-1" | "ap-northeast-1" | "ap-east-1" | "ap-southeast-2" | "ap-southeast-3" | "ap-northeast-2" | "ap-northeast-3" | "ap-south-1" | "af-south-1";

/** An array of one or more data center locations where to run this check. */
export type Model172 = (Model171)[];

/** Alert settings. */
export type Model173 = {
  escalationType?: EscalationType;
  reminders?: AlertSettingsReminders;
  sslCertificates?: AlertSettingsSslCertificates;
  runBasedEscalation?: AlertSettingsRunBasedEscalation;
  timeBasedEscalation?: AlertSettingsTimeBasedEscalation;
  parallelRunFailureThreshold?: ParallelRunFailureThreshold;
};

/** The runtime version, i.e. fixed set of runtime dependencies, used to execute this check. */
export type Model174 = "2026.04" | "2025.04" | "2024.09" | "2024.02" | "2023.09" | "2023.02" | "2022.10";

/** List of alert channel subscriptions. */
export type Model175 = (Model40)[];

/** The strategy to determine how failed checks are retried. */
export type Model176 = {
  type: RetryStrategyType;
  /** The number of seconds to wait before the first retry attempt. */
  baseBackoffSeconds?: number;
  /** Whether retries should be run in the same region as the initial check run. */
  sameRegion?: boolean;
  /** The maximum number of attempts to retry the check. Not supported for SINGLE_RETRY */
  maxRetries?: number;
  /** The total amount of time to continue retrying the check. Not supported for SINGLE_RETRY */
  maxDurationSeconds?: number;
  onlyOn?: RetryOnlyOn;
};

export type Model177 = "MULTI_STEP";

/** Key/value pairs for setting environment variables during check execution. Use global environment variables whenever possible. */
export type Model178 = (EnvironmentVariable)[];

/** An array of one or more private locations where to run the check. */
export type Model179 = (string)[];

export type CheckMultiStepUpdate = {
  /** The name of the check. */
  name?: string;
  /** Determines if the check is running or not. */
  activated?: boolean;
  /** Determines if any notifications will be send out when a check fails and/or recovers. */
  muted?: boolean;
  /** [Deprecated] Retry failed check runs. This property is deprecated, and `retryStrategy` can be used instead. */
  doubleCheck?: boolean;
  /** Allows to invert the behaviour of when a check is considered to fail. Allows for validating error status like 404. */
  shouldFail?: boolean;
  locations?: Model172;
  tags?: CheckTagList;
  alertSettings?: Model173;
  /** When true, the account level alert setting will be used, not the alert setting defined on this check. */
  useGlobalAlertSettings?: boolean;
  /** The id of the check group this check is part of. */
  groupId?: number;
  /** The position of this check in a check group. It determines in what order checks are run when a group is triggered from the API or from CI/CD. */
  groupOrder?: number;
  runtimeId?: Model174;
  alertChannelSubscriptions?: Model175;
  retryStrategy?: Model176;
  triggerIncident?: TriggerIncident;
  /** When true, the check will run in parallel in all selected locations. */
  runParallel?: boolean;
  /** A description of the check. */
  description?: string;
  checkType?: Model177;
  environmentVariables?: Model178;
  /** How often the check should run in minutes. */
  frequency?: 1 | 2 | 5 | 10 | 15 | 30 | 60 | 120 | 180 | 360 | 720 | 1440;
  /** A valid piece of Node.js javascript code describing a multi-step API interaction with the Playwright frameworks. */
  script?: string;
  /** Path of the script in the runtime. */
  scriptPath?: string;
  privateLocations?: Model179;
  dependencies?: CheckDependencyList;
};

export type Model180 = "us-east-1" | "us-east-2" | "us-west-1" | "us-west-2" | "ca-central-1" | "sa-east-1" | "eu-west-1" | "eu-central-1" | "eu-west-2" | "eu-west-3" | "eu-north-1" | "eu-south-1" | "ap-southeast-1" | "ap-northeast-1" | "ap-east-1" | "ap-southeast-2" | "ap-southeast-3" | "ap-northeast-2" | "ap-northeast-3" | "ap-south-1" | "af-south-1";

/** An array of one or more data center locations where to run this check. */
export type Model181 = (Model180)[];

/** The runtime version, i.e. fixed set of runtime dependencies, used to execute this check. */
export type Model182 = "2026.04" | "2025.04" | "2024.09" | "2024.02" | "2023.09" | "2023.02" | "2022.10";

/** List of alert channel subscriptions. */
export type Model183 = (Model40)[];

export type Model184 = "RESPONSE_DATA" | "RESPONSE_TIME";

export type TcpCheckAssertion = {
  source?: Model184;
  comparison?: string;
  property?: string;
  target?: string;
  regex?: string;
};

/** Check the main Checkly documentation on assertions for specific values like regular expressions and JSON path descriptors you can use in the "property" field. */
export type Model185 = (TcpCheckAssertion)[];

export type Model186 = {
  hostname?: string;
  port: number;
  data?: string;
  assertions?: Model185;
  ipFamily?: IpFamily;
};

export type CheckTcpCreate = {
  /** The name of the check. */
  name: string;
  /** Determines if the check is running or not. */
  activated?: boolean;
  /** Determines if any notifications will be send out when a check fails and/or recovers. */
  muted?: boolean;
  /** [Deprecated] Retry failed check runs. This property is deprecated, and `retryStrategy` can be used instead. */
  doubleCheck?: boolean;
  /** Allows to invert the behaviour of when a check is considered to fail. Allows for validating error status like 404. */
  shouldFail?: boolean;
  locations?: Model181;
  tags?: CheckTagList;
  alertSettings?: AlertSettings2;
  /** When true, the account level alert setting will be used, not the alert setting defined on this check. */
  useGlobalAlertSettings?: boolean;
  /** The id of the check group this check is part of. */
  groupId?: number;
  /** The position of this check in a check group. It determines in what order checks are run when a group is triggered from the API or from CI/CD. */
  groupOrder?: number;
  runtimeId?: Model182;
  alertChannelSubscriptions?: Model183;
  retryStrategy?: GroupRetryStrategy;
  triggerIncident?: TriggerIncident;
  /** When true, the check will run in parallel in all selected locations. */
  runParallel?: boolean;
  /** A description of the check. */
  description?: string;
  request: Model186;
  /** How often the check should run in minutes. */
  frequency?: 0 | 1 | 2 | 5 | 10 | 15 | 30 | 60 | 120 | 180 | 360 | 720 | 1440;
  /** Used for setting seconds for check frequencies under 1 minutes (only for API & TCP checks) and spreading checks over a time range for frequencies over 1 minute. This works as follows: Checks with a frequency of 0 can have a frequencyOffset of 10, 20 or 30 meaning they will run every 10, 20 or 30 seconds. Checks with a frequency lower than and equal to 60 can have a frequencyOffset between 1 and a max value based on the formula "Math.floor(frequency * 10)", i.e. for a check that runs every 5 minutes the max frequencyOffset is 50. Checks with a frequency higher than 60 can have a frequencyOffset between 1 and a max value based on the formula "Math.ceil(frequency / 60)", i.e. for a check that runs every 720 minutes, the max frequencyOffset is 12.  */
  frequencyOffset?: number;
  /** The response time in milliseconds where a check should be considered degraded. */
  degradedResponseTime?: number;
  /** The response time in milliseconds where a check should be considered failing. */
  maxResponseTime?: number;
  privateLocations?: PrivateLocations;
};

export type Model187 = "us-east-1" | "us-east-2" | "us-west-1" | "us-west-2" | "ca-central-1" | "sa-east-1" | "eu-west-1" | "eu-central-1" | "eu-west-2" | "eu-west-3" | "eu-north-1" | "eu-south-1" | "me-south-1" | "ap-southeast-1" | "ap-northeast-1" | "ap-east-1" | "ap-southeast-2" | "ap-southeast-3" | "ap-northeast-2" | "ap-northeast-3" | "ap-south-1" | "af-south-1";

/** An array of one or more data center locations where to run this check. */
export type Model188 = (Model187)[];

/** The runtime version, i.e. fixed set of runtime dependencies, used to execute this check. */
export type Model189 = "2026.04" | "2025.04" | "2024.09" | "2024.02" | "2023.09" | "2023.02" | "2022.10";

/** Check the main Checkly documentation on assertions for specific values like regular expressions and JSON path descriptors you can use in the "property" field. */
export type Model190 = (TcpCheckAssertion)[];

export type Model191 = {
  hostname?: string;
  port: number;
  data?: string;
  assertions?: Model190;
  ipFamily?: IpFamily;
};

export type Model192 = "TCP";

export type CheckTcp = {
  id?: string;
  /** The name of the check. */
  name: string;
  /** Determines if the check is running or not. */
  activated?: boolean;
  /** Determines if any notifications will be send out when a check fails and/or recovers. */
  muted?: boolean;
  /** [Deprecated] Retry failed check runs. This property is deprecated, and `retryStrategy` can be used instead. */
  doubleCheck?: boolean;
  /** Allows to invert the behaviour of when a check is considered to fail. Allows for validating error status like 404. */
  shouldFail?: boolean;
  locations?: Model188;
  tags?: CheckTagList;
  alertSettings?: CheckAlertSettings;
  /** When true, the account level alert setting will be used, not the alert setting defined on this check. */
  useGlobalAlertSettings?: boolean;
  /** The id of the check group this check is part of. */
  groupId?: number;
  /** The position of this check in a check group. It determines in what order checks are run when a group is triggered from the API or from CI/CD. */
  groupOrder?: number;
  runtimeId?: Model189;
  alertChannelSubscriptions?: CheckAlertChannelSubscriptionList;
  retryStrategy?: GroupRetryStrategy;
  triggerIncident?: TriggerIncident;
  /** When true, the check will run in parallel in all selected locations. */
  runParallel?: boolean;
  /** A description of the check. */
  description?: string;
  /** How often the check should run in minutes. */
  frequency?: 0 | 1 | 2 | 5 | 10 | 15 | 30 | 60 | 120 | 180 | 360 | 720 | 1440;
  /** Used for setting seconds for check frequencies under 1 minutes (only for API & TCP checks) and spreading checks over a time range for frequencies over 1 minute. This works as follows: Checks with a frequency of 0 can have a frequencyOffset of 10, 20 or 30 meaning they will run every 10, 20 or 30 seconds. Checks with a frequency lower than and equal to 60 can have a frequencyOffset between 1 and a max value based on the formula "Math.floor(frequency * 10)", i.e. for a check that runs every 5 minutes the max frequencyOffset is 50. Checks with a frequency higher than 60 can have a frequencyOffset between 1 and a max value based on the formula "Math.ceil(frequency / 60)", i.e. for a check that runs every 720 minutes, the max frequencyOffset is 12.  */
  frequencyOffset?: number;
  degradedResponseTime?: number;
  maxResponseTime?: number;
  created_at?: string;
  updated_at?: string;
  alertChannels?: CheckAlertChannels;
  privateLocations?: PrivateLocations;
  request?: Model191;
  checkType?: Model192;
};

export type Model193 = "us-east-1" | "us-east-2" | "us-west-1" | "us-west-2" | "ca-central-1" | "sa-east-1" | "eu-west-1" | "eu-central-1" | "eu-west-2" | "eu-west-3" | "eu-north-1" | "eu-south-1" | "ap-southeast-1" | "ap-northeast-1" | "ap-east-1" | "ap-southeast-2" | "ap-southeast-3" | "ap-northeast-2" | "ap-northeast-3" | "ap-south-1" | "af-south-1";

/** An array of one or more data center locations where to run this check. */
export type Model194 = (Model193)[];

/** Alert settings. */
export type Model195 = {
  escalationType?: EscalationType;
  reminders?: AlertSettingsReminders;
  sslCertificates?: AlertSettingsSslCertificates;
  runBasedEscalation?: AlertSettingsRunBasedEscalation;
  timeBasedEscalation?: AlertSettingsTimeBasedEscalation;
  parallelRunFailureThreshold?: ParallelRunFailureThreshold;
};

/** The runtime version, i.e. fixed set of runtime dependencies, used to execute this check. */
export type Model196 = "2026.04" | "2025.04" | "2024.09" | "2024.02" | "2023.09" | "2023.02" | "2022.10";

/** List of alert channel subscriptions. */
export type Model197 = (Model40)[];

/** The strategy to determine how failed checks are retried. */
export type Model198 = {
  type: RetryStrategyType;
  /** The number of seconds to wait before the first retry attempt. */
  baseBackoffSeconds?: number;
  /** Whether retries should be run in the same region as the initial check run. */
  sameRegion?: boolean;
  /** The maximum number of attempts to retry the check. Not supported for SINGLE_RETRY */
  maxRetries?: number;
  /** The total amount of time to continue retrying the check. Not supported for SINGLE_RETRY */
  maxDurationSeconds?: number;
  onlyOn?: RetryOnlyOn;
};

/** Check the main Checkly documentation on assertions for specific values like regular expressions and JSON path descriptors you can use in the "property" field. */
export type Model199 = (TcpCheckAssertion)[];

export type Model200 = {
  hostname?: string;
  port: number;
  data?: string;
  assertions?: Model199;
  ipFamily?: IpFamily;
};

export type CheckTcpUpdate = {
  /** The name of the check. */
  name?: string;
  /** Determines if the check is running or not. */
  activated?: boolean;
  /** Determines if any notifications will be send out when a check fails and/or recovers. */
  muted?: boolean;
  /** [Deprecated] Retry failed check runs. This property is deprecated, and `retryStrategy` can be used instead. */
  doubleCheck?: boolean;
  /** Allows to invert the behaviour of when a check is considered to fail. Allows for validating error status like 404. */
  shouldFail?: boolean;
  locations?: Model194;
  tags?: CheckTagList;
  alertSettings?: Model195;
  /** When true, the account level alert setting will be used, not the alert setting defined on this check. */
  useGlobalAlertSettings?: boolean;
  /** The id of the check group this check is part of. */
  groupId?: number;
  /** The position of this check in a check group. It determines in what order checks are run when a group is triggered from the API or from CI/CD. */
  groupOrder?: number;
  runtimeId?: Model196;
  alertChannelSubscriptions?: Model197;
  retryStrategy?: Model198;
  triggerIncident?: TriggerIncident;
  /** When true, the check will run in parallel in all selected locations. */
  runParallel?: boolean;
  /** A description of the check. */
  description?: string;
  request?: Model200;
  /** How often the check should run in minutes. */
  frequency?: 0 | 1 | 2 | 5 | 10 | 15 | 30 | 60 | 120 | 180 | 360 | 720 | 1440;
  /** Used for setting seconds for check frequencies under 1 minutes (only for API & TCP checks) and spreading checks over a time range for frequencies over 1 minute. This works as follows: Checks with a frequency of 0 can have a frequencyOffset of 10, 20 or 30 meaning they will run every 10, 20 or 30 seconds. Checks with a frequency lower than and equal to 60 can have a frequencyOffset between 1 and a max value based on the formula "Math.floor(frequency * 10)", i.e. for a check that runs every 5 minutes the max frequencyOffset is 50. Checks with a frequency higher than 60 can have a frequencyOffset between 1 and a max value based on the formula "Math.ceil(frequency / 60)", i.e. for a check that runs every 720 minutes, the max frequencyOffset is 12.  */
  frequencyOffset?: number;
  /** The response time in milliseconds where a check should be considered degraded. */
  degradedResponseTime?: number;
  /** The response time in milliseconds where a check should be considered failing. */
  maxResponseTime?: number;
  privateLocations?: PrivateLocations;
};

export type Model201 = "us-east-1" | "us-east-2" | "us-west-1" | "us-west-2" | "ca-central-1" | "sa-east-1" | "eu-west-1" | "eu-central-1" | "eu-west-2" | "eu-west-3" | "eu-north-1" | "eu-south-1" | "ap-southeast-1" | "ap-northeast-1" | "ap-east-1" | "ap-southeast-2" | "ap-southeast-3" | "ap-northeast-2" | "ap-northeast-3" | "ap-south-1" | "af-south-1";

/** An array of one or more data center locations where to run this check. */
export type Model202 = (Model201)[];

/** The runtime version, i.e. fixed set of runtime dependencies, used to execute this check. */
export type Model203 = "2026.04" | "2025.04" | "2024.09" | "2024.02" | "2023.09" | "2023.02" | "2022.10";

/** List of alert channel subscriptions. */
export type Model204 = (Model40)[];

export type Model205 = "GET";

export type UlrMonitorAssertionSource = "STATUS_CODE";

export type UrlMonitorAssertionComparison = "EQUALS" | "NOT_EQUALS" | "LESS_THAN" | "GREATER_THAN";

export type Model206 = {
  property?: string;
  target?: string;
  regex?: string;
  source?: UlrMonitorAssertionSource;
  comparison?: UrlMonitorAssertionComparison;
};

/** Check the main Checkly documentation on assertions, for URL checks only status code is supported. */
export type UrlMonitorAssertionList = (Model206)[];

/** Determines the request that the check is going to run. */
export type UrlMonitorRequest = {
  method?: Model205;
  url: string;
  followRedirects?: boolean;
  skipSSL?: boolean;
  ipFamily?: IpFamily;
  assertions?: UrlMonitorAssertionList;
};

export type CheckUrlCreate = {
  /** The name of the check. */
  name: string;
  /** Determines if the check is running or not. */
  activated?: boolean;
  /** Determines if any notifications will be send out when a check fails and/or recovers. */
  muted?: boolean;
  /** [Deprecated] Retry failed check runs. This property is deprecated, and `retryStrategy` can be used instead. */
  doubleCheck?: boolean;
  /** Allows to invert the behaviour of when a check is considered to fail. Allows for validating error status like 404. */
  shouldFail?: boolean;
  locations?: Model202;
  tags?: CheckTagList;
  alertSettings?: AlertSettings2;
  /** When true, the account level alert setting will be used, not the alert setting defined on this check. */
  useGlobalAlertSettings?: boolean;
  /** The id of the check group this check is part of. */
  groupId?: number;
  /** The position of this check in a check group. It determines in what order checks are run when a group is triggered from the API or from CI/CD. */
  groupOrder?: number;
  runtimeId?: Model203;
  alertChannelSubscriptions?: Model204;
  retryStrategy?: GroupRetryStrategy;
  triggerIncident?: TriggerIncident;
  /** When true, the check will run in parallel in all selected locations. */
  runParallel?: boolean;
  /** A description of the check. */
  description?: string;
  request: UrlMonitorRequest;
  /** How often the check should run in minutes. */
  frequency?: 0 | 1 | 2 | 5 | 10 | 15 | 30 | 60 | 120 | 180 | 360 | 720 | 1440;
  /** Used for setting seconds for check frequencies under 1 minutes (only for API & TCP checks) and spreading checks over a time range for frequencies over 1 minute. This works as follows: Checks with a frequency of 0 can have a frequencyOffset of 10, 20 or 30 meaning they will run every 10, 20 or 30 seconds. Checks with a frequency lower than and equal to 60 can have a frequencyOffset between 1 and a max value based on the formula "Math.floor(frequency * 10)", i.e. for a check that runs every 5 minutes the max frequencyOffset is 50. Checks with a frequency higher than 60 can have a frequencyOffset between 1 and a max value based on the formula "Math.ceil(frequency / 60)", i.e. for a check that runs every 720 minutes, the max frequencyOffset is 12.  */
  frequencyOffset?: number;
  /** The response time in milliseconds where a check should be considered degraded. */
  degradedResponseTime?: number;
  /** The response time in milliseconds where a check should be considered failing. */
  maxResponseTime?: number;
  privateLocations?: PrivateLocations;
};

export type Model207 = "us-east-1" | "us-east-2" | "us-west-1" | "us-west-2" | "ca-central-1" | "sa-east-1" | "eu-west-1" | "eu-central-1" | "eu-west-2" | "eu-west-3" | "eu-north-1" | "eu-south-1" | "me-south-1" | "ap-southeast-1" | "ap-northeast-1" | "ap-east-1" | "ap-southeast-2" | "ap-southeast-3" | "ap-northeast-2" | "ap-northeast-3" | "ap-south-1" | "af-south-1";

/** An array of one or more data center locations where to run this check. */
export type Model208 = (Model207)[];

/** The runtime version, i.e. fixed set of runtime dependencies, used to execute this check. */
export type Model209 = "2026.04" | "2025.04" | "2024.09" | "2024.02" | "2023.09" | "2023.02" | "2022.10";

export type Model210 = "GET";

/** Determines the request that the check is going to run. */
export type Model211 = {
  method?: Model210;
  url: string;
  followRedirects?: boolean;
  skipSSL?: boolean;
  ipFamily?: IpFamily;
  assertions?: UrlMonitorAssertionList;
};

export type Model212 = "URL";

export type CheckUrl = {
  id?: string;
  /** The name of the check. */
  name: string;
  /** Determines if the check is running or not. */
  activated?: boolean;
  /** Determines if any notifications will be send out when a check fails and/or recovers. */
  muted?: boolean;
  /** [Deprecated] Retry failed check runs. This property is deprecated, and `retryStrategy` can be used instead. */
  doubleCheck?: boolean;
  /** Allows to invert the behaviour of when a check is considered to fail. Allows for validating error status like 404. */
  shouldFail?: boolean;
  locations?: Model208;
  tags?: CheckTagList;
  alertSettings?: CheckAlertSettings;
  /** When true, the account level alert setting will be used, not the alert setting defined on this check. */
  useGlobalAlertSettings?: boolean;
  /** The id of the check group this check is part of. */
  groupId?: number;
  /** The position of this check in a check group. It determines in what order checks are run when a group is triggered from the API or from CI/CD. */
  groupOrder?: number;
  runtimeId?: Model209;
  alertChannelSubscriptions?: CheckAlertChannelSubscriptionList;
  retryStrategy?: GroupRetryStrategy;
  triggerIncident?: TriggerIncident;
  /** When true, the check will run in parallel in all selected locations. */
  runParallel?: boolean;
  /** A description of the check. */
  description?: string;
  /** How often the check should run in minutes. */
  frequency?: 0 | 1 | 2 | 5 | 10 | 15 | 30 | 60 | 120 | 180 | 360 | 720 | 1440;
  /** Used for setting seconds for check frequencies under 1 minutes (only for API & TCP checks) and spreading checks over a time range for frequencies over 1 minute. This works as follows: Checks with a frequency of 0 can have a frequencyOffset of 10, 20 or 30 meaning they will run every 10, 20 or 30 seconds. Checks with a frequency lower than and equal to 60 can have a frequencyOffset between 1 and a max value based on the formula "Math.floor(frequency * 10)", i.e. for a check that runs every 5 minutes the max frequencyOffset is 50. Checks with a frequency higher than 60 can have a frequencyOffset between 1 and a max value based on the formula "Math.ceil(frequency / 60)", i.e. for a check that runs every 720 minutes, the max frequencyOffset is 12.  */
  frequencyOffset?: number;
  degradedResponseTime?: number;
  maxResponseTime?: number;
  created_at?: string;
  updated_at?: string;
  alertChannels?: CheckAlertChannels;
  privateLocations?: PrivateLocations;
  request?: Model211;
  checkType?: Model212;
};

export type Model213 = "us-east-1" | "us-east-2" | "us-west-1" | "us-west-2" | "ca-central-1" | "sa-east-1" | "eu-west-1" | "eu-central-1" | "eu-west-2" | "eu-west-3" | "eu-north-1" | "eu-south-1" | "ap-southeast-1" | "ap-northeast-1" | "ap-east-1" | "ap-southeast-2" | "ap-southeast-3" | "ap-northeast-2" | "ap-northeast-3" | "ap-south-1" | "af-south-1";

/** An array of one or more data center locations where to run this check. */
export type Model214 = (Model213)[];

/** Alert settings. */
export type Model215 = {
  escalationType?: EscalationType;
  reminders?: AlertSettingsReminders;
  sslCertificates?: AlertSettingsSslCertificates;
  runBasedEscalation?: AlertSettingsRunBasedEscalation;
  timeBasedEscalation?: AlertSettingsTimeBasedEscalation;
  parallelRunFailureThreshold?: ParallelRunFailureThreshold;
};

/** The runtime version, i.e. fixed set of runtime dependencies, used to execute this check. */
export type Model216 = "2026.04" | "2025.04" | "2024.09" | "2024.02" | "2023.09" | "2023.02" | "2022.10";

/** List of alert channel subscriptions. */
export type Model217 = (Model40)[];

/** The strategy to determine how failed checks are retried. */
export type Model218 = {
  type: RetryStrategyType;
  /** The number of seconds to wait before the first retry attempt. */
  baseBackoffSeconds?: number;
  /** Whether retries should be run in the same region as the initial check run. */
  sameRegion?: boolean;
  /** The maximum number of attempts to retry the check. Not supported for SINGLE_RETRY */
  maxRetries?: number;
  /** The total amount of time to continue retrying the check. Not supported for SINGLE_RETRY */
  maxDurationSeconds?: number;
  onlyOn?: RetryOnlyOn;
};

export type Model219 = "GET";

/** Determines the request that the check is going to run. */
export type Model220 = {
  method?: Model219;
  url: string;
  followRedirects?: boolean;
  skipSSL?: boolean;
  ipFamily?: IpFamily;
  assertions?: UrlMonitorAssertionList;
};

export type CheckUrlUpdate = {
  /** The name of the check. */
  name?: string;
  /** Determines if the check is running or not. */
  activated?: boolean;
  /** Determines if any notifications will be send out when a check fails and/or recovers. */
  muted?: boolean;
  /** [Deprecated] Retry failed check runs. This property is deprecated, and `retryStrategy` can be used instead. */
  doubleCheck?: boolean;
  /** Allows to invert the behaviour of when a check is considered to fail. Allows for validating error status like 404. */
  shouldFail?: boolean;
  locations?: Model214;
  tags?: CheckTagList;
  alertSettings?: Model215;
  /** When true, the account level alert setting will be used, not the alert setting defined on this check. */
  useGlobalAlertSettings?: boolean;
  /** The id of the check group this check is part of. */
  groupId?: number;
  /** The position of this check in a check group. It determines in what order checks are run when a group is triggered from the API or from CI/CD. */
  groupOrder?: number;
  runtimeId?: Model216;
  alertChannelSubscriptions?: Model217;
  retryStrategy?: Model218;
  triggerIncident?: TriggerIncident;
  /** When true, the check will run in parallel in all selected locations. */
  runParallel?: boolean;
  /** A description of the check. */
  description?: string;
  request?: Model220;
  /** How often the check should run in minutes. */
  frequency?: 0 | 1 | 2 | 5 | 10 | 15 | 30 | 60 | 120 | 180 | 360 | 720 | 1440;
  /** Used for setting seconds for check frequencies under 1 minutes (only for API & TCP checks) and spreading checks over a time range for frequencies over 1 minute. This works as follows: Checks with a frequency of 0 can have a frequencyOffset of 10, 20 or 30 meaning they will run every 10, 20 or 30 seconds. Checks with a frequency lower than and equal to 60 can have a frequencyOffset between 1 and a max value based on the formula "Math.floor(frequency * 10)", i.e. for a check that runs every 5 minutes the max frequencyOffset is 50. Checks with a frequency higher than 60 can have a frequencyOffset between 1 and a max value based on the formula "Math.ceil(frequency / 60)", i.e. for a check that runs every 720 minutes, the max frequencyOffset is 12.  */
  frequencyOffset?: number;
  /** The response time in milliseconds where a check should be considered degraded. */
  degradedResponseTime?: number;
  /** The response time in milliseconds where a check should be considered failing. */
  maxResponseTime?: number;
  privateLocations?: PrivateLocations;
};

/** Determines whether to use the full screen or focus in the center. */
export type Width = "FULL" | "960PX";

/** A list of one or more tags that filter which checks to display on the dashboard. */
export type DashboardTagList = (string)[];

export type DashboardKey = {
  id: string;
  rawKey: string;
  /** The masked key value. */
  maskedKey: string;
  created_at: string;
  updated_at?: string;
};

/** Show key for private dashboard. */
export type Keys = (DashboardKey)[];

export type Dashboard = {
  /** A custom user domain, e.g. "status.example.com". See the docs on updating your DNS and SSL usage. */
  customDomain?: string;
  /** A subdomain name under "checklyhq.com". Needs to be unique across all users. */
  customUrl?: string;
  /** A URL pointing to an image file. */
  logo?: string;
  /** A URL pointing to an image file used as dashboard favicon. */
  favicon?: string;
  /** A URL link to redirect when dashboard logo is clicked on. */
  link?: string;
  /** A piece of text displayed below the header or title of your dashboard. */
  description?: string;
  width?: Width;
  /** How often to refresh the dashboard in seconds. */
  refreshRate?: 60 | 300 | 600;
  /** Determines of pagination is on or off. */
  paginate?: boolean;
  /** How often to trigger pagination in seconds. */
  paginationRate?: 30 | 60 | 300;
  /** Sort checks by status with failing checks first. */
  sortByStatus?: boolean;
  /** Number of checks displayed per page. */
  checksPerPage?: number;
  /** When to use AND operator for tags lookup. */
  useTagsAndOperator?: boolean;
  /** Show or hide the tags on the dashboard. */
  hideTags?: boolean;
  /** Enable or disable incidents on the dashboard. */
  enableIncidents?: boolean;
  /** Expand or collapse checks on the dashboard. */
  expandChecks?: boolean;
  tags?: DashboardTagList;
  /** Show or hide header and description on the dashboard. */
  showHeader?: boolean;
  /** Show or hide check run links on the dashboard. */
  showCheckRunLinks?: boolean;
  /** Show or hide group names on the dashboard. */
  showGroupNames?: boolean;
  /** Custom CSS to be applied to the dashboard. */
  customCSS?: string;
  /** Determines if the dashboard is public or private. */
  isPrivate?: boolean;
  /** Show or hide the P95 stats on the dashboard. */
  showP95?: boolean;
  /** Show or hide the P99 stats on the dashboard. */
  showP99?: boolean;
  keys?: Keys;
  id: number;
  dashboardId: string;
  created_at: string;
  header?: string;
};

export type DashboardsList = (Dashboard)[];

export type DashboardCreate = {
  /** A subdomain name under "checklyhq.com". Needs to be unique across all users. */
  customUrl?: string;
  /** A custom user domain, e.g. "status.example.com". See the docs on updating your DNS and SSL usage. */
  customDomain?: string;
  /** A URL pointing to an image file. */
  logo?: string;
  /** A URL pointing to an image file used as dashboard favicon. */
  favicon?: string;
  /** A URL link to redirect when dashboard logo is clicked on. */
  link?: string;
  /** A piece of text displayed at the top of your dashboard. */
  header: string;
  /** A piece of text displayed below the header or title of your dashboard. */
  description?: string;
  width?: Width;
  /** How often to refresh the dashboard in seconds. */
  refreshRate?: 60 | 300 | 600;
  /** Determines of pagination is on or off. */
  paginate?: boolean;
  /** How often to trigger pagination in seconds. */
  paginationRate?: 30 | 60 | 300;
  /** Sort checks by status with failing checks first. */
  sortByStatus?: boolean;
  /** Number of checks displayed per page. */
  checksPerPage?: number;
  /** When to use AND operator for tags lookup. */
  useTagsAndOperator?: boolean;
  /** Show or hide the tags on the dashboard. */
  hideTags?: boolean;
  /** Enable or disable incidents on the dashboard. */
  enableIncidents?: boolean;
  /** Expand or collapse checks on the dashboard. */
  expandChecks?: boolean;
  tags?: DashboardTagList;
  /** Show or hide header and description on the dashboard. */
  showHeader?: boolean;
  /** Show or hide check run links on the dashboard. */
  showCheckRunLinks?: boolean;
  /** Show or hide group names on the dashboard. */
  showGroupNames?: boolean;
  /** Custom CSS to be applied to the dashboard. */
  customCSS?: string;
  /** Determines if the dashboard is public or private. */
  isPrivate?: boolean;
  /** Show or hide the P95 stats on the dashboard. */
  showP95?: boolean;
  /** Show or hide the P99 stats on the dashboard. */
  showP99?: boolean;
  keys?: Keys;
};

export type Model227 = {
  /** A custom user domain, e.g. "status.example.com". See the docs on updating your DNS and SSL usage. */
  customDomain?: string;
  /** A subdomain name under "checklyhq.com". Needs to be unique across all users. */
  customUrl?: string;
  /** A URL pointing to an image file. */
  logo?: string;
  /** A URL pointing to an image file used as dashboard favicon. */
  favicon?: string;
  /** A URL link to redirect when dashboard logo is clicked on. */
  link?: string;
  /** A piece of text displayed below the header or title of your dashboard. */
  description?: string;
  width?: Width;
  /** How often to refresh the dashboard in seconds. */
  refreshRate?: 60 | 300 | 600;
  /** Determines of pagination is on or off. */
  paginate?: boolean;
  /** How often to trigger pagination in seconds. */
  paginationRate?: 30 | 60 | 300;
  /** Sort checks by status with failing checks first. */
  sortByStatus?: boolean;
  /** Number of checks displayed per page. */
  checksPerPage?: number;
  /** When to use AND operator for tags lookup. */
  useTagsAndOperator?: boolean;
  /** Show or hide the tags on the dashboard. */
  hideTags?: boolean;
  /** Enable or disable incidents on the dashboard. */
  enableIncidents?: boolean;
  /** Expand or collapse checks on the dashboard. */
  expandChecks?: boolean;
  tags?: DashboardTagList;
  /** Show or hide header and description on the dashboard. */
  showHeader?: boolean;
  /** Show or hide check run links on the dashboard. */
  showCheckRunLinks?: boolean;
  /** Show or hide group names on the dashboard. */
  showGroupNames?: boolean;
  /** Custom CSS to be applied to the dashboard. */
  customCSS?: string;
  /** Determines if the dashboard is public or private. */
  isPrivate?: boolean;
  /** Show or hide the P95 stats on the dashboard. */
  showP95?: boolean;
  /** Show or hide the P99 stats on the dashboard. */
  showP99?: boolean;
  keys?: Keys;
  /** A piece of text displayed at the top of your dashboard. */
  header?: string;
};

export type Model272 = "us-east-1" | "us-east-2" | "us-west-1" | "us-west-2" | "ca-central-1" | "sa-east-1" | "eu-west-1" | "eu-central-1" | "eu-west-2" | "eu-west-3" | "eu-north-1" | "eu-south-1" | "ap-southeast-1" | "ap-northeast-1" | "ap-east-1" | "ap-southeast-2" | "ap-southeast-3" | "ap-northeast-2" | "ap-northeast-3" | "ap-south-1" | "af-south-1";

/** An array of one or more data center locations where to run the checks. */
export type Model273 = (Model272)[];

/** The runtime version, i.e. fixed set of runtime dependencies, used to execute checks in this group. */
export type Model274 = "2026.04" | "2025.04" | "2024.09" | "2024.02" | "2023.09" | "2023.02" | "2022.10";

/** List of alert channel subscriptions. */
export type Model275 = (Model40)[];

/** An array of one or more private locations where to run the checks. */
export type Model276 = (string)[];

/** Determines what type of escalation to use */
export type AlertSettingsEscalationType = "RUN_BASED" | "TIME_BASED";

export type Model277 = {
  /** After how many failed consecutive check runs an alert notification should be send */
  failedRunThreshold?: 1 | 2 | 3 | 4 | 5;
};

export type Model278 = {
  /** After how many minutes after a check starts failing an alert should be send */
  minutesFailingThreshold?: 5 | 10 | 15 | 30;
};

export type Model279 = {
  /** How many reminders to send out after the initial alert notification */
  amount?: 0 | 1 | 2 | 3 | 4 | 5 | 100000;
  /** At what interval the reminders should be send */
  interval?: 1 | 2 | 3 | 4 | 5 | 10 | 15 | 30;
};

export type AlertSettingsParallelRunFailureThreshold = {
  /** Determines if parallel run threshold is enabled */
  enabled?: boolean;
  /** The percentage of parallel runs that should fail before an alert is triggered */
  percentage?: 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 | 100;
};

export type InternalAlertSettingsCreate = {
  escalationType?: AlertSettingsEscalationType;
  runBasedEscalation?: Model277;
  timeBasedEscalation?: Model278;
  reminders?: Model279;
  parallelRunFailureThreshold?: AlertSettingsParallelRunFailureThreshold;
};

export type CheckGroupCreateOrUpdateV2 = {
  /** The name of the check group. */
  name: string;
  /** Determines if the checks in the group are running or not. */
  activated?: boolean;
  /** Determines if any notifications will be send out when a check in this group fails and/or recovers. */
  muted?: boolean;
  tags?: CheckGroupTagList;
  locations?: Model273;
  /** Determines how many checks are invoked concurrently when triggering a check group from CI/CD or through the API. */
  concurrency?: number;
  apiCheckDefaults?: CheckGroupCreateApiCheckDefaults;
  browserCheckDefaults?: string;
  runtimeId?: Model274;
  environmentVariables?: EnvironmentVariables;
  alertChannelSubscriptions?: Model275;
  /** An ID reference to a snippet to use in the setup phase of an API check in this group. */
  setupSnippetId?: number;
  /** An ID reference to a snippet to use in the teardown phase of an API check in this group. */
  tearDownSnippetId?: number;
  /** A valid piece of Node.js code to run in the setup phase of an API check in this group. */
  localSetupScript?: string;
  /** A valid piece of Node.js code to run in the teardown phase of an API check in this group. */
  localTearDownScript?: string;
  privateLocations?: Model276;
  /** When true, the checks in the group will run in parallel in all selected locations. */
  runParallel?: boolean;
  alertSettings?: InternalAlertSettingsCreate;
  retryStrategy?: GroupRetryStrategy;
  /** When true, the checks in the group will use the alert settings that are configured on the account */
  useGlobalAlertSettings?: boolean;
  doubleCheck?: boolean;
};

export type Entries = (CheckResult)[];

export type CheckResultListV2 = {
  length: number;
  entries?: Entries;
  nextId?: string;
};
