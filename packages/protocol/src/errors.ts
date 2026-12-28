export const TOOL_ERROR_CODES = [
  "invalid_argument",
  "unauthenticated",
  "permission_denied",
  "not_found",
  "not_connected",
  "conflict",
  "rate_limited",
  "upstream_error",
  "unavailable",
  "timeout",
  "cancelled",
  "internal",
] as const;

export type ToolErrorCode = (typeof TOOL_ERROR_CODES)[number];

/** What the provider itself answered, when the failure came from upstream. */
export interface UpstreamError {
  status: number;
  body?: unknown;
}

export interface ToolError {
  code: ToolErrorCode;
  message: string;
  /** HTTP status the caller receives. */
  status: number;
  requestId?: string;
  upstream?: UpstreamError;
  retryAfterMs?: number;
}

export interface ToolErrorResponse {
  error: ToolError;
}

const CODE_STATUS: Record<ToolErrorCode, number> = {
  invalid_argument: 400,
  unauthenticated: 401,
  permission_denied: 403,
  not_found: 404,
  not_connected: 412,
  conflict: 409,
  rate_limited: 429,
  upstream_error: 502,
  unavailable: 503,
  timeout: 504,
  cancelled: 499,
  internal: 500,
};

export function statusForErrorCode(code: ToolErrorCode): number {
  return CODE_STATUS[code];
}

/** Classify an HTTP status from the gateway or from a provider. */
export function errorCodeForStatus(
  status: number,
  source: "gateway" | "upstream" = "gateway"
): ToolErrorCode {
  switch (status) {
    case 400:
    case 422:
      return "invalid_argument";
    case 401:
      return "unauthenticated";
    case 403:
      return "permission_denied";
    case 404:
    case 410:
      return "not_found";
    case 408:
    case 504:
      return "timeout";
    case 409:
      return "conflict";
    case 429:
      return "rate_limited";
    case 499:
      return "cancelled";
    case 501:
    case 503:
      return "unavailable";
  }
  if (status >= 400 && status < 500) return "invalid_argument";
  return source === "upstream" || status === 502 ? "upstream_error" : "internal";
}

/** Whether retrying the same call may succeed. Only observations should be retried automatically. */
export function isRetryableError(error: Pick<ToolError, "code">): boolean {
  return error.code === "rate_limited" || error.code === "unavailable" || error.code === "timeout";
}

export function toolError(
  code: ToolErrorCode,
  message: string,
  extra: Partial<Omit<ToolError, "code" | "message">> = {}
): ToolError {
  return { code, message, status: statusForErrorCode(code), ...extra };
}

/**
 * Translate a provider failure. Upstream 4xx statuses and their meaning pass
 * through; upstream 5xx statuses surface as a 502 `upstream_error` unless the
 * status names a retryable condition.
 */
export function upstreamToolError(status: number, message: string, body?: unknown): ToolError {
  const code = errorCodeForStatus(status, "upstream");
  const upstream: UpstreamError = body === undefined ? { status } : { status, body };
  const forwarded = status >= 400 && status < 500 ? status : statusForErrorCode(code);
  return { code, message, status: forwarded, upstream };
}

export function isToolErrorResponse(value: unknown): value is ToolErrorResponse {
  if (typeof value !== "object" || value === null) return false;
  const error = (value as { error?: unknown }).error;
  if (typeof error !== "object" || error === null) return false;
  const candidate = error as Partial<ToolError>;
  return (
    TOOL_ERROR_CODES.includes(candidate.code as ToolErrorCode) &&
    typeof candidate.message === "string" &&
    typeof candidate.status === "number"
  );
}

/** Throwable carrier for a `ToolError`, recognized structurally across package copies. */
export class ToolCallError extends Error {
  readonly status: number;

  constructor(readonly error: ToolError) {
    super(error.message);
    this.name = "ToolCallError";
    this.status = error.status;
  }
}

/** The `ToolError` a thrown value carries, if any. */
export function carriedToolError(value: unknown): ToolError | undefined {
  if (typeof value !== "object" || value === null) return undefined;
  return isToolErrorResponse(value) ? value.error : undefined;
}

/** Milliseconds named by a `Retry-After` header, in seconds or as an HTTP date. */
export function parseRetryAfter(
  header: string | null | undefined,
  now = Date.now()
): number | undefined {
  if (!header) return undefined;
  const seconds = Number(header);
  if (Number.isFinite(seconds)) return Math.max(0, seconds * 1000);
  const date = Date.parse(header);
  return Number.isNaN(date) ? undefined : Math.max(0, date - now);
}
