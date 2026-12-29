import type { AccountsOperations } from "./accounts.js";
import type { AlertChannelsOperations } from "./alertChannels.js";
import type { CheckGroupsOperations } from "./checkGroups.js";
import type { CheckResultsOperations } from "./checkResults.js";
import type { CheckStatusesOperations } from "./checkStatuses.js";
import type { ChecksOperations } from "./checks.js";
import type { DashboardsOperations } from "./dashboards.js";

export type ChecklyClient = {
  accounts: AccountsOperations;
  alertChannels: AlertChannelsOperations;
  checkGroups: CheckGroupsOperations;
  checkResults: CheckResultsOperations;
  checkStatuses: CheckStatusesOperations;
  checks: ChecksOperations;
  dashboards: DashboardsOperations;
};

export * from "./accounts.js";
export * from "./alertChannels.js";
export * from "./checkGroups.js";
export * from "./checkResults.js";
export * from "./checkStatuses.js";
export * from "./checks.js";
export * from "./dashboards.js";
export * from "./schemas.js";
