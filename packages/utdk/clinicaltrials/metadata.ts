import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "listStudies": {
    "accessPath": [
      "listStudies"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/studies",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "format",
      "markupFormat",
      "query.cond",
      "query.term",
      "query.locn",
      "query.titles",
      "query.intr",
      "query.outc",
      "query.spons",
      "query.lead",
      "query.id",
      "query.patient",
      "filter.overallStatus",
      "filter.geo",
      "filter.ids",
      "filter.advanced",
      "filter.synonyms",
      "postFilter.overallStatus",
      "postFilter.geo",
      "postFilter.ids",
      "postFilter.advanced",
      "postFilter.synonyms",
      "aggFilters",
      "geoDecay",
      "fields",
      "sort",
      "countTotal",
      "pageSize",
      "pageToken"
    ],
    "encodings": {
      "query:filter.overallStatus": {
        "style": "pipeDelimited",
        "explode": false
      },
      "query:filter.ids": {
        "style": "pipeDelimited",
        "explode": false
      },
      "query:filter.synonyms": {
        "style": "pipeDelimited",
        "explode": false
      },
      "query:postFilter.overallStatus": {
        "style": "pipeDelimited",
        "explode": false
      },
      "query:postFilter.ids": {
        "style": "pipeDelimited",
        "explode": false
      },
      "query:postFilter.synonyms": {
        "style": "pipeDelimited",
        "explode": false
      },
      "query:fields": {
        "style": "pipeDelimited",
        "explode": false
      },
      "query:sort": {
        "style": "pipeDelimited",
        "explode": false
      }
    },
    "description": "Studies",
    "parameterDescriptions": {
      "format": "Must be one of the following:\n* `csv`- return CSV table with one page of study data; first page will contain header with column names; available fields are listed on [CSV Download](/data-api/about-api/csv-download) page\n* `json`- return JSON with one page of study data; every study object is placed in a separate line; `markup` type fields format depends on `markupFormat` parameter",
      "markupFormat": "Format of `markup` type fields:\n* `markdown`- [markdown](https://spec.commonmark.org/0.28/) format\n* `legacy`- compatible with classic PRS\n\nApplicable only to `json` format.",
      "query.cond": "\"Conditions or disease\" query in [Essie expression syntax](/find-studies/constructing-complex-search-queries). See \"ConditionSearch Area\" on [Search Areas](/data-api/about-api/search-areas#ConditionSearch) for more details.",
      "query.term": "\"Other terms\" query in [Essie expression syntax](/find-studies/constructing-complex-search-queries). See \"BasicSearch Area\" on [Search Areas](/data-api/about-api/search-areas#BasicSearch) for more details.",
      "query.locn": "\"Location terms\" query in [Essie expression syntax](/find-studies/constructing-complex-search-queries). See \"LocationSearch Area\" on [Search Areas](/data-api/about-api/search-areas#LocationSearch) for more details.",
      "query.titles": "\"Title / acronym\" query in [Essie expression syntax](/find-studies/constructing-complex-search-queries). See \"TitleSearch Area\" on [Search Areas](/data-api/about-api/search-areas#TitleSearch) for more details.",
      "query.intr": "\"Intervention / treatment\" query in [Essie expression syntax](/find-studies/constructing-complex-search-queries). See \"InterventionSearch Area\" on [Search Areas](/data-api/about-api/search-areas#InterventionSearch) for more details.",
      "query.outc": "\"Outcome measure\" query in [Essie expression syntax](/find-studies/constructing-complex-search-queries). See \"OutcomeSearch Area\" on [Search Areas](/data-api/about-api/search-areas#OutcomeSearch) for more details.",
      "query.spons": "\"Sponsor / collaborator\" query in [Essie expression syntax](/find-studies/constructing-complex-search-queries). See \"SponsorSearch Area\" on [Search Areas](/data-api/about-api/search-areas#SponsorSearch) for more details.",
      "query.lead": "Searches in \"LeadSponsorName\" field. See [Study Data Structure](/data-api/about-api/study-data-structure#LeadSponsorName) for more details. The query is in [Essie expression syntax](/find-studies/constructing-complex-search-queries).",
      "query.id": "\"Study IDs\" query in [Essie expression syntax](/find-studies/constructing-complex-search-queries). See \"IdSearch Area\" on [Search Areas](/data-api/about-api/search-areas#IdSearch) for more details.",
      "query.patient": "See \"PatientSearch Area\" on [Search Areas](/data-api/about-api/search-areas#PatientSearch) for more details.",
      "filter.overallStatus": "Filter by comma- or pipe-separated list of statuses",
      "filter.geo": "Filter by geo-function. Currently only distance function is supported.\nFormat: `distance(latitude,longitude,distance)`",
      "filter.ids": "Filter by comma- or pipe-separated list of NCT IDs (a.k.a. ClinicalTrials.gov identifiers).\nThe provided IDs will be searched in [NCTId](data-api/about-api/study-data-structure#NCTId) and\n[NCTIdAlias](data-api/about-api/study-data-structure#NCTIdAlias) fields.",
      "filter.advanced": "Filter by query in [Essie expression syntax](/find-studies/constructing-complex-search-queries)",
      "filter.synonyms": "Filter by comma- or pipe-separated list of `area`:`synonym_id` pairs",
      "postFilter.overallStatus": "Filter by comma- or pipe-separated list of statuses",
      "postFilter.geo": "Filter by geo-function. Currently only distance function is supported.\nFormat: `distance(latitude,longitude,distance)`",
      "postFilter.ids": "Filter by comma- or pipe-separated list of NCT IDs (a.k.a. ClinicalTrials.gov identifiers).\nThe provided IDs will be searched in [NCTId](data-api/about-api/study-data-structure#NCTId) and\n[NCTIdAlias](data-api/about-api/study-data-structure#NCTIdAlias) fields.",
      "postFilter.advanced": "Filter by query in [Essie expression syntax](/find-studies/constructing-complex-search-queries)",
      "postFilter.synonyms": "Filter by comma- or pipe-separated list of `area`:`synonym_id` pairs",
      "aggFilters": "Apply aggregation filters, aggregation counts will not be provided.\nThe value is comma- or pipe-separated list of pairs `filter_id`:`space-separated list of option keys` for the checked options.",
      "geoDecay": "Set proximity factor by distance from `filter.geo` location to the closest [LocationGeoPoint](/data-api/about-api/study-data-structure#LocationGeoPoint) of a study.\nIgnored, if `filter.geo` parameter is not set or response contains more than 10,000 studies.",
      "fields": "If specified, must be non-empty comma- or pipe-separated list of fields to return. If unspecified, all fields will be returned.\nOrder of the fields does not matter.\n\nFor `csv` format, specify list of columns. The column names are available on [CSV Download](/data-api/about-api/csv-download).\n\nFor `json` format, every list item is either area name, piece name, field name, or special name.\nIf a piece or a field is a branch node, all descendant fields will be included.\nAll area names are available on [Search Areas](/data-api/about-api/search-areas),\nthe piece and field names — on [Data Structure](/data-api/about-api/study-data-structure) and also can be retrieved at `/studies/metadata` endpoint.\nThere is a special name, `@query`, which expands to all fields queried by search.",
      "sort": "Comma- or pipe-separated list of sorting options of the studies. The returning studies are not sorted by default for a performance reason.\nEvery list item contains a field/piece name and an optional sort direction (`asc` for ascending or `desc` for descending)\nafter colon character.\n\nAll piece and field names can be found on [Data Structure](/data-api/about-api/study-data-structure) and also can be retrieved\nat `/studies/metadata` endpoint. Currently, only date and numeric fields are allowed for sorting.\nThere is a special \"field\" `@relevance` to sort by relevance to a search query.\n\nStudies missing sort field are always last. Default sort direction:\n* Date field - `desc`\n* Numeric field - `asc`\n* `@relevance` - `desc`",
      "countTotal": "Count total number of studies in all pages and return `totalCount` field with first page, if `true`.\nFor CSV, the result can be found in `x-total-count` response header.\nThe parameter is ignored for the subsequent pages.",
      "pageSize": "Page size is maximum number of studies to return in response. It does not have to be the same for every page.\nIf not specified or set to 0, the default value will be used. It will be coerced down to  1,000, if greater than that.",
      "pageToken": "Token to get next page. Set it to a `nextPageToken` value returned with the previous page in JSON format.\nFor CSV, it can be found in `x-next-page-token` response header.\nDo not specify it for first page."
    }
  },
  "fetchStudy": {
    "accessPath": [
      "fetchStudy"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/studies/{nctId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "nctId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "format",
      "markupFormat",
      "fields"
    ],
    "encodings": {
      "query:fields": {
        "style": "pipeDelimited",
        "explode": false
      }
    },
    "description": "Single Study",
    "parameterDescriptions": {
      "nctId": "NCT Number of a study. If found in [NCTIdAlias](data-api/about-api/study-data-structure#NCTIdAlias) field,\n301 HTTP redirect to the actual study will be returned.",
      "format": "Must be one of the following:\n* `csv`- return CSV table; available fields are listed on [CSV Download](/data-api/about-api/csv-download)\n* `json`- return JSON object; format of `markup` fields depends on `markupFormat` parameter\n* `json.zip`- put JSON object into a .json file and download it as zip archive; field values of type `markup` are in [markdown](https://spec.commonmark.org/0.28/) format\n* `fhir.json` - return FHIR JSON; fields are not customizable; see [Access Data in FHIR](/data-api/fhir)\n* `ris`- return RIS record; available tags are listed on [RIS Download](/data-api/about-api/ris-download)",
      "markupFormat": "Format of `markup` type fields:\n* `markdown`- [markdown](https://spec.commonmark.org/0.28/) format\n* `legacy`- compatible with classic PRS\n\nApplicable only to `json` format.",
      "fields": "If specified, must be non-empty comma- or pipe-separated list of fields to return. If unspecified, all fields will be returned.\nOrder of the fields does not matter.\n\nFor `csv` format, specify list of columns. The column names are available on [CSV Download](/data-api/about-api/csv-download).\n\nFor `json` and `json.zip` formats, every list item is either area name, piece name, or field name.\nIf a piece or a field is a branch node, all descendant fields will be included.\nAll area names are available on [Search Areas](/data-api/about-api/search-areas),\nthe piece and field names - on [Data Structure](/data-api/about-api/study-data-structure) and also can be retrieved at `/studies/metadata` endpoint.\n\nFor `fhir.json` format, all available fields are returned and this parameter must be unspecified.\n\nFor `ris` format, specify list of tags. The tag names are available on [RIS Download](/data-api/about-api/ris-download)."
    }
  },
  "studiesMetadata": {
    "accessPath": [
      "studiesMetadata"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/studies/metadata",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "includeIndexedOnly",
      "includeHistoricOnly"
    ],
    "description": "Data Model Fields",
    "parameterDescriptions": {
      "includeIndexedOnly": "Include indexed-only fields, if `true`",
      "includeHistoricOnly": "Include fields available only in historic data, if `true`"
    }
  },
  "searchAreas": {
    "accessPath": [
      "searchAreas"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/studies/search-areas",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Search Areas"
  },
  "enums": {
    "accessPath": [
      "enums"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/studies/enums",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Enums"
  },
  "sizeStats": {
    "accessPath": [
      "sizeStats"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/stats/size",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Study Sizes"
  },
  "fieldValuesStats": {
    "accessPath": [
      "fieldValuesStats"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/stats/field/values",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "types",
      "fields"
    ],
    "encodings": {
      "query:types": {
        "style": "pipeDelimited",
        "explode": false
      },
      "query:fields": {
        "style": "pipeDelimited",
        "explode": false
      }
    },
    "description": "Field Values",
    "parameterDescriptions": {
      "types": "Filter by field types",
      "fields": "Filter by piece names or field paths of leaf fields.\nSee [Data Structure](/data-api/about-api/study-data-structure) for the available values.\n\nIf specified, must be non-empty comma- or pipe-separated list of fields to return."
    }
  },
  "listFieldSizesStats": {
    "accessPath": [
      "listFieldSizesStats"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/stats/field/sizes",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "fields"
    ],
    "encodings": {
      "query:fields": {
        "style": "pipeDelimited",
        "explode": false
      }
    },
    "description": "List Field Sizes",
    "parameterDescriptions": {
      "fields": "Filter by piece names or field paths of leaf fields.\nSee [Data Structure](/data-api/about-api/study-data-structure) for the available values.\n\nIf specified, must be non-empty comma- or pipe-separated list of fields to return.\nIf unspecified, all available stats will be returned."
    }
  },
  "version": {
    "accessPath": [
      "version"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/version",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Version"
  }
} satisfies ToolRuntimeMetadataMap;
