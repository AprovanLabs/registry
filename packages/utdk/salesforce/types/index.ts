import type { BatchResponse, CreateResponse, QueryResult, SObjectDescribe, SObjectList, SearchResult } from "./schemas.js";

export type SalesforceClient = {
  /**
   * Returns a list of all available sObjects (standard and custom Salesforce objects) and their metadata, including object names, labels, key prefixes, and feature flags.
   */
  listSObjects: () => Promise<SObjectList>;

  /**
   * Returns metadata describing the fields, relationships, and other details of a specific Salesforce object (standard or custom). Use this to understand the structure before querying or updating records.
   */
  describeSObject: (input: {
    /** API name of the Salesforce object (e.g. Account, Contact, Opportunity) */
    sObjectName: string;
  }) => Promise<SObjectDescribe>;

  /**
   * Create a new record of the specified sObject type. Pass field values in the request body. Returns the ID of the newly created record.
   */
  createRecord: (input: {
    /** Field values for the new record */
    body: { [key: string]: unknown };
    /** API name of the Salesforce object */
    sObjectName: string;
  }) => Promise<CreateResponse>;

  /**
   * Retrieve a specific record by its Salesforce ID. Use the fields query parameter to limit which fields are returned.
   */
  getRecord: (input: {
    /** API name of the Salesforce object */
    sObjectName: string;
    /** Salesforce record ID (15 or 18 character ID) */
    id: string;
    /** Comma-separated list of fields to return */
    fields?: string;
  }) => Promise<{ [key: string]: unknown }>;

  /**
   * Update fields on an existing Salesforce record. Only the fields included in the request body are updated. Returns an empty body on success (HTTP 204).
   */
  updateRecord: (input: {
    /** Field values to update */
    body: { [key: string]: unknown };
    /** API name of the Salesforce object */
    sObjectName: string;
    /** Salesforce record ID */
    id: string;
  }) => Promise<undefined>;

  /**
   * Permanently delete a specific Salesforce record. For most objects, this moves the record to the Recycle Bin. Recycle Bin records can be restored within 15 days.
   */
  deleteRecord: (input: {
    /** API name of the Salesforce object */
    sObjectName: string;
    /** Salesforce record ID */
    id: string;
  }) => Promise<undefined>;

  /**
   * Execute a Salesforce Object Query Language (SOQL) SELECT statement to retrieve records. SOQL is similar to SQL but operates on Salesforce objects and their relationships. Supports filtering, sorting, and relationship traversal.
   */
  query: (input: {
    /** The SOQL query string (e.g. 'SELECT Id, Name FROM Account WHERE CreatedDate = TODAY') */
    q: string;
  }) => Promise<QueryResult>;

  /**
   * Retrieve the next page of results from a paginated SOQL query. Use the nextRecordsUrl from a previous query response to continue fetching records when done=false.
   */
  queryMore: (input: {
    /** The query locator identifier from the nextRecordsUrl */
    queryLocator: string;
  }) => Promise<QueryResult>;

  /**
   * Execute a Salesforce Object Search Language (SOSL) search across multiple objects at once. SOSL searches text fields in records and can span multiple objects in a single query.
   */
  search: (input: {
    /** The SOSL search string (e.g. 'FIND {Acme} IN ALL FIELDS RETURNING Account, Contact') */
    q: string;
  }) => Promise<SearchResult>;

  /**
   * Execute multiple REST API requests in a single call. Each sub-request is processed independently and results are returned in order. Supports up to 25 sub-requests per call. Useful for bulk operations that are logically independent.
   */
  compositeBatch: (input: {
    batchRequests?: ({ method: "GET" | "POST" | "PATCH" | "DELETE"; url: string; richInput?: { [key: string]: unknown } })[];
    /** Stop processing if any sub-request fails */
    haltOnError?: boolean;
  }) => Promise<BatchResponse>;
};

export * from "./schemas.js";
