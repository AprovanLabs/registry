import type { FundersOperations } from "./funders.js";
import type { JournalsOperations } from "./journals.js";
import type { LicensesOperations } from "./licenses.js";
import type { MembersOperations } from "./members.js";
import type { PrefixesOperations } from "./prefixes.js";
import type { TypesOperations } from "./types.js";
import type { WorksOperations } from "./works.js";

export type CrossrefClient = {
  funders: FundersOperations;
  journals: JournalsOperations;
  licenses: LicensesOperations;
  members: MembersOperations;
  prefixes: PrefixesOperations;
  types: TypesOperations;
  works: WorksOperations;
};

export * from "./funders.js";
export * from "./journals.js";
export * from "./licenses.js";
export * from "./members.js";
export * from "./prefixes.js";
export * from "./types.js";
export * from "./works.js";
export * from "./schemas.js";
