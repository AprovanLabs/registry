import type { Coverage, Currency, CurrencyDetail, Provider, Rate } from "./schemas.js";

export type FrankfurterClient = {
  /**
   * Returns the first and last eligible observation dates at which /rates with the same base, quotes and providers returns at least one record. Defaults to the EUR-based daily blended feed. Supplying providers selects their history, including non-daily observations. Null bounds mean no queryable pair. Bounds are request dates, not necessarily returned record dates: a carried quote can predate the bridge required to convert its base. Interior gaps are possible. Bounds do not extend beyond stored observation dates merely because carry-forward can answer later requests. With several quotes, at least one must be available. Only base, quotes and providers are accepted. Use start_date from this endpoint for a headline describing default rate history; provider and currency publication dates are not pair coverage.
   */
  getCoverage: (input: {
    /** Base currency (default: EUR) */
    base?: string;
    /** Comma-separated list of quote currencies to include */
    quotes?: string;
    /** Comma-separated list of data providers to include. A provider key selects its default datasets; a dataset key such as NBP.B selects that dataset alone (see `datasets` on `/providers`). A single provider includes its stored non-currency series. Selecting multiple providers blends only registered currencies and accounting units. */
    providers?: string;
  }) => Promise<Coverage>;

  /**
   * Returns exchange rates blended across providers. Without date params, returns the latest rates. Each record is a single currency pair. The response includes an identity record for the base currency (base equals quote, rate 1), subject to the quotes filter like any other record. Daily date ranges of any length are served, including full history. Limit: requests using `providers` or `expand=providers` recompute the blend per date, so at daily granularity they return 422 for ranges longer than 5 years. A single provider is exempt and serves any range. With `providers` naming 2 to 5 providers, a `quotes` list of at most 5 currencies lifts the cap; without `providers`, `expand=providers` ranges compute every currency regardless of `quotes`, so aggregate with `group=week` or `group=month`, add `providers`, or split the range into shorter requests.
   */
  getRates: (input: {
    /** Specific date (YYYY-MM-DD). Cannot be combined with from/to. */
    date?: string;
    /** Start of date range (YYYY-MM-DD) */
    from?: string;
    /** End of date range (YYYY-MM-DD). Defaults to today. */
    to?: string;
    /** Base currency (default: EUR) */
    base?: string;
    /** Comma-separated list of quote currencies to include */
    quotes?: string;
    /** Comma-separated list of data providers to include. A provider key selects its default datasets; a dataset key such as NBP.B selects that dataset alone (see `datasets` on `/providers`). A single provider includes its stored non-currency series. Selecting multiple providers blends only registered currencies and accounting units. */
    providers?: string;
    /** Downsample rates by time period. Only applies to date ranges. Weekly buckets cover ISO weeks (Monday to Sunday), dated on Monday; monthly buckets cover calendar months, dated on the first of the month. */
    group?: "week" | "month";
    /** Comma-separated list of optional fields to include per record. Currently supports `providers`, which adds an array of `{ key, date, rate }` objects per record showing each provider's individual observation date and rate. Outliers excluded from the blend (and providers whose rate was overridden by a currency peg) are flagged with `excluded: true`. The field is omitted on synthesized peg rows where no provider published the quote. In CSV output, the `providers` column is encoded as `KEY:RATE` pairs joined by `|`, with a trailing `*` on excluded entries (e.g. `ECB:0.92|FED:1.50*`). */
    expand?: "providers";
  }) => Promise<ReadableStream<Uint8Array>>;

  /**
   * Returns the blended exchange rate for a single currency pair. Without a date param, returns the latest rate. A same-currency pair returns the identity rate of 1.
   */
  getRate: (input: {
    base: string;
    quote: string;
    /** Specific date (YYYY-MM-DD). Cannot be combined with from/to. */
    date?: string;
    /** Comma-separated list of data providers to include. A provider key selects its default datasets; a dataset key such as NBP.B selects that dataset alone (see `datasets` on `/providers`). A single provider includes its stored non-currency series. Selecting multiple providers blends only registered currencies and accounting units. */
    providers?: string;
  }) => Promise<Rate>;

  /**
   * One entry from `/providers`, by key (case-insensitive).
   */
  getProvider: (input: {
    /** Provider key, case-insensitive. See `/providers` for the list. */
    provider: string;
  }) => Promise<Provider>;

  /**
   * Returns one provider's rates as published, unblended. Identical to `/rates?providers={provider}`: same parameters, same records, same limits. Native-base records carry the provider's published digits; other bases are derived. Sending `providers` here returns 422. Unknown provider returns 404.
   */
  getProviderRates: (input: {
    /** Provider or dataset key, case-insensitive, such as ECB or NBP.B. See `/providers` for the list. */
    provider: string;
    /** Specific date (YYYY-MM-DD). Cannot be combined with from/to. */
    date?: string;
    /** Start of date range (YYYY-MM-DD) */
    from?: string;
    /** End of date range (YYYY-MM-DD). Defaults to today. */
    to?: string;
    /** Base currency (default: EUR) */
    base?: string;
    /** Comma-separated list of quote currencies to include */
    quotes?: string;
    /** Downsample rates by time period. Only applies to date ranges. Weekly buckets cover ISO weeks (Monday to Sunday), dated on Monday; monthly buckets cover calendar months, dated on the first of the month. */
    group?: "week" | "month";
    /** Comma-separated list of optional fields to include per record. Currently supports `providers`, which adds an array of `{ key, date, rate }` objects per record showing each provider's individual observation date and rate. Outliers excluded from the blend (and providers whose rate was overridden by a currency peg) are flagged with `excluded: true`. The field is omitted on synthesized peg rows where no provider published the quote. In CSV output, the `providers` column is encoded as `KEY:RATE` pairs joined by `|`, with a trailing `*` on excluded entries (e.g. `ECB:0.92|FED:1.50*`). */
    expand?: "providers";
  }) => Promise<ReadableStream<Uint8Array>>;

  /**
   * Returns one provider's rate for a single currency pair. Identical to `/rate/{base}/{quote}?providers={provider}`. The pair may be published directly or derived from the provider's own rates for both currencies. Returns 404 when the provider has no data for either currency on the date.
   */
  getProviderRate: (input: {
    /** Provider or dataset key, case-insensitive, such as ECB or NBP.B. See `/providers` for the list. */
    provider: string;
    base: string;
    quote: string;
    /** Specific date (YYYY-MM-DD). Cannot be combined with from/to. */
    date?: string;
  }) => Promise<Rate>;

  /**
   * Returns details for a single currency, including provider information or peg metadata.
   */
  getCurrency: (input: {
    code: string;
  }) => Promise<CurrencyDetail>;

  /**
   * Returns available currencies, precious metals and crypto assets with their names, types and publication date ranges. Without providers, the catalogue covers eligible daily sources plus pegged currencies; scope=all also includes historical currencies. With providers, it covers recognized currencies published by those sources, including period-only history. These dates do not guarantee a queryable base/quote pair; use /coverage with matching query filters. By default, only active currencies are included.
   */
  getCurrencies: (input: {
    /** Set to 'all' to include legacy currencies. Omit for the default list. Other values, including an empty string, return 422. */
    scope?: "all";
    /** Comma-separated list of data providers to include. A provider key selects its default datasets; a dataset key such as NBP.B selects that dataset alone (see `datasets` on `/providers`). A single provider includes its stored non-currency series. Selecting multiple providers blends only registered currencies and accounting units. */
    providers?: string;
  }) => Promise<(Currency)[]>;

  /**
   * Returns available exchange rate data providers with their publication coverage. A provider start_date can predate the daily blend or the availability of a requested base or quote. Use /coverage for queryable history.
   */
  getProviders: () => Promise<(Provider)[]>;
};

export * from "./schemas.js";
