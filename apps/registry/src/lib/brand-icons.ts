import { existsSync } from "node:fs";
import path from "node:path";
import { withBasePath } from "@/lib/site";

const EXTENSIONS = ["svg", "png", "webp", "ico"];

function brandRoot(): string {
  let dir = path.resolve(process.cwd());
  while (!existsSync(path.join(dir, "apps", "registry", "public"))) {
    const parent = path.dirname(dir);
    if (parent === dir) throw new Error("Could not locate apps/registry/public.");
    dir = parent;
  }
  return path.join(dir, "apps", "registry", "public", "brand");
}

const root = brandRoot();

/** The locally stored brand icon for a provider, or null when none exists. */
export function brandIcon(id: string): string | null {
  const ext = EXTENSIONS.find((candidate) => existsSync(path.join(root, `${id}.${candidate}`)));
  return ext ? withBasePath(`/brand/${id}.${ext}`) : null;
}
