import { useState } from "react";
import { Box, Flex, type FlexOwnProps, type FlexItemOwnProps } from "@kreattix/react-ui";
import { ALIGNS, DIRECTIONS, GAPS, JUSTIFIES, WRAPS } from "./FlexExampleTokens";
import { CodeBlock } from "./CodeBlock";
import styles from "./Playground.module.css";

const BREAKPOINTS = ["xs", "sm", "md", "lg", "xl"] as const;
type Breakpoint = (typeof BREAKPOINTS)[number];
type Mode = "static" | Breakpoint;
type Scalar = string | number | boolean;
type Value = Scalar | Partial<Record<Breakpoint, Scalar>>;
type State = Record<string, Value>;
type Field = {
  key: keyof FlexOwnProps | keyof FlexItemOwnProps;
  options?: readonly Scalar[];
  numeric?: boolean;
  responsive?: boolean;
};
const BASIS = [
  ...Array.from({ length: 11 }, (_, i) => i),
  ...Array.from({ length: 10 }, (_, i) => (i + 1) * 100),
  "xs",
  "sm",
  "md",
  "lg",
  "xl",
  "2xl",
  "auto",
  "full",
  "25%",
  "50%",
  "75%",
];
const GROUPS: readonly { label: string; item?: boolean; fields: readonly Field[] }[] = [
  {
    label: "Layout",
    fields: [
      { key: "direction", options: DIRECTIONS },
      { key: "align", options: ALIGNS },
      { key: "justify", options: JUSTIFIES },
      { key: "alignContent", options: [...JUSTIFIES, "stretch"] },
      { key: "wrap", options: WRAPS },
      { key: "inline", options: [true, false], responsive: false },
    ],
  },
  {
    label: "Gap",
    fields: [
      { key: "gap", options: GAPS },
      { key: "rowGap", options: GAPS },
      { key: "columnGap", options: GAPS },
    ],
  },
  {
    label: "Flex.Item",
    item: true,
    fields: [
      { key: "grow", numeric: true },
      { key: "shrink", numeric: true },
      { key: "basis", options: BASIS },
      { key: "alignSelf", options: ["auto", ...ALIGNS] },
      { key: "order", numeric: true, responsive: false },
    ],
  },
];
const DEFAULTS: State = { direction: "row", align: "center", gap: 3 };
function valueAt(value: Value | undefined, mode: Mode): Scalar | undefined {
  if (typeof value === "object" && value !== null)
    return mode === "static" ? undefined : value[mode];
  return mode === "static" ? value : mode === "xs" ? value : undefined;
}
function updateValue(state: State, key: string, mode: Mode, value: Scalar | undefined): State {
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
function jsxProps(state: State) {
  return Object.entries(state)
    .map(([key, value]) => {
      if (typeof value === "string") return key + "=" + JSON.stringify(value);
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
export function FlexPlayground() {
  const [root, setRoot] = useState<State>(DEFAULTS);
  const [item, setItem] = useState<State>({});
  const [group, setGroup] = useState("Layout");
  const [mode, setMode] = useState<Mode>("static");
  const [view, setView] = useState<"preview" | "code">("preview");
  const [copyStatus, setCopyStatus] = useState("");
  const current = GROUPS.find((value) => value.label === group) ?? GROUPS[0];
  const itemAttrs = jsxProps(item),
    rootAttrs = jsxProps(root);
  const code = [
    'import { Flex } from "@kreattix/react-ui";',
    "",
    `<Flex${rootAttrs ? " " + rootAttrs : ""} bg="surface" border radius="md" p={2} style={{ minHeight: 160 }}>`,
    ...["A", "B", "C"].map(
      (label) =>
        `  <Flex.Item${label === "B" && itemAttrs ? " " + itemAttrs : ""} bg="primary-subtle" border radius="xs" p={3}>${label}</Flex.Item>`,
    ),
    "</Flex>",
  ].join("\n");
  const selectField = (field: Field, text: string) => {
    const scope = field.responsive === false ? "static" : mode;
    let value: Scalar | undefined;
    if (text !== "") {
      if (field.numeric) {
        const n = Number(text);
        if (!Number.isFinite(n) || (field.key === "order" ? !Number.isInteger(n) : n < 0)) return;
        value = n;
      } else value = field.options?.find((option) => String(option) === text);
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
    <section className={styles.playground} data-kx-flex-playground="">
      <h2 className={styles.heading}>Playground</h2>
      <p className={styles.description}>
        Try all Flex and Flex.Item props. Edit a breakpoint, preview the layout and copy the exact
        JSX.
      </p>
      <Box border radius="lg" overflow="hidden" bg="surface">
        <div className={styles.toolbar}>
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.button}
              onClick={() => {
                setRoot(DEFAULTS);
                setItem({});
                setMode("static");
                setCopyStatus("");
              }}
            >
              Reset
            </button>
            <label className={styles.muted}>
              Breakpoint{" "}
              <select
                aria-label="Flex breakpoint"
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
        <div className={styles.tabs} role="group" aria-label="Flex prop categories">
          {GROUPS.map((groupOption) => (
            <button
              type="button"
              key={groupOption.label}
              className={styles.tab}
              aria-pressed={group === groupOption.label}
              onClick={() => setGroup(groupOption.label)}
            >
              {groupOption.label}
            </button>
          ))}
        </div>
        <div className={styles.workspace} data-testid="flex-playground-workspace">
          <div className={styles.previewArea}>
            <div className={styles.previewHeader}>
              <strong>{view === "preview" ? "Live preview" : "Generated JSX"}</strong>
              <span className={styles.muted}>Item B is configurable</span>
            </div>
            {view === "preview" ? (
              <div
                className={styles.previewFrame}
                role="region"
                tabIndex={0}
                aria-label="Live Flex preview"
              >
                <Flex
                  {...(root as FlexOwnProps)}
                  bg="surface"
                  border
                  radius="md"
                  p={2}
                  style={{ minHeight: 160 }}
                  data-testid="flex-playground-preview"
                >
                  {["A", "B", "C"].map((label) => (
                    <Flex.Item
                      key={label}
                      {...(label === "B" ? (item as FlexItemOwnProps) : {})}
                      bg="primary-subtle"
                      border
                      radius="xs"
                      p={3}
                      data-playground-item={label}
                    >
                      {label}
                    </Flex.Item>
                  ))}
                </Flex>
              </div>
            ) : (
              <CodeBlock
                code={code}
                className={styles.code}
                testId="flex-playground-code"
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
                    {field.numeric ? (
                      <input
                        aria-label={field.key}
                        type="number"
                        min={field.key === "order" ? undefined : 0}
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
