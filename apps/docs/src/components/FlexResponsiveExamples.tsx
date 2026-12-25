import { Box, Flex } from "@kreattix/react-ui";
import { DemoCard, appearanceGrid } from "./DemoCard";
import { ExampleCode } from "./ExampleCode";

function Items() {
  return (
    <>
      {["A", "B", "C"].map((label) => (
        <Box key={label} bg="primary-subtle" border radius="xs" p={1}>
          {label}
        </Box>
      ))}
    </>
  );
}
const children = ["A", "B", "C"]
  .map((label) => `  <Box bg="primary-subtle" border radius="xs" p={1}>${label}</Box>`)
  .join("\n");

export function FlexResponsiveExamples() {
  return (
    <section data-kx-flex-responsive="">
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Responsive behavior</h2>
      <Box as="p" color="muted" m={0} mb={3} style={{ fontSize: 13 }}>
        Responsive direction and gap use mobile-first viewport breakpoints. Unspecified breakpoints
        retain the previous value; nested Flex containers do not inherit these settings.
      </Box>
      <div style={appearanceGrid}>
        <DemoCard
          label="Responsive direction and gap"
          description="xs: column / 1; sm: row / 2; md: row / 0; lg: row-reverse / 4; xl: row / 6."
        >
          <Flex
            direction={{ xs: "column", sm: "row", lg: "row-reverse", xl: "row" }}
            gap={{ xs: 1, sm: 2, md: 0, lg: 4, xl: 6 }}
            bg="surface-subtle"
            radius="xs"
            p={2}
            overflowX="auto"
            data-testid="flex-responsive-layout"
          >
            <Items />
          </Flex>
        </DemoCard>
        <DemoCard
          label="Nested gap and axis override"
          description="Child starts at zero gap; md: gap 4, but rowGap remains zero."
        >
          <Flex
            gap={{ xs: 6, md: 8 }}
            bg="surface-subtle"
            radius="xs"
            p={2}
            data-testid="flex-gap-parent"
          >
            <Flex gap={{ md: 4 }} rowGap={0} wrap="wrap" data-testid="flex-gap-child">
              <Items />
            </Flex>
          </Flex>
        </DemoCard>
      </div>
      <ExampleCode
        code={
          '<Flex direction={{ xs: "column", sm: "row", lg: "row-reverse", xl: "row" }} gap={{ xs: 1, sm: 2, md: 0, lg: 4, xl: 6 }} bg="surface-subtle" radius="xs" p={2} overflowX="auto">\n' +
          children +
          '\n</Flex>\n\n<Flex gap={{ xs: 6, md: 8 }} bg="surface-subtle" radius="xs" p={2}>\n  <Flex gap={{ md: 4 }} rowGap={0} wrap="wrap">\n' +
          children
            .split("\n")
            .map((line) => "  " + line)
            .join("\n") +
          "\n  </Flex>\n</Flex>"
        }
      />
    </section>
  );
}
