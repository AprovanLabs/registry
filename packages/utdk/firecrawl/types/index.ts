import type { AgentExchangeSummary, AgentPendingApproval, AgentTraceEvent, AlexandriaCall, AlexandriaScrapeResponse, AuditMetadata, BatchScrapeResponseObj, BatchScrapeStatusResponseObj, CrawlErrorsResponseObj, CrawlResponse, CrawlStatusResponseObj, DeveloperSearchResponse, DiscoveredTool, FeedbackResponse, Formats, GovSearchResponse, MapResponse, MonitorCheckDetailResponse, MonitorCheckListResponse, MonitorListResponse, MonitorNotification, MonitorResponse, MonitorRunResponse, MonitorSchedule, MonitorTarget, MonitorWebhook, ParseOptions, RedactPiiOptions, ResearchPaperMetadataResponse, ResearchPaperResult, ResearchProteinAmbiguousResponse, ResearchProteinFoundResponse, ResearchProteinNotFoundResponse, ResearchReadPaperResponse, ResearchSearchPapersResponse, ResearchSimilarPapersResponse, ScrapeOptions, ScrapeResponse, SuccessResponse, SupportAskResponse, ThreatProtectionOverride } from "./schemas.js";

export type FirecrawlClient = {
  /**
   * List monitors
   */
  listMonitors: (input: {
    limit?: number;
    offset?: number;
  }) => Promise<MonitorListResponse>;

  /**
   * Create a monitor
   */
  createMonitor: (input: {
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
  }) => Promise<MonitorResponse>;

  /**
   * Get a monitor
   */
  getMonitor: (input: {
    /** The monitor ID */
    monitorId: string;
  }) => Promise<MonitorResponse>;

  /**
   * Update a monitor
   */
  updateMonitor: (input: {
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
    /** The monitor ID */
    monitorId: string;
  }) => Promise<MonitorResponse>;

  /**
   * Delete a monitor
   */
  deleteMonitor: (input: {
    /** The monitor ID */
    monitorId: string;
  }) => Promise<SuccessResponse>;

  /**
   * Run a monitor
   */
  runMonitor: (input: {
    /** The monitor ID */
    monitorId: string;
  }) => Promise<MonitorRunResponse>;

  /**
   * List monitor checks
   */
  listMonitorChecks: (input: {
    /** The monitor ID */
    monitorId: string;
    limit?: number;
    offset?: number;
    /** Filter checks by status. */
    status?: "queued" | "running" | "completed" | "failed" | "partial" | "skipped_overlap" | "skipped_no_credits";
  }) => Promise<MonitorCheckListResponse>;

  /**
   * Get a monitor check
   */
  getMonitorCheck: (input: {
    /** The monitor ID */
    monitorId: string;
    /** The monitor check ID */
    checkId: string;
    limit?: number;
    /** Number of page results to skip. Use the `next` URL from the previous response for pagination. */
    skip?: number;
    status?: "same" | "new" | "changed" | "removed" | "error";
  }) => Promise<MonitorCheckDetailResponse>;

  /**
   * Scrape a single URL and optionally extract information using an LLM
   */
  scrapeAndExtractFromUrl: (input: {
    /** The URL to scrape */
    url: string;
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
    /** If true, this will enable zero data retention for this scrape. To enable this feature, please contact help@firecrawl.dev */
    zeroDataRetention?: boolean;
    /** Execute one or more catalogued provider tools instead of scraping a URL. Cannot be combined with `url`, `formats`, or other scrape options (400); the only allowed sibling keys are `timeout`, `origin`, and `integration`. Use the `x-request-id` request header as a client-chosen idempotency key (1 to 128 characters of letters, digits, `.`, `_`, `:`, `-`) — it is echoed back, and a completed request with the same key replays its original response and `scrape_id` instead of re-executing. To browse the catalogue and read tool contracts for free, call Find Tools: set `provider` to `firecrawl`, `capability` to `find-tools`, and `options` to a `FindToolsOptions` object. The result `data` is a `FindToolsData` page. */
    alexandria?: AlexandriaCall | (AlexandriaCall)[];
    /** When true on an ordinary URL scrape, `data.tools` lists tool contracts matched to the scraped page's domain (same `DiscoveredTool` shape as search). Requires the team's Alexandria access to be enabled and no zero data retention (403 otherwise). Free. */
    domainTools?: boolean;
    /** How much of each tool contract to return in `data.tools` when `domainTools` is true. `compact` returns only `provider`, `capability`, and `description`. `summary` returns the full tool entry without `options` and `response`. `full` also returns `options`, `response`, and `examples`. If you omit it, tools are returned as with `summary`. */
    toolDetail?: "compact" | "summary" | "full";
  }) => Promise<ScrapeResponse | AlexandriaScrapeResponse>;

  /**
   * Interact with the browser session associated with a scrape job
   */
  interactWithScrapeBrowserSession: (input: {
    /** Code to execute in the scrape-bound browser sandbox */
    code: string;
    /** Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands. */
    language?: "python" | "node" | "bash";
    /** Execution timeout in seconds */
    timeout?: number;
    /** Optional origin label used for execution telemetry */
    origin?: string;
    /** The scrape job ID */
    jobId: string;
  }) => Promise<{ success?: boolean; cdpUrl?: string | null; liveViewUrl?: string | null; interactiveLiveViewUrl?: string | null; output?: string | null; stdout?: string | null; result?: string | null; stderr?: string | null; exitCode?: number | null; killed?: boolean; error?: string | null }>;

  /**
   * Stop the interactive browser session associated with a scrape job
   */
  stopInteractiveScrapeBrowserSession: (input: {
    /** The scrape job ID */
    jobId: string;
  }) => Promise<{ success?: boolean }>;

  /**
   * Upload and parse a file
   */
  parseFile: (input: {
    /** The file bytes to parse. Supported document extensions: .html, .htm, .xhtml, .pdf, .docx, .doc, .docm, .odt, .ods, .odp, .rtf, .xlsx, .xls, .xlsm, .xlsb, .pptx, .ppt, .pptm, .epub, .csv. Supported raster image extensions (OCR): .png, .jpg, .jpeg, .tif, .tiff, .gif, .bmp, .jp2, .jpx, .jpf, .j2k, .j2c, .webp, .avif (SVG and HEIC are not supported). */
    file: string;
    options?: ParseOptions;
  }) => Promise<ScrapeResponse>;

  /**
   * List file formats supported by /parse
   */
  getParseFormats: () => Promise<{ success?: boolean; data?: { formats?: ({ format?: string; kind?: "document" | "image"; extensions?: (string)[]; mimeTypes?: (string)[]; available?: boolean })[] } }>;

  /**
   * Scrape multiple URLs and optionally extract information using an LLM
   */
  scrapeAndExtractFromUrls: (input: {
    urls: (string)[];
    /** A webhook specification object. */
    webhook?: { url: string; headers?: { [key: string]: string | undefined }; metadata?: { [key: string]: unknown }; events?: ("completed" | "page" | "failed" | "started")[] };
    /** Maximum number of concurrent scrapes. This parameter allows you to set a concurrency limit for this batch scrape. If not specified, the batch scrape adheres to your team's concurrency limit. */
    maxConcurrency?: number;
    /** When true, invalid URLs in the urls array are skipped. The batch runs on the remaining valid URLs, and the skipped URLs are returned in invalidURLs. When omitted or false, one invalid URL rejects the whole request with a 400 and no job is created. */
    ignoreInvalidURLs?: boolean;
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
    /** If true, this will enable zero data retention for this batch scrape. To enable this feature, please contact help@firecrawl.dev */
    zeroDataRetention?: boolean;
  }) => Promise<BatchScrapeResponseObj>;

  /**
   * Get the status of a batch scrape job
   */
  getBatchScrapeStatus: (input: {
    /** The ID of the batch scrape job */
    id: string;
  }) => Promise<BatchScrapeStatusResponseObj>;

  /**
   * Cancel a batch scrape job
   */
  cancelBatchScrape: (input: {
    /** The ID of the batch scrape job */
    id: string;
  }) => Promise<{ status?: "cancelled" }>;

  /**
   * Get the errors of a batch scrape job
   */
  getBatchScrapeErrors: (input: {
    /** The ID of the batch scrape job */
    id: string;
  }) => Promise<CrawlErrorsResponseObj>;

  /**
   * Get the status of a crawl job
   */
  getCrawlStatus: (input: {
    /** The ID of the crawl job */
    id: string;
  }) => Promise<CrawlStatusResponseObj>;

  /**
   * Cancel a crawl job
   */
  cancelCrawl: (input: {
    /** The ID of the crawl job */
    id: string;
  }) => Promise<{ status?: "cancelled" }>;

  /**
   * Get the errors of a crawl job
   */
  getCrawlErrors: (input: {
    /** The ID of the crawl job */
    id: string;
  }) => Promise<CrawlErrorsResponseObj>;

  /**
   * Crawl multiple URLs based on options
   */
  crawlUrls: (input: {
    /** The base URL to start crawling from */
    url: string;
    /** A prompt to use to generate the crawler options (all the parameters below) from natural language. Explicitly set parameters will override the generated equivalents. */
    prompt?: string;
    /** URL pathname regex patterns that exclude matching URLs from the crawl. For example, if you set "excludePaths": ["blog/.*"] for the base URL firecrawl.dev, any results matching that pattern will be excluded, such as https://www.firecrawl.dev/blog/firecrawl-launch-week-1-recap. Patterns use Rust regex (RE2-style) syntax: look-around and backreferences are not supported, and a pattern that does not compile is rejected with a 400. Each field accepts at most 1000 patterns of at most 2000 characters each, and includePaths and excludePaths together may contain at most 1000 patterns and 100,000 characters in total. For keyword-style filtering, send one short pattern per term rather than combining terms into a single long alternation. */
    excludePaths?: (string)[];
    /** URL pathname regex patterns that include matching URLs in the crawl. Only the paths that match the specified patterns will be included in the response. Note: the starting URL is also checked against these patterns — if it does not match, the crawl may return 0 pages. For example, if you set "includePaths": ["blog/.*"] for the base URL firecrawl.dev/blog, only pages under /blog/ will be included in the results, such as https://www.firecrawl.dev/blog/firecrawl-launch-week-1-recap. Patterns use Rust regex (RE2-style) syntax: look-around and backreferences are not supported, and a pattern that does not compile is rejected with a 400. Each field accepts at most 1000 patterns of at most 2000 characters each, and includePaths and excludePaths together may contain at most 1000 patterns and 100,000 characters in total. For keyword-style filtering, send one short pattern per term rather than combining terms into a single long alternation. */
    includePaths?: (string)[];
    /** Maximum depth to crawl based on discovery order. The root site and sitemapped pages has a discovery depth of 0. For example, if you set it to 1, and you set `sitemap: 'skip'`, you will only crawl the entered URL and all URLs that are linked on that page. */
    maxDiscoveryDepth?: number;
    /** Sitemap mode when crawling. If you set it to 'skip', the crawler will ignore the website sitemap and only crawl the entered URL and discover pages from there onwards. If you set it to 'only', the crawler will only crawl URLs from the sitemap (plus the start URL) and will not discover links from HTML. */
    sitemap?: "skip" | "include" | "only";
    /** Do not re-scrape the same path with different (or none) query parameters */
    ignoreQueryParameters?: boolean;
    /** When true, includePaths and excludePaths regex patterns are matched against the full URL (including query parameters) instead of just the URL pathname. Useful when you need to filter URLs based on query strings. */
    regexOnFullURL?: boolean;
    /** Maximum number of pages to crawl. Default limit is 10000. */
    limit?: number;
    /** Allows the crawler to follow internal links to sibling or parent URLs, not just child paths.  false: Only crawls deeper (child) URLs. → e.g. /features/feature-1 → /features/feature-1/tips ✅ → Won't follow /pricing or / ❌  true: Crawls any internal links, including siblings and parents. → e.g. /features/feature-1 → /pricing, /, etc. ✅  Use true for broader internal coverage beyond nested paths. */
    crawlEntireDomain?: boolean;
    /** Allows the crawler to follow links to external websites. External links are followed one hop (the links found on those external pages are not crawled). Links pointing to an external site's homepage (a root URL with no path) are skipped and reported in Get Crawl Errors with the code EXTERNAL_LINK; redirects to an external homepage are skipped for the same reason. */
    allowExternalLinks?: boolean;
    /** Allows the crawler to follow links to subdomains of the main domain. */
    allowSubdomains?: boolean;
    /** Ignore the website's robots.txt rules. Enterprise only — contact support@firecrawl.com to enable. */
    ignoreRobotsTxt?: boolean;
    /** Custom User-Agent string for robots.txt evaluation. When set, robots.txt is fetched with this User-Agent and allow/disallow rules are matched against it instead of the default. Enterprise only — contact support@firecrawl.com to enable. */
    robotsUserAgent?: string;
    /** Delay in seconds between scrapes. This helps respect website rate limits. Setting this forces concurrency to 1. */
    delay?: number;
    /** Maximum number of concurrent scrapes. This parameter allows you to set a concurrency limit for this crawl. If not specified, the crawl adheres to your team's concurrency limit. */
    maxConcurrency?: number;
    /** A webhook specification object. */
    webhook?: { url: string; headers?: { [key: string]: string | undefined }; metadata?: { [key: string]: unknown }; events?: ("completed" | "page" | "failed" | "started")[] };
    scrapeOptions?: ScrapeOptions;
    /** If true, this will enable zero data retention for this crawl. To enable this feature, please contact help@firecrawl.dev */
    zeroDataRetention?: boolean;
  }) => Promise<CrawlResponse>;

  /**
   * Map multiple URLs based on options
   */
  mapUrls: (input: {
    /** The base URL to start crawling from */
    url: string;
    /** Specify a search query to order the results by relevance. Example: 'blog' will return URLs that contain the word 'blog' in the URL ordered by relevance. */
    search?: string;
    /** Sitemap mode when mapping. If you set it to `skip`, the sitemap won't be used to find URLs. If you set it to `only`, only URLs that are in the sitemap will be returned. By default (`include`), the sitemap and other methods will be used together to find URLs. */
    sitemap?: "skip" | "include" | "only";
    /** Include subdomains of the website */
    includeSubdomains?: boolean;
    /** Do not return URLs with query parameters */
    ignoreQueryParameters?: boolean;
    /** Bypass the sitemap cache to retrieve fresh URLs. Sitemap data is cached for up to 7 days; use this parameter when your sitemap has been recently updated. */
    ignoreCache?: boolean;
    /** Maximum number of links to return */
    limit?: number;
    /** Timeout in milliseconds. There is no timeout by default. */
    timeout?: number;
    /** Location settings for the request. When specified, this will use an appropriate proxy if available and emulate the corresponding language and timezone settings. Defaults to 'US' if not specified. */
    location?: { country?: string; languages?: (string)[] };
    auditMetadata?: AuditMetadata;
    threatProtection?: ThreatProtectionOverride;
  }) => Promise<MapResponse>;

  /**
   * List agent runs
   */
  listAgents: (input: {
    /** Only return agent runs created before this unix millisecond timestamp. Pages are fixed at 20 runs; use the `before` value from the previous page's `next` URL to fetch the next page. */
    before?: number;
  }) => Promise<{ success?: boolean; agents?: ({ id?: string; createdAt?: string; targetHint?: string; origin?: string; integration?: string; settings?: { hidden?: boolean; starred?: boolean; label?: string }; status?: "processing" | "completed" | "failed"; options?: { urls?: (string)[]; prompt?: string; schema?: { [key: string]: unknown }; model?: "spark-2" | "spark-1-pro" | "spark-1-mini"; effort?: "low" | "medium" | "high"; safe?: boolean } })[]; next?: string }>;

  /**
   * Start an agent task for agentic data extraction
   */
  startAgent: (input: {
    /** Optional list of URLs to constrain the agent to */
    urls?: (string)[];
    /** The prompt describing what data to extract */
    prompt: string;
    /** Optional JSON schema to structure the extracted data */
    schema?: { [key: string]: unknown };
    /** Maximum credits to spend on this agent task. Defaults to 2500 if not set. Values above 2,500 are always billed as paid requests. */
    maxCredits?: number;
    /** If true, agent will only visit URLs provided in the urls array */
    strictConstrainToURLs?: boolean;
    /** The model to use for the agent task. spark-2 is the default and the model every run executes on. The Spark 1 model names remain accepted for backwards compatibility but are deprecated and route to spark-2. */
    model?: "spark-2" | "spark-1-mini" | "spark-1-pro";
    /** Reasoning budget for the agent task. Every run executes on spark-2, so effort can be sent with or without model. */
    effort?: "low" | "medium" | "high";
    /** A webhook specification object. Subscribes to agent lifecycle events (agent.started, agent.action, agent.completed, agent.failed, agent.cancelled). */
    webhook?: { url: string; headers?: { [key: string]: string | undefined }; metadata?: { [key: string]: string | undefined }; events?: ("started" | "action" | "completed" | "failed" | "cancelled")[] };
    auditMetadata?: AuditMetadata;
    threatProtection?: ThreatProtectionOverride;
    /** Continue an existing thread: pass the `threadId` an earlier run returned, and this request runs as that thread's next turn. Omitted `urls`, `schema`, `effort`, `mode` and `exchange` settings carry over from the previous turn. Omit `threadId` to start a new thread. */
    threadId?: string;
    /** `extract` returns the complete structured result in `data` every turn. `chat` lets a follow-up that asks for no new data get a short reply in `message` instead of a re-run. `exchange.requireApproval` needs `chat` on the same request. Omitted on a follow-up turn keeps the thread's mode. */
    mode?: "extract" | "chat";
    /** Run the agent with Zero Data Retention: Firecrawl keeps no prompt, result or step content in logs or storage, only billing and status metadata. The result is kept for 24 hours for retrieval, then deleted. Requires Scrape ZDR and Search ZDR to be enabled for your team, otherwise the request returns 400 `zdr_not_enabled`. Cannot be combined with `threadId`. With `exchange`, only capabilities that support ZDR are used. See [Zero Data Retention](https://docs.firecrawl.dev/features/agent#zero-data-retention-zdr). */
    zeroDataRetention?: boolean;
    /** Proxy country for every request the agent makes during the run: scrapes, batch scrapes and browser sessions go out from this country, and the agent cannot change it. Search results are localized to the country. Omitted on a follow-up turn keeps the thread's country. See [Choosing a location](https://docs.firecrawl.dev/features/agent#choosing-a-location). */
    location?: { country: string };
    /** When `true`, every web search the agent makes during the run filters explicit content, the same filter as the search endpoint's `safe` option. Pages the agent scrapes or opens in a browser are not filtered. Omit to keep the default behavior, which does not apply the filter. Omitted on a follow-up turn keeps the thread's setting; `false` turns it off. */
    safe?: boolean;
    /** Let the agent call your team's [Alexandria](https://docs.firecrawl.dev/features/alexandria) data providers during the run. Without this object the run uses the web only (a follow-up turn inherits the previous turn's settings). See [Use your connected Alexandria tools](https://docs.firecrawl.dev/features/agent#use-your-connected-alexandria-tools). */
    exchange?: { enabled?: boolean; toolkits?: (string)[]; maxCalls?: number; requireApproval?: boolean; approve?: { approvalId: string; callIds?: (string)[]; always?: boolean }; decline?: { approvalId: string }; onTermsRequired?: "skip" | "ask" };
  }) => Promise<{ success?: boolean; id?: string; threadId?: string; threadTurn?: number }>;

  /**
   * Get the status of an agent job
   */
  getAgentStatus: (input: {
    /** The ID of the agent job */
    jobId: string;
  }) => Promise<{ success?: boolean; status?: "processing" | "completed" | "failed"; data?: { [key: string]: unknown }; partial?: unknown; partialSchemaValid?: boolean; stopReason?: "credit_limit_reached"; message?: string; model?: "spark-2" | "spark-1-pro" | "spark-1-mini"; effort?: "low" | "medium" | "high"; safe?: boolean; error?: string; expiresAt?: string; creditsUsed?: number; threadId?: string; threadTurn?: number; mode?: "extract" | "chat"; suggestions?: ({ label?: string; prompt?: string })[]; pendingApproval?: AgentPendingApproval; exchange?: AgentExchangeSummary }>;

  /**
   * Cancel an agent job
   */
  cancelAgent: (input: {
    /** The ID of the agent job */
    jobId: string;
  }) => Promise<{ success?: boolean }>;

  /**
   * Get the execution trace of an agent job
   */
  getAgentTrace: (input: {
    /** The ID of the agent job */
    jobId: string;
    /** If "true", include the currently active browser sessions with live view URLs. */
    liveView?: "true" | "false";
  }) => Promise<{ success?: boolean; id?: string; events?: (AgentTraceEvent)[]; creditsUsed?: number; activeBrowserSessions?: ({ id?: string; liveViewUrl?: string; viewport?: { width?: number; height?: number } })[] }>;

  /**
   * Get an output snapshot of an agent job
   */
  getAgentSnapshot: (input: {
    /** The ID of the agent job */
    jobId: string;
    /** The ID of the snapshot, from an artifact.updated trace event */
    snapshotId: string;
  }) => Promise<{ success?: boolean; id?: string; snapshotId?: string; snapshot?: string }>;

  /**
   * Get all active crawls for the authenticated team
   */
  getActiveCrawls: () => Promise<{ success: boolean; crawls?: ({ id: string; teamId: string; url: string; options: { scrapeOptions?: ScrapeOptions } })[] }>;

  /**
   * Get remaining credits for the authenticated team
   */
  getCreditUsage: () => Promise<{ success?: boolean; data?: { remainingCredits?: number; planCredits?: number; billingPeriodStart?: string | null; billingPeriodEnd?: string | null } }>;

  /**
   * Get historical credit usage for the authenticated team
   */
  getHistoricalCreditUsage: (input: {
    /** Get historical credit usage by API key */
    byApiKey?: boolean;
  }) => Promise<{ success?: boolean; periods?: ({ startDate?: string; endDate?: string; apiKey?: string | null; totalCredits?: number })[] }>;

  /**
   * Get remaining tokens for the authenticated team (Extract only)
   */
  getTokenUsage: () => Promise<{ success?: boolean; data?: { remainingTokens?: number; planTokens?: number; billingPeriodStart?: string | null; billingPeriodEnd?: string | null } }>;

  /**
   * Get historical token usage for the authenticated team (Extract only)
   */
  getHistoricalTokenUsage: (input: {
    /** Get historical token usage by API key */
    byApiKey?: boolean;
  }) => Promise<{ success?: boolean; periods?: ({ startDate?: string; endDate?: string; apiKey?: string | null; totalTokens?: number })[] }>;

  /**
   * Metrics about your team's scrape queue
   */
  getQueueStatus: () => Promise<{ success?: boolean; jobsInQueue?: number; activeJobsInQueue?: number; waitingJobsInQueue?: number; maxConcurrency?: number; mostRecentSuccess?: string | null }>;

  /**
   * Lists your team's recent API activity from the last 24 hours. Returns metadata about each job including the job ID, which can be used with the corresponding GET endpoint (e.g. GET /crawl/{id}) to retrieve full results. Supports cursor-based pagination and filtering by endpoint.
   */
  getActivity: (input: {
    /** Filter by endpoint */
    endpoint?: "alexandria" | "scrape" | "crawl" | "batch_scrape" | "search" | "extract" | "llmstxt" | "deep_research" | "map" | "agent" | "browser" | "interact";
    /** Maximum number of results per page */
    limit?: number;
    /** Cursor for pagination. Use the cursor value from the previous response. */
    cursor?: string;
  }) => Promise<{ success?: boolean; data?: ({ id?: string; endpoint?: "alexandria" | "scrape" | "crawl" | "batch_scrape" | "search" | "extract" | "llmstxt" | "deep_research" | "map" | "agent" | "browser" | "interact"; api_version?: string; created_at?: string; target?: string | null })[]; cursor?: string | null; has_more?: boolean }>;

  /**
   * Search and optionally scrape search results
   */
  searchAndScrape: (input: {
    /** The search query */
    query: string;
    /** Maximum number of results to return (per source type when using multiple sources) */
    limit?: number;
    /** Sources to search. Will determine the arrays available in the response. Defaults to ['web']. Plain string values (e.g. `["web", "papers"]`) and mixed string/object arrays are also accepted. The `papers` source queries the Research Index and returns structured paper records in `data.papers`; it is free and is never counted in `creditsUsed` (subject to the Research Index rate and daily limits). The `alexandria` source returns tool contracts discovered from the Alexandria catalogue in `data.tools` instead of search results; it is free and is never counted in `creditsUsed`. Requires the team's Alexandria access to be enabled (403 otherwise). */
    sources?: ({ type: "web"; tbs?: string; location?: string } | { type: "images" } | { type: "news" } | { type: "alexandria" } | { type: "papers"; from?: string; to?: string; sort?: "relevance" | "date_desc"; authors?: (string)[]; categories?: (string)[] })[];
    /** Search lane. `instant` is the standard rate, 2 credits per 10 results. `ultra` also calls paid sources for structured records in `data.additionalResults`, charging each source's own price, up to 20 credits for the search, and caps the timeout at 20 seconds. Zero data retention requests run as `instant`. See [Search lanes](/features/search#search-lanes-instant-and-ultra). */
    lane?: "instant" | "ultra";
    /** Include tool contracts whose provider matches the domains of the returned web results. Defaults to on when `alexandria` is among the sources; set `false` to disable, or `true` alone to add domain-matched tools beside ordinary web results. Free. */
    domainTools?: boolean;
    /** How much of each tool contract to return in `data.tools`. `compact` returns only `provider`, `capability`, and `description`. `summary` returns the full tool entry without `options` and `response`. `full` also returns `options`, `response`, and `examples`. */
    toolDetail?: "compact" | "summary" | "full";
    /** Categories to filter results by. Pass either an array of category names, such as `["research", "pdf"]`, or an array of objects, such as `[{"type": "research"}]`; one array cannot mix the two forms. `developer` and `gov` must be the only entry in the array, and combining either with another category returns `400`. `research` restricts web results to academic and research websites and returns them in `data.web`; to search paper records, use `GET /search/research/papers`. Defaults to [], which means results will not be filtered by any categories. */
    categories?: ("developer" | "gov" | "research" | "pdf")[] | ({ type: "developer" } | { type: "gov" } | { type: "research" } | { type: "pdf" })[];
    /** Restricts search results to the specified domains. Domains should be hostnames only, without protocol or path. Can be combined with `excludeDomains` (for example, include a parent domain and exclude a subdomain); exact duplicates across both lists are rejected. */
    includeDomains?: (string)[];
    /** Excludes search results from the specified domains. Domains should be hostnames only, without protocol or path. Can be combined with `includeDomains`; `excludeDomains` takes precedence for subdomains, and exact duplicates across both lists are rejected. */
    excludeDomains?: (string)[];
    /** Structured ISO date range filter (`YYYY-MM-DD`). Specify `from`, `to`, or both (`from` must be on or before `to`). Maps to a custom date range for `web` and `news` sources and to `from`/`to` bounds for the `papers` source (where per-source `from`/`to` overrides top-level `date`). Cannot be combined with `tbs`. */
    date?: { from?: string; to?: string };
    /** Time-based search parameter. Supports predefined time ranges (`qdr:h`, `qdr:d`, `qdr:w`, `qdr:m`, `qdr:y`), custom date ranges (`cdr:1,cd_min:MM/DD/YYYY,cd_max:MM/DD/YYYY`), and sort by date (`sbd:1`). Values can be combined, e.g. `sbd:1,qdr:w`. Cannot be combined with `date`. */
    tbs?: string;
    /** Location parameter for search results (e.g. `San Francisco,California,United States`). For best results, set both this and the `country` parameter. */
    location?: string;
    /** ISO country code for geo-targeting search results (e.g. `US`). For best results, set both this and the `location` parameter. */
    country?: string;
    /** When `true`, filters explicit content from search results (SafeSearch). Omit to keep the default behavior, which does not apply the filter. */
    safe?: boolean;
    /** Timeout in milliseconds */
    timeout?: number;
    /** Excludes URLs from the search results that are invalid for other Firecrawl endpoints. This helps reduce errors if you are piping data from search into other Firecrawl API endpoints. */
    ignoreInvalidURLs?: boolean;
    /** Generate query-relevant highlights for search results. Set to `false` to return provider descriptions or snippets without highlighting, `true` to enable highlights, or `{ "maxCharacters": 500 }` to enable highlights with a per-result character cap (`100` to `20000`). */
    highlights?: boolean | { maxCharacters?: number };
    /** Enterprise search options for Zero Data Retention (ZDR). Use `["zdr"]` for end-to-end ZDR (10 credits / 10 results) or `["anon"]` for anonymized ZDR (2 credits / 10 results). Must be enabled for your team. */
    enterprise?: ("anon" | "zdr")[];
    /** Options for scraping search results */
    scrapeOptions?: ScrapeOptions;
    threatProtection?: ThreatProtectionOverride;
  }) => Promise<{ success?: boolean; data?: { web?: ({ title?: string; description?: string; url?: string; markdown?: string | null; html?: string | null; rawHtml?: string | null; links?: (string)[]; linksWithText?: ({ url: string; text: string })[]; emails?: (string)[]; phoneNumbers?: (string)[]; parsed?: { [key: string]: unknown } | null; screenshot?: string | null; audio?: string | null; video?: string | null; metadata?: { title?: string; description?: string; sourceURL?: string; url?: string; statusCode?: number; numPages?: number; totalPages?: number; error?: string | null } })[]; images?: ({ title?: string; imageUrl?: string; imageWidth?: number; imageHeight?: number; url?: string; position?: number })[]; news?: ({ title?: string; snippet?: string; url?: string; date?: string; imageUrl?: string; position?: number; markdown?: string | null; html?: string | null; rawHtml?: string | null; links?: (string)[]; linksWithText?: ({ url: string; text: string })[]; emails?: (string)[]; phoneNumbers?: (string)[]; parsed?: { [key: string]: unknown } | null; screenshot?: string | null; audio?: string | null; video?: string | null; metadata?: { title?: string; description?: string; sourceURL?: string; url?: string; statusCode?: number; numPages?: number; totalPages?: number; error?: string | null } })[]; tools?: (DiscoveredTool)[]; papers?: (ResearchPaperResult)[]; additionalResults?: ({ type: string; role?: "enrichment" | "result"; attachedToUrl?: string; upgradeHint?: { capability: string; reason: string }; url?: string; title?: string; summary?: string; attribution?: string | null; asOf?: string | null; data: { [key: string]: unknown } })[] }; warning?: string | null; id?: string; creditsUsed?: number; lane?: "instant" | "ultra" | null; maxCredits?: number | null; maxCreditsReached?: boolean }>;

  /**
   * List interact sessions
   */
  listBrowserSessions: (input: {
    /** Filter sessions by status */
    status?: "active" | "destroyed";
  }) => Promise<{ success?: boolean; sessions?: ({ id?: string; status?: "active" | "destroyed"; cdpUrl?: string; liveViewUrl?: string; interactiveLiveViewUrl?: string; streamWebView?: boolean; createdAt?: string; lastActivity?: string })[] }>;

  /**
   * Create an interact session
   */
  createBrowserSession: (input: {
    /** Total time-to-live in seconds for the interact session */
    ttl?: number;
    /** Time in seconds before the session is destroyed due to inactivity */
    activityTtl?: number;
    /** Whether to stream a live view of the browser */
    streamWebView?: boolean;
    /** Enable ad and cookie popup blocking, as in scrape. Sessions started from a scrape with interact use the scrape's blockAds. */
    blockAds?: boolean;
    /** Enable persistent storage across interact sessions. Data saved in one session can be loaded in a later session using the same name. */
    profile?: { name: string; saveChanges?: boolean };
    /** Country the session browses from. Defaults to the US. Sessions started from a scrape with interact use the scrape's location. */
    location?: { country: string };
  }) => Promise<{ success?: boolean; id?: string; cdpUrl?: string; liveViewUrl?: string; interactiveLiveViewUrl?: string; expiresAt?: string }>;

  /**
   * Execute code in an interact session
   */
  executeBrowserCode: (input: {
    /** Code to execute in the browser sandbox */
    code: string;
    /** Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands. */
    language?: "python" | "node" | "bash";
    /** Execution timeout in seconds */
    timeout?: number;
    /** The interact session ID */
    sessionId: string;
  }) => Promise<{ success?: boolean; stdout?: string | null; result?: string | null; stderr?: string | null; exitCode?: number | null; killed?: boolean; error?: string | null }>;

  /**
   * Delete an interact session
   */
  deleteBrowserSession: (input: {
    /** The interact session ID */
    sessionId: string;
  }) => Promise<{ success?: boolean; sessionDurationMs?: number; creditsBilled?: number }>;

  /**
   * Returns the team's saved persistent browser profiles ordered newest saved first. Also aliased at `GET /interact/profiles`.
   */
  listBrowserProfiles: () => Promise<{ success: boolean; profiles: ({ name: string; createdAt: string; savedAt: string; sizeBytes?: number })[] }>;

  /**
   * Get the status of a scrape job
   */
  getScrapeStatus: (input: {
    /** The ID of the job */
    jobId: string;
  }) => Promise<ScrapeResponse>;

  /**
   * Submit feedback for a search job
   */
  submitSearchFeedback: (input: {
    rating: "good" | "partial" | "bad";
    valuableSources?: ({ url: string; reason?: string })[];
    /** Results that were useful, each addressed by the `data` group it appears in and its 1-indexed position within that group. Results are returned grouped (`data.web`, `data.images`, `data.news`) and each group is numbered from 1 independently, so `source` is required. List every useful result; unlisted results are treated as not useful. Positions beyond what the group actually returned are ignored. */
    valuableResults?: ({ source: "web" | "images" | "news"; position: number; reason?: string })[];
    missingContent?: ({ topic: string; description?: string })[];
    querySuggestions?: string;
    origin?: string;
    integration?: string | null;
    /** Search job id returned by /search. */
    jobId: string;
  }) => Promise<FeedbackResponse>;

  /**
   * Diagnose Firecrawl job, account, and API usage issues with an AI support agent.
   */
  askSupportAgent: (input: {
    /** Question or issue for the support agent to diagnose. */
    question: string;
    /** Optional context about what the end user is trying to accomplish. */
    rationale?: string;
    [key: string]: unknown;
  }) => Promise<SupportAskResponse>;

  /**
   * Search papers
   */
  researchSearchPapers: (input: {
    /** Natural-language paper search query. */
    query: string;
    /** Maximum number of ranked papers to return. */
    k?: number;
    /** Author substring filter. Repeat or pass a comma-separated value; all filters must match. */
    authors?: string;
    /** Paper category filter. Repeat or pass a comma-separated value; all filters must match. */
    categories?: string;
    /** Inclusive lower bound on created/updated date. */
    from?: string;
    /** Inclusive upper bound on created/updated date. */
    to?: string;
    /** Result order. `relevance` (default) returns the most relevant papers first. `date_desc` returns the newest papers among the most relevant matches, newest first by created date, with undated papers last. It does not list every paper in a date range; use `from` and `to` for that. */
    sort?: "relevance" | "date_desc";
  }) => Promise<ResearchSearchPapersResponse>;

  /**
   * Inspect or read a paper
   */
  researchGetPaper: (input: {
    /** Paper reference: a canonical paperId or source-specific primaryId. */
    id: string;
    /** When present, returns the top matching full-text passages for this question. Omit it to inspect metadata only. */
    query?: string;
    /** Passage count for read mode. Only valid when query is present. */
    k?: number;
  }) => Promise<ResearchPaperMetadataResponse | ResearchReadPaperResponse>;

  /**
   * Find related papers
   */
  researchRelatedPapers: (input: {
    /** Primary seed paper reference. */
    id: string;
    /** Natural-language ranking/filtering intent used for semantic ranking. */
    intent: string;
    /** Structural expansion mode. */
    mode?: "similar" | "citers" | "references";
    /** Maximum number of related papers to return. */
    k?: number;
    /** Apply an additional rerank over fused candidates. */
    rerank?: boolean;
    /** Additional seed paper reference. Repeat this parameter for multiple anchors. */
    anchor?: string;
  }) => Promise<ResearchSimilarPapersResponse>;

  /**
   * Look up a protein
   */
  researchLookupProtein: (input: {
    /** One protein identifier, 1 to 200 characters after trimming: a UniProt accession (`Q6P087`, or `Q6P087-2` for an isoform), an entry name (`RUSD3_HUMAN`), a gene symbol (`RPUSD3`), or an exact protein name (`Mitochondrial mRNA pseudouridine synthase RPUSD3`). */
    protein: string;
    /** Organism that scopes a gene symbol or protein name: an NCBI taxon id (`9606`), a scientific name (`Homo sapiens`), or a UniProt common name (`Human`), matched without regard to case. Accessions and entry names ignore it. */
    organism?: string;
  }) => Promise<ResearchProteinFoundResponse | ResearchProteinAmbiguousResponse | ResearchProteinNotFoundResponse>;

  /**
   * Search the developer index
   */
  developerSearch: (input: {
    /** Natural-language question or search phrase. */
    query: string;
    /** Number of ranked results to return. */
    k?: number;
    /** Result kinds to search. Defaults to all four. Accepts a repeated parameter (`types=issue&types=pull_request`) or one comma-separated value (`types=issue,pull_request`). */
    types?: ("doc" | "issue" | "pull_request" | "readme")[];
    /** Repository slugs to scope the repository half of the index to, such as `firecrawl/firecrawl`. Applies to the `issue`, `pull_request`, and `readme` types only. Sent together with `sources`, the two halves are combined rather than intersected, so matching results come back from either. Returns 400 when no repository type is in `types`, reporting that `repos` cannot match any requested type and that you should add repository types or drop `repos`. */
    repos?: (string)[];
    /** Documentation source ids to scope the documentation half to, at most 20. Applies to the `doc` type only. Not a fixed enum: ids reflect the documentation sites in the index and the set grows over time, so confirm an id resolves by sending it and reading the `sources` array on the response. Returns 400 with `sources cannot match any requested type; add doc or drop sources` when `doc` is not in `types`. */
    sources?: (string)[];
    /** Set to `only` to limit the search to indexed agent-skill files. */
    skills?: "only";
    /** Matched passages to return per result. */
    passages?: number;
    /** Repository primary language, such as `Rust`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. See [how the repository filters scope a search](/api-reference/endpoint/developer-search#how-the-repository-filters-scope-a-search). */
    language?: string;
    /** Repository topic, such as `async`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. */
    topic?: string;
    /** Repository license, such as `MIT`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. */
    license?: string;
    /** Lower bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. */
    min_stars?: number;
    /** Upper bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. */
    max_stars?: number;
    /** Include or exclude archived repositories. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. */
    archived?: boolean;
    /** Include or exclude forks. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. */
    fork?: boolean;
  }) => Promise<DeveloperSearchResponse>;

  /**
   * Search the developer index
   */
  developerSearchPost: (input: {
    query: string;
    k?: number;
    types?: ("doc" | "issue" | "pull_request" | "readme")[];
    /** Repository slugs to scope the repository half of the index to. Applies to the `issue`, `pull_request`, and `readme` types only. Sent together with `sources`, the two halves are combined rather than intersected. Returns 400 when no repository type is in `types`, reporting that `repos` cannot match any requested type and that you should add repository types or drop `repos`. */
    repos?: (string)[];
    /** Documentation source ids to scope the documentation half to, at most 20. Applies to the `doc` type only. Not a fixed enum: ids reflect the documentation sites in the index and the set grows over time. Returns 400 with `sources cannot match any requested type; add doc or drop sources` when `doc` is not in `types`. */
    sources?: (string)[];
    /** Set to `only` to limit the search to indexed agent-skill files. */
    skills?: "only";
    passages?: number;
    /** Repository primary language, such as `Rust`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. See [how the repository filters scope a search](/api-reference/endpoint/developer-search#how-the-repository-filters-scope-a-search). */
    language?: string;
    /** Repository topic, such as `async`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. */
    topic?: string;
    /** Repository license, such as `MIT`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. */
    license?: string;
    /** Lower bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. */
    min_stars?: number;
    /** Upper bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. */
    max_stars?: number;
    /** Include or exclude archived repositories. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. */
    archived?: boolean;
    /** Include or exclude forks. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. */
    fork?: boolean;
  }) => Promise<DeveloperSearchResponse>;

  /**
   * Search the Government Index
   */
  govSearch: (input: {
    /** Natural-language question or search phrase. */
    query: string;
    /** Number of results to return. */
    k?: number;
    /** Keep only pages of one jurisdiction: `us` for federal, or `us-` plus a two-letter state or territory code, such as `us-ca` or `us-dc`. */
    jurisdiction?: string;
    /** Keep only pages labeled for one court, by CourtListener court id, such as `scotus`, `ca9` or `nysd`. */
    court?: string;
    /** Keep only pages from one type of court: `federal-supreme`, `federal-appellate`, `federal-district`, `federal-bankruptcy`, `federal-special`, `military`, `state-supreme`, `state-appellate`, `state-trial`, `state-special`, `state-attorney-general`. */
    courtType?: "federal-supreme" | "federal-appellate" | "federal-district" | "federal-bankruptcy" | "federal-special" | "military" | "state-supreme" | "state-appellate" | "state-trial" | "state-special" | "state-attorney-general";
    /** Keep only pages that cite a law or case, as a printed citation such as `42 U.S.C. § 1983` or `5 U.S. 137`, or a citation id such as `us:usc:42:1983`. Pass up to 32 to keep pages citing any of them. Repeat the parameter to pass more than one. */
    cites?: (string)[];
    /** Keep only pages from one site, such as `irs.gov`. */
    domain?: string;
    /** Result groups to return. `web` returns plain search results. `gov` returns the same results with the index's labels: `jurisdiction`, `court`, `courtType`, `cites`, `citedAs`, `lang` and `updatedAt`. Repeat the parameter to return both. */
    sources?: ("web" | "gov")[];
  }) => Promise<GovSearchResponse>;

  /**
   * Search the Government Index
   */
  govSearchPost: (input: {
    /** Natural-language question or search phrase. */
    query: string;
    /** Number of results to return. */
    k?: number;
    /** Keep only pages of one jurisdiction: `us` for federal, or `us-` plus a two-letter state or territory code, such as `us-ca` or `us-dc`. */
    jurisdiction?: string;
    /** Keep only pages labeled for one court, by CourtListener court id, such as `scotus`, `ca9` or `nysd`. */
    court?: string;
    /** Keep only pages from one type of court: `federal-supreme`, `federal-appellate`, `federal-district`, `federal-bankruptcy`, `federal-special`, `military`, `state-supreme`, `state-appellate`, `state-trial`, `state-special`, `state-attorney-general`. */
    courtType?: "federal-supreme" | "federal-appellate" | "federal-district" | "federal-bankruptcy" | "federal-special" | "military" | "state-supreme" | "state-appellate" | "state-trial" | "state-special" | "state-attorney-general";
    /** Keep only pages that cite a law or case, as a printed citation such as `42 U.S.C. § 1983` or `5 U.S. 137`, or a citation id such as `us:usc:42:1983`. Pass up to 32 to keep pages citing any of them. */
    cites?: string | (string)[];
    /** Keep only pages from one site, such as `irs.gov`. */
    domain?: string;
    /** Result groups to return, as one name or a list. `web` returns plain search results. `gov` returns the same results with the index's labels: `jurisdiction`, `court`, `courtType`, `cites`, `citedAs`, `lang` and `updatedAt`. */
    sources?: "web" | "gov" | ("web" | "gov")[];
  }) => Promise<GovSearchResponse>;

  /**
   * Submit feedback for a v2 job
   */
  submitEndpointFeedback: (input: {
    rating: "good" | "partial" | "bad";
    valuableSources?: ({ url: string; reason?: string })[];
    /** Results that were useful, each addressed by the `data` group it appears in and its 1-indexed position within that group. Results are returned grouped (`data.web`, `data.images`, `data.news`) and each group is numbered from 1 independently, so `source` is required. List every useful result; unlisted results are treated as not useful. Positions beyond what the group actually returned are ignored. */
    valuableResults?: ({ source: "web" | "images" | "news"; position: number; reason?: string })[];
    missingContent?: ({ topic: string; description?: string })[];
    querySuggestions?: string;
    origin?: string;
    integration?: string | null;
    endpoint: "search" | "scrape" | "parse" | "map" | "jobs";
    /** Job UUID for search, scrape, parse, and map, or the opaque job_... handle (16-32 lowercase hex characters) for jobs. */
    jobId: string;
    /** Optional goal or objective for the job. */
    objective?: string;
    /** Optional caller-supplied correlation identifier. */
    externalRequestId?: string;
    issues?: (string)[];
    tags?: (string)[];
    note?: string;
    url?: string;
    pageNumbers?: (number)[];
    /** Small endpoint-specific metadata object. Must be 8KB or smaller; do not include full endpoint results. */
    metadata?: { [key: string]: unknown };
  }) => Promise<FeedbackResponse>;

  /**
   * Get the team's threat protection policy
   */
  getThreatProtection: () => Promise<{ success?: boolean; data?: { mode?: "off" | "normal"; riskScoreThreshold?: number; blacklist?: (string)[]; whitelist?: (string)[]; blockedTlds?: (string)[]; failurePolicy?: "open" | "closed"; allowRequestOverrides?: boolean; configured?: boolean; updatedAt?: string | null } }>;

  /**
   * Full-document update. Unspecified fields reset to defaults. Enterprise feature, team admins only.
   */
  updateThreatProtection: (input: {
    /** Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned). */
    mode: "off" | "normal";
    /** Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter. */
    riskScoreThreshold?: number;
    /** Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call. */
    blacklist?: (string)[];
    /** Exact domains or globs always allowed. Wins over every other rule. */
    whitelist?: (string)[];
    /** Top-level domains to block outright, lowercase without a leading dot. */
    blockedTlds?: (string)[];
    /** Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows. */
    failurePolicy?: "open" | "closed";
    /** Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403. */
    allowRequestOverrides?: boolean;
  }) => Promise<{ success?: boolean; data?: { mode?: "off" | "normal"; riskScoreThreshold?: number; blacklist?: (string)[]; whitelist?: (string)[]; blockedTlds?: (string)[]; failurePolicy?: "open" | "closed"; allowRequestOverrides?: boolean; configured?: boolean; updatedAt?: string | null } }>;

  /**
   * Returns the organization custom Web Bot Auth signing key configuration and derived public JWK. Requires an API key with the `Account` permission.
   */
  getTeamWebBotAuth: () => Promise<{ success?: boolean; data?: { configured?: boolean; enabled?: boolean; signatureAgent?: string | null; userAgent?: string | null; robotsUserAgent?: string | null; keyId?: string | null; publicJwk?: { kty?: "OKP"; crv?: "Ed25519"; x?: string; kid?: string } | null; privateKeyConfigured?: boolean; updatedAt?: string } }>;

  /**
   * Stores or updates the organization custom Ed25519 signing key and crawler identity for `webBotAuth: true` requests. Requires an API key with the `Account` permission.
   */
  updateTeamWebBotAuth: (input: {
    /** Enable or disable signing `webBotAuth: true` requests with this custom key. */
    enabled: boolean;
    /** Bare `https://` origin with a public DNS hostname (no path, trailing slash, query, or fragment) that serves `/.well-known/http-message-signatures-directory`. */
    signatureAgent: string;
    /** Printable ASCII HTTP `User-Agent` header sent on signed requests. */
    userAgent: string;
    /** RFC 9309 `robots.txt` token. Must appear (case-insensitively) within `userAgent`. */
    robotsUserAgent: string;
    /** Ed25519 PKCS#8 PEM private key (or base64-encoded PEM). Required when first configuring a custom key; omit on subsequent updates to keep the existing key. */
    privateKey?: string;
  }) => Promise<{ success?: boolean; data?: { configured?: boolean; enabled?: boolean; signatureAgent?: string | null; userAgent?: string | null; robotsUserAgent?: string | null; keyId?: string | null; publicJwk?: { kty?: "OKP"; crv?: "Ed25519"; x?: string; kid?: string } | null; privateKeyConfigured?: boolean; updatedAt?: string } }>;

  /**
   * Deletes the organization custom Web Bot Auth signing key configuration so `webBotAuth: true` requests revert to Firecrawl default signing. Requires an API key with the `Account` permission.
   */
  deleteTeamWebBotAuth: () => Promise<{ success?: boolean; data?: { configured?: boolean; enabled?: boolean; signatureAgent?: string | null; userAgent?: string | null; robotsUserAgent?: string | null; keyId?: string | null; publicJwk?: { kty?: "OKP"; crv?: "Ed25519"; x?: string; kid?: string } | null; privateKeyConfigured?: boolean; updatedAt?: string } }>;

  /**
   * Fetches `/.well-known/http-message-signatures-directory` from the configured `signatureAgent` origin and verifies that the published JWKS includes the configured Ed25519 key with a valid `Content-Digest` and RFC 9421 signature. Requires an API key with the `Account` permission.
   */
  verifyTeamWebBotAuth: () => Promise<{ success?: boolean; data?: { ok?: boolean; directoryUrl?: string; statusCode?: number; keyFound?: boolean; digestValid?: boolean; signatureValid?: boolean; error?: string } }>;
};

export * from "./schemas.js";
