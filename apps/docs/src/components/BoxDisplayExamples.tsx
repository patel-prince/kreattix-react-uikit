import { Box, Stack, type BoxDisplay, type BoxCursor, type BoxTextAlign } from "@kreattix/react-ui";
import { DemoCard, appearanceGrid } from "./DemoCard";
import { ExampleCode } from "./ExampleCode";

export const DISPLAYS: BoxDisplay[] = [
  "block",
  "inline",
  "inline-block",
  "flex",
  "inline-flex",
  "grid",
  "inline-grid",
  "none",
];
export const CURSORS: BoxCursor[] = [
  "default",
  "pointer",
  "text",
  "move",
  "grab",
  "not-allowed",
  "wait",
];
export const TEXT_ALIGNS: BoxTextAlign[] = ["start", "center", "end", "justify"];

const DISPLAY_DESCRIPTIONS: Record<BoxDisplay, string> = {
  block: "Starts a new line",
  inline: "Follows inline text",
  "inline-block": "Inline outer box",
  flex: "Block flex container",
  "inline-flex": "Inline flex container",
  grid: "Block grid container",
  "inline-grid": "Inline grid container",
  none: "Removed from layout",
};
const CURSOR_DESCRIPTIONS: Record<BoxCursor, string> = {
  default: "Default arrow",
  pointer: "Interactive pointer",
  text: "Text selection",
  move: "Move object",
  grab: "Grab handle",
  "not-allowed": "Unavailable action",
  wait: "Busy indicator",
};

const ALIGNMENT_SAMPLE_TEXT = "A short paragraph shows how text lines align inside this Box.";
const DIRECTIONS = ["ltr", "rtl"] as const;
const LOGICAL_ALIGNMENTS = ["start", "end"] as const;

export function BoxDisplayExamples() {
  return (
    <section data-kx-box-display="">
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
        Display, alignment, and cursor
      </h2>
      <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
        Control how the Box participates in layout, how its text aligns, and how the pointer appears
        on hover.
      </p>
      <Stack gap={5}>
        <Stack gap={3}>
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
            Display (display) - {DISPLAYS.length} values
          </h3>
          <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
            Compare the placement of the highlighted Box between its siblings. Flex and grid arrange
            the two items; inline variants stay in the surrounding text flow.
          </Box>
          <div style={appearanceGrid}>
            {DISPLAYS.map((value) => (
              <DemoCard
                key={value}
                label={`display="${value}"`}
                description={DISPLAY_DESCRIPTIONS[value]}
                data-display-value={value}
              >
                <Box bg="surface-subtle" p={2} radius="xs" style={{ minHeight: 116, fontSize: 12 }}>
                  <Box as="span" bg="body" border p={1} radius="xs">
                    Before
                  </Box>{" "}
                  <Box
                    as="span"
                    display={value}
                    bg="primary-subtle"
                    color="text"
                    border
                    borderColor="primary"
                    p={1}
                    radius="xs"
                    style={{ gap: 4, gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}
                    data-display-sample=""
                  >
                    <Box as="span" display="inline-block" bg="body" border p={1} radius="xs">
                      A
                    </Box>{" "}
                    <Box as="span" display="inline-block" bg="body" border p={1} radius="xs">
                      B
                    </Box>
                  </Box>{" "}
                  <Box as="span" bg="body" border p={1} radius="xs">
                    After
                  </Box>
                </Box>
              </DemoCard>
            ))}
          </div>
          <ExampleCode
            code={DISPLAYS.map(
              (value) =>
                `<Box as="span" bg="body" border p={1} radius="xs">Before</Box>\n<Box as="span" display="${value}" bg="primary-subtle" color="text" border borderColor="primary" p={1} radius="xs" style={{ gap: 4, gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>\n  <Box as="span" display="inline-block" bg="body" border p={1} radius="xs">A</Box>\n  <Box as="span" display="inline-block" bg="body" border p={1} radius="xs">B</Box>\n</Box>\n<Box as="span" bg="body" border p={1} radius="xs">After</Box>`,
            ).join("\n\n")}
          />
        </Stack>

        <Box border radius="md" p={4}>
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>Responsive display</h3>
          <Box as="p" color="muted" mt={1} mb={3} style={{ fontSize: 13 }}>
            Use responsive values to switch layout or visibility at a breakpoint. Resize the
            viewport to see how these two Boxes change.
          </Box>
          <div style={appearanceGrid}>
            <DemoCard label="block to flex">
              <Box
                display={{ xs: "block", md: "flex" }}
                bg="primary-subtle"
                border
                radius="xs"
                p={2}
                style={{ gap: 8 }}
                data-testid="box-responsive-display"
              >
                <Box bg="body" border p={2} radius="xs">
                  A
                </Box>
                <Box bg="body" border p={2} radius="xs">
                  B
                </Box>
              </Box>
            </DemoCard>
            <DemoCard label="none to block">
              <Box bg="surface-subtle" radius="xs" p={2}>
                <Box
                  display={{ xs: "none", md: "block" }}
                  bg="info-subtle"
                  p={2}
                  radius="xs"
                  data-testid="box-responsive-visible"
                >
                  Visible at md+
                </Box>
                <Box bg="body" border p={2} radius="xs">
                  Always visible
                </Box>
              </Box>
            </DemoCard>
          </div>
          <ExampleCode
            code={`<Box display={{ xs: "block", md: "flex" }} bg="primary-subtle" border radius="xs" p={2} style={{ gap: 8 }}>\n  <Box bg="body" border p={2} radius="xs">A</Box>\n  <Box bg="body" border p={2} radius="xs">B</Box>\n</Box>\n\n<Box display={{ xs: "none", md: "block" }} bg="info-subtle" p={2} radius="xs">Visible at md+</Box>`}
          />
        </Box>

        <Stack gap={3}>
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
            Text alignment (textAlign) - {TEXT_ALIGNS.length} values
          </h3>
          <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
            Text alignment affects inline content, not the alignment of flex or grid items. Start
            and end follow the text direction.
          </Box>
          <div style={appearanceGrid}>
            {TEXT_ALIGNS.map((value) => (
              <DemoCard key={value} label={`textAlign="${value}"`} data-text-align={value}>
                <Box
                  textAlign={value}
                  bg="surface-subtle"
                  border
                  radius="xs"
                  p={3}
                  style={{ minHeight: 100 }}
                  data-align-sample=""
                >
                  {ALIGNMENT_SAMPLE_TEXT}
                </Box>
              </DemoCard>
            ))}
          </div>
          <ExampleCode
            code={TEXT_ALIGNS.map(
              (value) =>
                `<Box textAlign="${value}" bg="surface-subtle" border radius="xs" p={3} style={{ minHeight: 100 }}>${ALIGNMENT_SAMPLE_TEXT}</Box>`,
            ).join("\n")}
          />
        </Stack>

        <Box border radius="md" p={4}>
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
            Logical text alignment: LTR and RTL
          </h3>
          <Box as="p" color="muted" mt={1} mb={3} style={{ fontSize: 13 }}>
            The same start and end values align to opposite physical sides in RTL.
          </Box>
          <div style={appearanceGrid}>
            {DIRECTIONS.flatMap((direction) =>
              LOGICAL_ALIGNMENTS.map((value) => (
                <DemoCard key={direction + value} label={`${direction.toUpperCase()} - ${value}`}>
                  <Box
                    dir={direction}
                    textAlign={value}
                    bg="surface-subtle"
                    border
                    radius="xs"
                    p={3}
                    data-align-direction={direction + "-" + value}
                  >
                    Text alignment
                  </Box>
                </DemoCard>
              )),
            )}
          </div>
          <ExampleCode
            code={DIRECTIONS.flatMap((direction) =>
              LOGICAL_ALIGNMENTS.map(
                (value) =>
                  `<Box dir="${direction}" textAlign="${value}" bg="surface-subtle" border radius="xs" p={3}>Text alignment</Box>`,
              ),
            ).join("\n")}
          />
        </Box>

        <Stack gap={3}>
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
            Cursor (cursor) - {CURSORS.length} values
          </h3>
          <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
            Hover each sample to see the cursor. A pointer cursor alone does not make a Box
            clickable, focusable, draggable or disabled.
          </Box>
          <div style={appearanceGrid}>
            {CURSORS.map((value) => (
              <DemoCard
                key={value}
                label={`cursor="${value}"`}
                description={CURSOR_DESCRIPTIONS[value]}
                data-cursor-value={value}
              >
                <Box
                  cursor={value}
                  bg="primary-subtle"
                  color="text"
                  border
                  radius="xs"
                  p={3}
                  textAlign="center"
                  data-cursor-sample=""
                >
                  Hover here
                </Box>
              </DemoCard>
            ))}
          </div>
          <ExampleCode
            code={CURSORS.map(
              (value) =>
                `<Box cursor="${value}" bg="primary-subtle" color="text" border radius="xs" p={3} textAlign="center">Hover here</Box>`,
            ).join("\n")}
          />
        </Stack>

        <Box border radius="md" p={4}>
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>Default behavior</h3>
          <Box as="p" color="muted" mt={1} mb={3} style={{ fontSize: 13 }}>
            Without these props, display follows the rendered HTML element, while text-align and
            cursor follow the surrounding layout and inherit normally.
          </Box>
          <Box bg="surface-subtle" p={2} radius="xs">
            <Box bg="body" border p={2} data-testid="box-display-default">
              Default div
            </Box>
          </Box>
          <ExampleCode code={'<Box bg="body" border p={2}>Default div</Box>'} />
        </Box>
      </Stack>
    </section>
  );
}
