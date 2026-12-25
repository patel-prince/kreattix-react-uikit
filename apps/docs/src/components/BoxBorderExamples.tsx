import { Box, Stack } from "@kreattix/react-ui";
import { ExampleCode } from "./ExampleCode";
import { appearanceGrid, appearanceLabel } from "./DemoCard";
import { BORDER_COLORS, BORDER_STYLES, BORDER_WIDTHS, BORDER_SIDES } from "./BoxExampleTokens";

export function BoxBorderExamples() {
  return (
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
            Colors use their exact theme tokens. Transparent keeps the border's width but hides its
            color.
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
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>Logical borders: LTR and RTL</h3>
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
  );
}
