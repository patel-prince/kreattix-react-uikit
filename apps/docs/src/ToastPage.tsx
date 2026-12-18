import { useState } from "react";
import {
  Box,
  Button,
  Flex,
  Stack,
  ToastProvider,
  useToast,
  type ToastPosition,
  type ToastRadius,
  type ToastVariant,
} from "@kreattix/react-ui";
import { ExampleCode } from "./components/ExampleCode";

const VARIANTS: ToastVariant[] = ["accent", "soft", "subtle", "outline", "solid"];
const RADII: ToastRadius[] = ["none", "sm", "md", "lg", "full"];

const POSITIONS: ToastPosition[] = [
  "bottom-right",
  "bottom-left",
  "bottom-center",
  "top-right",
  "top-left",
  "top-center",
];

function ToastTriggers() {
  const toast = useToast();

  return (
    <Flex gap={3} wrap="wrap">
      <Button
        variant="outline"
        color="neutral"
        onClick={() => toast.toast({ title: "Default notification", description: "Something happened." })}
      >
        Default
      </Button>
      <Button
        color="info"
        onClick={() => toast.info({ title: "Info", description: "New update available." })}
      >
        Info
      </Button>
      <Button
        color="success"
        onClick={() => toast.success({ title: "Success", description: "Your changes were saved." })}
      >
        Success
      </Button>
      <Button
        color="warning"
        onClick={() => toast.warning({ title: "Warning", description: "Check your network connection." })}
      >
        Warning
      </Button>
      <Button
        color="danger"
        onClick={() => toast.error({ title: "Error", description: "Failed to save changes." })}
      >
        Error
      </Button>
    </Flex>
  );
}

export function ToastPage() {
  const [position, setPosition] = useState<ToastPosition>("bottom-right");
  const [variant, setVariant] = useState<ToastVariant>("accent");
  const [radius, setRadius] = useState<ToastRadius>("lg");
  const [closable, setClosable] = useState(true);

  return (
    <ToastProvider position={position} variant={variant} radius={radius} closable={closable}>
      <Stack gap={8}>
        <section>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Playground</h2>
          <Box
            border
            radius="lg"
            overflow="hidden"
            style={{ display: "grid", gridTemplateColumns: "1fr 260px" }}
          >
            <Flex align="center" justify="center" p={8} bg="surface" style={{ minHeight: 180 }}>
              <ToastTriggers />
            </Flex>
            <Stack gap={3} p={4} borderLeft style={{ fontSize: 13 }}>
              <label style={{ display: "grid", gap: 4 }}>
                <span style={{ fontWeight: 500 }}>Position</span>
                <select
                  value={position}
                  onChange={(e) => setPosition(e.target.value as ToastPosition)}
                  style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
                >
                  {POSITIONS.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </label>
              <label style={{ display: "grid", gap: 4 }}>
                <span style={{ fontWeight: 500 }}>Variant</span>
                <select
                  value={variant}
                  onChange={(e) => setVariant(e.target.value as ToastVariant)}
                  style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
                >
                  {VARIANTS.map((v) => (
                    <option key={v} value={v}>{v}</option>
                  ))}
                </select>
              </label>
              <label style={{ display: "grid", gap: 4 }}>
                <span style={{ fontWeight: 500 }}>Radius</span>
                <select
                  value={radius}
                  onChange={(e) => setRadius(e.target.value as ToastRadius)}
                  style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
                >
                  {RADII.map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </label>
              <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <input type="checkbox" checked={closable} onChange={(e) => setClosable(e.target.checked)} />
                closable
              </label>
            </Stack>
          </Box>
          <ExampleCode
            code={`import { Button, ToastProvider, useToast } from "@kreattix/react-ui";\n\nfunction Demo() {\n  const toast = useToast();\n  return (\n    <Button onClick={() => toast.success({ title: "Saved!", description: "Changes saved." })}>\n      Notify\n    </Button>\n  );\n}\n\n<ToastProvider position="${position}">\n  <Demo />\n</ToastProvider>`}
          />
        </section>

        <section>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>ToastProvider Props</h2>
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
                  ["position", "'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center'", "'bottom-right'"],
                  ["variant", "'accent' | 'soft' | 'subtle' | 'outline' | 'solid'", "'accent'"],
                  ["radius", "'none' | 'sm' | 'md' | 'lg' | 'full'", "'lg'"],
                  ["closable", "boolean", "true"],
                  ["limit", "number", "5"],
                  ["timeout", "number", "4000"],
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
    </ToastProvider>
  );
}
