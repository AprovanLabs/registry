import type { MemberMessage, MembersMessage, WorksMessage } from "./schemas.js";

export type MembersOperations = {
  /**
   * Returns list of works associated with a Crossref member (deposited by a Crossref member) with {id}.  In addition to the `query` parameter, this endpoint supports the following <a href="#queries">field queries</a>:   + `query.affiliation` - query contributor affiliations  + `query.author` - query author given and family names  + `query.bibliographic` - query bibliographic information, useful for citation look up, includes titles, authors, ISSNs and publication years  + `query.chair` - query chair given and family names  + `query.container-title` - query container title aka. publication name  + `query.contributor` - query author, editor, chair and translator given and family names  + `query.degree` - query degree  + `query.description` - query description  + `query.editor` - query editor given and family names  + `query.event-acronym` - query acronym of the event  + `query.event-location` - query location of the event  + `query.event-name` - query name of the event  + `query.event-sponsor` - query sponsor of the event  + `query.event-theme` - query theme of the event  + `query.funder-name` - query name of the funder  + `query.publisher-location` - query location of the publisher  + `query.publisher-name` - query publisher name  + `query.standards-body-acronym` - query acronym of the standards body  + `query.standards-body-name` - query standards body name  + `query.title` - query title  + `query.translator` - query translator given and family names  `sort`: <a href="#sort">Sorting</a> by the following fields is supported:  `citation` `created` `deposited` `indexed` `is-referenced-by-count` `issued` `published` `published-online` `published-print` `references-count` `relevance` `score` `updated` .  Note that the following types of sorting cannot be combined with a `cursor`: `issued`, `published`, `published-print`, `published-online`.  `facet`: This endpoint supports the following <a href="#facets">facets</a>:   + `affiliation` - author affiliation  + `archive` - archive location  + `assertion` - custom Crossmark assertion name  + `assertion-group` - custom Crossmark assertion group name  + `category-name` - category name of work  + `container-title` - [max value 100], work container title, such as journal title, or book title  + `funder-doi` - funder DOI  + `funder-name` - funder name as deposited it appears in a metadata record  + `issn` - [max value 100], journal ISSN (any - print, electronic, link)  + `journal-issue` - journal issue number  + `journal-volume` - journal volume  + `license` - license URI of work  + `link-application` - intended application of the full text link  + `orcid` - [max value 100], contributor ORCID  + `published` - earliest year of publication  + `publisher-name` - publisher name of work  + `relation-type` - relation type described by work or described by another work with work as object  + `ror-id` - institution ROR ID  + `source` - source of the DOI  + `type-name` - work type name, such as journal-article or book-chapter  + `update-type` - significant update type  `filter`: See [our documentation website](https://www.crossref.org/documentation/retrieve-metadata/rest-api/rest-api-filters/) for a full list of available filters.   `select`: You can <a href="#select">select</a> any of the following fields:  `DOI` `ISBN` `ISSN` `URL` `abstract` `accepted` `alternative-id` `approved` `archive` `article-number` `assertion` `author` `chair` `clinical-trial-number` `container-title` `content-created` `content-domain` `contributor` `created` `degree` `deposited` `editor` `event` `funder` `group-title` `indexed` `is-referenced-by-count` `issn-type` `issue` `issued` `license` `link` `member` `original-title` `page` `posted` `prefix` `published` `published-online` `published-print` `publisher` `publisher-location` `reference` `references-count` `relation` `resource` `score` `short-container-title` `short-title` `standards-body` `subject` `subtitle` `title` `translator` `type` `update-policy` `update-to` `updated-by` `volume` 
   */
  listWorks: (input: {
    id: number;
    /** The number of rows per page of results */
    rows?: number;
    /** Specify the order of sorted results, e.g. asc or desc (default). */
    order?: string;
    /** Retrieve counts for pre-defined facets e.g. `type-name:*` returns counts of all works by type. See <a href='#facets'>Facets</a>. */
    facet?: string;
    /** Retrieve `N` randomly sampled items */
    sample?: number;
    /** Sort results by a certain field. See <a href='#sort'>Sorting</a>. */
    sort?: string;
    /** The number of rows to skip before returning. See <a href='#cursors'>Retrieving large results sets</a>. */
    offset?: number;
    /** The email address to identify yourself and access the 'polite pool' */
    mailto?: string;
    /** Select certain fields, supports a comma separated list of fields. See <a href='#select'>Select response fields</a> */
    select?: string;
    /** Query certain fields. See <a href='#queries'>Queries</a>. */
    query?: string;
    /** Filter by certain fields. See <a href='#filters'>filters</a> */
    filter?: string;
    /** Page through large result sets. See <a href='#cursors'>Retrieving large results sets</a>. */
    cursor?: string;
  }) => Promise<WorksMessage>;

  /**
   * Returns metadata for a Crossref member, as an example use id 324
   */
  get: (input: {
    id: number;
  }) => Promise<MemberMessage>;

  /**
   * Returns a list of organisations that have registered content with Crossref.  `filter`: See [our documentation website](https://www.crossref.org/documentation/retrieve-metadata/rest-api/rest-api-filters/) for a full list of available filters. This endpoint supports the following filters:   + `backfile-doi-count` - members with given count of DOIs for material published more than two years ago  + `current-doi-count` - members with given count of DOIs for material published within last two years  + `prefix` - members with given prefix
   */
  list: (input: {
    /** Page through large result sets. See <a href='#cursors'>Retrieving large results sets</a>. */
    cursor?: string;
    /** Filter by certain fields. See <a href='#filters'>filters</a> */
    filter?: string;
    /** Query certain fields. See <a href='#queries'>Queries</a>. */
    query?: string;
    /** The number of rows per page of results */
    rows?: number;
    /** The email address to identify yourself and access the 'polite pool' */
    mailto?: string;
    /** The number of rows to skip before returning. See <a href='#cursors'>Retrieving large results sets</a>. */
    offset?: number;
  }) => Promise<MembersMessage>;
};
