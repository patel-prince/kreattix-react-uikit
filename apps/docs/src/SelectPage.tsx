import { useState } from "react";
import { Code, Star } from "@kreattix/icons";
import {
  Box,
  Button,
  Flex,
  Select,
  Stack,
  type SelectOption,
  type SelectCommonProps,
  type SelectOptionEntry,
  type SelectRadius,
  type SelectSize,
  type SelectVariant,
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

const OPTIONS: readonly SelectOption[] = [
  { value: "react", label: "React" },
  { value: "vue", label: "Vue" },
  { value: "svelte", label: "Svelte" },
  { value: "solid", label: "Solid" },
  { value: "angular", label: "Angular", disabled: true },
];
const VARIANTS: readonly SelectVariant[] = ["outline", "filled", "ghost"];
const SIZES: readonly SelectSize[] = ["sm", "md", "lg"];
const RADII: readonly SelectRadius[] = ["none", "sm", "md", "lg"];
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
    label: "Content",
    fields: [
      { key: "placeholder", text: true, placeholder: "Select..." },
      { key: "defaultValue", options: ["react", "vue", "svelte", "solid"] },
      { key: "multiple", options: [true, false] },
      { key: "maxVisibleValues", numeric: true },
      { key: "minSelectedValues", numeric: true },
      { key: "maxSelectedValues", numeric: true },
      { key: "clearable", options: [true, false] },
      { key: "dir", options: ["ltr", "rtl"] },
    ].map((field) => ({ ...field, responsive: false })),
  },
  {
    label: "State & form",
    fields: [
      { key: "error", options: [true, false] },
      { key: "success", options: [true, false] },
      { key: "disabled", options: [true, false] },
      { key: "readOnly", options: [true, false] },
      { key: "required", options: [true, false] },
      { key: "name", text: true, placeholder: "framework" },
    ].map((field) => ({ ...field, responsive: false })),
  },
];

const PROPS: readonly PropRow[] = [
  [
    "options",
    "readonly (SelectOption | SelectOptionGroup)[]",
    "Required",
    "Flat or grouped options. Each option has a unique nonempty string value, string label, optional disabled flag and decorative icon.",
  ],
  [
    "value",
    "string | null | readonly string[]",
    "Unset",
    "Controlled single value or multiple array; null/[] clears. The parent owns updates.",
  ],
  [
    "defaultValue",
    "string | null | readonly string[]",
    "null",
    "Initial uncontrolled string or multiple array; native form reset restores the default.",
  ],
  [
    "onValueChange",
    "((value: string) => void) | ((value: string | null) => void) | ((value: string[]) => void)",
    "Unset",
    "Single selection emits string; clearable single also emits null; multiple emits string[].",
  ],
  [
    "multiple",
    "boolean",
    "false",
    "Select several options; selected labels are summarized in the trigger.",
  ],
  [
    "maxVisibleValues",
    "number (multiple only)",
    "1",
    "Show up to this many selected labels, then +N. Zero shows total selected; finite values are floored and clamped to zero, non-finite values use 1. Selection is not limited.",
  ],
  [
    "minSelectedValues",
    "number (multiple only)",
    "0",
    "Minimum count for native validity. Editing and clear remain possible below the minimum; a message describes the invalid selection.",
  ],
  [
    "maxSelectedValues",
    "number (multiple only)",
    "Unlimited",
    "Cap on additional selections. At the cap, unselected options are disabled; existing selections can be removed. Controlled excess values are invalid, not truncated. Finite counts floor/clamp to zero; contradictory min is capped at max.",
  ],
  [
    "clearable",
    "boolean",
    "false",
    "Show an accessible clear action when selection is nonempty and editable.",
  ],
  [
    "onClear",
    "() => void",
    "Unset",
    "Called with onValueChange when the clear control is activated.",
  ],
  [
    "renderOption",
    "(option: SelectOption) => ReactNode",
    "Unset",
    "Render noninteractive option details; label remains the accessible and typeahead text.",
  ],
  ["placeholder", "string", "'Select...'", "Displayed when no option is selected."],
  ["variant", "'outline' | 'filled' | 'ghost'", "'outline'", "Visual treatment of the trigger."],
  [
    "size",
    "'sm' | 'md' | 'lg'",
    "'md'",
    "Trigger minimum height: 32, 38 or 44px at default scale.",
  ],
  ["radius", "'none' | 'sm' | 'md' | 'lg'", "'md'", "Trigger corner radius."],
  ["error", "boolean", "false", "Error border and aria-invalid; takes precedence over success."],
  ["success", "boolean", "false", "Success border."],
  [
    "disabled",
    "boolean",
    "false",
    "Prevents interaction and excludes the field from form submission.",
  ],
  ["readOnly", "boolean", "false", "Preserves the value but prevents choosing a different option."],
  ["required", "boolean", "false", "Requires a value for native form submission."],
  ["fullWidth", "boolean", "false", "Fill the available container width."],
  ["name", "string", "Unset", "Serializes the selected value in native form submission."],
  ["form", "string", "Unset", "ID of an associated native form."],
  ["autoComplete", "string", "Unset", "Native autofill hint."],
  ["id", "string", "Unset", "Trigger ID for an associated label."],
  ["dir", "'ltr' | 'rtl' | 'auto'", "Inherited", "Logical text and popup direction."],
  ["ref", "Ref<HTMLButtonElement>", "Unset", "Reference to the native trigger button."],
  ["aria-label", "string", "Unset", "Accessible name when no visible label is supplied."],
  ["aria-labelledby", "string", "Unset", "IDs of elements naming the control."],
  ["aria-describedby", "string", "Unset", "IDs of supporting descriptions."],
  [
    "aria-invalid",
    "boolean | 'true' | 'false' | 'grammar' | 'spelling'",
    "Unset",
    "Explicit accessibility validation state.",
  ],
  ["className", "string", "Unset", "Additional trigger class."],
  [
    "classNames",
    "{ trigger, value, popup, item }",
    "Unset",
    "Optional classes for individual parts.",
  ],
  ["style", "CSSProperties", "Unset", "Inline trigger styles."],
];

const OPTIONS_CODE = [
  "const options = [",
  ...OPTIONS.map((option) => "  " + JSON.stringify(option) + ","),
  "];",
].join("\n");

function SelectPlayground() {
  const [resetKey, setResetKey] = useState(0);
  return (
    <LayoutPlayground
      name="Select"
      groups={GROUPS}
      defaults={DEFAULTS}
      labels={[]}
      description="Start with the package defaults, choose an option, explore appearance and native form state, then copy the exact JSX. Selection is uncontrolled; changing the initial value resets it."
      onReset={() => setResetKey((n) => n + 1)}
      renderPreview={(state) => {
        const {
          multiple,
          defaultValue,
          maxVisibleValues,
          minSelectedValues,
          maxSelectedValues,
          ...rest
        } = state;
        const common = {
          ...(rest as Partial<SelectCommonProps>),
          options: OPTIONS,
          "aria-label": "Framework",
        };
        const initial = typeof defaultValue === "string" ? defaultValue : undefined;
        const key = resetKey + ":" + String(multiple ?? "") + ":" + String(initial ?? "");
        return (
          <Box minW={0} w={state.fullWidth ? "full" : undefined}>
            {multiple === true ? (
              <Select
                {...common}
                key={key}
                multiple
                maxVisibleValues={
                  typeof maxVisibleValues === "number" ? maxVisibleValues : undefined
                }
                minSelectedValues={
                  typeof minSelectedValues === "number" ? minSelectedValues : undefined
                }
                maxSelectedValues={
                  typeof maxSelectedValues === "number" ? maxSelectedValues : undefined
                }
                defaultValue={initial ? [initial] : undefined}
              />
            ) : (
              <Select
                {...common}
                key={key}
                multiple={multiple === false ? false : undefined}
                defaultValue={initial}
              />
            )}
          </Box>
        );
      }}
      formatCode={(_, __, state) => {
        const {
          multiple,
          defaultValue,
          maxVisibleValues,
          minSelectedValues,
          maxSelectedValues,
          ...rest
        } = state;
        const attrs = [
          jsxProps(rest),
          multiple === true ? "multiple" : multiple === false ? "multiple={false}" : "",
          multiple === true && typeof maxVisibleValues === "number"
            ? jsxProps({ maxVisibleValues })
            : "",
          multiple === true && typeof minSelectedValues === "number"
            ? jsxProps({ minSelectedValues })
            : "",
          multiple === true && typeof maxSelectedValues === "number"
            ? jsxProps({ maxSelectedValues })
            : "",
          typeof defaultValue === "string"
            ? multiple === true
              ? "defaultValue={" + JSON.stringify([defaultValue]) + "}"
              : jsxProps({ defaultValue })
            : "",
        ]
          .filter(Boolean)
          .join(" ");
        return (
          'import { Select } from "@kreattix/react-ui";\n\n' +
          OPTIONS_CODE +
          '\n\n<Select options={options} aria-label="Framework"' +
          (attrs ? " " + attrs : "") +
          " />"
        );
      }}
    />
  );
}

function ControlledExample() {
  const [value, setValue] = useState<string | null>("vue");
  return (
    <Flex gap={2} align="center" wrap="wrap">
      <Select
        options={OPTIONS}
        value={value}
        onValueChange={setValue}
        aria-label="Controlled framework"
      />
      <Button variant="outline" color="neutral" onClick={() => setValue(null)}>
        Clear selection
      </Button>
    </Flex>
  );
}

function NativeFormExample() {
  const [submitted, setSubmitted] = useState("");
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(String(new FormData(event.currentTarget).get("framework") ?? ""));
      }}
      onReset={() => setSubmitted("")}
    >
      <Stack gap={3}>
        <label htmlFor="select-native">Framework (required)</label>
        <Select
          id="select-native"
          options={OPTIONS}
          name="framework"
          defaultValue="react"
          required
        />
        <Flex gap={2} wrap="wrap">
          <Button type="submit" textColor="auto">
            Submit
          </Button>
          <Button type="reset" variant="outline" color="neutral">
            Reset
          </Button>
        </Flex>
        <span role="status">Submitted: {submitted || "Not submitted"}</span>
      </Stack>
    </form>
  );
}

const GROUPED_OPTIONS: readonly SelectOptionEntry[] = [
  {
    label: "Frontend libraries",
    options: [
      { value: "react", label: "React", icon: <Code /> },
      { value: "vue", label: "Vue", icon: <Code /> },
    ],
  },
  {
    label: "Other frameworks",
    options: [
      { value: "svelte", label: "Svelte", icon: <Star /> },
      { value: "solid", label: "Solid", icon: <Star /> },
    ],
  },
];

function MultipleFormExample() {
  const [submitted, setSubmitted] = useState<string[]>([]);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(new FormData(event.currentTarget).getAll("frameworks").map(String));
      }}
      onReset={() => setSubmitted([])}
    >
      <Stack gap={3}>
        <Select
          options={OPTIONS}
          multiple
          name="frameworks"
          defaultValue={["react", "vue"]}
          clearable
          aria-label="Multiple frameworks"
        />
        <Flex gap={2} wrap="wrap">
          <Button type="submit" textColor="auto">
            Submit multiple
          </Button>
          <Button type="reset" variant="outline" color="neutral">
            Reset multiple
          </Button>
        </Flex>
        <span role="status">Submitted: {submitted.join(", ") || "Not submitted"}</span>
      </Stack>
    </form>
  );
}

function ClearableExample() {
  const [value, setValue] = useState<string | null>("vue");
  return (
    <Select
      options={OPTIONS}
      value={value}
      onValueChange={setValue}
      clearable
      aria-label="Clearable framework"
    />
  );
}
function LimitedMultipleExample() {
  const [submitted, setSubmitted] = useState<string[]>([]);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(new FormData(event.currentTarget).getAll("limited").map(String));
      }}
      onReset={() => setSubmitted([])}
    >
      <Stack gap={3}>
        <Select
          options={OPTIONS}
          multiple
          minSelectedValues={1}
          maxSelectedValues={2}
          defaultValue={["react"]}
          name="limited"
          clearable
          aria-label="Limited frameworks"
        />
        <Flex gap={2} wrap="wrap">
          <Button type="submit" textColor="auto">
            Submit limited
          </Button>
          <Button type="reset" variant="outline" color="neutral">
            Reset limited
          </Button>
        </Flex>
        <span data-demo="limited-result">Submitted: {submitted.join(", ") || "Not submitted"}</span>
      </Stack>
    </form>
  );
}

export function SelectPage() {
  return (
    <Stack gap={8}>
      <SelectPlayground />
      <section data-kx-select-variants="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
          Variants, sizes and radius
        </h2>
        <DemoCard label="Appearance">
          <Stack gap={3}>
            <Flex gap={3} wrap="wrap">
              {VARIANTS.map((variant) => (
                <Select
                  key={variant}
                  options={OPTIONS}
                  variant={variant}
                  aria-label={variant + " select"}
                  placeholder={variant}
                />
              ))}
            </Flex>
            <Flex gap={3} wrap="wrap">
              {SIZES.map((size) => (
                <Select
                  key={size}
                  options={OPTIONS}
                  size={size}
                  aria-label={size + " select"}
                  placeholder={size}
                />
              ))}
            </Flex>
            <Flex gap={3} wrap="wrap">
              {RADII.map((radius) => (
                <Select
                  key={radius}
                  options={OPTIONS}
                  radius={radius}
                  aria-label={radius + " radius select"}
                  placeholder={radius}
                />
              ))}
            </Flex>
          </Stack>
        </DemoCard>
        <ExampleCode
          code={
            OPTIONS_CODE +
            '\n\n<Select options={options} variant="filled" size="lg" radius="lg" aria-label="Framework" />'
          }
        />
      </section>
      <section data-kx-select-states="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
          State and controlled value
        </h2>
        <DemoCard
          label="Native interaction states"
          description="Disabled cannot open; read-only retains its selection. A controlled parent may clear the value with null."
        >
          <Stack gap={3}>
            <Flex gap={3} wrap="wrap">
              <Select options={OPTIONS} error aria-label="Error select" placeholder="Error" />
              <Select options={OPTIONS} success aria-label="Success select" placeholder="Success" />
              <Select
                options={OPTIONS}
                disabled
                defaultValue="react"
                aria-label="Disabled select"
              />
              <Select options={OPTIONS} readOnly defaultValue="vue" aria-label="Read-only select" />
            </Flex>
            <ControlledExample />
          </Stack>
        </DemoCard>
        <ExampleCode
          code={
            'const [value, setValue] = useState<string | null>("vue");\n<Select options={options} value={value} onValueChange={setValue} aria-label="Controlled" />'
          }
        />
      </section>
      <section data-kx-select-advanced="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
          Clearable, grouped and multiple selections
        </h2>
        <Stack gap={3}>
          <DemoCard
            label="Clearable selection"
            description="Click the clear icon to emit null for a controlled single select, or [] for multiple. onClear is an optional notification."
          >
            <ClearableExample />
          </DemoCard>
          <DemoCard
            label="Grouped options with icons and custom content"
            description="Option labels remain accessible and support keyboard typeahead. Custom renderers must be noninteractive."
          >
            <Select
              options={GROUPED_OPTIONS}
              aria-label="Grouped frameworks"
              renderOption={(option) => (
                <Stack gap={1}>
                  <strong>{option.label}</strong>
                  <span style={{ fontSize: 12 }}>JavaScript framework</span>
                </Stack>
              )}
            />
          </DemoCard>
          <DemoCard
            label="Multiple with native form serialization"
            description="Choose several options without reopening the popup. The trigger shows a compact summary; native form data contains repeated values."
          >
            <MultipleFormExample />
          </DemoCard>
        </Stack>
        <ExampleCode
          code={
            '<Select options={options} value={value} onValueChange={setValue} clearable aria-label="Framework" />\n<Select options={[{ label: "Libraries", options: [{ value: "react", label: "React", icon: <Code /> }] }]} aria-label="Grouped" />\n<Select options={options} multiple defaultValue={["react", "vue"]} name="frameworks" clearable aria-label="Frameworks" />'
          }
        />
      </section>
      <section data-kx-select-visible-count="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
          Multiple selected label summary
        </h2>
        <DemoCard
          label="Limit displayed labels, not selections"
          description="With three selected options, the default shows one label +2. Set maxVisibleValues to 2 to show two labels +1, or 0 to show only the total. All selected values remain accessible."
        >
          <Flex gap={3} wrap="wrap">
            <Select
              options={OPTIONS}
              multiple
              defaultValue={["react", "vue", "svelte"]}
              aria-label="Default visible labels"
            />
            <Select
              options={OPTIONS}
              multiple
              defaultValue={["react", "vue", "svelte"]}
              maxVisibleValues={2}
              aria-label="Two visible labels"
            />
            <Select
              options={OPTIONS}
              multiple
              defaultValue={["react", "vue", "svelte"]}
              maxVisibleValues={0}
              aria-label="Count only"
            />
          </Flex>
        </DemoCard>
        <ExampleCode
          code={
            '<Select options={options} multiple defaultValue={["react", "vue", "svelte"]} maxVisibleValues={2} aria-label="Frameworks" />'
          }
        />
      </section>
      <section data-kx-select-limits="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
          Multiple selection limits
        </h2>
        <DemoCard
          label="Minimum 1 and maximum 2"
          description="Clear is allowed, but form submission requires at least one option. At two, additional unselected options become disabled; a selected option can always be removed. Controlled invalid values are not changed automatically. Read-only or disabled native controls are exempt from browser constraint validation."
        >
          <LimitedMultipleExample />
        </DemoCard>
        <ExampleCode
          code={
            '<Select options={options} multiple minSelectedValues={1} maxSelectedValues={2} defaultValue={["react"]} name="frameworks" clearable aria-label="Frameworks" />'
          }
        />
      </section>
      <section data-kx-select-form="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Native form</h2>
        <DemoCard
          label="Form submission and reset"
          description="The selected option value is submitted, not its visible label. Reset restores the original uncontrolled selection."
        >
          <NativeFormExample />
        </DemoCard>
        <ExampleCode
          code={
            '<form>\n  <label htmlFor="framework">Framework</label>\n  <Select id="framework" name="framework" options={options} required defaultValue="react" />\n  <Button type="submit">Submit</Button>\n  <Button type="reset">Reset</Button>\n</form>'
          }
        />
      </section>
      <section data-kx-select-keyboard="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>
          Keyboard, direction and narrow layout
        </h2>
        <DemoCard
          label="Keyboard and RTL"
          description="Open with Enter, Space or Arrow keys; use Arrow keys to navigate, typing to find options, Enter to select, and Escape to close. Angular is disabled."
        >
          <Stack gap={3}>
            <Select options={OPTIONS} aria-label="Keyboard framework" />
            <div dir="rtl">
              <Select options={OPTIONS} aria-label="RTL framework" />
            </div>
            <div style={{ width: 120, maxWidth: "100%" }}>
              <Select
                options={[
                  { value: "long", label: "An exceptionally long translated option label" },
                  ...OPTIONS,
                ]}
                defaultValue="long"
                fullWidth
                aria-label="Narrow framework"
              />
            </div>
          </Stack>
        </DemoCard>
        <ExampleCode
          code={
            '<div dir="rtl"><Select options={options} aria-label="Framework" /></div>\n<Select options={options} fullWidth aria-label="Framework" />'
          }
        />
      </section>
      <PropsTable
        title="Select Props"
        rows={PROPS}
        description="Single or multiple selection with flat or grouped named options. Empty string is reserved for no selection. Use a visible label or accessible name. Keyboard typeahead is built in; searchable Combobox remains a separate feature."
      />
    </Stack>
  );
}
