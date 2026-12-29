/** Batch generation and refresh of the providers in the curated allowlist. */

import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import { cp, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { compileProvider } from "./compile.js";
import {
  allowlistProblems,
  assertGate,
  CATALOG_CATEGORIES,
  compiledProblems,
  documentProblems,
  QualityGateError,
} from "./gate.js";
import {
  generateRegistryTypes,
  prepareOpenApi,
  serializeManifest,
  serializeOpenApi,
  syncProviderDocs,
} from "./index.js";
import { loadOpenApiDocument } from "./openapi.js";
import { runShipPhase } from "./phases/ship.js";
import { loadProviderConfig } from "./provider-config.js";
import {
  DEFAULT_OUTPUT_ROOT,
  loadRegistryProviders,
  resolveProvider,
  resolveProviderOutputDir,
  resolveRepoPath,
  type RegistryProvider,
} from "./provider.js";
import { renderRootPackageJson } from "./render.js";
import { defaultRunner, runScorecard, type InfraRunner } from "./verification/scorecard.js";
import type { OpenAPIV3 } from "openapi-types";

const exec = promisify(execFile);

export type BatchMode = "generate" | "refresh";

export type BatchResult = {
  provider: string;
  status: "generated" | "unchanged" | "rejected";
  operations?: number;
  problems?: string[];
  docsRemaining?: number;
};

type Problems = Map<string, string[]>;

/** Steps with side effects outside the output tree. */
export type BatchHooks = {
  fetch(provider: RegistryProvider): Promise<OpenAPIV3.Document>;
  /** Checks freshly written providers. Returns problems by provider. */
  verify(providers: string[], outputRoot: string): Promise<Problems>;
  runner: InfraRunner;
};

export type BatchOptions = {
  mode: BatchMode;
  /** Providers to process. Defaults to every missing (generate) or shipped (refresh) entry. */
  providers?: string[];
  category?: string;
  outputRoot?: string;
  force?: boolean;
  hooks?: Partial<BatchHooks>;
  log?: (line: string) => void;
};

async function run(
  command: string,
  args: string[],
  cwd: string
): Promise<{ ok: boolean; output: string }> {
  try {
    const { stdout, stderr } = await exec(command, args, { cwd, maxBuffer: 64 * 1024 * 1024 });
    return { ok: true, output: stdout + stderr };
  } catch (error) {
    const {
      stdout = "",
      stderr = "",
      message,
    } = error as { stdout?: string; stderr?: string; message: string };
    return { ok: false, output: stdout + stderr || message };
  }
}

const buildClients = async (outputRoot: string) => {
  const built = await run("pnpm", ["run", "build"], outputRoot);
  if (!built.ok) throw new Error(`Building @utdk/clients failed:\n${built.output.slice(-2000)}`);
};

/** Runs the same offline conformance suite as CI, through the gateway and MCP. */
async function conformance(providers: string[], outputRoot: string): Promise<Problems> {
  if (path.resolve(outputRoot) !== DEFAULT_OUTPUT_ROOT)
    throw new Error("Conformance can only check providers generated into packages/utdk");
  await buildClients(outputRoot);
  const dir = await mkdtemp(path.join(tmpdir(), "utdk-gate-"));
  const report = path.join(dir, "report.json");
  try {
    const e2e = resolveRepoPath("packages", "utdk-e2e");
    const tsx = path.join(e2e, "node_modules", ".bin", "tsx");
    const result = await run(
      tsx,
      ["scripts/verify.ts", "conformance", ...providers, "--no-contracts", "--out", report],
      e2e
    );
    if (!existsSync(report))
      throw new Error(`Conformance did not run:\n${result.output.slice(-2000)}`);
    const { providers: checked } = JSON.parse(await readFile(report, "utf8")) as {
      providers: Record<
        string,
        { conformance: { problems?: string[]; failures?: Record<string, string[]> } }
      >;
    };
    const problems: Problems = new Map();
    for (const id of providers) {
      const entry = checked[id]?.conformance;
      const found = entry
        ? [
            ...(entry.problems ?? []),
            ...Object.entries(entry.failures ?? {}).map(
              ([op, list]) => `${op}: ${list.join("; ")}`
            ),
          ]
        : ["conformance did not cover this provider"];
      if (found.length) problems.set(id, found);
    }
    if (!result.ok && !problems.size)
      throw new Error(`Conformance failed:\n${result.output.slice(-2000)}`);
    return problems;
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

function problemsOf(error: unknown): string[] {
  if (error instanceof QualityGateError) return error.problems;
  return [error instanceof Error ? error.message : String(error)];
}

const readOptional = (file: string) => readFile(file, "utf8").catch(() => undefined);

async function unchanged(
  provider: RegistryProvider,
  dir: string,
  fetched: OpenAPIV3.Document
): Promise<number | undefined> {
  const document = prepareOpenApi(provider, fetched);
  const stored = await readOptional(path.join(dir, "openapi.json"));
  if (stored === undefined || stored !== serializeOpenApi(provider, document)) return undefined;
  const compiled = compileProvider(document, provider, await loadProviderConfig(provider.name));
  assertGate(provider.name, compiledProblems(provider, compiled));
  const manifest = await readOptional(path.join(dir, "manifest.json"));
  return manifest === serializeManifest(compiled.manifest) ? compiled.tools.length : undefined;
}

export function selectProviders(
  all: RegistryProvider[],
  options: Pick<BatchOptions, "mode" | "providers" | "category" | "outputRoot">
): RegistryProvider[] {
  const outputRoot = options.outputRoot ?? DEFAULT_OUTPUT_ROOT;
  const chosen = options.providers?.length
    ? options.providers.map((name) => resolveProvider(all, name))
    : all.filter(
        (provider) =>
          existsSync(
            path.join(resolveProviderOutputDir(provider.name, outputRoot), "metadata.ts")
          ) ===
          (options.mode === "refresh")
      );
  return chosen.filter(
    (provider) => !options.category || provider.metadata?.category === options.category
  );
}

/**
 * Generates or refreshes providers. Each one passes the quality gate or is
 * left exactly as it was.
 */
export async function runBatch(options: BatchOptions): Promise<BatchResult[]> {
  const outputRoot = options.outputRoot ?? DEFAULT_OUTPUT_ROOT;
  const hooks: BatchHooks = {
    fetch: loadOpenApiDocument,
    verify: conformance,
    runner: { ...defaultRunner, runEslint: async () => ({ success: true, output: "skipped" }) },
    ...options.hooks,
  };
  const log = options.log ?? (() => undefined);
  const all = await loadRegistryProviders(outputRoot);
  const selected = selectProviders(all, options);
  const results = new Map<string, BatchResult>();
  const scratch = await mkdtemp(path.join(tmpdir(), "utdk-batch-"));
  const catalogFile = path.join(outputRoot, "registry.json");
  const catalogBefore = await readOptional(catalogFile);
  const backups = new Map<string, string | undefined>();

  const reject = (provider: string, problems: string[]) => {
    results.set(provider, { provider, status: "rejected", problems });
    log(`${provider}: rejected: ${problems.slice(0, 5).join("; ")}`);
  };

  const restore = async (name: string) => {
    const dir = resolveProviderOutputDir(name, outputRoot);
    await rm(dir, { recursive: true, force: true });
    const backup = backups.get(name);
    if (backup) await cp(backup, dir, { recursive: true });
    const previous = catalogBefore ? JSON.parse(catalogBefore).providers?.[name] : undefined;
    const current = await readOptional(catalogFile);
    if (current) {
      const catalog = JSON.parse(current);
      if (previous) catalog.providers[name] = previous;
      else delete catalog.providers[name];
      await writeFile(catalogFile, `${JSON.stringify(catalog, null, 2)}\n`);
    }
    const rootFile = path.join(outputRoot, "package.json");
    const root = await readOptional(rootFile);
    if (root) await writeFile(rootFile, renderRootPackageJson(all, root, outputRoot));
  };

  try {
    // Fetch ahead in parallel; write one provider at a time.
    const fetched = new Map<
      string,
      Promise<{ document: OpenAPIV3.Document } | { error: unknown }>
    >();
    const prefetch = (provider: RegistryProvider | undefined) => {
      if (!provider || fetched.has(provider.name)) return;
      fetched.set(
        provider.name,
        Promise.resolve()
          .then(() => {
            assertGate(provider.name, allowlistProblems(provider));
            return hooks.fetch(provider);
          })
          .then(
            (document) => ({ document }),
            (error: unknown) => ({ error })
          )
      );
    };

    for (const [index, provider] of selected.entries()) {
      for (const next of selected.slice(index, index + 6)) prefetch(next);
      const { name } = provider;
      const dir = resolveProviderOutputDir(name, outputRoot);
      try {
        const outcome = (await fetched.get(name))!;
        fetched.delete(name);
        if ("error" in outcome) throw outcome.error;
        assertGate(name, documentProblems(outcome.document));
        const exists = existsSync(dir);
        if (exists && !options.force) {
          const same = await unchanged(provider, dir, outcome.document);
          if (same !== undefined) {
            results.set(name, { provider: name, status: "unchanged", operations: same });
            log(`${name}: unchanged`);
            continue;
          }
        }
        const backup = exists ? path.join(scratch, String(index)) : undefined;
        if (backup) await cp(dir, backup, { recursive: true });
        backups.set(name, backup);
        try {
          const { toolCount } = await generateRegistryTypes({
            provider: name,
            outputRoot,
            openApiDocument: outcome.document,
          });
          const scorecardResult = await runScorecard({
            provider: name,
            outputRoot,
            runner: hooks.runner,
          });
          const { tsc, imports } = scorecardResult.infrastructure;
          assertGate(
            name,
            [tsc, imports]
              .filter((check) => !check.passed)
              .map((check) => check.message.slice(0, 1500))
          );
          await runShipPhase({ provider: name, outputRoot, scorecardResult });
          results.set(name, { provider: name, status: "generated", operations: toolCount });
          log(`${name}: ${toolCount} operations`);
        } catch (error) {
          await restore(name);
          throw error;
        }
      } catch (error) {
        reject(name, problemsOf(error));
      }
    }

    const written = [...results.values()]
      .filter((r) => r.status === "generated")
      .map((r) => r.provider);
    if (written.length) {
      log(`verifying ${written.length} providers`);
      let problems: Problems;
      try {
        problems = await hooks.verify(written, outputRoot);
      } catch (error) {
        for (const name of written) await restore(name);
        if (!options.hooks?.verify) await buildClients(outputRoot).catch(() => undefined);
        throw error;
      }
      for (const [name, found] of problems) {
        await restore(name);
        reject(name, found);
      }
      if (problems.size && !options.hooks?.verify) await buildClients(outputRoot);
      for (const name of written) {
        if (problems.has(name)) continue;
        // Only providers that already have generated docs are updated here.
        const docs = await syncProviderDocs(name, outputRoot);
        if (docs?.remaining) results.get(name)!.docsRemaining = docs.remaining;
      }
    }
    return selected.map(({ name }) => results.get(name)!);
  } finally {
    await rm(scratch, { recursive: true, force: true });
  }
}

/** Counts shipped providers and operations by category. */
export async function catalogSummary(outputRoot = DEFAULT_OUTPUT_ROOT) {
  const providers = await loadRegistryProviders(outputRoot);
  const categories = Object.fromEntries(
    CATALOG_CATEGORIES.map((category) => [
      category,
      { providers: 0, operations: 0, names: [] as string[] },
    ])
  );
  const keyless: string[] = [];
  const missing: string[] = [];
  let total = 0;
  let operations = 0;
  for (const provider of providers) {
    const raw = await readOptional(
      path.join(resolveProviderOutputDir(provider.name, outputRoot), "manifest.json")
    );
    if (!raw) {
      missing.push(provider.name);
      continue;
    }
    const count = (JSON.parse(raw) as { tools: unknown[] }).tools.length;
    const entry = categories[provider.metadata?.category ?? ""];
    if (entry) {
      entry.providers += 1;
      entry.operations += count;
      entry.names.push(provider.name);
    }
    if (provider.keyless) keyless.push(provider.name);
    total += 1;
    operations += count;
  }
  return { providers: total, operations, keyless, missing, categories };
}
