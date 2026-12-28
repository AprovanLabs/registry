import type { ToolDescriptor } from "@utdk/protocol";
import { describe, expect, it } from "vitest";
import { inNamespace } from "../src/http/discovery.js";

const read: ToolDescriptor = {
  namespace: "s3",
  operation: "read",
  summary: "Read a file",
  effect: "observation",
  inputSchema: { type: "object", properties: {} },
};

describe("inNamespace outputSchema slot", () => {
  it("preserves outputSchema through discovery relabelling", () => {
    const schema = {
      type: "object",
      properties: { path: { type: "string" } },
      required: ["path"],
    };
    const [relabelled] = inNamespace("vfs", [{ ...read, outputSchema: schema }]);
    expect(relabelled).toEqual({ ...read, namespace: "vfs", outputSchema: schema });
  });

  it("omits outputSchema when absent rather than setting a placeholder", () => {
    const [relabelled] = inNamespace("vfs", [read]);
    expect(Object.prototype.hasOwnProperty.call(relabelled, "outputSchema")).toBe(false);
    expect(Object.prototype.hasOwnProperty.call(relabelled, "streaming")).toBe(false);
  });

  it("preserves streaming mode when present", () => {
    const [relabelled] = inNamespace("llm", [{ ...read, streaming: "response" }]);
    expect(relabelled!.streaming).toBe("response");
    expect(Object.prototype.hasOwnProperty.call(relabelled, "outputSchema")).toBe(false);
  });
});
