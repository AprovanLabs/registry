import { check, conformanceSuite, equal, rejects, statusOf, type ConformanceCase, type ConformanceFactory } from "@utdk/protocol/conformance";
import {
  keyvalueToolDescriptors,
  MAX_VALUE_BYTES,
  type KeyValueDeleteResult,
  type KeyValueGetResult,
  type KeyValueListResult,
  type KeyValueSetResult,
} from "./index.js";

/** Cases every `@utdk/keyvalue` implementation passes. */
export function keyvalueConformance(factory: ConformanceFactory, options: { prefix?: string } = {}): ConformanceCase[] {
  const suite = conformanceSuite(keyvalueToolDescriptors("keyvalue"), factory);
  const root = `${options.prefix ?? "conformance"}-`;
  const key = (name: string) => `${root}${name}`;

  suite.test("stores, reads, and deletes a JSON value", async (call) => {
    const value = { n: 1, nested: ["a", true] };
    const missing = await call<KeyValueGetResult>("get", { key: key("a") });
    equal(missing.found, false, "missing key found");
    const written = await call<KeyValueSetResult>("set", { key: key("a"), value });
    equal(written.key, key("a"), "written key");
    const read = await call<KeyValueGetResult>("get", { key: key("a") });
    equal(read.found, true, "stored key found");
    equal(read.value, value, "stored value");
    await call("set", { key: key("a"), value: "next" });
    equal((await call<KeyValueGetResult>("get", { key: key("a") })).value, "next", "overwritten value");
    equal((await call<KeyValueDeleteResult>("delete", { key: key("a") })).deleted, true, "first delete");
    equal((await call<KeyValueDeleteResult>("delete", { key: key("a") })).deleted, false, "second delete");
    equal((await call<KeyValueGetResult>("get", { key: key("a") })).found, false, "deleted key found");
  });

  suite.test("lists keys in order, filtered and paged", async (call) => {
    const names = ["list-b", "list-a", "list-c", "other"];
    for (const name of names) await call("set", { key: key(name), value: name });
    try {
      const all = await call<KeyValueListResult>("list", { prefix: key("list-") });
      equal(all.keys.map((entry) => entry.key), ["list-a", "list-b", "list-c"].map(key), "listed keys");
      const seen: string[] = [];
      let cursor: string | undefined;
      for (let page = 0; page < 10; page++) {
        const result: KeyValueListResult = await call<KeyValueListResult>("list", {
          prefix: key("list-"),
          limit: 2,
          ...(cursor ? { cursor } : {}),
        });
        check(result.keys.length <= 2, "a page respects limit");
        seen.push(...result.keys.map((entry) => entry.key));
        cursor = result.cursor;
        if (!cursor) break;
      }
      equal(seen, ["list-a", "list-b", "list-c"].map(key), "paged keys");
    } finally {
      for (const name of names) await call("delete", { key: key(name) });
    }
  });

  suite.test("honors ttl_seconds or refuses it", async (call) => {
    try {
      const result = await call<KeyValueSetResult>("set", { key: key("ttl"), value: 1, ttl_seconds: 60 });
      check(result.expiresAt, "a TTL write reports expiresAt");
      await call("delete", { key: key("ttl") });
    } catch (err) {
      if (statusOf(err) !== 501 && statusOf(err) !== 503) throw err;
    }
  });

  suite.test("rejects invalid input", async (call) => {
    await rejects(call("get", { key: "" }), 400, "empty key");
    await rejects(call("set", { key: key("big"), value: "x".repeat(MAX_VALUE_BYTES + 1) }), 400, "oversized value");
    await rejects(call("set", { key: key("bad"), value: 1, ttl_seconds: -1 }), 400, "negative ttl");
    await rejects(call("list", { limit: 0 }), 400, "zero limit");
  });
  return suite.cases;
}
