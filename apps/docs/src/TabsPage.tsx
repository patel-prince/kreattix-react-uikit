import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import {
  Box,
  Button,
  Flex,
  Stack,
  Tabs,
  Text,
  type TabsColor,
  type TabsOrientation,
  type TabsRadius,
  type TabsSize,
  type TabsVariant,
} from "@kreattix/react-ui";
import { ExampleCode } from "./components/ExampleCode";

const VARIANTS: TabsVariant[] = ["underline", "soft", "pill", "enclosed", "enclosed-soft", "segmented"];
const COLORS: TabsColor[] = ["primary", "success", "warning", "danger", "info", "neutral"];
const SIZES: TabsSize[] = ["sm", "md", "lg"];
const RADII: TabsRadius[] = ["none", "sm", "md", "lg", "full"];
const ORIENTATIONS: TabsOrientation[] = ["horizontal", "vertical"];

export function TabsPage() {
  const [variant, setVariant] = useState<TabsVariant | "">("");
  const [color, setColor] = useState<TabsColor | "">("");
  const [size, setSize] = useState<TabsSize | "">("");
  const [radius, setRadius] = useState<TabsRadius | "">("");
  const [orientation, setOrientation] = useState<TabsOrientation | "">("");
  const [fullWidth, setFullWidth] = useState(false);
  const [showCode, setShowCode] = useState(false);

  const propsList: string[] = ['defaultValue="account"'];
  if (variant) propsList.push(`variant="${variant}"`);
  if (color) propsList.push(`color="${color}"`);
  if (size) propsList.push(`size="${size}"`);
  if (radius) propsList.push(`radius="${radius}"`);
  if (orientation) propsList.push(`orientation="${orientation}"`);
  if (fullWidth) propsList.push("fullWidth");

  const code = `import { Tabs } from "@kreattix/react-ui";\n\n<Tabs ${propsList.join(" ")}>\n  <Tabs.List>\n    <Tabs.Tab value="account">Account</Tabs.Tab>\n    <Tabs.Tab value="security">Security</Tabs.Tab>\n    <Tabs.Tab value="billing">Billing</Tabs.Tab>\n  </Tabs.List>\n  <Tabs.Panel value="account">Account settings</Tabs.Panel>\n  <Tabs.Panel value="security">Security settings</Tabs.Panel>\n  <Tabs.Panel value="billing">Billing settings</Tabs.Panel>\n</Tabs>`;

  return (
    <Stack gap={8}>
      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Playground</h2>
        <Box
          border
          radius="lg"
          overflow="hidden"
          style={{ display: "grid", gridTemplateColumns: "1fr 280px" }}
        >
          <Box p={6} bg="surface" style={{ minHeight: 220 }}>
            <Tabs
              defaultValue="account"
              variant={variant || undefined}
              color={color || undefined}
              size={size || undefined}
              radius={radius || undefined}
              orientation={orientation || undefined}
              fullWidth={fullWidth}
            >
              <Tabs.List>
                <Tabs.Tab value="account">Account</Tabs.Tab>
                <Tabs.Tab value="security">Security</Tabs.Tab>
                <Tabs.Tab value="billing">Billing</Tabs.Tab>
              </Tabs.List>
              <Tabs.Panel value="account">
                <Text color="muted">Manage your profile and account preferences.</Text>
              </Tabs.Panel>
              <Tabs.Panel value="security">
                <Text color="muted">Update your password and two-factor authentication.</Text>
              </Tabs.Panel>
              <Tabs.Panel value="billing">
                <Text color="muted">View invoices and manage payment methods.</Text>
              </Tabs.Panel>
            </Tabs>
          </Box>
          <Stack gap={3} p={4} borderLeft style={{ fontSize: 13 }}>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Variant</span>
              <select
                value={variant}
                onChange={(e) => setVariant(e.target.value as TabsVariant | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">Default (underline)</option>
                {VARIANTS.map((v) => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Color</span>
              <select
                value={color}
                onChange={(e) => setColor(e.target.value as TabsColor | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">Default</option>
                {COLORS.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Size</span>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value as TabsSize | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">Default (md)</option>
                {SIZES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Radius</span>
              <select
                value={radius}
                onChange={(e) => setRadius(e.target.value as TabsRadius | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">Default (md)</option>
                {RADII.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Orientation</span>
              <select
                value={orientation}
                onChange={(e) => setOrientation(e.target.value as TabsOrientation | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">Default (horizontal)</option>
                {ORIENTATIONS.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input type="checkbox" checked={fullWidth} onChange={(e) => setFullWidth(e.target.checked)} />
              fullWidth
            </label>
          </Stack>
        </Box>
        <Box mt={3} radius="md" border overflow="hidden">
          <Flex justify="between" align="center" p={3} bg="surface">
            <Button variant="ghost" color="neutral" size="sm" onClick={() => setShowCode(!showCode)}>
              {showCode ? "Hide Code" : "Show Code"}
            </Button>
            <Button variant="outline" color="neutral" size="sm" onClick={() => navigator.clipboard.writeText(code)}>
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
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Variants</h2>
        <Stack gap={6}>
          {VARIANTS.map((v) => (
            <Tabs key={v} defaultValue="one" variant={v}>
              <Tabs.List>
                <Tabs.Tab value="one">Overview</Tabs.Tab>
                <Tabs.Tab value="two">Analytics</Tabs.Tab>
                <Tabs.Tab value="three" disabled>Disabled</Tabs.Tab>
              </Tabs.List>
              <Tabs.Panel value="one">
                <Text color="muted">{v} variant overview panel.</Text>
              </Tabs.Panel>
              <Tabs.Panel value="two">
                <Text color="muted">{v} variant analytics panel.</Text>
              </Tabs.Panel>
            </Tabs>
          ))}
        </Stack>
        <ExampleCode
          code={`<Tabs defaultValue="one" variant="pill">\n  <Tabs.List>\n    <Tabs.Tab value="one">Overview</Tabs.Tab>\n    <Tabs.Tab value="two">Analytics</Tabs.Tab>\n  </Tabs.List>\n  <Tabs.Panel value="one">Overview content</Tabs.Panel>\n  <Tabs.Panel value="two">Analytics content</Tabs.Panel>\n</Tabs>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Props</h2>
        <Box border radius="lg" overflow="hidden">
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: "var(--kx-surface)", borderBottom: "1px solid var(--kx-border)", textAlign: "left" }}>
                <th style={{ padding: "10px 14px" }}>Prop</th>
                <th style={{ padding: "10px 14px" }}>Type</th>
                <th style={{ padding: "10px 14px" }}>Default</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["value", "string | number", "—"],
                ["defaultValue", "string | number", "—"],
                ["onValueChange", "(value: string | number) => void", "—"],
                ["variant", "'underline' | 'soft' | 'pill' | 'enclosed' | 'enclosed-soft' | 'segmented'", "'underline'"],
                ["color", "'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'", "—"],
                ["size", "'sm' | 'md' | 'lg'", "'md'"],
                ["radius", "'none' | 'sm' | 'md' | 'lg' | 'full'", "'md'"],
                ["orientation", "'horizontal' | 'vertical'", "'horizontal'"],
                ["fullWidth", "boolean", "false"],
              ].map(([prop, type, def]) => (
                <tr key={prop} style={{ borderBottom: "1px solid var(--kx-border)" }}>
                  <td style={{ padding: "10px 14px", fontFamily: "monospace" }}>{prop}</td>
                  <td style={{ padding: "10px 14px", fontFamily: "monospace" }}>{type}</td>
                  <td style={{ padding: "10px 14px", fontFamily: "monospace" }}>{def}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
      </section>
    </Stack>
  );
}
