import type { GrantAccess } from "./types.js";

export function isGrantAccess(value: unknown): value is GrantAccess {
  return value === "read" || value === "all";
}

/** Grants stored before access levels existed allow everything. An unknown level allows reads only. */
export function storedAccess(value: unknown): GrantAccess {
  return value === null || value === undefined || value === "all" ? "all" : "read";
}

/** Records a grant for `profileId`, keeping the widest access any subject holds. */
export function addGrant(grants: Map<string, GrantAccess>, profileId: string, access: GrantAccess): void {
  if (grants.get(profileId) !== "all") grants.set(profileId, access);
}
