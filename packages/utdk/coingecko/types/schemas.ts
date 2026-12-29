export type PingServer = {
  /** API server status message */
  gecko_says: string;
};

export type CoinsList = ({ id: string; symbol: string; name: string; platforms?: { [key: string]: string | null | undefined } })[];

export type Search = {
  coins: ({ id: string; name: string; api_symbol: string; symbol: string; market_cap_rank: number | null; thumb: string; large: string })[];
  rwas: ({ id: string; name: string; symbol: string; asset_type: "stock" | "commodity" | "etf" })[];
  exchanges: ({ id: string; name: string; market_type: string; thumb: string; large: string })[];
  icos: ({ [key: string]: unknown })[];
  categories: ({ id: string; name: string })[];
  nfts: ({ id: string; name: string; symbol: string; thumb: string })[];
};

export type CoinsIdTickers = {
  /** Coin name */
  name: string;
  /** List of tickers */
  tickers: ({ base: string; target: string; market: { name?: string; identifier?: string; has_trading_incentive?: boolean; logo?: string }; last: number; volume: number; cost_to_move_up_usd?: number; cost_to_move_down_usd?: number; converted_last: { btc?: number; eth?: number; usd?: number }; converted_volume: { btc?: number; eth?: number; usd?: number }; trust_score: string | null; bid_ask_spread_percentage: number; timestamp: string; last_traded_at: string; last_fetch_at: string; is_anomaly: boolean; is_stale: boolean; trade_url: string; token_info_url: string | null; coin_id: string; target_coin_id: string; coin_mcap_usd: number })[];
};

export type CoinsIdHistory = {
  /** Coin ID */
  id: string;
  /** Coin symbol */
  symbol: string;
  /** Coin name */
  name: string;
  /** Localized coin names keyed by locale code */
  localization?: { [key: string]: string | undefined };
  /** Coin image URLs */
  image: { thumb?: string; small?: string };
  /** Market data at the given date */
  market_data: { current_price?: { [key: string]: number | undefined }; market_cap?: { [key: string]: number | undefined }; total_volume?: { [key: string]: number | undefined } };
  /** Public interest statistics */
  public_interest_stats: { alexa_rank?: number | null; bing_matches?: number | null };
};

export type CoinsMarketChart = {
  /** Price data points as [timestamp, price] pairs */
  prices: ((number)[])[];
  /** Market cap data points as [timestamp, market_cap] pairs */
  market_caps: ((number)[])[];
  /** Total volume data points as [timestamp, volume] pairs */
  total_volumes: ((number)[])[];
};

/** OHLC data points as [timestamp, open, high, low, close] arrays */
export type CoinsOhlc = ((number)[])[];

export type CoinsContractAddress = {
  /** Coin ID */
  id: string;
  /** Coin symbol */
  symbol: string;
  /** Coin name */
  name: string;
  /** Coin web slug */
  web_slug: string;
  /** Coin asset platform ID */
  asset_platform_id: string | null;
  /** Coin asset platform and contract address */
  platforms: { [key: string]: string | undefined };
  /** Detailed coin asset platform and contract address */
  detail_platforms: { [key: string]: { decimal_place?: number | null; contract_address?: string; geckoterminal_url?: string } | undefined };
  /** Blockchain block time in minutes */
  block_time_in_minutes: number;
  /** Blockchain hashing algorithm */
  hashing_algorithm: string | null;
  /** Coin categories */
  categories: (string)[];
  /** Preview listing coin */
  preview_listing: boolean;
  /** Public notice */
  public_notice: string | null;
  /** Additional notices */
  additional_notices: (string)[];
  /** Whether detailed supply breakdown data is available via /coins/supply_breakdown */
  has_supply_breakdown: boolean;
  /** Coin name localization */
  localization?: { [key: string]: string | undefined };
  /** Coin description */
  description: { [key: string]: string | undefined };
  /** Links */
  links: { homepage?: (string)[]; whitepaper?: string; blockchain_site?: (string)[]; official_forum_url?: (string)[]; chat_url?: (string)[]; announcement_url?: (string)[]; snapshot_url?: string | null; twitter_screen_name?: string; facebook_username?: string; bitcointalk_thread_identifier?: number | null; telegram_channel_identifier?: string; subreddit_url?: string | null; repos_url?: { github?: (string)[]; bitbucket?: (string)[] } };
  /** Coin image URL */
  image: { thumb?: string; small?: string; large?: string };
  /** Country of origin */
  country_origin: string;
  /** Genesis date */
  genesis_date: string | null;
  /** Coin contract address */
  contract_address: string;
  /** Sentiment votes up percentage */
  sentiment_votes_up_percentage: number | null;
  /** Sentiment votes down percentage */
  sentiment_votes_down_percentage: number | null;
  /** Number of users watching this coin in portfolio */
  watchlist_portfolio_users: number;
  /** Market cap rank */
  market_cap_rank: number | null;
  /** Market cap rank including rehypothecated tokens */
  market_cap_rank_with_rehypothecated: number | null;
  /** Market data */
  market_data?: { current_price?: { [key: string]: number | undefined }; total_value_locked?: number | null; mcap_to_tvl_ratio?: number | null; fdv_to_tvl_ratio?: number | null; roi?: { times?: number; currency?: string; percentage?: number } | null; ath?: { [key: string]: number | undefined }; ath_change_percentage?: { [key: string]: number | undefined }; ath_date?: { [key: string]: string | undefined }; atl?: { [key: string]: number | undefined }; atl_change_percentage?: { [key: string]: number | undefined }; atl_date?: { [key: string]: string | undefined }; market_cap?: { [key: string]: number | undefined }; fully_diluted_valuation?: { [key: string]: number | undefined }; market_cap_fdv_ratio?: number; market_cap_rank?: number | null; outstanding_token_value_usd?: number | null; market_cap_rank_with_rehypothecated?: number | null; total_volume?: { [key: string]: number | undefined }; high_24h?: { [key: string]: number | undefined }; low_24h?: { [key: string]: number | undefined }; price_change_24h?: number; price_change_percentage_24h?: number; price_change_percentage_7d?: number; price_change_percentage_14d?: number; price_change_percentage_30d?: number; price_change_percentage_60d?: number; price_change_percentage_200d?: number; price_change_percentage_1y?: number; market_cap_change_24h?: number; market_cap_change_percentage_24h?: number; price_change_24h_in_currency?: { [key: string]: number | undefined }; price_change_percentage_1h_in_currency?: { [key: string]: number | undefined }; price_change_percentage_24h_in_currency?: { [key: string]: number | undefined }; price_change_percentage_7d_in_currency?: { [key: string]: number | undefined }; price_change_percentage_14d_in_currency?: { [key: string]: number | undefined }; price_change_percentage_30d_in_currency?: { [key: string]: number | undefined }; price_change_percentage_60d_in_currency?: { [key: string]: number | undefined }; price_change_percentage_200d_in_currency?: { [key: string]: number | undefined }; price_change_percentage_1y_in_currency?: { [key: string]: number | undefined }; market_cap_change_24h_in_currency?: { [key: string]: number | undefined }; market_cap_change_percentage_24h_in_currency?: { [key: string]: number | undefined }; total_supply?: number; max_supply?: number | null; max_supply_infinite?: boolean; circulating_supply?: number; outstanding_supply?: number | null; last_updated?: string; sparkline_7d?: (number)[] };
  /** Status updates */
  status_updates: ({ description?: string; category?: string; created_at?: string; user?: string; user_title?: string })[];
  /** Last updated timestamp */
  last_updated: string;
  /** Tickers */
  tickers?: ({ base?: string; target?: string; market?: { name?: string; identifier?: string; has_trading_incentive?: boolean }; last?: number; volume?: number; converted_last?: { btc?: number; eth?: number; usd?: number }; converted_volume?: { btc?: number; eth?: number; usd?: number }; trust_score?: string | null; bid_ask_spread_percentage?: number; timestamp?: string; last_traded_at?: string; last_fetch_at?: string; is_anomaly?: boolean; is_stale?: boolean; trade_url?: string; token_info_url?: string | null; coin_id?: string; target_coin_id?: string; coin_mcap_usd?: number })[];
};

export type CoinsId = {
  /** Coin ID */
  id: string;
  /** Coin symbol */
  symbol: string;
  /** Coin name */
  name: string;
  /** Coin web slug */
  web_slug: string;
  /** Coin asset platform ID */
  asset_platform_id: string | null;
  /** Coin asset platform and contract address */
  platforms: { [key: string]: string | undefined };
  /** Detailed coin asset platform and contract address */
  detail_platforms: { [key: string]: { decimal_place?: number | null; contract_address?: string } | undefined };
  /** Blockchain block time in minutes */
  block_time_in_minutes: number;
  /** Blockchain hashing algorithm */
  hashing_algorithm: string | null;
  /** Coin categories */
  categories: (string)[];
  /** Detailed coin categories */
  categories_details?: ({ id?: string; name?: string })[];
  /** Preview listing coin */
  preview_listing: boolean;
  /** Public notice */
  public_notice: string | null;
  /** Additional notices */
  additional_notices: (string)[];
  /** Whether detailed supply breakdown data is available via /coins/supply_breakdown */
  has_supply_breakdown: boolean;
  /** Coin name localization */
  localization?: { [key: string]: string | undefined };
  /** Coin description */
  description: { [key: string]: string | undefined };
  /** Links */
  links: { homepage?: (string)[]; whitepaper?: string; blockchain_site?: (string)[]; official_forum_url?: (string)[]; chat_url?: (string)[]; announcement_url?: (string)[]; snapshot_url?: string | null; twitter_screen_name?: string; facebook_username?: string; bitcointalk_thread_identifier?: number | null; telegram_channel_identifier?: string; subreddit_url?: string; repos_url?: { github?: (string)[]; bitbucket?: (string)[] } };
  /** Coin image URL */
  image: { thumb?: string; small?: string; large?: string };
  /** Country of origin */
  country_origin: string;
  /** Genesis date */
  genesis_date: string | null;
  /** Sentiment votes up percentage */
  sentiment_votes_up_percentage: number | null;
  /** Sentiment votes down percentage */
  sentiment_votes_down_percentage: number | null;
  /** ICO data */
  ico_data?: { ico_start_date?: string; ico_end_date?: string; short_desc?: string; description?: string; links?: { [key: string]: string | undefined }; softcap_currency?: string; hardcap_currency?: string; total_raised_currency?: string; softcap_amount?: number; hardcap_amount?: number; total_raised?: number; quote_pre_sale_currency?: string; base_pre_sale_amount?: number; quote_pre_sale_amount?: number; quote_public_sale_currency?: string; base_public_sale_amount?: number; quote_public_sale_amount?: number; accepting_currencies?: string; country_origin?: string; pre_sale_start_date?: string; pre_sale_end_date?: string; whitelist_url?: string; whitelist_start_date?: string; whitelist_end_date?: string; bounty_detail_url?: string; amount_for_sale?: number; kyc_required?: boolean; whitelist_available?: boolean; pre_sale_available?: boolean; pre_sale_ended?: boolean } | null;
  /** Number of users watching this coin in portfolio */
  watchlist_portfolio_users: number;
  /** Market cap rank */
  market_cap_rank: number | null;
  /** Market cap rank including rehypothecated tokens */
  market_cap_rank_with_rehypothecated: number | null;
  /** Market data */
  market_data?: { current_price?: { [key: string]: number | undefined }; total_value_locked?: number | null; mcap_to_tvl_ratio?: number | null; fdv_to_tvl_ratio?: number | null; roi?: { times?: number; currency?: string; percentage?: number } | null; ath?: { [key: string]: number | undefined }; ath_change_percentage?: { [key: string]: number | undefined }; ath_date?: { [key: string]: string | undefined }; atl?: { [key: string]: number | undefined }; atl_change_percentage?: { [key: string]: number | undefined }; atl_date?: { [key: string]: string | undefined }; market_cap?: { [key: string]: number | undefined }; fully_diluted_valuation?: { [key: string]: number | undefined }; market_cap_fdv_ratio?: number; market_cap_rank?: number | null; outstanding_token_value_usd?: number | null; market_cap_rank_with_rehypothecated?: number | null; total_volume?: { [key: string]: number | undefined }; high_24h?: { [key: string]: number | undefined }; low_24h?: { [key: string]: number | undefined }; price_change_24h?: number; price_change_percentage_24h?: number; price_change_percentage_7d?: number; price_change_percentage_14d?: number; price_change_percentage_30d?: number; price_change_percentage_60d?: number; price_change_percentage_200d?: number; price_change_percentage_1y?: number; market_cap_change_24h?: number; market_cap_change_percentage_24h?: number; price_change_24h_in_currency?: { [key: string]: number | undefined }; price_change_percentage_1h_in_currency?: { [key: string]: number | undefined }; price_change_percentage_24h_in_currency?: { [key: string]: number | undefined }; price_change_percentage_7d_in_currency?: { [key: string]: number | undefined }; price_change_percentage_14d_in_currency?: { [key: string]: number | undefined }; price_change_percentage_30d_in_currency?: { [key: string]: number | undefined }; price_change_percentage_60d_in_currency?: { [key: string]: number | undefined }; price_change_percentage_200d_in_currency?: { [key: string]: number | undefined }; price_change_percentage_1y_in_currency?: { [key: string]: number | undefined }; market_cap_change_24h_in_currency?: { [key: string]: number | undefined }; market_cap_change_percentage_24h_in_currency?: { [key: string]: number | undefined }; total_supply?: number; max_supply?: number | null; max_supply_infinite?: boolean; circulating_supply?: number; outstanding_supply?: number | null; last_updated?: string; sparkline_7d?: (number)[] };
  /** Status updates */
  status_updates: ({ description?: string; category?: string; created_at?: string; user?: string; user_title?: string })[];
  /** Last updated timestamp */
  last_updated: string;
  /** Tickers */
  tickers?: ({ base?: string; target?: string; market?: { name?: string; identifier?: string; has_trading_incentive?: boolean }; last?: number; volume?: number; converted_last?: { btc?: number; eth?: number; usd?: number }; converted_volume?: { btc?: number; eth?: number; usd?: number }; trust_score?: string | null; bid_ask_spread_percentage?: number; timestamp?: string; last_traded_at?: string; last_fetch_at?: string; is_anomaly?: boolean; is_stale?: boolean; trade_url?: string; token_info_url?: string | null; coin_id?: string; target_coin_id?: string; coin_mcap_usd?: number })[];
};

export type CoinsMarkets = ({ id: string; symbol: string; name: string; image: string; current_price: number | null; market_cap: number | null; market_cap_rank: number | null; fully_diluted_valuation: number | null; total_volume: number | null; high_24h: number | null; low_24h: number | null; price_change_24h: number | null; price_change_percentage_24h: number | null; market_cap_change_24h: number | null; market_cap_change_percentage_24h: number | null; circulating_supply: number | null; total_supply: number | null; max_supply: number | null; ath: number | null; ath_change_percentage: number | null; ath_date: string | null; atl: number | null; atl_change_percentage: number | null; atl_date: string | null; roi: { times?: number; currency?: string; percentage?: number } | null; last_updated: string; market_cap_rank_with_rehypothecated?: number | null; sparkline_in_7d?: { price?: (number)[] }; price_change_percentage_1h_in_currency?: number | null; price_change_percentage_24h_in_currency?: number | null; price_change_percentage_7d_in_currency?: number | null; price_change_percentage_14d_in_currency?: number | null; price_change_percentage_30d_in_currency?: number | null; price_change_percentage_200d_in_currency?: number | null; price_change_percentage_1y_in_currency?: number | null })[];

export type SupportedCurrencies = (string)[];

export type SimplePrice = { [key: string]: { usd?: number; usd_market_cap?: number; usd_24h_vol?: number; usd_24h_change?: number; last_updated_at?: number } | undefined };

export type AssetPlatforms = ({ id: string; chain_identifier: number | null; name: string; shortname: string; native_coin_id: string | null; image: { thumb?: string; small?: string; large?: string } })[];

export type TokenLists = {
  /** Token list name */
  name: string;
  /** Token list logo URL */
  logoURI: string;
  /** Token list keywords */
  keywords: (string)[];
  /** Token list generation timestamp */
  timestamp: string;
  /** List of tokens */
  tokens: ({ chainId: number; address: string; name: string; symbol: string; decimals: number; logoURI: string })[];
  /** Token list version */
  version: { major?: number; minor?: number; patch?: number };
};

export type CategoriesList = ({ category_id: string; name: string })[];

export type Categories = ({ id: string; name: string; market_cap: number; market_cap_change_24h: number; content: string; top_3_coins_id: (string)[]; top_3_coins: (string)[]; volume_24h: number; updated_at: string })[];

export type Exchanges = ({ id: string; name: string; year_established: number | null; country: string | null; description: string; url: string; image: string; has_trading_incentive: boolean; trust_score: number | null; trust_score_rank: number | null; trade_volume_24h_btc: number })[];

export type ExchangesList = ({ id: string; name: string })[];

export type ExchangesId = {
  /** Exchange name */
  name: string;
  /** Year the exchange was established */
  year_established: number | null;
  /** Country where the exchange is based */
  country: string | null;
  /** Exchange description */
  description: string;
  /** Exchange website URL */
  url: string;
  /** Exchange logo URL */
  image: string;
  /** Facebook URL */
  facebook_url: string;
  /** Reddit URL */
  reddit_url: string;
  /** Telegram URL */
  telegram_url: string;
  /** Slack URL */
  slack_url: string;
  /** Other URL 1 */
  other_url_1: string;
  /** Other URL 2 */
  other_url_2: string;
  /** Twitter handle */
  twitter_handle: string;
  /** Whether the exchange has trading incentive */
  has_trading_incentive: boolean;
  /** Whether the exchange is centralized */
  centralized: boolean;
  /** Public notice */
  public_notice: string;
  /** Alert notice */
  alert_notice: string;
  /** Exchange trust score */
  trust_score: number | null;
  /** Exchange trust score rank */
  trust_score_rank: number | null;
  /** Number of coins listed */
  coins: number;
  /** Number of trading pairs */
  pairs: number;
  /** Exchange 24h trading volume in BTC */
  trade_volume_24h_btc: number;
  /** Exchange tickers */
  tickers: ({ base?: string; target?: string; market?: { name?: string; identifier?: string; has_trading_incentive?: boolean }; last?: number; volume?: number; converted_last?: { btc?: number; eth?: number; usd?: number }; converted_volume?: { btc?: number; eth?: number; usd?: number }; trust_score?: string | null; bid_ask_spread_percentage?: number; timestamp?: string; last_traded_at?: string; last_fetch_at?: string; is_anomaly?: boolean; is_stale?: boolean; trade_url?: string; token_info_url?: string | null; coin_id?: string; target_coin_id?: string; coin_mcap_usd?: number })[];
  /** Status updates */
  status_updates: ({ description?: string; category?: string; created_at?: string; user?: string; user_title?: string; pin?: boolean; project?: { type?: string; id?: string; name?: string; image?: { thumb?: string; small?: string; large?: string } } })[];
};

/** Volume chart data points as [timestamp, volume_in_btc] pairs */
export type ExchangeVolumeChart = ((number | string)[])[];

export type DerivativesTickers = ({ market: string; symbol: string; index_id: string; coin_id: string | null; rwa_id: string | null; exchange_id: string; price: string; price_percentage_change_24h: number; contract_type: string; index: number; basis: number; spread: number; funding_rate: number; open_interest: number; volume_24h: number; last_traded_at: number; expired_at: number | null })[];

export type DerivativesExchangesId = {
  /** Derivatives exchange name */
  name: string;
  /** Derivatives exchange open interest in BTC */
  open_interest_btc: number | null;
  /** Derivatives exchange trade volume in BTC in 24 hours */
  trade_volume_24h_btc: string;
  /** Number of perpetual pairs in the derivatives exchange */
  number_of_perpetual_pairs: number;
  /** Number of futures pairs in the derivatives exchange */
  number_of_futures_pairs: number;
  /** Derivatives exchange image URL */
  image: string;
  /** Derivatives exchange established year */
  year_established: number | null;
  /** Derivatives exchange incorporated country */
  country: string | null;
  /** Derivatives exchange description */
  description: string;
  /** Derivatives exchange website URL */
  url: string;
  /** Derivative tickers data, available when include_tickers is specified */
  tickers?: ({ symbol: string; base: string; target: string; coin_id: string | null; target_coin_id: string; rwa_id: string | null; trade_url: string; contract_type: string; last: number; h24_percentage_change: number; index: number; index_basis_percentage: number; bid_ask_spread: number; funding_rate: number; open_interest_usd: number; h24_volume: number; converted_volume: { btc?: string; eth?: string; usd?: string }; converted_last: { btc?: string; eth?: string; usd?: string }; last_traded: number; expired_at: number | null })[];
};

export type DerivativesExchanges = ({ name: string; id: string; open_interest_btc: number; trade_volume_24h_btc: string; number_of_perpetual_pairs: number; number_of_futures_pairs: number; image: string; year_established: number | null; country: string | null; description: string; url: string })[];

export type DerivativesExchangesList = ({ id: string; name: string })[];

export type PublicTreasury = { total_holdings: number; total_value_usd: number; market_cap_dominance: number; companies: ({ name: string; symbol: string | null; country: string; total_holdings: number; total_entry_value_usd: number; total_current_value_usd: number; percentage_of_total_supply: number })[] } | { total_holdings: number; total_value_usd: number; market_cap_dominance: number; governments: ({ name: string; symbol: string | null; country: string; total_holdings: number; total_entry_value_usd: number; total_current_value_usd: number; percentage_of_total_supply: number })[] };

export type PublicTreasuryEntity = {
  /** Entity name */
  name: string;
  /** Entity ID */
  id: string;
  /** Entity type: company or government */
  type: string;
  /** Stock market ticker symbol */
  symbol: string | null;
  /** Country code */
  country: string;
  /** Financial Instrument Global Identifier (FIGI) of the entity */
  figi?: string | null;
  /** Official website URL */
  website_url: string;
  /** Official Twitter handle */
  twitter_screen_name: string;
  /** Total current value of all holdings in USD */
  total_treasury_value_usd: number;
  /** Unrealized profit and loss (current value minus total entry value) */
  unrealized_pnl: number;
  /** Market to net asset value ratio */
  m_nav: number;
  /** Total asset value per share in USD */
  total_asset_value_per_share_usd: number;
  /** List of cryptocurrency assets held by the entity */
  holdings: ({ coin_id: string; amount: number; percentage_of_total_supply: number; amount_per_share: number; entity_value_usd_percentage: number; current_value_usd: number; total_entry_value_usd: number; average_entry_value_usd: number; unrealized_pnl: number; holding_amount_change?: { "7d"?: number; "14d"?: number; "30d"?: number; "90d"?: number; "1y"?: number; ytd?: number }; holding_change_percentage?: { "7d"?: number; "14d"?: number; "30d"?: number; "90d"?: number; "1y"?: number; ytd?: number } })[];
};

export type PublicTreasuryEntityChart = {
  /** Historical holdings data as [timestamp, amount] pairs */
  holdings: ((number)[])[];
  /** Historical holdings value in USD as [timestamp, value_usd] pairs */
  holding_value_in_usd: ((number)[])[];
};

export type PublicTreasuryTransactionHistory = {
  transactions: ({ date: number; source_url: string; coin_id: string; type: "buy" | "sell"; holding_net_change: number; transaction_value_usd: number; holding_balance: number; average_entry_value_usd: number })[];
};

export type EntitiesList = ({ id: string; symbol: string; name: string; country: string; figi?: string | null })[];

export type NftData = {
  /** NFT collection ID */
  id: string;
  /** NFT collection web slug */
  web_slug: string;
  /** NFT collection contract address */
  contract_address: string;
  /** NFT collection asset platform ID */
  asset_platform_id: string;
  /** NFT collection name */
  name: string;
  /** NFT collection symbol */
  symbol: string;
  /** NFT collection image URLs */
  image: { small?: string; small_2x?: string };
  /** NFT collection banner image URL */
  banner_image: string;
  /** NFT collection description */
  description: string;
  /** NFT collection native currency */
  native_currency: string;
  /** NFT collection native currency symbol */
  native_currency_symbol: string;
  /** NFT collection market cap rank */
  market_cap_rank: number | null;
  /** NFT collection floor price */
  floor_price: { native_currency?: number; usd?: number };
  /** NFT collection market cap */
  market_cap: { native_currency?: number; usd?: number };
  /** NFT collection volume in 24 hours */
  volume_24h: { native_currency?: number; usd?: number };
  /** NFT collection floor price in USD 24 hours percentage change */
  floor_price_in_usd_24h_percentage_change: number;
  /** NFT collection floor price 24 hours percentage change */
  floor_price_24h_percentage_change: { usd?: number; native_currency?: number };
  /** NFT collection market cap 24 hours percentage change */
  market_cap_24h_percentage_change: { usd?: number; native_currency?: number };
  /** NFT collection volume in 24 hours percentage change */
  volume_24h_percentage_change: { usd?: number; native_currency?: number };
  /** Number of unique addresses owning the NFTs */
  number_of_unique_addresses: number;
  /** Number of unique addresses 24 hours percentage change */
  number_of_unique_addresses_24h_percentage_change: number;
  /** NFT collection volume in USD 24 hours percentage change */
  volume_in_usd_24h_percentage_change: number;
  /** NFT collection total supply */
  total_supply: number;
  /** NFT collection one day sales */
  one_day_sales: number | null;
  /** NFT collection one day sales 24 hours percentage change */
  one_day_sales_24h_percentage_change: number;
  /** NFT collection one day average sale price */
  one_day_average_sale_price: number | null;
  /** NFT collection one day average sale price 24 hours percentage change */
  one_day_average_sale_price_24h_percentage_change: number;
  /** NFT collection links */
  links: { homepage?: string; twitter?: string; discord?: string };
  /** NFT collection floor price 7 days percentage change */
  floor_price_7d_percentage_change: { usd?: number; native_currency?: number };
  /** NFT collection floor price 14 days percentage change */
  floor_price_14d_percentage_change: { usd?: number; native_currency?: number };
  /** NFT collection floor price 30 days percentage change */
  floor_price_30d_percentage_change: { usd?: number; native_currency?: number };
  /** NFT collection floor price 60 days percentage change */
  floor_price_60d_percentage_change: { usd?: number; native_currency?: number };
  /** NFT collection floor price 1 year percentage change */
  floor_price_1y_percentage_change: { usd?: number; native_currency?: number };
  /** NFT collection block explorer links */
  explorers: ({ name?: string; link?: string })[];
  /** NFT collection user favorites count */
  user_favorites_count: number;
  /** NFT collection all time highs */
  ath: { native_currency?: number; usd?: number };
  /** NFT collection all time highs change percentage */
  ath_change_percentage: { native_currency?: number; usd?: number };
  /** NFT collection all time highs date */
  ath_date: { native_currency?: string; usd?: string };
};

export type NfTsList = ({ id: string; contract_address: string; name: string; asset_platform_id: string; symbol: string })[];

export type Global = {
  data: { active_cryptocurrencies: number; upcoming_icos: number; ongoing_icos: number; ended_icos: number; markets: number; total_market_cap: { [key: string]: number | undefined }; total_volume: { [key: string]: number | undefined }; market_cap_percentage: { [key: string]: number | undefined }; market_cap_change_percentage_24h_usd: number; volume_change_percentage_24h_usd: number; updated_at: number; fear_and_greed_index?: { value: number; sentiment: "extreme_fear" | "fear" | "neutral" | "greed" | "extreme_greed" } };
};

export type GlobalDeFi = {
  data: { defi_market_cap: string; eth_market_cap: string; defi_to_eth_ratio: string; trading_volume_24h: string; defi_dominance: string; top_coin_name: string; top_coin_defi_dominance: number };
};

export type TrendingSearch = {
  coins: ({ item: { id: string; coin_id: number; name: string; symbol: string; market_cap_rank: number; thumb: string; small: string; large: string; slug: string; price_btc: number; score: number; data: { price: number; price_btc: string; price_change_percentage_24h: { [key: string]: number | undefined }; market_cap: string; market_cap_btc: string; total_volume: string; total_volume_btc: string; sparkline: string; content: { title?: string; description?: string } | null } } })[];
  nfts: ({ id: string; name: string; symbol: string; thumb: string; nft_contract_id: number; native_currency_symbol: string; floor_price_in_native_currency: number; floor_price_24h_percentage_change: number; data: { floor_price: string; floor_price_in_usd_24h_percentage_change: string; h24_volume: string; h24_average_sale_price: string; sparkline: string; content: { title?: string; description?: string } | null } })[];
  categories: ({ id: number; name: string; top_3_coins_images: (string)[]; market_cap_1h_change: number; slug: string; coins_count: string; data: { market_cap: number; market_cap_btc: number; total_volume: number; total_volume_btc: number; market_cap_change_percentage_24h: { [key: string]: number | undefined }; sparkline: string } })[];
};

export type ExchangeRates = {
  /** Exchange rates keyed by currency code */
  rates: { [key: string]: { name: string; unit: string; value: number; type: string } | undefined };
};

export type RwasList = ({ id: string; symbol: string; name: string; asset_type: "stock" | "commodity" | "etf" })[];

export type RwasMarkets = ({ id: string; symbol: string; name: string; asset_type: "stock" | "commodity" | "etf"; image: string; tokenized_market_data: { current_price?: number | null; market_cap?: number | null; total_volume?: number | null; high_24h?: number | null; low_24h?: number | null; price_change_24h?: number | null; price_change_percentage_24h?: number | null; market_cap_change_24h?: number | null; market_cap_change_percentage_24h?: number | null; last_updated?: string; sparkline_in_7d?: { price?: (number)[] }; price_change_percentage_1h_in_currency?: number | null; price_change_percentage_24h_in_currency?: number | null; price_change_percentage_7d_in_currency?: number | null; price_change_percentage_14d_in_currency?: number | null; price_change_percentage_30d_in_currency?: number | null; price_change_percentage_200d_in_currency?: number | null; price_change_percentage_1y_in_currency?: number | null } })[];

export type RwasId = {
  /** RWA ID */
  id: string;
  /** RWA symbol */
  symbol: string;
  /** RWA name */
  name: string;
  /** RWA asset type */
  asset_type: "stock" | "commodity" | "etf";
  /** Image URLs of one of the RWA's tokens */
  image: { thumb?: string; small?: string; large?: string };
  /** RWA web slug */
  web_slug: string;
  /** Tokens tracking this RWA */
  tokens?: ({ id?: string; symbol?: string; name?: string; platforms?: { [key: string]: string | undefined }; issuer_details?: { id?: string; name?: string }; perps_market_data?: { volume_24h?: number | null; open_interest_24h?: number | null } })[];
  /** Aggregated tokenized market data */
  tokenized_market_data?: { current_price?: number | null; market_cap?: number | null; total_volume?: number | null; high_24h?: number | null; low_24h?: number | null; price_change_24h?: number | null; price_change_percentage_24h?: number | null; market_cap_change_24h?: number | null; market_cap_change_percentage_24h?: number | null; last_updated?: string; sparkline_in_7d?: { price?: (number)[] }; price_change_percentage_1h_in_currency?: number | null; price_change_percentage_24h_in_currency?: number | null; price_change_percentage_7d_in_currency?: number | null; price_change_percentage_14d_in_currency?: number | null; price_change_percentage_30d_in_currency?: number | null; price_change_percentage_200d_in_currency?: number | null; price_change_percentage_1y_in_currency?: number | null };
  /** Aggregated perpetuals market data */
  perps_market_data?: { volume_24h?: number | null; open_interest_24h?: number | null };
  /** Last updated timestamp */
  last_updated: string;
};

export type RwasIssuersList = ({ id: string; name: string })[];

export type RwasIssuersId = {
  /** Issuer ID */
  id: string;
  /** Issuer name */
  name: string;
  /** Issuer market cap in USD */
  market_cap: number | null;
  /** 24-hour issuer market cap change in USD */
  market_cap_change_24h: number | null;
  /** 24-hour issuer trading volume in USD */
  volume_24h: number | null;
  /** Issuer image URLs */
  image?: { thumb?: string; small?: string; large?: string };
  /** Tokens issued by this issuer */
  tokens?: ({ id?: string; symbol?: string; name?: string; platforms?: { [key: string]: string | undefined } })[];
  /** Issuer last updated timestamp */
  updated_at: string;
};

export type DerivativesUnderlyingsList = ({ id: string; symbol: string; name: string; underlying_type: "coin" | "rwa" })[];
