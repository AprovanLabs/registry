/** Streaming sessions held open on behalf of dispatcher callers. */

import { SessionError, type SessionEvent, type StreamingSessionDriver } from "@utdk/common/streaming";

const IDLE_MS = 60_000;
const LIFETIME_MS = 300_000;
const MAX_BUFFERED_EVENTS = 1_000;
const MAX_SESSIONS = 256;

interface Session {
  owner: string;
  driver: StreamingSessionDriver;
  providerSessionId: string;
  events: SessionEvent[];
  seq: number;
  pushed: number;
  unsubscribe: () => void;
  idle?: NodeJS.Timeout;
  lifetime?: NodeJS.Timeout;
}

export class AdapterSessions {
  private readonly sessions = new Map<string, Session>();

  async open(owner: string, driver: StreamingSessionDriver, args: Record<string, unknown>) {
    if (!driver.capabilities.streaming) throw new SessionError("streaming-unsupported", "this provider does not stream sessions");
    if (this.sessions.size >= MAX_SESSIONS) throw new SessionError("streaming-unsupported", "too many open sessions", 429);
    const { providerSessionId } = await driver.openSession(args);
    const sessionId = crypto.randomUUID();
    const session: Session = {
      owner,
      driver,
      providerSessionId,
      events: [],
      seq: 0,
      pushed: 0,
      unsubscribe: () => undefined,
    };
    session.unsubscribe = driver.subscribe(providerSessionId, (event) => {
      if (session.events.length >= MAX_BUFFERED_EVENTS) session.events.shift();
      session.events.push({ type: event.type, seq: session.seq++, data: event.data ?? null });
    });
    session.lifetime = setTimeout(() => void this.end(sessionId).catch(() => undefined), LIFETIME_MS).unref();
    this.sessions.set(sessionId, session);
    this.touch(sessionId, session);
    return { sessionId, capabilities: driver.capabilities };
  }

  async call(owner: string, operation: "push" | "close", args: Record<string, unknown>): Promise<unknown> {
    const { sessionId, ...message } = args;
    const session = typeof sessionId === "string" ? this.sessions.get(sessionId) : undefined;
    if (!session || typeof sessionId !== "string" || session.owner !== owner) {
      throw new SessionError("session-not-found", "session not found");
    }
    if (operation === "close") return this.end(sessionId);
    this.touch(sessionId, session);
    await session.driver.push(session.providerSessionId, { seq: session.pushed++, ...message });
    // Let events emitted by this push arrive before draining.
    await new Promise((resolve) => setImmediate(resolve));
    return { events: session.events.splice(0) };
  }

  async closeAll(): Promise<void> {
    await Promise.allSettled([...this.sessions.keys()].map((id) => this.end(id)));
  }

  private touch(id: string, session: Session): void {
    clearTimeout(session.idle);
    session.idle = setTimeout(() => void this.end(id).catch(() => undefined), IDLE_MS).unref();
  }

  private async end(id: string): Promise<unknown> {
    const session = this.sessions.get(id);
    if (!session) return undefined;
    this.sessions.delete(id);
    clearTimeout(session.idle);
    clearTimeout(session.lifetime);
    try {
      return await session.driver.close(session.providerSessionId);
    } finally {
      session.unsubscribe();
    }
  }
}
