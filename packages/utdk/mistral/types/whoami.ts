import type { WhoamiResponse } from "./schemas.js";

export type WhoamiOperations = {
  /**
   * Return the authenticated caller's identity.  Principal-agnostic: resolves both users and service accounts.
   */
  list: () => Promise<WhoamiResponse>;
};
