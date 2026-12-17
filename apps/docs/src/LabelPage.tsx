import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import { Box, Button, Flex, Input, Label, Stack, type LabelSize } from "@kreattix/react-ui";

const SIZES: LabelSize[] = ["sm", "md", "lg"];

function ExampleCode({ code }: { code: string }) {
  const [open, setOpen] = useState(false);
  return (
    <Box mt={3} radius="md" border overflow="hidden">
      <Flex justify="between" align="center" p={3} bg="surface">
        <Button variant="ghost" color="neutral" size="sm" onClick={() => setOpen(!open)}>
          {open ? "Hide Code" : "Show Code"}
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
      {open && (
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
  );
}

export function LabelPage() {
  const [text, setText] = useState("Email Address");
  const [size, setSize] = useState<LabelSize | "">("");
  const [required, setRequired] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [showCode, setShowCode] = useState(false);

  const propsList: string[] = [];
  if (size) propsList.push(`size="${size}"`);
  if (required) propsList.push("required");
  if (disabled) propsList.push("disabled");

  const propsStr = propsList.length ? ` ${propsList.join(" ")}` : "";
  const code = `import { Label } from "@kreattix/react-ui";\n\n<Label${propsStr}>${text}</Label>`;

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
            <Label size={size || undefined} required={required} disabled={disabled}>
              {text}
            </Label>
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
              <span>Text</span>
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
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
              <span>Size</span>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value as LabelSize | "")}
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

            <Flex gap={4}>
              <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <input
                  type="checkbox"
                  checked={required}
                  onChange={(e) => setRequired(e.target.checked)}
                />
                required
              </label>
              <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <input
                  type="checkbox"
                  checked={disabled}
                  onChange={(e) => setDisabled(e.target.checked)}
                />
                disabled
              </label>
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
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Sizes &amp; States</h2>
        <Flex gap={6} wrap="wrap" align="center">
          {SIZES.map((s) => (
            <Label key={s} size={s}>
              size=&quot;{s}&quot;
            </Label>
          ))}
          <Label required>Required</Label>
          <Label disabled>Disabled</Label>
        </Flex>
        <ExampleCode
          code={`<Label size="sm">size="sm"</Label>\n<Label size="md">size="md"</Label>\n<Label size="lg">size="lg"</Label>\n<Label required>Required</Label>\n<Label disabled>Disabled</Label>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>With Input</h2>
        <Stack gap={2} maxW={300}>
          <Label htmlFor="label-demo-input" required>
            Email
          </Label>
          <Input id="label-demo-input" placeholder="you@example.com" fullWidth />
        </Stack>
        <ExampleCode
          code={`<Stack gap={2}>\n  <Label htmlFor="email" required>Email</Label>\n  <Input id="email" placeholder="you@example.com" fullWidth />\n</Stack>`}
        />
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
                ["size", "'sm' | 'md' | 'lg'", "'md'"],
                ["required", "boolean", "false"],
                ["disabled", "boolean", "false"],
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
