import type { PosStringOrNumber, TrelloId } from "./schemas.js";

export type ChecklistsOperations = {
  /**
   * Create a Checklist
   */
  create: (input: {
    idCard: TrelloId;
    /** The name of the checklist. Should be a string of length 1 to 16384. */
    name?: string;
    pos?: PosStringOrNumber;
    idChecklistSource?: TrelloId;
  }) => Promise<undefined>;

  /**
   * Get a Checklist
   */
  get: (input: {
    id: TrelloId;
    /** Valid values: `all`, `closed`, `none`, `open`, `visible`. Cards is a nested resource. The additional query params available are documented at [Cards Nested Resource](/cloud/trello/guides/rest-api/nested-resources/#cards-nested-resource). */
    cards?: "all" | "closed" | "none" | "open" | "visible";
    /** The check items on the list to return. One of: `all`, `none`. */
    checkItems?: "all" | "none";
    /** The fields on the checkItem to return if checkItems are being returned. `all` or a comma-separated list of: `name`, `nameData`, `pos`, `state`, `type`, `due`, `dueReminder`, `idMember` */
    checkItem_fields?: "all" | "name" | "nameData" | "pos" | "state" | "type" | "due" | "dueReminder" | "idMember";
    /** `all` or a comma-separated list of checklist [fields](/cloud/trello/guides/rest-api/object-definitions/) */
    fields?: string;
  }) => Promise<undefined>;

  /**
   * Update an existing checklist.
   */
  replace: (input: {
    id: TrelloId;
    /** Name of the new checklist being created. Should be length of 1 to 16384. */
    name?: string;
    pos?: PosStringOrNumber;
  }) => Promise<undefined>;

  /**
   * Delete a checklist
   */
  delete: (input: {
    id: TrelloId;
  }) => Promise<undefined>;
};
