#!/usr/bin/env node
/**
 * Verifies that every file a package's `exports` map points at, and the data
 * files the runtime reads from disk, exist in its packed tarball.
 * Usage: node scripts/check-package.mjs <package-dir>...
 */

import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import process from "node:process";

function exportTargets(node, out = new Set()) {
  if (typeof node === "string") {
    out.add(node.replace(/^\.\//u, ""));
  } else if (node && typeof node === "object") {
    for (const value of Object.values(node)) exportTargets(value, out);
  }
  return out;
}

function wildcard(pattern) {
  const escaped = pattern.replace(/[.+?^${}()|[\]\\]/gu, "\\$&").replaceAll("*", ".+");
  return new RegExp(`^${escaped}$`, "u");
}

function checkPackage(dir) {
  const manifest = JSON.parse(readFileSync(path.join(dir, "package.json"), "utf8"));
  const outDir = mkdtempSync(path.join(tmpdir(), "check-package-"));
  try {
    execFileSync("pnpm", ["pack", "--pack-destination", outDir], {
      cwd: dir,
      stdio: ["ignore", "ignore", "inherit"],
      env: { ...process.env, npm_config_ignore_scripts: "true" },
    });
    const tarball = readdirSync(outDir).find((file) => file.endsWith(".tgz"));
    if (!tarball) throw new Error(`pnpm pack produced no tarball for ${manifest.name}`);
    const packed = execFileSync("tar", ["-tzf", path.join(outDir, tarball)], {
      encoding: "utf8",
      maxBuffer: 64 * 1024 * 1024,
    })
      .split("\n")
      .filter(Boolean)
      .map((file) => file.replace(/^package\//u, ""));
    const files = new Set(packed);

    const targets = [...exportTargets(manifest.exports ?? manifest.main)];
    for (const file of packed) {
      if (file.endsWith("/graphql-index.json")) {
        targets.push(file.replace(/graphql-index\.json$/u, "graphql-index.ndjson"));
      }
    }
    if (readdirSync(dir).includes("compat.json")) targets.push("compat.json");
    const missing = targets.filter((target) =>
      target.includes("*") ? !packed.some((file) => wildcard(target).test(file)) : !files.has(target),
    );

    if (missing.length > 0) {
      console.error(`${manifest.name}: ${missing.length} export target(s) missing from the tarball`);
      for (const target of missing.slice(0, 10)) console.error(`  ${target}`);
      return false;
    }
    const declarations = packed.filter((file) => file.endsWith(".d.ts")).length;
    console.log(
      `${manifest.name}@${manifest.version}: ${targets.length} export targets present, ${declarations} .d.ts files, ${packed.length} files`,
    );
    return true;
  } finally {
    rmSync(outDir, { recursive: true, force: true });
  }
}

const dirs = process.argv.slice(2);
if (dirs.length === 0) {
  console.error("Usage: node scripts/check-package.mjs <package-dir>...");
  process.exit(2);
}
const results = dirs.map((dir) => checkPackage(path.resolve(dir)));
process.exit(results.every(Boolean) ? 0 : 1);
