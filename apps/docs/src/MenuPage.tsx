import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import {
  Box,
  Button,
  Flex,
  Menu,
  Stack,
  type MenuAlign,
  type MenuRadius,
  type MenuSide,
} from "@kreattix/react-ui";
import { ExampleCode } from "./components/ExampleCode";

const SIDES: MenuSide[] = ["bottom", "top", "left", "right"];
const ALIGNS: MenuAlign[] = ["start", "center", "end"];
const RADII: MenuRadius[] = ["none", "sm", "md", "lg", "full"];

export function MenuPage() {
  const [side, setSide] = useState<MenuSide | "">("");
  const [align, setAlign] = useState<MenuAlign | "">("");
  const [radius, setRadius] = useState<MenuRadius | "">("");
  const [showCode, setShowCode] = useState(false);

  const propsList: string[] = [];
  if (side) propsList.push(`side="${side}"`);
  if (align) propsList.push(`align="${align}"`);
  if (radius) propsList.push(`radius="${radius}"`);
  const propsStr = propsList.length ? ` ${propsList.join(" ")}` : "";

  const code = `import { Button, Menu } from "@kreattix/react-ui";\n\n<Menu>\n  <Menu.Trigger>\n    <Button variant="outline">Actions</Button>\n  </Menu.Trigger>\n  <Menu.Content${propsStr}>\n    <Menu.Label>Account</Menu.Label>\n    <Menu.Item shortcut="⌘P">Profile</Menu.Item>\n    <Menu.Item shortcut="⌘S">Settings</Menu.Item>\n    <Menu.Separator />\n    <Menu.Item danger>Delete</Menu.Item>\n  </Menu.Content>\n</Menu>`;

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
            <Menu>
              <Menu.Trigger>
                <Button variant="outline">Open Menu</Button>
              </Menu.Trigger>
              <Menu.Content
                side={side || undefined}
                align={align || undefined}
                radius={radius || undefined}
              >
                <Menu.Group>
                  <Menu.Label>Account</Menu.Label>
                  <Menu.Item shortcut="⌘P">Profile</Menu.Item>
                  <Menu.Item shortcut="⌘S">Settings</Menu.Item>
                  <Menu.Sub>
                    <Menu.SubTrigger>Share</Menu.SubTrigger>
                    <Menu.Content side="right" align="start">
                      <Menu.Item>Copy Link</Menu.Item>
                      <Menu.Item>Email</Menu.Item>
                    </Menu.Content>
                  </Menu.Sub>
                  <Menu.Item disabled>Billing (Disabled)</Menu.Item>
                </Menu.Group>
                <Menu.Separator />
                <Menu.Item danger shortcut="⌫">
                  Delete Account
                </Menu.Item>
              </Menu.Content>
            </Menu>
          </Flex>
          <Stack gap={3} p={4} borderLeft style={{ fontSize: 13 }}>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Side</span>
              <select
                value={side}
                onChange={(e) => setSide(e.target.value as MenuSide | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">Default (bottom)</option>
                {SIDES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Align</span>
              <select
                value={align}
                onChange={(e) => setAlign(e.target.value as MenuAlign | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">Default (start)</option>
                {ALIGNS.map((a) => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Radius</span>
              <select
                value={radius}
                onChange={(e) => setRadius(e.target.value as MenuRadius | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">Default (md)</option>
                {RADII.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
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
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Examples</h2>
        <Stack gap={6}>
          <div>
            <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>1. Basic Menu</h3>
            <Menu>
              <Menu.Trigger>
                <Button variant="outline">File</Button>
              </Menu.Trigger>
              <Menu.Content>
                <Menu.Item>New File</Menu.Item>
                <Menu.Item>Open...</Menu.Item>
                <Menu.Item>Save</Menu.Item>
              </Menu.Content>
            </Menu>
            <ExampleCode
              code={`<Menu>\n  <Menu.Trigger><Button variant="outline">File</Button></Menu.Trigger>\n  <Menu.Content>\n    <Menu.Item>New File</Menu.Item>\n    <Menu.Item>Open...</Menu.Item>\n    <Menu.Item>Save</Menu.Item>\n  </Menu.Content>\n</Menu>`}
            />
          </div>

          <div>
            <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>2. With Shortcuts</h3>
            <Menu>
              <Menu.Trigger>
                <Button variant="outline">Edit</Button>
              </Menu.Trigger>
              <Menu.Content>
                <Menu.Item shortcut="⌘Z">Undo</Menu.Item>
                <Menu.Item shortcut="⌘Y">Redo</Menu.Item>
                <Menu.Separator />
                <Menu.Item shortcut="⌘C">Copy</Menu.Item>
                <Menu.Item shortcut="⌘V">Paste</Menu.Item>
              </Menu.Content>
            </Menu>
            <ExampleCode
              code={`<Menu>\n  <Menu.Trigger><Button variant="outline">Edit</Button></Menu.Trigger>\n  <Menu.Content>\n    <Menu.Item shortcut="⌘Z">Undo</Menu.Item>\n    <Menu.Item shortcut="⌘Y">Redo</Menu.Item>\n    <Menu.Separator />\n    <Menu.Item shortcut="⌘C">Copy</Menu.Item>\n    <Menu.Item shortcut="⌘V">Paste</Menu.Item>\n  </Menu.Content>\n</Menu>`}
            />
          </div>

          <div>
            <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>3. Grouped & Disabled Items</h3>
            <Menu>
              <Menu.Trigger>
                <Button variant="outline">Account</Button>
              </Menu.Trigger>
              <Menu.Content>
                <Menu.Group>
                  <Menu.Label>Signed in as john@acme.com</Menu.Label>
                  <Menu.Item>Profile</Menu.Item>
                  <Menu.Item>Settings</Menu.Item>
                  <Menu.Item disabled>Admin Console (Locked)</Menu.Item>
                </Menu.Group>
              </Menu.Content>
            </Menu>
            <ExampleCode
              code={`<Menu>\n  <Menu.Trigger><Button variant="outline">Account</Button></Menu.Trigger>\n  <Menu.Content>\n    <Menu.Group>\n      <Menu.Label>Signed in as john@acme.com</Menu.Label>\n      <Menu.Item>Profile</Menu.Item>\n      <Menu.Item>Settings</Menu.Item>\n      <Menu.Item disabled>Admin Console (Locked)</Menu.Item>\n    </Menu.Group>\n  </Menu.Content>\n</Menu>`}
            />
          </div>

          <div>
            <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>4. Submenu</h3>
            <Menu>
              <Menu.Trigger>
                <Button variant="outline">Share</Button>
              </Menu.Trigger>
              <Menu.Content>
                <Menu.Item>Copy Link</Menu.Item>
                <Menu.Sub>
                  <Menu.SubTrigger>Export As</Menu.SubTrigger>
                  <Menu.Content side="right" align="start">
                    <Menu.Item>PDF</Menu.Item>
                    <Menu.Item>PNG</Menu.Item>
                    <Menu.Item>SVG</Menu.Item>
                  </Menu.Content>
                </Menu.Sub>
              </Menu.Content>
            </Menu>
            <ExampleCode
              code={`<Menu>\n  <Menu.Trigger><Button variant="outline">Share</Button></Menu.Trigger>\n  <Menu.Content>\n    <Menu.Item>Copy Link</Menu.Item>\n    <Menu.Sub>\n      <Menu.SubTrigger>Export As</Menu.SubTrigger>\n      <Menu.Content side="right" align="start">\n        <Menu.Item>PDF</Menu.Item>\n        <Menu.Item>PNG</Menu.Item>\n      </Menu.Content>\n    </Menu.Sub>\n  </Menu.Content>\n</Menu>`}
            />
          </div>

          <div>
            <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>5. Destructive Action</h3>
            <Menu>
              <Menu.Trigger>
                <Button variant="outline">Manage</Button>
              </Menu.Trigger>
              <Menu.Content>
                <Menu.Item>Rename</Menu.Item>
                <Menu.Item>Duplicate</Menu.Item>
                <Menu.Separator />
                <Menu.Item danger shortcut="⌫">Delete</Menu.Item>
              </Menu.Content>
            </Menu>
            <ExampleCode
              code={`<Menu>\n  <Menu.Trigger><Button variant="outline">Manage</Button></Menu.Trigger>\n  <Menu.Content>\n    <Menu.Item>Rename</Menu.Item>\n    <Menu.Item>Duplicate</Menu.Item>\n    <Menu.Separator />\n    <Menu.Item danger shortcut="⌫">Delete</Menu.Item>\n  </Menu.Content>\n</Menu>`}
            />
          </div>
        </Stack>
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Menu.Content Props</h2>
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
                ["side", "'top' | 'bottom' | 'left' | 'right'", "'bottom'"],
                ["align", "'start' | 'center' | 'end'", "'start'"],
                ["sideOffset", "number", "6"],
                ["radius", "'none' | 'sm' | 'md' | 'lg' | 'full'", "'md'"],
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
