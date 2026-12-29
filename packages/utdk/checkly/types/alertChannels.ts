import type { AlertChanelSubscription, AlertChanelSubscriptionList, AlertChannel, AlertChannelCreateConfig, AlertChannelList, Model6 } from "./schemas.js";

export type AlertChannelsOperations = {
  /**
   * Lists all configured alert channels and their subscribed checks.
   */
  list: (input: {
    /** Limit the number of results */
    limit?: number;
    /** Page number */
    page?: number;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<AlertChannelList>;

  /**
   * Creates a new alert channel
   */
  create: (input: {
    subscriptions?: AlertChanelSubscriptionList;
    type: Model6;
    config: AlertChannelCreateConfig;
    sendRecovery?: boolean;
    sendFailure?: boolean;
    sendDegraded?: boolean;
    /** Determines if an alert should be sent for expiring SSL certificates. */
    sslExpiry?: boolean;
    /** At what moment in time to start alerting on SSL certificates. */
    sslExpiryThreshold?: number;
    /** Automatically subscribe newly created checks to this alert channel. */
    autoSubscribe?: boolean;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<AlertChannel>;

  /**
   * Show details of a specific alert channel.
   */
  get: (input: {
    id: number;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<AlertChannel>;

  /**
   * Update an alert channel
   */
  replace: (input: {
    subscriptions?: AlertChanelSubscriptionList;
    type: Model6;
    config: AlertChannelCreateConfig;
    sendRecovery?: boolean;
    sendFailure?: boolean;
    sendDegraded?: boolean;
    /** Determines if an alert should be sent for expiring SSL certificates. */
    sslExpiry?: boolean;
    /** At what moment in time to start alerting on SSL certificates. */
    sslExpiryThreshold?: number;
    /** Automatically subscribe newly created checks to this alert channel. */
    autoSubscribe?: boolean;
    id: number;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<AlertChannel>;

  /**
   * Permanently removes an alert channel
   */
  delete: (input: {
    id: number;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<undefined>;

  /**
   * Update the subscriptions of an alert channel. Use this to add a check to an alert channel so failure and recovery alerts are send out for that check. Note: when passing the subscription object, you can only specify a "checkId" or a "groupId, not both.
   */
  setSubscriptions: (input: {
    /** You can either pass a checkId or a groupId, but not both. */
    checkId?: string;
    /** You can either pass a checkId or a groupId, but not both. */
    groupId?: number;
    activated: boolean;
    id: number;
    /** Your Checkly account ID, you can find it at https://app.checklyhq.com/settings/account/general */
    "x-checkly-account"?: string;
  }, options?: { headers?: { "x-checkly-account"?: string } }) => Promise<AlertChanelSubscription>;
};
