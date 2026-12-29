import type { CreateContactPropertyResponseSuccess, GetContactPropertyResponseSuccess, ListContactPropertiesResponseSuccess, RemoveContactPropertyResponseSuccess, UpdateContactPropertyResponseSuccess } from "./schemas.js";

export type ContactPropertiesOperations = {
  /**
   * Retrieve a list of contact properties
   */
  list: (input: {
    /** Number of items to return. */
    limit?: number;
    /** Return items after this cursor. */
    after?: string;
    /** Return items before this cursor. */
    before?: string;
  }) => Promise<ListContactPropertiesResponseSuccess>;

  /**
   * Create a new contact property
   */
  create: (input: {
    /** The property key. Max length is 50 characters. Only alphanumeric characters and underscores are allowed. The keys `first_name`, `last_name`, `email`, `unsubscribed`, `created_at` and `updated_at` are reserved. */
    key: string;
    /** The property type. */
    type: "string" | "number" | "boolean";
    /** The default value to use when the property is not set for a contact. Must match the type specified in the type field. */
    fallback_value?: string | number | boolean | null;
  }) => Promise<CreateContactPropertyResponseSuccess>;

  /**
   * Retrieve a single contact property
   */
  get: (input: {
    /** The Contact Property ID. */
    id: string;
  }) => Promise<GetContactPropertyResponseSuccess>;

  /**
   * Update an existing contact property
   */
  update: (input: {
    /** The default value to use when the property is not set for a contact. Must match the type of the property. Set it to `null` to remove the fallback value. */
    fallback_value?: string | number | boolean | null;
    /** The Contact Property ID. */
    id: string;
  }) => Promise<UpdateContactPropertyResponseSuccess>;

  /**
   * Remove an existing contact property
   */
  remove: (input: {
    /** The Contact Property ID. */
    id: string;
  }) => Promise<RemoveContactPropertyResponseSuccess>;
};
