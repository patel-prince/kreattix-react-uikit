import { useState } from "react";
import { VERSION } from "@kreattix/react-ui";
import { ButtonPage } from "./ButtonPage";

const GRAY_SCALES = ["slate", "gray", "zinc", "neutral", "stone"] as const;

const RAINBOW_SCALES = [
  "red",
  "orange",
  "amber",
  "yellow",
  "lime",
  "green",
  "emerald",
  "teal",
  "cyan",
  "sky",
  "blue",
  "indigo",
  "violet",
  "purple",
  "fuchsia",
  "pink",
  "rose",
] as const;

const SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;

export default function App() {
  const [page, setPage] = useState<"button" | "colors">("button");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [copied, setCopied] = useState<string | null>(null);

  const copyToken = (token: string) => {
    navigator.clipboard?.writeText(`var(${token})`);
    setCopied(token);
    setTimeout(() => setCopied(null), 1500);
  };

  const renderScale = (name: string) => (
    <div key={name} style={{ marginBottom: 20 }}>
      <div
        style={{
          fontSize: 13,
          fontWeight: 600,
          textTransform: "capitalize",
          marginBottom: 8,
          color: "var(--kx-text)",
        }}
      >
        {name}
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(11, minmax(0, 1fr))",
          gap: 6,
        }}
      >
        {SHADES.map((shade) => {
          const token = `--kx-${name}-${shade}`;
          return (
            <button
              key={shade}
              onClick={() => copyToken(token)}
              title={`Click to copy var(${token})`}
              style={{
                background: "transparent",
                border: "none",
                padding: 0,
                cursor: "pointer",
                textAlign: "left",
              }}
            >
              <div
                style={{
                  height: 44,
                  borderRadius: "var(--kx-radius-md)",
                  backgroundColor: `var(${token})`,
                  border: "1px solid var(--kx-border)",
                }}
              />
              <div
                style={{
                  fontSize: 11,
                  marginTop: 4,
                  color: "var(--kx-text-muted)",
                  fontFamily: "var(--kx-font-mono)",
                }}
              >
                {shade}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div
      data-theme={theme}
      style={{
        ["--kx-font-sans" as string]: "'Poppins', sans-serif",
        minHeight: "100vh",
        backgroundColor: "var(--kx-bg)",
        color: "var(--kx-text)",
        fontFamily: "var(--kx-font-sans)",
        padding: "32px 40px",
        transition: "background-color 150ms, color 150ms",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 32,
            paddingBottom: 16,
            borderBottom: "1px solid var(--kx-border)",
          }}
        >
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 700, margin: 0 }}>
              @kreattix/react-ui — Color Palette
            </h1>
            <p style={{ fontSize: 14, color: "var(--kx-text-muted)", marginTop: 4 }}>
              v{VERSION} · 22 scales · 242 shades generated via{" "}
              <code>color-mix(in oklch, ...)</code> · Click any swatch to copy
            </p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button
              onClick={() => setPage("button")}
              style={{
                padding: "8px 14px",
                borderRadius: "var(--kx-radius-md)",
                border: "1px solid var(--kx-border)",
                backgroundColor: page === "button" ? "var(--kx-primary)" : "var(--kx-surface)",
                color: page === "button" ? "var(--kx-primary-fg)" : "var(--kx-text)",
                cursor: "pointer",
                fontWeight: 500,
                fontSize: 13,
              }}
            >
              Button
            </button>
            <button
              onClick={() => setPage("colors")}
              style={{
                padding: "8px 14px",
                borderRadius: "var(--kx-radius-md)",
                border: "1px solid var(--kx-border)",
                backgroundColor: page === "colors" ? "var(--kx-primary)" : "var(--kx-surface)",
                color: page === "colors" ? "var(--kx-primary-fg)" : "var(--kx-text)",
                cursor: "pointer",
                fontWeight: 500,
                fontSize: 13,
              }}
            >
              Colors
            </button>
            {copied && (
              <span style={{ fontSize: 12, color: "var(--kx-success)", fontWeight: 600 }}>
                Copied var({copied})
              </span>
            )}
            <button
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              style={{
                padding: "8px 14px",
                borderRadius: "var(--kx-radius-md)",
                border: "1px solid var(--kx-border)",
                backgroundColor: "var(--kx-surface)",
                color: "var(--kx-text)",
                cursor: "pointer",
                fontWeight: 500,
                fontSize: 13,
              }}
            >
              {theme === "light" ? "Dark Mode" : "Light Mode"}
            </button>
          </div>
        </header>

        {page === "button" ? (
          <ButtonPage />
        ) : (
          <>
            <section style={{ marginBottom: 40 }}>
              <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>Gray Scales (5)</h2>
              {GRAY_SCALES.map(renderScale)}
            </section>

            <section>
              <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>
                Rainbow Scales (17)
              </h2>
              {RAINBOW_SCALES.map(renderScale)}
            </section>
          </>
        )}
      </div>
    </div>
  );
}
