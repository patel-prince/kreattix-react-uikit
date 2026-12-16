import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import {
  Box,
  Button,
  Divider,
  Flex,
  Stack,
  type DividerColor,
  type DividerLabelPosition,
  type DividerOrientation,
  type DividerVariant,
} from "@kreattix/react-ui";

const ORIENTATIONS: DividerOrientation[] = ["horizontal", "vertical"];
const VARIANTS: DividerVariant[] = ["solid", "dashed", "dotted"];
const COLORS: DividerColor[] = [
  "default",
  "muted",
  "primary",
  "success",
  "warning",
  "danger",
  "info",
];
const LABEL_POSITIONS: DividerLabelPosition[] = ["start", "center", "end"];

export function DividerPage() {
  const [orientation, setOrientation] = useState<DividerOrientation | "">("");
  const [variant, setVariant] = useState<DividerVariant | "">("");
  const [color, setColor] = useState<DividerColor | "">("");
  const [label, setLabel] = useState("OR");
  const [labelPosition, setLabelPosition] = useState<DividerLabelPosition | "">("");
  const [showCode, setShowCode] = useState(false);

  const propsList: string[] = [];
  if (orientation) propsList.push(`orientation="${orientation}"`);
  if (variant) propsList.push(`variant="${variant}"`);
  if (color) propsList.push(`color="${color}"`);
  if (label && orientation !== "vertical") propsList.push(`label="${label}"`);
  if (labelPosition && label && orientation !== "vertical") {
    propsList.push(`labelPosition="${labelPosition}"`);
  }

  const propsStr = propsList.length ? ` ${propsList.join(" ")}` : "";
  const code = `import { Divider } from "@kreattix/react-ui";\n\n<Divider${propsStr} />`;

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
          <Flex p={6} bg="surface" align="center" justify="center" overflow="auto" minW={0}>
            {orientation === "vertical" ? (
              <Flex align="center" gap={4} style={{ height: 120 }}>
                <Box>Left</Box>
                <Divider
                  orientation="vertical"
                  variant={variant || undefined}
                  color={color || undefined}
                />
                <Box>Right</Box>
              </Flex>
            ) : (
              <Stack gap={4} w="full">
                <Box>Above content</Box>
                <Divider
                  orientation={orientation || undefined}
                  variant={variant || undefined}
                  color={color || undefined}
                  label={label || undefined}
                  labelPosition={labelPosition || undefined}
                />
                <Box>Below content</Box>
              </Stack>
            )}
          </Flex>

          <Flex
            direction="column"
            gap={3}
            p={4}
            borderLeft
            overflowY="auto"
            style={{ fontSize: 13 }}
          >
            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Orientation</span>
              <select
                value={orientation}
                onChange={(e) => setOrientation(e.target.value as DividerOrientation | "")}
                style={{
                  padding: "6px 8px",
                  borderRadius: "var(--kx-radius-md)",
                  border: "1px solid var(--kx-border)",
                  backgroundColor: "var(--kx-bg)",
                  color: "var(--kx-text)",
                }}
              >
                <option value="">None (default)</option>
                {ORIENTATIONS.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Variant</span>
              <select
                value={variant}
                onChange={(e) => setVariant(e.target.value as DividerVariant | "")}
                style={{
                  padding: "6px 8px",
                  borderRadius: "var(--kx-radius-md)",
                  border: "1px solid var(--kx-border)",
                  backgroundColor: "var(--kx-bg)",
                  color: "var(--kx-text)",
                }}
              >
                <option value="">None (default)</option>
                {VARIANTS.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Color</span>
              <select
                value={color}
                onChange={(e) => setColor(e.target.value as DividerColor | "")}
                style={{
                  padding: "6px 8px",
                  borderRadius: "var(--kx-radius-md)",
                  border: "1px solid var(--kx-border)",
                  backgroundColor: "var(--kx-bg)",
                  color: "var(--kx-text)",
                }}
              >
                <option value="">None (default)</option>
                {COLORS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Label (horizontal only)</span>
              <input
                type="text"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder="e.g. OR"
                style={{
                  padding: "6px 8px",
                  borderRadius: "var(--kx-radius-md)",
                  border: "1px solid var(--kx-border)",
                  backgroundColor: "var(--kx-bg)",
                  color: "var(--kx-text)",
                }}
              />
            </label>

            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Label Position</span>
              <select
                value={labelPosition}
                onChange={(e) => setLabelPosition(e.target.value as DividerLabelPosition | "")}
                style={{
                  padding: "6px 8px",
                  borderRadius: "var(--kx-radius-md)",
                  border: "1px solid var(--kx-border)",
                  backgroundColor: "var(--kx-bg)",
                  color: "var(--kx-text)",
                }}
              >
                <option value="">None (default)</option>
                {LABEL_POSITIONS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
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
                ["orientation", "'horizontal' | 'vertical'", "'horizontal'"],
                ["variant", "'solid' | 'dashed' | 'dotted'", "'solid'"],
                [
                  "color",
                  "'default' | 'muted' | 'primary' | 'success' | 'warning' | 'danger' | 'info'",
                  "'default'",
                ],
                ["label", "ReactNode", "—"],
                ["labelPosition", "'start' | 'center' | 'end'", "'center'"],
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
