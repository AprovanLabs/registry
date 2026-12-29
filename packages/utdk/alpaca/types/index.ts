import type { Account, AccountConfigurations, ActivityTypeFilter, AdvancedInstructions, AssetAttribute, Assets, CanceledOrderResponse, ClockResp, CryptoChain, CryptoTransfer, CryptoWallet, EventOutcome, LegacyClock, LegacyPublicCalendarResp, ListLocateQuotesResponse, ListLocatesResponse, Locate, LocateStatus, MLegOrderLeg, Market, NonTradeActivities, OptionContract, OptionContractStyle, OptionContractType, OptionContractsResponse, Order, OrderClass, OrderSide, OrderType, PortfolioHistory, PortfolioHistoryTimeframe, Position, PositionClosedResponse, PositionIntent, PublicCalendarResp, SearchVasPsResponse, TimeInForce, TokenizationIssuer, TokenizationMintResponse, TokenizationNetwork, TokenizationRequest, TokenizationRequestStatus, TokenizationRequestType, TradingActivities, TravelRuleInfo, UpdateWatchlistRequest, WalletFeeEstimateResponse, Watchlist, WatchlistWithoutAsset, WhitelistedAddress } from "./schemas.js";

export type AlpacaClient = {
  /**
   * Returns locates filtered by status, symbol, or date range. Results are sorted by `created_at` descending, with `id` descending as the tie-breaker. This endpoint is not available in paper trading.
   */
  listLocates: (input: {
    /** Used for pagination, this token retrieves the next page of results. It is obtained from the response of the preceding page when additional pages are available. */
    page_token?: string;
    /** Maximum number of results to return. */
    limit?: number;
    status?: LocateStatus;
    /** Filter by stock symbol. */
    symbol?: string;
    /** Filter locates with locate trading date on or after this date. Format: YYYY-MM-DD. The locate trading date uses America/New_York and rolls at 8pm ET. */
    start?: string;
    /** Filter locates with locate trading date before this date (exclusive). Format: YYYY-MM-DD. The locate trading date uses America/New_York and rolls at 8pm ET. */
    end?: string;
  }) => Promise<ListLocatesResponse>;

  /**
   * Creates a locate request for a short sale. This endpoint is not available in paper trading.  **Idempotency**: Reusing the same key with the same request returns the original locate response. Reusing the same key with a different request returns HTTP 422. 
   */
  createLocates: (input: {
    /** Reject the locate unless the full requested quantity is available. */
    all_or_none?: boolean;
    /** Maximum acceptable locate fee per share, as a decimal string in USD. If omitted, any quoted fee is accepted.  */
    limit_price?: string | null;
    /** Number of shares to locate. Must be positive and in round lots of 100; invalid quantities return HTTP 400. */
    qty: number;
    /** Stock symbol. */
    symbol: string;
    /** Optional client-generated key for safe retries and duplicate request detection. This endpoint currently accepts keys up to 128 characters. Alpaca is moving toward a 36-character maximum; new implementations should generate a unique UUIDv7 or UUIDv4 value (36 characters including hyphens) for each logical operation. Do not reuse a key across operations.  */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<Locate>;

  /**
   * Returns a locate by ID. This endpoint is not available in paper trading.
   */
  getLocate: (input: {
    /** The locate ID. */
    locate_id: string;
  }) => Promise<Locate>;

  /**
   * Returns locate availability and pricing for one or more symbols. This endpoint is not available in paper trading.
   */
  listLocateQuotes: (input: {
    /** Comma-separated list of stock symbols. Maximum 100 unique symbols. */
    symbols: string;
  }) => Promise<ListLocateQuotesResponse>;

  /**
   * The Events API sends the real-time events and provides historical queries with SSE (Server Sent Events).  This endpoint streams events on account activities.  Historical events are streamed immediately if queried, and updates are pushed as events occur.  Query parameter rules: - If `until` is specified, `since` is required. - If `until_id` is specified, `since_id` is required. - You cannot use `since` and `since_id` together. Behavior: - If `since` or `since_id` is not specified, this will not return any historic data. - If `until` or `until_id` is specified, stream will end at the specified point with status 200.  ---  Warning: Currently, OAS-3 does not fully support responses from an SSE API.  In case the client code is generated from this OAS spec, please do not specify `since` and `until`, as the generated client may hang forever waiting for the response to end.  If you require the streaming capabilities, we recommend not using the generated clients for this specific endpoint until the OAS-3 standards define how to represent this behavior.  ---  ###  Comment messages According to the SSE specification, any line that starts with a colon is a comment which does not contain data.  It is typically a free text that does not follow any data schema. A few examples mentioned below for comment messages.  #####  Slow client  The server sends a comment when the client is not consuming messages fast enough. Example: `: you are reading too slowly, dropped 10000 messages`  ##### Internal server error  An error message is sent as a comment when the server closes the connection on an internal server error (only sent by the v2 and v2beta1 endpoints). Example: `: internal server error`  ---
   */
  subscribeToActivitiesSse: (input: {
    /** Format: RFC3339 or YYYY-MM-DD */
    since?: string;
    /** Format: RFC3339 or YYYY-MM-DD */
    until?: string;
    since_id?: string;
    until_id?: string;
  }) => Promise<ReadableStream<Uint8Array>>;

  /**
   * Returns your account details.
   */
  getAccount: () => Promise<Account>;

  /**
   * Returns a list of activities  Notes: * Pagination is handled using the `page_token` and `page_size` parameters. * `page_token` represents the ID of the last item on your current page of results.    For example, if the ID of the last activity in your first response is `20220203000000000::045b3b8d-c566-4bef-b741-2bf598dd6ae7`, you would pass that value as `page_token` to retrieve the next page of results.
   */
  getAccountActivities: (input: {
    /** A comma-separated list of activity types used to filter the results. */
    activity_types?: (ActivityTypeFilter)[];
    /** The activity category. Cannot be used with "activity_types" parameter. */
    category?: "trade_activity" | "non_trade_activity";
    /** Filter activities associated with a specific order. Useful for retrieving the fills that make up a completely filled order. */
    order_id?: string;
    /** Filter activities by their creation date (created_at), not the activity's settlement date. For non-trade activities such as fees, the creation date is typically the day after the trade date (in UTC). Both formats YYYY-MM-DD and YYYY-MM-DDTHH:MM:SSZ are supported. */
    date?: string;
    /** Get activities created before this date. Both formats YYYY-MM-DD and YYYY-MM-DDTHH:MM:SSZ are supported. */
    until?: string;
    /** Get activities created after this date. Both formats YYYY-MM-DD and YYYY-MM-DDTHH:MM:SSZ are supported. */
    after?: string;
    /** The chronological order of response based on the activity datetime. */
    direction?: "asc" | "desc";
    /** The maximum number of entries to return in the response. */
    page_size?: number;
    /** Token used for pagination. Provide the ID of the last activity from the last page to retrieve the next set of results. */
    page_token?: string;
  }) => Promise<(TradingActivities | NonTradeActivities)[]>;

  /**
   * Returns account activity entries for a specific type of activity.
   */
  getAccountActivitiesByActivityType: (input: {
    activity_type: ActivityTypeFilter;
    /** Filter activities associated with a specific order. Useful for retrieving the fills that make up a completely filled order. */
    order_id?: string;
    /** Filter activities by their creation date (created_at), not the activity's settlement date. For non-trade activities such as fees, the creation date is typically the day after the trade date (in UTC). Both formats YYYY-MM-DD and YYYY-MM-DDTHH:MM:SSZ are supported. */
    date?: string;
    /** Get activities created before this date. Both formats YYYY-MM-DD and YYYY-MM-DDTHH:MM:SSZ are supported. */
    until?: string;
    /** Get activities created after this date. Both formats YYYY-MM-DD and YYYY-MM-DDTHH:MM:SSZ are supported. */
    after?: string;
    /** The chronological order of response based on the activity datetime. */
    direction?: "asc" | "desc";
    /** The maximum number of entries to return in the response. */
    page_size?: number;
    /** Token used for pagination. Provide the ID of the last activity from the last page to retrieve the next set of results. */
    page_token?: string;
  }) => Promise<(TradingActivities | NonTradeActivities)[]>;

  /**
   * gets the current account configuration values
   */
  getAccountConfig: () => Promise<AccountConfigurations>;

  /**
   * Updates and returns the current account configuration values
   */
  patchAccountConfig: (input: {
    /** If true, overnight trading is disabled. */
    disable_overnight_trading?: boolean;
    /** If true, account is able to participate in fractional trading */
    fractional_trading?: boolean;
    /** Decimal string. Public requests accept "1", "2", or "4". Responses can also return other values set by Alpaca. */
    max_margin_multiplier?: string;
    /** The desired maximum options trading level. 0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles. */
    max_options_trading_level?: 0 | 1 | 2 | 3;
    /** If true, account becomes long-only mode. */
    no_shorting?: boolean;
    /** If set to true then Alpaca will accept orders for PTP symbols with no exception. Default is false. */
    ptp_no_exception_entry?: boolean;
    /** If true, new orders are blocked. */
    suspend_trade?: boolean;
    /** all or none. If none, emails for order fills are not sent. */
    trade_confirm_email?: "all" | "none";
  }) => Promise<AccountConfigurations>;

  /**
   * Returns timeseries data about equity and profit/loss (P/L) of the account in requested timespan.
   */
  getAccountPortfolioHistory: (input: {
    /** The total duration of history being requested defined as `number` + `unit`. Valid units are: `D`, `W`, `M`, `Y` and `A` (annum).  The tokens `intraday` and `all` are also accepted. - `intraday` returns history for the window according to `intraday_reporting` at `5Min` intervals. - `all` returns the entire history of the account at `1D` intervals.  The following restrictions apply: - MUST NOT be included if both `start` and `end` are provided. - Default value is `1M` when `start` or `end` is omitted. - "all" always returns `1D` intervals and ignores `timeframe`, `start`, `end`, and `cashflow_types`. - "intraday" returns `5Min` intervals from the most recent market or session open until now (the last 24 hours when `intraday_reporting=continuous`), and ignores `timeframe` and `cashflow_types`.  */
    period?: string;
    timeframe?: PortfolioHistoryTimeframe;
    /** For intraday resolutions (<1D) this specifies which timestamps to return data points for:  Allowed values are: - **market_hours**    Only timestamps for the core equity trading hours are returned (usually 9:30am to 4:00pm, trading days only).  - **extended_hours**    Returns timestamps for the whole session including extended hours (usually 4:00am to 8:00pm, trading days only).  - **continuous**    Returns price data points 24/7 (for off-session times too). To calculate the equity values we are using the following prices:    Between 4:00am and 10:00pm on trading days the valuation will be calculated based on the last trade (extended hours and normal hours respectively).    After 10:00pm, until the next session open the equities will be valued at their official closing price on the primary exchange.  */
    intraday_reporting?: "market_hours" | "extended_hours" | "continuous";
    /** The first timestamp of the timeseries.  Defaults to `end - period`.  When `timeframe=1D`, if `start` occurs any time on a trading day (including outside of market hours), `start` is set to the closing time of the current trading day. Otherwise, `start` is rolled forward to the closing time of the next available trading day.  When `timeframe != 1D`, one of the following rules is applied. - When `intraday_reporting=continuous`, `start` is rolled back to the nearest `timeframe` interval. - When both `start` and `end` are omitted, `start` is rolled back to the first market/session open that is encountered. - When `intraday_reporting != continuous` and `start` is a trading day:   - roll forward to the first market/session open if `start` is outside of market/session hours, or   - roll back to the nearest `timeframe` interval if `start` occurs during trading hours. - Roll forward to the next market/session open if `start` does not fall on a trading day.  `start` may be combined with `end` or `period`, but cannot be combined with both.  */
    start?: string;
    /** `pnl_reset` defines how we are calculating the baseline values for Profit And Loss (pnl) for queries with `timeframe` less than 1D (intraday queries).  The default behavior for intraday queries is that we reset the pnl value to the previous day's closing equity for each **trading** day.  In case of crypto (given its continuous nature), this might not be desired: specifying "no_reset" disables this behavior and all pnl values returned will be relative to the closing equity of the previous trading day.  For 1D resolution all PnL values are calculated relative to the `base_value`, we are not resetting the base value.  */
    pnl_reset?: "no_reset" | "per_day";
    /** The last timestamp of the timeseries.  Defaults to `start + period` when `start` is provided.  When `start` and `end` are omitted, or if `end` is AFTER the request time, `end` defaults to - The most recent session open timestamp if `intraday_reporting=extended_hours` - The most recent market open timestamp if `intraday_reporting=market_hours` - The current timestamp if `intraday_reporting=continuous`  `end` may be combined with `start` or `period`, but cannot be combined with both.  */
    end?: string;
    /** **Deprecation notice:** Superseded by `intraday_reporting`.  Replace: - `extended_hours=true` with `intraday_reporting=extended_hours` - `extended_hours=false` with `intraday_reporting=market_hours`   Since: 2026-01-15 Sunset: 2027-05-31  ---  Compute equity for extended market hours (e.g. 04:00-09:30 and 16:00-20:00 ET). Accepts `true` or `false`. Has no effect when the effective timeframe is `1D`. */
    extended_hours?: string;
    /** The cashflow activities to include in the report. One of 'ALL', 'NONE', or a comma-separated list of activity types. */
    cashflow_types?: string;
    /** **Deprecation notice:** Use `start` with an explicit UTC offset. To match `date_start=2026-03-16`, send New York midnight: `start=2026-03-16T00:00:00-04:00` (`-05:00` outside US daylight saving time). A bare date in `start` is parsed as midnight UTC instead.   Since: 2026-01-15 Sunset: 2027-05-31  ---  Legacy date-only start parameter, parsed as midnight in `America/New_York`. */
    date_start?: string;
    /** **Deprecation notice:** Use `end` with an explicit UTC offset. To match `date_end=2026-03-17`, send New York midnight: `end=2026-03-17T00:00:00-04:00` (`-05:00` outside US daylight saving time). A bare date in `end` is parsed as midnight UTC instead.   Since: 2026-01-15 Sunset: 2027-05-31  ---  Legacy date-only end parameter, parsed as midnight in `America/New_York`. */
    date_end?: string;
  }) => Promise<PortfolioHistory>;

  /**
   * The assets API serves as the master list of assets available for trade and data consumption from Alpaca. Assets are sorted by asset class, exchange and symbol.
   */
  getV2Assets: (input: {
    /** e.g. "active". By default, all statuses are included. */
    status?: string;
    /** Defaults to us_equity. */
    asset_class?: string;
    /** Optional comma-separated exchanges to filter `us_equity` and `us_index` assets by: AMEX, ARCA, BATS, NYSE, NASDAQ, NYSEARCA, OTC, TXSE, or INDEX. `INDEX` requires `asset_class=us_index`. Crypto and crypto perpetual assets are not filtered by exchange; set `asset_class` to exclude them. */
    exchange?: string;
    /** Comma separated values to query for more than one attribute. Assets which have any of the given attributes will be included.  Supported values: - `ptp_no_exception`: Asset is a Publicly Traded Partnership (PTP) without a qualified notice; non-U.S. customers may incur 10% withholding on gross proceeds as per IRS guidance, and are blocked from being purchased by default. - `ptp_with_exception`: Users can open positions in these PTPs without general restrictions. - `ipo`: Accepting limit orders only before the stock begins trading on the secondary market. - `has_options`: The underlying equity has listed options available on the platform. Note: if the equity had inactive/expired contracts in the past, this will still show up. - `options_late_close`: Indicates the underlying asset's options contracts close at 4:15pm ET instead of the standard 4:00pm ET. - `fractional_eh_enabled`: Indicates the asset accepts fractional orders during extended hours sessions (pre-market, post-market, and overnight if enabled). - `overnight_tradable`: Asset is eligible for overnight (24x5) trading in supported venues on the platform. - `overnight_halted`: Asset is eligible for overnight trading but is currently halted/blocked for overnight sessions due to risk, corporate action, compliance, or venue constraints. */
    attributes?: (AssetAttribute)[];
  }) => Promise<(Assets)[]>;

  /**
   * Get the asset model for a given symbol or asset_id. The symbol or asset_id should be passed in as a path parameter.  **Note**: For crypto, the symbol has to follow old symbology, e.g. BTCUSD.  **Note**: For coin pairs, the symbol should be separated by a slash (/), e.g. BTC/USDT. Since the slash is a special character in HTTP, use the URL encoded version instead, e.g. /v2/assets/BTC%2FUSDT
   */
  getV2AssetsSymbolOrAssetId: (input: {
    /** symbol or assetId. CUSIP is also accepted for US equities. */
    symbol_or_asset_id: string;
  }) => Promise<Assets>;

  /**
   * The calendar API serves the full list of market days from 1970 to 2029. It can also be queried by specifying a start and/or end time to narrow down the results. In addition to the dates, the response also contains the specific open and close times for the market days, taking into account early closures. 
   */
  legacyCalendar: (input: {
    /** The first date to retrieve data for (inclusive). */
    start?: string;
    /** The last date to retrieve data for (inclusive). */
    end?: string;
    /** Indicates what start and end mean. Default: TRADING. If TRADING is specified, returns a calendar whose trading date matches start, end. If SETTLEMENT is specified, returns the calendar whose settlement date matches start and end.  */
    date_type?: "TRADING" | "SETTLEMENT";
  }) => Promise<LegacyPublicCalendarResp>;

  /**
   * The clock API serves the current market timestamp, whether or not the market is currently open, as well as the times of the next market open and close. 
   */
  legacyClock: () => Promise<LegacyClock>;

  /**
   * This endpoint allows you to retrieve a list of option contracts based on various filtering criteria. By default only active contracts that expire before the upcoming weekend are returned. 
   */
  getOptionsContracts: (input: {
    /** Filter contracts by one or more underlying symbols. */
    underlying_symbols?: string;
    /** Include deliverables array in the response. */
    show_deliverables?: boolean;
    /** Filter contracts by status (active/inactive). By default only active contracts are returned. */
    status?: "active" | "inactive";
    /** Filter contracts by the exact expiration date (format: YYYY-MM-DD). */
    expiration_date?: string;
    /** Filter contracts with expiration date greater than or equal to the specified date. */
    expiration_date_gte?: string;
    /** Filter contracts with expiration date less than or equal to the specified date. By default this is set to the next weekend. */
    expiration_date_lte?: string;
    /** Filter contracts by the root symbol. */
    root_symbol?: string;
    type?: OptionContractType;
    style?: OptionContractStyle;
    /** Filter contracts with strike price greater than or equal to the specified value. */
    strike_price_gte?: number;
    /** Filter contracts with strike price less than or equal to the specified value. */
    strike_price_lte?: number;
    /** Used for pagination, this token retrieves the next page of results. It is obtained from the response of the preceding page when additional pages are available. */
    page_token?: string;
    /** The number of contracts to limit per page (default=100, max=10000). */
    limit?: number;
    /** The ppind (Penny Program Indicator) field indicates whether an option contract is eligible for penny price increments, with `true` meaning it is part of the Penny Program and `false` meaning it is not. */
    ppind?: boolean;
  }) => Promise<OptionContractsResponse>;

  /**
   * Get an option contract by symbol or contract ID. The symbol or id should be passed in as a path parameter.
   */
  getOptionContractSymbolOrId: (input: {
    /** symbol or contract ID */
    symbol_or_id: string;
  }) => Promise<OptionContract>;

  /**
   * Retrieves a list of orders for the account, filtered by the supplied query parameters.
   */
  getAllOrders: (input: {
    /** Order status to be queried. open, closed or all. Defaults to open. */
    status?: "open" | "closed" | "all";
    /** The maximum number of orders in response. Defaults to 50 and max is 500. */
    limit?: number;
    /** The response will include only ones submitted after this timestamp (exclusive.) */
    after?: string;
    /** The response will include only ones submitted until this timestamp (exclusive.) */
    until?: string;
    /** The chronological order of response based on the submission time. asc or desc. Defaults to desc. */
    direction?: "asc" | "desc";
    /** If true, the result will roll up multi-leg orders under the legs field of primary order. */
    nested?: boolean;
    /** A comma-separated list of symbols to filter by (ex. "AAPL,TSLA,MSFT"). A currency pair is required for crypto orders (ex. "BTCUSD,BCHUSD,LTCUSD,ETCUSD"). */
    symbols?: string;
    /** Filters down to orders that have a matching side field set. */
    side?: string;
    /** A comma-separated list of asset classes, the response will include only orders in the specified asset classes. By specifying `us_option` as the class, you can query option orders by underlying symbol using the symbols parameter. */
    asset_class?: ("us_equity" | "us_option" | "crypto" | "crypto_perp" | "treasury" | "event_contract" | "corporate" | "global_equity" | "us_index" | "us_equity_chain" | "ipo" | "all")[];
    /** Return orders submitted before the order with this ID (exclusive). Mutually exclusive with `after_order_id`. Do not combine with `after`/`until`.  */
    before_order_id?: string;
    /** Return orders submitted after the order with this ID (exclusive). Mutually exclusive with `before_order_id`. Do not combine with `after`/`until`.  */
    after_order_id?: string;
  }) => Promise<(Order)[]>;

  /**
   * Places a new order for the given account. An order request may be rejected if the account is not authorized for trading, or if the tradable balance is insufficient to fill the order.
   */
  postOrder: (input: {
    advanced_instructions?: AdvancedInstructions;
    /** A unique identifier for the order. Automatically generated if not sent. (<= 128 characters) */
    client_order_id?: string;
    event_outcome?: EventOutcome;
    /** Required when `time_in_force` is `gtd`. Must be in the future. Rejected for every other time in force. */
    expires_at?: string;
    /** (default) false. If true, order will be eligible for execution in the pre-market, after-hours, and overnight sessions. Only works with type `limit` and time_in_force set to either `day` or `gtc`. Event contracts do not support extended hours. */
    extended_hours?: boolean;
    /** list of order legs (<= 4) */
    legs?: (MLegOrderLeg)[];
    /** Required if type is `limit` or `stop_limit`. In case of `mleg`, the limit_price parameter is expressed with the following notation: - A positive value indicates a debit, representing a cost or payment to be made. - A negative value signifies a credit, reflecting an amount to be received. Event contract limit prices must be from 0.01 to 0.99. */
    limit_price?: string;
    /** dollar amount to trade. Cannot work with `qty`. Can only work for market order types and day for time in force. Event contract orders do not accept `notional`. */
    notional?: string;
    order_class?: OrderClass;
    position_intent?: PositionIntent;
    /** number of shares to trade. Can be fractionable for only market and day order types. Required for `mleg` order class, represents the number of units to trade of this strategy. Event contract orders require a whole number of contracts. */
    qty?: string;
    side?: OrderSide;
    /** Takes in string/number values for stop_price and limit_price */
    stop_loss?: { limit_price?: string; stop_price?: string };
    /** required if type is `stop` or `stop_limit` */
    stop_price?: string;
    /** symbol, asset ID, or currency pair to identify the asset to trade, required for all order classes except for `mleg`. */
    symbol?: string;
    /** Takes in a string/number value for limit_price */
    take_profit?: { limit_price?: string };
    time_in_force: TimeInForce;
    /** this or `trail_price` is required if type is `trailing_stop` */
    trail_percent?: string;
    /** this or `trail_percent` is required if type is `trailing_stop` */
    trail_price?: string;
    type: OrderType;
  }) => Promise<Order>;

  /**
   * Attempts to cancel all open orders. A response will be provided for each order that is attempted to be cancelled. If an order is no longer cancelable, the server will respond with status 500 and reject the request.
   */
  deleteAllOrders: () => Promise<(CanceledOrderResponse)[]>;

  /**
   * Retrieves a single order for the given order_id.
   */
  getOrderByOrderId: (input: {
    /** order id */
    order_id: string;
    /** If true, the result will roll up multi-leg orders under the legs field of primary order. */
    nested?: boolean;
  }) => Promise<Order>;

  /**
   * Replaces a single order with updated parameters. Each parameter overrides the corresponding attribute of the existing order. The other attributes remain the same as the existing order.  A success return code from a replaced order does NOT guarantee the existing open order has been replaced. If the existing open order is filled before the replacing (new) order reaches the execution venue, the replacing (new) order is rejected, and these events are sent in the trade_updates stream channel.  While an order is being replaced, buying power is reduced by the larger of the two orders that have been placed (the old order being replaced, and the newly placed order to replace it). If you are replacing a buy entry order with a higher limit price than the original order, the buying power is calculated based on the newly placed order. If you are replacing it with a lower limit price, the buying power is calculated based on the old order.  Note: Order cannot be replaced when the status is `accepted`, `pending_new`, `pending_cancel` or `pending_replace`.  Note: Notional orders for non-IPO asset classes cannot be replaced. Any attempt to modify a non-IPO notional order via this endpoint will be rejected; cancel it and submit a new one instead.  Note: IPO indications of interest (`asset_class: "ipo"`) **are** notional and **can** be replaced via this endpoint by providing a new `notional` value. `qty` and `notional` are mutually exclusive on a single replace request. 
   */
  patchOrderByOrderId: (input: {
    advanced_instructions?: AdvancedInstructions;
    /** A unique identifier for the new order. Automatically generated if not sent. (<= 128 characters) */
    client_order_id?: string;
    /** Required if original order's `type` field was `limit` or `stop_limit`. In case of `mleg`, the limit_price parameter is expressed with the following notation: - A positive value indicates a debit, representing a cost or payment to be made. - A negative value signifies a credit, reflecting an amount to be received. */
    limit_price?: string;
    /** New notional (dollar amount) for the order. Only valid for IPO indications of interest (`asset_class: "ipo"`); will be rejected for any other asset class. Mutually exclusive with `qty` on the same replace request. */
    notional?: string;
    /** number of shares to trade.  You can only patch full shares for now.  Qty of equity fractional orders are not allowed to change. Non-IPO notional orders cannot be replaced at all - no fields (qty, limit_price, stop_price, etc.) can be modified; cancel and resubmit instead. */
    qty?: string;
    /** required if original order type is limit or stop_limit */
    stop_price?: string;
    time_in_force?: TimeInForce;
    /** the new value of the trail_price or trail_percent value (works only for type="trailing_stop") */
    trail?: string;
    /** order id */
    order_id: string;
  }) => Promise<Order>;

  /**
   * Attempts to cancel an Open Order. If the order is no longer cancelable, the request will be rejected with status 422; otherwise accepted with return status 204.
   */
  deleteOrderByOrderId: (input: {
    /** order id */
    order_id: string;
  }) => Promise<undefined>;

  /**
   * Retrieves a single order specified by the client order ID.
   */
  getOrderByClientOrderId: (input: {
    /** The client-assigned order ID. */
    client_order_id: string;
  }) => Promise<Order>;

  /**
   * The positions API provides information about an account's current open positions. The response will include information such as cost basis, shares traded, and market value, which will be updated live as price information is updated. Once a position is closed, it will no longer be queryable through this API  Retrieves a list of the account's open positions
   */
  getAllOpenPositions: () => Promise<(Position)[]>;

  /**
   * Closes (liquidates) all of the account's open long and short positions. The 207 response contains one result per position: `body` is the closing Order when `status` is 200, otherwise the error describing why that position was not closed.
   */
  deleteAllOpenPositions: (input: {
    /** If true is specified, cancel all open orders before liquidating all positions. */
    cancel_orders?: boolean;
  }) => Promise<(PositionClosedResponse)[]>;

  /**
   * Retrieves the account's open position for the given symbol or assetId.
   */
  getOpenPosition: (input: {
    /** symbol or assetId */
    symbol_or_asset_id: string;
  }) => Promise<Position>;

  /**
   * Closes (liquidates) the account's open position for the given symbol. Works for both long and short positions.
   */
  deleteOpenPosition: (input: {
    /** symbol or assetId */
    symbol_or_asset_id: string;
    /** the number of shares to liquidate. Can accept up to 9 decimal points. Cannot work with percentage */
    qty?: number;
    /** percentage of position to liquidate. Must be between 0 and 100. Would only sell fractional if position is originally fractional. Can accept up to 9 decimal points. Cannot work with qty */
    percentage?: number;
  }) => Promise<Order>;

  /**
   * This endpoint enables users to submit a do-not-exercise (DNE) instruction for a held option contract, preventing automatic exercise at expiry. By default, Alpaca will automatically exercise in-the-money (ITM) contracts at expiry. This endpoint allows users to override that behavior. To override this behavior and submit an exercise instruction, please contact our support team.
   */
  optionDoNotExercise: (input: {
    /** Option contract symbol or ID. */
    symbol_or_contract_id: string;
  }) => Promise<undefined>;

  /**
   * This endpoint enables users to exercise a held option contract, converting it into the underlying asset based on the specified terms. All available held shares of this option contract will be exercised. By default, Alpaca will automatically exercise in-the-money (ITM) contracts at expiry. Exercise requests will be processed immediately once received. Exercise requests submitted between market close and midnight will be rejected to avoid any confusion about when the exercise will settle. To cancel an exercise request or to submit a Do-not-exercise (DNE) instruction, you can use the do-not-exercise endpoint or contact our support team.
   */
  optionExercise: (input: {
    /** Option contract symbol or ID. */
    symbol_or_contract_id: string;
  }) => Promise<undefined>;

  /**
   * This endpoint is used by an Authorized Participant to request the minting of a tokenized asset.  **Idempotency**: When the `Idempotency-Key` header is supplied, this endpoint is idempotent. Multiple requests with the same key and identical request body will create only one mint request. A subsequent request returns the previously created request with the same response (no duplicate is created). If the same key is used with a different request body, the API returns `422 Unprocessable Entity`.  **Recommended for production**: Always supply `Idempotency-Key` when requesting a mint. This allows safe retries on timeouts, network errors, or 5xx responses without risking duplicate requests. Use a client-generated unique value (e.g. UUID).
   */
  postTokenizationMint: (input: {
    /** Optional label of your choosing for this mint request. It is returned on the mint response and on the tokenization request, and you can retrieve the request by it with the Get Tokenization Request by `client_request_id` endpoint. If multiple requests within the same account share the same `client_request_id`, the endpoint returns the most recent matching request. To prevent duplicate processing, use the `Idempotency-Key` header.  Must be at most 128 printable ASCII characters with no leading or trailing whitespace. */
    client_request_id?: string;
    issuer: TokenizationIssuer;
    network: TokenizationNetwork;
    /** The underlying quantity to convert into the tokenized asset. It can be fractional. */
    qty: string;
    /** The underlying asset symbol */
    underlying_symbol: string;
    /** The wallet address to receive the tokenized asset */
    wallet_address: string;
    /** Optional client-generated key for safe retries and duplicate request detection. This endpoint currently accepts keys up to 128 characters. Alpaca is moving toward a 36-character maximum; new implementations should generate a unique UUIDv7 or UUIDv4 value (36 characters including hyphens) for each logical operation. Do not reuse a key across operations.  */
    "Idempotency-Key"?: string;
  }, options?: { headers?: { "Idempotency-Key"?: string } }) => Promise<TokenizationMintResponse>;

  /**
   * Authorized Participants can list mint and redeem requests on the Instant Tokenization Network (ITN).  Results are ordered by `created_at` descending (newest first), then by `tokenization_request_id` descending for ties. To retrieve older requests, use `before`. Both `after` and `before` exclude the specified timestamp. If a response reaches the limit, use smaller overlapping time windows and deduplicate by `tokenization_request_id`.
   */
  getTokenizationRequests: (input: {
    type?: TokenizationRequestType;
    status?: TokenizationRequestStatus;
    /** Underlying symbol of the tokenization requests to be queried */
    underlying_symbol?: string;
    issuer?: TokenizationIssuer;
    network?: TokenizationNetwork;
    /** The response will include only requests created after this timestamp (exclusive) */
    after?: string;
    /** The response will include only requests created before this timestamp (exclusive) */
    before?: string;
    /** Maximum number of matching requests to return. Defaults to 50. */
    limit?: number;
  }) => Promise<(TokenizationRequest)[]>;

  /**
   * An Authorized Participant can use this endpoint to retrieve a single tokenization request, mint or redeem, by its `tokenization_request_id`.
   */
  getTokenizationRequest: (input: {
    /** Unique identifier of the tokenization request, as returned by the mint endpoint or the list-requests endpoint. */
    tokenization_request_id: string;
  }) => Promise<TokenizationRequest>;

  /**
   * An Authorized Participant can use this endpoint to retrieve a single mint tokenization request by their own `client_request_id` -- the AP-supplied label originally passed on the mint request. If the AP has reused a `client_request_id` across multiple requests, the most recently created request is returned.
   */
  getTokenizationRequestByClientRequestId: (input: {
    /** AP-supplied request identifier originally passed on the mint request, echoed back on the tokenization-request response. */
    client_request_id: string;
  }) => Promise<TokenizationRequest>;

  /**
   * Lists wallets for the account given in the path parameter. If an asset is specified and no wallet for the account and asset pair exists one will be created. If no asset is specified only existing wallets will be listed for the account. An account may have at most one wallet per asset.
   */
  listCryptoFundingWallets: (input: {
    /** Filter by crypto asset symbol, e.g. BTC, ETH, USDT. If specified and no wallet exists, one will be created. */
    asset?: string;
    chain?: CryptoChain;
    /** **Deprecation notice:** Use `chain` instead.  Since: 2026-11-02 Sunset: 2027-02-02  ---  Deprecated. Use chain instead. Optional network identifier which is used to request wallets for a specific network when asset is a multi-chain crypto asset. When both 'chain' and 'network' are specified, 'chain' will take precedence and 'network' will be ignored. If 'chain' and 'network' are not specified, the default 'network' (ethereum) will be used. */
    network?: "ethereum" | "solana";
  }) => Promise<CryptoWallet>;

  /**
   * Returns the estimated on-chain network (gas) fee for a proposed crypto withdrawal at current chain conditions. Pass the `asset`, `from_address`, `to_address`, and `amount` you intend to send; the response reports the network fee that would be charged for the corresponding transaction.
   */
  getCryptoTransferEstimate: (input: {
    /** The asset for the proposed transaction */
    asset?: string;
    /** The originating address of the proposed transaction */
    from_address?: string;
    /** The destination address of the proposed transaction */
    to_address?: string;
    /** The amount, denoted in the specified asset, of the proposed transaction */
    amount?: string;
  }) => Promise<WalletFeeEstimateResponse>;

  /**
   * Returns an array of all transfers associated with the given account across all wallets.
   */
  listCryptoFundingTransfers: () => Promise<CryptoTransfer>;

  /**
   * Returns a specific wallet transfer by passing into the query the transfer_id.
   */
  getCryptoFundingTransfer: (input: {
    /** The crypto transfer to retrieve */
    transfer_id: string;
  }) => Promise<CryptoTransfer>;

  /**
   * Search for Virtual Asset Service Providers, or crypto exchanges, on Notabene's network. This endpoint can be used to find the VASP DID for your beneficiary's exchange when submitting travel rule information for your whitelisted wallets. Use the `q` parameter to search for exchanges.
   */
  searchVasPs: (input: {
    /** General search query string. */
    q?: string;
    /** Filter by VASP email domain. */
    emailDomain?: string;
    /** Filter by Chainalysis-specific VASP name. */
    chainalysisName?: string;
    /** Specify which fields to return (comma-separated). */
    fields?: string;
    /** The zero-based page number to retrieve. */
    page?: number;
    /** Number of items per page. */
    per_page?: number;
    /** Field-based sort expression, such as name:ASC. Multiple expressions may be comma-separated. Defaults to name:ASC. */
    order?: string;
    /** Whether to include child/subsidiary entities. */
    includeSubsidiaryVASPs?: boolean;
  }) => Promise<SearchVasPsResponse>;

  /**
   * Returns the list of whitelisted withdrawal addresses for your account.
   */
  listWhitelistedAddress: () => Promise<WhitelistedAddress>;

  /**
   * Submits a new whitelisted withdrawal address for your account. The chain is derived from the supplied asset symbol and address, and the same address cannot be whitelisted twice on the same chain.  Where travel rule reporting applies to your account, supply travel rule information for the destination wallet. Use the `Search VASPs` endpoint to find the VASP DID for the destination exchange. For a self-hosted wallet, set `beneficiary_is_self_hosted` to true. If the exchange is not in the directory, provide its information in `beneficiary_manual_entry`.  Note that whitelisted addresses must wait at least 24 hours before they can be used as a withdrawal destination.
   */
  createWhitelistedAddress: (input: {
    /** The address to be whitelisted */
    address?: string;
    /** Symbol of underlying asset for the whitelisted address */
    asset?: string;
    chain?: CryptoChain;
    travel_rule_info?: TravelRuleInfo;
  }) => Promise<WhitelistedAddress>;

  /**
   * Deletes a whitelisted withdrawal address by ID. Subsequent withdrawals targeting the deleted address will be rejected.
   */
  deleteWhitelistedAddress: (input: {
    /** The whitelisted address to delete */
    whitelisted_address_id: string;
  }) => Promise<undefined>;

  /**
   * You are required to supply travel rule information for the crypto wallets you're withdrawing to.  It is preferred that you use the `Search VASPs` endpoint to find the VASP DID for the exchange you are withdrawing to, otherwise, if it's a self-hosted wallet, please set `beneficiary_is_self_hosted` to true.  If the exchange cannot be found in our directory, please supply the information manually using the `beneficiary_manual_entry` object.
   */
  updateWhitelistedAddressTravelRuleInfo: (input: {
    travel_rule_info: TravelRuleInfo;
    /** The whitelisted address update travel rule information for */
    whitelisted_address_id: string;
  }) => Promise<undefined>;

  /**
   * Returns the list of watchlists registered under the account.
   */
  getWatchlists: () => Promise<(WatchlistWithoutAsset)[]>;

  /**
   * Create a new watchlist with initial set of assets.
   */
  postWatchlist: (input: {
    /** The watchlist name. */
    name: string;
    /** List of asset symbols to include in the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.  */
    symbols?: (string)[];
  }) => Promise<Watchlist>;

  /**
   * Returns a watchlist identified by the ID.
   */
  getWatchlistById: (input: {
    /** watchlist id */
    watchlist_id: string;
  }) => Promise<Watchlist>;

  /**
   * Append an asset for the symbol to the end of watchlist asset list
   */
  addAssetToWatchlist: (input: {
    /** the symbol name to add to the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.  */
    symbol?: string;
    /** watchlist id */
    watchlist_id: string;
  }) => Promise<Watchlist>;

  /**
   * Update the name and/or content of watchlist
   */
  updateWatchlistById: (input: {
    body?: UpdateWatchlistRequest;
    /** watchlist id */
    watchlist_id: string;
  }) => Promise<Watchlist>;

  /**
   * Delete a watchlist. This is a permanent deletion.
   */
  deleteWatchlistById: (input: {
    /** watchlist id */
    watchlist_id: string;
  }) => Promise<undefined>;

  /**
   * Delete one entry for an asset by symbol name
   */
  removeAssetFromWatchlist: (input: {
    /** Watchlist ID */
    watchlist_id: string;
    /** symbol name to remove from the watchlist content. For an option contract, use its OCC symbol, contract ID or name. */
    symbol: string;
  }) => Promise<Watchlist>;

  /**
   * You can also call GET, PUT, POST and DELETE with watchlist name with another endpoint /v2/watchlists:by_name and query parameter name=<watchlist_name>, instead of /v2/watchlists/{watchlist_id} endpoints  Returns a watchlist by name
   */
  getWatchlistByName: (input: {
    /** name of the watchlist */
    name: string;
  }) => Promise<Watchlist>;

  /**
   * Append an asset for the symbol to the end of watchlist asset list
   */
  addAssetToWatchlistByName: (input: {
    /** the symbol name to add to the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.  */
    symbol?: string;
    /** name of the watchlist */
    name: string;
  }) => Promise<Watchlist>;

  /**
   * Update the name and/or content of watchlist
   */
  updateWatchlistByName: (input: {
    body?: UpdateWatchlistRequest;
    /** name of the watchlist */
    name: string;
  }) => Promise<Watchlist>;

  /**
   * Delete a watchlist. This is a permanent deletion.
   */
  deleteWatchlistByName: (input: {
    /** name of the watchlist */
    name: string;
  }) => Promise<undefined>;

  /**
   * This endpoint returns the market calendar.
   */
  calendar: (input: {
    market: Market;
    /** The first date to retrieve data for (inclusive). Default: today.  */
    start?: string;
    /** The last date to retrieve data for (inclusive). Default: one week from the start date.  */
    end?: string;
    /** Timezone of the times. Default: the timezone of the market.  */
    timezone?: "UTC";
  }) => Promise<PublicCalendarResp>;

  /**
   * This API serves information about multiple markets: the current time, if it's a market day, the current phase of the market, etc. 
   */
  clock: (input: {
    /** Comma-separated list of markets. Available market codes by region:  **United States** - `BMO`: Bank of Montreal. US banking calendar (US operations). - `BNYM`: The Bank of New York Mellon. US banking calendar. - `BOATS`: Blue Ocean Alternative Trading System. US overnight trading. - `BOSS`: Bruce ATS. US overnight and weekend trading. - `BRUCE`: Bruce ATS. US overnight and weekend trading. - `IEX`: Investors Exchange. US equities. - `IEXG`: Investors Exchange. US equities. - `NASDAQ`: National Association of Securities Dealers Automated Quotations. US equities. - `NYSE`: New York Stock Exchange. US equities. - `OCEA`: BlueOcean ATS. US overnight trading. - `OPRA`: Options Price Reporting Authority. US options. - `OTC`: Over-The-Counter. US OTC equities. - `OTCM`: OTC Markets. US OTC equities. - `SIFMA`: Securities Industry and Financial Markets Association. US bonds. - `XNAS`: NASDAQ. US equities. - `XNYS`: New York Stock Exchange. US equities.  **Europe** - `CEUX`: Cboe CEUX Europe. European equities (Cboe Netherlands). - `CHIX`: Cboe CHIX Europe. European equities (Cboe UK). - `ISE`: Euronext Dublin. Irish equities. - `LSE`: London Stock Exchange. UK equities. - `MTA`: Euronext Milan. Italian equities. - `MTAA`: Euronext Milan. Italian equities (segment MIC of `XMIL`). - `XAMS`: Euronext Amsterdam. Dutch equities. - `XATH`: Euronext Athens. Greek equities. - `XBRU`: Euronext Brussels. Belgian equities. - `XBUL`: Bulgarian Stock Exchange. Bulgarian equities. - `XCSE`: Nasdaq Copenhagen. Danish equities. - `XDUB`: Euronext Dublin. Irish equities. - `XETR`: Frankfurt Stock Exchange. German equities. - `XETRA`: Frankfurt Stock Exchange. German equities. - `XHEL`: Nasdaq Helsinki. Finnish equities. - `XLIS`: Euronext Lisbon. Portuguese equities. - `XLIT`: Nasdaq Vilnius. Lithuanian equities. - `XLJU`: Ljubljana Stock Exchange. Slovenian equities. - `XLON`: London Stock Exchange. UK equities. - `XLUX`: Luxembourg Stock Exchange. Luxembourg equities. - `XMAD`: Bolsa de Madrid (BME). Spanish equities. - `XMAL`: Malta Stock Exchange. Maltese equities. - `XMIL`: Borsa Italiana. Italian equities (operating MIC, same calendar as `MTAA`). - `XOSL`: Oslo Børs. Norwegian equities. - `XPAR`: Euronext Paris. French equities. - `XRIS`: Nasdaq Riga. Latvian equities. - `XSTO`: Nasdaq Stockholm. Swedish equities. - `XTAL`: Nasdaq Tallinn. Estonian equities. - `XWBO`: Wiener Börse. Austrian equities.  **Asia & Middle East** - `HKEX`: Hong Kong Stock Exchange. Hong Kong equities. - `JPX`: Japan Exchange Group. Japanese equities. - `KRX`: Korea Exchange. South Korean equities. - `TADAWUL`: Saudi Stock Exchange. Saudi equities. - `XADS`: Abu Dhabi Securities Exchange. UAE equities. - `XDFM`: Dubai Financial Market. UAE equities. - `XHKG`: Hong Kong Stock Exchange. Hong Kong equities. - `XKRX`: Korea Exchange. South Korean equities. - `XSAU`: Saudi Stock Exchange. Saudi equities. - `XTKS`: Japan Exchange Group. Japanese equities.  **Global** - `FX`: Foreign exchange. 24/5 interbank FX (Sun 17:00 - Fri 17:00 New York).  */
    markets?: string;
    /** Instead of the current time, use this time for the clock. */
    time?: string;
  }) => Promise<ClockResp>;
};

export * from "./schemas.js";
