/**
 * Runs provider verification and records the results.
 *
 *   verify.ts conformance [provider...]   offline checks and contract conformance
 *   verify.ts reachability [provider...]  unauthenticated reads against each host
 *   verify.ts live [provider...]     read-only live checks
 *   verify.ts all                    every stage
 *
 *   --out <file>   write the merged report here
 *   --write        update the committed data/verification.json
 */

import { resolve } from "node:path";
import type { Run } from "../src/report.js";

const args = process.argv.slice(2).filter((arg) => arg !== "--");
const outIndex = args.indexOf("--out");
const out =
  outIndex >= 0
    ? resolve(process.env["INIT_CWD"] ?? process.cwd(), args.splice(outIndex, 2)[1]!)
    : undefined;
const write = args.includes("--write");
const offline = args.includes("--no-contracts");
const [stage = "conformance", ...only] = args.filter((arg) => !arg.startsWith("--"));
const stages = stage === "all" ? ["conformance", "reachability", "live"] : [stage];
for (const one of stages) {
  if (!["conformance", "reachability", "live"].includes(one))
    throw new Error(`Unknown stage ${one}`);
}

const { loadEnv } = await import("../src/env.js");
const env = loadEnv();

// Nothing but these variables reaches the in-process registry server, so
// ambient credentials and production configuration stay out of verification.
const KEEP = new Set([
  "PATH",
  "HOME",
  "TMPDIR",
  "TZ",
  "LANG",
  "SystemRoot",
  "SSL_CERT_FILE",
  "NODE_EXTRA_CA_CERTS",
  "HTTPS_PROXY",
  "https_proxy",
  "NO_PROXY",
  "no_proxy",
  "NODE_USE_ENV_PROXY",
]);
for (const name of Object.keys(process.env)) if (!KEEP.has(name)) delete process.env[name];
process.env["CI"] = "1";

const { loadCatalog, REPORT_PATH } = await import("../src/catalog.js");
const { failuresOf, mergeReport, readReport, writeReport } = await import("../src/report.js");

const catalog = await loadCatalog();
const unknown = only.filter((id) => !catalog.some((p) => p.id === id));
if (unknown.length) throw new Error(`Unknown providers: ${unknown.join(", ")}`);
const selected = only.length ? catalog.filter((p) => only.includes(p.id)) : catalog;
const previous = readReport(out ?? REPORT_PATH) ?? readReport(REPORT_PATH);
// A partial run can only be merged into a report that covers the other providers.
const covered = catalog.filter((p) => selected.includes(p) || !previous?.providers[p.id]);
const run: Run = { at: new Date().toISOString() };

if (stages.includes("conformance")) {
  const { runConformance } = await import("../src/conformance.js");
  run.conformance = await runConformance(covered);
  if (!offline) {
    const { runContracts } = await import("../src/contracts.js");
    run.contracts = await runContracts();
  }
}
if (stages.includes("reachability")) {
  const { runReachability } = await import("../src/reachability.js");
  run.reachability = await runReachability(selected);
  for (const [id, result] of [...run.reachability].sort(([a], [b]) => a.localeCompare(b))) {
    const probes = result.probes.map((p) => `${p.operation} ${p.httpStatus ?? p.error}`).join(", ");
    console.log(
      `${result.status.padEnd(14)} ${id.padEnd(20)} ${result.host ?? ""} ${probes || result.reason || ""}`
    );
  }
}
if (stages.includes("live")) {
  const { runLiveProvider } = await import("../src/live.js");
  const { planFor } = await import("../src/matrix.js");
  run.live = new Map();
  for (const provider of catalog) {
    if (only.length && !only.includes(provider.id)) continue;
    const result = await runLiveProvider(provider, planFor(provider.id), env);
    run.live.set(provider.id, result);
    if (result.status === "skipped") continue;
    const passed = result.checks.filter((c) => c.status === "passed").length;
    const skipped = result.checks.filter((c) => c.status === "skipped").length;
    console.log(
      `live ${result.status.padEnd(6)} ${provider.id}${result.keyless ? " (keyless)" : ""}: ${passed}/${result.checks.length} passed, ${skipped} skipped`
    );
    for (const c of result.checks)
      if (c.status !== "passed") console.log(`    ${c.status} ${c.id}: ${c.detail}`);
    if (result.reason) console.log(`    ${result.reason}`);
  }
}

if (!run.conformance && (!previous || catalog.some((p) => !previous.providers[p.id]))) {
  const { runConformance } = await import("../src/conformance.js");
  run.conformance = await runConformance(catalog);
}
const report = mergeReport(catalog, previous, run);
const target = write ? REPORT_PATH : out;
if (target) {
  writeReport(target, report);
  console.log(`wrote ${target}`);
}
console.log(JSON.stringify(report.summary));

const active = new Set([...stages, ...(run.contracts ? ["contracts"] : [])]);
const failures = failuresOf(report).filter(
  (f) =>
    active.has(f.stage) &&
    (!only.length || only.some((id) => f.subject === id || f.subject.startsWith(`${id}.`)))
);
for (const failure of failures.slice(0, 50))
  console.error(`FAIL ${failure.stage} ${failure.subject}: ${failure.reason}`);
process.exit(failures.length ? 1 : 0);
