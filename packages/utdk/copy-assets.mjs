import { cp, mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(rootDir, "dist");
const skippedRootFiles = new Set(["package.json", "tsconfig.json"]);
const skippedDirs = new Set(["dist", "node_modules", "__tests__", ".turbo"]);
// GraphQL providers ship their SDL and the NDJSON records behind graphql-index.json.
const assetExtensions = new Set([".json", ".ndjson", ".graphql"]);
// Reviewed claims ship with their Lean laws.
const specExtensions = new Set([".json", ".md", ".lean"]);
const specDirs = new Set(["spec", "shared-spec"]);

async function copyAssets(currentDir, relativeDir = '') {
  const entries = await readdir(currentDir, { withFileTypes: true });

  for (const entry of entries) {
    if (skippedDirs.has(entry.name)) {
      continue;
    }

    const sourcePath = path.join(currentDir, entry.name);
    const relativePath = path.join(relativeDir, entry.name);

    if (entry.isDirectory()) {
      // Provider documentation is for the catalog site and stays out of the package.
      if (entry.name === "docs" && entries.some((sibling) => sibling.name === "manifest.json")) continue;
      await copyAssets(sourcePath, relativePath);
      continue;
    }

    const allowed = relativeDir.split(path.sep).some((dir) => specDirs.has(dir)) ? specExtensions : assetExtensions;
    if (!allowed.has(path.extname(entry.name))) {
      continue;
    }

    if (relativeDir === '' && skippedRootFiles.has(entry.name)) {
      continue;
    }

    const destinationPath = path.join(distDir, relativePath);
    await mkdir(path.dirname(destinationPath), { recursive: true });
    await cp(sourcePath, destinationPath);
  }
}

await copyAssets(rootDir);
