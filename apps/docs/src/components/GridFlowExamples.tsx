import {
  Box,
  Flex,
  Grid,
  type GridFlow,
  type GridAlign,
  type GridJustify,
} from "@kreattix/react-ui";
import { DemoCard, appearanceGrid } from "./DemoCard";
import { ExampleCode } from "./ExampleCode";
export const FLOWS: readonly GridFlow[] = ["row", "col", "dense", "row-dense", "col-dense"];
export const ALIGNS: readonly GridAlign[] = ["start", "center", "end", "stretch"];
export const JUSTIFIES: readonly GridJustify[] = ALIGNS;

const flowItems = [
  { label: "A", colSpan: 2 },
  { label: "B", colSpan: 2 },
  { label: "C", colSpan: 1 },
  { label: "D", colSpan: 1 },
  { label: "E", colSpan: 1 },
] as const;
export function GridFlowExamples() {
  return (
    <section data-kx-grid-flow="">
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Flow and Inline</h2>
      <Flex direction="column" gap={5}>
        <Flex direction="column" gap={3}>
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>Flow (flow)</h3>
          <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
            Auto-placement fills rows or columns; dense modes attempt to fill gaps without changing
            DOM order.
          </Box>
          <div style={appearanceGrid}>
            {FLOWS.map((flow) => (
              <DemoCard key={flow} label={`flow="${flow}"`}>
                <Grid
                  columns={3}
                  rows={3}
                  flow={flow}
                  gap={1}
                  bg="surface-subtle"
                  p={2}
                  radius="xs"
                  style={{ minHeight: 126 }}
                  data-grid-flow={flow}
                >
                  {flowItems.map(({ label, colSpan }) => (
                    <Grid.Item
                      key={label}
                      colSpan={colSpan}
                      bg="primary-subtle"
                      border
                      radius="xs"
                      p={1}
                      textAlign="center"
                    >
                      {label}
                    </Grid.Item>
                  ))}
                </Grid>
              </DemoCard>
            ))}
          </div>
          <ExampleCode
            code={FLOWS.map(
              (flow) =>
                `<Grid columns={3} rows={3} flow="${flow}" gap={1} bg="surface-subtle" p={2} radius="xs" style={{ minHeight: 126 }}>\n` +
                flowItems
                  .map(
                    ({ label, colSpan }) =>
                      `  <Grid.Item colSpan={${colSpan}} bg="primary-subtle" border radius="xs" p={1} textAlign="center">${label}</Grid.Item>`,
                  )
                  .join("\n") +
                "\n</Grid>",
            ).join("\n\n")}
          />
        </Flex>
        <Flex direction="column" gap={3}>
          <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>Inline (inline)</h3>
          <div style={appearanceGrid}>
            {[false, true].map((inline) => (
              <DemoCard
                key={String(inline)}
                label={inline ? "inline" : "inline={false}"}
                description={
                  inline
                    ? "Participates in surrounding inline text"
                    : "A block grid starts a new line"
                }
              >
                <Box bg="surface-subtle" radius="xs" p={2} style={{ minHeight: 100, fontSize: 12 }}>
                  Before{" "}
                  <Grid
                    as="span"
                    inline={inline}
                    columns={2}
                    gap={1}
                    bg="primary-subtle"
                    p={1}
                    radius="xs"
                    data-grid-inline={String(inline)}
                  >
                    <Box as="span" bg="body" p={1} border radius="xs">
                      A
                    </Box>
                    <Box as="span" bg="body" p={1} border radius="xs">
                      B
                    </Box>
                  </Grid>{" "}
                  After
                </Box>
              </DemoCard>
            ))}
          </div>
          <ExampleCode
            code={[false, true]
              .map(
                (inline) =>
                  `Before{" "}\n<Grid as="span" inline={${inline}} columns={2} gap={1} bg="primary-subtle" p={1} radius="xs">\n  <Box as="span" bg="body" p={1} border radius="xs">A</Box>\n  <Box as="span" bg="body" p={1} border radius="xs">B</Box>\n</Grid>{" "}After`,
              )
              .join("\n\n")}
          />
        </Flex>
      </Flex>
    </section>
  );
}
const cells = ["A", "B", "C", "D"];
const itemCode = cells
  .map((label) => `  <Box bg="primary-subtle" border radius="xs" p={1}>${label}</Box>`)
  .join("\n");
export function GridAlignmentExamples() {
  return (
    <section data-kx-grid-alignment="">
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Alignment and Justify</h2>
      <Flex direction="column" gap={4}>
        {(
          [
            { label: "Align items (align)", key: "align", values: ALIGNS },
            { label: "Justify items (justify)", key: "justify", values: JUSTIFIES },
          ] as const
        ).map(({ label, key, values }) => (
          <Flex key={key} direction="column" gap={3}>
            <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0 }}>{label}</h3>
            <Box as="p" color="muted" m={0} style={{ fontSize: 13 }}>
              {key === "align"
                ? "Align items within their grid area on the block axis."
                : "Justify items within their grid area on the inline axis."}
            </Box>
            <div style={appearanceGrid}>
              {values.map((value) => (
                <DemoCard key={value} label={`${key}="${value}"`}>
                  <Grid
                    columns={2}
                    rows={2}
                    {...(key === "align" ? { align: value } : { justify: value })}
                    gap={2}
                    bg="surface-subtle"
                    radius="xs"
                    p={2}
                    style={{ height: 120 }}
                    data-grid-align={key === "align" ? value : undefined}
                    data-grid-justify={key === "justify" ? value : undefined}
                  >
                    {cells.map((label) => (
                      <Box key={label} bg="primary-subtle" border radius="xs" p={1}>
                        {label}
                      </Box>
                    ))}
                  </Grid>
                </DemoCard>
              ))}
            </div>
            <ExampleCode
              code={values
                .map(
                  (value) =>
                    `<Grid columns={2} rows={2} ${key}="${value}" gap={2} bg="surface-subtle" radius="xs" p={2} style={{ height: 120 }}>\n` +
                    itemCode +
                    "\n</Grid>",
                )
                .join("\n\n")}
            />
          </Flex>
        ))}
      </Flex>
    </section>
  );
}
