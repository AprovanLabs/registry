import type { BoardFields, CardFields, MemberFields, Notification, NotificationFields, OrganizationFields, TrelloId } from "./schemas.js";

export type NotificationsOperations = {
  /**
   * Get a Notification
   */
  get: (input: {
    id: TrelloId;
    /** Whether to include the board object */
    board?: boolean;
    board_fields?: BoardFields;
    /** Whether to include the card object */
    card?: boolean;
    card_fields?: CardFields;
    /** Whether to include the display object with the results */
    display?: boolean;
    /** Whether to include the entities object with the results */
    entities?: boolean;
    fields?: NotificationFields;
    /** Whether to include the list object */
    list?: boolean;
    /** Whether to include the member object */
    member?: boolean;
    member_fields?: MemberFields;
    /** Whether to include the member object of the creator */
    memberCreator?: boolean;
    memberCreator_fields?: MemberFields;
    /** Whether to include the organization object */
    organization?: boolean;
    organization_fields?: OrganizationFields;
  }) => Promise<Notification>;

  /**
   * Update the read status of a notification
   */
  replace: (input: {
    id: TrelloId;
    /** Whether the notification should be marked as read or not */
    unread?: boolean;
  }) => Promise<Notification>;
};
