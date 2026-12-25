import { Box, Stack, type BoxPosition, type BoxZIndex } from "@kreattix/react-ui";
import { DemoCard, appearanceGrid } from "./DemoCard";
import { ExampleCode } from "./ExampleCode";

const POSITION_MODES: BoxPosition[] = ["static", "relative", "absolute", "fixed", "sticky"];
const POSITION_DESCRIPTIONS: Record<BoxPosition, string> = {
  static: "Normal document flow",
  relative: "In flow; establishes a containing block",
  absolute: "Removed from flow; positioned in its container",
  fixed: "Stays at a fixed viewport position",
  sticky: "Sticks to an edge while scrolling",
};
const SIDES = ["top", "right", "bottom", "left"] as const;
const Z_VALUES: BoxZIndex[] = ["auto", 0, 10, 20, 30, 40, 50, "dropdown", "modal", "toast"];
const zLabel = (value: BoxZIndex) => (typeof value === "number" ? `{${value}}` : `"${value}"`);

function PositionPreview({ value }: { value: BoxPosition }) {
  const scroll = value === "sticky";
  const fixed = value === "fixed";
  const absolute = value === "absolute";
  return (
    <Box
      position="relative"
      h={200}
      border
      radius="xs"
      bg="surface-subtle"
      p={2}
      overflow={scroll ? "auto" : "hidden"}
      role={scroll ? "region" : undefined}
      aria-label={scroll ? "Sticky position example" : undefined}
      tabIndex={scroll ? 0 : undefined}
      style={fixed ? { transform: "translateZ(0)" } : undefined}
      data-position-frame=""
    >
      <Box bg="body" border p={2} radius="xs" mb={2}>
        Before
      </Box>
      <Box
        position={value}
        top={absolute || scroll ? 0 : undefined}
        right={fixed || absolute ? 0 : undefined}
        bottom={fixed ? 0 : undefined}
        bg="primary-subtle"
        color="text"
        border
        borderColor="primary"
        radius="xs"
        p={2}
        zIndex={scroll ? 10 : undefined}
        data-position-sample=""
      >
        {value}
      </Box>
      <Box bg="body" border p={2} radius="xs" mt={2}>
        After
      </Box>
      {scroll && (
        <Box h={300} p={2}>
          Scroll the region to see the sticky Box.
        </Box>
      )}
    </Box>
  );
}

function positionCode(value: BoxPosition) {
  if (value === "fixed")
    return '<Box position="fixed" bottom={0} right={0}>Fixed to viewport</Box>';
  if (value === "absolute")
    return '<Box position="relative" h={200}>\n  <Box position="absolute" top={0} right={0}>Absolute</Box>\n</Box>';
  if (value === "sticky")
    return '<Box h={200} overflowY="auto" tabIndex={0} role="region" aria-label="Sticky example">\n  <Box position="sticky" top={0} zIndex={10}>Sticky</Box>\n  <Box h={300}>Scroll content</Box>\n</Box>';
  return `<Box position="${value}" p={2} border bg="primary-subtle">Content</Box>`;
}

export function BoxPositionExamples() {
  return (
    <section data-kx-box-position="">
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
        Position, inset, and Z-index
      </h2>
      <Box as="p" color="muted" m={0} mb={3} style={{ fontSize: 13 }}>
        Control normal flow, containing blocks, edge offsets and stacking order.
      </Box>
      <Stack gap={5}>
        <Stack gap={3}>
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
            Position (position) - {POSITION_MODES.length} values
          </h3>
          <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
            Static is normal flow. Absolute and fixed are removed from flow. The fixed example uses
            a transformed preview container rather than overlaying this documentation page.
          </Box>
          <div style={appearanceGrid}>
            {POSITION_MODES.map((value) => (
              <DemoCard
                key={value}
                label={`position="${value}"`}
                description={POSITION_DESCRIPTIONS[value]}
                data-position-value={value}
              >
                <PositionPreview value={value} />
              </DemoCard>
            ))}
          </div>
          <ExampleCode code={POSITION_MODES.map(positionCode).join("\n\n")} />
        </Stack>

        <Stack gap={3}>
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
            Physical side offsets - 4 props
          </h3>
          <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
            Apply zero to anchor the chosen edge, or auto to let CSS determine that edge. Use a
            positioned container as the reference.
          </Box>
          <div style={appearanceGrid}>
            {SIDES.map((side) => (
              <DemoCard
                key={side}
                label={`${side}={0}`}
                description={`${side} edge; auto removes the explicit offset`}
                data-inset-side={side}
              >
                <Box
                  position="relative"
                  border
                  h={100}
                  radius="xs"
                  bg="surface-subtle"
                  data-offset-frame=""
                >
                  <Box
                    position="absolute"
                    {...{ [side]: 0 }}
                    bg="primary-subtle"
                    color="text"
                    border
                    borderColor="primary"
                    p={2}
                    radius="xs"
                    data-offset-sample=""
                    style={
                      side === "top" || side === "bottom"
                        ? { left: "50%", transform: "translateX(-50%)" }
                        : { top: "50%", transform: "translateY(-50%)" }
                    }
                  >
                    {side}
                  </Box>
                </Box>
              </DemoCard>
            ))}
          </div>
          <ExampleCode
            code={SIDES.map(
              (side) =>
                `<Box position="relative" h={100}>\n  <Box position="absolute" ${side}={0}>${side}</Box>\n  <Box position="absolute" ${side}="auto">Auto offset</Box>\n</Box>`,
            ).join("\n\n")}
          />
        </Stack>

        <Box border radius="md" p={4}>
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
            Inset shorthand and overrides
          </h3>
          <Box as="p" color="muted" mt={1} mb={3} style={{ fontSize: 13 }}>
            inset applies all four sides together. Use zero to fill the containing block, auto to
            reset its offsets, and a specific side to override the shorthand.
          </Box>
          <div style={appearanceGrid}>
            <DemoCard label="inset={0}" description="Fill the container">
              <Box
                position="relative"
                h={100}
                border
                radius="xs"
                bg="surface-subtle"
                data-testid="box-inset-frame"
              >
                <Box
                  position="absolute"
                  inset={0}
                  zIndex={10}
                  bg="primary-subtle"
                  p={2}
                  display="flex"
                  style={{ alignItems: "center", justifyContent: "center" }}
                  data-testid="box-inset-fill"
                >
                  Fill
                </Box>
              </Box>
            </DemoCard>
            <DemoCard label='inset="auto"' description="No forced offsets">
              <Box position="relative" h={100} border radius="xs" bg="surface-subtle" p={2}>
                <Box
                  position="absolute"
                  inset="auto"
                  bg="primary-subtle"
                  border
                  p={2}
                  radius="xs"
                  data-testid="box-inset-auto"
                >
                  Auto
                </Box>
              </Box>
            </DemoCard>
            <DemoCard label='inset={0} top="auto"' description="Top side overrides the shorthand">
              <Box
                position="relative"
                h={100}
                border
                radius="xs"
                bg="surface-subtle"
                data-testid="box-inset-override-frame"
              >
                <Box
                  position="absolute"
                  inset={0}
                  top="auto"
                  h={5}
                  bg="primary-subtle"
                  border
                  p={1}
                  textAlign="center"
                  data-testid="box-inset-override"
                >
                  Bottom only
                </Box>
              </Box>
            </DemoCard>
          </div>
          <ExampleCode
            code={`<Box position="relative" h={100}>\n  <Box position="absolute" inset={0}>Fill</Box>\n</Box>\n\n<Box position="relative" h={100}>\n  <Box position="absolute" inset="auto">Auto</Box>\n</Box>\n\n<Box position="relative" h={100}>\n  <Box position="absolute" inset={0} top="auto" h={5}>Bottom only</Box>\n</Box>`}
          />
        </Box>

        <Stack gap={3}>
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
            Z-index (zIndex) - {Z_VALUES.length} values
          </h3>
          <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
            Compare a highlighted layer with a reference layer of 20. A larger z-index places it
            above lower layers in the same stacking context; named values use shared theme tokens.
          </Box>
          <div style={appearanceGrid}>
            {Z_VALUES.map((value) => (
              <DemoCard key={value} label={`zIndex=${zLabel(value)}`} data-z-value={String(value)}>
                <Box
                  position="relative"
                  border
                  h={100}
                  radius="xs"
                  bg="surface-subtle"
                  style={{ isolation: "isolate" }}
                >
                  <Box
                    position="absolute"
                    top={0}
                    left={0}
                    zIndex={20}
                    w={100}
                    h={8}
                    bg="body"
                    border
                    radius="xs"
                    p={2}
                  >
                    Reference 20
                  </Box>
                  <Box
                    position="absolute"
                    bottom={0}
                    right={0}
                    zIndex={value}
                    w={100}
                    h={8}
                    bg="primary-subtle"
                    border
                    borderColor="primary"
                    radius="xs"
                    p={2}
                    data-z-sample=""
                    data-testid={value === "modal" ? "box-named-z" : undefined}
                  >
                    {String(value)}
                  </Box>
                </Box>
              </DemoCard>
            ))}
          </div>
          <ExampleCode
            code={Z_VALUES.map(
              (value) =>
                `<Box position="relative" h={100} style={{ isolation: "isolate" }}>\n  <Box position="absolute" top={0} left={0} zIndex={20} w={100} h={8}>Reference 20</Box>\n  <Box position="absolute" bottom={0} right={0} zIndex=${zLabel(value)} w={100} h={8}>${value}</Box>\n</Box>`,
            ).join("\n\n")}
          />
        </Stack>
      </Stack>
    </section>
  );
}
