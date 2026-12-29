import type { ListSecurityCheckFindingsResponse, ListSecurityChecksResponse, RecheckSecurityChecksResponse, SecurityCheck } from "./schemas.js";

export type SecurityChecksOperations = {
  /**
   * Returns all of your team's security checks, with each check's status and number of findings. The list is never paginated. Needs a full access API key.
   */
  list: () => Promise<ListSecurityChecksResponse>;

  /**
   * Runs every security check again, in the background. Results are usually ready within a minute: poll `GET /security-checks` until every check's `updated_at` changes. If a recheck was requested or finished in the last 15 seconds, no new run starts. If a run is already queued, the request joins it. Needs a full access API key.
   */
  recheck: () => Promise<RecheckSecurityChecksResponse>;

  /**
   * Needs a full access API key.
   */
  get: (input: {
    /** The security check ID: `team.mfa_required`, `team.owner_ratio`, `members.mfa_enabled`, `members.recently_signed_in`, `api_keys.least_privilege`, `api_keys.recently_used`, `oauth_grants.recently_used` or `sdks.up_to_date`. An unknown ID returns a 404. */
    security_check_id: string;
  }) => Promise<SecurityCheck>;

  /**
   * Returns the API keys, apps, or client versions that the check flags. The list stops at 250 findings and is never paginated. `finding_count` on the check is the full number. Needs a full access API key.
   */
  listFindings: (input: {
    /** The security check ID. */
    security_check_id: string;
  }) => Promise<ListSecurityCheckFindingsResponse>;
};
