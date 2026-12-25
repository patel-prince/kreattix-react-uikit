import { useState } from "react";
import {
  Box,
  Flex,
  Stack,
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
import { BoxPositionExamples } from "./components/BoxPositionExamples";
import { BoxPolymorphicExamples, BoxAccessibilityExamples } from "./components/BoxSemanticExamples";
import {
  BoxDisplayExamples,
  DISPLAYS,
  TEXT_ALIGNS,
  CURSORS,
} from "./components/BoxDisplayExamples";

import {
  BGS,
  COLORS,
  RADII,
  SHADOWS,
  BORDER_COLORS,
  BORDER_STYLES,
  SPACES,
} from "./components/BoxExampleTokens";
import { BoxSpacingExamples } from "./components/BoxSpacingExamples";
import { BoxAppearanceExamples } from "./components/BoxAppearanceExamples";
import { BoxBorderExamples } from "./components/BoxBorderExamples";
import { BoxSizeExamples } from "./components/BoxSizeExamples";

const controlStyle = {
  padding: "6px 8px",
  borderRadius: 6,
  border: "1px solid var(--kx-border)",
  background: "var(--kx-bg)",
} as const;

export function BoxPage() {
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

      <BoxSpacingExamples />

      <BoxAppearanceExamples />

      <BoxBorderExamples />

      <BoxSizeExamples />

      <BoxDisplayExamples />

      <BoxPositionExamples />

      <BoxPolymorphicExamples />
      <BoxAccessibilityExamples />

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
                ["inset", "0 | 'auto'", "None"],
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
