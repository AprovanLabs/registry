import type { AgentBudget, AgentDataSource, AgentEffort, AgentRun, AgentRunId, AgentRunList, Batch, BatchList, BatchMonitorsResponse, BatchRequestItem, ContentsOptions, ContentsRequest, ContentsResponse, CreateCriterionParameters, CreateEnrichmentParameters, CreateImportParameters, CreateImportResponse, CreateSearchMonitorParameters, CreateSearchMonitorResponse, CreateUrlMonitorParameters, CreateUrlMonitorResponse, DecisionsInput, DeleteAgentRunResponse, DeletedBatch, Entity, Event, EventType, GetWebsetResponse, Import, JsonValue, ListEventsResponse, ListImportsResponse, ListMonitorRunsResponse, ListMonitorsResponse, ListSearchMonitorRunsResponse, ListSearchMonitorsResponse, ListWebhookAttemptsResponse, ListWebhooksResponse, ListWebsetItemResponse, ListWebsetsResponse, Monitor, MonitorBehavior, MonitorCadence, MonitorRun, OutputSchemaObject, OutputSchemaText, PreviewWebsetResponse, SearchMonitor, SearchMonitorRun, TriggerSearchMonitorResponse, UpdateSearchMonitorParameters, UpdateUrlMonitorInstructionsParameters, UpdateUrlMonitorParameters, UpdateUrlMonitorTargetsParameters, UrlMonitor, UrlMonitorRun, Webhook, Webset, WebsetEnrichment, WebsetEnrichmentFormat, WebsetItem, WebsetSearch, WebsetSearchBehavior, WebsetsTeamInfo } from "./schemas.js";

export type ExaClient = {
  /**
   * Perform a search with an Exa prompt-engineered query and retrieve a list of relevant results. Optionally get contents.
   */
  search: (input: {
    includeDomains?: (string)[] | null;
    excludeDomains?: (string)[] | null;
    startPublishedDate?: string | null;
    endPublishedDate?: string | null;
    numResults?: number | null;
    moderation?: boolean | null;
    contents?: ContentsOptions | null;
    /** The query string for the search. */
    query: string;
    additionalQueries?: (string)[] | null;
    /** The search mode to use. Defaults to `auto`, a balanced mode recommended for most applications.  - `auto`: The default. A balanced mode that optimizes for both quality and speed and is recommended for most applications. - `lite`: Low-cost, low-latency search for real-time and interactive experiences such as chat, voice agents, and autocomplete. Accepts only `query` (a single string), `objective`, `userIdentifier`, `metadata`, `category`, `numResults`, `contents.highlights`, `contents.text`, `contents.snapshotAsOf`, `userLocation`, `includeDomains`, `excludeDomains`, `startPublishedDate`, `endPublishedDate`, `moderation`, `compliance`, and `decisions`. A request that sets any other parameter is rejected. Lite serves content directly from Exa’s regularly refreshed search index, without fetching pages at query time. Freshness options that require live fetching are not supported. - `deep-lite`: Performs lightweight research with synthesized results and a consistent 4-second latency, lower than full deep search. - `deep`: Conducts comprehensive multi-step research with synthesis. - `instant`: Legacy. Use `lite` instead. Runs a minimum-latency search that trades some search depth for speed. Unlike `lite`, it accepts every search parameter. - `fast`: Legacy. Use `lite` instead. Runs a reduced-latency search for user-facing and interactive workflows. Unlike `lite`, it accepts every search parameter. - `deep-reasoning`: Legacy. Use `deep` instead. Runs `deep` with stronger reasoning at each step, for complex analysis and decision-making tasks. For agentic, multi-step research, use the Agent API. */
    type?: string | string | string | string | string | string | string | string | null;
    /** Legacy. Use `query` instead. Focuses results on one kind of page. In new integrations, describe the kind of page you want in the query, such as "10-K filings" or "peer-reviewed papers". `company` and `people` do not support `startPublishedDate` or `endPublishedDate`, and `people` also does not support `excludeDomains`. Requests that set an unsupported filter return a 400 error. */
    category?: "company" | "publication" | "news" | "personal site" | "financial report" | "people" | null;
    userLocation?: string | { country: string } | { country?: string; latitude: number; longitude: number } | null;
    compliance?: "hipaa" | null;
    outputSchema?: OutputSchemaText | OutputSchemaObject | null;
    /** The broader goal this search serves: the task the caller is working on, beyond the query itself. When exposing this field to an agent as a tool parameter, describe it as: "Goal for this search turn; say which documents should rank first, which should be excluded, and what specific facts or figures to pull from them." */
    objective?: string | null;
    /** An opaque ID your platform assigns to the end user this request is made for, such as a UUID. Lets Exa attribute usage to that end user rather than your whole team. Must not contain personal information such as an email address, phone number, username, or name. Hash such values before sending them. 1 to 64 characters: letters, digits, underscores, and hyphens. Retained even when your team has Zero Data Retention enabled. Does not affect results. */
    userIdentifier?: string | null;
    systemPrompt?: string | null;
    /** Typed questions answered from the search results and returned in `decisions`. */
    decisions?: DecisionsInput | null;
    stream?: boolean | null;
    startCrawlDate?: string | null;
    endCrawlDate?: string | null;
    /** Deprecated. List of strings that must be present in the webpage text of results. Matching is approximate (word-level rather than exact phrase), so a multi-word entry can match pages where its words appear separately. Up to 50 strings, each up to 4096 characters. */
    includeText?: (string)[] | null;
    /** Deprecated. List of strings that must not be present in the webpage text of results. Matching is approximate (word-level rather than exact phrase). Up to 50 strings, each up to 4096 characters. */
    excludeText?: (string)[] | null;
    context?: boolean | { maxCharacters?: number } | null;
  }) => Promise<ReadableStream<Uint8Array>>;

  /**
   * Extract text, highlights, summaries, and metadata from a list of URLs, including PDFs. Returns cached content when available and fetches uncached URLs live.
   */
  getContents: (input: {
    body: ContentsRequest;
  }) => Promise<ContentsResponse>;

  /**
   * Performs a search based on the query and generates either a direct answer or a detailed summary with citations, depending on the query type.
   */
  answer: (input: {
    /** Natural-language question or instructions for the request. */
    query: string;
    /** If true, the response is returned as a server-sent events (SSE) stream. */
    stream?: boolean;
    /** If true, returns full page text with default settings. If false, disables text return. */
    text?: boolean;
    /** The model used to generate the answer. */
    model?: "exa" | "exa-pro" | "exa-research" | "exa-fast";
    /** Additional instructions that guide generated output or agent behavior. Use this for source preferences, novelty constraints, duplication constraints, or other behavior guidance. */
    systemPrompt?: string;
    userLocation?: string | { country: string } | { country?: string; latitude: number; longitude: number } | null;
    /** A [JSON Schema Draft 7](https://json-schema.org/draft-07) specification for the desired answer structure. When provided, the answer is returned as a structured object matching the schema instead of a plain string. */
    outputSchema?: { type?: string; properties?: { [key: string]: JsonValue | undefined }; required?: (string)[]; description?: string; additionalProperties?: boolean; [key: string]: JsonValue | string | { [key: string]: JsonValue | undefined } | (string)[] | boolean | undefined };
    /** An opaque ID your platform assigns to the end user this request is made for, such as a UUID. Lets Exa attribute usage to that end user rather than your whole team. Must not contain personal information such as an email address, phone number, username, or name. Hash such values before sending them. 1 to 64 characters: letters, digits, underscores, and hyphens. Retained even when your team has Zero Data Retention enabled. Does not affect results. */
    userIdentifier?: string | null;
  }) => Promise<ReadableStream<Uint8Array>>;

  /**
   * Lists all monitors for the authenticated team. Supports filtering by status and cursor-based pagination.
   */
  listMonitors: (input: {
    /** Defaults to search monitors. Pass url for URL monitors or all for both. */
    type?: string | string | string;
    /** Filter monitors by status */
    status?: "active" | "paused" | "disabled";
    /** Pagination cursor from a previous response */
    cursor?: string;
    /** Number of results per page */
    limit?: number;
    /** Filter monitors by name (case-insensitive substring match) */
    name?: string;
    /** Filter monitors by metadata key-value pairs (exact match, AND semantics). Use bracket notation: `metadata[key]=value`. */
    metadata?: { [key: string]: string | undefined };
  }) => Promise<ListSearchMonitorsResponse>;

  /**
   * Creates a Monitor that runs an Exa search on a schedule and sends new results to your webhook. Each run searches recent content and drops results that match what earlier runs already returned, so your webhook receives only new developments.  The response includes a `webhookSecret` for verifying webhook signatures. It is returned only once, so store it securely.
   */
  createMonitor: (input: {
    body: CreateSearchMonitorParameters | CreateUrlMonitorParameters;
  }) => Promise<CreateSearchMonitorResponse | CreateUrlMonitorResponse>;

  /**
   * Deletes, pauses, or unpauses the monitors that match the filter. Deletion is permanent. `dry_run` defaults to `true`, so a request only previews the first matching batch without modifying monitors. With `dry_run` set to `false`, repeat the request until `has_more` is `false` to process all matches (for `pause` or `unpause`, include `filter.status` such as `active` or `paused` so each repeat advances past already-updated monitors).
   */
  batchMonitors: (input: {
    /** The action to perform on matching monitors. `delete` permanently removes them, `pause` sets their status to paused, and `unpause` sets their status to active. */
    action: "delete" | "pause" | "unpause";
    /** At least one filter field must be provided to prevent accidental bulk operations. */
    filter: { type?: string | string | string; name?: string; status?: "active" | "paused" | "disabled"; metadata?: { [key: string]: string | undefined } };
    /** When `true`, returns the monitors that would be affected without performing the action. Defaults to `true`. */
    dry_run?: boolean;
    /** Maximum number of monitors to process in a single request. Defaults to 50, maximum 500. */
    limit?: number;
  }) => Promise<BatchMonitorsResponse>;

  /**
   * Retrieves a single monitor by its ID.
   */
  getMonitor: (input: {
    /** The monitor ID */
    id: string;
  }) => Promise<SearchMonitor | UrlMonitor>;

  /**
   * Updates an existing monitor. All fields are optional. For `search`, you can send a partial object containing only the fields you want to change. Set `trigger` to `null` to remove the schedule.
   */
  updateMonitor: (input: {
    body: UpdateSearchMonitorParameters | UpdateUrlMonitorParameters | UpdateUrlMonitorTargetsParameters | UpdateUrlMonitorInstructionsParameters;
    /** The monitor ID */
    id: string;
  }) => Promise<SearchMonitor | UrlMonitor>;

  /**
   * Deletes a monitor. This cannot be undone.
   */
  deleteMonitor: (input: {
    /** The monitor ID */
    id: string;
  }) => Promise<SearchMonitor | UrlMonitor>;

  /**
   * Triggers a run immediately, regardless of the schedule. Requires monitor status `active`.
   */
  triggerMonitor: (input: {
    /** The monitor ID */
    id: string;
  }) => Promise<TriggerSearchMonitorResponse>;

  /**
   * Lists all runs for a monitor with cursor-based pagination. Runs are returned in reverse chronological order.
   */
  listRuns: (input: {
    /** The monitor ID */
    id: string;
    /** Pagination cursor from a previous response */
    cursor?: string;
    /** Number of results per page */
    limit?: number;
  }) => Promise<ListSearchMonitorRunsResponse>;

  /**
   * Retrieves a single run by its ID, including its output if the run is completed. For URL monitors, results are paginated (up to `limit`, default 25) with `hasMore` and `nextCursor`.
   */
  getRun: (input: {
    /** The monitor ID */
    id: string;
    /** The run ID */
    runId: string;
    /** Maximum number of URL monitor results to return. */
    limit?: number;
    /** The nextCursor from the same run and hasChange filter. */
    cursor?: string;
    /** Filter results by change status. Set to true for changed URLs only, or false for unchanged and errored URLs. Omit to return all results. */
    hasChange?: boolean;
  }) => Promise<SearchMonitorRun | UrlMonitorRun>;

  /**
   * List Agent runs for your team, ordered from newest to oldest.
   */
  listAgentRuns: (input: {
    /** Number of results per page */
    limit?: number;
    /** Cursor for pagination. Use the `nextCursor` value from the previous run list response. */
    cursor?: AgentRunId;
  }) => Promise<AgentRunList>;

  /**
   * Create an asynchronous Agent run. By default, the API returns the run object immediately. Set `Accept: text/event-stream` to stream run lifecycle events until the run reaches a terminal status.
   */
  createAgentRun: (input: {
    /** Natural-language question or instructions for the request. */
    query: string;
    /** Additional instructions that guide generated output or agent behavior. Use this for source preferences, novelty constraints, duplication constraints, or other behavior guidance. */
    systemPrompt?: string;
    effort?: AgentEffort;
    /** Records to process and records or entities to exclude from the answer. */
    input?: { data?: ({ [key: string]: JsonValue | undefined })[]; exclusion?: ({ [key: string]: JsonValue | undefined })[] };
    outputSchema?: { [key: string]: JsonValue | undefined } | null;
    /** Completed run ID to continue from. Must belong to the same team. */
    previousRunId?: AgentRunId;
    /** Caller-provided metadata stored with the run. */
    metadata?: { [key: string]: string | undefined };
    /** Exa Connect data providers to enable for the run. Each entry enables all of that provider's tools. */
    dataSources?: (AgentDataSource)[];
    budget?: AgentBudget;
    /** An opaque ID your platform assigns to the end user this request is made for, such as a UUID. Lets Exa attribute usage to that end user rather than your whole team. Must not contain personal information such as an email address, phone number, username, or name. Hash such values before sending them. 1 to 64 characters: letters, digits, underscores, and hyphens. Retained even when your team has Zero Data Retention enabled. Does not affect results. */
    userIdentifier?: string | null;
    /** Lets the Agent use a cloud browser during the run when search and page contents can't answer. Only used with `auto` and `ultra` effort. Off by default. */
    browse?: boolean;
    /** Set to `text/event-stream` to receive server-sent events. */
    Accept?: "application/json" | "text/event-stream";
    /** Comma-separated beta feature tokens for opting into experimental features. */
    "Exa-Beta"?: string;
  }, options?: { headers?: { Accept?: "application/json" | "text/event-stream"; "Exa-Beta"?: string } }) => Promise<ReadableStream<Uint8Array>>;

  /**
   * Retrieve a single Agent run by ID.
   */
  getAgentRun: (input: {
    /** Agent run ID. */
    id: AgentRunId;
  }) => Promise<AgentRun>;

  /**
   * Delete a stored Agent run.
   */
  deleteAgentRun: (input: {
    /** Agent run ID. */
    id: AgentRunId;
  }) => Promise<DeleteAgentRunResponse>;

  /**
   * Cancel a queued or running Agent run immediately without returning any results. You are billed for usage accrued before cancellation. If the run has already reached a terminal status, the API returns the existing run.
   */
  cancelAgentRun: (input: {
    /** Agent run ID. */
    id: AgentRunId;
  }) => Promise<AgentRun>;

  /**
   * Complete a running Agent run early, returning the results gathered so far. You are billed for usage accrued before the stop. Supported for `high`, `xhigh`, and `ultra` effort runs. If the run has already reached a terminal status, the API returns the existing run.
   */
  stopAgentRun: (input: {
    /** Agent run ID. */
    id: AgentRunId;
  }) => Promise<AgentRun>;

  /**
   * List stored events for an Agent run. Set `Accept: text/event-stream` to replay stored events as server-sent events. Use `cursor` for JSON pagination or `Last-Event-ID` for SSE replay.
   */
  listAgentRunEvents: (input: {
    /** Agent run ID. */
    id: AgentRunId;
    /** Number of results per page */
    limit?: number;
    /** Cursor for pagination. Use the `nextCursor` value from the previous event list response. */
    cursor?: string;
    /** Set to `text/event-stream` to receive server-sent events. */
    Accept?: "application/json" | "text/event-stream";
    /** For SSE replay, return only events after this event ID. */
    "Last-Event-ID"?: string;
  }, options?: { headers?: { Accept?: "application/json" | "text/event-stream"; "Last-Event-ID"?: string } }) => Promise<ReadableStream<Uint8Array>>;

  /**
   * List batches for your team, ordered from newest to oldest.
   */
  listBatches: (input: {
    /** Pagination cursor from a previous response */
    cursor?: string;
    /** Maximum number of batches to return per page. Defaults to 100 when omitted; there is no upper bound. */
    limit?: number;
    /** Return only completed batches, ordered by expiry. Send it on every page request when paginating. */
    status?: string;
    /** Required beta token for the Batch API. */
    "Exa-Beta"?: "batches-2026-06-06";
  }, options?: { headers: { "Exa-Beta": "batches-2026-06-06" } }) => Promise<BatchList>;

  /**
   * Create a batch of requests to run asynchronously. Each request is dispatched to its target route and results are made available for download when the batch completes.
   */
  createBatch: (input: {
    /** The requests to enqueue. Each `customId` must be unique within the batch. */
    requests: (BatchRequestItem)[];
    /** Caller-provided metadata stored with the batch. */
    metadata?: { [key: string]: string | undefined };
    /** Required beta token for the Batch API. */
    "Exa-Beta"?: "batches-2026-06-06";
  }, options?: { headers: { "Exa-Beta": "batches-2026-06-06" } }) => Promise<Batch>;

  /**
   * Retrieve a single batch by ID.
   */
  getBatch: (input: {
    /** Batch ID. */
    id: string;
    /** Required beta token for the Batch API. */
    "Exa-Beta"?: "batches-2026-06-06";
  }, options?: { headers: { "Exa-Beta": "batches-2026-06-06" } }) => Promise<Batch>;

  /**
   * Soft-delete a batch in a terminal status.
   */
  deleteBatch: (input: {
    /** Batch ID. */
    id: string;
    /** Required beta token for the Batch API. */
    "Exa-Beta"?: "batches-2026-06-06";
  }, options?: { headers: { "Exa-Beta": "batches-2026-06-06" } }) => Promise<DeletedBatch>;

  /**
   * Request cancellation of a batch. The batch stops scheduling new requests and drains in-flight work before settling to `cancelled`. Cancelling a batch that is already `cancelling` or `cancelled` is idempotent and returns the batch unchanged. A batch that has already reached a terminal status (`completed` or `expired`) cannot be cancelled and the request fails with a 409.
   */
  cancelBatch: (input: {
    /** Batch ID. */
    id: string;
    /** Required beta token for the Batch API. */
    "Exa-Beta"?: "batches-2026-06-06";
  }, options?: { headers: { "Exa-Beta": "batches-2026-06-06" } }) => Promise<Batch>;

  /**
   * Returns information about the authenticated team, including current concurrency usage and limits.
   */
  teamsMeGet: () => Promise<WebsetsTeamInfo>;

  /**
   * Returns a list of Websets.  You can paginate through the results using the `cursor` parameter.  You can filter results using the `search` parameter to find Websets by ID, external ID, or title.
   */
  websetsList: (input: {
    /** The cursor to paginate through the results */
    cursor?: string;
    /** The number of Websets to return */
    limit?: number;
    /** Search term to filter Websets by ID, external ID, or title */
    search?: string;
  }) => Promise<ListWebsetsResponse>;

  /**
   * Creates a new Webset with optional search, import, and enrichment configurations. The Webset will automatically begin processing once created.  You can specify an `externalId` to reference the Webset with your own identifiers for easier integration.
   */
  websetsCreate: (input: {
    /** Optional name that appears anywhere the Webset is displayed. Leave empty to have Exa generate one automatically. */
    title?: string | null;
    /** Create initial search for the Webset. */
    search?: { query: string; count?: number; entity?: Entity; criteria?: (CreateCriterionParameters)[]; maxPeoplePerCompany?: number; recall?: boolean; exclude?: ({ source: "import" | "webset"; id: string })[]; scope?: ({ source: "import" | "webset"; id: string; relationship?: { definition: string; limit: number } })[] };
    /** Import data from existing Websets and Imports into this Webset. */
    import?: ({ source: "import" | "webset"; id: string; evaluate?: boolean })[];
    /** Enrichments that extract additional data from each Item added to the Webset. */
    enrichments?: (CreateEnrichmentParameters)[];
    /** Global exclusion sources (existing imports or websets) that apply to all operations within this Webset. Any results found within these sources will be omitted across all search and import operations. */
    exclude?: ({ source: "import" | "webset"; id: string })[];
    /** The external identifier for the webset.  You can use this to reference the Webset by your own internal identifiers. */
    externalId?: string;
    /** Set of key-value pairs you want to associate with this object. */
    metadata?: { [key: string]: string | undefined };
  }) => Promise<Webset>;

  /**
   * Returns a Webset by `id` or `externalId`, including its status, searches, imports, enrichments, and monitors.  Pass `expand=items` to include up to the first 100 items in the response.
   */
  websetsGet: (input: {
    /** The id or externalId of the Webset. */
    id: string;
    /** Expand the response with the specified resources */
    expand?: ("items")[];
  }) => Promise<GetWebsetResponse>;

  /**
   * Updates the `title` or `metadata` of a Webset. Searches, imports, and enrichments are managed through their own endpoints.
   */
  websetsUpdate: (input: {
    /** Set of key-value pairs you want to associate with this object. */
    metadata?: { [key: string]: string | undefined } | null;
    /** Optional name that appears anywhere the Webset is displayed. */
    title?: string;
    /** The id or externalId of the Webset */
    id: string;
  }) => Promise<Webset>;

  /**
   * Deletes a Webset.  Once deleted, the Webset and all its Items will no longer be available.
   */
  websetsDelete: (input: {
    /** The id or externalId of the Webset */
    id: string;
  }) => Promise<Webset>;

  /**
   * Cancels all operations being performed on a Webset.  Any enrichment or search will be stopped and the Webset will be marked as `idle`.
   */
  websetsCancel: (input: {
    /** The id or externalId of the Webset */
    id: string;
  }) => Promise<Webset>;

  /**
   * Creates a new Search for the Webset.  The default behavior is to reuse the previous Search results and evaluate them against the new criteria.
   */
  websetsSearchesCreate: (input: {
    /** Number of Items the Search will attempt to find.  The actual number of Items found may be less than this number depending on the query complexity. */
    count: number;
    /** Natural language search query describing what you are looking for.  Be specific and descriptive about your requirements, characteristics, and any constraints that help narrow down the results.  Any URLs provided will be crawled and used as additional context for the search. */
    query: string;
    /** Entity the search returns results for. Detected from the query when omitted. */
    entity?: Entity;
    /** Criteria every Item is evaluated against. Generated from the query when omitted. */
    criteria?: (CreateCriterionParameters)[];
    /** Optional soft cap for people searches. When set, the search will try to include at most this many matching people from the same current employer company. */
    maxPeoplePerCompany?: number;
    /** Imports or Websets whose items are left out of this search's results. */
    exclude?: ({ source: "import" | "webset"; id: string })[];
    /** Limit the search to specific sources (existing imports). Any results found within these sources matching the search criteria will be included in the Webset. */
    scope?: ({ source: "import" | "webset"; id: string; relationship?: { definition: string; limit: number } })[];
    /** Whether to estimate how many relevant results exist for this search. The estimate is returned in the search's `recall` field. */
    recall?: boolean;
    /** How this search interacts with existing items in the Webset:  - **override**: Replace existing items and evaluate all items against new criteria - **append**: Add new items to existing ones, keeping items that match the new criteria */
    behavior?: WebsetSearchBehavior;
    /** Set of key-value pairs you want to associate with this object. */
    metadata?: { [key: string]: string | undefined };
    /** The id of the Webset */
    webset: string;
  }) => Promise<WebsetSearch>;

  /**
   * Gets a Search by id
   */
  websetsSearchesGet: (input: {
    /** The id of the Webset */
    webset: string;
    /** The id of the Search */
    id: string;
  }) => Promise<WebsetSearch>;

  /**
   * Cancels a currently running Search.  You can cancel all searches at once by using the `websets/:webset/cancel` endpoint.
   */
  websetsSearchesCancel: (input: {
    /** The id of the Webset */
    webset: string;
    /** The id of the Search */
    id: string;
  }) => Promise<WebsetSearch>;

  /**
   * Create an Enrichment for a Webset.
   */
  websetsEnrichmentsCreate: (input: {
    /** Provide a description of the enrichment task you want to perform to each Webset Item. */
    description: string;
    /** Format of the enrichment response.  We automatically select the best format based on the description. If you want to explicitly specify the format, you can do so here. */
    format?: WebsetEnrichmentFormat;
    /** When the format is options, the different options for the enrichment agent to choose from. */
    options?: ({ label: string })[];
    /** Set of key-value pairs you want to associate with this object. */
    metadata?: { [key: string]: string | undefined };
    /** The id or externalId of the Webset */
    webset: string;
  }) => Promise<WebsetEnrichment>;

  /**
   * Returns an Enrichment configured on a Webset, including its status, description, format, and options.
   */
  websetsEnrichmentsGet: (input: {
    /** The id or externalId of the Webset */
    webset: string;
    /** The id of the Enrichment */
    id: string;
  }) => Promise<WebsetEnrichment>;

  /**
   * Update an Enrichment configuration for a Webset.
   */
  websetsEnrichmentsUpdate: (input: {
    /** Provide a description of the enrichment task you want to perform to each Webset Item. */
    description?: string;
    /** Format of the enrichment response.  We automatically select the best format based on the description. If you want to explicitly specify the format, you can do so here. */
    format?: WebsetEnrichmentFormat;
    /** When the format is options, the different options for the enrichment agent to choose from. */
    options?: ({ label: string })[];
    /** Set of key-value pairs you want to associate with this object. */
    metadata?: { [key: string]: string | undefined } | null;
    webset: string;
    id: string;
  }) => Promise<undefined>;

  /**
   * When deleting an Enrichment, any running enrichments will be canceled and all existing `enrichment_result` generated by this Enrichment will no longer be available.
   */
  websetsEnrichmentsDelete: (input: {
    /** The id or externalId of the Webset */
    webset: string;
    /** The id of the Enrichment */
    id: string;
  }) => Promise<WebsetEnrichment>;

  /**
   * All running enrichments will be canceled. You can not resume an Enrichment after it has been canceled.
   */
  websetsEnrichmentsCancel: (input: {
    /** The id or externalId of the Webset */
    webset: string;
    /** The id of the Enrichment */
    id: string;
  }) => Promise<WebsetEnrichment>;

  /**
   * Returns a Webset Item.
   */
  websetsItemsGet: (input: {
    /** The id or externalId of the Webset */
    webset: string;
    /** The id of the Webset item */
    id: string;
  }) => Promise<WebsetItem>;

  /**
   * Deletes an Item from the Webset.  This will cancel any enrichment process for it.
   */
  websetsItemsDelete: (input: {
    /** The id or externalId of the Webset */
    webset: string;
    /** The id of the Webset item */
    id: string;
  }) => Promise<WebsetItem>;

  /**
   * Returns a list of Webset Items.  You can paginate through the Items using the `cursor` parameter.
   */
  websetsItemsList: (input: {
    /** The id or externalId of the Webset */
    webset: string;
    /** The cursor to paginate through the results */
    cursor?: string;
    /** The number of results to return */
    limit?: number;
    /** The id of the source */
    sourceId?: string;
  }) => Promise<ListWebsetItemResponse>;

  /**
   * Returns how a search query will be interpreted before you create a Webset, including the detected entity and generated criteria.
   */
  websetsPreview: (input: {
    search: { query: string; entity?: Entity; count?: number };
    /** Whether you want to search for a preview list of items or not */
    querySearch?: boolean;
  }, options?: { query?: { search?: boolean } }) => Promise<PreviewWebsetResponse>;

  /**
   * Lists all monitors for the Webset.
   */
  monitorsList: (input: {
    /** The cursor to paginate through the results */
    cursor?: string;
    /** The number of results to return */
    limit?: number;
    /** The id of the Webset to list monitors for */
    websetId?: string;
  }) => Promise<ListMonitorsResponse>;

  /**
   * To run a recurring Exa search as often as every hour and send new results to your webhook, use the [Monitors API](https://exa.ai/docs/reference/monitors/create-a-monitor). This endpoint creates a Monitor that searches for new Items for a Webset on a `cron` schedule in the given `timezone`, at most once per day.
   */
  monitorsCreate: (input: {
    /** The id of the Webset */
    websetId: string;
    /** How often the monitor will run */
    cadence: MonitorCadence;
    /** Behavior to perform when monitor runs */
    behavior: MonitorBehavior;
    metadata?: { [key: string]: string | undefined };
  }) => Promise<Monitor>;

  /**
   * Gets a specific monitor.
   */
  monitorsGet: (input: {
    /** The id of the Monitor */
    id: string;
  }) => Promise<Monitor>;

  /**
   * Updates a monitor configuration.
   */
  monitorsUpdate: (input: {
    metadata?: { [key: string]: string | undefined };
    /** The status of the monitor. */
    status?: "enabled" | "disabled";
    cadence?: MonitorCadence;
    behavior?: MonitorBehavior;
    /** The id of the Monitor */
    id: string;
  }) => Promise<Monitor>;

  /**
   * Deletes a monitor.
   */
  monitorsDelete: (input: {
    /** The id of the Monitor */
    id: string;
  }) => Promise<Monitor>;

  /**
   * Lists all runs for the Monitor.
   */
  monitorsRunsList: (input: {
    /** The id of the Monitor to list runs for */
    monitor: string;
  }) => Promise<ListMonitorRunsResponse>;

  /**
   * Gets a specific monitor run.
   */
  monitorsRunsGet: (input: {
    /** The id of the Monitor to get the run for */
    monitor: string;
    id: string;
  }) => Promise<MonitorRun>;

  /**
   * Lists all imports for the Webset.
   */
  importsList: (input: {
    /** The cursor to paginate through the results */
    cursor?: string;
    /** The number of results to return */
    limit?: number;
  }) => Promise<ListImportsResponse>;

  /**
   * Creates an Import for your own data. Upload the file to the returned `uploadUrl` before `uploadValidUntil`, 1 hour after creation. Use an Import to enrich its records, to search within them with `scope`, or to leave them out of searches with `exclude`.
   */
  importsCreate: (input: {
    body: CreateImportParameters;
  }) => Promise<CreateImportResponse>;

  /**
   * Gets a specific import.
   */
  importsGet: (input: {
    /** The id of the Import */
    id: string;
  }) => Promise<Import>;

  /**
   * Updates a import configuration.
   */
  importsUpdate: (input: {
    metadata?: { [key: string]: string | undefined };
    title?: string;
    /** The id of the Import */
    id: string;
  }) => Promise<Import>;

  /**
   * Deletes a import.
   */
  importsDelete: (input: {
    /** The id of the Import */
    id: string;
  }) => Promise<Import>;

  /**
   * Returns the active Webhooks for your team.  You can paginate through the results using the `cursor` parameter.
   */
  webhooksList: (input: {
    /** The cursor to paginate through the results */
    cursor?: string;
    /** The number of results to return */
    limit?: number;
  }) => Promise<ListWebhooksResponse>;

  /**
   * Creates a Webhook that delivers the selected events to your URL as they occur.  The response includes the signing `secret` used to verify deliveries; it is only returned on creation.
   */
  webhooksCreate: (input: {
    /** The events to trigger the webhook */
    events: (EventType)[];
    /** The URL to send the webhook to */
    url: string;
    /** Set of key-value pairs you want to associate with this object. */
    metadata?: { [key: string]: string | undefined };
  }) => Promise<Webhook>;

  /**
   * Returns a Webhook by id, including its status, subscribed events, target URL, and metadata. The signing `secret` is not returned.
   */
  webhooksGet: (input: {
    /** The id of the webhook */
    id: string;
  }) => Promise<Webhook>;

  /**
   * Updates the target URL, subscribed events, or metadata of a Webhook. Omitted fields are left unchanged.
   */
  webhooksUpdate: (input: {
    /** The events to trigger the webhook */
    events?: (EventType)[];
    /** The URL to send the webhook to */
    url?: string;
    /** Set of key-value pairs you want to associate with this object. */
    metadata?: { [key: string]: string | undefined };
    /** The id of the webhook */
    id: string;
  }) => Promise<Webhook>;

  /**
   * Deletes a Webhook. Its status becomes `inactive`, which stops future webhook deliveries to its URL.
   */
  webhooksDelete: (input: {
    /** The id of the webhook */
    id: string;
  }) => Promise<Webhook>;

  /**
   * List all attempts made by a Webhook ordered in descending order.
   */
  webhooksAttemptsList: (input: {
    /** The ID of the webhook */
    id: string;
    /** The cursor to paginate through the results */
    cursor?: string;
    /** The number of results to return */
    limit?: number;
    eventType?: EventType;
    /** Filter attempts by their success status */
    successful?: boolean;
  }) => Promise<ListWebhookAttemptsResponse>;

  /**
   * List all events that have occurred in the system.  You can paginate through the results using the `cursor` parameter.
   */
  eventsList: (input: {
    /** The cursor to paginate through the results */
    cursor?: string;
    /** The number of results to return */
    limit?: number;
    /** The types of events to filter by */
    types?: ("webset.created" | "webset.deleted" | "webset.paused" | "webset.idle" | "webset.search.created" | "webset.search.canceled" | "webset.search.completed" | "webset.search.updated" | "import.created" | "import.completed" | "webset.item.created" | "webset.item.enriched" | "monitor.created" | "monitor.updated" | "monitor.deleted" | "monitor.run.created" | "monitor.run.completed" | "webset.export.created" | "webset.export.completed")[];
    /** Filter events created before or at this timestamp (inclusive). Must be a valid ISO 8601 datetime string. All times are in UTC. */
    createdBefore?: string;
    /** Filter events created after or at this timestamp (inclusive). Must be a valid ISO 8601 datetime string. All times are in UTC. */
    createdAfter?: string;
  }) => Promise<ListEventsResponse>;

  /**
   * Get a single Event by id.  You can subscribe to Events by creating a Webhook.
   */
  eventsGet: (input: {
    /** The id of the event */
    id: string;
  }) => Promise<Event>;
};

export * from "./schemas.js";
