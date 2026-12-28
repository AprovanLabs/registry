import { describe, expect, it } from "vitest";
import {
  assertCallOptions,
  assertProviderManifest,
  isToolErrorResponse,
  unwrapToolResult,
  upstreamToolError,
  assertToolDescriptor,
  assertUniqueGlobalAliases,
  assertValidProviderName,
  buildProviderAliasMap,
  contractDescriptors,
  parseToolListQuery,
  summarize,
  defineProvider,
  deriveGlobalAlias,
  effectFromHttpMethod,
  errorCodeForStatus,
  isProviderDefinition,
  isRetryableError,
  isToolResult,
  isValidProviderName,
  namespaceAliasFields,
  parseToolCallRequest,
  ProtocolValidationError,
  statusForErrorCode,
  toolCallPath,
  toolListPath,
  toolName,
  toolResult,
  TOOL_ERROR_CODES,
  SEARCH_PATH,
} from "../src/index.js";

describe("naming", () => {
  it("accepts valid provider names", () => {
    expect(() => assertValidProviderName("twilio")).not.toThrow();
    expect(isValidProviderName("google/drive")).toBe(true);
    expect(isValidProviderName("hosted.gemini")).toBe(false);
    expect(() => assertValidProviderName("hosted.gemini")).toThrow(/Invalid provider name/);
    for (const bad of ["Twilio", "", "a//b", "google.books"]) {
      expect(() => assertValidProviderName(bad)).toThrow(/Invalid provider name/);
    }
  });

  it("derives camelCase global aliases", () => {
    expect(deriveGlobalAlias("twilio")).toBe("twilio");
    expect(deriveGlobalAlias("google/drive")).toBe("googleDrive");
    expect(deriveGlobalAlias("a/b/c")).toBe("aBC");
    expect(deriveGlobalAlias("google-cloud-run")).toBe("googleCloudRun");
    expect(deriveGlobalAlias("synthetic.new")).toBe("syntheticNew");
    expect(deriveGlobalAlias("adyen/checkoutservice")).toBe("adyenCheckoutservice");
    expect(deriveGlobalAlias("ably-io/platform")).toBe("ablyIoPlatform");
    expect(deriveGlobalAlias("vendor/api-1forge")).toBe("vendorApi1forge");
    expect(deriveGlobalAlias("google/drive")).toBe("googleDrive");
    expect(namespaceAliasFields("github")).toEqual({ name: "github", globalAlias: "github" });
    expect(buildProviderAliasMap(["google/drive"]).get("googleDrive")).toBe("google/drive");
    expect(toolName("github", "repos.get")).toBe("github.repos.get");
  });

  it("rejects colliding or invalid aliases", () => {
    expect(() => assertUniqueGlobalAliases(["google/drive", "google-drive"])).toThrow(
      /Duplicate global alias/
    );
    expect(() => assertUniqueGlobalAliases(["google/drive", "googledrive"])).toThrow(
      /"google\/drive" and "googledrive"/
    );
    expect(() => assertUniqueGlobalAliases(["123/api"])).toThrow(
      /not a valid JavaScript identifier/
    );
    expect(() => assertUniqueGlobalAliases(["aws/ec2", "aws/s3"])).not.toThrow();
  });
});

const descriptor = {
  namespace: "github",
  operation: "repos.get",
  summary: "Get a repository",
  effect: "observation",
  inputSchema: { type: "object" },
  outputSchema: { type: "object" },
};

describe("descriptors", () => {
  it("accepts a complete descriptor", () => {
    expect(() => assertToolDescriptor(descriptor)).not.toThrow();
    expect(() =>
      assertToolDescriptor({ ...descriptor, pagination: { type: "cursor" }, streaming: false })
    ).not.toThrow();
  });

  it.each([
    [{ effect: "read" }, /effect/],
    [{ operation: "" }, /operation/],
    [{ inputSchema: undefined }, /inputSchema/],
    [{ streaming: true }, /streaming/],
    [{ streaming: "response" }, /outputSchema/],
    [{ pagination: { type: "next" } }, /pagination/],
  ])("rejects %j", (patch, message) => {
    expect(() => assertToolDescriptor({ ...descriptor, ...patch })).toThrow(message);
  });

  it("fails closed to action", () => {
    for (const method of ["GET", "get", "HEAD", " head "])
      expect(effectFromHttpMethod(method)).toBe("observation");
    for (const method of ["POST", "PUT", "PATCH", "DELETE", "OPTIONS", "FOO", undefined]) {
      expect(effectFromHttpMethod(method)).toBe("action");
    }
  });

  it("defines provider modules", () => {
    const provider = defineProvider({
      namespace: "example",
      manifest: async () => ({
        protocolVersion: 1,
        namespace: "example",
        title: "Example",
        tools: [],
      }),
      createClient: async () => ({ call: async (_op, args) => args }),
    });
    expect(isProviderDefinition(provider)).toBe(true);
    expect(isProviderDefinition({ tools: [] })).toBe(false);
    const manifest = {
      protocolVersion: 1,
      namespace: "github",
      title: "GitHub",
      tools: [descriptor],
    };
    expect(() => assertProviderManifest(manifest)).not.toThrow();
    expect(() => assertProviderManifest({ ...manifest, tools: [descriptor, descriptor] })).toThrow(
      /duplicate/
    );
    expect(() => assertProviderManifest({ ...manifest, namespace: "gitlab" })).toThrow(
      /belongs to/
    );
  });
});

describe("wire", () => {
  it("encodes routes", () => {
    expect(toolCallPath("google/drive", "files.list")).toBe("/tools/google%2Fdrive/files.list");
    expect(toolListPath(SEARCH_PATH, { q: "send mail", limit: 5 })).toBe(
      "/tools/search?q=send%20mail&limit=5"
    );
  });

  it("parses call bodies", () => {
    expect(
      parseToolCallRequest({ args: {}, profile: "work", options: { model: "x" }, stream: true })
    ).toEqual({
      args: {},
      profile: "work",
      options: { model: "x" },
      stream: true,
    });
    expect(() => parseToolCallRequest({ args: [] })).toThrow(ProtocolValidationError);
    expect(() => parseToolCallRequest({ args: {}, profile: 3 })).toThrow(/profile/);
    expect(() => assertCallOptions({ baseUrl: "http://x" })).toThrow(/transport configuration/);
  });

  it("recognizes result envelopes", () => {
    expect(isToolResult(toolResult(1, { requestId: "r", durationMs: 2 }))).toBe(true);
    expect(isToolResult({ error: "x" })).toBe(false);
    expect(unwrapToolResult(toolResult({ data: 1 }, { requestId: "r", durationMs: 0 }))).toEqual({
      data: 1,
    });
    const own = { data: [1], total: 1 };
    expect(unwrapToolResult(own)).toBe(own);
  });
});

describe("errors", () => {
  it("maps every code to a status", () => {
    for (const code of TOOL_ERROR_CODES)
      expect(statusForErrorCode(code)).toBeGreaterThanOrEqual(400);
    expect(errorCodeForStatus(404, "upstream")).toBe("not_found");
    expect(errorCodeForStatus(500, "upstream")).toBe("upstream_error");
    expect(errorCodeForStatus(500)).toBe("internal");
    expect(isRetryableError({ code: "rate_limited" })).toBe(true);
    expect(upstreamToolError(404, "missing")).toEqual({
      code: "not_found",
      message: "missing",
      status: 404,
      upstream: { status: 404 },
    });
    expect(upstreamToolError(500, "boom")).toMatchObject({ code: "upstream_error", status: 502 });
    expect(isToolErrorResponse({ error: upstreamToolError(429, "slow") })).toBe(true);
    expect(isToolErrorResponse({ error: "x" })).toBe(false);
  });
});

describe("contract descriptors and discovery queries", () => {
  it("derives a one-line summary from the description", () => {
    expect(summarize("Read one key.  Returns\n{ value }.")).toBe("Read one key.");
    expect(summarize("Run tools.github")).toBe("Run tools.github");
    const [tool] = contractDescriptors("kv", [
      { operation: "get", description: "Read one key. More.", effect: "observation", inputSchema: {} },
    ]);
    expect(tool).toMatchObject({ namespace: "kv", operation: "get", summary: "Read one key." });
    assertToolDescriptor(tool);
  });

  it("parses discovery queries", () => {
    expect(parseToolListQuery({ namespace: "github", limit: "20", cursor: "c", q: "repo" })).toEqual({
      namespace: "github",
      limit: 20,
      cursor: "c",
      q: "repo",
    });
    for (const limit of ["0", "1.5", "1001", "x"]) {
      expect(() => parseToolListQuery({ limit })).toThrow(ProtocolValidationError);
    }
  });
});

describe("call helpers", () => {
  it("validates one-off credentials", () => {
    const credential = { type: "api_key", value: "v", name: "X-Key" };
    expect(parseToolCallRequest({ args: {}, credential }).credential).toEqual(credential);
    expect(() => parseToolCallRequest({ args: {}, credential: { type: "bearer_token" } })).toThrow(
      ProtocolValidationError,
    );
    const fields = { type: "fields", fields: { username: "u", password: "p" }, hostParams: { site: "acme" } };
    expect(parseToolCallRequest({ args: {}, credential: fields }).credential).toEqual(fields);
    for (const credential of [
      { type: "fields", fields: {} },
      { type: "fields", fields: { username: 1 } },
      { type: "bearer_token", token: "t", hostParams: { site: "" } },
    ]) {
      expect(() => parseToolCallRequest({ args: {}, credential })).toThrow(ProtocolValidationError);
    }
  });

  it("merges call options over profile options", async () => {
    const { mergeCallOptions } = await import("../src/index.js");
    expect(mergeCallOptions({ a: 1, b: 1 }, { b: 2 })).toEqual({ a: 1, b: 2 });
    expect(() => mergeCallOptions({}, { hostParams: {} })).toThrow(ProtocolValidationError);
  });

  it("carries errors and parses Retry-After", async () => {
    const { carriedToolError, parseRetryAfter, ToolCallError } = await import("../src/index.js");
    const error = upstreamToolError(404, "missing");
    expect(carriedToolError(new ToolCallError(error))).toBe(error);
    expect(parseRetryAfter("1.5")).toBe(1500);
    expect(parseRetryAfter(new Date(5000).toUTCString(), 1000)).toBe(4000);
    expect(parseRetryAfter("soon")).toBeUndefined();
  });
});
