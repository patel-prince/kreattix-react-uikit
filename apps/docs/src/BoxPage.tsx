import { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import {
  Box,
  Button,
  type BoxBg,
  type BoxColor,
  type BoxDisplay,
  type BoxRadius,
  type BoxShadow,
  type BoxSizeValue,
  type BoxSpace,
} from "@kreattix/react-ui";

const BGS: BoxBg[] = ["body", "surface", "surface-alt", "primary", "primary-alt", "transparent"];
const BOX_COLORS: BoxColor[] = ["text", "muted", "primary", "success", "warning", "danger", "info"];
const DISPLAYS: BoxDisplay[] = ["block", "inline-block", "flex", "inline-flex", "grid", "none"];
const RADII: BoxRadius[] = ["none", "sm", "md", "lg", "xl", "2xl", "3xl", "full"];
const SIZES: BoxSizeValue[] = [
  "screen",
  "full",
  "auto",
  "xs",
  "sm",
  "md",
  "lg",
  "xl",
  "2xl",
  0,
  8,
  16,
  24,
  32,
  40,
  48,
  56,
  64,
  72,
  80,
  100,
  200,
  300,
  400,
  500,
  600,
  700,
  800,
  900,
  1000,
];
const SHADOWS: BoxShadow[] = ["none", "sm", "md", "lg"];
const SPACES: BoxSpace[] = [0, 1, 2, 3, 4, 5, 6, 8, 10, 12];

export function BoxPage() {
  const [asTag, setAsTag] = useState<"div" | "section" | "article" | "main" | "aside" | "span">(
    "div",
  );
  const [p, setP] = useState<BoxSpace | "">("");
  const [m, setM] = useState<BoxSpace | "">("");
  const [responsiveM, setResponsiveM] = useState(false);
  const [mXs, setMXs] = useState<BoxSpace>(1);
  const [mSm, setMSm] = useState<BoxSpace>(2);
  const [mMd, setMMd] = useState<BoxSpace>(4);
  const [mLg, setMLg] = useState<BoxSpace>(6);
  const [mXl, setMXl] = useState<BoxSpace>(8);
  const [responsiveP, setResponsiveP] = useState(false);
  const [pXs, setPXs] = useState<BoxSpace>(2);
  const [pSm, setPSm] = useState<BoxSpace>(4);
  const [pMd, setPMd] = useState<BoxSpace>(6);
  const [pLg, setPLg] = useState<BoxSpace>(8);
  const [pXl, setPXl] = useState<BoxSpace>(10);
  const [bg, setBg] = useState<BoxBg | "">("");
  const [color, setColor] = useState<BoxColor | "">("");
  const [display, setDisplay] = useState<BoxDisplay | "">("");
  const [radius, setRadius] = useState<BoxRadius | "">("");
  const [shadow, setShadow] = useState<BoxShadow | "">("");
  const [border, setBorder] = useState(false);
  const [w, setW] = useState<BoxSizeValue | "">("");
  const [h, setH] = useState<BoxSizeValue | "">("");
  const [minW, setMinW] = useState<BoxSizeValue | "">("");
  const [maxW, setMaxW] = useState<BoxSizeValue | "">("");
  const [minH, setMinH] = useState<BoxSizeValue | "">("");
  const [maxH, setMaxH] = useState<BoxSizeValue | "">("");
  const [showCode, setShowCode] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const propsList = [
    asTag !== "div" ? `as="${asTag}"` : "",
    responsiveP
      ? `p={{ xs: ${pXs}, sm: ${pSm}, md: ${pMd}, lg: ${pLg}, xl: ${pXl} }}`
      : p !== ""
        ? `p={${p}}`
        : "",
    responsiveM
      ? `m={{ xs: ${mXs}, sm: ${mSm}, md: ${mMd}, lg: ${mLg}, xl: ${mXl} }}`
      : m !== ""
        ? `m={${m}}`
        : "",
    bg ? `bg="${bg}"` : "",
    color ? `color="${color}"` : "",
    display ? `display="${display}"` : "",
    radius ? `radius="${radius}"` : "",
    shadow ? `shadow="${shadow}"` : "",
    border ? `border` : "",
    w !== "" ? (typeof w === "number" ? `w={${w}}` : `w="${w}"`) : "",
    h !== "" ? (typeof h === "number" ? `h={${h}}` : `h="${h}"`) : "",
    minW !== "" ? (typeof minW === "number" ? `minW={${minW}}` : `minW="${minW}"`) : "",
    maxW !== "" ? (typeof maxW === "number" ? `maxW={${maxW}}` : `maxW="${maxW}"`) : "",
    minH !== "" ? (typeof minH === "number" ? `minH={${minH}}` : `minH="${minH}"`) : "",
    maxH !== "" ? (typeof maxH === "number" ? `maxH={${maxH}}` : `maxH="${maxH}"`) : "",
  ].filter(Boolean);

  const codeSnippet = [
    `import { Box } from "@kreattix/react-ui";`,
    ``,
    `<Box ${propsList.join(" ")}>\n  Box Content\n</Box>`,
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
            height: 400,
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
            <Box
              as={asTag}
              p={
                responsiveP
                  ? { xs: pXs, sm: pSm, md: pMd, lg: pLg, xl: pXl }
                  : p === ""
                    ? undefined
                    : p
              }
              m={
                responsiveM
                  ? { xs: mXs, sm: mSm, md: mMd, lg: mLg, xl: mXl }
                  : m === ""
                    ? undefined
                    : m
              }
              bg={bg || undefined}
              color={color || (bg === "primary" ? "text" : undefined)}
              display={display || undefined}
              radius={radius || undefined}
              shadow={shadow || undefined}
              border={border}
              w={w === "" ? undefined : w}
              h={h === "" ? undefined : h}
              minW={minW === "" ? undefined : minW}
              maxW={maxW === "" ? undefined : maxW}
              minH={minH === "" ? undefined : minH}
              maxH={maxH === "" ? undefined : maxH}
              style={bg === "primary" ? { color: "var(--kx-primary-fg)" } : undefined}
            >
              Box Content
            </Box>
          </div>

          <div
            style={{
              padding: 18,
              borderLeft: "1px solid var(--kx-border)",
              display: "flex",
              flexDirection: "column",
              gap: 12,
              fontSize: 13,
              overflowY: "auto",
            }}
          >
            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Element (as)</span>
              <select
                value={asTag}
                onChange={(e) =>
                  setAsTag(
                    e.target.value as "div" | "section" | "article" | "main" | "aside" | "span",
                  )
                }
                style={{
                  padding: "6px 8px",
                  borderRadius: 6,
                  border: "1px solid var(--kx-border)",
                  background: "var(--kx-bg)",
                }}
              >
                {["div", "section", "article", "main", "aside", "span"].map((tag) => (
                  <option key={tag} value={tag}>
                    {tag}
                  </option>
                ))}
              </select>
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                type="checkbox"
                checked={responsiveP}
                onChange={(e) => setResponsiveP(e.target.checked)}
              />
              Responsive Padding
            </label>

            {responsiveP ? (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 4 }}>
                {[
                  { label: "xs", val: pXs, set: setPXs },
                  { label: "sm", val: pSm, set: setPSm },
                  { label: "md", val: pMd, set: setPMd },
                  { label: "lg", val: pLg, set: setPLg },
                  { label: "xl", val: pXl, set: setPXl },
                ].map((bp) => (
                  <label
                    key={bp.label}
                    style={{ display: "flex", flexDirection: "column", gap: 2 }}
                  >
                    <span>{bp.label}</span>
                    <select
                      value={bp.val}
                      onChange={(e) => bp.set(Number(e.target.value) as BoxSpace)}
                      style={{
                        padding: "4px 4px",
                        borderRadius: 6,
                        border: "1px solid var(--kx-border)",
                        background: "var(--kx-bg)",
                      }}
                    >
                      {SPACES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </label>
                ))}
              </div>
            ) : (
              <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span>Padding (p)</span>
                <select
                  value={p}
                  onChange={(e) =>
                    setP(e.target.value === "" ? "" : (Number(e.target.value) as BoxSpace))
                  }
                  style={{
                    padding: "6px 8px",
                    borderRadius: 6,
                    border: "1px solid var(--kx-border)",
                    background: "var(--kx-bg)",
                  }}
                >
                  <option value="">None</option>
                  {SPACES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>
            )}

            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                type="checkbox"
                checked={responsiveM}
                onChange={(e) => setResponsiveM(e.target.checked)}
              />
              Responsive Margin
            </label>

            {responsiveM ? (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 4 }}>
                {[
                  { label: "xs", val: mXs, set: setMXs },
                  { label: "sm", val: mSm, set: setMSm },
                  { label: "md", val: mMd, set: setMMd },
                  { label: "lg", val: mLg, set: setMLg },
                  { label: "xl", val: mXl, set: setMXl },
                ].map((bp) => (
                  <label
                    key={bp.label}
                    style={{ display: "flex", flexDirection: "column", gap: 2 }}
                  >
                    <span>{bp.label}</span>
                    <select
                      value={bp.val}
                      onChange={(e) => bp.set(Number(e.target.value) as BoxSpace)}
                      style={{
                        padding: "4px 4px",
                        borderRadius: 6,
                        border: "1px solid var(--kx-border)",
                        background: "var(--kx-bg)",
                      }}
                    >
                      {SPACES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </label>
                ))}
              </div>
            ) : (
              <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span>Margin (m)</span>
                <select
                  value={m}
                  onChange={(e) =>
                    setM(e.target.value === "" ? "" : (Number(e.target.value) as BoxSpace))
                  }
                  style={{
                    padding: "6px 8px",
                    borderRadius: 6,
                    border: "1px solid var(--kx-border)",
                    background: "var(--kx-bg)",
                  }}
                >
                  <option value="">None</option>
                  {SPACES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>
            )}

            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Background (bg)</span>
              <select
                value={bg}
                onChange={(e) => setBg(e.target.value as BoxBg | "")}
                style={{
                  padding: "6px 8px",
                  borderRadius: 6,
                  border: "1px solid var(--kx-border)",
                  background: "var(--kx-bg)",
                }}
              >
                <option value="">None</option>
                {BGS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Text Color</span>
              <select
                value={color}
                onChange={(e) => setColor(e.target.value as BoxColor | "")}
                style={{
                  padding: "6px 8px",
                  borderRadius: 6,
                  border: "1px solid var(--kx-border)",
                  background: "var(--kx-bg)",
                }}
              >
                <option value="">None (inherit)</option>
                {BOX_COLORS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Display</span>
              <select
                value={display}
                onChange={(e) => setDisplay(e.target.value as BoxDisplay | "")}
                style={{
                  padding: "6px 8px",
                  borderRadius: 6,
                  border: "1px solid var(--kx-border)",
                  background: "var(--kx-bg)",
                }}
              >
                <option value="">None (default)</option>
                {DISPLAYS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Radius</span>
              <select
                value={radius}
                onChange={(e) => setRadius(e.target.value as BoxRadius | "")}
                style={{
                  padding: "6px 8px",
                  borderRadius: 6,
                  border: "1px solid var(--kx-border)",
                  background: "var(--kx-bg)",
                }}
              >
                <option value="">None</option>
                {RADII.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span>Shadow</span>
              <select
                value={shadow}
                onChange={(e) => setShadow(e.target.value as BoxShadow | "")}
                style={{
                  padding: "6px 8px",
                  borderRadius: 6,
                  border: "1px solid var(--kx-border)",
                  background: "var(--kx-bg)",
                }}
              >
                <option value="">None</option>
                {SHADOWS.map((sh) => (
                  <option key={sh} value={sh}>
                    {sh}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input
                type="checkbox"
                checked={border}
                onChange={(e) => setBorder(e.target.checked)}
              />
              Border
            </label>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {[
                { label: "w", val: w, set: setW },
                { label: "h", val: h, set: setH },
                { label: "minW", val: minW, set: setMinW },
                { label: "minH", val: minH, set: setMinH },
                { label: "maxW", val: maxW, set: setMaxW },
                { label: "maxH", val: maxH, set: setMaxH },
              ].map((s) => (
                <div key={s.label} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <span>{s.label}</span>
                  <select
                    value={s.val}
                    onChange={(e) => {
                      const v = e.target.value;
                      if (
                        v === "" ||
                        v === "screen" ||
                        v === "full" ||
                        v === "auto" ||
                        v === "xs" ||
                        v === "sm" ||
                        v === "md" ||
                        v === "lg" ||
                        v === "xl" ||
                        v === "2xl"
                      ) {
                        s.set(v);
                      } else {
                        s.set(Number(v) as BoxSizeValue);
                      }
                    }}
                    style={{
                      padding: "6px 8px",
                      borderRadius: 6,
                      border: "1px solid var(--kx-border)",
                      background: "var(--kx-bg)",
                    }}
                  >
                    <option value="">None</option>
                    {SIZES.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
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
              ["as", "ElementType", "'div'"],
              ["asChild", "boolean", "false"],
              ["p / px / py / pt / pr / pb / pl", "BoxSpace | { xs, sm, md, lg, xl }", "—"],
              ["m / mx / my / mt / mr / mb / ml", "BoxSpace | { xs, sm, md, lg, xl }", "—"],
              [
                "bg",
                "'body' | 'surface' | 'surface-alt' | 'primary' | 'primary-alt' | 'transparent'",
                "—",
              ],
              [
                "color",
                "'text' | 'muted' | 'primary' | 'success' | 'warning' | 'danger' | 'info'",
                "—",
              ],
              ["radius", "'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | 'full'", "—"],
              ["shadow", "'none' | 'sm' | 'md' | 'lg'", "—"],
              ["border", "boolean", "false"],
              [
                "display",
                "'block' | 'inline-block' | 'flex' | 'inline-flex' | 'grid' | 'none'",
                "—",
              ],
              [
                "w / h / minW / maxW / minH / maxH",
                "'screen' | 'full' | 'auto' | 'xs'..'2xl' | 0 | 8..80 | 100..1000",
                "—",
              ],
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
