import { assertProviderManifest } from "@utdk/protocol";
import { afterEach, describe, expect, it, vi } from "vitest";
import definition, { createAwsDynamodbClient } from "./dynamodb/index.js";
import { adapter, createAwsDynamodbKeyvalueClient } from "./dynamodb/keyvalue/index.js";
import { OPERATIONS } from "./dynamodb/operations.js";
import { AWS_AUTH, signV4 } from "./json-rpc.js";

const credentials = { accessKeyId: "AKIDEXAMPLE", secretAccessKey: "example-secret" };

type Sent = { url: string; headers: Record<string, string>; target: string; body: any };
function stub(reply: (sent: Sent) => Response | object = () => ({})) {
  const sent: Sent[] = [];
  vi.stubGlobal("fetch", async (url: URL, init: RequestInit) => {
    const headers = init.headers as Record<string, string>;
    const one = { url: String(url), headers, target: headers["x-amz-target"]!.split(".")[1]!, body: JSON.parse(String(init.body)) };
    sent.push(one);
    const out = reply(one);
    return out instanceof Response ? out : Response.json(out);
  });
  return sent;
}
afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("aws/dynamodb", () => {
  it("ships a valid manifest for every operation", async () => {
    const manifest = await definition.manifest();
    assertProviderManifest(manifest);
    expect(manifest.auth).toEqual(AWS_AUTH);
    expect(manifest.tools.map((t) => t.operation)).toEqual(OPERATIONS);
    const effect = (op: string) => manifest.tools.find((t) => t.operation === op)?.effect;
    expect(effect("getItem")).toBe("observation");
    expect(effect("putItem")).toBe("action");
  });

  it("matches a signature produced by the AWS SDK", () => {
    const headers = signV4({
      method: "POST",
      url: new URL("http://localhost:8000"),
      headers: {
        "amz-sdk-invocation-id": "7ecec057-557a-4f5b-bb2c-15f3e4d5421c",
        "amz-sdk-request": "attempt=1; max=3",
        "content-length": "40",
        "content-type": "application/x-amz-json-1.0",
        "x-amz-content-sha256": "6df4b3962776c19bbc6664e01d0961727e69cabe5a8284695c00e124c42334a9",
        "x-amz-target": "DynamoDB_20120810.GetItem",
        "x-amz-user-agent": "aws-sdk-js/3.1100.0",
      },
      body: '{"TableName":"t","Key":{"id":{"S":"a"}}}',
      service: "dynamodb",
      region: "eu-west-1",
      credentials: { accessKeyId: "AKIDEXAMPLE", secretAccessKey: "wJalrXUtnFEMI/K7MDENG+bPxRfiCYEXAMPLEKEY", sessionToken: "tok" },
      amzDate: "20261229T033557Z",
    });
    expect(headers["authorization"]).toMatch(/Signature=b789071a35addbb9888be35232227e25d99e31d7f79ef5366fbb86fb2bdccef1$/u);
  });

  it("sends signed calls to the regional host", async () => {
    const sent = stub(() => ({ Item: { id: { S: "a" } } }));
    const client = await definition.createClient({ credentials, hostParams: { region: "eu-west-1" } });
    const args = { TableName: "tbl", Key: { id: { S: "a" } } };
    expect(await client.call("getItem", args)).toEqual({ Item: { id: { S: "a" } } });
    expect(sent[0]).toMatchObject({ url: "https://dynamodb.eu-west-1.amazonaws.com/", target: "GetItem", body: args });
    expect(JSON.stringify(sent[0])).not.toContain("example-secret");
    await expect(client.call("nope", {})).rejects.toMatchObject({ error: { code: "not_found" } });
  });

  it("refuses missing credentials and malformed regions", async () => {
    await expect(createAwsDynamodbClient()).rejects.toThrow(/accessKeyId/u);
    await expect(createAwsDynamodbClient({ headers: { Authorization: "Bearer nope" } })).rejects.toThrow(/accessKeyId/u);
    await expect(createAwsDynamodbClient({ credentials, region: "evil.com/x" })).rejects.toThrow(/Region/u);
  });

  it("maps AWS error types", async () => {
    stub(() => Response.json({ __type: "com.amazonaws.dynamodb.v20120810#ConditionalCheckFailedException", message: "no" }, { status: 400 }));
    const db = await createAwsDynamodbClient({ credentials });
    await expect(db.putItem({ TableName: "tbl", Item: {} })).rejects.toMatchObject({ error: { code: "conflict" } });
  });
});

describe("aws/dynamodb/keyvalue", () => {
  const secret = `Bearer ${adapter.secretFromFields!({ ...credentials, region: "eu-west-1" })}`;

  it("stores TTL as epoch seconds and hides expired items", async () => {
    let item: any;
    const sent = stub((s) => {
      if (s.target === "PutItem") item = s.body.Item;
      if (s.target === "GetItem") return { Item: item };
      if (s.target === "Query") return { Items: [item] };
      return {};
    });
    vi.useFakeTimers({ toFake: ["Date"], now: 1_000_000 });
    const kv = await createAwsDynamodbKeyvalueClient({ headers: { Authorization: secret }, tableName: "tbl", prefix: "w1" });
    const value = { a: [1, "x", true, null] };
    await kv.set({ key: "k", value, ttl_seconds: 5 });
    expect(sent[0]!.url).toContain("eu-west-1");
    expect(item).toMatchObject({ PK: { S: "KV#w1" }, SK: { S: "KEY#k" }, expiresAt: { N: "1005" } });
    expect(await kv.get({ key: "k" })).toMatchObject({ found: true, value });
    expect(sent.at(-1)!.body.ConsistentRead).toBe(true);
    vi.setSystemTime(1_006_000);
    expect((await kv.get({ key: "k" })).found).toBe(false);
    expect((await kv.list()).keys).toEqual([]);
  });

  it("refuses a cursor from another partition", async () => {
    stub();
    const kv = await createAwsDynamodbKeyvalueClient({ credentials, tableName: "tbl", prefix: "w1" });
    const cursor = Buffer.from(JSON.stringify({ PK: "KV#w2", SK: "KEY#a" })).toString("base64url");
    await expect(kv.list({ cursor })).rejects.toThrow(/cursor/u);
  });
});
