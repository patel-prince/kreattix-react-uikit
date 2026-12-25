import { useEffect, useRef, useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import {
  Alert,
  Box,
  Button,
  Flex,
  Stack,
  ThemeProvider,
  type AlertColor,
  type AlertRadius,
  type AlertVariant,
} from "@kreattix/react-ui";
import { ExampleCode } from "./components/ExampleCode";

const VARIANTS: AlertVariant[] = ["subtle", "soft", "solid", "outline"];
const COLORS: AlertColor[] = [
  "default",
  "primary",
  "info",
  "success",
  "warning",
  "danger",
  "neutral",
];
const RADII: AlertRadius[] = ["none", "sm", "md", "lg", "full"];

function ErrorBoundaryExample() {
  const [explode, setExplode] = useState(false);
  const [key, setKey] = useState(0);

  function MaybeBoom() {
    if (explode) throw new Error("The chart could not load.");
    return <p style={{ margin: 0 }}>The chart loaded fine. No error was thrown.</p>;
  }

  return (
    <Stack gap={3}>
      <Flex gap={2}>
        <Button size="sm" variant="outline" color="warning" onClick={() => setExplode(true)}>
          Throw an error
        </Button>
        <Button
          size="sm"
          variant="outline"
          color="neutral"
          onClick={() => {
            setExplode(false);
            setKey((k) => k + 1);
          }}
        >
          Reset boundary
        </Button>
      </Flex>
      <Alert.ErrorBoundary resetKeys={[key]}>
        <MaybeBoom />
      </Alert.ErrorBoundary>
    </Stack>
  );
}

function AutoDismissExample() {
  const [visible, setVisible] = useState(true);

  if (!visible) {
    return (
      <Button
        variant="outline"
        color="neutral"
        size="sm"
        onClick={() => setVisible(true)}
      >
        Show auto-dismiss alert
      </Button>
    );
  }

  return (
    <Alert
      color="info"
      role="status"
      autoDismiss={6000}
      onDismiss={() => setVisible(false)}
      closable
      closeLabel="Dismiss"
      onClose={() => setVisible(false)}
      title="Saved"
    >
      This alert closes by itself after 6 seconds. Hover or focus it to keep it open.
    </Alert>
  );
}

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
  const [banner, setBanner] = useState(false);
  const [closable, setClosable] = useState(false);
  const [closeLabel, setCloseLabel] = useState("Close alert");
  const [autoDismiss, setAutoDismiss] = useState("");
  const autoDismissMs = Number(autoDismiss) > 0 ? Number(autoDismiss) : 0;
  const [playgroundVisible, setPlaygroundVisible] = useState(true);
  const [showCode, setShowCode] = useState(false);
  const showAlertRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!playgroundVisible) showAlertRef.current?.focus();
  }, [playgroundVisible]);

  const propsList: string[] = [];
  propsList.push('textColor="auto"');
  if (variant) propsList.push(`variant="${variant}"`);
  if (color) propsList.push(`color="${color}"`);
  if (radius) propsList.push(`radius="${radius}"`);
  if (title) propsList.push(`title="${title}"`);
  if (!showIcon) propsList.push("icon={false}");
  if (banner) propsList.push("banner");
  if (closable) {
    propsList.push("closable");
    if (closeLabel !== "Close alert") propsList.push(`closeLabel="${closeLabel}"`);
  }
  if (autoDismissMs > 0) propsList.push(`autoDismiss={${autoDismissMs}}`);

  const propsStr = propsList.length ? ` ${propsList.join(" ")}` : "";
  const dismissHandler = autoDismissMs > 0 ? " onDismiss={() => setShow(false)}" : "";
  const code = `import { Alert } from "@kreattix/react-ui";\n\n<Alert${propsStr}${dismissHandler}>\n  Your changes have been saved.\n</Alert>`;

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
                    textColor="auto"
                  color={color || undefined}
                  radius={radius || undefined}
                  title={title || undefined}
                  icon={showIcon ? undefined : false}
                  banner={banner}
                  closable={closable}
                  closeLabel={closeLabel || undefined}
                  onClose={() => setPlaygroundVisible(false)}
                  autoDismiss={autoDismissMs > 0 ? autoDismissMs : undefined}
                  onDismiss={autoDismissMs > 0 ? () => setPlaygroundVisible(false) : undefined}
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
              <input type="checkbox" checked={banner} onChange={(e) => setBanner(e.target.checked)} />
              banner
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
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Auto dismiss (ms)</span>
              <input
                type="number"
                min={0}
                value={autoDismiss}
                onChange={(e) => {
                  setAutoDismiss(e.target.value);
                  setPlaygroundVisible(true);
                }}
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
          code={`<Alert color="default" title="Default">A plain neutral message.</Alert>\n<Alert color="primary" title="Primary">A brand color message.</Alert>\n<Alert color="info" title="Info">Informational message.</Alert>\n<Alert color="success" title="Success">Operation completed.</Alert>\n<Alert color="warning" title="Warning">Please check your input.</Alert>\n<Alert color="danger" title="Error">Something went wrong.</Alert>`}
        />
        <p style={{ marginTop: 8, fontSize: 13, color: "var(--kx-text-muted)" }}>
          <code>default</code> uses a light gray shade in light mode and a dark gray shade in dark
          mode. It takes no accent color. <code>primary</code> uses the theme primary color.
        </p>
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Custom theme colors</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Solid alerts use <code>var(--kx-surface)</code> for text and icon so they follow the
          active light or dark theme.
        </p>
        <ThemeProvider colors={{ warning: "#facc15", primary: "#a3e635" }}>
          <Stack gap={3}>
            <Alert variant="solid" color="warning" textColor="auto" title="Custom warning">
              This solid alert uses a light custom color.
            </Alert>
            <Alert variant="solid" color="primary" textColor="auto" title="Custom primary">
              This solid alert uses a light custom primary color.
            </Alert>
          </Stack>
        </ThemeProvider>
        <ExampleCode
          code={`<ThemeProvider colors={{ warning: "#facc15" }}>\n  <Alert variant="solid" color="warning" textColor="auto" title="Custom warning">\n    Text stays readable on a light custom color.\n  </Alert>\n</ThemeProvider>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Text color</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          <code>textColor</code> sets the text and icon color on solid alerts.{" "}
          <code>default</code> (default) uses <code>var(--kx-surface)</code>. <code>auto</code>{" "}
          picks black or white from the background luminance. <code>light</code> forces white and{" "}
          <code>dark</code> forces black.
        </p>
        <Stack gap={3}>
          <Alert variant="solid" color="warning" textColor="default" title="Default">
            Uses var(--kx-surface) from the active theme.
          </Alert>
          <Alert variant="solid" color="warning" textColor="auto" title="Auto">
            Picks a readable contrast color automatically.
          </Alert>
          <Alert variant="solid" color="primary" textColor="light" title="Light">
            Forces white text and icon.
          </Alert>
          <Alert variant="solid" color="primary" textColor="dark" title="Dark">
            Forces black text and icon.
          </Alert>
        </Stack>
        <ExampleCode
          code={`<Alert variant="solid" color="warning" textColor="default" title="Default">...</Alert>\n<Alert variant="solid" color="warning" textColor="auto" title="Auto">...</Alert>\n<Alert variant="solid" color="primary" textColor="light" title="Light">...</Alert>\n<Alert variant="solid" color="primary" textColor="dark" title="Dark">...</Alert>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Banner</h2>
        <Stack gap={3}>
          <Alert banner title="Planned maintenance">
            The service is read-only until 02:00 UTC.
          </Alert>
          <Alert banner color="danger" title="Service outage">
            New sign-ups are paused while we recover.
          </Alert>
        </Stack>
        <ExampleCode
          code={`<Alert banner title="Planned maintenance">\n  The service is read-only until 02:00 UTC.\n</Alert>\n\n<Alert banner color="danger" title="Service outage">\n  New sign-ups are paused while we recover.\n</Alert>`}
        />
        <p style={{ marginTop: 8, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Banner alerts span the full width, remove side borders and use no radius. They use the
          warning color by default. Pass <code>color</code> to pick another color.
        </p>
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Closable options</h2>
        <Stack gap={3}>
          <Alert
            closable={{
              closeIcon: <span aria-hidden="true">✕</span>,
              closeLabel: "Dismiss notice",
            }}
            title="Custom close icon"
          >
            Click the close button to dismiss.
          </Alert>
          <Alert
            closable={{ disabled: true, closeLabel: "Close alert" }}
            title="Close is disabled"
          >
            Use this while a change is still saving.
          </Alert>
        </Stack>
        <ExampleCode
          code={`<Alert\n  closable={{\n    closeIcon: <span aria-hidden="true">✕</span>,\n    closeLabel: "Dismiss notice",\n    onClose: (event) => console.log(event),\n    afterClose: () => console.log("alert was removed"),\n  }}\n  title="Custom close icon"\n>\n  Click the close button to dismiss.\n</Alert>\n\n<Alert closable={{ disabled: true }} title="Close is disabled">\n  Use this while a change is still saving.\n</Alert>`}
        />
        <p style={{ marginTop: 8, fontSize: 13, color: "var(--kx-text-muted)" }}>
          <code>closable</code> takes a boolean or an object with <code>closeIcon</code>,{" "}
          <code>closeLabel</code>, <code>disabled</code>, <code>onClose</code> and{" "}
          <code>afterClose</code>. Values in the object win over the top-level props.{" "}
          <code>afterClose</code> runs when the Alert is removed from the page after a close click.
        </p>
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Parts and styles</h2>
        <Alert
          variant="outline"
          color="info"
          title="Styled with parts"
          closable
          classNames={{ title: "custom-title", close: "custom-close" }}
          styles={{ title: { letterSpacing: "0.05em" }, close: { opacity: 1 } }}
        >
          Each part takes a class and a style.
        </Alert>
        <ExampleCode
          code={`<Alert\n  title="Styled with parts"\n  closable\n  classNames={{ title: "custom-title", close: "custom-close" }}\n  styles={{ title: { letterSpacing: "0.05em" } }}\n>\n  Each part takes a class and a style.\n</Alert>`}
        />
        <p style={{ marginTop: 8, fontSize: 13, color: "var(--kx-text-muted)" }}>
          <code>classNames</code> and <code>styles</code> accept these parts: <code>root</code>,{" "}
          <code>icon</code>, <code>content</code>, <code>title</code>, <code>description</code>,{" "}
          <code>action</code>, <code>close</code>.
        </p>
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Global icons</h2>
        <ThemeProvider components={{ Alert: { icons: { success: <span aria-hidden="true">✓</span> } } }}>
          <Alert color="success" title="Saved">
            The icon comes from ThemeProvider.
          </Alert>
        </ThemeProvider>
        <ExampleCode
          code={`<ThemeProvider\n  components={{\n    Alert: { icons: { success: <span aria-hidden="true">✓</span> } },\n  }}\n>\n  <Alert color="success" title="Saved">\n    The icon comes from ThemeProvider.\n  </Alert>\n</ThemeProvider>`}
        />
        <p style={{ marginTop: 8, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Set one icon for each color in <code>ThemeProvider</code>. An <code>icon</code> prop on one
          Alert still wins.
        </p>
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Error boundary</h2>
        <ErrorBoundaryExample />
        <ExampleCode
          code={`<Alert.ErrorBoundary resetKeys={[key]}>\n  <MaybeBoom />\n</Alert.ErrorBoundary>`}
        />
        <p style={{ marginTop: 8, fontSize: 13, color: "var(--kx-text-muted)" }}>
          <code>Alert.ErrorBoundary</code> catches render errors in its children and shows a danger
          Alert. Pass <code>fallback</code> for a custom view. <code>fallback</code> can be a node or
          a function with <code>error</code> and <code>reset</code>. The boundary resets when a value
          in <code>resetKeys</code> changes.
        </p>
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Auto dismiss</h2>
        <AutoDismissExample />
        <ExampleCode
          code={`const [show, setShow] = useState(true);\n\n{show ? (\n  <Alert\n    color="info"\n    role="status"\n    autoDismiss={6000}\n    onDismiss={() => setShow(false)}\n    closable\n    closeLabel="Dismiss"\n    onClose={() => setShow(false)}\n    title="Saved"\n  >\n    This alert closes by itself after 6 seconds.\n  </Alert>\n) : (\n  <Button onClick={() => setShow(true)}>Show auto-dismiss alert</Button>\n)}`}
        />
        <p style={{ marginTop: 8, fontSize: 13, color: "var(--kx-text-muted)" }}>
          <code>autoDismiss</code> takes a time in milliseconds. When the time runs out,{" "}
          <code>onDismiss()</code> runs. Remove the Alert in that handler. The timer pauses while the
          mouse is over the alert, while focus is inside the alert, and while the browser tab is
          hidden. It does not start when the user asks for reduced motion.
        </p>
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
            Close button motion stops when the user asks for reduced motion. A disabled close button
            uses the native <code>disabled</code> attribute, so it is skipped by Tab and read as
            disabled.
          </p>
          <p style={{ margin: 0 }}>
            <code>Alert.ErrorBoundary</code> does not hide the page. Give it a <code>fallback</code>{" "}
            with a button that calls <code>reset</code>, or change <code>resetKeys</code>, so the user
            can try the content again.
          </p>
          <p style={{ margin: 0 }}>
            With <code>autoDismiss</code>, use <code>role="status"</code> for a polite message. The
            timer pauses on hover and focus, so a user can always stop it and read. Focus can never be
            lost when the alert closes, because focus inside the alert pauses the timer. The timer
            does not start for users who ask for reduced motion. Pick a time long enough to read the
            message, and always keep the close button when the alert holds important text.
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
                [
                  "color",
                  "'default' | 'primary' | 'info' | 'success' | 'warning' | 'danger' | 'neutral'",
                  "'info'",
                ],
                ["textColor", "'default' | 'auto' | 'light' | 'dark'", "'default'"],
                ["radius", "'none' | 'sm' | 'md' | 'lg' | 'full'", "'md'"],
                ["title", "ReactNode", "—"],
                ["icon", "ReactNode | false", "Default status icon"],
                ["closable", "boolean | AlertClosableConfig", "false"],
                ["closeLabel", "string", "'Close alert'"],
                ["onClose", "(event: MouseEvent<HTMLButtonElement>) => void", "—"],
                ["afterClose", "() => void", "—"],
                ["autoDismiss", "number (milliseconds, 0 = off)", "0"],
                ["onDismiss", "() => void", "—"],
                ["action", "ReactNode", "—"],
                ["banner", "boolean", "false"],
                ["classNames", "Partial<Record<AlertPart, string>>", "—"],
                ["styles", "Partial<Record<AlertPart, CSSProperties>>", "—"],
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
          above win when a name is the same. <code>AlertClosableConfig</code> has <code>closeIcon</code>,{" "}
          <code>closeLabel</code>, <code>disabled</code>, <code>onClose</code> and{" "}
          <code>afterClose</code>.
        </p>
        <p style={{ marginTop: 10, fontSize: 13, color: "var(--kx-text-muted)" }}>
          <code>Alert.ErrorBoundary</code> props: <code>children</code>, <code>title</code>,{" "}
          <code>description</code>, <code>variant</code>, <code>color</code>, <code>radius</code>,{" "}
          <code>icon</code>, <code>action</code>, <code>fallback</code>, <code>onError</code>,{" "}
          <code>resetKeys</code>.
        </p>
      </section>
    </Stack>
  );
}
