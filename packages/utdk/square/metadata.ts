import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "ListCards": {
    "accessPath": [
      "listCards"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/cards",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "customer_id",
      "include_disabled",
      "reference_id",
      "sort_order"
    ],
    "description": "ListCards",
    "parameterDescriptions": {
      "cursor": "A pagination cursor returned by a previous call to this endpoint.\nProvide this to retrieve the next set of results for your original query.\n\nSee [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination) for more information.",
      "customer_id": "Limit results to cards associated with the customer supplied.\nBy default, all cards owned by the merchant are returned.",
      "include_disabled": "Includes disabled cards.\nBy default, all enabled cards owned by the merchant are returned.",
      "reference_id": "Limit results to cards associated with the reference_id supplied.",
      "sort_order": "Sorts the returned list by when the card was created with the specified order.\nThis field defaults to ASC."
    }
  },
  "CreateCard": {
    "accessPath": [
      "createCard"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "idempotency_key",
      "source_id",
      "verification_token",
      "card"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/cards",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "CreateCard"
  },
  "RetrieveCard": {
    "accessPath": [
      "retrieveCard"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/cards/{card_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "card_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "RetrieveCard",
    "parameterDescriptions": {
      "card_id": "Unique ID for the desired Card."
    }
  },
  "DisableCard": {
    "accessPath": [
      "disableCard"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/cards/{card_id}/disable",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "card_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "DisableCard",
    "parameterDescriptions": {
      "card_id": "Unique ID for the desired Card."
    }
  },
  "BatchDeleteCatalogObjects": {
    "accessPath": [
      "batchDeleteCatalogObjects"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "object_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/catalog/batch-delete",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "BatchDeleteCatalogObjects"
  },
  "BatchRetrieveCatalogObjects": {
    "accessPath": [
      "batchRetrieveCatalogObjects"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "object_ids",
      "include_related_objects",
      "catalog_version",
      "include_deleted_objects",
      "include_category_path_to_root",
      "include_options"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/catalog/batch-retrieve",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "BatchRetrieveCatalogObjects"
  },
  "BatchUpsertCatalogObjects": {
    "accessPath": [
      "batchUpsertCatalogObjects"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "idempotency_key",
      "batches"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/catalog/batch-upsert",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "BatchUpsertCatalogObjects"
  },
  "CreateCatalogImage": {
    "accessPath": [
      "createCatalogImage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "request",
      "image_file"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/catalog/images",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "bodyEncodings": {
      "image_file": {
        "contentType": "image/jpeg"
      },
      "request": {
        "contentType": "application/json; charset=utf-8"
      }
    },
    "description": "CreateCatalogImage"
  },
  "UpdateCatalogImage": {
    "accessPath": [
      "updateCatalogImage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "request",
      "image_file"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v2/catalog/images/{image_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "image_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "bodyEncodings": {
      "image_file": {
        "contentType": "image/jpeg"
      },
      "request": {
        "contentType": "application/json; charset=utf-8"
      }
    },
    "description": "UpdateCatalogImage",
    "parameterDescriptions": {
      "image_id": "The ID of the `CatalogImage` object to update the encapsulated image file."
    }
  },
  "CatalogInfo": {
    "accessPath": [
      "catalogInfo"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/catalog/info",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "CatalogInfo"
  },
  "ListCatalog": {
    "accessPath": [
      "listCatalog"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/catalog/list",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "types",
      "catalog_version"
    ],
    "description": "ListCatalog",
    "parameterDescriptions": {
      "cursor": "The pagination cursor returned in the previous response. Leave unset for an initial request.\nThe page size is currently set to be 100.\nSee [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination) for more information.",
      "types": "An optional case-insensitive, comma-separated list of object types to retrieve.\n\nThe valid values are defined in the [CatalogObjectType](entity:CatalogObjectType) enum, for example,\n`ITEM`, `ITEM_VARIATION`, `CATEGORY`, `DISCOUNT`, `TAX`,\n`MODIFIER`, `MODIFIER_LIST`, `IMAGE`, etc.\n\nIf this is unspecified, the operation returns objects of all the top level types at the version\nof the Square API used to make the request. Object types that are nested onto other object types\nare not included in the defaults.\n\nAt the current API version the default object types are:\nITEM, CATEGORY, TAX, DISCOUNT, MODIFIER_LIST, \nPRICING_RULE, PRODUCT_SET, TIME_PERIOD, MEASUREMENT_UNIT,\nSUBSCRIPTION_PLAN, ITEM_OPTION, CUSTOM_ATTRIBUTE_DEFINITION, QUICK_AMOUNT_SETTINGS.",
      "catalog_version": "The specific version of the catalog objects to be included in the response.\nThis allows you to retrieve historical versions of objects. The specified version value is matched against\nthe [CatalogObject](entity:CatalogObject)s' `version` attribute.  If not included, results will be from the\ncurrent version of the catalog."
    }
  },
  "UpsertCatalogObject": {
    "accessPath": [
      "upsertCatalogObject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "idempotency_key",
      "object"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/catalog/object",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "UpsertCatalogObject"
  },
  "RetrieveCatalogObject": {
    "accessPath": [
      "retrieveCatalogObject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/catalog/object/{object_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "object_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include_related_objects",
      "catalog_version",
      "include_category_path_to_root"
    ],
    "description": "RetrieveCatalogObject",
    "parameterDescriptions": {
      "object_id": "The object ID of any type of catalog objects to be retrieved.",
      "include_related_objects": "If `true`, the response will include additional objects that are related to the\nrequested objects. Related objects are defined as any objects referenced by ID by the results in the `objects` field\nof the response. These objects are put in the `related_objects` field. Setting this to `true` is\nhelpful when the objects are needed for immediate display to a user.\nThis process only goes one level deep. Objects referenced by the related objects will not be included. For example,\n\nif the `objects` field of the response contains a CatalogItem, its associated\nCatalogCategory objects, CatalogTax objects, CatalogImage objects and\nCatalogModifierLists will be returned in the `related_objects` field of the\nresponse. If the `objects` field of the response contains a CatalogItemVariation,\nits parent CatalogItem will be returned in the `related_objects` field of\nthe response.\n\nDefault value: `false`",
      "catalog_version": "Requests objects as of a specific version of the catalog. This allows you to retrieve historical\nversions of objects. The value to retrieve a specific version of an object can be found\nin the version field of [CatalogObject](entity:CatalogObject)s. If not included, results will\nbe from the current version of the catalog.",
      "include_category_path_to_root": "Specifies whether or not to include the `path_to_root` list for each returned category instance. The `path_to_root` list consists\nof `CategoryPathToRootNode` objects and specifies the path that starts with the immediate parent category of the returned category\nand ends with its root category. If the returned category is a top-level category, the `path_to_root` list is empty and is not returned\nin the response payload."
    }
  },
  "DeleteCatalogObject": {
    "accessPath": [
      "deleteCatalogObject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/catalog/object/{object_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "object_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "DeleteCatalogObject",
    "parameterDescriptions": {
      "object_id": "The ID of the catalog object to be deleted. When an object is deleted, other\nobjects in the graph that depend on that object will be deleted as well (for example, deleting a\ncatalog item will delete its catalog item variations)."
    }
  },
  "SearchCatalogObjects": {
    "accessPath": [
      "searchCatalogObjects"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "cursor",
      "object_types",
      "include_deleted_objects",
      "include_related_objects",
      "begin_time",
      "query",
      "limit",
      "include_category_path_to_root",
      "include_options"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/catalog/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "SearchCatalogObjects"
  },
  "SearchCatalogItems": {
    "accessPath": [
      "searchCatalogItems"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "text_filter",
      "category_ids",
      "stock_levels",
      "enabled_location_ids",
      "cursor",
      "limit",
      "sort_order",
      "product_types",
      "custom_attribute_filters",
      "archived_state",
      "include_options"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/catalog/search-catalog-items",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "SearchCatalogItems"
  },
  "UpdateItemModifierLists": {
    "accessPath": [
      "updateItemModifierLists"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "item_ids",
      "modifier_lists_to_enable",
      "modifier_lists_to_disable"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/catalog/update-item-modifier-lists",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "UpdateItemModifierLists"
  },
  "UpdateItemTaxes": {
    "accessPath": [
      "updateItemTaxes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "item_ids",
      "taxes_to_enable",
      "taxes_to_disable"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/catalog/update-item-taxes",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "UpdateItemTaxes"
  },
  "ListCustomers": {
    "accessPath": [
      "listCustomers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/customers",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "limit",
      "sort_field",
      "sort_order",
      "count"
    ],
    "description": "ListCustomers",
    "parameterDescriptions": {
      "cursor": "A pagination cursor returned by a previous call to this endpoint.\nProvide this cursor to retrieve the next set of results for your original query.\n\nFor more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination).",
      "limit": "The maximum number of results to return in a single page. This limit is advisory. The response might contain more or fewer results.\nIf the specified limit is less than 1 or greater than 100, Square returns a `400 VALUE_TOO_LOW` or `400 VALUE_TOO_HIGH` error. The default value is 100.\n\nFor more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination).",
      "sort_field": "Indicates how customers should be sorted.\n\nThe default value is `DEFAULT`.",
      "sort_order": "Indicates whether customers should be sorted in ascending (`ASC`) or\ndescending (`DESC`) order.\n\nThe default value is `ASC`.",
      "count": "Indicates whether to return the total count of customers in the `count` field of the response.\n\nThe default value is `false`."
    }
  },
  "CreateCustomer": {
    "accessPath": [
      "createCustomer"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "idempotency_key",
      "given_name",
      "family_name",
      "company_name",
      "nickname",
      "email_address",
      "address",
      "phone_number",
      "reference_id",
      "note",
      "birthday",
      "tax_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/customers",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "CreateCustomer"
  },
  "BulkCreateCustomers": {
    "accessPath": [
      "bulkCreateCustomers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "customers"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/customers/bulk-create",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "BulkCreateCustomers"
  },
  "BulkDeleteCustomers": {
    "accessPath": [
      "bulkDeleteCustomers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "customer_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/customers/bulk-delete",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "BulkDeleteCustomers"
  },
  "BulkRetrieveCustomers": {
    "accessPath": [
      "bulkRetrieveCustomers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "customer_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/customers/bulk-retrieve",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "BulkRetrieveCustomers"
  },
  "BulkUpdateCustomers": {
    "accessPath": [
      "bulkUpdateCustomers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "customers"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/customers/bulk-update",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "BulkUpdateCustomers"
  },
  "ListCustomerGroups": {
    "accessPath": [
      "listCustomerGroups"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/customers/groups",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "limit"
    ],
    "description": "ListCustomerGroups",
    "parameterDescriptions": {
      "cursor": "A pagination cursor returned by a previous call to this endpoint.\nProvide this cursor to retrieve the next set of results for your original query.\n\nFor more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination).",
      "limit": "The maximum number of results to return in a single page. This limit is advisory. The response might contain more or fewer results.\nIf the limit is less than 1 or greater than 50, Square returns a `400 VALUE_TOO_LOW` or `400 VALUE_TOO_HIGH` error. The default value is 50.\n\nFor more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination)."
    }
  },
  "CreateCustomerGroup": {
    "accessPath": [
      "createCustomerGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "idempotency_key",
      "group"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/customers/groups",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "CreateCustomerGroup"
  },
  "RetrieveCustomerGroup": {
    "accessPath": [
      "retrieveCustomerGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/customers/groups/{group_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "group_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "RetrieveCustomerGroup",
    "parameterDescriptions": {
      "group_id": "The ID of the customer group to retrieve."
    }
  },
  "UpdateCustomerGroup": {
    "accessPath": [
      "updateCustomerGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "group"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v2/customers/groups/{group_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "group_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "UpdateCustomerGroup",
    "parameterDescriptions": {
      "group_id": "The ID of the customer group to update."
    }
  },
  "DeleteCustomerGroup": {
    "accessPath": [
      "deleteCustomerGroup"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/customers/groups/{group_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "group_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "DeleteCustomerGroup",
    "parameterDescriptions": {
      "group_id": "The ID of the customer group to delete."
    }
  },
  "SearchCustomers": {
    "accessPath": [
      "searchCustomers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "cursor",
      "limit",
      "query",
      "count"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/customers/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "SearchCustomers"
  },
  "ListCustomerSegments": {
    "accessPath": [
      "listCustomerSegments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/customers/segments",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "limit"
    ],
    "description": "ListCustomerSegments",
    "parameterDescriptions": {
      "cursor": "A pagination cursor returned by previous calls to `ListCustomerSegments`.\nThis cursor is used to retrieve the next set of query results.\n\nFor more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination).",
      "limit": "The maximum number of results to return in a single page. This limit is advisory. The response might contain more or fewer results.\nIf the specified limit is less than 1 or greater than 50, Square returns a `400 VALUE_TOO_LOW` or `400 VALUE_TOO_HIGH` error. The default value is 50.\n\nFor more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination)."
    }
  },
  "RetrieveCustomerSegment": {
    "accessPath": [
      "retrieveCustomerSegment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/customers/segments/{segment_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "segment_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "RetrieveCustomerSegment",
    "parameterDescriptions": {
      "segment_id": "The Square-issued ID of the customer segment."
    }
  },
  "RetrieveCustomer": {
    "accessPath": [
      "retrieveCustomer"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/customers/{customer_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "customer_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "RetrieveCustomer",
    "parameterDescriptions": {
      "customer_id": "The ID of the customer to retrieve."
    }
  },
  "UpdateCustomer": {
    "accessPath": [
      "updateCustomer"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "given_name",
      "family_name",
      "company_name",
      "nickname",
      "email_address",
      "address",
      "phone_number",
      "reference_id",
      "note",
      "birthday",
      "version",
      "tax_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v2/customers/{customer_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "customer_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "UpdateCustomer",
    "parameterDescriptions": {
      "customer_id": "The ID of the customer to update."
    }
  },
  "DeleteCustomer": {
    "accessPath": [
      "deleteCustomer"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/customers/{customer_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "customer_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "version"
    ],
    "description": "DeleteCustomer",
    "parameterDescriptions": {
      "customer_id": "The ID of the customer to delete.",
      "version": "The current version of the customer profile.\n\nAs a best practice, you should include this parameter to enable [optimistic concurrency](https://developer.squareup.com/docs/build-basics/common-api-patterns/optimistic-concurrency) control.  For more information, see [Delete a customer profile](https://developer.squareup.com/docs/customers-api/use-the-api/keep-records#delete-customer-profile)."
    }
  },
  "AddGroupToCustomer": {
    "accessPath": [
      "addGroupToCustomer"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v2/customers/{customer_id}/groups/{group_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "customer_id",
      "group_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "AddGroupToCustomer",
    "parameterDescriptions": {
      "customer_id": "The ID of the customer to add to a group.",
      "group_id": "The ID of the customer group to add the customer to."
    }
  },
  "RemoveGroupFromCustomer": {
    "accessPath": [
      "removeGroupFromCustomer"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/customers/{customer_id}/groups/{group_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "customer_id",
      "group_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "RemoveGroupFromCustomer",
    "parameterDescriptions": {
      "customer_id": "The ID of the customer to remove from the group.",
      "group_id": "The ID of the customer group to remove the customer from."
    }
  },
  "ListInventoryAdjustmentReasons": {
    "accessPath": [
      "listInventoryAdjustmentReasons"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/inventory/adjustment-reasons",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include_deleted",
      "include_system_codes"
    ],
    "description": "ListInventoryAdjustmentReasons",
    "parameterDescriptions": {
      "include_deleted": "Indicates whether the response should include deleted custom inventory\nadjustment reasons. The default value is `false`.",
      "include_system_codes": "Indicates whether the response should include Square-generated system\ninventory adjustment reason codes that cannot be used to write adjustments\nfrom the Connect API, such as `SALE`, `RECOUNT`, `TRANSFER`, `IN_TRANSIT`,\nand `CANCELED_SALE`. The default value is `false`."
    }
  },
  "CreateInventoryAdjustmentReason": {
    "accessPath": [
      "createInventoryAdjustmentReason"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "idempotency_key",
      "adjustment_reason"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/inventory/adjustment-reasons/create",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "CreateInventoryAdjustmentReason"
  },
  "DeleteInventoryAdjustmentReason": {
    "accessPath": [
      "deleteInventoryAdjustmentReason"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "reason_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/inventory/adjustment-reasons/delete",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "DeleteInventoryAdjustmentReason"
  },
  "RestoreInventoryAdjustmentReason": {
    "accessPath": [
      "restoreInventoryAdjustmentReason"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "reason_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/inventory/adjustment-reasons/restore",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "RestoreInventoryAdjustmentReason"
  },
  "RetrieveInventoryAdjustmentReason": {
    "accessPath": [
      "retrieveInventoryAdjustmentReason"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "reason_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/inventory/adjustment-reasons/retrieve",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "RetrieveInventoryAdjustmentReason"
  },
  "UpdateInventoryAdjustmentReason": {
    "accessPath": [
      "updateInventoryAdjustmentReason"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "reason_id",
      "adjustment_reason"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v2/inventory/adjustment-reasons/update",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "UpdateInventoryAdjustmentReason"
  },
  "UpdateInventoryAdjustment": {
    "accessPath": [
      "updateInventoryAdjustment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "idempotency_key",
      "adjustment"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v2/inventory/adjustments/update",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "UpdateInventoryAdjustment"
  },
  "RetrieveInventoryAdjustment": {
    "accessPath": [
      "retrieveInventoryAdjustment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/inventory/adjustments/{adjustment_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "adjustment_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "RetrieveInventoryAdjustment",
    "parameterDescriptions": {
      "adjustment_id": "ID of the [InventoryAdjustment](entity:InventoryAdjustment) to retrieve."
    }
  },
  "BatchChangeInventory": {
    "accessPath": [
      "batchChangeInventory"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "idempotency_key",
      "changes",
      "ignore_unchanged_counts"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/inventory/changes/batch-create",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "BatchChangeInventory"
  },
  "BatchRetrieveInventoryChanges": {
    "accessPath": [
      "batchRetrieveInventoryChanges"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "catalog_object_ids",
      "location_ids",
      "types",
      "states",
      "updated_after",
      "updated_before",
      "cursor",
      "limit",
      "sort",
      "reason_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/inventory/changes/batch-retrieve",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "BatchRetrieveInventoryChanges"
  },
  "BatchRetrieveInventoryCounts": {
    "accessPath": [
      "batchRetrieveInventoryCounts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "catalog_object_ids",
      "location_ids",
      "updated_after",
      "cursor",
      "states",
      "limit"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/inventory/counts/batch-retrieve",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "BatchRetrieveInventoryCounts"
  },
  "RetrieveInventoryPhysicalCount": {
    "accessPath": [
      "retrieveInventoryPhysicalCount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/inventory/physical-counts/{physical_count_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "physical_count_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "RetrieveInventoryPhysicalCount",
    "parameterDescriptions": {
      "physical_count_id": "ID of the\n[InventoryPhysicalCount](entity:InventoryPhysicalCount) to retrieve."
    }
  },
  "RetrieveInventoryCount": {
    "accessPath": [
      "retrieveInventoryCount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/inventory/{catalog_object_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "catalog_object_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "location_ids",
      "cursor"
    ],
    "description": "RetrieveInventoryCount",
    "parameterDescriptions": {
      "catalog_object_id": "ID of the [CatalogObject](entity:CatalogObject) to retrieve.",
      "location_ids": "The [Location](entity:Location) IDs to look up as a comma-separated\nlist. An empty list queries all locations.",
      "cursor": "A pagination cursor returned by a previous call to this endpoint.\nProvide this to retrieve the next set of results for the original query.\n\nSee the [Pagination](https://developer.squareup.com/docs/working-with-apis/pagination) guide for more information."
    }
  },
  "ListInvoices": {
    "accessPath": [
      "listInvoices"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/invoices",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "location_id",
      "cursor",
      "limit"
    ],
    "description": "ListInvoices",
    "parameterDescriptions": {
      "location_id": "The ID of the location for which to list invoices.",
      "cursor": "A pagination cursor returned by a previous call to this endpoint. \nProvide this cursor to retrieve the next set of results for your original query.\n\nFor more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination).",
      "limit": "The maximum number of invoices to return (200 is the maximum `limit`). \nIf not provided, the server uses a default limit of 100 invoices."
    }
  },
  "CreateInvoice": {
    "accessPath": [
      "createInvoice"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "invoice",
      "idempotency_key"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/invoices",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "CreateInvoice"
  },
  "SearchInvoices": {
    "accessPath": [
      "searchInvoices"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "query",
      "limit",
      "cursor"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/invoices/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "SearchInvoices"
  },
  "GetInvoice": {
    "accessPath": [
      "getInvoice"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/invoices/{invoice_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "invoice_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "GetInvoice",
    "parameterDescriptions": {
      "invoice_id": "The ID of the invoice to retrieve."
    }
  },
  "UpdateInvoice": {
    "accessPath": [
      "updateInvoice"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "invoice",
      "idempotency_key",
      "fields_to_clear"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v2/invoices/{invoice_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "invoice_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "UpdateInvoice",
    "parameterDescriptions": {
      "invoice_id": "The ID of the invoice to update."
    }
  },
  "DeleteInvoice": {
    "accessPath": [
      "deleteInvoice"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/invoices/{invoice_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "invoice_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "version"
    ],
    "description": "DeleteInvoice",
    "parameterDescriptions": {
      "invoice_id": "The ID of the invoice to delete.",
      "version": "The version of the [invoice](entity:Invoice) to delete.\nIf you do not know the version, you can call [GetInvoice](api-endpoint:Invoices-GetInvoice) or \n[ListInvoices](api-endpoint:Invoices-ListInvoices)."
    }
  },
  "CreateInvoiceAttachment": {
    "accessPath": [
      "createInvoiceAttachment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "request",
      "image_file"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/invoices/{invoice_id}/attachments",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "invoice_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "bodyEncodings": {
      "image_file": {
        "contentType": "image/jpeg"
      },
      "request": {
        "contentType": "application/json; charset=utf-8"
      }
    },
    "description": "CreateInvoiceAttachment",
    "parameterDescriptions": {
      "invoice_id": "The ID of the [invoice](entity:Invoice) to attach the file to."
    }
  },
  "DeleteInvoiceAttachment": {
    "accessPath": [
      "deleteInvoiceAttachment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/invoices/{invoice_id}/attachments/{attachment_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "invoice_id",
      "attachment_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "DeleteInvoiceAttachment",
    "parameterDescriptions": {
      "invoice_id": "The ID of the [invoice](entity:Invoice) to delete the attachment from.",
      "attachment_id": "The ID of the [attachment](entity:InvoiceAttachment) to delete."
    }
  },
  "CancelInvoice": {
    "accessPath": [
      "cancelInvoice"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "version"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/invoices/{invoice_id}/cancel",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "invoice_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "CancelInvoice",
    "parameterDescriptions": {
      "invoice_id": "The ID of the [invoice](entity:Invoice) to cancel."
    }
  },
  "PublishInvoice": {
    "accessPath": [
      "publishInvoice"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "version",
      "idempotency_key"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/invoices/{invoice_id}/publish",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "invoice_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "PublishInvoice",
    "parameterDescriptions": {
      "invoice_id": "The ID of the invoice to publish."
    }
  },
  "ListLocations": {
    "accessPath": [
      "listLocations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/locations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "ListLocations"
  },
  "CreateLocation": {
    "accessPath": [
      "createLocation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "location"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/locations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "CreateLocation"
  },
  "ListLocationCustomAttributeDefinitions": {
    "accessPath": [
      "listLocationCustomAttributeDefinitions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/locations/custom-attribute-definitions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "visibility_filter",
      "limit",
      "cursor"
    ],
    "description": "ListLocationCustomAttributeDefinitions",
    "parameterDescriptions": {
      "visibility_filter": "Filters the `CustomAttributeDefinition` results by their `visibility` values.",
      "limit": "The maximum number of results to return in a single paged response. This limit is advisory.\nThe response might contain more or fewer results. The minimum value is 1 and the maximum value is 100.\nThe default value is 20. For more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination).",
      "cursor": "The cursor returned in the paged response from the previous call to this endpoint.\nProvide this cursor to retrieve the next page of results for your original request.\nFor more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination)."
    }
  },
  "CreateLocationCustomAttributeDefinition": {
    "accessPath": [
      "createLocationCustomAttributeDefinition"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "custom_attribute_definition",
      "idempotency_key"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/locations/custom-attribute-definitions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "CreateLocationCustomAttributeDefinition"
  },
  "RetrieveLocationCustomAttributeDefinition": {
    "accessPath": [
      "retrieveLocationCustomAttributeDefinition"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/locations/custom-attribute-definitions/{key}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "key"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "version"
    ],
    "description": "RetrieveLocationCustomAttributeDefinition",
    "parameterDescriptions": {
      "key": "The key of the custom attribute definition to retrieve. If the requesting application\nis not the definition owner, you must use the qualified key.",
      "version": "The current version of the custom attribute definition, which is used for strongly consistent\nreads to guarantee that you receive the most up-to-date data. When included in the request,\nSquare returns the specified version or a higher version if one exists. If the specified version\nis higher than the current version, Square returns a `BAD_REQUEST` error."
    }
  },
  "UpdateLocationCustomAttributeDefinition": {
    "accessPath": [
      "updateLocationCustomAttributeDefinition"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "custom_attribute_definition",
      "idempotency_key"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v2/locations/custom-attribute-definitions/{key}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "key"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "UpdateLocationCustomAttributeDefinition",
    "parameterDescriptions": {
      "key": "The key of the custom attribute definition to update."
    }
  },
  "DeleteLocationCustomAttributeDefinition": {
    "accessPath": [
      "deleteLocationCustomAttributeDefinition"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/locations/custom-attribute-definitions/{key}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "key"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "DeleteLocationCustomAttributeDefinition",
    "parameterDescriptions": {
      "key": "The key of the custom attribute definition to delete."
    }
  },
  "BulkDeleteLocationCustomAttributes": {
    "accessPath": [
      "bulkDeleteLocationCustomAttributes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "values"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/locations/custom-attributes/bulk-delete",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "BulkDeleteLocationCustomAttributes"
  },
  "BulkUpsertLocationCustomAttributes": {
    "accessPath": [
      "bulkUpsertLocationCustomAttributes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "values"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/locations/custom-attributes/bulk-upsert",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "BulkUpsertLocationCustomAttributes"
  },
  "RetrieveLocation": {
    "accessPath": [
      "retrieveLocation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/locations/{location_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "location_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "RetrieveLocation",
    "parameterDescriptions": {
      "location_id": "The ID of the location to retrieve. Specify the string\n\"main\" to return the main location."
    }
  },
  "UpdateLocation": {
    "accessPath": [
      "updateLocation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "location"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v2/locations/{location_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "location_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "UpdateLocation",
    "parameterDescriptions": {
      "location_id": "The ID of the location to update."
    }
  },
  "RetrieveLocationSettings": {
    "accessPath": [
      "retrieveLocationSettings"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/online-checkout/location-settings/{location_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "location_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "RetrieveLocationSettings",
    "parameterDescriptions": {
      "location_id": "The ID of the location for which to retrieve settings."
    }
  },
  "UpdateLocationSettings": {
    "accessPath": [
      "updateLocationSettings"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "location_settings"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v2/online-checkout/location-settings/{location_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "location_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "UpdateLocationSettings",
    "parameterDescriptions": {
      "location_id": "The ID of the location for which to retrieve settings."
    }
  },
  "RetrieveMerchantSettings": {
    "accessPath": [
      "retrieveMerchantSettings"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/online-checkout/merchant-settings",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "RetrieveMerchantSettings"
  },
  "UpdateMerchantSettings": {
    "accessPath": [
      "updateMerchantSettings"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "merchant_settings"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v2/online-checkout/merchant-settings",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "UpdateMerchantSettings"
  },
  "ListPaymentLinks": {
    "accessPath": [
      "listPaymentLinks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/online-checkout/payment-links",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "limit"
    ],
    "description": "ListPaymentLinks",
    "parameterDescriptions": {
      "cursor": "A pagination cursor returned by a previous call to this endpoint.\nProvide this cursor to retrieve the next set of results for the original query.\nIf a cursor is not provided, the endpoint returns the first page of the results.\nFor more  information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination).",
      "limit": "A limit on the number of results to return per page. The limit is advisory and\nthe implementation might return more or less results. If the supplied limit is negative, zero, or\ngreater than the maximum limit of 1000, it is ignored.\n\nDefault value: `100`"
    }
  },
  "CreatePaymentLink": {
    "accessPath": [
      "createPaymentLink"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "idempotency_key",
      "description",
      "quick_pay",
      "order",
      "checkout_options",
      "pre_populated_data",
      "payment_note"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/online-checkout/payment-links",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "CreatePaymentLink"
  },
  "RetrievePaymentLink": {
    "accessPath": [
      "retrievePaymentLink"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/online-checkout/payment-links/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "RetrievePaymentLink",
    "parameterDescriptions": {
      "id": "The ID of link to retrieve."
    }
  },
  "UpdatePaymentLink": {
    "accessPath": [
      "updatePaymentLink"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "payment_link"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v2/online-checkout/payment-links/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "UpdatePaymentLink",
    "parameterDescriptions": {
      "id": "The ID of the payment link to update."
    }
  },
  "DeletePaymentLink": {
    "accessPath": [
      "deletePaymentLink"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/online-checkout/payment-links/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "DeletePaymentLink",
    "parameterDescriptions": {
      "id": "The ID of the payment link to delete."
    }
  },
  "CreateOrder": {
    "accessPath": [
      "createOrder"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "order",
      "idempotency_key"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/orders",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "CreateOrder"
  },
  "BatchRetrieveOrders": {
    "accessPath": [
      "batchRetrieveOrders"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "location_id",
      "order_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/orders/batch-retrieve",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "BatchRetrieveOrders"
  },
  "CalculateOrder": {
    "accessPath": [
      "calculateOrder"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "order",
      "proposed_rewards"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/orders/calculate",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "CalculateOrder"
  },
  "CloneOrder": {
    "accessPath": [
      "cloneOrder"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "order_id",
      "version",
      "idempotency_key"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/orders/clone",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "CloneOrder"
  },
  "SearchOrders": {
    "accessPath": [
      "searchOrders"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "location_ids",
      "cursor",
      "query",
      "limit",
      "return_entries"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/orders/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "SearchOrders"
  },
  "RetrieveOrder": {
    "accessPath": [
      "retrieveOrder"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/orders/{order_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "order_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "RetrieveOrder",
    "parameterDescriptions": {
      "order_id": "The ID of the order to retrieve."
    }
  },
  "UpdateOrder": {
    "accessPath": [
      "updateOrder"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "order",
      "fields_to_clear",
      "idempotency_key"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v2/orders/{order_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "order_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "UpdateOrder",
    "parameterDescriptions": {
      "order_id": "The ID of the order to update."
    }
  },
  "PayOrder": {
    "accessPath": [
      "payOrder"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "idempotency_key",
      "order_version",
      "payment_ids"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/orders/{order_id}/pay",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "order_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "PayOrder",
    "parameterDescriptions": {
      "order_id": "The ID of the order being paid."
    }
  },
  "ListPayments": {
    "accessPath": [
      "listPayments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/payments",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "begin_time",
      "end_time",
      "sort_order",
      "cursor",
      "location_id",
      "total",
      "last_4",
      "card_brand",
      "limit",
      "is_offline_payment",
      "offline_begin_time",
      "offline_end_time",
      "updated_at_begin_time",
      "updated_at_end_time",
      "sort_field"
    ],
    "description": "ListPayments",
    "parameterDescriptions": {
      "begin_time": "Indicates the start of the time range to retrieve payments for, in RFC 3339 format.\nThe range is determined using the `created_at` field for each Payment.\nInclusive. Default: The current time minus one year.",
      "end_time": "Indicates the end of the time range to retrieve payments for, in RFC 3339 format.  The\nrange is determined using the `created_at` field for each Payment.\n\nDefault: The current time.",
      "sort_order": "The order in which results are listed by `ListPaymentsRequest.sort_field`:\n- `ASC` - Oldest to newest.\n- `DESC` - Newest to oldest (default).",
      "cursor": "A pagination cursor returned by a previous call to this endpoint.\nProvide this cursor to retrieve the next set of results for the original query.\n\nFor more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination).",
      "location_id": "Limit results to the location supplied. By default, results are returned\nfor the default (main) location associated with the seller.",
      "total": "The exact amount in the `total_money` for a payment.",
      "last_4": "The last four digits of a payment card.",
      "card_brand": "The brand of the payment card (for example, VISA).",
      "limit": "The maximum number of results to be returned in a single page.\nIt is possible to receive fewer results than the specified limit on a given page.\n\nThe default value of 100 is also the maximum allowed value. If the provided value is \ngreater than 100, it is ignored and the default value is used instead.\n\nDefault: `100`",
      "is_offline_payment": "Whether the payment was taken offline or not.",
      "offline_begin_time": "Indicates the start of the time range for which to retrieve offline payments, in RFC 3339\nformat for timestamps. The range is determined using the\n`offline_payment_details.client_created_at` field for each Payment. If set, payments without a\nvalue set in `offline_payment_details.client_created_at` will not be returned.\n\nDefault: The current time.",
      "offline_end_time": "Indicates the end of the time range for which to retrieve offline payments, in RFC 3339\nformat for timestamps. The range is determined using the\n`offline_payment_details.client_created_at` field for each Payment. If set, payments without a\nvalue set in `offline_payment_details.client_created_at` will not be returned.\n\nDefault: The current time.",
      "updated_at_begin_time": "Indicates the start of the time range to retrieve payments for, in RFC 3339 format.  The\nrange is determined using the `updated_at` field for each Payment.",
      "updated_at_end_time": "Indicates the end of the time range to retrieve payments for, in RFC 3339 format.  The\nrange is determined using the `updated_at` field for each Payment.",
      "sort_field": "The field used to sort results by. The default is `CREATED_AT`."
    }
  },
  "CreatePayment": {
    "accessPath": [
      "createPayment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "source_id",
      "idempotency_key",
      "amount_money",
      "tip_money",
      "app_fee_money",
      "app_fee_allocations",
      "delay_duration",
      "delay_action",
      "autocomplete",
      "order_id",
      "customer_id",
      "location_id",
      "team_member_id",
      "reference_id",
      "verification_token",
      "accept_partial_authorization",
      "buyer_email_address",
      "buyer_phone_number",
      "billing_address",
      "shipping_address",
      "note",
      "statement_description_identifier",
      "cash_details",
      "external_details",
      "customer_details",
      "offline_payment_details"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/payments",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "CreatePayment"
  },
  "CancelPaymentByIdempotencyKey": {
    "accessPath": [
      "cancelPaymentByIdempotencyKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "idempotency_key"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/payments/cancel",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "CancelPaymentByIdempotencyKey"
  },
  "GetPayment": {
    "accessPath": [
      "getPayment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/payments/{payment_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "payment_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "GetPayment",
    "parameterDescriptions": {
      "payment_id": "A unique ID for the desired payment."
    }
  },
  "UpdatePayment": {
    "accessPath": [
      "updatePayment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "payment",
      "idempotency_key"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v2/payments/{payment_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "payment_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "UpdatePayment",
    "parameterDescriptions": {
      "payment_id": "The ID of the payment to update."
    }
  },
  "CancelPayment": {
    "accessPath": [
      "cancelPayment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/payments/{payment_id}/cancel",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "payment_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "CancelPayment",
    "parameterDescriptions": {
      "payment_id": "The ID of the payment to cancel."
    }
  },
  "CompletePayment": {
    "accessPath": [
      "completePayment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "version_token"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/payments/{payment_id}/complete",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "payment_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "CompletePayment",
    "parameterDescriptions": {
      "payment_id": "The unique ID identifying the payment to be completed."
    }
  },
  "ListPaymentRefunds": {
    "accessPath": [
      "listPaymentRefunds"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/refunds",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "begin_time",
      "end_time",
      "sort_order",
      "cursor",
      "location_id",
      "status",
      "source_type",
      "limit",
      "updated_at_begin_time",
      "updated_at_end_time",
      "sort_field"
    ],
    "description": "ListPaymentRefunds",
    "parameterDescriptions": {
      "begin_time": "Indicates the start of the time range to retrieve each `PaymentRefund` for, in RFC 3339 \nformat.  The range is determined using the `created_at` field for each `PaymentRefund`. \n\nDefault: The current time minus one year.",
      "end_time": "Indicates the end of the time range to retrieve each `PaymentRefund` for, in RFC 3339 \nformat.  The range is determined using the `created_at` field for each `PaymentRefund`.\n\nDefault: The current time.",
      "sort_order": "The order in which results are listed by `PaymentRefund.created_at`:\n- `ASC` - Oldest to newest.\n- `DESC` - Newest to oldest (default).",
      "cursor": "A pagination cursor returned by a previous call to this endpoint.\nProvide this cursor to retrieve the next set of results for the original query.\n\nFor more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination).",
      "location_id": "Limit results to the location supplied. By default, results are returned\nfor all locations associated with the seller.",
      "status": "If provided, only refunds with the given status are returned.\nFor a list of refund status values, see [PaymentRefund](entity:PaymentRefund).\n\nDefault: If omitted, refunds are returned regardless of their status.",
      "source_type": "If provided, only returns refunds whose payments have the indicated source type.\nCurrent values include `CARD`, `BANK_ACCOUNT`, `WALLET`, `CASH`, and `EXTERNAL`.\nFor information about these payment source types, see\n[Take Payments](https://developer.squareup.com/docs/payments-api/take-payments).\n\nDefault: If omitted, refunds are returned regardless of the source type.",
      "limit": "The maximum number of results to be returned in a single page.\n\nIt is possible to receive fewer results than the specified limit on a given page.\n\nIf the supplied value is greater than 100, no more than 100 results are returned.\n\nDefault: 100",
      "updated_at_begin_time": "Indicates the start of the time range to retrieve each `PaymentRefund` for, in RFC 3339\nformat.  The range is determined using the `updated_at` field for each `PaymentRefund`.\n\nDefault: If omitted, the time range starts at `begin_time`.",
      "updated_at_end_time": "Indicates the end of the time range to retrieve each `PaymentRefund` for, in RFC 3339\nformat.  The range is determined using the `updated_at` field for each `PaymentRefund`.\n\nDefault: The current time.",
      "sort_field": "The field used to sort results by. The default is `CREATED_AT`."
    }
  },
  "RefundPayment": {
    "accessPath": [
      "refundPayment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "idempotency_key",
      "amount_money",
      "app_fee_money",
      "app_fee_allocations",
      "payment_id",
      "destination_id",
      "unlinked",
      "location_id",
      "customer_id",
      "reason",
      "payment_version_token",
      "team_member_id",
      "cash_details",
      "external_details"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/refunds",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "RefundPayment"
  },
  "GetPaymentRefund": {
    "accessPath": [
      "getPaymentRefund"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/refunds/{refund_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "refund_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "GetPaymentRefund",
    "parameterDescriptions": {
      "refund_id": "The unique ID for the desired `PaymentRefund`."
    }
  },
  "CreateSubscription": {
    "accessPath": [
      "createSubscription"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "idempotency_key",
      "location_id",
      "plan_variation_id",
      "customer_id",
      "start_date",
      "canceled_date",
      "tax_percentage",
      "price_override_money",
      "card_id",
      "timezone",
      "source",
      "monthly_billing_anchor_date",
      "phases"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/subscriptions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "CreateSubscription"
  },
  "BulkSwapPlan": {
    "accessPath": [
      "bulkSwapPlan"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "new_plan_variation_id",
      "old_plan_variation_id",
      "location_id"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/subscriptions/bulk-swap-plan",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "BulkSwapPlan"
  },
  "SearchSubscriptions": {
    "accessPath": [
      "searchSubscriptions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "cursor",
      "limit",
      "query",
      "include"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/subscriptions/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "SearchSubscriptions"
  },
  "RetrieveSubscription": {
    "accessPath": [
      "retrieveSubscription"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/subscriptions/{subscription_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "subscription_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include"
    ],
    "description": "RetrieveSubscription",
    "parameterDescriptions": {
      "subscription_id": "The ID of the subscription to retrieve.",
      "include": "A query parameter to specify related information to be included in the response. \n\nThe supported query parameter values are: \n\n- `actions`: to include scheduled actions on the targeted subscription."
    }
  },
  "UpdateSubscription": {
    "accessPath": [
      "updateSubscription"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "subscription"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v2/subscriptions/{subscription_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "subscription_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "UpdateSubscription",
    "parameterDescriptions": {
      "subscription_id": "The ID of the subscription to update."
    }
  },
  "DeleteSubscriptionAction": {
    "accessPath": [
      "deleteSubscriptionAction"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/subscriptions/{subscription_id}/actions/{action_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "subscription_id",
      "action_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "DeleteSubscriptionAction",
    "parameterDescriptions": {
      "subscription_id": "The ID of the subscription the targeted action is to act upon.",
      "action_id": "The ID of the targeted action to be deleted."
    }
  },
  "ChangeBillingAnchorDate": {
    "accessPath": [
      "changeBillingAnchorDate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "monthly_billing_anchor_date",
      "effective_date"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/subscriptions/{subscription_id}/billing-anchor",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "subscription_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "ChangeBillingAnchorDate",
    "parameterDescriptions": {
      "subscription_id": "The ID of the subscription to update the billing anchor date."
    }
  },
  "CancelSubscription": {
    "accessPath": [
      "cancelSubscription"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/subscriptions/{subscription_id}/cancel",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "subscription_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "CancelSubscription",
    "parameterDescriptions": {
      "subscription_id": "The ID of the subscription to cancel."
    }
  },
  "ListSubscriptionEvents": {
    "accessPath": [
      "listSubscriptionEvents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/subscriptions/{subscription_id}/events",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "subscription_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "limit"
    ],
    "description": "ListSubscriptionEvents",
    "parameterDescriptions": {
      "subscription_id": "The ID of the subscription to retrieve the events for.",
      "cursor": "When the total number of resulting subscription events exceeds the limit of a paged response, \nspecify the cursor returned from a preceding response here to fetch the next set of results.\nIf the cursor is unset, the response contains the last page of the results.\n\nFor more information, see [Pagination](https://developer.squareup.com/docs/build-basics/common-api-patterns/pagination).",
      "limit": "The upper limit on the number of subscription events to return\nin a paged response."
    }
  },
  "PauseSubscription": {
    "accessPath": [
      "pauseSubscription"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "pause_effective_date",
      "pause_cycle_duration",
      "resume_effective_date",
      "resume_change_timing",
      "pause_reason"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/subscriptions/{subscription_id}/pause",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "subscription_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "PauseSubscription",
    "parameterDescriptions": {
      "subscription_id": "The ID of the subscription to pause."
    }
  },
  "ResumeSubscription": {
    "accessPath": [
      "resumeSubscription"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "resume_effective_date",
      "resume_change_timing"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/subscriptions/{subscription_id}/resume",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "subscription_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "ResumeSubscription",
    "parameterDescriptions": {
      "subscription_id": "The ID of the subscription to resume."
    }
  },
  "SwapPlan": {
    "accessPath": [
      "swapPlan"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "new_plan_variation_id",
      "phases"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/subscriptions/{subscription_id}/swap-plan",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "subscription_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "SwapPlan",
    "parameterDescriptions": {
      "subscription_id": "The ID of the subscription to swap the subscription plan for."
    }
  }
} satisfies ToolRuntimeMetadataMap;
