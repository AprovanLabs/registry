import { describe, expect, it } from "vitest";
import { schemaToObjectContent, schemaToTypeScriptType } from "./schema.js";

const schema = {
  type: "object",
  required: ["ok"],
  properties: { ok: { type: "boolean" } },
  additionalProperties: { type: "string" },
};

describe("additionalProperties index signatures", () => {
  it("accepts declared property types in inline objects", () => {
    expect(schemaToTypeScriptType(schema)).toBe(
      "{ ok: boolean; [key: string]: string | boolean | undefined }",
    );
  });

  it("accepts declared property types in object content", () => {
    expect(schemaToObjectContent(schema)).toContain("[key: string]: string | boolean | undefined;");
  });
});
