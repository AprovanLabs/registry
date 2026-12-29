export type Rate = {
  /** The date of the rate */
  date: string;
  /** Base currency or accounting unit code */
  base: string;
  /** Quote currency or accounting unit code */
  quote: string;
  /** Exchange rate value */
  rate: number;
  /** Per-provider rates for this pair. Present only when `expand=providers` is set. Each entry has the provider's observation date and published rate (rebased to the row's base). Entries with `excluded: true` did not contribute to the blended `rate` — either flagged as outliers by the consensus filter, or overridden by a currency peg. A one-day typo in a provider's series is left out, so its entry shows the observation before it. Omitted on synthesized peg rows where no provider published the quote. */
  providers?: ({ key: string; date: string; rate: number; excluded?: boolean })[];
};

export type Coverage = {
  /** Requested base currency, EUR by default */
  base: string;
  /** Requested quotes, or null for all */
  quotes: unknown[] | null;
  /** Selected providers, or null for the default daily blend */
  providers: unknown[] | null;
  /** First eligible observation date with a nonempty matching rates query */
  start_date: string | null;
  /** Last eligible observation date with a nonempty matching rates query */
  end_date: string | null;
};

export type Currency = {
  /** Currency or accounting unit code */
  iso_code: string;
  /** ISO 4217 numeric code */
  iso_numeric?: string | null;
  /** Full currency name */
  name: string;
  /** Currency symbol */
  symbol?: string | null;
  /** Minor units in one major unit, e.g. 100 for USD, 1 for JPY, 1000 for KWD */
  subunit_to_unit?: number | null;
  /** Asset class: a currency or accounting unit, a precious metal, or a crypto asset */
  type: "currency" | "metal" | "crypto";
  /** Earliest publication coverage date; use /coverage for queryable pairs */
  start_date?: string | null;
  /** Latest publication coverage date; use /coverage for queryable pairs */
  end_date?: string | null;
};

export type CurrencyDetail = {
  /** Currency or accounting unit code */
  iso_code: string;
  /** ISO 4217 numeric code */
  iso_numeric?: string | null;
  /** Full currency name */
  name: string;
  /** Currency symbol */
  symbol?: string | null;
  /** Minor units in one major unit, e.g. 100 for USD, 1 for JPY, 1000 for KWD */
  subunit_to_unit?: number | null;
  /** Asset class: a currency or accounting unit, a precious metal, or a crypto asset */
  type: "currency" | "metal" | "crypto";
  /** Provider keys that publish this currency */
  providers?: (string)[];
  /** Peg metadata, present only for pegged currencies */
  peg?: { base?: string; rate?: number; authority?: string; source?: string };
};

export type Provider = {
  /** Provider identifier */
  key: string;
  /** Full provider name */
  name: string;
  /** ISO 3166-1 alpha-2 country code */
  country_code?: string | null;
  /** Official rate type as used by the source */
  rate_type?: string | null;
  /** Base currency for published rates */
  pivot_currency?: string | null;
  /** Link to the data source */
  data_url?: string | null;
  /** Link to terms of use */
  terms_url?: string | null;
  /** Earliest publication coverage date; use /coverage for queryable pairs */
  start_date?: string | null;
  /** Latest publication coverage date; use /coverage for queryable pairs */
  end_date?: string | null;
  /** How often the provider publishes rates. Determines the unit of publishes_missed: a count of days, ISO weeks, calendar months, or calendar quarters. Null for historical-only providers with no scheduled cadence. */
  publish_cadence?: "daily" | "weekly" | "monthly" | "quarterly" | null;
  /** The period each observation stands for, after SDMX FREQ. A daily value is dated on the day observed. A fortnightly, monthly or quarterly value is dated on the day it takes effect and stands for the period until the next one. Values coarser than daily never enter the blend: query them by provider. */
  frequency?: "daily" | "weekly" | "fortnightly" | "monthly" | "quarterly";
  /** Number of expected publishes missed since end_date, in units of publish_cadence. For daily providers, counts scheduled publish days strictly between end_date and today. For weekly, monthly and quarterly providers, counts ISO weeks, calendar months or calendar quarters between the latest imported bucket and the bucket whose publish window has already started. Null when the provider has no scheduled cadence or no imported data. */
  publishes_missed?: number | null;
  /** Recognised currency codes within their valid date ranges covered by this provider */
  currencies: (string)[];
  /** Unreviewed published codes absent from the currency registry. Available through single-provider rates but excluded from blends and the currency catalogue. Known non-currency series do not trigger this alert. */
  unknown_currencies?: (string)[];
  /** The rate series the provider publishes, each with its own coverage and publishing health. A provider that publishes one series has one dataset, keyed like the provider. The fields above combine the default datasets, which the provider key selects, and take their metadata from the first of them. */
  datasets: (Dataset)[];
};

export type Dataset = {
  /** Dataset identifier, the provider key for a provider's only series or the provider key with a suffix (NBP.A, NBP.B). Usable in providers=. */
  key: string;
  /** Whether the provider key selects this dataset. Rates from a default dataset report the provider key; others report the dataset key. */
  default: boolean;
  /** Official rate type as used by the source */
  rate_type?: string | null;
  /** Base currency for published rates */
  pivot_currency?: string | null;
  /** Link to the data source */
  data_url?: string | null;
  /** Earliest publication coverage date of this dataset */
  start_date?: string | null;
  /** Latest publication coverage date of this dataset */
  end_date?: string | null;
  /** How often this dataset is published. Determines the unit of publishes_missed. */
  publish_cadence?: "daily" | "weekly" | "monthly" | "quarterly" | null;
  /** The period each observation stands for, as on the provider. */
  frequency?: "daily" | "weekly" | "fortnightly" | "monthly" | "quarterly";
  /** Expected publishes of this dataset missed since its own end_date, in units of its publish_cadence. Null when it has no scheduled cadence or no imported data. */
  publishes_missed?: number | null;
  /** Recognised currency codes this dataset covers */
  currencies: (string)[];
  /** Unreviewed published codes in this dataset absent from the currency registry */
  unknown_currencies?: (string)[];
};
