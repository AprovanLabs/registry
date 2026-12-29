import type { ApiKey } from "./schemas.js";

export type ApiKeyOperations = {
  /**
   * Get information about an API key, including name, status, permissions and users who created or modified this key.
   */
  list: () => Promise<ApiKey>;
};
