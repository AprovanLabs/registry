/** Generates Lean API types and evaluates laws with the Lean compiler. */

import { execFile } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
import type { JsonSchema, ToolDescriptor } from "@utdk/protocol";
import { isRecord, propertiesOf, requiredOf, schemaType } from "../schema.js";

const run = promisify(execFile);
const KEYWORDS = new Set(
  "at by do else end from fun have if in let match mut open show then where with unless return break for try instance deriving structure extends import export namespace section universe variable calc def theorem example abbrev partial unsafe noncomputable private protected public mutual axiom opaque macro syntax notation infix prefix postfix local scoped termination_by".split(
    " "
  )
);

export const pascal = (name: string) =>
  name
    .split(/[^A-Za-z0-9]+/u)
    .filter(Boolean)
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join("");

const str = (value: string) => JSON.stringify(value);

type Kind = "String" | "Bool" | "Int" | "Json";
const SAMPLE: Record<Kind, string> = { String: '""', Bool: "false", Int: "0", Json: '⟨""⟩' };

function kindOf(schema: unknown): Kind {
  const type = schemaType(schema);
  if (type === "string") return "String";
  if (type === "boolean") return "Bool";
  // Contract schemas report whole numbers as `number`.
  if (type === "integer" || type === "number") return "Int";
  return "Json";
}

export interface Field {
  arg: string;
  name: string;
  kind: Kind;
  required: boolean;
  values?: string[];
}

export function fieldsOf(schema: JsonSchema | undefined): Field[] {
  if (!isRecord(schema)) return [];
  const required = new Set(requiredOf(schema));
  const used = new Set<string>();
  return Object.entries(propertiesOf(schema)).flatMap(([arg, prop]) => {
    let name = arg.replace(/[^A-Za-z0-9_]/gu, "_").replace(/^./u, (c) => c.toLowerCase());
    if (!/^[A-Za-z]/u.test(name)) name = `f${name}`;
    if (used.has(name)) return [];
    used.add(name);
    if (KEYWORDS.has(name)) name = `«${name}»`;
    const values =
      isRecord(prop) && Array.isArray(prop["enum"])
        ? prop["enum"].filter((v) => typeof v === "string")
        : undefined;
    return [
      {
        arg,
        name,
        kind: kindOf(prop),
        required: required.has(arg),
        ...(values?.length ? { values } : {}),
      },
    ];
  });
}

function literal(kind: Kind, value: unknown): string {
  if (kind === "String") return str(String(value));
  if (kind === "Bool") return String(Boolean(value));
  if (kind === "Int") return `(${Math.trunc(Number(value) || 0)} : Int)`;
  return `(⟨${str(JSON.stringify(value) ?? "")}⟩ : Utdk.Json)`;
}

export type Args = Record<string, unknown>;

/** A Lean value of the generated `Input` structure. Unset fields keep their defaults. */
export function inputLiteral(fields: Field[], args: Args, only?: Set<string>): string {
  const set = fields
    .filter((f) => args[f.arg] !== undefined && (!only || only.has(f.arg)))
    .map((f) => `${f.name} := ${f.required ? "" : "some "}${literal(f.kind, args[f.arg])}`);
  return set.length ? `({ ${set.join(", ")} })` : "({})";
}

function struct(name: string, fields: Field[]): string {
  const body = fields.map((f) => {
    const type = f.kind === "Json" ? "Utdk.Json" : f.kind;
    return f.required
      ? `  ${f.name} : ${type} := ${SAMPLE[f.kind]}`
      : `  ${f.name} : Option ${type} := none`;
  });
  return `structure ${name} where\n${body.join("\n")}${body.length ? "\n" : ""}`;
}

export const apiSection = (tool: ToolDescriptor) =>
  `${struct(`${pascal(tool.operation)}.Input`, fieldsOf(tool.inputSchema))}\n${struct(`${pascal(tool.operation)}.Output`, fieldsOf(tool.outputSchema))}`;

export function apiModule(namespace: string, tools: ToolDescriptor[]): string {
  return [
    "import Properties",
    "-- Generated from the operation descriptors by `pnpm --filter @utdk/e2e claims --write`.",
    "-- Nested objects and lists are opaque; numbers are whole.",
    "",
    `namespace ${namespace}`,
    "",
    ...tools.map(apiSection),
    `end ${namespace}`,
    "",
  ].join("\n");
}

/** Compiles a set of Lean modules and evaluates Boolean expressions against them. */
export class Lean {
  private readonly dir = mkdtempSync(join(tmpdir(), "claims-lean-"));
  private count = 0;
  private constructor(private readonly bin: string) {}

  static async compile(modules: Map<string, string>): Promise<Lean> {
    const lean = new Lean(process.env["LEAN"] ?? "lean");
    try {
      for (const [name, source] of modules) writeFileSync(join(lean.dir, `${name}.lean`), source);
      const done = new Set<string>();
      const build = async (name: string): Promise<void> => {
        if (done.has(name) || !modules.has(name)) return;
        done.add(name);
        for (const dep of importsOf(modules.get(name)!)) await build(dep);
        const out = await lean.exec([
          "-R",
          lean.dir,
          "-o",
          join(lean.dir, `${name}.olean`),
          join(lean.dir, `${name}.lean`),
        ]);
        if (/declaration uses 'sorry'|declaration uses `sorry`/u.test(out))
          throw new Error(`${name} uses sorry`);
      };
      for (const name of modules.keys()) await build(name);
      return lean;
    } catch (err) {
      lean.close();
      throw err;
    }
  }

  private async exec(args: string[]): Promise<string> {
    try {
      return (
        await run(this.bin, args, {
          env: { ...process.env, LEAN_PATH: this.dir },
          maxBuffer: 1 << 24,
        })
      ).stdout;
    } catch (err) {
      const e = err as { stdout?: string; stderr?: string; message: string };
      throw new Error(`lean failed:\n${e.stdout || e.stderr || e.message}`);
    }
  }

  /** Evaluates Boolean expressions that use `imports`. */
  async evaluate(imports: string[], expressions: string[]): Promise<boolean[]> {
    if (expressions.length === 0) return [];
    const lines = imports.map((name) => `import ${name}`);
    for (let i = 0; i < expressions.length; i += 20) {
      const chunk = expressions.slice(i, i + 20).map((e) => `(${e})`);
      lines.push(
        `#eval IO.println ("verdict:" ++ String.join (([${chunk.join(",\n  ")}] : List Bool).map fun b => if b then "1" else "0"))`
      );
    }
    const file = join(this.dir, `Eval${this.count++}.lean`);
    writeFileSync(file, lines.join("\n"));
    const out = await this.exec(["-R", this.dir, file]);
    const bits = [...out.matchAll(/^verdict:([01]*)$/gmu)].map((m) => m[1]).join("");
    if (bits.length !== expressions.length)
      throw new Error(`lean returned ${bits.length} of ${expressions.length} verdicts`);
    return [...bits].map((b) => b === "1");
  }

  close() {
    rmSync(this.dir, { recursive: true, force: true });
  }
}

export const importsOf = (source: string) =>
  [...source.matchAll(/^import\s+(\S+)/gmu)].map((m) => m[1]!);
