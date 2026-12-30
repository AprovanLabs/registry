import { describe, expect, it } from "vitest";
import { compactSchema } from "../schema.js";

describe("compactSchema", () => {
  it("keeps required properties and names the ones it drops", () => {
    const properties: Record<string, unknown> = {};
    for (let i = 0; i < 100; i++) properties[`field${i}`] = { type: "string", description: "x".repeat(300) };
    properties["id"] = { type: "string", description: "The id." };
    const out = compactSchema({ type: "object", required: ["id"], properties }, { maxChars: 1500 }) as any;
    expect(JSON.stringify(out).length).toBeLessThanOrEqual(1500);
    expect(Object.keys(out.properties)[0]).toBe("id");
    expect(out["x-omitted"].length).toBeGreaterThan(0);
  });

  it("leaves a small schema intact", () => {
    const schema = { type: "object", properties: { state: { type: "string", enum: ["open", "closed"] } } };
    expect(compactSchema(schema)).toEqual(schema);
  });
});
