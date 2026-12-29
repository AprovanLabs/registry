export type StockSymbol = {
  /** Symbol description */
  description?: string;
  /** Display symbol name. */
  displaySymbol?: string;
  /** Unique symbol used to identify this symbol used in <code>/stock/candle</code> endpoint. */
  symbol?: string;
  /** Security type. */
  type?: string;
  /** Primary exchange's MIC. */
  mic?: string;
  /** FIGI identifier. */
  figi?: string;
  /** Global Share Class FIGI. */
  shareClassFIGI?: string;
  /** Price's currency. This might be different from the reporting currency of fundamental data. */
  currency?: string;
  /** Alternative ticker for exchanges with multiple tickers for 1 stock such as BSE. */
  symbol2?: string;
  /** ISIN. This field is only available for EU stocks and selected Asian markets. Entitlement from Finnhub is required to access this field. */
  isin?: string;
};

export type SymbolLookup = {
  /** Array of search results. */
  result?: (SymbolLookupInfo)[];
  /** Number of results. */
  count?: number;
};

export type SymbolLookupInfo = {
  /** Symbol description */
  description?: string;
  /** Display symbol name. */
  displaySymbol?: string;
  /** Unique symbol used to identify this symbol used in <code>/stock/candle</code> endpoint. */
  symbol?: string;
  /** Security type. */
  type?: string;
};

export type MarketStatus = {
  /** Exchange. */
  exchange?: string;
  /** Timezone. */
  timezone?: string;
  /** Market session. Can be 1 of the following values: <code>pre-market</code>,<code>regular</code>,<code>post-market</code> or <code>null</code> if the market is closed. */
  session?: string;
  /** Holiday event. */
  holiday?: string;
  /** Whether the market is open at the moment. */
  isOpen?: boolean;
  /** Current timestamp. */
  t?: number;
};

export type MarketHolidayData = {
  /** Holiday's name. */
  eventName?: string;
  /** Date. */
  atDate?: string;
  /** Trading hours for this day if the market is partially closed only. */
  tradingHour?: string;
};

export type MarketHoliday = {
  /** Timezone. */
  timezone?: string;
  /** Exchange. */
  exchange?: string;
  /** Array of holidays. */
  data?: (MarketHolidayData)[];
};

export type CompanyProfile2 = {
  /** Country of company's headquarter. */
  country?: string;
  /** Currency used in company filings. */
  currency?: string;
  /** Listed exchange. */
  exchange?: string;
  /** Company name. */
  name?: string;
  /** Company symbol/ticker as used on the listed exchange. */
  ticker?: string;
  /** IPO date. */
  ipo?: string;
  /** Market Capitalization. */
  marketCapitalization?: number;
  /** Number of oustanding shares. */
  shareOutstanding?: number;
  /** Logo image. */
  logo?: string;
  /** Company phone number. */
  phone?: string;
  /** Company website. */
  weburl?: string;
  /** Finnhub industry classification. */
  finnhubIndustry?: string;
};

export type MarketNews = {
  /** News category. */
  category?: string;
  /** Published time in UNIX timestamp. */
  datetime?: number;
  /** News headline. */
  headline?: string;
  /** News ID. This value can be used for <code>minId</code> params to get the latest news only. */
  id?: number;
  /** Thumbnail image URL. */
  image?: string;
  /** Related stocks and companies mentioned in the article. */
  related?: string;
  /** News source. */
  source?: string;
  /** News summary. */
  summary?: string;
  /** URL of the original article. */
  url?: string;
};

export type CompanyNews = {
  /** News category. */
  category?: string;
  /** Published time in UNIX timestamp. */
  datetime?: number;
  /** News headline. */
  headline?: string;
  /** News ID. This value can be used for <code>minId</code> params to get the latest news only. */
  id?: number;
  /** Thumbnail image URL. */
  image?: string;
  /** Related stocks and companies mentioned in the article. */
  related?: string;
  /** News source. */
  source?: string;
  /** News summary. */
  summary?: string;
  /** URL of the original article. */
  url?: string;
};

export type MetricSeriesMap = { [key: string]: unknown };

export type MetricMap = { [key: string]: unknown };

export type BasicFinancials = {
  /** Symbol of the company. */
  symbol?: string;
  /** Metric type. */
  metricType?: string;
  /** Map key-value pair of time-series ratios. */
  series?: MetricSeriesMap;
  /** Map key-value pair of key ratios and metrics. */
  metric?: MetricMap;
};

export type Transactions = {
  /** Symbol. */
  symbol?: string;
  /** Insider's name. */
  name?: string;
  /** Number of shares held after the transaction. */
  share?: number;
  /** Number of share changed from the last period. A positive value suggests a <code>BUY</code> transaction. A negative value suggests a <code>SELL</code> transaction. */
  change?: number;
  /** Filing date. */
  filingDate?: string;
  /** Transaction date. */
  transactionDate?: string;
  /** Average transaction price. */
  transactionPrice?: number;
  /** Transaction code. A list of codes and their meanings can be found <a href="https://www.sec.gov/about/forms/form4data.pdf" target="_blank" rel="noopener">here</a>. */
  transactionCode?: string;
};

export type InsiderTransactions = {
  /** Symbol of the company. */
  symbol?: string;
  /** Array of insider transactions. */
  data?: (Transactions)[];
};

export type InsiderSentimentsData = {
  /** Symbol. */
  symbol?: string;
  /** Year. */
  year?: number;
  /** Month. */
  month?: number;
  /** Net buying/selling from all insiders' transactions. */
  change?: number;
  /** Monthly share purchase ratio. */
  mspr?: number;
};

export type InsiderSentiments = {
  /** Symbol of the company. */
  symbol?: string;
  /** Array of sentiment data. */
  data?: (InsiderSentimentsData)[];
};

export type ReportDataMap = { [key: string]: unknown };

export type Report = {
  /** Access number. */
  accessNumber?: string;
  /** Symbol. */
  symbol?: string;
  /** CIK. */
  cik?: string;
  /** Year. */
  year?: number;
  /** Quarter. */
  quarter?: number;
  /** Form type. */
  form?: string;
  /** Period start date <code>%Y-%m-%d %H:%M:%S</code>. */
  startDate?: string;
  /** Period end date <code>%Y-%m-%d %H:%M:%S</code>. */
  endDate?: string;
  /** Filed date <code>%Y-%m-%d %H:%M:%S</code>. */
  filedDate?: string;
  /** Accepted date <code>%Y-%m-%d %H:%M:%S</code>. */
  acceptedDate?: string;
  /** Report data. */
  report?: ReportDataMap;
};

export type FinancialsAsReported = {
  /** Symbol */
  symbol?: string;
  /** CIK */
  cik?: string;
  /** Array of filings. */
  data?: (Report)[];
};

export type Filing = {
  /** Access number. */
  accessNumber?: string;
  /** Symbol. */
  symbol?: string;
  /** CIK. */
  cik?: string;
  /** Form type. */
  form?: string;
  /** Filed date <code>%Y-%m-%d %H:%M:%S</code>. */
  filedDate?: string;
  /** Accepted date <code>%Y-%m-%d %H:%M:%S</code>. */
  acceptedDate?: string;
  /** Report's URL. */
  reportUrl?: string;
  /** Filing's URL. */
  filingUrl?: string;
};

export type IpoEvent = {
  /** Symbol. */
  symbol?: string;
  /** IPO date. */
  date?: string;
  /** Exchange. */
  exchange?: string;
  /** Company's name. */
  name?: string;
  /** IPO status. Can take 1 of the following values: <code>expected</code>,<code>priced</code>,<code>withdrawn</code>,<code>filed</code> */
  status?: string;
  /** Projected price or price range. */
  price?: string;
  /** Number of shares offered during the IPO. */
  numberOfShares?: number;
  /** Total shares value. */
  totalSharesValue?: number;
};

export type IpoCalendar = {
  /** Array of IPO events. */
  ipoCalendar?: (IpoEvent)[];
};

export type RecommendationTrend = {
  /** Company symbol. */
  symbol?: string;
  /** Number of recommendations that fall into the Buy category */
  buy?: number;
  /** Number of recommendations that fall into the Hold category */
  hold?: number;
  /** Updated period */
  period?: string;
  /** Number of recommendations that fall into the Sell category */
  sell?: number;
  /** Number of recommendations that fall into the Strong Buy category */
  strongBuy?: number;
  /** Number of recommendations that fall into the Strong Sell category */
  strongSell?: number;
};

export type EarningResult = {
  /** Actual earning result. */
  actual?: number;
  /** Estimated earning. */
  estimate?: number;
  /** Surprise - The difference between actual and estimate. */
  surprise?: number;
  /** Surprise percent. */
  surprisePercent?: number;
  /** Reported period. */
  period?: string;
  /** Company symbol. */
  symbol?: string;
  /** Fiscal year. */
  year?: number;
  /** Fiscal quarter. */
  quarter?: number;
};

export type EarningRelease = {
  /** Symbol. */
  symbol?: string;
  /** Date. */
  date?: string;
  /** Indicates whether the earnings is announced before market open(<code>bmo</code>), after market close(<code>amc</code>), or during market hour(<code>dmh</code>). */
  hour?: string;
  /** Earnings year. */
  year?: number;
  /** Earnings quarter. */
  quarter?: number;
  /** EPS estimate. */
  epsEstimate?: number;
  /** EPS actual. */
  epsActual?: number;
  /** Revenue estimate including Finnhub's proprietary estimates. */
  revenueEstimate?: number;
  /** Revenue actual. */
  revenueActual?: number;
};

export type EarningsCalendar = {
  /** Array of earnings release. */
  earningsCalendar?: (EarningRelease)[];
};

export type Quote = {
  /** Open price of the day */
  o?: number;
  /** High price of the day */
  h?: number;
  /** Low price of the day */
  l?: number;
  /** Current price */
  c?: number;
  /** Previous close price */
  pc?: number;
  /** Change */
  d?: number;
  /** Percent change */
  dp?: number;
};

export type StockCandles = {
  /** List of open prices for returned candles. */
  o?: (number)[];
  /** List of high prices for returned candles. */
  h?: (number)[];
  /** List of low prices for returned candles. */
  l?: (number)[];
  /** List of close prices for returned candles. */
  c?: (number)[];
  /** List of volume data for returned candles. */
  v?: (number)[];
  /** List of timestamp for returned candles. */
  t?: (number)[];
  /** Status of the response. This field can either be ok or no_data. */
  s?: string;
};

export type IndicesConstituents = {
  /** Index's symbol. */
  symbol?: string;
  /** Array of constituents. */
  constituents?: (string)[];
  /** Array of constituents' details. */
  constituentsBreakdown?: (IndicesConstituentsBreakdown)[];
};

export type IndicesConstituentsBreakdown = {
  /** Symbol. */
  symbol?: string;
  /** Name. */
  name?: string;
  /** ISIN. */
  isin?: string;
  /** Cusip. */
  cusip?: string;
  /** Global Share Class FIGI. */
  shareClassFIGI?: string;
  /** Weight. */
  weight?: number;
};

export type ForexSymbol = {
  /** Symbol description */
  description?: string;
  /** Display symbol name. */
  displaySymbol?: string;
  /** Unique symbol used to identify this symbol used in <code>/forex/candle</code> endpoint. */
  symbol?: string;
};

export type ForexCandles = {
  /** List of open prices for returned candles. */
  o?: (number)[];
  /** List of high prices for returned candles. */
  h?: (number)[];
  /** List of low prices for returned candles. */
  l?: (number)[];
  /** List of close prices for returned candles. */
  c?: (number)[];
  /** List of volume data for returned candles. */
  v?: (number)[];
  /** List of timestamp for returned candles. */
  t?: (number)[];
  /** Status of the response. This field can either be ok or no_data. */
  s?: string;
};

export type ForexRate = { [key: string]: unknown };

export type Forexrates = {
  /** Base currency. */
  base?: string;
  /** A map of base/quote rates for all currency pair. */
  quote?: ForexRate;
};

export type CryptoSymbol = {
  /** Symbol description */
  description?: string;
  /** Display symbol name. */
  displaySymbol?: string;
  /** Unique symbol used to identify this symbol used in <code>/crypto/candle</code> endpoint. */
  symbol?: string;
};

export type CryptoProfile = {
  /** Long name. */
  longName?: string;
  /** Name. */
  name?: string;
  /** Description. */
  description?: string;
  /** Project's website. */
  website?: string;
  /** Market capitalization. */
  marketCap?: number;
  /** Total supply. */
  totalSupply?: number;
  /** Max supply. */
  maxSupply?: number;
  /** Circulating supply. */
  circulatingSupply?: number;
  /** Logo image. */
  logo?: string;
  /** Launch date. */
  launchDate?: string;
  /** Proof type. */
  proofType?: string;
};

export type CryptoCandles = {
  /** List of open prices for returned candles. */
  o?: (number)[];
  /** List of high prices for returned candles. */
  h?: (number)[];
  /** List of low prices for returned candles. */
  l?: (number)[];
  /** List of close prices for returned candles. */
  c?: (number)[];
  /** List of volume data for returned candles. */
  v?: (number)[];
  /** List of timestamp for returned candles. */
  t?: (number)[];
  /** Status of the response. This field can either be ok or no_data. */
  s?: string;
};

export type CountryMetadata = {
  /** Country name */
  country?: string;
  /** Alpha 2 code */
  code2?: string;
  /** Alpha 3 code */
  code3?: string;
  /** UN code */
  codeNo?: string;
  /** Currency name */
  currency?: string;
  /** Currency code */
  currencyCode?: string;
  /** Region */
  region?: string;
  /** Sub-Region */
  subRegion?: string;
  /** Credit rating. */
  rating?: string;
  /** Default spread */
  defaultSpread?: number;
  /** Country risk premium */
  countryRiskPremium?: number;
  /** Equity risk premium */
  equityRiskPremium?: number;
  /** Flag image */
  logo?: string;
};

export type EconomicEvent = {
  /** Actual release */
  actual?: number;
  /** Previous release */
  prev?: number;
  /** Country */
  country?: string;
  /** Unit */
  unit?: string;
  /** Estimate */
  estimate?: number;
  /** Event */
  event?: string;
  /** Impact level */
  impact?: string;
  /** Release time */
  time?: string;
};

export type EconomicCalendar = {
  /** Array of economic events. */
  economicCalendar?: (EconomicEvent)[];
};

export type UsptoPatentResult = {
  /** Symbol. */
  symbol?: string;
  /** Array of patents. */
  data?: (UsptoPatent)[];
};

export type UsptoPatent = {
  /** Application Number. */
  applicationNumber?: string;
  /** Array of companies' name on the patent. */
  companyFilingName?: (string)[];
  /** Filing date. */
  filingDate?: string;
  /** Description. */
  description?: string;
  /** Filing status. */
  filingStatus?: string;
  /** Patent number. */
  patentNumber?: string;
  /** Publication date. */
  publicationDate?: string;
  /** Patent's type. */
  patentType?: string;
  /** URL of the original article. */
  url?: string;
};
