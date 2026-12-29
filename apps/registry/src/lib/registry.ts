import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import {
  cleanText,
  effectiveContent,
  kindOf,
  operationOf,
  renderProviderDocs,
  validateUnit,
  validationContext,
  type OperationContent,
  type DocsContentFile,
  type DocsOverridesFile,
  type DocsSummary,
  type DocPage,
} from "@utdk/docs";
import { contractContext, loadAdapterDocs, loadClaims, loadContractIndex, type ContractIndex } from "@utdk/docs/node";
import { deriveToolsPath, withClaims } from "@utdk/protocol";
import { attachClaims, claimsByAnchor, type PageClaim } from "@/lib/claims";
import type { CatalogOperationOutput, CatalogSchemaType } from "@/lib/catalog";
import type { WebhookIntelResult } from "@utdk/common/webhooks";
import type { ProviderManifest } from "@utdk/protocol";
import { displayFor, type CategoryId } from "@/lib/categories";
import { plainText, renderDoc, type Heading } from "@/lib/markdown";
import { apiHref, docHref, operationAnchor, tryHref } from "@/lib/site";

type OpenApiDocument = {
  info?: {
    title?: string;
    version?: string;
    description?: string;
    termsOfService?: string;
  };
  paths?: Record<string, Record<string, unknown>>;
  components?: {
    schemas?: Record<string, unknown>;
    parameters?: Record<string, unknown>;
    securitySchemes?: Record<string, unknown>;
  };
};

type OpenApiOperationRaw = {
  operationId?: string;
  "x-graphql"?: unknown;
  summary?: string;
  description?: string;
  parameters?: OpenApiParameterRaw[];
  requestBody?: {
    description?: string;
    required?: boolean;
    content?: Record<string, { schema?: unknown }>;
  };
  responses?: Record<string, { description?: string; content?: Record<string, { schema?: unknown }> }>;
  tags?: string[];
};

type OpenApiParameterRaw = {
  name?: string;
  in?: string;
  required?: boolean;
  description?: string;
  schema?: unknown;
  $ref?: string;
};

type ProvenanceJson = {
  pipeline?: {
    scorecard?: {
      infrastructure?: string;
      domain?: number;
    };
  };
};

export type RegistryOperation = {
  /** Canonical UTDK method path (e.g. "orgs.listForUser") — use this for SDK references and gateway calls */
  sdkPath: string;
  /** Raw OpenAPI operationId (e.g. "orgs/list-for-user") — internal reference only */
  operationId: string;
  httpMethod: string;
  httpPath: string;
  summary: string | null;
  description: string | null;
  parameters: RegistryParameter[];
  input: RegistryRequestBody | null;
  outputs: Record<string, CatalogOperationOutput>;
  /** True when the upstream OpenAPI operation omits a `responses` object. */
  responseUnknown: boolean;
  tags: string[];
};

export type RegistryParameter = {
  name: string;
  location: string;
  required: boolean;
  description: string | null;
  schema: unknown;
};

export type RegistryRequestBody = {
  description: string | null;
  required: boolean;
  schema: unknown;
};

type UtdkManifest = {
  name?: string;
  version?: string;
  description?: string;
  homepage?: string;
  license?: string;
  utdk?: {
    namespace?: string;
    provider?: string;
    providers?: string[];
    generation?: number;
    generatedAt?: string;
    openapi?: {
      title?: string;
      url?: string;
      version?: string;
      termsOfService?: string;
      icon?: string;
    };
    provenance?: RegistryProvenance;
    branding?: RegistryBranding;
  };
};

/** Chain of ownership — always the upstream vendor, never an aggregator. */
export type RegistryProvenance = {
  source?: string;
  originDomain?: string;
  originSpecUrl?: string;
  service?: string;
  retrievedAt?: string;
};

export type RegistryBranding = {
  logo?: string;
  site?: string;
};

/** LLM-generated auth intelligence (bundler auth phase → auth.json). */
export type RegistryAuthIntel = {
  summary: string;
  methods: ProviderAuthMethod[];
  apiKeyHeader: string | null;
  setupSteps: Array<{ title: string; detail: string }>;
  oauth: {
    authorizationUrl: string | null;
    tokenUrl: string | null;
    appRegistrationUrl: string | null;
    scopes: Array<{ name: string; description: string }>;
  } | null;
};

/**
 * LLM-generated webhook intelligence (bundler webhook-intel phase →
 * webhooks.json) — generation metadata, typed by the published
 * `@utdk/common/webhooks` shape rather than a local mirror.
 */
export type RegistryWebhookIntel = WebhookIntelResult;

export type RegistryDocPage = {
  slug: string;
  section: string;
  title: string;
  /** Short label for navigation. */
  label: string;
  html: string;
  headings: Heading[];
  /** Claims with details on this page. */
  claims?: PageClaim[];
};

export type ReferenceGroupLink = {
  slug: string;
  title: string;
  summary: string | null;
  operations: string[];
};

/** What the website shows about one API. */
export type ApiInfo = {
  name: string;
  category: CategoryId;
  summary: string;
  alias: string;
  authKind: string | null;
  baseUrl: string | null;
  apiVersion: string | null;
  toolCount: number;
  groups: ReferenceGroupLink[];
  guides: Array<{ slug: string; title: string; summary: string }>;
  overview: DocsSummary["overview"];
  example: { operation: string; description: string | null; code: string; args: Record<string, unknown> } | null;
  /** Operation path → one-line summary, for search. */
  operations: Array<[string, string]>;
};

/** Build-time descriptor manifest and curated examples behind try-it. */
export type ProviderTools = {
  manifest: ProviderManifest;
  examples: Map<string, { summary: string; args: Record<string, unknown> }>;
  hostDefaults: Record<string, string>;
  /** Set for hand-written adapters, which run through their contract namespace. */
  adapter: { credential?: string } | null;
};

/** Credential types the gateway can store (mirrors registry-server credentials). */
export type ProviderAuthMethod =
  | "bearer_token"
  | "api_key"
  | "oauth2_client"
  | "oauth2_authcode";

export type ProviderAuthInfo = {
  /** Credential types the provider's OpenAPI spec supports. */
  methods: ProviderAuthMethod[];
  /**
   * Whether the spec actually declared `securitySchemes`. When false the
   * methods list is a permissive fallback, not a provider guarantee.
   */
  declared: boolean;
  /** Header name for `api_key` credentials (e.g. `X-Figma-Token`). */
  apiKeyHeader: string | null;
  oauth: {
    authUrl: string | null;
    tokenUrl: string | null;
    /** scope → human description, straight from the spec. */
    scopes: Record<string, string>;
  } | null;
};

const ALL_AUTH_METHODS: ProviderAuthMethod[] = [
  "bearer_token",
  "api_key",
  "oauth2_client",
  "oauth2_authcode",
];

/**
 * Derive the supported credential avenues for a provider from its OpenAPI
 * `securitySchemes`. Specs that declare nothing (e.g. GitHub's official spec)
 * fall back to every method with `declared: false`.
 */
export function extractProviderAuth(
  openApiDocument: OpenApiDocument | null,
): ProviderAuthInfo {
  const schemes = openApiDocument?.components?.securitySchemes;
  const fallback: ProviderAuthInfo = {
    methods: ALL_AUTH_METHODS,
    declared: false,
    apiKeyHeader: null,
    oauth: null,
  };
  if (!schemes || typeof schemes !== "object") return fallback;

  const methods = new Set<ProviderAuthMethod>();
  let apiKeyHeader: string | null = null;
  let hasOAuth = false;
  const oauthInfo: NonNullable<ProviderAuthInfo["oauth"]> = {
    authUrl: null,
    tokenUrl: null,
    scopes: {},
  };

  for (const raw of Object.values(schemes)) {
    if (!raw || typeof raw !== "object") continue;
    const scheme = raw as Record<string, unknown>;
    const type = typeof scheme.type === "string" ? scheme.type.toLowerCase() : "";

    if (type === "http") {
      const httpScheme =
        typeof scheme.scheme === "string" ? scheme.scheme.toLowerCase() : "";
      if (httpScheme === "bearer") methods.add("bearer_token");
      continue;
    }

    if (type === "apikey") {
      methods.add("api_key");
      if (scheme.in === "header" && typeof scheme.name === "string") {
        apiKeyHeader ??= scheme.name;
      }
      continue;
    }

    if (type === "oauth2") {
      const flows =
        scheme.flows && typeof scheme.flows === "object"
          ? (scheme.flows as Record<string, unknown>)
          : {};
      for (const [flowName, rawFlow] of Object.entries(flows)) {
        if (!rawFlow || typeof rawFlow !== "object") continue;
        const flow = rawFlow as Record<string, unknown>;
        const scopes =
          flow.scopes && typeof flow.scopes === "object"
            ? (flow.scopes as Record<string, string>)
            : {};
        if (flowName === "clientCredentials") {
          methods.add("oauth2_client");
        } else if (flowName === "authorizationCode" || flowName === "implicit") {
          methods.add("oauth2_authcode");
        } else {
          continue;
        }
        hasOAuth = true;
        if (typeof flow.authorizationUrl === "string") {
          oauthInfo.authUrl = flow.authorizationUrl;
        }
        if (typeof flow.tokenUrl === "string") {
          oauthInfo.tokenUrl = flow.tokenUrl;
        }
        Object.assign(oauthInfo.scopes, scopes);
      }
      // OAuth2 providers virtually always accept their issued access token as
      // a bearer credential, so allow pasting one directly.
      methods.add("bearer_token");
    }
  }

  if (methods.size === 0) return fallback;
  return {
    methods: [...methods],
    declared: true,
    apiKeyHeader,
    oauth: hasOAuth ? oauthInfo : null,
  };
}

export type RegistryEntry = {
  kind: "namespace" | "provider";
  providerPath: string;
  packageName: string;
  title: string;
  description: string | null;
  summary: string | null;
  version: string | null;
  homepage: string | null;
  license: string | null;
  generatedAt: string | null;
  openApiTitle: string | null;
  openApiVersion: string | null;
  openApiUrl: string | null;
  termsOfService: string | null;
  openApiIcon: string | null;
  operationCount: number;
  scorecardDomain: number | null;
  scorecardInfrastructure: string | null;
  auth: ProviderAuthInfo;
  authIntel: RegistryAuthIntel | null;
  webhookIntel: RegistryWebhookIntel | null;
  provenance: RegistryProvenance | null;
  branding: RegistryBranding | null;
  operations: RegistryOperation[];
  parentProviderPath: string | null;
  parentPackageName: string | null;
  childProviderPaths: string[];
  docsGenerated: boolean;
  docs: RegistryDocPage[];
  api: ApiInfo;
  tools: ProviderTools | null;
  importSample: string;
  createClientSample: string | null;
};

export type RegistryCatalog = {
  entries: RegistryEntry[];
  namespaceCount: number;
  providerCount: number;
  documentedCount: number;
  updatedAt: string | null;
};

export const workspaceRoot = findWorkspaceRoot(process.cwd());
const packagesRoot = path.join(workspaceRoot, "packages", "utdk");

let registryCatalogPromise: Promise<RegistryCatalog> | undefined;

export async function getRegistryCatalog(): Promise<RegistryCatalog> {
  registryCatalogPromise ??= buildRegistryCatalog();
  return registryCatalogPromise;
}

export async function getRegistryEntry(
  providerPath: string,
): Promise<RegistryEntry | undefined> {
  const catalog = await getRegistryCatalog();

  return catalog.entries.find((entry) => entry.providerPath === providerPath);
}

/**
 * Converts a segment (e.g. "list-for-user" or "listWebhooks") to camelCase
 * (e.g. "listForUser" / "listWebhooks"). Must match @utdk client's toCamelCase,
 * including splitting existing camelCase / PascalCase identifiers.
 */
function segmentToCamelCase(segment: string): string {
  const words = segment
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Za-z])([0-9])/g, "$1 $2")
    .replace(/([0-9])([A-Za-z])/g, "$1 $2")
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (words.length === 0) return "_";

  const [first = "_", ...rest] = words;
  return (
    first.toLowerCase() +
    rest.map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join("")
  );
}

/**
 * Converts an OpenAPI operationId (e.g. "orgs/list-for-user") to the canonical
 * UTDK SDK path (e.g. "orgs.listForUser").
 */
function operationIdToSdkPath(operationId: string): string {
  return operationId
    .split("/")
    .filter(Boolean)
    .map(segmentToCamelCase)
    .join(".");
}

async function buildRegistryCatalog(): Promise<RegistryCatalog> {
  const candidatePaths = await discoverEntryDirectories(packagesRoot);

  const entries = (
    await Promise.all(
      candidatePaths.map(async (relativePath) =>
        buildRegistryEntry(relativePath),
      ),
    )
  )
    .filter((entry): entry is RegistryEntry => entry !== null)
    .sort((left, right) =>
      left.providerPath.localeCompare(right.providerPath, undefined, {
        sensitivity: "base",
      }),
    );

  const entryMap = new Map(entries.map((entry) => [entry.providerPath, entry]));

  for (const entry of entries) {
    if (entry.kind === "namespace") {
      const manifestChildPaths = entry.childProviderPaths.filter((providerPath) =>
        entryMap.has(providerPath),
      );

      entry.childProviderPaths = manifestChildPaths.length
        ? manifestChildPaths
        : entries
            .filter((candidate) => candidate.parentProviderPath === entry.providerPath)
            .map((candidate) => candidate.providerPath)
            .sort();
    }

    if (entry.parentProviderPath) {
      entry.parentPackageName =
        entryMap.get(entry.parentProviderPath)?.packageName ?? null;
    }
  }

  const documentedCount = entries.filter(
    (entry) => entry.docs.length > 0,
  ).length;
  const updatedAt = entries.reduce<string | null>((latest, entry) => {
    if (!entry.generatedAt) {
      return latest;
    }

    if (!latest) {
      return entry.generatedAt;
    }

    return entry.generatedAt > latest ? entry.generatedAt : latest;
  }, null);

  return {
    entries,
    namespaceCount: entries.filter((entry) => entry.kind === "namespace").length,
    providerCount: entries.filter((entry) => entry.kind === "provider").length,
    documentedCount,
    updatedAt,
  };
}

async function buildRegistryEntry(
  relativePath: string,
): Promise<RegistryEntry | null> {
  const absolutePath = path.join(packagesRoot, relativePath);
  const manifest = await readJson<UtdkManifest>(path.join(absolutePath, "package.json"));
  const openApiDocument = await readJson<OpenApiDocument>(
    path.join(absolutePath, "openapi.json"),
  );
  const provenance = await readJson<ProvenanceJson>(
    path.join(absolutePath, "provenance.json"),
  );
  const authIntelFile = await readJson<{ auth?: RegistryAuthIntel }>(
    path.join(absolutePath, "auth.json"),
  );
  // Malformed webhook intel must not take the provider page down: warn at
  // build time naming the provider, and render the page without the section.
  const webhookIntelFile = await readJsonWarnOnMalformed<{ webhooks?: RegistryWebhookIntel }>(
    path.join(absolutePath, "webhooks.json"),
    `provider "${relativePath}" webhooks.json`,
  );

  const manifestNamespace = manifest?.utdk?.namespace ?? null;
  const manifestProvider = manifest?.utdk?.provider ?? null;
  const providerPath = manifestNamespace ?? manifestProvider ?? relativePath;

  if (!providerPath || providerPath === ".") {
    return null;
  }

  const kind = manifestNamespace ? "namespace" : "provider";
  const packageName = manifest?.name ?? `@utdk/${providerPath}`;
  const title =
    manifest?.utdk?.openapi?.title ??
    openApiDocument?.info?.title ??
    toDisplayTitle(providerPath);
  const descriptionMarkdown =
    manifest?.description ?? openApiDocument?.info?.description ?? null;
  const description = collapseWhitespace(stripMarkdown(descriptionMarkdown));
  const { docs, docsGenerated, api, tools } = await loadDocs(relativePath, {
    id: providerPath,
    title,
    description,
  });
  const summary = providerPath === "common" ? description : api.summary;
  const childProviderPaths =
    kind === "namespace" ? [...(manifest?.utdk?.providers ?? [])].sort() : [];
  const parentProviderPath =
    kind === "provider" && providerPath.includes("/")
      ? path.posix.dirname(providerPath)
      : null;

  const scorecardDomain = provenance?.pipeline?.scorecard?.domain ?? null;
  const scorecardInfrastructure =
    provenance?.pipeline?.scorecard?.infrastructure ?? null;
  const operations = extractOperations(openApiDocument);

  return {
    kind,
    providerPath,
    packageName,
    title,
    description,
    summary,
    version: manifest?.version ?? openApiDocument?.info?.version ?? null,
    homepage: manifest?.homepage ?? null,
    license: manifest?.license ?? null,
    generatedAt: manifest?.utdk?.generatedAt ?? null,
    openApiTitle:
      manifest?.utdk?.openapi?.title ?? openApiDocument?.info?.title ?? null,
    openApiVersion:
      manifest?.utdk?.openapi?.version ?? openApiDocument?.info?.version ?? null,
    openApiUrl: manifest?.utdk?.openapi?.url ?? null,
    termsOfService:
      manifest?.utdk?.openapi?.termsOfService ??
      openApiDocument?.info?.termsOfService ??
      null,
    openApiIcon: manifest?.utdk?.openapi?.icon ?? null,
    operationCount: countOperations(openApiDocument) || api.toolCount,
    scorecardDomain,
    scorecardInfrastructure,
    auth: extractProviderAuth(openApiDocument),
    authIntel: authIntelFile?.auth ?? null,
    webhookIntel: webhookIntelFile?.webhooks ?? null,
    provenance: manifest?.utdk?.provenance ?? null,
    branding: manifest?.utdk?.branding ?? null,
    operations,
    parentProviderPath,
    parentPackageName: null,
    childProviderPaths,
    docsGenerated,
    docs,
    api,
    tools,
    importSample: buildImportSample(kind, packageName, providerPath, childProviderPaths),
    createClientSample:
      kind === "provider"
        ? `import { create${toPascalCase(providerPath)}Client } from "${packageName}"`
        : null,
  };
}

const HTTP_METHODS = ["get", "post", "put", "patch", "delete", "head", "options", "trace"] as const;

function extractOperations(openApiDocument: OpenApiDocument | null): RegistryOperation[] {
  if (!openApiDocument?.paths) {
    return [];
  }

  const operations: RegistryOperation[] = [];
  let autoIndex = 0;

  for (const [apiPath, pathItem] of Object.entries(openApiDocument.paths)) {
    for (const method of HTTP_METHODS) {
      const raw = (pathItem as Record<string, unknown>)[method] as OpenApiOperationRaw | undefined;

      if (!raw || typeof raw !== "object") {
        continue;
      }

      autoIndex += 1;
      const operationId =
        raw.operationId?.trim() ||
        `op_${method}_${autoIndex}`;

      const parameters: RegistryParameter[] = (raw.parameters ?? [])
        .filter((p): p is OpenApiParameterRaw => Boolean(p && typeof p === "object" && !("$ref" in p)))
        .map((p) => ({
          name: p.name ?? "",
          location: p.in ?? "query",
          required: p.required ?? false,
          description: collapseWhitespace(p.description ?? null),
          schema: p.schema ?? null,
        }));

      let input: RegistryRequestBody | null = null;

      if (raw.requestBody) {
        const contentEntry = raw.requestBody.content
          ? Object.values(raw.requestBody.content)[0]
          : undefined;

        input = {
          description: collapseWhitespace(raw.requestBody.description ?? null),
          required: raw.requestBody.required ?? false,
          schema: contentEntry?.schema ?? null,
        };
      }

      const responseUnknown =
        !raw.responses || Object.keys(raw.responses).length === 0;
      const outputs: Record<string, CatalogOperationOutput> = {};

      for (const [statusCode, responseObj] of Object.entries(raw.responses ?? {})) {
        if (!responseObj || typeof responseObj !== "object") {
          continue;
        }

        const contentEntry = responseObj.content
          ? Object.values(responseObj.content)[0]
          : undefined;

        const schema = contentEntry?.schema;
        outputs[statusCode] = {
          description: collapseWhitespace((responseObj as { description?: string }).description ?? null),
          schema: schema && typeof schema === "object" ? (schema as CatalogSchemaType) : null,
        };
      }

      operations.push({
        sdkPath: operationIdToSdkPath(operationId),
        operationId,
        httpMethod: method.toUpperCase(),
        // GraphQL-backed operations share an endpoint under `<endpoint>#<name>`.
        httpPath: raw["x-graphql"] ? apiPath.split("#")[0]! : apiPath,
        summary: collapseWhitespace(raw.summary ?? null),
        description: collapseWhitespace(raw.description ?? null),
        parameters,
        input,
        outputs,
        responseUnknown,
        tags: raw.tags ?? [],
      });
    }
  }

  return operations;
}

async function discoverEntryDirectories(rootDirectory: string): Promise<string[]> {
  const directories = await walkDirectories(rootDirectory);

  const entryDirectories: string[] = [];

  for (const directory of directories) {
    const relativePath = path.relative(rootDirectory, directory);

    if (!relativePath || relativePath === ".") {
      continue;
    }

    const hasManifest = await readJson<UtdkManifest>(path.join(directory, "package.json"));
    const hasOpenApi = existsSync(path.join(directory, "openapi.json"));

    if (hasManifest || hasOpenApi) {
      entryDirectories.push(relativePath.split(path.sep).join("/"));
    }
  }

  return entryDirectories;
}

async function walkDirectories(directory: string): Promise<string[]> {
  const children = await readdir(directory, { withFileTypes: true });
  const nestedDirectories: string[] = [];

  for (const child of children) {
    if (
      !child.isDirectory() ||
      child.name.startsWith(".") ||
      child.name === "dist" ||
      child.name === "node_modules"
    ) {
      continue;
    }

    const childPath = path.join(directory, child.name);

    nestedDirectories.push(childPath);
    nestedDirectories.push(...(await walkDirectories(childPath)));
  }

  return nestedDirectories;
}

/** Keeps every reference page well under the 300 KB page budget. */
const REFERENCE_BUDGET = 100_000;

type Chunk = { slug: string; label: string; title: string; markdown: string; operations: string[] };

function referenceChunks(page: DocPage, label: string, operations: string[]): Chunk[] {
  const slug = page.path.replace(/\.md$/u, "");
  if (page.markdown.length <= REFERENCE_BUDGET || operations.length < 2) {
    return [{ slug, label, title: page.title, markdown: page.markdown, operations }];
  }
  const starts = operations.map((operation) => page.markdown.indexOf(`\n## ${operation}\n`));
  const sections = starts.map((start, index) =>
    page.markdown.slice(start, starts[index + 1] ?? page.markdown.length).trim()
  );
  const head = page.markdown.slice(0, starts[0]).replace(/^- \[`.*$/gmu, "").trim();
  const parts = Math.ceil(page.markdown.length / REFERENCE_BUDGET);
  const target = page.markdown.length / parts;
  const buckets: number[][] = [[]];
  let size = 0;
  sections.forEach((section, index) => {
    if (size > 0 && size + section.length > target && buckets.length < parts) {
      buckets.push([]);
      size = 0;
    }
    buckets.at(-1)!.push(index);
    size += section.length;
  });
  return buckets.map((bucket, index) => {
    const suffix = ` (part ${index + 1} of ${buckets.length})`;
    return {
      slug: index === 0 ? slug : `${slug}--${index + 1}`,
      label: label + suffix,
      title: page.title + suffix,
      markdown: [head, ...bucket.map((i) => sections[i]!)].join("\n\n"),
      operations: bucket.map((i) => operations[i]!),
    };
  });
}

let contractIndexPromise: Promise<ContractIndex> | undefined;

async function loadDocs(
  relativePath: string,
  fallback: { id: string; title: string; description: string | null }
): Promise<{ docs: RegistryDocPage[]; docsGenerated: boolean; api: ApiInfo; tools: ProviderTools | null }> {
  const providerDir = path.join(packagesRoot, relativePath);
  contractIndexPromise ??= loadContractIndex(path.join(workspaceRoot, "packages", "contracts"));
  const contracts = await contractIndexPromise;
  let manifest = await readJson<ProviderManifest>(path.join(providerDir, "manifest.json"));
  let context = manifest ? { ...contractContext(contracts, manifest.namespace), ...loadClaims(packagesRoot, relativePath, true) } : {};
  const display = displayFor(fallback.id, manifest?.title ?? fallback.title, fallback.description);
  if (!manifest) {
    const pkg = await readJson<Parameters<typeof loadAdapterDocs>[2]>(path.join(providerDir, "package.json"));
    const adapter =
      pkg &&
      (await loadAdapterDocs(path.join(packagesRoot, "dist"), relativePath, pkg, contracts, display.name));
    if (adapter) ({ manifest, context } = adapter);
  }
  const alias = deriveToolsPath(manifest?.namespace ?? fallback.id);
  const providerRoute = context.adapter?.provider ?? manifest?.namespace ?? fallback.id;
  const api: ApiInfo = {
    name: display.name,
    category: display.category,
    summary: display.summary ?? `${display.name} operations available through tools.${alias}.`,
    alias,
    authKind: manifest?.auth?.kind ?? null,
    baseUrl: manifest?.baseUrl ?? null,
    apiVersion: manifest?.version ?? null,
    toolCount: manifest?.tools.length ?? 0,
    groups: [],
    guides: [],
    overview: null,
    example: null,
    operations: [],
  };
  if (!manifest?.tools.length) return { docs: [], docsGenerated: false, api, tools: null };
  const content = await readJson<DocsContentFile>(path.join(providerDir, "docs", "content.json"));
  const overrides = await readJson<DocsOverridesFile>(
    path.join(providerDir, "docs", "overrides.json")
  );
  manifest = { ...manifest, tools: withClaims(manifest.tools, loadClaims(packagesRoot, relativePath)) };
  const claims = claimsByAnchor(manifest.tools, context);
  const withDetails = (doc: { html: string; headings: Heading[] }) => ({ ...doc, ...attachClaims(doc.html, claims) });
  const rendered = renderProviderDocs(manifest, content ?? undefined, overrides ?? undefined, context);
  const sectionOf = new Map(
    rendered.navigation.sections.flatMap((section) =>
      section.pages.map((page) => [page.path, section.title] as const)
    )
  );
  const groupOf = new Map(rendered.summary.groups.map((group) => [`reference/${group.id}.md`, group]));

  const docPrefix = apiHref(providerRoute);
  const docs = rendered.pages.flatMap((page): RegistryDocPage[] => {
    const section = sectionOf.get(page.path) ?? "Docs";
    const dir = path.posix.dirname(page.path);
    const markdown = page.markdown
      .replace(/^#\s+.+\n+/u, "")
      .replace(/\]\(([\w./-]+)\.md\)/gu, (_, target: string) =>
        `](${docHref(providerRoute, path.posix.join(dir, target))})`
      );
    const group = groupOf.get(page.path);
    if (group) {
      return referenceChunks({ ...page, markdown }, group.title, group.operations).map((chunk) => {
        api.groups.push({
          slug: chunk.slug,
          title: chunk.label,
          summary: group.summary ? plainText(group.summary) : null,
          operations: chunk.operations,
        });
        // The outline replaces the operation index the renderer prints up top.
        const body = chunk.markdown.replace(/^- \[`[^`]+`\]\(#[\w-]*\)\n?/gmu, "").trim();
        const page = withDetails(renderDoc(body, operationAnchor, docPrefix));
        if (!context.adapter) {
          const byAnchor = new Map(chunk.operations.map((op) => [operationAnchor(op), op]));
          page.html = page.html.replace(/<h2 id="([^"]+)">(.*?)<\/h2>\n?/gu, (all, anchor: string, inner: string) => {
            const op = byAnchor.get(anchor);
            if (!op) return all;
            return `<h2 id="${anchor}">${inner}</h2><p class="try-link"><a href="${tryHref(fallback.id, op)}" aria-label="Try ${op} in the browser">Try it →</a></p>`;
          });
        }
        return { slug: chunk.slug, section, title: chunk.title, label: chunk.label, ...page };
      });
    }
    return [
      {
        slug: page.path.replace(/\.md$/u, ""),
        section,
        title: page.title,
        label: section === "Guides" || section === "Reference" ? page.title : section,
        ...withDetails(renderDoc(markdown, section === "Reference" ? operationAnchor : undefined, docPrefix)),
      },
    ];
  });

  const { overview, guides, firstCall, firstCallCode } = rendered.summary;
  api.overview = overview;
  if (overview) api.summary = plainText(overview.summary);
  api.guides = guides.map((guide) => ({
    slug: `guides/${guide.id}`,
    title: guide.title,
    summary: plainText(guide.summary),
  }));
  if (firstCall && firstCallCode) {
    api.example = {
      operation: firstCall.operation,
      description: firstCall.description ? plainText(firstCall.description) : null,
      code: firstCallCode,
      args: firstCall.args,
    };
  }
  api.operations = manifest.tools.map((tool) => [
    tool.operation,
    plainText(tool.summary).slice(0, 100),
  ]);
  const examples: ProviderTools["examples"] = new Map();
  if (content || overrides) {
    const validation = validationContext(manifest);
    for (const [unitId, unit] of effectiveContent(content ?? undefined, overrides ?? undefined)) {
      if (kindOf(unitId) !== "operation" || validateUnit(validation, unitId, unit).length) continue;
      const curated = unit as OperationContent;
      examples.set(operationOf(unitId), { summary: cleanText(curated.summary), args: curated.example.args });
    }
  }
  const source = context.adapter ? "" : await readFile(path.join(providerDir, "index.ts"), "utf8").catch(() => "");
  const defaults = /"hostDefaults":\s*(\{[^}]*\})/u.exec(source)?.[1];
  let hostDefaults: Record<string, string> = {};
  try {
    if (defaults) hostDefaults = JSON.parse(defaults) as Record<string, string>;
  } catch {
    // Defaults are only hints for the credential form.
  }
  const tools: ProviderTools = {
    manifest,
    examples,
    hostDefaults,
    adapter: context.adapter
      ? {
          ...(context.adapter.credential ? { credential: context.adapter.credential } : {}),
        }
      : null,
  };
  return { docs, docsGenerated: rendered.navigation.generated, api, tools };
}

async function readJson<T>(filePath: string): Promise<T | null> {
  try {
    const content = await readFile(filePath, "utf8");

    return JSON.parse(content) as T;
  } catch {
    return null;
  }
}

/**
 * Like readJson, but a file that exists and fails to parse emits a build
 * warning naming the source instead of being silently indistinguishable
 * from an absent file.
 */
async function readJsonWarnOnMalformed<T>(filePath: string, label: string): Promise<T | null> {
  let content: string;
  try {
    content = await readFile(filePath, "utf8");
  } catch {
    return null;
  }
  try {
    return JSON.parse(content) as T;
  } catch (error) {
    console.warn(
      `[registry] Malformed ${label} (${filePath}): ${error instanceof Error ? error.message : String(error)} — section omitted.`,
    );
    return null;
  }
}

function countOperations(openApiDocument: OpenApiDocument | null): number {
  if (!openApiDocument?.paths) {
    return 0;
  }

  const methods = new Set([
    "get",
    "post",
    "put",
    "patch",
    "delete",
    "head",
    "options",
    "trace",
  ]);

  return Object.values(openApiDocument.paths).reduce((count, pathDefinition) => {
    return (
      count +
      Object.keys(pathDefinition).filter((method) => methods.has(method)).length
    );
  }, 0);
}

function buildImportSample(
  kind: RegistryEntry["kind"],
  packageName: string,
  providerPath: string,
  childProviderPaths: string[],
): string {
  if (kind === "namespace") {
    const firstChild = childProviderPaths[0];

    if (firstChild) {
      return `import { ${toImportIdentifier(firstChild)} } from "${packageName}"`;
    }

    return `import * as ${toImportIdentifier(providerPath)} from "${packageName}"`;
  }

  return `import ${toImportIdentifier(providerPath)} from "${packageName}"`;
}

function toImportIdentifier(value: string): string {
  const parts = value
    .split("/")
    .flatMap((segment) => segment.split(/[^a-zA-Z0-9]+/))
    .filter(Boolean)
    .map((segment) => segment.toLowerCase());

  const [firstPart = "client", ...rest] = parts;

  return [
    firstPart,
    ...rest.map((segment) => segment[0]!.toUpperCase() + segment.slice(1)),
  ].join("");
}

function toPascalCase(value: string): string {
  return value
    .split("/")
    .flatMap((segment) => segment.split(/[^a-zA-Z0-9]+/))
    .filter(Boolean)
    .map((segment) => segment[0]!.toUpperCase() + segment.slice(1).toLowerCase())
    .join("");
}

function toDisplayTitle(value: string): string {
  return value
    .split("/")
    .map((segment) =>
      segment
        .split(/[^a-zA-Z0-9]+/)
        .filter(Boolean)
        .map((part) => part[0]!.toUpperCase() + part.slice(1))
        .join(" "),
    )
    .join(" / ");
}

function stripMarkdown(value: string | null): string {
  if (!value) {
    return "";
  }

  return value
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "").replace(/(\*\*|__)/g, "")
    .trim();
}

function collapseWhitespace(value: string | null | undefined): string | null {
  if (!value) {
    return null;
  }

  return value.replace(/\s+/g, " ").trim();
}

function findWorkspaceRoot(startDirectory: string): string {
  let currentDirectory = path.resolve(startDirectory);

  while (true) {
    if (existsSync(path.join(currentDirectory, "packages", "utdk"))) {
      return currentDirectory;
    }

    const parentDirectory = path.dirname(currentDirectory);

    if (parentDirectory === currentDirectory) {
      throw new Error("Could not locate workspace root containing packages/utdk.");
    }

    currentDirectory = parentDirectory;
  }
}
