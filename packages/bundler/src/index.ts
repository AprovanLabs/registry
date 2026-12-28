import { existsSync } from "node:fs";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { compileProvider } from "./compile.js";
import { loadProviderConfig, type ProviderConfig } from "./provider-config.js";
import { normalizeOpenApiDocument } from "./spec.js";
import { augmentProviderDocs, type AugmentProviderDocsResult } from "./docs/augment.js";
import { loadProviderDocs, type LoadProviderDocsOptions, type LoadProviderDocsResult } from "./docs/load.js";
import { applyProviderOpenApiOptions, buildPublicTypeMap, loadOpenApiDocument } from "./openapi.js";
import {
  assertSchemaOperationPairing,
  assertValidSdl,
  loadGraphqlSchemaSource,
} from "./graphql-schema.js";
import { buildGraphqlTypeIndex, GRAPHQL_INDEX_MANIFEST_FILENAME, GRAPHQL_INDEX_RECORDS_FILENAME } from "./graphql-index.js";
import { runAuthIntelPhase, type RunAuthIntelPhaseOptions, type RunAuthIntelPhaseResult } from "./phases/authIntel.js";
import {
  runWebhookIntelPhase,
  type RunWebhookIntelPhaseOptions,
  type RunWebhookIntelPhaseResult,
} from "./phases/webhookIntel.js";
import { runResearchPhase, type RunResearchPhaseOptions, type RunResearchPhaseResult } from "./phases/research.js";
import { runReviewPhase, type RunReviewPhaseOptions, type RunReviewPhaseResult } from "./phases/review.js";
import { runShipPhase, type RunShipPhaseOptions, type RunShipPhaseResult } from "./phases/ship.js";
import {
  DEFAULT_DOCS_CACHE_ROOT,
  DEFAULT_OUTPUT_ROOT,
  getProviderClientImportPath,
  getProviderPackageRootName,
  loadRegistryProviders,
  resolveProvider,
  resolveProviderDocsOutputDir,
  resolveProviderOutputDir,
  resolveProviderPackageRootDir,
  splitProviderName,
} from "./provider.js";
import {
  createProviderSchemaTypes,
  createSchemaRenderContext,
  renderCopyAssetsScript,
  renderNamespaceEntry,
  renderNamespacePackageJson,
  renderRootClient,
  renderProviderEntry,
  renderProviderGroupTypes,
  renderProviderMetadata,
  renderProviderPackageJson,
  renderProviderReadme,
  renderProviderTypesIndex,
  renderRootPackageEntry,
  renderRootPackageJson,
  renderRootTsconfig,
} from "./render.js";
import type { OpenAPIV3 } from "openapi-types";

export {
  runAuthIntelPhase,
  type RunAuthIntelPhaseOptions,
  type RunAuthIntelPhaseResult,
  runWebhookIntelPhase,
  type RunWebhookIntelPhaseOptions,
  type RunWebhookIntelPhaseResult,
  runResearchPhase,
  type RunResearchPhaseOptions,
  type RunResearchPhaseResult,
  runReviewPhase,
  type RunReviewPhaseOptions,
  type RunReviewPhaseResult,
  runShipPhase,
  type RunShipPhaseOptions,
  type RunShipPhaseResult,
};

export type GenerateRegistryTypesOptions = {
  provider: string;
  outputRoot?: string;
  /**
   * Spec to generate from. Defaults to fetching `provider.url`. Pass the
   * already-shipped `openapi.json` to re-run codegen against the exact document
   * a provider currently ships, so the diff is codegen-only and does not fold in
   * whatever upstream changed since the provider was last generated.
   */
  openApiDocument?: OpenAPIV3.Document;
  /** Overrides `data/providers/<provider>.json`. */
  config?: ProviderConfig;
};

export type GenerateRegistryTypesResult = {
  provider: string;
  outputPaths: string[];
  toolCount: number;
  /**
   * Type-index size for providers that ship a GraphQL schema — the number
   * that tells you when the artifact needs splitting (tasks.md 2.3). `null`
   * for providers with no `graphqlSchemaUrl`.
   */
  graphqlIndex: { typeCount: number; sizeBytes: number } | null;
};

export type LoadRegistryProviderDocsOptions = LoadProviderDocsOptions;
export type LoadRegistryProviderDocsResult = LoadProviderDocsResult;

export type AugmentRegistryProviderDocsOptions = {
  provider: string;
  docsCacheRoot?: string;
  outputRoot?: string;
  overwriteDocs?: boolean;
};

export type AugmentRegistryProviderDocsResult = {
  provider: string;
  readmePath: string;
  docsPaths: string[];
  packageJsonPath: string;
  staleReason: string;
  metadata: AugmentProviderDocsResult["metadata"];
};

async function writeTextFile(filePath: string, contents: string): Promise<string> {
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, contents, "utf8");
  return filePath;
}

async function readOptionalTextFile(filePath: string): Promise<string | undefined> {
  try {
    return await readFile(filePath, "utf8");
  } catch (error: unknown) {
    if (typeof error === "object" && error && "code" in error && error.code === "ENOENT") {
      return undefined;
    }

    throw error;
  }
}

export async function loadRegistryProviderDocs(
  options: LoadRegistryProviderDocsOptions,
): Promise<LoadRegistryProviderDocsResult> {
  return loadProviderDocs(options);
}

export async function augmentRegistryProviderDocs(
  options: AugmentRegistryProviderDocsOptions,
): Promise<AugmentRegistryProviderDocsResult> {
  const docsCacheRoot = options.docsCacheRoot ?? DEFAULT_DOCS_CACHE_ROOT;
  const outputRoot = options.outputRoot ?? DEFAULT_OUTPUT_ROOT;
  const providers = await loadRegistryProviders();
  const provider = resolveProvider(providers, options.provider);
  const rawOpenApiDocument = await loadOpenApiDocument(provider);
  // Same single-document rule as generateRegistryTypes: docs describe the tools,
  // so they must be built from the document the tools were converted from.
  const openApiDocument = normalizeOpenApiDocument(applyProviderOpenApiOptions(rawOpenApiDocument, provider));
  const { tools, clientToolMap } = compileProvider(openApiDocument, provider, await loadProviderConfig(provider.name), {
    manifest: false,
  });
  const graphqlSchemaSdl = provider.graphqlSchemaUrl
    ? await readOptionalTextFile(path.join(resolveProviderOutputDir(provider.name, outputRoot), "schema.graphql"))
    : undefined;
  const augmented = await augmentProviderDocs({
    provider: provider.name,
    providerOptions: provider.options,
    openApiDocument,
    graphqlSchemaSdl,
    tools,
    clientToolMap,
    docsCacheRoot,
    outputRoot,
    overwriteDocs: options.overwriteDocs,
  });
  const providerDir = resolveProviderOutputDir(provider.name, outputRoot);
  const readmePath = path.join(providerDir, "README.md");
  const docsDir = resolveProviderDocsOutputDir(provider.name, outputRoot);
  const packageJsonPath = path.join(providerDir, "package.json");
  const previousPackageJson = await readOptionalTextFile(packageJsonPath);

  await rm(docsDir, { recursive: true, force: true });

  const docsPaths = await Promise.all(
    augmented.docs.map((doc) => writeTextFile(path.join(docsDir, doc.relativePath), doc.content)),
  );

  await Promise.all([
    writeTextFile(
      readmePath,
      renderProviderReadme(provider, {
        generatedReadme: augmented.readme,
      }),
    ),
    writeTextFile(
      packageJsonPath,
      renderProviderPackageJson(provider, openApiDocument, previousPackageJson, undefined, {
        docsMetadata: augmented.metadata,
        // Suite leaves are private subpaths of the root "utdk" package —
        // keep the docs rewrite consistent with the scaffold.
        includePackageName: splitProviderName(provider.name).length === 1,
      }),
    ),
  ]);

  return {
    provider: provider.name,
    readmePath,
    docsPaths,
    packageJsonPath,
    staleReason: augmented.staleReason,
    metadata: augmented.metadata,
  };
}

export async function generateRegistryTypes(
  options: GenerateRegistryTypesOptions,
): Promise<GenerateRegistryTypesResult> {
  const providers = await loadRegistryProviders();
  const provider = resolveProvider(providers, options.provider);
  const rawOpenApiDocument = options.openApiDocument ?? (await loadOpenApiDocument(provider));
  // One document, used for the compiler, the type maps, and the shipped `openapi.json`.
  const openApiDocument = normalizeOpenApiDocument(applyProviderOpenApiOptions(rawOpenApiDocument, provider));
  // A schema source and a GraphQL operation must both be present or neither —
  // check before any artifact is written so a mismatch fails the whole build,
  // not just the schema file.
  assertSchemaOperationPairing(provider, openApiDocument);
  // Fetched and validated up front, alongside the OpenAPI document: malformed
  // SDL must fail the build rather than ship (tech-plan D2).
  const graphqlSchemaSdl = provider.graphqlSchemaUrl
    ? await (async () => {
        const { sdl } = await loadGraphqlSchemaSource(provider);
        assertValidSdl(provider.name, sdl);
        return sdl.endsWith("\n") ? sdl : `${sdl}\n`;
      })()
    : undefined;
  // Built from the same validated SDL the schema.graphql write uses, so the
  // index and the shipped schema never disagree about what a type looks like.
  const graphqlTypeIndex = graphqlSchemaSdl !== undefined ? buildGraphqlTypeIndex(provider.name, graphqlSchemaSdl) : undefined;
  const config = options.config ?? (await loadProviderConfig(provider.name));
  const { tools, clientToolMap, transport, manifest } = compileProvider(openApiDocument, provider, config);
  // Built up front so the public type map shares the renderer's named component
  // types. Without it, response `$ref`s get inlined here — unbounded work on
  // specs whose components reference each other heavily.
  const schemaTypes = createProviderSchemaTypes(openApiDocument);
  const publicTypeMap = buildPublicTypeMap(openApiDocument, tools, createSchemaRenderContext(schemaTypes));

  const outputRoot = options.outputRoot ?? DEFAULT_OUTPUT_ROOT;
  const providerDir = resolveProviderOutputDir(provider.name, outputRoot);
  const providerPackageRootDir = resolveProviderPackageRootDir(provider.name, outputRoot);
  const providerPackageJsonPath = path.join(providerPackageRootDir, "package.json");
  const providerLeafPackageJsonPath = path.join(providerDir, "package.json");
  const legacyRuntimePath = path.join(providerDir, "runtime.ts");
  const providerSegments = splitProviderName(provider.name);
  const providerClientImportPath = getProviderClientImportPath(provider.name);
  // The registry can hold hundreds of services per vendor namespace, but the
  // namespace index/package must only reference services that have actually
  // been generated — otherwise it would re-export modules that don't exist.
  const namespaceProviders = providers.filter(
    (entry) =>
      getProviderPackageRootName(entry.name) === getProviderPackageRootName(provider.name) &&
      (entry.name === provider.name ||
        existsSync(path.join(resolveProviderOutputDir(entry.name, outputRoot), "index.ts"))),
  );
  const previousRootPackageJson = await readOptionalTextFile(path.join(outputRoot, "package.json"));
  const previousProviderPackageJson = await readOptionalTextFile(providerPackageJsonPath);
  const previousLeafPackageJson =
    providerLeafPackageJsonPath === providerPackageJsonPath
      ? previousProviderPackageJson
      : await readOptionalTextFile(providerLeafPackageJsonPath);

  await rm(legacyRuntimePath, { force: true });

  const namespaceOutputPaths =
    providerSegments.length > 1
      ? await Promise.all([
          writeTextFile(
            providerPackageJsonPath,
            renderNamespacePackageJson(provider.name, namespaceProviders, previousProviderPackageJson),
          ),
          ...providerSegments.slice(0, -1).map((_, index) => {
            const namespaceSegments = providerSegments.slice(0, index + 1);
            return writeTextFile(
              path.join(outputRoot, ...namespaceSegments, "index.ts"),
              renderNamespaceEntry(namespaceSegments, namespaceProviders),
            );
          }),
        ])
      : [];

  const outputPaths = await Promise.all([
    writeTextFile(path.join(outputRoot, "package.json"), renderRootPackageJson(providers, previousRootPackageJson)),
    writeTextFile(path.join(outputRoot, "tsconfig.json"), renderRootTsconfig()),
    writeTextFile(path.join(outputRoot, "index.ts"), renderRootPackageEntry()),
    writeTextFile(path.join(outputRoot, "client.ts"), renderRootClient()),
    writeTextFile(path.join(outputRoot, "copy-assets.mjs"), renderCopyAssetsScript()),
    ...(providerSegments.length === 1
      ? [writeTextFile(providerPackageJsonPath, renderProviderPackageJson(provider, openApiDocument, previousProviderPackageJson))]
      : [
          writeTextFile(
            providerLeafPackageJsonPath,
            renderProviderPackageJson(provider, openApiDocument, previousLeafPackageJson, undefined, {
              includePackageName: false,
            }),
          ),
        ]),
    writeTextFile(path.join(providerDir, "README.md"), renderProviderReadme(provider, { openApiDocument })),
    writeTextFile(path.join(providerDir, "index.ts"), renderProviderEntry(provider.name, providerClientImportPath, transport)),
    ...(await (async () => {
      const typesDir = path.join(providerDir, "types");
      await rm(typesDir, { recursive: true, force: true });
      const groupTypeFiles = renderProviderGroupTypes(provider, tools, publicTypeMap, clientToolMap, schemaTypes);
      const indexContent = renderProviderTypesIndex(provider, tools, publicTypeMap, clientToolMap, schemaTypes);
      const typePaths = await Promise.all(
        [...groupTypeFiles.entries()].map(([fileName, content]) =>
          writeTextFile(path.join(typesDir, fileName), content)
        )
      );
      typePaths.push(await writeTextFile(path.join(typesDir, "index.ts"), indexContent));
      return typePaths;
    })()),
    writeTextFile(
      path.join(providerDir, "metadata.ts"),
      renderProviderMetadata(provider, clientToolMap, providerClientImportPath),
    ),
    writeTextFile(path.join(providerDir, "manifest.json"), serializeManifest(manifest)),
    writeTextFile(path.join(providerDir, "openapi.json"), JSON.stringify(openApiDocument, null, 2).concat("\n")),
    ...(graphqlSchemaSdl !== undefined
      ? [writeTextFile(path.join(providerDir, "schema.graphql"), graphqlSchemaSdl)]
      : []),
    ...(graphqlTypeIndex !== undefined
      ? [
          writeTextFile(
            path.join(providerDir, GRAPHQL_INDEX_MANIFEST_FILENAME),
            `${JSON.stringify(graphqlTypeIndex.manifest, null, 2)}\n`,
          ),
          writeTextFile(path.join(providerDir, GRAPHQL_INDEX_RECORDS_FILENAME), graphqlTypeIndex.recordsNdjson),
        ]
      : []),
    ...namespaceOutputPaths,
  ]);

  return {
    provider: provider.name,
    outputPaths,
    toolCount: tools.length,
    graphqlIndex: graphqlTypeIndex
      ? { typeCount: graphqlTypeIndex.manifest.typeCount, sizeBytes: graphqlTypeIndex.manifest.sizeBytes }
      : null,
  };
}

/** One tool per line keeps the manifest compact and diffs readable. */
function serializeManifest(manifest: ReturnType<typeof compileProvider>["manifest"]): string {
  const { tools, ...header } = manifest;
  const fields = Object.entries(header).map(([key, value]) => `${JSON.stringify(key)}:${JSON.stringify(value)}`);
  return `{${fields.join(",\n")},\n"tools":[\n${tools.map((tool) => JSON.stringify(tool)).join(",\n")}\n]}\n`;
}

/**
 * Recompiles an already generated provider from the `openapi.json` it ships.
 * Only client code, types, metadata, and the manifest are rewritten.
 */
export async function regenerateProvider(options: {
  provider: string;
  outputRoot?: string;
  config?: ProviderConfig;
}): Promise<GenerateRegistryTypesResult> {
  const outputRoot = options.outputRoot ?? DEFAULT_OUTPUT_ROOT;
  const providerDir = resolveProviderOutputDir(options.provider, outputRoot);
  const packageJson = JSON.parse(await readFile(path.join(providerDir, "package.json"), "utf8")) as {
    utdk?: { provider?: string; openapi?: { url?: string } };
  };
  const providers = await loadRegistryProviders();
  const name = packageJson.utdk?.provider ?? options.provider;
  const provider = providers.find((entry) => entry.name === name) ?? { name, url: packageJson.utdk?.openapi?.url ?? "" };
  const raw = JSON.parse(await readFile(path.join(providerDir, "openapi.json"), "utf8")) as OpenAPIV3.Document;
  const openApiDocument = normalizeOpenApiDocument(applyProviderOpenApiOptions(raw, provider));
  const config = options.config ?? (await loadProviderConfig(name));
  const { tools, clientToolMap, transport, manifest } = compileProvider(openApiDocument, provider, config);
  const schemaTypes = createProviderSchemaTypes(openApiDocument);
  const publicTypeMap = buildPublicTypeMap(openApiDocument, tools, createSchemaRenderContext(schemaTypes));
  const clientImportPath = getProviderClientImportPath(name);
  const typesDir = path.join(providerDir, "types");
  const groupTypeFiles = renderProviderGroupTypes(provider, tools, publicTypeMap, clientToolMap, schemaTypes);
  const indexContent = renderProviderTypesIndex(provider, tools, publicTypeMap, clientToolMap, schemaTypes);
  await rm(typesDir, { recursive: true, force: true });
  const outputPaths = await Promise.all([
    writeTextFile(path.join(providerDir, "index.ts"), renderProviderEntry(name, clientImportPath, transport)),
    writeTextFile(path.join(providerDir, "metadata.ts"), renderProviderMetadata(provider, clientToolMap, clientImportPath)),
    writeTextFile(path.join(providerDir, "manifest.json"), serializeManifest(manifest)),
    ...[...groupTypeFiles.entries()].map(([fileName, content]) => writeTextFile(path.join(typesDir, fileName), content)),
    writeTextFile(path.join(typesDir, "index.ts"), indexContent),
  ]);
  if ((raw as { swagger?: unknown }).swagger !== undefined) {
    outputPaths.push(await writeTextFile(path.join(providerDir, "openapi.json"), JSON.stringify(openApiDocument, null, 2).concat("\n")));
  }
  return { provider: name, outputPaths, toolCount: tools.length, graphqlIndex: null };
}

export type FullPipelineOptions = {
  provider: string;
  outputRoot?: string;
};

export type FullPipelineResult = {
  scaffold: GenerateRegistryTypesResult;
  research: RunResearchPhaseResult | { error: string };
  docs: AugmentRegistryProviderDocsResult | { error: string };
  review: RunReviewPhaseResult | { error: string };
  ship: RunShipPhaseResult | { error: string };
};

async function safeRun<T>(fn: () => Promise<T>): Promise<T | { error: string }> {
  try {
    return await fn();
  } catch (error: unknown) {
    return { error: error instanceof Error ? error.message : String(error) };
  }
}

export async function runFullPipeline(options: FullPipelineOptions): Promise<FullPipelineResult> {
  const scaffold = await generateRegistryTypes({
    provider: options.provider,
    outputRoot: options.outputRoot,
  });

  const [research, docs] = await Promise.all([
    safeRun(() => runResearchPhase({ provider: options.provider, outputRoot: options.outputRoot })),
    safeRun(() => augmentRegistryProviderDocs({ provider: options.provider, outputRoot: options.outputRoot })),
  ]);

  const review = await safeRun(() =>
    runReviewPhase({ provider: options.provider, outputRoot: options.outputRoot }),
  );

  const reviewPassed = !("error" in review) && review.passed;
  const scorecardResult = !("error" in review) ? review.scorecard : undefined;
  const agentReadinessResult = !("error" in review) ? review.agentReadiness : undefined;

  const ship = await safeRun(() =>
    runShipPhase({
      provider: options.provider,
      outputRoot: options.outputRoot,
      scorecardResult,
      agentReadinessResult,
    }),
  );

  if (!reviewPassed && !("error" in review)) {
    process.stderr.write(
      `Warning: review phase did not pass for ${options.provider}. ` +
        `Scorecard domain: ${review.scorecard.domain.total}/100. ` +
        `Blockers: ${review.agentReadiness.blockers.filter((b) => b.severity === "error").length} errors.\n`,
    );
  }

  return { scaffold, research, docs, review, ship };
}
