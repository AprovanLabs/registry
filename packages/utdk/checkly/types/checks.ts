import type { AlertSettings2, Check, CheckAlertChannelSubscriptionList, CheckAlertChannels, CheckAlertSettings, CheckApi, CheckBrowser, CheckDependencyList, CheckEnvironmentVariableList, CheckHeartbeat, CheckList, CheckMultiStep, CheckRequest, CheckTagList, CheckTcp, CheckUrl, DnsMonitorRequest, GroupRetryStrategy, Heartbeat, IcmpMonitorRequest, Model100, Model101, Model108, Model109, Model110, Model111, Model112, Model113, Model115, Model116, Model117, Model120, Model121, Model122, Model123, Model125, Model126, Model127, Model128, Model132, Model133, Model134, Model135, Model136, Model137, Model140, Model141, Model143, Model144, Model145, Model153, Model154, Model155, Model156, Model157, Model158, Model160, Model161, Model162, Model163, Model164, Model165, Model172, Model173, Model174, Model175, Model176, Model177, Model178, Model179, Model181, Model182, Model183, Model186, Model194, Model195, Model196, Model197, Model198, Model200, Model202, Model203, Model204, Model214, Model215, Model216, Model217, Model218, Model220, Model74, Model75, Model76, Model90, Model91, Model92, Model93, Model96, Model98, Model99, MonitorDns, MonitorIcmp, PrivateLocations, Request2, RetryStrategy, TriggerIncident, UrlMonitorRequest } from "./schemas.js";

export type ChecksOperations = {
  /**
   * Lists all current checks in your account.
   */
  list: (input: {
    /** Limit the number of results */
    limit?: number;
    /** Page number */
    page?: number;
    /** Filters the results by a string contained in the URL of an API check, for instance a domain like "www.myapp.com". Only returns API checks. */
    apiCheckUrlFilterPattern?: string;
    /** Filters checks by tags. Returns checks that have at least one of the specified tags. */
    tag?: (string)[];
    /** Filters checks by type. Returns checks that match the specified type. */
    checkType?: "AGENTIC" | "API" | "BROWSER" | "HEARTBEAT" | "ICMP" | "MULTI_STEP" | "TCP" | "PLAYWRIGHT" | "URL" | "DNS";
    /** Filters checks by name using a case-insensitive partial match. */
    search?: string;
    /** Filters checks by current status. */
    status?: "passing" | "failing" | "degraded";
    /** Checks that belong to a group are returned with group settings applied. */
    applyGroupSettings?: boolean;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<CheckList>;

  /**
   * Creates a new API check. Will return a `402` when you are over the limit of your plan.     When using the `globalAlertSetting`, the `alertSetting` can be `null`
   */
  create: (input: {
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
    /** Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created. */
    autoAssignAlerts?: boolean;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<CheckApi>;

  /**
   * Updates an API check.
   */
  replace: (input: {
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
    id: string;
    /** Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created. */
    autoAssignAlerts?: boolean;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<CheckApi>;

  /**
   * Creates a new browser check. Will return a `402` when you are over the limit of your plan.     When using the `globalAlertSetting`, the `alertSetting` can be `null`
   */
  createBrowser: (input: {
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
    /** Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created. */
    autoAssignAlerts?: boolean;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<CheckBrowser>;

  /**
   * Updates a browser check.
   */
  replaceBrowser: (input: {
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
    id: string;
    /** Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created. */
    autoAssignAlerts?: boolean;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<CheckBrowser>;

  /**
   * Creates a new DNS monitor. Will return a `402` when you are over the limit of your plan.     When using the `globalAlertSetting`, the `alertSetting` can be `null`
   */
  createDns: (input: {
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
    /** Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created. */
    autoAssignAlerts?: boolean;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<MonitorDns>;

  /**
   * Updates an DNS monitor.
   */
  replaceDns: (input: {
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
    pathId: string;
    /** Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created. */
    autoAssignAlerts?: boolean;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { params: { id: string }; headers?: { "x-checkly-account"?: string } }) => Promise<MonitorDns>;

  /**
   * Creates a new Heartbeat check. Will return a `402` when you are over the limit of your plan.     When using the `globalAlertSetting`, the `alertSetting` can be `null`
   */
  createHeartbeat: (input: {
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
    /** Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created. */
    autoAssignAlerts?: boolean;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<CheckHeartbeat>;

  /**
   * Updates a Heartbeat check.
   */
  replaceHeartbeat: (input: {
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
    id: string;
    /** Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created. */
    autoAssignAlerts?: boolean;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<CheckHeartbeat>;

  /**
   * Get heartbeat availability.
   */
  listHeartbeatsAvailability: (input: {
    checkId: string;
    startTime?: string;
    endTime?: string;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<Model137>;

  /**
   * Get all events from a heartbeat.
   */
  listHeartbeatsEvents: (input: {
    checkId: string;
    startTime?: string;
    endTime?: string;
    limit?: number;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<Model140>;

  /**
   * Get a specific event by its id.
   */
  getHeartbeatsEvents: (input: {
    checkId: string;
    id: string;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<Model141>;

  /**
   * Creates a new ICMP monitor. Will return a `402` when you are over the limit of your plan.     When using the `globalAlertSetting`, the `alertSetting` can be `null`
   */
  createIcmp: (input: {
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
    /** Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created. */
    autoAssignAlerts?: boolean;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<MonitorIcmp>;

  /**
   * Updates an ICMP monitor.
   */
  replaceIcmp: (input: {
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
    id: string;
    /** Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created. */
    autoAssignAlerts?: boolean;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<MonitorIcmp>;

  /**
   * Creates a new Multi-Step check. Will return a `402` when you are over the limit of your plan.     When using the `globalAlertSetting`, the `alertSetting` can be `null`
   */
  createMultistep: (input: {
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
    /** Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created. */
    autoAssignAlerts?: boolean;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<CheckMultiStep>;

  /**
   * Updates a Multi-Step check.
   */
  replaceMultistep: (input: {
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
    id: string;
    /** Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created. */
    autoAssignAlerts?: boolean;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<CheckMultiStep>;

  /**
   * Creates a new TCP check. Will return a `402` when you are over the limit of your plan.     When using the `globalAlertSetting`, the `alertSetting` can be `null`
   */
  createTcp: (input: {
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
    /** Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created. */
    autoAssignAlerts?: boolean;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<CheckTcp>;

  /**
   * Updates an TCP check.
   */
  replaceTcp: (input: {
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
    id: string;
    /** Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created. */
    autoAssignAlerts?: boolean;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<CheckTcp>;

  /**
   * Creates a new URL monitor. Will return a `402` when you are over the limit of your plan.     When using the `globalAlertSetting`, the `alertSetting` can be `null`
   */
  createUrl: (input: {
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
    /** Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created. */
    autoAssignAlerts?: boolean;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<CheckUrl>;

  /**
   * Updates an URL monitor.
   */
  replaceUrl: (input: {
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
    id: string;
    /** Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created. */
    autoAssignAlerts?: boolean;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<CheckUrl>;

  /**
   * Show details of a specific API or browser check
   */
  get: (input: {
    id: string;
    /** Include check dependencies in the response */
    includeDependencies?: boolean;
    /** Checks that belong to a group are returned with group settings applied. */
    applyGroupSettings?: boolean;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<Check>;

  /**
   * Permanently removes a API or browser check and all its related status and results data.
   */
  delete: (input: {
    id: string;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<undefined>;
};
