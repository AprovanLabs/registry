import type { BatchResponseSimplePublicObject, CollectionResponseSimplePublicObjectWithAssociationsForwardPaging, CollectionResponseWithTotalSimplePublicObject, FilterGroup, PublicAssociationsForObject, SimplePublicObject, SimplePublicObjectId, SimplePublicObjectWithAssociations } from "./schemas.js";

export type ContactsOperations = {
  /**
   * Retrieve all contacts, using query parameters to specify the information that gets returned.
   */
  list: (input: {
    /** The paging cursor token of the last successfully read resource will be returned as the `paging.next.after` JSON property of a paged response containing more results. */
    after?: string;
    /** Whether to return only results that have been archived. */
    archived?: boolean;
    /** A comma separated list of object types to retrieve associated IDs for. If any of the specified associations do not exist, they will be ignored. */
    associations?: (string)[];
    /** The maximum number of results to display per page. */
    limit?: number;
    /** A comma separated list of the properties to be returned in the response. If any of the specified properties are not present on the requested object(s), they will be ignored. */
    properties?: (string)[];
    /** A comma separated list of the properties to be returned along with their history of previous values. If any of the specified properties are not present on the requested object(s), they will be ignored. Usage of this parameter will reduce the maximum number of objects that can be read by a single request. */
    propertiesWithHistory?: (string)[];
  }) => Promise<CollectionResponseSimplePublicObjectWithAssociationsForwardPaging>;

  /**
   * Create a single contact. Include a `properties` object to define [property values](https://developers.hubspot.com/docs/guides/api/crm/properties) for the contact, along with an `associations` array to define [associations](https://developers.hubspot.com/docs/guides/api/crm/associations/associations-v4) with other CRM records.
   */
  create: (input: {
    /** An array that specifies the relationships between the new public object and existing objects. This is required to establish how the new object is connected within the system. */
    associations: (PublicAssociationsForObject)[];
    /** Key-value pairs for setting properties for the new object. */
    properties: { [key: string]: string | undefined };
  }) => Promise<SimplePublicObject>;

  /**
   * Retrieve a batch of contacts by ID (`contactId`) or unique property value (`idProperty`). 
   */
  batchRead: (input: {
    /** When using a custom unique value property to retrieve records, the name of the property. Do not include this parameter if retrieving by record ID. */
    idProperty?: string;
    /** An array of SimplePublicObjectId objects, each containing the ID of an object to be read. */
    inputs: (SimplePublicObjectId)[];
    /** An array of the property names to be returned in the response. If a specified property is not present on the requested object(s), it will be ignored. */
    properties: (string)[];
    /** An array of the property names to be returned along with their history of previous values. If a specified property is not present on the requested object(s), it will be ignored. */
    propertiesWithHistory: (string)[];
    /** Whether to return only results that have been archived. */
    archived?: boolean;
  }) => Promise<BatchResponseSimplePublicObject>;

  /**
   * Merge two contact records. Learn more about [merging records](https://knowledge.hubspot.com/records/merge-records). 
   */
  merge: (input: {
    /** The object ID of the record that the merge will not set as the current value after the merge. */
    objectIdToMerge: string;
    /** The object ID of the record that the merge will generally set as the current value after the merge. */
    primaryObjectId: string;
  }) => Promise<SimplePublicObject>;

  /**
   * Search for contacts by filtering on properties, searching through associations, and sorting results. Learn more about [CRM search](https://developers.hubspot.com/docs/guides/api/crm/search#make-a-search-request).
   */
  search: (input: {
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

  /**
   * Retrieve a contact by its ID (`contactId`) or by a unique property (`idProperty`). You can specify what is returned using the `properties` query parameter.
   */
  get: (input: {
    contactId: string;
    /** Whether to return only results that have been archived. */
    archived?: boolean;
    /** A comma separated list of object types to retrieve associated IDs for. If any of the specified associations do not exist, they will be ignored. */
    associations?: (string)[];
    /** The name of a property whose values are unique for this object type */
    idProperty?: string;
    /** A comma separated list of the properties to be returned in the response. If any of the specified properties are not present on the requested object(s), they will be ignored. */
    properties?: (string)[];
    /** A comma separated list of the properties to be returned along with their history of previous values. If any of the specified properties are not present on the requested object(s), they will be ignored. */
    propertiesWithHistory?: (string)[];
  }) => Promise<SimplePublicObjectWithAssociations>;

  /**
   * Update an existing contact, identified by ID or email/unique property value. To identify a contact by ID, include the ID in the request URL path. To identify a contact by their email or other unique property, include the email/property value in the request URL path, and add the `idProperty` query parameter (`/crm/v3/objects/contacts/jon@website.com?idProperty=email`). Provided property values will be overwritten. Read-only and non-existent properties will result in an error. Properties values can be cleared by passing an empty string.
   */
  update: (input: {
    /** Key value pairs representing the properties of the object. */
    properties: { [key: string]: string | undefined };
    contactId: string;
    /** The name of a property whose values are unique for this object type */
    idProperty?: string;
  }) => Promise<SimplePublicObject>;

  /**
   * Delete a contact by ID. Deleted contacts can be restored within 90 days of deletion. Learn more about the [data impacted by contact deletions](https://knowledge.hubspot.com/privacy-and-consent/understand-restorable-and-permanent-contact-deletions) and how to [restore archived records](https://knowledge.hubspot.com/records/restore-deleted-records).
   */
  delete: (input: {
    contactId: string;
  }) => Promise<undefined>;
};
