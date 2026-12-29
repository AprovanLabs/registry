import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "members/listWorks": {
    "accessPath": [
      "members",
      "listWorks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/members/{id}/works",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "rows",
      "order",
      "facet",
      "sample",
      "sort",
      "offset",
      "mailto",
      "select",
      "query",
      "filter",
      "cursor"
    ],
    "description": "Returns list of works associated with a Crossref member (deposited by a Crossref member) with {id}.\n\nIn addition to the `query` parameter, this endpoint supports the following <a href=\"#queries\">field queries</a>:\n\n + `query.affiliation` - query contributor affiliations\n + `query.author` - query author given and family names\n + `query.bibliographic` - query bibliographic information, useful for citation look up, includes titles, authors, ISSNs and publication years\n + `query.chair` - query chair given and family names\n + `query.container-title` - query container title aka. publication name\n + `query.contributor` - query author, editor, chair and translator given and family names\n + `query.degree` - query degree\n + `query.description` - query description\n + `query.editor` - query editor given and family names\n + `query.event-acronym` - query acronym of the event\n + `query.event-location` - query location of the event\n + `query.event-name` - query name of the event\n + `query.event-sponsor` - query sponsor of the event\n + `query.event-theme` - query theme of the event\n + `query.funder-name` - query name of the funder\n + `query.publisher-location` - query location of the publisher\n + `query.publisher-name` - query publisher name\n + `query.standards-body-acronym` - query acronym of the standards body\n + `query.standards-body-name` - query standards body name\n + `query.title` - query title\n + `query.translator` - query translator given and family names\n\n`sort`: <a href=\"#sort\">Sorting</a> by the following fields is supported:\n\n`citation` `created` `deposited` `indexed` `is-referenced-by-count` `issued` `published` `published-online` `published-print` `references-count` `relevance` `score` `updated` .\n\nNote that the following types of sorting cannot be combined with a `cursor`: `issued`, `published`, `published-print`, `published-online`.\n\n`facet`: This endpoint supports the following <a href=\"#facets\">facets</a>:\n\n + `affiliation` - author affiliation\n + `archive` - archive location\n + `assertion` - custom Crossmark assertion name\n + `assertion-group` - custom Crossmark assertion group name\n + `category-name` - category name of work\n + `container-title` - [max value 100], work container title, such as journal title, or book title\n + `funder-doi` - funder DOI\n + `funder-name` - funder name as deposited it appears in a metadata record\n + `issn` - [max value 100], journal ISSN (any - print, electronic, link)\n + `journal-issue` - journal issue number\n + `journal-volume` - journal volume\n + `license` - license URI of work\n + `link-application` - intended application of the full text link\n + `orcid` - [max value 100], contributor ORCID\n + `published` - earliest year of publication\n + `publisher-name` - publisher name of work\n + `relation-type` - relation type described by work or described by another work with work as object\n + `ror-id` - institution ROR ID\n + `source` - source of the DOI\n + `type-name` - work type name, such as journal-article or book-chapter\n + `update-type` - significant update type\n\n`filter`: See [our documentation website](https://www.crossref.org/documentation/retrieve-metadata/rest-api/rest-api-filters/) for a full list of available filters.\n\n\n`select`: You can <a href=\"#select\">select</a> any of the following fields:\n\n`DOI` `ISBN` `ISSN` `URL` `abstract` `accepted` `alternative-id` `approved` `archive` `article-number` `assertion` `author` `chair` `clinical-trial-number` `container-title` `content-created` `content-domain` `contributor` `created` `degree` `deposited` `editor` `event` `funder` `group-title` `indexed` `is-referenced-by-count` `issn-type` `issue` `issued` `license` `link` `member` `original-title` `page` `posted` `prefix` `published` `published-online` `published-print` `publisher` `publisher-location` `reference` `references-count` `relation` `resource` `score` `short-container-title` `short-title` `standards-body` `subject` `subtitle` `title` `translator` `type` `update-policy` `update-to` `updated-by` `volume` ",
    "parameterDescriptions": {
      "rows": "The number of rows per page of results",
      "order": "Specify the order of sorted results, e.g. asc or desc (default).",
      "facet": "Retrieve counts for pre-defined facets e.g. `type-name:*` returns counts of all works by type. See <a href='#facets'>Facets</a>.",
      "sample": "Retrieve `N` randomly sampled items",
      "sort": "Sort results by a certain field. See <a href='#sort'>Sorting</a>.",
      "offset": "The number of rows to skip before returning. See <a href='#cursors'>Retrieving large results sets</a>.",
      "mailto": "The email address to identify yourself and access the 'polite pool'",
      "select": "Select certain fields, supports a comma separated list of fields. See <a href='#select'>Select response fields</a>",
      "query": "Query certain fields. See <a href='#queries'>Queries</a>.",
      "filter": "Filter by certain fields. See <a href='#filters'>filters</a>",
      "cursor": "Page through large result sets. See <a href='#cursors'>Retrieving large results sets</a>."
    }
  },
  "journals/list": {
    "accessPath": [
      "journals",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/journals",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "query",
      "rows",
      "mailto",
      "offset"
    ],
    "description": "Return a list of journals in the Crossref database.",
    "parameterDescriptions": {
      "cursor": "Page through large result sets. See <a href='#cursors'>Retrieving large results sets</a>.",
      "query": "Query certain fields. See <a href='#queries'>Queries</a>.",
      "rows": "The number of rows per page of results",
      "mailto": "The email address to identify yourself and access the 'polite pool'",
      "offset": "The number of rows to skip before returning. See <a href='#cursors'>Retrieving large results sets</a>."
    }
  },
  "members/get": {
    "accessPath": [
      "members",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/members/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns metadata for a Crossref member, as an example use id 324"
  },
  "prefixes/listWorks": {
    "accessPath": [
      "prefixes",
      "listWorks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/prefixes/{prefix}/works",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "prefix"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "rows",
      "order",
      "facet",
      "sample",
      "sort",
      "offset",
      "mailto",
      "select",
      "query",
      "filter",
      "cursor"
    ],
    "description": "Returns list of works associated with specified {prefix}.\n\nIn addition to the `query` parameter, this endpoint supports the following <a href=\"#queries\">field queries</a>:\n\n + `query.affiliation` - query contributor affiliations\n + `query.author` - query author given and family names\n + `query.bibliographic` - query bibliographic information, useful for citation look up, includes titles, authors, ISSNs and publication years\n + `query.chair` - query chair given and family names\n + `query.container-title` - query container title aka. publication name\n + `query.contributor` - query author, editor, chair and translator given and family names\n + `query.degree` - query degree\n + `query.description` - query description\n + `query.editor` - query editor given and family names\n + `query.event-acronym` - query acronym of the event\n + `query.event-location` - query location of the event\n + `query.event-name` - query name of the event\n + `query.event-sponsor` - query sponsor of the event\n + `query.event-theme` - query theme of the event\n + `query.funder-name` - query name of the funder\n + `query.publisher-location` - query location of the publisher\n + `query.publisher-name` - query publisher name\n + `query.standards-body-acronym` - query acronym of the standards body\n + `query.standards-body-name` - query standards body name\n + `query.title` - query title\n + `query.translator` - query translator given and family names\n\n`sort`: <a href=\"#sort\">Sorting</a> by the following fields is supported:\n\n`citation` `created` `deposited` `indexed` `is-referenced-by-count` `issued` `published` `published-online` `published-print` `references-count` `relevance` `score` `updated` .\n\nNote that the following types of sorting cannot be combined with a `cursor`: `issued`, `published`, `published-print`, `published-online`.\n\n`facet`: This endpoint supports the following <a href=\"#facets\">facets</a>:\n\n + `affiliation` - author affiliation\n + `archive` - archive location\n + `assertion` - custom Crossmark assertion name\n + `assertion-group` - custom Crossmark assertion group name\n + `category-name` - category name of work\n + `container-title` - [max value 100], work container title, such as journal title, or book title\n + `funder-doi` - funder DOI\n + `funder-name` - funder name as deposited it appears in a metadata record\n + `issn` - [max value 100], journal ISSN (any - print, electronic, link)\n + `journal-issue` - journal issue number\n + `journal-volume` - journal volume\n + `license` - license URI of work\n + `link-application` - intended application of the full text link\n + `orcid` - [max value 100], contributor ORCID\n + `published` - earliest year of publication\n + `publisher-name` - publisher name of work\n + `relation-type` - relation type described by work or described by another work with work as object\n + `ror-id` - institution ROR ID\n + `source` - source of the DOI\n + `type-name` - work type name, such as journal-article or book-chapter\n + `update-type` - significant update type\n\n`filter`: See [our documentation website](https://www.crossref.org/documentation/retrieve-metadata/rest-api/rest-api-filters/) for a full list of available filters.\n\n\n`select`: You can <a href=\"#select\">select</a> any of the following fields:\n\n`DOI` `ISBN` `ISSN` `URL` `abstract` `accepted` `alternative-id` `approved` `archive` `article-number` `assertion` `author` `chair` `clinical-trial-number` `container-title` `content-created` `content-domain` `contributor` `created` `degree` `deposited` `editor` `event` `funder` `group-title` `indexed` `is-referenced-by-count` `issn-type` `issue` `issued` `license` `link` `member` `original-title` `page` `posted` `prefix` `published` `published-online` `published-print` `publisher` `publisher-location` `reference` `references-count` `relation` `resource` `score` `short-container-title` `short-title` `standards-body` `subject` `subtitle` `title` `translator` `type` `update-policy` `update-to` `updated-by` `volume` ",
    "parameterDescriptions": {
      "rows": "The number of rows per page of results",
      "order": "Specify the order of sorted results, e.g. asc or desc (default).",
      "facet": "Retrieve counts for pre-defined facets e.g. `type-name:*` returns counts of all works by type. See <a href='#facets'>Facets</a>.",
      "sample": "Retrieve `N` randomly sampled items",
      "sort": "Sort results by a certain field. See <a href='#sort'>Sorting</a>.",
      "offset": "The number of rows to skip before returning. See <a href='#cursors'>Retrieving large results sets</a>.",
      "mailto": "The email address to identify yourself and access the 'polite pool'",
      "select": "Select certain fields, supports a comma separated list of fields. See <a href='#select'>Select response fields</a>",
      "query": "Query certain fields. See <a href='#queries'>Queries</a>.",
      "filter": "Filter by certain fields. See <a href='#filters'>filters</a>",
      "cursor": "Page through large result sets. See <a href='#cursors'>Retrieving large results sets</a>."
    }
  },
  "funders/listWorks": {
    "accessPath": [
      "funders",
      "listWorks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/funders/{id}/works",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "rows",
      "order",
      "facet",
      "sample",
      "sort",
      "offset",
      "mailto",
      "select",
      "query",
      "filter",
      "cursor"
    ],
    "description": "Returns list of works associated with the specified {id}.\n\nIn addition to the `query` parameter, this endpoint supports the following <a href=\"#queries\">field queries</a>:\n\n + `query.affiliation` - query contributor affiliations\n + `query.author` - query author given and family names\n + `query.bibliographic` - query bibliographic information, useful for citation look up, includes titles, authors, ISSNs and publication years\n + `query.chair` - query chair given and family names\n + `query.container-title` - query container title aka. publication name\n + `query.contributor` - query author, editor, chair and translator given and family names\n + `query.degree` - query degree\n + `query.description` - query description\n + `query.editor` - query editor given and family names\n + `query.event-acronym` - query acronym of the event\n + `query.event-location` - query location of the event\n + `query.event-name` - query name of the event\n + `query.event-sponsor` - query sponsor of the event\n + `query.event-theme` - query theme of the event\n + `query.funder-name` - query name of the funder\n + `query.publisher-location` - query location of the publisher\n + `query.publisher-name` - query publisher name\n + `query.standards-body-acronym` - query acronym of the standards body\n + `query.standards-body-name` - query standards body name\n + `query.title` - query title\n + `query.translator` - query translator given and family names\n\n`sort`: <a href=\"#sort\">Sorting</a> by the following fields is supported:\n\n`citation` `created` `deposited` `indexed` `is-referenced-by-count` `issued` `published` `published-online` `published-print` `references-count` `relevance` `score` `updated` .\n\nNote that the following types of sorting cannot be combined with a `cursor`: `issued`, `published`, `published-print`, `published-online`.\n\n`facet`: This endpoint supports the following <a href=\"#facets\">facets</a>:\n\n + `affiliation` - author affiliation\n + `archive` - archive location\n + `assertion` - custom Crossmark assertion name\n + `assertion-group` - custom Crossmark assertion group name\n + `category-name` - category name of work\n + `container-title` - [max value 100], work container title, such as journal title, or book title\n + `funder-doi` - funder DOI\n + `funder-name` - funder name as deposited it appears in a metadata record\n + `issn` - [max value 100], journal ISSN (any - print, electronic, link)\n + `journal-issue` - journal issue number\n + `journal-volume` - journal volume\n + `license` - license URI of work\n + `link-application` - intended application of the full text link\n + `orcid` - [max value 100], contributor ORCID\n + `published` - earliest year of publication\n + `publisher-name` - publisher name of work\n + `relation-type` - relation type described by work or described by another work with work as object\n + `ror-id` - institution ROR ID\n + `source` - source of the DOI\n + `type-name` - work type name, such as journal-article or book-chapter\n + `update-type` - significant update type\n\n`filter`: See [our documentation website](https://www.crossref.org/documentation/retrieve-metadata/rest-api/rest-api-filters/) for a full list of available filters.\n\n\n`select`: You can <a href=\"#select\">select</a> any of the following fields:\n\n`DOI` `ISBN` `ISSN` `URL` `abstract` `accepted` `alternative-id` `approved` `archive` `article-number` `assertion` `author` `chair` `clinical-trial-number` `container-title` `content-created` `content-domain` `contributor` `created` `degree` `deposited` `editor` `event` `funder` `group-title` `indexed` `is-referenced-by-count` `issn-type` `issue` `issued` `license` `link` `member` `original-title` `page` `posted` `prefix` `published` `published-online` `published-print` `publisher` `publisher-location` `reference` `references-count` `relation` `resource` `score` `short-container-title` `short-title` `standards-body` `subject` `subtitle` `title` `translator` `type` `update-policy` `update-to` `updated-by` `volume` ",
    "parameterDescriptions": {
      "rows": "The number of rows per page of results",
      "order": "Specify the order of sorted results, e.g. asc or desc (default).",
      "facet": "Retrieve counts for pre-defined facets e.g. `type-name:*` returns counts of all works by type. See <a href='#facets'>Facets</a>.",
      "sample": "Retrieve `N` randomly sampled items",
      "sort": "Sort results by a certain field. See <a href='#sort'>Sorting</a>.",
      "offset": "The number of rows to skip before returning. See <a href='#cursors'>Retrieving large results sets</a>.",
      "mailto": "The email address to identify yourself and access the 'polite pool'",
      "select": "Select certain fields, supports a comma separated list of fields. See <a href='#select'>Select response fields</a>",
      "query": "Query certain fields. See <a href='#queries'>Queries</a>.",
      "filter": "Filter by certain fields. See <a href='#filters'>filters</a>",
      "cursor": "Page through large result sets. See <a href='#cursors'>Retrieving large results sets</a>.",
      "id": "The id of the funder"
    }
  },
  "journals/get": {
    "accessPath": [
      "journals",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/journals/{issn}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "issn"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns information about a journal with the given ISSN, as an example use ISSN 03064530",
    "parameterDescriptions": {
      "issn": "The ISSN identifier associated with the journal"
    }
  },
  "types/get": {
    "accessPath": [
      "types",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/types/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns information about a metadata work type."
  },
  "licenses/list": {
    "accessPath": [
      "licenses",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/licenses",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "query",
      "cursor",
      "rows",
      "mailto",
      "offset"
    ],
    "description": "Returns a list of licenses.",
    "parameterDescriptions": {
      "query": "Query certain fields. See <a href='#queries'>Queries</a>.",
      "cursor": "Page through large result sets. See <a href='#cursors'>Retrieving large results sets</a>",
      "rows": "The number of rows per page of results",
      "mailto": "The email address to identify yourself and access the 'polite pool'",
      "offset": "The number of rows to skip before returning. See <a href='#cursors'>Retrieving large results sets</a>."
    }
  },
  "types/list": {
    "accessPath": [
      "types",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/types",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "rows",
      "mailto",
      "offset"
    ],
    "description": "Returns a list of valid work types.",
    "parameterDescriptions": {
      "rows": "The number of rows per page of results",
      "mailto": "The email address to identify yourself and access the 'polite pool'",
      "offset": "The number of rows to skip before returning. See <a href='#cursors'>Retrieving large results sets</a>."
    }
  },
  "works/get": {
    "accessPath": [
      "works",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/works/{doi}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "doi"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns metadata for the specified Crossref DOI, as an example use DOI 10.5555/12345678",
    "parameterDescriptions": {
      "doi": "The DOI identifier of the content item."
    }
  },
  "types/listWorks": {
    "accessPath": [
      "types",
      "listWorks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/types/{id}/works",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "rows",
      "order",
      "facet",
      "sample",
      "sort",
      "offset",
      "mailto",
      "select",
      "query",
      "filter",
      "cursor"
    ],
    "description": "Returns list of works of type {id}.\n\nIn addition to the `query` parameter, this endpoint supports the following <a href=\"#queries\">field queries</a>:\n\n + `query.affiliation` - query contributor affiliations\n + `query.author` - query author given and family names\n + `query.bibliographic` - query bibliographic information, useful for citation look up, includes titles, authors, ISSNs and publication years\n + `query.chair` - query chair given and family names\n + `query.container-title` - query container title aka. publication name\n + `query.contributor` - query author, editor, chair and translator given and family names\n + `query.degree` - query degree\n + `query.description` - query description\n + `query.editor` - query editor given and family names\n + `query.event-acronym` - query acronym of the event\n + `query.event-location` - query location of the event\n + `query.event-name` - query name of the event\n + `query.event-sponsor` - query sponsor of the event\n + `query.event-theme` - query theme of the event\n + `query.funder-name` - query name of the funder\n + `query.publisher-location` - query location of the publisher\n + `query.publisher-name` - query publisher name\n + `query.standards-body-acronym` - query acronym of the standards body\n + `query.standards-body-name` - query standards body name\n + `query.title` - query title\n + `query.translator` - query translator given and family names\n\n`sort`: <a href=\"#sort\">Sorting</a> by the following fields is supported:\n\n`citation` `created` `deposited` `indexed` `is-referenced-by-count` `issued` `published` `published-online` `published-print` `references-count` `relevance` `score` `updated` .\n\nNote that the following types of sorting cannot be combined with a `cursor`: `issued`, `published`, `published-print`, `published-online`.\n\n`facet`: This endpoint supports the following <a href=\"#facets\">facets</a>:\n\n + `affiliation` - author affiliation\n + `archive` - archive location\n + `assertion` - custom Crossmark assertion name\n + `assertion-group` - custom Crossmark assertion group name\n + `category-name` - category name of work\n + `container-title` - [max value 100], work container title, such as journal title, or book title\n + `funder-doi` - funder DOI\n + `funder-name` - funder name as deposited it appears in a metadata record\n + `issn` - [max value 100], journal ISSN (any - print, electronic, link)\n + `journal-issue` - journal issue number\n + `journal-volume` - journal volume\n + `license` - license URI of work\n + `link-application` - intended application of the full text link\n + `orcid` - [max value 100], contributor ORCID\n + `published` - earliest year of publication\n + `publisher-name` - publisher name of work\n + `relation-type` - relation type described by work or described by another work with work as object\n + `ror-id` - institution ROR ID\n + `source` - source of the DOI\n + `type-name` - work type name, such as journal-article or book-chapter\n + `update-type` - significant update type\n\n`filter`: See [our documentation website](https://www.crossref.org/documentation/retrieve-metadata/rest-api/rest-api-filters/) for a full list of available filters.\n\n\n`select`: You can <a href=\"#select\">select</a> any of the following fields:\n\n`DOI` `ISBN` `ISSN` `URL` `abstract` `accepted` `alternative-id` `approved` `archive` `article-number` `assertion` `author` `chair` `clinical-trial-number` `container-title` `content-created` `content-domain` `contributor` `created` `degree` `deposited` `editor` `event` `funder` `group-title` `indexed` `is-referenced-by-count` `issn-type` `issue` `issued` `license` `link` `member` `original-title` `page` `posted` `prefix` `published` `published-online` `published-print` `publisher` `publisher-location` `reference` `references-count` `relation` `resource` `score` `short-container-title` `short-title` `standards-body` `subject` `subtitle` `title` `translator` `type` `update-policy` `update-to` `updated-by` `volume` ",
    "parameterDescriptions": {
      "rows": "The number of rows per page of results",
      "order": "Specify the order of sorted results, e.g. asc or desc (default).",
      "facet": "Retrieve counts for pre-defined facets e.g. `type-name:*` returns counts of all works by type. See <a href='#facets'>Facets</a>.",
      "sample": "Retrieve `N` randomly sampled items",
      "sort": "Sort results by a certain field. See <a href='#sort'>Sorting</a>.",
      "offset": "The number of rows to skip before returning. See <a href='#cursors'>Retrieving large results sets</a>.",
      "mailto": "The email address to identify yourself and access the 'polite pool'",
      "select": "Select certain fields, supports a comma separated list of fields. See <a href='#select'>Select response fields</a>",
      "query": "Query certain fields. See <a href='#queries'>Queries</a>.",
      "filter": "Filter by certain fields. See <a href='#filters'>filters</a>",
      "cursor": "Page through large result sets. See <a href='#cursors'>Retrieving large results sets</a>."
    }
  },
  "works/list": {
    "accessPath": [
      "works",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/works",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "rows",
      "order",
      "facet",
      "sample",
      "sort",
      "offset",
      "mailto",
      "select",
      "query",
      "filter",
      "cursor"
    ],
    "description": "Returns a list of all works (journal articles, conference proceedings, books, components, etc), 20 per page by default.\n\nIn addition to the `query` parameter, this endpoint supports the following <a href=\"#queries\">field queries</a>:\n\n + `query.affiliation` - query contributor affiliations\n + `query.author` - query author given and family names\n + `query.bibliographic` - query bibliographic information, useful for citation look up, includes titles, authors, ISSNs and publication years\n + `query.chair` - query chair given and family names\n + `query.container-title` - query container title aka. publication name\n + `query.contributor` - query author, editor, chair and translator given and family names\n + `query.degree` - query degree\n + `query.description` - query description\n + `query.editor` - query editor given and family names\n + `query.event-acronym` - query acronym of the event\n + `query.event-location` - query location of the event\n + `query.event-name` - query name of the event\n + `query.event-sponsor` - query sponsor of the event\n + `query.event-theme` - query theme of the event\n + `query.funder-name` - query name of the funder\n + `query.publisher-location` - query location of the publisher\n + `query.publisher-name` - query publisher name\n + `query.standards-body-acronym` - query acronym of the standards body\n + `query.standards-body-name` - query standards body name\n + `query.title` - query title\n + `query.translator` - query translator given and family names\n\n`sort`: <a href=\"#sort\">Sorting</a> by the following fields is supported:\n\n`citation` `created` `deposited` `indexed` `is-referenced-by-count` `issued` `published` `published-online` `published-print` `references-count` `relevance` `score` `updated` .\n\nNote that the following types of sorting cannot be combined with a `cursor`: `issued`, `published`, `published-print`, `published-online`.\n\n`facet`: This endpoint supports the following <a href=\"#facets\">facets</a>:\n\n + `affiliation` - author affiliation\n + `archive` - archive location\n + `assertion` - custom Crossmark assertion name\n + `assertion-group` - custom Crossmark assertion group name\n + `category-name` - category name of work\n + `container-title` - [max value 100], work container title, such as journal title, or book title\n + `funder-doi` - funder DOI\n + `funder-name` - funder name as deposited it appears in a metadata record\n + `issn` - [max value 100], journal ISSN (any - print, electronic, link)\n + `journal-issue` - journal issue number\n + `journal-volume` - journal volume\n + `license` - license URI of work\n + `link-application` - intended application of the full text link\n + `orcid` - [max value 100], contributor ORCID\n + `published` - earliest year of publication\n + `publisher-name` - publisher name of work\n + `relation-type` - relation type described by work or described by another work with work as object\n + `ror-id` - institution ROR ID\n + `source` - source of the DOI\n + `type-name` - work type name, such as journal-article or book-chapter\n + `update-type` - significant update type\n\n`filter`: See [our documentation website](https://www.crossref.org/documentation/retrieve-metadata/rest-api/rest-api-filters/) for a full list of available filters.\n\n\n`select`: You can <a href=\"#select\">select</a> any of the following fields:\n\n`DOI` `ISBN` `ISSN` `URL` `abstract` `accepted` `alternative-id` `approved` `archive` `article-number` `assertion` `author` `chair` `clinical-trial-number` `container-title` `content-created` `content-domain` `contributor` `created` `degree` `deposited` `editor` `event` `funder` `group-title` `indexed` `is-referenced-by-count` `issn-type` `issue` `issued` `license` `link` `member` `original-title` `page` `posted` `prefix` `published` `published-online` `published-print` `publisher` `publisher-location` `reference` `references-count` `relation` `resource` `score` `short-container-title` `short-title` `standards-body` `subject` `subtitle` `title` `translator` `type` `update-policy` `update-to` `updated-by` `volume` ",
    "parameterDescriptions": {
      "rows": "The number of rows per page of results",
      "order": "Specify the order of sorted results, e.g. asc or desc (default).",
      "facet": "Retrieve counts for pre-defined facets e.g. `type-name:*` returns counts of all works by type. See <a href='#facets'>Facets</a>.",
      "sample": "Retrieve `N` randomly sampled items",
      "sort": "Sort results by a certain field. See <a href='#sort'>Sorting</a>.",
      "offset": "The number of rows to skip before returning. See <a href='#cursors'>Retrieving large results sets</a>.",
      "mailto": "The email address to identify yourself and access the 'polite pool'",
      "select": "Select certain fields, supports a comma separated list of fields. See <a href='#select'>Select response fields</a>",
      "query": "Query certain fields. See <a href='#queries'>Queries</a>.",
      "filter": "Filter by certain fields. See <a href='#filters'>filters</a>",
      "cursor": "Page through large result sets. See <a href='#cursors'>Retrieving large results sets</a>."
    }
  },
  "works/listAgency": {
    "accessPath": [
      "works",
      "listAgency"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/works/{doi}/agency",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "doi"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Gets the agency associated with a specific work by its DOI, as an example use DOI 10.5555/12345678",
    "parameterDescriptions": {
      "doi": "The DOI identifier of the content item."
    }
  },
  "members/list": {
    "accessPath": [
      "members",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/members",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cursor",
      "filter",
      "query",
      "rows",
      "mailto",
      "offset"
    ],
    "description": "Returns a list of organisations that have registered content with Crossref.\n\n`filter`: See [our documentation website](https://www.crossref.org/documentation/retrieve-metadata/rest-api/rest-api-filters/) for a full list of available filters. This endpoint supports the following filters:\n\n + `backfile-doi-count` - members with given count of DOIs for material published more than two years ago\n + `current-doi-count` - members with given count of DOIs for material published within last two years\n + `prefix` - members with given prefix",
    "parameterDescriptions": {
      "cursor": "Page through large result sets. See <a href='#cursors'>Retrieving large results sets</a>.",
      "filter": "Filter by certain fields. See <a href='#filters'>filters</a>",
      "query": "Query certain fields. See <a href='#queries'>Queries</a>.",
      "rows": "The number of rows per page of results",
      "mailto": "The email address to identify yourself and access the 'polite pool'",
      "offset": "The number of rows to skip before returning. See <a href='#cursors'>Retrieving large results sets</a>."
    }
  },
  "journals/listWorks": {
    "accessPath": [
      "journals",
      "listWorks"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/journals/{issn}/works",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "issn"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "rows",
      "order",
      "facet",
      "sample",
      "sort",
      "offset",
      "mailto",
      "select",
      "query",
      "filter",
      "cursor"
    ],
    "description": "Returns a list of works in the journal identified by {issn}.\n\nIn addition to the `query` parameter, this endpoint supports the following <a href=\"#queries\">field queries</a>:\n\n + `query.affiliation` - query contributor affiliations\n + `query.author` - query author given and family names\n + `query.bibliographic` - query bibliographic information, useful for citation look up, includes titles, authors, ISSNs and publication years\n + `query.chair` - query chair given and family names\n + `query.container-title` - query container title aka. publication name\n + `query.contributor` - query author, editor, chair and translator given and family names\n + `query.degree` - query degree\n + `query.description` - query description\n + `query.editor` - query editor given and family names\n + `query.event-acronym` - query acronym of the event\n + `query.event-location` - query location of the event\n + `query.event-name` - query name of the event\n + `query.event-sponsor` - query sponsor of the event\n + `query.event-theme` - query theme of the event\n + `query.funder-name` - query name of the funder\n + `query.publisher-location` - query location of the publisher\n + `query.publisher-name` - query publisher name\n + `query.standards-body-acronym` - query acronym of the standards body\n + `query.standards-body-name` - query standards body name\n + `query.title` - query title\n + `query.translator` - query translator given and family names\n\n`sort`: <a href=\"#sort\">Sorting</a> by the following fields is supported:\n\n`citation` `created` `deposited` `indexed` `is-referenced-by-count` `issued` `published` `published-online` `published-print` `references-count` `relevance` `score` `updated` .\n\nNote that the following types of sorting cannot be combined with a `cursor`: `issued`, `published`, `published-print`, `published-online`.\n\n`facet`: This endpoint supports the following <a href=\"#facets\">facets</a>:\n\n + `affiliation` - author affiliation\n + `archive` - archive location\n + `assertion` - custom Crossmark assertion name\n + `assertion-group` - custom Crossmark assertion group name\n + `category-name` - category name of work\n + `container-title` - [max value 100], work container title, such as journal title, or book title\n + `funder-doi` - funder DOI\n + `funder-name` - funder name as deposited it appears in a metadata record\n + `issn` - [max value 100], journal ISSN (any - print, electronic, link)\n + `journal-issue` - journal issue number\n + `journal-volume` - journal volume\n + `license` - license URI of work\n + `link-application` - intended application of the full text link\n + `orcid` - [max value 100], contributor ORCID\n + `published` - earliest year of publication\n + `publisher-name` - publisher name of work\n + `relation-type` - relation type described by work or described by another work with work as object\n + `ror-id` - institution ROR ID\n + `source` - source of the DOI\n + `type-name` - work type name, such as journal-article or book-chapter\n + `update-type` - significant update type\n\n`filter`: See [our documentation website](https://www.crossref.org/documentation/retrieve-metadata/rest-api/rest-api-filters/) for a full list of available filters.\n\n\n`select`: You can <a href=\"#select\">select</a> any of the following fields:\n\n`DOI` `ISBN` `ISSN` `URL` `abstract` `accepted` `alternative-id` `approved` `archive` `article-number` `assertion` `author` `chair` `clinical-trial-number` `container-title` `content-created` `content-domain` `contributor` `created` `degree` `deposited` `editor` `event` `funder` `group-title` `indexed` `is-referenced-by-count` `issn-type` `issue` `issued` `license` `link` `member` `original-title` `page` `posted` `prefix` `published` `published-online` `published-print` `publisher` `publisher-location` `reference` `references-count` `relation` `resource` `score` `short-container-title` `short-title` `standards-body` `subject` `subtitle` `title` `translator` `type` `update-policy` `update-to` `updated-by` `volume` ",
    "parameterDescriptions": {
      "rows": "The number of rows per page of results",
      "order": "Specify the order of sorted results, e.g. asc or desc (default).",
      "facet": "Retrieve counts for pre-defined facets e.g. `type-name:*` returns counts of all works by type. See <a href='#facets'>Facets</a>.",
      "sample": "Retrieve `N` randomly sampled items",
      "sort": "Sort results by a certain field. See <a href='#sort'>Sorting</a>.",
      "offset": "The number of rows to skip before returning. See <a href='#cursors'>Retrieving large results sets</a>.",
      "mailto": "The email address to identify yourself and access the 'polite pool'",
      "select": "Select certain fields, supports a comma separated list of fields. See <a href='#select'>Select response fields</a>",
      "query": "Query certain fields. See <a href='#queries'>Queries</a>.",
      "filter": "Filter by certain fields. See <a href='#filters'>filters</a>",
      "cursor": "Page through large result sets. See <a href='#cursors'>Retrieving large results sets</a>.",
      "issn": "The ISSN identifier associated with the journal"
    }
  },
  "funders/get": {
    "accessPath": [
      "funders",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/funders/{id}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "id"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns metadata for specified funder **and** its suborganizations, as an example use id 501100006004",
    "parameterDescriptions": {
      "id": "The id of the funder"
    }
  },
  "funders/list": {
    "accessPath": [
      "funders",
      "list"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/funders",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "filter",
      "cursor",
      "query",
      "rows",
      "mailto",
      "offset"
    ],
    "description": "Returns a list of all funders in the [Funder Registry](https://gitlab.com/crossref/open_funder_registry).\n\n`filter`: See [our documentation website](https://www.crossref.org/documentation/retrieve-metadata/rest-api/rest-api-filters/) for a full list of available filters. This endpoint supports the following filters:\n\n + `location` - funders located in given country",
    "parameterDescriptions": {
      "filter": "Search funders by location using a Lucene based syntax. See <a href='#filters'>Filters</a>",
      "cursor": "Page through large result sets. See <a href='#cursors'>Retrieving large results sets</a>.",
      "query": "Query certain fields. See <a href='#queries'>Queries</a>.",
      "rows": "The number of rows per page of results",
      "mailto": "The email address to identify yourself and access the 'polite pool'",
      "offset": "The number of rows to skip before returning. See <a href='#cursors'>Retrieving large results sets</a>."
    }
  },
  "prefixes/get": {
    "accessPath": [
      "prefixes",
      "get"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/prefixes/{prefix}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "prefix"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Returns metadata for the DOI owner prefix, as an example use prefix 10.1016"
  }
} satisfies ToolRuntimeMetadataMap;
