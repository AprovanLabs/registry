/** Automated customer account transfer service (cash) */
export type AcatcActivityV2 = CommonNtaActivityV2 & CommonAcatActivityV2;

/** Automated customer account transfer service (stock) */
export type AcatsActivityV2 = CommonNtaActivityV2 & CommonAcatActivityV2 & { symbol: string };

/** The account API serves important information related to an account, including account status, funds available for trade, funds available for withdrawal, and various flags relevant to an account's ability to trade. An account maybe be blocked for just for trades (trades_blocked flag) or for both trades and transfers (account_blocked flag) if Alpaca identifies the account to engaging in any suspicious activity. Please note that cryptocurrencies are not eligible assets to be used as collateral for margin accounts and will require the asset be traded using cash only. */
export type Account = {
  /** If true, the account activity by user is prohibited. */
  account_blocked?: boolean;
  /** Account number. */
  account_number?: string | null;
  /** The fees collected. */
  accrued_fees?: string;
  /** The date of the snapshot for `last_*` fields */
  balance_asof?: string;
  /** Current available $ buying power; If multiplier = 4, this is your daytrade buying power which is calculated as (last_equity - (last) maintenance_margin) * 4; If multiplier = 2, buying_power = max(equity - initial_margin,0) * 2; If multiplier = 1, buying_power = cash */
  buying_power?: string;
  /** Cash Balance  */
  cash?: string;
  /** Timestamp this account was created at  */
  created_at?: string;
  crypto_status?: AccountStatus;
  /** USD  */
  currency?: string;
  /** Cash + long_market_value + short_market_value */
  equity?: string;
  /** Account Id.  */
  id: string;
  /** Reg T initial margin requirement (continuously updated value) */
  initial_margin?: string;
  /** The intraday adjustment by non_trade_activities such as fund deposit/withdraw.  */
  intraday_adjustments?: string;
  /** Equity as of previous trading day at 16:00:00 ET */
  last_equity?: string;
  /** Your maintenance margin requirement on the previous trading day */
  last_maintenance_margin?: string;
  /** Real-time MtM value of all long positions held in the account  */
  long_market_value?: string;
  /** Maintenance margin requirement (continuously updated value) */
  maintenance_margin?: string;
  /** Buying power multiplier that represents account margin classification; valid values 1 (standard limited margin account with 1x buying power), 2 (reg T margin account with 2x intraday and overnight buying power; this is the default for all non-PDT accounts with $2,000 or more equity), 4 (PDT account with 4x intraday buying power and 2x reg T overnight buying power). Returned as a decimal string; other decimal values set by Alpaca may also be returned. */
  multiplier?: string;
  /** Current available non-margin dollar buying power */
  non_marginable_buying_power?: string;
  /** The options trading level that was approved for this account. 0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.  */
  options_approved_level?: 0 | 1 | 2 | 3;
  /** Your buying power for options trading  */
  options_buying_power?: string;
  /** The effective options trading level of the account. This is the minimum between account options_approved_level and account configurations max_options_trading_level. 0=disabled, 1=Covered Call/Cash-Secured Put, 2=Long Call/Put, 3=Spreads/Straddles.  */
  options_trading_level?: 0 | 1 | 2 | 3;
  /** Pending regulatory fees for the account.  */
  pending_reg_taf_fees?: string;
  /** Cash pending transfer in. */
  pending_transfer_in?: string;
  /** Cash pending transfer out. */
  pending_transfer_out?: string;
  /** Total value of cash + holding positions (This field is deprecated. It is equivalent to the equity field.) */
  portfolio_value?: string;
  /** Your buying power under Regulation T (your excess equity - equity minus margin value - times your margin multiplier)  */
  regt_buying_power?: string;
  /** Real-time MtM value of all short positions held in the account */
  short_market_value?: string;
  /** Flag to denote whether or not the account is permitted to short */
  shorting_enabled?: boolean;
  /** Value of special memorandum account (will be used at a later date to provide additional buying_power) */
  sma?: string;
  status: AccountStatus;
  /** User setting. If true, the account is not allowed to place orders. */
  trade_suspended_by_user?: boolean;
  /** If true, the account is not allowed to place orders.  */
  trading_blocked?: boolean;
  /** If true, the account is not allowed to request money transfers. */
  transfers_blocked?: boolean;
};

/** The account configuration API provides custom configurations about your trading account settings. These configurations control various allow you to modify settings to suit your trading needs. */
export type AccountConfigurations = {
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
};

/** An enum representing the various possible account status values.  Most likely, the account status is ACTIVE unless there is any problem. The account status may get in ACCOUNT_UPDATED when personal information is being updated from the dashboard, in which case you may not be allowed trading for a short period of time until the change is approved.  - ONBOARDING   The account is onboarding. - SUBMISSION_FAILED   The account application submission failed for some reason. - SUBMITTED   The account application has been submitted for review. - ACCOUNT_UPDATED   The account information is being updated. - APPROVAL_PENDING   The final account approval is pending. - ACTIVE   The account is active for trading. - REJECTED   The account application has been rejected. */
export type AccountStatus = "INACTIVE" | "PAPER_ONLY" | "ONBOARDING" | "SUBMISSION_FAILED" | "SUBMITTED" | "ACCOUNT_UPDATED" | "APPROVAL_PENDING" | "ACTIVE" | "REJECTED" | "ACCOUNT_CLOSED" | "APPROVED" | "ACCOUNT_CLOSED_PENDING" | "ACTION_REQUIRED" | "LIMITED";

/** Represents an account activity, sent over the Event Streaming API. */
export type ActivityEventV2 = ActivityEventV2CommonFields & { details: ActivityV2DetailTrd | ActivityV2DetailNta };

/** Instrument for `qty`. For options, the contract. Omitted when `qty` is missing or zero, when no identifier is known, and on activities recorded before this field was introduced. */
export type ActivityEventV2Asset = {
  /** CUSIP. Only present for US assets when permitted by licensing. */
  cusip?: string;
  /** Asset ID. For options, the contract ID. Only present when `activity_type` is `TRD`. */
  id?: string;
  /** ISIN. Only present when `activity_type` is `TRD`, and when permitted by licensing. */
  isin?: string;
  /** Symbol. For options, the contract symbol. */
  symbol?: string;
};

/** Represents the common fields for all Activity V2 Events */
export type ActivityEventV2CommonFields = {
  /** Sub category for activity type, if any. For `FEE` activities, `ACATSOUT` marks the fee for an ACATS transfer out of the account and `DTCCOUT` the fee for a DTC transfer out. Older transfer fees can have no `activity_subtype`, and a fee booked manually can carry a sub-type that does not match its transfer. */
  activity_subtype?: string;
  /** The type of the activity, which can be trade or any of the non trade activities */
  activity_type: string;
  asset?: ActivityEventV2Asset;
  /** Timestamp of event */
  at: string;
  /** Currency code in ISO format */
  currency: string;
  /** Lexically sortable, monotonically increasing character string */
  event_id: string;
  /** Execution time for the activity event */
  executed_at: string;
  /** The net amount of money (positive or negative) associated with the activity */
  net_amount?: string;
  /** Previous ID is presented if this activity corrects or cancels a previous trade or non trade activity. It contains execution_id or trns_id respectively */
  previous_id?: string;
  /** The price of the security involved with the activity */
  price?: string;
  /** The quantity of the security involved with the activity */
  qty?: string;
  /** The unique identifier for the activity. For trades, the execution_id is used, for other activities the trns_id is used. */
  ref_id: string;
  /** Date when the activity settled */
  settle_date: string;
  /** Status of the activity */
  status: string;
  /** Currency conversion fee in basis points charged to the customer on a trade activity. Sent when the order has a fee, including zero. Omitted on other activities. */
  swap_fee_bps?: string;
  /** Exchange rate from the execution on a trade activity. Sent when the execution has a rate, including zero. Omitted on other activities. */
  swap_rate?: string;
};

/** Represents a more specific classification to the `activity_type`. This field is optional and may not always be populated, depending on the activity type and the available data. Each `activity_type` has a set of valid `activity_sub_type` values.  This field is a free-form string rather than a closed enum: sub-type codes originate from several upstream clearing, corporate-action, and international-fee systems, and new codes can appear without a corresponding API change. The mapping below documents the sub-types known at the time of writing; it is not guaranteed to be exhaustive.  Full mapping of `activity_type` to `activity_sub_type`:  - **CGD**: Capital Gains Distribution activity sub-types:   - **LTCG**: Long-Term Capital Gain   - **STCG**: Short-Term Capital Gain  - **DIV**: Dividend activity sub-types:   - **CDIV**: Cash Dividend   - **ROC**: Return of Capital   - **SDIV**: Stock Dividend   - **SPD**: Substitute Payment In Lieu Of Dividend  - **FEE**: Fee-related activity sub-types:   - **REG**: Regulatory Fee   - **TAF**: Trading Activity Fee   - **LCT**: Local Currency Trading Fee   - **ORF**: Options Regulatory Fee   - **OCC**: Options Clearing Corporation Fee   - **NRC**: Non-Retail Commission Fee   - **NRV**: Non-Retail Venue Fee   - **COM**: Commission   - **CAT**: Consolidated Audit Trail Fee   - **ICF**: Index Contract Fee   - **EPI**: Exchange Proprietary Fee   - **ACATSOUT**: ACATS Transfer Out Fee   - **DTCCOUT**: DTC Transfer Out Fee    Older transfer fees can have no sub-type, and a fee booked manually   can carry a transfer sub-type that does not match its transfer.  - **INT**: Interest-related activity sub-types:   - **MGN**: Margin Interest   - **CDT**: Credit Interest   - **SWP**: Sweep Interest   - **QII**: Qualified Interest   - **FI**: Fixed Income Interest (coupon or accrued)  - **MA**: Merger and Acquisition activity sub-types:   - **CMA**: Cash Merger   - **SMA**: Stock Merger   - **SCMA**: Stock & Cash Merger  - **NC**: Name Change activity sub types   - **SNC**: Symbol Name Change   - **CNC**: CUSIP Name Change   - **SCNC**: Symbol & CUSIP Name Change  - **OPCA**: Option Corporate Action activity sub-types:   - **DIV.CDIV**: Cash Dividend   - **DIV.ROC**: Return of Capital   - **DIV.SDIV**: Stock Dividend   - **MA.CMA**: Cash Merger   - **MA.SMA**: Stock Merger   - **MA.SCMA**: Stock & Cash Merger   - **NC.CNC**: CUSIP Name Change   - **NC.SNC**: Symbol Name Change   - **NC.SCNC**: Symbol & CUSIP Name Change   - **SPIN**: Spin-off   - **SPLIT.FSPLIT**: Forward Stock Split   - **SPLIT.RSPLIT**: Reverse Stock Split   - **SPLIT.USPLIT**: Unit Split  - **REO**: Reorganization activity sub-types   - **REOS**: Stock only (1 or more stock legs)   - **REOC**: Cash only (1 cash leg)   - **REOSC**: Stock and cash  - **REORG**: Activity sub-types:   - **WRM**: Worthless Removal  - **SPLIT**: Stock Split activity sub-types:   - **FSPLIT**: Forward Stock Split   - **RSPLIT**: Reverse Stock Split   - **USPLIT**: Unit Split  - **VOF**: Voluntary Offering activity sub-types:   - **VTND**: Tender Offer   - **VWRT**: Warrant Exercise   - **VRGT**: Rights Offer   - **VEXH**: Exchange Offer  - **WH**: Withholding activity sub-types:   - **SWH**: State Withholding   - **FWH**: Federal Withholding   - **SLWH**: Sales Withholding */
export type ActivitySubType = string;

/** Entry type returned on an activity. The listing returns the stored entry type. It omits ECJL, crypto-deposit JNLC, and SWP.  TRANS and MISC are filter aliases. They are not returned as activity_type. This is the known set. A new clearing code can appear without an API change.  Trade activities always have the type FILL.  - FILL   Order fills (both partial and full fills)  - ACATC   ACATS IN/OUT (Cash)  - ACATS   ACATS IN/OUT (Securities)  - ALLOC   Allocation  - CFEE   Crypto fee  - CGD   Capital gains distribution  - CIL   Cash in lieu of stock  - CORR   Correction  - CSD   Cash deposit (+), including returned withdrawals  - CSR   Cash receipt (-)  - CSW   Cash withdrawal (-), including returned deposits  - DIV   Dividends  - DIVCGL   Dividend (capital gains long term)  - DIVCGS   Dividend (capital gains short term)  - DIVFEE   Dividend fee  - DIVFT   Dividend adjusted (Foreign Tax Withheld)  - DIVNRA   Dividend adjusted (NRA Withheld)  - DIVROC   Dividend return of capital  - DIVTW   Dividend adjusted (Tefra Withheld)  - DIVTXEX   Dividend (tax exempt)  - DIVWH   Dividend withholding  - DTCS   DTC security settlement  - DVF   DVP flip  - ECEXP   Event contract expiration  - EXTRD   External trade  - FEE   Fee denominated in USD. See `activity_sub_type` for the specific fee.  - FIMAT   Fixed income maturity  - FXCNV   FX conversion  - FXTRD   FX trade  - INT   Interest (credit/margin)  - INTNRA   Interest adjusted (NRA Withheld)  - INTTW   Interest adjusted (Tefra Withheld)  - INVPNL   Inventory profit and loss  - JNL   Journal entry  - JNLC   Journal entry (cash)  - JNLS   Journal entry (stock)  - MA   Merger/Acquisition  - MEM   Memopost  - NC   Name change  - OPASN   Option assignment  - OPCA   Option corporate action  - OPCSH   Option cash deliverable for non-standard contracts  - OPEXC   Option exercise  - OPEXP   Option expiration  - OPTRD   Option trade  - PTC   Pass Thru Charge  - PTR   Pass Thru Rebate  - REO   Reorganization  - REORG   Worthless removal CA  - SC   Symbol change  - SEG   Segregation  - SPIN   Stock spinoff  - SPLIT   Stock split  - SSO   Former stock spin-off code. Current spin-offs use `SPIN`.  - SSP   Former stock split code. Current splits use `SPLIT`.  - SUB   Subscription  - VOF   Voluntary offering (tender, warrant, rights, or exchange offers)  - WH   Withholding  - FOPT   Free of Payment Transfers  - OCT   On chain transactions (blockchain deposits/withdrawals) */
export type ActivityType = "FILL" | "ACATC" | "ACATS" | "ALLOC" | "CFEE" | "CGD" | "CIL" | "CORR" | "CSD" | "CSR" | "CSW" | "DIV" | "DIVCGL" | "DIVCGS" | "DIVFEE" | "DIVFT" | "DIVNRA" | "DIVROC" | "DIVTW" | "DIVTXEX" | "DIVWH" | "DTCS" | "DVF" | "ECEXP" | "EXTRD" | "FEE" | "FIMAT" | "FXCNV" | "FXTRD" | "INT" | "INTNRA" | "INTTW" | "INVPNL" | "JNL" | "JNLC" | "JNLS" | "MA" | "MEM" | "NC" | "OPASN" | "OPCA" | "OPCSH" | "OPEXC" | "OPEXP" | "OPTRD" | "PTC" | "PTR" | "REO" | "REORG" | "SC" | "SEG" | "SPIN" | "SPLIT" | "SSO" | "SSP" | "SUB" | "VOF" | "WH" | "FOPT" | "OCT";

/** Activity type used to filter results. These are the values the backend accepts.  `TRANS` and `MISC` are aliases. A response uses the expanded entry type, not the alias.  `SWP` is accepted and then omitted from public results.  - TRANS   Cash transactions (CSD, CSR, and CSW). Filter value only; not returned as an activity type.  - MISC   A fixed group of less common activity types, such as ACATC, INT, and JNLC. FEE, CFEE, DIV, SPLIT, SPIN, OPCA, VOF, WH, OCT, and a few others are not included, so filter by those types directly. Filter value only; not returned as an activity type. */
export type ActivityTypeFilter = "ACATC" | "ACATS" | "ALLOC" | "CFEE" | "CGD" | "CIL" | "CSD" | "CSR" | "CSW" | "DIV" | "DIVCGL" | "DIVCGS" | "DIVFEE" | "DIVFT" | "DIVNRA" | "DIVROC" | "DIVTW" | "DIVTXEX" | "DIVWH" | "DVF" | "ECEXP" | "EXTRD" | "FEE" | "FIMAT" | "FXCNV" | "FXTRD" | "INT" | "INTNRA" | "INTTW" | "INVPNL" | "JNL" | "JNLC" | "JNLS" | "MA" | "MEM" | "NC" | "OCT" | "OPASN" | "OPCA" | "OPCSH" | "OPEXC" | "OPEXP" | "OPTRD" | "PTC" | "PTR" | "REO" | "REORG" | "SC" | "SPIN" | "SPLIT" | "SUB" | "SWP" | "TRD" | "VOF" | "WH" | "FOPT" | "FILL" | "MISC" | "TRANS";

export type ActivityV2DetailNta = DivspdActivityV2 | CdivActivityV2 | SdivActivityV2 | CgdActivityV2 | ForwardSplitActivityV2 | ReverseSplitActivityV2 | UnitSplitActivityV2 | SpinoffActivityV2 | MaActivityV2 | NcActivityV2 | FixedIncomeRedemptionActivityV2 | FixedIncomeInterestActivityV2 | ReoActivityV2 | RightsDistributionActivityV2 | RightsSubscriptionElectionActivityV2 | TenderOfferActivityV2 | ExchangeOfferActivityV2 | WarrantExerciseElectionActivityV2 | WrmActivityV2 | OpcaCdivActivityV2 | OpcaSdivActivityV2 | OpcaMaActivityV2 | OpcaNcActivityV2 | OpcaSpinActivityV2 | OpcaFsplitActivityV2 | OpcaUsplitActivityV2 | OpcaRsplitActivityV2 | OpcaCgdActivityV2 | OpasnActivityV2 | OpexcActivityV2 | OpexpActivityV2 | OptrdActivityV2 | OpcshActivityV2 | AcatsActivityV2 | AcatcActivityV2 | FoptActivityV2 | DivnraActivityV2 | DivwhActivityV2 | JnlsActivityV2 | JnlcActivityV2 | CswActivityV2 | FeeActivityV2 | MemActivityV2 | OctActivityV2 | FxtrdActivityV2;

/** Activity details for a fill or partial_fill event */
export type ActivityV2DetailTrd = {
  /** Asset ID (For options this represents the option contract ID) */
  asset_id: string;
  /** Order ID provided by the customer */
  client_order_id?: string;
  /** Commission to collect from the account holder */
  commission?: string;
  /** Total filled quantity on the order */
  cum_qty: string;
  /** CUSIP of the security involved with the activity */
  cusip?: string;
  /** The execution type */
  execution_type: "fill" | "partial_fill" | "trade_correct" | "trade_bust";
  /** Unfilled quantity on the order, when order is filled value could be 0 */
  leaves_qty: string;
  /** Order ID generated by Alpaca */
  order_id: string;
  /** Identifies the current status of the order */
  order_status: string;
  /** Settlement currency of the order. Omitted when the order has none. */
  settlement_currency?: string;
  /** Represents what side of the transaction an order was on */
  side: "buy" | "sell";
  /** The symbol of the security involved with the activity */
  symbol: string;
};

/** Request format used for appending an asset to an existing watchlist. */
export type AddAssetToWatchlistRequest = {
  /** the symbol name to add to the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.  */
  symbol?: string;
};

/** Advanced instructions for Elite Smart Router: https://docs.alpaca.markets/docs/alpaca-elite-smart-router */
export type AdvancedInstructions = {
  /** The advanced routing algorithm to use for the order */
  algorithm?: "DMA" | "TWAP" | "VWAP";
  /** Target exchange for order execution */
  destination?: "NYSE" | "NASDAQ" | "ARCA" | "IEX" | "MEMX";
  /** Maximum shares/contracts displayed on the exchange at any time. Must be in round lot increments */
  display_qty?: string;
  /** When the algorithm is to be done executing. Must be within current market trading hours */
  end_time?: string;
  /** Maximum percentage of the ticker's period volume this order might participate in. Must be 0 < max_percentage < 1, with up to 3 decimal points precision. */
  max_percentage?: string;
  /** When the algorithm is to start executing. Must be within current market trading hours */
  start_time?: string;
};

/** Unique characteristic of an asset. Supported values: - `ptp_no_exception`: Asset is a Publicly Traded Partnership (PTP) without a qualified notice; non-U.S. customers may incur 10% withholding on gross proceeds as per IRS guidance, and are blocked from being purchased by default. - `ptp_with_exception`: Users can open positions in these PTPs without general restrictions. - `ipo`: Accepting limit orders only before the stock begins trading on the secondary market. - `has_options`: The underlying equity has listed options available on the platform. Note: if the equity had inactive/expired contracts in the past, this will still show up. - `options_late_close`: Indicates the underlying asset's options contracts close at 4:15pm ET instead of the standard 4:00pm ET. - `fractional_eh_enabled`: Indicates the asset accepts fractional orders during extended hours sessions (pre-market, post-market, and overnight if enabled). - `overnight_tradable`: Asset is eligible for overnight (24x5) trading in supported venues on the platform. - `overnight_halted`: Asset is eligible for overnight trading but is currently halted/blocked for overnight sessions due to risk, corporate action, compliance, or venue constraints. */
export type AssetAttribute = "ptp_no_exception" | "ptp_with_exception" | "ipo" | "has_options" | "options_late_close" | "fractional_eh_enabled" | "overnight_tradable" | "overnight_halted";

/** This represents the category to which the asset belongs to. It serves to identify the nature of the financial instrument, with options including "us_equity" for U.S. equities, "us_option" for U.S. options, "crypto" for cryptocurrencies, "event_contract" for prediction-market event contracts (currently available for paper trading only), and "ipo" for IPO indications of interest/orders. This `asset_class: ipo` value is distinct from the assets API `attributes: ["ipo"]` flag. */
export type AssetClass = "us_equity" | "us_option" | "crypto" | "crypto_perp" | "treasury" | "event_contract" | "corporate" | "global_equity" | "us_index" | "us_equity_chain" | "ipo";

/** The assets API serves as the master list of assets available for trade and data consumption from Alpaca. Assets are sorted by asset class, exchange and symbol. Some assets are only available for data consumption via Polygon, and are not tradable with Alpaca. These assets will be marked with the flag tradable=false. */
export type Assets = {
  attributes?: (AssetAttribute)[];
  /** Borrow status for US equity assets. This field is omitted for non-US-equity assets. */
  borrow_status?: "easy_to_borrow" | "hard_to_borrow";
  class: AssetClass;
  /** The CUSIP identifier for the asset (US Equities only). To request a specific CUSIP, please reach out to Alpaca support.  */
  cusip?: string | null;
  exchange: Exchange;
  /** Asset is fractionable or not */
  fractionable: boolean;
  /** Asset ID. In a watchlist, an item with class `us_option` is an option contract and this is the contract ID; look it up with `GET /v2/options/contracts/{symbol_or_id}`.  */
  id: string;
  /** **deprecated**: Please use margin_requirement_long or margin_requirement_short instead. Note that these fields are of type string. Shows the margin requirement percentage for the asset (equities only).  */
  maintenance_margin_requirement?: number;
  /** The margin requirement percentage for the asset's long positions (equities only), encoded as a decimal string. */
  margin_requirement_long?: string;
  /** The margin requirement percentage for the asset's short positions (equities only), encoded as a decimal string. */
  margin_requirement_short?: string;
  /** Asset is marginable or not */
  marginable: boolean;
  /** Minimum order size. Field available for crypto only. */
  min_order_size?: string;
  /** Amount a trade quantity can be incremented by. Field available for crypto only. */
  min_trade_increment?: string;
  /** The official name of the asset */
  name: string;
  /** Amount the price can be incremented by. Field available for crypto only. */
  price_increment?: string;
  /** Asset is shortable or not */
  shortable: boolean;
  /** active or inactive */
  status: "active" | "inactive";
  /** The symbol of the asset */
  symbol: string;
  /** Asset is tradable on Alpaca or not */
  tradable: boolean;
};

/** Why Alpaca initiated the order. - `options_expiration`: Alpaca automatically closed all or part of an expiring options position, which can include buying back the short leg of a spread, before the market close on its expiration day. - `margin_call`: Alpaca liquidated positions to resolve a margin call. - `manual`: Alpaca initiated the order without a more specific reason. Examples: an Alpaca operations team member placed the order, including at the request of the account holder, or Alpaca automatically sold fractional shares that can't be moved in an account transfer. */
export type BrokerReason = "options_expiration" | "margin_call" | "manual";

/** Cash-dividend related details. Used for both Cash Dividend and Return of Capital. */
export type CdivActivityV2 = CommonCaActivityV2 & CommonCdivActivityV2 & { cash_payout: string; entitled_qty: string };

/** Capital gains distribution. Used for both Long-Term (LTCG) and Short-Term (STCG) sub-types. Each activity represents a single leg; `long_term_rate` and/or `short_term_rate` are populated based on the source event, and `rate` matches the leg's own rate. */
export type CgdActivityV2 = CommonCaActivityV2 & { cash_payout: string; cusip: string; entitled_qty: string; ex_date?: string; isin?: string; long_term_rate?: string; payable_date?: string; rate: string; record_date?: string; short_term_rate?: string; symbol: string };

/** Cash withdrawal */
export type CswActivityV2 = CommonNtaActivityV2 & { bank_transaction_id?: string };

/** Represents the result of a request to cancel and order */
export type CanceledOrderResponse = {
  /** orderId */
  id?: string;
  /** http response code */
  status?: number;
};

/** The per-position error reported inside a close-all-positions 207 response when a position's `status` is not 200. Other rejection-specific string fields may appear. */
export type ClosePositionError = {
  /** Quantity available. On insufficient-quantity rejections, the position quantity available to close. */
  available?: string;
  /** Alpaca error code, such as `40310000`. Usually the HTTP status code followed by a five-digit suffix. Several rejections can share the same code, so check `message` and the other fields for the specific reason. */
  code: number;
  /** Absolute quantity of the existing position. Present only on insufficient-quantity rejections. */
  existing_qty?: string;
  /** Position quantity held for options. Present only on insufficient-quantity rejections, and only when that hold is positive. */
  held_for_options?: string;
  /** Position quantity held by open orders. Present only on insufficient-quantity rejections. */
  held_for_orders?: string;
  /** Human-readable reason for the rejection. */
  message: string;
  /** Symbol the rejection applies to. Set on insufficient-quantity rejections and on some other order rejections, such as admin trading restrictions. */
  symbol?: string;
  [key: string]: string | number | undefined;
};

export type CommonAcatActivityV2 = {
  /** The ID that DTCC assigned to this transfer */
  external_id: string;
  /** Hold date when the transfers settle */
  hold_date?: string;
  /** The ID for original ACATS request */
  request_id: string;
};

export type CommonCdivActivityV2 = {
  /** The CUSIP of the security involved with the activity */
  cusip: string;
  /** When due bills stop applying for this event */
  due_bill_off_date?: string;
  /** When due bills begin to apply for this event */
  due_bill_on_date?: string;
  /** The ex_date for this corporate action */
  ex_date?: string;
  /** Indicates if related to a non-US security. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean. */
  foreign: "true" | "false";
  /** The ISIN of the security involved with the activity */
  isin?: string;
  /** The payable_date for this corporate action */
  payable_date?: string;
  /** Dividend rate per share */
  rate: string;
  /** The record_date for this corporate action */
  record_date?: string;
  /** Indicates if this is a special dividend. Serialized as the JSON strings `"true"` or `"false"`, not a JSON boolean. */
  special: "true" | "false";
  /** The symbol of the security involved with the activity */
  symbol: string;
};

export type CommonCaActivityV2 = CommonNtaActivityV2 & { ca_id?: string; position_date: string; reorg_id?: string };

/** Fixed income interest fields (INT/FI). Variants from the same activity type:  - Coupon: `interest_type` is `coupon`. Includes `rate` (no `price` / `accrued_interest_rate`). No `order_id`. - Accrued interest on call: `interest_type` is `accrued`. Includes `price` and `accrued_interest_rate` (no `rate`). No `order_id`. - Trade accrued: `interest_type` is `accrued`. Includes `order_id` so the interest NTA can be linked to the fill. `parent_id` is set when a parent trade `ref_id` is available. */
export type CommonFixedIncomeInterestActivityV2 = {
  /** Accrued interest rate (present for accrued-interest-on-call variants) */
  accrued_interest_rate?: string;
  /** The cash payout for this interest activity */
  cash_payout: string;
  /** The CUSIP of the security involved with the activity */
  cusip: string;
  /** The entitled quantity (principal / face amount) */
  entitled_qty: string;
  interest_type: FixedIncomeInterestType;
  /** The ISIN of the security involved with the activity */
  isin?: string;
  /** The order that generated this accrued interest. Present for trade-accrued INT/FI. */
  order_id?: string;
  /** The ref_id of the parent trade this interest is attached to. Present for trade-accrued INT/FI when a parent trade `ref_id` is available. */
  parent_id?: string;
  /** The payment date */
  payment_date?: string;
  /** Call price used for accrued-interest-on-call variants */
  price?: string;
  /** Coupon rate amount (present for regular coupon payments) */
  rate?: string;
  /** The record date */
  record_date?: string;
};

/** Shared fields for journal non-trade activity records. */
export type CommonJournalActivityV2 = CommonNtaActivityV2 & { journal_id?: string };

export type CommonMaActivityV2 = {
  /** CUSIP of the acquiree */
  acquiree_cusip: string;
  /** ISIN of the acquiree */
  acquiree_isin?: string;
  /** Rate of the acquiree */
  acquiree_rate?: string;
  /** Symbol of the acquiree */
  acquiree_symbol: string;
  /** CUSIP of the acquirer */
  acquirer_cusip?: string;
  /** ISIN of the acquirer */
  acquirer_isin?: string;
  /** Rate of the acquirer */
  acquirer_rate?: string;
  /** Symbol of the acquirer */
  acquirer_symbol?: string;
  /** When the merger/acquisition becomes effective */
  effective_date: string;
  /** The payable date */
  payable_date: string;
};

export type CommonNcActivityV2 = {
  /** New CUSIP for the name change */
  new_cusip: string;
  /** New symbol for the name change */
  new_symbol: string;
  /** Old CUSIP for the name change */
  old_cusip: string;
  /** Old symbol for the name change */
  old_symbol: string;
};

/** Shared fields for non-trade (NTA) activity records. */
export type CommonNtaActivityV2 = {
  /** Optional group ID which can help grouping together related activities */
  group_id?: string;
  /** The date when the activity was booked */
  system_date: string;
};

export type CommonOpcaActivityV2 = CommonCaActivityV2 & { new_contract_symbol: string; new_qty?: string; old_contract_symbol: string; old_qty?: string; qty?: string };

export type CommonOptionsActivityV2 = CommonNtaActivityV2 & { contract_symbol?: string; cusip?: string; symbol?: string };

/** Reorganization (REO) activity sub-types: - **REOS**: Stock only (1 or more stock legs) - **REOC**: Cash only (one cash leg) - **REOSC**: Stock and cash */
export type CommonReoActivityV2 = {
  /** Cash payout amount */
  cash_payout?: string;
  /** Cash rate per share */
  cash_rate?: string;
  /** CUSIP received on this stock leg */
  cusip?: string;
  /** Effective date of the reorganization */
  effective_date?: string;
  /** ISIN received on this stock leg */
  isin?: string;
  /** New ratio for this stock leg */
  new_rate?: string;
  /** Payable date of the reorganization */
  payable_date: string;
  /** Quantity received on this stock leg */
  qty?: string;
  /** Positive quantity removed from the source position */
  removed_qty?: string;
  /** CUSIP of the source security */
  source_cusip: string;
  /** ISIN of the source security */
  source_isin?: string;
  /** Source position quantity */
  source_qty?: string;
  /** Source ratio for this stock leg */
  source_rate?: string;
  /** Symbol of the source security */
  source_symbol: string;
  /** Symbol received on this stock leg */
  symbol?: string;
};

export type CommonSdivActivityV2 = {
  /** Additional shares received per share held, as a decimal string. A 5% stock dividend is "0.05". Equal to `rate` minus 1. Omitted when `rate` is unavailable.  */
  additional_rate?: string;
  /** The CUSIP of the security involved with the activity */
  cusip: string;
  /** The ex_date for this corporate action */
  ex_date?: string;
  /** The ISIN of the security involved with the activity */
  isin?: string;
  /** The payable_date for this corporate action */
  payable_date?: string;
  /** Post-distribution share ratio. A 5% stock dividend is "1.05" (one share held plus the additional shares).  */
  rate: string;
  /** The record_date for this corporate action */
  record_date?: string;
  /** The symbol of the security involved with the activity */
  symbol: string;
};

export type CommonSpinoffActivityV2 = {
  /** When due bills related to the spinoff are redeemed */
  due_bill_redemption_date?: string;
  /** The ex_date for this corporate action */
  ex_date?: string;
  /** CUSIP of the new security */
  new_cusip: string;
  /** ISIN of the new security */
  new_isin?: string;
  /** Market price of new shares after the spinoff */
  new_price: string;
  /** Ratio of new shares received */
  new_rate: string;
  /** Symbol of the new security */
  new_symbol: string;
  /** The payable_date for this corporate action */
  payable_date?: string;
  /** The record_date for this corporate action */
  record_date?: string;
  /** CUSIP of the parent security */
  source_cusip: string;
  /** ISIN of the parent security */
  source_isin?: string;
  /** Market price of parent shares before the spinoff */
  source_price: string;
  /** Ratio of parent shares */
  source_rate: string;
  /** Symbol of the parent security */
  source_symbol: string;
};

export type CommonSplitActivityV2 = {
  /** CUSIP of the new security after the split */
  new_cusip: string;
  /** ISIN of the new security after the split */
  new_isin?: string;
  /** Ratio of new shares received */
  new_rate: string;
  /** CUSIP of the old security before the split */
  old_cusip: string;
  /** ISIN of the old security before the split */
  old_isin?: string;
  /** Ratio of old shares exchanged */
  old_rate: string;
  /** The payable_date for this corporate action */
  payable_date?: string;
};

export type CommonSplitStockActivityV2 = CommonCaActivityV2 & CommonSplitActivityV2 & { new_qty: string; old_qty: string };

export type CommonVofSubtypeActivityV2 = {
  /** CUSIP of the new security */
  new_cusip?: string;
  /** Symbol of the new security */
  new_symbol?: string;
  /** CUSIP of the parent security */
  source_cusip: string;
  /** Symbol of the parent security */
  source_symbol: string;
};

/** Request to locate shares for a short sale. */
export type CreateLocateRequest = {
  /** Reject the locate unless the full requested quantity is available. */
  all_or_none?: boolean;
  /** Maximum acceptable locate fee per share, as a decimal string in USD. If omitted, any quoted fee is accepted.  */
  limit_price?: string | null;
  /** Number of shares to locate. Must be positive and in round lots of 100; invalid quantities return HTTP 400. */
  qty: number;
  /** Stock symbol. */
  symbol: string;
};

/** Represents a request to create an order. */
export type CreateOrderRequest = {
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
};

/** Request format used for creating a new watchlist with a set of assets and name. */
export type CreateWatchlistRequest = {
  /** The watchlist name. */
  name: string;
  /** List of asset symbols to include in the watchlist. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.  */
  symbols?: (string)[];
};

/** Request format used for whitelisting a crypto address for transfers. */
export type CreateWhitelistedAddressRequest = {
  /** The address to be whitelisted */
  address?: string;
  /** Symbol of underlying asset for the whitelisted address */
  asset?: string;
  chain?: CryptoChain;
  travel_rule_info?: TravelRuleInfo;
};

/** Chain identifier for multi-chain crypto assets. */
export type CryptoChain = "SOL" | "ETH" | "BTC" | "XRP" | "ARB";

/** Transfers allow you to transfer assets into your end customer's account (deposits) or out (withdrawal). */
export type CryptoTransfer = {
  /** Amount of transfer denominated in the underlying crypto asset */
  amount?: string;
  /** Symbol of crypto asset for given transfer (e.g. BTC) */
  asset?: string;
  /** Underlying network for given transfer */
  chain?: string;
  /** Timestamp when transfer was created */
  created_at?: string;
  direction?: TransferDirection;
  fees?: string;
  /** Originating address of the transfer */
  from_address?: string;
  /** The crypto transfer ID */
  id?: string;
  network_fee?: string;
  status?: CryptoTransferStatus;
  /** Destination address of the transfer */
  to_address?: string;
  /** On-chain transaction hash (e.g. 0xabc...xyz) */
  tx_hash?: string;
  /** Equivalent USD value at time of transfer */
  usd_value?: string;
};

export type CryptoTransferStatus = "PROCESSING" | "FAILED" | "COMPLETE";

export type CryptoWallet = {
  address?: string;
  chain?: string;
  /** Timestamp (RFC3339) of account creation. */
  created_at?: string;
};

/** Dividend withholding for non resident aliens */
export type DivnraActivityV2 = CommonNtaActivityV2 & { cusip: string; parent_id: string; symbol: string; tax_country?: string; tax_rate?: string };

/** Substitute payment in lieu of dividend */
export type DivspdActivityV2 = CommonCaActivityV2 & { cash_payout: string; cusip: string; due_bill_off_date?: string; due_bill_on_date?: string; entitled_qty: string; ex_date?: string; foreign: "true" | "false"; isin?: string; payable_date?: string; rate: string; record_date?: string; special: "true" | "false"; symbol: string };

/** Dividend tax withholding (e.g. foreign withholding on global securities) */
export type DivwhActivityV2 = CommonNtaActivityV2 & { cusip: string; isin?: string; parent_id: string; symbol: string };

/** Which side of an event contract this order or position is for. Required when placing an event contract order and rejected for other asset classes. Omitted from orders and positions for other asset classes. Use it with `side`: - `buy` and `yes` buys Yes. - `buy` and `no` buys No. - `sell` and `yes` sells Yes contracts you hold. - `sell` and `no` sells No contracts you hold. Yes and No holdings are both returned as `long` positions. `event_outcome` is what tells them apart. You cannot hold Yes and No on the same contract at the same time: an order to buy one outcome is rejected while you hold the other or have an opening order for it, and an order to sell one outcome is rejected while you hold the other. */
export type EventOutcome = "yes" | "no";

/** Represents the current exchanges Alpaca supports. List is currently:  US equities: - AMEX - ARCA - BATS - NYSE - NASDAQ - NYSEARCA - OTC - TXSE  Event contracts: - kalshi  Crypto: - CRYPTO - ERSX - CRXL  Crypto perpetuals: - ASCX  Index symbols: - INDEX  INDEX is the artificial exchange for index symbols such as SPX.  Can be empty if not applicable (e.g., for options contracts in a watchlist) */
export type Exchange = "AMEX" | "ARCA" | "BATS" | "NYSE" | "NASDAQ" | "NYSEARCA" | "OTC" | "CRYPTO" | "TXSE" | "ERSX" | "CRXL" | "ASCX" | "INDEX" | "kalshi" | "";

/** Represents the current exchanges Alpaca supports. List is currently:  US equities: - AMEX - ARCA - BATS - NYSE - NASDAQ - NYSEARCA - OTC - TXSE  Event contracts: - kalshi  Crypto: - CRYPTO - ERSX - CRXL  Crypto perpetuals: - ASCX  Index symbols: - INDEX  INDEX is the artificial exchange for index symbols such as SPX.  Can be empty if not applicable (e.g., for options contracts) */
export type ExchangeForPosition = "AMEX" | "ARCA" | "BATS" | "NYSE" | "NASDAQ" | "NYSEARCA" | "OTC" | "CRYPTO" | "kalshi" | "TXSE" | "ERSX" | "CRXL" | "ASCX" | "INDEX" | "";

export type ExchangeOfferActivityV2 = CommonNtaActivityV2 & CommonVofSubtypeActivityV2;

/** Fee */
export type FeeActivityV2 = CommonNtaActivityV2 & { execution_id?: string; order_id?: string; parent_id?: string; swap_rate?: string };

/** Free-of-payment (FOP) transfers */
export type FoptActivityV2 = CommonNtaActivityV2 & { contra: string; external_id: string; symbol: string };

/** Currency conversion. */
export type FxtrdActivityV2 = CommonNtaActivityV2 & { order_id?: string; swap_rate?: string };

/** Fixed income interest (INT/FI) */
export type FixedIncomeInterestActivityV2 = CommonCaActivityV2 & CommonFixedIncomeInterestActivityV2;

/** Distinguishes coupon payments from accrued interest on INT/FI activities. */
export type FixedIncomeInterestType = "coupon" | "accrued";

/** Redemption */
export type FixedIncomeRedemptionActivityV2 = CommonNtaActivityV2 & { ca_id: string; cash_payout: string; cusip: string; payment_date: string; qty: string };

/** Forward stock split */
export type ForwardSplitActivityV2 = CommonSplitStockActivityV2 & { due_bill_redemption_date?: string; ex_date?: string; record_date?: string; symbol: string };

/** Journal entry (cash) */
export type JnlcActivityV2 = CommonJournalActivityV2 & { [key: string]: unknown };

/** Journal entry (stock) */
export type JnlsActivityV2 = CommonJournalActivityV2 & { issuer?: string; symbol: string };

/** Response to a successful request for locate quotes. */
export type ListLocateQuotesResponse = {
  /** Symbols that could not be quoted. */
  errors?: (LocateQuoteError)[];
  /** Locate quotes returned for requested symbols. */
  quotes: (LocateQuote)[];
};

/** Response to a successful request for a list of locates. */
export type ListLocatesResponse = {
  /** Locates matching the filter criteria. */
  locates: (Locate)[];
  /** The token to use to retrieve the next page of results. If `null`, there are no more pages. */
  next_page_token: string | null;
};

/** A locate request and its current lifecycle status. */
export type Locate = {
  /** Whether the request required the full quantity. */
  all_or_none: boolean;
  /** Time when the locate was created. */
  created_at: string;
  /** Time when the active locate expires. Omitted when rejected. */
  expires_at?: string | null;
  /** Locate ID. */
  id: string;
  /** Maximum acceptable fee per share from the request. */
  limit_price?: string | null;
  /** Locate fee per share in USD. Omitted when rejected. */
  located_price?: string | null;
  /** Number of shares located. Omitted when rejected. */
  located_qty?: number | null;
  /** Machine-readable rejection reason. */
  rejection_reason?: string | null;
  /** Number of shares requested. */
  requested_qty: number;
  status: LocateStatus;
  /** Stock symbol. */
  symbol: string;
  /** Total locate fee in USD. Omitted when rejected. */
  total_fee?: string | null;
};

/** Current locate pricing and availability for a symbol. */
export type LocateQuote = {
  /** Available locate quantity. */
  available_qty: number;
  /** Locate fee per share. Omitted when no quantity is available. */
  price?: string;
  /** Time when the quote was issued. */
  quoted_at: string;
  /** Stock symbol. */
  symbol: string;
};

/** Error returned for a symbol that could not be quoted. */
export type LocateQuoteError = {
  /** Error code. */
  code: "symbol_not_found" | "easy_to_borrow" | "threshold_security" | "corporate_action" | "quote_unavailable";
  /** Error message. */
  message: string;
  /** Requested stock symbol that could not be quoted. */
  symbol: string;
};

/** Locate status. */
export type LocateStatus = "active" | "expired" | "rejected";

/** Merger and acquisition */
export type MaActivityV2 = CommonCaActivityV2 & CommonMaActivityV2 & { acquiree_qty: string; acquirer_qty?: string; cash_payout?: string; cash_rate?: string };

/** Instant funding memopost */
export type MemActivityV2 = CommonNtaActivityV2 & { transfer_id: string };

/** Represents an individual leg of a multi-leg options order. */
export type MLegOrderLeg = {
  position_intent?: PositionIntent;
  /** proportional quantity of this leg in relation to the overall multi-leg order qty */
  ratio_qty: string;
  side?: OrderSide;
  /** symbol or asset ID to identify the asset to trade */
  symbol: string;
};

/** Name change */
export type NcActivityV2 = CommonCaActivityV2 & CommonNcActivityV2 & { position_qty: string };

/** Use this token in your next API call to paginate through the dataset and retrieve the next page of results. A null token indicates there are no more data to fetch. */
export type NextPageToken = string | null;

export type NonTradeActivities = {
  activity_sub_type?: ActivitySubType;
  activity_type?: ActivityType;
  /** Valid only for non-trading activity types. Null for trading activities. */
  created_at?: string;
  /** Currency denomination of the activity (e.g. USD). Included in NTA stream events and activity responses. */
  currency?: string;
  /** The CUSIP of the security involved with the activity. Not present for all activity types. */
  cusip?: string;
  /** The date on which the activity occurred or on which the transaction associated with the activity settled. */
  date?: string;
  /** ID used to link activities who share a sibling relationship. */
  group_id?: string;
  /** An ID for the activity, always in "::" format. Can be sent as page_token in requests to facilitate the paging of results. */
  id?: string;
  /** The net amount of money (positive or negative) associated with the activity. */
  net_amount?: string;
  /** For dividend activities, the average amount paid per share. Not present for other activity types. */
  per_share_amount?: string;
  /** For dividend activities, the number of shares that contributed to the payment. Not present for other activity types.  */
  qty?: string;
  /** The activity status. */
  status?: "executed" | "correct" | "canceled";
  /** The symbol of the security involved with the activity. Not present for all activity types. */
  symbol?: string;
};

/** On chain transaction (blockchain deposit/withdrawal) */
export type OctActivityV2 = CommonNtaActivityV2 & { symbol: string; transfer_id: string };

/** Option assignment */
export type OpasnActivityV2 = CommonOptionsActivityV2 & { [key: string]: unknown };

/** Option cash deliverable for non-standard contracts */
export type OpcshActivityV2 = CommonOptionsActivityV2 & { [key: string]: unknown };

/** Option exercise */
export type OpexcActivityV2 = CommonOptionsActivityV2 & { [key: string]: unknown };

/** Option expiry */
export type OpexpActivityV2 = CommonOptionsActivityV2 & { [key: string]: unknown };

/** Trading activity that is paired with the assignment/exercise */
export type OptrdActivityV2 = CommonOptionsActivityV2 & { [key: string]: unknown };

/** Options corporate action of cash dividend or return of capital */
export type OpcaCdivActivityV2 = CommonOpcaActivityV2 & CommonCdivActivityV2;

/** Options corporate action of capital gains distributions. Used for both Long-Term (`CGD.LTCG`) and Short-Term (`CGD.STCG`) sub-types; `CGD.STCG` is emitted only when the distribution has no long-term leg. `rate` is the combined (LTCG + STCG) per-share rate; `long_term_rate` and `short_term_rate` carry the individual legs when present. */
export type OpcaCgdActivityV2 = CommonOpcaActivityV2 & { cusip: string; ex_date?: string; isin?: string; long_term_rate?: string; payable_date?: string; rate: string; record_date?: string; short_term_rate?: string; symbol: string };

/** Options corporate action of forward-splits */
export type OpcaFsplitActivityV2 = CommonOpcaActivityV2 & CommonSplitActivityV2 & { due_bill_redemption_date?: string; ex_date?: string; record_date?: string; symbol: string };

/** Options corporate action of Mergers & Acquisitions */
export type OpcaMaActivityV2 = CommonOpcaActivityV2 & CommonMaActivityV2;

/** Options corporate action of name changes */
export type OpcaNcActivityV2 = CommonOpcaActivityV2 & CommonNcActivityV2;

/** Options corporate action of reverse-splits */
export type OpcaRsplitActivityV2 = CommonOpcaActivityV2 & CommonSplitActivityV2 & { ex_date?: string; new_symbol?: string; record_date?: string; symbol: string };

/** Options corporate action of stock dividend */
export type OpcaSdivActivityV2 = CommonOpcaActivityV2 & CommonSdivActivityV2;

/** Options corporate action of spin-offs */
export type OpcaSpinActivityV2 = CommonOpcaActivityV2 & CommonSpinoffActivityV2;

/** Options corporate action of unit-splits */
export type OpcaUsplitActivityV2 = CommonOpcaActivityV2 & CommonSplitActivityV2 & { alternate_cusip: string; alternate_rate: string; alternate_symbol: string; effective_date: string; new_symbol: string; old_symbol: string };

export type OptionContract = {
  /** The close price of the option contract. */
  close_price?: string;
  /** The date of the close price data. */
  close_price_date?: string;
  /** Represents the deliverables tied to the option contract. While standard contracts entail a single deliverable, non-standard ones can encompass multiple deliverables, each potentially customized with distinct parameters. This array is included in the list contracts response only if the query parameter show_deliverables=true is provided.  */
  deliverables?: (OptionDeliverable)[];
  /** The expiration date of the option contract. */
  expiration_date: string;
  /** The unique identifier of the option contract. */
  id: string;
  /** The multiplier of the option contract is crucial for calculating both the trade premium and the extended strike price. In standard contracts, the multiplier is always set to 100. For instance, if a contract is traded at $1.50 and the multiplier is 100, the total amount debited when buying the contract would be $150.00. Similarly, when exercising a call contract, the total cost will be equal to the strike price times the multiplier. */
  multiplier: string;
  /** The name of the option contract. */
  name: string;
  /** The open interest of the option contract. */
  open_interest?: string;
  /** The date of the open interest data. */
  open_interest_date?: string;
  /** The ppind (Penny Program Indicator) field indicates whether an option contract is eligible for penny price increments, with `true` meaning it is part of the Penny Program and `false` meaning it is not. */
  ppind: boolean;
  /** The root symbol of the option contract. */
  root_symbol?: string;
  /** Represents the number of underlying shares to be delivered in case the contract is exercised/assigned. For standard contracts, this is always 100. This field should **not** be used as a multiplier, specially for non-standard contracts. */
  size: string;
  /** The status of the option contract. */
  status: "active" | "inactive";
  /** The strike price of the option contract. */
  strike_price: string;
  style: OptionContractStyle;
  /** The symbol representing the option contract. */
  symbol: string;
  /** Indicates whether the option contract is tradable. */
  tradable: boolean;
  type: OptionContractType;
  /** The unique identifier of the underlying asset. */
  underlying_asset_id: string;
  /** The underlying symbol of the option contract. */
  underlying_symbol: string;
};

/** The style of the option contract. */
export type OptionContractStyle = "american" | "european";

/** The type of the option contract. */
export type OptionContractType = "call" | "put";

/** Paginated list of option contracts. */
export type OptionContractsResponse = {
  next_page_token?: NextPageToken;
  option_contracts: (OptionContract)[];
};

export type OptionDeliverable = {
  /** Cost allocation percentage of the deliverable. This is used to determine the cost basis of the equity shares received from the exercise, specially for non-standard contracts with multiple deliverables.  */
  allocation_percentage: string;
  /** The deliverable amount. For cash deliverables, this is the cash amount. For standard contract, this is always 100. When deliverable settlement is delayed and the amount is not yet determined, this value is "0" and delayed_settlement is true.  */
  amount: string;
  /** Unique identifier of the deliverable asset. For standard contracts, this is equivalent to underlying_asset_id of the contracts. This field is not returned for cash deliverables.  */
  asset_id?: string;
  /** If true, the settlement of the deliverable will be delayed. For instance, in the event of a contract with a delayed deliverable being exercised, both the availability of the deliverable and its settlement may be postponed beyond the typical timeframe.  */
  delayed_settlement: boolean;
  /** Indicates the settlement method that will be used: - **BTOB**: Broker to Broker - **CADF**: Cash Difference - **CAFX**: Cash Fixed - **CCC**: Correspondent Clearing Corp  */
  settlement_method: "BTOB" | "CADF" | "CAFX" | "CCC";
  /** Indicates when the deliverable will be settled if the contract is exercised/assigned.  */
  settlement_type: "T+0" | "T+1" | "T+2" | "T+3" | "T+4" | "T+5";
  /** Symbol of the deliverable. For standard contracts, this is equivalent to the underlying symbol of the contract.  */
  symbol: string;
  /** Type of deliverable, indicating whether it's cash or equity. For standard contracts, it is always "equity".  */
  type: "cash" | "equity";
};

/** The Orders API allows a user to monitor, place and cancel their orders with Alpaca.  Each order has a unique identifier provided by the client. This client-side unique order ID will be automatically generated by the system if not provided by the client, and will be returned as part of the order object along with the rest of the fields described below. Once an order is placed, it can be queried using the client-side order ID to check the status.  Updates on open orders at Alpaca will also be sent over the streaming interface, which is the recommended method of maintaining order state. */
export type Order = {
  asset_class?: AssetClass;
  /** Asset ID (For options this represents the option contract ID) */
  asset_id?: string;
  /** Why Alpaca initiated the order. Set only when `origin` is `broker`; otherwise `null`. */
  broker_reason?: BrokerReason | null;
  canceled_at?: string | null;
  /** Client unique order ID */
  client_order_id?: string;
  created_at?: string;
  event_outcome?: EventOutcome;
  expired_at?: string | null;
  /** When the order expires. Set on every order. For `gtd`, this is the `expires_at` from the request. For other time in force values, Alpaca sets it from the time in force and the asset's trading session. */
  expires_at?: string;
  /** If true, eligible for execution outside regular trading hours. */
  extended_hours?: boolean;
  failed_at?: string | null;
  filled_at?: string | null;
  /** Filled average price */
  filled_avg_price?: string | null;
  /** Filled quantity */
  filled_qty?: string;
  /** Opaque identifier shared by every order in the same `bracket`, `oto`, or `oco` order, including its legs and any replacement orders. Use it to associate related orders received from the `trade_updates` stream, where `legs` is not populated. Omitted for other orders. */
  group_id?: string;
  group_role?: OrderGroupRole;
  /** The highest (lowest) market price seen since the trailing stop order was submitted. */
  hwm?: string | null;
  /** Order ID */
  id?: string;
  /** When querying non-simple order_class orders in a nested style, an array of Order entities associated with this order. Otherwise, null. Required if order class is `mleg`. */
  legs?: unknown[] | null;
  /** Limit price */
  limit_price?: string | null;
  /** Ordered notional amount. If entered, qty will be null. Can take up to 9 decimal points. */
  notional: string | null;
  order_class?: OrderClass;
  /** Deprecated in favour of the field "type". */
  order_type?: string;
  /** Who initiated the order. `null` for orders created before this field was introduced. */
  origin?: Origin | null;
  position_intent?: PositionIntent;
  /** Ordered quantity. If entered, notional will be null. Can take up to 9 decimal points. Required if order class is `mleg`. */
  qty?: string | null;
  /** The proportional quantity of this leg in relation to the overall multi-leg order quantity. */
  ratio_qty?: string | null;
  replaced_at?: string | null;
  /** The order ID that this order was replaced by */
  replaced_by?: string | null;
  /** The order ID that this order replaces */
  replaces?: string | null;
  side?: OrderSide;
  status?: OrderStatus;
  /** Stop price */
  stop_price?: string | null;
  submitted_at?: string;
  /** Asset symbol, required for all order classes except for `mleg` */
  symbol?: string;
  time_in_force: TimeInForce;
  /** The percent value away from the high water mark for trailing stop orders. */
  trail_percent?: string | null;
  /** The dollar value away from the high water mark for trailing stop orders. */
  trail_price?: string | null;
  type: OrderType;
  updated_at?: string;
};

/** The order classes supported by Alpaca vary based on the order's security type. The following provides a comprehensive breakdown of the supported order classes for each category:   - Equity trading: simple (or ""), oco, oto, bracket.   - Options trading:     - simple (or "")     - mleg (required for multi-leg complex option strategies)   - Crypto trading: simple (or "").   - Event contract trading: simple (or ""). */
export type OrderClass = "simple" | "bracket" | "oco" | "oto" | "mleg" | "";

/** The role of this order within its `bracket`, `oto`, or `oco` order, identified by `group_id`. - `entry`: The entry order of a `bracket` or `oto` order. - `take_profit`: The take-profit limit order. For an `oco` order, this is the top-level order. - `stop_loss`: The stop-loss stop or stop-limit order.  Omitted whenever `group_id` is omitted. */
export type OrderGroupRole = "entry" | "take_profit" | "stop_loss";

/** This is copy of Order response schemas as a workaround of displaying issue of nested Order recursively for legs */
export type OrderLeg = {
  asset_class?: AssetClass;
  /** Asset ID (For options this represents the option contract ID) */
  asset_id?: string;
  /** Why Alpaca initiated the order. Set only when `origin` is `broker`; otherwise `null`. */
  broker_reason?: BrokerReason | null;
  canceled_at?: string | null;
  /** Client unique order ID */
  client_order_id?: string;
  created_at?: string;
  expired_at?: string | null;
  /** If true, eligible for execution outside regular trading hours. */
  extended_hours?: boolean;
  failed_at?: string | null;
  filled_at?: string | null;
  /** Filled average price */
  filled_avg_price?: string | null;
  /** Filled quantity */
  filled_qty?: string;
  /** Opaque identifier shared by every order in the same `bracket`, `oto`, or `oco` order, including its legs and any replacement orders. Use it to associate related orders received from the `trade_updates` stream, where `legs` is not populated. Omitted for other orders. */
  group_id?: string;
  group_role?: OrderGroupRole;
  /** The highest (lowest) market price seen since the trailing stop order was submitted. */
  hwm?: string | null;
  /** Order ID */
  id?: string;
  /** Always null for an order leg; legs are not nested beyond one level. An empty array is accepted for generated-client compatibility. */
  legs?: unknown[] | null;
  /** Limit price */
  limit_price?: string | null;
  /** Ordered notional amount. If entered, qty will be null. Can take up to 9 decimal points. */
  notional: string | null;
  order_class?: OrderClass;
  /** Deprecated in favour of the field "type". */
  order_type?: string;
  /** Who initiated the order. `null` for orders created before this field was introduced. */
  origin?: Origin | null;
  position_intent?: PositionIntent;
  /** Ordered quantity. If entered, notional will be null. Can take up to 9 decimal points. */
  qty: string | null;
  replaced_at?: string | null;
  /** The order ID that this order was replaced by */
  replaced_by?: string | null;
  /** The order ID that this order replaces */
  replaces?: string | null;
  side: OrderSide;
  status?: OrderStatus;
  /** Stop price */
  stop_price?: string | null;
  submitted_at?: string;
  /** Asset symbol */
  symbol: string;
  time_in_force: TimeInForce;
  /** The percent value away from the high water mark for trailing stop orders. */
  trail_percent?: string | null;
  /** The dollar value away from the high water mark for trailing stop orders. */
  trail_price?: string | null;
  type: OrderType;
  updated_at?: string;
};

/** Represents which side this order was on: - buy - sell Required for all order classes except for mleg. */
export type OrderSide = "buy" | "sell";

/** An order executed through Alpaca can experience several status changes during its lifecycle. The most common statuses are described in detail below:  - new   The order has been received by Alpaca, and routed to exchanges for execution. This is the usual initial state of an order.  - partially_filled   The order has been partially filled.  - filled   The order has been filled, and no further updates will occur for the order.  - done_for_day   The order is done executing for the day, and will not receive further updates until the next trading day.  - canceled   The order has been canceled, and no further updates will occur for the order. This can be either due to a cancel request by the user, or the order has been canceled by the exchanges due to its time-in-force.  - expired   The order has expired, and no further updates will occur for the order.  - replaced   The order was replaced by another order, or was updated due to a market event such as corporate action.  - pending_cancel   The order is waiting to be canceled.  - pending_replace   The order is waiting to be replaced by another order. The order will reject cancel request while in this state.  Less common states are described below. Note that these states only occur on very rare occasions, and most users will likely never see their orders reach these states:  - accepted   The order has been received by Alpaca, but hasn't yet been routed to the execution venue. This could be seen often out side of trading session hours.  - pending_new   The order has been received by Alpaca, and routed to the exchanges, but has not yet been accepted for execution. This state only occurs on rare occasions.  - accepted_for_bidding   The order has been received by exchanges, and is evaluated for pricing. This state only occurs on rare occasions.  - pending_review   The order is waiting for review. Once approved, it can move to accepted, new, or a fill state. This state only occurs on rare occasions.  - stopped   The order has been stopped, and a trade is guaranteed for the order, usually at a stated price or better, but has not yet occurred. This state only occurs on rare occasions.  - rejected   The order has been rejected, and no further updates will occur for the order. This state occurs on rare occasions and may occur based on various conditions decided by the exchanges.  - suspended   The order has been suspended, and is not eligible for trading. This state only occurs on rare occasions.  - calculated   The order has been completed for the day (either filled or done for day), but remaining settlement calculations are still pending. This state only occurs on rare occasions.   An order may be canceled through the API up until the point it reaches a state of either filled, canceled, or expired. */
export type OrderStatus = "new" | "partially_filled" | "filled" | "done_for_day" | "canceled" | "expired" | "replaced" | "pending_cancel" | "pending_replace" | "accepted" | "pending_new" | "accepted_for_bidding" | "pending_review" | "stopped" | "rejected" | "suspended" | "calculated" | "held";

/** The order types supported by Alpaca vary based on the order's security type. The following provides a comprehensive breakdown of the supported order types for each category:  - Equity trading: market, limit, stop, stop_limit, trailing_stop.  - Options trading: market, limit, stop, stop_limit.  - Multileg Options trading: market, limit.  - Crypto trading: market, limit, stop_limit.  - Event contract trading: limit. */
export type OrderType = "market" | "limit" | "stop" | "stop_limit" | "trailing_stop";

/** Who initiated the order. The value follows the account the order belongs to, not the application that submitted it. - `client`: The order was placed by the account holder or by an application they authorized. - `partner`: The order was placed on an account that belongs to a broker partner, by the partner or on its behalf. - `broker`: Alpaca initiated the order. `broker_reason` says why.  Replacement orders and the other orders of a `bracket`, `oto`, or `oco` order carry the value of the original order. */
export type Origin = "client" | "partner" | "broker";

/** Represents a request to patch an order.  Note: `qty` and `notional` are mutually exclusive on a single replace request. `notional` is only valid for IPO indications of interest (`asset_class: "ipo"`); non-IPO notional orders cannot be replaced at all. */
export type PatchOrderRequest = {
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
};

/** Timeseries data for equity and profit loss information of the account. */
export type PortfolioHistory = {
  /** Basis in dollar of the profit loss calculation. */
  base_value: number | null;
  /** If included, then it indicates that the base_value is the account's closing equity value at this trading date.  If not specified, then the baseline calculation is done against the earliest returned data item. This could happen for accounts without prior closing balances (e.g. new account) or for queries with 1D timeframes, where the first data point is used as a reference point.  */
  base_value_asof?: string;
  /** Accumulated value in dollar amount as of the end of each time window. */
  cashflow?: { [key: string]: (number)[] | undefined };
  /** Equity value of the account in dollar amount as of the end of each time window. */
  equity: (number | null)[];
  /** Profit/loss in dollar from the base value. */
  profit_loss: (number | null)[];
  /** Profit/loss in percentage from the base value. */
  profit_loss_pct: (number | null)[];
  timeframe: PortfolioHistoryTimeframe;
  /** Time of each data element, left-labeled (the beginning of time window).  The values returned are in [UNIX epoch format](https://en.wikipedia.org/wiki/Unix_time).  */
  timestamp: (number)[];
};

/** An interval, duration, or window of time. */
export type PortfolioHistoryTimeframe = "1D" | "1H" | "15Min" | "5Min" | "1Min";

/** The positions API provides information about an account's current open positions. The response will include information such as cost basis, shares traded, and market value, which will be updated live as price information is updated. Once a position is closed, it will no longer be queryable through this API. */
export type Position = {
  asset_class: AssetClass;
  /** Asset ID (For options this represents the option contract ID) */
  asset_id: string;
  asset_marginable: boolean;
  /** Average entry price of the position */
  avg_entry_price: string;
  /** The weighted-average exchange rate at the time the position was entered. */
  avg_entry_swap_rate?: string;
  /** Percent change from last day price (by a factor of 1) */
  change_today: string;
  /** Total cost basis in dollar */
  cost_basis: string;
  /** Current asset price per share */
  current_price: string;
  event_outcome?: EventOutcome;
  exchange: ExchangeForPosition;
  /** Last day's asset price per share based on the closing value of the last trading day */
  lastday_price: string;
  /** Total dollar amount of the position */
  market_value: string;
  /** The exchange rate as of the previous close (i.e. yesterday's rate) */
  prev_swap_rate?: string;
  /** The number of shares */
  qty: string;
  /** Total number of shares available minus open orders / locked for options covered call */
  qty_available?: string;
  /** long */
  side: "long" | "short";
  /** The current exchange rate (without mark-up) used to convert local-currency position values into USD. Present only for LCT (Local Currency Trading) accounts */
  swap_rate?: string;
  /** Symbol name of the asset */
  symbol: string;
  /** Unrealized profit/loss in dollars for the day */
  unrealized_intraday_pl: string;
  /** Unrealized profit/loss percent (by a factor of 1) */
  unrealized_intraday_plpc: string;
  /** Unrealized profit/loss in dollars */
  unrealized_pl: string;
  /** Unrealized profit/loss percent (by a factor of 1) */
  unrealized_plpc: string;
  usd?: UsdPositionValues;
};

/** Represents the result of asking the api to close a position.  When `status` is 200, `body` is the Order used to close out the position. For any other `status`, `body` is the error object describing why the close was rejected. */
export type PositionClosedResponse = {
  /** The Order used to close out the position when `status` is 200; otherwise the error object. */
  body?: Order | ClosePositionError;
  /** HTTP status code for the attempt to close this position */
  status: number;
  /** Symbol name of the asset */
  symbol: string;
};

/** Represents the desired position strategy. */
export type PositionIntent = "buy_to_open" | "buy_to_close" | "sell_to_open" | "sell_to_close";

/** Reorganization (REO) */
export type ReoActivityV2 = CommonCaActivityV2 & CommonReoActivityV2;

/** Reverse stock split */
export type ReverseSplitActivityV2 = CommonSplitStockActivityV2 & { ex_date?: string; new_symbol?: string; record_date?: string; symbol: string };

/** Rights distribution */
export type RightsDistributionActivityV2 = CommonCaActivityV2 & { ex_date?: string; expiration_date?: string; new_cusip: string; new_qty: string; new_symbol: string; payable_date?: string; rate: string; record_date?: string; source_cusip: string; source_qty: string; source_symbol: string };

export type RightsSubscriptionElectionActivityV2 = CommonNtaActivityV2 & CommonVofSubtypeActivityV2;

/** Stock dividend */
export type SdivActivityV2 = CommonCaActivityV2 & CommonSdivActivityV2 & { entitled_qty: string; new_qty: string; paid_qty: string };

/** Paginated VASP directory search results. */
export type SearchVasPsResponse = {
  page?: number;
  pages?: number;
  /** Total count of matching records. */
  total?: number;
  vasps: (Vasp)[];
};

/** Spinoff */
export type SpinoffActivityV2 = CommonCaActivityV2 & CommonSpinoffActivityV2 & { new_qty: string; source_qty: string };

export type TenderOfferActivityV2 = CommonNtaActivityV2 & CommonVofSubtypeActivityV2;

/** The Time-In-Force values supported by Alpaca vary based on the order's security type. Here is a breakdown of the supported TIFs for each specific security type: - Equity trading: day, gtc, opg, cls, ioc, fok. - Options trading: day, gtc. - Crypto trading: gtc, ioc. - Event contract trading: day, gtc, ioc, fok, gtd. An event contract `day` order stays open until 12:05 a.m. ET the next day, including weekends and holidays.  Below are the descriptions of each TIF: - day:   A day order is eligible for execution only on the day it is live. By default, the order is only valid during Regular Trading Hours (9:30am - 4:00pm ET). If unfilled after the closing auction, it is automatically canceled. If submitted after the close, it is queued and submitted the following trading day. However, if marked as eligible for extended hours, the order can also execute during supported extended hours.  - gtc:   The order is good until canceled. Non-marketable GTC limit orders are subject to price adjustments to offset corporate actions affecting the issue. We do not currently support Do Not Reduce (DNR) orders to opt out of such price adjustments.  - opg:   Use this TIF with a market/limit order type to submit "market on open" (MOO) and "limit on open" (LOO) orders. This order is eligible to execute only in the market opening auction. Any unfilled orders after the open will be cancelled. OPG orders submitted after 9:28am but before 7:00pm ET will be rejected. OPG orders submitted after 7:00pm will be queued and routed to the following day's opening auction. On open/on close orders are routed to the primary exchange. Such orders do not necessarily execute exactly at 9:30am / 4:00pm ET but execute per the exchange's auction rules.  - cls:   Use this TIF with a market/limit order type to submit "market on close" (MOC) and "limit on close" (LOC) orders. This order is eligible to execute only in the market closing auction. Any unfilled orders after the close will be cancelled. CLS orders submitted after 3:50pm but before 7:00pm ET will be rejected. CLS orders submitted after 7:00pm will be queued and routed to the following day's closing auction. Only available with API v2.  - ioc:   An Immediate Or Cancel (IOC) order requires all or part of the order to be executed immediately. Any unfilled portion of the order is canceled. Only available with API v2. Most market makers who receive IOC orders will attempt to fill the order on a principal basis only, and cancel any unfilled balance. On occasion, this can result in the entire order being cancelled if the market maker does not have any existing inventory of the security in question.  - fok:   A Fill or Kill (FOK) order is only executed if the entire order quantity can be filled, otherwise the order is canceled. Only available with API v2.  - gtd:   A Good Till Date (GTD) order stays live until `expires_at`, then it is canceled. `expires_at` is required and must be in the future. Only available for event contracts, and only when placing the order. A replacement cannot set `gtd` or change `expires_at`. Cancel the order and submit a new one to use `gtd` or change its expiry. */
export type TimeInForce = "day" | "gtc" | "opg" | "cls" | "ioc" | "fok" | "gtd";

/** The tokenized asset's issuer */
export type TokenizationIssuer = "binance" | "bitget" | "coinbase" | "ondo" | "robinhood" | "st0x" | "xstocks";

export type TokenizationMintRequest = {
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
};

export type TokenizationMintResponse = {
  /** The `client_request_id` supplied on the mint request. Omitted when none was supplied. */
  client_request_id?: string;
  created_at: string;
  issuer: TokenizationIssuer;
  network: TokenizationNetwork;
  /** The quantity to convert for this tokenization request. It can be fractional. */
  qty: string;
  status: TokenizationRequestStatus;
  /** The tokenized asset symbol */
  token_symbol: string;
  /** Unique identifier of the tokenization request set by Alpaca */
  tokenization_request_id: string;
  /** The underlying asset symbol */
  underlying_symbol: string;
};

/** The token's blockchain network */
export type TokenizationNetwork = "arbitrum" | "base" | "binance" | "cronos" | "ethereum" | "hypercore" | "hyperevm" | "ink" | "mantle" | "monad" | "optimism" | "robinhood" | "solana" | "ton" | "tron" | "xlayer";

export type TokenizationRequest = {
  /** **Deprecation notice:** Use `client_account_id` instead.  Since: 2026-07-15 Sunset: 2027-02-28  ---  Alpaca account ID associated with this tokenization request. */
  account?: string;
  /** Alpaca account UUID of the Authorized Participant associated with this tokenization request */
  client_account_id?: string;
  /** Issuer-side account identifier of the Authorized Participant associated with this tokenization request */
  client_external_account_id?: string;
  /** Authorized Participant-supplied label associated with this tokenization request */
  client_request_id?: string;
  created_at: string;
  /** Fees charged for this tokenization request */
  fees?: string | null;
  issuer: TokenizationIssuer;
  /** **Deprecation notice:** Use `client_external_account_id` instead.  Since: 2026-07-15 Sunset: 2027-02-28  ---  Issuer's account ID associated with this tokenization request. */
  issuer_account?: string;
  /** Unique identifier of the tokenization request set by the issuer */
  issuer_request_id?: string | null;
  network: TokenizationNetwork;
  /** The quantity to convert for this tokenization request. It can be fractional. */
  qty: string;
  status: TokenizationRequestStatus;
  /** The tokenized asset symbol */
  token_symbol: string;
  /** Unique identifier of the tokenization request set by Alpaca */
  tokenization_request_id: string;
  transfer_status?: TokenizationTransferStatus;
  /** Transaction hash of the completed request on the blockchain */
  tx_hash?: string | null;
  type: TokenizationRequestType;
  /** The underlying asset symbol */
  underlying_symbol: string;
  updated_at?: string | null;
  /** The wallet address associated with this tokenization request */
  wallet_address: string;
};

/** Status of the tokenization request */
export type TokenizationRequestStatus = "pending" | "rejected" | "completed";

/** Tokenization request type */
export type TokenizationRequestType = "mint" | "redeem";

/** Whether Alpaca has moved the underlying shares for this tokenization request. Independent of `status`: `status` can stay `pending` until the issuer completes the on-chain mint or redeem, while `transfer_status` becomes `completed` as soon as the shares move.  - `pending`: the shares have not moved yet. - `completed`: the shares have moved. Account activities can lag until after end-of-day posting. - `rejected`: the share transfer failed.  Returned by the list and get tokenization request endpoints. Omitted when Alpaca has no share transfer for the request, for example when the request was rejected during validation. */
export type TokenizationTransferStatus = "pending" | "completed" | "rejected";

export type TradingActivities = {
  activity_type?: ActivityType;
  /** The cumulative quantity of shares involved in the execution. */
  cum_qty?: string;
  /** An id for the activity. Always in "::" format. Can be sent as page_token in requests to facilitate the paging of results. */
  id?: string;
  /** For partially_filled orders, the quantity of shares that are left to be filled.  */
  leaves_qty?: string;
  /** The id for the order that filled. */
  order_id?: string;
  order_status?: OrderStatus;
  /** The per-share price that the trade was executed at. */
  price?: string;
  /** The number of shares involved in the trade execution. */
  qty?: string;
  /** Side of the fill. Includes `sell_short` when the fill short-sells. */
  side?: "buy" | "sell" | "sell_short";
  /** The symbol of the security being traded. */
  symbol?: string;
  /** The time at which the execution occurred. */
  transaction_time?: string;
  /** fill or partial_fill */
  type?: "fill" | "partial_fill";
};

export type TransferDirection = "INCOMING" | "OUTGOING";

/** Travel rule information pertaining to the wallet being whitelisted. Identify the destination by providing beneficiary_vasp_id, setting beneficiary_is_self_hosted to true, or providing beneficiary_manual_entry. Either beneficiary_entity_name (for legal entities) or beneficiary_given_name and beneficiary_family_name (for natural persons) must be provided. */
export type TravelRuleInfo = {
  /** ISO 3166-1 country code for the beneficiary's country of residence. */
  beneficiary_country_of_residence?: string;
  /** The beneficiary's legal entity name (required for legal entities) */
  beneficiary_entity_name?: string;
  /** The beneficiary's last name (required for natural persons) */
  beneficiary_family_name?: string;
  /** Building number in the beneficiary's geographic address. */
  beneficiary_geographic_address_building_number?: string;
  /** ISO 3166-1 alpha-2 or alpha-3 country code in the beneficiary's geographic address. */
  beneficiary_geographic_address_country?: string;
  /** Postal code in the beneficiary's geographic address. */
  beneficiary_geographic_address_post_code?: string;
  /** Street name in the beneficiary's geographic address. */
  beneficiary_geographic_address_street_name?: string;
  /** Town or city in the beneficiary's geographic address. */
  beneficiary_geographic_address_town_name?: string;
  /** The beneficiary's first name (required for natural persons) */
  beneficiary_given_name?: string;
  /** Beneficiary is receiving funds to a self-hosted / non-custodial wallet */
  beneficiary_is_self_hosted?: boolean;
  beneficiary_manual_entry?: TravelRuleManualEntry;
  /** The W3C Decentralized Identifier (DID) representing the beneficiary's VASP. */
  beneficiary_vasp_id?: string;
};

/** Information about a beneficiary VASP that is not available in the VASP directory. */
export type TravelRuleManualEntry = {
  /** The name of the receiving exchange. */
  vasp_name: string;
  /** The receiving exchange's website. */
  vasp_website: string;
};

/** Position values in USD. This is returned for LCT (non-USD) accounts only. */
export type UsdPositionValues = {
  /** Average entry price of the position in USD */
  avg_entry_price: string;
  /** Percent change from last day price (by a factor of 1) */
  change_today?: string;
  /** Total cost basis in USD */
  cost_basis: string;
  /** Current asset price per share in USD */
  current_price?: string;
  /** Last day's asset price per share based on the closing value of the last trading day in USD */
  lastday_price?: string;
  /** Total market value of the position in USD */
  market_value?: string;
  /** Unrealized profit/loss in USD for the day */
  unrealized_intraday_pl?: string;
  /** Unrealized intraday profit/loss percent (by a factor of 1) */
  unrealized_intraday_plpc?: string;
  /** Unrealized profit/loss in USD */
  unrealized_pl?: string;
  /** Unrealized profit/loss percent (by a factor of 1) */
  unrealized_plpc?: string;
};

/** Unit split */
export type UnitSplitActivityV2 = CommonSplitStockActivityV2 & { alternate_cusip: string; alternate_isin?: string; alternate_qty: string; alternate_rate: string; alternate_symbol: string; effective_date: string; new_symbol: string; old_symbol: string };

/** Request format used for updating an existing watchlist with a set of assets and/or a name. */
export type UpdateWatchlistRequest = {
  /** The new watchlist name. */
  name?: string;
  /** List of asset symbols to include in the watchlist. The existing assets will be replaced with the new list. An option contract can be given by its OCC symbol, contract ID or name; only active, tradable contracts that have not expired can be added.  */
  symbols?: (string)[];
};

/** Travel rule information to associate with a whitelisted address. */
export type UpdateWhitelistedAddressTravelRuleInfoRequest = {
  travel_rule_info: TravelRuleInfo;
};

/** Virtual Asset Service Provider returned by the directory search. */
export type Vasp = {
  address?: string;
  city?: string;
  /** ISO 3166-1 alpha-2 country code for the VASP. */
  country?: string;
  /** The W3C Decentralized Identifier (DID) representing the VASP. */
  did?: string;
  emailDomain?: string;
  /** Opaque identifier for the VASP directory record. */
  id: string;
  name: string;
  postalCode?: string;
  state?: string;
  website?: string;
};

/** Worthless Removal */
export type WrmActivityV2 = CommonCaActivityV2 & { cusip: string; isin?: string; removed_qty: string; symbol: string };

/** Estimated on-chain fee breakdown for a proposed crypto withdrawal, including the total fee and the underlying network (gas) fee. */
export type WalletFeeEstimateResponse = {
  fee?: string;
  network_fee?: string;
};

export type WarrantExerciseElectionActivityV2 = CommonNtaActivityV2 & CommonVofSubtypeActivityV2;

/** The watchlist API provides CRUD operation for the account's watchlist. An account can have multiple watchlists and each is uniquely identified by id but can also be addressed by user-defined name. Each watchlist is an ordered list of assets and option contracts.  An option contract item has class `us_option`, its contract ID as `id`, and an empty `exchange`. Only `symbol`, `name`, `status` and `tradable` describe the contract; the other asset fields are either omitted or returned with placeholder values (`false`, `0`, `"0"` or `[]`) and do not apply to options. Expired contracts are left out of the list. */
export type Watchlist = {
  /** account ID */
  account_id: string;
  /** the content of this watchlist, in the order as registered by the client */
  assets?: (Assets)[];
  created_at: string;
  /** watchlist id */
  id: string;
  /** user-defined watchlist name (up to 64 characters) */
  name: string;
  updated_at: string;
};

/** The watchlist API provides CRUD operation for the account's watchlist. An account can have multiple watchlists and each is uniquely identified by id but can also be addressed by user-defined name. */
export type WatchlistWithoutAsset = {
  /** account ID */
  account_id: string;
  created_at: string;
  /** watchlist id */
  id: string;
  /** user-defined watchlist name (up to 64 characters) */
  name: string;
  updated_at: string;
};

export type WhitelistedAddress = {
  /** The whitelisted address */
  address?: string;
  /** Symbol of underlying asset for the whitelisted address */
  asset?: string;
  /** Underlying network this address represents */
  chain?: string;
  /** Timestamp (RFC3339) of account creation. */
  created_at?: string;
  /** Unique ID for whitelisted address */
  id?: string;
  /** Status of whitelisted address which is either APPROVED or PENDING. Whitelisted addresses will be subjected to a 24 waiting period. After the waiting period is over the status will become APPROVED. */
  status?: "APPROVED" | "PENDING";
  /** Travel rule information associated with the whitelisted address. */
  travel_rule_info?: TravelRuleInfo;
};

/** Business Identifier Code (BIC/SWIFT). */
export type Bic = string;

/** A calendar day. */
export type CalendarDay = {
  /** The end time of the core market session. */
  core_end: string;
  /** The start time of the core market session. */
  core_start: string;
  /** The date of the calendar day. */
  date: string;
  /** The end time of the lunch session. */
  lunch_end?: string;
  /** The start time of the lunch session. */
  lunch_start?: string;
  /** The end time of the overnight session. */
  overnight_end?: string;
  /** The start time of the overnight session, on the previous calendar day. */
  overnight_start?: string;
  /** The end time of the after-hours session. */
  post_end?: string;
  /** The start time of the after-hours session. */
  post_start?: string;
  /** The end time of the pre-market session. */
  pre_end?: string;
  /** The start time of the pre-market session. */
  pre_start?: string;
  /** The settlement date. */
  settlement_date?: string;
};

export type Clock = {
  /** Whether the clock is on a market day. */
  is_market_day: boolean;
  market: PublicMarket;
  /** Next market close timestamp */
  next_market_close: string;
  /** Next market open timestamp */
  next_market_open: string;
  phase: Phase;
  /** The end of the current phase. */
  phase_until: string;
  /** The time on the clock. */
  timestamp: string;
};

/** Clock response. */
export type ClockResp = {
  clocks: (Clock)[];
};

/** A calendar day. */
export type LegacyCalendarDay = {
  /** The time the market closes at on this date in HH:MM format. */
  close: string;
  /** Date string in YYYY-MM-DD format. */
  date: string;
  /** The time the market opens at on this date in HH:MM format. */
  open: string;
  /** The time the session closes at on this date in HHMM format. */
  session_close: string;
  /** The time the session opens at on this date in HHMM format. */
  session_open: string;
  /** Date string in YYYY-MM-DD format. Representing the settlement date for the trade date. */
  settlement_date: string;
};

export type LegacyClock = {
  /** Whether or not the market is open. */
  is_open: boolean;
  /** Next market close timestamp. */
  next_close: string;
  /** Next market open timestamp. */
  next_open: string;
  /** Current timestamp. */
  timestamp: string;
};

export type LegacyPublicCalendarResp = (LegacyCalendarDay)[];

/** The market identifier. MIC, BIC or acronym. */
export type Market = "BMO" | "BNYM" | "BOATS" | "BOSS" | "BRUCE" | "CEUX" | "CHIX" | "FX" | "HKEX" | "IEX" | "IEXG" | "ISE" | "JPX" | "KRX" | "LSE" | "MTA" | "MTAA" | "NASDAQ" | "NYSE" | "OCEA" | "OPRA" | "OTC" | "OTCM" | "SIFMA" | "TADAWUL" | "XADS" | "XAMS" | "XATH" | "XBRU" | "XBUL" | "XCSE" | "XDUB" | "XDFM" | "XETR" | "XETRA" | "XHEL" | "XHKG" | "XKRX" | "XLIS" | "XLIT" | "XLJU" | "XLON" | "XLUX" | "XMAD" | "XMAL" | "XMIL" | "XNAS" | "XNYS" | "XOSL" | "XPAR" | "XRIS" | "XSAU" | "XSTO" | "XTAL" | "XTKS" | "XWBO";

/** The acronym of the market. */
export type MarketAcronym = string;

/** The full name of the market. */
export type MarketName = string;

/** The timezone of the market. */
export type MarketTimezone = string;

/** Market identifier code (ISO 10383). */
export type Mic = string;

export type Phase = "closed" | "overnight" | "pre" | "core" | "lunch" | "post";

/** Calendar response. */
export type PublicCalendarResp = {
  /** The market calendar. */
  calendar: (CalendarDay)[];
  market: PublicMarket;
};

/** A market. */
export type PublicMarket = {
  acronym: MarketAcronym;
  bic?: Bic;
  mic?: Mic;
  name: MarketName;
  timezone: MarketTimezone;
};
