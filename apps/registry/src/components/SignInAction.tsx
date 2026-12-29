import type { CatalogSession } from "@/lib/session/types";
import { accountHref } from "@/lib/site";

/** The right next step when a flow needs a session. */
export function SignInAction({
  session,
  label = "Sign in",
}: {
  session: CatalogSession;
  label?: string;
}) {
  const { state } = session;
  if (
    state.status === "signin" &&
    (state.method.kind === "cognito" || state.method.kind === "oidc-pkce")
  ) {
    return (
      <button
        className="site-btn site-btn-primary site-btn-sm"
        onClick={() => void session.signIn()}
        type="button"
      >
        {label}
      </button>
    );
  }
  if (state.status === "error") {
    return (
      <button
        className="site-btn site-btn-secondary site-btn-sm"
        onClick={() => session.retry()}
        type="button"
      >
        Retry connection
      </button>
    );
  }
  if (state.status === "signin" || state.status === "select-scope") {
    return (
      <a className="site-btn site-btn-primary site-btn-sm" href={accountHref()}>
        {state.status === "select-scope" ? "Choose a workspace" : label}
      </a>
    );
  }
  return null;
}

export function sessionMessage(session: CatalogSession): string | null {
  const { state } = session;
  switch (state.status) {
    case "signin":
      return "Sign in to run this call with your credentials.";
    case "select-scope":
      return "Choose a workspace to run this call.";
    case "error":
      return state.message || "Could not reach the registry gateway.";
    default:
      return null;
  }
}
