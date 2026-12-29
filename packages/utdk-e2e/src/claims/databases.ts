/** Throwaway local databases for claim checks. Nothing here reaches a hosted service. */

import { execFileSync, spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { createServer, type AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import EmbeddedPostgres from "embedded-postgres";
import { REPO_ROOT } from "../catalog.js";

// Recorded results name these versions.
export const POSTGRES_VERSION = "18";
const DYNAMODB = {
  version: "3.3.2",
  url: "https://d1ni2b6xgvw0s0.cloudfront.net/v2.x/dynamodb_local_2026-10-14.tar.gz",
  sha256: "7a94eb65f81aee270738751a4e5e3e6a7ad02a5d25194f55b83e08ec2ba6342b",
};
export const DYNAMODB_VERSION = DYNAMODB.version;

export interface Database {
  url: string;
  stop(): Promise<void>;
}

function freePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const probe = createServer().on("error", reject);
    probe.listen(0, "127.0.0.1", () => {
      const { port } = probe.address() as AddressInfo;
      probe.close(() => resolve(port));
    });
  });
}

export async function startPostgres(): Promise<Database> {
  const dir = mkdtempSync(join(tmpdir(), "evidence-pg-"));
  const port = await freePort();
  const logs: string[] = [];
  const server = new EmbeddedPostgres({
    databaseDir: join(dir, "data"),
    port,
    user: "evidence",
    password: "evidence",
    authMethod: "scram-sha-256",
    persistent: false,
    autoRehydrateSymlinks: true,
    initdbFlags: ["--encoding=UTF8", "--locale=C"],
    postgresFlags: [
      "-c",
      "listen_addresses=127.0.0.1",
      "-c",
      "fsync=off",
      "-c",
      "unix_socket_directories=",
    ],
    onLog: (message) => logs.push(String(message)),
    onError: (message) => logs.push(String(message)),
  });
  const remove = () => rmSync(dir, { recursive: true, force: true });
  try {
    await server.initialise();
    await server.start();
  } catch (err) {
    remove();
    throw new Error(`PostgreSQL did not start: ${logs.join("") || String(err)}`);
  }
  return {
    url: `postgres://evidence:evidence@127.0.0.1:${port}/postgres`,
    async stop() {
      await server.stop();
      remove();
    },
  };
}

/** Downloads the pinned DynamoDB Local release once and caches it. */
async function dynamodbHome(): Promise<string> {
  const cache = join(REPO_ROOT, ".cache");
  const home = join(cache, `dynamodb-local-${DYNAMODB.version}`);
  if (existsSync(join(home, "DynamoDBLocal.jar"))) return home;
  mkdirSync(cache, { recursive: true });
  const response = await fetch(DYNAMODB.url);
  if (!response.ok) throw new Error(`Downloading DynamoDB Local failed with ${response.status}`);
  const archive = Buffer.from(await response.arrayBuffer());
  if (createHash("sha256").update(archive).digest("hex") !== DYNAMODB.sha256)
    throw new Error("The DynamoDB Local download does not match its pinned checksum");
  const staging = mkdtempSync(join(cache, "staging-"));
  try {
    writeFileSync(join(staging, "archive.tar.gz"), archive);
    execFileSync("tar", ["-xzf", "archive.tar.gz"], { cwd: staging });
    rmSync(join(staging, "archive.tar.gz"));
    renameSync(staging, home);
  } finally {
    rmSync(staging, { recursive: true, force: true });
  }
  return home;
}

export async function startDynamodb(): Promise<Database> {
  const home = await dynamodbHome();
  const port = await freePort();
  const child = spawn(
    "java",
    [
      "-Djava.library.path=./DynamoDBLocal_lib",
      "-jar",
      "DynamoDBLocal.jar",
      "-inMemory",
      "-sharedDb",
      "-port",
      String(port),
    ],
    { cwd: home, stdio: ["ignore", "ignore", "pipe"] }
  );
  let errors = "";
  let exited = false;
  child.stderr.on("data", (chunk) => (errors += String(chunk)));
  const done = new Promise<void>((resolve) => {
    child.on("exit", () => ((exited = true), resolve()));
    child.on("error", (err) => ((errors += err.message), (exited = true), resolve()));
  });
  const stop = async () => {
    if (!exited) child.kill("SIGTERM");
    await done;
  };
  const url = `http://127.0.0.1:${port}`;
  for (let attempt = 0; attempt < 300 && !exited; attempt++) {
    // Any HTTP answer means the emulator is serving.
    if (
      await fetch(url).then(
        () => true,
        () => false
      )
    )
      return { url, stop };
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  await stop();
  throw new Error(`DynamoDB Local did not start: ${errors || "timed out"}`);
}
