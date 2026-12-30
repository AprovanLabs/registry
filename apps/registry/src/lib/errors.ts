/** Structured errors for every flow on the site. */
import { carriedToolError, toolError, type ToolError, type ToolErrorCode } from "@utdk/protocol";
import { AliasResolutionError, DynamicToolsAccessError } from "@utdk/remote";

export function toToolError(error: unknown, fallback: ToolErrorCode = "internal"): ToolError {
  const carried = carriedToolError(error);
  if (carried) return carried;
  const message = error instanceof Error ? error.message : String(error);
  if (error instanceof AliasResolutionError) {
    return toolError("not_found", `Unknown tools namespace "${error.alias}".`);
  }
  if (error instanceof DynamicToolsAccessError) return toolError("invalid_argument", message);
  if (error instanceof Error && error.name === "AbortError") {
    return toolError("cancelled", "The call was cancelled.");
  }
  return toolError(fallback, message);
}

export const ERROR_TITLES: Record<ToolErrorCode, string> = {
  invalid_argument: "Invalid input",
  unauthenticated: "Not authenticated",
  permission_denied: "Permission denied",
  not_found: "Not found",
  not_connected: "Not connected",
  conflict: "Conflict",
  rate_limited: "Rate limited",
  upstream_error: "Provider error",
  unavailable: "Unavailable",
  timeout: "Timed out",
  cancelled: "Cancelled",
  internal: "Something went wrong",
};

export const ERROR_HINTS: Partial<Record<ToolErrorCode, string>> = {
  invalid_argument: "Check the input values and try again.",
  permission_denied: "Your account or credential does not have access to this.",
  not_found: "Check the IDs and names you entered.",
  not_connected: "Connect a credential for this API, then run the call again.",
  rate_limited: "Wait a moment before trying again.",
  upstream_error: "The provider failed to handle the request. Try again later.",
  unavailable: "The service could not be reached. Try again shortly.",
  timeout: "The call took too long. Try again.",
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/** The most useful sentence inside a provider's error body. */
export function upstreamSummary(body: unknown): string | null {
  if (typeof body === "string") {
    const text = body.trim();
    return text && !text.startsWith("<") ? text.slice(0, 300) : null;
  }
  if (Array.isArray(body)) return upstreamSummary(body[0]);
  if (!isRecord(body)) return null;
  for (const key of [
    "message",
    "error_description",
    "error_message",
    "detail",
    "title",
    "error",
    "errors",
  ]) {
    const found = body[key] === undefined ? null : upstreamSummary(body[key]);
    if (found) return found;
  }
  return null;
}

/** A readable headline. The runtime appends the raw provider body after a newline. */
export function errorHeadline(error: ToolError): string {
  if (!error.upstream) {
    return /^(Failed to fetch|NetworkError|Load failed|fetch failed)/u.test(error.message)
      ? "Could not reach the registry gateway."
      : error.message;
  }
  const first = error.message.split("\n")[0]!.trim();
  if (!/^Request failed: \d{3}/u.test(first)) return error.message;
  return (
    upstreamSummary(error.upstream.body) ??
    first.replace(/^Request failed: /u, "The provider answered ")
  );
}
