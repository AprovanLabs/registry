/** The contract packages this server ships with. */

import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import path from "node:path";
import { agentToolDescriptors } from "@utdk/agent";
import { parseCompatDocument, type CompatDocument } from "@utdk/common/compat";
import { eventsToolDescriptors } from "@utdk/events";
import { keyvalueToolDescriptors } from "@utdk/keyvalue";
import { llmToolDescriptors } from "@utdk/llm";
import type { ToolDescriptor } from "@utdk/protocol";
import { rulesToolDescriptors } from "@utdk/rules";
import { NO_CAPABILITIES, sandboxToolDescriptors } from "@utdk/sandbox";
import { sqlToolDescriptors } from "@utdk/sql";
import { sttToolDescriptors } from "@utdk/stt";
import { telemetryToolDescriptors } from "@utdk/telemetry";
import { vcsToolDescriptors } from "@utdk/vcs";
import { vfsToolDescriptors } from "@utdk/vfs";

const CONTRACT_DESCRIPTOR_FACTORIES: Record<string, () => ToolDescriptor[]> = {
  agent: () => agentToolDescriptors("agent", { interfaceNamespace: true }),
  events: () => eventsToolDescriptors("events"),
  keyvalue: () => keyvalueToolDescriptors("keyvalue"),
  llm: () => llmToolDescriptors("llm", { interfaceNamespace: true }),
  rules: () => rulesToolDescriptors("rules"),
  sandbox: () => sandboxToolDescriptors("sandbox", { label: "the bound sandbox host", capabilities: NO_CAPABILITIES }),
  sql: () => sqlToolDescriptors("sql", { placeholder: "backend-specific", params: "positional", connectionOptions: [] }),
  stt: () => sttToolDescriptors("stt", { interfaceNamespace: true }),
  telemetry: () => telemetryToolDescriptors("telemetry"),
  vcs: () => vcsToolDescriptors("vcs"),
  vfs: () => vfsToolDescriptors("vfs"),
};

export const BUILTIN_CONTRACTS: readonly string[] = Object.keys(CONTRACT_DESCRIPTOR_FACTORIES);

/** Binding-neutral descriptors of a built-in contract. */
export function builtinContractDescriptors(id: string): ToolDescriptor[] {
  return Object.hasOwn(CONTRACT_DESCRIPTOR_FACTORIES, id) ? CONTRACT_DESCRIPTOR_FACTORIES[id]!() : [];
}

/**
 * Each contract's compat document, resolved package by package so isolated
 * installs such as pnpm's still find every one.
 */
export function loadBuiltinCompatDocuments(): CompatDocument[] {
  const require = createRequire(import.meta.url);
  return BUILTIN_CONTRACTS.map((id) => {
    const root = path.resolve(require.resolve(`@utdk/${id}`), "..", "..");
    const file = path.join(root, "compat.json");
    return parseCompatDocument(JSON.parse(readFileSync(file, "utf8")), file);
  });
}
