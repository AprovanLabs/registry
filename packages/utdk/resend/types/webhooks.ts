import type { CreateWebhookResponse, DeleteWebhookResponse, GetWebhookEventResponse, GetWebhookResponse, ListWebhookEventAttemptsResponse, ListWebhookEventsResponse, ListWebhooksResponse, ReplayWebhookEventResponse, RotateWebhookSigningSecretResponse, UpdateWebhookResponse } from "./schemas.js";

export type WebhooksOperations = {
  /**
   * Retrieve a list of webhooks
   */
  list: (input: {
    /** Maximum number of webhooks to return. */
    limit?: number;
    /** Pagination cursor to fetch results after this webhook ID. Cannot be used with 'before'. */
    after?: string;
    /** Pagination cursor to fetch results before this webhook ID. Cannot be used with 'after'. */
    before?: string;
  }) => Promise<ListWebhooksResponse>;

  /**
   * Create a new webhook
   */
  create: (input: {
    /** The URL where webhook events will be sent. */
    endpoint: string;
    /** Array of event types to subscribe to. */
    events: (string)[];
  }) => Promise<CreateWebhookResponse>;

  /**
   * Retrieve a single webhook
   */
  get: (input: {
    /** The Webhook ID. */
    webhook_id: string;
  }) => Promise<GetWebhookResponse>;

  /**
   * Update an existing webhook
   */
  update: (input: {
    /** The URL where webhook events will be sent. */
    endpoint?: string;
    /** Array of event types to subscribe to. */
    events?: (string)[];
    /** The status of the webhook. */
    status?: "enabled" | "disabled";
    /** The Webhook ID. */
    webhook_id: string;
  }) => Promise<UpdateWebhookResponse>;

  /**
   * Remove an existing webhook
   */
  remove: (input: {
    /** The Webhook ID. */
    webhook_id: string;
  }) => Promise<DeleteWebhookResponse>;

  /**
   * Generates a new signing secret for the webhook and returns it. Payloads delivered after the rotation are signed with the new secret. The previous secret keeps verifying payloads for 24 hours, so both secrets are accepted during that window. A webhook that does not exist or was removed returns a 404 not_found.
   */
  rotateSigningSecret: (input: {
    /** The Webhook ID. */
    webhook_id: string;
  }) => Promise<RotateWebhookSigningSecretResponse>;

  /**
   * Retrieve a list of webhook events
   */
  listEvents: (input: {
    /** The Webhook ID. */
    webhook_id: string;
    /** Number of items to return. */
    limit?: number;
    /** Return items after this cursor. */
    after?: string;
  }) => Promise<ListWebhookEventsResponse>;

  /**
   * Retrieve a single webhook event
   */
  getEvent: (input: {
    /** The Webhook ID. */
    webhook_id: string;
    /** The Webhook Event ID. */
    event_id: string;
  }) => Promise<GetWebhookEventResponse>;

  /**
   * Queues one more delivery of the event to the webhook. The event must be retrievable through the get event endpoint and the webhook must be enabled; a disabled webhook returns a 422 validation_error. A manual replay does not schedule automatic retries.
   */
  replayEvent: (input: {
    /** The Webhook ID. */
    webhook_id: string;
    /** The Webhook Event ID. */
    event_id: string;
  }) => Promise<ReplayWebhookEventResponse>;

  /**
   * Retrieve a list of webhook event attempts
   */
  listEventAttempts: (input: {
    /** The Webhook ID. */
    webhook_id: string;
    /** The Webhook Event ID. */
    event_id: string;
    /** Number of items to return. */
    limit?: number;
    /** Return items after this cursor. */
    after?: string;
  }) => Promise<ListWebhookEventAttemptsResponse>;
};
