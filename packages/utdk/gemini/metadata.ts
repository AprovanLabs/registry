import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "listBatches": {
    "accessPath": [
      "listBatches"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1beta/batches",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv",
      "filter",
      "pageSize",
      "pageToken",
      "returnPartialSuccess"
    ],
    "description": "Lists operations that match the specified filter in the request. If the\nserver doesn't support this method, it returns `UNIMPLEMENTED`.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "filter": "The standard list filter.",
      "pageSize": "The standard list page size.",
      "pageToken": "The standard list page token.",
      "returnPartialSuccess": "When set to `true`, operations that are reachable are returned as normal,\nand those that are unreachable are returned in the\nListOperationsResponse.unreachable\nfield.\n\nThis can only be `true` when reading across collections. For example, when\n`parent` is set to `\"projects/example/locations/-\"`.\n\nThis field is not supported by default and will result in an\n`UNIMPLEMENTED` error if set unless explicitly documented otherwise in\nservice or product specific documentation."
    }
  },
  "GetCachedContent": {
    "accessPath": [
      "getCachedContent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1beta/cachedContents/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv"
    ],
    "description": "Reads CachedContent resource.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "id": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122."
    }
  },
  "UpdateCachedContent": {
    "accessPath": [
      "updateCachedContent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "model",
      "contents",
      "systemInstruction",
      "tools",
      "expireTime",
      "toolConfig",
      "displayName",
      "ttl"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1beta/cachedContents/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv",
      "updateMask"
    ],
    "description": "Updates CachedContent resource (only expiration is updatable).",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "id": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122.",
      "updateMask": "The list of fields to update."
    }
  },
  "DeleteCachedContent": {
    "accessPath": [
      "deleteCachedContent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1beta/cachedContents/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv"
    ],
    "description": "Deletes CachedContent resource.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "id": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122."
    }
  },
  "EmbedContent": {
    "accessPath": [
      "embedContent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "embedContentConfig",
      "content",
      "title",
      "taskType",
      "outputDimensionality",
      "model"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1beta/models/{model}:embedContent",
    "pathConflictKeys": [
      "model"
    ],
    "pathParameterKeys": [
      "model"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv"
    ],
    "argumentNames": {
      "path:model": "pathModel"
    },
    "description": "Generates a text embedding vector from the input `Content` using the\nspecified [Gemini Embedding\nmodel](https://aistudio.google.com/docs/models#specialized-task-models).",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "model": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122."
    }
  },
  "ListDocuments": {
    "accessPath": [
      "listDocuments"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1beta/fileSearchStores/{fileSearchStore}/documents",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "fileSearchStore"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv",
      "pageSize",
      "pageToken"
    ],
    "description": "Lists all `Document`s in a `Corpus`.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "fileSearchStore": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122.",
      "pageSize": "Optional. The maximum number of `Document`s to return (per page).\nThe service may return fewer `Document`s.\n\nIf unspecified, at most 10 `Document`s will be returned.\nThe maximum size limit is 20 `Document`s per page.",
      "pageToken": "Optional. A page token, received from a previous `ListDocuments` call.\n\nProvide the `next_page_token` returned in the response as an argument to\nthe next request to retrieve the next page.\n\nWhen paginating, all other parameters provided to `ListDocuments`\nmust match the call that provided the page token."
    }
  },
  "CountTokens": {
    "accessPath": [
      "countTokens"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "contents",
      "generateContentRequest"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1beta/models/{model}:countTokens",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "model"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv"
    ],
    "description": "Runs a model's tokenizer on input `Content` and returns the token count.\nRefer to the [tokens guide](https://aistudio.google.com/docs/tokens)\nto learn more about tokens.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "model": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122."
    }
  },
  "ListFiles": {
    "accessPath": [
      "listFiles"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1beta/files",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv",
      "pageSize",
      "pageToken"
    ],
    "description": "Lists the metadata for `File`s owned by the requesting project.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "pageSize": "Optional. Maximum number of `File`s to return per page.\nIf unspecified, defaults to 10. Maximum `page_size` is 100.",
      "pageToken": "Optional. A page token from a previous `ListFiles` call."
    }
  },
  "BatchEmbedContents": {
    "accessPath": [
      "batchEmbedContents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "requests"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1beta/models/{model}:batchEmbedContents",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "model"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv"
    ],
    "description": "Generates multiple embedding vectors from the input `Content` which\nconsists of a batch of strings represented as `EmbedContentRequest`\nobjects.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "model": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122."
    }
  },
  "AsyncBatchEmbedContent": {
    "accessPath": [
      "asyncBatchEmbedContent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "batch"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1beta/models/{model}:asyncBatchEmbedContent",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "model"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv"
    ],
    "description": "Enqueues a batch of `EmbedContent` requests for batch processing.\nWe have a `BatchEmbedContents` handler in `GenerativeService`, but it was\nsynchronized. So we name this one to be `Async` to avoid confusion.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "model": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122."
    }
  },
  "PredictLongRunning": {
    "accessPath": [
      "predictLongRunning"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "instances",
      "parameters",
      "labels"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1beta/models/{model}:predictLongRunning",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "model"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv"
    ],
    "description": "Deprecated: Same as Predict but returns an LRO. Use the Interactions API\ninstead.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "model": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122."
    }
  },
  "ListModels": {
    "accessPath": [
      "listModels"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1beta/models",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv",
      "pageSize",
      "pageToken"
    ],
    "description": "Lists the [`Model`s](https://aistudio.google.com/docs/models)\navailable through the Gemini API.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "pageSize": "The maximum number of `Models` to return (per page).\n\nIf unspecified, 50 models will be returned per page.\nThis method returns at most 1000 models per page, even if you pass a larger\npage_size.",
      "pageToken": "A page token, received from a previous `ListModels` call.\n\nProvide the `page_token` returned by one request as an argument to the next\nrequest to retrieve the next page.\n\nWhen paginating, all other parameters provided to `ListModels` must match\nthe call that provided the page token."
    }
  },
  "BatchGenerateContent": {
    "accessPath": [
      "batchGenerateContent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "batch"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1beta/models/{model}:batchGenerateContent",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "model"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv"
    ],
    "description": "Enqueues a batch of `GenerateContent` requests for batch processing.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "model": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122."
    }
  },
  "GetDocument": {
    "accessPath": [
      "getDocument"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1beta/fileSearchStores/{fileSearchStore}/documents/{document}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "fileSearchStore",
      "document"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv"
    ],
    "description": "Gets information about a specific `Document`.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "fileSearchStore": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122.",
      "document": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122."
    }
  },
  "DeleteDocument": {
    "accessPath": [
      "deleteDocument"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1beta/fileSearchStores/{fileSearchStore}/documents/{document}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "fileSearchStore",
      "document"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv",
      "force"
    ],
    "description": "Deletes a `Document`.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "fileSearchStore": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122.",
      "document": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122.",
      "force": "Optional. If set to true, any `Chunk`s and objects related to this `Document` will\nalso be deleted.\n\nIf false (the default), a `FAILED_PRECONDITION` error will be returned if\n`Document` contains any `Chunk`s."
    }
  },
  "GenerateContent": {
    "accessPath": [
      "generateContent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "toolConfig",
      "safetySettings",
      "cachedContent",
      "generationConfig",
      "labels",
      "store",
      "model",
      "systemInstruction",
      "tools",
      "serviceTier",
      "cacheControl",
      "continuationToken",
      "contents"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1beta/models/{model}:generateContent",
    "pathConflictKeys": [
      "model"
    ],
    "pathParameterKeys": [
      "model"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv"
    ],
    "argumentNames": {
      "path:model": "pathModel"
    },
    "description": "Generates a model response given an input `GenerateContentRequest`.\nRefer to the [text generation\nguide](https://aistudio.google.com/docs/text-generation) for detailed\nusage information. Input capabilities differ between models, including\ntuned models. Refer to the [model\nguide](https://aistudio.google.com/docs/models) and [tuning\nguide](https://aistudio.google.com/docs/model-tuning) for details.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "model": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122."
    }
  },
  "UpdateGenerateContentBatch": {
    "accessPath": [
      "updateGenerateContentBatch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "model",
      "displayName",
      "priority",
      "inputConfig"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1beta/batches/{generateContentBatch}:updateGenerateContentBatch",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "generateContentBatch"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv",
      "updateMask"
    ],
    "description": "Updates a batch of GenerateContent requests for batch processing.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "generateContentBatch": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122.",
      "updateMask": "Optional. The list of fields to update."
    }
  },
  "Predict": {
    "accessPath": [
      "predict"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "labels",
      "parameters",
      "instances"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1beta/models/{model}:predict",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "model"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv"
    ],
    "description": "Deprecated: Performs a prediction request. Use\n`GenerativeService.GenerateContent` instead.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "model": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122."
    }
  },
  "getFileSearchStoreOperation": {
    "accessPath": [
      "getFileSearchStoreOperation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1beta/fileSearchStores/{fileSearchStore}/operations/{operation}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "fileSearchStore",
      "operation"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv"
    ],
    "description": "Gets the latest state of a long-running operation.  Clients can use this\nmethod to poll the operation result at intervals as recommended by the API\nservice.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "fileSearchStore": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122.",
      "operation": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122."
    }
  },
  "cancelBatch": {
    "accessPath": [
      "cancelBatch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1beta/batches/{generateContentBatch}:cancel",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "generateContentBatch"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv"
    ],
    "description": "Starts asynchronous cancellation on a long-running operation.  The server\nmakes a best effort to cancel the operation, but success is not\nguaranteed.  If the server doesn't support this method, it returns\n`google.rpc.Code.UNIMPLEMENTED`.  Clients can use\nOperations.GetOperation or\nother methods to check whether the cancellation succeeded or whether the\noperation completed despite cancellation. On successful cancellation,\nthe operation is not deleted; instead, it becomes an operation with\nan Operation.error value with a google.rpc.Status.code of `1`,\ncorresponding to `Code.CANCELLED`.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "generateContentBatch": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122."
    }
  },
  "GetFile": {
    "accessPath": [
      "getFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1beta/files/{file}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "file"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv"
    ],
    "description": "Gets the metadata for the given `File`.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "file": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122."
    }
  },
  "DeleteFile": {
    "accessPath": [
      "deleteFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1beta/files/{file}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "file"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv"
    ],
    "description": "Deletes the `File`.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "file": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122."
    }
  },
  "ImportFile": {
    "accessPath": [
      "importFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "customMetadata",
      "chunkingConfig",
      "fileName"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1beta/fileSearchStores/{fileSearchStore}:importFile",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "fileSearchStore"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv"
    ],
    "description": "Imports a `File` from File Service to a `FileSearchStore`.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "fileSearchStore": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122."
    }
  },
  "listModelOperations": {
    "accessPath": [
      "listModelOperations"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1beta/models/{model}/operations",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "model"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv",
      "filter",
      "pageSize",
      "pageToken",
      "returnPartialSuccess"
    ],
    "description": "Lists operations that match the specified filter in the request. If the\nserver doesn't support this method, it returns `UNIMPLEMENTED`.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "model": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122.",
      "filter": "The standard list filter.",
      "pageSize": "The standard list page size.",
      "pageToken": "The standard list page token.",
      "returnPartialSuccess": "When set to `true`, operations that are reachable are returned as normal,\nand those that are unreachable are returned in the\nListOperationsResponse.unreachable\nfield.\n\nThis can only be `true` when reading across collections. For example, when\n`parent` is set to `\"projects/example/locations/-\"`.\n\nThis field is not supported by default and will result in an\n`UNIMPLEMENTED` error if set unless explicitly documented otherwise in\nservice or product specific documentation."
    }
  },
  "getModelOperation": {
    "accessPath": [
      "getModelOperation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1beta/models/{model}/operations/{operation}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "model",
      "operation"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv"
    ],
    "description": "Gets the latest state of a long-running operation.  Clients can use this\nmethod to poll the operation result at intervals as recommended by the API\nservice.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "model": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122.",
      "operation": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122."
    }
  },
  "GetModel": {
    "accessPath": [
      "getModel"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1beta/models/{model}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "model"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv"
    ],
    "description": "Gets information about a specific `Model` such as its version number, token\nlimits,\n[parameters](https://aistudio.google.com/docs/prompting-strategies#model-parameters)\nand other metadata. Refer to the [Gemini models\nguide](https://aistudio.google.com/docs/models) for detailed\nmodel information.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "model": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122."
    }
  },
  "getBatch": {
    "accessPath": [
      "getBatch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1beta/batches/{generateContentBatch}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "generateContentBatch"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv"
    ],
    "description": "Gets the latest state of a long-running operation.  Clients can use this\nmethod to poll the operation result at intervals as recommended by the API\nservice.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "generateContentBatch": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122."
    }
  },
  "deleteBatch": {
    "accessPath": [
      "deleteBatch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1beta/batches/{generateContentBatch}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "generateContentBatch"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv"
    ],
    "description": "Deletes a long-running operation. This method indicates that the client is\nno longer interested in the operation result. It does not cancel the\noperation. If the server doesn't support this method, it returns\n`google.rpc.Code.UNIMPLEMENTED`.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "generateContentBatch": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122."
    }
  },
  "DownloadFile": {
    "accessPath": [
      "downloadFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1beta/files/{file}:download",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "file"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv"
    ],
    "description": "Download the `File`.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "file": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122."
    }
  },
  "ListFileSearchStores": {
    "accessPath": [
      "listFileSearchStores"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1beta/fileSearchStores",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv",
      "pageSize",
      "pageToken"
    ],
    "description": "Lists all `FileSearchStores` owned by the user.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "pageSize": "Optional. The maximum number of `FileSearchStores` to return (per page).\nThe service may return fewer `FileSearchStores`.\n\nIf unspecified, at most 10 `FileSearchStores` will be returned.\nThe maximum size limit is 20 `FileSearchStores` per page.",
      "pageToken": "Optional. A page token, received from a previous `ListFileSearchStores` call.\n\nProvide the `next_page_token` returned in the response as an argument to\nthe next request to retrieve the next page.\n\nWhen paginating, all other parameters provided to `ListFileSearchStores`\nmust match the call that provided the page token."
    }
  },
  "CreateFileSearchStore": {
    "accessPath": [
      "createFileSearchStore"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "embeddingModel",
      "displayName"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1beta/fileSearchStores",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv"
    ],
    "description": "Creates an empty `FileSearchStore`.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format."
    }
  },
  "GetFileSearchStore": {
    "accessPath": [
      "getFileSearchStore"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1beta/fileSearchStores/{fileSearchStore}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "fileSearchStore"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv"
    ],
    "description": "Gets information about a specific `FileSearchStore`.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "fileSearchStore": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122."
    }
  },
  "DeleteFileSearchStore": {
    "accessPath": [
      "deleteFileSearchStore"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v1beta/fileSearchStores/{fileSearchStore}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "fileSearchStore"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv",
      "force"
    ],
    "description": "Deletes a `FileSearchStore`.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "fileSearchStore": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122.",
      "force": "Optional. If set to true, any `Document`s and objects related to this\n`FileSearchStore` will also be deleted.\n\nIf false (the default), a `FAILED_PRECONDITION` error will be returned if\n`FileSearchStore` contains any `Document`s."
    }
  },
  "StreamGenerateContent": {
    "accessPath": [
      "streamGenerateContent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "toolConfig",
      "safetySettings",
      "cachedContent",
      "generationConfig",
      "labels",
      "store",
      "model",
      "systemInstruction",
      "tools",
      "serviceTier",
      "cacheControl",
      "continuationToken",
      "contents"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1beta/models/{model}:streamGenerateContent",
    "pathConflictKeys": [
      "model"
    ],
    "pathParameterKeys": [
      "model"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv"
    ],
    "argumentNames": {
      "path:model": "pathModel"
    },
    "description": "Generates a [streamed\nresponse](https://aistudio.google.com/docs/text-generation#streaming-responses)\nfrom the model given an input `GenerateContentRequest`.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "model": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122."
    }
  },
  "ListCachedContents": {
    "accessPath": [
      "listCachedContents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1beta/cachedContents",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv",
      "pageSize",
      "pageToken"
    ],
    "description": "Lists CachedContents.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "pageSize": "Optional. The maximum number of cached contents to return. The service may return\nfewer than this value.\nIf unspecified, some default (under maximum) number of items will be\nreturned.\nThe maximum value is 1000; values above 1000 will be coerced to 1000.",
      "pageToken": "Optional. A page token, received from a previous `ListCachedContents` call.\nProvide this to retrieve the subsequent page.\n\nWhen paginating, all other parameters provided to `ListCachedContents` must\nmatch the call that provided the page token."
    }
  },
  "CreateCachedContent": {
    "accessPath": [
      "createCachedContent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "model",
      "contents",
      "systemInstruction",
      "tools",
      "expireTime",
      "toolConfig",
      "displayName",
      "ttl"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v1beta/cachedContents",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv"
    ],
    "description": "Creates CachedContent resource.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format."
    }
  },
  "UpdateEmbedContentBatch": {
    "accessPath": [
      "updateEmbedContentBatch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "displayName",
      "inputConfig",
      "priority",
      "model"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v1beta/batches/{generateContentBatch}:updateEmbedContentBatch",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "generateContentBatch"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv",
      "updateMask"
    ],
    "description": "Updates a batch of EmbedContent requests for batch processing.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "generateContentBatch": "Resource ID segment making up resource `name`. It identifies the resource within its parent collection as described in https://google.aip.dev/122.",
      "updateMask": "Optional. The list of fields to update."
    }
  },
  "DownloadMedia": {
    "accessPath": [
      "downloadMedia"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1beta/fileSearchStores/{fileSearchStoresId}/media/{mediaId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "fileSearchStoresId",
      "mediaId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "$alt",
      "$callback",
      "$prettyPrint",
      "$.xgafv"
    ],
    "description": "Downloads media from a `FileSearchStore`.",
    "parameterDescriptions": {
      "$alt": "Data format for response.",
      "$callback": "JSONP",
      "$prettyPrint": "Returns response with indentations and line breaks.",
      "$.xgafv": "V1 error format.",
      "fileSearchStoresId": "Part of `name`. Required. The resource name of the media to download.\nExample: `fileSearchStores/abc-123/media/blob123`",
      "mediaId": "Part of `name`. See documentation of `fileSearchStoresId`."
    }
  }
} satisfies ToolRuntimeMetadataMap;
