/**
 * Builds a provider manifest from an AWS service model (the botocore JSON
 * form of Smithy). Usage:
 *   pnpm exec tsx src/aws.ts aws/dynamodb <service-2.json>
 *
 * AWS JSON APIs POST to `/` and name the operation in `X-Amz-Target`, so the
 * effect of each operation comes from its name.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import type { JsonSchema, ProviderAuth, ProviderManifest, ToolDescriptor } from "@utdk/protocol";
import { summarize } from "@utdk/protocol";

type Member = { shape: string; documentation?: string; deprecated?: boolean };
type Shape = {
  type: string;
  members?: Record<string, Member>;
  required?: string[];
  member?: Member;
  value?: Member;
  enum?: string[];
  min?: number;
  documentation?: string;
  exception?: boolean;
};
type Model = {
  metadata: { apiVersion: string; serviceFullName: string; endpointPrefix: string; targetPrefix: string };
  operations: Record<string, { input?: Member; output?: Member; documentation?: string; deprecated?: boolean }>;
  shapes: Record<string, Shape>;
};

export const AWS_AUTH: ProviderAuth = {
  kind: "fields",
  fields: [
    { id: "accessKeyId", label: "Access key ID", in: "signature", name: "Authorization" },
    { id: "secretAccessKey", label: "Secret access key", in: "signature", name: "Authorization" },
    { id: "sessionToken", label: "Session token", in: "header", name: "X-Amz-Security-Token", optional: true },
  ],
  hostParams: ["region"],
};

/** Nested shapes below this depth are documented as plain objects. */
const MAX_DEPTH = { input: 3, output: 1 };

function text(html = ""): string {
  return html
    .replace(/<(code)>(.*?)<\/\1>/gsu, "`$2`")
    .replace(/<\/?(fullname|p|note|important|i|b|a|ul|ol|li|br)[^>]*>/gu, " ")
    .replace(/<[^>]+>/gu, "")
    .replace(/&quot;/gu, '"')
    .replace(/&lt;/gu, "<")
    .replace(/&gt;/gu, ">")
    .replace(/&amp;/gu, "&")
    .replace(/\s+/gu, " ")
    .trim();
}

export function awsManifest(namespace: string, model: Model): ProviderManifest {
  const convert = (name: string, side: "input" | "output", depth: number): JsonSchema => {
    const shape = model.shapes[name]!;
    switch (shape.type) {
      case "string":
        return side === "input" && shape.enum ? { type: "string", enum: shape.enum } : { type: "string" };
      case "blob":
        return { type: "string", contentEncoding: "base64" };
      case "boolean":
        return { type: "boolean" };
      case "integer":
      case "long":
        return side === "input" ? { type: "integer", ...(shape.min !== undefined ? { minimum: shape.min } : {}) } : { type: "number" };
      case "double":
      case "float":
      case "timestamp":
        return { type: "number" };
      case "list":
        return { type: "array", items: convert(shape.member!.shape, side, depth + 1) };
      case "map":
        return { type: "object", additionalProperties: convert(shape.value!.shape, side, depth + 1) };
    }
    if (depth > MAX_DEPTH[side]) return { type: "object" };
    const properties: Record<string, JsonSchema> = {};
    for (const [key, member] of Object.entries(shape.members ?? {})) {
      if (side === "input" && member.deprecated) continue;
      const description = depth === 0 && side === "input" ? summarize(text(member.documentation)) : "";
      properties[key] = { ...convert(member.shape, side, depth + 1), ...(description ? { description } : {}) };
    }
    return {
      type: "object",
      properties,
      // Upstream responses gain and drop fields, so only inputs are required.
      ...(side === "input" && shape.required?.length ? { required: shape.required } : {}),
    };
  };

  const tools = Object.entries(model.operations).map(([id, op]): ToolDescriptor => {
    const paragraph = /<p>(.*?)<\/p>/su.exec(op.documentation ?? "")?.[1] ?? op.documentation ?? id;
    const description = text(paragraph) || id;
    const input = op.input ? convert(op.input.shape, "input", 0) : { type: "object", properties: {} };
    const output = op.output ? convert(op.output.shape, "output", 0) : { type: "object", properties: {} };
    return {
      namespace,
      operation: id[0]!.toLowerCase() + id.slice(1),
      summary: summarize(description),
      description,
      effect: /^(Get|BatchGet|TransactGet|Query|Scan|List|Describe|Search)/u.test(id) ? "observation" : "action",
      inputSchema: input,
      outputSchema: output,
      ...(op.deprecated ? { deprecated: true } : {}),
    };
  });
  return {
    protocolVersion: 1,
    namespace,
    title: model.metadata.serviceFullName,
    version: model.metadata.apiVersion,
    baseUrl: `https://${model.metadata.endpointPrefix}.{region}.amazonaws.com`,
    auth: AWS_AUTH,
    tools,
  };
}

function tsType(model: Model, name: string): string {
  const shape = model.shapes[name]!;
  switch (shape.type) {
    case "string":
    case "blob":
      return "string";
    case "boolean":
      return "boolean";
    case "structure":
      return `Shapes.${name}`;
    case "list":
      return `Array<${tsType(model, shape.member!.shape)}>`;
    case "map":
      return `Record<string, ${tsType(model, shape.value!.shape)}>`;
    default:
      return "number";
  }
}

/** TypeScript for the model: one interface per structure and one method per operation. */
export function awsTypes(model: Model, clientName: string): string {
  const used = new Set<string>();
  const visit = (name: string) => {
    if (used.has(name)) return;
    used.add(name);
    const shape = model.shapes[name]!;
    for (const member of [...Object.values(shape.members ?? {}), shape.member, shape.value, (shape as any).key]) {
      if (member) visit(member.shape);
    }
  };
  const methods = Object.entries(model.operations).map(([id, op]) => {
    for (const side of [op.input, op.output]) if (side) visit(side.shape);
    const input = op.input ? tsType(model, op.input.shape) : "Record<string, never>";
    const optional = op.input && model.shapes[op.input.shape]!.required?.length ? "" : "?";
    const output = op.output ? tsType(model, op.output.shape) : "Record<string, unknown>";
    return `  ${id[0]!.toLowerCase() + id.slice(1)}(args${optional}: ${input}): Promise<${output}>;`;
  });
  const shapes = [...used]
    .filter((name) => model.shapes[name]!.type === "structure")
    .sort()
    .map((name) => {
      const shape = model.shapes[name]!;
      const fields = Object.entries(shape.members ?? {}).map(
        ([key, m]) => `    ${key}${shape.required?.includes(key) ? "" : "?"}: ${tsType(model, m.shape)};`
      );
      return `  export interface ${name} {\n${fields.join("\n")}\n  }`;
    });
  return `// Generated by packages/bundler/src/aws.ts.\nexport declare namespace Shapes {\n${shapes.join("\n")}\n}\n\nexport interface ${clientName} {\n${methods.join("\n")}\n}\n`;
}

function operationsSource(model: Model): string {
  return `// Generated by packages/bundler/src/aws.ts.\nexport const OPERATIONS: readonly string[] = ${JSON.stringify(Object.keys(model.operations).map((id) => id[0]!.toLowerCase() + id.slice(1)))};\n`;
}

if (process.argv[1]?.endsWith("aws.ts")) {
  const [namespace, file] = process.argv.slice(2);
  if (!namespace || !file) throw new Error("Usage: aws.ts <namespace> <service-2.json>");
  const { tools, ...head } = awsManifest(namespace, JSON.parse(readFileSync(resolve(file), "utf8")));
  const body = `${JSON.stringify(head, null, 2).slice(0, -2)},\n  "tools": [\n${tools.map((tool) => JSON.stringify(tool)).join(",\n")}\n]\n}\n`;
  writeFileSync(new URL(`../../utdk/${namespace}/manifest.json`, import.meta.url), body);
  const model = JSON.parse(readFileSync(resolve(file), "utf8")) as Model;
  const client = `${namespace.split(/[-/]/u).map((s) => s[0]!.toUpperCase() + s.slice(1)).join("")}Client`;
  writeFileSync(new URL(`../../utdk/${namespace}/types.ts`, import.meta.url), awsTypes(model, client));
  writeFileSync(new URL(`../../utdk/${namespace}/operations.ts`, import.meta.url), operationsSource(model));
}
