import { useState } from "react";
import {
  Box,
  Flex,
  Stack,
  ThemeProvider,
  useTheme,
  type BoxBg,
  type BoxBorderColor,
  type BoxBorderStyle,
  type BoxBorderWidth,
  type BoxColor,
  type BoxCursor,
  type BoxDisplay,
  type BoxRadius,
  type BoxPadding,
  type BoxShadow,
  type BoxSpace,
  type BoxTextAlign,
} from "@kreattix/react-ui";
import { ExampleCode } from "./components/ExampleCode";

const BGS: BoxBg[] = [
  "body",
  "surface",
  "surface-subtle",
  "primary",
  "primary-subtle",
  "transparent",
  "success",
  "success-subtle",
  "warning",
  "warning-subtle",
  "danger",
  "danger-subtle",
  "info",
  "info-subtle",
];
const COLORS: BoxColor[] = [
  "text",
  "muted",
  "primary",
  "success",
  "warning",
  "danger",
  "info",
  "inverse",
  "primary-text",
  "success-text",
  "warning-text",
  "danger-text",
  "info-text",
];
const RAW_STATUS_COLORS: readonly BoxColor[] = ["primary", "success", "warning", "danger", "info"];
const RADII: BoxRadius[] = ["none", "xs", "sm", "md", "lg", "xl", "2xl", "3xl", "full"];
const SHADOWS: BoxShadow[] = ["none", "sm", "md", "lg"];
const DISPLAYS: BoxDisplay[] = [
  "block",
  "inline",
  "inline-block",
  "flex",
  "inline-flex",
  "grid",
  "inline-grid",
  "none",
];
const BORDER_COLORS: BoxBorderColor[] = [
  "primary",
  "success",
  "warning",
  "danger",
  "info",
  "neutral",
  "transparent",
];
const BORDER_STYLES: BoxBorderStyle[] = ["solid", "dashed", "dotted", "none"];
const BORDER_WIDTHS = [
  ["thin", 1],
  ["medium", 2],
  ["thick", 4],
] as const;
const BORDER_SIDES = [
  ["border", "All sides"],
  ["borderTop", "Top (physical)"],
  ["borderRight", "Right (physical)"],
  ["borderBottom", "Bottom (physical)"],
  ["borderLeft", "Left (physical)"],
  ["borderStart", "Start (logical)"],
  ["borderEnd", "End (logical)"],
] as const;
const CURSORS: BoxCursor[] = ["default", "pointer", "text", "move", "grab", "not-allowed", "wait"];
const TEXT_ALIGNS: BoxTextAlign[] = ["start", "center", "end", "justify"];
const SPACES: BoxPadding[] = [0, 1, 2, 3, 4, 5, 6, 8, 10, 12];

const PADDING_DEMOS = [
  ["p", "All sides"],
  ["px", "Inline axis"],
  ["py", "Block axis"],
  ["pt", "Top"],
  ["pr", "Right (physical)"],
  ["pb", "Bottom"],
  ["pl", "Left (physical)"],
  ["ps", "Start (logical)"],
  ["pe", "End (logical)"],
] as const;

const MARGIN_DEMOS = [
  ["m", "All sides"],
  ["mx", "Inline axis"],
  ["my", "Block axis"],
  ["mt", "Top"],
  ["mr", "Right (physical)"],
  ["mb", "Bottom"],
  ["ml", "Left (physical)"],
  ["ms", "Start (logical)"],
  ["me", "End (logical)"],
] as const;

function SpacingGallery({ kind }: { kind: "padding" | "margin" }) {
  const demos = kind === "padding" ? PADDING_DEMOS : MARGIN_DEMOS;
  const code = demos.map(([prop]) => `<Box ${prop}={3}>Content</Box>`).join("\n");
  return (
    <Stack gap={3}>
      <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
        {kind === "padding" ? "Padding - 9 props" : "Margin - 9 props"}
      </h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: 12,
        }}
      >
        {demos.map(([prop, label]) => (
          <Box key={prop} border radius="md" p={3} data-spacing-prop={prop}>
            <Box as="code" color="text" display="block" style={{ fontSize: 13, fontWeight: 600 }}>
              {prop}={"{"}3{"}"}
            </Box>
            <Box as="span" color="muted" display="block" style={{ fontSize: 12 }} mb={2}>
              {label}
            </Box>
            {kind === "padding" ? (
              <Box {...{ [prop]: 3 }} bg="primary-subtle" border radius="xs">
                <Box bg="body" border radius="xs" p={2} textAlign="center" style={{ fontSize: 12 }}>
                  Content
                </Box>
              </Box>
            ) : (
              <Box bg="warning-subtle" border radius="xs" style={{ display: "flow-root" }}>
                <Box
                  {...{ [prop]: 3 }}
                  p={2}
                  bg="body"
                  border
                  radius="xs"
                  textAlign="center"
                  style={{ fontSize: 12 }}
                >
                  Content
                </Box>
              </Box>
            )}
          </Box>
        ))}
      </div>
      <ExampleCode code={code} />
    </Stack>
  );
}

const SIZE_PIXEL_TOKENS = [
  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000,
] as const;
const SIZE_NAMED_TOKENS = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;
const SIZE_DEMOS = [
  { key: "w", label: "w={100} h={6}", props: { w: 100, h: 6 } },
  { key: "h", label: "h={8}", props: { h: 8, w: "full" } },
  { key: "minW", label: "w={8} minW={100}", props: { w: 8, minW: 100, h: 6 } },
  { key: "maxW", label: "w={300} maxW={200}", props: { w: 300, maxW: 200, h: 6 } },
  { key: "minH", label: "h={4} minH={8}", props: { h: 4, minH: 8, w: "full" } },
  { key: "maxH", label: "h={100} maxH={8}", props: { h: 100, maxH: 8, w: "full" } },
] as const;
const OVERFLOW_VALUES = ["auto", "hidden", "scroll", "visible"] as const;

const appearanceGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))",
  gap: 12,
} as const;
const appearanceLabel = { fontSize: 13, fontWeight: 600 } as const;
const radiusLabels: Record<BoxRadius, string> = {
  none: "0px",
  xs: "4px",
  sm: "6px",
  md: "8px",
  lg: "12px",
  xl: "16px",
  "2xl": "24px",
  "3xl": "32px",
  full: "Fully rounded",
};

const controlStyle = {
  padding: "6px 8px",
  borderRadius: 6,
  border: "1px solid var(--kx-border)",
  background: "var(--kx-bg)",
} as const;

export function BoxPage() {
  const { theme, sizeUnit } = useTheme();
  const rootTokens =
    typeof document !== "undefined" ? getComputedStyle(document.documentElement) : undefined;
  const activeSizeUnit =
    sizeUnit ?? (Number.parseFloat(rootTokens?.getPropertyValue("--kx-size-unit") ?? "") || 8);
  const [asTag, setAsTag] = useState<"div" | "section" | "article" | "aside" | "span">("div");
  const [p, setP] = useState<BoxPadding | "">("");
  const [m, setM] = useState<BoxSpace | "">("");
  const [bg, setBg] = useState<BoxBg | "">("");
  const [color, setColor] = useState<BoxColor | "">("");
  const [radius, setRadius] = useState<BoxRadius | "">("");
  const [shadow, setShadow] = useState<BoxShadow | "">("");
  const [border, setBorder] = useState(false);
  const [borderColor, setBorderColor] = useState<BoxBorderColor | "">("");
  const [borderStyle, setBorderStyle] = useState<BoxBorderStyle | "">("");
  const [borderWidth, setBorderWidth] = useState<BoxBorderWidth | "">("");
  const [display, setDisplay] = useState<BoxDisplay | "">("");
  const [textAlign, setTextAlign] = useState<BoxTextAlign | "">("");
  const [cursor, setCursor] = useState<BoxCursor | "">("");

  const propsList = [
    asTag !== "div" ? `as="${asTag}"` : "",
    p !== "" ? `p={${p}}` : "",
    m !== "" ? (m === "auto" ? 'm="auto"' : `m={${m}}`) : "",
    bg ? `bg="${bg}"` : "",
    color ? `color="${color}"` : "",
    radius ? `radius="${radius}"` : "",
    shadow ? `shadow="${shadow}"` : "",
    border ? "border" : "",
    borderColor ? `borderColor="${borderColor}"` : "",
    borderStyle ? `borderStyle="${borderStyle}"` : "",
    borderWidth ? `borderWidth="${borderWidth}"` : "",
    display ? `display="${display}"` : "",
    textAlign ? `textAlign="${textAlign}"` : "",
    cursor ? `cursor="${cursor}"` : "",
  ].filter(Boolean);

  const code = [
    `import { Box } from "@kreattix/react-ui";`,
    ``,
    `<Box${propsList.length ? ` ${propsList.join(" ")}` : ""}>`,
    `  Box Content`,
    `</Box>`,
  ].join("\n");

  return (
    <Stack gap={8}>
      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Playground</h2>
        <Box
          border
          radius="lg"
          overflow="hidden"
          style={{ display: "grid", gridTemplateColumns: "1fr 280px" }}
        >
          <Flex align="center" justify="center" p={8} bg="surface" style={{ minHeight: 240 }}>
            <Box
              as={asTag}
              p={p === "" ? undefined : p}
              m={m === "" ? undefined : m}
              bg={bg || undefined}
              color={color || undefined}
              radius={radius || undefined}
              shadow={shadow || undefined}
              border={border}
              borderColor={borderColor || undefined}
              borderStyle={borderStyle || undefined}
              borderWidth={borderWidth || undefined}
              display={display || undefined}
              textAlign={textAlign || undefined}
              cursor={cursor || undefined}
            >
              Box Content
            </Box>
          </Flex>
          <Stack gap={3} p={4} borderLeft style={{ fontSize: 13 }}>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Element (as)</span>
              <select
                value={asTag}
                onChange={(e) =>
                  setAsTag(e.target.value as "div" | "section" | "article" | "aside" | "span")
                }
                style={controlStyle}
              >
                {["div", "section", "article", "aside", "span"].map((tag) => (
                  <option key={tag} value={tag}>
                    {tag}
                  </option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Padding (p)</span>
              <select
                value={p}
                onChange={(e) =>
                  setP(e.target.value === "" ? "" : (Number(e.target.value) as BoxPadding))
                }
                style={controlStyle}
              >
                <option value="">None</option>
                {SPACES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Margin (m; supports auto)</span>
              <select
                value={m}
                onChange={(e) =>
                  setM(
                    e.target.value === ""
                      ? ""
                      : e.target.value === "auto"
                        ? "auto"
                        : (Number(e.target.value) as BoxSpace),
                  )
                }
                style={controlStyle}
              >
                <option value="">None</option>
                {SPACES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Background (bg)</span>
              <select
                value={bg}
                onChange={(e) => setBg(e.target.value as BoxBg | "")}
                style={controlStyle}
              >
                <option value="">None</option>
                {BGS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Text color</span>
              <select
                value={color}
                onChange={(e) => setColor(e.target.value as BoxColor | "")}
                style={controlStyle}
              >
                <option value="">None (inherit)</option>
                {COLORS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Radius</span>
              <select
                value={radius}
                onChange={(e) => setRadius(e.target.value as BoxRadius | "")}
                style={controlStyle}
              >
                <option value="">None</option>
                {RADII.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Shadow</span>
              <select
                value={shadow}
                onChange={(e) => setShadow(e.target.value as BoxShadow | "")}
                style={controlStyle}
              >
                <option value="">None</option>
                {SHADOWS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Display</span>
              <select
                value={display}
                onChange={(e) => setDisplay(e.target.value as BoxDisplay | "")}
                style={controlStyle}
              >
                <option value="">None (default)</option>
                {DISPLAYS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Text align</span>
              <select
                value={textAlign}
                onChange={(e) => setTextAlign(e.target.value as BoxTextAlign | "")}
                style={controlStyle}
              >
                <option value="">None</option>
                {TEXT_ALIGNS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Cursor</span>
              <select
                value={cursor}
                onChange={(e) => setCursor(e.target.value as BoxCursor | "")}
                style={controlStyle}
              >
                <option value="">None</option>
                {CURSORS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                type="checkbox"
                checked={border}
                onChange={(e) => setBorder(e.target.checked)}
              />
              Border
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Border color</span>
              <select
                value={borderColor}
                onChange={(e) => setBorderColor(e.target.value as BoxBorderColor | "")}
                style={controlStyle}
              >
                <option value="">Default</option>
                {BORDER_COLORS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Border style</span>
              <select
                value={borderStyle}
                onChange={(e) => setBorderStyle(e.target.value as BoxBorderStyle | "")}
                style={controlStyle}
              >
                <option value="">Default (solid)</option>
                {BORDER_STYLES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Border width</span>
              <select
                value={borderWidth}
                onChange={(e) => setBorderWidth(e.target.value as BoxBorderWidth | "")}
                style={controlStyle}
              >
                <option value="">Default (thin)</option>
                {(["thin", "medium", "thick"] as const).map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </label>
          </Stack>
        </Box>
        <ExampleCode code={code} />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Spacing</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Use <code>p</code>, <code>px</code>, <code>py</code>, <code>pt</code>, <code>pr</code>,{" "}
          <code>pb</code>, <code>pl</code> for padding and the same keys with <code>m</code> for
          margin. Logical inline start/end use <code>ps</code>, <code>pe</code>, <code>ms</code>,
          and <code>me</code>. Padding accepts spacing tokens; margin also accepts <code>auto</code>
          . Every spacing prop takes a responsive object with <code>xs</code>, <code>sm</code>,{" "}
          <code>md</code>, <code>lg</code> and <code>xl</code> keys. Values carry forward; omitted
          breakpoints do not override shorthand. Axes override shorthand, physical sides override
          axes, and logical sides take precedence.
        </p>
        <Box border radius="md" p={3} mb={5}>
          <Box as="h3" style={{ fontSize: 15, fontWeight: 600, marginTop: 0 }}>
            Spacing token scale
          </Box>
          <Flex gap={2} wrap="wrap">
            {SPACES.map((token) => (
              <Box
                key={token}
                bg="surface-subtle"
                border
                radius="xs"
                p={2}
                style={{ minWidth: 65, textAlign: "center" }}
              >
                <strong>{token}</strong>
                <Box as="span" display="block" color="muted" style={{ fontSize: 12 }}>
                  {token * 4}px
                </Box>
              </Box>
            ))}
          </Flex>
          <Box as="p" color="muted" mt={2} mb={0} style={{ fontSize: 12 }}>
            Values are 4px increments at a 16px root size (stored in rem). Margin also accepts auto;
            padding does not.
          </Box>
        </Box>
        <Stack gap={5} mb={5}>
          <SpacingGallery kind="padding" />
          <SpacingGallery kind="margin" />
        </Stack>
        <Box border radius="md" p={3} mb={5}>
          <Box as="h3" style={{ fontSize: 15, fontWeight: 600, margin: "0 0 8px" }}>
            Responsive breakpoints
          </Box>
          <Flex gap={2} wrap="wrap">
            {(
              [
                ["xs", "0px"],
                ["sm", "576px"],
                ["md", "768px"],
                ["lg", "1024px"],
                ["xl", "1280px"],
              ] as const
            ).map(([name, width]) => (
              <Box key={name} bg="surface-subtle" border radius="xs" px={3} py={2}>
                <strong>{name}</strong>{" "}
                <Box as="span" color="muted">
                  {width}+
                </Box>
              </Box>
            ))}
          </Flex>
          <Box as="p" color="muted" mt={2} mb={0} style={{ fontSize: 13 }}>
            Logical start/end are preferred for multilingual UI. Resize to see the responsive
            examples below.
          </Box>
        </Box>

        <Stack gap={4} data-kx-box-spacing="">
          <Box border radius="md" p={4}>
            <Box as="h3" style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
              Combining spacing
            </Box>
            <Box as="p" color="muted" mt={1} mb={3} style={{ fontSize: 13 }}>
              Start with a shorthand, then override an axis or a side. The highlighted area is
              padding.
            </Box>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                gap: 12,
              }}
            >
              <Box border radius="md" p={3}>
                <Box as="code" display="block" mb={2}>
                  p={"{"}4{"}"}
                </Box>
                <Box p={4} bg="primary-subtle" radius="xs" data-testid="box-base-padding">
                  <Box bg="body" border radius="xs" p={1} textAlign="center">
                    Content
                  </Box>
                </Box>
              </Box>
              <Box border radius="md" p={3}>
                <Box as="code" display="block" mb={2}>
                  p={"{"}4{"}"} px={"{"}6{"}"} pt={"{"}1{"}"}
                </Box>
                <Box
                  p={4}
                  px={6}
                  pt={1}
                  bg="primary-subtle"
                  radius="xs"
                  data-testid="box-combined-static"
                >
                  <Box bg="body" border radius="xs" p={1} textAlign="center">
                    Content
                  </Box>
                </Box>
              </Box>
            </div>
            <ExampleCode
              code={`<Box p={4} bg="primary-subtle" radius="xs">\n  <Box bg="body" border p={1}>Content</Box>\n</Box>\n\n<Box p={4} px={6} pt={1} bg="primary-subtle" radius="xs">\n  <Box bg="body" border p={1}>Content</Box>\n</Box>`}
            />
          </Box>

          <Box border radius="md" p={4}>
            <Box as="h3" style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
              Responsive spacing
            </Box>
            <Box as="p" color="muted" mt={1} mb={3} style={{ fontSize: 13 }}>
              Resize the browser to see the responsive values. The base shorthand stays active until
              its override begins.
            </Box>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: 12,
              }}
            >
              <Box border radius="md" p={3}>
                <Box as="code" display="block" mb={2}>
                  p={"{{ xs: 2, md: 4, xl: 10 }}"}
                </Box>
                <Box
                  p={{ xs: 2, md: 4, xl: 10 }}
                  bg="primary-subtle"
                  radius="xs"
                  data-testid="box-responsive-padding"
                >
                  <Box bg="body" border radius="xs" p={1} textAlign="center">
                    Content
                  </Box>
                </Box>
              </Box>
              <Box border radius="md" p={3}>
                <Box as="code" display="block" mb={2}>
                  p={"{"}4{"}"} px={"{{ md: 2 }}"}
                </Box>
                <Box
                  p={4}
                  px={{ md: 2 }}
                  bg="success-subtle"
                  radius="xs"
                  data-testid="box-mixed-padding"
                >
                  <Box bg="body" border radius="xs" p={1} textAlign="center">
                    Content
                  </Box>
                </Box>
              </Box>
              <Box border radius="md" p={3}>
                <Box as="code" display="block" mb={2}>
                  p={"{"}4{"}"} pt={"{{ sm: 1 }}"}
                </Box>
                <Box p={4} pt={{ sm: 1 }} bg="info-subtle" radius="xs" data-testid="box-mixed-side">
                  <Box bg="body" border radius="xs" p={1} textAlign="center">
                    Content
                  </Box>
                </Box>
              </Box>
            </div>
            <ExampleCode
              code={`<Box p={{ xs: 2, md: 4, xl: 10 }} bg="primary-subtle">Content</Box>\n<Box p={4} px={{ md: 2 }} bg="success-subtle">Content</Box>\n<Box p={4} pt={{ sm: 1 }} bg="info-subtle">Content</Box>`}
            />
          </Box>

          <Box border radius="md" p={4}>
            <Box as="h3" style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
              Logical spacing: LTR and RTL
            </Box>
            <Box as="p" color="muted" mt={1} mb={3} style={{ fontSize: 13 }}>
              The same logical props flip automatically. Amber is the space outside the Box; purple
              is its padding.
            </Box>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                gap: 12,
              }}
            >
              {(["ltr", "rtl"] as const).map((direction) => (
                <Box key={direction} border radius="md" p={3}>
                  <Box as="strong" display="block" mb={2}>
                    {direction.toUpperCase()}
                  </Box>
                  <Box
                    bg="warning-subtle"
                    border
                    radius="xs"
                    style={{ display: "flow-root" }}
                    dir={direction}
                  >
                    <Box
                      dir={direction}
                      p={1}
                      ps={4}
                      pe={2}
                      ms={3}
                      me={1}
                      border
                      radius="xs"
                      bg="primary-subtle"
                      data-testid={direction === "rtl" ? "box-logical-spacing" : "box-logical-ltr"}
                    >
                      <Box bg="body" border radius="xs" p={1} textAlign="center">
                        Content
                      </Box>
                    </Box>
                  </Box>
                </Box>
              ))}
            </div>
            <ExampleCode
              code={`<Box dir="ltr" p={1} ps={4} pe={2} ms={3} me={1} bg="primary-subtle">Content</Box>\n<Box dir="rtl" p={1} ps={4} pe={2} ms={3} me={1} bg="primary-subtle">Content</Box>`}
            />
          </Box>

          <Box border radius="md" p={4}>
            <Box as="h3" style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
              Center with auto margin
            </Box>
            <Box as="p" color="muted" mt={1} mb={3} style={{ fontSize: 13 }}>
              A constrained Box centers itself when its inline margins are auto.
            </Box>
            <Box bg="warning-subtle" border radius="xs" w="full" maxW={400} p={2}>
              <Box
                mx="auto"
                maxW={200}
                bg="body"
                border
                radius="xs"
                p={2}
                textAlign="center"
                data-testid="box-auto-margin"
              >
                Centered content
              </Box>
            </Box>
            <ExampleCode
              code={`<Box w="full" maxW={400} bg="warning-subtle" p={2}>\n  <Box mx="auto" maxW={200} bg="body" p={2}>Centered content</Box>\n</Box>`}
            />
          </Box>
        </Stack>
      </section>

      <section data-kx-box-surfaces="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Appearance</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Style the background, foreground, corners and elevation using theme tokens. Leave props
          unset for a transparent background, inherited text, square corners and no shadow.
        </p>
        <Stack gap={5}>
          <Stack gap={3}>
            <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
              Background (bg) - {BGS.length} values
            </h3>
            <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
              Solid semantic surfaces automatically choose a foreground. Subtle surfaces use the
              theme text color. Transparent reveals the surface behind the Box.
            </Box>
            <div style={appearanceGrid}>
              {BGS.map((value) => (
                <Box key={value} p={3} border radius="md" data-appearance-bg={value}>
                  <Box as="code" display="block" mb={2} style={appearanceLabel}>
                    bg="{value}"
                  </Box>
                  <Box bg="surface-subtle" border radius="xs" p={1}>
                    <Box bg={value} radius="xs" p={3} textAlign="center" data-appearance-sample="">
                      Sample text
                    </Box>
                  </Box>
                </Box>
              ))}
            </div>
            <ExampleCode
              code={BGS.map(
                (value) =>
                  `<Box bg="${value}" radius="xs" p={3} textAlign="center">Sample text</Box>`,
              ).join("\n")}
            />
          </Stack>

          <Stack gap={3}>
            <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
              Text color (color) - {COLORS.length} values
            </h3>
            <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
              Raw color swatches show exact theme tokens on the current body surface; some may not
              meet text contrast requirements. Use the -text variants for readable labels. Inverse
              uses the current theme's body color on the opposite surface.
            </Box>
            <div style={appearanceGrid}>
              {COLORS.map((value) => (
                <Box key={value} p={3} border radius="md" data-appearance-color={value}>
                  <Box as="code" display="block" mb={2} style={appearanceLabel}>
                    color="{value}"
                  </Box>
                  <Box
                    color={value}
                    bg={value === "inverse" ? undefined : "body"}
                    border
                    radius="xs"
                    p={3}
                    textAlign="center"
                    style={value === "inverse" ? { backgroundColor: "var(--kx-text)" } : undefined}
                    aria-hidden={RAW_STATUS_COLORS.includes(value) || undefined}
                    data-raw-color-swatch={RAW_STATUS_COLORS.includes(value) ? value : undefined}
                    data-appearance-sample=""
                  >
                    Sample text
                  </Box>
                </Box>
              ))}
            </div>
            <ExampleCode
              code={COLORS.map((value) =>
                value === "inverse"
                  ? '<Box color="inverse" border radius="xs" p={3} textAlign="center" style={{ backgroundColor: "var(--kx-text)" }}>Sample text</Box>'
                  : RAW_STATUS_COLORS.includes(value)
                    ? `<Box color="${value}" bg="body" border radius="xs" p={3} textAlign="center" aria-hidden="true">Sample text</Box>`
                    : `<Box color="${value}" bg="body" border radius="xs" p={3} textAlign="center">Sample text</Box>`,
              ).join("\n")}
            />
          </Stack>

          <Stack gap={3}>
            <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
              Border radius (radius) - {RADII.length} values
            </h3>
            <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
              Choose square corners, a design token, or fully rounded corners. Pixel equivalents
              assume a 16px root font size.
            </Box>
            <div style={appearanceGrid}>
              {RADII.map((value) => (
                <Box key={value} p={3} border radius="md" data-appearance-radius={value}>
                  <Box as="code" display="block" style={appearanceLabel}>
                    radius="{value}"
                  </Box>
                  <Box as="span" display="block" color="muted" mb={2} style={{ fontSize: 12 }}>
                    {radiusLabels[value]}
                  </Box>
                  <Box
                    radius={value}
                    bg="primary-subtle"
                    border
                    borderColor="primary"
                    h={100}
                    p={3}
                    display="flex"
                    style={{ alignItems: "center", justifyContent: "center" }}
                    data-appearance-sample=""
                  >
                    Corners
                  </Box>
                </Box>
              ))}
            </div>
            <ExampleCode
              code={RADII.map(
                (value) =>
                  `<Box radius="${value}" bg="primary-subtle" border borderColor="primary" h={100} p={3} display="flex" style={{ alignItems: "center", justifyContent: "center" }}>Corners</Box>`,
              ).join("\n")}
            />
          </Stack>

          <Stack gap={3}>
            <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
              Shadow (shadow) - {SHADOWS.length} values
            </h3>
            <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
              Elevation uses the shared shadow scale, with stronger shadows in dark mode. Compare
              the same surface and shape at every level.
            </Box>
            <div style={appearanceGrid}>
              {SHADOWS.map((value) => (
                <Box key={value} p={3} border radius="md" data-appearance-shadow={value}>
                  <Box as="code" display="block" mb={2} style={appearanceLabel}>
                    shadow="{value}"
                  </Box>
                  <Box bg="surface-subtle" radius="xs" p={4}>
                    <Box
                      shadow={value}
                      bg="surface"
                      border
                      radius="md"
                      p={3}
                      textAlign="center"
                      data-appearance-sample=""
                    >
                      Elevation
                    </Box>
                  </Box>
                </Box>
              ))}
            </div>
            <ExampleCode
              code={SHADOWS.map(
                (value) =>
                  `<Box shadow="${value}" bg="surface" border radius="md" p={3} textAlign="center">Elevation</Box>`,
              ).join("\n")}
            />
          </Stack>

          <Box border radius="md" p={4}>
            <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>Combining appearance</h3>
            <Box as="p" color="muted" mt={1} mb={3} style={{ fontSize: 13 }}>
              Combine appearance tokens to build status panels, informative surfaces and elevated
              cards.
            </Box>
            <div style={appearanceGrid}>
              <Box border radius="md" p={3}>
                <Box as="code" display="block" mb={2} style={appearanceLabel}>
                  Status panel
                </Box>
                <Box bg="success-subtle" color="text" radius="lg" p={3}>
                  <strong>Saved successfully</strong>
                  <Box as="p" color="muted" mt={1} mb={0}>
                    Your changes are up to date.
                  </Box>
                </Box>
              </Box>
              <Box border radius="md" p={3}>
                <Box as="code" display="block" mb={2} style={appearanceLabel}>
                  Elevated card
                </Box>
                <Box bg="surface" color="text" radius="xl" shadow="md" border p={3}>
                  <strong>Account overview</strong>
                  <Box as="p" color="muted" mt={1} mb={0}>
                    Review your latest activity.
                  </Box>
                </Box>
              </Box>
              <Box border radius="md" p={3}>
                <Box as="code" display="block" mb={2} style={appearanceLabel}>
                  Solid surface
                </Box>
                <Box bg="primary" radius="full" p={3} textAlign="center">
                  <strong>Featured update</strong>
                </Box>
              </Box>
            </div>
            <ExampleCode
              code={`<Box bg="success-subtle" color="text" radius="lg" p={3}>\n  <strong>Saved successfully</strong>\n  <Box as="p" color="muted" mt={1} mb={0}>Your changes are up to date.</Box>\n</Box>\n\n<Box bg="surface" color="text" radius="xl" shadow="md" border p={3}>\n  <strong>Account overview</strong>\n  <Box as="p" color="muted" mt={1} mb={0}>Review your latest activity.</Box>\n</Box>\n\n<Box bg="primary" radius="full" p={3} textAlign="center">\n  <strong>Featured update</strong>\n</Box>`}
            />
          </Box>

          <Box border radius="md" p={4}>
            <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>Default appearance</h3>
            <Box as="p" color="muted" mt={1} mb={3} style={{ fontSize: 13 }}>
              With no appearance props, Box keeps the parent's foreground and lets its background
              show through.
            </Box>
            <Box bg="surface-subtle" color="muted" p={3} radius="md">
              <Box p={3} data-testid="box-default-appearance">
                Inherited text, transparent background
              </Box>
            </Box>
            <ExampleCode
              code={
                '<Box bg="surface-subtle" color="muted" p={3} radius="md">\n  <Box p={3}>Inherited text, transparent background</Box>\n</Box>'
              }
            />
          </Box>
        </Stack>
      </section>

      <section data-kx-box-borders="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Borders</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Enable a border on all sides or individual physical and logical sides. The default enabled
          border is 1px solid using the theme border color. Color, width and style customize enabled
          sides; they do not enable a border by themselves.
        </p>
        <Stack gap={5}>
          <Stack gap={3}>
            <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
              Border sides - {BORDER_SIDES.length} props
            </h3>
            <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
              Physical sides keep the same position; logical start and end follow the writing
              direction.
            </Box>
            <div style={appearanceGrid}>
              {BORDER_SIDES.map(([prop, label]) => (
                <Box key={prop} p={3} border radius="md" data-border-side={prop}>
                  <Box as="code" display="block" style={appearanceLabel}>
                    {prop}
                  </Box>
                  <Box as="span" display="block" color="muted" mb={2} style={{ fontSize: 12 }}>
                    {label}
                  </Box>
                  <Box bg="surface-subtle" radius="xs" p={2}>
                    <Box
                      {...{ [prop]: true }}
                      bg="body"
                      borderColor="primary"
                      borderWidth="medium"
                      h={8}
                      display="flex"
                      style={{ alignItems: "center", justifyContent: "center" }}
                      data-border-sample=""
                    >
                      Content
                    </Box>
                  </Box>
                </Box>
              ))}
            </div>
            <ExampleCode
              code={BORDER_SIDES.map(
                ([prop]) =>
                  `<Box ${prop} bg="body" borderColor="primary" borderWidth="medium" h={8} display="flex" style={{ alignItems: "center", justifyContent: "center" }}>Content</Box>`,
              ).join("\n")}
            />
          </Stack>

          <Stack gap={3}>
            <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
              Border color (borderColor) - {BORDER_COLORS.length} values
            </h3>
            <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
              Colors use their exact theme tokens. Transparent keeps the border's width but hides
              its color.
            </Box>
            <div style={appearanceGrid}>
              <Box p={3} border radius="md" data-border-color="default">
                <Box as="code" display="block" mb={2} style={appearanceLabel}>
                  Default (omitted)
                </Box>
                <Box
                  border
                  borderWidth="medium"
                  bg="body"
                  p={3}
                  textAlign="center"
                  data-border-sample=""
                >
                  Content
                </Box>
              </Box>
              {BORDER_COLORS.map((value) => (
                <Box key={value} p={3} border radius="md" data-border-color={value}>
                  <Box as="code" display="block" mb={2} style={appearanceLabel}>
                    borderColor="{value}"
                  </Box>
                  <Box
                    border
                    borderColor={value}
                    borderWidth="medium"
                    bg="body"
                    p={3}
                    textAlign="center"
                    data-border-sample=""
                  >
                    Content
                  </Box>
                </Box>
              ))}
            </div>
            <ExampleCode
              code={[
                '<Box border borderWidth="medium" bg="body" p={3} textAlign="center">Content</Box>',
                ...BORDER_COLORS.map(
                  (value) =>
                    `<Box border borderColor="${value}" borderWidth="medium" bg="body" p={3} textAlign="center">Content</Box>`,
                ),
              ].join("\n")}
            />
          </Stack>

          <Stack gap={3}>
            <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
              Border style (borderStyle) - {BORDER_STYLES.length} values
            </h3>
            <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
              Solid is the default. None disables the visible border and its occupied space.
            </Box>
            <div style={appearanceGrid}>
              {BORDER_STYLES.map((value) => (
                <Box key={value} p={3} border radius="md" data-border-style={value}>
                  <Box as="code" display="block" mb={2} style={appearanceLabel}>
                    borderStyle="{value}"
                  </Box>
                  <Box
                    border
                    borderStyle={value}
                    borderWidth="medium"
                    borderColor="primary"
                    bg="body"
                    p={3}
                    textAlign="center"
                    data-border-sample=""
                  >
                    Content
                  </Box>
                </Box>
              ))}
            </div>
            <ExampleCode
              code={BORDER_STYLES.map(
                (value) =>
                  `<Box border borderStyle="${value}" borderWidth="medium" borderColor="primary" bg="body" p={3} textAlign="center">Content</Box>`,
              ).join("\n")}
            />
          </Stack>

          <Stack gap={3}>
            <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
              Border width (borderWidth) - {BORDER_WIDTHS.length} values
            </h3>
            <div style={appearanceGrid}>
              {BORDER_WIDTHS.map(([value, pixels]) => (
                <Box key={value} border radius="md" p={3} data-border-width={value}>
                  <Box as="code" display="block" style={appearanceLabel}>
                    borderWidth="{value}"
                  </Box>
                  <Box as="span" display="block" color="muted" mb={2} style={{ fontSize: 12 }}>
                    {pixels}px
                  </Box>
                  <Box
                    border
                    borderWidth={value}
                    borderColor="primary"
                    bg="body"
                    h={8}
                    display="flex"
                    style={{ alignItems: "center", justifyContent: "center" }}
                    data-border-sample=""
                  >
                    Content
                  </Box>
                </Box>
              ))}
            </div>
            <ExampleCode
              code={BORDER_WIDTHS.map(
                ([value]) =>
                  `<Box border borderWidth="${value}" borderColor="primary" bg="body" h={8} display="flex" style={{ alignItems: "center", justifyContent: "center" }}>Content</Box>`,
              ).join("\n")}
            />
          </Stack>

          <Box border radius="md" p={4}>
            <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
              Logical borders: LTR and RTL
            </h3>
            <Box as="p" color="muted" mt={1} mb={3} style={{ fontSize: 13 }}>
              The same start and end props flip automatically in left-to-right and right-to-left
              layouts.
            </Box>
            <div style={appearanceGrid}>
              {(["ltr", "rtl"] as const).flatMap((direction) =>
                (["borderStart", "borderEnd"] as const).map((prop) => (
                  <Box
                    key={direction + prop}
                    border
                    radius="md"
                    p={3}
                    data-logical-border={direction + "-" + prop}
                  >
                    <Box as="code" display="block" mb={2} style={appearanceLabel}>
                      {direction.toUpperCase()} - {prop}
                    </Box>
                    <Box
                      dir={direction}
                      {...{ [prop]: true }}
                      borderColor="primary"
                      borderWidth="medium"
                      bg="surface-subtle"
                      p={3}
                      textAlign="center"
                      data-border-sample=""
                    >
                      Content
                    </Box>
                  </Box>
                )),
              )}
            </div>
            <ExampleCode
              code={["ltr", "rtl"]
                .flatMap((direction) =>
                  ["borderStart", "borderEnd"].map(
                    (prop) =>
                      `<Box dir="${direction}" ${prop} borderColor="primary" borderWidth="medium" bg="surface-subtle" p={3} textAlign="center">Content</Box>`,
                  ),
                )
                .join("\n")}
            />
          </Box>

          <Box border radius="md" p={4}>
            <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>Combining borders</h3>
            <Box as="p" color="muted" mt={1} mb={3} style={{ fontSize: 13 }}>
              Combine sides, colors, widths and styles. Nested Boxes keep their own border settings.
            </Box>
            <div style={appearanceGrid}>
              <Box border radius="md" p={3}>
                <Box as="code" display="block" mb={2} style={appearanceLabel}>
                  Two sides
                </Box>
                <Box
                  borderTop
                  borderBottom
                  borderWidth="medium"
                  borderColor="primary"
                  bg="surface"
                  p={3}
                  textAlign="center"
                  data-testid="box-medium-border"
                >
                  Top and bottom
                </Box>
              </Box>
              <Box border radius="md" p={3}>
                <Box as="code" display="block" mb={2} style={appearanceLabel}>
                  Status accent
                </Box>
                <Box
                  borderTop
                  borderWidth="thick"
                  borderColor="success"
                  bg="success-subtle"
                  p={3}
                  textAlign="center"
                  data-testid="box-thick-border"
                >
                  Saved successfully
                </Box>
              </Box>
              <Box border radius="md" p={3}>
                <Box as="code" display="block" mb={2} style={appearanceLabel}>
                  Nested borders
                </Box>
                <Box border borderWidth="thick" borderColor="primary" borderStyle="dashed" p={2}>
                  <Box border p={2} textAlign="center" data-testid="box-nested-border">
                    Independent border
                  </Box>
                </Box>
              </Box>
            </div>
            <ExampleCode
              code={`<Box borderTop borderBottom borderWidth="medium" borderColor="primary" bg="surface" p={3} textAlign="center">Top and bottom</Box>\n<Box borderTop borderWidth="thick" borderColor="success" bg="success-subtle" p={3} textAlign="center">Saved successfully</Box>\n<Box border borderWidth="thick" borderColor="primary" borderStyle="dashed" p={2}>\n  <Box border p={2} textAlign="center">Independent border</Box>\n</Box>`}
            />
          </Box>

          <Box border radius="md" p={4}>
            <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>Default border behavior</h3>
            <Box as="p" color="muted" mt={1} mb={3} style={{ fontSize: 13 }}>
              No border is drawn unless a side is enabled. With border enabled, the default is thin,
              solid and theme-colored.
            </Box>
            <div style={appearanceGrid}>
              <Box border radius="md" p={3}>
                <Box as="code" display="block" mb={2} style={appearanceLabel}>
                  No border
                </Box>
                <Box bg="surface-subtle" p={3} textAlign="center" data-testid="box-border-off">
                  Content
                </Box>
              </Box>
              <Box border radius="md" p={3}>
                <Box as="code" display="block" mb={2} style={appearanceLabel}>
                  Modifiers only
                </Box>
                <Box
                  borderColor="primary"
                  borderWidth="thick"
                  borderStyle="dashed"
                  bg="surface-subtle"
                  p={3}
                  textAlign="center"
                  data-testid="box-border-modifiers"
                >
                  Content
                </Box>
              </Box>
              <Box border radius="md" p={3}>
                <Box as="code" display="block" mb={2} style={appearanceLabel}>
                  border
                </Box>
                <Box
                  border
                  bg="surface-subtle"
                  p={3}
                  textAlign="center"
                  data-testid="box-border-default"
                >
                  Content
                </Box>
              </Box>
            </div>
            <ExampleCode
              code={`<Box bg="surface-subtle" p={3} textAlign="center">Content</Box>\n<Box borderColor="primary" borderWidth="thick" borderStyle="dashed" bg="surface-subtle" p={3} textAlign="center">Content</Box>\n<Box border bg="surface-subtle" p={3} textAlign="center">Content</Box>`}
            />
          </Box>
        </Stack>
      </section>

      <section data-kx-box-sizes="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Sizes and overflow</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Control width, height, their minimums and maximums, and how content behaves when it
          exceeds the available space.
        </p>
        <Stack gap={5}>
          <Box border radius="md" p={3}>
            <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>Size token scale</h3>
            <Box as="p" color="muted" mt={1} mb={2} style={{ fontSize: 13 }}>
              Values 0-10 use the theme size unit ({activeSizeUnit}px); 100-1000 are exact pixel
              sizes. Named sizes use the shared breakpoint dimensions; media query activation is
              separate.
            </Box>
            <Flex gap={2} wrap="wrap">
              {SIZE_PIXEL_TOKENS.map((value) => (
                <Box key={value} border radius="xs" p={2} bg="surface-subtle">
                  <strong>{value}</strong> = {value <= 10 ? value * activeSizeUnit : value}px
                </Box>
              ))}
            </Flex>
            <Box as="h4" style={{ fontSize: 13, fontWeight: 600 }} mt={3} mb={2}>
              Named sizes
            </Box>
            <Flex gap={2} wrap="wrap">
              {SIZE_NAMED_TOKENS.map((value) => (
                <Box key={value} border radius="xs" p={2} bg="surface-subtle">
                  <strong>{value}</strong>{" "}
                  {rootTokens?.getPropertyValue(`--kx-breakpoint-${value}`).trim() ||
                    `var(--kx-breakpoint-${value})`}
                </Box>
              ))}
            </Flex>
            <Box
              bg="surface-subtle"
              p={2}
              mt={3}
              radius="xs"
              data-testid="box-named-token-scope"
              style={{ overflowX: "auto" }}
            >
              <Box as="code" display="block" mb={1}>
                w="xs"
              </Box>
              <Box
                w="xs"
                h={6}
                bg="primary-subtle"
                border
                radius="xs"
                p={2}
                data-testid="box-named-static"
              >
                Named width
              </Box>
              <Box as="code" display="block" mt={2} mb={1}>
                w={'{{ xs: "xs" }}'}
              </Box>
              <Box
                w={{ xs: "xs" }}
                h={6}
                bg="info-subtle"
                border
                radius="xs"
                p={2}
                data-testid="box-named-responsive"
              >
                Responsive named width
              </Box>
            </Box>
            <ExampleCode
              code={`<Box w="xs" h={6}>Named width</Box>\n<Box w={{ xs: "xs" }} h={6}>Responsive named width</Box>`}
            />
            <Box as="p" color="muted" mt={3} mb={0} style={{ fontSize: 13 }}>
              full = 100% of the containing dimension; screen = viewport width or height; auto =
              intrinsic/automatic sizing for width, height and minimums; none = no maximum limit.
            </Box>
          </Box>

          <Stack gap={3}>
            <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>Dimensions - 6 props</h3>
            <div style={appearanceGrid}>
              {SIZE_DEMOS.map(({ key, label, props }) => (
                <Box key={key} border radius="md" p={3} data-size-prop={key}>
                  <Box as="code" display="block" style={appearanceLabel}>
                    {label}
                  </Box>
                  <Box
                    bg="surface-subtle"
                    radius="xs"
                    p={2}
                    mt={2}
                    style={{ minHeight: 125, overflow: "auto" }}
                  >
                    <Box
                      {...props}
                      bg="primary-subtle"
                      radius="xs"
                      border
                      borderColor="primary"
                      display="flex"
                      style={{ alignItems: "center", justifyContent: "center" }}
                      data-size-sample=""
                    >
                      Content
                    </Box>
                  </Box>
                </Box>
              ))}
            </div>
            <ExampleCode
              code={SIZE_DEMOS.map(({ props }) => {
                const attributes = Object.entries(props)
                  .map(([key, value]) =>
                    typeof value === "number" ? `${key}={${value}}` : `${key}="${value}"`,
                  )
                  .join(" ");
                return `<Box ${attributes} bg="primary-subtle" radius="xs" border borderColor="primary" display="flex" style={{ alignItems: "center", justifyContent: "center" }}>Content</Box>`;
              }).join("\n")}
            />
          </Stack>

          <Box border radius="md" p={4}>
            <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>Customize the size unit</h3>
            <Box as="p" color="muted" mt={1} mb={3} style={{ fontSize: 13 }}>
              Use ThemeProvider sizeUnit to scale steps 0-10 within an application or subtree. Fixed
              pixel sizes remain unchanged.
            </Box>
            <div style={appearanceGrid}>
              {([4, 6, 8] as const).map((unit) => (
                <Box key={unit} border radius="md" p={3} data-size-unit={unit}>
                  <Box as="code" display="block" mb={2} style={appearanceLabel}>
                    sizeUnit={unit}
                  </Box>
                  <ThemeProvider theme={theme} sizeUnit={unit}>
                    <Flex gap={2} align="center" overflow="auto">
                      <Box
                        w={10}
                        h={6}
                        bg="primary-subtle"
                        border
                        radius="xs"
                        style={{ flexShrink: 0 }}
                        data-custom-step=""
                      />
                      <Box
                        w={100}
                        h={6}
                        bg="surface-subtle"
                        border
                        radius="xs"
                        style={{ flexShrink: 0 }}
                        data-custom-fixed=""
                      />
                    </Flex>
                  </ThemeProvider>
                  <Box as="p" color="muted" mt={2} mb={0} style={{ fontSize: 12 }}>
                    Step 10 = {unit * 10}px; fixed = 100px
                  </Box>
                </Box>
              ))}
            </div>
            <ExampleCode
              code={
                "<ThemeProvider sizeUnit={4}>\n  <Box w={10} h={6} /> {/* 40px by 24px */}\n  <Box w={100} h={6} /> {/* 100px by 24px */}\n</ThemeProvider>"
              }
            />
          </Box>

          <Box border radius="md" p={4}>
            <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
              Responsive sizing and limits
            </h3>
            <Box as="p" color="muted" mt={1} mb={3} style={{ fontSize: 13 }}>
              All six dimensions accept responsive objects. Missing breakpoints keep earlier values.
              A maximum can be reset to none at a larger breakpoint.
            </Box>
            <div style={appearanceGrid}>
              <Box border radius="md" p={3}>
                <Box as="code" display="block" mb={2} style={appearanceLabel}>
                  Responsive dimensions
                </Box>
                <Box bg="surface-subtle" p={2} radius="xs" style={{ overflow: "auto" }}>
                  <Box
                    w={{ xs: 100, md: 200 }}
                    h={{ xs: 6, md: 8 }}
                    display={{ xs: "block", md: "inline-grid" }}
                    bg="info-subtle"
                    radius="xs"
                    data-testid="box-responsive-layout"
                  >
                    Responsive layout
                  </Box>
                </Box>
              </Box>
              <Box border radius="md" p={3}>
                <Box as="code" display="block" mb={2} style={appearanceLabel}>
                  Full width + maximum
                </Box>
                <Box bg="surface-subtle" p={2} radius="xs">
                  <Box
                    w="full"
                    maxW={200}
                    h={6}
                    bg="primary-subtle"
                    radius="xs"
                    data-testid="box-size-full"
                  >
                    Content
                  </Box>
                </Box>
              </Box>
              <Box border radius="md" p={3}>
                <Box as="code" display="block" mb={2} style={appearanceLabel}>
                  Remove max limit
                </Box>
                <Box bg="surface-subtle" p={2} radius="xs">
                  <Box
                    w="full"
                    maxW={{ xs: 100, md: "none" }}
                    h={6}
                    bg="success-subtle"
                    radius="xs"
                    data-testid="box-size-max-none"
                  >
                    Content
                  </Box>
                </Box>
              </Box>
            </div>
            <ExampleCode
              code={`<Box w={{ xs: 100, md: 200 }} h={{ xs: 6, md: 8 }} display={{ xs: "block", md: "inline-grid" }} bg="info-subtle" radius="xs">Responsive layout</Box>\n<Box w="full" maxW={200} h={6} bg="primary-subtle" radius="xs">Content</Box>\n<Box w="full" maxW={{ xs: 100, md: "none" }} h={6} bg="success-subtle" radius="xs">Content</Box>`}
            />
          </Box>

          {(["overflow", "overflowX", "overflowY"] as const).map((prop) => (
            <Stack gap={3} key={prop}>
              <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
                {prop === "overflow"
                  ? "Overflow - both axes"
                  : prop === "overflowX"
                    ? "Horizontal overflow"
                    : "Vertical overflow"}{" "}
                ({prop})
              </h3>
              <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
                Compare auto, hidden, scroll and visible. The inner content is larger than its
                viewport. Scrollable examples support keyboard focus.
              </Box>
              <div style={appearanceGrid}>
                {OVERFLOW_VALUES.map((value) => {
                  const scrollable = value === "auto" || value === "scroll";
                  const label = prop + '="' + value + '"';
                  return (
                    <Box
                      key={value}
                      border
                      radius="md"
                      p={3}
                      data-overflow-prop={prop}
                      data-overflow-value={value}
                    >
                      <Box as="code" display="block" mb={2} style={appearanceLabel}>
                        {label}
                      </Box>
                      <Box
                        bg="surface-subtle"
                        p={2}
                        radius="xs"
                        style={{ minHeight: 128, overflow: "hidden" }}
                      >
                        <Box
                          {...{ [prop]: value }}
                          w={100}
                          h={8}
                          border
                          borderStyle="dashed"
                          borderColor="primary"
                          bg="body"
                          radius="none"
                          tabIndex={scrollable ? 0 : undefined}
                          role={scrollable ? "region" : undefined}
                          aria-label={scrollable ? label + " example" : undefined}
                          data-overflow-sample=""
                        >
                          <Box
                            w={prop === "overflowY" ? 10 : 200}
                            h={prop === "overflowX" ? 5 : 100}
                            bg="primary-subtle"
                            p={2}
                          >
                            Oversized content
                          </Box>
                        </Box>
                      </Box>
                    </Box>
                  );
                })}
              </div>
              <ExampleCode
                code={OVERFLOW_VALUES.map((value) => {
                  const scrollable = value === "auto" || value === "scroll";
                  const access = scrollable
                    ? ` tabIndex={0} role="region" aria-label='${prop}="${value}" example'`
                    : "";
                  return `<Box ${prop}="${value}" w={100} h={8} border borderStyle="dashed" borderColor="primary" bg="body" radius="none"${access}>\n  <Box w={${prop === "overflowY" ? 10 : 200}} h={${prop === "overflowX" ? 5 : 100}} bg="primary-subtle" p={2}>Oversized content</Box>\n</Box>`;
                }).join("\n\n")}
              />
            </Stack>
          ))}
          <Box border radius="md" p={4}>
            <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
              Default sizing and overflow
            </h3>
            <Box as="p" color="muted" mt={1} mb={3} style={{ fontSize: 13 }}>
              Without dimension props, the Box follows its normal CSS layout. Without overflow
              props, overflow is visible. If either axis is scrollable or hidden, CSS may compute
              the other axis differently.
            </Box>
            <Box bg="surface-subtle" border radius="xs" p={2}>
              <Box bg="body" p={2} data-testid="box-size-default">
                Normal layout
              </Box>
            </Box>
            <ExampleCode code={'<Box bg="body" p={2}>Normal layout</Box>'} />
          </Box>
        </Stack>
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
          Display, alignment, and cursor
        </h2>
        <Stack gap={3} p={3} data-kx-box-display="">
          <Box border radius="md" p={3}>
            <Box display="inline-block" p={2} bg="primary-subtle" radius="md">
              inline-block
            </Box>{" "}
            <Box display="inline-block" p={2} bg="primary-subtle" radius="md">
              inline-block
            </Box>{" "}
            <Box display="inline-flex" p={2} bg="primary-subtle" radius="md">
              inline-flex
            </Box>
          </Box>
          <Box display="grid" style={{ gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
            <Box border p={2} radius="md">
              grid cell
            </Box>
            <Box border p={2} radius="md">
              grid cell
            </Box>
            <Box border p={2} radius="md">
              grid cell
            </Box>
          </Box>
          <Box textAlign="center" border p={2} radius="md">
            Center text
          </Box>
          <Box textAlign="end" border p={2} radius="md">
            End text
          </Box>
          <Flex gap={2} wrap="wrap">
            <Box cursor="pointer" border p={2} radius="md">
              Pointer cursor
            </Box>
            <Box cursor="not-allowed" border p={2} radius="md">
              Not allowed cursor
            </Box>
          </Flex>
        </Stack>
        <ExampleCode
          code={`<Box display="inline-flex" p={2}>inline-flex</Box>\n<Box display="grid" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>...</Box>\n<Box textAlign="center" p={2}>Centered text</Box>\n<Box cursor="pointer" p={2}>Clickable look</Box>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Position and inset</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Set <code>position</code> with <code>top</code>, <code>right</code>, <code>bottom</code>{" "}
          and <code>left</code> (<code>0</code> or <code>auto</code>),{" "}
          <code>
            inset={"{"}0{"}"}
          </code>
          , and <code>zIndex</code> with numeric values or named <code>dropdown</code>,{" "}
          <code>modal</code>, <code>toast</code> tokens.
        </p>
        <Flex gap={4} wrap="wrap" p={3} data-kx-box-position="">
          <Box position="relative" w={200} h={100} border radius="md" overflow="hidden">
            <Box position="absolute" top={0} left={0} p={2} bg="primary-subtle" radius="sm">
              top / left
            </Box>
            <Box position="absolute" bottom={0} right={0} p={2} bg="primary-subtle" radius="sm">
              bottom / right
            </Box>
          </Box>
          <Box position="relative" w={200} h={100} border radius="md" overflow="hidden">
            <Box
              position="absolute"
              inset={0}
              zIndex={10}
              p={2}
              bg="primary-subtle"
              radius="sm"
              display="flex"
              style={{ alignItems: "center", justifyContent: "center" }}
            >
              inset 0 + zIndex 10
            </Box>
          </Box>
          <Box
            position="relative"
            zIndex="modal"
            p={2}
            border
            radius="xs"
            data-testid="box-named-z"
          >
            zIndex modal
          </Box>
        </Flex>
        <ExampleCode
          code={`<Box position="relative" h={100}>\n  <Box position="absolute" top={0} left={0} p={2}>top / left</Box>\n  <Box position="absolute" inset={0} zIndex={10} p={2}>inset 0</Box>\n</Box>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Polymorphic element</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Set <code>as</code> to change the element. Use <code>asChild</code> to move the Box
          classes and styles onto a single non-Fragment child element. Box merges child classes,
          styles, and refs. Child event handlers run first; calling preventDefault prevents the
          corresponding Box handler. A Fragment, multiple children or non-element content falls back
          to the Box wrapper.
        </p>
        <Stack gap={3} p={3} border radius="md" data-kx-box-as="">
          <Box as="section" p={2} bg="primary-subtle" radius="md">
            as="section"
          </Box>
          <Box as="article" p={2} bg="primary-subtle" radius="md">
            as="article"
          </Box>
          <Box as="aside" p={2} bg="primary-subtle" radius="md">
            as="aside"
          </Box>
          <Box as="span" p={2} bg="primary-subtle" radius="md">
            as="span"
          </Box>
          <Box asChild p={3} bg="primary-subtle" radius="md">
            <a href="#box">asChild link</a>
          </Box>
        </Stack>
        <ExampleCode
          code={`<Box as="section" p={4}>Section content</Box>\n<Box asChild p={2} bg="primary-subtle" radius="md">\n  <a href="/home">Home link</a>\n</Box>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Visually hidden</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Set <code>visuallyHidden</code> to hide content on screen but keep it for screen readers.
          The text stays in the page and in the accessibility tree.
        </p>
        <Flex gap={2} align="center" p={3} border radius="md" data-kx-box-a11y="">
          <Box as="span">Visible text</Box>
          <Box as="span" visuallyHidden>
            Extra text for screen readers
          </Box>
        </Flex>
        <ExampleCode
          code={`<Box as="span" visuallyHidden>\n  Extra text for screen readers\n</Box>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Props</h2>
        <Box border radius="lg" overflow="hidden">
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr
                style={{
                  background: "var(--kx-surface)",
                  borderBottom: "1px solid var(--kx-border)",
                  textAlign: "left",
                }}
              >
                <th style={{ padding: "10px 14px" }}>Prop</th>
                <th style={{ padding: "10px 14px" }}>Type</th>
                <th style={{ padding: "10px 14px" }}>Default</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["children", "ReactNode", "None"],
                ["as", "ElementType", "'div'"],
                ["asChild", "boolean", "false"],
                [
                  "p / px / py / pt / pr / pb / pl / ps / pe",
                  "BoxPadding | { xs, sm, md, lg, xl }",
                  "None",
                ],
                [
                  "m / mx / my / mt / mr / mb / ml / ms / me",
                  "BoxSpace | { xs, sm, md, lg, xl }",
                  "None",
                ],
                [
                  "bg",
                  "BoxBg (body, surface, surface-subtle, primary, primary-subtle, transparent, semantic solid/subtle)",
                  "None",
                ],
                [
                  "color",
                  "BoxColor (text, muted, inverse, semantic colors, semantic -text variants)",
                  "None",
                ],
                [
                  "radius",
                  "'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | 'full'",
                  "None",
                ],
                ["shadow", "'none' | 'sm' | 'md' | 'lg'", "None"],
                ["border", "boolean", "false"],
                ["borderTop / borderRight / borderBottom / borderLeft", "boolean", "false"],
                ["borderStart / borderEnd", "boolean", "false"],
                [
                  "borderColor",
                  "'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'transparent'",
                  "None",
                ],
                ["borderStyle", "'solid' | 'dashed' | 'dotted' | 'none'", "'solid'"],
                ["borderWidth", "'thin' | 'medium' | 'thick'", "'thin'"],
                [
                  "display",
                  "BoxDisplay | { xs, sm, md, lg, xl } (includes inline and inline-grid)",
                  "None",
                ],
                ["w / h / minW / minH", "BoxSizeValue | { xs, sm, md, lg, xl }", "None"],
                [
                  "maxW / maxH",
                  "BoxMaxSizeValue (none instead of auto) | { xs, sm, md, lg, xl }",
                  "None",
                ],
                [
                  "overflow / overflowX / overflowY",
                  "'auto' | 'hidden' | 'scroll' | 'visible'",
                  "None",
                ],
                ["position", "'static' | 'relative' | 'absolute' | 'fixed' | 'sticky'", "None"],
                ["top / right / bottom / left", "0 | 'auto'", "None"],
                ["inset", "0", "None"],
                ["zIndex", "0 | 10 | 20 | 30 | 40 | 50 | auto | dropdown | modal | toast", "None"],
                [
                  "cursor",
                  "'default' | 'pointer' | 'text' | 'move' | 'grab' | 'not-allowed' | 'wait'",
                  "None",
                ],
                ["textAlign", "'start' | 'center' | 'end' | 'justify'", "None"],
                ["visuallyHidden", "boolean", "false"],
              ].map(([prop, type, def]) => (
                <tr key={prop} style={{ borderBottom: "1px solid var(--kx-border)" }}>
                  <td style={{ padding: "10px 14px", fontFamily: "monospace" }}>{prop}</td>
                  <td style={{ padding: "10px 14px", fontFamily: "monospace" }}>{type}</td>
                  <td style={{ padding: "10px 14px", fontFamily: "monospace" }}>{def}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
        <p style={{ marginTop: 10, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Box also accepts HTML props, a ref, and <code>data-*</code> attributes for the element.
          <code>ThemeProvider</code> can set <code>components.Box.defaultProps</code>. Flex, Stack,
          Grid and Container build on Box, so they share these props.
        </p>
      </section>
    </Stack>
  );
}
