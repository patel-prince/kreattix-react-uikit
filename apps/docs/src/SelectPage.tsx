import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import {
  Box,
  Button,
  Flex,
  Select,
  Stack,
  type SelectOption,
  type SelectRadius,
  type SelectSize,
  type SelectVariant,
} from "@kreattix/react-ui";

const OPTIONS: SelectOption[] = [
  { value: "react", label: "React" },
  { value: "vue", label: "Vue" },
  { value: "svelte", label: "Svelte" },
  { value: "solid", label: "Solid" },
  { value: "angular", label: "Angular", disabled: true },
];

const VARIANTS: SelectVariant[] = ["outline", "filled", "ghost"];
const SIZES: SelectSize[] = ["sm", "md", "lg"];
const RADII: SelectRadius[] = ["none", "sm", "md", "lg"];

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

export function SelectPage() {
  const [value, setValue] = useState<string>("");
  const [placeholder, setPlaceholder] = useState("Select framework...");
  const [variant, setVariant] = useState<SelectVariant | "">("");
  const [size, setSize] = useState<SelectSize | "">("");
  const [radius, setRadius] = useState<SelectRadius | "">("");
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [fullWidth, setFullWidth] = useState(false);
  const [showCode, setShowCode] = useState(false);

  const propsList: string[] = ["options={options}"];
  if (placeholder !== "Select...") propsList.push(`placeholder="${placeholder}"`);
  if (variant) propsList.push(`variant="${variant}"`);
  if (size) propsList.push(`size="${size}"`);
  if (radius) propsList.push(`radius="${radius}"`);
  if (error) propsList.push("error");
  if (success) propsList.push("success");
  if (disabled) propsList.push("disabled");
  if (fullWidth) propsList.push("fullWidth");

  const code = `import { Select } from "@kreattix/react-ui";\n\n<Select ${propsList.join(" ")} />`;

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
            <Select
              options={OPTIONS}
              value={value || undefined}
              onValueChange={setValue}
              placeholder={placeholder}
              variant={variant || undefined}
              size={size || undefined}
              radius={radius || undefined}
              error={error}
              success={success}
              disabled={disabled}
              fullWidth={fullWidth}
              aria-label="Framework"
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
        <Flex gap={3} wrap="wrap" align="center">
          {VARIANTS.map((v) => (
            <Select key={v} options={OPTIONS} variant={v} placeholder={`variant="${v}"`} />
          ))}
        </Flex>
        <ExampleCode
          code={VARIANTS.map((v) => `<Select options={options} variant="${v}" />`).join("\n")}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Sizes &amp; States</h2>
        <Stack gap={3}>
          <Flex gap={3} wrap="wrap" align="center">
            {SIZES.map((s) => (
              <Select key={s} options={OPTIONS} size={s} placeholder={`size="${s}"`} />
            ))}
          </Flex>
          <Flex gap={3} wrap="wrap" align="center">
            <Select options={OPTIONS} error placeholder="error" />
            <Select options={OPTIONS} success placeholder="success" />
            <Select options={OPTIONS} disabled placeholder="disabled" />
          </Flex>
          <Select options={OPTIONS} fullWidth placeholder="fullWidth" />
        </Stack>
        <ExampleCode
          code={`<Select options={options} size="sm" />\n<Select options={options} size="md" />\n<Select options={options} size="lg" />\n<Select options={options} error />\n<Select options={options} success />\n<Select options={options} disabled />\n<Select options={options} fullWidth />`}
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
                ["options", "SelectOption[]", "— (required)"],
                ["value / defaultValue", "string", "—"],
                ["onValueChange", "(value: string) => void", "—"],
                ["placeholder", "string", "'Select...'"],
                ["variant", "'outline' | 'filled' | 'ghost'", "'outline'"],
                ["size", "'sm' | 'md' | 'lg'", "'md'"],
                ["radius", "'none' | 'sm' | 'md' | 'lg'", "'md'"],
                ["error / success / disabled", "boolean", "false"],
                ["fullWidth", "boolean", "false"],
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
