import type { ActionsOperations } from "./actions.js";
import type { BoardsOperations } from "./boards.js";
import type { CardsOperations } from "./cards.js";
import type { ChecklistsOperations } from "./checklists.js";
import type { LabelsOperations } from "./labels.js";
import type { ListsOperations } from "./lists.js";
import type { MembersOperations } from "./members.js";
import type { NotificationsOperations } from "./notifications.js";
import type { SearchOperations } from "./search.js";
import type { WebhooksOperations } from "./webhooks.js";

export type TrelloClient = {
  actions: ActionsOperations;
  boards: BoardsOperations;
  cards: CardsOperations;
  checklists: ChecklistsOperations;
  labels: LabelsOperations;
  lists: ListsOperations;
  members: MembersOperations;
  notifications: NotificationsOperations;
  search: SearchOperations;
  webhooks: WebhooksOperations;
};

export * from "./actions.js";
export * from "./boards.js";
export * from "./cards.js";
export * from "./checklists.js";
export * from "./labels.js";
export * from "./lists.js";
export * from "./members.js";
export * from "./notifications.js";
export * from "./search.js";
export * from "./webhooks.js";
export * from "./schemas.js";
