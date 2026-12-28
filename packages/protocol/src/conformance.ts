/**
 * Shared machinery for contract conformance suites. A suite is a list of
 * cases over one way of calling a contract, so the same cases check a client
 * in-process or an implementation behind a gateway. No test runner is
 * imported; `registerConformance` binds cases to one.
 */

import { assertToolDescriptor, type JsonSchema, type ToolArgs, type ToolDescriptor } from "./descriptor.js";
import { isRecord } from "./validate.js";

export type ContractCall = (operation: string, args: ToolArgs) => Promise<unknown>;

export interface ConformanceTarget {
  call: ContractCall;
  dispose?: () => void | Promise<void>;
}

export type ConformanceFactory = () => ConformanceTarget | Promise<ConformanceTarget>;

export interface ConformanceCase {
  name: string;
  run: () => Promise<void>;
}

export class ConformanceError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ConformanceError";
  }
}

export function check(condition: unknown, message: string): asserts condition {
  if (!condition) throw new ConformanceError(message);
}

function stable(value: unknown): string {
  return JSON.stringify(value, (_key, inner: unknown) =>
    isRecord(inner)
      ? Object.fromEntries(Object.keys(inner).sort().map((key) => [key, inner[key]]))
      : inner,
  ) ?? "undefined";
}

export function equal(actual: unknown, expected: unknown, message: string): void {
  check(stable(actual) === stable(expected), `${message}: expected ${stable(expected)}, got ${stable(actual)}`);
}

/** The HTTP status a failure carries, whether it came from a client or a gateway. */
export function statusOf(err: unknown): number | undefined {
  const status = (err as { status?: unknown } | null)?.status;
  return typeof status === "number" ? status : undefined;
}

/** Requires `promise` to reject with one of `statuses`. */
export async function rejects(promise: Promise<unknown>, statuses: number | number[], message: string): Promise<void> {
  const allowed = Array.isArray(statuses) ? statuses : [statuses];
  try {
    await promise;
  } catch (err) {
    const status = statusOf(err);
    check(
      status !== undefined && allowed.includes(status),
      `${message}: expected status ${allowed.join(" or ")}, got ${status ?? String(err)}`,
    );
    return;
  }
  throw new ConformanceError(`${message}: expected a failure, but the call succeeded`);
}

function typeOf(value: unknown): string {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  return typeof value;
}

function matchesType(value: unknown, type: string): boolean {
  const actual = typeOf(value);
  return type === "integer" ? Number.isInteger(value) : actual === type;
}

/** Problems with `value` under the JSON Schema keywords contract schemas use. */
export function schemaProblems(schema: JsonSchema, value: unknown, path = "$"): string[] {
  const anyOf = schema["anyOf"];
  if (Array.isArray(anyOf)) {
    const ok = anyOf.some((option) => isRecord(option) && schemaProblems(option, value, path).length === 0);
    if (!ok) return [`${path} matches none of the allowed shapes`];
  }
  const type = schema["type"];
  if (type !== undefined) {
    const types = Array.isArray(type) ? type.map(String) : [String(type)];
    if (!types.some((one) => matchesType(value, one))) {
      return [`${path} must be ${types.join(" or ")}, got ${typeOf(value)}`];
    }
  }
  const allowed = schema["enum"];
  if (Array.isArray(allowed) && !allowed.includes(value)) {
    return [`${path} must be one of ${allowed.join(", ")}, got ${String(value)}`];
  }
  const problems: string[] = [];
  const items = schema["items"];
  if (Array.isArray(value) && isRecord(items)) {
    value.forEach((item, index) => problems.push(...schemaProblems(items, item, `${path}[${index}]`)));
  }
  if (isRecord(value)) {
    const required = schema["required"];
    if (Array.isArray(required)) {
      for (const key of required) if (value[String(key)] === undefined) problems.push(`${path}.${String(key)} is missing`);
    }
    const properties = schema["properties"];
    if (isRecord(properties)) {
      for (const [key, child] of Object.entries(properties)) {
        if (value[key] !== undefined && isRecord(child)) problems.push(...schemaProblems(child, value[key], `${path}.${key}`));
      }
    }
  }
  return problems;
}

/** Every contract operation declares an output schema or a stream. */
export function assertContractDescriptors(tools: readonly ToolDescriptor[]): void {
  check(tools.length > 0, "the contract declares no operations");
  for (const tool of tools) {
    assertToolDescriptor(tool);
    if (tool.streaming) continue;
    check(tool.outputSchema && Object.keys(tool.outputSchema).length > 0, `${tool.operation} declares no outputSchema`);
  }
}

/** Calls the members of a client object by their operation path. */
export function clientCall(client: object): ContractCall {
  return async (operation, args) => {
    let owner: unknown = client;
    let member: unknown = client;
    for (const part of operation.split(".")) {
      owner = member;
      member = (member as Record<string, unknown> | undefined)?.[part];
    }
    check(typeof member === "function", `${operation} is not implemented`);
    return (member as (input: ToolArgs) => Promise<unknown>).call(owner, args);
  };
}

export interface SuiteBuilder {
  /**
   * Adds a case. `call` checks every result against its output schema and
   * hands it back as the wire would carry it.
   */
  test(name: string, body: (call: <T = Record<string, unknown>>(operation: string, args?: object) => Promise<T>) => Promise<void>): void;
  cases: ConformanceCase[];
}

export function conformanceSuite(tools: readonly ToolDescriptor[], factory: ConformanceFactory): SuiteBuilder {
  const byOperation = new Map(tools.map((tool) => [tool.operation, tool]));
  const cases: ConformanceCase[] = [
    { name: "declares an output schema or stream for every operation", run: async () => assertContractDescriptors(tools) },
  ];
  return {
    cases,
    test(name, body) {
      cases.push({
        name,
        async run() {
          const target = await factory();
          try {
            await body(async <T>(operation: string, args: object = {}) => {
              const tool = byOperation.get(operation);
              check(tool, `${operation} is not a declared operation`);
              const raw = await target.call(operation, args as ToolArgs);
              const value = (raw === undefined ? null : JSON.parse(JSON.stringify(raw))) as T;
              if (tool.outputSchema) {
                const problems = schemaProblems(tool.outputSchema, value);
                check(problems.length === 0, `${operation} result breaks its outputSchema: ${problems.slice(0, 5).join("; ")}`);
              }
              return value;
            });
          } finally {
            await target.dispose?.();
          }
        },
      });
    },
  };
}

/** Binds cases to a `describe`/`it` runner such as Vitest. */
export function registerConformance(
  runner: { describe: (name: string, body: () => void) => unknown; it: (name: string, body: () => Promise<void>) => unknown },
  label: string,
  cases: readonly ConformanceCase[],
): void {
  runner.describe(`conformance: ${label}`, () => {
    for (const one of cases) runner.it(one.name, one.run);
  });
}
