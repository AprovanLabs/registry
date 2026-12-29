/**
 * Unauthenticated reachability: one read per provider reaches its real host
 * and gets a response that shows the API is there.
 */

import { AsyncLocalStorage } from "node:async_hooks";
import { argName, type CatalogProvider, type GeneratedProvider } from "./catalog.js";
import { fixtureCredential } from "./conformance.js";
import { Gateway } from "./gateway.js";
import { PLANS, planFor } from "./matrix.js";
import { propertiesOf, requiredOf, synthesize } from "./schema.js";
import type { ToolArgs } from "@utdk/protocol";

export interface Probe {
  operation: string;
  host?: string;
  httpStatus?: number;
  error?: string;
}

export interface ReachabilityResult {
  status: "reachable" | "unreachable" | "known-broken" | "not-applicable";
  host?: string;
  reason?: string;
  probes: Probe[];
}

interface Override {
  operation?: string;
  args?: ToolArgs;
  hostParams?: Record<string, string>;
  /** Another status this API uses to refuse unauthenticated callers. */
  refusesWith?: number;
  knownBroken?: string;
  notApplicable?: string;
}

/** 2xx, and the refusals an unauthenticated caller can expect. 429 shows the API answered. */
const EXPECTED = new Set([400, 401, 403, 429]);
const ok = (status: number): boolean => (status >= 200 && status < 300) || EXPECTED.has(status);

export const REACHABILITY: Record<string, Override> = {
  jira: { operation: "getCurrentUser", hostParams: { site: "ecosystem" } },
  salesforce: { operation: "listSObjects", hostParams: { instance: "login" } },
  zendesk: { operation: "listUsers", hostParams: { subdomain: "support" } },
  telegram: { operation: "postGetme" },
  plaid: { operation: "institutionsGet", args: { count: 1, offset: 0, country_codes: ["US"] } },
  linear: { operation: "executeGraphQl", args: { query: "query { viewer { id } }" } },
  // Apollo answers a missing API key with 422.
  apollo: { operation: "listAccountStages", refusesWith: 422 },
  petstore: { operation: "getUserByName", args: { username: "user1" } },
  openrouteservice: { operation: "geocodeSearch", args: { text: "Heidelberg" } },
  openai: { operation: "listModels" },
  github: { operation: "meta.get" },
  "google-cloud-run": {
    operation: "runProjectsLocationsServicesList",
    args: { parent: "projects/verification/locations/us-central1" },
  },
  "google/gmail": { operation: "gmailUsersGetProfile", args: { userId: "me" } },
  "google/drive": { operation: "driveFilesList" },
  "github/vcs": { operation: "repos.get", args: { owner: "octocat", repo: "Hello-World" } },
  "cloudflare/sandbox": { notApplicable: "Runs against a Worker each tenant deploys." },
  "fly/sprites": {
    notApplicable:
      "The adapter refuses to run without a credential, and its calls use billable compute.",
  },
  databricks: { notApplicable: "Each tenant has its own workspace host." },
  snowflake: { notApplicable: "Each tenant has its own account host." },
  postgres: { notApplicable: "Each tenant supplies its own database connection." },
  "datadog/telemetry": { notApplicable: "The adapter has no read operation." },
  deepgram: { notApplicable: "The adapter only opens WebSocket sessions with a credential." },
  "aws/dynamodb": { operation: "listTables" },
  s3: { notApplicable: "The adapter signs every request and needs a tenant bucket." },
  sqs: { notApplicable: "The adapter signs every request and needs a tenant queue." },
};

function candidates(
  provider: GeneratedProvider,
  override: Override
): Array<{ operation: string; args: ToolArgs }> {
  const out: Array<{ operation: string; args: ToolArgs }> = [];
  const add = (operation: string, args: ToolArgs = {}) => {
    if (!out.some((c) => c.operation === operation)) out.push({ operation, args });
  };
  if (override.operation) add(override.operation, override.args);
  if (provider.rpc) return out;
  for (const live of planFor(provider.id)?.checks ?? []) {
    const meta = provider.operations.get(live.op);
    if (!meta || typeof live.args === "function") continue;
    if (meta.method === "GET" || live.readsWithPost) add(live.op, live.args ?? {});
  }
  const reads = provider.tools.filter(
    (tool) => tool.effect === "observation" && !tool.deprecated && !tool.streaming
  );
  const plain = reads.filter((tool) => requiredOf(tool.inputSchema).length === 0);
  for (const tool of [...plain, ...reads]) {
    if (out.length >= 4) break;
    if (
      /(log.?in|log.?out|uninstall|oauth|token|revoke)/iu.test(
        provider.operations.get(tool.operation)!.routeTemplate
      )
    )
      continue;
    const props = propertiesOf(tool.inputSchema);
    const meta = provider.operations.get(tool.operation)!;
    const args: ToolArgs = {};
    for (const name of [
      ...requiredOf(tool.inputSchema),
      ...meta.pathParameterKeys.map((k) => argName(meta, "path", k)),
    ]) {
      args[name] ??= synthesize(props[name], "verification");
    }
    add(tool.operation, args);
  }
  return out.slice(0, 3);
}

const trace = new AsyncLocalStorage<{ host?: string; status?: number }>();

async function withTracing<T>(body: () => Promise<T>): Promise<T> {
  const original = globalThis.fetch;
  globalThis.fetch = (async (input: Parameters<typeof fetch>[0], init?: RequestInit) => {
    const seen = trace.getStore();
    if (seen) seen.host = new URL(input instanceof Request ? input.url : String(input)).host;
    const response = await original(input, init);
    if (seen) seen.status = response.status;
    return response;
  }) as typeof fetch;
  try {
    return await body();
  } finally {
    globalThis.fetch = original;
  }
}

async function probe(
  gateway: Gateway,
  provider: string,
  operation: string,
  args: ToolArgs
): Promise<Probe> {
  const seen: { host?: string; status?: number } = {};
  const outcome = await trace.run(seen, () => gateway.call(provider, operation, args, 20_000));
  const status = seen.status ?? (outcome.ok ? 200 : outcome.error.upstream?.status);
  return {
    operation,
    ...(seen.host ? { host: seen.host } : {}),
    ...(status ? { httpStatus: status } : {}),
    ...(!status && !outcome.ok
      ? { error: `${outcome.error.code}: ${outcome.error.message.slice(0, 160)}` }
      : {}),
  };
}

async function reachProvider(
  gateway: Gateway,
  provider: CatalogProvider
): Promise<ReachabilityResult> {
  const override = REACHABILITY[provider.id] ?? {};
  if (provider.kind === "suite")
    return { status: "not-applicable", reason: "Covered by its member providers.", probes: [] };
  if (override.notApplicable)
    return { status: "not-applicable", reason: override.notApplicable, probes: [] };
  if (provider.kind === "generated" && provider.rpc)
    // These clients send nothing unsigned, so a placeholder key stands in for no credential.
    await gateway.connect(provider.id, fixtureCredential(provider.manifest.auth));
  else if (override.hostParams) await gateway.bind(provider.id, { hostParams: override.hostParams });
  const tries =
    provider.kind === "generated"
      ? candidates(provider, override)
      : override.operation
        ? [{ operation: override.operation, args: override.args ?? {} }]
        : [];
  const probes: Probe[] = [];
  for (const attempt of tries) {
    let result = await probe(gateway, provider.id, attempt.operation, attempt.args);
    if (!result.httpStatus || result.httpStatus >= 500)
      result = await probe(gateway, provider.id, attempt.operation, attempt.args);
    probes.push(result);
    if (
      result.httpStatus &&
      (ok(result.httpStatus) || result.httpStatus === override.refusesWith)
    ) {
      return { status: "reachable", ...(result.host ? { host: result.host } : {}), probes };
    }
    if (override.knownBroken) break;
  }
  const host = probes.find((p) => p.host)?.host;
  const failed = probes.at(-1);
  const reason =
    override.knownBroken ??
    (failed
      ? (failed.error ?? `unexpected HTTP ${failed.httpStatus}`)
      : "no read operation to probe");
  return {
    status: override.knownBroken ? "known-broken" : "unreachable",
    ...(host ? { host } : {}),
    reason,
    probes,
  };
}

export async function runReachability(
  catalog: CatalogProvider[]
): Promise<Map<string, ReachabilityResult>> {
  const results = new Map<string, ReachabilityResult>();
  const gateway = await Gateway.start();
  try {
    await withTracing(async () => {
      const queue = [...catalog];
      await Promise.all(
        Array.from({ length: 8 }, async () => {
          for (let provider = queue.shift(); provider; provider = queue.shift())
            results.set(provider.id, await reachProvider(gateway, provider));
        })
      );
    });
  } finally {
    await gateway.close();
  }
  return results;
}

/** Stale overrides name operations or providers that no longer exist. */
export function reachabilityProblems(catalog: CatalogProvider[]): string[] {
  const problems: string[] = [];
  const byId = new Map(catalog.map((p) => [p.id, p]));
  for (const [id, override] of Object.entries(REACHABILITY)) {
    const provider = byId.get(id);
    if (!provider) problems.push(`reachability override for unknown provider ${id}`);
    else if (override.operation && !provider.tools.some((t) => t.operation === override.operation))
      problems.push(`${id}: unknown probe ${override.operation}`);
    else if (
      override.operation &&
      provider.kind === "generated" &&
      (provider.rpc
        ? provider.tools.find((t) => t.operation === override.operation)?.effect !== "observation"
        : !["GET", "POST"].includes(provider.operations.get(override.operation)!.method))
    ) {
      problems.push(`${id}: probe ${override.operation} is not a read`);
    }
  }
  for (const provider of catalog) {
    if (provider.kind === "adapter" && !REACHABILITY[provider.id])
      problems.push(`${provider.id}: adapter has no reachability entry`);
  }
  for (const provider of catalog) {
    if (provider.kind === "generated" && provider.rpc && !REACHABILITY[provider.id])
      problems.push(`${provider.id}: RPC provider has no reachability entry`);
  }
  for (const plan of PLANS)
    if (!byId.has(plan.id)) problems.push(`live plan for unknown provider ${plan.id}`);
  return problems;
}
