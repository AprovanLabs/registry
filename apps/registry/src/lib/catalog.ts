/**
 * Client-safe catalog types for static JSON under `/catalog/`.
 * Build-time emission lives in `pages/catalog/*.json.ts`.
 */


/** Version of the `/catalog/*.json` feeds. Bump it when a field is removed or changes meaning. */
export const CATALOG_VERSION = 1;

export type ProviderAuthMethod =
  | "bearer_token"
  | "api_key"
  | "oauth2_client"
  | "oauth2_authcode";

export interface ProviderAuthInfo {
  methods: ProviderAuthMethod[];
  /** False when the spec declared no securitySchemes (permissive fallback). */
  declared: boolean;
  apiKeyHeader: string | null;
  oauth: {
    authUrl: string | null;
    tokenUrl: string | null;
    scopes: Record<string, string>;
  } | null;
}

export interface CatalogProviderSummary {
  id: string;
  title: string;
  description: string | null;
  packageName: string;
  icon: string | null;
  auth: ProviderAuthInfo;
  /** Whether the provider can deliver outbound webhooks (bundler webhook intel). */
  webhooks: boolean;
  /** Vendor site (branding), when known. */
  site: string | null;
  /** Upstream spec origin — the vendor's domain, never an aggregator. */
  originDomain: string | null;
  originSpecUrl: string | null;
}

export interface CatalogIndexProvider {
  providerPath: string;
  title: string;
  summary: string | null;
  openApiIcon: string | null;
  operationCount: number;
  scorecardDomain: number | null;
  packageName: string;
}

export interface CatalogIndexOperation {
  providerPath: string;
  providerTitle: string;
  operationId: string;
  sdkPath: string;
  method: string;
  path: string;
  summary: string | null;
}

export interface CatalogIndex {
  schemaVersion: typeof CATALOG_VERSION;
  providers: CatalogIndexProvider[];
  updatedAt: string | null;
}

export interface CatalogOpsIndex {
  schemaVersion: typeof CATALOG_VERSION;
  operations: CatalogIndexOperation[];
  updatedAt: string | null;
}

export interface CatalogSchemaType {
  type?: string;
  format?: string;
  enum?: unknown[];
  default?: unknown;
  description?: string;
  items?: CatalogSchemaType;
  properties?: Record<string, CatalogSchemaType>;
  required?: string[];
  nullable?: boolean;
}

export interface CatalogOperationParameter {
  name: string;
  location: "query" | "path" | "header" | "cookie";
  required: boolean;
  description: string | null;
  schema: CatalogSchemaType;
}

export interface CatalogRequestBodyField {
  name: string;
  required: boolean;
  description: string | null;
  schema: CatalogSchemaType;
}

export interface CatalogOperationOutput {
  description: string | null;
  schema: CatalogSchemaType | null;
}

export interface CatalogOperation {
  operationId: string;
  sdkPath: string;
  httpMethod: string;
  httpPath: string;
  summary: string | null;
  description: string | null;
  tags: string[];
  parameters: CatalogOperationParameter[];
  requestBodyFields: CatalogRequestBodyField[];
  outputs: Record<string, CatalogOperationOutput>;
  /** True when the upstream OpenAPI operation omits a `responses` object. */
  responseUnknown: boolean;
}

export interface CatalogProviderDetail {
  schemaVersion: typeof CATALOG_VERSION;
  id: string;
  title: string;
  description: string | null;
  packageName: string;
  icon: string | null;
  version: string | null;
  importSample: string;
  createClientSample: string | null;
  scorecardDomain: number | null;
  scorecardInfrastructure: string | null;
  auth: ProviderAuthInfo;
  operations: CatalogOperation[];
}
