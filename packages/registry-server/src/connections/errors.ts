import { errorCodeForStatus, toolError, type ToolError } from "@utdk/protocol";

/** A failure of the connections API. Its message is safe to show. */
export class ConnectionError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
    readonly detail?: ToolError,
  ) {
    super(message);
    this.name = "ConnectionError";
  }

  /** The same failure in the protocol's shape. */
  toToolError(): ToolError {
    const { retryAfterMs, upstream, requestId } = this.detail ?? {};
    const known = this.detail?.code ?? (this.code === "needs_token" ? "invalid_argument" : (this.code as ToolError["code"]));
    return toolError(known || errorCodeForStatus(this.status), this.message, {
      status: this.status,
      ...(retryAfterMs !== undefined ? { retryAfterMs } : {}),
      ...(upstream ? { upstream: { status: upstream.status } } : {}),
      ...(requestId ? { requestId } : {}),
    });
  }
}

export const bad = (message: string): ConnectionError => new ConnectionError(400, "invalid_argument", message);
export const missing = (message: string): ConnectionError => new ConnectionError(404, "not_found", message);
