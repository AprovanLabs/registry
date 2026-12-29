import path from "node:path";
import { DEFAULT_OUTPUT_ROOT, normalizeProviderName } from "../provider.js";
import { createApiFallback, fallbackModel } from "./fallback.js";
import {
  DEFAULT_WORK_ROOT,
  checkDocs,
  hasGeneratedDocs,
  listDocProviders,
  updateDocs,
  writeRenderedDocs,
  type CheckDocsReport,
  type UpdateDocsOptions,
  type UpdateDocsReport,
} from "./pipeline.js";

const HELP = `Usage: pnpm docs:update [provider...] [options]

Computes the documentation units whose inputs changed, writes a work list
under .docs-work/<provider>/, fills it with a CLI agent when one is
configured, and validates the answers into docs/content.json. Pages are
rendered from manifest.json and that content. Without a provider, updates
every provider that already has generated docs.

  --agent <command>   CLI agent command (or UTDK_DOCS_AGENT). Placeholders:
                      {model} {promptFile} {systemPromptFile} {inputFile} {outputFile}
  --interactive       Write the work list and wait for an interactive agent
  --apply             Ingest answers written into the work list's output files
  --api               Use the direct LLM API fallback
  --api-model <id>    Use the API fallback with this model
  --model <id>        Model recorded in the unit key (default grok-4.8-eap)
  --all               Generate docs for every provider
  --force             Regenerate every unit
  --concurrency <n>   Parallel agent batches
  --batch-units <n>   Units per batch
  --output-root <dir> Provider root (default packages/utdk)
  --json              Print the report as JSON`;

function parse(argv: string[]) {
  const providers: string[] = [];
  const options: Partial<UpdateDocsOptions> = {};
  const flags = { all: false, json: false, api: false as false | string, apply: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i]!;
    const next = () => {
      const value = argv[++i];
      if (!value) throw new Error(`Missing value for ${arg}`);
      return value;
    };
    switch (arg) {
      case "--":
        break;
      case "--help":
      case "-h":
        console.log(HELP);
        process.exit(0);
        break;
      case "--agent":
        options.agent = next();
        break;
      case "--model":
        options.model = next();
        break;
      case "--interactive":
        options.interactive = true;
        break;
      case "--apply":
        options.interactive = true;
        flags.apply = true;
        break;
      case "--force":
        options.force = true;
        break;
      case "--all":
        flags.all = true;
        break;
      case "--json":
        flags.json = true;
        break;
      case "--api":
        flags.api = flags.api || "";
        break;
      case "--api-model":
        flags.api = next();
        break;
      case "--concurrency":
        options.concurrency = Number(next());
        break;
      case "--batch-units":
        options.batchUnits = Number(next());
        break;
      case "--output-root":
        options.outputRoot = path.resolve(next());
        break;
      default:
        if (arg.startsWith("-")) throw new Error(`Unknown option ${arg}`);
        providers.push(normalizeProviderName(arg));
    }
  }
  return { providers, options, flags };
}

async function update(argv: string[]) {
  const { providers, options, flags } = parse(argv);
  if (flags.api !== false) {
    const model = fallbackModel(flags.api || undefined);
    options.model = model;
    options.runner = createApiFallback(model);
  }
  const outputRoot = options.outputRoot ?? DEFAULT_OUTPUT_ROOT;
  const targets = providers.length
    ? providers
    : (await listDocProviders(outputRoot)).filter(
        (provider) => flags.all || hasGeneratedDocs(provider, outputRoot)
      );
  const reports: UpdateDocsReport[] = [];
  for (const provider of targets) {
    const report = await updateDocs({
      ...options,
      provider,
      log: flags.json ? undefined : (line) => console.error(line),
    });
    reports.push(report);
    if (!flags.json) {
      console.log(
        `${report.provider}: ${report.generated} generated, ${report.unchanged} unchanged, ${report.remaining} remaining, ${report.agentCalls} agent calls (${report.total} units)`
      );
      for (const [id, errors] of Object.entries(report.failed)) {
        console.error(
          `  ${id}\n${errors
            .slice(0, 8)
            .map((error) => `    - ${error}`)
            .join("\n")}`
        );
      }
      if (report.remaining && report.workList && !report.agentCalls) {
        console.log(
          `  Work list: ${path.relative(process.cwd(), report.workList)}\n` +
            `  Each batch lists an input and an output file. Write { "units": { "<id>": { ... } } } to each output file,\n` +
            `  then run: pnpm docs:update ${report.provider} --apply`
        );
      }
    }
  }
  const failed = reports.filter((report) => Object.keys(report.failed).length).length;
  if (flags.json) console.log(JSON.stringify(reports, null, 2));
  else if (reports.length !== 1) {
    const sum = (key: "generated" | "agentCalls" | "remaining") =>
      reports.reduce((total, report) => total + report[key], 0);
    console.log(
      `Total: ${sum("generated")} generated, ${sum("remaining")} remaining, ${sum("agentCalls")} agent calls`
    );
  }
  if (failed || (flags.apply && reports.some((report) => report.remaining))) process.exitCode = 1;
}

async function check(argv: string[]) {
  const { providers, options, flags } = parse(argv);
  const outputRoot = options.outputRoot ?? DEFAULT_OUTPUT_ROOT;
  const targets = providers.length ? providers : await listDocProviders(outputRoot);
  const reports: CheckDocsReport[] = [];
  for (const provider of targets) reports.push(await checkDocs(provider, outputRoot));
  if (flags.json) console.log(JSON.stringify(reports, null, 2));
  else {
    for (const report of reports) {
      for (const error of report.errors) console.error(`${report.provider}: ${error}`);
      if (report.stale) console.warn(`${report.provider}: ${report.stale} stale units`);
    }
    const generated = reports.filter((report) => report.generated).length;
    const pages = reports.reduce((total, report) => total + report.pages, 0);
    const errors = reports.reduce((total, report) => total + report.errors.length, 0);
    console.log(
      `${reports.length} providers (${generated} generated, ${reports.length - generated} manifest-only), ${pages} pages, ${errors} errors`
    );
  }
  if (reports.some((report) => report.errors.length || report.stale)) process.exitCode = 1;
}

async function render(argv: string[]) {
  const args = [...argv];
  const at = args.indexOf("--out");
  const out = at >= 0 ? args.splice(at, 2)[1] : undefined;
  const { providers, options } = parse(args);
  if (!providers.length) throw new Error("Usage: pnpm docs:render <provider...> [--out <dir>]");
  const root = path.resolve(out ?? path.join(DEFAULT_WORK_ROOT, "rendered"));
  for (const provider of providers) {
    const dir = path.join(root, provider);
    const docs = await writeRenderedDocs(provider, dir, options.outputRoot);
    console.log(`${provider}: ${docs.pages.length} pages in ${dir}`);
  }
}

const [command, ...rest] = process.argv.slice(2);
(command === "check" ? check(rest) : command === "render" ? render(rest) : update(rest)).catch(
  (error: unknown) => {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  }
);
