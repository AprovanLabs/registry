import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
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
    "routeTemplate": "/v2/monitor",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset"
    ],
    "description": "List monitors"
  },
  "createMonitor": {
    "accessPath": [
      "createMonitor"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "schedule",
      "webhook",
      "notification",
      "targets",
      "retentionDays",
      "goal",
      "judgeEnabled"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/monitor",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create a monitor"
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
    "routeTemplate": "/v2/monitor/{monitorId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "monitorId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a monitor",
    "parameterDescriptions": {
      "monitorId": "The monitor ID"
    }
  },
  "updateMonitor": {
    "accessPath": [
      "updateMonitor"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "schedule",
      "webhook",
      "notification",
      "targets",
      "retentionDays",
      "goal",
      "judgeEnabled",
      "status"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v2/monitor/{monitorId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "monitorId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update a monitor",
    "parameterDescriptions": {
      "monitorId": "The monitor ID"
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
    "routeTemplate": "/v2/monitor/{monitorId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "monitorId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a monitor",
    "parameterDescriptions": {
      "monitorId": "The monitor ID"
    }
  },
  "runMonitor": {
    "accessPath": [
      "runMonitor"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/monitor/{monitorId}/run",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "monitorId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Run a monitor",
    "parameterDescriptions": {
      "monitorId": "The monitor ID"
    }
  },
  "listMonitorChecks": {
    "accessPath": [
      "listMonitorChecks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/monitor/{monitorId}/checks",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "monitorId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "offset",
      "status"
    ],
    "description": "List monitor checks",
    "parameterDescriptions": {
      "monitorId": "The monitor ID",
      "status": "Filter checks by status."
    }
  },
  "getMonitorCheck": {
    "accessPath": [
      "getMonitorCheck"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/monitor/{monitorId}/checks/{checkId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "monitorId",
      "checkId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "limit",
      "skip",
      "status"
    ],
    "description": "Get a monitor check",
    "parameterDescriptions": {
      "monitorId": "The monitor ID",
      "checkId": "The monitor check ID",
      "skip": "Number of page results to skip. Use the `next` URL from the previous response for pagination."
    }
  },
  "scrapeAndExtractFromUrl": {
    "accessPath": [
      "scrapeAndExtractFromUrl"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "url",
      "formats",
      "onlyMainContent",
      "onlyCleanContent",
      "includeTags",
      "excludeTags",
      "maxAge",
      "minAge",
      "headers",
      "waitFor",
      "mobile",
      "viewport",
      "colorScheme",
      "dismissCookies",
      "dismissPopups",
      "includeFrames",
      "skipTlsVerification",
      "timeout",
      "timeoutBehavior",
      "parsers",
      "actions",
      "location",
      "removeBase64Images",
      "blockAds",
      "proxy",
      "storeInCache",
      "lockdown",
      "webBotAuth",
      "checkPromptInjection",
      "redactPII",
      "profile",
      "threatProtection",
      "auditMetadata",
      "zeroDataRetention",
      "alexandria",
      "domainTools",
      "toolDetail"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/scrape",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Scrape a single URL and optionally extract information using an LLM"
  },
  "interactWithScrapeBrowserSession": {
    "accessPath": [
      "interactWithScrapeBrowserSession"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "code",
      "language",
      "timeout",
      "origin"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/scrape/{jobId}/interact",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "jobId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Interact with the browser session associated with a scrape job",
    "parameterDescriptions": {
      "jobId": "The scrape job ID"
    }
  },
  "stopInteractiveScrapeBrowserSession": {
    "accessPath": [
      "stopInteractiveScrapeBrowserSession"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/scrape/{jobId}/interact",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "jobId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Stop the interactive browser session associated with a scrape job",
    "parameterDescriptions": {
      "jobId": "The scrape job ID"
    }
  },
  "parseFile": {
    "accessPath": [
      "parseFile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "file",
      "options"
    ],
    "contentType": "multipart/form-data",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/parse",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "bodyEncodings": {
      "options": {
        "contentType": "application/json"
      }
    },
    "description": "Upload and parse a file"
  },
  "getParseFormats": {
    "accessPath": [
      "getParseFormats"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/parse/formats",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List file formats supported by /parse"
  },
  "scrapeAndExtractFromUrls": {
    "accessPath": [
      "scrapeAndExtractFromUrls"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "urls",
      "webhook",
      "maxConcurrency",
      "ignoreInvalidURLs",
      "formats",
      "onlyMainContent",
      "onlyCleanContent",
      "includeTags",
      "excludeTags",
      "maxAge",
      "minAge",
      "headers",
      "waitFor",
      "mobile",
      "viewport",
      "colorScheme",
      "dismissCookies",
      "dismissPopups",
      "includeFrames",
      "skipTlsVerification",
      "timeout",
      "timeoutBehavior",
      "parsers",
      "actions",
      "location",
      "removeBase64Images",
      "blockAds",
      "proxy",
      "storeInCache",
      "lockdown",
      "webBotAuth",
      "checkPromptInjection",
      "redactPII",
      "profile",
      "threatProtection",
      "auditMetadata",
      "zeroDataRetention"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/batch/scrape",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Scrape multiple URLs and optionally extract information using an LLM"
  },
  "getBatchScrapeStatus": {
    "accessPath": [
      "getBatchScrapeStatus"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/batch/scrape/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get the status of a batch scrape job",
    "parameterDescriptions": {
      "id": "The ID of the batch scrape job"
    }
  },
  "cancelBatchScrape": {
    "accessPath": [
      "cancelBatchScrape"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/batch/scrape/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Cancel a batch scrape job",
    "parameterDescriptions": {
      "id": "The ID of the batch scrape job"
    }
  },
  "getBatchScrapeErrors": {
    "accessPath": [
      "getBatchScrapeErrors"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/batch/scrape/{id}/errors",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get the errors of a batch scrape job",
    "parameterDescriptions": {
      "id": "The ID of the batch scrape job"
    }
  },
  "getCrawlStatus": {
    "accessPath": [
      "getCrawlStatus"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/crawl/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get the status of a crawl job",
    "parameterDescriptions": {
      "id": "The ID of the crawl job"
    }
  },
  "cancelCrawl": {
    "accessPath": [
      "cancelCrawl"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/crawl/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Cancel a crawl job",
    "parameterDescriptions": {
      "id": "The ID of the crawl job"
    }
  },
  "getCrawlErrors": {
    "accessPath": [
      "getCrawlErrors"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/crawl/{id}/errors",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get the errors of a crawl job",
    "parameterDescriptions": {
      "id": "The ID of the crawl job"
    }
  },
  "crawlUrls": {
    "accessPath": [
      "crawlUrls"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "url",
      "prompt",
      "excludePaths",
      "includePaths",
      "maxDiscoveryDepth",
      "sitemap",
      "ignoreQueryParameters",
      "regexOnFullURL",
      "limit",
      "crawlEntireDomain",
      "allowExternalLinks",
      "allowSubdomains",
      "ignoreRobotsTxt",
      "robotsUserAgent",
      "delay",
      "maxConcurrency",
      "webhook",
      "scrapeOptions",
      "zeroDataRetention"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/crawl",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Crawl multiple URLs based on options"
  },
  "mapUrls": {
    "accessPath": [
      "mapUrls"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "url",
      "search",
      "sitemap",
      "includeSubdomains",
      "ignoreQueryParameters",
      "ignoreCache",
      "limit",
      "timeout",
      "location",
      "auditMetadata",
      "threatProtection"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/map",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Map multiple URLs based on options"
  },
  "listAgents": {
    "accessPath": [
      "listAgents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/agent",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "before"
    ],
    "description": "List agent runs",
    "parameterDescriptions": {
      "before": "Only return agent runs created before this unix millisecond timestamp. Pages are fixed at 20 runs; use the `before` value from the previous page's `next` URL to fetch the next page."
    }
  },
  "startAgent": {
    "accessPath": [
      "startAgent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "urls",
      "prompt",
      "schema",
      "maxCredits",
      "strictConstrainToURLs",
      "model",
      "effort",
      "webhook",
      "auditMetadata",
      "threatProtection",
      "threadId",
      "mode",
      "zeroDataRetention",
      "location",
      "safe",
      "exchange"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/agent",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Start an agent task for agentic data extraction"
  },
  "getAgentStatus": {
    "accessPath": [
      "getAgentStatus"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/agent/{jobId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "jobId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get the status of an agent job",
    "parameterDescriptions": {
      "jobId": "The ID of the agent job"
    }
  },
  "cancelAgent": {
    "accessPath": [
      "cancelAgent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/agent/{jobId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "jobId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Cancel an agent job",
    "parameterDescriptions": {
      "jobId": "The ID of the agent job"
    }
  },
  "getAgentTrace": {
    "accessPath": [
      "getAgentTrace"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/agent/{jobId}/trace",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "jobId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "liveView"
    ],
    "description": "Get the execution trace of an agent job",
    "parameterDescriptions": {
      "jobId": "The ID of the agent job",
      "liveView": "If \"true\", include the currently active browser sessions with live view URLs."
    }
  },
  "getAgentSnapshot": {
    "accessPath": [
      "getAgentSnapshot"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/agent/{jobId}/snapshots/{snapshotId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "jobId",
      "snapshotId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get an output snapshot of an agent job",
    "parameterDescriptions": {
      "jobId": "The ID of the agent job",
      "snapshotId": "The ID of the snapshot, from an artifact.updated trace event"
    }
  },
  "getActiveCrawls": {
    "accessPath": [
      "getActiveCrawls"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/crawl/active",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get all active crawls for the authenticated team"
  },
  "getCreditUsage": {
    "accessPath": [
      "getCreditUsage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/team/credit-usage",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get remaining credits for the authenticated team"
  },
  "getHistoricalCreditUsage": {
    "accessPath": [
      "getHistoricalCreditUsage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/team/credit-usage/historical",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "byApiKey"
    ],
    "description": "Get historical credit usage for the authenticated team",
    "parameterDescriptions": {
      "byApiKey": "Get historical credit usage by API key"
    }
  },
  "getTokenUsage": {
    "accessPath": [
      "getTokenUsage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/team/token-usage",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get remaining tokens for the authenticated team (Extract only)"
  },
  "getHistoricalTokenUsage": {
    "accessPath": [
      "getHistoricalTokenUsage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/team/token-usage/historical",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "byApiKey"
    ],
    "description": "Get historical token usage for the authenticated team (Extract only)",
    "parameterDescriptions": {
      "byApiKey": "Get historical token usage by API key"
    }
  },
  "getQueueStatus": {
    "accessPath": [
      "getQueueStatus"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/team/queue-status",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Metrics about your team's scrape queue"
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
    "routeTemplate": "/v2/team/activity",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "endpoint",
      "limit",
      "cursor"
    ],
    "description": "List recent API activity",
    "parameterDescriptions": {
      "endpoint": "Filter by endpoint",
      "limit": "Maximum number of results per page",
      "cursor": "Cursor for pagination. Use the cursor value from the previous response."
    }
  },
  "searchAndScrape": {
    "accessPath": [
      "searchAndScrape"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "query",
      "limit",
      "sources",
      "lane",
      "domainTools",
      "toolDetail",
      "categories",
      "includeDomains",
      "excludeDomains",
      "date",
      "tbs",
      "location",
      "country",
      "safe",
      "timeout",
      "ignoreInvalidURLs",
      "highlights",
      "enterprise",
      "scrapeOptions",
      "threatProtection"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Search and optionally scrape search results"
  },
  "listBrowserSessions": {
    "accessPath": [
      "listBrowserSessions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/interact",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "status"
    ],
    "description": "List interact sessions",
    "parameterDescriptions": {
      "status": "Filter sessions by status"
    }
  },
  "createBrowserSession": {
    "accessPath": [
      "createBrowserSession"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "ttl",
      "activityTtl",
      "streamWebView",
      "blockAds",
      "profile",
      "location"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/interact",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an interact session"
  },
  "executeBrowserCode": {
    "accessPath": [
      "executeBrowserCode"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "code",
      "language",
      "timeout"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/interact/{sessionId}/execute",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "sessionId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Execute code in an interact session",
    "parameterDescriptions": {
      "sessionId": "The interact session ID"
    }
  },
  "deleteBrowserSession": {
    "accessPath": [
      "deleteBrowserSession"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/interact/{sessionId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "sessionId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete an interact session",
    "parameterDescriptions": {
      "sessionId": "The interact session ID"
    }
  },
  "listBrowserProfiles": {
    "accessPath": [
      "listBrowserProfiles"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/browser/profiles",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "List saved browser profiles"
  },
  "getScrapeStatus": {
    "accessPath": [
      "getScrapeStatus"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/scrape/{jobId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "jobId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get the status of a scrape job",
    "parameterDescriptions": {
      "jobId": "The ID of the job"
    }
  },
  "submitSearchFeedback": {
    "accessPath": [
      "submitSearchFeedback"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "rating",
      "valuableSources",
      "valuableResults",
      "missingContent",
      "querySuggestions",
      "origin",
      "integration"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/search/{jobId}/feedback",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "jobId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Submit feedback for a search job",
    "parameterDescriptions": {
      "jobId": "Search job id returned by /search."
    }
  },
  "askSupportAgent": {
    "accessPath": [
      "askSupportAgent"
    ],
    "bodyAllowsAdditionalProperties": true,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "question",
      "rationale"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/support/ask",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Ask the Firecrawl support agent"
  },
  "researchSearchPapers": {
    "accessPath": [
      "researchSearchPapers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/search/research/papers",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "query",
      "k",
      "authors",
      "categories",
      "from",
      "to",
      "sort"
    ],
    "description": "Search papers",
    "parameterDescriptions": {
      "query": "Natural-language paper search query.",
      "k": "Maximum number of ranked papers to return.",
      "authors": "Author substring filter. Repeat or pass a comma-separated value; all filters must match.",
      "categories": "Paper category filter. Repeat or pass a comma-separated value; all filters must match.",
      "from": "Inclusive lower bound on created/updated date.",
      "to": "Inclusive upper bound on created/updated date.",
      "sort": "Result order. `relevance` (default) returns the most relevant papers first. `date_desc` returns the newest papers among the most relevant matches, newest first by created date, with undated papers last. It does not list every paper in a date range; use `from` and `to` for that."
    }
  },
  "researchGetPaper": {
    "accessPath": [
      "researchGetPaper"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/search/research/papers/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "query",
      "k"
    ],
    "description": "Inspect or read a paper",
    "parameterDescriptions": {
      "id": "Paper reference: a canonical paperId or source-specific primaryId.",
      "query": "When present, returns the top matching full-text passages for this question. Omit it to inspect metadata only.",
      "k": "Passage count for read mode. Only valid when query is present."
    }
  },
  "researchRelatedPapers": {
    "accessPath": [
      "researchRelatedPapers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/search/research/papers/{id}/similar",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "intent",
      "mode",
      "k",
      "rerank",
      "anchor"
    ],
    "description": "Find related papers",
    "parameterDescriptions": {
      "id": "Primary seed paper reference.",
      "intent": "Natural-language ranking/filtering intent used for semantic ranking.",
      "mode": "Structural expansion mode.",
      "k": "Maximum number of related papers to return.",
      "rerank": "Apply an additional rerank over fused candidates.",
      "anchor": "Additional seed paper reference. Repeat this parameter for multiple anchors."
    }
  },
  "researchLookupProtein": {
    "accessPath": [
      "researchLookupProtein"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/search/research/proteins",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "protein",
      "organism"
    ],
    "description": "Look up a protein",
    "parameterDescriptions": {
      "protein": "One protein identifier, 1 to 200 characters after trimming: a UniProt accession (`Q6P087`, or `Q6P087-2` for an isoform), an entry name (`RUSD3_HUMAN`), a gene symbol (`RPUSD3`), or an exact protein name (`Mitochondrial mRNA pseudouridine synthase RPUSD3`).",
      "organism": "Organism that scopes a gene symbol or protein name: an NCBI taxon id (`9606`), a scientific name (`Homo sapiens`), or a UniProt common name (`Human`), matched without regard to case. Accessions and entry names ignore it."
    }
  },
  "developerSearch": {
    "accessPath": [
      "developerSearch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/search/developer",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "query",
      "k",
      "types",
      "repos",
      "sources",
      "skills",
      "passages",
      "language",
      "topic",
      "license",
      "min_stars",
      "max_stars",
      "archived",
      "fork"
    ],
    "description": "Search the developer index",
    "parameterDescriptions": {
      "query": "Natural-language question or search phrase.",
      "k": "Number of ranked results to return.",
      "types": "Result kinds to search. Defaults to all four. Accepts a repeated parameter (`types=issue&types=pull_request`) or one comma-separated value (`types=issue,pull_request`).",
      "repos": "Repository slugs to scope the repository half of the index to, such as `firecrawl/firecrawl`. Applies to the `issue`, `pull_request`, and `readme` types only. Sent together with `sources`, the two halves are combined rather than intersected, so matching results come back from either. Returns 400 when no repository type is in `types`, reporting that `repos` cannot match any requested type and that you should add repository types or drop `repos`.",
      "sources": "Documentation source ids to scope the documentation half to, at most 20. Applies to the `doc` type only. Not a fixed enum: ids reflect the documentation sites in the index and the set grows over time, so confirm an id resolves by sending it and reading the `sources` array on the response. Returns 400 with `sources cannot match any requested type; add doc or drop sources` when `doc` is not in `types`.",
      "skills": "Set to `only` to limit the search to indexed agent-skill files.",
      "passages": "Matched passages to return per result.",
      "language": "Repository primary language, such as `Rust`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. See [how the repository filters scope a search](/api-reference/endpoint/developer-search#how-the-repository-filters-scope-a-search).",
      "topic": "Repository topic, such as `async`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.",
      "license": "Repository license, such as `MIT`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.",
      "min_stars": "Lower bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.",
      "max_stars": "Upper bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.",
      "archived": "Include or exclude archived repositories. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.",
      "fork": "Include or exclude forks. Applies to repository results only; sending it with no `sources` scope returns no `doc` results."
    }
  },
  "developerSearchPost": {
    "accessPath": [
      "developerSearchPost"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "query",
      "k",
      "types",
      "repos",
      "sources",
      "skills",
      "passages",
      "language",
      "topic",
      "license",
      "min_stars",
      "max_stars",
      "archived",
      "fork"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/search/developer",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Search the developer index"
  },
  "govSearch": {
    "accessPath": [
      "govSearch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/search/gov",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "query",
      "k",
      "jurisdiction",
      "court",
      "courtType",
      "cites",
      "domain",
      "sources"
    ],
    "description": "Search the Government Index",
    "parameterDescriptions": {
      "query": "Natural-language question or search phrase.",
      "k": "Number of results to return.",
      "jurisdiction": "Keep only pages of one jurisdiction: `us` for federal, or `us-` plus a two-letter state or territory code, such as `us-ca` or `us-dc`.",
      "court": "Keep only pages labeled for one court, by CourtListener court id, such as `scotus`, `ca9` or `nysd`.",
      "courtType": "Keep only pages from one type of court: `federal-supreme`, `federal-appellate`, `federal-district`, `federal-bankruptcy`, `federal-special`, `military`, `state-supreme`, `state-appellate`, `state-trial`, `state-special`, `state-attorney-general`.",
      "cites": "Keep only pages that cite a law or case, as a printed citation such as `42 U.S.C. § 1983` or `5 U.S. 137`, or a citation id such as `us:usc:42:1983`. Pass up to 32 to keep pages citing any of them. Repeat the parameter to pass more than one.",
      "domain": "Keep only pages from one site, such as `irs.gov`.",
      "sources": "Result groups to return. `web` returns plain search results. `gov` returns the same results with the index's labels: `jurisdiction`, `court`, `courtType`, `cites`, `citedAs`, `lang` and `updatedAt`. Repeat the parameter to return both."
    }
  },
  "govSearchPost": {
    "accessPath": [
      "govSearchPost"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "query",
      "k",
      "jurisdiction",
      "court",
      "courtType",
      "cites",
      "domain",
      "sources"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/search/gov",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Search the Government Index"
  },
  "submitEndpointFeedback": {
    "accessPath": [
      "submitEndpointFeedback"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "rating",
      "valuableSources",
      "valuableResults",
      "missingContent",
      "querySuggestions",
      "origin",
      "integration",
      "endpoint",
      "jobId",
      "objective",
      "externalRequestId",
      "issues",
      "tags",
      "note",
      "url",
      "pageNumbers",
      "metadata"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/feedback",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Submit feedback for a v2 job"
  },
  "getThreatProtection": {
    "accessPath": [
      "getThreatProtection"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/team/threat-protection",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get the team's threat protection policy"
  },
  "updateThreatProtection": {
    "accessPath": [
      "updateThreatProtection"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "mode",
      "riskScoreThreshold",
      "blacklist",
      "whitelist",
      "blockedTlds",
      "failurePolicy",
      "allowRequestOverrides"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v2/team/threat-protection",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update the team's threat protection policy"
  },
  "getTeamWebBotAuth": {
    "accessPath": [
      "getTeamWebBotAuth"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/team/web-bot-auth",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Web Bot Auth configuration"
  },
  "updateTeamWebBotAuth": {
    "accessPath": [
      "updateTeamWebBotAuth"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "enabled",
      "signatureAgent",
      "userAgent",
      "robotsUserAgent",
      "privateKey"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v2/team/web-bot-auth",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create or update Web Bot Auth configuration"
  },
  "deleteTeamWebBotAuth": {
    "accessPath": [
      "deleteTeamWebBotAuth"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/team/web-bot-auth",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Web Bot Auth configuration"
  },
  "verifyTeamWebBotAuth": {
    "accessPath": [
      "verifyTeamWebBotAuth"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/team/web-bot-auth/verify",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Verify Web Bot Auth key directory"
  }
} satisfies ToolRuntimeMetadataMap;
