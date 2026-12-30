/**
 * Header session chrome — sign-in / profile area in the catalog top bar. Uses
 * the same session engine as account `SessionGate`, wired to
 * `@aprovan/ui/shell` `SessionArea`. Renders nothing when there is no sign-in.
 */

import {
  SessionArea,
  type SessionAreaStatus,
  type SessionUser,
} from "@aprovan/ui/shell";
import * as React from "react";
import type { CatalogSession, CatalogSessionState, SessionLink } from "@/lib/session/types";
import { useCatalogSession } from "@/lib/session/use-session";
import { accountHref } from "@/lib/site";

/** Account first, then whatever else a host links to. */
function accountLinks(state: CatalogSessionState): SessionLink[] {
  const host = state.status === "ready" ? state.host : undefined;
  return [{ label: "Account", href: host?.accountUrl ?? accountHref() }, ...(host?.links ?? [])];
}

function useSignOut(session: CatalogSession) {
  const [failed, setFailed] = React.useState(false);
  const signOut = async () => {
    setFailed(false);
    try {
      await session.signOut();
    } catch {
      setFailed(true);
    }
  };
  return { failed, signOut };
}

const SIGN_OUT_FAILED = "Couldn't sign out. Try again.";

export function HeaderSession() {
  const session = useCatalogSession();
  const { state, signIn, retry } = session;
  const { failed, signOut } = useSignOut(session);

  const account = accountHref();
  const links = React.useMemo(() => accountLinks(state), [state]);

  const status: SessionAreaStatus = mapStatus(state);
  const user: SessionUser | null =
    state.status === "ready" ? { email: state.identity.principal } : null;

  function handleSignIn(): void {
    if (state.status === "error") {
      retry();
      return;
    }
    if (state.status === "signin" && state.method.kind === "token") {
      window.location.assign(account);
      return;
    }
    void signIn();
  }

  return (
    <div className="relative flex items-center">
      <SessionArea
        links={links}
        onSignIn={handleSignIn}
        onSignOut={signOut}
        status={status}
        user={user}
      />
      {failed ? (
        <p
          className="absolute top-full right-0 mt-2 rounded-lg border bg-background px-3 py-2 text-sm whitespace-nowrap text-red-700 shadow-md"
          role="alert"
        >
          {SIGN_OUT_FAILED}
        </p>
      ) : null}
    </div>
  );
}

const MOBILE_ITEM = "side-link w-full !py-2.5 text-left !text-base !text-foreground";

/** The same session actions inside the mobile menu, for builds whose host may be away. */
export function MobileSession() {
  const session = useCatalogSession();
  const { state } = session;
  const { failed, signOut } = useSignOut(session);
  if (state.status !== "signin" && state.status !== "ready") return null;
  return (
    <div className="col-span-2 mt-2 grid grid-cols-2 gap-1 border-t pt-3">
      {state.status === "signin" ? (
        <button className={MOBILE_ITEM} onClick={() => void session.signIn()} type="button">
          Sign in
        </button>
      ) : (
        <>
          <p className="col-span-2 truncate px-2.5 pb-1 text-sm text-muted-foreground">
            {state.identity.principal}
          </p>
          {accountLinks(state).map((link) => (
            <a className={MOBILE_ITEM} href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
          <button className={MOBILE_ITEM} onClick={() => void signOut()} type="button">
            Sign out
          </button>
          {failed ? (
            <p className="col-span-2 px-2.5 text-sm text-red-700" role="alert">
              {SIGN_OUT_FAILED}
            </p>
          ) : null}
        </>
      )}
    </div>
  );
}

function mapStatus(state: CatalogSessionState): SessionAreaStatus {
  switch (state.status) {
    case "loading":
      return "loading";
    case "unavailable":
      return "unconfigured";
    case "error":
    case "signin":
      return "signed-out";
    case "ready":
      return "ready";
    default:
      return "loading";
  }
}
