import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import {
  Box,
  Button,
  Flex,
  Stack,
  Text,
  type BoxColor,
  type TextAlign,
  type TextFamily,
  type TextLineClamp,
  type TextSize,
  type TextTransform,
  type TextWeight,
} from "@kreattix/react-ui";

const SIZES: TextSize[] = ["xs", "sm", "md", "lg", "xl"];
const WEIGHTS: TextWeight[] = ["normal", "medium", "semibold", "bold"];
const ALIGNS: TextAlign[] = ["left", "center", "right", "justify"];
const FAMILIES: TextFamily[] = ["sans", "mono"];
const TRANSFORMS: TextTransform[] = ["none", "uppercase", "lowercase", "capitalize"];
const COLORS: BoxColor[] = ["text", "muted", "primary", "success", "warning", "danger", "info"];
const CLAMPS: TextLineClamp[] = [1, 2, 3, 4, 5, 6];

export function TextPage() {
  const [content, setContent] = useState(
    "The quick brown fox jumps over the lazy dog. Build fast, accessible interfaces with @kreattix/react-ui.",
  );
  const [size, setSize] = useState<TextSize | "">("");
  const [weight, setWeight] = useState<TextWeight | "">("");
  const [align, setAlign] = useState<TextAlign | "">("");
  const [family, setFamily] = useState<TextFamily | "">("");
  const [transform, setTransform] = useState<TextTransform | "">("");
  const [color, setColor] = useState<BoxColor | "">("");
  const [lineClamp, setLineClamp] = useState<TextLineClamp | "">("");
  const [italic, setItalic] = useState(false);
  const [underline, setUnderline] = useState(false);
  const [strikethrough, setStrikethrough] = useState(false);
  const [truncate, setTruncate] = useState(false);
  const [showCode, setShowCode] = useState(false);

  const propsList: string[] = [];
  if (size) propsList.push(`size="${size}"`);
  if (weight) propsList.push(`weight="${weight}"`);
  if (align) propsList.push(`align="${align}"`);
  if (family) propsList.push(`family="${family}"`);
  if (transform) propsList.push(`transform="${transform}"`);
  if (color) propsList.push(`color="${color}"`);
  if (lineClamp) propsList.push(`lineClamp={${lineClamp}}`);
  if (italic) propsList.push("italic");
  if (underline) propsList.push("underline");
  if (strikethrough) propsList.push("strikethrough");
  if (truncate) propsList.push("truncate");

  const propsStr = propsList.length ? ` ${propsList.join(" ")}` : "";
  const code = `import { Text } from "@kreattix/react-ui";\n\n<Text${propsStr}>\n  ${content}\n</Text>`;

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
            <Text
              size={size || undefined}
              weight={weight || undefined}
              align={align || undefined}
              family={family || undefined}
              transform={transform || undefined}
              color={color || undefined}
              lineClamp={lineClamp || undefined}
              italic={italic}
              underline={underline}
              strikethrough={strikethrough}
              truncate={truncate}
              w="full"
            >
              {content}
            </Text>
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
              <span>Content</span>
              <input
                type="text"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                style={{
                  padding: "6px 8px",
                  borderRadius: "var(--kx-radius-md)",
                  border: "1px solid var(--kx-border)",
                  backgroundColor: "var(--kx-bg)",
                  color: "var(--kx-text)",
                }}
              />
            </label>

            {(
              [
                ["Size", size, setSize, SIZES],
                ["Weight", weight, setWeight, WEIGHTS],
                ["Align", align, setAlign, ALIGNS],
                ["Family", family, setFamily, FAMILIES],
                ["Transform", transform, setTransform, TRANSFORMS],
                ["Color", color, setColor, COLORS],
              ] as const
            ).map(([labelText, val, setter, opts]) => (
              <label key={labelText} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span>{labelText}</span>
                <select
                  value={val}
                  onChange={(e) => (setter as (v: string) => void)(e.target.value)}
                  style={{
                    padding: "6px 8px",
                    borderRadius: "var(--kx-radius-md)",
                    border: "1px solid var(--kx-border)",
                    backgroundColor: "var(--kx-bg)",
                    color: "var(--kx-text)",
                  }}
                >
                  <option value="">None (default)</option>
                  {opts.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </label>
            ))}

            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Line Clamp</span>
              <select
                value={lineClamp}
                onChange={(e) =>
                  setLineClamp(e.target.value ? (Number(e.target.value) as TextLineClamp) : "")
                }
                style={{
                  padding: "6px 8px",
                  borderRadius: "var(--kx-radius-md)",
                  border: "1px solid var(--kx-border)",
                  backgroundColor: "var(--kx-bg)",
                  color: "var(--kx-text)",
                }}
              >
                <option value="">None (default)</option>
                {CLAMPS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <Flex gap={3} wrap="wrap">
              {(
                [
                  ["italic", italic, setItalic],
                  ["underline", underline, setUnderline],
                  ["strikethrough", strikethrough, setStrikethrough],
                  ["truncate", truncate, setTruncate],
                ] as const
              ).map(([labelText, checked, setter]) => (
                <label key={labelText} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => setter(e.target.checked)}
                  />
                  {labelText}
                </label>
              ))}
            </Flex>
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
                ["size", "'xs' | 'sm' | 'md' | 'lg' | 'xl'", "'md'"],
                ["weight", "'normal' | 'medium' | 'semibold' | 'bold'", "—"],
                ["align", "'left' | 'center' | 'right' | 'justify'", "—"],
                ["family", "'sans' | 'mono'", "'sans'"],
                ["transform", "'uppercase' | 'lowercase' | 'capitalize' | 'none'", "—"],
                [
                  "color",
                  "'text' | 'muted' | 'primary' | 'success' | 'warning' | 'danger' | 'info'",
                  "—",
                ],
                ["italic / underline / strikethrough", "boolean", "false"],
                ["truncate", "boolean", "false"],
                ["lineClamp", "1 | 2 | 3 | 4 | 5 | 6", "—"],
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
