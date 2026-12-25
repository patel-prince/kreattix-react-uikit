import { Box, Flex, Grid, type GridContentAlign, type GridSelfAlign } from "@kreattix/react-ui";
import { DemoCard, appearanceGrid } from "./DemoCard";
import { ExampleCode } from "./ExampleCode";

export const CONTENT_ALIGNS: readonly GridContentAlign[] = [
  "start",
  "center",
  "end",
  "stretch",
  "between",
  "around",
  "evenly",
];
export const SELF_ALIGNS: readonly GridSelfAlign[] = ["auto", "start", "center", "end", "stretch"];
const tracks = [
  "80px 1fr",
  "repeat(3, minmax(0, 1fr))",
  "repeat(auto-fit, minmax(60px, 1fr))",
] as const;
const rowTracks = ["24px 48px", "1fr 2fr", "minmax(32px, auto) 1fr"] as const;

const cell = '<Grid.Item bg="primary-subtle" border radius="xs" p={1}>A</Grid.Item>';
function Cells({ count = 3 }: { count?: number }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <Grid.Item key={i} bg="primary-subtle" border radius="xs" p={1}>
          {String.fromCharCode(65 + i)}
        </Grid.Item>
      ))}
    </>
  );
}
const cellsCode = (count: number) =>
  Array.from(
    { length: count },
    (_, i) => "  " + cell.replace(">A<", ">" + String.fromCharCode(65 + i) + "<"),
  ).join("\n");
export function GridAdvancedExamples() {
  return (
    <section data-kx-grid-advanced="">
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
        Advanced tracks and content alignment
      </h2>
      <Flex direction="column" gap={5}>
        {(["templateColumns", "templateRows"] as const).map((axis) => {
          const options = axis === "templateColumns" ? tracks : rowTracks;
          const count = axis === "templateColumns" ? 3 : 2;
          return (
            <Flex key={axis} direction="column" gap={3}>
              <h3 style={{ fontSize: 15, margin: 0 }}>{axis}</h3>
              <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
                Use standard CSS track lists. A custom template wins over a count at the same
                breakpoint; a later explicit count or template replaces it.
              </Box>
              <div style={appearanceGrid}>
                {options.map((value) => (
                  <DemoCard key={value} label={value}>
                    <Grid
                      {...(axis === "templateRows" ? { columns: 1 } : {})}
                      {...{ [axis]: value }}
                      gap={1}
                      bg="surface-subtle"
                      p={2}
                      style={{ height: 116 }}
                      data-grid-template={axis + ":" + value}
                    >
                      <Cells count={count} />
                    </Grid>
                  </DemoCard>
                ))}
              </div>
              <ExampleCode
                code={options
                  .map(
                    (value) =>
                      "<Grid " +
                      (axis === "templateRows" ? "columns={1} " : "") +
                      axis +
                      '="' +
                      value +
                      '" gap={1} bg="surface-subtle" p={2} style={{ height: 116 }}>\n' +
                      cellsCode(count) +
                      "\n</Grid>",
                  )
                  .join("\n\n")}
              />
            </Flex>
          );
        })}
        <Flex direction="column" gap={3}>
          <h3 style={{ fontSize: 15, margin: 0 }}>Implicit tracks (autoRows and autoColumns)</h3>
          <div style={appearanceGrid}>
            <DemoCard label='autoRows="32px"'>
              <Grid
                columns={2}
                autoRows="32px"
                gap={1}
                bg="surface-subtle"
                p={2}
                data-testid="grid-auto-rows"
              >
                <Cells count={4} />
              </Grid>
            </DemoCard>
            <DemoCard label='autoColumns="48px"'>
              <Grid
                columns="none"
                rows={1}
                flow="col"
                autoColumns="48px"
                gap={1}
                bg="surface-subtle"
                p={2}
                data-testid="grid-auto-columns"
              >
                <Cells count={3} />
              </Grid>
            </DemoCard>
          </div>
          <ExampleCode
            code={
              '<Grid columns={2} autoRows="32px" gap={1} bg="surface-subtle" p={2}>\n' +
              cellsCode(4) +
              '\n</Grid>\n\n<Grid columns="none" rows={1} flow="col" autoColumns="48px" gap={1} bg="surface-subtle" p={2}>\n' +
              cellsCode(3) +
              "\n</Grid>"
            }
          />
        </Flex>
        {(["alignContent", "justifyContent"] as const).map((axis) => (
          <Flex key={axis} direction="column" gap={3}>
            <h3 style={{ fontSize: 15, margin: 0 }}>{axis}</h3>
            <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
              Distribute the tracks as a group within available space, rather than aligning each
              item. Stretch expands auto-sized tracks; the other values use fixed tracks here.
            </Box>
            <div style={appearanceGrid}>
              {CONTENT_ALIGNS.map((value) => (
                <DemoCard key={value} label={value}>
                  <Grid
                    templateColumns={
                      axis === "justifyContent" && value === "stretch" ? "auto auto" : "36px 36px"
                    }
                    templateRows={
                      axis === "alignContent" && value === "stretch" ? "auto auto" : "24px 24px"
                    }
                    {...{ [axis]: value }}
                    gap={1}
                    bg="surface-subtle"
                    p={2}
                    style={{ height: 120 }}
                    data-grid-content={axis + ":" + value}
                  >
                    <Cells count={4} />
                  </Grid>
                </DemoCard>
              ))}
            </div>
            <ExampleCode
              code={CONTENT_ALIGNS.map(
                (value) =>
                  '<Grid templateColumns="' +
                  (axis === "justifyContent" && value === "stretch" ? "auto auto" : "36px 36px") +
                  '" templateRows="' +
                  (axis === "alignContent" && value === "stretch" ? "auto auto" : "24px 24px") +
                  '" ' +
                  axis +
                  '="' +
                  value +
                  '" gap={1} bg="surface-subtle" p={2} style={{ height: 120 }}>\n' +
                  cellsCode(4) +
                  "\n</Grid>",
              ).join("\n\n")}
            />
          </Flex>
        ))}
      </Flex>
    </section>
  );
}
export function GridAdvancedItemExamples() {
  return (
    <section data-kx-grid-advanced-item="">
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
        Grid.Item placement and alignment
      </h2>
      <Flex direction="column" gap={5}>
        <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
          Grid lines are non-zero integers (negative values count from the end) or auto. A start or
          end can combine with a span; two explicit lines take precedence. Visual placement does not
          change DOM order.
        </Box>
        <div style={appearanceGrid}>
          <DemoCard label="colStart / colEnd / rowStart / rowEnd">
            <Grid columns={4} rows={3} bg="surface-subtle" gap={1} p={2} style={{ height: 120 }}>
              <Grid.Item
                colStart={2}
                colEnd={4}
                rowStart={2}
                rowEnd={4}
                bg="primary-subtle"
                border
                radius="xs"
                p={1}
                data-testid="grid-explicit-item"
              >
                A
              </Grid.Item>
            </Grid>
          </DemoCard>
          <DemoCard label="Responsive start + span">
            <Grid columns={4} rows={3} bg="surface-subtle" gap={1} p={2} style={{ height: 120 }}>
              <Grid.Item
                colStart={{ xs: 1, md: 2 }}
                colSpan={2}
                rowStart={1}
                rowSpan={{ xs: 1, md: 2 }}
                bg="primary-subtle"
                border
                radius="xs"
                p={1}
                data-testid="grid-placement-responsive"
              >
                A
              </Grid.Item>
            </Grid>
          </DemoCard>
        </div>
        <ExampleCode
          code={
            '<Grid columns={4} rows={3} bg="surface-subtle" gap={1} p={2} style={{ height: 120 }}>\n  <Grid.Item colStart={2} colEnd={4} rowStart={2} rowEnd={4} bg="primary-subtle" border radius="xs" p={1}>A</Grid.Item>\n</Grid>\n\n<Grid columns={4} rows={3} bg="surface-subtle" gap={1} p={2} style={{ height: 120 }}>\n  <Grid.Item colStart={{ xs: 1, md: 2 }} colSpan={2} rowStart={1} rowSpan={{ xs: 1, md: 2 }} bg="primary-subtle" border radius="xs" p={1}>A</Grid.Item>\n</Grid>'
          }
        />
        {(["alignSelf", "justifySelf"] as const).map((axis) => (
          <Flex key={axis} direction="column" gap={3}>
            <h3 style={{ fontSize: 15, margin: 0 }}>{axis}</h3>
            <div style={appearanceGrid}>
              {SELF_ALIGNS.map((value) => (
                <DemoCard key={value} label={value}>
                  <Grid columns={1} rows={1} bg="surface-subtle" p={2} style={{ height: 90 }}>
                    <Grid.Item
                      {...{ [axis]: value }}
                      bg="primary-subtle"
                      border
                      radius="xs"
                      p={1}
                      data-grid-self={axis + ":" + value}
                    >
                      A
                    </Grid.Item>
                  </Grid>
                </DemoCard>
              ))}
            </div>
            <ExampleCode
              code={SELF_ALIGNS.map(
                (value) =>
                  '<Grid columns={1} rows={1} bg="surface-subtle" p={2} style={{ height: 90 }}>\n  <Grid.Item ' +
                  axis +
                  '="' +
                  value +
                  '" bg="primary-subtle" border radius="xs" p={1}>A</Grid.Item>\n</Grid>',
              ).join("\n\n")}
            />
          </Flex>
        ))}
      </Flex>
    </section>
  );
}
