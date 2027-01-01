import { isInviteOnly } from "@/lib/session";
import type { CatalogSession } from "@/lib/session/types";
import { accountHref, selfHostingHref } from "@/lib/site";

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
    (state.method.kind === "oidc-pkce" || state.method.kind === "redirect")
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
  if (state.status === "signin") {
    return (
      <a className="site-btn site-btn-primary site-btn-sm" href={accountHref()}>
        {label}
      </a>
    );
  }
  if (state.status === "unavailable") {
    return (
      <a className="site-btn site-btn-secondary site-btn-sm" href={selfHostingHref()}>
        Self-hosting guide
      </a>
    );
  }
  return null;
}

/** Appended wherever a signed-out visitor is asked to sign in. */
export const inviteNote = () => (isInviteOnly() ? " Hosted Registry is invite-only for now." : "");

export function sessionMessage(session: CatalogSession): string | null {
  const { state } = session;
  switch (state.status) {
    case "unavailable":
      return "This call needs a self-hosted registry server.";
    case "signin":
      return `Sign in to run this call with your credentials.${inviteNote()}`;
    case "error":
      return state.message || "Could not reach the registry gateway.";
    default:
      return null;
  }
}
