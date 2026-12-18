import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import {
  Box,
  Button,
  Flex,
  Progress,
  Stack,
  type ProgressColor,
  type ProgressRadius,
  type ProgressSize,
} from "@kreattix/react-ui";
import { ExampleCode } from "./components/ExampleCode";

const COLORS: ProgressColor[] = ["primary", "success", "warning", "danger", "info", "neutral"];
const SIZES: ProgressSize[] = ["sm", "md", "lg"];
const RADII: ProgressRadius[] = ["none", "sm", "md", "lg", "full"];

export function ProgressPage() {
  const [value, setValue] = useState(65);
  const [indeterminate, setIndeterminate] = useState(false);
  const [color, setColor] = useState<ProgressColor | "">("");
  const [size, setSize] = useState<ProgressSize | "">("");
  const [radius, setRadius] = useState<ProgressRadius | "">("");
  const [showValue, setShowValue] = useState(true);
  const [striped, setStriped] = useState(false);
  const [animated, setAnimated] = useState(false);
  const [softTrack, setSoftTrack] = useState(false);
  const [showCode, setShowCode] = useState(false);

  const propsList: string[] = [indeterminate ? "value={null}" : `value={${value}}`, 'label="Uploading..."'];
  if (color) propsList.push(`color="${color}"`);
  if (size) propsList.push(`size="${size}"`);
  if (radius) propsList.push(`radius="${radius}"`);
  if (showValue && !indeterminate) propsList.push("showValue");
  if (striped) propsList.push("striped");
  if (animated) propsList.push("animated");
  if (softTrack) propsList.push("softTrack");

  const code = `import { Progress } from "@kreattix/react-ui";\n\n<Progress ${propsList.join(" ")} />`;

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
            <Box w="full" style={{ maxWidth: 420 }}>
              <Progress
                value={indeterminate ? null : value}
                label="Uploading..."
                color={color || undefined}
                size={size || undefined}
                radius={radius || undefined}
                showValue={showValue}
                striped={striped}
                animated={animated}
                softTrack={softTrack}
              />
            </Box>
          </Flex>
          <Stack gap={3} p={4} borderLeft style={{ fontSize: 13 }}>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Value ({value}%)</span>
              <input
                type="range"
                min={0}
                max={100}
                value={value}
                disabled={indeterminate}
                onChange={(e) => setValue(Number(e.target.value))}
              />
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Color</span>
              <select
                value={color}
                onChange={(e) => setColor(e.target.value as ProgressColor | "")}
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
                onChange={(e) => setSize(e.target.value as ProgressSize | "")}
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
                onChange={(e) => setRadius(e.target.value as ProgressRadius | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">Default (full)</option>
                {RADII.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input type="checkbox" checked={showValue} onChange={(e) => setShowValue(e.target.checked)} />
              showValue
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input type="checkbox" checked={striped} onChange={(e) => setStriped(e.target.checked)} />
              striped
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input type="checkbox" checked={animated} onChange={(e) => setAnimated(e.target.checked)} />
              animated
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input type="checkbox" checked={softTrack} onChange={(e) => setSoftTrack(e.target.checked)} />
              softTrack
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input type="checkbox" checked={indeterminate} onChange={(e) => setIndeterminate(e.target.checked)} />
              indeterminate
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
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Colors & Striped</h2>
        <Stack gap={4}>
          {COLORS.map((c, idx) => (
            <Progress key={c} value={30 + idx * 12} color={c} label={c} showValue />
          ))}
          <Progress value={75} color="success" striped animated label="Striped Animated" showValue />
          <Progress value={60} color="primary" softTrack label="Soft Track" showValue />
          <Progress
            value={45}
            max={100}
            color="info"
            label="Custom Value"
            renderValue={(val, max) => `${val} / ${max} MB`}
          />
          <Progress value={null} color="warning" label="Indeterminate" />
        </Stack>
        <ExampleCode
          code={`<Progress value={75} color="success" striped animated label="Striped Animated" showValue />\n<Progress value={60} color="primary" softTrack label="Soft Track" showValue />\n<Progress value={45} max={100} label="Custom Value" renderValue={(v, m) => \`\${v} / \${m} MB\`} />\n<Progress value={null} color="warning" label="Indeterminate" />`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Sizes</h2>
        <Stack gap={4}>
          {SIZES.map((s) => (
            <Progress key={s} value={65} size={s} label={`size="${s}"`} showValue />
          ))}
        </Stack>
        <ExampleCode
          code={`<Progress value={65} size="sm" label="Small" showValue />\n<Progress value={65} size="md" label="Medium" showValue />\n<Progress value={65} size="lg" label="Large" showValue />`}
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
                ["value", "number | null", "0"],
                ["max", "number", "100"],
                ["color", "'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'", "—"],
                ["size", "'sm' | 'md' | 'lg'", "'md'"],
                ["radius", "'none' | 'sm' | 'md' | 'lg' | 'full'", "'full'"],
                ["label", "ReactNode", "—"],
                ["showValue", "boolean", "false"],
                ["renderValue", "(value: number | null, max: number) => ReactNode", "—"],
                ["striped", "boolean", "false"],
                ["animated", "boolean", "false"],
                ["softTrack", "boolean", "false"],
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
