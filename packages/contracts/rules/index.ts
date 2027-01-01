/**
 * `@utdk/rules`: runs a pure function in an isolated, metered engine.
 *
 * A program has no I/O, clock, or ambient randomness, so the same program
 * and arguments give the same result on the same engine. The engine and its
 * budgets belong to the implementation.
 */
import { contractDescriptors, schema as s, type ToolDescriptor } from "@utdk/protocol";

/** Longest program accepted, in characters. */
export const MAX_PROGRAM_CHARS = 1_000_000;
/** Largest arguments accepted, in characters of JSON. */
export const MAX_ARGS_CHARS = 1_000_000;

/**
 * 400 for invalid arguments, 413 for oversized ones, and 422 when the
 * program fails to compile, throws, or exceeds its budget.
 */
export class RulesError extends Error {
  readonly status: number;

  constructor(message: string, status = 400) {
    super(message);
    this.name = "RulesError";
    this.status = status;
  }
}

export interface RulesRunArgs {
  /** JavaScript source whose completion value is a synchronous function. */
  program: string;
  /** JSON arguments passed to that function. */
  args?: unknown[];
}

export interface RulesRunResult {
  /** The JSON value returned. `undefined` comes back as `null`. */
  result: unknown;
  /** Names the engine and its revision. Results compare only within one engine. */
  engine: string;
}

export interface RulesClient {
  run(args: RulesRunArgs): Promise<RulesRunResult>;
}

export function validateRulesArgs(args: RulesRunArgs): void {
  if (typeof args?.program !== "string" || !args.program.trim()) {
    throw new RulesError('run requires { program: "(a) => a" }', 400);
  }
  if (args.program.length > MAX_PROGRAM_CHARS) {
    throw new RulesError(`program exceeds ${MAX_PROGRAM_CHARS} characters`, 413);
  }
  if (args.args === undefined) return;
  if (!Array.isArray(args.args)) throw new RulesError("args must be a list", 400);
  let json: string;
  try {
    json = JSON.stringify(args.args);
  } catch {
    throw new RulesError("args must be JSON-serializable", 400);
  }
  if (json.length > MAX_ARGS_CHARS) throw new RulesError(`args exceed ${MAX_ARGS_CHARS} characters`, 413);
}

export function rulesToolDescriptors(provider: string): ToolDescriptor[] {
  return contractDescriptors(provider, [
    {
      operation: "run",
      description:
        'Run a pure JavaScript function over JSON arguments. program is source such as "(a, b) => a + b" ' +
        "with no I/O, clock, or randomness. Returns { result, engine }.",
      inputSchema: {
        type: "object",
        properties: {
          program: { type: "string", description: "Source whose completion value is a synchronous function" },
          args: { type: "array", description: "JSON arguments passed to the function" },
        },
        required: ["program"],
      },
      outputSchema: s.object({ result: s.any, engine: s.string }, ["result", "engine"]),
      effect: "observation",
    },
  ]);
}
