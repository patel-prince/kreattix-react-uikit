import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));

function declarations(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = join(directory, entry.name);
    return entry.isDirectory() ? declarations(file) : entry.name.endsWith(".d.ts") ? [file] : [];
  });
}

// tsc emits the declarations from bundler-friendly TypeScript source.
// Publish explicitly resolvable declaration paths for both ESM and CommonJS
// consumers, including NodeNext projects that do not skip declaration checks.
const relativeImport = /((?:from\s+|import\s*\(\s*)["'])(\.{1,2}\/[^"']+)(["'])/g;

function withExtension(source, file, extension) {
  return source.replace(relativeImport, (_match, prefix, specifier, suffix) => {
    const stem = specifier.replace(/\.(?:js|mjs|cjs|ts|tsx)$/, "");
    if (!existsSync(resolve(dirname(file), stem + ".d.ts"))) {
      throw Error("Unresolved relative declaration import in " + file + ": " + specifier);
    }
    return prefix + stem + extension + suffix;
  });
}

const files = declarations(dist);
for (const file of files) {
  const original = readFileSync(file, "utf8");
  writeFileSync(file, withExtension(original, file, ".js"), "utf8");
  writeFileSync(file.replace(/\.d\.ts$/, ".d.cts"), withExtension(original, file, ".cjs"), "utf8");
}
if (!files.length || !existsSync(join(dist, "index.d.cts")) || !existsSync(join(dist, "catalog.d.cts"))) {
  throw Error("Release declaration entry points are missing");
}
console.log("Prepared " + files.length + " ESM and CommonJS declaration modules.");
