import type { BatchResponseSimplePublicObject, BatchResponseSimplePublicUpsertObject, CollectionResponseWithTotalSimplePublicObject, FilterGroup, PublicAssociationsForObject, SimplePublicObject, SimplePublicObjectBatchInput, SimplePublicObjectBatchInputForCreate, SimplePublicObjectBatchInputUpsert, SimplePublicObjectId } from "./schemas.js";

export type PostOperations = {
  /**
   * Create a single contact. Include a `properties` object to define [property values](https://developers.hubspot.com/docs/guides/api/crm/properties) for the contact, along with an `associations` array to define [associations](https://developers.hubspot.com/docs/guides/api/crm/associations/associations-v4) with other CRM records.
   */
  contactsCreate: (input: {
    associations: (PublicAssociationsForObject)[];
    /** Key-value pairs for setting properties for the new object. */
    properties: { [key: string]: string | undefined };
  }) => Promise<SimplePublicObject>;

  /**
   * Archive a batch of contacts by ID. Archived contacts can be restored within 90 days of deletion. Learn more about the [data impacted by contact deletions](https://knowledge.hubspot.com/privacy-and-consent/understand-restorable-and-permanent-contact-deletions) and how to [restore archived records](https://knowledge.hubspot.com/records/restore-deleted-records).
   */
  archiveArchive: (input: {
    inputs: (SimplePublicObjectId)[];
  }) => Promise<undefined>;

  /**
   * Create a batch of contacts. The `inputs` array can contain a `properties` object to define property values for each record, along with an `associations` array to define [associations](https://developers.hubspot.com/docs/guides/api/crm/associations/associations-v4) with other CRM records.
   */
  createCreate: (input: {
    inputs: (SimplePublicObjectBatchInputForCreate)[];
  }) => Promise<BatchResponseSimplePublicObject>;

  /**
   * Retrieve a batch of contacts by ID (`contactId`) or unique property value (`idProperty`). 
   */
  readRead: (input: {
    /** When using a custom unique value property to retrieve records, the name of the property. Do not include this parameter if retrieving by record ID. */
    idProperty?: string;
    inputs: (SimplePublicObjectId)[];
    /** Key-value pairs for setting properties for the new object. */
    properties: (string)[];
    /** Key-value pairs for setting properties for the new object and their histories. */
    propertiesWithHistory: (string)[];
    /** Whether to return only results that have been archived. */
    archived?: boolean;
  }) => Promise<BatchResponseSimplePublicObject>;

  /**
   * Update a batch of contacts by ID (`contactId`) or unique property value (`idProperty`). Provided property values will be overwritten. Read-only and non-existent properties will result in an error. Properties values can be cleared by passing an empty string.
   */
  updateUpdate: (input: {
    inputs: (SimplePublicObjectBatchInput)[];
  }) => Promise<BatchResponseSimplePublicObject>;

  /**
   * Upsert a batch of contacts. The `inputs` array can contain a `properties` object to define property values for each record.
   */
  upsertUpsert: (input: {
    inputs: (SimplePublicObjectBatchInputUpsert)[];
  }) => Promise<BatchResponseSimplePublicUpsertObject>;

  /**
   * Permanently delete a contact and all associated content to follow GDPR. Use optional property `idProperty` set to `email` to identify contact by email address. If email address is not found, the email address will be added to a blocklist and prevent it from being used in the future. Learn more about [permanently deleting contacts](https://knowledge.hubspot.com/privacy-and-consent/how-do-i-perform-a-gdpr-delete-in-hubspot).
   */
  gdprDeletePurge: (input: {
    /** The name of a property whose values are unique for this object. An alternative to identifying a contact by ID. */
    idProperty?: string;
    /** The ID of the contact to permanently delete. */
    objectId: string;
  }) => Promise<undefined>;

  /**
   * Merge two contact records. Learn more about [merging records](https://knowledge.hubspot.com/records/merge-records). 
   */
  mergeMerge: (input: {
    /** The object ID of the record that the merge will not set as the current value after the merge. */
    objectIdToMerge: string;
    /** The object ID of the record that the merge will generally set as the current value after the merge. */
    primaryObjectId: string;
  }) => Promise<SimplePublicObject>;

  /**
   * Search for contacts by filtering on properties, searching through associations, and sorting results. Learn more about [CRM search](https://developers.hubspot.com/docs/guides/api/crm/search#make-a-search-request).
   */
  searchDoSearch: (input: {
    /** A paging cursor token for retrieving subsequent pages. */
    after: string;
    /** Up to 6 groups of filters defining additional query criteria. */
    filterGroups: (FilterGroup)[];
    /** The maximum results to return, up to 200 objects. */
    limit: number;
    /** A list of property names to include in the response. */
    properties: (string)[];
    /** The search query string, up to 3000 characters. */
    query?: string;
    /** Specifies sorting order based on object properties. */
    sorts: (string)[];
  }) => Promise<CollectionResponseWithTotalSimplePublicObject>;
};
