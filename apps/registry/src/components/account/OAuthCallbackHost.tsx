/** OAuth redirect handler for catalog credential flows in both session modes. */
import { toolError, type ToolError } from "@utdk/protocol";
import * as React from "react";
import { SessionGate } from "@/components/account/SessionGate";
import { ErrorPanel } from "@/components/ErrorPanel";
import { createAccountApi, safeReturn, saveCredential, takePendingOAuth } from "@/lib/account";
import { toToolError } from "@/lib/errors";
import { resolveSessionMode } from "@/lib/session";
import type { ReadySession } from "@/lib/session/use-session";
import { accountHref } from "@/lib/site";

async function complete(
  session: ReadySession
): Promise<{ provider: string; returnTo: string | null }> {
  const params = new URLSearchParams(window.location.search);
  const pending = takePendingOAuth();
  const denied = params.get("error");
  if (denied)
    throw {
      error: toolError(
        "permission_denied",
        `The provider denied authorization: ${params.get("error_description") ?? denied}`
      ),
    };
  const code = params.get("code");
  if (!code)
    throw { error: toolError("invalid_argument", "The provider sent no authorization code.") };
  if (!pending)
    throw {
      error: toolError(
        "invalid_argument",
        "No sign-in is in progress. Start again from your account."
      ),
    };
  if (params.get("state") !== pending.state) {
    throw {
      error: toolError(
        "invalid_argument",
        "This response doesn't match the sign-in you started. Please try again."
      ),
    };
  }
  const { provider, label, state: _state, returnTo, ...oauth } = pending;
  await saveCredential(
    createAccountApi(session.client, resolveSessionMode()),
    { provider, ...(label ? { label } : {}), payload: { type: "oauth2_authcode", code, ...oauth } },
    session.identity.role === "admin"
  );
  return { provider, returnTo: safeReturn(returnTo) };
}

// Authorization codes work once, so a remount must reuse the first attempt.
let attempt: ReturnType<typeof complete> | undefined;

function Body({ session }: { session: ReadySession }) {
  const [done, setDone] = React.useState<{ provider: string; returnTo: string | null } | null>(
    null
  );
  const [error, setError] = React.useState<ToolError | null>(null);
  React.useEffect(() => {
    attempt ??= complete(session);
    attempt.then(setDone, (reason: unknown) => setError(toToolError(reason)));
  }, [session]);
  return (
    <div className="mx-auto flex max-w-lg flex-col gap-4">
      <h1 className="text-2xl font-semibold tracking-tight">
        {error ? "Couldn't connect" : done ? `${done.provider} is connected` : "Connecting…"}
      </h1>
      {error ? (
        <ErrorPanel compact error={error} />
      ) : done ? null : (
        <p className="text-sm text-muted-foreground" role="status">
          Saving your credential…
        </p>
      )}
      {error || done ? (
        <div className="flex gap-2">
          {done?.returnTo ? (
            <a className="site-btn site-btn-primary site-btn-sm" href={done.returnTo}>
              Try a call
            </a>
          ) : null}
          <a className="site-btn site-btn-secondary site-btn-sm" href={accountHref()}>
            Back to account
          </a>
        </div>
      ) : null}
    </div>
  );
}

export function OAuthCallbackHost() {
  return (
    <SessionGate caption="complete authorization">
      {(session) => <Body session={session} />}
    </SessionGate>
  );
}
