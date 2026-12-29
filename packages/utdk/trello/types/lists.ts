import type { Card, TrelloId } from "./schemas.js";

export type ListsOperations = {
  /**
   * Get information about a List
   */
  get: (input: {
    /** The ID of the list */
    id: string;
    /** `all` or a comma separated list of List field names. */
    fields?: string;
  }) => Promise<undefined>;

  /**
   * Update the properties of a List
   */
  replace: (input: {
    /** The ID of the list */
    id: string;
    /** New name for the list */
    name?: string;
    /** Whether the list should be closed (archived) */
    closed?: boolean;
    idBoard?: TrelloId;
    /** New position for the list: `top`, `bottom`, or a positive floating point number */
    pos?: number | "top" | "bottom";
    /** Whether the active member is subscribed to this list */
    subscribed?: boolean;
  }) => Promise<undefined>;

  /**
   * Create a new List on a Board
   */
  create: (input: {
    /** Name for the list */
    name: string;
    idBoard: TrelloId;
    idListSource?: TrelloId;
    /** Position of the list. `top`, `bottom`, or a positive floating point number */
    pos?: number | "top" | "bottom";
  }) => Promise<undefined>;

  /**
   * Get the Actions on a List
   */
  listActions: (input: {
    /** The ID of the list */
    id: string;
    /** A comma-separated list of [action types](https://developer.atlassian.com/cloud/trello/guides/rest-api/action-types/). */
    filter?: string;
  }) => Promise<undefined>;

  /**
   * List the cards in a list
   */
  listCards: (input: {
    id: TrelloId;
  }) => Promise<(Card)[]>;
};
