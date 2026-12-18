import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import {
  Box,
  Button,
  Flex,
  Stack,
  Tooltip,
  type TooltipAlign,
  type TooltipColor,
  type TooltipRadius,
  type TooltipSide,
} from "@kreattix/react-ui";
import { ExampleCode } from "./components/ExampleCode";

const SIDES: TooltipSide[] = ["top", "right", "bottom", "left"];
const ALIGNS: TooltipAlign[] = ["start", "center", "end"];
const COLORS: TooltipColor[] = ["dark", "light"];
const RADII: TooltipRadius[] = ["none", "sm", "md", "lg", "full"];

export function TooltipPage() {
  const [content, setContent] = useState("Helpful tooltip text");
  const [side, setSide] = useState<TooltipSide | "">("");
  const [align, setAlign] = useState<TooltipAlign | "">("");
  const [color, setColor] = useState<TooltipColor | "">("");
  const [radius, setRadius] = useState<TooltipRadius | "">("");
  const [arrow, setArrow] = useState(true);
  const [disabled, setDisabled] = useState(false);
  const [showCode, setShowCode] = useState(false);

  const propsList: string[] = [`content="${content}"`];
  if (side) propsList.push(`side="${side}"`);
  if (align) propsList.push(`align="${align}"`);
  if (color) propsList.push(`color="${color}"`);
  if (radius) propsList.push(`radius="${radius}"`);
  if (!arrow) propsList.push("arrow={false}");
  if (disabled) propsList.push("disabled");

  const code = `import { Button, Tooltip } from "@kreattix/react-ui";\n\n<Tooltip ${propsList.join(" ")}>\n  <Button>Hover me</Button>\n</Tooltip>`;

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
            <Tooltip
              content={content}
              side={side || undefined}
              align={align || undefined}
              color={color || undefined}
              radius={radius || undefined}
              arrow={arrow}
              disabled={disabled}
            >
              <Button>Hover or focus me</Button>
            </Tooltip>
          </Flex>
          <Stack gap={3} p={4} borderLeft style={{ fontSize: 13 }}>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Content</span>
              <input
                value={content}
                onChange={(e) => setContent(e.target.value)}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              />
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Side</span>
              <select
                value={side}
                onChange={(e) => setSide(e.target.value as TooltipSide | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">Default (top)</option>
                {SIDES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Align</span>
              <select
                value={align}
                onChange={(e) => setAlign(e.target.value as TooltipAlign | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">Default (center)</option>
                {ALIGNS.map((a) => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Color</span>
              <select
                value={color}
                onChange={(e) => setColor(e.target.value as TooltipColor | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">Default (dark)</option>
                {COLORS.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </label>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Radius</span>
              <select
                value={radius}
                onChange={(e) => setRadius(e.target.value as TooltipRadius | "")}
                style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid var(--kx-border)" }}
              >
                <option value="">Default (md)</option>
                {RADII.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input type="checkbox" checked={arrow} onChange={(e) => setArrow(e.target.checked)} />
              arrow
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input type="checkbox" checked={disabled} onChange={(e) => setDisabled(e.target.checked)} />
              disabled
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
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Placements</h2>
        <Flex gap={3} wrap="wrap">
          {SIDES.map((s) => (
            <Tooltip key={s} content={`Tooltip on ${s}`} side={s}>
              <Button variant="outline">{s}</Button>
            </Tooltip>
          ))}
        </Flex>
        <ExampleCode
          code={`<Tooltip content="Top" side="top"><Button>top</Button></Tooltip>\n<Tooltip content="Right" side="right"><Button>right</Button></Tooltip>\n<Tooltip content="Bottom" side="bottom"><Button>bottom</Button></Tooltip>\n<Tooltip content="Left" side="left"><Button>left</Button></Tooltip>`}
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
                ["content", "ReactNode", "—"],
                ["children", "ReactElement", "—"],
                ["side", "'top' | 'bottom' | 'left' | 'right'", "'top'"],
                ["align", "'start' | 'center' | 'end'", "'center'"],
                ["sideOffset", "number", "6"],
                ["delay", "number", "200"],
                ["arrow", "boolean", "true"],
                ["disabled", "boolean", "false"],
                ["radius", "'none' | 'sm' | 'md' | 'lg' | 'full'", "'md'"],
                ["color", "'dark' | 'light'", "'dark'"],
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
