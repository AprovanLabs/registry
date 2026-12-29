import type { Part4BatchResponseSimplePublicObject, Part4CollectionResponseSimplePublicObjectWithAssociationsForwardPaging, Part4CollectionResponseWithTotalSimplePublicObject, Part4FilterGroup, Part4PublicAssociationsForObject, Part4SimplePublicObject, Part4SimplePublicObjectId, Part4SimplePublicObjectWithAssociations } from "./schemas.js";

export type TicketsOperations = {
  /**
   * Read a page of tickets. Control what is returned via the `properties` query param.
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
  }) => Promise<Part4CollectionResponseSimplePublicObjectWithAssociationsForwardPaging>;

  /**
   * Create a ticket with the given properties and return a copy of the object, including the ID. Documentation and examples for creating standard tickets is provided.
   */
  create: (input: {
    /** An array that specifies the relationships between the new public object and existing objects. This is required to establish how the new object is connected within the system. */
    associations: (Part4PublicAssociationsForObject)[];
    /** Key-value pairs for setting properties for the new object. */
    properties: { [key: string]: string | undefined };
  }) => Promise<Part4SimplePublicObject>;

  /**
   * Retrieve a batch of tickets by ID (`ticketId`) or unique property value (`idProperty`). 
   */
  batchRead: (input: {
    /** When using a custom unique value property to retrieve records, the name of the property. Do not include this parameter if retrieving by record ID. */
    idProperty?: string;
    /** An array of SimplePublicObjectId objects, each containing the ID of an object to be read. */
    inputs: (Part4SimplePublicObjectId)[];
    /** An array of the property names to be returned in the response. If a specified property is not present on the requested object(s), it will be ignored. */
    properties: (string)[];
    /** An array of the property names to be returned along with their history of previous values. If a specified property is not present on the requested object(s), it will be ignored. */
    propertiesWithHistory: (string)[];
    /** Whether to return only results that have been archived. */
    archived?: boolean;
  }) => Promise<Part4BatchResponseSimplePublicObject>;

  /**
   * Merge two tickets, combining them into one ticket record.
   */
  merge: (input: {
    /** The ID of the object that will be merged into the primary object. */
    objectIdToMerge: string;
    /** The ID of the primary object into which another object will be merged. */
    primaryObjectId: string;
  }) => Promise<Part4SimplePublicObject>;

  /**
   * Search for tickets by filtering on properties, searching through associations, and sorting results. Learn more about [CRM search](https://developers.hubspot.com/docs/guides/api/crm/search#make-a-search-request).
   */
  search: (input: {
    /** A paging cursor token for retrieving subsequent pages. */
    after: string;
    /** Up to 6 groups of filters defining additional query criteria. */
    filterGroups: (Part4FilterGroup)[];
    /** The maximum results to return, up to 200 objects. */
    limit: number;
    /** A list of property names to include in the response. */
    properties: (string)[];
    /** The search query string, up to 3000 characters. */
    query?: string;
    /** Specifies sorting order based on object properties. */
    sorts: (string)[];
  }) => Promise<Part4CollectionResponseWithTotalSimplePublicObject>;

  /**
   * Read an Object identified by `{ticketId}`. `{ticketId}` refers to the internal object ID by default, or optionally any unique property value as specified by the `idProperty` query param.  Control what is returned via the `properties` query param.
   */
  get: (input: {
    ticketId: string;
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
  }) => Promise<Part4SimplePublicObjectWithAssociations>;

  /**
   * Perform a partial update of an Object identified by `{ticketId}`or optionally a unique property value as specified by the `idProperty` query param. `{ticketId}` refers to the internal object ID by default, and the `idProperty` query param refers to a property whose values are unique for the object. Provided property values will be overwritten. Read-only and non-existent properties will result in an error. Properties values can be cleared by passing an empty string.
   */
  update: (input: {
    /** Key value pairs representing the properties of the object. */
    properties: { [key: string]: string | undefined };
    ticketId: string;
    /** The name of a property whose values are unique for this object type */
    idProperty?: string;
  }) => Promise<Part4SimplePublicObject>;

  /**
   * Move an Object identified by `{ticketId}` to the recycling bin.
   */
  delete: (input: {
    ticketId: string;
  }) => Promise<undefined>;
};
