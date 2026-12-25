import { Box, Stack, type BoxRadius } from "@kreattix/react-ui";
import { ExampleCode } from "./ExampleCode";
import { appearanceGrid, appearanceLabel } from "./DemoCard";
import { BGS, COLORS, RAW_STATUS_COLORS, RADII, SHADOWS } from "./BoxExampleTokens";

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

export function BoxAppearanceExamples() {
  return (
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
            Solid semantic surfaces automatically choose a foreground. Subtle surfaces use the theme
            text color. Transparent reveals the surface behind the Box.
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
            meet text contrast requirements. The -text variants are tuned for readable labels on the
            default light and dark surfaces. Inverse uses the current theme's body color on the
            opposite surface.
          </Box>
          <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
            <strong>Custom themes and contrast:</strong> Box keeps foreground and background choices
            independent. When overriding theme colors or pairing bg and color, choose a suitable
            combination and verify contrast against the actual rendered surface (at least 4.5:1 for
            normal text). No text token guarantees contrast on every custom background.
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
            Elevation uses the shared shadow scale, with stronger shadows in dark mode. Compare the
            same surface and shape at every level.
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
            With no appearance props, Box keeps the parent's foreground and lets its background show
            through.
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
  );
}
