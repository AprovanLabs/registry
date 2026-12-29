import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "symbol-search": {
    "accessPath": [
      "symbolSearch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/search",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "q",
      "exchange"
    ],
    "description": "Symbol Lookup",
    "parameterDescriptions": {
      "q": "Query text can be symbol, name, isin, or cusip.",
      "exchange": "Exchange limit."
    }
  },
  "stock-symbols": {
    "accessPath": [
      "stockSymbols"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/stock/symbol",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "exchange",
      "mic",
      "securityType",
      "currency"
    ],
    "description": "Stock Symbol",
    "parameterDescriptions": {
      "exchange": "Exchange you want to get the list of symbols from. List of exchange codes can be found <a href=\"https://docs.google.com/spreadsheets/d/1I3pBxjfXB056-g_JYf_6o3Rns3BV2kMGG1nCatb91ls/edit?usp=sharing\" target=\"_blank\">here</a>.",
      "mic": "Filter by MIC code.",
      "securityType": "Filter by security type used by OpenFigi standard.",
      "currency": "Filter by currency."
    }
  },
  "market-status": {
    "accessPath": [
      "marketStatus"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/stock/market-status",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "exchange"
    ],
    "description": "Market Status",
    "parameterDescriptions": {
      "exchange": "Exchange code."
    }
  },
  "market-holiday": {
    "accessPath": [
      "marketHoliday"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/stock/market-holiday",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "exchange"
    ],
    "description": "Market Holiday",
    "parameterDescriptions": {
      "exchange": "Exchange code."
    }
  },
  "company-profile2": {
    "accessPath": [
      "companyProfile2"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/stock/profile2",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "symbol",
      "isin",
      "cusip"
    ],
    "description": "Company Profile 2",
    "parameterDescriptions": {
      "symbol": "Symbol of the company: AAPL e.g.",
      "isin": "ISIN",
      "cusip": "CUSIP"
    }
  },
  "market-news": {
    "accessPath": [
      "marketNews"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/news",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "category",
      "minId"
    ],
    "description": "Market News",
    "parameterDescriptions": {
      "category": "This parameter can be 1 of the following values <code>general, forex, crypto, merger</code>.",
      "minId": "Use this field to get only news after this ID. Default to 0"
    }
  },
  "company-news": {
    "accessPath": [
      "companyNews"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/company-news",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "symbol",
      "from",
      "to"
    ],
    "description": "Company News",
    "parameterDescriptions": {
      "symbol": "Company symbol.",
      "from": "From date <code>YYYY-MM-DD</code>.",
      "to": "To date <code>YYYY-MM-DD</code>."
    }
  },
  "company-peers": {
    "accessPath": [
      "companyPeers"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/stock/peers",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "symbol",
      "grouping"
    ],
    "description": "Peers",
    "parameterDescriptions": {
      "symbol": "Symbol of the company: AAPL.",
      "grouping": "Specify the grouping criteria for choosing peers.Supporter values: <code>sector</code>, <code>industry</code>, <code>subIndustry</code>. Default to <code>subIndustry</code>."
    }
  },
  "company-basic-financials": {
    "accessPath": [
      "companyBasicFinancials"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/stock/metric",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "symbol",
      "metric"
    ],
    "description": "Basic Financials",
    "parameterDescriptions": {
      "symbol": "Symbol of the company: AAPL.",
      "metric": "Metric type. Can be 1 of the following values <code>all</code>"
    }
  },
  "insider-transactions": {
    "accessPath": [
      "insiderTransactions"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/stock/insider-transactions",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "symbol",
      "from",
      "to"
    ],
    "description": "Insider Transactions",
    "parameterDescriptions": {
      "symbol": "Symbol of the company: AAPL. Leave this param blank to get the latest transactions.",
      "from": "From date: 2020-03-15.",
      "to": "To date: 2020-03-16."
    }
  },
  "insider-sentiment": {
    "accessPath": [
      "insiderSentiment"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/stock/insider-sentiment",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "symbol",
      "from",
      "to"
    ],
    "description": "Insider Sentiment",
    "parameterDescriptions": {
      "symbol": "Symbol of the company: AAPL.",
      "from": "From date: 2020-03-15.",
      "to": "To date: 2020-03-16."
    }
  },
  "financials-reported": {
    "accessPath": [
      "financialsReported"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/stock/financials-reported",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "symbol",
      "cik",
      "accessNumber",
      "freq",
      "from",
      "to"
    ],
    "description": "Financials As Reported",
    "parameterDescriptions": {
      "symbol": "Symbol.",
      "cik": "CIK.",
      "accessNumber": "Access number of a specific report you want to retrieve financials from.",
      "freq": "Frequency. Can be either <code>annual</code> or <code>quarterly</code>. Default to <code>annual</code>.",
      "from": "From date <code>YYYY-MM-DD</code>. Filter for endDate.",
      "to": "To date <code>YYYY-MM-DD</code>. Filter for endDate."
    }
  },
  "filings": {
    "accessPath": [
      "filings"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/stock/filings",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "symbol",
      "cik",
      "accessNumber",
      "form",
      "from",
      "to"
    ],
    "description": "SEC Filings",
    "parameterDescriptions": {
      "symbol": "Symbol. Leave <code>symbol</code>,<code>cik</code> and <code>accessNumber</code> empty to list latest filings.",
      "cik": "CIK.",
      "accessNumber": "Access number of a specific report you want to retrieve data from.",
      "form": "Filter by form. You can use this value <code>NT 10-K</code> to find non-timely filings for a company.",
      "from": "From date: 2023-03-15.",
      "to": "To date: 2023-03-16."
    }
  },
  "ipo-calendar": {
    "accessPath": [
      "ipoCalendar"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/calendar/ipo",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "from",
      "to"
    ],
    "description": "IPO Calendar",
    "parameterDescriptions": {
      "from": "From date: 2020-03-15.",
      "to": "To date: 2020-03-16."
    }
  },
  "recommendation-trends": {
    "accessPath": [
      "recommendationTrends"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/stock/recommendation",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "symbol"
    ],
    "description": "Recommendation Trends",
    "parameterDescriptions": {
      "symbol": "Symbol of the company: AAPL."
    }
  },
  "company-earnings": {
    "accessPath": [
      "companyEarnings"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/stock/earnings",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "symbol",
      "limit"
    ],
    "description": "Earnings Surprises",
    "parameterDescriptions": {
      "symbol": "Symbol of the company: AAPL.",
      "limit": "Limit number of period returned. Leave blank to get the full history."
    }
  },
  "earnings-calendar": {
    "accessPath": [
      "earningsCalendar"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/calendar/earnings",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "from",
      "to",
      "symbol",
      "international"
    ],
    "description": "Earnings Calendar",
    "parameterDescriptions": {
      "from": "From date: 2020-03-15.",
      "to": "To date: 2020-03-16.",
      "symbol": "Filter by symbol: AAPL.",
      "international": "Set to <code>true</code> to include international markets. Default value is <code>false</code>"
    }
  },
  "quote": {
    "accessPath": [
      "quote"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/quote",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "symbol"
    ],
    "description": "Quote",
    "parameterDescriptions": {
      "symbol": "Symbol"
    }
  },
  "stock-candles": {
    "accessPath": [
      "stockCandles"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/stock/candle",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "symbol",
      "resolution",
      "from",
      "to"
    ],
    "description": "Stock Candles",
    "parameterDescriptions": {
      "symbol": "Symbol.",
      "resolution": "Supported resolution includes <code>1, 5, 15, 30, 60, D, W, M </code>.Some timeframes might not be available depending on the exchange.",
      "from": "UNIX timestamp. Interval initial value.",
      "to": "UNIX timestamp. Interval end value."
    }
  },
  "indices-constituents": {
    "accessPath": [
      "indicesConstituents"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/index/constituents",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "symbol"
    ],
    "description": "Indices Constituents",
    "parameterDescriptions": {
      "symbol": "symbol"
    }
  },
  "forex-exchanges": {
    "accessPath": [
      "forexExchanges"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/forex/exchange",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Forex Exchanges"
  },
  "forex-symbols": {
    "accessPath": [
      "forexSymbols"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/forex/symbol",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "exchange"
    ],
    "description": "Forex Symbol",
    "parameterDescriptions": {
      "exchange": "Exchange you want to get the list of symbols from."
    }
  },
  "forex-candles": {
    "accessPath": [
      "forexCandles"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/forex/candle",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "symbol",
      "resolution",
      "from",
      "to"
    ],
    "description": "Forex Candles",
    "parameterDescriptions": {
      "symbol": "Use symbol returned in <code>/forex/symbol</code> endpoint for this field.",
      "resolution": "Supported resolution includes <code>1, 5, 15, 30, 60, D, W, M </code>.Some timeframes might not be available depending on the exchange.",
      "from": "UNIX timestamp. Interval initial value.",
      "to": "UNIX timestamp. Interval end value."
    }
  },
  "forex-rates": {
    "accessPath": [
      "forexRates"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/forex/rates",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "base",
      "date"
    ],
    "description": "Forex rates",
    "parameterDescriptions": {
      "base": "Base currency. Default to EUR.",
      "date": "Date. Leave blank to get the latest data."
    }
  },
  "crypto-exchanges": {
    "accessPath": [
      "cryptoExchanges"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/crypto/exchange",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Crypto Exchanges"
  },
  "crypto-symbols": {
    "accessPath": [
      "cryptoSymbols"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/crypto/symbol",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "exchange"
    ],
    "description": "Crypto Symbol",
    "parameterDescriptions": {
      "exchange": "Exchange you want to get the list of symbols from."
    }
  },
  "crypto-profile": {
    "accessPath": [
      "cryptoProfile"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/crypto/profile",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "symbol"
    ],
    "description": "Crypto Profile",
    "parameterDescriptions": {
      "symbol": "Crypto symbol such as BTC or ETH."
    }
  },
  "crypto-candles": {
    "accessPath": [
      "cryptoCandles"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/crypto/candle",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "symbol",
      "resolution",
      "from",
      "to"
    ],
    "description": "Crypto Candles",
    "parameterDescriptions": {
      "symbol": "Use symbol returned in <code>/crypto/symbol</code> endpoint for this field.",
      "resolution": "Supported resolution includes <code>1, 5, 15, 30, 60, D, W, M </code>.Some timeframes might not be available depending on the exchange.",
      "from": "UNIX timestamp. Interval initial value.",
      "to": "UNIX timestamp. Interval end value."
    }
  },
  "stock-uspto-patent": {
    "accessPath": [
      "stockUsptoPatent"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/stock/uspto-patent",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "symbol",
      "from",
      "to"
    ],
    "description": "USPTO Patents",
    "parameterDescriptions": {
      "symbol": "Symbol.",
      "from": "From date <code>YYYY-MM-DD</code>.",
      "to": "To date <code>YYYY-MM-DD</code>."
    }
  },
  "country": {
    "accessPath": [
      "country"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/country",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Country Metadata"
  },
  "economic-calendar": {
    "accessPath": [
      "economicCalendar"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v1/calendar/economic",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "from",
      "to"
    ],
    "description": "Economic Calendar",
    "parameterDescriptions": {
      "from": "From date <code>YYYY-MM-DD</code>.",
      "to": "To date <code>YYYY-MM-DD</code>."
    }
  }
} satisfies ToolRuntimeMetadataMap;
