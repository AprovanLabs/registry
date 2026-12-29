import { readFileSync } from "node:fs";
import { withClaims, type ClaimsIndex, type ToolDescriptor } from "@utdk/protocol";

/** Attaches the generated claims shipped beside a module. */
export function claimed(moduleUrl: string, tools: readonly ToolDescriptor[]): ToolDescriptor[] {
  return withClaims(tools, JSON.parse(readFileSync(new URL("./spec/claims.index.json", moduleUrl), "utf8")) as ClaimsIndex);
}
