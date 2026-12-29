/** Procedures that drive real calls through registry-server and record what happened. Laws judge the result. */

import { toolCallPath, type ClaimTest, type ToolError } from "@utdk/protocol";
import { Gateway } from "../gateway.js";
import {
  DYNAMODB_VERSION,
  POSTGRES_VERSION,
  startDynamodb,
  startPostgres,
  type Database,
} from "./databases.js";
import type { Args } from "./lean.js";

export interface Case {
  args: Args;
  seen: Args;
}
type Procedure = { procedure?: string; caveat?: string; run(): Promise<Case[]> };
type Call = (operation: string, args: Args) => Promise<any>;
type Refusal = Error & ToolError;

export interface Environment {
  environment: string;
  kind: ClaimTest["kind"];
  start(): Promise<Database>;
  /** Modules this environment covers, with the provider each one's claims describe through an interface. */
  modules: Record<string, { implementation?: string }>;
  setup(url: string, gateway: Gateway): Promise<Record<string, Procedure>>;
}

async function times(n: number, one: (i: number) => Promise<Case>): Promise<Case[]> {
  const out: Case[] = [];
  for (let i = 0; i < n; i++) out.push(await one(i));
  return out;
}

/** False when the provider refused the call in the expected way. Any other failure leaves the outcome unknown. */
async function accepted(
  call: Promise<unknown>,
  refusal: (err: Refusal) => boolean
): Promise<boolean> {
  try {
    await call;
    return true;
  } catch (err) {
    if (refusal(err as Refusal)) return false;
    throw err;
  }
}

function caller(gateway: Gateway, namespace: string, profile?: string): Call {
  return async (operation, args) => {
    let error: ToolError | undefined;
    if (profile) {
      const res = await gateway.server.router.request(toolCallPath(namespace, operation), {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ args, profile }),
      });
      const body = (await res.json()) as { data?: unknown; error?: ToolError };
      if (res.ok) return body.data;
      error = body.error;
    } else {
      const out = await gateway.call(namespace, operation, args);
      if (out.ok) return out.data;
      error = out.error;
    }
    throw Object.assign(new Error(error?.message ?? `${namespace}.${operation} failed`), error);
  };
}

async function bind(
  gateway: Gateway,
  namespace: string,
  provider: string,
  options: Args = {}
): Promise<Call> {
  const res = await gateway.server.router.request("/profiles", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      name: "default",
      target: { kind: "interface", interface: namespace },
      provider,
      options,
    }),
  });
  if (res.status !== 201) throw new Error(`POST /profiles returned ${await res.text()}`);
  return caller(gateway, namespace, "default");
}

const NO_REPLICAS = "This emulator keeps one copy of the data, so it can't show stale reads.";

const dynamodb: Environment = {
  environment: `DynamoDB Local ${DYNAMODB_VERSION}`,
  kind: "emulator",
  start: startDynamodb,
  modules: { "aws/dynamodb": {}, "aws/dynamodb/keyvalue": { implementation: "aws/dynamodb" } },
  async setup(url, gateway) {
    await gateway.connect(
      "aws/dynamodb",
      { type: "fields", fields: { accessKeyId: "claims", secretAccessKey: "claims" } },
      { baseUrl: url }
    );
    const db = caller(gateway, "aws/dynamodb");
    const TableName = "claims";
    await db("createTable", {
      TableName,
      BillingMode: "PAY_PER_REQUEST",
      AttributeDefinitions: ["PK", "SK"].map((AttributeName) => ({
        AttributeName,
        AttributeType: "S",
      })),
      KeySchema: [
        { AttributeName: "PK", KeyType: "HASH" },
        { AttributeName: "SK", KeyType: "RANGE" },
      ],
    });
    const kv = await bind(gateway, "keyvalue", "aws/dynamodb", {
      tableName: TableName,
      endpoint: url,
    });

    const S = (v: string) => ({ S: v });
    const key = (id: string, sk = "0") => ({ PK: S(id), SK: S(sk) });
    const item = (id: string, v: string, sk = "0") => ({ ...key(id, sk), v: S(v) });
    const read = async (id: string, sk = "0"): Promise<any> =>
      (await db("getItem", { TableName, Key: key(id, sk), ConsistentRead: true })).Item;
    const put = (id: string, v: string, sk = "0") =>
      db("putItem", { TableName, Item: item(id, v, sk) });
    const conflict = (err: Refusal) => err.code === "conflict";
    const at = (op: string, id: string) => `aws/dynamodb ${op}#${id}`;
    const guarded = (operation: string, args: (id: string) => Args) =>
      times(20, async (i) => {
        const id = `${operation}-${i}`;
        await put(id, "before");
        const conditionHolds = i % 2 === 0;
        const input = {
          TableName,
          ...args(id),
          ConditionExpression: "v = :want",
          ExpressionAttributeValues: {
            ":want": S(conditionHolds ? "before" : "other"),
            ...(args(id)["ExpressionAttributeValues"] as Args),
          },
        };
        const ok = await accepted(db(operation, input), conflict);
        return {
          args: input,
          seen: { conditionHolds, accepted: ok, changed: (await read(id)).v.S !== "before" },
        };
      });

    return {
      [at("getItem", "strong-read")]: {
        caveat: NO_REPLICAS,
        run: async () => {
          await put("read", "0");
          return times(100, async (i) => {
            await put("read", `v${i}`);
            const args = { TableName, Key: key("read"), ConsistentRead: true };
            return {
              args,
              seen: { written: `v${i}`, read: (await db("getItem", args)).Item?.v?.S ?? null },
            };
          });
        },
      },
      [at("putItem", "conditional-put")]: {
        run: () => guarded("putItem", (id) => ({ Item: item(id, "after") })),
      },
      [at("putItem", "repeat-put")]: {
        run: () =>
          times(20, async (i) => {
            const args = { TableName, Item: item(`repeat-${i}`, `v${i}`) };
            await db("putItem", args);
            const once = JSON.stringify(await read(`repeat-${i}`));
            await db("putItem", args);
            return { args, seen: { once, twice: JSON.stringify(await read(`repeat-${i}`)) } };
          }),
      },
      [at("updateItem", "conditional-update")]: {
        run: () =>
          guarded("updateItem", (id) => ({
            Key: key(id),
            UpdateExpression: "SET v = :next",
            ExpressionAttributeValues: { ":next": S("after") },
          })),
      },
      [at("transactWriteItems", "atomic-transaction")]: {
        run: () =>
          times(20, async (i) => {
            const id = `tx-${i}`;
            await put(id, "before", "c");
            const fails = i % 2 === 1;
            const args = {
              TableName,
              TransactItems: [
                ...["a", "b"].map((sk) => ({ Put: { TableName, Item: item(id, "new", sk) } })),
                {
                  Put: {
                    TableName,
                    Item: item(id, "new", "c"),
                    ConditionExpression: fails
                      ? "attribute_not_exists(PK)"
                      : "attribute_exists(PK)",
                  },
                },
              ],
            };
            const succeeded = await accepted(db("transactWriteItems", args), conflict);
            const now = await Promise.all(["a", "b", "c"].map((sk) => read(id, sk)));
            return { args, seen: { succeeded, applied: now.map((one) => one?.v?.S === "new") } };
          }),
      },
      [at("transactWriteItems", "retry-token")]: {
        procedure:
          "Each case sent an incrementing transaction twice with the same token and compared the counter.",
        run: () =>
          times(20, async (i) => {
            const id = `token-${i}`;
            const args = {
              ClientRequestToken: id,
              TransactItems: [
                {
                  Update: {
                    TableName,
                    Key: key(id),
                    UpdateExpression: "ADD n :one",
                    ExpressionAttributeValues: { ":one": { N: "1" } },
                  },
                },
              ],
            };
            await db("transactWriteItems", args);
            const once = (await read(id)).n.N;
            await db("transactWriteItems", args);
            return { args, seen: { once, twice: (await read(id)).n.N } };
          }),
      },
      "aws/dynamodb/keyvalue get#latest-value": {
        caveat: NO_REPLICAS,
        run: () =>
          times(50, async (i) => {
            await kv("set", { key: "latest", value: `v${i}` });
            const args = { key: "latest" };
            return {
              args,
              seen: { written: `v${i}`, read: (await kv("get", args)).value ?? null },
            };
          }),
      },
      "aws/dynamodb/keyvalue set#expiring-value": {
        run: async () => {
          const cases = Array.from({ length: 10 }, (_, i) => ({
            key: `ttl-${i}`,
            value: i,
            ttl_seconds: 2,
          }));
          const found = async (args: { key: string }) =>
            (await kv("get", { key: args.key })).found as boolean;
          await Promise.all(cases.map((args) => kv("set", args)));
          const before = await Promise.all(cases.map(found));
          await new Promise((resolve) => setTimeout(resolve, 2100));
          const after = await Promise.all(cases.map(found));
          return cases.map((args, i) => ({
            args,
            seen: { presentBefore: before[i], presentAfter: after[i] },
          }));
        },
      },
    };
  },
};

const postgres: Environment = {
  environment: `PostgreSQL ${POSTGRES_VERSION} (local)`,
  kind: "local",
  start: startPostgres,
  modules: { postgres: { implementation: "postgres" } },
  async setup(url, gateway) {
    await gateway.connect("postgres", { type: "bearer_token", token: url });
    const call = await bind(gateway, "sql", "postgres");
    const sql = async (text: string, params?: unknown[]) =>
      (await call("query", { sql: text, ...(params ? { params } : {}) })).rows as unknown[][];
    const version = String((await sql("SHOW server_version"))[0]![0]).split(".")[0];
    if (version !== POSTGRES_VERSION)
      throw new Error(`expected PostgreSQL ${POSTGRES_VERSION}, found ${version}`);
    await sql("CREATE TABLE kv (k text PRIMARY KEY, v text)");
    return {
      "postgres query#latest-row": {
        run: () =>
          times(50, async (i) => {
            await sql(
              "INSERT INTO kv VALUES ('latest', $1) ON CONFLICT (k) DO UPDATE SET v = excluded.v",
              [`v${i}`]
            );
            const args = { sql: "SELECT v FROM kv WHERE k = 'latest'" };
            return {
              args,
              seen: { written: `v${i}`, read: (await call("query", args)).rows[0]?.[0] ?? null },
            };
          }),
      },
      "postgres query#atomic-call": {
        run: () =>
          times(20, async (i) => {
            const id = `tx-${i}`;
            await sql("INSERT INTO kv VALUES ($1, 'seed')", [`${id}-seed`]);
            const keys = ["a", "b"].map((s) => `${id}-${s}`);
            const last = i % 2 ? `${id}-seed` : `${id}-c`;
            const args = {
              sql: [...keys, last].map((k) => `INSERT INTO kv VALUES ('${k}', 'new')`).join("; "),
            };
            const succeeded = await accepted(call("query", args), (err) =>
              /duplicate key/u.test(err.message)
            );
            const stored = new Set(
              (await sql("SELECT k FROM kv WHERE v = 'new' AND k LIKE $1", [`${id}-%`])).map(
                (r) => r[0]
              )
            );
            return { args, seen: { succeeded, applied: keys.map((k) => stored.has(k)) } };
          }),
      },
    };
  },
};

export const ENVIRONMENTS = [dynamodb, postgres];
