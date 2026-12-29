import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "listObjects": {
    "accessPath": [
      "listObjects"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/objects",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List objects"
  },
  "createObject": {
    "accessPath": [
      "createObject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/objects",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an object"
  },
  "getObject": {
    "accessPath": [
      "getObject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/objects/{object}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "object"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get an object"
  },
  "updateObject": {
    "accessPath": [
      "updateObject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v2/objects/{object}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "object"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an object"
  },
  "deleteObject": {
    "accessPath": [
      "deleteObject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/objects/{object}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "object"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an object"
  },
  "listViewsForObject": {
    "accessPath": [
      "listViewsForObject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/objects/{object}/views",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "object"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "show_archived",
      "limit",
      "cursor"
    ],
    "description": "List views for object"
  },
  "createObjectView": {
    "accessPath": [
      "createObjectView"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/objects/{object}/views",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "object"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an object view"
  },
  "getObjectView": {
    "accessPath": [
      "getObjectView"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/objects/{object}/views/{view_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "object",
      "view_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get an object view"
  },
  "updateObjectView": {
    "accessPath": [
      "updateObjectView"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v2/objects/{object}/views/{view_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "object",
      "view_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an object view"
  },
  "deleteObjectView": {
    "accessPath": [
      "deleteObjectView"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/objects/{object}/views/{view_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "object",
      "view_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an object view"
  },
  "listActivities": {
    "accessPath": [
      "listActivities"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/activities",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor"
    ],
    "description": "List activities"
  },
  "createActivity": {
    "accessPath": [
      "createActivity"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/activities",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an activity"
  },
  "getActivity": {
    "accessPath": [
      "getActivity"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/activities/{activity}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "activity"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get an activity"
  },
  "updateActivity": {
    "accessPath": [
      "updateActivity"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v2/activities/{activity}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "activity"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an activity"
  },
  "deleteActivity": {
    "accessPath": [
      "deleteActivity"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/activities/{activity}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "activity"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an activity"
  },
  "listAttributes": {
    "accessPath": [
      "listAttributes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/{target}/{identifier}/attributes",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "target",
      "identifier"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "show_archived"
    ],
    "description": "List attributes"
  },
  "createAttribute": {
    "accessPath": [
      "createAttribute"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/{target}/{identifier}/attributes",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "target",
      "identifier"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an attribute"
  },
  "getAttribute": {
    "accessPath": [
      "getAttribute"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/{target}/{identifier}/attributes/{attribute}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "target",
      "identifier",
      "attribute"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get an attribute"
  },
  "updateAttribute": {
    "accessPath": [
      "updateAttribute"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v2/{target}/{identifier}/attributes/{attribute}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "target",
      "identifier",
      "attribute"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an attribute"
  },
  "listSelectOptions": {
    "accessPath": [
      "listSelectOptions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/{target}/{identifier}/attributes/{attribute}/options",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "target",
      "identifier",
      "attribute"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "show_archived"
    ],
    "description": "List select options"
  },
  "createSelectOption": {
    "accessPath": [
      "createSelectOption"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/{target}/{identifier}/attributes/{attribute}/options",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "target",
      "identifier",
      "attribute"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a select option"
  },
  "updateSelectOption": {
    "accessPath": [
      "updateSelectOption"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v2/{target}/{identifier}/attributes/{attribute}/options/{option}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "target",
      "identifier",
      "attribute",
      "option"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a select option"
  },
  "listStatuses": {
    "accessPath": [
      "listStatuses"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/{target}/{identifier}/attributes/{attribute}/statuses",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "target",
      "identifier",
      "attribute"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "show_archived"
    ],
    "description": "List statuses"
  },
  "createStatus": {
    "accessPath": [
      "createStatus"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/{target}/{identifier}/attributes/{attribute}/statuses",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "target",
      "identifier",
      "attribute"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a status"
  },
  "updateStatus": {
    "accessPath": [
      "updateStatus"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v2/{target}/{identifier}/attributes/{attribute}/statuses/{status}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "target",
      "identifier",
      "attribute",
      "status"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a status"
  },
  "listRecords": {
    "accessPath": [
      "listRecords"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "filter",
      "filter_view_id",
      "sorts",
      "limit",
      "offset"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/objects/{object}/records/query",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "object"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List records"
  },
  "createRecord": {
    "accessPath": [
      "createRecord"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/objects/{object}/records",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "object"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a record"
  },
  "upsertRecord": {
    "accessPath": [
      "upsertRecord"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v2/objects/{object}/records",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "object"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "matching_attribute",
      "multiselect_values"
    ],
    "description": "Upsert a record"
  },
  "getRecord": {
    "accessPath": [
      "getRecord"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/objects/{object}/records/{record_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "object",
      "record_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a record"
  },
  "updateRecord": {
    "accessPath": [
      "updateRecord"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v2/objects/{object}/records/{record_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "object",
      "record_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a record (overwrite multiselect values)"
  },
  "updateRecord2": {
    "accessPath": [
      "updateRecord2"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v2/objects/{object}/records/{record_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "object",
      "record_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a record (append multiselect values)"
  },
  "deleteRecord": {
    "accessPath": [
      "deleteRecord"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/objects/{object}/records/{record_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "object",
      "record_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a record"
  },
  "mergeTwoRecords": {
    "accessPath": [
      "mergeTwoRecords"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/objects/{object}/records/merge",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "object"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Merge two records"
  },
  "listRecordAttributeValues": {
    "accessPath": [
      "listRecordAttributeValues"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/objects/{object}/records/{record_id}/attributes/{attribute}/values",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "object",
      "record_id",
      "attribute"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "show_historic",
      "limit",
      "offset"
    ],
    "description": "List record attribute values"
  },
  "writeRecordAttributeValues": {
    "accessPath": [
      "writeRecordAttributeValues"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v2/objects/{object}/records/{record_id}/attributes/{attribute}/values",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "object",
      "record_id",
      "attribute"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Write record attribute values"
  },
  "listRecordEntries": {
    "accessPath": [
      "listRecordEntries"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/objects/{object}/records/{record_id}/entries",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "object",
      "record_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset"
    ],
    "description": "List record entries"
  },
  "searchRecords": {
    "accessPath": [
      "searchRecords"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "query",
      "limit",
      "objects",
      "request_as"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/objects/records/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Search records"
  },
  "listActivityRecords": {
    "accessPath": [
      "listActivityRecords"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "filter",
      "sorts",
      "limit",
      "offset"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/activities/{activity}/records/query",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "activity"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List activity records"
  },
  "createActivityRecord": {
    "accessPath": [
      "createActivityRecord"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/activities/{activity}/records",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "activity"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an activity record"
  },
  "upsertActivityRecord": {
    "accessPath": [
      "upsertActivityRecord"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v2/activities/{activity}/records",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "activity"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "matching_attribute",
      "multiselect_values"
    ],
    "description": "Upsert an activity record"
  },
  "getActivityRecord": {
    "accessPath": [
      "getActivityRecord"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/activities/{activity}/records/{record_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "activity",
      "record_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get an activity record"
  },
  "updateActivityRecord": {
    "accessPath": [
      "updateActivityRecord"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v2/activities/{activity}/records/{record_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "activity",
      "record_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an activity record (overwrite multiselect values)"
  },
  "updateActivityRecord2": {
    "accessPath": [
      "updateActivityRecord2"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v2/activities/{activity}/records/{record_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "activity",
      "record_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an activity record (append multiselect values)"
  },
  "deleteActivityRecord": {
    "accessPath": [
      "deleteActivityRecord"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/activities/{activity}/records/{record_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "activity",
      "record_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an activity record"
  },
  "querySql": {
    "accessPath": [
      "querySql"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "sql",
      "parameters"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/sql",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Query SQL"
  },
  "listAllLists": {
    "accessPath": [
      "listAllLists"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/lists",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List all lists"
  },
  "createList": {
    "accessPath": [
      "createList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/lists",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a list"
  },
  "getList": {
    "accessPath": [
      "getList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/lists/{list}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "list"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a list"
  },
  "updateList": {
    "accessPath": [
      "updateList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v2/lists/{list}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "list"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a list"
  },
  "listViewsForList": {
    "accessPath": [
      "listViewsForList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/lists/{list}/views",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "list"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "show_archived",
      "limit",
      "cursor"
    ],
    "description": "List views for list"
  },
  "createListView": {
    "accessPath": [
      "createListView"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/lists/{list}/views",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "list"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a list view"
  },
  "getListView": {
    "accessPath": [
      "getListView"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/lists/{list}/views/{view_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "list",
      "view_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a list view"
  },
  "updateListView": {
    "accessPath": [
      "updateListView"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v2/lists/{list}/views/{view_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "list",
      "view_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a list view"
  },
  "deleteListView": {
    "accessPath": [
      "deleteListView"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/lists/{list}/views/{view_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "list",
      "view_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a list view"
  },
  "listEntries": {
    "accessPath": [
      "listEntries"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "filter",
      "filter_view_id",
      "sorts",
      "limit",
      "offset"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/lists/{list}/entries/query",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "list"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List entries"
  },
  "createEntry": {
    "accessPath": [
      "createEntry"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/lists/{list}/entries",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "list"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an entry (add record to list)"
  },
  "upsertListEntryByParent": {
    "accessPath": [
      "upsertListEntryByParent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v2/lists/{list}/entries",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "list"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "multiselect_values"
    ],
    "description": "Upsert a list entry by parent"
  },
  "getListEntry": {
    "accessPath": [
      "getListEntry"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/lists/{list}/entries/{entry_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "list",
      "entry_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a list entry"
  },
  "updateListEntry": {
    "accessPath": [
      "updateListEntry"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v2/lists/{list}/entries/{entry_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "list",
      "entry_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a list entry (overwrite multiselect values)"
  },
  "updateListEntry2": {
    "accessPath": [
      "updateListEntry2"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v2/lists/{list}/entries/{entry_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "list",
      "entry_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a list entry (append multiselect values)"
  },
  "deleteListEntry": {
    "accessPath": [
      "deleteListEntry"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/lists/{list}/entries/{entry_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "list",
      "entry_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a list entry"
  },
  "listAttributeValuesForListEntry": {
    "accessPath": [
      "listAttributeValuesForListEntry"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/lists/{list}/entries/{entry_id}/attributes/{attribute}/values",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "list",
      "entry_id",
      "attribute"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "show_historic",
      "limit",
      "offset"
    ],
    "description": "List attribute values for a list entry"
  },
  "writeListEntryAttributeValues": {
    "accessPath": [
      "writeListEntryAttributeValues"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v2/lists/{list}/entries/{entry_id}/attributes/{attribute}/values",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "list",
      "entry_id",
      "attribute"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Write list entry attribute values"
  },
  "listWorkspaceMembers": {
    "accessPath": [
      "listWorkspaceMembers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/workspace_members",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List workspace members"
  },
  "getWorkspaceMember": {
    "accessPath": [
      "getWorkspaceMember"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/workspace_members/{workspace_member_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "workspace_member_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a workspace member"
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
    "routeTemplate": "/v2/notes",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "parent_object",
      "parent_record_id"
    ],
    "description": "List notes"
  },
  "createNote": {
    "accessPath": [
      "createNote"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/notes",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a note"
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
    "routeTemplate": "/v2/notes/{note_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "note_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a note"
  },
  "updateNote": {
    "accessPath": [
      "updateNote"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v2/notes/{note_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "note_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a note"
  },
  "deleteNote": {
    "accessPath": [
      "deleteNote"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/notes/{note_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "note_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a note"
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
    "routeTemplate": "/v2/tasks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "sort",
      "linked_object",
      "linked_record_id",
      "assignee",
      "is_completed"
    ],
    "description": "List tasks"
  },
  "createTask": {
    "accessPath": [
      "createTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/tasks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a task"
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
    "routeTemplate": "/v2/tasks/{task_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a task"
  },
  "updateTask": {
    "accessPath": [
      "updateTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v2/tasks/{task_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a task"
  },
  "deleteTask": {
    "accessPath": [
      "deleteTask"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/tasks/{task_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "task_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a task"
  },
  "listThreads": {
    "accessPath": [
      "listThreads"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/threads",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "record_id",
      "object",
      "entry_id",
      "list",
      "limit",
      "offset"
    ],
    "description": "List threads"
  },
  "getThreadAndItsComments": {
    "accessPath": [
      "getThreadAndItsComments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/threads/{thread_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "thread_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor",
      "created_after"
    ],
    "description": "Get a thread and its comments"
  },
  "createComment": {
    "accessPath": [
      "createComment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/comments",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a comment"
  },
  "getComment": {
    "accessPath": [
      "getComment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/comments/{comment_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "comment_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a comment"
  },
  "deleteComment": {
    "accessPath": [
      "deleteComment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/comments/{comment_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "comment_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a comment"
  },
  "listEmails": {
    "accessPath": [
      "listEmails"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/emails",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor",
      "linked_object",
      "linked_record_ids",
      "participants",
      "domain",
      "sent_after",
      "sent_before",
      "exclude_automated_participants"
    ],
    "description": "List emails"
  },
  "addEmailsToUnsubscribeList": {
    "accessPath": [
      "addEmailsToUnsubscribeList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/sequences/unsubscribed_emails",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add emails to the unsubscribe list"
  },
  "listWorkspaceBlocklistAddresses": {
    "accessPath": [
      "listWorkspaceBlocklistAddresses"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/workspace_blocklist_addresses",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor"
    ],
    "description": "List workspace blocklist addresses"
  },
  "addOrUpdateWorkspaceBlocklistAddresses": {
    "accessPath": [
      "addOrUpdateWorkspaceBlocklistAddresses"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v2/workspace_blocklist_addresses",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add or update workspace blocklist addresses"
  },
  "deleteWorkspaceBlocklistAddress": {
    "accessPath": [
      "deleteWorkspaceBlocklistAddress"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/workspace_blocklist_addresses/{address}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "address"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a workspace blocklist address"
  },
  "listMeetings": {
    "accessPath": [
      "listMeetings"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/meetings",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor",
      "linked_object",
      "linked_record_id",
      "participants",
      "sort",
      "ends_from",
      "starts_before",
      "timezone"
    ],
    "description": "List meetings"
  },
  "createMeeting": {
    "accessPath": [
      "createMeeting"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/meetings",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a meeting"
  },
  "getMeeting": {
    "accessPath": [
      "getMeeting"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/meetings/{meeting_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "meeting_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a meeting"
  },
  "updateMeeting": {
    "accessPath": [
      "updateMeeting"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v2/meetings/{meeting_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "meeting_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a meeting (overwrite linked records)"
  },
  "updateMeeting2": {
    "accessPath": [
      "updateMeeting2"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v2/meetings/{meeting_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "meeting_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a meeting (append linked records)"
  },
  "deleteMeeting": {
    "accessPath": [
      "deleteMeeting"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/meetings/{meeting_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "meeting_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a meeting"
  },
  "listCallRecordings": {
    "accessPath": [
      "listCallRecordings"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/meetings/{meeting_id}/call_recordings",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "meeting_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor"
    ],
    "description": "List call recordings"
  },
  "createCallRecording": {
    "accessPath": [
      "createCallRecording"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/meetings/{meeting_id}/call_recordings",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "meeting_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create call recording"
  },
  "getCallRecording": {
    "accessPath": [
      "getCallRecording"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/meetings/{meeting_id}/call_recordings/{call_recording_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "meeting_id",
      "call_recording_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get call recording"
  },
  "deleteCallRecording": {
    "accessPath": [
      "deleteCallRecording"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/meetings/{meeting_id}/call_recordings/{call_recording_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "meeting_id",
      "call_recording_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete call recording"
  },
  "deprecatedGetCallTranscript": {
    "accessPath": [
      "deprecatedGetCallTranscript"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/meetings/{meeting_id}/call_recordings/{call_recording_id}/transcript",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "meeting_id",
      "call_recording_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor"
    ],
    "description": "Deprecated: Get call transcript"
  },
  "listFiles": {
    "accessPath": [
      "listFiles"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/files",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "object",
      "record_id",
      "storage_provider",
      "parent_folder_id",
      "limit",
      "cursor"
    ],
    "description": "List files"
  },
  "createFolder": {
    "accessPath": [
      "createFolder"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/files",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a folder"
  },
  "uploadFile": {
    "accessPath": [
      "uploadFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "file",
      "object",
      "record_id",
      "parent_folder_id"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/files/upload",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Upload a file"
  },
  "getFile": {
    "accessPath": [
      "getFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/files/{file_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "file_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a file"
  },
  "deleteFile": {
    "accessPath": [
      "deleteFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/files/{file_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "file_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a file"
  },
  "downloadFile": {
    "accessPath": [
      "downloadFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/files/{file_id}/download",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "file_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Download a file"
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
    "routeTemplate": "/v2/webhooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset"
    ],
    "description": "List webhooks"
  },
  "createWebhook": {
    "accessPath": [
      "createWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/webhooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a webhook"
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
    "routeTemplate": "/v2/webhooks/{webhook_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webhook_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a webhook"
  },
  "updateWebhook": {
    "accessPath": [
      "updateWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "data"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v2/webhooks/{webhook_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webhook_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a webhook"
  },
  "deleteWebhook": {
    "accessPath": [
      "deleteWebhook"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/webhooks/{webhook_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webhook_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a webhook"
  },
  "identify": {
    "accessPath": [
      "identify"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/self",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Identify"
  }
} satisfies ToolRuntimeMetadataMap;
