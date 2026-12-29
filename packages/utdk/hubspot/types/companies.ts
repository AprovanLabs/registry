import type { Part2BatchResponseSimplePublicObject, Part2CollectionResponseSimplePublicObjectWithAssociationsForwardPaging, Part2CollectionResponseWithTotalSimplePublicObject, Part2FilterGroup, Part2PublicAssociationsForObject, Part2SimplePublicObject, Part2SimplePublicObjectId, Part2SimplePublicObjectWithAssociations } from "./schemas.js";

export type CompaniesOperations = {
  /**
   * Retrieve all companies, using query parameters to control the information that gets returned.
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
  }) => Promise<Part2CollectionResponseSimplePublicObjectWithAssociationsForwardPaging>;

  /**
   * Create a single company. Include a `properties` object to define [property values](https://developers.hubspot.com/docs/guides/api/crm/properties) for the company, along with an `associations` array to define [associations](https://developers.hubspot.com/docs/guides/api/crm/associations/associations-v4) with other CRM records.
   */
  create: (input: {
    /** An array that specifies the relationships between the new public object and existing objects. This is required to establish how the new object is connected within the system. */
    associations: (Part2PublicAssociationsForObject)[];
    /** The company property values to set. */
    properties: { [key: string]: string | undefined };
  }) => Promise<Part2SimplePublicObject>;

  /**
   * Retrieve a batch of companies by ID (`companyId`) or by a unique property (`idProperty`). You can specify what is returned using the `properties` query parameter.
   */
  batchRead: (input: {
    /** When using a custom unique value property to retrieve records, the name of the property. Do not include this parameter if retrieving by record ID. */
    idProperty?: string;
    /** An array of SimplePublicObjectId objects, each containing the ID of an object to be read. */
    inputs: (Part2SimplePublicObjectId)[];
    /** An array of the property names to be returned in the response. If a specified property is not present on the requested object(s), it will be ignored. */
    properties: (string)[];
    /** An array of the property names to be returned along with their history of previous values. If a specified property is not present on the requested object(s), it will be ignored. */
    propertiesWithHistory: (string)[];
    /** Whether to return only results that have been archived. */
    archived?: boolean;
  }) => Promise<Part2BatchResponseSimplePublicObject>;

  /**
   * Merge two company records. Learn more about [merging records](https://knowledge.hubspot.com/records/merge-records).
   */
  merge: (input: {
    /** The ID of the company to merge into the primary. */
    objectIdToMerge: string;
    /** The ID of the primary company, which the other will merge into. */
    primaryObjectId: string;
  }) => Promise<Part2SimplePublicObject>;

  /**
   * Search for companies by filtering on properties, searching through associations, and sorting results. Learn more about [CRM search](https://developers.hubspot.com/docs/guides/api/crm/search#make-a-search-request).
   */
  search: (input: {
    /** A paging cursor token for retrieving subsequent pages. */
    after: string;
    /** Up to 6 groups of filters defining additional query criteria. */
    filterGroups: (Part2FilterGroup)[];
    /** The maximum results to return, up to 200 objects. */
    limit: number;
    /** A list of property names to include in the response. */
    properties: (string)[];
    /** The search query string, up to 3000 characters. */
    query?: string;
    /** Specifies sorting order based on object properties. */
    sorts: (string)[];
  }) => Promise<Part2CollectionResponseWithTotalSimplePublicObject>;

  /**
   * Retrieve a company by its ID (`companyId`) or by a unique property (`idProperty`). You can specify what is returned using the `properties` query parameter.
   */
  get: (input: {
    companyId: string;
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
  }) => Promise<Part2SimplePublicObjectWithAssociations>;

  /**
   * Update a company by ID (`companyId`) or unique property value (`idProperty`). Provided property values will be overwritten. Read-only and non-existent properties will result in an error. Properties values can be cleared by passing an empty string.
   */
  update: (input: {
    /** The company property values to set. */
    properties: { [key: string]: string | undefined };
    companyId: string;
    /** The name of a property whose values are unique for this object type */
    idProperty?: string;
  }) => Promise<Part2SimplePublicObject>;

  /**
   * Delete a company by ID. Deleted companies can be restored within 90 days of deletion. Learn more about [restoring records](https://knowledge.hubspot.com/records/restore-deleted-records).
   */
  delete: (input: {
    companyId: string;
  }) => Promise<undefined>;
};
