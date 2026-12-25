import { useState } from "react";
import { Box, type BoxOwnProps } from "@kreattix/react-ui";
import {
  BGS,
  COLORS,
  RADII,
  SHADOWS,
  BORDER_COLORS,
  BORDER_STYLES,
  BORDER_WIDTHS,
  BORDER_SIDES,
  SPACES,
  PADDING_DEMOS,
  MARGIN_DEMOS,
  SIZE_PIXEL_TOKENS,
  SIZE_NAMED_TOKENS,
  OVERFLOW_VALUES,
  POSITION_MODES,
  SIDES,
  Z_VALUES,
  DISPLAYS,
  CURSORS,
  TEXT_ALIGNS,
} from "./BoxExampleTokens";
import styles from "./BoxPlayground.module.css";
import { CodeBlock } from "./CodeBlock";

type Values = Omit<BoxOwnProps, "as" | "asChild" | "children">;
type Scalar = string | number;
type FieldKey = keyof Values;
type SelectField = {
  key: FieldKey;
  label: string;
  options: readonly Scalar[];
  responsive?: boolean;
};
type ToggleField = { key: FieldKey; label: string; toggle: true };
type Field = SelectField | ToggleField;
type Group = { label: string; fields: readonly Field[] };
const BREAKPOINTS = ["xs", "sm", "md", "lg", "xl"] as const;
type Breakpoint = (typeof BREAKPOINTS)[number];
type Mode = "static" | Breakpoint;
const TAGS = ["div", "section", "article", "aside", "span"] as const;
type Tag = (typeof TAGS)[number];

const dimensionOptions = [...SIZE_PIXEL_TOKENS, ...SIZE_NAMED_TOKENS, "full", "screen", "auto"];
const maxOptions = dimensionOptions.filter((value) => value !== "auto").concat("none");
const groups: readonly Group[] = [
  {
    label: "Appearance",
    fields: [
      { key: "bg", label: "Background", options: BGS },
      { key: "color", label: "Text color", options: COLORS },
      { key: "radius", label: "Radius", options: RADII },
      { key: "shadow", label: "Shadow", options: SHADOWS },
    ],
  },
  {
    label: "Spacing",
    fields: [
      ...PADDING_DEMOS.map(([key, label]) => ({
        key,
        label: "Padding: " + label,
        options: SPACES,
        responsive: true,
      })),
      ...MARGIN_DEMOS.map(([key, label]) => ({
        key,
        label: "Margin: " + label,
        options: [...SPACES, "auto"],
        responsive: true,
      })),
    ],
  },
  {
    label: "Border",
    fields: [
      ...BORDER_SIDES.map(([key, label]) => ({ key, label, toggle: true as const })),
      { key: "borderColor", label: "Color", options: BORDER_COLORS },
      { key: "borderStyle", label: "Style", options: BORDER_STYLES },
      { key: "borderWidth", label: "Width", options: BORDER_WIDTHS.map(([value]) => value) },
    ],
  },
  {
    label: "Size & overflow",
    fields: [
      ...(["w", "h", "minW", "minH"] as const).map((key) => ({
        key,
        label: key,
        options: dimensionOptions,
        responsive: true,
      })),
      ...(["maxW", "maxH"] as const).map((key) => ({
        key,
        label: key,
        options: maxOptions,
        responsive: true,
      })),
      ...(["overflow", "overflowX", "overflowY"] as const).map((key) => ({
        key,
        label: key,
        options: OVERFLOW_VALUES,
      })),
    ],
  },
  {
    label: "Display",
    fields: [
      { key: "display", label: "Display", options: DISPLAYS, responsive: true },
      { key: "textAlign", label: "Text alignment", options: TEXT_ALIGNS },
      { key: "cursor", label: "Cursor", options: CURSORS },
    ],
  },
  {
    label: "Position",
    fields: [
      { key: "position", label: "Position", options: POSITION_MODES },
      ...(["inset", ...SIDES] as const).map((key) => ({ key, label: key, options: [0, "auto"] })),
      { key: "zIndex", label: "Z-index", options: Z_VALUES },
    ],
  },
  {
    label: "Semantics",
    fields: [{ key: "visuallyHidden", label: "Visually hidden", toggle: true }],
  },
];

const presets = {
  Card: {
    p: 4,
    bg: "surface",
    color: "text",
    border: true,
    radius: "lg",
    shadow: "sm",
    w: "full",
    maxW: 300,
  },
  Responsive: {
    p: { xs: 2, md: 4 },
    w: { xs: "full", md: 300 },
    bg: "primary-subtle",
    radius: "md",
    border: true,
  },
  Positioned: {
    position: "absolute",
    top: 0,
    right: 0,
    p: 3,
    bg: "info-subtle",
    radius: "md",
    zIndex: 10,
  },
} satisfies Record<string, Values>;
type Preset = keyof typeof presets;

function formatProp(key: string, value: unknown) {
  if (value === true) return key;
  if (typeof value === "string") return key + "=" + JSON.stringify(value);
  if (typeof value === "object" && value !== null) {
    const parts = Object.entries(value).map(([bp, v]) => bp + ": " + JSON.stringify(v));
    return key + "={{ " + parts.join(", ") + " }}";
  }
  return key + "={" + JSON.stringify(value) + "}";
}

function makeCode(values: Values, tag: Tag, asChild: boolean, content: string) {
  const props = Object.entries(values)
    .filter(([, value]) => value !== undefined && value !== false)
    .map(([key, value]) => formatProp(key, value));
  if (asChild) props.unshift("asChild");
  else if (tag !== "div") props.unshift(formatProp("as", tag));
  const opening = props.length ? "<Box\n  " + props.join("\n  ") + "\n>" : "<Box>";
  const text = "{" + JSON.stringify(content) + "}";
  const body = asChild ? "  <" + tag + ">" + text + "</" + tag + ">" : "  " + text;
  return 'import { Box } from "@kreattix/react-ui";\n\n' + opening + "\n" + body + "\n</Box>";
}

export function BoxPlayground() {
  const [values, setValues] = useState<Values>(presets.Card);
  const [group, setGroup] = useState("Appearance");
  const [mode, setMode] = useState<Mode>("static");
  const [tag, setTag] = useState<Tag>("div");
  const [asChild, setAsChild] = useState(false);
  const [content, setContent] = useState("Your content here");
  const [view, setView] = useState<"preview" | "code">("preview");
  const [copyStatus, setCopyStatus] = useState("");
  const activeGroup = groups.find((item) => item.label === group) ?? groups[0];
  const responsive = activeGroup.fields.some((field) => "responsive" in field && field.responsive);
  const code = makeCode(values, tag, asChild, content);
  const ChildTag = tag;

  function update(key: FieldKey, value: Scalar | boolean | undefined, isResponsive = false) {
    setValues((current) => {
      const next = { ...current };
      if (isResponsive && mode !== "static") {
        const previous = current[key];
        const entries: Partial<Record<Breakpoint, Scalar | boolean>> =
          typeof previous === "object" && previous !== null
            ? { ...previous }
            : previous === undefined
              ? {}
              : { xs: previous };
        if (value === undefined) delete entries[mode];
        else entries[mode] = value;
        if (Object.keys(entries).length) return { ...next, [key]: entries };
        delete next[key];
        return next;
      }
      if (value === undefined || value === false) delete next[key];
      else return { ...next, [key]: value };
      return next;
    });
    setCopyStatus("");
  }

  function loadPreset(preset?: Preset) {
    setValues(preset ? presets[preset] : {});
    setTag("div");
    setAsChild(false);
    setContent("Your content here");
    setMode("static");
    setCopyStatus("");
  }

  function renderField(field: Field) {
    const { key, label } = field;
    const current = values[key];
    if ("toggle" in field) {
      return (
        <label key={key} className={styles.toggle} data-playground-prop={key}>
          <input
            type="checkbox"
            checked={current === true}
            onChange={(event) => update(key, event.target.checked)}
          />
          <span>
            {label} <code>{key}</code>
          </span>
        </label>
      );
    }
    const isObject = typeof current === "object" && current !== null;
    const selected =
      isObject && field.responsive && mode !== "static"
        ? current[mode]
        : isObject
          ? undefined
          : current;
    const selectedOption =
      isObject && mode === "static"
        ? "__responsive"
        : typeof selected === "string" || typeof selected === "number"
          ? String(selected)
          : "";
    return (
      <label key={key} className={styles.field} data-playground-prop={key}>
        <span>
          {label === key ? (
            <code>{key}</code>
          ) : (
            <>
              {label} <code>{key}</code>
            </>
          )}
        </span>
        <select
          aria-label={key}
          value={selectedOption}
          onChange={(event) =>
            update(
              key,
              field.options.find((item) => String(item) === event.target.value),
              field.responsive,
            )
          }
        >
          {isObject && mode === "static" && (
            <option value="__responsive" disabled>
              Responsive values set
            </option>
          )}
          <option value="">Default</option>
          {field.options.map((item) => (
            <option key={item} value={String(item)}>
              {item}
            </option>
          ))}
        </select>
        {field.responsive && isObject && (
          <small className={styles.responsiveValues}>
            {Object.entries(current)
              .map(([bp, item]) => bp + ": " + item)
              .join(" | ")}
          </small>
        )}
      </label>
    );
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopyStatus("Copied");
    } catch {
      setCopyStatus("Copy unavailable; select the code manually.");
      setView("code");
    }
  }

  return (
    <section data-kx-box-playground="" className={styles.playground}>
      <h2 className={styles.heading}>Playground</h2>
      <p className={styles.description}>Try any Box prop and copy the exact JSX.</p>
      <Box border radius="lg" overflow="hidden" bg="surface">
        <div className={styles.toolbar}>
          <div className={styles.actions} aria-label="Presets">
            <span className={styles.desktopPresetLabel}>Presets</span>
            <select
              aria-label="Preset"
              className={styles.presetSelect}
              value=""
              onChange={(event) => {
                if (event.target.value) loadPreset(event.target.value as Preset);
              }}
            >
              <option value="">Presets</option>
              {(Object.keys(presets) as Preset[]).map((preset) => (
                <option key={preset} value={preset}>
                  {preset}
                </option>
              ))}
            </select>
            {(Object.keys(presets) as Preset[]).map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => loadPreset(preset)}
                className={styles.desktopPreset}
              >
                {preset}
              </button>
            ))}
            <button type="button" onClick={() => loadPreset()} className={styles.button}>
              Clear
            </button>
          </div>
          <div className={styles.actions}>
            <button
              type="button"
              onClick={() => setView(view === "preview" ? "code" : "preview")}
              className={styles.button}
            >
              {view === "preview" ? "Show code" : "Show preview"}
            </button>
            <button type="button" onClick={copyCode} className={styles.button}>
              Copy JSX
            </button>
            <span className={styles.copyStatus} role="status">
              {copyStatus}
            </span>
          </div>
        </div>
        <div className={styles.tabs} role="group" aria-label="Prop categories">
          {groups.map((item) => (
            <button
              key={item.label}
              type="button"
              className={styles.tab}
              aria-pressed={item.label === group}
              onClick={() => {
                setGroup(item.label);
                setMode("static");
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className={styles.workspace} data-testid="box-playground-workspace">
          <div className={styles.previewArea}>
            <div className={styles.previewHeader}>
              <strong>{view === "preview" ? "Live preview" : "Generated JSX"}</strong>
              <span className={styles.muted}>
                {Object.keys(values).length + Number(tag !== "div" && !asChild) + Number(asChild)}{" "}
                props
              </span>
            </div>
            {view === "preview" ? (
              <div
                className={styles.previewFrame}
                tabIndex={0}
                role="region"
                aria-label="Live Box preview"
              >
                <div className={styles.canvas}>
                  {asChild ? (
                    <Box {...values} asChild data-testid="box-playground-preview">
                      <ChildTag>{content}</ChildTag>
                    </Box>
                  ) : (
                    <Box {...values} as={tag} data-testid="box-playground-preview">
                      {content}
                    </Box>
                  )}
                </div>
                {values.visuallyHidden && (
                  <p className={styles.muted}>
                    Visually hidden: content remains available to assistive technology.
                  </p>
                )}
              </div>
            ) : (
              <CodeBlock
                code={code}
                className={styles.code}
                testId="box-playground-code"
                preStyle={{ fontSize: 12, padding: 14 }}
              />
            )}
          </div>
          <div className={styles.settings}>
            <div
              className={styles.controls}
              role="region"
              tabIndex={0}
              aria-label={group + " controls"}
            >
              {responsive && (
                <label className={styles.field}>
                  <span>Responsive breakpoint</span>
                  <select
                    aria-label="Responsive breakpoint"
                    value={mode}
                    onChange={(e) => setMode(e.target.value as Mode)}
                  >
                    <option value="static">All widths (static)</option>
                    {BREAKPOINTS.map((bp) => (
                      <option key={bp} value={bp}>
                        {bp}
                      </option>
                    ))}
                  </select>
                  <small className={styles.muted}>
                    Resize the browser to see breakpoint changes.
                  </small>
                </label>
              )}
              {group === "Semantics" && (
                <>
                  <label className={styles.field} data-playground-prop="as">
                    <span>
                      Element <code>as</code>
                    </span>
                    <select
                      aria-label="as"
                      value={tag}
                      onChange={(event) => {
                        setTag(event.target.value as Tag);
                        setCopyStatus("");
                      }}
                    >
                      {TAGS.map((item) => (
                        <option key={item}>{item}</option>
                      ))}
                    </select>
                  </label>
                  <label className={styles.toggle} data-playground-prop="asChild">
                    <input
                      type="checkbox"
                      checked={asChild}
                      onChange={(e) => {
                        setAsChild(e.target.checked);
                        setCopyStatus("");
                      }}
                    />
                    <span>
                      Render as child <code>asChild</code>
                    </span>
                  </label>
                  <label className={styles.field} data-playground-prop="children">
                    <span>
                      Content <code>children</code>
                    </span>
                    <textarea
                      aria-label="children"
                      value={content}
                      onChange={(e) => {
                        setContent(e.target.value);
                        setCopyStatus("");
                      }}
                      rows={2}
                    />
                  </label>
                </>
              )}
              {activeGroup.fields.map(renderField)}
            </div>
          </div>
        </div>
      </Box>
      <p className={styles.description}>
        Fixed and absolute positioning stays in the preview. Responsive props follow browser width.
      </p>
    </section>
  );
}
