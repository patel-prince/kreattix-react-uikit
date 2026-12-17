import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import {
  Box,
  Button,
  Flex,
  Stack,
  Switch,
  type SwitchColor,
  type SwitchLabelPosition,
  type SwitchSize,
} from "@kreattix/react-ui";

const SIZES: SwitchSize[] = ["sm", "md", "lg"];
const COLORS: SwitchColor[] = ["primary", "success", "warning", "danger", "info", "neutral"];
const LABEL_POSITIONS: SwitchLabelPosition[] = ["start", "end"];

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

export function SwitchPage() {
  const [label, setLabel] = useState("Enable notifications");
  const [checked, setChecked] = useState(true);
  const [size, setSize] = useState<SwitchSize | "">("");
  const [color, setColor] = useState<SwitchColor | "">("");
  const [labelPosition, setLabelPosition] = useState<SwitchLabelPosition | "">("");
  const [disabled, setDisabled] = useState(false);
  const [showCode, setShowCode] = useState(false);

  const propsList: string[] = [];
  if (label) propsList.push(`label="${label}"`);
  if (checked) propsList.push("defaultChecked");
  if (size) propsList.push(`size="${size}"`);
  if (color) propsList.push(`color="${color}"`);
  if (labelPosition) propsList.push(`labelPosition="${labelPosition}"`);
  if (disabled) propsList.push("disabled");

  const propsStr = propsList.length ? ` ${propsList.join(" ")}` : "";
  const code = `import { Switch } from "@kreattix/react-ui";\n\n<Switch${propsStr} />`;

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
            <Switch
              label={label}
              checked={checked}
              onCheckedChange={setChecked}
              size={size || undefined}
              color={color || undefined}
              labelPosition={labelPosition || undefined}
              disabled={disabled}
            />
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
              <span>Label</span>
              <input
                type="text"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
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
                ["Color", color, setColor, COLORS],
                ["Label Position", labelPosition, setLabelPosition, LABEL_POSITIONS],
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

            <Flex gap={3} wrap="wrap">
              <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={(e) => setChecked(e.target.checked)}
                />
                checked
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
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Colors</h2>
        <Flex gap={4} wrap="wrap" align="center">
          {COLORS.map((c) => (
            <Switch key={c} color={c} defaultChecked label={c} />
          ))}
        </Flex>
        <ExampleCode
          code={COLORS.map((c) => `<Switch color="${c}" defaultChecked label="${c}" />`).join("\n")}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Sizes &amp; States</h2>
        <Flex gap={5} wrap="wrap" align="center">
          {SIZES.map((s) => (
            <Switch key={s} size={s} defaultChecked label={`size="${s}"`} />
          ))}
          <Switch labelPosition="start" defaultChecked label="Label start" />
          <Switch disabled defaultChecked label="Disabled" />
        </Flex>
        <ExampleCode
          code={`<Switch size="sm" defaultChecked label="sm" />\n<Switch size="md" defaultChecked label="md" />\n<Switch size="lg" defaultChecked label="lg" />\n<Switch labelPosition="start" defaultChecked label="Label start" />\n<Switch disabled defaultChecked label="Disabled" />`}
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
                ["checked / defaultChecked", "boolean", "false"],
                ["onCheckedChange", "(checked: boolean) => void", "—"],
                ["size", "'sm' | 'md' | 'lg'", "'md'"],
                [
                  "color",
                  "'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'",
                  "'primary'",
                ],
                ["label", "ReactNode", "—"],
                ["labelPosition", "'start' | 'end'", "'end'"],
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
