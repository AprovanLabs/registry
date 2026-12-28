import { spawn } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { builtinContractDescriptors, defaultCatalog } from "@aprovan/registry-server";
import { assertContractDescriptors } from "@utdk/protocol/conformance";
import { REPO_ROOT } from "./catalog.js";

export interface ContractResult {
  operations: string[];
  implementations: Record<
    string,
    { status: "passed" | "failed" | "host"; cases?: number; detail?: string }
  >;
}

interface VitestReport {
  testResults: Array<{
    assertionResults: Array<{
      ancestorTitles: string[];
      title: string;
      status: string;
      failureMessages: string[];
    }>;
  }>;
}

/** Runs registry-server's contract conformance suite, which drives every implementation through POST /tools. */
async function runSuite(): Promise<VitestReport> {
  const dir = mkdtempSync(join(tmpdir(), "utdk-contracts-"));
  const output = join(dir, "report.json");
  const require = createRequire(import.meta.url);
  const vitest = join(require.resolve("vitest/package.json"), "..", "vitest.mjs");
  try {
    await new Promise<void>((done, fail) => {
      const child = spawn(
        process.execPath,
        [
          vitest,
          "run",
          "tests/contract-conformance.test.ts",
          "--reporter=json",
          `--outputFile=${output}`,
        ],
        {
          cwd: join(REPO_ROOT, "packages", "registry-server"),
          stdio: ["ignore", "ignore", "ignore"],
        }
      );
      child.on("error", fail);
      child.on("exit", () => done());
    });
    return JSON.parse(readFileSync(output, "utf8")) as VitestReport;
  } catch (err) {
    throw new Error(`Contract conformance suite did not report: ${(err as Error).message}`);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

export async function runContracts(): Promise<{
  contracts: Record<string, ContractResult>;
  problems: string[];
}> {
  const report = await runSuite();
  const cases = report.testResults.flatMap((file) => file.assertionResults);
  const problems = cases
    .filter(
      (c) => !c.ancestorTitles.some((t) => t.startsWith("conformance: ")) && c.status !== "passed"
    )
    .map((c) => `${c.title}: ${(c.failureMessages[0] ?? c.status).split("\n")[0]}`);
  const contracts: Record<string, ContractResult> = {};
  for (const def of defaultCatalog().interfaces) {
    const tools = builtinContractDescriptors(def.id);
    assertContractDescriptors(tools);
    const entryResult: ContractResult = {
      operations: tools.map((t) => t.operation),
      implementations: {},
    };
    for (const entry of def.compat) {
      if (entry.host) {
        entryResult.implementations[entry.provider] = { status: "host" };
        continue;
      }
      const ran = cases.filter((c) =>
        c.ancestorTitles.includes(`conformance: ${def.id}/${entry.provider}`)
      );
      const failed = ran.filter((c) => c.status !== "passed");
      if (ran.length === 0)
        entryResult.implementations[entry.provider] = {
          status: "failed",
          detail: "no conformance cases ran",
        };
      else if (failed.length) {
        const message = (failed[0]!.failureMessages[0] ?? failed[0]!.status).split("\n")[0]!;
        entryResult.implementations[entry.provider] = {
          status: "failed",
          cases: ran.length,
          detail: `${failed[0]!.title}: ${message.slice(0, 200)}`,
        };
      } else entryResult.implementations[entry.provider] = { status: "passed", cases: ran.length };
    }
    contracts[def.id] = entryResult;
  }
  return { contracts, problems };
}
