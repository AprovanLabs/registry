import type { Action, Attachment, AttachmentFields, Card, PosStringOrNumber, TrelloId } from "./schemas.js";

export type CardsOperations = {
  /**
   * Create a new card. Query parameters may also be replaced with a JSON request body instead.
   */
  create: (input: {
    /** The name for the card */
    name?: string;
    /** The description for the card */
    desc?: string;
    /** The position of the new card. `top`, `bottom`, or a positive float */
    pos?: "top" | "bottom" | number;
    /** A due date for the card */
    due?: string;
    /** The start date of a card, or `null` */
    start?: string | null;
    /** Whether the status of the card is complete */
    dueComplete?: boolean;
    idList: TrelloId;
    /** Comma-separated list of member IDs to add to the card */
    idMembers?: (TrelloId)[];
    /** Comma-separated list of label IDs to add to the card */
    idLabels?: (TrelloId)[];
    /** A URL starting with `http://` or `https://`. The URL will be attached to the card upon creation. */
    urlSource?: string;
    fileSource?: string;
    /** The mimeType of the attachment. Max length 256 */
    mimeType?: string;
    idCardSource?: TrelloId;
    /** If using `idCardSource` you can specify which properties to copy over. `all` or comma-separated list of: `attachments,checklists,customFields,comments,due,start,labels,members,start,stickers` */
    keepFromSource?: "all" | "attachments" | "checklists" | "comments" | "customFields" | "due" | "start" | "labels" | "members" | "start" | "stickers";
    /** For use with/by the Map View */
    address?: string;
    /** For use with/by the Map View */
    locationName?: string;
    /** For use with/by the Map View. Should take the form latitude,longitude */
    coordinates?: string;
    /** For displaying cards in different ways based on the card name. Board cards must have a name that is a link to a Trello board. Mirror cards must have a name that is a link to a Trello card. */
    cardRole?: "separator" | "board" | "mirror" | "link" | null;
  }) => Promise<Card>;

  /**
   * Get a card by its ID
   */
  get: (input: {
    id: TrelloId;
    /** `all` or a comma-separated list of [fields](/cloud/trello/guides/rest-api/object-definitions/). **Defaults**: `badges, checkItemStates, closed, dateLastActivity, desc, descData, due, start, idBoard, idChecklists, idLabels, idList, idMembers, idShort, idAttachmentCover, manualCoverAttachment, labels, name, pos, shortUrl, url` */
    fields?: string;
    /** See the [Actions Nested Resource](/cloud/trello/guides/rest-api/nested-resources/#actions-nested-resource) */
    actions?: string;
    /** `true`, `false`, or `cover` */
    attachments?: "cover" | boolean;
    /** `all` or a comma-separated list of attachment [fields](/cloud/trello/guides/rest-api/object-definitions/) */
    attachment_fields?: string;
    /** Whether to return member objects for members on the card */
    members?: boolean;
    /** `all` or a comma-separated list of member [fields](/cloud/trello/guides/rest-api/object-definitions/). **Defaults**: `avatarHash, fullName, initials, username` */
    member_fields?: string;
    /** Whether to return member objects for members who voted on the card */
    membersVoted?: boolean;
    /** `all` or a comma-separated list of member [fields](/cloud/trello/guides/rest-api/object-definitions/). **Defaults**: `avatarHash, fullName, initials, username` */
    memberVoted_fields?: string;
    checkItemStates?: boolean;
    /** Whether to return the checklists on the card. `all` or `none` */
    checklists?: string;
    /** `all` or a comma-separated list of `idBoard,idCard,name,pos` */
    checklist_fields?: string;
    /** Whether to return the board object the card is on */
    board?: boolean;
    /** `all` or a comma-separated list of board [fields](/cloud/trello/guides/rest-api/object-definitions/#board-object). **Defaults**: `name, desc, descData, closed, idOrganization, pinned, url, prefs` */
    board_fields?: string;
    /** See the [Lists Nested Resource](/cloud/trello/guides/rest-api/nested-resources/) */
    list?: boolean;
    /** Whether to include pluginData on the card with the response */
    pluginData?: boolean;
    /** Whether to include sticker models with the response */
    stickers?: boolean;
    /** `all` or a comma-separated list of sticker [fields](/cloud/trello/guides/rest-api/object-definitions/) */
    sticker_fields?: string;
    /** Whether to include the customFieldItems */
    customFieldItems?: boolean;
  }) => Promise<Card>;

  /**
   * Update a card. Query parameters may also be replaced with a JSON request body instead.
   */
  replace: (input: {
    id: TrelloId;
    /** The new name for the card */
    name?: string;
    /** The new description for the card */
    desc?: string;
    /** Whether the card should be archived (closed: true) */
    closed?: boolean;
    idMembers?: TrelloId;
    idAttachmentCover?: TrelloId;
    idList?: TrelloId;
    idLabels?: TrelloId;
    idBoard?: TrelloId;
    /** The position of the card in its list. `top`, `bottom`, or a positive float */
    pos?: "top" | "bottom" | number;
    /** When the card is due, or `null` */
    due?: string | null;
    /** The start date of a card, or `null` */
    start?: string | null;
    /** Whether the status of the card is complete */
    dueComplete?: boolean;
    /** Whether the member is should be subscribed to the card */
    subscribed?: boolean;
    /** For use with/by the Map View */
    address?: string;
    /** For use with/by the Map View */
    locationName?: string;
    /** For use with/by the Map View. Should be latitude,longitude */
    coordinates?: string;
    /** Updates the card's cover  | Option | Values | About |  |--------|--------|-------|  | color | `pink`, `yellow`, `lime`, `blue`, `black`, `orange`, `red`, `purple`, `sky`, `green` | Makes the cover a solid color . |  | brightness | `dark`, `light` | Determines whether the text on the cover should be dark or light.  | url | An unsplash URL: https://images.unsplash.com | Used if making an image the cover. Only Unsplash URLs work.  | idAttachment | ID of an attachment on the card | Used if setting an attached image as the cover. |  | size | `normal`, `full` | Determines whether to show the card name on the cover, or below it. |    `brightness` can be sent alongside any of the other parameters, but all of the other parameters are mutually exclusive; you can not have the cover be a `color` and an `idAttachment` at the same time.     On the brightness options, setting it to light will make the text on the card cover dark:  ![](/cloud/trello/images/rest/cards/cover-brightness-dark.png)    And vice versa, setting it to dark will make the text on the card cover light:   ![](/cloud/trello/images/rest/cards/cover-brightness-light.png)  */
    cover?: { value?: { color?: "pink" | "yellow" | "lime" | "blue" | "black" | "orange" | "red" | "purple" | "sky" | "green"; brightness?: "dark" | "light"; url?: string } };
  }) => Promise<Card>;

  /**
   * Delete a Card
   */
  delete: (input: {
    id: TrelloId;
  }) => Promise<undefined>;

  /**
   * List the Actions on a Card. See [Nested Resources](/cloud/trello/guides/rest-api/nested-resources/) for more information.
   */
  listActions: (input: {
    id: TrelloId;
    /** A comma-separated list of [action types](https://developer.atlassian.com/cloud/trello/guides/rest-api/action-types/). */
    filter?: string;
    /** The page of results for actions. Each page of results has 50 actions. */
    page?: number;
  }) => Promise<(Action)[]>;

  /**
   * List the attachments on a card
   */
  listAttachments: (input: {
    id: TrelloId;
    /** `all` or a comma-separated list of attachment [fields](/cloud/trello/guides/rest-api/object-definitions/) */
    fields?: string;
    /** Use `cover` to restrict to just the cover attachment */
    filter?: string;
  }) => Promise<(Attachment)[]>;

  /**
   * Create an Attachment to a Card. See https://glitch.com/~trello-attachments-api for code examples. You may need to remix the project in order to view it.
   */
  createAttachments: (input: {
    id: TrelloId;
    /** The name of the attachment. Max length 256. */
    name?: string;
    /** The file to attach, as multipart/form-data */
    file?: string;
    /** The mimeType of the attachment. Max length 256 */
    mimeType?: string;
    /** A URL to attach. Must start with `http://` or `https://` */
    url?: string;
    /** Determines whether to use the new attachment as a cover for the Card. */
    setCover?: boolean;
  }) => Promise<(Attachment)[]>;

  /**
   * Get a specific Attachment on a Card.
   */
  getAttachments: (input: {
    id: TrelloId;
    idAttachment: TrelloId;
    /** The Attachment fields to be included in the response. */
    fields?: (AttachmentFields)[];
  }) => Promise<(Attachment)[]>;

  /**
   * Delete an Attachment
   */
  deleteAttachments: (input: {
    id: TrelloId;
    idAttachment: TrelloId;
  }) => Promise<undefined>;

  /**
   * Get the board a card is on
   */
  listBoard: (input: {
    id: TrelloId;
    /** `all` or a comma-separated list of board [fields](/cloud/trello/guides/rest-api/object-definitions/#board-object) */
    fields?: string;
  }) => Promise<undefined>;

  /**
   * Get the checklists on a card
   */
  listChecklists: (input: {
    id: TrelloId;
    /** `all` or `none` */
    checkItems?: "all" | "none";
    /** `all` or a comma-separated list of: `name,nameData,pos,state,type,due,dueReminder,idMember` */
    checkItem_fields?: "name" | "nameData" | "pos" | "state" | "type" | "due" | "dueReminder" | "idMember";
    /** `all` or `none` */
    filter?: "all" | "none";
    /** `all` or a comma-separated list of: `idBoard,idCard,name,pos` */
    fields?: "all" | "name" | "nameData" | "pos" | "state" | "type";
  }) => Promise<undefined>;

  /**
   * Create a new checklist on a card
   */
  createChecklists: (input: {
    id: TrelloId;
    /** The name of the checklist */
    name?: string;
    idChecklistSource?: TrelloId;
    /** The position of the checklist on the card. One of: `top`, `bottom`, or a positive number. */
    pos?: string;
  }) => Promise<undefined>;

  /**
   * Get a specific checkItem on a card
   */
  getCheckItem: (input: {
    id: TrelloId;
    idCheckItem: TrelloId;
    /** `all` or a comma-separated list of `name,nameData,pos,state,type,due,dueReminder,idMember` */
    fields?: string;
  }) => Promise<undefined>;

  /**
   * Update an item in a checklist on a card.
   */
  replaceCheckItem: (input: {
    id: TrelloId;
    idCheckItem: TrelloId;
    /** The new name for the checklist item */
    name?: string;
    /** One of: `complete`, `incomplete` */
    state?: "complete" | "incomplete";
    idChecklist?: TrelloId;
    pos?: PosStringOrNumber;
    /** A due date for the checkitem */
    due?: string;
    /** A dueReminder for the due date on the checkitem */
    dueReminder?: number | null;
    idMember?: TrelloId;
  }) => Promise<undefined>;

  /**
   * Delete a checklist item
   */
  deleteCheckItem: (input: {
    id: TrelloId;
    idCheckItem: TrelloId;
  }) => Promise<undefined>;

  /**
   * Get the list a card is in
   */
  listList: (input: {
    id: TrelloId;
    /** `all` or a comma-separated list of list [fields](/cloud/trello/guides/rest-api/object-definitions/) */
    fields?: string;
  }) => Promise<undefined>;

  /**
   * Get the members on a card
   */
  listMembers: (input: {
    id: TrelloId;
    /** `all` or a comma-separated list of member [fields](/cloud/trello/guides/rest-api/object-definitions/) */
    fields?: string;
  }) => Promise<undefined>;

  /**
   * Add a new comment to a card
   */
  createActionsComments: (input: {
    id: TrelloId;
    /** The comment */
    text: string;
  }) => Promise<Action>;

  /**
   * Add a label to a card
   */
  createIdLabels: (input: {
    id: TrelloId;
    value?: TrelloId;
  }) => Promise<undefined>;

  /**
   * Add a member to a card
   */
  createIdMembers: (input: {
    id: TrelloId;
    value?: TrelloId;
  }) => Promise<undefined>;

  /**
   * Remove a label from a card
   */
  deleteIdLabels: (input: {
    id: TrelloId;
    idLabel: TrelloId;
  }) => Promise<undefined>;

  /**
   * Remove a member from a card
   */
  deleteIdMembers: (input: {
    id: TrelloId;
    idMember: TrelloId;
  }) => Promise<undefined>;

  /**
   * Delete a checklist from a card
   */
  deleteChecklists: (input: {
    id: TrelloId;
    idChecklist: TrelloId;
  }) => Promise<undefined>;
};
