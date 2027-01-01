/** The part of the catalog an embedding host implements itself. */
import { assertToolDescriptor, type ToolDescriptor } from "@utdk/protocol";
import { builtinContractDescriptors } from "../catalog/contracts.js";
import type { HostImplementation } from "../catalog/host.js";
import { findInterface, type InterfaceCatalog, type InterfaceCompat, type InterfaceDef } from "../catalog/types.js";
import { titleOf } from "./forms.js";
import type { HostInterface } from "./types.js";

const ID = /^[a-z][a-z0-9-]{0,39}$/u;
const PROVIDER = /^[a-z0-9][a-z0-9._/-]{0,79}$/u;

/** Adds a host's own entries to the catalog. */
export function extendCatalog(full: InterfaceCatalog, extra: readonly HostInterface[], taken: ReadonlySet<string>): InterfaceCatalog {
  const interfaces = [...full.interfaces];
  for (const given of extra) {
    const { id } = given;
    if (typeof id !== "string" || !ID.test(id) || id === "mcp") throw new Error(`interfaces: "${id}" is not a usable interface id`);
    if (id === "llm") throw new Error("interfaces: llm takes no host entries");
    const at = interfaces.findIndex((i) => i.id === id);
    if (at < 0 && (taken.has(id) || full.llmAliases.some((a) => a.id === id))) throw new Error(`interfaces: ${id} is already a provider`);
    const def: InterfaceDef =
      at < 0
        ? {
            id,
            label: given.label ?? titleOf(id),
            description: given.description ?? "",
            timeoutMs: given.timeoutMs ?? 60_000,
            defaultsFor: [...(given.defaultsFor ?? [])],
            compat: [],
          }
        : interfaces[at]!;
    const compat = [...def.compat];
    for (const c of given.compat ?? []) {
      if (typeof c.provider !== "string" || !PROVIDER.test(c.provider)) throw new Error(`interfaces: "${c.provider}" is not a usable provider id`);
      if (compat.some((e) => e.provider === c.provider)) throw new Error(`interfaces: ${id} already has ${c.provider}`);
      const entry: InterfaceCompat = {
        provider: c.provider,
        label: c.label ?? titleOf(c.provider),
        module: c.provider,
        host: true,
        ...(c.credentialless === false ? {} : { credentialless: true }),
        ...(c.defaults ? { defaults: c.defaults } : {}),
      };
      compat.push(entry);
    }
    const next = { ...def, compat };
    if (at < 0) interfaces.push(next);
    else interfaces[at] = next;
  }
  return { ...full, interfaces };
}

/** What a host implementation offers. */
export function hostedTools(h: HostImplementation): ToolDescriptor[] {
  const own = h.tools ?? (Array.isArray(h.module?.["tools"]) ? (h.module["tools"] as ToolDescriptor[]) : undefined);
  const tools = own?.length ? own.map((t) => ({ ...t, namespace: h.interface })) : builtinContractDescriptors(h.interface);
  return tools;
}

export function checkHosted(catalog: InterfaceCatalog, implementations: readonly HostImplementation[]): void {
  for (const h of implementations) {
    if (!findInterface(catalog, h.interface)) continue; // HostImplementations reports it.
    const tools = hostedTools(h);
    if (!tools.length) throw new Error(`hostImplementations: ${h.interface}/${h.provider} needs tools`);
    for (const t of tools) assertToolDescriptor(t);
  }
}
