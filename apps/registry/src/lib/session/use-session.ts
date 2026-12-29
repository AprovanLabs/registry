/** The session engine for this build's mode. Fixed at load so hooks stay stable. */
import { useHostedSession } from "./hosted";
import { resolveSessionMode } from "./index";
import { useStandaloneSession } from "./standalone";
import type { CatalogSession, CatalogSessionState } from "./types";

export const useCatalogSession: () => CatalogSession =
  resolveSessionMode() === "hosted" ? useHostedSession : useStandaloneSession;

export type ReadySession = Extract<CatalogSessionState, { status: "ready" }>;
