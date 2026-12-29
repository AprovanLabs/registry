import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "comments_get": {
    "accessPath": [
      "commentsGet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/public/comments",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page",
      "limit",
      "objectType",
      "objectId",
      "authorUserId"
    ],
    "description": "Get all comments",
    "parameterDescriptions": {
      "page": "Page number, starts at 1.",
      "limit": "Limit of items per page. If you encounter api issues due to too large page sizes, try to reduce the limit",
      "objectType": "Filter comments by object type (trace, observation, session, prompt).",
      "objectId": "Filter comments by object id. If objectType is not provided, an error will be thrown.",
      "authorUserId": "Filter comments by author user id."
    }
  },
  "comments_create": {
    "accessPath": [
      "commentsCreate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "projectId",
      "objectType",
      "objectId",
      "content",
      "authorUserId"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/public/comments",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a comment. Comments may be attached to different object types (trace, observation, session, prompt)."
  },
  "comments_get-by-id": {
    "accessPath": [
      "commentsGetById"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/public/comments/{commentId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "commentId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a comment by id",
    "parameterDescriptions": {
      "commentId": "The unique langfuse identifier of a comment"
    }
  },
  "datasetItems_list": {
    "accessPath": [
      "datasetItemsList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/public/dataset-items",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "datasetName",
      "sourceTraceId",
      "sourceObservationId",
      "version",
      "page",
      "limit"
    ],
    "description": "Get dataset items. Optionally specify a version to get the items as they existed at that point in time.\nNote: If version parameter is provided, datasetName must also be provided.",
    "parameterDescriptions": {
      "version": "ISO 8601 timestamp (RFC 3339, Section 5.6) in UTC (e.g., \"2026-01-21T14:35:42Z\").\nIf provided, returns state of dataset at this timestamp.\nIf not provided, returns the latest version. Requires datasetName to be specified.",
      "page": "page number, starts at 1",
      "limit": "limit of items per page"
    }
  },
  "datasetItems_create": {
    "accessPath": [
      "datasetItemsCreate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "datasetName",
      "input",
      "expectedOutput",
      "metadata",
      "sourceTraceId",
      "sourceObservationId",
      "id",
      "status"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/public/dataset-items",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a dataset item"
  },
  "datasetItems_get": {
    "accessPath": [
      "datasetItemsGet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/public/dataset-items/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a dataset item"
  },
  "datasetItems_delete": {
    "accessPath": [
      "datasetItemsDelete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/public/dataset-items/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a dataset item and all its run items. This action is irreversible."
  },
  "datasets_list": {
    "accessPath": [
      "datasetsList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/public/v2/datasets",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page",
      "limit"
    ],
    "description": "Get all datasets",
    "parameterDescriptions": {
      "page": "page number, starts at 1",
      "limit": "limit of items per page"
    }
  },
  "datasets_create": {
    "accessPath": [
      "datasetsCreate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "description",
      "metadata",
      "inputSchema",
      "expectedOutputSchema"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/public/v2/datasets",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a dataset"
  },
  "datasets_get": {
    "accessPath": [
      "datasetsGet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/public/v2/datasets/{datasetName}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "datasetName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a dataset"
  },
  "media_get": {
    "accessPath": [
      "mediaGet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/public/media/{mediaId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "mediaId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a media record",
    "parameterDescriptions": {
      "mediaId": "The unique langfuse identifier of a media record"
    }
  },
  "media_patch": {
    "accessPath": [
      "mediaPatch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "uploadedAt",
      "uploadHttpStatus",
      "uploadHttpError",
      "uploadTimeMs"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/public/media/{mediaId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "mediaId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Patch a media record",
    "parameterDescriptions": {
      "mediaId": "The unique langfuse identifier of a media record"
    }
  },
  "media_getUploadUrl": {
    "accessPath": [
      "mediaGetUploadUrl"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "traceId",
      "observationId",
      "datasetId",
      "datasetItemId",
      "contentType",
      "contentLength",
      "sha256Hash",
      "field"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/public/media",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a presigned upload URL for a media record"
  },
  "metrics_metrics": {
    "accessPath": [
      "metricsMetrics"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/public/v2/metrics",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "query"
    ],
    "description": "Get metrics from the Langfuse project using a query object. V2 endpoint with optimized performance.\n\nTogether with OpenTelemetry ingestion and Observations API v2, this is the only real-time read path. Other public API endpoints can delay data by about 10 minutes.\n\n## V2 Differences\n- Supports `observations`, `scores-numeric`, `scores-boolean`, `scores-categorical`, and `billable-units` views only (traces view not supported)\n- Direct access to tags and release fields on observations\n- Semantic-root filtering and grouping through the v2-only `isRootObservation` dimension\n- Backwards-compatible: traceName, traceRelease, traceVersion dimensions are still available on observations view\n- High cardinality dimensions are not supported and will return a 400 error (see below)\n\nFor more details, see the [Metrics API documentation](https://langfuse.com/docs/metrics/features/metrics-api).\n\n## Available Views\n\n### observations\nQuery observation-level data (spans, generations, events).\n\n**Dimensions:**\n- `environment` - Deployment environment (e.g., production, staging)\n- `type` - Type of observation (SPAN, GENERATION, EVENT)\n- `name` - Name of the observation\n- `level` - Logging level of the observation\n- `version` - Version of the observation\n- `tags` - User-defined tags\n- `release` - Release version\n- `traceName` - Name of the parent trace (backwards-compatible)\n- `traceRelease` - Release version of the parent trace (backwards-compatible, maps to release)\n- `traceVersion` - Version of the parent trace (backwards-compatible, maps to version)\n- `providedModelName` - Name of the model used\n- `promptName` - Name of the prompt used\n- `promptVersion` - Version of the prompt used\n- `isRootObservation` - Boolean semantic-root status. `true` includes physical roots and app roots whose SDK parent is external (so `parentObservationId` may be non-null).\n- `startTimeMonth` - Month of start_time in YYYY-MM format\n\n**Measures:**\n- `count` - Total number of observations\n- `latency` - Observation latency (milliseconds)\n- `streamingLatency` - Generation latency from completion start to end (milliseconds)\n- `inputTokens` - Sum of input tokens consumed\n- `outputTokens` - Sum of output tokens produced\n- `totalTokens` - Sum of all tokens consumed\n- `inputTokensPerSecond` - Input tokens per second (start to end)\n- `outputTokensPerSecond` - Output tokens per second (first token to end)\n- `tokensPerSecond` - Total tokens (input + output) per second (start to end)\n- `inputCost` - Input cost (USD)\n- `outputCost` - Output cost (USD)\n- `totalCost` - Total cost (USD)\n- `timeToFirstToken` - Time to first token (milliseconds)\n- `countScores` - Number of scores attached to the observation\n\n### scores-numeric\nQuery numeric and boolean score data.\n\n**Dimensions:**\n- `environment` - Deployment environment\n- `name` - Name of the score (e.g., accuracy, toxicity)\n- `source` - Origin of the score (API, ANNOTATION, EVAL)\n- `dataType` - Data type (NUMERIC, BOOLEAN)\n- `configId` - Identifier of the score config\n- `timestampMonth` - Month in YYYY-MM format\n- `timestampDay` - Day in YYYY-MM-DD format\n- `value` - Numeric value of the score\n- `traceName` - Name of the parent trace\n- `tags` - Tags\n- `traceRelease` - Release version\n- `traceVersion` - Version\n- `observationName` - Name of the associated observation\n- `observationModelName` - Model name of the associated observation\n- `observationPromptName` - Prompt name of the associated observation\n- `observationPromptVersion` - Prompt version of the associated observation\n\n**Trace dimensions** (`traceName`, `tags`, `userId`, `traceRelease`, `traceVersion`) describe the score's whole trace, across all of its observations in the query time range:\n- `tags` is the union of the tags on every observation of the trace. `traceName`, `userId`, `traceRelease` and `traceVersion` take the most recent non-empty value.\n- A `tags` filter matches if any observation of the trace carries the tag; `none of` matches only when no observation does.\n- Filters on the other trace dimensions compare the trace-level value; `is null` matches when no observation has a value.\n- Filters and groupings read the same trace-level values, so they agree within one query.\n\n**Measures:**\n- `count` - Total number of scores\n- `value` - Score value (for aggregations)\n\n### scores-boolean\nQuery boolean score data. It has the same score and parent trace/observation dimensions as scores-numeric, plus:\n\n**Dimensions:**\n- `booleanValue` - Boolean value for true/false grouping and filtering\n\n**Measures:**\n- `count` - Total number of boolean scores\n- `value` - Numeric 0/1 score value; `avg` returns the true-rate\n\n### scores-categorical\nQuery categorical score data. Same dimensions as scores-numeric except uses `stringValue` instead of `value`.\n\n**Measures:**\n- `count` - Total number of scores\n\n### billable-units\nQuery billable units (traces, observations, scores and topic facet summaries) from the billing ledger.\nUnits are counted by ingestion time (`ingested_at`), and deleting data or data retention does not lower them.\nEach unit counts once per time bucket it appears in, so long-running traces that receive data in several buckets count in each.\nInvoices instead count a unit once unless it was already ingested in the previous 24 hours, so totals can differ slightly from invoiced usage.\nThe ledger is not backfilled: there is no usage before it started recording.\n\n**Dimensions:**\n- `unitType` - Kind of unit: `trace`, `observation`, `score` or `topic_facet_summary`\n- `environment` - Environment the unit was ingested into\n\n**Measures:**\n- `count` - Distinct billable units. `count` and `uniq` aggregations return the same value.\n\nFilters are limited to `unitType`, `environment` and `ingested_at`.\n\n## High Cardinality Dimensions\nThe following dimensions cannot be used as grouping dimensions in v2 metrics API as they can cause performance issues.\nUse them in filters instead.\n\n**observations view:**\n- `id` - Use traceId filter to narrow down results\n- `traceId` - Use traceId filter instead\n- `userId` - Use userId filter instead\n- `sessionId` - Use sessionId filter instead\n- `parentObservationId` - Use parentObservationId filter instead\n\n**scores-numeric / scores-boolean / scores-categorical views:**\n- `id` - Use specific filters to narrow down results\n- `traceId` - Use traceId filter instead\n- `userId` - Use userId filter instead\n- `sessionId` - Use sessionId filter instead\n- `observationId` - Use observationId filter instead\n\n## Aggregations\nAvailable aggregation functions: `sum`, `avg`, `count`, `max`, `min`, `p50`, `p75`, `p90`, `p95`, `p99`, `histogram`\n\n## Time Granularities\nAvailable granularities for timeDimension: `auto`, `minute`, `hour`, `day`, `week`, `month`\n- `auto` bins the data into approximately 50 buckets based on the time range",
    "parameterDescriptions": {
      "query": "JSON string containing the query parameters with the following structure:\n```json\n{\n  \"view\": string,           // Required. One of \"observations\", \"scores-numeric\", \"scores-boolean\", \"scores-categorical\", \"billable-units\"\n  \"dimensions\": [           // Optional. Default: []\n    {\n      \"field\": string       // Field to group by (see available dimensions above)\n    }\n  ],\n  \"metrics\": [              // Required. At least one metric must be provided\n    {\n      \"measure\": string,    // What to measure (see available measures above)\n      \"aggregation\": string // How to aggregate: \"sum\", \"avg\", \"count\", \"max\", \"min\", \"p50\", \"p75\", \"p90\", \"p95\", \"p99\", \"histogram\"\n    }\n  ],\n  \"filters\": [              // Optional. Default: []\n    {\n      \"column\": string,     // Column to filter on (any dimension field, or \"metadata\" for keyed metadata filters, which take stringObject or numberObject filters; the billable-units view has no metadata)\n      \"operator\": string,   // Operator based on type:\n                            // - datetime: \">\", \"<\", \">=\", \"<=\"\n                            // - string: \"=\", \"contains\", \"does not contain\", \"starts with\", \"ends with\"\n                            // - stringOptions: \"any of\", \"none of\"\n                            // - arrayOptions: \"any of\", \"none of\", \"all of\"\n                            // - number: \"=\", \">\", \"<\", \">=\", \"<=\"\n                            // - stringObject/numberObject: same as string/number with required \"key\"\n                            // - boolean: \"=\", \"<>\"\n                            // - null: \"is null\", \"is not null\"\n      \"value\": any,         // Value to compare against\n      \"type\": string,       // Data type: \"datetime\", \"string\", \"number\", \"stringOptions\", \"categoryOptions\", \"arrayOptions\", \"stringObject\", \"numberObject\", \"boolean\", \"null\"\n      \"key\": string         // Required only for stringObject/numberObject types (e.g., metadata filtering)\n    }\n  ],\n  \"timeDimension\": {        // Optional. Default: null. If provided, results will be grouped by time\n    \"granularity\": string   // One of \"auto\", \"minute\", \"hour\", \"day\", \"week\", \"month\"\n  },\n  \"fromTimestamp\": string,  // Required. ISO datetime string for start of time range\n  \"toTimestamp\": string,    // Required. ISO datetime string for end of time range (must be after fromTimestamp)\n  \"orderBy\": [              // Optional. Default: null\n    {\n      \"field\": string,      // Field to order by (dimension or metric alias)\n      \"direction\": string   // \"asc\" or \"desc\"\n    }\n  ],\n  \"config\": {               // Optional. Query-specific configuration\n    \"bins\": number,         // Optional. Number of bins for histogram aggregation (1-100), default: 10\n    \"row_limit\": number     // Optional. Maximum number of rows to return (1-1000), default: 100\n  }\n}\n```\n\nFor example, to count semantic roots (including app roots with a non-null external parent), use a boolean filter:\n```json\n{\n  \"view\": \"observations\",\n  \"metrics\": [{\"measure\": \"count\", \"aggregation\": \"count\"}],\n  \"filters\": [{\"column\": \"isRootObservation\", \"operator\": \"=\", \"value\": true, \"type\": \"boolean\"}],\n  \"fromTimestamp\": \"2025-01-01T00:00:00.000Z\",\n  \"toTimestamp\": \"2025-02-01T00:00:00.000Z\"\n}\n```"
    }
  },
  "models_list": {
    "accessPath": [
      "modelsList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/public/models",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page",
      "limit",
      "scope"
    ],
    "description": "Get all models",
    "parameterDescriptions": {
      "page": "page number, starts at 1",
      "limit": "limit of items per page",
      "scope": "Filter models by scope (`PROJECT`, `ORGANIZATION`, or `LANGFUSE`). Returns all visible scopes when omitted."
    }
  },
  "models_create": {
    "accessPath": [
      "modelsCreate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "modelName",
      "matchPattern",
      "startDate",
      "unit",
      "inputPrice",
      "outputPrice",
      "totalPrice",
      "pricingTiers",
      "tokenizerId",
      "tokenizerConfig"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/public/models",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a model"
  },
  "models_get": {
    "accessPath": [
      "modelsGet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/public/models/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a model"
  },
  "models_upsert": {
    "accessPath": [
      "modelsUpsert"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "modelName",
      "matchPattern",
      "startDate",
      "unit",
      "inputPrice",
      "outputPrice",
      "totalPrice",
      "pricingTiers",
      "tokenizerId",
      "tokenizerConfig"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/public/models/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create or replace a project-owned model using its id. Organization and built-in models cannot be modified; targeting an organization model returns 403."
  },
  "models_delete": {
    "accessPath": [
      "modelsDelete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/public/models/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a project-owned model. Cannot delete organization models (returns 403) or models managed by Langfuse. You can create your own definition with the same modelName to override the definition though."
  },
  "observations_getMany": {
    "accessPath": [
      "observationsGetMany"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/public/v2/observations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "fields",
      "expandMetadata",
      "limit",
      "cursor",
      "parseIoAsJson",
      "name",
      "userId",
      "sessionId",
      "type",
      "traceId",
      "level",
      "parentObservationId",
      "isRootObservation",
      "environment",
      "fromStartTime",
      "toStartTime",
      "version",
      "filter"
    ],
    "description": "Get a list of observations with cursor-based pagination and flexible field selection.\n\nTogether with OpenTelemetry ingestion and Metrics API v2, this is the only real-time read path. Other public API endpoints can delay data by about 10 minutes.\n\n## Cursor-based Pagination\nThis endpoint uses cursor-based pagination for efficient traversal of large datasets.\nThe cursor is returned in the response metadata and should be passed in subsequent requests\nto retrieve the next page of results. The `limit` parameter is a maximum: a page may contain\nfewer items than the requested limit, including zero items, while `meta.cursor` is present.\nContinue requesting pages until `meta.cursor` is absent.\nRequests without a lower start-time bound may search only from January 1, 2020.\n\n## Field Selection\nUse the `fields` parameter to control which observation fields are returned:\n- `core` - Always included: id, traceId, startTime, endTime, projectId, parentObservationId, type\n- `basic` - name, level, statusMessage, version, environment, bookmarked, public, userId, sessionId, isRootObservation\n- `time` - completionStartTime, createdAt, updatedAt\n- `io` - input, output\n- `metadata` - metadata (truncated to 200 chars by default, use `expandMetadata` to get full values)\n- `model` - model, internalModelId, modelParameters\n- `usage` - usageDetails, costDetails, totalCost, usagePricingTierName\n- `prompt` - promptId, promptName, promptVersion\n- `metrics` - latency, timeToFirstToken\n- `trace_context` - tags, release, traceName\n\nIf not specified, `core` and `basic` field groups are returned.\n\n## Filters\nMultiple filtering options are available via query parameters or the structured `filter` parameter.\nA condition in the `filter` parameter replaces the query parameter for the same field. Query parameters for other fields still apply. A `startTime` condition replaces both `fromStartTime` and `toStartTime`.",
    "parameterDescriptions": {
      "fields": "Comma-separated list of field groups to include in the response.\nAvailable groups: core, basic, time, io, metadata, model, usage, prompt, metrics, trace_context.\nIf not specified, `core` and `basic` field groups are returned.\nExample: \"basic,usage,model\"",
      "expandMetadata": "Comma-separated list of metadata keys to return non-truncated.\nBy default, metadata values over 200 characters are truncated.\nUse this parameter to retrieve full values for specific keys.\nExample: \"key1,key2\"",
      "limit": "Maximum number of items to return per page. A page may contain fewer items, including zero items, while meta.cursor is present. Maximum 1000, default 50.",
      "cursor": "Base64-encoded cursor for pagination. Use the cursor from the previous response to get the next page.",
      "parseIoAsJson": "**Deprecated.** Setting this to `true` will return a 400 error.\nInput/output fields are always returned as raw strings.\nRemove this parameter or set it to `false`.",
      "sessionId": "Filter by session ID.",
      "type": "Filter by observation type (e.g., \"GENERATION\", \"SPAN\", \"EVENT\", \"AGENT\", \"TOOL\", \"CHAIN\", \"RETRIEVER\", \"EVALUATOR\", \"EMBEDDING\", \"GUARDRAIL\")",
      "level": "Optional filter for observations with a specific level (e.g. \"DEBUG\", \"DEFAULT\", \"WARNING\", \"ERROR\").",
      "parentObservationId": "Filter by the physical parent observation ID.\nAn empty value matches only observations without a physical parent. Use `isRootObservation` to include observations marked as app roots by the SDK, which may retain a non-null `parentObservationId`.",
      "isRootObservation": "Filter by whether an observation is a logical root.\nRoot observations include observations without a physical parent and observations marked as app roots by the SDK.\nAn app-root observation may have `isRootObservation=true` and a non-null `parentObservationId`.",
      "environment": "Optional filter for observations where the environment is one of the provided values.",
      "fromStartTime": "Retrieve only observations with a start_time on or after this datetime (ISO 8601).",
      "toStartTime": "Retrieve only observations with a start_time before this datetime (ISO 8601).",
      "version": "Optional filter to only include observations with a certain version.",
      "filter": "JSON string containing an array of filter conditions. A condition on the same field as a query parameter filter (userId, name, type, level, environment, fromStartTime, ...) replaces that parameter. Query parameters for other fields still apply. A `startTime` condition replaces both `fromStartTime` and `toStartTime`.\n\n## Filter Structure\nEach filter condition has the following structure:\n```json\n[\n  {\n    \"type\": string,           // Required. One of: \"datetime\", \"string\", \"number\", \"stringOptions\", \"arrayOptions\", \"stringObject\", \"numberObject\", \"boolean\", \"null\"\n    \"column\": string,         // Required. Column to filter on (see available columns below)\n    \"operator\": string,       // Required. Operator based on type:\n                              // - datetime: \">\", \"<\", \">=\", \"<=\"\n                              // - string: \"=\", \"contains\", \"does not contain\", \"starts with\", \"ends with\", \"is not empty\", \"matches\" (input/output only)\n                              // - stringOptions: \"any of\", \"none of\" (works on any string column except input/output)\n                              // - arrayOptions: \"any of\", \"none of\", \"all of\"\n                              // - number: \"=\", \">\", \"<\", \">=\", \"<=\"\n                              // - stringObject: \"=\", \"contains\", \"does not contain\", \"starts with\", \"ends with\", \"matches\", \"is set\", \"is not set\"\n                              // - numberObject: \"=\", \">\", \"<\", \">=\", \"<=\" (metadata only)\n                              // - boolean: \"=\", \"<>\"\n                              // - null: \"is null\", \"is not null\"\n    \"value\": any,             // Required. Type depends on filter type: ISO 8601 string for datetime, JSON number for number and numberObject (not a numeric string), array of strings for stringOptions/arrayOptions, boolean for boolean, and \"\" (empty string) for null\n    \"key\": string             // Required only for stringObject and numberObject (the metadata key to filter on)\n  }\n]\n```\n\n## Available Columns\n\n### Core Observation Fields\n- `id` (string) - Observation ID\n- `type` (string) - Observation type (SPAN, GENERATION, EVENT)\n- `name` (string) - Observation name\n- `traceId` (string) - Associated trace ID\n- `startTime` (datetime) - Observation start time\n- `endTime` (datetime) - Observation end time\n- `environment` (string) - Environment tag\n- `level` (string) - Log level (DEBUG, DEFAULT, WARNING, ERROR)\n- `statusMessage` (string) - Status message\n- `version` (string) - Version tag\n- `userId` (string) - User ID\n- `sessionId` (string) - Session ID\n- `isRootObservation` (boolean) - Whether the observation is a logical root. Observations marked as app roots by the SDK may retain a non-null parentObservationId.\n\n### Trace-Related Fields\n- `traceName` (string) - Name of the parent trace\n- `traceTags` (arrayOptions) - Tags from the parent trace\n- `tags` (arrayOptions) - Alias for traceTags\n\n### Performance Metrics\n- `latency` (number) - Latency in seconds (calculated: end_time - start_time)\n- `timeToFirstToken` (number) - Time to first token in seconds\n- `tokensPerSecond` (number) - Output tokens per second\n\n### Token Usage\n- `inputTokens` (number) - Number of input tokens\n- `outputTokens` (number) - Number of output tokens\n- `totalTokens` (number) - Total tokens (alias: `tokens`)\n\n### Cost Metrics\n- `inputCost` (number) - Input cost in USD\n- `outputCost` (number) - Output cost in USD\n- `totalCost` (number) - Total cost in USD\n\n### Model Information\n- `model` (string) - Provided model name (alias: `providedModelName`)\n- `promptName` (string) - Associated prompt name\n- `promptVersion` (number) - Associated prompt version\n\n### Structured Data\n- `input` (string) - Observation input. Supports accelerated indexed literal search with the `matches` operator.\n- `output` (string) - Observation output. Supports accelerated indexed literal search with the `matches` operator.\n- `metadata` (stringObject or numberObject) - Value at the metadata `key`, stored as a string. stringObject compares it as text, so numbers and booleans match by their string form (`\"value\": \"42\"`, `\"value\": \"true\"`). numberObject compares it as a number (`\"operator\": \">\", \"value\": 20` matches `\"20.5\"` and `\"21\"`); non-numeric values never match.\n\nThe `matches` operator is only supported for `input`, `output`, and stringObject `metadata` filters. It performs indexed literal search with token-boundary pruning using the events table text indexes. Case sensitivity differs by target: `input` and `output` matches are case-insensitive, while metadata value matches are case-sensitive. Unlike SQL `LIKE`, `%` and `_` are treated as literal characters. Use `contains` for legacy substring semantics where the API allows it. Any v2 `input` or `output` filter must be accompanied by at least one `=` or `matches` filter on `input` or `output`; standalone `contains`, `starts with`, `ends with`, and `does not contain` filters on these columns are rejected.\n\n## Filter Examples\n```json\n[\n  {\n    \"type\": \"string\",\n    \"column\": \"type\",\n    \"operator\": \"=\",\n    \"value\": \"GENERATION\"\n  },\n  {\n    \"type\": \"number\",\n    \"column\": \"latency\",\n    \"operator\": \">=\",\n    \"value\": 2.5\n  },\n  {\n    \"type\": \"stringObject\",\n    \"column\": \"metadata\",\n    \"key\": \"environment\",\n    \"operator\": \"=\",\n    \"value\": \"production\"\n  },\n  {\n    \"type\": \"string\",\n    \"column\": \"output\",\n    \"operator\": \"matches\",\n    \"value\": \"needle\"\n  },\n  {\n    \"type\": \"boolean\",\n    \"column\": \"isRootObservation\",\n    \"operator\": \"=\",\n    \"value\": true\n  }\n]\n```"
    }
  },
  "organizations_getProjectMemberships": {
    "accessPath": [
      "organizationsGetProjectMemberships"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/public/projects/{projectId}/memberships",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "projectId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get all memberships for a specific project (requires organization-scoped API key)"
  },
  "organizations_updateProjectMembership": {
    "accessPath": [
      "organizationsUpdateProjectMembership"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "userId",
      "role"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/public/projects/{projectId}/memberships",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "projectId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create or update a membership for a specific project (requires organization-scoped API key). The user must already be a member of the organization."
  },
  "organizations_deleteProjectMembership": {
    "accessPath": [
      "organizationsDeleteProjectMembership"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "userId"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/public/projects/{projectId}/memberships",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "projectId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a membership from a specific project (requires organization-scoped API key). The user must be a member of the organization."
  },
  "projects_get": {
    "accessPath": [
      "projectsGet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/public/projects",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Project associated with API key (requires project-scoped API key). You can use GET /api/public/organizations/projects to get all projects with an organization-scoped key."
  },
  "projects_create": {
    "accessPath": [
      "projectsCreate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "metadata",
      "retention"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/public/projects",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new project (requires organization-scoped API key)"
  },
  "projects_update": {
    "accessPath": [
      "projectsUpdate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "metadata",
      "retention"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/api/public/projects/{projectId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "projectId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a project by ID (requires organization-scoped API key)."
  },
  "projects_delete": {
    "accessPath": [
      "projectsDelete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/public/projects/{projectId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "projectId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a project by ID (requires organization-scoped API key). Project deletion is processed asynchronously. Deleting the AI Gateway ingestion project turns off the AI Gateway for the organization until another ingestion project is selected."
  },
  "projects_getApiKeys": {
    "accessPath": [
      "projectsGetApiKeys"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/public/projects/{projectId}/apiKeys",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "projectId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get all API keys for a project (requires organization-scoped API key)"
  },
  "projects_createApiKey": {
    "accessPath": [
      "projectsCreateApiKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "note",
      "expiresAt",
      "role",
      "publicKey",
      "secretKey"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/public/projects/{projectId}/apiKeys",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "projectId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new API key for a project (requires organization-scoped API key)"
  },
  "projects_deleteApiKey": {
    "accessPath": [
      "projectsDeleteApiKey"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/public/projects/{projectId}/apiKeys/{apiKeyId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "projectId",
      "apiKeyId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an API key for a project (requires organization-scoped API key)"
  },
  "promptVersion_update": {
    "accessPath": [
      "promptVersionUpdate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "newLabels",
      "removeLabels"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/public/v2/prompts/{name}/versions/{version}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "name",
      "version"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update labels for a specific prompt version",
    "parameterDescriptions": {
      "name": "The name of the prompt. If the prompt is in a folder (e.g., \"folder/subfolder/prompt-name\"), \nthe folder path must be URL encoded.",
      "version": "Version of the prompt to update"
    }
  },
  "prompts_get": {
    "accessPath": [
      "promptsGet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/public/v2/prompts/{promptName}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "promptName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "version",
      "label",
      "resolve"
    ],
    "description": "Get a prompt",
    "parameterDescriptions": {
      "promptName": "The name of the prompt. If the prompt is in a folder (e.g., \"folder/subfolder/prompt-name\"), \nthe folder path must be URL encoded.",
      "version": "Version of the prompt to be retrieved.",
      "label": "Label of the prompt to be retrieved. Defaults to \"production\" if no label or version is set.",
      "resolve": "Resolve prompt dependencies before returning the prompt. Defaults to `true`. Set to `false` to return the raw stored prompt with dependency tags intact. This bypasses prompt caching and is intended for debugging or one-off jobs, not production runtime fetches."
    }
  },
  "prompts_delete": {
    "accessPath": [
      "promptsDelete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/public/v2/prompts/{promptName}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "promptName"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "label",
      "version"
    ],
    "description": "Delete prompt versions. If neither version nor label is specified, all versions of the prompt are deleted.",
    "parameterDescriptions": {
      "promptName": "The name of the prompt",
      "label": "Optional label to filter deletion. If specified, deletes all prompt versions that have this label.",
      "version": "Optional version to filter deletion. If specified, deletes only this specific version of the prompt."
    }
  },
  "prompts_listV3": {
    "accessPath": [
      "promptsListV3"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/public/v3/prompts",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "name",
      "label",
      "tag",
      "version",
      "cursor",
      "limit",
      "fromUpdatedAt",
      "toUpdatedAt",
      "filter"
    ],
    "description": "Get a list of prompts with their latest version, production version and shared tags.",
    "parameterDescriptions": {
      "version": "Only include prompts that have this version number.",
      "cursor": "cursor from the previous response's meta.cursor, omit for the first page",
      "limit": "limit of items per page, between 1 and 100. Defaults to 10.",
      "fromUpdatedAt": "Optional filter to only include prompt versions created/updated on or after a certain datetime (ISO 8601)",
      "toUpdatedAt": "Optional filter to only include prompt versions created/updated before a certain datetime (ISO 8601)",
      "filter": "JSON string containing an array of filter conditions, combined with AND.\nWhen provided, this takes precedence over name, version,\nlabel, tag, fromUpdatedAt, and toUpdatedAt. An empty array applies no\nfilters. Project scoping and pagination always apply.\n\nEach condition requires `type`, `column`, `operator`, and `value`.\nSupported types and columns:\n- `string`: `id`, `name`, `type`. Operators: `=`, `contains`, `does not contain`, `starts with`, `ends with`, `is not empty`.\n- `stringOptions`: `id`, `name`, `type`. Operators: `any of`, `none of`. Value: non-empty string array.\n- `number`: `version`. Operators: `=`, `>`, `<`, `>=`, `<=`. Value: number.\n- `datetime`: `createdAt`, `updatedAt`. Operators: `>`, `<`, `>=`, `<=`. Value: ISO 8601 timestamp.\n- `arrayOptions`: `labels`, `tags`. Operators: `any of`, `all of`, `none of`. Value: non-empty string array.\n- `stringObject`: `config`. Requires an additional `key` field. Operators: `=`, `contains`, `does not contain`, `starts with`, `ends with`, `is set`, `is not set`. Value: string (use an empty string for key-presence operators).\n\nString equality is case-sensitive. String search operators use\ncase-insensitive SQL pattern matching: `%` matches any sequence and\n`_` matches a single character. A backslash escapes these characters;\nJSON-escape the backslash in the filter value. Asterisks are literal.\nFor config, an empty search value is treated as `is set`.\n\nFilters select prompts with at least one matching version. The\nreturned fields always describe each prompt's latest and production\nversion, whether or not those versions match.\n\nExample: [{\"type\":\"string\",\"column\":\"name\",\"operator\":\"starts with\",\"value\":\"tools/\"},{\"type\":\"string\",\"column\":\"name\",\"operator\":\"ends with\",\"value\":\"/description\"}]"
    }
  },
  "prompts_create": {
    "accessPath": [
      "promptsCreate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/public/v2/prompts",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a new version for the prompt with the given `name`"
  },
  "scoreConfigs_get": {
    "accessPath": [
      "scoreConfigsGet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/public/score-configs",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page",
      "limit"
    ],
    "description": "Get all score configs",
    "parameterDescriptions": {
      "page": "Page number, starts at 1.",
      "limit": "Limit of items per page. If you encounter api issues due to too large page sizes, try to reduce the limit"
    }
  },
  "scoreConfigs_create": {
    "accessPath": [
      "scoreConfigsCreate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "dataType",
      "categories",
      "minValue",
      "maxValue",
      "description"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/public/score-configs",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a score configuration (config). Score configs are used to define the structure of scores"
  },
  "scoreConfigs_get-by-id": {
    "accessPath": [
      "scoreConfigsGetById"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/public/score-configs/{configId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "configId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a score config",
    "parameterDescriptions": {
      "configId": "The unique langfuse identifier of a score config"
    }
  },
  "scoreConfigs_update": {
    "accessPath": [
      "scoreConfigsUpdate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "isArchived",
      "name",
      "categories",
      "minValue",
      "maxValue",
      "description"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/api/public/score-configs/{configId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "configId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a score config",
    "parameterDescriptions": {
      "configId": "The unique langfuse identifier of a score config"
    }
  },
  "scores_create": {
    "accessPath": [
      "scoresCreate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/public/scores",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create scores asynchronously from a list of scores. Returns 202 if all scores are accepted, or 207 with accepted/rejected counts and error messages. Do not automatically retry a 207 batch. The generated reference shows only 200; the endpoint returns 202 or 207."
  },
  "scores_delete": {
    "accessPath": [
      "scoresDelete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/public/scores/{scoreId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "scoreId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a score (supports both trace and session scores)",
    "parameterDescriptions": {
      "scoreId": "The unique langfuse identifier of a score"
    }
  },
  "scores_getMany": {
    "accessPath": [
      "scoresGetMany"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/public/v3/scores",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor",
      "fields",
      "id",
      "name",
      "source",
      "dataType",
      "environment",
      "configId",
      "queueId",
      "authorUserId",
      "value",
      "valueMin",
      "valueMax",
      "traceId",
      "sessionId",
      "observationId",
      "experimentId",
      "fromTimestamp",
      "toTimestamp"
    ],
    "description": "Get a list of scores with a polymorphic `value` field (v3).\n\nThe `value` field type depends on `dataType`:\n- `NUMERIC` → number\n- `BOOLEAN` → boolean\n- `CATEGORICAL`, `TEXT`, `CORRECTION` → string\n\nThe response always includes the core fields: id, projectId, name,\nvalue, dataType, source, timestamp, environment, createdAt, updatedAt.\n\nAdditional field groups can be requested via the `fields` parameter:\n- `details` — adds comment, configId, metadata\n- `subject` — adds the subject object describing the entity the score\n  is attached to: kind (trace, observation, session, or experiment),\n  id, and traceId for observation-level scores\n- `annotation` — adds authorUserId, queueId\n\nUnknown group names return HTTP 400.",
    "parameterDescriptions": {
      "limit": "Number of items per page. Maximum 100, default 50. Requests with a limit greater than 100 return HTTP 400.",
      "cursor": "URL-safe base64 (base64url) cursor for pagination. Use the cursor from the previous response to get the next page. Absent on the final page.",
      "fields": "Comma-separated field groups to include in addition to the always-returned core fields. Allowed: details, subject, annotation — see the endpoint description for the fields each group adds. Unknown names return HTTP 400.",
      "id": "Comma-separated list of score IDs to filter by (OR within, AND across filters).",
      "name": "Comma-separated list of score names to filter by.",
      "source": "Comma-separated list of score sources to filter by (e.g. API, ANNOTATION, EVAL). Case-insensitive — `api` and `API` are equivalent.",
      "dataType": "Comma-separated list of data types to filter by (NUMERIC, BOOLEAN, CATEGORICAL, TEXT, CORRECTION). Case-insensitive — `numeric` and `NUMERIC` are equivalent. Must be a single value when used with value, valueMin, or valueMax; otherwise the request returns HTTP 400. Must be NUMERIC when used with valueMin or valueMax.",
      "environment": "Comma-separated list of environments to filter by.",
      "configId": "Comma-separated list of score config IDs to filter by.",
      "queueId": "Comma-separated list of annotation queue IDs to filter by.",
      "authorUserId": "Comma-separated list of author user IDs to filter by.",
      "value": "Comma-separated list of exact values to filter by. Requires a single dataType from NUMERIC, BOOLEAN, or CATEGORICAL; any other dataType, multiple dataTypes, or omitting dataType returns HTTP 400. For BOOLEAN, each value must be \"true\" or \"false\"; for NUMERIC, each value must be a finite number. Otherwise the request returns HTTP 400.",
      "valueMin": "Inclusive lower bound on the numeric value. Requires dataType=NUMERIC as a single value; otherwise the request returns HTTP 400.",
      "valueMax": "Inclusive upper bound on the numeric value. Requires dataType=NUMERIC as a single value; otherwise the request returns HTTP 400.",
      "traceId": "Comma-separated list of trace IDs to filter by. Mutually exclusive with sessionId, experimentId. May be combined with observationId to scope the observation lookup to a specific trace.",
      "sessionId": "Comma-separated list of session IDs to filter by. Mutually exclusive with traceId, observationId, experimentId.",
      "observationId": "Comma-separated list of observation IDs to filter by. Requires traceId to be specified, because observation IDs are scoped to a trace. Mutually exclusive with sessionId, experimentId. Returns HTTP 400 when used without traceId.",
      "experimentId": "Comma-separated list of dataset run IDs (experiment IDs) to filter by. Mutually exclusive with traceId, sessionId, observationId.",
      "fromTimestamp": "Inclusive lower bound on the score timestamp.",
      "toTimestamp": "Exclusive upper bound on the score timestamp."
    }
  },
  "trace_delete": {
    "accessPath": [
      "traceDelete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/public/traces/{traceId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "traceId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a specific trace",
    "parameterDescriptions": {
      "traceId": "The unique langfuse identifier of the trace to delete"
    }
  },
  "trace_deleteMultiple": {
    "accessPath": [
      "traceDeleteMultiple"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "traceIds"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/api/public/traces",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete multiple traces"
  }
} satisfies ToolRuntimeMetadataMap;
