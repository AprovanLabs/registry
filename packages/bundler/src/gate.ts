/** The quality gate every catalog provider passes before it ships. */

import { fillHostParams, type CompiledProvider, type ProviderTransport } from "./compile.js";
import { isObject } from "./spec.js";
import type { RegistryProvider } from "./provider.js";

export const CATALOG_CATEGORIES = [
  "developer-tools",
  "communication",
  "productivity",
  "payments",
  "crm",
  "ai",
  "infrastructure",
  "public-data",
] as const;

export class QualityGateError extends Error {
  constructor(
    readonly provider: string,
    readonly problems: string[]
  ) {
    super(`${provider} failed the quality gate: ${problems.slice(0, 10).join("; ")}`);
    this.name = "QualityGateError";
  }
}

/** Problems with one entry of the curated allowlist. */
export function allowlistProblems(provider: RegistryProvider): string[] {
  const problems: string[] = [];
  const { category, title, description, documentation_url } = provider.metadata ?? {};
  if (!(CATALOG_CATEGORIES as readonly string[]).includes(category ?? ""))
    problems.push(`metadata.category must be one of ${CATALOG_CATEGORIES.join(", ")}`);
  if (!title?.trim()) problems.push("metadata.title is missing");
  if (!description?.trim()) problems.push("metadata.description is missing");
  if (!documentation_url?.startsWith("https://"))
    problems.push("metadata.documentation_url is missing");
  for (const url of [provider.url, ...(provider.ingest?.merge ?? [])]) {
    if (!url || !/^(https|repo):\/\//u.test(url))
      problems.push(`source ${url ?? "(none)"} must use https:// or repo://`);
  }
  if (!provider.provenance?.source || !provider.provenance.originDomain)
    problems.push("provenance.source and provenance.originDomain are required");
  if (!provider.branding?.site?.startsWith("https://")) problems.push("branding.site is missing");
  return problems;
}

export function documentProblems(document: unknown): string[] {
  if (!isObject(document) || (document.openapi === undefined && document.swagger === undefined))
    return ["source is not an OpenAPI or Swagger document"];
  if (!isObject(document.paths)) return ["spec has no paths"];
  return [];
}

const PLACEHOLDER_HOST = /(^|\.)(example\.(com|org|net)|example|localhost|invalid|test|local)$/u;

export function hostProblem(base: string | undefined): string | undefined {
  if (!base) return "no base URL; set baseUrl in data/providers/<provider>.json";
  if (/[{}]/u.test(base.replace(/^([a-z]+:\/\/[^/]*).*$/iu, "$1")))
    return `host has an unfilled placeholder: ${base}`;
  let url: URL;
  try {
    url = new URL(base);
  } catch {
    return `base URL is not absolute: ${base}`;
  }
  if (url.protocol !== "https:") return `host does not use https: ${base}`;
  const host = url.hostname.toLowerCase();
  if (!host.includes(".") || PLACEHOLDER_HOST.test(host) || /^[\d.]+$/u.test(host))
    return `host is not a real upstream: ${host}`;
  return undefined;
}

/** Checks a compiled provider before anything is written. */
export function compiledProblems(
  provider: Pick<RegistryProvider, "keyless">,
  {
    transport,
    manifest,
    clientToolMap,
  }: Pick<CompiledProvider, "transport" | "manifest" | "clientToolMap">
): string[] {
  const defaults = transport.hostDefaults ?? {};
  const hosts = [...clientToolMap.values()].flatMap(({ runtimeMetadata: meta }) => {
    if (!meta.baseUrl) return [];
    const tables = Object.entries(meta.hostParamValues ?? {});
    const values = { ...defaults };
    for (const [param, table] of tables) values[param] = table[defaults[param] ?? ""] ?? "";
    return [
      fillHostParams(meta.baseUrl, values),
      ...tables.flatMap(([param, table]) =>
        Object.values(table).map((value) => fillHostParams(meta.baseUrl!, { ...values, [param]: value }))
      ),
    ];
  });
  return gateProblems(provider, transport, manifest.tools.length, hosts);
}

/** The same checks over facts already extracted from a provider. */
export function gateProblems(
  provider: Pick<RegistryProvider, "keyless">,
  transport: ProviderTransport,
  operations: number,
  operationHosts: string[] = []
): string[] {
  const problems = new Set<string>();
  if (operations === 0) problems.add("spec has no operations");
  const base = transport.baseUrl && fillHostParams(transport.baseUrl, transport.hostDefaults ?? {});
  const host = hostProblem(base);
  if (host) problems.add(host);
  for (const own of operationHosts) {
    const problem = hostProblem(own);
    if (problem) problems.add(problem);
  }
  const keyless = transport.auth?.kind === "none";
  if (provider.keyless && !keyless) problems.add("marked keyless but the spec requires auth");
  if (!provider.keyless && keyless)
    problems.add(
      "no auth found; set auth in data/providers/<provider>.json or mark the entry keyless"
    );
  return [...problems];
}

export function assertGate(provider: string, problems: string[]): void {
  if (problems.length) throw new QualityGateError(provider, problems);
}
