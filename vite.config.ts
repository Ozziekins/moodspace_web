import { defineConfig } from "vitest/config";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const r = (p: string) => path.resolve(__dirname, p);

export default defineConfig({
  server: { port: 5173 },
  preview: { port: 5174 },
  resolve: {
    alias: {
      "@design":   r("src/modlets/design"),
      "@store":    r("src/modlets/store"),
      "@ui":       r("src/modlets/ui"),
      "@features": r("src/features"),
      "@feed":     r("src/modlets/feed")
    }
  },
  test: {
    environment: "jsdom",
    globals: true,
    css: false
  }
});
