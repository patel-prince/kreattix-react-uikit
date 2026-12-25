import { Box, Flex, Grid, type GridColSpan } from "@kreattix/react-ui";
import { DemoCard, appearanceGrid } from "./DemoCard";
import { ExampleCode } from "./ExampleCode";
export const SPANS: readonly GridColSpan[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, "full"];
const spanLabel = (axis: "colSpan" | "rowSpan", value: GridColSpan) =>
  typeof value === "number" ? `${axis}={${value}}` : `${axis}="full"`;
function Ghosts({ count }: { count: number }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <Box key={i} bg="body" border radius="xs" style={{ minHeight: 12 }} aria-hidden="true" />
      ))}
    </>
  );
}
const ghostCode = (count: number) =>
  Array.from(
    { length: count },
    () => '  <Box bg="body" border radius="xs" style={{ minHeight: 12 }} aria-hidden="true" />',
  ).join("\n");
const count = (span: GridColSpan) => (span === "full" ? 0 : 12 - span);
function SpanSample({ axis, span }: { axis: "colSpan" | "rowSpan"; span: GridColSpan }) {
  const col = axis === "colSpan";
  return (
    <Grid
      columns={col ? 12 : 1}
      rows={col ? 1 : 12}
      gap={1}
      bg="surface-subtle"
      radius="xs"
      p={1}
      style={col ? { minHeight: 50 } : { height: 216 }}
    >
      <Grid.Item
        {...(col ? { colSpan: span } : { rowSpan: span })}
        bg="primary-subtle"
        border
        borderColor="primary"
        radius="xs"
        style={{ minHeight: 12 }}
        aria-hidden="true"
        data-grid-col-span={col ? String(span) : undefined}
        data-grid-row-span={!col ? String(span) : undefined}
      />
      <Ghosts count={count(span)} />
    </Grid>
  );
}
function spanCode(axis: "colSpan" | "rowSpan", span: GridColSpan) {
  const col = axis === "colSpan";
  return (
    `<Grid columns={${col ? 12 : 1}} rows={${col ? 1 : 12}} gap={1} bg="surface-subtle" radius="xs" p={1} style={{ ${col ? "minHeight: 50" : "height: 216"} }}>\n  <Grid.Item ${spanLabel(axis, span)} bg="primary-subtle" border borderColor="primary" radius="xs" style={{ minHeight: 12 }} aria-hidden="true" />\n` +
    ghostCode(count(span)) +
    "\n</Grid>"
  );
}
export function GridItemExamples() {
  return (
    <section data-kx-grid-item="">
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Grid.Item</h2>
      <Box as="p" color="muted" m={0} mb={3} style={{ fontSize: 13 }}>
        Span one or more tracks, or the full explicit grid. Highlighted areas show how many tracks a
        single item occupies.
      </Box>
      <Flex direction="column" gap={5}>
        {(["colSpan", "rowSpan"] as const).map((axis) => (
          <Flex key={axis} direction="column" gap={3}>
            <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>
              {axis === "colSpan" ? "Column span" : "Row span"} ({axis})
            </h3>
            <div style={appearanceGrid}>
              {SPANS.map((span) => (
                <DemoCard key={String(span)} label={spanLabel(axis, span)}>
                  <SpanSample axis={axis} span={span} />
                </DemoCard>
              ))}
            </div>
            <ExampleCode code={SPANS.map((span) => spanCode(axis, span)).join("\n\n")} />
          </Flex>
        ))}
        <DemoCard
          label="Responsive item spans"
          description="At xs span one column and row; at md span two, independent from the container."
        >
          <Grid
            columns={3}
            rows={3}
            gap={1}
            bg="surface-subtle"
            p={2}
            radius="xs"
            style={{ height: 132 }}
          >
            <Grid.Item
              colSpan={{ xs: 1, md: 2 }}
              rowSpan={{ xs: 1, md: 2 }}
              bg="primary-subtle"
              border
              radius="xs"
              p={1}
              data-testid="grid-responsive-item"
            >
              Item
            </Grid.Item>
          </Grid>
        </DemoCard>
        <ExampleCode
          code={
            '<Grid columns={3} rows={3} gap={1} bg="surface-subtle" p={2} radius="xs" style={{ height: 132 }}>\n  <Grid.Item colSpan={{ xs: 1, md: 2 }} rowSpan={{ xs: 1, md: 2 }} bg="primary-subtle" border radius="xs" p={1}>Item</Grid.Item>\n</Grid>'
          }
        />
      </Flex>
    </section>
  );
}
