import type { JsonSchema } from "@utdk/protocol";
import { createRegistryClient } from "@utdk/remote";
import { describe, expect, it } from "vitest";
import { getApis } from "@/lib/apis";
import {
  createAccountApi,
  credentialBody,
  orphanedDefault,
  profileBody,
  safeReturn,
} from "@/lib/account";
import {
  CREDENTIAL_FREE_ALLOWLIST,
  PUBLIC_EXAMPLES,
  type CredentialFreeRoute,
} from "@/lib/credential-free";
import { buildSecret, credentialPlan } from "@/lib/credential-form";
import { errorHeadline, legacyToolError, toToolError } from "@/lib/errors";
import { getConnectionIndex, getToolFeed } from "@/lib/flow-data";
import type { Connection, TryTool } from "@/lib/flows";
import { gatewayClientOptions } from "@/lib/gateway-session";
import { aliasMap, compileScript, credentialNeeds, EXAMPLES } from "@/lib/playground";
import { callCode, fromDraft, parseArgs, schemaFields, toDraft } from "@/lib/schema-form";
import { runTool } from "@/lib/try-it";
import { summarizeVerification } from "@/lib/verification";
import { verificationReport } from "@/lib/verification-report";

const connection = (auth: Connection["auth"], extra: Partial<Connection> = {}): Connection => ({
  id: "acme",
  page: "acme",
  alias: "acme",
  name: "Acme",
  summary: "",
  icon: null,
  auth,
  baseUrl: null,
  hostDefaults: {},
  legacyAuth: {
    methods: ["bearer_token", "api_key"],
    declared: false,
    apiKeyHeader: null,
    oauth: null,
  },
  hint: null,
  tryable: true,
  chat: false,
  ...extra,
});
const field = (id: string, name: string, prefix?: string) => ({
  id,
  label: id,
  in: "header" as const,
  name,
  ...(prefix ? { prefix } : {}),
});
const basic = connection({
  kind: "basic",
  fields: [
    field("username", "Authorization", "Basic "),
    field("password", "Authorization", "Basic "),
  ],
  hostParams: ["site"],
  requiredHostParams: ["site"],
});
const input = { values: { username: "me", password: "pw" }, host: { site: "acme-co" } };

describe("schema form", () => {
  const schema: JsonSchema = {
    type: "object",
    required: ["id"],
    properties: {
      mode: { anyOf: [{ type: "string", enum: ["a", "b"] }, { type: "null" }] },
      id: { type: "string" },
      count: { type: "integer" },
      on: { type: "boolean" },
      tags: { type: "array", items: { type: "string" } },
      ids: { type: "array", items: { type: "number" } },
      data: {
        allOf: [{ type: "object", required: ["name"], properties: { name: { type: "string" } } }],
      },
      blob: { type: "object" },
      text: { oneOf: [{ type: "string" }, { type: "array", items: { type: "object" } }] },
      free: {},
    },
  };
  const fields = schemaFields(schema);

  it("derives controls from the schema, required first", () => {
    expect(fields.map((f) => [f.name, f.kind])).toEqual([
      ["id", "string"],
      ["mode", "enum"],
      ["count", "integer"],
      ["on", "boolean"],
      ["tags", "list"],
      ["ids", "list"],
      ["data", "object"],
      ["blob", "json"],
      ["text", "text-or-json"],
      ["free", "any"],
    ]);
    expect(fields[1]!.nullable).toBe(true);
  });

  it("round-trips arguments, including values outside the form", () => {
    for (const args of [
      {
        id: "1",
        mode: "b",
        count: 0,
        on: false,
        tags: ["x", "y"],
        ids: [1, 2],
        data: { name: "n" },
        blob: { a: 1 },
        text: "hi",
        free: 3,
      },
      {
        id: "",
        mode: null,
        tags: ["a,b"],
        ids: [],
        data: {},
        text: [{ t: 1 }],
        free: "12",
        other: true,
      },
      { id: "1", text: '{"looks":"json"}', free: "plain" },
    ]) {
      expect(fromDraft(fields, toDraft(fields, args))).toEqual({ args, errors: {} });
    }
  });

  it("reports missing and malformed values", () => {
    const { errors } = fromDraft(fields, {
      values: { count: "1.5", blob: "{", data: { values: {}, extra: { z: 1 } } },
      extra: {},
    });
    expect(Object.keys(errors).sort()).toEqual(["blob", "count", "data.name", "id"]);
    expect(parseArgs("[]").ok).toBe(false);
  });

  it("keeps numbers and text apart in a mixed union", () => {
    const union = schemaFields({
      type: "object",
      properties: { view: { oneOf: [{ type: "integer" }, { type: "string", enum: ["my"] }] } },
    });
    expect(fromDraft(union, { values: { view: "7" }, extra: {} }).args).toEqual({ view: 7 });
    for (const view of [42, "42", "my"]) {
      expect(fromDraft(union, toDraft(union, { view })).args).toEqual({ view });
    }
  });

  it("keeps the prefilled type when a choice could be a boolean or text", () => {
    const flag = {
      oneOf: [{ type: "boolean" }, { type: "string", enum: ["true", "false"] }],
    };
    const form = schemaFields({
      type: "object",
      properties: { public: flag, inner: { type: "object", properties: { public: flag } } },
    });
    for (const value of [false, true, "false", "true"]) {
      const args = { public: value, inner: { public: value } };
      expect(fromDraft(form, toDraft(form, args))).toEqual({ args, errors: {} });
    }
    const edit = (start: unknown) => {
      const draft = toDraft(form, { public: start });
      return fromDraft(form, { ...draft, values: { public: "true" } }).args.public;
    };
    expect(edit(false)).toBe(true);
    expect(edit("false")).toBe("true");
  });

  it("writes call code", () => {
    expect(callCode("github", "repos.get", { owner: "o" }, "work")).toBe(
      'await tools.github.client("work").repos.get({ owner: "o" });'
    );
  });

  it("builds a form and keeps examples for every catalog operation", async () => {
    const { connections } = await getConnectionIndex();
    for (const c of connections.filter((c) => c.tryable)) {
      const feed = (await getToolFeed(c.id))!;
      expect(feed.tools.some((t) => t.operation === feed.defaultOperation)).toBe(true);
      for (const tool of feed.tools) {
        const f = schemaFields(tool.inputSchema);
        const { args, errors } = fromDraft(f, toDraft(f, tool.example ?? {}));
        if (tool.example) {
          expect(args, `${c.id}.${tool.operation}`).toMatchObject(tool.example);
          expect(errors, `${c.id}.${tool.operation}`).toEqual({});
        }
      }
    }
  });
});

describe("credentials", () => {
  it("stores declared fields and host params on a standalone server", () => {
    const plan = credentialPlan(basic, "standalone");
    expect(plan.fields).toHaveLength(2);
    expect(buildSecret("declared", plan, basic, "standalone", input)).toEqual({
      type: "fields",
      fields: { username: "me", password: "pw" },
      hostParams: { site: "acme-co" },
    });
    expect(() =>
      buildSecret("declared", plan, basic, "standalone", { ...input, host: {} })
    ).toThrow("Enter site.");
  });

  it("maps declared fields onto the types the hosted gateway accepts", () => {
    const hosted = (c: Connection, values: Record<string, string>) =>
      credentialBody(
        {
          provider: c.id,
          payload: buildSecret("declared", credentialPlan(c, "hosted"), c, "hosted", {
            values,
            host: {},
          }),
        },
        "hosted"
      ).payload;
    expect(hosted(basic, input.values)).toEqual({
      type: "api_key",
      headerName: "Authorization",
      value: `Basic ${btoa("me:pw")}`,
    });
    expect(credentialPlan(basic, "hosted").notice).toContain("site");
    const bot = connection({ kind: "api_key", fields: [field("k", "Authorization", "Bot ")] });
    expect(hosted(bot, { k: "s" })).toEqual({
      type: "api_key",
      headerName: "Authorization",
      value: "Bot s",
    });
    const key = { kind: "api_key" as const, fields: [field("k", "x-api-key")] };
    expect(hosted(connection(key), { k: "s" })).toEqual({
      type: "api_key",
      headerName: "x-api-key",
      value: "s",
    });
    expect(hosted(connection(key, { chat: true }), { k: "s" })).toEqual({
      type: "bearer_token",
      token: "s",
    });
    const two = credentialPlan(
      connection({ kind: "fields", fields: [field("a", "A"), field("b", "B")] }),
      "hosted"
    );
    expect(two.methods).not.toContain("declared");
    expect(two.notice).toBeTruthy();
    expect(() =>
      credentialBody({ provider: "x", payload: { type: "fields", fields: { a: "b" } } }, "hosted")
    ).toThrow();
  });

  it("offers at least one method for every connectable provider in both modes", async () => {
    for (const c of (await getConnectionIndex()).connections) {
      for (const mode of ["hosted", "standalone"] as const)
        expect(credentialPlan(c, mode).methods.length).toBeGreaterThan(0);
    }
  });
});

function gateway(mode: "hosted" | "standalone", reply: (url: string) => Response) {
  const seen: Array<{ url: string; init: RequestInit }> = [];
  const fetchImpl = (async (url: string, init: RequestInit) => {
    seen.push({ url, init });
    return reply(url);
  }) as unknown as typeof fetch;
  return {
    seen,
    client: createRegistryClient(
      gatewayClientOptions(mode, { baseUrl: "http://g", token: "t", tenant: "w", fetchImpl })
    ),
  };
}
const tool: TryTool = {
  operation: "get",
  summary: "Get",
  effect: "observation",
  inputSchema: { type: "object" },
};

describe("gateway modes", () => {
  const record = { id: "c1", provider: "acme", type: "bearer_token", createdAt: "" };

  it("reads both credential create responses", async () => {
    const body = { provider: "acme", payload: { type: "bearer_token" as const, token: "x" } };
    expect(
      await createAccountApi(
        gateway("hosted", () => Response.json(record)).client,
        "hosted"
      ).createCredential(body)
    ).toEqual(record);
    expect(
      await createAccountApi(
        gateway("standalone", () => Response.json({ credential: record })).client,
        "standalone"
      ).createCredential(body)
    ).toEqual(record);
  });

  it("sends the profile body each gateway expects", () => {
    const profile = {
      name: "w",
      targetKind: "interface" as const,
      targetId: "sql",
      provider: "postgres",
    };
    expect(profileBody(profile, "hosted")).toEqual(profile);
    expect(profileBody(profile, "standalone")).toEqual({
      name: "w",
      provider: "postgres",
      target: { kind: "interface", interface: "sql" },
    });
  });

  it("translates legacy hosted failures", async () => {
    const { client, seen } = gateway("hosted", () =>
      Response.json(
        { error: 'Request failed: 404 Not Found\n{"message":"Gone fishing"}' },
        { status: 500 }
      )
    );
    const outcome = await runTool({
      client,
      routes: new Map(),
      namespace: "acme",
      tool,
      args: {},
      options: { profile: "w" },
    });
    expect(outcome).toMatchObject({
      ok: false,
      error: { code: "not_found", status: 404, upstream: { status: 404 } },
    });
    if (!outcome.ok) expect(errorHeadline(outcome.error)).toBe("Gone fishing");
    const headers = [...new Headers(seen[0]!.init.headers).keys()];
    expect(headers.some((h) => /^x-.*-authorization$/u.test(h))).toBe(true);
    expect(headers.some((h) => /^x-.*-workspace$/u.test(h))).toBe(true);
    expect(JSON.parse(String(seen[0]!.init.body))).toEqual({ args: {}, profile: "w" });
    expect(legacyToolError(403, { error: "x", code: "credential_not_connected" }).code).toBe(
      "not_connected"
    );
    expect(legacyToolError(500, { error: "Missing required path parameter: owner" }).code).toBe(
      "invalid_argument"
    );
    expect(
      legacyToolError(500, { error: 'Operation "x" is not a function on provider "y"' }).code
    ).toBe("not_found");
    expect(legacyToolError(403, { error: "no", detail: "why" })).toMatchObject({
      code: "permission_denied",
      message: "no: why",
    });
    expect(legacyToolError(502, undefined).code).toBe("upstream_error");
  });

  it("keeps structured errors in hosted mode once the gateway adopts them", async () => {
    const error = { code: "conflict", message: "m", status: 409, requestId: "r" };
    const { client } = gateway("hosted", () => Response.json({ error }, { status: 409 }));
    expect(toToolError(await client.request("/x").catch((e) => e))).toEqual(error);
  });

  it("calls through the standalone client and falls back to public routes only without one", async () => {
    const { client, seen } = gateway("standalone", () =>
      Response.json({ data: { a: 1 }, meta: { requestId: "r1", durationMs: 5 } })
    );
    expect(await runTool({ client, routes: new Map(), namespace: "acme", tool, args: {} })).toEqual(
      { ok: true, data: { a: 1 }, requestId: "r1", durationMs: 5, via: "gateway" }
    );
    expect(new Headers(seen[0]!.init.headers).get("x-registry-tenant")).toBe("w");
    const route: CredentialFreeRoute = {
      provider: "acme",
      operation: "get",
      method: "GET",
      baseUrl: "https://acme.test",
      path: "/{id}",
      parameters: [{ name: "id", location: "path" }],
      bodyFields: [],
    };
    expect(
      await runTool({
        client: null,
        routes: new Map([["acme.get", route]]),
        namespace: "acme",
        tool,
        args: {},
      })
    ).toMatchObject({ ok: false, error: { code: "invalid_argument" } });
  });

  it("only follows same-site return paths and relinks orphaned defaults", () => {
    expect(safeReturn("/apis/x/try/?op=y")).toBe("/apis/x/try/?op=y");
    for (const bad of ["//evil.test", "https://evil.test", "/\\evil.test", null])
      expect(safeReturn(bad)).toBeNull();
    const orphan = {
      id: "p",
      name: "default",
      targetKind: "provider" as const,
      targetId: "acme",
      credentialId: "old",
    };
    expect(orphanedDefault([orphan], [], "acme")).toBe(orphan);
    expect(
      orphanedDefault([orphan], [{ ...record, id: "old", type: "bearer_token" }], "acme")
    ).toBeUndefined();
  });
});

describe("playground", () => {
  it("resolves aliases to canonical namespaces", async () => {
    const index = await getConnectionIndex();
    const aliases = aliasMap(index);
    expect(
      compileScript("await tools.googleDrive.list({});", aliases).dependencies[0]
    ).toMatchObject({ identifier: "googleDrive", provider: "google/drive" });
    expect(aliases.get("syntheticNew")).toBe("synthetic.new");
    expect(aliases.get("llm")).toBe("llm");
    expect(compileScript("await tools.unknown.call({});", aliases).dependencies[0]?.provider).toBe(
      "unknown"
    );
    for (const e of EXAMPLES) expect(compileScript(e.script, aliases).dependencies).toHaveLength(1);
  });

  it("accepts nested tools paths alongside flat aliases", async () => {
    const index = await getConnectionIndex();
    const aliases = aliasMap(index);
    const { alias } = index.connections.find((c) => c.id === "aws/dynamodb")!;
    expect(alias).toBe("aws.dynamodb");
    const code = callCode(alias, "listTables", {});
    expect(code).toBe("await tools.aws.dynamodb.listTables({});");
    const both = compileScript(`${code} await tools.awsDynamodb.listTables({});`, aliases);
    expect(both.dependencies.map((d) => d.provider)).toEqual(["aws/dynamodb"]);
    expect(both.paths).toEqual([["aws.dynamodb", "aws/dynamodb"]]);
    const compiled = compileScript(code, aliases);
    expect([...credentialNeeds(code, compiled, () => false)]).toEqual([
      ["aws/dynamodb", "aws.dynamodb"],
    ]);
    const isFree = (id: string, op: string) => `${id}:${op}` === "aws/dynamodb:listTables";
    expect(credentialNeeds(code, compiled, isFree).size).toBe(0);
    expect(() => compileScript("await tools.aws.nope.x({});", aliases)).toThrow();
    const keyvalue = index.interfaces.find((i) => i.id === "keyvalue")!;
    expect(keyvalue.providers.find((p) => p.id === "aws/dynamodb")?.options).toContain("tableName");
    for (const c of index.connections.filter((c) => c.alias.includes("."))) {
      expect(
        compileScript(callCode(c.alias, "op", {}, "work"), aliases).dependencies[0]?.provider
      ).toBe(c.id);
    }
  });

  it("opens try-it on a public example", async () => {
    for (const [id, e] of Object.entries(PUBLIC_EXAMPLES)) {
      expect(CREDENTIAL_FREE_ALLOWLIST.find((p) => p.provider === id)?.operations).toContain(
        e.operation
      );
      const feed = (await getToolFeed(id))!;
      expect(feed.defaultOperation).toBe(e.operation);
      expect(feed.tools.find((tool) => tool.operation === e.operation)?.example).toEqual(e.args);
    }
  });
});

describe("verification", () => {
  it("summarizes each recorded status", () => {
    const report = {
      version: 1,
      generatedAt: "2026-01-01T00:00:00Z",
      providers: {
        a: {
          status: "live-verified",
          conformance: { status: "passed", operations: 3, failed: 0 },
          reachability: {
            status: "reachable",
            host: "a.test",
            probes: [{ operation: "x", httpStatus: 401 }],
          },
          live: {
            status: "passed",
            checks: [
              { operation: "x", status: "passed" },
              { operation: "x", status: "passed" },
            ],
          },
        },
        b: {
          status: "failed",
          conformance: { status: "failed", operations: 3, failed: 0, problems: ["bad"] },
        },
      },
      unregistered: { c: "Empty." },
    };
    const a = summarizeVerification("a", report);
    expect(a.status).toBe("live-verified");
    expect(a.rows.map((r) => r.result)).toEqual([
      "3 operations passed",
      "Host reachable",
      "1 operation passed",
    ]);
    expect(summarizeVerification("b", report).rows[0]).toMatchObject({
      result: "Failed",
      tone: "bad",
      detail: "bad",
    });
    expect(summarizeVerification("c", report)).toMatchObject({
      status: "unchecked",
      rows: [{ detail: "Empty." }],
    });
    expect(summarizeVerification("a", null).status).toBe("unchecked");
  });

  it("shows the committed report on API cards", async () => {
    expect(verificationReport).not.toBeNull();
    const recorded = (await getApis()).filter((api) => verificationReport!.providers?.[api.id]);
    expect(recorded.length).toBeGreaterThan(0);
    for (const api of recorded)
      expect(api.status).toBe(verificationReport!.providers![api.id]!.status);
  });
});
