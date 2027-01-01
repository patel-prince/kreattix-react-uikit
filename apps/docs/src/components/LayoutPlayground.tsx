import { useState, type ReactNode } from "react";
import { Box } from "@kreattix/react-ui";
import { CodeBlock } from "./CodeBlock";
import styles from "./Playground.module.css";

const BREAKPOINTS = ["xs", "sm", "md", "lg", "xl"] as const;
type Breakpoint = (typeof BREAKPOINTS)[number];
type Mode = "static" | Breakpoint;
type Scalar = string | number | boolean;
type Value = Scalar | Partial<Record<Breakpoint, Scalar>>;
export type PlaygroundState = Record<string, Value>;
const EMPTY_STATE: PlaygroundState = {};
type Field = {
  key: string;
  options?: readonly Scalar[];
  numeric?: boolean;
  allowNegative?: boolean;
  text?: boolean;
  placeholder?: string;
  responsive?: boolean;
};
export type PlaygroundGroup = { label: string; item?: boolean; fields: readonly Field[] };
function valueAt(value: Value | undefined, mode: Mode): Scalar | undefined {
  if (typeof value === "object" && value !== null)
    return mode === "static" ? undefined : value[mode];
  return mode === "static" ? value : mode === "xs" ? value : undefined;
}
function updateValue(
  state: PlaygroundState,
  key: string,
  mode: Mode,
  value: Scalar | undefined,
): PlaygroundState {
  const next = { ...state };
  if (mode === "static") {
    if (value === undefined) delete next[key];
    else next[key] = value;
  } else {
    const previous = next[key];
    const map: Partial<Record<Breakpoint, Scalar>> =
      typeof previous === "object"
        ? { ...previous }
        : previous === undefined
          ? {}
          : { xs: previous };
    if (value === undefined) delete map[mode];
    else map[mode] = value;
    if (Object.keys(map).length) next[key] = map;
    else delete next[key];
  }
  return next;
}
export function jsxProps(state: PlaygroundState) {
  return Object.entries(state)
    .map(([key, value]) => {
      if (typeof value === "string")
        return /["\\&<>\r\n]/.test(value)
          ? key + "={" + JSON.stringify(value) + "}"
          : key + "=" + JSON.stringify(value);
      if (value === true) return key;
      if (typeof value === "object")
        return (
          key +
          "={{ " +
          BREAKPOINTS.filter((bp) => value[bp] !== undefined)
            .map((bp) => bp + ": " + JSON.stringify(value[bp]))
            .join(", ") +
          " }}"
        );
      return key + "={" + String(value) + "}";
    })
    .join(" ");
}
export function LayoutPlayground({
  name,
  groups,
  defaults,
  itemDefaults = EMPTY_STATE,
  labels,
  renderPreview,
  description,
  formatCode,
  onReset,
}: {
  name:
    | "Grid"
    | "Flex"
    | "Stack"
    | "Container"
    | "Row"
    | "Divider"
    | "Text"
    | "Heading"
    | "Display"
    | "Label"
    | "Button"
    | "ButtonGroup"
    | "IconButton"
    | "Input"
    | "InputPassword"
    | "InputOTP"
    | "InputNumber"
    | "Textarea"
    | "Select"
    | "Checkbox"
    | "Switch"
    | "Form"
    | "Field"
    | "Tooltip"
    | "Menu"
    | "Tabs"
    | "Modal"
    | "Drawer";
  groups: readonly PlaygroundGroup[];
  defaults: PlaygroundState;
  itemDefaults?: PlaygroundState;
  labels: readonly string[];
  renderPreview: (root: PlaygroundState, item: PlaygroundState) => ReactNode;
  description?: string;
  formatCode?: (rootAttrs: string, itemAttrs: string, root: PlaygroundState) => string;
  onReset?: () => void;
}) {
  const key = name.toLowerCase();
  const hasResponsiveFields = groups.some((group) =>
    group.fields.some((field) => field.responsive !== false),
  );
  const [root, setRoot] = useState<PlaygroundState>(defaults);
  const [item, setItem] = useState<PlaygroundState>(itemDefaults);
  const [group, setGroup] = useState(groups[0].label);
  const [mode, setMode] = useState<Mode>("static");
  const [view, setView] = useState<"preview" | "code">("preview");
  const [copyStatus, setCopyStatus] = useState("");
  const current = groups.find((value) => value.label === group) ?? groups[0];
  const hasItems = name === "Flex" || name === "Grid" || name === "Row";
  const childTag = hasItems ? name + ".Item" : "Box";
  const itemAttrs = jsxProps(item),
    rootAttrs = jsxProps(root);
  const code =
    formatCode?.(rootAttrs, itemAttrs, root) ??
    [
      `import { ${hasItems ? name : "Box, " + name} } from "@kreattix/react-ui";`,
      "",
      `<${name}${rootAttrs ? " " + rootAttrs : ""} bg="surface" border radius="md" p={2} style={{ minHeight: 160 }}>`,
      ...labels.map(
        (label) =>
          `  <${childTag}${hasItems && label === "B" && itemAttrs ? " " + itemAttrs : ""} bg="primary-subtle" border radius="xs" p={3}>${label}</${childTag}>`,
      ),
      `</${name}>`,
    ].join("\n");
  const selectField = (field: Field, text: string) => {
    const scope = field.responsive === false ? "static" : mode;
    let value: Scalar | undefined;
    if (text !== "") {
      if (field.numeric) {
        const n = Number(text);
        if (
          !Number.isFinite(n) ||
          (field.key === "order" ? !Number.isInteger(n) : !field.allowNegative && n < 0)
        )
          return;
        value = n;
      } else if (field.text) value = text;
      else value = field.options?.find((option) => String(option) === text);
    }
    (current.item ? setItem : setRoot)((old) => updateValue(old, field.key, scope, value));
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopyStatus("Copied!");
    } catch {
      setCopyStatus("Could not copy");
    }
  };
  return (
    <section className={styles.playground} {...{ [`data-kx-${key}-playground`]: "" }}>
      <h2 className={styles.heading}>Playground</h2>
      <p className={styles.description}>
        {description ??
          "Try all " +
            name +
            (hasItems ? " and " + name + ".Item" : "") +
            " props. Edit a breakpoint, preview the layout and copy the exact JSX."}
      </p>
      <Box border radius="lg" overflow="hidden" bg="surface">
        <div className={styles.toolbar}>
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.button}
              onClick={() => {
                setRoot(defaults);
                setItem(itemDefaults);
                setMode("static");
                setCopyStatus("");
                onReset?.();
              }}
            >
              Reset
            </button>
            {hasResponsiveFields && (
              <label className={styles.muted}>
                Breakpoint{" "}
                <select
                  aria-label={name + " breakpoint"}
                  className={styles.button}
                  value={mode}
                  onChange={(event) => setMode(event.target.value as Mode)}
                >
                  <option value="static">Static</option>
                  {BREAKPOINTS.map((bp) => (
                    <option key={bp} value={bp}>
                      {bp}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.button}
              onClick={() => setView(view === "preview" ? "code" : "preview")}
            >
              {view === "preview" ? "Show Code" : "Show Preview"}
            </button>
            <button type="button" className={styles.button} onClick={copy}>
              Copy JSX
            </button>
            <span role="status" className={styles.copyStatus}>
              {copyStatus}
            </span>
          </div>
        </div>
        <div className={styles.tabs} role="group" aria-label={name + " prop categories"}>
          {groups.map((option) => (
            <button
              type="button"
              key={option.label}
              className={styles.tab}
              aria-pressed={group === option.label}
              onClick={() => setGroup(option.label)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <div className={styles.workspace} data-testid={key + "-playground-workspace"}>
          <div className={styles.previewArea}>
            <div className={styles.previewHeader}>
              <strong>{view === "preview" ? "Live preview" : "Generated JSX"}</strong>
              {hasItems && <span className={styles.muted}>Item B is configurable</span>}
            </div>
            {view === "preview" ? (
              <div
                className={styles.previewFrame}
                role="region"
                tabIndex={0}
                aria-label={"Live " + name + " preview"}
              >
                {renderPreview(root, item)}
              </div>
            ) : (
              <CodeBlock
                code={code}
                className={styles.code}
                testId={key + "-playground-code"}
                preStyle={{ padding: 14, fontSize: 12 }}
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
              {current.fields.map((field) => {
                const scope = field.responsive === false ? "static" : mode;
                const value = valueAt((current.item ? item : root)[field.key], scope);
                return (
                  <label key={field.key} className={styles.field}>
                    <span>
                      {field.key}
                      {field.responsive === false ? " (static)" : ""}
                    </span>
                    {field.text ? (
                      <input
                        aria-label={field.key}
                        type="text"
                        value={value === undefined ? "" : String(value)}
                        placeholder={field.placeholder ?? "CSS track list"}
                        onChange={(event) => selectField(field, event.target.value)}
                      />
                    ) : field.numeric ? (
                      <input
                        aria-label={field.key}
                        type="number"
                        min={field.key === "order" || field.allowNegative ? undefined : 0}
                        step={field.key === "order" ? 1 : "any"}
                        value={value === undefined ? "" : String(value)}
                        placeholder="Unset"
                        onChange={(event) => selectField(field, event.target.value)}
                      />
                    ) : (
                      <select
                        aria-label={field.key}
                        value={value === undefined ? "" : String(value)}
                        onChange={(event) => selectField(field, event.target.value)}
                      >
                        <option value="">Unset</option>
                        {field.options?.map((option) => (
                          <option key={String(option)} value={String(option)}>
                            {String(option)}
                          </option>
                        ))}
                      </select>
                    )}
                    {scope !== "static" && (
                      <span className={styles.responsiveValues}>
                        {scope} breakpoint {value === undefined ? "(inherits previous value)" : ""}
                      </span>
                    )}
                  </label>
                );
              })}
            </div>
          </div>
        </div>
      </Box>
    </section>
  );
}
