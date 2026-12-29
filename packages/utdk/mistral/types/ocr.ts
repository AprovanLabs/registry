import type { DocumentUrlChunk, FileChunk, ImageUrlChunk, OcrResponse, ResponseFormat } from "./schemas.js";

export type OcrOperations = {
  /**
   * OCR
   */
  create: (input: {
    model: string | null;
    /** Document to run OCR on */
    document: FileChunk | DocumentUrlChunk | ImageUrlChunk;
    /** Specific pages to process. Accepts a list of integers or a string of comma-separated numbers and ranges (e.g. '0,1,2' or '0-5' or '0,2-4'). Page numbers start from 0. */
    pages?: string | (number)[] | null;
    /** Include image URLs in response */
    include_image_base64?: boolean | null;
    /** Max images to extract */
    image_limit?: number | null;
    /** Minimum height and width of image to extract */
    image_min_size?: number | null;
    /** Structured output class for extracting useful information from each extracted bounding box / image from document. Only json_schema is valid for this field */
    bbox_annotation_format?: ResponseFormat | null;
    /** Structured output class for extracting useful information from the entire document. Only json_schema is valid for this field */
    document_annotation_format?: ResponseFormat | null;
    /** Optional prompt to guide the model in extracting structured output from the entire document. A document_annotation_format must be provided. */
    document_annotation_prompt?: string | null;
    table_format?: "markdown" | "html" | null;
    /** Extract the page header into the response's `header` field and remove it from the markdown content */
    extract_header?: boolean;
    /** Extract the page footer into the response's `footer` field and remove it from the markdown content */
    extract_footer?: boolean;
    /** Return paragraph-level bounding boxes for all content blocks in the response */
    include_blocks?: boolean;
    /** Granularity for confidence scores: 'page' (aggregate only), 'word' (per-word scores), or 'block' (per-block scores). Defaults to None (no confidence scores) to keep response payload small. */
    confidence_scores_granularity?: "word" | "page" | "block" | null;
  }) => Promise<OcrResponse>;
};
