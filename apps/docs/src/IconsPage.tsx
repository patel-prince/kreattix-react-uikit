import { useState, type ComponentType } from "react";
import { Link } from "react-router";
import * as Icons from "@kreattix/icons";
import { iconCatalog } from "@kreattix/icons/catalog";
import styles from "./IconsPage.module.css";
import { orderIconConcepts } from "./iconSemanticOrder";
import { cssTokenToHex } from "./cssTokenToHex";

// Widen the generated literal catalog at the UI boundary. The public package keeps exact exports.
type Variant = {
  readonly export: keyof typeof Icons;
  readonly style: "outline" | "filled" | "duotone";
  readonly shape: "rounded" | "sharp";
  readonly source: string;
};
type Concept = {
  readonly id: string;
  readonly name: string;
  readonly category: string;
  readonly tags: readonly string[];
  readonly variants: readonly Variant[];
  readonly unavailable: readonly {
    readonly style: Variant["style"];
    readonly shape: Variant["shape"];
    readonly reason: string;
  }[];
};
type CatalogEntry = { concept: Concept; variant: Variant };
const catalog: readonly Concept[] = orderIconConcepts<Concept>(iconCatalog);
const entries: CatalogEntry[] = catalog.flatMap((concept) =>
  concept.variants.map((variant) => ({ concept, variant })),
);
const categories = [...new Set(catalog.map((concept) => concept.category))].sort();
const widths = [1, 1.5, 2, 2.5, 3];
const themeColors = [
  "inherit",
  "primary",
  "danger",
  "success",
  "warning",
  "info",
  "custom",
] as const;
type ThemeColor = (typeof themeColors)[number];

function IconPreview({
  variant,
  size,
  strokeWidth,
}: {
  variant: Variant;
  size: number;
  strokeWidth: number;
}) {
  const Component = Icons[variant.export] as ComponentType<Icons.IconProps>;
  return variant.style === "filled" ? (
    <Component size={size} />
  ) : (
    <Component size={size} strokeWidth={strokeWidth} />
  );
}
function makeExample(variant: Variant, size: number, strokeWidth: number, color: string) {
  const attrs = [
    size !== 24 ? "size={" + size + "}" : "",
    variant.style !== "filled" && strokeWidth !== 1.5 ? "strokeWidth={" + strokeWidth + "}" : "",
    color !== "inherit" ? "color=" + JSON.stringify(color) : "",
  ].filter(Boolean);
  return (
    "import { " +
    variant.export +
    ' } from "@kreattix/icons";\n\n<' +
    variant.export +
    (attrs.length ? " " + attrs.join(" ") : "") +
    " />"
  );
}
function label(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function IconsPage() {
  const [query, setQuery] = useState("");
  const [paint, setPaint] = useState("outline");
  const [shape, setShape] = useState("rounded");
  const [category, setCategory] = useState("all");
  const [size, setSize] = useState(24);
  const [strokeWidth, setStrokeWidth] = useState(1.5);
  const [color, setColor] = useState<ThemeColor>("inherit");
  const [customColor, setCustomColor] = useState(
    () => cssTokenToHex("--kx-indigo-500") ?? "#000000",
  );
  const [selected, setSelected] = useState<string>("Tick");
  const [previewOverride, setPreviewOverride] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState("");
  const chosen =
    color === "inherit" ? "inherit" : color === "custom" ? customColor : "var(--kx-" + color + ")";
  const term = query.trim().toLowerCase();
  const filtered = entries.filter(
    ({ concept, variant }) =>
      (!term ||
        [
          concept.name,
          concept.id,
          concept.category,
          ...concept.tags,
          variant.export,
          variant.style,
          variant.shape,
        ]
          .join(" ")
          .toLowerCase()
          .includes(term)) &&
      (paint === "all" || variant.style === paint) &&
      (shape === "all" || variant.shape === shape) &&
      (category === "all" || concept.category === category),
  );
  const groups = categories
    .map((category) => ({
      category,
      items: filtered.filter(({ concept }) => concept.category === category),
    }))
    .filter((group) => group.items.length > 0);
  const selectedConcept = entries.find(({ variant }) => variant.export === selected)?.concept;
  const currentCard =
    filtered.find(({ variant }) => variant.export === selected) ??
    filtered.find(({ concept }) => concept.id === selectedConcept?.id) ??
    filtered[0];
  const previewVariant = currentCard?.concept.variants.find((v) => v.export === previewOverride);
  const current = currentCard
    ? { concept: currentCard.concept, variant: previewVariant ?? currentCard.variant }
    : undefined;
  const copy = async (variant: Variant) => {
    try {
      await navigator.clipboard.writeText(makeExample(variant, size, strokeWidth, chosen));
      setCopyStatus("Copied " + variant.export + " JSX");
    } catch {
      setCopyStatus("Unable to copy; select the JSX in the inspector.");
    }
  };
  const reset = () => {
    setQuery("");
    setPaint("outline");
    setShape("rounded");
    setCategory("all");
    setSize(24);
    setStrokeWidth(1.5);
    setColor("inherit");
    setSelected("Tick");
    setPreviewOverride(null);
    setCopyStatus("");
  };
  function unavailable(concept: Concept) {
    return concept.unavailable.length
      ? "Unfilled line-only concepts: " +
          concept.unavailable.length +
          " styles intentionally unavailable."
      : "All six style/geometry combinations available.";
  }
  return (
    <main className={styles.page} data-kx-icons-catalog>
      <header className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>KREATTIX / ICONOGRAPHY</p>
          <h2>Icons</h2>
          <p className={styles.muted}>
            An original 24-unit SVG family. Browse icons by category, compare their variants, and
            copy an individual named export.
          </p>
        </div>
        <div className={styles.links}>
          <Link to="/icon-guidelines">Icon Guidelines</Link>
          <Link to="/">Back to components</Link>
        </div>
      </header>
      <div className={styles.metrics}>
        <div>
          <strong>{catalog.length}</strong>
          <span>Icon concepts</span>
        </div>
        <div>
          <strong>{entries.length}</strong>
          <span>Available named exports</span>
        </div>
        <div>
          <strong>3 × 2</strong>
          <span>Paint styles × geometry</span>
        </div>
        <div>
          <strong>24 × 24</strong>
          <span>Master canvas</span>
        </div>
      </div>
      <section className={styles.controls} aria-label="Icon catalog controls">
        <div className={styles.filterRow}>
          <label>
            Search icons
            <input
              type="search"
              placeholder="Search name, tag or purpose..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPreviewOverride(null);
                setCopyStatus("");
              }}
            />
          </label>
          <label>
            Style
            <select
              aria-label="Style"
              value={paint}
              onChange={(e) => {
                setPaint(e.target.value);
                setPreviewOverride(null);
                setCopyStatus("");
              }}
            >
              <option value="all">All styles</option>
              {["outline", "filled", "duotone"].map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
          <label>
            Geometry
            <select
              aria-label="Geometry"
              value={shape}
              onChange={(e) => {
                setShape(e.target.value);
                setPreviewOverride(null);
                setCopyStatus("");
              }}
            >
              <option value="all">All shapes</option>
              <option value="rounded">Rounded</option>
              <option value="sharp">Sharp</option>
            </select>
          </label>
          <label>
            Category
            <select
              aria-label="Category"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setPreviewOverride(null);
                setCopyStatus("");
              }}
            >
              <option value="all">All categories</option>
              {categories.map((v) => (
                <option key={v} value={v}>
                  {label(v)}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className={styles.filterRow}>
          <label>
            Size <output>{size}px</output>
            <input
              type="range"
              aria-label="Size"
              min={16}
              max={64}
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
            />
          </label>
          <label>
            Stroke width
            <select
              aria-label="Stroke width"
              disabled={paint === "filled" && current?.variant.style === "filled"}
              value={strokeWidth}
              onChange={(e) => setStrokeWidth(Number(e.target.value))}
            >
              {widths.map((v) => (
                <option key={v} value={v}>
                  {v}
                  {v === 1.5 ? " (default)" : ""}
                </option>
              ))}
            </select>
          </label>
          <label>
            Color
            <select
              aria-label="Color"
              value={color}
              onChange={(e) => setColor(e.target.value as ThemeColor)}
            >
              {themeColors.map((v) => (
                <option value={v} key={v}>
                  {v === "inherit" ? "Inherit (currentColor)" : label(v)}
                </option>
              ))}
            </select>
          </label>
          {color === "custom" && (
            <label>
              Custom color
              <input
                type="color"
                value={customColor}
                onChange={(e) => setCustomColor(e.target.value)}
              />
            </label>
          )}
          <button type="button" onClick={reset}>
            Reset
          </button>
        </div>
        <p className={styles.muted}>
          Filled icons ignore strokeWidth. Duotone inherits the selected color; its interior is the
          same color at 16% fill opacity.
        </p>
      </section>
      <section className={styles.workspace} aria-label="Catalog results">
        <div>
          <div className={styles.resultsHeader}>
            <h3>Available icons</h3>
            <span aria-live="polite">
              {paint === "all" || shape === "all"
                ? `${filtered.length} of ${entries.length} variants`
                : `${filtered.length} of ${catalog.length} icons`}
            </span>
          </div>
          {filtered.length === 0 ? (
            <p className={styles.empty}>No matching icons. Try another name or filter.</p>
          ) : (
            <div className={styles.categoryGroups}>
              {groups.map(({ category, items }) => (
                <section
                  key={category}
                  className={styles.categoryGroup}
                  data-icon-category={category}
                  aria-label={label(category)}
                >
                  <h4 className={styles.categoryTitle}>{label(category)}</h4>
                  <div className={styles.grid}>
                    {items.map(({ concept, variant }) => (
                      <button
                        type="button"
                        key={variant.export}
                        aria-pressed={currentCard?.variant.export === variant.export}
                        onClick={() => {
                          setSelected(variant.export);
                          setPreviewOverride(null);
                          setCopyStatus("");
                        }}
                        className={styles.card}
                        data-icon-export={variant.export}
                        data-icon-paint={variant.style}
                        data-icon-shape={variant.shape}
                      >
                        <span className={styles.iconStage} style={{ color: chosen }}>
                          <IconPreview variant={variant} size={size} strokeWidth={strokeWidth} />
                        </span>
                        <span className={styles.iconName}>{variant.export}</span>
                        <span className={styles.srOnly}>{concept.category}</span>
                      </button>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
        {current && (
          <aside className={styles.inspector} aria-label="Selected icon">
            <p className={styles.eyebrow}>
              {label(current.concept.category)} / {label(current.variant.style)}
            </p>
            <h3>{current.variant.export}</h3>
            <div className={styles.largeStage} style={{ color: chosen }}>
              <IconPreview
                variant={current.variant}
                size={Math.max(size, 48)}
                strokeWidth={strokeWidth}
              />
            </div>
            <dl>
              <div>
                <dt>Concept</dt>
                <dd>{current.concept.name}</dd>
              </div>
              <div>
                <dt>Style</dt>
                <dd>{label(current.variant.style)}</dd>
              </div>
              <div>
                <dt>Geometry</dt>
                <dd>{label(current.variant.shape)}</dd>
              </div>
              <div>
                <dt>Source</dt>
                <dd>{current.variant.source}</dd>
              </div>
            </dl>
            <p className={styles.muted}>{unavailable(current.concept)}</p>
            <h4>Available variants</h4>
            <div className={styles.variantList} role="group" aria-label="Concept variants">
              {current.concept.variants.map((v) => (
                <button
                  key={v.export}
                  type="button"
                  aria-pressed={current.variant.export === v.export}
                  onClick={() => {
                    setSelected(currentCard?.variant.export ?? v.export);
                    setPreviewOverride(v.export);
                    setCopyStatus("");
                  }}
                >
                  <span style={{ color: chosen }}>
                    <IconPreview variant={v} size={24} strokeWidth={strokeWidth} />
                  </span>
                  <span>{v.export}</span>
                </button>
              ))}
            </div>
            <h4>React usage</h4>
            <pre data-testid="icon-jsx">
              <code>{makeExample(current.variant, size, strokeWidth, chosen)}</code>
            </pre>
            <button
              type="button"
              className={styles.copyButton}
              onClick={() => copy(current.variant)}
            >
              Copy JSX
            </button>
            <p role="status" className={styles.muted}>
              {copyStatus}
            </p>
            <p className={styles.muted}>
              Pilot status · design specification 1.0 candidate. Existing UI kit components are
              unchanged.
            </p>
          </aside>
        )}
      </section>
    </main>
  );
}
