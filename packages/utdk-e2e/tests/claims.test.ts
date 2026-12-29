import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { CLIENTS_ROOT } from "../src/catalog.js";
import { PROPERTIES } from "../src/claims/properties.js";
import {
  anchors,
  indexed,
  leanBlocks,
  loadSpec,
  readIndex,
  specModules,
  staleClaims,
} from "../src/claims/spec.js";
import { ENVIRONMENTS } from "../src/claims/suites.js";

describe("claims", () => {
  it("reads anchored paragraphs and Lean blocks", () => {
    const md = "# op\n\nIntro.\n\n<!-- id: a -->\nOne\nline.\n\nAfter.\n\n<!-- id: b -->\nTwo.";
    expect([...anchors(md)]).toEqual([
      ["a", "One line."],
      ["b", "Two."],
    ]);
    expect(leanBlocks("-- @block a\ndef a := 1\n\nend X").get("a")).toBe("def a := 1");
  });

  it("mirrors the shared Lean properties", () => {
    const shared = readFileSync(join(CLIENTS_ROOT, "shared-spec", "Properties.lean"), "utf8");
    for (const p of Object.values(PROPERTIES)) {
      const fields = Object.entries(p.fields)
        .map(([name, type]) => `  ${name} : ${type}\n`)
        .join("");
      expect(shared).toContain(`structure ${p.observation} where\n${fields}deriving`);
      expect(shared).toContain(`def ${p.law} (o : ${p.observation}) : Bool`);
    }
  });

  it("has current, tested claims for every module", async () => {
    const covered = ENVIRONMENTS.flatMap((env) => Object.entries(env.modules));
    expect(specModules()).toEqual(covered.map(([m]) => m).sort());
    for (const [module, { implementation }] of covered) {
      const spec = await loadSpec(module, implementation);
      expect(staleClaims(spec), `${module}: run pnpm --filter @utdk/e2e claims --write`).toEqual(
        []
      );
      for (const one of spec.claims.filter((c) => c.law)) {
        expect(indexed(readIndex(spec), one)?.tests?.[0]?.violations, one.key).toBe(0);
      }
      const changed = { ...spec, claims: spec.claims.map((c) => ({ ...c, hash: "other" })) };
      expect(staleClaims(changed)).toHaveLength(spec.claims.length);
    }
  });
});
