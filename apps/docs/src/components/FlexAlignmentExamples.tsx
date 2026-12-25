import { Box, Flex } from "@kreattix/react-ui";
import { DemoCard, appearanceGrid } from "./DemoCard";
import { ExampleCode } from "./ExampleCode";
import { ALIGNS, JUSTIFIES } from "./FlexExampleTokens";

const alignItems = [
  { label: "A", p: 1, fontSize: 11 },
  { label: "B", p: 2, fontSize: 18 },
  { label: "C", p: 3, fontSize: 13 },
] as const;

export function FlexAlignmentExamples() {
  return (
    <section data-kx-flex-alignment="">
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Alignment and justify</h2>
      <Flex direction="column" gap={5}>
        <Flex direction="column" gap={3}>
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
            Cross-axis alignment (align) - 5 values
          </h3>
          <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
            In a row, align controls vertical alignment. Different item sizes make each alignment
            visible.
          </Box>
          <div style={appearanceGrid}>
            {ALIGNS.map((align) => (
              <DemoCard key={align} label={`align="${align}"`}>
                <Flex
                  align={align}
                  gap={1}
                  bg="surface-subtle"
                  p={2}
                  radius="xs"
                  style={{ height: 112 }}
                  data-align-sample={align}
                >
                  {alignItems.map(({ label, p, fontSize }) => (
                    <Box
                      key={label}
                      bg="primary-subtle"
                      border
                      radius="xs"
                      p={p}
                      style={{ fontSize }}
                    >
                      {label}
                    </Box>
                  ))}
                </Flex>
              </DemoCard>
            ))}
          </div>
          <ExampleCode
            code={ALIGNS.map(
              (align) =>
                `<Flex align="${align}" gap={1} bg="surface-subtle" p={2} radius="xs" style={{ height: 112 }}>\n` +
                alignItems
                  .map(
                    ({ label, p, fontSize }) =>
                      `  <Box bg="primary-subtle" border radius="xs" p={${p}} style={{ fontSize: ${fontSize} }}>${label}</Box>`,
                  )
                  .join("\n") +
                "\n</Flex>",
            ).join("\n\n")}
          />
        </Flex>
        <Flex direction="column" gap={3}>
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
            Main-axis alignment (justify) - 6 values
          </h3>
          <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
            Justify distributes available space along the main axis. Start and end follow the
            writing direction.
          </Box>
          <div style={appearanceGrid}>
            {JUSTIFIES.map((justify) => (
              <DemoCard key={justify} label={`justify="${justify}"`}>
                <Flex
                  justify={justify}
                  gap={1}
                  bg="surface-subtle"
                  p={2}
                  radius="xs"
                  data-justify-sample={justify}
                >
                  {["A", "B", "C"].map((label) => (
                    <Box key={label} bg="primary-subtle" border radius="xs" p={1}>
                      {label}
                    </Box>
                  ))}
                </Flex>
              </DemoCard>
            ))}
          </div>
          <ExampleCode
            code={JUSTIFIES.map(
              (justify) =>
                `<Flex justify="${justify}" gap={1} bg="surface-subtle" p={2} radius="xs">\n` +
                ["A", "B", "C"]
                  .map(
                    (label) => `  <Box bg="primary-subtle" border radius="xs" p={1}>${label}</Box>`,
                  )
                  .join("\n") +
                "\n</Flex>",
            ).join("\n\n")}
          />
        </Flex>
        <DemoCard
          label='direction="column" align="center" justify="between"'
          description="The main axis becomes vertical and the cross axis horizontal."
        >
          <Flex
            direction="column"
            align="center"
            justify="between"
            bg="surface-subtle"
            p={2}
            radius="xs"
            style={{ height: 144 }}
            data-testid="flex-column-alignment"
          >
            <Box bg="primary-subtle" border p={2} radius="xs">
              Start
            </Box>
            <Box bg="primary-subtle" border p={2} radius="xs">
              End
            </Box>
          </Flex>
        </DemoCard>
        <ExampleCode
          code={
            '<Flex direction="column" align="center" justify="between" bg="surface-subtle" p={2} radius="xs" style={{ height: 144 }}>\n  <Box bg="primary-subtle" border p={2} radius="xs">Start</Box>\n  <Box bg="primary-subtle" border p={2} radius="xs">End</Box>\n</Flex>'
          }
        />
      </Flex>
    </section>
  );
}
