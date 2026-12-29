/** A person in the workspace. */
export type Person = {
  id: string;
  /** The first name of the person. */
  firstName: string;
  /** The last name of the person. */
  lastName: string;
  /** The full name of the person. */
  fullName: string;
  /** A short description of the person. */
  description: string;
  /** The birthday of the person, in ISO format. Deleted with null or empty string. */
  birthday: string | null;
  /** The gender of the person. Authorized values are "Female", "Male", "Unknown", "Other" or null to delete it. */
  gender: "Male" | "Female" | "Unknown" | "Other" | null;
  /** The job title of the person. */
  jobTitle: string;
  /** The date and time the person was created, in ISO format. */
  createdAt: string | null;
  createdBy: User;
  /** The groups associated with the person. */
  groups: ({ id: string; name: string })[];
  /** The companies associated with the person. The first company in the list is the person's primary company. */
  companies: ({ id: string; name: string })[];
  addresses: (string)[];
  emails: (string)[];
  phones: (string)[];
  urls: (string)[];
  customFieldValues: { [key: string]: { [key: string]: null | string | (string)[] | (User)[] | ({ id: string; fullName: string; entityType: "person" } | { id: string; fullName: string; entityType: "company" } | { id: string; fullName: string; entityType: "object" })[] | undefined } | undefined };
  interactionMetadata: InteractionMetadata;
  /** For each group the person is in, the workspace member with the strongest connection to the person. If the person has no strongest connection, this will be an empty object. Only the groups for which the person has a strongest connection will be included. */
  strongestConnection?: { [key: string]: User | undefined };
};

/** A user in the workspace. */
export type User = {
  id: string;
  fullName: string;
  email: string;
};

/** Metadata about interactions with the user and workspace. */
export type InteractionMetadata = {
  user: { approximateCount: number; lastInteractedAt: string | null };
  workspace: { approximateCount: number; lastInteractedAt: string | null; lastInteractedBy: (User)[] };
};

/** Why this record did not succeed. */
export type BatchRecordError = {
  code: string;
  message: string;
  documentationUrl: string;
  details?: { [key: string]: unknown };
};

/** A company in the workspace. */
export type Company = {
  id: string;
  /** The name of the company. */
  name: string;
  /** A short description of the company. */
  description: string;
  /** The amount in USD of funding raised by the company. */
  fundingRaised: string | null;
  /** The date of the last funding round for the company, in YYYY-MM-DD format. */
  lastFundingDate: string | null;
  /** The industry the company operates in. */
  industry: string | null;
  /** The foundation year of the company, in YYYY format. */
  foundationYear: string | null;
  /** The employee range of the company. Possible values are: "1-10", "11-50", "51-200", "201-500", "501-1000", "1001-5000", "5001-10000", "10000+". */
  employeeRange: string | null;
  /** The groups associated with the company. */
  groups: ({ id: string; name: string })[];
  addresses: (string)[];
  emails: (string)[];
  phones: (string)[];
  urls: (string)[];
  /** The date and time the company was created, in ISO format. */
  createdAt: string | null;
  createdBy: User;
  customFieldValues: { [key: string]: { [key: string]: null | string | (string)[] | (User)[] | ({ id: string; fullName: string; entityType: "person" } | { id: string; fullName: string; entityType: "company" } | { id: string; fullName: string; entityType: "object" })[] | undefined } | undefined };
};

/** A member of a group. */
export type GroupMember = {
  id: string;
  fullName: string;
  email: string;
  role: "admin" | "contributor" | "owner" | "reader";
};

/** A group custom field. */
export type GroupCustomField = {
  name: string;
  type: "multipleSelect" | "userField" | "contactField" | "objectField" | "singleSelect" | "textField" | "dateField" | "numericField";
  options?: ({ id: string; label: string; color: string })[];
  config?: { format?: "default" | "percent" | "currency" | "none" | "number"; currency?: string; decimals?: number };
};

/** An object of any type in a group, such as a deal. */
export type Deal = {
  id: string;
  /** The name of the object. */
  name: string;
  companies: ({ id: string; name: string })[];
  people: ({ id: string; fullName: string })[];
  /** The date and time the object was created, in ISO format. */
  createdAt: string | null;
  createdBy: User;
  customFieldValues: { [key: string]: null | string | (string)[] | (User)[] | ({ id: string; fullName: string; entityType: "person" } | { id: string; fullName: string; entityType: "company" } | { id: string; fullName: string; entityType: "object" })[] | undefined };
};

/** A group in the workspace. */
export type Group = {
  id: string;
  name: string;
  /** The visibility of a group.  - `public`: The group is visible to all users in the workspace. - `private`: The group is visible only to explicitly added group members.      */
  visibility: "public" | "private";
  createdBy: string | null;
  /** The emoji of the group, as a native emoji. `null` when the group has no emoji. */
  emoji: string | null;
};

/** The current workspace user. */
export type CurrentUser = {
  id: string;
  fullName: string;
  email: string;
};

/** A note linked to an entity. */
export type Note = {
  id: string;
  entity: { id: string; entityType: "person" | "company" | "object"; fullName: string };
  /** The content of the note. Can be in plain text or in markdown format. */
  content: string;
  /** The visibility of the note.  - `public`: The note is visible to all users in the workspace. - `private`: The note is visible only to the current user.      */
  visibility: "public" | "private";
  author: { type: "user"; id: string; fullName: string; email: string; deleted: false } | { type: "assistant"; fullName: string } | { type: "workflow"; id: string; fullName: string } | { type: "user"; id: string; deleted: true };
  /** The date and time the note was created, in ISO format. */
  createdAt: string | null;
  /** The parent note, if this note is a reply to another note. */
  parentNote: { id: string; deleted: true } | { id: string; entity: { id: string; entityType: "person" | "company" | "object"; fullName: string }; content: string | null; visibility: "public" | "private"; author: { type: "user"; id: string; fullName: string; email: string; deleted: false } | { type: "assistant"; fullName: string } | { type: "workflow"; id: string; fullName: string } | { type: "user"; id: string; deleted: true }; createdAt: string | null; deleted: false } | null;
};

/** A task created by a user or an AI workflow. */
export type TskTask = {
  id: string;
  /** The title of the task. */
  title: string;
  /** The description of the task, in markdown format. */
  description: string | null;
  /** The entity connected to the task. You can link people, companies and objects. */
  entity: { id: string; entityType: "person" | "company" | "object"; fullName: string };
  /** The recurrence frequency of the task. One of: weekday, weekly, biweekly, monthly, quarterly, yearly. Null if non-recurring. */
  recurrenceFrequency: "weekday" | "weekly" | "biweekly" | "monthly" | "quarterly" | "yearly" | null;
  /** The due date of the task, in YYYY-MM-DD format. */
  dueAt: string;
  /** The due time of the task, in HH:mm format. */
  dueTime: string | null;
  /** The date and time the task was completed, or null if not yet completed. */
  completedAt: string | null;
  /** Whether the task is visible to all workspace members (true) or only to its assigned users (false). */
  isPublic: boolean;
  /** The users assigned to this task. */
  assignedUsers: (User)[];
  /** The user or the AI workflow that created the task. */
  createdBy: { type: "user"; id: string; fullName: string; email: string } | { type: "workflow"; id: string; fullName: string };
  createdAt: string | null;
  updatedAt: string | null;
};

/** A manually logged interaction linked to an entity. */
export type LoggedInteraction = {
  id: string;
  /** The interaction is a manually logged interaction. */
  interactionType: "logged";
  /** Who logged the interaction. Can be a workspace user or an email sender. */
  from: { type: "user"; value: string; name?: string; picture?: string; userId?: string } | { type: "sender"; name: string; value: string; picture?: string; userId?: string };
  /** The entity the interaction is linked to. */
  to: { type: "person" | "company"; value: string; name?: string; picture?: string; userId?: string };
  /** The entity connected to the interaction. */
  entity: { entityType: "person" | "company"; id: string; fullName: string };
  /** The date and time of the interaction. */
  dateTime: string;
  /** The title of the interaction. */
  title: string;
  /** The multi-line content of the interaction. */
  content: string;
  /** Logged interactions always expose their content to authorized users. */
  privacyLevel: "sharedFull";
  /** Deprecated. Use `activityType` instead. */
  type: string | "campaignMessage" | string | string;
  /** The logged activity type. Can be a predefined activity, a messaging app, or an emoji. */
  activityType: string | "campaignMessage" | string | string;
};

/** An interaction linked to an entity. Can be imported (email, calendar, WhatsApp, call) or manually logged. */
export type Interaction = EmailMessageInteraction | CalendarEventInteraction | WhatsappMessageInteraction | CallInteraction | LoggedInteraction;

/** An imported email message linked to an entity. */
export type EmailMessageInteraction = {
  id: string;
  /** The entity connected to the interaction. */
  entity: { entityType: "person" | "company"; id: string; fullName: string };
  /** The date and time of the interaction. */
  dateTime: string;
  /** A link to open the interaction in the original source, when available. */
  url: string | null;
  /** Interaction privacy level: - `**sharedFull` means the interaction content is fully visible to every workspace member. - `**subjectOnly` means the interacton content is hidden for other workspace members. - `**sensitve`/`internal` means the interaction is visible only to the workspace members involved in the conversation. For more information about interaction privacy, see our [help center article](https://help.folk.app/en/articles/13056598-security-internal-and-sensitive-interactions)  */
  privacyLevel: "sharedFull" | "subjectOnly" | "sensitive" | "internal";
  /** The interaction is an imported email message. */
  interactionType: "email";
  from: { type: "email"; value: string; name?: string; picture?: string; userId?: string };
  /** The recipients of the email. */
  to: ({ type: "email"; value: string; name?: string; picture?: string; userId?: string })[];
  content: { subject: string; snippet?: string; location?: string; body?: string };
};

/** An imported calendar event linked to an entity. */
export type CalendarEventInteraction = {
  id: string;
  /** The entity connected to the interaction. */
  entity: { entityType: "person" | "company"; id: string; fullName: string };
  /** The date and time of the interaction. */
  dateTime: string;
  /** A link to open the interaction in the original source, when available. */
  url: string | null;
  /** Interaction privacy level: - `**sharedFull` means the interaction content is fully visible to every workspace member. - `**subjectOnly` means the interacton content is hidden for other workspace members. - `**sensitve`/`internal` means the interaction is visible only to the workspace members involved in the conversation. For more information about interaction privacy, see our [help center article](https://help.folk.app/en/articles/13056598-security-internal-and-sensitive-interactions)  */
  privacyLevel: "sharedFull" | "subjectOnly" | "sensitive" | "internal";
  /** The interaction is an imported calendar event. */
  interactionType: "calendar";
  from: { type: "email"; value: string; name?: string; picture?: string; userId?: string };
  /** The attendees of the calendar event. */
  to: ({ type: "email"; value: string; name?: string; picture?: string; userId?: string })[];
  content: { subject: string; snippet?: string; location?: string; body?: string };
};

/** An imported WhatsApp message linked to an entity. */
export type WhatsappMessageInteraction = {
  id: string;
  /** The entity connected to the interaction. */
  entity: { entityType: "person" | "company"; id: string; fullName: string };
  /** The date and time of the interaction. */
  dateTime: string;
  /** Always null. This kind of interaction has no link to open in its source. */
  url: string | null;
  /** Interaction privacy level: - `**sharedFull` means the interaction content is fully visible to every workspace member. - `**subjectOnly` means the interacton content is hidden for other workspace members. - `**sensitve`/`internal` means the interaction is visible only to the workspace members involved in the conversation. For more information about interaction privacy, see our [help center article](https://help.folk.app/en/articles/13056598-security-internal-and-sensitive-interactions)  */
  privacyLevel: "sharedFull" | "subjectOnly" | "sensitive" | "internal";
  /** The interaction is an imported WhatsApp message. */
  interactionType: "whatsapp";
  from: { type: "phone"; value: string; name?: string; picture?: string; userId?: string };
  /** The recipients of the WhatsApp message. */
  to: ({ type: "phone"; value: string; name?: string; picture?: string; userId?: string })[];
  content: { text?: string; context?: string };
};

/** A recorded phone call linked to an entity. */
export type CallInteraction = {
  id: string;
  /** The entity connected to the interaction. */
  entity: { entityType: "person" | "company"; id: string; fullName: string };
  /** The date and time of the interaction. */
  dateTime: string;
  /** Always null. This kind of interaction has no link to open in its source. */
  url: string | null;
  /** Interaction privacy level: - `**sharedFull` means the interaction content is fully visible to every workspace member. - `**subjectOnly` means the interacton content is hidden for other workspace members. - `**sensitve`/`internal` means the interaction is visible only to the workspace members involved in the conversation. For more information about interaction privacy, see our [help center article](https://help.folk.app/en/articles/13056598-security-internal-and-sensitive-interactions)  */
  privacyLevel: "sharedFull" | "subjectOnly" | "sensitive" | "internal";
  /** The interaction is a recorded phone call. */
  interactionType: "call";
  /** The workspace member who placed the call, through their caller ID. */
  from: { type: "phone"; value: string; name?: string; picture?: string; userId?: string };
  /** The contact who was called. Always a single participant. */
  to: ({ type: "phone"; value: string; name?: string; picture?: string; userId?: string })[];
  content: { status: "ongoing" | "processing" | "completed" | "missed" | "failed"; duration: number; summary?: string; transcript?: { language?: string; segments: ({ speaker: { type: "phone"; value: string; name?: string; picture?: string; userId?: string }; text: string; start: number; end: number })[] } };
};

/** A webhook listening to events from the workspace and sending them to a URL. */
export type Webhook = {
  id: string;
  /** A friendly name for the webhook. */
  name: string;
  /** The URL of the webhook. */
  targetUrl: string;
  /** The events the webhook is subscribed to, with optional filters. For more information on how to use filters, see the [create webhook documentation](/api-reference/webhooks/create-a-webhook). */
  subscribedEvents: ({ eventType: string; filter?: { groupId?: string; objectType?: string; path?: (string)[]; value?: string } })[];
  /** The signing secret of the webhook. */
  redactedSigningSecret: string;
  /** The status of the webhook. */
  status: "active" | "inactive";
  /** The date and time the webhook was created. */
  createdAt: string;
};

/** A webhook with a visible signing secret. */
export type WebhookWithSigningSecret = {
  id: string;
  /** A friendly name for the webhook. */
  name: string;
  /** The URL of the webhook. */
  targetUrl: string;
  /** The events the webhook is subscribed to, with optional filters. For more information on how to use filters, see the [create webhook documentation](/api-reference/webhooks/create-a-webhook). */
  subscribedEvents: ({ eventType: string; filter?: { groupId?: string; objectType?: string; path?: (string)[]; value?: string } })[];
  /** The status of the webhook. */
  status: "active" | "inactive";
  /** The date and time the webhook was created. */
  createdAt: string;
  /** The signing secret of the webhook. */
  signingSecret: string;
};

export type MessageSender = {
  /** The ID of the sender. */
  id: string;
  /** The email address messages are sent from. */
  email: string;
  /** The name messages are sent under. */
  displayName: string;
  /** How messages are sent: `custom_domain` through folk from a verified address of your domain, `gmail` through the Gmail account of the sender. Only `custom_domain` senders accept an unsubscribe link. */
  provider: "custom_domain" | "gmail";
  /** Whether the sender can send follow-up steps. A campaign with more than one step needs such a sender on every step. */
  supportsSequences: boolean;
  /** The signature `{{signature}}` inserts when a body ending with it is written to a new step or message, as HTML; null when the sender has none. End a body with `<p>{{signature}}</p>` to sign it, rather than writing the signature yourself. Senders set up their signature in the app. */
  signature: string | null;
};

/** A campaign: one or more emails, each a step, sent to a list of people or companies. */
export type CmpCampaign = {
  id: string;
  /** The name of the campaign, as the app shows it: the subject of its first step, with each variable written `{label}`. */
  name: string;
  /** The status of the campaign. One of: draft, processing, in_review, scheduled, sending, finished, cancelled, failed. `processing` means messages are being generated: poll until `in_review`. */
  status: "draft" | "processing" | "in_review" | "scheduled" | "sending" | "finished" | "cancelled" | "failed";
  /** The group the campaign was created from, or null for a campaign created from a selection of contacts, or whose group was deleted since. */
  groupId: string | null;
  /** Whether the recipients are people or companies. */
  entityType: "person" | "company";
  /** The steps of the campaign, by position. A campaign that sends a single email has one step. */
  steps: (CampaignStep)[];
  /** Whether deliveries, opens, clicks and bounces are measured. True for a campaign sent from a `custom_domain` sender with the workspace's tracking setting on, false for a Gmail campaign. It follows the sender and the setting until the campaign is launched. */
  tracked: boolean;
  /** Whether the remaining steps stop for a recipient who replied. */
  stopOnReply: boolean;
  /** The number of recipients of the campaign. */
  recipientCount: number;
  /** The ID of the user who created the campaign. */
  createdBy: string;
  createdAt: string;
  updatedAt: string | null;
  scheduledAt: string | null;
  startedAt: string | null;
  finishedAt: string | null;
  /** Why the campaign failed, when its status is `failed`, or what went wrong while preparing a `draft` or `in_review` campaign, such as `generation_failed` when its messages could not all be generated, or `launch_failed` when a campaign created with `target: "launch"` could not be launched: fix it and launch it again with `POST /v1/campaigns/:campaignId/launch`, which names the reason. One of: spam_detected, not_enough_credits, send_failed, generation_failed, review_failed, launch_failed, message_limit_reached, sender_quota_exceeded. */
  error: "spam_detected" | "not_enough_credits" | "send_failed" | "generation_failed" | "review_failed" | "launch_failed" | "message_limit_reached" | "sender_quota_exceeded" | null;
};

/** A step of a campaign: the email template, with `{{variables}}`, sent to every recipient after the delay that follows the previous step. Each recipient gets their own message of the step, with the variables filled in. */
export type CampaignStep = {
  /** The 1-based position of the step in the campaign. Steps are addressed by position. */
  position: number;
  /** Who the step is sent from. Each step has its own sender. `id` is null once the sender was deleted; `email` and `displayName` are then those the step was set up with. Null when the step has no sender. */
  sender: { [key: string]: unknown } | null;
  /** The subject template, in plain text with `{{variables}}`. Literal `{{` is written `\{{`. Empty for a follow-up sent in the same thread, which has no subject of its own. */
  subject: string;
  /** The body template, in HTML with `{{variables}}`. Always HTML, whatever format it was written in. A signed body ends with `<p>{{signature}}</p>`; an unsubscribe link is `<a href="{{unsubscribeLink}}">`. */
  body: string;
  /** Email addresses copied on every message. */
  cc: (string)[];
  /** Email addresses blind-copied on every message. */
  bcc: (string)[];
  /** Days to wait after the previous step before sending this one. 0 for the first step. */
  delayDays: number;
  /** Whether the step is sent as a reply in the thread of the previous step, with the subject of the step that starts that thread. */
  sameThread: boolean;
  /** The status of the step. One of: draft, processing, in_review, scheduled, sending, sent, cancelled, failed. `scheduled` means the campaign is scheduled or sending, and the step waits for its send date. */
  status: "draft" | "processing" | "in_review" | "scheduled" | "sending" | "sent" | "cancelled" | "failed";
  /** The number of messages generated for this step. */
  messageCount: number;
  /** The number of messages of this step that were sent. */
  sentCount: number;
  /** The number of messages of this step that were not sent. */
  notSentCount: number;
};

/** The sender of every step. Set either a root `sender` for every step, or a `sender` on every step, not both. Without any, every step is sent from the sender you last used. */
export type CampaignSenderInput = { id: string; email?: string; displayName?: string | null } | { id?: null; email: string; displayName?: string | null };

/** A step of the campaign: the email template sent to every recipient, with the `{{variables}}` filled in for each of them. */
export type CampaignStepInput = {
  sender?: CampaignSenderInput & unknown;
  /** The subject template, in plain text with `{{variables}}`. A follow-up sent in the same thread has no subject of its own. */
  subject?: string;
  /** The body template, in HTML (or plain text with `bodyFormat: "text"`), with `{{variables}}`. End it with `<p>{{signature}}</p>` to sign it with the sender's signature, and don't write the signature yourself: a body without `{{signature}}` is sent unsigned. An unsubscribe link, for `custom_domain` senders only, is `<a href="{{unsubscribeLink}}">`. HTML outside the email editor's format (styles, tables, unknown tags) is simplified, with warnings. */
  body?: string;
  /** How `body` is written. `html` (default) is read as HTML. `text` is plain text: a blank line starts a new paragraph, each further blank line adds an empty paragraph, a single newline is a line break, and `<` and `&` are literal characters. Bodies always read back as HTML. */
  bodyFormat?: "html" | "text";
  /** Email addresses copied on every message. Up to 50 addresses, at most 5 of them distinct once duplicates are removed. */
  cc?: (string)[];
  /** Email addresses blind-copied on every message. Up to 50 addresses, at most 5 of them distinct once duplicates are removed. */
  bcc?: (string)[];
  /** Days to wait after the previous step. A follow-up takes 1 to 365, and defaults to 1. 0 is only for the first step, as read back. */
  delayDays?: number;
  /** Follow-ups only: send the step as a reply in the thread of the previous step, with no subject of its own. Defaults to false. */
  sameThread?: boolean;
  /** Read-only: ignored. */
  position?: unknown;
  /** Read-only: ignored. */
  status?: unknown;
  /** Read-only: ignored. */
  messageCount?: unknown;
  /** Read-only: ignored. */
  sentCount?: unknown;
  /** Read-only: ignored. */
  notSentCount?: unknown;
};

/** The final content of one step for one recipient, written by you rather than generated from the step. */
export type CampaignPersonalizedMessageInput = {
  /** The person or company the message is for. */
  recipient: { id: string };
  /** The position of the step the message belongs to. */
  step: number;
  /** The subject of the message, in plain text. Leave it out to use the step's subject, which then can't have `{{variables}}`. A follow-up sent in the same thread takes the subject of the message that starts its thread, so it has none. */
  subject?: string;
  /** The body of the message, in HTML (or plain text with `bodyFormat: "text"`). Its content is final: `{{variables}}` are rejected, apart from `{{signature}}` and `{{unsubscribeLink}}`. End it with `<p>{{signature}}</p>` to sign it with the sender's signature; a body without it is sent unsigned. An unsubscribe link, for `custom_domain` senders only, is `<a href="{{unsubscribeLink}}">`. */
  body: string;
  /** How `body` is written. `html` (default) is read as HTML. `text` is plain text: a blank line starts a new paragraph, each further blank line adds an empty paragraph, a single newline is a line break, and `<` and `&` are literal characters. Bodies always read back as HTML. */
  bodyFormat?: "html" | "text";
  /** Email addresses copied on the message. Defaults to the step's. Up to 50 addresses, at most 5 of them distinct once duplicates are removed. */
  cc?: (string)[];
  /** Email addresses blind-copied on the message. Defaults to the step's. Up to 50 addresses, at most 5 of them distinct once duplicates are removed. */
  bcc?: (string)[];
};

export type CampaignVariable = {
  /** The exact text to write in a subject or body, with `\`, `|`, `}` and leading or trailing whitespace of a custom field name escaped by a backslash. */
  token: string;
  /** The path of the value in the person or company, unescaped. A custom field is addressed by its group and its name. */
  key: string;
  /** The name of the variable in the app. */
  label: string;
  /** Where the value comes from. `native`: a field of the person or company. `customField`: a custom field of the campaign group. `unsubscribeLink`: only valid as the whole `href` of a link in a body, `<a href="{{unsubscribeLink}}">`, with a `custom_domain` sender. `signature`: the step's signature, only valid alone in the last paragraph of a body, `<p>{{signature}}</p>`; it inserts the sender's signature on a new step or message. */
  source: "native" | "customField" | "unsubscribeLink" | "signature";
  /** The type of the value. For a field holding several values, the variable takes the first one. */
  type: "text" | "numeric" | "date" | "url";
  /** The group of a `customField` variable. */
  group?: { id: string; name: string };
};

/** A message of a campaign: the email of one step for one recipient, with the variables of the step filled in for that recipient. There is one message per recipient and per step. */
export type MsgMessage = {
  id: string;
  campaignId: string;
  /** The position of the step the message belongs to. */
  step: number;
  /** Who the message is addressed to. */
  recipient: { contact: { [key: string]: unknown } | null; name: string | null; email: string | null };
  /** Who the message is from: the address sending used, once it was attempted; the step's sender otherwise, while draft or when stopped before sending. `id` is null once the sender was deleted. Null when there is no sender. */
  sender: { [key: string]: unknown } | null;
  /** The subject of the message, in plain text. */
  subject: string;
  /** The body of the message, in HTML. A signed body ends with `<p>{{signature}}</p>`. Some older messages instead end with the signature written out as ordinary HTML. */
  body: string;
  /** Email addresses copied on the message. */
  cc: (string)[];
  /** Email addresses blind-copied on the message. */
  bcc: (string)[];
  /** The status of the message. One of: draft, sent, not_sent. `not_sent` means that the message did not reach the recipient: `sentAt` tells whether it left folk, and `notSentReason` why it did not reach them. */
  status: "draft" | "sent" | "not_sent";
  /** Why the message did not reach the recipient, when its status is `not_sent`. `bounce_*` and `dropped_*` reasons come after the message left folk. Known values: no_recipient, recipient_not_found, recipient_deleted, recipient_no_email, recipient_invalid_email, too_many_copies, invalid_sender, stopped, stopped_after_reply, previous_messages_not_sent, dropped_unsubscribed_address, dropped_bounced_address, dropped_spam_reporting_address, dropped_spam_content, dropped_invalid, dropped_unknown, bounce_invalid_address, bounce_technical, bounce_content, bounce_reputation, bounce_frequency_or_volume_too_high, bounce_mailbox_unavailable, bounce_unclassified, send_failed. New values may be added in the future: handle unknown values gracefully. Treat unknown ones as `send_failed`. */
  notSentReason: string | null;
  /** Whether the recipient unsubscribed from this message or reported it as spam: true when `unsubscribedAt` is set. It does not change `status`. */
  unsubscribed: boolean;
  /** Whether deliveries, opens, clicks and bounces are measured for this message, as for its campaign. When false, `deliveredAt`, `openedAt`, `clickedAt` and `bouncedAt` are always null, whatever happened: a bounce folk hears about still shows in `notSentReason`. When true, null means that folk did not see it happen, or that a later bounce cleared it. */
  tracked: boolean;
  /** What happened to the message after it was sent, or null when nothing is known to have happened. When several things happened, the first of: bounced, unsubscribed, replied, clicked, opened, delivered. When `tracked` is false, only `unsubscribed` and `replied` are possible. A message that was also replied to, or that was delivered after the bounce, is not `bounced`. */
  trackingStatus: "bounced" | "unsubscribed" | "replied" | "clicked" | "opened" | "delivered" | null;
  /** When the message left folk, accepted by the email provider. Null when it never left. A `not_sent` message with a `sentAt` bounced or was dropped by the email provider. */
  sentAt: string | null;
  /** When the message was delivered to the recipient's mail server. Cleared if the message bounces afterwards. */
  deliveredAt: string | null;
  /** When the message was first opened. Can be null for a message that was clicked or replied to, when its opening was not seen. Kept if the message bounces afterwards, but a `bounced` message does not count as opened. */
  openedAt: string | null;
  /** When a link of the message was first clicked. Cleared if the message bounces afterwards. */
  clickedAt: string | null;
  /** When the recipient first replied, whether or not the message is tracked. Replies are seen when the sender's mailbox is connected in the app. */
  repliedAt: string | null;
  /** When the message bounced. Kept if the message was also replied to, or delivered afterwards. */
  bouncedAt: string | null;
  /** When the recipient first unsubscribed from this message or reported it as spam, whether or not the message is tracked. */
  unsubscribedAt: string | null;
};

/** The final content of one message: only the fields given change. */
export type CampaignMessageInput = {
  /** The subject of the message, in plain text. A follow-up sent in the same thread has the subject of the message that starts its thread, so it takes none. Leave it out to keep the current one. */
  subject?: string;
  /** The body of the message, in HTML (or plain text with `bodyFormat: "text"`). Its content is final: `{{variables}}` are rejected, apart from `{{signature}}` and `{{unsubscribeLink}}`. End it with `<p>{{signature}}</p>` to keep the message's signature as it is, edited or not; a body without it has no signature. An unsubscribe link, for `custom_domain` senders only, is `<a href="{{unsubscribeLink}}">`. Leave it out to keep the current body. */
  body?: string;
  /** How `body` is written. `html` (default) is read as HTML. `text` is plain text: a blank line starts a new paragraph, each further blank line adds an empty paragraph, a single newline is a line break, and `<` and `&` are literal characters. Bodies always read back as HTML. */
  bodyFormat?: "html" | "text";
  /** Email addresses copied on the message. Leave it out to keep the current ones. Up to 50 addresses, at most 5 of them distinct once duplicates are removed. */
  cc?: (string)[];
  /** Email addresses blind-copied on the message. Leave it out to keep the current ones. Up to 50 addresses, at most 5 of them distinct once duplicates are removed. */
  bcc?: (string)[];
};

/** A view of a group. Its settings depend on its `type`: `sort` for table views, `groupBy` and `columns` for kanban views. */
export type View = TableView | KanbanView;

/** A view displaying the entities as rows. */
export type TableView = {
  id: string;
  /** The group the view belongs to, `null` for personal views, which belong to no group. */
  groupId: string | null;
  /** The name of the view, as shown in the app. */
  name: string;
  /** The entity type of the view: `person`, `company`, or the name of an object type of the group. */
  entityType: string;
  /** The filter of the view, `null` when the view has no filter. Unlike the search endpoints, the filter is a list of conditions. */
  filter: { [key: string]: unknown } | null;
  /** The fields shown by the view, in display order, with the same keys as the filter. The name column is always shown and never listed. */
  visibleFields: (string)[];
  /** The position of the view in the list of views of its group, as in the app's sidebar. */
  position: { after: string | null };
  /** The date and time the view was created, in ISO format. */
  createdAt: string;
  createdBy: User & { [key: string]: unknown } | null;
  type: "table";
  /** The sort of the view. When the sorted field no longer exists, the default sort of the entity type is returned. */
  sort: { field: string; direction: "asc" | "desc" };
};

/** A view displaying the entities as cards, in columns. */
export type KanbanView = {
  id: string;
  /** The group the view belongs to, `null` for personal views, which belong to no group. */
  groupId: string | null;
  /** The name of the view, as shown in the app. */
  name: string;
  /** The entity type of the view: `person`, `company`, or the name of an object type of the group. */
  entityType: string;
  /** The filter of the view, `null` when the view has no filter. Unlike the search endpoints, the filter is a list of conditions. */
  filter: { [key: string]: unknown } | null;
  /** The fields shown by the view, in display order, with the same keys as the filter. The name column is always shown and never listed. */
  visibleFields: (string)[];
  /** The position of the view in the list of views of its group, as in the app's sidebar. */
  position: { after: string | null };
  /** The date and time the view was created, in ISO format. */
  createdAt: string;
  createdBy: User & { [key: string]: unknown } | null;
  type: "kanban";
  /** The single select field the columns come from. */
  groupBy: string;
  /** The columns, in display order: one per option of the `groupBy` field, plus the "No value" column. */
  columns: ({ option: string | null; hidden: boolean })[];
};

/** A view of a group. Its settings depend on its `type`: `sort` for table views, `groupBy` and `columns` for kanban views. */
export type CreateViewInput = { groupId: string; name: string; entityType: string; filter?: { [key: string]: unknown } | null; visibleFields?: (string)[]; position?: { after: string | null } | { before: string | null }; type: "table"; sort?: { field: string; direction: "asc" | "desc" } } | { groupId: string; name: string; entityType: string; filter?: { [key: string]: unknown } | null; visibleFields?: (string)[]; position?: { after: string | null } | { before: string | null }; type: "kanban"; groupBy: string; columns?: ({ option: string | null; hidden?: boolean })[] };

/** The settings of the view to change. The others are kept. A view never changes group, entity type or type. */
export type UpdateViewInput = {
  /** The name of the view, as shown in the app. */
  name?: string;
  /** The filter of the view, `null` or absent for no filter. Unlike the search endpoints, the filter is a list of conditions. */
  filter?: { [key: string]: unknown } | null;
  /** The fields shown by the view, in display order, with the same keys as the filter, at most 100. The name column is always shown and is never listed. */
  visibleFields?: (string)[];
  /** Table views only. */
  sort?: { field: string; direction: "asc" | "desc" };
  /** Kanban views only. Without `columns`, the columns are kept when the field is the current one, and reset to the options of the new field otherwise, with the "No value" column hidden if it was. */
  groupBy?: string;
  /** Kanban views only. The columns, in display order: every option of the `groupBy` field once, plus `null` for the "No value" column. */
  columns?: ({ option: string | null; hidden?: boolean })[];
  /** Where the view goes among the views of its group: `{ "after": <viewId> }`, `{ "before": <viewId> }`, `{ "after": null }` for the first position or `{ "before": null }` for the last one. */
  position?: { after: string | null } | { before: string | null };
};
