import { existsSync, writeFileSync } from "node:fs";
import { readJson, unregisteredProviders, type CatalogProvider } from "./catalog.js";
import { checkId, planFor } from "./matrix.js";
import type { ConformanceResult } from "./conformance.js";
import type { ContractResult } from "./contracts.js";
import type { LiveResult } from "./live.js";
import type { ReachabilityResult } from "./reachability.js";

export type OperationStatus = "conformant" | "live-verified" | "live-failed" | "failed";

export interface ProviderReport {
  kind: CatalogProvider["kind"];
  status: "live-verified" | "reachable" | "conformant" | "failed" | "broken" | "suite";
  conformance: {
    status: "passed" | "failed";
    operations: number;
    failed: number;
    problems?: string[];
    failures?: Record<string, string[]>;
  };
  reachability: ReachabilityResult & { checkedAt?: string };
  live: Omit<LiveResult, "status"> & {
    status: LiveResult["status"] | "pending";
    checkedAt?: string;
  };
  operations: Record<string, OperationStatus>;
}

export interface VerificationReport {
  version: 1;
  generatedAt: string;
  summary: Record<string, number>;
  providers: Record<string, ProviderReport>;
  contracts: { checkedAt?: string; results: Record<string, ContractResult>; problems?: string[] };
  unregistered: Record<string, string>;
}

export interface Run {
  at: string;
  conformance?: Map<string, ConformanceResult>;
  reachability?: Map<string, ReachabilityResult>;
  live?: Map<string, LiveResult>;
  contracts?: { contracts: Record<string, ContractResult>; problems: string[] };
}

export function readReport(file: string): VerificationReport | undefined {
  return existsSync(file) ? readJson<VerificationReport>(file) : undefined;
}

const UNREGISTERED: Record<string, string> = {
  producthunt: "Product Hunt's API is GraphQL-only, so the spec yields no operations.",
};

function pendingLive(provider: CatalogProvider): ProviderReport["live"] {
  const plan = planFor(provider.id);
  if (!plan?.checks?.length) {
    return {
      status: "skipped",
      reason:
        plan?.skip ??
        (provider.kind === "suite"
          ? "Covered by its member providers."
          : "No live checks are declared."),
      checks: [],
    };
  }
  return {
    status: "pending",
    checks: plan.checks.map((live) => ({
      id: checkId(live),
      operation: live.op,
      status: "skipped",
      detail: "not run",
    })),
  };
}

function conformanceOf(result: ConformanceResult): ProviderReport["conformance"] {
  const failed = Object.keys(result.failures).length;
  return {
    status: failed || result.problems.length ? "failed" : "passed",
    operations: result.operations.length,
    failed,
    ...(result.problems.length ? { problems: result.problems } : {}),
    ...(failed ? { failures: result.failures } : {}),
  };
}

function providerStatus(
  kind: ProviderReport["kind"],
  conformance: ProviderReport["conformance"],
  reach: ReachabilityResult,
  live: ProviderReport["live"]
): ProviderReport["status"] {
  if (kind === "suite" && conformance.status === "passed") return "suite";
  if (conformance.status === "failed" || reach.status === "unreachable" || live.status === "failed")
    return "failed";
  if (reach.status === "known-broken") return "broken";
  if (live.status === "passed") return "live-verified";
  return reach.status === "reachable" ? "reachable" : "conformant";
}

/** Merges one run into the previous report. Sections this run did not cover keep their recorded results. */
export function mergeReport(
  catalog: CatalogProvider[],
  previous: VerificationReport | undefined,
  run: Run
): VerificationReport {
  const providers: Record<string, ProviderReport> = {};
  for (const provider of catalog) {
    const before = previous?.providers[provider.id];
    const checked = run.conformance?.get(provider.id);
    const conformance = checked ? conformanceOf(checked) : before?.conformance;
    if (!conformance)
      throw new Error(`${provider.id} has no recorded conformance; run the full verification`);
    const reached = run.reachability?.get(provider.id);
    const reachability: ProviderReport["reachability"] = reached
      ? { ...reached, checkedAt: run.at }
      : (before?.reachability ?? {
          status: "not-applicable",
          reason: "Not checked yet.",
          probes: [],
        });
    const lived = run.live?.get(provider.id);
    const live: ProviderReport["live"] = lived
      ? { ...lived, checkedAt: run.at }
      : (before?.live ?? pendingLive(provider));

    const operations: Record<string, OperationStatus> = {};
    const liveByOp = new Map<string, OperationStatus>();
    for (const result of live.checks) {
      if (result.status === "failed") liveByOp.set(result.operation, "live-failed");
      else if (result.status === "passed" && !liveByOp.has(result.operation))
        liveByOp.set(result.operation, "live-verified");
    }
    for (const tool of provider.tools) {
      const op = tool.operation;
      operations[op] =
        conformance.failures?.[op] || conformance.problems?.length
          ? "failed"
          : (liveByOp.get(op) ?? "conformant");
    }
    providers[provider.id] = {
      kind: provider.kind,
      status: providerStatus(provider.kind, conformance, reachability, live),
      conformance,
      reachability,
      live,
      operations,
    };
  }
  const contracts: VerificationReport["contracts"] = run.contracts
    ? {
        checkedAt: run.at,
        results: run.contracts.contracts,
        ...(run.contracts.problems.length ? { problems: run.contracts.problems } : {}),
      }
    : (previous?.contracts ?? { results: {} });

  const all = Object.values(providers);
  const ops = all.flatMap((p) => Object.values(p.operations));
  const impls = Object.values(contracts.results).flatMap((c) => Object.values(c.implementations));
  const summary = {
    providers: all.length,
    operations: ops.length,
    conformant: ops.filter((s) => s !== "failed").length,
    reachable: all.filter((p) => p.reachability.status === "reachable").length,
    unreachable: all.filter((p) => p.reachability.status === "unreachable").length,
    liveProviders: all.filter((p) => p.live.status === "passed").length,
    liveOperations: ops.filter((s) => s === "live-verified").length,
    contractImplementations: impls.filter((i) => i.status === "passed").length,
  };
  const unregistered = Object.fromEntries(
    unregisteredProviders().map((id) => [
      id,
      UNREGISTERED[id] ?? "Not registered in packages/utdk/registry.json.",
    ])
  );
  return { version: 1, generatedAt: run.at, summary, providers, contracts, unregistered };
}

export function writeReport(file: string, report: VerificationReport): void {
  writeFileSync(file, `${JSON.stringify(report, null, 2)}\n`);
}

export function failuresOf(
  report: VerificationReport
): Array<{ subject: string; stage: string; reason: string }> {
  const out: Array<{ subject: string; stage: string; reason: string }> = [];
  for (const [id, p] of Object.entries(report.providers)) {
    for (const problem of p.conformance.problems ?? [])
      out.push({ subject: id, stage: "conformance", reason: problem });
    for (const [op, problems] of Object.entries(p.conformance.failures ?? {}).slice(0, 20)) {
      out.push({ subject: `${id}.${op}`, stage: "conformance", reason: problems.join("; ") });
    }
    if (p.reachability.status === "unreachable")
      out.push({
        subject: id,
        stage: "reachability",
        reason: p.reachability.reason ?? "unreachable",
      });
    if (p.live.status === "failed") {
      if (p.live.reason) out.push({ subject: id, stage: "live", reason: p.live.reason });
      for (const c of p.live.checks)
        if (c.status === "failed")
          out.push({ subject: `${id}.${c.id}`, stage: "live", reason: c.detail ?? "failed" });
      if (!p.live.reason && !p.live.checks.some((c) => c.status === "failed"))
        out.push({ subject: id, stage: "live", reason: "no live check could run" });
    }
  }
  for (const problem of report.contracts.problems ?? [])
    out.push({ subject: "contracts", stage: "contracts", reason: problem });
  for (const [id, contract] of Object.entries(report.contracts.results)) {
    for (const [impl, result] of Object.entries(contract.implementations)) {
      if (result.status === "failed")
        out.push({
          subject: `${id}/${impl}`,
          stage: "contracts",
          reason: result.detail ?? "failed",
        });
    }
  }
  return out;
}
