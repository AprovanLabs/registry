/**
 * The session engine for this build's mode. Fixed at load so hooks stay stable.
 * Every component reads its session here, so a new engine plugs in by adding
 * an entry to `ENGINES`.
 */
import { useCatalogOnlySession } from "./catalog";
import { useHostSession } from "./host";
import { resolveSessionMode } from "./index";
import { useStandaloneSession } from "./standalone";
import type { CatalogSession, CatalogSessionState, SessionMode } from "./types";

const ENGINES: Record<SessionMode, () => CatalogSession> = {
  standalone: useStandaloneSession,
  host: useHostSession,
  catalog: useCatalogOnlySession,
};

export const useCatalogSession: () => CatalogSession = ENGINES[resolveSessionMode()];

export type ReadySession = Extract<CatalogSessionState, { status: "ready" }>;
