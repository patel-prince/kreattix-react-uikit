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

function ControlledExample() {
  const [value, setValue] = useState(["profile"]);

  return (
    <Stack gap={3}>
      <Accordion value={value} onValueChange={(next) => setValue(next)}>
        <Accordion.Item value="profile">
          <Accordion.Trigger>Profile settings</Accordion.Trigger>
          <Accordion.Panel>Name, photo, and time zone.</Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item value="notifications">
          <Accordion.Trigger>Notification settings</Accordion.Trigger>
          <Accordion.Panel>Email and push preferences.</Accordion.Panel>
        </Accordion.Item>
      </Accordion>
      <Flex gap={2} wrap="wrap" align="center">
        <Button
          size="sm"
          variant="outline"
          color="neutral"
          onClick={() => setValue(["notifications"])}
        >
          Open notifications
        </Button>
        <Button size="sm" variant="outline" color="neutral" onClick={() => setValue([])}>
          Close all
        </Button>
        <span style={{ fontSize: 13, color: "var(--kx-text-muted)" }}>
          value: {value.length ? value.join(", ") : "[]"}
        </span>
      </Flex>
    </Stack>
  );
}

function CancelChangeExample() {
  const [value, setValue] = useState(["draft"]);
  const [preventClose, setPreventClose] = useState(true);
  const [message, setMessage] = useState("Try to close the open item.");

  return (
    <Stack gap={3}>
      <Accordion
        value={value}
        onValueChange={(next, details) => {
          if (preventClose && next.length === 0) {
            details.cancel();
            setMessage("Close cancelled. The item stays open.");
            return;
          }
          setValue(next);
          setMessage(`Open items: ${next.length ? next.join(", ") : "none"}`);
        }}
      >
        <Accordion.Item value="draft">
          <Accordion.Trigger>Draft policy</Accordion.Trigger>
          <Accordion.Panel>Unsaved changes stay open when a close is cancelled.</Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item value="published">
          <Accordion.Trigger>Published policy</Accordion.Trigger>
          <Accordion.Panel>The policy that customers can see.</Accordion.Panel>
        </Accordion.Item>
      </Accordion>
      <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}>
        <input
          type="checkbox"
          checked={preventClose}
          onChange={(e) => setPreventClose(e.target.checked)}
        />
        Prevent closing the open item
      </label>
      <p style={{ margin: 0, fontSize: 13, color: "var(--kx-text-muted)" }}>{message}</p>
    </Stack>
  );
}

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
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Basic</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          By default, one item can be open at a time. Use <code>defaultValue</code> to set the open
          items when the Accordion manages its own value.
        </p>
        <Accordion defaultValue={["shipping"]}>
          <Accordion.Item value="shipping">
            <Accordion.Trigger>Shipping</Accordion.Trigger>
            <Accordion.Panel>Orders ship in 2 to 3 business days.</Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item value="returns">
            <Accordion.Trigger>Returns</Accordion.Trigger>
            <Accordion.Panel>Send items back within 30 days.</Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item value="support">
            <Accordion.Trigger>Support</Accordion.Trigger>
            <Accordion.Panel>Our team replies Monday to Friday.</Accordion.Panel>
          </Accordion.Item>
        </Accordion>
        <ExampleCode
          code={`<Accordion defaultValue={["shipping"]}>\n  <Accordion.Item value="shipping">\n    <Accordion.Trigger>Shipping</Accordion.Trigger>\n    <Accordion.Panel>Orders ship in 2 to 3 business days.</Accordion.Panel>\n  </Accordion.Item>\n  <Accordion.Item value="returns">\n    <Accordion.Trigger>Returns</Accordion.Trigger>\n    <Accordion.Panel>Send items back within 30 days.</Accordion.Panel>\n  </Accordion.Item>\n</Accordion>`}
        />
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
          code={`<Accordion variant="bordered" defaultValue={["a"]}>...</Accordion>\n<Accordion variant="default" defaultValue={["a"]}>...</Accordion>\n<Accordion variant="ghost" defaultValue={["a"]}>...</Accordion>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Colors</h2>
        <Stack gap={4}>
          {COLORS.map((c) => (
            <Accordion key={c} color={c} defaultValue={["a"]}>
              <Accordion.Item value="a">
                <Accordion.Trigger>{c} — open item</Accordion.Trigger>
                <Accordion.Panel>Color affects the open trigger and the panel fill.</Accordion.Panel>
              </Accordion.Item>
              <Accordion.Item value="b">
                <Accordion.Trigger>{c} — closed item</Accordion.Trigger>
                <Accordion.Panel>Second item for {c}.</Accordion.Panel>
              </Accordion.Item>
            </Accordion>
          ))}
        </Stack>
        <ExampleCode
          code={`<Accordion color="primary">...</Accordion>\n<Accordion color="success">...</Accordion>\n<Accordion color="warning">...</Accordion>\n<Accordion color="danger">...</Accordion>\n<Accordion color="info">...</Accordion>\n<Accordion color="neutral">...</Accordion>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Sizes</h2>
        <Stack gap={4}>
          {SIZES.map((s) => (
            <Accordion key={s} size={s} defaultValue={["a"]}>
              <Accordion.Item value="a">
                <Accordion.Trigger>Size {s} — Details</Accordion.Trigger>
                <Accordion.Panel>Padding and text size follow the {s} size.</Accordion.Panel>
              </Accordion.Item>
            </Accordion>
          ))}
        </Stack>
        <ExampleCode
          code={`<Accordion size="sm">...</Accordion>\n<Accordion size="md">...</Accordion>\n<Accordion size="lg">...</Accordion>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Radius</h2>
        <Stack gap={4}>
          {RADII.map((r) => (
            <Accordion key={r} radius={r} defaultValue={["a"]}>
              <Accordion.Item value="a">
                <Accordion.Trigger>Radius {r} — Details</Accordion.Trigger>
                <Accordion.Panel>The outer corners use the {r} radius.</Accordion.Panel>
              </Accordion.Item>
            </Accordion>
          ))}
        </Stack>
        <ExampleCode
          code={`<Accordion radius="none">...</Accordion>\n<Accordion radius="sm">...</Accordion>\n<Accordion radius="md">...</Accordion>\n<Accordion radius="lg">...</Accordion>\n<Accordion radius="full">...</Accordion>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Separated</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Add a gap between items and give each item its own border and radius.
        </p>
        <Accordion separated defaultValue={["a"]}>
          <Accordion.Item value="a">
            <Accordion.Trigger>Account</Accordion.Trigger>
            <Accordion.Panel>Manage your email and password.</Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item value="b">
            <Accordion.Trigger>Billing</Accordion.Trigger>
            <Accordion.Panel>View invoices and update your card.</Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item value="c">
            <Accordion.Trigger>Team</Accordion.Trigger>
            <Accordion.Panel>Invite people and set their roles.</Accordion.Panel>
          </Accordion.Item>
        </Accordion>
        <ExampleCode
          code={`<Accordion separated defaultValue={["a"]}>\n  <Accordion.Item value="a">\n    <Accordion.Trigger>Account</Accordion.Trigger>\n    <Accordion.Panel>Manage your email and password.</Accordion.Panel>\n  </Accordion.Item>\n</Accordion>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Filled and hoverable</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          <code>filled</code> is on by default and adds a surface behind each item.{" "}
          <code>hoverable</code> is on by default and changes the trigger background on hover.
        </p>
        <Stack gap={4}>
          <Accordion filled={false} defaultValue={["a"]}>
            <Accordion.Item value="a">
              <Accordion.Trigger>filled={"{false}"} — No item fill</Accordion.Trigger>
              <Accordion.Panel>The item sits on the page background.</Accordion.Panel>
            </Accordion.Item>
          </Accordion>
          <Accordion hoverable={false} defaultValue={["a"]}>
            <Accordion.Item value="a">
              <Accordion.Trigger>hoverable={"{false}"} — No hover fill</Accordion.Trigger>
              <Accordion.Panel>The trigger background does not change on hover.</Accordion.Panel>
            </Accordion.Item>
          </Accordion>
        </Stack>
        <ExampleCode
          code={`<Accordion filled={false}>...</Accordion>\n<Accordion hoverable={false}>...</Accordion>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Horizontal</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Set <code>orientation="horizontal"</code> to place items in one row. Left and right arrow
          keys move focus between triggers.
        </p>
        <Accordion orientation="horizontal" defaultValue={["one"]}>
          <Accordion.Item value="one">
            <Accordion.Trigger>Row — One</Accordion.Trigger>
            <Accordion.Panel>The first item opens under its trigger.</Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item value="two">
            <Accordion.Trigger>Row — Two</Accordion.Trigger>
            <Accordion.Panel>The second item sits in the same row.</Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item value="three">
            <Accordion.Trigger>Row — Three</Accordion.Trigger>
            <Accordion.Panel>Each item takes an equal share of the width.</Accordion.Panel>
          </Accordion.Item>
        </Accordion>
        <ExampleCode
          code={`<Accordion orientation="horizontal" defaultValue={["one"]}>\n  <Accordion.Item value="one">\n    <Accordion.Trigger>One</Accordion.Trigger>\n    <Accordion.Panel>The first panel.</Accordion.Panel>\n  </Accordion.Item>\n  <Accordion.Item value="two">\n    <Accordion.Trigger>Two</Accordion.Trigger>\n    <Accordion.Panel>The second panel.</Accordion.Panel>\n  </Accordion.Item>\n</Accordion>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Multiple</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Set <code>multiple</code> so more than one item can stay open.
        </p>
        <Accordion multiple defaultValue={["plan", "billing"]}>
          <Accordion.Item value="plan">
            <Accordion.Trigger>Multiple — Plan</Accordion.Trigger>
            <Accordion.Panel>Start on the free plan and upgrade at any time.</Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item value="billing">
            <Accordion.Trigger>Multiple — Billing</Accordion.Trigger>
            <Accordion.Panel>We charge your card on the first day of each month.</Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item value="limits">
            <Accordion.Trigger>Multiple — Limits</Accordion.Trigger>
            <Accordion.Panel>Each plan has a monthly usage limit.</Accordion.Panel>
          </Accordion.Item>
        </Accordion>
        <ExampleCode
          code={`<Accordion multiple defaultValue={["plan", "billing"]}>\n  <Accordion.Item value="plan">\n    <Accordion.Trigger>Plan</Accordion.Trigger>\n    <Accordion.Panel>Start on the free plan and upgrade at any time.</Accordion.Panel>\n  </Accordion.Item>\n  <Accordion.Item value="billing">\n    <Accordion.Trigger>Billing</Accordion.Trigger>\n    <Accordion.Panel>We charge your card on the first day of each month.</Accordion.Panel>\n  </Accordion.Item>\n</Accordion>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Controlled</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Pass <code>value</code> and <code>onValueChange</code> to control which items are open from
          outside the Accordion.
        </p>
        <ControlledExample />
        <ExampleCode
          code={`const [value, setValue] = useState(["profile"]);\n\n<Accordion value={value} onValueChange={(next) => setValue(next)}>\n  <Accordion.Item value="profile">\n    <Accordion.Trigger>Profile settings</Accordion.Trigger>\n    <Accordion.Panel>Name, photo, and time zone.</Accordion.Panel>\n  </Accordion.Item>\n  <Accordion.Item value="notifications">\n    <Accordion.Trigger>Notification settings</Accordion.Trigger>\n    <Accordion.Panel>Email and push preferences.</Accordion.Panel>\n  </Accordion.Item>\n</Accordion>\n\n<Button onClick={() => setValue(["notifications"])}>Open notifications</Button>\n<Button onClick={() => setValue([])}>Close all</Button>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Cancel a change</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          <code>onValueChange</code> gets <code>(value, eventDetails)</code>. Call{" "}
          <code>eventDetails.cancel()</code> to stop the change.
        </p>
        <CancelChangeExample />
        <ExampleCode
          code={`<Accordion\n  value={value}\n  onValueChange={(next, details) => {\n    if (preventClose && next.length === 0) {\n      details.cancel();\n      return;\n    }\n    setValue(next);\n  }}\n>\n  ...\n</Accordion>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Disabled</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Set <code>disabled</code> on the root to disable all items, or on one item to disable only
          that item. Disabled triggers are skipped by arrow keys.
        </p>
        <Stack gap={4}>
          <Accordion disabled>
            <Accordion.Item value="a">
              <Accordion.Trigger>Root disabled — Settings</Accordion.Trigger>
              <Accordion.Panel>This panel cannot open.</Accordion.Panel>
            </Accordion.Item>
            <Accordion.Item value="b">
              <Accordion.Trigger>Root disabled — Billing</Accordion.Trigger>
              <Accordion.Panel>This panel cannot open.</Accordion.Panel>
            </Accordion.Item>
          </Accordion>
          <Accordion defaultValue={["a"]}>
            <Accordion.Item value="a">
              <Accordion.Trigger>Item enabled</Accordion.Trigger>
              <Accordion.Panel>This item works as usual.</Accordion.Panel>
            </Accordion.Item>
            <Accordion.Item value="b" disabled>
              <Accordion.Trigger>Item disabled</Accordion.Trigger>
              <Accordion.Panel>This panel cannot open.</Accordion.Panel>
            </Accordion.Item>
          </Accordion>
        </Stack>
        <ExampleCode
          code={`<Accordion disabled>\n  <Accordion.Item value="a">\n    <Accordion.Trigger>Settings</Accordion.Trigger>\n    <Accordion.Panel>This panel cannot open.</Accordion.Panel>\n  </Accordion.Item>\n</Accordion>\n\n<Accordion defaultValue={["a"]}>\n  <Accordion.Item value="a">\n    <Accordion.Trigger>Item enabled</Accordion.Trigger>\n    <Accordion.Panel>This item works as usual.</Accordion.Panel>\n  </Accordion.Item>\n  <Accordion.Item value="b" disabled>\n    <Accordion.Trigger>Item disabled</Accordion.Trigger>\n    <Accordion.Panel>This panel cannot open.</Accordion.Panel>\n  </Accordion.Item>\n</Accordion>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Custom icon</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Pass <code>icon</code> to <code>Accordion.Trigger</code> to replace the default chevron. It
          takes a node, or a function that gets <code>{"{ open, disabled }"}</code>.
        </p>
        <Accordion defaultValue={["a"]}>
          <Accordion.Item value="a">
            <Accordion.Trigger
              icon={
                <span aria-hidden="true" style={{ fontSize: 16, lineHeight: 1 }}>
                  +
                </span>
              }
            >
              Custom icon trigger
            </Accordion.Trigger>
            <Accordion.Panel>The plus sign replaces the default chevron.</Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item value="b">
            <Accordion.Trigger>Default icon trigger</Accordion.Trigger>
            <Accordion.Panel>The default chevron is used here.</Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item value="c">
            <Accordion.Trigger
              icon={({ open }) => (
                <span aria-hidden="true" style={{ fontSize: 16, lineHeight: 1 }}>
                  {open ? "−" : "+"}
                </span>
              )}
            >
              Icon function trigger
            </Accordion.Trigger>
            <Accordion.Panel>The icon function gets the open state.</Accordion.Panel>
          </Accordion.Item>
        </Accordion>
        <ExampleCode
          code={`<Accordion defaultValue={["a"]}>\n  <Accordion.Item value="a">\n    <Accordion.Trigger icon={<span aria-hidden="true">+</span>}>\n      Custom icon trigger\n    </Accordion.Trigger>\n    <Accordion.Panel>The plus sign replaces the default chevron.</Accordion.Panel>\n  </Accordion.Item>\n  <Accordion.Item value="c">\n    <Accordion.Trigger icon={({ open, disabled }) => (\n      <span aria-hidden="true">{open ? "−" : "+"}</span>\n    )}>\n      Icon function trigger\n    </Accordion.Trigger>\n    <Accordion.Panel>The icon function gets the open state.</Accordion.Panel>\n  </Accordion.Item>\n</Accordion>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Trigger click area</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Set <code>clickArea</code> on the root or on one trigger. Use <code>trigger</code> for the
          button only (default), <code>header</code> for the whole header row, <code>icon</code> for
          the icon only, or <code>none</code> to block pointer clicks. Keyboard activation still
          works with <code>none</code>.
        </p>
        <Stack gap={4}>
          <Accordion clickArea="header">
            <Accordion.Item value="a">
              <Accordion.Trigger extra={<span style={{ fontSize: 12 }}>Header area</span>}>
                Click area — Header
              </Accordion.Trigger>
              <Accordion.Panel>A click anywhere in the header toggles this panel.</Accordion.Panel>
            </Accordion.Item>
          </Accordion>
          <Accordion clickArea="icon">
            <Accordion.Item value="a">
              <Accordion.Trigger>Click area — Icon only</Accordion.Trigger>
              <Accordion.Panel>Only a click on the chevron toggles this panel.</Accordion.Panel>
            </Accordion.Item>
          </Accordion>
          <Accordion clickArea="none">
            <Accordion.Item value="a">
              <Accordion.Trigger>Click area — None</Accordion.Trigger>
              <Accordion.Panel>Pointer clicks are blocked. Use Enter or Space.</Accordion.Panel>
            </Accordion.Item>
          </Accordion>
        </Stack>
        <ExampleCode
          code={`<Accordion clickArea="header">...</Accordion>\n<Accordion clickArea="icon">...</Accordion>\n<Accordion clickArea="none">...</Accordion>\n\n<Accordion.Trigger clickArea="header">...</Accordion.Trigger>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Icon options</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Set <code>iconPosition</code> to <code>"start"</code> or <code>"end"</code> on the root
          or on one trigger. Set <code>hideIcon</code> to remove the icon from an item.
        </p>
        <Accordion defaultValue={["a"]} iconPosition="start">
          <Accordion.Item value="a">
            <Accordion.Trigger>Icon side — Start</Accordion.Trigger>
            <Accordion.Panel>The icon sits before the label.</Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item value="b">
            <Accordion.Trigger iconPosition="end">Icon side — End</Accordion.Trigger>
            <Accordion.Panel>This trigger moves its icon to the end.</Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item value="c">
            <Accordion.Trigger hideIcon>Icon side — Hidden</Accordion.Trigger>
            <Accordion.Panel>This trigger has no icon.</Accordion.Panel>
          </Accordion.Item>
        </Accordion>
        <ExampleCode
          code={`<Accordion iconPosition="start">\n  <Accordion.Item value="a">\n    <Accordion.Trigger>Start icon</Accordion.Trigger>\n    <Accordion.Panel>...</Accordion.Panel>\n  </Accordion.Item>\n  <Accordion.Item value="b">\n    <Accordion.Trigger iconPosition="end">End icon</Accordion.Trigger>\n    <Accordion.Panel>...</Accordion.Panel>\n  </Accordion.Item>\n  <Accordion.Item value="c">\n    <Accordion.Trigger hideIcon>No icon</Accordion.Trigger>\n    <Accordion.Panel>...</Accordion.Panel>\n  </Accordion.Item>\n</Accordion>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Extra content</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Pass <code>extra</code> to <code>Accordion.Trigger</code> to show content at the end of the
          header. It sits outside the trigger button, so a button inside it keeps its own click.
        </p>
        <Accordion defaultValue={["a"]}>
          <Accordion.Item value="a">
            <Accordion.Trigger
              extra={
                <Button size="sm" variant="outline" color="neutral" onClick={() => {}}>
                  Upgrade
                </Button>
              }
            >
              Extra content — Plan
            </Accordion.Trigger>
            <Accordion.Panel>Free plan. Upgrade to add more seats.</Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item value="b">
            <Accordion.Trigger extra={<span style={{ fontSize: 12 }}>New</span>}>
              Extra content — Updates
            </Accordion.Trigger>
            <Accordion.Panel>Recent changes to the product.</Accordion.Panel>
          </Accordion.Item>
        </Accordion>
        <ExampleCode
          code={`<Accordion defaultValue={["a"]}>\n  <Accordion.Item value="a">\n    <Accordion.Trigger\n      extra={<Button size="sm" onClick={onUpgrade}>Upgrade</Button>}\n    >\n      Plan\n    </Accordion.Trigger>\n    <Accordion.Panel>Free plan. Upgrade to add more seats.</Accordion.Panel>\n  </Accordion.Item>\n</Accordion>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>RTL</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Set <code>dir="rtl"</code> on the Accordion, or on a parent element. Layout, borders,
          icon side and horizontal arrow keys follow the right-to-left direction.
        </p>
        <Accordion dir="rtl" orientation="horizontal" defaultValue={["account"]}>
          <Accordion.Item value="account">
            <Accordion.Trigger>
              <span lang="ar" dir="rtl">إعدادات الحساب</span>
            </Accordion.Trigger>
            <Accordion.Panel>
              <span lang="ar" dir="rtl">الاسم والصورة والمنطقة الزمنية.</span>
            </Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item value="billing">
            <Accordion.Trigger>
              <span lang="ar" dir="rtl">الفواتير</span>
            </Accordion.Trigger>
            <Accordion.Panel>
              <span lang="ar" dir="rtl">عرض الفواتير وتحديث البطاقة.</span>
            </Accordion.Panel>
          </Accordion.Item>
        </Accordion>
        <ExampleCode
          code={`<Accordion dir="rtl" orientation="horizontal" defaultValue={["account"]}>\n  <Accordion.Item value="account">\n    <Accordion.Trigger>إعدادات الحساب</Accordion.Trigger>\n    <Accordion.Panel>الاسم والصورة والمنطقة الزمنية.</Accordion.Panel>\n  </Accordion.Item>\n  <Accordion.Item value="billing">\n    <Accordion.Trigger>الفواتير</Accordion.Trigger>\n    <Accordion.Panel>عرض الفواتير وتحديث البطاقة.</Accordion.Panel>\n  </Accordion.Item>\n</Accordion>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Keep mounted</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Set <code>keepMounted</code> on <code>Accordion.Panel</code> to keep closed content in the
          DOM. This helps when a form or a widget must keep its state while the panel is closed.
        </p>
        <Accordion>
          <Accordion.Item value="a">
            <Accordion.Trigger>Keep mounted panel</Accordion.Trigger>
            <Accordion.Panel keepMounted>
              This text stays in the DOM even while the panel is closed.
            </Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item value="b">
            <Accordion.Trigger>Other item</Accordion.Trigger>
            <Accordion.Panel>Open this item to compare.</Accordion.Panel>
          </Accordion.Item>
        </Accordion>
        <ExampleCode
          code={`<Accordion>\n  <Accordion.Item value="a">\n    <Accordion.Trigger>Keep mounted panel</Accordion.Trigger>\n    <Accordion.Panel keepMounted>\n      This text stays in the DOM even while the panel is closed.\n    </Accordion.Panel>\n  </Accordion.Item>\n</Accordion>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Destroy on hidden and force render</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Closed panel content is removed from the DOM by default. Set{" "}
          <code>destroyOnHidden=&#123;false&#125;</code> to keep it mounted after the first open, so a
          form or a widget keeps its state. Set <code>forceRender</code> to render closed content
          from the first render. Both props work on the root or on one panel.
        </p>
        <Stack gap={4}>
          <Accordion destroyOnHidden={false}>
            <Accordion.Item value="a">
              <Accordion.Trigger>Keep after first open</Accordion.Trigger>
              <Accordion.Panel>This content stays in the DOM after you close the panel.</Accordion.Panel>
            </Accordion.Item>
          </Accordion>
          <Accordion forceRender>
            <Accordion.Item value="a">
              <Accordion.Trigger>Render closed content early</Accordion.Trigger>
              <Accordion.Panel>This content is in the DOM before the panel opens.</Accordion.Panel>
            </Accordion.Item>
          </Accordion>
        </Stack>
        <ExampleCode
          code={`<Accordion destroyOnHidden={false}>\n  <Accordion.Item value="a">\n    <Accordion.Trigger>Keep after first open</Accordion.Trigger>\n    <Accordion.Panel>Content stays in the DOM after close.</Accordion.Panel>\n  </Accordion.Item>\n</Accordion>\n\n<Accordion forceRender>\n  <Accordion.Item value="a">\n    <Accordion.Trigger>Render closed content early</Accordion.Trigger>\n    <Accordion.Panel>Content is in the DOM before open.</Accordion.Panel>\n  </Accordion.Item>\n</Accordion>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Part classes and styles</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Use <code>classNames</code> and <code>styles</code> on the root to style each part. Item,
          Trigger and Panel can add their own for the parts they own. Parts: <code>root</code>,{" "}
          <code>item</code>, <code>header</code>, <code>trigger</code>, <code>content</code>,{" "}
          <code>icon</code>, <code>extra</code>, <code>panel</code>, <code>panelContent</code>.
        </p>
        <Accordion
          defaultValue={["a"]}
          classNames={{ trigger: "part-trigger", icon: "part-icon" }}
          styles={{ trigger: { letterSpacing: "0.02em" }, icon: { color: "var(--kx-primary)" } }}
        >
          <Accordion.Item value="a">
            <Accordion.Trigger>Styled with parts</Accordion.Trigger>
            <Accordion.Panel>The trigger has a custom class and style. The icon has a custom color.</Accordion.Panel>
          </Accordion.Item>
        </Accordion>
        <ExampleCode
          code={`<Accordion\n  classNames={{ trigger: "part-trigger", icon: "part-icon" }}\n  styles={{ trigger: { letterSpacing: "0.02em" }, icon: { color: "var(--kx-primary)" } }}\n>\n  <Accordion.Item value="a">\n    <Accordion.Trigger>Styled with parts</Accordion.Trigger>\n    <Accordion.Panel>...</Accordion.Panel>\n  </Accordion.Item>\n</Accordion>`}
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
                ["clickArea", "'trigger' | 'header' | 'icon' | 'none'", "'trigger'"],
                ["iconPosition", "'start' | 'end'", "'end'"],
                ["dir", "'ltr' | 'rtl'", "—"],
                ["destroyOnHidden", "boolean", "true"],
                ["forceRender", "boolean", "false"],
                ["classNames", "Partial<Record<AccordionPart, string>>", "—"],
                ["styles", "Partial<Record<AccordionPart, CSSProperties>>", "—"],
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
          plus a ref. Our own props above win when a name is the same. On Panel, {" "}
          <code>destroyOnHidden</code> and <code>forceRender</code> override the root value, and{" "}
          <code>keepMounted</code> keeps closed content in the DOM directly.
        </p>
        <Box mt={4} border radius="lg" overflow="hidden">
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: "var(--kx-surface)", borderBottom: "1px solid var(--kx-border)", textAlign: "left" }}>
                <th style={{ padding: "10px 14px" }}>Trigger prop</th>
                <th style={{ padding: "10px 14px" }}>Type</th>
                <th style={{ padding: "10px 14px" }}>Default</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["icon", "ReactNode | (state: { open, disabled }) => ReactNode", "Chevron"],
                ["iconPosition", "'start' | 'end'", "Root value"],
                ["hideIcon", "boolean", "false"],
                ["extra", "ReactNode", "—"],
                ["clickArea", "'trigger' | 'header' | 'icon' | 'none'", "Root value"],
                ["classNames", "Partial<Record<AccordionPart, string>>", "—"],
                ["styles", "Partial<Record<AccordionPart, CSSProperties>>", "—"],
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
                ["Accordion.Trigger", "Toggle button inside a heading. Takes icon, iconPosition, hideIcon, extra and clickArea. Forwards button props and ref."],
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
                ["ArrowDown / ArrowRight", "Move focus to the next enabled trigger. Wraps to the first. In RTL horizontal mode, ArrowLeft is next."],
                ["ArrowUp / ArrowLeft", "Move focus to the previous enabled trigger. Wraps to the last. In RTL horizontal mode, ArrowRight is previous."],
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
