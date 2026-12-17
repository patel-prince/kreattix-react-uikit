import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import {
  Box,
  Button,
  Card,
  Flex,
  Heading,
  Stack,
  Text,
  type BoxRadius,
  type CardElevation,
  type CardPadding,
  type CardVariant,
} from "@kreattix/react-ui";

const VARIANTS: CardVariant[] = ["outlined", "filled", "ghost"];
const ELEVATIONS: CardElevation[] = ["none", "sm", "md", "lg"];
const PADDINGS: CardPadding[] = ["none", "sm", "md", "lg"];
const RADII: BoxRadius[] = ["none", "sm", "md", "lg", "xl", "2xl"];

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

export function CardPage() {
  const [variant, setVariant] = useState<CardVariant | "">("");
  const [elevation, setElevation] = useState<CardElevation | "">("");
  const [padding, setPadding] = useState<CardPadding | "">("");
  const [radius, setRadius] = useState<BoxRadius | "">("");
  const [hoverable, setHoverable] = useState(false);
  const [divided, setDivided] = useState(true);
  const [fullWidth, setFullWidth] = useState(false);
  const [bordered, setBordered] = useState<boolean | undefined>(undefined);
  const [showCode, setShowCode] = useState(false);

  const propsList: string[] = [];
  if (variant) propsList.push(`variant="${variant}"`);
  if (elevation) propsList.push(`elevation="${elevation}"`);
  if (padding) propsList.push(`padding="${padding}"`);
  if (radius) propsList.push(`radius="${radius}"`);
  if (hoverable) propsList.push("hoverable");
  if (!divided) propsList.push("divided={false}");
  if (fullWidth) propsList.push("fullWidth");
  if (bordered === true) propsList.push("bordered");
  if (bordered === false) propsList.push("bordered={false}");

  const propsStr = propsList.length ? ` ${propsList.join(" ")}` : "";
  const code = `import { Button, Card, Heading, Text } from "@kreattix/react-ui";

<Card${propsStr}>
  <Card.Header>
    <Heading level={4}>Card Title</Heading>
  </Card.Header>
  <Card.Body>
    <Text color="muted">Card body content goes here.</Text>
  </Card.Body>
  <Card.Footer>
    <Button size="sm">Action</Button>
  </Card.Footer>
</Card>`;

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
            <Card
              variant={variant || undefined}
              elevation={elevation || undefined}
              padding={padding || undefined}
              radius={radius || undefined}
              hoverable={hoverable}
              divided={divided}
              fullWidth={fullWidth}
              bordered={bordered}
              w={fullWidth ? undefined : 300}
            >
              <Card.Header>
                <Heading level={4}>Card Title</Heading>
              </Card.Header>
              <Card.Body>
                <Text size="sm" color="muted">
                  Card body content goes here. Built on Box with Header, Body, and Footer slots.
                </Text>
              </Card.Body>
              <Card.Footer>
                <Flex justify="end" gap={2}>
                  <Button size="sm" variant="ghost" color="neutral">
                    Cancel
                  </Button>
                  <Button size="sm">Save</Button>
                </Flex>
              </Card.Footer>
            </Card>
          </Flex>

          <Flex
            direction="column"
            gap={3}
            p={4}
            borderLeft
            overflowY="auto"
            style={{ fontSize: 13 }}
          >
            {(
              [
                ["Variant", variant, setVariant, VARIANTS],
                ["Elevation", elevation, setElevation, ELEVATIONS],
                ["Padding", padding, setPadding, PADDINGS],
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
              <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <input
                  type="checkbox"
                  checked={hoverable}
                  onChange={(e) => setHoverable(e.target.checked)}
                />
                hoverable
              </label>
              <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <input
                  type="checkbox"
                  checked={divided}
                  onChange={(e) => setDivided(e.target.checked)}
                />
                divided
              </label>
              <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <input
                  type="checkbox"
                  checked={fullWidth}
                  onChange={(e) => setFullWidth(e.target.checked)}
                />
                fullWidth
              </label>
              <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <input
                  type="checkbox"
                  checked={bordered ?? (variant !== "filled" && variant !== "ghost")}
                  onChange={(e) => setBordered(e.target.checked)}
                />
                bordered
              </label>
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
        <Flex gap={4} wrap="wrap">
          {VARIANTS.map((v) => (
            <Card key={v} variant={v} w={200}>
              <Card.Body>
                <Heading level={5}>{v}</Heading>
                <Text size="sm" color="muted" mt={1}>
                  variant=&quot;{v}&quot;
                </Text>
              </Card.Body>
            </Card>
          ))}
        </Flex>
        <ExampleCode
          code={VARIANTS.map((v) => `<Card variant="${v}"><Card.Body>${v}</Card.Body></Card>`).join(
            "\n",
          )}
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
                ["variant", "'outlined' | 'filled' | 'ghost'", "'outlined'"],
                ["elevation", "'none' | 'sm' | 'md' | 'lg'", "'none'"],
                ["padding", "'none' | 'sm' | 'md' | 'lg'", "'md'"],
                ["radius", "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | 'full'", "'lg'"],
                ["hoverable", "boolean", "false"],
                ["divided", "boolean", "true"],
                ["fullWidth", "boolean", "false"],
                ["bordered", "boolean", "—"],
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
