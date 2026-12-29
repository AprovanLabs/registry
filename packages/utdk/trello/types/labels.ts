import type { Color, TrelloId } from "./schemas.js";

export type LabelsOperations = {
  /**
   * Get information about a single Label.
   */
  get: (input: {
    id: TrelloId;
    /** all or a comma-separated list of [fields](/cloud/trello/guides/rest-api/object-definitions/) */
    fields?: string;
  }) => Promise<undefined>;

  /**
   * Update a label by ID.
   */
  replace: (input: {
    id: TrelloId;
    /** The new name for the label */
    name?: string;
    color?: Color;
  }) => Promise<undefined>;

  /**
   * Delete a label by ID.
   */
  delete: (input: {
    id: TrelloId;
  }) => Promise<undefined>;

  /**
   * Create a new Label on a Board.
   */
  create: (input: {
    /** Name for the label */
    name: string;
    color: Color;
    /** The ID of the Board to create the Label on. */
    idBoard: string;
  }) => Promise<undefined>;
};
