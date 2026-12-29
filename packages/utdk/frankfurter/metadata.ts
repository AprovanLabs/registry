import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "getCoverage": {
    "accessPath": [
      "getCoverage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/coverage",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "base",
      "quotes",
      "providers"
    ],
    "description": "Get queryable history coverage",
    "parameterDescriptions": {
      "base": "Base currency (default: EUR)",
      "quotes": "Comma-separated list of quote currencies to include",
      "providers": "Comma-separated list of data providers to include. A provider key selects its default datasets; a dataset key such as NBP.B selects that dataset alone (see `datasets` on `/providers`). A single provider includes its stored non-currency series. Selecting multiple providers blends only registered currencies and accounting units."
    }
  },
  "getRates": {
    "accessPath": [
      "getRates"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/rates",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "date",
      "from",
      "to",
      "base",
      "quotes",
      "providers",
      "group",
      "expand"
    ],
    "description": "Get exchange rates",
    "parameterDescriptions": {
      "date": "Specific date (YYYY-MM-DD). Cannot be combined with from/to.",
      "from": "Start of date range (YYYY-MM-DD)",
      "to": "End of date range (YYYY-MM-DD). Defaults to today.",
      "base": "Base currency (default: EUR)",
      "quotes": "Comma-separated list of quote currencies to include",
      "providers": "Comma-separated list of data providers to include. A provider key selects its default datasets; a dataset key such as NBP.B selects that dataset alone (see `datasets` on `/providers`). A single provider includes its stored non-currency series. Selecting multiple providers blends only registered currencies and accounting units.",
      "group": "Downsample rates by time period. Only applies to date ranges. Weekly buckets cover ISO weeks (Monday to Sunday), dated on Monday; monthly buckets cover calendar months, dated on the first of the month.",
      "expand": "Comma-separated list of optional fields to include per record. Currently supports `providers`, which adds an array of `{ key, date, rate }` objects per record showing each provider's individual observation date and rate. Outliers excluded from the blend (and providers whose rate was overridden by a currency peg) are flagged with `excluded: true`. The field is omitted on synthesized peg rows where no provider published the quote. In CSV output, the `providers` column is encoded as `KEY:RATE` pairs joined by `|`, with a trailing `*` on excluded entries (e.g. `ECB:0.92|FED:1.50*`)."
    }
  },
  "getRate": {
    "accessPath": [
      "getRate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/rate/{base}/{quote}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "base",
      "quote"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "date",
      "providers"
    ],
    "description": "Get a single exchange rate pair",
    "parameterDescriptions": {
      "date": "Specific date (YYYY-MM-DD). Cannot be combined with from/to.",
      "providers": "Comma-separated list of data providers to include. A provider key selects its default datasets; a dataset key such as NBP.B selects that dataset alone (see `datasets` on `/providers`). A single provider includes its stored non-currency series. Selecting multiple providers blends only registered currencies and accounting units."
    }
  },
  "getProvider": {
    "accessPath": [
      "getProvider"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/providers/{provider}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "provider"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a provider",
    "parameterDescriptions": {
      "provider": "Provider key, case-insensitive. See `/providers` for the list."
    }
  },
  "getProviderRates": {
    "accessPath": [
      "getProviderRates"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/providers/{provider}/rates",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "provider"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "date",
      "from",
      "to",
      "base",
      "quotes",
      "group",
      "expand"
    ],
    "description": "Get a provider's exchange rates",
    "parameterDescriptions": {
      "provider": "Provider or dataset key, case-insensitive, such as ECB or NBP.B. See `/providers` for the list.",
      "date": "Specific date (YYYY-MM-DD). Cannot be combined with from/to.",
      "from": "Start of date range (YYYY-MM-DD)",
      "to": "End of date range (YYYY-MM-DD). Defaults to today.",
      "base": "Base currency (default: EUR)",
      "quotes": "Comma-separated list of quote currencies to include",
      "group": "Downsample rates by time period. Only applies to date ranges. Weekly buckets cover ISO weeks (Monday to Sunday), dated on Monday; monthly buckets cover calendar months, dated on the first of the month.",
      "expand": "Comma-separated list of optional fields to include per record. Currently supports `providers`, which adds an array of `{ key, date, rate }` objects per record showing each provider's individual observation date and rate. Outliers excluded from the blend (and providers whose rate was overridden by a currency peg) are flagged with `excluded: true`. The field is omitted on synthesized peg rows where no provider published the quote. In CSV output, the `providers` column is encoded as `KEY:RATE` pairs joined by `|`, with a trailing `*` on excluded entries (e.g. `ECB:0.92|FED:1.50*`)."
    }
  },
  "getProviderRate": {
    "accessPath": [
      "getProviderRate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/providers/{provider}/rate/{base}/{quote}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "provider",
      "base",
      "quote"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "date"
    ],
    "description": "Get a single pair from a provider",
    "parameterDescriptions": {
      "provider": "Provider or dataset key, case-insensitive, such as ECB or NBP.B. See `/providers` for the list.",
      "date": "Specific date (YYYY-MM-DD). Cannot be combined with from/to."
    }
  },
  "getCurrency": {
    "accessPath": [
      "getCurrency"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/currency/{code}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "code"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get a single currency"
  },
  "getCurrencies": {
    "accessPath": [
      "getCurrencies"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/currencies",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "scope",
      "providers"
    ],
    "description": "Get available currencies",
    "parameterDescriptions": {
      "scope": "Set to 'all' to include legacy currencies. Omit for the default list. Other values, including an empty string, return 422.",
      "providers": "Comma-separated list of data providers to include. A provider key selects its default datasets; a dataset key such as NBP.B selects that dataset alone (see `datasets` on `/providers`). A single provider includes its stored non-currency series. Selecting multiple providers blends only registered currencies and accounting units."
    }
  },
  "getProviders": {
    "accessPath": [
      "getProviders"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/providers",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get available data providers"
  }
} satisfies ToolRuntimeMetadataMap;
