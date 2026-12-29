import type { BatchAddSuppressionsResponseSuccess, BatchRemoveSuppressionsResponseSuccess, CreateSuppressionResponseSuccess, GetSuppressionResponseSuccess, ListSuppressionsResponseSuccess, RemoveSuppressionResponseSuccess } from "./schemas.js";

export type SuppressionsOperations = {
  /**
   * Retrieve a list of suppressions
   */
  list: (input: {
    /** Filter suppressions by origin. */
    origin?: "bounce" | "complaint" | "manual";
    /** Number of items to return. */
    limit?: number;
    /** Return items after this cursor. */
    after?: string;
    /** Return items before this cursor. */
    before?: string;
  }) => Promise<ListSuppressionsResponseSuccess>;

  /**
   * Create a suppression
   */
  add: (input: {
    /** Email address to suppress. */
    email: string;
  }) => Promise<CreateSuppressionResponseSuccess>;

  /**
   * Add up to 100 suppressions at once
   */
  batchAdd: (input: {
    /** Email addresses to suppress. */
    emails: (string)[];
  }) => Promise<BatchAddSuppressionsResponseSuccess>;

  /**
   * Remove up to 100 suppressions at once
   */
  batchRemove: (input: {
    /** Email addresses to remove from the suppression list. */
    emails?: (string)[];
    /** Suppression IDs to remove from the suppression list. */
    ids?: (string)[];
  }) => Promise<BatchRemoveSuppressionsResponseSuccess>;

  /**
   * Retrieve a single suppression by ID or email
   */
  get: (input: {
    /** The Suppression ID or email address. */
    suppression: string;
  }) => Promise<GetSuppressionResponseSuccess>;

  /**
   * Remove a single suppression by ID or email
   */
  remove: (input: {
    /** The Suppression ID or email address. */
    suppression: string;
  }) => Promise<RemoveSuppressionResponseSuccess>;
};
