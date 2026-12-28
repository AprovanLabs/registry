import type { JsonSchema, ToolArgs } from "@utdk/protocol";

export const SECTION_KINDS = [
  "overview",
  "quickstart",
  "authentication",
  "guides",
  "concepts",
  "groups",
] as const;

export type SectionKind = (typeof SECTION_KINDS)[number];
export type UnitKind = SectionKind | "operation";

/** An example call. The renderer turns it into code. */
export type ResultRead = {
  /** Fields of this call's result to read, such as `items[0].id`. */
  read?: string[];
};

export type ExampleCall = ResultRead & {
  operation: string;
  args: ToolArgs;
  /** What this call does in this context. */
  description?: string;
};

export type GuideCall = ExampleCall & {
  /** Variable that holds this call's result for later steps. */
  as: string;
  /** Argument path → an input or an earlier result field, such as `file.name`. */
  bind?: Record<string, string>;
};

export type OverviewContent = {
  summary: string;
  audience: string;
  capabilities: string[];
};

export type QuickstartContent = {
  connect: string;
  call: ExampleCall;
  result: string;
};

export type AuthenticationContent = {
  summary: string;
  setup: string[];
  scopes: Array<{ name: string; description: string }>;
  docsUrl?: string;
};

export type GuideStep = {
  title: string;
  body: string;
  call?: GuideCall;
  /** Fields of guide results to show at the end of this step. */
  show?: string[];
};

export type Guide = {
  id: string;
  title: string;
  summary: string;
  /** Values the reader supplies, declared once before the first step. */
  inputs?: Record<string, string | number | boolean>;
  steps: GuideStep[];
};

export type GuidesContent = { guides: Guide[] };

export type ConceptsContent = {
  pagination: string;
  errors: string;
  rateLimits: string;
  webhooks: string;
};

export type GroupContent = {
  id: string;
  title: string;
  summary: string;
  operations: string[];
};

export type GroupsContent = { groups: GroupContent[] };

export type OperationContent = {
  summary: string;
  notes?: string;
  example: Omit<ExampleCall, "operation">;
};

export type ContentByKind = {
  overview: OverviewContent;
  quickstart: QuickstartContent;
  authentication: AuthenticationContent;
  guides: GuidesContent;
  concepts: ConceptsContent;
  groups: GroupsContent;
  operation: OperationContent;
};

export type UnitContent = ContentByKind[UnitKind];

export type StoredUnit = {
  /** Hash of the unit inputs, prompt version, and model. */
  hash: string;
  /** Hash of the descriptors this content cites, when it cites others. */
  refs?: string;
  model: string;
  promptVersion: string;
  content: UnitContent;
};

/** `docs/content.json`: generated content, owned by the pipeline. */
export type DocsContentFile = {
  schemaVersion: 1;
  provider: string;
  units: Record<string, StoredUnit>;
};

/** `docs/overrides.json`: human corrections, never written by the pipeline. */
export type DocsOverridesFile = {
  units: Record<string, Record<string, unknown>>;
};

export type Unit = {
  id: string;
  kind: UnitKind;
  hash: string;
  /** What is hashed into the key. */
  inputs: unknown;
  /** What the agent is shown. */
  context: unknown;
};

export type WorkBatch = {
  id: string;
  input: string;
  output: string;
  prompt: string;
  units: Array<{ id: string; kind: UnitKind; hash: string; reason: string }>;
};

export type WorkList = {
  provider: string;
  model: string;
  promptVersion: string;
  systemPrompt: string;
  total: number;
  unchanged: number;
  pending: number;
  batches: WorkBatch[];
};

export type ContentSchema = JsonSchema;

export function operationUnitId(operation: string): string {
  return `operations/${operation}`;
}

export function kindOf(id: string): UnitKind | undefined {
  if (id.startsWith("operations/")) return "operation";
  return (SECTION_KINDS as readonly string[]).includes(id) ? (id as SectionKind) : undefined;
}

export function operationOf(id: string): string {
  return id.slice("operations/".length);
}
