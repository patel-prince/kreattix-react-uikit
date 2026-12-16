import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import { LuAlignCenter, LuAlignLeft, LuAlignRight } from "react-icons/lu";
import {
  Button,
  ButtonGroup,
  IconButton,
  type ButtonColor,
  type ButtonGroupGap,
  type ButtonGroupOrientation,
  type ButtonRadius,
  type ButtonSize,
  type ButtonVariant,
} from "@kreattix/react-ui";

const VARIANTS: ButtonVariant[] = ["solid", "outline", "ghost"];
const COLORS: ButtonColor[] = ["primary", "success", "warning", "danger", "info", "neutral"];
const SIZES: ButtonSize[] = ["sm", "md", "lg"];
const RADII: ButtonRadius[] = ["none", "sm", "md", "lg", "full"];
const GAPS: ButtonGroupGap[] = ["none", "xs", "sm", "md", "lg"];

export function ButtonGroupPage() {
  const [orientation, setOrientation] = useState<ButtonGroupOrientation>("horizontal");
  const [attached, setAttached] = useState(true);
  const [gap, setGap] = useState<ButtonGroupGap>("sm");
  const [fullWidth, setFullWidth] = useState(false);
  const [variant, setVariant] = useState<ButtonVariant | "">("outline");
  const [color, setColor] = useState<ButtonColor | "">("");
  const [size, setSize] = useState<ButtonSize | "">("");
  const [radius, setRadius] = useState<ButtonRadius | "">("");
  const [showCode, setShowCode] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const propsList = [
    orientation !== "horizontal" ? `orientation="${orientation}"` : "",
    !attached ? `attached={false}` : "",
    !attached && gap !== "sm" ? `gap="${gap}"` : "",
    fullWidth ? `fullWidth` : "",
    variant ? `variant="${variant}"` : "",
    color ? `color="${color}"` : "",
    size ? `size="${size}"` : "",
    radius ? `radius="${radius}"` : "",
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
    <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
      {/* Playground */}
      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Playground</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 300px",
            gap: 20,
            border: "1px solid var(--kx-border)",
            borderRadius: "var(--kx-radius-lg)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 40,
              backgroundColor: "var(--kx-surface)",
            }}
          >
            <ButtonGroup
              orientation={orientation}
              attached={attached}
              gap={gap}
              fullWidth={fullWidth}
              variant={variant || undefined}
              color={color || undefined}
              size={size || undefined}
              radius={radius || undefined}
            >
              <Button>Left</Button>
              <Button>Center</Button>
              <Button>Right</Button>
            </ButtonGroup>
          </div>

          <div
            style={{
              padding: 18,
              borderLeft: "1px solid var(--kx-border)",
              display: "flex",
              flexDirection: "column",
              gap: 12,
              fontSize: 13,
            }}
          >
            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Orientation</span>
              <select
                value={orientation}
                onChange={(e) => setOrientation(e.target.value as ButtonGroupOrientation)}
                style={{
                  padding: "6px 8px",
                  borderRadius: 6,
                  border: "1px solid var(--kx-border)",
                  background: "var(--kx-bg)",
                }}
              >
                <option value="horizontal">horizontal</option>
                <option value="vertical">vertical</option>
              </select>
            </label>

            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Variant</span>
              <select
                value={variant}
                onChange={(e) => setVariant(e.target.value as ButtonVariant | "")}
                style={{
                  padding: "6px 8px",
                  borderRadius: 6,
                  border: "1px solid var(--kx-border)",
                  background: "var(--kx-bg)",
                }}
              >
                <option value="">None (default)</option>
                {VARIANTS.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Color</span>
              <select
                value={color}
                onChange={(e) => setColor(e.target.value as ButtonColor | "")}
                style={{
                  padding: "6px 8px",
                  borderRadius: 6,
                  border: "1px solid var(--kx-border)",
                  background: "var(--kx-bg)",
                }}
              >
                <option value="">None (default)</option>
                {COLORS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Size</span>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value as ButtonSize | "")}
                style={{
                  padding: "6px 8px",
                  borderRadius: 6,
                  border: "1px solid var(--kx-border)",
                  background: "var(--kx-bg)",
                }}
              >
                <option value="">None (default)</option>
                {SIZES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Radius</span>
              <select
                value={radius}
                onChange={(e) => setRadius(e.target.value as ButtonRadius | "")}
                style={{
                  padding: "6px 8px",
                  borderRadius: 6,
                  border: "1px solid var(--kx-border)",
                  background: "var(--kx-bg)",
                }}
              >
                <option value="">None (default)</option>
                {RADII.map((r) => (
                  <option key={r} value={r}>
                    {r}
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
              <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span>Gap</span>
                <select
                  value={gap}
                  onChange={(e) => setGap(e.target.value as ButtonGroupGap)}
                  style={{
                    padding: "6px 8px",
                    borderRadius: 6,
                    border: "1px solid var(--kx-border)",
                    background: "var(--kx-bg)",
                  }}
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
          </div>
        </div>

        {/* Collapsible Code Bar */}
        <div
          style={{
            marginTop: 10,
            border: "1px solid var(--kx-border)",
            borderRadius: "var(--kx-radius-md)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "8px 12px",
              backgroundColor: "var(--kx-surface)",
              borderBottom: showCode ? "1px solid var(--kx-border)" : "none",
            }}
          >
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
          </div>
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
        </div>
      </section>

      {/* IconButton Group */}
      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>With IconButtons</h2>
        <div style={{ display: "flex", gap: 20, alignItems: "center", flexWrap: "wrap" }}>
          <ButtonGroup variant="outline" color="neutral">
            <IconButton icon={<LuAlignLeft />} aria-label="Align Left" />
            <IconButton icon={<LuAlignCenter />} aria-label="Align Center" />
            <IconButton icon={<LuAlignRight />} aria-label="Align Right" />
          </ButtonGroup>

          <ButtonGroup variant="solid" color="primary" attached={false}>
            <Button>Cancel</Button>
            <Button>Save</Button>
          </ButtonGroup>
        </div>
      </section>

      {/* Props API */}
      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Props</h2>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: 13,
            border: "1px solid var(--kx-border)",
          }}
        >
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
              ["orientation", "'horizontal' | 'vertical'", "'horizontal'"],
              ["attached", "boolean", "true"],
              ["gap", "'none' | 'xs' | 'sm' | 'md' | 'lg'", "'sm'"],
              ["fullWidth", "boolean", "false"],
              ["variant", "'solid' | 'outline' | 'ghost'", "—"],
              ["color", "'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'", "—"],
              ["size", "'sm' | 'md' | 'lg'", "—"],
              ["radius", "'none' | 'sm' | 'md' | 'lg' | 'full'", "—"],
            ].map(([prop, type, def]) => (
              <tr key={prop}>
                <td
                  style={{
                    padding: "8px 12px",
                    borderBottom: "1px solid var(--kx-border)",
                    fontFamily: "var(--kx-font-mono)",
                  }}
                >
                  {prop}
                </td>
                <td
                  style={{
                    padding: "8px 12px",
                    borderBottom: "1px solid var(--kx-border)",
                    fontFamily: "var(--kx-font-mono)",
                    color: "var(--kx-text-muted)",
                  }}
                >
                  {type}
                </td>
                <td
                  style={{
                    padding: "8px 12px",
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
      </section>
    </div>
  );
}
