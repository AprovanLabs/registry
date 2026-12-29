import type { CreateEventResponse, Event, ListEventsResponse, RemoveEventResponse, SendEventResponse, UpdateEventResponse } from "./schemas.js";

export type EventsOperations = {
  /**
   * Retrieve a list of events
   */
  list: (input: {
    /** Number of items to return. */
    limit?: number;
    /** Return items after this cursor. */
    after?: string;
    /** Return items before this cursor. */
    before?: string;
  }) => Promise<ListEventsResponse>;

  /**
   * Create an event
   */
  create: (input: {
    /** The name of the event. Cannot start with the reserved `resend:` prefix. */
    name: string;
    /** An optional flat key/type map defining the event payload schema. Supported types are `string`, `number`, `boolean`, and `date`. */
    schema?: { [key: string]: unknown } | null;
  }) => Promise<CreateEventResponse>;

  /**
   * Send an event
   */
  send: (input: {
    /** The name of the event to send. */
    event: string;
    /** The ID of the contact to associate with this event. Exactly one of `contact_id` or `email` must be provided. */
    contact_id?: string;
    /** The email address to associate with this event. Exactly one of `contact_id` or `email` must be provided. */
    email?: string;
    /** An optional payload of key/value pairs to include with the event. */
    payload?: { [key: string]: unknown };
    /** A unique key for the request, so the event starts Automation runs only once. Keys are scoped to the event name and the contact (`contact_id` or `email`, compared case-insensitively), so the same key with another event or contact is a separate request, and the same contact sent once by `contact_id` and once by `email` counts as two requests. A retry with the same key within 24 hours returns the first successful response, with the `idempotent-replayed: true` header, and starts no runs, even if the `payload` changed. A failed request is not stored, so it can be retried with the same key. Reusing the key while the first request is still running returns a 409. An empty key, or one longer than 256 characters, returns a 400 `invalid_idempotency_key`. [Learn more](https://resend.com/docs/dashboard/automations/trigger#avoid-duplicate-runs) */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<SendEventResponse>;

  /**
   * Retrieve a single event
   */
  get: (input: {
    /** The event ID (UUID) or event name. */
    identifier: string;
  }) => Promise<Event>;

  /**
   * Update an event
   */
  update: (input: {
    /** A flat key/type map defining the event payload schema. Set to `null` to clear the schema. Supported types are `string`, `number`, `boolean`, and `date`. */
    schema: { [key: string]: unknown } | null;
    /** The event ID (UUID) or event name. */
    identifier: string;
  }) => Promise<UpdateEventResponse>;

  /**
   * Delete an event
   */
  remove: (input: {
    /** The event ID (UUID) or event name. */
    identifier: string;
  }) => Promise<RemoveEventResponse>;
};
