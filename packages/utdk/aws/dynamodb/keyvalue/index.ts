/**
 * `@utdk/keyvalue` over the native DynamoDB client.
 *
 * One table per binding: partition key `PK = "KV#<prefix>"`, sort key
 * `SK = "KEY#<key>"`, and the value in `value`. `ttl_seconds` is stored as
 * `expiresAt` in epoch seconds, the form DynamoDB TTL reads. `get` uses a
 * consistent read, as `spec/lean` models.
 */

import {
  DEFAULT_LIST_LIMIT,
  KeyValueError,
  keyvalueToolDescriptors,
  validateKey,
  validateListArgs,
  validateSetArgs,
  type KeyValueClient,
  type KeyValueListArgs,
  type KeyValueListResult,
} from "@utdk/keyvalue";
import { jsonSecretFromFields, type AdapterDeclaration, type ProviderClientOptions } from "@utdk/protocol";
import { claimed } from "../../../claims.js";
import { createLazyClient } from "../../../client.js";
import { createAwsDynamodbClient, type Shapes } from "../index.js";

type Attr = Shapes.AttributeValue;
type Item = Record<string, Attr>;

export interface KeyValueAdapterOptions extends ProviderClientOptions {
  tableName?: string;
  region?: string;
  prefix?: string;
  endpoint?: string;
  signal?: AbortSignal;
}

const invalid = (message: string) => new KeyValueError(message, 400);
const PK = "PK";
const SK = "SK";
const sk = (key: string): Attr => ({ S: `KEY#${key}` });
const iso = (seconds: unknown) => (typeof seconds === "number" ? new Date(seconds * 1000).toISOString() : undefined);
const expired = (seconds: unknown) => typeof seconds === "number" && seconds <= Math.floor(Date.now() / 1000);

function encode(value: unknown): Attr {
  if (value === null || value === undefined) return { NULL: true };
  if (typeof value === "string") return { S: value };
  if (typeof value === "boolean") return { BOOL: value };
  if (typeof value === "number") return { N: String(value) };
  if (Array.isArray(value)) return { L: value.map(encode) };
  return { M: Object.fromEntries(Object.entries(value as object).map(([k, v]) => [k, encode(v)])) };
}

function decode(attr: Attr | undefined): unknown {
  if (!attr) return null;
  if (attr.S !== undefined) return attr.S;
  if (attr.N !== undefined) return Number(attr.N);
  if (attr.BOOL !== undefined) return attr.BOOL;
  if (attr.L !== undefined) return attr.L.map(decode);
  if (attr.M !== undefined) return Object.fromEntries(Object.entries(attr.M).map(([k, v]) => [k, decode(v)]));
  if (attr.SS !== undefined) return attr.SS;
  if (attr.NS !== undefined) return attr.NS.map(Number);
  if (attr.B !== undefined) return attr.B;
  if (attr.BS !== undefined) return attr.BS;
  return null;
}

function decodeCursor(cursor: string, pk: string): Item {
  try {
    const parsed = JSON.parse(Buffer.from(cursor, "base64url").toString("utf8")) as Record<string, unknown>;
    // A cursor may only continue this binding's own partition.
    if (parsed[PK] === pk && typeof parsed[SK] === "string") return { [PK]: { S: pk }, [SK]: { S: parsed[SK] } };
  } catch {
    // Reported below.
  }
  throw invalid("cursor is invalid or expired");
}

export async function createAwsDynamodbKeyvalueClient(options: KeyValueAdapterOptions = {}): Promise<KeyValueClient> {
  const TableName = options.tableName;
  if (!TableName) throw invalid('aws/dynamodb needs tableName in binding options (e.g. { "tableName": "MyKvTable" })');
  const db = await createAwsDynamodbClient({
    ...(options.headers ? { headers: options.headers } : {}),
    ...(options.credentials ? { credentials: options.credentials } : {}),
    ...(options.hostParams ? { hostParams: options.hostParams } : {}),
    ...(options.region ? { region: options.region } : {}),
    ...((options.endpoint ?? options.baseUrl) ? { baseUrl: (options.endpoint ?? options.baseUrl)! } : {}),
    ...(options.signal ? { signal: options.signal } : {}),
  });
  const pk = `KV#${options.prefix ?? ""}`;
  const keyOf = (key: string): Item => ({ [PK]: { S: pk }, [SK]: sk(key) });

  return {
    async get(args) {
      const key = validateKey(args.key);
      const { Item: item } = await db.getItem({ TableName, Key: keyOf(key), ConsistentRead: true });
      const expiresAt = decode(item?.["expiresAt"]);
      if (!item || expired(expiresAt)) return { key, value: undefined, found: false };
      return { key, value: decode(item["value"]), found: true, updatedAt: item["updatedAt"]?.S, expiresAt: iso(expiresAt) };
    },
    async set(args) {
      validateSetArgs(args);
      const key = args.key;
      const updatedAt = new Date().toISOString();
      const expiresAt =
        args.ttl_seconds === undefined ? undefined : Math.floor(Date.now() / 1000) + Math.floor(args.ttl_seconds);
      await db.putItem({
        TableName,
        Item: {
          ...keyOf(key),
          value: encode(JSON.parse(JSON.stringify(args.value))),
          updatedAt: { S: updatedAt },
          ...(expiresAt === undefined ? {} : { expiresAt: encode(expiresAt) }),
        },
      });
      return { key, updatedAt, ...(expiresAt === undefined ? {} : { expiresAt: iso(expiresAt) }) };
    },
    async delete(args) {
      const key = validateKey(args.key);
      const { Attributes } = await db.deleteItem({ TableName, Key: keyOf(key), ReturnValues: "ALL_OLD" });
      return { key, deleted: Boolean(Attributes) };
    },
    async list(args: KeyValueListArgs = {}) {
      validateListArgs(args);
      const limit = args.limit ?? DEFAULT_LIST_LIMIT;
      const keys: KeyValueListResult["keys"] = [];
      let start = args.cursor ? decodeCursor(args.cursor, pk) : undefined;
      do {
        const page = await db.query({
          TableName,
          KeyConditionExpression: args.prefix ? "PK = :pk AND begins_with(SK, :skPrefix)" : "PK = :pk",
          ExpressionAttributeValues: { ":pk": { S: pk }, ...(args.prefix ? { ":skPrefix": sk(args.prefix) } : {}) },
          ProjectionExpression: "SK, updatedAt, expiresAt",
          ...(start ? { ExclusiveStartKey: start } : {}),
          Limit: limit - keys.length,
        });
        for (const item of page.Items ?? []) {
          const expiresAt = decode(item["expiresAt"]);
          if (expired(expiresAt)) continue;
          keys.push({ key: (item[SK]?.S ?? "").replace(/^KEY#/u, ""), updatedAt: item["updatedAt"]?.S, expiresAt: iso(expiresAt) });
        }
        start = page.LastEvaluatedKey;
      } while (start && keys.length < limit);
      if (!start) return { keys };
      const cursor = Buffer.from(JSON.stringify({ [PK]: pk, [SK]: start[SK]?.S })).toString("base64url");
      return { keys, cursor };
    },
  };
}

export default createLazyClient(() => createAwsDynamodbKeyvalueClient());
export const tools = claimed(import.meta.url, keyvalueToolDescriptors("aws/dynamodb"));
export const adapter: AdapterDeclaration = {
  bindingOptions: ["tableName", "region", "prefix", "endpoint"],
  // The native provider accepts `region` as a credential field, so the adapter does too.
  secretFromFields: jsonSecretFromFields(["accessKeyId", "secretAccessKey"], ["sessionToken", "region"]),
};
