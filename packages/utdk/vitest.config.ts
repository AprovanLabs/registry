import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["**/*.test.ts"],
    exclude: ["common/**", "dist/**", "**/node_modules/**"],
  },
});
