export type AdultDatasetId = "gtex_v8" | "gtex_snrnaseq_pilot" | "gtex_v10" | "gtex_v11";

/** Dataset ids for endpoints backed by collections that have NO v11 release (Variant, GenotypeWGS, LinkageDisequilibrium, ExpressionPCA). The latest available dataset for these is v10, so `gtex_v11` is intentionally excluded from the interface -- requesting it returns 422 rather than empty results. */
export type AdultDatasetIdV10 = "gtex_v8" | "gtex_snrnaseq_pilot" | "gtex_v10";

/** The age bracket of the donor in 10 year increments */
export type AdultDonorAgeBracket = "20-29" | "30-39" | "40-49" | "50-59" | "60-69" | "70-79";

/** Holds summary statistics for a collection of samples. */
export type AgeAndCountSummary = {
  ageMax?: number | null;
  ageMin?: number | null;
  ageMean?: number | null;
  count: number;
};

export type Annotation = {
  entity: string;
  values: (string)[];
  type: string;
  annotation: string;
  datasetId: string;
};

export type AutolysisScore = "None" | "Mild" | "Moderate" | "Severe";

export type AvailableProjects = "gtex" | "adult-gtex" | "egtex" | "developmental-gtex" | "nhp-dgtex";

export type BiobankResponse = {
  page: number;
  pageSize: number;
  recordsTotal: number;
  recordsFiltered: number;
  numPages: number;
  sample: (BiobankSample)[];
};

export type BiobankSample = {
  materialType: MaterialType;
  sampleId: string;
  sampleIdUpper: string;
  sex: Sex;
  rin?: number | null;
  hasGTExImage: boolean;
  concentration?: number | null;
  autolysisScore?: string | null;
  analysisRelease?: string | null;
  genotype?: string | null;
  hardyScale?: HardyScaleOutput | null;
  pathologyNotes: string;
  subjectId: string;
  tissueSiteDetailId: TissueSiteDetailId;
  hasGenotype: boolean;
  originalMaterialType: OriginalMaterialType;
  aliquotId: string;
  tissueSampleId: string;
  ageBracket: AdultDonorAgeBracket;
  brainTissueDonor: boolean;
  volume?: number | null;
  hasExpressionData: boolean;
  hasBRDImage: boolean;
  tissueSiteDetail: string;
  pathologyNotesCategories: { [key: string]: boolean | undefined };
  amount?: number | null;
  mass?: number | null;
  tissueSite: string;
  expression?: string | null;
};

export type CellType = "Adipocytes" | "Epithelial_cells" | "Hepatocytes" | "Keratinocytes" | "Myocytes" | "Neurons" | "Neutrophils";

export type CellTypeInfo = {
  cellType: string;
  count: number;
  meanWithZeros: number;
  meanWithoutZeros: number;
  medianWithZeros: number;
  medianWithoutZeros: number;
  numZeros: number;
  data?: (number)[] | null;
};

export type Chromosome = "chr1" | "chr10" | "chr11" | "chr12" | "chr13" | "chr14" | "chr15" | "chr16" | "chr17" | "chr18" | "chr19" | "chr2" | "chr20" | "chr21" | "chr22" | "chr3" | "chr4" | "chr5" | "chr6" | "chr7" | "chr8" | "chr9" | "chrM" | "chrX" | "chrY";

export type ClusteredMedianExonExpression = {
  clusters?: { [key: string]: string | undefined } | null;
  medianExonExpression: (MedianExonExpression)[];
};

export type ClusteredMedianGeneExpression = {
  clusters?: { [key: string]: string | undefined } | null;
  medianGeneExpression: (MedianGeneExpression)[];
};

export type ClusteredMedianJunctionExpression = {
  clusters?: { [key: string]: string | undefined } | null;
  medianJunctionExpression: (MedianJunctionExpression)[];
};

export type ClusteredMedianTranscriptExpression = {
  clusters?: { [key: string]: string | undefined } | null;
  medianTranscriptExpression: (MedianTranscriptExpression)[];
};

export type CollapsedGeneModelExon = {
  featureType: string;
  end: number;
  genomeBuild: GenomeBuild;
  chromosome: Chromosome;
  exonNumber: string;
  geneSymbolUpper: string;
  exonId: string;
  datasetId: string;
  start: number;
  dataSource: string;
  gencodeId: string;
  geneSymbol: string;
  gencodeVersion: GencodeVersion;
  strand: Strand;
};

export type DataType = "RNASEQ" | "WGS" | "WES" | "OMNI" | "EXCLUDE";

export type Dataset = {
  datasetId: string;
  dbSnpBuild: number;
  dbgapId?: string | null;
  description: string;
  displayName: string;
  eqtlSubjectCount: number;
  eqtlTissuesCount: number;
  gencodeVersion: GencodeVersion;
  genomeBuild: GenomeBuild;
  organization: string;
  rnaSeqAndGenotypeSampleCount: number;
  rnaSeqSampleCount: number;
  subjectCount: number;
  tissueCount: number;
};

export type DatasetSample = {
  ischemicTime?: number | null;
  aliquotId: string;
  tissueSampleId: string;
  tissueSiteDetail: string;
  dataType?: string | null;
  ischemicTimeGroup?: string | null;
  pathologyNotesCategories: { [key: string]: boolean | undefined };
  freezeType: string;
  pathologyNotes?: string | null;
  sampleId: string;
  sampleIdUpper: string;
  ageBracket: AdultDonorAgeBracket;
  rin?: number | null;
  hardyScale?: HardyScaleOutput | null;
  tissueSiteDetailId: TissueSiteDetailId;
  subjectId: string;
  uberonId: string;
  sex: Sex;
  autolysisScore?: string | null;
  datasetId: string;
};

export type DevelopmentalDatasetId = "dgtex_v1";

/** API Response model for dGTEx tissue metadata. Captures high-fidelity bifurcation of broad site and granular detail. */
export type DevelopmentalTissueSiteDetail = {
  datasetId: DevelopmentalDatasetId;
  tissueSite: string;
  tissueSiteOntologyId: string;
  tissueSiteOntologyUri: string;
  tissueSiteOntologyTerm: string;
  tissueSiteColorRgb: string;
  tissueSiteColorHex: string;
  tissueSiteDetail: string;
  tissueSiteDetailId: DevelopmentalTissueSiteDetailId;
  tissueSiteDetailAbbr: string;
  tissueSiteDetailOntologyId: DevelopmentalTissueSiteDetailOntologyId;
  tissueSiteDetailOntologyUri: string;
  tissueSiteDetailOntologyTerm: string;
  tissueSiteDetailColorRgb: string;
  tissueSiteDetailColorHex: string;
  samplingSite: string;
  colorRgb: string;
  colorHex: string;
};

/** Standardized IDs for dGTEx Tissue Site Details. Values match the derived IDs: re.sub(r'[^a-zA-Z0-9]', '_', SMTSD) followed by collapsing multiple underscores. */
export type DevelopmentalTissueSiteDetailId = "Adipose_Perirenal" | "Adipose_Subcutaneous_Calf" | "Adipose_Subcutaneous_Gluteofemoral" | "Adipose_Subcutaneous_Periumbilical" | "Adipose_Visceral" | "Adrenal_Gland" | "Artery_Aorta_Abdominal" | "Artery_Aorta_Ascending" | "Artery_Aorta_Descending" | "Artery_Coronary_Mid_Vent_3" | "Artery_Coronary_Mid_Vent_4" | "Brain_Olfactory_bulb" | "Brain_Amygdala" | "Brain_Caudate" | "Brain_Cerebellum" | "Brain_Cerebellum_lateral_cortex_of_posterior_lobe" | "Brain_Dorsal_Thalamus" | "Brain_Dorsolateral_prefrontal_cortex_BA9_BA46" | "Brain_Entorhinal_cortex" | "Brain_Hippocampus" | "Brain_Inferior_temporal_cortex_BA20_BA21" | "Brain_Medial_prefrontal_cortex_anterior_cingulate_cortex_BA24" | "Brain_Orbital_prefrontal_cortex_BA10" | "Brain_Primary_auditory_cortex_BA41" | "Brain_Primary_motor_cortex" | "Brain_Primary_somatosensory_cortex" | "Brain_Primary_visual_cortex" | "Brain_Putamen" | "Brain_Spinal_cord" | "Brain_Substantia_nigra" | "Brain_Visual_Cortex" | "Bronchus_Extrapulmonary" | "Colon_Ascending" | "Colon_Sigmoid" | "Esophagus" | "Small_Intestine_Duodenum" | "Small_Intestine_Jejunum" | "Small_Intestine_Terminal_Ileum" | "Stomach" | "Trachea" | "Heart_Apex" | "Heart_Interventricular_Septum_Mid_Vent_3" | "Heart_Interventricular_Septum_Mid_Vent_4" | "Heart_Left_Atrium" | "Heart_Left_Ventricle_Mid_Vent_3" | "Heart_Left_Ventricle_Mid_Vent_4" | "Heart_Right_Atrium" | "Heart_Right_Ventricle_Mid_Vent_3" | "Heart_Right_Ventricle_Mid_Vent_4" | "Heart_Ventricle_Residual_Frozen_Slabs" | "Kidney" | "Liver_Caudate_Lobe" | "Liver_Right_Lobe" | "Pancreas" | "Pituitary" | "Spleen" | "Thymus" | "Thyroid" | "Lung_Left_Lower_Lobe" | "Lung_Left_Mid_Upper_Lobe" | "Lung_Left_Upper_Lobe" | "Lung_Right_Lower_Lobe" | "Lung_Right_Middle_Lobe" | "Lung_Right_Upper_Lobe" | "Muscle_Abdominal" | "Muscle_Gastrocnemius" | "Muscle_Infrahyoid" | "Muscle_Quadriceps" | "Nerve_Sciatic" | "Lymph_Node_Hilar" | "Lymph_Node_Mesenteric" | "Lymph_Node_Subcarinal" | "Ovary" | "Testis" | "Uterus" | "Skin_Axillary" | "Skin_Calf" | "Skin_Periumbilical" | "Whole_Blood" | "Cells_Cultured_fibroblasts" | "Cells_Leukocytes" | "Dura_Mater";

export type DevelopmentalTissueSiteDetailOntologyId = "CL:0000057" | "CL:0000738" | "UBERON:0002264" | "UBERON:0002098" | "UBERON:0000007" | "UBERON:0000178" | "UBERON:0000473" | "UBERON:0000945" | "UBERON:0000948" | "UBERON:0000992" | "UBERON:0000995" | "UBERON:0001114" | "UBERON:0001117" | "UBERON:0001156" | "UBERON:0001159" | "UBERON:0001234" | "UBERON:0001264" | "UBERON:0001322" | "UBERON:0001377" | "UBERON:0001384" | "UBERON:0001388" | "UBERON:0001416" | "UBERON:0001496" | "UBERON:0001516" | "UBERON:0001626" | "UBERON:0001873" | "UBERON:0001874" | "UBERON:0001876" | "UBERON:0002037" | "UBERON:0002038" | "UBERON:0002046" | "UBERON:0002094" | "UBERON:0002106" | "UBERON:0002114" | "UBERON:0002115" | "UBERON:0002116" | "UBERON:0002170" | "UBERON:0002171" | "UBERON:0002174" | "UBERON:0002178" | "UBERON:0002190" | "UBERON:0002240" | "UBERON:0002345" | "UBERON:0002363" | "UBERON:0002370" | "UBERON:0002378" | "UBERON:0002421" | "UBERON:0002436" | "UBERON:0002509" | "UBERON:0002728" | "UBERON:0002751" | "UBERON:0003126" | "UBERON:0003379" | "UBERON:0003380" | "UBERON:0003381" | "UBERON:0003382" | "UBERON:0004002" | "UBERON:0004167" | "UBERON:0004703" | "UBERON:0005406" | "UBERON:0008523" | "UBERON:0008933" | "UBERON:0008952" | "UBERON:0008953" | "UBERON:0009834" | "UBERON:0009835" | "UBERON:0013473" | "UBERON:0014454" | "UBERON:0015474" | "UBERON:0034751" | "UBERON:0039167" | "UBERON:7770009" | "UBERON:8480050" | "UBERON:8480055" | "UBERON:0011907";

export type DonorAttribute = "sex" | "ageBracket";

export type DonorSex = "male" | "female";

export type DynamicEqtlBody = {
  variantId: string;
  gencodeId: string;
  tissueSiteDetailId: TissueSiteDetailId;
};

export type Eqtl = {
  data: (number)[];
  error: number;
  gencodeId: string;
  geneSymbol: string;
  genotypes: (number)[];
  hetCount: number;
  homoAltCount: number;
  homoRefCount: number;
  maf: number;
  nes: number;
  pValue: number;
  pValueThreshold?: number | null;
  tStatistic: number;
  tissueSiteDetailId: TissueSiteDetailId;
  variantId: string;
};

export type EqtlGene = {
  tissueSiteDetailId: TissueSiteDetailId;
  ontologyId: TissueSiteOntologyId;
  datasetId: AdultDatasetId;
  empiricalPValue: number;
  gencodeId: string;
  geneSymbol: string;
  log2AllelicFoldChange?: number | null;
  pValue: number;
  pValueThreshold: number;
  qValue: number;
};

export type Exon = {
  featureType: string;
  end: number;
  genomeBuild: GenomeBuild;
  start: number;
  exonId: string;
  source: string;
  chromosome: Chromosome;
  gencodeId: string;
  transcriptId: string;
  geneSymbol: string;
  gencodeVersion: GencodeVersion;
  strand: Strand;
  exonNumber: string;
};

export type ExpressionPca = {
  pc1: number;
  pc2: number;
  pc3: number;
  sampleId: string;
  tissueSiteDetailId: TissueSiteDetailId;
  ontologyId: TissueSiteOntologyId;
  datasetId: AdultDatasetId;
};

export type Feature = {
  features: (unknown)[];
  assembly: string;
};

export type File = {
  name: string;
  subpath: string;
  dbgapId: string;
  dataset: string;
  release: string;
  order: number;
  type: string;
  id: string;
  description: string;
  filesets: (unknown)[];
};

export type FineMapping = {
  datasetId: AdultDatasetId;
  gencodeId: string;
  method: string;
  pip: number;
  setId: number;
  setSize: number;
  tissueSiteDetailId: TissueSiteDetailId;
  ontologyId: TissueSiteOntologyId;
  variantId: string;
};

export type FunctionalAnnotation = {
  variantId: string;
  enhancer: boolean;
  promoter: boolean;
  openChromatinRegion: boolean;
  promoterFlankingRegion: boolean;
  ctcfBindingSite: boolean;
  tfBindingSite: boolean;
  "3PrimeUtrVariant": boolean;
  "5PrimeUtrVariant": boolean;
  frameshiftVariant: boolean;
  intronVariant: boolean;
  missenseVariant: boolean;
  nonCodingTranscriptExonVariant: boolean;
  spliceAcceptorVariant: boolean;
  spliceDonorVariant: boolean;
  spliceRegionVariant: boolean;
  stopGained: boolean;
  synonymousVariant: boolean;
  chromosome: Chromosome;
  pos: number;
  ref: string;
  alt: string;
  datasetId: string;
};

export type Gwas = {
  chromosome: Chromosome;
  start: number;
  end: number;
  phenotype: string;
  pValue?: number | null;
  beta?: number | null;
  pubmedId: number;
  snpId: string;
  riskAllele?: string | null;
  genomeBuild: GenomeBuild;
};

export type GencodeVersion = "v47" | "v39" | "v26" | "v19";

export type Gene = {
  chromosome: Chromosome;
  dataSource: string;
  description?: string | null;
  end: number;
  entrezGeneId?: number | null;
  gencodeId: string;
  gencodeVersion: GencodeVersion;
  geneStatus: string;
  geneSymbol: string;
  geneSymbolUpper: string;
  geneType: string;
  genomeBuild: GenomeBuild;
  start: number;
  strand: Strand;
  tss: number;
};

export type GeneExpression = {
  data: (number)[];
  tissueSiteDetailId: TissueSiteDetailId | DevelopmentalTissueSiteDetailId;
  ontologyId: TissueSiteOntologyId | DevelopmentalTissueSiteDetailOntologyId;
  datasetId: AdultDatasetId | DevelopmentalDatasetId;
  gencodeId: string;
  geneSymbol: string;
  unit: Units;
  subsetGroup?: DonorSex | AdultDonorAgeBracket | PediatricDonorAgeBracket | null;
};

export type GenomeBuild = "GRCh38/hg38" | "GRCh37/hg19";

export type HardyScaleInput = "Ventilator case" | "Fast death - violent" | "Fast death - natural causes" | "Intermediate death" | "Slow death";

export type HardyScaleOutput = "Ventilator case" | "Fast death - violent" | "Fast death - natural causes" | "Intermediate death" | "Slow death" | null;

export type HistologySample = {
  ageBracket: AdultDonorAgeBracket;
  hardyScale: HardyScaleOutput;
  hide: boolean;
  histologyImageId: string;
  pathologyNotes?: string | null;
  pathologyNotesCategories: { [key: string]: boolean | undefined };
  sampleId?: string | null;
  sex: Sex;
  subjectId: string;
  tissueSampleId?: string | null;
  tissueSiteDetail: string;
};

export type IEqtl = {
  cellType: CellType;
  data: (number)[];
  datasetId: AdultDatasetId;
  enrichmentScores: (number)[];
  gencodeId: string;
  genotypes: (number)[];
  regressionCoord: { [key: string]: unknown };
  tissueSiteDetailId: TissueSiteDetailId;
  variantId: string;
};

export type IgvResponse = {
  datasetId: string;
  singleTissueEqtl: (SingleTissueEqtl2)[];
};

export type ISqtl = {
  cellType: CellType;
  data: (number)[];
  datasetId: AdultDatasetId;
  enrichmentScores: (number)[];
  phenotypeId: string;
  tissueSiteDetailId: TissueSiteDetailId;
  variantId: string;
  genotypes: (number)[];
  regressionCoord: { [key: string]: unknown };
};

export type IndependentEqtl = {
  gencodeId: string;
  geneSymbol: string;
  variantId: string;
  snpId: string;
  tissueSiteDetailId: TissueSiteDetailId;
  ontologyId: TissueSiteOntologyId;
  rank: number;
  tssDistance: number;
  maf: number;
  pValue: number;
  nes: number;
  chromosome: Chromosome;
  pos: number;
  datasetId: AdultDatasetId;
};

export type IschemicTimeGroup = "<= 0" | "1 - 300" | "301 - 600" | "601 - 900" | "901 - 1200" | "1201 - 1500" | "> 1500";

export type MaterialType = "Cells:Cell Line Viable" | "DNA:DNA Genomic" | "DNA:DNA Somatic" | "RNA:Total RNA" | "Tissue:PAXgene Preserved" | "Tissue:PAXgene Preserved Paraffin-embedded" | "Tissue:Fresh Frozen Tissue";

export type MedianExonExpression = {
  median: number;
  exonId: string;
  tissueSiteDetailId: TissueSiteDetailId | DevelopmentalTissueSiteDetailId;
  ontologyId: TissueSiteOntologyId | DevelopmentalTissueSiteDetailOntologyId;
  datasetId: AdultDatasetId | DevelopmentalDatasetId;
  gencodeId: string;
  geneSymbol: string;
  unit: Units;
};

export type MedianGeneExpression = {
  median: number;
  tissueSiteDetailId: TissueSiteDetailId | DevelopmentalTissueSiteDetailId;
  ontologyId: TissueSiteOntologyId | DevelopmentalTissueSiteDetailOntologyId;
  datasetId: AdultDatasetId | DevelopmentalDatasetId;
  gencodeId: string;
  geneSymbol: string;
  unit: Units;
};

export type MedianJunctionExpression = {
  median: number;
  junctionId: string;
  tissueSiteDetailId: TissueSiteDetailId | DevelopmentalTissueSiteDetailId;
  ontologyId: TissueSiteOntologyId | DevelopmentalTissueSiteDetailOntologyId;
  datasetId: AdultDatasetId | DevelopmentalDatasetId;
  gencodeId: string;
  geneSymbol: string;
  unit: Units;
};

export type MedianTranscriptExpression = {
  median: number;
  transcriptId: string;
  tissueSiteDetailId: TissueSiteDetailId | DevelopmentalTissueSiteDetailId;
  ontologyId: TissueSiteOntologyId | DevelopmentalTissueSiteDetailOntologyId;
  datasetId: AdultDatasetId | DevelopmentalDatasetId;
  gencodeId: string;
  geneSymbol: string;
  unit: Units;
};

export type MetaSoft = {
  gencodeId: string;
  datasetId: AdultDatasetId;
  metaP: number;
  variantId: string;
  tissues: { [key: string]: TissueLevelMetasoftInfo | undefined };
};

/** Encapsulates the information about a single downloadable file displayed on the downloads page */
export type OpenAccessFile = {
  displayName: string;
  description: string;
  fileSize: number;
  url: string;
  order: number;
  parent: string;
};

/** Project Level Open Access Files Metadata */
export type OpenAccessFilesMetadata = {
  data: (OpenAccessFolder)[];
};

/** Encapsulates the information about a single grouping of files on the downloads page. Folders include front-end artefacts such as Tabs, Releases, File Groups, e.t.c */
export type OpenAccessFolder = {
  name: string;
  displayName: string;
  description: string;
  order: number;
  parent: string;
  children: OpenAccessFolderChildren;
};

/** Each folder can contain both files and folders. Both fields are required but they can be empty */
export type OpenAccessFolderChildren = {
  files: (OpenAccessFile)[];
  folders: (OpenAccessFolder)[];
};

/** Information about the organization providing this service. */
export type Organization = {
  name: string;
  url: string;
};

export type OrganizationNames = "GTEx Consortium" | "Kid's First";

export type OriginalMaterialType = "Cells:Cell Line, Viable" | "Cells:Growing" | "Cells:Pellet frozen" | "Other:Trizol Lysate" | "Tissue:Fixed Tissue" | "Tissue:Fresh Frozen Tissue" | "Tissue:Fresh Skin Punch" | "Tissue:Fresh Tissue" | "Tissue:Frozen Tissue Section" | "Tissue:PAXgene Preserved" | "Whole Blood:PAXgene Preserved" | "Whole Blood:Whole Blood" | "Whole Blood:Whole Blood Fresh";

export type PaginatedResponseAnnotation = {
  data: (Annotation)[];
  paging_info: PaginationInfo;
};

export type PaginatedResponseCollapsedGeneModelExon = {
  data: (CollapsedGeneModelExon)[];
  paging_info: PaginationInfo;
};

export type PaginatedResponseDatasetSample = {
  data: (DatasetSample)[];
  paging_info: PaginationInfo;
};

export type PaginatedResponseDevelopmentalTissueSiteDetail = {
  data: (DevelopmentalTissueSiteDetail)[];
  paging_info: PaginationInfo;
};

export type PaginatedResponseEqtlGene = {
  data: (EqtlGene)[];
  paging_info: PaginationInfo;
};

export type PaginatedResponseExon = {
  data: (Exon)[];
  paging_info: PaginationInfo;
};

export type PaginatedResponseExpressionPca = {
  data: (ExpressionPca)[];
  paging_info: PaginationInfo;
};

export type PaginatedResponseFineMapping = {
  data: (FineMapping)[];
  paging_info: PaginationInfo;
};

export type PaginatedResponseFunctionalAnnotation = {
  data: (FunctionalAnnotation)[];
  paging_info: PaginationInfo;
};

export type PaginatedResponseGwas = {
  data: (Gwas)[];
  paging_info: PaginationInfo;
};

export type PaginatedResponseGeneExpression = {
  data: (GeneExpression)[];
  paging_info: PaginationInfo;
};

export type PaginatedResponseGene = {
  data: (Gene)[];
  paging_info: PaginationInfo;
};

export type PaginatedResponseHistologySample = {
  data: (HistologySample)[];
  paging_info: PaginationInfo;
};

export type PaginatedResponseIndependentEqtl = {
  data: (IndependentEqtl)[];
  paging_info: PaginationInfo;
};

export type PaginatedResponseListUnionStrFloat = {
  data: ((string | number)[])[];
  paging_info: PaginationInfo;
};

export type PaginatedResponseMedianExonExpression = {
  data: (MedianExonExpression)[];
  paging_info: PaginationInfo;
};

export type PaginatedResponseMedianGeneExpression = {
  data: (MedianGeneExpression)[];
  paging_info: PaginationInfo;
};

export type PaginatedResponseMedianJunctionExpression = {
  data: (MedianJunctionExpression)[];
  paging_info: PaginationInfo;
};

export type PaginatedResponseMedianTranscriptExpression = {
  data: (MedianTranscriptExpression)[];
  paging_info: PaginationInfo;
};

export type PaginatedResponseMetaSoft = {
  data: (MetaSoft)[];
  paging_info: PaginationInfo;
};

export type PaginatedResponseSGene = {
  data: (SGene)[];
  paging_info: PaginationInfo;
};

export type PaginatedResponseSingleNucleusGeneExpressionResult = {
  data: (SingleNucleusGeneExpressionResult)[];
  paging_info: PaginationInfo;
};

export type PaginatedResponseSingleNucleusGeneExpressionSummary = {
  data: (SingleNucleusGeneExpressionSummary)[];
  paging_info: PaginationInfo;
};

export type PaginatedResponseSingleTissueEqtl = {
  data: (SingleTissueEqtl)[];
  paging_info: PaginationInfo;
};

export type PaginatedResponseSingleTissueIEqtl = {
  data: (SingleTissueIEqtl)[];
  paging_info: PaginationInfo;
};

export type PaginatedResponseSingleTissueISqtl = {
  data: (SingleTissueISqtl)[];
  paging_info: PaginationInfo;
};

export type PaginatedResponseSingleTissueSqtl = {
  data: (SingleTissueSqtl)[];
  paging_info: PaginationInfo;
};

export type PaginatedResponseSmallRnaExpression = {
  data: (SmallRnaExpression)[];
  paging_info: PaginationInfo;
};

export type PaginatedResponseSmallRna = {
  data: (SmallRna)[];
  paging_info: PaginationInfo;
};

export type PaginatedResponseSubject = {
  data: (Subject)[];
  paging_info: PaginationInfo;
};

export type PaginatedResponseTissueSiteDetail = {
  data: (TissueSiteDetail)[];
  paging_info: PaginationInfo;
};

export type PaginatedResponseTopExpressedGenes = {
  data: (TopExpressedGenes)[];
  paging_info: PaginationInfo;
};

export type PaginatedResponseTranscript = {
  data: (Transcript)[];
  paging_info: PaginationInfo;
};

export type PaginatedResponseVariant = {
  data: (Variant)[];
  paging_info: PaginationInfo;
};

export type PaginationInfo = {
  numberOfPages: number;
  page: number;
  maxItemsPerPage: number;
  totalNumberOfItems: number;
};

export type PathCategory = "adenoma" | "amylacea" | "atelectasis" | "atherosclerosis" | "atherosis" | "atrophy" | "calcification" | "cirrhosis" | "clean_specimens" | "congestion" | "corpora_albicantia" | "cyst" | "desquamation" | "diabetic" | "dysplasia" | "edema" | "emphysema" | "esophagitis" | "fibrosis" | "gastritis" | "glomerulosclerosis" | "goiter" | "gynecomastoid" | "hashimoto" | "heart_failure_cells" | "hemorrhage" | "hepatitis" | "hyalinization" | "hypereosinophilia" | "hyperplasia" | "hypertrophy" | "hypoxic" | "infarction" | "inflammation" | "ischemic_changes" | "macrophages" | "mastopathy" | "metaplasia" | "monckeberg" | "necrosis" | "nephritis" | "nephrosclerosis" | "no_abnormalities" | "nodularity" | "pancreatitis" | "pigment" | "pneumonia" | "post_menopausal" | "prostatitis" | "saponification" | "scarring" | "sclerotic" | "solar_elastosis" | "spermatogenesis" | "steatosis" | "sweat_glands" | "tma";

export type PediatricDonorAgeBracket = "0-2" | "2-8" | "8-12" | "12-18";

export type PostDynamicEqtlResult = {
  data: (PostEqtl)[];
  errors: (PostEqtlError)[];
};

export type PostEqtl = {
  datasetId: AdultDatasetId;
  error: number | string;
  gencodeId: string;
  geneSymbol?: string | null;
  message?: string | null;
  nes: number | string;
  pValue: number | string;
  pValueThreshold: number | string;
  snpId?: string | null;
  tStatistic: number | string;
  tissueSiteDetailId: TissueSiteDetailId;
  variantId: string;
};

export type PostEqtlError = {
  errorMessage: string;
  variantId?: string | null;
  gencodeId?: string | null;
  tissueSiteDetailId?: TissueSiteDetailId | null;
};

export type ProjectId = "gtex" | "adult-gtex" | "dgtex";

export type RnaDatabase = "ENA" | "Ensembl" | "Ensembl/GENCODE" | "GeneCards" | "GtRNAdb" | "HGNC" | "IntAct" | "LNCipedia" | "LncBase" | "LncBook" | "MalaCards" | "MirGeneDB" | "NONCODE" | "PDBe" | "PSICQUIC" | "PirBase" | "RefSeq" | "Rfam" | "TarBase" | "miRBase" | "snOPY" | "snoDB";

export type SGene = {
  nPhenotypes: number;
  pValueThreshold: number;
  phenotypeId: string;
  geneSymbol: string;
  pValue: number;
  datasetId: AdultDatasetId;
  empiricalPValue: number;
  tissueSiteDetailId: TissueSiteDetailId;
  ontologyId: TissueSiteOntologyId;
  qValue: number;
  gencodeId: string;
};

export type SampleSortBy = "sampleId" | "ischemicTime" | "aliquotId" | "tissueSampleId" | "hardyScale" | "pathologyNotes" | "ageBracket" | "tissueSiteDetailId" | "sex";

/** The `ServiceInfo` object provides a structured format for describing web services implementing GA4GH API specifications. RNA-get implements service info through the standard `/service-info` API endpoint */
export type ServiceInfo = {
  id: string;
  name: string;
  version: string;
  organization: Organization;
  description: string | null;
  contactUrl: string | null;
  documentationUrl: string | null;
  environment: string | null;
};

export type Sex = "male" | "female";

/** Contains a summary of statistics for a collection of samples, broken down by sex. */
export type SexBasedSummary = {
  totalCount: number;
  female: AgeAndCountSummary;
  male: AgeAndCountSummary;
};

export type SingleNucleusGeneExpressionResult = {
  tissueSiteDetailId: TissueSiteDetailId;
  ontologyId: TissueSiteOntologyId;
  datasetId: AdultDatasetId;
  gencodeId: string;
  geneSymbol: string;
  cellTypes: (CellTypeInfo)[];
  unit: Units;
};

export type SingleNucleusGeneExpressionSummary = {
  tissueSiteDetailId: TissueSiteDetailId;
  ontologyId: TissueSiteOntologyId;
  datasetId: AdultDatasetId;
  cellType: string;
  numCells: number;
};

export type SingleTissueEqtl = {
  snpId?: string | null;
  pos: number;
  snpIdUpper?: string | null;
  variantId: string;
  geneSymbol: string;
  pValue: number;
  geneSymbolUpper: string;
  datasetId: AdultDatasetId;
  tissueSiteDetailId: TissueSiteDetailId;
  ontologyId: TissueSiteOntologyId;
  chromosome: Chromosome;
  gencodeId: string;
  nes: number;
};

export type SingleTissueIEqtl = {
  snpId?: string | null;
  bGISE: number;
  pos: number;
  snpIdUpper?: string | null;
  pValueG: number;
  pValueGI: number;
  geneSymbol: string;
  geneSymbolUpper: string;
  pValueI: number;
  bGI: number;
  tissueSiteDetailId: TissueSiteDetailId;
  ontologyId: TissueSiteOntologyId;
  chromosome: Chromosome;
  tissueCellType: CellType;
  tssDistance: number;
  bGSE: number;
  variantId: string;
  maf: number;
  bISE: number;
  datasetId: AdultDatasetId;
  bG: number;
  pValueAdjustedBH: number;
  bI: number;
  gencodeId: string;
};

export type SingleTissueISqtl = {
  snpId?: string | null;
  bGISE: number;
  pos: number;
  snpIdUpper?: string | null;
  pValueG: number;
  pValueGI: number;
  geneSymbol: string;
  geneSymbolUpper: string;
  pValueI: number;
  bGI: number;
  tissueSiteDetailId: TissueSiteDetailId;
  ontologyId: TissueSiteOntologyId;
  chromosome: Chromosome;
  tissueCellType: CellType;
  tssDistance: number;
  bGSE: number;
  variantId: string;
  maf: number;
  bISE: number;
  datasetId: AdultDatasetId;
  bG: number;
  pValueAdjustedBH: number;
  bI: number;
  gencodeId: string;
  phenotypeId: string;
};

export type SingleTissueSqtl = {
  snpId?: string | null;
  pos: number;
  snpIdUpper?: string | null;
  variantId: string;
  geneSymbol: string;
  pValue: number;
  geneSymbolUpper: string;
  datasetId: AdultDatasetId;
  tissueSiteDetailId: TissueSiteDetailId;
  ontologyId: TissueSiteOntologyId;
  chromosome: Chromosome;
  gencodeId: string;
  nes: number;
  phenotypeId: string;
};

export type SmallRna = {
  chromosome: Chromosome;
  start: number;
  end: number;
  tss: number;
  length: number;
  strand: Strand;
  ursId: string;
  locusId: string;
  type: SmallRnaType;
  databases: (RnaDatabase)[];
  groupId: string;
  /** The identifier from miRBase */
  mirbaseName?: string | null;
  geneName?: string | null;
  arm: string | null;
  mimat: string | null;
  clusterId: string | null;
  hostGeneExonId: string | null;
  hostGeneExonName: string | null;
  hostGeneIntronId: string | null;
  hostGeneIntronName: string | null;
};

export type SmallRnaExpression = {
  data: (number)[];
  tissueSiteDetailId: TissueSiteDetailId;
  ontologyId: TissueSiteOntologyId;
  datasetId: AdultDatasetId;
  ursId: string;
  mirbaseName: string | null;
  unit: Units;
  geneNames: (string)[];
  subsetGroup?: DonorSex | AdultDonorAgeBracket | null;
};

export type SmallRnaType = "miRNA" | "piRNA" | "snoRNA" | "snRNA" | "tRNA" | "Y_RNA";

export type SortBy = "sampleId" | "tissueSampleId" | "subjectId" | "materialType" | "originalMaterialType" | "tissueSiteDetailId" | "sex" | "ageBracket" | "hardyScale" | "hasExpressionData" | "hasGenotype" | "brainTissueDonor" | "autolysisScore" | "rin" | "amount" | "volume" | "concentration" | "mass";

export type SortDirection = "asc" | "desc";

export type Sqtl = {
  data: (number)[];
  error: number;
  genotypes: (number)[];
  hetCount: number;
  homoAltCount: number;
  homoRefCount: number;
  maf: number;
  nes: number;
  pValue: number;
  pValueThreshold: number;
  phenotypeId: string;
  tStatistic: number;
  tissueSiteDetailId: TissueSiteDetailId;
  variantId: string;
};

export type Strand = "+" | "-";

export type Subject = {
  hardyScale: HardyScaleOutput | null;
  ageBracket: AdultDonorAgeBracket;
  subjectId: string;
  sex: Sex;
  datasetId: string;
};

export type TissueLevelMetasoftInfo = {
  mValue?: number | null;
  pValue?: number | null;
  se?: number | null;
  nes?: number | null;
};

/** The TissueSiteDetail is returned by the endpoints: `GET /tissueSiteDetail`. It provides the client with information about samples obtained from the detailed tissue site. */
export type TissueSiteDetail = {
  tissueSiteDetailId: TissueSiteDetailId;
  colorHex: string;
  colorRgb: string;
  datasetId: AdultDatasetId;
  eGeneCount?: number | null;
  expressedGeneCount?: number | null;
  hasEGenes: boolean;
  hasSGenes: boolean;
  mappedInHubmap: boolean;
  eqtlSampleSummary: SexBasedSummary;
  rnaSeqSampleSummary: SexBasedSummary;
  sGeneCount?: number | null;
  samplingSite: string;
  tissueSite: string;
  tissueSiteDetail: string;
  tissueSiteDetailAbbr: string;
  ontologyId: TissueSiteOntologyId;
  ontologyIri: string;
};

export type TissueSiteDetailId = "Adipose_Subcutaneous" | "Adipose_Visceral_Omentum" | "Adrenal_Gland" | "Artery_Aorta" | "Artery_Coronary" | "Artery_Tibial" | "Bladder" | "Brain_Amygdala" | "Brain_Anterior_cingulate_cortex_BA24" | "Brain_Caudate_basal_ganglia" | "Brain_Cerebellar_Hemisphere" | "Brain_Cerebellum" | "Brain_Cortex" | "Brain_Frontal_Cortex_BA9" | "Brain_Hippocampus" | "Brain_Hypothalamus" | "Brain_Nucleus_accumbens_basal_ganglia" | "Brain_Putamen_basal_ganglia" | "Brain_Spinal_cord_cervical_c-1" | "Brain_Substantia_nigra" | "Breast_Mammary_Tissue" | "Cells_Cultured_fibroblasts" | "Cells_EBV-transformed_lymphocytes" | "Cells_Transformed_fibroblasts" | "Cervix_Ectocervix" | "Cervix_Endocervix" | "Colon_Sigmoid" | "Colon_Transverse" | "Esophagus_Gastroesophageal_Junction" | "Esophagus_Mucosa" | "Esophagus_Muscularis" | "Fallopian_Tube" | "Heart_Atrial_Appendage" | "Heart_Left_Ventricle" | "Kidney_Cortex" | "Kidney_Medulla" | "Liver" | "Lung" | "Minor_Salivary_Gland" | "Muscle_Skeletal" | "Nerve_Tibial" | "Ovary" | "Pancreas" | "Pituitary" | "Prostate" | "Skin_Not_Sun_Exposed_Suprapubic" | "Skin_Sun_Exposed_Lower_leg" | "Small_Intestine_Terminal_Ileum" | "Spleen" | "Stomach" | "Testis" | "Thyroid" | "Uterus" | "Vagina" | "Whole_Blood";

export type TissueSiteOntologyId = "UBERON:EFO_0000572" | "EFO:0000572" | "UBERON:EFO_0002009" | "EFO:0002009" | "UBERON:0000007" | "UBERON:0000458" | "UBERON:0000473" | "UBERON:0000945" | "UBERON:0000992" | "UBERON:0000995" | "UBERON:0000996" | "UBERON:0001114" | "UBERON:0001150" | "UBERON:0001157" | "UBERON:0001159" | "UBERON:0001211" | "UBERON:0001225" | "UBERON:0001255" | "UBERON:0001293" | "UBERON:0001323" | "UBERON:0001496" | "UBERON:0001621" | "UBERON:0001870" | "UBERON:0001873" | "UBERON:0001874" | "UBERON:0001876" | "UBERON:0001882" | "UBERON:0001898" | "UBERON:0001954" | "UBERON:0002037" | "UBERON:0002038" | "UBERON:0002046" | "UBERON:0002106" | "UBERON:0002190" | "UBERON:0002367" | "UBERON:0002369" | "UBERON:0003889" | "UBERON:0004264" | "UBERON:0004550" | "UBERON:0004648" | "UBERON:0006330" | "UBERON:0006469" | "UBERON:0006566" | "UBERON:0006631" | "UBERON:0006920" | "UBERON:0007610" | "UBERON:0008367" | "UBERON:0008952" | "UBERON:0009834" | "UBERON:0009835" | "UBERON:0010414" | "UBERON:0011907" | "UBERON:0012249" | "UBERON:0013756" | "UBERON:0036149" | "UBERON:8480050";

export type TopExpressedGenes = {
  tissueSiteDetailId: TissueSiteDetailId;
  ontologyId: TissueSiteOntologyId;
  datasetId: AdultDatasetId;
  gencodeId: string;
  geneSymbol: string;
  median: number;
  unit: Units;
};

export type Transcript = {
  start: number;
  end: number;
  featureType: string;
  genomeBuild: GenomeBuild;
  transcriptId: string;
  source: string;
  chromosome: Chromosome;
  gencodeId: string;
  geneSymbol: string;
  gencodeVersion: GencodeVersion;
  strand: Strand;
};

export type Units = "TPM" | "read count" | "log(CP10K)";

export type Variant = {
  snpId: string;
  b37VariantId: string;
  pos: number;
  maf01: boolean;
  variantId: string;
  alt: string;
  chromosome: Chromosome;
  snpIdUpper: string;
  datasetId: string;
  ref: string;
  shorthand?: string | null;
};

export type SingleTissueEqtl2 = {
  chromosome: Chromosome;
  datasetId: string;
  gencodeId: string;
  geneSymbol: string;
  geneSymbolUpper: string;
  nes: number;
  pValue: number;
  pos: number;
  snpId?: string | null;
  tissueSiteDetailId: string;
  variantId: string;
};
