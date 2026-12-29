import type { AddContactToSegmentResponseSuccess, CreateContactImportResponseSuccess, CreateContactResponseSuccess, GetContactImportResponseSuccess, GetContactResponseSuccess, GetContactTopicsResponseSuccess, ListContactImportsResponseSuccess, ListContactSegmentsResponseSuccess, ListContactsResponseSuccess, RemoveContactFromSegmentResponseSuccess, RemoveContactResponseSuccess, UpdateContactResponseSuccess, UpdateContactTopicsOptions, UpdateContactTopicsResponseSuccess } from "./schemas.js";

export type ContactsOperations = {
  /**
   * Retrieve a list of contacts
   */
  list: (input: {
    /** Number of items to return. */
    limit?: number;
    /** Return items after this cursor. */
    after?: string;
    /** Return items before this cursor. */
    before?: string;
  }) => Promise<ListContactsResponseSuccess>;

  /**
   * Create a new contact
   */
  create: (input: {
    /** Email address of the contact. */
    email: string;
    /** First name of the contact. */
    first_name?: string;
    /** Last name of the contact. */
    last_name?: string;
    /** The Contact's global subscription status. If set to true, the contact will be unsubscribed from all Broadcasts. */
    unsubscribed?: boolean;
    /** A map of custom property keys and values to create. */
    properties?: { [key: string]: string | number | null | undefined };
    /** Array of segment IDs to add the contact to. */
    segments?: ({ id?: string })[];
    /** Array of topic subscriptions for the contact. */
    topics?: ({ id?: string; subscription?: "opt_in" | "opt_out" })[];
    /** Unique identifier of the audience to which the contact belongs. */
    audience_id?: string;
  }) => Promise<CreateContactResponseSuccess>;

  /**
   * Retrieve a list of contact imports
   */
  listImports: (input: {
    /** Filter contact imports by status. */
    status?: "queued" | "in_progress" | "completed" | "failed";
    /** Number of items to return. */
    limit?: number;
    /** Return items after this cursor. */
    after?: string;
    /** Return items before this cursor. */
    before?: string;
  }) => Promise<ListContactImportsResponseSuccess>;

  /**
   * Create a contact import
   */
  createImport: (input: {
    /** CSV file to import. Maximum size is 50MB. */
    file: string;
    /** JSON-encoded object mapping contact fields and custom property keys to CSV column names. Supports `email`, `first_name`, `last_name`, `unsubscribed`, and `properties`. Custom property mappings can include `type` as `string`, `number`, or `boolean`; defaults to `string`. */
    column_map?: string;
    /** Strategy to use when an imported contact already exists. */
    on_conflict?: "upsert" | "skip";
    /** JSON-encoded array of segments to add imported contacts to. */
    segments?: string;
    /** JSON-encoded array of topic subscriptions to apply to imported contacts. Each `subscription` must be `opt_in` or `opt_out`. */
    topics?: string;
  }) => Promise<CreateContactImportResponseSuccess>;

  /**
   * Retrieve a single contact import
   */
  getImport: (input: {
    /** The Contact Import ID. */
    id: string;
  }) => Promise<GetContactImportResponseSuccess>;

  /**
   * Retrieve a single contact by ID or email
   */
  get: (input: {
    /** The Contact ID or email address. */
    id: string;
  }) => Promise<GetContactResponseSuccess>;

  /**
   * Update a single contact by ID or email
   */
  update: (input: {
    /** Email address of the contact. */
    email?: string;
    /** First name of the contact. */
    first_name?: string;
    /** Last name of the contact. */
    last_name?: string;
    /** The Contact's global subscription status. If set to true, the contact will be unsubscribed from all Broadcasts. */
    unsubscribed?: boolean;
    /** A map of custom property keys and values to update. */
    properties?: { [key: string]: string | number | boolean | null | undefined };
    /** The Contact ID or email address. */
    id: string;
  }) => Promise<UpdateContactResponseSuccess>;

  /**
   * Remove an existing contact by ID or email
   */
  remove: (input: {
    /** The Contact ID or email address. */
    id: string;
  }) => Promise<RemoveContactResponseSuccess>;

  /**
   * Retrieve a list of segments for a contact
   */
  listSegments: (input: {
    /** The Contact ID or email address. */
    contact_id: string;
    /** Number of items to return. */
    limit?: number;
    /** Return items after this cursor. */
    after?: string;
    /** Return items before this cursor. */
    before?: string;
  }) => Promise<ListContactSegmentsResponseSuccess>;

  /**
   * Add a contact to a segment
   */
  addSegment: (input: {
    /** The Contact ID or email address. */
    contact_id: string;
    /** The Segment ID. */
    segment_id: string;
  }) => Promise<AddContactToSegmentResponseSuccess>;

  /**
   * Remove a contact from a segment
   */
  removeSegment: (input: {
    /** The Contact ID or email address. */
    contact_id: string;
    /** The Segment ID. */
    segment_id: string;
  }) => Promise<RemoveContactFromSegmentResponseSuccess>;

  /**
   * Retrieve topics for a contact
   */
  listTopics: (input: {
    /** The Contact ID or email address. */
    contact_id: string;
    /** Number of items to return. */
    limit?: number;
    /** Return items after this cursor. */
    after?: string;
    /** Return items before this cursor. */
    before?: string;
  }) => Promise<GetContactTopicsResponseSuccess>;

  /**
   * Update topics for a contact
   */
  updateTopics: (input: {
    body?: UpdateContactTopicsOptions;
    /** The Contact ID or email address. */
    contact_id: string;
  }) => Promise<UpdateContactTopicsResponseSuccess>;
};
