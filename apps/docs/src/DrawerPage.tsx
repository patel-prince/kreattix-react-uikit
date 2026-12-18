import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import {
  Box,
  Button,
  Drawer,
  Flex,
  Stack,
  Text,
  type DrawerPlacement,
  type DrawerSize,
} from "@kreattix/react-ui";
import { ExampleCode } from "./components/ExampleCode";

const PLACEMENTS: DrawerPlacement[] = ["right", "left", "top", "bottom"];
const SIZES: DrawerSize[] = ["sm", "md", "lg", "xl", "full"];

export function DrawerPage() {
  const [open, setOpen] = useState(false);
  const [placement, setPlacement] = useState<DrawerPlacement | "">("");
  const [size, setSize] = useState<DrawerSize | "">("");
  const [closable, setClosable] = useState(true);
  const [divided, setDivided] = useState(true);
  const [showCode, setShowCode] = useState(false);

  const propsList: string[] = ["open={open}", "onOpenChange={setOpen}", 'title="Settings"'];
  if (placement) propsList.push(`placement="${placement}"`);
  if (size) propsList.push(`size="${size}"`);
  if (!closable) propsList.push("closable={false}");
  if (!divided) propsList.push("divided={false}");

  const code = `import { Button, Drawer } from "@kreattix/react-ui";\nimport { useState } from "react";\n\nconst [open, setOpen] = useState(false);\n\n<Button onClick={() => setOpen(true)}>Open Drawer</Button>\n<Drawer ${propsList.join(" ")}>\n  Drawer content goes here.\n</Drawer>`;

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
          <Flex align="center" justify="center" p={8} bg="surface" style={{ minHeight: 220 }}>
            <Button onClick={() => setOpen(true)}>Open Drawer</Button>
            <Drawer
              open={open}
              onOpenChange={setOpen}
              title="Settings"
              description="Manage your workspace preferences."
              placement={placement || undefined}
              size={size || undefined}
              closable={closable}
              divided={divided}
              footer={
                <>
                  <Button variant="ghost" color="neutral" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setOpen(false)}>Save</Button>
                </>
              }
            >
              <Text color="muted">
                This drawer slides in from any edge and supports focus trapping, Escape key dismissal, and custom footer actions.
              </Text>
            </Drawer>
          </Flex>
          <Stack gap={3} p={4} borderLeft style={{ fontSize: 13 }}>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Placement</span>
              <select
                value={placement}
                onChange={(e) => setPlacement(e.target.value as DrawerPlacement | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">Default (right)</option>
                {PLACEMENTS.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Size</span>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value as DrawerSize | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">Default (md)</option>
                {SIZES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input type="checkbox" checked={closable} onChange={(e) => setClosable(e.target.checked)} />
              closable
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input type="checkbox" checked={divided} onChange={(e) => setDivided(e.target.checked)} />
              divided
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
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Usage</h2>
        <ExampleCode
          code={`<Drawer\n  open={open}\n  onOpenChange={setOpen}\n  placement="left"\n  title="Navigation"\n  footer={<Button onClick={() => setOpen(false)}>Close</Button>}\n>\n  Drawer body content\n</Drawer>`}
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
                ["open", "boolean", "—"],
                ["defaultOpen", "boolean", "false"],
                ["onOpenChange", "(open: boolean) => void", "—"],
                ["onOpen", "() => void", "—"],
                ["onClose", "() => void", "—"],
                ["title", "ReactNode", "—"],
                ["description", "ReactNode", "—"],
                ["footer", "ReactNode", "—"],
                ["placement", "'left' | 'right' | 'top' | 'bottom'", "'right'"],
                ["size", "'sm' | 'md' | 'lg' | 'xl' | 'full'", "'md'"],
                ["closable", "boolean", "true"],
                ["closeIcon", "ReactNode", "Default close icon"],
                ["closeOnBackdropClick", "boolean", "true"],
                ["divided", "boolean", "true"],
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
