import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "listPeople": {
    "accessPath": [
      "listPeople"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/people",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor",
      "combinator",
      "filter"
    ],
    "encodings": {
      "query:filter": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "List people",
    "parameterDescriptions": {
      "limit": "The number of items to return.",
      "cursor": "A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results.",
      "combinator": "The logical operator to combine multiple filters.",
      "filter": "A record of filters to apply, following the format `filter[attribute][operator]=value`. The `attribute` is the name of the attribute to filter on, and the `operator` is one of the supported filter operators. Refer to [Filterable fields](/api-reference/filtering#filterable-fields) to learn more about the supported attributes and operators."
    }
  },
  "createPerson": {
    "accessPath": [
      "createPerson"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "firstName",
      "lastName",
      "fullName",
      "description",
      "birthday",
      "gender",
      "jobTitle",
      "groups",
      "companies",
      "addresses",
      "emails",
      "phones",
      "urls",
      "customFieldValues"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/people",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a person",
    "parameterDescriptions": {
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "getPerson": {
    "accessPath": [
      "getPerson"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/people/{personId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "personId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a person",
    "parameterDescriptions": {
      "personId": "The ID of the person to retrieve."
    }
  },
  "updatePerson": {
    "accessPath": [
      "updatePerson"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "firstName",
      "lastName",
      "fullName",
      "description",
      "birthday",
      "gender",
      "jobTitle",
      "groups",
      "companies",
      "addresses",
      "emails",
      "phones",
      "urls",
      "customFieldValues"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "PATCH",
    "routeTemplate": "/v1/people/{personId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "personId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a person",
    "parameterDescriptions": {
      "personId": "The ID of the person to update.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "deletePerson": {
    "accessPath": [
      "deletePerson"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "DELETE",
    "routeTemplate": "/v1/people/{personId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "personId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a person",
    "parameterDescriptions": {
      "personId": "The ID of the person to delete.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "batchCreatePeople": {
    "accessPath": [
      "batchCreatePeople"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "records"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/people/batch/create",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create people in batch",
    "parameterDescriptions": {
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "batchUpdatePeople": {
    "accessPath": [
      "batchUpdatePeople"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "records"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/people/batch/update",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update people in batch",
    "parameterDescriptions": {
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "batchDeletePeople": {
    "accessPath": [
      "batchDeletePeople"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "records"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/people/batch/delete",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete people in batch",
    "parameterDescriptions": {
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "internal_searchPeople": {
    "accessPath": [
      "internalSearchPeople"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "combinator",
      "filter"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/people/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor"
    ],
    "description": "Search for people",
    "parameterDescriptions": {
      "limit": "The number of items to return.",
      "cursor": "A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results."
    }
  },
  "listCompanies": {
    "accessPath": [
      "listCompanies"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/companies",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor",
      "combinator",
      "filter"
    ],
    "encodings": {
      "query:filter": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "List companies",
    "parameterDescriptions": {
      "limit": "The number of items to return.",
      "cursor": "A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results.",
      "combinator": "The logical operator to combine multiple filters.",
      "filter": "A record of filters to apply, following the format `filter[attribute][operator]=value`. The `attribute` is the name of the attribute to filter on, and the `operator` is one of the supported filter operators. Refer to [Filterable fields](/api-reference/filtering#filterable-fields) to learn more about the supported attributes and operators."
    }
  },
  "createCompany": {
    "accessPath": [
      "createCompany"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description",
      "fundingRaised",
      "lastFundingDate",
      "industry",
      "foundationYear",
      "employeeRange",
      "groups",
      "addresses",
      "emails",
      "phones",
      "urls",
      "customFieldValues"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/companies",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a company",
    "parameterDescriptions": {
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "getCompany": {
    "accessPath": [
      "getCompany"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/companies/{companyId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "companyId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a company",
    "parameterDescriptions": {
      "companyId": "The ID of the company to retrieve."
    }
  },
  "updateCompany": {
    "accessPath": [
      "updateCompany"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description",
      "fundingRaised",
      "lastFundingDate",
      "industry",
      "foundationYear",
      "employeeRange",
      "groups",
      "addresses",
      "emails",
      "phones",
      "urls",
      "customFieldValues"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "PATCH",
    "routeTemplate": "/v1/companies/{companyId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "companyId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a company",
    "parameterDescriptions": {
      "companyId": "The ID of the company to update.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "deleteCompany": {
    "accessPath": [
      "deleteCompany"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "DELETE",
    "routeTemplate": "/v1/companies/{companyId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "companyId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a company",
    "parameterDescriptions": {
      "companyId": "The ID of the company to delete.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "batchCreateCompanies": {
    "accessPath": [
      "batchCreateCompanies"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "records"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/companies/batch/create",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create companies in batch",
    "parameterDescriptions": {
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "batchUpdateCompanies": {
    "accessPath": [
      "batchUpdateCompanies"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "records"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/companies/batch/update",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update companies in batch",
    "parameterDescriptions": {
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "batchDeleteCompanies": {
    "accessPath": [
      "batchDeleteCompanies"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "records"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/companies/batch/delete",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete companies in batch",
    "parameterDescriptions": {
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "internal_searchCompanies": {
    "accessPath": [
      "internalSearchCompanies"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "combinator",
      "filter"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/companies/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor"
    ],
    "description": "Search for companies",
    "parameterDescriptions": {
      "limit": "The number of items to return.",
      "cursor": "A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results."
    }
  },
  "getCredits": {
    "accessPath": [
      "getCredits"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/credits",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get credits"
  },
  "listGroupMembers": {
    "accessPath": [
      "listGroupMembers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/groups/{groupId}/members",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "groupId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor"
    ],
    "description": "List group members",
    "parameterDescriptions": {
      "groupId": "The identifier of the group. You can retrieve a list of group identifiers using the `/v1/groups` endpoint.",
      "limit": "The number of items to return.",
      "cursor": "A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results."
    }
  },
  "addGroupMember": {
    "accessPath": [
      "addGroupMember"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "id",
      "role"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/groups/{groupId}/members",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "groupId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add a group member",
    "parameterDescriptions": {
      "groupId": "The identifier of the group. You can retrieve a list of group identifiers using the `/v1/groups` endpoint.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "updateGroupMember": {
    "accessPath": [
      "updateGroupMember"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "role"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "PATCH",
    "routeTemplate": "/v1/groups/{groupId}/members/{userId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "groupId",
      "userId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a group member",
    "parameterDescriptions": {
      "groupId": "The identifier of the group. You can retrieve a list of group identifiers using the `/v1/groups` endpoint.",
      "userId": "The identifier of the group member. You can retrieve a list of network members using the `GET /v1/users` endpoint.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "removeGroupMember": {
    "accessPath": [
      "removeGroupMember"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "DELETE",
    "routeTemplate": "/v1/groups/{groupId}/members/{userId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "groupId",
      "userId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove a group member",
    "parameterDescriptions": {
      "groupId": "The identifier of the group. You can retrieve a list of group identifiers using the `/v1/groups` endpoint.",
      "userId": "The identifier of the group member. You can retrieve a list of network members using the `GET /v1/users` endpoint.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "listGroupCustomFields": {
    "accessPath": [
      "listGroupCustomFields"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/groups/{groupId}/custom-fields/{entityType}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "groupId",
      "entityType"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor"
    ],
    "description": "List group custom fields",
    "parameterDescriptions": {
      "groupId": "The identifier of the group. You can retrieve a list of group identifiers using the `/v1/groups` endpoint.",
      "entityType": "The entity type the custom fields belong to. It can be `person`, `company`, or a custom object name",
      "limit": "The number of items to return.",
      "cursor": "A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results."
    }
  },
  "createGroupCustomField": {
    "accessPath": [
      "createGroupCustomField"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/groups/{groupId}/custom-fields/{entityType}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "groupId",
      "entityType"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a group custom field",
    "parameterDescriptions": {
      "groupId": "The identifier of the group. You can retrieve a list of group identifiers using the `/v1/groups` endpoint.",
      "entityType": "The entity type the custom fields belong to. It can be `person`, `company`, or a custom object name.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "getGroupCustomField": {
    "accessPath": [
      "getGroupCustomField"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/groups/{groupId}/custom-fields/{entityType}/{customFieldName}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "groupId",
      "entityType",
      "customFieldName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a group custom field",
    "parameterDescriptions": {
      "groupId": "The identifier of the group. You can retrieve a list of group identifiers using the `/v1/groups` endpoint.",
      "entityType": "The entity type the custom fields belong to. It can be `person`, `company`, or a custom object name.",
      "customFieldName": "The custom field name to retrieve."
    }
  },
  "updateGroupCustomField": {
    "accessPath": [
      "updateGroupCustomField"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "config",
      "addOptions",
      "removeOptions",
      "updateOptions"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "PATCH",
    "routeTemplate": "/v1/groups/{groupId}/custom-fields/{entityType}/{customFieldName}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "groupId",
      "entityType",
      "customFieldName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a group custom field",
    "parameterDescriptions": {
      "groupId": "The identifier of the group. You can retrieve a list of group identifiers using the `/v1/groups` endpoint.",
      "entityType": "The entity type the custom fields belong to. It can be `person`, `company`, or a custom object name.",
      "customFieldName": "The custom field name to update.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "listDeals": {
    "accessPath": [
      "listDeals"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/groups/{groupId}/{objectType}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "groupId",
      "objectType"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor",
      "combinator",
      "filter"
    ],
    "encodings": {
      "query:filter": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "List objects",
    "parameterDescriptions": {
      "groupId": "The ID of the group the objects belong to. Can be retrieved from the [List groups](/api-reference/groups/list-groups) endpoint.",
      "objectType": "The name of the object type, as shown in the folk app, such as `Deals`. It is case-sensitive, and spaces must be URL-encoded, e.g. `Job%20Applications`. See [how to find the object types of a group](/core-concepts/custom-objects#find-the-object-types-of-a-group).",
      "limit": "The number of items to return.",
      "cursor": "A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results.",
      "combinator": "The logical operator to combine multiple filters.",
      "filter": "A record of filters to apply, following the format `filter[attribute][operator]=value`. The `attribute` is the name of the attribute to filter on, and the `operator` is one of the supported filter operators. Refer to [Filterable fields](/api-reference/filtering#filterable-fields) to learn more about the supported attributes and operators."
    }
  },
  "createDeal": {
    "accessPath": [
      "createDeal"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "companies",
      "people",
      "customFieldValues"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/groups/{groupId}/{objectType}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "groupId",
      "objectType"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an object",
    "parameterDescriptions": {
      "groupId": "The ID of the group the objects belong to. Can be retrieved from the [List groups](/api-reference/groups/list-groups) endpoint.",
      "objectType": "The name of the object type, as shown in the folk app, such as `Deals`. It is case-sensitive, and spaces must be URL-encoded, e.g. `Job%20Applications`. See [how to find the object types of a group](/core-concepts/custom-objects#find-the-object-types-of-a-group).",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "getDeal": {
    "accessPath": [
      "getDeal"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/groups/{groupId}/{objectType}/{objectId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "groupId",
      "objectType",
      "objectId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get an object",
    "parameterDescriptions": {
      "groupId": "The ID of the group the objects belong to. Can be retrieved from the [List groups](/api-reference/groups/list-groups) endpoint.",
      "objectType": "The name of the object type, as shown in the folk app, such as `Deals`. It is case-sensitive, and spaces must be URL-encoded, e.g. `Job%20Applications`. See [how to find the object types of a group](/core-concepts/custom-objects#find-the-object-types-of-a-group).",
      "objectId": "The ID of the object to retrieve."
    }
  },
  "updateDeal": {
    "accessPath": [
      "updateDeal"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "companies",
      "people",
      "customFieldValues"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "PATCH",
    "routeTemplate": "/v1/groups/{groupId}/{objectType}/{objectId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "groupId",
      "objectType",
      "objectId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an object",
    "parameterDescriptions": {
      "groupId": "The ID of the group the objects belong to. Can be retrieved from the [List groups](/api-reference/groups/list-groups) endpoint.",
      "objectType": "The name of the object type, as shown in the folk app, such as `Deals`. It is case-sensitive, and spaces must be URL-encoded, e.g. `Job%20Applications`. See [how to find the object types of a group](/core-concepts/custom-objects#find-the-object-types-of-a-group).",
      "objectId": "The ID of the object to update.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "deleteDeal": {
    "accessPath": [
      "deleteDeal"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "DELETE",
    "routeTemplate": "/v1/groups/{groupId}/{objectType}/{objectId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "groupId",
      "objectType",
      "objectId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an object",
    "parameterDescriptions": {
      "groupId": "The ID of the group the objects belong to. Can be retrieved from the [List groups](/api-reference/groups/list-groups) endpoint.",
      "objectType": "The name of the object type, as shown in the folk app, such as `Deals`. It is case-sensitive, and spaces must be URL-encoded, e.g. `Job%20Applications`. See [how to find the object types of a group](/core-concepts/custom-objects#find-the-object-types-of-a-group).",
      "objectId": "The ID of the object to delete.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "batchCreateDeals": {
    "accessPath": [
      "batchCreateDeals"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "records"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/groups/{groupId}/{objectType}/batch/create",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "groupId",
      "objectType"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create objects in batch",
    "parameterDescriptions": {
      "groupId": "The ID of the group the objects belong to. Can be retrieved from the [List groups](/api-reference/groups/list-groups) endpoint.",
      "objectType": "The name of the object type, as shown in the folk app, such as `Deals`. It is case-sensitive, and spaces must be URL-encoded, e.g. `Job%20Applications`. See [how to find the object types of a group](/core-concepts/custom-objects#find-the-object-types-of-a-group).",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "batchUpdateDeals": {
    "accessPath": [
      "batchUpdateDeals"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "records"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/groups/{groupId}/{objectType}/batch/update",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "groupId",
      "objectType"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update objects in batch",
    "parameterDescriptions": {
      "groupId": "The ID of the group the objects belong to. Can be retrieved from the [List groups](/api-reference/groups/list-groups) endpoint.",
      "objectType": "The name of the object type, as shown in the folk app, such as `Deals`. It is case-sensitive, and spaces must be URL-encoded, e.g. `Job%20Applications`. See [how to find the object types of a group](/core-concepts/custom-objects#find-the-object-types-of-a-group).",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "batchDeleteDeals": {
    "accessPath": [
      "batchDeleteDeals"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "records"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/groups/{groupId}/{objectType}/batch/delete",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "groupId",
      "objectType"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete objects in batch",
    "parameterDescriptions": {
      "groupId": "The ID of the group the objects belong to. Can be retrieved from the [List groups](/api-reference/groups/list-groups) endpoint.",
      "objectType": "The name of the object type, as shown in the folk app, such as `Deals`. It is case-sensitive, and spaces must be URL-encoded, e.g. `Job%20Applications`. See [how to find the object types of a group](/core-concepts/custom-objects#find-the-object-types-of-a-group).",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "internal_searchDeals": {
    "accessPath": [
      "internalSearchDeals"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "combinator",
      "filter"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1/groups/{groupId}/{objectType}/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "groupId",
      "objectType"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor"
    ],
    "description": "Search objects",
    "parameterDescriptions": {
      "groupId": "The ID of the group the objects belong to. Can be retrieved from the [List groups](/api-reference/groups/list-groups) endpoint.",
      "objectType": "The name of the object type, as shown in the folk app, such as `Deals`. It is case-sensitive, and spaces must be URL-encoded, e.g. `Job%20Applications`. See [how to find the object types of a group](/core-concepts/custom-objects#find-the-object-types-of-a-group).",
      "limit": "The number of items to return.",
      "cursor": "A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results."
    }
  },
  "listGroups": {
    "accessPath": [
      "listGroups"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/groups",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor"
    ],
    "description": "List groups",
    "parameterDescriptions": {
      "limit": "The number of items to return.",
      "cursor": "A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results."
    }
  },
  "createGroup": {
    "accessPath": [
      "createGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "visibility",
      "emoji"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/groups",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a group",
    "parameterDescriptions": {
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "updateGroup": {
    "accessPath": [
      "updateGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "visibility",
      "emoji"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "PATCH",
    "routeTemplate": "/v1/groups/{groupId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "groupId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a group",
    "parameterDescriptions": {
      "groupId": "The identifier of the group to update.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "listUsers": {
    "accessPath": [
      "listUsers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/users",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor"
    ],
    "description": "List users",
    "parameterDescriptions": {
      "limit": "The number of items to return.",
      "cursor": "A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results."
    }
  },
  "getCurrentUser": {
    "accessPath": [
      "getCurrentUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/users/me",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get the current user"
  },
  "getUser": {
    "accessPath": [
      "getUser"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/users/{userId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "userId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a user",
    "parameterDescriptions": {
      "userId": "The ID of the user to retrieve."
    }
  },
  "listNotes": {
    "accessPath": [
      "listNotes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/notes",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor",
      "entity.id",
      "query",
      "createdAfter",
      "createdBefore"
    ],
    "description": "List notes",
    "parameterDescriptions": {
      "limit": "The number of items to return.",
      "cursor": "A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results.",
      "entity.id": "Filter notes by entity. Only notes linked to the specified entity will be returned.",
      "query": "Full-text search query against note content.",
      "createdAfter": "Return only notes created after this ISO 8601 timestamp.",
      "createdBefore": "Return only notes created before this ISO 8601 timestamp."
    }
  },
  "createNote": {
    "accessPath": [
      "createNote"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "entity",
      "visibility",
      "content",
      "parentNote"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/notes",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a note",
    "parameterDescriptions": {
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "getNote": {
    "accessPath": [
      "getNote"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/notes/{noteId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "noteId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a note",
    "parameterDescriptions": {
      "noteId": "The ID of the note to retrieve."
    }
  },
  "updateNote": {
    "accessPath": [
      "updateNote"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "content",
      "visibility"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "PATCH",
    "routeTemplate": "/v1/notes/{noteId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "noteId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a note",
    "parameterDescriptions": {
      "noteId": "The ID of the note to update.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "deleteNote": {
    "accessPath": [
      "deleteNote"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "DELETE",
    "routeTemplate": "/v1/notes/{noteId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "noteId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a note",
    "parameterDescriptions": {
      "noteId": "The ID of the note to delete.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "listTasks": {
    "accessPath": [
      "listTasks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/tasks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "onlyAssignedToMe",
      "limit",
      "cursor",
      "combinator",
      "filter"
    ],
    "encodings": {
      "query:filter": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "List tasks",
    "parameterDescriptions": {
      "onlyAssignedToMe": "When true, restricts results to tasks assigned to the current user.",
      "limit": "The number of items to return.",
      "cursor": "A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results.",
      "combinator": "The logical operator to combine multiple filters.",
      "filter": "A record of filters to apply, following the format `filter[attribute][operator]=value`. The `attribute` is the name of the attribute to filter on, and the `operator` is one of the supported filter operators. Refer to [Filterable fields](/api-reference/filtering#filterable-fields-for-tasks) to learn more about the supported attributes and operators."
    }
  },
  "createTask": {
    "accessPath": [
      "createTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "entity",
      "title",
      "dueAt",
      "dueTime",
      "description",
      "recurrenceFrequency",
      "completedAt",
      "assignedUsers",
      "isPublic"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/tasks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a task",
    "parameterDescriptions": {
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "getTask": {
    "accessPath": [
      "getTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/tasks/{taskId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "taskId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a task",
    "parameterDescriptions": {
      "taskId": "The ID of the task to get."
    }
  },
  "updateTask": {
    "accessPath": [
      "updateTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "title",
      "dueAt",
      "dueTime",
      "description",
      "recurrenceFrequency",
      "assignedUsers",
      "isPublic",
      "entity"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "PATCH",
    "routeTemplate": "/v1/tasks/{taskId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "taskId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a task",
    "parameterDescriptions": {
      "taskId": "The ID of the task to update.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "deleteTask": {
    "accessPath": [
      "deleteTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "DELETE",
    "routeTemplate": "/v1/tasks/{taskId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "taskId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a task",
    "parameterDescriptions": {
      "taskId": "The ID of the task to delete.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "markAsDone": {
    "accessPath": [
      "markAsDone"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "completedAt"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/tasks/{taskId}/mark-as-done",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "taskId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Mark a task as done",
    "parameterDescriptions": {
      "taskId": "The ID of the task to mark as done.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "markAsTodo": {
    "accessPath": [
      "markAsTodo"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/tasks/{taskId}/mark-as-todo",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "taskId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Mark a task as to do",
    "parameterDescriptions": {
      "taskId": "The ID of the task to mark as to do.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "listPersonEnrichments": {
    "accessPath": [
      "listPersonEnrichments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/person-enrichments",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor",
      "combinator",
      "filter"
    ],
    "encodings": {
      "query:filter": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "List enrichments of people",
    "parameterDescriptions": {
      "limit": "The number of enrichments to return, up to 10: each enrichment includes the result of up to 500 people.",
      "cursor": "A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results.",
      "combinator": "The logical operator to combine multiple filters.",
      "filter": "A record of filters to apply, following the format `filter[attribute][operator]=value`. Refer to [Filterable fields](/api-reference/filtering#filterable-fields-for-person-enrichments-and-company-researches) to learn more."
    }
  },
  "createPersonEnrichment": {
    "accessPath": [
      "createPersonEnrichment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "fields",
      "ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/person-enrichments",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Enrich people",
    "parameterDescriptions": {
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "getPersonEnrichment": {
    "accessPath": [
      "getPersonEnrichment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/person-enrichments/{enrichmentId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "enrichmentId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get an enrichment of people",
    "parameterDescriptions": {
      "enrichmentId": "The ID of the enrichment to get."
    }
  },
  "listCompanyResearches": {
    "accessPath": [
      "listCompanyResearches"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/company-researches",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor",
      "combinator",
      "filter"
    ],
    "encodings": {
      "query:filter": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "List researches of companies",
    "parameterDescriptions": {
      "limit": "The number of researches to return, up to 10: each research includes the result of up to 200 companies.",
      "cursor": "A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results.",
      "combinator": "The logical operator to combine multiple filters.",
      "filter": "A record of filters to apply, following the format `filter[attribute][operator]=value`. Refer to [Filterable fields](/api-reference/filtering#filterable-fields-for-person-enrichments-and-company-researches) to learn more."
    }
  },
  "createCompanyResearch": {
    "accessPath": [
      "createCompanyResearch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/company-researches",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Research companies",
    "parameterDescriptions": {
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "getCompanyResearch": {
    "accessPath": [
      "getCompanyResearch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/company-researches/{researchId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "researchId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a research of companies",
    "parameterDescriptions": {
      "researchId": "The ID of the research to get."
    }
  },
  "listInteractions": {
    "accessPath": [
      "listInteractions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/interactions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "entity.id",
      "timeframe",
      "importedTypes",
      "user.id"
    ],
    "description": "List interactions",
    "parameterDescriptions": {
      "cursor": "A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results.",
      "entity.id": "The person, company, or object linked to interactions.",
      "timeframe": "Whether to list past interactions (most recent first) or upcoming interactions.",
      "importedTypes": "The imported interaction types to include. Repeat the parameter to pass several types. Omit to return every imported type. Pass an empty value (`importedTypes=`) to return only logged interactions. Logged interactions are always returned.",
      "user.id": "Only return interactions of these workspace members. Repeat the parameter to pass several users."
    }
  },
  "createInteraction": {
    "accessPath": [
      "createInteraction"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "entity",
      "dateTime",
      "title",
      "content",
      "type",
      "activityType"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/interactions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an interaction",
    "parameterDescriptions": {
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "getInteraction": {
    "accessPath": [
      "getInteraction"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/interactions/{interactionId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "interactionId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "entity.id"
    ],
    "description": "Get a past or upcoming interaction",
    "parameterDescriptions": {
      "interactionId": "The ID of the interaction to retrieve.",
      "entity.id": "The person, company, or object linked to the interaction."
    }
  },
  "updateInteraction": {
    "accessPath": [
      "updateInteraction"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "entity",
      "dateTime",
      "title",
      "content",
      "activityType"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "PATCH",
    "routeTemplate": "/v1/interactions/{interactionId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "interactionId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an interaction",
    "parameterDescriptions": {
      "interactionId": "The ID of the interaction to update.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "deleteInteraction": {
    "accessPath": [
      "deleteInteraction"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "DELETE",
    "routeTemplate": "/v1/interactions/{interactionId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "interactionId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "entity.id"
    ],
    "description": "Delete an interaction",
    "parameterDescriptions": {
      "interactionId": "The ID of the interaction to delete.",
      "entity.id": "The person or company the interaction is linked to.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "listWebhooks": {
    "accessPath": [
      "listWebhooks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/webhooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor"
    ],
    "description": "List webhooks",
    "parameterDescriptions": {
      "limit": "The number of items to return.",
      "cursor": "A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results."
    }
  },
  "createWebhook": {
    "accessPath": [
      "createWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "targetUrl",
      "subscribedEvents"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/webhooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a webhook",
    "parameterDescriptions": {
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "getWebhook": {
    "accessPath": [
      "getWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/webhooks/{webhookId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webhookId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a webhook",
    "parameterDescriptions": {
      "webhookId": "The ID of the webhook to retrieve."
    }
  },
  "updateWebhook": {
    "accessPath": [
      "updateWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "targetUrl",
      "subscribedEvents",
      "status"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "PATCH",
    "routeTemplate": "/v1/webhooks/{webhookId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webhookId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a webhook",
    "parameterDescriptions": {
      "webhookId": "The ID of the webhook to update.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "deleteWebhook": {
    "accessPath": [
      "deleteWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "DELETE",
    "routeTemplate": "/v1/webhooks/{webhookId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webhookId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a webhook",
    "parameterDescriptions": {
      "webhookId": "The ID of the webhook to delete.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "listMessageSenders": {
    "accessPath": [
      "listMessageSenders"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/message-senders",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor"
    ],
    "description": "List message senders",
    "parameterDescriptions": {
      "limit": "The number of items to return.",
      "cursor": "A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results."
    }
  },
  "listCampaigns": {
    "accessPath": [
      "listCampaigns"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/campaigns",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor",
      "combinator",
      "filter"
    ],
    "encodings": {
      "query:filter": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "List campaigns",
    "parameterDescriptions": {
      "limit": "The number of items to return.",
      "cursor": "A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results.",
      "combinator": "The logical operator to combine multiple filters.",
      "filter": "A record of filters to apply, following the format `filter[attribute][operator]=value`. Filterable attributes: `groupId` (`eq`, `in`), the group of the campaign; `name` (`eq`, `like`), the name of the campaign, ignoring case; `status` (`eq`, `not_eq`, `in`, `not_in`), the status of the campaign; `createdAt` (`eq`, `not_eq`, `gt`, `lt`), the day the campaign was created; `startedAt` (`eq`, `not_eq`, `gt`, `lt`, `empty`, `not_empty`), the day the campaign started; `finishedAt` (same operators as `startedAt`), the day its last step was sent; `senderId` (`eq`, `not_eq`, `in`, `not_in`), the sender of any step of the campaign; `createdBy` (`eq`, `not_eq`, `in`, `not_in`), the user who created the campaign, who can differ from the owner of its sender. Days are `YYYY-MM-DD` in UTC, and `gt` and `lt` exclude the day itself. A campaign without a `startedAt` or a `finishedAt` only matches `empty` and `not_eq` on it. No campaign has an id that is unknown, or that you can't access."
    }
  },
  "createCampaign": {
    "accessPath": [
      "createCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "target",
      "groupId",
      "sender",
      "stopOnReply",
      "scheduledAt",
      "recipients",
      "steps",
      "messages"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/campaigns",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a campaign",
    "parameterDescriptions": {
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "getCampaign": {
    "accessPath": [
      "getCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/campaigns/{campaignId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a campaign",
    "parameterDescriptions": {
      "campaignId": "The ID of the campaign."
    }
  },
  "updateCampaign": {
    "accessPath": [
      "updateCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "sender",
      "steps",
      "stopOnReply"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "PATCH",
    "routeTemplate": "/v1/campaigns/{campaignId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a campaign",
    "parameterDescriptions": {
      "campaignId": "The ID of the campaign.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "deleteCampaign": {
    "accessPath": [
      "deleteCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "DELETE",
    "routeTemplate": "/v1/campaigns/{campaignId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a campaign",
    "parameterDescriptions": {
      "campaignId": "The ID of the campaign.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "listCampaignVariables": {
    "accessPath": [
      "listCampaignVariables"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/campaigns/{campaignId}/variables",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor"
    ],
    "description": "List the variables of a campaign",
    "parameterDescriptions": {
      "campaignId": "The ID of the campaign.",
      "limit": "The number of items to return.",
      "cursor": "A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results."
    }
  },
  "reviewCampaign": {
    "accessPath": [
      "reviewCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/campaigns/{campaignId}/review",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Review a campaign",
    "parameterDescriptions": {
      "campaignId": "The ID of the campaign.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "listCampaignMessages": {
    "accessPath": [
      "listCampaignMessages"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/campaigns/{campaignId}/messages",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor",
      "combinator",
      "filter"
    ],
    "encodings": {
      "query:filter": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "List the messages of a campaign",
    "parameterDescriptions": {
      "campaignId": "The ID of the campaign.",
      "limit": "The number of items to return.",
      "cursor": "A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results.",
      "combinator": "The logical operator to combine multiple filters.",
      "filter": "A record of filters to apply, following the format `filter[attribute][operator]=value`. Filterable attributes: `step` (`eq`, `in`), the position of the step, from 1 to 100; `recipientId` (`eq`, `in`), the person or company the message is for; `status` (`eq`, `in`), the status of the message: `draft`, `sent`, `not_sent`. Messages to deleted contacts match no `recipientId`."
    }
  },
  "getCampaignMessage": {
    "accessPath": [
      "getCampaignMessage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/campaigns/{campaignId}/messages/{messageId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId",
      "messageId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a message of a campaign",
    "parameterDescriptions": {
      "campaignId": "The ID of the campaign.",
      "messageId": "The ID of the message."
    }
  },
  "updateCampaignMessage": {
    "accessPath": [
      "updateCampaignMessage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "subject",
      "body",
      "bodyFormat",
      "cc",
      "bcc"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "PATCH",
    "routeTemplate": "/v1/campaigns/{campaignId}/messages/{messageId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId",
      "messageId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a message of a campaign",
    "parameterDescriptions": {
      "campaignId": "The ID of the campaign.",
      "messageId": "The ID of the message.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "batchUpdateCampaignMessages": {
    "accessPath": [
      "batchUpdateCampaignMessages"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "records"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/campaigns/{campaignId}/messages/batch/update",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update messages of a campaign in batch",
    "parameterDescriptions": {
      "campaignId": "The ID of the campaign.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "removeCampaignRecipient": {
    "accessPath": [
      "removeCampaignRecipient"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "DELETE",
    "routeTemplate": "/v1/campaigns/{campaignId}/recipients/{contactId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId",
      "contactId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Remove a recipient from a campaign",
    "parameterDescriptions": {
      "campaignId": "The ID of the campaign.",
      "contactId": "The ID of the person (`per_…`) or company (`com_…`) to remove. A contact merged into another resolves to it.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "draftCampaign": {
    "accessPath": [
      "draftCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/campaigns/{campaignId}/draft",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Put a campaign back to draft",
    "parameterDescriptions": {
      "campaignId": "The ID of the campaign.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "launchCampaign": {
    "accessPath": [
      "launchCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "scheduledAt"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/campaigns/{campaignId}/launch",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Launch a campaign",
    "parameterDescriptions": {
      "campaignId": "The ID of the campaign.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "cancelCampaignSchedule": {
    "accessPath": [
      "cancelCampaignSchedule"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/campaigns/{campaignId}/cancel-schedule",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Cancel the schedule of a campaign",
    "parameterDescriptions": {
      "campaignId": "The ID of the campaign.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "stopCampaign": {
    "accessPath": [
      "stopCampaign"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "recipientIds"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/campaigns/{campaignId}/stop",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "campaignId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Stop a campaign",
    "parameterDescriptions": {
      "campaignId": "The ID of the campaign.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "listViews": {
    "accessPath": [
      "listViews"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/views",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor",
      "combinator",
      "filter"
    ],
    "encodings": {
      "query:filter": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "List views",
    "parameterDescriptions": {
      "limit": "The number of items to return.",
      "cursor": "A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results.",
      "combinator": "The logical operator to combine multiple filters.",
      "filter": "A record of filters to apply, following the format `filter[attribute][operator]=value`. Filterable attributes: `groupId` (`eq`, `in`), `name` (`eq`, `like`), `entityType` (`eq`, `in`: `person`, `company` or the name of an object type), `type` (`eq`: `table`, `kanban`). A `groupId` the user can not access returns no views."
    }
  },
  "createView": {
    "accessPath": [
      "createView"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/views",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a view",
    "parameterDescriptions": {
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "getView": {
    "accessPath": [
      "getView"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/views/{viewId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "viewId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a view",
    "parameterDescriptions": {
      "viewId": "The ID of the view to retrieve."
    }
  },
  "updateView": {
    "accessPath": [
      "updateView"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "filter",
      "visibleFields",
      "sort",
      "groupBy",
      "columns",
      "position"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "PATCH",
    "routeTemplate": "/v1/views/{viewId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "viewId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a view",
    "parameterDescriptions": {
      "viewId": "The ID of the view to update.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "deleteView": {
    "accessPath": [
      "deleteView"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "DELETE",
    "routeTemplate": "/v1/views/{viewId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "viewId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a view",
    "parameterDescriptions": {
      "viewId": "The ID of the view to delete.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "listDashboards": {
    "accessPath": [
      "listDashboards"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/dashboards",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor",
      "combinator",
      "filter"
    ],
    "encodings": {
      "query:filter": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "List dashboards",
    "parameterDescriptions": {
      "limit": "The number of items to return.",
      "cursor": "A cursor for pagination across multiple pages of results. Don’t include this parameter on the first call. Use the `pagination.nextLink` value returned in a previous response to request subsequent results.",
      "combinator": "The logical operator to combine multiple filters.",
      "filter": "A record of filters to apply, following the format `filter[attribute][operator]=value`. Filterable attribute: `groupId` (`eq`, `in`). A `groupId` the user can not access returns no dashboards."
    }
  },
  "createDashboard": {
    "accessPath": [
      "createDashboard"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "groupId",
      "name",
      "entityType",
      "charts"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/dashboards",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a dashboard",
    "parameterDescriptions": {
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "getDashboard": {
    "accessPath": [
      "getDashboard"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/dashboards/{dashboardId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "dashboardId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a dashboard",
    "parameterDescriptions": {
      "dashboardId": "The ID of the dashboard to retrieve."
    }
  },
  "updateDashboard": {
    "accessPath": [
      "updateDashboard"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "PATCH",
    "routeTemplate": "/v1/dashboards/{dashboardId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "dashboardId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a dashboard",
    "parameterDescriptions": {
      "dashboardId": "The ID of the dashboard to update.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "deleteDashboard": {
    "accessPath": [
      "deleteDashboard"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "DELETE",
    "routeTemplate": "/v1/dashboards/{dashboardId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "dashboardId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a dashboard",
    "parameterDescriptions": {
      "dashboardId": "The ID of the dashboard to delete.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "getChart": {
    "accessPath": [
      "getChart"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/dashboards/{dashboardId}/charts/{chartId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "dashboardId",
      "chartId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a chart",
    "parameterDescriptions": {
      "dashboardId": "The ID of the dashboard of the chart.",
      "chartId": "The ID of the chart to retrieve."
    }
  },
  "updateChart": {
    "accessPath": [
      "updateChart"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "type",
      "measure",
      "groupBy",
      "breakdownBy",
      "filter"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "PATCH",
    "routeTemplate": "/v1/dashboards/{dashboardId}/charts/{chartId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "dashboardId",
      "chartId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a chart",
    "parameterDescriptions": {
      "dashboardId": "The ID of the dashboard of the chart.",
      "chartId": "The ID of the chart to update.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "deleteChart": {
    "accessPath": [
      "deleteChart"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "DELETE",
    "routeTemplate": "/v1/dashboards/{dashboardId}/charts/{chartId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "dashboardId",
      "chartId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a chart",
    "parameterDescriptions": {
      "dashboardId": "The ID of the dashboard of the chart.",
      "chartId": "The ID of the chart to delete.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  },
  "createChart": {
    "accessPath": [
      "createChart"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/dashboards/{dashboardId}/charts",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "dashboardId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a chart",
    "parameterDescriptions": {
      "dashboardId": "The ID of the dashboard to add the chart to.",
      "Idempotency-Key": "A unique key, such as a UUID, that makes retrying this request safe: a retry with the same key and body returns the original response without running the operation again. Keys are kept for 24 hours after the request completes."
    }
  }
} satisfies ToolRuntimeMetadataMap;
