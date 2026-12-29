/**
 * Operations backed by a fixed GraphQL document. Each is an ordinary `post`
 * entry under `<endpoint>#<name>` in the OpenAPI `paths`, so several can
 * share one endpoint and every reader of that spec still sees them. The
 * request body declares the document's variables and the response declares
 * the value of one root field.
 */

import { buildSchema, Kind, parse, validate } from "graphql";
import { deref, isObject, listSpecOperations } from "./spec.js";
import type { GraphqlBinding, ToolRuntimeMetadata } from "./client-api.js";
import type { SpecOperation } from "./spec.js";
import type { ToolEffect } from "@utdk/protocol";
import type { DocumentNode, GraphQLSchema, OperationDefinitionNode } from "graphql";
import type { OpenAPIV3 } from "openapi-types";

export const GRAPHQL_EXTENSION = "x-graphql";

type Compiled = {
  binding: GraphqlBinding;
  effect: ToolEffect;
  document: DocumentNode;
  definition: OperationDefinitionNode;
};

function declared(tool: SpecOperation): unknown {
  return (tool.operation as unknown as Record<string, unknown>)[GRAPHQL_EXTENSION];
}

export function hasGraphqlBinding(tool: SpecOperation): boolean {
  return declared(tool) !== undefined;
}

function read(tool: SpecOperation): Compiled | undefined {
  const raw = declared(tool);
  if (raw === undefined) return undefined;
  const fail = (problem: string): never => {
    throw new Error(`${tool.name}: ${GRAPHQL_EXTENSION} ${problem}`);
  };
  if (!isObject(raw) || typeof raw.query !== "string") return fail("needs a query string");
  if (tool.method !== "POST") fail("operations must use POST");
  let document: DocumentNode;
  try {
    document = parse(raw.query);
  } catch (error) {
    return fail(`query does not parse: ${(error as Error).message}`);
  }
  const definitions = document.definitions.filter(
    (d): d is OperationDefinitionNode => d.kind === Kind.OPERATION_DEFINITION
  );
  const [definition] = definitions;
  if (!definition || definitions.length > 1) return fail("query must hold one operation");
  if (definition.operation === "subscription") fail("cannot run a subscription");
  const roots = definition.selectionSet.selections;
  const [root] = roots;
  if (roots.length !== 1 || root?.kind !== Kind.FIELD)
    return fail("query must select one root field");
  return {
    binding: { query: raw.query, field: (root.alias ?? root.name).value },
    effect: definition.operation === "query" ? "observation" : "action",
    document,
    definition,
  };
}

/** Reads and checks the `x-graphql` extension of one operation. */
export function compileGraphqlOperation(
  tool: SpecOperation,
  metadata: ToolRuntimeMetadata
): Pick<Compiled, "binding" | "effect"> | undefined {
  const compiled = read(tool);
  if (!compiled) return undefined;
  const fail = (problem: string): never => {
    throw new Error(`${tool.name}: ${GRAPHQL_EXTENSION} ${problem}`);
  };
  if (metadata.bodyKind === "raw") fail("request body must declare its properties");
  if (metadata.bodyAllowsAdditionalProperties || metadata.queryParameterKeys.length > 0)
    fail("arguments must all be declared variables");
  const variables = (compiled.definition.variableDefinitions ?? []).map(
    (v) => v.variable.name.value
  );
  for (const name of variables)
    if (!metadata.bodyPropertyKeys.includes(name)) fail(`variable $${name} has no argument`);
  for (const key of metadata.bodyPropertyKeys)
    if (!variables.includes(key)) fail(`argument ${key} is not a variable`);
  return { binding: compiled.binding, effect: compiled.effect };
}

/**
 * Validates every GraphQL-backed operation against the provider's schema,
 * so a renamed upstream field fails generation.
 */
export function assertGraphqlOperations(
  provider: string,
  spec: OpenAPIV3.Document,
  sdl: string | undefined
): void {
  const operations = listSpecOperations(spec, provider).flatMap((tool) => {
    const compiled = read(tool);
    return compiled ? [{ tool, ...compiled }] : [];
  });
  if (operations.length === 0) return;
  if (sdl === undefined)
    throw new Error(`${provider}: ${GRAPHQL_EXTENSION} operations need a GraphQL schema`);
  const schema: GraphQLSchema = buildSchema(sdl, { assumeValidSDL: true });
  const problems: string[] = [];
  for (const { tool, document, definition } of operations) {
    const errors = validate(schema, document);
    for (const error of errors) problems.push(`${tool.name}: ${error.message}`);
    if (errors.length) continue;

    const body = deref<OpenAPIV3.RequestBodyObject>(spec, tool.operation.requestBody);
    const input = deref<OpenAPIV3.SchemaObject>(spec, body?.content?.["application/json"]?.schema);
    for (const { variable, type } of definition.variableDefinitions ?? []) {
      const name = variable.name.value;
      if (type.kind === Kind.NON_NULL_TYPE && !input?.required?.includes(name))
        problems.push(`${tool.name}: required variable $${name} is optional in the request body`);
    }

    const response = deref<OpenAPIV3.ResponseObject>(spec, tool.operation.responses?.["200"]);
    const output = deref<OpenAPIV3.SchemaObject>(
      spec,
      response?.content?.["application/json"]?.schema
    );
    const [root] = definition.selectionSet.selections;
    if (root?.kind === Kind.FIELD && root.selectionSet) {
      const selected = root.selectionSet.selections.flatMap((s) =>
        s.kind === Kind.FIELD ? [(s.alias ?? s.name).value] : []
      );
      for (const key of Object.keys(output?.properties ?? {}))
        if (!selected.includes(key))
          problems.push(`${tool.name}: response field ${key} is not selected`);
    }
  }
  if (problems.length) throw new Error(`Invalid GraphQL operations:\n${problems.join("\n")}`);
}
