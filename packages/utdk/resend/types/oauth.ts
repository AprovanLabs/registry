import type { ListOAuthGrantsResponse, RevokeOAuthGrantResponse } from "./schemas.js";

export type OauthOperations = {
  /**
   * Retrieve a list of OAuth grants
   */
  listGrants: (input: {
    /** Number of items to return. */
    limit?: number;
    /** Return items after this cursor. */
    after?: string;
    /** Return items before this cursor. */
    before?: string;
  }) => Promise<ListOAuthGrantsResponse>;

  /**
   * Revoke an OAuth grant
   */
  revokeGrant: (input: {
    /** The OAuth grant ID. */
    oauth_grant_id: string;
  }) => Promise<RevokeOAuthGrantResponse>;
};
