import type { EnumInfoList, FieldNodeList, FieldStatsType, FieldValuesStatsList, GzipStats, ListSizesList, PagedStudies, SearchDocumentList, Status, Study, Version } from "./schemas.js";

export type ClinicaltrialsClient = {
  /**
   * Returns data of studies matching query and filter parameters. The studies are returned page by page. If response contains `nextPageToken`, use its value in `pageToken` to get next page. The last page will not contain `nextPageToken`. A page may have empty `studies` array. Request for each subsequent page **must** have the same parameters as for the first page, except `countTotal`, `pageSize`, and `pageToken` parameters.  If neither queries nor filters are set, all studies will be returned. If any query parameter contains only NCT IDs (comma- and/or space-separated), filters are ignored.  `query.*` parameters are in [Essie expression syntax](/find-studies/constructing-complex-search-queries). Those parameters affect ranking of studies, if sorted by relevance. See `sort` parameter for details.  `filter.*` and `postFilter.*` parameters have same effect as there is no aggregation calculation.  Both are available just to simplify applying parameters from search request. Both do not affect ranking of studies.  Note: When trying JSON format in your browser, do not set too large `pageSize` parameter, if `fields` is unlimited. That may return too much data for the browser to parse and render.
   */
  listStudies: (input: {
    /** Must be one of the following: * `csv`- return CSV table with one page of study data; first page will contain header with column names; available fields are listed on [CSV Download](/data-api/about-api/csv-download) page * `json`- return JSON with one page of study data; every study object is placed in a separate line; `markup` type fields format depends on `markupFormat` parameter */
    format?: "csv" | "json";
    /** Format of `markup` type fields: * `markdown`- [markdown](https://spec.commonmark.org/0.28/) format * `legacy`- compatible with classic PRS  Applicable only to `json` format. */
    markupFormat?: "markdown" | "legacy";
    /** "Conditions or disease" query in [Essie expression syntax](/find-studies/constructing-complex-search-queries). See "ConditionSearch Area" on [Search Areas](/data-api/about-api/search-areas#ConditionSearch) for more details. */
    "query.cond"?: string;
    /** "Other terms" query in [Essie expression syntax](/find-studies/constructing-complex-search-queries). See "BasicSearch Area" on [Search Areas](/data-api/about-api/search-areas#BasicSearch) for more details. */
    "query.term"?: string;
    /** "Location terms" query in [Essie expression syntax](/find-studies/constructing-complex-search-queries). See "LocationSearch Area" on [Search Areas](/data-api/about-api/search-areas#LocationSearch) for more details. */
    "query.locn"?: string;
    /** "Title / acronym" query in [Essie expression syntax](/find-studies/constructing-complex-search-queries). See "TitleSearch Area" on [Search Areas](/data-api/about-api/search-areas#TitleSearch) for more details. */
    "query.titles"?: string;
    /** "Intervention / treatment" query in [Essie expression syntax](/find-studies/constructing-complex-search-queries). See "InterventionSearch Area" on [Search Areas](/data-api/about-api/search-areas#InterventionSearch) for more details. */
    "query.intr"?: string;
    /** "Outcome measure" query in [Essie expression syntax](/find-studies/constructing-complex-search-queries). See "OutcomeSearch Area" on [Search Areas](/data-api/about-api/search-areas#OutcomeSearch) for more details. */
    "query.outc"?: string;
    /** "Sponsor / collaborator" query in [Essie expression syntax](/find-studies/constructing-complex-search-queries). See "SponsorSearch Area" on [Search Areas](/data-api/about-api/search-areas#SponsorSearch) for more details. */
    "query.spons"?: string;
    /** Searches in "LeadSponsorName" field. See [Study Data Structure](/data-api/about-api/study-data-structure#LeadSponsorName) for more details. The query is in [Essie expression syntax](/find-studies/constructing-complex-search-queries). */
    "query.lead"?: string;
    /** "Study IDs" query in [Essie expression syntax](/find-studies/constructing-complex-search-queries). See "IdSearch Area" on [Search Areas](/data-api/about-api/search-areas#IdSearch) for more details. */
    "query.id"?: string;
    /** See "PatientSearch Area" on [Search Areas](/data-api/about-api/search-areas#PatientSearch) for more details. */
    "query.patient"?: string;
    /** Filter by comma- or pipe-separated list of statuses */
    "filter.overallStatus"?: (Status)[];
    /** Filter by geo-function. Currently only distance function is supported. Format: `distance(latitude,longitude,distance)` */
    "filter.geo"?: string;
    /** Filter by comma- or pipe-separated list of NCT IDs (a.k.a. ClinicalTrials.gov identifiers). The provided IDs will be searched in [NCTId](data-api/about-api/study-data-structure#NCTId) and [NCTIdAlias](data-api/about-api/study-data-structure#NCTIdAlias) fields. */
    "filter.ids"?: (string)[];
    /** Filter by query in [Essie expression syntax](/find-studies/constructing-complex-search-queries) */
    "filter.advanced"?: string;
    /** Filter by comma- or pipe-separated list of `area`:`synonym_id` pairs */
    "filter.synonyms"?: (string)[];
    /** Filter by comma- or pipe-separated list of statuses */
    "postFilter.overallStatus"?: (Status)[];
    /** Filter by geo-function. Currently only distance function is supported. Format: `distance(latitude,longitude,distance)` */
    "postFilter.geo"?: string;
    /** Filter by comma- or pipe-separated list of NCT IDs (a.k.a. ClinicalTrials.gov identifiers). The provided IDs will be searched in [NCTId](data-api/about-api/study-data-structure#NCTId) and [NCTIdAlias](data-api/about-api/study-data-structure#NCTIdAlias) fields. */
    "postFilter.ids"?: (string)[];
    /** Filter by query in [Essie expression syntax](/find-studies/constructing-complex-search-queries) */
    "postFilter.advanced"?: string;
    /** Filter by comma- or pipe-separated list of `area`:`synonym_id` pairs */
    "postFilter.synonyms"?: (string)[];
    /** Apply aggregation filters, aggregation counts will not be provided. The value is comma- or pipe-separated list of pairs `filter_id`:`space-separated list of option keys` for the checked options. */
    aggFilters?: string;
    /** Set proximity factor by distance from `filter.geo` location to the closest [LocationGeoPoint](/data-api/about-api/study-data-structure#LocationGeoPoint) of a study. Ignored, if `filter.geo` parameter is not set or response contains more than 10,000 studies. */
    geoDecay?: string;
    /** If specified, must be non-empty comma- or pipe-separated list of fields to return. If unspecified, all fields will be returned. Order of the fields does not matter.  For `csv` format, specify list of columns. The column names are available on [CSV Download](/data-api/about-api/csv-download).  For `json` format, every list item is either area name, piece name, field name, or special name. If a piece or a field is a branch node, all descendant fields will be included. All area names are available on [Search Areas](/data-api/about-api/search-areas), the piece and field names — on [Data Structure](/data-api/about-api/study-data-structure) and also can be retrieved at `/studies/metadata` endpoint. There is a special name, `@query`, which expands to all fields queried by search. */
    fields?: (string)[];
    /** Comma- or pipe-separated list of sorting options of the studies. The returning studies are not sorted by default for a performance reason. Every list item contains a field/piece name and an optional sort direction (`asc` for ascending or `desc` for descending) after colon character.  All piece and field names can be found on [Data Structure](/data-api/about-api/study-data-structure) and also can be retrieved at `/studies/metadata` endpoint. Currently, only date and numeric fields are allowed for sorting. There is a special "field" `@relevance` to sort by relevance to a search query.  Studies missing sort field are always last. Default sort direction: * Date field - `desc` * Numeric field - `asc` * `@relevance` - `desc` */
    sort?: (string)[];
    /** Count total number of studies in all pages and return `totalCount` field with first page, if `true`. For CSV, the result can be found in `x-total-count` response header. The parameter is ignored for the subsequent pages. */
    countTotal?: boolean;
    /** Page size is maximum number of studies to return in response. It does not have to be the same for every page. If not specified or set to 0, the default value will be used. It will be coerced down to  1,000, if greater than that. */
    pageSize?: number;
    /** Token to get next page. Set it to a `nextPageToken` value returned with the previous page in JSON format. For CSV, it can be found in `x-next-page-token` response header. Do not specify it for first page. */
    pageToken?: string;
  }) => Promise<PagedStudies>;

  /**
   * Returns data of a single study.
   */
  fetchStudy: (input: {
    /** NCT Number of a study. If found in [NCTIdAlias](data-api/about-api/study-data-structure#NCTIdAlias) field, 301 HTTP redirect to the actual study will be returned. */
    nctId: string;
    /** Must be one of the following: * `csv`- return CSV table; available fields are listed on [CSV Download](/data-api/about-api/csv-download) * `json`- return JSON object; format of `markup` fields depends on `markupFormat` parameter * `json.zip`- put JSON object into a .json file and download it as zip archive; field values of type `markup` are in [markdown](https://spec.commonmark.org/0.28/) format * `fhir.json` - return FHIR JSON; fields are not customizable; see [Access Data in FHIR](/data-api/fhir) * `ris`- return RIS record; available tags are listed on [RIS Download](/data-api/about-api/ris-download) */
    format?: "csv" | "json" | "json.zip" | "fhir.json" | "ris";
    /** Format of `markup` type fields: * `markdown`- [markdown](https://spec.commonmark.org/0.28/) format * `legacy`- compatible with classic PRS  Applicable only to `json` format. */
    markupFormat?: "markdown" | "legacy";
    /** If specified, must be non-empty comma- or pipe-separated list of fields to return. If unspecified, all fields will be returned. Order of the fields does not matter.  For `csv` format, specify list of columns. The column names are available on [CSV Download](/data-api/about-api/csv-download).  For `json` and `json.zip` formats, every list item is either area name, piece name, or field name. If a piece or a field is a branch node, all descendant fields will be included. All area names are available on [Search Areas](/data-api/about-api/search-areas), the piece and field names - on [Data Structure](/data-api/about-api/study-data-structure) and also can be retrieved at `/studies/metadata` endpoint.  For `fhir.json` format, all available fields are returned and this parameter must be unspecified.  For `ris` format, specify list of tags. The tag names are available on [RIS Download](/data-api/about-api/ris-download). */
    fields?: (string)[];
  }) => Promise<Study>;

  /**
   * Returns study data model fields.
   */
  studiesMetadata: (input: {
    /** Include indexed-only fields, if `true` */
    includeIndexedOnly?: boolean;
    /** Include fields available only in historic data, if `true` */
    includeHistoricOnly?: boolean;
  }) => Promise<FieldNodeList>;

  /**
   * Search Docs and their Search Areas.
   */
  searchAreas: () => Promise<SearchDocumentList>;

  /**
   * Returns enumeration types and their values.  Every item of the returning array represents enum type and contains the following properties: * `type` - enum type name * `pieces` - array of names of all data pieces having the enum type * `values` - all available values of the enum; every item contains the following properties:   * `value` - data value   * `legacyValue` - data value in legacy API   * `exceptions` - map from data piece name to legacy value when different from `legacyValue`     (some data pieces had special enum values in legacy API)
   */
  enums: () => Promise<EnumInfoList>;

  /**
   * Statistics of study JSON sizes.
   */
  sizeStats: () => Promise<GzipStats>;

  /**
   * Value statistics of the study leaf fields.
   */
  fieldValuesStats: (input: {
    /** Filter by field types */
    types?: (FieldStatsType)[];
    /** Filter by piece names or field paths of leaf fields. See [Data Structure](/data-api/about-api/study-data-structure) for the available values.  If specified, must be non-empty comma- or pipe-separated list of fields to return. */
    fields?: (string)[];
  }) => Promise<FieldValuesStatsList>;

  /**
   * Sizes of list/array fields.  To search studies by a list field size, use `AREA[FieldName:size]` search operator. For example, [AREA\[Phase:size\] 2](https://clinicaltrials.gov/search?term=AREA%5BPhase:size%5D%202) query finds studies with 2 phases.
   */
  listFieldSizesStats: (input: {
    /** Filter by piece names or field paths of leaf fields. See [Data Structure](/data-api/about-api/study-data-structure) for the available values.  If specified, must be non-empty comma- or pipe-separated list of fields to return. If unspecified, all available stats will be returned. */
    fields?: (string)[];
  }) => Promise<ListSizesList>;

  /**
   * API and data versions.  API version follows [Semantic Versioning 2.0.0 Schema](https://semver.org/spec/v2.0.0.html). Data version is UTC timestamp in `yyyy-MM-dd'T'HH:mm:ss` format.
   */
  version: () => Promise<Version>;
};

export * from "./schemas.js";
