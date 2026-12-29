import type { ToolDescriptor } from "./descriptor.js";

/** The recorded outcome of testing a claim's law against real calls. */
export interface ClaimTest {
  /** Where the calls ran, such as `Amazon DynamoDB Local 3.3.2`. */
  environment: string;
  kind: "emulator" | "local" | "live";
  /** What each case did. */
  procedure: string;
  cases: number;
  violations: number;
  /** Why this environment says less than the hosted service would. */
  caveat?: string;
}

/** A consequence proved from a claim's law. It holds only where the law does. */
export interface ClaimConsequence {
  theorem: string;
  summary: string;
}

/** A reviewed statement about how an operation behaves. */
export interface OperationClaim {
  id: string;
  summary: string;
  /** The statement in Markdown. */
  text: string;
  /** Shared property this statement promises, such as `sees-latest-write`. */
  property?: string;
  /** Arguments under which the promise holds. Absent means always. */
  when?: Record<string, boolean | string>;
  /** Optional arguments that must be supplied for the promise to hold. */
  requires?: string[];
  /** Vendor documentation cited by the statement. */
  source?: string;
  /** Fully qualified Lean law that judges observed behavior. */
  law?: string;
  /** Lean source of the law. Discovery returns it only on request. */
  lean?: string;
  /** Implementation this claim describes, when the tool is a shared interface. */
  implementation?: string;
  tests?: ClaimTest[];
  consequences?: ClaimConsequence[];
  /** The statement, operation, or law changed after it was last approved. */
  stale?: boolean;
}

/** Generated claims for one provider or adapter module, by operation. */
export interface ClaimsIndex {
  version: 1;
  module: string;
  operations: Record<string, OperationClaim[]>;
  /** Hashes the claims were approved for, by `operation#id`. */
  approved?: Record<string, string>;
}

/** Attaches indexed claims to descriptors. Tools without claims are returned unchanged. */
export function withClaims<T extends ToolDescriptor>(tools: readonly T[], index: ClaimsIndex | undefined): T[] {
  if (!index) return [...tools];
  return tools.map((tool) => {
    const claims = Object.hasOwn(index.operations, tool.operation) ? index.operations[tool.operation] : undefined;
    return claims?.length ? { ...tool, claims } : tool;
  });
}

/** Whether a current claim of `tool` promises `property`. False means unknown. */
export function claimsProperty(tool: ToolDescriptor, property: string): boolean {
  return tool.claims?.some((claim) => claim.property === property && !claim.stale) ?? false;
}

/** The descriptor as discovery returns it: without Lean source unless asked. */
export function discoverableClaims(tool: ToolDescriptor, lean = false): ToolDescriptor {
  if (lean || !tool.claims) return tool;
  return { ...tool, claims: tool.claims.map(({ lean: _lean, ...claim }) => claim) };
}
