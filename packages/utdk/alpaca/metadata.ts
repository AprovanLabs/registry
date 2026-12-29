import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "listLocates": {
    "accessPath": [
      "listLocates"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/locates",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "page_token",
      "limit",
      "status",
      "symbol",
      "start",
      "end"
    ],
    "description": "List Locates",
    "parameterDescriptions": {
      "page_token": "Used for pagination, this token retrieves the next page of results. It is obtained from the response of the preceding page when additional pages are available.",
      "limit": "Maximum number of results to return.",
      "status": "Filter by locate status.",
      "symbol": "Filter by stock symbol.",
      "start": "Filter locates with locate trading date on or after this date. Format: YYYY-MM-DD. The locate trading date uses America/New_York and rolls at 8pm ET.",
      "end": "Filter locates with locate trading date before this date (exclusive). Format: YYYY-MM-DD. The locate trading date uses America/New_York and rolls at 8pm ET."
    }
  },
  "createLocates": {
    "accessPath": [
      "createLocates"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "all_or_none",
      "limit_price",
      "qty",
      "symbol"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v1/locates",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Locate",
    "parameterDescriptions": {
      "Idempotency-Key": "Optional client-generated key for safe retries and duplicate request detection.\nThis endpoint currently accepts keys up to 128 characters. Alpaca is moving toward\na 36-character maximum; new implementations should generate a unique UUIDv7 or\nUUIDv4 value (36 characters including hyphens) for each logical operation. Do not\nreuse a key across operations.\n"
    }
  },
  "getLocate": {
    "accessPath": [
      "getLocate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/locates/{locate_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "locate_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Locate",
    "parameterDescriptions": {
      "locate_id": "The locate ID."
    }
  },
  "listLocateQuotes": {
    "accessPath": [
      "listLocateQuotes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v1/locates/quotes",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "symbols"
    ],
    "description": "Get Locate Quotes",
    "parameterDescriptions": {
      "symbols": "Comma-separated list of stock symbols. Maximum 100 unique symbols."
    }
  },
  "subscribeToActivitiesSSE": {
    "accessPath": [
      "subscribeToActivitiesSse"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2beta1/events/activities",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "since",
      "until",
      "since_id",
      "until_id"
    ],
    "description": "Subscribe to Activity Events (SSE)",
    "parameterDescriptions": {
      "since": "Format: RFC3339 or YYYY-MM-DD",
      "until": "Format: RFC3339 or YYYY-MM-DD"
    }
  },
  "getAccount": {
    "accessPath": [
      "getAccount"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/account",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Account"
  },
  "getAccountActivities": {
    "accessPath": [
      "getAccountActivities"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/account/activities",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "activity_types",
      "category",
      "order_id",
      "date",
      "until",
      "after",
      "direction",
      "page_size",
      "page_token"
    ],
    "encodings": {
      "query:activity_types": {
        "explode": false
      }
    },
    "description": "Retrieve Account Activities",
    "parameterDescriptions": {
      "activity_types": "A comma-separated list of activity types used to filter the results.",
      "category": "The activity category. Cannot be used with \"activity_types\" parameter.",
      "order_id": "Filter activities associated with a specific order. Useful for retrieving the fills that make up a completely filled order.",
      "date": "Filter activities by their creation date (created_at), not the activity's settlement date. For non-trade activities such as fees, the creation date is typically the day after the trade date (in UTC). Both formats YYYY-MM-DD and YYYY-MM-DDTHH:MM:SSZ are supported.",
      "until": "Get activities created before this date. Both formats YYYY-MM-DD and YYYY-MM-DDTHH:MM:SSZ are supported.",
      "after": "Get activities created after this date. Both formats YYYY-MM-DD and YYYY-MM-DDTHH:MM:SSZ are supported.",
      "direction": "The chronological order of response based on the activity datetime.",
      "page_size": "The maximum number of entries to return in the response.",
      "page_token": "Token used for pagination. Provide the ID of the last activity from the last page to retrieve the next set of results."
    }
  },
  "getAccountActivitiesByActivityType": {
    "accessPath": [
      "getAccountActivitiesByActivityType"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/account/activities/{activity_type}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "activity_type"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "order_id",
      "date",
      "until",
      "after",
      "direction",
      "page_size",
      "page_token"
    ],
    "description": "Retrieve Account Activities of Specific Type",
    "parameterDescriptions": {
      "activity_type": "Activity type to filter by. Accepted values are `ActivityTypeFilter`. `TRANS` and `MISC` expand to the entry types named there.",
      "order_id": "Filter activities associated with a specific order. Useful for retrieving the fills that make up a completely filled order.",
      "date": "Filter activities by their creation date (created_at), not the activity's settlement date. For non-trade activities such as fees, the creation date is typically the day after the trade date (in UTC). Both formats YYYY-MM-DD and YYYY-MM-DDTHH:MM:SSZ are supported.",
      "until": "Get activities created before this date. Both formats YYYY-MM-DD and YYYY-MM-DDTHH:MM:SSZ are supported.",
      "after": "Get activities created after this date. Both formats YYYY-MM-DD and YYYY-MM-DDTHH:MM:SSZ are supported.",
      "direction": "The chronological order of response based on the activity datetime.",
      "page_size": "The maximum number of entries to return in the response.",
      "page_token": "Token used for pagination. Provide the ID of the last activity from the last page to retrieve the next set of results."
    }
  },
  "getAccountConfig": {
    "accessPath": [
      "getAccountConfig"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/account/configurations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Account Configurations"
  },
  "patchAccountConfig": {
    "accessPath": [
      "patchAccountConfig"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "disable_overnight_trading",
      "fractional_trading",
      "max_margin_multiplier",
      "max_options_trading_level",
      "no_shorting",
      "ptp_no_exception_entry",
      "suspend_trade",
      "trade_confirm_email"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v2/account/configurations",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Account Configurations"
  },
  "getAccountPortfolioHistory": {
    "accessPath": [
      "getAccountPortfolioHistory"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/account/portfolio/history",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "period",
      "timeframe",
      "intraday_reporting",
      "start",
      "pnl_reset",
      "end",
      "extended_hours",
      "cashflow_types",
      "date_start",
      "date_end"
    ],
    "description": "Get Account Portfolio History",
    "parameterDescriptions": {
      "period": "The total duration of history being requested defined as `number` + `unit`.\nValid units are: `D`, `W`, `M`, `Y` and `A` (annum).\n\nThe tokens `intraday` and `all` are also accepted.\n- `intraday` returns history for the window according to `intraday_reporting` at `5Min` intervals.\n- `all` returns the entire history of the account at `1D` intervals.\n\nThe following restrictions apply:\n- MUST NOT be included if both `start` and `end` are provided.\n- Default value is `1M` when `start` or `end` is omitted.\n- \"all\" always returns `1D` intervals and ignores `timeframe`, `start`, `end`, and `cashflow_types`.\n- \"intraday\" returns `5Min` intervals from the most recent market or session open until now (the last 24 hours when `intraday_reporting=continuous`), and ignores `timeframe` and `cashflow_types`.\n",
      "timeframe": "The resolution of time window. 1Min, 5Min, 15Min, 1H, or 1D. If omitted, 1Min for less than 7 days period,\n15Min for less than 30 days, or otherwise 1D.\n\nFor queries with longer than 30 days of `period`, the system only accepts 1D as `timeframe`.\n",
      "intraday_reporting": "For intraday resolutions (<1D) this specifies which timestamps to return data points for:\n\nAllowed values are:\n- **market_hours**\n\n  Only timestamps for the core equity trading hours are returned (usually 9:30am to 4:00pm, trading days only).\n\n- **extended_hours**\n\n  Returns timestamps for the whole session including extended hours (usually 4:00am to 8:00pm, trading days only).\n\n- **continuous**\n\n  Returns price data points 24/7 (for off-session times too). To calculate the equity values we are using the following prices:\n\n  Between 4:00am and 10:00pm on trading days the valuation will be calculated based on the last trade (extended hours and normal hours respectively).\n\n  After 10:00pm, until the next session open the equities will be valued at their official closing price on the primary exchange.\n",
      "start": "The first timestamp of the timeseries.\n\nDefaults to `end - period`.\n\nWhen `timeframe=1D`, if `start` occurs any time on a trading day (including outside of market hours), `start` is set to the closing time of the current trading day. Otherwise, `start` is rolled forward to the closing time of the next available trading day.\n\nWhen `timeframe != 1D`, one of the following rules is applied.\n- When `intraday_reporting=continuous`, `start` is rolled back to the nearest `timeframe` interval.\n- When both `start` and `end` are omitted, `start` is rolled back to the first market/session open that is encountered.\n- When `intraday_reporting != continuous` and `start` is a trading day:\n  - roll forward to the first market/session open if `start` is outside of market/session hours, or\n  - roll back to the nearest `timeframe` interval if `start` occurs during trading hours.\n- Roll forward to the next market/session open if `start` does not fall on a trading day.\n\n`start` may be combined with `end` or `period`, but cannot be combined with both.\n",
      "pnl_reset": "`pnl_reset` defines how we are calculating the baseline values for Profit And Loss (pnl) for queries with `timeframe` less than 1D (intraday queries).\n\nThe default behavior for intraday queries is that we reset the pnl value to the previous day's closing equity for each **trading** day.\n\nIn case of crypto (given its continuous nature), this might not be desired: specifying \"no_reset\" disables this behavior and all pnl values\nreturned will be relative to the closing equity of the previous trading day.\n\nFor 1D resolution all PnL values are calculated relative to the `base_value`, we are not resetting the base value.\n",
      "end": "The last timestamp of the timeseries.\n\nDefaults to `start + period` when `start` is provided.\n\nWhen `start` and `end` are omitted, or if `end` is AFTER the request time, `end` defaults to\n- The most recent session open timestamp if `intraday_reporting=extended_hours`\n- The most recent market open timestamp if `intraday_reporting=market_hours`\n- The current timestamp if `intraday_reporting=continuous`\n\n`end` may be combined with `start` or `period`, but cannot be combined with both.\n",
      "extended_hours": "**Deprecation notice:**\nSuperseded by `intraday_reporting`.\n\nReplace:\n- `extended_hours=true` with `intraday_reporting=extended_hours`\n- `extended_hours=false` with `intraday_reporting=market_hours`\n\n\nSince: 2026-01-15\nSunset: 2027-05-31\n\n---\n\nCompute equity for extended market hours (e.g. 04:00-09:30 and 16:00-20:00 ET).\nAccepts `true` or `false`. Has no effect when the effective timeframe is `1D`.",
      "cashflow_types": "The cashflow activities to include in the report. One of 'ALL', 'NONE', or a comma-separated list of activity types.",
      "date_start": "**Deprecation notice:**\nUse `start` with an explicit UTC offset. To match `date_start=2026-03-16`, send New York midnight: `start=2026-03-16T00:00:00-04:00` (`-05:00` outside US daylight saving time). A bare date in `start` is parsed as midnight UTC instead.\n\n\nSince: 2026-01-15\nSunset: 2027-05-31\n\n---\n\nLegacy date-only start parameter, parsed as midnight in `America/New_York`.",
      "date_end": "**Deprecation notice:**\nUse `end` with an explicit UTC offset. To match `date_end=2026-03-17`, send New York midnight: `end=2026-03-17T00:00:00-04:00` (`-05:00` outside US daylight saving time). A bare date in `end` is parsed as midnight UTC instead.\n\n\nSince: 2026-01-15\nSunset: 2027-05-31\n\n---\n\nLegacy date-only end parameter, parsed as midnight in `America/New_York`."
    }
  },
  "get-v2-assets": {
    "accessPath": [
      "getV2Assets"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/assets",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "status",
      "asset_class",
      "exchange",
      "attributes"
    ],
    "encodings": {
      "query:attributes": {
        "explode": false
      }
    },
    "description": "Get Assets",
    "parameterDescriptions": {
      "status": "e.g. \"active\". By default, all statuses are included.",
      "asset_class": "Defaults to us_equity.",
      "exchange": "Optional comma-separated exchanges to filter `us_equity` and `us_index` assets by: AMEX, ARCA, BATS, NYSE, NASDAQ, NYSEARCA, OTC, TXSE, or INDEX. `INDEX` requires `asset_class=us_index`.\nCrypto and crypto perpetual assets are not filtered by exchange; set `asset_class` to exclude them.",
      "attributes": "Comma separated values to query for more than one attribute. Assets which have any of the given attributes will be included.\n\nSupported values:\n- `ptp_no_exception`: Asset is a Publicly Traded Partnership (PTP) without a qualified notice; non-U.S. customers may incur 10% withholding on gross proceeds as per IRS guidance, and are blocked from being purchased by default.\n- `ptp_with_exception`: Users can open positions in these PTPs without general restrictions.\n- `ipo`: Accepting limit orders only before the stock begins trading on the secondary market.\n- `has_options`: The underlying equity has listed options available on the platform. Note: if the equity had inactive/expired contracts in the past, this will still show up.\n- `options_late_close`: Indicates the underlying asset's options contracts close at 4:15pm ET instead of the standard 4:00pm ET.\n- `fractional_eh_enabled`: Indicates the asset accepts fractional orders during extended hours sessions (pre-market, post-market, and overnight if enabled).\n- `overnight_tradable`: Asset is eligible for overnight (24x5) trading in supported venues on the platform.\n- `overnight_halted`: Asset is eligible for overnight trading but is currently halted/blocked for overnight sessions due to risk, corporate action, compliance, or venue constraints."
    }
  },
  "get-v2-assets-symbol_or_asset_id": {
    "accessPath": [
      "getV2AssetsSymbolOrAssetId"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/assets/{symbol_or_asset_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "symbol_or_asset_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get an Asset by ID or Symbol",
    "parameterDescriptions": {
      "symbol_or_asset_id": "symbol or assetId. CUSIP is also accepted for US equities."
    }
  },
  "LegacyCalendar": {
    "accessPath": [
      "legacyCalendar"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/calendar",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "start",
      "end",
      "date_type"
    ],
    "description": "Get US Market Calendar",
    "parameterDescriptions": {
      "start": "The first date to retrieve data for (inclusive).",
      "end": "The last date to retrieve data for (inclusive).",
      "date_type": "Indicates what start and end mean. Default: TRADING. If TRADING is specified, returns a calendar whose trading date matches start, end. If SETTLEMENT is specified, returns the calendar whose settlement date matches start and end.\n"
    }
  },
  "LegacyClock": {
    "accessPath": [
      "legacyClock"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/clock",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get US Market Clock"
  },
  "get-options-contracts": {
    "accessPath": [
      "getOptionsContracts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/options/contracts",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "underlying_symbols",
      "show_deliverables",
      "status",
      "expiration_date",
      "expiration_date_gte",
      "expiration_date_lte",
      "root_symbol",
      "type",
      "style",
      "strike_price_gte",
      "strike_price_lte",
      "page_token",
      "limit",
      "ppind"
    ],
    "description": "Get Option Contracts",
    "parameterDescriptions": {
      "underlying_symbols": "Filter contracts by one or more underlying symbols.",
      "show_deliverables": "Include deliverables array in the response.",
      "status": "Filter contracts by status (active/inactive). By default only active contracts are returned.",
      "expiration_date": "Filter contracts by the exact expiration date (format: YYYY-MM-DD).",
      "expiration_date_gte": "Filter contracts with expiration date greater than or equal to the specified date.",
      "expiration_date_lte": "Filter contracts with expiration date less than or equal to the specified date. By default this is set to the next weekend.",
      "root_symbol": "Filter contracts by the root symbol.",
      "type": "Filter contracts by the type (call/put).",
      "style": "Filter contracts by the style (american/european).",
      "strike_price_gte": "Filter contracts with strike price greater than or equal to the specified value.",
      "strike_price_lte": "Filter contracts with strike price less than or equal to the specified value.",
      "page_token": "Used for pagination, this token retrieves the next page of results. It is obtained from the response of the preceding page when additional pages are available.",
      "limit": "The number of contracts to limit per page (default=100, max=10000).",
      "ppind": "The ppind (Penny Program Indicator) field indicates whether an option contract is eligible for penny price increments,\nwith `true` meaning it is part of the Penny Program and `false` meaning it is not."
    }
  },
  "get-option-contract-symbol_or_id": {
    "accessPath": [
      "getOptionContractSymbolOrId"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/options/contracts/{symbol_or_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "symbol_or_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get an option contract by ID or Symbol",
    "parameterDescriptions": {
      "symbol_or_id": "symbol or contract ID"
    }
  },
  "getAllOrders": {
    "accessPath": [
      "getAllOrders"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/orders",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "status",
      "limit",
      "after",
      "until",
      "direction",
      "nested",
      "symbols",
      "side",
      "asset_class",
      "before_order_id",
      "after_order_id"
    ],
    "description": "Get All Orders",
    "parameterDescriptions": {
      "status": "Order status to be queried. open, closed or all. Defaults to open.",
      "limit": "The maximum number of orders in response. Defaults to 50 and max is 500.",
      "after": "The response will include only ones submitted after this timestamp (exclusive.)",
      "until": "The response will include only ones submitted until this timestamp (exclusive.)",
      "direction": "The chronological order of response based on the submission time. asc or desc. Defaults to desc.",
      "nested": "If true, the result will roll up multi-leg orders under the legs field of primary order.",
      "symbols": "A comma-separated list of symbols to filter by (ex. \"AAPL,TSLA,MSFT\"). A currency pair is required for crypto orders (ex. \"BTCUSD,BCHUSD,LTCUSD,ETCUSD\").",
      "side": "Filters down to orders that have a matching side field set.",
      "asset_class": "A comma-separated list of asset classes, the response will include only orders in the specified asset classes. By specifying `us_option` as the class, you can query option orders by underlying symbol using the symbols parameter.",
      "before_order_id": "Return orders submitted before the order with this ID (exclusive).\nMutually exclusive with `after_order_id`. Do not combine with `after`/`until`.\n",
      "after_order_id": "Return orders submitted after the order with this ID (exclusive).\nMutually exclusive with `before_order_id`. Do not combine with `after`/`until`.\n"
    }
  },
  "postOrder": {
    "accessPath": [
      "postOrder"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "advanced_instructions",
      "client_order_id",
      "event_outcome",
      "expires_at",
      "extended_hours",
      "legs",
      "limit_price",
      "notional",
      "order_class",
      "position_intent",
      "qty",
      "side",
      "stop_loss",
      "stop_price",
      "symbol",
      "take_profit",
      "time_in_force",
      "trail_percent",
      "trail_price",
      "type"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/orders",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create an Order"
  },
  "deleteAllOrders": {
    "accessPath": [
      "deleteAllOrders"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/orders",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete All Orders"
  },
  "getOrderByOrderID": {
    "accessPath": [
      "getOrderByOrderId"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/orders/{order_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "order_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "nested"
    ],
    "description": "Get Order by ID",
    "parameterDescriptions": {
      "order_id": "order id",
      "nested": "If true, the result will roll up multi-leg orders under the legs field of primary order."
    }
  },
  "patchOrderByOrderId": {
    "accessPath": [
      "patchOrderByOrderId"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "advanced_instructions",
      "client_order_id",
      "limit_price",
      "notional",
      "qty",
      "stop_price",
      "time_in_force",
      "trail"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v2/orders/{order_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "order_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Replace Order by ID",
    "parameterDescriptions": {
      "order_id": "order id"
    }
  },
  "deleteOrderByOrderID": {
    "accessPath": [
      "deleteOrderByOrderId"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/orders/{order_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "order_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Order by ID",
    "parameterDescriptions": {
      "order_id": "order id"
    }
  },
  "getOrderByClientOrderId": {
    "accessPath": [
      "getOrderByClientOrderId"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/orders:by_client_order_id",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "client_order_id"
    ],
    "description": "Get Order by Client Order ID",
    "parameterDescriptions": {
      "client_order_id": "The client-assigned order ID."
    }
  },
  "getAllOpenPositions": {
    "accessPath": [
      "getAllOpenPositions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/positions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "All Open Positions"
  },
  "deleteAllOpenPositions": {
    "accessPath": [
      "deleteAllOpenPositions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/positions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cancel_orders"
    ],
    "description": "Close All Positions",
    "parameterDescriptions": {
      "cancel_orders": "If true is specified, cancel all open orders before liquidating all positions."
    }
  },
  "getOpenPosition": {
    "accessPath": [
      "getOpenPosition"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/positions/{symbol_or_asset_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "symbol_or_asset_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get an Open Position",
    "parameterDescriptions": {
      "symbol_or_asset_id": "symbol or assetId"
    }
  },
  "deleteOpenPosition": {
    "accessPath": [
      "deleteOpenPosition"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/positions/{symbol_or_asset_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "symbol_or_asset_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "qty",
      "percentage"
    ],
    "description": "Close a Position",
    "parameterDescriptions": {
      "symbol_or_asset_id": "symbol or assetId",
      "qty": "the number of shares to liquidate. Can accept up to 9 decimal points. Cannot work with percentage",
      "percentage": "percentage of position to liquidate. Must be between 0 and 100. Would only sell fractional if position is originally fractional. Can accept up to 9 decimal points. Cannot work with qty"
    }
  },
  "optionDoNotExercise": {
    "accessPath": [
      "optionDoNotExercise"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/positions/{symbol_or_contract_id}/do-not-exercise",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "symbol_or_contract_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Do Not Exercise an Options Position",
    "parameterDescriptions": {
      "symbol_or_contract_id": "Option contract symbol or ID."
    }
  },
  "optionExercise": {
    "accessPath": [
      "optionExercise"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/positions/{symbol_or_contract_id}/exercise",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "symbol_or_contract_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Exercise an Options Position",
    "parameterDescriptions": {
      "symbol_or_contract_id": "Option contract symbol or ID."
    }
  },
  "postTokenizationMint": {
    "accessPath": [
      "postTokenizationMint"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "client_request_id",
      "issuer",
      "network",
      "qty",
      "underlying_symbol",
      "wallet_address"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [
      "Idempotency-Key"
    ],
    "method": "POST",
    "routeTemplate": "/v2/tokenization/mint",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Mint a Tokenized Asset",
    "parameterDescriptions": {
      "Idempotency-Key": "Optional client-generated key for safe retries and duplicate request detection.\nThis endpoint currently accepts keys up to 128 characters. Alpaca is moving toward\na 36-character maximum; new implementations should generate a unique UUIDv7 or\nUUIDv4 value (36 characters including hyphens) for each logical operation. Do not\nreuse a key across operations.\n"
    }
  },
  "getTokenizationRequests": {
    "accessPath": [
      "getTokenizationRequests"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/tokenization/requests",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "type",
      "status",
      "underlying_symbol",
      "issuer",
      "network",
      "after",
      "before",
      "limit"
    ],
    "description": "List Tokenization Requests",
    "parameterDescriptions": {
      "type": "Tokenization request type to be queried",
      "status": "Tokenization request status to be queried",
      "underlying_symbol": "Underlying symbol of the tokenization requests to be queried",
      "issuer": "Issuer of the tokenization requests to be queried",
      "network": "Network of the tokenization requests to be queried",
      "after": "The response will include only requests created after this timestamp (exclusive)",
      "before": "The response will include only requests created before this timestamp (exclusive)",
      "limit": "Maximum number of matching requests to return. Defaults to 50."
    }
  },
  "getTokenizationRequest": {
    "accessPath": [
      "getTokenizationRequest"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/tokenization/requests/{tokenization_request_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "tokenization_request_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Tokenization Request by ID",
    "parameterDescriptions": {
      "tokenization_request_id": "Unique identifier of the tokenization request, as returned by the mint endpoint or the list-requests endpoint."
    }
  },
  "getTokenizationRequestByClientRequestID": {
    "accessPath": [
      "getTokenizationRequestByClientRequestId"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/tokenization/requests:by_client_request_id",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "client_request_id"
    ],
    "description": "Get Tokenization Request by `client_request_id`",
    "parameterDescriptions": {
      "client_request_id": "AP-supplied request identifier originally passed on the mint request, echoed back on the tokenization-request response."
    }
  },
  "listCryptoFundingWallets": {
    "accessPath": [
      "listCryptoFundingWallets"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/wallets",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "asset",
      "chain",
      "network"
    ],
    "description": "Retrieve Crypto Funding Wallets",
    "parameterDescriptions": {
      "asset": "Filter by crypto asset symbol, e.g. BTC, ETH, USDT. If specified and no wallet exists, one will be created.",
      "chain": "Optional chain identifier. Use to request wallets for a specific chain when asset is a multi-chain crypto asset. If not specified, network is considered.",
      "network": "**Deprecation notice:**\nUse `chain` instead.\n\nSince: 2026-11-02\nSunset: 2027-02-02\n\n---\n\nDeprecated. Use chain instead. Optional network identifier which is used to request wallets for a specific network when asset is a multi-chain crypto asset. When both 'chain' and 'network' are specified, 'chain' will take precedence and 'network' will be ignored. If 'chain' and 'network' are not specified, the default 'network' (ethereum) will be used."
    }
  },
  "getCryptoTransferEstimate": {
    "accessPath": [
      "getCryptoTransferEstimate"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/wallets/fees/estimate",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "asset",
      "from_address",
      "to_address",
      "amount"
    ],
    "description": "Returns the estimated gas fee for a proposed transaction.",
    "parameterDescriptions": {
      "asset": "The asset for the proposed transaction",
      "from_address": "The originating address of the proposed transaction",
      "to_address": "The destination address of the proposed transaction",
      "amount": "The amount, denoted in the specified asset, of the proposed transaction"
    }
  },
  "listCryptoFundingTransfers": {
    "accessPath": [
      "listCryptoFundingTransfers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/wallets/transfers",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve Crypto Funding Transfers"
  },
  "getCryptoFundingTransfer": {
    "accessPath": [
      "getCryptoFundingTransfer"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/wallets/transfers/{transfer_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "transfer_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Retrieve a Crypto Funding Transfer",
    "parameterDescriptions": {
      "transfer_id": "The crypto transfer to retrieve"
    }
  },
  "searchVASPs": {
    "accessPath": [
      "searchVasPs"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/wallets/travel-rule/vasps",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "q",
      "emailDomain",
      "chainalysisName",
      "fields",
      "page",
      "per_page",
      "order",
      "includeSubsidiaryVASPs"
    ],
    "description": "Search for VASPs",
    "parameterDescriptions": {
      "q": "General search query string.",
      "emailDomain": "Filter by VASP email domain.",
      "chainalysisName": "Filter by Chainalysis-specific VASP name.",
      "fields": "Specify which fields to return (comma-separated).",
      "page": "The zero-based page number to retrieve.",
      "per_page": "Number of items per page.",
      "order": "Field-based sort expression, such as name:ASC. Multiple expressions may be comma-separated. Defaults to name:ASC.",
      "includeSubsidiaryVASPs": "Whether to include child/subsidiary entities."
    }
  },
  "listWhitelistedAddress": {
    "accessPath": [
      "listWhitelistedAddress"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/wallets/whitelists",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "An array of whitelisted addresses"
  },
  "createWhitelistedAddress": {
    "accessPath": [
      "createWhitelistedAddress"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "address",
      "asset",
      "chain",
      "travel_rule_info"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/wallets/whitelists",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Request a new whitelisted address"
  },
  "deleteWhitelistedAddress": {
    "accessPath": [
      "deleteWhitelistedAddress"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/wallets/whitelists/{whitelisted_address_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "whitelisted_address_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete a whitelisted address",
    "parameterDescriptions": {
      "whitelisted_address_id": "The whitelisted address to delete"
    }
  },
  "updateWhitelistedAddressTravelRuleInfo": {
    "accessPath": [
      "updateWhitelistedAddressTravelRuleInfo"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "travel_rule_info"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PATCH",
    "routeTemplate": "/v2/wallets/whitelists/{whitelisted_address_id}/travel-rule-info",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "whitelisted_address_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update travel rule information for a whitelisted wallet",
    "parameterDescriptions": {
      "whitelisted_address_id": "The whitelisted address update travel rule information for"
    }
  },
  "getWatchlists": {
    "accessPath": [
      "getWatchlists"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/watchlists",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get All Watchlists"
  },
  "postWatchlist": {
    "accessPath": [
      "postWatchlist"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "name",
      "symbols"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/watchlists",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Create Watchlist"
  },
  "getWatchlistById": {
    "accessPath": [
      "getWatchlistById"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/watchlists/{watchlist_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "watchlist_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Watchlist by ID",
    "parameterDescriptions": {
      "watchlist_id": "watchlist id"
    }
  },
  "addAssetToWatchlist": {
    "accessPath": [
      "addAssetToWatchlist"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "symbol"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/watchlists/{watchlist_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "watchlist_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Add Asset to Watchlist",
    "parameterDescriptions": {
      "watchlist_id": "watchlist id"
    }
  },
  "updateWatchlistById": {
    "accessPath": [
      "updateWatchlistById"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v2/watchlists/{watchlist_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "watchlist_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Update Watchlist By Id",
    "parameterDescriptions": {
      "watchlist_id": "watchlist id"
    }
  },
  "deleteWatchlistById": {
    "accessPath": [
      "deleteWatchlistById"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/watchlists/{watchlist_id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "watchlist_id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Watchlist By Id",
    "parameterDescriptions": {
      "watchlist_id": "watchlist id"
    }
  },
  "removeAssetFromWatchlist": {
    "accessPath": [
      "removeAssetFromWatchlist"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/watchlists/{watchlist_id}/{symbol}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "watchlist_id",
      "symbol"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Delete Symbol from Watchlist",
    "parameterDescriptions": {
      "watchlist_id": "Watchlist ID",
      "symbol": "symbol name to remove from the watchlist content. For an option contract, use its OCC symbol, contract ID or name."
    }
  },
  "getWatchlistByName": {
    "accessPath": [
      "getWatchlistByName"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v2/watchlists:by_name",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "name"
    ],
    "description": "Get Watchlist by Name",
    "parameterDescriptions": {
      "name": "name of the watchlist"
    }
  },
  "addAssetToWatchlistByName": {
    "accessPath": [
      "addAssetToWatchlistByName"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "properties",
    "bodyPropertyKeys": [
      "symbol"
    ],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/v2/watchlists:by_name",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "name"
    ],
    "description": "Add Asset to Watchlist By Name",
    "parameterDescriptions": {
      "name": "name of the watchlist"
    }
  },
  "updateWatchlistByName": {
    "accessPath": [
      "updateWatchlistByName"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "PUT",
    "routeTemplate": "/v2/watchlists:by_name",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "name"
    ],
    "description": "Update Watchlist By Name",
    "parameterDescriptions": {
      "name": "name of the watchlist"
    }
  },
  "deleteWatchlistByName": {
    "accessPath": [
      "deleteWatchlistByName"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "action",
    "headerParameterKeys": [],
    "method": "DELETE",
    "routeTemplate": "/v2/watchlists:by_name",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "name"
    ],
    "description": "Delete Watchlist By Name",
    "parameterDescriptions": {
      "name": "name of the watchlist"
    }
  },
  "Calendar": {
    "accessPath": [
      "calendar"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/calendar/{market}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "market"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "start",
      "end",
      "timezone"
    ],
    "description": "Get Market Calendar",
    "parameterDescriptions": {
      "market": "The market identifier. MIC, BIC, or acronym.\n\nAvailable market codes by region:\n\n**United States**\n- `BMO`: Bank of Montreal. US banking calendar (US operations).\n- `BNYM`: The Bank of New York Mellon. US banking calendar.\n- `BOATS`: Blue Ocean Alternative Trading System. US overnight trading.\n- `BOSS`: Bruce ATS. US overnight and weekend trading.\n- `BRUCE`: Bruce ATS. US overnight and weekend trading.\n- `IEX`: Investors Exchange. US equities.\n- `IEXG`: Investors Exchange. US equities.\n- `NASDAQ`: National Association of Securities Dealers Automated Quotations. US equities.\n- `NYSE`: New York Stock Exchange. US equities.\n- `OCEA`: BlueOcean ATS. US overnight trading.\n- `OPRA`: Options Price Reporting Authority. US options.\n- `OTC`: Over-The-Counter. US OTC equities.\n- `OTCM`: OTC Markets. US OTC equities.\n- `SIFMA`: Securities Industry and Financial Markets Association. US bonds.\n- `XNAS`: NASDAQ. US equities.\n- `XNYS`: New York Stock Exchange. US equities.\n\n**Europe**\n- `CEUX`: Cboe CEUX Europe. European equities (Cboe Netherlands).\n- `CHIX`: Cboe CHIX Europe. European equities (Cboe UK).\n- `ISE`: Euronext Dublin. Irish equities.\n- `LSE`: London Stock Exchange. UK equities.\n- `MTA`: Euronext Milan. Italian equities.\n- `MTAA`: Euronext Milan. Italian equities (segment MIC of `XMIL`).\n- `XAMS`: Euronext Amsterdam. Dutch equities.\n- `XATH`: Euronext Athens. Greek equities.\n- `XBRU`: Euronext Brussels. Belgian equities.\n- `XBUL`: Bulgarian Stock Exchange. Bulgarian equities.\n- `XCSE`: Nasdaq Copenhagen. Danish equities.\n- `XDUB`: Euronext Dublin. Irish equities.\n- `XETR`: Frankfurt Stock Exchange. German equities.\n- `XETRA`: Frankfurt Stock Exchange. German equities.\n- `XHEL`: Nasdaq Helsinki. Finnish equities.\n- `XLIS`: Euronext Lisbon. Portuguese equities.\n- `XLIT`: Nasdaq Vilnius. Lithuanian equities.\n- `XLJU`: Ljubljana Stock Exchange. Slovenian equities.\n- `XLON`: London Stock Exchange. UK equities.\n- `XLUX`: Luxembourg Stock Exchange. Luxembourg equities.\n- `XMAD`: Bolsa de Madrid (BME). Spanish equities.\n- `XMAL`: Malta Stock Exchange. Maltese equities.\n- `XMIL`: Borsa Italiana. Italian equities (operating MIC, same calendar as `MTAA`).\n- `XOSL`: Oslo Børs. Norwegian equities.\n- `XPAR`: Euronext Paris. French equities.\n- `XRIS`: Nasdaq Riga. Latvian equities.\n- `XSTO`: Nasdaq Stockholm. Swedish equities.\n- `XTAL`: Nasdaq Tallinn. Estonian equities.\n- `XWBO`: Wiener Börse. Austrian equities.\n\n**Asia & Middle East**\n- `HKEX`: Hong Kong Stock Exchange. Hong Kong equities.\n- `JPX`: Japan Exchange Group. Japanese equities.\n- `KRX`: Korea Exchange. South Korean equities.\n- `TADAWUL`: Saudi Stock Exchange. Saudi equities.\n- `XADS`: Abu Dhabi Securities Exchange. UAE equities.\n- `XDFM`: Dubai Financial Market. UAE equities.\n- `XHKG`: Hong Kong Stock Exchange. Hong Kong equities.\n- `XKRX`: Korea Exchange. South Korean equities.\n- `XSAU`: Saudi Stock Exchange. Saudi equities.\n- `XTKS`: Japan Exchange Group. Japanese equities.\n\n**Global**\n- `FX`: Foreign exchange. 24/5 interbank FX (Sun 17:00 - Fri 17:00 New York).\n",
      "start": "The first date to retrieve data for (inclusive). Default: today.\n",
      "end": "The last date to retrieve data for (inclusive). Default: one week from the start date.\n",
      "timezone": "Timezone of the times. Default: the timezone of the market.\n"
    }
  },
  "Clock": {
    "accessPath": [
      "clock"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/v3/clock",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "markets",
      "time"
    ],
    "description": "Get Market Clock",
    "parameterDescriptions": {
      "markets": "Comma-separated list of markets. Available market codes by region:\n\n**United States**\n- `BMO`: Bank of Montreal. US banking calendar (US operations).\n- `BNYM`: The Bank of New York Mellon. US banking calendar.\n- `BOATS`: Blue Ocean Alternative Trading System. US overnight trading.\n- `BOSS`: Bruce ATS. US overnight and weekend trading.\n- `BRUCE`: Bruce ATS. US overnight and weekend trading.\n- `IEX`: Investors Exchange. US equities.\n- `IEXG`: Investors Exchange. US equities.\n- `NASDAQ`: National Association of Securities Dealers Automated Quotations. US equities.\n- `NYSE`: New York Stock Exchange. US equities.\n- `OCEA`: BlueOcean ATS. US overnight trading.\n- `OPRA`: Options Price Reporting Authority. US options.\n- `OTC`: Over-The-Counter. US OTC equities.\n- `OTCM`: OTC Markets. US OTC equities.\n- `SIFMA`: Securities Industry and Financial Markets Association. US bonds.\n- `XNAS`: NASDAQ. US equities.\n- `XNYS`: New York Stock Exchange. US equities.\n\n**Europe**\n- `CEUX`: Cboe CEUX Europe. European equities (Cboe Netherlands).\n- `CHIX`: Cboe CHIX Europe. European equities (Cboe UK).\n- `ISE`: Euronext Dublin. Irish equities.\n- `LSE`: London Stock Exchange. UK equities.\n- `MTA`: Euronext Milan. Italian equities.\n- `MTAA`: Euronext Milan. Italian equities (segment MIC of `XMIL`).\n- `XAMS`: Euronext Amsterdam. Dutch equities.\n- `XATH`: Euronext Athens. Greek equities.\n- `XBRU`: Euronext Brussels. Belgian equities.\n- `XBUL`: Bulgarian Stock Exchange. Bulgarian equities.\n- `XCSE`: Nasdaq Copenhagen. Danish equities.\n- `XDUB`: Euronext Dublin. Irish equities.\n- `XETR`: Frankfurt Stock Exchange. German equities.\n- `XETRA`: Frankfurt Stock Exchange. German equities.\n- `XHEL`: Nasdaq Helsinki. Finnish equities.\n- `XLIS`: Euronext Lisbon. Portuguese equities.\n- `XLIT`: Nasdaq Vilnius. Lithuanian equities.\n- `XLJU`: Ljubljana Stock Exchange. Slovenian equities.\n- `XLON`: London Stock Exchange. UK equities.\n- `XLUX`: Luxembourg Stock Exchange. Luxembourg equities.\n- `XMAD`: Bolsa de Madrid (BME). Spanish equities.\n- `XMAL`: Malta Stock Exchange. Maltese equities.\n- `XMIL`: Borsa Italiana. Italian equities (operating MIC, same calendar as `MTAA`).\n- `XOSL`: Oslo Børs. Norwegian equities.\n- `XPAR`: Euronext Paris. French equities.\n- `XRIS`: Nasdaq Riga. Latvian equities.\n- `XSTO`: Nasdaq Stockholm. Swedish equities.\n- `XTAL`: Nasdaq Tallinn. Estonian equities.\n- `XWBO`: Wiener Börse. Austrian equities.\n\n**Asia & Middle East**\n- `HKEX`: Hong Kong Stock Exchange. Hong Kong equities.\n- `JPX`: Japan Exchange Group. Japanese equities.\n- `KRX`: Korea Exchange. South Korean equities.\n- `TADAWUL`: Saudi Stock Exchange. Saudi equities.\n- `XADS`: Abu Dhabi Securities Exchange. UAE equities.\n- `XDFM`: Dubai Financial Market. UAE equities.\n- `XHKG`: Hong Kong Stock Exchange. Hong Kong equities.\n- `XKRX`: Korea Exchange. South Korean equities.\n- `XSAU`: Saudi Stock Exchange. Saudi equities.\n- `XTKS`: Japan Exchange Group. Japanese equities.\n\n**Global**\n- `FX`: Foreign exchange. 24/5 interbank FX (Sun 17:00 - Fri 17:00 New York).\n",
      "time": "Instead of the current time, use this time for the clock."
    }
  }
} satisfies ToolRuntimeMetadataMap;
