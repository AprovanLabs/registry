import type { AddInboxThreadLabelsResponseSuccess, CreateInboxDraftResponseSuccess, CreateInboxLabelResponseSuccess, CreateInboxResponseSuccess, ForwardInboxThreadEmailResponseSuccess, GetInboxAgentResponseSuccess, GetInboxDraftResponseSuccess, GetInboxResponseSuccess, GetInboxThreadEmailResponseSuccess, GetInboxThreadResponseSuccess, ListInboxDraftsResponseSuccess, ListInboxLabelsResponseSuccess, ListInboxThreadEmailsResponseSuccess, ListInboxThreadsResponseSuccess, ListInboxesResponseSuccess, RemoveInboxDraftResponseSuccess, RemoveInboxLabelResponseSuccess, RemoveInboxResponseSuccess, RemoveInboxThreadLabelResponseSuccess, RemoveInboxThreadResponseSuccess, ReplyInboxThreadEmailOptions, ReplyInboxThreadEmailResponseSuccess, SearchInboxThreadsResponseSuccess, SendInboxDraftResponseSuccess, SetInboxThreadLabelsResponseSuccess, UpdateInboxAgentOptions, UpdateInboxAgentResponseSuccess, UpdateInboxDraftOptions, UpdateInboxDraftResponseSuccess, UpdateInboxLabelResponseSuccess, UpdateInboxOptions, UpdateInboxResponseSuccess, UpdateInboxThreadOptions, UpdateInboxThreadResponseSuccess } from "./schemas.js";

export type InboxesOperations = {
  /**
   * Returns the inboxes of the team, newest first. The list items carry fewer fields than a single inbox. Retrieve an inbox to get all its fields. The `after` and `before` cursors take an inbox ID, and only one of them can be passed, or the request returns a 422. A value that is not a UUID returns a 422, and an unknown ID returns a 404.
   */
  list: (input: {
    /** Number of items to return. */
    limit?: number;
    /** Return items after this cursor. */
    after?: string;
    /** Return items before this cursor. */
    before?: string;
  }) => Promise<ListInboxesResponseSuccess>;

  /**
   * Creates an inbox that sends and receives email at an address on one of your domains. The domain must belong to the team. Without `forwarding`, the domain must have receiving enabled, with DKIM and SPF verified and the inbound MX record verified or pending. With `forwarding` set to `true`, the domain only needs DKIM and SPF verified for sending, and Resend generates a `receiving_address` on the team inbound domain, and a team without an inbound domain gets a 422. A domain that does not meet these rules returns a 422 validation_error. An address or receiving address that is already in use returns a 409. A team that has reached the inbox limit of its plan returns a 403 validation_error. A blocked account returns a 451.
   */
  create: (input: {
    /** The inbox email address on one of your domains. The API trims and lowercases it. The part before the `@` is at most 64 characters and contains only letters, numbers, and `. _ % -`. A `+` returns a 422. It cannot start or end with a dot or contain two dots in a row. */
    email_address: string;
    /** Internal name for the inbox. Recipients do not see it. Max 64 characters. Defaults to `email_address`. */
    name?: string;
    /** The name recipients see when mail is sent from this inbox. A plain name, not a `Name <email>` address. Max 78 characters. It cannot contain a colon, `<`, `>`, line breaks, or other control characters. An email address inside the name must be on a domain the team has verified for sending. An empty string leaves it unset. */
    from_name?: string;
    /** When `true`, Resend provisions a receiving address so you can receive mail without adding an MX record. The address is returned in `receiving_address`. */
    forwarding?: boolean;
  }) => Promise<CreateInboxResponseSuccess>;

  /**
   * Retrieve a single inbox by ID or email address
   */
  get: (input: {
    /** The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404. */
    inbox_id: string;
  }) => Promise<GetInboxResponseSuccess>;

  /**
   * Updates the internal name of the inbox or the name recipients see when mail is sent from it. At least one of `name` or `from_name` is required.
   */
  update: (input: {
    body: UpdateInboxOptions;
    /** The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404. */
    inbox_id: string;
  }) => Promise<UpdateInboxResponseSuccess>;

  /**
   * Removes the inbox. An inbox that does not exist or was already removed returns a 404 not_found.
   */
  remove: (input: {
    /** The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404. */
    inbox_id: string;
  }) => Promise<RemoveInboxResponseSuccess>;

  /**
   * Returns the agent settings of the inbox. An inbox without a configured agent returns empty settings: `instructions` and `tone` are null and `actions` is an empty array.
   */
  getAgent: (input: {
    /** The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404. */
    inbox_id: string;
  }) => Promise<GetInboxAgentResponseSuccess>;

  /**
   * Updates the agent settings of the inbox. The agent is created when the inbox has none. Omitted fields keep their current value.
   */
  updateAgent: (input: {
    body: UpdateInboxAgentOptions;
    /** The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404. */
    inbox_id: string;
  }) => Promise<UpdateInboxAgentResponseSuccess>;

  /**
   * Returns every label on the inbox, oldest first. The list is not paginated.
   */
  listLabels: (input: {
    /** The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404. */
    inbox_id: string;
  }) => Promise<ListInboxLabelsResponseSuccess>;

  /**
   * A label is a named, colored tag that belongs to one inbox. An inbox can have at most 100 labels. Label names are unique per inbox, compared without case. A duplicate name or a full inbox returns a 422 validation_error.
   */
  createLabel: (input: {
    /** The name of the label. Max 64 characters. Leading and trailing whitespace is trimmed. Must not match another label on the inbox, compared without case. */
    name: string;
    /** The color of the label, as a `#RRGGBB` hex color. It is stored in uppercase. When omitted, a random color from the dashboard palette is used. */
    color?: string;
    /** The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404. */
    inbox_id: string;
  }) => Promise<CreateInboxLabelResponseSuccess>;

  /**
   * Renames or recolors a label. Omitted fields keep their current value. A new name must not match another label on the inbox, compared without case, or the request returns a 422 validation_error.
   */
  updateLabel: (input: {
    /** A new name for the label. Max 64 characters. Leading and trailing whitespace is trimmed. Must not match another label on the inbox, compared without case. */
    name?: string;
    /** A new color for the label, as a `#RRGGBB` hex color. It is stored in uppercase. */
    color?: string;
    /** The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404. */
    inbox_id: string;
    /** The Label ID. */
    label_id: string;
  }) => Promise<UpdateInboxLabelResponseSuccess>;

  /**
   * Deletes the label and removes it from every thread that carries it.
   */
  removeLabel: (input: {
    /** The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404. */
    inbox_id: string;
    /** The Label ID. */
    label_id: string;
  }) => Promise<RemoveInboxLabelResponseSuccess>;

  /**
   * Returns the threads in an inbox, most recently active first. A thread is a conversation made up of one or more emails. The `after` and `before` cursors take a thread ID, and only one of them can be passed. A cursor that is not a UUID, such as a date, returns a 422 validation_error. A cursor thread that is not in the selected folders returns a 404. To find threads by text, sender, recipient, attachment, or date, use the search threads endpoint.
   */
  listThreads: (input: {
    /** The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404. */
    inbox_id: string;
    /** Comma-separated folders to list, for example `inbox,sent`. Repeating the parameter returns a 422 validation_error. A thread is returned when any of its emails is in one of the folders, so a thread in `inbox` with an email you sent matches both `inbox` and `sent`. Defaults to `inbox`, or to `inbox,archive,sent` when `labels` is set. `spam` and `trash` are only included when you name them. */
    folders?: ("inbox" | "archive" | "spam" | "sent" | "trash")[];
    /** Comma-separated label IDs. Returns threads with any of these labels. Up to 50 IDs. An ID that does not exist in the inbox returns a 404. Repeating the parameter returns a 422 validation_error. */
    labels?: (string)[];
    /** `true` returns threads where every email is read. `false` returns threads with at least one unread email. Only the literal values `true` and `false` are accepted. */
    read?: boolean;
    /** Number of items to return. */
    limit?: number;
    /** Return items after this cursor. */
    after?: string;
    /** Return items before this cursor. */
    before?: string;
  }) => Promise<ListInboxThreadsResponseSuccess>;

  /**
   * Finds threads by the text of their emails, who sent or received them, whether they have attachments, and their dates. Results are ordered by latest activity, newest first, and paginate like the list threads endpoint, so a cursor that is not a thread ID returns a 422. Search can be up to about a minute behind new emails. Different parameters combine, so a thread must match all of them. `folders`, `labels`, and `read` apply to the thread. `query`, `from`, `to`, `cc`, `bcc`, `has_attachment`, `start_date`, and `end_date` must all match the same email in the thread. When any of these email filters is set, the matching email must itself be in one of `folders`. For `sent`, that means an email the inbox sent. When more than 10,000 threads match, search covers the 10,000 with the newest matching email.
   */
  searchThreads: (input: {
    /** The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404. */
    inbox_id: string;
    /** Free text to search for in the subject, body, sender, recipients, and attachment names. Every word must match. Wrap words in double quotes to match an exact phrase. Start a word or quoted phrase with `-` to exclude it. Max 256 characters and 32 words. */
    query?: string;
    /** Comma-separated senders. Each value matches part of the sender's address or name, without case. Returns threads that match any of them. Up to 20 values. Repeating the parameter returns a 422 validation_error. */
    from?: (string)[];
    /** Comma-separated recipients, matched the same way as `from`. Up to 20 values. Repeating the parameter returns a 422 validation_error. */
    to?: (string)[];
    /** Comma-separated CC recipients, matched the same way as `from`. Up to 20 values. Repeating the parameter returns a 422 validation_error. */
    cc?: (string)[];
    /** Comma-separated BCC recipients, matched the same way as `from`. Up to 20 values. Repeating the parameter returns a 422 validation_error. */
    bcc?: (string)[];
    /** `true` matches emails with an attachment. `false` matches emails without one. Only the literal values `true` and `false` are accepted. */
    has_attachment?: boolean;
    /** Matches emails sent on or after this date. Accepts a date like `2026-09-01` or an ISO 8601 timestamp, in UTC unless the timestamp has an offset. An empty value returns a 422. */
    start_date?: string;
    /** Matches emails sent on or before this date. Same formats as `start_date`. A date covers that whole day, so `start_date=2026-09-01&end_date=2026-09-30` covers all of September. A timestamp is used as given. An `end_date` before `start_date` returns a 422 validation_error. An empty value returns a 422. */
    end_date?: string;
    /** Comma-separated folders to search, for example `inbox,sent`. Repeating the parameter returns a 422 validation_error. A thread is returned when any of its emails is in one of the folders. Defaults to `inbox`, or to `inbox,archive,sent` when `labels` is set. `spam` and `trash` are only included when you name them. */
    folders?: ("inbox" | "archive" | "spam" | "sent" | "trash")[];
    /** Comma-separated label IDs. Returns threads with any of these labels. Up to 50 IDs. An ID that does not exist in the inbox returns a 404. Repeating the parameter returns a 422 validation_error. */
    labels?: (string)[];
    /** `true` returns threads where every email is read. `false` returns threads with at least one unread email. Only the literal values `true` and `false` are accepted. */
    read?: boolean;
    /** Number of items to return. */
    limit?: number;
    /** Return items after this cursor. */
    after?: string;
    /** Return items before this cursor. */
    before?: string;
  }) => Promise<SearchInboxThreadsResponseSuccess>;

  /**
   * Returns the thread summary. The emails in the thread are listed with the list thread emails endpoint.
   */
  getThread: (input: {
    /** The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404. */
    inbox_id: string;
    /** The Thread ID. */
    thread_id: string;
  }) => Promise<GetInboxThreadResponseSuccess>;

  /**
   * Marks a thread read or unread, or moves it to a folder. At least one of `read` or `folder` is required. To change the labels of a thread, use the add, set, and remove thread labels endpoints. This endpoint ignores the removed `add_label_ids` and `remove_label_ids` fields, so a body with only those fields returns a 422 validation_error. Moving a thread out of `trash` restores it and clears its deletion deadline. The changes apply in this order: `read`, then `folder`. They are not atomic.
   */
  updateThread: (input: {
    body: UpdateInboxThreadOptions;
    /** The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404. */
    inbox_id: string;
    /** The Thread ID. */
    thread_id: string;
  }) => Promise<UpdateInboxThreadResponseSuccess>;

  /**
   * Moves the thread to `trash` and schedules it for deletion in 30 days. This is reversible. To restore the thread, update its `folder` to `inbox`, `archive`, or `spam`, which also clears the deletion deadline.
   */
  removeThread: (input: {
    /** The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404. */
    inbox_id: string;
    /** The Thread ID. */
    thread_id: string;
  }) => Promise<RemoveInboxThreadResponseSuccess>;

  /**
   * Applies one or more labels to the thread. Labels already on the thread stay on it. The response lists every label on the thread after the change. A label ID that is not a label of the inbox returns a 404 `Label not found.`, and nothing changes. A thread that does not exist in the inbox returns a 404 `Thread not found.`. To replace the labels of the thread, use the set thread labels endpoint.
   */
  addThreadLabels: (input: {
    /** The IDs of the labels to apply to the thread. Between 1 and 10 IDs, each a label of the inbox. */
    labels: (string)[];
    /** The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404. */
    inbox_id: string;
    /** The Thread ID. */
    thread_id: string;
  }) => Promise<AddInboxThreadLabelsResponseSuccess>;

  /**
   * Replaces every label on the thread with the given labels, in one atomic change. Labels on the thread that are not in the list are taken off it. The labels themselves are kept. An empty array takes every label off the thread. The response lists every label on the thread after the change. A label ID that is not a label of the inbox returns a 404 `Label not found.`, and nothing changes. A thread that does not exist in the inbox returns a 404 `Thread not found.`.
   */
  setThreadLabels: (input: {
    /** The IDs of the labels the thread carries after the change. Up to 100 IDs, each a label of the inbox. Pass an empty array to take every label off the thread. */
    labels: (string)[];
    /** The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404. */
    inbox_id: string;
    /** The Thread ID. */
    thread_id: string;
  }) => Promise<SetInboxThreadLabelsResponseSuccess>;

  /**
   * Takes one label off the thread. The label itself is kept, and stays on every other thread that carries it. To delete the label, use the remove inbox label endpoint. The response lists every label on the thread after the change. A label that is not on the thread returns a 200 with the current labels. A label ID that is not a label of the inbox returns a 404 `Label not found.`. A thread that does not exist in the inbox returns a 404 `Thread not found.`.
   */
  removeThreadLabel: (input: {
    /** The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404. */
    inbox_id: string;
    /** The Thread ID. */
    thread_id: string;
    /** The Label ID. */
    label_id: string;
  }) => Promise<RemoveInboxThreadLabelResponseSuccess>;

  /**
   * Returns the messages of a thread, oldest first. Pass the `id` of the last message as `after` to get the next, newer page. Pass the `id` of the first message as `before` to get the previous, older page. Passing both `after` and `before`, or a cursor that is not a UUID, returns a 422. A cursor that is not a message of the thread returns a 404.
   */
  listThreadEmails: (input: {
    /** The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404. */
    inbox_id: string;
    /** The Thread ID. */
    thread_id: string;
    /** Number of items to return. */
    limit?: number;
    /** Return items after this cursor. */
    after?: string;
    /** Return items before this cursor. */
    before?: string;
  }) => Promise<ListInboxThreadEmailsResponseSuccess>;

  /**
   * Retrieve a single thread email
   */
  getThreadEmail: (input: {
    /** The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404. */
    inbox_id: string;
    /** The Thread ID. */
    thread_id: string;
    /** The Email ID, as returned in `data[].id` by the list thread emails endpoint. */
    email_id: string;
  }) => Promise<GetInboxThreadEmailResponseSuccess>;

  /**
   * Sends a reply from the inbox address right away, with no stored draft. The `to` recipients come from the message you reply to. For a message the inbox received, the reply goes to its `Reply-To` addresses, or to its sender when it has no `Reply-To`. For a message the inbox sent, the reply goes to that message's `to` recipients. Set `reply_all` to also copy the other recipients of the message. The reply threads under the message through the `In-Reply-To` and `References` headers. When no recipient can be found for the reply, the request returns a 422. The whole email, encoded, can be at most 40 MB, or the request returns a 422.
   */
  replyThreadEmail: (input: {
    body: ReplyInboxThreadEmailOptions;
    /** The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404. */
    inbox_id: string;
    /** The Thread ID. */
    thread_id: string;
    /** The Email ID of the message to reply to, as returned in `data[].id` by the list thread emails endpoint. */
    email_id: string;
    /** A unique key for the request, so the reply is sent only once. A retry with the same key within 24 hours returns the first successful (2xx) response, with the `idempotent-replayed: true` header. A failed request is not stored, so it can be retried with the same key. Reusing the key with a different body, or while the first request is still running, returns a 409. An empty key, or one longer than 256 characters, returns a 400 `invalid_idempotency_key`. [Learn more](https://resend.com/docs/dashboard/emails/idempotency-keys) */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<ReplyInboxThreadEmailResponseSuccess>;

  /**
   * Forwards a message from the inbox address right away, with no stored draft. The original message is quoted under a forwarded-message banner, below the optional `html` or `text` note. The attachments of the original message are sent with the forward, together with any `attachments` you add. The request returns a 422 when they exceed 25 MB of `content` in total. An original attachment that was sent from a URL (`path`) cannot be forwarded, and the request returns a 422. The whole email, encoded, can be at most 40 MB, or the request returns a 422.
   */
  forwardThreadEmail: (input: {
    /** Recipient email address. For multiple addresses, send as an array of strings. Must name at least one address. `to`, `cc` and `bcc` combined cannot exceed 50 recipients. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422. */
    to: string | (string)[];
    /** CC recipient email address. For multiple addresses, send as an array of strings. Counts toward the 50-recipient limit. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422. */
    cc?: string | (string)[] | null;
    /** BCC recipient email address. For multiple addresses, send as an array of strings. Counts toward the 50-recipient limit. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422. */
    bcc?: string | (string)[] | null;
    /** An HTML note sent above the quoted original. */
    html?: string;
    /** A plain-text note sent above the quoted original. */
    text?: string;
    /** The subject of the forward. Cannot be only whitespace or contain a line break. When omitted, the thread subject is used, prefixed with `Fwd:` if it does not already start with it. */
    subject?: string;
    /** Files to attach, as on `POST /emails`. Each one needs `content` or `path`. They share one limit with the attachments of the original message, which the forward also sends. Together they can have at most 25 MB of `content`. A `path` file does not count toward the 25 MB, because it is fetched when the email is sent. An empty file, a blocked file type, a `path` that does not start with `http` or that starts with `http://localhost:`, or a `content_type` that is not a valid MIME type returns a 422. Other `path` problems fail the email when it is sent, not the request. */
    attachments?: unknown[] | null;
    /** Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers. */
    headers?: { [key: string]: unknown } | null;
    /** The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404. */
    inbox_id: string;
    /** The Thread ID. */
    thread_id: string;
    /** The Email ID of the message to forward, as returned in `data[].id` by the list thread emails endpoint. */
    email_id: string;
    /** A unique key for the request, so the forward is sent only once. A retry with the same key within 24 hours returns the first successful (2xx) response, with the `idempotent-replayed: true` header. A failed request is not stored, so it can be retried with the same key. Reusing the key with a different body, or while the first request is still running, returns a 409. An empty key, or one longer than 256 characters, returns a 400 `invalid_idempotency_key`. [Learn more](https://resend.com/docs/dashboard/emails/idempotency-keys) */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<ForwardInboxThreadEmailResponseSuccess>;

  /**
   * Returns the unsent drafts on the inbox, most recently updated first. The `after` and `before` cursors take a Draft ID from the current page, and only one of them can be passed. A cursor that is not a UUID, or both cursors together, return a 422. A cursor that is not an unsent draft on this inbox returns a 404.
   */
  listDrafts: (input: {
    /** The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404. */
    inbox_id: string;
    /** Number of items to return. */
    limit?: number;
    /** Return items after this cursor. */
    after?: string;
    /** Return items before this cursor. */
    before?: string;
  }) => Promise<ListInboxDraftsResponseSuccess>;

  /**
   * Creates an unsent draft on the inbox. Omit `thread_id` and `reply_to_email_id` for a draft that starts a new thread. Pass both together for a reply draft in an existing thread. A reply draft without `to` is addressed to the sender of the email it replies to, or to its Reply-To when set. For an email the inbox sent, it defaults to that email's `to` recipients. Send `to: []` to leave it empty. At least one of `to`, `cc`, `bcc`, `subject`, `text`, `html` or `attachments` must be non-empty. The combined recipients of `to`, `cc` and `bcc` cannot exceed 50. Attachments are stored on the draft, so a `path` file is downloaded when the request is made. Returns 201 for a new draft. Only one unsent reply draft can target an email, so a reply draft request for an email that already has one returns 200 with the ID of the existing draft. An unknown `thread_id`, or a `reply_to_email_id` that is not in that thread, returns a 404. That request ignores every other field, except `attachments`, which replaces the attachments of the existing draft when sent. A reply draft created without `subject` stores an empty subject. When it is sent, it takes the thread subject, prefixed with `Re:` when it does not already start with it.
   */
  createDraft: (input: {
    /** The recipients. For multiple addresses, send an array of strings. Each value can include a friendly name, for example `Ada Lovelace <ada@example.org>`. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422. */
    to?: string | (string)[] | null;
    /** The CC recipients. For multiple addresses, send an array of strings. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422. */
    cc?: string | (string)[] | null;
    /** The BCC recipients. For multiple addresses, send an array of strings. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422. */
    bcc?: string | (string)[] | null;
    /** The subject. Max 2000 characters. A string that is only whitespace, or that contains a line break, is rejected. */
    subject?: string | null;
    /** The HTML body. */
    html?: string | null;
    /** The plain text body. */
    text?: string | null;
    /** Files to store on the draft. Each one needs a `filename` and either `content` or a `path` URL. A `path` file is downloaded when the request is made and stored on the draft. When both are sent, `path` is ignored. A `content_id` returns a 422. The files on a draft, downloaded ones included, can total at most 25 MB. A `path` that does not start with `http` or `https`, or that cannot be downloaded, returns a 422, and so does a request whose downloads take more than 20 seconds together. An empty file or a blocked file type returns a 422. */
    attachments?: unknown[] | null;
    /** The Thread ID to reply in. Must be sent with `reply_to_email_id`. */
    thread_id?: string;
    /** The Email ID to reply to, as returned in `data[].id` by the list thread emails endpoint. Must be sent with `thread_id`. */
    reply_to_email_id?: string;
    /** The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404. */
    inbox_id: string;
    /** A unique key for the request, so the draft is created only once. A retry with the same key within 24 hours returns the first successful (2xx) response, with the `idempotent-replayed: true` header. A failed request is not stored, so it can be retried with the same key. Reusing the key with a different body, or while the first request is still running, returns a 409. An empty key, or one longer than 256 characters, returns a 400 `invalid_idempotency_key`. [Learn more](https://resend.com/docs/dashboard/emails/idempotency-keys) */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<CreateInboxDraftResponseSuccess>;

  /**
   * Retrieve a single draft
   */
  getDraft: (input: {
    /** The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404. */
    inbox_id: string;
    /** The Draft ID. */
    draft_id: string;
  }) => Promise<GetInboxDraftResponseSuccess>;

  /**
   * Updates the content of an unsent draft. Omitted fields are left unchanged. Send at least one of `to`, `cc`, `bcc`, `subject`, `text`, `html` or `attachments`. Sending `attachments` replaces every attachment on the draft. A request that sets `text` or `html` replaces the whole body. The body part you omit from that request becomes `null`. The merged draft must still contain at least one non-empty field, and its combined recipients cannot exceed 50. A draft that was already sent, or that changed during the request, returns a 409. The response holds only the Draft ID. Retrieve the draft to read its content.
   */
  updateDraft: (input: {
    body: UpdateInboxDraftOptions;
    /** The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404. */
    inbox_id: string;
    /** The Draft ID. */
    draft_id: string;
  }) => Promise<UpdateInboxDraftResponseSuccess>;

  /**
   * Discards an unsent draft. A draft that was already sent, or that changed during the request, returns a 409.
   */
  removeDraft: (input: {
    /** The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404. */
    inbox_id: string;
    /** The Draft ID. */
    draft_id: string;
  }) => Promise<RemoveInboxDraftResponseSuccess>;

  /**
   * Sends the draft from the inbox address. A reply draft is sent in its thread. A draft without a thread starts a new thread. The draft must have at least one `to` recipient and `html` or `text`, or the request returns a 422. A standalone draft also needs a non-empty `subject`. A reply draft with an empty `subject` is sent with the thread subject, prefixed with `Re:` when it does not already start with it. A draft that was already sent returns a 409. The request body is optional and takes only `headers`. The whole email, encoded, can be at most 40 MB, or the request returns a 422.
   */
  sendDraft: (input: {
    /** Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers. */
    headers?: { [key: string]: unknown } | null;
    /** The Inbox ID or the inbox email address, such as `support@acme.com`. A value that contains `@` must be a valid email address, and any other value must be a UUID, or the request returns a 422. The address match is case-insensitive and never falls back to the inbox `name`. An address that matches no inbox returns a 404. */
    inbox_id: string;
    /** The Draft ID. */
    draft_id: string;
    /** A unique key for the request, so the draft is sent only once. A retry with the same key within 24 hours returns the first successful (2xx) response, with the `idempotent-replayed: true` header. A failed request is not stored, so it can be retried with the same key. Reusing the key with a different body, or while the first request is still running, returns a 409. An empty key, or one longer than 256 characters, returns a 400 `invalid_idempotency_key`. [Learn more](https://resend.com/docs/dashboard/emails/idempotency-keys) */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<SendInboxDraftResponseSuccess>;
};
