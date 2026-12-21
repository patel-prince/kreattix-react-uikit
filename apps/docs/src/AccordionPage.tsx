import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import {
  Accordion,
  Box,
  Button,
  Flex,
  Stack,
  type AccordionColor,
  type AccordionRadius,
  type AccordionSize,
  type AccordionVariant,
} from "@kreattix/react-ui";
import { ExampleCode } from "./components/ExampleCode";

const VARIANTS: AccordionVariant[] = ["bordered", "default", "ghost"];
const COLORS: AccordionColor[] = ["primary", "success", "warning", "danger", "info", "neutral"];
const SIZES: AccordionSize[] = ["sm", "md", "lg"];
const RADII: AccordionRadius[] = ["none", "sm", "md", "lg", "full"];

export function AccordionPage() {
  const [variant, setVariant] = useState<AccordionVariant | "">("");
  const [color, setColor] = useState<AccordionColor | "">("");
  const [size, setSize] = useState<AccordionSize | "">("");
  const [radius, setRadius] = useState<AccordionRadius | "">("");
  const [multiple, setMultiple] = useState(false);
  const [separated, setSeparated] = useState(false);
  const [filled, setFilled] = useState(true);
  const [hoverable, setHoverable] = useState(true);
  const [horizontal, setHorizontal] = useState(false);
  const [showCode, setShowCode] = useState(false);

  const propsList: string[] = ['defaultValue={["item-1"]}'];
  if (variant) propsList.push(`variant="${variant}"`);
  if (color) propsList.push(`color="${color}"`);
  if (size) propsList.push(`size="${size}"`);
  if (radius) propsList.push(`radius="${radius}"`);
  if (multiple) propsList.push("multiple");
  if (separated) propsList.push("separated");
  if (!filled) propsList.push("filled={false}");
  if (!hoverable) propsList.push("hoverable={false}");
  if (horizontal) propsList.push('orientation="horizontal"');

  const code = `import { Accordion } from "@kreattix/react-ui";\n\n<Accordion ${propsList.join(" ")}>\n  <Accordion.Item value="item-1">\n    <Accordion.Trigger>What is @kreattix/react-ui?</Accordion.Trigger>\n    <Accordion.Panel>An enterprise React 19+ UI kit built on Base UI.</Accordion.Panel>\n  </Accordion.Item>\n  <Accordion.Item value="item-2">\n    <Accordion.Trigger>Does it support dark mode?</Accordion.Trigger>\n    <Accordion.Panel>Yes, via ThemeProvider and CSS variables.</Accordion.Panel>\n  </Accordion.Item>\n</Accordion>`;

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
            <Accordion
              defaultValue={["item-1"]}
              variant={variant || undefined}
              color={color || undefined}
              size={size || undefined}
              radius={radius || undefined}
              multiple={multiple}
              separated={separated}
              filled={filled}
              hoverable={hoverable}
              orientation={horizontal ? "horizontal" : "vertical"}
            >
              <Accordion.Item value="item-1">
                <Accordion.Trigger>What is @kreattix/react-ui?</Accordion.Trigger>
                <Accordion.Panel>
                  An enterprise React 19+ UI kit built on Base UI primitives with CSS Modules and design tokens.
                </Accordion.Panel>
              </Accordion.Item>
              <Accordion.Item value="item-2">
                <Accordion.Trigger>Does it support dark mode?</Accordion.Trigger>
                <Accordion.Panel>
                  Yes, via ThemeProvider and CSS custom properties.
                </Accordion.Panel>
              </Accordion.Item>
              <Accordion.Item value="item-3">
                <Accordion.Trigger>Is it accessible?</Accordion.Trigger>
                <Accordion.Panel>
                  Yes. Base UI sets the ARIA attributes, and Accordion adds arrow-key focus movement.
                </Accordion.Panel>
              </Accordion.Item>
            </Accordion>
          </Box>
          <Stack gap={3} p={4} borderLeft style={{ fontSize: 13 }}>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Variant</span>
              <select
                value={variant}
                onChange={(e) => setVariant(e.target.value as AccordionVariant | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">Default (bordered)</option>
                {VARIANTS.map((v) => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Color</span>
              <select
                value={color}
                onChange={(e) => setColor(e.target.value as AccordionColor | "")}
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
                onChange={(e) => setSize(e.target.value as AccordionSize | "")}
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
                onChange={(e) => setRadius(e.target.value as AccordionRadius | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">Default (md)</option>
                {RADII.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input type="checkbox" checked={multiple} onChange={(e) => setMultiple(e.target.checked)} />
              multiple
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input type="checkbox" checked={separated} onChange={(e) => setSeparated(e.target.checked)} />
              separated
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input type="checkbox" checked={filled} onChange={(e) => setFilled(e.target.checked)} />
              filled
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input type="checkbox" checked={hoverable} onChange={(e) => setHoverable(e.target.checked)} />
              hoverable
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input type="checkbox" checked={horizontal} onChange={(e) => setHorizontal(e.target.checked)} />
              horizontal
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
            <Accordion key={v} defaultValue={["a"]} variant={v}>
              <Accordion.Item value="a">
                <Accordion.Trigger>{v} — Item 1</Accordion.Trigger>
                <Accordion.Panel>Content for {v} item 1.</Accordion.Panel>
              </Accordion.Item>
              <Accordion.Item value="b">
                <Accordion.Trigger>{v} — Item 2</Accordion.Trigger>
                <Accordion.Panel>Content for {v} item 2.</Accordion.Panel>
              </Accordion.Item>
            </Accordion>
          ))}
        </Stack>
        <ExampleCode
          code={`<Accordion defaultValue={["a"]} variant="bordered" separated>\n  <Accordion.Item value="a">\n    <Accordion.Trigger>Item 1</Accordion.Trigger>\n    <Accordion.Panel>Content 1</Accordion.Panel>\n  </Accordion.Item>\n</Accordion>`}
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
                ["multiple", "boolean", "false"],
                ["value", "string[]", "—"],
                ["defaultValue", "string[]", "—"],
                ["onValueChange", "(value: string[], eventDetails) => void", "—"],
                ["variant", "'bordered' | 'default' | 'ghost'", "'bordered'"],
                ["separated", "boolean", "false"],
                ["filled", "boolean", "true"],
                ["hoverable", "boolean", "true"],
                ["color", "'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'", "—"],
                ["size", "'sm' | 'md' | 'lg'", "'md'"],
                ["radius", "'none' | 'sm' | 'md' | 'lg' | 'full'", "'md'"],
                ["disabled", "boolean", "false"],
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
        <p style={{ marginTop: 10, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Root, Item, Trigger and Panel also accept all Base UI props and HTML props for that element,
          plus a ref. Our own props above win when a name is the same.
        </p>
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Parts</h2>
        <Box border radius="lg" overflow="hidden">
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: "var(--kx-surface)", borderBottom: "1px solid var(--kx-border)", textAlign: "left" }}>
                <th style={{ padding: "10px 14px" }}>Part</th>
                <th style={{ padding: "10px 14px" }}>Role</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Accordion", "Root. Holds value, variant and layout props. Forwards div props and ref."],
                ["Accordion.Item", "One section. Needs a unique value. Sets the item border and fill. Forwards Base UI Item props and ref."],
                ["Accordion.Trigger", "Toggle button inside a heading. Wraps children in Accordion.Header. Takes icon to replace the chevron. Forwards button props and ref."],
                ["Accordion.Panel", "Content area under a trigger. Closed content is removed unless keepMounted is set. Forwards div props and ref."],
              ].map(([part, role]) => (
                <tr key={part} style={{ borderBottom: "1px solid var(--kx-border)" }}>
                  <td style={{ padding: "10px 14px", fontFamily: "monospace" }}>{part}</td>
                  <td style={{ padding: "10px 14px" }}>{role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Keyboard</h2>
        <Box border radius="lg" overflow="hidden">
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: "var(--kx-surface)", borderBottom: "1px solid var(--kx-border)", textAlign: "left" }}>
                <th style={{ padding: "10px 14px" }}>Key</th>
                <th style={{ padding: "10px 14px" }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Tab / Shift+Tab", "Move to the next or previous trigger, then into the open panel."],
                ["ArrowDown / ArrowRight", "Move focus to the next enabled trigger. Wraps to the first."],
                ["ArrowUp / ArrowLeft", "Move focus to the previous enabled trigger. Wraps to the last."],
                ["Home", "Move focus to the first enabled trigger."],
                ["End", "Move focus to the last enabled trigger."],
                ["Enter / Space", "Open or close the item that has focus."],
              ].map(([key, action]) => (
                <tr key={key} style={{ borderBottom: "1px solid var(--kx-border)" }}>
                  <td style={{ padding: "10px 14px", fontFamily: "monospace" }}>{key}</td>
                  <td style={{ padding: "10px 14px" }}>{action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
      </section>
    </Stack>
  );
}
