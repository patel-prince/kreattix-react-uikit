import { useState } from "react";
import {
  Box,
  Button,
  Flex,
  Stack,
  Textarea,
  type TextareaProps,
  type TextareaRadius,
  type TextareaResize,
  type TextareaSize,
  type TextareaVariant,
} from "@kreattix/react-ui";
import { DemoCard } from "./components/DemoCard";
import { ExampleCode } from "./components/ExampleCode";
import {
  LayoutPlayground,
  jsxProps,
  type PlaygroundGroup,
  type PlaygroundState,
} from "./components/LayoutPlayground";
import { PropsTable, type PropRow } from "./components/PropsTable";

const VARIANTS: TextareaVariant[] = ["outline", "filled", "ghost"];
const SIZES: TextareaSize[] = ["sm", "md", "lg"];
const RADII: TextareaRadius[] = ["none", "sm", "md", "lg"];
const RESIZES: TextareaResize[] = ["none", "vertical", "horizontal", "both"];
const ROWS = [1, 2, 3, 4, 5, 6, 8, 10];

const DEFAULTS: PlaygroundState = {};
const GROUPS: readonly PlaygroundGroup[] = [
  {
    label: "Appearance",
    fields: [
      { key: "variant", options: VARIANTS },
      { key: "size", options: SIZES },
      { key: "radius", options: RADII },
      { key: "fullWidth", options: [true, false] },
    ].map((field) => ({ ...field, responsive: false })),
  },
  {
    label: "Sizing & resize",
    fields: [
      { key: "rows", options: ROWS },
      { key: "cols", options: [10, 20, 30, 40, 50] },
      { key: "resize", options: RESIZES },
      { key: "autoSize", options: [true, false] },
      { key: "minRows", options: ROWS },
      { key: "maxRows", options: ROWS },
    ].map((field) => ({ ...field, responsive: false })),
  },
  {
    label: "Content",
    fields: [
      { key: "placeholder", text: true, placeholder: "Optional hint" },
      { key: "defaultValue", text: true, placeholder: "Optional initial value" },
      { key: "showCount", options: [true, false] },
      { key: "countFormatter", options: ["characters", "remaining"] },
      { key: "aria-label", text: true, placeholder: "Textarea playground" },
    ].map((field) => ({ ...field, responsive: false })),
  },
  {
    label: "State & validation",
    fields: [
      { key: "error", options: [true, false] },
      { key: "success", options: [true, false] },
      { key: "disabled", options: [true, false] },
      { key: "readOnly", options: [true, false] },
      { key: "clearable", options: [true, false] },
      { key: "required", options: [true, false] },
      { key: "minLength", numeric: true },
      { key: "maxLength", numeric: true },
      { key: "aria-invalid", options: [true, false] },
    ].map((field) => ({ ...field, responsive: false })),
  },
  {
    label: "Native textarea",
    fields: [
      { key: "name", text: true },
      { key: "dir", options: ["ltr", "rtl"] },
      { key: "wrap", options: ["soft", "hard", "off"] },
      { key: "autoComplete", text: true },
      {
        key: "inputMode",
        options: ["none", "text", "decimal", "numeric", "tel", "search", "email", "url"],
      },
    ].map((field) => ({ ...field, responsive: false })),
  },
];

const PROPS: readonly PropRow[] = [
  [
    "variant",
    "'outline' | 'filled' | 'ghost'",
    "'outline'",
    "Field background and border treatment.",
  ],
  ["size", "'sm' | 'md' | 'lg'", "'md'", "Text size and padding using the shared scale."],
  ["radius", "'none' | 'sm' | 'md' | 'lg'", "'md'", "Corner radius using shared theme tokens."],
  [
    "rows",
    "number",
    "3",
    "Native visible line count; also used as the autosize minimum when minRows is unset.",
  ],
  ["cols", "number", "20 (native)", "Native approximate visible character width."],
  [
    "resize",
    "'none' | 'vertical' | 'horizontal' | 'both'",
    "'vertical'",
    "Manual resizing direction. autoSize supersedes manual resize.",
  ],
  [
    "autoSize",
    "boolean | { minRows?: number; maxRows?: number }",
    "false",
    "Grow and shrink to the content; optional minimum and maximum row bounds. Scrolls vertically once the maximum is reached.",
  ],
  [
    "showCount",
    "boolean",
    "false",
    "Display current character count, and /maxLength when supplied. The count is associated with the textarea for assistive technology.",
  ],
  [
    "countFormatter",
    "(count: number, maxLength?: number) => ReactNode",
    "Unset",
    "Customize count content when showCount is enabled. Return accessible text; the default remains count / maxLength when a limit is supplied.",
  ],
  [
    "clearable",
    "boolean",
    "false",
    "Show a clear button for a nonempty editable textarea. Hidden when disabled or read-only.",
  ],
  [
    "onClear",
    "() => void",
    "Unset",
    "Optional notification after clearing. Clearing also calls onChange; controlled owners update value through onChange.",
  ],
  [
    "error",
    "boolean",
    "false",
    "Error border/focus and aria-invalid; takes precedence over success.",
  ],
  ["success", "boolean", "false", "Success styling when error is not set."],
  ["fullWidth", "boolean", "false", "Fill available container width."],
  [
    "value",
    "string | number | readonly string[]",
    "Unset",
    "Controlled value; update it in onChange. The owner remains authoritative.",
  ],
  ["defaultValue", "string | number | readonly string[]", "Unset", "Initial uncontrolled value."],
  [
    "onChange",
    "ChangeEventHandler<HTMLTextAreaElement>",
    "Unset",
    "Native change handler, including multiline input.",
  ],
  [
    "placeholder",
    "string",
    "Unset",
    "Optional empty-field hint; not a replacement for an accessible label.",
  ],
  ["disabled", "boolean", "false", "Disable editing, focus and native form submission."],
  [
    "readOnly",
    "boolean",
    "false",
    "Prevent editing while preserving selection and form submission.",
  ],
  ["required", "boolean", "false", "Native required-field validation."],
  ["minLength / maxLength", "number", "Unset", "Native UTF-16 character length constraints."],
  ["name", "string", "Unset", "Native form submission name."],
  ["id", "string", "Unset", "Associate with a visible label or native form."],
  [
    "aria-label",
    "string",
    "Unset",
    "Accessible name when an associated visible label is unavailable.",
  ],
  [
    "aria-describedby",
    "string",
    "Unset",
    "Associate helper text or messages. Character count is appended when showCount is active.",
  ],
  [
    "aria-invalid",
    "boolean | 'grammar' | 'spelling'",
    "Unset",
    "Native validation semantics in addition to automatic error state.",
  ],
  [
    "wrap",
    "'soft' | 'hard' | 'off'",
    "'soft' (native)",
    "Native textarea line wrapping and submission wrapping behavior.",
  ],
  ["dir", "'ltr' | 'rtl' | 'auto'", "Inherited", "Native text direction."],
  ["autoComplete", "string", "Unset", "Native autocomplete hint."],
  ["inputMode", "HTML input mode", "Unset", "Hints which virtual keyboard should open."],
  ["className", "string", "Unset", "Additional class on the native textarea."],
  [
    "style",
    "CSSProperties",
    "Unset",
    "Inline style on the native textarea. Explicit inline sizing can override autosize CSS.",
  ],
  [
    "classNames",
    "{ root?, textarea?, count?, clearBtn? }",
    "Unset",
    "Additional classes for the wrapper, native textarea, count and clear button.",
  ],
  [
    "styles",
    "Partial<Record<TextareaPart, CSSProperties>>",
    "Unset",
    "Inline styles for the named parts; styles.textarea overrides matching native style keys.",
  ],
  ["ref", "Ref<HTMLTextAreaElement>", "Unset", "Ref to the native textarea element."],
];

const COUNT_FORMATTERS = {
  characters: {
    formatter: (count: number, maxLength?: number) =>
      maxLength === undefined ? count + " characters" : count + " of " + maxLength + " characters",
    jsx: '(count, maxLength) => maxLength === undefined ? count + " characters" : count + " of " + maxLength + " characters"',
  },
  remaining: {
    formatter: (count: number, maxLength?: number) =>
      maxLength === undefined
        ? count + " characters"
        : Math.max(0, maxLength - count) + " remaining",
    jsx: '(count, maxLength) => maxLength === undefined ? count + " characters" : Math.max(0, maxLength - count) + " remaining"',
  },
} as const;

function resolveExample(state: PlaygroundState) {
  const {
    "aria-label": ariaLabel,
    autoSize,
    minRows,
    maxRows,
    countFormatter,
    ...selected
  } = state;
  const label =
    typeof ariaLabel === "string" && ariaLabel.trim() ? ariaLabel : "Textarea playground";
  const base: PlaygroundState = { "aria-label": label, ...selected };
  const config = {
    ...(typeof minRows === "number" ? { minRows } : {}),
    ...(typeof maxRows === "number" ? { maxRows } : {}),
  };
  const bounded = autoSize === true && Object.keys(config).length > 0;
  const formatter =
    typeof countFormatter === "string" && countFormatter in COUNT_FORMATTERS
      ? COUNT_FORMATTERS[countFormatter as keyof typeof COUNT_FORMATTERS]
      : undefined;
  const inputProps = {
    ...base,
    ...(autoSize !== undefined ? { autoSize: bounded ? config : autoSize } : {}),
    ...(formatter ? { countFormatter: formatter.formatter } : {}),
  } as TextareaProps;
  const attrs = [jsxProps(base)];
  if (bounded) {
    attrs.push(
      "autoSize={{ " +
        Object.entries(config)
          .map(([key, value]) => key + ": " + value)
          .join(", ") +
        " }}",
    );
  } else if (autoSize !== undefined) attrs.push(jsxProps({ autoSize }));
  if (formatter) attrs.push("countFormatter={" + formatter.jsx + "}");
  return { inputProps, jsx: "<Textarea " + attrs.filter(Boolean).join(" ") + " />" };
}

function exampleCode(states: readonly PlaygroundState[]) {
  return [
    'import { Textarea } from "@kreattix/react-ui";',
    "",
    ...states.map((state) => resolveExample(state).jsx),
  ].join("\n");
}

function TextareaPlayground() {
  const [resetVersion, setResetVersion] = useState(0);
  return (
    <LayoutPlayground
      name="Textarea"
      groups={GROUPS}
      defaults={DEFAULTS}
      labels={[]}
      onReset={() => setResetVersion((version) => version + 1)}
      description="The empty uncontrolled textarea starts with its actual defaults and only an accessible name. Select properties to preview their effects and copy exact JSX. Turn on autoSize before choosing its row bounds. Reset clears typed text and restores native defaults."
      renderPreview={(state) => (
        <Flex w="full" align="center" justify="center" style={{ minHeight: "100%" }}>
          <Textarea
            key={JSON.stringify([resetVersion, state.defaultValue])}
            {...resolveExample(state).inputProps}
            data-testid="textarea-playground-preview"
          />
        </Flex>
      )}
      formatCode={(_, __, state) => exampleCode([state])}
    />
  );
}

type Example = { label: string; state: PlaygroundState };
function examplesFor(prop: string, values: readonly (string | number | boolean)[]): Example[] {
  return values.map((value) => ({
    label: String(value),
    state: { "aria-label": prop + " " + String(value), [prop]: value },
  }));
}

function ExampleGallery({
  title,
  label,
  kind,
  description,
  examples,
  wide = false,
}: {
  title: string;
  label: string;
  kind: string;
  description?: string;
  examples: readonly Example[];
  wide?: boolean;
}) {
  return (
    <section data-kx-textarea-gallery={kind} {...{ ["data-kx-textarea-" + kind]: "" }}>
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>{title}</h2>
      <DemoCard label={label} description={description}>
        <Flex gap={4} wrap="wrap" align="start">
          {examples.map((example) => (
            <Stack
              key={example.label}
              gap={1}
              align="start"
              style={{ minWidth: 0, maxWidth: "100%", width: wide ? "100%" : undefined }}
            >
              <Box as="code" color="muted" style={{ fontSize: 12 }}>
                {example.label}
              </Box>
              <Textarea {...resolveExample(example.state).inputProps} data-demo={example.label} />
            </Stack>
          ))}
        </Flex>
      </DemoCard>
      <ExampleCode code={exampleCode(examples.map((example) => example.state))} />
    </section>
  );
}

function ControlledTextareaExample() {
  const [value, setValue] = useState("Controlled value");
  return (
    <Textarea
      aria-label="Controlled textarea"
      value={value}
      onChange={(event) => setValue(event.target.value)}
      showCount
      clearable
      data-demo="controlled"
    />
  );
}

const CONTROLLED_CODE = [
  'import { useState } from "react";',
  'import { Textarea } from "@kreattix/react-ui";',
  "",
  "function ControlledTextareaExample() {",
  '  const [value, setValue] = useState("Controlled value");',
  "  return (",
  "    <Textarea",
  '      aria-label="Controlled textarea"',
  "      value={value}",
  "      onChange={(event) => setValue(event.target.value)}",
  "      showCount",
  "      clearable",
  "    />",
  "  );",
  "}",
].join("\n");

function ClearNotificationExample() {
  const [clears, setClears] = useState(0);
  return (
    <Stack gap={2} align="start">
      <Textarea
        aria-label="Textarea with clear notification"
        defaultValue="Clear me"
        clearable
        onClear={() => setClears((count) => count + 1)}
        data-demo="onClear"
      />
      <p aria-live="polite">Clear actions: {clears}</p>
    </Stack>
  );
}

const CLEAR_NOTIFICATION_CODE = [
  'import { useState } from "react";',
  'import { Stack, Textarea } from "@kreattix/react-ui";',
  "",
  "function ClearNotificationExample() {",
  "  const [clears, setClears] = useState(0);",
  "  return (",
  '    <Stack gap={2} align="start">',
  '      <Textarea aria-label="Textarea with clear notification" defaultValue="Clear me" clearable onClear={() => setClears((count) => count + 1)} />',
  '      <p aria-live="polite">Clear actions: {clears}</p>',
  "    </Stack>",
  "  );",
  "}",
].join("\n");

export function TextareaPage() {
  return (
    <Stack gap={8}>
      <TextareaPlayground />
      <ExampleGallery
        title="Basic Usage"
        label="Default Textarea"
        kind="default"
        description="A native textarea with three rows, vertical resize, and no placeholder, value or optional visual override."
        examples={[{ label: "Default", state: { "aria-label": "Default textarea" } }]}
      />
      <ExampleGallery
        title="Variants"
        label="Three variants"
        kind="variants"
        description="Each example changes only variant; all other props use their defaults."
        examples={examplesFor("variant", VARIANTS)}
      />
      <ExampleGallery
        title="Sizes"
        label="Typography & padding"
        kind="sizes"
        examples={examplesFor("size", SIZES)}
      />
      <ExampleGallery
        title="Radius"
        label="Corner radius"
        kind="radius"
        examples={examplesFor("radius", RADII)}
      />
      <ExampleGallery
        title="Rows & Columns"
        label="Native dimensions"
        kind="dimensions"
        description="Set rows for the visible line count and cols for the approximate native character width."
        examples={[
          { label: "rows", state: { "aria-label": "Five-row textarea", rows: 5 } },
          { label: "cols", state: { "aria-label": "Thirty-column textarea", cols: 30 } },
        ]}
      />
      <ExampleGallery
        title="Resize"
        label="Manual resizing"
        kind="resize"
        wide
        description="Drag the native resize handle to try each direction; none disables resizing."
        examples={examplesFor("resize", RESIZES)}
      />
      <ExampleGallery
        title="Auto Size"
        label="Automatic height"
        kind="autosize"
        wide
        description="Type and delete lines to grow or shrink the field. autoSize supersedes manual resize. Without a maximum it can keep growing; with maxRows it scrolls when the maximum is reached."
        examples={[
          { label: "autoSize", state: { "aria-label": "Autosizing textarea", autoSize: true } },
          {
            label: "bounded",
            state: {
              "aria-label": "Bounded autosizing textarea",
              autoSize: true,
              minRows: 2,
              maxRows: 4,
            },
          },
        ]}
      />
      <ExampleGallery
        title="Character Count"
        label="Live count"
        kind="count"
        description="showCount tracks the native value while typing. Supplying maxLength displays the limit; the count uses the same UTF-16 length as the native maxLength."
        examples={[
          {
            label: "showCount",
            state: {
              "aria-label": "Textarea with character count",
              showCount: true,
              defaultValue: "Kreattix",
            },
          },
          {
            label: "maxLength",
            state: {
              "aria-label": "Textarea with character limit",
              showCount: true,
              defaultValue: "Kreattix",
              maxLength: 20,
            },
          },
        ]}
      />
      <ExampleGallery
        title="Count Formatter"
        label="Custom accessible count text"
        kind="formatter"
        description="countFormatter customizes the count display when showCount is enabled. Return accessible text; native maxLength behavior remains unchanged."
        examples={[
          {
            label: "characters",
            state: {
              "aria-label": "Formatted character count",
              showCount: true,
              defaultValue: "Kreattix",
              maxLength: 20,
              countFormatter: "characters",
            },
          },
          {
            label: "remaining",
            state: {
              "aria-label": "Remaining character count",
              showCount: true,
              defaultValue: "Kreattix",
              maxLength: 20,
              countFormatter: "remaining",
            },
          },
        ]}
      />
      <ExampleGallery
        title="Clearable"
        label="Clear an editable value"
        kind="clearable"
        description="The clear button is shown only for a nonempty editable textarea. Clearing triggers onChange and optionally onClear, then restores focus."
        examples={[
          {
            label: "clearable",
            state: {
              "aria-label": "Clearable textarea",
              clearable: true,
              defaultValue: "Clear me",
            },
          },
        ]}
      />
      <section data-kx-textarea-onclear="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Clear Notification</h2>
        <DemoCard
          label="Optional onClear callback"
          description="onClear is optional. The native value and count update without it; use this callback for additional app behavior."
        >
          <ClearNotificationExample />
        </DemoCard>
        <ExampleCode code={CLEAR_NOTIFICATION_CODE} />
      </section>
      <ExampleGallery
        title="Status"
        label="Validation styling"
        kind="status"
        description="Error sets aria-invalid and takes precedence over success. Provide associated error text when needed."
        examples={[
          { label: "error", state: { "aria-label": "Error textarea", error: true } },
          { label: "success", state: { "aria-label": "Success textarea", success: true } },
        ]}
      />
      <ExampleGallery
        title="Disabled"
        label="Disabled control"
        kind="disabled"
        examples={[
          { label: "disabled", state: { "aria-label": "Disabled textarea", disabled: true } },
        ]}
      />
      <ExampleGallery
        title="Read Only"
        label="Selectable but not editable"
        kind="readonly"
        examples={[
          {
            label: "readOnly",
            state: {
              "aria-label": "Read-only textarea",
              readOnly: true,
              defaultValue: "Read-only value",
            },
          },
        ]}
      />
      <ExampleGallery
        title="Full Width"
        label="Fill available width"
        kind="fullwidth"
        wide
        examples={[
          { label: "fullWidth", state: { "aria-label": "Full-width textarea", fullWidth: true } },
        ]}
      />
      <ExampleGallery
        title="Placeholder & Initial Value"
        label="Content"
        kind="content"
        examples={[
          {
            label: "placeholder",
            state: {
              "aria-label": "Textarea with placeholder",
              placeholder: "Write a description",
            },
          },
          {
            label: "defaultValue",
            state: {
              "aria-label": "Textarea with initial value",
              defaultValue: "Initial description",
            },
          },
        ]}
      />
      <section data-kx-textarea-controlled="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Controlled Value</h2>
        <DemoCard
          label="Owner-managed state"
          description="Typing and clearing both notify onChange; the owner updates value and the count follows the accepted value. onClear is optional."
        >
          <ControlledTextareaExample />
        </DemoCard>
        <ExampleCode code={CONTROLLED_CODE} />
      </section>
      <section data-kx-textarea-reset="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Native Form Reset</h2>
        <DemoCard
          label="Reset an uncontrolled textarea"
          description="Type multiline text, then reset the form. The value, count and automatic height return to their initial state."
        >
          <form>
            <Stack gap={3} align="start">
              <Textarea
                aria-label="Resettable textarea"
                name="description"
                defaultValue="Initial value"
                showCount
                autoSize={{ minRows: 2, maxRows: 4 }}
                data-demo="reset"
              />
              <Button type="reset">Reset form</Button>
            </Stack>
          </form>
        </DemoCard>
        <ExampleCode
          code={`import { Button, Stack, Textarea } from "@kreattix/react-ui";\n\n<form>\n  <Stack gap={3} align="start">\n    <Textarea aria-label="Resettable textarea" name="description" defaultValue="Initial value" showCount autoSize={{ minRows: 2, maxRows: 4 }} />\n    <Button type="reset">Reset form</Button>\n  </Stack>\n</form>`}
        />
      </section>
      <ExampleGallery
        title="Native Textarea Props"
        label="Native constraints and behavior"
        kind="native"
        description="All standard native textarea attributes and event handlers are supported."
        examples={[
          { label: "required", state: { "aria-label": "Required textarea", required: true } },
          { label: "maxLength", state: { "aria-label": "Five-character textarea", maxLength: 5 } },
          { label: "wrap", state: { "aria-label": "Hard-wrapped textarea", wrap: "hard" } },
          { label: "dir", state: { "aria-label": "Right-to-left textarea", dir: "rtl" } },
        ]}
      />
      <section data-kx-textarea-slots="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Named Styling Parts</h2>
        <DemoCard
          label="classNames"
          description="Assign your own CSS hooks to the root, native textarea, count and clear button. showCount and clearable make the optional parts visible in this example."
        >
          <Textarea
            aria-label="Textarea with named classes"
            defaultValue="Custom classes"
            showCount
            clearable
            classNames={{
              root: "custom-root",
              textarea: "custom-textarea",
              count: "custom-count",
              clearBtn: "custom-clear",
            }}
            data-demo="classNames"
          />
        </DemoCard>
        <ExampleCode
          code={`import { Textarea } from "@kreattix/react-ui";\n\n<Textarea\n  aria-label="Textarea with named classes"\n  defaultValue="Custom classes"\n  showCount\n  clearable\n  classNames={{ root: "custom-root", textarea: "custom-textarea", count: "custom-count", clearBtn: "custom-clear" }}\n/>`}
        />
        <DemoCard
          label="styles"
          description="Apply inline styles to the same named parts. Existing className and style still apply to the native textarea."
        >
          <Textarea
            aria-label="Textarea with named styles"
            defaultValue="Custom styles"
            showCount
            clearable
            styles={{
              root: { gap: 8 },
              textarea: { fontWeight: 500 },
              count: { fontWeight: 600 },
              clearBtn: { borderRadius: "var(--kx-radius-full)" },
            }}
            data-demo="styles"
          />
        </DemoCard>
        <ExampleCode
          code={`import { Textarea } from "@kreattix/react-ui";\n\n<Textarea\n  aria-label="Textarea with named styles"\n  defaultValue="Custom styles"\n  showCount\n  clearable\n  styles={{ root: { gap: 8 }, textarea: { fontWeight: 500 }, count: { fontWeight: 600 }, clearBtn: { borderRadius: "var(--kx-radius-full)" } }}\n/>`}
        />
      </section>
      <PropsTable
        title="Textarea props"
        rows={PROPS}
        description={
          <>
            Textarea uses a native multiline control and preserves native form and event behavior.
            Prefer an associated visible label; use aria-label when needed. ThemeProvider can set{" "}
            <code>components.Textarea.defaultProps</code>.
          </>
        }
      />
    </Stack>
  );
}
