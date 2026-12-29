import type { TrelloId, Webhook } from "./schemas.js";

export type WebhooksOperations = {
  /**
   * Get a webhook by ID. You must use the token query parameter and pass in the token the webhook was created under, or else you will encounter a 'webhook does not belong to token' error.
   */
  get: (input: {
    id: TrelloId;
  }) => Promise<Webhook>;

  /**
   * Update a webhook by ID.
   */
  replace: (input: {
    id: TrelloId;
    /** A string with a length from `0` to `16384`. */
    description?: string;
    /** A valid URL that is reachable with a `HEAD` and `POST` request. */
    callbackURL?: string;
    idModel?: TrelloId;
    /** Determines whether the webhook is active and sending `POST` requests. */
    active?: boolean;
  }) => Promise<Webhook>;

  /**
   * Delete a webhook by ID.
   */
  delete: (input: {
    id: TrelloId;
  }) => Promise<undefined>;
};
