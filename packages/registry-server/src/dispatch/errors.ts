/** Maps every failure a dispatch can raise onto the protocol's error shape. */

import { carriedToolError, errorCodeForStatus, toolError, type ToolError } from "@utdk/protocol";
import { AuthError } from "../auth/types.js";
import { OAuthExchangeError } from "../credentials/oauth.js";
import { CredentialNotConnectedError, CredentialResolutionError } from "../credentials/service.js";
import { ServiceError } from "../kernel/index.js";
import { RateLimitExceededError } from "./limits.js";

export function toToolError(err: unknown): ToolError {
  const carried = carriedToolError(err);
  if (carried) return carried;
  if (err instanceof AuthError) {
    return toolError(errorCodeForStatus(err.status), err.message, { status: err.status });
  }
  if (err instanceof RateLimitExceededError) {
    return toolError("rate_limited", err.message, { retryAfterMs: err.retryAfterMs });
  }
  if (err instanceof CredentialNotConnectedError) {
    return toolError("not_connected", err.message);
  }
  if (err instanceof CredentialResolutionError) {
    return toolError("invalid_argument", err.message);
  }
  if (err instanceof OAuthExchangeError) {
    return toolError("upstream_error", err.message);
  }
  const message = err instanceof Error ? err.message : String(err);
  const status = (err as { status?: unknown } | null)?.status;
  if (typeof status === "number" && status >= 400 && status < 600) {
    return toolError(errorCodeForStatus(status), message, { status });
  }
  return toolError("internal", message);
}

export function toServiceError(err: unknown, requestId?: string): ServiceError {
  const error = toToolError(err);
  if (err instanceof ServiceError && (requestId === undefined || error.requestId !== undefined)) {
    return err;
  }
  return ServiceError.fromToolError(
    requestId !== undefined && error.requestId === undefined ? { ...error, requestId } : error,
  );
}
