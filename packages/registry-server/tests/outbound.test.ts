import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { gzipSync } from "node:zlib";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import {
  BlockedAddressError,
  checkOutboundUrl,
  createGuardedFetch,
  isPublicAddress,
  readText,
  ResponseTooLargeError,
} from "../src/net/outbound.js";

describe("address checks", () => {
  it.each([
    "0.0.0.0", "10.1.2.3", "100.64.0.1", "127.0.0.1", "169.254.169.254", "172.16.0.1", "172.31.255.255",
    "192.168.1.1", "198.18.0.1", "224.0.0.1", "255.255.255.255", "::", "::1", "::ffff:127.0.0.1",
    "::ffff:8.8.8.8", "64:ff9b::a00:1", "fc00::1", "fd00:ec2::254", "fe80::1", "ff02::1", "2002:a00:1::1",
    "2001::1", "2001:db8::1", "nonsense",
  ])("blocks %s", (address) => expect(isPublicAddress(address)).toBe(false));

  it.each(["8.8.8.8", "1.1.1.1", "172.32.0.1", "2606:4700::1111"])("allows %s", (address) =>
    expect(isPublicAddress(address)).toBe(true),
  );

  it.each([
    "http://example.com/mcp", "file:///etc/passwd", "https://user:pw@example.com", "https://localhost/x",
    "https://a.localhost./x", "https://metadata.google.internal", "https://intranet", "https://127.1",
    "https://0x7f000001", "https://2130706433", "https://[::1]/", "https://[::ffff:10.0.0.1]/", "not a url",
  ])("refuses %s", (url) => expect(() => checkOutboundUrl(url)).toThrow(BlockedAddressError));

  it("accepts public https URLs", () => {
    expect(checkOutboundUrl("https://mcp.example.com/mcp").hostname).toBe("mcp.example.com");
  });

  it("refuses a public name that resolves to a private address", async () => {
    const fetch = createGuardedFetch({
      resolve: (_host, done) => done(null, [{ address: "8.8.8.8", family: 4 }, { address: "10.0.0.5", family: 4 }]),
    });
    await expect(fetch("https://rebind.example.com/")).rejects.toBeInstanceOf(BlockedAddressError);
  });
});

describe("transport", () => {
  let server: Server;
  let base: string;
  const fetch = createGuardedFetch({ allowLocal: true });

  beforeAll(async () => {
    server = createServer((req, res) => {
      if (req.url === "/redirect") return void res.writeHead(302, { location: "http://169.254.169.254/" }).end();
      if (req.url === "/bomb") return void res.writeHead(200, { "content-encoding": "gzip" }).end(gzipSync(Buffer.alloc(5_000_000)));
      if (req.url === "/hang") return void res.writeHead(200).write("x");
      if (req.url === "/empty") return void res.writeHead(204).end();
      let body = "";
      req.on("data", (c) => (body += c));
      req.on("end", () => res.end(`${req.method} ${body}`));
    });
    await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
    base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  });
  afterAll(() => {
    server.closeAllConnections();
    server.close();
  });

  it("sends and receives", async () => {
    expect(await readText(await fetch(`${base}/`, { method: "POST", body: "hi" }), 100)).toBe("POST hi");
    expect((await fetch(`${base}/empty`)).status).toBe(204);
  });

  it("does not follow redirects", async () => {
    const res = await fetch(`${base}/redirect`);
    expect(res.status).toBe(302);
    await res.body?.cancel();
  });

  it("limits the decoded size", async () => {
    await expect(readText(await fetch(`${base}/bomb`), 100_000)).rejects.toBeInstanceOf(ResponseTooLargeError);
  });

  it("stops reading when aborted", async () => {
    const res = await fetch(`${base}/hang`, { signal: AbortSignal.timeout(100) });
    await expect(readText(res, 100)).rejects.toThrow();
  });
});
