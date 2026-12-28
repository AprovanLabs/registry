/**
 * Declarations for the client catalogue.
 *
 * The transpile-only build (build.mjs) emits no types. This runs tsc over the
 * whole catalogue and emits every provider's `.d.ts` on top of the transpiled
 * output.
 */

import { spawnSync } from "node:child_process";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const rootDir = path.dirname(fileURLToPath(import.meta.url));

const result = spawnSync("tsc", ["-p", "tsconfig.json", "--declaration", "--emitDeclarationOnly"], {
  cwd: rootDir,
  stdio: "inherit",
  shell: true,
});

if (result.status !== 0) {
  process.stderr.write("[utdk] failed to emit client declarations\n");
  process.exit(result.status ?? 1);
}
