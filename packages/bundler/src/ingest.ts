/** Prepares freshly fetched vendor specs: merging, selection, and slimming. */

import {
  deref,
  getRefTarget,
  isObject,
  normalizeOpenApiDocument,
  OPERATION_METHODS,
} from "./spec.js";
import type { RegistryProviderIngest } from "./provider.js";
import type { OpenAPIV3 } from "openapi-types";

type AnyObject = Record<string, any>;

const METHODS = new Set<string>(OPERATION_METHODS);
/** Keys whose children are named by the spec author, so names are never stripped. */
const NAME_MAPS = new Set([
  "properties",
  "patternProperties",
  "dependentSchemas",
  "$defs",
  "definitions",
  "content",
  "headers",
  "variables",
  "encoding",
  "responses",
  "links",
  "callbacks",
  "mapping",
  "scopes",
  "schemas",
  "parameters",
  "requestBodies",
  "securitySchemes",
  "pathItems",
  "paths",
  "flows",
]);
/** Keys whose values are data rather than structure. */
const DATA_KEYS = new Set(["default", "enum", "const"]);
const KEPT_EXTENSIONS = new Set(["x-multi-segment", "x-icon", "x-logo"]);

function escapeSegment(name: string): string {
  return name.replace(/~/gu, "~0").replace(/\//gu, "~1");
}

const componentRef = /^#\/components\/([^/]+)\/([^/]+)(.*)$/u;

function decodeSegment(segment: string): string {
  const raw = segment.replace(/~1/gu, "/").replace(/~0/gu, "~");
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

function mapRefs(value: unknown, rename: (ref: string) => string): unknown {
  if (Array.isArray(value)) return value.map((item) => mapRefs(item, rename));
  if (!isObject(value)) return value;
  return Object.fromEntries(
    Object.entries(value).map(([key, item]) => {
      if (key === "$ref" && typeof item === "string") return [key, rename(item)];
      if (key === "discriminator" && isObject(item) && isObject(item.mapping)) {
        const mapping = Object.fromEntries(
          Object.entries(item.mapping).map(([k, v]) => [k, typeof v === "string" ? rename(v) : v])
        );
        return [key, { ...item, mapping }];
      }
      return [key, mapRefs(item, rename)];
    })
  );
}

/** Merges several documents for one API. Conflicting components are namespaced. */
export function mergeDocuments(documents: AnyObject[]): AnyObject {
  const [first, ...rest] = documents;
  if (!first) throw new Error("No documents to merge");
  const merged: AnyObject = structuredClone(first);
  merged.paths ??= {};
  merged.components ??= {};
  rest.forEach((original, index) => {
    const next: AnyObject = structuredClone(original);
    const prefix = `part${index + 2}_`;
    const renames = new Map<string, string>();
    // A conflict anywhere in a part can reach its other components, so the
    // whole part is namespaced.
    const groups = Object.entries<AnyObject>(next.components ?? {}).filter(
      ([group, entries]) => group !== "securitySchemes" && isObject(entries)
    );
    const conflicts = groups.some(([group, entries]) =>
      Object.entries(entries).some(([name, entry]) => {
        const existing = merged.components[group]?.[name];
        return existing !== undefined && JSON.stringify(existing) !== JSON.stringify(entry);
      })
    );
    if (conflicts) {
      for (const [group, entries] of groups)
        for (const name of Object.keys(entries)) renames.set(`${group}/${name}`, prefix + name);
    }
    const renamedName = (group: string, name: string) => renames.get(`${group}/${name}`) ?? name;
    const doc = (
      renames.size
        ? mapRefs(next, (ref) => {
            const match = componentRef.exec(ref);
            if (!match) return ref;
            const [, group, segment, tail] = match as unknown as [string, string, string, string];
            const name = decodeSegment(segment);
            return `#/components/${group}/${escapeSegment(renamedName(group, name))}${tail}`;
          })
        : next
    ) as AnyObject;
    for (const [route, item] of Object.entries<AnyObject>(doc.paths ?? {})) {
      const target = (merged.paths[route] ??= {});
      for (const [key, value] of Object.entries<AnyObject>(item)) {
        if (METHODS.has(key) && isObject(value) && !value.security && doc.security)
          value.security = doc.security;
        target[key] ??= value;
      }
    }
    for (const [group, entries] of Object.entries<AnyObject>(doc.components ?? {})) {
      if (!isObject(entries)) continue;
      const target = (merged.components[group] ??= {});
      for (const [name, entry] of Object.entries(entries))
        target[renamedName(group, name)] ??= entry;
    }
  });
  return merged;
}

function strip(value: unknown, names = false): unknown {
  if (Array.isArray(value)) return value.map((item) => strip(item));
  if (!isObject(value)) return value;
  const out: AnyObject = {};
  for (const [key, item] of Object.entries(value)) {
    if (names) {
      out[key] = strip(item);
      continue;
    }
    if (key === "example" || key === "examples" || key === "xml") continue;
    if (key.startsWith("x-") && !KEPT_EXTENSIONS.has(key)) continue;
    if (DATA_KEYS.has(key) || key === "security" || key === "scopes" || key === "mapping") {
      out[key] = item;
      continue;
    }
    out[key] = strip(item, NAME_MAPS.has(key) && !Array.isArray(item));
  }
  return out;
}

/** Removes components nothing reachable refers to. */
function prune(doc: AnyObject): AnyObject {
  if (!isObject(doc.components)) return doc;
  const used = new Set<string>();
  const queue: unknown[] = [];
  const visit = (value: unknown): void => {
    if (Array.isArray(value)) {
      for (const item of value) visit(item);
      return;
    }
    if (!isObject(value)) return;
    for (const [key, item] of Object.entries(value)) {
      if (key === "$ref" && typeof item === "string") reach(item);
      else if (key === "discriminator" && isObject(item) && isObject(item.mapping)) {
        for (const target of Object.values(item.mapping))
          if (typeof target === "string") reach(target);
      } else visit(item);
    }
  };
  const reach = (ref: string): void => {
    const match = componentRef.exec(ref);
    const group = match ? match[1]! : "schemas";
    const name = match ? decodeSegment(match[2]!) : ref;
    const id = `${group}/${name}`;
    const target = doc.components[group]?.[name];
    if (target === undefined || used.has(id)) return;
    used.add(id);
    queue.push(target);
  };
  visit(doc.paths);
  while (queue.length) visit(queue.pop());
  const components: AnyObject = {};
  for (const [group, entries] of Object.entries<AnyObject>(doc.components)) {
    if (group === "securitySchemes" || !isObject(entries)) {
      components[group] = entries;
      continue;
    }
    const kept = Object.entries(entries).filter(([name]) => used.has(`${group}/${name}`));
    if (kept.length) components[group] = Object.fromEntries(kept);
  }
  return { ...doc, components };
}

const ACTIONS =
  /^(search|query|merge|cancel|archive|upsert|read|create|update|delete|approve|decline|run|stop|revoke|verify|export|import|count|trigger|diff|reprocess)$/iu;
const NOISE = /^(api|rest|apis|v\d+(\.\d+)*|v\d+(alpha|beta)\d*|\d{4}-\d\d(-\d\d)?|\d{8,})$/iu;
const words = (text: string) =>
  text
    .replace(/['’]/gu, "")
    .replace(/([a-z0-9])([A-Z])/gu, "$1 $2")
    .split(/[^A-Za-z0-9]+/u)
    .filter(Boolean);
const pascal = (text: string) =>
  words(text)
    .map((w) => w[0]!.toUpperCase() + w.slice(1).toLowerCase())
    .join("");
const camel = (text: string) => {
  const p = pascal(text);
  const c = p.charAt(0).toLowerCase() + p.slice(1);
  return /^\d/u.test(c) ? `v${p}` : c;
};

/** Derives `group/action` from a method and path. */
export function groupedOperationId(
  method: string,
  route: string,
  skip: string[] = [],
  listsChildren = false
): string {
  const segments = route
    .split(/[/:]/u)
    .map((s) => s.replace(/\.(json|html|xml)$/iu, ""))
    .filter((s) => s && !NOISE.test(s) && !skip.includes(s));
  const isId = (s: string | undefined) => Boolean(s && /^\{[^}]+\}$/u.test(s));
  const literal = (s: string) => s.replace(/\{[^}]+\}/gu, " ");
  const start = segments.findIndex((s) => !isId(s));
  const group = camel(literal(segments[start] ?? "root")) || "root";
  const rest = segments
    .slice(start + 1)
    .filter((s) => start >= 0 && !isId(s))
    .map(literal);
  const member = isId(segments.at(-1)) && !(listsChildren && !rest.length);
  const verb = method.toUpperCase();
  const leaf = rest.at(-1) ?? "";
  // `POST /orders/{id}/cancel` and `POST /orders/search` are actions on the parent.
  if (
    verb === "POST" &&
    !member &&
    rest.length &&
    (ACTIONS.test(leaf) || (isId(segments.at(-2)) && !/s$/u.test(leaf)))
  ) {
    if (rest.at(-2) === "batch")
      return `${group}/batch${pascal(leaf)}${rest.slice(0, -2).map(pascal).join("")}`;
    return `${group}/${camel(leaf)}${rest.slice(0, -1).map(pascal).join("")}`;
  }
  const verbs: Record<string, [string, string]> = {
    GET: ["list", "get"],
    POST: ["create", "update"],
    PUT: ["set", "replace"],
    PATCH: ["update", "update"],
    DELETE: ["clear", "delete"],
  };
  const name = verbs[verb]?.[member ? 1 : 0] ?? method.toLowerCase();
  return `${group}/${name}${rest.map(pascal).join("")}`;
}

function summaryOperationId(summary: string | undefined): string | undefined {
  const list = words((summary ?? "").replace(/\(.*?\)/gu, ""))
    .filter((w) => !/^(a|an|the|your)$/iu.test(w))
    .slice(0, 7);
  return list.length ? camel(list.join(" ")) : undefined;
}

const isJson = (type: string) => /(^|[/+])json\b/iu.test(type) && !/ndjson/iu.test(type);

/**
 * Keeps the one response media type the API returns by default. Streaming
 * types stay so that streaming operations are still recognized.
 */
function singleMedia(doc: AnyObject, response: AnyObject): AnyObject {
  const resolved = deref<AnyObject>(doc, response);
  const types = Object.keys(resolved?.content ?? {});
  if (types.length < 2 || types.some((t) => /event-stream|ndjson/u.test(t))) return response;
  const chosen = types.includes("application/json")
    ? "application/json"
    : (types.find(isJson) ?? types[0]!);
  return { ...resolved, content: { [chosen]: resolved!.content[chosen] } };
}

/**
 * Inlines references into `paths`, which selection may remove, and empties
 * references the vendor left dangling.
 */
function repairRefs(doc: AnyObject): AnyObject {
  const outside = (ref: string) => ref.startsWith("#/paths/");
  const local = (ref: string) => ref.startsWith("#/");
  const visit = (value: unknown, seen: Set<string>): unknown => {
    if (Array.isArray(value)) return value.map((item) => visit(item, seen));
    if (!isObject(value)) return value;
    const ref = value.$ref;
    if (typeof ref === "string" && local(ref)) {
      const target = getRefTarget(doc, ref);
      if (target === undefined || seen.has(ref)) return {};
      if (outside(ref)) {
        const { $ref: _, ...siblings } = value;
        return visit({ ...(target as AnyObject), ...siblings }, new Set(seen).add(ref));
      }
    }
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, visit(item, seen)]));
  };
  return visit(doc, new Set()) as AnyObject;
}

/** Applies an entry's ingest rules to its fetched documents. */
export function prepareDocument(
  documents: OpenAPIV3.Document[],
  ingest: RegistryProviderIngest,
  /** Configured renames, written into the document so its readers see the same names. */
  renames: Record<string, string> = {}
): OpenAPIV3.Document {
  for (const document of documents) {
    if (!isObject(document) || (!("openapi" in document) && !("swagger" in document)))
      throw new Error("The source is not an OpenAPI or Swagger document");
  }
  const normalized = documents.map((document) =>
    repairRefs(normalizeOpenApiDocument(document) as AnyObject)
  );
  const doc = normalized.length > 1 ? mergeDocuments(normalized) : structuredClone(normalized[0]!);
  const include = (ingest.include ?? []).map((pattern) => new RegExp(pattern, "u"));
  const exclude = (ingest.exclude ?? []).map((pattern) => new RegExp(pattern, "u"));

  const paths: AnyObject = {};
  const tags = new Set<string>();
  for (const [route, rawItem] of Object.entries(doc.paths ?? {})) {
    if (route.startsWith("x-")) continue;
    const item = deref<AnyObject>(doc, rawItem);
    if (!item) continue;
    const next: AnyObject = {};
    let count = 0;
    for (const [key, raw] of Object.entries(item)) {
      if (!METHODS.has(key)) {
        next[key] = raw;
        continue;
      }
      const operation = deref<AnyObject>(doc, raw);
      if (!operation || operation.deprecated === true) continue;
      const id = `${key.toUpperCase()} ${route}`;
      if (include.length && !include.some((pattern) => pattern.test(id))) continue;
      if (exclude.some((pattern) => pattern.test(id))) continue;
      const { callbacks: _callbacks, ...kept } = operation;
      if (isObject(kept.responses)) {
        kept.responses = Object.fromEntries(
          Object.entries<AnyObject>(kept.responses).map(([code, response]) => [
            code,
            // Only success responses feed compiled output.
            /^2/u.test(code)
              ? singleMedia(doc, response)
              : { description: deref<AnyObject>(doc, response)?.description ?? "" },
          ])
        );
      }
      for (const tag of kept.tags ?? []) tags.add(tag);
      next[key] = kept;
      count += 1;
    }
    if (!count) continue;
    let kept = route;
    for (const [from, to] of Object.entries(ingest.pathAliases ?? {}))
      if (kept === from || kept.startsWith(`${from}/`)) kept = to + kept.slice(from.length);
    paths[kept] = next;
  }

  const { webhooks: _webhooks, ...rest } = doc;
  if (ingest.operationIds || ingest.trimOperationIds) {
    const trim = ingest.trimOperationIds ? new RegExp(ingest.trimOperationIds, "gu") : undefined;
    const taken = new Set<string>();
    for (const [route, item] of Object.entries<AnyObject>(paths)) {
      for (const method of OPERATION_METHODS) {
        const operation = item[method];
        if (!operation) continue;
        let id: string = operation.operationId ?? "";
        if (trim) id = id.replace(trim, "") || id;
        if (ingest.operationIds === "grouped")
          id = groupedOperationId(
            method,
            route,
            ingest.ignoreSegments,
            // `/pipelines/{objectType}` lists when `/pipelines/{objectType}/{id}` also exists.
            Object.keys(paths).some(
              (other) =>
                other.startsWith(`${route}/`) && /^\{[^}]+\}$/u.test(other.slice(route.length + 1))
            )
          );
        if (ingest.operationIds === "summary") id = summaryOperationId(operation.summary) ?? id;
        let unique = id;
        if (ingest.operationIds)
          for (let n = 2; taken.has(unique.toLowerCase()); n += 1) unique = `${id}${n}`;
        taken.add(unique.toLowerCase());
        operation.operationId = unique;
      }
    }
  }

  if (Object.keys(renames).length) {
    for (const [route, item] of Object.entries<AnyObject>(paths))
      for (const method of OPERATION_METHODS) {
        const operation = item[method];
        const name =
          operation &&
          (renames[operation.operationId] ?? renames[`${method.toUpperCase()} ${route}`]);
        if (name) operation.operationId = name.replace(/\./gu, "/");
      }
  }

  const slim = prune(strip({ ...rest, paths }) as AnyObject);
  if (Array.isArray(slim.tags))
    slim.tags = slim.tags.filter((tag: AnyObject) => tags.has(tag.name));
  if (ingest.title) slim.info = { ...slim.info, title: ingest.title };
  return slim as OpenAPIV3.Document;
}

/** Finds a spec embedded in an HTML page as `window.initData = {...}`. */
export function extractEmbedded(html: string, property: string): OpenAPIV3.Document {
  const find = (value: unknown): AnyObject | undefined => {
    if (!isObject(value)) return undefined;
    const candidate = value[property];
    if (isObject(candidate) && candidate.paths) return candidate;
    for (const child of Object.values(value)) {
      const found = find(child);
      if (found) return found;
    }
    return undefined;
  };
  let found: AnyObject | undefined;
  for (const [, body] of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gu)) {
    const assigned = /^\s*window\.[\w$]+\s*=\s*(\{[\s\S]*\});?\s*$/u.exec(body!);
    if (!assigned || !body!.includes(`"${property}"`)) continue;
    try {
      found = find(JSON.parse(assigned[1]!));
    } catch {
      continue;
    }
    if (found) break;
  }
  if (!found) throw new Error(`The page embeds no spec under "${property}"`);
  return found as OpenAPIV3.Document;
}

/** One path or component per line keeps large specs small and diffs readable. */
export function serializeCompact(doc: OpenAPIV3.Document): string {
  const block = (entries: AnyObject, indent: string) =>
    `{\n${Object.entries(entries)
      .map(([k, v]) => `${indent}${JSON.stringify(k)}:${JSON.stringify(v)}`)
      .join(",\n")}\n}`;
  const fields = Object.entries(doc as AnyObject).map(([key, value]) => {
    if (key === "paths" && isObject(value)) return `"paths":${block(value, "")}`;
    if (key === "components" && isObject(value)) {
      const groups = Object.entries(value).map(
        ([group, entries]) =>
          `${JSON.stringify(group)}:${isObject(entries) ? block(entries, "") : JSON.stringify(entries)}`
      );
      return `"components":{\n${groups.join(",\n")}\n}`;
    }
    return `${JSON.stringify(key)}:${JSON.stringify(value)}`;
  });
  return `{\n${fields.join(",\n")}\n}\n`;
}
