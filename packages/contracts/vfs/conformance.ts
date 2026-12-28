import { check, conformanceSuite, equal, rejects, type ConformanceCase, type ConformanceFactory } from "@utdk/protocol/conformance";
import { vfsToolDescriptors, type VfsDeleteResult, type VfsListResult, type VfsReadResult, type VfsStat } from "./index.js";

/** Cases every `@utdk/vfs` implementation passes. */
export function vfsConformance(factory: ConformanceFactory, options: { root?: string } = {}): ConformanceCase[] {
  const suite = conformanceSuite(vfsToolDescriptors("vfs"), factory);
  const root = options.root ?? "conformance";
  const at = (path: string) => `${root}/${path}`;

  suite.test("writes, reads, stats, and deletes a file", async (call) => {
    const path = at("a.txt");
    await rejects(call("read", { path }), 404, "missing read");
    await rejects(call("stat", { path }), 404, "missing stat");
    const written = await call<VfsStat>("write", { path, content: "héllo" });
    equal([written.path, written.kind, written.size], [path, "file", 6], "written file");
    const read = await call<VfsReadResult>("read", { path });
    equal([read.path, read.encoding, read.content, read.size], [path, "utf8", "héllo", 6], "read file");
    const stat = await call<VfsStat>("stat", { path });
    equal([stat.path, stat.kind, stat.size], [path, "file", 6], "stat file");
    equal((await call<VfsStat>("stat", { path: root })).kind, "directory", "parent directory");
    equal((await call<VfsDeleteResult>("delete", { path })).deleted, true, "first delete");
    equal((await call<VfsDeleteResult>("delete", { path })).deleted, false, "second delete");
    await rejects(call("read", { path }), 404, "deleted read");
  });

  suite.test("round-trips binary content as base64", async (call) => {
    const path = at("bin");
    await call("write", { path, content: "/wD+", encoding: "base64" });
    const read = await call<VfsReadResult>("read", { path });
    equal([read.encoding, read.content, read.size], ["base64", "/wD+", 3], "binary read");
    await call("delete", { path });
  });

  suite.test("lists immediate children or the whole subtree", async (call) => {
    const files = [at("dir/z"), at("dir/sub/y")];
    for (const path of files) await call("write", { path, content: "1" });
    try {
      const flat = await call<VfsListResult>("list", { prefix: at("dir") });
      equal(flat.entries.map((entry) => [entry.path, entry.kind]), [[at("dir/sub"), "directory"], [at("dir/z"), "file"]], "children");
      const deep = await call<VfsListResult>("list", { prefix: at("dir"), recursive: true });
      const deepFiles = deep.entries.filter((entry) => entry.kind === "file").map((entry) => entry.path);
      equal(deepFiles, [at("dir/sub/y"), at("dir/z")], "recursive files");
    } finally {
      for (const path of files) await call("delete", { path });
    }
  });

  suite.test("enforces ifMatch or refuses it", async (call) => {
    const path = at("cond");
    const written = await call<VfsStat>("write", { path, content: "one" });
    try {
      if (!written.etag) {
        await rejects(call("write", { path, content: "two", ifMatch: "x" }), [501, 503], "ifMatch without etags");
        return;
      }
      await rejects(call("write", { path, content: "two", ifMatch: "does-not-match" }), 409, "stale ifMatch");
      const next = await call<VfsStat>("write", { path, content: "two", ifMatch: written.etag });
      check(next.etag && next.etag !== written.etag, "a new write has a new etag");
      await rejects(call("write", { path: at("absent"), content: "x", ifMatch: "*" }), 409, "ifMatch * on a missing file");
    } finally {
      await call("delete", { path });
    }
  });

  suite.test("rejects invalid input", async (call) => {
    await rejects(call("read", { path: "../escape" }), 400, "traversal");
    await rejects(call("write", { path: at("x"), content: 1 }), 400, "non-string content");
    await rejects(call("write", { path: at("x"), content: "!!", encoding: "base64" }), 400, "bad base64");
    await rejects(call("list", { limit: 0 }), 400, "zero limit");
  });
  return suite.cases;
}
