import type { ToolRuntimeMetadataMap } from "../client.js";

export const toolMetadata = {
  "get_service_info": {
    "accessPath": [
      "getServiceInfo"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get Service Info"
  },
  "get_eqtl_genes": {
    "accessPath": [
      "getEqtlGenes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/association/egene",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "tissueSiteDetailId",
      "datasetId",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Eqtl Genes",
    "parameterDescriptions": {
      "tissueSiteDetailId": "A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID",
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release.",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_fine_mapping": {
    "accessPath": [
      "getFineMapping"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/association/fineMapping",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "gencodeId",
      "datasetId",
      "variantId",
      "tissueSiteDetailId",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Fine Mapping",
    "parameterDescriptions": {
      "gencodeId": "A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5",
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release.",
      "variantId": "A gtex variant ID",
      "tissueSiteDetailId": "A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_independent_eqtl": {
    "accessPath": [
      "getIndependentEqtl"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/association/independentEqtl",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "gencodeId",
      "tissueSiteDetailId",
      "datasetId",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Independent Eqtl",
    "parameterDescriptions": {
      "gencodeId": "A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5",
      "tissueSiteDetailId": "A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID",
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release.",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_multi_tissue_eqtls": {
    "accessPath": [
      "getMultiTissueEqtls"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/association/metasoft",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "gencodeId",
      "variantId",
      "datasetId",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Multi Tissue Eqtls",
    "parameterDescriptions": {
      "gencodeId": "A Versioned GENCODE ID of a gene, e.g. ENSG00000065613.9",
      "variantId": "A gtex variant ID",
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release.",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_sqtl_genes": {
    "accessPath": [
      "getSqtlGenes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/association/sgene",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "tissueSiteDetailId",
      "datasetId",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Sqtl Genes",
    "parameterDescriptions": {
      "tissueSiteDetailId": "A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID",
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release.",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_significant_single_tissue_eqtls": {
    "accessPath": [
      "getSignificantSingleTissueEqtls"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/association/singleTissueEqtl",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "gencodeId",
      "variantId",
      "tissueSiteDetailId",
      "datasetId",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Significant Single Tissue Eqtls",
    "parameterDescriptions": {
      "gencodeId": "A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5",
      "variantId": "A list of GTEx variant IDs",
      "tissueSiteDetailId": "A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID",
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release.",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_significant_single_tissue_eqtls_by_location": {
    "accessPath": [
      "getSignificantSingleTissueEqtlsByLocation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/association/singleTissueEqtlByLocation",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "tissueSiteDetailId",
      "start",
      "end",
      "chromosome",
      "datasetId"
    ],
    "description": "Get Significant Single Tissue Eqtls By Location",
    "parameterDescriptions": {
      "tissueSiteDetailId": "The ID of the tissue of interest. Can be a GTEx specific ID or an Ontology ID",
      "chromosome": "Chromosome to Query",
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release."
    }
  },
  "get_significant_single_tissue_sqtls": {
    "accessPath": [
      "getSignificantSingleTissueSqtls"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/association/singleTissueSqtl",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "gencodeId",
      "variantId",
      "tissueSiteDetailId",
      "datasetId",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Significant Single Tissue Sqtls",
    "parameterDescriptions": {
      "gencodeId": "A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5",
      "variantId": "A list of GTEx variant IDs",
      "tissueSiteDetailId": "A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID",
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release.",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_significant_single_tissue_ieqtls": {
    "accessPath": [
      "getSignificantSingleTissueIeqtls"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/association/singleTissueIEqtl",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "gencodeId",
      "variantId",
      "tissueSiteDetailId",
      "datasetId",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Significant Single Tissue Ieqtls",
    "parameterDescriptions": {
      "gencodeId": "A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5",
      "variantId": "A list of GTEx variant IDs",
      "tissueSiteDetailId": "A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID",
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release.",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_significant_single_tissue_isqtls": {
    "accessPath": [
      "getSignificantSingleTissueIsqtls"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/association/singleTissueISqtl",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "gencodeId",
      "variantId",
      "tissueSiteDetailId",
      "datasetId",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Significant Single Tissue Isqtls",
    "parameterDescriptions": {
      "gencodeId": "A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5",
      "variantId": "A list of GTEx variant IDs",
      "tissueSiteDetailId": "A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID",
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release.",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "calculate_expression_quantitative_trait_loci": {
    "accessPath": [
      "calculateExpressionQuantitativeTraitLoci"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/association/dyneqtl",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "tissueSiteDetailId",
      "gencodeId",
      "variantId",
      "datasetId"
    ],
    "description": "Calculate Expression Quantitative Trait Loci",
    "parameterDescriptions": {
      "tissueSiteDetailId": "The ID of the tissue of interest. Can be a GTEx specific ID or an Ontology ID",
      "gencodeId": "A Versioned GENCODE ID of a gene, e.g. ENSG00000065613.9",
      "variantId": "A gtex variant ID",
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release."
    }
  },
  "bulk_calculate_expression_quantitative_trait_loci": {
    "accessPath": [
      "bulkCalculateExpressionQuantitativeTraitLoci"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "raw",
    "bodyPropertyKeys": [],
    "contentType": "application/json",
    "effect": "action",
    "headerParameterKeys": [],
    "method": "POST",
    "routeTemplate": "/api/v2/association/dyneqtl",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "datasetId"
    ],
    "description": "Bulk Calculate Expression Quantitative Trait Loci",
    "parameterDescriptions": {
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release."
    }
  },
  "calculate_ieqtls": {
    "accessPath": [
      "calculateIeqtls"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/association/dynieqtl",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cellType",
      "tissueSiteDetailId",
      "gencodeId",
      "variantId",
      "datasetId"
    ],
    "description": "Calculate Ieqtls",
    "parameterDescriptions": {
      "tissueSiteDetailId": "The ID of the tissue of interest. Can be a GTEx specific ID or an Ontology ID",
      "gencodeId": "A Versioned GENCODE ID of a gene, e.g. ENSG00000065613.9",
      "variantId": "A gtex variant ID",
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release."
    }
  },
  "calculate_splicing_quantitative_trait_loci": {
    "accessPath": [
      "calculateSplicingQuantitativeTraitLoci"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/association/dynsqtl",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "tissueSiteDetailId",
      "phenotypeId",
      "variantId",
      "datasetId"
    ],
    "description": "Calculate Splicing Quantitative Trait Loci",
    "parameterDescriptions": {
      "tissueSiteDetailId": "The ID of the tissue of interest. Can be a GTEx specific ID or an Ontology ID",
      "variantId": "A gtex variant ID",
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release."
    }
  },
  "calculate_isqtls": {
    "accessPath": [
      "calculateIsqtls"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/association/dynisqtl",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "cellType",
      "tissueSiteDetailId",
      "phenotypeId",
      "variantId",
      "datasetId"
    ],
    "description": "Calculate Isqtls",
    "parameterDescriptions": {
      "tissueSiteDetailId": "The ID of the tissue of interest. Can be a GTEx specific ID or an Ontology ID",
      "variantId": "A gtex variant ID",
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release."
    }
  },
  "get_sample": {
    "accessPath": [
      "getSample"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/biobank/sample",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "draw",
      "materialType",
      "tissueSiteDetailId",
      "pathCategory",
      "tissueSampleId",
      "sex",
      "sortBy",
      "sortDirection",
      "searchTerm",
      "sampleId",
      "subjectId",
      "ageBracket",
      "hardyScale",
      "hasExpressionData",
      "hasGenotype",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Sample",
    "parameterDescriptions": {
      "tissueSiteDetailId": "Tissues of interest",
      "pathCategory": "A list of Pathology Category(s)",
      "tissueSampleId": "A list of Tissue Sample ID(s)",
      "sampleId": "GTEx sample ID",
      "subjectId": "GTEx subject ID",
      "ageBracket": "The age bracket(s) of the donors of interest",
      "hardyScale": "A list of Hardy Scale(s) of interest",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "download": {
    "accessPath": [
      "download"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/biobank/download",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "materialType",
      "tissueSiteDetailId",
      "pathCategory",
      "tissueSampleId",
      "sex",
      "sortBy",
      "sortDirection",
      "searchTerm",
      "sampleId",
      "subjectId",
      "ageBracket",
      "hardyScale",
      "hasExpressionData",
      "hasGenotype"
    ],
    "description": "Download",
    "parameterDescriptions": {
      "tissueSiteDetailId": "Tissues of interest",
      "pathCategory": "A list of Pathology Category(s)",
      "tissueSampleId": "A list of Tissue Sample ID(s)",
      "sampleId": "GTEx sample ID",
      "subjectId": "GTEx subject ID",
      "ageBracket": "The age bracket(s) of the donors of interest",
      "hardyScale": "A list of Hardy Scale(s) of interest"
    }
  },
  "get_annotation": {
    "accessPath": [
      "getAnnotation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/dataset/annotation",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "datasetId",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Annotation",
    "parameterDescriptions": {
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release.",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_collapsed_gene_model_exon": {
    "accessPath": [
      "getCollapsedGeneModelExon"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/dataset/collapsedGeneModelExon",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "projectId",
      "gencodeId",
      "datasetId",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Collapsed Gene Model Exon",
    "parameterDescriptions": {
      "projectId": "A unique identifier for the project. This value constrains all of the other parameters.",
      "gencodeId": "A Versioned GENCODE ID of a gene, e.g. ENSG00000065613.9",
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release.",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_file_list": {
    "accessPath": [
      "getFileList"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/dataset/fileList",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [],
    "description": "Get File List"
  },
  "get_downloads_page_data": {
    "accessPath": [
      "getDownloadsPageData"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/dataset/openAccessFilesMetadata",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "project_id"
    ],
    "description": "Get Downloads Page Data"
  },
  "get_full_get_collapsed_gene_model_exon": {
    "accessPath": [
      "getFullGetCollapsedGeneModelExon"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/dataset/fullCollapsedGeneModelExon",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "projectId",
      "gencodeId",
      "datasetId",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Full Get Collapsed Gene Model Exon",
    "parameterDescriptions": {
      "projectId": "A unique identifier for the project. This value constrains all of the other parameters.",
      "gencodeId": "A Versioned GENCODE ID of a gene, e.g. ENSG00000065613.9",
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release.",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_functional_annotation": {
    "accessPath": [
      "getFunctionalAnnotation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/dataset/functionalAnnotation",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "datasetId",
      "chromosome",
      "start",
      "end",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Functional Annotation",
    "parameterDescriptions": {
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release.",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_sample_2": {
    "accessPath": [
      "getSample2"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/dataset/sample",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "datasetId",
      "sampleId",
      "tissueSampleId",
      "subjectId",
      "ageBracket",
      "sex",
      "pathCategory",
      "tissueSiteDetailId",
      "aliquotId",
      "autolysisScore",
      "hardyScale",
      "ischemicTime",
      "ischemicTimeGroup",
      "rin",
      "uberonId",
      "dataType",
      "sortBy",
      "sortDirection",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Sample",
    "parameterDescriptions": {
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release.",
      "sampleId": "GTEx sample ID",
      "tissueSampleId": "A list of Tissue Sample ID(s)",
      "subjectId": "GTEx subject ID",
      "ageBracket": "The age bracket(s) of the donors of interest",
      "pathCategory": "A list of Pathology Category(s)",
      "tissueSiteDetailId": "Tissues of interest",
      "hardyScale": "A list of Hardy Scale(s) of interest",
      "ischemicTime": "Ischemic Time for the sample of interest",
      "uberonId": "A list of Uberon ID(s) of interest.",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_tissue_site_detail": {
    "accessPath": [
      "getTissueSiteDetail"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/dataset/tissueSiteDetail",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "projectId",
      "datasetId",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Tissue Site Detail",
    "parameterDescriptions": {
      "projectId": "A unique identifier for the project. This value constrains all of the other parameters.",
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release.",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_subject": {
    "accessPath": [
      "getSubject"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/dataset/subject",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "datasetId",
      "sex",
      "ageBracket",
      "hardyScale",
      "subjectId",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Subject",
    "parameterDescriptions": {
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release.",
      "ageBracket": "The age bracket(s) of the donors of interest",
      "hardyScale": "The hardy scale of interest",
      "subjectId": "GTEx subject ID",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_variant": {
    "accessPath": [
      "getVariant"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/dataset/variant",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "snpId",
      "variantId",
      "datasetId",
      "chromosome",
      "pos",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Variant",
    "parameterDescriptions": {
      "snpId": "A Snp ID",
      "variantId": "A gtex variant ID",
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release.",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_linkage_disequilibrium_data": {
    "accessPath": [
      "getLinkageDisequilibriumData"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/dataset/ld",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "gencodeId",
      "datasetId",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Linkage Disequilibrium Data",
    "parameterDescriptions": {
      "gencodeId": "A Versioned GENCODE ID of a gene, e.g. ENSG00000065613.9",
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release.",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_linkage_disequilibrium_by_variant_data": {
    "accessPath": [
      "getLinkageDisequilibriumByVariantData"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/dataset/ldByVariant",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "variantId",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Linkage Disequilibrium By Variant Data",
    "parameterDescriptions": {
      "variantId": "A gtex variant ID",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_expression_pca": {
    "accessPath": [
      "getExpressionPca"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/expression/expressionPca",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "tissueSiteDetailId",
      "datasetId",
      "sampleId",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Expression Pca",
    "parameterDescriptions": {
      "tissueSiteDetailId": "A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID",
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release.",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_gene_expression": {
    "accessPath": [
      "getGeneExpression"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/expression/geneExpression",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "projectId",
      "datasetId",
      "gencodeId",
      "tissueSiteDetailId",
      "attributeSubset",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Gene Expression",
    "parameterDescriptions": {
      "projectId": "A unique identifier for the project. This value constrains all of the other parameters.",
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release.",
      "gencodeId": "A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5",
      "tissueSiteDetailId": "A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID",
      "attributeSubset": "Donor attribute to subset data by",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_median_exon_expression": {
    "accessPath": [
      "getMedianExonExpression"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/expression/medianExonExpression",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "projectId",
      "datasetId",
      "gencodeId",
      "tissueSiteDetailId",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Median Exon Expression",
    "parameterDescriptions": {
      "projectId": "A unique identifier for the project. This value constrains all of the other parameters.",
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release.",
      "gencodeId": "A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5",
      "tissueSiteDetailId": "A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_clustered_median_exon_expression": {
    "accessPath": [
      "getClusteredMedianExonExpression"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/expression/clusteredMedianExonExpression",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "projectId",
      "datasetId",
      "gencodeId",
      "tissueSiteDetailId"
    ],
    "description": "Get Clustered Median Exon Expression",
    "parameterDescriptions": {
      "projectId": "A unique identifier for the project. This value constrains all of the other parameters.",
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release.",
      "gencodeId": "A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5",
      "tissueSiteDetailId": "A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID"
    }
  },
  "get_median_gene_expression": {
    "accessPath": [
      "getMedianGeneExpression"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/expression/medianGeneExpression",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "gencodeId",
      "datasetId",
      "tissueSiteDetailId",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Median Gene Expression",
    "parameterDescriptions": {
      "gencodeId": "A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5",
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release.",
      "tissueSiteDetailId": "A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_clustered_median_gene_expression": {
    "accessPath": [
      "getClusteredMedianGeneExpression"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/expression/clusteredMedianGeneExpression",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "gencodeId",
      "datasetId",
      "tissueSiteDetailId"
    ],
    "description": "Get Clustered Median Gene Expression",
    "parameterDescriptions": {
      "gencodeId": "A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5",
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release.",
      "tissueSiteDetailId": "A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID"
    }
  },
  "get_median_junction_expression": {
    "accessPath": [
      "getMedianJunctionExpression"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/expression/medianJunctionExpression",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "projectId",
      "datasetId",
      "gencodeId",
      "tissueSiteDetailId",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Median Junction Expression",
    "parameterDescriptions": {
      "projectId": "A unique identifier for the project. This value constrains all of the other parameters.",
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release.",
      "gencodeId": "A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5",
      "tissueSiteDetailId": "A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_clustered_median_junction_expression": {
    "accessPath": [
      "getClusteredMedianJunctionExpression"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/expression/clusteredMedianJunctionExpression",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "projectId",
      "datasetId",
      "gencodeId",
      "tissueSiteDetailId"
    ],
    "description": "Get Clustered Median Junction Expression",
    "parameterDescriptions": {
      "projectId": "A unique identifier for the project. This value constrains all of the other parameters.",
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release.",
      "gencodeId": "A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5",
      "tissueSiteDetailId": "A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID"
    }
  },
  "get_median_transcript_expression": {
    "accessPath": [
      "getMedianTranscriptExpression"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/expression/medianTranscriptExpression",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "projectId",
      "datasetId",
      "gencodeId",
      "tissueSiteDetailId",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Median Transcript Expression",
    "parameterDescriptions": {
      "projectId": "A unique identifier for the project. This value constrains all of the other parameters.",
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release.",
      "gencodeId": "A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5",
      "tissueSiteDetailId": "A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_clustered_median_transcript_expression": {
    "accessPath": [
      "getClusteredMedianTranscriptExpression"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/expression/clusteredMedianTranscriptExpression",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "projectId",
      "datasetId",
      "gencodeId",
      "tissueSiteDetailId"
    ],
    "description": "Get Clustered Median Transcript Expression",
    "parameterDescriptions": {
      "projectId": "A unique identifier for the project. This value constrains all of the other parameters.",
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release.",
      "gencodeId": "A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5",
      "tissueSiteDetailId": "A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID"
    }
  },
  "get_single_nucleus_gex": {
    "accessPath": [
      "getSingleNucleusGex"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/expression/singleNucleusGeneExpression",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "gencodeId",
      "datasetId",
      "tissueSiteDetailId",
      "excludeDataArray",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Single Nucleus Gex",
    "parameterDescriptions": {
      "gencodeId": "A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5",
      "tissueSiteDetailId": "A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID",
      "excludeDataArray": "Include Expression Values in Result. Set to `false` to include the data array",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_single_nucleus_gex_summary": {
    "accessPath": [
      "getSingleNucleusGexSummary"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/expression/singleNucleusGeneExpressionSummary",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "datasetId",
      "tissueSiteDetailId",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Single Nucleus Gex Summary",
    "parameterDescriptions": {
      "tissueSiteDetailId": "A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_small_rna_expression": {
    "accessPath": [
      "getSmallRnaExpression"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/expression/smallRnaExpression",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "ursIdList",
      "datasetId",
      "tissueSiteDetailId",
      "attributeSubset",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Small Rna Expression",
    "parameterDescriptions": {
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release.",
      "tissueSiteDetailId": "A list of Tissue IDs of the tissue(s) of interest. Can be a GTEx specific ID or an Ontology ID",
      "attributeSubset": "Donor attribute to subset data by",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_top_expressed_genes": {
    "accessPath": [
      "getTopExpressedGenes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/expression/topExpressedGene",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "tissueSiteDetailId",
      "datasetId",
      "filterMtGene",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Top Expressed Genes",
    "parameterDescriptions": {
      "tissueSiteDetailId": "The ID of the tissue of interest. Can be a GTEx specific ID or an Ontology ID",
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release.",
      "filterMtGene": "exclude mt genes",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_image": {
    "accessPath": [
      "getImage"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/histology/image",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "tissueSampleId",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Image",
    "parameterDescriptions": {
      "tissueSampleId": "A list of Tissue Sample ID(s)",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_dataset_info": {
    "accessPath": [
      "getDatasetInfo"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/metadata/dataset",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "datasetId",
      "organizationName"
    ],
    "description": "Get Dataset Info"
  },
  "get_exons": {
    "accessPath": [
      "getExons"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/reference/exon",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "projectId",
      "gencodeId",
      "gencodeVersion",
      "genomeBuild",
      "datasetId",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Exons",
    "parameterDescriptions": {
      "projectId": "A unique identifier for the project. This value constrains all of the other parameters.",
      "gencodeId": "A list of Versioned GENCODE IDs, e.g. ENSG00000065613.9,ENSG00000203782.5",
      "gencodeVersion": "GENCODE annotation release.",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_genomic_features": {
    "accessPath": [
      "getGenomicFeatures"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/reference/features/{featureId}",
    "pathConflictKeys": [],
    "pathParameterKeys": [
      "featureId"
    ],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "datasetId"
    ],
    "description": "Get Genomic Features",
    "parameterDescriptions": {
      "datasetId": "Unique identifier of a dataset. Usually includes a data source and data release."
    }
  },
  "get_gene_search": {
    "accessPath": [
      "getGeneSearch"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/reference/geneSearch",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "projectId",
      "geneId",
      "gencodeVersion",
      "genomeBuild",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Gene Search",
    "parameterDescriptions": {
      "projectId": "A unique identifier for the project. This value constrains all of the other parameters.",
      "gencodeVersion": "GENCODE annotation release.",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_genes": {
    "accessPath": [
      "getGenes"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/reference/gene",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "projectId",
      "geneId",
      "gencodeVersion",
      "genomeBuild",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Genes",
    "parameterDescriptions": {
      "projectId": "A unique identifier for the project. This value constrains all of the other parameters.",
      "geneId": "A gene symbol, versioned gencodeId, or unversioned gencodeId.",
      "gencodeVersion": "GENCODE annotation release.",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_gwas_catalog_by_location": {
    "accessPath": [
      "getGwasCatalogByLocation"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/reference/gwasCatalogByLocation",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "start",
      "end",
      "chromosome",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Gwas Catalog By Location",
    "parameterDescriptions": {
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_neighbor_gene": {
    "accessPath": [
      "getNeighborGene"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/reference/neighborGene",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "pos",
      "chromosome",
      "bp_window",
      "page",
      "gencodeVersion",
      "genomeBuild",
      "itemsPerPage"
    ],
    "description": "Get Neighbor Gene",
    "parameterDescriptions": {
      "page": "The 0-based numeric ID of the page to retrieve",
      "gencodeVersion": "GENCODE annotation release."
    }
  },
  "get_small_rna_info": {
    "accessPath": [
      "getSmallRnaInfo"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/reference/smallRna",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "rnaIdList",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Small Rna Info",
    "parameterDescriptions": {
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "search_small_rnas": {
    "accessPath": [
      "searchSmallRnas"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/reference/smallRnaSearch",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "rnaId",
      "rnaType",
      "page",
      "itemsPerPage"
    ],
    "description": "Search Small Rnas",
    "parameterDescriptions": {
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  },
  "get_transcripts": {
    "accessPath": [
      "getTranscripts"
    ],
    "bodyAllowsAdditionalProperties": false,
    "bodyKind": "none",
    "bodyPropertyKeys": [],
    "effect": "observation",
    "headerParameterKeys": [],
    "method": "GET",
    "routeTemplate": "/api/v2/reference/transcript",
    "pathConflictKeys": [],
    "pathParameterKeys": [],
    "queryConflictKeys": [],
    "queryParameterKeys": [
      "projectId",
      "gencodeId",
      "gencodeVersion",
      "genomeBuild",
      "page",
      "itemsPerPage"
    ],
    "description": "Get Transcripts",
    "parameterDescriptions": {
      "projectId": "A unique identifier for the project. This value constrains all of the other parameters.",
      "gencodeId": "A Versioned GENCODE ID of a gene, e.g. ENSG00000065613.9",
      "gencodeVersion": "GENCODE annotation release.",
      "page": "The 0-based numeric ID of the page to retrieve"
    }
  }
} satisfies ToolRuntimeMetadataMap;
