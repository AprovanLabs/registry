import type { CheckResult, CheckResultListV2 } from "./schemas.js";

export type CheckResultsOperations = {
  /**
   * Show details of a specific check result.
   */
  get: (input: {
    checkId: string;
    checkResultId: string;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<CheckResult>;

  /**
   * Lists the full, raw check results for a specific check. We keep raw results for 30 days. After 30 days they are erased. However, we keep the rolled up results for an indefinite period.<br><br>You can filter by check type and result type to narrow down the list. Use the `to` and `from` parameters to specify a date range (UNIX timestamp in seconds). Depending on the check type, some fields might be null.<br><br><b>Rate-limiting is applied to this endpoint, you can send 5 requests / 10 seconds at most.<b>
   */
  get2: (input: {
    checkId: string;
    /** Limit the number of results to fetch (default 10) */
    limit?: number;
    /** Cursor parameter to fetch the next page of results. The "nextId" parameter is returned in the response of the previous request. If a response includes a "nextId" parameter set to "null", there are no more results to fetch. */
    nextId?: string;
    /** Select records up from this UNIX timestamp (>= date). */
    from?: string;
    /** Optional. Select records up to this UNIX timestamp (< date). */
    to?: string;
    /** Provide a data center location, e.g. "eu-west-1" to filter by location */
    location?: "us-east-1" | "us-east-2" | "us-west-1" | "us-west-2" | "ca-central-1" | "sa-east-1" | "eu-west-1" | "eu-central-1" | "eu-west-2" | "eu-west-3" | "eu-north-1" | "eu-south-1" | "me-south-1" | "ap-southeast-1" | "ap-northeast-1" | "ap-east-1" | "ap-southeast-2" | "ap-southeast-3" | "ap-northeast-2" | "ap-northeast-3" | "ap-south-1" | "af-south-1";
    /** The type of the check */
    checkType?: "AGENTIC" | "API" | "BROWSER" | "HEARTBEAT" | "ICMP" | "MULTI_STEP" | "TCP" | "PLAYWRIGHT" | "URL" | "DNS";
    /** Check result has one or more failures */
    hasFailures?: boolean;
    /** The check result type (FINAL,ATTEMPT,ALL) */
    resultType?: "FINAL" | "ATTEMPT" | "ALL";
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<CheckResultListV2>;
};
