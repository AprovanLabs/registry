import { runInNewContext } from "node:vm";
import { RulesError, validateRulesArgs, type RulesClient } from "../index.js";

/** A stand-in engine for tests only. `node:vm` is no security boundary. */
export const fixtureRules: RulesClient = {
  async run(args) {
    validateRulesArgs(args);
    try {
      const fn = runInNewContext(args.program, {}, { timeout: 1000 }) as (...a: unknown[]) => unknown;
      const value = fn(...(args.args ?? []));
      return { result: value === undefined ? null : JSON.parse(JSON.stringify(value)), engine: "fixture" };
    } catch (err) {
      throw new RulesError(String((err as Error).message), 422);
    }
  },
};
