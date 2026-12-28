/**
 * The default catalog builder — WS-2 compat data loaded from the contract
 * packages' `compat.json` documents, plus the LLM chat-provider alias table.
 *
 * The interface data here is NOT a copy: it comes straight from the
 * `@utdk/common/compat` loader. The chat-provider table is transcribed from
 * the product server's `server/workspace/src/llm.ts` (the llm contract declares
 * `compatSource: "chat-provider-registry"`, and this table IS that registry
 * for the standalone server); env overrides (`LLM_<ID>_BASE_URL` /
 * `LLM_<ID>_DEFAULT_MODEL`) are honored the same way.
 */

import { loadBuiltinCompatDocuments } from "./contracts.js";
import { listChatProviders } from "@utdk/llm/providers";
import { loadCompatDocuments } from "@utdk/common/compat";
import type { CompatDocument, CompatEntry } from "@utdk/common/compat";
import type { InterfaceCatalog, InterfaceCompat, InterfaceDef, LlmAlias } from "./types.js";

// ---------------------------------------------------------------------------
// LLM chat-provider aliases
// ---------------------------------------------------------------------------

export { LLM_ADAPTER_MODULE, LLM_ADAPTER_SPECIFIER } from "@utdk/llm/providers";

export function defaultLlmAliases(): LlmAlias[] {
  return listChatProviders();
}

// ---------------------------------------------------------------------------
// Compat documents → interface defs
// ---------------------------------------------------------------------------

/** Pre-instance catalog order; contracts beyond it sort alphabetically after. */
const INTERFACE_ORDER = ["llm", "sql", "sandbox", "vcs", "agent", "stt"];

function toInterfaceCompat(entry: CompatEntry): InterfaceCompat {
  return {
    provider: entry.provider,
    label: entry.label,
    module: entry.module,
    ...(entry.moduleSpecifier !== undefined ? { moduleSpecifier: entry.moduleSpecifier } : {}),
    ...(entry.baseUrl !== undefined ? { baseUrl: entry.baseUrl } : {}),
    ...(entry.defaults !== undefined ? { defaults: entry.defaults } : {}),
    ...(entry.credentialless !== undefined ? { credentialless: entry.credentialless } : {}),
    ...(entry.host !== undefined ? { host: entry.host } : {}),
    ...(entry.unavailable !== undefined ? { unavailable: entry.unavailable } : {}),
    ...(entry.availabilityProbe !== undefined
      ? { availabilityProbe: entry.availabilityProbe }
      : {}),
  };
}

function toInterfaceDef(document: CompatDocument, llmAliases: LlmAlias[]): InterfaceDef {
  return {
    id: document.interface.id,
    label: document.interface.label,
    description: document.interface.description,
    timeoutMs: document.interface.timeoutMs,
    defaultsFor: [...document.interface.defaultsFor],
    compat:
      document.compatSource === "chat-provider-registry"
        ? llmAliases.map((alias) => ({
            provider: alias.id,
            label: alias.label,
            module: alias.module,
            ...(alias.moduleSpecifier ? { moduleSpecifier: alias.moduleSpecifier } : {}),
            ...(alias.baseUrl ? { baseUrl: alias.baseUrl } : {}),
            defaults: { model: alias.defaultModel },
            ...(alias.credentialless !== undefined
              ? { credentialless: alias.credentialless }
              : {}),
            ...(alias.availabilityProbe !== undefined
              ? { availabilityProbe: alias.availabilityProbe }
              : {}),
          }))
        : (document.compat ?? []).map(toInterfaceCompat),
  };
}

/**
 * Build the default catalog from the installed contract packages. Pass a
 * `contractsDir` to point somewhere explicit (tests, unusual layouts).
 */
export function defaultCatalog(options?: { contractsDir?: string }): InterfaceCatalog {
  const llmAliases = defaultLlmAliases();
  const documents = (
    options?.contractsDir ? [...loadCompatDocuments(options.contractsDir).values()] : loadBuiltinCompatDocuments()
  ).sort(
    (left, right) => {
      const l = INTERFACE_ORDER.indexOf(left.interface.id);
      const r = INTERFACE_ORDER.indexOf(right.interface.id);
      if (l !== -1 || r !== -1) {
        return (l === -1 ? INTERFACE_ORDER.length : l) - (r === -1 ? INTERFACE_ORDER.length : r);
      }
      return left.interface.id.localeCompare(right.interface.id);
    },
  );
  return {
    interfaces: documents.map((document) => toInterfaceDef(document, llmAliases)),
    llmAliases,
  };
}
