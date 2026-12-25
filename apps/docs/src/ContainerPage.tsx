import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import { Box, Button, Container, Flex, Stack, type ContainerSize } from "@kreattix/react-ui";

const SIZES: ContainerSize[] = ["sm", "md", "lg", "xl", "2xl", "fluid", "full"];

export function ContainerPage() {
  const [size, setSize] = useState<ContainerSize | "">("");
  const [showCode, setShowCode] = useState(false);

  const propsList: string[] = [];
  if (size) propsList.push(`size="${size}"`);

  const propsStr = propsList.length ? ` ${propsList.join(" ")}` : "";
  const code = `import { Box, Container } from "@kreattix/react-ui";\n\n<Container${propsStr}>\n  <Box p={4} bg="primary-subtle" radius="md" border>\n    Container (${size})\n  </Box>\n</Container>`;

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
            <Container size={size || undefined}>
              <Box p={4} bg="primary-subtle" radius="md" border>
                Container ({size || "default"})
              </Box>
            </Container>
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
              <span>Size</span>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value as ContainerSize | "")}
                style={{
                  padding: "6px 8px",
                  borderRadius: "var(--kx-radius-md)",
                  border: "1px solid var(--kx-border)",
                  backgroundColor: "var(--kx-bg)",
                  color: "var(--kx-text)",
                }}
              >
                <option value="">None (default)</option>
                {SIZES.map((s) => (
                  <option key={s} value={s}>
                    {s}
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
              {[["size", "'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'fluid' | 'full'", "â€”"]].map(
                ([prop, type, def]) => (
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
                ),
              )}
            </tbody>
          </table>
        </Box>
      </section>
    </Stack>
  );
}
