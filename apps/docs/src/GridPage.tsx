import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import {
  Box,
  Button,
  Flex,
  Grid,
  Stack,
  type GridAlign,
  type GridColumns,
  type GridFlow,
  type GridGapValue,
  type GridJustify,
} from "@kreattix/react-ui";

const COLUMNS: GridColumns[] = [1, 2, 3, 4, 5, 6, 12, "none"];
const FLOWS: GridFlow[] = ["row", "col", "dense", "row-dense", "col-dense"];
const ALIGNS: GridAlign[] = ["start", "center", "end", "stretch"];
const JUSTIFIES: GridJustify[] = ["start", "center", "end", "stretch"];
const GAPS: GridGapValue[] = [0, 1, 2, 3, 4, 5, 6, 8, 10, 12];

export function GridPage() {
  const [columns, setColumns] = useState<GridColumns>(3);
  const [responsiveCols, setResponsiveCols] = useState(false);
  const [colsXs, setColsXs] = useState<GridColumns>(1);
  const [colsSm, setColsSm] = useState<GridColumns>(2);
  const [colsMd, setColsMd] = useState<GridColumns>(3);
  const [colsLg, setColsLg] = useState<GridColumns>(4);
  const [colsXl, setColsXl] = useState<GridColumns>(6);
  const [gap, setGap] = useState<GridGapValue>(3);
  const [flow, setFlow] = useState<GridFlow | "">("");
  const [align, setAlign] = useState<GridAlign | "">("");
  const [justify, setJustify] = useState<GridJustify | "">("");
  const [inline, setInline] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [showItemCode, setShowItemCode] = useState(false);

  const propsList: string[] = [];
  if (responsiveCols) {
    propsList.push(
      `columns={{ xs: ${colsXs === "none" ? '"none"' : colsXs}, sm: ${colsSm === "none" ? '"none"' : colsSm}, md: ${colsMd === "none" ? '"none"' : colsMd}, lg: ${colsLg === "none" ? '"none"' : colsLg}, xl: ${colsXl === "none" ? '"none"' : colsXl} }}`,
    );
  } else if (columns !== 1) {
    propsList.push(columns === "none" ? 'columns="none"' : `columns={${columns}}`);
  }
  if (gap !== undefined) propsList.push(`gap={${gap}}`);
  if (flow) propsList.push(`flow="${flow}"`);
  if (align) propsList.push(`align="${align}"`);
  if (justify) propsList.push(`justify="${justify}"`);
  if (inline) propsList.push("inline");

  const propsStr = propsList.length ? ` ${propsList.join(" ")}` : "";
  const code = `import { Box, Grid } from "@kreattix/react-ui";\n\n<Grid${propsStr}>\n  <Box p={3} bg="primary-subtle" radius="md" border>1</Box>\n  <Box p={3} bg="primary-subtle" radius="md" border>2</Box>\n  <Box p={3} bg="primary-subtle" radius="md" border>3</Box>\n  <Box p={3} bg="primary-subtle" radius="md" border>4</Box>\n  <Box p={3} bg="primary-subtle" radius="md" border>5</Box>\n  <Box p={3} bg="primary-subtle" radius="md" border>6</Box>\n</Grid>`;

  const itemCode = `import { Grid } from "@kreattix/react-ui";\n\n<Grid columns={4} gap={3}>\n  <Grid.Item colSpan={2} p={3} bg="primary-subtle" radius="md" border>colSpan=2</Grid.Item>\n  <Grid.Item p={3} bg="primary-subtle" radius="md" border>1</Grid.Item>\n  <Grid.Item p={3} bg="primary-subtle" radius="md" border>1</Grid.Item>\n  <Grid.Item colSpan="full" p={3} bg="surface-subtle" radius="md" border>colSpan="full"</Grid.Item>\n</Grid>`;

  return (
    <Stack gap={8}>
      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Playground</h2>
        <Box
          border
          radius="lg"
          overflow="hidden"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 300px",
            height: 460,
          }}
        >
          <Box p={6} bg="surface" overflow="auto" minW={0}>
            <Grid
              columns={
                responsiveCols
                  ? { xs: colsXs, sm: colsSm, md: colsMd, lg: colsLg, xl: colsXl }
                  : columns
              }
              gap={gap}
              flow={flow || undefined}
              align={align || undefined}
              justify={justify || undefined}
              inline={inline}
              w={inline ? undefined : "full"}
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <Box key={n} p={3} bg="primary-subtle" radius="md" border>
                  {n}
                </Box>
              ))}
            </Grid>
          </Box>

          <Flex
            direction="column"
            gap={3}
            p={4}
            borderLeft
            overflowY="auto"
            style={{ fontSize: 13 }}
          >
            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                type="checkbox"
                checked={responsiveCols}
                onChange={(e) => setResponsiveCols(e.target.checked)}
              />
              Responsive Columns
            </label>

            {responsiveCols ? (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }}>
                {(
                  [
                    ["xs", colsXs, setColsXs],
                    ["sm", colsSm, setColsSm],
                    ["md", colsMd, setColsMd],
                    ["lg", colsLg, setColsLg],
                    ["xl", colsXl, setColsXl],
                  ] as const
                ).map(([bp, val, setter]) => (
                  <label key={bp} style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    <span style={{ fontSize: 11, color: "var(--kx-text-muted)" }}>{bp}</span>
                    <select
                      value={val}
                      onChange={(e) => {
                        const v = e.target.value;
                        setter(v === "none" ? "none" : (Number(v) as GridColumns));
                      }}
                      style={{
                        padding: "4px 6px",
                        borderRadius: "var(--kx-radius-md)",
                        border: "1px solid var(--kx-border)",
                        backgroundColor: "var(--kx-bg)",
                        color: "var(--kx-text)",
                      }}
                    >
                      {COLUMNS.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </label>
                ))}
              </div>
            ) : (
              <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span>Columns</span>
                <select
                  value={columns}
                  onChange={(e) => {
                    const v = e.target.value;
                    setColumns(v === "none" ? "none" : (Number(v) as GridColumns));
                  }}
                  style={{
                    padding: "6px 8px",
                    borderRadius: "var(--kx-radius-md)",
                    border: "1px solid var(--kx-border)",
                    backgroundColor: "var(--kx-bg)",
                    color: "var(--kx-text)",
                  }}
                >
                  {COLUMNS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>
            )}

            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Gap</span>
              <select
                value={gap}
                onChange={(e) => setGap(Number(e.target.value) as GridGapValue)}
                style={{
                  padding: "6px 8px",
                  borderRadius: "var(--kx-radius-md)",
                  border: "1px solid var(--kx-border)",
                  backgroundColor: "var(--kx-bg)",
                  color: "var(--kx-text)",
                }}
              >
                {GAPS.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Flow</span>
              <select
                value={flow}
                onChange={(e) => setFlow(e.target.value as GridFlow | "")}
                style={{
                  padding: "6px 8px",
                  borderRadius: "var(--kx-radius-md)",
                  border: "1px solid var(--kx-border)",
                  backgroundColor: "var(--kx-bg)",
                  color: "var(--kx-text)",
                }}
              >
                <option value="">None (default)</option>
                {FLOWS.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Align Items</span>
              <select
                value={align}
                onChange={(e) => setAlign(e.target.value as GridAlign | "")}
                style={{
                  padding: "6px 8px",
                  borderRadius: "var(--kx-radius-md)",
                  border: "1px solid var(--kx-border)",
                  backgroundColor: "var(--kx-bg)",
                  color: "var(--kx-text)",
                }}
              >
                <option value="">None (default)</option>
                {ALIGNS.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Justify Items</span>
              <select
                value={justify}
                onChange={(e) => setJustify(e.target.value as GridJustify | "")}
                style={{
                  padding: "6px 8px",
                  borderRadius: "var(--kx-radius-md)",
                  border: "1px solid var(--kx-border)",
                  backgroundColor: "var(--kx-bg)",
                  color: "var(--kx-text)",
                }}
              >
                <option value="">None (default)</option>
                {JUSTIFIES.map((j) => (
                  <option key={j} value={j}>
                    {j}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                type="checkbox"
                checked={inline}
                onChange={(e) => setInline(e.target.checked)}
              />
              inline
            </label>
          </Flex>
        </Box>

        <Box mt={3} radius="md" border overflow="hidden">
          <Flex justify="between" align="center" p={3} bg="surface">
            <Button
              variant="ghost"
              color="neutral"
              size="sm"
              onClick={() => setShowCode(!showCode)}
            >
              {showCode ? "Hide Code" : "Show Code"}
            </Button>
            <Button
              variant="outline"
              color="neutral"
              size="sm"
              onClick={() => navigator.clipboard.writeText(code)}
            >
              Copy
            </Button>
          </Flex>
          {showCode && (
            <Highlight theme={themes.vsDark} code={code} language="tsx">
              {({ style, tokens, getLineProps, getTokenProps }) => (
                <pre style={{ ...style, margin: 0, padding: 16, fontSize: 13, overflowX: "auto" }}>
                  {tokens.map((line, i) => (
                    <div key={i} {...getLineProps({ line })}>
                      {line.map((token, key) => (
                        <span key={key} {...getTokenProps({ token })} />
                      ))}
                    </div>
                  ))}
                </pre>
              )}
            </Highlight>
          )}
        </Box>
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Grid.Item</h2>
        <Box p={4} bg="surface" border radius="lg">
          <Grid columns={4} gap={3}>
            <Grid.Item colSpan={2} p={3} bg="primary-subtle" radius="md" border>
              colSpan=2
            </Grid.Item>
            <Grid.Item p={3} bg="primary-subtle" radius="md" border>
              1
            </Grid.Item>
            <Grid.Item p={3} bg="primary-subtle" radius="md" border>
              1
            </Grid.Item>
            <Grid.Item colSpan="full" p={3} bg="surface-subtle" radius="md" border>
              colSpan="full"
            </Grid.Item>
          </Grid>
        </Box>

        <Box mt={3} radius="md" border overflow="hidden">
          <Flex justify="between" align="center" p={3} bg="surface">
            <Button
              variant="ghost"
              color="neutral"
              size="sm"
              onClick={() => setShowItemCode(!showItemCode)}
            >
              {showItemCode ? "Hide Code" : "Show Code"}
            </Button>
            <Button
              variant="outline"
              color="neutral"
              size="sm"
              onClick={() => navigator.clipboard.writeText(itemCode)}
            >
              Copy
            </Button>
          </Flex>
          {showItemCode && (
            <Highlight theme={themes.vsDark} code={itemCode} language="tsx">
              {({ style, tokens, getLineProps, getTokenProps }) => (
                <pre style={{ ...style, margin: 0, padding: 16, fontSize: 13, overflowX: "auto" }}>
                  {tokens.map((line, i) => (
                    <div key={i} {...getLineProps({ line })}>
                      {line.map((token, key) => (
                        <span key={key} {...getTokenProps({ token })} />
                      ))}
                    </div>
                  ))}
                </pre>
              )}
            </Highlight>
          )}
        </Box>
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Grid Props</h2>
        <Box mt={3} radius="md" border overflow="hidden">
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ backgroundColor: "var(--kx-surface)", textAlign: "left" }}>
                <th style={{ padding: "10px 12px", borderBottom: "1px solid var(--kx-border)" }}>
                  Prop
                </th>
                <th style={{ padding: "10px 12px", borderBottom: "1px solid var(--kx-border)" }}>
                  Type
                </th>
                <th style={{ padding: "10px 12px", borderBottom: "1px solid var(--kx-border)" }}>
                  Default
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                ["columns", "1 | 2 | 3 | 4 | 5 | 6 | 12 | 'none' | Responsive", "1"],
                ["rows", "1 | 2 | 3 | 4 | 5 | 6 | 'none'", "â€”"],
                ["flow", "'row' | 'col' | 'dense' | 'row-dense' | 'col-dense'", "â€”"],
                ["align", "'start' | 'center' | 'end' | 'stretch'", "â€”"],
                ["justify", "'start' | 'center' | 'end' | 'stretch'", "â€”"],
                [
                  "gap / rowGap / columnGap",
                  "0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | Responsive",
                  "â€”",
                ],
                ["inline", "boolean", "false"],
              ].map(([prop, type, def]) => (
                <tr key={prop}>
                  <td
                    style={{
                      padding: "10px 12px",
                      borderBottom: "1px solid var(--kx-border)",
                      fontFamily: "var(--kx-font-mono)",
                    }}
                  >
                    {prop}
                  </td>
                  <td
                    style={{
                      padding: "10px 12px",
                      borderBottom: "1px solid var(--kx-border)",
                      fontFamily: "var(--kx-font-mono)",
                      color: "var(--kx-text-muted)",
                    }}
                  >
                    {type}
                  </td>
                  <td
                    style={{
                      padding: "10px 12px",
                      borderBottom: "1px solid var(--kx-border)",
                      fontFamily: "var(--kx-font-mono)",
                    }}
                  >
                    {def}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Grid.Item Props</h2>
        <Box mt={3} radius="md" border overflow="hidden">
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ backgroundColor: "var(--kx-surface)", textAlign: "left" }}>
                <th style={{ padding: "10px 12px", borderBottom: "1px solid var(--kx-border)" }}>
                  Prop
                </th>
                <th style={{ padding: "10px 12px", borderBottom: "1px solid var(--kx-border)" }}>
                  Type
                </th>
                <th style={{ padding: "10px 12px", borderBottom: "1px solid var(--kx-border)" }}>
                  Default
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                ["colSpan", "1..12 | 'full'", "â€”"],
                ["rowSpan", "1..6 | 'full'", "â€”"],
              ].map(([prop, type, def]) => (
                <tr key={prop}>
                  <td
                    style={{
                      padding: "10px 12px",
                      borderBottom: "1px solid var(--kx-border)",
                      fontFamily: "var(--kx-font-mono)",
                    }}
                  >
                    {prop}
                  </td>
                  <td
                    style={{
                      padding: "10px 12px",
                      borderBottom: "1px solid var(--kx-border)",
                      fontFamily: "var(--kx-font-mono)",
                      color: "var(--kx-text-muted)",
                    }}
                  >
                    {type}
                  </td>
                  <td
                    style={{
                      padding: "10px 12px",
                      borderBottom: "1px solid var(--kx-border)",
                      fontFamily: "var(--kx-font-mono)",
                    }}
                  >
                    {def}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
      </section>
    </Stack>
  );
}
