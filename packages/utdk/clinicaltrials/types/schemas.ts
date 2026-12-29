export type FieldNode = {
  altPieceNames?: (string)[];
  children?: (FieldNode)[];
  dedLink?: WebLink;
  description?: string;
  historicOnly?: boolean;
  indexedOnly?: boolean;
  isEnum?: boolean;
  maxChars?: number;
  name: string;
  nested?: boolean;
  piece: string;
  rules?: string;
  sourceType: string;
  synonyms?: boolean;
  title?: string;
  type: string;
};

export type WebLink = {
  label: string;
  url: string;
};

export type FieldNodeList = (FieldNode)[];

export type SearchDocument = {
  areas: (SearchArea)[];
  name: string;
};

export type SearchArea = {
  name: string;
  param?: string;
  parts: (SearchPart)[];
  uiLabel?: string;
};

export type SearchPart = {
  isEnum: boolean;
  isSynonyms: boolean;
  pieces: (string)[];
  type: string;
  weight: number;
};

export type SearchDocumentList = (SearchDocument)[];

export type EnumInfo = {
  pieces: (string)[];
  type: string;
  values: (EnumItem)[];
};

export type EnumItem = {
  exceptions?: { [key: string]: unknown };
  legacyValue: string;
  value: string;
};

export type EnumInfoList = (EnumInfo)[];

export type GzipStats = {
  averageSizeBytes: number;
  largestStudies: (StudySize)[];
  percentiles: { [key: string]: unknown };
  ranges: (DistItem)[];
  totalStudies: number;
};

export type StudySize = {
  id: string;
  sizeBytes: number;
};

export type DistItem = {
  sizeRange: string;
  studiesCount: number;
};

export type ListSizes = {
  field: string;
  maxSize?: number;
  minSize?: number;
  piece: string;
  topSizes?: (ListSize)[];
  uniqueSizesCount: number;
};

export type ListSize = {
  size: number;
  studiesCount: number;
};

export type ListSizesList = (ListSizes)[];

export type EnumStats = {
  field: string;
  missingStudiesCount: number;
  piece: string;
  topValues?: (ValueCount)[];
  type: FieldStatsType;
  uniqueValuesCount: number;
};

export type ValueCount = {
  studiesCount: number;
  value: string;
};

export type FieldStatsType = "ENUM" | "STRING" | "DATE" | "INTEGER" | "NUMBER" | "BOOLEAN";

export type StringStats = {
  field: string;
  longest?: LongestString;
  missingStudiesCount: number;
  piece: string;
  topValues?: (ValueCount)[];
  type: FieldStatsType;
  uniqueValuesCount: number;
};

export type LongestString = {
  length: number;
  nctId: string;
  value: string;
};

export type DateStats = {
  field: string;
  formats: (string)[];
  max?: string;
  min?: string;
  missingStudiesCount: number;
  piece: string;
  type: FieldStatsType;
};

export type IntegerStats = {
  avg?: number;
  field: string;
  max?: number;
  min?: number;
  missingStudiesCount: number;
  piece: string;
  type: FieldStatsType;
};

export type NumberStats = {
  avg?: number;
  field: string;
  max?: number;
  min?: number;
  missingStudiesCount: number;
  piece: string;
  type: FieldStatsType;
};

export type BooleanStats = {
  falseCount: number;
  field: string;
  missingStudiesCount: number;
  piece: string;
  trueCount: number;
  type: FieldStatsType;
};

export type Version = {
  apiVersion: string;
  dataTimestamp?: string;
};

export type PagedStudies = {
  nextPageToken?: string;
  studies: StudyList;
  totalCount?: number;
};

export type Study = {
  protocolSection?: ProtocolSection;
  resultsSection?: ResultsSection;
  annotationSection?: AnnotationSection;
  documentSection?: DocumentSection;
  derivedSection?: DerivedSection;
  hasResults?: boolean;
};

export type ProtocolSection = {
  identificationModule?: IdentificationModule;
  statusModule?: StatusModule;
  sponsorCollaboratorsModule?: SponsorCollaboratorsModule;
  oversightModule?: OversightModule;
  descriptionModule?: DescriptionModule;
  conditionsModule?: ConditionsModule;
  designModule?: DesignModule;
  armsInterventionsModule?: ArmsInterventionsModule;
  outcomesModule?: OutcomesModule;
  eligibilityModule?: EligibilityModule;
  contactsLocationsModule?: ContactsLocationsModule;
  referencesModule?: ReferencesModule;
  ipdSharingStatementModule?: IpdSharingStatementModule;
};

export type ResultsSection = {
  participantFlowModule?: ParticipantFlowModule;
  baselineCharacteristicsModule?: BaselineCharacteristicsModule;
  outcomeMeasuresModule?: OutcomeMeasuresModule;
  adverseEventsModule?: AdverseEventsModule;
  moreInfoModule?: MoreInfoModule;
};

export type AnnotationSection = {
  annotationModule?: AnnotationModule;
};

export type DocumentSection = {
  largeDocumentModule?: LargeDocumentModule;
};

export type DerivedSection = {
  miscInfoModule?: MiscInfoModule;
  conditionBrowseModule?: BrowseModule;
  interventionBrowseModule?: BrowseModule;
};

export type IdentificationModule = {
  nctId?: Nct;
  nctIdAliases?: (Nct)[];
  orgStudyIdInfo?: OrgStudyIdInfo;
  secondaryIdInfos?: (SecondaryIdInfo)[];
  briefTitle?: string;
  officialTitle?: string;
  acronym?: string;
  organization?: Organization;
};

export type StatusModule = {
  statusVerifiedDate?: PartialDate;
  overallStatus?: Status;
  lastKnownStatus?: Status;
  delayedPosting?: boolean;
  whyStopped?: string;
  expandedAccessInfo?: ExpandedAccessInfo;
  startDateStruct?: PartialDateStruct;
  primaryCompletionDateStruct?: PartialDateStruct;
  completionDateStruct?: PartialDateStruct;
  studyFirstSubmitDate?: string;
  studyFirstSubmitQcDate?: string;
  studyFirstPostDateStruct?: DateStruct;
  resultsWaived?: boolean;
  resultsFirstSubmitDate?: string;
  resultsFirstSubmitQcDate?: string;
  resultsFirstPostDateStruct?: DateStruct;
  dispFirstSubmitDate?: string;
  dispFirstSubmitQcDate?: string;
  dispFirstPostDateStruct?: DateStruct;
  lastUpdateSubmitDate?: string;
  lastUpdatePostDateStruct?: DateStruct;
};

export type SponsorCollaboratorsModule = {
  responsibleParty?: ResponsibleParty;
  leadSponsor?: Sponsor;
  collaborators?: (Sponsor)[];
};

export type OversightModule = {
  oversightHasDmc?: boolean;
  isFdaRegulatedDrug?: boolean;
  isFdaRegulatedDevice?: boolean;
  isUnapprovedDevice?: boolean;
  isPpsd?: boolean;
  isUsExport?: boolean;
  fdaaa801Violation?: boolean;
};

export type DescriptionModule = {
  briefSummary?: string;
  detailedDescription?: string;
};

export type ConditionsModule = {
  conditions?: (string)[];
  keywords?: (string)[];
};

export type DesignModule = {
  studyType?: StudyType;
  nPtrsToThisExpAccNctId?: number;
  expandedAccessTypes?: ExpandedAccessTypes;
  patientRegistry?: boolean;
  targetDuration?: string;
  phases?: (Phase)[];
  designInfo?: DesignInfo;
  bioSpec?: BioSpec;
  enrollmentInfo?: EnrollmentInfo;
};

export type ArmsInterventionsModule = {
  armGroups?: (ArmGroup)[];
  interventions?: (Intervention)[];
};

export type OutcomesModule = {
  primaryOutcomes?: (Outcome)[];
  secondaryOutcomes?: (Outcome)[];
  otherOutcomes?: (Outcome)[];
};

export type EligibilityModule = {
  eligibilityCriteria?: string;
  healthyVolunteers?: boolean;
  sex?: Sex;
  genderBased?: boolean;
  genderDescription?: string;
  minimumAge?: string;
  maximumAge?: string;
  stdAges?: (StandardAge)[];
  studyPopulation?: string;
  samplingMethod?: SamplingMethod;
};

export type ContactsLocationsModule = {
  centralContacts?: (Contact)[];
  overallOfficials?: (Official)[];
  locations?: (Location)[];
};

export type ReferencesModule = {
  references?: (Reference)[];
  seeAlsoLinks?: (SeeAlsoLink)[];
  availIpds?: (AvailIpd)[];
};

export type OutcomeMeasuresModule = {
  outcomeMeasures?: (OutcomeMeasure)[];
};

export type MoreInfoModule = {
  limitationsAndCaveats?: LimitationsAndCaveats;
  certainAgreement?: CertainAgreement;
  pointOfContact?: PointOfContact;
};

export type AnnotationModule = {
  unpostedAnnotation?: UnpostedAnnotation;
  violationAnnotation?: ViolationAnnotation;
};

export type MiscInfoModule = {
  versionHolder?: string;
  removedCountries?: (string)[];
  submissionTracking?: SubmissionTracking;
};

export type UnpostedAnnotation = {
  unpostedResponsibleParty?: string;
  unpostedEvents?: (UnpostedEvent)[];
};

export type ViolationAnnotation = {
  violationEvents?: (ViolationEvent)[];
};

export type SubmissionTracking = {
  estimatedResultsFirstSubmitDate?: string;
  firstMcpInfo?: FirstMcpInfo;
  submissionInfos?: (SubmissionInfo)[];
};

export type EnrollmentInfo = {
  count?: number;
  type?: EnrollmentType;
};

export type BioSpec = {
  retention?: BioSpecRetention;
  description?: string;
};

export type SeeAlsoLink = {
  label?: string;
  url?: string;
};

export type FirstMcpInfo = {
  postDateStruct?: DateStruct;
};

export type ExpandedAccessTypes = {
  individual?: boolean;
  intermediate?: boolean;
  treatment?: boolean;
};

export type Intervention = {
  type?: InterventionType;
  name?: string;
  description?: string;
  armGroupLabels?: (string)[];
  otherNames?: (string)[];
};

export type SecondaryIdInfo = {
  id?: string;
  type?: SecondaryIdType;
  domain?: string;
  link?: string;
};

export type AvailIpd = {
  id?: string;
  type?: string;
  url?: string;
  comment?: string;
};

export type LimitationsAndCaveats = {
  description?: string;
};

export type DateStruct = {
  date?: string;
  type?: DateType;
};

export type SubmissionInfo = {
  releaseDate?: string;
  unreleaseDate?: string;
  unreleaseDateUnknown?: boolean;
  resetDate?: string;
  mcpReleaseN?: number;
};

export type ExpandedAccessInfo = {
  hasExpandedAccess?: boolean;
  nctId?: Nct;
  statusForNctId?: ExpandedAccessStatus;
};

export type AdverseEventsModule = {
  frequencyThreshold?: string;
  timeFrame?: string;
  description?: string;
  allCauseMortalityComment?: string;
  eventGroups?: (EventGroup)[];
  seriousEvents?: (AdverseEvent)[];
  otherEvents?: (AdverseEvent)[];
};

export type ViolationEvent = {
  type?: ViolationEventType;
  description?: string;
  creationDate?: string;
  issuedDate?: string;
  releaseDate?: string;
  postedDate?: string;
};

export type ArmGroup = {
  label?: string;
  type?: ArmGroupType;
  description?: string;
  interventionNames?: (string)[];
};

export type DesignInfo = {
  allocation?: DesignAllocation;
  interventionModel?: InterventionalAssignment;
  interventionModelDescription?: string;
  primaryPurpose?: PrimaryPurpose;
  observationalModel?: ObservationalModel;
  timePerspective?: DesignTimePerspective;
  maskingInfo?: MaskingBlock;
};

export type Organization = {
  fullName?: string;
  class?: AgencyClass;
};

export type PointOfContact = {
  title?: string;
  organization?: string;
  email?: string;
  phone?: string;
  phoneExt?: string;
};

export type IpdSharingStatementModule = {
  ipdSharing?: IpdSharing;
  description?: string;
  infoTypes?: (IpdSharingInfoType)[];
  timeFrame?: string;
  accessCriteria?: string;
  url?: string;
};

export type OrgStudyIdInfo = {
  id?: string;
  type?: OrgStudyIdType;
  link?: string;
};

export type ResponsibleParty = {
  type?: ResponsiblePartyType;
  investigatorFullName?: string;
  investigatorTitle?: string;
  investigatorAffiliation?: string;
  oldNameTitle?: string;
  oldOrganization?: string;
};

export type CertainAgreement = {
  piSponsorEmployee?: boolean;
  restrictionType?: AgreementRestrictionType;
  restrictiveAgreement?: boolean;
  otherDetails?: string;
};

export type UnpostedEvent = {
  type?: UnpostedEventType;
  date?: string;
  dateUnknown?: boolean;
};

export type Contact = {
  name?: string;
  role?: ContactRole;
  phone?: string;
  phoneExt?: string;
  email?: string;
};

export type PartialDateStruct = {
  date?: PartialDate;
  type?: DateType;
};

export type Outcome = {
  measure?: string;
  description?: string;
  timeFrame?: string;
};

export type OutcomeMeasure = {
  type?: OutcomeMeasureType;
  title?: string;
  description?: string;
  populationDescription?: string;
  reportingStatus?: ReportingStatus;
  anticipatedPostingDate?: PartialDate;
  paramType?: MeasureParam;
  dispersionType?: string;
  unitOfMeasure?: string;
  calculatePct?: boolean;
  timeFrame?: string;
  typeUnitsAnalyzed?: string;
  denomUnitsSelected?: string;
  groups?: (MeasureGroup)[];
  denoms?: (Denom)[];
  classes?: (MeasureClass)[];
  analyses?: (MeasureAnalysis)[];
};

export type BaselineCharacteristicsModule = {
  populationDescription?: string;
  typeUnitsAnalyzed?: string;
  groups?: (MeasureGroup)[];
  denoms?: (Denom)[];
  measures?: (BaselineMeasure)[];
};

export type Reference = {
  pmid?: string;
  type?: ReferenceType;
  citation?: string;
  retractions?: (Retraction)[];
};

export type ParticipantFlowModule = {
  preAssignmentDetails?: string;
  recruitmentDetails?: string;
  typeUnitsAnalyzed?: string;
  groups?: (FlowGroup)[];
  periods?: (FlowPeriod)[];
};

export type LargeDocumentModule = {
  noSap?: boolean;
  largeDocs?: (LargeDoc)[];
};

export type Location = {
  facility?: string;
  status?: RecruitmentStatus;
  city?: GeoName;
  state?: GeoName;
  zip?: string;
  country?: string;
  contacts?: (Contact)[];
  geoPoint?: GeoPoint;
};

export type Sponsor = {
  name?: string;
  class?: AgencyClass;
};

export type BrowseModule = {
  meshes?: (Mesh)[];
  ancestors?: (Mesh)[];
  browseLeaves?: (BrowseLeaf)[];
  browseBranches?: (BrowseBranch)[];
};

export type Official = {
  name?: string;
  affiliation?: string;
  role?: OfficialRole;
};

export type BrowseLeaf = {
  id?: string;
  name?: string;
  asFound?: string;
  relevance?: BrowseLeafRelevance;
};

export type MaskingBlock = {
  masking?: DesignMasking;
  maskingDescription?: string;
  whoMasked?: (WhoMasked)[];
};

export type EventGroup = {
  id?: string;
  title?: string;
  description?: string;
  deathsNumAffected?: number;
  deathsNumAtRisk?: number;
  seriousNumAffected?: number;
  seriousNumAtRisk?: number;
  otherNumAffected?: number;
  otherNumAtRisk?: number;
};

export type Mesh = {
  id?: string;
  term?: string;
};

export type FlowGroup = {
  id?: string;
  title?: string;
  description?: string;
};

export type MeasureAnalysis = {
  paramType?: string;
  paramValue?: string;
  dispersionType?: AnalysisDispersionType;
  dispersionValue?: string;
  statisticalMethod?: string;
  statisticalComment?: string;
  pValue?: string;
  pValueComment?: string;
  ciNumSides?: ConfidenceIntervalNumSides;
  ciPctValue?: string;
  ciLowerLimit?: string;
  ciUpperLimit?: string;
  ciLowerLimitComment?: string;
  ciUpperLimitComment?: string;
  estimateComment?: string;
  testedNonInferiority?: boolean;
  nonInferiorityType?: NonInferiorityType;
  nonInferiorityComment?: string;
  otherAnalysisDescription?: string;
  groupDescription?: string;
  groupIds?: (string)[];
};

export type AdverseEvent = {
  term?: string;
  organSystem?: string;
  sourceVocabulary?: string;
  assessmentType?: EventAssessment;
  notes?: string;
  stats?: (EventStats)[];
};

export type Retraction = {
  pmid?: string;
  source?: string;
};

export type Denom = {
  units?: string;
  counts?: (DenomCount)[];
};

export type FlowPeriod = {
  title?: string;
  milestones?: (FlowMilestone)[];
  dropWithdraws?: (DropWithdraw)[];
};

export type MeasureGroup = {
  id?: string;
  title?: string;
  description?: string;
};

export type MeasureClass = {
  title?: string;
  denoms?: (Denom)[];
  categories?: (MeasureCategory)[];
};

export type BrowseBranch = {
  abbrev?: string;
  name?: string;
};

export type BaselineMeasure = {
  title?: string;
  description?: string;
  populationDescription?: string;
  paramType?: MeasureParam;
  dispersionType?: MeasureDispersionType;
  unitOfMeasure?: string;
  calculatePct?: boolean;
  denomUnitsSelected?: string;
  denoms?: (Denom)[];
  classes?: (MeasureClass)[];
};

export type LargeDoc = {
  typeAbbrev?: string;
  hasProtocol?: boolean;
  hasSap?: boolean;
  hasIcf?: boolean;
  label?: string;
  date?: string;
  uploadDate?: DateTimeMinutes;
  filename?: string;
  size?: number;
};

export type DropWithdraw = {
  type?: string;
  comment?: string;
  reasons?: (FlowStats)[];
};

export type DenomCount = {
  groupId?: string;
  value?: string;
};

export type EventStats = {
  groupId?: string;
  numEvents?: number;
  numAffected?: number;
  numAtRisk?: number;
};

export type MeasureCategory = {
  title?: string;
  measurements?: (Measurement)[];
};

export type FlowMilestone = {
  type?: string;
  comment?: string;
  achievements?: (FlowStats)[];
};

export type FlowStats = {
  groupId?: string;
  comment?: string;
  numSubjects?: string;
  numUnits?: string;
};

export type Measurement = {
  groupId?: string;
  value?: string;
  spread?: string;
  lowerLimit?: string;
  upperLimit?: string;
  comment?: string;
};

export type Status = "ACTIVE_NOT_RECRUITING" | "COMPLETED" | "ENROLLING_BY_INVITATION" | "NOT_YET_RECRUITING" | "RECRUITING" | "SUSPENDED" | "TERMINATED" | "WITHDRAWN" | "AVAILABLE" | "NO_LONGER_AVAILABLE" | "TEMPORARILY_NOT_AVAILABLE" | "APPROVED_FOR_MARKETING" | "WITHHELD" | "UNKNOWN";

export type StudyType = "EXPANDED_ACCESS" | "INTERVENTIONAL" | "OBSERVATIONAL";

export type Phase = "NA" | "EARLY_PHASE1" | "PHASE1" | "PHASE2" | "PHASE3" | "PHASE4";

export type Sex = "FEMALE" | "MALE" | "ALL";

export type StandardAge = "CHILD" | "ADULT" | "OLDER_ADULT";

export type SamplingMethod = "PROBABILITY_SAMPLE" | "NON_PROBABILITY_SAMPLE";

export type IpdSharing = "YES" | "NO" | "UNDECIDED";

export type IpdSharingInfoType = "STUDY_PROTOCOL" | "SAP" | "ICF" | "CSR" | "ANALYTIC_CODE";

export type OrgStudyIdType = "NIH" | "FDA" | "VA" | "CDC" | "AHRQ" | "SAMHSA";

export type SecondaryIdType = "NIH" | "FDA" | "VA" | "CDC" | "AHRQ" | "SAMHSA" | "OTHER_GRANT" | "EUDRACT_NUMBER" | "CTIS" | "REGISTRY" | "OTHER";

export type AgencyClass = "NIH" | "FED" | "OTHER_GOV" | "INDIV" | "INDUSTRY" | "NETWORK" | "AMBIG" | "OTHER" | "UNKNOWN";

export type ExpandedAccessStatus = "AVAILABLE" | "NO_LONGER_AVAILABLE" | "TEMPORARILY_NOT_AVAILABLE" | "APPROVED_FOR_MARKETING";

export type DateType = "ACTUAL" | "ESTIMATED";

export type ResponsiblePartyType = "SPONSOR" | "PRINCIPAL_INVESTIGATOR" | "SPONSOR_INVESTIGATOR";

export type DesignAllocation = "RANDOMIZED" | "NON_RANDOMIZED" | "NA";

export type InterventionalAssignment = "SINGLE_GROUP" | "PARALLEL" | "CROSSOVER" | "FACTORIAL" | "SEQUENTIAL";

export type PrimaryPurpose = "TREATMENT" | "PREVENTION" | "DIAGNOSTIC" | "ECT" | "SUPPORTIVE_CARE" | "SCREENING" | "HEALTH_SERVICES_RESEARCH" | "BASIC_SCIENCE" | "DEVICE_FEASIBILITY" | "OTHER";

export type ObservationalModel = "COHORT" | "CASE_CONTROL" | "CASE_ONLY" | "CASE_CROSSOVER" | "ECOLOGIC_OR_COMMUNITY" | "FAMILY_BASED" | "DEFINED_POPULATION" | "NATURAL_HISTORY" | "OTHER";

export type DesignTimePerspective = "RETROSPECTIVE" | "PROSPECTIVE" | "CROSS_SECTIONAL" | "OTHER";

export type BioSpecRetention = "NONE_RETAINED" | "SAMPLES_WITH_DNA" | "SAMPLES_WITHOUT_DNA";

export type EnrollmentType = "ACTUAL" | "ESTIMATED";

export type ArmGroupType = "EXPERIMENTAL" | "ACTIVE_COMPARATOR" | "PLACEBO_COMPARATOR" | "SHAM_COMPARATOR" | "NO_INTERVENTION" | "OTHER";

export type InterventionType = "BEHAVIORAL" | "BIOLOGICAL" | "COMBINATION_PRODUCT" | "DEVICE" | "DIAGNOSTIC_TEST" | "DIETARY_SUPPLEMENT" | "DRUG" | "GENETIC" | "PROCEDURE" | "RADIATION" | "OTHER";

export type ContactRole = "STUDY_CHAIR" | "STUDY_DIRECTOR" | "PRINCIPAL_INVESTIGATOR" | "SUB_INVESTIGATOR" | "CONTACT";

export type OfficialRole = "STUDY_CHAIR" | "STUDY_DIRECTOR" | "PRINCIPAL_INVESTIGATOR" | "SUB_INVESTIGATOR";

export type RecruitmentStatus = "ACTIVE_NOT_RECRUITING" | "COMPLETED" | "ENROLLING_BY_INVITATION" | "NOT_YET_RECRUITING" | "RECRUITING" | "SUSPENDED" | "TERMINATED" | "WITHDRAWN" | "AVAILABLE";

export type ReferenceType = "BACKGROUND" | "RESULT" | "DERIVED";

export type MeasureParam = "GEOMETRIC_MEAN" | "GEOMETRIC_LEAST_SQUARES_MEAN" | "LEAST_SQUARES_MEAN" | "LOG_MEAN" | "MEAN" | "MEDIAN" | "NUMBER" | "COUNT_OF_PARTICIPANTS" | "COUNT_OF_UNITS";

export type MeasureDispersionType = "NA" | "STANDARD_DEVIATION" | "STANDARD_ERROR" | "INTER_QUARTILE_RANGE" | "FULL_RANGE" | "CONFIDENCE_80" | "CONFIDENCE_90" | "CONFIDENCE_95" | "CONFIDENCE_975" | "CONFIDENCE_99" | "CONFIDENCE_OTHER" | "GEOMETRIC_COEFFICIENT";

export type OutcomeMeasureType = "PRIMARY" | "SECONDARY" | "OTHER_PRE_SPECIFIED" | "POST_HOC";

export type ReportingStatus = "NOT_POSTED" | "POSTED";

export type EventAssessment = "NON_SYSTEMATIC_ASSESSMENT" | "SYSTEMATIC_ASSESSMENT";

export type AgreementRestrictionType = "LTE60" | "GT60" | "OTHER";

export type BrowseLeafRelevance = "LOW" | "HIGH";

export type DesignMasking = "NONE" | "SINGLE" | "DOUBLE" | "TRIPLE" | "QUADRUPLE";

export type WhoMasked = "PARTICIPANT" | "CARE_PROVIDER" | "INVESTIGATOR" | "OUTCOMES_ASSESSOR";

export type AnalysisDispersionType = "STANDARD_DEVIATION" | "STANDARD_ERROR_OF_MEAN";

export type ConfidenceIntervalNumSides = "ONE_SIDED" | "TWO_SIDED";

export type NonInferiorityType = "SUPERIORITY" | "NON_INFERIORITY" | "EQUIVALENCE" | "OTHER" | "NON_INFERIORITY_OR_EQUIVALENCE" | "SUPERIORITY_OR_OTHER" | "NON_INFERIORITY_OR_EQUIVALENCE_LEGACY" | "SUPERIORITY_OR_OTHER_LEGACY";

export type UnpostedEventType = "RESET" | "RELEASE" | "UNRELEASE";

export type ViolationEventType = "VIOLATION_IDENTIFIED" | "CORRECTION_CONFIRMED" | "PENALTY_IMPOSED" | "ISSUES_IN_LETTER_ADDRESSED_CONFIRMED";

export type GeoPoint = {
  lat: number;
  lon: number;
};

export type FieldValuesStatsList = (FieldValuesStats)[];

export type FieldValuesStats = EnumStats | StringStats | DateStats | IntegerStats | NumberStats | BooleanStats;

/** `study` field values of type `markup` are in markdown format. */
export type StudyList = (Study)[];

/** NCT number */
export type Nct = string;

/** Date in `yyyy`, `yyyy-MM`, or `yyyy-MM-dd` format */
export type PartialDate = string;

/** Date and time in `yyyy-MM-dd'T'HH:mm` format */
export type DateTimeMinutes = string;

/** State/province or city name */
export type GeoName = string;
