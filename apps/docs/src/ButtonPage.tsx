import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import {
  LuArrowRight,
  LuCheck,
  LuDownload,
  LuLoader,
  LuLoaderPinwheel,
  LuPlus,
  LuRefreshCw,
  LuSave,
  LuSearch,
  LuSend,
  LuSettings,
  LuStar,
  LuTrash2,
} from "react-icons/lu";
import {
  Button,
  type ButtonColor,
  type ButtonIconPosition,
  type ButtonRadius,
  type ButtonSize,
  type ButtonVariant,
} from "@kreattix/react-ui";

const VARIANTS: ButtonVariant[] = ["solid", "outline", "ghost"];
const COLORS: ButtonColor[] = ["primary", "success", "warning", "danger", "info", "neutral"];
const SIZES: ButtonSize[] = ["sm", "md", "lg"];
const RADII: ButtonRadius[] = ["none", "sm", "md", "lg", "full"];

const ICONS = {
  None: null,
  LuStar,
  LuPlus,
  LuSave,
  LuTrash2,
  LuDownload,
  LuSend,
  LuCheck,
  LuArrowRight,
  LuSearch,
  LuSettings,
  LuRefreshCw,
} as const;

type IconName = keyof typeof ICONS;

const LOADING_ICONS = {
  None: null,
  LuLoader,
  LuLoaderPinwheel,
  LuRefreshCw,
} as const;

type LoadingIconName = keyof typeof LOADING_ICONS;

export function ButtonPage() {
  const [label, setLabel] = useState("Save Changes");
  const [variant, setVariant] = useState<ButtonVariant | "">("");
  const [color, setColor] = useState<ButtonColor | "">("");
  const [size, setSize] = useState<ButtonSize | "">("");
  const [radius, setRadius] = useState<ButtonRadius | "">("");
  const [selectedIcon, setSelectedIcon] = useState<IconName>("LuStar");
  const [iconPosition, setIconPosition] = useState<ButtonIconPosition | "">("");
  const [loading, setLoading] = useState(false);
  const [selectedLoadingIcon, setSelectedLoadingIcon] = useState<LoadingIconName>("None");
  const [loadingText, setLoadingText] = useState("Saving");
  const [disabled, setDisabled] = useState(false);
  const [fullWidth, setFullWidth] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [showCode, setShowCode] = useState(false);

  const propsList = [
    variant ? `variant="${variant}"` : "",
    color ? `color="${color}"` : "",
    size ? `size="${size}"` : "",
    radius ? `radius="${radius}"` : "",
    selectedIcon !== "None" ? `icon={<${selectedIcon} />}` : "",
    selectedIcon !== "None" && iconPosition ? `iconPosition="${iconPosition}"` : "",
    loading ? `loading` : "",
    loading && selectedLoadingIcon !== "None" ? `loadingIcon={<${selectedLoadingIcon} />}` : "",
    loading && loadingText ? `loadingText="${loadingText}"` : "",
    disabled ? `disabled` : "",
    fullWidth ? `fullWidth` : "",
  ].filter(Boolean);

  const luImports = Array.from(
    new Set(
      [
        selectedIcon !== "None" ? selectedIcon : "",
        loading && selectedLoadingIcon !== "None" ? selectedLoadingIcon : "",
      ].filter(Boolean),
    ),
  );

  const imports = [
    `import { Button } from "@kreattix/react-ui";`,
    luImports.length > 0 ? `import { ${luImports.join(", ")} } from "react-icons/lu";` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const jsxSnippet =
    propsList.length === 0
      ? `<Button>${label}</Button>`
      : propsList.length <= 2
        ? `<Button ${propsList.join(" ")}>${label}</Button>`
        : `<Button\n  ${propsList.join("\n  ")}\n>\n  ${label}\n</Button>`;

  const codeSnippet = `${imports}\n\n${jsxSnippet}`;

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
            height: 460,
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
              overflow: "auto",
              minWidth: 0,
            }}
          >
            <Button
              variant={variant || undefined}
              color={color || undefined}
              size={size || undefined}
              radius={radius || undefined}
              icon={(() => {
                const IconComp = ICONS[selectedIcon];
                return IconComp ? <IconComp /> : undefined;
              })()}
              iconPosition={iconPosition || undefined}
              loading={loading}
              loadingIcon={(() => {
                const LoaderComp = LOADING_ICONS[selectedLoadingIcon];
                return LoaderComp ? <LoaderComp /> : undefined;
              })()}
              loadingText={loadingText || undefined}
              disabled={disabled}
              fullWidth={fullWidth}
            >
              {label}
            </Button>
          </div>

          <div
            style={{
              padding: 18,
              borderLeft: "1px solid var(--kx-border)",
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
              gap: 12,
              fontSize: 13,
            }}
          >
            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Label</span>
              <input
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                style={{
                  padding: "6px 8px",
                  borderRadius: 6,
                  border: "1px solid var(--kx-border)",
                  background: "var(--kx-bg)",
                }}
              />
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

            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Icon Position</span>
              <select
                value={iconPosition}
                onChange={(e) => setIconPosition(e.target.value as ButtonIconPosition | "")}
                style={{
                  padding: "6px 8px",
                  borderRadius: 6,
                  border: "1px solid var(--kx-border)",
                  background: "var(--kx-bg)",
                }}
              >
                <option value="">None (default)</option>
                <option value="start">start</option>
                <option value="end">end</option>
              </select>
            </label>

            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Loading Text</span>
              <input
                value={loadingText}
                onChange={(e) => setLoadingText(e.target.value)}
                placeholder="Optional"
                style={{
                  padding: "6px 8px",
                  borderRadius: 6,
                  border: "1px solid var(--kx-border)",
                  background: "var(--kx-bg)",
                }}
              />
            </label>

            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Icon (react-icons/lu)</span>
              <select
                value={selectedIcon}
                onChange={(e) => setSelectedIcon(e.target.value as IconName)}
                style={{
                  padding: "6px 8px",
                  borderRadius: 6,
                  border: "1px solid var(--kx-border)",
                  background: "var(--kx-bg)",
                }}
              >
                {Object.keys(ICONS).map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                type="checkbox"
                checked={loading}
                onChange={(e) => setLoading(e.target.checked)}
              />
              Loading
            </label>

            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Loading Icon (react-icons/lu)</span>
              <select
                value={selectedLoadingIcon}
                onChange={(e) => setSelectedLoadingIcon(e.target.value as LoadingIconName)}
                style={{
                  padding: "6px 8px",
                  borderRadius: 6,
                  border: "1px solid var(--kx-border)",
                  background: "var(--kx-bg)",
                }}
              >
                {Object.keys(LOADING_ICONS).map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                type="checkbox"
                checked={disabled}
                onChange={(e) => setDisabled(e.target.checked)}
              />
              Disabled
            </label>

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

      {/* Variants x Colors */}
      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Variants & Colors</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {VARIANTS.map((v) => (
            <div key={v} style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <span style={{ width: 70, fontSize: 13, color: "var(--kx-text-muted)" }}>{v}</span>
              {COLORS.map((c) => (
                <Button key={c} variant={v} color={c}>
                  {c}
                </Button>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Sizes */}
      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Sizes</h2>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          {SIZES.map((s) => (
            <Button key={s} size={s}>
              Size {s.toUpperCase()}
            </Button>
          ))}
        </div>
      </section>

      {/* Radius */}
      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Radius</h2>
        <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
          {RADII.map((r) => (
            <Button key={r} radius={r}>
              Radius {r}
            </Button>
          ))}
        </div>
      </section>

      {/* Loading States */}
      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Loading States</h2>
        <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
          <Button loading>Default</Button>
          <Button loading loadingText="Saving">
            Save
          </Button>
          <Button loading loadingIcon={<LuLoader />} loadingText="Syncing">
            Sync
          </Button>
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
              ["variant", "'solid' | 'outline' | 'ghost'", "'solid'"],
              [
                "color",
                "'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'",
                "'primary'",
              ],
              ["size", "'sm' | 'md' | 'lg'", "'md'"],
              ["radius", "'none' | 'sm' | 'md' | 'lg' | 'full'", "'md'"],
              ["icon", "ReactNode", "—"],
              ["iconPosition", "'start' | 'end'", "'start'"],
              ["loading", "boolean", "false"],
              ["loadingIcon", "ReactNode", "Built-in spinner"],
              ["loadingText", "ReactNode", "—"],
              ["fullWidth", "boolean", "false"],
              ["disabled", "boolean", "false"],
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
