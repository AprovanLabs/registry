/** Native Amazon DynamoDB client. Arguments and results use DynamoDB's own JSON wire shapes. */

import { readFile } from "node:fs/promises";
import { defineProvider, ToolCallError, toolError, type ProviderManifest } from "@utdk/protocol";
import { claimed } from "../../claims.js";
import { AWS_AUTH, awsJsonRpc, type AwsClientOptions } from "../json-rpc.js";
import { OPERATIONS } from "./operations.js";
import type { AwsDynamodbClient } from "./types.js";

export type { AwsClientOptions };
export type * from "./types.js";

const target = (operation: string) => operation[0]!.toUpperCase() + operation.slice(1);
const known = new Set(OPERATIONS);

export async function createAwsDynamodbClient(options: AwsClientOptions = {}): Promise<AwsDynamodbClient> {
  const call = awsJsonRpc("dynamodb", "DynamoDB_20120810", options);
  return Object.fromEntries(
    OPERATIONS.map((operation) => [operation, (args: Record<string, unknown> = {}) => call(target(operation), args)])
  ) as unknown as AwsDynamodbClient;
}

export default defineProvider({
  namespace: "aws/dynamodb",
  auth: AWS_AUTH,
  manifest: async () => {
    const manifest = JSON.parse(await readFile(new URL("./manifest.json", import.meta.url), "utf8")) as ProviderManifest;
    return { ...manifest, tools: claimed(import.meta.url, manifest.tools) };
  },
  createClient: async (options = {}) => {
    const call = awsJsonRpc("dynamodb", "DynamoDB_20120810", options);
    return {
      call: async (operation, args, context) => {
        if (!known.has(operation)) throw new ToolCallError(toolError("not_found", `aws/dynamodb has no operation "${operation}".`));
        return call(target(operation), args, context?.signal);
      },
    };
  },
});
