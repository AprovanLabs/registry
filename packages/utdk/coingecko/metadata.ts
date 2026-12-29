import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "ping-server": {
    "accessPath": [
      "pingServer"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/ping",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "API Server Status"
  },
  "simple-price": {
    "accessPath": [
      "simplePrice"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/simple/price",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "vs_currencies",
      "ids",
      "names",
      "symbols",
      "include_tokens",
      "include_market_cap",
      "include_24hr_vol",
      "include_24hr_change",
      "include_last_updated_at",
      "precision"
    ],
    "description": "Coin Price by IDs, Symbols, or Names",
    "parameterDescriptions": {
      "vs_currencies": "Target currency of coins, comma-separated if querying more than 1 currency. \n*refers to [`/simple/supported_vs_currencies`](/reference/simple-supported-currencies). \n\nFor the complete list of fiat currencies supported by this endpoint, see [Fiat Currencies Support List](/docs/fiat-currencies-support).",
      "ids": "Coins' IDs, comma-separated if querying more than 1 coin. \n*refers to [`/coins/list`](/reference/coins-list)",
      "names": "Coins' names, comma-separated if querying more than 1 coin.",
      "symbols": "Coins' symbols, comma-separated if querying more than 1 coin.",
      "include_tokens": "For `symbols` lookups, specify `all` to include all matching tokens. \nDefault `top` returns top-ranked tokens by market cap or volume.",
      "include_market_cap": "Include market capitalization. \nDefault: false",
      "include_24hr_vol": "Include 24-hour trading volume. \nDefault: false",
      "include_24hr_change": "Include 24-hour change percentage. \nDefault: false",
      "include_last_updated_at": "Include last updated price time as a UNIX timestamp. \nDefault: false",
      "precision": "Decimal places for currency price value"
    }
  },
  "search-data": {
    "accessPath": [
      "searchData"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "query"
    ],
    "description": "Search Queries",
    "parameterDescriptions": {
      "query": "Search query"
    }
  },
  "simple-supported-currencies": {
    "accessPath": [
      "simpleSupportedCurrencies"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/simple/supported_vs_currencies",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Currencies List"
  },
  "simple-token-price": {
    "accessPath": [
      "simpleTokenPrice"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/simple/token_price/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "contract_addresses",
      "vs_currencies",
      "include_market_cap",
      "include_24hr_vol",
      "include_24hr_change",
      "include_last_updated_at",
      "precision"
    ],
    "description": "Coin Price by Token Addresses",
    "parameterDescriptions": {
      "id": "Asset platform's ID. \n*refers to [`/asset_platforms`](/reference/asset-platforms-list)",
      "contract_addresses": "Token contract addresses, comma-separated if querying more than 1 token",
      "vs_currencies": "Target currency of coins, comma-separated if querying more than 1 currency. \n*refers to [`/simple/supported_vs_currencies`](/reference/simple-supported-currencies). \n\nFor the complete list of fiat currencies supported by this endpoint, see [Fiat Currencies Support List](/docs/fiat-currencies-support).",
      "include_market_cap": "Include market capitalization. \nDefault: false",
      "include_24hr_vol": "Include 24-hour trading volume. \nDefault: false",
      "include_24hr_change": "Include 24-hour change percentage. \nDefault: false",
      "include_last_updated_at": "Include last updated price time as a UNIX timestamp. \nDefault: false",
      "precision": "Decimal places for currency price value"
    }
  },
  "coins-list": {
    "accessPath": [
      "coinsList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/coins/list",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include_platform",
      "status"
    ],
    "description": "Coins List",
    "parameterDescriptions": {
      "include_platform": "Include platform and token's contract addresses. \nDefault: false",
      "status": "Filter by status of coins. \nDefault: active"
    }
  },
  "coins-id": {
    "accessPath": [
      "coinsId"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/coins/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "localization",
      "tickers",
      "market_data",
      "community_data",
      "developer_data",
      "sparkline",
      "include_categories_details",
      "dex_pair_format"
    ],
    "description": "Coin Data by ID",
    "parameterDescriptions": {
      "id": "Coin ID. \n*refers to [`/coins/list`](/reference/coins-list)",
      "localization": "Include all localized languages in the response. \nDefault: true",
      "tickers": "Include tickers data. \nDefault: true",
      "market_data": "Include market data. \nDefault: true",
      "community_data": "Include community data. \nDeprecated: has no effect as of 28 August 2026; the `community_data` object is no longer returned.",
      "developer_data": "Include developer data. \nDeprecated: has no effect as of 28 August 2026; the `developer_data` object is no longer returned.",
      "sparkline": "Include sparkline 7-day data. \nDefault: false",
      "include_categories_details": "Include categories details. \nDefault: false",
      "dex_pair_format": "Set to `symbol` to display DEX pair base and target as symbols. \nDefault: `contract_address`"
    }
  },
  "coins-markets": {
    "accessPath": [
      "coinsMarkets"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/coins/markets",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "vs_currency",
      "ids",
      "names",
      "symbols",
      "include_tokens",
      "category",
      "order",
      "per_page",
      "page",
      "sparkline",
      "price_change_percentage",
      "locale",
      "precision",
      "include_rehypothecated"
    ],
    "description": "Coins List with Market Data",
    "parameterDescriptions": {
      "vs_currency": "Target currency of coins and market data. \n*refers to [`/simple/supported_vs_currencies`](/reference/simple-supported-currencies)",
      "ids": "Coins' IDs, comma-separated if querying more than 1 coin. \n*refers to [`/coins/list`](/reference/coins-list)",
      "names": "Coins' names, comma-separated if querying more than 1 coin.",
      "symbols": "Coins' symbols, comma-separated if querying more than 1 coin.",
      "include_tokens": "For `symbols` lookups, specify `all` to include all matching tokens. \nDefault `top` returns top-ranked tokens by market cap or volume.",
      "category": "Filter based on coins' category. \n*refers to [`/coins/categories/list`](/reference/coins-categories-list)",
      "order": "Sort result by field. \nDefault: market_cap_desc",
      "per_page": "Total results per page. \nDefault: 100 \nValid values: 1...250",
      "page": "Page through results. \nDefault: 1",
      "sparkline": "Include sparkline 7-day data. \nDefault: false",
      "price_change_percentage": "Include price change percentage timeframe, comma-separated if querying more than 1 timeframe. \nValid values: `1h`, `24h`, `7d`, `14d`, `30d`, `200d`, `1y`",
      "locale": "Language background. \nDefault: en",
      "precision": "Decimal places for currency price value",
      "include_rehypothecated": "Include rehypothecated tokens in results. When true, returns `market_cap_rank_with_rehypothecated` field. \nDefault: false"
    }
  },
  "coins-id-tickers": {
    "accessPath": [
      "coinsIdTickers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/coins/{id}/tickers",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "exchange_ids",
      "include_exchange_logo",
      "page",
      "order",
      "depth",
      "dex_pair_format"
    ],
    "description": "Coin Tickers by ID",
    "parameterDescriptions": {
      "id": "Coin ID. \n*refers to [`/coins/list`](/reference/coins-list)",
      "exchange_ids": "Exchange ID. \n*refers to [`/exchanges/list`](/reference/exchanges-list)",
      "include_exchange_logo": "Include exchange logo. \nDefault: false",
      "page": "Page through results",
      "order": "Sort the order of responses. \nDefault: volume_desc",
      "depth": "Include 2% orderbook depth, i.e. `cost_to_move_up_usd` and `cost_to_move_down_usd`. \nDefault: false",
      "dex_pair_format": "Set to `symbol` to display DEX pair base and target as symbols. \nDefault: `contract_address`"
    }
  },
  "coins-id-history": {
    "accessPath": [
      "coinsIdHistory"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/coins/{id}/history",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "date",
      "localization"
    ],
    "description": "Coin Historical Data by ID",
    "parameterDescriptions": {
      "id": "Coin ID. \n*refers to [`/coins/list`](/reference/coins-list).",
      "date": "The date of data snapshot. \nFormat: `dd-mm-yyyy`",
      "localization": "Include all the localized languages in response. \nDefault: true"
    }
  },
  "coins-id-market-chart": {
    "accessPath": [
      "coinsIdMarketChart"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/coins/{id}/market_chart",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "vs_currency",
      "days",
      "interval",
      "precision"
    ],
    "description": "Coin Historical Chart Data by ID",
    "parameterDescriptions": {
      "id": "Coin ID. \n*refers to [`/coins/list`](/reference/coins-list).",
      "vs_currency": "Target currency of market data. \n*refers to [`/simple/supported_vs_currencies`](/reference/simple-supported-currencies).",
      "days": "Data up to number of days ago. \nYou may use any integer or `max` for number of days.",
      "interval": "Data interval, leave empty for auto granularity.",
      "precision": "Decimal place for currency price value."
    }
  },
  "coins-id-market-chart-range": {
    "accessPath": [
      "coinsIdMarketChartRange"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/coins/{id}/market_chart/range",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "vs_currency",
      "from",
      "to",
      "interval",
      "precision"
    ],
    "description": "Coin Historical Chart Data within Time Range by ID",
    "parameterDescriptions": {
      "id": "Coin ID. \n*refers to [`/coins/list`](/reference/coins-list).",
      "vs_currency": "Target currency of market data. \n*refers to [`/simple/supported_vs_currencies`](/reference/simple-supported-currencies).",
      "from": "Starting date in UNIX timestamp.",
      "to": "Ending date in UNIX timestamp.",
      "interval": "Data interval, leave empty for auto granularity.",
      "precision": "Decimal place for currency price value."
    }
  },
  "coins-id-ohlc": {
    "accessPath": [
      "coinsIdOhlc"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/coins/{id}/ohlc",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "vs_currency",
      "days",
      "precision"
    ],
    "description": "Coin OHLC Chart by ID",
    "parameterDescriptions": {
      "id": "Coin ID. \n*refers to [`/coins/list`](/reference/coins-list).",
      "vs_currency": "Target currency of price data. \n*refers to [`/simple/supported_vs_currencies`](/reference/simple-supported-currencies).",
      "days": "Data up to number of days ago.",
      "precision": "Decimal place for currency price value."
    }
  },
  "coins-contract-address": {
    "accessPath": [
      "coinsContractAddress"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/coins/{id}/contract/{contract_address}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id",
      "contract_address"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Coin Data by Token Address",
    "parameterDescriptions": {
      "id": "Asset platform ID. \n*refers to [`/asset_platforms`](/reference/asset-platforms-list).",
      "contract_address": "The contract address of token."
    }
  },
  "contract-address-market-chart": {
    "accessPath": [
      "contractAddressMarketChart"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/coins/{id}/contract/{contract_address}/market_chart",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id",
      "contract_address"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "vs_currency",
      "days",
      "interval",
      "precision"
    ],
    "description": "Coin Historical Chart Data by Token Address",
    "parameterDescriptions": {
      "id": "Asset platform ID. \n*refers to [`/asset_platforms`](/reference/asset-platforms-list).",
      "contract_address": "The contract address of token.",
      "vs_currency": "Target currency of market data. \n*refers to [`/simple/supported_vs_currencies`](/reference/simple-supported-currencies).",
      "days": "Data up to number of days ago. \nYou may use any integer or `max` for number of days.",
      "interval": "Data interval, leave empty for auto granularity.",
      "precision": "Decimal place for currency price value."
    }
  },
  "contract-address-market-chart-range": {
    "accessPath": [
      "contractAddressMarketChartRange"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/coins/{id}/contract/{contract_address}/market_chart/range",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id",
      "contract_address"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "vs_currency",
      "from",
      "to",
      "precision"
    ],
    "description": "Coin Historical Chart Data within Time Range by Token Address",
    "parameterDescriptions": {
      "id": "Asset platform ID. \n*refers to [`/asset_platforms`](/reference/asset-platforms-list).",
      "contract_address": "The contract address of token.",
      "vs_currency": "Target currency of market data. \n*refers to [`/simple/supported_vs_currencies`](/reference/simple-supported-currencies).",
      "from": "Starting date in UNIX timestamp.",
      "to": "Ending date in UNIX timestamp.",
      "precision": "Decimal place for currency price value."
    }
  },
  "asset-platforms-list": {
    "accessPath": [
      "assetPlatformsList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/asset_platforms",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "filter"
    ],
    "description": "Asset Platforms List",
    "parameterDescriptions": {
      "filter": "Apply relevant filters to results."
    }
  },
  "token-lists": {
    "accessPath": [
      "tokenLists"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/token_lists/{asset_platform_id}/all.json",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "asset_platform_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Token Lists by Asset Platform ID",
    "parameterDescriptions": {
      "asset_platform_id": "Asset platform ID. \n*refers to [`/asset_platforms`](/reference/asset-platforms-list)."
    }
  },
  "coins-categories-list": {
    "accessPath": [
      "coinsCategoriesList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/coins/categories/list",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Coins Categories List"
  },
  "coins-categories": {
    "accessPath": [
      "coinsCategories"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/coins/categories",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "order"
    ],
    "description": "Coins Categories List with Market Data",
    "parameterDescriptions": {
      "order": "Sort results by field. \nDefault: `market_cap_desc`"
    }
  },
  "rwas-list": {
    "accessPath": [
      "rwasList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/rwas/list",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "asset_type"
    ],
    "description": "RWA List",
    "parameterDescriptions": {
      "asset_type": "Filter by RWA asset type."
    }
  },
  "rwas-markets": {
    "accessPath": [
      "rwasMarkets"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/rwas/markets",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "asset_type",
      "ids",
      "names",
      "symbols",
      "issuer",
      "include_non_tokenized",
      "order",
      "per_page",
      "page",
      "sparkline",
      "price_change_percentage",
      "precision"
    ],
    "description": "RWA List with Market Data",
    "parameterDescriptions": {
      "asset_type": "Filter by RWA asset type.",
      "ids": "RWAs' IDs, comma-separated if querying more than 1 RWA. \n*refers to [`/rwas/list`](/reference/rwas-list)",
      "names": "RWAs' names, comma-separated if querying more than 1 RWA.",
      "symbols": "RWAs' symbols, comma-separated if querying more than 1 RWA.",
      "issuer": "Filter based on RWAs' issuer. \n*refers to [`/rwas/issuers/list`](/reference/rwas-issuers-list)",
      "include_non_tokenized": "Include non-tokenized RWAs, which have no tokenized market data. \nDefault: false",
      "order": "Sort result by field. \nDefault: market_cap_desc",
      "per_page": "Total results per page. \nDefault: 100 \nValid values: 1...250",
      "page": "Page through results. \nDefault: 1",
      "sparkline": "Include sparkline 7-day data. \nDefault: false",
      "price_change_percentage": "Include price change percentage timeframe, comma-separated if querying more than 1 timeframe. \nValid values: `1h`, `24h`, `7d`, `14d`, `30d`, `200d`, `1y`",
      "precision": "Decimal places for currency price value"
    }
  },
  "rwas-id": {
    "accessPath": [
      "rwasId"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/rwas/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "sparkline",
      "tokens",
      "tokenized_market_data",
      "perps_market_data"
    ],
    "description": "RWA Data by ID",
    "parameterDescriptions": {
      "id": "RWA ID. \n*refers to [`/rwas/list`](/reference/rwas-list)",
      "sparkline": "Include sparkline 7-day data. \nDefault: false",
      "tokens": "Include tokens data. \nDefault: false",
      "tokenized_market_data": "Include tokenized market data. \nDefault: false",
      "perps_market_data": "Include perpetuals market data. \nDefault: false"
    }
  },
  "rwas-issuers-list": {
    "accessPath": [
      "rwasIssuersList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/rwas/issuers/list",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "RWA Issuers List"
  },
  "rwas-issuers-id": {
    "accessPath": [
      "rwasIssuersId"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/rwas/issuers/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "RWA Issuer Data by ID",
    "parameterDescriptions": {
      "id": "Issuer ID. \n*refers to [`/rwas/issuers/list`](/reference/rwas-issuers-list)"
    }
  },
  "exchanges": {
    "accessPath": [
      "exchanges"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/exchanges",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "per_page",
      "page"
    ],
    "description": "Exchanges List with Data",
    "parameterDescriptions": {
      "per_page": "Total results per page. \nDefault: 100. \nValid values: 1...250",
      "page": "Page through results. \nDefault: 1"
    }
  },
  "exchanges-list": {
    "accessPath": [
      "exchangesList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/exchanges/list",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "status"
    ],
    "description": "Exchanges List",
    "parameterDescriptions": {
      "status": "Filter by status of exchanges. \nDefault: `active`"
    }
  },
  "exchanges-id": {
    "accessPath": [
      "exchangesId"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/exchanges/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "dex_pair_format"
    ],
    "description": "Exchange Data by ID",
    "parameterDescriptions": {
      "id": "Exchange ID. \n*refers to [`/exchanges/list`](/reference/exchanges-list).",
      "dex_pair_format": "Set to `symbol` to display DEX pair base and target as symbols. \nDefault: `contract_address`"
    }
  },
  "exchanges-id-tickers": {
    "accessPath": [
      "exchangesIdTickers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/exchanges/{id}/tickers",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "coin_ids",
      "include_exchange_logo",
      "page",
      "depth",
      "order",
      "dex_pair_format"
    ],
    "description": "Exchange Tickers by ID",
    "parameterDescriptions": {
      "id": "Exchange ID. \n*refers to [`/exchanges/list`](/reference/exchanges-list).",
      "coin_ids": "Filter tickers by coin IDs, comma-separated if querying more than 1 coin. \n*refers to [`/coins/list`](/reference/coins-list).",
      "include_exchange_logo": "Include exchange logo. \nDefault: false",
      "page": "Page through results.",
      "depth": "Include 2% orderbook depth (cost_to_move_up_usd and cost_to_move_down_usd). \nDefault: false",
      "order": "Sort the order of responses. \nDefault: `volume_desc`",
      "dex_pair_format": "Set to `symbol` to display DEX pair base and target as symbols. \nDefault: `contract_address`"
    }
  },
  "exchanges-id-volume-chart": {
    "accessPath": [
      "exchangesIdVolumeChart"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/exchanges/{id}/volume_chart",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "days"
    ],
    "description": "Exchange Volume Chart by ID",
    "parameterDescriptions": {
      "id": "Exchange ID or derivative exchange ID. \n*refers to [`/exchanges/list`](/reference/exchanges-list) or [`/derivatives/exchanges/list`](/reference/derivatives-exchanges-list).",
      "days": "Data up to number of days ago."
    }
  },
  "derivatives-tickers": {
    "accessPath": [
      "derivativesTickers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/derivatives",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "coin_ids",
      "rwa_ids",
      "exchange_ids",
      "contract_type",
      "page",
      "per_page",
      "order"
    ],
    "description": "Derivatives Tickers List",
    "parameterDescriptions": {
      "coin_ids": "Coins' IDs, comma-separated if querying more than 1 coin. \n*refers to [`/coins/list`](/reference/coins-list)",
      "rwa_ids": "RWAs' IDs, comma-separated if querying more than 1 RWA. \n*refers to [`/rwas/list`](/reference/rwas-list)",
      "exchange_ids": "Derivatives exchanges' IDs, comma-separated if querying more than 1 exchange. \n*refers to [`/derivatives/exchanges/list`](/reference/derivatives-exchanges-list)",
      "contract_type": "Filter by contract type.",
      "page": "Page through results. \nDefault: 1",
      "per_page": "Total results per page. \nDefault: 100 \nValid values: 1...250",
      "order": "Sort result by field."
    }
  },
  "derivatives-underlyings-list": {
    "accessPath": [
      "derivativesUnderlyingsList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/derivatives/underlyings/list",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "underlying_type"
    ],
    "description": "Derivatives Underlying Assets List",
    "parameterDescriptions": {
      "underlying_type": "Filter by underlying type."
    }
  },
  "derivatives-exchanges": {
    "accessPath": [
      "derivativesExchanges"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/derivatives/exchanges",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "order",
      "per_page",
      "page"
    ],
    "description": "Derivatives Exchanges List with Data",
    "parameterDescriptions": {
      "order": "Sort order of responses. \nDefault: `open_interest_btc_desc`",
      "per_page": "Total results per page.",
      "page": "Page through results. \nDefault value: 1"
    }
  },
  "derivatives-exchanges-id": {
    "accessPath": [
      "derivativesExchangesId"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/derivatives/exchanges/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "include_tickers"
    ],
    "description": "Derivatives Exchange Data by ID",
    "parameterDescriptions": {
      "id": "Derivative exchange ID. \n*refers to [`/derivatives/exchanges/list`](/reference/derivatives-exchanges-list).",
      "include_tickers": "Include tickers data. \nDefault: tickers data is not included."
    }
  },
  "derivatives-exchanges-list": {
    "accessPath": [
      "derivativesExchangesList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/derivatives/exchanges/list",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Derivatives Exchanges List"
  },
  "entities-list": {
    "accessPath": [
      "entitiesList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/entities/list",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "entity_type",
      "per_page",
      "page"
    ],
    "description": "Entities List",
    "parameterDescriptions": {
      "entity_type": "Filter by entity type.",
      "per_page": "Total results per page. \nDefault value: 100 \nValid values: 1...250",
      "page": "Page through results. \nDefault value: 1"
    }
  },
  "companies-public-treasury": {
    "accessPath": [
      "companiesPublicTreasury"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/{entity}/public_treasury/{coin_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "entity",
      "coin_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "per_page",
      "page",
      "order"
    ],
    "description": "Crypto Treasury Holdings by Coin ID",
    "parameterDescriptions": {
      "entity": "Public company or government entity.",
      "coin_id": "Coin ID. \ne.g. `bitcoin`, `ethereum`, `solana`, `binancecoin`",
      "per_page": "Total results per page. \nDefault value: 250 \nValid values: 1...250",
      "page": "Page through results. \nDefault value: 1",
      "order": "Sort order for results. \nDefault: `total_holdings_usd_desc`"
    }
  },
  "public-treasury-entity": {
    "accessPath": [
      "publicTreasuryEntity"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/public_treasury/{entity_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "entity_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "holding_amount_change",
      "holding_change_percentage"
    ],
    "description": "Crypto Treasury Holdings by Entity ID",
    "parameterDescriptions": {
      "entity_id": "Public company or government entity ID. \n*refers to [`/entities/list`](/reference/entities-list).",
      "holding_amount_change": "Include holding amount change for specified timeframes, comma-separated if querying more than 1 timeframe. \nValid values: `7d`, `14d`, `30d`, `90d`, `1y`, `ytd`",
      "holding_change_percentage": "Include holding change percentage for specified timeframes, comma-separated if querying more than 1 timeframe. \nValid values: `7d`, `14d`, `30d`, `90d`, `1y`, `ytd`"
    }
  },
  "public-treasury-entity-chart": {
    "accessPath": [
      "publicTreasuryEntityChart"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/public_treasury/{entity_id}/{coin_id}/holding_chart",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "entity_id",
      "coin_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "days",
      "include_empty_intervals"
    ],
    "description": "Crypto Treasury Holdings Historical Chart Data by ID",
    "parameterDescriptions": {
      "entity_id": "Public company or government entity ID. \n*refers to [`/entities/list`](/reference/entities-list).",
      "coin_id": "Coin ID. \ne.g. `bitcoin`, `ethereum`, `solana`, `binancecoin`",
      "days": "Data up to number of days ago. \nValid values: `7`, `14`, `30`, `90`, `180`, `365`",
      "include_empty_intervals": "Include empty intervals with no transaction data. \nDefault: `false`"
    }
  },
  "public-treasury-transaction-history": {
    "accessPath": [
      "publicTreasuryTransactionHistory"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/public_treasury/{entity_id}/transaction_history",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "entity_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "per_page",
      "page",
      "order",
      "coin_ids"
    ],
    "description": "Crypto Treasury Transaction History by Entity ID",
    "parameterDescriptions": {
      "entity_id": "Public company or government entity ID. \n*refers to [`/entities/list`](/reference/entities-list).",
      "per_page": "Total results per page. \nDefault value: 100 \nValid values: 1...250",
      "page": "Page through results. \nDefault value: 1",
      "order": "Sort order of transactions. \nDefault: `date_desc`",
      "coin_ids": "Filter transactions by coin IDs, comma-separated if querying more than 1 coin. \n*refers to [`/coins/list`](/reference/coins-list)."
    }
  },
  "nfts-list": {
    "accessPath": [
      "nftsList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/nfts/list",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "order",
      "per_page",
      "page"
    ],
    "description": "NFTs List",
    "parameterDescriptions": {
      "order": "Sort order of responses.",
      "per_page": "Total results per page. \nValid values: 1...250",
      "page": "Page through results."
    }
  },
  "nfts-id": {
    "accessPath": [
      "nftsId"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/nfts/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "NFTs Collection Data by ID",
    "parameterDescriptions": {
      "id": "NFT collection ID. \n*refers to [`/nfts/list`](/reference/nfts-list)."
    }
  },
  "nfts-contract-address": {
    "accessPath": [
      "nftsContractAddress"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/nfts/{asset_platform_id}/contract/{contract_address}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "asset_platform_id",
      "contract_address"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "NFTs Collection Data by Contract Address",
    "parameterDescriptions": {
      "asset_platform_id": "Asset platform ID. \n*refers to [`/asset_platforms`](/reference/asset-platforms-list).",
      "contract_address": "Contract address of the NFT collection."
    }
  },
  "exchange-rates": {
    "accessPath": [
      "exchangeRates"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/exchange_rates",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "BTC-to-Currency Exchange Rates"
  },
  "trending-search": {
    "accessPath": [
      "trendingSearch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/search/trending",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Trending Search List"
  },
  "crypto-global": {
    "accessPath": [
      "cryptoGlobal"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/global",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Crypto Global Market Data"
  },
  "global-defi": {
    "accessPath": [
      "globalDefi"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v3/global/decentralized_finance_defi",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Global DeFi Market Data"
  }
} satisfies ToolRuntimeMetadataMap;
