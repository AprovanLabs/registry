import type { AssetPlatforms, Categories, CategoriesList, CoinsContractAddress, CoinsId, CoinsIdHistory, CoinsIdTickers, CoinsList, CoinsMarketChart, CoinsMarkets, CoinsOhlc, DerivativesExchanges, DerivativesExchangesId, DerivativesExchangesList, DerivativesTickers, DerivativesUnderlyingsList, EntitiesList, ExchangeRates, ExchangeVolumeChart, Exchanges, ExchangesId, ExchangesList, Global, GlobalDeFi, NfTsList, NftData, PingServer, PublicTreasury, PublicTreasuryEntity, PublicTreasuryEntityChart, PublicTreasuryTransactionHistory, RwasId, RwasIssuersId, RwasIssuersList, RwasList, RwasMarkets, Search, SimplePrice, SupportedCurrencies, TokenLists, TrendingSearch } from "./schemas.js";

export type CoingeckoClient = {
  /**
   * To check the API server status
   */
  pingServer: () => Promise<PingServer>;

  /**
   * To query the prices of one or more coins by using their unique Coin API IDs, symbols, or names
   */
  simplePrice: (input: {
    /** Target currency of coins, comma-separated if querying more than 1 currency.  *refers to [`/simple/supported_vs_currencies`](/reference/simple-supported-currencies).   For the complete list of fiat currencies supported by this endpoint, see [Fiat Currencies Support List](/docs/fiat-currencies-support). */
    vs_currencies: string;
    /** Coins' IDs, comma-separated if querying more than 1 coin.  *refers to [`/coins/list`](/reference/coins-list) */
    ids?: string;
    /** Coins' names, comma-separated if querying more than 1 coin. */
    names?: string;
    /** Coins' symbols, comma-separated if querying more than 1 coin. */
    symbols?: string;
    /** For `symbols` lookups, specify `all` to include all matching tokens.  Default `top` returns top-ranked tokens by market cap or volume. */
    include_tokens?: "top" | "all";
    /** Include market capitalization.  Default: false */
    include_market_cap?: boolean;
    /** Include 24-hour trading volume.  Default: false */
    include_24hr_vol?: boolean;
    /** Include 24-hour change percentage.  Default: false */
    include_24hr_change?: boolean;
    /** Include last updated price time as a UNIX timestamp.  Default: false */
    include_last_updated_at?: boolean;
    /** Decimal places for currency price value */
    precision?: "full" | "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10" | "11" | "12" | "13" | "14" | "15" | "16" | "17" | "18";
  }) => Promise<SimplePrice>;

  /**
   * To search for coins, categories and markets listed on CoinGecko
   */
  searchData: (input: {
    /** Search query */
    query: string;
  }) => Promise<Search>;

  /**
   * To query all the supported currencies on CoinGecko
   */
  simpleSupportedCurrencies: () => Promise<SupportedCurrencies>;

  /**
   * To query one or more token prices by using their token contract addresses
   */
  simpleTokenPrice: (input: {
    /** Asset platform's ID.  *refers to [`/asset_platforms`](/reference/asset-platforms-list) */
    id: string;
    /** Token contract addresses, comma-separated if querying more than 1 token */
    contract_addresses: string;
    /** Target currency of coins, comma-separated if querying more than 1 currency.  *refers to [`/simple/supported_vs_currencies`](/reference/simple-supported-currencies).   For the complete list of fiat currencies supported by this endpoint, see [Fiat Currencies Support List](/docs/fiat-currencies-support). */
    vs_currencies: string;
    /** Include market capitalization.  Default: false */
    include_market_cap?: boolean;
    /** Include 24-hour trading volume.  Default: false */
    include_24hr_vol?: boolean;
    /** Include 24-hour change percentage.  Default: false */
    include_24hr_change?: boolean;
    /** Include last updated price time as a UNIX timestamp.  Default: false */
    include_last_updated_at?: boolean;
    /** Decimal places for currency price value */
    precision?: "full" | "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10" | "11" | "12" | "13" | "14" | "15" | "16" | "17" | "18";
  }) => Promise<SimplePrice>;

  /**
   * To query all the supported coins on CoinGecko with coin ID, name and symbol
   */
  coinsList: (input: {
    /** Include platform and token's contract addresses.  Default: false */
    include_platform?: boolean;
    /** Filter by status of coins.  Default: active */
    status?: "active" | "inactive";
  }) => Promise<CoinsList>;

  /**
   * To query all the metadata (image, websites, socials, description, contract address, etc.) and market data (price, ATH, exchange tickers, etc.) of a coin based on a particular coin ID
   */
  coinsId: (input: {
    /** Coin ID.  *refers to [`/coins/list`](/reference/coins-list) */
    id: string;
    /** Include all localized languages in the response.  Default: true */
    localization?: boolean;
    /** Include tickers data.  Default: true */
    tickers?: boolean;
    /** Include market data.  Default: true */
    market_data?: boolean;
    /** Include community data.  Deprecated: has no effect as of 28 August 2026; the `community_data` object is no longer returned. */
    community_data?: boolean;
    /** Include developer data.  Deprecated: has no effect as of 28 August 2026; the `developer_data` object is no longer returned. */
    developer_data?: boolean;
    /** Include sparkline 7-day data.  Default: false */
    sparkline?: boolean;
    /** Include categories details.  Default: false */
    include_categories_details?: boolean;
    /** Set to `symbol` to display DEX pair base and target as symbols.  Default: `contract_address` */
    dex_pair_format?: "contract_address" | "symbol";
  }) => Promise<CoinsId>;

  /**
   * To query all the supported coins with price, market cap, volume and market related data
   */
  coinsMarkets: (input: {
    /** Target currency of coins and market data.  *refers to [`/simple/supported_vs_currencies`](/reference/simple-supported-currencies) */
    vs_currency: string;
    /** Coins' IDs, comma-separated if querying more than 1 coin.  *refers to [`/coins/list`](/reference/coins-list) */
    ids?: string;
    /** Coins' names, comma-separated if querying more than 1 coin. */
    names?: string;
    /** Coins' symbols, comma-separated if querying more than 1 coin. */
    symbols?: string;
    /** For `symbols` lookups, specify `all` to include all matching tokens.  Default `top` returns top-ranked tokens by market cap or volume. */
    include_tokens?: "top" | "all";
    /** Filter based on coins' category.  *refers to [`/coins/categories/list`](/reference/coins-categories-list) */
    category?: string;
    /** Sort result by field.  Default: market_cap_desc */
    order?: "market_cap_asc" | "market_cap_desc" | "volume_asc" | "volume_desc" | "id_asc" | "id_desc";
    /** Total results per page.  Default: 100  Valid values: 1...250 */
    per_page?: number;
    /** Page through results.  Default: 1 */
    page?: number;
    /** Include sparkline 7-day data.  Default: false */
    sparkline?: boolean;
    /** Include price change percentage timeframe, comma-separated if querying more than 1 timeframe.  Valid values: `1h`, `24h`, `7d`, `14d`, `30d`, `200d`, `1y` */
    price_change_percentage?: string;
    /** Language background.  Default: en */
    locale?: "ar" | "bg" | "cs" | "da" | "de" | "el" | "en" | "es" | "fi" | "fr" | "he" | "hi" | "hr" | "hu" | "id" | "it" | "ja" | "ko" | "lt" | "nl" | "no" | "pl" | "pt" | "ro" | "ru" | "sk" | "sl" | "sv" | "th" | "tr" | "uk" | "vi" | "zh" | "zh-tw";
    /** Decimal places for currency price value */
    precision?: "full" | "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10" | "11" | "12" | "13" | "14" | "15" | "16" | "17" | "18";
    /** Include rehypothecated tokens in results. When true, returns `market_cap_rank_with_rehypothecated` field.  Default: false */
    include_rehypothecated?: boolean;
  }) => Promise<CoinsMarkets>;

  /**
   * To query the coin tickers on both centralized exchange (CEX) and decentralized exchange (DEX) based on a particular coin ID
   */
  coinsIdTickers: (input: {
    /** Coin ID.  *refers to [`/coins/list`](/reference/coins-list) */
    id: string;
    /** Exchange ID.  *refers to [`/exchanges/list`](/reference/exchanges-list) */
    exchange_ids?: string;
    /** Include exchange logo.  Default: false */
    include_exchange_logo?: boolean;
    /** Page through results */
    page?: number;
    /** Sort the order of responses.  Default: volume_desc */
    order?: "last_traded_at_desc" | "last_traded_at_asc" | "volume_desc" | "volume_asc";
    /** Include 2% orderbook depth, i.e. `cost_to_move_up_usd` and `cost_to_move_down_usd`.  Default: false */
    depth?: boolean;
    /** Set to `symbol` to display DEX pair base and target as symbols.  Default: `contract_address` */
    dex_pair_format?: "contract_address" | "symbol";
  }) => Promise<CoinsIdTickers>;

  /**
   * To query the historical data (price, market cap, 24hrs volume, etc.) at a given date for a coin based on a particular coin ID
   */
  coinsIdHistory: (input: {
    /** Coin ID.  *refers to [`/coins/list`](/reference/coins-list). */
    id: string;
    /** The date of data snapshot.  Format: `dd-mm-yyyy` */
    date: string;
    /** Include all the localized languages in response.  Default: true */
    localization?: boolean;
  }) => Promise<CoinsIdHistory>;

  /**
   * To get the historical chart data of a coin including time in UNIX, price, market cap and 24hrs volume based on particular coin ID
   */
  coinsIdMarketChart: (input: {
    /** Coin ID.  *refers to [`/coins/list`](/reference/coins-list). */
    id: string;
    /** Target currency of market data.  *refers to [`/simple/supported_vs_currencies`](/reference/simple-supported-currencies). */
    vs_currency: string;
    /** Data up to number of days ago.  You may use any integer or `max` for number of days. */
    days: string;
    /** Data interval, leave empty for auto granularity. */
    interval?: "hourly" | "daily";
    /** Decimal place for currency price value. */
    precision?: "full" | "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10" | "11" | "12" | "13" | "14" | "15" | "16" | "17" | "18";
  }) => Promise<CoinsMarketChart>;

  /**
   * To get the historical chart data of a coin within certain time range in UNIX along with price, market cap and 24hrs volume based on particular coin ID
   */
  coinsIdMarketChartRange: (input: {
    /** Coin ID.  *refers to [`/coins/list`](/reference/coins-list). */
    id: string;
    /** Target currency of market data.  *refers to [`/simple/supported_vs_currencies`](/reference/simple-supported-currencies). */
    vs_currency: string;
    /** Starting date in UNIX timestamp. */
    from: number;
    /** Ending date in UNIX timestamp. */
    to: number;
    /** Data interval, leave empty for auto granularity. */
    interval?: "hourly" | "daily";
    /** Decimal place for currency price value. */
    precision?: "full" | "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10" | "11" | "12" | "13" | "14" | "15" | "16" | "17" | "18";
  }) => Promise<CoinsMarketChart>;

  /**
   * To get the OHLC chart (Open, High, Low, Close) of a coin based on particular coin ID
   */
  coinsIdOhlc: (input: {
    /** Coin ID.  *refers to [`/coins/list`](/reference/coins-list). */
    id: string;
    /** Target currency of price data.  *refers to [`/simple/supported_vs_currencies`](/reference/simple-supported-currencies). */
    vs_currency: string;
    /** Data up to number of days ago. */
    days: "1" | "7" | "14" | "30" | "90" | "180" | "365";
    /** Decimal place for currency price value. */
    precision?: "full" | "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10" | "11" | "12" | "13" | "14" | "15" | "16" | "17" | "18";
  }) => Promise<CoinsOhlc>;

  /**
   * To query all the metadata (image, websites, socials, description, contract address, etc.) and market data (price, ATH, exchange tickers, etc.) of a coin based on an asset platform and a particular token contract address
   */
  coinsContractAddress: (input: {
    /** Asset platform ID.  *refers to [`/asset_platforms`](/reference/asset-platforms-list). */
    id: string;
    /** The contract address of token. */
    contract_address: string;
  }) => Promise<CoinsContractAddress>;

  /**
   * To get the historical chart data including time in UNIX, price, market cap and 24hrs volume based on asset platform and particular token contract address
   */
  contractAddressMarketChart: (input: {
    /** Asset platform ID.  *refers to [`/asset_platforms`](/reference/asset-platforms-list). */
    id: string;
    /** The contract address of token. */
    contract_address: string;
    /** Target currency of market data.  *refers to [`/simple/supported_vs_currencies`](/reference/simple-supported-currencies). */
    vs_currency: string;
    /** Data up to number of days ago.  You may use any integer or `max` for number of days. */
    days: string;
    /** Data interval, leave empty for auto granularity. */
    interval?: "daily" | "hourly";
    /** Decimal place for currency price value. */
    precision?: "full" | "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10" | "11" | "12" | "13" | "14" | "15" | "16" | "17" | "18";
  }) => Promise<CoinsMarketChart>;

  /**
   * To get the historical chart data within certain time range in UNIX along with price, market cap and 24hrs volume based on asset platform and particular token contract address
   */
  contractAddressMarketChartRange: (input: {
    /** Asset platform ID.  *refers to [`/asset_platforms`](/reference/asset-platforms-list). */
    id: string;
    /** The contract address of token. */
    contract_address: string;
    /** Target currency of market data.  *refers to [`/simple/supported_vs_currencies`](/reference/simple-supported-currencies). */
    vs_currency: string;
    /** Starting date in UNIX timestamp. */
    from: number;
    /** Ending date in UNIX timestamp. */
    to: number;
    /** Decimal place for currency price value. */
    precision?: "full" | "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10" | "11" | "12" | "13" | "14" | "15" | "16" | "17" | "18";
  }) => Promise<CoinsMarketChart>;

  /**
   * To query all the supported asset platforms (blockchain networks) on CoinGecko
   */
  assetPlatformsList: (input: {
    /** Apply relevant filters to results. */
    filter?: "nft";
  }) => Promise<AssetPlatforms>;

  /**
   * To get full list of tokens of a blockchain network (asset platform) that is supported by [Ethereum token list standard](https://tokenlists.org/)
   */
  tokenLists: (input: {
    /** Asset platform ID.  *refers to [`/asset_platforms`](/reference/asset-platforms-list). */
    asset_platform_id: string;
  }) => Promise<TokenLists>;

  /**
   * To query all the supported coins categories on CoinGecko
   */
  coinsCategoriesList: () => Promise<CategoriesList>;

  /**
   * To query all the coins categories with market data (market cap, volume, etc.) on CoinGecko
   */
  coinsCategories: (input: {
    /** Sort results by field.  Default: `market_cap_desc` */
    order?: "market_cap_desc" | "market_cap_asc" | "name_desc" | "name_asc" | "market_cap_change_24h_desc" | "market_cap_change_24h_asc";
  }) => Promise<Categories>;

  /**
   * To query all the supported real world assets (RWAs) on CoinGecko with RWA ID, name and symbol
   */
  rwasList: (input: {
    /** Filter by RWA asset type. */
    asset_type?: "stock" | "commodity" | "etf";
  }) => Promise<RwasList>;

  /**
   * To query all the supported RWAs with price, market cap, volume and market related data
   */
  rwasMarkets: (input: {
    /** Filter by RWA asset type. */
    asset_type?: "stock" | "commodity" | "etf";
    /** RWAs' IDs, comma-separated if querying more than 1 RWA.  *refers to [`/rwas/list`](/reference/rwas-list) */
    ids?: string;
    /** RWAs' names, comma-separated if querying more than 1 RWA. */
    names?: string;
    /** RWAs' symbols, comma-separated if querying more than 1 RWA. */
    symbols?: string;
    /** Filter based on RWAs' issuer.  *refers to [`/rwas/issuers/list`](/reference/rwas-issuers-list) */
    issuer?: string;
    /** Include non-tokenized RWAs, which have no tokenized market data.  Default: false */
    include_non_tokenized?: boolean;
    /** Sort result by field.  Default: market_cap_desc */
    order?: "market_cap_asc" | "market_cap_desc" | "volume_asc" | "volume_desc" | "id_asc" | "id_desc";
    /** Total results per page.  Default: 100  Valid values: 1...250 */
    per_page?: number;
    /** Page through results.  Default: 1 */
    page?: number;
    /** Include sparkline 7-day data.  Default: false */
    sparkline?: boolean;
    /** Include price change percentage timeframe, comma-separated if querying more than 1 timeframe.  Valid values: `1h`, `24h`, `7d`, `14d`, `30d`, `200d`, `1y` */
    price_change_percentage?: string;
    /** Decimal places for currency price value */
    precision?: "full" | "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10" | "11" | "12" | "13" | "14" | "15" | "16" | "17" | "18";
  }) => Promise<RwasMarkets>;

  /**
   * To query all the metadata, market data and tokens of a RWA based on a particular RWA ID
   */
  rwasId: (input: {
    /** RWA ID.  *refers to [`/rwas/list`](/reference/rwas-list) */
    id: string;
    /** Include sparkline 7-day data.  Default: false */
    sparkline?: boolean;
    /** Include tokens data.  Default: false */
    tokens?: boolean;
    /** Include tokenized market data.  Default: false */
    tokenized_market_data?: boolean;
    /** Include perpetuals market data.  Default: false */
    perps_market_data?: boolean;
  }) => Promise<RwasId>;

  /**
   * To query all the supported RWA issuers on CoinGecko
   */
  rwasIssuersList: () => Promise<RwasIssuersList>;

  /**
   * To query the market data (market cap, volume, etc.) and tokens of an issuer based on a particular issuer ID
   */
  rwasIssuersId: (input: {
    /** Issuer ID.  *refers to [`/rwas/issuers/list`](/reference/rwas-issuers-list) */
    id: string;
  }) => Promise<RwasIssuersId>;

  /**
   * To query all the supported exchanges with exchanges' data (ID, name, country, etc.) that have active trading volumes on CoinGecko
   */
  exchanges: (input: {
    /** Total results per page.  Default: 100.  Valid values: 1...250 */
    per_page?: number;
    /** Page through results.  Default: 1 */
    page?: number;
  }) => Promise<Exchanges>;

  /**
   * To query all the supported exchanges with ID and name
   */
  exchangesList: (input: {
    /** Filter by status of exchanges.  Default: `active` */
    status?: "active" | "inactive";
  }) => Promise<ExchangesList>;

  /**
   * To query exchange's data (name, year established, country, etc.), exchange volume in BTC and top 100 tickers based on exchange's ID
   */
  exchangesId: (input: {
    /** Exchange ID.  *refers to [`/exchanges/list`](/reference/exchanges-list). */
    id: string;
    /** Set to `symbol` to display DEX pair base and target as symbols.  Default: `contract_address` */
    dex_pair_format?: "contract_address" | "symbol";
  }) => Promise<ExchangesId>;

  /**
   * To query exchange's tickers based on exchange's ID
   */
  exchangesIdTickers: (input: {
    /** Exchange ID.  *refers to [`/exchanges/list`](/reference/exchanges-list). */
    id: string;
    /** Filter tickers by coin IDs, comma-separated if querying more than 1 coin.  *refers to [`/coins/list`](/reference/coins-list). */
    coin_ids?: string;
    /** Include exchange logo.  Default: false */
    include_exchange_logo?: boolean;
    /** Page through results. */
    page?: number;
    /** Include 2% orderbook depth (cost_to_move_up_usd and cost_to_move_down_usd).  Default: false */
    depth?: boolean;
    /** Sort the order of responses.  Default: `volume_desc` */
    order?: "market_cap_asc" | "market_cap_desc" | "last_traded_at_desc" | "last_traded_at_asc" | "volume_desc" | "volume_asc" | "base_target";
    /** Set to `symbol` to display DEX pair base and target as symbols.  Default: `contract_address` */
    dex_pair_format?: "contract_address" | "symbol";
  }) => Promise<CoinsIdTickers>;

  /**
   * To query the historical volume chart data with time in UNIX and trading volume data in BTC based on exchange's ID
   */
  exchangesIdVolumeChart: (input: {
    /** Exchange ID or derivative exchange ID.  *refers to [`/exchanges/list`](/reference/exchanges-list) or [`/derivatives/exchanges/list`](/reference/derivatives-exchanges-list). */
    id: string;
    /** Data up to number of days ago. */
    days: "1" | "7" | "14" | "30" | "90" | "180" | "365";
  }) => Promise<ExchangeVolumeChart>;

  /**
   * To query all the tickers from derivatives exchanges on CoinGecko
   */
  derivativesTickers: (input: {
    /** Coins' IDs, comma-separated if querying more than 1 coin.  *refers to [`/coins/list`](/reference/coins-list) */
    coin_ids?: string;
    /** RWAs' IDs, comma-separated if querying more than 1 RWA.  *refers to [`/rwas/list`](/reference/rwas-list) */
    rwa_ids?: string;
    /** Derivatives exchanges' IDs, comma-separated if querying more than 1 exchange.  *refers to [`/derivatives/exchanges/list`](/reference/derivatives-exchanges-list) */
    exchange_ids?: string;
    /** Filter by contract type. */
    contract_type?: "perpetual" | "futures";
    /** Page through results.  Default: 1 */
    page?: number;
    /** Total results per page.  Default: 100  Valid values: 1...250 */
    per_page?: number;
    /** Sort result by field. */
    order?: "open_interest_desc" | "open_interest_asc" | "volume_desc" | "volume_asc";
  }) => Promise<DerivativesTickers>;

  /**
   * To query all the supported derivatives underlying assets with ID, name, symbol and underlying type
   */
  derivativesUnderlyingsList: (input: {
    /** Filter by underlying type. */
    underlying_type?: "coin" | "rwa";
  }) => Promise<DerivativesUnderlyingsList>;

  /**
   * To query all the derivatives exchanges with related data (ID, name, open interest, ...) on CoinGecko
   */
  derivativesExchanges: (input: {
    /** Sort order of responses.  Default: `open_interest_btc_desc` */
    order?: "name_asc" | "name_desc" | "open_interest_btc_asc" | "open_interest_btc_desc" | "trade_volume_24h_btc_asc" | "trade_volume_24h_btc_desc";
    /** Total results per page. */
    per_page?: number;
    /** Page through results.  Default value: 1 */
    page?: number;
  }) => Promise<DerivativesExchanges>;

  /**
   * To query the derivatives exchange's related data (name, open interest, trade volume, ...) based on the exchange's ID
   */
  derivativesExchangesId: (input: {
    /** Derivative exchange ID.  *refers to [`/derivatives/exchanges/list`](/reference/derivatives-exchanges-list). */
    id: string;
    /** Include tickers data.  Default: tickers data is not included. */
    include_tickers?: "all" | "unexpired";
  }) => Promise<DerivativesExchangesId>;

  /**
   * To query all the supported derivatives exchanges with ID and name on CoinGecko
   */
  derivativesExchangesList: () => Promise<DerivativesExchangesList>;

  /**
   * To query all the supported entities on CoinGecko with entity ID, name, symbol, country, and FIGI
   */
  entitiesList: (input: {
    /** Filter by entity type. */
    entity_type?: "company" | "government";
    /** Total results per page.  Default value: 100  Valid values: 1...250 */
    per_page?: number;
    /** Page through results.  Default value: 1 */
    page?: number;
  }) => Promise<EntitiesList>;

  /**
   * To query public companies' and governments' cryptocurrency holdings by coin ID
   */
  companiesPublicTreasury: (input: {
    /** Public company or government entity. */
    entity: "companies" | "governments";
    /** Coin ID.  e.g. `bitcoin`, `ethereum`, `solana`, `binancecoin` */
    coin_id: string;
    /** Total results per page.  Default value: 250  Valid values: 1...250 */
    per_page?: number;
    /** Page through results.  Default value: 1 */
    page?: number;
    /** Sort order for results.  Default: `total_holdings_usd_desc` */
    order?: "total_holdings_usd_desc" | "total_holdings_usd_asc";
  }) => Promise<PublicTreasury>;

  /**
   * To query public companies' and governments' cryptocurrency holdings by entity ID
   */
  publicTreasuryEntity: (input: {
    /** Public company or government entity ID.  *refers to [`/entities/list`](/reference/entities-list). */
    entity_id: string;
    /** Include holding amount change for specified timeframes, comma-separated if querying more than 1 timeframe.  Valid values: `7d`, `14d`, `30d`, `90d`, `1y`, `ytd` */
    holding_amount_change?: string;
    /** Include holding change percentage for specified timeframes, comma-separated if querying more than 1 timeframe.  Valid values: `7d`, `14d`, `30d`, `90d`, `1y`, `ytd` */
    holding_change_percentage?: string;
  }) => Promise<PublicTreasuryEntity>;

  /**
   * To query historical cryptocurrency holdings chart of public companies and governments by entity ID and coin ID
   */
  publicTreasuryEntityChart: (input: {
    /** Public company or government entity ID.  *refers to [`/entities/list`](/reference/entities-list). */
    entity_id: string;
    /** Coin ID.  e.g. `bitcoin`, `ethereum`, `solana`, `binancecoin` */
    coin_id: string;
    /** Data up to number of days ago.  Valid values: `7`, `14`, `30`, `90`, `180`, `365` */
    days: string;
    /** Include empty intervals with no transaction data.  Default: `false` */
    include_empty_intervals?: boolean;
  }) => Promise<PublicTreasuryEntityChart>;

  /**
   * To query public companies' and governments' cryptocurrency transaction history by entity ID
   */
  publicTreasuryTransactionHistory: (input: {
    /** Public company or government entity ID.  *refers to [`/entities/list`](/reference/entities-list). */
    entity_id: string;
    /** Total results per page.  Default value: 100  Valid values: 1...250 */
    per_page?: number;
    /** Page through results.  Default value: 1 */
    page?: number;
    /** Sort order of transactions.  Default: `date_desc` */
    order?: "date_desc" | "date_asc" | "holding_net_change_desc" | "holding_net_change_asc" | "transaction_value_usd_desc" | "transaction_value_usd_asc" | "average_cost_desc" | "average_cost_asc";
    /** Filter transactions by coin IDs, comma-separated if querying more than 1 coin.  *refers to [`/coins/list`](/reference/coins-list). */
    coin_ids?: string;
  }) => Promise<PublicTreasuryTransactionHistory>;

  /**
   * To query all supported NFTs with ID, contract address, name, asset platform ID and symbol on CoinGecko
   */
  nftsList: (input: {
    /** Sort order of responses. */
    order?: "h24_volume_usd_asc" | "h24_volume_usd_desc" | "h24_volume_native_asc" | "h24_volume_native_desc" | "floor_price_native_asc" | "floor_price_native_desc" | "market_cap_native_asc" | "market_cap_native_desc" | "market_cap_usd_asc" | "market_cap_usd_desc";
    /** Total results per page.  Valid values: 1...250 */
    per_page?: number;
    /** Page through results. */
    page?: number;
  }) => Promise<NfTsList>;

  /**
   * To query all the NFT data (name, floor price, 24hr volume, ...) based on the NFT collection ID
   */
  nftsId: (input: {
    /** NFT collection ID.  *refers to [`/nfts/list`](/reference/nfts-list). */
    id: string;
  }) => Promise<NftData>;

  /**
   * To query all the NFT data (name, floor price, 24hr volume, ...) based on the NFT collection contract address and respective asset platform
   */
  nftsContractAddress: (input: {
    /** Asset platform ID.  *refers to [`/asset_platforms`](/reference/asset-platforms-list). */
    asset_platform_id: string;
    /** Contract address of the NFT collection. */
    contract_address: string;
  }) => Promise<NftData>;

  /**
   * To query BTC exchange rates with other currencies
   */
  exchangeRates: () => Promise<ExchangeRates>;

  /**
   * To query trending search coins, NFTs and categories on CoinGecko in the last 24 hours
   */
  trendingSearch: () => Promise<TrendingSearch>;

  /**
   * To query cryptocurrency global data including active cryptocurrencies, markets, total crypto market cap and etc
   */
  cryptoGlobal: () => Promise<Global>;

  /**
   * To query top 100 cryptocurrency global decentralized finance (DeFi) data including DeFi market cap, trading volume
   */
  globalDefi: () => Promise<GlobalDeFi>;
};

export * from "./schemas.js";
