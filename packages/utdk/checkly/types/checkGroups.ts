import type { CheckGroup, CheckGroupCheck, CheckGroupCreateApiCheckDefaults, CheckGroupList, CheckGroupTagList, EnvironmentVariables, GroupRetryStrategy, InternalAlertSettingsCreate, Model273, Model274, Model275, Model276, Model53 } from "./schemas.js";

export type CheckGroupsOperations = {
  /**
   * Lists all current check groups in your account. The "checks" property is an array of check UUID's for convenient referencing. It is read only and you cannot use it to add checks to a group.
   */
  list: (input: {
    /** Limit the number of results */
    limit?: number;
    /** Page number */
    page?: number;
    /** Filters check groups by tags. Returns check groups that have at least one of the specified tags. */
    tag?: (string)[];
    /** Filters check groups by exact name match. Accepts one or more names and returns groups that match any of the specified names. */
    name?: (string)[];
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<CheckGroupList>;

  /**
   * Show details of one check in a specific check group with the group settings applied.
   */
  getChecks: (input: {
    groupId: number;
    checkId: string;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<CheckGroupCheck>;

  /**
   * Show details of a specific check group
   */
  get: (input: {
    id: number;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<CheckGroup>;

  /**
   * Permanently removes a check group and every check in it. To keep the checks, move them out of the group first.
   */
  delete: (input: {
    id: number;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<undefined>;

  /**
   * Lists all checks in a specific check group with the group settings applied.
   */
  listChecks: (input: {
    id: number;
    /** Limit the number of results */
    limit?: number;
    /** Page number */
    page?: number;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<Model53>;

  /**
   * Creates a new check group. You can add checks to the group by setting the "groupId" property of individual checks.
   */
  create: (input: {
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
    /** Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created. */
    autoAssignAlerts?: boolean;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<CheckGroup>;

  /**
   * Updates a check group.
   */
  replace: (input: {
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
    id: number;
    /** Determines whether a new check will automatically be added as a subscriber to all existing alert channels when it gets created. */
    autoAssignAlerts?: boolean;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<CheckGroup>;
};
