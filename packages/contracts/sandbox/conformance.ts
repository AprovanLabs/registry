import { check, conformanceSuite, equal, rejects, type ConformanceCase, type ConformanceFactory } from "@utdk/protocol/conformance";
import {
  hashContent,
  NO_CAPABILITIES,
  sandboxToolDescriptors,
  type ExecResult,
  type SandboxCapabilities,
  type SandboxFile,
  type SandboxFileEntry,
  type SandboxInstance,
} from "./index.js";

/** Cases every `@utdk/sandbox` implementation passes. */
export function sandboxConformance(
  factory: ConformanceFactory,
  options: { capabilities?: SandboxCapabilities } = {},
): ConformanceCase[] {
  const capabilities = options.capabilities ?? NO_CAPABILITIES;
  const suite = conformanceSuite(sandboxToolDescriptors("sandbox", { capabilities }), factory);

  suite.test("creates, runs commands in, and destroys a sandbox", async (call) => {
    const box = await call<SandboxInstance>("create", { name: "conformance" });
    check(box.id, "a sandbox has an id");
    const id = box.id;
    try {
      equal((await call<SandboxInstance>("get", { id })).id, id, "fetched sandbox");
      check((await call<SandboxInstance[]>("list")).some((one) => one.id === id), "the sandbox is listed");
      const ran = await call<ExecResult>("exec", { id, command: "echo hello" });
      equal([ran.exitCode, ran.stdout.trim()], [0, "hello"], "exec output");
      await rejects(call("exec", { id, command: "" }), 400, "empty command");
      if (capabilities.ports) {
        check((await call<{ url: string }>("exposePort", { id, port: 8080 })).url, "a port has a URL");
      }
    } finally {
      equal((await call<{ destroyed: boolean }>("destroy", { id })).destroyed, true, "destroy");
    }
    equal(await call("get", { id }), null, "a destroyed sandbox is gone");
  });

  suite.test("writes, reads, lists, and deletes files", async (call) => {
    const { id } = await call<SandboxInstance>("create", { name: "conformance-files" });
    try {
      const written = await call<SandboxFileEntry>("writeFile", { id, path: "dir/a.txt", content: "hi" });
      equal(written.size, 2, "written size");
      const read = await call<SandboxFile>("readFile", { id, path: "dir/a.txt" });
      equal([read.content, read.encoding, read.size], ["hi", "utf8", 2], "read file");
      const files = await call<SandboxFileEntry[]>("listFiles", { id });
      const entry = files.find((file) => file.path.endsWith("dir/a.txt"));
      check(entry, "the written file is listed");
      if (capabilities.hashes) equal(entry.hash, await hashContent("hi"), "file hash");
      await call("writeFile", { id, path: "bin", content: "/wD+", encoding: "base64" });
      const binary = await call<SandboxFile>("readFile", { id, path: "bin" });
      equal([binary.encoding, binary.content], ["base64", "/wD+"], "binary file");
      equal((await call<{ deleted: boolean }>("deleteFile", { id, path: "dir/a.txt" })).deleted, true, "delete");
      const after = await call<SandboxFileEntry[]>("listFiles", { id });
      check(!after.some((file) => file.path.endsWith("dir/a.txt")), "the deleted file is not listed");
    } finally {
      await call("destroy", { id });
    }
  });
  return suite.cases;
}
