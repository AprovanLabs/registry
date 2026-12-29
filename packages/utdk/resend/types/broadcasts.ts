import type { CancelBroadcastResponseSuccess, CreateBroadcastResponseSuccess, DuplicateBroadcastResponseSuccess, GetBroadcastResponseSuccess, ListBroadcastClickedLinksResponseSuccess, ListBroadcastRecipientsResponseSuccess, ListBroadcastsResponseSuccess, RemoveBroadcastResponseSuccess, SendBroadcastResponseSuccess, UpdateBroadcastResponseSuccess } from "./schemas.js";

export type BroadcastsOperations = {
  /**
   * Retrieve a list of broadcasts
   */
  list: (input: {
    /** Number of items to return. */
    limit?: number;
    /** Return items after this cursor. */
    after?: string;
    /** Return items before this cursor. */
    before?: string;
  }) => Promise<ListBroadcastsResponseSuccess>;

  /**
   * Create a broadcast
   */
  create: (input: {
    /** Name of the broadcast. */
    name?: string;
    /** Unique identifier of the segment this broadcast will be sent to. */
    segment_id: string;
    /** Use `segment_id` instead. Unique identifier of the segment this broadcast will be sent to. */
    audience_id?: string;
    /** The email address of the sender. */
    from: string;
    /** The subject line of the email. */
    subject: string;
    /** The email addresses to which replies should be sent. */
    reply_to?: (string)[];
    /** The preview text of the email. */
    preview_text?: string;
    /** The HTML version of the message. */
    html?: string;
    /** The plain text version of the message. */
    text?: string;
    /** The topic ID that the broadcast will be scoped to. */
    topic_id?: string;
    /** Whether to send the broadcast immediately or keep it as a draft.  */
    send?: boolean;
    /** Schedule time to send the broadcast. Can only be used if `send` is true.  */
    scheduled_at?: string;
  }) => Promise<CreateBroadcastResponseSuccess>;

  /**
   * Retrieve a single broadcast
   */
  get: (input: {
    /** The Broadcast ID. */
    id: string;
  }) => Promise<GetBroadcastResponseSuccess>;

  /**
   * Update an existing broadcast
   */
  update: (input: {
    /** Name of the broadcast. */
    name?: string;
    /** Use `segment_id` instead. Unique identifier of the audience this broadcast will be sent to. */
    audience_id?: string;
    /** Unique identifier of the segment this broadcast will be sent to. */
    segment_id?: string;
    /** The email address of the sender. */
    from?: string;
    /** The subject line of the email. */
    subject?: string;
    /** The email addresses to which replies should be sent. */
    reply_to?: (string)[];
    /** The preview text of the email. */
    preview_text?: string;
    /** The HTML version of the message. */
    html?: string;
    /** The plain text version of the message. */
    text?: string;
    /** The topic ID that the broadcast will be scoped to. */
    topic_id?: string;
    /** The Broadcast ID. */
    id: string;
  }) => Promise<UpdateBroadcastResponseSuccess>;

  /**
   * Remove an existing broadcast that is in the draft status
   */
  remove: (input: {
    /** The Broadcast ID. */
    id: string;
  }) => Promise<RemoveBroadcastResponseSuccess>;

  /**
   * Send or schedule a broadcast
   */
  send: (input: {
    /** Schedule email to be sent later. The date should be in ISO 8601 format. */
    scheduled_at?: string;
    /** The Broadcast ID. */
    id: string;
  }) => Promise<SendBroadcastResponseSuccess>;

  /**
   * Cancels a broadcast that is queued or scheduled. Canceling a queued broadcast stops it mid-send; emails already sent are not affected, but no further emails will go out.
   */
  cancel: (input: {
    /** The Broadcast ID. */
    id: string;
  }) => Promise<CancelBroadcastResponseSuccess>;

  /**
   * Creates a new draft broadcast with the same segment, topic, sender, subject, reply-to, preview text, and content as the source. The copy is named after the source with " (copy)" appended, truncated to 70 characters.
   */
  duplicate: (input: {
    /** The Broadcast ID. */
    id: string;
  }) => Promise<DuplicateBroadcastResponseSuccess>;

  /**
   * Retrieve the recipients of a broadcast for a given event type, such as who opened, clicked, or bounced.
   */
  recipients: (input: {
    /** The Broadcast ID. */
    id: string;
    /** The recipient event type to filter by. */
    type: "sent" | "delivered" | "opened" | "clicked" | "bounced" | "complained" | "unsubscribed" | "suppressed";
    /** Filter recipients whose email address contains this value. */
    email?: string;
    /** Filter bounced recipients by bounce type. Only valid when `type` is `bounced`. */
    bounce_type?: "permanent" | "transient" | "undetermined";
    /** Number of items to return. */
    limit?: number;
    /** Return items after this cursor. */
    after?: string;
    /** Return items before this cursor. */
    before?: string;
  }) => Promise<ListBroadcastRecipientsResponseSuccess>;

  /**
   * Retrieve a broadcast's clicked links
   */
  listClickedLinks: (input: {
    /** The Broadcast ID. */
    id: string;
    /** Number of items to return. */
    limit?: number;
    /** Return items after this cursor. */
    after?: string;
    /** Return items before this cursor. */
    before?: string;
  }) => Promise<ListBroadcastClickedLinksResponseSuccess>;
};
