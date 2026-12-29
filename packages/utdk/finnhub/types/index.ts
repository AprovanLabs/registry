import type { BasicFinancials, CompanyNews, CompanyProfile2, CountryMetadata, CryptoCandles, CryptoProfile, CryptoSymbol, EarningResult, EarningsCalendar, EconomicCalendar, Filing, FinancialsAsReported, ForexCandles, ForexSymbol, Forexrates, IndicesConstituents, InsiderSentiments, InsiderTransactions, IpoCalendar, MarketHoliday, MarketNews, MarketStatus, Quote, RecommendationTrend, StockCandles, StockSymbol, SymbolLookup, UsptoPatentResult } from "./schemas.js";

export type FinnhubClient = {
  /**
   * Search for best-matching symbols based on your query. You can input anything from symbol, security's name to ISIN and Cusip.
   */
  symbolSearch: (input: {
    /** Query text can be symbol, name, isin, or cusip. */
    q: string;
    /** Exchange limit. */
    exchange?: string;
  }) => Promise<SymbolLookup>;

  /**
   * List supported stocks. We use the following symbology to identify stocks on Finnhub <code>Exchange_Ticker.Exchange_Code</code>. A list of supported exchange codes can be found <a href="https://docs.google.com/spreadsheets/d/1I3pBxjfXB056-g_JYf_6o3Rns3BV2kMGG1nCatb91ls/edit?usp=sharing" target="_blank">here</a>.
   */
  stockSymbols: (input: {
    /** Exchange you want to get the list of symbols from. List of exchange codes can be found <a href="https://docs.google.com/spreadsheets/d/1I3pBxjfXB056-g_JYf_6o3Rns3BV2kMGG1nCatb91ls/edit?usp=sharing" target="_blank">here</a>. */
    exchange: string;
    /** Filter by MIC code. */
    mic?: string;
    /** Filter by security type used by OpenFigi standard. */
    securityType?: string;
    /** Filter by currency. */
    currency?: string;
  }) => Promise<(StockSymbol)[]>;

  /**
   * Get current market status for global exchanges (whether exchanges are open or close).
   */
  marketStatus: (input: {
    /** Exchange code. */
    exchange: string;
  }) => Promise<MarketStatus>;

  /**
   * Get a list of holidays for global exchanges.
   */
  marketHoliday: (input: {
    /** Exchange code. */
    exchange: string;
  }) => Promise<MarketHoliday>;

  /**
   * Get general information of a company. You can query by symbol, ISIN or CUSIP. This is the free version of <a href="#company-profile">Company Profile</a>.
   */
  companyProfile2: (input: {
    /** Symbol of the company: AAPL e.g. */
    symbol?: string;
    /** ISIN */
    isin?: string;
    /** CUSIP */
    cusip?: string;
  }) => Promise<CompanyProfile2>;

  /**
   * Get latest market news.
   */
  marketNews: (input: {
    /** This parameter can be 1 of the following values <code>general, forex, crypto, merger</code>. */
    category: string;
    /** Use this field to get only news after this ID. Default to 0 */
    minId?: number;
  }) => Promise<(MarketNews)[]>;

  /**
   * List latest company news by symbol. This endpoint is only available for North American companies.
   */
  companyNews: (input: {
    /** Company symbol. */
    symbol: string;
    /** From date <code>YYYY-MM-DD</code>. */
    from: string;
    /** To date <code>YYYY-MM-DD</code>. */
    to: string;
  }) => Promise<(CompanyNews)[]>;

  /**
   * Get company peers. Return a list of peers operating in the same country and sector/industry.
   */
  companyPeers: (input: {
    /** Symbol of the company: AAPL. */
    symbol: string;
    /** Specify the grouping criteria for choosing peers.Supporter values: <code>sector</code>, <code>industry</code>, <code>subIndustry</code>. Default to <code>subIndustry</code>. */
    grouping?: string;
  }) => Promise<(string)[]>;

  /**
   * Get company basic financials such as margin, P/E ratio, 52-week high/low etc.
   */
  companyBasicFinancials: (input: {
    /** Symbol of the company: AAPL. */
    symbol: string;
    /** Metric type. Can be 1 of the following values <code>all</code> */
    metric: string;
  }) => Promise<BasicFinancials>;

  /**
   * Company insider transactions data sourced from <code>Form 3,4,5</code>, SEDI and relevant companies' filings. This endpoint covers US, UK, Canada, Australia, India, and all major EU markets. Limit to 100 transactions per API call.
   */
  insiderTransactions: (input: {
    /** Symbol of the company: AAPL. Leave this param blank to get the latest transactions. */
    symbol: string;
    /** From date: 2020-03-15. */
    from?: string;
    /** To date: 2020-03-16. */
    to?: string;
  }) => Promise<InsiderTransactions>;

  /**
   * Get insider sentiment data for US companies calculated using method discussed <a href="https://medium.com/@stock-api/finnhub-insiders-sentiment-analysis-cc43f9f64b3a" target="_blank">here</a>. The MSPR ranges from -100 for the most negative to 100 for the most positive which can signal price changes in the coming 30-90 days.
   */
  insiderSentiment: (input: {
    /** Symbol of the company: AAPL. */
    symbol: string;
    /** From date: 2020-03-15. */
    from: string;
    /** To date: 2020-03-16. */
    to: string;
  }) => Promise<InsiderSentiments>;

  /**
   * Get financials as reported. This data is available for bulk download on <a href="https://www.kaggle.com/finnhub/reported-financials" target="_blank">Kaggle SEC Financials database</a>.
   */
  financialsReported: (input: {
    /** Symbol. */
    symbol?: string;
    /** CIK. */
    cik?: string;
    /** Access number of a specific report you want to retrieve financials from. */
    accessNumber?: string;
    /** Frequency. Can be either <code>annual</code> or <code>quarterly</code>. Default to <code>annual</code>. */
    freq?: string;
    /** From date <code>YYYY-MM-DD</code>. Filter for endDate. */
    from?: string;
    /** To date <code>YYYY-MM-DD</code>. Filter for endDate. */
    to?: string;
  }) => Promise<FinancialsAsReported>;

  /**
   * List company's filing. Limit to 250 documents at a time. This data is available for bulk download on <a href="https://www.kaggle.com/finnhub/sec-filings" target="_blank">Kaggle SEC Filings database</a>.
   */
  filings: (input: {
    /** Symbol. Leave <code>symbol</code>,<code>cik</code> and <code>accessNumber</code> empty to list latest filings. */
    symbol?: string;
    /** CIK. */
    cik?: string;
    /** Access number of a specific report you want to retrieve data from. */
    accessNumber?: string;
    /** Filter by form. You can use this value <code>NT 10-K</code> to find non-timely filings for a company. */
    form?: string;
    /** From date: 2023-03-15. */
    from?: string;
    /** To date: 2023-03-16. */
    to?: string;
  }) => Promise<(Filing)[]>;

  /**
   * Get recent and upcoming IPO.
   */
  ipoCalendar: (input: {
    /** From date: 2020-03-15. */
    from: string;
    /** To date: 2020-03-16. */
    to: string;
  }) => Promise<IpoCalendar>;

  /**
   * Get latest analyst recommendation trends for a company.
   */
  recommendationTrends: (input: {
    /** Symbol of the company: AAPL. */
    symbol: string;
  }) => Promise<(RecommendationTrend)[]>;

  /**
   * Get company historical quarterly earnings surprise going back to 2000.
   */
  companyEarnings: (input: {
    /** Symbol of the company: AAPL. */
    symbol: string;
    /** Limit number of period returned. Leave blank to get the full history. */
    limit?: number;
  }) => Promise<(EarningResult)[]>;

  /**
   * Get historical and coming earnings release. EPS and Revenue in this endpoint are non-GAAP, which means they are adjusted to exclude some one-time or unusual items. This is the same data investors usually react to and talked about on the media. Estimates are sourced from both sell-side and buy-side analysts.
   */
  earningsCalendar: (input: {
    /** From date: 2020-03-15. */
    from?: string;
    /** To date: 2020-03-16. */
    to?: string;
    /** Filter by symbol: AAPL. */
    symbol?: string;
    /** Set to <code>true</code> to include international markets. Default value is <code>false</code> */
    international?: boolean;
  }) => Promise<EarningsCalendar>;

  /**
   * <p>Get real-time quote data for US stocks. Constant polling is not recommended. Use websocket if you need real-time updates.</p><p>Real-time stock prices for international markets are supported for Enterprise clients via our partner's feed. <a href="mailto:support@finnhub.io">Contact Us</a> to learn more.</p>
   */
  quote: (input: {
    /** Symbol */
    symbol: string;
  }) => Promise<Quote>;

  /**
   * <p>Get candlestick data (OHLCV) for stocks.</p><p>Daily data will be adjusted for Splits. Intraday data will remain unadjusted. Only 1 month of intraday will be returned at a time. If you need more historical intraday data, please use the from and to params iteratively to request more data.</p>
   */
  stockCandles: (input: {
    /** Symbol. */
    symbol: string;
    /** Supported resolution includes <code>1, 5, 15, 30, 60, D, W, M </code>.Some timeframes might not be available depending on the exchange. */
    resolution: string;
    /** UNIX timestamp. Interval initial value. */
    from: number;
    /** UNIX timestamp. Interval end value. */
    to: number;
  }) => Promise<StockCandles>;

  /**
   * Get a list of index's constituents. A list of supported indices for this endpoint can be found <a href="/api/v1/index/list?token=" target="_blank">here</a>.
   */
  indicesConstituents: (input: {
    /** symbol */
    symbol: string;
  }) => Promise<IndicesConstituents>;

  /**
   * List supported forex exchanges
   */
  forexExchanges: () => Promise<(string)[]>;

  /**
   * List supported forex symbols.
   */
  forexSymbols: (input: {
    /** Exchange you want to get the list of symbols from. */
    exchange: string;
  }) => Promise<(ForexSymbol)[]>;

  /**
   * Get candlestick data for forex symbols.
   */
  forexCandles: (input: {
    /** Use symbol returned in <code>/forex/symbol</code> endpoint for this field. */
    symbol: string;
    /** Supported resolution includes <code>1, 5, 15, 30, 60, D, W, M </code>.Some timeframes might not be available depending on the exchange. */
    resolution: string;
    /** UNIX timestamp. Interval initial value. */
    from: number;
    /** UNIX timestamp. Interval end value. */
    to: number;
  }) => Promise<ForexCandles>;

  /**
   * Get rates for all forex pairs. Ideal for currency conversion
   */
  forexRates: (input: {
    /** Base currency. Default to EUR. */
    base?: string;
    /** Date. Leave blank to get the latest data. */
    date?: string;
  }) => Promise<Forexrates>;

  /**
   * List supported crypto exchanges
   */
  cryptoExchanges: () => Promise<(string)[]>;

  /**
   * List supported crypto symbols by exchange
   */
  cryptoSymbols: (input: {
    /** Exchange you want to get the list of symbols from. */
    exchange: string;
  }) => Promise<(CryptoSymbol)[]>;

  /**
   * Get crypto's profile.
   */
  cryptoProfile: (input: {
    /** Crypto symbol such as BTC or ETH. */
    symbol: string;
  }) => Promise<CryptoProfile>;

  /**
   * Get candlestick data for crypto symbols.
   */
  cryptoCandles: (input: {
    /** Use symbol returned in <code>/crypto/symbol</code> endpoint for this field. */
    symbol: string;
    /** Supported resolution includes <code>1, 5, 15, 30, 60, D, W, M </code>.Some timeframes might not be available depending on the exchange. */
    resolution: string;
    /** UNIX timestamp. Interval initial value. */
    from: number;
    /** UNIX timestamp. Interval end value. */
    to: number;
  }) => Promise<CryptoCandles>;

  /**
   * List USPTO patents for companies. Limit to 250 records per API call.
   */
  stockUsptoPatent: (input: {
    /** Symbol. */
    symbol: string;
    /** From date <code>YYYY-MM-DD</code>. */
    from: string;
    /** To date <code>YYYY-MM-DD</code>. */
    to: string;
  }) => Promise<UsptoPatentResult>;

  /**
   * List all countries and metadata.
   */
  country: () => Promise<(CountryMetadata)[]>;

  /**
   * <p>Get recent and upcoming economic releases.</p><p>Historical events and surprises are available for Enterprise clients.</p>
   */
  economicCalendar: (input: {
    /** From date <code>YYYY-MM-DD</code>. */
    from?: string;
    /** To date <code>YYYY-MM-DD</code>. */
    to?: string;
  }) => Promise<EconomicCalendar>;
};

export * from "./schemas.js";
