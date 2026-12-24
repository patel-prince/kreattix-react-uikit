import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import {
  Avatar,
  Badge,
  Box,
  Button,
  Flex,
  Stack,
  type BadgeColor,
  type BadgeRadius,
  type BadgeSize,
  type BadgeStatus,
  type BadgeVariant,
} from "@kreattix/react-ui";
import { ExampleCode } from "./components/ExampleCode";

const VARIANTS: BadgeVariant[] = ["soft", "solid", "outline", "subtle", "dot"];
const COLORS: BadgeColor[] = ["primary", "success", "warning", "danger", "info", "neutral"];
const SIZES: BadgeSize[] = ["sm", "md", "lg"];
const RADII: BadgeRadius[] = ["none", "sm", "md", "lg", "full"];
const STATUSES: BadgeStatus[] = ["success", "processing", "default", "error", "warning"];

export function BadgePage() {
  const [variant, setVariant] = useState<BadgeVariant | "">("");
  const [color, setColor] = useState<BadgeColor | "">("");
  const [size, setSize] = useState<BadgeSize | "">("");
  const [radius, setRadius] = useState<BadgeRadius | "">("");
  const [dot, setDot] = useState(false);
  const [pulse, setPulse] = useState(false);
  const [status, setStatus] = useState<BadgeStatus | "">("");
  const [count, setCount] = useState("");
  const [animatedCount, setAnimatedCount] = useState(5);
  const [showZero, setShowZero] = useState(false);
  const [label, setLabel] = useState("Badge");
  const [showCode, setShowCode] = useState(false);

  const countValue = count === "" ? undefined : /^\d+$/.test(count) ? Number(count) : count;

  const propsList: string[] = [];
  if (variant) propsList.push(`variant="${variant}"`);
  if (color) propsList.push(`color="${color}"`);
  if (size) propsList.push(`size="${size}"`);
  if (radius) propsList.push(`radius="${radius}"`);
  if (status) propsList.push(`status="${status}"`);
  if (countValue !== undefined) {
    propsList.push(
      typeof countValue === "number" ? `count={${countValue}}` : `count="${countValue}"`,
    );
  }
  if (showZero) propsList.push("showZero");
  if (dot) propsList.push("dot");
  if (pulse) propsList.push("pulse");

  const propsStr = propsList.length ? ` ${propsList.join(" ")}` : "";
  const usesAvatar = countValue !== undefined;
  const previewChild = usesAvatar ? label || "John Doe" : label;
  const renderedChild = usesAvatar ? `<Avatar name="${previewChild}" />` : previewChild;
  const code = usesAvatar
    ? `import { Avatar, Badge } from "@kreattix/react-ui";\n\n<Badge${propsStr}>${renderedChild}</Badge>`
    : `import { Badge } from "@kreattix/react-ui";\n\n<Badge${propsStr}>${renderedChild}</Badge>`;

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
            {countValue !== undefined ? (
              <Badge
                variant={variant || undefined}
                color={color || undefined}
                size={size || undefined}
                radius={radius || undefined}
                dot={dot}
                count={countValue}
                showZero={showZero}
              >
                <Avatar name={label || "John Doe"} />
              </Badge>
            ) : status ? (
              <Badge
                variant={variant || undefined}
                color={color || undefined}
                size={size || undefined}
                radius={radius || undefined}
                status={status}
                pulse={pulse}
              >
                {label}
              </Badge>
            ) : (
              <Badge
                variant={variant || undefined}
                color={color || undefined}
                size={size || undefined}
                radius={radius || undefined}
                dot={dot}
              >
                {label}
              </Badge>
            )}
          </Flex>
          <Stack gap={3} p={4} borderLeft style={{ fontSize: 13 }}>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Label</span>
              <input
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                style={{
                  padding: "6px 8px",
                  borderRadius: 6,
                  border: "1px solid var(--kx-border)",
                }}
              />
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Variant</span>
              <select
                value={variant}
                onChange={(e) => setVariant(e.target.value as BadgeVariant | "")}
                style={{
                  padding: "6px 8px",
                  borderRadius: 6,
                  border: "1px solid var(--kx-border)",
                }}
              >
                <option value="">Default (soft)</option>
                {VARIANTS.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Color</span>
              <select
                value={color}
                onChange={(e) => setColor(e.target.value as BadgeColor | "")}
                style={{
                  padding: "6px 8px",
                  borderRadius: 6,
                  border: "1px solid var(--kx-border)",
                }}
              >
                <option value="">Default (primary)</option>
                {COLORS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Size</span>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value as BadgeSize | "")}
                style={{
                  padding: "6px 8px",
                  borderRadius: 6,
                  border: "1px solid var(--kx-border)",
                }}
              >
                <option value="">Default (md)</option>
                {SIZES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Radius</span>
              <select
                value={radius}
                onChange={(e) => setRadius(e.target.value as BadgeRadius | "")}
                style={{
                  padding: "6px 8px",
                  borderRadius: 6,
                  border: "1px solid var(--kx-border)",
                }}
              >
                <option value="">Default (full)</option>
                {RADII.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Status</span>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as BadgeStatus | "")}
                style={{
                  padding: "6px 8px",
                  borderRadius: 6,
                  border: "1px solid var(--kx-border)",
                }}
              >
                <option value="">None</option>
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Count</span>
              <input
                value={count}
                placeholder="Empty = no count"
                onChange={(e) => setCount(e.target.value)}
                style={{
                  padding: "6px 8px",
                  borderRadius: 6,
                  border: "1px solid var(--kx-border)",
                }}
              />
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input
                type="checkbox"
                checked={showZero}
                onChange={(e) => setShowZero(e.target.checked)}
              />
              showZero
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input type="checkbox" checked={dot} onChange={(e) => setDot(e.target.checked)} />
              dot
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input type="checkbox" checked={pulse} onChange={(e) => setPulse(e.target.checked)} />
              pulse
            </label>
          </Stack>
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
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Variants & Colors</h2>
        <Stack gap={4} data-kx-badge-colors="">
          {VARIANTS.map((v) => (
            <Flex key={v} gap={3} wrap="wrap" align="center">
              {COLORS.map((c) => (
                <Badge key={c} variant={v} color={c}>
                  {v} {c}
                </Badge>
              ))}
            </Flex>
          ))}
        </Stack>
        <ExampleCode
          code={`<Flex gap={3} wrap="wrap">\n  <Badge variant="soft" color="primary">Soft</Badge>\n  <Badge variant="solid" color="success">Solid</Badge>\n  <Badge variant="outline" color="danger">Outline</Badge>\n</Flex>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Sizes & Dot</h2>
        <Flex gap={3} align="center" wrap="wrap">
          {SIZES.map((s) => (
            <Badge key={s} size={s} dot color="success">
              size={s}
            </Badge>
          ))}
        </Flex>
        <ExampleCode
          code={`<Badge size="sm" dot color="success">Active</Badge>\n<Badge size="md" dot color="warning">Pending</Badge>\n<Badge size="lg" dot color="danger">Error</Badge>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Count, max and showZero</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Set <code>count</code> to wrap a child and place the indicator on its corner. Numbers over{" "}
          <code>max</code> show as <code>max+</code>. Zero is hidden until you set{" "}
          <code>showZero</code>. Use <code>dot</code> with an element child for a small corner dot,
          and <code>invisible</code> to hide the indicator.
        </p>
        <Flex gap={6} wrap="wrap" align="center" p={3} data-kx-badge-counts="">
          <Badge count={5}>
            <Avatar name="Alice Smith" />
          </Badge>
          <Badge count={120} max={99}>
            <Avatar name="Bob Jones" />
          </Badge>
          <Badge count={0} showZero>
            <Avatar name="Charlie Brown" />
          </Badge>
          <Badge count={0}>
            <Avatar name="Diana Prince" />
          </Badge>
          <Badge count="NEW" color="success">
            <Avatar name="Evan Wright" />
          </Badge>
          <Badge dot color="success">
            <Avatar name="Fiona Gray" />
          </Badge>
          <Badge count={3} invisible>
            <Avatar name="Greg Hall" />
          </Badge>
          <Badge count={7} />
        </Flex>
        <ExampleCode
          code={`<Badge count={5}>\n  <Avatar name="Alice Smith" />\n</Badge>\n<Badge count={120} max={99}>\n  <Avatar name="Bob Jones" />\n</Badge>\n<Badge count={0} showZero>\n  <Avatar name="Charlie Brown" />\n</Badge>\n<Badge count={3} invisible>\n  <Avatar name="Greg Hall" />\n</Badge>\n<Badge count={7} />`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Count change animation</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Whole-number counts scroll each digit when the value changes. Capped and text counts
          change without motion. The motion stops for reduced motion.
        </p>
        <Flex gap={4} wrap="wrap" align="center" p={3} data-kx-badge-animate="">
          <Badge count={animatedCount}>
            <Avatar name="Animated Count" />
          </Badge>
          <Button
            size="sm"
            variant="outline"
            color="neutral"
            onClick={() => setAnimatedCount((value) => value + 1)}
          >
            Add 1
          </Button>
          <Button
            size="sm"
            variant="outline"
            color="neutral"
            onClick={() => setAnimatedCount((value) => value + 10)}
          >
            Add 10
          </Button>
          <Button size="sm" variant="ghost" color="neutral" onClick={() => setAnimatedCount(5)}>
            Reset
          </Button>
        </Flex>
        <ExampleCode
          code={`const [count, setCount] = useState(5);\n\n<Badge count={count}>\n  <Avatar name="Animated Count" />\n</Badge>\n<Button onClick={() => setCount((value) => value + 1)}>Add 1</Button>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Status</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Set <code>status</code> to <code>success</code>, <code>processing</code>,{" "}
          <code>default</code>, <code>error</code> or <code>warning</code> to pick the dot color
          while keeping the badge <code>variant</code> and <code>radius</code>. Add{" "}
          <code>pulse</code> to animate the dot with a ripple (stops for reduced motion).
        </p>
        <Flex gap={5} wrap="wrap" align="center" data-kx-badge-statuses="">
          {STATUSES.map((s) => (
            <Badge key={s} status={s} pulse={s === "processing"}>
              {s === "processing" ? "Processing" : `${s[0].toUpperCase()}${s.slice(1)}`}
            </Badge>
          ))}
          {STATUSES.map((s) => (
            <Badge key={`${s}-dot`} variant="dot" status={s} pulse={s === "processing"} />
          ))}
        </Flex>
        <ExampleCode
          code={`<Badge status="success">Success</Badge>\n<Badge status="processing" pulse>Processing</Badge>\n<Badge status="error">Error</Badge>\n<Badge status="warning" />`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Anchor and offset</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Set <code>anchorOrigin</code> to pick the child corner for the indicator. Default is top
          right. Use <code>offset</code> as <code>[x, y]</code> pixels to move the indicator.
        </p>
        <Flex gap={6} wrap="wrap" align="center" p={4} data-kx-badge-anchors="">
          <Badge count={1} anchorOrigin={{ vertical: "top", horizontal: "left" }}>
            <Avatar name="Alice Smith" />
          </Badge>
          <Badge count={2} anchorOrigin={{ vertical: "bottom", horizontal: "right" }}>
            <Avatar name="Bob Jones" />
          </Badge>
          <Badge
            count={3}
            anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
            offset={[6, 4]}
          >
            <Avatar name="Charlie Brown" />
          </Badge>
          <Badge count={4} offset={[-4, -2]}>
            <Avatar name="Diana Prince" />
          </Badge>
        </Flex>
        <ExampleCode
          code={`<Badge count={1} anchorOrigin={{ vertical: "top", horizontal: "left" }}>\n  <Avatar name="Alice Smith" />\n</Badge>\n<Badge count={3} anchorOrigin={{ vertical: "bottom", horizontal: "left" }} offset={[6, 4]}>\n  <Avatar name="Charlie Brown" />\n</Badge>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Ribbon</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Use <code>Badge.Ribbon</code> to place a ribbon on the top corner of content. Set{" "}
          <code>text</code>, <code>color</code>, <code>size</code> and <code>placement</code> (
          <code>start</code> or <code>end</code>).
        </p>
        <Flex gap={8} wrap="wrap" align="center">
          <Badge.Ribbon text="New">
            <Box border radius="md" p={6} bg="surface" style={{ width: 170, minHeight: 88 }}>
              Card content
            </Box>
          </Badge.Ribbon>
          <Badge.Ribbon text="Hot" placement="start" color="info">
            <Box border radius="md" p={6} bg="surface" style={{ width: 170, minHeight: 88 }}>
              Second card
            </Box>
          </Badge.Ribbon>
          <Badge.Ribbon text="Beta" color="success" size="sm">
            <Box border radius="md" p={6} bg="surface" style={{ width: 170, minHeight: 88 }}>
              Small ribbon
            </Box>
          </Badge.Ribbon>
        </Flex>
        <ExampleCode
          code={`<Badge.Ribbon text="New">\n  <Box border radius="md" p={6}>\n    Card content\n  </Box>\n</Badge.Ribbon>\n<Badge.Ribbon text="Hot" placement="start" color="info">\n  ...\n</Badge.Ribbon>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Part classes and styles</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Use <code>classNames</code> and <code>styles</code> to style each part. Badge parts:{" "}
          <code>root</code>, <code>anchor</code>, <code>indicator</code>, <code>dot</code>,{" "}
          <code>status</code>. Ribbon parts: <code>root</code>, <code>ribbon</code>.
        </p>
        <Badge
          count={5}
          classNames={{ root: "badge-root", anchor: "badge-anchor", indicator: "badge-indicator" }}
          styles={{ indicator: { outline: "2px solid var(--kx-primary)" } }}
        >
          <Avatar name="John Doe" />
        </Badge>
        <ExampleCode
          code={`<Badge\n  count={5}\n  classNames={{ root: "badge-root", anchor: "badge-anchor", indicator: "badge-indicator" }}\n  styles={{ indicator: { outline: "2px solid var(--kx-primary)" } }}\n>\n  <Avatar name="John Doe" />\n</Badge>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Props</h2>
        <Box border radius="lg" overflow="hidden">
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr
                style={{
                  background: "var(--kx-surface)",
                  borderBottom: "1px solid var(--kx-border)",
                  textAlign: "left",
                }}
              >
                <th style={{ padding: "10px 14px" }}>Prop</th>
                <th style={{ padding: "10px 14px" }}>Type</th>
                <th style={{ padding: "10px 14px" }}>Default</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["children", "ReactNode", "—"],
                ["variant", "'soft' | 'solid' | 'outline' | 'subtle' | 'dot'", "'soft'"],
                [
                  "color",
                  "'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'",
                  "'primary'",
                ],
                ["size", "'sm' | 'md' | 'lg'", "'md'"],
                ["radius", "'none' | 'sm' | 'md' | 'lg' | 'full'", "'full'"],
                ["dot", "boolean", "false"],
                ["count", "ReactNode", "—"],
                ["max", "number", "99"],
                ["showZero", "boolean", "false"],
                ["invisible", "boolean", "false"],
                ["status", "'success' | 'processing' | 'default' | 'error' | 'warning'", "—"],
                ["pulse", "boolean", "false"],
                [
                  "anchorOrigin",
                  "{ vertical?: 'top' | 'bottom'; horizontal?: 'left' | 'right' }",
                  "{ vertical: 'top', horizontal: 'right' }",
                ],
                ["offset", "[number, number]", "—"],
                [
                  "classNames",
                  "Partial<Record<'root' | 'anchor' | 'indicator' | 'dot' | 'status', string>>",
                  "—",
                ],
                [
                  "styles",
                  "Partial<Record<'root' | 'anchor' | 'indicator' | 'dot' | 'status', CSSProperties>>",
                  "—",
                ],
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
          Badge also accepts span HTML props and a ref. <code>ThemeProvider</code> can set{" "}
          <code>components.Badge.defaultProps</code>.
        </p>
        <Box mt={4} border radius="lg" overflow="hidden">
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr
                style={{
                  background: "var(--kx-surface)",
                  borderBottom: "1px solid var(--kx-border)",
                  textAlign: "left",
                }}
              >
                <th style={{ padding: "10px 14px" }}>Badge.Ribbon prop</th>
                <th style={{ padding: "10px 14px" }}>Type</th>
                <th style={{ padding: "10px 14px" }}>Default</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["text", "ReactNode", "—"],
                ["children", "ReactNode", "—"],
                [
                  "color",
                  "'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'",
                  "'danger'",
                ],
                ["placement", "'start' | 'end'", "'end'"],
                ["size", "'sm' | 'md' | 'lg'", "'md'"],
                ["classNames", "Partial<Record<'root' | 'ribbon', string>>", "—"],
                ["styles", "Partial<Record<'root' | 'ribbon', CSSProperties>>", "—"],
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
