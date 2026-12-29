import { buildProviderAliasMap, nestedToolsPaths } from "@utdk/protocol";
import { describe, expect, it } from "vitest";
import {
  loadCatalog,
  loadProvider,
  REPORT_PATH,
  unregisteredProviders,
  type GeneratedProvider,
} from "../src/catalog.js";
import { hostProblem, recordTransport, runConformance } from "../src/conformance.js";
import { declaredVars, redactor, resolveCredential } from "../src/env.js";
import { Gateway } from "../src/gateway.js";
import { judge, planProblems, runChecks } from "../src/live.js";
import { PLANS, planFor } from "../src/matrix.js";
import { reachabilityProblems } from "../src/reachability.js";
import { mergeReport, readReport } from "../src/report.js";
import { responseProblems } from "../src/schema.js";

const catalog = await loadCatalog();
const byId = new Map(catalog.map((p) => [p.id, p]));

describe("verification plans", () => {
  it("declares live checks or a skip reason for every provider", () => {
    const missing = catalog.filter((p) => p.kind !== "suite" && !planFor(p.id)).map((p) => p.id);
    expect(missing).toEqual([]);
    expect(new Set(PLANS.map((p) => p.id)).size).toBe(PLANS.length);
  });

  it("keeps every live check read-only and pointed at a real operation", () => {
    for (const plan of PLANS) {
      const provider = byId.get(plan.id);
      expect(provider, plan.id).toBeDefined();
      expect(planProblems(plan, provider!), plan.id).toEqual([]);
    }
    expect(reachabilityProblems(catalog)).toEqual([]);
  });

  it("refuses checks that change state", async () => {
    const github = await loadProvider("github");
    const problems = planProblems(
      { id: "github", credential: { kind: "none" }, checks: [{ op: "issues.create", args: {} }] },
      github
    );
    expect(problems.join()).toContain("without readsWithPost");
  });

  it("builds credentials the provider's auth description accepts", async () => {
    const env = Object.fromEntries(declaredVars().map((name) => [name, "fixture-value"]));
    env["STRIPE_SECRET_KEY"] = "sk_test_fixture";
    env["POSTHOG_HOST"] = "https://eu.posthog.com";
    env["SALESFORCE_INSTANCE_URL"] = "https://acme.my.salesforce.com";
    env["TELEGRAM_CHAT_ID"] = "1";
    const transport = recordTransport();
    const failures: string[] = [];
    try {
      for (const plan of PLANS) {
        const provider = byId.get(plan.id)!;
        if (!plan.checks?.length || provider.kind !== "generated") continue;
        const source =
          plan.credential.kind === "refresh"
            ? {
                ...plan,
                credential: { kind: "secret" as const, env: plan.credential.refreshToken },
              }
            : plan;
        const gateway = await Gateway.start();
        try {
          if (source.credential.kind !== "none") {
            const credential = await resolveCredential(source, env, provider.manifest.auth);
            const options = plan.options?.(env);
            await gateway.connect(
              plan.id,
              credential,
              options && Object.keys(options).length ? options : undefined
            );
          }
          transport.sent.length = 0;
          const results = await runChecks(provider, plan.checks, env, (op, args) =>
            gateway.call(plan.id, op, args)
          );
          const ran = results.filter((r) => r.status !== "skipped");
          if (transport.sent.length !== ran.length)
            failures.push(
              `${plan.id}: ${ran
                .filter((r) => !r.schemaChecked && r.status === "failed")
                .map((r) => `${r.id} ${r.detail}`)
                .join(", ")}`
            );
        } catch (err) {
          failures.push(`${plan.id}: ${(err as Error).message}`);
        } finally {
          await gateway.close();
        }
      }
    } finally {
      transport.restore();
    }
    expect(failures).toEqual([]);
  }, 120_000);

  it("refuses live Stripe keys and redacts secrets", async () => {
    await expect(
      resolveCredential(planFor("stripe")!, { STRIPE_SECRET_KEY: "sk_live_x" }, undefined)
    ).rejects.toThrow(/test credential/u);
    expect(redactor(["s3cr/et"])("token s3cr/et and s3cr%2Fet")).toBe(
      "token [redacted] and [redacted]"
    );
  });
});

describe("live checks", () => {
  it("chains fixtures and skips checks whose fixture is absent", async () => {
    const openai = await loadProvider("openai");
    const calls: Array<[string, unknown]> = [];
    const checks = [
      { op: "listModels" },
      {
        op: "retrieveModel",
        after: "listModels",
        args: ({ results }: any) =>
          results.get("listModels")?.data?.[0]
            ? { model: results.get("listModels").data[0].id }
            : undefined,
      },
      { op: "retrieveFile", after: "listModels", args: () => undefined },
    ];
    const results = await runChecks(openai, checks, {}, async (op, args) => {
      calls.push([op, args]);
      const model = { id: "m", created: 1, object: "model", owned_by: "x" };
      return { ok: true, data: op === "listModels" ? { object: "list", data: [model] } : model };
    });
    expect(results.map((r) => r.status)).toEqual(["passed", "passed", "skipped"]);
    expect(calls[1]).toEqual(["retrieveModel", { model: "m" }]);
  });

  it("fails responses that break their output schema without echoing data", () => {
    const tool = {
      namespace: "p",
      operation: "o",
      summary: "o",
      effect: "observation" as const,
      inputSchema: { type: "object" },
      outputSchema: { type: "object", required: ["id"], properties: { id: { type: "string" } } },
    };
    const verdict = judge(tool, { op: "o" }, { ok: true, data: { id: 12345 } });
    expect(verdict.status).toBe("failed");
    expect(verdict.detail).not.toContain("12345");
    expect(responseProblems({ oneOf: [{ type: "string" }, { type: "null" }] }, null)).toEqual([]);
    expect(
      judge(tool, { op: "o" }, { ok: true, data: { ok: false, error: "invalid_auth" } }).detail
    ).toContain("invalid_auth");
  });
});

describe("conformance", () => {
  it("passes a sample of generated providers and adapters", async () => {
    const sample = ["petstore", "telegram", "jira", "openrouteservice", "deepgram", "s3", "stripe"];
    const results = await runConformance(sample.map((id) => byId.get(id)!));
    for (const [id, result] of results) {
      expect(result.problems, id).toEqual([]);
      expect(Object.entries(result.failures).slice(0, 3), id).toEqual([]);
    }
  }, 120_000);

  it("reports an operation the gateway cannot run", async () => {
    const petstore = byId.get("petstore") as GeneratedProvider;
    const broken = {
      ...petstore,
      operations: new Map(
        [...petstore.operations].map(([op, meta]) => [op, { ...meta, pathParameterKeys: [] }])
      ),
    };
    const result = (await runConformance([broken])).get("petstore")!;
    expect(Object.keys(result.failures).length).toBeGreaterThan(0);
  });

  it("gives every standalone nested provider its nested tools path", () => {
    const ids = catalog.filter((p) => p.kind !== "suite").map((p) => p.id);
    // Adapter modules inside another provider are called through their contract.
    const standalone = ids.filter(
      (id) => !ids.some((other) => id.startsWith(`${other}/`) && byId.get(id)!.kind === "adapter")
    );
    const bound = new Set(nestedToolsPaths(buildProviderAliasMap(standalone)).values());
    expect(standalone.filter((id) => id.includes("/") && !bound.has(id))).toEqual([]);
  });

  it("rejects placeholder hosts", () => {
    expect(hostProblem(new URL("https://example.com/x"))).toBeDefined();
    expect(hostProblem(new URL("https://api.github.com/x"))).toBeUndefined();
  });
});

describe("credential placement through the gateway", () => {
  it.each([
    [{ type: "bearer_token" as const, token: "lin_api_fixture" }, "lin_api_fixture"],
    [{ type: "api_key" as const, value: "lin_api_fixture" }, "lin_api_fixture"],
    [{ type: "bearer_token" as const, token: "lin_oauth_fixture" }, "Bearer lin_oauth_fixture"],
  ])("sends Linear credentials as Linear documents them (%#)", async (credential, expected) => {
    const transport = recordTransport();
    const gateway = await Gateway.start();
    try {
      await gateway.connect("linear", credential);
      await gateway.call("linear", "executeGraphQl", { query: "query { viewer { id } }" });
      expect(transport.sent[0]!.headers.get("authorization")).toBe(expected);
    } finally {
      await gateway.close();
      transport.restore();
    }
  });

  it("applies a credential's Datadog site to operation hosts", async () => {
    const transport = recordTransport();
    const gateway = await Gateway.start();
    try {
      await gateway.connect("datadog", {
        type: "fields",
        fields: { ddApiKey: "fixture", ddApplicationKey: "fixture" },
        hostParams: { site: "datadoghq.eu" },
      });
      await gateway.call("datadog", "submitLog", { body: [{ message: "hi" }] });
      expect(transport.sent[0]!.url.host).toBe("http-intake.logs.datadoghq.eu");
    } finally {
      await gateway.close();
      transport.restore();
    }
  });
});

describe("verification.json", () => {
  const report = readReport(REPORT_PATH);

  it("records a reachable host for every generated provider", () => {
    const hint = "run pnpm --filter @utdk/e2e test:reachability <provider> --write";
    const missing = catalog
      .filter(
        (p) =>
          p.kind === "generated" && report!.providers[p.id]?.reachability.status !== "reachable"
      )
      .map((p) => p.id);
    expect(missing, hint).toEqual([]);
  });

  it("gives keyless APIs live checks that need no credential", () => {
    for (const provider of catalog) {
      if (provider.kind !== "generated" || provider.manifest.auth?.kind !== "none") continue;
      const plan = planFor(provider.id);
      expect(plan?.credential.kind, provider.id).toBe("none");
      expect(plan?.checks?.length ?? 0, provider.id).toBeGreaterThanOrEqual(5);
    }
  });

  it("records a status for every provider and operation", () => {
    expect(report?.version).toBe(1);
    const hint = "refresh with pnpm --filter @utdk/e2e verify --write";
    expect(Object.keys(report!.providers), hint).toEqual(catalog.map((p) => p.id));
    for (const provider of catalog) {
      const entry = report!.providers[provider.id]!;
      expect(Object.keys(entry.operations), `${provider.id}: ${hint}`).toEqual(
        provider.tools.map((t) => t.operation)
      );
      expect(entry.reachability.checkedAt, provider.id).toBeDefined();
    }
    expect(Object.keys(report!.unregistered)).toEqual(unregisteredProviders());
  });

  it("records contract conformance for available implementations", () => {
    expect(Object.keys(report!.contracts.results).length).toBeGreaterThan(5);
  });

  it("carries failures into the merged report", () => {
    const petstore = byId.get("petstore")!;
    const merged = mergeReport([petstore], report, {
      at: "now",
      conformance: new Map([
        [
          "petstore",
          {
            operations: petstore.tools.map((t) => t.operation),
            failures: { addPet: ["x"] },
            problems: [],
          },
        ],
      ]),
    });
    expect(merged.providers["petstore"]!.status).toBe("failed");
    expect(merged.providers["petstore"]!.operations["addPet"]).toBe("failed");
  });
});
