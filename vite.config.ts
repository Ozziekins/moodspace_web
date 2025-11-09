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
      "@api":      r("src/api"),
      "@feed":     r("src/feed"),
      "@storage":  r("src/storage"),
      "@saved":    r("src/saved"),
      "@ui":       r("src/ui")
    }
  },
  test: {
    environment: "jsdom",
    globals: true,
    css: false
  }
});
