import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import {
  LuCheck,
  LuDownload,
  LuLoader,
  LuLoaderPinwheel,
  LuPlus,
  LuRefreshCw,
  LuSave,
  LuSearch,
  LuSettings,
  LuStar,
  LuTrash2,
} from "react-icons/lu";
import {
  Button,
  IconButton,
  type ButtonColor,
  type ButtonRadius,
  type ButtonSize,
  type ButtonVariant,
} from "@kreattix/react-ui";

const VARIANTS: ButtonVariant[] = ["solid", "outline", "ghost"];
const COLORS: ButtonColor[] = ["primary", "success", "warning", "danger", "info", "neutral", "inverse"];
const SIZES: ButtonSize[] = ["sm", "md", "lg"];
const RADII: ButtonRadius[] = ["none", "sm", "md", "lg", "full"];

const ICONS = {
  LuStar,
  LuPlus,
  LuSave,
  LuTrash2,
  LuDownload,
  LuCheck,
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

export function IconButtonPage() {
  const [ariaLabel, setAriaLabel] = useState("Favorite");
  const [variant, setVariant] = useState<ButtonVariant | "">("");
  const [color, setColor] = useState<ButtonColor | "">("");
  const [size, setSize] = useState<ButtonSize | "">("");
  const [radius, setRadius] = useState<ButtonRadius | "">("");
  const [selectedIcon, setSelectedIcon] = useState<IconName>("LuStar");
  const [loading, setLoading] = useState(false);
  const [selectedLoadingIcon, setSelectedLoadingIcon] = useState<LoadingIconName>("None");
  const [disabled, setDisabled] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [showCode, setShowCode] = useState(false);

  const IconComp = ICONS[selectedIcon];
  const LoaderComp = LOADING_ICONS[selectedLoadingIcon];

  const propsList = [
    `icon={<${selectedIcon} />}`,
    `aria-label="${ariaLabel}"`,
    variant ? `variant="${variant}"` : "",
    color ? `color="${color}"` : "",
    size ? `size="${size}"` : "",
    radius ? `radius="${radius}"` : "",
    loading ? `loading` : "",
    loading && selectedLoadingIcon !== "None" ? `loadingIcon={<${selectedLoadingIcon} />}` : "",
    disabled ? `disabled` : "",
  ].filter(Boolean);

  const luImports = Array.from(
    new Set(
      [selectedIcon, loading && selectedLoadingIcon !== "None" ? selectedLoadingIcon : ""].filter(
        Boolean,
      ),
    ),
  );

  const codeSnippet = [
    `import { IconButton } from "@kreattix/react-ui";`,
    `import { ${luImports.join(", ")} } from "react-icons/lu";`,
    ``,
    propsList.length <= 2
      ? `<IconButton ${propsList.join(" ")} />`
      : `<IconButton\n  ${propsList.join("\n  ")}\n/>`,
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
            <IconButton
              icon={<IconComp />}
              aria-label={ariaLabel || "Action"}
              variant={variant || undefined}
              color={color || undefined}
              size={size || undefined}
              radius={radius || undefined}
              loading={loading}
              loadingIcon={LoaderComp ? <LoaderComp /> : undefined}
              disabled={disabled}
            />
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
              <span>aria-label</span>
              <input
                value={ariaLabel}
                onChange={(e) => setAriaLabel(e.target.value)}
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
                checked={loading}
                onChange={(e) => setLoading(e.target.checked)}
              />
              Loading
            </label>

            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                type="checkbox"
                checked={disabled}
                onChange={(e) => setDisabled(e.target.checked)}
              />
              Disabled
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

      {/* Variants & Colors */}
      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Variants & Colors</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {VARIANTS.map((v) => (
            <div key={v} style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <span style={{ width: 70, fontSize: 13, color: "var(--kx-text-muted)" }}>{v}</span>
              {COLORS.map((c) => (
                <IconButton
                  key={c}
                  variant={v}
                  color={c}
                  icon={<LuStar />}
                  aria-label={`${v} ${c}`}
                />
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
            <IconButton key={s} size={s} icon={<LuPlus />} aria-label={`Size ${s}`} />
          ))}
        </div>
      </section>

      {/* Radius */}
      <section>
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Radius</h2>
        <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
          {RADII.map((r) => (
            <IconButton
              key={r}
              radius={r}
              variant="solid"
              icon={<LuSettings />}
              aria-label={`Radius ${r}`}
            />
          ))}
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
              ["icon", "ReactNode", "— (required)"],
              ["aria-label", "string", "— (required)"],
              ["variant", "'solid' | 'outline' | 'ghost'", "'solid'"],
              [
                "color",
                "'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'inverse'",
                "'primary'",
              ],
              ["size", "'sm' | 'md' | 'lg'", "'md'"],
              ["radius", "'none' | 'sm' | 'md' | 'lg' | 'full'", "'md'"],
              ["loading", "boolean", "false"],
              ["loadingIcon", "ReactNode", "Built-in spinner"],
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
