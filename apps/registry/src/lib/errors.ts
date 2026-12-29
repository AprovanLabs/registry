/** Structured errors for every flow on the site. */
import {
  carriedToolError,
  errorCodeForStatus,
  isToolErrorResponse,
  parseRetryAfter,
  toolError,
  upstreamToolError,
  type ToolError,
  type ToolErrorCode,
} from "@utdk/protocol";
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

/**
 * Translates the `{ error, code? }` failures of a gateway that predates the
 * protocol into a structured error.
 */
export function legacyToolError(status: number, body: unknown, retryAfterMs?: number): ToolError {
  const record = isRecord(body) ? body : {};
  const raw =
    typeof record.error === "string"
      ? record.error
      : isRecord(record.error)
        ? record.error.message
        : record.message;
  let message = typeof raw === "string" && raw ? raw : `Gateway request failed (${status})`;
  if (typeof record.detail === "string" && record.detail) message += `: ${record.detail}`;
  const retry = retryAfterMs === undefined ? {} : { retryAfterMs };

  const upstream = /^Request failed: (\d{3})[^\n]*(?:\n([\s\S]*))?/u.exec(message);
  if (upstream) {
    let detail: unknown = upstream[2]?.trim() || undefined;
    try {
      if (typeof detail === "string") detail = JSON.parse(detail);
    } catch {
      // Keep the provider's text.
    }
    return { ...upstreamToolError(Number(upstream[1]), message, detail), ...retry };
  }
  const listed = /^(?:model listing|chat completion) failed \((\d{3})\)/u.exec(message);
  if (listed) return { ...upstreamToolError(Number(listed[1]), message), ...retry };

  let code = errorCodeForStatus(status);
  if (
    record.code === "credential_not_connected" ||
    /no connected compatible provider|has no available default implementation|^No credentials? /iu.test(
      message
    )
  ) {
    code = "not_connected";
  } else if (/is not a function on provider|^Unknown (provider|operation|tool)/u.test(message)) {
    code = "not_found";
  } else if (status >= 500 && /^(Missing|Required)\b.*param/iu.test(message)) {
    code = "invalid_argument";
  }
  return { code, message, status, ...retry };
}

/** Wraps fetch so legacy gateway failures reach `@utdk/remote` in the protocol shape. */
export function legacyGatewayFetch(
  fetchImpl: typeof fetch = (input, init) => fetch(input, init)
): typeof fetch {
  return (async (input: RequestInfo | URL, init?: RequestInit) => {
    const response = await fetchImpl(input, init);
    if (response.ok) return response;
    const text = await response.text();
    let body: unknown;
    try {
      body = JSON.parse(text);
    } catch {
      body = undefined;
    }
    const error = isToolErrorResponse(body)
      ? body.error
      : legacyToolError(
          response.status,
          body,
          parseRetryAfter(response.headers.get("retry-after"))
        );
    return new Response(JSON.stringify({ error }), {
      status: response.status,
      statusText: response.statusText,
      headers: { "Content-Type": "application/json" },
    });
  }) as typeof fetch;
}
