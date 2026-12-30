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
import type { CatalogSessionState } from "@/lib/session/types";
import { useCatalogSession } from "@/lib/session/use-session";
import { accountHref } from "@/lib/site";

export function HeaderSession() {
  const { state, signIn, signOut, retry } = useCatalogSession();

  const account = accountHref();
  const links = React.useMemo(() => [{ label: "Account", href: account }], [account]);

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
    <SessionArea
      links={links}
      onSignIn={handleSignIn}
      onSignOut={() => signOut()}
      status={status}
      user={user}
    />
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
