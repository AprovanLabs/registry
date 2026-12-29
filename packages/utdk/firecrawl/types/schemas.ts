/** User attribution included with SIEM logging events when SIEM Logging is enabled for the organization. */
export type AuditMetadata = {
  /** The username associated with the request. */
  username: string;
};

/** Identity of the agent that emitted the event. */
export type AgentTraceAgent = {
  id: string;
  role: "orchestrator" | "subagent" | "system";
  name: string;
  /** ID of the parent agent (present on subagents). */
  parentId?: string;
};

/** Structured error attached to terminal and error events. */
export type AgentTraceError = {
  code: "cancelled" | "credit_limit_reached" | "parent_finished" | "refused" | "internal";
  source: "agent" | "tool" | "billing" | "system";
  retryable: boolean;
  message: string;
};

/** Descriptor for a change to an output artifact. */
export type AgentTraceArtifact = {
  kind: "json" | "markdown" | "html" | "screenshot" | "text";
  artifactId: string;
  /** Workspace path of the artifact, e.g. /workspace/data.json. */
  path?: string;
  /** Pass to GET /agent/{jobId}/snapshots/{snapshotId} to fetch this snapshot's content. */
  snapshotId: string;
  change: "init" | "partial" | "append" | "modify" | "update";
  changedFields?: (string)[];
  itemCount?: number;
  /** The tool call that produced this change, when applicable. */
  sourceToolCallId?: string;
};

/** A canonical execution event from an agent run. Every event carries the envelope fields schemaVersion, eventId, runId, occurredAt, producerSequence and agent; the type field discriminates the variant. usage.recorded events are internal and never exposed, and agent.started events omit the model field. */
export type AgentTraceEvent = { schemaVersion: 1; eventId: string; runId: string; occurredAt: string; producerSequence: number; agent: AgentTraceAgent; type: "run.started" } | { schemaVersion: 1; eventId: string; runId: string; occurredAt: string; producerSequence: number; agent: AgentTraceAgent; type: "run.cancel_requested"; reason: "user" } | { schemaVersion: 1; eventId: string; runId: string; occurredAt: string; producerSequence: number; agent: AgentTraceAgent; type: "run.finished"; outcome: "succeeded" | "failed" | "cancelled" | "refused" | "credit_limit_reached"; error: AgentTraceError | null } | { schemaVersion: 1; eventId: string; runId: string; occurredAt: string; producerSequence: number; agent: AgentTraceAgent; type: "agent.started" } | { schemaVersion: 1; eventId: string; runId: string; occurredAt: string; producerSequence: number; agent: AgentTraceAgent; type: "agent.finished"; outcome: "succeeded" | "failed" | "cancelled" | "refused"; durationMs: number; error: AgentTraceError | null } | { schemaVersion: 1; eventId: string; runId: string; occurredAt: string; producerSequence: number; agent: AgentTraceAgent; type: "browser.session.started"; sessionId: string } | { schemaVersion: 1; eventId: string; runId: string; occurredAt: string; producerSequence: number; agent: AgentTraceAgent; type: "browser.session.finished"; sessionId: string; durationMs: number } | { schemaVersion: 1; eventId: string; runId: string; occurredAt: string; producerSequence: number; agent: AgentTraceAgent; type: "progress.reported"; phase: "planning" | "working" | "finalizing"; message: string } | { schemaVersion: 1; eventId: string; runId: string; occurredAt: string; producerSequence: number; agent: AgentTraceAgent; type: "reasoning.summary"; text: string } | { schemaVersion: 1; eventId: string; runId: string; occurredAt: string; producerSequence: number; agent: AgentTraceAgent; type: "tool_call.started"; toolCallId: string; toolName: string; parameters: unknown } | { schemaVersion: 1; eventId: string; runId: string; occurredAt: string; producerSequence: number; agent: AgentTraceAgent; type: "tool_call.finished"; toolCallId: string; toolName: string; result: unknown } | { schemaVersion: 1; eventId: string; runId: string; occurredAt: string; producerSequence: number; agent: AgentTraceAgent; type: "artifact.updated"; artifact: AgentTraceArtifact } | { schemaVersion: 1; eventId: string; runId: string; occurredAt: string; producerSequence: number; agent: AgentTraceAgent; type: "error.occurred"; error: AgentTraceError };

export type SuccessResponse = {
  success?: boolean;
};

/** Schedule for monitor checks. Provide either `cron` or `text`. */
export type MonitorSchedule = {
  /** Five-field cron expression. Minimum interval is 5 minutes. */
  cron?: string;
  /** Natural language schedule. Supported examples include `every 30 minutes`, `every 15 minutes starting at :07`, `hourly`, `every 2 hours`, `daily`, `daily at 9:00`, `daily at 9am`, `daily at 5:30 PM`, and `weekly`. */
  text?: string;
  /** IANA timezone for the schedule. */
  timezone?: string;
};

/** Webhook destination for monitor page and check completion events. */
export type MonitorWebhook = {
  /** The URL to send monitor webhooks to. */
  url: string;
  /** Headers to send to the webhook URL. */
  headers?: { [key: string]: string | undefined };
  /** Custom metadata included in webhook payloads. */
  metadata?: { [key: string]: unknown };
  /** Monitor webhook events to receive. Defaults to all monitor events. */
  events?: ("monitor.page" | "monitor.check.completed")[];
};

export type MonitorNotification = {
  email?: { enabled?: boolean; recipients?: (string)[]; includeDiffs?: boolean };
  /** Slack channel notifications. Your team must connect Slack once in the monitoring dashboard first; enabling Slack or changing the channel without a connection returns 400. */
  slack?: { enabled?: boolean; channelId?: string; channelName?: string };
};

export type MonitorTarget = { id?: string; type: "scrape"; urls: (string)[]; scrapeOptions?: ScrapeOptions } | { id?: string; type: "crawl"; url: string; crawlOptions?: { [key: string]: unknown }; scrapeOptions?: ScrapeOptions } | { id?: string; type: "search"; queries: (string)[]; searchWindow?: "5m" | "15m" | "1h" | "6h" | "24h" | "7d"; maxResults?: number; includeDomains?: (string)[]; excludeDomains?: (string)[] };

export type MonitorCreateRequest = {
  name: string;
  schedule: MonitorSchedule;
  webhook?: MonitorWebhook;
  notification?: MonitorNotification;
  targets: (MonitorTarget)[];
  retentionDays?: number;
  /** Plain-language goal used to judge whether changed pages are meaningful. If provided and `judgeEnabled` is omitted, judging is enabled automatically. Required (non-empty) when any target is a `search` target, unless `judgeEnabled` is `false`. */
  goal?: string | null;
  /** Whether to judge changed pages against `goal`. Requires a non-empty `goal` to run. */
  judgeEnabled?: boolean;
};

/** Partial monitor update payload. Include at least one field. */
export type MonitorUpdateRequest = {
  name?: string;
  schedule?: MonitorSchedule;
  webhook?: MonitorWebhook;
  notification?: MonitorNotification;
  targets?: (MonitorTarget)[];
  retentionDays?: number;
  /** Plain-language goal used to judge whether changed pages are meaningful. If provided and `judgeEnabled` is omitted, judging is enabled automatically. Required (non-empty) when any target is a `search` target, unless `judgeEnabled` is `false`. */
  goal?: string | null;
  /** Whether to judge changed pages against `goal`. Requires a non-empty `goal` to run. */
  judgeEnabled?: boolean;
  status?: "active" | "paused";
};

export type MonitorSummary = {
  totalPages?: number;
  same?: number;
  changed?: number;
  new?: number;
  removed?: number;
  error?: number;
};

export type Monitor = {
  id?: string;
  name?: string;
  status?: "active" | "paused" | "deleted";
  schedule?: { cron?: string; timezone?: string };
  nextRunAt?: string | null;
  lastRunAt?: string | null;
  currentCheckId?: string | null;
  targets?: (MonitorTarget)[];
  webhook?: MonitorWebhook;
  notification?: MonitorNotification;
  retentionDays?: number;
  /** Upper-bound monthly credit estimate. When judging is enabled, actual usage may be lower because judge credits are only charged for changed pages that are judged. */
  estimatedCreditsPerMonth?: number | null;
  lastCheckSummary?: MonitorSummary;
  goal?: string | null;
  judgeEnabled?: boolean;
  createdAt?: string;
  updatedAt?: string;
};

export type MonitorCheck = {
  id?: string;
  monitorId?: string;
  status?: "queued" | "running" | "completed" | "failed" | "partial" | "skipped_overlap" | "skipped_no_credits";
  trigger?: "scheduled" | "manual";
  scheduledFor?: string | null;
  startedAt?: string | null;
  finishedAt?: string | null;
  /** Upper-bound credits reserved for this check before Firecrawl knows how many pages changed and require judging. */
  estimatedCredits?: number | null;
  reservedCredits?: number | null;
  /** Final credits charged for this check after scrapes, crawls, and any changed-page judge calls complete. */
  actualCredits?: number | null;
  billingStatus?: string;
  summary?: MonitorSummary;
  targetResults?: unknown[] | null;
  notificationStatus?: { [key: string]: unknown } | null;
  error?: string | null;
  createdAt?: string;
  updatedAt?: string;
};

export type MonitorCheckPage = {
  id?: string;
  targetId?: string;
  url?: string;
  status?: "same" | "new" | "changed" | "removed" | "error";
  previousScrapeId?: string | null;
  currentScrapeId?: string | null;
  statusCode?: number | null;
  error?: string | null;
  /** Extra per-page metadata. For search monitors this includes `searchStatus`, the finer-grained search disposition behind the top-level `status`: `alert` (maps to `new`), `already_seen`, `watching`, `ignored` (all map to `same`), or `skipped` (maps to `error`). */
  metadata?: { [key: string]: unknown } | null;
  judgment?: MonitorPageJudgment;
  /** Inline diff artifact when the page changed. The shape depends on what the monitor's scrapeOptions.formats asked for. Markdown-only monitors populate both `text` (unified diff) and `json` (parseDiff AST). JSON-extraction monitors populate `json` as a per-field `{previous, current}` map keyed by JSON path. Mixed-mode monitors (`changeTracking` with both `json` and `git-diff` modes) populate both `text` (markdown sidecar) and `json` (per-field diff). */
  diff?: { text?: string; json?: { [key: string]: unknown } } | null;
  /** Snapshot of the current JSON extraction at this run. Present on JSON-extraction and mixed-mode monitors; absent for markdown-only monitors. */
  snapshot?: { json?: { [key: string]: unknown } } | null;
  createdAt?: string;
};

export type MonitorPageJudgment = {
  /** Whether the changed page is meaningful for the monitor goal. */
  meaningful?: boolean;
  confidence?: "high" | "medium" | "low";
  reason?: string;
  /** Goal-relevant changes selected by the judge from the page diff. */
  meaningfulChanges?: ({ type?: "added" | "removed" | "changed"; before?: string | null; after?: string | null; reason?: string })[];
};

export type MonitorResponse = {
  success?: boolean;
  data?: Monitor;
};

export type MonitorListResponse = {
  success?: boolean;
  data?: (Monitor)[];
};

export type MonitorRunResponse = {
  success?: boolean;
  id?: string;
  data?: MonitorCheck;
};

export type MonitorCheckListResponse = {
  success?: boolean;
  data?: (MonitorCheck)[];
};

export type MonitorCheckDetailResponse = {
  success?: boolean;
  /** URL to fetch the next page of monitor check page results, if any. */
  next?: string | null;
  data?: MonitorCheck & { pages?: (MonitorCheckPage)[]; next?: string | null };
};

/** Output formats to include in the response. You can specify one or more formats, either as strings (e.g., `'markdown'`) or as objects with additional options (e.g., `{ type: 'json', schema: {...} }`). Some formats require specific options to be set. Example: `['markdown', { type: 'json', schema: {...} }]`. */
export type Formats = ({ type: "markdown"; includeLinks?: boolean; includeImages?: boolean; sourcePreference?: ("html-conversion" | "markdown-direct")[] } | { type: "summary" } | { type: "html" } | { type: "rawHtml" } | { type: "rawBase64" } | { type: "links"; includeText?: boolean } | { type: "images"; detailed?: boolean; enrich?: ("dimensions" | "classification" | "file")[]; dedupe?: "none" | "visual" } | { type: "emails" } | { type: "phoneNumbers" } | { type: "parse"; rules: { [key: string]: unknown } } | { type: "attributes"; selectors: ({ selector: string; attribute: string })[] } | { type: "network"; urls: (string)[] } | { type: "screenshot"; fullPage?: boolean; quality?: number; viewport?: { width: number; height: number }; selector?: string; clip?: { x: number; y: number; width: number; height: number }; format?: "png" | "jpeg" | "webp"; settleAnimations?: boolean } | { type: "json"; schema?: { [key: string]: unknown }; prompt?: string; checkPromptInjection?: boolean } | { type: "changeTracking"; modes?: ("git-diff" | "json")[]; compareBy?: ("content" | "etag")[]; schema?: { [key: string]: unknown }; prompt?: string; tag?: string | null } | { type: "branding" } | { type: "product"; dedupeImages?: boolean } | { type: "menu" } | { type: "audio" } | { type: "video"; maxResolution?: "144p" | "240p" | "360p" | "480p" | "720p" | "1080p" | "1440p" | "2160p" } | { type: "question"; question: string } | { type: "highlights"; query: string; maxCharacters?: number })[];

/** Output formats supported for `/parse` uploads. Browser-rendering formats and change tracking are not supported. */
export type ParseFormats = ({ type: "markdown"; includeLinks?: boolean; includeImages?: boolean; sourcePreference?: ("html-conversion" | "markdown-direct")[] } | { type: "summary" } | { type: "html" } | { type: "rawHtml" } | { type: "links"; includeText?: boolean } | { type: "images"; detailed?: boolean; enrich?: ("dimensions" | "classification" | "file")[]; dedupe?: "none" | "visual" } | { type: "emails" } | { type: "phoneNumbers" } | { type: "parse"; rules: { [key: string]: unknown } } | { type: "json"; schema?: { [key: string]: unknown }; prompt?: string })[];

/** Optional parse options sent as JSON in the multipart `options` field. */
export type ParseOptions = {
  formats?: ParseFormats;
  /** Only return the main content of the page excluding headers, navs, footers, etc. */
  onlyMainContent?: boolean;
  /** Tags to include in the output. */
  includeTags?: (string)[];
  /** Tags to exclude from the output. */
  excludeTags?: (string)[];
  /** Headers to send when additional network requests are required. */
  headers?: { [key: string]: unknown };
  /** Timeout in milliseconds for the request. Default is 30000 (30 seconds). Maximum is 300000 (300 seconds). */
  timeout?: number;
  /** Controls how files are processed during scraping. Each item is a parser name (`"pdf"` or `"image"`) or a parser object. Both parsers are on by default.   - **pdf**: PDF content is extracted and converted to markdown format, with billing based on the number of pages (1 credit per page).  - **image**: Raster images (PNG, JPEG, JPEG 2000, TIFF, GIF, BMP, WebP, AVIF) are OCR'd as one-page documents and converted to markdown. SVG and HEIC are not supported.  If you pass a list, parsers that are not in the list are off. For example, `["pdf"]` turns off image OCR, so image URLs fail as unsupported files. When an empty array is passed, the PDF file is returned in base64 encoding with a flat rate of 1 credit for the entire PDF, or 1 credit per page when the PDF is larger than 10 MB. */
  parsers?: ("pdf" | "image" | { type: "pdf"; mode?: "fast" | "auto" | "ocr"; maxPages?: number; pages?: boolean; blocks?: boolean; pageMarkers?: boolean } | { type: "image" })[];
  /** Skip TLS certificate verification when making requests. */
  skipTlsVerification?: boolean;
  /** Remove base64-encoded images from output and keep alt text placeholders. */
  removeBase64Images?: boolean;
  /** Enable ad and cookie popup blocking. */
  blockAds?: boolean;
  /** When enabled, scans the parsed content for prompt injection attempts before any LLM-backed format (such as json, summary or question) runs. If an injection is detected, the request fails with a 403 and error code SCRAPE_PROMPT_INJECTION_DETECTED. Adds 4 credits when the check runs. If the check cannot scan all of the content, the parse continues with a warning and the check is not billed. */
  checkPromptInjection?: boolean;
  /** Redact personally identifiable information from returned markdown. Pass `true` to use defaults, or an object to tune mode, entities, and replacement style. */
  redactPII?: boolean | RedactPiiOptions;
  /** Proxy mode for parse uploads. `/parse` supports only `basic` and `auto`. */
  proxy?: "basic" | "auto";
  /** Origin identifier for analytics and logging. */
  origin?: string;
  /** Optional integration identifier. When omitted, a valid `X-Integration` request header is used instead; the body value takes precedence. */
  integration?: string | null;
  auditMetadata?: AuditMetadata;
  /** If true, this will enable zero data retention for this parse. To enable this feature, please contact help@firecrawl.dev */
  zeroDataRetention?: boolean;
};

export type ScrapeOptions = {
  formats?: Formats;
  /** Only return the main content of the page excluding headers, navs, footers, etc. This is a deterministic HTML-level filter applied before markdown is generated; no LLM is involved. */
  onlyMainContent?: boolean;
  /** Beta. Run an additional LLM-based pass over the generated markdown to remove residual boilerplate that `onlyMainContent` can miss (cookie banners, ad blocks, social share widgets, breadcrumbs, newsletter signups, comment sections, related-article lists). Headings, lists, tables, code blocks, image references, and inline links are preserved. Can be combined with `onlyMainContent` (the most common setup) or used on its own. Skipped with a warning when the markdown exceeds the cleaning model's output token limit (the original markdown is preserved). Also available on zero-data-retention requests. */
  onlyCleanContent?: boolean;
  /** Tags to include in the output. */
  includeTags?: (string)[];
  /** Tags to exclude from the output. */
  excludeTags?: (string)[];
  /** Returns a cached version of the page if it is younger than this age in milliseconds. If a cached version of the page is older than this value, the page will be scraped. If you do not need extremely fresh data, enabling this can speed up your scrapes by 500%. Defaults to 2 days. Values above 7 days (604800000 ms) are silently capped at 7 days (soft maximum), except in lockdown mode. */
  maxAge?: number;
  /** When set, the request only checks the cache and never triggers a fresh scrape. The value is in milliseconds and specifies the minimum age the cached data must be. If matching cached data exists, it is returned instantly. If no cached data is found, a 404 with error code SCRAPE_NO_CACHED_DATA is returned. Set to 1 to accept any cached data regardless of age. */
  minAge?: number;
  /** Headers to send with the request. Can be used to send cookies, user-agent, etc. */
  headers?: { [key: string]: unknown };
  /** Specify either a delay in milliseconds (0–60000) or a CSS selector string (e.g. `#content`) to wait for before fetching content. Runs in addition to Firecrawl's smart wait feature. */
  waitFor?: number | string;
  /** Set to true if you want to emulate scraping from a mobile device. Useful for testing responsive pages and taking mobile screenshots. */
  mobile?: boolean;
  /** Top-level browser viewport dimensions applied to the entire scrape (layout, CSS media queries, HTML, markdown, and screenshots). */
  viewport?: { width: number; height: number };
  /** Emulate the CSS `prefers-color-scheme` media feature before page load and capture (`"light"` or `"dark"`). */
  colorScheme?: "light" | "dark";
  /** Attempt to dismiss cookie consent banners before running actions and capturing content. */
  dismissCookies?: boolean;
  /** Attempt to dismiss modal dialogs and popup overlays (such as newsletter or promo modals) before running actions and capturing content. */
  dismissPopups?: boolean;
  /** Control how iframes are inlined into captured HTML and markdown. Pass `"auto"` to keep content-bearing iframes while filtering out ads, analytics, captchas, and widgets; `true` to inline all accessible iframes; or `false` to skip iframe inlining. */
  includeFrames?: "auto" | boolean;
  /** Skip TLS certificate verification when making requests. */
  skipTlsVerification?: boolean;
  /** Timeout in milliseconds for the request. Minimum is 1000 (1 second). Default is 60000 (60 seconds). Maximum is 300000 (300 seconds). */
  timeout?: number;
  /** Controls behavior when a secondary format (such as `json`, `summary`, `highlights`, or `screenshot`) times out after base HTML/markdown was captured. `'fail'` returns HTTP 408; `'return-partial'` returns captured base content with `metadata.partial: true`, `metadata.timedOutFormats`, and a warning. */
  timeoutBehavior?: "fail" | "return-partial";
  /** Controls how files are processed during scraping. Each item is a parser name (`"pdf"` or `"image"`) or a parser object. Both parsers are on by default.   - **pdf**: PDF content is extracted and converted to markdown format, with billing based on the number of pages (1 credit per page).  - **image**: Raster images (PNG, JPEG, JPEG 2000, TIFF, GIF, BMP, WebP, AVIF) are OCR'd as one-page documents and converted to markdown. SVG and HEIC are not supported.  If you pass a list, parsers that are not in the list are off. For example, `["pdf"]` turns off image OCR, so image URLs fail as unsupported files. When an empty array is passed, the PDF file is returned in base64 encoding with a flat rate of 1 credit for the entire PDF, or 1 credit per page when the PDF is larger than 10 MB. */
  parsers?: ("pdf" | "image" | { type: "pdf"; mode?: "fast" | "auto" | "ocr"; maxPages?: number; pages?: boolean; blocks?: boolean; pageMarkers?: boolean } | { type: "image" })[];
  /** Actions to perform on the page before grabbing the content */
  actions?: ({ type: "wait"; milliseconds: number } | { type: "wait"; selector: string } | { type: "screenshot"; fullPage?: boolean; quality?: number; viewport?: { width: number; height: number }; selector?: string; clip?: { x: number; y: number; width: number; height: number }; format?: "png" | "jpeg" | "webp"; settleAnimations?: boolean } | { type: "click"; selector: string; all?: boolean } | { type: "write"; text: string } | { type: "press"; key: string } | { type: "scroll"; direction?: "up" | "down" | "left" | "right"; selector?: string; amount?: number | "viewport" | "max"; maxScrolls?: number } | { type: "scrape" } | { type: "executeJavascript"; script: string } | { type: "pdf"; format?: "A0" | "A1" | "A2" | "A3" | "A4" | "A5" | "A6" | "Letter" | "Legal" | "Tabloid" | "Ledger"; landscape?: boolean; scale?: number })[];
  /** Location settings for the request. When specified, this will use an appropriate proxy if available and emulate the corresponding language and timezone settings. Defaults to 'US' if not specified. */
  location?: { country?: string; languages?: (string)[] };
  /** Removes all base 64 images from the markdown output, which may be overwhelmingly long. This does not affect html or rawHtml formats. The image's alt text remains in the output, but the URL is replaced with a placeholder. */
  removeBase64Images?: boolean;
  /** Enables ad-blocking and cookie popup blocking. */
  blockAds?: boolean;
  /** Specifies the type of proxy to use.   - **basic**: Proxies for scraping sites with none to basic anti-bot solutions. Fast and usually works.  - **enhanced**: Enhanced proxies for scraping sites with advanced anti-bot solutions. Slower, but more reliable on certain sites. Billed at the same credit cost as basic.  - **auto**: Firecrawl will automatically retry scraping with enhanced proxies if the basic proxy fails. Enhanced proxies carry no credit surcharge, so either way only the regular cost is billed. */
  proxy?: "basic" | "enhanced" | "auto";
  /** If true, the page will be stored in the Firecrawl index and cache. Setting this to false is useful if your scraping activity may have data protection concerns. Using some parameters associated with sensitive scraping (e.g. actions, headers) will force this parameter to be false. */
  storeInCache?: boolean;
  /** If true, serves the request from Firecrawl's cache only and never makes an outbound request to the target URL. Designed for compliance-constrained or air-gapped environments where the scrape request itself could leak sensitive information. On cache miss, returns a 404 with error code SCRAPE_LOCKDOWN_CACHE_MISS (the URL is never logged on miss). Lockdown requests are treated as zero data retention. Default maxAge is extended to 2 years and lockdown requests are exempt from the 7-day maxAge soft cap so existing cached pages remain eligible. Billed at 5 credits on hit, 1 credit on cache miss. */
  lockdown?: boolean;
  /** Opt in to Web Bot Auth (RFC 9421 Ed25519 HTTP Message Signatures) for this scrape. Signs outbound requests with Signature-Agent, Signature-Input, and Signature headers verifiable via https://api.firecrawl.dev/.well-known/http-message-signatures-directory, identifies as FirecrawlAgent/1.0, enforces robots.txt compliance, and disables cache reuse and storage (maxAge=0, storeInCache=false). Incompatible with lockdown and stealth or enhanced proxies; proxy "auto" is normalized to "basic". */
  webBotAuth?: boolean;
  /** When enabled, scans the page content for prompt injection attempts before any LLM-backed format (such as json, summary or question) runs. Works with any format except rawBase64 alone. If an injection is detected, the request fails with a 403 and error code SCRAPE_PROMPT_INJECTION_DETECTED. Adds 4 credits when the check runs. If the check cannot scan all of the content, the scrape continues with a warning and the check is not billed. */
  checkPromptInjection?: boolean;
  /** Redact personally identifiable information from returned markdown. Pass `true` to use defaults, or an object to tune mode, entities, and replacement style. */
  redactPII?: boolean | RedactPiiOptions;
  /** Enable persistent browser storage across scrape and interact sessions. Pass a profile when scraping to preserve cookies, localStorage, and session data. Sessions with the same profile name share browser state. */
  profile?: { name: string; saveChanges?: boolean };
  threatProtection?: ThreatProtectionOverride;
  auditMetadata?: AuditMetadata;
};

export type ScrapeResponse = {
  success?: boolean;
  data?: { markdown?: string; pages?: ({ pageNumber?: number; markdown?: string })[] | null; blocks?: ({ pageNumber?: number; width?: number | null; height?: number | null; status?: string; items?: ({ id?: string; type?: string; label?: string | null; bbox?: (number)[] | null; content?: string; markdownSpan?: (number)[] | null; readingOrder?: number; source?: string | null; confidence?: { layout?: number | null; ocr?: number | null } })[] })[] | null; summary?: string | null; html?: string | null; rawHtml?: string | null; rawBase64?: string | null; screenshot?: string | null; audio?: string | null; video?: string | null; answer?: string | null; highlights?: string | null; links?: (string)[]; linksWithText?: ({ url: string; text: string })[]; images?: (string)[]; imageDetails?: ({ url: string; alt: string | null; width?: number; height?: number; classification?: "photography" | "illustration" | "logo" | "wordmark" | "icon" | "pattern" | "graphic" | "other"; fileUrl?: string })[] | null; emails?: (string)[]; phoneNumbers?: (string)[]; parsed?: { [key: string]: unknown } | null; attributes?: ({ selector?: string; attribute?: string; values?: (string)[] })[]; network?: ({ url: string; status: number; contentType?: string; body: string; encoding: "utf8" | "base64" })[]; actions?: { screenshots?: (string)[]; scrapes?: ({ url?: string; html?: string })[]; javascriptReturns?: ({ type?: string; value?: unknown })[]; pdfs?: (string)[]; outcomes?: ({ index: number; type: string; status: "applied" | "failed" | "skipped"; durationMs: number; error?: string })[] } | null; metadata?: { title?: string | (string)[]; description?: string | (string)[]; language?: string | null | (string)[] | null; sourceURL?: string; url?: string; keywords?: string | (string)[]; ogLocaleAlternate?: (string)[]; canonicalUrl?: string; author?: string; alternates?: ({ href: string; hreflang?: string; type?: string; title?: string })[]; headings?: ({ level: number; text: string })[]; jsonLd?: ({ [key: string]: unknown })[]; markdownSource?: "markdown-direct" | "html-conversion"; "<any other metadata> "?: string | (string)[]; statusCode?: number; numPages?: number; totalPages?: number; contentType?: string; etag?: string; partial?: boolean; timedOutFormats?: (string)[]; error?: string | null; concurrencyLimited?: boolean; concurrencyQueueDurationMs?: number; provider?: { id?: string; creditsCost?: number; steps?: ({ provider?: string; status?: "matched" | "not_found" | "error"; creditsCost?: number })[] } }; warning?: string | null; changeTracking?: { previousScrapeAt?: string | null; changeStatus?: "new" | "same" | "changed" | "removed"; visibility?: "visible" | "hidden"; contentHash?: string; checks?: { content?: "changed" | "unchanged" | null | null; etag?: "changed" | "unchanged" | null | null }; diff?: string | null; json?: { [key: string]: unknown } | null } | null; branding?: { brandName?: string; colorScheme?: "light" | "dark"; logo?: string | null; colors?: { primary?: string; secondary?: string; accent?: string; background?: string; textPrimary?: string; textSecondary?: string; link?: string; success?: string; warning?: string; error?: string } | null; fonts?: ({ family?: string; role?: string })[] | null; typography?: { fontFamilies?: { primary?: string; heading?: string; code?: string }; fontSizes?: { h1?: string; h2?: string; h3?: string; h4?: string; body?: string }; fontWeights?: { light?: number; regular?: number; medium?: number; bold?: number }; lineHeights?: { heading?: number; body?: number } } | null; spacing?: { baseUnit?: number; borderRadius?: string; padding?: { [key: string]: unknown }; margins?: { [key: string]: unknown } } | null; components?: { buttonPrimary?: { background?: string; textColor?: string; borderRadius?: string }; buttonSecondary?: { background?: string; textColor?: string; borderColor?: string; borderRadius?: string }; input?: { [key: string]: unknown }; card?: { background?: string; textColor?: string; borderColor?: string; borderWidth?: string; borderRadius?: string; borderRadiusCorners?: { topLeft?: string; topRight?: string; bottomRight?: string; bottomLeft?: string }; padding?: string; shadow?: string } } | null; shadows?: { sm?: string; md?: string; lg?: string; xl?: string; inner?: string } | null; logos?: ({ url: string; type: "logo" | "icon"; theme?: "light" | "dark" | "unknown"; width?: number; height?: number; alt?: string; href?: string })[] | null; socials?: { [key: string]: string | undefined } | null; links?: { pricing?: string; careers?: string; blog?: string; contact?: string; privacy?: string; terms?: string; docs?: string; about?: string } | null; icons?: { [key: string]: unknown } | null; images?: { logo?: string; favicon?: string; ogImage?: string; logoHref?: string | null; logoAlt?: string | null } | null; animations?: { [key: string]: unknown } | null; layout?: { [key: string]: unknown } | null; personality?: { [key: string]: unknown } | null } | null; product?: { title: string; brand?: string; category?: string; url: string; description?: string; variants: ({ id?: string; sku?: string; gtin?: string; mpn?: string; condition?: "new" | "used" | "refurbished" | "damaged"; title?: string; values?: { [key: string]: string | undefined }; price?: { amount: number; currency?: string; formatted?: string }; sale?: { originalPrice: { amount: number; currency?: string; formatted?: string } }; availability: { inStock: boolean | null; text?: string }; images?: ({ url: string; alt?: string })[] })[] } | null; menu?: { isMenu: boolean; confidence?: number; merchant?: { name: string; type?: string }; currency?: string; sections: ({ id?: string; name: string; description?: string | null; items: ({ id?: string; name: string; description?: string | null; images?: ({ url: string; alt?: string | null })[]; price?: { amount: number; currency?: string; formatted?: string }; availability?: { inStock: boolean; text?: string | null }; dietary?: (string)[]; calories?: number | null; optionGroups?: ({ [key: string]: unknown })[]; identifiers?: { merchantItemId?: string }; url?: string | null; sourceUrl?: string | null })[] })[]; sourceUrl?: string | null } | null; tools?: (DiscoveredTool)[] | null };
};

/** A single provider tool to execute from the Alexandria catalogue. */
export type AlexandriaCall = {
  /** The catalogued provider to call, e.g. `fred`. */
  provider: string;
  /** The provider-relative capability to invoke, e.g. `series/observations`. */
  capability: string;
  /** Capability-specific options passed through to the provider tool. For Find Tools (`provider: firecrawl`, `capability: find-tools`), use `FindToolsOptions`. */
  options?: FindToolsOptions | { [key: string]: unknown };
};

/** The outcome of one executed Alexandria call, returned in the same order as the request. */
export type AlexandriaResult = { provider: string; capability: string; creditsCost: number; data: FindToolsData | unknown; records?: number; upstreamStatus?: number } | { provider?: string; capability?: string; creditsCost?: number; error: { code: string; message: string; status?: number } };

/** A catalogued provider tool discovered via Alexandria, semantic search, or domain matching. The `toolDetail` request parameter sets which fields appear: `compact` returns only `provider`, `capability`, and `description`; `summary` adds the other fields except `options` and `response`; `full` also adds `options`, `response`, and `examples`. */
export type DiscoveredTool = {
  /** The tool's identifier, formatted as `provider/capability`. Omitted when `toolDetail` is `compact`. */
  id?: string;
  /** The catalogued provider. */
  provider: string;
  /** The provider-relative capability. */
  capability: string;
  /** Human-readable name of the tool. Omitted when `toolDetail` is `compact`. */
  name?: string;
  /** Human-readable description of what the tool does. */
  description: string;
  /** Credits charged per execution of this tool. Omitted when `toolDetail` is `compact`. */
  creditsCost?: number;
  /** Whether `creditsCost` is charged per record returned rather than per call. Omitted when `toolDetail` is `compact`. */
  perRecord?: boolean;
  /** The capability's accepted options. Present only when `toolDetail` is `full`. */
  options?: ({ name?: string; type?: string; [key: string]: unknown })[];
  /** Description of the shape of a successful response's `data`. Present only when `toolDetail` is `full`. */
  response?: { about?: string; key?: string; fields?: ({ [key: string]: unknown })[]; [key: string]: unknown };
  /** Why this tool was surfaced. Omitted when `toolDetail` is `compact`. */
  matchedBy?: ("semantic" | "domain")[];
  /** URLs whose domain matched this tool, when matched by domain. Omitted when `toolDetail` is `compact`. */
  matchedUrls?: (string)[];
  [key: string]: unknown;
};

/** Options for the Find Tools capability (`provider: firecrawl`, `capability: find-tools`) in an `alexandria` call. Find Tools is free and does not execute the tools it returns. All fields are optional. Selectors narrow the results. */
export type FindToolsOptions = {
  /** Natural-language description of the data you need. Returns tools that match by meaning. */
  query?: string;
  /** Website URLs. Returns tools whose provider matches the domain of a URL. */
  urls?: (string)[];
  /** Provider IDs to browse, e.g. `particle`. */
  providers?: (string)[];
  /** Category IDs to browse. */
  categories?: (string)[];
  /** Group IDs to browse. */
  groups?: (string)[];
  /** Exact capability IDs to return. */
  capabilities?: (string)[];
  /** The catalogue level to list in `items`. */
  level?: "providers" | "groups" | "tools";
  /** Contract parts to include on each tool. Use `["options", "response"]` for inputs and output shape, add `examples` for example payloads, or use `[]` for compact results. */
  expand?: ("options" | "response" | "examples")[];
  /** Maximum number of items on the page. */
  limit?: number;
  /** Number of items to skip, for pagination. */
  offset?: number;
};

/** One page of the Alexandria catalogue, returned in `data.alexandria[].data` for a Find Tools call. The call costs 0 credits. */
export type FindToolsData = {
  /** The catalogue level of the items on this page. */
  level: "providers" | "groups" | "tools";
  /** Catalogue entries at `level`. At the `tools` level, each item also has the tool fields of `DiscoveredTool` (`provider`, `capability`, `description`, `creditsCost`, `perRecord`), plus `options` and `response` when `expand` asks for them. */
  items: ({ id: string; name: string; next?: AlexandriaCall; execute?: { provider: string; capability: string }; [key: string]: unknown })[];
  /** Total number of entries that match the selectors. */
  total: number;
  /** An `alexandria` call for the next page of this listing, or `null` on the last page. */
  next?: AlexandriaCall | null;
};

/** Response returned when the request executed Alexandria provider tools instead of scraping a URL. */
export type AlexandriaScrapeResponse = {
  success: boolean;
  /** Identifier for this request. A completed request replays the same response and `scrape_id` when retried with the same `x-request-id`. */
  scrape_id: string;
  data: { alexandria: (AlexandriaResult)[]; creditsCost: number };
};

export type CrawlStatusResponseObj = {
  /** The current status of the crawl. Can be `scraping`, `completed`, or `failed`. */
  status?: string;
  /** The total number of pages that were attempted to be crawled. */
  total?: number;
  /** The number of pages that have been successfully crawled. */
  completed?: number;
  /** The number of credits used for the crawl. */
  creditsUsed?: number;
  /** The date and time when the crawl will expire. */
  expiresAt?: string;
  /** The date and time when the crawl was started. */
  createdAt?: string;
  /** The date and time when the crawl finished. Present only when the crawl is in a terminal state (`completed`, `failed`, or `cancelled`). */
  completedAt?: string;
  /** Crawl duration in seconds. For terminal crawls, this is the elapsed time from `createdAt` to `completedAt`. For in-progress crawls, it is the elapsed time from `createdAt` to now. */
  duration?: number;
  /** The URL to retrieve the next 10MB of data. Returned if the crawl is not completed or if the response is larger than 10MB. */
  next?: string | null;
  /** The data of the crawl. */
  data?: ({ markdown?: string; pages?: ({ pageNumber?: number; markdown?: string })[] | null; blocks?: ({ pageNumber?: number; width?: number | null; height?: number | null; status?: string; items?: ({ id?: string; type?: string; label?: string | null; bbox?: (number)[] | null; content?: string; markdownSpan?: (number)[] | null; readingOrder?: number; source?: string | null; confidence?: { layout?: number | null; ocr?: number | null } })[] })[] | null; html?: string | null; rawHtml?: string | null; rawBase64?: string | null; links?: (string)[]; linksWithText?: ({ url: string; text: string })[]; emails?: (string)[]; phoneNumbers?: (string)[]; parsed?: { [key: string]: unknown } | null; screenshot?: string | null; metadata?: { title?: string | (string)[]; description?: string | (string)[]; language?: string | null | (string)[] | null; sourceURL?: string; url?: string; keywords?: string | (string)[]; ogLocaleAlternate?: (string)[]; canonicalUrl?: string; author?: string; alternates?: ({ href: string; hreflang?: string; type?: string; title?: string })[]; headings?: ({ level: number; text: string })[]; jsonLd?: ({ [key: string]: unknown })[]; markdownSource?: "markdown-direct" | "html-conversion"; "<any other metadata> "?: string; statusCode?: number; numPages?: number; totalPages?: number; error?: string | null; concurrencyLimited?: boolean; concurrencyQueueDurationMs?: number }; network?: ({ url: string; status: number; contentType?: string; body: string; encoding: "utf8" | "base64" })[] })[];
};

export type CrawlErrorsResponseObj = {
  /** Errored scrape jobs and error details */
  errors?: ({ id?: string; timestamp?: string | null; url?: string; error?: string })[];
  /** List of URLs that were attempted in scraping but were blocked by robots.txt */
  robotsBlocked?: (string)[];
};

export type BatchScrapeStatusResponseObj = {
  /** The current status of the batch scrape. Can be `scraping`, `completed`, or `failed`. */
  status?: string;
  /** The total number of pages that were attempted to be scraped. */
  total?: number;
  /** The number of pages that have been successfully scraped. */
  completed?: number;
  /** The number of credits used for the batch scrape. */
  creditsUsed?: number;
  /** The date and time when the batch scrape will expire. */
  expiresAt?: string;
  /** The date and time when the batch scrape was started. */
  createdAt?: string;
  /** The date and time when the batch scrape finished. Present only when the batch scrape is in a terminal state (`completed`, `failed`, or `cancelled`). */
  completedAt?: string;
  /** Batch scrape duration in seconds. For terminal batch scrapes, this is the elapsed time from `createdAt` to `completedAt`. For in-progress batch scrapes, it is the elapsed time from `createdAt` to now. */
  duration?: number;
  /** The URL to retrieve the next 10MB of data. Returned if the batch scrape is not completed or if the response is larger than 10MB. */
  next?: string | null;
  /** The data of the batch scrape. */
  data?: ({ markdown?: string; pages?: ({ pageNumber?: number; markdown?: string })[] | null; blocks?: ({ pageNumber?: number; width?: number | null; height?: number | null; status?: string; items?: ({ id?: string; type?: string; label?: string | null; bbox?: (number)[] | null; content?: string; markdownSpan?: (number)[] | null; readingOrder?: number; source?: string | null; confidence?: { layout?: number | null; ocr?: number | null } })[] })[] | null; html?: string | null; rawHtml?: string | null; rawBase64?: string | null; links?: (string)[]; linksWithText?: ({ url: string; text: string })[]; emails?: (string)[]; phoneNumbers?: (string)[]; parsed?: { [key: string]: unknown } | null; screenshot?: string | null; metadata?: { title?: string | (string)[]; description?: string | (string)[]; language?: string | null | (string)[] | null; sourceURL?: string; url?: string; keywords?: string | (string)[]; ogLocaleAlternate?: (string)[]; canonicalUrl?: string; author?: string; alternates?: ({ href: string; hreflang?: string; type?: string; title?: string })[]; headings?: ({ level: number; text: string })[]; jsonLd?: ({ [key: string]: unknown })[]; markdownSource?: "markdown-direct" | "html-conversion"; "<any other metadata> "?: string; statusCode?: number; numPages?: number; totalPages?: number; error?: string | null; concurrencyLimited?: boolean; concurrencyQueueDurationMs?: number }; network?: ({ url: string; status: number; contentType?: string; body: string; encoding: "utf8" | "base64" })[] })[];
};

export type CrawlResponse = {
  success?: boolean;
  id?: string;
  url?: string;
  /** Crawler options generated from the `prompt` parameter. Returned only when `prompt` is provided. */
  promptGeneratedOptions?: { [key: string]: unknown };
  /** Effective crawler options after merging `promptGeneratedOptions` with explicit request parameters and defaults. Returned only when `prompt` is provided. */
  finalCrawlerOptions?: { [key: string]: unknown };
};

export type BatchScrapeResponseObj = {
  success?: boolean;
  id?: string;
  url?: string;
  /** If ignoreInvalidURLs is true, this is an array containing the invalid URLs that were specified in the request. If there were no invalid URLs, this will be an empty array. If ignoreInvalidURLs is false, this field will be undefined. */
  invalidURLs?: (string)[] | null;
};

export type MapResponse = {
  success?: boolean;
  links?: ({ url: string; title?: string; description?: string })[];
  /** Whether at least one URL was read from the site's sitemap. `false` means sitemaps were checked and none returned a URL. Omitted when sitemaps were not checked, such as with `sitemap` set to `skip`. Returned links still go through the path, subdomain and `limit` filters, so `true` with few links is possible. */
  sitemapFound?: boolean;
  /** Advisory message returned when crawl-only options (`includePaths`, `excludePaths`, `regexOnFullURL`, `crawlEntireDomain`, `deduplicateSimilarURLs`, `delay`, `ignoreRobotsTxt`, `maxDiscoveryDepth`) are passed and ignored, or when very few results are found for a non-base domain URL. */
  warning?: string;
};

/** For 'good', include valuableSources or valuableResults. For 'partial', include valuableSources, valuableResults, or missingContent. For 'bad', include missingContent or querySuggestions. */
export type SearchFeedbackRequest = {
  rating: "good" | "partial" | "bad";
  valuableSources?: ({ url: string; reason?: string })[];
  /** Results that were useful, each addressed by the `data` group it appears in and its 1-indexed position within that group. Results are returned grouped (`data.web`, `data.images`, `data.news`) and each group is numbered from 1 independently, so `source` is required. List every useful result; unlisted results are treated as not useful. Positions beyond what the group actually returned are ignored. */
  valuableResults?: ({ source: "web" | "images" | "news"; position: number; reason?: string })[];
  missingContent?: ({ topic: string; description?: string })[];
  querySuggestions?: string;
  origin?: string;
  integration?: string | null;
};

export type SupportAskRequest = {
  /** Question or issue for the support agent to diagnose. */
  question: string;
  /** Optional context about what the end user is trying to accomplish. */
  rationale?: string;
  [key: string]: unknown;
};

export type SupportAskResponse = {
  /** Diagnosis and recommended fix. */
  answer?: string;
  confidence?: "high" | "medium" | "low";
  /** Machine-readable API parameters that may fix the issue. */
  fixParameters?: { [key: string]: unknown } | null;
  /** Validation result when the support agent tested or attempted a fix. */
  validation?: { [key: string]: unknown } | null;
  /** Present when the support agent is blocked or needs more information. */
  feedback?: { [key: string]: unknown } | null;
  /** Total support-agent execution time in milliseconds. */
  durationMs?: number;
};

/** Public PII entity buckets supported by Firecrawl redaction. */
export type RedactPiiEntity = "PERSON" | "EMAIL" | "PHONE" | "LOCATION" | "FINANCIAL" | "SECRET";

/** Tuning options for PII redaction. */
export type RedactPiiOptions = {
  /** Redaction strategy. `accurate` is model-only and optimized for precision, `aggressive` increases recall with additional heuristics, and `fast` uses heuristics without the model call. */
  mode?: "accurate" | "aggressive" | "fast";
  /** Restrict redaction to these entity buckets. If omitted, all supported entities are redacted. */
  entities?: (RedactPiiEntity)[];
  /** `tag` replaces spans with placeholders like `<EMAIL>`, `mask` replaces characters with `*`, and `remove` deletes the span text. */
  replaceStyle?: "tag" | "mask" | "remove";
};

/** Source identifiers grouped by namespace. */
export type ResearchIdMap = { [key: string]: (string)[] | undefined };

export type ResearchPaperSignals = {
  /** Raw structural graph signal. */
  structural: number;
  /** Semantic score from the intent search. */
  semantic: number;
  /** Structural expansion article-rank score. */
  articleRank: number;
  /** Number of distinct seeds connected to this candidate. */
  seedOverlap: number;
};

export type ResearchPaperResult = {
  /** Canonical paper id, or web:<url> for SERP-discovered display results. */
  paperId: string;
  /** Preferred cite/fetch id such as arxiv:<id>, pmid:<id>, pmcid:<id>, or doi:<id>. */
  primaryId: string;
  ids?: ResearchIdMap;
  title: string;
  abstract: string;
  /** First 20 author names. GET /search/research/papers/{id} returns the full list. */
  authors?: (string)[];
  /** Creation date, YYYY-MM-DD. */
  createdDate?: string;
  /** Last update date, YYYY-MM-DD. */
  updateDate?: string;
  score: number;
  signals?: ResearchPaperSignals;
};

export type ResearchPaperMetadata = {
  /** Canonical paper id. */
  paperId: string;
  ids?: ResearchIdMap;
  title: string;
  abstract: string;
  /** Comma-joined author names. */
  authors?: string;
  /** Paper categories. */
  categories?: (string)[];
  /** Creation date, YYYY-MM-DD. */
  createdDate?: string;
  /** Last update date, YYYY-MM-DD. */
  updateDate?: string;
};

export type ResearchPassage = {
  /** In-body passage text. May include markdown tables. */
  text: string;
  /** Dense similarity score for the passage. */
  score: number;
};

export type ResearchSearchPapersResponse = {
  success: boolean;
  results: (ResearchPaperResult)[];
};

export type ResearchPaperMetadataResponse = {
  success: boolean;
  paper: ResearchPaperMetadata;
};

export type ResearchReadPaperResponse = {
  success: boolean;
  paper: ResearchPaperMetadata;
  paperId: string;
  query: string;
  passages: (ResearchPassage)[];
};

export type ResearchSimilarPapersResponse = {
  success: boolean;
  results: (ResearchPaperResult)[];
  poolSize: number;
  truncated: boolean;
  note?: string | null;
};

export type ResearchProteinOrganism = {
  /** NCBI taxon id. */
  taxonId: number;
  scientificName: string;
  /** UniProt common name. Left out when UniProt gives none. */
  commonName?: string;
};

/** Which identifier matched the entry. `secondary_accession` is an older accession that UniProt keeps on the current entry. An older accession that UniProt kept on several entries after a split returns `ambiguous`. `synonym` is a gene synonym. `name` is a recommended or alternative full protein name. */
export type ResearchProteinMatchedBy = "accession" | "secondary_accession" | "entry_name" | "gene" | "synonym" | "name";

export type ResearchProteinEvidence = {
  /** Evidence kind, mapped from the ECO code UniProt attaches to the statement. */
  kind: "experimental" | "large_scale_experimental" | "author_statement" | "curator_inference" | "by_similarity" | "sequence_analysis" | "imported" | "untagged";
  /** ECO code, such as `ECO:0000269`. Left out only when `kind` is `untagged`. */
  eco?: string;
  /** PubMed paper the evidence cites, such as `pmid:27974379`, in the form `GET /search/research/papers/{id}` accepts. */
  paperId?: string;
  /** Accession of the related UniProt entry the statement is inferred from, on `by_similarity` evidence. */
  fromProtein?: string;
};

export type ResearchProteinStatement = {
  /** Statement text as UniProt writes it: a location term, a location note, or the text of a function, disease, PTM, subunit, tissue specificity or domain comment. */
  text: string;
  /** `true` for the free-text note of a location comment. */
  note: boolean;
  /** Isoform or chain the statement applies to, such as `Isoform 2`. */
  molecule?: string;
  /** Membrane topology, on location statements, such as `Single-pass type I membrane protein`. */
  topology?: string;
  /** Membrane orientation, on location statements, such as `Cytoplasmic side`. */
  orientation?: string;
  /** Disease a disease statement is about, when UniProt names one. */
  diseaseName?: string;
  /** Acronym of that disease, when UniProt gives one. */
  diseaseAcronym?: string;
  /** OMIM id of that disease, such as `191170`. */
  mimId?: string;
  /** Evidence for the statement. A statement UniProt leaves without evidence has one item with `kind: "untagged"`. */
  evidence: (ResearchProteinEvidence)[];
};

export type ResearchProteinGoTerm = {
  /** GO term id, such as `GO:0005759`. */
  id: string;
  /** GO term name, such as `mitochondrial matrix`. */
  term: string;
  /** GO evidence code, such as `IDA`. */
  code: string;
  /** Database that assigned the term. */
  assignedBy: string;
  /** `pmid:` id of each PubMed paper cited for the term. Empty when no paper is loaded for the term. Only GO terms of human entries have paper ids. */
  paperIds: (string)[];
};

export type ResearchProteinInteraction = {
  /** UniProt accession of the interacting protein. It may be an unreviewed entry. */
  partner: string;
  /** Isoform or chain of the partner, when the interaction is with one form of it. */
  partnerMolecule?: string;
  /** Gene name of the partner. */
  partnerGene?: string;
  /** Isoform or chain of this entry that interacts. */
  molecule?: string;
  /** `true` when the partner is from another organism. */
  organismDiffers: boolean;
  /** Number of experiments IntAct holds for the interaction. */
  experiments: number;
  /** IntAct ids of this entry and of the partner. */
  intactIds: (string)[];
};

export type ResearchProteinFeature = {
  /** UniProt feature type. */
  type: "initiator_methionine" | "signal" | "propeptide" | "transit_peptide" | "chain" | "peptide" | "topological_domain" | "transmembrane" | "intramembrane" | "domain" | "repeat" | "zinc_finger" | "dna_binding" | "region" | "coiled_coil" | "motif" | "active_site" | "binding_site" | "site" | "non_standard_residue" | "modified_residue" | "lipidation" | "glycosylation" | "disulfide_bond" | "cross_link";
  /** First residue, counted from 1. Left out when UniProt gives no position. */
  start?: number;
  /** Last residue, counted from 1. Left out when UniProt gives no position. */
  end?: number;
  /** Isoform whose sequence the positions count on, when it is not the canonical one. */
  molecule?: string;
  /** Feature description, such as a domain name or a modification. */
  description?: string;
  /** UniProt id of the feature, such as `PRO_0000185246`. */
  id?: string;
  /** Ligand name, on binding sites. */
  ligand?: string;
  /** Ligand id, on binding sites, such as a ChEBI id. */
  ligandId?: string;
  /** Evidence for the feature. A feature UniProt leaves without evidence has one item with `kind: "untagged"`. */
  evidence: (ResearchProteinEvidence)[];
};

export type ResearchProteinEntry = {
  /** Primary UniProt accession, such as `Q6P087`. */
  accession: string;
  /** UniProt entry name, such as `RUSD3_HUMAN`. */
  entryName: string;
  /** Primary gene name. Left out when UniProt gives none. */
  gene?: string;
  /** Gene synonyms. */
  synonyms: (string)[];
  /** Recommended full protein name. */
  name: string;
  organism: ResearchProteinOrganism;
  matchedBy: ResearchProteinMatchedBy;
  /** UniProt page for the entry. */
  url: string;
  /** Subcellular location statements, in UniProt order. */
  subcellularLocation: (ResearchProteinStatement)[];
  /** Function statements, in UniProt order. */
  function: (ResearchProteinStatement)[];
  /** GO cellular-component terms with one of these experimental GO evidence codes: IDA, HDA, IPI, IMP, IEP, EXP, HTP, IGI. */
  goCellularComponent: (ResearchProteinGoTerm)[];
  /** Residues in the canonical sequence. */
  length?: number;
  /** Mass of the canonical sequence, in daltons. */
  mass?: number;
  /** Disease statements, in UniProt order. Each names its disease in `diseaseName` when UniProt gives one. */
  disease: (ResearchProteinStatement)[];
  /** Post-translational modification statements, in UniProt order. */
  ptm: (ResearchProteinStatement)[];
  /** Subunit structure statements, in UniProt order. */
  subunit: (ResearchProteinStatement)[];
  /** Tissue specificity statements, in UniProt order. */
  tissueSpecificity: (ResearchProteinStatement)[];
  /** Domain statements, in UniProt order. */
  domain: (ResearchProteinStatement)[];
  /** Up to 25 binary interactions from IntAct, those with the most experiments first. They carry no evidence kind and no paper. */
  interactions: (ResearchProteinInteraction)[];
  /** Full number of interactions. */
  interactionCount: number;
  /** Up to 50 sequence features in UniProt order, such as chains, domains, modified residues and binding sites. Natural variants, mutagenesis results and isoform sequences are left out. */
  features: (ResearchProteinFeature)[];
  /** Full number of features, not counting natural variants, mutagenesis results and isoform sequences. */
  featureCount: number;
  /** Number of natural variants, mutagenesis results and isoform sequences UniProt records for the entry. The response does not list them. */
  variantCount: number;
  /** Number of PDB structures the UniProt entry cross-references. */
  pdbCrossReferenceCount?: number;
  /** Every paper cited anywhere in the entry, once each: in the statements of every field, the GO terms and the features. It can hold papers cited only in `disease`, `ptm`, `subunit`, `tissueSpecificity`, `domain` or `features`. */
  paperIds: (string)[];
};

export type ResearchProteinCandidate = {
  /** Primary UniProt accession. Pass it as `protein` to look this entry up. */
  accession: string;
  entryName: string;
  /** Primary gene name. Left out when UniProt gives none. */
  gene?: string;
  /** Recommended full protein name. */
  name: string;
  organism: ResearchProteinOrganism;
  matchedBy: ResearchProteinMatchedBy;
};

export type ResearchProteinFoundResponse = {
  success: boolean;
  /** UniProt release the lookup reads, such as `2026_04`. */
  release: string;
  match: "found";
  protein: ResearchProteinEntry;
  /** Attribution and license notice for the UniProt data. */
  notice: string;
};

export type ResearchProteinAmbiguousResponse = {
  success: boolean;
  /** UniProt release the lookup reads, such as `2026_04`. */
  release: string;
  match: "ambiguous";
  /** Up to 10 matching entries, those in the requested organism first, then by accession. Candidates carry no annotation. */
  candidates: (ResearchProteinCandidate)[];
  /** Full number of matching entries. */
  candidateCount: number;
  /** Attribution and license notice for the UniProt data. */
  notice: string;
};

export type ResearchProteinNotFoundResponse = {
  success: boolean;
  /** UniProt release the lookup reads, such as `2026_04`. */
  release: string;
  match: "not_found";
  /** Attribution and license notice for the UniProt data. */
  notice: string;
};

export type DeveloperSearchResult = {
  /** Stable result id. Its prefix names the result kind, such as `issue:owner/repo#123` or `doc:<page URL>`. */
  id?: string;
  url?: string;
  /** Frequently absent on `doc` results, where the source page carries no usable title. Fall back to `url`. */
  title?: string;
  /** Matched passages in markdown, so tables and code blocks survive. */
  passages?: ({ text?: string; citation_url?: string; truncated?: boolean; served_span?: { start: number; end: number }; full_tokens_est?: number })[];
  /** SPDX license id, verbatim, including `NOASSERTION`. Absent when the license is not known. */
  license?: string;
};

export type DeveloperSearchResponse = {
  success?: boolean;
  /** True when the deadline passed before every best-effort stage finished, so the response holds the work completed by then. */
  partial?: boolean;
  results?: (DeveloperSearchResult)[];
  /** Present only when `repos` was sent. Echoes each slug with whether it is indexed, plus a per-type breakdown under `types`. */
  repos?: ({ repo?: string; canonicalRepo?: string; indexed?: boolean; types?: { issue?: boolean; pullRequest?: boolean; readme?: boolean } })[];
  /** Present only when `sources` was sent. Reports each id exactly as requested along with whether it is indexed. `indexed: true` means the source has a published generation, so documentation evidence from it may appear; `indexed: false` means nothing from that id can match, which distinguishes an id that is not in the index from a query that simply found nothing. */
  sources?: ({ source?: string; indexed?: boolean })[];
};

export type GovSearchResponse = {
  success?: boolean;
  data?: { web?: ({ url?: string; title?: string; description?: string; position?: number })[]; gov?: ({ url: string; title: string; description: string; position: number; jurisdiction?: string; court?: string; courtType?: string; cites?: (string)[]; citedAs?: (string)[]; lang?: string; updatedAt?: number })[] };
  /** Optional warning message. Returned when a request omits `jurisdiction` and results span multiple or unlabelled jurisdictions, or when upstream notes apply. */
  warning?: string;
};

export type EndpointFeedbackRequest = SearchFeedbackRequest & { endpoint: "search" | "scrape" | "parse" | "map" | "jobs"; jobId: string; objective?: string; externalRequestId?: string; issues?: (string)[]; tags?: (string)[]; note?: string; url?: string; pageNumbers?: (number)[]; metadata?: { [key: string]: unknown }; missingContent?: ({ topic: string; description?: string })[] };

export type FeedbackResponse = {
  success: boolean;
  feedbackId: string;
  creditsRefunded: number;
  alreadySubmitted?: boolean;
  dailyCapReached?: boolean;
  creditsRefundedToday?: number;
  dailyRefundCap?: number;
  warning?: string;
};

/** Per-request [Threat Protection](https://docs.firecrawl.dev/features/threat-protection) override. Fields you provide replace the corresponding fields of your organization's policy for this request only; omitted fields keep their organization-level values. Requires Threat Protection to be enabled for your team (enterprise feature) — otherwise the request is rejected with a 403. If your organization has disabled request overrides, any request that includes this object is rejected with a 403. If Threat Protection is enforced for your team, `mode` may not be set to `off`. */
export type ThreatProtectionOverride = {
  /** URL scanning mode for this request. `normal` checks URLs against Google Web Risk (+2 credits per URL scanned). */
  mode?: "off" | "normal";
  /** Normalized risk score (0–100) at or above which a classifier verdict blocks the URL. Lower is stricter. */
  riskScoreThreshold?: number;
  /** Domains to always block, as plain domains (`example.com`) or wildcard globs (`*.example.com`). No protocol, path, or port. */
  blacklist?: (string)[];
  /** Domains to always allow, as plain domains or wildcard globs. Wins over every other rule. */
  whitelist?: (string)[];
  /** Top-level domains to block outright, lowercase without the leading dot (e.g. `zip`). */
  blockedTlds?: (string)[];
  /** What to do when the classifier can't be reached: `closed` blocks the request, `open` allows it. */
  failurePolicy?: "open" | "closed";
};

/** What the turn stopped to ask. Answer it on the next turn of the thread with `exchange.approve` or `exchange.decline`. */
export type AgentPendingApproval = {
  /** Send this as `approvalId`. */
  id?: string;
  /** `calls`: paid provider calls held back by `requireApproval`. `terms`: providers whose data terms need accepting (`onTermsRequired: "ask"`). Absent on items written before terms offers existed, which are `calls`. */
  kind?: "calls" | "terms";
  /** Why the agent wants to make these calls. */
  reason?: string;
  /** The paid calls waiting for approval. Empty on a `terms` approval. */
  calls?: ({ id?: string; provider?: string; capability?: string; input?: { [key: string]: unknown }; more?: ({ [key: string]: unknown })[]; creditsEstimate?: number | null })[];
  /** On a `terms` approval, the providers whose terms need accepting. */
  terms?: ({ provider?: string; name?: string; capability?: string; adds?: string; version?: string; digest?: string | null; url?: string })[];
  /** Null until a later turn answers the approval. */
  resolution?: { approved?: boolean; callIds?: (string)[]; always?: boolean; byRunId?: string } | null;
};

/** What the run did with Alexandria. `toolkits` and `requireApproval` are what the run resolved to after thread inheritance. */
export type AgentExchangeSummary = {
  enabled?: boolean;
  /** Pinned providers. Empty or absent means every provider the team can use. */
  toolkits?: (string)[];
  requireApproval?: boolean;
  onTermsRequired?: "skip" | "ask";
  /** Paid provider calls the run made. */
  paidCalls?: number;
  /** Credits the provider calls used, or null when unknown. */
  creditsUsed?: number | null;
  /** Providers that would have helped but need data terms your team has not accepted. Any `onTermsRequired` mode. */
  skippedProviders?: ({ provider?: string; name?: string; capability?: string; adds?: string; reason?: "terms_required"; version?: string; termsUrl?: string })[];
  /** `onTermsRequired: "ask"` only, when a terms offer ended the turn: the calls to view and accept each provider's terms. Nothing here runs for you, and `terms/accept` must only be called after your user explicitly agrees. */
  requiresAction?: { type?: "accept_terms"; approvalId?: string; providers?: ({ provider?: string; name?: string; capability?: string; adds?: string; version?: string; digest?: string | null; url?: string; show?: { [key: string]: unknown }; accept?: { [key: string]: unknown } })[] };
};
