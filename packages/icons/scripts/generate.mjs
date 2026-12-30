import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { SaxesParser } from "saxes";

const root = fileURLToPath(new URL("..", import.meta.url));
const check = process.argv.includes("--check");
const catalog = JSON.parse(readFileSync(resolve(root, "catalog.json"), "utf8"));
const shapes = {
  path: ["d", "fill-rule"],
  circle: ["cx", "cy", "r"],
  rect: ["x", "y", "width", "height", "rx", "ry"],
  ellipse: ["cx", "cy", "rx", "ry"],
  line: ["x1", "y1", "x2", "y2"],
  polyline: ["points"],
  polygon: ["points"],
};
const extra = ["fill", "fill-opacity", "stroke"];
const svgRoot = [
  "xmlns",
  "viewBox",
  "fill",
  "stroke",
  "stroke-width",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-miterlimit",
];
const seenNames = new Set(),
  seenFiles = new Set(),
  seenIds = new Set(),
  seenGeometry = new Map(),
  outputs = new Map();
const fail = (message) => {
  throw new Error(message);
};
const assert = (condition, message) => {
  if (!condition) fail(message);
};
const camel = (name) => name.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

function parse(source, variant) {
  let depth = 0,
    attrs,
    children = [],
    rootSeen = false;
  const parser = new SaxesParser();
  parser.on("error", (error) => fail(variant.source + ": " + error.message));
  parser.on("doctype", () => fail(variant.source + ": DOCTYPE forbidden"));
  parser.on("processinginstruction", () =>
    fail(variant.source + ": processing instruction forbidden"),
  );
  parser.on("text", (value) => assert(!value.trim(), variant.source + ": text forbidden"));
  parser.on("opentag", ({ name, attributes }) => {
    depth++;
    if (depth === 1) {
      assert(!rootSeen && name === "svg", variant.source + ": one svg root required");
      rootSeen = true;
      attrs = attributes;
      assert(
        Object.keys(attrs).every((k) => svgRoot.includes(k)),
        variant.source + ": unsupported root attribute",
      );
      assert(
        attrs.xmlns === "http://www.w3.org/2000/svg" && attrs.viewBox === "0 0 24 24",
        variant.source + ": incorrect viewBox or namespace",
      );
      const filled = variant.style === "filled",
        sharp = variant.shape === "sharp";
      assert(
        attrs.fill === (filled ? "currentColor" : "none") &&
          attrs.stroke === (filled ? "none" : "currentColor"),
        variant.source + ": wrong default paint",
      );
      if (filled)
        assert(
          !attrs["stroke-width"] &&
            !attrs["stroke-linecap"] &&
            !attrs["stroke-linejoin"] &&
            !attrs["stroke-miterlimit"],
          variant.source + ": filled icons cannot have stroke attributes",
        );
      else {
        assert(
          attrs["stroke-width"] === "1.5" &&
            attrs["stroke-linecap"] === (sharp ? "butt" : "round") &&
            attrs["stroke-linejoin"] === (sharp ? "miter" : "round"),
          variant.source + ": incorrect stroke geometry",
        );
        assert(
          sharp ? attrs["stroke-miterlimit"] === "2" : !attrs["stroke-miterlimit"],
          variant.source + ": invalid miter limit",
        );
      }
      return;
    }
    assert(
      depth === 2 && Object.hasOwn(shapes, name),
      variant.source + ": unsupported nesting or element " + name,
    );
    const allowed = [...shapes[name], ...extra];
    assert(
      Object.keys(attributes).every((k) => allowed.includes(k)),
      variant.source + ": unsafe or unsupported shape attribute",
    );
    for (const [key, value] of Object.entries(attributes)) {
      if (key === "fill" || key === "stroke")
        assert(["currentColor", "none"].includes(value), variant.source + ": hardcoded paint");
      else if (key === "fill-opacity")
        assert(
          variant.style === "duotone" &&
            Number(value) === 0.16 &&
            attributes.fill === "currentColor",
          variant.source + ": invalid tint",
        );
      else if (key === "fill-rule")
        assert(value === "evenodd" || value === "nonzero", variant.source + ": invalid fill rule");
      else if (key === "d")
        assert(
          /^[MmZzLlHhVvCcSsQqTtAa0-9eE+.,\s-]+$/.test(value) && /^[Mm]/.test(value),
          variant.source + ": invalid path",
        );
      else if (key === "points")
        assert(/^[0-9eE+.,\s-]+$/.test(value), variant.source + ": invalid points");
      else
        assert(
          value.trim() !== "" && Number.isFinite(Number(value)),
          variant.source + ": non-numeric geometry",
        );
    }
    if (variant.style === "filled")
      assert(
        attributes.stroke === undefined || attributes.stroke === "none",
        variant.source + ": filled child stroke forbidden",
      );
    children.push({ name, attributes });
  });
  parser.on("closetag", () => depth--);
  parser.write(source).close();
  assert(rootSeen && children.length > 0, variant.source + ": empty icon");
  const tints = children.filter((x) => x.attributes["fill-opacity"] !== undefined);
  assert(
    variant.style === "duotone" ? tints.length === 1 : tints.length === 0,
    variant.source + ": duotone requires exactly one supporting tint region",
  );
  const signature = JSON.stringify([
    Object.entries(attrs).sort(),
    children.map((x) => [x.name, Object.entries(x.attributes).sort()]),
  ]);
  assert(
    !seenGeometry.has(signature),
    variant.source + ": duplicate geometry and styling with " + seenGeometry.get(signature),
  );
  seenGeometry.set(signature, variant.source);
  return children
    .map(
      ({ name, attributes }) =>
        "<" +
        name +
        " " +
        Object.entries(attributes)
          .map(([key, value]) => camel(key) + "={" + JSON.stringify(value) + "}")
          .join(" ") +
        " />",
    )
    .join("\n      ");
}
function expectedName(name, style, shape) {
  return (
    name +
    (style === "outline" ? "" : style[0].toUpperCase() + style.slice(1)) +
    (shape === "sharp" ? "Sharp" : "")
  );
}
function expectedFile(id, style, shape) {
  return (
    id +
    "/" +
    id +
    (style === "outline" ? "" : "-" + style) +
    (shape === "sharp" ? "-sharp" : "") +
    ".svg"
  );
}
const names = [];
const exportPaths = new Map();
function relativeFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? relativeFiles(resolve(dir, entry.name)).map((file) => entry.name + "/" + file)
      : [entry.name],
  );
}
for (const concept of catalog) {
  assert(
    /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(concept.id) && !seenIds.has(concept.id),
    "Invalid/duplicate concept: " + concept.id,
  );
  seenIds.add(concept.id);
  assert(
    /^[A-Z][A-Za-z0-9]+$/.test(concept.name) &&
      typeof concept.category === "string" &&
      Array.isArray(concept.tags) &&
      ["never", "mirror"].includes(concept.rtl) &&
      concept.provenance,
    "Missing concept metadata: " + concept.name,
  );
  const combos = new Set();
  for (const v of [...concept.variants, ...concept.unavailable]) {
    assert(
      ["outline", "filled", "duotone"].includes(v.style) && ["rounded", "sharp"].includes(v.shape),
      "Invalid style or shape: " + concept.name,
    );
    const combo = v.style + "-" + v.shape;
    assert(!combos.has(combo), "Duplicate combination: " + concept.name + " " + combo);
    combos.add(combo);
  }
  assert(
    combos.size === 6 &&
      concept.variants.some((v) => v.style === "outline" && v.shape === "rounded"),
    "Missing combination/default: " + concept.name,
  );
  for (const v of concept.variants) {
    assert(
      v.export === expectedName(concept.name, v.style, v.shape) &&
        v.source === expectedFile(concept.id, v.style, v.shape),
      "Incorrect name: " + v.export,
    );
    assert(
      !seenNames.has(v.export) && !seenFiles.has(v.source),
      "Duplicate export/file: " + v.export,
    );
    seenNames.add(v.export);
    seenFiles.add(v.source);
    names.push(v.export);
    exportPaths.set(v.export, concept.id + "/" + v.export);
    const source = readFileSync(resolve(root, "svg", v.source), "utf8");
    const children = parse(source, v);
    const type = v.style === "filled" ? "FilledIconProps" : "IconProps";
    const code =
      "// Generated by scripts/generate.mjs. Edit the canonical SVG and catalog instead.\nimport { IconBase, type " +
      type +
      ' } from "../../internal/IconBase";\n\nexport function ' +
      v.export +
      "(props: " +
      type +
      ') {\n  return (\n    <IconBase {...props} paint="' +
      v.style +
      '" geometry="' +
      v.shape +
      '">\n      ' +
      children +
      "\n    </IconBase>\n  );\n}\n";
    outputs.set("src/generated/" + concept.id + "/" + v.export + ".tsx", code);
  }
}
for (const name of relativeFiles(resolve(root, "svg")))
  assert(seenFiles.has(name), "Unregistered SVG: " + name);
outputs.set(
  "src/index.ts",
  '// Generated by scripts/generate.mjs.\nexport type { IconProps, FilledIconProps, IconCommonProps } from "./internal/IconBase";\n' +
    names
      .map((name) => "export { " + name + ' } from "./generated/' + exportPaths.get(name) + '";')
      .join("\n") +
    "\n",
);
outputs.set(
  "src/catalog.ts",
  "// Generated by scripts/generate.mjs; metadata is a separate entry.\nexport const iconCatalog = " +
    JSON.stringify(catalog, null, 2) +
    " as const;\n",
);
const generated = resolve(root, "src/generated");
if (existsSync(generated))
  for (const name of relativeFiles(generated))
    assert(outputs.has("src/generated/" + name), "Unregistered generated module: " + name);
for (const [file, content] of outputs) {
  const target = resolve(root, file);
  if (check)
    assert(
      existsSync(target) && readFileSync(target, "utf8").replace(/\r\n/g, "\n") === content,
      "Generated file missing or stale: " + file + "; run pnpm generate",
    );
  else {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, content);
  }
}
console.log(
  (check ? "Validated " : "Generated ") +
    names.length +
    " original SVG named exports across " +
    catalog.length +
    " concepts.",
);
