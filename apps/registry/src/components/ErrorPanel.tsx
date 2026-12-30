import type { ToolError } from "@utdk/protocol";
import { CircleAlertIcon } from "lucide-react";
import type * as React from "react";
import { ERROR_HINTS, ERROR_TITLES, errorHeadline } from "@/lib/errors";

/** Shows one structured error: what happened, its code and status, and the provider's answer. */
export function ErrorPanel({
  error,
  context,
  compact,
  title,
  children,
}: {
  error: ToolError;
  context?: string;
  compact?: boolean;
  /** Replaces the code's title and hides the code and status. */
  title?: string;
  children?: React.ReactNode;
}) {
  const headline = errorHeadline(error);
  const hint =
    error.code === "unauthenticated"
      ? error.upstream
        ? "The provider rejected the credential, or none was provided."
        : "Sign in and try again."
      : ERROR_HINTS[error.code];
  const body = error.upstream?.body;
  const details =
    body !== undefined
      ? typeof body === "string"
        ? body
        : JSON.stringify(body, null, 2)
      : headline !== error.message
        ? error.message
        : null;
  return (
    <div
      className="min-w-0 rounded-xl border border-red-200 bg-red-50/60 p-4 text-sm"
      data-error-code={error.code}
      role="alert"
    >
      <div className="flex flex-wrap items-center gap-2">
        <CircleAlertIcon aria-hidden="true" className="size-4 shrink-0 text-red-700" />
        <p className="font-semibold text-red-900">{title ?? ERROR_TITLES[error.code]}</p>
        {title ? null : (
          <>
            <code className="rounded bg-red-100 px-1.5 py-0.5 text-xs text-red-900">
              {error.code}
            </code>
            <span className="text-xs text-red-900">HTTP {error.status}</span>
          </>
        )}
      </div>
      {context ? (
        <p className="mt-2 font-mono text-xs wrap-anywhere text-red-900">{context}</p>
      ) : null}
      <p className="mt-2 leading-6 whitespace-pre-wrap wrap-anywhere text-foreground">{headline}</p>
      {hint && !compact ? <p className="mt-1 text-muted-foreground">{hint}</p> : null}
      {error.retryAfterMs !== undefined ? (
        <p className="mt-1 text-muted-foreground">
          Retry after {Math.ceil(error.retryAfterMs / 1000)} seconds.
        </p>
      ) : null}
      {error.upstream ? (
        <p className="mt-2 text-xs text-muted-foreground">
          Provider response: HTTP {error.upstream.status}
        </p>
      ) : null}
      {details ? (
        <details className="mt-2">
          <summary className="cursor-pointer text-xs font-medium">Response details</summary>
          <pre
            className="mt-2 max-h-64 overflow-auto rounded-lg border bg-background p-3 text-xs leading-5 whitespace-pre-wrap wrap-anywhere"
            tabIndex={0}
          >
            {details}
          </pre>
        </details>
      ) : null}
      {error.requestId ? (
        <p className="mt-2 font-mono text-xs wrap-anywhere text-muted-foreground">
          Request {error.requestId}
        </p>
      ) : null}
      {children ? <div className="mt-3 flex flex-wrap gap-2">{children}</div> : null}
    </div>
  );
}
