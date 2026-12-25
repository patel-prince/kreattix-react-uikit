import { Box, Grid, Flex, type GridColumns } from "@kreattix/react-ui";
import { DemoCard } from "./DemoCard";
import { ExampleCode } from "./ExampleCode";

export const TRACKS: readonly GridColumns[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, "none"];
const tracksGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: 12,
};
function cells(count: number) {
  return Array.from({ length: count }, (_, i) => (
    <Box
      key={i}
      bg="primary-subtle"
      border
      radius="xs"
      style={{ minHeight: 12 }}
      aria-hidden="true"
    />
  ));
}
function cellCode(count: number) {
  return Array.from(
    { length: count },
    () =>
      '  <Box bg="primary-subtle" border radius="xs" style={{ minHeight: 12 }} aria-hidden="true" />',
  ).join("\n");
}
function trackProp(key: "columns" | "rows", value: GridColumns) {
  return typeof value === "number" ? `${key}={${value}}` : `${key}="none"`;
}
export function GridTrackExamples() {
  return (
    <section data-kx-grid-tracks="">
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Columns and rows</h2>
      <Box as="p" color="muted" m={0} mb={3} style={{ fontSize: 13 }}>
        Define equally sized tracks using 1 through 12 or none. Columns default to one track; rows
        are implicit unless specified. Both support mobile-first responsive values.
      </Box>
      <Flex direction="column" gap={5}>
        <Flex direction="column" gap={3}>
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>Columns (columns)</h3>
          <div style={tracksGrid}>
            {TRACKS.map((value) => (
              <DemoCard
                key={String(value)}
                label={trackProp("columns", value)}
                description={
                  value === "none" ? "No explicit column tracks" : `${value} equal column tracks`
                }
              >
                <Grid
                  columns={value}
                  gap={1}
                  bg="surface-subtle"
                  p={2}
                  radius="xs"
                  style={{ minHeight: 72, alignContent: "start" }}
                  data-grid-columns={String(value)}
                >
                  {cells(typeof value === "number" ? value : 3)}
                </Grid>
              </DemoCard>
            ))}
          </div>
          <ExampleCode
            code={TRACKS.map(
              (value) =>
                `<Grid ${trackProp("columns", value)} gap={1} bg="surface-subtle" p={2} radius="xs" style={{ minHeight: 72, alignContent: "start" }}>\n` +
                cellCode(typeof value === "number" ? value : 3) +
                "\n</Grid>",
            ).join("\n\n")}
          />
        </Flex>
        <Flex direction="column" gap={3}>
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>Rows (rows)</h3>
          <div style={tracksGrid}>
            {TRACKS.map((value) => (
              <DemoCard
                key={String(value)}
                label={trackProp("rows", value)}
                description={
                  value === "none" ? "Rows are created implicitly" : `${value} equal row tracks`
                }
              >
                <Grid
                  columns={1}
                  rows={value}
                  gap={1}
                  bg="surface-subtle"
                  p={2}
                  radius="xs"
                  style={{ height: Math.max(100, typeof value === "number" ? value * 18 : 100) }}
                  data-grid-rows={String(value)}
                >
                  {cells(typeof value === "number" ? value : 3)}
                </Grid>
              </DemoCard>
            ))}
          </div>
          <ExampleCode
            code={TRACKS.map(
              (value) =>
                `<Grid columns={1} ${trackProp("rows", value)} gap={1} bg="surface-subtle" p={2} radius="xs" style={{ height: ${Math.max(100, typeof value === "number" ? value * 18 : 100)} }}>\n` +
                cellCode(typeof value === "number" ? value : 3) +
                "\n</Grid>",
            ).join("\n\n")}
          />
        </Flex>
        <DemoCard
          label="Responsive nested grid"
          description="Parent columns change at sm; the nested grid uses its own default (one column) until md. Rows switch independently."
        >
          <Grid
            columns={{ xs: 2, sm: 3 }}
            gap={2}
            bg="surface-subtle"
            p={2}
            radius="xs"
            data-testid="grid-track-parent"
          >
            <Grid
              columns={{ md: 2 }}
              rows={{ xs: 2, lg: 3 }}
              gap={1}
              data-testid="grid-track-child"
            >
              {cells(4)}
            </Grid>
          </Grid>
        </DemoCard>
        <ExampleCode
          code={
            '<Grid columns={{ xs: 2, sm: 3 }} gap={2} bg="surface-subtle" p={2} radius="xs">\n  <Grid columns={{ md: 2 }} rows={{ xs: 2, lg: 3 }} gap={1}>\n' +
            cellCode(4)
              .split("\n")
              .map((line) => "  " + line)
              .join("\n") +
            "\n  </Grid>\n</Grid>"
          }
        />
      </Flex>
    </section>
  );
}
