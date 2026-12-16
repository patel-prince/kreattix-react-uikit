import { useState } from "react";
import {
  Button,
  type ButtonColor,
  type ButtonIconPosition,
  type ButtonSize,
  type ButtonVariant,
} from "@kreattix/react-ui";

const VARIANTS: ButtonVariant[] = ["solid", "outline", "ghost"];
const COLORS: ButtonColor[] = ["primary", "success", "warning", "danger", "info", "neutral"];
const SIZES: ButtonSize[] = ["sm", "md", "lg"];

const StarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const CustomLoaderIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
);

export function ButtonPage() {
  const [label, setLabel] = useState("Save Changes");
  const [variant, setVariant] = useState<ButtonVariant>("solid");
  const [color, setColor] = useState<ButtonColor>("primary");
  const [size, setSize] = useState<ButtonSize>("md");
  const [showIcon, setShowIcon] = useState(true);
  const [iconPosition, setIconPosition] = useState<ButtonIconPosition>("start");
  const [loading, setLoading] = useState(false);
  const [useCustomLoader, setUseCustomLoader] = useState(false);
  const [loadingText, setLoadingText] = useState("Saving");
  const [disabled, setDisabled] = useState(false);
  const [fullWidth, setFullWidth] = useState(false);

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
            <Button
              variant={variant}
              color={color}
              size={size}
              icon={showIcon ? <StarIcon /> : undefined}
              iconPosition={iconPosition}
              loading={loading}
              loadingIcon={useCustomLoader ? <CustomLoaderIcon /> : undefined}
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
                onChange={(e) => setVariant(e.target.value as ButtonVariant)}
                style={{
                  padding: "6px 8px",
                  borderRadius: 6,
                  border: "1px solid var(--kx-border)",
                  background: "var(--kx-bg)",
                }}
              >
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
                onChange={(e) => setColor(e.target.value as ButtonColor)}
                style={{
                  padding: "6px 8px",
                  borderRadius: 6,
                  border: "1px solid var(--kx-border)",
                  background: "var(--kx-bg)",
                }}
              >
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
                onChange={(e) => setSize(e.target.value as ButtonSize)}
                style={{
                  padding: "6px 8px",
                  borderRadius: 6,
                  border: "1px solid var(--kx-border)",
                  background: "var(--kx-bg)",
                }}
              >
                {SIZES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Icon Position</span>
              <select
                value={iconPosition}
                onChange={(e) => setIconPosition(e.target.value as ButtonIconPosition)}
                style={{
                  padding: "6px 8px",
                  borderRadius: 6,
                  border: "1px solid var(--kx-border)",
                  background: "var(--kx-bg)",
                }}
              >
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

            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                type="checkbox"
                checked={showIcon}
                onChange={(e) => setShowIcon(e.target.checked)}
              />
              Show Icon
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
                checked={useCustomLoader}
                onChange={(e) => setUseCustomLoader(e.target.checked)}
              />
              Custom Loading Icon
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
    </div>
  );
}
