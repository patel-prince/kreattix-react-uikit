import { Box, Flex, type FlexDirection } from "@kreattix/react-ui";
import { DemoCard, appearanceGrid } from "./DemoCard";
import { ExampleCode } from "./ExampleCode";

import { DIRECTIONS } from "./FlexExampleTokens";
const DESCRIPTIONS: Record<FlexDirection, string> = {
  row: "Horizontal, from start to end",
  "row-reverse": "Horizontal, reversed",
  column: "Vertical, from top to bottom",
  "column-reverse": "Vertical, reversed",
};

function DirectionItems() {
  return (
    <>
      {["1", "2", "3"].map((value) => (
        <Box key={value} bg="primary-subtle" border radius="xs" p={2} textAlign="center">
          {value}
        </Box>
      ))}
    </>
  );
}

const itemCode = ["1", "2", "3"]
  .map(
    (value) =>
      '  <Box bg="primary-subtle" border radius="xs" p={2} textAlign="center">' + value + "</Box>",
  )
  .join("\n");

function DirectionSample({ direction }: { direction?: FlexDirection }) {
  return (
    <Flex
      direction={direction}
      align="start"
      gap={2}
      bg="surface-subtle"
      radius="xs"
      p={2}
      style={{ minHeight: 148 }}
      data-direction-sample={direction ?? "default"}
    >
      <DirectionItems />
    </Flex>
  );
}

function InlineSample({ inline }: { inline: boolean }) {
  return (
    <Box bg="surface-subtle" radius="xs" p={2} style={{ minHeight: 116, fontSize: 12 }}>
      Before{" "}
      <Flex
        as="span"
        inline={inline}
        gap={1}
        p={1}
        bg="primary-subtle"
        radius="xs"
        data-inline-sample={String(inline)}
      >
        <Box as="span" bg="body" border radius="xs" p={1}>
          A
        </Box>
        <Box as="span" bg="body" border radius="xs" p={1}>
          B
        </Box>
      </Flex>{" "}
      After
    </Box>
  );
}

export function FlexDirectionExamples() {
  return (
    <section data-kx-flex-direction="">
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Direction and inline</h2>
      <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
        Choose the main axis and the visual order of children. Row and row-reverse follow the
        writing direction; reversing an axis does not change DOM order.
      </p>
      <Flex direction="column" gap={5}>
        <Flex direction="column" gap={3}>
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
            Direction (direction) - 4 values
          </h3>
          <div style={appearanceGrid}>
            {DIRECTIONS.map((direction) => (
              <DemoCard
                key={direction}
                label={`direction="${direction}"`}
                description={DESCRIPTIONS[direction]}
              >
                <DirectionSample direction={direction} />
              </DemoCard>
            ))}
          </div>
          <ExampleCode
            code={DIRECTIONS.map(
              (direction) =>
                '<Flex direction="' +
                direction +
                '" align="start" gap={2} bg="surface-subtle" radius="xs" p={2} style={{ minHeight: 148 }}>\n' +
                itemCode +
                "\n</Flex>",
            ).join("\n\n")}
          />
        </Flex>
        <Flex direction="column" gap={3}>
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>Inline (inline)</h3>
          <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
            Flex is block-level by default. Inline Flex participates in the surrounding text flow.
          </Box>
          <div style={appearanceGrid}>
            {[false, true].map((inline) => (
              <DemoCard
                key={String(inline)}
                label={inline ? "inline" : "inline={false}"}
                description={inline ? "Stays alongside surrounding text" : "Starts on its own line"}
              >
                <InlineSample inline={inline} />
              </DemoCard>
            ))}
          </div>
          <ExampleCode
            code={[false, true]
              .map(
                (inline) =>
                  'Before{" "}\n<Flex as="span" inline={' +
                  inline +
                  '} gap={1} p={1} bg="primary-subtle" radius="xs">\n  <Box as="span" bg="body" border radius="xs" p={1}>A</Box>\n  <Box as="span" bg="body" border radius="xs" p={1}>B</Box>\n</Flex>{" "}After',
              )
              .join("\n\n")}
          />
        </Flex>
        <Flex direction="column" gap={3}>
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
            Default and nested responsive direction
          </h3>
          <div style={appearanceGrid}>
            <DemoCard
              label="Default direction"
              description="Without a direction prop, Flex uses row."
            >
              <DirectionSample />
            </DemoCard>
            <DemoCard
              label="direction={{ md: 'column' }}"
              description="Row before md, column from md onward. The parent does not affect the child direction."
            >
              <Flex
                direction={{ xs: "column-reverse", md: "row-reverse" }}
                bg="surface-subtle"
                p={2}
                radius="xs"
                data-testid="flex-responsive-parent"
              >
                <Flex
                  direction={{ md: "column" }}
                  gap={2}
                  align="start"
                  data-testid="flex-responsive-child"
                >
                  <DirectionItems />
                </Flex>
              </Flex>
            </DemoCard>
          </div>
          <ExampleCode
            code={
              '<Flex direction={{ xs: "column-reverse", md: "row-reverse" }} bg="surface-subtle" p={2} radius="xs">\n  <Flex direction={{ md: "column" }} gap={2} align="start">\n' +
              itemCode
                .split("\n")
                .map((line) => "  " + line)
                .join("\n") +
              "\n  </Flex>\n</Flex>"
            }
          />
        </Flex>
      </Flex>
    </section>
  );
}
