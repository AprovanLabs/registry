import type { SpecOperation } from "../spec.js";
import type { OpenAPIV3 } from "openapi-types";

/** Test fixture: points an operation of `document` at a chosen tool name. */
export function fixtureOperation(
  document: OpenAPIV3.Document,
  name: string,
  method: string,
  url: string
): SpecOperation {
  const full = url.replace(/^https?:\/\/[^/]+/u, "");
  const serverUrl = document.servers?.[0]?.url ?? "";
  const prefix = serverUrl.replace(/^https?:\/\/[^/]+/u, "").replace(/\/+$/u, "");
  const path =
    document.paths?.[full] || !prefix || !full.startsWith(prefix)
      ? full
      : full.slice(prefix.length);
  const pathItem = (document.paths?.[path] ?? {}) as OpenAPIV3.PathItemObject;
  const lower = method.toLowerCase() as Lowercase<OpenAPIV3.HttpMethods>;
  const operation = (pathItem[lower] ?? { responses: {} }) as OpenAPIV3.OperationObject;
  return {
    name,
    operationId: name.split(".").slice(1).join(".") || name,
    method: method.toUpperCase(),
    path,
    description: operation.description || operation.summary || name,
    tags: operation.tags ?? [],
    operation,
    pathItem,
  };
}
