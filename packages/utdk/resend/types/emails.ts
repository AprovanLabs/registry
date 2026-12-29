import type { Attachment, CreateBatchEmailsResponse, Email, EmailTemplateInput, GetEmailsMetricsResponse, GetReceivedEmailResponse, ListAttachmentsResponse, ListEmailsResponse, ListReceivedEmailsResponse, RetrievedAttachment, SendEmailRequest, SendEmailResponse, ShareEmailResponse, Tag, UpdateEmailResponse } from "./schemas.js";

export type EmailsOperations = {
  /**
   * Retrieve a list of emails
   */
  list: (input: {
    /** Number of items to return. */
    limit?: number;
    /** Return items after this cursor. */
    after?: string;
    /** Return items before this cursor. */
    before?: string;
  }) => Promise<ListEmailsResponse>;

  /**
   * Send an email
   */
  send: (input: {
    /** Sender email address. To include a friendly name, use the format "Your Name <sender@domain.com>". */
    from: string;
    /** Recipient email address. For multiple addresses, send as an array of strings. Max 50. */
    to: string | (string)[];
    /** Email subject. */
    subject: string;
    /** Bcc recipient email address. For multiple addresses, send as an array of strings. */
    bcc?: string | (string)[];
    /** Cc recipient email address. For multiple addresses, send as an array of strings. */
    cc?: string | (string)[];
    /** Reply-to email address. For multiple addresses, send as an array of strings. */
    reply_to?: string | (string)[];
    /** The HTML version of the message. */
    html?: string;
    /** The plain text version of the message. */
    text?: string;
    template?: EmailTemplateInput & unknown;
    /** Custom headers to add to the email. */
    headers?: { [key: string]: unknown };
    /** Schedule email to be sent later. The date should be in ISO 8601 format. */
    scheduled_at?: string;
    attachments?: (Attachment)[];
    tags?: (Tag)[];
    /** The topic ID to scope the email to. If the recipient is a contact and opted-in to the topic, the email is sent. If opted-out, the email is not sent. If the recipient is not a contact, the email is sent if the topic's default subscription is opt_in. */
    topic_id?: string;
    /** A unique identifier for the request to ensure emails are only sent once. [Learn more](https://resend.com/docs/dashboard/emails/idempotency-keys) */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<SendEmailResponse>;

  /**
   * Retrieve a single email
   */
  get: (input: {
    /** The ID of the email. */
    email_id: string;
  }) => Promise<Email>;

  /**
   * Update a single email
   */
  update: (input: {
    /** Schedule email to be sent later. The date should be in ISO 8601 format. */
    scheduled_at: string;
    /** The ID of the email. */
    email_id: string;
  }) => Promise<UpdateEmailResponse>;

  /**
   * Cancel the schedule of the e-mail.
   */
  cancel: (input: {
    /** The ID of the email. */
    email_id: string;
  }) => Promise<UpdateEmailResponse>;

  /**
   * Create a shareable link for a sent or received email.
   */
  share: (input: {
    /** How long the link stays valid for, as a duration like `10m`, `2 hours`, or `1 day`. Defaults to `48h` and cannot exceed 48 hours. */
    expires_in?: string;
    /** The ID of the email. */
    email_id: string;
  }) => Promise<ShareEmailResponse>;

  /**
   * Trigger up to 100 batch emails at once.
   */
  sendBatch: (input: {
    body?: (SendEmailRequest)[];
    /** A unique identifier for the request to ensure emails are only sent once. [Learn more](https://resend.com/docs/dashboard/emails/idempotency-keys) */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<CreateBatchEmailsResponse>;

  /**
   * Retrieve a list of attachments for a sent email
   */
  listAttachments: (input: {
    /** The ID of the email. */
    email_id: string;
    /** Maximum number of attachments to return. */
    limit?: number;
    /** Pagination cursor to fetch results after this attachment ID. Cannot be used with 'before'. */
    after?: string;
    /** Pagination cursor to fetch results before this attachment ID. Cannot be used with 'after'. */
    before?: string;
  }) => Promise<ListAttachmentsResponse>;

  /**
   * Retrieve a single attachment for a sent email
   */
  getAttachment: (input: {
    /** The ID of the email. */
    email_id: string;
    /** The ID of the attachment. */
    attachment_id: string;
  }) => Promise<RetrievedAttachment>;

  /**
   * Retrieve a list of received emails
   */
  listReceiving: (input: {
    /** Maximum number of received emails to return. */
    limit?: number;
    /** Pagination cursor to fetch results after this email ID. Cannot be used with 'before'. */
    after?: string;
    /** Pagination cursor to fetch results before this email ID. Cannot be used with 'after'. */
    before?: string;
    /** Comma-separated recipient addresses. Each value must exactly match the envelope recipient, with case. Returns emails that match any of them. Up to 20 values. Repeating the parameter returns a 422 validation_error. */
    to?: (string)[];
    /** Matches emails received on or after this date. Accepts a date like `2026-09-01` or an ISO 8601 timestamp, in UTC unless the timestamp has an offset. */
    start_date?: string;
    /** Matches emails received on or before this date. Same formats as `start_date`. A date covers that whole day, so `start_date=2026-09-01&end_date=2026-09-30` covers all of September. A timestamp is used as given. An `end_date` before `start_date` returns a 422 validation_error. A range entirely outside your data retention also returns a 422. */
    end_date?: string;
  }) => Promise<ListReceivedEmailsResponse>;

  /**
   * Retrieve a single received email
   */
  getReceiving: (input: {
    /** The ID of the received email. */
    email_id: string;
    /** How inline images appear in `html`. `data_uri` embeds them as base64 `data:` URIs. `cid` keeps the `cid:` references, which match the `content_id` of the attachments. Check `html_format` in the response for the form the API returned. */
    html_format?: "data_uri" | "cid";
  }) => Promise<GetReceivedEmailResponse>;

  /**
   * Retrieve a list of attachments for a received email
   */
  listReceivingAttachments: (input: {
    /** The ID of the received email. */
    email_id: string;
    /** Maximum number of attachments to return. */
    limit?: number;
    /** Pagination cursor to fetch results after this attachment ID. Cannot be used with 'before'. */
    after?: string;
    /** Pagination cursor to fetch results before this attachment ID. Cannot be used with 'after'. */
    before?: string;
  }) => Promise<ListAttachmentsResponse>;

  /**
   * Retrieve a single attachment for a received email
   */
  getReceivingAttachment: (input: {
    /** The ID of the received email. */
    email_id: string;
    /** The ID of the attachment. */
    attachment_id: string;
  }) => Promise<RetrievedAttachment>;

  /**
   * Retrieve account-level email metrics
   */
  metrics: (input: {
    /** The start of the date range, as an ISO 8601 date or datetime. Must be on or before `end_date`. Defaults to 6 days before `end_date`. */
    start_date?: string;
    /** The end of the date range, as an ISO 8601 date or datetime. Values in the future are clamped to the current time. Defaults to now. */
    end_date?: string;
    /** The IANA timezone (e.g. `America/New_York`) used to bucket periods when `period` is in `dimensions`. */
    timezone?: string;
    /** The bucket size used when `period` is in `dimensions`. The date range can't produce more than 10,000 periods at the chosen granularity. */
    granularity?: "hourly" | "daily" | "weekly" | "monthly";
    /** List of metrics to include in the response. Defaults to all metrics. Accepts a comma-separated value, the parameter repeated, or a mix of both. */
    metrics?: ("received" | "delivered" | "complained" | "suppressed" | "bounced" | "bounced_transient" | "bounced_permanent" | "bounced_undetermined" | "opened" | "clicked" | "unsubscribed" | "delivery_delayed" | "failed" | "sent" | "unique_opened" | "unique_clicked" | "delivery_rate" | "open_rate" | "click_rate" | "bounce_rate" | "complaint_rate" | "unsubscribe_rate")[];
    /** List of dimensions to break the response down by. `email` cannot be combined with `broadcast`. Defaults to `[]`, returning a single `totals` row for the whole range, with no `data`. Accepts a comma-separated value, the parameter repeated, or a mix of both. */
    dimensions?: ("period" | "domain" | "email" | "broadcast")[];
    /** List of sending domain IDs to restrict the response to, up to 100. Accepts a comma-separated value, the parameter repeated, or a mix of both. */
    domain_id?: (string)[];
    /** List of email IDs to restrict the response to, up to 100. Cannot be combined with the `broadcast` dimension or `broadcast_id`. Accepts a comma-separated value, the parameter repeated, or a mix of both. */
    email_id?: (string)[];
    /** List of broadcast IDs to restrict the response to, up to 100. Cannot be combined with the `email` dimension or `email_id`. Accepts a comma-separated value, the parameter repeated, or a mix of both. */
    broadcast_id?: (string)[];
  }) => Promise<GetEmailsMetricsResponse>;
};
