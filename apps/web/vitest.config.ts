import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],
    include: ["src/**/*.test.ts", "src/**/*.test.tsx"],
    exclude: ["e2e/**", "node_modules/**"],
    // Node >= 25 ships its own `localStorage` global (empty without
    // --localstorage-file), which shadows jsdom's. Turn it off for workers.
    execArgv: ["--no-experimental-webstorage"],
    testTimeout: 15_000,
    hookTimeout: 15_000,
  },
});
