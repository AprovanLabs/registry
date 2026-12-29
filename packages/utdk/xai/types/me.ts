import type { GetMeResponse } from "./schemas.js";

export type MeOperations = {
  /**
   * Get information about the currently authenticated caller. Works with both API keys and OAuth tokens. Returns identity, team, and ZDR status.
   */
  list: () => Promise<GetMeResponse>;
};
