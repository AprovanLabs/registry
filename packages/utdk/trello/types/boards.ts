import type { Action, Board, Label, MemberFields, Memberships, TrelloId, TrelloList, ViewFilter } from "./schemas.js";

export type BoardsOperations = {
  /**
   * Get information about the memberships users have to the board.
   */
  listMemberships: (input: {
    id: TrelloId;
    /** One of `admins`, `all`, `none`, `normal` */
    filter?: "admins" | "all" | "none" | "normal";
    /** Works for premium organizations only. */
    activity?: boolean;
    /** Shows the type of member to the org the user is. For instance, an org admin will have a `orgMemberType` of `admin`. */
    orgMemberType?: boolean;
    /** Determines whether to include a [nested member object](/cloud/trello/guides/rest-api/nested-resources/). */
    member?: boolean;
    member_fields?: MemberFields;
  }) => Promise<Memberships>;

  /**
   * Request a single board.
   */
  get: (input: {
    id: TrelloId;
    /** This is a nested resource. Read more about actions as nested resources [here](/cloud/trello/guides/rest-api/nested-resources/). */
    actions?: string;
    /** Valid values are one of: `mine` or `none`. */
    boardStars?: string;
    /** This is a nested resource. Read more about cards as nested resources [here](/cloud/trello/guides/rest-api/nested-resources/). */
    cards?: string;
    /** Use with the `cards` param to include card pluginData with the response */
    card_pluginData?: boolean;
    /** This is a nested resource. Read more about checklists as nested resources [here](/cloud/trello/guides/rest-api/nested-resources/). */
    checklists?: string;
    /** This is a nested resource. Read more about custom fields as nested resources [here](#custom-fields-nested-resource). */
    customFields?: boolean;
    /** The fields of the board to be included in the response. Valid values: all or a comma-separated list of: closed, dateLastActivity, dateLastView, desc, descData, idMemberCreator, idOrganization, invitations, invited, labelNames, memberships, name, pinned, powerUps, prefs, shortLink, shortUrl, starred, subscribed, url */
    fields?: string;
    /** This is a nested resource. Read more about labels as nested resources [here](/cloud/trello/guides/rest-api/nested-resources/). */
    labels?: string;
    /** This is a nested resource. Read more about lists as nested resources [here](/cloud/trello/guides/rest-api/nested-resources/). */
    lists?: string;
    /** This is a nested resource. Read more about members as nested resources [here](/cloud/trello/guides/rest-api/nested-resources/). */
    members?: string;
    /** This is a nested resource. Read more about memberships as nested resources [here](/cloud/trello/guides/rest-api/nested-resources/). */
    memberships?: string;
    /** Determines whether the pluginData for this board should be returned. Valid values: true or false. */
    pluginData?: boolean;
    /** This is a nested resource. Read more about organizations as nested resources [here](/cloud/trello/guides/rest-api/nested-resources/). */
    organization?: boolean;
    /** Use with the `organization` param to include organization pluginData with the response */
    organization_pluginData?: boolean;
    myPrefs?: boolean;
    /** Also known as collections, tags, refer to the collection(s) that a Board belongs to. */
    tags?: boolean;
  }) => Promise<Board>;

  /**
   * Update an existing board by id
   */
  replace: (input: {
    id: TrelloId;
    /** The new name for the board. 1 to 16384 characters long. */
    name?: string;
    /** A new description for the board, 0 to 16384 characters long */
    desc?: string;
    /** Whether the board is closed */
    closed?: boolean;
    subscribed?: TrelloId;
    /** The id of the Workspace the board should be moved to */
    idOrganization?: string;
    /** One of: org, private, public */
    "prefs/permissionLevel"?: string;
    /** Whether Workspace members can join the board themselves */
    "prefs/selfJoin"?: boolean;
    /** Whether card covers should be displayed on this board */
    "prefs/cardCovers"?: boolean;
    /** Determines whether the Voting Power-Up should hide who voted on cards or not. */
    "prefs/hideVotes"?: boolean;
    /** Who can invite people to this board. One of: admins, members */
    "prefs/invitations"?: string;
    /** Who can vote on this board. One of disabled, members, observers, org, public */
    "prefs/voting"?: string;
    /** Who can comment on cards on this board. One of: disabled, members, observers, org, public */
    "prefs/comments"?: string;
    /** The id of a custom background or one of: blue, orange, green, red, purple, pink, lime, sky, grey */
    "prefs/background"?: string;
    /** One of: pirate, regular */
    "prefs/cardAging"?: string;
    /** Determines whether the calendar feed is enabled or not. */
    "prefs/calendarFeedEnabled"?: boolean;
  }) => Promise<undefined>;

  /**
   * Delete a board.
   */
  delete: (input: {
    /** The id of the board to delete */
    id: string;
  }) => Promise<undefined>;

  /**
   * Get all of the actions of a Board. See [Nested Resources](/cloud/trello/guides/rest-api/nested-resources/) for more information.
   */
  listActions: (input: {
    boardId: string;
    fields?: Action;
    /** A comma-separated list of [action types](/cloud/trello/guides/rest-api/action-types/). */
    filter?: string;
    /** The format of the returned Actions. Either list or count. */
    format?: string;
    /** A comma-separated list of idModels. Only actions related to these models will be returned. */
    idModels?: string;
    /** The limit of the number of responses, between 0 and 1000. */
    limit?: number;
    /** Whether to return the member object for each action. */
    member?: boolean;
    /** The fields of the [member](/cloud/trello/guides/rest-api/object-definitions/#member-object) to return. */
    member_fields?: string;
    /** Whether to return the memberCreator object for each action. */
    memberCreator?: boolean;
    /** The fields of the [member](/cloud/trello/guides/rest-api/object-definitions/#member-object) creator to return */
    memberCreator_fields?: string;
    /** The page of results for actions. */
    page?: number;
    /** Whether to show reactions on comments or not. */
    reactions?: boolean;
    /** A date string in the form of YYYY-MM-DDThh:mm:ssZ or a mongo object ID. Only objects created before this date will be returned. */
    before?: string;
    /** A date string in the form of YYYY-MM-DDThh:mm:ssZ or a mongo object ID. Only objects created since this date will be returned. */
    since?: string;
  }) => Promise<undefined>;

  /**
   * Get all of the checklists on a Board.
   */
  listChecklists: (input: {
    /** The ID of the board */
    id: string;
  }) => Promise<undefined>;

  /**
   * Get all of the open Cards on a Board. See [Nested Resources](/cloud/trello/guides/rest-api/nested-resources/) for more information.
   */
  listCards: (input: {
    id: string;
  }) => Promise<undefined>;

  /**
   * Get all of the Labels on a Board.
   */
  listLabels: (input: {
    id: TrelloId;
    fields?: Label;
    /** The number of Labels to be returned. */
    limit?: number;
  }) => Promise<undefined>;

  /**
   * Create a new Label on a Board.
   */
  createLabels: (input: {
    /** The id of the board to update */
    id: string;
    /** The name of the label to be created. 1 to 16384 characters long. */
    name: string;
    /** Sets the color of the new label. Valid values are a label color or `null`. */
    color: string;
  }) => Promise<undefined>;

  /**
   * Get the Lists on a Board
   */
  listLists: (input: {
    id: TrelloId;
    cards?: ViewFilter;
    /** `all` or a comma-separated list of card [fields](/cloud/trello/guides/rest-api/object-definitions/#card-object) */
    card_fields?: string;
    filter?: ViewFilter;
    /** `all` or a comma-separated list of list [fields](/cloud/trello/guides/rest-api/object-definitions/) */
    fields?: string;
  }) => Promise<(TrelloList)[]>;

  /**
   * Create a new List on a Board.
   */
  createLists: (input: {
    id: TrelloId;
    /** The name of the list to be created. 1 to 16384 characters long. */
    name: string;
    /** Determines the position of the list. Valid values: `top`, `bottom`, or a positive number. */
    pos?: string;
  }) => Promise<TrelloList>;

  /**
   * Get the Members for a board
   */
  listMembers: (input: {
    id: TrelloId;
  }) => Promise<undefined>;

  /**
   * Invite a Member to a Board via their email address.
   */
  setMembers: (input: {
    /** The full name of the user to as a member of the board. Must have a length of at least 1 and cannot begin nor end with a space. */
    fullName?: string;
    id: TrelloId;
    /** The email address of a user to add as a member of the board. */
    email: string;
    /** Valid values: admin, normal, observer. Determines what type of member the user being added should be of the board. */
    type?: "admin" | "normal" | "observer";
  }) => Promise<undefined>;
};
