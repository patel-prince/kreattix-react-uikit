import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { readdirSync } from "node:fs";
import { resolve } from "node:path";

const componentEntries = Object.fromEntries(
  readdirSync(resolve(__dirname, "src/components"), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => [entry.name, resolve(__dirname, "src/components", entry.name, "index.ts")]),
);

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: { index: resolve(__dirname, "src/index.ts"), ...componentEntries },
      name: "KreattixReactUI",
      formats: ["es", "cjs"],
      fileName: (format, entryName) => {
        const dir = entryName === "index" ? "" : `components/${entryName}/`;
        return `${dir}index.${format === "es" ? "js" : "cjs"}`;
      },
    },
    rollupOptions: {
      external: ["react", "react-dom", "react/jsx-runtime"],
    },
  },
});
