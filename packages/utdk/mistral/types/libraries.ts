import type { Document, DocumentTextContent, File, Library, ListDocumentsResponse, ListLibrariesResponse, ProcessingStatus } from "./schemas.js";

export type LibrariesOperations = {
  /**
   * List all libraries that you have created or have been shared with you.
   */
  list: (input: {
    page_size?: number;
    /** Continuation token from a previous response's next_page_token. Preferred over `page`. */
    page_token?: string | null;
    /** Deprecated: use page_token. Offset paging re-scans earlier pages and is being phased out. */
    page?: number;
    /** Case-insensitive search on the library name. */
    search?: string | null;
    /** Deprecated: this parameter will be removed in a future version. */
    filter_owned_by_me?: boolean | null;
  }) => Promise<ListLibrariesResponse>;

  /**
   * Create a new Library, you will be marked as the owner and only you will have the possibility to share it with others. When first created this will only be accessible by you.
   */
  create: (input: {
    name: string;
    description?: string | null;
    /** The size of the chunks (in characters) to split document text into. Must be between 256 and 32768. */
    chunk_size?: number | null;
    /** Determines who owns the created library. 'User' creates a private library accessible only to its owner. 'Workspace' creates a library shared with the workspace. Defaults to 'Workspace' for API key sessions. Only API keys with the 'Private and shared connectors' connector access scope can create private, user-owned libraries. */
    owner_type?: "User" | "Workspace" | null;
  }) => Promise<Library>;

  /**
   * Given a library id, details information about that Library.
   */
  get: (input: {
    library_id: string;
  }) => Promise<Library>;

  /**
   * Given a library id, you can update the name and description.
   */
  update: (input: {
    name?: string;
    description?: string | null;
    library_id: string;
  }) => Promise<Library>;

  /**
   * Given a library id, deletes it together with all documents that have been uploaded to that library. Warning: the response will change from 200 (returning the deleted library) to 204 No Content in a future version.
   */
  delete: (input: {
    library_id: string;
  }) => Promise<Library>;

  /**
   * Given a library, lists the document that have been uploaded to that library.
   */
  listDocuments: (input: {
    library_id: string;
    search?: string | null;
    page_size?: number;
    page?: number;
    /** Deprecated: this parameter will be removed in a future version. */
    filters_attributes?: string | null;
    sort_by?: string;
    sort_order?: string;
  }) => Promise<ListDocumentsResponse>;

  /**
   * Given a library, upload a new document to that library. It is queued for processing, it status will change it has been processed. The processing has to be completed in order be discoverable for the library search
   */
  createDocuments: (input: {
    file: File;
    library_id: string;
  }) => Promise<Document>;

  /**
   * Given a library and a document in this library, you can retrieve the metadata of that document.
   */
  getDocuments: (input: {
    library_id: string;
    document_id: string;
  }) => Promise<Document>;

  /**
   * Given a library and a document in that library, update the name and/or attributes of that document.
   */
  updateDocuments: (input: {
    name?: string;
    attributes?: { [key: string]: boolean | string | number | number | string | (string)[] | (number)[] | (number)[] | (boolean)[] | undefined } | null;
    /** If set, the document will be automatically deleted after this date. */
    expires_at?: string | null;
    library_id: string;
    document_id: string;
  }) => Promise<Document>;

  /**
   * Given a library and a document in that library, delete that document. The document will be deleted from the library and the search index.
   */
  deleteDocuments: (input: {
    library_id: string;
    document_id: string;
  }) => Promise<undefined>;

  /**
   * Given a library and a document in that library, you can retrieve the text content of that document if it exists. For documents like pdf, docx and pptx the text content results from our processing using Mistral OCR.
   */
  listDocumentsTextContent: (input: {
    library_id: string;
    document_id: string;
    page_start?: number | null;
    page_end?: number | null;
  }) => Promise<DocumentTextContent>;

  /**
   * Given a library and a document in that library, retrieve the processing status of that document.
   */
  listDocumentsStatus: (input: {
    library_id: string;
    document_id: string;
  }) => Promise<ProcessingStatus>;

  /**
   * Given a library and a document in that library, retrieve the signed URL of a specific document.The url will expire after 30 minutes and can be accessed by anyone with the link.
   */
  listDocumentsSignedUrl: (input: {
    library_id: string;
    document_id: string;
  }) => Promise<string>;

  /**
   * Given a library and a document in that library, retrieve the signed URL of text extracted. For documents that are sent to the OCR this returns the result of the OCR queries.
   */
  listDocumentsExtractedTextSignedUrl: (input: {
    library_id: string;
    document_id: string;
  }) => Promise<string>;

  /**
   * Given a library and a document in that library, reprocess that document, it will be billed again.
   */
  reprocessDocuments: (input: {
    library_id: string;
    document_id: string;
  }) => Promise<undefined>;
};
