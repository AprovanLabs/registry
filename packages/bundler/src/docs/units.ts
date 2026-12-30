import { createHash } from "node:crypto";
import {
  SECTION_KINDS,
  callRank,
  defaultGroups,
  isRecord,
  operationUnitId,
  resultProperties,
  typeOf,
  type SectionKind,
  type StoredUnit,
  type Unit,
} from "@utdk/docs";
import type { JsonSchema, ProviderManifest, ToolDescriptor } from "@utdk/protocol";

export function canonical(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(canonical).join(",")}]`;
  if (isRecord(value)) {
    return `{${Object.keys(value)
      .filter((key) => value[key] !== undefined)
      .sort()
      .map((key) => `${JSON.stringify(key)}:${canonical(value[key])}`)
      .join(",")}}`;
  }
  return JSON.stringify(value) ?? "null";
}

export function hashOf(value: unknown): string {
  return createHash("sha256").update(canonical(value)).digest("hex").slice(0, 24);
}

export type UnitKey = { promptVersion: string; model: string };

function header(manifest: ProviderManifest) {
  // Sign-in endpoints are for gateways and stay out of the generated docs.
  const { tools: _tools, oauth: _oauth, ...rest } = manifest;
  return rest;
}

function paginationStyles(manifest: ProviderManifest) {
  const styles = new Map<string, unknown>();
  for (const tool of manifest.tools) {
    if (tool.pagination) styles.set(canonical(tool.pagination), tool.pagination);
  }
  return [...styles.keys()].sort().map((key) => styles.get(key));
}

/**
 * Section units depend on the provider header and the set of operation names.
 * Operation units depend on one descriptor. A change inside one descriptor
 * therefore touches that operation and any section that cites it.
 */
function sectionInputs(kind: SectionKind, manifest: ProviderManifest): unknown {
  const names = manifest.tools.map((tool) => tool.operation).sort();
  switch (kind) {
    case "authentication":
      return { provider: header(manifest) };
    case "concepts":
      return { provider: header(manifest), pagination: paginationStyles(manifest) };
    case "groups":
      return { namespace: manifest.namespace, operations: names };
    default:
      return { provider: header(manifest), operations: names };
  }
}

function overviewContext(manifest: ProviderManifest) {
  const byName = new Map(manifest.tools.map((tool) => [tool.operation, tool]));
  const limit = manifest.tools.length > 300 ? 80 : 160;
  return {
    provider: header(manifest),
    operationCount: manifest.tools.length,
    groups: defaultGroups(manifest.namespace, manifest.tools).map((group) => ({
      id: group.id,
      title: group.title,
      operations: group.operations.map((operation) => ({
        operation,
        effect: byName.get(operation)!.effect,
        summary: byName.get(operation)!.summary.slice(0, limit),
      })),
    })),
  };
}

/** Picks candidate examples for quickstart and guides with their input schemas. */
function sampleOperations(manifest: ProviderManifest, max: number): unknown[] {
  const byName = new Map(manifest.tools.map((tool) => [tool.operation, tool]));
  const queues = defaultGroups(manifest.namespace, manifest.tools)
    .sort((a, b) => b.operations.length - a.operations.length || a.id.localeCompare(b.id))
    .map((group) => {
      const tools = group.operations.map((operation) => byName.get(operation)!);
      const ranked = [...tools].sort((a, b) => callRank(a) - callRank(b));
      const reads = ranked.filter((tool) => tool.effect === "observation");
      const writes = ranked.filter((tool) => tool.effect === "action");
      const mixed: ToolDescriptor[] = [];
      while (mixed.length < 6 && (reads.length || writes.length)) {
        mixed.push(
          ...[reads.shift(), writes.shift()].filter((tool): tool is ToolDescriptor => !!tool)
        );
      }
      return mixed;
    });
  const picked: ToolDescriptor[] = [];
  while (picked.length < max && queues.some((queue) => queue.length)) {
    for (const queue of queues) {
      const next = queue.shift();
      if (next && picked.length < max) picked.push(next);
    }
  }
  return picked.map(({ outputSchema, namespace: _ns, claims: _claims, ...tool }) => ({
    ...tool,
    inputSchema: trimSchema(tool.inputSchema),
    ...(outputSchema ? { result: resultShape(outputSchema) } : {}),
  }));
}

/** A compact view of what a call resolves to. */
function resultShape(schema: JsonSchema): unknown {
  const props = Object.entries(resultProperties(schema));
  if (!props.length) return typeOf(schema, 1);
  return Object.fromEntries(props.map(([name, prop]) => [name, typeOf(prop, 0)]));
}

/** Shortens long enums and descriptions shown to the agent. Validation uses the full schema. */
export function trimSchema(schema: unknown): unknown {
  if (Array.isArray(schema)) return schema.map(trimSchema);
  if (!isRecord(schema)) return schema;
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(schema)) {
    if (key === "description" && typeof value === "string") out[key] = value.slice(0, 160);
    else if (key === "enum" && Array.isArray(value) && value.length > 8) {
      out.enum = value.slice(0, 8);
      out.enumTotal = value.length;
    } else if (key === "properties" && isRecord(value)) {
      out[key] = Object.fromEntries(Object.entries(value).map(([k, v]) => [k, trimSchema(v)]));
    } else
      out[key] = key === "default" || key === "const" || key === "enum" ? value : trimSchema(value);
  }
  return out;
}

function sectionContext(kind: SectionKind, manifest: ProviderManifest): unknown {
  const base = overviewContext(manifest);
  switch (kind) {
    case "authentication":
      return { provider: header(manifest) };
    case "concepts": {
      const webhookish = manifest.tools
        .filter((tool) => /webhook|hook|subscription|event/iu.test(tool.operation))
        .slice(0, 20)
        .map((tool) => ({ operation: tool.operation, summary: tool.summary }));
      return {
        provider: header(manifest),
        pagination: paginationStyles(manifest),
        relatedOperations: webhookish,
      };
    }
    case "groups":
      return {
        namespace: manifest.namespace,
        suggestedGroups: base.groups,
      };
    case "overview":
      return base;
    case "quickstart":
      return { provider: header(manifest), candidates: sampleOperations(manifest, 16) };
    case "guides":
      return { ...base, candidates: sampleOperations(manifest, 50) };
  }
}

export function buildUnits(manifest: ProviderManifest, key: UnitKey): Unit[] {
  if (manifest.tools.length === 0) return [];
  const keyed = (id: string, inputs: unknown) => hashOf({ id, inputs, ...key });
  const sections: Unit[] = SECTION_KINDS.map((kind) => {
    const inputs = sectionInputs(kind, manifest);
    return {
      id: kind,
      kind,
      hash: keyed(kind, inputs),
      inputs,
      context: sectionContext(kind, manifest),
    };
  });
  const operations: Unit[] = manifest.tools.map((tool) => {
    const id = operationUnitId(tool.operation);
    const { namespace: _ns, outputSchema, claims, ...rest } = tool;
    // Reviewed claims are printed verbatim by the renderer. The writer sees them as fixed facts.
    const fixed = claims
      ? {
          fixedClaims: {
            note: "These statements already appear beside this operation. Do not repeat or contradict them.",
            statements: claims.map((claim) => claim.text),
          },
        }
      : {};
    return {
      id,
      kind: "operation",
      hash: claims ? keyed(id, { ...rest, outputSchema, fixed }) : keyed(id, tool),
      inputs: tool,
      context: {
        ...rest,
        ...fixed,
        inputSchema: trimSchema(tool.inputSchema),
        ...(outputSchema ? { result: resultShape(outputSchema) } : {}),
      },
    };
  });
  return [...sections, ...operations];
}

/** Operation names a section's content cites through `call.operation`. */
export function citedOperations(content: unknown): string[] {
  const found = new Set<string>();
  const walk = (value: unknown) => {
    if (Array.isArray(value)) value.forEach(walk);
    else if (isRecord(value)) {
      if (typeof value.operation === "string" && isRecord(value.args)) found.add(value.operation);
      for (const [key, child] of Object.entries(value)) if (key !== "args") walk(child);
    }
  };
  walk(content);
  return [...found].sort();
}

export function refsHash(manifest: ProviderManifest, content: unknown): string | undefined {
  const cited = citedOperations(content);
  if (!cited.length) return undefined;
  const byName = new Map(manifest.tools.map((tool) => [tool.operation, tool]));
  return hashOf(cited.map((operation) => byName.get(operation) ?? { operation, missing: true }));
}

export function staleReason(
  unit: Unit,
  stored: StoredUnit | undefined,
  manifest: ProviderManifest
): string | undefined {
  if (!stored) return "new";
  if (stored.hash !== unit.hash) return "inputs changed";
  if (stored.refs !== refsHash(manifest, stored.content)) return "cited operation changed";
  return undefined;
}
