/** Turns catalog operations into the operation list behind the try-it console. */
import type { TryItPanelProps } from "@/components/TryItPanel";
import type { CatalogOperation, CatalogSchemaType } from "./catalog";

type TryItField = NonNullable<TryItPanelProps["fields"]>[number];

export type SdkSymbol = {
  sdkPath: string;
  namespace: string;
  method: string;
  httpMethod: string;
  httpPath: string;
  summary: string | null;
  paramsPreview: string;
  fields: TryItField[];
  snippet: string;
  outputs: CatalogOperation["outputs"];
  responseUnknown: boolean;
};

const MAX_PREVIEW_PARAMS = 4;

function field(
  source: {
    name: string;
    required: boolean;
    description: string | null;
    schema: CatalogSchemaType | null;
  },
  location: TryItField["location"]
): TryItField {
  const schema: CatalogSchemaType = source.schema ?? {};
  return {
    name: source.name,
    location,
    required: source.required,
    description: source.description,
    type: typeof schema.type === "string" ? schema.type : null,
    enumValues: (schema.enum as TryItField["enumValues"]) ?? null,
    defaultValue: schema.default,
  };
}

function buildParamsPreview(fields: TryItField[]): string {
  if (fields.length === 0) return "";
  const sorted = [...fields].sort((left, right) => Number(right.required) - Number(left.required));
  const parts = sorted.slice(0, MAX_PREVIEW_PARAMS).map((f) => `${f.name}${f.required ? "" : "?"}`);
  if (fields.length > MAX_PREVIEW_PARAMS) parts.push("…");
  return `{ ${parts.join(", ")} }`;
}

export function buildSdkSymbols(
  alias: string,
  operations: CatalogOperation[],
  example?: { operation: string; args: Record<string, unknown> }
): SdkSymbol[] {
  return operations.map((operation) => {
    const segments = operation.sdkPath.split(".");
    const method = segments[segments.length - 1] ?? operation.sdkPath;
    const fields = [
      ...operation.parameters.map((parameter) => field(parameter, parameter.location)),
      ...operation.requestBodyFields.map((body) => field(body, "body")),
    ];
    if (example?.operation === operation.sdkPath) {
      for (const prefilled of exampleFields(example.args)) {
        const existing = fields.find((f) => f.name === prefilled.name);
        if (existing)
          Object.assign(existing, { type: prefilled.type, defaultValue: prefilled.defaultValue });
        else fields.unshift(prefilled);
      }
    }
    const required = fields.filter((f) => f.required).map((f) => f.name);
    const path = segments
      .map((segment) =>
        /^[A-Za-z_$][\w$]*$/.test(segment) ? `.${segment}` : `[${JSON.stringify(segment)}]`
      )
      .join("");
    const args = required.length ? `{ /* ${required.join(", ")} */ }` : "{}";
    return {
      sdkPath: operation.sdkPath,
      namespace: segments.slice(0, -1).join("."),
      method,
      httpMethod: operation.httpMethod,
      httpPath: operation.httpPath,
      summary: operation.summary ?? operation.description,
      paramsPreview: buildParamsPreview(fields),
      fields,
      snippet: `await tools.${alias}${path}(${args});`,
      outputs: operation.outputs,
      responseUnknown: operation.responseUnknown,
    };
  });
}

/** Prefilled try-it inputs for an example call. */
export function exampleFields(args: Record<string, unknown>): TryItField[] {
  return Object.entries(args)
    .filter(([, value]) => value !== null && value !== undefined)
    .map(([name, value]) => ({
      name,
      location: "body",
      required: false,
      type: Array.isArray(value) ? "array" : typeof value === "object" ? "object" : typeof value,
      defaultValue: value,
    }));
}
