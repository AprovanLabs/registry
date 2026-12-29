import { readFileSync } from "node:fs";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import {
  defaultGroups,
  renderProviderDocs,
  validateUnit,
  validationContext,
  type DocsContentFile,
  type DocsOverridesFile,
  type UnitKind,
  type WorkList,
} from "@utdk/docs";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { fixtureContent, fixtureManifest } from "../fixtures/docs.js";
import { parseAgentOutput, type DocsAgent } from "./agent.js";
import { checkDocs, listDocProviders, updateDocs } from "./pipeline.js";
import type { ProviderManifest } from "@utdk/protocol";

type Input = { units: Array<{ id: string; kind: UnitKind; previousErrors?: string[] }> };

let root: string;
let manifest: ProviderManifest;
const at = (...parts: string[]) => path.join(root, ...parts);
const readJson = async <T>(file: string) => JSON.parse(await readFile(file, "utf8")) as T;
const writeManifest = () =>
  writeFile(at("utdk", "acme", "manifest.json"), JSON.stringify(manifest));
const base = () => ({
  provider: "acme",
  outputRoot: at("utdk"),
  workRoot: at("work"),
  model: "test-model",
});

function fakeAgent(seen: string[] = []): DocsAgent {
  return async (job) => {
    const input = JSON.parse(readFileSync(job.inputFile, "utf8")) as Input;
    seen.push(...input.units.map((unit) => unit.id));
    expect(job.prompt).toContain("UTDK documentation writer");
    return Object.fromEntries(
      input.units.map((unit) => [unit.id, fixtureContent(unit.id, unit.kind)])
    );
  };
}

beforeEach(async () => {
  delete process.env.UTDK_DOCS_AGENT;
  root = await mkdtemp(path.join(tmpdir(), "docs-pipeline-"));
  await mkdir(at("utdk", "acme"), { recursive: true });
  manifest = fixtureManifest();
  await writeManifest();
});
afterEach(() => rm(root, { recursive: true, force: true }));

describe("updateDocs", () => {
  it("generates every unit, then makes no agent calls on an unchanged rerun", async () => {
    const first = await updateDocs({ ...base(), runner: fakeAgent() });
    expect(first.failed).toEqual({});
    expect(first.generated).toBe(9);
    expect(first.agentCalls).toBeGreaterThan(0);
    expect((await checkDocs("acme", at("utdk"))).errors).toEqual([]);

    const second = await updateDocs({ ...base(), runner: fakeAgent() });
    expect(second).toMatchObject({ generated: 0, pending: 0, agentCalls: 0, unchanged: 9 });
  });

  it("regenerates only the units that depend on a changed operation", async () => {
    await updateDocs({ ...base(), runner: fakeAgent() });
    manifest.tools[2]!.summary = "Create a new widget";
    await writeManifest();
    const seen: string[] = [];
    const report = await updateDocs({ ...base(), runner: fakeAgent(seen) });
    expect(seen).toEqual(["operations/createWidget"]);
    expect(report.generated).toBe(1);

    manifest.tools[0]!.summary = "List every widget";
    await writeManifest();
    seen.length = 0;
    await updateDocs({ ...base(), runner: fakeAgent(seen) });
    expect(seen.sort()).toEqual(["guides", "operations/listWidgets", "quickstart"]);
  });

  it("regenerates when the model changes and splits work into batches", async () => {
    await updateDocs({ ...base(), runner: fakeAgent() });
    const report = await updateDocs({
      ...base(),
      model: "other-model",
      interactive: true,
      batchUnits: 10,
    });
    expect(report.pending).toBe(9);
    const list = await readJson<WorkList>(report.workList!);
    expect(list.batches.length).toBeGreaterThan(2);
    expect(list.batches[0]!.units[0]!.reason).toBe("inputs changed");
  });

  it("runs a configured CLI agent command", async () => {
    const script = at("agent.mjs");
    const answers = Object.fromEntries(
      ["overview", "quickstart", "authentication", "guides", "concepts", "groups"].map((id) => [
        id,
        fixtureContent(id, id as UnitKind),
      ])
    );
    for (const tool of manifest.tools) {
      const id = `operations/${tool.operation}`;
      answers[id] = fixtureContent(id, "operation");
    }
    await writeFile(at("answers.json"), JSON.stringify(answers));
    await writeFile(
      script,
      `import { readFileSync, writeFileSync } from "node:fs";
const [input, output, model] = process.argv.slice(2);
if (model !== "test-model") process.exit(3);
const all = JSON.parse(readFileSync(${JSON.stringify(at("answers.json"))}, "utf8"));
const units = Object.fromEntries(JSON.parse(readFileSync(input, "utf8")).units.map((u) => [u.id, all[u.id]]));
writeFileSync(output, JSON.stringify({ units }));`
    );
    const report = await updateDocs({
      ...base(),
      agent: `node ${script} {inputFile} {outputFile} {model}`,
    });
    expect(report.failed).toEqual({});
    expect(report.generated).toBe(9);
  });

  it("retries invalid agent output and reports what still fails", async () => {
    let calls = 0;
    const runner: DocsAgent = async (job) => {
      calls += 1;
      const input = JSON.parse(readFileSync(job.inputFile, "utf8")) as Input;
      if (calls > 1) expect(input.units[0]!.previousErrors?.length).toBeGreaterThan(0);
      return Object.fromEntries(
        input.units.map((unit) => [
          unit.id,
          unit.id === "operations/getWidget"
            ? { summary: "Fetch one widget.", example: { args: {}, read: ["id"] } }
            : fixtureContent(unit.id, unit.kind),
        ])
      );
    };
    const report = await updateDocs({ ...base(), runner, batchUnits: 100 });
    expect(report.agentCalls).toBe(2);
    expect(Object.keys(report.failed)).toEqual(["operations/getWidget"]);
    expect(report.remaining).toBe(1);
  });

  it("accepts answers written by an interactive agent and keeps invalid drafts", async () => {
    const planned = await updateDocs({ ...base(), interactive: true });
    const dir = path.dirname(planned.workList!);
    const list = await readJson<WorkList>(planned.workList!);
    for (const batch of list.batches) {
      const units = Object.fromEntries(
        batch.units.map((unit) => [unit.id, fixtureContent(unit.id, unit.kind)])
      );
      if (units["operations/getWidget"])
        units["operations/getWidget"] = {
          summary: "Fetch one widget.",
          example: { args: {}, read: ["id"] },
        };
      await writeFile(path.join(dir, batch.output), JSON.stringify({ units }));
    }
    const applied = await updateDocs({ ...base(), interactive: true });
    expect(applied.generated).toBe(8);
    expect(applied.remaining).toBe(1);
    const next = await readJson<WorkList>(applied.workList!);
    const output = path.join(dir, next.batches[0]!.output);
    expect(
      (await readJson<{ units: Record<string, unknown> }>(output)).units["operations/getWidget"]
    ).toBeDefined();
    await writeFile(
      output,
      JSON.stringify({
        units: { "operations/getWidget": fixtureContent("operations/getWidget", "operation") },
      })
    );
    const done = await updateDocs({ ...base(), interactive: true });
    expect(done).toMatchObject({ generated: 1, remaining: 0, agentCalls: 0 });
  });

  it("keeps overrides across regeneration", async () => {
    await updateDocs({ ...base(), runner: fakeAgent() });
    const file = at("utdk", "acme", "docs", "overrides.json");
    const overrides: DocsOverridesFile = {
      units: { "operations/getWidget": { summary: "Hand-written widget summary." } },
    };
    await writeFile(file, JSON.stringify(overrides));
    const report = await updateDocs({ ...base(), runner: fakeAgent(), force: true });
    expect(report.generated).toBe(9);
    expect(await readJson(file)).toEqual(overrides);
    const content = await readJson<DocsContentFile>(at("utdk", "acme", "docs", "content.json"));
    const docs = renderProviderDocs(manifest, content, overrides);
    expect(docs.pages.find((page) => page.path === "reference/widgets.md")!.markdown).toContain(
      "Hand-written widget summary."
    );
  });

  it("drops removed operations from stored content", async () => {
    await updateDocs({ ...base(), runner: fakeAgent() });
    manifest.tools.pop();
    await writeManifest();
    const runner: DocsAgent = async (job) => {
      const answers = await fakeAgent()(job);
      if (answers.groups) {
        answers.groups = {
          groups: [
            {
              id: "widgets",
              title: "Widgets",
              summary: "Manage widgets.",
              operations: ["listWidgets", "getWidget"],
            },
          ],
        };
      }
      return answers;
    };
    await updateDocs({ ...base(), runner });
    const content = await readJson<DocsContentFile>(at("utdk", "acme", "docs", "content.json"));
    expect(content.units["operations/createWidget"]).toBeUndefined();
    expect((await checkDocs("acme", at("utdk"))).errors).toEqual([]);
  });
});

describe("validation", () => {
  const context = validationContext(fixtureManifest());
  const op = (args: Record<string, unknown>, summary = "List the widgets in the catalog.") =>
    validateUnit(context, "operations/listWidgets", {
      summary,
      example: { args, read: ["data[0].id"] },
    });

  it("type-checks examples against the input schema", () => {
    expect(op({ limit: 3 })).toEqual([]);
    expect(op({ limit: "3" })[0]).toContain("expected integer");
    expect(op({ state: "pending" })[0]).toContain("is not one of");
    expect(op({ color: "red" })[0]).toContain("unknown property");
  });

  it("rejects placeholders, unknown operations, and missing sections", () => {
    expect(op({}, "Lorem ipsum dolor sit amet")[0]).toContain("placeholder");
    expect(op({}, "Calls tools.acme.missingWidget for you.")[0]).toContain("unknown operation");
    const quickstart = {
      ...fixtureContent("quickstart", "quickstart"),
      call: { operation: "nope", args: {} },
    };
    expect(validateUnit(context, "quickstart", quickstart)[0]).toContain(
      'unknown operation "nope"'
    );
    expect(
      validateUnit(context, "concepts", { pagination: "Offset based paging for lists." })
    ).not.toEqual([]);
    expect(
      validateUnit(context, "groups", {
        groups: [
          { id: "w", title: "Widgets", summary: "Widget operations.", operations: ["listWidgets"] },
        ],
      })[0]
    ).toContain("unassigned");
  });

  it("checks result fields against the output schema", () => {
    const reading = (read?: string[]) =>
      validateUnit(context, "operations/getWidget", {
        summary: "Fetch one widget.",
        example: { args: { id: "wdg_1" }, ...(read ? { read } : {}) },
      });
    expect(reading(["name"])).toEqual([]);
    expect(reading()[0]).toContain("show how to read a result field");
    expect(reading(["data.name"])[0]).toContain("resolve to the operation result itself");
    expect(reading(["name()"])[0]).toContain("invalid field path");
  });

  it("requires guide steps to build on earlier results", () => {
    const guideCheck = (edit: (steps: Array<Record<string, any>>) => void) => {
      const content = fixtureContent("guides", "guides") as {
        guides: Array<{ steps: Array<Record<string, any>> }>;
      };
      edit(content.guides[0]!.steps);
      return validateUnit(context, "guides", content).join("\n");
    };
    expect(guideCheck(() => undefined)).toBe("");
    expect(
      guideCheck((steps) => Object.assign(steps[1]!.call, { args: { id: "wdg_1" }, bind: {} }))
    ).toContain("a later step must use a result from an earlier step");
    expect(guideCheck((steps) => (steps[1]!.call.bind = { id: "page.items[0].id" }))).toContain(
      "is not on the result"
    );
    expect(guideCheck((steps) => (steps[1]!.call.bind = { id: "other.id" }))).toContain(
      "is not an input or an earlier result"
    );
    expect(guideCheck((steps) => (steps[1]!.call.args = { id: "wdg_1" }))).toContain(
      "also given in args"
    );
    expect(guideCheck((steps) => delete steps[1]!.show)).toContain("final result widget");
  });

  it("extracts agent answers from wrapped output", () => {
    expect(parseAgentOutput('Here you go:\n```json\n{"units":{"a":{}}}\n```')).toEqual({ a: {} });
    expect(parseAgentOutput(JSON.stringify({ result: '{"units":{"a":{}}}' }))).toEqual({ a: {} });
    expect(() => parseAgentOutput("nothing")).toThrow();
  });
});

describe("rendering", () => {
  it("renders a manifest-only reference deterministically", () => {
    const docs = renderProviderDocs(fixtureManifest());
    expect(docs).toEqual(renderProviderDocs(fixtureManifest()));
    expect(docs.navigation.generated).toBe(false);
    expect(docs.navigation.sections.map((section) => section.title)).toEqual([
      "Overview",
      "Quickstart",
      "Authentication",
      "Concepts",
      "Reference",
    ]);
    const reference = docs.pages.find((page) => page.path.startsWith("reference/"))!.markdown;
    expect(reference).toContain("tools.acme.getWidget(args: { id: string }): Promise<object>");
    expect(reference).not.toMatch(/someOperation|@utdk\/acme/);
  });

  it("describes multi-field credentials, required host parameters, and contracts", () => {
    const provider: ProviderManifest = {
      ...fixtureManifest(),
      baseUrl: "https://{site}.acme.dev",
      auth: {
        kind: "basic",
        fields: ["username", "password"].map((id) => ({
          id,
          label: id,
          in: "header" as const,
          name: "Authorization",
          prefix: "Basic ",
        })),
        hostParams: ["site"],
        requiredHostParams: ["site"],
      },
    };
    const docs = renderProviderDocs(provider, undefined, undefined, {
      contracts: [{ id: "vcs", label: "Git hosting" }],
    });
    const page = (name: string) => docs.pages.find((doc) => doc.path === name)!.markdown;
    const quickstart = page("quickstart.md");
    expect(quickstart).toContain('type: "fields"');
    expect(quickstart).toContain("password: process.env.ACME_PASSWORD!");
    expect(quickstart).toContain("hostParams: { site: process.env.ACME_SITE! }");
    expect(quickstart).toContain("`site`: required");
    expect(quickstart).toContain("createRegistryClient");
    expect(page("overview.md")).toContain("Git hosting (`tools.vcs`)");
  });

  it("groups operations by resource", () => {
    const tool = fixtureManifest().tools[0]!;
    const names = [
      "listCustomers",
      "getCustomer",
      "createCustomer",
      "listInvoices",
      "getInvoice",
      "deleteInvoice",
      "listEvents",
      "getEvent",
      "createEvent",
    ];
    const groups = defaultGroups(
      "acme",
      names.map((operation) => ({ ...tool, operation }))
    );
    expect(groups.map((group) => group.id)).toEqual(["customers", "events", "invoices"]);
  });
});

describe("catalog", () => {
  it("has valid, current documentation for every provider", async () => {
    const providers = await listDocProviders();
    expect(providers).toContain("google/docs");
    for (const provider of providers) {
      const report = await checkDocs(provider);
      expect({ provider, errors: report.errors, stale: report.stale }).toEqual({
        provider,
        errors: [],
        stale: 0,
      });
    }
  });
});
