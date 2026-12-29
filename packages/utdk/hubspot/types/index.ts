import type { CompaniesOperations } from "./companies.js";
import type { ContactsOperations } from "./contacts.js";
import type { DealsOperations } from "./deals.js";
import type { OwnersOperations } from "./owners.js";
import type { PipelinesOperations } from "./pipelines.js";
import type { TicketsOperations } from "./tickets.js";

export type HubspotClient = {
  companies: CompaniesOperations;
  contacts: ContactsOperations;
  deals: DealsOperations;
  owners: OwnersOperations;
  pipelines: PipelinesOperations;
  tickets: TicketsOperations;
};

export * from "./companies.js";
export * from "./contacts.js";
export * from "./deals.js";
export * from "./owners.js";
export * from "./pipelines.js";
export * from "./tickets.js";
export * from "./schemas.js";
