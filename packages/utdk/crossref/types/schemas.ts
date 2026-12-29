export type Affiliation = {
  name: string;
  place?: (string)[];
  department?: (string)[];
  acronym?: (string)[];
  id?: (AffiliationIdentifier)[];
};

export type AffiliationIdentifier = {
  id: string;
  "id-type": string;
  "asserted-by": string;
};

export type Agency = {
  id: string;
  label: string;
};

export type AgencyMessage = {
  status: string;
  "message-type": string;
  "message-version": string;
  message: DoiAgency;
};

export type Author = {
  role?: (ContributorRole)[];
  ORCID?: string;
  suffix?: string;
  given?: string;
  family?: string;
  affiliation: (Affiliation)[];
  name?: string;
  "authenticated-orcid"?: boolean;
  prefix?: string;
  sequence: string;
};

export type AwardAmount = {
  amount: number;
  currency?: string;
  percentage?: number;
};

export type BreakdownsObject = {
  "dois-by-issued-year": ((number)[])[];
};

export type ContributorRole = {
  role: string;
  /** [crossref, credit] */
  vocabulary: string;
};

export type Coverage = {
  "last-status-check-time": number;
  affiliations: number;
  abstracts: number;
  orcids: number;
  licenses: number;
  references: number;
  funders: number;
  "similarity-checking": number;
  "award-numbers": number;
  "ror-ids": number;
  "update-policies": number;
  "resource-links": number;
  descriptions: number;
};

export type CoverageFull = {
  "affiliations-current": number;
  "similarity-checking-current": number;
  "descriptions-current": number;
  "ror-ids-current": number;
  "references-backfie": number;
  "funders-backfile": number;
  "licenses-backfile": number;
  "funders-current": number;
  "affiliations-backfile": number;
  "resource-links-backfile": number;
  "orcids-backfile": number;
  "update-policies-current": number;
  "ror-ids-backfile": number;
  "orcids-current": number;
  "similarity-checking-backfile": number;
  "descriptions-backfile": number;
  "award-numbers-backfile": number;
  "update-policies-backfile": number;
  "licenses-current": number;
  "award-numbers-current": number;
  "abstracts-backfile": number;
  "resource-links-current": number;
  "abstracts-current": number;
  "references-current": number;
};

export type CoverageObject = { [key: string]: Coverage | undefined };

export type CoverageTypeObject = {
  all: CoverageObject;
  current: CoverageObject;
  backfile: CoverageObject;
};

export type Date = {
  "date-parts": ((number)[])[];
  "date-time": string;
  timestamp: number;
};

export type DateAndVersion = {
  "date-parts": ((number)[])[];
  version: string;
};

export type DateParts = {
  "date-parts": ((unknown)[])[];
};

export type DoiAgency = {
  /** The DOI identifier of the content item. */
  DOI: string;
  agency: Agency;
};

export type DoiCounts = {
  "total-dois": number;
  "current-dois": number;
  "backfile-dois": number;
};

export type Flags = {
  "deposits-abstracts-current": boolean;
  "deposits-orcids-current": boolean;
  deposits: boolean;
  "deposits-affiliations-backfile": boolean;
  "deposits-update-policies-backfile": boolean;
  "deposits-award-numbers-current": boolean;
  "deposits-resource-links-current": boolean;
  "deposits-ror-ids-current": boolean;
  "deposits-articles": boolean;
  "deposits-affiliations-current": boolean;
  "deposits-funders-current": boolean;
  "deposits-references-backfile": boolean;
  "deposits-ror-ids-backfile": boolean;
  "deposits-abstracts-backfile": boolean;
  "deposits-licenses-backfile": boolean;
  "deposits-award-numbers-backfile": boolean;
  "deposits-descriptions-current": boolean;
  "deposits-references-current": boolean;
  "deposits-resource-links-backfile": boolean;
  "deposits-descriptions-backfile": boolean;
  "deposits-orcids-backfile": boolean;
  "deposits-funders-backfile": boolean;
  "deposits-update-policies-current": boolean;
  "deposits-licenses-current": boolean;
};

export type Funder = {
  /** The id of the funder */
  id: string;
  /** The geographic location of the funder */
  location: string;
  name: string;
  /** Other names this funder may be identified with */
  "alt-names": (string)[];
  uri: string;
  replaces: (string)[];
  "replaced-by": (string)[];
  tokens: (string)[];
};

export type FunderFull = {
  "hierarchy-names": HierarchyNamesObject;
  "replaced-by": (string)[];
  "work-count": number;
  name: string;
  descendants: (string)[];
  "descendant-work-count": number;
  /** The id of the funder */
  id: string;
  tokens: (string)[];
  replaces: (string)[];
  uri: string;
  hierarchy: FunderHierarchy;
  /** Other names this funder may be identified with */
  "alt-names": (string)[];
  /** The geographic location of the funder */
  location: string;
};

export type FunderHierarchy = {
  more?: boolean;
  [key: string]: unknown;
};

export type FunderIdentifier = {
  id: string;
  "id-type": string;
  "asserted-by": string;
};

export type FunderMessage = {
  status: string;
  "message-type": string;
  "message-version": string;
  message: FunderFull;
};

export type Funders = {
  "items-per-page": number;
  query: Query;
  "total-results": number;
  items: (Funder)[];
};

export type FundersMessage = {
  status: string;
  "message-type": string;
  "message-version": string;
  message: Funders;
};

export type Funding = {
  type: string;
  scheme?: string;
  "award-amount"?: AwardAmount;
  funder: WorkFunder;
};

export type HierarchyNamesObject = { [key: string]: string | undefined };

export type Investigator = {
  ORCID?: string;
  suffix?: string;
  given?: string;
  family?: string;
  affiliation: (InvestigatorAffiliation)[];
  name?: string;
  "role-start"?: DateParts;
  "authenticated-orcid"?: boolean;
  prefix?: string;
  "alternate-name"?: string;
  sequence?: string;
  "role-end"?: DateParts;
};

export type InvestigatorAffiliation = {
  id: (AffiliationIdentifier)[];
  name: string;
  country?: string;
};

export type Journal = {
  "last-status-check-time": number;
  counts: DoiCounts;
  breakdowns: BreakdownsObject;
  /** The publisher of the journal */
  publisher: string;
  coverage: CoverageFull;
  /** The title of the journal */
  title: string;
  subjects: (string)[];
  "coverage-type": CoverageTypeObject;
  flags: Flags;
  /** The ISSN identifier associated with the journal */
  ISSN: (string)[];
  "issn-type": JournalIssnType;
};

export type JournalIssnType = {
  value: string;
  type: string;
};

export type JournalMessage = {
  status: string;
  "message-type": string;
  "message-version": string;
  message: Journal;
};

export type Journals = {
  "items-per-page": number;
  query: Query;
  "total-results": number;
  items: (Journal)[];
};

export type JournalsMessage = {
  status: string;
  "message-type": string;
  "message-version": string;
  message: Journals;
};

export type License = {
  URL: string;
  "work-count": number;
};

export type Licenses = {
  "total-results": number;
  items: (License)[];
};

export type LicensesMessage = {
  status: string;
  "message-type": string;
  "message-version": string;
  message: Licenses;
};

export type Member = {
  "last-status-check-time": number;
  "primary-name": string;
  counts: DoiCounts;
  breakdowns: BreakdownsObject;
  prefixes: (string)[];
  coverage: CoverageFull;
  prefix: (MemberPrefix)[];
  id: number;
  tokens: (string)[];
  "counts-type": MemberCountsType;
  "coverage-type": CoverageTypeObject;
  flags: Flags;
  location: string;
  names: (string)[];
};

export type MemberCountObject = { [key: string]: number | undefined };

export type MemberCountsType = {
  all: MemberCountObject;
  current: MemberCountObject;
  backfile: MemberCountObject;
};

export type MemberMessage = {
  status: string;
  "message-type": string;
  "message-version": string;
  message: Member;
};

export type MemberPrefix = {
  name: string;
  value: string;
};

export type Members = {
  "items-per-page": number;
  query: Query;
  "total-results": number;
  items: (Member)[];
};

export type MembersMessage = {
  status: string;
  "message-type": string;
  "message-version": string;
  message: Members;
};

export type PostedContentStatus = {
  type: string;
  update: DateParts;
  "status-description": (StatusDescription)[];
};

export type Prefix = {
  member: string;
  name: string;
  prefix: string;
};

export type PrefixMessage = {
  status: string;
  "message-type": string;
  "message-version": string;
  message: Prefix;
};

export type PrimaryResource = {
  URL: string;
};

export type ProjectTitle = {
  title: string;
  language?: string;
};

export type Query = {
  "start-index": number;
  "search-terms": unknown;
};

export type Recipient = {
  type: "anonymous" | "group" | "person";
  ORCID?: string;
  id?: (AffiliationIdentifier)[];
  /** [unknown, confidential, other] */
  "anonymous-type"?: string;
  "primary-name"?: (RecipientNamePart)[];
  "alternate-name"?: ((RecipientNamePart)[])[];
  role: (RecipientRole)[];
  affiliation?: (InvestigatorAffiliation)[];
};

export type RecipientNamePart = {
  value: string;
  type: "string" | "group" | "given" | "family" | "mononym";
  language?: string;
};

export type RecipientRole = {
  role: "co-lead-investigator" | "investigator" | "beneficiary" | "lead-investigator";
  /** [crossref] */
  vocabulary: string;
  "start-date"?: DateParts;
  "end-date"?: DateParts;
};

export type Reference = {
  issn?: string;
  "standards-body"?: string;
  issue?: string;
  key?: string;
  "series-title"?: string;
  "isbn-type"?: string;
  "doi-asserted-by"?: string;
  "first-page"?: string;
  DOI?: string;
  type?: string;
  isbn?: string;
  component?: string;
  "article-title"?: string;
  "volume-title"?: string;
  volume?: string;
  author?: string;
  "standard-designator"?: string;
  year?: string;
  unstructured?: string;
  edition?: string;
  "journal-title"?: string;
  "issn-type"?: string;
};

export type Resources = {
  primary: PrimaryResource;
  secondary?: (SecondaryResource)[];
};

export type SecondaryResource = {
  URL: string;
  label: string;
};

export type Statement = {
  type: string;
  "statement-text": (TextValue)[];
};

export type StatusDescription = {
  language?: string;
  description?: string;
};

export type TextValue = {
  value: string;
  language?: string;
};

export type Type = {
  id: string;
  label: string;
};

export type TypeMessage = {
  status: string;
  "message-type": string;
  "message-version": string;
  message: Type;
};

export type Types = {
  "items-per-page": number;
  query: Query;
  "total-results": number;
  items: (Type)[];
};

export type TypesMessage = {
  status: string;
  "message-type": string;
  "message-version": string;
  message: Types;
};

export type VersionInfo = {
  version: string;
  language?: string;
  "version-description"?: (VersionInfoDescription)[];
};

export type VersionInfoDescription = {
  language?: string;
  description?: string;
};

export type Work = {
  institution?: (WorkInstitution)[];
  indexed: DateAndVersion;
  description?: string;
  posted?: DateParts;
  "publisher-location"?: string;
  "update-to"?: (WorkUpdate)[];
  "standards-body"?: WorkStandardsBody;
  "edition-number"?: string;
  "group-title"?: string;
  "reference-count"?: number;
  publisher: string;
  issue?: string;
  "isbn-type"?: (WorkIssnType)[];
  license?: (WorkLicense)[];
  funder?: (WorkFunder)[];
  "content-domain"?: WorkDomain;
  chair?: (Author)[];
  "short-container-title"?: (string)[];
  accepted?: DateParts;
  "special-numbering"?: string;
  "content-updated"?: DateParts;
  "published-print"?: DateParts;
  abstract?: string;
  /** The DOI identifier of the content item. */
  DOI: string;
  type: string;
  created: Date;
  approved?: DateParts;
  page?: string;
  "update-policy"?: string;
  source: string;
  "is-referenced-by-count"?: number;
  title?: (string)[];
  prefix: string;
  volume?: string;
  "clinical-trial-number"?: (WorkClinicalTrial)[];
  author?: (Author)[];
  member: string;
  "content-created"?: DateParts;
  "published-online"?: DateParts;
  reference?: (Reference)[];
  "updated-by"?: (WorkUpdate)[];
  event?: WorkEvent;
  "container-title"?: (string)[];
  review?: WorkReview;
  project?: (WorkProject)[];
  "original-title"?: (string)[];
  status?: PostedContentStatus;
  language?: string;
  link?: (WorkLink)[];
  deposited: Date;
  score: number;
  degree?: (string)[];
  resource: Resources;
  subtitle?: (string)[];
  translator?: (Author)[];
  "free-to-read"?: WorkFreeToRead;
  editor?: (Author)[];
  "proceedings-subject"?: string;
  "component-number"?: string;
  "short-title"?: (string)[];
  issued: DateParts;
  ISBN?: (string)[];
  "references-count"?: number;
  "part-number"?: string;
  aliases?: (string)[];
  "issue-title"?: (string)[];
  "journal-issue"?: WorkJournalIssue;
  "alternative-id"?: (string)[];
  version?: VersionInfo;
  URL: string;
  archive?: (string)[];
  relation?: WorkRelation;
  ISSN?: (string)[];
  "issn-type"?: (WorkIssnType)[];
  subject?: (string)[];
  "published-other"?: DateParts;
  published?: DateParts;
  assertion?: (WorkAssertion)[];
  subtype?: string;
  "article-number"?: string;
};

export type WorkAssertion = {
  group?: WorkAssertionGroup;
  explanation?: WorkAssertionExplanation;
  name: string;
  value?: string;
  URL?: string;
  order?: number;
  label?: string;
};

export type WorkAssertionExplanation = {
  URL: string;
};

export type WorkAssertionGroup = {
  name: string;
  label?: string;
};

export type WorkClinicalTrial = {
  "clinical-trial-number": string;
  registry: string;
  type?: string;
};

export type WorkDomain = {
  domain: (string)[];
  "crossmark-restriction"?: boolean;
};

export type WorkEvent = {
  name: string;
  location?: string;
  start?: DateParts;
  end?: DateParts;
};

export type WorkFreeToRead = {
  "start-date"?: DateParts;
  "end-date"?: DateParts;
};

export type WorkFunder = {
  name?: string;
  DOI?: string;
  "doi-asserted-by"?: string;
  award?: (string)[];
  id?: (FunderIdentifier)[];
};

export type WorkIssnType = {
  type: string;
  value: string;
};

export type WorkInstitution = {
  name: string;
  place?: (string)[];
  department?: (string)[];
  acronym?: (string)[];
  id?: (AffiliationIdentifier)[];
};

export type WorkJournalIssue = {
  issue: string;
  "published-online"?: DateParts;
  "published-print"?: DateParts;
};

export type WorkLicense = {
  URL: string;
  start?: Date;
  "delay-in-days": number;
  "content-version": string;
};

export type WorkLink = {
  URL: string;
  "content-type": string;
  "content-version": string;
  "intended-application": string;
};

export type WorkMessage = {
  status: string;
  "message-type": string;
  "message-version": string;
  message: Work;
};

export type WorkProject = {
  "award-end"?: (DateParts)[];
  statement?: (Statement)[];
  "award-planned-start"?: (DateParts)[];
  "award-start"?: (DateParts)[];
  "lead-investigator"?: (Investigator)[];
  "award-planned-end"?: (DateParts)[];
  recipient?: (Recipient)[];
  investigator?: (Investigator)[];
  funding?: (Funding)[];
  id?: (WorkProjectIdentifier)[];
  "project-title": (ProjectTitle)[];
  "award-amount"?: AwardAmount;
  "co-lead-investigator"?: (Investigator)[];
  "project-description"?: (WorksProjectDescription)[];
};

export type WorkProjectIdentifier = {
  id: string;
  "id-type": string;
  "asserted-by": string;
};

export type WorkRelation = { [key: string]: (WorkRelationObject)[] | undefined };

export type WorkRelationObject = {
  "id-type": string;
  id: string;
  "asserted-by": string;
};

export type WorkReview = {
  type?: string;
  "running-number"?: string;
  "revision-round"?: string;
  stage?: string;
  "competing-interest-statement"?: string;
  recommendation?: string;
  language?: string;
};

export type WorkStandardsBody = {
  name?: string;
  acronym?: string;
};

export type WorkUpdate = {
  label: string;
  DOI: string;
  type: string;
  source: string;
  updated: Date;
  "record-id"?: string;
};

export type Works = {
  "items-per-page": number;
  query: Query;
  "total-results": number;
  /** Retrieve the next page of results when using cursor paging. See <a href='#cursors'>Retrieving large result sets</a>. */
  "next-cursor"?: string;
  facets?: unknown;
  items: (Work)[];
};

export type WorksMessage = {
  status: string;
  "message-type": string;
  "message-version": string;
  message: Works;
};

export type WorksProjectDescription = {
  description?: string;
  language?: string;
};
