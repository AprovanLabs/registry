import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "contacts/list": {
    "accessPath": [
      "contacts",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/crm/objects/2026-03/contacts",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "after",
      "archived",
      "associations",
      "limit",
      "properties",
      "propertiesWithHistory"
    ],
    "description": "Retrieve contacts",
    "parameterDescriptions": {
      "after": "The paging cursor token of the last successfully read resource will be returned as the `paging.next.after` JSON property of a paged response containing more results.",
      "archived": "Whether to return only results that have been archived.",
      "associations": "A comma separated list of object types to retrieve associated IDs for. If any of the specified associations do not exist, they will be ignored.",
      "limit": "The maximum number of results to display per page.",
      "properties": "A comma separated list of the properties to be returned in the response. If any of the specified properties are not present on the requested object(s), they will be ignored.",
      "propertiesWithHistory": "A comma separated list of the properties to be returned along with their history of previous values. If any of the specified properties are not present on the requested object(s), they will be ignored. Usage of this parameter will reduce the maximum number of objects that can be read by a single request."
    }
  },
  "contacts/create": {
    "accessPath": [
      "contacts",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "associations",
      "properties"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/crm/objects/2026-03/contacts",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a contact"
  },
  "contacts/batchRead": {
    "accessPath": [
      "contacts",
      "batchRead"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "idProperty",
      "inputs",
      "properties",
      "propertiesWithHistory"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/crm/objects/2026-03/contacts/batch/read",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "archived"
    ],
    "description": "Retrieve a batch of contacts",
    "parameterDescriptions": {
      "archived": "Whether to return only results that have been archived."
    }
  },
  "contacts/merge": {
    "accessPath": [
      "contacts",
      "merge"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "objectIdToMerge",
      "primaryObjectId"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/crm/objects/2026-03/contacts/merge",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Merge two contacts"
  },
  "contacts/search": {
    "accessPath": [
      "contacts",
      "search"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "after",
      "filterGroups",
      "limit",
      "properties",
      "query",
      "sorts"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/crm/objects/2026-03/contacts/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Search for contacts"
  },
  "contacts/get": {
    "accessPath": [
      "contacts",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/crm/objects/2026-03/contacts/{contactId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "contactId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "archived",
      "associations",
      "idProperty",
      "properties",
      "propertiesWithHistory"
    ],
    "description": "Retrieve a contact",
    "parameterDescriptions": {
      "archived": "Whether to return only results that have been archived.",
      "associations": "A comma separated list of object types to retrieve associated IDs for. If any of the specified associations do not exist, they will be ignored.",
      "idProperty": "The name of a property whose values are unique for this object type",
      "properties": "A comma separated list of the properties to be returned in the response. If any of the specified properties are not present on the requested object(s), they will be ignored.",
      "propertiesWithHistory": "A comma separated list of the properties to be returned along with their history of previous values. If any of the specified properties are not present on the requested object(s), they will be ignored."
    }
  },
  "contacts/update": {
    "accessPath": [
      "contacts",
      "update"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "properties"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/crm/objects/2026-03/contacts/{contactId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "contactId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "idProperty"
    ],
    "description": "Update a contact",
    "parameterDescriptions": {
      "idProperty": "The name of a property whose values are unique for this object type"
    }
  },
  "contacts/delete": {
    "accessPath": [
      "contacts",
      "delete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/crm/objects/2026-03/contacts/{contactId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "contactId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Archive a contact"
  },
  "companies/list": {
    "accessPath": [
      "companies",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/crm/objects/2026-03/companies",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "after",
      "archived",
      "associations",
      "limit",
      "properties",
      "propertiesWithHistory"
    ],
    "description": "Retrieve companies",
    "parameterDescriptions": {
      "after": "The paging cursor token of the last successfully read resource will be returned as the `paging.next.after` JSON property of a paged response containing more results.",
      "archived": "Whether to return only results that have been archived.",
      "associations": "A comma separated list of object types to retrieve associated IDs for. If any of the specified associations do not exist, they will be ignored.",
      "limit": "The maximum number of results to display per page.",
      "properties": "A comma separated list of the properties to be returned in the response. If any of the specified properties are not present on the requested object(s), they will be ignored.",
      "propertiesWithHistory": "A comma separated list of the properties to be returned along with their history of previous values. If any of the specified properties are not present on the requested object(s), they will be ignored. Usage of this parameter will reduce the maximum number of objects that can be read by a single request."
    }
  },
  "companies/create": {
    "accessPath": [
      "companies",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "associations",
      "properties"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/crm/objects/2026-03/companies",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a company"
  },
  "companies/batchRead": {
    "accessPath": [
      "companies",
      "batchRead"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "idProperty",
      "inputs",
      "properties",
      "propertiesWithHistory"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/crm/objects/2026-03/companies/batch/read",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "archived"
    ],
    "description": "Retrieve a batch of companies",
    "parameterDescriptions": {
      "archived": "Whether to return only results that have been archived."
    }
  },
  "companies/merge": {
    "accessPath": [
      "companies",
      "merge"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "objectIdToMerge",
      "primaryObjectId"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/crm/objects/2026-03/companies/merge",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Merge two companies"
  },
  "companies/search": {
    "accessPath": [
      "companies",
      "search"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "after",
      "filterGroups",
      "limit",
      "properties",
      "query",
      "sorts"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/crm/objects/2026-03/companies/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Search for companies"
  },
  "companies/get": {
    "accessPath": [
      "companies",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/crm/objects/2026-03/companies/{companyId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "companyId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "archived",
      "associations",
      "idProperty",
      "properties",
      "propertiesWithHistory"
    ],
    "description": "Retrieve a company",
    "parameterDescriptions": {
      "archived": "Whether to return only results that have been archived.",
      "associations": "A comma separated list of object types to retrieve associated IDs for. If any of the specified associations do not exist, they will be ignored.",
      "idProperty": "The name of a property whose values are unique for this object type",
      "properties": "A comma separated list of the properties to be returned in the response. If any of the specified properties are not present on the requested object(s), they will be ignored.",
      "propertiesWithHistory": "A comma separated list of the properties to be returned along with their history of previous values. If any of the specified properties are not present on the requested object(s), they will be ignored."
    }
  },
  "companies/update": {
    "accessPath": [
      "companies",
      "update"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "properties"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/crm/objects/2026-03/companies/{companyId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "companyId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "idProperty"
    ],
    "description": "Update a company",
    "parameterDescriptions": {
      "idProperty": "The name of a property whose values are unique for this object type"
    }
  },
  "companies/delete": {
    "accessPath": [
      "companies",
      "delete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/crm/objects/2026-03/companies/{companyId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "companyId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Archive a company"
  },
  "deals/list": {
    "accessPath": [
      "deals",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/crm/objects/2026-03/deals",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "after",
      "archived",
      "associations",
      "limit",
      "properties",
      "propertiesWithHistory"
    ],
    "description": "List",
    "parameterDescriptions": {
      "after": "The paging cursor token of the last successfully read resource will be returned as the `paging.next.after` JSON property of a paged response containing more results.",
      "archived": "Whether to return only results that have been archived.",
      "associations": "A comma separated list of object types to retrieve associated IDs for. If any of the specified associations do not exist, they will be ignored.",
      "limit": "The maximum number of results to display per page.",
      "properties": "A comma separated list of the properties to be returned in the response. If any of the specified properties are not present on the requested object(s), they will be ignored.",
      "propertiesWithHistory": "A comma separated list of the properties to be returned along with their history of previous values. If any of the specified properties are not present on the requested object(s), they will be ignored. Usage of this parameter will reduce the maximum number of objects that can be read by a single request."
    }
  },
  "deals/create": {
    "accessPath": [
      "deals",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "associations",
      "properties"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/crm/objects/2026-03/deals",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create"
  },
  "deals/batchRead": {
    "accessPath": [
      "deals",
      "batchRead"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "idProperty",
      "inputs",
      "properties",
      "propertiesWithHistory"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/crm/objects/2026-03/deals/batch/read",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "archived"
    ],
    "description": "Read a batch of deals by internal ID, or unique property values",
    "parameterDescriptions": {
      "archived": "Whether to return only results that have been archived."
    }
  },
  "deals/merge": {
    "accessPath": [
      "deals",
      "merge"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "objectIdToMerge",
      "primaryObjectId"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/crm/objects/2026-03/deals/merge",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Merge two deals with same type"
  },
  "deals/search": {
    "accessPath": [
      "deals",
      "search"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "after",
      "filterGroups",
      "limit",
      "properties",
      "query",
      "sorts"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/crm/objects/2026-03/deals/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Search for deals using various filters and criteria to retrieve specific records."
  },
  "deals/get": {
    "accessPath": [
      "deals",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/crm/objects/2026-03/deals/{dealId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "dealId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "archived",
      "associations",
      "idProperty",
      "properties",
      "propertiesWithHistory"
    ],
    "description": "Read",
    "parameterDescriptions": {
      "archived": "Whether to return only results that have been archived.",
      "associations": "A comma separated list of object types to retrieve associated IDs for. If any of the specified associations do not exist, they will be ignored.",
      "idProperty": "The name of a property whose values are unique for this object type",
      "properties": "A comma separated list of the properties to be returned in the response. If any of the specified properties are not present on the requested object(s), they will be ignored.",
      "propertiesWithHistory": "A comma separated list of the properties to be returned along with their history of previous values. If any of the specified properties are not present on the requested object(s), they will be ignored."
    }
  },
  "deals/update": {
    "accessPath": [
      "deals",
      "update"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "properties"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/crm/objects/2026-03/deals/{dealId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "dealId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "idProperty"
    ],
    "description": "Update",
    "parameterDescriptions": {
      "idProperty": "The name of a property whose values are unique for this object type"
    }
  },
  "deals/delete": {
    "accessPath": [
      "deals",
      "delete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/crm/objects/2026-03/deals/{dealId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "dealId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Archive"
  },
  "tickets/list": {
    "accessPath": [
      "tickets",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/crm/objects/2026-03/tickets",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "after",
      "archived",
      "associations",
      "limit",
      "properties",
      "propertiesWithHistory"
    ],
    "description": "List",
    "parameterDescriptions": {
      "after": "The paging cursor token of the last successfully read resource will be returned as the `paging.next.after` JSON property of a paged response containing more results.",
      "archived": "Whether to return only results that have been archived.",
      "associations": "A comma separated list of object types to retrieve associated IDs for. If any of the specified associations do not exist, they will be ignored.",
      "limit": "The maximum number of results to display per page.",
      "properties": "A comma separated list of the properties to be returned in the response. If any of the specified properties are not present on the requested object(s), they will be ignored.",
      "propertiesWithHistory": "A comma separated list of the properties to be returned along with their history of previous values. If any of the specified properties are not present on the requested object(s), they will be ignored. Usage of this parameter will reduce the maximum number of objects that can be read by a single request."
    }
  },
  "tickets/create": {
    "accessPath": [
      "tickets",
      "create"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "associations",
      "properties"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/crm/objects/2026-03/tickets",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create"
  },
  "tickets/batchRead": {
    "accessPath": [
      "tickets",
      "batchRead"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "idProperty",
      "inputs",
      "properties",
      "propertiesWithHistory"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/crm/objects/2026-03/tickets/batch/read",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "archived"
    ],
    "description": "Read a batch of tickets by internal ID, or unique property values",
    "parameterDescriptions": {
      "archived": "Whether to return only results that have been archived."
    }
  },
  "tickets/merge": {
    "accessPath": [
      "tickets",
      "merge"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "objectIdToMerge",
      "primaryObjectId"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/crm/objects/2026-03/tickets/merge",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Merge two tickets"
  },
  "tickets/search": {
    "accessPath": [
      "tickets",
      "search"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "after",
      "filterGroups",
      "limit",
      "properties",
      "query",
      "sorts"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/crm/objects/2026-03/tickets/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Search for tickets"
  },
  "tickets/get": {
    "accessPath": [
      "tickets",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/crm/objects/2026-03/tickets/{ticketId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ticketId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "archived",
      "associations",
      "idProperty",
      "properties",
      "propertiesWithHistory"
    ],
    "description": "Read",
    "parameterDescriptions": {
      "archived": "Whether to return only results that have been archived.",
      "associations": "A comma separated list of object types to retrieve associated IDs for. If any of the specified associations do not exist, they will be ignored.",
      "idProperty": "The name of a property whose values are unique for this object type",
      "properties": "A comma separated list of the properties to be returned in the response. If any of the specified properties are not present on the requested object(s), they will be ignored.",
      "propertiesWithHistory": "A comma separated list of the properties to be returned along with their history of previous values. If any of the specified properties are not present on the requested object(s), they will be ignored."
    }
  },
  "tickets/update": {
    "accessPath": [
      "tickets",
      "update"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "properties"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/crm/objects/2026-03/tickets/{ticketId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ticketId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "idProperty"
    ],
    "description": "Update",
    "parameterDescriptions": {
      "idProperty": "The name of a property whose values are unique for this object type"
    }
  },
  "tickets/delete": {
    "accessPath": [
      "tickets",
      "delete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/crm/objects/2026-03/tickets/{ticketId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ticketId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Archive"
  },
  "owners/list": {
    "accessPath": [
      "owners",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/crm/owners/2026-03",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "after",
      "archived",
      "email",
      "limit"
    ],
    "description": "List owners",
    "parameterDescriptions": {
      "after": "The paging cursor token of the last successfully read resource will be returned as the `paging.next.after` JSON property of a paged response containing more results.",
      "archived": "Whether to return only results that have been archived.",
      "email": "Filter by email address (optional)",
      "limit": "The maximum number of results to display per page."
    }
  },
  "owners/get": {
    "accessPath": [
      "owners",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/crm/owners/2026-03/{ownerId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "ownerId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "archived",
      "idProperty"
    ],
    "description": "Retrieve a specific owner by ID",
    "parameterDescriptions": {
      "ownerId": "The unique identifier of the owner to retrieve.",
      "archived": "Whether to return only results that have been archived.",
      "idProperty": "Specifies which property to use for identifying the owner. Valid values are 'id' or 'userId'. Defaults to 'id'."
    }
  },
  "pipelines/list": {
    "accessPath": [
      "pipelines",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/crm/pipelines/2026-03/{objectType}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "objectType"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve all pipelines"
  },
  "pipelines/get": {
    "accessPath": [
      "pipelines",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/crm/pipelines/2026-03/{objectType}/{pipelineId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "objectType",
      "pipelineId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Return a pipeline by ID"
  },
  "pipelines/listStages": {
    "accessPath": [
      "pipelines",
      "listStages"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/crm/pipelines/2026-03/{objectType}/{pipelineId}/stages",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "objectType",
      "pipelineId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Return all stages of a pipeline"
  },
  "pipelines/getStages": {
    "accessPath": [
      "pipelines",
      "getStages"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/crm/pipelines/2026-03/{objectType}/{pipelineId}/stages/{stageId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "objectType",
      "pipelineId",
      "stageId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Return a pipeline stage by ID"
  }
} satisfies ToolRuntimeMetadataMap;
