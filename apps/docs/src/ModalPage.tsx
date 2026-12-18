import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import {
  Box,
  Button,
  Flex,
  Modal,
  Stack,
  Text,
  type ModalRadius,
  type ModalSize,
} from "@kreattix/react-ui";
import { ExampleCode } from "./components/ExampleCode";

const SIZES: ModalSize[] = ["sm", "md", "lg", "xl", "full"];
const RADII: ModalRadius[] = ["none", "sm", "md", "lg", "full"];

export function ModalPage() {
  const [open, setOpen] = useState(false);
  const [customCloseOpen, setCustomCloseOpen] = useState(false);
  const [size, setSize] = useState<ModalSize | "">("");
  const [radius, setRadius] = useState<ModalRadius | "">("");
  const [centered, setCentered] = useState(true);
  const [closable, setClosable] = useState(true);
  const [divided, setDivided] = useState(true);
  const [showCode, setShowCode] = useState(false);

  const propsList: string[] = ["open={open}", "onOpenChange={setOpen}", 'title="Confirm Action"'];
  if (size) propsList.push(`size="${size}"`);
  if (radius) propsList.push(`radius="${radius}"`);
  if (!centered) propsList.push("centered={false}");
  if (!closable) propsList.push("closable={false}");
  if (!divided) propsList.push("divided={false}");

  const code = `import { Button, Modal } from "@kreattix/react-ui";\nimport { useState } from "react";\n\nconst [open, setOpen] = useState(false);\n\n<Button onClick={() => setOpen(true)}>Open Modal</Button>\n<Modal ${propsList.join(" ")}>\n  Are you sure you want to proceed?\n</Modal>`;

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
            <Button onClick={() => setOpen(true)}>Open Modal</Button>
            <Modal
              open={open}
              onOpenChange={setOpen}
              title="Confirm Action"
              description="Review the details before continuing."
              size={size || undefined}
              radius={radius || undefined}
              centered={centered}
              closable={closable}
              divided={divided}
              footer={
                <>
                  <Button variant="ghost" color="neutral" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setOpen(false)}>Confirm</Button>
                </>
              }
            >
              <Text color="muted">
                This modal is built on @base-ui/react/dialog with focus trapping, Escape key support, and accessible ARIA attributes.
              </Text>
            </Modal>
          </Flex>
          <Stack gap={3} p={4} borderLeft style={{ fontSize: 13 }}>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Size</span>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value as ModalSize | "")}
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
                onChange={(e) => setRadius(e.target.value as ModalRadius | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">Default (lg)</option>
                {RADII.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input type="checkbox" checked={centered} onChange={(e) => setCentered(e.target.checked)} />
              centered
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
          code={`<Modal\n  open={open}\n  onOpenChange={setOpen}\n  onClose={() => console.log("closed")}\n  title="Delete Item"\n  footer={<Button color="danger">Delete</Button>}\n>\n  Are you sure?\n</Modal>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Custom Close Icon</h2>
        <Button variant="outline" onClick={() => setCustomCloseOpen(true)}>
          Open Custom Close Modal
        </Button>
        <Modal
          open={customCloseOpen}
          onOpenChange={setCustomCloseOpen}
          title="Custom Close"
          closeIcon={<Button size="sm" variant="ghost" color="neutral">ESC</Button>}
        >
          Modal with a custom close icon.
        </Modal>
        <ExampleCode
          code={`<Modal\n  open={open}\n  onOpenChange={setOpen}\n  title="Custom Close"\n  closeIcon={<Button size="sm" variant="ghost" color="neutral">ESC</Button>}\n>\n  Modal with a custom close icon.\n</Modal>`}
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
                ["size", "'sm' | 'md' | 'lg' | 'xl' | 'full'", "'md'"],
                ["radius", "'none' | 'sm' | 'md' | 'lg' | 'full'", "'lg'"],
                ["centered", "boolean", "true"],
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
