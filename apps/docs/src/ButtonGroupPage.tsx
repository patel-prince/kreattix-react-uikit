import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import {
  LuAlignCenter,
  LuAlignLeft,
  LuAlignRight,
  LuChevronDown,
  LuSave,
} from "react-icons/lu";
import {
  Box,
  Button,
  ButtonGroup,
  Flex,
  IconButton,
  Stack,
  type ButtonColor,
  type ButtonGroupGap,
  type ButtonGroupOrientation,
  type ButtonRadius,
  type ButtonShape,
  type ButtonSize,
  type ButtonVariant,
} from "@kreattix/react-ui";
import { ExampleCode } from "./components/ExampleCode";

const VARIANTS: ButtonVariant[] = ["solid", "outline", "ghost", "soft", "dashed", "link"];
const COLORS: ButtonColor[] = ["primary", "success", "warning", "danger", "info", "neutral", "inverse"];
const SIZES: ButtonSize[] = ["sm", "md", "lg"];
const RADII: ButtonRadius[] = ["none", "sm", "md", "lg", "full"];
const SHAPES: ButtonShape[] = ["default", "round"];
const GAPS: ButtonGroupGap[] = ["none", "xs", "sm", "md", "lg"];

const fieldStyle = {
  padding: "6px 8px",
  borderRadius: 6,
  border: "1px solid var(--kx-border)",
  background: "var(--kx-bg)",
};

export function ButtonGroupPage() {
  const [orientation, setOrientation] = useState<ButtonGroupOrientation>("horizontal");
  const [attached, setAttached] = useState(true);
  const [gap, setGap] = useState<ButtonGroupGap>("sm");
  const [fullWidth, setFullWidth] = useState(false);
  const [variant, setVariant] = useState<ButtonVariant | "">("outline");
  const [color, setColor] = useState<ButtonColor | "">("primary");
  const [size, setSize] = useState<ButtonSize | "">("md");
  const [radius, setRadius] = useState<ButtonRadius | "">("");
  const [shape, setShape] = useState<ButtonShape | "">("");
  const [disabled, setDisabled] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const propsList = [
    orientation !== "horizontal" ? `orientation="${orientation}"` : "",
    !attached ? `attached={false}` : "",
    !attached && gap !== "sm" ? `gap="${gap}"` : "",
    fullWidth ? `fullWidth` : "",
    variant ? `variant="${variant}"` : "",
    color ? `color="${color}"` : "",
    size && size !== "md" ? `size="${size}"` : "",
    radius ? `radius="${radius}"` : "",
    shape ? `shape="${shape}"` : "",
    disabled ? `disabled` : "",
  ].filter(Boolean);

  const codeSnippet = [
    `import { Button, ButtonGroup } from "@kreattix/react-ui";`,
    ``,
    propsList.length === 0
      ? `<ButtonGroup>\n  <Button>Left</Button>\n  <Button>Center</Button>\n  <Button>Right</Button>\n</ButtonGroup>`
      : `<ButtonGroup ${propsList.join(" ")}>\n  <Button>Left</Button>\n  <Button>Center</Button>\n  <Button>Right</Button>\n</ButtonGroup>`,
  ].join("\n");

  const copyCode = () => {
    navigator.clipboard?.writeText(codeSnippet);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1500);
  };

  return (
    <Stack gap={8}>
      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Playground</h2>
        <Box
          border
          radius="lg"
          overflow="hidden"
          style={{ display: "grid", gridTemplateColumns: "1fr 300px", minHeight: 460 }}
        >
          <Flex
            align="center"
            justify="center"
            p={8}
            bg="surface"
            style={{ overflow: "auto", minWidth: 0 }}
          >
            <Box style={{ width: 360, maxWidth: "100%" }}>
              <ButtonGroup
                orientation={orientation}
                attached={attached}
                gap={gap}
                fullWidth={fullWidth}
                variant={variant || undefined}
                color={color || undefined}
                size={size || undefined}
                radius={radius || undefined}
                shape={shape || undefined}
                disabled={disabled}
              >
                <Button>Left</Button>
                <Button>Center</Button>
                <Button>Right</Button>
              </ButtonGroup>
            </Box>
          </Flex>

          <Stack gap={3} p={4} borderLeft style={{ fontSize: 13, overflowY: "auto" }}>
            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Orientation</span>
              <select
                value={orientation}
                onChange={(e) => setOrientation(e.target.value as ButtonGroupOrientation)}
                style={fieldStyle}
              >
                <option value="horizontal">horizontal</option>
                <option value="vertical">vertical</option>
              </select>
            </label>

            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Variant</span>
              <select
                value={variant}
                onChange={(e) => setVariant(e.target.value as ButtonVariant | "")}
                style={fieldStyle}
              >
                <option value="">None (default)</option>
                {VARIANTS.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Color</span>
              <select
                value={color}
                onChange={(e) => setColor(e.target.value as ButtonColor | "")}
                style={fieldStyle}
              >
                <option value="">None (default)</option>
                {COLORS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Size</span>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value as ButtonSize | "")}
                style={fieldStyle}
              >
                <option value="">None (default)</option>
                {SIZES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Radius</span>
              <select
                value={radius}
                onChange={(e) => setRadius(e.target.value as ButtonRadius | "")}
                style={fieldStyle}
              >
                <option value="">None (default)</option>
                {RADII.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "grid", gap: 4 }}>
              <span style={{ fontWeight: 500 }}>Shape</span>
              <select
                value={shape}
                onChange={(e) => setShape(e.target.value as ButtonShape | "")}
                style={fieldStyle}
              >
                <option value="">None (default)</option>
                {SHAPES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                type="checkbox"
                checked={attached}
                onChange={(e) => setAttached(e.target.checked)}
              />
              Attached
            </label>

            {!attached && (
              <label style={{ display: "grid", gap: 4 }}>
                <span style={{ fontWeight: 500 }}>Gap</span>
                <select
                  value={gap}
                  onChange={(e) => setGap(e.target.value as ButtonGroupGap)}
                  style={fieldStyle}
                >
                  {GAPS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </label>
            )}

            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                type="checkbox"
                checked={fullWidth}
                onChange={(e) => setFullWidth(e.target.checked)}
              />
              Full Width
            </label>

            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                type="checkbox"
                checked={disabled}
                onChange={(e) => setDisabled(e.target.checked)}
              />
              Disabled
            </label>
          </Stack>
        </Box>

        <Box mt={3} radius="md" border overflow="hidden">
          <Flex justify="between" align="center" p={3} bg="surface">
            <Button
              size="sm"
              variant="ghost"
              color="neutral"
              onClick={() => setShowCode(!showCode)}
            >
              {showCode ? "Hide Code" : "Show Code"}
            </Button>
            <Button size="sm" variant="outline" color="neutral" onClick={copyCode}>
              {copiedCode ? "Copied!" : "Copy"}
            </Button>
          </Flex>
          {showCode && (
            <Highlight theme={themes.vsDark} code={codeSnippet} language="tsx">
              {({ style, tokens, getLineProps, getTokenProps }) => (
                <pre
                  style={{
                    ...style,
                    padding: 16,
                    fontFamily: "var(--kx-font-mono)",
                    fontSize: 13,
                    overflowX: "auto",
                    margin: 0,
                  }}
                >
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
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
          Connected, vertical, and detached
        </h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Attached groups share borders and keep rounded corners only on the outer ends. The
          corners use logical sides, so RTL keeps the correct shape. Set <code>attached=&#123;false&#125;</code>{" "}
          to add a gap. <code>block</code> is a shortcut for <code>fullWidth</code>.
        </p>
        <Flex
          gap={6}
          p={3}
          border
          radius="md"
          wrap="wrap"
          align="start"
          data-kx-buttongroup-connected=""
        >
          <ButtonGroup data-demo="horizontal" variant="outline" color="neutral">
            <Button>Left</Button>
            <Button>Center</Button>
            <Button>Right</Button>
          </ButtonGroup>
          <ButtonGroup
            data-demo="vertical"
            orientation="vertical"
            variant="outline"
            color="neutral"
          >
            <Button>Top</Button>
            <Button>Middle</Button>
            <Button>Bottom</Button>
          </ButtonGroup>
          <ButtonGroup data-demo="detached" attached={false} variant="outline" color="neutral">
            <Button>One</Button>
            <Button>Two</Button>
            <Button>Three</Button>
          </ButtonGroup>
          <Box style={{ width: "100%" }}>
            <ButtonGroup data-demo="fullwidth" block variant="outline" color="primary">
              <Button>Day</Button>
              <Button>Week</Button>
              <Button>Month</Button>
            </ButtonGroup>
          </Box>
        </Flex>
        <ExampleCode
          code={`<ButtonGroup variant="outline">\n  <Button>Left</Button>\n  <Button>Center</Button>\n  <Button>Right</Button>\n</ButtonGroup>\n<ButtonGroup orientation="vertical" variant="outline">\n  ...\n</ButtonGroup>\n<ButtonGroup attached={false} gap="lg">\n  ...\n</ButtonGroup>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Variants and colors</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Group props pass to child <code>Button</code> and <code>IconButton</code> elements.
          Explicit props on a child still win.
        </p>
        <Stack gap={3} p={3} border radius="md" data-kx-buttongroup-variants="">
          {[
            ["solid", "primary"],
            ["outline", "neutral"],
            ["ghost", "neutral"],
            ["soft", "info"],
            ["dashed", "success"],
            ["link", "primary"],
          ].map(([v, c]) => (
            <ButtonGroup
              key={v}
              data-demo={v}
              variant={v as ButtonVariant}
              color={c as ButtonColor}
            >
              <Button>One</Button>
              <Button>Two</Button>
              <Button>Three</Button>
            </ButtonGroup>
          ))}
        </Stack>
        <ExampleCode
          code={`<ButtonGroup variant="soft" color="info">\n  <Button>One</Button>\n  <Button>Two</Button>\n</ButtonGroup>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Sizes, shapes, and radius</h2>
        <Stack gap={4} p={3} border radius="md" data-kx-buttongroup-sizes="">
          <Flex gap={4} wrap="wrap" align="center">
            {SIZES.map((s) => (
              <ButtonGroup
                key={s}
                data-demo={`size-${s}`}
                size={s}
                variant="outline"
                color="primary"
              >
                <Button>One</Button>
                <Button>Two</Button>
              </ButtonGroup>
            ))}
          </Flex>
          <Flex gap={4} wrap="wrap" align="center">
            <ButtonGroup data-demo="shape-round" shape="round" variant="outline" color="primary">
              <Button>Round</Button>
              <Button>Group</Button>
            </ButtonGroup>
            <ButtonGroup data-demo="radius-full" radius="full" variant="solid" color="primary">
              <Button>Pill</Button>
              <Button>Group</Button>
            </ButtonGroup>
          </Flex>
        </Stack>
        <ExampleCode
          code={`<ButtonGroup size="lg" variant="outline" color="primary">\n  <Button>One</Button>\n  <Button>Two</Button>\n</ButtonGroup>\n<ButtonGroup shape="round" variant="outline">\n  ...\n</ButtonGroup>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Disabled group</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Set <code>disabled</code> on the group to disable every child button.
        </p>
        <Flex gap={4} p={3} border radius="md" wrap="wrap" data-kx-buttongroup-disabled="">
          <ButtonGroup data-demo="disabled" disabled variant="outline" color="primary">
            <Button>One</Button>
            <Button>Two</Button>
            <Button>Three</Button>
          </ButtonGroup>
        </Flex>
        <ExampleCode
          code={`<ButtonGroup disabled variant="outline" color="primary">\n  <Button>One</Button>\n  <Button>Two</Button>\n</ButtonGroup>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>With IconButtons</h2>
        <Flex gap={4} p={3} border radius="md" wrap="wrap" align="center" data-kx-buttongroup-icons="">
          <ButtonGroup data-demo="icons" variant="outline" color="neutral">
            <IconButton icon={<LuAlignLeft />} aria-label="Align Left" />
            <IconButton icon={<LuAlignCenter />} aria-label="Align Center" />
            <IconButton icon={<LuAlignRight />} aria-label="Align Right" />
          </ButtonGroup>
        </Flex>
        <ExampleCode
          code={`<ButtonGroup variant="outline" color="neutral">\n  <IconButton icon={<LuAlignLeft />} aria-label="Align Left" />\n  <IconButton icon={<LuAlignCenter />} aria-label="Align Center" />\n</ButtonGroup>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Split button</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          <code>ButtonGroup.Split</code> joins the main action to a trailing <code>trigger</code>{" "}
          with a 1px gap between them. The inner corners use half of the button radius at the
          connection point, like the Material split button.
        </p>
        <Flex
          gap={4}
          p={3}
          border
          radius="md"
          wrap="wrap"
          align="center"
          data-kx-buttongroup-split=""
        >
          <ButtonGroup.Split
            data-demo="split"
            variant="solid"
            color="primary"
            trigger={<IconButton icon={<LuChevronDown />} aria-label="More save options" />}
          >
            <Button icon={<LuSave />}>Save</Button>
          </ButtonGroup.Split>
          <ButtonGroup.Split
            data-demo="split-outline"
            variant="outline"
            color="neutral"
            trigger={<Button>More</Button>}
          >
            <Button>Publish</Button>
          </ButtonGroup.Split>
        </Flex>
        <ExampleCode
          code={`<ButtonGroup.Split\n  variant="solid"\n  color="primary"\n  trigger={<IconButton icon={<LuChevronDown />} aria-label="More save options" />}\n>\n  <Button icon={<LuSave />}>Save</Button>\n</ButtonGroup.Split>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>RTL</h2>
        <p style={{ marginTop: 0, marginBottom: 12, fontSize: 13, color: "var(--kx-text-muted)" }}>
          Attached borders and corners flip with the direction of the group.
        </p>
        <Flex gap={4} p={3} border radius="md" wrap="wrap" data-kx-buttongroup-rtl="">
          <ButtonGroup data-demo="rtl" dir="rtl" variant="outline" color="neutral">
            <Button>One</Button>
            <Button>Two</Button>
            <Button>Three</Button>
          </ButtonGroup>
        </Flex>
        <ExampleCode
          code={`<ButtonGroup dir="rtl" variant="outline" color="neutral">\n  <Button>One</Button>\n  <Button>Two</Button>\n</ButtonGroup>`}
        />
      </section>

      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Props</h2>
        <Box border radius="lg" overflow="hidden">
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr
                style={{
                  background: "var(--kx-surface)",
                  borderBottom: "1px solid var(--kx-border)",
                  textAlign: "left",
                }}
              >
                <th style={{ padding: "10px 14px" }}>Prop</th>
                <th style={{ padding: "10px 14px" }}>Type</th>
                <th style={{ padding: "10px 14px" }}>Default</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["orientation", "'horizontal' | 'vertical'", "'horizontal'"],
                ["attached", "boolean", "true"],
                ["gap", "'none' | 'xs' | 'sm' | 'md' | 'lg'", "'sm'"],
                ["fullWidth", "boolean", "false"],
                ["block", "boolean (shortcut for fullWidth)", "false"],
                [
                  "variant",
                  "'solid' | 'outline' | 'ghost' | 'soft' | 'dashed' | 'link'",
                  "—",
                ],
                [
                  "color",
                  "'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'inverse'",
                  "—",
                ],
                ["size", "'sm' | 'md' | 'lg'", "—"],
                ["radius", "'none' | 'sm' | 'md' | 'lg' | 'full'", "—"],
                ["shape", "'default' | 'round' | 'circle'", "—"],
                ["disabled", "boolean", "false"],
                ["classNames", "{ root }", "—"],
                ["styles", "{ root }", "—"],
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
          The root has <code>role="group"</code>, <code>data-kx-buttongroup</code>,{" "}
          <code>data-orientation</code> and, when attached, <code>data-attached</code>. Add{" "}
          <code>aria-label</code> to name the group for screen readers. The group accepts HTML
          props and a ref. <code>ButtonGroup.Split</code> takes all group props except{" "}
          <code>attached</code> and <code>gap</code>, plus <code>trigger</code> and the main action
          buttons as <code>children</code>. Split uses a 1px gap and rounds the inner corners to
          half of the button radius. <code>ThemeProvider</code> can set{" "}
          <code>components.ButtonGroup.defaultProps</code>.
        </p>
      </section>
    </Stack>
  );
}
