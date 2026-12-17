import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import { LuSearch, LuMail } from "react-icons/lu";
import {
  Box,
  Button,
  Flex,
  Input,
  Stack,
  type InputRadius,
  type InputSize,
  type InputVariant,
} from "@kreattix/react-ui";

const VARIANTS: InputVariant[] = ["outline", "filled", "ghost"];
const SIZES: InputSize[] = ["sm", "md", "lg"];
const RADII: InputRadius[] = ["none", "sm", "md", "lg", "full"];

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

export function InputPage() {
  const [value, setValue] = useState("");
  const [placeholder, setPlaceholder] = useState("Enter text...");
  const [variant, setVariant] = useState<InputVariant | "">("");
  const [size, setSize] = useState<InputSize | "">("");
  const [radius, setRadius] = useState<InputRadius | "">("");
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [fullWidth, setFullWidth] = useState(false);
  const [clearable, setClearable] = useState(true);
  const [withStartIcon, setWithStartIcon] = useState(true);
  const [withEndIcon, setWithEndIcon] = useState(false);
  const [showCode, setShowCode] = useState(false);

  const propsList: string[] = [];
  if (placeholder) propsList.push(`placeholder="${placeholder}"`);
  if (variant) propsList.push(`variant="${variant}"`);
  if (size) propsList.push(`size="${size}"`);
  if (radius) propsList.push(`radius="${radius}"`);
  if (error) propsList.push("error");
  if (success) propsList.push("success");
  if (disabled) propsList.push("disabled");
  if (fullWidth) propsList.push("fullWidth");
  if (clearable) propsList.push("clearable");
  if (withStartIcon) propsList.push("startIcon={<LuSearch />}");
  if (withEndIcon) propsList.push("endIcon={<LuMail />}");

  const propsStr = propsList.length ? ` ${propsList.join(" ")}` : "";
  const code = `import { Input } from "@kreattix/react-ui";\n\n<Input${propsStr} />`;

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
            <Input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onClear={() => setValue("")}
              placeholder={placeholder}
              variant={variant || undefined}
              size={size || undefined}
              radius={radius || undefined}
              error={error}
              success={success}
              disabled={disabled}
              fullWidth={fullWidth}
              clearable={clearable}
              startIcon={withStartIcon ? <LuSearch /> : undefined}
              endIcon={withEndIcon ? <LuMail /> : undefined}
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
                  ["clearable", clearable, setClearable],
                  ["startIcon", withStartIcon, setWithStartIcon],
                  ["endIcon", withEndIcon, setWithEndIcon],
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
            <Input key={v} variant={v} placeholder={`variant="${v}"`} />
          ))}
        </Flex>
        <ExampleCode
          code={`<Input variant="outline" placeholder="outline" />\n<Input variant="filled" placeholder="filled" />\n<Input variant="ghost" placeholder="ghost" />`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Sizes</h2>
        <Flex gap={3} wrap="wrap" align="center">
          {SIZES.map((s) => (
            <Input key={s} size={s} placeholder={`size="${s}"`} />
          ))}
        </Flex>
        <ExampleCode
          code={`<Input size="sm" placeholder="sm" />\n<Input size="md" placeholder="md" />\n<Input size="lg" placeholder="lg" />`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Radius</h2>
        <Flex gap={3} wrap="wrap" align="center">
          {RADII.map((r) => (
            <Input key={r} radius={r} placeholder={`radius="${r}"`} />
          ))}
        </Flex>
        <ExampleCode
          code={`<Input radius="none" />\n<Input radius="sm" />\n<Input radius="md" />\n<Input radius="lg" />\n<Input radius="full" />`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>States &amp; Icons</h2>
        <Stack gap={3}>
          <Flex gap={3} wrap="wrap" align="center">
            <Input error placeholder="error" />
            <Input success placeholder="success" />
            <Input disabled placeholder="disabled" />
            <Input startIcon={<LuSearch />} placeholder="startIcon" />
            <Input endIcon={<LuMail />} placeholder="endIcon" />
            <Input
              clearable
              value={value || "Clear me"}
              onChange={(e) => setValue(e.target.value)}
              onClear={() => setValue("")}
            />
          </Flex>
          <Input fullWidth placeholder="fullWidth" />
        </Stack>
        <ExampleCode
          code={`<Input error placeholder="error" />\n<Input success placeholder="success" />\n<Input disabled placeholder="disabled" />\n<Input startIcon={<LuSearch />} placeholder="startIcon" />\n<Input endIcon={<LuMail />} placeholder="endIcon" />\n<Input clearable value={value} onChange={(e) => setValue(e.target.value)} onClear={() => setValue("")} />\n<Input fullWidth placeholder="fullWidth" />`}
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
                ["radius", "'none' | 'sm' | 'md' | 'lg' | 'full'", "'md'"],
                ["error / success", "boolean", "false"],
                ["fullWidth", "boolean", "false"],
                ["startIcon / endIcon", "ReactNode", "—"],
                ["clearable", "boolean", "false"],
                ["onClear", "() => void", "—"],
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
