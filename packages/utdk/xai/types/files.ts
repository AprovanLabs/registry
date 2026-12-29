import type { ContentFormat, CreatePublicUrlResponse, DeleteFileResponse, File, ListFilesResponse, RevokePublicUrlResponse } from "./schemas.js";

export type FilesOperations = {
  /**
   * List files owned by the authenticated team, paginated. The response always returns a `pagination_token`; pass it back as a query parameter to fetch the next page. The end of the list is reached when the returned `data` array is shorter than `limit`.
   */
  list: (input: {
    /** The maximum number of objects to be returned in a single response. */
    limit?: number;
    /** The ordering to sort the returned files. Use `asc` for ascending and `desc` for descending order. */
    order?: string;
    /** The field to sort by. Valid options: `created_at`, `filename`, `size`. Defaults to `created_at`. */
    sort_by?: string;
    /** The pagination token returned by the previous list files request. */
    pagination_token?: string;
    /** Only included for compatibility. Use `pagination_token` instead. */
    after?: string;
    /** AIP-160 filter expression to narrow down results.  **Filterable fields:**  | Field | Type | Description | |-------|------|-------------| | `name` (or `file_name`) | string | Fuzzy match on filename | | `file_id` | string | Exact match on file ID | | `size_bytes` | integer | File size in bytes | | `content_type` | string | Partial match on MIME type (e.g. `"pdf"` matches `"application/pdf"`) | | `created_at` | timestamp | RFC 3339 timestamp (e.g. `"2024-01-01T00:00:00Z"`) | | `expires_at` | timestamp | RFC 3339 timestamp | | `upload_status` | string | Upload status (`"Complete"`) | | `user_defined_id` | string | Exact match on user-defined ID |  **Operators:** `=`, `!=`, `>`, `>=`, `<`, `<=`  **Logical:** `AND`, `OR`, `NOT`  **Examples:** - `name:"quarterly report"` — fuzzy match on filename - `content_type = "pdf"` — files with PDF content type - `size_bytes > 1000000 AND created_at > "2024-01-01T00:00:00Z"` — files larger than 1 MB created after Jan 1, 2024 - `file_id = "file_abc123"` — exact file ID match */
    filter?: string;
  }) => Promise<ListFilesResponse>;

  /**
   * Upload a file to xAI's storage. Returns the file's metadata. Files can be referenced by ID anywhere a `file_id` is accepted (e.g. chat attachments). Maximum file size: 50 MB. Files are kept until you delete them, or until `expires_after` elapses if set at upload time.
   */
  create: (input: {
    /** Optional TTL in seconds (measured from upload time). Must be between 3600 (1 hour) and 2592000 (30 days). If unset the file does not expire.  Accepts either a plain integer or the OpenAI SDK deepObject form (`expires_after[anchor]=created_at` + `expires_after[seconds]=N`) as separate multipart fields. The anchor+seconds form must arrive before the `file` part. */
    expires_after?: number | null;
    /** The file to upload. The filename from the multipart `Content-Disposition: filename=` header is recorded as the file's `filename`. */
    file: string;
    /** Optional purpose label, accepted for OpenAI SDK compatibility. xAI does not enforce or interpret this field. Setting `"assistants"` is the conventional choice. */
    purpose?: string | null;
  }) => Promise<File>;

  /**
   * Retrieve metadata for a single file by ID. Errors with 404 if the file doesn't exist, has been deleted, or has passed its `expires_at`.
   */
  get: (input: {
    /** The file's `id` returned by upload or list. */
    file_id: string;
  }) => Promise<File>;

  /**
   * Delete a file by ID. After this returns, the file no longer appears in `GET /v1/files`, content download returns 404, and the ID can no longer be referenced in chat attachments.
   */
  delete: (input: {
    /** The file's `id` to delete. */
    file_id: string;
  }) => Promise<DeleteFileResponse>;

  /**
   * Download the contents of a file as a stream of raw bytes. The response `Content-Type` is `application/octet-stream`. Use this for the binary payload; use `GET /v1/files/{file_id}` for metadata only.
   */
  listContent: (input: {
    /** The file's `id` to download. */
    file_id: string;
    format?: ContentFormat;
  }) => Promise<string>;

  /**
   * Create a permanent, unauthenticated public URL for an existing file. The underlying file is unaffected and can still be fetched through the authenticated content endpoint. Use this when you want to share a stored asset (image, video, PDF) outside your API-keyed environment. Public URLs can be revoked at any time via `POST /v1/files/{file_id}/public-url/revoke`.
   */
  publicUrl: (input: {
    /** Seconds from now until the public URL expires. Must be between `3600` (1 hour) and `2592000` (30 days). Omit to inherit the file's expiry (if it has one) or to make the URL valid indefinitely. */
    expires_after?: number | null;
    /** The file's `id`. */
    file_id: string;
  }) => Promise<CreatePublicUrlResponse>;

  /**
   * Revoke the active public URL for a file. The underlying file remains available through the authenticated content endpoint. Revoke is idempotent — calling it on a file without an active public URL returns `revoked: false` without an error.
   */
  revokePublicUrl: (input: {
    /** The file's `id`. */
    file_id: string;
  }) => Promise<RevokePublicUrlResponse>;
};
