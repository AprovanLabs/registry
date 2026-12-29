import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "search": {
    "accessPath": [
      "search"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "includeDomains",
      "excludeDomains",
      "startPublishedDate",
      "endPublishedDate",
      "numResults",
      "moderation",
      "contents",
      "query",
      "additionalQueries",
      "type",
      "category",
      "userLocation",
      "compliance",
      "outputSchema",
      "objective",
      "userIdentifier",
      "systemPrompt",
      "decisions",
      "stream",
      "startCrawlDate",
      "endCrawlDate",
      "includeText",
      "excludeText",
      "context"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Search"
  },
  "getContents": {
    "accessPath": [
      "getContents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/contents",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Contents"
  },
  "answer": {
    "accessPath": [
      "answer"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "query",
      "stream",
      "text",
      "model",
      "systemPrompt",
      "userLocation",
      "outputSchema",
      "userIdentifier"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/answer",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Answer"
  },
  "listMonitors": {
    "accessPath": [
      "listMonitors"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/monitors",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "type",
      "status",
      "cursor",
      "limit",
      "name",
      "metadata"
    ],
    "encodings": {
      "query:metadata": {
        "style": "deepObject",
        "explode": true
      }
    },
    "description": "List monitors",
    "parameterDescriptions": {
      "type": "Defaults to search monitors. Pass url for URL monitors or all for both.",
      "metadata": "Filter monitors by metadata key-value pairs (exact match, AND semantics). Use bracket notation: `metadata[key]=value`."
    }
  },
  "createMonitor": {
    "accessPath": [
      "createMonitor"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/monitors",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a monitor"
  },
  "batchMonitors": {
    "accessPath": [
      "batchMonitors"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "action",
      "filter",
      "dry_run",
      "limit"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/monitors/batch",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Batch action on monitors"
  },
  "getMonitor": {
    "accessPath": [
      "getMonitor"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/monitors/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a monitor",
    "parameterDescriptions": {
      "id": "The monitor ID"
    }
  },
  "updateMonitor": {
    "accessPath": [
      "updateMonitor"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/monitors/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a monitor",
    "parameterDescriptions": {
      "id": "The monitor ID"
    }
  },
  "deleteMonitor": {
    "accessPath": [
      "deleteMonitor"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/monitors/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a monitor",
    "parameterDescriptions": {
      "id": "The monitor ID"
    }
  },
  "triggerMonitor": {
    "accessPath": [
      "triggerMonitor"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/monitors/{id}/trigger",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Trigger a monitor",
    "parameterDescriptions": {
      "id": "The monitor ID"
    }
  },
  "listRuns": {
    "accessPath": [
      "listRuns"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/monitors/{id}/runs",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "limit"
    ],
    "description": "List runs",
    "parameterDescriptions": {
      "id": "The monitor ID"
    }
  },
  "getRun": {
    "accessPath": [
      "getRun"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/monitors/{id}/runs/{runId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id",
      "runId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor",
      "hasChange"
    ],
    "description": "Get a run",
    "parameterDescriptions": {
      "id": "The monitor ID",
      "runId": "The run ID",
      "limit": "Maximum number of URL monitor results to return.",
      "cursor": "The nextCursor from the same run and hasChange filter.",
      "hasChange": "Filter results by change status. Set to true for changed URLs only, or false for unchanged and errored URLs. Omit to return all results."
    }
  },
  "listAgentRuns": {
    "accessPath": [
      "listAgentRuns"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/agent/runs",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor"
    ],
    "description": "List runs"
  },
  "createAgentRun": {
    "accessPath": [
      "createAgentRun"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "query",
      "systemPrompt",
      "effort",
      "input",
      "outputSchema",
      "previousRunId",
      "metadata",
      "dataSources",
      "budget",
      "userIdentifier",
      "browse"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Accept",
      "Exa-Beta"
    ],
    "method": "POST",
    "routeTemplate": "/agent/runs",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a run",
    "parameterDescriptions": {
      "Accept": "Set to `text/event-stream` to receive server-sent events.",
      "Exa-Beta": "Comma-separated beta feature tokens for opting into experimental features."
    }
  },
  "getAgentRun": {
    "accessPath": [
      "getAgentRun"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/agent/runs/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a run",
    "parameterDescriptions": {
      "id": "Agent run ID."
    }
  },
  "deleteAgentRun": {
    "accessPath": [
      "deleteAgentRun"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/agent/runs/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a run",
    "parameterDescriptions": {
      "id": "Agent run ID."
    }
  },
  "cancelAgentRun": {
    "accessPath": [
      "cancelAgentRun"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/agent/runs/{id}/cancel",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Cancel a run",
    "parameterDescriptions": {
      "id": "Agent run ID."
    }
  },
  "stopAgentRun": {
    "accessPath": [
      "stopAgentRun"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/agent/runs/{id}/stop",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Stop a run",
    "parameterDescriptions": {
      "id": "Agent run ID."
    }
  },
  "listAgentRunEvents": {
    "accessPath": [
      "listAgentRunEvents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Accept",
      "Last-Event-ID"
    ],
    "method": "GET",
    "routeTemplate": "/agent/runs/{id}/events",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "cursor"
    ],
    "description": "List run events",
    "parameterDescriptions": {
      "id": "Agent run ID.",
      "Accept": "Set to `text/event-stream` to receive server-sent events.",
      "Last-Event-ID": "For SSE replay, return only events after this event ID."
    }
  },
  "listBatches": {
    "accessPath": [
      "listBatches"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [
      "Exa-Beta"
    ],
    "method": "GET",
    "routeTemplate": "/batches",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "limit",
      "status"
    ],
    "headerDefaults": {
      "Exa-Beta": "batches-2026-06-06"
    },
    "description": "List batches",
    "parameterDescriptions": {
      "Exa-Beta": "Required beta token for the Batch API."
    }
  },
  "createBatch": {
    "accessPath": [
      "createBatch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "requests",
      "metadata"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Exa-Beta"
    ],
    "method": "POST",
    "routeTemplate": "/batches",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "headerDefaults": {
      "Exa-Beta": "batches-2026-06-06"
    },
    "description": "Create a batch",
    "parameterDescriptions": {
      "Exa-Beta": "Required beta token for the Batch API."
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
    "headerParameterKeys": [
      "Exa-Beta"
    ],
    "method": "GET",
    "routeTemplate": "/batches/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "headerDefaults": {
      "Exa-Beta": "batches-2026-06-06"
    },
    "description": "Get a batch",
    "parameterDescriptions": {
      "id": "Batch ID.",
      "Exa-Beta": "Required beta token for the Batch API."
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
    "headerParameterKeys": [
      "Exa-Beta"
    ],
    "method": "DELETE",
    "routeTemplate": "/batches/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "headerDefaults": {
      "Exa-Beta": "batches-2026-06-06"
    },
    "description": "Delete a batch",
    "parameterDescriptions": {
      "id": "Batch ID.",
      "Exa-Beta": "Required beta token for the Batch API."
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
    "headerParameterKeys": [
      "Exa-Beta"
    ],
    "method": "POST",
    "routeTemplate": "/batches/{id}/cancel",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "headerDefaults": {
      "Exa-Beta": "batches-2026-06-06"
    },
    "description": "Cancel a batch",
    "parameterDescriptions": {
      "id": "Batch ID.",
      "Exa-Beta": "Required beta token for the Batch API."
    }
  },
  "teams-me-get": {
    "accessPath": [
      "teamsMeGet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/teams/me",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get team info",
    "baseUrl": "https://api.exa.ai/websets"
  },
  "websets-list": {
    "accessPath": [
      "websetsList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/websets",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "limit",
      "search"
    ],
    "description": "List all Websets",
    "parameterDescriptions": {
      "cursor": "The cursor to paginate through the results",
      "limit": "The number of Websets to return",
      "search": "Search term to filter Websets by ID, external ID, or title"
    },
    "baseUrl": "https://api.exa.ai/websets"
  },
  "websets-create": {
    "accessPath": [
      "websetsCreate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "title",
      "search",
      "import",
      "enrichments",
      "exclude",
      "externalId",
      "metadata"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v0/websets",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a Webset",
    "baseUrl": "https://api.exa.ai/websets"
  },
  "websets-get": {
    "accessPath": [
      "websetsGet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/websets/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "expand"
    ],
    "description": "Get a Webset",
    "parameterDescriptions": {
      "id": "The id or externalId of the Webset.",
      "expand": "Expand the response with the specified resources"
    },
    "baseUrl": "https://api.exa.ai/websets"
  },
  "websets-update": {
    "accessPath": [
      "websetsUpdate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "metadata",
      "title"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v0/websets/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a Webset",
    "parameterDescriptions": {
      "id": "The id or externalId of the Webset"
    },
    "baseUrl": "https://api.exa.ai/websets"
  },
  "websets-delete": {
    "accessPath": [
      "websetsDelete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v0/websets/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a Webset",
    "parameterDescriptions": {
      "id": "The id or externalId of the Webset"
    },
    "baseUrl": "https://api.exa.ai/websets"
  },
  "websets-cancel": {
    "accessPath": [
      "websetsCancel"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v0/websets/{id}/cancel",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Cancel a running Webset",
    "parameterDescriptions": {
      "id": "The id or externalId of the Webset"
    },
    "baseUrl": "https://api.exa.ai/websets"
  },
  "websets-searches-create": {
    "accessPath": [
      "websetsSearchesCreate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "count",
      "query",
      "entity",
      "criteria",
      "maxPeoplePerCompany",
      "exclude",
      "scope",
      "recall",
      "behavior",
      "metadata"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v0/websets/{webset}/searches",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webset"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a Search",
    "parameterDescriptions": {
      "webset": "The id of the Webset"
    },
    "baseUrl": "https://api.exa.ai/websets"
  },
  "websets-searches-get": {
    "accessPath": [
      "websetsSearchesGet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/websets/{webset}/searches/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webset",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a Search",
    "parameterDescriptions": {
      "webset": "The id of the Webset",
      "id": "The id of the Search"
    },
    "baseUrl": "https://api.exa.ai/websets"
  },
  "websets-searches-cancel": {
    "accessPath": [
      "websetsSearchesCancel"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v0/websets/{webset}/searches/{id}/cancel",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webset",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Cancel a running Search",
    "parameterDescriptions": {
      "webset": "The id of the Webset",
      "id": "The id of the Search"
    },
    "baseUrl": "https://api.exa.ai/websets"
  },
  "websets-enrichments-create": {
    "accessPath": [
      "websetsEnrichmentsCreate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "description",
      "format",
      "options",
      "metadata"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v0/websets/{webset}/enrichments",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webset"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an Enrichment",
    "parameterDescriptions": {
      "webset": "The id or externalId of the Webset"
    },
    "baseUrl": "https://api.exa.ai/websets"
  },
  "websets-enrichments-get": {
    "accessPath": [
      "websetsEnrichmentsGet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/websets/{webset}/enrichments/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webset",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get an Enrichment",
    "parameterDescriptions": {
      "webset": "The id or externalId of the Webset",
      "id": "The id of the Enrichment"
    },
    "baseUrl": "https://api.exa.ai/websets"
  },
  "websets-enrichments-update": {
    "accessPath": [
      "websetsEnrichmentsUpdate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "description",
      "format",
      "options",
      "metadata"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v0/websets/{webset}/enrichments/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webset",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update an Enrichment",
    "baseUrl": "https://api.exa.ai/websets"
  },
  "websets-enrichments-delete": {
    "accessPath": [
      "websetsEnrichmentsDelete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v0/websets/{webset}/enrichments/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webset",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an Enrichment",
    "parameterDescriptions": {
      "webset": "The id or externalId of the Webset",
      "id": "The id of the Enrichment"
    },
    "baseUrl": "https://api.exa.ai/websets"
  },
  "websets-enrichments-cancel": {
    "accessPath": [
      "websetsEnrichmentsCancel"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v0/websets/{webset}/enrichments/{id}/cancel",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webset",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Cancel a running Enrichment",
    "parameterDescriptions": {
      "webset": "The id or externalId of the Webset",
      "id": "The id of the Enrichment"
    },
    "baseUrl": "https://api.exa.ai/websets"
  },
  "websets-items-get": {
    "accessPath": [
      "websetsItemsGet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/websets/{webset}/items/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webset",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get an Item",
    "parameterDescriptions": {
      "webset": "The id or externalId of the Webset",
      "id": "The id of the Webset item"
    },
    "baseUrl": "https://api.exa.ai/websets"
  },
  "websets-items-delete": {
    "accessPath": [
      "websetsItemsDelete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v0/websets/{webset}/items/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webset",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an Item",
    "parameterDescriptions": {
      "webset": "The id or externalId of the Webset",
      "id": "The id of the Webset item"
    },
    "baseUrl": "https://api.exa.ai/websets"
  },
  "websets-items-list": {
    "accessPath": [
      "websetsItemsList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/websets/{webset}/items",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "webset"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "limit",
      "sourceId"
    ],
    "description": "List all Items for a Webset",
    "parameterDescriptions": {
      "webset": "The id or externalId of the Webset",
      "cursor": "The cursor to paginate through the results",
      "limit": "The number of results to return",
      "sourceId": "The id of the source"
    },
    "baseUrl": "https://api.exa.ai/websets"
  },
  "websets-preview": {
    "accessPath": [
      "websetsPreview"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "search"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v0/websets/preview",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [
      "search"
    ],
    "queryParameterKeys": [
      "search"
    ],
    "argumentNames": {
      "query:search": "querySearch"
    },
    "description": "Preview a webset",
    "parameterDescriptions": {
      "search": "Whether you want to search for a preview list of items or not"
    },
    "baseUrl": "https://api.exa.ai/websets"
  },
  "monitors-list": {
    "accessPath": [
      "monitorsList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/monitors",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "limit",
      "websetId"
    ],
    "description": "List Monitors",
    "parameterDescriptions": {
      "cursor": "The cursor to paginate through the results",
      "limit": "The number of results to return",
      "websetId": "The id of the Webset to list monitors for"
    },
    "baseUrl": "https://api.exa.ai/websets"
  },
  "monitors-create": {
    "accessPath": [
      "monitorsCreate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "websetId",
      "cadence",
      "behavior",
      "metadata"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v0/monitors",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a Monitor",
    "baseUrl": "https://api.exa.ai/websets"
  },
  "monitors-get": {
    "accessPath": [
      "monitorsGet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/monitors/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Monitor",
    "parameterDescriptions": {
      "id": "The id of the Monitor"
    },
    "baseUrl": "https://api.exa.ai/websets"
  },
  "monitors-update": {
    "accessPath": [
      "monitorsUpdate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "metadata",
      "status",
      "cadence",
      "behavior"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v0/monitors/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Monitor",
    "parameterDescriptions": {
      "id": "The id of the Monitor"
    },
    "baseUrl": "https://api.exa.ai/websets"
  },
  "monitors-delete": {
    "accessPath": [
      "monitorsDelete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v0/monitors/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Monitor",
    "parameterDescriptions": {
      "id": "The id of the Monitor"
    },
    "baseUrl": "https://api.exa.ai/websets"
  },
  "monitors-runs-list": {
    "accessPath": [
      "monitorsRunsList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/monitors/{monitor}/runs",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "monitor"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List Monitor Runs",
    "parameterDescriptions": {
      "monitor": "The id of the Monitor to list runs for"
    },
    "baseUrl": "https://api.exa.ai/websets"
  },
  "monitors-runs-get": {
    "accessPath": [
      "monitorsRunsGet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/monitors/{monitor}/runs/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "monitor",
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Monitor Run",
    "parameterDescriptions": {
      "monitor": "The id of the Monitor to get the run for"
    },
    "baseUrl": "https://api.exa.ai/websets"
  },
  "imports-list": {
    "accessPath": [
      "importsList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/imports",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "limit"
    ],
    "description": "List Imports",
    "parameterDescriptions": {
      "cursor": "The cursor to paginate through the results",
      "limit": "The number of results to return"
    },
    "baseUrl": "https://api.exa.ai/websets"
  },
  "imports-create": {
    "accessPath": [
      "importsCreate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v0/imports",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an Import",
    "baseUrl": "https://api.exa.ai/websets"
  },
  "imports-get": {
    "accessPath": [
      "importsGet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/imports/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Import",
    "parameterDescriptions": {
      "id": "The id of the Import"
    },
    "baseUrl": "https://api.exa.ai/websets"
  },
  "imports-update": {
    "accessPath": [
      "importsUpdate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "metadata",
      "title"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v0/imports/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Import",
    "parameterDescriptions": {
      "id": "The id of the Import"
    },
    "baseUrl": "https://api.exa.ai/websets"
  },
  "imports-delete": {
    "accessPath": [
      "importsDelete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v0/imports/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Import",
    "parameterDescriptions": {
      "id": "The id of the Import"
    },
    "baseUrl": "https://api.exa.ai/websets"
  },
  "webhooks-list": {
    "accessPath": [
      "webhooksList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/webhooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "limit"
    ],
    "description": "List webhooks",
    "parameterDescriptions": {
      "cursor": "The cursor to paginate through the results",
      "limit": "The number of results to return"
    },
    "baseUrl": "https://api.exa.ai/websets"
  },
  "webhooks-create": {
    "accessPath": [
      "webhooksCreate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "events",
      "url",
      "metadata"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v0/webhooks",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a Webhook",
    "baseUrl": "https://api.exa.ai/websets"
  },
  "webhooks-get": {
    "accessPath": [
      "webhooksGet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/webhooks/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a Webhook",
    "parameterDescriptions": {
      "id": "The id of the webhook"
    },
    "baseUrl": "https://api.exa.ai/websets"
  },
  "webhooks-update": {
    "accessPath": [
      "webhooksUpdate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "events",
      "url",
      "metadata"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v0/webhooks/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a Webhook",
    "parameterDescriptions": {
      "id": "The id of the webhook"
    },
    "baseUrl": "https://api.exa.ai/websets"
  },
  "webhooks-delete": {
    "accessPath": [
      "webhooksDelete"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v0/webhooks/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a Webhook",
    "parameterDescriptions": {
      "id": "The id of the webhook"
    },
    "baseUrl": "https://api.exa.ai/websets"
  },
  "webhooks-attempts-list": {
    "accessPath": [
      "webhooksAttemptsList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/webhooks/{id}/attempts",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "limit",
      "eventType",
      "successful"
    ],
    "description": "List webhook attempts",
    "parameterDescriptions": {
      "id": "The ID of the webhook",
      "cursor": "The cursor to paginate through the results",
      "limit": "The number of results to return",
      "eventType": "The type of event to filter by",
      "successful": "Filter attempts by their success status"
    },
    "baseUrl": "https://api.exa.ai/websets"
  },
  "events-list": {
    "accessPath": [
      "eventsList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/events",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "limit",
      "types",
      "createdBefore",
      "createdAfter"
    ],
    "description": "List all Events",
    "parameterDescriptions": {
      "cursor": "The cursor to paginate through the results",
      "limit": "The number of results to return",
      "types": "The types of events to filter by",
      "createdBefore": "Filter events created before or at this timestamp (inclusive). Must be a valid ISO 8601 datetime string. All times are in UTC.",
      "createdAfter": "Filter events created after or at this timestamp (inclusive). Must be a valid ISO 8601 datetime string. All times are in UTC."
    },
    "baseUrl": "https://api.exa.ai/websets"
  },
  "events-get": {
    "accessPath": [
      "eventsGet"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v0/events/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get an Event",
    "parameterDescriptions": {
      "id": "The id of the event"
    },
    "baseUrl": "https://api.exa.ai/websets"
  }
} satisfies ToolRuntimeMetadataMap;
