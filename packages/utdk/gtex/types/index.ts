import type { AdultDatasetId, AdultDatasetIdV10, AdultDonorAgeBracket, AutolysisScore, AvailableProjects, BiobankResponse, BiobankSample, CellType, Chromosome, ClusteredMedianExonExpression, ClusteredMedianGeneExpression, ClusteredMedianJunctionExpression, ClusteredMedianTranscriptExpression, DataType, Dataset, DevelopmentalTissueSiteDetailId, DevelopmentalTissueSiteDetailOntologyId, DonorAttribute, DonorSex, DynamicEqtlBody, Eqtl, Feature, File, GencodeVersion, GenomeBuild, HardyScaleInput, IEqtl, ISqtl, IgvResponse, IschemicTimeGroup, MaterialType, OpenAccessFilesMetadata, OrganizationNames, PaginatedResponseAnnotation, PaginatedResponseCollapsedGeneModelExon, PaginatedResponseDatasetSample, PaginatedResponseDevelopmentalTissueSiteDetail, PaginatedResponseEqtlGene, PaginatedResponseExon, PaginatedResponseExpressionPca, PaginatedResponseFineMapping, PaginatedResponseFunctionalAnnotation, PaginatedResponseGene, PaginatedResponseGeneExpression, PaginatedResponseGwas, PaginatedResponseHistologySample, PaginatedResponseIndependentEqtl, PaginatedResponseListUnionStrFloat, PaginatedResponseMedianExonExpression, PaginatedResponseMedianGeneExpression, PaginatedResponseMedianJunctionExpression, PaginatedResponseMedianTranscriptExpression, PaginatedResponseMetaSoft, PaginatedResponseSGene, PaginatedResponseSingleNucleusGeneExpressionResult, PaginatedResponseSingleNucleusGeneExpressionSummary, PaginatedResponseSingleTissueEqtl, PaginatedResponseSingleTissueIEqtl, PaginatedResponseSingleTissueISqtl, PaginatedResponseSingleTissueSqtl, PaginatedResponseSmallRna, PaginatedResponseSmallRnaExpression, PaginatedResponseSubject, PaginatedResponseTissueSiteDetail, PaginatedResponseTopExpressedGenes, PaginatedResponseTranscript, PaginatedResponseVariant, PathCategory, PostDynamicEqtlResult, ProjectId, SampleSortBy, ServiceInfo, SmallRnaType, SortBy, SortDirection, Sqtl, TissueSiteDetailId, TissueSiteOntologyId } from "./schemas.js";

export type GtexClient = {
  /**
   * General information about the GTEx service.
   */
  getServiceInfo: () => Promise<ServiceInfo>;

  /**
   * Retrieve eGenes (eQTL Genes).  - This service returns eGenes (eQTL Genes) from the specified dataset. - eGenes are genes that have at least one significant cis-eQTL acting upon them. - Results may be filtered by tissue. By default, the service queries the latest GTEx release.  For each eGene, the results include the allelic fold change (log2AllelicFoldChange), p-value (pValue), p-value threshold (pValueThreshold), empirical p-value (empiricalPValue), and q-value (qValue).  - The log2AllelicFoldChange is the allelic fold change (in log2 scale) of the most significant eQTL. - The pValue is the nominal p-value of the most significant eQTL. - The pValueThreshold is the p-value threshold used to determine whether a cis-eQTL for this gene is  significant. For more details see https://gtexportal.org/home/documentationPage#staticTextAnalysisMethods. - The empiricalPValue is the beta distribution-adjusted empirical p-value from FastQTL. - The qValues were calculated based on the empirical p-values. A false discovery rate (FDR) threshold of <= 0.05 was applied to identify genes with a significant eQTL.
   */
  getEqtlGenes: (input: {
    /** A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID */
    tissueSiteDetailId?: (TissueSiteDetailId | TissueSiteOntologyId | DevelopmentalTissueSiteDetailId | DevelopmentalTissueSiteDetailOntologyId)[];
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: AdultDatasetId;
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseEqtlGene>;

  /**
   * Retrieve Fine Mapping Data  - Finds and returns `Fine Mapping` data for the provided list of genes - By default, this endpoint fetches data from the latest `GTEx` version  The retrieved data is split into pages with `items_per_page` entries per page
   */
  getFineMapping: (input: {
    /** A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5 */
    gencodeId: (string)[];
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: AdultDatasetId;
    /** A gtex variant ID */
    variantId?: string;
    /** A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID */
    tissueSiteDetailId?: (TissueSiteDetailId | TissueSiteOntologyId | DevelopmentalTissueSiteDetailId | DevelopmentalTissueSiteDetailOntologyId)[];
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseFineMapping>;

  /**
   * Retrieve Independent eQTL Data  - Finds and returns `Independent eQTL Data` data for the provided list of genes - By default, this endpoint fetches data from the latest `GTEx` version  The retrieved data is split into pages with `items_per_page` entries per page
   */
  getIndependentEqtl: (input: {
    /** A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5 */
    gencodeId: (string)[];
    /** A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID */
    tissueSiteDetailId?: (TissueSiteDetailId | TissueSiteOntologyId | DevelopmentalTissueSiteDetailId | DevelopmentalTissueSiteDetailOntologyId)[];
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: AdultDatasetId;
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseIndependentEqtl>;

  /**
   * Find multi-tissue eQTL `Metasoft` results.  - This service returns multi-tissue eQTL Metasoft results for a given gene and variant in a specified dataset. - A Versioned GENCODE ID must be provided. - For each tissue, the results include: m-value (mValue), normalized effect size (nes), p-value (pValue), and standard error (se). - The m-value is the posterior probability that an eQTL effect exists in each tissue tested in the cross-tissue meta-analysis (Han and Eskin, PLoS Genetics 8(3): e1002555, 2012). - The normalized effect size is the slope of the linear regression of normalized expression data versus the three genotype categories using single-tissue eQTL analysis, representing eQTL effect size. - The p-value is from a t-test that compares observed NES from single-tissue eQTL analysis to a null NES of 0.  By default, the service queries the latest GTEx release. The retrieved data is split into pages with `items_per_page` entries per page
   */
  getMultiTissueEqtls: (input: {
    /** A Versioned GENCODE ID of a gene, e.g. ENSG00000065613.9 */
    gencodeId: string;
    /** A gtex variant ID */
    variantId?: string;
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: AdultDatasetId;
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseMetaSoft>;

  /**
   * Retrieve sGenes (sQTL Genes).  - This service returns sGenes (sQTL Genes) from the specified dataset. - Results may be filtered by tissue. - By default, the service queries the latest GTEx release.  The retrieved data is split into pages with `items_per_page` entries per page
   */
  getSqtlGenes: (input: {
    /** A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID */
    tissueSiteDetailId?: (TissueSiteDetailId | TissueSiteOntologyId | DevelopmentalTissueSiteDetailId | DevelopmentalTissueSiteDetailOntologyId)[];
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: AdultDatasetId;
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseSGene>;

  /**
   * Find significant single tissue eQTLs.  - This service returns precomputed significant single tissue eQTLs. - Results may be filtered by tissue, gene, variant or dataset. - To search by gene, use the versioned GENCODE ID. - To search by variant, use the dbSNP rs ID (snpId).  By default, the service queries the latest GTEx release and the retrieved data is split into pages with `items_per_page` entries per page
   */
  getSignificantSingleTissueEqtls: (input: {
    /** A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5 */
    gencodeId?: (string)[];
    /** A list of GTEx variant IDs */
    variantId?: (string)[];
    /** A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID */
    tissueSiteDetailId?: (TissueSiteDetailId | TissueSiteOntologyId | DevelopmentalTissueSiteDetailId | DevelopmentalTissueSiteDetailOntologyId)[];
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: AdultDatasetId;
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseSingleTissueEqtl>;

  /**
   * Find significant single tissue eQTLs using Chromosomal Locations.  - This service returns precomputed significant single tissue eQTLs. - Results may be filtered by tissue, and/or dataset. - Start and End locations must be less than 8,000,000 base pairs apart.  By default, the service queries the latest GTEx release. Since this endpoint is used to support a  third party program on the portal, the return structure is different from other endpoints and is not paginated.
   */
  getSignificantSingleTissueEqtlsByLocation: (input: {
    /** The ID of the tissue of interest. Can be a GTEx specific ID or an Ontology ID */
    tissueSiteDetailId: TissueSiteDetailId;
    start: number;
    end: number;
    /** Chromosome to Query */
    chromosome: Chromosome;
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: AdultDatasetId;
  }) => Promise<IgvResponse>;

  /**
   * Retrieve Single Tissue sQTL Data.  - This service returns single tissue sQTL data for the given genes, from a specified dataset. - Results may be filtered by tissue - By default, the service queries the latest GTEx release.  The retrieved data is split into pages with `items_per_page` entries per page
   */
  getSignificantSingleTissueSqtls: (input: {
    /** A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5 */
    gencodeId?: (string)[];
    /** A list of GTEx variant IDs */
    variantId?: (string)[];
    /** A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID */
    tissueSiteDetailId?: (TissueSiteDetailId | TissueSiteOntologyId | DevelopmentalTissueSiteDetailId | DevelopmentalTissueSiteDetailOntologyId)[];
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: AdultDatasetId;
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseSingleTissueSqtl>;

  /**
   * Retrieve Interaction eQTL Data.  - This service returns cell type interaction eQTLs (ieQTLs), from a specified dataset. - Results may be filtered by tissue - By default, the service queries the latest GTEx release.  The retrieved data is split into pages with `items_per_page` entries per page
   */
  getSignificantSingleTissueIeqtls: (input: {
    /** A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5 */
    gencodeId?: (string)[];
    /** A list of GTEx variant IDs */
    variantId?: (string)[];
    /** A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID */
    tissueSiteDetailId?: (TissueSiteDetailId | TissueSiteOntologyId | DevelopmentalTissueSiteDetailId | DevelopmentalTissueSiteDetailOntologyId)[];
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: AdultDatasetId;
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseSingleTissueIEqtl>;

  /**
   * Retrieve Interaction sQTL Data.  - This service retrieves cell type interaction sQTLs (isQTLs), from a specified dataset. - Results may be filtered by tissue - By default, the service queries the latest GTEx release.  The retrieved data is split into pages with `items_per_page` entries per page
   */
  getSignificantSingleTissueIsqtls: (input: {
    /** A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5 */
    gencodeId?: (string)[];
    /** A list of GTEx variant IDs */
    variantId?: (string)[];
    /** A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID */
    tissueSiteDetailId?: (TissueSiteDetailId | TissueSiteOntologyId | DevelopmentalTissueSiteDetailId | DevelopmentalTissueSiteDetailOntologyId)[];
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: AdultDatasetId;
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseSingleTissueISqtl>;

  /**
   * Calculate your own eQTLs  - This service calculates the gene-variant association for any given pair of gene and variant, which may or may not be significant. - This requires as input a GENCODE ID, GTEx variant ID, and tissue site detail ID.  By default, the calculation is based on the latest GTEx release.  NOTE: v11 is supported. The WGS genotypes (GenotypeWGS) and the Variant catalog derived from them are shared with v10 -- the cohort was not re-genotyped -- so when gtex_v11 is requested those lookups transparently read the v10 data, while eQTL/eGene/covariate data is read at v11.
   */
  calculateExpressionQuantitativeTraitLoci: (input: {
    /** The ID of the tissue of interest. Can be a GTEx specific ID or an Ontology ID */
    tissueSiteDetailId: TissueSiteDetailId | TissueSiteOntologyId | DevelopmentalTissueSiteDetailId | DevelopmentalTissueSiteDetailOntologyId;
    /** A Versioned GENCODE ID of a gene, e.g. ENSG00000065613.9 */
    gencodeId: string;
    /** A gtex variant ID */
    variantId: string;
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: AdultDatasetId;
  }) => Promise<Eqtl>;

  /**
   * Calculate your own eQTLs  - This service calculates the gene-variant association for any given pair of gene and variant, which may or may not be significant. - This requires as input a GENCODE ID, GTEx variant ID, and tissue site detail ID.  By default, the calculation is based on the latest GTEx release.  NOTE: v11 is supported. The WGS genotypes (GenotypeWGS) and the Variant catalog derived from them are shared with v10 -- the cohort was not re-genotyped -- so when gtex_v11 is requested those lookups transparently read the v10 data, while eQTL/eGene/covariate data is read at v11.
   */
  bulkCalculateExpressionQuantitativeTraitLoci: (input: {
    body: (DynamicEqtlBody)[];
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: AdultDatasetId;
  }) => Promise<PostDynamicEqtlResult>;

  /**
   * Calculate your own Cell Specific eQTLs.  - This service calculates the gene-variant association for any given pair of gene and variant, which may or may not be significant. - This requires as input a GENCODE ID, GTEx variant ID, and tissue site detail ID.  By default, the calculation is based on the latest GTEx release.  NOTE: v11 is supported. The WGS genotypes (GenotypeWGS) and the Variant catalog derived from them are shared with v10 -- the cohort was not re-genotyped -- so when gtex_v11 is requested those lookups transparently read the v10 data, while eQTL/eGene/covariate data is read at v11.
   */
  calculateIeqtls: (input: {
    cellType: CellType;
    /** The ID of the tissue of interest. Can be a GTEx specific ID or an Ontology ID */
    tissueSiteDetailId: TissueSiteDetailId;
    /** A Versioned GENCODE ID of a gene, e.g. ENSG00000065613.9 */
    gencodeId: string;
    /** A gtex variant ID */
    variantId: string;
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: AdultDatasetId;
  }) => Promise<IEqtl>;

  /**
   * Calculate your own sQTLs.  NOTE: v11 is supported. The WGS genotypes (GenotypeWGS) and the Variant catalog derived from them are shared with v10 -- the cohort was not re-genotyped -- so when gtex_v11 is requested those lookups transparently read the v10 data, while eQTL/eGene/covariate data is read at v11.
   */
  calculateSplicingQuantitativeTraitLoci: (input: {
    /** The ID of the tissue of interest. Can be a GTEx specific ID or an Ontology ID */
    tissueSiteDetailId: TissueSiteDetailId;
    phenotypeId: string;
    /** A gtex variant ID */
    variantId: string;
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: AdultDatasetId;
  }) => Promise<Sqtl>;

  /**
   * Calculate your own Cell Specific sQTLs.  - This service calculates the gene-variant association for any given pair of gene and variant, which may or may not be significant. - This requires as input a GENCODE ID, GTEx variant ID, and tissue site detail ID.  By default, the calculation is based on the latest GTEx release.  NOTE: v11 is supported. The WGS genotypes (GenotypeWGS) and the Variant catalog derived from them are shared with v10 -- the cohort was not re-genotyped -- so when gtex_v11 is requested those lookups transparently read the v10 data, while eQTL/eGene/covariate data is read at v11.
   */
  calculateIsqtls: (input: {
    cellType: CellType;
    /** The ID of the tissue of interest. Can be a GTEx specific ID or an Ontology ID */
    tissueSiteDetailId: TissueSiteDetailId | TissueSiteOntologyId | DevelopmentalTissueSiteDetailId | DevelopmentalTissueSiteDetailOntologyId;
    phenotypeId: string;
    /** A gtex variant ID */
    variantId: string;
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: AdultDatasetId;
  }) => Promise<ISqtl>;

  /**
   * Get Sample
   */
  getSample: (input: {
    draw?: number;
    materialType?: (MaterialType)[];
    /** Tissues of interest */
    tissueSiteDetailId?: (TissueSiteDetailId | TissueSiteOntologyId | DevelopmentalTissueSiteDetailId | DevelopmentalTissueSiteDetailOntologyId)[];
    /** A list of Pathology Category(s) */
    pathCategory?: (PathCategory)[];
    /** A list of Tissue Sample ID(s) */
    tissueSampleId?: (string)[];
    sex?: DonorSex;
    sortBy?: SortBy;
    sortDirection?: SortDirection;
    searchTerm?: string;
    /** GTEx sample ID */
    sampleId?: (string)[];
    /** GTEx subject ID */
    subjectId?: (string)[];
    /** The age bracket(s) of the donors of interest */
    ageBracket?: (AdultDonorAgeBracket)[];
    /** A list of Hardy Scale(s) of interest */
    hardyScale?: (HardyScaleInput)[];
    hasExpressionData?: boolean;
    hasGenotype?: boolean;
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<BiobankResponse>;

  /**
   * Download
   */
  download: (input: {
    materialType?: (MaterialType)[];
    /** Tissues of interest */
    tissueSiteDetailId?: (TissueSiteDetailId | TissueSiteOntologyId | DevelopmentalTissueSiteDetailId | DevelopmentalTissueSiteDetailOntologyId)[];
    /** A list of Pathology Category(s) */
    pathCategory?: (PathCategory)[];
    /** A list of Tissue Sample ID(s) */
    tissueSampleId?: (string)[];
    sex?: DonorSex;
    sortBy?: SortBy;
    sortDirection?: SortDirection;
    searchTerm?: string;
    /** GTEx sample ID */
    sampleId?: (string)[];
    /** GTEx subject ID */
    subjectId?: (string)[];
    /** The age bracket(s) of the donors of interest */
    ageBracket?: (AdultDonorAgeBracket)[];
    /** A list of Hardy Scale(s) of interest */
    hardyScale?: (HardyScaleInput)[];
    hasExpressionData?: boolean;
    hasGenotype?: boolean;
  }) => Promise<(BiobankSample)[]>;

  /**
   * This service returns the list of annotations and allowed values by which a particular dataset can be subsetted. Results may be filtered by dataset.
   */
  getAnnotation: (input: {
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: AdultDatasetId;
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseAnnotation>;

  /**
   * This service returns the collapsed exons in the gene model of the given gene. Gene-level and exon-level expression quantification were based on the GENCODE annotation, collapsed to a single transcript model for each gene using an algorithm developed by the GTEx analysis team.  By default, this service queries the models used by the latest GTEx release.
   */
  getCollapsedGeneModelExon: (input: {
    /** A unique identifier for the project. This value constrains all of the other parameters. */
    projectId?: ProjectId;
    /** A Versioned GENCODE ID of a gene, e.g. ENSG00000065613.9 */
    gencodeId: string;
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: "gtex_v8" | "gtex_snrnaseq_pilot" | "gtex_v10" | "gtex_v11" | "dgtex_v1";
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseCollapsedGeneModelExon>;

  /**
   * Get all the files in GTEx dataset for Download page
   */
  getFileList: () => Promise<(File)[]>;

  /**
   * Retrieves all the files belonging to the given `project_id` for display on the `Downloads Page`
   */
  getDownloadsPageData: (input: {
    project_id: AvailableProjects;
  }) => Promise<OpenAccessFilesMetadata>;

  /**
   * This service allows the user to query the full Collapsed Gene Model Exon of a specific gene by gencode ID
   */
  getFullGetCollapsedGeneModelExon: (input: {
    /** A unique identifier for the project. This value constrains all of the other parameters. */
    projectId?: ProjectId;
    /** A Versioned GENCODE ID of a gene, e.g. ENSG00000065613.9 */
    gencodeId: string;
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: "gtex_v8" | "gtex_snrnaseq_pilot" | "gtex_v10" | "gtex_v11" | "dgtex_v1";
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseCollapsedGeneModelExon>;

  /**
   * This endpoint retrieves the functional annotation of a certain chromosome location. Default to most recent dataset release.
   */
  getFunctionalAnnotation: (input: {
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: AdultDatasetId;
    chromosome: Chromosome;
    start: number;
    end: number;
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseFunctionalAnnotation>;

  /**
   * This service returns information of samples used in analyses from all datasets. Results may be filtered by dataset ID, sample ID, subject ID, sample metadata, or other provided parameters. By default, this service queries the latest GTEx release.
   */
  getSample2: (input: {
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: AdultDatasetId;
    /** GTEx sample ID */
    sampleId?: (string)[];
    /** A list of Tissue Sample ID(s) */
    tissueSampleId?: (string)[];
    /** GTEx subject ID */
    subjectId?: (string)[];
    /** The age bracket(s) of the donors of interest */
    ageBracket?: (AdultDonorAgeBracket)[];
    sex?: DonorSex;
    /** A list of Pathology Category(s) */
    pathCategory?: (PathCategory)[];
    /** Tissues of interest */
    tissueSiteDetailId?: (TissueSiteDetailId)[];
    aliquotId?: (string)[];
    autolysisScore?: (AutolysisScore)[];
    /** A list of Hardy Scale(s) of interest */
    hardyScale?: (HardyScaleInput)[];
    /** Ischemic Time for the sample of interest */
    ischemicTime?: (number)[];
    ischemicTimeGroup?: (IschemicTimeGroup)[];
    rin?: (number)[];
    /** A list of Uberon ID(s) of interest. */
    uberonId?: (TissueSiteOntologyId)[];
    dataType?: (DataType)[];
    sortBy?: SampleSortBy;
    sortDirection?: SortDirection;
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseDatasetSample>;

  /**
   * Retrieve all tissue site detail information in the database
   */
  getTissueSiteDetail: (input: {
    /** A unique identifier for the project. This value constrains all of the other parameters. */
    projectId?: ProjectId;
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: "gtex_v8" | "gtex_snrnaseq_pilot" | "gtex_v10" | "gtex_v11" | "dgtex_v1";
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseTissueSiteDetail | PaginatedResponseDevelopmentalTissueSiteDetail>;

  /**
   * This service returns information of subjects used in analyses from all datasets. Results may be filtered by dataset ID, subject ID, sex, age bracket or Hardy Scale. By default, this service queries the latest GTEx release.
   */
  getSubject: (input: {
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: AdultDatasetId;
    sex?: DonorSex;
    /** The age bracket(s) of the donors of interest */
    ageBracket?: (AdultDonorAgeBracket)[];
    /** The hardy scale of interest */
    hardyScale?: HardyScaleInput;
    /** GTEx subject ID */
    subjectId?: (string)[];
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseSubject>;

  /**
   * This service returns information about a variant, including position, dbSNP RS ID, the reference allele, the alternative allele, and whether the minor allele frequency is >= 1%. For GTEx v6p, there is also information about whether the whole exome sequence and chip sequencing data are available. Results may be queried by GTEx variant ID (variantId), dbSNP RS ID (snpId) or genomic location (chromosome and pos). Variants are identified based on the genotype data of each dataset cohort, namely, are dataset-dependent. Each variant is assigned a unique GTEx variant ID (i.e. the primary key). Not all variants have a mappable dbSNP RS ID. By default, this service queries the latest GTEx release.  NOTE: the Variant collection has no v11 release, so the latest selectable dataset is v10 (gtex_v10); requesting gtex_v11 returns 422.
   */
  getVariant: (input: {
    /** A Snp ID */
    snpId?: string;
    /** A gtex variant ID */
    variantId?: string;
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: AdultDatasetIdV10;
    chromosome?: Chromosome;
    pos?: (number)[];
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseVariant>;

  /**
   * Find linkage disequilibrium (LD) data for a given gene.  This endpoint returns linkage disequilibrium data for the cis-eQTLs found associated with the provided gene in a specified dataset. Results are queried by gencode ID. Specify a dataset ID to fetch results from a different dataset.  NOTE: the LinkageDisequilibrium collection has no v11 release, so the latest selectable dataset is v10 (gtex_v10); requesting gtex_v11 returns 422.
   */
  getLinkageDisequilibriumData: (input: {
    /** A Versioned GENCODE ID of a gene, e.g. ENSG00000065613.9 */
    gencodeId: string;
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: AdultDatasetIdV10;
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseListUnionStrFloat>;

  /**
   * Find linkage disequilibrium (LD) data for a given variant.  NOTE: the LinkageDisequilibrium collection has no v11 release; the data served here covers releases up to v10 (this endpoint is not dataset-scoped).
   */
  getLinkageDisequilibriumByVariantData: (input: {
    /** A gtex variant ID */
    variantId?: string;
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseListUnionStrFloat>;

  /**
   * Find gene expression PCA data.  - Returns gene expression PCA (principal component analysis) in tissues. - Results may be filtered by tissue, sample, or dataset.  NOTE: the ExpressionPCA collection has no v11 release, so the latest selectable dataset is v10 (gtex_v10); requesting gtex_v11 returns 422.
   */
  getExpressionPca: (input: {
    /** A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID */
    tissueSiteDetailId: (TissueSiteDetailId | TissueSiteOntologyId | DevelopmentalTissueSiteDetailId | DevelopmentalTissueSiteDetailOntologyId)[];
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: AdultDatasetIdV10;
    sampleId?: string;
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseExpressionPca>;

  /**
   * Find normalized gene expression data.  - Returns normalized gene expression in tissues at the sample level. - Results may be filtered by dataset, gene or tissue, but at least one gene must be provided.  By default, this service queries the latest GTEx release.
   */
  getGeneExpression: (input: {
    /** A unique identifier for the project. This value constrains all of the other parameters. */
    projectId?: ProjectId;
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: "gtex_v8" | "gtex_snrnaseq_pilot" | "gtex_v10" | "gtex_v11" | "dgtex_v1";
    /** A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5 */
    gencodeId: (string)[];
    /** A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID */
    tissueSiteDetailId?: (TissueSiteDetailId | TissueSiteOntologyId | DevelopmentalTissueSiteDetailId | DevelopmentalTissueSiteDetailOntologyId)[] | null;
    /** Donor attribute to subset data by */
    attributeSubset?: DonorAttribute | null;
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseGeneExpression>;

  /**
   * Find median exon expression data.  - Returns median exon read counts, in tissues, of a collapsed gene model. - Results may be filtered by dataset, gene or tissue, but at least one gene must be provided  By default, this service queries the latest GTEx release.
   */
  getMedianExonExpression: (input: {
    /** A unique identifier for the project. This value constrains all of the other parameters. */
    projectId?: ProjectId;
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: "gtex_v8" | "gtex_snrnaseq_pilot" | "gtex_v10" | "gtex_v11" | "dgtex_v1";
    /** A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5 */
    gencodeId: (string)[];
    /** A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID */
    tissueSiteDetailId?: (TissueSiteDetailId | TissueSiteOntologyId | DevelopmentalTissueSiteDetailId | DevelopmentalTissueSiteDetailOntologyId)[] | null;
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseMedianExonExpression>;

  /**
   * Find median transcript expression data along with hierarchical clusters .  - Returns median normalized transcript expression in tissues of all known transcripts of a given gene along with the hierarchical clustering results of tissues and transcripts, based on exon expression, in Newick format. - The hierarchical clustering is performed by calculating Euclidean distances and using the average linkage method. - **This endpoint is not paginated.**  By default, this endpoint queries the latest GTEx release.
   */
  getClusteredMedianExonExpression: (input: {
    /** A unique identifier for the project. This value constrains all of the other parameters. */
    projectId?: ProjectId;
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: "gtex_v8" | "gtex_snrnaseq_pilot" | "gtex_v10" | "gtex_v11" | "dgtex_v1";
    /** A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5 */
    gencodeId: (string)[];
    /** A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID */
    tissueSiteDetailId?: (TissueSiteDetailId | TissueSiteOntologyId | DevelopmentalTissueSiteDetailId | DevelopmentalTissueSiteDetailOntologyId)[] | null;
  }) => Promise<ClusteredMedianExonExpression>;

  /**
   * Find median gene expression data along with hierarchical clusters .  - Returns median gene  expression in tissues.  By default, this endpoint queries the latest GTEx release.
   */
  getMedianGeneExpression: (input: {
    /** A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5 */
    gencodeId: (string)[];
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: AdultDatasetId;
    /** A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID */
    tissueSiteDetailId?: (TissueSiteDetailId | TissueSiteOntologyId | DevelopmentalTissueSiteDetailId | DevelopmentalTissueSiteDetailOntologyId)[];
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseMedianGeneExpression>;

  /**
   * Find median gene expression data along with hierarchical clusters .  - Returns median gene expression in tissues along with The hierarchical clustering results of tissues and genes, based on gene expression, in Newick format. - Results may be filtered by dataset, gene or tissue, but at least one gene must be provided - The hierarchical clustering is performed by calculating Euclidean distances and using the average linkage method. - **This endpoint is not paginated.**  By default, this service queries the latest GTEx release.
   */
  getClusteredMedianGeneExpression: (input: {
    /** A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5 */
    gencodeId: (string)[];
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: AdultDatasetId;
    /** A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID */
    tissueSiteDetailId?: (TissueSiteDetailId | TissueSiteOntologyId | DevelopmentalTissueSiteDetailId | DevelopmentalTissueSiteDetailOntologyId)[];
  }) => Promise<ClusteredMedianGeneExpression>;

  /**
   * Find junction gene expression data.  - Returns median junction read counts in tissues of a given gene from all known transcripts. - Results may be filtered by dataset or tissue.  By default, this service queries the latest GTEx release.
   */
  getMedianJunctionExpression: (input: {
    /** A unique identifier for the project. This value constrains all of the other parameters. */
    projectId?: ProjectId;
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: "gtex_v8" | "gtex_snrnaseq_pilot" | "gtex_v10" | "gtex_v11" | "dgtex_v1";
    /** A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5 */
    gencodeId: (string)[];
    /** A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID */
    tissueSiteDetailId?: (TissueSiteDetailId | TissueSiteOntologyId | DevelopmentalTissueSiteDetailId | DevelopmentalTissueSiteDetailOntologyId)[] | null;
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseMedianJunctionExpression>;

  /**
   * Find median junction expression data along with hierarchical clusters .  -  Returns median junction read counts in tissues of a given gene from all known transcripts along with the hierarchical clustering results of tissues and genes, based on junction expression, in Newick format. - Results may be filtered by dataset, gene or tissue, but at least one gene must be provided. - The hierarchical clustering is performed by calculating Euclidean distances and using the average linkage method. - **This endpoint is not paginated.**  By default, this service queries the latest GTEx release.
   */
  getClusteredMedianJunctionExpression: (input: {
    /** A unique identifier for the project. This value constrains all of the other parameters. */
    projectId?: ProjectId;
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: "gtex_v8" | "gtex_snrnaseq_pilot" | "gtex_v10" | "gtex_v11" | "dgtex_v1";
    /** A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5 */
    gencodeId: (string)[];
    /** A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID */
    tissueSiteDetailId?: (TissueSiteDetailId | TissueSiteOntologyId | DevelopmentalTissueSiteDetailId | DevelopmentalTissueSiteDetailOntologyId)[] | null;
  }) => Promise<ClusteredMedianJunctionExpression>;

  /**
   * Find median transcript expression data of all known transcripts of a gene.  - Returns median normalized expression in tissues of all known transcripts of a given gene. - Results may be filtered by dataset or tissue.   By default, this service queries the latest GTEx release.
   */
  getMedianTranscriptExpression: (input: {
    /** A unique identifier for the project. This value constrains all of the other parameters. */
    projectId?: ProjectId;
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: "gtex_v8" | "gtex_snrnaseq_pilot" | "gtex_v10" | "gtex_v11" | "dgtex_v1";
    /** A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5 */
    gencodeId: (string)[];
    /** A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID */
    tissueSiteDetailId?: (TissueSiteDetailId | TissueSiteOntologyId | DevelopmentalTissueSiteDetailId | DevelopmentalTissueSiteDetailOntologyId)[] | null;
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseMedianTranscriptExpression>;

  /**
   * Find median transcript expression data of all known transcripts of a gene along with hierarchical clusters .  -   Returns median normalized expression in tissues of all known transcripts of a given gene along with the hierarchical clustering results of tissues and genes, based on expression, in Newick format. - Results may be filtered by dataset, gene or tissue, but at least one gene must be provided. - The hierarchical clustering is performed by calculating Euclidean distances and using the average linkage method. - **This endpoint is not paginated.**  By default, this service queries the latest GTEx release.
   */
  getClusteredMedianTranscriptExpression: (input: {
    /** A unique identifier for the project. This value constrains all of the other parameters. */
    projectId?: ProjectId;
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: "gtex_v8" | "gtex_snrnaseq_pilot" | "gtex_v10" | "gtex_v11" | "dgtex_v1";
    /** A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5 */
    gencodeId: (string)[];
    /** A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID */
    tissueSiteDetailId?: (TissueSiteDetailId | TissueSiteOntologyId | DevelopmentalTissueSiteDetailId | DevelopmentalTissueSiteDetailOntologyId)[] | null;
  }) => Promise<ClusteredMedianTranscriptExpression>;

  /**
   * Retrieve Single Nucleus Gene Expression Data for a given Gene.
   */
  getSingleNucleusGex: (input: {
    /** A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5 */
    gencodeId: (string)[];
    datasetId?: AdultDatasetId;
    /** A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID */
    tissueSiteDetailId?: (TissueSiteDetailId | TissueSiteOntologyId | DevelopmentalTissueSiteDetailId | DevelopmentalTissueSiteDetailOntologyId)[];
    /** Include Expression Values in Result. Set to `false` to include the data array */
    excludeDataArray?: boolean;
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseSingleNucleusGeneExpressionResult>;

  /**
   * Retrieve Summarized Single Nucleus Gene Expression Data.
   */
  getSingleNucleusGexSummary: (input: {
    datasetId?: AdultDatasetId;
    /** A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID */
    tissueSiteDetailId?: (TissueSiteDetailId | TissueSiteOntologyId | DevelopmentalTissueSiteDetailId | DevelopmentalTissueSiteDetailOntologyId)[];
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseSingleNucleusGeneExpressionSummary>;

  /**
   * Get Small Rna Expression
   */
  getSmallRnaExpression: (input: {
    ursIdList: (string)[];
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: AdultDatasetId;
    /** A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID */
    tissueSiteDetailId?: (TissueSiteDetailId | TissueSiteOntologyId | DevelopmentalTissueSiteDetailId | DevelopmentalTissueSiteDetailOntologyId)[];
    /** Donor attribute to subset data by */
    attributeSubset?: DonorAttribute | null;
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseSmallRnaExpression>;

  /**
   * Find top expressed genes for a specified tissue.  - Returns top expressed genes for a specified tissue in a dataset, sorted by median expression. - When the optional parameter `filterMtGene` is set to true, mitochondrial genes will be excluded from the results.  By default, this service queries the latest GTEx release.
   */
  getTopExpressedGenes: (input: {
    /** The ID of the tissue of interest. Can be a GTEx specific ID or an Ontology ID */
    tissueSiteDetailId: TissueSiteDetailId | TissueSiteOntologyId | DevelopmentalTissueSiteDetailId | DevelopmentalTissueSiteDetailOntologyId;
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: AdultDatasetId;
    /** exclude mt genes */
    filterMtGene?: boolean;
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseTopExpressedGenes>;

  /**
   * Get Image
   */
  getImage: (input: {
    /** A list of Tissue Sample ID(s) */
    tissueSampleId?: (string)[];
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseHistologySample>;

  /**
   * Get Dataset Info
   */
  getDatasetInfo: (input: {
    datasetId?: AdultDatasetId;
    organizationName?: OrganizationNames;
  }) => Promise<(Dataset)[]>;

  /**
   * This service returns exons from all known transcripts of the given gene.  - A versioned GENCODE ID is required to ensure that all exons are from a single gene.  - A dataset ID or both GENCODE version and genome build must be provided.  - Although annotated exons are not dataset dependent, specifying a dataset here is equivalent to specifying the GENCODE version and genome build used by that dataset.
   */
  getExons: (input: {
    /** A unique identifier for the project. This value constrains all of the other parameters. */
    projectId?: ProjectId;
    /** A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5 */
    gencodeId: (string)[];
    /** GENCODE annotation release. */
    gencodeVersion?: GencodeVersion;
    genomeBuild?: GenomeBuild;
    datasetId?: "gtex_v8" | "gtex_snrnaseq_pilot" | "gtex_v10" | "gtex_v11" | "dgtex_v1";
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseExon>;

  /**
   * Look up gene and variant (SNP) features for a feature ID.  NOTE: the variant features come from the Variant collection, which has no v11 release, so the latest selectable dataset is v10 (gtex_v10); requesting gtex_v11 returns 422.
   */
  getGenomicFeatures: (input: {
    featureId: string;
    /** Unique identifier of a dataset. Usually includes a data source and data release. */
    datasetId?: AdultDatasetIdV10;
  }) => Promise<Feature>;

  /**
   * Find genes that are partial or complete match of a gene_id  - gene_id could be a gene symbol, a gencode ID, or an Ensemble ID  - Gencode Version and Genome Build must be specified
   */
  getGeneSearch: (input: {
    /** A unique identifier for the project. This value constrains all of the other parameters. */
    projectId?: ProjectId;
    geneId: string;
    /** GENCODE annotation release. */
    gencodeVersion?: GencodeVersion;
    genomeBuild?: GenomeBuild;
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseGene>;

  /**
   * This service returns information about reference genes. A genome build and GENCODE version must be provided.  - Genes are searchable by gene symbol, GENCODE ID and versioned GENCODE ID.  - Versioned GENCODE ID is recommended to ensure unique ID matching.  - By default, this service queries the genome build and GENCODE version used by the latest GTEx release.
   */
  getGenes: (input: {
    /** A unique identifier for the project. This value constrains all of the other parameters. */
    projectId?: ProjectId;
    /** A gene symbol, versioned gencodeId, or unversioned gencodeId. */
    geneId: (string)[];
    /** GENCODE annotation release. */
    gencodeVersion?: GencodeVersion;
    genomeBuild?: GenomeBuild;
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseGene>;

  /**
   * Find the GWAS Catalog on a certain chromosome between start and end locations.
   */
  getGwasCatalogByLocation: (input: {
    start: number;
    end: number;
    chromosome: Chromosome;
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseGwas>;

  /**
   * Find all neighboring genes on a certain chromosome around a position with a certain window size.
   */
  getNeighborGene: (input: {
    pos: number;
    chromosome: Chromosome;
    bp_window: number;
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    /** GENCODE annotation release. */
    gencodeVersion?: GencodeVersion;
    genomeBuild?: GenomeBuild;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseGene>;

  /**
   * - Retrieve information about small RNAs. - A genome build and GENCODE version must be provided. - possible values for `rna_id` are as follows: A URS ID, a mirBase gene name, or a gene name
   */
  getSmallRnaInfo: (input: {
    rnaIdList: (string)[];
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseSmallRna>;

  /**
   * Find small rnas that are partial or complete match of a rna_id
   */
  searchSmallRnas: (input: {
    rnaId: string;
    rnaType?: SmallRnaType;
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseSmallRna>;

  /**
   * Find all transcripts of a reference gene.  - This service returns information about transcripts of the given versioned GENCODE ID. - A genome build and GENCODE version must be provided. - By default, this service queries the genome build and GENCODE version used by the latest GTEx release.
   */
  getTranscripts: (input: {
    /** A unique identifier for the project. This value constrains all of the other parameters. */
    projectId?: ProjectId;
    /** A Versioned GENCODE ID of a gene, e.g. ENSG00000065613.9 */
    gencodeId: string;
    /** GENCODE annotation release. */
    gencodeVersion?: GencodeVersion;
    genomeBuild?: GenomeBuild;
    /** The 0-based numeric ID of the page to retrieve */
    page?: number;
    itemsPerPage?: number;
  }) => Promise<PaginatedResponseTranscript>;
};

export * from "./schemas.js";
