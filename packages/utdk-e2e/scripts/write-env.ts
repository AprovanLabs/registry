/**
 * Generates the credential scaffold from the verification matrix.
 *
 *   env:scaffold                            writes .env.example
 *   env:scaffold --env                      also writes .env if absent
 *   env:scaffold --from-ssm [--force]       writes .env from SSM
 */

import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { PACKAGE_ROOT } from "../src/catalog.js";
import { declaredVars } from "../src/env.js";
import { optionalVars, PLANS, requiredVars } from "../src/matrix.js";
import { fetchFromSsm } from "../src/ssm-env.js";

function render(values: Record<string, string> = {}): string {
  const lines = [
    "# UTDK live verification credentials.",
    "#",
    "# Generated from packages/utdk-e2e/src/matrix.ts by:",
    "#   pnpm --filter @utdk/e2e env:scaffold",
    "#",
    "# Copy to .env in this directory. A provider with blank variables is",
    "# skipped. Check readiness with: pnpm --filter @utdk/e2e doctor",
    "",
  ];
  const seen = new Set<string>();
  for (const plan of [...PLANS].sort((a, b) => a.id.localeCompare(b.id))) {
    const names = [...new Set([...requiredVars(plan), ...optionalVars(plan)])].filter(
      (name) => !seen.has(name)
    );
    if (!names.length) continue;
    lines.push(`# ${plan.id}`);
    if (plan.credentialUrl) lines.push(`# Obtain: ${plan.credentialUrl}`);
    if (plan.credentialHint) lines.push(`# ${plan.credentialHint}`);
    for (const name of names) {
      seen.add(name);
      lines.push(`${name}=${values[name] ?? ""}`);
    }
    lines.push("");
  }
  return lines.join("\n");
}

const args = process.argv.slice(2);
const fromSsm = args.includes("--from-ssm");
const envPath = join(PACKAGE_ROOT, ".env");

if (fromSsm) {
  if (existsSync(envPath) && !args.includes("--force"))
    throw new Error(`${envPath} exists; pass --force to replace it`);
  const names = declaredVars();
  const values = await fetchFromSsm(names);
  writeFileSync(envPath, render(values), { encoding: "utf8", mode: 0o600 });
  console.log(
    `wrote ${envPath}: ${Object.keys(values).length}/${names.length} variables resolved from SSM`
  );
} else {
  writeFileSync(join(PACKAGE_ROOT, ".env.example"), render());
  console.log(`wrote ${join(PACKAGE_ROOT, ".env.example")}`);
  if (args.includes("--env")) {
    if (existsSync(envPath)) console.log(`skipped ${envPath}: already exists`);
    else writeFileSync(envPath, render(), { mode: 0o600 });
  }
}
