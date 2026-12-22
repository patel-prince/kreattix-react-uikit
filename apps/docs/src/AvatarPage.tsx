import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import {
  Avatar,
  Box,
  Button,
  Flex,
  Stack,
  type AvatarColor,
  type AvatarRadius,
  type AvatarShape,
  type AvatarSize,
  type AvatarStatus,
} from "@kreattix/react-ui";
import { ExampleCode } from "./components/ExampleCode";

const SIZES: AvatarSize[] = ["xs", "sm", "md", "lg", "xl"];
const RADII: AvatarRadius[] = ["none", "sm", "md", "lg", "full"];
const SHAPES: AvatarShape[] = ["circle", "square"];
const COLORS: AvatarColor[] = ["primary", "success", "warning", "danger", "info", "neutral"];
const STATUSES: AvatarStatus[] = [
  "online",
  "offline",
  "busy",
  "away",
  "primary",
  "success",
  "warning",
  "danger",
  "info",
  "neutral",
];

export function AvatarPage() {
  const [name, setName] = useState("John Doe");
  const [size, setSize] = useState<AvatarSize | "">("");
  const [shape, setShape] = useState<AvatarShape | "">("");
  const [radius, setRadius] = useState<AvatarRadius | "">("");
  const [color, setColor] = useState<AvatarColor | "">("");
  const [status, setStatus] = useState<AvatarStatus | "">("");
  const [showCode, setShowCode] = useState(false);

  const propsList: string[] = [];
  if (name) propsList.push(`name="${name}"`);
  if (size) propsList.push(`size="${size}"`);
  if (shape) propsList.push(`shape="${shape}"`);
  if (radius) propsList.push(`radius="${radius}"`);
  if (color) propsList.push(`color="${color}"`);
  if (status) propsList.push(`status="${status}"`);

  const propsStr = propsList.length ? ` ${propsList.join(" ")}` : "";
  const code = `import { Avatar } from "@kreattix/react-ui";\n\n<Avatar${propsStr} />`;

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
            <Avatar
              name={name || undefined}
              size={size || undefined}
              shape={shape || undefined}
              radius={radius || undefined}
              color={color || undefined}
              status={status || undefined}
            />
          </Flex>
          <Stack gap={3} p={4} borderLeft style={{ fontSize: 13 }}>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Name</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              />
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Size</span>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value as AvatarSize | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">Default (md)</option>
                {SIZES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Shape</span>
              <select
                value={shape}
                onChange={(e) => setShape(e.target.value as AvatarShape | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">Default (circle)</option>
                {SHAPES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Radius</span>
              <select
                value={radius}
                onChange={(e) => setRadius(e.target.value as AvatarRadius | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">Default (full)</option>
                {RADII.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Color</span>
              <select
                value={color}
                onChange={(e) => setColor(e.target.value as AvatarColor | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">Default (primary)</option>
                {COLORS.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Status</span>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as AvatarStatus | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">None</option>
                {STATUSES.map((st) => (
                  <option key={st} value={st}>{st}</option>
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
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Sizes & Status</h2>
        <Flex gap={4} align="center" wrap="wrap">
          {SIZES.map((s, idx) => (
            <Avatar key={s} size={s} name="John Doe" status={STATUSES[idx % STATUSES.length]} />
          ))}
        </Flex>
        <ExampleCode
          code={`<Avatar size="sm" name="Alice" status="online" />\n<Avatar size="md" name="Bob" status="away" />\n<Avatar size="lg" name="Charlie" status="busy" />`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Shape, numeric and responsive sizes</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Set <code>shape</code> to <code>circle</code> or <code>square</code>. Pass a number for a
          custom pixel size, or an object with <code>xs</code>, <code>sm</code>, <code>md</code>,{" "}
          <code>lg</code> and <code>xl</code> values. Each breakpoint value can be a size name or a
          number.
        </p>
        <Flex gap={4} align="center" wrap="wrap">
          <Avatar name="John Doe" shape="square" />
          <Avatar name="John Doe" size={56} />
          <Avatar name="John Doe" size={{ xs: "sm", md: "lg", xl: 72 }} />
          <Avatar name="John Doe" size={56} shape="square" status="online" />
        </Flex>
        <ExampleCode
          code={`<Avatar name="John Doe" shape="square" />\n<Avatar name="John Doe" size={56} />\n<Avatar name="John Doe" size={{ xs: "sm", md: "lg", xl: 72 }} />`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Image, icon and fallback</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Set <code>src</code> to show a photo. <code>srcSet</code>, <code>sizes</code>,{" "}
          <code>crossOrigin</code>, <code>referrerPolicy</code>, <code>draggable</code> and{" "}
          <code>loading</code> go to the image. When there is no photo or it fails to load, the
          avatar shows <code>fallback</code>, <code>icon</code>, <code>children</code>, then initials,
          then the default user icon. <code>onError</code> runs on a load error. Return{" "}
          <code>false</code> to keep the image and skip the fallback.
        </p>
        <Flex gap={4} align="center" wrap="wrap">
          <Avatar src="/__missing-avatar__.jpg" name="Broken Photo" onError={() => {}} />
          <Avatar icon={<span aria-hidden="true">★</span>} />
          <Avatar>AB</Avatar>
          <Avatar
            src="/__missing-avatar__.jpg"
            alt="Broken image kept on error"
            onError={() => false}
          />
        </Flex>
        <ExampleCode
          code={`<Avatar src="/photo.jpg" name="Jane Doe" srcSet="/photo-2x.jpg 2x" loading="lazy" />\n<Avatar icon={<StarIcon />} />\n<Avatar>AB</Avatar>\n<Avatar src="/missing.jpg" onError={() => false} />`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Avatar Group</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Set <code>max</code> to a number, or to an object with <code>count</code>,{" "}
          <code>style</code>, <code>className</code> and <code>render</code>. The group passes{" "}
          <code>size</code>, <code>radius</code> and <code>shape</code> to its avatars.{" "}
          <code>spacing</code> sets the overlap in pixels or as a CSS length.
        </p>
        <Stack gap={4}>
          <Avatar.Group max={3}>
            <Avatar name="Alice Smith" color="primary" />
            <Avatar name="Bob Jones" color="success" />
            <Avatar name="Charlie Brown" color="warning" />
            <Avatar name="Diana Prince" color="danger" />
            <Avatar name="Evan Wright" color="info" />
          </Avatar.Group>
          <Avatar.Group
            max={{
              count: 2,
              style: { color: "var(--kx-primary)" },
            }}
            spacing={12}
          >
            <Avatar name="Alice Smith" color="primary" />
            <Avatar name="Bob Jones" color="success" />
            <Avatar name="Charlie Brown" color="warning" />
            <Avatar name="Diana Prince" color="danger" />
          </Avatar.Group>
          <Avatar.Group
            size="sm"
            max={{ count: 2, render: (excess) => <span>+{excess} more</span> }}
          >
            <Avatar name="Alice Smith" />
            <Avatar name="Bob Jones" />
            <Avatar name="Charlie Brown" />
            <Avatar name="Diana Prince" />
          </Avatar.Group>
          <Avatar.Group radius="md" max={3}>
            <Avatar name="Alice Smith" color="primary" />
            <Avatar name="Bob Jones" color="success" />
            <Avatar name="Charlie Brown" color="warning" />
            <Avatar name="Diana Prince" color="danger" />
          </Avatar.Group>
        </Stack>
        <ExampleCode
          code={`<Avatar.Group max={3}>\n  <Avatar name="Alice Smith" color="primary" />\n  <Avatar name="Bob Jones" color="success" />\n  <Avatar name="Charlie Brown" color="warning" />\n  <Avatar name="Diana Prince" color="danger" />\n</Avatar.Group>\n\n<Avatar.Group max={{ count: 2, style: { color: "var(--kx-primary)" } }} spacing={12}>\n  ...\n</Avatar.Group>\n\n<Avatar.Group max={{ count: 2, render: (excess) => <span>+{excess} more</span> }}>\n  ...\n</Avatar.Group>\n\n<Avatar.Group radius="md" max={3}>\n  ...\n</Avatar.Group>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Colors</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          The background uses a light mix of the color and the page background. Check text contrast
          in light and dark mode for your theme colors.
        </p>
        <Flex gap={4} align="center" wrap="wrap" data-kx-avatar-colors="">
          {COLORS.map((c) => (
            <Avatar key={c} name={`${c} user`} color={c} />
          ))}
        </Flex>
        <ExampleCode
          code={COLORS.map((c) => `<Avatar color="${c}" name="User" />`).join("\n")}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Part classes and styles</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Use <code>classNames</code> and <code>styles</code> to style each part. Avatar parts:{" "}
          <code>root</code>, <code>image</code>, <code>fallback</code>, <code>status</code>. Group
          parts: <code>root</code>, <code>excess</code>.
        </p>
        <Avatar
          name="John Doe"
          status="online"
          classNames={{ root: "avatar-root", fallback: "avatar-fallback", status: "avatar-status" }}
          styles={{ root: { marginRight: 4 }, fallback: { letterSpacing: "0.04em" } }}
        />
        <ExampleCode
          code={`<Avatar\n  name="John Doe"\n  status="online"\n  classNames={{ root: "avatar-root", fallback: "avatar-fallback", status: "avatar-status" }}\n  styles={{ root: { marginRight: 4 }, fallback: { letterSpacing: "0.04em" } }}\n/>`}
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
                ["src", "string", "—"],
                ["srcSet", "string", "—"],
                ["sizes", "string", "—"],
                ["alt", "string", "name"],
                ["name", "string", "—"],
                ["fallback", "ReactNode", "—"],
                ["icon", "ReactNode", "—"],
                ["children", "ReactNode", "—"],
                ["size", "'xs' | 'sm' | 'md' | 'lg' | 'xl' | number | { xs, sm, md, lg, xl }", "'md'"],
                ["shape", "'circle' | 'square'", "'circle'"],
                ["radius", "'none' | 'sm' | 'md' | 'lg' | 'full'", "Shape value"],
                ["color", "'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'", "'primary'"],
                ["status", "'online' | 'offline' | 'busy' | 'away' | AvatarColor", "—"],
                ["crossOrigin", "'' | 'anonymous' | 'use-credentials'", "—"],
                ["referrerPolicy", "ReferrerPolicy", "—"],
                ["draggable", "boolean", "—"],
                ["loading", "'eager' | 'lazy'", "—"],
                ["onError", "() => boolean | void", "—"],
                ["classNames", "Partial<Record<'root' | 'image' | 'fallback' | 'status', string>>", "—"],
                ["styles", "Partial<Record<'root' | 'image' | 'fallback' | 'status', CSSProperties>>", "—"],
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
          Avatar also accepts span HTML props and a ref. <code>ThemeProvider</code> can set{" "}
          <code>components.Avatar.defaultProps</code> and <code>components.Avatar.fallbackIcon</code>.
        </p>
        <Box mt={4} border radius="lg" overflow="hidden">
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: "var(--kx-surface)", borderBottom: "1px solid var(--kx-border)", textAlign: "left" }}>
                <th style={{ padding: "10px 14px" }}>Avatar.Group prop</th>
                <th style={{ padding: "10px 14px" }}>Type</th>
                <th style={{ padding: "10px 14px" }}>Default</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["max", "number | { count?, style?, className?, render? }", "—"],
                ["size", "AvatarSizeInput", "'md'"],
                ["radius", "'none' | 'sm' | 'md' | 'lg' | 'full'", "Shape value"],
                ["shape", "'circle' | 'square'", "'circle'"],
                ["spacing", "number | string", "8"],
                ["dir", "'ltr' | 'rtl'", "—"],
                ["classNames", "Partial<Record<'root' | 'excess', string>>", "—"],
                ["styles", "Partial<Record<'root' | 'excess', CSSProperties>>", "—"],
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
