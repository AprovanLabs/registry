import type { Board, BoardFields, Card, Member, MemberFields, OrganizationFields, TrelloId } from "./schemas.js";

export type MembersOperations = {
  /**
   * Get a member
   */
  get: (input: {
    /** The ID or username of the member */
    id: TrelloId | string;
    /** See the [Actions Nested Resource](/cloud/trello/guides/rest-api/nested-resources/#actions-nested-resource) */
    actions?: string;
    /** See the [Boards Nested Resource](/cloud/trello/guides/rest-api/nested-resources/#boards-nested-resource) */
    boards?: string;
    /** One of: `all`, `custom`, `default`, `none`, `premium` */
    boardBackgrounds?: "all" | "custom" | "default" | "none" | "premium";
    /** `all` or a comma-separated list of: closed, members, open, organization, pinned, public, starred, unpinned */
    boardsInvited?: "closed" | "members" | "open" | "organization" | "pinned" | "public" | "starred" | "unpinned";
    boardsInvited_fields?: BoardFields;
    /** Whether to return the boardStars or not */
    boardStars?: boolean;
    /** See the [Cards Nested Resource](/cloud/trello/guides/rest-api/nested-resources/#cards-nested-resource) for additional options */
    cards?: string;
    /** `all` or `none` */
    customBoardBackgrounds?: "all" | "none";
    /** `all` or `none` */
    customEmoji?: "all" | "none";
    /** `all` or `none` */
    customStickers?: "all" | "none";
    fields?: MemberFields;
    /** See the [Notifications Nested Resource](/cloud/trello/guides/rest-api/nested-resources/#notifications-nested-resource) */
    notifications?: string;
    /** One of: `all`, `members`, `none`, `public` */
    organizations?: "all" | "members" | "none" | "public";
    organization_fields?: OrganizationFields;
    /** Whether or not to include paid account information in the returned workspace object */
    organization_paid_account?: boolean;
    /** One of: `all`, `members`, `none`, `public` */
    organizationsInvited?: "all" | "members" | "none" | "public";
    organizationsInvited_fields?: OrganizationFields;
    /** Whether or not to include paid account information in the returned member object */
    paid_account?: boolean;
    savedSearches?: boolean;
    /** `all` or `none` */
    tokens?: "all" | "none";
  }) => Promise<Member>;

  /**
   * Update a Member
   */
  replace: (input: {
    id: TrelloId;
    /** New name for the member. Cannot begin or end with a space. */
    fullName?: string;
    /** New initials for the member. 1-4 characters long. */
    initials?: string;
    /** New username for the member. At least 3 characters long, only lowercase letters, underscores, and numbers. Must be unique. */
    username?: string;
    bio?: string;
    /** One of: `gravatar`, `none`, `upload` */
    avatarSource?: "gravatar" | "none" | "upload";
    "prefs/colorBlind"?: boolean;
    "prefs/locale"?: string;
    /** `-1` for disabled, `1`, or `60` */
    "prefs/minutesBetweenSummaries"?: number;
  }) => Promise<Member>;

  /**
   * Lists the boards that the user is a member of.
   */
  listBoards: (input: {
    id: TrelloId;
    /** `all` or a comma-separated list of: `closed`, `members`, `open`, `organization`, `public`, `starred` */
    filter?: "all" | "closed" | "members" | "open" | "organization" | "public" | "starred";
    fields?: BoardFields;
    /** Which lists to include with the boards. One of: `all`, `closed`, `none`, `open` */
    lists?: "all" | "closed" | "none" | "open";
    /** Whether to include the Organization object with the Boards */
    organization?: boolean;
    organization_fields?: OrganizationFields;
  }) => Promise<(Board)[]>;

  /**
   * Gets the cards a member is on
   */
  listCards: (input: {
    id: TrelloId;
    /** One of: `all`, `closed`, `complete`, `incomplete`, `none`, `open`, `visible` */
    filter?: "all" | "closed" | "complete" | "incomplete" | "none" | "open" | "visible";
  }) => Promise<(Card)[]>;
};
