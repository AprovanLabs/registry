export type SearchRequest = {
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
};

/** Any JSON value. */
export type JsonValue = null | boolean | number | string | (JsonValue)[] | { [key: string]: JsonValue | undefined };

export type ContentsOptions = {
  text?: boolean | { maxCharacters?: number | null; includeHtmlTags?: boolean | null; linkStyle?: string | string | null; verbosity?: "compact" | "standard" | "full" | null; includeSections?: ("header" | "navigation" | "banner" | "body" | "sidebar" | "footer" | "metadata")[] | null; excludeSections?: ("header" | "navigation" | "banner" | "body" | "sidebar" | "footer" | "metadata")[] | null } | null;
  highlights?: boolean | { query?: string | null; verbosity?: "low" | "medium" | "high" | null; dynamic?: boolean | null; maxCharacters?: number | null; numSentences?: number | null; highlightsPerUrl?: number | null } | null;
  summary?: { query?: string | null; schema?: { [key: string]: JsonValue | undefined } | null } | null;
  extras?: { links?: number | null; imageLinks?: number | null; richImageLinks?: number | null; richLinks?: number | null; codeBlocks?: number | null } | null;
  livecrawlTimeout?: number | null;
  maxAgeHours?: number | null;
  snapshotAsOf?: string | string | null;
  context?: boolean | { maxCharacters?: number } | null;
  livecrawl?: "never" | "always" | "fallback" | "preferred" | null;
  /** Deprecated. Use `snapshotAsOf` instead. Alias of snapshotAsOf with identical behavior. */
  crawledBeforeDate?: string | null;
  subpages?: number | null;
  subpageTarget?: string | (string)[] | null;
};

export type OutputSchemaText = {
  type: string;
  description?: string;
};

export type OutputSchemaObject = {
  type: string;
  description?: string;
  properties?: { [key: string]: JsonValue | undefined };
  required?: (string)[];
  additionalProperties?: boolean;
  [key: string]: JsonValue | string | { [key: string]: JsonValue | undefined } | (string)[] | boolean | undefined;
};

/** Typed questions answered from the search results and returned in `decisions`, beside the usual `results`. Works with every search type, including `lite`. Not available under HIPAA, including `compliance: "hipaa"`. Such a request is rejected with a 400. When the query, `decisions.decisionPrompt` and `decisions.questions` together are too long to judge beside the results, the request is rejected with a 400 naming what to shorten. */
export type DecisionsInput = {
  /** 1 to 100 named questions. Each answer is returned under the question's name. Names are 1 to 64 letters, digits, underscores or hyphens. A question's name, instructions and criteria together are at most 5,000 characters, and all questions' together at most 15,000. */
  questions: { [key: string]: DecisionQuestion | undefined };
  /** Guidance applied to every question, such as which company the questions are about or which sources count as evidence. At most 5,000 characters. */
  decisionPrompt?: string;
};

export type DecisionQuestion = DecisionNoulQuestion | DecisionChoiceQuestion | DecisionScoreQuestion;

/** A yes/no question, written as a statement that is true or false. Answered with the probability that it is true. */
export type DecisionNoulQuestion = {
  type: string;
  /** What to decide, in plain language. */
  instructions: string;
  /** What makes the statement true and what makes it false. */
  criteria?: { true: string; false: string };
};

/** A pick among named options. Answered with one option, a probability for each and a confidence. */
export type DecisionChoiceQuestion = {
  type: string;
  /** What to decide, in plain language. */
  instructions: string;
  /** 2 to 255 options. Each key is an option the answer can return, and each value describes when it applies. */
  criteria: { [key: string]: string | undefined };
};

/** A rating against ordered levels. Answered with the probability-weighted mean of the level indices, a probability for each level and a confidence. */
export type DecisionScoreQuestion = {
  type: string;
  /** What to decide, in plain language. */
  instructions: string;
  /** 2 to 10 levels, lowest first. Levels are indexed from 0. */
  criteria: (string)[];
};

/** Provide either `ids` or `urls`, but not both. */
export type ContentsRequest = {
  /** Document IDs obtained from searches. */
  ids?: (string)[];
  /** URLs to crawl (backwards compatible with the `ids` parameter). */
  urls?: (string)[];
  compliance?: "hipaa" | null;
  /** An opaque ID your platform assigns to the end user this request is made for, such as a UUID. Lets Exa attribute usage to that end user rather than your whole team. Must not contain personal information such as an email address, phone number, username, or name. Hash such values before sending them. 1 to 64 characters: letters, digits, underscores, and hyphens. Retained even when your team has Zero Data Retention enabled. Does not affect results. */
  userIdentifier?: string | null;
  text?: boolean | { maxCharacters?: number | null; includeHtmlTags?: boolean | null; linkStyle?: string | string | null; verbosity?: "compact" | "standard" | "full" | null; includeSections?: ("header" | "navigation" | "banner" | "body" | "sidebar" | "footer" | "metadata")[] | null; excludeSections?: ("header" | "navigation" | "banner" | "body" | "sidebar" | "footer" | "metadata")[] | null } | null;
  highlights?: boolean | { query?: string | null; verbosity?: "low" | "medium" | "high" | null; dynamic?: boolean | null; maxCharacters?: number | null; numSentences?: number | null; highlightsPerUrl?: number | null } | null;
  summary?: { query?: string | null; schema?: { [key: string]: JsonValue | undefined } | null } | null;
  extras?: { links?: number | null; imageLinks?: number | null; richImageLinks?: number | null; richLinks?: number | null; codeBlocks?: number | null } | null;
  livecrawlTimeout?: number | null;
  maxAgeHours?: number | null;
  snapshotAsOf?: string | string | null;
  subpages?: number | null;
  subpageTarget?: string | (string)[] | null;
  context?: boolean | { maxCharacters?: number } | null;
  livecrawl?: "never" | "always" | "fallback" | "preferred" | null;
  /** Deprecated. Use `snapshotAsOf` instead. Alias of snapshotAsOf with identical behavior. */
  crawledBeforeDate?: string | null;
};

export type AnswerRequest = {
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
};

export type CreateSearchMonitorParameters = {
  type?: string;
  url?: unknown;
  /** An optional name for the monitor */
  name?: string;
  search: SearchMonitorSearch;
  trigger?: SearchMonitorTrigger;
  outputSchema?: SearchMonitorOutputSchema;
  /** Optional key-value metadata. Echoed back in webhook deliveries so you can route updates to systems like Slack. */
  metadata?: { [key: string]: string | undefined };
  webhook: SearchMonitorWebhook;
};

export type SearchMonitorSearch = {
  /** The query string for the search. */
  query: string;
  /** Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact support@exa.ai to discuss higher limits. */
  numResults?: number;
  /** Restrict search results to these domains. */
  includeDomains?: (string)[];
  /** Exclude these domains from search results. */
  excludeDomains?: (string)[];
  contents?: SearchMonitorContents;
};

/** Content extraction options applied to each search result. All fields are optional. */
export type SearchMonitorContents = {
  /** Text extraction options for each result. */
  text?: boolean | { maxCharacters?: number | null; includeHtmlTags?: boolean | null; verbosity?: "compact" | "standard" | "full" | null; includeSections?: ("header" | "navigation" | "banner" | "body" | "sidebar" | "footer" | "metadata")[] | null; excludeSections?: ("header" | "navigation" | "banner" | "body" | "sidebar" | "footer" | "metadata")[] | null };
  /** Text snippets the LLM identifies as most relevant from each page. */
  highlights?: boolean | { query?: string | null; verbosity?: "low" | "medium" | "high" | null; dynamic?: boolean | null; maxCharacters?: number | null; numSentences?: number | null; highlightsPerUrl?: number | null };
  /** Return an LLM-generated summary. Pass `true` for defaults, or an object with `query`. */
  summary?: boolean | SummaryWithMaxTokensOptions;
  /** Extra parameters to pass. */
  extras?: { links?: number | null; imageLinks?: number | null; richImageLinks?: number | null; richLinks?: number | null; codeBlocks?: number | null };
  /** The timeout for livecrawling in milliseconds. */
  livecrawlTimeout?: number;
  /** Maximum age of cached content, in hours, up to 720. Cached content younger than this is used, and older pages are fetched fresh. If that fetch fails, the latest cached copy, when there is one, is returned instead, whatever its age. `0` returns live content, fetched within the last 60 seconds. `-1` always uses the cache. By default, only cached content of any age is used. */
  maxAgeHours?: number;
  /** Filter out results with no content */
  filterEmptyResults?: boolean;
  /** The number of subpages to crawl. The actual number crawled may be limited by system constraints. */
  subpages?: number;
  /** Term to find specific subpages of search results. Can be a single string or an array of strings. */
  subpageTarget?: string | (string)[];
  /** Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string. */
  context?: boolean | { maxCharacters?: number };
  /** Deprecated. Use `maxAgeHours` instead. Does not guarantee freshly fetched content. Cannot be combined with `maxAgeHours`. */
  livecrawl?: "never" | "always" | "fallback" | "preferred" | string;
};

export type SummaryWithMaxTokensOptions = {
  query?: string | null;
  /** Deprecated. Maximum tokens for the generated summary. */
  maxTokens?: number;
};

export type SearchMonitorTrigger = {
  /** The type of trigger. Currently only `interval` is supported. */
  type: string;
  /** A duration string specifying how often the monitor runs (e.g., "1h", "6h", "1d", "7d"). Single-unit only. Minimum interval is 1 hour. The schedule is anchored to the monitor's creation time (e.g., a daily monitor created at 2:30 PM runs daily around 2:30 PM). */
  period: string;
};

/** Controls the format of the run output. Defaults to `{ "type": "text" }` if not specified. When `type` is `"text"`, the output is a plain text summary. When `type` is `"object"`, the output is structured JSON. If no `properties` are specified with `"object"` type, a schema is inferred automatically; otherwise the output adheres to the provided schema. */
export type SearchMonitorOutputSchema = OutputSchemaText | OutputSchemaObject | null;

export type SearchMonitorWebhook = {
  /** The HTTPS URL to receive webhook events. Must be a public host. Localhost, private IP ranges, `.local` domains, `example.com` and its subdomains are rejected. */
  url: string;
  /** Which events to subscribe to. Defaults to all events if not specified. */
  events?: ("monitor.created" | "monitor.updated" | "monitor.deleted" | "monitor.run.created" | "monitor.run.completed")[];
};

export type CreateUrlMonitorParameters = {
  /** An optional name for the monitor */
  name?: string;
  trigger?: SearchMonitorTrigger;
  /** Optional key-value metadata. Echoed back in webhook deliveries so you can route updates to systems like Slack. */
  metadata?: { [key: string]: string | undefined };
  webhook: SearchMonitorWebhook;
  type: string;
  /** The HTTP or HTTPS URL to check. */
  url?: string;
  /** Unique pages to check, in response order. Send either url or urls, not both. */
  urls?: (string)[];
  /** Only report changes that satisfy these instructions. Omit to report any text change. Up to 4096 characters. Changing instructions starts a new baseline. Changing only outputSchema preserves it. */
  instructions?: string;
  outputSchema?: SearchMonitorOutputSchema;
};

export type BatchMonitorsRequest = {
  /** The action to perform on matching monitors. `delete` permanently removes them, `pause` sets their status to paused, and `unpause` sets their status to active. */
  action: "delete" | "pause" | "unpause";
  /** At least one filter field must be provided to prevent accidental bulk operations. */
  filter: { type?: string | string | string; name?: string; status?: "active" | "paused" | "disabled"; metadata?: { [key: string]: string | undefined } };
  /** When `true`, returns the monitors that would be affected without performing the action. Defaults to `true`. */
  dry_run?: boolean;
  /** Maximum number of monitors to process in a single request. Defaults to 50, maximum 500. */
  limit?: number;
};

export type UpdateSearchMonitorParameters = {
  type?: unknown;
  url?: unknown;
  /** Update the monitor name */
  name?: string | null;
  /** Update the monitor status (can only set to `active` or `paused`) */
  status?: "active" | "paused";
  /** Partial search params to merge. All fields are optional for updates. */
  search?: { query?: string; numResults?: number; includeDomains?: (string)[]; excludeDomains?: (string)[]; contents?: SearchMonitorContents };
  /** Update the schedule. Set to null to remove the schedule. */
  trigger?: { type?: string; period?: string } | null;
  outputSchema?: SearchMonitorOutputSchema;
  /** Update metadata. Set to null to remove. Echoed back in webhook deliveries so you can route updates to systems like Slack. */
  metadata?: { [key: string]: string | undefined } | null;
  /** Partial webhook params to merge. All fields are optional for updates. */
  webhook?: { url?: string; events?: ("monitor.created" | "monitor.updated" | "monitor.deleted" | "monitor.run.created" | "monitor.run.completed")[] };
  urls?: unknown;
  instructions?: unknown;
};

/** Updates a URL monitor. The monitor type cannot be changed. */
export type UpdateUrlMonitorParameters = {
  /** Update the monitor status (can only set to `active` or `paused`) */
  status?: "active" | "paused";
  /** Update metadata. Set to null to remove. Echoed back in webhook deliveries so you can route updates to systems like Slack. */
  metadata?: { [key: string]: string | undefined } | null;
  /** Partial webhook params to merge. All fields are optional for updates. */
  webhook?: { url?: string; events?: ("monitor.created" | "monitor.updated" | "monitor.deleted" | "monitor.run.created" | "monitor.run.completed")[] };
  /** Update the monitor name */
  name?: string;
  /** The HTTP or HTTPS URL to check. */
  url: string;
  /** What changes to report. Set to null to clear the instructions. */
  instructions?: string | null;
  /** Update the schedule. Set to null to remove the schedule. */
  trigger?: SearchMonitorTrigger | null;
  outputSchema?: SearchMonitorOutputSchema;
};

export type UpdateUrlMonitorTargetsParameters = {
  /** Update the monitor status (can only set to `active` or `paused`) */
  status?: "active" | "paused";
  /** Update metadata. Set to null to remove. Echoed back in webhook deliveries so you can route updates to systems like Slack. */
  metadata?: { [key: string]: string | undefined } | null;
  /** Partial webhook params to merge. All fields are optional for updates. */
  webhook?: { url?: string; events?: ("monitor.created" | "monitor.updated" | "monitor.deleted" | "monitor.run.created" | "monitor.run.completed")[] };
  /** Update the monitor name */
  name?: string;
  /** Unique pages to check, in response order. Send either url or urls, not both. */
  urls: (string)[];
  /** What changes to report. Set to null to clear the instructions. */
  instructions?: string | null;
  /** Update the schedule. Set to null to remove the schedule. */
  trigger?: SearchMonitorTrigger | null;
  outputSchema?: SearchMonitorOutputSchema;
};

export type UpdateUrlMonitorInstructionsParameters = {
  /** Update the monitor status (can only set to `active` or `paused`) */
  status?: "active" | "paused";
  /** Update metadata. Set to null to remove. Echoed back in webhook deliveries so you can route updates to systems like Slack. */
  metadata?: { [key: string]: string | undefined } | null;
  /** Partial webhook params to merge. All fields are optional for updates. */
  webhook?: { url?: string; events?: ("monitor.created" | "monitor.updated" | "monitor.deleted" | "monitor.run.created" | "monitor.run.completed")[] };
  /** Update the monitor name */
  name?: string;
  /** What changes to report. Set to null to clear the instructions. */
  instructions: string | null;
  /** Update the schedule. Set to null to remove the schedule. */
  trigger?: SearchMonitorTrigger | null;
  outputSchema?: SearchMonitorOutputSchema;
};

export type CreateAgentRunRequest = {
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
};

/** Cost and reasoning effort preference for the run. `auto` lets Exa choose the appropriate effort. `ultra` is the highest-effort tier for work where completeness and thoroughness matter more than latency or cost, including large list building, deep multi-source research, and criteria that are hard to verify. */
export type AgentEffort = "minimal" | "low" | "medium" | "high" | "xhigh" | "auto" | "ultra";

/** Agent run ID. New run IDs are returned with the `agent_run_` prefix. */
export type AgentRunId = string;

export type AgentDataSource = {
  /** Exa Connect data provider to enable for the run. All provider tools are available by default. */
  provider: AgentDataSourceProvider;
};

/** Identifier of an Exa Connect data provider, such as `fiber` or `financial_datasets`. A team can use the self-serve providers and any provider enabled for it; requesting any other provider returns a 400. */
export type AgentDataSourceProvider = string;

/** Per-run cost or contact-enrichment limits, depending on effort, and an `ultra` duration limit. */
export type AgentBudget = {
  /** Accepts $1 to $100. For `auto` and `ultra`, caps total run cost with default caps of $5 and $20 respectively. For fixed efforts, caps contact-enrichment calls using the budget remaining after the fixed request price, without limiting research or reasoning steps. Fixed efforts have no default cap, and an explicit cap must cover the fixed request price. */
  maxCostDollars?: number;
  /** Soft wall-clock ceiling for the run in seconds. Accepts 300–10,800 (5 minutes to 3 hours) and applies only to `ultra`. As the run approaches the limit, the agent stops starting new work and returns what it has found with `stopReason: "time_limit_reached"`. */
  maxDurationSeconds?: number;
};

export type CreateBatchRequest = {
  /** The requests to enqueue. Each `customId` must be unique within the batch. */
  requests: (BatchRequestItem)[];
  /** Caller-provided metadata stored with the batch. */
  metadata?: { [key: string]: string | undefined };
};

export type BatchRequestItem = {
  /** Your unique handle for this request; keys the result and must be unique in the batch. */
  customId: string;
  /** HTTP method of the batched request. POST-only in v1. */
  method: string;
  /** Target API route for the request. */
  url: "/search" | "/agent/runs";
  /** Request body for the target route. Must be a JSON object; `stream: true` is not allowed. */
  body: { [key: string]: JsonValue | undefined };
};

export type AnswerStreamTextDeltaChunk = {
  /** Streamed completion choices in the OpenAI chat completions format. */
  choices: ({ index: number; delta: { role?: string; content?: string; refusal?: string | null; [key: string]: JsonValue | string | string | null | undefined }; finish_reason?: string | null; [key: string]: JsonValue | number | { role?: string; content?: string; refusal?: string | null; [key: string]: JsonValue | string | string | null | undefined } | string | null | undefined })[];
  [key: string]: JsonValue | ({ index: number; delta: { role?: string; content?: string; refusal?: string | null; [key: string]: JsonValue | string | string | null | undefined }; finish_reason?: string | null; [key: string]: JsonValue | number | { role?: string; content?: string; refusal?: string | null; [key: string]: JsonValue | string | string | null | undefined } | string | null | undefined })[] | undefined;
};

export type SearchResponse = SearchSynthesisResponse | SearchResultsResponse;

export type SearchSynthesisResponse = {
  /** Unique identifier for the request. */
  requestId?: string;
  /** A list of search results containing title, URL, published date, and author. */
  results: (SearchResultOutput)[];
  costDollars?: CostDollarsOutput;
  /** Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency. */
  searchTime?: number;
  decisions?: SearchDecisionsOutput;
  /** Warnings about the request, such as a field that has no effect. Log them; do not pass them to a model. Omitted when there are none. */
  warnings?: (SearchWarningOutput)[];
  /** Notices about how the results were produced. Pass them to your model with the results. Omitted when there are none. */
  notices?: (SearchNoticeOutput)[];
  output: SearchSynthesisOutputOutput;
  /** Deprecated. May be an empty string. Do not branch on this value. */
  resolvedSearchType?: string;
  /** Deprecated. Use `results[].highlights` or `results[].text` instead. Combined context string from search results. */
  context?: string;
};

export type SearchResultsResponse = {
  /** Unique identifier for the request. */
  requestId?: string;
  /** A list of search results containing title, URL, published date, and author. */
  results: (SearchResultOutput)[];
  costDollars?: CostDollarsOutput;
  /** Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency. */
  searchTime?: number;
  decisions?: SearchDecisionsOutput;
  /** Warnings about the request, such as a field that has no effect. Log them; do not pass them to a model. Omitted when there are none. */
  warnings?: (SearchWarningOutput)[];
  /** Notices about how the results were produced. Pass them to your model with the results. Omitted when there are none. */
  notices?: (SearchNoticeOutput)[];
  /** Deprecated. May be an empty string. Do not branch on this value. */
  resolvedSearchType?: string;
  /** Deprecated. Use `results[].highlights` or `results[].text` instead. Combined context string from search results. */
  context?: string;
};

export type ContentsResponse = {
  /** Unique identifier for the request. */
  requestId?: string;
  results?: (SearchResultOutput)[];
  /** Status information for each requested URL or document ID. */
  statuses?: ({ id: string; status: "success" | "error"; source?: "cached" | "crawled"; error?: { tag?: string; httpStatusCode?: number | null } | null })[];
  costDollars?: CostDollarsOutput;
  /** Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency. */
  searchTime?: number;
  /** Deprecated. Use `results[].highlights` or `results[].text` instead. Combined context string from search results. */
  context?: string;
};

export type AnswerResponse = {
  /** Unique identifier for the request. */
  requestId?: string;
  /** The generated answer based on search results. Returns a string by default, or a structured object matching the provided outputSchema. */
  answer: string | { [key: string]: JsonValue | undefined };
  /** Search results used to generate the answer. */
  citations?: ({ title: string; url: string; publishedDate?: string; author?: string | null; id?: string; image?: string; favicon?: string; text?: string })[];
  costDollars?: CostDollarsOutput;
};

export type CreateSearchMonitorResponse = {
  /** The unique identifier for the monitor */
  id: string;
  /** The type of monitor. */
  type: string;
  /** An optional display name */
  name: string | null;
  /** The status of the monitor. `active` monitors run on schedule and can be triggered manually. `paused` monitors do not run and must be set back to `active` before triggering. `disabled` monitors are auto-disabled after 10 consecutive authentication failures. */
  status: "active" | "paused" | "disabled";
  search: SearchMonitorSearchOutput;
  /** The interval-based schedule for automatic runs. Null if no schedule is set. */
  trigger: SearchMonitorTriggerOutput | null;
  outputSchema: SearchMonitorOutputSchemaOutput;
  /** Optional key-value metadata for your own tracking. Echoed back in webhook deliveries so you can route updates to systems like Slack. */
  metadata: { [key: string]: string | undefined } | null;
  webhook: SearchMonitorWebhookOutput;
  /** When the next scheduled run will occur. Null if no trigger is set. */
  nextRunAt: string | null;
  /** When the monitor was created */
  createdAt: string;
  /** When the monitor was last updated */
  updatedAt: string;
  /** The secret used to verify webhook signatures. This is only returned once at creation time. Store it securely. */
  webhookSecret: string;
};

export type CreateUrlMonitorResponse = {
  /** The unique identifier for the monitor */
  id: string;
  /** The type of monitor. */
  type: string;
  /** An optional display name */
  name: string | null;
  /** The status of the monitor. `active` monitors run on schedule and can be triggered manually. `paused` monitors do not run and must be set back to `active` before triggering. `disabled` monitors are auto-disabled after 10 consecutive authentication failures. */
  status: "active" | "paused" | "disabled";
  /** The interval-based schedule for automatic runs. Null if no schedule is set. */
  trigger: SearchMonitorTriggerOutput | null;
  /** Optional key-value metadata for your own tracking. Echoed back in webhook deliveries so you can route updates to systems like Slack. */
  metadata: { [key: string]: string | undefined } | null;
  webhook: SearchMonitorWebhookOutput;
  /** When the next scheduled run will occur. Null if no trigger is set. */
  nextRunAt: string | null;
  /** When the monitor was created */
  createdAt: string;
  /** When the monitor was last updated */
  updatedAt: string;
  /** The HTTP or HTTPS URL to check. */
  url?: string;
  /** Unique pages to check, in response order. Send either url or urls, not both. */
  urls?: (string)[];
  /** Only report changes that satisfy these instructions. Omit to report any text change. Up to 4096 characters. Changing instructions starts a new baseline. Changing only outputSchema preserves it. */
  instructions?: string;
  outputSchema?: SearchMonitorOutputSchemaOutput;
  /** The secret used to verify webhook signatures. This is only returned once at creation time. Store it securely. */
  webhookSecret: string;
};

export type ListSearchMonitorsResponse = {
  /** The list of monitors */
  data: (SearchMonitor | UrlMonitor)[];
  /** Whether there are more results */
  hasMore: boolean;
  /** Cursor for the next page */
  nextCursor?: string | null;
};

export type SearchMonitor = {
  /** The unique identifier for the monitor */
  id: string;
  /** The type of monitor. */
  type: string;
  /** An optional display name */
  name: string | null;
  /** The status of the monitor. `active` monitors run on schedule and can be triggered manually. `paused` monitors do not run and must be set back to `active` before triggering. `disabled` monitors are auto-disabled after 10 consecutive authentication failures. */
  status: "active" | "paused" | "disabled";
  search: SearchMonitorSearchOutput;
  /** The interval-based schedule for automatic runs. Null if no schedule is set. */
  trigger: SearchMonitorTriggerOutput | null;
  outputSchema: SearchMonitorOutputSchemaOutput;
  /** Optional key-value metadata for your own tracking. Echoed back in webhook deliveries so you can route updates to systems like Slack. */
  metadata: { [key: string]: string | undefined } | null;
  webhook: SearchMonitorWebhookOutput;
  /** When the next scheduled run will occur. Null if no trigger is set. */
  nextRunAt: string | null;
  /** When the monitor was created */
  createdAt: string;
  /** When the monitor was last updated */
  updatedAt: string;
};

export type UrlMonitor = {
  /** The unique identifier for the monitor */
  id: string;
  /** The type of monitor. */
  type: string;
  /** An optional display name */
  name: string | null;
  /** The status of the monitor. `active` monitors run on schedule and can be triggered manually. `paused` monitors do not run and must be set back to `active` before triggering. `disabled` monitors are auto-disabled after 10 consecutive authentication failures. */
  status: "active" | "paused" | "disabled";
  /** The interval-based schedule for automatic runs. Null if no schedule is set. */
  trigger: SearchMonitorTriggerOutput | null;
  /** Optional key-value metadata for your own tracking. Echoed back in webhook deliveries so you can route updates to systems like Slack. */
  metadata: { [key: string]: string | undefined } | null;
  webhook: SearchMonitorWebhookOutput;
  /** When the next scheduled run will occur. Null if no trigger is set. */
  nextRunAt: string | null;
  /** When the monitor was created */
  createdAt: string;
  /** When the monitor was last updated */
  updatedAt: string;
  /** The HTTP or HTTPS URL to check. */
  url?: string;
  /** Unique pages to check, in response order. Send either url or urls, not both. */
  urls?: (string)[];
  /** Only report changes that satisfy these instructions. Omit to report any text change. Up to 4096 characters. Changing instructions starts a new baseline. Changing only outputSchema preserves it. */
  instructions?: string;
  outputSchema?: SearchMonitorOutputSchemaOutput;
};

export type BatchMonitorsResponse = {
  /** The action that was performed */
  action: "delete" | "pause" | "unpause";
  /** The number of monitors affected by the action */
  affected: number;
  /** The IDs of the monitors that were affected */
  ids: (string)[];
  /** Whether this was a dry run */
  dry_run: boolean;
  /** Whether there are more monitors matching the filter. If `true`, repeat the request to process the next batch (for `pause` or `unpause`, include `filter.status` so each repeat advances past already-updated monitors). */
  has_more: boolean;
};

export type TriggerSearchMonitorResponse = {
  /** Whether the monitor was successfully triggered */
  triggered: boolean;
};

export type ListSearchMonitorRunsResponse = {
  /** The list of runs */
  data: (SearchMonitorRun | UrlMonitorRun)[];
  /** Whether there are more results */
  hasMore: boolean;
  /** Cursor for the next page */
  nextCursor?: string | null;
};

export type SearchMonitorRun = {
  /** The unique identifier for the run */
  id: string;
  /** The monitor this run belongs to */
  monitorId: string;
  /** The type of monitor that produced the run. */
  type: string;
  /** The status of the run */
  status: "pending" | "running" | "completed" | "failed" | "cancelled";
  /** The output of the run. Null until the run completes. */
  output: SearchMonitorRunOutput | null;
  /** The reason the run failed. Null unless status is `failed`. `source_not_available` means the search requested a domain Exa cannot return (remove it from the search), and `forbidden` means the request was otherwise not permitted. */
  failReason: "api_key_invalid" | "insufficient_credits" | "invalid_params" | "rate_limited" | "source_not_available" | "forbidden" | "search_unavailable" | "search_failed" | "internal_error" | null;
  /** When the run started executing */
  startedAt: string | null;
  /** When the run completed successfully */
  completedAt: string | null;
  /** When the run failed */
  failedAt: string | null;
  /** When the run was cancelled */
  cancelledAt: string | null;
  /** Total execution time in milliseconds */
  durationMs: number | null;
  /** When the run was created */
  createdAt: string;
  /** When the run was last updated */
  updatedAt: string;
};

export type SearchMonitorRunOutput = {
  /** The search results */
  results?: ({ [key: string]: JsonValue | undefined })[] | null;
  /** Synthesized content from the search results. Shape depends on `outputSchema.type`. */
  content?: JsonValue | null;
  /** Field-level citations with confidence levels */
  grounding?: ({ field: string; citations: ({ url: string; title: string })[]; confidence: "low" | "medium" | "high" })[] | null;
};

export type UrlMonitorRun = {
  /** The unique identifier for the run */
  id: string;
  /** The monitor this run belongs to */
  monitorId: string;
  /** The type of monitor that produced the run. */
  type: string;
  /** The status of the run */
  status: "pending" | "running" | "completed" | "failed" | "cancelled";
  /** The output of the run. Null until the run completes. */
  output: UrlChangeOutput | null;
  /** The reason the run failed. Null unless status is `failed`. `source_not_available` means the search requested a domain Exa cannot return (remove it from the search), and `forbidden` means the request was otherwise not permitted. */
  failReason: "api_key_invalid" | "insufficient_credits" | "invalid_params" | "rate_limited" | "source_not_available" | "forbidden" | "search_unavailable" | "search_failed" | "internal_error" | null;
  /** When the run started executing */
  startedAt: string | null;
  /** When the run completed successfully */
  completedAt: string | null;
  /** When the run failed */
  failedAt: string | null;
  /** When the run was cancelled */
  cancelledAt: string | null;
  /** Total execution time in milliseconds */
  durationMs: number | null;
  /** When the run was created */
  createdAt: string;
  /** When the run was last updated */
  updatedAt: string;
};

/** URL check results in target order. Quiet checks and page errors return hasChange: false with no content or diff. Extracted text must be nonblank. Summaries are limited to 4000 characters. Structured content and complete raw diffs are limited to 24 KiB each. Comparisons also fail above 4096 edits or 1 second of computation. These diff limits apply before instruction filtering. Diff-limit errors advance the baseline after reporting the failure. Other fetch or analysis errors preserve the last successful baseline. Runs complete even if every page has an error. Request-level failures fail the run. Follow nextCursor with GET of the same run to read more results. */
export type UrlChangeOutput = {
  results: ({ url: string; statusCode: number | null; fetchedAt: string | null; previousFetchedAt: string | null; hasChange: boolean; error?: { tag: string } } | { url: string; statusCode: number | null; fetchedAt: string | null; previousFetchedAt: string | null; hasChange: boolean; content: string | { [key: string]: JsonValue | undefined }; diff: string })[];
  hasMore: boolean;
  nextCursor: string | null;
};

export type AgentRun = {
  id: AgentRunId;
  object: string;
  status: AgentRunStatus;
  /** Why the run stopped. `null` while the run is queued or running. Every reason except `error` and `cancelled` means the run completed and returned what it found. Clients should accept values not listed here. */
  stopReason: AgentStopReason | null;
  /** When the run was created */
  createdAt: string;
  completedAt: string | null;
  request: AgentRunRequest | null;
  /** Why the run failed. `null` unless `status` is `failed`. */
  error: AgentError | null;
  output: AgentRunOutput;
  usage: AgentUsage;
  costDollars: AgentCostDollars;
};

export type AgentRunStatus = "queued" | "running" | "completed" | "failed" | "cancelled";

export type AgentStopReason = string | string | string | string | string | string | string | string | string;

/** Canonicalized request fields stored with the run. */
export type AgentRunRequest = {
  /** Natural-language question or instructions for the request. */
  query?: string;
  /** Additional instructions that guide generated output or agent behavior. Use this for source preferences, novelty constraints, duplication constraints, or other behavior guidance. */
  systemPrompt?: string;
  effort?: AgentEffort;
  input?: { data?: ({ [key: string]: JsonValue | undefined })[]; exclusion?: ({ [key: string]: JsonValue | undefined })[] };
  outputSchema?: { [key: string]: JsonValue | undefined } | null;
  previousRunId?: AgentRunId;
  /** Caller-provided key-value metadata for your own tracking. */
  metadata?: { [key: string]: string | undefined };
  /** Exa Connect data providers configured for the run. */
  dataSources?: (AgentDataSourceOutput)[];
  budget?: AgentBudgetOutput;
  [key: string]: JsonValue | string | AgentEffort | { data?: ({ [key: string]: JsonValue | undefined })[]; exclusion?: ({ [key: string]: JsonValue | undefined })[] } | { [key: string]: JsonValue | undefined } | null | AgentRunId | { [key: string]: string | undefined } | (AgentDataSourceOutput)[] | AgentBudgetOutput | undefined;
};

export type AgentError = {
  type: "INVALID_REQUEST" | "AUTHENTICATION_ERROR" | "RATE_LIMIT_ERROR" | "NOT_FOUND" | "SERVER_ERROR";
  code: "INVALID_REQUEST" | "TEAM_NOT_FOUND" | "RUN_NOT_FOUND" | "PREVIOUS_RUN_NOT_FOUND" | "PREVIOUS_RUN_NOT_COMPLETED" | "CONCURRENCY_LIMIT_REACHED" | "INVALID_OUTPUT_SCHEMA" | "INVALID_DATA_SOURCE" | "FEATURE_UNAVAILABLE_IN_REGION" | "TIMEOUT" | "SERVER_ERROR";
  message: string;
  [key: string]: JsonValue | "INVALID_REQUEST" | "AUTHENTICATION_ERROR" | "RATE_LIMIT_ERROR" | "NOT_FOUND" | "SERVER_ERROR" | "INVALID_REQUEST" | "TEAM_NOT_FOUND" | "RUN_NOT_FOUND" | "PREVIOUS_RUN_NOT_FOUND" | "PREVIOUS_RUN_NOT_COMPLETED" | "CONCURRENCY_LIMIT_REACHED" | "INVALID_OUTPUT_SCHEMA" | "INVALID_DATA_SOURCE" | "FEATURE_UNAVAILABLE_IN_REGION" | "TIMEOUT" | "SERVER_ERROR" | string | undefined;
};

export type AgentRunOutput = {
  /** Natural-language answer or summary. */
  text: string;
  /** JSON shaped by `outputSchema`; fields unsupported by evidence may be `null`. `null` when no schema was provided. */
  structured: JsonValue | null;
  /** Field-level citations emitted by the run. */
  grounding: (AgentGrounding)[];
};

export type AgentGrounding = {
  /** Output field the citations support. */
  field: string;
  citations: (AgentCitation)[];
  confidence?: "low" | "medium" | "high" | null;
};

export type AgentCitation = {
  /** Source URL. */
  url: string;
  /** Source title. */
  title?: string;
};

/** Billed usage for the run. When an `auto` or `ultra` run's metered cost exceeds `budget.maxCostDollars`, the run is billed the budget and each quantity except `dataSources` is scaled down in proportion, so quantities can be fractional. */
export type AgentUsage = {
  agentComputeUnits: number;
  searches: number;
  emails: number;
  phoneNumbers: number;
  dataSources?: AgentDataSourceUsage;
};

/** Per-provider tool call counts for Exa Connect data sources used during the run. Keys are provider names (e.g. `fiber`, `similarweb`). Only providers with non-zero usage are included. */
export type AgentDataSourceUsage = { [key: string]: number | undefined };

export type AgentCostDollars = {
  total: number;
  agentCompute: number;
  search: number;
  emails: number;
  phoneNumbers: number;
  dataSources?: AgentDataSourceCost;
  /** USD billed for the Agent's browser use, included in `total`. Present only when the run recorded browser spend, which can include a failed or timed-out browser attempt. */
  browse?: number;
};

/** Per-provider cost in dollars for Exa Connect data sources used during the run. Keys are provider names (e.g. `fiber`, `similarweb`). Only providers with non-zero usage are included. */
export type AgentDataSourceCost = { [key: string]: number | undefined };

export type AgentRunEvent = {
  /** Event ID within the run. */
  id: string;
  event: "agent_run.created" | "agent_run.started" | "agent_run.completed" | "agent_run.failed" | "agent_run.cancelled";
  data: JsonValue;
  /** When the event was created */
  createdAt: string;
};

export type AgentRunList = {
  object: string;
  data: (AgentRun)[];
  /** Whether there are more results */
  hasMore: boolean;
  nextCursor: AgentRunId | null;
};

export type DeleteAgentRunResponse = {
  id: AgentRunId;
  object: string;
  deleted: boolean;
};

export type AgentRunEventList = {
  object: string;
  data: (AgentRunEvent)[];
  /** Whether there are more results */
  hasMore: boolean;
  nextCursor: string | null;
};

export type Batch = {
  /** Batch ID. New batch IDs are returned with the `batch_` prefix. */
  id: string;
  /** The object type, always `batch`. */
  object: string;
  status: BatchStatus;
  requestCounts: BatchRequestCounts;
  /** When the batch was created. */
  createdAt: string;
  /** When the batch expires, or `null` if it does not expire. */
  expiresAt: string | null;
  /** When the batch reached a terminal status, or `null` while it is still running. */
  endedAt: string | null;
  /** Short-lived download URL for the batch results file (JSONL), or `null` until the batch completes. Fetch it directly, without an API key. Retrieve the batch again for a fresh URL after it expires. */
  resultsUrl: string | null;
  /** Caller-provided key-value metadata for your own tracking. */
  metadata: { [key: string]: string | undefined };
};

/** Lifecycle status of the batch. */
export type BatchStatus = "in_progress" | "completed" | "cancelling" | "cancelled" | "expired";

export type BatchRequestCounts = {
  /** Total requests in the batch. */
  total: number;
  /** Requests that have completed successfully. */
  completed: number;
  /** Requests that have failed. */
  failed: number;
};

export type BatchList = {
  /** The object type, always `list`. */
  object: string;
  /** The page of batches, newest first. */
  data: (Batch)[];
  /** Whether there are more results */
  hasMore: boolean;
  /** Cursor for the next page */
  nextCursor: string | null;
};

export type DeletedBatch = {
  /** ID of the deleted batch. */
  id: string;
  /** The object type, always `batch.deleted`. */
  object: string;
  /** Always `true` for a successful delete. */
  deleted: boolean;
};

export type WebsetsTeamInfo = {
  /** The object type, always `"team"`. */
  object: string;
  /** Unique identifier for the team. */
  id: string;
  /** Name of the team. */
  name: string;
  /** Current concurrency usage. */
  concurrency: { active: number; queued: number };
  /** Concurrency limits for the team. */
  limits: { maxConcurrent: number | null; maxQueued: number | null };
};

/** Schema for each JSON payload emitted in an `/answer` server-sent event stream. Each event is emitted as `data: <json>`. */
export type AnswerStreamChunk = AnswerStreamTextDeltaChunk | AnswerStreamCitationsChunkOutput | AnswerStreamCostChunkOutput | AnswerStreamErrorChunkOutput;

/** Schema for each JSON payload emitted in a `/search` server-sent event stream. Each event is emitted as `data: <json>` and the stream terminates with `data: [DONE]`, which is not represented by this JSON schema. */
export type SearchStreamChunk = SearchStreamTextDeltaChunkOutput | SearchStreamGroundingChunkOutput | SearchStreamResultsChunkOutput | SearchStreamResetChunkOutput | SearchStreamDoneChunkOutput | SearchStreamErrorChunkOutput;

export type SearchResultOutput = {
  /** The title of the search result. */
  title: string;
  /** The URL of the search result. */
  url: string;
  /** An estimate of the creation date, from parsing HTML content, as an ISO 8601 date-time in UTC (`YYYY-MM-DDTHH:mm:ss.sssZ`). A date known only to the day has the time `00:00:00.000Z`. */
  publishedDate?: string;
  /** If available, the author of the content. */
  author?: string | null;
  /** The temporary ID for the document. Useful for the /contents endpoint. */
  id?: string;
  /** The URL of an image associated with the search result, if available. */
  image?: string;
  /** The URL of the favicon for the search result's domain. */
  favicon?: string;
  /** The full content text of the search result. */
  text?: string;
  /** Array of highlights extracted from the search result content. */
  highlights?: (string)[];
  /** Summary of the webpage. */
  summary?: string;
  /** Array of subpages for the search result. */
  subpages?: ({ title: string; url: string; publishedDate?: string; author?: string | null; id?: string; image?: string; favicon?: string })[];
  /** Structured entity data for company, person, publication, or product search results. Returned for supported entity-backed categories and for product listing pages. */
  entities?: (SearchCompanyEntityOutput | SearchPersonEntityOutput | SearchPublicationEntityOutput)[];
  /** Results from extras. Each field is returned only when requested via contents.extras. */
  extras?: { links?: (string)[]; imageLinks?: (string)[]; richImageLinks?: ({ url: string; alt?: string })[]; richLinks?: ({ url: string; anchor?: string })[]; codeBlocks?: ({ text: string; source: string })[] };
};

export type SearchCompanyEntityOutput = {
  /** Stable company entity identifier. */
  id: string;
  /** Entity discriminator. */
  type: string;
  /** Entity schema version. */
  version: number;
  /** Company-specific entity fields. */
  properties: { name: string | null; foundedYear: number | null; description: string | null; workforce: { total: number | null } | null; headquarters: { address: string | null; city: string | null; postalCode: string | null; country: string | null } | null; financials: { revenueAnnual: number | null; fundingTotal: number | null; fundingLatestRound: { name: string | null; date: string | null; amount: number | null } | null } | null; webTraffic: { visitsMonthly: number | null; countryRank: number | null; avgDurationSeconds: number | null; history: ({ value: number; dateFrom: string; dateTo: string })[] } | null; research: { worksCount: number | null; citationCount: number | null; areas: (string)[]; notableWorks: ({ title: string | null; year: number | null; venue: string | null; citationCount: number | null; doi: string | null; id: string | null; type: "article" | "book" | "book-chapter" | "dataset" | "dissertation" | "preprint" | "report" | "review" | null })[]; topResearchers: ({ person: { name: string | null; id: string | null } | null; worksCount: number | null; citationCount: number | null })[] } | null };
};

export type SearchPersonEntityOutput = {
  /** Stable person entity identifier. */
  id: string;
  /** Entity discriminator. */
  type: string;
  /** Entity schema version. */
  version: number;
  /** Person-specific entity fields. */
  properties: { name: string | null; firstName: string | null; lastName: string | null; location: string | null; workHistory: ({ title: string | null; location: string | null; dates: { from: string | null; to: string | null } | null; company: { id: string | null; name: string | null } | null })[]; educationHistory: ({ degree: string | null; dates: { from: string | null; to: string | null } | null; institution: { id: string | null; name: string | null } | null })[]; research: { worksCount: number | null; citationCount: number | null; hIndex: number | null; firstPublicationYear: number | null; latestPublicationYear: number | null; areas: (string)[]; notableWorks: ({ title: string | null; year: number | null; venue: string | null; citationCount: number | null; doi: string | null; id: string | null; type: "article" | "book" | "book-chapter" | "dataset" | "dissertation" | "preprint" | "report" | "review" | null })[] } | null };
};

export type SearchPublicationEntityOutput = {
  /** Stable publication entity identifier. */
  id: string;
  /** Entity discriminator. */
  type: string;
  /** Entity schema version. */
  version: number;
  /** Publication-specific entity fields. */
  properties: { title: string | null; year: number | null; date: string | null; type: "article" | "book" | "book-chapter" | "dataset" | "dissertation" | "preprint" | "report" | "review" | null; language: string | null; citationCount: number | null; authors: ({ name: string | null; id: string | null })[]; referenceCount: number | null; abstract: string | null; doi: string | null };
};

/** Estimated dollar cost of the request. Which fields appear depends on the endpoint. */
export type CostDollarsOutput = {
  /** Estimated total dollar cost for the completed request. This response value is not an invoice record. */
  total?: number;
  /** Estimated search cost by retrieval mode. Some search types report their cost only in `total`. */
  search?: { neural?: number; keyword?: number };
  /** Cost of per-result summaries requested with `contents.summary` on `/search` and `/findSimilar` requests. */
  summary?: number;
  /** Cost breakdown for `/contents` requests. */
  contents?: { text?: number; highlights?: number; summary?: number };
};

/** Answers to the request's `decisions`, judged from the highlights of the top results, up to 20 and no more than `numResults`. Probabilities, scores and confidences have at most 4 decimal places. Returned when `decisions` is set. */
export type SearchDecisionsOutput = {
  /** One answer for every question, keyed by the question's name. */
  answers: { [key: string]: DecisionAnswerOutput | undefined };
};

export type DecisionAnswerOutput = DecisionNoulAnswerOutput | DecisionChoiceAnswerOutput | DecisionScoreAnswerOutput | DecisionRefusalOutput;

export type DecisionNoulAnswerOutput = {
  type: string;
  /** Probability from 0 to 1 that the statement is true. */
  noul: number;
};

export type DecisionChoiceAnswerOutput = {
  type: string;
  /** The most likely option. */
  choice: string;
  /** The probability of each option, keyed by option. */
  probabilities: { [key: string]: number | undefined };
  /** The model's confidence in the answer, from 0 to 1. */
  confidence: number;
};

export type DecisionScoreAnswerOutput = {
  type: string;
  /** Probability-weighted mean of the level indices, from 0 to the number of levels minus 1. Can be fractional. */
  score: number;
  /** Each level's description from the question's `criteria`, keyed by the level's index from 0 as a string. */
  legend: { [key: string]: string | undefined };
  /** The probability of each level, keyed by the level's index as in `legend`. */
  probabilities: { [key: string]: number | undefined };
  /** The model's confidence in the answer, from 0 to 1. */
  confidence: number;
};

/** No answer for this question. Handle it as its own outcome, not as false, the first option or a zero score. */
export type DecisionRefusalOutput = {
  type: string;
};

/** A note about the request itself, for whoever maintains the code that builds it. Log it; do not pass it to a model. A warning never changes the status code or the results. */
export type SearchWarningOutput = {
  /** Machine-readable warning code, UPPER_SNAKE. `IGNORED_FIELD`: the field at `path` is accepted and has no effect. `DECISIONS_UNAVAILABLE`: the decisions could not be made, every question is answered `refusal`, the results are unaffected, and a retry may answer. Codes are an open set: tolerate codes you do not recognize. */
  code: string;
  /** JSON Pointer to the request field the warning is about. */
  path: string;
  /** Human-readable and complete on its own: what to change in the request. */
  message: string;
};

/** A note about how the results were produced, written to be passed to a model with the results. */
export type SearchNoticeOutput = {
  /** Machine-readable notice code. Handle codes you do not recognize without failing. See [notice codes](https://exa.ai/docs/search/best-practices#notice-codes) for what each code means. */
  code: string;
  /** JSON Pointer to the request field the notice is about. */
  path: string;
  /** Human-readable and complete on its own; written to be shown to a model. */
  message: string;
  /** Optional extra context for a harness or model. An open object: no schema is promised for its keys, and it never carries information that `message` lacks. */
  details?: { [key: string]: unknown };
};

/** Synthesized output. Returned when outputSchema is provided. */
export type SearchSynthesisOutputOutput = {
  /** Synthesized content. String by default, or object when outputSchema is provided. */
  content: string | { [key: string]: JsonValue | undefined };
  /** Field-level grounding for synthesized output. */
  grounding: ({ field: string; citations: ({ url: string; title: string })[]; confidence: "low" | "medium" | "high" })[];
};

export type SearchStreamTextDeltaChunkOutput = {
  /** Unique identifier for the request. */
  requestId?: string;
  type: string;
  delta: string;
  choices?: ({ index: number; delta: { role?: string; content?: string; citations?: ({ url: string; title: string; id: string })[] }; finish_reason: string | null })[];
};

export type SearchStreamGroundingChunkOutput = {
  /** Unique identifier for the request. */
  requestId?: string;
  type: string;
  /** Field-level grounding for synthesized output. */
  grounding: ({ field: string; citations: ({ url: string; title: string })[]; confidence: "low" | "medium" | "high" })[];
  citations?: ({ url: string; title: string; id: string })[];
  choices?: ({ index: number; delta: { role?: string; content?: string; citations?: ({ url: string; title: string; id: string })[] }; finish_reason: string | null })[];
};

export type SearchStreamResultsChunkOutput = {
  /** Unique identifier for the request. */
  requestId?: string;
  type: string;
  results: (SearchResultOutput)[];
  /** Warnings about the request, such as a field that has no effect. Log them; do not pass them to a model. Omitted when there are none. */
  warnings?: (SearchWarningOutput)[];
  /** Notices about how the results were produced. Pass them to your model with the results. Omitted when there are none. */
  notices?: (SearchNoticeOutput)[];
};

export type SearchStreamResetChunkOutput = {
  /** Unique identifier for the request. */
  requestId?: string;
  type: string;
  streamReset: boolean;
};

export type SearchStreamDoneChunkOutput = {
  /** Unique identifier for the request. */
  requestId?: string;
  type: string;
  output: SearchSynthesisOutputOutput | null;
  decisions?: SearchDecisionsOutput;
  /** Server-side processing time in milliseconds. May exclude output synthesis time, so it can be lower than end-to-end latency. */
  searchTime: number;
  costDollars?: CostDollarsOutput;
  choices?: ({ index: number; delta: { role?: string; content?: string; citations?: ({ url: string; title: string; id: string })[] }; finish_reason: string | null })[];
};

export type SearchStreamErrorChunkOutput = {
  /** Unique identifier for the request. */
  requestId?: string;
  type: string;
  error: { message: string };
};

export type AnswerStreamCitationsChunkOutput = {
  /** Search results cited by the final streamed answer. */
  citations: ({ title: string; url: string; publishedDate?: string; author?: string | null; id?: string; image?: string; favicon?: string; text?: string })[];
};

export type AnswerStreamCostChunkOutput = {
  costDollars: CostDollarsOutput;
  /** Unique identifier for the request. */
  requestId?: string;
};

export type AnswerStreamErrorChunkOutput = {
  tag: string;
  payload: { error: { code: number; message: string }; requestId?: string };
};

export type SearchMonitorSearchOutput = {
  /** The query string for the search. */
  query: string;
  /** Number of results to return. Limits vary by search type. The maximum public limit is 100 results. Contact support@exa.ai to discuss higher limits. */
  numResults?: number;
  /** Restrict search results to these domains. */
  includeDomains?: (string)[];
  /** Exclude these domains from search results. */
  excludeDomains?: (string)[];
  contents?: SearchMonitorContentsOutput;
};

/** Content extraction options applied to each search result. All fields are optional. */
export type SearchMonitorContentsOutput = {
  /** Text extraction options for each result. */
  text?: boolean | { maxCharacters?: number | null; includeHtmlTags?: boolean | null; verbosity?: "compact" | "standard" | "full" | null; includeSections?: ("header" | "navigation" | "banner" | "body" | "sidebar" | "footer" | "metadata")[] | null; excludeSections?: ("header" | "navigation" | "banner" | "body" | "sidebar" | "footer" | "metadata")[] | null };
  /** Text snippets the LLM identifies as most relevant from each page. */
  highlights?: boolean | { query?: string | null; verbosity?: "low" | "medium" | "high" | null; dynamic?: boolean | null; maxCharacters?: number | null; numSentences?: number | null; highlightsPerUrl?: number | null };
  /** Return an LLM-generated summary. Pass `true` for defaults, or an object with `query`. */
  summary?: boolean | SummaryWithMaxTokensOptionsOutput;
  /** Extra parameters to pass. */
  extras?: { links?: number | null; imageLinks?: number | null; richImageLinks?: number | null; richLinks?: number | null; codeBlocks?: number | null };
  /** The timeout for livecrawling in milliseconds. */
  livecrawlTimeout?: number;
  /** Maximum age of cached content, in hours, up to 720. Cached content younger than this is used, and older pages are fetched fresh. If that fetch fails, the latest cached copy, when there is one, is returned instead, whatever its age. `0` returns live content, fetched within the last 60 seconds. `-1` always uses the cache. By default, only cached content of any age is used. */
  maxAgeHours?: number;
  /** Filter out results with no content */
  filterEmptyResults?: boolean;
  /** The number of subpages to crawl. The actual number crawled may be limited by system constraints. */
  subpages?: number;
  /** Term to find specific subpages of search results. Can be a single string or an array of strings. */
  subpageTarget?: string | (string)[];
  /** Deprecated. Use `highlights` or `text` instead. Returns page contents as a combined context string. */
  context?: boolean | { maxCharacters?: number };
  /** Deprecated. Use `maxAgeHours` instead. Does not guarantee freshly fetched content. Cannot be combined with `maxAgeHours`. */
  livecrawl?: "never" | "always" | "fallback" | "preferred" | string;
};

export type SummaryWithMaxTokensOptionsOutput = {
  query?: string | null;
  /** Deprecated. Maximum tokens for the generated summary. */
  maxTokens?: number;
};

export type SearchMonitorTriggerOutput = {
  /** The type of trigger. Currently only `interval` is supported. */
  type: string;
  /** A duration string specifying how often the monitor runs (e.g., "1h", "6h", "1d", "7d"). Single-unit only. Minimum interval is 1 hour. The schedule is anchored to the monitor's creation time (e.g., a daily monitor created at 2:30 PM runs daily around 2:30 PM). */
  period: string;
};

/** Controls the format of the run output. Defaults to `{ "type": "text" }` if not specified. When `type` is `"text"`, the output is a plain text summary. When `type` is `"object"`, the output is structured JSON. If no `properties` are specified with `"object"` type, a schema is inferred automatically; otherwise the output adheres to the provided schema. */
export type SearchMonitorOutputSchemaOutput = OutputSchemaTextOutput | OutputSchemaObject | null;

export type OutputSchemaTextOutput = {
  type: string;
  description?: string;
};

export type SearchMonitorWebhookOutput = {
  /** The HTTPS URL to receive webhook events. Must be a public host. Localhost, private IP ranges, `.local` domains, `example.com` and its subdomains are rejected. */
  url: string;
  /** Which events to subscribe to. Defaults to all events if not specified. */
  events?: ("monitor.created" | "monitor.updated" | "monitor.deleted" | "monitor.run.created" | "monitor.run.completed")[];
};

export type AgentDataSourceOutput = {
  /** Exa Connect data provider to enable for the run. All provider tools are available by default. */
  provider: AgentDataSourceProvider;
};

/** Per-run cost or contact-enrichment limits, depending on effort, and an `ultra` duration limit. */
export type AgentBudgetOutput = {
  /** Accepts $1 to $100. For `auto` and `ultra`, caps total run cost with default caps of $5 and $20 respectively. For fixed efforts, caps contact-enrichment calls using the budget remaining after the fixed request price, without limiting research or reasoning steps. Fixed efforts have no default cap, and an explicit cap must cover the fixed request price. */
  maxCostDollars?: number;
  /** Soft wall-clock ceiling for the run in seconds. Accepts 300–10,800 (5 minutes to 3 hours) and applies only to `ultra`. As the run approaches the limit, the agent stops starting new work and returns what it has found with `stopReason: "time_limit_reached"`. */
  maxDurationSeconds?: number;
};

export type CreateWebsetParameters = {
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
};

export type Entity = CompanyEntity | PersonEntity | ArticleEntity | ResearchPaperEntity | CustomEntity;

export type CompanyEntity = {
  type: string;
};

export type PersonEntity = {
  type: string;
};

export type ArticleEntity = {
  type: string;
};

export type ResearchPaperEntity = {
  type: string;
};

export type CustomEntity = {
  description: string;
  type: string;
};

export type CreateCriterionParameters = {
  /** The description of the criterion */
  description: string;
};

export type WebsetEnrichmentFormat = "text" | "date" | "number" | "options" | "email" | "phone" | "url";

export type CreateEnrichmentParameters = {
  /** Provide a description of the enrichment task you want to perform to each Webset Item. */
  description: string;
  /** Format of the enrichment response.  We automatically select the best format based on the description. If you want to explicitly specify the format, you can do so here. */
  format?: WebsetEnrichmentFormat;
  /** When the format is options, the different options for the enrichment agent to choose from. */
  options?: ({ label: string })[];
  /** Set of key-value pairs you want to associate with this object. */
  metadata?: { [key: string]: string | undefined };
};

export type UpdateWebsetRequest = {
  /** Set of key-value pairs you want to associate with this object. */
  metadata?: { [key: string]: string | undefined } | null;
  /** Optional name that appears anywhere the Webset is displayed. */
  title?: string;
};

export type CreateWebsetSearchParameters = {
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
};

export type WebsetSearchBehavior = "override" | "append";

export type UpdateEnrichmentParameters = {
  /** Provide a description of the enrichment task you want to perform to each Webset Item. */
  description?: string;
  /** Format of the enrichment response.  We automatically select the best format based on the description. If you want to explicitly specify the format, you can do so here. */
  format?: WebsetEnrichmentFormat;
  /** When the format is options, the different options for the enrichment agent to choose from. */
  options?: ({ label: string })[];
  /** Set of key-value pairs you want to associate with this object. */
  metadata?: { [key: string]: string | undefined } | null;
};

export type PreviewWebsetParameters = {
  search: { query: string; entity?: Entity; count?: number };
};

export type CreateMonitorParameters = {
  /** The id of the Webset */
  websetId: string;
  /** How often the monitor will run */
  cadence: MonitorCadence;
  /** Behavior to perform when monitor runs */
  behavior: MonitorBehavior;
  metadata?: { [key: string]: string | undefined };
};

export type MonitorCadence = {
  /** Cron expression for monitor cadence (must be a valid Unix cron with 5 fields). The schedule must trigger at most once per day. */
  cron: string;
  /** IANA timezone (e.g., "America/New_York") */
  timezone?: string;
};

export type MonitorBehavior = {
  /** Search parameters for each Monitor run. */
  config: { query?: string; criteria?: ({ description: string })[]; entity?: Entity; count: number; behavior?: WebsetSearchBehavior };
  /** Configure the Monitor to find new Items matching your search criteria */
  type: string;
};

export type UpdateMonitor = {
  metadata?: { [key: string]: string | undefined };
  /** The status of the monitor. */
  status?: "enabled" | "disabled";
  cadence?: MonitorCadence;
  behavior?: MonitorBehavior;
};

export type CreateImportParameters = { size: number; count: number; title?: string; format: "csv"; metadata?: { [key: string]: string | undefined }; entity: Entity; csv?: { identifier?: number } };

export type UpdateImport = {
  metadata?: { [key: string]: string | undefined };
  title?: string;
};

export type CreateWebhookParameters = {
  /** The events to trigger the webhook */
  events: (EventType)[];
  /** The URL to send the webhook to */
  url: string;
  /** Set of key-value pairs you want to associate with this object. */
  metadata?: { [key: string]: string | undefined };
};

export type EventType = "webset.created" | "webset.deleted" | "webset.paused" | "webset.idle" | "webset.search.created" | "webset.search.canceled" | "webset.search.completed" | "webset.search.updated" | "import.created" | "import.completed" | "webset.item.created" | "webset.item.enriched" | "monitor.created" | "monitor.updated" | "monitor.deleted" | "monitor.run.created" | "monitor.run.completed" | "webset.export.created" | "webset.export.completed";

export type UpdateWebhookParameters = {
  /** The events to trigger the webhook */
  events?: (EventType)[];
  /** The URL to send the webhook to */
  url?: string;
  /** Set of key-value pairs you want to associate with this object. */
  metadata?: { [key: string]: string | undefined };
};

export type Webset = {
  /** The unique identifier for the webset */
  id: string;
  /** The type of object */
  object: string;
  /** The status of the webset */
  status: "idle" | "pending" | "running" | "paused";
  /** The external identifier for the webset */
  externalId: string | null;
  /** The title of the webset */
  title: string | null;
  /** The searches that have been performed on the webset. */
  searches: (WebsetSearch)[];
  /** Imports that have been performed on the webset. */
  imports: (Import)[];
  /** The Enrichments to apply to the Webset Items. */
  enrichments: (WebsetEnrichment)[];
  /** The Monitors for the Webset. */
  monitors: (Monitor)[];
  /** The Excludes sources (existing imports or websets) that apply to all operations within this Webset. Any results found within these sources will be omitted across all search and import operations. */
  excludes?: ({ source: "import" | "webset"; id: string })[];
  /** Set of key-value pairs you want to associate with this object. */
  metadata?: { [key: string]: string | undefined };
  /** The URL to view the webset in the Exa dashboard */
  dashboardUrl: string;
  /** The date and time the webset was created */
  createdAt: string;
  /** The date and time the webset was updated */
  updatedAt: string;
};

export type WebsetSearch = {
  /** The unique identifier for the search */
  id: string;
  /** The type of object */
  object: string;
  /** The unique identifier for the Webset this search belongs to */
  websetId: string;
  /** The status of the search */
  status: "created" | "pending" | "running" | "completed" | "canceled";
  /** The query used to create the search. */
  query: string;
  /** The entity the search will return results for.  When no entity is provided during creation, we will automatically select the best entity based on the query. */
  entity: Entity;
  /** The criteria the search will use to evaluate the results. If not provided, we will automatically generate them for you. */
  criteria: ({ description: string; successRate: number })[];
  /** The number of results the search will attempt to find. The actual number of results may be less than this number depending on the search complexity. */
  count: number;
  /** The soft cap requested for matching people from the same current employer company, or null when no cap was requested. */
  maxPeoplePerCompany: number | null;
  /** The behavior of the search when it is added to a Webset.  - `override`: the search will replace the existing Items found in the Webset and evaluate them against the new criteria. Any Items that don't match the new criteria will be discarded. - `append`: the search will add the new Items found to the existing Webset. Any Items that don't match the new criteria will be discarded. */
  behavior?: WebsetSearchBehavior;
  /** Sources (existing imports or websets) used to omit certain results to be found during the search. */
  exclude: ({ source: "import" | "webset"; id: string })[];
  /** Sources the search is limited to. Empty when the search covers the whole web. */
  scope: ({ source: "import" | "webset"; id: string; relationship?: { definition: string; limit: number } })[];
  /** The progress of the search */
  progress: { found: number; analyzed: number; completion: number; timeLeft: number | null };
  /** Recall metrics for the search, null if not yet computed or requested. */
  recall: { expected: { total: number; confidence: "high" | "medium" | "low"; bounds: { min: number; max: number } }; reasoning: string } | null;
  /** What the search cost, in dollars. Returned once the search has finished, for teams on the pay-as-you-go plan, which is charged for what each search uses. Omitted for teams on other plans. `emails`, `phoneNumbers` and `total` keep growing after the search has finished, as enrichments find contact details for its items. They are final once the Webset's status is `idle`, and grow again if an enrichment is added or changed. This response value is not an invoice record. */
  costDollars?: { total: number; agentCompute: number; search: number; emails: number; phoneNumbers: number };
  /** Set of key-value pairs you want to associate with this object. */
  metadata?: { [key: string]: string | undefined };
  /** The date and time the search was canceled */
  canceledAt: string | null;
  /** The reason the search was canceled */
  canceledReason: WebsetSearchCanceledReason;
  /** The date and time the search was created */
  createdAt: string;
  /** The date and time the search was updated */
  updatedAt: string;
};

export type WebsetSearchCanceledReason = "webset_deleted" | "webset_canceled" | "out_of_credits";

export type Import = {
  /** The unique identifier for the Import */
  id: string;
  /** The type of object */
  object: "import";
  /** The status of the Import */
  status: "pending" | "processing" | "completed" | "failed" | "canceled";
  /** The format of the import. */
  format: "csv" | "webset";
  /** The type of entity the import contains. */
  entity: Entity;
  /** The title of the import */
  title: string;
  /** The number of entities in the import */
  count: number;
  /** Set of key-value pairs you want to associate with this object. */
  metadata: { [key: string]: string | undefined };
  /** The reason the import failed */
  failedReason: "invalid_format" | "invalid_file_content" | "missing_identifier" | null;
  /** When the import failed */
  failedAt: string | null;
  /** A human readable message of the import failure */
  failedMessage: string | null;
  /** When the import was created */
  createdAt: string;
  /** When the import was last updated */
  updatedAt: string;
};

export type WebsetEnrichment = {
  /** The unique identifier for the enrichment */
  id: string;
  /** The type of object */
  object: string;
  /** The status of the enrichment */
  status: "pending" | "canceled" | "completed";
  /** The unique identifier for the Webset this enrichment belongs to. */
  websetId: string;
  /** The title of the enrichment.  This will be automatically generated based on the description and format. */
  title: string | null;
  /** The description of the enrichment task provided during the creation of the enrichment. */
  description: string;
  /** The format of the enrichment response. */
  format: WebsetEnrichmentFormat;
  /** When the format is options, the different options for the enrichment agent to choose from. */
  options: ({ label: string })[] | null;
  /** The instructions for the enrichment Agent.  This will be automatically generated based on the description and format. */
  instructions: string | null;
  /** The metadata of the enrichment */
  metadata?: { [key: string]: string | undefined };
  /** The date and time the enrichment was created */
  createdAt: string;
  /** The date and time the enrichment was updated */
  updatedAt: string;
};

export type Monitor = {
  /** The unique identifier for the Monitor */
  id: string;
  /** The type of object */
  object: "monitor";
  /** The status of the Monitor */
  status: "enabled" | "disabled";
  /** The id of the Webset the Monitor belongs to */
  websetId: string;
  /** How often the monitor will run */
  cadence: MonitorCadence;
  /** Behavior to perform when monitor runs */
  behavior: MonitorBehavior;
  /** The last run of the monitor */
  lastRun: MonitorRun;
  /** Date and time when the next run will occur in */
  nextRunAt: string | null;
  /** Set of key-value pairs you want to associate with this object. */
  metadata: { [key: string]: string | undefined };
  /** When the monitor was created */
  createdAt: string;
  /** When the monitor was last updated */
  updatedAt: string;
};

export type MonitorRun = {
  /** The unique identifier for the Monitor Run */
  id: string;
  /** The type of object */
  object: "monitor_run";
  /** The monitor that the run is associated with */
  monitorId: string;
  /** The status of the Monitor Run */
  status: "created" | "running" | "completed" | "canceled" | "failed";
  /** When the run completed */
  completedAt: string | null;
  /** When the run failed */
  failedAt: string | null;
  /** The reason the run failed */
  failedReason: string | null;
  /** When the run was canceled */
  canceledAt: string | null;
  /** When the run was created */
  createdAt: string;
  /** When the run was last updated */
  updatedAt: string;
  /** The type of the Monitor Run */
  type: "search" | "refresh";
};

export type ListWebsetsResponse = {
  /** The list of websets */
  data: (Webset)[];
  /** Whether there are more results to paginate through */
  hasMore: boolean;
  /** The cursor to paginate through the next set of results */
  nextCursor: string | null;
};

export type GetWebsetResponse = Webset & { items?: (WebsetItem)[] };

export type WebsetItem = {
  /** The unique identifier for the Webset Item */
  id: string;
  /** The type of object */
  object: string;
  /** The source of the Item */
  source: "search" | "import";
  /** The unique identifier for the source */
  sourceId: string;
  /** The original identifier used to resolve this item (e.g., email, name, or URL). Only relevant when the source is import. */
  sourceEntityId?: string;
  /** The import that sourced this item, when the item came from a scoped search with evaluate enabled on the import. */
  scopeId?: string;
  /** The unique identifier for the Webset this Item belongs to. */
  websetId: string;
  /** The properties of the Item */
  properties: WebsetItemPersonProperties | WebsetItemCompanyProperties | WebsetItemArticleProperties | WebsetItemResearchPaperProperties | WebsetItemCustomProperties;
  /** The criteria evaluations of the item */
  evaluations: (WebsetItemEvaluation)[];
  /** The enrichments results of the Webset item */
  enrichments: (EnrichmentResult)[] | null;
  /** The date and time the item was created */
  createdAt: string;
  /** The date and time the item was last updated */
  updatedAt: string;
};

export type WebsetItemPersonProperties = {
  /** The URL of the person profile */
  url: string;
  /** Short description of the relevance of the person */
  description: string;
  person: { name: string; location: string | null; position: string | null; company: { name: string; location: string | null } | null; pictureUrl: string | null; workHistory: ({ title: string | null; location: string | null; dates: { from: string | null; to: string | null } | null; company: { id: string | null; name: string | null; linkedinUrl: string | null } | null })[]; educationHistory: ({ degree: string | null; dates: { from: string | null; to: string | null } | null; institution: { id: string | null; name: string | null; linkedinUrl: string | null } | null })[] };
  type: string;
};

export type WebsetItemCompanyProperties = {
  /** The URL of the company website */
  url: string;
  /** Short description of the relevance of the company */
  description: string;
  /** The text content of the company website */
  content: string | null;
  company: { name: string; location: string | null; employees: number | null; industry: string | null; about: string | null; logoUrl: string | null; foundedYear: number | null; headquarters: { address: string | null; city: string | null; state: string | null; postalCode: string | null; country: string | null; countryCode: string | null } | null; financials: { revenueAnnual: number | null; fundingTotal: number | null; fundingLatestRound: { name: string | null; date: string | null; amount: number | null } | null } | null; webTraffic: { visitsMonthly: number | null; uniqueVisitors: number | null } | null };
  type: string;
};

export type WebsetItemArticleProperties = {
  /** The URL of the article */
  url: string;
  /** Short description of the relevance of the article */
  description: string;
  /** The text content for the article */
  content: string | null;
  article: { title: string | null; author: string | null; publishedAt: string | null };
  type: string;
};

export type WebsetItemResearchPaperProperties = {
  /** The URL of the research paper */
  url: string;
  /** Short description of the relevance of the research paper */
  description: string;
  /** The text content of the research paper */
  content: string | null;
  researchPaper: { title: string | null; author: string | null; publishedAt: string | null };
  type: string;
};

export type WebsetItemCustomProperties = {
  /** The URL of the Item */
  url: string;
  /** Short description of the Item */
  description: string;
  /** The text content of the Item */
  content: string | null;
  custom: { title: string | null; author: string | null; publishedAt: string | null };
  type: string;
};

export type WebsetItemEvaluation = {
  /** The description of the criterion */
  criterion: string;
  /** The reasoning for the result of the evaluation */
  reasoning: string;
  /** The satisfaction of the criterion */
  satisfied: "yes" | "no" | "unclear";
  /** The references used to generate the result. */
  references?: ({ title: string | null; snippet: string | null; url: string })[];
};

export type EnrichmentResult = {
  /** The type of object */
  object: string;
  /** The status of the enrichment result. */
  status: "pending" | "completed" | "canceled";
  format: WebsetEnrichmentFormat;
  /** The result of the enrichment. */
  result: (string)[] | null;
  /** The reasoning for the result when an Agent is used. */
  reasoning: string | null;
  /** The references used to generate the result. */
  references: ({ title: string | null; snippet: string | null; url: string })[];
  /** The id of the Enrichment that generated the result */
  enrichmentId: string;
};

export type ListWebsetItemResponse = {
  /** The list of webset items */
  data: (WebsetItem)[];
  /** Whether there are more Items to paginate through */
  hasMore: boolean;
  /** The cursor to paginate through the next set of Items */
  nextCursor: string | null;
};

export type PreviewWebsetResponse = {
  search: { entity: CompanyEntity | PersonEntity | ArticleEntity | ResearchPaperEntity | CustomEntity; criteria: ({ description: string })[] };
  /** Detected enrichments from the query. */
  enrichments: ({ description: string; format: "text" | "date" | "number" | "options" | "email" | "phone" | "url"; options?: ({ label: string })[] })[];
  /** Preview items matching the search criteria. */
  items: (WebsetItemPreview)[];
};

export type WebsetItemPreview = {
  /** The unique identifier for the preview item */
  id: string;
  /** The properties of the preview item */
  properties: WebsetItemPersonProperties | WebsetItemCompanyProperties | WebsetItemArticleProperties | WebsetItemResearchPaperProperties | WebsetItemCustomProperties;
  /** The date and time the preview was created */
  createdAt: string;
};

export type ListMonitorsResponse = {
  /** The list of monitors */
  data: (Monitor)[];
  /** Whether there are more results to paginate through */
  hasMore: boolean;
  /** The cursor to paginate through the next set of results */
  nextCursor: string | null;
};

export type ListMonitorRunsResponse = {
  /** The list of monitor runs */
  data: (MonitorRun)[];
  /** Whether there are more results to paginate through */
  hasMore: boolean;
  /** The cursor to paginate through the next set of results */
  nextCursor: string | null;
};

/** An Import with the URL to upload your file to. */
export type CreateImportResponse = {
  /** The unique identifier for the Import */
  id: string;
  /** The type of object */
  object: "import";
  /** The status of the Import */
  status: "pending" | "processing" | "completed" | "failed" | "canceled";
  /** The format of the import. */
  format: "csv" | "webset";
  /** The type of entity the import contains. */
  entity: Entity;
  /** The title of the import */
  title: string;
  /** The number of entities in the import */
  count: number;
  /** Set of key-value pairs you want to associate with this object. */
  metadata: { [key: string]: string | undefined };
  /** The reason the import failed */
  failedReason: "invalid_format" | "invalid_file_content" | "missing_identifier" | null;
  /** When the import failed */
  failedAt: string | null;
  /** A human readable message of the import failure */
  failedMessage: string | null;
  /** When the import was created */
  createdAt: string;
  /** When the import was last updated */
  updatedAt: string;
  /** The URL to upload the file to */
  uploadUrl: string;
  /** The date and time until the upload URL is valid. The upload URL will be valid for 1 hour. */
  uploadValidUntil: string;
};

export type ListImportsResponse = {
  /** The list of imports */
  data: (Import)[];
  /** Whether there are more results to paginate through */
  hasMore: boolean;
  /** The cursor to paginate through the next set of results */
  nextCursor: string | null;
};

export type Webhook = {
  /** The unique identifier for the webhook */
  id: string;
  /** The type of object */
  object: string;
  /** The status of the webhook */
  status: "active" | "inactive";
  /** The events to trigger the webhook */
  events: (EventType)[];
  /** The URL to send the webhook to */
  url: string;
  /** The secret to verify the webhook signature. Only returned on Webhook creation. */
  secret: string | null;
  /** The metadata of the webhook */
  metadata?: { [key: string]: string | undefined };
  /** The date and time the webhook was created */
  createdAt: string;
  /** The date and time the webhook was last updated */
  updatedAt: string;
};

export type ListWebhooksResponse = {
  /** The list of webhooks */
  data: (Webhook)[];
  /** Whether there are more results to paginate through */
  hasMore: boolean;
  /** The cursor to paginate through the next set of results */
  nextCursor: string | null;
};

export type ListWebhookAttemptsResponse = {
  /** The list of webhook attempts */
  data: (WebhookAttempt)[];
  /** Whether there are more results to paginate through */
  hasMore: boolean;
  /** The cursor to paginate through the next set of results */
  nextCursor: string | null;
};

export type WebhookAttempt = {
  /** The unique identifier for the webhook attempt */
  id: string;
  /** The type of object */
  object: string;
  /** The unique identifier for the event */
  eventId: string;
  /** The type of event */
  eventType: EventType;
  /** The unique identifier for the webhook */
  webhookId: string;
  /** The URL that was used during the attempt */
  url: string;
  /** Whether the attempt was successful */
  successful: boolean;
  /** The headers of the response */
  responseHeaders: { [key: string]: string | undefined };
  /** The body of the response */
  responseBody: string | null;
  /** The status code of the response */
  responseStatusCode: number;
  /** The attempt number of the webhook */
  attempt: number;
  /** The date and time the webhook attempt was made */
  attemptedAt: string;
};

export type ListEventsResponse = {
  /** The list of events */
  data: (Event)[];
  /** Whether there are more results to paginate through */
  hasMore: boolean;
  /** The cursor to paginate through the next set of results */
  nextCursor: string | null;
};

export type Event = WebsetCreatedEvent | WebsetDeletedEvent | WebsetIdleEvent | WebsetPausedEvent | WebsetItemCreatedEvent | WebsetItemEnrichedEvent | WebsetSearchCreatedEvent | WebsetSearchUpdatedEvent | WebsetSearchCanceledEvent | WebsetSearchCompletedEvent | ImportCreatedEvent | ImportCompletedEvent | MonitorCreatedEvent | MonitorUpdatedEvent | MonitorDeletedEvent | MonitorRunCreatedEvent | MonitorRunCompletedEvent;

export type WebsetCreatedEvent = {
  /** The unique identifier for the event */
  id: string;
  /** The type of object */
  object: string;
  data: Webset;
  /** The date and time the event was created */
  createdAt: string;
  /** The type of event */
  type: string;
};

export type WebsetDeletedEvent = {
  /** The unique identifier for the event */
  id: string;
  /** The type of object */
  object: string;
  data: Webset;
  /** The date and time the event was created */
  createdAt: string;
  /** The type of event */
  type: string;
};

export type WebsetIdleEvent = {
  /** The unique identifier for the event */
  id: string;
  /** The type of object */
  object: string;
  data: Webset;
  /** The date and time the event was created */
  createdAt: string;
  /** The type of event */
  type: string;
};

export type WebsetPausedEvent = {
  /** The unique identifier for the event */
  id: string;
  /** The type of object */
  object: string;
  data: Webset;
  /** The date and time the event was created */
  createdAt: string;
  /** The type of event */
  type: string;
};

export type WebsetItemCreatedEvent = {
  /** The unique identifier for the event */
  id: string;
  /** The type of object */
  object: string;
  data: WebsetItem;
  /** The date and time the event was created */
  createdAt: string;
  /** The type of event */
  type: string;
};

export type WebsetItemEnrichedEvent = {
  /** The unique identifier for the event */
  id: string;
  /** The type of object */
  object: string;
  data: WebsetItem;
  /** The date and time the event was created */
  createdAt: string;
  /** The type of event */
  type: string;
};

export type WebsetSearchCreatedEvent = {
  /** The unique identifier for the event */
  id: string;
  /** The type of object */
  object: string;
  data: WebsetSearch;
  /** The date and time the event was created */
  createdAt: string;
  /** The type of event */
  type: string;
};

export type WebsetSearchUpdatedEvent = {
  /** The unique identifier for the event */
  id: string;
  /** The type of object */
  object: string;
  data: WebsetSearch;
  /** The date and time the event was created */
  createdAt: string;
  /** The type of event */
  type: string;
};

export type WebsetSearchCanceledEvent = {
  /** The unique identifier for the event */
  id: string;
  /** The type of object */
  object: string;
  data: WebsetSearch;
  /** The date and time the event was created */
  createdAt: string;
  /** The type of event */
  type: string;
};

export type WebsetSearchCompletedEvent = {
  /** The unique identifier for the event */
  id: string;
  /** The type of object */
  object: string;
  data: WebsetSearch;
  /** The date and time the event was created */
  createdAt: string;
  /** The type of event */
  type: string;
};

export type ImportCreatedEvent = {
  /** The unique identifier for the event */
  id: string;
  /** The type of object */
  object: string;
  data: Import;
  /** The date and time the event was created */
  createdAt: string;
  /** The type of event */
  type: string;
};

export type ImportCompletedEvent = {
  /** The unique identifier for the event */
  id: string;
  /** The type of object */
  object: string;
  data: Import;
  /** The date and time the event was created */
  createdAt: string;
  /** The type of event */
  type: string;
};

export type MonitorCreatedEvent = {
  /** The unique identifier for the event */
  id: string;
  /** The type of object */
  object: string;
  data: Monitor;
  /** The date and time the event was created */
  createdAt: string;
  /** The type of event */
  type: string;
};

export type MonitorUpdatedEvent = {
  /** The unique identifier for the event */
  id: string;
  /** The type of object */
  object: string;
  data: Monitor;
  /** The date and time the event was created */
  createdAt: string;
  /** The type of event */
  type: string;
};

export type MonitorDeletedEvent = {
  /** The unique identifier for the event */
  id: string;
  /** The type of object */
  object: string;
  data: Monitor;
  /** The date and time the event was created */
  createdAt: string;
  /** The type of event */
  type: string;
};

export type MonitorRunCreatedEvent = {
  /** The unique identifier for the event */
  id: string;
  /** The type of object */
  object: string;
  data: MonitorRun;
  /** The date and time the event was created */
  createdAt: string;
  /** The type of event */
  type: string;
};

export type MonitorRunCompletedEvent = {
  /** The unique identifier for the event */
  id: string;
  /** The type of object */
  object: string;
  data: MonitorRun;
  /** The date and time the event was created */
  createdAt: string;
  /** The type of event */
  type: string;
};
