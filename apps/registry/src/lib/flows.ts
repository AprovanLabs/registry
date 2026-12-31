/** Client-safe shapes of the static feeds behind try-it, the playground, and the account area. */
import type { ProviderAuth, ToolArgs, ToolDescriptor } from "@utdk/protocol";
import type { ProviderAuthInfo } from "@/lib/catalog";
import { withBasePath } from "@/lib/site";
import type { OperationStatus } from "@/lib/verification";

/** One namespace a visitor can connect or call. `/catalog/connections.json`. */
export type Connection = {
  /** Namespace that calls and credentials use. */
  id: string;
  /** API page path, when the connection has one. */
  page: string | null;
  /** Path under `tools`, such as `aws.dynamodb`. */
  alias: string;
  name: string;
  summary: string;
  icon: string | null;
  /** Declared credential shape. Null when the provider declares none. */
  auth: ProviderAuth | null;
  baseUrl: string | null;
  hostDefaults: Record<string, string>;
  /** Credential types and OAuth endpoints read from the source spec. */
  legacyAuth: ProviderAuthInfo;
  /** Setup guidance for a single secret. */
  hint: string | null;
  /** Whether a try-it feed exists for this connection. */
  tryable: boolean;
  /** True for an OpenAI-compatible chat provider. Kept for readers of the feed. */
  chat: boolean;
};

export type InterfaceChoice = {
  id: string;
  alias: string;
  label: string;
  providers: Array<{
    id: string;
    label: string;
    credentialless: boolean;
    host: boolean;
    options: string[];
  }>;
};

export type ConnectionIndex = { connections: Connection[]; interfaces: InterfaceChoice[] };

export type TryTool = Omit<ToolDescriptor, "namespace" | "outputSchema"> & {
  http?: string;
  example?: ToolArgs;
  verification?: OperationStatus;
};

/** `/catalog/tools/<id>.json`. */
export type ToolFeed = {
  connection: Connection;
  defaultOperation: string;
  groups: Array<{ title: string; operations: string[] }>;
  tools: TryTool[];
};

let indexPromise: Promise<ConnectionIndex> | undefined;

export function fetchConnections(): Promise<ConnectionIndex> {
  indexPromise ??= fetchJson<ConnectionIndex>("/catalog/connections.json", "the API list").catch(
    (error) => {
      indexPromise = undefined;
      throw error;
    }
  );
  return indexPromise;
}

export function fetchToolFeed(id: string): Promise<ToolFeed> {
  return fetchJson<ToolFeed>(`/catalog/tools/${id}.json`, "the operations");
}

async function fetchJson<T>(path: string, what: string): Promise<T> {
  const response = await fetch(withBasePath(path));
  if (!response.ok) throw new Error(`Could not load ${what} (${response.status}).`);
  return (await response.json()) as T;
}
