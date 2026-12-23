import { useState } from "react";
import {
  Box,
  Flex,
  Stack,
  type BoxBg,
  type BoxBorderColor,
  type BoxBorderStyle,
  type BoxColor,
  type BoxCursor,
  type BoxDisplay,
  type BoxRadius,
  type BoxShadow,
  type BoxSpace,
  type BoxTextAlign,
} from "@kreattix/react-ui";
import { ExampleCode } from "./components/ExampleCode";

const BGS: BoxBg[] = ["body", "surface", "surface-alt", "primary", "primary-alt", "transparent"];
const COLORS: BoxColor[] = [
  "text",
  "muted",
  "primary",
  "success",
  "warning",
  "danger",
  "info",
  "inverse",
];
const RADII: BoxRadius[] = ["none", "sm", "md", "lg", "xl", "2xl", "3xl", "full"];
const SHADOWS: BoxShadow[] = ["none", "sm", "md", "lg"];
const DISPLAYS: BoxDisplay[] = ["block", "inline-block", "flex", "inline-flex", "grid", "none"];
const BORDER_COLORS: BoxBorderColor[] = [
  "primary",
  "success",
  "warning",
  "danger",
  "info",
  "text",
];
const BORDER_STYLES: BoxBorderStyle[] = ["solid", "dashed", "dotted"];
const CURSORS: BoxCursor[] = ["default", "pointer", "text", "move", "grab", "not-allowed", "wait"];
const TEXT_ALIGNS: BoxTextAlign[] = ["start", "center", "end", "justify"];
const SPACES: BoxSpace[] = [0, 1, 2, 3, 4, 5, 6, 8, 10, 12];

const controlStyle = {
  padding: "6px 8px",
  borderRadius: 6,
  border: "1px solid var(--kx-border)",
  background: "var(--kx-bg)",
} as const;

export function BoxPage() {
  const [asTag, setAsTag] = useState<"div" | "section" | "article" | "aside" | "span">("div");
  const [p, setP] = useState<BoxSpace | "">("");
  const [m, setM] = useState<BoxSpace | "">("");
  const [bg, setBg] = useState<BoxBg | "">("");
  const [color, setColor] = useState<BoxColor | "">("");
  const [radius, setRadius] = useState<BoxRadius | "">("");
  const [shadow, setShadow] = useState<BoxShadow | "">("");
  const [border, setBorder] = useState(false);
  const [borderColor, setBorderColor] = useState<BoxBorderColor | "">("");
  const [borderStyle, setBorderStyle] = useState<BoxBorderStyle | "">("");
  const [display, setDisplay] = useState<BoxDisplay | "">("");
  const [textAlign, setTextAlign] = useState<BoxTextAlign | "">("");
  const [cursor, setCursor] = useState<BoxCursor | "">("");

  const propsList = [
    asTag !== "div" ? `as="${asTag}"` : "",
    p !== "" ? `p={${p}}` : "",
    m !== "" ? `m={${m}}` : "",
    bg ? `bg="${bg}"` : "",
    color ? `color="${color}"` : "",
    radius ? `radius="${radius}"` : "",
    shadow ? `shadow="${shadow}"` : "",
    border ? "border" : "",
    borderColor ? `borderColor="${borderColor}"` : "",
    borderStyle ? `borderStyle="${borderStyle}"` : "",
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
                  setP(e.target.value === "" ? "" : (Number(e.target.value) as BoxSpace))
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
              <span style={{ fontWeight: 500 }}>Margin (m)</span>
              <select
                value={m}
                onChange={(e) =>
                  setM(e.target.value === "" ? "" : (Number(e.target.value) as BoxSpace))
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
              <input type="checkbox" checked={border} onChange={(e) => setBorder(e.target.checked)} />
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
          </Stack>
        </Box>
        <ExampleCode code={code} />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Spacing</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Use <code>p</code>, <code>px</code>, <code>py</code>, <code>pt</code>, <code>pr</code>,{" "}
          <code>pb</code>, <code>pl</code> for padding and the same keys with <code>m</code> for
          margin. Every spacing prop also takes a responsive object with <code>xs</code>,{" "}
          <code>sm</code>, <code>md</code>, <code>lg</code> and <code>xl</code> keys.
        </p>
        <Flex gap={3} wrap="wrap" align="center" p={3} data-kx-box-spacing="">
          <Box p={4} bg="primary-alt" radius="md">
            p=4
          </Box>
          <Box p={2} bg="primary-alt" radius="md">
            p=2
          </Box>
          <Box px={4} py={2} bg="primary-alt" radius="md">
            px=4 py=2
          </Box>
          <Box m={2} p={2} border radius="md">
            m=2 p=2
          </Box>
          <Box p={{ xs: 2, md: 4, xl: 10 }} bg="primary-alt" radius="md">
            responsive p
          </Box>
        </Flex>
        <ExampleCode
          code={`<Box p={4} bg="primary-alt" radius="md">p=4</Box>\n<Box px={4} py={2} bg="primary-alt" radius="md">px=4 py=2</Box>\n<Box p={{ xs: 2, md: 4, xl: 10 }}>Responsive padding</Box>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Surfaces, text, radius, and shadow</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Set <code>bg</code>, <code>color</code>, <code>radius</code> and <code>shadow</code> with
          theme tokens. <code>bg="primary"</code> uses the inverse text color, and color tokens
          keep contrast in light and dark mode.
        </p>
        <Flex gap={4} wrap="wrap" align="center" p={3} data-kx-box-surfaces="">
          {BGS.map((item) => (
            <Box
              key={item}
              bg={item}
              color={item === "primary" ? "inverse" : undefined}
              p={4}
              radius="md"
              border
              style={{ minWidth: 120 }}
            >
              bg {item}
            </Box>
          ))}
          {COLORS.map((c) => (
            <Box key={c} color={c} bg={c === "inverse" ? "primary" : undefined} p={2} radius="md">
              color {c}
            </Box>
          ))}
        </Flex>
        <Flex gap={4} wrap="wrap" align="center" p={3}>
          {RADII.map((r) => (
            <Box key={r} radius={r} border p={3}>
              radius {r}
            </Box>
          ))}
          {SHADOWS.map((s) => (
            <Box key={s} shadow={s} bg="body" radius="md" p={3}>
              shadow {s}
            </Box>
          ))}
        </Flex>
        <ExampleCode
          code={`<Box bg="surface" color="muted" radius="md" shadow="sm" p={4}>\n  Surface box\n</Box>\n<Box bg="primary" color="inverse" radius="md" p={4}>\n  Primary box\n</Box>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Borders</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Use <code>border</code> or one side at a time. Set <code>borderColor</code> and{" "}
          <code>borderStyle</code> on every side. <code>borderStart</code> and{" "}
          <code>borderEnd</code> flip side in RTL.
        </p>
        <Flex gap={4} wrap="wrap" align="center" p={3} data-kx-box-borders="">
          <Box border p={3} radius="md">
            Default border
          </Box>
          <Box border borderColor="primary" p={3} radius="md">
            Primary border
          </Box>
          <Box border borderColor="success" borderStyle="dashed" p={3} radius="md">
            Dashed border
          </Box>
          <Box border borderColor="danger" borderStyle="dotted" p={3} radius="md">
            Dotted border
          </Box>
          <Box borderTop borderBottom p={3} radius="md">
            Top and bottom
          </Box>
          <Box borderStart borderColor="info" p={3} radius="md">
            borderStart LTR
          </Box>
          <Box dir="rtl" borderStart borderColor="info" p={3} radius="md">
            borderStart RTL
          </Box>
          <Box dir="rtl" borderEnd borderColor="warning" p={3} radius="md">
            borderEnd RTL
          </Box>
        </Flex>
        <ExampleCode
          code={`<Box border borderColor="primary" radius="md" p={3}>Primary border</Box>\n<Box border borderColor="danger" borderStyle="dashed" radius="md" p={3}>Dashed</Box>\n<Box dir="rtl" borderStart borderColor="info" p={3}>RTL start border</Box>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Sizes and overflow</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Set <code>w</code>, <code>h</code>, <code>minW</code>, <code>maxW</code>,{" "}
          <code>minH</code> and <code>maxH</code> with pixel tokens, breakpoint sizes, or{" "}
          <code>full</code>, <code>auto</code> and <code>screen</code>.
        </p>
        <Flex gap={4} wrap="wrap" align="end" p={3} data-kx-box-sizes="">
          <Box
            w={100}
            h={48}
            bg="primary-alt"
            radius="md"
            display="flex"
            style={{ alignItems: "center", justifyContent: "center" }}
          >
            w=100 h=48
          </Box>
          <Box minW={100} minH={64} border radius="md" p={2}>
            minW=100 minH=64
          </Box>
          <Box maxW={200} border radius="md" p={2} overflow="hidden">
            maxW=200 with overflow hidden and more text
          </Box>
          <Box w={200} h={64} border radius="md" p={2} overflowY="auto" tabIndex={0}>
            Scroll area with a long line of text that needs more space than the fixed height.
          </Box>
          <Box w="full" maxW={200} border radius="md" p={2}>
            w=full maxW=200
          </Box>
        </Flex>
        <ExampleCode
          code={`<Box w={120} h={48} bg="primary-alt" radius="md">Fixed</Box>\n<Box maxW={160} overflow="hidden" p={2}>Clipped text</Box>\n<Box w="full" maxW={240} p={2}>Full width with a max</Box>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Display, alignment, and cursor</h2>
        <Stack gap={3} p={3} data-kx-box-display="">
          <Box border radius="md" p={3}>
            <Box display="inline-block" p={2} bg="primary-alt" radius="md">
              inline-block
            </Box>{" "}
            <Box display="inline-block" p={2} bg="primary-alt" radius="md">
              inline-block
            </Box>{" "}
            <Box display="inline-flex" p={2} bg="primary-alt" radius="md">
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
          and <code>left</code> (<code>0</code> or <code>auto</code>), <code>inset={"{"}0{"}"}</code>,
          and <code>zIndex</code>.
        </p>
        <Flex gap={4} wrap="wrap" p={3} data-kx-box-position="">
          <Box position="relative" w={200} h={100} border radius="md" overflow="hidden">
            <Box position="absolute" top={0} left={0} p={2} bg="primary-alt" radius="sm">
              top / left
            </Box>
            <Box position="absolute" bottom={0} right={0} p={2} bg="primary-alt" radius="sm">
              bottom / right
            </Box>
          </Box>
          <Box position="relative" w={200} h={100} border radius="md" overflow="hidden">
            <Box
              position="absolute"
              inset={0}
              zIndex={10}
              p={2}
              bg="primary-alt"
              radius="sm"
              display="flex"
              style={{ alignItems: "center", justifyContent: "center" }}
            >
              inset 0 + zIndex 10
            </Box>
          </Box>
        </Flex>
        <ExampleCode
          code={`<Box position="relative" h={120}>\n  <Box position="absolute" top={0} left={0} p={2}>top / left</Box>\n  <Box position="absolute" inset={0} zIndex={10} p={2}>inset 0</Box>\n</Box>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Polymorphic element</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Set <code>as</code> to change the element. Use <code>asChild</code> to move the Box
          classes and styles onto a single child element. Box merges the child classes, styles,
          and ref.
        </p>
        <Stack gap={3} p={3} border radius="md" data-kx-box-as="">
          <Box as="section" p={2} bg="primary-alt" radius="md">
            as="section"
          </Box>
          <Box as="article" p={2} bg="primary-alt" radius="md">
            as="article"
          </Box>
          <Box as="aside" p={2} bg="primary-alt" radius="md">
            as="aside"
          </Box>
          <Box as="span" p={2} bg="primary-alt" radius="md">
            as="span"
          </Box>
          <Box asChild p={3} bg="primary-alt" radius="md">
            <a href="#box">asChild link</a>
          </Box>
        </Stack>
        <ExampleCode
          code={`<Box as="section" p={4}>Section content</Box>\n<Box asChild p={2} bg="primary-alt" radius="md">\n  <a href="/home">Home link</a>\n</Box>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Visually hidden</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Set <code>visuallyHidden</code> to hide content on screen but keep it for screen
          readers. The text stays in the page and in the accessibility tree.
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
                ["children", "ReactNode", "—"],
                ["as", "ElementType", "'div'"],
                ["asChild", "boolean", "false"],
                ["p / px / py / pt / pr / pb / pl", "BoxSpace | { xs, sm, md, lg, xl }", "—"],
                ["m / mx / my / mt / mr / mb / ml", "BoxSpace | { xs, sm, md, lg, xl }", "—"],
                [
                  "bg",
                  "'body' | 'surface' | 'surface-alt' | 'primary' | 'primary-alt' | 'transparent'",
                  "—",
                ],
                [
                  "color",
                  "'text' | 'muted' | 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'inverse'",
                  "—",
                ],
                ["radius", "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | 'full'", "—"],
                ["shadow", "'none' | 'sm' | 'md' | 'lg'", "—"],
                ["border", "boolean", "false"],
                ["borderTop / borderRight / borderBottom / borderLeft", "boolean", "false"],
                ["borderStart / borderEnd", "boolean", "false"],
                [
                  "borderColor",
                  "'primary' | 'success' | 'warning' | 'danger' | 'info' | 'text' | 'transparent'",
                  "—",
                ],
                ["borderStyle", "'solid' | 'dashed' | 'dotted' | 'none'", "'solid'"],
                [
                  "display",
                  "'block' | 'inline-block' | 'flex' | 'inline-flex' | 'grid' | 'none'",
                  "—",
                ],
                [
                  "w / h / minW / maxW / minH / maxH",
                  "'screen' | 'full' | 'auto' | 'xs'..'2xl' | 0 | 8..80 | 100..1000",
                  "—",
                ],
                ["overflow / overflowX / overflowY", "'auto' | 'hidden' | 'scroll' | 'visible'", "—"],
                ["position", "'static' | 'relative' | 'absolute' | 'fixed' | 'sticky'", "—"],
                ["top / right / bottom / left", "0 | 'auto'", "—"],
                ["inset", "0", "—"],
                ["zIndex", "0 | 10 | 20 | 30 | 40 | 50 | 'auto'", "—"],
                [
                  "cursor",
                  "'default' | 'pointer' | 'text' | 'move' | 'grab' | 'not-allowed' | 'wait'",
                  "—",
                ],
                ["textAlign", "'start' | 'center' | 'end' | 'justify'", "—"],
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
