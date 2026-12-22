/// <reference types="vitest" />
/// <reference types="vite/client" />

import { defineConfig } from "vite";
import dts from "vite-plugin-dts";

export default defineConfig({
  plugins: [
    dts({
      bundleTypes: true,
    }),
  ],
  build: {
    target: "es2015",
    lib: {
      formats: ["es", "umd"],
      entry: "src/index.ts",
      name: "QuickjsEmscriptenSync",
    },
    rollupOptions: {
      external: ["quickjs-emscripten"],
      output: {
        globals: {
          "quickjs-emscripten": "QuickjsEmscripten",
        },
      },
    },
  },
  test: {
    testTimeout: 30000,
    coverage: {
      provider: "v8",
      // json-summary is required by the GitHub Actions coverage report;
      // json adds the per-file detail it links to.
      reporter: ["text", "json", "json-summary"],
    },
  },
});
