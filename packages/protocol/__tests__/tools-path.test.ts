import { describe, expect, it } from "vitest";
import { buildProviderAliasMap, deriveToolsPath, nestedToolsPaths } from "../src/index.js";

const nested = (...names: string[]) => Object.fromEntries(nestedToolsPaths(buildProviderAliasMap(names)));

describe("nested tools paths", () => {
  it("nests slash-separated segments and camelCases each one", () => {
    expect(deriveToolsPath("aws/dynamodb")).toBe("aws.dynamodb");
    expect(deriveToolsPath("my-cloud/cloud-run")).toBe("myCloud.cloudRun");
    expect(deriveToolsPath("synthetic.new")).toBe("syntheticNew");
  });

  it("falls back to the flat alias for reserved or invalid members", () => {
    expect(deriveToolsPath("appwrite/client")).toBe("appwriteClient");
    expect(deriveToolsPath("aws/2d")).toBe("aws2d");
  });

  it("lets an existing namespace keep its members on a collision", () => {
    expect(nested("aws/s3", "github", "github/vcs")).toEqual({ "aws.s3": "aws/s3" });
    expect(nested("a/b", "a/b/c", "a/d")).toEqual({ "a.d": "a/d" });
  });
});
