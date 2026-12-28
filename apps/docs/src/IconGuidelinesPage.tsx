import { useId, type ReactNode } from "react";
import { Link } from "react-router";
import styles from "./IconGuidelinesPage.module.css";

const GRID_LINES = Array.from({ length: 23 }, (_, i) => {
  const n = i + 1;
  return "M" + n + " 0V24M0 " + n + "H24";
}).join(" ");

function Preview({
  children,
  grid = true,
  width = 112,
  height = width,
  strokeWidth = 2,
  strokeLinecap = "round",
  strokeLinejoin = "round",
  fill = "none",
  stroke = "currentColor",
}: {
  children: ReactNode;
  grid?: boolean;
  width?: number;
  height?: number;
  strokeWidth?: number;
  strokeLinecap?: "round" | "butt" | "square";
  strokeLinejoin?: "round" | "miter" | "bevel";
  fill?: string;
  stroke?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width={width}
      height={height}
      viewBox="0 0 24 24"
      preserveAspectRatio={width === height ? "xMidYMid meet" : "none"}
    >
      {grid && (
        <g fill="none" stroke="var(--kx-border)" strokeWidth=".12">
          <path d={GRID_LINES} />
          <rect width="24" height="24" />
          <rect
            x="2"
            y="2"
            width="20"
            height="20"
            stroke="var(--kx-text-muted)"
            strokeWidth=".16"
            strokeDasharray=".5 .35"
          />
          <path
            d="M12 0V24M0 12H24"
            stroke="var(--kx-text-muted)"
            strokeWidth=".13"
            strokeDasharray=".3 .4"
          />
        </g>
      )}
      <g
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap={strokeLinecap}
        strokeLinejoin={strokeLinejoin}
      >
        {children}
      </g>
    </svg>
  );
}

const SEARCH = (
  <>
    <circle cx="10" cy="10" r="6" />
    <path d="m15 15 6 6" />
  </>
);
const CHECK = <path d="m5 12 4 4 10-10" />;
const CHEVRON = <path d="m7 9 5 5 5-5" />;
const CIRCLE = <circle cx="12" cy="12" r="9" />;
const BOX = <rect x="4" y="4" width="16" height="16" rx="2" />;

function Pair({
  title,
  rule,
  good,
  bad,
  doText,
  dontText,
}: {
  title: string;
  rule: string;
  good: ReactNode;
  bad: ReactNode;
  doText: string;
  dontText: string;
}) {
  const id = useId();
  return (
    <article className={styles.rule} aria-labelledby={id}>
      <h3 id={id}>{title}</h3>
      <p className={styles.muted}>{rule}</p>
      <div className={styles.pair}>
        <div className={styles.example} data-rule-example="do">
          <div className={styles.stage}>{good}</div>
          <div className={styles.caption}>
            <span className={styles.do}>DO</span>
            <p>{doText}</p>
          </div>
        </div>
        <div className={styles.example} data-rule-example="dont">
          <div className={styles.stage}>{bad}</div>
          <div className={styles.caption}>
            <span className={styles.dont}>DON'T</span>
            <p>{dontText}</p>
          </div>
        </div>
      </div>
    </article>
  );
}

const PRACTICES = [
  {
    title: "Color and theme",
    good: "Inherit the parent computed text color via currentColor unless an explicit color is provided. Duotone uses that exact same color at 16% fill opacity.",
    bad: "Embed fixed colors, arbitrary opacity, gradients, shadows or theme-specific artwork. Only the standardized Duotone fill uses opacity.",
  },
  {
    title: "Semantic clarity",
    good: "Use one recognizable symbol for one action; name it by meaning (Search, ChevronDown, CircleAlert).",
    bad: "Name by appearance alone or reuse a symbol for two unrelated actions.",
  },
  {
    title: "Direction and RTL",
    good: "Mirror directional navigation icons in RTL when their meaning follows reading direction.",
    bad: "Mirror non-directional symbols, text, numerals, clocks or brand marks automatically.",
  },
  {
    title: "Accessible usage",
    good: "Decorative SVGs are aria-hidden and non-focusable; give icon-only buttons a meaningful accessible name. Use an accessible label for a standalone informative icon.",
    bad: "Make every SVG focusable, announce redundant decorative icons or communicate status by color alone.",
  },
  {
    title: "Sizing and alignment",
    good: "Use square size props (16, 20, 24, 32 CSS px); keep the same 24×24 viewBox. Check icons next to text and controls.",
    bad: "Stretch width and height independently, rely on SVG default sizing, or edit source geometry for a render-time override.",
  },
  {
    title: "Source hygiene",
    good: "Own each SVG geometry, use minimal native paths/shapes, export named React components and document the meaning.",
    bad: "Copy third-party SVGs, embed raster images, external references, arbitrary transforms, duplicate paths or unused metadata.",
  },
  {
    title: "Component integration",
    good: "Use a shared core icon as the default, then let consumers override or hide it through the component's documented API.",
    bad: "Duplicate an SVG inside each component or force consumers to use only Kreattix icons.",
  },
] as const;

export function IconGuidelinesPage() {
  return (
    <main className={styles.page} data-icon-guidelines>
      <header className={styles.hero}>
        <div>
          <div className={styles.eyebrow}>DESIGN FOUNDATION / ICONOGRAPHY</div>
          <h2>Icon Guidelines</h2>
          <p>
            One visual language for every original Kreattix icon. Use this specification before
            creating or reviewing any new SVG.
          </p>
        </div>
        <Link to="/" className={styles.back}>
          Back to components
        </Link>
      </header>
      <section className={styles.foundation} aria-labelledby="icon-foundation">
        <div className={styles.blueprint}>
          <Preview width={228} grid>
            {CIRCLE}
            <path d="m8 12 3 3 5-6" />
          </Preview>
          <div className={styles.legend}>
            <span>24 × 24 viewBox</span>
            <span>Dashed: 20 × 20 safe area</span>
          </div>
        </div>
        <div>
          <h3 id="icon-foundation">The core grid</h3>
          <p className={styles.muted}>
            All icons share the same coordinate system. The painted geometry, including strokes and
            round caps, stays inside the safe area. The canvas is always square, but circle, square,
            horizontal and vertical artwork have different keylines.
          </p>
          <dl className={styles.tokens}>
            {[
              ["Canvas", "24 × 24"],
              ["Safe area", "x/y 2–22"],
              ["Stroke", "2 units"],
              ["Cap & join", "Round (default)"],
              ["Default style", "Outline"],
              ["Color", "currentColor"],
            ].map(([key, value]) => (
              <div key={key}>
                <dt>{key}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p className={styles.note}>
            For a 2-unit stroke, horizontal and vertical boundary centerlines are normally at 3 and
            21. Use integer or half-unit points where needed for optical balance; inspect at actual
            size.
          </p>
        </div>
      </section>

      <section aria-labelledby="icon-keyline-spec">
        <h3 id="icon-keyline-spec" className={styles.sectionTitle}>
          Canonical keylines and measured geometry
        </h3>
        <p className={styles.muted}>
          Measure the painted result, not just the path. All four reference shapes are centered on
          (12, 12) inside the same 24-unit frame. The measurements below are the canonical default;
          choose the keyline that preserves the subject's meaning.
        </p>
        <div className={styles.familyGrid} data-keyline-spec>
          {[
            {
              name: "Square",
              dimensions: "18 x 18 painted",
              geometry: (
                <Preview>
                  <rect x="4" y="4" width="16" height="16" rx="2" />
                </Preview>
              ),
              path: "x/y 4-20; 16 x 16 centerline",
            },
            {
              name: "Circle",
              dimensions: "20-unit diameter",
              geometry: <Preview>{CIRCLE}</Preview>,
              path: "center (12, 12), centerline radius 9",
            },
            {
              name: "Horizontal",
              dimensions: "20 x 16 painted",
              geometry: (
                <Preview>
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                </Preview>
              ),
              path: "x 3-21, y 5-19; 18 x 14 centerline",
            },
            {
              name: "Vertical",
              dimensions: "16 x 20 painted",
              geometry: (
                <Preview>
                  <rect x="5" y="3" width="14" height="18" rx="2" />
                </Preview>
              ),
              path: "x 5-19, y 3-21; 14 x 18 centerline",
            },
          ].map(({ name, dimensions, geometry, path }) => (
            <article key={name} className={styles.familyCard}>
              <div className={styles.stage}>{geometry}</div>
              <h4>{name}</h4>
              <p>
                <strong>{dimensions}</strong>
              </p>
              <p className={styles.muted}>{path}</p>
            </article>
          ))}
        </div>
        <div className={styles.practices}>
          <article>
            <h4>Rounded master</h4>
            <p>
              At 24 units: centered 2-unit stroke, round caps/joins, main 2-unit corner radii and
              small 1-unit radii when geometry permits. Keep at least 2 units of clear space between
              independent painted shapes. Prefer whole-coordinate orthogonal centerlines; optical
              corrections must be intentional.
            </p>
          </article>
          <article>
            <h4>Sharp master</h4>
            <p>
              Make rectangular outer corners square, use butt caps and miter joins; use miter limit
              2 to control acute spikes, with an intentional bevel only if necessary. Circles remain
              circles. Each master must fit the safe area, including the joins.
            </p>
          </article>
          <article>
            <h4>Rendering overrides</h4>
            <p>
              The 2-unit authored master is fixed. For strokeWidth 1-3, allow use of the outer
              padding but never cross the full 24-unit canvas or close important gaps. Check 1, 1.5,
              2, 2.5 and 3 at 16/20/24/32 CSS pixels before promising support.
            </p>
          </article>
        </div>
      </section>

      <section aria-labelledby="icon-visual-rules">
        <h3 id="icon-visual-rules" className={styles.sectionTitle}>
          Visual rules
        </h3>
        <p className={styles.muted}>
          The same symbol, correct and incorrect. Grid overlays are explanatory only; never ship
          them with an icon.
        </p>
        <div className={styles.rulesGrid}>
          <Pair
            title="01 / Safe area"
            rule="Maintain a 2-unit outer margin, including the painted stroke."
            good={<Preview>{CIRCLE}</Preview>}
            bad={
              <Preview>
                <circle cx="12" cy="12" r="11" />
              </Preview>
            }
            doText="Keep the complete stroke inside the 20 × 20 safe area."
            dontText="Touch or clip the canvas edges."
          />
          <Pair
            title="02 / Optical alignment"
            rule="Balance the visible shape around the center; align similar icons to shared keylines."
            good={<Preview>{BOX}</Preview>}
            bad={
              <Preview>
                <rect x="3" y="3" width="12" height="16" rx="2" />
              </Preview>
            }
            doText="Center and balance the symbol on the grid."
            dontText="Shift a shape toward one edge without a semantic reason."
          />
          <Pair
            title="03 / Stroke weight"
            rule="The canonical stroked master uses one consistent 2-unit stroke; render-time overrides are separate."
            good={<Preview>{SEARCH}</Preview>}
            bad={<Preview strokeWidth={3.5}>{SEARCH}</Preview>}
            doText="Use the same 2-unit weight across icons."
            dontText="Switch to an oversized or inconsistent weight."
          />
          <Pair
            title="04 / Caps and joins"
            rule="Within the Rounded family, ends and joins share rounded geometry. Sharp uses its separate authored rules."
            good={<Preview>{CHECK}</Preview>}
            bad={
              <Preview strokeLinecap="square" strokeLinejoin="miter">
                {CHECK}
              </Preview>
            }
            doText="Use round line caps and joins."
            dontText="Mix square caps and sharp miter joins into Rounded icons."
          />
          <Pair
            title="05 / Outline style"
            rule="Keep outline geometry distinct from the Filled and Duotone families."
            good={
              <Preview>
                {BOX}
                <path d="M8 12h8" />
              </Preview>
            }
            bad={<Preview fill="currentColor">{BOX}</Preview>}
            doText="Use outline shapes with fill=none."
            dontText="Mix solid styles into the outline family."
          />
          <Pair
            title="06 / Simplicity"
            rule="Prioritize recognition, open spaces and legibility at 16 pixels."
            good={<Preview>{CHEVRON}</Preview>}
            bad={
              <Preview>
                <path d="m4 5 8 8 8-8M4 9l8 8 8-8M4 13l8 8 8-8" />
              </Preview>
            }
            doText="Use a clear, single chevron."
            dontText="Add redundant decoration that changes the meaning."
          />
          <Pair
            title="07 / Aspect ratio"
            rule="Preserve the square canvas and original proportions at every size."
            good={
              <Preview grid={false} width={88}>
                {SEARCH}
              </Preview>
            }
            bad={
              <Preview grid={false} width={140} height={70}>
                {SEARCH}
              </Preview>
            }
            doText="Scale the whole icon uniformly."
            dontText="Stretch the SVG canvas. A rectangular subject is fine inside a square viewBox."
          />
          <Pair
            title="08 / Color inheritance"
            rule="Icons inherit their surrounding foreground; semantic colors live in the UI component."
            good={
              <Preview grid={false}>
                {CIRCLE}
                <path d="M12 7v5m0 4h.01" />
              </Preview>
            }
            bad={
              <Preview grid={false} stroke="#ea580c">
                {CIRCLE}
                <path d="M12 7v5m0 4h.01" />
              </Preview>
            }
            doText="Use currentColor, so light and dark themes work."
            dontText="Hardcode an orange stroke in the source."
          />
          <Pair
            title="09 / Horizontal keyline"
            rule="For wide subjects such as mail, center a landscape silhouette on the square canvas. A typical 2-unit stroke uses an 18 x 14 centerline rectangle (20 x 16 painted)."
            good={
              <Preview>
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M4 7l8 6 8-6" />
              </Preview>
            }
            bad={
              <Preview>
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M4 5l8 9 8-9" />
              </Preview>
            }
            doText="Mail: 18 x 14 centerline keyline, 2-unit horizontal and 4-unit vertical painted margins."
            dontText="Force a naturally wide symbol into a square, making it unnecessarily tall."
          />
          <Pair
            title="10 / Vertical keyline"
            rule="For a portrait subject such as a document, center the tall silhouette. A typical 14 x 18 centerline rectangle becomes 16 x 20 painted."
            good={
              <Preview>
                <rect x="5" y="3" width="14" height="18" rx="2" />
                <path d="M9 8h6M9 12h6M9 16h4" />
              </Preview>
            }
            bad={
              <Preview>
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M7 8h10M7 12h10M7 16h6" />
              </Preview>
            }
            doText="Document: 14 x 18 centerline keyline, 4-unit horizontal and 2-unit vertical painted margins."
            dontText="Broaden a portrait symbol just to fill the entire safe area."
          />
          <Pair
            title="11 / Stroke alignment"
            rule="Keep strokes centered on the authored path. At the 24-unit master size, orthogonal 2-unit stroke centerlines normally land on whole-number coordinates."
            good={
              <Preview>
                <path d="M5 5v14h14" />
              </Preview>
            }
            bad={
              <Preview>
                <path d="M5.4 5.4v14h14" />
              </Preview>
            }
            doText="Snap horizontal and vertical geometry to whole units; both painted edges align."
            dontText="Leave arbitrary fractional offsets which produce blurry edges at master size."
          />
          <Pair
            title="12 / Corner geometry"
            rule="In the Rounded family, use 2-unit radii for main rectangular shapes and 1-unit radii for smaller details when space permits. Round joins are not a substitute for rounded geometry."
            good={
              <Preview>
                <rect x="4" y="4" width="16" height="16" rx="2" />
              </Preview>
            }
            bad={
              <Preview>
                <rect x="4" y="4" width="16" height="16" rx="6" />
              </Preview>
            }
            doText="Use the consistent 2-unit outer corner radius."
            dontText="Give unrelated shapes random or oversized radii."
          />
          <Pair
            title="13 / Interior spacing"
            rule="Leave at least 2 units of visible air between separate stroked parts, except intentional connections or intersections."
            good={
              <Preview>
                <path d="M5 6h14M5 10h14M5 14h10M5 18h14" />
              </Preview>
            }
            bad={
              <Preview>
                <path d="M5 6h14M5 8.5h14M5 11h10M5 13.5h14M5 16h14" />
              </Preview>
            }
            doText="With 2-unit strokes, a 4-unit centerline gap leaves 2 units of clear space."
            dontText="Pack strokes so tightly that they merge at small sizes."
          />
          <Pair
            title="14 / Optical weight"
            rule="Compare the icon with a simple circle and square at the same actual size. Aim for balanced perceived darkness, not merely identical bounding boxes."
            good={
              <Preview>
                {BOX}
                <path d="M8 12h8" />
              </Preview>
            }
            bad={
              <Preview>
                {BOX}
                <path d="M7 7h10M7 9.5h10M7 12h10M7 14.5h10M7 17h10" />
              </Preview>
            }
            doText="Remove secondary details until the symbol feels balanced in the family."
            dontText="Fill the interior with dense details to make it look more realistic."
          />
          <Pair
            title="15 / Perspective"
            rule="System icons use a direct, flat view; preserve geometry and an intuitive reading direction."
            good={
              <Preview>
                <rect x="4" y="6" width="16" height="12" rx="2" />
                <path d="M8 12h8" />
              </Preview>
            }
            bad={
              <Preview>
                <path d="m4 8 11-4 5 5v10L9 22l-5-5ZM4 8l5 5 11-4M9 13v9" />
              </Preview>
            }
            doText="Use a front-facing two-dimensional symbol."
            dontText="Introduce perspective, shadows or decorative depth."
          />
        </div>
      </section>

      <section aria-labelledby="icon-style-families">
        <h3 id="icon-style-families" className={styles.sectionTitle}>
          Style families
        </h3>
        <p className={styles.muted}>
          All three families use the same 24 x 24 coordinate system, safe area, semantic names, and
          optical keylines. Draw each variant on purpose rather than applying an automatic style
          conversion. Outline is the initial implementation priority.
        </p>
        <div className={styles.familyGrid}>
          <article className={styles.familyCard}>
            <div className={styles.stage}>
              <Preview>
                {CIRCLE}
                <path d="m8 12 3 3 5-6" />
              </Preview>
            </div>
            <h4>Outline</h4>
            <ul>
              <li>Open contours and a 2-unit centered master stroke.</li>
              <li>Round caps and joins, consistent radii and clear interior gaps.</li>
              <li>Allow a validated strokeWidth override at use time.</li>
            </ul>
          </article>
          <article className={styles.familyCard}>
            <div className={styles.stage}>
              <Preview fill="currentColor" stroke="none">
                <path
                  fillRule="evenodd"
                  d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM7.3 11.3Q8 10.6 8.7 11.3L11 13.6 15.3 8.7Q16 8 16.8 8.7Q17.5 9.4 16.8 10.1L11.8 15.8Q11.1 16.6 10.3 15.8L7.3 12.8Q6.6 12.1 7.3 11.3Z"
                />
              </Preview>
            </div>
            <h4>Filled</h4>
            <ul>
              <li>
                Draw rounded solid silhouettes with currentColor and no outline stroke. Match the
                geometry of the outline family.
              </li>
              <li>
                Use rounded transparent cutouts for necessary details; preserve the same
                recognizable rounded silhouette.
              </li>
              <li>Adjust optical weight and gaps independently; strokeWidth is not applicable.</li>
            </ul>
          </article>
          <article className={styles.familyCard}>
            <div className={styles.stage}>
              <Preview>
                <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity={0.16} />
                <path d="m8 12 3 3 5-6" />
              </Preview>
            </div>
            <h4>Duotone</h4>
            <ul>
              <li>
                Two intentional layers: a primary semantic silhouette and a secondary supporting
                area.
              </li>
              <li>
                Use one base color for both layers: 100% contour/detail and 16% supporting fill.
              </li>
              <li>
                Never hardcode colors or accept unrelated secondary colors; strokeWidth affects
                stroked paths only.
              </li>
            </ul>
          </article>
        </div>
        <div className={styles.rulesGrid}>
          <Pair
            title="Filled / Negative space"
            rule="A filled icon must remain identifiable without painting fake background-colored details."
            good={
              <Preview fill="currentColor" stroke="none">
                <path
                  fillRule="evenodd"
                  d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM7.3 11.3Q8 10.6 8.7 11.3L11 13.6 15.3 8.7Q16 8 16.8 8.7Q17.5 9.4 16.8 10.1L11.8 15.8Q11.1 16.6 10.3 15.8L7.3 12.8Q6.6 12.1 7.3 11.3Z"
                />
              </Preview>
            }
            bad={
              <Preview stroke="none" fill="currentColor">
                <circle cx="12" cy="12" r="10" />
                <path stroke="white" fill="none" strokeWidth="2" d="m8 12 3 3 5-6" />
              </Preview>
            }
            doText="Use a true transparent cutout that reveals any surrounding background."
            dontText="Paint the internal mark white; it breaks on dark or custom backgrounds."
          />
          <Pair
            title="Filled / Optical weight"
            rule="A solid symbol needs generous recognizable negative space, without excessive mass."
            good={
              <Preview fill="currentColor" stroke="none">
                <path
                  fillRule="evenodd"
                  d="M5 3H19Q21 3 21 5V19Q21 21 19 21H5Q3 21 3 19V5Q3 3 5 3ZM8 7H16Q17 7 17 8V9Q17 10 16 10H8Q7 10 7 9V8Q7 7 8 7ZM8 13H13Q14 13 14 14V16Q14 17 13 17H8Q7 17 7 16V14Q7 13 8 13Z"
                />
              </Preview>
            }
            bad={
              <Preview fill="currentColor" stroke="none">
                <rect x="2" y="2" width="20" height="20" rx="2" />
                <rect x="7" y="7" width="10" height="1" fill="var(--kx-bg)" />
                <rect x="7" y="10" width="10" height="1" fill="var(--kx-bg)" />
                <rect x="7" y="13" width="10" height="1" fill="var(--kx-bg)" />
              </Preview>
            }
            doText="Keep spacious, deliberate counters so the document is readable at small sizes."
            dontText="Use a full heavy block with tiny painted details."
          />
          <Pair
            title="Filled / Rounded corners"
            rule="Within the Rounded family, Filled removes the outline stroke, not the family geometry. Keep the matching outline silhouette's rounded outer corners and rounded negative-space details wherever legibility allows."
            good={
              <Preview stroke="none" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M5 3H19Q21 3 21 5V19Q21 21 19 21H5Q3 21 3 19V5Q3 3 5 3ZM8 7H16Q17 7 17 8V9Q17 10 16 10H8Q7 10 7 9V8Q7 7 8 7ZM8 13H13Q14 13 14 14V16Q14 17 13 17H8Q7 17 7 16V14Q7 13 8 13Z"
                />
              </Preview>
            }
            bad={
              <Preview stroke="none" fill="currentColor">
                <path fillRule="evenodd" d="M3 3H21V21H3ZM7 7H17V10H7ZM7 13H14V17H7Z" />
              </Preview>
            }
            doText="Keep the 2-unit rounded outer silhouette and 1-unit rounded cutout corners."
            dontText="Switch to radius zero within the Rounded family; use an independently authored Sharp export instead."
          />

          <Pair
            title="Duotone / Layer hierarchy"
            rule="The main contour and detail use full-strength color. The supporting fill uses the same color at 16% opacity; the stroke remains fully opaque."
            good={
              <Preview stroke="var(--kx-primary)">
                <rect
                  x="3"
                  y="5"
                  width="18"
                  height="14"
                  rx="2"
                  fill="var(--kx-primary)"
                  fillOpacity={0.16}
                />
                <path d="M4 7l8 6 8-6" />
              </Preview>
            }
            bad={
              <Preview stroke="var(--kx-primary)">
                <rect x="3" y="5" width="18" height="14" rx="2" fill="var(--kx-primary)" />
                <path d="M4 7l8 6 8-6" />
              </Preview>
            }
            doText="Primary color: full-strength border and mail fold, subtle fill from the same primary color."
            dontText="Use the full-strength fill and lose the foreground detail."
          />
          <Pair
            title="Duotone / Same-color tint"
            rule="A single color controls the whole icon. Use the exact same color for the foreground and the subtle fill; never expose an unrelated secondary color."
            good={
              <Preview stroke="var(--kx-danger)">
                <circle cx="12" cy="12" r="9" fill="var(--kx-danger)" fillOpacity={0.16} />
                <path d="m8 12 3 3 5-6" />
              </Preview>
            }
            bad={
              <Preview>
                <circle cx="12" cy="12" r="9" fill="var(--kx-primary)" fillOpacity={0.16} />
                <path d="m8 12 3 3 5-6" />
              </Preview>
            }
            doText="Danger color: red border and red check, with a light red tint inside."
            dontText="Use a neutral outline and a different colored fill."
          />
          <Pair
            title="Duotone / Avoid opacity overlap"
            rule="A supporting region is painted once at 16% fill opacity. Overlapping translucent fills create dark patches and break the standardized tint."
            good={
              <Preview>
                <rect
                  x="4"
                  y="4"
                  width="16"
                  height="16"
                  rx="2"
                  fill="currentColor"
                  fillOpacity={0.16}
                />
                <path d="M8 12h8" />
              </Preview>
            }
            bad={
              <Preview>
                <rect
                  x="4"
                  y="4"
                  width="16"
                  height="16"
                  rx="2"
                  fill="currentColor"
                  fillOpacity={0.16}
                />
                <rect
                  x="8"
                  y="7"
                  width="9"
                  height="10"
                  rx="1"
                  fill="currentColor"
                  fillOpacity={0.16}
                  stroke="none"
                />
                <path d="M8 12h8" />
              </Preview>
            }
            doText="Union adjacent supporting geometry so every region has the same 16% opacity."
            dontText="Layer partially transparent shapes over each other; the overlapping region appears darker."
          />
        </div>
        <div className={styles.sourceExample} data-duotone-colors>
          <h4>Same-color Duotone in the active theme</h4>
          <div className={styles.familyGrid}>
            {(["primary", "danger", "success", "warning", "info"] as const).map((color) => {
              const token = "var(--kx-" + color + ")";
              return (
                <div key={color} className={styles.familyCard}>
                  <div className={styles.stage} style={{ color: token }}>
                    <Preview>
                      <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity={0.16} />
                      <path d="m8 12 3 3 5-6" />
                    </Preview>
                  </div>
                  <h4>{color}</h4>
                  <p className={styles.muted}>Stroke: 100%; fill: 16% of the same color</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className={styles.sourceExample}>
          <h4>Planned style and color API</h4>
          <pre>
            <code>
              {
                '<CircleCheck size={24} />\n<CircleCheckFilled size={24} />\n<CircleCheckDuotone color="var(--kx-primary)" />'
              }
            </code>
          </pre>
          <p className={styles.muted}>
            These API examples are planned, not yet available. The consumer supplies one color.
            Duotone uses the same exact base color for stroke and translucent fill, never a second
            color. The standard 16% fill adapts to the surrounding background; keep the
            full-strength foreground readable.
          </p>
        </div>
      </section>
      <section aria-labelledby="icon-named-exports">
        <h3 id="icon-named-exports" className={styles.sectionTitle}>
          Rounded, Sharp and named exports
        </h3>
        <p className={styles.muted}>
          Two geometry families and three paint styles create up to six independently authored
          variants for a single concept. Rounded Outline is the default. Neither Rounded nor Outline
          appears in a public export name; append Filled or Duotone before Sharp when required.
          Geometry and paint style are selected by the imported component, not by shape or variant
          props.
        </p>
        <div className={styles.practices}>
          <article>
            <h4>Rounded geometry (default)</h4>
            <p>
              Use rounded outer and negative-space corners, 2-unit centered strokes with round caps
              and joins for Outline and Duotone, and corresponding solid silhouettes for Filled.
            </p>
          </article>
          <article>
            <h4>Sharp geometry</h4>
            <p>
              Use square architectural corners and deliberately authored sharp silhouettes. For
              stroked icons, use butt caps and miter joins where appropriate, checking painted
              bounds and sharp junctions. Keep natural curves for circles and other inherently
              curved subjects. Do not simply set SVG radius to zero on an unrelated rounded path.
            </p>
          </article>
        </div>
        <div className={styles.namingTable}>
          <table aria-label="Icon naming conventions">
            <thead>
              <tr>
                <th scope="col">Export</th>
                <th scope="col">Paint style</th>
                <th scope="col">Geometry</th>
                <th scope="col">Source filename</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Tick", "Outline", "Rounded", "tick.svg"],
                ["TickSharp", "Outline", "Sharp", "tick-sharp.svg"],
                ["TickFilled", "Filled", "Rounded", "tick-filled.svg"],
                ["TickFilledSharp", "Filled", "Sharp", "tick-filled-sharp.svg"],
                ["TickDuotone", "Duotone", "Rounded", "tick-duotone.svg"],
                ["TickDuotoneSharp", "Duotone", "Sharp", "tick-duotone-sharp.svg"],
              ].map(([name, paint, geometry, file]) => (
                <tr key={name}>
                  <td>
                    <code>{name}</code>
                  </td>
                  <td>{paint}</td>
                  <td>{geometry}</td>
                  <td>
                    <code>{file}</code>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.muted}>
          For an actual concept with a square silhouette, the corresponding six visual variants look
          like this. These are illustrative guidelines, not exported icons yet.
        </p>
        <div className={styles.familyGrid} data-named-variant-examples>
          {[
            { name: "SquareCheck", rounded: true, paint: "outline" },
            { name: "SquareCheckSharp", rounded: false, paint: "outline" },
            { name: "SquareCheckFilled", rounded: true, paint: "filled" },
            { name: "SquareCheckFilledSharp", rounded: false, paint: "filled" },
            { name: "SquareCheckDuotone", rounded: true, paint: "duotone" },
            { name: "SquareCheckDuotoneSharp", rounded: false, paint: "duotone" },
          ].map(({ name, rounded, paint }) => (
            <article key={name} className={styles.familyCard}>
              <div className={styles.stage}>
                {paint === "filled" ? (
                  <Preview fill="currentColor" stroke="none">
                    <path
                      fillRule="evenodd"
                      d={
                        rounded
                          ? "M5 3H19Q21 3 21 5V19Q21 21 19 21H5Q3 21 3 19V5Q3 3 5 3ZM7.3 11.3Q8 10.6 8.7 11.3L11 13.6 15.3 8.7Q16 8 16.8 8.7Q17.5 9.4 16.8 10.1L11.8 15.8Q11.1 16.6 10.3 15.8L7.3 12.8Q6.6 12.1 7.3 11.3Z"
                          : "M3 3H21V21H3ZM7 11l-1.414 1.414L11 17.828l7.414-8.414L17 8l-6 6.8Z"
                      }
                    />
                  </Preview>
                ) : (
                  <Preview
                    strokeLinecap={rounded ? "round" : "butt"}
                    strokeLinejoin={rounded ? "round" : "miter"}
                  >
                    <rect
                      x="4"
                      y="4"
                      width="16"
                      height="16"
                      rx={rounded ? 2 : 0}
                      fill={paint === "duotone" ? "currentColor" : "none"}
                      fillOpacity={paint === "duotone" ? 0.16 : 1}
                    />
                    <path d="m8 12 3 3 5-6" />
                  </Preview>
                )}
              </div>
              <h4>
                <code>{name}</code>
              </h4>
              <p className={styles.muted}>
                {rounded ? "Rounded" : "Sharp"} / {paint}
              </p>
            </article>
          ))}
        </div>
        <div className={styles.sourceExample}>
          <h4>Planned usage</h4>
          <pre>
            <code>
              {
                'import { Tick, TickSharp, TickFilled, TickDuotoneSharp } from "@kreattix/icons";\n\n<Tick size={24} />            // Rounded outline\n<TickSharp size={20} />       // Sharp outline\n<TickFilled color="red" />    // Rounded filled\n<TickDuotoneSharp size={32} /> // Sharp duotone'
              }
            </code>
          </pre>
          <p className={styles.muted}>
            Use a common internal SVG renderer and separate named modules for each supported
            geometry/style. This lets consumers import only the authored icon they need. Do not
            create default-name aliases such as TickOutline or TickRounded, and do not expose
            variant or shape props. Mark unavailable combinations in the catalog rather than
            silently substituting a different style.
          </p>
        </div>
      </section>

      <section aria-labelledby="icon-prop-contract">
        <h3 id="icon-prop-contract" className={styles.sectionTitle}>
          Public Icon component contract
        </h3>
        <p className={styles.muted}>
          Planned TypeScript API for each named export. Geometry and style are determined by the
          name; the shared renderer handles safe, consistent presentation and accessibility.
        </p>
        <div className={styles.namingTable}>
          <table aria-label="Icon props contract">
            <thead>
              <tr>
                {["Prop", "Type", "Default", "Behavior"].map((label) => (
                  <th key={label} scope="col">
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                [
                  "size",
                  "number | string",
                  "24",
                  "Positive CSS size; a number is CSS px. e.g. 20 or 1em. Sets both dimensions; never distorts viewBox.",
                ],
                [
                  "color",
                  "CSS color",
                  "currentColor",
                  "Inherit parent computed text color unless explicitly set. Standard CSS color styling can intentionally override it.",
                ],
                [
                  "strokeWidth",
                  "number (1-3)",
                  "2",
                  "Outline and stroked Duotone only. Filled does not expose this prop. CSS size scales the master stroke; invalid widths fall back to 2 with a development warning.",
                ],
                [
                  "title / aria-label / aria-labelledby",
                  "string",
                  "Unset",
                  "Named informative SVG gets role img and an accessible name. A title uses a unique SSR-safe ID. Explicit aria-labelledby takes priority over aria-label, then title.",
                ],
                [
                  "aria-hidden",
                  "boolean",
                  "true when unnamed",
                  "Decorative icons are hidden to assistive technologies; informative icons are named and non-focusable.",
                ],
                [
                  "className / style",
                  "string / CSSProperties",
                  "Unset",
                  "Apply native CSS and layout; CSS can intentionally style color. Preserve square proportions; do not edit source geometry.",
                ],
                ["ref", "Ref<SVGSVGElement>", "Unset", "Forward to the native SVG element."],
                [
                  "native SVG attrs",
                  "Safe subset",
                  "Unset",
                  "Allow data/ARIA attributes and non-geometry presentation props. Reserve viewBox, children, width/height, fill/opacity and stroke geometry for the renderer. No arbitrary inner HTML.",
                ],
              ].map(([prop, type, def, behavior]) => (
                <tr key={prop}>
                  <td>
                    <code>{prop}</code>
                  </td>
                  <td>{type}</td>
                  <td>{def}</td>
                  <td>{behavior}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={styles.sourceExample}>
          <h4>Usage examples</h4>
          <pre>
            <code>
              {
                'import { Tick, TickFilled, TickDuotoneSharp } from "@kreattix/icons";\n\n<Tick />                       // 24px, inherited color, 2-unit stroke\n<Tick size="1em" />             // follow surrounding text size\n<Tick color="tomato" strokeWidth={1.5} />\n<TickFilled size={20} />        // no strokeWidth\n<TickDuotoneSharp color="var(--kx-primary)" />\n// No runtime variant, shape or secondaryColor props.'
              }
            </code>
          </pre>
        </div>
      </section>

      <section aria-labelledby="icon-stroke-customization">
        <h3 id="icon-stroke-customization" className={styles.sectionTitle}>
          Stroke width customization
        </h3>
        <p className={styles.muted}>
          The canonical design master is always 2 units, but the planned strokeWidth prop allows a
          different visual weight for a specific UI. This is a render-time override for Outline and
          stroked Duotone only; Filled has no strokeWidth. Use numeric widths between 1 and 3,
          including fractional steps. Verify every supported weight and small size; do not crop the
          artwork or lose recognition. The safe-area rule applies to the canonical 2-unit master;
          thicker overrides may use the padding but must stay inside the 24-unit canvas.
        </p>
        <div className={styles.sizeRow} data-stroke-width-example>
          {[1, 1.5, 2, 2.5, 3].map((width) => (
            <div key={width}>
              <Preview grid={false} width={48} strokeWidth={width}>
                {CIRCLE}
                <path d="m8 12 3 3 5-6" />
              </Preview>
              <span>
                {width}
                {width === 2 ? " (default)" : ""}
              </span>
            </div>
          ))}
        </div>
        <div className={styles.sourceExample}>
          <pre>
            <code>
              {
                "<CircleCheck size={24} strokeWidth={1.5} />\n<CircleCheck size={32} strokeWidth={3} />"
              }
            </code>
          </pre>
          <p className={styles.muted}>
            Stroke scales with the SVG viewBox by default. Do not change canonical source paths to
            satisfy an individual override. Invalid or non-finite widths fall back to the default 2
            with a development warning.
          </p>
        </div>
      </section>

      <section aria-labelledby="icon-sizes">
        <h3 id="icon-sizes" className={styles.sectionTitle}>
          Real-size checks
        </h3>
        <div className={styles.sizeRow}>
          {[16, 20, 24, 32].map((size) => (
            <div key={size}>
              <Preview grid={false} width={size}>
                {SEARCH}
              </Preview>
              <span>{size}px</span>
            </div>
          ))}
        </div>
        <p className={styles.muted}>
          Inspect actual rendered size, not only enlarged drawings. Check that counters and gaps
          remain distinguishable.
        </p>
      </section>
      <section aria-labelledby="icon-implementation-rules">
        <h3 id="icon-implementation-rules" className={styles.sectionTitle}>
          Implementation Do's and Don'ts
        </h3>
        <div className={styles.practices}>
          {PRACTICES.map(({ title, good, bad }) => (
            <article key={title}>
              <h4>{title}</h4>
              <div>
                <p>
                  <strong>DO</strong> {good}
                </p>
                <p>
                  <strong>DON'T</strong> {bad}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section aria-labelledby="icon-accessibility-contract">
        <h3 id="icon-accessibility-contract" className={styles.sectionTitle}>
          Accessibility, RTL and real control usage
        </h3>
        <div className={styles.practices}>
          <article>
            <h4>Decorative versus informative</h4>
            <p>
              Decorative means aria-hidden=true and focusable=false, such as an icon next to visible
              text. Informative standalone icons require an accessible name, role=img, and no
              keyboard focus. The renderer must generate collision-free title IDs when multiple
              copies render, including SSR.
            </p>
          </article>
          <article>
            <h4>Interactive controls</h4>
            <p>
              The parent button or link owns focus, keyboard behavior and the accessible name. Do
              not attach keyboard interaction to the bare SVG. Aim for at least a 44px touch target
              on touch controls, not a 44px icon.
            </p>
          </article>
          <article>
            <h4>Semantic contrast</h4>
            <p>
              Ensure the essential foreground has a readable contrast against its actual background;
              a meaningful non-text graphic targets at least 3:1. The decorative Duotone tint is
              never the sole carrier of information. An Alert can pair the icon with a status title.
            </p>
          </article>
          <article>
            <h4>RTL direction</h4>
            <p>
              Record physical or logical direction in metadata. ArrowLeft and ArrowRight remain
              physical. A logical back/forward control resolves the correct icon from its writing
              direction; do not mirror clocks, checkmarks or numbers indiscriminately.
            </p>
          </article>
        </div>
        <div className={styles.familyGrid} data-rtl-guides>
          {[
            ["Physical ArrowLeft (LTR)", false],
            ["Physical ArrowLeft (RTL)", false],
            ["Logical back (LTR)", false],
            ["Logical back (RTL)", true],
          ].map(([label, reverse]) => (
            <article key={String(label)} className={styles.familyCard}>
              <div className={styles.stage}>
                <Preview grid={false}>
                  {reverse ? <path d="M4 12h16m-6-6 6 6-6 6" /> : <path d="M20 12H4m6-6-6 6 6 6" />}
                </Preview>
              </div>
              <h4>{label}</h4>
            </article>
          ))}
        </div>
        <div className={styles.sourceExample}>
          <h4>Correct accessible usage</h4>
          <pre>
            <code>
              {
                '<button type="button" aria-label="Close dialog">\n  <Close />\n</button>\n<button type="button">\n  <Tick /> Confirm\n</button>\n<CircleInfo aria-label="Information" />\nconst BackIcon = direction === "rtl" ? ArrowRight : ArrowLeft;'
              }
            </code>
          </pre>
          <p className={styles.muted}>
            Examples use the planned named exports. Buttons supply their own accessible names; the
            SVG remains decorative by default.
          </p>
        </div>
      </section>

      <section aria-labelledby="icon-authoring">
        <h3 id="icon-authoring" className={styles.sectionTitle}>
          Authoring and acceptance workflow
        </h3>
        <div className={styles.practices}>
          {[
            [
              "1. Choose the concept",
              "Confirm a new semantic icon is needed before drawing; reuse established internal shapes. Name the action or object and record search aliases.",
            ],
            [
              "2. Construct the master",
              "Use the 24-unit frame, appropriate keyline and consistent corners. Outline masters use a centered 2-unit stroke; Filled and Duotone follow their own style rules. Check both the complete painted bounds and the empty space.",
            ],
            [
              "3. Export clean SVG",
              "Use only essential path, rect, circle, ellipse, line, polyline or polygon geometry. Strip editor metadata, unnecessary groups, inline styles, IDs, external resources and unsafe elements. Keep a square viewBox.",
            ],
            [
              "4. Check practical behavior",
              "Verify legibility at 16, 20, 24 and 32 CSS pixels, both themes, neighboring text, RTL direction and real controls. Icon-only controls need a named, keyboard-accessible button; prefer a 44px or larger touch target where possible.",
            ],
            [
              "5. Review and register",
              "Compare with approved reference icons for visual weight; confirm unique meaning and naming, original geometry, consistent stroke, no clipped paths and no redundant shapes. Add the icon to the reference catalog and test its public rendering contract.",
            ],
          ].map(([title, text]) => (
            <article key={title}>
              <h4>{title}</h4>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <div className={styles.sourceExample}>
          <h4>Canonical Outline SVG structure</h4>
          <pre>
            <code>
              {
                '<svg viewBox="0 0 24 24" width="24" height="24"\n  fill="none" stroke="currentColor" stroke-width="2"\n  stroke-linecap="round" stroke-linejoin="round"\n  aria-hidden="true" focusable="false">\n  <!-- Original icon geometry -->\n</svg>'
              }
            </code>
          </pre>
          <p className={styles.muted}>
            The exported React wrapper may set size and accessible labels. The source geometry
            remains independent of themes and component states.
          </p>
        </div>
        <div className={styles.sourceExample}>
          <h4>Source, renderer and generated exports</h4>
          <pre>
            <code>
              {
                "packages/icons/\n  svg/                          # original, canonical geometry\n    tick.svg\n    tick-sharp.svg\n    tick-filled.svg\n    tick-filled-sharp.svg\n    tick-duotone.svg\n    tick-duotone-sharp.svg\n  catalog.json                 # one record for each concept\n  src/internal/IconBase.tsx     # size, color, ref, safe ARIA\n  src/generated/               # one module per available export\n  src/index.ts                 # generated named exports\n  scripts/                     # validate and generate\n  tests/                       # geometry, contract and visual fixtures"
              }
            </code>
          </pre>
          <p className={styles.muted}>
            Each SVG is uniquely authored and reviewed. Generated modules reuse the internal
            renderer with an independently imported geometry; no runtime style selector or all-icon
            registry in the main entry point. Emit a separate optional catalog entry if search
            metadata is needed. Ship ESM named exports and verify a consumer bundle importing one
            icon does not include unrelated geometry.
          </p>
          <p className={styles.muted}>
            Keep source precision at up to two decimal places when possible without distorting
            curves. Optimize deterministically and review rendered diffs: strip editor metadata,
            external links/resources, scripts, foreignObject, image, event attributes, arbitrary
            transforms, filter/gradient/mask and ID-dependent shapes. Prefer transparent evenodd
            cutouts; allow only reviewed native vector elements and geometry attributes. Do not use
            background-colored paths.
          </p>
        </div>

        <div className={styles.references}>
          <h4>Design references</h4>
          <p className={styles.muted}>
            Referenced for general design principles only; no third-party icon artwork is used on
            this page.
          </p>
          <ul>
            <li>
              <a href="https://m2.material.io/design/iconography/system-icons.html">
                Material Design — system icon geometry
              </a>
            </li>
            <li>
              <a href="https://ant.design/docs/spec/icon/">
                Ant Design — icon consistency and application
              </a>
            </li>
            <li>
              <a href="https://lucide.dev/contribute/icons/design-principles">
                Lucide — outline construction principles
              </a>
            </li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="icon-catalog">
        <h3 id="icon-catalog" className={styles.sectionTitle}>
          Catalog, naming and lifecycle
        </h3>
        <p className={styles.muted}>
          A scalable library needs one canonical icon record per concept, even when several styles
          are available. Categories help discovery rather than defining separate implementations.
        </p>
        <div className={styles.catalogGrid}>
          {[
            ["Core / UI", "Common actions, navigation and status used by the UI kit"],
            ["Actions", "Add, remove, confirm, close, duplicate"],
            ["Navigation", "Arrows, chevrons, menus, pagination"],
            ["Status & feedback", "Success, error, warning, info, progress"],
            ["Forms & inputs", "Search, visibility, calendar, selection"],
            ["Files & folders", "Documents, folders, upload, download"],
            ["Communication", "Mail, messages, notifications"],
            ["People & accounts", "Users, profiles, teams"],
            ["Layout & UI", "Panels, grid, list, alignment"],
            ["Devices & connectivity", "Desktop, mobile, network"],
            ["Media", "Audio, video, image, playback"],
            ["Editing & formatting", "Edit, copy, selection, typography"],
            ["Commerce & finance", "Cart, payment, currency"],
            ["Charts & data", "Graph, report, filters"],
            ["Security", "Lock, shield, permissions"],
            ["Maps & travel", "Location, compass, route"],
            ["Time & calendar", "Clock, date, history"],
            ["Settings & utilities", "Tools, configure, refresh"],
          ].map(([name, desc]) => (
            <article key={name}>
              <h4>{name}</h4>
              <p className={styles.muted}>{desc}</p>
            </article>
          ))}
        </div>
        <div className={styles.practices}>
          {[
            [
              "Names and filenames",
              "Use descriptive kebab-case source filenames and PascalCase exports. Omit default Outline and Rounded; append Filled or Duotone before Sharp. Keep each independently authored export under one concept; search aliases are metadata, not duplicate SVGs.",
            ],
            [
              "Catalog metadata",
              "Store a stable identifier, display name, primary category, tags/search aliases, supported styles, directional/RTL flag, and design status. Track revision and deprecation when a published icon changes.",
            ],
            [
              "Variant parity",
              "Keep the icon meaning, orientation and perceived footprint consistent across Outline, Filled and Duotone. Explicitly mark a variant unavailable instead of auto-converting its geometry or silently substituting another meaning.",
            ],
            [
              "Public package",
              "Plan a separate @kreattix/icons package with typed named exports, small tree-shakeable modules, shared SVG renderer, no external icon runtime dependency, and a documented size/color/stroke contract with separate named styles.",
            ],
            [
              "Quality gates",
              "When the package is implemented, validate SVG viewBox, geometry bounds, single-color Duotone and allowed attributes; check unique names, public exports, TypeScript/ref behavior, SSR, tree-shaking, keyboard usage, both themes, and real-size visual fixtures.",
            ],
            [
              "Change policy",
              "Review new icons for recognition, originality and alignment before export. Prefer additive changes; avoid renaming, altering semantics or removing published icons without a documented migration/deprecation process.",
            ],
          ].map(([title, text]) => (
            <article key={title}>
              <h4>{title}</h4>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <div className={styles.sourceExample}>
          <h4>Catalog record example</h4>
          <pre>
            <code>
              {JSON.stringify(
                {
                  id: "tick",
                  name: "Tick",
                  category: "actions",
                  tags: ["check", "confirm", "done"],
                  core: true,
                  rtl: "never",
                  status: "draft",
                  designSpec: "1.0-rc.1",
                  variants: [
                    {
                      export: "Tick",
                      style: "outline",
                      shape: "rounded",
                      source: "tick.svg",
                      status: "planned",
                    },
                    {
                      export: "TickSharp",
                      style: "outline",
                      shape: "sharp",
                      source: "tick-sharp.svg",
                      status: "planned",
                    },
                    {
                      export: "TickFilled",
                      style: "filled",
                      shape: "rounded",
                      source: "tick-filled.svg",
                      status: "planned",
                    },
                    {
                      export: "TickFilledSharp",
                      style: "filled",
                      shape: "sharp",
                      source: "tick-filled-sharp.svg",
                      status: "planned",
                    },
                    {
                      export: "TickDuotone",
                      style: "duotone",
                      shape: "rounded",
                      source: "tick-duotone.svg",
                      status: "planned",
                    },
                    {
                      export: "TickDuotoneSharp",
                      style: "duotone",
                      shape: "sharp",
                      source: "tick-duotone-sharp.svg",
                      status: "planned",
                    },
                  ],
                },
                null,
                2,
              )}
            </code>
          </pre>
          <p className={styles.muted}>
            The record is illustrative, not a shipped icon. Use stable concept IDs and unique
            export/source names. Record unavailable combinations explicitly, author/source
            provenance and introduced/deprecated versions when published. Generate the public
            exports, docs index and validation inventory from the same catalog; aliases are search
            metadata, not extra geometry or public exports.
          </p>
        </div>
      </section>

      <section aria-labelledby="icon-quality-gates">
        <h3 id="icon-quality-gates" className={styles.sectionTitle}>
          Quality gates and pilot freeze
        </h3>
        <p className={styles.muted}>
          These gates are the future icon package's acceptance contract, not tests already
          implemented or passed. Automated checks prevent routine drift; visual judgment catches
          issues that numeric rules cannot.
        </p>
        <div className={styles.namingTable}>
          <table aria-label="Icon quality gates">
            <thead>
              <tr>
                <th scope="col">Gate</th>
                <th scope="col">Acceptance example</th>
                <th scope="col">Reject when</th>
              </tr>
            </thead>
            <tbody>
              {[
                [
                  "SVG geometry",
                  "viewBox 0 0 24 24, measured painted bounds inside x/y 2-22 at master size, all widths inside canvas.",
                  "Wrong dimensions, clipped strokes or accidental overlaps.",
                ],
                [
                  "Style rules",
                  "Outline centered stroke 2; Rounded/Sharp consistent; Filled transparent cutouts; Duotone exact same color and fillOpacity 0.16, strokeOpacity 1.",
                  "Hardcoded colors, mismatched shape or extra translucent overlaps.",
                ],
                [
                  "Names and metadata",
                  "Catalog-to-file/export one-to-one; name grammar valid; duplicate geometry flagged for review.",
                  "Missing source, duplicate names, silent fallback or stale catalog.",
                ],
                [
                  "Visual regression",
                  "Contact sheet at 16, 20, 24, 32px, light/dark, widths 1/1.5/2/2.5/3 for stroked variants. Compare six siblings and reference icons.",
                  "Unreviewed visual drift, closed counters, inconsistent weight or clipping.",
                ],
                [
                  "Accessibility and RTL",
                  "Named SVG, decorative SVG, labelled icon-only control, logical direction in both LTR/RTL and readable foreground.",
                  "Extra tab stop, missing accessible name, wrong physical direction or insufficient contrast.",
                ],
                [
                  "Package contract",
                  "TypeScript props/ref, SSR with stable title IDs, named exports, bundle fixture for one icon and no unused icon code.",
                  "Broken types, hydration mismatch, inaccessible defaults or all-icon bundle.",
                ],
              ].map(([gate, example, reject]) => (
                <tr key={gate}>
                  <th scope="row">{gate}</th>
                  <td>{example}</td>
                  <td>{reject}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={styles.practices}>
          <article>
            <h4>Specification version: 1.0 candidate</h4>
            <p>
              Freeze the named APIs, master geometry, style and automation contract after reviewing
              a representative pilot. Changes to the baseline require a documented decision,
              regression review, and migration plan. Add new icons without changing previously
              approved masters.
            </p>
          </article>
          <article>
            <h4>Proposed 12-concept pilot</h4>
            <p>
              Tick, CircleCheck, CircleX, TriangleAlert, CircleInfo, Close, ChevronDown,
              ChevronRight, ArrowLeft, Search, Mail and Document. These cover line work, circles,
              diagonals, wide and tall shapes, semantic statuses and RTL. Review representative
              Rounded/Sharp and all meaningful paint styles before expanding toward the 24-concept
              core set.
            </p>
          </article>
          <article>
            <h4>Release gate</h4>
            <p>
              First approve the spec, then create the initial icon modules and validator. Review a
              pilot contact sheet alongside the actual controls in the UI Kit. Only after the agreed
              checks pass should the design baseline be marked 1.0 and the library grow in batches.
            </p>
          </article>
        </div>
      </section>

      <section className={styles.checklist} aria-labelledby="icon-checklist">
        <h3 id="icon-checklist" className={styles.sectionTitle}>
          Before accepting an icon
        </h3>
        <ul>
          {[
            "24 × 24 viewBox, painted bounds within the safe area",
            "Consistent style-specific geometry; Outline masters use a centered 2-unit stroke",
            "Whole-unit orthogonal alignment, controlled radii and sufficient internal gaps",
            "Optically centered, clear at 16/20/24/32px",
            "No hardcoded styling or third-party icon geometry",
            "Correct semantic name, accessibility and RTL behavior; no variant-specific meaning drift",
            "Verified light/dark, actual component usage, and consumer override",
          ].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className={styles.muted}>
          These are the foundation rules for the planned @kreattix/icons package; the examples on
          this page are illustrative, not exported icons.
        </p>
      </section>
    </main>
  );
}
