/** Contains the id and type of an association */
export type AssociatedId = {
  /** The unique identifier for the associated object. */
  id: string;
  /** The type of associations. */
  type: string;
};

/** Defines the type, direction, and details of the relationship between two CRM objects. */
export type AssociationSpec = {
  /** The category of the association, indicating its origin or purpose. Valid values include "HUBSPOT_DEFINED", "USER_DEFINED", "INTEGRATOR_DEFINED", and "WORK". */
  associationCategory: "HUBSPOT_DEFINED" | "INTEGRATOR_DEFINED" | "USER_DEFINED" | "WORK";
  /** An integer representing the unique identifier for the type of association. */
  associationTypeId: number;
};

/** Specifies the input for reading a batch of CRM objects, including arrays of object IDs, requested property names (with optional history), and an optional unique identifying property. */
export type BatchReadInputSimplePublicObjectId = {
  /** When using a custom unique value property to retrieve records, the name of the property. Do not include this parameter if retrieving by record ID. */
  idProperty?: string;
  /** An array of SimplePublicObjectId objects, each containing the ID of an object to be read. */
  inputs: (SimplePublicObjectId)[];
  /** An array of the property names to be returned in the response. If a specified property is not present on the requested object(s), it will be ignored. */
  properties: (string)[];
  /** An array of the property names to be returned along with their history of previous values. If a specified property is not present on the requested object(s), it will be ignored. */
  propertiesWithHistory: (string)[];
};

/** A public object batch response object */
export type BatchResponseSimplePublicObject = {
  /** The timestamp when the batch processing was completed, in ISO 8601 format. */
  completedAt: string;
  /** A map of link names to associated URIs, providing additional information or actions related to the batch operation. */
  links?: { [key: string]: string | undefined };
  /** The timestamp when the batch request was initially made, in ISO 8601 format. */
  requestedAt?: string;
  /** An array of SimplePublicObject items representing the results of the batch operation. */
  results: (SimplePublicObject)[];
  /** The timestamp when the batch processing began, in ISO 8601 format. */
  startedAt: string;
  /** The status of the batch processing request. The expected value is "COMPLETE". */
  status: "CANCELED" | "COMPLETE" | "PENDING" | "PROCESSING";
};

/** Represents the result of a batch operation on CRM objects, including the processing status, batch results, timestamps, and a list of any errors encountered during the operation. */
export type BatchResponseSimplePublicObjectWithErrors = {
  /** The timestamp when the batch process was completed, in ISO 8601 format. */
  completedAt: string;
  errors?: (StandardError)[];
  /** An object containing relevant links related to the batch request. */
  links?: { [key: string]: string | undefined };
  /** The number of errors encountered during the batch process. */
  numErrors?: number;
  /** The timestamp when the batch process was initiated, in ISO 8601 format. */
  requestedAt?: string;
  results: (SimplePublicObject)[];
  /** The timestamp when the batch process began execution, in ISO 8601 format. */
  startedAt: string;
  /** The status of the batch processing request - "PENDING", "PROCESSING", "CANCELLED", or "COMPLETE" */
  status: "CANCELED" | "COMPLETE" | "PENDING" | "PROCESSING";
};

/** Represents a collection of associated IDs returned by an API request, including pagination details for navigating through the results. */
export type CollectionResponseAssociatedId = {
  paging?: Paging;
  /** A list of associated IDs retrieved from the API request. */
  results: (AssociatedId)[];
};

/** Represents a paginated collection response that includes simple public objects with their associations. This component is used to handle the results and pagination details when retrieving a list of objects from the API. */
export type CollectionResponseSimplePublicObjectWithAssociationsForwardPaging = {
  paging?: ForwardPaging;
  /** An array of simple public objects that are included in the current page of the response. Each object may include its associated data. */
  results: (SimplePublicObjectWithAssociations)[];
};

/** Represents a list of simple objects returned from an API request, along with the total count of objects available. */
export type CollectionResponseWithTotalSimplePublicObject = {
  paging?: Paging;
  /** An array containing the simple public objects returned in the current page of the response. This property is required. */
  results: (SimplePublicObject)[];
  /** The number of available results */
  total: number;
};

/** Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response. */
export type ErrorDetail = {
  /** The status code associated with the error detail */
  code?: string;
  /** Context about the error condition */
  context?: { [key: string]: (string)[] | undefined };
  /** The name of the field or parameter in which the error was found. */
  in?: string;
  /** A human readable message describing the error along with remediation steps where appropriate */
  message: string;
  /** A specific category that contains more specific detail about the error */
  subCategory?: string;
};

/** Defines a single condition for searching CRM objects, specifying the property to filter on, the operator to use (such as equals, greater than, or contains), and the value(s) to compare against. */
export type Filter = {
  /** The upper boundary value when using ranged-based filters. */
  highValue?: string;
  /** The comparison operator used in the filter, such as "EQ" or "GT". */
  operator: "BETWEEN" | "CONTAINS_TOKEN" | "EQ" | "GT" | "GTE" | "HAS_PROPERTY" | "IN" | "LT" | "LTE" | "NEQ" | "NOT_CONTAINS_TOKEN" | "NOT_HAS_PROPERTY" | "NOT_IN";
  /** The name of the property to apply the filter to. */
  propertyName: string;
  /** The value to match against the property. */
  value?: string;
  /** The values to match against the property. */
  values?: (string)[];
};

/** Represents a group of filters used to query data within HubSpot. This component is used to define criteria for filtering records in various API endpoints. */
export type FilterGroup = {
  /** A list of individual filter criteria that are applied together as a group. Each filter specifies a condition that records must meet to be included in the results. */
  filters: (Filter)[];
};

/** Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page. */
export type ForwardPaging = {
  next?: NextPage;
};

/** Specifies the paging information needed to retrieve the next set of results in a paginated API response */
export type NextPage = {
  /** A paging cursor token for retrieving subsequent pages. */
  after: string;
  /** A URL that can be used to retrieve the next page results. */
  link?: string;
};

/** Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results. */
export type Paging = {
  next?: NextPage;
  prev?: PreviousPage;
};

/** specifies the paging information needed to retrieve the previous set of results in a paginated API response */
export type PreviousPage = {
  /** A paging cursor token for retrieving previous pages. */
  before: string;
  /** A URL that can be used to retrieve the previous pages' results. */
  link?: string;
};

/** Represents the associations for a specific object in HubSpot, detailing the types of associations and the related objects involved. */
export type PublicAssociationsForObject = {
  to: PublicObjectId;
  /** The types of associations that exist between the object and other entities, indicating the nature of their relationship. */
  types: (AssociationSpec)[];
};

/** Input data for merging two records. */
export type PublicMergeInput = {
  /** The object ID of the record that the merge will not set as the current value after the merge. */
  objectIdToMerge: string;
  /** The object ID of the record that the merge will generally set as the current value after the merge. */
  primaryObjectId: string;
};

/** Contains the Id of a Public Object */
export type PublicObjectId = {
  /** The unique ID of the object. */
  id: string;
};

/** Describes a search request */
export type PublicObjectSearchRequest = {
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
};

/** Represents a warning message related to a public object in HubSpot, providing details about the nature and context of the warning. */
export type PublicObjectWarning = {
  /** The classification of the warning, indicating the type or nature of the issue. */
  category: string;
  /** Additional information or metadata about the warning, providing context for understanding the issue. */
  context: { [key: string]: string | undefined };
  /** The text of the warning message, providing information about the issue or alert. */
  message: string;
};

/** A simple public object. */
export type SimplePublicObject = {
  /** Whether the object is archived. */
  archived: boolean;
  /** The timestamp when the object was archived, in ISO 8601 format. */
  archivedAt?: string;
  /** The timestamp when the object was created, in ISO 8601 format. */
  createdAt: string;
  /** The unique ID of the object. */
  id: string;
  /** An identifier used to trace the write request for the object. Set a unique ID for each write operation; it is returned with any errors so you can identify which request encountered which error. */
  objectWriteTraceId?: string;
  /** Key-value pairs representing the properties of the object. */
  properties: { [key: string]: string | undefined };
  /** Key-value pairs representing the properties of the object along with their history, each with a timestamp and source information. */
  propertiesWithHistory?: { [key: string]: (ValueWithTimestamp)[] | undefined };
  /** The timestamp when the object was last updated, in ISO 8601 format. */
  updatedAt: string;
  /** The URL associated with the object. */
  url?: string;
  warnings?: (PublicObjectWarning)[];
};

/** Contains the Id of a Public Object */
export type SimplePublicObjectId = {
  /** The unique ID of the object. */
  id: string;
};

/** Represents the input required to update a CRM object, containing an object with property names and their corresponding values. */
export type SimplePublicObjectInput = {
  /** Key value pairs representing the properties of the object. */
  properties: { [key: string]: string | undefined };
};

/** Is the input object used to create a new CRM object, containing the properties to be set and optional associations to link the new record with other CRM objects. */
export type SimplePublicObjectInputForCreate = {
  /** An array that specifies the relationships between the new public object and existing objects. This is required to establish how the new object is connected within the system. */
  associations: (PublicAssociationsForObject)[];
  /** Key-value pairs for setting properties for the new object. */
  properties: { [key: string]: string | undefined };
};

/** Represents a CRM object along with its properties, timestamps, and a set of associated object IDs grouped by association type. */
export type SimplePublicObjectWithAssociations = {
  /** Whether the object is archived. */
  archived: boolean;
  /** The timestamp when the object was archived, in ISO 8601 format. */
  archivedAt?: string;
  /** A map of associated object types to their associated IDs. */
  associations?: { [key: string]: CollectionResponseAssociatedId | undefined };
  /** The timestamp when the object was created, in ISO 8601 format. */
  createdAt: string;
  /** The unique ID of the object. */
  id: string;
  /** An identifier used for tracing the creation or update request of the object. */
  objectWriteTraceId?: string;
  /** Key value pairs representing the properties of the object. */
  properties: { [key: string]: string | undefined };
  /** Key-value pairs representing the properties of the object along with their history. */
  propertiesWithHistory?: { [key: string]: (ValueWithTimestamp)[] | undefined };
  /** The timestamp when the object was last updated, in ISO 8601 format. */
  updatedAt: string;
  /** The URL link to access this object. */
  url?: string;
  warnings?: (PublicObjectWarning)[];
};

/** Represents a standard error response in the HubSpot API, providing detailed information about an error that occurred during an API request. */
export type StandardError = {
  /** The main category of the error. */
  category: string;
  /** Additional context-specific information related to the error. */
  context: { [key: string]: (string)[] | undefined };
  /** The detailed error objects. */
  errors: (ErrorDetail)[];
  /** A unique ID for the error instance. */
  id?: string;
  /** URLs linking to documentation or resources associated with the error. */
  links: { [key: string]: string | undefined };
  /** A human-readable string describing the error and possible remediation steps. */
  message: string;
  /** A text status code for the error, typically "error". */
  status: string;
  /** A more specific error category within each main category. */
  subCategory?: { [key: string]: unknown };
};

/** Property model that includes timestamp. */
export type ValueWithTimestamp = {
  /** A string identifier for the specific source of the value. */
  sourceId?: string;
  /** A human-readable label. */
  sourceLabel?: string;
  /** A string indicating the type of source from which the value originated. */
  sourceType: string;
  /** The timestamp when the property was updated, in ISO 8601 format. */
  timestamp: string;
  /** The ID of the user who last updated the property. */
  updatedByUserId?: number;
  /** The property value. */
  value: string;
};

/** Contains the id and type of an association */
export type Part2AssociatedId = {
  /** The unique identifier for the associated object. */
  id: string;
  /** The type of associations. */
  type: string;
};

/** Defines the type, direction, and details of the relationship between two CRM objects. */
export type Part2AssociationSpec = {
  /** For [labeled associations](https://developers.hubspot.com/docs/guides/api/crm/associations/associations-v4#associate-records-with-a-label), the category of the association. */
  associationCategory: "HUBSPOT_DEFINED" | "INTEGRATOR_DEFINED" | "USER_DEFINED" | "WORK";
  /** The [association type ID](https://developers.hubspot.com/docs/guides/api/crm/associations/associations-v4#association-type-id-values) (e.g., `4` for contact-to-company associations). */
  associationTypeId: number;
};

/** Specifies the input for reading a batch of CRM objects, including arrays of object IDs, requested property names (with optional history), and an optional unique identifying property. */
export type Part2BatchReadInputSimplePublicObjectId = {
  /** When using a custom unique value property to retrieve records, the name of the property. Do not include this parameter if retrieving by record ID. */
  idProperty?: string;
  /** An array of SimplePublicObjectId objects, each containing the ID of an object to be read. */
  inputs: (Part2SimplePublicObjectId)[];
  /** An array of the property names to be returned in the response. If a specified property is not present on the requested object(s), it will be ignored. */
  properties: (string)[];
  /** An array of the property names to be returned along with their history of previous values. If a specified property is not present on the requested object(s), it will be ignored. */
  propertiesWithHistory: (string)[];
};

/** A public object batch response object */
export type Part2BatchResponseSimplePublicObject = {
  /** The timestamp when the batch processing was completed, in ISO 8601 format. */
  completedAt: string;
  /** A map of link names to associated URIs, providing additional information or actions related to the batch operation. */
  links?: { [key: string]: string | undefined };
  /** The timestamp when the batch request was initially made, in ISO 8601 format. */
  requestedAt?: string;
  /** An array of SimplePublicObject items representing the results of the batch operation. */
  results: (Part2SimplePublicObject)[];
  /** The timestamp when the batch processing began, in ISO 8601 format. */
  startedAt: string;
  /** The status of the batch processing request. The expected value is "COMPLETE". */
  status: "CANCELED" | "COMPLETE" | "PENDING" | "PROCESSING";
};

/** Represents the result of a batch operation on CRM objects, including the processing status, batch results, timestamps, and a list of any errors encountered during the operation. */
export type Part2BatchResponseSimplePublicObjectWithErrors = {
  /** The timestamp when the batch process was completed, in ISO 8601 format. */
  completedAt: string;
  errors?: (Part2StandardError)[];
  /** An object containing relevant links related to the batch request. */
  links?: { [key: string]: string | undefined };
  /** The number of errors encountered during the batch process. */
  numErrors?: number;
  /** The timestamp when the batch process was initiated, in ISO 8601 format. */
  requestedAt?: string;
  results: (Part2SimplePublicObject)[];
  /** The timestamp when the batch process began execution, in ISO 8601 format. */
  startedAt: string;
  /** The status of the batch processing request - "PENDING", "PROCESSING", "CANCELLED", or "COMPLETE" */
  status: "CANCELED" | "COMPLETE" | "PENDING" | "PROCESSING";
};

/** Represents a collection of associated IDs returned by an API request, including pagination details for navigating through the results. */
export type Part2CollectionResponseAssociatedId = {
  paging?: Part2Paging;
  /** A list of associated IDs retrieved from the API request. */
  results: (Part2AssociatedId)[];
};

/** Represents a paginated collection response that includes simple public objects with their associations. This component is used to handle the results and pagination details when retrieving a list of objects from the API. */
export type Part2CollectionResponseSimplePublicObjectWithAssociationsForwardPaging = {
  paging?: Part2ForwardPaging;
  /** An array of simple public objects that are included in the current page of the response. Each object may include its associated data. */
  results: (Part2SimplePublicObjectWithAssociations)[];
};

/** Represents a list of simple objects returned from an API request, along with the total count of objects available. */
export type Part2CollectionResponseWithTotalSimplePublicObject = {
  paging?: Part2Paging;
  /** An array containing the simple public objects returned in the current page of the response. This property is required. */
  results: (Part2SimplePublicObject)[];
  /** The number of available results */
  total: number;
};

/** Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response. */
export type Part2ErrorDetail = {
  /** The status code associated with the error detail */
  code?: string;
  /** Context about the error condition */
  context?: { [key: string]: (string)[] | undefined };
  /** The name of the field or parameter in which the error was found. */
  in?: string;
  /** A human readable message describing the error along with remediation steps where appropriate */
  message: string;
  /** A specific category that contains more specific detail about the error */
  subCategory?: string;
};

/** Defines a single condition for searching CRM objects, specifying the property to filter on, the operator to use (such as equals, greater than, or contains), and the value(s) to compare against. */
export type Part2Filter = {
  /** The upper boundary value when using ranged-based filters. */
  highValue?: string;
  /** The comparison operator used in the filter, such as "EQ" or "GT". */
  operator: "BETWEEN" | "CONTAINS_TOKEN" | "EQ" | "GT" | "GTE" | "HAS_PROPERTY" | "IN" | "LT" | "LTE" | "NEQ" | "NOT_CONTAINS_TOKEN" | "NOT_HAS_PROPERTY" | "NOT_IN";
  /** The name of the property to apply the filter to. */
  propertyName: string;
  /** The value to match against the property. */
  value?: string;
  /** The values to match against the property. */
  values?: (string)[];
};

/** Represents a group of filters used to query data within HubSpot. This component is used to define criteria for filtering records in various API endpoints. */
export type Part2FilterGroup = {
  /** A list of individual filter criteria that are applied together as a group. Each filter specifies a condition that records must meet to be included in the results. */
  filters: (Part2Filter)[];
};

/** Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page. */
export type Part2ForwardPaging = {
  next?: Part2NextPage;
};

/** Specifies the paging information needed to retrieve the next set of results in a paginated API response */
export type Part2NextPage = {
  /** A paging cursor token for retrieving subsequent pages. */
  after: string;
  /** A URL that can be used to retrieve the next page results. */
  link?: string;
};

/** Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results. */
export type Part2Paging = {
  next?: Part2NextPage;
  prev?: Part2PreviousPage;
};

/** specifies the paging information needed to retrieve the previous set of results in a paginated API response */
export type Part2PreviousPage = {
  /** A paging cursor token for retrieving previous pages. */
  before: string;
  /** A URL that can be used to retrieve the previous pages' results. */
  link?: string;
};

/** Represents the associations for a specific object in HubSpot, detailing the types of associations and the related objects involved. */
export type Part2PublicAssociationsForObject = {
  to: Part2PublicObjectId;
  /** The types of associations that exist between the object and other entities, indicating the nature of their relationship. */
  types: (Part2AssociationSpec)[];
};

/** Input data for merging two records. */
export type Part2PublicMergeInput = {
  /** The ID of the company to merge into the primary. */
  objectIdToMerge: string;
  /** The ID of the primary company, which the other will merge into. */
  primaryObjectId: string;
};

/** Contains the Id of a Public Object */
export type Part2PublicObjectId = {
  /** The ID of the target record to associate. */
  id: string;
};

/** Describes a search request */
export type Part2PublicObjectSearchRequest = {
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
};

/** Represents a warning message related to a public object in HubSpot, providing details about the nature and context of the warning. */
export type Part2PublicObjectWarning = {
  /** The classification of the warning, indicating the type or nature of the issue. */
  category: string;
  /** Additional information or metadata about the warning, providing context for understanding the issue. */
  context: { [key: string]: string | undefined };
  /** The text of the warning message, providing information about the issue or alert. */
  message: string;
};

/** A simple public object. */
export type Part2SimplePublicObject = {
  /** Whether the object is archived. */
  archived: boolean;
  /** The timestamp when the object was archived, in ISO 8601 format. */
  archivedAt?: string;
  /** The timestamp when the object was created, in ISO 8601 format. */
  createdAt: string;
  /** The unique ID of the object. */
  id: string;
  /** An identifier used to trace the write request for the object. Set a unique ID for each write operation; it is returned with any errors so you can identify which request encountered which error. */
  objectWriteTraceId?: string;
  /** Key-value pairs representing the properties of the object. */
  properties: { [key: string]: string | undefined };
  /** Key-value pairs representing the properties of the object along with their history, each with a timestamp and source information. */
  propertiesWithHistory?: { [key: string]: (Part2ValueWithTimestamp)[] | undefined };
  /** The timestamp when the object was last updated, in ISO 8601 format. */
  updatedAt: string;
  /** The URL associated with the object. */
  url?: string;
  warnings?: (Part2PublicObjectWarning)[];
};

/** Contains the Id of a Public Object */
export type Part2SimplePublicObjectId = {
  /** The unique ID of the object. */
  id: string;
};

/** Represents the input required to update a CRM object, containing an object with property names and their corresponding values. */
export type Part2SimplePublicObjectInput = {
  /** The company property values to set. */
  properties: { [key: string]: string | undefined };
};

/** Is the input object used to create a new CRM object, containing the properties to be set and optional associations to link the new record with other CRM objects. */
export type Part2SimplePublicObjectInputForCreate = {
  /** An array that specifies the relationships between the new public object and existing objects. This is required to establish how the new object is connected within the system. */
  associations: (Part2PublicAssociationsForObject)[];
  /** The company property values to set. */
  properties: { [key: string]: string | undefined };
};

/** Represents a CRM object along with its properties, timestamps, and a set of associated object IDs grouped by association type. */
export type Part2SimplePublicObjectWithAssociations = {
  /** Whether the object is archived. */
  archived: boolean;
  /** The timestamp when the object was archived, in ISO 8601 format. */
  archivedAt?: string;
  /** A map of associated object types to their associated IDs. */
  associations?: { [key: string]: Part2CollectionResponseAssociatedId | undefined };
  /** The timestamp when the object was created, in ISO 8601 format. */
  createdAt: string;
  /** The unique ID of the object. */
  id: string;
  /** An identifier used for tracing the creation or update request of the object. */
  objectWriteTraceId?: string;
  /** Key value pairs representing the properties of the object. */
  properties: { [key: string]: string | undefined };
  /** Key-value pairs representing the properties of the object along with their history. */
  propertiesWithHistory?: { [key: string]: (Part2ValueWithTimestamp)[] | undefined };
  /** The timestamp when the object was last updated, in ISO 8601 format. */
  updatedAt: string;
  /** The URL link to access this object. */
  url?: string;
  warnings?: (Part2PublicObjectWarning)[];
};

/** Represents a standard error response in the HubSpot API, providing detailed information about an error that occurred during an API request. */
export type Part2StandardError = {
  /** The main category of the error. */
  category: string;
  /** Additional context-specific information related to the error. */
  context: { [key: string]: (string)[] | undefined };
  /** The detailed error objects. */
  errors: (Part2ErrorDetail)[];
  /** A unique ID for the error instance. */
  id?: string;
  /** URLs linking to documentation or resources associated with the error. */
  links: { [key: string]: string | undefined };
  /** A human-readable string describing the error and possible remediation steps. */
  message: string;
  /** A text status code for the error, typically "error". */
  status: string;
  /** A more specific error category within each main category. */
  subCategory?: { [key: string]: unknown };
};

/** Property model that includes timestamp. */
export type Part2ValueWithTimestamp = {
  /** A string identifier for the specific source of the value. */
  sourceId?: string;
  /** A human-readable label. */
  sourceLabel?: string;
  /** A string indicating the type of source from which the value originated. */
  sourceType: string;
  /** The timestamp when the property was updated, in ISO 8601 format. */
  timestamp: string;
  /** The ID of the user who last updated the property. */
  updatedByUserId?: number;
  /** The property value. */
  value: string;
};

/** Contains the id and type of an association */
export type Part3AssociatedId = {
  /** The ID for the association type. */
  id: string;
  /** The type of association. */
  type: string;
};

/** Defines the type, direction, and details of the relationship between two CRM objects. */
export type Part3AssociationSpec = {
  /** The category of the association, such as "HUBSPOT_DEFINED". */
  associationCategory: "HUBSPOT_DEFINED" | "INTEGRATOR_DEFINED" | "USER_DEFINED" | "WORK";
  /** The ID representing the specific type of association. */
  associationTypeId: number;
};

/** Specifies the input for reading a batch of CRM objects, including arrays of object IDs, requested property names (with optional history), and an optional unique identifying property. */
export type Part3BatchReadInputSimplePublicObjectId = {
  /** When using a custom unique value property to retrieve records, the name of the property. Do not include this parameter if retrieving by record ID. */
  idProperty?: string;
  /** An array of SimplePublicObjectId objects, each containing the ID of an object to be read. */
  inputs: (Part3SimplePublicObjectId)[];
  /** Key-value pairs for setting properties for the new object. */
  properties: (string)[];
  /** Key-value pairs for setting properties for the new object and their histories. */
  propertiesWithHistory: (string)[];
};

/** A public object batch response object */
export type Part3BatchResponseSimplePublicObject = {
  /** The timestamp when the batch processing was completed, in ISO 8601 format. */
  completedAt: string;
  /** An object containing relevant links related to the batch request. */
  links?: { [key: string]: string | undefined };
  /** The timestamp when the batch request was initially made, in ISO 8601 format. */
  requestedAt?: string;
  /** An array of SimplePublicObject items representing the results of the batch operation. */
  results: (Part3SimplePublicObject)[];
  /** The timestamp when the batch processing began, in ISO 8601 format. */
  startedAt: string;
  /** The status of the batch processing request. The expected value is "COMPLETE". */
  status: "CANCELED" | "COMPLETE" | "PENDING" | "PROCESSING";
};

/** Represents the result of a batch operation on CRM objects, including the processing status, batch results, timestamps, and a list of any errors encountered during the operation. */
export type Part3BatchResponseSimplePublicObjectWithErrors = {
  /** The timestamp when the batch process was completed, in ISO 8601 format. */
  completedAt: string;
  errors?: (Part3StandardError)[];
  /** An object containing relevant links related to the batch request. */
  links?: { [key: string]: string | undefined };
  /** The number of errors encountered during the batch process. */
  numErrors?: number;
  /** The timestamp when the batch process was initiated, in ISO 8601 format. */
  requestedAt?: string;
  results: (Part3SimplePublicObject)[];
  /** The timestamp when the batch process began execution, in ISO 8601 format. */
  startedAt: string;
  /** The status of the batch processing request - "PENDING", "PROCESSING", "CANCELLED", or "COMPLETE" */
  status: "CANCELED" | "COMPLETE" | "PENDING" | "PROCESSING";
};

/** Represents a collection of associated IDs returned by an API request, including pagination details for navigating through the results. */
export type Part3CollectionResponseAssociatedId = {
  paging?: Part3Paging;
  /** A list of associated IDs retrieved from the API request. */
  results: (Part3AssociatedId)[];
};

/** Represents a paginated collection response that includes simple public objects with their associations. This component is used to handle the results and pagination details when retrieving a list of objects from the API. */
export type Part3CollectionResponseSimplePublicObjectWithAssociationsForwardPaging = {
  paging?: Part3ForwardPaging;
  /** An array of simple public objects that are included in the current page of the response. Each object may include its associated data. */
  results: (Part3SimplePublicObjectWithAssociations)[];
};

/** Represents a list of simple objects returned from an API request, along with the total count of objects available. */
export type Part3CollectionResponseWithTotalSimplePublicObject = {
  paging?: Part3Paging;
  /** An array containing the simple public objects returned in the current page of the response. This property is required. */
  results: (Part3SimplePublicObject)[];
  /** The number of available results */
  total: number;
};

/** Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response. */
export type Part3ErrorDetail = {
  /** The status code associated with the error detail */
  code?: string;
  /** Context about the error condition */
  context?: { [key: string]: (string)[] | undefined };
  /** The name of the field or parameter in which the error was found. */
  in?: string;
  /** A human readable message describing the error along with remediation steps where appropriate */
  message: string;
  /** A specific category that contains more specific detail about the error */
  subCategory?: string;
};

/** Defines a single condition for searching CRM objects, specifying the property to filter on, the operator to use (such as equals, greater than, or contains), and the value(s) to compare against. */
export type Part3Filter = {
  /** The upper boundary value when using ranged-based filters. */
  highValue?: string;
  /** The comparison operator used in the filter, such as "EQ" or "GT". */
  operator: "BETWEEN" | "CONTAINS_TOKEN" | "EQ" | "GT" | "GTE" | "HAS_PROPERTY" | "IN" | "LT" | "LTE" | "NEQ" | "NOT_CONTAINS_TOKEN" | "NOT_HAS_PROPERTY" | "NOT_IN";
  /** The name of the property to apply the filter to. */
  propertyName: string;
  /** The value to match against the property. */
  value?: string;
  /** The values to match against the property. */
  values?: (string)[];
};

/** Represents a group of filters used to query data within HubSpot. This component is used to define criteria for filtering records in various API endpoints. */
export type Part3FilterGroup = {
  /** A list of individual filter criteria that are applied together as a group. Each filter specifies a condition that records must meet to be included in the results. */
  filters: (Part3Filter)[];
};

/** Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page. */
export type Part3ForwardPaging = {
  next?: Part3NextPage;
};

/** Specifies the paging information needed to retrieve the next set of results in a paginated API response */
export type Part3NextPage = {
  /** A paging cursor token for retrieving subsequent pages. */
  after: string;
  /** A URL that can be used to retrieve the next page results. */
  link?: string;
};

/** Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results. */
export type Part3Paging = {
  next?: Part3NextPage;
  prev?: Part3PreviousPage;
};

/** specifies the paging information needed to retrieve the previous set of results in a paginated API response */
export type Part3PreviousPage = {
  /** A paging cursor token for retrieving previous pages. */
  before: string;
  /** A URL that can be used to retrieve the previous pages' results. */
  link?: string;
};

/** Represents the associations for a specific object in HubSpot, detailing the types of associations and the related objects involved. */
export type Part3PublicAssociationsForObject = {
  to: Part3PublicObjectId;
  /** The types of associations that exist between the object and other entities, indicating the nature of their relationship. */
  types: (Part3AssociationSpec)[];
};

/** Input data for merging two records. */
export type Part3PublicMergeInput = {
  /** The ID of the object that will be merged into the primary object. */
  objectIdToMerge: string;
  /** The ID of the object that will remain after the merge. */
  primaryObjectId: string;
};

/** Contains the Id of a Public Object */
export type Part3PublicObjectId = {
  /** The unique ID of the object. */
  id: string;
};

/** Describes a search request */
export type Part3PublicObjectSearchRequest = {
  /** A paging cursor token for retrieving subsequent pages. */
  after: string;
  /** Up to 6 groups of filters defining additional query criteria. */
  filterGroups: (Part3FilterGroup)[];
  /** The maximum results to return, up to 200 objects. */
  limit: number;
  /** A list of property names to include in the response. */
  properties: (string)[];
  /** The search query string, up to 3000 characters. */
  query?: string;
  /** Specifies sorting order based on object properties. */
  sorts: (string)[];
};

/** Represents a warning message related to a public object in HubSpot, providing details about the nature and context of the warning. */
export type Part3PublicObjectWarning = {
  /** The classification of the warning, indicating the type or nature of the issue. */
  category: string;
  /** Additional information or metadata about the warning, providing context for understanding the issue. */
  context: { [key: string]: string | undefined };
  /** The text of the warning message, providing information about the issue or alert. */
  message: string;
};

/** A simple public object. */
export type Part3SimplePublicObject = {
  /** Whether the object is archived. */
  archived: boolean;
  /** The timestamp when the object was archived, in ISO 8601 format. */
  archivedAt?: string;
  /** The timestamp when the object was created, in ISO 8601 format. */
  createdAt: string;
  /** The unique ID of the object. */
  id: string;
  /** An identifier used for tracing the creation or update request of the object. */
  objectWriteTraceId?: string;
  /** Key-value pairs representing the properties of the object. */
  properties: { [key: string]: string | undefined };
  /** Key-value pairs representing the properties of the object along with their history. */
  propertiesWithHistory?: { [key: string]: (Part3ValueWithTimestamp)[] | undefined };
  /** The timestamp when the object was last updated, in ISO 8601 format. */
  updatedAt: string;
  /** The URL associated with the object. */
  url?: string;
  warnings?: (Part3PublicObjectWarning)[];
};

/** Contains the Id of a Public Object */
export type Part3SimplePublicObjectId = {
  /** The unique ID of the object. */
  id: string;
};

/** Represents the input required to update a CRM object, containing an object with property names and their corresponding values. */
export type Part3SimplePublicObjectInput = {
  /** Key value pairs representing the properties of the object. */
  properties: { [key: string]: string | undefined };
};

/** Is the input object used to create a new CRM object, containing the properties to be set and optional associations to link the new record with other CRM objects. */
export type Part3SimplePublicObjectInputForCreate = {
  /** An array that specifies the relationships between the new public object and existing objects. This is required to establish how the new object is connected within the system. */
  associations: (Part3PublicAssociationsForObject)[];
  /** Key-value pairs for setting properties for the new object. */
  properties: { [key: string]: string | undefined };
};

/** Represents a CRM object along with its properties, timestamps, and a set of associated object IDs grouped by association type. */
export type Part3SimplePublicObjectWithAssociations = {
  /** Whether the object is archived. */
  archived: boolean;
  /** The timestamp when the object was archived, in ISO 8601 format. */
  archivedAt?: string;
  /** A list defining relationships with other objects. */
  associations?: { [key: string]: Part3CollectionResponseAssociatedId | undefined };
  /** The timestamp when the object was created, in ISO 8601 format. */
  createdAt: string;
  /** The unique ID of the object. */
  id: string;
  /** An identifier used for tracing the creation or update request of the object. */
  objectWriteTraceId?: string;
  /** Key value pairs representing the properties of the object. */
  properties: { [key: string]: string | undefined };
  /** Key-value pairs representing the properties of the object along with their history. */
  propertiesWithHistory?: { [key: string]: (Part3ValueWithTimestamp)[] | undefined };
  /** The timestamp when the object was last updated, in ISO 8601 format. */
  updatedAt: string;
  /** The URL link to access this object. */
  url?: string;
  warnings?: (Part3PublicObjectWarning)[];
};

/** Represents a standard error response in the HubSpot API, providing detailed information about an error that occurred during an API request. */
export type Part3StandardError = {
  /** The main category of the error. */
  category: string;
  /** Additional context-specific information related to the error. */
  context: { [key: string]: (string)[] | undefined };
  /** The detailed error objects. */
  errors: (Part3ErrorDetail)[];
  /** A unique ID for the error instance. */
  id?: string;
  /** URLs linking to documentation or resources associated with the error. */
  links: { [key: string]: string | undefined };
  /** A human-readable string describing the error and possible remediation steps. */
  message: string;
  /** The HTTP status code associated with the error. */
  status: string;
  /** A more specific error category within each main category. */
  subCategory?: { [key: string]: unknown };
};

/** Property model that includes timestamp. */
export type Part3ValueWithTimestamp = {
  /** The unique ID of the property. */
  sourceId?: string;
  /** A human-readable label. */
  sourceLabel?: string;
  /** The property type. */
  sourceType: string;
  /** The timestamp when the property was updated, in ISO 8601 format. */
  timestamp: string;
  /** The ID of the user who last updated the property. */
  updatedByUserId?: number;
  /** The property value. */
  value: string;
};

/** Contains the id and type of an association */
export type Part4AssociatedId = {
  /** The unique identifier for the associated object. */
  id: string;
  /** The type of associations. */
  type: string;
};

/** Defines the type, direction, and details of the relationship between two CRM objects. */
export type Part4AssociationSpec = {
  /** The category of the association, indicating its origin or purpose. Valid values include "HUBSPOT_DEFINED", "USER_DEFINED", "INTEGRATOR_DEFINED", and "WORK". */
  associationCategory: "HUBSPOT_DEFINED" | "INTEGRATOR_DEFINED" | "USER_DEFINED" | "WORK";
  /** An integer representing the unique identifier for the type of association. */
  associationTypeId: number;
};

/** Specifies the input for reading a batch of CRM objects, including arrays of object IDs, requested property names (with optional history), and an optional unique identifying property. */
export type Part4BatchReadInputSimplePublicObjectId = {
  /** When using a custom unique value property to retrieve records, the name of the property. Do not include this parameter if retrieving by record ID. */
  idProperty?: string;
  /** An array of SimplePublicObjectId objects, each containing the ID of an object to be read. */
  inputs: (Part4SimplePublicObjectId)[];
  /** An array of the property names to be returned in the response. If a specified property is not present on the requested object(s), it will be ignored. */
  properties: (string)[];
  /** An array of the property names to be returned along with their history of previous values. If a specified property is not present on the requested object(s), it will be ignored. */
  propertiesWithHistory: (string)[];
};

/** A public object batch response object */
export type Part4BatchResponseSimplePublicObject = {
  /** The timestamp when the batch processing was completed, in ISO 8601 format. */
  completedAt: string;
  /** A map of link names to associated URIs, providing additional information or actions related to the batch operation. */
  links?: { [key: string]: string | undefined };
  /** The timestamp when the batch request was initially made, in ISO 8601 format. */
  requestedAt?: string;
  /** An array of SimplePublicObject items representing the results of the batch operation. */
  results: (Part4SimplePublicObject)[];
  /** The timestamp when the batch processing began, in ISO 8601 format. */
  startedAt: string;
  /** The status of the batch processing request. The expected value is "COMPLETE". */
  status: "CANCELED" | "COMPLETE" | "PENDING" | "PROCESSING";
};

/** Represents the result of a batch operation on CRM objects, including the processing status, batch results, timestamps, and a list of any errors encountered during the operation. */
export type Part4BatchResponseSimplePublicObjectWithErrors = {
  /** The timestamp when the batch process was completed, in ISO 8601 format. */
  completedAt: string;
  errors?: (Part4StandardError)[];
  /** An object containing relevant links related to the batch request. */
  links?: { [key: string]: string | undefined };
  /** The number of errors encountered during the batch process. */
  numErrors?: number;
  /** The timestamp when the batch process was initiated, in ISO 8601 format. */
  requestedAt?: string;
  results: (Part4SimplePublicObject)[];
  /** The timestamp when the batch process began execution, in ISO 8601 format. */
  startedAt: string;
  /** The status of the batch processing request - "PENDING", "PROCESSING", "CANCELLED", or "COMPLETE" */
  status: "CANCELED" | "COMPLETE" | "PENDING" | "PROCESSING";
};

/** Represents a collection of associated IDs returned by an API request, including pagination details for navigating through the results. */
export type Part4CollectionResponseAssociatedId = {
  paging?: Part4Paging;
  /** A list of associated IDs retrieved from the API request. */
  results: (Part4AssociatedId)[];
};

/** Represents a paginated collection response that includes simple public objects with their associations. This component is used to handle the results and pagination details when retrieving a list of objects from the API. */
export type Part4CollectionResponseSimplePublicObjectWithAssociationsForwardPaging = {
  paging?: Part4ForwardPaging;
  /** An array of simple public objects that are included in the current page of the response. Each object may include its associated data. */
  results: (Part4SimplePublicObjectWithAssociations)[];
};

/** Represents a list of simple objects returned from an API request, along with the total count of objects available. */
export type Part4CollectionResponseWithTotalSimplePublicObject = {
  paging?: Part4Paging;
  /** An array containing the simple public objects returned in the current page of the response. This property is required. */
  results: (Part4SimplePublicObject)[];
  /** The number of available results */
  total: number;
};

/** Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response. */
export type Part4ErrorDetail = {
  /** The status code associated with the error detail */
  code?: string;
  /** Context about the error condition */
  context?: { [key: string]: (string)[] | undefined };
  /** The name of the field or parameter in which the error was found. */
  in?: string;
  /** A human readable message describing the error along with remediation steps where appropriate */
  message: string;
  /** A specific category that contains more specific detail about the error */
  subCategory?: string;
};

/** Defines a single condition for searching CRM objects, specifying the property to filter on, the operator to use (such as equals, greater than, or contains), and the value(s) to compare against. */
export type Part4Filter = {
  /** The upper boundary value when using ranged-based filters. */
  highValue?: string;
  /** The comparison operator used in the filter, such as "EQ" or "GT". */
  operator: "BETWEEN" | "CONTAINS_TOKEN" | "EQ" | "GT" | "GTE" | "HAS_PROPERTY" | "IN" | "LT" | "LTE" | "NEQ" | "NOT_CONTAINS_TOKEN" | "NOT_HAS_PROPERTY" | "NOT_IN";
  /** The name of the property to apply the filter to. */
  propertyName: string;
  /** The value to match against the property. */
  value?: string;
  /** The values to match against the property. */
  values?: (string)[];
};

/** Represents a group of filters used to query data within HubSpot. This component is used to define criteria for filtering records in various API endpoints. */
export type Part4FilterGroup = {
  /** A list of individual filter criteria that are applied together as a group. Each filter specifies a condition that records must meet to be included in the results. */
  filters: (Part4Filter)[];
};

/** Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page. */
export type Part4ForwardPaging = {
  next?: Part4NextPage;
};

/** Specifies the paging information needed to retrieve the next set of results in a paginated API response */
export type Part4NextPage = {
  /** A paging cursor token for retrieving subsequent pages. */
  after: string;
  /** A URL that can be used to retrieve the next page results. */
  link?: string;
};

/** Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results. */
export type Part4Paging = {
  next?: Part4NextPage;
  prev?: Part4PreviousPage;
};

/** specifies the paging information needed to retrieve the previous set of results in a paginated API response */
export type Part4PreviousPage = {
  /** A paging cursor token for retrieving previous pages. */
  before: string;
  /** A URL that can be used to retrieve the previous pages' results. */
  link?: string;
};

/** Represents the associations for a specific object in HubSpot, detailing the types of associations and the related objects involved. */
export type Part4PublicAssociationsForObject = {
  to: Part4PublicObjectId;
  /** The types of associations that exist between the object and other entities, indicating the nature of their relationship. */
  types: (Part4AssociationSpec)[];
};

/** Input data for merging two records. */
export type Part4PublicMergeInput = {
  /** The ID of the object that will be merged into the primary object. */
  objectIdToMerge: string;
  /** The ID of the primary object into which another object will be merged. */
  primaryObjectId: string;
};

/** Contains the Id of a Public Object */
export type Part4PublicObjectId = {
  /** The unique ID of the object. */
  id: string;
};

/** Describes a search request */
export type Part4PublicObjectSearchRequest = {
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
};

/** Represents a warning message related to a public object in HubSpot, providing details about the nature and context of the warning. */
export type Part4PublicObjectWarning = {
  /** The classification of the warning, indicating the type or nature of the issue. */
  category: string;
  /** Additional information or metadata about the warning, providing context for understanding the issue. */
  context: { [key: string]: string | undefined };
  /** The text of the warning message, providing information about the issue or alert. */
  message: string;
};

/** A simple public object. */
export type Part4SimplePublicObject = {
  /** Whether the object is archived. */
  archived: boolean;
  /** The timestamp when the object was archived, in ISO 8601 format. */
  archivedAt?: string;
  /** The timestamp when the object was created, in ISO 8601 format. */
  createdAt: string;
  /** The unique ID of the object. */
  id: string;
  /** An identifier used to trace the write request for the object. Set a unique ID for each write operation; it is returned with any errors so you can identify which request encountered which error. */
  objectWriteTraceId?: string;
  /** Key-value pairs representing the properties of the object. */
  properties: { [key: string]: string | undefined };
  /** Key-value pairs representing the properties of the object along with their history, each with a timestamp and source information. */
  propertiesWithHistory?: { [key: string]: (Part4ValueWithTimestamp)[] | undefined };
  /** The timestamp when the object was last updated, in ISO 8601 format. */
  updatedAt: string;
  /** The URL associated with the object. */
  url?: string;
  warnings?: (Part4PublicObjectWarning)[];
};

/** Contains the Id of a Public Object */
export type Part4SimplePublicObjectId = {
  /** The unique ID of the object. */
  id: string;
};

/** Represents the input required to update a CRM object, containing an object with property names and their corresponding values. */
export type Part4SimplePublicObjectInput = {
  /** Key value pairs representing the properties of the object. */
  properties: { [key: string]: string | undefined };
};

/** Is the input object used to create a new CRM object, containing the properties to be set and optional associations to link the new record with other CRM objects. */
export type Part4SimplePublicObjectInputForCreate = {
  /** An array that specifies the relationships between the new public object and existing objects. This is required to establish how the new object is connected within the system. */
  associations: (Part4PublicAssociationsForObject)[];
  /** Key-value pairs for setting properties for the new object. */
  properties: { [key: string]: string | undefined };
};

/** Represents a CRM object along with its properties, timestamps, and a set of associated object IDs grouped by association type. */
export type Part4SimplePublicObjectWithAssociations = {
  /** Whether the object is archived. */
  archived: boolean;
  /** The timestamp when the object was archived, in ISO 8601 format. */
  archivedAt?: string;
  /** A map of associated object types to their associated IDs. */
  associations?: { [key: string]: Part4CollectionResponseAssociatedId | undefined };
  /** The timestamp when the object was created, in ISO 8601 format. */
  createdAt: string;
  /** The unique ID of the object. */
  id: string;
  /** An identifier used for tracing the creation or update request of the object. */
  objectWriteTraceId?: string;
  /** Key value pairs representing the properties of the object. */
  properties: { [key: string]: string | undefined };
  /** Key-value pairs representing the properties of the object along with their history. */
  propertiesWithHistory?: { [key: string]: (Part4ValueWithTimestamp)[] | undefined };
  /** The timestamp when the object was last updated, in ISO 8601 format. */
  updatedAt: string;
  /** The URL link to access this object. */
  url?: string;
  warnings?: (Part4PublicObjectWarning)[];
};

/** Represents a standard error response in the HubSpot API, providing detailed information about an error that occurred during an API request. */
export type Part4StandardError = {
  /** The main category of the error. */
  category: string;
  /** Additional context-specific information related to the error. */
  context: { [key: string]: (string)[] | undefined };
  /** The detailed error objects. */
  errors: (Part4ErrorDetail)[];
  /** A unique ID for the error instance. */
  id?: string;
  /** URLs linking to documentation or resources associated with the error. */
  links: { [key: string]: string | undefined };
  /** A human-readable string describing the error and possible remediation steps. */
  message: string;
  /** A text status code for the error, typically "error". */
  status: string;
  /** A more specific error category within each main category. */
  subCategory?: { [key: string]: unknown };
};

/** Property model that includes timestamp. */
export type Part4ValueWithTimestamp = {
  /** A string identifier for the specific source of the value. */
  sourceId?: string;
  /** A human-readable label. */
  sourceLabel?: string;
  /** A string indicating the type of source from which the value originated. */
  sourceType: string;
  /** The timestamp when the property was updated, in ISO 8601 format. */
  timestamp: string;
  /** The ID of the user who last updated the property. */
  updatedByUserId?: number;
  /** The property value. */
  value: string;
};

export type Part5CollectionResponsePublicOwnerForwardPaging = {
  paging?: Part5ForwardPaging;
  /** An array of PublicOwner objects, each representing an individual owner with their specific details. */
  results: (Part5PublicOwner)[];
};

/** Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page. */
export type Part5ForwardPaging = {
  next?: Part5NextPage;
};

/** Specifies the paging information needed to retrieve the next set of results in a paginated API response */
export type Part5NextPage = {
  /** A string token used as a cursor for pagination, indicating the position after the last item on the current page. */
  after: string;
  /** A string containing the URL link to the next page of results. */
  link?: string;
};

export type Part5PublicOwner = {
  /** Indicates whether the owner is archived. */
  archived: boolean;
  /** The date and time when the owner was created. */
  createdAt: string;
  /** The email address of the owner. */
  email?: string;
  /** The first name of the owner. */
  firstName?: string;
  /** The unique identifier of the owner. */
  id: string;
  /** The last name of the owner. */
  lastName?: string;
  /** An array of teams associated with the owner, where each team is represented by a PublicTeam object. */
  teams?: (Part5PublicTeam)[];
  /** The type of the owner, which can be either PERSON or QUEUE. */
  type: "PERSON" | "QUEUE";
  /** The date and time when the owner was last updated. */
  updatedAt: string;
  /** The user ID of the owner. */
  userId?: number;
  /** The user ID of the owner, including inactive users. */
  userIdIncludingInactive?: number;
};

export type Part5PublicTeam = {
  /** The unique identifier for the team, represented as a string. */
  id: string;
  /** The name of the team, represented as a string. */
  name: string;
  /** A boolean indicating whether this team is the primary team. */
  primary: boolean;
};

export type CollectionResponsePipelineNoPaging = {
  results: (Pipeline)[];
};

export type CollectionResponsePipelineStageNoPaging = {
  results: (PipelineStage)[];
};

export type Pipeline = {
  /** Whether the pipeline is archived. */
  archived: boolean;
  /** The date the pipeline was archived. `archivedAt` will only be present if the pipeline is archived. */
  archivedAt?: string;
  /** The date the pipeline was created. The default pipelines will have createdAt = 0. */
  createdAt: string;
  /** The order for displaying this pipeline. If two pipelines have a matching `displayOrder`, they will be sorted alphabetically by label. */
  displayOrder: number;
  /** A unique identifier generated by HubSpot that can be used to retrieve and update the pipeline. */
  id: string;
  /** A unique label used to organize pipelines in HubSpot's UI */
  label: string;
  /** The stages associated with the pipeline. They can be retrieved and updated via the pipeline stages endpoints. */
  stages: (PipelineStage)[];
  /** The date the pipeline was last updated. */
  updatedAt: string;
};

export type PipelineStage = {
  /** Whether the pipeline is archived. */
  archived: boolean;
  /** The date the pipeline was archived. `archivedAt` will only be present if the pipeline is archived. */
  archivedAt?: string;
  /** The date the pipeline stage was created. The stages on default pipelines will have createdAt = 0. */
  createdAt: string;
  /** The order for displaying this pipeline stage. If two pipeline stages have a matching `displayOrder`, they will be sorted alphabetically by label. */
  displayOrder: number;
  /** A unique identifier generated by HubSpot that can be used to retrieve and update the pipeline stage. */
  id: string;
  /** A label used to organize pipeline stages in HubSpot's UI. Each pipeline stage's label must be unique within that pipeline. */
  label: string;
  /** A JSON object containing properties that are not present on all object pipelines.  For `deals` pipelines, the `probability` field is required (`{ "probability": 0.5 }`), and represents the likelihood a deal will close. Possible values are between 0.0 and 1.0 in increments of 0.1.  For `tickets` pipelines, the `ticketState` field is optional (`{ "ticketState": "OPEN" }`), and represents whether the ticket remains open or has been closed by a member of your Support team. Possible values are `OPEN` or `CLOSED`. */
  metadata: { [key: string]: string | undefined };
  /** The date the pipeline stage was last updated. */
  updatedAt: string;
  /** Defines the level of write access for the pipeline stage, with possible values being CRM_PERMISSIONS_ENFORCEMENT, READ_ONLY, or INTERNAL_ONLY. */
  writePermissions: "CRM_PERMISSIONS_ENFORCEMENT" | "INTERNAL_ONLY" | "READ_ONLY";
};
