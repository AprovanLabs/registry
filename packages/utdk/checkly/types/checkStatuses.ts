import type { CheckStatus, CheckStatusList } from "./schemas.js";

export type CheckStatusesOperations = {
  /**
   * Shows the current status information for all checks in your account. The check status records are continuously updated as new check results come in. Without `page` and `limit` the response holds every check that has a status, in no fixed order. With either of them it holds that page, ordered by when each check was created: `page` counts from 1, `limit` is the page size (25 when only `page` is sent).
   */
  list: (input?: {
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  } | { headers?: { "x-checkly-account"?: string } }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<CheckStatusList>;

  /**
   * Show the current status information for a specific check.
   */
  get: (input: {
    checkId: string;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<CheckStatus>;
};
