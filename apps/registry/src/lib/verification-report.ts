/** Reads the committed verification report at build time. */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { workspaceRoot } from "@/lib/registry";
import { summarizeVerification, type VerificationReport } from "@/lib/verification";

const file = path.join(workspaceRoot, "data", "verification.json");
export const verificationReport: VerificationReport | null = existsSync(file)
  ? (JSON.parse(readFileSync(file, "utf8")) as VerificationReport)
  : null;

export const verificationFor = (id: string) => summarizeVerification(id, verificationReport);
export const operationVerification = (id: string) =>
  verificationReport?.providers?.[id]?.operations ?? {};
export const contractVerification = (contract: string, provider: string) =>
  verificationReport?.contracts?.results?.[contract]?.implementations?.[provider];
