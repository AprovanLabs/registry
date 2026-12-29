/**
 * Checks operation claims: compiles their Lean laws and judges real calls with them.
 *
 *   claims.ts           fail on stale claims, violations, or results unlike the recorded ones
 *   claims.ts --write   approve the current claims, regenerate API types, and record results
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import type { ClaimsIndex, ClaimTest, OperationClaim } from "@utdk/protocol";
import { Gateway } from "../src/gateway.js";
import { Lean } from "../src/claims/lean.js";
import { observationLiteral, PROPERTIES } from "../src/claims/properties.js";
import {
  breaks,
  condition,
  INDEX,
  judge,
  loadSpec,
  readIndex,
  specModules,
  staleClaims,
} from "../src/claims/spec.js";
import { ENVIRONMENTS } from "../src/claims/suites.js";

const write = process.argv.includes("--write");
const failures: string[] = [];
const pending: Array<[string, string]> = [];
const ORDER = [
  "id",
  "summary",
  "text",
  "implementation",
  "property",
  "when",
  "requires",
  "source",
  "law",
  "tests",
  "consequences",
  "lean",
];
const order = (claim: OperationClaim) =>
  Object.fromEntries(
    ORDER.filter((k) => k in claim).map((k) => [k, claim[k as keyof OperationClaim]])
  ) as unknown as OperationClaim;

const specs = [];
for (const env of ENVIRONMENTS) {
  for (const [module, { implementation }] of Object.entries(env.modules)) {
    const spec = await loadSpec(module, implementation);
    specs.push({ env, spec, previous: readIndex(spec) });
    if (!write)
      for (const key of staleClaims(spec))
        failures.push(`${module} ${key} changed since it was approved`);
  }
}
for (const module of specModules())
  if (!specs.some((s) => s.spec.module === module))
    failures.push(`${module} has claims but no test environment`);
if (failures.length) {
  for (const f of failures) console.error(`FAIL ${f}`);
  console.error("Review the claims, then run: pnpm --filter @utdk/e2e claims --write");
  process.exit(1);
}

const lean = await Lean.compile(new Map(specs.flatMap(({ spec }) => [...spec.modules])));
try {
  const shared = Object.values(PROPERTIES);
  const lenient = await lean.evaluate(
    ["Properties"],
    shared.map((p) => `Utdk.${p.law} ${observationLiteral(p, p.violation)}`)
  );
  shared.forEach((p, i) => lenient[i] && failures.push(`${p.law} accepts its violation`));

  for (const env of ENVIRONMENTS) {
    const db = await env.start();
    const gateway = await Gateway.start();
    try {
      const procedures = await env.setup(db.url, gateway);
      const unused = new Set(Object.keys(procedures));
      for (const { spec, previous } of specs.filter((s) => s.env === env)) {
        const index: ClaimsIndex = {
          version: 1,
          module: spec.module,
          operations: {},
          approved: {},
        };
        for (const one of spec.claims) {
          const { claim, law } = one;
          const id = `${spec.module} ${one.key}`;
          index.approved![one.key] = one.hash;
          (index.operations[one.operation] ??= []).push(claim);
          if (!law) continue;
          const procedure = procedures[id];
          unused.delete(id);
          if (!procedure) {
            failures.push(`${id} has no test procedure`);
            continue;
          }
          const property = PROPERTIES[law.property]!;
          Object.assign(claim, await condition(lean, law));
          const cases = await procedure.run();
          const verdicts = await lean.evaluate(
            [law.module],
            cases.flatMap((c) => [judge(law, c.args, c.seen), breaks(law, c.args)])
          );
          const violations = cases.filter((_, i) => !verdicts[2 * i]);
          if (!cases.length || cases.some((_, i) => verdicts[2 * i + 1]))
            failures.push(`${id} tests calls its law does not cover`);
          if (violations.length)
            failures.push(
              `${id}: ${violations.length} of ${cases.length} cases failed, e.g. ${JSON.stringify(violations[0]!.seen)}`
            );
          const result: ClaimTest = {
            environment: env.environment,
            kind: env.kind,
            procedure: procedure.procedure ?? property.procedure,
            cases: cases.length,
            violations: violations.length,
            ...(procedure.caveat ? { caveat: procedure.caveat } : {}),
          };
          claim.tests = [result];
          index.operations[one.operation]!.splice(-1, 1, order(claim));
          console.log(
            `${violations.length ? "FAIL" : "ok  "} ${id} (${cases.length} cases on ${env.environment})`
          );
        }
        if (write)
          pending.push(
            [spec.apiFile, spec.api],
            [join(spec.dir, INDEX), `${JSON.stringify(index, null, 2)}\n`]
          );
        else if (JSON.stringify(index) !== JSON.stringify(previous))
          failures.push(`${spec.module}: results differ from ${INDEX}`);
      }
      for (const id of unused) failures.push(`${id} is tested but no claim uses it`);
    } finally {
      await gateway.close();
      await db.stop();
    }
  }
} finally {
  lean.close();
}

for (const f of failures) console.error(`FAIL ${f}`);
if (failures.length) process.exitCode = 1;
else {
  for (const [file, content] of pending) {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, content);
  }
  if (write) console.log(`wrote ${pending.length} files`);
}
