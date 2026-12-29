import type { LicensesMessage } from "./schemas.js";

export type LicensesOperations = {
  /**
   * Returns a list of licenses.
   */
  list: (input: {
    /** Query certain fields. See <a href='#queries'>Queries</a>. */
    query?: string;
    /** Page through large result sets. See <a href='#cursors'>Retrieving large results sets</a> */
    cursor?: string;
    /** The number of rows per page of results */
    rows?: number;
    /** The email address to identify yourself and access the 'polite pool' */
    mailto?: string;
    /** The number of rows to skip before returning. See <a href='#cursors'>Retrieving large results sets</a>. */
    offset?: number;
  }) => Promise<LicensesMessage>;
};
