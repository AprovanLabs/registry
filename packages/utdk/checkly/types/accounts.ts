import type { Account, AccountList, Entitlements2 } from "./schemas.js";

export type AccountsOperations = {
  /**
   * List account details based on supplied API key.
   */
  list: (input?: {
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  } | { headers?: { "x-checkly-account"?: string } }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<AccountList>;

  /**
   * Get details from the current account.
   */
  listMe: (input?: {
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  } | { headers?: { "x-checkly-account"?: string } }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<Account>;

  /**
   * Fetch the entitlements for the account, including feature access and limits based on the current plan.
   */
  listMeEntitlements: (input?: {
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  } | { headers?: { "x-checkly-account"?: string } }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<Entitlements2>;

  /**
   * List current account members and pending invites
   */
  listMeMembers: () => Promise<unknown>;

  /**
   * Get details from a specific account.
   */
  get: (input: {
    accountId: string;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<Account>;

  /**
   * Fetch the entitlements for the account, including feature access and limits based on the current plan.
   */
  listEntitlements: (input: {
    accountId: string;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<Entitlements2>;

  /**
   * List account members and pending invites
   */
  listMembers: (input: {
    accountId: string;
  }) => Promise<unknown>;
};
