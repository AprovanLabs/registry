import { check, conformanceSuite, equal, rejects, type ConformanceCase, type ConformanceFactory } from "@utdk/protocol/conformance";
import { eventsToolDescriptors, MAX_PAYLOAD_BYTES, type EventsEmitResult, type EventsListResult } from "./index.js";

/** Cases every `@utdk/events` implementation passes. */
export function eventsConformance(factory: ConformanceFactory, options: { channel?: string } = {}): ConformanceCase[] {
  const suite = conformanceSuite(eventsToolDescriptors("events"), factory);
  const channel = options.channel ?? "conformance.events";

  suite.test("lists emitted events oldest first and resumes after an id", async (call) => {
    const first = await call<EventsEmitResult>("emit", { channel, type: "test.one", payload: { n: 1 } });
    await new Promise((resolve) => setTimeout(resolve, 2));
    const second = await call<EventsEmitResult>("emit", { channel, type: "test.two" });
    equal(first.channel, channel, "emitted channel");
    check(first.id < second.id, "event ids increase within a channel");

    const page = await call<EventsListResult>("list", { channel });
    equal(page.channel, channel, "listed channel");
    equal(page.events.map((event) => event.id), [first.id, second.id], "event order");
    equal(page.events[0]?.type, "test.one", "event type");
    equal(page.events[0]?.payload, { n: 1 }, "event payload");

    const rest = await call<EventsListResult>("list", { channel, after: first.id });
    equal(rest.events.map((event) => event.id), [second.id], "events after the first");
  });

  suite.test("lists an unknown channel as empty", async (call) => {
    const page = await call<EventsListResult>("list", { channel: "conformance.unknown" });
    equal(page.events, [], "unknown channel");
  });

  suite.test("rejects invalid input", async (call) => {
    await rejects(call("emit", { channel: "Bad Channel", type: "x" }), 400, "invalid channel");
    await rejects(call("emit", { channel, type: "" }), 400, "empty type");
    await rejects(call("emit", { channel, type: "x", payload: "x".repeat(MAX_PAYLOAD_BYTES + 1) }), 400, "oversized payload");
    await rejects(call("list", { channel, after: "a", cursor: "b" }), 400, "after with cursor");
  });
  return suite.cases;
}
