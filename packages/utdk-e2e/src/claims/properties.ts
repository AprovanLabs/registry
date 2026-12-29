/** The TypeScript side of `packages/utdk/shared-spec/Properties.lean`. */

import type { Args } from "./lean.js";

export interface Property {
  observation: string;
  law: string;
  /** Field name to Lean type, in declaration order. */
  fields: Record<string, string>;
  /** What one test case does. */
  procedure: string;
  /** An observation the property rejects. */
  violation: Args;
}

export const PROPERTIES: Record<string, Property> = {
  "sees-latest-write": {
    observation: "ReadAfterWrite",
    law: "seesLatestWrite",
    fields: { written: "String", read: "Option String" },
    procedure: "Each case wrote a new value, waited for success, then read it back.",
    violation: { written: "new", read: "old" },
  },
  "all-or-nothing": {
    observation: "AtomicBatch",
    law: "allOrNothing",
    fields: { succeeded: "Bool", applied: "List Bool" },
    procedure:
      "Each case sent a group of writes, some built to fail partway, then checked every item.",
    violation: { succeeded: false, applied: [true, false] },
  },
  "conditional-write": {
    observation: "GuardedWrite",
    law: "conditionalWrite",
    fields: { conditionHolds: "Bool", accepted: "Bool", changed: "Bool" },
    procedure: "Each case tried a write whose condition was known to be true or false.",
    violation: { conditionHolds: false, accepted: true, changed: true },
  },
  "idempotent-retry": {
    observation: "RepeatedWrite",
    law: "idempotentRetry",
    fields: { once: "String", twice: "String" },
    procedure: "Each case sent the same request twice and compared the stored state.",
    violation: { once: "1", twice: "2" },
  },
  expires: {
    observation: "Expiry",
    law: "expires",
    fields: { presentBefore: "Bool", presentAfter: "Bool" },
    procedure:
      "Each case stored a value with a short lifetime and read it before and after expiry.",
    violation: { presentBefore: true, presentAfter: true },
  },
};

function value(type: string, v: unknown): string {
  if (type.startsWith("Option "))
    return v === null || v === undefined ? "none" : `(some ${value(type.slice(7), v)})`;
  if (type.startsWith("List ")) {
    if (Array.isArray(v)) return `[${v.map((one) => value(type.slice(5), one)).join(", ")}]`;
  } else if (type === "String" && typeof v === "string") return JSON.stringify(v);
  else if (type === "Bool" && typeof v === "boolean") return String(v);
  throw new Error(`${JSON.stringify(v)} is not a ${type}`);
}

export const observationLiteral = (property: Property, seen: Args) =>
  `(⟨${Object.entries(property.fields)
    .map(([name, type]) => value(type, seen[name]))
    .join(", ")}⟩ : Utdk.${property.observation})`;

/** The Lean definition of a property and its observation, for display. */
export function propertySource(shared: string, property: Property): string {
  const pick = (re: RegExp) => re.exec(shared)?.[0].trim() ?? "";
  return [
    pick(
      new RegExp(
        `/--(?:(?!/-)[\\s\\S])*?-/\\nstructure ${property.observation} where[^]*?(?=\\nderiving)`
      )
    ),
    pick(new RegExp(`def ${property.law} [^]*?(?=\\n\\n)`)),
  ].join("\n\n");
}
