import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import {
  Badge,
  Box,
  Button,
  Flex,
  Stack,
  type BadgeColor,
  type BadgeRadius,
  type BadgeSize,
  type BadgeVariant,
} from "@kreattix/react-ui";
import { ExampleCode } from "./components/ExampleCode";

const VARIANTS: BadgeVariant[] = ["soft", "solid", "outline", "subtle"];
const COLORS: BadgeColor[] = ["primary", "success", "warning", "danger", "info", "neutral"];
const SIZES: BadgeSize[] = ["sm", "md", "lg"];
const RADII: BadgeRadius[] = ["none", "sm", "md", "lg", "full"];

export function BadgePage() {
  const [variant, setVariant] = useState<BadgeVariant | "">("");
  const [color, setColor] = useState<BadgeColor | "">("");
  const [size, setSize] = useState<BadgeSize | "">("");
  const [radius, setRadius] = useState<BadgeRadius | "">("");
  const [dot, setDot] = useState(false);
  const [label, setLabel] = useState("Badge");
  const [showCode, setShowCode] = useState(false);

  const propsList: string[] = [];
  if (variant) propsList.push(`variant="${variant}"`);
  if (color) propsList.push(`color="${color}"`);
  if (size) propsList.push(`size="${size}"`);
  if (radius) propsList.push(`radius="${radius}"`);
  if (dot) propsList.push("dot");

  const propsStr = propsList.length ? ` ${propsList.join(" ")}` : "";
  const code = `import { Badge } from "@kreattix/react-ui";\n\n<Badge${propsStr}>${label}</Badge>`;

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
            <Badge
              variant={variant || undefined}
              color={color || undefined}
              size={size || undefined}
              radius={radius || undefined}
              dot={dot}
            >
              {label}
            </Badge>
          </Flex>
          <Stack gap={3} p={4} borderLeft style={{ fontSize: 13 }}>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Label</span>
              <input
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              />
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Variant</span>
              <select
                value={variant}
                onChange={(e) => setVariant(e.target.value as BadgeVariant | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">Default (soft)</option>
                {VARIANTS.map((v) => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Color</span>
              <select
                value={color}
                onChange={(e) => setColor(e.target.value as BadgeColor | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">Default (primary)</option>
                {COLORS.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Size</span>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value as BadgeSize | "")}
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
                onChange={(e) => setRadius(e.target.value as BadgeRadius | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">Default (full)</option>
                {RADII.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input type="checkbox" checked={dot} onChange={(e) => setDot(e.target.checked)} />
              dot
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
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Variants & Colors</h2>
        <Stack gap={4}>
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
                ["variant", "'soft' | 'solid' | 'outline' | 'subtle'", "'soft'"],
                ["color", "'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'", "'primary'"],
                ["size", "'sm' | 'md' | 'lg'", "'md'"],
                ["radius", "'none' | 'sm' | 'md' | 'lg' | 'full'", "'full'"],
                ["dot", "boolean", "false"],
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
