/** SigV4-signed transport for AWS services that speak the JSON 1.0 protocol. */

import { createHash, createHmac } from "node:crypto";
import {
  ToolCallError,
  toolError,
  upstreamToolError,
  type AbortSignalLike,
  type ProviderAuth,
  type ProviderClientOptions,
  type ToolArgs,
  type ToolErrorCode,
} from "@utdk/protocol";

export interface AwsCredentials {
  accessKeyId: string;
  secretAccessKey: string;
  sessionToken?: string;
}

export interface AwsClientOptions extends ProviderClientOptions {
  /** For callers constructing the client directly. Falls back to `hostParams.region`. */
  region?: string;
  signal?: AbortSignal;
}

export const AWS_AUTH: ProviderAuth = {
  kind: "fields",
  fields: [
    { id: "accessKeyId", label: "Access key ID", in: "signature", name: "Authorization" },
    { id: "secretAccessKey", label: "Secret access key", in: "signature", name: "Authorization" },
    { id: "sessionToken", label: "Session token", in: "header", name: "X-Amz-Security-Token", optional: true },
  ],
  hostParams: ["region"],
};

const fail = (code: ToolErrorCode, message: string) => new ToolCallError(toolError(code, message));

/** Reads named credential fields, or the same object as JSON in `Authorization: Bearer`. */
function readCredentials(options: ProviderClientOptions, service: string): { credentials: AwsCredentials; region?: string } {
  let raw: Record<string, unknown> = options.credentials ?? {};
  const bearer = /^Bearer\s+(.+)$/iu.exec(options.headers?.["Authorization"] ?? options.headers?.["authorization"] ?? "");
  if (!options.credentials && bearer) {
    try {
      raw = JSON.parse(bearer[1]!) as Record<string, unknown>;
    } catch {
      raw = {};
    }
  }
  const { accessKeyId, secretAccessKey, sessionToken, region } = raw ?? {};
  if (typeof accessKeyId !== "string" || !accessKeyId || typeof secretAccessKey !== "string" || !secretAccessKey) {
    throw fail("invalid_argument", `${service} needs a credential with accessKeyId and secretAccessKey.`);
  }
  return {
    credentials: { accessKeyId, secretAccessKey, ...(typeof sessionToken === "string" && sessionToken ? { sessionToken } : {}) },
    ...(typeof region === "string" && region ? { region } : {}),
  };
}

const sha256 = (data: string) => createHash("sha256").update(data).digest("hex");
const hmac = (key: Buffer | string, data: string) => createHmac("sha256", key).update(data).digest();

/** Returns `headers` with the SigV4 `authorization` header added. Every given header is signed. */
export function signV4(request: {
  method: string;
  url: URL;
  headers: Record<string, string>;
  body: string;
  service: string;
  region: string;
  credentials: AwsCredentials;
  amzDate: string;
}): Record<string, string> {
  const { url, amzDate, credentials, region, service } = request;
  const signed: Record<string, string> = { ...request.headers, host: url.host, "x-amz-date": amzDate };
  if (credentials.sessionToken) signed["x-amz-security-token"] = credentials.sessionToken;
  const names = Object.keys(signed).sort();
  const query = [...url.searchParams]
    .map(([k, v]) => [encodeURIComponent(k), encodeURIComponent(v)].join("="))
    .sort()
    .join("&");
  const canonical = [
    request.method,
    url.pathname,
    query,
    names.map((name) => `${name}:${signed[name]!.trim()}\n`).join(""),
    names.join(";"),
    sha256(request.body),
  ].join("\n");
  const day = amzDate.slice(0, 8);
  const scope = `${day}/${region}/${service}/aws4_request`;
  let key: Buffer | string = `AWS4${credentials.secretAccessKey}`;
  for (const part of [day, region, service, "aws4_request"]) key = hmac(key, part);
  const signature = hmac(key, `AWS4-HMAC-SHA256\n${amzDate}\n${scope}\n${sha256(canonical)}`).toString("hex");
  const { host: _host, ...headers } = signed;
  return {
    ...headers,
    authorization: `AWS4-HMAC-SHA256 Credential=${credentials.accessKeyId}/${scope}, SignedHeaders=${names.join(";")}, Signature=${signature}`,
  };
}

/** AWS reports most refusals as 400, so the error type decides the class. */
const ERROR_CODES: Record<string, ToolErrorCode> = {
  ResourceNotFoundException: "not_found",
  TableNotFoundException: "not_found",
  ConditionalCheckFailedException: "conflict",
  TransactionCanceledException: "conflict",
  TransactionConflictException: "conflict",
  TransactionInProgressException: "conflict",
  ResourceInUseException: "conflict",
  ProvisionedThroughputExceededException: "rate_limited",
  ThrottlingException: "rate_limited",
  RequestLimitExceeded: "rate_limited",
  UnrecognizedClientException: "unauthenticated",
  InvalidSignatureException: "unauthenticated",
  ExpiredTokenException: "unauthenticated",
  AccessDeniedException: "permission_denied",
};

export type AwsCall = (target: string, args: ToolArgs, signal?: AbortSignalLike) => Promise<Record<string, any>>;

export function awsJsonRpc(service: string, targetPrefix: string, options: AwsClientOptions): AwsCall {
  const stored = readCredentials(options, service);
  const { credentials } = stored;
  const region = options.region ?? stored.region ?? options.hostParams?.["region"] ?? "us-east-1";
  if (!/^[a-z0-9-]+$/u.test(region)) throw fail("invalid_argument", `"${region}" is not an AWS Region.`);
  const url = new URL(options.baseUrl ?? `https://${service}.${region}.amazonaws.com`);
  url.pathname ||= "/";
  return async (target, args, signal) => {
    const body = JSON.stringify(args ?? {});
    const headers = signV4({
      method: "POST",
      url,
      headers: { "content-type": "application/x-amz-json-1.0", "x-amz-target": `${targetPrefix}.${target}` },
      body,
      service,
      region,
      credentials,
      amzDate: new Date().toISOString().replace(/[:-]|\.\d+/gu, ""),
    });
    const response = await fetch(url, {
      method: "POST",
      headers,
      body,
      redirect: "error",
      signal: (signal as AbortSignal | undefined) ?? options.signal,
    });
    const text = await response.text();
    let parsed: Record<string, any> | undefined;
    try {
      parsed = text ? JSON.parse(text) : {};
    } catch {
      parsed = undefined;
    }
    if (response.ok && parsed) return parsed;
    const type = String(parsed?.["__type"] ?? response.headers.get("x-amzn-errortype") ?? "").split("#").pop()!.split(":")[0]!;
    const detail = parsed?.["message"] ?? parsed?.["Message"] ?? `HTTP ${response.status}`;
    const message = `${service} ${target} failed: ${type ? `${type}: ` : ""}${detail}`;
    const code = ERROR_CODES[type];
    throw new ToolCallError(
      code
        ? toolError(code, message, { upstream: { status: response.status, body: parsed } })
        : upstreamToolError(response.ok ? 502 : response.status, message, parsed ?? text.slice(0, 500))
    );
  };
}
