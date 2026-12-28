import { statusForErrorCode } from "./errors.js";
import type { ToolError } from "./errors.js";

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Thrown by protocol validators when input does not match the protocol. */
export class ProtocolValidationError extends Error {
  readonly error: ToolError;

  constructor(field: string, message: string) {
    super(`${field}: ${message}`);
    this.name = "ProtocolValidationError";
    this.error = {
      code: "invalid_argument",
      message: this.message,
      status: statusForErrorCode("invalid_argument"),
    };
  }
}

export function fail(field: string, message: string): never {
  throw new ProtocolValidationError(field, message);
}
