import { useEffect, useRef, useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import {
  Alert,
  Box,
  Button,
  Flex,
  Stack,
  type AlertColor,
  type AlertRadius,
  type AlertVariant,
} from "@kreattix/react-ui";
import { ExampleCode } from "./components/ExampleCode";

const VARIANTS: AlertVariant[] = ["subtle", "soft", "solid", "outline"];
const COLORS: AlertColor[] = ["info", "success", "warning", "danger", "neutral"];
const RADII: AlertRadius[] = ["none", "sm", "md", "lg", "full"];

function DismissibleExample() {
  const [visible, setVisible] = useState(true);
  const showButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!visible) showButtonRef.current?.focus();
  }, [visible]);

  if (!visible) {
    return (
      <div>
        <Button
          ref={showButtonRef}
          variant="outline"
          color="neutral"
          size="sm"
          onClick={() => setVisible(true)}
        >
          Show alert again
        </Button>
      </div>
    );
  }

  return (
    <Alert
      color="warning"
      closable
      closeLabel="Dismiss"
      onClose={() => setVisible(false)}
      title="Storage is almost full"
    >
      Free up space to keep saving files.
    </Alert>
  );
}

export function AlertPage() {
  const [variant, setVariant] = useState<AlertVariant | "">("");
  const [color, setColor] = useState<AlertColor | "">("");
  const [radius, setRadius] = useState<AlertRadius | "">("");
  const [title, setTitle] = useState("Heads up!");
  const [showIcon, setShowIcon] = useState(true);
  const [closable, setClosable] = useState(false);
  const [closeLabel, setCloseLabel] = useState("Close alert");
  const [playgroundVisible, setPlaygroundVisible] = useState(true);
  const [showCode, setShowCode] = useState(false);
  const showAlertRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!playgroundVisible) showAlertRef.current?.focus();
  }, [playgroundVisible]);

  const propsList: string[] = [];
  if (variant) propsList.push(`variant="${variant}"`);
  if (color) propsList.push(`color="${color}"`);
  if (radius) propsList.push(`radius="${radius}"`);
  if (title) propsList.push(`title="${title}"`);
  if (!showIcon) propsList.push("icon={false}");
  if (closable) {
    propsList.push("closable");
    if (closeLabel !== "Close alert") propsList.push(`closeLabel="${closeLabel}"`);
  }

  const propsStr = propsList.length ? ` ${propsList.join(" ")}` : "";
  const code = `import { Alert } from "@kreattix/react-ui";\n\n<Alert${propsStr}>\n  Your changes have been saved.\n</Alert>`;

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
          <Flex align="center" justify="center" p={8} bg="surface" style={{ minHeight: 200 }}>
            <Box w="full" style={{ maxWidth: 480 }}>
              {playgroundVisible ? (
                <Alert
                  variant={variant || undefined}
                  color={color || undefined}
                  radius={radius || undefined}
                  title={title || undefined}
                  icon={showIcon ? undefined : false}
                  closable={closable}
                  closeLabel={closeLabel || undefined}
                  onClose={() => setPlaygroundVisible(false)}
                >
                  Your changes have been saved.
                </Alert>
              ) : (
                <Box style={{ display: "flex", justifyContent: "center" }}>
                  <Button
                    ref={showAlertRef}
                    variant="outline"
                    color="neutral"
                    size="sm"
                    onClick={() => setPlaygroundVisible(true)}
                  >
                    Show alert
                  </Button>
                </Box>
              )}
            </Box>
          </Flex>
          <Stack gap={3} p={4} borderLeft style={{ fontSize: 13 }}>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Title</span>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              />
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Variant</span>
              <select
                value={variant}
                onChange={(e) => setVariant(e.target.value as AlertVariant | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">Default (subtle)</option>
                {VARIANTS.map((v) => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Color</span>
              <select
                value={color}
                onChange={(e) => setColor(e.target.value as AlertColor | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">Default (info)</option>
                {COLORS.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Radius</span>
              <select
                value={radius}
                onChange={(e) => setRadius(e.target.value as AlertRadius | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">Default (md)</option>
                {RADII.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input type="checkbox" checked={showIcon} onChange={(e) => setShowIcon(e.target.checked)} />
              icon
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input
                type="checkbox"
                checked={closable}
                onChange={(e) => {
                  setClosable(e.target.checked);
                  setPlaygroundVisible(true);
                }}
              />
              closable
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Close label</span>
              <input
                value={closeLabel}
                onChange={(e) => setCloseLabel(e.target.value)}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              />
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
        <Stack gap={3}>
          {VARIANTS.map((v) => (
            <Alert key={v} variant={v} title={v.charAt(0).toUpperCase() + v.slice(1)}>
              This alert uses the {v} variant.
            </Alert>
          ))}
        </Stack>
        <ExampleCode
          code={`<Alert variant="subtle" title="Subtle">Default alert.</Alert>\n<Alert variant="soft" title="Soft">Soft alert.</Alert>\n<Alert variant="solid" title="Solid">Solid alert.</Alert>\n<Alert variant="outline" title="Outline">Outline alert.</Alert>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Colors</h2>
        <Stack gap={3}>
          {COLORS.map((c) => (
            <Alert key={c} color={c} title={c.toUpperCase()}>
              This is a {c} alert message.
            </Alert>
          ))}
        </Stack>
        <ExampleCode
          code={`<Alert color="info" title="Info">Informational message.</Alert>\n<Alert color="success" title="Success">Operation completed.</Alert>\n<Alert color="warning" title="Warning">Please check your input.</Alert>\n<Alert color="danger" title="Error">Something went wrong.</Alert>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Examples</h2>
        <Stack gap={4}>
          <DismissibleExample />
          <Alert
            color="warning"
            title="Sync failed"
            action={
              <Button size="sm" variant="outline" color="neutral">
                Retry
              </Button>
            }
          >
            Check your connection and try again.
          </Alert>
          <Alert
            color="success"
            role="status"
            icon={<span aria-hidden="true">✓</span>}
            title="Saved"
          >
            Your changes were saved.
          </Alert>
        </Stack>
        <ExampleCode
          code={`const [show, setShow] = useState(true);\n\n{show ? (\n  <Alert\n    color="warning"\n    closable\n    closeLabel="Dismiss"\n    title="Storage is almost full"\n    onClose={() => setShow(false)}\n  >\n    Free up space to keep saving files.\n  </Alert>\n) : (\n  <Button onClick={() => setShow(true)}>Show alert again</Button>\n)}\n\n<Alert\n  color="warning"\n  title="Sync failed"\n  action={<Button size="sm">Retry</Button>}\n>\n  Check your connection and try again.\n</Alert>\n\n<Alert color="success" role="status" title="Saved">\n  Your changes were saved.\n</Alert>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Accessibility</h2>
        <Stack gap={2} style={{ fontSize: 13, lineHeight: 1.6 }}>
          <p style={{ margin: 0 }}>
            Alert sets <code>role="alert"</code> by default. Screen readers announce it at once when it
            appears. Pass <code>role="status"</code> for a polite message, such as a save confirmation.
            Our own props win over HTML props when a name is the same.
          </p>
          <p style={{ margin: 0 }}>
            The close button has <code>type="button"</code> and gets its label from{" "}
            <code>closeLabel</code>. The default is <code>Close alert</code>. Change it when you translate
            the page.
          </p>
          <p style={{ margin: 0 }}>
            Alert does not hide itself. When the user clicks Close, <code>onClose(event)</code> runs.
            Remove the Alert in that handler. Then move focus to a nearby button or heading, so keyboard
            and screen reader users do not lose their place. The playground moves focus to the "Show
            alert" button.
          </p>
          <p style={{ margin: 0 }}>
            The icon is hidden from screen readers because it repeats the color meaning. The close and
            action buttons are native buttons, so Tab moves to them and Enter or Space activates them.
            Close button motion stops when the user asks for reduced motion.
          </p>
        </Stack>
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
                ["variant", "'subtle' | 'soft' | 'solid' | 'outline'", "'subtle'"],
                ["color", "'info' | 'success' | 'warning' | 'danger' | 'neutral'", "'info'"],
                ["radius", "'none' | 'sm' | 'md' | 'lg' | 'full'", "'md'"],
                ["title", "ReactNode", "—"],
                ["icon", "ReactNode | false", "Default status icon"],
                ["closable", "boolean", "false"],
                ["closeLabel", "string", "'Close alert'"],
                ["onClose", "(event: MouseEvent<HTMLButtonElement>) => void", "—"],
                ["action", "ReactNode", "—"],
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
          Alert also accepts all div props, role and ref. The default role is alert. Our own props
          above win when a name is the same.
        </p>
      </section>
    </Stack>
  );
}
