import type { TrelloId } from "./schemas.js";

export type ActionsOperations = {
  /**
   * Get an Action  *Note: An action can live on a board or a workspace, so accessing it needs `read:board:trello` or `read:organization:trello`.* 
   */
  get: (input: {
    id: TrelloId;
    display?: boolean;
    entities?: boolean;
    /** `all` or a comma-separated list of action [fields](/cloud/trello/guides/rest-api/object-definitions/#action-object) */
    fields?: string;
    member?: boolean;
    /** `all` or a comma-separated list of member [fields](/cloud/trello/guides/rest-api/object-definitions/) */
    member_fields?: string;
    /** Whether to include the member object for the creator of the action */
    memberCreator?: boolean;
    /** `all` or a comma-separated list of member [fields](/cloud/trello/guides/rest-api/object-definitions/) */
    memberCreator_fields?: string;
  }) => Promise<undefined>;
};
