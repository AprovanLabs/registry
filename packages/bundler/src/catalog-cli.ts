import { catalogSummary, runBatch } from "./batch.js";
import { CATALOG_CATEGORIES } from "./gate.js";

const HELP = `Usage:
  pnpm catalog:generate [provider...] [--category <id>]
      Generate allowlisted providers from data/registry.json. Without names,
      generates every entry that is not shipped yet.
  pnpm catalog:refresh [provider...] [--category <id>] [--force]
      Refetch shipped providers and rebuild those whose source changed.
  pnpm catalog:status
      Count shipped providers and operations by category.

Categories: ${CATALOG_CATEGORIES.join(", ")}`;

async function main() {
  const [command, ...args] = process.argv.slice(2).filter((arg) => arg !== "--");
  if (command === "status") {
    console.log(JSON.stringify(await catalogSummary(), null, 2));
    return;
  }
  if ((command !== "generate" && command !== "refresh") || args.includes("--help")) {
    console.log(HELP);
    if (command && !command.includes("help") && !args.includes("--help")) process.exitCode = 1;
    return;
  }
  const providers: string[] = [];
  let category: string | undefined;
  let force = false;
  for (let i = 0; i < args.length; i++) {
    const arg = args[i]!;
    if (arg === "--force") force = true;
    else if (arg === "--category") {
      category = args[++i];
      if (!(CATALOG_CATEGORIES as readonly string[]).includes(category ?? ""))
        throw new Error(
          `Unknown category ${category ?? ""}. Use one of ${CATALOG_CATEGORIES.join(", ")}`
        );
    } else if (arg.startsWith("--")) throw new Error(`Unknown option ${arg}`);
    else providers.push(arg);
  }
  const results = await runBatch({
    mode: command,
    providers,
    category,
    force,
    log: (line) => console.error(line),
  });
  console.log(JSON.stringify(results, null, 2));
  const count = (status: string) => results.filter((r) => r.status === status).length;
  console.error(
    `${count("generated")} generated, ${count("unchanged")} unchanged, ${count("rejected")} rejected`
  );
  for (const r of results)
    if (r.docsRemaining)
      console.error(
        `${r.provider}: ${r.docsRemaining} docs units need pnpm docs:update ${r.provider}`
      );
  if (count("rejected")) process.exitCode = 1;
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
