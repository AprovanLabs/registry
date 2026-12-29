import { existsSync } from "node:fs";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  CONTENT_SCHEMAS,
  isRecord,
  renderProviderDocs,
  validateProviderDocs,
  validateUnit,
  validationContext,
  type DocsContentFile,
  type DocsOverridesFile,
  type RenderedDocs,
  type StoredUnit,
  type Unit,
  type UnitContent,
  type WorkBatch,
  type WorkList,
} from "@utdk/docs";
import { contractContext, loadClaims, loadContractIndex } from "@utdk/docs/node";
import { assertProviderManifest, withClaims, type ProviderManifest } from "@utdk/protocol";
import {
  DEFAULT_OUTPUT_ROOT,
  resolveProviderDocsOutputDir,
  resolveProviderOutputDir,
  resolveRepoPath,
} from "../provider.js";
import { createCliAgent, parseAgentOutput, type DocsAgent } from "./agent.js";
import { loadDocsConfig, loadSystemPrompt, type DocsConfig } from "./config.js";
import { buildUnits, refsHash, staleReason } from "./units.js";

export const DEFAULT_WORK_ROOT = resolveRepoPath(".docs-work");

async function readJson<T>(file: string): Promise<T | undefined> {
  let raw: string;
  try {
    raw = await readFile(file, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return undefined;
    throw error;
  }
  try {
    return JSON.parse(raw) as T;
  } catch (error) {
    throw new Error(`${file}: ${(error as Error).message}`);
  }
}

async function write(file: string, text: string): Promise<void> {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, text, "utf8");
}

const json = (value: unknown) => `${JSON.stringify(value, null, 2)}\n`;

/** Every provider under `outputRoot` that ships a descriptor manifest with operations. */
export async function listDocProviders(outputRoot = DEFAULT_OUTPUT_ROOT): Promise<string[]> {
  const found: string[] = [];
  const skip = new Set(["dist", "node_modules", "types", "__tests__", "common", ".turbo"]);
  const walk = async (relative: string) => {
    const dir = path.join(outputRoot, relative);
    if (relative && existsSync(path.join(dir, "manifest.json"))) {
      const manifest = await readJson<ProviderManifest>(path.join(dir, "manifest.json"));
      if (manifest?.tools.length) found.push(relative);
    }
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      if (!entry.isDirectory() || skip.has(entry.name)) continue;
      if (entry.name === "docs" && existsSync(path.join(dir, "manifest.json"))) continue;
      await walk(relative ? `${relative}/${entry.name}` : entry.name);
    }
  };
  await walk("");
  return found.sort();
}

type ProviderState = {
  providerDir: string;
  docsDir: string;
  manifest: ProviderManifest;
  content?: DocsContentFile;
  overrides?: DocsOverridesFile;
};

async function loadState(provider: string, outputRoot: string): Promise<ProviderState> {
  const providerDir = resolveProviderOutputDir(provider, outputRoot);
  const docsDir = resolveProviderDocsOutputDir(provider, outputRoot);
  const manifest = await readJson<ProviderManifest>(path.join(providerDir, "manifest.json"));
  if (!manifest) throw new Error(`No manifest.json for provider "${provider}" in ${providerDir}`);
  assertProviderManifest(manifest);
  manifest.tools = withClaims(manifest.tools, loadClaims(outputRoot, provider));
  return {
    providerDir,
    docsDir,
    manifest,
    content: await readJson<DocsContentFile>(path.join(docsDir, "content.json")),
    overrides: await readJson<DocsOverridesFile>(path.join(docsDir, "overrides.json")),
  };
}

export function hasGeneratedDocs(provider: string, outputRoot = DEFAULT_OUTPUT_ROOT): boolean {
  return existsSync(path.join(resolveProviderDocsOutputDir(provider, outputRoot), "content.json"));
}

async function listFiles(dir: string, relative = ""): Promise<string[]> {
  let entries;
  try {
    entries = await readdir(path.join(dir, relative), { withFileTypes: true });
  } catch {
    return [];
  }
  const files: string[] = [];
  for (const entry of entries) {
    const child = relative ? `${relative}/${entry.name}` : entry.name;
    if (entry.isDirectory()) files.push(...(await listFiles(dir, child)));
    else files.push(child);
  }
  return files.sort();
}

const SOURCE_FILES = new Set(["content.json", "overrides.json"]);

/** Writes a provider's rendered pages to `outDir` for inspection. */
export async function writeRenderedDocs(
  provider: string,
  outDir: string,
  outputRoot = DEFAULT_OUTPUT_ROOT
): Promise<RenderedDocs> {
  const { manifest, content, overrides } = await loadState(provider, outputRoot);
  const contracts = await loadContractIndex(resolveRepoPath("packages", "contracts"));
  const docs = renderProviderDocs(manifest, content, overrides, {
    ...contractContext(contracts, manifest.namespace),
    ...loadClaims(outputRoot, provider, true),
  });
  await rm(outDir, { recursive: true, force: true });
  for (const page of docs.pages) await write(path.join(outDir, page.path), page.markdown);
  await write(path.join(outDir, "navigation.json"), json(docs.navigation));
  return docs;
}

function serializeContent(content: DocsContentFile, units: Unit[]): string {
  const ordered: Record<string, StoredUnit> = {};
  for (const unit of units) {
    const stored = content.units[unit.id];
    if (stored) ordered[unit.id] = stored;
  }
  return json({ schemaVersion: 1, provider: content.provider, units: ordered });
}

function chunk(units: Unit[], config: Pick<DocsConfig, "batchUnits" | "batchChars">): Unit[][] {
  const batches: Unit[][] = [];
  let current: Unit[] = [];
  let size = 0;
  let weight = 0;
  for (const unit of units) {
    const unitSize = JSON.stringify(unit.context).length;
    // Section units are larger pieces of writing than one operation.
    const unitWeight = unit.kind === "operation" ? 1 : unit.kind === "guides" ? 12 : 5;
    if (
      current.length &&
      (weight + unitWeight > config.batchUnits || size + unitSize > config.batchChars)
    ) {
      batches.push(current);
      current = [];
      size = 0;
      weight = 0;
    }
    current.push(unit);
    size += unitSize;
    weight += unitWeight;
  }
  if (current.length) batches.push(current);
  return batches;
}

function batchInput(manifest: ProviderManifest, units: Unit[], failures?: Map<string, string[]>) {
  const kinds = [...new Set(units.map((unit) => unit.kind))];
  return {
    provider: {
      namespace: manifest.namespace,
      title: manifest.title,
      ...(manifest.description ? { description: manifest.description.slice(0, 800) } : {}),
      ...(manifest.auth ? { auth: manifest.auth } : {}),
    },
    schemas: Object.fromEntries(kinds.map((kind) => [kind, CONTENT_SCHEMAS[kind]])),
    units: units.map((unit) => ({
      id: unit.id,
      kind: unit.kind,
      context: unit.context,
      ...(failures?.get(unit.id) ? { previousErrors: failures.get(unit.id) } : {}),
    })),
  };
}

function batchPrompt(
  systemPrompt: string,
  model: string,
  input: unknown,
  outputFile: string
): string {
  return [
    systemPrompt.trim(),
    "",
    "---",
    "",
    `Model: ${model}`,
    `Write your answer to ${outputFile}, or print only the JSON answer.`,
    "",
    "## Work for this batch",
    "",
    JSON.stringify(input, null, 1),
    "",
  ].join("\n");
}

export type UpdateDocsOptions = {
  provider: string;
  outputRoot?: string;
  workRoot?: string;
  model?: string;
  /** CLI command. Overrides config and UTDK_DOCS_AGENT. */
  agent?: string;
  /** In-process agent, used by the API fallback and tests. */
  runner?: DocsAgent;
  /** Write the work list and wait for an interactive agent. */
  interactive?: boolean;
  force?: boolean;
  concurrency?: number;
  batchUnits?: number;
  log?: (line: string) => void;
};

export type UpdateDocsReport = {
  provider: string;
  model: string;
  total: number;
  unchanged: number;
  pending: number;
  generated: number;
  agentCalls: number;
  failed: Record<string, string[]>;
  remaining: number;
  workList?: string;
};

export async function updateDocs(options: UpdateDocsOptions): Promise<UpdateDocsReport> {
  const outputRoot = options.outputRoot ?? DEFAULT_OUTPUT_ROOT;
  const config = await loadDocsConfig();
  const model = options.model ?? config.model;
  const state = await loadState(options.provider, outputRoot);
  const { manifest } = state;
  const report: UpdateDocsReport = {
    provider: manifest.namespace,
    model,
    total: 0,
    unchanged: 0,
    pending: 0,
    generated: 0,
    agentCalls: 0,
    failed: {},
    remaining: 0,
  };
  if (!manifest.tools.length) return report;

  const prompt = await loadSystemPrompt();
  const units = buildUnits(manifest, { promptVersion: prompt.version, model });
  const context = validationContext(manifest);
  const content: DocsContentFile = state.content ?? {
    schemaVersion: 1,
    provider: manifest.namespace,
    units: {},
  };
  const log = options.log ?? (() => undefined);

  const pendingUnits = () =>
    units.flatMap((unit) => {
      const stored = content.units[unit.id];
      let reason = options.force ? "forced" : staleReason(unit, stored, manifest);
      if (!reason && stored && validateUnit(context, unit.id, stored.content).length)
        reason = "invalid";
      return reason ? [{ unit, reason }] : [];
    });

  const initial = pendingUnits();
  report.total = units.length;
  report.pending = initial.length;
  report.unchanged = units.length - initial.length;
  const open = new Map(initial.map(({ unit }) => [unit.id, unit]));

  const accept = (unit: Unit, value: unknown): string[] => {
    const errors = validateUnit(context, unit.id, value);
    if (errors.length) {
      report.failed[unit.id] = errors;
      return errors;
    }
    delete report.failed[unit.id];
    const refs = refsHash(manifest, value);
    content.units[unit.id] = {
      hash: unit.hash,
      ...(refs ? { refs } : {}),
      model,
      promptVersion: prompt.version,
      content: value as UnitContent,
    };
    open.delete(unit.id);
    report.generated += 1;
    return [];
  };
  const persist = async () => {
    if (Object.keys(content.units).length) {
      await write(path.join(state.docsDir, "content.json"), serializeContent(content, units));
    }
  };

  const workDir = path.join(
    options.workRoot ?? DEFAULT_WORK_ROOT,
    ...manifest.namespace.split("/")
  );
  const workListPath = path.join(workDir, "worklist.json");

  // Answers an earlier run left behind, from an interactive agent or a stopped one.
  const previous = await readJson<WorkList>(workListPath).catch(() => undefined);
  if (previous) {
    for (const batch of previous.batches) {
      const raw = await readFile(path.resolve(workDir, batch.output), "utf8").catch(() => "");
      if (!raw.trim()) continue;
      let answers: Record<string, unknown>;
      try {
        answers = parseAgentOutput(raw);
      } catch (error) {
        for (const entry of batch.units) report.failed[entry.id] = [(error as Error).message];
        continue;
      }
      const expected = new Map(batch.units.map((entry) => [entry.id, entry.hash]));
      for (const [id, value] of Object.entries(answers)) {
        const unit = open.get(id);
        if (!expected.has(id)) {
          report.failed[id] = [`${id}: not part of ${batch.output}`];
          continue;
        }
        if (unit && unit.hash === expected.get(id) && !options.force) accept(unit, value);
      }
    }
    await persist();
  }

  // Keep invalid interactive answers visible next to the new batch input.
  const carried = new Map(Object.entries(report.failed));
  const previousAnswers = new Map<string, unknown>();
  if (previous && carried.size) {
    for (const batch of previous.batches) {
      const answers = await readJson<{ units?: Record<string, unknown> }>(
        path.resolve(workDir, batch.output)
      ).catch(() => undefined);
      for (const [id, value] of Object.entries(answers?.units ?? {}))
        if (open.has(id)) previousAnswers.set(id, value);
    }
  }

  await rm(workDir, { recursive: true, force: true });
  const systemPromptFile = path.join(workDir, "system-prompt.md");
  const batches: Array<{ batch: WorkBatch; units: Unit[] }> = [];
  const writeBatches = async () => {
    const reasons = new Map(initial.map(({ unit, reason }) => [unit.id, reason]));
    await rm(path.join(workDir, "batches"), { recursive: true, force: true });
    batches.length = 0;
    const groups = chunk([...open.values()], {
      batchUnits: options.batchUnits ?? config.batchUnits,
      batchChars: config.batchChars,
    });
    for (const [index, members] of groups.entries()) {
      const id = String(index + 1).padStart(4, "0");
      const batch: WorkBatch = {
        id,
        input: `batches/${id}/input.json`,
        output: `batches/${id}/output.json`,
        prompt: `batches/${id}/prompt.md`,
        units: members.map((unit) => ({
          id: unit.id,
          kind: unit.kind,
          hash: unit.hash,
          reason: reasons.get(unit.id) ?? "retry",
        })),
      };
      const input = batchInput(manifest, members, carried);
      await write(path.join(workDir, batch.input), json(input));
      await write(
        path.join(workDir, batch.prompt),
        batchPrompt(prompt.text, model, input, path.join(workDir, batch.output))
      );
      const drafts = Object.fromEntries(
        members
          .filter((unit) => previousAnswers.has(unit.id))
          .map((unit) => [unit.id, previousAnswers.get(unit.id)])
      );
      if (Object.keys(drafts).length)
        await write(path.join(workDir, batch.output), json({ units: drafts }));
      batches.push({ batch, units: members });
    }
    const workList: WorkList = {
      provider: manifest.namespace,
      model,
      promptVersion: prompt.version,
      systemPrompt: "system-prompt.md",
      total: units.length,
      unchanged: units.length - open.size,
      pending: open.size,
      batches: batches.map(({ batch }) => batch),
    };
    await write(systemPromptFile, prompt.text);
    await write(workListPath, json(workList));
  };
  await writeBatches();
  report.workList = workListPath;

  const command = options.agent ?? config.agent ?? undefined;
  const runner = options.interactive
    ? undefined
    : (options.runner ?? (command ? createCliAgent(command) : undefined));

  if (runner && open.size) {
    const queue = [...batches];
    const worker = async () => {
      for (let next = queue.shift(); next; next = queue.shift()) {
        const { batch } = next;
        let members = next.units;
        const failures = new Map<string, string[]>();
        const dir = path.join(workDir, "batches", batch.id);
        const files = {
          inputFile: path.join(dir, "input.json"),
          outputFile: path.join(dir, "output.json"),
          promptFile: path.join(dir, "prompt.md"),
        };
        for (let attempt = 0; attempt < 2 && members.length; attempt += 1) {
          const input = batchInput(manifest, members, failures);
          const text = batchPrompt(prompt.text, model, input, files.outputFile);
          await write(files.inputFile, json(input));
          await write(files.promptFile, text);
          await rm(files.outputFile, { force: true });
          report.agentCalls += 1;
          log(
            `${manifest.namespace}: batch ${batch.id}, ${members.length} units${attempt ? " (retry)" : ""}`
          );
          let answers: Record<string, unknown> = {};
          let failure: string | undefined;
          try {
            answers = await runner({
              model,
              systemPrompt: prompt.text,
              systemPromptFile,
              prompt: text,
              cwd: dir,
              ...files,
            });
          } catch (error) {
            failure = (error as Error).message;
          }
          const retry: Unit[] = [];
          for (const unit of members) {
            const value = answers[unit.id];
            const errors = isRecord(value)
              ? accept(unit, value)
              : [failure ?? `${unit.id}: missing from agent output`];
            if (errors.length) {
              failures.set(unit.id, errors);
              report.failed[unit.id] = errors;
              retry.push(unit);
            }
          }
          await rm(files.outputFile, { force: true });
          members = retry;
        }
      }
    };
    const concurrency = Math.max(1, options.concurrency ?? config.concurrency);
    await Promise.all(Array.from({ length: concurrency }, worker));
    await persist();
    carried.clear();
    previousAnswers.clear();
    for (const [id, errors] of Object.entries(report.failed)) carried.set(id, errors);
    await writeBatches();
  }

  await persist();
  report.remaining = open.size;
  return report;
}

export type CheckDocsReport = {
  provider: string;
  generated: boolean;
  pages: number;
  errors: string[];
  stale: number;
};

export async function checkDocs(
  provider: string,
  outputRoot = DEFAULT_OUTPUT_ROOT
): Promise<CheckDocsReport> {
  const { providerDir, docsDir, manifest, content, overrides } = await loadState(
    provider,
    outputRoot
  );
  const { errors, pages } = validateProviderDocs(manifest, content, overrides);
  if (existsSync(path.join(providerDir, "README.md")))
    errors.push("README.md: provider docs live in docs/");
  for (const file of await listFiles(docsDir)) {
    if (!SOURCE_FILES.has(file)) errors.push(`docs/${file}: unexpected file`);
  }
  const prompt = await loadSystemPrompt();
  const model = content ? Object.values(content.units)[0]?.model : undefined;
  const stale =
    content && model
      ? buildUnits(manifest, { promptVersion: prompt.version, model }).filter((unit) =>
          staleReason(unit, content.units[unit.id], manifest)
        ).length
      : 0;
  return { provider: manifest.namespace, generated: !!content, pages, errors, stale };
}
