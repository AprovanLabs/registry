/**
 * Declarations for the client catalogue.
 *
 * The transpile-only build (build.mjs) emits no types. By default only the
 * generic client gets declarations, which is all workspace consumers need.
 * `--all` runs tsc over the whole catalogue and emits every provider's `.d.ts`
 * on top of the transpiled output; the publish workflow uses that mode.
 */

import { spawnSync } from "node:child_process";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const all = process.argv.includes("--all");

const args = all
  ? ["-p", "tsconfig.json", "--declaration", "--emitDeclarationOnly"]
  : [
      "client.ts",
      "--declaration",
      "--emitDeclarationOnly",
      "--outDir",
      "dist",
      "--module",
      "esnext",
      "--moduleResolution",
      "bundler",
      "--target",
      "es2022",
      "--skipLibCheck",
      "--strict",
    ];

const result = spawnSync("tsc", args, { cwd: rootDir, stdio: "inherit", shell: true });

if (result.status !== 0) {
  process.stderr.write("[utdk] failed to emit client declarations\n");
  process.exit(result.status ?? 1);
}
