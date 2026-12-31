import { useState } from "react";
import { Globe, Lock, Mail, Phone, Search, User } from "@kreattix/icons";
import {
  Box,
  Flex,
  Input,
  Stack,
  type InputProps,
  type InputRadius,
  type InputSize,
  type InputVariant,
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

const VARIANTS: InputVariant[] = ["outline", "filled", "ghost"];
const SIZES: InputSize[] = ["sm", "md", "lg"];
const RADII: InputRadius[] = ["none", "sm", "md", "lg", "full"];
const TYPES = ["text", "search", "email", "password", "tel", "url", "number", "date", "time"];
const ICONS = { Search, Mail, User, Lock, Phone, Globe } as const;
type IconName = keyof typeof ICONS;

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
    label: "Content & icons",
    fields: [
      { key: "placeholder", text: true, placeholder: "Optional hint" },
      { key: "defaultValue", text: true, placeholder: "Optional initial value" },
      { key: "startIcon", options: Object.keys(ICONS) },
      { key: "endIcon", options: Object.keys(ICONS) },
      { key: "prefix", text: true, placeholder: "Optional leading content" },
      { key: "suffix", text: true, placeholder: "Optional trailing content" },
      { key: "showCount", options: [true, false] },
      { key: "aria-label", text: true, placeholder: "Input playground" },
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
      { key: "aria-invalid", options: [true, false] },
    ].map((field) => ({ ...field, responsive: false })),
  },
  {
    label: "Native input",
    fields: [
      { key: "type", options: TYPES },
      { key: "dir", options: ["ltr", "rtl"] },
      { key: "name", text: true },
      { key: "autoComplete", text: true, placeholder: "email" },
      {
        key: "inputMode",
        options: ["none", "text", "decimal", "numeric", "tel", "search", "email", "url"],
      },
      { key: "minLength", numeric: true },
      { key: "maxLength", numeric: true },
      { key: "min", numeric: true },
      { key: "max", numeric: true },
      { key: "step", numeric: true },
      { key: "pattern", text: true },
    ].map((field) => ({ ...field, responsive: false })),
  },
];

export const INPUT_PROPS: readonly PropRow[] = [
  ["variant", "'outline' | 'filled' | 'ghost'", "'outline'", "Field surface and border treatment."],
  [
    "size",
    "'sm' | 'md' | 'lg'",
    "'md'",
    "Control height: 32, 38 or 44px at the default theme scale.",
  ],
  [
    "radius",
    "'none' | 'sm' | 'md' | 'lg' | 'full'",
    "'md'",
    "Corner radius, using shared theme tokens.",
  ],
  ["error", "boolean", "false", "Error styling and aria-invalid; takes precedence over success."],
  ["success", "boolean", "false", "Success styling when error is not set."],
  ["fullWidth", "boolean", "false", "Stretch the wrapper to the available container width."],
  ["startIcon", "ReactNode", "Unset", "Decorative content at the logical start of the input."],
  ["endIcon", "ReactNode", "Unset", "Decorative content at the logical end of the input."],
  ["prefix", "ReactNode", "Unset", "Content before the editable value, such as a currency symbol."],
  ["suffix", "ReactNode", "Unset", "Content after the editable value, such as a unit."],
  [
    "showCount",
    "boolean",
    "false",
    "Display the current character count for text-like input types, including the limit when maxLength is supplied. The count is associated with the input for assistive technology.",
  ],
  [
    "clearable",
    "boolean",
    "false",
    "Shows a clear button for a compatible input type with a nonempty value; hidden when disabled or read-only.",
  ],
  [
    "onClear",
    "() => void",
    "Unset",
    "Optional notification when the clear control is activated. Clearing also calls onChange; onClear is not required to update controlled value.",
  ],
  [
    "value",
    "string | number | readonly string[]",
    "Unset",
    "Controlled value; keep it in sync with onChange. The owner remains authoritative and may reject changes.",
  ],
  ["defaultValue", "string | number | readonly string[]", "Unset", "Initial uncontrolled value."],
  [
    "onChange",
    "ChangeEventHandler<HTMLInputElement>",
    "Unset",
    "Receives native edits and clear actions; update the controlled value here.",
  ],
  [
    "placeholder",
    "string",
    "Unset",
    "Optional hint displayed when the field is empty; not a replacement for a label.",
  ],
  [
    "type",
    "HTML input type",
    "'text'",
    "Native input semantics, such as email, password, number, date and time.",
  ],
  ["disabled", "boolean", "false", "Disable focus, editing and native form submission."],
  [
    "readOnly",
    "boolean",
    "false",
    "Prevent editing while keeping the value available for selection and form submission.",
  ],
  ["required", "boolean", "false", "Enable native required-field validation."],
  ["name", "string", "Unset", "Field name used for native form submission."],
  [
    "dir",
    "'ltr' | 'rtl' | 'auto'",
    "Inherited",
    "Text and logical start/end icon direction; propagated to both the wrapper and native input.",
  ],
  ["id", "string", "Unset", "Associate the input with an external label."],
  [
    "aria-label",
    "string",
    "Unset",
    "Accessible name when a visible associated label is unavailable.",
  ],
  ["aria-describedby", "string", "Unset", "Associate instructions or validation messages."],
  [
    "aria-invalid",
    "boolean | 'grammar' | 'spelling'",
    "Unset",
    "Expose native validation semantics in addition to automatic error state.",
  ],
  ["autoComplete", "string", "Unset", "Native autocomplete hint, such as email."],
  ["inputMode", "HTML input mode", "Unset", "Hints which virtual keyboard should open."],
  [
    "minLength / maxLength",
    "number",
    "Unset",
    "Native character length constraints on supported input types.",
  ],
  [
    "min / max / step",
    "number | string",
    "Unset",
    "Native range and step constraints on supported input types.",
  ],
  ["pattern", "string", "Unset", "Native pattern validation on supported text input types."],
  [
    "classNames",
    "{ root?, input?, icon?, clearBtn?, prefix?, suffix?, count? }",
    "Unset",
    "Additional classes for the named component parts.",
  ],
  ["className", "string", "Unset", "Additional wrapper class."],
  ["style", "CSSProperties", "Unset", "Inline styles on the wrapper."],
  ["ref", "Ref<HTMLInputElement>", "Unset", "Ref to the native input element."],
];

type InputComponentName = "Input" | "Input.Password";

function resolveExample(state: PlaygroundState, component: InputComponentName = "Input") {
  const { startIcon, endIcon, "aria-label": ariaLabel, ...selected } = state;
  const startName =
    typeof startIcon === "string" && startIcon in ICONS ? (startIcon as IconName) : undefined;
  const endName =
    typeof endIcon === "string" && endIcon in ICONS ? (endIcon as IconName) : undefined;
  const StartIcon = startName ? ICONS[startName] : undefined;
  const EndIcon = endName ? ICONS[endName] : undefined;
  const label =
    typeof ariaLabel === "string" && ariaLabel.trim()
      ? ariaLabel
      : component === "Input.Password"
        ? "Password playground"
        : "Input playground";
  const base: PlaygroundState = { "aria-label": label, ...selected };
  if (component === "Input.Password") delete base.type;
  const inputProps = {
    ...base,
    ...(StartIcon ? { startIcon: <StartIcon /> } : {}),
    ...(EndIcon ? { endIcon: <EndIcon /> } : {}),
  } as InputProps;
  const attrs = [
    jsxProps(base),
    startName ? "startIcon={<" + startName + " />}" : "",
    endName ? "endIcon={<" + endName + " />}" : "",
  ];
  return {
    inputProps,
    jsx: "<" + component + " " + attrs.filter(Boolean).join(" ") + " />",
    icons: [startName, endName].filter((name): name is IconName => Boolean(name)),
  };
}

function exampleCode(states: readonly PlaygroundState[], component: InputComponentName = "Input") {
  const examples = states.map((state) => resolveExample(state, component));
  const imports = [...new Set(examples.flatMap((example) => example.icons))];
  return [
    'import { Input } from "@kreattix/react-ui";',
    ...(imports.length ? ["import { " + imports.join(", ") + ' } from "@kreattix/icons";'] : []),
    "",
    ...examples.map((example) => example.jsx),
  ].join("\n");
}

const PASSWORD_GROUPS: readonly PlaygroundGroup[] = [
  ...GROUPS.map((group) => ({
    ...group,
    fields: group.fields.filter((field) => field.key !== "type"),
  })),
  {
    label: "Password behavior",
    fields: [
      { key: "showCapsLockWarning", options: [true, false] },
      { key: "showStrength", options: [true, false] },
      { key: "defaultVisible", options: [true, false] },
      { key: "visible", options: [true, false] },
    ].map((field) => ({ ...field, responsive: false })),
  },
];

export function InputPlayground({ password = false }: { password?: boolean }) {
  const [resetVersion, setResetVersion] = useState(0);
  const Field = password ? Input.Password : Input;
  const component = password ? "Input.Password" : "Input";
  return (
    <LayoutPlayground
      name={password ? "InputPassword" : "Input"}
      groups={password ? PASSWORD_GROUPS : GROUPS}
      defaults={DEFAULTS}
      labels={[]}
      onReset={() => setResetVersion((version) => version + 1)}
      description={
        password
          ? "The preview starts masked with the actual Input.Password defaults and only an accessible name. Type a sample value and toggle visibility. Set defaultVisible for initial visibility; visible is controlled by its select and takes precedence. Clear visible to let the toggle manage visibility. Reset clears the value and masks it again."
          : "The preview starts with the actual Input defaults and only an accessible name. Type directly into the uncontrolled field. Select props to see their effects and copy exact JSX. Reset also clears typed text; defaultValue is an initial value, not a controlled value."
      }
      renderPreview={(state) => (
        <Flex w="full" align="center" justify="center" style={{ minHeight: "100%" }}>
          <Field
            key={JSON.stringify([
              resetVersion,
              state.type,
              state.defaultValue,
              password ? state.defaultVisible : undefined,
              password && state.visible !== undefined,
            ])}
            {...resolveExample(state, component).inputProps}
            data-testid={
              password ? "input-password-playground-preview" : "input-playground-preview"
            }
          />
        </Flex>
      )}
      formatCode={(_, __, state) => exampleCode([state], component)}
    />
  );
}

type Example = { label: string; state: PlaygroundState };
function examplesFor(prop: string, values: readonly (string | boolean)[]): Example[] {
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
    <section data-kx-input-gallery={kind} {...{ ["data-kx-input-" + kind]: "" }}>
      <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>{title}</h2>
      <DemoCard label={label} description={description}>
        <Flex gap={4} wrap="wrap" align="start">
          {examples.map((example) => (
            <Stack
              key={example.label}
              gap={1}
              style={{ minWidth: 0, maxWidth: "100%", width: wide ? "100%" : undefined }}
            >
              <Box as="code" color="muted" style={{ fontSize: 12 }}>
                {example.label}
              </Box>
              <Input {...resolveExample(example.state).inputProps} data-demo={example.label} />
            </Stack>
          ))}
        </Flex>
      </DemoCard>
      <ExampleCode code={exampleCode(examples.map((example) => example.state))} />
    </section>
  );
}

function ControlledInputExample() {
  const [value, setValue] = useState("Controlled value");
  return (
    <Input
      aria-label="Controlled input"
      value={value}
      onChange={(event) => setValue(event.target.value)}
      clearable
      data-demo="controlled"
    />
  );
}

const CONTROLLED_CODE = [
  'import { useState } from "react";',
  'import { Input } from "@kreattix/react-ui";',
  "",
  "function ControlledInputExample() {",
  '  const [value, setValue] = useState("Controlled value");',
  "  return (",
  "    <Input",
  '      aria-label="Controlled input"',
  "      value={value}",
  "      onChange={(event) => setValue(event.target.value)}",
  "      clearable",
  "    />",
  "  );",
  "}",
].join("\n");

export function InputPage() {
  return (
    <Stack gap={8}>
      <InputPlayground />
      <ExampleGallery
        title="Basic Usage"
        label="Default Input"
        kind="default"
        description="The component has no placeholder, value, icon or visual override by default. Provide an accessible name or associate a visible label."
        examples={[{ label: "Default", state: { "aria-label": "Default input" } }]}
      />
      <ExampleGallery
        title="Variants"
        label="Three variants"
        kind="variants"
        description="Each example changes only variant; all other props keep their defaults."
        examples={examplesFor("variant", VARIANTS)}
      />
      <ExampleGallery
        title="Sizes"
        label="Control height"
        kind="sizes"
        description="At the default scale: 32, 38 and 44 pixels."
        examples={examplesFor("size", SIZES)}
      />
      <ExampleGallery
        title="Radius"
        label="Corner radius"
        kind="radius"
        examples={examplesFor("radius", RADII)}
      />
      <ExampleGallery
        title="Status"
        label="Validation styling"
        kind="status"
        description="Error styling sets aria-invalid, and takes precedence over success if both are set. Provide an associated validation message when needed."
        examples={[
          { label: "error", state: { "aria-label": "Error input", error: true } },
          { label: "success", state: { "aria-label": "Success input", success: true } },
        ]}
      />
      <ExampleGallery
        title="Disabled"
        label="Disabled field"
        kind="disabled"
        examples={[
          { label: "disabled", state: { "aria-label": "Disabled input", disabled: true } },
        ]}
      />
      <ExampleGallery
        title="Read Only"
        label="Read-only field"
        kind="readonly"
        description="A read-only value remains selectable, but cannot be edited."
        examples={[
          {
            label: "readOnly",
            state: {
              "aria-label": "Read-only input",
              readOnly: true,
              defaultValue: "Read-only value",
            },
          },
        ]}
      />
      <ExampleGallery
        title="Clearable"
        label="Uncontrolled clear button"
        kind="clearable"
        description="Clear the initial value, then type to make the clear button reappear."
        examples={[
          {
            label: "clearable",
            state: { "aria-label": "Clearable input", clearable: true, defaultValue: "Clear me" },
          },
        ]}
      />
      <section data-kx-input-controlled="">
        <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Controlled Value</h2>
        <DemoCard
          label="Owner-managed state"
          description="Typing and clearing both notify onChange. The owner updates value; Input does not override it. onClear is an optional additional notification."
        >
          <ControlledInputExample />
        </DemoCard>
        <ExampleCode code={CONTROLLED_CODE} />
      </section>
      <ExampleGallery
        title="Full Width"
        label="Fill the container"
        kind="fullwidth"
        wide
        examples={[
          { label: "fullWidth", state: { "aria-label": "Full-width input", fullWidth: true } },
        ]}
      />
      <ExampleGallery
        title="Icons"
        label="Logical start and end"
        kind="icons"
        description="Use icons from @kreattix/icons. The icon is placed independently of the input's accessible text label."
        examples={[
          { label: "startIcon", state: { "aria-label": "Search input", startIcon: "Search" } },
          { label: "endIcon", state: { "aria-label": "Mail input", endIcon: "Mail" } },
        ]}
      />
      <ExampleGallery
        title="Prefix & Suffix"
        label="Leading and trailing content"
        kind="adornments"
        description="Render contextual content beside the input without adding it to the editable value. Prefix and suffix do not replace startIcon or endIcon."
        examples={[
          { label: "prefix", state: { "aria-label": "Price input", prefix: "$" } },
          { label: "suffix", state: { "aria-label": "Weight input", suffix: "kg" } },
        ]}
      />
      <ExampleGallery
        title="Character Count"
        label="Live count"
        kind="count"
        description="showCount tracks the current value as you type. With maxLength, the displayed count also includes the limit."
        examples={[
          {
            label: "showCount",
            state: { "aria-label": "Character count", showCount: true, defaultValue: "Kreattix" },
          },
          {
            label: "maxLength",
            state: {
              "aria-label": "Character count with limit",
              showCount: true,
              defaultValue: "Kreattix",
              maxLength: 20,
            },
          },
        ]}
      />
      <ExampleGallery
        title="Placeholder & Initial Value"
        label="Content"
        kind="content"
        examples={[
          {
            label: "placeholder",
            state: { "aria-label": "Input with placeholder", placeholder: "Enter a value" },
          },
          {
            label: "defaultValue",
            state: { "aria-label": "Input with initial value", defaultValue: "Initial value" },
          },
        ]}
      />
      <ExampleGallery
        title="Direction"
        label="Logical icon placement"
        kind="rtl"
        description="The same start icon follows the logical start side as dir changes between left-to-right and right-to-left."
        examples={[
          {
            label: "ltr",
            state: { "aria-label": "Left-to-right input", startIcon: "Search", dir: "ltr" },
          },
          {
            label: "rtl",
            state: { "aria-label": "Right-to-left input", startIcon: "Search", dir: "rtl" },
          },
        ]}
      />
      <ExampleGallery
        title="Native Types"
        label="Native input types"
        kind="types"
        description="Native type controls browser behavior, keyboard modes and validation."
        examples={examplesFor("type", TYPES)}
      />
      <ExampleGallery
        title="Native Input Props"
        label="Native constraints and hints"
        kind="native"
        description="Native input attributes are forwarded to the underlying input."
        examples={[
          { label: "required", state: { "aria-label": "Required input", required: true } },
          { label: "maxLength", state: { "aria-label": "Five-character input", maxLength: 5 } },
          {
            label: "autoComplete",
            state: { "aria-label": "Email autocomplete", autoComplete: "email" },
          },
          { label: "inputMode", state: { "aria-label": "Numeric keyboard", inputMode: "numeric" } },
        ]}
      />
      <PropsTable
        title="Input props"
        rows={INPUT_PROPS}
        description={
          <>
            Input accepts standard native input attributes and event handlers. Prefer an associated
            visible label; use aria-label when needed. <code>ThemeProvider</code> can set{" "}
            <code>components.Input.defaultProps</code>.
          </>
        }
      />
    </Stack>
  );
}
