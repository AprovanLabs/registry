import type { BaseList, CreateRecordsResponse, DeleteRecordResponse, DeleteRecordsResponse, Record, RecordList, TableList, UpdateRecordsResponse } from "./schemas.js";

export type AirtableClient = {
  /**
   * Returns a list of records in a specified table. Records are returned in the order they appear in the table view. You can filter, sort, and paginate the results using query parameters.
   */
  listRecords: (input: {
    /** The Airtable base ID (starts with 'app') */
    baseId: string;
    /** The table ID (starts with 'tbl') or table name */
    tableIdOrName: string;
    /** Field names to include in the response. If not specified, all fields are returned. */
    "fields[]"?: (string)[];
    /** An Airtable formula to filter records (e.g. '{Status}="Done"') */
    filterByFormula?: string;
    /** Maximum number of records to return (max 100) */
    maxRecords?: number;
    /** Number of records per page (default 100, max 100) */
    pageSize?: number;
    /** Pagination offset string returned from a previous request */
    offset?: string;
    /** Name or ID of a view to filter and sort records */
    view?: string;
    /** Field name to sort by */
    "sort[0][field]"?: string;
    /** Sort direction */
    "sort[0][direction]"?: "asc" | "desc";
  }) => Promise<RecordList>;

  /**
   * Create one or more new records in a table. Pass fields as an object where keys are field names and values are the field data. Airtable will return the created records with their assigned IDs.
   */
  createRecord: (input: {
    /** Array of records to create (max 10) */
    records?: ({ fields?: { [key: string]: unknown } })[];
    /** Automatically convert string values to the appropriate field type */
    typecast?: boolean;
    /** Return field keys as field IDs instead of names */
    returnFieldsByFieldId?: boolean;
    /** The Airtable base ID */
    baseId: string;
    /** The table ID or name */
    tableIdOrName: string;
  }) => Promise<CreateRecordsResponse>;

  /**
   * Update multiple records in a table. Pass an array of objects, each with an 'id' and 'fields' property. Only the specified fields are updated; other fields are unchanged (partial update).
   */
  updateRecords: (input: {
    records?: ({ id: string; fields?: { [key: string]: unknown } })[];
    /** The Airtable base ID */
    baseId: string;
    /** The table ID or name */
    tableIdOrName: string;
  }) => Promise<UpdateRecordsResponse>;

  /**
   * Delete one or more records from a table by their record IDs. This operation is permanent and cannot be undone.
   */
  deleteRecords: (input: {
    /** The Airtable base ID */
    baseId: string;
    /** The table ID or name */
    tableIdOrName: string;
    /** Record IDs to delete */
    "records[]": (string)[];
  }) => Promise<DeleteRecordsResponse>;

  /**
   * Retrieve a single record by its ID from a specified table. Returns the record's fields and metadata.
   */
  getRecord: (input: {
    /** The Airtable base ID */
    baseId: string;
    /** The table ID or name */
    tableIdOrName: string;
    /** The record ID (starts with 'rec') */
    recordId: string;
  }) => Promise<Record>;

  /**
   * Replace all fields in a record. Unlike PATCH, any fields not included in the request will be cleared to their default empty state.
   */
  replaceRecord: (input: {
    /** Fields to update */
    fields?: { [key: string]: unknown };
    /** The Airtable base ID */
    baseId: string;
    /** The table ID or name */
    tableIdOrName: string;
    /** The record ID */
    recordId: string;
  }) => Promise<Record>;

  /**
   * Permanently delete a single record from the specified table by its record ID.
   */
  deleteRecord: (input: {
    /** The Airtable base ID */
    baseId: string;
    /** The table ID or name */
    tableIdOrName: string;
    /** The record ID to delete */
    recordId: string;
  }) => Promise<DeleteRecordResponse>;

  /**
   * Returns a list of bases that the current API token has access to. Includes base ID, name, and permission level.
   */
  listBases: (input: {
    /** Pagination offset for fetching the next page */
    offset?: string;
  }) => Promise<BaseList>;

  /**
   * Returns schema information for all tables in the specified base, including table names, field definitions, and view configurations.
   */
  listTables: (input: {
    /** The Airtable base ID */
    baseId: string;
  }) => Promise<TableList>;
};

export * from "./schemas.js";
