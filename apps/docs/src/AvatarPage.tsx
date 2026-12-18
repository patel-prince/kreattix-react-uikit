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
  type AvatarSize,
  type AvatarStatus,
} from "@kreattix/react-ui";
import { ExampleCode } from "./components/ExampleCode";

const SIZES: AvatarSize[] = ["xs", "sm", "md", "lg", "xl"];
const RADII: AvatarRadius[] = ["none", "sm", "md", "lg", "full"];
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
  const [radius, setRadius] = useState<AvatarRadius | "">("");
  const [color, setColor] = useState<AvatarColor | "">("");
  const [status, setStatus] = useState<AvatarStatus | "">("");
  const [showCode, setShowCode] = useState(false);

  const propsList: string[] = [];
  if (name) propsList.push(`name="${name}"`);
  if (size) propsList.push(`size="${size}"`);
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
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Avatar Group</h2>
        <Avatar.Group max={3}>
          <Avatar name="Alice Smith" color="primary" />
          <Avatar name="Bob Jones" color="success" />
          <Avatar name="Charlie Brown" color="warning" />
          <Avatar name="Diana Prince" color="danger" />
          <Avatar name="Evan Wright" color="info" />
        </Avatar.Group>
        <ExampleCode
          code={`<Avatar.Group max={3}>\n  <Avatar name="Alice Smith" color="primary" />\n  <Avatar name="Bob Jones" color="success" />\n  <Avatar name="Charlie Brown" color="warning" />\n  <Avatar name="Diana Prince" color="danger" />\n</Avatar.Group>`}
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
                ["alt", "string", "name"],
                ["name", "string", "—"],
                ["fallback", "ReactNode", "Initials or user icon"],
                ["size", "'xs' | 'sm' | 'md' | 'lg' | 'xl'", "'md'"],
                ["radius", "'none' | 'sm' | 'md' | 'lg' | 'full'", "'full'"],
                ["color", "'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'", "'primary'"],
                ["status", "'online' | 'offline' | 'busy' | 'away' | AvatarColor", "—"],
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
