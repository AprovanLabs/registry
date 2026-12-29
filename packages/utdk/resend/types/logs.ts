import type { ListLogsResponse, Log } from "./schemas.js";

export type LogsOperations = {
  /**
   * Retrieve a list of logs
   */
  list: (input: {
    /** Number of items to return. */
    limit?: number;
    /** Return items after this cursor. */
    after?: string;
    /** Return items before this cursor. */
    before?: string;
  }) => Promise<ListLogsResponse>;

  /**
   * Retrieve a single log
   */
  get: (input: {
    /** The ID of the log. */
    log_id: string;
  }) => Promise<Log>;
};
