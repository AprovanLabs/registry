import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { assertProviderManifest, isProviderDefinition } from "@utdk/protocol";
import { afterEach, expect, it, vi } from "vitest";
import type { ToolRuntimeMetadataMap } from "./client.js";

const root = path.dirname(fileURLToPath(import.meta.url));
const METHODS = ["get", "post", "put", "patch", "delete", "head", "options", "trace"];

function generated(relative = ""): string[] {
  const dir = path.join(root, relative);
  const found = relative && existsSync(path.join(dir, "metadata.ts")) ? [relative] : [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (
      entry.isDirectory() &&
      !["dist", "node_modules", "types", "__tests__", "common", ".turbo"].includes(entry.name)
    ) {
      found.push(...generated(relative ? `${relative}/${entry.name}` : entry.name));
    }
  }
  return found;
}

const load = (file: string) => import(/* @vite-ignore */ pathToFileURL(path.join(root, file)).href);

afterEach(() => vi.unstubAllGlobals());

it("builds a request for every generated operation and ships a matching manifest", async () => {
  const sent: URL[] = [];
  let reply: unknown = {};
  vi.stubGlobal("fetch", async (url: string, init: RequestInit) => {
    new Request(url, init);
    sent.push(new URL(url));
    return Response.json(reply);
  });
  const failures: string[] = [];

  for (const provider of generated()) {
    const spec = JSON.parse(readFileSync(path.join(root, provider, "openapi.json"), "utf8"));
    const specOperations = Object.values<Record<string, unknown>>(spec.paths ?? {}).reduce(
      (count, item) => count + METHODS.filter((method) => item?.[method]).length,
      0
    );
    const { default: definition } = await load(`${provider}/index.ts`);
    const { toolMetadata } = (await load(`${provider}/metadata.ts`)) as {
      toolMetadata: ToolRuntimeMetadataMap;
    };
    if (!isProviderDefinition(definition))
      throw new Error(`${provider} is not a provider definition`);
    const manifest = await definition.manifest();
    assertProviderManifest(manifest);
    expect(
      manifest.tools.map((tool) => tool.operation),
      provider
    ).toEqual(Object.values(toolMetadata).map((meta) => meta.accessPath.join(".")));
    expect(manifest.tools.length, provider).toBe(specOperations);

    const client = await definition.createClient();
    for (const meta of Object.values(toolMetadata)) {
      reply = meta.graphql ? { data: { [meta.graphql.field]: {} } } : {};
      const operation = meta.accessPath.join(".");
      const args: Record<string, unknown> = {};
      for (const key of meta.pathParameterKeys)
        args[meta.argumentNames?.[`path:${key}`] ?? key] = "x";
      if (meta.bodyKind === "properties") args[meta.bodyPropertyKeys[0]!] ??= "x";
      if (meta.bodyKind === "raw") args.body = "x";
      try {
        await client.call(operation, args);
        const url = sent.pop()!;
        if (url.hostname === "example.com")
          failures.push(`${provider}.${operation}: placeholder host`);
      } catch (error) {
        failures.push(`${provider}.${operation}: ${(error as Error).message}`);
      }
    }
  }

  expect(failures.slice(0, 10)).toEqual([]);
}, 180_000);
