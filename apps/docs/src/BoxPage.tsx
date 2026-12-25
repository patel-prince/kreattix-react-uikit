import { Box, Stack } from "@kreattix/react-ui";
import { BoxPlayground } from "./components/BoxPlayground";
import { BoxSpacingExamples } from "./components/BoxSpacingExamples";
import { BoxAppearanceExamples } from "./components/BoxAppearanceExamples";
import { BoxBorderExamples } from "./components/BoxBorderExamples";
import { BoxSizeExamples } from "./components/BoxSizeExamples";
import { BoxDisplayExamples } from "./components/BoxDisplayExamples";
import { BoxPositionExamples } from "./components/BoxPositionExamples";
import { BoxPolymorphicExamples, BoxAccessibilityExamples } from "./components/BoxSemanticExamples";

export function BoxPage() {
  return (
    <Stack gap={8}>
      <BoxPlayground />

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
