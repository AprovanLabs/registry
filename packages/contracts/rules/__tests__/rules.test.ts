import { clientCall, registerConformance } from "@utdk/protocol/conformance";
import { describe, expect, it } from "vitest";
import { rulesConformance } from "../conformance.js";
import { MAX_ARGS_CHARS, validateRulesArgs } from "../index.js";
import { fixtureRules } from "./fixture.js";

registerConformance({ describe, it }, "rules fixture", rulesConformance(() => ({ call: clientCall(fixtureRules) })));

describe("validateRulesArgs", () => {
  it("refuses oversized and unserializable arguments", () => {
    expect(() => validateRulesArgs({ program: "() => 1", args: ["x".repeat(MAX_ARGS_CHARS)] })).toThrow(/exceed/u);
    expect(() => validateRulesArgs({ program: "() => 1", args: [1n] })).toThrow(/serializable/u);
  });
});
