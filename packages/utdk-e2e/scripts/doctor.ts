/** Reports which providers are ready for live checks, without calling any API. */

import { envFileInUse, loadEnv, missingVars } from "../src/env.js";
import { PLANS } from "../src/matrix.js";

const env = loadEnv();
console.log(`credentials: ${envFileInUse() ?? "process environment"}\n`);

let ready = 0;
let planned = 0;
for (const plan of [...PLANS].sort((a, b) => a.id.localeCompare(b.id))) {
  const id = plan.id.padEnd(20);
  if (!plan.checks?.length) {
    console.log(`${id} none     ${plan.skip}`);
    continue;
  }
  planned += 1;
  const missing = missingVars(plan, env);
  if (missing.length === 0) {
    ready += 1;
    console.log(`${id} READY    ${plan.checks.length} checks`);
  } else if (plan.keyless?.length) {
    console.log(
      `${id} keyless  ${plan.keyless.length} public checks; full set needs ${missing.join(", ")}`
    );
  } else {
    console.log(`${id} missing  ${missing.join(", ")}`);
  }
}
console.log(`\n${ready}/${planned} providers ready for live checks.`);
