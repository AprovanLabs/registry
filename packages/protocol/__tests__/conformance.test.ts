import { describe, expect, it } from "vitest";
import { conformanceSuite, registerConformance, rejects, schemaProblems } from "../src/conformance.js";
import { contractDescriptors, schema as s } from "../src/index.js";

describe("conformance", () => {
  it("reports values that break a schema", () => {
    const doc = s.object({ id: s.string, tags: s.array(s.oneOf("a", "b")), n: s.nullable(s.number) }, ["id"]);
    expect(schemaProblems(doc, { id: "x", tags: ["a"], n: null })).toEqual([]);
    expect(schemaProblems(doc, { tags: ["c"], n: "1" })).toHaveLength(3);
  });

  it("fails a case whose result breaks the output schema", async () => {
    const tools = contractDescriptors("c", [
      { operation: "get", description: "Get.", effect: "observation", inputSchema: s.record, outputSchema: s.string },
    ]);
    const suite = conformanceSuite(tools, () => ({ call: async () => 1 }));
    suite.test("reads", async (call) => void (await call("get")));
    await expect(suite.cases[1]!.run()).rejects.toThrow(/outputSchema/u);
    const names: string[] = [];
    registerConformance({ describe: (_n, body) => body(), it: (name) => names.push(name) }, "c", suite.cases);
    expect(names).toHaveLength(2);
  });

  it("checks failure statuses", async () => {
    await rejects(Promise.reject({ status: 404 }), 404, "missing");
    await expect(rejects(Promise.resolve(1), 404, "missing")).rejects.toThrow(/succeeded/u);
  });
});
