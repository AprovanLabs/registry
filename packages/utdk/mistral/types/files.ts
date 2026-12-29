import type { CreateFileResponse, DeleteFileResponse, File, FilePurpose, GetFileResponse, GetSignedUrlResponse, ListFilesResponse, SampleType, Source } from "./schemas.js";

export type FilesOperations = {
  /**
   * Returns a list of files that belong to the user's organization.
   */
  list: (input: {
    page?: number;
    page_size?: number;
    include_total?: boolean;
    sample_type?: (SampleType)[] | null;
    source?: (Source)[] | null;
    search?: string | null;
    purpose?: FilePurpose | null;
    mimetypes?: (string)[] | null;
  }) => Promise<ListFilesResponse>;

  /**
   * Upload a file that can be used across various endpoints.  The size of individual files can be a maximum of 512 MB.  Please contact us if you need to increase these storage limits.
   */
  create: (input: {
    expiry?: number | null;
    visibility?: "workspace" | "user";
    purpose?: FilePurpose;
    file: File;
  }) => Promise<CreateFileResponse>;

  /**
   * Returns information about a specific file.
   */
  get: (input: {
    file_id: string;
  }) => Promise<GetFileResponse>;

  /**
   * Delete a file.
   */
  delete: (input: {
    file_id: string;
  }) => Promise<DeleteFileResponse>;

  /**
   * Download a file
   */
  listContent: (input: {
    file_id: string;
  }) => Promise<string>;

  /**
   * Get Signed Url
   */
  listUrl: (input: {
    file_id: string;
    /** Number of hours before the URL becomes invalid. Defaults to 24h. Must be between 1h and 168h. */
    expiry?: number;
  }) => Promise<GetSignedUrlResponse>;
};
