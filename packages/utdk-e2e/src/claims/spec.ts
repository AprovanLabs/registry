/**
 * Operation claims. `<module>/spec/<operation>.md` holds anchored paragraphs,
 * `<operation>.claims.json` is the shared claims sidecar, and the sidecar's
 * Lean `module` holds each claim's law. The sidecar has no field for a law,
 * so the law is the `@law` definition in `-- @block <id>` named after the id.
 */

import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { basename, join, normalize } from "node:path";
import { pathToFileURL } from "node:url";
import {
  isProviderDefinition,
  type ClaimsIndex,
  type OperationClaim,
  type ToolDescriptor,
} from "@utdk/protocol";
import { CLIENTS_ROOT, readJson } from "../catalog.js";
import {
  apiModule,
  apiSection,
  fieldsOf,
  importsOf,
  inputLiteral,
  pascal,
  type Args,
  type Field,
  type Lean,
} from "./lean.js";
import { observationLiteral, PROPERTIES, propertySource, type Property } from "./properties.js";

export interface SidecarClaim {
  id: string;
  text: string;
  proved?: string;
  checked?: string;
  judged?: string;
  standard?: string;
}

const lawName = (id: string) => {
  const name = id
    .split("-")
    .map((p, i) => (i ? p[0]!.toUpperCase() + p.slice(1) : p))
    .join("");
  return /^\d/u.test(name) ? `b${name}` : name;
};

/** Anchored paragraphs: `<!-- id: x -->` on its own line, then the paragraph. */
export function anchors(markdown: string): Map<string, string> {
  const out = new Map<string, string>();
  let id: string | undefined;
  let lines: string[] = [];
  const flush = () => {
    if (id && lines.length) {
      if (out.has(id)) throw new Error(`repeated anchor ${id}`);
      out.set(id, lines.map((l) => l.trim()).join(" "));
      id = undefined;
    }
    lines = [];
  };
  for (const line of markdown.split("\n")) {
    const tag = /^\s*<!--\s*id:\s*([\w-]+)\s*-->\s*$/u.exec(line);
    if (tag) {
      flush();
      id = tag[1];
    } else if (!line.trim() || /^#{1,6}\s/u.test(line)) flush();
    else if (id) lines.push(line);
  }
  flush();
  return out;
}

export function leanBlocks(source: string): Map<string, string> {
  const out = new Map<string, string>();
  const parts = source.split(/^--\s*@block\s+([\w-]+)\s*$/mu);
  for (let i = 1; i < parts.length; i += 2)
    out.set(parts[i]!, parts[i + 1]!.split(/^end\s/mu)[0]!.trim());
  return out;
}

export interface Law {
  name: string;
  module: string;
  property: string;
  fields: Field[];
  /** Arguments the block mentions. */
  reads: Set<string>;
}

export interface Claim {
  key: string;
  operation: string;
  hash: string;
  claim: OperationClaim;
  law?: Law;
}

export interface Spec {
  module: string;
  dir: string;
  claims: Claim[];
  apiFile: string;
  api: string;
  modules: Map<string, string>;
}

const sha = (...parts: unknown[]) =>
  createHash("sha256").update(JSON.stringify(parts)).digest("hex").slice(0, 16);
const namespaceOf = (module: string) => module.split("/").map(pascal).join(".");
export const INDEX = "spec/claims.index.json";

async function descriptors(root: string, module: string): Promise<ToolDescriptor[]> {
  const mod = (await import(
    /* @vite-ignore */ pathToFileURL(join(root, "dist", module, "index.js")).href
  )) as Record<string, any>;
  const tools: ToolDescriptor[] = isProviderDefinition(mod["default"])
    ? (await mod["default"].manifest()).tools
    : mod["tools"];
  return tools.map(({ claims: _claims, ...tool }) => tool);
}

/** Every module under `packages/utdk` with a `spec/` directory. */
export function specModules(root = CLIENTS_ROOT, relative = ""): string[] {
  const found: string[] = [];
  for (const entry of readdirSync(join(root, relative), { withFileTypes: true })) {
    if (
      !entry.isDirectory() ||
      ["dist", "node_modules", "types", "docs", "__tests__", ".turbo"].includes(entry.name)
    )
      continue;
    const id = relative ? `${relative}/${entry.name}` : entry.name;
    if (entry.name === "spec" && relative && existsSync(join(root, relative, "index.ts")))
      found.push(relative);
    else found.push(...specModules(root, id));
  }
  return found.sort();
}

function allLean(root: string): Map<string, string> {
  const out = new Map([
    ["Properties", readFileSync(join(root, "shared-spec", "Properties.lean"), "utf8")],
  ]);
  for (const module of specModules(root)) {
    const dir = join(root, module, "spec", "lean");
    if (!existsSync(dir)) continue;
    for (const file of readdirSync(dir).filter((f) => f.endsWith(".lean"))) {
      const name = basename(file, ".lean");
      if (out.has(name)) throw new Error(`two Lean modules are named ${name}`);
      out.set(name, readFileSync(join(dir, file), "utf8"));
    }
  }
  return out;
}

/** Imported modules in dependency order, leaving out generated API types. */
function closure(modules: Map<string, string>, name: string, seen = new Set<string>()): string[] {
  for (const dep of importsOf(modules.get(name) ?? "")) {
    if (seen.has(dep) || !modules.has(dep)) continue;
    closure(modules, dep, seen);
    seen.add(dep);
  }
  return [...seen];
}

/** Reads one module's specs. `implementation` marks claims served through a shared interface. */
export async function loadSpec(
  module: string,
  implementation?: string,
  root = CLIENTS_ROOT
): Promise<Spec> {
  const dir = join(root, module);
  const tools = await descriptors(root, module);
  const namespace = namespaceOf(module);
  const apiName = `${pascal(module)}Api`;
  const apiFile = join(dir, "spec", "lean", `${apiName}.lean`);
  const api = apiModule(namespace, tools);
  const modules = allLean(root).set(apiName, api);
  const shared = modules.get("Properties")!;
  const claims: Claim[] = [];
  const used = new Set([apiName, "Properties"]);

  for (const file of readdirSync(join(dir, "spec"))
    .filter((f) => f.endsWith(".claims.json"))
    .sort()) {
    const operation = basename(file, ".claims.json");
    const tool = tools.find((t) => t.operation === operation);
    if (!tool) throw new Error(`${module} has no operation ${operation}`);
    const text = anchors(readFileSync(join(dir, "spec", `${operation}.md`), "utf8"));
    const sidecar = readJson<{ module?: string; claims: SidecarClaim[] }>(join(dir, "spec", file));
    if (!sidecar.claims?.length) throw new Error(`${module}/spec/${file} has no claims`);

    let leanName = "";
    let source = "";
    if (sidecar.module) {
      if (!normalize(sidecar.module).startsWith("spec/lean/"))
        throw new Error(`${file}: module must be in spec/lean/`);
      source = readFileSync(join(dir, sidecar.module), "utf8");
      leanName = basename(sidecar.module, ".lean");
      if (!source.includes(`spec: spec/${operation}.md`))
        throw new Error(`${sidecar.module} does not name spec/${operation}.md`);
      if (/^\s*(axiom|unsafe)\s/mu.test(source))
        throw new Error(`${sidecar.module} declares an axiom`);
      used.add(leanName);
      for (const dep of closure(modules, leanName)) used.add(dep);
    }
    const blocks = leanBlocks(source);
    const ids = new Set(sidecar.claims.map((c) => c.id));
    for (const id of [...text.keys(), ...blocks.keys()])
      if (!ids.has(id)) throw new Error(`${module}/${operation}: ${id} has no claim`);

    for (const entry of sidecar.claims) {
      const key = `${operation}#${entry.id}`;
      const fail = (why: string): never => {
        throw new Error(`${module} ${key}: ${why}`);
      };
      if (!/^[a-z0-9-]+$/u.test(entry.id) || !entry.text) fail("needs a valid id and text");
      if (entry.proved || entry.judged)
        fail(
          "an external API's behavior is checked; theorems in the law's block are listed as consequences"
        );
      const body = text.get(entry.id) ?? fail("has no anchored paragraph");
      const block = blocks.get(entry.id);
      const cited = /\]\((https:\/\/[^)\s]+)\)/u.exec(body)?.[1];
      const claim: OperationClaim = {
        id: entry.id,
        summary: entry.text,
        text: body,
        ...(cited ? { source: cited } : {}),
        ...(implementation ? { implementation } : {}),
      };
      const basis = [entry, body, apiSection(tool)];
      if (!entry.checked) {
        if (block !== undefined) fail("has a Lean block but no check");
        claims.push({ key, operation, claim, hash: sha(basis) });
        continue;
      }

      const propertyId = entry.checked.startsWith("check:") ? entry.checked.slice(6) : "";
      const property: Property = PROPERTIES[propertyId] ?? fail(`unknown check ${entry.checked}`);
      if (block === undefined) fail("needs a Lean block");
      const name = lawName(entry.id);
      const input = `${pascal(operation)}.Input`.replace(".", "\\.");
      const law =
        new RegExp(
          `/--\\s*@law(?:(?!/-)[\\s\\S])*?-/\\s*def ${name}\\s*\\(\\w+\\s*:\\s*${input}\\)\\s*\\(\\w+\\s*:\\s*(?:Utdk\\.)?${property.observation}\\)\\s*:\\s*Bool\\s*:=[^]+?(?=\\n\\n|$)`,
          "u"
        ).exec(block!)?.[0] ??
        fail(
          `expected /-- @law … -/ def ${name} (input : ${pascal(operation)}.Input) (seen : ${property.observation}) : Bool`
        );
      if (
        !law.includes(property.law) &&
        !importsOf(source).some((dep) => !dep.endsWith("Api") && dep !== "Properties")
      )
        fail(`${name} does not use ${property.law}`);

      const consequences = [
        ...block!.matchAll(/\/--\s*((?:(?!\/-)[\s\S])*?)\s*-\/\s*theorem\s+(\w+)/gu),
      ].map((m) => ({
        theorem: `${namespace}.${m[2]}`,
        summary: m[1]!.replace(/\s+/gu, " "),
      }));
      for (const m of block!.matchAll(/^theorem\s+(\w+)/gmu))
        if (!consequences.some((c) => c.theorem.endsWith(`.${m[1]}`)))
          fail(`theorem ${m[1]} needs a doc comment`);

      const fields = fieldsOf(tool.inputSchema);
      const reads = new Set(
        fields.filter((f) => new RegExp(`\\.${f.name}\\b`, "u").test(block!)).map((f) => f.arg)
      );
      const deps = closure(modules, leanName).filter(
        (dep) => !modules.get(dep)!.includes("\n-- Generated from")
      );
      const helpers = block!
        .split(/^\/--(?:(?!\/-)[\s\S])*-\/\s*theorem\s|^example\s/mu)[0]!
        .trim();
      Object.assign(claim, {
        property: propertyId,
        law: `${namespace}.${name}`,
        lean: `${(helpers || law).replace(/\/--\s*@law\s*/u, "/-- ")}\n\n${propertySource(shared, property)}`,
        ...(consequences.length ? { consequences } : {}),
      });
      claims.push({
        key,
        operation,
        claim,
        law: { name: claim.law!, module: leanName, property: propertyId, fields, reads },
        hash: sha(
          basis,
          block,
          deps.map((dep) => modules.get(dep))
        ),
      });
    }
  }
  return {
    module,
    dir,
    claims,
    apiFile,
    api,
    modules: new Map([...used].map((name) => [name, modules.get(name)!])),
  };
}

export const judge = (law: Law, args: Args, seen: Args) =>
  `${law.name} ${inputLiteral(law.fields, args, law.reads)} ${observationLiteral(PROPERTIES[law.property]!, seen)}`;

export const breaks = (law: Law, args: Args) =>
  judge(law, args, PROPERTIES[law.property]!.violation);

/** The arguments under which a law can fail, found by evaluating it on a violating observation. */
export async function condition(
  lean: Lean,
  law: Law
): Promise<Pick<OperationClaim, "when" | "requires">> {
  const dims = law.fields
    .filter((f) => law.reads.has(f.arg))
    .map((f) => {
      const set: unknown = f.kind === "String" ? "x" : f.kind === "Int" ? 1 : {};
      const choices: unknown[] =
        f.kind === "Bool" ? [false, true] : (f.values ?? (f.required ? [] : [undefined, set]));
      return { f, choices };
    })
    .filter((d) => d.choices.length);
  let cells: Args[] = [{}];
  for (const { f, choices } of dims)
    cells = cells.flatMap((cell) => choices.map((c) => ({ ...cell, [f.arg]: c })));
  if (cells.length > 256) throw new Error(`${law.name} depends on too many arguments`);
  const verdicts = await lean.evaluate(
    [law.module],
    cells.map((cell) => breaks(law, cell))
  );
  const active = cells.filter((_, i) => !verdicts[i]);
  if (!active.length) throw new Error(`${law.name} can never fail`);
  if (active.length === cells.length) return {};

  const when: Record<string, boolean | string> = {};
  const requires: string[] = [];
  const pinned: Array<[string, unknown]> = [];
  for (const { f, choices } of dims) {
    const seen = choices.filter((c) => active.some((cell) => cell[f.arg] === c));
    if (seen.length !== 1) continue;
    pinned.push([f.arg, seen[0]]);
    if (f.kind === "Bool" || f.values) when[f.arg] = seen[0] as boolean | string;
    else if (seen[0] !== undefined) requires.push(f.arg);
    else throw new Error(`${law.name} applies only without ${f.arg}`);
  }
  if (cells.filter((cell) => pinned.every(([arg, v]) => cell[arg] === v)).length !== active.length)
    throw new Error(`${law.name} applies under conditions that cannot be listed`);
  return {
    ...(Object.keys(when).length ? { when } : {}),
    ...(requires.length ? { requires } : {}),
  };
}

export const readIndex = (spec: Spec): ClaimsIndex | undefined =>
  existsSync(join(spec.dir, INDEX)) ? readJson<ClaimsIndex>(join(spec.dir, INDEX)) : undefined;

export const indexed = (index: ClaimsIndex | undefined, one: Claim) =>
  index?.operations[one.operation]?.find((c) => c.id === one.claim.id);

/** Keys of claims whose approval or recorded inputs no longer match. */
export function staleClaims(spec: Spec, index = readIndex(spec)): string[] {
  const apiChanged = !existsSync(spec.apiFile) || readFileSync(spec.apiFile, "utf8") !== spec.api;
  return [
    ...(apiChanged ? [`${basename(spec.apiFile)} is out of date`] : []),
    ...spec.claims
      .filter((one) => index?.approved?.[one.key] !== one.hash || indexed(index, one)?.stale)
      .map((one) => one.key),
  ];
}
