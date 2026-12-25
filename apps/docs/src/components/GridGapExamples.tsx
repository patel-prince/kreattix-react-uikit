import { Box, Flex, Grid, type GridGapValue } from "@kreattix/react-ui";
import { DemoCard, appearanceGrid } from "./DemoCard";
import { ExampleCode } from "./ExampleCode";
export const GAPS: readonly GridGapValue[] = [0, 1, 2, 3, 4, 5, 6, 8, 10, 12];
const labels = ["A", "B", "C", "D"];
function Items() {
  return (
    <>
      {labels.map((label) => (
        <Box key={label} bg="primary-subtle" border radius="xs" p={1} textAlign="center">
          {label}
        </Box>
      ))}
    </>
  );
}
const itemCode = labels
  .map(
    (label) =>
      `  <Box bg="primary-subtle" border radius="xs" p={1} textAlign="center">${label}</Box>`,
  )
  .join("\n");
const AXIS_OPTIONS = [
  { label: "rowGap={4}", props: { rowGap: 4 } },
  { label: "columnGap={4}", props: { columnGap: 4 } },
  { label: "rowGap={1} columnGap={4}", props: { rowGap: 1, columnGap: 4 } },
  { label: "gap={3} rowGap={0}", props: { gap: 3, rowGap: 0 } },
] as const;
export function GridGapExamples() {
  return (
    <section data-kx-grid-gaps="">
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Gap and axis spacing</h2>
      <Flex direction="column" gap={4}>
        <Flex direction="column" gap={3}>
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>Gap (gap)</h3>
          <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
            Uses the same spacing tokens as Box and Flex. Zero removes the space between tracks.
          </Box>
          <div style={appearanceGrid}>
            {GAPS.map((gap) => (
              <DemoCard
                key={gap}
                label={`gap={${gap}}`}
                description={gap === 0 ? "No gap" : `Spacing token ${gap}`}
              >
                <Grid
                  columns={2}
                  gap={gap}
                  bg="surface-subtle"
                  radius="xs"
                  p={2}
                  data-grid-gap={String(gap)}
                >
                  <Items />
                </Grid>
              </DemoCard>
            ))}
          </div>
          <ExampleCode
            code={GAPS.map(
              (gap) =>
                `<Grid columns={2} gap={${gap}} bg="surface-subtle" radius="xs" p={2}>\n` +
                itemCode +
                "\n</Grid>",
            ).join("\n\n")}
          />
        </Flex>
        <Flex direction="column" gap={3}>
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>Row and column gap</h3>
          <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
            Explicit axis gaps take precedence over gap even when the general gap changes
            responsively.
          </Box>
          <div style={appearanceGrid}>
            {AXIS_OPTIONS.map(({ label, props }, i) => (
              <DemoCard key={label} label={label}>
                <Grid
                  columns={2}
                  {...props}
                  bg="surface-subtle"
                  radius="xs"
                  p={2}
                  data-grid-axis-gap={String(i)}
                >
                  <Items />
                </Grid>
              </DemoCard>
            ))}
          </div>
          <ExampleCode
            code={AXIS_OPTIONS.map(
              ({ label }) =>
                `<Grid columns={2} ${label} bg="surface-subtle" radius="xs" p={2}>\n` +
                itemCode +
                "\n</Grid>",
            ).join("\n\n")}
          />
        </Flex>
      </Flex>
    </section>
  );
}
export function GridResponsiveExamples() {
  return (
    <section data-kx-grid-responsive="">
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Responsive behavior</h2>
      <Box as="p" color="muted" m={0} mb={3} style={{ fontSize: 13 }}>
        Responsive layout props use xs, sm, md, lg and xl. Missing breakpoints keep the previous
        value, and nested grids do not inherit parent settings.
      </Box>
      <div style={appearanceGrid}>
        <DemoCard
          label="Responsive layout and axis gaps"
          description="Changes track count, item alignment and gap at different breakpoints."
        >
          <Grid
            columns={{ xs: 2, md: 3 }}
            rows={{ xs: 2, lg: 3 }}
            flow={{ xs: "row", md: "col" }}
            align={{ xs: "start", md: "stretch" }}
            justify={{ xs: "center", md: "end" }}
            gap={{ xs: 2, md: 4, lg: 6 }}
            rowGap={{ sm: 1, md: 0 }}
            columnGap={{ md: 2 }}
            bg="surface-subtle"
            radius="xs"
            p={2}
            style={{ minHeight: 120 }}
            data-testid="grid-responsive-layout"
          >
            <Items />
          </Grid>
        </DemoCard>
        <DemoCard
          label="Nested responsive gaps"
          description="The child starts at zero gap; md uses gap 4 with zero row gap."
        >
          <Grid
            columns={1}
            gap={{ xs: 6, md: 8 }}
            bg="surface-subtle"
            radius="xs"
            p={2}
            data-testid="grid-gap-parent"
          >
            <Grid columns={2} gap={{ md: 4 }} rowGap={0} data-testid="grid-gap-child">
              <Items />
            </Grid>
          </Grid>
        </DemoCard>
      </div>
      <ExampleCode
        code={
          '<Grid columns={{ xs: 2, md: 3 }} rows={{ xs: 2, lg: 3 }} flow={{ xs: "row", md: "col" }} align={{ xs: "start", md: "stretch" }} justify={{ xs: "center", md: "end" }} gap={{ xs: 2, md: 4, lg: 6 }} rowGap={{ sm: 1, md: 0 }} columnGap={{ md: 2 }} bg="surface-subtle" radius="xs" p={2} style={{ minHeight: 120 }}>\n' +
          itemCode +
          '\n</Grid>\n\n<Grid columns={1} gap={{ xs: 6, md: 8 }} bg="surface-subtle" radius="xs" p={2}>\n  <Grid columns={2} gap={{ md: 4 }} rowGap={0}>\n' +
          itemCode
            .split("\n")
            .map((line) => "  " + line)
            .join("\n") +
          "\n  </Grid>\n</Grid>"
        }
      />
    </section>
  );
}
