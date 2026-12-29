import type { GetUsageResponseSuccess } from "./schemas.js";

export type UsageOperations = {
  /**
   * Retrieve your account's current usage and plan limits.
   */
  get: () => Promise<GetUsageResponseSuccess>;
};
