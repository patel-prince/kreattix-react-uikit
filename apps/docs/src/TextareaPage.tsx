import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import {
  Box,
  Button,
  Flex,
  Stack,
  Textarea,
  type TextareaRadius,
  type TextareaResize,
  type TextareaSize,
  type TextareaVariant,
} from "@kreattix/react-ui";

const VARIANTS: TextareaVariant[] = ["outline", "filled", "ghost"];
const SIZES: TextareaSize[] = ["sm", "md", "lg"];
const RADII: TextareaRadius[] = ["none", "sm", "md", "lg"];
const RESIZES: TextareaResize[] = ["none", "vertical", "horizontal", "both"];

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

export function TextareaPage() {
  const [placeholder, setPlaceholder] = useState("Enter description...");
  const [variant, setVariant] = useState<TextareaVariant | "">("");
  const [size, setSize] = useState<TextareaSize | "">("");
  const [radius, setRadius] = useState<TextareaRadius | "">("");
  const [resize, setResize] = useState<TextareaResize | "">("");
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [fullWidth, setFullWidth] = useState(false);
  const [showCode, setShowCode] = useState(false);

  const propsList: string[] = [];
  if (placeholder) propsList.push(`placeholder="${placeholder}"`);
  if (variant) propsList.push(`variant="${variant}"`);
  if (size) propsList.push(`size="${size}"`);
  if (radius) propsList.push(`radius="${radius}"`);
  if (resize) propsList.push(`resize="${resize}"`);
  if (error) propsList.push("error");
  if (success) propsList.push("success");
  if (disabled) propsList.push("disabled");
  if (fullWidth) propsList.push("fullWidth");

  const propsStr = propsList.length ? ` ${propsList.join(" ")}` : "";
  const code = `import { Textarea } from "@kreattix/react-ui";\n\n<Textarea${propsStr} />`;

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
            <Textarea
              placeholder={placeholder}
              variant={variant || undefined}
              size={size || undefined}
              radius={radius || undefined}
              resize={resize || undefined}
              error={error}
              success={success}
              disabled={disabled}
              fullWidth={fullWidth}
            />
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
              <span>Placeholder</span>
              <input
                type="text"
                value={placeholder}
                onChange={(e) => setPlaceholder(e.target.value)}
                style={{
                  padding: "6px 8px",
                  borderRadius: "var(--kx-radius-md)",
                  border: "1px solid var(--kx-border)",
                  backgroundColor: "var(--kx-bg)",
                  color: "var(--kx-text)",
                }}
              />
            </label>

            {(
              [
                ["Variant", variant, setVariant, VARIANTS],
                ["Size", size, setSize, SIZES],
                ["Radius", radius, setRadius, RADII],
                ["Resize", resize, setResize, RESIZES],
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

            <Flex gap={3} wrap="wrap">
              {(
                [
                  ["error", error, setError],
                  ["success", success, setSuccess],
                  ["disabled", disabled, setDisabled],
                  ["fullWidth", fullWidth, setFullWidth],
                ] as const
              ).map(([labelText, checked, setter]) => (
                <label key={labelText} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => setter(e.target.checked)}
                  />
                  {labelText}
                </label>
              ))}
            </Flex>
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
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Variants</h2>
        <Flex gap={3} wrap="wrap">
          {VARIANTS.map((v) => (
            <Textarea key={v} variant={v} placeholder={`variant="${v}"`} />
          ))}
        </Flex>
        <ExampleCode
          code={VARIANTS.map((v) => `<Textarea variant="${v}" placeholder="${v}" />`).join("\n")}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Sizes &amp; States</h2>
        <Stack gap={3}>
          <Flex gap={3} wrap="wrap" align="start">
            {SIZES.map((s) => (
              <Textarea key={s} size={s} placeholder={`size="${s}"`} />
            ))}
          </Flex>
          <Flex gap={3} wrap="wrap">
            <Textarea error placeholder="error" />
            <Textarea success placeholder="success" />
            <Textarea disabled placeholder="disabled" />
          </Flex>
          <Textarea fullWidth placeholder="fullWidth" />
        </Stack>
        <ExampleCode
          code={`<Textarea size="sm" />\n<Textarea size="md" />\n<Textarea size="lg" />\n<Textarea error placeholder="error" />\n<Textarea success placeholder="success" />\n<Textarea disabled placeholder="disabled" />\n<Textarea fullWidth placeholder="fullWidth" />`}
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
                ["variant", "'outline' | 'filled' | 'ghost'", "'outline'"],
                ["size", "'sm' | 'md' | 'lg'", "'md'"],
                ["radius", "'none' | 'sm' | 'md' | 'lg'", "'md'"],
                ["resize", "'none' | 'vertical' | 'horizontal' | 'both'", "'vertical'"],
                ["error / success", "boolean", "false"],
                ["fullWidth", "boolean", "false"],
                ["rows", "number", "3"],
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
