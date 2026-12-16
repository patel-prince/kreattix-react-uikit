import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import {
  Box,
  Button,
  Flex,
  type FlexAlign,
  type FlexDirection,
  type FlexGapValue,
  type FlexJustify,
  type FlexWrap,
} from "@kreattix/react-ui";

const DIRECTIONS: FlexDirection[] = ["row", "row-reverse", "column", "column-reverse"];
const ALIGNS: FlexAlign[] = ["start", "center", "end", "stretch", "baseline"];
const JUSTIFIES: FlexJustify[] = ["start", "center", "end", "between", "around", "evenly"];
const WRAPS: FlexWrap[] = ["nowrap", "wrap", "wrap-reverse"];
const GAPS: FlexGapValue[] = [0, 1, 2, 3, 4, 5, 6, 8, 10, 12];

export function FlexPage() {
  const [direction, setDirection] = useState<FlexDirection>("row");
  const [align, setAlign] = useState<FlexAlign | "">("center");
  const [justify, setJustify] = useState<FlexJustify | "">("start");
  const [wrap, setWrap] = useState<FlexWrap | "">("");
  const [gap, setGap] = useState<FlexGapValue | "">(3);
  const [inline, setInline] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [showItemCode, setShowItemCode] = useState(false);
  const [copiedItemCode, setCopiedItemCode] = useState(false);

  const itemCodeSnippet = [
    `import { Flex } from "@kreattix/react-ui";`,
    ``,
    `<Flex gap={3} p={4} bg="surface" radius="md" border>`,
    `  <Flex.Item p={3} bg="primary-alt" radius="md">Fixed</Flex.Item>`,
    `  <Flex.Item grow p={3} bg="primary-alt" radius="md">grow (fills remaining space)</Flex.Item>`,
    `  <Flex.Item p={3} bg="primary-alt" radius="md">Fixed</Flex.Item>`,
    `</Flex>`,
  ].join("\n");

  const propsList = [
    direction !== "row" ? `direction="${direction}"` : "",
    align ? `align="${align}"` : "",
    justify ? `justify="${justify}"` : "",
    wrap ? `wrap="${wrap}"` : "",
    gap !== "" ? `gap={${gap}}` : "",
    inline ? `inline` : "",
  ].filter(Boolean);

  const codeSnippet = [
    `import { Box, Flex } from "@kreattix/react-ui";`,
    ``,
    `<Flex ${propsList.join(" ")}>\n  <Box p={3} bg="primary-alt" radius="md" border>Item 1</Box>\n  <Box p={4} bg="primary-alt" radius="md" border>Item 2</Box>\n  <Box p={3} bg="primary-alt" radius="md" border>Item 3</Box>\n</Flex>`,
  ].join("\n");

  const copyCode = () => {
    navigator.clipboard?.writeText(codeSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1500);
  };

  return (
    <Flex direction="column" gap={8}>
      {/* Playground */}
      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Playground</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 300px",
            gap: 20,
            height: 400,
            border: "1px solid var(--kx-border)",
            borderRadius: "var(--kx-radius-lg)",
            overflow: "hidden",
          }}
        >
          <Box p={6} bg="surface" style={{ overflow: "auto", minWidth: 0 }}>
            <Flex
              direction={direction}
              align={align || undefined}
              justify={justify || undefined}
              wrap={wrap || undefined}
              gap={gap === "" ? undefined : gap}
              inline={inline}
              w="full"
              h="full"
            >
              <Box p={3} bg="primary-alt" radius="md" border>
                Item 1
              </Box>
              <Box p={4} bg="primary-alt" radius="md" border>
                Item 2
              </Box>
              <Box p={3} bg="primary-alt" radius="md" border>
                Item 3
              </Box>
            </Flex>
          </Box>

          <Flex
            direction="column"
            gap={3}
            p={4}
            style={{ borderLeft: "1px solid var(--kx-border)", fontSize: 13, overflowY: "auto" }}
          >
            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Direction</span>
              <select
                value={direction}
                onChange={(e) => setDirection(e.target.value as FlexDirection)}
                style={{
                  padding: "6px 8px",
                  borderRadius: 6,
                  border: "1px solid var(--kx-border)",
                  background: "var(--kx-bg)",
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
              <span>Align</span>
              <select
                value={align}
                onChange={(e) => setAlign(e.target.value as FlexAlign | "")}
                style={{
                  padding: "6px 8px",
                  borderRadius: 6,
                  border: "1px solid var(--kx-border)",
                  background: "var(--kx-bg)",
                }}
              >
                <option value="">None</option>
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
                  borderRadius: 6,
                  border: "1px solid var(--kx-border)",
                  background: "var(--kx-bg)",
                }}
              >
                <option value="">None</option>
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
                  borderRadius: 6,
                  border: "1px solid var(--kx-border)",
                  background: "var(--kx-bg)",
                }}
              >
                <option value="">None</option>
                {WRAPS.map((w) => (
                  <option key={w} value={w}>
                    {w}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Gap</span>
              <select
                value={gap}
                onChange={(e) =>
                  setGap(e.target.value === "" ? "" : (Number(e.target.value) as FlexGapValue))
                }
                style={{
                  padding: "6px 8px",
                  borderRadius: 6,
                  border: "1px solid var(--kx-border)",
                  background: "var(--kx-bg)",
                }}
              >
                <option value="">None</option>
                {GAPS.map((g) => (
                  <option key={g} value={g}>
                    {g}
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
              Inline Flex
            </label>
          </Flex>
        </div>

        {/* Collapsible Code Bar */}
        <Box mt={3} radius="md" border style={{ overflow: "hidden" }}>
          <Flex
            justify="between"
            align="center"
            px={3}
            py={2}
            bg="surface"
            style={{ borderBottom: showCode ? "1px solid var(--kx-border)" : "none" }}
          >
            <Button
              size="sm"
              variant="ghost"
              color="neutral"
              onClick={() => setShowCode(!showCode)}
            >
              {showCode ? "Hide Code" : "Show Code"}
            </Button>
            <Button size="sm" variant="outline" color="neutral" onClick={copyCode}>
              {copiedCode ? "Copied!" : "Copy"}
            </Button>
          </Flex>
          {showCode && (
            <Highlight theme={themes.vsDark} code={codeSnippet} language="tsx">
              {({ style, tokens, getLineProps, getTokenProps }) => (
                <pre
                  style={{
                    ...style,
                    padding: 16,
                    fontFamily: "var(--kx-font-mono)",
                    fontSize: 13,
                    overflowX: "auto",
                    margin: 0,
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

      {/* Flex.Item */}
      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Flex.Item</h2>
        <Flex gap={3} p={4} bg="surface" radius="md" border>
          <Flex.Item p={3} bg="primary-alt" radius="md">
            Fixed
          </Flex.Item>
          <Flex.Item grow p={3} bg="primary-alt" radius="md">
            grow (fills remaining space)
          </Flex.Item>
          <Flex.Item p={3} bg="primary-alt" radius="md">
            Fixed
          </Flex.Item>
        </Flex>
        <Box mt={3} radius="md" border style={{ overflow: "hidden" }}>
          <Flex
            justify="between"
            align="center"
            px={3}
            py={2}
            bg="surface"
            style={{ borderBottom: showItemCode ? "1px solid var(--kx-border)" : "none" }}
          >
            <Button
              size="sm"
              variant="ghost"
              color="neutral"
              onClick={() => setShowItemCode(!showItemCode)}
            >
              {showItemCode ? "Hide Code" : "Show Code"}
            </Button>
            <Button
              size="sm"
              variant="outline"
              color="neutral"
              onClick={() => {
                navigator.clipboard?.writeText(itemCodeSnippet);
                setCopiedItemCode(true);
                setTimeout(() => setCopiedItemCode(false), 1500);
              }}
            >
              {copiedItemCode ? "Copied!" : "Copy"}
            </Button>
          </Flex>
          {showItemCode && (
            <Highlight theme={themes.vsDark} code={itemCodeSnippet} language="tsx">
              {({ style, tokens, getLineProps, getTokenProps }) => (
                <pre
                  style={{
                    ...style,
                    padding: 16,
                    fontFamily: "var(--kx-font-mono)",
                    fontSize: 13,
                    overflowX: "auto",
                    margin: 0,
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

      {/* Flex Props API */}
      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Flex Props</h2>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: 13,
            border: "1px solid var(--kx-border)",
          }}
        >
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
              [
                "direction",
                "'row' | 'row-reverse' | 'column' | 'column-reverse' | Responsive",
                "'row'",
              ],
              ["align", "'start' | 'center' | 'end' | 'stretch' | 'baseline'", "—"],
              ["justify", "'start' | 'center' | 'end' | 'between' | 'around' | 'evenly'", "—"],
              ["wrap", "'nowrap' | 'wrap' | 'wrap-reverse'", "—"],
              [
                "gap / rowGap / columnGap",
                "0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | Responsive",
                "—",
              ],
              ["inline", "boolean", "false"],
            ].map(([prop, type, def]) => (
              <tr key={prop}>
                <td
                  style={{
                    padding: "8px 12px",
                    borderBottom: "1px solid var(--kx-border)",
                    fontFamily: "var(--kx-font-mono)",
                  }}
                >
                  {prop}
                </td>
                <td
                  style={{
                    padding: "8px 12px",
                    borderBottom: "1px solid var(--kx-border)",
                    fontFamily: "var(--kx-font-mono)",
                    color: "var(--kx-text-muted)",
                  }}
                >
                  {type}
                </td>
                <td
                  style={{
                    padding: "8px 12px",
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
      </section>

      {/* Flex.Item Props API */}
      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Flex.Item Props</h2>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: 13,
            border: "1px solid var(--kx-border)",
          }}
        >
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
              ["grow", "boolean | 0 | 1", "—"],
              ["shrink", "boolean | 0 | 1", "—"],
              ["basis", "'auto' | 'full' | 0", "—"],
              ["alignSelf", "'auto' | 'start' | 'center' | 'end' | 'stretch' | 'baseline'", "—"],
              ["order", "number", "—"],
            ].map(([prop, type, def]) => (
              <tr key={prop}>
                <td
                  style={{
                    padding: "8px 12px",
                    borderBottom: "1px solid var(--kx-border)",
                    fontFamily: "var(--kx-font-mono)",
                  }}
                >
                  {prop}
                </td>
                <td
                  style={{
                    padding: "8px 12px",
                    borderBottom: "1px solid var(--kx-border)",
                    fontFamily: "var(--kx-font-mono)",
                    color: "var(--kx-text-muted)",
                  }}
                >
                  {type}
                </td>
                <td
                  style={{
                    padding: "8px 12px",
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
      </section>
    </Flex>
  );
}
