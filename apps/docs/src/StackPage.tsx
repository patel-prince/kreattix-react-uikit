import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import {
  Box,
  Button,
  Flex,
  Stack,
  type FlexAlign,
  type FlexGapValue,
  type FlexJustify,
  type FlexWrap,
  type StackDirection,
} from "@kreattix/react-ui";

const DIRECTIONS: StackDirection[] = ["vertical", "horizontal"];
const ALIGNS: FlexAlign[] = ["start", "center", "end", "stretch", "baseline"];
const JUSTIFIES: FlexJustify[] = ["start", "center", "end", "between", "around", "evenly"];
const WRAPS: FlexWrap[] = ["nowrap", "wrap", "wrap-reverse"];
const GAPS: FlexGapValue[] = [0, 1, 2, 3, 4, 5, 6, 8, 10, 12];

export function StackPage() {
  const [direction, setDirection] = useState<StackDirection>("vertical");
  const [gap, setGap] = useState<FlexGapValue>(3);
  const [align, setAlign] = useState<FlexAlign | "">("");
  const [justify, setJustify] = useState<FlexJustify | "">("");
  const [wrap, setWrap] = useState<FlexWrap | "">("");
  const [inline, setInline] = useState(false);
  const [withDivider, setWithDivider] = useState(false);
  const [showCode, setShowCode] = useState(false);

  const propsList: string[] = [];
  if (direction !== "vertical") propsList.push(`direction="${direction}"`);
  if (gap !== 3) propsList.push(`gap={${gap}}`);
  if (align) propsList.push(`align="${align}"`);
  if (justify) propsList.push(`justify="${justify}"`);
  if (wrap) propsList.push(`wrap="${wrap}"`);
  if (inline) propsList.push("inline");
  if (withDivider) propsList.push('divider={<Box border bg="surface" />}');

  const propsStr = propsList.length ? ` ${propsList.join(" ")}` : "";
  const code = `import { Box, Stack } from "@kreattix/react-ui";\n\n<Stack${propsStr}>\n  <Box p={3} bg="primary-subtle" radius="md">Item 1</Box>\n  <Box p={3} bg="primary-subtle" radius="md">Item 2</Box>\n  <Box p={3} bg="primary-subtle" radius="md">Item 3</Box>\n</Stack>`;

  const dividerNode = withDivider ? (
    <Box
      style={{
        width: direction === "horizontal" ? "1px" : "100%",
        height: direction === "horizontal" ? "24px" : "1px",
        background: "var(--kx-border)",
      }}
    />
  ) : undefined;

  return (
    <Stack gap={8} className="docs-page">
      <section className="docs-section">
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
            <Stack
              direction={direction}
              gap={gap}
              align={align || undefined}
              justify={justify || undefined}
              wrap={wrap || undefined}
              inline={inline}
              divider={dividerNode}
              w="full"
            >
              <Box p={3} bg="primary-subtle" radius="md" border>
                Item 1
              </Box>
              <Box p={4} bg="primary-subtle" radius="md" border>
                Item 2
              </Box>
              <Box p={3} bg="primary-subtle" radius="md" border>
                Item 3
              </Box>
            </Stack>
          </Box>

          <Flex
            direction="column"
            gap={3}
            p={4}
            borderLeft
            overflowY="auto"
            style={{ fontSize: 13 }}
          >
            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Direction</span>
              <select
                value={direction}
                onChange={(e) => setDirection(e.target.value as StackDirection)}
                style={{
                  padding: "6px 8px",
                  borderRadius: "var(--kx-radius-md)",
                  border: "1px solid var(--kx-border)",
                  backgroundColor: "var(--kx-bg)",
                  color: "var(--kx-text)",
                }}
              >
                {DIRECTIONS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Gap</span>
              <select
                value={gap}
                onChange={(e) => setGap(Number(e.target.value) as FlexGapValue)}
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
              <span>Align</span>
              <select
                value={align}
                onChange={(e) => setAlign(e.target.value as FlexAlign | "")}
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
              <span>Justify</span>
              <select
                value={justify}
                onChange={(e) => setJustify(e.target.value as FlexJustify | "")}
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

            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Wrap</span>
              <select
                value={wrap}
                onChange={(e) => setWrap(e.target.value as FlexWrap | "")}
                style={{
                  padding: "6px 8px",
                  borderRadius: "var(--kx-radius-md)",
                  border: "1px solid var(--kx-border)",
                  backgroundColor: "var(--kx-bg)",
                  color: "var(--kx-text)",
                }}
              >
                <option value="">None (default)</option>
                {WRAPS.map((w) => (
                  <option key={w} value={w}>
                    {w}
                  </option>
                ))}
              </select>
            </label>

            <Flex gap={4} wrap="wrap">
              <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <input
                  type="checkbox"
                  checked={inline}
                  onChange={(e) => setInline(e.target.checked)}
                />
                inline
              </label>
              <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <input
                  type="checkbox"
                  checked={withDivider}
                  onChange={(e) => setWithDivider(e.target.checked)}
                />
                divider
              </label>
            </Flex>
          </Flex>
        </Box>

        <Box border radius="lg" bg="surface" mt={4} className="code-card">
          <Flex justify="between" align="center" p={3} className="code-header">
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
                <pre
                  style={{
                    ...style,
                    margin: 0,
                    padding: 16,
                    fontSize: 13,
                    overflowX: "auto",
                  }}
                >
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

      <section className="docs-section">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Props</h2>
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
                ["direction", "'vertical' | 'horizontal'", "'vertical'"],
                ["gap", "0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | Responsive", "3"],
                ["align", "'start' | 'center' | 'end' | 'stretch' | 'baseline'", "â€”"],
                ["justify", "'start' | 'center' | 'end' | 'between' | 'around' | 'evenly'", "â€”"],
                ["wrap", "'nowrap' | 'wrap' | 'wrap-reverse'", "â€”"],
                ["inline", "boolean", "false"],
                ["divider", "ReactNode", "â€”"],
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
