import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import {
  Box,
  Button,
  Flex,
  Heading,
  Stack,
  type BoxColor,
  type HeadingAlign,
  type HeadingLevel,
  type HeadingLineClamp,
  type HeadingSize,
  type HeadingWeight,
} from "@kreattix/react-ui";

const LEVELS: HeadingLevel[] = [1, 2, 3, 4, 5, 6];
const SIZES: HeadingSize[] = ["xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl"];
const WEIGHTS: HeadingWeight[] = ["thin", "regular", "medium", "semibold", "bold", "extrabold"];
const ALIGNS: HeadingAlign[] = ["left", "center", "right"];
const COLORS: BoxColor[] = ["text", "muted", "primary", "success", "warning", "danger", "info"];
const CLAMPS: HeadingLineClamp[] = [1, 2, 3];

function ExampleCode({ code }: { code: string }) {
  const [open, setOpen] = useState(false);
  return (
    <Box mt={3} radius="md" border overflow="hidden">
      <Flex justify="between" align="center" p={3} bg="surface">
        <Button variant="ghost" color="neutral" size="sm" onClick={() => setOpen(!open)}>
          {open ? "Hide Code" : "Show Code"}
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
      {open && (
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
  );
}

export function HeadingPage() {
  const [content, setContent] = useState("Enterprise React UI Kit");
  const [level, setLevel] = useState<HeadingLevel | "">("");
  const [size, setSize] = useState<HeadingSize | "">("");
  const [weight, setWeight] = useState<HeadingWeight | "">("");
  const [align, setAlign] = useState<HeadingAlign | "">("");
  const [color, setColor] = useState<BoxColor | "">("");
  const [lineClamp, setLineClamp] = useState<HeadingLineClamp | "">("");
  const [truncate, setTruncate] = useState(false);
  const [showCode, setShowCode] = useState(false);

  const propsList: string[] = [];
  if (level) propsList.push(`level={${level}}`);
  if (size) propsList.push(`size="${size}"`);
  if (weight) propsList.push(`weight="${weight}"`);
  if (align) propsList.push(`align="${align}"`);
  if (color) propsList.push(`color="${color}"`);
  if (lineClamp) propsList.push(`lineClamp={${lineClamp}}`);
  if (truncate) propsList.push("truncate");

  const propsStr = propsList.length ? ` ${propsList.join(" ")}` : "";
  const code = `import { Heading } from "@kreattix/react-ui";\n\n<Heading${propsStr}>\n  ${content}\n</Heading>`;

  return (
    <Stack gap={8}>
      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Playground</h2>
        <Box
          border
          radius="lg"
          overflow="hidden"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 300px",
            height: 460,
          }}
        >
          <Flex p={6} bg="surface" align="center" justify="center" overflow="auto" minW={0}>
            <Heading
              level={level || undefined}
              size={size || undefined}
              weight={weight || undefined}
              align={align || undefined}
              color={color || undefined}
              lineClamp={lineClamp || undefined}
              truncate={truncate}
              w="full"
            >
              {content}
            </Heading>
          </Flex>

          <Flex
            direction="column"
            gap={3}
            p={4}
            borderLeft
            overflowY="auto"
            style={{ fontSize: 13 }}
          >
            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Content</span>
              <input
                type="text"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                style={{
                  padding: "6px 8px",
                  borderRadius: "var(--kx-radius-md)",
                  border: "1px solid var(--kx-border)",
                  backgroundColor: "var(--kx-bg)",
                  color: "var(--kx-text)",
                }}
              />
            </label>

            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Level</span>
              <select
                value={level}
                onChange={(e) =>
                  setLevel(e.target.value ? (Number(e.target.value) as HeadingLevel) : "")
                }
                style={{
                  padding: "6px 8px",
                  borderRadius: "var(--kx-radius-md)",
                  border: "1px solid var(--kx-border)",
                  backgroundColor: "var(--kx-bg)",
                  color: "var(--kx-text)",
                }}
              >
                <option value="">None (default: h2)</option>
                {LEVELS.map((l) => (
                  <option key={l} value={l}>
                    h{l}
                  </option>
                ))}
              </select>
            </label>

            {(
              [
                ["Size", size, setSize, SIZES],
                ["Weight", weight, setWeight, WEIGHTS],
                ["Align", align, setAlign, ALIGNS],
                ["Color", color, setColor, COLORS],
              ] as const
            ).map(([labelText, val, setter, opts]) => (
              <label key={labelText} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span>{labelText}</span>
                <select
                  value={val}
                  onChange={(e) => (setter as (v: string) => void)(e.target.value)}
                  style={{
                    padding: "6px 8px",
                    borderRadius: "var(--kx-radius-md)",
                    border: "1px solid var(--kx-border)",
                    backgroundColor: "var(--kx-bg)",
                    color: "var(--kx-text)",
                  }}
                >
                  <option value="">None (default)</option>
                  {opts.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </label>
            ))}

            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Line Clamp</span>
              <select
                value={lineClamp}
                onChange={(e) =>
                  setLineClamp(e.target.value ? (Number(e.target.value) as HeadingLineClamp) : "")
                }
                style={{
                  padding: "6px 8px",
                  borderRadius: "var(--kx-radius-md)",
                  border: "1px solid var(--kx-border)",
                  backgroundColor: "var(--kx-bg)",
                  color: "var(--kx-text)",
                }}
              >
                <option value="">None (default)</option>
                {CLAMPS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                type="checkbox"
                checked={truncate}
                onChange={(e) => setTruncate(e.target.checked)}
              />
              truncate
            </label>
          </Flex>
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
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Levels</h2>
        <Stack gap={2}>
          {LEVELS.map((l) => (
            <Heading key={l} level={l}>
              Heading h{l}
            </Heading>
          ))}
        </Stack>
        <ExampleCode
          code={LEVELS.map((l) => `<Heading level={${l}}>Heading h${l}</Heading>`).join("\n")}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Sizes</h2>
        <Stack gap={2}>
          {SIZES.map((s) => (
            <Heading key={s} size={s}>
              size=&quot;{s}&quot;
            </Heading>
          ))}
        </Stack>
        <ExampleCode
          code={SIZES.map((s) => `<Heading size="${s}">size="${s}"</Heading>`).join("\n")}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Weights &amp; Colors</h2>
        <Stack gap={3}>
          <Flex gap={4} wrap="wrap" align="baseline">
            {WEIGHTS.map((w) => (
              <Heading key={w} level={4} weight={w}>
                {w}
              </Heading>
            ))}
          </Flex>
          <Flex gap={4} wrap="wrap" align="baseline">
            {COLORS.map((c) => (
              <Heading key={c} level={4} color={c}>
                {c}
              </Heading>
            ))}
          </Flex>
        </Stack>
        <ExampleCode
          code={`${WEIGHTS.map((w) => `<Heading level={4} weight="${w}">${w}</Heading>`).join("\n")}\n\n${COLORS.map((c) => `<Heading level={4} color="${c}">${c}</Heading>`).join("\n")}`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
          Truncate &amp; Line Clamp
        </h2>
        <Stack gap={3} maxW={300}>
          <Heading level={4} truncate>
            This is a very long heading that truncates with an ellipsis
          </Heading>
          <Heading level={4} lineClamp={2}>
            This heading wraps across two lines and clamps cleanly with an ellipsis at the end of
            line two
          </Heading>
        </Stack>
        <ExampleCode
          code={`<Heading truncate>Long heading...</Heading>\n<Heading lineClamp={2}>Two-line clamped heading...</Heading>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Props</h2>
        <Box mt={3} radius="md" border overflow="hidden">
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ backgroundColor: "var(--kx-surface)", textAlign: "left" }}>
                <th style={{ padding: "10px 12px", borderBottom: "1px solid var(--kx-border)" }}>
                  Prop
                </th>
                <th style={{ padding: "10px 12px", borderBottom: "1px solid var(--kx-border)" }}>
                  Type
                </th>
                <th style={{ padding: "10px 12px", borderBottom: "1px solid var(--kx-border)" }}>
                  Default
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                ["level", "1 | 2 | 3 | 4 | 5 | 6", "2"],
                [
                  "size",
                  "'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl'",
                  "Mapped from level",
                ],
                [
                  "weight",
                  "'thin' | 'regular' | 'medium' | 'semibold' | 'bold' | 'extrabold'",
                  "'bold'",
                ],
                ["align", "'left' | 'center' | 'right'", "—"],
                [
                  "color",
                  "'text' | 'muted' | 'primary' | 'success' | 'warning' | 'danger' | 'info'",
                  "—",
                ],
                ["truncate", "boolean", "false"],
                ["lineClamp", "1 | 2 | 3", "—"],
              ].map(([prop, type, def]) => (
                <tr key={prop}>
                  <td
                    style={{
                      padding: "10px 12px",
                      borderBottom: "1px solid var(--kx-border)",
                      fontFamily: "var(--kx-font-mono)",
                    }}
                  >
                    {prop}
                  </td>
                  <td
                    style={{
                      padding: "10px 12px",
                      borderBottom: "1px solid var(--kx-border)",
                      fontFamily: "var(--kx-font-mono)",
                      color: "var(--kx-text-muted)",
                    }}
                  >
                    {type}
                  </td>
                  <td
                    style={{
                      padding: "10px 12px",
                      borderBottom: "1px solid var(--kx-border)",
                      fontFamily: "var(--kx-font-mono)",
                    }}
                  >
                    {def}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
      </section>
    </Stack>
  );
}
