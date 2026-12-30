import { STRICT_POLICY, type HostAdapter, type ProviderInfo } from "./types.js";

/** Checks that a host adapter answers sensibly. Returns the problems found. */
export async function checkHostAdapter(host: HostAdapter, tenant = "conformance"): Promise<string[]> {
  const problems: string[] = [];
  if (!host.name?.trim()) problems.push("name is empty");
  const policy = { ...STRICT_POLICY, ...host.policy?.(tenant) };
  for (const k of ["rps", "burst", "budget"] as const) {
    const v = policy.limits[k];
    if (v !== undefined && !(v > 0)) problems.push(`limits.${k} must be positive`);
  }
  if (!(policy.maxConnections > 0)) problems.push("maxConnections must be positive");
  if (!(policy.maxResultBytes > 0)) problems.push("maxResultBytes must be positive");
  const samples: ProviderInfo[] = [
    { id: "github", kind: "api", open: false },
    { id: "openrouter", kind: "model", open: false },
    { id: "postgres", kind: "adapter", open: false },
  ];
  for (const s of samples) {
    if (host.offers && typeof host.offers(s) !== "boolean") problems.push(`offers(${s.id}) must return a boolean`);
    const app = await host.oauthApp?.(tenant, s.id);
    if (app && !app.clientId) problems.push(`oauthApp(${s.id}) has no clientId`);
  }
  return problems;
}
