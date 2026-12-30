import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Use workspace source in dev so the docs can start and hot-reload
// independently of the library's dist build/watch process.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  resolve:
    command === "serve"
      ? {
          alias: [
            {
              find: /^@kreattix\/icons\/catalog$/,
              replacement: fileURLToPath(
                new URL("../../packages/icons/src/catalog.ts", import.meta.url),
              ),
            },
            {
              find: /^@kreattix\/icons$/,
              replacement: fileURLToPath(
                new URL("../../packages/icons/src/index.ts", import.meta.url),
              ),
            },
            {
              find: /^@kreattix\/react-ui\/styles\.css$/,
              replacement: fileURLToPath(
                new URL("../../packages/ui/src/styles/styles.css", import.meta.url),
              ),
            },
            {
              find: /^@kreattix\/react-ui$/,
              replacement: fileURLToPath(
                new URL("../../packages/ui/src/index.ts", import.meta.url),
              ),
            },
          ],
          dedupe: ["react", "react-dom"],
        }
      : undefined,
}));
