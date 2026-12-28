import { createRequire } from "node:module";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "vite";
import * as esm from "../dist/index.js";
import { iconCatalog } from "../dist/catalog.js";

const require = createRequire(import.meta.url);
const cjs = require("../dist/index.cjs");
const expected = iconCatalog.flatMap((c) => c.variants.map((v) => v.export)).sort();
for (const [name, modules] of [
  ["ESM", esm],
  ["CommonJS", cjs],
]) {
  if (JSON.stringify(Object.keys(modules).sort()) !== JSON.stringify(expected))
    throw Error(name + " export mismatch");
  const html = renderToString(createElement(modules.Tick, { title: "Check" }));
  if (
    !html.includes('viewBox="0 0 24 24"') ||
    !html.includes("Check") ||
    !html.includes('stroke-width="1.5"')
  )
    throw Error(name + " SSR failed");
}
const root = fileURLToPath(new URL("..", import.meta.url));
const result = await build({
  configFile: false,
  root,
  logLevel: "error",
  build: {
    write: false,
    minify: false,
    rollupOptions: {
      input: resolve(root, "fixtures/tree-shake.js"),
      external: ["react", "react/jsx-runtime", "react/jsx-dev-runtime"],
      preserveEntrySignatures: "strict",
    },
  },
});
const outputs = Array.isArray(result) ? result : [result];
const modules = outputs
  .flatMap((r) => r.output ?? [])
  .filter((chunk) => chunk.type === "chunk")
  .flatMap((chunk) => Object.keys(chunk.modules));
const icons = modules.map((p) => p.replaceAll("\\", "/")).filter((p) => p.includes("/generated/"));
if (icons.length !== 1 || !icons[0].endsWith("/Tick.js"))
  throw Error("Single-icon import included unexpected modules: " + icons.join(", "));
if (modules.some((p) => p.replaceAll("\\", "/").endsWith("/catalog.js")))
  throw Error("Icon import included catalog");
console.log("ESM/CommonJS SSR and single-icon tree-shaking passed.");
