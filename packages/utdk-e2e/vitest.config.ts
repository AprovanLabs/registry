import { defineConfig } from "@aprovan/vitest-config";

export default {
  test: defineConfig("node", {
    // Offline checks only. Reachability and live checks run through `scripts/verify.ts`.
    include: ["tests/**/*.test.ts"],
    testTimeout: 60_000,
    hookTimeout: 60_000,
  }),
};
