/**
 * Provider conformance suite for `@utdk/stt`.
 */

import { SessionManager, type SessionEvent } from "@utdk/common/streaming";
import {
  check,
  conformanceSuite,
  equal,
  rejects,
  type ConformanceCase,
  type ConformanceFactory,
  type ContractCall,
} from "@utdk/protocol/conformance";
import {
  assertOpenSupported,
  REQUIRED_ENCODING,
  SttError,
  sttToolDescriptors,
  type SttCapabilities,
  type SttDriver,
  type SttOpenArgs,
  type SttPushMessage,
  type SttResult,
} from "./index.js";

/** Serves a driver's `open`, `push`, and `close` the way a gateway does. */
export function sttSessionCall(driver: SttDriver, provider = "stt"): ContractCall {
  const manager = new SessionManager({ idleTimeoutMs: 60_000, absoluteTimeoutMs: 60_000 });
  const inbox = new Map<string, SessionEvent[]>();
  return async (operation, args) => {
    if (operation === "open") {
      assertOpenSupported(driver.capabilities, provider, args as SttOpenArgs);
      const opened = await manager.open(driver, "caller", args);
      const events: SessionEvent[] = [];
      inbox.set(opened.sessionId, events);
      manager.subscribe(opened.sessionId, "caller", (event) => events.push(event));
      return opened;
    }
    const { sessionId, ...message } = args as { sessionId: string; [key: string]: unknown };
    if (operation === "push") {
      await manager.push(sessionId, "caller", message);
      return { events: inbox.get(sessionId)?.splice(0) ?? [] };
    }
    if (operation === "close") {
      inbox.delete(sessionId);
      return manager.close(sessionId, "caller");
    }
    throw new SttError(`stt has no operation ${operation}`, 404);
  };
}

/** Cases every `@utdk/stt` implementation passes. */
export function sttConformance(
  factory: ConformanceFactory,
  options: { capabilities?: SttCapabilities; openArgs?: SttOpenArgs } = {},
): ConformanceCase[] {
  const suite = conformanceSuite(
    sttToolDescriptors("stt", { interfaceNamespace: true, ...(options.capabilities ? { capabilities: options.capabilities } : {}) }),
    factory,
  );
  const openArgs = options.openArgs ?? {};
  type Opened = { sessionId: string; capabilities: SttCapabilities };

  suite.test("opens, accepts a push, and closes with a transcript", async (call) => {
    const { sessionId, capabilities } = await call<Opened>("open", openArgs);
    check(sessionId, "open returns a session id");
    check(capabilities.streaming, "the driver streams");
    check(capabilities.encodings.includes(REQUIRED_ENCODING), `${REQUIRED_ENCODING} is supported`);
    for (const flag of ["diarization", "wordTimestamps", "vad"] as const) equal(typeof capabilities[flag], "boolean", flag);
    await call("push", { sessionId, audio: Buffer.alloc(320, 0).toString("base64"), seq: 0 });
    const result = await call<SttResult>("close", { sessionId });
    check(result.durationMs >= 0, "durationMs is not negative");
    await rejects(call("push", { sessionId, audio: "", seq: 1 }), [404, 409], "push after close");
  });

  suite.test("rejects capabilities the driver does not declare", async (call) => {
    await rejects(call("open", { ...openArgs, encoding: "not-a-real-encoding" }), 400, "unknown encoding");
    if (options.capabilities && !options.capabilities.diarization) {
      await rejects(call("open", { ...openArgs, diarize: true }), [501, 503], "undeclared diarization");
    }
    if (options.capabilities && !options.capabilities.wordTimestamps) {
      await rejects(call("open", { ...openArgs, wordTimestamps: true }), [501, 503], "undeclared word timestamps");
    }
  });
  return suite.cases;
}

/** Minimal in-memory driver for contract self-tests. */
export function createFakeSttDriver(
  capabilities: SttCapabilities = {
    streaming: true,
    encodings: [REQUIRED_ENCODING],
    diarization: false,
    wordTimestamps: false,
    vad: false,
    languages: "auto",
  },
): SttDriver & {
  emit: (event: Omit<SessionEvent, "seq"> & { seq?: number }) => void;
} {
  const sinks = new Map<string, (event: SessionEvent) => void>();
  let nextId = 0;
  const openedAt = new Map<string, number>();
  const segments = new Map<string, SttResult["segments"]>();

  const driver: SttDriver & {
    emit: (event: Omit<SessionEvent, "seq"> & { seq?: number }) => void;
  } = {
    capabilities,
    async openSession(args) {
      assertOpenSupported(capabilities, "fake", args as SttOpenArgs);
      const providerSessionId = `fake-${++nextId}`;
      openedAt.set(providerSessionId, Date.now());
      segments.set(providerSessionId, []);
      return { providerSessionId };
    },
    async push(providerSessionId, message) {
      const audio = (message as unknown as SttPushMessage).audio;
      if (typeof audio !== "string") {
        throw new Error("push requires { audio: string, seq: number }");
      }
      const sink = sinks.get(providerSessionId);
      const text = "hello";
      sink?.({
        type: "partial",
        seq: 0,
        data: { text },
      });
      const segment = {
        text,
        startMs: 0,
        endMs: 100,
      };
      segments.get(providerSessionId)?.push(segment);
      sink?.({
        type: "final",
        seq: 0,
        data: { segment },
      });
    },
    async close(providerSessionId) {
      const segs = segments.get(providerSessionId) ?? [];
      const started = openedAt.get(providerSessionId) ?? Date.now();
      const result: SttResult = {
        text: segs.map((s) => s.text).join(" ").trim(),
        segments: segs,
        durationMs: Math.max(0, Date.now() - started),
      };
      sinks.delete(providerSessionId);
      openedAt.delete(providerSessionId);
      segments.delete(providerSessionId);
      return result;
    },
    subscribe(providerSessionId, sink) {
      sinks.set(providerSessionId, sink);
      return () => {
        sinks.delete(providerSessionId);
      };
    },
    emit(event) {
      for (const sink of sinks.values()) {
        sink({ type: event.type, seq: event.seq ?? 0, data: event.data });
      }
    },
  };

  return driver;
}
