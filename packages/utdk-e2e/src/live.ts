import { missingVars, redactor, resolveCredential, secretsOf, type TestCredential } from "./env.js";
import { Gateway, type CallOutcome } from "./gateway.js";
import {
  checkId,
  type CheckContext,
  type Env,
  type LiveCheck,
  type ProviderPlan,
} from "./matrix.js";
import { isRecord, propertiesOf, requiredOf, responseProblems } from "./schema.js";
import type { CatalogProvider } from "./catalog.js";
import type { ToolArgs, ToolDescriptor } from "@utdk/protocol";

export interface CheckResult {
  id: string;
  operation: string;
  status: "passed" | "failed" | "skipped";
  /** Whether the response was validated against an output schema. */
  schemaChecked?: boolean;
  after?: string;
  detail?: string;
}

export interface LiveResult {
  status: "passed" | "failed" | "skipped";
  keyless?: boolean;
  reason?: string;
  checks: CheckResult[];
}

const UNSAFE_GET =
  /(uninstall|logout|signout|revoke|oauth\/|\/token\b|unsubscribe|delete|destroy)/iu;

/** Problems with a provider's declared checks. Runs offline for every plan. */
export function planProblems(plan: ProviderPlan, provider: CatalogProvider): string[] {
  const problems: string[] = [];
  if (!plan.checks?.length && !plan.skip)
    problems.push("declares neither checks nor a skip reason");
  const tools = new Map(provider.tools.map((tool) => [tool.operation, tool]));
  for (const list of [plan.checks ?? [], plan.keyless ?? []]) {
    const seen = new Set<string>();
    for (const live of list) {
      const id = checkId(live);
      const problem = (text: string) => problems.push(`${id}: ${text}`);
      if (seen.has(id)) problem("duplicate check");
      if (live.after && !seen.has(live.after))
        problem(`depends on ${live.after}, which does not run earlier`);
      seen.add(id);
      const tool = tools.get(live.op);
      if (!tool) {
        problem("unknown operation");
        continue;
      }
      if (tool.streaming) problem("streaming operations cannot be verified");
      if (tool.deprecated) problem("operation is deprecated");
      if (provider.kind === "generated") {
        const meta = provider.operations.get(live.op)!;
        if (meta.method === "POST") {
          if (!live.readsWithPost) problem("POST operation without readsWithPost");
        } else if (meta.method !== "GET") problem(`${meta.method} is not read-only`);
        else if (UNSAFE_GET.test(meta.routeTemplate)) problem("route looks like it changes state");
        const authNames = new Set(provider.manifest.auth?.fields.map((f) => f.name) ?? []);
        if (typeof live.args === "object") {
          const props = propertiesOf(tool.inputSchema);
          for (const name of Object.keys(live.args))
            if (!Object.hasOwn(props, name)) problem(`unknown argument ${name}`);
          for (const name of requiredOf(tool.inputSchema)) {
            if (!Object.hasOwn(live.args, name) && !authNames.has(name))
              problem(`missing argument ${name}`);
          }
          const query = live.args["query"];
          if (
            live.op === "executeGraphQl" &&
            (typeof query !== "string" || !/^query\b/u.test(query))
          )
            problem("only GraphQL queries are allowed");
        }
      } else if (tool.effect !== "observation" && !live.readsWithPost)
        problem("not an observation");
      else if (provider.kind === "adapter" && tool.effect !== "observation") {
        const sql = typeof live.args === "object" ? live.args["sql"] : undefined;
        if (typeof sql !== "string" || !/^SELECT [\w\s,]+$/iu.test(sql))
          problem("only constant SELECT statements are allowed");
      }
    }
  }
  return problems;
}

/** Providers that report failure inside a 200 response. */
function embeddedFailure(data: unknown, live: LiveCheck): string | undefined {
  if (!isRecord(data)) return undefined;
  if (data["ok"] === false) {
    const code =
      typeof data["error"] === "string" && /^[a-z_]{1,40}$/u.test(data["error"])
        ? `: ${data["error"]}`
        : "";
    return `response reported ok=false${code}`;
  }
  if (live.op === "executeGraphQl" && Array.isArray(data["errors"]) && data["errors"].length > 0)
    return "GraphQL response carried errors";
  return undefined;
}

export function judge(
  tool: ToolDescriptor,
  live: LiveCheck,
  outcome: CallOutcome
): Omit<CheckResult, "id" | "operation"> {
  if (!outcome.ok) {
    const status = outcome.error.upstream?.status ?? outcome.error.status;
    return { status: "failed", detail: `${outcome.error.code} (HTTP ${status})` };
  }
  const embedded = embeddedFailure(outcome.data, live);
  if (embedded) return { status: "failed", detail: embedded };
  const schema = tool.outputSchema;
  if (!schema || Object.keys(schema).length === 0)
    return { status: "passed", schemaChecked: false };
  const value = outcome.data === undefined ? null : JSON.parse(JSON.stringify(outcome.data));
  const problems = responseProblems(schema, value);
  if (problems.length)
    return {
      status: "failed",
      schemaChecked: true,
      detail: `output schema: ${problems.slice(0, 4).join("; ")}`,
    };
  return { status: "passed", schemaChecked: true };
}

type Caller = (op: string, args: ToolArgs) => Promise<CallOutcome>;

export async function runChecks(
  provider: CatalogProvider,
  checks: LiveCheck[],
  env: Env,
  call: Caller
): Promise<CheckResult[]> {
  const tools = new Map(provider.tools.map((tool) => [tool.operation, tool]));
  const ctx: CheckContext = { env, results: new Map() };
  const out: CheckResult[] = [];
  for (const live of checks) {
    const base = {
      id: checkId(live),
      operation: live.op,
      ...(live.after ? { after: live.after } : {}),
    };
    const tool = tools.get(live.op);
    if (!tool) {
      out.push({ ...base, status: "failed", detail: "unknown operation" });
      continue;
    }
    const args = typeof live.args === "function" ? live.args(ctx) : (live.args ?? {});
    if (!args) {
      const detail = live.after
        ? `no fixture from ${live.after}`
        : `needs ${(live.fixtures ?? []).join(", ")}`;
      out.push({ ...base, status: "skipped", detail });
      continue;
    }
    let outcome = await call(live.op, args);
    if (!outcome.ok && ["rate_limited", "unavailable", "timeout"].includes(outcome.error.code)) {
      const wait = Math.min(outcome.error.retryAfterMs ?? 2000, 10_000);
      await new Promise((done) => setTimeout(done, wait));
      outcome = await call(live.op, args);
    }
    const verdict = judge(tool, live, outcome);
    if (outcome.ok && !embeddedFailure(outcome.data, live)) ctx.results.set(base.id, outcome.data);
    out.push({ ...base, ...verdict });
  }
  return out;
}

export async function runLiveProvider(
  provider: CatalogProvider,
  plan: ProviderPlan | undefined,
  env: Env
): Promise<LiveResult> {
  if (provider.kind === "suite")
    return { status: "skipped", reason: "Covered by its member providers.", checks: [] };
  if (!plan) return { status: "skipped", reason: "No live checks are declared.", checks: [] };
  if (!plan.checks?.length)
    return { status: "skipped", reason: plan.skip ?? "No live checks are declared.", checks: [] };
  const problems = planProblems(plan, provider);
  if (problems.length) return { status: "failed", reason: problems.join("; "), checks: [] };

  const missing = missingVars(plan, env);
  const anonymous = plan.credential.kind === "none";
  const keyless = anonymous || missing.length > 0;
  if (keyless && !anonymous && !plan.keyless?.length)
    return { status: "skipped", reason: `missing ${missing.join(", ")}`, checks: [] };

  let credential: TestCredential | undefined;
  let redact = redactor(secretsOf(plan, env));
  const gateway = await Gateway.start();
  try {
    if (!keyless) {
      credential = await resolveCredential(
        plan,
        env,
        provider.kind === "generated" ? provider.manifest.auth : undefined
      );
      redact = redactor(secretsOf(plan, env, credential));
      const options = plan.options?.(env);
      await gateway.connect(
        provider.id,
        credential,
        options && Object.keys(options).length ? options : undefined
      );
      const listed = await gateway.list(provider.id);
      if (!listed.some((tool) => tool.namespace === provider.id))
        throw new Error("connected provider is missing from GET /tools");
    }
    const checks = await runChecks(
      provider,
      missing.length ? plan.keyless! : plan.checks,
      keyless ? {} : env,
      (op, args) => gateway.call(provider.id, op, args, 30_000)
    );
    for (const result of checks) if (result.detail) result.detail = redact(result.detail);
    if (keyless && checks.some((c) => /HTTP (403|429)/u.test(c.detail ?? ""))) {
      return {
        status: "skipped",
        keyless,
        reason: "The anonymous request quota for this network was exhausted.",
        checks: [],
      };
    }
    const status =
      checks.some((c) => c.status === "failed") || !checks.some((c) => c.status === "passed")
        ? "failed"
        : "passed";
    return { status, ...(keyless ? { keyless } : {}), checks };
  } catch (err) {
    return { status: "failed", reason: redact((err as Error).message).slice(0, 300), checks: [] };
  } finally {
    await gateway.close();
  }
}
